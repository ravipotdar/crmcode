CREATE PROCEDURE dbo.DELTA_CRM_SaveToken
(
    @entityName		NVARCHAR(100),
    @token			NVARCHAR(100)
)
AS
 
BEGIN

	DECLARE @retVal NVARCHAR(100);

	IF EXISTS (SELECT TOP 1 1 FROM dbo.DELTA_CRM_ChangeToken WITH (NOLOCK) WHERE Entity = @entityName)
	BEGIN
		UPDATE  dbo.DELTA_CRM_ChangeToken
		SET     LastToken = @token ,
				ModifiedOn = GETDATE()
		WHERE   Entity = @entityName;
	END;
	ELSE
	BEGIN 
		INSERT INTO dbo.DELTA_CRM_ChangeToken
		( 
			LastToken,
			Entity,
			ModifiedOn
		)
		VALUES (
					@token,
					@entityName,
					GETDATE()
				);
	END;
END
GO