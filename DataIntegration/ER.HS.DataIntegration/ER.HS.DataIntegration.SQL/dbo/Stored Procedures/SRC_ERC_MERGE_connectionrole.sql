
CREATE PROCEDURE dbo.SRC_ERC_MERGE_connectionrole

AS

/*
** ObjectName	 dbo.SRC_ERC_MERGE_connectionrole
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC SRC_ERC_MERGE_connectionrole
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2024-12-23		HS.elabashosky		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.SRC_ERC_connectionrole AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'SRC_ERC_connectionrole'

						UNION

						SELECT 'EntityId'		= connectionroleid
						FROM dbo.SRC_ERC_connectionrole_CHANGES WITH (NOLOCK)
					) AS D
			ON A.connectionroleid = D.EntityId

	;

	INSERT INTO dbo.SRC_ERC_connectionrole
	(
			[category]				
,	[categoryname]					
,	[connectionroleid]				
,	[connectionroleidunique]		
,	[description]					
,	[name]							
,	[statecode]						
,	[statecodename]					
,	[statuscode]					
,	[statuscodename]				
	)
	SELECT	[category]				
,	[categoryname]					
,	[connectionroleid]				
,	[connectionroleidunique]		
,	[description]					
,	[name]							
,	[statecode]						
,	[statecodename]					
,	[statuscode]					
,	[statuscodename]				
	FROM dbo.SRC_ERC_connectionrole_CHANGES WITH (NOLOCK)

END