// ============================================================================
// 韓語學習 JavaScript - 完整功能版
// ============================================================================
// 作者：AI Assistant
// 功能：韓語四十音、單字、自訂單字管理
// 編碼：UTF8
// ============================================================================

// 韓語四十音資料 - 現在從文字檔案讀取
let hangeulData = [];

// 韓語基礎單字資料 - 現在從文字檔案讀取
let koreanVocabularyData = [];

// 初始化函數
async function initializeHangeul() {
    console.log("開始初始化韓語四十音...");
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的函數
    if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('korean_hangeul')) {
        hangeulData = getVocabularyByCategory('korean_hangeul');
        console.log(`從 txt 檔案載入韓語四十音資料完成，共 ${hangeulData.length} 筆`);
    } else if (hangeulData.length === 0) {
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再初始化
        if (typeof getVocabularyByCategory === 'function') {
            waitForVocabularyAndInitialize('korean_hangeul', 'hangeul');
            return;
        } else {
            hangeulData = await loadHangeulData();
            console.log(`載入韓語四十音資料完成，共 ${hangeulData.length} 筆`);
        }
    }
    
    // 確保容器存在
    const container = document.getElementById("hangeul-container");
    if (!container) {
        console.error("找不到韓語四十音容器: hangeul-container");
        return;
    }
    
    // 初始化卡片資料
    currentCards = [...hangeulData];
    
    // 第一次載入時隨機排列
    const shuffledCards = shuffleArray([...currentCards]);
    currentCards = shuffledCards;
    
    // 渲染卡片
    renderCards(container, currentCards, "hangeul");
    
    // 設定事件監聽器
    setupHangeulEventListeners();
    
    console.log("韓語四十音初始化完成！");
}

// 初始化韓語單字
async function initializeKoreanVocabulary() {
    console.log("開始初始化韓語單字...");
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的函數
    if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('korean_vocabulary')) {
        koreanVocabularyData = getVocabularyByCategory('korean_vocabulary');
        console.log(`從 txt 檔案載入韓語單字資料完成，共 ${koreanVocabularyData.length} 筆`);
    } else if (koreanVocabularyData.length === 0) {
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再初始化
        if (typeof getVocabularyByCategory === 'function') {
            waitForVocabularyAndInitialize('korean_vocabulary', 'vocabulary');
            return;
        } else {
            koreanVocabularyData = await loadKoreanVocabularyData();
            console.log(`載入韓語單字資料完成，共 ${koreanVocabularyData.length} 筆`);
        }
    }
    
    // 確保容器存在
    const container = document.getElementById("vocabulary-container");
    if (!container) {
        console.error("找不到韓語單字容器: vocabulary-container");
        return;
    }
    
    // 初始化卡片資料
    currentCards = [...koreanVocabularyData];
    
    // 第一次載入時隨機排列
    const shuffledCards = shuffleArray([...currentCards]);
    currentCards = shuffledCards;
    
    // 渲染卡片
    renderCards(container, currentCards, "korean-vocabulary");
    
    // 設定事件監聽器
    setupVocabularyEventListeners();
    
    console.log("韓語單字初始化完成！");
}

// 設定韓語四十音事件監聽器
function setupHangeulEventListeners() {
    // 綁定按鈕事件
    const shuffleBtn = document.getElementById("shuffle-hangeul");
    const resetBtn = document.getElementById("reset-hangeul");
    
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            console.log("點擊韓語四十音隨機排列按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新隨機排列
            const newShuffledCards = shuffleArray([...hangeulData]);
            currentCards = newShuffledCards;
            
            // 重新渲染
            renderCards(document.getElementById("hangeul-container"), currentCards, "hangeul");
            console.log("🔀 韓語四十音已重新隨機排列");
        };
        console.log("韓語四十音隨機排列按鈕事件已綁定");
    } else {
        console.error("找不到韓語四十音隨機排列按鈕: shuffle-hangeul");
    }
    
    if (resetBtn) {
        resetBtn.onclick = () => {
            console.log("點擊韓語四十音重新開始按鈕");
            
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            renderCards(document.getElementById("hangeul-container"), currentCards, "hangeul", true);
            console.log("🔄 韓語四十音已重新開始，卡片翻回覆蓋狀態");
        };
        console.log("韓語四十音重新開始按鈕事件已綁定");
    } else {
        console.error("找不到韓語四十音重新開始按鈕: reset-hangeul");
    }
}

// 設定韓語單字事件監聽器
function setupVocabularyEventListeners() {
    // 綁定按鈕事件
    const shuffleBtn = document.getElementById("shuffle-vocab");
    const resetBtn = document.getElementById("reset-vocab");
    const showAnswerBtn = document.getElementById("show-answer-korean");
    
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新從字庫中挑選並隨機排列韓語單字
            renderCards(document.getElementById("vocabulary-container"), koreanVocabularyData, "korean-vocabulary");
            console.log("🔀 韓語單字已重新挑選並隨機排列");
        };
    }

    if (resetBtn) {
        resetBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            renderCards(document.getElementById("vocabulary-container"), currentCards, "korean-vocabulary", true);
            console.log("🔄 韓語單字已重新開始，卡片翻回覆蓋狀態");
        };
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
            renderCards(document.getElementById("vocabulary-container"), cardsToRender, "korean-vocabulary", true);
            showAnswerBtn.textContent = showAnswers ? "隱藏答案" : "顯示答案";
            console.log("切換韓語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
        };
    }
}

// 等待單字資料載入完成後初始化
function waitForVocabularyAndInitialize(category, type) {
    const checkInterval = setInterval(() => {
        if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(category)) {
            clearInterval(checkInterval);
            console.log(`${category} 資料載入完成，開始初始化...`);
            if (type === 'hangeul') {
                initializeHangeul();
            } else if (type === 'vocabulary') {
                initializeKoreanVocabulary();
            }
        }
    }, 100);
    
    // 最多等待 10 秒
    setTimeout(() => {
        clearInterval(checkInterval);
        console.warn(`${category} 資料載入超時`);
    }, 10000);
}

console.log("韓語學習 JavaScript 已載入！");
// 注意：資料會在頁面載入完成後才開始載入，所以這裡會顯示 0 個
console.log("韓語四十音: " + hangeulData.length + " 個 (資料載入中...)");
console.log("基礎單字: " + koreanVocabularyData.length + " 個 (資料載入中...)");
