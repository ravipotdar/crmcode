 

CREATE PROCEDURE [dbo].[ETL_er_brokerofrecordrequest]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_brokerofrecordrequest
**
** Description:
**
** Example:	EXEC dbo.ETL_er_brokerofrecordrequest '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-10-10		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_brokerofrecordrequest',
			@TargetEntityName	NVARCHAR(50)	= 'er_brokerofrecordrequest',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_brokerofrecordrequest - Procedure', @StageTableName, @TargetEntityName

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

		INSERT INTO dbo.STG_er_brokerofrecordrequest
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			er_brokerofrecordrequestid,
			statecode,
			statuscode,
			-- #### REVIEW FIELDS - END
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				'er_brokerofrecordrequestid'			= crm.er_brokerofrecordrequestid, -- ncs_web_users_request.request_id,
				'statecode'								= 1, 		 --#### REQ_STATUS  = 'CA APPROVED'  THEN INACTIVATE
				'statuscode'							= 2, 		 --#### REQ_STATUS  = 'CA APPROVED'  THEN INACTIVATE
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= bor.request_id,		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'ncs_web_users_request'		-- #### SPECIFY SOURCE TABLES(S) NAME
		 
		FROM dbo.CRM_er_brokerofrecordrequest crm WITH(NOLOCK)
			INNER JOIN [informix].[ncs_web_users_request] bor  WITH(NOLOCK)
			ON crm.er_ncsrequestid= bor.request_id
				WHERE bor.req_status='CA APPROVED'
 

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_brokerofrecordrequest AS Tgt
		USING (
					SELECT	er_brokerofrecordrequestid
					FROM dbo.CRM_er_brokerofrecordrequest WITH (NOLOCK)
				) AS Src
			ON Tgt.er_brokerofrecordrequestid = Src.er_brokerofrecordrequestid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT';

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, er_brokerofrecordrequestid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.er_brokerofrecordrequestid, @RunDate, 'DELETE', 'D365', Src.er_brokerofrecordrequestid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_brokerofrecordrequestid'	= er_brokerofrecordrequestid,
					'statecode'						= statecode,
					'statuscode'					= statuscode
			FROM dbo.STG_er_brokerofrecordrequest WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_brokerofrecordrequestid'	= er_brokerofrecordrequestid,
					'statecode'						= statecode,
					'statuscode'					= statuscode
			FROM dbo.CRM_er_brokerofrecordrequest WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_brokerofrecordrequest AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_brokerofrecordrequestid = SKP.er_brokerofrecordrequestid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_brokerofrecordrequest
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