

CREATE PROCEDURE [dbo].[ETL_er_agent_bob]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_er_agent
**
** Description:
**
** Example:	EXEC dbo.ETL_er_agent '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-03-25		HS.SEkhe		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_er_agent_bob',
			@TargetEntityName	NVARCHAR(50)	= 'er_agent',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'er_agent_bob - Procedure', @StageTableName, @TargetEntityName

	----------------------------
	----- Begin Processing -----
	----------------------------
	--Run Sproc Logic
	BEGIN TRY


		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_er_agent_bob
		(
			HeaderId,
			LogId,
			-- #### REVIEW FIELDS - START
			er_agentid,
			er_bob_AncillaryWholesale,
			er_bob_DBLWholesale,
			er_bob_MBA,
			er_bob_MedicalWholesale,
			er_bob_Over65Wholesale,
			er_bob_Under65Wholesale,
			er_bob_Wholesale,
			er_CometId,
			er_MostRecent_NewBusiness,
			er_MostRecent_Policy,
			er_OldestActivePolicy,
			-- #### REVIEW FIELDS - END
			RunDate,
			RowAction,
			Error,
			SourceId,
			SourceName
		)
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'er_agentid'					= crm_agent.er_agentid,
				'er_bob_AncillaryWholesale'		= agent_bob.er_bob_AncillaryWholesale,
				'er_bob_DBLWholesale'			= agent_bob.er_bob_DBLWholesale,
				'er_bob_MBA'					= agent_bob.er_bob_MBA,
				'er_bob_MedicalWholesale'		= agent_bob.er_bob_MedicalWholesale,
				'er_bob_Over65Wholesale'		= agent_bob.er_bob_Over65Wholesale,
				'er_bob_Under65Wholesale'		= agent_bob.er_bob_Under65Wholesale,
				'er_bob_Wholesale'				= agent_bob.er_bob_Wholesale,
				'er_CometId'					= crm_agent.er_CometId,
				'er_MostRecent_NewBusiness'		= agent_bob.er_MostRecent_NewBusiness,
				'er_MostRecent_Policy'			= agent_bob.er_MostRecent_Policy,
				'er_OldestActivePolicy'			= agent_bob.er_OldestActivePolicy,
				-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= 'er_CometId',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'agent'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM dbo.CRM_er_agent crm_agent WITH (NOLOCK)
		LEFT OUTER JOIN dbo.SRC_Bedrock_Agent_bob AS agent_bob WITH (NOLOCK)
		ON crm_agent.er_CometId=CAST(agent_bob.er_CometId AS NVARCHAR(10)) -- #User Story 200399: Int-20 Update to allow for non-numeric comet id. Some reocrds in CRM may have alphanumeric.
		WHERE ISNULL(crm_agent.er_CometId,'')!=''
		
			 


		----------------------------------------
		----- Set RowAction on STAGE Table -----
		----------------------------------------
		SET @Step = 'Set RowAction on STAGE Table'

		MERGE dbo.STG_er_agent_bob AS Tgt
		USING (
					SELECT	er_agentid
					FROM dbo.CRM_er_agent WITH (NOLOCK)
				) AS Src
			ON Tgt.er_agentid = Src.er_agentid

		WHEN MATCHED AND Tgt.RowAction IS NULL
			THEN UPDATE SET Tgt.RowAction		= 'UPDATE';

		--WHEN NOT MATCHED BY SOURCE AND Tgt.RowAction IS NULL
		--	THEN UPDATE SET Tgt.RowAction		= 'INSERT'

		--WHEN NOT MATCHED BY TARGET
		--	THEN INSERT (HeaderId, LogId, er_agentid, RunDate, RowAction, SourceName, SourceId)
		--		VALUES (@HeaderId, @LogId, Src.er_agentid, @RunDate, 'DELETE', 'D365', Src.er_agentid);


		----------------------------------
		----- Skip Unchanged Records -----
		----------------------------------
		SET @Step = 'Skip Unchanged Records'
		;
		WITH CTE AS
		(
			SELECT	
					'er_agentid'					= er_agentid,
					'er_bob_AncillaryWholesale'		= er_bob_AncillaryWholesale,
					'er_bob_DBLWholesale'			= er_bob_DBLWholesale,
					'er_bob_MBA'					= er_bob_MBA,
					'er_bob_MedicalWholesale'		= er_bob_MedicalWholesale,
					'er_bob_Over65Wholesale'		= er_bob_Over65Wholesale,
					'er_bob_Under65Wholesale'		= er_bob_Under65Wholesale,
					'er_bob_Wholesale'				= er_bob_Wholesale,
					'er_CometId'					= ISNULL(er_CometId, ''),
					'er_MostRecent_NewBusiness'		= er_MostRecent_NewBusiness,
					'er_MostRecent_Policy'			= er_MostRecent_Policy,
					'er_OldestActivePolicy'			= er_OldestActivePolicy
			FROM dbo.STG_er_agent_bob WITH (NOLOCK)
			WHERE RowAction  = 'UPDATE'

			INTERSECT

			SELECT	
					'er_agentid'					= er_agentid,
					'er_bob_AncillaryWholesale'		= er_bob_AncillaryWholesale,
					'er_bob_DBLWholesale'			= er_bob_DBLWholesale,
					'er_bob_MBA'					= er_bob_MBA,
					'er_bob_MedicalWholesale'		= er_bob_MedicalWholesale,
					'er_bob_Over65Wholesale'		= er_bob_Over65Wholesale,
					'er_bob_Under65Wholesale'		= er_bob_Under65Wholesale,
					'er_bob_Wholesale'				= er_bob_Wholesale,
					'er_CometId'					= ISNULL(er_CometId, ''),
					'er_MostRecent_NewBusiness'		= er_MostRecent_NewBusiness,
					'er_MostRecent_Policy'			= er_MostRecent_Policy,
					'er_OldestActivePolicy'			= er_OldestActivePolicy
			FROM dbo.CRM_er_agent WITH (NOLOCK)
		)
		UPDATE STG 
		SET RowAction = 'SKIP'
		FROM dbo.STG_er_agent_bob AS STG
			INNER JOIN CTE AS SKP
				ON STG.er_agentid = SKP.er_agentid;
 
	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_er_agent_bob
		SET	Error		= CASE WHEN ISNULL(ERROR,'') = '' THEN '' ELSE ERROR + '; ' END
							+ 'Error Number: ' + CAST(@ErrorId AS NVARCHAR(50)) + '; Error Message: ' + @ErrorMessage,
			RowAction	= 'ERROR'
		WHERE RowAction IN ('INSERT', 'UPDATE', 'DELETE');
		

	END CATCH

	--------------------------
	----- Log Row - Stop -----
	--------------------------
	SET @Step = 'Stop Log'

	EXEC dbo.LOG_Data_Stop @HeaderId, @LogId, @Success, @StageTableName;
	-- throw error for procedure failure
	IF(@Success=0)
		THROW 51000,@ErrorMessage,1; 

	SET NOCOUNT OFF

	RETURN @Success

END