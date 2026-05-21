
CREATE PROCEDURE dbo.SRC_ERC_MERGE_connection

AS

/*
** ObjectName	 dbo.SRC_ERC_MERGE_connection
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC SRC_ERC_MERGE_connection
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2024-12-23		HS.elabashosky		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.SRC_ERC_connection AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'SRC_ERC_connection'

						UNION

						SELECT 'EntityId'		= connectionid
						FROM dbo.SRC_ERC_connection_CHANGES WITH (NOLOCK)
					) AS D
			ON A.connectionid = D.EntityId

	;

	INSERT INTO dbo.SRC_ERC_connection
	(
	[connectionid]			
,[createdby]						
,[createdon]						
,[description]					
,[effectiveend]					
,[effectivestart]				
,[ismaster]						
,[ismastername]					
,[name]							
,[ownerid]						
,[owneridname]					
,[owneridtype]					
,[record1id]						
,[record1idname]					
,[record1idobjecttypecode]		
,[record1objecttypecode]			
,[record1objecttypecodename]		
,[record1roleid]					
,[record1roleidname]				
,[record2id]						
,[record2idname]					
,[record2idobjecttypecode]		
,[record2objecttypecode]			
,[record2objecttypecodename]		
,[record2roleid]					
,[record2roleidname]				
,[relatedconnectionid]			
,[statecode]						
,[statuscode]			
	)
	SELECT		[connectionid]			
,[createdby]						
,[createdon]						
,[description]					
,[effectiveend]					
,[effectivestart]				
,[ismaster]						
,[ismastername]					
,[name]							
,[ownerid]						
,[owneridname]					
,[owneridtype]					
,[record1id]						
,[record1idname]					
,[record1idobjecttypecode]		
,[record1objecttypecode]			
,[record1objecttypecodename]		
,[record1roleid]					
,[record1roleidname]				
,[record2id]						
,[record2idname]					
,[record2idobjecttypecode]		
,[record2objecttypecode]			
,[record2objecttypecodename]		
,[record2roleid]					
,[record2roleidname]				
,[relatedconnectionid]			
,[statecode]						
,[statuscode]		
	FROM dbo.SRC_ERC_connection_CHANGES WITH (NOLOCK)

END