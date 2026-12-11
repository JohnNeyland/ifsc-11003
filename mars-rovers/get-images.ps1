# Downloads the NASA photos this site uses into the images folder.
# Windows: right-click this file > "Run with PowerShell", or in a PowerShell
# window opened in this folder run:  powershell -ExecutionPolicy Bypass -File .\get-images.ps1
# All photos are public domain, from the NASA Image and Video Library (images.nasa.gov).

$images = [ordered]@{
  "sojourner-deployed.jpg"           = "PIA01551"
  "mer-and-sojourner.jpg"            = "PIA04422"
  "spirit-soft-ground.jpg"           = "PIA12002"
  "opportunity-victoria-crater.jpg"  = "PIA08812"
  "opportunity-orion-crater.jpg"     = "PIA21708"
  "curiosity-buckskin-selfie.jpg"    = "PIA19808"
  "curiosity-mary-anning-selfie.jpg" = "PIA24173"
  "perseverance-ingenuity-selfie.jpg"= "PIA24542"
  "ingenuity-helicopter.jpg"         = "PIA23882"
  "perseverance-sample-depot.jpg"    = "PIA25681"
  "perseverance-cheyava-falls.jpg"   = "PIA26344"
}

$folder = Join-Path $PSScriptRoot "images"
New-Item -ItemType Directory -Force -Path $folder | Out-Null

foreach ($name in $images.Keys) {
  $id = $images[$name]
  $out = Join-Path $folder $name
  $ok = $false
  # "medium" is already sized for the web; fall back to other sizes if it's missing.
  foreach ($size in @("medium", "large", "small")) {
    try {
      Invoke-WebRequest -Uri "https://images-assets.nasa.gov/image/$id/$id~$size.jpg" -OutFile $out -ErrorAction Stop
      $kb = [math]::Round((Get-Item $out).Length / 1KB)
      Write-Host "OK   $name ($size, $kb KB)"
      $ok = $true
      break
    } catch { }
  }
  if (-not $ok) { Write-Host "FAIL $name - download $id by hand from https://images.nasa.gov/details/$id" }
}
Write-Host "Done. Any file over about 300 KB can be shrunk at https://squoosh.app"
