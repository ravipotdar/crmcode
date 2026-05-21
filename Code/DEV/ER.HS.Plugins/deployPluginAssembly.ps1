
using namespace System.Management.Automation;

$ErrorActionPreference = "Stop"

$url = "https://jklosinski.crm.dynamics.com/"
$configuration = "Release"
$assemblyPath = "$PSScriptRoot\bin\Release\net462\merged\ER.HS.Plugins.dll"


if (!$connection) {
  # Load HslDataversePowerShellModule and get connection
  . $PSScriptRoot\Build\deployHelpers.ps1
  $connection = GetOAuthConnection -url $url -username (GetHitachiUsername)
}

if (!(Get-Module -Name "PowerDataOps")) {
  # Install and load PowerDataOps module
  Install-Module -Name "PowerDataOps" -Scope CurrentUser -SkipPublisherCheck
  Import-Module -Name "PowerDataOps"
}

if ($script:connection) {
    Write-Host "Connected to $($connection.CrmConnectOrgUriActual.Host)" -ForegroundColor Green
}

Set-ExecutionPolicy Unrestricted -Scope Process
Build-VisualStudioSolution -Path "$PSScriptRoot\..\ER.HS.sln" `
 -Configuration $configuration -Clean $false

Upsert-XrmAssembly $script:connection $assemblyPath

Write-Host "Pushed $(Split-Path $assemblyPath -Leaf) to $($connection.CrmConnectOrgUriActual.Host)" -ForegroundColor Green