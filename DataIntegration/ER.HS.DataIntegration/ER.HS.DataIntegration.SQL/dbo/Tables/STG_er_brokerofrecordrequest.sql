CREATE TABLE [dbo].[STG_er_brokerofrecordrequest] (
    [HeaderId]                   UNIQUEIDENTIFIER NULL,
    [LogId]                      UNIQUEIDENTIFIER NULL,
    [RowId]                      UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_brokerofrecordrequestid] UNIQUEIDENTIFIER NULL,
    [newgroupid]                 UNIQUEIDENTIFIER NULL,
    [statecode]                  INT              NULL,
    [statuscode]                 INT              NULL,
    [RunDate]                    DATETIME         NULL,
    [RowAction]                  NVARCHAR (255)   NULL,
    [Error]                      NVARCHAR (MAX)   NULL,
    [SourceId]                   NVARCHAR (255)   NULL,
    [SourceName]                 NVARCHAR (255)   NULL
);

