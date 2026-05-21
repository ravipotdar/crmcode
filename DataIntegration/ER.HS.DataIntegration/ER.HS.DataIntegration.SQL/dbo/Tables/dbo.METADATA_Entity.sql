CREATE TABLE dbo.METADATA_Entity
(
	EntityName				NVARCHAR(255),
	EntityLabel				NVARCHAR(255),
	ObjectTypeCode			INT,
	PrimaryKeyFieldName		NVARCHAR(255),
	PrimaryFieldName		NVARCHAR(255),
	IsActivity				BIT,
	IsIntersect				BIT,
	RunDate					DATETIME
) 
GO

ALTER TABLE dbo.METADATA_Entity ADD DEFAULT (GETDATE()) FOR RunDate
GO