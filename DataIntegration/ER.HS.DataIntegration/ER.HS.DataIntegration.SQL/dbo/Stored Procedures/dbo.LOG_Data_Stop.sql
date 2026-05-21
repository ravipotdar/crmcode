CREATE PROCEDURE dbo.LOG_Data_Stop
(
	@HeaderId		UNIQUEIDENTIFIER,
	@LogId			UNIQUEIDENTIFIER,
	@Success		BIT = 1,
	@TableName		NVARCHAR(100)
)
AS

/*
** ObjectName: LOG_Data_Stop
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name				Description
** --------------------------------------------------------------------------
** 2018-06-01		HS.MMrad			Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	--Declare Variables & Set Initial Values
	DECLARE	@dtEndTime			DATETIME		= GETDATE(),
			@SQL				NVARCHAR(MAX)	= NULL,
			@ParamDef			NVARCHAR(500)	= NULL,
			@RowsProcessed		BIGINT			= 0,
			@RowsInserted		BIGINT			= 0,
			@RowsUpdated		BIGINT			= 0,
			@RowsDeleted		BIGINT			= 0,
			@RowsSkipped		BIGINT			= 0,
			@RowsFailed			BIGINT			= 0,
			@bHasErrors			BIT				= 0

	--Get Counts from STAGE Table
	SELECT @SQL = 'SELECT	@RowsInsertedOUT		= SUM(CASE WHEN ISNULL(RowAction, '''') NOT LIKE ''%ERROR%'' AND ISNULL(RowAction, '''') LIKE ''%INSERT%'' THEN 1 ELSE 0 END),
							@RowsUpdatedOUT			= SUM(CASE WHEN ISNULL(RowAction, '''') NOT LIKE ''%ERROR%'' AND ISNULL(RowAction, '''') LIKE ''%UPDATE%'' THEN 1 ELSE 0 END),
							@RowsDeletedOUT			= SUM(CASE WHEN ISNULL(RowAction, '''') NOT LIKE ''%ERROR%'' AND ISNULL(RowAction, '''') LIKE ''%DELETE%'' THEN 1 ELSE 0 END),
							@RowsSkippedOUT			= SUM(CASE WHEN ISNULL(RowAction, '''') = ''SKIP'' THEN 1 ELSE 0 END),
							@RowsFailedOUT			= SUM(CASE WHEN (ISNULL(RowAction, '''') LIKE ''%ERROR%'') THEN 1 ELSE 0 END),
							@RowsProcessedOUT		= COUNT(1)
					FROM ' + @TableName + ' WITH (NOLOCK)
					WHERE HeaderId = ''' + ISNULL(CAST(@HeaderId AS NVARCHAR(36)), '') + '''
						AND LogId = ''' + ISNULL(CAST(@LogId AS NVARCHAR(36)), '') + ''''

	SELECT @ParamDef = N'@RowsProcessedOUT	BIGINT OUTPUT, @RowsInsertedOUT	BIGINT OUTPUT, @RowsUpdatedOUT	BIGINT OUTPUT, @RowsDeletedOUT	BIGINT OUTPUT, @RowsSkippedOUT	BIGINT OUTPUT, @RowsFailedOUT	BIGINT OUTPUT'

	EXECUTE SP_EXECUTESQL @SQL, @ParamDef, @RowsProcessedOUT = @RowsProcessed OUTPUT, @RowsInsertedOUT = @RowsInserted OUTPUT, @RowsUpdatedOUT = @RowsUpdated OUTPUT, @RowsDeletedOUT = @RowsDeleted OUTPUT, @RowsSkippedOUT = @RowsSkipped OUTPUT, @RowsFailedOUT = @RowsFailed OUTPUT;

	--Check for Errors
	SELECT	@bHasErrors		= CASE WHEN EXISTS(SELECT TOP 1 1 FROM LOG_DataError WHERE HeaderId = @HeaderId AND LogId = @LogId) THEN 1 ELSE 0 END

	--Update the Log to close it
	UPDATE dbo.LOG_Data	
	SET	EndTime				= @dtEndTime,
		RunTime				= RIGHT('00' + CAST(((DATEDIFF(SECOND,StartTime, @dtEndTime) / 60) / 60) % 60 AS NVARCHAR), 2)
							  + ':'
							  + RIGHT('00' + CAST((DATEDIFF(SECOND,StartTime, @dtEndTime) / 60) % 60 AS NVARCHAR), 2)
							  + ':'
							  + RIGHT('00' + CAST(DATEDIFF(SECOND,StartTime, @dtEndTime) % 60 AS NVARCHAR), 2)
							  + ' (HH:MM:SS)',
		RowsProcessed		= ISNULL(@RowsProcessed, 0),
		RowsInserted		= ISNULL(@RowsInserted, 0),
		RowsUpdated			= ISNULL(@RowsUpdated, 0),
		RowsDeleted			= ISNULL(@RowsDeleted, 0),
		RowsSkipped			= ISNULL(@RowsSkipped, 0),
		RowsFailed			= ISNULL(@RowsFailed, 0),
		RunStatus			= CASE	
								WHEN (@Success = 0) THEN 'FAILED - EXITED BEFORE COMPLETION'
								WHEN (@Success = 1) AND (ISNULL(@RowsFailed, 0) > 0 OR ISNULL(@bHasErrors, 0) <> 0) THEN 'COMPLETED WITH ERRORS'
								ELSE 'COMPLETED SUCCESSFULLY'
							END
	WHERE HeaderId = @HeaderId
		AND LogId = @LogId

END
GO