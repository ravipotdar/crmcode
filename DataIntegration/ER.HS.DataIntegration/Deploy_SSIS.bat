@echo off
REM DB deployment is not needed, in fact if you run this you may loose WIP changes on the database
REM deploy.bat "DC1-SQDW-D01,11427"  "USI_CRM_Staging_ER_Int"


REM -------------------------------------------------------------------------------------------------------------------
REM I was never able to get the ISDeploymentWizard to deploy the project from my machine, it always failed on when trying to update the proection level.
REM we saw this problem in the past and it was related to version of kingswayssoft/SSMS, but this time I was unable to resolve.
REM -------------------------------------------------------------------------------------------------------------------
set iswiz="C:\Program Files\Microsoft Visual Studio\2022\Enterprise\Common7\IDE\CommonExtensions\Microsoft\SSIS\170\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files\Microsoft SQL Server Management Studio 22\Release\Common7\IDE\CommonExtensions\Microsoft\SSIS\170\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files\Microsoft SQL Server Management Studio 21\Release\Common7\IDE\CommonExtensions\Microsoft\SSIS\170\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files (x86)\Microsoft SQL Server Management Studio 18\Common7\IDE\CommonExtensions\Microsoft\SSIS\150\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files (x86)\Microsoft SQL Server Management Studio 19\Common7\IDE\CommonExtensions\Microsoft\SSIS\160\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files (x86)\Microsoft SQL Server Management Studio 20\Common7\IDE\CommonExtensions\Microsoft\SSIS\160\Binn\ISDeploymentWizard.exe"
rem set iswiz="C:\Program Files (x86)\Microsoft SQL Server\140\DTS\Binn\ISDeploymentWizard.exe"


%iswiz% ^
  /ModelType:Project ^
  /SourcePath:"%~dp0ER.HS.DataIntegration.SSIS\bin\Development\ER.HS.DataIntegration.ispac" ^
  /DestinationServer:"USI-SQIS-D20,11427" ^
  /DestinationPath:"/SSISDB/ERCCrmIntegration/ER.HS.DataIntegration.SSIS" 

REM   /Silent 
 