



CREATE PROCEDURE [dbo].[ETL_hsl_policy]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_hsl_policy
**
** Description:
**
** Example:	EXEC dbo.ETL_hsl_policy '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-27		HS.Elabashosky		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_hsl_policy',
			@TargetEntityName	NVARCHAR(50)	= 'hsl_policy',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'hsl_policy - Procedure', @StageTableName, @TargetEntityName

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
				@Currentdate			Datetime			= GETDATE()

		DECLARE @FiveYearsAgoStratingJanOne DATE;
		SET @FiveYearsAgoStratingJanOne = CAST(CAST(YEAR(GETDATE()) - 5 AS VARCHAR(4)) + '-01-01' AS DATE);
		
		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate Temp Tables'
		
		--Make Sure Temp Tables Don't Exist

		DROP TABLE IF EXISTS #temp_policy_status_mapping
			SELECT * INTO #temp_policy_status_mapping
			   FROM (SELECT y.*,stringmap.AttributeValue FROM (
					SELECT 'Active' AS DisplayName, 'A' AS ExternalValue, 'statecode' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, 'I' AS ExternalValue, 'statecode' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, 'C' AS ExternalValue, 'statecode' AS PicklistName UNION
					SELECT 'Active' AS DisplayName, 'A' AS ExternalValue, 'statuscode' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, 'I' AS ExternalValue, 'statuscode' AS PicklistName UNION
					SELECT 'Canceled' AS DisplayName, 'C' AS ExternalValue, 'statuscode' AS PicklistName 
					) y
					LEFT OUTER JOIN dbo.CRM_StringMap AS stringmap WITH (NOLOCK)
					ON  y.DisplayName = stringmap.Value
						AND stringmap.ObjectTypeCode = 'hsl_policy'
						AND stringmap.AttributeName = y.PicklistName
						AND stringmap.LangId = 1033
			)  AS x

		DROP TABLE IF EXISTS #temp_policy_additional_data
			SELECT * INTO #temp_policy_additional_data
			   FROM ( 
					SELECT  
						case_cov_id,
						TRIM(COALESCE(f.frm_name,
						CONCAT(COALESCE(NULLIF(TRIM(i.first_name),'') + ' ',''), COALESCE(NULLIF(TRIM(i.mi),'') + ' ',''), COALESCE(NULLIF(TRIM(i.last_name),'') + ' ',''), COALESCE(NULLIF(TRIM(i.sir_name),''),'')))) AS InsuredName,
						RTRIM(LTRIM(COALESCE(p.State_id, f.frm_state, i.ins_state))) AS State
					FROM informix.case_coverage p
					LEFT OUTER JOIN informix.all_firm f ON p.acct_num = f.frm_num
					LEFT OUTER JOIN informix.all_insured i ON p.acct_num = i.ins_num
			)  AS x

	
		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------	
		SET @Step = 'Load Data from Source into STAGE Table'


	  ;WITH CTE_Agent_Agency AS
		(
			SELECT case_cov_id,agent_id,er_accountid,er_officeid
			FROM(
					SELECT 
						coverage.case_cov_id
						,a.agent_id
						,erAgent.er_accountid
						,ag.er_officeid
						, ROW_NUMBER() OVER (PARTITION BY coverage.case_cov_id ORDER BY COALESCE(comm.agent_exp_date, '2099-01-01') DESC, comm.agent_cov_comm_id) AS RowNo
					FROM informix.agent_cov_comm AS comm
					INNER JOIN informix.agent a WITH(NOLOCK)
						ON comm.agent_id = a.agent_id and a.agent_type = 'S'
					INNER JOIN informix.case_coverage AS coverage WITH(NOLOCK)
						ON coverage.case_cov_id = comm.case_cov_id
					INNER JOIN CRM_er_agent AS erAgent WITH(NOLOCK)
						ON erAgent.er_cometid = CAST(a.agent_id AS NVARCHAR(100))
					LEFT OUTER JOIN dbo.CRM_account AS ag WITH(NOLOCK)
						ON ag.accountid = erAgent.er_accountid
						 
				) X
			WHERE X.RowNo =1
		)	


		INSERT INTO dbo.STG_hsl_policy
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			hsl_policyid,
			er_Acct_Num,
			er_Acq_Type,
			er_Associationid,
			er_CanceledBy,
			er_CanceledOn,
			er_CancellationReasonCodeId,
			er_carrier_customer_id,
			er_case_cov_id,
			er_CommissionCarrierId,
			er_CommissionSchedule_Yr2_Id,
			er_CommissionSchedule_Yr3_Id,
			er_CommissionScheduleId,
			er_CommissionType,
			er_DBL_BenPayPct,
			er_DBL_BenType,
			er_DBL_NumFemaleLives,
			er_DBL_NumMaleLives,
			er_DBL_PremRate,
			er_DBL_RenewalDate,
			er_DepartmentId,
			er_EligibleEmployees,
			er_Est_Comm,
			er_Est_Prem,
			er_InsuranceCarrierId,
			er_InsuredName,
			er_LastCommission,
			er_LastPaidTo,
			er_LastPremium,
			er_NegotiatedPct,
			er_NegotiatedPct_Yr2,
			er_NegotiatedPct_Yr3,
			er_NegotiatedPEPM,
			er_NegotiatedPEPM_Yr2,
			er_NegotiatedPEPM_Yr3,
			er_NewBusinessEffectiveDate,
			er_NumEnrolled,
			er_Option,
			er_OriginationDate,
			er_Prev_Pol_Num,
			er_PreviousCommissionCarrierId,
			er_ReinstatedBy,
			er_reinstatedDate,
			er_Ren_Mode,
			er_RenewalDate,
			er_stateid,
			er_Status,
			hsl_effectivedate,
			hsl_groupid,
			hsl_lineofbusinessid,
			hsl_policynumber,
			er_branch,
			er_ncsrequestid,
			er_cancellationreasonid,
			er_cancellationdate,
			er_cancellationoption,
			hsl_terminationdate,
			overriddencreatedon,
			StateCode,
			StatusCode,
			er_agencyid, 
			er_officeid, 
			er_cometbranchname, --#225600
			er_departmentname, --#225600
			-- #### REVIEW FIELDS - END
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
			
		)
		SELECT  'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'hsl_policid'						= ISNULL(hsl_policy.hsl_policyid,hsl_policy_crmid.hsl_policyid),
				'er_Acct_Num'						= case_coverage.acct_num,		-- #### 100
				'er_Acq_Type'						= acq_type.AttributeValue,		-- #### 97.9		 --#### PICKLIST  (THIS IS THE INFORMIX.ACQ_TYPES)
				'er_Associationid'					= er_Associationid.accountid,		-- #### 0.28		 --#### ASSOCIATION
				'er_CanceledBy'						= trim(coalesce(CanceledBy.first_name, '')) + ' ' + trim(coalesce(CanceledBy.last_name, '')),
				'er_CanceledOn'						= case_coverage.canceled_on,		-- #### 68.8		 --#### THE DATE ENTERED
				'er_CancellationReasonCodeId'		= CASE WHEN case_coverage.cc_cancel_date is not null THEN er_CancellationReasonCodeId.er_cancellationreasoncodeid ELSE NULL END,		-- #### 94.17
				'er_carrier_customer_id'			= case_coverage.carrier_customer_id,		-- #### 19.45		 --#### THE CARRIER PROVIDE THIS NUMBER, MIGHT BE LIKE AN ALTERNATE GROUP#
				'er_case_cov_id'					= case_coverage.case_cov_id,		-- #### 100
				'er_CommissionCarrierId'			= er_CommissionCarrierId.accountid,		-- #### 100		 --#### THIS IS THE COMMISSION CARRIER. THE ONE PAYS THE COMMISSION
				'er_CommissionSchedule_Yr2_Id'		= er_CommissionSchedule_Yr2_Id.er_commissionscheduleid,		-- #### 75.25		 --#### SEE CARR_COMM_ID
				'er_CommissionSchedule_Yr3_Id'		= er_CommissionSchedule_Yr3_Id.er_commissionscheduleid,		-- #### 75.25
				'er_CommissionScheduleId'			= er_CommissionScheduleId.er_commissionscheduleid,		-- #### 75.25		 --#### THE TYPE OF COMMISSION PAID (SEE INFORMIX.COMMSCHD)
				'er_CommissionType'					= case_coverage.CommType,		-- #### 100		 --#### % OF PREMIUM, NEGOTIATED PREMIUM, PEPM, NEGOTIATED PEPM  ALSO LINKED TO COMMISSION SCHEDULE  GLOBAL PICKLIST ER_COMMISSIONTYPE
				'er_DBL_BenPayPct'					= case_coverage.ben_pay_pct,		-- #### 33.82
				'er_DBL_BenType'					= case_coverage.ben_type,		-- #### 32.01
				'er_DBL_NumFemaleLives'				= case_coverage.num_fem_lives,		-- #### 6.47
				'er_DBL_NumMaleLives'				= case_coverage.num_male_lives,		-- #### 12.82
				'er_DBL_PremRate'					= TRIM(case_coverage.prem_rate),		-- #### 37.14		 --#### LOTS OF WHITE SPACE, STRING VALUE SHOWING NUMBERS
				'er_DBL_RenewalDate'				= case_coverage.cc_dbl_renewal_date,		-- #### 1.09
				'er_DepartmentId'					= er_DepartmentId.er_departmentid,
				'er_EligibleEmployees'				= case_coverage.cc_num_ees,		-- #### 55.47
				'er_Est_Comm'						= case_coverage.est_comm,		-- #### 100
				'er_Est_Prem'						= case_coverage.est_prem,		-- #### 100
				'er_InsuranceCarrierId'				= er_InsuranceCarrierId.accountid,		-- #### 100		 --#### THIS IS THE COMPANY PROVIDING THE INSURANCE
				'er_InsuredName'					= policydata.InsuredName ,		    -- #### 100		 --#### IF ACCOUNT(GROUP/INIDIVIDUAL) ISN'T IN CRM THEN THIS IS NAME FROM THE ALL_FIRM(GROUP) OR ALL_INSURED(INDIVIDUAL) #224477: include middle initial(mi)  and sir_name
				'er_LastCommission'					= case_coverage.cc_last_comm,		-- #### 93.32
				'er_LastPaidTo'						= case_coverage.cc_last_paid_to,		-- #### 93.42
				'er_LastPremium'					= case_coverage.cc_last_premium,		-- #### 93.32
				'er_NegotiatedPct'					= case_coverage.cc_expect_pct,		-- #### 55		 --#### IF THE COMMTYPE IS NEGOTIATED PEPM THIS IS THE PERCENTAGE.   FOR NON-NEGOTIATED  COMMTYPES, THE PERCENTAGE COMES FROM THE COMMSCHD
				'er_NegotiatedPct_Yr2'				= case_coverage.cc_expect_pct_yr2,		-- #### 58.69		 --#### IF THE COMMTYPE IS NEGOTIATED PREMIUM THIS IS THE PERCENTAGE
				'er_NegotiatedPct_Yr3'				= case_coverage.cc_expect_pct_yr3,		-- #### 58.69		 --#### IF THE COMMTYPE IS NEGOTIATED PREMIUM THIS IS THE PERCENTAGE
				'er_NegotiatedPEPM'					= case_coverage.cc_expect_pct,		-- #### 55		 --#### IF THE COMMTYPE IS NEGOTIATED PEPM THIS IS THE DOLLAR AMOUNT.  FOR NON-NEGOTIATED  COMMTYPES, THE PERCENTAGE COMES FROM THE COMMSCHD
				'er_NegotiatedPEPM_Yr2'				= case_coverage.cc_expect_pct_yr2,		-- #### 58.69		 --#### IF THE COMMTYPE IS NEGOTIATED PEPM THIS IS THE DOLLAR AMOUNT
				'er_NegotiatedPEPM_Yr3'				= case_coverage.cc_expect_pct_yr3,		-- #### 58.69		 --#### IF THE COMMTYPE IS NEGOTIATED PEPM THIS IS THE DOLLAR AMOUNT
				'er_NewBusinessEffectiveDate'		= case_coverage.cc_carr_eff_date,		-- #### 99.96		 --#### THE DATE WHEN FIRST CHECK RECV.
				'er_NumEnrolled'					= case_coverage.cc_num_enrolled,		-- #### 99.93
				'er_Option'							= case_coverage.cc_option,		-- #### 36.14		 --#### NOTES ENTERED BY BC.  MAKE THIS FIELD READ ONLY ON THE FORM.
				'er_OriginationDate'				= case_coverage.cc_incep_date,		-- #### 100		 --#### ORIGINATION DATE
				'er_Prev_Pol_Num'					= TRIM(case_coverage.prev_pol_num),		-- #### 9.14		 --#### PREVIOUS POLICY/GROUP NUMBER
				'er_PreviousCommissionCarrierId'	= er_PreviousCommissionCarrierId.accountid,		-- #### 1.48
				'er_ReinstatedBy'					= trim(coalesce(ReinstancedBy.first_name, '')) + ' ' + trim(coalesce(ReinstancedBy.last_name, '')),	
				'er_reinstatedDate'					= case_coverage.reinstated_on,		-- #### 7.32		 --#### IF CANCELLED, THEN CHECK CAME IN, THE POLICY IS REINSTATED
				'er_Ren_Mode'						= TRIM(ren_modes.ren_mode_desc) ,		-- #### 100		 --#### TRANSFORM USING INFORMIX.REN_MODES (ANNUALLY, BI-MONTHLY, ETC)
				'er_RenewalDate'					= case_coverage.renewal_date,		-- #### 98.83
				'er_stateid'						= er_stateid.hsl_stateid,		 --#### ER_STATEID FROM THE POLICY IF NOT ON THE POLICY THEN USE STATE FROM ALL_FIRM OR ALL_INDIVIDUAL 
				'er_Status'							= case_coverage.cc_status,		-- #### 100		 --#### RELEATED TO CC_STATUS TABLE
				'hsl_effectivedate'					= case_coverage.cc_eff_date,		-- #### 100
				'hsl_groupid'						= COALESCE(hsl_policy.hsl_groupid,hsl_policy_crmid.hsl_groupid),
				'hsl_lineofbusinessid'				= hsl_lineofbusinessid.hsl_lineofbusinessid,		-- #### 100
				'hsl_policynumber'					= TRIM(case_coverage.cc_group),		-- #### 100		 --#### POLICY NUMBER
				'er_branch'							= case when dept_type.branch = 52 then 52 else 51 end,
				'er_ncsrequestid'					= case when (hsl_policy_crmid.hsl_policyid is not null and hsl_policy_crmid.er_case_cov_id is null) or 
															(ISNULL(hsl_policy.hsl_terminationdate,hsl_policy_crmid.hsl_terminationdate) is null and case_coverage.cc_cancel_date is not null) then null 
														else ISNULL(hsl_policy.er_ncsrequestid,hsl_policy_crmid.er_ncsrequestid) end,
				'er_cancellationreasonid'			= CASE WHEN hsl_policy.hsl_policyid is not null THEN
															(CASE when hsl_policy.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																then null 
																else hsl_policy.er_cancellationreasonid 
															end)
															WHEN hsl_policy_crmid.hsl_policyid is not null THEN
																(CASE when hsl_policy_crmid.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																	then null 
																	else hsl_policy_crmid.er_cancellationreasonid 
																end)
														END,
				'er_cancellationdate'				= CASE WHEN hsl_policy.hsl_policyid is not null THEN
															(CASE when hsl_policy.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																then null 
																else hsl_policy.er_cancellationdate end)
															WHEN hsl_policy_crmid.hsl_policyid is not null THEN
																(CASE when hsl_policy_crmid.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																then null 
																else hsl_policy_crmid.er_cancellationdate end)
														END,
				'er_cancellationoption'				= CASE WHEN hsl_policy.hsl_policyid is not null THEN
															(CASE when hsl_policy.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																then null 
																else hsl_policy.er_cancellationoption end)
															WHEN hsl_policy_crmid.hsl_policyid is not null THEN
															(CASE when hsl_policy_crmid.er_reinstateddate<>case_coverage.reinstated_on and case_coverage.reinstated_on is not null 
																then null 
																else hsl_policy_crmid.er_cancellationoption end)
														END,
				'hsl_terminationdate'				= case_coverage.cc_cancel_date,		-- #### 68.76		 --#### POLICY END DATE
				'overriddencreatedon'				= CASE WHEN COALESCE(case_coverage.added_on, case_coverage.cc_incep_date) > @Currentdate THEN NULL ELSE DATEADD(HOUR, 5, COALESCE(case_coverage.added_on, case_coverage.cc_incep_date)) END,		-- There are some bad dates,  if we try to set a date in the future the enitre batch(200 records) will fail.
				'StateCode'							= statecode.AttributeValue,
				'StatusCode'						= statuscode.AttributeValue,

				'er_agencyid'						= COALESCE(hsl_policy.er_agencyid,hsl_policy_crmid.er_agencyid,erAgency.er_accountid),

				'er_officeid'					= COALESCE(hsl_policy.er_officeid, hsl_policy_crmid.er_officeid,erAgency.er_officeid),
				'er_cometbranchname'				= TRIM(adminsite.branch_descr), --#### US225600 - MAP DEPARTMENT AND BRANCH. /*SELECT B.BRANCH_DESCR FROM INFORMIX.CASE_COVERAGE P LEFT JOIN INFORMIX.DEPT_TYPE D ON P.INCOME_DEPT = D.DEPT_TYPE LEFT JOIN INFORMIX.ADMIN_SITE B ON D.BRANCH = B.BRANCH*/
				'er_departmentname'					= TRIM(dept_type.dept_descr), ----#### US225600 - MAP DEPARTMENT AND BRANCH. /*NEED JOIN INCOME_DEPT WITH DEPT_TYPE.DEPT_TYPE  TO GET THE NAME*/
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= '####',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'case_coverage'		-- #### SPECIFY SOURCE TABLES(S) NAME
		 
		FROM informix.case_coverage AS case_coverage WITH (NOLOCK)
		INNER JOIN #temp_policy_additional_data AS policydata WITH (NOLOCK)
			ON policydata.case_cov_id=case_coverage.case_cov_id
		LEFT OUTER JOIN informix.ren_modes ren_modes WITH (NOLOCK) on ren_modes.ren_mode_id=case_coverage.cc_ren_mode

		LEFT OUTER JOIN dbo.CRM_hsl_policy AS hsl_policy WITH (NOLOCK)
			ON CONVERT(NVARCHAR(50), case_coverage.case_cov_id) = hsl_policy.er_case_cov_id

		LEFT OUTER JOIN dbo.CRM_hsl_policy AS hsl_policy_crmid WITH (NOLOCK)
			ON CONVERT(NVARCHAR(50), case_coverage.crm_id) = CAST(hsl_policy_crmid.hsl_policyid AS NVARCHAR(50))

			--er_Associationid
		LEFT OUTER JOIN dbo.CRM_account AS er_Associationid WITH (NOLOCK)
			ON case_coverage.cc_assoc = er_Associationid.er_AssociationCometId

			--er_CancellationReasonCodeId
		LEFT OUTER JOIN dbo.CRM_er_cancellationreasoncode AS er_CancellationReasonCodeId WITH (NOLOCK)
			ON case_coverage.reason_code = er_CancellationReasonCodeId.er_code

			--er_CommissionCarrierId
			LEFT OUTER JOIN dbo.CRM_account AS er_CommissionCarrierId 
				ON CAST(case_coverage.agent_carr_id AS NVARCHAR(50)) = er_CommissionCarrierId.er_agent_carr_id

			--er_CommissionSchedule_Yr2_Id
			LEFT OUTER JOIN dbo.CRM_er_commissionschedule AS er_CommissionSchedule_Yr2_Id WITH (NOLOCK)
				ON case_coverage.carr_comm_id_yr2 = er_CommissionSchedule_Yr2_Id.er_comm_code_id

			--er_CommissionSchedule_Yr3_Id
			LEFT OUTER JOIN dbo.CRM_er_commissionschedule AS er_CommissionSchedule_Yr3_Id WITH (NOLOCK)
				ON case_coverage.carr_comm_id_yr3 = er_CommissionSchedule_Yr3_Id.er_comm_code_id

			--er_CommissionScheduleId
			LEFT OUTER JOIN dbo.CRM_er_commissionschedule AS er_CommissionScheduleId WITH (NOLOCK)
				ON case_coverage.carr_comm_id = er_CommissionScheduleId.er_comm_code_id

			--er_Branch
			LEFT OUTER JOIN informix.dept_type AS dept_type 
				ON case_coverage.income_dept = dept_type.dept_type   
				
			LEFT OUTER JOIN informix.admin_site adminsite 
				ON dept_type.branch = adminsite.branch

			--er_DepartmentId
			LEFT OUTER JOIN dbo.CRM_er_department AS er_DepartmentId WITH (NOLOCK)
				ON case_coverage.income_dept = er_DepartmentId.er_dept_type          

			--er_InsuranceCarrierId
			LEFT OUTER JOIN dbo.CRM_account AS er_InsuranceCarrierId WITH (NOLOCK)
				ON CAST(case_coverage.ins_carr_id AS NVARCHAR(50)) = er_InsuranceCarrierId.er_agent_carr_id

			--er_PreviousCommissionCarrierId
			LEFT OUTER JOIN dbo.CRM_account AS er_PreviousCommissionCarrierId WITH (NOLOCK)
				ON CAST(case_coverage.prev_agent_carr_id AS NVARCHAR(50)) = er_PreviousCommissionCarrierId.er_agent_carr_id
 

			--hsl_lineofbusinessid
			LEFT OUTER JOIN dbo.CRM_hsl_lineofbusiness AS hsl_lineofbusinessid WITH (NOLOCK)
				ON case_coverage.ins_type = hsl_lineofbusinessid.er_instype 

			--er_acq_type
			LEFT OUTER JOIN GetAcquisitionTypes() AS acq_type 
				ON case_coverage.cc_acq_type = acq_type.value

			-- Canceled By
			LEFT OUTER JOIN informix.employee AS CanceledBy 
				ON case_coverage.canceled_by = CanceledBy.emp_id

			-- Reinstated By
			LEFT OUTER JOIN informix.employee AS ReinstancedBy 
				ON case_coverage.reinstated_by = ReinstancedBy.emp_id

			--statecode
			LEFT OUTER JOIN #temp_policy_status_mapping AS statecode
				ON statecode.ExternalValue= TRIM(case_coverage.cc_status) AND statecode.PicklistName='statecode'
 
				--statuscode
			LEFT OUTER JOIN #temp_policy_status_mapping AS statuscode
				ON statuscode.ExternalValue=TRIM(case_coverage.cc_status) AND statuscode.PicklistName='statuscode'

			LEFT OUTER JOIN CTE_Agent_Agency AS erAgency
				ON erAgency.case_cov_id = case_coverage.case_cov_id

			--er_stateid
			LEFT OUTER JOIN dbo.CRM_hsl_state AS er_stateid WITH (NOLOCK)
				ON policydata.State = er_stateid.hsl_abbreviation AND policydata.State IS NOT NULL         --#### REVIEW JOIN

			WHERE UPPER(TRIM(ISNULL(case_coverage.cc_group,''))) not like '%BONUS' AND
				((case_coverage.cc_cancel_date is null or case_coverage.cc_cancel_date > @FiveYearsAgoStratingJanOne) AND cc_status <> 'i')
				AND COALESCE(case_coverage.added_on, case_coverage.cc_incep_date) is not null  -- these are basically empty records 
				--and case_coverage.case_cov_id=2502014  --and hsl_policyid='4f864730-677f-f011-b4cc-0022482d3fe4'


		----------------------------------------
		----- Update...Set on Staged data  ----
		----------------------------------------
		SET @Step = 'Update...Set/link hsl_groupid' --#218056: link group
		DROP TABLE IF EXISTS #temp_policy_linkgroup
		SELECT * INTO #temp_policy_linkgroup
			FROM(
					SELECT stg.hsl_policyid,acc.accountid AS hsl_groupid,stg.er_case_cov_id
						, ROW_NUMBER() OVER (PARTITION BY stg.er_case_cov_id ORDER BY acc.modifiedon DESC) AS RowNo
					 FROM
						dbo.STG_hsl_policy stg WITH(NOLOCK) 
						INNER JOIN informix.case_coverage casecov  WITH(NOLOCK)
							ON casecov.case_cov_id=TRIM(stg.er_case_cov_id)
						INNER JOIN informix.all_firm allfirm WITH(NOLOCK) --Polices related Firm
							ON casecov.acct_num = allfirm.frm_num
						INNER JOIN dbo.CRM_account acc WITH(NOLOCK)  
							ON stg.er_agencyid = acc.er_currentbroker 
							AND acc.er_acct_num = stg.er_acct_num
							AND (stg.er_officeid IS NULL OR stg.er_officeid = acc.er_officeid)
						WHERE stg.hsl_groupid IS NULL 
							AND stg.er_acct_num IS NOT NULL
							AND stg.er_agencyid IS NOT NULL
							AND acc.statecode=0 --active accounts
							AND acc.er_accounttypechoice = 4 --emp 
				) X
			WHERE X.RowNo =1;
		DROP TABLE IF EXISTS #temp_policy_linkInd
		SELECT * INTO #temp_policy_linkInd
			FROM(
					SELECT stg.hsl_policyid,acc.accountid AS hsl_groupid,stg.er_case_cov_id
						, ROW_NUMBER() OVER (PARTITION BY stg.er_case_cov_id ORDER BY acc.modifiedon DESC) AS RowNo
					 FROM
						dbo.STG_hsl_policy stg WITH(NOLOCK) 
						INNER JOIN informix.case_coverage casecov  WITH(NOLOCK)
							ON casecov.case_cov_id=TRIM(stg.er_case_cov_id)
						INNER JOIN informix.all_insured allinsured WITH(NOLOCK) --Polices related Insured
							ON casecov.acct_num = allinsured.ins_num
						INNER JOIN dbo.CRM_account acc WITH(NOLOCK)  
							ON stg.er_agencyid = acc.er_currentbroker 
							AND acc.er_acct_num = stg.er_acct_num
							AND (stg.er_officeid IS NULL OR stg.er_officeid = acc.er_officeid)
						WHERE stg.hsl_groupid IS NULL 
							AND stg.er_acct_num IS NOT NULL
							AND stg.er_agencyid IS NOT NULL
							AND acc.statecode=0 --active accounts
							AND acc.er_accounttypechoice in (5,6) -- ind & Medi
							 
				) X
			WHERE X.RowNo =1
		
		UPDATE dbo.STG_hsl_policy
			SET hsl_groupid=hsl_groupid_link.hsl_groupid 
		FROM dbo.STG_hsl_policy  stg
		INNER JOIN #temp_policy_linkgroup AS hsl_groupid_link WITH (NOLOCK) 
				ON TRIM(hsl_groupid_link.er_case_cov_id)=TRIM(stg.er_case_cov_id)
		WHERE stg.hsl_groupid is null

		--SET Ind as hsl_groupid
		UPDATE dbo.STG_hsl_policy
			SET hsl_groupid=hsl_groupid_link.hsl_groupid 
		FROM dbo.STG_hsl_policy  stg
		INNER JOIN #temp_policy_linkInd AS hsl_groupid_link WITH (NOLOCK) 
				ON TRIM(hsl_groupid_link.er_case_cov_id)=TRIM(stg.er_case_cov_id)
		WHERE stg.hsl_groupid is null


		SET @Step = 'Update...Set/hsl_name'
		UPDATE dbo.STG_hsl_policy
		SET hsl_name = CASE WHEN crm.hsl_groupid is null THEN
								TRIM(STUFF( CONCAT( COALESCE(' | '+RTRIM(LTRIM(NULLIF(stg.er_InsuredName,''))),''),COALESCE(' | '+LTRIM(RTRIM(NULLIF(stg.hsl_policynumber,''))),''),COALESCE(' | '+NULLIF(FORMAT(stg.hsl_EffectiveDate, 'yyyy-MM-dd'),''),'') ), 1, 3, ''))  	 --#### FORMAT AS - {INSUREDNAME} | {POLICY#} | {COMMISSIONEFFECTDATE  YYYY-MM-DD}  EG JOHN SMITH | 123123 | 2024-01-01
							ELSE
								crm.hsl_name						
							END
		FROM dbo.STG_hsl_policy stg
		LEFT JOIN CRM_hsl_policy crm on stg.hsl_policyid = crm.hsl_policyid

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_hsl_policy AS Tgt
		USING (
					SELECT	hsl_policyid, er_case_cov_id, statecode
					FROM dbo.CRM_hsl_policy WITH (NOLOCK)
					--WHERE 
					--	--er_case_cov_id is not null  and  -- policies manually entered/not sync to Comet yet
					--	 statecode <> 1           -- old policies that we are sync'ing
				) AS Src
			--ON Tgt.er_case_cov_id = Src.er_case_cov_id
			ON Tgt.hsl_policyid = Src.hsl_policyid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET and Src.er_case_cov_id is not null and Src.statecode = 0 
			THEN INSERT (HeaderId, LogId, hsl_policyid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.hsl_policyid, @RunDate, 'INACTIVE', 'D365', Src.hsl_policyid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	
					'hsl_policyid'						= hsl_policyid,
					'er_Acct_Num'						= ISNULL(er_Acct_Num, ''),
					'er_Acq_Type'						= er_Acq_Type,
					'er_Associationid'					= er_Associationid,
					'er_CanceledBy'						= ISNULL(er_CanceledBy, ''),
					'er_CanceledOn'						= er_CanceledOn,
					'er_CancellationReasonCodeId'		= er_CancellationReasonCodeId,
					'er_carrier_customer_id'			= ISNULL(er_carrier_customer_id, ''),
					'er_case_cov_id'					= ISNULL(er_case_cov_id, ''),
					'er_CommissionCarrierId'			= er_CommissionCarrierId,
					'er_CommissionSchedule_Yr2_Id'		= er_CommissionSchedule_Yr2_Id,
					'er_CommissionSchedule_Yr3_Id'		= er_CommissionSchedule_Yr3_Id,
					'er_CommissionScheduleId'			= er_CommissionScheduleId,
					'er_CommissionType'					= er_CommissionType,
					'er_DBL_BenPayPct'					= ISNULL(er_DBL_BenPayPct, ''),
					'er_DBL_BenType'					= ISNULL(er_DBL_BenType, ''),
					'er_DBL_NumFemaleLives'				= er_DBL_NumFemaleLives,
					'er_DBL_NumMaleLives'				= er_DBL_NumMaleLives,
					'er_DBL_PremRate'					= ISNULL(er_DBL_PremRate, ''),
					'er_DBL_RenewalDate'				= er_DBL_RenewalDate,
					'er_DepartmentId'					= er_DepartmentId,
					'er_EligibleEmployees'				= er_EligibleEmployees,
					'er_Est_Comm'						= er_Est_Comm,
					'er_Est_Prem'						= er_Est_Prem,
					'er_InsuranceCarrierId'				= er_InsuranceCarrierId,
					'er_InsuredName'					= ISNULL(er_InsuredName, ''),
					'er_LastCommission'					= er_LastCommission,
					'er_LastPaidTo'						= er_LastPaidTo,
					'er_LastPremium'					= er_LastPremium,
					'er_NegotiatedPct'					= er_NegotiatedPct,
					'er_NegotiatedPct_Yr2'				= er_NegotiatedPct_Yr2,
					'er_NegotiatedPct_Yr3'				= er_NegotiatedPct_Yr3,
					'er_NegotiatedPEPM'					= ROUND(er_NegotiatedPEPM,2),
					'er_NegotiatedPEPM_Yr2'				= ROUND(er_NegotiatedPEPM_Yr2,2),
					'er_NegotiatedPEPM_Yr3'				= ROUND(er_NegotiatedPEPM_Yr3,2),
					'er_NewBusinessEffectiveDate'		= er_NewBusinessEffectiveDate,
					'er_NumEnrolled'					= er_NumEnrolled,
					'er_Option'							= ISNULL(er_Option, ''),
					'er_OriginationDate'				= er_OriginationDate,
					'er_Prev_Pol_Num'					= TRIM(ISNULL(er_Prev_Pol_Num, '')),
					'er_PreviousCommissionCarrierId'	= er_PreviousCommissionCarrierId,
					'er_ReinstatedBy'					= ISNULL(er_ReinstatedBy, ''),
					'er_reinstatedDate'					= er_reinstatedDate,
					'er_Ren_Mode'						= ISNULL(er_Ren_Mode, ''),
					'er_RenewalDate'					= er_RenewalDate,
					'er_stateid'						= er_stateid,
					'er_Status'							= ISNULL(er_Status, ''),
					'hsl_effectivedate'					= hsl_effectivedate,
					'hsl_groupid'						= hsl_groupid,
					'hsl_lineofbusinessid'				= hsl_lineofbusinessid,
					'hsl_name'							= ISNULL(hsl_name, ''),
					'hsl_policynumber'					= ISNULL(hsl_policynumber, ''),
					'hsl_terminationdate'				= hsl_terminationdate,
					'er_branch'							= er_branch,
					'er_ncsrequestid'					= er_ncsrequestid,
					'er_cancellationreasonid'			=er_cancellationreasonid,
					'er_cancellationdate'				=er_cancellationdate,
					'er_cancellationoption'				=er_cancellationoption,
					'er_agencyid'						= er_agencyid,
					'er_officeid'						= er_officeid,
					'StateCode'							= StateCode,
					'StatusCode'						= StatusCode,
					'er_cometbranchname'				= ISNULL(er_cometbranchname,''), 
					'er_departmentname'					= ISNULL(er_departmentname,'')  
					-- 'overriddencreatedon'				= overriddencreatedon  (we can updated this column)
			FROM dbo.STG_hsl_policy WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	
					'hsl_policyid'						= hsl_policyid,
					'er_Acct_Num'						= ISNULL(er_Acct_Num, ''),
					'er_Acq_Type'						= er_Acq_Type,
					'er_Associationid'					= er_Associationid,
					'er_CanceledBy'						= ISNULL(er_CanceledBy, ''),
					'er_CanceledOn'						= er_CanceledOn,
					'er_CancellationReasonCodeId'		= er_CancellationReasonCodeId,
					'er_carrier_customer_id'			= ISNULL(er_carrier_customer_id, ''),
					'er_case_cov_id'					= ISNULL(er_case_cov_id, ''),
					'er_CommissionCarrierId'			= er_CommissionCarrierId,
					'er_CommissionSchedule_Yr2_Id'		= er_CommissionSchedule_Yr2_Id,
					'er_CommissionSchedule_Yr3_Id'		= er_CommissionSchedule_Yr3_Id,
					'er_CommissionScheduleId'			= er_CommissionScheduleId,
					'er_CommissionType'					= er_CommissionType,
					'er_DBL_BenPayPct'					= ISNULL(er_DBL_BenPayPct, ''),
					'er_DBL_BenType'					= ISNULL(er_DBL_BenType, ''),
					'er_DBL_NumFemaleLives'				= er_DBL_NumFemaleLives,
					'er_DBL_NumMaleLives'				= er_DBL_NumMaleLives,
					'er_DBL_PremRate'					= ISNULL(er_DBL_PremRate, ''),
					'er_DBL_RenewalDate'				= er_DBL_RenewalDate,
					'er_DepartmentId'					= er_DepartmentId,
					'er_EligibleEmployees'				= er_EligibleEmployees,
					'er_Est_Comm'						= er_Est_Comm,
					'er_Est_Prem'						= er_Est_Prem,
					'er_InsuranceCarrierId'				= er_InsuranceCarrierId,
					'er_InsuredName'					= ISNULL(er_InsuredName, ''),
					'er_LastCommission'					= er_LastCommission,
					'er_LastPaidTo'						= er_LastPaidTo,
					'er_LastPremium'					= er_LastPremium,
					'er_NegotiatedPct'					= er_NegotiatedPct,
					'er_NegotiatedPct_Yr2'				= er_NegotiatedPct_Yr2,
					'er_NegotiatedPct_Yr3'				= er_NegotiatedPct_Yr3,
					'er_NegotiatedPEPM'					= ROUND(er_NegotiatedPEPM,2),
					'er_NegotiatedPEPM_Yr2'				= ROUND(er_NegotiatedPEPM_Yr2,2),
					'er_NegotiatedPEPM_Yr3'				= ROUND(er_NegotiatedPEPM_Yr3,2),
					'er_NewBusinessEffectiveDate'		= er_NewBusinessEffectiveDate,
					'er_NumEnrolled'					= er_NumEnrolled,
					'er_Option'							= ISNULL(er_Option, ''),
					'er_OriginationDate'				= er_OriginationDate,
					'er_Prev_Pol_Num'					= TRIM(ISNULL(er_Prev_Pol_Num, '')),
					'er_PreviousCommissionCarrierId'	= er_PreviousCommissionCarrierId,
					'er_ReinstatedBy'					= ISNULL(er_ReinstatedBy, ''),
					'er_reinstatedDate'					= er_reinstatedDate,
					'er_Ren_Mode'						= ISNULL(er_Ren_Mode, ''),
					'er_RenewalDate'					= er_RenewalDate,
					'er_stateid'						= er_stateid,
					'er_Status'							= ISNULL(er_Status, ''),
					'hsl_effectivedate'					= hsl_effectivedate,
					'hsl_groupid'						= hsl_groupid,
					'hsl_lineofbusinessid'				= hsl_lineofbusinessid,
					'hsl_name'							= ISNULL(hsl_name, ''),
					'hsl_policynumber'					= ISNULL(hsl_policynumber, ''),
					'hsl_terminationdate'				= hsl_terminationdate,
					'er_branch'							= er_branch,
					'er_ncsrequestid'					= er_ncsrequestid,
					'er_cancellationreasonid'			=er_cancellationreasonid,
					'er_cancellationdate'				=er_cancellationdate,
					'er_cancellationoption'				=er_cancellationoption,	
					'er_agencyid'						= er_agencyid,
					'er_officeid'						= er_officeid,
					'StateCode'							= StateCode,
					'StatusCode'						= StatusCode,
					'er_cometbranchname'				= ISNULL(er_cometbranchname,''), 
					'er_departmentname'					= ISNULL(er_departmentname,'') 
					-- 'overriddencreatedon'				= createdon  (we can't updated this column)
			FROM dbo.CRM_hsl_policy WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_hsl_policy AS STG
			INNER JOIN CTE AS SKP
				ON STG.hsl_policyid = SKP.hsl_policyid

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
		WHERE RowAction IN ('INSERT', 'UPDATE', 'INACTIVE')

	END CATCH

	--------------------------
	----- Log Row - Stop -----
	--------------------------
	SET @Step = 'Stop Log'

	EXEC dbo.LOG_Data_Stop @HeaderId, @LogId, @Success, @StageTableName

	SET NOCOUNT OFF

	RETURN @Success

END