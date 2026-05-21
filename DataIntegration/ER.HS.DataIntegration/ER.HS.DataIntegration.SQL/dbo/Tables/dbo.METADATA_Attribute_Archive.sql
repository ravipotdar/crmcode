CREATE TABLE dbo.METADATA_Attribute_Archive
(
	Entity				NVARCHAR(255),
	EntityLabel			NVARCHAR(255),
	ObjectTypeCode		INT,
	Field				NVARCHAR(255),
	FieldLabel			NVARCHAR(255),
	DataType			NVARCHAR(255),
	[MaxLength]			INT,
	[Precision]			INT,
	MaxValue			BIGINT,
	AttributeOf			NVARCHAR(255),
	PrimaryName			BIT,
	PrimaryKey			BIT,
	Picklist			BIT,
	[Lookup]			BIT,
	CustomField			BIT,
	RequiredLevel		NVARCHAR(255),
	RunDate				DATETIME
)
GO