CREATE TABLE [dbo].[SRC_RegEd_Appointment_Firm] (
    [AGENCY_INTERNAL_CODE_C]  NVARCHAR (30)   NULL,
    [AGENCY_APPOINTMENT_ID_C] NVARCHAR (30)   NULL,
    [JURIS_ID_C]              NVARCHAR (2)    NULL,
    [TRAN_EFT_DATE_D]         DATE            NULL,
    [APPT_STATUS_C]           NVARCHAR (10)   NULL,
    [CARRIER_ACCT_ID_C]       NVARCHAR (30)   NULL,
    [TRAN_REQ_DATE_D]         DATE            NULL,
    [APP_RENEWAL_DATE]        DATE            NULL,
    [APPT_TERM_DATE_D]        DATE            NULL,
    [END_Z]                   DATE            NULL,
    [PROMPT_BUS_CODE]         NVARCHAR (4000) NULL,
    [PROMPT_BUS_CODE_TXT]     NVARCHAR (4000) NULL,
    [MODIFIED_TIME]           DATETIME        NULL,
    [InsertedOn]              DATETIME        NULL
);

