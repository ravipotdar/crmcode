
CREATE PROCEDURE [dbo].[MERGE_CRM_er_commissions]

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_commissions
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_commissions
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-02-11		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_commissions AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_commissions'

						UNION

						SELECT 'EntityId'		= er_commissionsid
						FROM dbo.CRM_er_commissions_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_commissionsid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_commissions
	(
		[createdby],
		[createdon],
		[er_agent_cov_comm_id],
		[er_agentid],
		[er_agentidname],
		[er_agentrole],
		[er_agentrolename],
		[er_commissionsid],
		[er_commissiontype],
		[er_commissiontypename],
		[er_effectivedate],
		[er_expirationdate],
		[er_name],
		[er_nonpay],
		[er_nonpayname],
		[er_payablepct_yr1],
		[er_payablepct_yr2],
		[er_payablepct_yr3],
		[er_payablepepm_yr1],
		[er_payablepepm_yr1_base],
		[er_payablepepm_yr2],
		[er_payablepepm_yr2_base],
		[er_payablepepm_yr3],
		[er_payablepepm_yr3_base],
		[er_percentof],
		[er_percentofname],
		[er_policyid],
		[er_policyidname],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename],
		[transactioncurrencyid],
		[er_isprimary]
	)
	SELECT	[createdby],
		[createdon],
		[er_agent_cov_comm_id],
		[er_agentid],
		[er_agentidname],
		[er_agentrole],
		[er_agentrolename],
		[er_commissionsid],
		[er_commissiontype],
		[er_commissiontypename],
		[er_effectivedate],
		[er_expirationdate],
		[er_name],
		[er_nonpay],
		[er_nonpayname],
		[er_payablepct_yr1],
		[er_payablepct_yr2],
		[er_payablepct_yr3],
		[er_payablepepm_yr1],
		[er_payablepepm_yr1_base],
		[er_payablepepm_yr2],
		[er_payablepepm_yr2_base],
		[er_payablepepm_yr3],
		[er_payablepepm_yr3_base],
		[er_percentof],
		[er_percentofname],
		[er_policyid],
		[er_policyidname],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename],
		[transactioncurrencyid],
		[er_isprimary]
	FROM dbo.CRM_er_commissions_CHANGES WITH (NOLOCK)

END