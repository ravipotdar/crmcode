CREATE PROCEDURE dbo.LOG_DataHeader_Start
(
	@HeaderId			UNIQUEIDENTIFIER = NULL OUTPUT,
	@HeaderDesc			NVARCHAR(255) = NULL
)
AS

/*
** ObjectName: dbo.LOG_DataHeader_Start
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name				Description
** --------------------------------------------------------------------------
** 2018-06-01		HS.MMrad			Initial Creation
*/

BEGIN
	SET NOCOUNT ON
	
	DECLARE @dtCurrent DATETIME = GETDATE()
	
	SELECT @HeaderId = ISNULL(@HeaderId, NEWID())

	INSERT INTO dbo.LOG_DataHeader
	(
		HeaderId,
		HeaderDesc,
		StartTime,
		RunStatus,
		CreateDate,
		SPID
	)
	SELECT	'HeaderId'		= @HeaderId,
			'HeaderDesc'	= @HeaderDesc,
			'StartTime'		= @dtCurrent,
			'RunStatus'		= 'Running',
			'CreateDate'	= @dtCurrent,
			'SPID'			= @@SPID
END
GO
