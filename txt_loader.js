// ============================================================================
// TXT 檔案讀取器 - 用於從 txt 檔案載入單字資料
// ============================================================================
// 作者：AI Assistant
// 功能：讀取 txt 檔案並轉換為應用程式可用的單字資料格式
// 編碼：UTF8
// ============================================================================

// 全域變數來儲存從 txt 檔案載入的單字資料
let txtVocabularyData = {};

// 讀取 txt 檔案並轉換為單字資料格式
async function loadVocabularyFromTxt(filename, category) {
    try {
        console.log(`正在載入 ${category} 的單字資料...`);
        
        const response = await fetch(filename);
        if (!response.ok) {
            throw new Error(`無法載入檔案: ${response.status} ${response.statusText}`);
        }
        
        const text = await response.text();
        const vocabulary = parseTxtToVocabulary(text, category);
        
        // 儲存到全域變數
        txtVocabularyData[category] = vocabulary;
        
        console.log(`${category} 單字資料已載入: ${vocabulary.length} 個單字`);
        return vocabulary;
        
    } catch (error) {
        console.error(`載入 ${category} 單字資料時發生錯誤:`, error);
        return [];
    }
}

// 解析 txt 檔案內容為單字資料格式
function parseTxtToVocabulary(text, category) {
    const lines = text.trim().split('\n');
    const vocabulary = [];
    
    // 檢查是否為音標檔案（根據分類名稱判斷）
    const isPhoneticFile = category === 'korean_hangeul' || 
                           category === 'japanese_hiragana' || 
                           category === 'japanese_katakana';
    
    if (isPhoneticFile) {
        // 音標檔案格式（使用分號分隔符）
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line && !line.startsWith('//') && !line.startsWith('#')) {
                const parts = line.split(';');
                
                if (parts.length >= 4) {
                    let wordData;
                    
                    if (category === 'korean_hangeul') {
                        // 韓語四十音格式：音標,羅馬拼音,發音,單字,翻譯
                        wordData = {
                            korean: parts[0].trim(),
                            roman: parts[1].trim(),
                            meaning: parts[2].trim(),
                            example: parts[3].trim(),
                            exampleTrans: parts[4] ? parts[4].trim() : ''
                        };
                    } else if (category === 'japanese_hiragana') {
                        // 日語平假名格式：平假名,片假名,羅馬拼音,發音,單字,翻譯
                        wordData = {
                            hiragana: parts[0].trim(),
                            katakana: parts[1].trim(),
                            roman: parts[2].trim(),
                            meaning: parts[3].trim(),
                            example: parts[4].trim(),
                            exampleTrans: parts[5] ? parts[5].trim() : ''
                        };
                    } else if (category === 'japanese_katakana') {
                        // 日語片假名格式：片假名,平假名,羅馬拼音,發音,單字,翻譯
                        wordData = {
                            katakana: parts[0].trim(),
                            hiragana: parts[1].trim(),
                            roman: parts[2].trim(),
                            meaning: parts[3].trim(),
                            example: parts[4].trim(),
                            exampleTrans: parts[5] ? parts[5].trim() : ''
                        };
                    }
                    
                    if (wordData) {
                        vocabulary.push(wordData);
                    }
                }
            }
        }
    } else {
        // 單字檔案格式（使用分號分隔符）
        // 跳過標題行（前3行）
        for (let i = 3; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line && !line.startsWith('//') && !line.startsWith('#')) {
                const parts = line.split(';');
                
                if (parts.length >= 4) {
                    let wordData;
                    
                    if (category.includes('english')) {
                        // 英語格式：單字,音標,翻譯,例句,例句翻譯
                        wordData = {
                            english: parts[0].trim(),
                            phonetic: parts[1].trim(),
                            meaning: parts[2].trim(),
                            example: parts[3].trim(),
                            exampleTrans: parts[4] ? parts[4].trim() : ''
                        };
                    } else if (category.includes('korean')) {
                        // 韓語格式：韓語,羅馬拼音,翻譯,例句,例句翻譯
                        wordData = {
                            korean: parts[0].trim(),
                            roman: parts[1].trim(),
                            meaning: parts[2].trim(),
                            example: parts[3].trim(),
                            exampleTrans: parts[4] ? parts[4].trim() : ''
                        };
                    } else {
                        // 日語格式：日語,羅馬拼音,翻譯,例句,例句翻譯
                        wordData = {
                            japanese: parts[0].trim(),
                            roman: parts[1].trim(),
                            meaning: parts[2].trim(),
                            example: parts[3].trim(),
                            exampleTrans: parts[4] ? parts[4].trim() : ''
                        };
                    }
                    
                    vocabulary.push(wordData);
                }
            }
        }
    }
    
    return vocabulary;
}

// 載入所有英語分類的單字資料
async function loadAllEnglishVocabulary() {
    const englishCategories = [
        { filename: 'english_news.txt', category: 'english_news' },
        { filename: 'english_american_comics.txt', category: 'english_american_comics' },
        { filename: 'english_entertainment.txt', category: 'english_entertainment' },
        { filename: 'english_hollywood.txt', category: 'english_hollywood' }
    ];
    
    for (const cat of englishCategories) {
        await loadVocabularyFromTxt(cat.filename, cat.category);
    }
    
    console.log('所有英語分類單字資料已載入完成');
}

// 載入所有音標檔案
async function loadAllPhoneticFiles() {
    const phoneticFiles = [
        { filename: 'korean_hangeul.txt', category: 'korean_hangeul' },
        { filename: 'japanese_hiragana.txt', category: 'japanese_hiragana' },
        { filename: 'japanese_katakana.txt', category: 'japanese_katakana' }
    ];
    
    for (const file of phoneticFiles) {
        await loadVocabularyFromTxt(file.filename, file.category);
    }
    
    console.log('所有音標檔案已載入完成');
}

// 載入韓語單字資料
async function loadKoreanVocabulary() {
    await loadVocabularyFromTxt('korean_vocabulary.txt', 'korean_vocabulary');
    console.log('韓語單字資料已載入完成');
}

// 載入所有韓語分類的單字資料
async function loadAllKoreanVocabulary() {
    const koreanCategories = [
        { filename: 'korean_baseball.txt', category: 'korean_baseball' },
        { filename: 'korean_cheerleading.txt', category: 'korean_cheerleading' },
        { filename: 'korean_movie_quotes.txt', category: 'korean_movie_quotes' },
        { filename: 'Coffee_Prince.txt', category: 'Coffee_Prince' }
    ];
    
    for (const cat of koreanCategories) {
        await loadVocabularyFromTxt(cat.filename, cat.category);
    }
    
    console.log('所有韓語分類單字資料已載入完成');
}

// 載入所有日語分類的單字資料
async function loadAllJapaneseVocabulary() {
    const japaneseCategories = [
        { filename: 'japanese_anime.txt', category: 'japanese_anime' },
        { filename: 'japanese_entertainment.txt', category: 'japanese_entertainment' },
        { filename: 'japanese_movie.txt', category: 'japanese_movie' },
        { filename: 'japanese_news.txt', category: 'japanese_news' },
        { filename: 'japanese_tv_media.txt', category: 'japanese_tv_media' },
        { filename: 'japanese_music_concert.txt', category: 'japanese_music_concert' },
        { filename: 'japanese_fashion_beauty.txt', category: 'japanese_fashion_beauty' }
    ];
    
    for (const cat of japaneseCategories) {
        await loadVocabularyFromTxt(cat.filename, cat.category);
    }
    
    console.log('所有日語分類單字資料已載入完成');
}

// 載入所有單字資料
async function loadAllVocabulary() {
    console.log('開始載入所有單字資料...');
    
    await Promise.all([
        loadAllEnglishVocabulary(),
        loadAllJapaneseVocabulary(),
        loadAllPhoneticFiles(),
        loadKoreanVocabulary(),
        loadAllKoreanVocabulary()
    ]);
    
    console.log('所有單字資料載入完成！');
    console.log('已載入的分類:', Object.keys(txtVocabularyData));
    
    // 觸發載入完成事件
    window.dispatchEvent(new CustomEvent('vocabularyLoaded'));
}

// 根據分類名稱獲取單字資料
function getVocabularyByCategory(category) {
    return txtVocabularyData[category] || [];
}

// 檢查特定分類是否已載入
function isVocabularyLoaded(category) {
    return txtVocabularyData.hasOwnProperty(category) && txtVocabularyData[category].length > 0;
}

// 重新載入特定分類的單字資料
async function reloadVocabularyCategory(filename, category) {
    console.log(`重新載入 ${category} 單字資料...`);
    return await loadVocabularyFromTxt(filename, category);
}

// 重新載入所有單字資料
async function reloadAllVocabulary() {
    console.log('重新載入所有單字資料...');
    txtVocabularyData = {}; // 清空現有資料
    await loadAllVocabulary();
}

// 頁面載入完成後自動載入單字資料
document.addEventListener('DOMContentLoaded', function() {
    console.log('TXT 檔案讀取器已載入，開始載入單字資料...');
    loadAllVocabulary();
});

// 將函數設為全域可用
window.loadVocabularyFromTxt = loadVocabularyFromTxt;
window.loadAllEnglishVocabulary = loadAllEnglishVocabulary;
window.loadAllJapaneseVocabulary = loadAllJapaneseVocabulary;
window.loadAllPhoneticFiles = loadAllPhoneticFiles;
window.loadKoreanVocabulary = loadKoreanVocabulary;
window.loadAllKoreanVocabulary = loadAllKoreanVocabulary;
window.loadAllVocabulary = loadAllVocabulary;
window.getVocabularyByCategory = getVocabularyByCategory;
window.isVocabularyLoaded = isVocabularyLoaded;
window.reloadVocabularyCategory = reloadVocabularyCategory;
window.reloadAllVocabulary = reloadAllVocabulary;
window.txtVocabularyData = txtVocabularyData;
