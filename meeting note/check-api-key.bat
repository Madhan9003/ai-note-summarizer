@echo off
echo ========================================
echo Checking Gemini API Key Configuration
echo ========================================
echo.

REM Check if .env file exists
if not exist ".env" (
    echo ❌ .env file NOT FOUND
    echo.
    echo Please create a .env file with your Gemini API key.
    echo See GEMINI_SETUP.md for instructions.
    echo.
    pause
    exit /b 1
)

echo ✅ .env file found
echo.

REM Check if API key is in .env file
findstr /C:"GEMINI_API_KEY" .env >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ GEMINI_API_KEY not found in .env file
    echo.
    echo Please add your API key to .env file:
    echo GEMINI_API_KEY=your_api_key_here
    echo.
    pause
    exit /b 1
)

echo ✅ GEMINI_API_KEY found in .env file
echo.

REM Display first 10 characters of API key
for /f "tokens=2 delims==" %%a in ('findstr /C:"GEMINI_API_KEY" .env') do (
    set API_KEY=%%a
)

REM Remove any spaces
set API_KEY=%API_KEY: =%

REM Get first 10 characters
set KEY_PREVIEW=%API_KEY:~0,10%

echo 🔑 API Key Preview: %KEY_PREVIEW%...
echo.

REM Check if key looks valid (starts with AIza)
echo %API_KEY% | findstr /B "AIza" >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo ✅ API Key format looks valid
    echo.
    echo 🎉 Your Gemini API is properly configured!
    echo 🚀 You can now start the server with: start-server.bat
) else (
    echo ⚠️  Warning: API key doesn't start with 'AIza'
    echo    This might not be a valid Gemini API key.
    echo    Please verify your key from Google AI Studio.
)

echo.
pause
