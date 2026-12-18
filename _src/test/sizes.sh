#!/bin/bash
# Screens at one size, pasted side by side: sizes.sh WxH OUT.png [big]
S=$1; O=$2; BIG=${3:-}
PRE="void 0"; [ -n "$BIG" ] && PRE="(__gd.S.big=true,document.body.classList.add('big'))"
python3 test/look.py $O $S \
 "wait:1200|($PRE,window.scrollTo(0,0))" \
 "wait:900|document.querySelector('#newad').scrollIntoView()" \
 "wait:4300|__gd.go('lesson',{id:'fried-liver'})" \
 "wait:6500|document.querySelector('.card .btn').click()" \
 "wait:1600|__gd.Tour.open()" \
 "wait:2600|__gd.Tour.show(7)" \
 "wait:1500|(__gd.Tour.close(),__gd.Wire.routes.palace())" \
 "wait:1500|(__gd.Sheet.close(),__gd.Wire.routes.regulars())" \
 "wait:1500|(__gd.Sheet.close(),__gd.Wire.routes.cool())" \
 "wait:2500|(__gd.Sheet.close(),__gd.Wire.routes.blind())" 2>&1 | grep -v "agent-proxy\|accounts.google\|llowed\|README\|host you" | tail -1
