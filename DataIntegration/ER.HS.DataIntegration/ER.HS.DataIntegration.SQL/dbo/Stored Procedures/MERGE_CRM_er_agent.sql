
CREATE PROCEDURE [dbo].[MERGE_CRM_er_agent]

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_agent
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_agent
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-01-22		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_agent AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_agent'

						UNION

						SELECT 'EntityId'		= er_agentid
						FROM dbo.CRM_er_agent_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_agentid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_agent
	(
		[createdby],
		[createdon],
		[er_agency],
		[er_agent],
		[er_agent2],
		[er_agentid],
		[er_agenttype],
		[er_agenttypename],
		[er_branch],
		[er_branchname],
		[er_cometid],
		[er_name],
		[er_payee],
		[er_shortname],
		[er_state],
		[er_statename],
		[er_bob_ancillarywholesale],
		[er_bob_dblwholesale],
		[er_bob_mba],
		[er_bob_medicalwholesale],
		[er_bob_over65wholesale],
		[er_bob_under65wholesale],
		[er_bob_wholesale],
		[er_mostrecent_newbusiness],
		[er_mostrecent_policy],
		[er_oldestactivepolicy],
		[er_affiliateidcode],
		[er_affiliateidcodename],
		[er_mcode],
		[er_accountid],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename],
		[er_branchchoice],
		[er_branchchoicename]
	)
	SELECT	[createdby],
			[createdon],
			[er_agency],
			[er_agent],
			[er_agent2],
			[er_agentid],
			[er_agenttype],
			[er_agenttypename],
			[er_branch],
			[er_branchname],
			[er_cometid],
			[er_name],
			[er_payee],
			[er_shortname],
			[er_state],
			[er_statename],
			[er_bob_ancillarywholesale],
			[er_bob_dblwholesale],
			[er_bob_mba],
			[er_bob_medicalwholesale],
			[er_bob_over65wholesale],
			[er_bob_under65wholesale],
			[er_bob_wholesale],
			[er_mostrecent_newbusiness],
			[er_mostrecent_policy],
			[er_oldestactivepolicy],
			[er_affiliateidcode],
			[er_affiliateidcodename],
			[er_mcode],
			[er_accountid],
			[modifiedby],
			[modifiedon],
			[ownerid],
			[owneridtype],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename],
			[er_branchchoice],
			[er_branchchoicename]
	FROM dbo.CRM_er_agent_CHANGES WITH (NOLOCK)

END