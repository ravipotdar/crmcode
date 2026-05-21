CREATE TABLE [dbo].[SRC_RegEd_LineOfAuthority] (
    [STATE]             NVARCHAR (100) NULL,
    [PROMPT_BUS_CODE_C] NVARCHAR (50)  NULL,
    [LINE_OF_AUTHORITY] NVARCHAR (200) NULL,
    [DATE_ADDED]        DATETIME       NULL,
    [InsertedOn]        DATETIME       DEFAULT (getdate()) NULL
);




GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'label for the Code - max size 68', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LineOfAuthority', @level2type = N'COLUMN', @level2name = N'LINE_OF_AUTHORITY';


GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'Code used in Daily Xml Files - max size 10', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LineOfAuthority', @level2type = N'COLUMN', @level2name = N'PROMPT_BUS_CODE_C';


GO
EXECUTE sp_addextendedproperty @name = N'MS_Description', @value = N'State - Max Size 14', @level0type = N'SCHEMA', @level0name = N'dbo', @level1type = N'TABLE', @level1name = N'SRC_RegEd_LineOfAuthority', @level2type = N'COLUMN', @level2name = N'STATE';

