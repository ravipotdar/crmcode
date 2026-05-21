--Compare StringMap
;
WITH CTE_New AS
(
	SELECT	'StringMapId'			= StringMapId,
			'ObjectTypeCode'		= ObjectTypeCode,
			'ObjectTypeCodeName'	= ObjectTypeCodeName,
			'AttributeName'			= AttributeName,
			'AttributeValue'		= AttributeValue,
			'DisplayOrder'			= DisplayOrder,
			'LangId'				= [LangId],
			'Value'					= [Value]
	FROM dbo.CRM_StringMap WITH (NOLOCK)

	EXCEPT

	SELECT	'StringMapId'			= StringMapId,
			'ObjectTypeCode'		= ObjectTypeCode,
			'ObjectTypeCodeName'	= ObjectTypeCodeName,
			'AttributeName'			= AttributeName,
			'AttributeValue'		= AttributeValue,
			'DisplayOrder'			= DisplayOrder,
			'LangId'				= [LangId],
			'Value'					= [Value]
	FROM dbo.CRM_StringMap_Archive WITH (NOLOCK)
	WHERE RunDate = (SELECT MAX(RunDate) FROM dbo.CRM_StringMap_Archive WITH (NOLOCK))
),
CTE_Archive AS 
(
	SELECT	'StringMapId'			= StringMapId,
			'ObjectTypeCode'		= ObjectTypeCode,
			'ObjectTypeCodeName'	= ObjectTypeCodeName,
			'AttributeName'			= AttributeName,
			'AttributeValue'		= AttributeValue,
			'DisplayOrder'			= DisplayOrder,
			'LangId'				= [LangId],
			'Value'					= [Value]
	FROM dbo.CRM_StringMap_Archive WITH (NOLOCK)
	WHERE RunDate = (SELECT MAX(RunDate) FROM dbo.CRM_StringMap_Archive WITH (NOLOCK))

	EXCEPT

	SELECT	'StringMapId'			= StringMapId,
			'ObjectTypeCode'		= ObjectTypeCode,
			'ObjectTypeCodeName'	= ObjectTypeCodeName,
			'AttributeName'			= AttributeName,
			'AttributeValue'		= AttributeValue,
			'DisplayOrder'			= DisplayOrder,
			'LangId'				= [LangId],
			'Value'					= [Value]
	FROM dbo.CRM_StringMap WITH (NOLOCK)
)
SELECT '##STATUS##'						= CAST( 
												CASE
													WHEN A.StringMapId IS NULL THEN 'NEW'
													WHEN N.StringMapId IS NULL THEN 'DELETED'
													ELSE 'CHANGED'
												END
												AS NVARCHAR(200)
											),
		'StringMapId'					= N.StringMapId,
		'ObjectTypeCode'				= N.ObjectTypeCode,
		'ObjectTypeCodeName'			= N.ObjectTypeCodeName,
		'AttributeName'					= N.AttributeName,
		'AttributeValue'				= N.AttributeValue,
		'DisplayOrder'					= N.DisplayOrder,
		'LangId'						= N.[LangId],
		'Value'							= N.[Value],
		'LastWeek_StringMapId'			= A.StringMapId,
		'LastWeek_ObjectTypeCode'		= A.ObjectTypeCode,
		'LastWeek_ObjectTypeCodeName'	= A.ObjectTypeCodeName,
		'LastWeek_AttributeName'		= A.AttributeName,
		'LastWeek_AttributeValue'		= A.AttributeValue,
		'LastWeek_DisplayOrder'			= A.DisplayOrder,
		'LastWeek_LangId'				= A.[LangId],
		'LastWeek_Value'				= A.[Value]
FROM CTE_New AS N
	FULL OUTER JOIN CTE_Archive AS A
		ON A.StringMapId = N.StringMapId
ORDER BY 1, 3, 5, 11, 13