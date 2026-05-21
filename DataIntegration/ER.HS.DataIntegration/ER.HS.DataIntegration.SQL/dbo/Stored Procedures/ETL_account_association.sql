
CREATE PROCEDURE [dbo].[ETL_account_association]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_account_association
**
** Description:
**
** Example:	EXEC dbo.ETL_account_association '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-04-14		HS.Elabashosky		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_account_association',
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
				@er_AccountTypeChoice	INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'account' AND AttributeName = 'er_AccountTypeChoice' and value='Association'),
				@statecode	INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'account' AND AttributeName = 'statecode' and value='Active' and LangId=1033),
				@statuscode	INT					= (select top 1 AttributeValue from dbo.CRM_StringMap  where ObjectTypeCode = 'account' AND AttributeName = 'statuscode' and value='Active' and LangId=1033),
				@FiveYearsAgoStratingJanOne DATE =CAST(CAST(YEAR(GETDATE()) - 5 AS VARCHAR(4)) + '-01-01' AS DATE);
			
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

		INSERT INTO dbo.STG_account_association
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			accountid,
			er_AccountTypeChoice,
			er_AssociationCometId,
			er_comet_associationAcronym,
			er_COMETAssociationName,
			name,
			StateCode,
			StatusCode,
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
				'accountid'								= coalesce(account.accountid,cometAssociation.accountid),
				'er_accounttypechoice'					= @er_AccountTypeChoice,		 --#### THIS WILL BE ALWAYS BE ASSOCIATION (10)
				'er_AssociationCometId'					= ascnpro.association,
				'er_comet_associationAcronym'			= TRIM(ascnpro.ascndesc),
				'er_COMETAssociationName'				= TRIM(ascnpro.a_name),
				'name'									= TRIM(ascnpro.a_name),
				'StateCode'								= @statecode,
				'StatusCode'							= @statuscode,
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= '####',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'ascnpro'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM informix.ascnpro AS ascnpro WITH (NOLOCK)
		inner join (
			select distinct case_coverage.cc_assoc
			from informix.case_coverage case_coverage
			where 
				(case_coverage.cc_cancel_date is null or case_coverage.cc_cancel_date > @FiveYearsAgoStratingJanOne)
						AND COALESCE(case_coverage.added_on, case_coverage.cc_incep_date) is not null  -- these are basically empty records 
		) i on ascnpro.association = i.cc_assoc
		LEFT JOIN dbo.CRM_account AS account WITH (NOLOCK)
			ON ISNULL(account.er_associationcometid,'') = ISNULL(ascnpro.association,'') 
		LEFT JOIN dbo.CRM_account AS cometAssociation WITH (NOLOCK)
			ON TRIM(LOWER(ascnpro.a_name)) = TRIM(LOWER(cometAssociation.name)) 
			AND cometAssociation.er_accounttypechoice = @er_AccountTypeChoice
			AND ISNULL(cometAssociation.er_associationcometid ,'')  = '' 

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_account_association AS Tgt
		USING (
					SELECT	accountid
					FROM dbo.CRM_account WITH (NOLOCK)
				) AS Src
			ON Tgt.accountid = Src.accountid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, accountid, RunDate, RowAction, SourceName, SourceId)
			--	VALUES (@HeaderId, @LogId, Src.accountid, @RunDate, 'DELETE', 'D365', Src.accountid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'accountid'					= accountid,
					'er_accounttypechoice'		= er_accounttypechoice,
					'er_AssociationCometId'		= ISNULL(er_AssociationCometId, ''),
					'er_comet_associationAcronym'		= ISNULL(er_comet_associationAcronym, ''),
					'er_COMETAssociationName'			= ISNULL(er_COMETAssociationName, ''),
					--'name'						= ISNULL(name, ''), - SKIP Name change - as per #190405 need to skip name change. Also removed from UPDATE step in SSIS package
					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.STG_account_association WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'accountid'					= accountid,
					'er_AccountTypeChoice'		= er_AccountTypeChoice,
					'er_AssociationCometId'		= ISNULL(er_AssociationCometId, ''),
					'er_comet_associationAcronym'		= ISNULL(er_comet_associationAcronym, ''),
					'er_COMETAssociationName'			= ISNULL(er_COMETAssociationName, ''),
					--'name'						= ISNULL(name, ''), - SKIP Name change - as per #190405 need to skip name change. Also removed from UPDATE step in SSIS package
					'StateCode'					= StateCode,
					'StatusCode'				= StatusCode
			FROM dbo.CRM_account WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_account_association AS STG
			INNER JOIN CTE AS SKP
				ON STG.accountid = SKP.accountid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_account_association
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