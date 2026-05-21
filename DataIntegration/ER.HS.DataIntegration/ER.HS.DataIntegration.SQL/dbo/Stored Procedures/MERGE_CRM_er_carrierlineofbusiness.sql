
CREATE PROCEDURE dbo.MERGE_CRM_er_carrierlineofbusiness

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_carrierlineofbusiness
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_carrierlineofbusiness
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-10-27		HS.cfanse		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_carrierlineofbusiness AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_carrierlineofbusiness'

						UNION

						SELECT 'EntityId'		= er_carrierlineofbusinessid
						FROM dbo.CRM_er_carrierlineofbusiness_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_carrierlineofbusinessid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_carrierlineofbusiness
	(
		[createdby],
		[createdbyname],
		[createdbyyominame],
		[createdon],
		[createdonbehalfby],
		[createdonbehalfbyname],
		[createdonbehalfbyyominame],
		[er_carrierid],
		[er_carrieridname],
		[er_carrieridyominame],
		[er_carrierlineofbusinessid],
		[er_isvalidforcommission],
		[er_isvalidforcommissionname],
		[er_isvalidforinsurance],
		[er_isvalidforinsurancename],
		[er_lineofbusinessid],
		[er_lineofbusinessidname],
		[er_name],
		[importsequencenumber],
		[modifiedby],
		[modifiedbyname],
		[modifiedbyyominame],
		[modifiedon],
		[modifiedonbehalfby],
		[modifiedonbehalfbyname],
		[modifiedonbehalfbyyominame],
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
			[createdbyyominame],
			[createdon],
			[createdonbehalfby],
			[createdonbehalfbyname],
			[createdonbehalfbyyominame],
			[er_carrierid],
			[er_carrieridname],
			[er_carrieridyominame],
			[er_carrierlineofbusinessid],
			[er_isvalidforcommission],
			[er_isvalidforcommissionname],
			[er_isvalidforinsurance],
			[er_isvalidforinsurancename],
			[er_lineofbusinessid],
			[er_lineofbusinessidname],
			[er_name],
			[importsequencenumber],
			[modifiedby],
			[modifiedbyname],
			[modifiedbyyominame],
			[modifiedon],
			[modifiedonbehalfby],
			[modifiedonbehalfbyname],
			[modifiedonbehalfbyyominame],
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
	FROM dbo.CRM_er_carrierlineofbusiness_CHANGES WITH (NOLOCK)

END