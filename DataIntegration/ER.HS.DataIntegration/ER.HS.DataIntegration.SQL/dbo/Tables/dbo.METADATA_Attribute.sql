CREATE TABLE [dbo].[METADATA_Attribute] (
    [Entity]           NVARCHAR (255) NULL,
    [EntityLabel]      NVARCHAR (255) NULL,
    [ObjectTypeCode]   INT            NULL,
    [Field]            NVARCHAR (255) NULL,
    [FieldLabel]       NVARCHAR (255) NULL,
    [DataType]         NVARCHAR (255) NULL,
    [MaxLength]        INT            NULL,
    [Precision]        INT            NULL,
    [MaxValue]         BIGINT         NULL,
    [AttributeOf]      NVARCHAR (255) NULL,
    [PrimaryName]      BIT            NULL,
    [PrimaryKey]       BIT            NULL,
    [Picklist]         BIT            NULL,
    [Lookup]           BIT            NULL,
    [CustomField]      BIT            NULL,
    [RequiredLevel]    NVARCHAR (255) NULL,
    [RunDate]          DATETIME       DEFAULT (getdate()) NULL,
    [IsValidForCreate] BIT            NULL,
    [IsValidForUpdate] BIT            NULL,
    [SchemaName]       NVARCHAR (255) NULL
);


GO


GO