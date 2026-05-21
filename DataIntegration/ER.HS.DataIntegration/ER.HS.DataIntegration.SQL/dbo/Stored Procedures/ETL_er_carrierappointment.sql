
CREATE PROCEDURE [dbo].[ETL_er_carrierappointment]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME,
	@XmlSourceType		NVARCHAR(50), --Individual or Firm
	@PopulateSourceData NVARCHAR(50), -- True/False
	@XmlFileContent	    NVARCHAR(MAX)
)
AS

/*
** ObjectName:	 dbo.ETL_er_carrierappointment
**
** Description:
**
** Example:	EXEC dbo.ETL_er_carrierappointment '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-03-05		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_carrierappointment',
			@TargetEntityName	NVARCHAR(50)	= 'er_carrierappointment',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_carrierappointment - Procedure', @StageTableName, @TargetEntityName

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
				@RegEdProgileType_Firm			INT	= (select top 1 AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Firm'),
				@RegEdProgileType_Individual	INT	= (select top 1 AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Individual'),
				@LOACount						INT					= 0;
				 
		-- USE BELOW FOR LICENSE AND APPOINTMENT --
		SET @Step = 'Validate LOA Data Exists or not - '+@XmlSourceType;
		SELECT @LOACount=COUNT(1) FROM [dbo].[SRC_RegEd_LineOfAuthority] WITH(NOLOCK);
		IF(@LOACount = 0)
			throw 51000,'The LineOfAuthority data not exists in SRC_RegEd_LineOfAuthority. Please populate before running this integration',1;
	 

		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate RegEd Source Tables'

		IF(@PopulateSourceData='True' AND @XmlSourceType='Firm')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_Appointment_Firm -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_Appointment_Firm];
			SET @step= 'Populate SRC_RegEd_Appointment_Firm';
			EXEC dbo.ETL_Populate_RegEd_Appointment_Firm @XmlFileContent;
		END
		IF(@PopulateSourceData='True' AND @XmlSourceType='Individual')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_Appointment_Individual -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_Appointment_Individual];
			SET @step= 'Populate SRC_RegEd_Appointment_Individual';
			EXEC dbo.ETL_Populate_RegEd_Appointment_Individual @XmlFileContent;
		END


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'
		IF((@XmlSourceType='Firm' OR @XmlSourceType='Individual') AND @PopulateSourceData='False')
		BEGIN
			DROP TABLE IF EXISTS #temp_RegEd_appointment_stringmap
			SELECT * INTO #temp_RegEd_appointment_stringmap
			   FROM (SELECT * FROM (
					SELECT 'Approved ' AS DisplayName, '7010' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Terminated ' AS DisplayName, '7011' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending ' AS DisplayName, '7012' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Active ' AS DisplayName, '7013' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Inactive ' AS DisplayName, '7014' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Rejected ' AS DisplayName, '7015' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Suspended ' AS DisplayName, '7016' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Withdrawn ' AS DisplayName, '7017' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Active Hold Commissions ' AS DisplayName, '7019' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Cannot Sell ' AS DisplayName, '7020' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Hold Commissions ' AS DisplayName, '7021' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Can Sell ' AS DisplayName, '7022' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Sent to State for Appointment ' AS DisplayName, '7024' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Forms Printed ' AS DisplayName, '7028' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Approval ' AS DisplayName, '7029' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Return to Submitter' AS DisplayName, '7030' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Sent to Carrier ' AS DisplayName, '7038' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Active - Renewing' AS DisplayName, '7046' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Inactive - Renewing' AS DisplayName, '7047' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Termination ' AS DisplayName, '7048' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Pending Termination - State Failure' AS DisplayName, '7049' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Active-Perpetual' AS DisplayName, '7111' AS ExternalValue, 'er_Status' AS PicklistName UNION
					SELECT 'Sent to State' AS DisplayName, '7102' AS ExternalValue, 'er_Status' AS PicklistName )
					y
			)  AS x 
		END

		IF(@XmlSourceType='Firm' AND @PopulateSourceData='False')
		BEGIN
			SET @Step = 'Load Data from Source into STAGE Table  - '+@XmlSourceType;
					INSERT INTO dbo.STG_er_carrierappointment
				(
					HeaderId,
					LogId,
					-- #### REVIEW FIELDS - START
					er_carrierappointmentid,
					er_EffectiveDate,
					er_LineOfAuthority,
					er_Name,
					er_ProfileType,
					er_RegEdAppointmentId,
					er_RegEdCarrierAccountId,
					er_RegEdProfileId,
					er_RenewalDate,
					er_RequestDate,
					er_StateId,
					er_Status,
					er_TerminationDate,
					er_RegEdCarrierId,
					enddate,
					-- #### REVIEW FIELDS - END
					RunDate,
					RowAction,
					Error,
					SourceId,
					SourceName
				)
				SELECT	'HeaderId'								= @HeaderId,
						'LogId'									= @LogId,
						-- #### REVIEW FIELDS - START
						'er_carrierappointmentid'		= crm_appointment.er_carrierappointmentid,--SRC_RegEd_Appointment_Firm.AGENCY_APPOINTMENT_ID_C AGENCY_INTERNAL_CODE_C and er_ProfileType,		 --#### FOR INDIVIDUAL MAP TO - AGENT_APPOINTMENT_ID_C, AGENT_CLIENT_USERID_C AND  BY CONSIDERING THE  SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
						'er_EffectiveDate'				= TRY_CONVERT(DATETIME,src.TRAN_EFT_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - TRAN_EFT_DATE_D
						'er_LineOfAuthority'			= TRIM(src.PROMPT_BUS_CODE_TXT),-- PROMPT_BUS_CODE,--#### FOR INDIVIDUAL MAP TO - PROMPT_BUS_CODE, REFER TO THE LOA / LICENSE TYPES LIST: A PREFIX OF “LOA_2 - LETTER STATE SHOULD BE USED (FOR EXAMPLE:  IF THE STATE IS AL AND THE LOA IS ACCIDENT & HEALTH, THE CODE WILL BE AS FOLLOWS:  “LOA_AL_A”). THIS IS AN EXHA
						'er_Name'						= TRIM(CONCAT(crm_regedcarrieraccount.er_carrieridname,' '+TRIM(er_StateId.hsl_name))), --SRC_RegEd_Appointment_Firm.account.name+JURIS_ID_C,		 --#### CARRIER NAME + STATE ABBREVIATION
						'er_ProfileType'				= @RegEdProgileType_Firm,		 --#### SET PROFILE TYPE TO FIRM OR INDIVIDUAL BASED ON SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
						'er_RegEdAppointmentId'			= TRIM(src.AGENCY_APPOINTMENT_ID_C),		 --#### FOR INDIVIDUAL MAP TO - AGENT_APPOINTMENT_ID_C
						'er_RegEdCarrierAccountId'		= crm_regedcarrieraccount.er_RegEdCarrierAccountId, -- #226796,247818,  map to - CARRIER_ACCT_ID_C. Need to map account record where er_RegEdCarrierAccount.er_carrier_acct_id=CARRIER_ACCT_ID_C
						'er_RegEdProfileId'				= er_RegEdProfileId.er_regedprofileid,		 --#### RESOLVE ER_REGEDPROFILE LOOKUP BASED ON -  IF INDIVIDUAL - USE  AGENT_CLIENT_USERID_C, IF FIRM - USE  AGENCY_INTERNAL_CODE_C
						'er_RenewalDate'				= TRY_CONVERT(DATETIME,src.APP_RENEWAL_DATE),		 --#### FOR INDIVIDUAL MAP TO - APP_RENEWAL_DATE
						'er_RequestDate'				= TRY_CONVERT(DATETIME,src.TRAN_REQ_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - TRAN_REQ_DATE_D
						'er_StateId'					= er_StateId.hsl_stateid,--er_StateId.hsl_stateid,		 --#### FOR INDIVIDUAL MAP TO - JURIS_ID_C
						'er_Status'						= appointmentstatus.AttributeValue,		 --#### FOR INDIVIDUAL MAP TO - APPT_STATUS_C
						'er_TerminationDate'			= TRY_CONVERT(DATETIME,src.APPT_TERM_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - APPT_TERM_DATE_D
						'er_RegEdCarrierId'				= TRIM(src.CARRIER_ACCT_ID_C),		 --#### FOR INDIVIDUAL MAP TO - CARRIER_ACCT_ID_C. NEED TO MAP ACCOUNT RECORD WHERE ACCOUNT.ER_REDEGCARRIERID=CARRIER_ACCT_ID_C
						'enddate'						= TRY_CONVERT(DATETIME,src.END_Z), 
						-- #### REVIEW FIELDS - END
						'RunDate'								= @RunDate,
						'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
						'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
						'SourceId'								= 'AGENCY_APPOINTMENT_ID_C',		-- #### SPECIFY SOURCE ID
						'SourceName'							= 'SRC_RegEd_Appointment_Firm'		-- #### SPECIFY SOURCE TABLES(S) NAME
				 
				FROM dbo.SRC_RegEd_Appointment_Firm AS src WITH (NOLOCK)

					----er_RegEdProfileId
					LEFT OUTER JOIN dbo.CRM_er_regedprofile AS er_RegEdProfileId WITH (NOLOCK)
						ON TRIM(src.AGENCY_INTERNAL_CODE_C) = er_RegEdProfileId.er_profilekey 
							AND er_RegEdProfileId.er_profiletypechoice=@RegEdProgileType_Firm
					
					--er_carrierappointmentid
					LEFT OUTER JOIN dbo.CRM_er_carrierappointment AS crm_appointment WITH (NOLOCK)
					ON crm_appointment.er_regedappointmentid=TRIM(src.AGENCY_APPOINTMENT_ID_C)
					AND crm_appointment.er_regedprofileid=er_RegEdProfileId.er_regedprofileid
					AND er_RegEdProfileId.er_regedprofileid IS NOT NULL

					----er_StateId
					LEFT OUTER JOIN dbo.CRM_hsl_state AS er_StateId WITH (NOLOCK)
					ON TRIM(src.JURIS_ID_C) = er_StateId.hsl_abbreviation and ISNULL(src.JURIS_ID_C,'')!=''     

					--er_regedcarrieraccountid
					LEFT OUTER JOIN dbo.CRM_er_regedcarrieraccount AS crm_regedcarrieraccount WITH (NOLOCK)
					ON TRIM(src.CARRIER_ACCT_ID_C) = TRIM(crm_regedcarrieraccount.er_carrier_acct_id)
					AND ISNULL(crm_regedcarrieraccount.er_carrier_acct_id,'')!='' AND ISNULL(src.CARRIER_ACCT_ID_C,'')!=''
					----er_status
					LEFT OUTER JOIN #temp_RegEd_appointment_stringmap AS StringMap_CTE_er_status
						ON StringMap_CTE_er_status.ExternalValue=TRIM(src.APPT_STATUS_C) AND StringMap_CTE_er_status.PicklistName='er_status'
					LEFT OUTER JOIN dbo.CRM_StringMap AS appointmentstatus WITH (NOLOCK)
						ON  StringMap_CTE_er_status.DisplayName = appointmentstatus.Value
							AND appointmentstatus.ObjectTypeCode = 'er_carrierappointment'
							AND appointmentstatus.AttributeName = 'er_status'
							AND appointmentstatus.LangId = 1033
				WHERE 
				er_RegEdProfileId.er_regedprofileid IS NOT NULL 
				AND (crm_appointment.er_carrierappointmentid IS NOT NULL 
				OR (crm_appointment.er_carrierappointmentid IS NULL AND src.END_Z IS NULL)) -- Stage Records to Update or (New records which has END_Z IS NULL)
						 

		END
		IF(@XmlSourceType='Individual' AND @PopulateSourceData='False')
		BEGIN
			SET @Step = 'Load Data from Source into STAGE Table  - '+@XmlSourceType;
			INSERT INTO dbo.STG_er_carrierappointment
				(
					HeaderId,
					LogId,
					-- #### REVIEW FIELDS - START
					er_carrierappointmentid,
					er_EffectiveDate,
					er_LineOfAuthority,
					er_Name,
					er_ProfileType,
					er_RegEdAppointmentId,
					er_RegEdCarrierAccountId,
					er_RegEdProfileId,
					er_RenewalDate,
					er_RequestDate,
					er_StateId,
					er_Status,
					er_TerminationDate,
					er_RegEdCarrierId,
					enddate,
					-- #### REVIEW FIELDS - END
					RunDate,
					RowAction,
					Error,
					SourceId,
					SourceName
				)
				SELECT	'HeaderId'								= @HeaderId,
						'LogId'									= @LogId,
						-- #### REVIEW FIELDS - START
						'er_carrierappointmentid'		= crm_appointment.er_carrierappointmentid,--SRC_RegEd_Appointment_Firm.AGENCY_APPOINTMENT_ID_C AGENCY_INTERNAL_CODE_C and er_ProfileType,		 --#### FOR INDIVIDUAL MAP TO - AGENT_APPOINTMENT_ID_C, AGENT_CLIENT_USERID_C AND  BY CONSIDERING THE  SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
						'er_EffectiveDate'				= TRY_CONVERT(DATETIME,src.TRAN_EFT_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - TRAN_EFT_DATE_D
						'er_LineOfAuthority'			= TRIM(src.PROMPT_BUS_CODE_TXT),-- PROMPT_BUS_CODE,--#### FOR INDIVIDUAL MAP TO - PROMPT_BUS_CODE, REFER TO THE LOA / LICENSE TYPES LIST: A PREFIX OF “LOA_2 - LETTER STATE SHOULD BE USED (FOR EXAMPLE:  IF THE STATE IS AL AND THE LOA IS ACCIDENT & HEALTH, THE CODE WILL BE AS FOLLOWS:  “LOA_AL_A”). THIS IS AN EXHA
						'er_Name'						= TRIM(CONCAT(crm_regedcarrieraccount.er_carrieridname,' '+TRIM(er_StateId.hsl_name))), -- --SRC_RegEd_Appointment_Firm.account.name+JURIS_ID_C,		 --#### CARRIER NAME + STATE ABBREVIATION
						'er_ProfileType'				= @RegEdProgileType_Individual,		 --#### SET PROFILE TYPE TO FIRM OR INDIVIDUAL BASED ON SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
						'er_RegEdAppointmentId'			= TRIM(src.AGENT_APPOINTMENT_ID_C),		 --#### FOR INDIVIDUAL MAP TO - AGENT_APPOINTMENT_ID_C
						'er_RegEdCarrierAccountId'		= crm_regedcarrieraccount.er_RegEdCarrierAccountId, -- #226796,247818,  map to - CARRIER_ACCT_ID_C. Need to map account record where er_RegEdCarrierAccount.er_carrier_acct_id=CARRIER_ACCT_ID_C
						'er_RegEdProfileId'				= er_RegEdProfileId.er_regedprofileid,		 --#### RESOLVE ER_REGEDPROFILE LOOKUP BASED ON -  IF INDIVIDUAL - USE  AGENT_CLIENT_USERID_C, IF FIRM - USE  AGENCY_INTERNAL_CODE_C
						'er_RenewalDate'				= TRY_CONVERT(DATETIME,src.APP_RENEWAL_DATE),		 --#### FOR INDIVIDUAL MAP TO - APP_RENEWAL_DATE
						'er_RequestDate'				= TRY_CONVERT(DATETIME,src.TRAN_REQ_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - TRAN_REQ_DATE_D
						'er_StateId'					= er_StateId.hsl_stateid,--er_StateId.hsl_stateid,		 --#### FOR INDIVIDUAL MAP TO - JURIS_ID_C
						'er_Status'						= appointmentstatus.AttributeValue,		 --#### FOR INDIVIDUAL MAP TO - APPT_STATUS_C
						'er_TerminationDate'			= TRY_CONVERT(DATETIME,src.APPT_TERM_DATE_D),		 --#### FOR INDIVIDUAL MAP TO - APPT_TERM_DATE_D
						'er_RegEdCarrierId'				= TRIM(src.CARRIER_ACCT_ID_C),		 --#### FOR INDIVIDUAL MAP TO - CARRIER_ACCT_ID_C. NEED TO MAP ACCOUNT RECORD WHERE ACCOUNT.ER_REDEGCARRIERID=CARRIER_ACCT_ID_C
						'enddate'						= TRY_CONVERT(DATETIME,src.END_Z), 
						-- #### REVIEW FIELDS - END
						'RunDate'								= @RunDate,
						'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
						'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
						'SourceId'								= 'AGENT_APPOINTMENT_ID_C',		-- #### SPECIFY SOURCE ID
						'SourceName'							= 'SRC_RegEd_Appointment_Individual'		-- #### SPECIFY SOURCE TABLES(S) NAME
				 
				FROM dbo.SRC_RegEd_Appointment_Individual AS src WITH (NOLOCK)

					----er_RegEdProfileId
					LEFT OUTER JOIN dbo.CRM_er_regedprofile AS er_RegEdProfileId WITH (NOLOCK)
						ON TRIM(src.AGENT_CLIENT_USERID_C) = er_RegEdProfileId.er_profilekey 
							AND er_RegEdProfileId.er_profiletypechoice=@RegEdProgileType_Individual
					
					--er_carrierappointmentid
					LEFT OUTER JOIN dbo.CRM_er_carrierappointment AS crm_appointment WITH (NOLOCK)
					ON crm_appointment.er_regedappointmentid=TRIM(src.AGENT_APPOINTMENT_ID_C)
					AND crm_appointment.er_regedprofileid=er_RegEdProfileId.er_regedprofileid
					AND er_RegEdProfileId.er_regedprofileid IS NOT NULL

					----er_StateId
					LEFT OUTER JOIN dbo.CRM_hsl_state AS er_StateId WITH (NOLOCK)
					ON TRIM(src.JURIS_ID_C) = er_StateId.hsl_abbreviation and ISNULL(src.JURIS_ID_C,'')!=''     

					--er_regedcarrieraccountid
					LEFT OUTER JOIN dbo.CRM_er_regedcarrieraccount AS crm_regedcarrieraccount WITH (NOLOCK)
					ON TRIM(src.CARRIER_ACCT_ID_C) = TRIM(crm_regedcarrieraccount.er_carrier_acct_id)
					AND ISNULL(crm_regedcarrieraccount.er_carrier_acct_id,'')!='' AND ISNULL(src.CARRIER_ACCT_ID_C,'')!=''
					
					----er_status
					LEFT OUTER JOIN #temp_RegEd_appointment_stringmap AS StringMap_CTE_er_status
						ON StringMap_CTE_er_status.ExternalValue=TRIM(src.APPT_STATUS_C) AND StringMap_CTE_er_status.PicklistName='er_status'
					LEFT OUTER JOIN dbo.CRM_StringMap AS appointmentstatus WITH (NOLOCK)
						ON  StringMap_CTE_er_status.DisplayName = appointmentstatus.Value
							AND appointmentstatus.ObjectTypeCode = 'er_carrierappointment'
							AND appointmentstatus.AttributeName = 'er_status'
							AND appointmentstatus.LangId = 1033
				WHERE 
				er_RegEdProfileId.er_regedprofileid IS NOT NULL 
				AND (crm_appointment.er_carrierappointmentid IS NOT NULL 
				OR (crm_appointment.er_carrierappointmentid IS NULL AND src.END_Z IS NULL)) -- Stage Records to Update or (New records which has END_Z IS NULL)

		END
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_carrierappointment AS Tgt
		USING (
					SELECT	er_carrierappointmentid
					FROM dbo.CRM_er_carrierappointment WITH (NOLOCK)
				) AS Src
			ON Tgt.er_carrierappointmentid = Src.er_carrierappointmentid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--Mark the records as delete which are exists in CRM 
		UPDATE dbo.STG_er_carrierappointment SET RowAction='DELETE' WHERE er_carrierappointmentid IS NOT NULL AND enddate IS NOT NULL

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, er_carrierappointmentid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.er_carrierappointmentid, @RunDate, 'DELETE', 'D365', Src.er_carrierappointmentid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_carrierappointmentid'		= er_carrierappointmentid,
					'er_EffectiveDate'				= er_EffectiveDate,
					'er_LineOfAuthority'			= ISNULL(er_LineOfAuthority, ''),
					'er_Name'						= ISNULL(er_Name, ''),
					'er_ProfileType'				= er_ProfileType,
					'er_RegEdAppointmentId'			= ISNULL(er_RegEdAppointmentId, ''),
					'er_RegEdCarrierAccountId'		= er_RegEdCarrierAccountId,
					'er_RegEdCarrierId'				= ISNULL(er_RegEdCarrierId, ''),
					'er_RegEdProfileId'				= er_RegEdProfileId,
					'er_RenewalDate'				= er_RenewalDate,
					'er_RequestDate'				= er_RequestDate,
					'er_StateId'					= er_StateId,
					'er_Status'						= er_Status,
					'er_TerminationDate'			= er_TerminationDate
			FROM dbo.STG_er_carrierappointment WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_carrierappointmentid'		= er_carrierappointmentid,
					'er_EffectiveDate'				= er_EffectiveDate,
					'er_LineOfAuthority'			= ISNULL(er_LineOfAuthority, ''),
					'er_Name'						= ISNULL(er_Name, ''),
					'er_ProfileType'				= er_ProfileType,
					'er_RegEdAppointmentId'			= ISNULL(er_RegEdAppointmentId, ''),
					'er_RegEdCarrierAccountId'		= er_RegEdCarrierAccountId,
					'er_RegEdCarrierId'				= ISNULL(er_RegEdCarrierId, ''),
					'er_RegEdProfileId'				= er_RegEdProfileId,
					'er_RenewalDate'				= er_RenewalDate,
					'er_RequestDate'				= er_RequestDate,
					'er_StateId'					= er_StateId,
					'er_Status'						= er_Status,
					'er_TerminationDate'			= er_TerminationDate
			FROM dbo.CRM_er_carrierappointment WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_carrierappointment AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_carrierappointmentid = SKP.er_carrierappointmentid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_carrierappointment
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