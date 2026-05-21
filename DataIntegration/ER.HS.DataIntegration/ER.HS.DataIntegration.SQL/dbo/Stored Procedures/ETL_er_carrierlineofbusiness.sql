
CREATE PROCEDURE dbo.ETL_er_carrierlineofbusiness
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_carrierlineofbusiness
**
** Description:
**
** Example:	EXEC dbo.ETL_er_carrierlineofbusiness '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-10-27		HS.cfanse		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_carrierlineofbusiness',
			@TargetEntityName	NVARCHAR(50)	= 'er_carrierlineofbusiness',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_carrierlineofbusiness - Procedure', @StageTableName, @TargetEntityName

	----------------------------
	----- Begin Processing -----
	----------------------------
	--Run Sproc Logic
	BEGIN TRY

		----------------------------------------------------
		----- Declare Variables and Set Initial Values -----
		----------------------------------------------------
		SET @Step = 'Declare Varialbles and Set Initial Values'

		--Declare Variables
		DECLARE	@OwnerId				UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerId'),
				@OwnerIdType			NVARCHAR(50)		= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'OwnerIdType'),
				@TransactionCurrencyId	UNIQUEIDENTIFIER	= (SELECT TOP 1 FieldValue FROM dbo.DEFAULT_Values WITH (NOLOCK) WHERE FieldName = 'TransactionCurrencyId')


		--------------------------------------------
		----- Declare and Populate Temp Tables -----
		--------------------------------------------
		SET @Step = 'Declare and Populate Temp Tables'

		--Make Sure Temp Tables Don't Exist
		DROP TABLE IF EXISTS #tmpTable

		-- #### DELETE SECTION IF NOT NEEDED


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_er_carrierlineofbusiness
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			er_carrierid,
			er_carrierlineofbusinessid,
			er_isvalidforcommission,
			er_isvalidforinsurance,
			er_lineofbusinessid,
			er_name,
			-- #### REVIEW FIELDS - END
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	distinct 'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'er_carrierid'					= acc.accountid,
				'er_carrierlineofbusinessid'	= crm_carrier_lob.er_carrierlineofbusinessid,	-- #### REVIEW MAPPING
				'er_isvalidforcommission'		= CASE WHEN AC.carr_is_commcar='Y' then 1 ELSE 0 END,
				'er_isvalidforinsurance'		= CASE WHEN carr_is_broker='N' then 1 else 0 end,
				'er_lineofbusinessid'			= crm_lob.hsl_lineofbusinessid,
				'er_name'						= '',	-- #### REVIEW MAPPING
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= '####',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'agent_carr'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM informix.agent_carr AC
			INNER JOIN informix.ncs_web_carr_commschd_data CCD ON CCD.agent_carr_id = AC.agent_carr_id
			INNER JOIN  dbo.CRM_account acc on acc.er_agent_carr_id=ac.agent_carr_id and acc.er_agent_carr_id is not null
   			INNER JOIN informix.commschd COMM  ON COMM.comm_code_id = CCD.carr_comm_id
			INNER JOIN dbo.CRM_hsl_lineofbusiness crm_lob on crm_lob.er_instype=CCD.ins_type
   			INNER JOIN informix.dept_group_to_agent_carr dta ON AC.agent_carr_id = dta.agent_carr_id
			LEFT JOIN dbo.CRM_er_carrierlineofbusiness crm_carrier_lob ON crm_carrier_lob.er_carrierid= acc.accountid and crm_carrier_lob.er_lineofbusinessid=crm_lob.hsl_lineofbusinessid
			WHERE
   				AC.IsActive = 1
			--order by ac_description        --#### REVIEW JOIN


		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_carrierlineofbusiness AS Tgt
		USING (
					SELECT	er_carrierlineofbusinessid
					FROM dbo.CRM_er_carrierlineofbusiness WITH (NOLOCK)
				) AS Src
			ON Tgt.er_carrierlineofbusinessid = Src.er_carrierlineofbusinessid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE'

		WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		WHEN NOT MATCHED BY TARGET
			THEN INSERT (HeaderId, LogId, er_carrierlineofbusinessid, RunDate, RowAction, SourceName, SourceId)
				VALUES (@HeaderId, @LogId, Src.er_carrierlineofbusinessid, @RunDate, 'DELETE', 'D365', Src.er_carrierlineofbusinessid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	'er_carrierid'					= er_carrierid,
					'er_carrierlineofbusinessid'	= er_carrierlineofbusinessid,
					'er_isvalidforcommission'		= er_isvalidforcommission,
					'er_isvalidforinsurance'		= er_isvalidforinsurance,
					'er_lineofbusinessid'			= er_lineofbusinessid
					--'er_name'						= ISNULL(er_name, '')
			FROM dbo.STG_er_carrierlineofbusiness WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	'er_carrierid'					= er_carrierid,
					'er_carrierlineofbusinessid'	= er_carrierlineofbusinessid,
					'er_isvalidforcommission'		= er_isvalidforcommission,
					'er_isvalidforinsurance'		= er_isvalidforinsurance,
					'er_lineofbusinessid'			= er_lineofbusinessid
					--'er_name'						= ISNULL(er_name, '')
			FROM dbo.CRM_er_carrierlineofbusiness WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_carrierlineofbusiness AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_carrierlineofbusinessid = SKP.er_carrierlineofbusinessid

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')
		print @ErrorMessage

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_carrierlineofbusiness
		SET	Error		= CASE WHEN ISNULL(ERROR,'') = '' THEN '' ELSE ERROR + '; ' END
							+ 'Error Number: ' + CAST(@ErrorId AS NVARCHAR(50)) + '; Error Message: ' + @ErrorMessage,
			RowAction	= 'ERROR'
		WHERE RowAction IN ('INSERT', 'UPDATE', 'DELETE')

	END CATCH

	--------------------------
	----- Log Row - Stop -----
	--------------------------
	SET @Step = 'Stop Log'

	EXEC dbo.LOG_Data_Stop @HeaderId, @LogId, @Success, @StageTableName

	SET NOCOUNT OFF

	RETURN @Success

END