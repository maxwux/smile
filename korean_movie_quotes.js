// ============================================================================
// 韓語單字分類：電影台詞用語
// ============================================================================
// 作者：AI Assistant
// 功能：電影相關韓語單字
// 內容：10個電影台詞用語單字
// 編碼：UTF8
// ============================================================================

// 韓語電影台詞用語單字陣列 - 現在從文字檔案讀取
let koreanMovieQuotesVocabulary = [];

// 載入韓語電影台詞用語單字資料
async function loadKoreanMovieQuotesVocabulary() {
    console.log("開始載入韓語電影台詞用語單字...");
    
    if (koreanMovieQuotesVocabulary.length === 0) {
        koreanMovieQuotesVocabulary = await loadKoreanData('movie_quotes');
        console.log(`載入韓語電影台詞用語單字完成，共 ${koreanMovieQuotesVocabulary.length} 筆`);
    }
    
            return koreanMovieQuotesVocabulary;
}

// 載入完成後顯示訊息
console.log("韓語電影台詞用語單字載入器已準備就緒");

// 將函數設為全域變數，讓其他檔案可以使用
window.loadKoreanMovieQuotesVocabulary = loadKoreanMovieQuotesVocabulary;
window.koreanMovieQuotesVocabulary = koreanMovieQuotesVocabulary;
