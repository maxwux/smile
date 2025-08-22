Write-Host "正在啟動本地伺服器..." -ForegroundColor Green
Write-Host ""
Write-Host "優先使用 Node.js 啟動 (含伺服器儲存 API)；若無 Node 改用 Python 靜態伺服器 (不支援儲存)" -ForegroundColor Yellow
Write-Host "請在瀏覽器中開啟: http://localhost:8000" -ForegroundColor Yellow
Write-Host "按 Ctrl+C 可以停止伺服器" -ForegroundColor Cyan
Write-Host ""

# 嘗試用 Node 啟動 API 伺服器
try {
    $nodePath = (Get-Command node -ErrorAction Stop).Path
    Write-Host "偵測到 Node.js，使用 Node 啟動 API 伺服器... ($nodePath)" -ForegroundColor Green
    node start_server.js
}
catch {
    Write-Host "未偵測到 Node.js，改用 Python 啟動靜態伺服器 (不支援 /api)" -ForegroundColor Yellow
    try {
        python -m http.server 8000
    }
    catch {
        Write-Host "Python 未安裝或不在 PATH 中" -ForegroundColor Red
        Write-Host "請安裝 Node.js 或 Python，或直接以 npm start 啟動" -ForegroundColor Red
        Read-Host "按 Enter 鍵退出"
    }
}
