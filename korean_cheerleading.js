// ============================================================================
// 韓語單字分類：啦啦隊用語
// ============================================================================
// 作者：AI Assistant
// 功能：啦啦隊相關韓語單字
// 內容：10個啦啦隊用語單字
// 編碼：UTF8
// ============================================================================

// 韓語啦啦隊用語單字陣列 - 現在從文字檔案讀取
let koreanCheerleadingVocabulary = [];

// 載入韓語啦啦隊用語單字資料
async function loadKoreanCheerleadingVocabulary() {
    console.log("開始載入韓語啦啦隊用語單字...");
    
    if (koreanCheerleadingVocabulary.length === 0) {
        koreanCheerleadingVocabulary = await loadKoreanData('cheerleading');
        console.log(`載入韓語啦啦隊用語單字完成，共 ${koreanCheerleadingVocabulary.length} 筆`);
    }
    
    return koreanCheerleadingVocabulary;
}

// 載入完成 후 표시 메시지
console.log("韓語啦啦隊用語單字載入器已準備就緒");

// 將函數設為全域變數，讓其他檔案可以使用
window.loadKoreanCheerleadingVocabulary = loadKoreanCheerleadingVocabulary;
window.koreanCheerleadingVocabulary = koreanCheerleadingVocabulary;
