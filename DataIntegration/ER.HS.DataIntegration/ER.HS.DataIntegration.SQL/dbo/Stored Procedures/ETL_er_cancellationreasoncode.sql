
CREATE PROCEDURE [dbo].[ETL_er_cancellationreasoncode]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_cancellationreasoncode
**
** Description:
**
** Example:	EXEC dbo.ETL_er_cancellationreasoncode '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-02		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_cancellationreasoncode',
			@TargetEntityName	NVARCHAR(50)	= 'er_cancellationreasoncode',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_cancellationreasoncode - Procedure', @StageTableName, @TargetEntityName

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

		INSERT INTO dbo.STG_er_cancellationreasoncode
		(
			HeaderId,
			LogId,
			er_cancellationreasoncodeid,
			er_code,
			er_name,
			er_type,
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
		 
				'er_cancellationreasoncodeid'		= CRM_er_cancellationreasoncode.er_cancellationreasoncodeid,
				'er_code'							= TRIM(SRC_Comet_reason_code.reason_code),
				'er_name'							= TRIM(SRC_Comet_reason_code.reason_descr),
				'er_type'							= TRIM(SRC_Comet_reason_code.reason_type),
			 
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'reason_code',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'reason_code'		-- #### SPECIFY SOURCE TABLES(S) NAME
 
		FROM informix.reason_code AS SRC_Comet_reason_code WITH (NOLOCK)
		LEFT OUTER JOIN dbo.CRM_er_cancellationreasoncode CRM_er_cancellationreasoncode WITH (NOLOCK) 
				ON trim(SRC_Comet_reason_code.reason_code)=CRM_er_cancellationreasoncode.er_code


		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_cancellationreasoncode AS Tgt
		USING (
					SELECT	er_cancellationreasoncodeid
					FROM dbo.CRM_er_cancellationreasoncode WITH (NOLOCK)
				) AS Src
			ON Tgt.er_cancellationreasoncodeid = Src.er_cancellationreasoncodeid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, er_cancellationreasoncodeid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.er_cancellationreasoncodeid, @RunDate, 'DELETE', 'D365', Src.er_cancellationreasoncodeid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_cancellationreasoncodeid'		= er_cancellationreasoncodeid,
					'er_code'							= ISNULL(er_code, ''),
					'er_name'							= ISNULL(er_name, ''),
					'er_type'							= ISNULL(er_type, '')
			FROM dbo.STG_er_cancellationreasoncode WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_cancellationreasoncodeid'		= er_cancellationreasoncodeid,
					'er_code'							= ISNULL(er_code, ''),
					'er_name'							= ISNULL(er_name, ''),
					'er_type'							= ISNULL(er_type, '')
			FROM dbo.CRM_er_cancellationreasoncode WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_cancellationreasoncode AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_cancellationreasoncodeid = SKP.er_cancellationreasoncodeid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_cancellationreasoncode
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