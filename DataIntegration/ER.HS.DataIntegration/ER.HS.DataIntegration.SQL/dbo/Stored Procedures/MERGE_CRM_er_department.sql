
CREATE PROCEDURE dbo.MERGE_CRM_er_department

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_department
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_department
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-07-10		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_department AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_department'

						UNION

						SELECT 'EntityId'		= er_departmentid
						FROM dbo.CRM_er_department_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_departmentid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_department
	(
		[createdby],
		[createdon],
		[er_branch],
		[er_branchname],
		[er_departmentid],
		[er_dept_type],
		[er_name],
		[modifiedby],
		[modifiedon],
		[overriddencreatedon],
		[ownerid],
		[owneridname],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT	[createdby],
			[createdon],
			[er_branch],
			[er_branchname],
			[er_departmentid],
			[er_dept_type],
			[er_name],
			[modifiedby],
			[modifiedon],
			[overriddencreatedon],
			[ownerid],
			[owneridname],
			[owneridtype],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_er_department_CHANGES WITH (NOLOCK)

END