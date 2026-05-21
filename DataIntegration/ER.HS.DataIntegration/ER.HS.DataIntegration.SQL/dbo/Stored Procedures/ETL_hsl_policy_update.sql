

CREATE PROCEDURE [dbo].[ETL_hsl_policy_update]
(
	@HeaderId		UNIQUEIDENTIFIER,
	@RunDate		DATETIME
)
AS

/*
** ObjectName:	 dbo.ETL_hsl_policy_update
**
** Description:
**
** Example:	EXEC dbo.ETL_hsl_policy_update '07004568-C442-4242-9F56-E956F065CAD3', '2019-01-01'
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-12-15		HS.cfanse		Initial Creation
*/

BEGIN

	SET NOCOUNT ON

	DECLARE	@LogId				UNIQUEIDENTIFIER = NULL,
			@Success			BIT				= 1,
			@ErrorId			NVARCHAR(50)	= NULL,
			@ErrorMessage		NVARCHAR(2000)	= NULL,
			@StageTableName		NVARCHAR(50)	= 'dbo.STG_hsl_policy_update',
			@TargetEntityName	NVARCHAR(50)	= 'hsl_policy',
			@Step				NVARCHAR(1000)	= ''

	---------------------------
	----- Log Row - Start -----
	---------------------------
	SET @Step = 'Create Log Row'

	EXEC dbo.LOG_Data_Start @HeaderId, @LogId OUTPUT, 'hsl_policy_update - Procedure', @StageTableName, @TargetEntityName

	----------------------------
		----- Begin Processing -----
	----------------------------
	--Run Sproc Logic
	BEGIN TRY

		----------------------------------------------------
		----- Declare Variables and Set Initial Values -----
		----------------------------------------------------
		SET @Step = 'Declare Varialbles and Set Initial Values'

		--------------------------------------------------
		----- Load Data from Source into STAGE Table -----
		--------------------------------------------------
		SET @Step = 'Load Data from Source into STAGE Table'

		INSERT INTO dbo.STG_hsl_policy_update
		  ( 
           [HeaderId]
           ,[LogId]
           	,hsl_policyid
           ,[er_carrier_customer_id_update]
           ,[er_commissioncarrierid_update]
           ,[er_departmentid_update]
           ,[er_effectivedate_update]
           ,[er_eligibleemployees_update]
           ,[er_insurancecarrierid_update]
           ,[er_numenrolled_update]
           ,[er_associationid_update]
           ,[er_paymentfrequencyid_update]
           ,[er_policynumberupdate]
           ,[er_renewaldate_update]
		   ,er_ncsrequestid
           ,[er_ncsrequeststatus]           
           ,[RunDate]
           ,[RowAction]
           ,[Error]
           ,[SourceId]
           ,[SourceName])
		SELECT	'HeaderId'								= @HeaderId,
				'LogId'									= @LogId,
				-- #### REVIEW FIELDS - START
				'hsl_policyid'							=crm.hsl_policyid,
				'er_carrier_customer_id_update'			=NULL,
				'er_commissioncarrierid_update'			=NULL,
				'er_departmentid_update'				=NULL,
				'er_effectivedate_update'				=NULL,
				'er_eligibleemployees_update'			=NULL,
				'er_insurancecarrierid_update'			=NULL,
				'er_numenrolled_update'					=NULL,
				'er_associationid_update'				=NULL,
				'er_paymentfrequencyid_update'			=NULL,
				'er_policynumberupdate'					=NULL,
				'er_renewaldate_update'					=NULL,
				
				-- In the integration package there will be two data flows,
				--  1) when the ncsrequeststatus is null (aka approved), it will clear out all the values
				--  2) when the ncsrequeststatus is not null (aka still open),  it will jsut set the current ncsrequeststatus
				'er_ncsrequestid'						= CASE WHEN ncs.req_status='CA APPROVED' THEN NULL ELSE crm.er_ncsrequestid END,
				'er_ncsrequeststatus'					= CASE WHEN ncs.req_status='CA APPROVED' THEN NULL ELSE ncs.req_status END,
								-- #### REVIEW FIELDS - END
				'RunDate'								= @RunDate,
				'RowAction'								= 'UPDATE',				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'Error'									= NULL,				-- #### LEAVE NULL UNLESS PRE CHECKING FOR ERRORS
				'SourceId'								= '####',		-- #### SPECIFY SOURCE ID
				'SourceName'							= 'ncs_web_users_request'		-- #### SPECIFY SOURCE TABLES(S) NAME
		-- #### PLEASE REVIEW AND CORRECT SOURCE TABLE(S) AND JOINS
		FROM dbo.CRM_hsl_policy crm
		INNER JOIN [informix].[ncs_web_users_request] ncs  ON crm.er_ncsrequestid= CONVERT(varchar(50), ncs.request_id)
		--where ncs.request_id='576486'

			


		

	END TRY
	BEGIN CATCH
		-- Log Row - ERROR
		SELECT	@Success		= 0,
				@ErrorId		= ERROR_NUMBER(),
				@ErrorMessage	= ISNULL(ERROR_MESSAGE(),'') + ISNULL(' -- STEP: ' + @Step, '')

		EXEC dbo.LOG_Data_Error @HeaderId, @LogId, 'Error In Main Loop', @ErrorId, @ErrorMessage, @StageTableName, NULL, @TargetEntityName

		UPDATE dbo.STG_hsl_policy_update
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