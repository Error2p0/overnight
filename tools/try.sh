#!/bin/bash
# try.sh <label> <games per count> [key=value ...] : one quick balance run, short output
n=$1; g=$2; shift 2; f=log/try-$n.txt; build/balance $g ${SAMPLES:-12} "$@" > $f
echo "== $n: $*"; grep -E "seats|FAIL|type|beats|failed" $f
