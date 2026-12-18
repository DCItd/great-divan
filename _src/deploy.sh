#!/bin/bash
# build, copy site/ into the Pages repo, commit and push
set -e
cd /home/claude/gd && python3 build.py | tail -1
R=/home/claude/great-divan
cd $R && git pull -q --rebase origin main 2>/dev/null || true
find $R -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
(cd /home/claude/gd/site && tar cf - --exclude='*.tmp.mp3' --ignore-failed-read . 2>/dev/null) | (cd $R && tar xf -)
mkdir -p $R/_src/tts && cp -a /home/claude/gd/src /home/claude/gd/content /home/claude/gd/test /home/claude/gd/build.py /home/claude/gd/deploy.sh $R/_src/ && cp /home/claude/gd/tts/*.py /home/claude/gd/tts/*.sh /home/claude/gd/tts/state*.json $R/_src/tts/ 2>/dev/null; rm -rf $R/_src/content/__pycache__
cp /home/claude/gd/NOTES.md $R/_src/NOTES.md; mkdir -p $R/_src/mock && cp -a /home/claude/gd/mock/gen.py /home/claude/gd/mock/sections.py /home/claude/gd/mock/preview.py /home/claude/gd/mock/assets /home/claude/gd/mock/project $R/_src/mock/ 2>/dev/null; rm -rf $R/_src/test/__pycache__
cd $R && git add -A && git -c user.name="DCItd" -c user.email="travisdeancounseling@gmail.com" commit -q -m "$1" && git -c push.negotiate=true push -q origin HEAD:main && git log -1 --format='pushed %h %s'
