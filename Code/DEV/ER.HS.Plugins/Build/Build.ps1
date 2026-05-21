###################################################################################################
###
###  build.ps1 -- PowerShell script called in Visual Studio post-build step.
###
param
(
[string]$targetDir,
[string]$targetFile,
[string]$targetName
)

$ErrorActionPreference = "Stop"

try {

	# Write-Host "param targetDir: $targetDir"
	# Write-Host "param targetFile: $targetFile"
	# Write-Host "param targetName: $targetName"

	$targetDir = $targetDir.Trim().TrimEnd('\')
	$mergeFolderName = "merged"
	$mergeFolder = Join-Path $targetDir $mergeFolderName
	$libFolder = Join-Path $mergeFolder "\lib"
	$buildFolder = $PSScriptRoot #Split-Path -path $MyInvocation.MyCommand.Definition

	# Write-Host "targetDir: $targetDir"
	# Write-Host "mergeFolder: $mergeFolder"
	# Write-Host "libFolder: $libFolder"
	# Write-Host "buildFolder: $buildFolder"

	# Clean up the temp folder from possible previous builds
	if (Test-Path $mergeFolder) {
		Remove-Item "$mergeFolder" -Recurse -Force -ErrorAction Stop | Out-Null
	}
	mkdir $mergeFolder | Out-Null


	### Copy all of the output files to the merged folder for ILMerging
	Get-ChildItem $targetDir -Recurse -Exclude "$mergeFolderName" | ForEach-Object {
		$dest = Join-Path $mergeFolder $_.Name
		Copy-Item $_ -Destination $dest
	} | Out-Null


	###  Copy the built plugin assembly and library files to temporary folder
	###  SDK dlls that are on the CRM server should be libraries rather than ILMerged in

	$toMove = @(
		$targetFile, "$targetName.pdb", 
		"Microsoft.Crm.Sdk.Proxy.dll", "Microsoft.Xrm.Sdk.dll", 
		"Microsoft.Xrm.Sdk.Workflow.dll", "Microsoft.IdentityModel.dll",
		"Microsoft.Bcl.AsyncInterfaces.dll",
		"System.Buffers.dll", "System.Memory.dll", "System.Numerics.Vectors.dll",
		"System.Runtime.CompilerServices.Unsafe.dll", "System.Threading.Tasks.Extensions.dll",
		"System.ValueTuple.dll"
	)

	$toMove | ForEach-Object {
		$copySource = "$mergeFolder\$_"
		$copyDestination = "$libFolder\$_"
		if (Test-Path $copySource) {
			New-Item -ItemType File -Path $copyDestination -Force | Out-Null
			Move-Item $copySource $copyDestination -force <# -Verbose #> | Out-Null
		}
	}


	###  Make sure that any references that need to be ILMerged in are marked as Copy Local
	# $ilmergeExe = $buildFolder + "\ilmerge.exe"
	# & $ilmergeExe /wildcards /lib:"$libFolder" /keyfile:"$buildFolder\Key.snk" /targetplatform:"v4,C:\Program Files (x86)\Reference Assemblies\Microsoft\Framework\.NETFramework\v4.5.2" /out:"$mergeFolder\$targetFile" "$libFolder\$targetFile"  "$mergeFolder\*.dll"
  $ilmergeExe = $buildFolder + "\ilrepack.exe"


	$mergeOutput = & $ilmergeExe /wildcards /log:"$mergeFolder\ilrepack_log.log" /parallel `
		/lib:"$libFolder" /keyfile:"$buildFolder\key.snk" `
		/targetplatform:"v4,C:\Program Files (x86)\Reference Assemblies\Microsoft\Framework\.NETFramework\v4.6.2" `
		/out:"$mergeFolder\$targetFile" `
		"$libFolder\$targetFile" `
		"$mergeFolder\*.dll"

	Write-Host `n

	if ($LASTEXITCODE -ne 0) {
		#Write-Host ($mergeOutput -split "`n")
		$mergeOutput
		exit $LASTEXITCODE
	}

	if (Test-Path "_POWERSHELLNOTENABLED.txt") {
		Remove-Item "_POWERSHELLNOTENABLED.txt"
	}


	# Error handling
} catch {
	Write-Host "Error in Build.ps1: $_`n"
	Write-Host `n
	exit 1
}
