CREATE TABLE [dbo].[STG_er_commissionschedule] (
    [HeaderId]                UNIQUEIDENTIFIER NULL,
    [LogId]                   UNIQUEIDENTIFIER NULL,
    [RowId]                   UNIQUEIDENTIFIER CONSTRAINT [DF__STG_er_co__RowId__02084FDA] DEFAULT (newsequentialid()) NULL,
    [er_commissionscheduleid] UNIQUEIDENTIFIER NULL,
    [er_Comm_Code_Id]         NVARCHAR (100)   NULL,
    [er_CommissionType]       INT              NULL,
    [er_Name]                 NVARCHAR (250)   NULL,
    [RunDate]                 DATETIME         NULL,
    [RowAction]               NVARCHAR (255)   NULL,
    [Error]                   NVARCHAR (MAX)   NULL,
    [SourceId]                NVARCHAR (255)   NULL,
    [SourceName]              NVARCHAR (255)   NULL
);

