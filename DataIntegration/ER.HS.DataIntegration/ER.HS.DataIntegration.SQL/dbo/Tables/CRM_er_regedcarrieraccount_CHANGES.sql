CREATE TABLE [dbo].[CRM_er_regedcarrieraccount_CHANGES] (
    [createdby]                UNIQUEIDENTIFIER NULL,
    [createdbyname]            NVARCHAR (100)   NULL,
    [createdon]                DATETIME         NULL,
    [er_carrier_acct_id]       NVARCHAR (100)   NULL,
    [er_carrierid]             UNIQUEIDENTIFIER NULL,
    [er_carrieridname]         NVARCHAR (160)   NULL,
    [er_name]                  NVARCHAR (850)   NULL,
    [er_regedcarrieraccountid] UNIQUEIDENTIFIER NULL,
    [modifiedby]               UNIQUEIDENTIFIER NULL,
    [modifiedbyname]           NVARCHAR (100)   NULL,
    [modifiedon]               DATETIME         NULL,
    [ownerid]                  UNIQUEIDENTIFIER NULL,
    [owneridname]              NVARCHAR (100)   NULL,
    [owneridtype]              NVARCHAR (64)    NULL,
    [owningbusinessunit]       UNIQUEIDENTIFIER NULL,
    [owningbusinessunitname]   NVARCHAR (100)   NULL,
    [statecode]                INT              NULL,
    [statecodename]            NVARCHAR (255)   NULL,
    [statuscode]               INT              NULL,
    [statuscodename]           NVARCHAR (255)   NULL
);

