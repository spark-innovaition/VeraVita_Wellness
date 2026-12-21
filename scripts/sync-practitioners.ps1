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
    if ($deptId -eq "acupuncture" -and $_.PSObject.Properties['navNameShort'] -and $_.navNameShort) { $_.navNameShort } else { $_.navName }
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

function Get-DisciplineMeta($deptId) {
  switch ($deptId) {
    "naturopathic"    { return @{ attr = "naturopathic"; icon = "fa-leaf"; label = "Naturopathic Medicine" } }
    "iv-therapy"      { return @{ attr = "iv-therapy"; icon = "fa-droplet"; label = "IV Therapy" } }
    "acupuncture"     { return @{ attr = "acupuncture"; icon = "fa-hand-sparkles"; label = "Acupuncture &amp; TCM" } }
    "massage-therapy" { return @{ attr = "massage"; icon = "fa-hand-holding-heart"; label = "Massage Therapy" } }
    "osteopathy"      { return @{ attr = "osteopathy"; icon = "fa-person-rays"; label = "Osteopathy" } }
    default           { return @{ attr = $deptId; icon = "fa-user-doctor"; label = "Clinical Care" } }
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
Write-Host "[1/6] Synced navbar department leads across all HTML pages and js/layout.js" -ForegroundColor Green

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
  Write-Host "[2/6] Synced active practitioners into js/data.js" -ForegroundColor Green
}

# C. Sync sitemap.xml (remove inactive URLs, insert missing active URLs)
$sitemapPath = Join-Path $root "sitemap.xml"
if (Test-Path $sitemapPath) {
  $sm = Get-Content $sitemapPath -Raw -Encoding UTF8
  foreach ($p in $inactive) {
    $locEsc = [regex]::Escape("https://www.veravitaclinic.com" + $p.url)
    $sm = [regex]::Replace($sm, "(?s)\s*<url>\s*<loc>$locEsc</loc>.*?</url>", "")
  }
  $today = (Get-Date).ToString("yyyy-MM-dd")
  foreach ($p in $active) {
    $fullLoc = "https://www.veravitaclinic.com" + $p.url
    if ($sm -notmatch [regex]::Escape($fullLoc)) {
      $entry = "  <url>`r`n    <loc>$fullLoc</loc>`r`n    <lastmod>$today</lastmod>`r`n    <changefreq>monthly</changefreq>`r`n    <priority>0.8</priority>`r`n  </url>`r`n</urlset>"
      $sm = $sm -replace '</urlset>', $entry
    }
  }
  [System.IO.File]::WriteAllText($sitemapPath, $sm, $utf8NoBom)
  Write-Host "[3/6] Synced active & inactive practitioner URLs in sitemap.xml" -ForegroundColor Green
}

# D. Sync vercel.json 301 redirects (add for inactive, remove if reactivated) & clean inactive bio files
$vercelPath = Join-Path $root "vercel.json"
if (Test-Path $vercelPath) {
  $vJson = Get-Content $vercelPath -Raw -Encoding UTF8 | ConvertFrom-Json
  $activeSources = @()
  foreach ($p in $active) {
    $activeSources += $p.url
    $activeSources += ($p.url -replace '\.html$', '')
  }

  $filteredRedirects = @($vJson.redirects | Where-Object { $activeSources -notcontains $_.source })
  $changedVercel = ($filteredRedirects.Count -ne $vJson.redirects.Count)
  $vJson.redirects = $filteredRedirects
  $existingSources = @($vJson.redirects | ForEach-Object { $_.source })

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
  Write-Host "[4/6] Synced permanent 301 redirects in vercel.json" -ForegroundColor Green
}

# E. Sync JSON-LD employee schemas & cards on index.html, about.html, practitioners.html
foreach ($schemaPage in @("index.html", "about.html", "practitioners.html")) {
  $spPath = Join-Path $root $schemaPage
  if (Test-Path $spPath) {
    $sc = Get-Content $spPath -Raw -Encoding UTF8
    foreach ($p in $active) {
      $fullUrl = "https://www.veravitaclinic.com" + $p.url
      if ($sc -notmatch [regex]::Escape($fullUrl)) {
        $personLine = "{ `"@type`": `"Person`", `"name`": `"$($p.name)`", `"jobTitle`": `"$($p.role)`", `"url`": `"$fullUrl`" }"
        $sc = [regex]::Replace($sc, '("employee"\s*:\s*\[(?:(?<!\]).)*?\})(\s*\])', "`$1,`r`n          $personLine`$2", [System.Text.RegularExpressions.RegexOptions]::Singleline)
      }
    }
    [System.IO.File]::WriteAllText($spPath, $sc, $utf8NoBom)
  }
}

# Inject missing cards for newly added active practitioners on index.html, about.html, practitioners.html
$indexPath = Join-Path $root "index.html"
if (Test-Path $indexPath) {
  $ic = Get-Content $indexPath -Raw -Encoding UTF8
  foreach ($p in $active) {
    if ($ic -notmatch [regex]::Escape("href=`"$($p.url)`" class=`"team-card-large`"")) {
      $card = @"

      <a href="$($p.url)" class="team-card-large">
        <img src="$($p.image)" alt="$($p.alt)" width="400" height="533" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
        <div class="tc-info"><span class="tc-name">$($p.shortName)</span><span class="tc-title">$($p.shortTitle)</span></div>
      </a>
"@
      $ic = [regex]::Replace($ic, '(<div class="full-width-track">.*?)((\r?\n)\s*</div>\s*</section>)', "`$1$card`$2", [System.Text.RegularExpressions.RegexOptions]::Singleline)
    }
  }
  [System.IO.File]::WriteAllText($indexPath, $ic, $utf8NoBom)
}

$aboutPath = Join-Path $root "about.html"
if (Test-Path $aboutPath) {
  $ac = Get-Content $aboutPath -Raw -Encoding UTF8
  foreach ($p in $active) {
    if ($ac -notmatch [regex]::Escape("href=`"$($p.url)`" class=`"tmd-card`"")) {
      $lastExisting = ($active | Where-Object { $_.url -ne $p.url -and $ac -match [regex]::Escape("href=`"$($_.url)`" class=`"tmd-card`"") } | Select-Object -Last 1)
      if ($lastExisting) {
        $escLast = [regex]::Escape($lastExisting.url)
        $card = @"

        <a href="$($p.url)" class="tmd-card">
          <img src="$($p.image)" alt="$($p.alt)" class="tmd-card-img" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
          <div class="tmd-card-body">
            <h4>$($p.name)</h4>
            <span class="tmd-role">$($p.aboutRole)</span>
            <p>$($p.aboutDesc)</p>
          </div>
        </a>
"@
        $ac = [regex]::Replace($ac, "(?s)(<a\s+href=`"$escLast`"\s+class=`"tmd-card`">.*?</a>)", "`$1$card")
      }
    }
  }
  [System.IO.File]::WriteAllText($aboutPath, $ac, $utf8NoBom)
}

$pracPath = Join-Path $root "practitioners.html"
if (Test-Path $pracPath) {
  $pc = Get-Content $pracPath -Raw -Encoding UTF8
  foreach ($p in $active) {
    if ($pc -notmatch [regex]::Escape("href=`"$($p.url)`" class=`"prac-btn-profile`"")) {
      $lastExisting = ($active | Where-Object { $_.url -ne $p.url -and $pc -match [regex]::Escape("href=`"$($_.url)`" class=`"prac-btn-profile`"") } | Select-Object -Last 1)
      if ($lastExisting) {
        $escLast = [regex]::Escape($lastExisting.url)
        $meta = Get-DisciplineMeta $p.departments[0]
        $allDiscs = ($p.departments | ForEach-Object { (Get-DisciplineMeta $_).attr }) -join " "
        $card = @"


        <!-- $($p.name) -->
        <article class="prac-boutique-card" data-disciplines="$allDiscs">
          <div class="prac-img-stage">
            <span class="prac-discipline-pill"><i class="fa-solid $($meta.icon)"></i> $($meta.label)</span>
            <img src="$($p.image)" alt="$($p.alt)" width="600" height="740" loading="lazy" decoding="async" onerror="this.src='images/placeholder-practitioner.webp'" />
          </div>
          <div class="prac-card-content">
            <svg class="card-leaf-watermark" viewBox="0 0 100 100" aria-hidden="true"><use href="#art-veravita-leaf"/></svg>
            <h3 class="prac-card-name">$($p.name)</h3>
            <span class="prac-card-role">$($p.role)</span>
            <p class="prac-card-bio">$($p.pracDesc)</p>
            <div class="prac-card-actions">
              <a href="$($p.url)" class="prac-btn-profile">View Profile <i class="fa-solid fa-arrow-right"></i></a>
              <a href="$($p.bookingUrl)" target="_blank" rel="noopener" class="prac-btn-book"><i class="fa-regular fa-calendar-check"></i> Book</a>
            </div>
          </div>
        </article>
"@
        $pc = [regex]::Replace($pc, "(?s)(<article\s+class=`"prac-boutique-card`"[^>]*>(?:(?!</article>).)*?$escLast(?:(?!</article>).)*?</article>)", "`$1$card")
      }
    }
  }
  [System.IO.File]::WriteAllText($pracPath, $pc, $utf8NoBom)
}

# Remove cards & schema lines for inactive practitioners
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
Write-Host "[5/6] Synced JSON-LD schemas and team cards across index, about, and practitioners pages" -ForegroundColor Green

Write-Host "[6/6] Audited remaining HTML prose/tables for inactive practitioner names:" -ForegroundColor Cyan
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