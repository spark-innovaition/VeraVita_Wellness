param(
  [Parameter(Mandatory=$true)][string]$Id,
  [Parameter(Mandatory=$true)][string]$Name,
  [Parameter(Mandatory=$true)][string]$ShortName,
  [Parameter(Mandatory=$true)][string]$ShortTitle,
  [Parameter(Mandatory=$true)][string]$Role,
  [Parameter(Mandatory=$true)][ValidateSet("naturopathic","iv-therapy","acupuncture","massage-therapy","osteopathy")][string[]]$Departments,
  [Parameter(Mandatory=$true)][string]$BookingUrl,
  [Parameter(Mandatory=$true)][string]$Image,
  [string]$NavName = "",
  [string]$AboutDesc = "Dedicated clinical practitioner providing evidence-informed, patient-centered care at VeraVita Naturopathic Clinic in South Calgary.",
  [string]$PracDesc = "Providing compassionate, root-cause clinical care tailored to your health and recovery goals at VeraVita in South Calgary."
)

$ErrorActionPreference = "Stop"
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$root = Get-Location

$slug = ($Id.ToLower() -replace '\.html$', '') -replace '[^a-z0-9\-]', '-'
if (-not $NavName) { $NavName = $ShortName }

$primaryDept = $Departments[0]
$redirectMap = @{
  "naturopathic"    = "/cat-naturopathic.html"
  "iv-therapy"      = "/cat-iv-therapy.html"
  "acupuncture"     = "/cat-acupuncture.html"
  "massage-therapy" = "/cat-massage-therapy.html"
  "osteopathy"      = "/cat-osteopathy.html"
}
$templateMap = @{
  "naturopathic"    = "dr-roksana-nor.html"
  "iv-therapy"      = "dr-roksana-nor.html"
  "acupuncture"     = "joseph-wei.html"
  "massage-therapy" = "miranda-wolfe.html"
  "osteopathy"      = "amy-lutz.html"
}

$jsonPath = Join-Path $root "data\practitioners.json"
$config = Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json

$existing = $config.practitioners | Where-Object { $_.id -eq $slug }
$newEntry = [PSCustomObject]@{
  id          = $slug
  active      = $true
  departments = $Departments
  name        = $Name
  shortName   = $ShortName
  navName     = $NavName
  shortTitle  = $ShortTitle
  aboutRole   = $Role
  role        = $Role
  url         = "/$slug.html"
  bookingUrl  = $BookingUrl
  image       = $Image
  alt         = $Name
  aboutDesc   = $AboutDesc
  pracDesc    = $PracDesc
  redirectTo  = $redirectMap[$primaryDept]
}

if ($existing) {
  $idx = [array]::IndexOf($config.practitioners, $existing)
  $config.practitioners[$idx] = $newEntry
  Write-Host "Updated existing entry '$slug' in data\practitioners.json (active = true)" -ForegroundColor Yellow
} else {
  $config.practitioners += $newEntry
  Write-Host "Added '$slug' to data\practitioners.json" -ForegroundColor Green
}

[System.IO.File]::WriteAllText($jsonPath, ($config | ConvertTo-Json -Depth 10), $utf8NoBom)

# Clone bio page from closest department template if it does not exist yet
$targetBio = Join-Path $root "$slug.html"
$templateFile = Join-Path $root $templateMap[$primaryDept]
$tplPractitioner = $config.practitioners | Where-Object { $_.url -eq ("/" + $templateMap[$primaryDept]) } | Select-Object -First 1

if (-not (Test-Path $targetBio) -and (Test-Path $templateFile) -and $tplPractitioner) {
  $bio = Get-Content $templateFile -Raw -Encoding UTF8
  $oldSlug = $tplPractitioner.id
  $bio = $bio -replace [regex]::Escape($tplPractitioner.bookingUrl), $BookingUrl
  $bio = $bio -replace [regex]::Escape($tplPractitioner.image), $Image
  $bio = $bio -replace [regex]::Escape($tplPractitioner.name), $Name
  $bio = $bio -replace [regex]::Escape($tplPractitioner.shortName), $ShortName
  $bio = $bio -replace [regex]::Escape($tplPractitioner.role), $Role
  $bio = $bio -replace [regex]::Escape($oldSlug), $slug
  [System.IO.File]::WriteAllText($targetBio, $bio, $utf8NoBom)
  Write-Host "Generated bio page /$slug.html (cloned from $($templateMap[$primaryDept]) - review & customize bio paragraphs!)" -ForegroundColor Green
}

# Run site-wide sync
& (Join-Path $root "scripts\sync-practitioners.ps1")

Write-Host "`nNEXT MANUAL POLISH STEPS (~2 mins):" -ForegroundColor Cyan
Write-Host "  1. Open $slug.html and customize their personal story & specialty bullets."
Write-Host "  2. Add their card & pricing row to $($redirectMap[$primaryDept].TrimStart('/')) and pricing.html."
Write-Host "  3. If they co-lead any sub-service page (service-*.html), add their avatar to .svc-lead-avatars."