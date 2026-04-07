param(
  [string]$ProjectRef = "",
  [string]$DbUser = "postgres",
  [string]$SchemaFile = ".\\supabase_gym_schema.sql",
  [string]$DbPassword = ""
)

function Get-ProjectRefFromUrl([string]$url) {
  if ([string]::IsNullOrWhiteSpace($url)) {
    return ""
  }

  $m = [regex]::Match($url, '^https?://([a-z0-9]+)\.supabase\.co/?$', 'IgnoreCase')
  if ($m.Success) {
    return $m.Groups[1].Value
  }

  return ""
}

if (-not (Test-Path $SchemaFile)) {
  Write-Error "Schema file not found: $SchemaFile"
  exit 1
}

if ([string]::IsNullOrWhiteSpace($ProjectRef)) {
  $ProjectRef = Get-ProjectRefFromUrl $env:SUPABASE_URL
}

if ([string]::IsNullOrWhiteSpace($ProjectRef) -and (Test-Path ".\\.env")) {
  $line = Get-Content ".\\.env" | Where-Object { $_ -match '^SUPABASE_URL=' } | Select-Object -First 1
  if ($line) {
    $url = ($line -split '=', 2)[1].Trim().Trim('"').Trim("'")
    $ProjectRef = Get-ProjectRefFromUrl $url
  }
}

if ([string]::IsNullOrWhiteSpace($ProjectRef)) {
  Write-Error "Could not determine Supabase project ref. Pass -ProjectRef explicitly or set SUPABASE_URL."
  exit 1
}

if ([string]::IsNullOrWhiteSpace($DbPassword)) {
  if (-not [string]::IsNullOrWhiteSpace($env:SUPABASE_DB_PASSWORD)) {
    $DbPassword = $env:SUPABASE_DB_PASSWORD
  }
}

if ([string]::IsNullOrWhiteSpace($DbPassword)) {
  $securePassword = Read-Host "Enter Supabase DB password for project $ProjectRef" -AsSecureString
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
  try {
    $DbPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  }
  finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  }
}

if ([string]::IsNullOrWhiteSpace($DbPassword)) {
  Write-Error "Database password is required."
  exit 1
}

$encodedPassword = [System.Uri]::EscapeDataString($DbPassword)
$DbPassword = $null

$dbUrl = "postgresql://${DbUser}:${encodedPassword}@db.${ProjectRef}.supabase.co:5432/postgres?sslmode=require"

npx.cmd --yes supabase db query --db-url $dbUrl --file $SchemaFile --output table
if ($LASTEXITCODE -ne 0) {
  Write-Error "Failed to apply schema. Verify database password and project ref."
  exit $LASTEXITCODE
}

Write-Output "Schema applied successfully from $SchemaFile"
