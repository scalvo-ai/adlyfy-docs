#!/usr/bin/env bash
# The QA docs: the same pages with the QA API address and a QA mark. Output in out/.
# The address is swapped in the sources: editing the built files breaks Next's length-prefixed data.
set -euo pipefail
cd "$(dirname "$0")/.."
PROD='(//|%2F%2F)api\.adlyfy\.dev'
mapfile -t files < <(grep -rlIE "$PROD" content openapi)
restore() { for f in "${files[@]}"; do [ ! -f "$f.prod" ] || mv -f "$f.prod" "$f"; done; }
trap restore EXIT
for f in "${files[@]}"; do cp "$f" "$f.prod"; sed -i -E "s#$PROD#\1qa.api.adlyfy.dev#g" "$f"; done
NEXT_PUBLIC_DOCS_ENV=qa npm run build
echo qa.docs.adlyfy.dev > out/CNAME  # public/CNAME holds the production name
if grep -rqIE "$PROD" out; then echo "STOP: a production address is left"; exit 1; fi
