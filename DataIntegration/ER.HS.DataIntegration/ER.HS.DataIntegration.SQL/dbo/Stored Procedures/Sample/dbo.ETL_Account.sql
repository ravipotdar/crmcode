DROP PROCEDURE IF EXISTS dbo.ETL_Account
GO

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE PROCEDURE dbo.ETL_Account
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_Account
**
** Description:
**
** Example:	EXEC dbo.ETL_Account '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2021-02-24		HS.MMrad		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_Account',
			@TargetEntityName	NVARCHAR(50)	= 'Account',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'Account - Procedure', @StageTableName, @TargetEntityName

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
				@TransactionCurrencyId	UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId')


		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate Temp Tables'

		--Make Sure Temp Tables Don't Exists
		IF OBJECT_ID('tempdb..#tmpTable') IS NOT NULL
		DROP TABLE #tmpTable

		-- #### DELETE SECTION IF NOT NEEDED


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_Account
		(
			HeaderId,
			LogId,
			-- #### ADD FIELDS - START
			accountid,			
			address1_city,
			address1_country,
			address1_county,
			address1_line1,
			address1_line2,
			address1_line3,
			address1_postalcode,
			address1_postofficebox,
			address1_stateorprovince,
			description,
			donotbulkemail,
			donotbulkpostalmail,
			donotemail,
			donotfax,
			donotphone,
			donotpostalmail,
			donotsendmm,
			emailaddress1,
			emailaddress2,
			emailaddress3,
			fax,
			fmg_abbreviatedname,
			fmg_accountindicators,
			fmg_activesubmissionid,
			fmg_address1_floornumber,
			fmg_address1_lockbox,
			fmg_address1_officesuite,
			fmg_address1_street3,
			fmg_address1_street4,
			fmg_afmcostcenterterritoryid,
			fmg_antimoneylaunderingregistrationnumber,
			fmg_beorgemailidhome,
			fmg_beorgemailidother,
			fmg_beorgemailidprimary,
			fmg_beorgemailidsecondary,
			fmg_beorgid,
			fmg_beorgnmidabbreviated,
			fmg_beorgnmidformergeneral,
			fmg_beorgnmidgeneral,
			fmg_beorgnmidinsured,
			fmg_beorgnmidlegal,
			fmg_beorgnmidshort,
			fmg_beorgnmidtaxpayer,
			fmg_billing_city,
			fmg_billing_cityid,
			fmg_billing_countryid,
			fmg_billing_county,
			fmg_billing_floornumber,
			fmg_billing_lockbox,
			fmg_billing_mailstop,
			fmg_billing_officesuite,
			fmg_billing_pobox,
			fmg_billing_postalcode,
			fmg_billing_stateorprovinceid,
			fmg_billing_street,
			fmg_billing_street1,
			fmg_billing_street2,
			fmg_billing_street3,
			fmg_billing_street4,
			fmg_brokerid,
			fmg_businessareaid,
			fmg_cityid,
			fmg_clientstatus,
			fmg_costcenterid,
			fmg_costcenterlookup,
			fmg_costcenternumber,
			fmg_countryid,
			fmg_countyid,
			fmg_currentopportunityid,
			fmg_distributionchannelcode,
			fmg_email1notes,
			fmg_email2notes,
			fmg_enddate,
			fmg_enddatecomment,
			fmg_fax_areacode,
			fmg_fax_basenumber,
			fmg_fax_countrycode,
			fmg_fax_extension,
			fmg_fax_primaryfaxnotes,
			fmg_fmcostcenterterritoryid,
			fmg_insuredname,
			fmg_isaccountnumberactive,
			fmg_isrootorg,
			fmg_issuborg,
			fmg_legalname,
			fmg_mailing_city,
			fmg_mailing_cityid,
			fmg_mailing_countryid,
			fmg_mailing_county,
			fmg_mailing_floornumber,
			fmg_mailing_lockbox,
			fmg_mailing_mailstop,
			fmg_mailing_officesuite,
			fmg_mailing_pobox,
			fmg_mailing_postalcode,
			fmg_mailing_stateorprovinceid,
			fmg_mailing_street,
			fmg_mailing_street1,
			fmg_mailing_street2,
			fmg_mailing_street3,
			fmg_mailing_street4,
			fmg_newcstmemberid,
			fmg_organizationadministratorid,
			fmg_organizationcategory,
			fmg_organizationroletypes,
			fmg_organizationtype,
			fmg_othernpcid,
			fmg_phone_areacode,
			fmg_phone_basenumber,
			fmg_phone_countrycode,
			fmg_phone_extension,
			fmg_phone_primaryphonenotes,
			fmg_previousgeneralname,
			fmg_prospectclientid,
			fmg_prospectclienttype,
			fmg_relationshiptypedescription,
			fmg_relationshiptypeid,			
			fmg_requiredcurrencytypeid,
			fmg_researchid,
			fmg_reservationid,
			fmg_reservedbyid,
			fmg_reservedforid,
			fmg_reservingcostcenterid,
			fmg_reservingsubmissionid,
			fmg_rootorgid,
			fmg_salesregionid,
			fmg_secondary_areacode,
			fmg_secondary_basenumber,
			fmg_secondary_city,
			fmg_secondary_cityid,
			fmg_secondary_countrycode,
			fmg_secondary_countryid,
			fmg_secondary_county,
			fmg_secondary_extension,
			fmg_secondary_floornumber,
			fmg_secondary_lockbox,
			fmg_secondary_mailstop,
			fmg_secondary_officesuite,
			fmg_secondary_pobox,
			fmg_secondary_postalcode,
			fmg_secondary_stateorprovinceid,
			fmg_secondary_street,
			fmg_secondary_street1,
			fmg_secondary_street2,
			fmg_secondary_street3,
			fmg_secondary_street4,
			fmg_shortname,
			fmg_specialoperationscode,
			fmg_stateorprovinceid,
			fmg_taxpayername,
			fmg_wrpid,
			name,
			ownerid,
			owneridtype,
			parentaccountid,
			statecode,
			statuscode,
			telephone1,
			transactioncurrencyid,
			websiteurl,
			-- #### ADD FIELDS - END
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'										= @HeaderId,
				'LogId'											= @LogId,
				-- #### ADD FIELDS - START
				'accountid'										= SRC_account.accountid,				
				'address1_city'									= SRC_account.address1_city,
				'address1_country'								= SRC_account.address1_country,
				'address1_county'								= SRC_account.address1_county,
				'address1_line1'								= SRC_account.address1_line1,
				'address1_line2'								= SRC_account.address1_line2,
				'address1_line3'								= SRC_account.address1_line3,
				'address1_postalcode'							= SRC_account.address1_postalcode,
				'address1_postofficebox'						= SRC_account.address1_postofficebox,
				'address1_stateorprovince'						= SRC_account.address1_stateorprovince,
				'description'									= SRC_account.description,
				'donotbulkemail'								= SRC_account.donotbulkemail,
				'donotbulkpostalmail'							= SRC_account.donotbulkpostalmail,
				'donotemail'									= SRC_account.donotemail,
				'donotfax'										= SRC_account.donotfax,
				'donotphone'									= SRC_account.donotphone,
				'donotpostalmail'								= SRC_account.donotpostalmail,
				'donotsendmm'									= SRC_account.donotsendmm,
				'emailaddress1'									= SRC_account.emailaddress1,
				'emailaddress2'									= SRC_account.emailaddress2,
				'emailaddress3'									= SRC_account.emailaddress3,
				'fax'											= SRC_account.fax,
				'fmg_abbreviatedname'							= SRC_account.fmg_abbreviatedname,
				'fmg_accountindicators'							= SRC_account.fmg_accountindicators,
				'fmg_activesubmissionid'						= NULL, -- TBD: handle this with account.update. SRC_account.fmg_activesubmissionid,		-- #### LOOKUP
				'fmg_address1_floornumber'						= SRC_account.fmg_address1_floornumber,
				'fmg_address1_lockbox'							= SRC_account.fmg_address1_lockbox,
				'fmg_address1_officesuite'						= SRC_account.fmg_address1_officesuite,
				'fmg_address1_street3'							= SRC_account.fmg_address1_street3,
				'fmg_address1_street4'							= SRC_account.fmg_address1_street4,
				'fmg_afmcostcenterterritoryid'					= SRC_account.fmg_afmcostcenterterritoryid,		-- #### LOOKUP
				'fmg_antimoneylaunderingregistrationnumber'		= SRC_account.fmg_antimoneylaunderingregistrationnumber,
				'fmg_beorgemailidhome'							= SRC_account.fmg_beorgemailidhome,
				'fmg_beorgemailidother'							= SRC_account.fmg_beorgemailidother,
				'fmg_beorgemailidprimary'						= SRC_account.fmg_beorgemailidprimary,
				'fmg_beorgemailidsecondary'						= SRC_account.fmg_beorgemailidsecondary,
				'fmg_beorgid'									= SRC_account.fmg_beorgid,
				'fmg_beorgnmidabbreviated'						= SRC_account.fmg_beorgnmidabbreviated,
				'fmg_beorgnmidformergeneral'					= SRC_account.fmg_beorgnmidformergeneral,
				'fmg_beorgnmidgeneral'							= SRC_account.fmg_beorgnmidgeneral,
				'fmg_beorgnmidinsured'							= SRC_account.fmg_beorgnmidinsured,
				'fmg_beorgnmidlegal'							= SRC_account.fmg_beorgnmidlegal,
				'fmg_beorgnmidshort'							= SRC_account.fmg_beorgnmidshort,
				'fmg_beorgnmidtaxpayer'							= SRC_account.fmg_beorgnmidtaxpayer,
				'fmg_billing_city'								= SRC_account.fmg_billing_city,
				'fmg_billing_cityid'							= SRC_account.fmg_billing_cityid,		-- #### LOOKUP
				'fmg_billing_countryid'							= SRC_account.fmg_billing_countryid,		-- #### LOOKUP
				'fmg_billing_county'							= SRC_account.fmg_billing_county,
				'fmg_billing_floornumber'						= SRC_account.fmg_billing_floornumber,
				'fmg_billing_lockbox'							= SRC_account.fmg_billing_lockbox,
				'fmg_billing_mailstop'							= SRC_account.fmg_billing_mailstop,
				'fmg_billing_officesuite'						= SRC_account.fmg_billing_officesuite,
				'fmg_billing_pobox'								= SRC_account.fmg_billing_pobox,
				'fmg_billing_postalcode'						= SRC_account.fmg_billing_postalcode,
				'fmg_billing_stateorprovinceid'					= SRC_account.fmg_billing_stateorprovinceid,		-- #### LOOKUP
				'fmg_billing_street'							= SRC_account.fmg_billing_street,
				'fmg_billing_street1'							= SRC_account.fmg_billing_street1,
				'fmg_billing_street2'							= SRC_account.fmg_billing_street2,
				'fmg_billing_street3'							= SRC_account.fmg_billing_street3,
				'fmg_billing_street4'							= SRC_account.fmg_billing_street4,
				'fmg_brokerid'									= NULL, -- TBD: handle this with account.update. SRC_account.fmg_brokerid,		-- #### LOOKUP
				'fmg_businessareaid'							= SRC_account.fmg_businessareaid,		-- #### LOOKUP
				'fmg_cityid'									= SRC_account.fmg_cityid,		-- #### LOOKUP
				'fmg_clientstatus'								= SRC_account.fmg_clientstatus,
				'fmg_costcenterid'								= SRC_account.fmg_costcenterid,		-- #### LOOKUP
				'fmg_costcenterlookup'							= SRC_account.fmg_costcenterlookup,
				'fmg_costcenternumber'							= SRC_account.fmg_costcenternumber,
				'fmg_countryid'									= SRC_account.fmg_countryid,		-- #### LOOKUP
				'fmg_countyid'									= SRC_account.fmg_countyid,		-- #### LOOKUP
				'fmg_currentopportunityid'						= NULL, -- TBD: handle this with account.update. SRC_account.fmg_currentopportunityid,		-- #### LOOKUP
				'fmg_distributionchannelcode'					= SRC_account.fmg_distributionchannelcode,
				'fmg_email1notes'								= SRC_account.fmg_email1notes,
				'fmg_email2notes'								= SRC_account.fmg_email2notes,
				'fmg_enddate'									= SRC_account.fmg_enddate,
				'fmg_enddatecomment'							= SRC_account.fmg_enddatecomment,
				'fmg_fax_areacode'								= SRC_account.fmg_fax_areacode,
				'fmg_fax_basenumber'							= SRC_account.fmg_fax_basenumber,
				'fmg_fax_countrycode'							= SRC_account.fmg_fax_countrycode,
				'fmg_fax_extension'								= SRC_account.fmg_fax_extension,
				'fmg_fax_primaryfaxnotes'						= SRC_account.fmg_fax_primaryfaxnotes,
				'fmg_fmcostcenterterritoryid'					= SRC_account.fmg_fmcostcenterterritoryid,		-- #### LOOKUP
				'fmg_insuredname'								= SRC_account.fmg_insuredname,
				'fmg_isaccountnumberactive'						= SRC_account.fmg_isaccountnumberactive,
				'fmg_isrootorg'									= SRC_account.fmg_isrootorg,
				'fmg_issuborg'									= SRC_account.fmg_issuborg,
				'fmg_legalname'									= SRC_account.fmg_legalname,
				'fmg_mailing_city'								= SRC_account.fmg_mailing_city,
				'fmg_mailing_cityid'							= SRC_account.fmg_mailing_cityid,		-- #### LOOKUP
				'fmg_mailing_countryid'							= SRC_account.fmg_mailing_countryid,		-- #### LOOKUP
				'fmg_mailing_county'							= SRC_account.fmg_mailing_county,
				'fmg_mailing_floornumber'						= SRC_account.fmg_mailing_floornumber,
				'fmg_mailing_lockbox'							= SRC_account.fmg_mailing_lockbox,
				'fmg_mailing_mailstop'							= SRC_account.fmg_mailing_mailstop,
				'fmg_mailing_officesuite'						= SRC_account.fmg_mailing_officesuite,
				'fmg_mailing_pobox'								= SRC_account.fmg_mailing_pobox,
				'fmg_mailing_postalcode'						= SRC_account.fmg_mailing_postalcode,
				'fmg_mailing_stateorprovinceid'					= SRC_account.fmg_mailing_stateorprovinceid,		-- #### LOOKUP
				'fmg_mailing_street'							= SRC_account.fmg_mailing_street,
				'fmg_mailing_street1'							= SRC_account.fmg_mailing_street1,
				'fmg_mailing_street2'							= SRC_account.fmg_mailing_street2,
				'fmg_mailing_street3'							= SRC_account.fmg_mailing_street3,
				'fmg_mailing_street4'							= SRC_account.fmg_mailing_street4,
				'fmg_newcstmemberid'							= NULL, -- TBD: handle this with account.update. SRC_account.fmg_newcstmemberid,		-- #### LOOKUP
				'fmg_organizationadministratorid'				= NULL, -- TBD: handle this with account.update. SRC_account.fmg_organizationadministratorid,		-- #### LOOKUP
				'fmg_organizationcategory'						= SRC_account.fmg_organizationcategory,
				'fmg_organizationroletypes'						= SRC_account.fmg_organizationroletypes,
				'fmg_organizationtype'							= SRC_account.fmg_organizationtype,
				'fmg_othernpcid'								= NULL, -- This entity is not being used anymore. SRC_account.fmg_othernpcid,		-- #### LOOKUP
				'fmg_phone_areacode'							= SRC_account.fmg_phone_areacode,
				'fmg_phone_basenumber'							= SRC_account.fmg_phone_basenumber,
				'fmg_phone_countrycode'							= SRC_account.fmg_phone_countrycode,
				'fmg_phone_extension'							= SRC_account.fmg_phone_extension,
				'fmg_phone_primaryphonenotes'					= SRC_account.fmg_phone_primaryphonenotes,
				'fmg_previousgeneralname'						= SRC_account.fmg_previousgeneralname,
				'fmg_prospectclientid'							= NULL, -- TBD: handle this with account.update. SRC_account.fmg_prospectclientid,		-- #### LOOKUP
				'fmg_prospectclienttype'						= SRC_account.fmg_prospectclienttype,
				'fmg_relationshiptypedescription'				= SRC_account.fmg_relationshiptypedescription,
				'fmg_relationshiptypeid'						= SRC_account.fmg_relationshiptypeid,		-- #### LOOKUP				
				'fmg_requiredcurrencytypeid'					= SRC_account.fmg_requiredcurrencytypeid,		-- #### LOOKUP
				'fmg_researchid'								= NULL, -- No need to set this. Research profile entity is post MVP. SRC_account.fmg_researchid,		-- #### LOOKUP
				'fmg_reservationid'								= NULL, -- TBD: handle this with account.update. SRC_account.fmg_reservationid,		-- #### LOOKUP
				'fmg_reservedbyid'								= NULL, -- TBD: handle this with account.update. SRC_account.fmg_reservedbyid,		-- #### LOOKUP
				'fmg_reservedforid'								= NULL, -- TBD: handle this with account.update. SRC_account.fmg_reservedforid,		-- #### LOOKUP
				'fmg_reservingcostcenterid'						= SRC_account.fmg_reservingcostcenterid,		-- #### LOOKUP
				'fmg_reservingsubmissionid'						= NULL, -- TBD: handle this with account.update. SRC_account.fmg_reservingsubmissionid,		-- #### LOOKUP
				'fmg_rootorgid'									= SRC_account.fmg_rootorgid,		-- #### LOOKUP
				'fmg_salesregionid'								= SRC_account.fmg_salesregionid,		-- #### LOOKUP
				'fmg_secondary_areacode'						= SRC_account.fmg_secondary_areacode,
				'fmg_secondary_basenumber'						= SRC_account.fmg_secondary_basenumber,
				'fmg_secondary_city'							= SRC_account.fmg_secondary_city,
				'fmg_secondary_cityid'							= SRC_account.fmg_secondary_cityid,		-- #### LOOKUP
				'fmg_secondary_countrycode'						= SRC_account.fmg_secondary_countrycode,
				'fmg_secondary_countryid'						= SRC_account.fmg_secondary_countryid,		-- #### LOOKUP
				'fmg_secondary_county'							= SRC_account.fmg_secondary_county,
				'fmg_secondary_extension'						= SRC_account.fmg_secondary_extension,
				'fmg_secondary_floornumber'						= SRC_account.fmg_secondary_floornumber,
				'fmg_secondary_lockbox'							= SRC_account.fmg_secondary_lockbox,
				'fmg_secondary_mailstop'						= SRC_account.fmg_secondary_mailstop,
				'fmg_secondary_officesuite'						= SRC_account.fmg_secondary_officesuite,
				'fmg_secondary_pobox'							= SRC_account.fmg_secondary_pobox,
				'fmg_secondary_postalcode'						= SRC_account.fmg_secondary_postalcode,
				'fmg_secondary_stateorprovinceid'				= SRC_account.fmg_secondary_stateorprovinceid,
				'fmg_secondary_street'							= SRC_account.fmg_secondary_street,
				'fmg_secondary_street1'							= SRC_account.fmg_secondary_street1,
				'fmg_secondary_street2'							= SRC_account.fmg_secondary_street2,
				'fmg_secondary_street3'							= SRC_account.fmg_secondary_street3,
				'fmg_secondary_street4'							= SRC_account.fmg_secondary_street4,
				'fmg_shortname'									= SRC_account.fmg_shortname,
				'fmg_specialoperationscode'						= SRC_account.fmg_specialoperationscode,
				'fmg_stateorprovinceid'							= SRC_account.fmg_stateorprovinceid,
				'fmg_taxpayername'								= SRC_account.fmg_taxpayername,
				'fmg_wrpid'										= SRC_account.fmg_wrpid,
				'name'											= SRC_account.name,
				'ownerid'										= ISNULL(SRC_account.OwnerId, @OwnerId),
				'owneridtype'									= ISNULL(SRC_account.OwnerIdType, @OwnerIdType),
				'parentaccountid'								= NULL, -- TBD: handle this with account.update. SRC_account.parentaccountid,
				'statecode'										= SRC_account.statecode,
				'statuscode'									= SRC_account.statuscode,
				'telephone1'									= SRC_account.telephone1,
				'transactioncurrencyid'							= ISNULL(SRC_account.transactioncurrencyid, @TransactionCurrencyId),
				'websiteurl'									= SRC_account.websiteurl,
				-- #### ADD FIELDS - END
				'RunDate'										= @RunDate,
				'RowAction'										= CASE 
																	WHEN SRC_account.accountnumber IS NOT NULL THEN 'ERROR'
																	ELSE NULL
																END,							-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'											= CASE 
																	WHEN SRC_account.accountnumber IS NOT NULL THEN 'AccountNumber Cannot Be Null'
																	ELSE NULL
																END,							-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'										= SRC_account.accountid,		-- #### SPECIFY SOURCE ID
				'SourceName'									= 'SRC_account'					-- #### SPECIFY SOURCE TABLES(S) NAME
		FROM dbo.SRC_dbo_SRC_account AS SRC_account WITH (NOLOCK)

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_Account AS Tgt
		USING (
					SELECT	accountid
					FROM dbo.CRM_Account WITH (NOLOCK)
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
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'accountid'										= accountid,					
					'address1_city'									= ISNULL(address1_city, ''),
					'address1_country'								= ISNULL(address1_country, ''),
					'address1_county'								= ISNULL(address1_county, ''),
					'address1_line1'								= ISNULL(address1_line1, ''),
					'address1_line2'								= ISNULL(address1_line2, ''),
					'address1_line3'								= ISNULL(address1_line3, ''),
					'address1_postalcode'							= ISNULL(address1_postalcode, ''),
					'address1_postofficebox'						= ISNULL(address1_postofficebox, ''),
					'address1_stateorprovince'						= ISNULL(address1_stateorprovince, ''),
					'description'									= ISNULL(description, ''),
					'donotbulkemail'								= donotbulkemail,
					'donotbulkpostalmail'							= donotbulkpostalmail,
					'donotemail'									= donotemail,
					'donotfax'										= donotfax,
					'donotphone'									= donotphone,
					'donotpostalmail'								= donotpostalmail,
					'donotsendmm'									= donotsendmm,
					'emailaddress1'									= ISNULL(emailaddress1, ''),
					'emailaddress2'									= ISNULL(emailaddress2, ''),
					'emailaddress3'									= ISNULL(emailaddress3, ''),
					'fax'											= ISNULL(fax, ''),
					'fmg_abbreviatedname'							= ISNULL(fmg_abbreviatedname, ''),
					'fmg_accountindicators'							= fmg_accountindicators,
					'fmg_activesubmissionid'						= fmg_activesubmissionid,
					'fmg_address1_floornumber'						= ISNULL(fmg_address1_floornumber, ''),
					'fmg_address1_lockbox'							= fmg_address1_lockbox,
					'fmg_address1_officesuite'						= ISNULL(fmg_address1_officesuite, ''),
					'fmg_address1_street3'							= ISNULL(fmg_address1_street3, ''),
					'fmg_address1_street4'							= ISNULL(fmg_address1_street4, ''),
					'fmg_afmcostcenterterritoryid'					= fmg_afmcostcenterterritoryid,
					'fmg_antimoneylaunderingregistrationnumber'		= ISNULL(fmg_antimoneylaunderingregistrationnumber, ''),
					'fmg_beorgemailidhome'							= fmg_beorgemailidhome,
					'fmg_beorgemailidother'							= fmg_beorgemailidother,
					'fmg_beorgemailidprimary'						= fmg_beorgemailidprimary,
					'fmg_beorgemailidsecondary'						= fmg_beorgemailidsecondary,
					'fmg_beorgid'									= fmg_beorgid,
					'fmg_beorgnmidabbreviated'						= fmg_beorgnmidabbreviated,
					'fmg_beorgnmidformergeneral'					= fmg_beorgnmidformergeneral,
					'fmg_beorgnmidgeneral'							= fmg_beorgnmidgeneral,
					'fmg_beorgnmidinsured'							= fmg_beorgnmidinsured,
					'fmg_beorgnmidlegal'							= fmg_beorgnmidlegal,
					'fmg_beorgnmidshort'							= fmg_beorgnmidshort,
					'fmg_beorgnmidtaxpayer'							= fmg_beorgnmidtaxpayer,
					'fmg_billing_city'								= ISNULL(fmg_billing_city, ''),
					'fmg_billing_cityid'							= fmg_billing_cityid,
					'fmg_billing_countryid'							= fmg_billing_countryid,
					'fmg_billing_county'							= ISNULL(fmg_billing_county, ''),
					'fmg_billing_floornumber'						= ISNULL(fmg_billing_floornumber, ''),
					'fmg_billing_lockbox'							= fmg_billing_lockbox,
					'fmg_billing_mailstop'							= ISNULL(fmg_billing_mailstop, ''),
					'fmg_billing_officesuite'						= ISNULL(fmg_billing_officesuite, ''),
					'fmg_billing_pobox'								= ISNULL(fmg_billing_pobox, ''),
					'fmg_billing_postalcode'						= ISNULL(fmg_billing_postalcode, ''),
					'fmg_billing_stateorprovinceid'					= fmg_billing_stateorprovinceid,
					'fmg_billing_street'							= ISNULL(fmg_billing_street, ''),
					'fmg_billing_street1'							= ISNULL(fmg_billing_street1, ''),
					'fmg_billing_street2'							= ISNULL(fmg_billing_street2, ''),
					'fmg_billing_street3'							= ISNULL(fmg_billing_street3, ''),
					'fmg_billing_street4'							= ISNULL(fmg_billing_street4, ''),
					'fmg_brokerid'									= fmg_brokerid,
					'fmg_businessareaid'							= fmg_businessareaid,
					'fmg_cityid'									= fmg_cityid,
					'fmg_clientstatus'								= fmg_clientstatus,
					'fmg_costcenterid'								= fmg_costcenterid,
					'fmg_costcenterlookup'							= ISNULL(fmg_costcenterlookup, ''),
					'fmg_costcenternumber'							= ISNULL(fmg_costcenternumber, ''),
					'fmg_countryid'									= fmg_countryid,
					'fmg_countyid'									= fmg_countyid,
					'fmg_currentopportunityid'						= fmg_currentopportunityid,
					'fmg_distributionchannelcode'					= fmg_distributionchannelcode,
					'fmg_email1notes'								= ISNULL(fmg_email1notes, ''),
					'fmg_email2notes'								= ISNULL(fmg_email2notes, ''),
					'fmg_enddate'									= fmg_enddate,
					'fmg_enddatecomment'							= ISNULL(fmg_enddatecomment, ''),
					'fmg_fax_areacode'								= ISNULL(fmg_fax_areacode, ''),
					'fmg_fax_basenumber'							= ISNULL(fmg_fax_basenumber, ''),
					'fmg_fax_countrycode'							= ISNULL(fmg_fax_countrycode, ''),
					'fmg_fax_extension'								= ISNULL(fmg_fax_extension, ''),
					'fmg_fax_primaryfaxnotes'						= ISNULL(fmg_fax_primaryfaxnotes, ''),
					'fmg_fmcostcenterterritoryid'					= fmg_fmcostcenterterritoryid,
					'fmg_insuredname'								= ISNULL(fmg_insuredname, ''),
					'fmg_isaccountnumberactive'						= fmg_isaccountnumberactive,
					'fmg_isrootorg'									= fmg_isrootorg,
					'fmg_issuborg'									= fmg_issuborg,
					'fmg_legalname'									= ISNULL(fmg_legalname, ''),
					'fmg_mailing_city'								= ISNULL(fmg_mailing_city, ''),
					'fmg_mailing_cityid'							= fmg_mailing_cityid,
					'fmg_mailing_countryid'							= fmg_mailing_countryid,
					'fmg_mailing_county'							= ISNULL(fmg_mailing_county, ''),
					'fmg_mailing_floornumber'						= ISNULL(fmg_mailing_floornumber, ''),
					'fmg_mailing_lockbox'							= fmg_mailing_lockbox,
					'fmg_mailing_mailstop'							= ISNULL(fmg_mailing_mailstop, ''),
					'fmg_mailing_officesuite'						= ISNULL(fmg_mailing_officesuite, ''),
					'fmg_mailing_pobox'								= ISNULL(fmg_mailing_pobox, ''),
					'fmg_mailing_postalcode'						= ISNULL(fmg_mailing_postalcode, ''),
					'fmg_mailing_stateorprovinceid'					= fmg_mailing_stateorprovinceid,
					'fmg_mailing_street'							= ISNULL(fmg_mailing_street, ''),
					'fmg_mailing_street1'							= ISNULL(fmg_mailing_street1, ''),
					'fmg_mailing_street2'							= ISNULL(fmg_mailing_street2, ''),
					'fmg_mailing_street3'							= ISNULL(fmg_mailing_street3, ''),
					'fmg_mailing_street4'							= ISNULL(fmg_mailing_street4, ''),
					'fmg_newcstmemberid'							= fmg_newcstmemberid,
					'fmg_organizationadministratorid'				= fmg_organizationadministratorid,
					'fmg_organizationcategory'						= fmg_organizationcategory,
					'fmg_organizationroletypes'						= fmg_organizationroletypes,
					'fmg_organizationtype'							= fmg_organizationtype,
					'fmg_othernpcid'								= fmg_othernpcid,
					'fmg_phone_areacode'							= ISNULL(fmg_phone_areacode, ''),
					'fmg_phone_basenumber'							= ISNULL(fmg_phone_basenumber, ''),
					'fmg_phone_countrycode'							= ISNULL(fmg_phone_countrycode, ''),
					'fmg_phone_extension'							= ISNULL(fmg_phone_extension, ''),
					'fmg_phone_primaryphonenotes'					= ISNULL(fmg_phone_primaryphonenotes, ''),
					'fmg_previousgeneralname'						= ISNULL(fmg_previousgeneralname, ''),
					'fmg_prospectclientid'							= fmg_prospectclientid,
					'fmg_prospectclienttype'						= fmg_prospectclienttype,
					'fmg_relationshiptypedescription'				= ISNULL(fmg_relationshiptypedescription, ''),
					'fmg_relationshiptypeid'						= fmg_relationshiptypeid,
					--'fmg_releaserequestpending'						= fmg_releaserequestpending,
					'fmg_requiredcurrencytypeid'					= fmg_requiredcurrencytypeid,
					'fmg_researchid'								= fmg_researchid,
					'fmg_reservationid'								= fmg_reservationid,
					'fmg_reservedbyid'								= fmg_reservedbyid,
					'fmg_reservedforid'								= fmg_reservedforid,
					'fmg_reservingcostcenterid'						= fmg_reservingcostcenterid,
					'fmg_reservingsubmissionid'						= fmg_reservingsubmissionid,
					'fmg_rootorgid'									= fmg_rootorgid,
					'fmg_salesregionid'								= fmg_salesregionid,
					'fmg_secondary_areacode'						= ISNULL(fmg_secondary_areacode, ''),
					'fmg_secondary_basenumber'						= ISNULL(fmg_secondary_basenumber, ''),
					'fmg_secondary_city'							= ISNULL(fmg_secondary_city, ''),
					'fmg_secondary_cityid'							= fmg_secondary_cityid,
					'fmg_secondary_countrycode'						= ISNULL(fmg_secondary_countrycode, ''),
					'fmg_secondary_countryid'						= fmg_secondary_countryid,
					'fmg_secondary_county'							= ISNULL(fmg_secondary_county, ''),
					'fmg_secondary_extension'						= ISNULL(fmg_secondary_extension, ''),
					'fmg_secondary_floornumber'						= ISNULL(fmg_secondary_floornumber, ''),
					'fmg_secondary_lockbox'							= fmg_secondary_lockbox,
					'fmg_secondary_mailstop'						= ISNULL(fmg_secondary_mailstop, ''),
					'fmg_secondary_officesuite'						= ISNULL(fmg_secondary_officesuite, ''),
					'fmg_secondary_pobox'							= ISNULL(fmg_secondary_pobox, ''),
					'fmg_secondary_postalcode'						= ISNULL(fmg_secondary_postalcode, ''),
					'fmg_secondary_stateorprovinceid'				= fmg_secondary_stateorprovinceid,
					'fmg_secondary_street'							= ISNULL(fmg_secondary_street, ''),
					'fmg_secondary_street1'							= ISNULL(fmg_secondary_street1, ''),
					'fmg_secondary_street2'							= ISNULL(fmg_secondary_street2, ''),
					'fmg_secondary_street3'							= ISNULL(fmg_secondary_street3, ''),
					'fmg_secondary_street4'							= ISNULL(fmg_secondary_street4, ''),
					'fmg_shortname'									= ISNULL(fmg_shortname, ''),
					'fmg_specialoperationscode'						= fmg_specialoperationscode,
					'fmg_stateorprovinceid'							= fmg_stateorprovinceid,
					'fmg_taxpayername'								= ISNULL(fmg_taxpayername, ''),
					'fmg_wrpid'										= fmg_wrpid,
					'name'											= ISNULL(name, ''),
					'ownerid'										= ownerid,
					'owneridtype'									= owneridtype,
					'parentaccountid'								= parentaccountid,
					'statecode'										= statecode,
					'statuscode'									= statuscode,
					'telephone1'									= ISNULL(telephone1, ''),
					'transactioncurrencyid'							= transactioncurrencyid,
					'websiteurl'									= ISNULL(websiteurl, '')
			FROM dbo.STG_Account WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'accountid'										= accountid,					
					'address1_city'									= ISNULL(address1_city, ''),
					'address1_country'								= ISNULL(address1_country, ''),
					'address1_county'								= ISNULL(address1_county, ''),
					'address1_line1'								= ISNULL(address1_line1, ''),
					'address1_line2'								= ISNULL(address1_line2, ''),
					'address1_line3'								= ISNULL(address1_line3, ''),
					'address1_postalcode'							= ISNULL(address1_postalcode, ''),
					'address1_postofficebox'						= ISNULL(address1_postofficebox, ''),
					'address1_stateorprovince'						= ISNULL(address1_stateorprovince, ''),
					'description'									= ISNULL(description, ''),
					'donotbulkemail'								= donotbulkemail,
					'donotbulkpostalmail'							= donotbulkpostalmail,
					'donotemail'									= donotemail,
					'donotfax'										= donotfax,
					'donotphone'									= donotphone,
					'donotpostalmail'								= donotpostalmail,
					'donotsendmm'									= donotsendmm,
					'emailaddress1'									= ISNULL(emailaddress1, ''),
					'emailaddress2'									= ISNULL(emailaddress2, ''),
					'emailaddress3'									= ISNULL(emailaddress3, ''),
					'fax'											= ISNULL(fax, ''),
					'fmg_abbreviatedname'							= ISNULL(fmg_abbreviatedname, ''),
					'fmg_accountindicators'							= fmg_accountindicators,
					'fmg_activesubmissionid'						= fmg_activesubmissionid,
					'fmg_address1_floornumber'						= ISNULL(fmg_address1_floornumber, ''),
					'fmg_address1_lockbox'							= fmg_address1_lockbox,
					'fmg_address1_officesuite'						= ISNULL(fmg_address1_officesuite, ''),
					'fmg_address1_street3'							= ISNULL(fmg_address1_street3, ''),
					'fmg_address1_street4'							= ISNULL(fmg_address1_street4, ''),
					'fmg_afmcostcenterterritoryid'					= fmg_afmcostcenterterritoryid,
					'fmg_antimoneylaunderingregistrationnumber'		= ISNULL(fmg_antimoneylaunderingregistrationnumber, ''),
					'fmg_beorgemailidhome'							= fmg_beorgemailidhome,
					'fmg_beorgemailidother'							= fmg_beorgemailidother,
					'fmg_beorgemailidprimary'						= fmg_beorgemailidprimary,
					'fmg_beorgemailidsecondary'						= fmg_beorgemailidsecondary,
					'fmg_beorgid'									= fmg_beorgid,
					'fmg_beorgnmidabbreviated'						= fmg_beorgnmidabbreviated,
					'fmg_beorgnmidformergeneral'					= fmg_beorgnmidformergeneral,
					'fmg_beorgnmidgeneral'							= fmg_beorgnmidgeneral,
					'fmg_beorgnmidinsured'							= fmg_beorgnmidinsured,
					'fmg_beorgnmidlegal'							= fmg_beorgnmidlegal,
					'fmg_beorgnmidshort'							= fmg_beorgnmidshort,
					'fmg_beorgnmidtaxpayer'							= fmg_beorgnmidtaxpayer,
					'fmg_billing_city'								= ISNULL(fmg_billing_city, ''),
					'fmg_billing_cityid'							= fmg_billing_cityid,
					'fmg_billing_countryid'							= fmg_billing_countryid,
					'fmg_billing_county'							= ISNULL(fmg_billing_county, ''),
					'fmg_billing_floornumber'						= ISNULL(fmg_billing_floornumber, ''),
					'fmg_billing_lockbox'							= fmg_billing_lockbox,
					'fmg_billing_mailstop'							= ISNULL(fmg_billing_mailstop, ''),
					'fmg_billing_officesuite'						= ISNULL(fmg_billing_officesuite, ''),
					'fmg_billing_pobox'								= ISNULL(fmg_billing_pobox, ''),
					'fmg_billing_postalcode'						= ISNULL(fmg_billing_postalcode, ''),
					'fmg_billing_stateorprovinceid'					= fmg_billing_stateorprovinceid,
					'fmg_billing_street'							= ISNULL(fmg_billing_street, ''),
					'fmg_billing_street1'							= ISNULL(fmg_billing_street1, ''),
					'fmg_billing_street2'							= ISNULL(fmg_billing_street2, ''),
					'fmg_billing_street3'							= ISNULL(fmg_billing_street3, ''),
					'fmg_billing_street4'							= ISNULL(fmg_billing_street4, ''),
					'fmg_brokerid'									= fmg_brokerid,
					'fmg_businessareaid'							= fmg_businessareaid,
					'fmg_cityid'									= fmg_cityid,
					'fmg_clientstatus'								= fmg_clientstatus,
					'fmg_costcenterid'								= fmg_costcenterid,
					'fmg_costcenterlookup'							= ISNULL(fmg_costcenterlookup, ''),
					'fmg_costcenternumber'							= ISNULL(fmg_costcenternumber, ''),
					'fmg_countryid'									= fmg_countryid,
					'fmg_countyid'									= fmg_countyid,
					'fmg_currentopportunityid'						= fmg_currentopportunityid,
					'fmg_distributionchannelcode'					= fmg_distributionchannelcode,
					'fmg_email1notes'								= ISNULL(fmg_email1notes, ''),
					'fmg_email2notes'								= ISNULL(fmg_email2notes, ''),
					'fmg_enddate'									= fmg_enddate,
					'fmg_enddatecomment'							= ISNULL(fmg_enddatecomment, ''),
					'fmg_fax_areacode'								= ISNULL(fmg_fax_areacode, ''),
					'fmg_fax_basenumber'							= ISNULL(fmg_fax_basenumber, ''),
					'fmg_fax_countrycode'							= ISNULL(fmg_fax_countrycode, ''),
					'fmg_fax_extension'								= ISNULL(fmg_fax_extension, ''),
					'fmg_fax_primaryfaxnotes'						= ISNULL(fmg_fax_primaryfaxnotes, ''),
					'fmg_fmcostcenterterritoryid'					= fmg_fmcostcenterterritoryid,
					'fmg_insuredname'								= ISNULL(fmg_insuredname, ''),
					'fmg_isaccountnumberactive'						= fmg_isaccountnumberactive,
					'fmg_isrootorg'									= fmg_isrootorg,
					'fmg_issuborg'									= fmg_issuborg,
					'fmg_legalname'									= ISNULL(fmg_legalname, ''),
					'fmg_mailing_city'								= ISNULL(fmg_mailing_city, ''),
					'fmg_mailing_cityid'							= fmg_mailing_cityid,
					'fmg_mailing_countryid'							= fmg_mailing_countryid,
					'fmg_mailing_county'							= ISNULL(fmg_mailing_county, ''),
					'fmg_mailing_floornumber'						= ISNULL(fmg_mailing_floornumber, ''),
					'fmg_mailing_lockbox'							= fmg_mailing_lockbox,
					'fmg_mailing_mailstop'							= ISNULL(fmg_mailing_mailstop, ''),
					'fmg_mailing_officesuite'						= ISNULL(fmg_mailing_officesuite, ''),
					'fmg_mailing_pobox'								= ISNULL(fmg_mailing_pobox, ''),
					'fmg_mailing_postalcode'						= ISNULL(fmg_mailing_postalcode, ''),
					'fmg_mailing_stateorprovinceid'					= fmg_mailing_stateorprovinceid,
					'fmg_mailing_street'							= ISNULL(fmg_mailing_street, ''),
					'fmg_mailing_street1'							= ISNULL(fmg_mailing_street1, ''),
					'fmg_mailing_street2'							= ISNULL(fmg_mailing_street2, ''),
					'fmg_mailing_street3'							= ISNULL(fmg_mailing_street3, ''),
					'fmg_mailing_street4'							= ISNULL(fmg_mailing_street4, ''),
					'fmg_newcstmemberid'							= fmg_newcstmemberid,
					'fmg_organizationadministratorid'				= fmg_organizationadministratorid,
					'fmg_organizationcategory'						= fmg_organizationcategory,
					'fmg_organizationroletypes'						= fmg_organizationroletypes,
					'fmg_organizationtype'							= fmg_organizationtype,
					'fmg_othernpcid'								= fmg_othernpcid,
					'fmg_phone_areacode'							= ISNULL(fmg_phone_areacode, ''),
					'fmg_phone_basenumber'							= ISNULL(fmg_phone_basenumber, ''),
					'fmg_phone_countrycode'							= ISNULL(fmg_phone_countrycode, ''),
					'fmg_phone_extension'							= ISNULL(fmg_phone_extension, ''),
					'fmg_phone_primaryphonenotes'					= ISNULL(fmg_phone_primaryphonenotes, ''),
					'fmg_previousgeneralname'						= ISNULL(fmg_previousgeneralname, ''),
					'fmg_prospectclientid'							= fmg_prospectclientid,
					'fmg_prospectclienttype'						= fmg_prospectclienttype,
					'fmg_relationshiptypedescription'				= ISNULL(fmg_relationshiptypedescription, ''),
					'fmg_relationshiptypeid'						= fmg_relationshiptypeid,
					--'fmg_releaserequestpending'						= fmg_releaserequestpending,
					'fmg_requiredcurrencytypeid'					= fmg_requiredcurrencytypeid,
					'fmg_researchid'								= fmg_researchid,
					'fmg_reservationid'								= fmg_reservationid,
					'fmg_reservedbyid'								= fmg_reservedbyid,
					'fmg_reservedforid'								= fmg_reservedforid,
					'fmg_reservingcostcenterid'						= fmg_reservingcostcenterid,
					'fmg_reservingsubmissionid'						= fmg_reservingsubmissionid,
					'fmg_rootorgid'									= fmg_rootorgid,
					'fmg_salesregionid'								= fmg_salesregionid,
					'fmg_secondary_areacode'						= ISNULL(fmg_secondary_areacode, ''),
					'fmg_secondary_basenumber'						= ISNULL(fmg_secondary_basenumber, ''),
					'fmg_secondary_city'							= ISNULL(fmg_secondary_city, ''),
					'fmg_secondary_cityid'							= fmg_secondary_cityid,
					'fmg_secondary_countrycode'						= ISNULL(fmg_secondary_countrycode, ''),
					'fmg_secondary_countryid'						= fmg_secondary_countryid,
					'fmg_secondary_county'							= ISNULL(fmg_secondary_county, ''),
					'fmg_secondary_extension'						= ISNULL(fmg_secondary_extension, ''),
					'fmg_secondary_floornumber'						= ISNULL(fmg_secondary_floornumber, ''),
					'fmg_secondary_lockbox'							= fmg_secondary_lockbox,
					'fmg_secondary_mailstop'						= ISNULL(fmg_secondary_mailstop, ''),
					'fmg_secondary_officesuite'						= ISNULL(fmg_secondary_officesuite, ''),
					'fmg_secondary_pobox'							= ISNULL(fmg_secondary_pobox, ''),
					'fmg_secondary_postalcode'						= ISNULL(fmg_secondary_postalcode, ''),
					'fmg_secondary_stateorprovinceid'				= fmg_secondary_stateorprovinceid,
					'fmg_secondary_street'							= ISNULL(fmg_secondary_street, ''),
					'fmg_secondary_street1'							= ISNULL(fmg_secondary_street1, ''),
					'fmg_secondary_street2'							= ISNULL(fmg_secondary_street2, ''),
					'fmg_secondary_street3'							= ISNULL(fmg_secondary_street3, ''),
					'fmg_secondary_street4'							= ISNULL(fmg_secondary_street4, ''),
					'fmg_shortname'									= ISNULL(fmg_shortname, ''),
					'fmg_specialoperationscode'						= fmg_specialoperationscode,
					'fmg_stateorprovinceid'							= fmg_stateorprovinceid,
					'fmg_taxpayername'								= ISNULL(fmg_taxpayername, ''),
					'fmg_wrpid'										= fmg_wrpid,
					'name'											= ISNULL(name, ''),
					'ownerid'										= ownerid,
					'owneridtype'									= owneridtype,
					'parentaccountid'								= parentaccountid,
					'statecode'										= statecode,
					'statuscode'									= statuscode,
					'telephone1'									= ISNULL(telephone1, ''),
					'transactioncurrencyid'							= transactioncurrencyid,
					'websiteurl'									= ISNULL(websiteurl, '')
			FROM dbo.CRM_Account WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_Account AS STG
			INNER JOIN CTE AS SKP
				ON STG.accountid = SKP.accountid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_Account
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
GO