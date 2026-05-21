CREATE TABLE dbo.DATA_Mapping
(
    CRM_Entity_Name			NVARCHAR(255),
    CRM_Schema_Name			NVARCHAR(255),
    CRM_Type				NVARCHAR(255),
    CRM_Length				NVARCHAR(255),
    SOURCE_Table			NVARCHAR(255),
    SOURCE_Column			NVARCHAR(255),
    SOURCE_Type				NVARCHAR(255),
    SOURCE_Length			NVARCHAR(255),
    Logic					NVARCHAR(255),
    Comments				NVARCHAR(255),
    Migrate					NVARCHAR(255),
    Config					NVARCHAR(255)
)
GO