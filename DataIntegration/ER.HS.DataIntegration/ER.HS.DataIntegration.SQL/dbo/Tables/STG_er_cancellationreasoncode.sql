CREATE TABLE [dbo].[STG_er_cancellationreasoncode] (
    [HeaderId]                    UNIQUEIDENTIFIER NULL,
    [LogId]                       UNIQUEIDENTIFIER NULL,
    [RowId]                       UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_cancellationreasoncodeid] UNIQUEIDENTIFIER NULL,
    [er_code]                     NVARCHAR (5)     NULL,
    [er_name]                     NVARCHAR (100)   NULL,
    [er_type]                     NVARCHAR (50)    NULL,
    [RunDate]                     DATETIME         NULL,
    [RowAction]                   NVARCHAR (255)   NULL,
    [Error]                       NVARCHAR (MAX)   NULL,
    [SourceId]                    NVARCHAR (255)   NULL,
    [SourceName]                  NVARCHAR (255)   NULL
);

