#!/usr/bin/env bash
# The QA docs: production's pages plus the webhooks section. Output in out/.
# Only the webhooks page and its three calls name the QA API, the one place they exist.
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
echo qa.docs.adlyfy.dev > out/CNAME  # public/CNAME holds the production name
