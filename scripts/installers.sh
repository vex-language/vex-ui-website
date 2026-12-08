#!/bin/sh
# Writes install.sh and install.ps1 for Vex UI into a folder (default: out),
# using vex-website's tools/installer-for.sh on its current main branch.

set -eu

out=${1:-out}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

git clone -q --depth 1 https://github.com/vex-language/vex-website.git "$tmp/vex-website"
sh "$tmp/vex-website/tools/installer-for.sh" ui "$out"
grep -q '^product=ui #' "$out/install.sh"
echo "Wrote $out/install.sh and $out/install.ps1 for ui"
