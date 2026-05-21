CREATE TABLE [dbo].[STG_er_agent_bob] (
    [HeaderId]                  UNIQUEIDENTIFIER NULL,
    [LogId]                     UNIQUEIDENTIFIER NULL,
    [RowId]                     UNIQUEIDENTIFIER DEFAULT (newsequentialid()) NULL,
    [er_agentid]                UNIQUEIDENTIFIER NULL,
    [er_CometId]                NVARCHAR (10)    NULL,
    [er_bob_ancillarywholesale] MONEY            NULL,
    [er_bob_dblwholesale]       MONEY            NULL,
    [er_bob_mba]                MONEY            NULL,
    [er_bob_medicalwholesale]   MONEY            NULL,
    [er_bob_over65wholesale]    MONEY            NULL,
    [er_bob_under65wholesale]   MONEY            NULL,
    [er_bob_wholesale]          MONEY            NULL,
    [er_mostrecent_newbusiness] DATETIME         NULL,
    [er_mostrecent_policy]      DATETIME         NULL,
    [er_oldestactivepolicy]     DATETIME         NULL,
    [RunDate]                   DATETIME         NULL,
    [RowAction]                 NVARCHAR (255)   NULL,
    [Error]                     NVARCHAR (MAX)   NULL,
    [SourceId]                  NVARCHAR (255)   NULL,
    [SourceName]                NVARCHAR (255)   NULL
);

