#!/usr/bin/env bash
set -euo pipefail

mkdir -p assets

download_image() {
  local url="$1"
  local output="$2"
  echo "Downloading $output ..."
  curl -fL --retry 3 "$url" -o "$output"
}

download_image "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=2200&q=85" "assets/hero.jpg"
download_image "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=850&q=80" "assets/refurbishment.jpg"
download_image "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=850&q=80" "assets/cleaning.jpg"
download_image "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?auto=format&fit=crop&w=850&q=80" "assets/engineering.jpg"
download_image "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=80" "assets/approach.jpg"

echo "All five images downloaded into the assets folder."
