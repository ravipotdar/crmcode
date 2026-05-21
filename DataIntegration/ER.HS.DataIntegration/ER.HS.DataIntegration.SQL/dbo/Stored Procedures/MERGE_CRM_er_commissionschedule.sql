
CREATE PROCEDURE dbo.MERGE_CRM_er_commissionschedule

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_commissionschedule
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_commissionschedule
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-17		HS.Elabashosky		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_commissionschedule AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_commissionschedule'

						UNION

						SELECT 'EntityId'		= er_commissionscheduleid
						FROM dbo.CRM_er_commissionschedule_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_commissionscheduleid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_commissionschedule
	(
		[er_comm_code_id],
		[er_commissionscheduleid],
		[er_commissiontype],
		[er_commissiontypename],
		[er_name],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT
			[er_comm_code_id],
			[er_commissionscheduleid],
			[er_commissiontype],
			[er_commissiontypename],
			[er_name],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_er_commissionschedule_CHANGES WITH (NOLOCK)

END