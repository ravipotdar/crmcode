CREATE PROCEDURE dbo.LOG_DataHeader_Stop
(
	@HeaderId			UNIQUEIDENTIFIER = NULL,
	@Success			BIT = 1,
	@bDisplayMessages	BIT	= 0
)
AS

/*
** ObjectName: LOG_DataHeader_Stop
**
** Example: EXEC LOG_DataHeader_Stop NULL, 1, 1
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name				Description
** --------------------------------------------------------------------------
** 2018-06-01		HS.MMrad			Initial Creation
** 2019-02-26		HS.MMrad			Updated to Exclude the 'Procedure' from Counts
** 2023-09-27		HS.MMrad			Updated to Add RowSkipped Counts to RowProcessed Counts
*/

BEGIN

	SET NOCOUNT ON
	
	-------------------------------------------------
	---- Declare Variables & Set Initial Values -----
	-------------------------------------------------
	DECLARE	@dtEndTime		DATETIME		= NULL,
			@RunStatus		NVARCHAR(255)	= 'COMPLETED SUCCESSFULLY',
			@RowsInserted	BIGINT			= 0,
			@RowsUpdated	BIGINT			= 0,
			@RowsDeleted	BIGINT			= 0,
			@RowsSkipped	BIGINT			= 0,
			@RowsFailed		BIGINT			= 0,
			@RowsProcessed	BIGINT			= 0,
			@bHasErrors		BIT				= 0,
			@Step			NVARCHAR(1000)	= 'Declare Variables & Set Initial Values',
			@dtMessage		DATETIME,
			@vchMessage		NVARCHAR(1000)
			
	---------------------------------
	----- Display START Message -----
	---------------------------------
	IF (@bDisplayMessages = 1)
	BEGIN
		SELECT	@dtMessage = GETDATE(),
				@vchMessage	= '***** PROCESSING STARTED --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
		RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
	END
	
	--------------------------------------------------------------------------------
	----- If Header ID not provided, check to see if the newest Header is open -----
	--------------------------------------------------------------------------------
	IF (@HeaderId IS NULL)
	BEGIN

		---- Header ID not provided, check to see if Newest Header is Open -----
		SET @Step = 'Header ID not provided, check to see if Newest Header is Open'
		
		IF (@bDisplayMessages = 1)
		BEGIN
			SELECT	@dtMessage = GETDATE(),
					@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
			RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
		END
		
		SELECT	TOP 1
				@HeaderId	= HeaderId,
				@dtEndTime	= EndTime
		FROM dbo.LOG_DataHeader WITH (NOLOCK)
		ORDER BY CreateDate DESC
		
		IF (@dtEndTime IS NOT NULL)
		BEGIN

			---- Newest Header is already Closed.  No Headers will be updated. -----
			SET @Step = 'Newest Header is already Closed.  No Headers will be updated.'
			
			IF (@bDisplayMessages = 1)
			BEGIN
				SELECT	@dtMessage = GETDATE(),
						@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
				RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
			END
			
			SET @HeaderId = NULL
		END
		ELSE
		BEGIN

			---- Newest Header is Open and will be Closed. -----
			SET @Step = 'Newest Header is Open and will be Closed.  HEADER ID: ' + CAST(@HeaderId AS NVARCHAR(50))
			
			IF (@bDisplayMessages = 1)
			BEGIN
				SELECT	@dtMessage = GETDATE(),
						@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
				RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
			END

		END
	END
	
	-------------------------------------------------------
	----- Only continue if there is a Header to Close -----
	-------------------------------------------------------
	IF (@HeaderId IS NOT NULL)
	BEGIN

		SET @dtEndTime = GETDATE()
		
		--------------------------
		----- Get Row Counts -----
		--------------------------
		SET @Step = 'Get Row Counts'
		
		IF (@bDisplayMessages = 1)
		BEGIN
			SELECT	@dtMessage = GETDATE(),
					@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
			RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
		END
		
		SELECT	@RowsProcessed	= SUM(CASE WHEN LogDesc NOT LIKE '% - Procedure' THEN ISNULL(RowsProcessed, 0) ELSE 0 END),
				@RowsInserted	= SUM(CASE WHEN LogDesc NOT LIKE '% - Procedure' THEN ISNULL(RowsInserted, 0) ELSE 0 END),
				@RowsUpdated	= SUM(CASE WHEN LogDesc NOT LIKE '% - Procedure' THEN ISNULL(RowsUpdated, 0) ELSE 0 END),
				@RowsDeleted	= SUM(CASE WHEN LogDesc NOT LIKE '% - Procedure' THEN ISNULL(RowsDeleted, 0) ELSE 0 END),
				@RowsFailed		= SUM(CASE WHEN LogDesc NOT LIKE '% - Procedure' THEN ISNULL(RowsFailed, 0) ELSE 0 END),
				@RowsSkipped	= SUM(ISNULL(RowsSkipped, 0))
		FROM dbo.LOG_Data WITH (NOLOCK)
		WHERE HeaderId = @HeaderId

		--------------------------------------------------
		---- Cleanup Row Counts and check for Errors -----
		--------------------------------------------------
		SET @Step = 'Cleanup Row Counts and check for Errors'
		
		IF (@bDisplayMessages = 1)
		BEGIN
			SELECT	@dtMessage = GETDATE(),
					@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
			RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
		END
		
		SELECT	@RowsProcessed	= ISNULL(@RowsProcessed, 0) + ISNULL(@RowsSkipped, 0),
				@RowsInserted	= SUM(ISNULL(@RowsInserted, 0)),
				@RowsUpdated	= SUM(ISNULL(@RowsUpdated, 0)),
				@RowsDeleted	= SUM(ISNULL(@RowsDeleted, 0)),
				@RowsFailed		= ISNULL(@RowsFailed, 0),
				@RowsSkipped	= ISNULL(@RowsSkipped, 0),
				@bHasErrors		= CASE WHEN EXISTS(SELECT TOP 1 1 FROM LOG_DataError WITH (NOLOCK) WHERE HeaderId = @HeaderId AND ErrorLevel = 'ERROR') THEN 1 ELSE 0 END,
				@Success		= CASE 
									WHEN @Success <> 0 THEN CASE
																WHEN EXISTS (SELECT TOP 1 1 FROM dbo.LOG_Data WITH (NOLOCK) WHERE HeaderId = @HeaderId AND RunStatus LIKE 'FAILED%') THEN 0 ELSE 1 
															END
									ELSE ISNULL(@Success, 0)
								END
		
		----------------------------------------------------------------------------------------------
		----- Based on the Row Counts and possible existance of Errors, determine the Run Status -----
		----------------------------------------------------------------------------------------------
		SET @Step = 'Determine the Run Status based on the Row Counts and possible existance of Errors.'
		
		IF (@bDisplayMessages = 1)
		BEGIN
			SELECT	@dtMessage = GETDATE(),
					@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
			RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
		END
		
		SELECT	@RunStatus	= CASE	
								WHEN @Success = 0 THEN 'FAILED - EXITED BEFORE COMPLETION'
								WHEN @Success = 1 AND (ISNULL(@RowsFailed,0) > 0 OR ISNULL(@bHasErrors,0) <> 0) THEN 'COMPLETED WITH ERRORS'
								ELSE 'COMPLETED SUCCESSFULLY'
							  END
		
		---------------------------------------------
		----- Update the Log Header to close it -----
		---------------------------------------------
		SET @Step = 'Update the Log Header to close it'
		
		IF (@bDisplayMessages = 1)
		BEGIN
			SELECT	@dtMessage = GETDATE(),
					@vchMessage	= @Step + ' --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
			RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
		END
		
		UPDATE dbo.LOG_DataHeader	
		SET	EndTime						= @dtEndTime,
			RunTime						= RIGHT('00' + CAST(((DATEDIFF(SECOND,StartTime, @dtEndTime) / 60) / 60) % 60 AS NVARCHAR),2)
										  + ':'
										  + RIGHT('00' + CAST((DATEDIFF(SECOND,StartTime, @dtEndTime) / 60) % 60 AS NVARCHAR),2)
										  + ':'
										  + RIGHT('00' + CAST(DATEDIFF(SECOND,StartTime, @dtEndTime) % 60 AS NVARCHAR),2)
										  + ' (HH:MM:SS)',
			RowsProcessed				= @RowsProcessed,
			RowsInserted				= @RowsInserted,
			RowsUpdated					= @RowsUpdated,
			RowsDeleted					= @RowsDeleted,
			RowsSkipped					= @RowsSkipped,
			RowsFailed					= @RowsFailed,
			RunStatus					= @RunStatus
		WHERE HeaderId	= @HeaderId
	END
	
	--------------------------------
	----- Display STOP Message -----
	--------------------------------
	IF (@bDisplayMessages = 1)
	BEGIN
		SELECT	@dtMessage = GETDATE(),
				@vchMessage	= '***** PROCESSING COMPLETED --- ' + ISNULL((CONVERT(NVARCHAR,@dtMessage,101) + '  ' + CONVERT(NVARCHAR,@dtMessage,114)),'') + CHAR(13) + CHAR(10) + CHAR(13) + CHAR(10)
		RAISERROR (@vchMessage, 0, 1) WITH NOWAIT
	END
END
GO
