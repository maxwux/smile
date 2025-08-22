// 英語新聞用語單字資料
// 這個檔案包含常見的英語新聞單字，用於多語言學習應用程式

// 英語新聞單字陣列 - 現在從文字檔案讀取
let englishNewsVocabulary = [];

// 載入英語新聞用語單字資料
async function loadEnglishNewsVocabulary() {
    console.log("開始載入英語新聞用語單字...");
    
    if (englishNewsVocabulary.length === 0) {
        englishNewsVocabulary = await loadEnglishData('news');
        console.log(`載入英語新聞用語單字完成，共 ${englishNewsVocabulary.length} 筆`);
    }
    
    return englishNewsVocabulary;
}

// 載入完成後顯示訊息
console.log("英語新聞用語單字載入器已準備就緒");

// 將函數設為全域變數，讓其他檔案可以使用
window.loadEnglishNewsVocabulary = loadEnglishNewsVocabulary;
window.englishNewsVocabulary = englishNewsVocabulary;
