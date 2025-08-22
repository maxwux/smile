@echo off
echo 正在啟動本地伺服器...
echo.
echo 如果已安裝 Node.js，將使用 Node 啟動 (含伺服器儲存 API)
echo 若未安裝 Node.js，將改用 Python 啟動靜態伺服器 (不支援儲存)
echo.
echo 請在瀏覽器中開啟: http://localhost:8000
echo 按 Ctrl+C 可以停止伺服器
echo.

rem 檢查是否有 node 指令
where node >nul 2>nul
if %ERRORLEVEL%==0 (
    echo 偵測到 Node.js，使用 Node 啟動 API 伺服器...
    node start_server.js
) else (
    echo 未偵測到 Node.js，改用 Python 啟動靜態伺服器...
    echo (此模式不支援 /api/save-category 與 /api/delete-category)
    python -m http.server 8000
)

pause
