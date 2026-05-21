DROP PROCEDURE IF EXISTS dbo.MERGE_CRM_####ENTITY NAME#####
GO

SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO

CREATE PROCEDURE dbo.MERGE_CRM_####ENTITY NAME#####

AS

/*
** ObjectName	 dbo.MERGE_CRM_####ENTITY NAME#####
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_####ENTITY NAME#####
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** ####Date#####	####Dev Name#####		Initial Creation
*/

BEGIN
	
	DELETE A
	FROM dbo.CRM_####ENTITY NAME##### AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = '####ENTITY NAME#####'

						UNION

						SELECT 'EntityId'		= ####PRIMARY ID OF ENTITY####
						FROM dbo.CRM_####ENTITY NAME#####_CHANGES WITH (NOLOCK)
					) AS D
			ON A.####PRIMARY ID OF ENTITY#### = D.EntityId

	;

	INSERT INTO dbo.CRM_####ENTITY NAME##### 
	(
		####FIELD####,
		--####ADD ALL FIELDS
	)
	SELECT	####FIELD####,
			--####ADD ALL FIELDS
	FROM dbo.CRM_####ENTITY NAME#####_CHANGES WITH (NOLOCK)


END

GO


