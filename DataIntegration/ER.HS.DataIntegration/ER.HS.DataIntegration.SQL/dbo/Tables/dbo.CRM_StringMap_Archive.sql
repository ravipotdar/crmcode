CREATE TABLE dbo.CRM_StringMap_Archive
(
	StringMapId				UNIQUEIDENTIFIER,
	ObjectTypeCode			NVARCHAR(64),
	ObjectTypeCodeName		NVARCHAR(255),
	AttributeName			NVARCHAR(128),
	AttributeValue			INT,
	DisplayOrder			INT,
	[LangId]				INT,
	[Value]					NVARCHAR(4000),
	RunDate					DATETIME
)
GO