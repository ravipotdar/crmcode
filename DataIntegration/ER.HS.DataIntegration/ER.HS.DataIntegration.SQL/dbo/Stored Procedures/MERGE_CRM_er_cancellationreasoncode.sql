
CREATE PROCEDURE [dbo].[MERGE_CRM_er_cancellationreasoncode]

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_cancellationreasoncode
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_cancellationreasoncode
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-03		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_cancellationreasoncode AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_cancellationreasoncode'

						UNION

						SELECT 'EntityId'		= er_cancellationreasoncodeid
						FROM dbo.CRM_er_cancellationreasoncode_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_cancellationreasoncodeid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_cancellationreasoncode
	(
		[createdby],
		[createdon],
		[er_cancellationreasoncodeid],
		[er_code],
		[er_name],
		[er_type],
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
			[er_cancellationreasoncodeid],
			[er_code],
			[er_name],
			[er_type],
			[modifiedby],
			[modifiedon],
			[ownerid],
			[owneridtype],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_er_cancellationreasoncode_CHANGES WITH (NOLOCK)

END