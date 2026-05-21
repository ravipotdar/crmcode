

CREATE PROCEDURE [dbo].[ETL_er_agent]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_agent
**
** Description:
**
** Example:	EXEC dbo.ETL_er_agent '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-21		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_agent',
			@TargetEntityName	NVARCHAR(50)	= 'er_agent',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_agent - Procedure', @StageTableName, @TargetEntityName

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
				@er_AccountTypeChoice_Agency	INT			= (select top 1 AttributeValue from dbo.CRM_StringMap  WITH (NOLOCK) where ObjectTypeCode = 'account' AND AttributeName = 'er_AccountTypeChoice' and value='Agency'),
				@er_AccountTypeChoice_AgencyLocation	INT	= (select top 1 AttributeValue from dbo.CRM_StringMap  WITH (NOLOCK) where ObjectTypeCode = 'account' AND AttributeName = 'er_AccountTypeChoice' and value='Agency Location')
		----------------------------------------------
		------- Declare and Populate Temp Tables -----
		----------------------------------------------
		--SET @Step = 'Declare and Populate Temp Tables'

		----Make Sure Temp Tables Don't Exist
		--DROP TABLE IF EXISTS #tmpTable

		-- #### DELETE SECTION IF NOT NEEDED


	 
		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------

		SET @Step = 'Load Data from Source into STAGE Table';

		WITH StringMap_CTE (DisplayName, ExternalValue, PicklistName)
		AS
		(
			SELECT 'House Account' AS DisplayName, 'H' AS ExternalValue, 'er_agenttype' AS PicklistName UNION
			SELECT 'Account Executive' AS DisplayName, 'A' AS ExternalValue, 'er_agenttype' AS PicklistName UNION
			SELECT 'Secured Broker' AS DisplayName, 'S' AS ExternalValue, 'er_agenttype' AS PicklistName UNION
			SELECT 'Unsecured Broker' AS DisplayName, 'U' AS ExternalValue, 'er_agenttype' AS PicklistName UNION
			SELECT 'Support Representative' AS DisplayName, 'C' AS ExternalValue, 'er_agenttype' AS PicklistName UNION
			SELECT 'Active' AS DisplayName, 'A' AS ExternalValue, 'statuscode' AS PicklistName UNION
			SELECT 'Inactive' AS DisplayName, 'I' AS ExternalValue, 'statuscode' AS PicklistName UNION
			SELECT 'Active' AS DisplayName, 'A' AS ExternalValue, 'statecode' AS PicklistName UNION
			SELECT 'Inactive' AS DisplayName, 'I' AS ExternalValue, 'statecode' AS PicklistName

		),
		AllAgencyORAgencyLocations_CTE(accountid, er_mcode)
		AS(
			SELECT accountid, er_mcode FROM 
			(
				SELECT accountid, er_mcode,modifiedon, ROW_NUMBER() OVER (PARTITION BY er_mcode ORDER BY modifiedon DESC) AS ROWNO
				FROM dbo.CRM_account 
				WHERE (er_accounttypechoice=@er_AccountTypeChoice_Agency  OR er_accounttypechoice=@er_AccountTypeChoice_AgencyLocation)
					AND er_mcode IS NOT NULL
					) acc
					WHERE acc.ROWNO=1
		),
		AgentAgenyName_CTE(er_Name,ag_payee,agent_id)
		AS (
				SELECT 
				COALESCE(a.TreeViewName, a.Name1,a.Name2,a.AgencyName) as er_Name,a.ag_payee,a.agent_id FROM 
				(
				SELECT TRIM(COALESCE(TRIM(ISNULL(a.ag_contact_fn_1,'')),'') + ' ' + COALESCE(TRIM(ISNULL(a.ag_contact_ln_1,'')), '')) AS Name1,
				TRIM(COALESCE(TRIM(ISNULL(a.ag_contact_fn_2,'')), '') + ' ' + COALESCE(TRIM(ISNULL(a.ag_contact_ln_2,'')), '')) AS Name2,
				TRIM(COALESCE(a.ag_agency_name, '')) AS AgencyName,
				CASE WHEN TRIM(ISNULL(a.ag_contact_fn_1, '')) = '' THEN TRIM(a.ag_contact_ln_1) ELSE TRIM(a.ag_contact_ln_1) + ', ' + TRIM(a.ag_contact_fn_1) END as TreeViewName,
				a.agent_id,
				a.ag_payee
				FROM informix.agent a WITH(NOLOCK)
			) a   

		)
		INSERT INTO dbo.STG_er_agent
		(
			HeaderId,
			LogId,
			er_Agency,
			er_Agent,
			er_Agent2,
			er_agentid,
			er_AgentType,
			er_Branch,
			er_BranchName,
			er_CometId,
			er_Name,
			er_Payee,
			er_ShortName,
			er_State,
			statecode,
			statuscode,
			er_Affiliateidcode,
			er_mcode,
			er_AccountId,
			er_BranchChoice,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName

		)
		
		 
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				'er_Agency'			= TRIM(agent.ag_agency_name),
				'er_Agent'			= TRIM(TRIM(ISNULL(agent.ag_contact_fn_1,''))+' '+TRIM(ISNULL(agent.ag_contact_ln_1,''))),
				'er_Agent2'			= TRIM(TRIM(ISNULL(agent.ag_contact_fn_2,''))+' '+TRIM(ISNULL(agent.ag_contact_ln_2,''))),
				'er_agentid'		= crm_agent.er_agentid,
				'er_AgentType'		= er_AgentType.AttributeValue,
				'er_Branch'			= (CASE WHEN admin_site.branch_descr IS NOT NULL THEN TRIM(agent.branch) ELSE NULL END),
				'er_BranchName'		= TRIM(admin_site.branch_descr),
				'er_CometId'		= CAST(agent.agent_id AS NVARCHAR(10)),
				'er_Name'			= COALESCE(crm_agent.er_name, AgentAgenyName.er_Name),
				'er_Payee'			= TRIM(agent.ag_payee),
				'er_ShortName'		= TRIM(agent.ag_short_name),
				'er_State'			= er_State.hsl_stateid,
				'statecode'			= statecode.AttributeValue,
				'statuscode'		= statuscode.AttributeValue,
				'er_Affiliateidcode'=CASE WHEN agent.affiliate_id=0 THEN null ELSE agent.affiliate_id END,
				'er_mcode'			=TRIM(agent.master_agent_id),
				'er_AccountId'		=(CASE WHEN crm_agent.er_accountid IS NOT NULL THEN crm_agent.er_accountid
										  WHEN  crm_agent.er_accountid IS NULL AND account_agency_or_loc.accountid IS NOT NULL  THEN account_agency_or_loc.accountid
										  ELSE NULL END),		 -- #### #191634 MAP  AGENCY/AGENCY LOCATION (ACCOUNT) WHICH MATCHES MCODE AND IF AGENT IS OF TYPE SECURED OR UNSECURED BROKER
				'er_BranchChoice'	= er_BranchChoice.AttributeValue,		 --#### #253530 SET BASED ON BRANCH
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'agent_id',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'agent'		-- #### SPECIFY SOURCE TABLES(S) NAME
		FROM informix.agent AS agent WITH (NOLOCK)
			LEFT JOIN informix.admin_site AS admin_site WITH (NOLOCK)
				ON agent.branch=admin_site.branch

			-- er_name
			LEFT OUTER JOIN AgentAgenyName_CTE AS AgentAgenyName
				ON AgentAgenyName.agent_id=agent.agent_id
			
			--existing record by er_CometId
			LEFT OUTER JOIN dbo.CRM_er_agent AS crm_agent WITH (NOLOCK)
				ON TRIM(CAST(agent.agent_id AS NVARCHAR(10)))=crm_agent.er_CometId
			
			--er_State
			LEFT OUTER JOIN dbo.CRM_hsl_state AS er_State WITH (NOLOCK)
				ON TRIM(agent.ag_state) = er_State.hsl_abbreviation       

			--er_agenttype
			LEFT OUTER JOIN StringMap_CTE AS agenttype_cte
				ON agenttype_cte.ExternalValue=TRIM(agent.agent_type) AND agenttype_cte.PicklistName='er_agenttype'
			LEFT OUTER JOIN dbo.CRM_StringMap AS er_agenttype WITH (NOLOCK)
				ON agenttype_cte.DisplayName=er_agenttype.Value 
					AND er_agenttype.ObjectTypeCode = 'er_agent'
					AND er_agenttype.AttributeName = 'er_agenttype'
					AND er_agenttype.LangId = 1033

			--statecode
			LEFT OUTER JOIN StringMap_CTE AS statecode_cte
				ON statecode_cte.ExternalValue=TRIM(agent.status) AND statecode_cte.PicklistName='statecode'
			LEFT OUTER JOIN dbo.CRM_StringMap AS statecode WITH (NOLOCK)
				ON  statecode_cte.DisplayName = statecode.Value
					AND statecode.ObjectTypeCode = 'er_agent'
					AND statecode.AttributeName = 'statecode'
					AND statecode.LangId = 1033

			--statuscode
			LEFT OUTER JOIN StringMap_CTE AS statuscode_cte
				ON statuscode_cte.ExternalValue=TRIM(agent.status) AND statuscode_cte.PicklistName='statuscode'
			LEFT OUTER JOIN dbo.CRM_StringMap AS statuscode WITH (NOLOCK)
				ON  statuscode_cte.DisplayName = statuscode.Value
					AND statuscode.ObjectTypeCode = 'er_agent'
					AND statuscode.AttributeName = 'statuscode'
					AND statuscode.LangId = 1033
			
			--Match Mcode with Agency/Agency Location
			LEFT OUTER JOIN AllAgencyORAgencyLocations_CTE AS account_agency_or_loc WITH (NOLOCK)
				ON TRIM(agent.master_agent_id) = TRIM(account_agency_or_loc.er_mcode) 
				AND (TRIM(agent.agent_type)='S' OR TRIM(agent.agent_type)='U') -- Secure/Unsecure Broker
				AND TRIM(ISNULL(agent.master_agent_id,''))!=''

			--er_branchchoice
			LEFT OUTER JOIN dbo.CRM_StringMap AS er_branchchoice WITH (NOLOCK)
				ON TRIM(agent.branch) = CAST(er_branchchoice.AttributeValue AS NVARCHAR(20)) --in source data found agent.branch found as 'S'
					AND er_branchchoice.ObjectTypeCode = 'er_agent'
					AND er_branchchoice.AttributeName = 'er_branchchoice'
					AND er_branchchoice.LangId = 1033
		WHERE 
			agent.status = 'A' 
			OR (agent.status = 'I' and admin_site.branch is NOT null)
		
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'
		 
		MERGE dbo.STG_er_agent AS Tgt
		USING (
					SELECT	er_agentid
					FROM dbo.CRM_er_agent WITH (NOLOCK)
					WHERE er_cometid is not null
				) AS Src
			ON Tgt.er_agentid = Src.er_agentid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, er_agentid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.er_agentid, @RunDate, 'DELETE', 'D365', Src.er_agentid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_Agency'			= ISNULL(er_Agency, ''),
					'er_Agent'			= ISNULL(er_Agent, ''),
					'er_Agent2'			= ISNULL(er_Agent2, ''),
					'er_agentid'		= er_agentid,
					'er_AgentType'		= er_AgentType,
					'er_Branch'			= ISNULL(er_Branch, ''),
					'er_BranchName'		= ISNULL(er_BranchName, ''),
					'er_CometId'		= ISNULL(er_CometId, ''),
					'er_Name'			= ISNULL(er_Name, ''),			
					'er_Payee'			= ISNULL(er_Payee, ''),
					'er_ShortName'		= ISNULL(er_ShortName, ''),
					'er_State'			= er_State,
					'statecode'			= statecode,
					'statuscode'		= statuscode,
					'er_Affiliateidcode'=er_Affiliateidcode,
					'er_mcode'			=er_mcode,
					'er_AccountId'		= er_AccountId,
					'er_BranchChoice'	= er_BranchChoice
			FROM dbo.STG_er_agent WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_Agency'			= ISNULL(er_Agency, ''),
					'er_Agent'			= ISNULL(er_Agent, ''),
					'er_Agent2'			= ISNULL(er_Agent2, ''),
					'er_agentid'		= er_agentid,
					'er_AgentType'		= er_AgentType,
					'er_Branch'			= ISNULL(er_Branch, ''),
					'er_BranchName'		= ISNULL(er_BranchName, ''),
					'er_CometId'		= ISNULL(er_CometId, ''),
					'er_Name'			= ISNULL(er_Name, ''),
					'er_Payee'			= ISNULL(er_Payee, ''),
					'er_ShortName'		= ISNULL(er_ShortName, ''),
					'er_State'			= er_State,
					'statecode'			= statecode,
					'statuscode'		= statuscode,
					'er_Affiliateidcode'=er_Affiliateidcode,
					'er_mcode'			=er_mcode,
					'er_AccountId'		= er_AccountId,
					'er_BranchChoice'	= er_BranchChoice
			FROM dbo.CRM_er_agent WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_agent AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_agentid = SKP.er_agentid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_agent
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