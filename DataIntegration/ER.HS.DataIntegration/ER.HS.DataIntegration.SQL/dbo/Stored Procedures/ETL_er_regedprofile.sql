
CREATE PROCEDURE [dbo].[ETL_er_regedprofile]
(
	@HeaderId			UNIQUEIDENTIFIER,
	@RunDate			DATETIME,
	@XmlSourceType		NVARCHAR(50), --Individual or Firm
	@PopulateSourceData NVARCHAR(50), -- True/False
	@XmlFileContent	    NVARCHAR(MAX)
)
AS

/*
** ObjectName:	 dbo.ETL_er_regedprofile
**
** Description:
**
** Example:	EXEC dbo.ETL_er_regedprofile '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-02-08		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_regedprofile',
			@TargetEntityName	NVARCHAR(50)	= 'er_regedprofile',
			@Step				NVARCHAR(1000)	= '',
			@FormatFirmfilePath				NVARCHAR(max)	= NULL,
			@FirmXml						XML				= NULL,
			@FormatIndividualfilePath		NVARCHAR(max)	= NULL,
			@IndividualXml					XML				= NULL

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_regedprofile - Procedure', @StageTableName, @TargetEntityName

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
		DECLARE	@OwnerId							UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerId'),
				@OwnerIdType						NVARCHAR(50)		= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerIdType'),
				@TransactionCurrencyId				UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId'),
				@er_profiletypechoice_firm			INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'er_regedprofile' AND AttributeName = 'er_profiletypechoice' and value='Firm'),
				@er_profiletypechoice_individual	INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'er_regedprofile' AND AttributeName = 'er_profiletypechoice' and value='Individual'),
				@statecode_active					INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'er_regedprofile' AND AttributeName = 'statecode' and value='Active'),
				@statuscode_active					INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'er_regedprofile' AND AttributeName = 'statuscode' and value='Active'  ), 
				@CurrentDate						DATETIME			= GETDATE();
				 
	
		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate RegEd Profile Source Tables'

		IF(@PopulateSourceData='True' AND @XmlSourceType='Firm')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_Profile_Firm -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_Profile_Firm];
			SET @step= 'Populate SRC_RegEd_Profile_Firm';
			EXEC dbo.ETL_Populate_RegEd_Profile_Firm @XmlFileContent;
		END
		IF(@PopulateSourceData='True' AND @XmlSourceType='Individual')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_Profile_Individual -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_Profile_Individual];
			SET @step= 'Populate SRC_RegEd_Profile_Individual';
			EXEC dbo.ETL_Populate_RegEd_Profile_Individual @XmlFileContent;
		END


		IF(@PopulateSourceData='False')
		BEGIN
		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table';

		IF((@XmlSourceType='Firm' OR @XmlSourceType='Individual') AND @PopulateSourceData='False')
		BEGIN
			DROP TABLE IF EXISTS #temp_RegEd_profile_stringmap
			SELECT * INTO #temp_RegEd_profile_stringmap
			   FROM (SELECT y.*,stringmap.AttributeValue FROM (
					SELECT 'Active' AS DisplayName, '7040' AS ExternalValue, 'er_ProfileStatus' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, '7041' AS ExternalValue, 'er_ProfileStatus' AS PicklistName UNION
					SELECT 'Active' AS DisplayName, '7040' AS ExternalValue, 'statecode' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, '7041' AS ExternalValue, 'statecode' AS PicklistName UNION
					SELECT 'Active' AS DisplayName, '7040' AS ExternalValue, 'statuscode' AS PicklistName UNION
					SELECT 'Inactive' AS DisplayName, '7041' AS ExternalValue, 'statuscode' AS PicklistName
					) y
					LEFT OUTER JOIN dbo.CRM_StringMap AS stringmap WITH (NOLOCK)
					ON  y.DisplayName = stringmap.Value
						AND stringmap.ObjectTypeCode = 'er_regedprofile'
						AND stringmap.AttributeName = y.PicklistName
						AND stringmap.LangId = 1033
			)  AS x 
		END
		
		IF(@XmlSourceType='Firm' AND @PopulateSourceData='False')
		BEGIN
			SET @Step = 'Load Data from Source into STAGE Table  - '+@XmlSourceType;
			--AGENCY STATUS --7040 Active --7041 Inactive
			 
			INSERT INTO dbo.STG_er_regedprofile
			(
				HeaderId,
				LogId,
				er_CometId,
				er_DBA,
				er_MCode,
				er_Name,
				er_NPN,
				er_profilekey,
				er_ProfileStatus,
				er_profiletypechoice,
				er_regedprofileid,
				er_StateId,
				er_TIN,

				er_Business_City,
				er_Business_Country,
				er_Business_County,
				er_Business_Line1,
				er_Business_Line2,
				er_Business_State,
				er_Business_StateId,
				er_Business_Zip,
				business_enddate,
				business_id,
				business_exists,

				er_Mail_City,
				er_Mail_Country,
				er_Mail_County,
				er_Mail_Line1,
				er_Mail_Line2,
				er_Mail_State,
				er_Mail_StateId,
				er_Mail_Zip,
				mail_enddate,
				mail_id,
				mail_exists,

				profile_exists,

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
					
					'er_CometId'				= TRIM(src.FIRM_ID),		 --#### FOR INDIVIDUAL MAP TO - S_EMP_ID_C
					'er_DBA'					= NULL,	-- #### REVIEW MAPPING		 --#### FOR INDIVIDUAL MAP TO - ALIAS_C
					'er_MCode'					= TRIM(src.S_COST_CENTER_C),		 --#### FOR INDIVIDUAL MAP TO - OFFICE_NBR
					
					'er_Name'					= SUBSTRING(src.AGENCY_NAME_C,1,250),			--#### FOR INDIVIDUAL MAP TO - FIRST_NAME_C+MIDDLE_INITIAL_C+LAST_NAME_C+SUFFIX_C. SALUTATION_C(PENDING TO CONFIRM)
					'er_NPN'					= src.NIPR_NUM_C,		 --#### FOR INDIVIDUAL MAP TO - NIPR_NUM_C
					'er_profilekey'				= src.AGENCY_INTERNAL_CODE_C,	--#### FOR INDIVIDUAL MAP TO - AGENT_CLIENT_USERID_C
					'er_ProfileStatus'			= er_ProfileStatus_cte.AttributeValue,		 --#### FOR INDIVIDUAL MAP TO - STATUS_C, 7040=ACTIVE   7041=INACTIVE
					'er_profiletypechoice'		= @er_profiletypechoice_firm,		  --#### IF AGENCY THEN FIRM, IF CSR THEN INDIVIDUAL
					'er_regedprofileid'			= CRM_er_regedprofile.er_regedprofileid,	 --#### FOR INDIVIDUAL MAP TO - AGENT_CLIENT_USERID_C
					'er_StateId'				= er_StateId.hsl_stateid,		 --#### FOR INDIVIDUAL MAP TO - STATRES
					'er_TIN'					= src.TAX_ID_C,		 --#### SECURE FIELD, FOR INDIVIDUAL MAP TO - SSN_NO_C

					'er_Business_City'			= src.BUSINESS_ADCITY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Country'		= src.BUSINESS_ADCOUNTRY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_County'		= src.BUSINESS_ADCOUNTY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Line1'			= src.BUSINESS_ADSTREET_1_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Line2'			= src.BUSINESS_ADSTREET_2_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_State'			= src.BUSINESS_ADJURIS_ID_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_StateId'		= er_Business_StateId.hsl_stateid,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Zip'			= src.BUSINESS_ADZIP_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'business_enddate'			= src.BUSINESS_ADTO_DATE_D,
					'business_id'				= src.BUSINESS_TAGENCY_ADDRESS_ID,
					'business_exists'			= src.BUSINESS_address_exists,
					--SET ID
					--SET ENDDATE

					'er_Mail_City'				= src.MAIL_ADCITY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Country'			= src.MAIL_ADCOUNTRY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_County'			= src.MAIL_ADCOUNTY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Line1'				= src.MAIL_ADSTREET_1_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Line2'				= src.MAIL_ADSTREET_2_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_State'				= src.MAIL_ADJURIS_ID_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_StateId'			= er_Mail_StateId.hsl_stateid,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Zip'				= src.MAIL_ADZIP_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'mail_enddate'				= src.MAIL_ADTO_DATE_D,
					'mail_id'					= src.MAIL_TAGENCY_ADDRESS_ID,
					'mail_exists'				= src.MAIL_address_exists,
					--SET ID
					--SET ENDDATE
					'profile_exists'			= src.PROFILE_exists,	

					'StateCode'					= COALESCE(er_statecode_cte.AttributeValue,@statecode_active),  --#### DEFAULT TO ACTIVE
					'StatusCode'				= COALESCE(er_statuscode_cte.AttributeValue,@statuscode_active),  --#### DEFAULT TO ACTIVE
			 
					'RunDate'								= @RunDate,
					'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'SourceId'								= 'AGENCY_INTERNAL_CODE_C',		-- #### SPECIFY SOURCE ID
					'SourceName'							= 'SRC_RegEd_Firm_Profile'		-- #### SPECIFY SOURCE TABLES(S) NAME
	 
			FROM dbo.SRC_RegEd_Profile_Firm AS src WITH (NOLOCK)
				--existing record by AGENCY_INTERNAL_CODE_C
				LEFT OUTER JOIN dbo.CRM_er_regedprofile AS CRM_er_regedprofile WITH (NOLOCK)
					ON TRIM(CAST(src.AGENCY_INTERNAL_CODE_C AS NVARCHAR(100)))=CRM_er_regedprofile.er_profilekey
					AND CRM_er_regedprofile.er_profiletypechoice=@er_profiletypechoice_firm

				--er_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_StateId WITH (NOLOCK)
					ON TRIM(src.DOMICILE_JURIS_C) = er_StateId.hsl_abbreviation          --#### REVIEW JOIN

				--er_Business_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_Business_StateId WITH (NOLOCK)
					ON src.BUSINESS_ADJURIS_ID_C = er_Business_StateId.hsl_abbreviation  and ISNULL(src.BUSINESS_ADJURIS_ID_C,'')!=''          --#### REVIEW JOIN

				 

				--er_Mail_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_Mail_StateId WITH (NOLOCK)
					ON src.MAIL_ADJURIS_ID_C = er_Mail_StateId.hsl_abbreviation  and ISNULL(src.MAIL_ADJURIS_ID_C,'')!=''        --#### REVIEW JOIN

				--er_ProfileStatus
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_ProfileStatus_cte
					ON er_ProfileStatus_cte.ExternalValue=src.AGENCY_STATUS_C AND er_ProfileStatus_cte.PicklistName='er_ProfileStatus'

				--statecode
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_statecode_cte
					ON er_statecode_cte.ExternalValue=src.AGENCY_STATUS_C AND er_statecode_cte.PicklistName='statecode'

				--statuscode
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_statuscode_cte
					ON er_statuscode_cte.ExternalValue=src.AGENCY_STATUS_C AND er_statuscode_cte.PicklistName='statuscode'
			    
		END
		IF(@XmlSourceType='Individual' AND @PopulateSourceData='False')
		BEGIN
			SET @Step = 'Load Data from Source into STAGE Table  - '+@XmlSourceType;
			--STATUS_C --7040 Active --7041 Inactive
			
			INSERT INTO dbo.STG_er_regedprofile
			(
				HeaderId,
				LogId,
				er_CometId,
				er_DBA,
				er_MCode,
				er_Name,
				er_NPN,
				er_profilekey,
				er_ProfileStatus,
				er_profiletypechoice,
				er_regedprofileid,
				er_StateId,
				er_TIN,

				er_Business_City,
				er_Business_Country,
				er_Business_County,
				er_Business_Line1,
				er_Business_Line2,
				er_Business_State,
				er_Business_StateId,
				er_Business_Zip,
				business_enddate,
				business_id,
				business_exists,

				er_Home_City,
				er_Home_Country,
				er_Home_County,
				er_Home_Line1,
				er_Home_Line2,
				er_Home_State,
				er_Home_StateId,
				er_Home_Zip,
				home_enddate,
				home_id,
				home_exists,

				er_Mail_City,
				er_Mail_Country,
				er_Mail_County,
				er_Mail_Line1,
				er_Mail_Line2,
				er_Mail_State,
				er_Mail_StateId,
				er_Mail_Zip,
				mail_enddate,
				mail_id,
				mail_exists,

				profile_exists,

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
				
					'er_CometId'				= TRIM(src.S_EMP_ID_C),		 --#### FOR INDIVIDUAL MAP TO - S_EMP_ID_C
					'er_DBA'					= TRIM(src.ALIAS_C),	-- #### REVIEW MAPPING		 --#### FOR INDIVIDUAL MAP TO - ALIAS_C
					'er_MCode'					= TRIM(src.OFFICE_NBR),		 --#### FOR INDIVIDUAL MAP TO - OFFICE_NBR

					'er_Name'					= SUBSTRING(TRIM(CONCAT(NULLIF(TRIM(src.FIRST_NAME_C),''),' '+NULLIF(TRIM(src.MIDDLE_INITIAL_C),''),' '+NULLIF(TRIM(src.LAST_NAME_C),''),' '+NULLIF(TRIM(src.SUFFIX_C),''))),1,250), ---src.TITLE,			--#### FOR INDIVIDUAL MAP TO - FIRST_NAME_C+MIDDLE_INITIAL_C+LAST_NAME_C+SUFFIX_C. SALUTATION_C(PENDING TO CONFIRM)
					'er_NPN'					= src.NIPR_NUM_C,		 --#### FOR INDIVIDUAL MAP TO - NIPR_NUM_C
					'er_profilekey'				= src.AGENT_CLIENT_USERID_C,	--#### FOR INDIVIDUAL MAP TO - AGENT_CLIENT_USERID_C
					'er_ProfileStatus'			= er_ProfileStatus_cte.AttributeValue,		 --#### FOR INDIVIDUAL MAP TO - STATUS_C, 7040=ACTIVE   7041=INACTIVE
					'er_profiletypechoice'		= @er_profiletypechoice_individual,		   --#### IF AGENCY THEN FIRM, IF CSR THEN INDIVIDUAL
					'er_regedprofileid'			= CRM_er_regedprofile.er_regedprofileid,	--#### FOR INDIVIDUAL MAP TO - AGENT_CLIENT_USERID_C
					'er_StateId'				= er_StateId.hsl_stateid,		 --#### FOR INDIVIDUAL MAP TO - STATRES
					'er_TIN'					= src.SSN_NO_C,		 --#### SECURE FIELD, FOR INDIVIDUAL MAP TO - SSN_NO_C
					
					'er_Business_City'			= src.BUSINESS_ADCITY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Country'		= src.BUSINESS_ADCOUNTRY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_County'		= src.BUSINESS_ADCOUNTY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Line1'			= src.BUSINESS_ADSTREET_1_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Line2'			= src.BUSINESS_ADSTREET_2_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_State'			= src.BUSINESS_ADJURIS_ID_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_StateId'		= er_Business_StateId.hsl_stateid,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'er_Business_Zip'			= src.BUSINESS_ADZIP_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7092
					'business_enddate'			= src.BUSINESS_ADTO_DATE_D,
					'business_id'				= src.BUSINESS_TAGENT_ADDRESS_ID,
					'business_exists'			= src.BUSINESS_address_exists,
					--SET ID
					--SET ENDDATE
					'er_Home_City'				= src.HOME_ADCITY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_Country'			= src.HOME_ADCOUNTRY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_County'			= src.HOME_ADCOUNTY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_Line1'				= src.HOME_ADSTREET_1_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_Line2'				= src.HOME_ADSTREET_2_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_State'				= src.HOME_ADJURIS_ID_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_StateId'			= er_Home_StateId.hsl_stateid,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'er_Home_Zip'				= src.HOME_ADZIP_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7091
					'home_enddate'				= src.HOME_ADTO_DATE_D,
					'home_id'					= src.HOME_TAGENT_ADDRESS_ID,
					'home_exists'				= src.HOME_address_exists,
					--SET ID
					--SET ENDDATE
					'er_Mail_City'				= src.MAIL_ADCITY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Country'			= src.MAIL_ADCOUNTRY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_County'			= src.MAIL_ADCOUNTY_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Line1'				= src.MAIL_ADSTREET_1_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Line2'				= src.MAIL_ADSTREET_2_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_State'				= src.MAIL_ADJURIS_ID_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_StateId'			= er_Mail_StateId.hsl_stateid,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'er_Mail_Zip'				= src.MAIL_ADZIP_C,		 --#### SET ADDRESS INFO WHERE ADDR_TYPE_C=7093
					'mail_enddate'				= src.MAIL_ADTO_DATE_D,
					'mail_id'					= src.MAIL_TAGENT_ADDRESS_ID,
					'mail_address'				= src.MAIL_address_exists,
					--SET ID
					--SET ENDDATE
					'profile_exists'			= src.PROFILE_exists,
					
					'StateCode'					= COALESCE(er_statecode_cte.AttributeValue,@statecode_active),  --#### DEFAULT TO ACTIVE
					'StatusCode'				= COALESCE(er_statuscode_cte.AttributeValue,@statuscode_active),  --#### DEFAULT TO ACTIVE
			 
					'RunDate'								= @RunDate,
					'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'SourceId'								= 'AGENT_CLIENT_USERID_C',		-- #### SPECIFY SOURCE ID
					'SourceName'							= 'SRC_RegEd_Individual_Profile'		-- #### SPECIFY SOURCE TABLES(S) NAME
	 
			FROM dbo.SRC_RegEd_Profile_Individual AS src WITH (NOLOCK)
				--existing record by AGENCY_INTERNAL_CODE_C
				LEFT OUTER JOIN dbo.CRM_er_regedprofile AS CRM_er_regedprofile WITH (NOLOCK)
					ON TRIM(CAST(src.AGENT_CLIENT_USERID_C AS NVARCHAR(100)))=CRM_er_regedprofile.er_profilekey
					AND CRM_er_regedprofile.er_profiletypechoice=@er_profiletypechoice_individual

				--er_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_StateId WITH (NOLOCK)
					ON TRIM(src.STATRES) = er_StateId.hsl_abbreviation and ISNULL(src.STATRES,'')!=''         --#### REVIEW JOIN

				--er_Business_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_Business_StateId WITH (NOLOCK)
					ON src.BUSINESS_ADJURIS_ID_C = er_Business_StateId.hsl_abbreviation  and ISNULL(src.BUSINESS_ADJURIS_ID_C,'')!=''          --#### REVIEW JOIN

				--er_Home_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_Home_StateId WITH (NOLOCK)
					ON src.HOME_ADJURIS_ID_C = er_Home_StateId.hsl_abbreviation  and ISNULL(src.HOME_ADJURIS_ID_C,'')!=''         --#### REVIEW JOIN

				--er_Mail_StateId
				LEFT OUTER JOIN dbo.CRM_hsl_state AS er_Mail_StateId WITH (NOLOCK)
					ON src.MAIL_ADJURIS_ID_C = er_Mail_StateId.hsl_abbreviation  and ISNULL(src.MAIL_ADJURIS_ID_C,'')!=''        --#### REVIEW JOIN

				--er_ProfileStatus
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_ProfileStatus_cte
					ON er_ProfileStatus_cte.ExternalValue=src.STATUS_C AND er_ProfileStatus_cte.PicklistName='er_ProfileStatus'
				--statecode
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_statecode_cte
					ON er_statecode_cte.ExternalValue=src.STATUS_C AND er_statecode_cte.PicklistName='statecode'

				--statuscode
				LEFT OUTER JOIN #temp_RegEd_profile_stringmap AS er_statuscode_cte
					ON er_statuscode_cte.ExternalValue=src.STATUS_C AND er_statuscode_cte.PicklistName='statuscode'
			
		END 

		----------------------------------------
		--- Restore/clear profile  or address information.

			/*
			2. If Xml Profile_exists=NULL and er_regedprofileid is not null
					then restore profile info from CRM
			*/
			UPDATE  STG
			SET 
					er_CometId				= CRM.er_CometId,
					er_DBA					= CRM.er_DBA,
					er_MCode				= CRM.er_MCode,
											 
					er_Name					= CRM.er_Name,		
					er_NPN					= CRM.er_NPN,
					er_profilekey			= CRM.er_profilekey,
					er_ProfileStatus		= CRM.er_ProfileStatus,
					er_profiletypechoice	= CRM.er_profiletypechoice,
					--er_regedprofileid		= CRM.er_regedprofileid
					er_StateId				= CRM.er_StateId,
					er_TIN					= CRM.er_TIN,
					StateCode				= CRM.StateCode,
					StatusCode				= CRM.StatusCode
				FROM dbo.STG_er_regedprofile STG
				INNER JOIN dbo.CRM_er_regedprofile CRM 
					ON STG.er_regedprofileid=CRM.er_regedprofileid AND  STG.er_regedprofileid IS NOT NULL
					WHERE STG.profile_exists IS NULL AND STG.er_regedprofileid IS NOT NULL;

			/*
			3.1 If er_regedprofileid is not null
				and Busines_exists=1 and business_enddate !=NULL then clear the business address info
			3.2 If er_regedprofileid is not null
				and mail_exists=1 and Mail_enddate !=NULL then clear the mail address info
			3.3 If er_regedprofileid is not null
				and home_exists=1 and home_enddate !=NULL then clear the home address info
			*/
			UPDATE  STG
			SET 
					er_Business_City			= NULL,
					er_Business_Country			= NULL,
					er_Business_County			= NULL,
					er_Business_Line1			= NULL,
					er_Business_Line2			= NULL,
					er_Business_State			= NULL,
					er_Business_StateId			= NULL,
					er_Business_Zip				= NULL
				FROM dbo.STG_er_regedprofile STG
					WHERE STG.business_exists='1' AND STG.business_enddate IS NOT NULL AND  STG.er_regedprofileid IS NOT NULL;
			UPDATE  STG
			SET 
					er_Mail_City			= NULL,
					er_Mail_Country			= NULL,
					er_Mail_County			= NULL,
					er_Mail_Line1			= NULL,
					er_Mail_Line2			= NULL,
					er_Mail_State			= NULL,
					er_Mail_StateId			= NULL,
					er_Mail_Zip				= NULL
				FROM dbo.STG_er_regedprofile STG
					WHERE STG.mail_exists='1' AND STG.mail_enddate IS NOT NULL AND  STG.er_regedprofileid IS NOT NULL;
			UPDATE  STG
			SET 
					er_Home_City			= NULL,
					er_Home_Country			= NULL,
					er_Home_County			= NULL,
					er_Home_Line1			= NULL,
					er_Home_Line2			= NULL,
					er_Home_State			= NULL,
					er_Home_StateId			= NULL,
					er_Home_Zip				= NULL
				FROM dbo.STG_er_regedprofile STG
					WHERE STG.home_exists='1' AND STG.home_enddate IS NOT NULL AND  STG.er_regedprofileid IS NOT NULL;
			
			/*
			4.1 If er_regedprofileid is not null
				and Busines_exists=NULL  then restore the business address info from crm
			4.2 If er_regedprofileid is not null
				and mail_exists=NULL  then restore the mail address info from crm
			4.3 If er_regedprofileid is not null
				and home_exists=NULL  then restore the home address info from crm
			*/

			UPDATE  STG
			SET 
					er_Business_City			= CRM.er_Business_City,
					er_Business_Country			= CRM.er_Business_Country,
					er_Business_County			= CRM.er_Business_County,
					er_Business_Line1			= CRM.er_Business_Line1,
					er_Business_Line2			= CRM.er_Business_Line2,
					er_Business_State			= CRM.er_Business_State,
					er_Business_StateId			= CRM.er_Business_StateId,
					er_Business_Zip				= CRM.er_Business_Zip
				FROM dbo.STG_er_regedprofile STG
				INNER JOIN dbo.CRM_er_regedprofile CRM 
					ON STG.er_regedprofileid=CRM.er_regedprofileid AND  STG.er_regedprofileid IS NOT NULL
					WHERE STG.business_exists IS NULL AND  STG.er_regedprofileid IS NOT NULL;
			UPDATE  STG
			SET 
					er_Mail_City			= CRM.er_Mail_City,
					er_Mail_Country			= CRM.er_Mail_Country,
					er_Mail_County			= CRM.er_Mail_County,
					er_Mail_Line1			= CRM.er_Mail_Line1,
					er_Mail_Line2			= CRM.er_Mail_Line2,
					er_Mail_State			= CRM.er_Mail_State,
					er_Mail_StateId			= CRM.er_Mail_StateId,
					er_Mail_Zip				= CRM.er_Mail_Zip
				FROM dbo.STG_er_regedprofile STG
				INNER JOIN dbo.CRM_er_regedprofile CRM 
					ON STG.er_regedprofileid=CRM.er_regedprofileid AND  STG.er_regedprofileid IS NOT NULL
					WHERE STG.mail_exists IS NULL AND  STG.er_regedprofileid IS NOT NULL;
			UPDATE  STG
			SET 
					er_Home_City			= CRM.er_Home_City,
					er_Home_Country			= CRM.er_Home_Country,
					er_Home_County			= CRM.er_Home_County,
					er_Home_Line1			= CRM.er_Home_Line1,
					er_Home_Line2			= CRM.er_Home_Line2,
					er_Home_State			= CRM.er_Home_State,
					er_Home_StateId			= CRM.er_Home_StateId,
					er_Home_Zip				= CRM.er_Home_Zip
				FROM dbo.STG_er_regedprofile STG
				INNER JOIN dbo.CRM_er_regedprofile CRM 
					ON STG.er_regedprofileid=CRM.er_regedprofileid AND  STG.er_regedprofileid IS NOT NULL
					WHERE STG.home_exists IS NULL AND  STG.er_regedprofileid IS NOT NULL;

		----------------------------------------
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_regedprofile AS Tgt
		USING (
					SELECT	er_regedprofileid
					FROM dbo.CRM_er_regedprofile WITH (NOLOCK)
				) AS Src
			ON Tgt.er_regedprofileid = Src.er_regedprofileid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, er_regedprofileid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.er_regedprofileid, @RunDate, 'DELETE', 'D365', Src.er_regedprofileid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_CometId'				= ISNULL(er_CometId, ''),
					'er_DBA'					= ISNULL(er_DBA, ''),
					'er_MCode'					= ISNULL(er_MCode, ''),
					'er_Name'					= ISNULL(er_Name, ''),
					'er_NPN'					= ISNULL(er_NPN, ''),
					'er_profilekey'				= ISNULL(er_profilekey, ''),
					'er_ProfileStatus'			= er_ProfileStatus,
					'er_profiletypechoice'		= er_profiletypechoice,
					'er_regedprofileid'			= er_regedprofileid,
					'er_StateId'				= er_StateId,
					'er_TIN'					= ISNULL(er_TIN, ''),

					'er_Business_City'			= ISNULL(er_Business_City, ''),
					'er_Business_Country'		= ISNULL(er_Business_Country, ''),
					'er_Business_County'		= ISNULL(er_Business_County, ''),
					'er_Business_Line1'			= ISNULL(er_Business_Line1, ''),
					'er_Business_Line2'			= ISNULL(er_Business_Line2, ''),
					'er_Business_State'			= ISNULL(er_Business_State, ''),
					'er_Business_StateId'		= er_Business_StateId,
					'er_Business_Zip'			= ISNULL(er_Business_Zip, ''),
					
					'er_Home_City'				= ISNULL(er_Home_City, ''),
					'er_Home_Country'			= ISNULL(er_Home_Country, ''),
					'er_Home_County'			= ISNULL(er_Home_County, ''),
					'er_Home_Line1'				= ISNULL(er_Home_Line1, ''),
					'er_Home_Line2'				= ISNULL(er_Home_Line2, ''),
					'er_Home_State'				= ISNULL(er_Home_State, ''),
					'er_Home_StateId'			= er_Home_StateId,
					'er_Home_Zip'				= ISNULL(er_Home_Zip, ''),
					
					'er_Mail_City'				= ISNULL(er_Mail_City, ''),
					'er_Mail_Country'			= ISNULL(er_Mail_Country, ''),
					'er_Mail_County'			= ISNULL(er_Mail_County, ''),
					'er_Mail_Line1'				= ISNULL(er_Mail_Line1, ''),
					'er_Mail_Line2'				= ISNULL(er_Mail_Line2, ''),
					'er_Mail_State'				= ISNULL(er_Mail_State, ''),
					'er_Mail_StateId'			= er_Mail_StateId,
					'er_Mail_Zip'				= ISNULL(er_Mail_Zip, ''),

					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.STG_er_regedprofile WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_CometId'				= ISNULL(er_CometId, ''),
					'er_DBA'					= ISNULL(er_DBA, ''),
					'er_MCode'					= ISNULL(er_MCode, ''),
					'er_Name'					= ISNULL(er_Name, ''),
					'er_NPN'					= ISNULL(er_NPN, ''),
					'er_profilekey'				= ISNULL(er_profilekey, ''),
					'er_ProfileStatus'			= er_ProfileStatus,
					'er_profiletypechoice'		= er_profiletypechoice,
					'er_regedprofileid'			= er_regedprofileid,
					'er_StateId'				= er_StateId,
					'er_TIN'					= ISNULL(er_TIN, ''),

					'er_Business_City'			= ISNULL(er_Business_City, ''),
					'er_Business_Country'		= ISNULL(er_Business_Country, ''),
					'er_Business_County'		= ISNULL(er_Business_County, ''),
					'er_Business_Line1'			= ISNULL(er_Business_Line1, ''),
					'er_Business_Line2'			= ISNULL(er_Business_Line2, ''),
					'er_Business_State'			= ISNULL(er_Business_State, ''),
					'er_Business_StateId'		= er_Business_StateId,
					'er_Business_Zip'			= ISNULL(er_Business_Zip, ''),
					
					'er_Home_City'				= ISNULL(er_Home_City, ''),
					'er_Home_Country'			= ISNULL(er_Home_Country, ''),
					'er_Home_County'			= ISNULL(er_Home_County, ''),
					'er_Home_Line1'				= ISNULL(er_Home_Line1, ''),
					'er_Home_Line2'				= ISNULL(er_Home_Line2, ''),
					'er_Home_State'				= ISNULL(er_Home_State, ''),
					'er_Home_StateId'			= er_Home_StateId,
					'er_Home_Zip'				= ISNULL(er_Home_Zip, ''),
					
					'er_Mail_City'				= ISNULL(er_Mail_City, ''),
					'er_Mail_Country'			= ISNULL(er_Mail_Country, ''),
					'er_Mail_County'			= ISNULL(er_Mail_County, ''),
					'er_Mail_Line1'				= ISNULL(er_Mail_Line1, ''),
					'er_Mail_Line2'				= ISNULL(er_Mail_Line2, ''),
					'er_Mail_State'				= ISNULL(er_Mail_State, ''),
					'er_Mail_StateId'			= er_Mail_StateId,
					'er_Mail_Zip'				= ISNULL(er_Mail_Zip, ''),

					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.CRM_er_regedprofile WITH (NOLOCK)
		)


		--SKIP if you able to exact match in CRM and no difference
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_regedprofile AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_regedprofileid = SKP.er_regedprofileid;
		--SKIP if profile_exists is NULL(DEMOGRAPHIC not exists in xml) info not exists in Xml and similar profile not found in CRM
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_regedprofile AS STG
			WHERE STG.profile_exists IS NULL AND stg.er_regedprofileid IS NULL;
	END

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_regedprofile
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