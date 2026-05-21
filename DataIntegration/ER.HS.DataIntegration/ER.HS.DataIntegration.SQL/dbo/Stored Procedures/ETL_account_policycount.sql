 
CREATE PROCEDURE [dbo].[ETL_account_policycount]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_account_policycount
**
** Description: Used to update count er_activepolicies, er_ExpiredPolicie from policies
**
** Example:	EXEC dbo.ETL_account_policycount '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-11-24		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_account_policycount',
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
				@TransactionCurrencyId	UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId')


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
		;WITH CTE_account AS
		(
			SELECT  accountid,
			(
			SELECT COUNT(1) FROM dbo.CRM_hsl_policy p
			WHERE p.hsl_groupid= acc.accountid  
			) AS CNT,

			(
			SELECT COUNT(1) FROM dbo.CRM_hsl_policy p
			WHERE p.hsl_groupid= acc.accountid  
				AND p.statuscode=1 
				AND er_originationdate <= CONVERT(datetime, CONVERT(date, GETDATE()))  
			) AS er_activepolicies,
			(
			SELECT COUNT(1) FROM dbo.CRM_hsl_policy p
			WHERE p.hsl_groupid= acc.accountid  
				AND p.statuscode<>1 
			) AS er_ExpiredPolicies 

			FROM dbo.CRM_account acc with(nolock)
			WHERE acc.er_accounttypechoice in (4,5,6) --Medicare/Individual/Group
		)
		INSERT INTO dbo.STG_account_policycount
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			accountid,
			er_activepolicies,
			er_ExpiredPolicies,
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
				'accountid'								= srcaccount.accountid,
				'er_activepolicies'						= srcaccount.er_activepolicies,	 --#### #213814: ACTIVE POLICIES USE THE STATUSCODE = ACTIVE AND ER_ORIGINATIONDATE <= TODAY
				'er_ExpiredPolicies'					= srcaccount.er_ExpiredPolicies, --#### #213814: EXPIRED POLICIES USE THE STATUSCODE <> ACTIVE 
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'accountid',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'account'		-- #### SPECIFY SOURCE TABLES(S) NAME
		FROM CTE_account AS srcaccount WITH (NOLOCK)
		--where srcaccount.accountid='81F685C7-1DE5-EF11-8EEA-000D3A3134B2'

 


		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_account_policycount AS Tgt
		USING (
					SELECT	accountid
					FROM dbo.CRM_account WITH (NOLOCK)
				) AS Src
			ON Tgt.accountid = Src.accountid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE';

		--WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
		--	THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, accountid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.accountid, @RunDate, 'DELETE', 'D365', Src.accountid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'accountid'							= accountid,
					'er_activepolicies'					= er_activepolicies,
					'er_ExpiredPolicies'				= er_ExpiredPolicies
			FROM dbo.STG_account_policycount WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'accountid'							= accountid,
					'er_activepolicies'					= er_activepolicies,
					'er_ExpiredPolicies'				= er_ExpiredPolicies
			FROM dbo.CRM_account WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_account_policycount AS STG
			INNER JOIN CTE AS SKP
				ON STG.accountid = SKP.accountid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_account_policycount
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