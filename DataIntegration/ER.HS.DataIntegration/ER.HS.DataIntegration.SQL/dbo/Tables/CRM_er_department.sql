CREATE TABLE [dbo].[CRM_er_department] (
    [createdby]           UNIQUEIDENTIFIER NULL,
    [createdon]           DATETIME         NULL,
    [er_branch]           INT              NULL,
    [er_branchname]       NVARCHAR (255)   NULL,
    [er_departmentid]     UNIQUEIDENTIFIER NOT NULL,
    [er_dept_type]        NVARCHAR (100)   NULL,
    [er_name]             NVARCHAR (850)   NULL,
    [modifiedby]          UNIQUEIDENTIFIER NULL,
    [modifiedon]          DATETIME         NULL,
    [overriddencreatedon] DATETIME         NULL,
    [ownerid]             UNIQUEIDENTIFIER NULL,
    [owneridname]         NVARCHAR (100)   NULL,
    [owneridtype]         NVARCHAR (64)    NULL,
    [statecode]           INT              NULL,
    [statecodename]       NVARCHAR (255)   NULL,
    [statuscode]          INT              NULL,
    [statuscodename]      NVARCHAR (255)   NULL,
    CONSTRAINT [PK_CRM_er_department] PRIMARY KEY CLUSTERED ([er_departmentid] ASC)
);

