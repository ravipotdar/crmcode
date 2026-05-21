--Compare Attributes
DECLARE @LastAttributeArchive DateTime = (select MAX (rundate) from METADATA_Attribute_Archive)
DECLARE @CurrentAttribute DateTime = (select MAX (rundate) from METADATA_Attribute)
SELECT ' Comparing Archive from '  + CONVERT(VARCHAR, @LastAttributeArchive, 101)  +  ' to current attributes as of ' + CONVERT(VARCHAR, @CurrentAttribute, 101)
PRINT ' Comparing Archive from '  + CONVERT(VARCHAR, @LastAttributeArchive, 101)  +  ' to current attributes as of ' + CONVERT(VARCHAR, @CurrentAttribute, 101)
;
WITH CTE_New AS
(
	SELECT	'Entity'				= Entity,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'Field'					= Field,
			'FieldLabel'			= FieldLabel,
			'DataType'				= DataType,
			'MaxLength'				= [MaxLength],
			'Precision'				= [Precision],
			'MaxValue'				= MaxValue,
			'AttributeOf'			= AttributeOf,
			'PrimaryName'			= PrimaryName,
			'PrimaryKey'			= PrimaryKey,
			'Picklist'				= Picklist,
			'Lookup'				= [Lookup],
			'CustomField'			= CustomField
	FROM dbo.METADATA_Attribute WITH (NOLOCK)

	EXCEPT

	SELECT	'Entity'				= Entity,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'Field'					= Field,
			'FieldLabel'			= FieldLabel,
			'DataType'				= DataType,
			'MaxLength'				= [MaxLength],
			'Precision'				= [Precision],
			'MaxValue'				= MaxValue,
			'AttributeOf'			= AttributeOf,
			'PrimaryName'			= PrimaryName,
			'PrimaryKey'			= PrimaryKey,
			'Picklist'				= Picklist,
			'Lookup'				= [Lookup],
			'CustomField'			= CustomField
	FROM dbo.METADATA_Attribute_Archive WITH (NOLOCK)
	WHERE RunDate = @LastAttributeArchive
),
CTE_Archive AS 
(
	SELECT	'Entity'				= Entity,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'Field'					= Field,
			'FieldLabel'			= FieldLabel,
			'DataType'				= DataType,
			'MaxLength'				= [MaxLength],
			'Precision'				= [Precision],
			'MaxValue'				= MaxValue,
			'AttributeOf'			= AttributeOf,
			'PrimaryName'			= PrimaryName,
			'PrimaryKey'			= PrimaryKey,
			'Picklist'				= Picklist,
			'Lookup'				= [Lookup],
			'CustomField'			= CustomField
	FROM dbo.METADATA_Attribute_Archive WITH (NOLOCK)
	WHERE RunDate = @LastAttributeArchive

	EXCEPT

	SELECT	'Entity'				= Entity,
			'EntityLabel'			= EntityLabel,
			'ObjectTypeCode'		= ObjectTypeCode,
			'Field'					= Field,
			'FieldLabel'			= FieldLabel,
			'DataType'				= DataType,
			'MaxLength'				= [MaxLength],
			'Precision'				= [Precision],
			'MaxValue'				= MaxValue,
			'AttributeOf'			= AttributeOf,
			'PrimaryName'			= PrimaryName,
			'PrimaryKey'			= PrimaryKey,
			'Picklist'				= Picklist,
			'Lookup'				= [Lookup],
			'CustomField'			= CustomField
	FROM dbo.METADATA_Attribute WITH (NOLOCK)
)
SELECT '##STATUS##'						= CAST( 
												CASE
													WHEN A.Entity IS NULL THEN 'NEW'
													WHEN N.Entity IS NULL THEN 'DELETED'
													ELSE 'CHANGED'
												END
												AS NVARCHAR(200)
											),
		'Entity'						= N.Entity,
		'EntityLabel'					= N.EntityLabel,
		'ObjectTypeCode'				= CAST(N.ObjectTypeCode AS INT),
		'Field'							= N.Field,
		'FieldLabel'					= N.FieldLabel,
		'DataType'						= N.DataType,
		'MaxLength'						= N.[MaxLength],
		'Precision'						= N.[Precision],
		'MaxValue'						= N.MaxValue,
		'AttributeOf'					= N.AttributeOf,
		'PrimaryName'					= N.PrimaryName,
		'PrimaryKey'					= N.PrimaryKey,
		'Picklist'						= N.Picklist,
		'Lookup'						= N.[Lookup],
		'CustomField'					= N.CustomField,
		'LastWeek_Entity'				= A.Entity,
		'LastWeek_EntityLabel'			= A.EntityLabel,
		'LastWeek_ObjectTypeCode'		= A.ObjectTypeCode,
		'LastWeek_Field'				= A.Field,
		'LastWeek_FieldLabel'			= A.FieldLabel,
		'LastWeek_DataType'				= A.DataType,
		'LastWeek_MaxLength'			= A.[MaxLength],
		'LastWeek_Precision'			= A.[Precision],
		'LastWeek_MaxValue'				= A.MaxValue,
		'LastWeek_AttributeOf'			= A.AttributeOf,
		'LastWeek_PrimaryName'			= A.PrimaryName,
		'LastWeek_PrimaryKey'			= A.PrimaryKey,
		'LastWeek_Picklist'				= A.Picklist,
		'LastWeek_Lookup'				= A.[Lookup],
		'LastWeek_CustomField'			= A.CustomField
FROM CTE_New AS N
	FULL OUTER JOIN CTE_Archive AS A
		ON N.Entity = A.Entity
			AND N.Field = A.Field
ORDER BY 1, 2, 5, 17, 20