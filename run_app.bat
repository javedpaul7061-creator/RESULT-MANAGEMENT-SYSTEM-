@echo off
setlocal
title Dev Gurukul Report Card Generator Pro
cd /d "%~dp0"

where py >nul 2>nul
if errorlevel 1 goto :try_python
py -3 -c "import sys; sys.exit(0 if sys.version_info >= (3,9) else 1)" >nul 2>nul
if errorlevel 1 goto :try_python
py -3 app.py %*
if errorlevel 1 pause
goto :end

:try_python
where python >nul 2>nul
if errorlevel 1 goto :no_python
python -c "import sys; sys.exit(0 if sys.version_info >= (3,9) else 1)" >nul 2>nul
if errorlevel 1 goto :no_python
python app.py %*
if errorlevel 1 pause
goto :end

:no_python
echo ==============================================================
echo  Python 3.9+ is PC par install nahi mila!
echo.
echo  Step 1: https://www.python.org/downloads/ se Python 3.9 ya upar download karein.
echo  Step 2: Install karte waqt "Add Python to PATH" tick zaroor karein.
echo  Step 3: Dobara is run_app.bat file par double-click karein.
echo ==============================================================
pause

:end
endlocal
