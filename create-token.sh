#!/usr/bin/env bash
set -euo pipefail

NAME="Bixbite Legacy"
SYMBOL="BIX"
DECIMALS=9
SUPPLY_UI=10000000000000
METADATA_URI="https://raw.githubusercontent.com/<USER>/bixbite-legacy/main/bix.json"

command -v solana >/dev/null || { echo "Install solana-cli"; exit 1; }
command -v spl-token >/dev/null || { echo "Install spl-token"; exit 1; }

solana config set --url https://api.mainnet-beta.solana.com

MINT=$(spl-token create-token --decimals "$DECIMALS" | awk '/Creating token/{print $3}')
echo "MINT=$MINT"

spl-token create-account "$MINT"
RAW=$(python3 -c "print(int(float('$SUPPLY_UI') * (10 ** $DECIMALS)))")
spl-token mint "$MINT" "$RAW"

spl-token authorize "$MINT" mint --disable
spl-token authorize "$MINT" freeze --disable

# Metaboss example:
# metaboss create metadata --mint "$MINT" --name "$NAME" --symbol "$SYMBOL" --uri "$METADATA_URI"

echo "Token created: $MINT"
