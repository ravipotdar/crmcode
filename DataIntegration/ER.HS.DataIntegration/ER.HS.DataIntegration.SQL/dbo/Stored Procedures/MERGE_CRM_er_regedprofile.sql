 

CREATE PROCEDURE dbo.MERGE_CRM_er_regedprofile

AS

/*
** ObjectName	 dbo.MERGE_CRM_er_regedprofile
**
** Description:	Sync CRM Stage tables
**
** Example:		EXEC MERGE_CRM_er_regedprofile
**
** Revision History
** --------------------------------------------------------------------------
** Date				Name			Description
** --------------------------------------------------------------------------
** 2025-03-12		HS.SEkhe		Initial Creation
*/

BEGIN

	DELETE A
	FROM dbo.CRM_er_regedprofile AS A WITH (TABLOCK)
		INNER JOIN	(
						SELECT 'EntityId'		= EntityId
						FROM dbo.CRM_Entity_DELETE WITH (NOLOCK)
						WHERE EntityName = 'er_regedprofile'

						UNION

						SELECT 'EntityId'		= er_regedprofileid
						FROM dbo.CRM_er_regedprofile_CHANGES WITH (NOLOCK)
					) AS D
			ON A.er_regedprofileid = D.EntityId

	;

	INSERT INTO dbo.CRM_er_regedprofile
	(
		[createdby],
		[createdon],
		[er_cometid],
		[er_dba],
		[er_mcode],
		[er_name],
		[er_npn],
		[er_profilekey],
		[er_profilestatus],
		[er_profilestatusname],
		[er_profiletypechoice],
		[er_profiletypechoicename],
		[er_regedprofileid],
		[er_stateid],
		[er_stateidname],
		[er_tin],
		[er_business_city],
		[er_business_country],
		[er_business_county],
		[er_business_line1],
		[er_business_line2],
		[er_business_state],
		[er_business_stateid],
		[er_business_stateidname],
		[er_business_zip],
		[er_home_city],
		[er_home_country],
		[er_home_county],
		[er_home_line1],
		[er_home_line2],
		[er_home_state],
		[er_home_stateid],
		[er_home_stateidname],
		[er_home_zip],
		[er_mail_city],
		[er_mail_country],
		[er_mail_county],
		[er_mail_line1],
		[er_mail_line2],
		[er_mail_state],
		[er_mail_stateid],
		[er_mail_stateidname],
		[er_mail_zip],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	)
	SELECT	
		[createdby],
		[createdon],
		[er_cometid],
		[er_dba],
		[er_mcode],
		[er_name],
		[er_npn],
		[er_profilekey],
		[er_profilestatus],
		[er_profilestatusname],
		[er_profiletypechoice],
		[er_profiletypechoicename],
		[er_regedprofileid],
		[er_stateid],
		[er_stateidname],
		[er_tin],
		[er_business_city],
		[er_business_country],
		[er_business_county],
		[er_business_line1],
		[er_business_line2],
		[er_business_state],
		[er_business_stateid],
		[er_business_stateidname],
		[er_business_zip],
		[er_home_city],
		[er_home_country],
		[er_home_county],
		[er_home_line1],
		[er_home_line2],
		[er_home_state],
		[er_home_stateid],
		[er_home_stateidname],
		[er_home_zip],
		[er_mail_city],
		[er_mail_country],
		[er_mail_county],
		[er_mail_line1],
		[er_mail_line2],
		[er_mail_state],
		[er_mail_stateid],
		[er_mail_stateidname],
		[er_mail_zip],
		[modifiedby],
		[modifiedon],
		[ownerid],
		[owneridtype],
		[statecode],
		[statecodename],
		[statuscode],
		[statuscodename]
	FROM dbo.CRM_er_regedprofile_CHANGES WITH (NOLOCK)

END