CREATE VIEW dbo.VW_DataType

AS

SELECT DISTINCT	'CRMDataType'			= DataType,
				'SQLDataType'			= CASE
											WHEN DataType IN ('Lookup', 'Uniqueidentifier', 'customer', 'Owner') THEN 'UNIQUEIDENTIFIER'
											WHEN DataType IN ('State', 'Status', 'Integer', 'Picklist') THEN 'INT'
											WHEN DataType IN ('PartyList', 'Memo') THEN 'NVARCHAR(MAX)'
											WHEN DataType IN ('ManagedProperty', 'Virtual') THEN 'NVARCHAR(255)'
											WHEN DataType = 'Image' then 'VARBINARY(MAX)'
											WHEN DataType = 'Boolean' THEN 'BIT'
											WHEN DataType = 'Double' THEN 'FLOAT'
											WHEN DataType = 'EntityName' THEN 'NVARCHAR(64)'
											WHEN DataType = 'MultiSelectPicklist' THEN 'NVARCHAR(4000)'
											WHEN DataType = 'String' THEN 'NVARCHAR'
											ELSE UPPER(DataType)
										END
FROM dbo.METADATA_Attribute WITH (NOLOCK)