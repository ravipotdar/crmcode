CREATE VIEW dbo.VW_Owner

AS

	SELECT	'OwnerId'				= SystemUserId,
			'OwnerIdName'			= FullName,
			'OwnerIdType'			= 'systemuser'
	FROM dbo.CRM_SystemUser WITH (NOLOCK)

	UNION

	SELECT	'OwnerId'				= TeamId,
			'OwnerIdName'			= Name,
			'OwnerIdType'			= 'team'
	FROM dbo.CRM_Team WITH (NOLOCK)