

 

CREATE PROCEDURE [dbo].[ETL_hsl_policy_linkgroup]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_hsl_policy_linkgroup
**
** Description:
**
** Example:	EXEC dbo.ETL_hsl_policy_linkgroup '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-12-16		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_hsl_policy_linkgroup',
			@TargetEntityName	NVARCHAR(50)	= 'hsl_policy',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'hsl_policy_linkgroup - Procedure', @StageTableName, @TargetEntityName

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
				@EmployerGroup			int					= 4,
				@Individual				int					= 5,
				@Medicare				int					= 6


		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate Temp Tables'

		--Make Sure Temp Tables Don't Exist
		DROP TABLE IF EXISTS #tmpTable

		-- #### DELETE SECTION IF NOT NEEDED


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_hsl_policy_linkgroup
		(
			HeaderId,
			LogId,
			hsl_policyid,
            account_er_employergroupname,
			account_name,
			account_er_currentbroker,
			account_er_officeid,
			account_er_accounttypechoice,
			account_er_acct_num,
			account_er_divisioncode,
			account_address1_line1,
			account_address1_line2,
			account_address1_city,
			account_address1_county,
			account_hsl_stateid,
			account_address1_stateorprovince,
			account_address1_postalCode,
			account_telephone1,
			account_telephone2,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'hsl_policyid'							= crmpolicy.hsl_policyid,
				'account_er_employergroupname'			= TRIM(crmpolicy.er_insuredname),
				'account_name'							= TRIM(crmpolicy.er_insuredname),
				'account_er_currentbroker'				= crmpolicy.er_agencyid,
				'account_er_officeid'					= crmagency.er_officeid,
				'account_er_accounttypechoice'			= @EmployerGroup,  
				'account_er_acct_num'					= crmpolicy.er_acct_num,
				'account_er_divisioncode'				= stbranch.AttributeValue,
				'account_address1_line1'				= TRIM(allfirm.frm_addr1),
				'account_address1_line2'				= TRIM(allfirm.frm_addr2),
				'account_address1_city'					= TRIM(allfirm.frm_city),
				'account_address1_county'				= TRIM(allfirm.frm_cnty),
				'account_hsl_stateid'					= COALESCE(crmfirmstate.hsl_stateid, crmpolicy.er_stateid),
				'account_address1_stateorprovince'		= COALESCE(TRIM(allfirm.frm_state),TRIM(crmpolicystate.hsl_abbreviation)),
				'account_address1_postalCode'			= TRIM(allfirm.frm_zip),
				'account_telephone1'					= TRIM(allfirm.frm_phone),
				'account_telephone2'					= NULL,
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'hsl_policyid',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'case_coverage'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM dbo.CRM_hsl_policy crmpolicy WITH(NOLOCK)
		INNER JOIN informix.case_coverage casecov  WITH(NOLOCK)
		    ON CONVERT(NVARCHAR(50), casecov.case_cov_id) = TRIM(crmpolicy.er_case_cov_id)
		INNER JOIN informix.all_firm allfirm WITH(NOLOCK)
			ON casecov.acct_num = allfirm.frm_num
		LEFT OUTER JOIN informix.dept_type dtype WITH(NOLOCK)
			ON dtype.dept_type = casecov.income_dept
		LEFT OUTER JOIN dbo.CRM_account crmagency WITH(NOLOCK)
			ON crmagency.accountid=crmpolicy.er_agencyid
		LEFT OUTER JOIN dbo.CRM_StringMap AS stbranch WITH (NOLOCK)
			ON dtype.branch=stbranch.AttributeValue 
						AND stbranch.ObjectTypeCode = 'hsl_policy'
						AND stbranch.AttributeName = 'er_branch'
						AND stbranch.LangId = 1033
		LEFT OUTER JOIN dbo.CRM_hsl_lineofbusiness crmlob
			ON crmlob.hsl_lineofbusinessid=crmpolicy.hsl_lineofbusinessid
		LEFT OUTER JOIN dbo.CRM_hsl_state crmfirmstate WITH(NOLOCK)
			ON crmfirmstate.hsl_abbreviation = TRIM(allfirm.frm_state) 
			AND crmfirmstate.hsl_abbreviation IS NOT NULL
		LEFT OUTER JOIN dbo.CRM_hsl_state crmpolicystate WITH(NOLOCK)
			ON crmpolicystate.hsl_stateid = crmpolicy.er_stateid
			AND crmpolicy.er_stateid IS NOT NULL
		WHERE crmpolicy.er_case_cov_id IS NOT NULL
			AND crmpolicy.hsl_groupid IS  NULL
			AND crmpolicy.er_agencyid IS NOT NULL  
			AND stbranch.AttributeValue IS NOT NULL  
			--AND crmlob.er_insuredtype = 4 --emp group  !! we can't include this clause, there are polcies that have an ins_type that does match with the Insured Type (eg Groups with policy that is for Inidivual Medicare) If they are in all_frm we need to assume they are a group #218056
			--AND crmpolicy.hsl_policyid in ('CEBC2493-C279-F011-B4CB-002248244160') -- test
		UNION
		SELECT  'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'hsl_policyid'							= crmpolicy.hsl_policyid,
				'account_er_employergroupname'			= TRIM(crmpolicy.er_insuredname),
				'account_name'							= TRIM(crmpolicy.er_insuredname),
				'account_er_currentbroker'				= crmpolicy.er_agencyid,
				'account_er_officeid'					= crmagency.er_officeid,
				'account_er_accounttypechoice'			= CASE WHEN 
															COALESCE(crmlob.er_insuredtype, 0) not in (@Individual,@Medicare) THEN @Individual   -- If the ins_type doesn't match Insured record we have to assume it's an individual(vs Medicare)  #218056
															ELSE er_insuredtype END, 
				'account_er_acct_num'					= crmpolicy.er_acct_num,
				'account_er_divisioncode'				= stbranch.AttributeValue,
				'account_address1_line1'				= TRIM(allinsured.ins_addr1),
				'account_address1_line2'				= TRIM(allinsured.ins_addr2),
				'account_address1_city'					= TRIM(allinsured.ins_city),
				'account_address1_county'				= TRIM(allinsured.ins_cnty),
				'account_hsl_stateid'					= COALESCE(crminsuredstate.hsl_stateid, crmpolicy.er_stateid),
				'account_address1_stateorprovince'		= COALESCE(TRIM(allinsured.ins_state),TRIM(crmpolicystate.hsl_abbreviation)),
				'account_address1_postalCode'			= TRIM(allinsured.ins_zip),
				'account_telephone1'					= TRIM(allinsured.phone),
				'account_telephone2'					= TRIM(allinsured.work_phone),
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'hsl_policyid',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'case_coverage'		-- #### SPECIFY SOURCE TABLES(S) NAME
			 
		FROM dbo.CRM_hsl_policy crmpolicy WITH(NOLOCK)
		INNER JOIN informix.case_coverage casecov  WITH(NOLOCK)
			ON CONVERT(NVARCHAR(50), casecov.case_cov_id) = TRIM(crmpolicy.er_case_cov_id)
		INNER JOIN informix.all_insured allinsured WITH(NOLOCK)
			ON casecov.acct_num = allinsured.ins_num
		LEFT OUTER JOIN informix.dept_type dtype WITH(NOLOCK)
			ON dtype.dept_type = casecov.income_dept 
		LEFT OUTER JOIN dbo.CRM_account crmagency WITH(NOLOCK)
			ON crmagency.accountid=crmpolicy.er_agencyid
		LEFT OUTER JOIN dbo.CRM_StringMap AS stbranch WITH (NOLOCK)
			ON dtype.branch=stbranch.AttributeValue 
						AND stbranch.ObjectTypeCode = 'hsl_policy'
						AND stbranch.AttributeName = 'er_branch'
						AND stbranch.LangId = 1033
		LEFT OUTER JOIN dbo.CRM_hsl_lineofbusiness crmlob
			ON crmlob.hsl_lineofbusinessid=crmpolicy.hsl_lineofbusinessid
		LEFT OUTER JOIN dbo.CRM_hsl_state crminsuredstate WITH(NOLOCK)
			ON crminsuredstate.hsl_abbreviation = TRIM(allinsured.ins_state) 
			AND crminsuredstate.hsl_abbreviation IS NOT NULL
		LEFT OUTER JOIN dbo.CRM_hsl_state crmpolicystate WITH(NOLOCK)
			ON crmpolicystate.hsl_stateid = crmpolicy.er_stateid
			AND crmpolicy.er_stateid IS NOT NULL
		WHERE crmpolicy.er_case_cov_id IS NOT NULL
			AND crmpolicy.hsl_groupid IS  NULL
			AND stbranch.AttributeValue =52 -- MBA
			AND crmpolicy.er_agencyid IS NOT NULL  
			and crmpolicy.hsl_lineofbusinessid is not null  
			-- AND crmlob.er_insuredtype in (5,6) --ind/mde !! We can't include this clause, there are polcies that have an ins_type that does match with the Insured Type (eg Inidivual listed with Group Medical policy) If they are in all_insured we need to assume they are an Individual #218056 
			--AND crmpolicy.hsl_policyid in ('66B31686-AF67-F011-BEC2-6045BDEF42FA','29ED75EB-AF67-F011-BEC2-7CED8D21B8EB') -- test
			 
		--Prepare key
		UPDATE dbo.STG_hsl_policy_linkgroup 
			SET matchuniqueaccountkey= TRIM(CONCAT(account_er_employergroupname,
		account_name,account_er_currentbroker
		,account_er_officeid,account_er_accounttypechoice,
		account_er_acct_num,
		account_hsl_stateid,
		account_er_divisioncode))

		--Prepare Unique account data to create new Emp group/Individual/Medicare
		DROP TABLE IF EXISTS #temp_policy_newuniqueaccount
		SELECT * INTO #temp_policy_newuniqueaccount
		FROM (
		SELECT	  
			NEWID() AS newaccountid,	 					 
			TRIM(CONCAT(account_er_employergroupname,account_name,account_er_currentbroker,account_er_officeid,account_er_accounttypechoice,account_er_acct_num,account_hsl_stateid,account_er_divisioncode)) AS matchuniqueaccountkey
			FROM STG_hsl_policy_linkgroup
			GROUP BY account_er_employergroupname,account_name,account_er_currentbroker,				 
			account_er_officeid,account_er_accounttypechoice,	account_er_acct_num,account_hsl_stateid,					 
			account_er_divisioncode	
			) x

		--SELECT
		--stg.RowId,stg.hsl_policyid,x.newaccountid 
		--Set Unique Account Id on each record
		UPDATE stg SET newaccountid=x.newaccountid
		FROM
			dbo.STG_hsl_policy_linkgroup stg
			LEFT OUTER JOIN 
			#temp_policy_newuniqueaccount x 
				ON  stg.matchuniqueaccountkey =X.matchuniqueaccountkey		
		 
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_hsl_policy_linkgroup AS Tgt
		USING (
					SELECT	hsl_policyid
					FROM dbo.CRM_hsl_policy WITH (NOLOCK)
				) AS Src
			ON Tgt.hsl_policyid = Src.hsl_policyid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE';

		--WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
		--	THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, hsl_policyid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.hsl_policyid, @RunDate, 'DELETE', 'D365', Src.hsl_policyid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		--SET @Step = 'Skip Unchanged Records'
		--;
		--WITH CTE AS
		--(
		--	SELECT	 
		--			'hsl_policyid'						= hsl_policyid
		--	FROM dbo.STG_hsl_policy WITH (NOLOCK)
		--	WHERE RowAction  = 'UPDATE'

		--	INTERSECT

		--	SELECT	'hsl_policyid'						= hsl_policyid
		--	FROM dbo.CRM_hsl_policy WITH (NOLOCK)
		--)
		--UPDATE STG 
		--SET RowAction = 'SKIP'
		--FROM dbo.STG_hsl_policy AS STG
		--	INNER JOIN CTE AS SKP
		--		ON STG.hsl_policyid = SKP.hsl_policyid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_hsl_policy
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