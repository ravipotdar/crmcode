 

CREATE PROCEDURE dbo.MERGE_CRM_er_regedcarrieraccount

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_regedcarrieraccount
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_regedcarrieraccount
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2026-01-09		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_regedcarrieraccount AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_regedcarrieraccount'

						UNION

						SELECT 'EntityId'		= er_regedcarrieraccountid
						FROM dbo.CRM_er_regedcarrieraccount_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_regedcarrieraccountid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_regedcarrieraccount
	(
		[createdby],
		[createdbyname],
		[createdon],
		[er_carrier_acct_id],
		[er_carrierid],
		[er_carrieridname],
		[er_name],
		[er_regedcarrieraccountid],
		[modifiedby],
		[modifiedbyname],
		[modifiedon],
		[ownerid],
		[owneridname],
		[owneridtype],
		[owningbusinessunit],
		[owningbusinessunitname],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT	[createdby],
			[createdbyname],
			[createdon],
			[er_carrier_acct_id],
			[er_carrierid],
			[er_carrieridname],
			[er_name],
			[er_regedcarrieraccountid],
			[modifiedby],
			[modifiedbyname],
			[modifiedon],
			[ownerid],
			[owneridname],
			[owneridtype],
			[owningbusinessunit],
			[owningbusinessunitname],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename]
	FROM dbo.CRM_er_regedcarrieraccount_CHANGES WITH (NOLOCK)

END