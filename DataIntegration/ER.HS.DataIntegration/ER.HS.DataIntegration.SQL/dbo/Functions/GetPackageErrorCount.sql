CREATE FUNCTION [dbo].[GetPackageErrorCount]
(
	@HeaderId UNIQUEIDENTIFIER
)
RETURNS INT
AS
BEGIN
	DECLARE @ErrorCount INT =0

	SELECT @ErrorCount=COUNT(1) FROM [dbo].[LOG_DataError] WITH(NOLOCK) WHERE HeaderId=@HeaderId and ErrorLevel='ERROR'; --'A6D9B73E-CCC1-4FD5-ADF6-006A880B824B'

	IF(@ErrorCount=0)
	BEGIN
	  SELECT @ErrorCount=COUNT(1) FROM [dbo].[LOG_DataHeader] WITH(NOLOCK) WHERE HeaderId=@HeaderId AND (RunStatus like '%FAILED%' OR RowsFailed>0);
	END

	RETURN @ErrorCount;
END