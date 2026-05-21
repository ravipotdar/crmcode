# When running scripts directly from PowerShell, this using statement is needed to resolve error 
# 'Unable to find type [Connector.CrmServiceClient]'. Error is not encountered when running from
# VS Code PowerShell terminal.

using namespace Microsoft.Xrm.Tooling;
using namespace System.Management.Automation;

# Load HslDataversePowerShellModule
Invoke-Expression (Invoke-RestMethod 'https://gist.githubusercontent.com/jklosinski/c45cec524c35d146f2242cff3a60f35b/raw'); 
LoadHslDataversePowerShellModule #-Update

function GetHitachiUsername {
  if (!$global:hitachiUsername) {
    $global:hitachiUsername = Read-Host "Enter hsdyn username (ex: abc123 or abc123@hsdyn.com)"
    $global:hitachiUsername = MaybeAppendDomain -UserName $global:hitachiUsername -Domain 'hsdyn.com'
  }
  $global:hitachiUsername
} 

function MaybeAppendDomain {
  param(
    [Parameter(Mandatory)][string]$UserName,
    [Parameter(Mandatory)][string]$Domain
  )

  if ($UserName -notlike "*@$Domain") {
    return "$UserName@$Domain"
  }
  return $UserName
}

function GetOAuthConnection {
  param(
    [Parameter(Mandatory = $true)][string]$url,
    [Parameter(Mandatory = $true)][string]$username
  )

  $connectionInfo = @{
    Url = $url
    UserName = $username
    Password = ""
    ClientId = "51f81489-12ee-4a9e-aaae-a2591f45987d"
    RedirectUri = "app://58145B91-0C36-4500-8554-080854F2AC97"
  }

  $connectParams = @{
    TimeoutInSeconds  = (20 * 60)
    ErrorAction       = [ActionPreference]::Stop
    InformationAction = [ActionPreference]::Continue
    Verbose           = $true
    ConnectionString  = "AuthType=OAuth; LoginPrompt=auto; Url=$($connectionInfo.Url); UserName=$(
      $connectionInfo.UserName); Password=$($connectionInfo.Password
      ); AppId=$($connectionInfo.ClientId); RedirectUri=$($connectionInfo.RedirectUri
      ); TokenCacheStorePath=C:\\XrmToolingTokenCache\\crmServiceClient_oauth_cache.data; "
  }

  Get-DataverseConnection @connectParams 
}

