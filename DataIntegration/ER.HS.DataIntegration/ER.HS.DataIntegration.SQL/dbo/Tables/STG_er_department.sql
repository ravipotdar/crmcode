CREATE TABLE [dbo].[STG_er_department] (
    [HeaderId]        UNIQUEIDENTIFIER NULL,
    [LogId]           UNIQUEIDENTIFIER NULL,
    [RowId]           UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_Branch]       INT              NULL,
    [er_DepartmentId] UNIQUEIDENTIFIER NULL,
    [er_Dept_Type]    NVARCHAR (100)   NULL,
    [er_Name]         NVARCHAR (850)   NULL,
    [RunDate]         DATETIME         NULL,
    [RowAction]       NVARCHAR (255)   NULL,
    [Error]           NVARCHAR (MAX)   NULL,
    [SourceId]        NVARCHAR (255)   NULL,
    [SourceName]      NVARCHAR (255)   NULL
);

