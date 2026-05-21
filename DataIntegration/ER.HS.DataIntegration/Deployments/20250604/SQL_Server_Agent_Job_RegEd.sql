DECLARE @environment_name NVARCHAR(128) = N'PROD';
DECLARE @job_name NVARCHAR(128) = N'ERC.Crm.Integration.RegEd'
DECLARE @description NVARCHAR(1000) = N'Ingests the Daily Delta files from RegEd into Emerson Rogers'' CRM'
DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration'
DECLARE @project_name NVARCHAR(128) = N'ER.HS.DataIntegration.SSIS'
DECLARE @Package_name NVARCHAR(250) = N'400_RegEd_CRM.dtsx'
DECLARE @category_name NVARCHAR(128) = N'[Uncategorized (Local)]'
DECLARE @proxy_name NVARCHAR(128) = N'ErCrmInProxy'
DECLARE @ScheduleName NVARCHAR(250) = N'ERC.Crm.Integration.RegEd - Daily 9:15am'
DECLARE @start_time BIGINT = 91500

DECLARE @notify_email_operator_name NVARCHAR(128) = N''
DECLARE @Owner_login_name NVARCHAR(250) = USER_NAME()  --  'sa' for PROD

IF (SELECT @@SERVERNAME) = 'USI-SQIS-P20' /* PROD */ BEGIN SET @Owner_login_name = N'sa'; SET @notify_email_operator_name = N'ERCCrmSupport' END 

/***** DO NOT MODIFIY BELOW THIS LINE *****/
DECLARE @reference_id BIGINT
DECLARE @ServerName VARCHAR(250) = @@SERVERNAME+',11427'
DECLARE @ReturnCode INT = 0
DECLARE @Job_Id BINARY(16)
DECLARE @schedule_id BIGINT

BEGIN TRY
	BEGIN TRANSACTION

	SELECT @reference_id = ER.reference_id
		FROM SSISDB.catalog.environment_references er
		INNER JOIN SSISDB.catalog.projects p on er.project_id = p.project_id
		INNER JOIN SSISDB.catalog.folders f on p.folder_id = f.folder_id
		WHERE p.name = @project_name
		AND f.name = @Folder_Name
		AND er.environment_name = @environment_name

	IF @reference_id is null RAISERROR('Unable to find environment ''%s'' for %s\%s', 16, 1, @environment_name, @folder_Name, @project_name) WITH NOWAIT;

	DECLARE @command NVARCHAR(4000)  = N'/ISSERVER "\"\SSISDB\'+ @folder_name + '\' + @project_name +'\'+ @package_name+ '\"" /SERVER "\"'+@ServerName+'\"" /ENVREFERENCE '+CAST(@reference_id AS VARCHAR)+' /Par "\"$ServerOption::LOGGING_LEVEL(Int16)\"";1 /Par "\"$ServerOption::SYNCHRONIZED(Boolean)\"";True /CALLERINFO SQLAGENT /REPORTING E';
	IF @command is null RAISERROR('Unable build command for job step', 16, 1, @environment_name, @folder_Name, @project_name) WITH NOWAIT;

	/*****  I can't validate this, i don't have permissions to execute it 
	IF NOT EXISTS (SELECT name FROM msdb.dbo.syscategories WHERE name=N'[Uncategorized (Local)]' AND category_class=1)
	BEGIN
	EXEC @ReturnCode = msdb.dbo.sp_add_category @class=N'JOB', @type=N'LOCAL', @name=N'[Uncategorized (Local)]'
	IF (@@ERROR <> 0 OR @ReturnCode <> 0) GOTO QuitWithRollback
	*****/

	EXEC @ReturnCode =  msdb.dbo.sp_add_job 
		@job_name=@job_name, 
		@enabled=1, 
		@notify_level_eventlog=0, 
		@notify_level_email=2,
		@notify_level_netsend=0, 
		@notify_level_page=2, 
		@delete_level=0, 
		@description=@description, 
		@category_name=@category_name, 
		@owner_login_name=@owner_login_name, 
		@notify_email_operator_name=@notify_email_operator_name, 
		@job_id = @Job_Id OUTPUT

	EXEC @ReturnCode = msdb.dbo.sp_update_job @job_id = @Job_Id, @start_step_id = 1
	EXEC @ReturnCode = msdb.dbo.sp_add_jobserver @job_id = @Job_Id, @server_name = N'(local)'

	EXEC @ReturnCode = msdb.dbo.sp_add_jobstep @job_id=@Job_Id,
	    @step_name=@Package_name, 
		@step_id=1, 
		@cmdexec_success_code=0, 
		@on_success_action=1, 
		@on_success_step_id=0, 
		@on_fail_action=2, 
		@on_fail_step_id=0, 
		@retry_attempts=0, 
		@retry_interval=0, 
		@os_run_priority=0, @subsystem=N'SSIS', 
		@command=@command,
		@database_name=N'master', 
		@flags=0, 
		@proxy_name=@proxy_name


	EXEC msdb.dbo.sp_add_jobschedule @job_id=@Job_Id, @name=@ScheduleName,
		@enabled=1, 
		@freq_type=4, 
		@freq_interval=1, 
		@freq_subday_type=1, 
		@freq_subday_interval=0, 
		@freq_relative_interval=0, 
		@freq_recurrence_factor=1, 
		@active_start_date=20250523, 
		@active_end_date=99991231, 
		@active_start_time=@start_time, 
		@active_end_time=235959,
		@schedule_id = @schedule_id OUTPUT

	EXEC msdb.dbo.sp_attach_schedule @job_id=@Job_Id,@schedule_id=@schedule_id
	
	COMMIT
END TRY
BEGIN CATCH
	IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION
	DECLARE @MSG NVARCHAR(4000) = 'Error Number: ' + CAST(ERROR_NUMBER() AS NVARCHAR(10)) + ' Error Message: ' + ERROR_MESSAGE() + ' Line: ' + CAST(ERROR_LINE() AS NVARCHAR(10))
    RAISERROR(@MSG,16,1)
END CATCH


/*
SELECT * FROM msdb.dbo.syscategories WHERE name=N'[Uncategorized (Local)]' AND category_class=1


*/