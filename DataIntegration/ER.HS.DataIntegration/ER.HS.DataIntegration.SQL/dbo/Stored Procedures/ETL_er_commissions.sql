


 
CREATE PROCEDURE [dbo].[ETL_er_commissions]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_commissions
**
** Description:
**
** Example:	EXEC dbo.ETL_er_commissions '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-02-11		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_commissions',
			@TargetEntityName	NVARCHAR(50)	= 'er_commissions',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_commissions - Procedure', @StageTableName, @TargetEntityName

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
				@Today					Date				= GETDATE()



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
			SELECT 'Broker' AS DisplayName, 'BR' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Account Executive' AS DisplayName, 'AE' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Broker Consultant' AS DisplayName, 'BC' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Account Manager' AS DisplayName, 'AM' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'House' AS DisplayName, 'H' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Retention Rep' AS DisplayName, 'RR' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Support Rep' AS DisplayName, 'SR' AS ExternalValue, 'er_agentrole' AS PicklistName UNION
			SELECT 'Premium' AS DisplayName, 'P' AS ExternalValue, 'er_percentof' AS PicklistName   UNION
			SELECT 'Gross Commission' AS DisplayName, 'C' AS ExternalValue, 'er_percentof' AS PicklistName   UNION
			SELECT 'Net Commission' AS DisplayName, 'N' AS ExternalValue, 'er_percentof' AS PicklistName    UNION 
			SELECT 'No' AS DisplayName, 'N' AS ExternalValue, 'er_NonPay' AS PicklistName   UNION
			SELECT 'Yes' AS DisplayName, 'Y' AS ExternalValue, 'er_NonPay' AS PicklistName   UNION
			SELECT 'No' AS DisplayName, '' AS ExternalValue, 'er_NonPay' AS PicklistName   
		),
		PrimaryCommissions AS
		(
			SELECT 
				c.case_cov_id,
				a.agent_type, 
				c.agent_cov_comm_id,
				CASE 
					WHEN ROW_NUMBER() OVER (PARTITION BY c.case_cov_id, a.agent_type ORDER BY COALESCE(c.agent_exp_date, '2099-01-01') DESC, c.agent_cov_comm_id) = 1 
					THEN 1 
					ELSE 0 
				END AS IsPrimary
			FROM 
				informix.agent_cov_comm c
			INNER JOIN 
				informix.agent a ON c.agent_id = a.agent_id
			WHERE 
				a.agent_type IN ('A', 'S') 
			--AND c.case_cov_id IN (2465307, 2465314)
			
		)

		INSERT INTO dbo.STG_er_commissions
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			er_AgentId,
			er_AgentRole,
			er_CommissionsId,
			er_agent_cov_comm_id,
			er_CommissionType,
			er_EffectiveDate,
			er_ExpirationDate,
			er_NonPay,
			er_PayablePct_Yr1,
			er_PayablePct_Yr2,
			er_PayablePct_Yr3,
			er_PayablePEPM_Yr1,
			er_PayablePEPM_Yr2,
			er_PayablePEPM_Yr3,
			er_PercentOf,
			er_PolicyId,
			er_IsPrimary,
			statecode,
			statuscode,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
			 
				'er_AgentId'			= er_AgentId.er_agentid,		 --#### AGENT COULD BE BROKER OR AE
				'er_AgentRole'			=  (CASE WHEN agent.agent_type= 'S' THEN 1 
										   WHEN agent.agent_type= 'A' THEN 2 ELSE NULL END), -- er_AgentRole.AttributeValue,
				'er_CommissionsId'		=  ISNULL(CRM_er_commissions.er_commissionsid,	crm_commissions.er_commissionsid)	, --#### ALTERNATE KEY
				'er_agent_cov_comm_id'	= CAST(agent_cov_comm.agent_cov_comm_id AS NVARCHAR(100)),		 --#### ALTERNATE KEY
				'er_CommissionType'		= er_CommissionType.AttributeValue,
				'er_EffectiveDate'		= agent_cov_comm.agent_eff_date,
				'er_ExpirationDate'		= agent_cov_comm.agent_exp_date,
				-- 'er_Name' WILL BE SET by a Workflow	= CONCAT(er_AgentId.er_name,' - '+er_AgentId.er_CometId,' - '+ TRIM(agent_cov_comm.agent_role)),		
				'er_NonPay'				= er_NonPay.AttributeValue,		 --#### N (BROKER IS PAID), Y (BROKER IS NOT PAID), NULL (BROKER IS PAID), 0 (OLD DATA IGNORE) , P(OLD DATA IGNORE)
				'er_PayablePct_Yr1'		= (CASE WHEN agent_cov_comm.CommTypeId=2 THEN agent_cov_comm.agcc_new_comm_pct ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 2
				'er_PayablePct_Yr2'		= (CASE WHEN agent_cov_comm.CommTypeId=2 THEN agent_cov_comm.agcc_renew_comm_pc ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 2
				'er_PayablePct_Yr3'		= (CASE WHEN agent_cov_comm.CommTypeId=2 THEN agent_cov_comm.agcc_renew_comm_pc2 ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 2
				'er_PayablePEPM_Yr1'	= (CASE WHEN agent_cov_comm.CommTypeId=4 THEN agent_cov_comm.agcc_new_comm_pct ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 4
				'er_PayablePEPM_Yr2'	= (CASE WHEN agent_cov_comm.CommTypeId=4 THEN agent_cov_comm.agcc_renew_comm_pc ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 4
				'er_PayablePEPM_Yr3'	= (CASE WHEN agent_cov_comm.CommTypeId=4 THEN agent_cov_comm.agcc_renew_comm_pc2 ELSE NULL END),		 --#### ONLY IF COMMTYPEID = 4
				'er_PercentOf'			= er_PercentOf.AttributeValue,		 --#### WHERE XXXXX IS P=PREMIUM, C=GROSS COMMISSION, N=NET COMMISSION
				'er_PolicyId'			= er_PolicyId.hsl_policyid,
				
										-- Only use the Is Primary Flag from CRM with new records (NEW record has CRM_ID and Expiration has not past)
				'er_IsPrimary'			= CASE WHEN case_cov.crm_id IS NULL or agent_cov_comm.agent_exp_date <= @Today
												THEN primaryComm.IsPrimary 
												ELSE crm_commissions.er_IsPrimary
											END,
				'statecode'				=0,--=(CASE WHEN crm_policy.hsl_policyid is not null AND crm_commissions.er_agentid is null AND crm_commissions.er_agent_cov_comm_id is null THEn 1 ELSE 0 END),					
				'statuscode'			=1,--=(CASE WHEN crm_policy.hsl_policyid is not null AND crm_commissions.er_agentid is null AND crm_commissions.er_agent_cov_comm_id is null THEn 2 ELSE 1 END),					
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'agent_cov_comm_id',		-- SPECIFY SOURCE ID
				'SourceName'							= 'agent_cov_comm'		--  SPECIFY SOURCE TABLES(S) NAME
	 
		FROM informix.agent_cov_comm AS agent_cov_comm WITH (NOLOCK)
			left join informix.case_coverage case_cov on case_cov.case_cov_id=agent_cov_comm.case_cov_id

			-- er_agentrole
			LEFT JOIN informix.agent as agent on agent_cov_comm.agent_id = agent.agent_id	
			
			-- Is_Primary
			LEFT JOIN PrimaryCommissions AS primaryComm
				ON agent_cov_comm.case_cov_id = primaryComm.case_cov_id 
				AND agent_cov_comm.agent_cov_comm_id = primaryComm.agent_cov_comm_id
				AND case_cov.case_cov_id = primaryComm.case_cov_id
				AND case_cov.crm_id IS NULL
		
			--er_commissiontype
			LEFT OUTER JOIN dbo.CRM_StringMap AS er_commissiontype WITH (NOLOCK)
				ON agent_cov_comm.CommTypeId = er_commissiontype.AttributeValue
					AND er_commissiontype.ObjectTypeCode = 'er_commissions'
					AND er_commissiontype.AttributeName = 'er_commissiontype'
					AND er_commissiontype.LangId = 1033

			--er_percentof
			LEFT OUTER JOIN StringMap_CTE AS percentof_cte
				ON percentof_cte.ExternalValue=TRIM(agent_cov_comm.agcc_pct_of) AND percentof_cte.PicklistName='er_percentof'
			LEFT OUTER JOIN dbo.CRM_StringMap AS er_percentof WITH (NOLOCK)
				ON percentof_cte.DisplayName=er_percentof.Value 
					AND er_percentof.ObjectTypeCode = 'er_commissions'
					AND er_percentof.AttributeName = 'er_percentof'
					AND er_percentof.LangId = 1033

			--er_NonPay
			--687411	NULL
			--3	0
			--2830101	N
			--381	P
			--90528	Y
			LEFT OUTER JOIN StringMap_CTE AS NonPay_cte
				ON NonPay_cte.ExternalValue=TRIM(ISNULL(agent_cov_comm.non_pay,'')) AND NonPay_cte.PicklistName='er_NonPay'
			LEFT OUTER JOIN dbo.CRM_StringMap AS er_NonPay WITH (NOLOCK)
				ON NonPay_cte.DisplayName=er_NonPay.Value 
					AND er_NonPay.ObjectTypeCode = 'er_commissions'
					AND er_NonPay.AttributeName = 'er_NonPay'
					AND er_NonPay.LangId = 1033
			
			--existing record by er_agent_cov_comm_id
			LEFT OUTER JOIN dbo.CRM_er_commissions AS CRM_er_commissions WITH (NOLOCK)
				ON CAST(agent_cov_comm.agent_cov_comm_id AS NVARCHAR(100))=CRM_er_commissions.er_agent_cov_comm_id
				
			--er_AgentId
			LEFT OUTER JOIN dbo.CRM_er_agent AS er_AgentId WITH (NOLOCK)
				ON CAST(agent_cov_comm.agent_id AS NVARCHAR(100)) = er_AgentId.er_cometid          
		
			--er_PolicyId
			LEFT OUTER JOIN dbo.CRM_hsl_policy AS er_PolicyId WITH (NOLOCK)
				ON CAST(agent_cov_comm.case_cov_id AS NVARCHAR(100)) = er_PolicyId.er_case_cov_id   

			LEFT OUTER JOIN dbo.CRM_hsl_policy AS crm_policy WITH (NOLOCK)
			ON case_cov.crm_id=CAST(crm_policy.hsl_policyid AS NVARCHAR(100)) and case_cov.crm_id is not null

			LEFT OUTER Join CRM_er_commissions crm_commissions
			on  crm_commissions.er_policyid=crm_policy.hsl_policyid and crm_commissions.er_agentid=er_AgentId.er_agentid and crm_policy.hsl_policyid is not null and crm_commissions.er_agentid is not null


	
		--Temp code
		--LEFT OUTER JOIN dbo.case_cov AS case_cov WITH (NOLOCK)
		--		ON CAST(case_cov.crmid AS NVARCHAR(100)) = er_PolicyId.hsl_policyid
			
		--	-- temp code
		--	LEFT OUTER JOIN dbo.CRM_er_commissions AS CRM_er_commissions1 WITH (NOLOCK)
		--		ON CRM_er_commissions1.er_agentid=er_AgentId.er_agentid and CRM_er_commissions1.er_policyid=er_PolicyId.hsl_policyid
		--		AND er_AgentId.er_agentid is NOT NULL and er_PolicyId.hsl_policyid IS NOT NULL
			
			WHERE er_PolicyId.hsl_policyid IS NOT NULL 
			--and agent_cov_comm.case_cov_id IN (2465307, 2465314)						
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_commissions AS Tgt
		USING (
					SELECT	er_commissionsid
					FROM dbo.CRM_er_commissions WITH (NOLOCK)
				) AS Src
			ON Tgt.er_commissionsid = Src.er_commissionsid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, er_commissionsid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.er_commissionsid, @RunDate, 'DELETE', 'D365', Src.er_commissionsid);


		SET @Step = 'Skip/Ingore records where the policy isnt in Comet'
		UPDATE stg
		SET RowAction='SKIP'
		FROM dbo.STG_er_commissions stg 
			INNER JOIN dbo.CRM_er_commissions crm on stg.er_CommissionsId=crm.er_commissionsid
			INNER JOIN dbo.CRM_hsl_policy p on p.hsl_policyid=crm.er_policyid 
		WHERE RowAction='DELETE' and crm.er_agent_cov_comm_id is null and p.er_case_cov_id is null

		SET @Step = 'Inactivate records that cant be matched to Comet records'
		UPDATE stg
		set statecode=1,
		statuscode=2,
		RowAction='INACTIVE'
		FROM dbo.STG_er_commissions stg 
			INNER JOIN dbo.CRM_er_commissions crm on stg.er_CommissionsId=crm.er_commissionsid
			INNER JOIN dbo.CRM_hsl_policy p on p.hsl_policyid=crm.er_policyid 
		WHERE RowAction='DELETE' and crm.er_agent_cov_comm_id is null and p.er_case_cov_id is not null
		
		

		

		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_AgentId'			= er_AgentId,
					'er_AgentRole'			= er_AgentRole,
					'er_CommissionsId'		= er_CommissionsId,
					'er_agent_cov_comm_id'	= er_agent_cov_comm_id,
					'er_CommissionType'		= er_CommissionType,
					'er_EffectiveDate'		= er_EffectiveDate,
					'er_ExpirationDate'		= er_ExpirationDate,
					'er_NonPay'				= er_NonPay,
					'er_PayablePct_Yr1'		= er_PayablePct_Yr1,
					'er_PayablePct_Yr2'		= er_PayablePct_Yr2,
					'er_PayablePct_Yr3'		= er_PayablePct_Yr3,
					'er_PayablePEPM_Yr1'	= er_PayablePEPM_Yr1,
					'er_PayablePEPM_Yr2'	= er_PayablePEPM_Yr2,
					'er_PayablePEPM_Yr3'	= er_PayablePEPM_Yr3,
					'er_PercentOf'			= er_PercentOf,
					'er_PolicyId'			= er_PolicyId,
					'er_IsPrimary'			= er_IsPrimary,
					'statecode'				=statecode,
					'statuscode'			=statuscode
			FROM dbo.STG_er_commissions WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_AgentId'			= er_AgentId,
					'er_AgentRole'			= er_AgentRole,
					'er_CommissionsId'		= er_CommissionsId,
					'er_agent_cov_comm_id'	= er_agent_cov_comm_id,
					'er_CommissionType'		= er_CommissionType,
					'er_EffectiveDate'		= er_EffectiveDate,
					'er_ExpirationDate'		= er_ExpirationDate,
					'er_NonPay'				= er_NonPay,
					'er_PayablePct_Yr1'		= er_PayablePct_Yr1,
					'er_PayablePct_Yr2'		= er_PayablePct_Yr2,
					'er_PayablePct_Yr3'		= er_PayablePct_Yr3,
					'er_PayablePEPM_Yr1'	= er_PayablePEPM_Yr1,
					'er_PayablePEPM_Yr2'	= er_PayablePEPM_Yr2,
					'er_PayablePEPM_Yr3'	= er_PayablePEPM_Yr3,
					'er_PercentOf'			= er_PercentOf,
					'er_PolicyId'			= er_PolicyId,
					'er_IsPrimary'			= er_IsPrimary,
					'statecode'				=statecode,
					'statuscode'			=statuscode
			FROM dbo.CRM_er_commissions WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_commissions AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_commissionsid = SKP.er_commissionsid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_commissions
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