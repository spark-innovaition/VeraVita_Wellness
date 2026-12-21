$ErrorActionPreference = "Stop"
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$root = Get-Location

$config = Get-Content (Join-Path $root "data\practitioners.json") -Raw -Encoding UTF8 | ConvertFrom-Json
$active = @($config.practitioners | Where-Object { $_.active -eq $true })
$inactive = @($config.practitioners | Where-Object { $_.active -eq $false })

function Format-LeadsSpan($deptId) {
  $members = @($active | Where-Object { $_.departments -contains $deptId })
  if ($members.Count -eq 0) { return "<span>VeraVita Clinical Team</span>" }
  $names = @($members | ForEach-Object {
    if ($deptId -eq "acupuncture" -and $_.PSObject.Properties['navNameShort']) { $_.navNameShort } else { $_.navName }
  })
  if ($names.Count -eq 1) {
    return "<span>Lead: $($names[0])</span>"
  } elseif ($names.Count -eq 2) {
    return "<span>Leads: $($names[0]) &amp; $($names[1])</span>"
  } else {
    $head = ($names[0..($names.Count - 2)] -join ", ")
    return "<span>Leads: $head &amp; $($names[-1])</span>"
  }
}

# A. Sync Nav Dropdown Leads across ALL HTML files + js/layout.js
$htmlFiles = Get-ChildItem -Path $root -Filter "*.html" -File
foreach ($dept in $config.departments) {
  $newSpan = Format-LeadsSpan $dept.id
  $escapedHref = [regex]::Escape($dept.href)
  $escapedTitle = [regex]::Escape($dept.title)

  $htmlPattern = "(<a\s+href=`"$escapedHref`"\s+class=`"nav-dd-item`">.*?<strong>$escapedTitle</strong>)<span>[^<]*</span>"
  foreach ($file in $htmlFiles) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    $updated = [regex]::Replace($content, $htmlPattern, "`$1$newSpan")
    if ($updated -ne $content) {
      [System.IO.File]::WriteAllText($file.FullName, $updated, $utf8NoBom)
    }
  }

  $layoutPath = Join-Path $root "js\layout.js"
  if (Test-Path $layoutPath) {
    $lContent = Get-Content $layoutPath -Raw -Encoding UTF8
    $lPattern = "(<strong>$escapedTitle</strong>)<span>[^<]*</span>"
    $lUpdated = [regex]::Replace($lContent, $lPattern, "`$1$newSpan")
    if ($lUpdated -ne $lContent) {
      [System.IO.File]::WriteAllText($layoutPath, $lUpdated, $utf8NoBom)
    }
  }
}
Write-Host "[1/5] Synced navbar department leads across all HTML pages and js/layout.js" -ForegroundColor Green

# B. Sync js/data.js VERAVITA_PRACTITIONERS array
$dataJsPath = Join-Path $root "js\data.js"
if (Test-Path $dataJsPath) {
  $jsItems = foreach ($p in $active) {
    $n  = $p.name -replace "'", "\'"
    $sn = $p.shortName -replace "'", "\'"
    $st = $p.shortTitle -replace "'", "\'"
    $ar = $p.aboutRole -replace "'", "\'"
    $rl = $p.role -replace "'", "\'"
    $ad = $p.aboutDesc -replace "'", "\'"
    $pd = $p.pracDesc -replace "'", "\'"
@"
  {
    name: '$n',
    shortName: '$sn',
    shortTitle: '$st',
    aboutRole: '$ar',
    role: '$rl',
    url: '$($p.url)',
    bookingUrl: '$($p.bookingUrl)',
    image: '$($p.image)',
    alt: '$($p.alt -replace "'", "\'")',
    aboutDesc: '$ad',
    pracDesc: '$pd'
  }
"@
  }
  $newArrayBlock = "export const VERAVITA_PRACTITIONERS = [`r`n" + ($jsItems -join ",`r`n") + "`r`n];"
  $dContent = Get-Content $dataJsPath -Raw -Encoding UTF8
  $dUpdated = [regex]::Replace($dContent, '(?s)export const VERAVITA_PRACTITIONERS\s*=\s*\[.*?\];', $newArrayBlock)
  [System.IO.File]::WriteAllText($dataJsPath, $dUpdated, $utf8NoBom)
  Write-Host "[2/5] Synced active practitioners into js/data.js" -ForegroundColor Green
}

# C. Sync sitemap.xml
$sitemapPath = Join-Path $root "sitemap.xml"
if (Test-Path $sitemapPath) {
  $sm = Get-Content $sitemapPath -Raw -Encoding UTF8
  foreach ($p in $inactive) {
    $locEsc = [regex]::Escape("https://www.veravitaclinic.com" + $p.url)
    $sm = [regex]::Replace($sm, "(?s)\s*<url>\s*<loc>$locEsc</loc>.*?</url>", "")
  }
  [System.IO.File]::WriteAllText($sitemapPath, $sm, $utf8NoBom)
  Write-Host "[3/5] Cleaned inactive practitioner URLs from sitemap.xml" -ForegroundColor Green
}

# D. Sync vercel.json 301 redirects & remove inactive bio HTML file
$vercelPath = Join-Path $root "vercel.json"
if (Test-Path $vercelPath) {
  $vJson = Get-Content $vercelPath -Raw -Encoding UTF8 | ConvertFrom-Json
  $existingSources = @($vJson.redirects | ForEach-Object { $_.source })
  $changedVercel = $false

  foreach ($p in $inactive) {
    $srcHtml = $p.url
    $srcClean = $p.url -replace '\.html$', ''
    foreach ($src in @($srcHtml, $srcClean)) {
      if ($existingSources -notcontains $src) {
        $vJson.redirects += [PSCustomObject]@{
          source      = $src
          destination = $p.redirectTo
          permanent   = $true
        }
        $changedVercel = $true
      }
    }
    $bioFile = Join-Path $root ($p.url.TrimStart('/'))
    if (Test-Path $bioFile) {
      Remove-Item $bioFile -Force
      Write-Host "      Removed inactive bio page: $($p.url)" -ForegroundColor Yellow
    }
  }

  if ($changedVercel) {
    $vOut = $vJson | ConvertTo-Json -Depth 10
    [System.IO.File]::WriteAllText($vercelPath, $vOut, $utf8NoBom)
  }
  Write-Host "[4/5] Synced permanent 301 redirects in vercel.json" -ForegroundColor Green
}

# E. Clean repeating cards & schema lines for inactive practitioners + run Prose Audit
foreach ($p in $inactive) {
  $urlEsc = [regex]::Escape($p.url)
  $fullUrlEsc = [regex]::Escape("https://www.veravitaclinic.com" + $p.url)

  foreach ($file in (Get-ChildItem -Path $root -Filter "*.html" -File)) {
    $c = Get-Content $file.FullName -Raw -Encoding UTF8
    $orig = $c

    $c = [regex]::Replace($c, ",?\s*\{\s*`"@type`":\s*`"Person`"[^}]*$fullUrlEsc`"\s*\}", "")
        $c = [regex]::Replace($c, "(?s)\s*<a\s+href=`"$urlEsc`"\s+class=`"(team-card-large|tmd-card|pd-collab-card)`">.*?</a>", "")
    $c = [regex]::Replace($c, "(?s)(\s*<!--[^>]*-->)?\s*<article\s+class=`"(prac-boutique-card|lead-prac-card)`"[^>]*>(?:(?!</article>).)*?$urlEsc(?:(?!</article>).)*?</article>", "")

    if ($c -ne $orig) {
      [System.IO.File]::WriteAllText($file.FullName, $c, $utf8NoBom)
    }
  }
}

Write-Host "[5/5] Audited remaining HTML prose/tables for inactive practitioner names:" -ForegroundColor Cyan
foreach ($p in $inactive) {
  $hits = Select-String -Path (Join-Path $root "*.html") -Pattern ([regex]::Escape($p.shortName))
  if ($hits) {
    Write-Host "  Remaining custom mentions of '$($p.shortName)' ($($hits.Count) lines across page copy/tables):" -ForegroundColor Yellow
    $hits | Group-Object Path | ForEach-Object {
      Write-Host ("    - {0} ({1} lines: {2})" -f (Split-Path $_.Name -Leaf), $_.Count, (($_.Group | ForEach-Object { $_.LineNumber }) -join ", "))
    }
  } else {
    Write-Host "  Zero mentions of '$($p.shortName)' remain in any HTML file!" -ForegroundColor Green
  }
}