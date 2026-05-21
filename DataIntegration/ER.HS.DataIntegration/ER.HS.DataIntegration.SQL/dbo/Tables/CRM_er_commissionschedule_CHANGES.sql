CREATE TABLE [dbo].[CRM_er_commissionschedule_CHANGES] (
    [er_comm_code_id]         NVARCHAR (100)   NULL,
    [er_commissionscheduleid] UNIQUEIDENTIFIER NULL,
    [er_commissiontype]       INT              NULL,
    [er_commissiontypename]   NVARCHAR (255)   NULL,
    [er_name]                 NVARCHAR (250)   NULL,
    [modifiedon]              DATETIME         NULL,
    [statecode]               INT              NULL,
    [statecodename]           NVARCHAR (255)   NULL,
    [statuscode]              INT              NULL,
    [statuscodename]          NVARCHAR (255)   NULL
);

