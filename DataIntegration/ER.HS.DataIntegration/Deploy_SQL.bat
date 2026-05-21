@echo off
REM you will need sqlpackage installed to run these scripts
REM `dotnet tool install -g microsoft.sqlpackage` and restart the command line.

if "%~1"=="" (
  echo Error: missing server.
  exit /b 1
)

if "%~2"=="" (
  echo Error: missing database.
  exit /b 1
)
set msbuild="C:\Program Files\Microsoft Visual Studio\2022\Enterprise\MSBuild\Current\Bin\MSBuild.exe"
%msbuild% %~dp0ER.HS.DataIntegration.SQL\ER.HS.DataIntegration.SQL.sqlproj 

echo Target Server: %1
echo Target Database: %2

sqlpackage /Action:Publish ^
	/TargetConnectionString:"Data Source=%1;Initial Catalog=%2;Integrated Security=SSPI;Trust Server Certificate=True;" ^
	/SourceFile:".\ER.HS.DataIntegration.SQL\bin\Debug\ER.HS.DataIntegration.SQL.dacpac"  ^
	/p:ExcludeObjectTypes="Users;Logins;Permissions;RoleMembership;DatabaseRoles;ServerRoles;ServerRoleMembership;Sequences;Defaults;Rules;DatabaseTriggers;ClrUserDefinedTypes;Assemblies;XmlSchemaCollections;FullTextCatalogs;FullTextStoplists;SearchPropertyLists;PartitionSchemes;PartitionFunctions;Filegroups;FileTables;Queues;Services;Routes;Contracts;MessageTypes;BrokerPriorities;RemoteServiceBindings;SecurityPolicies;Certificates;SymmetricKeys;AsymmetricKeys;ColumnMasterKeys;ColumnEncryptionKeys;Credentials;ExternalDataSources;ExternalFileFormats;ExternalTables;LinkedServers;LinkedServerLogins;Audits;ServerAuditSpecifications;DatabaseAuditSpecifications" ^
	/p:ScriptDatabaseOptions=false ^
	/p:BlockOnPossibleDataLoss=false ^
	/p:DropObjectsNotInSource=true ^
	/p:IgnorePermissions=true ^
	/p:IgnoreRoleMembership=true