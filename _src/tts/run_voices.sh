#!/bin/bash
# run the recorders in the foreground for $1 seconds (default 570), then report
cd /home/claude/gd/tts; T=${1:-570}
for d in daemon.py daemon2.py daemon3.py; do [ -f $d ] && [ ! -f skip_$d ] && (timeout $T python3 $d >> ${d%.py}.log 2>&1 &) ; done
sleep $T; sleep 2
echo "michael $(ls ../site/audio/michael | wc -l) george $(ls ../site/audio/george 2>/dev/null | wc -l) emma $(ls ../site/audio/emma | wc -l) (236 each = complete) $(date +%H:%M)"; grep -h ERR daemon*.log | tail -2
