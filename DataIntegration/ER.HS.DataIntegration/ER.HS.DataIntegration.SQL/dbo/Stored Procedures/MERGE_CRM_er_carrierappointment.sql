
CREATE PROCEDURE [dbo].[MERGE_CRM_er_carrierappointment]

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_carrierappointment
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_carrierappointment
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-03-06		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_carrierappointment AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_carrierappointment'

						UNION

						SELECT 'EntityId'		= er_carrierappointmentid
						FROM dbo.CRM_er_carrierappointment_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_carrierappointmentid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_carrierappointment
	(
		[createdby],
		[createdon],
		[er_carrierappointmentid],
		[er_effectivedate],
		[er_lineofauthority],
		[er_name],
		[er_profiletype],
		[er_profiletypename],
		[er_regedappointmentid],
		[er_regedcarrieraccountid],
		[er_regedcarrieraccountidname],
		[er_regedcarrierid],
		[er_regedprofileid],
		[er_regedprofileidname],
		[er_renewaldate],
		[er_requestdate],
		[er_stateid],
		[er_stateidname],
		[er_status],
		[er_statusname],
		[er_terminationdate],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT	[createdby],
			[createdon],
			[er_carrierappointmentid],
			[er_effectivedate],
			[er_lineofauthority],
			[er_name],
			[er_profiletype],
			[er_profiletypename],
			[er_regedappointmentid],
			[er_regedcarrieraccountid],
			[er_regedcarrieraccountidname],
			[er_regedcarrierid],
			[er_regedprofileid],
			[er_regedprofileidname],
			[er_renewaldate],
			[er_requestdate],
			[er_stateid],
			[er_stateidname],
			[er_status],
			[er_statusname],
			[er_terminationdate],
			[modifiedby],
			[modifiedon],
			[ownerid],
			[owneridtype],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_er_carrierappointment_CHANGES WITH (NOLOCK)

END