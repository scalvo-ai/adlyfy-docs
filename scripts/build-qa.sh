#!/usr/bin/env bash
# The QA docs: production's pages plus webhooks and Shopify. Output in out/.
# Only these two name the QA API, the one place they exist.
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
echo qa.docs.adlyfy.dev > out/CNAME  # public/CNAME holds the production name
