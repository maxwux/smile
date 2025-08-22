// ============================================================================
// 日語學習 JavaScript - 日本藝能新聞常見單字版
// ============================================================================
// 作者：AI Assistant
// 功能：日語假名、單字、自訂單字管理
// 內容：100個日本藝能新聞中常見的日文單字
// 編碼：UTF8
// ============================================================================

// 日語平假名資料 - 現在從文字檔案讀取
let hiraganaData = [];

// 日語片假名資料 - 現在從文字檔案讀取
let katakanaData = [];

// 日語藝能新聞單字資料 - 現在從文字檔案讀取
let japaneseEntertainmentData = [];


// 初始化函數
async function initializeHiragana() {
    console.log("開始初始化日語平假名...");
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的函數
    if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_hiragana')) {
        hiraganaData = getVocabularyByCategory('japanese_hiragana');
        console.log(`從 txt 檔案載入日語平假名資料完成，共 ${hiraganaData.length} 筆`);
    } else if (hiraganaData.length === 0) {
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再初始化
        if (typeof getVocabularyByCategory === 'function') {
            waitForVocabularyAndInitialize('japanese_hiragana', 'hiragana');
            return;
        } else {
            hiraganaData = await loadHiraganaData();
            console.log(`載入日語平假名資料完成，共 ${hiraganaData.length} 筆`);
        }
    }
    
    // 確保容器存在
    const container = document.getElementById("hiragana-container");
    if (!container) {
        console.error("找不到日語平假名容器: hiragana-container");
        return;
    }
    
    // 初始化卡片資料
    currentCards = [...hiraganaData];
    
    // 第一次載入時隨機排列
    const shuffledCards = shuffleArray([...currentCards]);
    currentCards = shuffledCards;
    
    // 渲染卡片
    renderCards(container, currentCards, "hiragana");
    
    // 設定事件監聽器
    setupHiraganaEventListeners();
    
    console.log("日語平假名初始化完成！");
}

async function initializeKatakana() {
    console.log("開始初始化日語片假名...");
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的函數
    if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_katakana')) {
        katakanaData = getVocabularyByCategory('japanese_katakana');
        console.log(`從 txt 檔案載入日語片假名資料完成，共 ${katakanaData.length} 筆`);
    } else if (katakanaData.length === 0) {
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再初始化
        if (typeof getVocabularyByCategory === 'function') {
            waitForVocabularyAndInitialize('japanese_katakana', 'katakana');
            return;
        } else {
            katakanaData = await loadKatakanaData();
            console.log(`載入日語片假名資料完成，共 ${katakanaData.length} 筆`);
        }
    }
    
    // 確保容器存在
    const container = document.getElementById("katakana-container");
    if (!container) {
        console.error("找不到日語片假名容器: katakana-container");
        return;
    }
    
    // 初始化卡片資料
    currentCards = [...katakanaData];
    
    // 第一次載入時隨機排列
    const shuffledCards = shuffleArray([...currentCards]);
    currentCards = shuffledCards;
    
    // 渲染卡片
    renderCards(container, currentCards, "katakana");
    
    // 設定事件監聽器
    setupKatakanaEventListeners();
    
    console.log("日語片假名初始化完成！");
}

// 初始化日語藝能新聞單字
async function initializeJapaneseEntertainment() {
    console.log("開始初始化日語藝能新聞單字...");
    
    // 載入日語藝能新聞單字資料
    if (japaneseEntertainmentData.length === 0) {
        japaneseEntertainmentData = await loadJapaneseEntertainmentData();
        console.log(`載入日語藝能新聞單字資料完成，共 ${japaneseEntertainmentData.length} 筆`);
    }
    
    // 確保容器存在
    const container = document.getElementById("vocabulary-jp-container");
    if (!container) {
        console.error("找不到日語單字容器: vocabulary-jp-container");
        return;
    }
    
    // 初始化卡片資料
    currentCards = [...japaneseEntertainmentData];
    
    // 第一次載入時隨機排列
    const shuffledCards = shuffleArray([...currentCards]);
    currentCards = shuffledCards;
    
    // 渲染卡片
    renderCards(container, currentCards, "japanese-vocabulary");
    
    // 設定事件監聽器
    setupJapaneseEntertainmentEventListeners();
    
    console.log("日語藝能新聞單字初始化完成！");
}

// 移除舊的 initializeJapaneseVocabulary 函數，使用新的分類系統
// function initializeJapaneseVocabulary() {
//     currentCards = [...japaneseVocabularyData];
//     shuffleArray(currentCards);
//     renderCards(document.getElementById("vocabulary-jp-container"), currentCards, "japanese-vocabulary");
//     updateProgress();

//     // 綁定按鈕事件
//     document.getElementById("shuffle-japanese").onclick = () => {
//         // 重置翻轉狀態
//         if (typeof flippedCards !== 'undefined') flippedCards.clear();
//         if (typeof showAnswers !== 'undefined') showAnswers = false;
        
//         shuffleArray(currentCards);
//         renderCards(document.getElementById("vocabulary-jp-container"), currentCards, "japanese-vocabulary");
//         console.log("🔀 日語單字已隨機排列");
//     };

//     document.getElementById("show-answer-japanese").onclick = () => {
//         showAnswers = !showAnswers;
        
//         // 如果隱藏答案，清空翻轉狀態
//         if (!showAnswers && typeof flippedCards !== 'undefined') {
//             flippedCards.clear();
//         }
        
//         // 使用當前顯示的卡片，而不是全部卡片
//         const cardsToRender = (typeof currentDisplayCards !== 'undefined' && currentDisplayCards.length > 0) ? currentDisplayCards : currentCards;
//         renderCards(document.getElementById("vocabulary-jp-container"), cardsToRender, "japanese-vocabulary", true);
//         document.getElementById("show-answer-japanese").textContent = showAnswers ? "隱藏答案" : "顯示答案";
//         console.log("切換日語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
//     };
// }







// 等待單字資料載入完成後初始化
function waitForVocabularyAndInitialize(category, type) {
    const checkInterval = setInterval(() => {
        if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(category)) {
            clearInterval(checkInterval);
            console.log(`${category} 資料載入完成，開始初始化...`);
            if (type === 'hiragana') {
                initializeHiragana();
            } else if (type === 'katakana') {
                initializeKatakana();
            }
        }
    }, 100);
    
    // 最多等待 10 秒
    setTimeout(() => {
        clearInterval(checkInterval);
        console.warn(`${category} 資料載入超時`);
    }, 10000);
}

console.log("日語學習 JavaScript 已載入！");
// 注意：資料會在頁面載入完成後才開始載入，所以這裡會顯示 0 個
console.log("平假名: " + hiraganaData.length + " 個 (資料載入中...)");
console.log("片假名: " + katakanaData.length + " 個 (資料載入中...)");
console.log("藝能新聞單字: " + japaneseEntertainmentData.length + " 個 (資料載入中...)");

// 設定日語平假名事件監聽器
function setupHiraganaEventListeners() {
    // 綁定按鈕事件
    const shuffleBtn = document.getElementById("shuffle-hiragana");
    const resetBtn = document.getElementById("reset-hiragana");
    
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            console.log("點擊日語平假名隨機排列按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新隨機排列
            const newShuffledCards = shuffleArray([...hiraganaData]);
            currentCards = newShuffledCards;
            
            // 重新渲染
            renderCards(document.getElementById("hiragana-container"), currentCards, "hiragana");
            console.log("🔀 日語平假名已重新隨機排列");
        };
        console.log("日語平假名隨機排列按鈕事件已綁定");
    } else {
        console.error("找不到日語平假名隨機排列按鈕: shuffle-hiragana");
    }
    
    if (resetBtn) {
        resetBtn.onclick = () => {
            console.log("點擊日語平假名重新開始按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            renderCards(document.getElementById("hiragana-container"), currentCards, "hiragana", true);
            console.log("🔄 日語平假名已重新開始，卡片翻回覆蓋狀態");
        };
        console.log("日語平假名重新開始按鈕事件已綁定");
    } else {
        console.error("找不到日語平假名重新開始按鈕: reset-hiragana");
    }
}

// 設定日語片假名事件監聽器
function setupKatakanaEventListeners() {
    // 綁定按鈕事件
    const shuffleBtn = document.getElementById("shuffle-katakana");
    const resetBtn = document.getElementById("reset-katakana");
    
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            console.log("點擊日語片假名隨機排列按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新隨機排列
            const newShuffledCards = shuffleArray([...katakanaData]);
            currentCards = newShuffledCards;
            
            // 重新渲染
            renderCards(document.getElementById("katakana-container"), currentCards, "katakana");
            console.log("🔀 日語片假名已重新隨機排列");
        };
        console.log("日語片假名隨機排列按鈕事件已綁定");
    } else {
        console.error("找不到日語片假名隨機排列按鈕: shuffle-katakana");
    }
    
    if (resetBtn) {
        resetBtn.onclick = () => {
            console.log("點擊日語片假名重新開始按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            renderCards(document.getElementById("katakana-container"), currentCards, "katakana", true);
            console.log("🔄 日語片假名已重新開始，卡片翻回覆蓋狀態");
        };
        console.log("日語片假名重新開始按鈕事件已綁定");
    } else {
        console.error("找不到日語片假名重新開始按鈕: reset-katakana");
    }
}

// 設定日語藝能新聞單字事件監聽器
function setupJapaneseEntertainmentEventListeners() {
    // 綁定按鈕事件
    const shuffleBtn = document.getElementById("shuffle-japanese");
    const resetBtn = document.getElementById("reset-japanese");
    const showAnswerBtn = document.getElementById("show-answer-japanese");
    
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            console.log("點擊日語單字隨機排列按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新隨機排列
            const newShuffledCards = shuffleArray([...japaneseEntertainmentData]);
            currentCards = newShuffledCards;
            
            // 重新渲染
            renderCards(document.getElementById("vocabulary-jp-container"), currentCards, "japanese-vocabulary");
            console.log("🔀 日語單字已重新隨機排列");
        };
        console.log("日語單字隨機排列按鈕事件已綁定");
    } else {
        console.error("找不到日語單字隨機排列按鈕: shuffle-japanese");
    }
    
    if (resetBtn) {
        resetBtn.onclick = () => {
            console.log("點擊日語單字重新開始按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            renderCards(document.getElementById("vocabulary-jp-container"), currentCards, "japanese-vocabulary", true);
            console.log("🔄 日語單字已重新開始，卡片翻回覆蓋狀態");
        };
        console.log("日語單字重新開始按鈕事件已綁定");
    } else {
        console.error("找不到日語單字重新開始按鈕: reset-japanese");
    }
    
    if (showAnswerBtn) {
        showAnswerBtn.onclick = () => {
            showAnswers = !showAnswers;
            
            // 根據顯示答案狀態，控制所有卡片的翻轉
            if (showAnswers) {
                // 顯示答案時：將所有卡片翻到背面
                if (typeof flippedCards !== 'undefined') {
                    // 清空之前的翻轉狀態
                    flippedCards.clear();
                    // 將所有當前顯示的卡片加入翻轉狀態
                    const cardsToRender = (typeof currentDisplayCards !== 'undefined' && currentDisplayCards.length > 0) ? currentDisplayCards : currentCards;
                    for (let i = 0; i < cardsToRender.length; i++) {
                        flippedCards.add(i);
                    }
                }
            } else {
                // 隱藏答案時：將所有卡片翻回正面
                if (typeof flippedCards !== 'undefined') flippedCards.clear();
            }
            
            // 使用當前顯示的卡片，而不是全部卡片，並且保持順序
            const cardsToRender = (typeof currentDisplayCards !== 'undefined' && currentDisplayCards.length > 0) ? currentDisplayCards : currentCards;
            renderCards(document.getElementById("vocabulary-jp-container"), cardsToRender, "japanese-vocabulary", true);
            showAnswerBtn.textContent = showAnswers ? "隱藏答案" : "顯示答案";
            console.log("切換日語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
        };
        console.log("日語單字顯示答案按鈕事件已綁定");
    } else {
        console.error("找不到日語單字顯示答案按鈕: show-answer-japanese");
    }
}
