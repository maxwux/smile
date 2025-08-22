// ============================================================================
// 韓語單字分類：棒球用語
// ============================================================================
// 作者：AI Assistant
// 功能：棒球相關韓語單字
// 內容：10個棒球用語單字
// 編碼：UTF8
// ============================================================================

// 韓語棒球用語單字陣列 - 現在從文字檔案讀取
let koreanBaseballVocabulary = [];

// 載入韓語棒球用語單字資料
async function loadKoreanBaseballVocabulary() {
    console.log("開始載入韓語棒球用語單字...");
    
    if (koreanBaseballVocabulary.length === 0) {
        koreanBaseballVocabulary = await loadKoreanData('baseball');
        console.log(`載入韓語棒球用語單字完成，共 ${koreanBaseballVocabulary.length} 筆`);
    }
    
    return koreanBaseballVocabulary;
}

// 載入完成後顯示訊息
console.log("韓語棒球用語單字載入器已準備就緒");

// 將函數設為全域變數，讓其他檔案可以使用
window.loadKoreanBaseballVocabulary = loadKoreanBaseballVocabulary;
window.koreanBaseballVocabulary = koreanBaseballVocabulary;
