
CREATE PROCEDURE dbo.MERGE_CRM_hsl_lineofbusiness

AS

/*
** ObjectName	 dbo.MERGE_CRM_hsl_lineofbusiness
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_hsl_lineofbusiness
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2026-02-06		HS.Elabashosky		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_hsl_lineofbusiness AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'hsl_lineofbusiness'

						UNION

						SELECT 'EntityId'		= hsl_lineofbusinessid
						FROM dbo.CRM_hsl_lineofbusiness_CHANGES WITH (NOLOCK)
					) AS D
			ON A.hsl_lineofbusinessid = D.EntityId

	;

	INSERT INTO dbo.CRM_hsl_lineofbusiness
	(
		[createdby],
		[createdbyname],
		[createdon],
		[createdonbehalfby],
		[createdonbehalfbyname],
		[er_instype],
		[er_insurancetypegrouping],
		[er_insurancetypegroupingname],
		[er_insuredtype],
		[er_insuredtypename],
		[er_isdisabilitylob],
		[er_isdisabilitylobname],
		[er_linesofcoveragecode],
		[er_linesofcoveragecodename],
		[hsl_lineofbusinessid],
		[hsl_name],
		[importsequencenumber],
		[modifiedby],
		[modifiedbyname],
		[modifiedon],
		[modifiedonbehalfby],
		[modifiedonbehalfbyname],
		[overriddencreatedon],
		[ownerid],
		[owneridname],
		[owneridtype],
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
			[createdonbehalfby],
			[createdonbehalfbyname],
			[er_instype],
			[er_insurancetypegrouping],
			[er_insurancetypegroupingname],
			[er_insuredtype],
			[er_insuredtypename],
			[er_isdisabilitylob],
			[er_isdisabilitylobname],
			[er_linesofcoveragecode],
			[er_linesofcoveragecodename],
			[hsl_lineofbusinessid],
			[hsl_name],
			[importsequencenumber],
			[modifiedby],
			[modifiedbyname],
			[modifiedon],
			[modifiedonbehalfby],
			[modifiedonbehalfbyname],
			[overriddencreatedon],
			[ownerid],
			[owneridname],
			[owneridtype],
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
	FROM dbo.CRM_hsl_lineofbusiness_CHANGES WITH (NOLOCK)

END