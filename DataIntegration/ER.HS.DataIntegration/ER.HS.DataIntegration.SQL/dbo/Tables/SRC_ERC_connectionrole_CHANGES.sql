CREATE TABLE [dbo].[SRC_ERC_connectionrole_CHANGES] (
    [category]               INT              NULL,
    [categoryname]           NVARCHAR (255)   NULL,
    [connectionroleid]       UNIQUEIDENTIFIER NULL,
    [connectionroleidunique] UNIQUEIDENTIFIER NULL,
    [description]            NVARCHAR (1000)  NULL,
    [name]                   NVARCHAR (100)   NULL,
    [statecode]              INT              NULL,
    [statecodename]          NVARCHAR (255)   NULL,
    [statuscode]             INT              NULL,
    [statuscodename]         NVARCHAR (255)   NULL
);

