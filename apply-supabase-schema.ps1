param(
  [string]$ProjectRef = "yqmgjxvsuccizgpweuqd",
  [string]$DbUser = "postgres",
  [string]$SchemaFile = ".\\supabase_gym_schema.sql"
)

if (-not (Test-Path $SchemaFile)) {
  Write-Error "Schema file not found: $SchemaFile"
  exit 1
}

$securePassword = Read-Host "Enter Supabase DB password for project $ProjectRef" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
try {
  $plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
}
finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
}

if ([string]::IsNullOrWhiteSpace($plainPassword)) {
  Write-Error "Database password is required."
  exit 1
}

$encodedPassword = [System.Uri]::EscapeDataString($plainPassword)
$plainPassword = $null

$dbUrl = "postgresql://${DbUser}:${encodedPassword}@db.${ProjectRef}.supabase.co:5432/postgres?sslmode=require"

npx.cmd --yes supabase db query --db-url $dbUrl --file $SchemaFile --output table
if ($LASTEXITCODE -ne 0) {
  Write-Error "Failed to apply schema. Verify database password and project ref."
  exit $LASTEXITCODE
}

Write-Output "Schema applied successfully from $SchemaFile"
