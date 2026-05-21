CREATE PROCEDURE [dbo].[DELTA_CRM_GetLastToken]
(
    @entityName		NVARCHAR(100)
)
AS

BEGIN

    DECLARE @retVal			NVARCHAR(100),
			@SQL			NVARCHAR(MAX)	= '';

    SET @retVal = ( 
						SELECT  LastToken
						FROM dbo.DELTA_CRM_ChangeToken WITH (NOLOCK)
						WHERE Entity = @entityName
						AND ModifiedOn > DATEADD(DAY,-8, GETDATE())  -- We might have to adjust this to less than 7 days
                  );

    SELECT COALESCE(@retVal, NULL) AS LastToken;

	IF COALESCE(@retVal, NULL) IS NULL
	BEGIN
		if(@entityName like 'src_%' OR  @entityName like 'presrc_%')
		BEGIN
			SELECT @SQL		= 'TRUNCATE TABLE dbo.' + @entityName
		END
		ELSE
		BEGIN
			SELECT @SQL		= 'TRUNCATE TABLE dbo.CRM_' + @entityName
		END
		EXEC (@SQL);
	
	END

END
GO