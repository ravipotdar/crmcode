CREATE TABLE [dbo].[SRC_RegEd_License_Firm] (
    [AGENCY_INTERNAL_CODE_C] NVARCHAR (30)   NULL,
    [AGENCY_LIC_ID_C]        NVARCHAR (30)   NULL,
    [LIC_JURIS_ID_C]         NVARCHAR (2)    NULL,
    [LICENSE_TYPE_C]         NVARCHAR (50)   NULL,
    [LICENSE_TYPE_C_TXT]     NVARCHAR (250)  NULL,
    [LICENSE_NO_C]           NVARCHAR (50)   NULL,
    [RESI_JURIS_I]           NVARCHAR (1)    NULL,
    [TRAN_EFT_DATE_D]        DATE            NULL,
    [LIC_STATUS_C]           NVARCHAR (10)   NULL,
    [RENEWAL_DATE_D]         DATE            NULL,
    [LIC_TERM_DATE_D]        DATE            NULL,
    [END_Z]                  DATE            NULL,
    [PROMPT_BUS_CODE]        NVARCHAR (4000) NULL,
    [PROMPT_BUS_CODE_TXT]    NVARCHAR (4000) NULL,
    [MODIFIED_TIME]          DATETIME        NULL,
    [InsertedOn]             DATETIME        NULL
);

