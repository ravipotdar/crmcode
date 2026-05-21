CREATE TABLE [dbo].[STG_account_association] (
    [HeaderId]                    UNIQUEIDENTIFIER NULL,
    [LogId]                       UNIQUEIDENTIFIER NULL,
    [RowId]                       UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [accountid]                   UNIQUEIDENTIFIER NULL,
    [er_AccountTypeChoice]        INT              NULL,
    [er_AssociationCometId]       NVARCHAR (100)   NULL,
    [er_comet_associationAcronym] NVARCHAR (100)   NULL,
    [er_COMETAssociationName]     NVARCHAR (200)   NULL,
    [name]                        NVARCHAR (160)   NULL,
    [StateCode]                   INT              NULL,
    [StatusCode]                  INT              NULL,
    [RunDate]                     DATETIME         NULL,
    [RowAction]                   NVARCHAR (255)   NULL,
    [Error]                       NVARCHAR (MAX)   NULL,
    [SourceId]                    NVARCHAR (255)   NULL,
    [SourceName]                  NVARCHAR (255)   NULL
);

