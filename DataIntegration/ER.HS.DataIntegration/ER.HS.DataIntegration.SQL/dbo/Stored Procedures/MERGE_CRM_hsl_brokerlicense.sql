
CREATE PROCEDURE dbo.MERGE_CRM_hsl_brokerlicense

AS

/*
** ObjectName	 dbo.MERGE_CRM_hsl_brokerlicense
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_hsl_brokerlicense
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-03-04		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_hsl_brokerlicense AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'hsl_brokerlicense'

						UNION

						SELECT 'EntityId'		= hsl_brokerlicenseid
						FROM dbo.CRM_hsl_brokerlicense_CHANGES WITH (NOLOCK)
					) AS D
			ON A.hsl_brokerlicenseid = D.EntityId

	;

	INSERT INTO dbo.CRM_hsl_brokerlicense
	(
		[createdby],
		[createdon],
		[er_license],
		[er_lineofauthority],
		[er_profiletype],
		[er_profiletypename],
		[er_regedlicenseid],
		[er_regedprofileid],
		[er_regedprofileidname],
		[er_residentyn],
		[er_residentynname],
		[er_status],
		[er_statusname],
		[er_terminationdate],
		[hsl_brokerlicenseid],
		[hsl_effectivedate],
		[hsl_expirationdate],
		[hsl_licensenumber],
		[hsl_licensestateid],
		[hsl_licensestateidname],
		[hsl_name],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT	
		[createdby],
		[createdon],
		[er_license],
		[er_lineofauthority],
		[er_profiletype],
		[er_profiletypename],
		[er_regedlicenseid],
		[er_regedprofileid],
		[er_regedprofileidname],
		[er_residentyn],
		[er_residentynname],
		[er_status],
		[er_statusname],
		[er_terminationdate],
		[hsl_brokerlicenseid],
		[hsl_effectivedate],
		[hsl_expirationdate],
		[hsl_licensenumber],
		[hsl_licensestateid],
		[hsl_licensestateidname],
		[hsl_name],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	FROM dbo.CRM_hsl_brokerlicense_CHANGES WITH (NOLOCK)

END