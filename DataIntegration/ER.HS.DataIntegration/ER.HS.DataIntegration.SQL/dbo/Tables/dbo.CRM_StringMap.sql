CREATE TABLE dbo.CRM_StringMap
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

ALTER TABLE dbo.CRM_StringMap ADD DEFAULT (GETDATE()) FOR RunDate
GO