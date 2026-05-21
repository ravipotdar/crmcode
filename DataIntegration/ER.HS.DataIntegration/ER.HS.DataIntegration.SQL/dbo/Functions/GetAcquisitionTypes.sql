CREATE FUNCTION dbo.GetAcquisitionTypes()
RETURNS TABLE
AS
RETURN
(
    SELECT 
        [AttributeValue], 
        [value], 
        [Description]
    FROM 
        (VALUES
            (122210000, N'A', N'Addition Group'),
            (122210001, N'B', N'BOR'),
            (122210002, N'C', N'Credit'),
            (122210003, N'E', N'Access'),
            (122210004, N'I', N'Acquired – Rewrite'),
            (122210005, N'P', N'Previously Owned'),
            (122210006, N'Q', N'Acquired'),
            (122210007, N'S', N'Sold'),
            (122210008, N'T', N'Block Transfer'),
            (122210009, N'V', N'Carrier Conversion'),
            (122210010, N'W', N'ReWrite')
        ) AS SourceData([AttributeValue], [value], [Description])
);