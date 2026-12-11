#!/usr/bin/env bash
# Downloads the NASA photos this site uses into the images folder (Mac/Linux).
# Run from this folder:  bash get-images.sh
# All photos are public domain, from the NASA Image and Video Library (images.nasa.gov).
cd "$(dirname "$0")" && mkdir -p images

while read -r name id; do
  ok=0
  for size in medium large small; do
    if curl -fsSL "https://images-assets.nasa.gov/image/$id/$id~$size.jpg" -o "images/$name"; then
      echo "OK   $name ($size)"; ok=1; break
    fi
  done
  [ $ok -eq 1 ] || echo "FAIL $name - download $id by hand from https://images.nasa.gov/details/$id"
done <<'LIST'
sojourner-deployed.jpg PIA01551
mer-and-sojourner.jpg PIA04422
spirit-soft-ground.jpg PIA12002
opportunity-victoria-crater.jpg PIA08812
opportunity-orion-crater.jpg PIA21708
curiosity-buckskin-selfie.jpg PIA19808
curiosity-mary-anning-selfie.jpg PIA24173
perseverance-ingenuity-selfie.jpg PIA24542
ingenuity-helicopter.jpg PIA23882
perseverance-sample-depot.jpg PIA25681
perseverance-cheyava-falls.jpg PIA26344
LIST
