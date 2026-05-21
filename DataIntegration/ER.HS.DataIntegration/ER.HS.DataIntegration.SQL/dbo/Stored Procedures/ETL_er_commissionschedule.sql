
CREATE PROCEDURE [dbo].[ETL_er_commissionschedule]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_commissionschedule
**
** Description:
**
** Example:	EXEC dbo.ETL_er_commissionschedule '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-17		HS.Elabashosky		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_commissionschedule',
			@TargetEntityName	NVARCHAR(50)	= 'er_commissionschedule',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_commissionschedule - Procedure', @StageTableName, @TargetEntityName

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

		INSERT INTO dbo.STG_er_commissionschedule
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			er_commissionscheduleid,
			er_Comm_Code_Id,
			er_CommissionType,
			er_Name,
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
				'er_CommissionScheduleId' = crm.er_commissionscheduleid,
				'er_Comm_Code_Id'		= commschd.comm_code_id,
				'er_CommissionType'		= commschd.CommTypeId,
				'er_Name'				= commschd.description,
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= '####',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'commschd'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM informix.commschd AS commschd WITH (NOLOCK)
		inner join informix.CommTypeList ctl on commschd.CommTypeId = ctl.CommTypeId  --  Filter out invalid records
		LEFT JOIN CRM_er_commissionschedule crm on commschd.comm_code_id = crm.er_comm_code_id
			

		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_commissionschedule AS Tgt
		USING (
					SELECT	er_commissionscheduleid
					FROM dbo.CRM_er_commissionschedule WITH (NOLOCK)
				) AS Src
			ON Tgt.er_commissionscheduleid = Src.er_commissionscheduleid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, er_commissionscheduleid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.er_commissionscheduleid, @RunDate, 'DELETE', 'D365', Src.er_commissionscheduleid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	
					'er_Comm_Code_Id'		= ISNULL(er_Comm_Code_Id, ''),
					'er_CommissionType'		= er_CommissionType,
					'er_Name'				= ISNULL(er_Name, '')
			FROM dbo.STG_er_commissionschedule WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_Comm_Code_Id'		= ISNULL(er_Comm_Code_Id, ''),
					'er_CommissionType'		= er_CommissionType,
					'er_Name'				= ISNULL(er_Name, '')
			FROM dbo.CRM_er_commissionschedule WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_commissionschedule AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_Comm_Code_Id = SKP.er_Comm_Code_Id

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_commissionschedule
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