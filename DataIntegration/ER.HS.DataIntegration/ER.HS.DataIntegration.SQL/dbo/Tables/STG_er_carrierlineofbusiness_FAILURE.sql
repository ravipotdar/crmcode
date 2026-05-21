CREATE TABLE [dbo].[STG_er_carrierlineofbusiness_FAILURE] (
    [RowId]           UNIQUEIDENTIFIER NULL,
    [RunDate]         DATETIME         NULL,
    [ErrorCode]       INT              NULL,
    [ErrorColumn]     INT              NULL,
    [CrmErrorMessage] NVARCHAR (3000)  NULL
);

