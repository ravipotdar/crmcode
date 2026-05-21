CREATE PROCEDURE dbo.LOG_Data_Error
(
	@HeaderId				UNIQUEIDENTIFIER,
	@LogId					UNIQUEIDENTIFIER,
	@RowDesc				NVARCHAR(255),
	@SystemErrorCode		NVARCHAR(50),
	@SystemErrorMessage		NVARCHAR(4000),
	@StageTableName			NVARCHAR(255),
	@StageTableRowId		UNIQUEIDENTIFIER = NULL,
	@TargetEntityName		NVARCHAR(255) = NULL
)

AS

/*
** ObjectName: LOG_Data_Error
** 
** Description: Creates an entry in the Data Integration Error Log
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name				Description
** --------------------------------------------------------------------------
** 2018-06-01		HS.MMrad			Initial Creation
*/

BEGIN
	SET NOCOUNT ON
	
	INSERT INTO dbo.LOG_DataError
	(
		HeaderId,
		LogId,
		RowId,
		RowDesc,
		ErrorId,
		ErrorMessage,
		StageTableName,
		StageTableRowId,
		TargetEntityName,
		SPID
	)
	SELECT	'HeaderId'			= @HeaderId,
			'LogId'				= @LogId,
			'RowId'				= NEWID(),
			'RowDesc'			= @RowDesc,
			'ErrorId'			= @SystemErrorCode,
			'ErrorMessage'		= @SystemErrorMessage,
			'StageTableName'	= @StageTableName,
			'StageTableRowId'	= @StageTableRowId,
			'TargetEntityName'	= @TargetEntityName,
			'SPID'				= @@SPID

	SET NOCOUNT OFF
END
GO