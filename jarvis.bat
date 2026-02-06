@echo off
echo JARVIS Windows Assistant
echo.
echo 1. Open Notepad
echo 2. Open Calculator  
echo 3. Open Paint
echo 4. Open CMD
echo 5. Exit
echo.
set /p choice="Enter choice (1-5): "

if "%choice%"=="1" start notepad.exe
if "%choice%"=="2" start calc.exe
if "%choice%"=="3" start mspaint.exe
if "%choice%"=="4" start cmd.exe
if "%choice%"=="5" exit

echo Press any key to continue...
pause >nul
goto :eof