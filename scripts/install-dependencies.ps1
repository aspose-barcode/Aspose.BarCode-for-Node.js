$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false

$projectRoot = Split-Path -Parent $PSScriptRoot
$npm = Get-Command npm.cmd -CommandType Application -ErrorAction SilentlyContinue
if (-not $npm) {
    $npm = Get-Command npm -CommandType Application -ErrorAction Stop
}

Push-Location -LiteralPath $projectRoot
try {
    & $npm.Path ci
    $exitCode = $LASTEXITCODE
}
finally {
    Pop-Location
}

exit $exitCode
