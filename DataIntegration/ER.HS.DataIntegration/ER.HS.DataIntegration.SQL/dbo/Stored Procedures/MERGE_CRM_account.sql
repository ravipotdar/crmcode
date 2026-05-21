
CREATE PROCEDURE [dbo].[MERGE_CRM_account]

AS

/*
** ObjectName	 dbo.MERGE_CRM_account
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_account
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-27		HS.ELabashosky		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_account AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'account'

						UNION

						SELECT 'EntityId'		= accountid
						FROM dbo.CRM_account_CHANGES WITH (NOLOCK)
					) AS D
			ON A.accountid = D.EntityId

	;

	INSERT INTO dbo.CRM_account
	(
	[accountid],
	[er_acct_num],
	[accountnumber],
	[createdby],
	[createdon],
	[er_accounttypechoice],
	[er_accounttypechoicename],
	[er_agent_carr_id],
	[er_commissioncarrieryn],
	[er_commissioncarrierynname],
	[er_insurancecarrieryn],
	[er_insurancecarrierynname],
	[er_associationcometid],
	[modifiedby],
	[modifiedon],	
	[name],
	[ownerid],
	[owneridtype],
	[statecode],
	[statecodename],
	[statuscode],
	[statuscodename],
	[address1_city],
	[address1_line1],
	[address1_line2],
	[address1_postalcode],
	[address1_stateorprovince],
	[hsl_stateid],
	[er_comet_associationacronym],
	[er_cometassociationname],
	[er_mcode],
	[er_cometname],
	[er_activepolicies],
	[er_expiredpolicies],
	[er_currentbroker],
	[er_officeid]
	)
	SELECT			
	[accountid],
	[er_acct_num],
	[accountnumber],
	[createdby],
	[createdon],
	[er_accounttypechoice],
	[er_accounttypechoicename],
	[er_agent_carr_id],
	[er_commissioncarrieryn],
	[er_commissioncarrierynname],
	[er_insurancecarrieryn],
	[er_insurancecarrierynname],
	[er_associationcometid],
	[modifiedby],
	[modifiedon],	
	[name],
	[ownerid],
	[owneridtype],
	[statecode],
	[statecodename],
	[statuscode],
	[statuscodename],
	[address1_city],
	[address1_line1],
	[address1_line2],
	[address1_postalcode],
	[address1_stateorprovince],
	[hsl_stateid],
	[er_comet_associationacronym],
	[er_cometassociationname],
	[er_mcode],
	[er_cometname],
	[er_activepolicies],
	[er_expiredpolicies],
	[er_currentbroker],
	[er_officeid]
	FROM dbo.CRM_account_CHANGES WITH (NOLOCK)

END