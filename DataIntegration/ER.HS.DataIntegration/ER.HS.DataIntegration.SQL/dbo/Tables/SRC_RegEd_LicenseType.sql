CREATE TABLE [dbo].[SRC_RegEd_LicenseType] (
    [STATE]             NVARCHAR (100) NULL,
    [PROMPT_BUS_CODE_C] NVARCHAR (50)  NULL,
    [LICENSE_TYPE]      NVARCHAR (200) NULL,
    [DATE_ADDED]        DATETIME       NULL,
    [InsertedOn]        DATETIME       DEFAULT (getdate()) NULL
);




GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'label for Code - max size 81', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LicenseType', @level2type = N'COLUMN', @level2name = N'LICENSE_TYPE';


GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'Code used in Daily Xml File - Max size 10', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LicenseType', @level2type = N'COLUMN', @level2name = N'PROMPT_BUS_CODE_C';


GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'State - max size 14', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LicenseType', @level2type = N'COLUMN', @level2name = N'STATE';

