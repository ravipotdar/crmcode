DROP PROCEDURE IF EXISTS dbo.ETL_####ENTITY NAME#####
GO

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE PROCEDURE dbo.ETL_####ENTITY NAME#####
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_####ENTITY NAME#####
**
** Description:
**
** Example:	EXEC dbo.ETL_####ENTITY NAME##### '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** ####Date#####	####Dev Name#####		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_####ENTITY NAME#####',
			@TargetEntityName	NVARCHAR(50)	= '####ENTITY NAME#####',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, '####ENTITY NAME##### - Procedure', @StageTableName, @TargetEntityName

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
				
				--#### ADD ANY MISSING VARIABLES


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

		INSERT INTO dbo.STG_####ENTITY NAME#####
		(
			HeaderId,
			LogId,
			-- #### ADD FIELDS - START
			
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
				
				-- #### ADD FIELDS - END
				'RunDate'										= @RunDate,
				'RowAction'										= NULL,									-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'											= NULL,									-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'										= Src.####SOURCE ID#####,				-- #### SPECIFY SOURCE ID
				'SourceName'									= 'SRC_####SOURCE TABLE NAME#####'		-- #### SPECIFY SOURCE TABLES(S) NAME
		FROM dbo.SRC_####SOURCE TABLE NAME##### AS SRC WITH (NOLOCK)

		--#### ADD MISSING JOINS

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_####ENTITY NAME##### AS Tgt
		USING (
					SELECT	####LEGACY ID FIELD####
					FROM dbo.CRM_Account WITH (NOLOCK)
				) AS Src
			ON Tgt.SourceId = Src.####LEGACY ID FIELD#####

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, ####PRIMARY ID OF ENTITY####, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.####PRIMARY ID OF ENTITY####, @RunDate, 'DELETE', 'D365', Src.####PRIMARY ID OF ENTITY####);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	--####ADD FIELDS TO COMPARE
			FROM dbo.STG_####ENTITY NAME##### WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	--####ADD FIELDS TO COMPARE
			FROM dbo.CRM_####ENTITY NAME##### WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_####ENTITY NAME##### AS STG
			INNER JOIN CTE AS SKP
				ON STG.#### = SKP.####

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_####ENTITY NAME#####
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