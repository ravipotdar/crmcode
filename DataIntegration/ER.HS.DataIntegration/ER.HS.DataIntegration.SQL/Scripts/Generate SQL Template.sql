/*
===================================================================================
- This script generates the SQL template code for the "ETL" Sproc, "MERGE" Sproc, 
- "STAGE" Table, "SUCCESS" Table and "FAILURE" Table.
- To generate the code, only update the "Variables to Modify" section and execute 
- the script.
===================================================================================
*/

-----------------------------------------
---------- Variables to Modify ----------
-----------------------------------------

DECLARE @EntityName			NVARCHAR(100)	= 'hsl_policy',
		@SchemaName			NVARCHAR(10)	= 'dbo',
		@User				NVARCHAR(100)	= 'HS.Elabashosky',
		@SprocPrefix		NVARCHAR(10)	= 'ETL',
		@StageTablePrefix	NVARCHAR(10)	= 'STG',
		@CRMTablePrefix		NVARCHAR(10)	= 'CRM',
		@SourceTablePrefix	NVARCHAR(10)	= 'informix.case_coverage'



--============================================================================================--
--======================= DO NOT MODIFY BELOW THIS LINE ======================================--
--============================================================================================--

--Declare Variables
DECLARE @SQL_Sproc				NVARCHAR(MAX) = '',
		@SQL_STG				NVARCHAR(MAX) = '',
		@SQL_Success			NVARCHAR(MAX) = '',
		@SQL_Failure			NVARCHAR(MAX) = '',
		@SQL_Merge				NVARCHAR(MAX) = '',
		@SQL_CRM				NVARCHAR(MAX) = '',
		@SQL_Change				NVARCHAR(MAX) = '',
		@SQL_Columns			NVARCHAR(MAX) = '',
		@MaxLen					INT = 0,
		@MaxLen_All				INT = 0,
		--@IsActivity				BIT = 0,
		@PrimaryKeyFieldName	NVARCHAR(255),
		--@HasModifiedOn			BIT = 0,
		@SourceTable			NVARCHAR(255),
		@SourceId				NVARCHAR(255),
		@SQL_INSERT				NVARCHAR(MAX) = '',
		@SQL_UPDATE				NVARCHAR(MAX) = '',
		@SQL_DELETE				NVARCHAR(MAX) = '',
		@OwnerId_STable			NVARCHAR(MAX) = '',
		@OwnerId_SField			NVARCHAR(MAX) = ''


--Set Initial Values
SELECT	@EntityName				= ISNULL(@EntityName, ''),
		@SchemaName				= ISNULL(@SchemaName, ''),
		@User					= ISNULL(@User, ''),
		@MaxLen					= (SELECT MAX(LEN(CRM_Schema_Name)) FROM dbo.DATA_Mapping WITH (NOLOCK) WHERE CRM_Entity_Name = @EntityName AND [Migrate] IN ('YES', 'Y')),
		@MaxLen_All				= (SELECT MAX(LEN(Field)) FROM dbo.METADATA_Attribute WITH (NOLOCK) WHERE Entity = @EntityName),
		--@HasModifiedOn			= CASE
		--							WHEN EXISTS (SELECT TOP 1 1 FROM dbo.DATA_Mapping WITH (NOLOCK) WHERE CRM_Entity_Name = @EntityName AND CRM_Schema_Name = 'ModifiedOn' AND [Migrate] IN ('YES', 'Y'))
		--								THEN 1
		--							ELSE 0
		--						END,
		@SourceTable			= (SELECT TOP 1 SOURCE_Table FROM dbo.DATA_Mapping WITH (NOLOCK) WHERE CRM_Entity_Name = @EntityName AND [Migrate] IN ('YES', 'Y') GROUP BY SOURCE_Table ORDER BY COUNT(1) DESC)


SELECT	@OwnerId_STable			= SOURCE_Table,
		@OwnerId_SField			= SOURCE_Column
FROM dbo.DATA_Mapping WITH (NOLOCK) 
WHERE CRM_Entity_Name = @EntityName 
	AND CRM_Schema_Name = 'ownerid'
	AND [Migrate] IN ('YES', 'Y') 
	AND ISNULL(Logic, '') <> 'DEFAULT'

/*SELECT @SourceId		= A.Attribute
FROM dbo.VW_SRC_Attribute AS A WITH (NOLOCK)
WHERE A.IsPKAttribute = 1
	AND A.AttributeType = 'primarykey' 
	AND A.Entity = @SourceTable*/

SELECT	--@IsActivity				= IsActivity,
		@PrimaryKeyFieldName	= PrimaryKeyFieldName
FROM dbo.METADATA_Entity AS E WITH (NOLOCK)
WHERE EntityName = @EntityName


-- Declare and Populate Temp Tables
DROP TABLE IF EXISTS #tmpRelationships

;
WITH CTE AS
(
    SELECT  'ReferencingEntity'             = ReferencingEntity,
            'ReferencingAttribute'          = ReferencingAttribute,
            'ReferencedEntity'              = ReferencedEntity,
            'ReferencedAttribute'           = ReferencedAttribute,
            'RecCount'                      = COUNT(1) OVER (PARTITION BY ReferencingEntity, ReferencingAttribute)
    FROM dbo.METADATA_Relationship
)
SELECT  'SourceTable'                   = M.SOURCE_Table,
        'SourceColumn'                  = M.SOURCE_Column,
        'ReferencingEntity'             = M.CRM_Entity_Name,
        'ReferencingAttribute'          = M.CRM_Schema_Name,
        'ReferencedEntity'              = R.ReferencedEntity,
        'ReferencedAttribute'           = R.ReferencedAttribute
INTO #tmpRelationships
FROM dbo.DATA_Mapping AS M WITH (NOLOCK)
    INNER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
        ON M.CRM_Entity_Name = A.Entity
            AND M.CRM_Schema_Name = A.Field
    LEFT OUTER JOIN CTE AS R 
        ON A.Entity = R.ReferencingEntity
            AND A.Field = R.ReferencingAttribute
            AND R.RecCount = 1
WHERE M.CRM_Entity_Name = @EntityName
    AND M.[Migrate] IN ('YES', 'Y')
    AND A.DataType = 'LOOKUP'


--Generate Sproc Code
SELECT	@SQL_Sproc			= 'DROP PROCEDURE IF EXISTS ' + @SchemaName + '.' + ISNULL(@SprocPrefix + '_', '') + @EntityName + CHAR(10) 
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE PROCEDURE ' + @SchemaName + '.' + ISNULL(@SprocPrefix + '_', '') + @EntityName + CHAR(10)
							+ '(' + CHAR(10)
							+ CHAR(09) + '@HeaderId		UNIQUEIDENTIFIER,' + CHAR(10)
							+ CHAR(09) + '@RunDate		DATETIME' + CHAR(10)		
							+ ')' + CHAR(10)
							+ 'AS' + CHAR(10) + CHAR(10)
							+ '/*' + CHAR(10)
							+ '** ObjectName:	 ' + @SchemaName + '.' + ISNULL(@SprocPrefix + '_', '') + @EntityName + CHAR(10)
							+ '**' + CHAR(10)
							+ '** Description:' + CHAR(10)
							+ '**' + CHAR(10)
							+ '** Example:	EXEC ' + @SchemaName + '.' + ISNULL(@SprocPrefix + '_', '') + @EntityName + ' ''07004568-C442-4242-9F56-E956F065CAD3'', ''2019-01-01''' + CHAR(10)
							+ '**' + CHAR(10)
							+ '** Revision History' + CHAR(10)
							+ '** --------------------------------------------------------------------------' + CHAR(10)
							+ '** Date				Name			Description' + CHAR(10)
							+ '** --------------------------------------------------------------------------' + CHAR(10)
							+ '** ' + CONVERT(NVARCHAR(10), CAST(GETDATE() AS DATE), 20)  + '		' + @User + '		Initial Creation' + CHAR(10) 
							+ '*/' + CHAR(10) 
							+ CHAR(10)
							+ 'BEGIN' + CHAR(10)
							+ CHAR(10)
							+ CHAR(9) + 'SET NOCOUNT ON' + CHAR(10)
							+ CHAR(10)
							+ CHAR(9) + 'DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@Success			BIT				= 1,' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@ErrorId			NVARCHAR(50)	= NULL,' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@ErrorMessage		NVARCHAR(2000)	= NULL,' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@StageTableName		NVARCHAR(50)	= ''' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') +  @EntityName + ''',' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@TargetEntityName	NVARCHAR(50)	= ''' + @EntityName + ''',' + CHAR(10)
							+ CHAR(9) + CHAR(9) + CHAR(9) + '@Step				NVARCHAR(1000)	= ''''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(9) + '---------------------------' + CHAR(10)
							+ CHAR(9) + '----- Log Row - Start -----' + CHAR(10)
							+ CHAR(9) + '---------------------------' + CHAR(10)
							+ CHAR(9) + 'SET @Step = ''Create Log Row''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(9) + 'EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, ''' + @EntityName + ' - Procedure'', @StageTableName, @TargetEntityName' + CHAR(10)
							+ CHAR(10)
							+ CHAR(9) + '----------------------------' + CHAR(10)
							+ CHAR(9) + '----- Begin Processing -----' + CHAR(10)
							+ CHAR(9) + '----------------------------' + CHAR(10)
							+ CHAR(9) + '--Run Sproc Logic' + CHAR(10)
							+ CHAR(9) + 'BEGIN TRY' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----- Declare Variables and Set Initial Values -----' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET @Step = ''Declare Varialbles and Set Initial Values''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '--Declare Variables' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'DECLARE	@OwnerId				UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = ''OwnerId''),' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		@OwnerIdType			NVARCHAR(50)		= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = ''OwnerIdType''),' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		@TransactionCurrencyId	UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = ''TransactionCurrencyId'')' + CHAR(10)
							+ CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '--------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----- Declare and Populate Temp Tables -----' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '--------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET @Step = ''Declare and Populate Temp Tables''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '--Make Sure Temp Tables Don''t Exist' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'DROP TABLE IF EXISTS #tmpTable' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '-- #### DELETE SECTION IF NOT NEEDED' + CHAR(10)
							+ CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '--------------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----- Load Data from Source into STAGE Table -----' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '--------------------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET @Step = ''Load Data from Source into STAGE Table''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'INSERT INTO ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ CHAR(09) + CHAR(09) + '(' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	HeaderId,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	LogId,' + CHAR(10)							
							+ ISNULL(
										(
											CHAR(09) + CHAR(09) + '	-- #### REVIEW FIELDS - START' + CHAR(10)
											+(
												SELECT CHAR(9) + CHAR(09) + CHAR(09) + CRM_Schema_Name + ',' + CHAR(10) 
												FROM dbo.DATA_Mapping WITH (NOLOCK)
												WHERE CRM_Entity_Name = @EntityName
													AND [Migrate] IN ('YES', 'Y')
													--AND hsl_name <> 'entityimage'
												ORDER BY CRM_Schema_Name 
												FOR XML PATH(''), TYPE
											 ).value('.','VARCHAR(MAX)')

											+ CHAR(09) + CHAR(09) + '	-- #### REVIEW FIELDS - END'  + CHAR(10)
										),
										CHAR(09) + CHAR(09) + '	-- #### ADD MISSING FIELDS' + CHAR(10)
									)
							--+ CASE 
							--	WHEN @HasModifiedOn = 0 THEN + CHAR(09) + CHAR(09) + '	ModifiedOn,' + CHAR(10)
							--	ELSE ''
							--END
							--+ CHAR(09) + CHAR(09) + '	OverriddenCreatedOn,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	RunDate,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	RowAction,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	Error,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	SourceId,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	SourceName' + CHAR(10)
							+ CHAR(09) + CHAR(09) + ')' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SELECT	''HeaderId''								= @HeaderId,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''LogId''									= @LogId,' + CHAR(10)
							+ ISNULL(
										(
											CHAR(09) + CHAR(09) + '		-- #### REVIEW FIELDS - START' + CHAR(10) 
											+(
												SELECT CHAR(9) + CHAR(09) + CHAR(09) + CHAR(09) + '''' + M.CRM_Schema_Name + '''' 
													+ CHAR(9) + ISNULL(REPLICATE(CHAR(9), (CEILING((ISNULL(@MaxLen, 0) + 2)/4.00) - FLOOR((LEN(M.CRM_Schema_Name) + 2)/4.00))), '')
													+ '= ' 
													+ ISNULL(
																CASE 
																	WHEN M.CRM_Schema_Name = 'ownerid' AND M.[Migrate] IN ('YES', 'Y') THEN CASE WHEN M.Logic = 'DEFAULT' THEN '@OwnerId' ELSE 'ISNULL(OwnerId.OwnerId, @OwnerId)' END
																	WHEN M.CRM_Schema_Name = 'owneridtype' AND M.[Migrate] IN ('YES', 'Y') THEN CASE WHEN M.Logic = 'DEFAULT' THEN '@OwnerIdType' ELSE 'ISNULL(OwnerId.OwnerIdType, @OwnerIdType)' END
																	WHEN A.DataType = 'Lookup' THEN R.ReferencingAttribute + '.' + ISNULL(R.ReferencedAttribute, 'ID		--#### REVIEW FIELD')
																	WHEN A.DataType IN ('state', 'status') THEN CASE WHEN M.Logic = 'DEFAULT' THEN 'NULL' ELSE M.CRM_Schema_Name + '.AttributeValue' END
																	WHEN A.DataType IN ('MultiSelectPicklist', 'picklist') THEN M.CRM_Schema_Name + '.AttributeValue'
																	ELSE M.SOURCE_Table + '.' + M.SOURCE_Column 
																END
																+ ',' ,
																''''',	-- #### REVIEW MAPPING'
															)
													+ ISNULL(CHAR(9) + CHAR(9) + '-- #### ' + UPPER(M.Logic), '') + ISNULL(CHAR (9) + CHAR (9) + ' --#### ' + UPPER(M.Comments), '')
													+ CHAR(10)
												FROM dbo.DATA_Mapping AS M WITH (NOLOCK)
													LEFT OUTER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
														ON M.CRM_Entity_Name = A.Entity
															AND M.CRM_Schema_Name = A.Field
													LEFT OUTER JOIN #tmpRelationships AS R
														ON A.Entity = R.ReferencingEntity
															AND A.Field = R.ReferencingAttribute
												WHERE CRM_Entity_Name = @EntityName
													AND [Migrate] IN ('YES', 'Y')
													--AND hsl_name <> 'entityimage'
												ORDER BY CRM_Schema_Name 
												FOR XML PATH(''), TYPE
											 ).value('.','VARCHAR(MAX)')
											+ CHAR(09) + CHAR(09) + '		-- #### REVIEW FIELDS - END'  + CHAR(10)
										), 
										CHAR(09) + CHAR(09) + '		-- #### ADD MISSING FIELDS' + CHAR(10)
									)
							--+ CASE 
							--	WHEN @HasModifiedOn = 0 THEN + CHAR(09) + CHAR(09) + '		''ModifiedOn''							= ModifiedOn,' + CHAR(10)
							--	ELSE ''
							--END
							--+ CHAR(09) + CHAR(09) + '		''OverriddenCreatedOn''					= CreatedOn,' + '			-- #### CONFIRM CREATEDON EXISTS' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''RunDate''								= @RunDate,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''RowAction''								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''Error''									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''SourceId''								= ' + ISNULL(@SourceId, '''####''') + ',		-- #### SPECIFY SOURCE ID' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		''SourceName''							= ''' + ISNULL(@SourceTable, '####') + '''		-- #### SPECIFY SOURCE TABLES(S) NAME' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'FROM '
							+ ISNULL(
										(
											STUFF(
													(
														SELECT	+ CHAR(10) + CHAR(9) + CHAR(9) + CHAR(9) + 'LEFT OUTER JOIN ' + @SchemaName + '.' + @SourceTablePrefix + '_' + E.SourceTable + ' AS ' + E.SourceTable + ' WITH (NOLOCK)'
																+ ISNULL(CHAR(10) + CHAR(9) + CHAR(9) + CHAR(9) + CHAR(9) + 'ON ' + E.SourceTable + '.' + E.SourceTable + 'Id = ' + E.PREV_SourceTable + '.' + E.PREV_SourceTable + 'Id  -- #### REVIEW JOIN', '') 
																+ CHAR(10)
														FROM 
															(
																SELECT	'SourceTable'				= SOURCE_Table, 
																		'PREV_SourceTable'			= LAG(SOURCE_Table) OVER (ORDER BY RecCount DESC)
																FROM
																	(	
																		SELECT	'SOURCE_Table'			= SOURCE_Table, 
																				'RecCount'				= COUNT(1)
																		FROM dbo.DATA_Mapping WITH (NOLOCK)
																		WHERE CRM_Entity_Name = @EntityName
																			AND [Migrate] IN ('YES', 'Y')
																			AND SOURCE_Table IS NOT NULL
																			AND SOURCE_Table NOT IN (SELECT DISTINCT ReferencedEntity FROM #tmpRelationships)
																		GROUP BY SOURCE_Table 
																	) AS S
															) AS E
														FOR XML PATH(''), TYPE
													).value('.','VARCHAR(MAX)'),
													1,
													20,
													''
												)
										),
										''
									)
							+ CHAR(10)
SELECT @SQL_Sproc			+= CASE
								WHEN ISNULL(@OwnerId_SField, '') <> ''
									THEN	+ CHAR(09) + CHAR(09) + CHAR(09) + '--OwnerId' + CHAR(10)
											+ CHAR(09) + CHAR(09) + CHAR(09) + 'LEFT OUTER JOIN dbo.VW_Owner AS OwnerId WITH (NOLOCK)' + CHAR(10)
											+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'ON ' + ISNULL(@OwnerId_STable + '.'+ @OwnerId_SField, '####')  + ' = OwnerId.OwnerIdName' + CHAR(10)
											--+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'AND ' + ISNULL(@SourceTable, '####') + '.OwnerIdType = OwnerId.OwnerIdType' + CHAR(10)
											+ CHAR(10)
								ELSE ''
							END
							+ ISNULL(
                                        (
                                            STUFF(
                                                    (
                                                        SELECT  + CHAR(10) 
                                                                + CHAR(09) + CHAR(09) + CHAR(09) + '--' + R.ReferencingAttribute + CHAR(10)
                                                                + CHAR(09) + CHAR(09) + CHAR(09) +
                                                                + CASE 
                                                                    WHEN R.ReferencedEntity IS NULL THEN '--####MULTIPLE ENTITIES' + CHAR(10)
                                                                    ELSE
                                                                        'LEFT OUTER JOIN ' + @SchemaName + '.' + @CRMTablePrefix + '_' + R.ReferencedEntity + ' AS ' + R.ReferencingAttribute + ' WITH (NOLOCK)' + CHAR(10)
                                                                        + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'ON ' + R.SourceTable + '.' + R.SourceColumn + ' = ' + R.ReferencingAttribute + '.ID          --#### REVIEW JOIN' + CHAR(10)
                                                                END
                                                        FROM #tmpRelationships AS R WITH (NOLOCK)                                                           
                                                        FOR XML PATH(''), TYPE
                                                    ).value('.','VARCHAR(MAX)'),
                                                    1,
                                                    1,
                                                    ''
                                                )
                                                + CHAR(10)
                                        ), 
                                        ''
                                    )
							+ ISNULL(
										(
											STUFF(
													(
														SELECT	+ CHAR(10) 
																+ CHAR(09) + CHAR(09) + CHAR(09) + '--' + A.Field + CHAR(10)
																+ CHAR(09) + CHAR(09) + CHAR(09) + 'LEFT OUTER JOIN dbo.CRM_StringMap AS ' + A.Field + ' WITH (NOLOCK)' + CHAR(10)
																+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'ON ' + M.SOURCE_Table + '.' + M.SOURCE_Column + ' = ' + A.Field + '.Value' + CHAR(10)
																+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'AND ' + A.Field + '.ObjectTypeCode = ''' + A.Entity + '''' + CHAR(10)
																+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'AND ' + A.Field + '.AttributeName = ''' + A.Field + '''' + CHAR(10)
																+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'AND ' + A.Field + '.LangId = 1033' + CHAR(10)
														FROM dbo.DATA_Mapping AS M WITH (NOLOCK)
															INNER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
																ON M.CRM_Entity_Name = A.Entity
																	AND M.CRM_Schema_Name = A.Field
																	AND M.[Migrate] IN ('YES', 'Y')
														WHERE A.DataType IN ('MultiSelectPicklist', 'picklist', 'state', 'status')
															AND M.CRM_Entity_Name = @EntityName
														FOR XML PATH(''), TYPE
													).value('.','VARCHAR(MAX)'),
													1,
													1,
													''
												)
												+ CHAR(10)
										), 
										''
									)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----- Set RowAction on STAGE Table -----' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET @Step = ''Set RowAction on STAGE Table''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'MERGE ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + ' AS Tgt' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'USING (' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '			SELECT	' + CASE 
																				WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id -- ####'	
																				ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																			END
																		+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '			FROM ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + ' WITH (NOLOCK)' 
																		+ CASE 
																			WHEN @EntityName IN ('ActivityMimeAttachment') THEN '-- ####'	
																			ELSE ''
																		END + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		) AS Src' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	ON Tgt.' + CASE 
																		WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id,'
																		ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																	END 
																+ ' = Src.' + CASE 
																				WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id, -- ####'	
																				ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																			END + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'WHEN MATCHED AND Tgt.RowAction IS NULL' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	THEN UPDATE SET Tgt.RowAction		= ''UPDATE''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	THEN UPDATE SET Tgt.RowAction		= ''INSERT''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'WHEN NOT MATCHED BY TARGET' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '	THEN INSERT (HeaderId, LogId, ' + CASE 
																								WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id /* #### */'	
																								ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																							END  
																		+ ', RunDate, RowAction, SourceName, SourceId)' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '		VALUES (@HeaderId, @LogId, Src.' + CASE 
																									WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id /* #### */'	
																									ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																								END 
																	+ ', @RunDate, ''DELETE'', ''D365'', Src.' + CASE 
																													WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id /* #### */'	
																													ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																												END 
																	+ ');' + CHAR(10)
							+ CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----- Skip Unchanged Records -----' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '----------------------------------' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET @Step = ''Skip Unchanged Records''' + CHAR(10)
							+ CHAR(09) + CHAR(09) + ';' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'WITH CTE AS' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '(' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'SELECT	' 
							+ ISNULL( 
										STUFF(
												(
													SELECT ',' + CHAR(10) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) 
														+ '''' + DM.CRM_Schema_Name + '''' 
														+ CHAR(09) + ISNULL(REPLICATE(CHAR(9), (CEILING((ISNULL(@MaxLen, 0) + 2)/4.00) - FLOOR((LEN(DM.CRM_Schema_Name) + 2)/4.00))), '')
														+ '= ' 
														+ CASE
															WHEN A.DataType IN ('String', 'Memo') THEN 'ISNULL(' + DM.CRM_Schema_Name  + ', '''')'
															ELSE DM.CRM_Schema_Name 
														END
													FROM dbo.DATA_Mapping AS DM WITH (NOLOCK)
														LEFT OUTER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
															ON DM.CRM_Entity_Name = A.Entity
																AND DM.CRM_Schema_Name = A.Field
													WHERE DM.CRM_Entity_Name = @EntityName
														AND DM.[Migrate] IN ('YES', 'Y')
														AND DM.CRM_Schema_Name NOT IN ('CreatedOn', 'CreatedBy', 'ModifiedOn', 'ModifiedBy') 
													ORDER BY CRM_Schema_Name 
													FOR XML PATH(''), TYPE
												).value('.','VARCHAR(MAX)'),
												1,
												7,
												''
											), 
											'''''		-- #### ADD MISSING FIELDS' + CHAR(10)
									)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'FROM ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + ' WITH (NOLOCK)' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'WHERE RowAction  = ''UPDATE''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'INTERSECT' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'SELECT	'
							+ ISNULL(
										STUFF(
												(
													SELECT ',' + CHAR(10) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) 
														+ '''' + DM.CRM_Schema_Name + '''' 
														+ CHAR(09) + ISNULL(REPLICATE(CHAR(9), (CEILING((ISNULL(@MaxLen, 0) + 2)/4.00) - FLOOR((LEN(DM.CRM_Schema_Name) + 2)/4.00))) , '')
														+ '= ' 
														+ CASE
															WHEN A.DataType IN ('String', 'Memo') THEN 'ISNULL(' + DM.CRM_Schema_Name  + ', '''')'
															ELSE DM.CRM_Schema_Name 
														END									
													FROM dbo.DATA_Mapping AS DM WITH (NOLOCK)
														LEFT OUTER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
															ON DM.CRM_Entity_Name = A.Entity
																AND DM.CRM_Schema_Name = A.Field
													WHERE DM.CRM_Entity_Name = @EntityName
														AND DM.[Migrate] IN ('YES', 'Y')
														AND DM.CRM_Schema_Name NOT IN ('CreatedOn', 'CreatedBy', 'ModifiedOn', 'ModifiedBy') 
													ORDER BY CRM_Schema_Name 
													FOR XML PATH(''), TYPE
												).value('.','VARCHAR(MAX)'),
												1,
												7,
												''
											), 
											'''''		-- #### ADD MISSING FIELDS' + CHAR(10)
									)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'FROM ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + ' WITH (NOLOCK)' + CHAR(10)
							+ CHAR(09) + CHAR(09) + ')' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'UPDATE STG ' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET RowAction = ''SKIP''' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'FROM ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + ' AS STG' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'INNER JOIN CTE AS SKP' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + 'ON STG.' + CASE 
																						WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id /* #### */'	
																						ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																					END
																					+ ' = SKP.' + CASE 
																									WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id /* #### */'	
																									ELSE ISNULL(@PrimaryKeyFieldName, 'Id -- ####')
																								END
																					+ CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'END TRY' + CHAR(10)

							+ CHAR(09) + 'BEGIN CATCH' + CHAR(10)
							+ CHAR(09) + CHAR(09) + '-- Log Row - ERROR' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SELECT	@Success		= 0,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + '@ErrorId		= ERROR_NUMBER(),' + CHAR(10)
							+ CHAR(09) + CHAR(09) +  CHAR(09) + CHAR(09) + '@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'''') + ISNULL('' -- STEP: '' + @Step, '''')' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'EXEC dbo.LOG_Data_Error @HeaderId, @LogId, ''Error In Main Loop'', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + CHAR(09) + 'UPDATE ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'SET	Error		= CASE WHEN ISNULL(ERROR,'''') = '''' THEN '''' ELSE ERROR + ''; '' END' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + CHAR(09) + '+ ''Error Number: '' + CAST(@ErrorId AS NVARCHAR(50)) + ''; Error Message: '' + @ErrorMessage,' + CHAR(10)
							+ CHAR(09) + CHAR(09) + CHAR(09) + 'RowAction	= ''ERROR''' + CHAR(10)
							+ CHAR(09) + CHAR(09) + 'WHERE RowAction IN (''INSERT'', ''UPDATE'', ''DELETE'')' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'END CATCH' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + '--------------------------' + CHAR(10)
							+ CHAR(09) + '----- Log Row - Stop -----' + CHAR(10)
							+ CHAR(09) + '--------------------------' + CHAR(10)
							+ CHAR(09) + 'SET @Step = ''Stop Log''' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'EXEC dbo.LOG_Data_Stop @HeaderId, @LogId, @Success, @StageTableName' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'SET NOCOUNT OFF' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'RETURN @Success' + CHAR(10)
							+ CHAR(10)
							+ 'END' + CHAR(10)
							+ 'GO'


--Generate Stage Table Code
SELECT @SQL_STG				= 'DROP TABLE IF EXISTS ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE TABLE ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ '(' + CHAR(10)
							+ CHAR(09) + 'HeaderId					UNIQUEIDENTIFIER,' + CHAR(10)
							+ CHAR(09) + 'LogId						UNIQUEIDENTIFIER,' + CHAR(10)
							+ CHAR(09) + 'RowId						UNIQUEIDENTIFIER DEFAULT NEWSEQUENTIALID(),' + CHAR(10)
							+ ISNULL(
										(
											CHAR(09) + '-- #### REVIEW FIELDS - START' + CHAR(10)
											+(
												SELECT CHAR(9) + CRM_Schema_Name 
													+ CHAR(9) + ISNULL(REPLICATE(CHAR(9), (CEILING((@MaxLen)/4.00) - FLOOR((LEN(CRM_Schema_Name))/4.00))), '')
													+ ISNULL(DT.SQLDataType + (CASE 
																					WHEN A.DataType = 'String' THEN '(' + CAST(A.[MaxLength] AS NVARCHAR(10)) + ')' 
																					WHEN A.DataType = 'Decimal' THEN '(23, 10)'
																					ELSE '' 
																				END) + ',', ''''', -- #### REVIEW MAPPING')
													+ CHAR(10)
												FROM dbo.DATA_Mapping AS DM WITH (NOLOCK)
													LEFT OUTER JOIN dbo.METADATA_Attribute AS A WITH (NOLOCK)
														ON DM.CRM_Entity_Name = A.Entity
															AND DM.CRM_Schema_Name = A.Field
													LEFT OUTER JOIN dbo.VW_DataType AS DT WITH (NOLOCK)
														ON A.DataType = DT.CRMDataType
												WHERE DM.CRM_Entity_Name = @EntityName
													AND [Migrate] IN ('YES', 'Y')
												ORDER BY CRM_Schema_Name 
												FOR XML PATH(''), TYPE
											 ).value('.','VARCHAR(MAX)')
											+ CHAR(09) + '-- #### REVIEW FIELDS - END' + CHAR(10)
										),
										CHAR(09) + '-- #### ADD MISSING FIELDS' + CHAR(10)
									)
							--+ CASE 
							--	WHEN @HasModifiedOn = 0 THEN + CHAR(09) + '	ModifiedOn					DATETIME,' + CHAR(10)
							--	ELSE ''
							--END
							--+ CHAR(09) + 'OverriddenCreatedOn			DATETIME,' + CHAR(10)
							+ CHAR(09) + 'RunDate						DATETIME,' + CHAR(10)
							+ CHAR(09) + 'RowAction					NVARCHAR(255),' + CHAR(10)
							+ CHAR(09) + 'Error						NVARCHAR(MAX),' + CHAR(10)
							+ CHAR(09) + 'SourceId					NVARCHAR(255),' + CHAR(10)
							+ CHAR(09) + 'SourceName					NVARCHAR(255)' + CHAR(10)
							+ ')' + CHAR(10)
							+ 'GO'


--Generate Stage Success Table Code
SELECT @SQL_Success			= 'DROP TABLE IF EXISTS ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + '_SUCCESS' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE TABLE ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + '_SUCCESS' + CHAR(10)
							+ '(' + CHAR(10)
							+ CHAR(09) + 'RowId					UNIQUEIDENTIFIER,' + CHAR(10)
							+ CHAR(09) + 'RunDate					DATETIME' + CHAR(10)
							+ ')' + CHAR(10)
							+ 'GO'


--Generate Stage Failure Table Code
SELECT @SQL_Failure			= 'DROP TABLE IF EXISTS ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + '_FAILURE' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE TABLE ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + '_FAILURE' + CHAR(10)
							+ '(' + CHAR(10)
							+ CHAR(09) + 'RowId					UNIQUEIDENTIFIER,' + CHAR(10)
							+ CHAR(09) + 'RunDate					DATETIME,' + CHAR(10)
							+ CHAR(09) + 'ErrorCode				INT,' + CHAR(10)
							+ CHAR(09) + 'ErrorColumn				INT,' + CHAR(10)
							+ CHAR(09) + 'CrmErrorMessage			NVARCHAR(3000)' + CHAR(10)
							+ ')' + CHAR(10)
							+ 'GO'


--Generate Merge Sproc
SELECT @SQL_Merge			= 'DROP PROCEDURE IF EXISTS ' + @SchemaName + '.MERGE_CRM_' + @EntityName + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE PROCEDURE ' + @SchemaName + '.MERGE_CRM_' + @EntityName + CHAR(10)
							+ CHAR(10)
							+ 'AS' + CHAR(10)
							+ CHAR(10)
							+ '/*' + CHAR(10)
							+ '** ObjectName	 ' + @SchemaName + '.MERGE_CRM_' + @EntityName + CHAR(10)
							+ '**' + CHAR(10) 
							+ '** Description:	Sync CRM Stage tables' + CHAR(10)
							+ '**' + CHAR(10)
							+ '** Example:		EXEC MERGE_CRM_' + @EntityName + CHAR(10)
							+ '**' + CHAR(10)
							+ '** Revision History' + CHAR(10)
							+ '** --------------------------------------------------------------------------' + CHAR(10)
							+ '** Date				Name			Description' + CHAR(10)
							+ '** --------------------------------------------------------------------------' + CHAR(10)
							+ '** ' + CONVERT(NVARCHAR(10), CAST(GETDATE() AS DATE), 20)  + '		' + @User + '		Initial Creation' + CHAR(10) 
							+ '*/' + CHAR(10) 
							+ CHAR(10)
							+ 'BEGIN' + CHAR(10)
							+ CHAR(10)
							+ CHAR(09) + 'DELETE A' + CHAR(10)
							+ CHAR(09) + 'FROM ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + ' AS A WITH (TABLOCK)' + CHAR(10)
							+ CHAR(09) + '	INNER JOIN	(' + CHAR(10)
							+ CHAR(09) + '					SELECT ''EntityId''		= EntityId' + CHAR(10)
							+ CHAR(09) + '					FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)' + CHAR(10)
							+ CHAR(09) + '					WHERE EntityName = ''' + @EntityName + '''' + CHAR(10)
							+ CHAR(10) +
							+ CHAR(09) + '					UNION' + CHAR(10)
							+ CHAR(10) +
							+ CHAR(09) + '					SELECT ''EntityId''		= ' +  CASE 
																								WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id -- ####'	
																								ELSE @PrimaryKeyFieldName 
																							END + CHAR(10)
							+ CHAR(09) + '					FROM ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + '_CHANGES WITH (NOLOCK)' + CHAR(10)
							+ CHAR(09) + '				) AS D' + CHAR(10)
							+ CHAR(09) + '		ON A.' +  CASE 
																WHEN @EntityName IN ('ActivityMimeAttachment', 'ListMember') THEN 'Id -- ####'	
																ELSE @PrimaryKeyFieldName 
															END
														+ ' = D.EntityId' + CHAR(10)
							+ CHAR(10) + 
							+ CHAR(09) + ';' + CHAR(10)
							+ CHAR(10) + 
							+ CHAR(09) + 'INSERT INTO ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ CHAR(09) + '(' + CHAR(10)
							+ ISNULL(
										(
											STUFF(
													(
														SELECT ',' + CHAR(10) + CHAR(09) + CHAR(09) + QUOTENAME(Field)
														FROM dbo.METADATA_Attribute AS A WITH (NOLOCK)
														WHERE Entity = @EntityName and Field not like '%yominame'
														ORDER BY Field
														FOR XML PATH(''), TYPE
													).value('.','VARCHAR(MAX)'),
													1,
													2,
													''
												)
											), 
											''
									)
							+ CHAR(10)
							+ CHAR(09) + ')' + CHAR(10)
SELECT @SQL_Merge			+= CHAR(09) + 'SELECT' 
							+ ISNULL(
										(
											STUFF(
													(
														SELECT ',' + CHAR(10) + CHAR(09) + CHAR(09) + CHAR(09) + QUOTENAME(Field)
														FROM dbo.METADATA_Attribute AS A WITH (NOLOCK)
														WHERE Entity = @EntityName and Field not like '%yominame'
														ORDER BY Field
														FOR XML PATH(''), TYPE
													).value('.','VARCHAR(MAX)'),
													1,
													4,
													''
												)
											), 
											''
									)
							+ CHAR(10)
							+ CHAR(09) + 'FROM ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + '_CHANGES WITH (NOLOCK)' + CHAR(10)
							+ CHAR(10)
							+ 'END' + CHAR(10)
							+ 'GO'


--Generate Columns for CRM and CHANGE Tables
SELECT @SQL_Columns			= '(' + CHAR(10)
							+ ISNULL(
										(
											STUFF(
													(
														SELECT ',' + CHAR(10) + CHAR(9) + QUOTENAME(a.Field) 
																+ CHAR(9) + ISNULL(REPLICATE(CHAR(9), (CEILING((ISNULL(@MaxLen_All, 40))/4.00) - FLOOR((LEN(QUOTENAME(a.Field)))/4.00))), '')
																+ ISNULL((CASE
																								WHEN a.DataType IN ('Virtual') and parent.DataType = 'MultiSelectPicklist' THEN 'NVARCHAR(4000)' 
																								WHEN A.DataType = 'String' THEN DT.SQLDataType + '(' + CAST(A.[MaxLength] AS NVARCHAR(10)) + ')' 
																								WHEN A.DataType = 'Decimal' THEN DT.SQLDataType + '(23, 10)' 
																								ELSE DT.SQLDataType 
																							END), ''''', -- #### REVIEW MAPPING')
														FROM dbo.METADATA_Attribute AS A WITH (NOLOCK)
															LEFT OUTER JOIN dbo.VW_DataType AS DT WITH (NOLOCK)
																ON A.DataType = DT.CRMDataType
															LEFT JOIN dbo.METADATA_Attribute parent on ISNULL(a.AttributeOf,'') = parent.Field and a.Entity = parent.Entity 


														WHERE A.Entity = @EntityName and a.Field not like '%yominame'
														ORDER BY a.Field
														FOR XML PATH(''), TYPE
													).value('.','VARCHAR(MAX)'),
													1,
													2,
													''
												)
											), 
											''
									)
							+ CHAR(10)
							+ ')' + CHAR(10)
							+ 'GO'


--Generate CRM Table Code
SELECT @SQL_CRM				= 'DROP TABLE IF EXISTS ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE TABLE ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + CHAR(10)
							+ @SQL_Columns
					
					
--Generate CHANGE Table Code
SELECT @SQL_Change			= 'DROP TABLE IF EXISTS ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + '_CHANGES' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET ANSI_NULLS ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'SET QUOTED_IDENTIFIER ON' + CHAR(10)
							+ 'GO' + CHAR(10)
							+ CHAR(10)
							+ 'CREATE TABLE ' + @SchemaName + '.' + ISNULL(@CRMTablePrefix + '_', '') + @EntityName + '_CHANGES' + CHAR(10)
							+ @SQL_Columns


--Generate INSERT Statement
SELECT @SQL_INSERT			= 'SELECT	''RowId''						= RowId,' + CHAR(10)
							+ ISNULL (
										(
											SELECT CHAR(09) + CHAR(09) + '''' + CRM_Schema_Name + '''' 
												+ CHAR(9) + ISNULL(REPLICATE(CHAR(9), (CEILING((@MaxLen + 2)/4.00) - FLOOR((LEN(CRM_Schema_Name) + 2)/4.00))), '')
												+ '= ' + CRM_Schema_Name + ',' 
												+ CHAR(10)
											FROM dbo.DATA_Mapping AS DM WITH (NOLOCK)
											WHERE DM.CRM_Entity_Name = @EntityName
												AND [Migrate] IN ('YES', 'Y')
											ORDER BY CRM_Schema_Name 
											FOR XML PATH(''), TYPE
										).value('.','VARCHAR(MAX)'),
										+ CHAR(9) + CHAR(09) + '--#### ADD MISSING FIELDS'
									)
							+ CHAR(9) + CHAR(09) + '''RunDate''					= RunDate' + CHAR(10)
							+ 'FROM ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + ' WITH (NOLOCK)' + CHAR(10)
							+ 'WHERE RowAction = ''INSERT'''
							+ CHAR(10) + CHAR(10)


--Generate UPDATE Statement
SELECT @SQL_UPDATE			= REPLACE(REPLACE(@SQL_INSERT, 'WHERE RowAction = ''INSERT''', 'WHERE RowAction = ''UPDATE'''), + CHAR(9) + CHAR(09) + '''OverriddenCreatedOn''		= OverriddenCreatedOn,' + CHAR(10), '')


--Generate DELETE Statement
SELECT @SQL_DELETE			= 'SELECT	''RowId''						= RowId,' + CHAR(10)
							+ CHAR(9) + CHAR(09) + '''' + @PrimaryKeyFieldName + '''			= ' + @PrimaryKeyFieldName + ',' + CHAR(10)
							+ CHAR(9) + CHAR(09) + '''RunDate''					= RunDate' + CHAR(10)
							+ 'FROM ' + @SchemaName + '.' + ISNULL(@StageTablePrefix + '_', '') + @EntityName + ' WITH (NOLOCK)' + CHAR(10)
							+ 'WHERE RowAction = ''DELETE'''


--Return Code
SELECT	'ETL_Sproc_Code'			= @SQL_Sproc,
		'STAGE_Table_Code'			= @SQL_STG,
		'SUCCESS_Table_Code'		= @SQL_Success,
		'FAILURE_Table_Code'		= @SQL_Failure,
		'CRM_Table_Code'			= @SQL_CRM,
		'CHANGES_Table_Code'		= @SQL_Change,
		'MERGE_Sproc_Code'			= @SQL_Merge,
		'SSIS_INSERT_Statement'		= @SQL_INSERT,
		'SSIS_UPDATE_Statement'		= @SQL_UPDATE,
		'SSIS_DELETE_Statement'		= @SQL_DELETE