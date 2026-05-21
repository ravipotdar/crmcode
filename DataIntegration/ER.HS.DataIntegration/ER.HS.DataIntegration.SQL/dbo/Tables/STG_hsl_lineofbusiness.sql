CREATE TABLE [dbo].[STG_hsl_lineofbusiness] (
    [HeaderId]             UNIQUEIDENTIFIER NULL,
    [LogId]                UNIQUEIDENTIFIER NULL,
    [RowId]                UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_InsType]           NVARCHAR (2)     NULL,
    [hsl_lineofbusinessid] UNIQUEIDENTIFIER NULL,
    [hsl_name]             NVARCHAR (100)   NULL,
    [RunDate]              DATETIME         NULL,
    [RowAction]            NVARCHAR (255)   NULL,
    [Error]                NVARCHAR (MAX)   NULL,
    [SourceId]             NVARCHAR (255)   NULL,
    [SourceName]           NVARCHAR (255)   NULL
);

