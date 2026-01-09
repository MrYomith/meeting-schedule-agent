@echo off
echo ========================================
echo Building Frontend for Netlify
echo ========================================
echo.

echo Installing dependencies...
call npm install

echo.
echo Building project...
call npm run build

echo.
echo ========================================
echo Build Complete!
echo ========================================
echo.
echo Your frontend is built in the 'dist' folder.
echo.
echo Next steps:
echo 1. Install Netlify CLI: npm install -g netlify-cli
echo 2. Login: netlify login
echo 3. Deploy: netlify deploy --prod --dir=dist
echo.
echo Or drag the 'dist' folder to:
echo https://app.netlify.com/sites/celebrated-kringle-6416f3/deploys
echo.
pause
