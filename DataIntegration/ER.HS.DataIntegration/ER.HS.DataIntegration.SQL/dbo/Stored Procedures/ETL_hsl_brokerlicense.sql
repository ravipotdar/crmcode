
CREATE PROCEDURE [dbo].[ETL_hsl_brokerlicense]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME,
	@XmlSourceType		NVARCHAR(50), --Individual or Firm
	@PopulateSourceData NVARCHAR(50), -- True/False
	@XmlFileContent	    NVARCHAR(MAX)
)
AS

/*
** ObjectName:	 dbo.ETL_hsl_brokerlicense
**
** Description:
**
** Example:	EXEC dbo.ETL_hsl_brokerlicense '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-02-26		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_hsl_brokerlicense',
			@TargetEntityName	NVARCHAR(50)	= 'hsl_brokerlicense',
			@Step				NVARCHAR(1000)	= '';

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'hsl_brokerlicense - Procedure', @StageTableName, @TargetEntityName

	----------------------------
	----- Begin Processing -----
	----------------------------
	--Run Sproc Logic
	BEGIN TRY

		----------------------------------------------------
		----- Declare Variables and Set Initial Values -----
		----------------------------------------------------
		SET @Step = 'Declare Varialbles and Set Initial Values'
		select top 1 AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Firm';
		select AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Individual';
		--Declare Variables
		DECLARE	@OwnerId						UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerId'),
				@OwnerIdType					NVARCHAR(50)		= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerIdType'),
				@TransactionCurrencyId			UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId'),
				@RegEdProgileType_Firm			INT	= (select top 1 AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Firm'),
				@RegEdProgileType_Individual	INT	= (select top 1 AttributeValue from dbo.CRM_StringMap where ObjectTypeCode='er_regedprofile' and AttributeName='er_profiletypechoice' and Value='Individual'),
				@LOACount						INT					= 0,
				@LTPCount						INT					= 0;

		 
		-- USE BELOW FOR LICENSE AND APPOINTMENT --
		SET @Step = 'Validate LOA and LTP Data Exists or not - '+@XmlSourceType;
		SELECT @LOACount=COUNT(1) FROM [dbo].[SRC_RegEd_LineOfAuthority] WITH(NOLOCK);
		SELECT @LTPCount=COUNT(1) FROM [dbo].[SRC_RegEd_LicenseType] WITH(NOLOCK);
		IF(@LOACount = 0)
			throw 51000,'The LineOfAuthority data not exists in SRC_RegEd_LineOfAuthority. Please populate before running this integration',1;
		IF(@LTPCount = 0)
			throw 51000,'The LicenseType data not exists in SRC_RegEd_LicenseType. Please populate before running this integration',1;
		
		--------------------------------------------
		----- Declare and Populate Temp and Source Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate RegEd Source Tables'

		IF(@PopulateSourceData='True' AND @XmlSourceType='Firm')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_License_Firm -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_License_Firm];
			SET @step= 'Populate SRC_RegEd_License_Firm';
			EXEC dbo.ETL_Populate_RegEd_License_Firm @XmlFileContent;
		END
		IF(@PopulateSourceData='True' AND @XmlSourceType='Individual')
		BEGIN
			SET @step= 'Truncate SRC_RegEd_License_Individual -'+@XmlSourceType;
			TRUNCATE TABLE [dbo].[SRC_RegEd_License_Individual];
			SET @step= 'Populate SRC_RegEd_License_Individual';
			EXEC dbo.ETL_Populate_RegEd_License_Individual @XmlFileContent;
		END

		-- #### DELETE SECTION IF NOT NEEDED


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'
		IF((@XmlSourceType='Firm' OR @XmlSourceType='Individual') AND @PopulateSourceData='False')
		BEGIN
			DROP TABLE IF EXISTS #temp_RegEd_license_stringmap
			SELECT * INTO #temp_RegEd_license_stringmap
			   FROM (SELECT * FROM (
					SELECT '1' AS DisplayName, 'Y' AS ExternalValue, 'er_ResidentYN' AS PicklistName UNION
					SELECT '0' AS DisplayName, 'N' AS ExternalValue, 'er_ResidentYN' AS PicklistName UNION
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
		 
			INSERT INTO dbo.STG_hsl_brokerlicense
			(
				HeaderId,
				LogId,
				 
				er_License,
				er_LineOfAuthority,
				er_ProfileType,
				er_RegEdLicenseId,
				er_RegEdProfileId,
				er_ResidentYN,
				er_Status,
				er_TerminationDate,
				hsl_brokerlicenseid,
				hsl_effectivedate,
				hsl_ExpirationDate,
				hsl_licensenumber,
				hsl_licensestateid,
				hsl_Name,
				enddate, -- This is used to identify if the license record needs to delete from CRM or not. If enddate is not null then delete
				 
				RunDate,
				RowAction,
				Error,
				SourceId,
				SourceName
			)
			SELECT	'HeaderId'								= @HeaderId,
					'LogId'									= @LogId,
				 
					'er_License'				= TRIM(src.LICENSE_TYPE_C_TXT),			--#### FOR INDIVIDUAL MAP TO - LICENSE_TYPE_C, USING LTP MAPPING PROVIDED BY REGED TRANSFORM CODE TO TEXT DESCRIPTION (IF CODE IS NOT IN MAPPING FILE THEN USE THE CODE). REFER TO THE LOA / LTP LIST: A PREFIX OF “LTP_2-LETTER JURIS SHOULD BE USED (FOR EXAMPLE:  I
					'er_LineOfAuthority'		= TRIM(src.PROMPT_BUS_CODE_TXT),			--#### FOR INDIVIDUAL MAP TO - PROMPT_BUS_CODE, USING LOA MAPPING PROVIDED BY REGED TRANSFORM CODE TO TEXT DESCRIPTION (IF CODE IS NOT IN MAPPING FILE THEN USE THE CODE). THEN CONCATENATE ALL VALUES INTO ONE STRING, COMMA SEPARATED. REFER TO THE LOA / LICENSE TY
					'er_ProfileType'			= @RegEdProgileType_Firm,		 --#### SET PROFILE TYPE TO FIRM OR INDIVIDUAL BASED ON SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
					'er_RegEdLicenseId'			= TRIM(src.AGENCY_LIC_ID_C),								--#### FOR INDIVIDUAL MAP TO - AGENT_LIC_ID_C
					'er_RegEdProfileId'			= er_RegEdProfileId.er_regedprofileid,				--#### RESOLVE ER_REGEDPROFILE LOOKUP BASED ON -  IF INDIVIDUAL - USE  AGENT_CLIENT_USERID_C, IF FIRM - USE  AGENCY_INTERNAL_CODE_C
					'er_ResidentYN'				= StringMap_CTE_resident.DisplayName, --SRC_RegEd_License_Firm.RESI_JURIS_I,				--#### FOR INDIVIDUAL MAP TO - RESI_JURIS_I, (Y IF THIS IS A RESIDENT LICENSE, OR N IF NON-RESIDENT.)
					'er_Status'					= licesestatus.AttributeValue,							--#### FOR INDIVIDUAL MAP TO - LIC_STATUS_C
					'er_TerminationDate'		= TRY_CONVERT(DATETIME,src.LIC_TERM_DATE_D),			--#### FOR INDIVIDUAL MAP TO - LIC_TERM_DATE_D
					'hsl_brokerlicenseid'		= crm_license.hsl_brokerlicenseid, --SRC_RegEd_License_Firm.AGENCY_LIC_ID_C,
					'hsl_effectivedate'			= TRY_CONVERT(DATETIME,src.TRAN_EFT_DATE_D),			--#### FOR INDIVIDUAL MAP TO - TRAN_EFT_DATE_D
					'hsl_ExpirationDate'		= TRY_CONVERT(DATETIME,src.RENEWAL_DATE_D),			--#### FOR INDIVIDUAL MAP TO - RENEWAL_DATE_D
					'hsl_licensenumber'			= TRIM(src.LICENSE_NO_C),				--#### FOR INDIVIDUAL MAP TO - LICENSE_NO_C
					'hsl_licensestateid'		= hsl_licensestateid.hsl_stateid, 							--#### FOR INDIVIDUAL MAP TO - LIC_JURIS_ID_C
					'hsl_Name'					= TRIM(CONCAT(hsl_licensestateid.hsl_name,' '+TRIM(src.LICENSE_TYPE_C_TXT))), --SRC_RegEd_License_Firm.LIC_JURIS_ID_C LICENSE_TYPE_C,		 --#### STATE NAME + LICENSE TYPE, 
					'enddate'					= TRY_CONVERT(DATETIME,src.END_Z), -- If this field has value means needs to delete or skip the record to insert
				 
					'RunDate'								= @RunDate,
					'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'SourceId'								= 'AGENCY_LIC_ID_C',		-- #### SPECIFY SOURCE ID
					'SourceName'							= 'SRC_RegEd_License_Firm'		-- #### SPECIFY SOURCE TABLES(S) NAME
			-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
			FROM dbo.SRC_RegEd_License_Firm AS src WITH (NOLOCK)

				----er_RegEdProfileId
				LEFT OUTER JOIN dbo.CRM_er_regedprofile AS er_RegEdProfileId WITH (NOLOCK)
					ON TRIM(src.AGENCY_INTERNAL_CODE_C) = er_RegEdProfileId.er_profilekey    and  er_RegEdProfileId.er_profiletypechoice=@RegEdProgileType_Firm     --#### REVIEW JOIN
				--ON src.AGENT_CLIENT_USERID_C AGENCY_INTERNAL_CODE_C = er_RegEdProfileId.ID          --#### REVIEW JOIN

				--hsl_brokerlicenseid
					LEFT OUTER JOIN dbo.CRM_hsl_brokerlicense AS crm_license WITH (NOLOCK)
					ON crm_license.er_RegEdLicenseId=TRIM(src.AGENCY_LIC_ID_C)
					AND crm_license.er_regedprofileid=er_RegEdProfileId.er_regedprofileid

				--er_ResidentYN
				LEFT OUTER JOIN #temp_RegEd_license_stringmap StringMap_CTE_resident 
					ON TRIM(src.RESI_JURIS_I)=StringMap_CTE_resident.ExternalValue and StringMap_CTE_resident.PicklistName='er_ResidentYN'

				--hsl_licensestateid
				LEFT OUTER JOIN dbo.CRM_hsl_state AS hsl_licensestateid WITH (NOLOCK)
					ON TRIM(src.LIC_JURIS_ID_C) = hsl_licensestateid.hsl_abbreviation and ISNULL(src.LIC_JURIS_ID_C,'')!=''      
		    
				--er_status
				LEFT OUTER JOIN #temp_RegEd_license_stringmap AS StringMap_CTE_er_status
						ON StringMap_CTE_er_status.ExternalValue=TRIM(src.LIC_STATUS_C) AND StringMap_CTE_er_status.PicklistName='er_status'
					LEFT OUTER JOIN dbo.CRM_StringMap AS licesestatus WITH (NOLOCK)
						ON  StringMap_CTE_er_status.DisplayName = licesestatus.Value
							AND licesestatus.ObjectTypeCode = 'hsl_brokerlicense'
							AND licesestatus.AttributeName = 'er_status'
							AND licesestatus.LangId = 1033
					 
				WHERE 
				er_RegEdProfileId.er_regedprofileid IS NOT NULL 
				AND (crm_license.hsl_brokerlicenseid IS NOT NULL 
				OR (crm_license.hsl_brokerlicenseid IS NULL AND src.END_Z IS NULL)) -- Stage Records to Update or (New records which has END_Z IS NULL)

		END

		IF(@XmlSourceType='Individual' AND @PopulateSourceData='False')
		BEGIN
			SET @Step = 'Load Data from Source into STAGE Table  - '+@XmlSourceType;
		 
			INSERT INTO dbo.STG_hsl_brokerlicense
			(
				HeaderId,
				LogId,
				 
				er_License,
				er_LineOfAuthority,
				er_ProfileType,
				er_RegEdLicenseId,
				er_RegEdProfileId,
				er_ResidentYN,
				er_Status,
				er_TerminationDate,
				hsl_brokerlicenseid,
				hsl_effectivedate,
				hsl_ExpirationDate,
				hsl_licensenumber,
				hsl_licensestateid,
				hsl_Name,
				enddate, -- This is used ot identify if the license record needs to delete from CRM or not. If enddate is not null then delete
				 
				RunDate,
				RowAction,
				Error,
				SourceId,
				SourceName
			)
			SELECT	'HeaderId'								= @HeaderId,
					'LogId'									= @LogId,
				 
					'er_License'				= TRIM(src.LICENSE_TYPE_C_TXT),			--#### FOR INDIVIDUAL MAP TO - LICENSE_TYPE_C, USING LTP MAPPING PROVIDED BY REGED TRANSFORM CODE TO TEXT DESCRIPTION (IF CODE IS NOT IN MAPPING FILE THEN USE THE CODE). REFER TO THE LOA / LTP LIST: A PREFIX OF “LTP_2-LETTER JURIS SHOULD BE USED (FOR EXAMPLE:  I
					'er_LineOfAuthority'		= TRIM(src.PROMPT_BUS_CODE_TXT),			--#### FOR INDIVIDUAL MAP TO - PROMPT_BUS_CODE, USING LOA MAPPING PROVIDED BY REGED TRANSFORM CODE TO TEXT DESCRIPTION (IF CODE IS NOT IN MAPPING FILE THEN USE THE CODE). THEN CONCATENATE ALL VALUES INTO ONE STRING, COMMA SEPARATED. REFER TO THE LOA / LICENSE TY
					'er_ProfileType'			= @RegEdProgileType_Individual,		 --#### SET PROFILE TYPE TO FIRM OR INDIVIDUAL BASED ON SOURCE FILE CONTAINS *AGENCY_EXPORT* THEN FIRM, *XDB_EXPORT* THE INDIVIDUAL
					'er_RegEdLicenseId'			= TRIM(src.AGENT_LIC_ID_C),								--#### FOR INDIVIDUAL MAP TO - AGENT_LIC_ID_C
					'er_RegEdProfileId'			= er_RegEdProfileId.er_regedprofileid,				--#### RESOLVE ER_REGEDPROFILE LOOKUP BASED ON -  IF INDIVIDUAL - USE  AGENT_CLIENT_USERID_C, IF FIRM - USE  AGENCY_INTERNAL_CODE_C
					'er_ResidentYN'				= StringMap_CTE_resident.DisplayName, --SRC_RegEd_License_Firm.RESI_JURIS_I,				--#### FOR INDIVIDUAL MAP TO - RESI_JURIS_I, (Y IF THIS IS A RESIDENT LICENSE, OR N IF NON-RESIDENT.)
					'er_Status'					= licesestatus.AttributeValue,							--#### FOR INDIVIDUAL MAP TO - LIC_STATUS_C
					'er_TerminationDate'		= TRY_CONVERT(DATETIME,src.LIC_TERM_DATE_D),			--#### FOR INDIVIDUAL MAP TO - LIC_TERM_DATE_D
					'hsl_brokerlicenseid'		= crm_license.hsl_brokerlicenseid, --SRC_RegEd_License_Firm.AGENCY_LIC_ID_C,
					'hsl_effectivedate'			= TRY_CONVERT(DATETIME,src.TRAN_EFT_DATE_D),			--#### FOR INDIVIDUAL MAP TO - TRAN_EFT_DATE_D
					'hsl_ExpirationDate'		= TRY_CONVERT(DATETIME,src.RENEWAL_DATE_D),			--#### FOR INDIVIDUAL MAP TO - RENEWAL_DATE_D
					'hsl_licensenumber'			= TRIM(src.LICENSE_NO_C),				--#### FOR INDIVIDUAL MAP TO - LICENSE_NO_C
					'hsl_licensestateid'		= hsl_licensestateid.hsl_stateid, 							--#### FOR INDIVIDUAL MAP TO - LIC_JURIS_ID_C
					'hsl_Name'					= TRIM(CONCAT(hsl_licensestateid.hsl_name,' '+TRIM(src.LICENSE_TYPE_C_TXT))), --SRC_RegEd_License_Firm.LIC_JURIS_ID_C LICENSE_TYPE_C,		 --#### STATE NAME + LICENSE TYPE, 
					'enddate'					= TRY_CONVERT(DATETIME,src.END_Z), -- If this field has value means needs to delete or skip the record to insert
				 
					'RunDate'								= @RunDate,
					'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
					'SourceId'								= 'AGENT_LIC_ID_C',		-- #### SPECIFY SOURCE ID
					'SourceName'							= 'SRC_RegEd_License_Firm'		-- #### SPECIFY SOURCE TABLES(S) NAME
			-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
			FROM dbo.SRC_RegEd_License_Individual AS src WITH (NOLOCK)

				----er_RegEdProfileId
				LEFT OUTER JOIN dbo.CRM_er_regedprofile AS er_RegEdProfileId WITH (NOLOCK)
					ON TRIM(src.AGENT_CLIENT_USERID_C) = er_RegEdProfileId.er_profilekey    and  er_RegEdProfileId.er_profiletypechoice=@RegEdProgileType_Individual    
				 

				--hsl_brokerlicenseid
					LEFT OUTER JOIN dbo.CRM_hsl_brokerlicense AS crm_license WITH (NOLOCK)
					ON crm_license.er_RegEdLicenseId=TRIM(src.AGENT_LIC_ID_C)
					AND crm_license.er_regedprofileid=er_RegEdProfileId.er_regedprofileid

				--er_ResidentYN
				LEFT OUTER JOIN #temp_RegEd_license_stringmap StringMap_CTE_resident 
					ON TRIM(src.RESI_JURIS_I)=StringMap_CTE_resident.ExternalValue and StringMap_CTE_resident.PicklistName='er_ResidentYN'

				--hsl_licensestateid
				LEFT OUTER JOIN dbo.CRM_hsl_state AS hsl_licensestateid WITH (NOLOCK)
					ON TRIM(src.LIC_JURIS_ID_C) = hsl_licensestateid.hsl_abbreviation and ISNULL(src.LIC_JURIS_ID_C,'')!=''      
		    
				--er_status
				LEFT OUTER JOIN #temp_RegEd_license_stringmap AS StringMap_CTE_er_status
						ON StringMap_CTE_er_status.ExternalValue=TRIM(src.LIC_STATUS_C) AND StringMap_CTE_er_status.PicklistName='er_status'
					LEFT OUTER JOIN dbo.CRM_StringMap AS licesestatus WITH (NOLOCK)
						ON  StringMap_CTE_er_status.DisplayName = licesestatus.Value
							AND licesestatus.ObjectTypeCode = 'hsl_brokerlicense'
							AND licesestatus.AttributeName = 'er_status'
							AND licesestatus.LangId = 1033
					 
				WHERE 
				er_RegEdProfileId.er_regedprofileid IS NOT NULL 
				AND (crm_license.hsl_brokerlicenseid IS NOT NULL 
				OR (crm_license.hsl_brokerlicenseid IS NULL AND src.END_Z IS NULL)) -- Stage Records to Update or (New records which has END_Z IS NULL)

		END
		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_hsl_brokerlicense AS Tgt
		USING (
					SELECT	hsl_brokerlicenseid
					FROM dbo.CRM_hsl_brokerlicense WITH (NOLOCK)
				) AS Src
			ON Tgt.hsl_brokerlicenseid = Src.hsl_brokerlicenseid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--Mark the records as delete which are exists in CRM 
		UPDATE dbo.STG_hsl_brokerlicense SET RowAction='DELETE' WHERE hsl_brokerlicenseid IS NOT NULL AND enddate IS NOT NULL

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, hsl_brokerlicenseid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.hsl_brokerlicenseid, @RunDate, 'DELETE', 'D365', Src.hsl_brokerlicenseid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_License'				= ISNULL(er_License, ''),
					'er_LineOfAuthority'		= ISNULL(er_LineOfAuthority, ''),
					'er_ProfileType'			= er_ProfileType,
					'er_RegEdLicenseId'			= ISNULL(er_RegEdLicenseId, ''),
					'er_RegEdProfileId'			= er_RegEdProfileId,
					'er_ResidentYN'				= er_ResidentYN,
					'er_Status'					= er_Status,
					'er_TerminationDate'		= er_TerminationDate,
					'hsl_brokerlicenseid'		= hsl_brokerlicenseid,
					'hsl_effectivedate'			= hsl_effectivedate,
					'hsl_ExpirationDate'		= hsl_ExpirationDate,
					'hsl_licensenumber'			= ISNULL(hsl_licensenumber, ''),
					'hsl_licensestateid'		= hsl_licensestateid,
					'hsl_Name'					= ISNULL(hsl_Name, '')
			FROM dbo.STG_hsl_brokerlicense WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_License'				= ISNULL(er_License, ''),
					'er_LineOfAuthority'		= ISNULL(er_LineOfAuthority, ''),
					'er_ProfileType'			= er_ProfileType,
					'er_RegEdLicenseId'			= ISNULL(er_RegEdLicenseId, ''),
					'er_RegEdProfileId'			= er_RegEdProfileId,
					'er_ResidentYN'				= er_ResidentYN,
					'er_Status'					= er_Status,
					'er_TerminationDate'		= er_TerminationDate,
					'hsl_brokerlicenseid'		= hsl_brokerlicenseid,
					'hsl_effectivedate'			= hsl_effectivedate,
					'hsl_ExpirationDate'		= hsl_ExpirationDate,
					'hsl_licensenumber'			= ISNULL(hsl_licensenumber, ''),
					'hsl_licensestateid'		= hsl_licensestateid,
					'hsl_Name'					= ISNULL(hsl_Name, '')
			FROM dbo.CRM_hsl_brokerlicense WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_hsl_brokerlicense AS STG
			INNER JOIN CTE AS SKP
				ON STG.hsl_brokerlicenseid = SKP.hsl_brokerlicenseid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_hsl_brokerlicense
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