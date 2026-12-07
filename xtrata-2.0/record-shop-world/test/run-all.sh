#!/bin/sh
# Runs every browser suite against dist/Xtrata-Record-Shop-3D.html (needs Python Playwright and Google Chrome).
cd "$(dirname "$0")/.." || exit 1
fail=0
node test/fork.test.mjs 2>/dev/null | tail -1 | sed 's/^/fork model: /'; node test/fork.test.mjs 2>/dev/null | grep -q 'failed 0' || fail=1
for t in a_cd b_vinyl c_shop d_stress e_extra f_tip g_chips i_booth h_stream h_stream_iphone j_live k_editions l_room; do
  if { [ "$t" = h_stream ] || [ "$t" = h_stream_iphone ] || [ "$t" = j_live ] || [ "$t" = k_editions ]; } && { [ ! -s test/fixtures/2830.html ] || [ ! -s test/fixtures/6344.html ]; }; then echo "$t: skipped (run 'npm run fixtures' first)"; continue; fi
  if [ "$t" = h_stream_iphone ]; then IPHONE=1 python3 -u test/h_stream.py > test/$t.log 2>&1; else python3 -u test/$t.py > test/$t.log 2>&1; fi; tail -1 test/$t.log | sed "s/^/$t: /"
  grep -q '"failed": \[\]\|TIP LAYOUT OK' test/$t.log || fail=1
done
exit $fail
