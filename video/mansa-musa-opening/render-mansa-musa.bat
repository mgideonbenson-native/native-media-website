@echo off
REM Renders the Mansa Musa opening film (look test) to out\mansa-musa-opening.mp4
cd /d %~dp0
if not exist node_modules call npm install
npx remotion render src/index.ts MansaMusaOpening out/mansa-musa-opening.mp4 --crf=20
pause
