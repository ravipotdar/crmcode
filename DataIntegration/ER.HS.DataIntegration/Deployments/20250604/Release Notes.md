- [Change Plan](#change-plan)
  - [Staging Database Change](#staging-database-change)
  - [SSIS ISPAC Deployment](#ssis-ispac-deployment)
  - [SSIS Evironment Configuration](#ssis-evironment-configuration)
  - [SQL Server Agent Job Creation](#sql-server-agent-job-creation)
- [Impact](#impact)
- [Backout](#backout)
- [Test Plan](#test-plan)


# Change Plan
## Staging Database Change
1. Using SSMS, Connect to `SQLIPSQ102,11427`
2. Open a new query window and switch to the `USI_CRM_Staging_ER_Int`  database
3. Set the query window to [**SQLCMD Mode**](https://learn.microsoft.com/en-us/sql/tools/sqlcmd/edit-sqlcmd-scripts-query-editor?view=sql-server-ver17#enable-sqlcmd-scripting-in-query-editor)
4. Load and execute the the `SQL_ChangeScript_20250521.sql` script.


## SSIS ISPAC Deployment
1. Using SSMS, connect to `USI-SQIS-P20,11427`
2. Open the SSISDB catalog and create a folder called `ERCCrmIntegration`
3. Give read/execute access the `usii\svc-ercrm-inssis` service account 
   1. Right Click the `ERCCrmIntegration` folder and select Properties
   2. select Permissions and then click browse to add the `usii\svc-ercrm-inssis-prd` service account
   3. grant `READ`, `EXECUTE OBJECT` , and `READ OBJECT`
4. Deploy ISPAC
    1. Expand the `ERCCrmIntegration` folder and right click `Projects` and select `Deploy Project...`
    2. Select the provided  `ER.HS.DataIntegration.ispac` file as the source.
    3. Then select **SSIS in Sql Server** for the Deployment Target.
    4. Check the server name and the click 'Connect'
    5. The project path should default to `/SSISDB/ERCCrmIntegration/ER.HS.DataMigration.SSIS`  then click **Next** and then **Deploy**

## SSIS Evironment Configuration
1. Edit the `SSIS_Environment_EnvironmentVariables_Configuration.sql` file and replace the xxxxxx's with the secrect from PasswordState for ER-DataIntegration 
2. Using SSMS, connect to `USI-SQIS-P20,11427`
3. Open a new query window and execute the ***updated*** `SSIS_Environment_EnvironmentVariables_Configuration.sql` script.

NOTE: The parameters at the top of the script can be updated and the script executed a second time if you need to modify any of the environment settings. 

## SQL Server Agent Job Creation
1. Using SSMS, connect to `USI-SQIS-P20,11427`
2. Open a query window connected to the `SSISDB` databasse
3. Execute the `SQL_Server_Agent_Job_RegEd.sql` script.

# Impact
This is a Data Integration for Emerson Rogers CRM.  Many of the integration are not ready yet.  The RegEd integration has been completed and starting June 2nd RegEd will start providing data files to be processed.    

# Backout
Disable the SQL Server Agent job named `ERC.Crm.Integration.RegEd` on `USI-SQIS-P20,11427`

# Test Plan
Execute the SQL Server Agent job named `ERC.Crm.Integration.RegEd` on `USI-SQIS-P20,11427`   

From the SSIS Catalog on `USI-SQIS-P20,11427`,  Run the the All Execution reports from the `ERCCrmIntegration` folder to see if it finished and if there were any errors. 

If there are files to be processeed in `\\usii.com\files\Data\Wholesale\Enterprise\CRMInbound\RegEd`  they will be processed and moved into the `.\Archive`  NOTE:  the first 2 data files provided by RegEd will be large and will take a long time to process.   You can Check CRM to see if new RegEd Profile records are being created.

From the `SQLIPSQ102,11427` sql server you can run the following queries to see if there are any errors
```sql
select top 100 * from USI_CRM_Staging_ER_Int.dbo.LOG_DataHeader dh order by dh.StartTime desc
select top 100  * from USI_CRM_Staging_ER_Int.dbo.LOG_DataError de order by de.ErrorDate desc

select * from USI_CRM_Staging_ER_Int.dbo.STG_er_regedprofile where RowAction not in ('SUCCESS_INSERT', 'SKIP', 'SUCCESS_UPDATE')
select * from USI_CRM_Staging_ER_Int.dbo.STG_er_carrierappointment  where RowAction not in ('SUCCESS_INSERT', 'SKIP', 'SUCCESS_UPDATE', 'SUCCESS_DELETE')
select * from USI_CRM_Staging_ER_Int.dbo.STG_hsl_brokerlicense where RowAction not in ('SUCCESS_INSERT', 'SKIP', 'SUCCESS_UPDATE', 'SUCCESS_DELETE')
```
