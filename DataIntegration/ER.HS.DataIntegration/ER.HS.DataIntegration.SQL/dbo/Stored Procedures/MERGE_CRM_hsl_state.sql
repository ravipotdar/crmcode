 

CREATE PROCEDURE dbo.MERGE_CRM_hsl_state

AS

/*
** ObjectName	 dbo.MERGE_CRM_hsl_state
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_hsl_state
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-21		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_hsl_state AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'hsl_state'

						UNION

						SELECT 'EntityId'		= hsl_stateid
						FROM dbo.CRM_hsl_state_CHANGES WITH (NOLOCK)
					) AS D
			ON A.hsl_stateid = D.EntityId

	;

	INSERT INTO dbo.CRM_hsl_state
	(
		[createdby],
		[createdon],
		[er_territory],
		[er_territoryname],
		[hsl_abbreviation],
		[hsl_name],
		[hsl_primaryname],
		[hsl_stateid],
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
			[er_territory],
			[er_territoryname],
			[hsl_abbreviation],
			[hsl_name],
			[hsl_primaryname],
			[hsl_stateid],
			[modifiedby],
			[modifiedon],
			[ownerid],
			[owneridtype],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_hsl_state_CHANGES WITH (NOLOCK)

END