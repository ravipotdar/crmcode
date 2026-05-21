CREATE TABLE [dbo].[CRM_hsl_state_CHANGES] (
    [createdby]        UNIQUEIDENTIFIER NULL,
    [createdon]        DATETIME         NULL,
    [er_territory]     UNIQUEIDENTIFIER NULL,
    [er_territoryname] NVARCHAR (200)   NULL,
    [hsl_abbreviation] NVARCHAR (2)     NULL,
    [hsl_name]         NVARCHAR (100)   NULL,
    [hsl_primaryname]  NVARCHAR (100)   NULL,
    [hsl_stateid]      UNIQUEIDENTIFIER NULL,
    [modifiedby]       UNIQUEIDENTIFIER NULL,
    [modifiedon]       DATETIME         NULL,
    [ownerid]          UNIQUEIDENTIFIER NULL,
    [owneridtype]      NVARCHAR (64)    NULL,
    [statecode]        INT              NULL,
    [statecodename]    NVARCHAR (255)   NULL,
    [statuscode]       INT              NULL,
    [statuscodename]   NVARCHAR (255)   NULL
);

