// ============================================================================
// 資料讀取器 - 從文字檔案讀取學習資料
// ============================================================================
// 作者：AI Assistant
// 功能：統一讀取各種語言的文字檔案資料
// 編碼：UTF8
// ============================================================================

// 全域快取，避免重複讀取
const dataCache = {};

// 檢查是否為本地檔案環境
function isLocalFile() {
    return window.location.protocol === 'file:';
}

// 讀取文字檔案並解析資料
async function loadDataFromFile(filename, dataType) {
    // 檢查快取
    if (dataCache[filename]) {
        console.log(`從快取讀取 ${filename}`);
        return dataCache[filename];
    }

    // 如果是本地檔案環境，嘗試使用 XMLHttpRequest
    if (isLocalFile()) {
        try {
            console.log(`本地檔案環境，使用 XMLHttpRequest 讀取: ${filename}`);
            const data = await loadFileWithXHR(filename, dataType);
            if (data.length > 0) {
                dataCache[filename] = data;
                console.log(`成功讀取 ${filename}，共 ${data.length} 筆資料`);
                return data;
            }
        } catch (error) {
            console.warn(`XMLHttpRequest 讀取失敗: ${error.message}`);
        }
    }

    // 嘗試使用 fetch
    try {
        console.log(`正在讀取檔案: ${filename}`);
        const response = await fetch(filename);
        
        if (!response.ok) {
            throw new Error(`無法讀取檔案 ${filename}: ${response.status}`);
        }
        
        const text = await response.text();
        const data = parseDataFromText(text, dataType);
        
        // 儲存到快取
        dataCache[filename] = data;
        console.log(`成功讀取 ${filename}，共 ${data.length} 筆資料`);
        
        return data;
    } catch (error) {
        console.error(`讀取檔案 ${filename} 時發生錯誤:`, error);
        
        // 如果是本地檔案環境，提供使用說明
        if (isLocalFile()) {
            console.warn(`
⚠️  本地檔案讀取失敗！這是因為瀏覽器的安全限制。

💡 解決方案：
1. 使用本地伺服器（推薦）：
   - Python: python -m http.server 8000
   - Node.js: npx http-server -p 8000
   
2. 然後在瀏覽器中開啟：http://localhost:8000

3. 或者將資料直接嵌入 JavaScript 檔案中
            `);
        }
        
        return [];
    }
}

// 使用 XMLHttpRequest 讀取本地檔案
function loadFileWithXHR(filename, dataType) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', filename, true);
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200 || xhr.status === 0) { // 0 表示本地檔案
                    const text = xhr.responseText;
                    const data = parseDataFromText(text, dataType);
                    resolve(data);
                } else {
                    reject(new Error(`HTTP ${xhr.status}: ${xhr.statusText}`));
                }
            }
        };
        xhr.onerror = function() {
            reject(new Error('網路錯誤'));
        };
        xhr.send();
    });
}

// 解析文字內容為資料陣列
function parseDataFromText(text, dataType) {
    const lines = text.trim().split('\n');
    const data = [];
    
    for (const line of lines) {
        if (line.trim() === '') continue;
        if (line.trim().startsWith('#') || line.trim().startsWith('//')) continue;
        
        const parts = line.split(';');
        
        switch (dataType) {
            case 'hangeul':
                // 韓語四十音格式：korean|roman|meaning|example|exampleTrans
                if (parts.length >= 5) {
                    data.push({
                        korean: parts[0].trim(),
                        roman: parts[1].trim(),
                        meaning: parts[2].trim(),
                        example: parts[3].trim(),
                        exampleTrans: parts[4].trim()
                    });
                }
                break;
                
            case 'korean_vocabulary':
                // 韓語單字格式：korean|roman|meaning|example|exampleTrans
                if (parts.length >= 5) {
                    data.push({
                        korean: parts[0].trim(),
                        roman: parts[1].trim(),
                        meaning: parts[2].trim(),
                        example: parts[3].trim(),
                        exampleTrans: parts[4].trim()
                    });
                }
                break;
                
            case 'hiragana':
                // 日語平假名格式：hiragana|katakana|roman|meaning|example|exampleTrans
                if (parts.length >= 6) {
                    data.push({
                        hiragana: parts[0].trim(),
                        katakana: parts[1].trim(),
                        roman: parts[2].trim(),
                        meaning: parts[3].trim(),
                        example: parts[4].trim(),
                        exampleTrans: parts[5].trim()
                    });
                }
                break;
                
            case 'katakana':
                // 日語片假名格式：katakana|hiragana|roman|meaning|example|exampleTrans
                if (parts.length >= 6) {
                    data.push({
                        katakana: parts[0].trim(),
                        hiragana: parts[1].trim(),
                        roman: parts[2].trim(),
                        meaning: parts[3].trim(),
                        example: parts[4].trim(),
                        exampleTrans: parts[5].trim()
                    });
                }
                break;
                
            case 'english':
                // 英語單字格式：word,meaning,example,exampleTrans
                if (parts.length >= 4) {
                    data.push({
                        word: parts[0].trim(),
                        meaning: parts[1].trim(),
                        example: parts[2].trim(),
                        exampleTrans: parts[3].trim()
                    });
                }
                break;
                
            case 'japanese_entertainment':
                // 日語藝能新聞單字格式：japanese,roman,meaning,example,exampleTrans
                if (parts.length >= 5) {
                    data.push({
                        japanese: parts[0].trim(),
                        roman: parts[1].trim(),
                        meaning: parts[2].trim(),
                        example: parts[3].trim(),
                        exampleTrans: parts[4].trim()
                    });
                }
                break;
                
            default:
                console.warn(`未知的資料類型: ${dataType}`);
                break;
        }
    }
    
    return data;
}

// 讀取韓語四十音資料
async function loadHangeulData() {
    return await loadDataFromFile('korean_hangeul.txt', 'hangeul');
}

// 讀取韓語單字資料
async function loadKoreanVocabularyData() {
    return await loadDataFromFile('korean_vocabulary.txt', 'korean_vocabulary');
}

// 讀取日語平假名資料
async function loadHiraganaData() {
    return await loadDataFromFile('japanese_hiragana.txt', 'hiragana');
}

// 讀取日語片假名資料
async function loadKatakanaData() {
    return await loadDataFromFile('japanese_katakana.txt', 'katakana');
}

// 讀取英語資料
async function loadEnglishData(category) {
    const filename = `english_${category}.txt`;
    return await loadDataFromFile(filename, 'english');
}

// 讀取日語藝能新聞單字資料
async function loadJapaneseEntertainmentData() {
    return await loadDataFromFile('japanese_entertainment.txt', 'japanese_entertainment');
}

// 清除快取（用於重新載入資料）
function clearDataCache() {
    Object.keys(dataCache).forEach(key => delete dataCache[key]);
    console.log('資料快取已清除');
}

// 檢查檔案是否存在
async function checkFileExists(filename) {
    try {
        const response = await fetch(filename, { method: 'HEAD' });
        return response.ok;
    } catch (error) {
        return false;
    }
}

// 取得可用的資料檔案列表
async function getAvailableDataFiles() {
    const commonFiles = [
        'korean_hangeul.txt',
        'korean_vocabulary.txt',
        'japanese_hiragana.txt',
        'japanese_katakana.txt',
        'english_news.txt'
    ];
    
    const availableFiles = [];
    
    for (const file of commonFiles) {
        if (await checkFileExists(file)) {
            availableFiles.push(file);
        }
    }
    
    return availableFiles;
}

// 顯示本地檔案使用說明
function showLocalFileInstructions() {
    if (isLocalFile()) {
        console.log(`
🌐 本地檔案使用說明：

由於瀏覽器安全限制，直接開啟 HTML 檔案無法讀取文字檔案。
請使用以下方法之一：

1. 🚀 使用本地伺服器（推薦）：
   - Python: python -m http.server 8000
   - Node.js: npx http-server -p 8000
   - 然後開啟: http://localhost:8000

2. 📝 將資料嵌入 JavaScript 檔案中

3. 🔧 使用瀏覽器擴充功能來禁用 CORS（不推薦）
        `);
    }
}

// 匯出函數供其他檔案使用
window.loadHangeulData = loadHangeulData;
window.loadKoreanVocabularyData = loadKoreanVocabularyData;
window.loadHiraganaData = loadHiraganaData;
window.loadKatakanaData = loadKatakanaData;
window.loadEnglishData = loadEnglishData;
window.loadJapaneseEntertainmentData = loadJapaneseEntertainmentData;
window.clearDataCache = clearDataCache;
window.getAvailableDataFiles = getAvailableDataFiles;
window.showLocalFileInstructions = showLocalFileInstructions;

// 頁面載入時顯示說明
document.addEventListener('DOMContentLoaded', showLocalFileInstructions);
