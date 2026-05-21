CREATE TABLE [dbo].[CRM_er_cancellationreasoncode_CHANGES] (
    [createdby]                   UNIQUEIDENTIFIER NULL,
    [createdon]                   DATETIME         NULL,
    [er_cancellationreasoncodeid] UNIQUEIDENTIFIER NULL,
    [er_code]                     NVARCHAR (5)     NULL,
    [er_name]                     NVARCHAR (100)   NULL,
    [er_type]                     NVARCHAR (50)    NULL,
    [modifiedby]                  UNIQUEIDENTIFIER NULL,
    [modifiedon]                  DATETIME         NULL,
    [ownerid]                     UNIQUEIDENTIFIER NULL,
    [owneridtype]                 NVARCHAR (64)    NULL,
    [statecode]                   INT              NULL,
    [statecodename]               NVARCHAR (255)   NULL,
    [statuscode]                  INT              NULL,
    [statuscodename]              NVARCHAR (255)   NULL
);

