CREATE PROCEDURE dbo.LOG_Data_Start
(
	@HeaderId				UNIQUEIDENTIFIER = NULL OUTPUT,
	@LogId					UNIQUEIDENTIFIER = NULL OUTPUT,
	@LogDesc				NVARCHAR(255) = NULL,
	@StageTableName			NVARCHAR(255) = NULL,
	@TargetEntityName		NVARCHAR(255) = NULL
)
AS

/*
** ObjectName: LOG_Data_Start
** 
** Revision History
** --------------------------------------------------------------------------
** Date				Name				Description
** --------------------------------------------------------------------------
** 2018-04-23		HS.MMrad			Initial Creation
*/

BEGIN
	SET NOCOUNT ON
	
	IF (@HeaderId IS NULL)
	BEGIN
	
		DECLARE	@HeaderDesc NVARCHAR(510) = 'HEADER' + ISNULL(' - ' + @LogDesc,'')

		EXEC dbo.LOG_DataHeader_Start @HeaderId OUTPUT, @HeaderDesc
	
	END
	
	SELECT	@LogId	= ISNULL(@LogId,NEWID())

	INSERT INTO dbo.LOG_Data
	(
		HeaderId,
		LogId,
		LogDesc,
		StageTableName,
		TargetEntityName,
		StartTime,
		RunStatus,
		SPID
	)
	SELECT	'HeaderId'			= @HeaderId,
			'LogId'				= @LogId,
			'LogDesc'			= @LogDesc,
			'StageTableName'	= @StageTableName,
			'TargetEntityName'	= @TargetEntityName,
			'StartTime'			= GETDATE(),
			'RunStatus'			= 'Running',
			'SPID'				= @@SPID
END
GO
