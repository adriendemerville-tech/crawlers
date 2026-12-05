#!/usr/bin/env bash
# Static verification only: no function execution, deployment, or data writes.
set -euo pipefail
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
for name in auth-email-hook process-email-queue validate-connector get-paddle-price payments-webhook; do
  entry="$root/supabase/functions/$name/index.ts"
  config="$root/supabase/functions/$name/deno.json"
  if [[ -f "$config" ]]; then
    deno check --no-lock --config "$config" "$entry"
  else
    deno check --no-lock "$entry"
  fi
done
# This file is generated with erased types by mcp-js. Check its original source
# through the platform's normal validation; never patch the generated bundle.