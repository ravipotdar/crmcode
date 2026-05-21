 
CREATE PROCEDURE [dbo].[ETL_account_carrier]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_account
**
** Description:
**
** Example:	EXEC dbo.ETL_account '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-30		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_account',
			@TargetEntityName	NVARCHAR(50)	= 'account',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'account - Procedure', @StageTableName, @TargetEntityName

	----------------------------
	----- Begin Processing -----
	----------------------------
	--Run Sproc Logic
	BEGIN TRY

		----------------------------------------------------
		----- Declare Variables and Set Initial Values -----
		----------------------------------------------------
		SET @Step = 'Declare Varialbles and Set Initial Values'

		--Declare Variables
		DECLARE	@OwnerId				UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerId'),
				@OwnerIdType			NVARCHAR(50)		= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerIdType'),
				@TransactionCurrencyId	UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId'),
				@er_AccountTypeChoice	INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'account' AND AttributeName = 'er_AccountTypeChoice' and value='Carrier'),
				@FiveYearsAgoStratingJanOne DATE =CAST(CAST(YEAR(GETDATE()) - 5 AS VARCHAR(4)) + '-01-01' AS DATE);
		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate Temp Tables'

		--Make Sure Temp Tables Don't Exist
		--DROP TABLE IF EXISTS #tmpTable

		-- #### DELETE SECTION IF NOT NEEDED


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table';

		WITH StringMap_CTE (DisplayName, ExternalValue, PicklistName)
		AS
		(
			SELECT 'Active' AS DisplayName, '1' AS ExternalValue, 'statuscode' AS PicklistName UNION
			SELECT 'Inactive' AS DisplayName, '0' AS ExternalValue, 'statuscode' AS PicklistName UNION
			SELECT 'Active' AS DisplayName, '1' AS ExternalValue, 'statecode' AS PicklistName UNION
			SELECT 'Inactive' AS DisplayName, '0' AS ExternalValue, 'statecode' AS PicklistName

		)
		,
		RecentPolicies AS (
			SELECT agent_carr_id, ins_carr_id
			FROM informix.case_coverage
			WHERE (cc_cancel_date IS NULL OR cc_cancel_date > @FiveYearsAgoStratingJanOne)
			  AND COALESCE(added_on, cc_incep_date) IS NOT NULL

		),
		CommissionSchedules as (
			SELECT DISTINCT
			A.agent_carr_id, A.ac_description, A.IsActive
			FROM (
				SELECT DISTINCT
					AC.agent_carr_id,
					AC.ac_description,
					AC.IsActive,
					CS.comm_code_id,
					CD.scale_pct AS sort
				FROM
					informix.commschd AS CS
					INNER JOIN informix.ncs_web_carr_commschd_data AS CCD ON	CS.comm_code_id = CCD.carr_comm_id
					INNER JOIN informix.commsched_detail CD ON CCD.carr_comm_id = CD.comm_code_id
					INNER JOIN informix.agent_carr AC ON CCD.agent_carr_id = AC.agent_carr_id
				WHERE
					CS.grade_type = 'F'
					AND CD.scale_pct IS NOT NULL
				UNION
				SELECT DISTINCT
					AC.agent_carr_id,
					AC.ac_description,
					AC.IsActive,
					CS.comm_code_id,
					CS.scale1_pct AS sort
				FROM
					informix.commschd AS CS
					INNER JOIN informix.ncs_web_carr_commschd_data AS CCD ON
						CS.comm_code_id = CCD.carr_comm_id
					INNER JOIN informix.agent_carr AC ON CCD.agent_carr_id = AC.agent_carr_id
				WHERE
					CS.grade_type = 'S'
					AND CS.[description] IS NOT NULL
			) A
			WHERE A.IsActive=1
			AND A.ac_description not like 'RBG#%' -- These records will be cleaned up per Victoria Paredes;
		),
		CarrierRecordsToProcess AS(
			SELECT agent_carr_id as agent_carr_id FROM RecentPolicies
			UNION 
			SELECT ins_carr_id as agent_carr_id  FROM RecentPolicies
			UNION 
			SELECT agent_carr_id as agent_carr_id  FROM CommissionSchedules
		)
		INSERT INTO dbo.STG_account
		(
			HeaderId,
			LogId,
			accountid,
			Address1_City,
			Address1_Line1,
			Address1_Line2,
			Address1_PostalCode,
			Address1_StateOrProvince,
			er_AccountTypeChoice,
			er_agent_carr_id,
			er_CommissionCarrierYN,
			er_InsuranceCarrierYN,
			hsl_stateid,
			name,
			er_CometName,
			StateCode,
			StatusCode,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				'accountid'					= (CASE WHEN crm_account.accountid IS NOT NULL THEN crm_account.accountid  ELSE crm_account_byname.accountid END),
				'Address1_City'				= TRIM(ic.city),		 --#### USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS
				'Address1_Line1'			= TRIM(ic.addr1),		 --#### USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS
				'Address1_Line2'			= TRIM(ic.addr2),		 --#### USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS
				'Address1_PostalCode'		= (CASE WHEN TRIM(ic.zip)='0' THEN NULL ELSE TRIM(ic.zip) END),		 --#### USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS -- There are some records having zip as '0 '
				'Address1_StateOrProvince'	= (CASE WHEN ic.state IS NOT NULL AND  LEN(TRIM(ISNULL(ic.state,'')))=2 THEN TRIM(ic.state) ELSE NULL END),		 --#### USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS -- There are some records having state as '0 '
				'er_AccountTypeChoice'		= @er_AccountTypeChoice,		 --#### THIS WILL BE ALWAYS BE CARRIER (7)
				'er_agent_carr_id'			= CAST(agent_carr.agent_carr_id AS NVARCHAR(100)),
				'er_CommissionCarrierYN'	= (CASE WHEN agent_carr.carr_is_commcar='Y' THEN 1 ELSE 0 END) ,
				'er_InsuranceCarrierYN'		= (CASE WHEN agent_carr.carr_is_broker='N' THEN 1 ELSE 0 END),		 --#### IF CARR_IS_BROKER = 'N'  THEN TRANSFORM INTO TRUE(1)
				'hsl_stateid'				= hsl_stateid.hsl_stateid,		 --#### RESOLVE LOOKUP BY LOOKUP(HSL_STATE).HSL_ABBREVIATION. USE INFORMIX.INSCOMPANY TO ADDRESS DETAILS
				'name'						= TRIM(agent_carr.ac_description),
				'er_CometName'				= TRIM(agent_carr.ac_description),
				'StateCode'					= StateCode.AttributeValue,
				'StatusCode'				= StatusCode.AttributeValue,
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'agent_carr_id',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'agent_carr'		-- #### SPECIFY SOURCE TABLES(S) NAME
	 
		FROM informix.agent_carr AS agent_carr WITH (NOLOCK)
			INNER JOIN CarrierRecordsToProcess a  WITH (NOLOCK)
				ON agent_carr.agent_carr_id = a.agent_carr_id
			LEFT OUTER JOIN informix.inscompany ic  WITH (NOLOCK)
				ON agent_carr.insco = ic.insco AND agent_carr.insco IS NOT NULL
			--existing record by agent_carr_id
			LEFT OUTER JOIN dbo.CRM_account AS crm_account WITH (NOLOCK)
				ON TRIM(CAST(agent_carr.agent_carr_id AS NVARCHAR(100)))=crm_account.er_agent_carr_id
				-- AND crm_account.er_accounttypechoice=@er_AccountTypeChoice   if someone changes the type on account record, but they don't remove comet carrier id then the integration will fail to re-insert the record as it will violate the alternate key.
			--Try to map carrier based on name
			LEFT OUTER JOIN dbo.CRM_account AS crm_account_byname WITH (NOLOCK)
				ON TRIM(CAST(agent_carr.ac_description AS NVARCHAR(160)))=crm_account_byname.name
				AND crm_account_byname.er_accounttypechoice=@er_AccountTypeChoice
				AND crm_account.accountid IS NULL
			--statecode
			LEFT OUTER JOIN StringMap_CTE AS statecode_cte
				ON statecode_cte.ExternalValue=agent_carr.IsActive AND statecode_cte.PicklistName='statecode'
			LEFT OUTER JOIN dbo.CRM_StringMap AS statecode WITH (NOLOCK)
				ON  statecode_cte.DisplayName = statecode.Value
					AND statecode.ObjectTypeCode = 'account'
					AND statecode.AttributeName = 'statecode'
					AND statecode.LangId = 1033

			--statuscode
			LEFT OUTER JOIN StringMap_CTE AS statuscode_cte
				ON statuscode_cte.ExternalValue=agent_carr.IsActive AND statuscode_cte.PicklistName='statuscode'
			LEFT OUTER JOIN dbo.CRM_StringMap AS statuscode WITH (NOLOCK)
				ON  statuscode_cte.DisplayName = statuscode.Value
					AND statuscode.ObjectTypeCode = 'account'
					AND statuscode.AttributeName = 'statuscode'
					AND statuscode.LangId = 1033
			----hsl_StateId
			LEFT OUTER JOIN dbo.CRM_hsl_state AS hsl_StateId WITH (NOLOCK)
				ON TRIM(ic.state) = hsl_stateid.hsl_abbreviation 
				AND ic.state IS NOT NULL 
				AND  LEN(TRIM(ISNULL(ic.state,'')))=2 -- There are some records having state as '0 '
		 


		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'
		
		MERGE dbo.STG_account AS Tgt
		USING (
					SELECT	accountid
					FROM dbo.CRM_account WITH (NOLOCK)
				) AS Src
			ON Tgt.accountid = Src.accountid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, accountid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.accountid, @RunDate, 'DELETE', 'D365', Src.accountid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		--#188247: Skipped columns  (Address1_City,Address1_Line1,Address1_Line2,Address1_PostalCode,Address1_StateOrProvince,hsl_stateid) as these columns needs to use in Create Operation only.
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'accountid'					= accountid,
					'er_AccountTypeChoice'		= er_AccountTypeChoice,
					'er_agent_carr_id'			= ISNULL(er_agent_carr_id, ''),
					'er_CommissionCarrierYN'	= er_CommissionCarrierYN,
					'er_InsuranceCarrierYN'		= er_InsuranceCarrierYN,
					'er_CometName'				= ISNULL(er_CometName, ''),
					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.STG_account WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'accountid'					= accountid,
					'er_AccountTypeChoice'		= er_AccountTypeChoice,
					'er_agent_carr_id'			= ISNULL(er_agent_carr_id, ''),
					'er_CommissionCarrierYN'	= er_CommissionCarrierYN,
					'er_InsuranceCarrierYN'		= er_InsuranceCarrierYN,
					'er_CometName'				= ISNULL(er_CometName, ''),
					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.CRM_account WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_account AS STG
			INNER JOIN CTE AS SKP
				ON STG.accountid = SKP.accountid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_account
		SET	Error		= CASE WHEN ISNULL(ERROR,'') = '' THEN '' ELSE ERROR + '; ' END
							+ 'Error Number: ' + CAST(@ErrorId AS NVARCHAR(50)) + '; Error Message: ' + @ErrorMessage,
			RowAction	= 'ERROR'
		WHERE RowAction IN ('INSERT', 'UPDATE', 'DELETE')

	END CATCH

	--------------------------
	----- Log Row - Stop -----
	--------------------------
	SET @Step = 'Stop Log'

	EXEC dbo.LOG_Data_Stop @HeaderId, @LogId, @Success, @StageTableName

	SET NOCOUNT OFF

	RETURN @Success

END