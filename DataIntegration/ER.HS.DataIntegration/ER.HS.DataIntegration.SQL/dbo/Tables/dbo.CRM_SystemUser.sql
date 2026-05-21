CREATE TABLE dbo.CRM_SystemUser
 (
    systemuserid				UNIQUEIDENTIFIER,
    fullname					NVARCHAR(200),
    firstname					NVARCHAR(256),
    isdisabled					BIT,
    lastname					NVARCHAR(256),
    middlename					NVARCHAR(50),
    jobtitle					NVARCHAR(100),
    internalemailaddress		NVARCHAR(100),
    domainname					NVARCHAR(1024),
    windowsliveid				NVARCHAR(1024),
    parentsystemuserid			UNIQUEIDENTIFIER,
    islicensedname				NVARCHAR(255)
)
GO