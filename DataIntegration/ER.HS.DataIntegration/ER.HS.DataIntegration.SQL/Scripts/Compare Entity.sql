--Compare Entity
;
WITH CTE_New AS
(
	SELECT	'EntityName'			= EntityName,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'PrimaryKeyFieldName'	= PrimaryKeyFieldName,
			'PrimaryFieldName'		= PrimaryFieldName,
			'IsActivity'			= IsActivity,
			'IsIntersect'			= IsIntersect
	FROM dbo.METADATA_Entity WITH (NOLOCK)

	EXCEPT

	SELECT	'EntityName'			= EntityName,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'PrimaryKeyFieldName'	= PrimaryKeyFieldName,
			'PrimaryFieldName'		= PrimaryFieldName,
			'IsActivity'			= IsActivity,
			'IsIntersect'			= IsIntersect
	FROM dbo.METADATA_Entity_Archive WITH (NOLOCK)
	WHERE RunDate = (SELECT MAX(RunDate) FROM dbo.METADATA_Entity_Archive WITH (NOLOCK))
),
CTE_Archive AS 
(
	SELECT	'EntityName'			= EntityName,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'PrimaryKeyFieldName'	= PrimaryKeyFieldName,
			'PrimaryFieldName'		= PrimaryFieldName,
			'IsActivity'			= IsActivity,
			'IsIntersect'			= IsIntersect
	FROM dbo.METADATA_Entity_Archive WITH (NOLOCK)
	WHERE RunDate = (SELECT MAX(RunDate) FROM dbo.METADATA_Entity_Archive WITH (NOLOCK))

	EXCEPT

	SELECT	'EntityName'			= EntityName,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'PrimaryKeyFieldName'	= PrimaryKeyFieldName,
			'PrimaryFieldName'		= PrimaryFieldName,
			'IsActivity'			= IsActivity,
			'IsIntersect'			= IsIntersect
	FROM dbo.METADATA_Entity WITH (NOLOCK)
)
SELECT '##STATUS##'						= CAST(
												CASE
													WHEN A.EntityName IS NULL THEN 'NEW'
													WHEN N.EntityName IS NULL THEN 'DELETED'
													ELSE 'CHANGED'
												END
												AS NVARCHAR(200)
											),
		'EntityName'					= N.EntityName,
		'EntityLabel'					= N.EntityLabel,
		'ObjectTypeCode'				= CAST(N.ObjectTypeCode AS INT),
		'PrimaryKeyFieldName'			= N.PrimaryKeyFieldName,
		'PrimaryFieldName'				= N.PrimaryFieldName,
		'IsActivity'					= CAST(N.IsActivity AS INT),
		'IsIntersect'					= CAST(N.IsIntersect AS INT),
		'LastWeek_EntityName'			= A.EntityName,
		'LastWeek_EntityLabel'			= A.EntityLabel,
		'LastWeek_ObjectTypeCode'		= CAST(A.ObjectTypeCode AS INT),
		'LastWeek_PrimaryKeyFieldName'	= A.PrimaryKeyFieldName,
		'LastWeek_PrimaryFieldName'		= A.PrimaryFieldName,
		'LastWeek_IsActivity'			= CAST(A.IsActivity AS INT),
		'LastWeek_IsIntersect'			= CAST(A.IsIntersect AS INT)
FROM CTE_New AS N
	FULL OUTER JOIN CTE_Archive AS A
		ON N.EntityName = A.EntityName
ORDER BY 1