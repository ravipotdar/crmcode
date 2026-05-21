
CREATE PROCEDURE [dbo].[ETL_hsl_lineofbusiness]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_hsl_lineofbusiness
**
** Description:
**
** Example:	EXEC dbo.ETL_hsl_lineofbusiness '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-20		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_hsl_lineofbusiness',
			@TargetEntityName	NVARCHAR(50)	= 'hsl_lineofbusiness',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'hsl_lineofbusiness - Procedure', @StageTableName, @TargetEntityName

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


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_hsl_lineofbusiness
		(
			HeaderId,
			LogId,
			er_InsType,
			hsl_lineofbusinessid,
			hsl_name,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				'er_InsType'				= TRIM(instype.ins_type),
				'hsl_lineofbusinessid'		= CRM_hsl_lineofbusiness.hsl_lineofbusinessid,
				'hsl_name'					= TRIM(instype.ins_desc),
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'ins_type',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'instype'		-- #### SPECIFY SOURCE TABLES(S) NAME
		FROM informix.instype AS instype WITH (NOLOCK)
		LEFT OUTER JOIN dbo.CRM_hsl_lineofbusiness CRM_hsl_lineofbusiness WITH (NOLOCK) 
				ON TRIM(instype.ins_type)=CRM_hsl_lineofbusiness.er_InsType

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_hsl_lineofbusiness AS Tgt
		USING (
					SELECT	hsl_lineofbusinessid
					FROM dbo.CRM_hsl_lineofbusiness WITH (NOLOCK)
				) AS Src
			ON Tgt.hsl_lineofbusinessid = Src.hsl_lineofbusinessid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, hsl_lineofbusinessid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.hsl_lineofbusinessid, @RunDate, 'DELETE', 'D365', Src.hsl_lineofbusinessid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_InsType'				= ISNULL(er_InsType, ''),
					'hsl_lineofbusinessid'		= hsl_lineofbusinessid,
					'hsl_name'					= ISNULL(hsl_name, '')
			FROM dbo.STG_hsl_lineofbusiness WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_InsType'				= ISNULL(er_InsType, ''),
					'hsl_lineofbusinessid'		= hsl_lineofbusinessid,
					'hsl_name'					= ISNULL(hsl_name, '')
			FROM dbo.CRM_hsl_lineofbusiness WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_hsl_lineofbusiness AS STG
			INNER JOIN CTE AS SKP
				ON STG.hsl_lineofbusinessid = SKP.hsl_lineofbusinessid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_hsl_lineofbusiness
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