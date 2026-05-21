--##### CHANGE THE BELOW VALUES TO BE WHAT IS NEEDED TO GENEREATE THE CODE
DECLARE @LinkedServerName				NVARCHAR(200)	= '',
		@DatabaseName					NVARCHAR(200)	= 'TEL',--'ClientServices',--'CRM3_MSCRM',
		@SynonymPrefix					NVARCHAR(50)	= 'SRC_',
		@bDisplayCode					BIT				= 1,		--1: Yes / 0: No
		@bExecuteCode					BIT				= 0 		--1: Yes / 0: No


----------------------------------------------------------------------------------
---------------- DO NOT MODIFY BELOW THIS LINE -----------------------------------
----------------------------------------------------------------------------------

DECLARE	@SQL NVARCHAR(MAX)


--If Linked Server is not passed then NULL variable
SELECT @LinkedServerName	= '[' + NULLIF(@LinkedServerName, '') + '].'

--Get Tables and Views
SELECT @SQL		= 'IF OBJECT_ID(''tempdb..##tmpTableList'') IS NOT NULL ' + CHAR(10)
				+ 'DROP TABLE ##tmpTableList' + CHAR(10) + CHAR(10)
				+ 'SELECT	''DatabaseName''	= ''' + ISNULL(@DatabaseName, '') + ''', ' + CHAR(10)
				+ '		''TableName''		= ''' + ISNULL(@LinkedServerName, '') + '[' + ISNULL(@DatabaseName, '') + '].['' + S1.Name + ''].['' + T1.Name + '']'', ' + CHAR(10)
				+ '		''SynonymName''		= ''' + ISNULL(@SynonymPrefix, '') + ''' + S1.Name + ''_'' + REPLACE(T1.Name,'' '','''') '  + CHAR(10)
				+ 'INTO ##tmpTableList ' + CHAR(10)
				+ 'FROM ' + ISNULL(@LinkedServerName, '') + ISNULL(QUOTENAME(@DatabaseName), '') + '.sys.tables AS T1 WITH (NOLOCK) ' + CHAR(10)
				+ '		INNER JOIN ' + ISNULL(@LinkedServerName, '') + ISNULL(QUOTENAME(@DatabaseName), '') + '.sys.schemas AS S1 WITH (NOLOCK) ' + CHAR(10)
				+ '			ON S1.schema_id = T1.schema_id ' + CHAR(10)
				+ 'UNION ' + CHAR(10)
				+ 'SELECT	''DatabaseName''	= ''' + ISNULL(@DatabaseName, '') + ''', ' + CHAR(10)
				+ '		''TableName''		= ''' + ISNULL(@LinkedServerName, '') + '[' + ISNULL(@DatabaseName, '') + '].['' + S1.Name + ''].['' + T1.Name + '']'', ' + CHAR(10)
				+ '		''SynonymName''		= ''' + ISNULL(@SynonymPrefix, '') + ''' + S1.Name + ''_'' + REPLACE(T1.Name,'' '','''') '  + CHAR(10)
				+ 'FROM ' + ISNULL(@LinkedServerName, '') + ISNULL(QUOTENAME(@DatabaseName), '') + '.sys.views AS T1 WITH (NOLOCK) ' + CHAR(10)
				+ '		INNER JOIN ' + ISNULL(@LinkedServerName, '') + ISNULL(QUOTENAME(@DatabaseName), '') + '.sys.schemas AS S1 WITH (NOLOCK) ' + CHAR(10)
				+ '			ON S1.schema_id = T1.schema_id ' + CHAR(10)

--SELECT	@SQL 
EXEC (@SQL)

--Reset Variable
SELECT	@SQL = ''

--Generate Synonyms Code
SELECT	@SQL	= (
					SELECT	'IF (OBJECT_ID(''' + T.SynonymName + ''') IS NOT NULL)' + CHAR(10)
							+ 'BEGIN' + CHAR(10)
							+ 'DROP SYNONYM [dbo].[' + T.SynonymName + ']' + CHAR(10)
							+ 'END' + CHAR(10)
							--+ 'GO' + CHAR(10)
							+ 'CREATE SYNONYM [dbo].[' + T.SynonymName + '] FOR ' + T.TableName + CHAR(10)
							--+ 'GO' + CHAR(10) + CHAR(10)
					FROM ##tmpTableList AS T WITH (NOLOCK)
					ORDER BY T.DatabaseName,
							T.TableName
					FOR XML PATH ('')
				)

--Display Generated Code
IF @bDisplayCode = 1
BEGIN
	PRINT @SQL
END

--Create Synonyms
IF @bExecuteCode = 1
BEGIN
	EXEC (@SQL)
END

--Drop Temp Table
IF OBJECT_ID('tempdb..##tmpTableList') IS NOT NULL 
DROP TABLE ##tmpTableList