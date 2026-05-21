CREATE TABLE [dbo].[STG_er_carrierlineofbusiness] (
    [HeaderId]                   UNIQUEIDENTIFIER NULL,
    [LogId]                      UNIQUEIDENTIFIER NULL,
    [RowId]                      UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_carrierid]               UNIQUEIDENTIFIER NULL,
    [er_carrierlineofbusinessid] UNIQUEIDENTIFIER NULL,
    [er_isvalidforcommission]    BIT              NULL,
    [er_isvalidforinsurance]     BIT              NULL,
    [er_lineofbusinessid]        UNIQUEIDENTIFIER NULL,
    [er_name]                    NVARCHAR (100)   NULL,
    [RunDate]                    DATETIME         NULL,
    [RowAction]                  NVARCHAR (255)   NULL,
    [Error]                      NVARCHAR (MAX)   NULL,
    [SourceId]                   NVARCHAR (255)   NULL,
    [SourceName]                 NVARCHAR (255)   NULL
);

