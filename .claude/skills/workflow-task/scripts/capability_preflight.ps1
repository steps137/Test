# Read-only Windows shell readiness. No target Python, installs, privilege changes or host bypass.
param([string]$DeclaredSurface = 'unknown')
$ErrorActionPreference = 'Continue'
$identity = $null
try { $identity = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name } catch { }
$tools = @()
foreach ($name in @('python','py','node','git','adb')) {
    $found = @(Get-Command $name -CommandType Application -ErrorAction SilentlyContinue)
    $tools += [pscustomobject]@{ tool = $name; discovery = $(if ($found.Count) { 'resolved_in_context' } else { 'not_resolved_in_context' }); candidates = @($found | ForEach-Object { $_.Source }); execution = 'NOT_VERIFIED' }
}
[pscustomobject]@{
    schema = 'shell-capability-1.0'
    timestamp = [DateTimeOffset]::UtcNow.ToString('o')
    command = 'read-only Get-Location / WindowsIdentity / Get-Command'
    declared_surface = $DeclaredSurface
    surface_basis = 'declared'
    observed_user = $identity
    location = (Get-Location).Path
    configured_userprofile = $env:USERPROFILE
    powershell_version = $PSVersionTable.PSVersion.ToString()
    tools = $tools
    machine_wide_availability = 'unknown'
} | ConvertTo-Json -Depth 5
