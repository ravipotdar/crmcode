CREATE TABLE [dbo].[STG_account_association_FAILURE] (
    [RowId]           UNIQUEIDENTIFIER NULL,
    [RunDate]         DATETIME         NULL,
    [ErrorCode]       INT              NULL,
    [ErrorColumn]     INT              NULL,
    [CrmErrorMessage] NVARCHAR (3000)  NULL
);

