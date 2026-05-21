
CREATE PROCEDURE [dbo].[MERGE_CRM_er_brokerofrecordrequest]

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_brokerofrecordrequest
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_brokerofrecordrequest
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-10-10		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_brokerofrecordrequest AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_brokerofrecordrequest'

						UNION

						SELECT 'EntityId'		= er_brokerofrecordrequestid
						FROM dbo.CRM_er_brokerofrecordrequest_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_brokerofrecordrequestid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_brokerofrecordrequest
	(
		[createdby],
		[createdbyname],
		[createdon],
		[er_accountexecutiveid],
		[er_accountexecutiveidname],
		[er_agencyid],
		[er_agencyidname],
		[er_brokerofrecordrequestid],
		[er_departmentid],
		[er_departmentidname],
		[er_name],
		[er_ncsrequestid],
		[er_policyid],
		[er_policyidname],
		[er_officeid],
		[er_groupid],
		[er_insuredname],
	    [er_acct_num],
		[importsequencenumber],
		[modifiedby],
		[modifiedbyname],
		[modifiedon],
		[overriddencreatedon],
		[ownerid],
		[owneridname],
		[owneridtype],
		[owneridyominame],
		[owningbusinessunit],
		[owningbusinessunitname],
		[owningteam],
		[owninguser],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename],
		[timezoneruleversionnumber],
		[utcconversiontimezonecode],
		[versionnumber]
	)
	SELECT	[createdby],
			[createdbyname],
			[createdon],
			[er_accountexecutiveid],
			[er_accountexecutiveidname],
			[er_agencyid],
			[er_agencyidname],
			[er_brokerofrecordrequestid],
			[er_departmentid],
			[er_departmentidname],
			[er_name],
			[er_ncsrequestid],
			[er_policyid],
			[er_policyidname],
			[er_officeid],
			[er_groupid],
			[er_insuredname],
	        [er_acct_num],
			[importsequencenumber],
			[modifiedby],
			[modifiedbyname],
			[modifiedon],
			[overriddencreatedon],
			[ownerid],
			[owneridname],
			[owneridtype],
			[owneridyominame],
			[owningbusinessunit],
			[owningbusinessunitname],
			[owningteam],
			[owninguser],
			[statecode],
			[statecodename],
			[statuscode],
			[statuscodename],
			[timezoneruleversionnumber],
			[utcconversiontimezonecode],
			[versionnumber]
	FROM dbo.CRM_er_brokerofrecordrequest_CHANGES WITH (NOLOCK)

END