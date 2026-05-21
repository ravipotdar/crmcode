- [Change Plan](#change-plan)
  - [Staging Database Change](#staging-database-change)
  - [SSIS ISPAC Deployment](#ssis-ispac-deployment)
- [Impact](#impact)
- [Backout](#backout)
- [Test Plan](#test-plan)


# Change Plan
## Staging Database Change
1. Using SSMS, Connect to `SQLIPSQ102,11427`
2. Open a new query window and switch to the `USI_CRM_Staging_ER_Int`  database
3. Set the query window to [**SQLCMD Mode**](https://learn.microsoft.com/en-us/sql/tools/sqlcmd/edit-sqlcmd-scripts-query-editor?view=sql-server-ver17#enable-sqlcmd-scripting-in-query-editor)
4. Load and execute the the `SQL_ChangeScript_202500807.sql` script.


## SSIS ISPAC Deployment
**IMPORTANT** the version of Kingswaysoft's SSIS Integration Toolkit for Microsoft Dynamics 365 needs to be the same for Development, **Deployment**, and Server.  Reference -> https://stackoverflow.com/a/72604487/6522

At this time, SSIS server have version 21.1, and you MSUT have this version installed on the machine doing the deployment.  This will also require you to use **SSMS v18**.

1. Using SSMS v18, connect to `USI-SQIS-P20,11427`
4. Deploy ISPAC
    1. Expand the `ERCCrmIntegration` folder and right click `Projects` and select `Deploy Project...`
    2. Select the provided  `ER.HS.DataIntegration.ispac` file as the source.
    4. Then select **SSIS in Sql Server** for the Deployment Target.
    5. Check the server name and the click 'Connect'
    6. The project path should default to `/SSISDB/ERCCrmIntegration/ER.HS.DataIntegration.SSIS`  then click **Next** and then **Deploy**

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
