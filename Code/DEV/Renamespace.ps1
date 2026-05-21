param(
    [string]$vsSolutionFolder = (Split-Path -Path $MyInvocation.MyCommand.Definition),
    [string]$templateRootNamespace = "ER.HS",
    [string]$templateCompany = "BackendTempCompany",
    [string]$templatePublisherPrefix = "BackendTempPubPre"
)

# Validation function
function Get-ValidInput {
    param (
        [string]$prompt,
        [string]$validationType
    )

    do {
        $userInput = Read-Host -Prompt $prompt
        $isValid = $false
        $errorMessage = ""

        switch ($validationType) {
            "Namespace" {
                if ([string]::IsNullOrWhiteSpace($userInput) -or ($userInput -match '\s')) {
                    $errorMessage = "The namespace should not contain spaces and should not be empty."
                } else {
                    $isValid = $true
                }
            }
            "Company" {
                if ([string]::IsNullOrWhiteSpace($userInput)) {
                    $errorMessage = "The company name should not be empty."
                } else {
                    $isValid = $true
                }
            }
            "PublisherPrefix" {
                if ($userInput -notmatch '^(?-i)[a-z][a-z0-9_]{1,7}$') {
                    $errorMessage = "The publisher prefix should be 2-8 characters long, start with a lowercase letter, be alphanumeric with underscores, and contain no spaces."
                } else {
                    $isValid = $true
                }
            }
        }

        if (-not $isValid) {
            Write-Host $errorMessage -ForegroundColor Red
        }
    } while (-not $isValid)

    return $userInput
}

# Validate inputs
$newRootNamespace = Get-ValidInput -prompt 'Enter the new root namespace, e.g., Customer or Customer.Something' -validationType 'Namespace'
$newCompany = Get-ValidInput -prompt 'Enter the new company name, e.g., Customer XYZ' -validationType 'Company'
$newPublisherPrefix = Get-ValidInput -prompt 'Enter the default publisher prefix for the customer (2-8 characters, starts with a lowercase letter, alphanumeric with underscores, no spaces), e.g., hhh_xyz or abc123' -validationType 'PublisherPrefix'

Write-Host "Starting the renaming process..." -ForegroundColor Cyan

# Regular expressions for file inclusion and exclusion
$filesExcludesRgx = "\\bin\\|\\obj\\|\\Build\\|\\packages\\|\\.vs\\|\\.git\\|\.resx|Renamespace.ps1"
$filesIncludesRgx = "\.sln|\.csproj|\.config|\.cs|\.nuspec|\.xml|\.js|\.json|\.md|\.ps1"

# Update text in all files
Get-ChildItem -Recurse -Path $vsSolutionFolder -File | ForEach-Object {
    $filePath = $_.FullName

    try {
        if ($filePath -match $filesExcludesRgx) {
            Write-Host "Skipped (excluded): $filePath" -ForegroundColor Yellow
            return
        }

        if ($filePath -notmatch $filesIncludesRgx) {
            Write-Host "Skipped (not included): $filePath" -ForegroundColor White
            return
        }

        $content = Get-Content $filePath -Raw
        $updatedContent = $content -replace [regex]::Escape($templateRootNamespace), $newRootNamespace
        $updatedContent = $updatedContent -replace [regex]::Escape($templateCompany), $newCompany
        $updatedContent = $updatedContent -replace $templatePublisherPrefix.ToLower(), $newPublisherPrefix.ToLower()
        $updatedContent = $updatedContent -replace $templatePublisherPrefix.ToUpper(), $newPublisherPrefix.ToUpper()
        $updatedContent = $updatedContent -replace $templatePublisherPrefix, $newPublisherPrefix

        if ($content -ne $updatedContent) {
            # Previously used Set-Content (Set-Content $filePath -Value $updatedContent -Encoding UTF8), but it appends a new line at the end of the file.
            $updatedContent | Out-File -FilePath $filePath -Encoding utf8 -NoNewline
            Write-Host "Updated content in: $filePath" -ForegroundColor Green
        } else {
            Write-Host "No changes needed: $filePath" -ForegroundColor Blue
        }
    } catch {
        Write-Host "Failed to process content: $filePath - $_" -ForegroundColor Red
    }
}

# Rename `.csproj` files
Write-Host "Renaming `.csproj` files..." -ForegroundColor Cyan
Get-ChildItem -Recurse -Path $vsSolutionFolder -Filter "*.csproj" | ForEach-Object {
    $filePath = $_.FullName
    $newFileName = $_.Name -replace [regex]::Escape($templateRootNamespace), $newRootNamespace
    $newFilePath = Join-Path -Path ($_.DirectoryName) -ChildPath $newFileName

    try {
        Rename-Item -Path $filePath -NewName $newFileName
        Write-Host "Renamed `.csproj` file: $filePath to $newFilePath" -ForegroundColor Green
    } catch {
        Write-Host "Failed to rename `.csproj` file: $filePath - $_" -ForegroundColor Red
    }
}

# Rename folders containing the old namespace
Write-Host "Renaming folders..." -ForegroundColor Cyan
Get-ChildItem -Recurse -Directory -Path $vsSolutionFolder | Sort-Object FullName -Descending | ForEach-Object {
    $folderPath = $_.FullName

    if ($_.Name -match [regex]::Escape($templateRootNamespace)) {
        try {
            $newFolderName = $_.Name -replace [regex]::Escape($templateRootNamespace), $newRootNamespace
            $newFolderPath = Join-Path -Path ($_.Parent.FullName) -ChildPath $newFolderName
            Rename-Item -Path $folderPath -NewName $newFolderName
            Write-Host "Renamed folder: $folderPath to $newFolderPath" -ForegroundColor Green
        } catch {
            Write-Host "Failed to rename folder: $folderPath - $_" -ForegroundColor Red
        }
    }
}

# Rename solution file
Write-Host "Renaming solution file (.sln)..." -ForegroundColor Cyan
$slnFile = Get-ChildItem -Path $vsSolutionFolder -Filter "*.sln" | Where-Object {
    $_.Name -match [regex]::Escape($templateRootNamespace)
}

if ($null -ne $slnFile) {
    try {
        $newSlnName = $slnFile.Name -replace [regex]::Escape($templateRootNamespace), $newRootNamespace
        Rename-Item -Path $slnFile.FullName -NewName $newSlnName
        Write-Host "Renamed solution file: $($slnFile.FullName) to $newSlnName" -ForegroundColor Green
    } catch {
        Write-Host "Failed to rename solution file: $($slnFile.FullName) - $_" -ForegroundColor Red
    }
} else {
    Write-Host "No solution file found matching the root namespace." -ForegroundColor Yellow
}

# Final cleanup and summary
Write-Host "`nUpdate completed successfully!" -ForegroundColor Green
Write-Host "Solution namespace changed from '$templateRootNamespace' to '$newRootNamespace'."
Write-Host "Project files, folders, references, and solution file have been updated."
