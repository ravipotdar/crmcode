DECLARE @environment_name NVARCHAR(128) = N'PROD';
DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
DECLARE @project_name NVARCHAR(128) = N'ER.HS.DataIntegration.SSIS';

DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
INSERT INTO @variables (variable_name, sensitive,  value) VALUES
	(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
	(N'D365_ClientAppId',0,				N'54dc109e-d291-45d8-806e-bb4b1028bcec'),  -- ER-DataIntegration (Entra ID App Registration)
	(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
	(N'BedrockStaging_ServerName',0,	N'SQLIPSQ102,11427'),
	(N'D365_ServerUrl',0,				N'https://emersonrogers.crm.dynamics.com'),
	(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
	(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
	(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
	(N'RegEd_FolderPath_Export',0,		N''),
	(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
	(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\RegEd'),
	(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
	(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
	(N'SQLStaging_DBName',0,			N'USI_CRM_Staging_ER_Int'),
	(N'SQLStaging_ServerName',0,		N'SQLIPSQ102,11427'),
	(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
	(N'SRC_SQLComet_ServerName',0,		N'SQLIPSQ101,11427'),
	(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')

 
	/******************* DEV Environment Variables and Values : START *************************

	DECLARE @environment_name NVARCHAR(128) = N'DEV';
	DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
	DECLARE @project_name NVARCHAR(128) = N'ER.HS.DataIntegration.SSIS';

	DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
	INSERT INTO @variables (variable_name, sensitive,  value) VALUES
		(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
		(N'D365_ClientAppId',0,				N'cf178118-645e-44c9-9b0e-4d04c89602a2'),  -- ER-DataIntegration (Entra ID App Registration)
		(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
		(N'BedrockStaging_ServerName',0,	N'SQDWd001,11427'),
		(N'D365_ServerUrl',0,				N'https://emersonrogers-dev.crm.dynamics.com'),
		(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
		(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
		(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
		(N'RegEd_FolderPath_Export',0,		N''),
		(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
		(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\_DEV\RegEd'),
		(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
		(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
		(N'SQLStaging_DBName',0,			N'USI_CRM_Staging_ER_Int'),
		(N'SQLStaging_ServerName',0,		N'SQDWD001,11427'),
		(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
		(N'SRC_SQLComet_ServerName',0,		N'DC111209DSQ101,11427'),
		(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')

	******************* DEV Environment Variables and Values : END **************************/

	/******************* DEVDM Environment Variables and Values : START *************************

	DECLARE @environment_name NVARCHAR(128) = N'DEVDM';
	DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
	DECLARE @project_name NVARCHAR(128) = N'ER.HS.DataIntegration.SSIS';

	DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
	INSERT INTO @variables (variable_name, sensitive,  value) VALUES
		(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
		(N'D365_ClientAppId',0,				N'cf178118-645e-44c9-9b0e-4d04c89602a2'),  -- ER-DataIntegration (Entra ID App Registration)
		(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
		(N'BedrockStaging_ServerName',0,	N'SQDWd001,11427'),
		(N'D365_ServerUrl',0,				N'https://emersonrogers-devdm.crm.dynamics.com'),
		(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
		(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
		(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
		(N'RegEd_FolderPath_Export',0,		N''),
		(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
		(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\_DEV\RegEd\DEVDM'),
		(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
		(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
		(N'SQLStaging_DBName',0,			N'ERC_CrmIntegration_Stage_DevDm'),
		(N'SQLStaging_ServerName',0,		N'DC213286SSQ100,11427'),
		(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
		(N'SRC_SQLComet_ServerName',0,		N'DC111209dSQ101,11427'),
		(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')
	******************* DEVDM Environment Variables and Values : END **************************/

	
	/******************* QA Environment Variables and Values : START *************************

	DECLARE @environment_name NVARCHAR(128) = N'QA';
	DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
	DECLARE @project_name NVARCHAR(128) = N'ER.HS.DataIntegration.SSIS';

	DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
	INSERT INTO @variables (variable_name, sensitive,  value) VALUES
		(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
		(N'D365_ClientAppId',0,				N'cf178118-645e-44c9-9b0e-4d04c89602a2'),  -- ER-DataIntegration (Entra ID App Registration)
		(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
		(N'BedrockStaging_ServerName',0,	N'SQDWq001,11427'),
		(N'D365_ServerUrl',0,				N'https://emersonrogers-qa.crm.dynamics.com'),
		(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
		(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
		(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
		(N'RegEd_FolderPath_Export',0,		N''),
		(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
		(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\_DEV\RegEd\QA'),
		(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
		(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
		(N'SQLStaging_DBName',0,			N'USI_CRM_Staging_ER_Int'),
		(N'SQLStaging_ServerName',0,		N'SQDWQ001,11427'),
		(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
		(N'SRC_SQLComet_ServerName',0,		N'DC111209qSQ101,11427'),
		(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')

	******************* QA Environment Variables and Values : END **************************/

	/******************* QADM Environment Variables and Values : START *************************

	DECLARE @environment_name NVARCHAR(128) = N'QADM';
	DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
	DECLARE @project_name NVARCHAR(128) = N'QADM';

	DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
	INSERT INTO @variables (variable_name, sensitive,  value) VALUES
		(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
		(N'D365_ClientAppId',0,				N'cf178118-645e-44c9-9b0e-4d04c89602a2'),  -- ER-DataIntegration (Entra ID App Registration)
		(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
		(N'BedrockStaging_ServerName',0,	N'DC1-SQDW-S01,11427'),
		(N'D365_ServerUrl',0,				N'https://emersonrogers-qadm.crm.dynamics.com'),
		(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
		(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
		(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
		(N'RegEd_FolderPath_Export',0,		N''),
		(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
		(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\_DEV\RegEd\QADM'),
		(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
		(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
		(N'SQLStaging_DBName',0,			N'ERC_CrmIntegration_Stage_QaDm'),
		(N'SQLStaging_ServerName',0,		N'DC213286SSQ100,11427'),
		(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
		(N'SRC_SQLComet_ServerName',0,		N'DC111209sSQ101,11427'),
		(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')

	******************* QADM Environment Variables and Values : END **************************/

	/******************* UAT Environment Variables and Values : START *************************

	DECLARE @environment_name NVARCHAR(128) = N'UAT';
	DECLARE @Folder_Name NVARCHAR(128) = N'ERCCrmIntegration';
	DECLARE @project_name NVARCHAR(128) = N'UAT';

	DECLARE @variables TABLE (variable_name NVARCHAR(200), sensitive BIT DEFAULT 0,  value SQL_VARIANT)
	INSERT INTO @variables (variable_name, sensitive,  value) VALUES
		(N'D365_ClientSecret',1,			N'XXXXXXXXXXXXXXXXX'),  --  Replace x's with secrect from PasswordState for ER-DataIntegration
		(N'D365_ClientAppId',0,				N'cf178118-645e-44c9-9b0e-4d04c89602a2'),  -- ER-DataIntegration (Entra ID App Registration)
		(N'BedrockStaging_DBName',0,		N'Bedrock_PROD'),
		(N'BedrockStaging_ServerName',0,	N'DC1-SQDW-s01,11427'),
		(N'D365_ServerUrl',0,				N'https://emersonrogers-uat.crm.dynamics.com'),
		(N'RegEd_FileNamePrefix_Firm',0,	N'AGENCY_EXPORT'),
		(N'RegEd_FileNamePrefix_Individual',0,	N'XDB_EXPORT'),
		(N'RegEd_FileNamePrefix_LoaLtp',0,	N'LOA_LTP'),
		(N'RegEd_FolderPath_Export',0,		N''),
		(N'RegEd_FolderPath_Processed',0,	N'\Archive'),
		(N'RegEd_FolderPath_Root',0,		N'\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\_DEV\RegEd\UAT'),
		(N'RegEd_Loa_Excel_SheetName',0,	N'LINE_OF_AUTHORITY$'),
		(N'RegEd_Ltp_Excel_SheetName',0,	N'LICENSE_TYPE$'),
		(N'SQLStaging_DBName',0,			N'USI_CRM_Staging_ER_Int),
		(N'SQLStaging_ServerName',0,		N'DC1-SQDW-S01,11427'),
		(N'SRC_SQLComet_DBName',0,			N'ERCDirect'),
		(N'SRC_SQLComet_ServerName',0,		N'DC111209qSQ101,11427'),
		(N'EnableCreateGroupOnPolicyIntegration',0,		N'0')

	******************* UAT Environment Variables and Values : END **************************/
 

/*------------------------- DO NOT MODIFY BELOW THIS LINE ---------------------------------------------*/
DECLARE @folder_id BIGINT
DECLARE @environment_id BIGINT
DECLARE @project_id BIGINT
DECLARE @reference_id BIGINT

BEGIN TRANSACTION
BEGIN TRY
	/* ------ Get or Create Folder ------ */
	SELECT @folder_id = folder_id FROM [SSISDB].[catalog].[folders] WHERE name = @Folder_Name
	IF @folder_id is null 
	BEGIN
		RAISERROR('Creating folder: %s ...', 10, 1, @Folder_Name) WITH NOWAIT;
		EXEC [SSISDB].[catalog].[create_folder] @folder_name=@Folder_Name, @folder_id=@folder_id Output
	END
	RAISERROR('Folder Id: %I64d', 10, 1, @folder_id) WITH NOWAIT;


	/* ------ Get Project ------ */
	SELECT @project_id = project_id FROM SSISDB.catalog.projects WHERE name = @project_name and folder_id = @folder_id
	RAISERROR('Project Id: %I64d', 10, 1, @project_id) WITH NOWAIT;
	IF @project_id is null RAISERROR('Project %s needs to be deployed to folder %s', 11, 1, @project_name, @Folder_Name) WITH NOWAIT;


	/* ------ Get or Create Environment ------ */
	SELECT @environment_id = environment_id FROM [SSISDB].[catalog].[environments]	WHERE name = @environment_name and folder_id = @folder_id
	IF @environment_id is null 
	BEGIN
		RAISERROR('Creating Environment %s...', 10, 1, @environment_name) WITH NOWAIT;
		EXEC [SSISDB].[catalog].[create_environment] @environment_name=@environment_name, @folder_name=@folder_Name
		SELECT @environment_id = environment_id FROM [SSISDB].[catalog].[environments]	WHERE name = @environment_name and folder_id = @folder_id	
	END
	RAISERROR('Environment Id: %I64d', 10, 1, @environment_id) WITH NOWAIT;


	/* ------ Get or Create Environment Reference (aka Configuration) ------ */
	SELECT @reference_id = reference_id FROM SSISDB.catalog.environment_references WHERE project_id = @project_id and environment_name = @environment_name
	IF @reference_id is null 
	BEGIN
		RAISERROR('Creating (Environment) Reference for %s...', 10, 1, @environment_name) WITH NOWAIT;
		EXEC [SSISDB].[catalog].[create_environment_reference] @environment_name=@environment_name, @project_name=@project_name, @folder_name=@folder_Name, @reference_type=R, @reference_id=@reference_id OUTPUT
	END
	RAISERROR('(Environment) Reference Id: %I64d', 10, 1, @reference_id) WITH NOWAIT;
	
	
	/**** Set Environment Variables *****/
	DECLARE @variable_name NVARCHAR(200)
	DECLARE @sensitive BIT
    DECLARE @value SQL_VARIANT

    DECLARE variable_cursor CURSOR FOR
    SELECT variable_name, sensitive, value FROM @variables
	
	OPEN variable_cursor
    FETCH NEXT FROM variable_cursor INTO @variable_name, @sensitive, @value
	WHILE @@FETCH_STATUS = 0
    BEGIN
        IF EXISTS (SELECT 1 FROM [SSISDB].[catalog].[environment_variables] WHERE environment_id = @environment_id AND name = @variable_name) 
        BEGIN
            RAISERROR('Updating Environment Variable %s...', 10, 1, @variable_name) WITH NOWAIT;
            EXEC [SSISDB].[catalog].[set_environment_variable_value] @variable_name = @variable_name, @environment_name = @environment_name, @folder_name = @folder_name, @value = @value
        END 
        ELSE 
        BEGIN
            RAISERROR('Creating Environment Variable %s...', 10, 1, @variable_name) WITH NOWAIT;
            EXEC [SSISDB].[catalog].[create_environment_variable] @variable_name = @variable_name, @sensitive = @sensitive, @environment_name = @environment_name, @folder_name = @folder_name, @value = @value, @data_type = N'String';
        END
		/*  WARNING THIS WILL FAIL IF THE SSIS PROJECT IS MISSING THE PARAMETER */
		EXEC [SSISDB].[catalog].[set_object_parameter_value] @object_type=20, @parameter_name=@variable_name, @object_name=@project_name, @folder_name=@folder_name, @project_name=@project_name, @value_type=R, @parameter_value=@variable_name

        FETCH NEXT FROM variable_cursor INTO @variable_name, @sensitive, @value
    END

    CLOSE variable_cursor
    DEALLOCATE variable_cursor

	SELECT * FROM [SSISDB].[catalog].[environment_variables] WHERE environment_id = @environment_id
END TRY
BEGIN CATCH
	IF (@@TRANCOUNT > 0) ROLLBACK TRANSACTION
	DECLARE @ERROR NVARCHAR(4000) = ERROR_MESSAGE() + ' (LINE: ' + CONVERT(NVARCHAR(5), ERROR_LINE()) + ')'
	RAISERROR(@ERROR, 16,1) WITH NOWAIT;
END CATCH

COMMIT TRANSACTION
