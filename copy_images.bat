@echo off
echo Copying product images to assets/images...

set "SRC=C:\Users\manic\.gemini\antigravity-ide\brain\43c1580a-979c-418c-bc4c-c3dac17db93d"
set "DEST=c:\Users\manic\OneDrive\Attachments\Desktop\Gushwork-webDev\assets\images"

copy "%SRC%\pipe1_1783074822336.png" "%DEST%\pipe1.png"
copy "%SRC%\pipe2_1783074832539.png" "%DEST%\pipe2.png"
copy "%SRC%\pipe3_1783074842766.png" "%DEST%\pipe3.png"
copy "%SRC%\pipe4_1783074853976.png" "%DEST%\pipe4.png"
copy "%SRC%\pipe5_1783074863439.png" "%DEST%\pipe5.png"
copy "%SRC%\about_factory_1783074874177.png" "%DEST%\about.png"

echo Done! All images copied.
pause

