const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 8000;

// 簡單的靜態檔案伺服器，支援分類儲存
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    // 處理分類儲存的POST請求
    if (req.method === 'POST' && pathname === '/api/save-category') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        
        req.on('end', () => {
            try {
                const categoryData = JSON.parse(body);
                const filename = categoryData.filename + '.txt';
                
                // 生成TXT內容（統一為 5 欄：單字;音標;單字意思;例句;例句翻譯）
                let txtContent = `# ${categoryData.name}\n`;
                txtContent += `# 語言：${categoryData.language}\n`;
                txtContent += `# 描述：${categoryData.description}\n`;
                txtContent += `# 格式：單字;音標;單字意思;例句;例句翻譯\n\n`;

                if (categoryData.words && Array.isArray(categoryData.words)) {
                    categoryData.words.forEach(word => {
                        if (word.word && word.word.trim()) {
                            txtContent += `${word.word};${(word.phonetic || '').trim()};${(word.meaning || '').trim()};${(word.example || '').trim()};${(word.translation || '').trim()}\n`;
                        }
                    });
                }
                
                // 寫入檔案
                fs.writeFile(filename, txtContent, 'utf8', (err) => {
                    if (err) {
                        console.error('儲存分類檔案時發生錯誤:', err);
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ success: false, error: '儲存檔案失敗' }));
                    } else {
                        console.log(`✅ 分類檔案已儲存: ${filename}`);
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ 
                            success: true, 
                            message: `分類「${categoryData.name}」已成功儲存為 ${filename}`,
                            filename: filename
                        }));
                    }
                });
                
            } catch (error) {
                console.error('解析分類資料時發生錯誤:', error);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: '資料格式錯誤' }));
            }
        });
        return;
    }
    
    // 處理分類刪除的DELETE請求
    if (req.method === 'DELETE' && pathname.startsWith('/api/delete-category/')) {
        const filename = pathname.replace('/api/delete-category/', '') + '.txt';
        
        fs.unlink(filename, (err) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    // 檔案不存在，視為刪除成功
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true, message: '分類檔案已刪除' }));
                } else {
                    console.error('刪除分類檔案時發生錯誤:', err);
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: false, error: '刪除檔案失敗' }));
                }
            } else {
                console.log(`🗑️ 分類檔案已刪除: ${filename}`);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: '分類檔案已刪除' }));
            }
        });
        return;
    }
    
    // 處理靜態檔案請求
    let filePath = '.' + req.url;
    
    if (filePath === './') {
        filePath = './index.html';
    }
    
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.txt':
            contentType = 'text/plain';
            break;
        case '.json':
            contentType = 'application/json';
            break;
    }
    
    fs.stat(filePath, (statErr, stats) => {
        if (statErr) {
            if (statErr.code === 'ENOENT') {
                res.writeHead(404);
                res.end('檔案未找到');
            } else {
                res.writeHead(500);
                res.end('伺服器錯誤: ' + statErr.code);
            }
            return;
        }

        const headers = {
            'Content-Type': contentType,
            'Last-Modified': stats.mtime.toUTCString(),
            'Cache-Control': 'no-cache'
        };

        if (req.method === 'HEAD') {
            res.writeHead(200, headers);
            res.end();
            return;
        }

        fs.readFile(filePath, (error, content) => {
            if (error) {
                if (error.code === 'ENOENT') {
                    res.writeHead(404);
                    res.end('檔案未找到');
                } else {
                    res.writeHead(500);
                    res.end('伺服器錯誤: ' + error.code);
                }
            } else {
                res.writeHead(200, headers);
                res.end(content, 'utf-8');
            }
        });
    });
});

server.listen(PORT, () => {
    console.log('🚀 本地伺服器已啟動！');
    console.log('');
    console.log('📱 請在瀏覽器中開啟: http://localhost:' + PORT);
    console.log('');
    console.log('🆕 新增功能：支援分類伺服器端儲存');
    console.log('   - POST /api/save-category：儲存分類為TXT檔案');
    console.log('   - DELETE /api/delete-category/{filename}：刪除分類檔案');
    console.log('');
    console.log('⏹️  按 Ctrl+C 可以停止伺服器');
    console.log('');
});

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.log('❌ 端口 ' + PORT + ' 已被使用');
        console.log('💡 請嘗試其他端口或關閉其他服務');
    } else {
        console.log('❌ 伺服器錯誤:', error.message);
    }
});
