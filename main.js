// ============================================================================
// 多語言學習網頁主要邏輯 - 完整功能版
// ============================================================================
// 作者：AI Assistant
// 功能：主要標籤切換、語言標籤切換、卡片渲染
// 編碼：UTF8
// ============================================================================

// 全域變數
let currentTab = "korean";
let currentLangTab = "hangeul";
let currentCards = [];
let currentDisplayCards = []; // 當前實際顯示的卡片
let currentIndex = 0;
let showAnswers = false;
let flippedCards = new Set();
let currentContainer = null;
let currentType = null;

// 英語分類系統的全域變數
let englishCurrentCards = [];
let englishCurrentDisplayCards = [];

// 日語分類系統的全域變數
let japaneseCurrentCards = [];
let japaneseCurrentDisplayCards = [];



// 初始化
document.addEventListener("DOMContentLoaded", function() {
    console.log("多語言學習網頁已載入！");
    
    // 等待所有必要的函數載入完成後再初始化
    waitForFunctions();
});

// 等待所有必要的函數載入完成
function waitForFunctions() {
    const requiredFunctions = [
        'initializeHangeul',
        'initializeKoreanVocabulary',
        'initializeHiragana', 
        'initializeKatakana'
    ];
    
    const checkFunctions = () => {
        const allLoaded = requiredFunctions.every(func => typeof window[func] === 'function');
        
        if (allLoaded) {
            console.log("所有必要函數已載入，開始初始化...");
            initializeApp();
            
            // 監聽單字資料載入完成事件
            window.addEventListener('vocabularyLoaded', function() {
                console.log("單字資料載入完成，重新初始化韓語和日語系統...");
                // 重新初始化韓語系統
                if (typeof initializeHangeul === "function") {
                    initializeHangeul();
                }
                if (typeof initializeKoreanVocabulary === "function") {
                    initializeKoreanVocabulary();
                }
                // 重新初始化日語系統
                if (typeof initializeHiragana === "function") {
                    initializeHiragana();
                }
                if (typeof initializeKatakana === "function") {
                    initializeKatakana();
                }
            });
            
            // 如果韓語單字資料已經載入，立即初始化
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('korean_vocabulary')) {
                console.log("韓語單字資料已載入，立即初始化...");
                if (typeof initializeKoreanVocabulary === "function") {
                    initializeKoreanVocabulary();
                }
            }
        } else {
            console.log("等待函數載入...", requiredFunctions.filter(func => typeof window[func] !== 'function'));
            setTimeout(checkFunctions, 100);
        }
    };
    
    checkFunctions();
}

// 實際的初始化函數
function initializeApp() {
    // 初始化標籤功能
    initializeTabs();
    initializeLangTabs();
    
    // 預設顯示韓語單字
    if (typeof initializeKoreanVocabulary === "function") {
        console.log("初始化韓語單字...");
        initializeKoreanVocabulary();
    } else {
        console.warn("initializeKoreanVocabulary 函數未定義");
    }
    
        // 初始化日語假名
    if (typeof initializeHiragana === "function") {
        console.log("初始化日語平假名...");
        // 不立即調用，等待用戶切換到日語標籤時再調用
    } else {
        console.warn("initializeHiragana 函數未定義");
    }
    
    if (typeof initializeKatakana === "function") {
        console.log("初始化日語片假名...");
        // 不立即調用，等待用戶切換到日語標籤時再調用
    } else {
        console.warn("initializeKatakana 函數未定義");
    }
    
    // 初始化日語單字
    if (typeof displayJapaneseVocabulary === "function") {
        console.log("初始化日語單字...");
        // 預設顯示新聞用語
        displayJapaneseVocabulary("news");
    } else {
        console.warn("displayJapaneseVocabulary 函數未定義");
    }
    
    console.log("初始化完成！");
}

// 主要標籤切換功能
function initializeTabs() {
    console.log("初始化主要標籤...");
    
    const tabBtns = document.querySelectorAll(".main-tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");
    
    tabBtns.forEach(btn => {
        btn.addEventListener("click", async () => {
            const tabName = btn.dataset.tab;
            console.log("點擊主要標籤: " + tabName);
            switchTab(tabName, tabBtns, tabContents);
        });
    });
    
    console.log("主要標籤初始化完成，共 " + tabBtns.length + " 個標籤");
}

function switchTab(tabName, tabBtns, tabContents) {
    console.log("切換到主要標籤: " + tabName);
    
    // 更新標籤狀態
    tabBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    tabContents.forEach(content => {
        content.classList.toggle("active", content.id === tabName);
    });

    currentTab = tabName;
    currentIndex = 0;
    showAnswers = false;
    flippedCards.clear();
    currentDisplayCards = []; // 重置當前顯示的卡片
    currentContainer = null;
    currentType = null;

    // 重置語言標籤到第一個，但韓語和日語學習預設顯示單字
    let defaultLangTab;
    if (tabName === "korean") {
        // 韓語學習預設顯示單字
        defaultLangTab = "vocabulary";
    } else if (tabName === "japanese") {
        // 日語學習預設顯示單字
        defaultLangTab = "vocabulary-jp";
    } else {
        // 其他語言預設顯示第一個標籤
        const firstLangTab = document.querySelector("#" + tabName + " .lang-tab-btn");
        defaultLangTab = firstLangTab ? firstLangTab.dataset.lang : null;
    }
    
    if (defaultLangTab) {
        currentLangTab = defaultLangTab;
        console.log("自動切換到語言標籤: " + currentLangTab);
        switchLangTab(tabName, currentLangTab);
    }
}

// 語言標籤切換功能
function initializeLangTabs() {
    console.log("初始化語言標籤...");
    
    const langTabBtns = document.querySelectorAll(".lang-tab-btn");
    
    langTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const langName = btn.dataset.lang;
            const parentTab = btn.closest(".tab-content").id;
            console.log("點擊語言標籤: " + langName + " (在 " + parentTab + " 中)");
            switchLangTab(parentTab, langName);
        });
    });
    
    console.log("語言標籤初始化完成，共 " + langTabBtns.length + " 個標籤");
}

function switchLangTab(parentTab, langName) {
    console.log("切換語言標籤: " + parentTab + " -> " + langName);
    
    // 更新語言標籤狀態
    const parentElement = document.getElementById(parentTab);
    if (!parentElement) {
        console.error("找不到父元素: " + parentTab);
        return;
    }
    
    const langBtns = parentElement.querySelectorAll(".lang-tab-btn");
    const langContents = parentElement.querySelectorAll(".lang-content");

    langBtns.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === langName);
    });

    langContents.forEach(content => {
        content.classList.toggle("active", content.id === langName);
    });

    currentLangTab = langName;
    currentIndex = 0;
    showAnswers = false;
    flippedCards.clear();
    currentDisplayCards = []; // 重置當前顯示的卡片
    currentContainer = null;
    currentType = null;

    // 初始化對應內容
    console.log("初始化內容: " + parentTab + " -> " + langName);
    initializeContent(parentTab, langName);
}

// 內容初始化
function initializeContent(parentTab, langName) {
    console.log("初始化內容: " + parentTab + " -> " + langName);
    
    try {
        switch (parentTab) {
            case "korean":
                switch (langName) {
                    case "hangeul":
                        if (typeof initializeHangeul === "function") {
                            console.log("調用 initializeHangeul()");
                            initializeHangeul();
                        } else {
                            console.error("initializeHangeul 函數未定義");
                        }
                        break;
                    case "vocabulary":
                        if (typeof initializeKoreanVocabulary === "function") {
                            console.log("調用 initializeKoreanVocabulary()");
                            initializeKoreanVocabulary();
                        } else {
                            console.error("initializeKoreanVocabulary 函數未定義");
                        }
                        break;

                }
                break;

            case "english":
                switch (langName) {
                    case "vocabulary-en":
                        console.log("英語單字分類系統已載入，無需額外初始化");
                        break;

                }
                break;

            case "japanese":
                switch (langName) {
                    case "hiragana":
                        if (typeof initializeHiragana === "function") {
                            console.log("調用 initializeHiragana()");
                            initializeHiragana();
                        } else {
                            console.error("initializeHiragana 函數未定義");
                        }
                        break;
                    case "katakana":
                        if (typeof initializeKatakana === "function") {
                            console.log("調用 initializeKatakana()");
                            initializeKatakana();
                        } else {
                            console.error("initializeKatakana 函數未定義");
                        }
                        break;
                    case "vocabulary-jp":
                        console.log("日語單字分類系統已載入，無需額外初始化");
                        break;

                }
                break;
        }
    } catch (error) {
        console.error("初始化內容時發生錯誤:", error);
    }
}

// 卡片渲染功能
function renderCards(container, cards, type, preserveOrder = false) {
    console.log("渲染卡片: 類型=" + type + ", 數量=" + cards.length + ", 保持順序=" + preserveOrder);
    
    if (!container) {
        console.error("容器元素不存在");
        return;
    }
    
    // 更新全域變數
    currentContainer = container;
    currentType = type;
    currentCards = [...cards];

    // 清空容器
    container.innerHTML = "";

    if (!cards || cards.length === 0) {
        container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">沒有可用的卡片資料。</p>';
        return;
    }

    // 限制單字類型只顯示8張卡片，每次重新挑選
    let displayCards = cards;
    if ((type.includes("vocabulary") || type.includes("custom")) && !preserveOrder) {
        // 先隨機排列整個字庫，然後取前8個
        const shuffledCards = shuffleArray([...cards]);
        displayCards = shuffledCards.slice(0, 8);
        
        // 根據類型更新對應的當前顯示卡片變數
        if (type === "english-vocabulary") {
            // 英語分類系統使用獨立的變數
            if (typeof englishCurrentDisplayCards !== 'undefined') {
                englishCurrentDisplayCards = [...displayCards];
            }
        } else if (type === "japanese-vocabulary") {
            // 日語分類系統使用獨立的變數
            if (typeof japaneseCurrentDisplayCards !== 'undefined') {
                japaneseCurrentDisplayCards = [...displayCards];
            }
        } else if (type === "korean-vocabulary") {
            // 韓語分類系統使用獨立的變數
            if (typeof koreanCurrentDisplayCards !== 'undefined') {
                koreanCurrentDisplayCards = [...displayCards];
            }
        } else {
            // 其他系統使用全域變數
            currentDisplayCards = [...displayCards];
        }
        
        console.log("單字類型重新挑選: 從 " + cards.length + " 個中選出 " + displayCards.length + " 個");
        
        // 當重新挑選卡片時，重置翻轉狀態，確保字卡回到覆蓋狀態
        if (typeof flippedCards !== 'undefined') {
            flippedCards.clear();
        }
        showAnswers = false;
    } else if ((type.includes("vocabulary") || type.includes("custom")) && preserveOrder) {
        // 如果保持順序，根據類型使用對應的當前顯示卡片
        if (type === "english-vocabulary" && typeof englishCurrentDisplayCards !== 'undefined' && englishCurrentDisplayCards.length > 0) {
            displayCards = englishCurrentDisplayCards;
            console.log("保持英語分類當前顯示的卡片順序: " + displayCards.length + " 張");
        } else if (type === "japanese-vocabulary" && typeof japaneseCurrentDisplayCards !== 'undefined' && japaneseCurrentDisplayCards.length > 0) {
            displayCards = japaneseCurrentDisplayCards;
            console.log("保持日語分類當前顯示的卡片順序: " + displayCards.length + " 張");
        } else if (type === "korean-vocabulary" && typeof koreanCurrentDisplayCards !== 'undefined' && koreanCurrentDisplayCards.length > 0) {
            displayCards = koreanCurrentDisplayCards;
            console.log("保持韓語分類當前顯示的卡片順序: " + displayCards.length + " 張");
        } else if (currentDisplayCards.length > 0) {
            displayCards = currentDisplayCards;
            console.log("保持當前顯示的卡片順序: " + displayCards.length + " 張");
        }
    }

    // 創建並添加卡片到容器
    displayCards.forEach((card, index) => {
        const cardElement = createCard(card, type, index);

        // 恢復翻轉狀態（只有在保持順序時才恢復）
        if (preserveOrder && flippedCards.has(index)) {
            cardElement.classList.add("flipped");
        }

        // 如果顯示答案模式開啟，自動翻轉所有卡片
        if (typeof showAnswers !== 'undefined' && showAnswers) {
            cardElement.classList.add("flipped");
            flippedCards.add(index);
        }

        // 將卡片添加到容器中
        container.appendChild(cardElement);
    });

    console.log("卡片渲染完成: 類型=" + type + ", 總數量=" + cards.length + ", 顯示數量=" + displayCards.length);
}

// 創建卡片元素
function createCard(card, type, index) {
    const cardDiv = document.createElement("div");
    cardDiv.className = "flashcard";
    cardDiv.dataset.index = index;

    const cardInner = document.createElement("div");
    cardInner.className = "flashcard-inner";

    const cardFront = document.createElement("div");
    cardFront.className = "flashcard-front";

    const cardBack = document.createElement("div");
    cardBack.className = "flashcard-back";

    // 根據類型創建內容
    if (type === "hangeul") {
        // 韓語四十音
        cardFront.innerHTML = '<div class="korean-text">' + card.korean + '</div><div class="roman-text">' + card.roman + '</div>';
        let backContent = '<div class="meaning-text">' + card.meaning + '</div>';
        if (card.example) {
            backContent += '<div class="back-example-text">' + card.example + '</div>';
        }
        if (card.exampleTrans) {
            backContent += '<div class="back-example-trans-text">' + card.exampleTrans + '</div>';
        }
        cardBack.innerHTML = backContent;
    } else if (type === "hiragana") {
        // 日語平假名
        cardFront.innerHTML = '<div class="japanese-text">' + card.hiragana + '</div><div class="phonetic-text">' + card.roman + '</div>';
        let backContent = '<div class="meaning-text">' + card.meaning + '</div>';
        if (card.example) {
            backContent += '<div class="back-example-text">' + card.example + '</div>';
        }
        if (card.exampleTrans) {
            backContent += '<div class="back-example-trans-text">' + card.exampleTrans + '</div>';
        }
        cardBack.innerHTML = backContent;
    } else if (type === "katakana") {
        // 日語片假名
        cardFront.innerHTML = '<div class="japanese-text">' + card.katakana + '</div><div class="phonetic-text">' + card.roman + '</div>';
        let backContent = '<div class="meaning-text">' + card.meaning + '</div>';
        if (card.example) {
            backContent += '<div class="back-example-text">' + card.example + '</div>';
        }
        if (card.exampleTrans) {
            backContent += '<div class="back-example-trans-text">' + card.exampleTrans + '</div>';
        }
        cardBack.innerHTML = backContent;
    } else if (type.includes("vocabulary") || type.includes("custom")) {
        // 單字類型（韓語、英語、日語）
        // 正面顯示：外語、音標/羅馬拼音、提示文字
        const foreignText = card.korean || card.english || card.word || card.japanese || card.hiragana || card.katakana;
        const phoneticText = card.roman || card.phonetic || "";
        
        // 根據內容長度決定字體大小
        let textSizeClass = '';
        if (foreignText.length > 20) {
            textSizeClass = 'very-long-text';
        } else if (foreignText.length > 10) {
            textSizeClass = 'long-text';
        }
        
        cardFront.innerHTML = '<div class="front-foreign-text ' + textSizeClass + '">' + foreignText + '</div><div class="front-phonetic-text">' + phoneticText + '</div><div class="front-hint-text">點擊查看答案</div>';
        
        // 背面顯示：中文意思、例句、中文翻譯
        const meaningText = card.meaning || card.translation;
        
        // 根據外語內容長度決定背面字體大小
        let backTextSizeClass = '';
        if (foreignText.length > 20) {
            backTextSizeClass = 'very-long-text';
        } else if (foreignText.length > 10) {
            backTextSizeClass = 'long-text';
        }
        
        let backContent = '<div class="back-meaning-text ' + backTextSizeClass + '">' + meaningText + '</div>';
        if (card.example) {
            backContent += '<div class="back-example-text">' + card.example + '</div>';
        }
        if (card.exampleTrans || card.exampleTranslation || card.translation) {
            backContent += '<div class="back-example-trans-text">' + (card.exampleTrans || card.exampleTranslation || card.translation) + '</div>';
        }
        cardBack.innerHTML = backContent;
    }

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    cardDiv.appendChild(cardInner);

    // 添加點擊事件
    cardDiv.addEventListener("click", () => {
        console.log("點擊卡片: 索引=" + index + ", 類型=" + type);

        // 處理翻轉效果
        cardDiv.classList.toggle("flipped");

        // 更新翻轉狀態
        if (cardDiv.classList.contains("flipped")) {
            flippedCards.add(index);
        } else {
            flippedCards.delete(index);
        }
    });

    // 動態調整字卡大小以適應內容
    setTimeout(() => {
        adjustCardSize(cardDiv, type);
    }, 100);

    return cardDiv;
}

// 動態調整字卡大小以適應內容
function adjustCardSize(cardDiv, type) {
    if (!cardDiv) return;
    
    const frontElement = cardDiv.querySelector('.flashcard-front');
    const backElement = cardDiv.querySelector('.flashcard-back');
    
    if (!frontElement || !backElement) return;
    
    // 計算正面和背面的內容高度
    const frontHeight = frontElement.scrollHeight;
    const backHeight = backElement.scrollHeight;
    
    // 取較大的高度作為字卡的最小高度
    const maxContentHeight = Math.max(frontHeight, backHeight);
    
    // 設定最小高度，確保字卡不會太小，並為上下留出更多空白
    const minHeight = Math.max(200, maxContentHeight + 80); // 80px 是 padding 的總和 + 額外空白
    
    // 根據內容長度調整字卡大小
    if (type.includes("vocabulary") || type.includes("custom")) {
        // 單字類型：根據內容長度調整
        if (maxContentHeight > 300) {
            // 長句子或複雜內容
            cardDiv.style.minHeight = `${minHeight}px`;
            cardDiv.style.height = 'auto';
        } else if (maxContentHeight > 200) {
            // 中等長度內容
            cardDiv.style.minHeight = `${minHeight}px`;
            cardDiv.style.height = 'auto';
        } else {
            // 短內容，使用預設大小
            cardDiv.style.minHeight = '200px';
            cardDiv.style.height = 'auto';
        }
    } else {
        // 其他類型（如韓語四十音、平假名等）
        cardDiv.style.minHeight = `${minHeight}px`;
        cardDiv.style.height = 'auto';
    }
    
    console.log(`字卡大小調整完成: 類型=${type}, 正面高度=${frontHeight}px, 背面高度=${backHeight}px, 設定最小高度=${minHeight}px`);
}

// 陣列隨機排列功能
function shuffleArray(array) {
    console.log("開始隨機排列陣列，原始長度:", array.length);
    
    if (!array || array.length === 0) {
        console.warn("陣列為空或未定義，無法隨機排列");
        return array;
    }
    
    const shuffled = [...array];
    let shuffleCount = 0;
    
    // 使用 Fisher-Yates 洗牌算法
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        shuffleCount++;
    }
    
    // 檢查是否真的改變了順序
    const isDifferent = JSON.stringify(array) !== JSON.stringify(shuffled);
    console.log(`隨機排列完成，交換次數: ${shuffleCount}, 順序是否改變: ${isDifferent}`);
    
    if (!isDifferent) {
        console.warn("警告：隨機排列後順序沒有改變，可能是陣列太短或隨機數生成問題");
    }
    
    return shuffled;
}

console.log("主要邏輯 JavaScript 已載入！");
console.log("可用函數:", {
    initializeTabs: typeof initializeTabs,
    initializeLangTabs: typeof initializeLangTabs,
    renderCards: typeof renderCards,
    createCard: typeof createCard,
    shuffleArray: typeof shuffleArray
});

// 英語分類系統事件處理器
document.addEventListener("DOMContentLoaded", function() {
    // 等待頁面完全載入後再綁定事件
    setTimeout(() => {
        initializeEnglishCategorySystem();
        initializeJapaneseCategorySystem();
        initializeKoreanCategorySystem();
    }, 100);
});

async function initializeEnglishCategorySystem() {
    const categoryBtns = document.querySelectorAll(".english-category-btn");
    const vocabularyDisplay = document.getElementById("english-vocabulary-display");
    
    if (!categoryBtns.length || !vocabularyDisplay) return;
    
    categoryBtns.forEach(btn => {
        btn.addEventListener("click", async () => {
            const category = btn.dataset.category;
            console.log("選擇英語分類: " + category);
            
            // 更新按鈕狀態
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // 顯示單字
            await displayEnglishVocabulary(category);
        });
    });
    
    // 綁定英語控制按鈕事件
    bindEnglishControlButtons();
    
    // 預設顯示新聞用語
    await displayEnglishVocabulary("news");
}

async function displayEnglishVocabulary(category) {
    const container = document.getElementById("vocabulary-en-container");
    const vocabularyDisplay = document.getElementById("english-vocabulary-display");
    if (!container || !vocabularyDisplay) return;
    
    // 確保單字顯示區域可見
    vocabularyDisplay.classList.add("active");
    
    // 強制重置翻轉狀態，確保字卡回到覆蓋狀態
    if (typeof flippedCards !== 'undefined') {
        flippedCards.clear();
    }
    showAnswers = false;
    
    let vocabularyData = [];
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的 JavaScript 變數
    switch (category) {
        case "news":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('english_news')) {
                vocabularyData = getVocabularyByCategory('english_news');
                    } else if (typeof loadEnglishNewsVocabulary === 'function') {
            vocabularyData = await loadEnglishNewsVocabulary();
            }
            break;
        case "american-comics":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('english_american_comics')) {
                vocabularyData = getVocabularyByCategory('english_american_comics');
            } else if (typeof americanComicsVocabulary !== 'undefined') {
                vocabularyData = americanComicsVocabulary;
            }
            break;
        case "hollywood":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('english_hollywood')) {
                vocabularyData = getVocabularyByCategory('english_hollywood');
            } else if (typeof hollywoodVocabulary !== 'undefined') {
                vocabularyData = hollywoodVocabulary;
            }
            break;
        case "entertainment":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('english_entertainment')) {
                vocabularyData = getVocabularyByCategory('english_entertainment');
            } else if (typeof entertainmentVocabulary !== 'undefined') {
                vocabularyData = entertainmentVocabulary;
            }
            break;
    }
    
    // 如果 txt 檔案沒有資料，嘗試從自定義分類中獲取資料
    if (vocabularyData.length === 0 && typeof categories !== 'undefined') {
        const customCategory = categories.find(cat => cat.filename === category);
        if (customCategory && customCategory.words && customCategory.words.length > 0) {
            vocabularyData = customCategory.words;
            console.log("從自定義分類獲取單字資料:", category, "單字數量:", vocabularyData.length);
        }
    }
    
    if (vocabularyData.length > 0) {
        // 更新英語分類系統的當前顯示卡片
        englishCurrentDisplayCards = [...vocabularyData];
        renderCards(container, vocabularyData, "english-vocabulary");
        console.log("顯示英語分類: " + category + ", 單字數量: " + vocabularyData.length);
    } else {
        container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">該分類暫無單字資料，正在載入中...</p>';
        
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再顯示
        if (typeof getVocabularyByCategory === 'function') {
            waitForVocabularyAndDisplay(category, container);
        }
    }
}

// 綁定英語控制按鈕事件
function bindEnglishControlButtons() {
    // 隨機排列按鈕
    const shuffleBtn = document.getElementById("shuffle-vocab-en");
    if (shuffleBtn) {
        shuffleBtn.onclick = async () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新從字庫中挑選並隨機排列英語單字
            const container = document.getElementById("vocabulary-en-container");
            if (container) {
                        // 找到當前選中的分類
        const activeCategoryBtn = document.querySelector(".english-category-btn.active");
        if (activeCategoryBtn) {
            const category = activeCategoryBtn.dataset.category;
            // 重新顯示該分類的單字（會自動重新挑選）
            await displayEnglishVocabulary(category);
            console.log("🔀 英語單字已重新挑選並隨機排列");
        }
            }
        };
    }
    
    // 重新開始按鈕
    const resetBtn = document.getElementById("reset-vocab-en");
    if (resetBtn) {
        resetBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            if (englishCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-en-container");
                renderCards(container, englishCurrentDisplayCards, "english-vocabulary", true);
                console.log("🔄 英語單字已重新開始，卡片翻回覆蓋狀態");
            }
        };
    }
    
    // 顯示答案按鈕
    const showAnswerBtn = document.getElementById("show-answer-english");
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
                    for (let i = 0; i < englishCurrentDisplayCards.length; i++) {
                        flippedCards.add(i);
                    }
                }
            } else {
                // 隱藏答案時：將所有卡片翻回正面
                if (typeof flippedCards !== 'undefined') {
                    flippedCards.clear();
                }
            }
            
            // 使用當前顯示的卡片，保持順序
            if (englishCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-en-container");
                renderCards(container, englishCurrentDisplayCards, "english-vocabulary", true);
                showAnswerBtn.textContent = showAnswers ? "隱藏答案" : "顯示答案";
                console.log("切換英語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
            }
        };
    }
}

// 等待單字資料載入完成後顯示
function waitForVocabularyAndDisplay(category, container) {
    const checkInterval = setInterval(() => {
        if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(getCategoryKey(category))) {
            clearInterval(checkInterval);
            const vocabularyData = getVocabularyByCategory(getCategoryKey(category));
            if (vocabularyData.length > 0) {
                englishCurrentDisplayCards = [...vocabularyData];
                renderCards(container, vocabularyData, "english-vocabulary");
                console.log("txt 檔案載入完成，顯示英語分類: " + category + ", 單字數量: " + vocabularyData.length);
            }
        }
    }, 100);
    
    // 最多等待 10 秒
    setTimeout(() => {
        clearInterval(checkInterval);
        if (container.innerHTML.includes('正在載入中')) {
            container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">載入超時，請重新整理頁面。</p>';
        }
    }, 10000);
}

// 將分類名稱轉換為 txt 檔案的 key
function getCategoryKey(category) {
    const categoryMap = {
        'news': 'english_news',
        'american-comics': 'english_american_comics',
        'hollywood': 'english_hollywood',
        'entertainment': 'english_entertainment'
    };
    return categoryMap[category] || category;
}

// 將日語分類名稱轉換為 txt 檔案的 key
function getJapaneseCategoryKey(category) {
    const categoryMap = {
        'news': 'japanese_news',
        'anime': 'japanese_anime',
        'movie': 'japanese_movie',
        'entertainment': 'japanese_entertainment',
        'tv-media': 'japanese_tv_media',
        'music-concert': 'japanese_music_concert',
        'fashion-beauty': 'japanese_fashion_beauty'
    };
    return categoryMap[category] || category;
}

// 將韓語分類名稱轉換為 txt 檔案的 key
function getKoreanCategoryKey(category) {
    const categoryMap = {
        'baseball': 'korean_baseball',
        'cheerleading': 'korean_cheerleading',
        'movie_quotes': 'korean_movie_quotes'
    };
    return categoryMap[category] || category;
}

// 等待日語單字資料載入完成後顯示
function waitForJapaneseVocabularyAndDisplay(category, container) {
    const checkInterval = setInterval(() => {
        if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(getJapaneseCategoryKey(category))) {
            clearInterval(checkInterval);
            const vocabularyData = getVocabularyByCategory(getJapaneseCategoryKey(category));
            if (vocabularyData.length > 0) {
                japaneseCurrentDisplayCards = [...vocabularyData];
                renderCards(container, vocabularyData, "japanese-vocabulary");
                console.log("txt 檔案載入完成，顯示日語分類: " + category + ", 單字數量: " + vocabularyData.length);
            }
        }
    }, 100);
    
    // 最多等待 10 秒
    setTimeout(() => {
        clearInterval(checkInterval);
        if (container.innerHTML.includes('正在載入中')) {
            container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">載入超時，請重新整理頁面。</p>';
        }
    }, 10000);
}

function initializeJapaneseCategorySystem() {
    const categoryBtns = document.querySelectorAll(".category-btn");
    const vocabularyDisplay = document.getElementById("japanese-vocabulary-display");
    
    if (!categoryBtns.length || !vocabularyDisplay) return;
    
    categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const category = btn.dataset.category;
            console.log("選擇日語分類: " + category);
            
            // 更新按鈕狀態
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // 顯示單字
            displayJapaneseVocabulary(category);
        });
    });
    
    // 綁定日語控制按鈕事件
    bindJapaneseControlButtons();
    
    // 預設顯示新聞用語
    displayJapaneseVocabulary("news");
}

function displayJapaneseVocabulary(category) {
    const container = document.getElementById("vocabulary-jp-container");
    const vocabularyDisplay = document.getElementById("japanese-vocabulary-display");
    if (!container || !vocabularyDisplay) return;
    
    // 確保單字顯示區域可見
    vocabularyDisplay.classList.add("active");
    
    // 強制重置翻轉狀態，確保字卡回到覆蓋狀態
    if (typeof flippedCards !== 'undefined') {
        flippedCards.clear();
    }
    showAnswers = false;
    
    let vocabularyData = [];
    
    // 優先使用 txt 檔案的資料，如果沒有則使用原本的 JavaScript 變數
    switch (category) {
        case "news":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_news')) {
                vocabularyData = getVocabularyByCategory('japanese_news');
            } else if (typeof japaneseNewsVocabulary !== 'undefined') {
                vocabularyData = japaneseNewsVocabulary;
            }
            break;
        case "anime":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_anime')) {
                vocabularyData = getVocabularyByCategory('japanese_anime');
            } else if (typeof japaneseAnimeVocabulary !== 'undefined') {
                vocabularyData = japaneseAnimeVocabulary;
            }
            break;
        case "movie":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_movie')) {
                vocabularyData = getVocabularyByCategory('japanese_movie');
            } else if (typeof japaneseMovieVocabulary !== 'undefined') {
                vocabularyData = japaneseMovieVocabulary;
            }
            break;
        case "entertainment":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_entertainment')) {
                vocabularyData = getVocabularyByCategory('japanese_entertainment');
            } else if (typeof japaneseEntertainmentVocabulary !== 'undefined') {
                vocabularyData = japaneseEntertainmentVocabulary;
            }
            break;
        case "tv-media":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_tv_media')) {
                vocabularyData = getVocabularyByCategory('japanese_tv_media');
            }
            break;
        case "music-concert":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_music_concert')) {
                vocabularyData = getVocabularyByCategory('japanese_music_concert');
            }
            break;
        case "fashion-beauty":
            if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded('japanese_fashion_beauty')) {
                vocabularyData = getVocabularyByCategory('japanese_fashion_beauty');
            }
            break;
    }
    
    // 如果 txt 檔案沒有資料，嘗試從自定義分類中獲取資料
    if (vocabularyData.length === 0 && typeof categories !== 'undefined') {
        const customCategory = categories.find(cat => cat.filename === category);
        if (customCategory && customCategory.words && customCategory.words.length > 0) {
            vocabularyData = customCategory.words;
            console.log("從自定義分類獲取單字資料:", category, "單字數量:", vocabularyData.length);
        }
    }
    
    if (vocabularyData.length > 0) {
        // 更新日語分類系統的當前顯示卡片
        japaneseCurrentDisplayCards = [...vocabularyData];
        renderCards(container, vocabularyData, "japanese-vocabulary");
        console.log("顯示日語分類: " + category + ", 單字數量: " + vocabularyData.length);
    } else {
        container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">該分類暫無單字資料，正在載入中...</p>';
        
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再顯示
        if (typeof getVocabularyByCategory === 'function') {
            waitForJapaneseVocabularyAndDisplay(category, container);
        }
    }
}

// 綁定日語控制按鈕事件
function bindJapaneseControlButtons() {
    // 隨機排列按鈕
    const shuffleBtn = document.getElementById("shuffle-japanese");
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新從字庫中挑選並隨機排列日語單字
            const container = document.getElementById("vocabulary-jp-container");
            if (container) {
                // 找到當前選中的分類
                const activeCategoryBtn = document.querySelector(".category-btn.active");
                if (activeCategoryBtn) {
                    const category = activeCategoryBtn.dataset.category;
                    // 重新顯示該分類的單字（會自動重新挑選）
                    displayJapaneseVocabulary(category);
                    console.log("🔀 日語單字已重新挑選並隨機排列");
                }
            }
        };
    }
    
    // 重新開始按鈕
    const resetBtn = document.getElementById("reset-japanese");
    if (resetBtn) {
        resetBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            if (japaneseCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-jp-container");
                renderCards(container, japaneseCurrentDisplayCards, "japanese-vocabulary", true);
                console.log("🔄 日語單字已重新開始，卡片翻回覆蓋狀態");
            }
        };
    }
    
    // 顯示答案按鈕
    const showAnswerBtn = document.getElementById("show-answer-japanese");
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
                    for (let i = 0; i < japaneseCurrentDisplayCards.length; i++) {
                        flippedCards.add(i);
                    }
                }
            } else {
                // 隱藏答案時：將所有卡片翻回正面
                if (typeof flippedCards !== 'undefined') {
                    flippedCards.clear();
                }
            }
            
            // 使用當前顯示的卡片，保持順序
            if (japaneseCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-jp-container");
                renderCards(container, japaneseCurrentDisplayCards, "japanese-vocabulary", true);
                showAnswerBtn.textContent = showAnswers ? "隱藏答案" : "顯示答案";
                console.log("切換日語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
            }
        };
    }
}

// ============================================================================
// 韓語分類系統
// ============================================================================

// 韓語分類系統的全域變數
let koreanCurrentCards = [];
let koreanCurrentDisplayCards = [];

// 等待韓語單字資料載入完成後顯示
function waitForKoreanVocabularyAndDisplay(category, container) {
    const checkInterval = setInterval(() => {
        if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(getKoreanCategoryKey(category))) {
            clearInterval(checkInterval);
            const vocabularyData = getVocabularyByCategory(getKoreanCategoryKey(category));
            if (vocabularyData.length > 0) {
                koreanCurrentDisplayCards = [...vocabularyData];
                renderCards(container, vocabularyData, "korean-vocabulary");
                console.log("txt 檔案載入完成，顯示韓語分類: " + category + ", 單字數量: " + vocabularyData.length);
            }
        }
    }, 100);
    
    // 最多等待 10 秒
    setTimeout(() => {
        clearInterval(checkInterval);
        if (container.innerHTML.includes('正在載入中')) {
            container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">載入超時，請重新整理頁面。</p>';
        }
    }, 10000);
}

function initializeKoreanCategorySystem() {
    const categoryBtns = document.querySelectorAll(".korean-category-btn");
    const vocabularyDisplay = document.getElementById("korean-vocabulary-display");
    
    if (!categoryBtns.length || !vocabularyDisplay) return;
    
    categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const category = btn.dataset.category;
            console.log("選擇韓語分類: " + category);
            
            // 更新按鈕狀態
            categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            // 顯示單字
            displayKoreanVocabulary(category);
        });
    });
    
    // 綁定韓語控制按鈕事件
    bindKoreanControlButtons();
    
    // 預設顯示棒球用語
    displayKoreanVocabulary("baseball");
}

function displayKoreanVocabulary(category) {
    const container = document.getElementById("vocabulary-container");
    const vocabularyDisplay = document.getElementById("korean-vocabulary-display");
    if (!container || !vocabularyDisplay) return;
    
    // 確保單字顯示區域可見
    vocabularyDisplay.classList.add("active");
    
    // 強制重置翻轉狀態，確保字卡回到覆蓋狀態
    if (typeof flippedCards !== 'undefined') {
        flippedCards.clear();
    }
    showAnswers = false;
    
    let vocabularyData = [];
    
    // 優先使用 txt 檔案的資料
    if (typeof getVocabularyByCategory === 'function' && isVocabularyLoaded(getKoreanCategoryKey(category))) {
        vocabularyData = getVocabularyByCategory(getKoreanCategoryKey(category));
    }
    
    // 如果 txt 檔案沒有資料，嘗試從自定義分類中獲取資料
    if (vocabularyData.length === 0 && typeof categories !== 'undefined') {
        const customCategory = categories.find(cat => cat.filename === category);
        if (customCategory && customCategory.words && customCategory.words.length > 0) {
            vocabularyData = customCategory.words;
            console.log("從自定義分類獲取單字資料:", category, "單字數量:", vocabularyData.length);
        }
    }
    
    if (vocabularyData.length > 0) {
        // 更新韓語分類系統的當前顯示卡片
        koreanCurrentDisplayCards = [...vocabularyData];
        renderCards(container, vocabularyData, "korean-vocabulary");
        console.log("顯示韓語分類: " + category + ", 單字數量: " + vocabularyData.length);
    } else {
        container.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px; font-size: 1.2rem;">該分類暫無單字資料，正在載入中...</p>';
        
        // 如果 txt 檔案資料還沒載入完成，等待載入完成後再顯示
        if (typeof getVocabularyByCategory === 'function') {
            waitForKoreanVocabularyAndDisplay(category, container);
        }
    }
}

// 綁定韓語控制按鈕事件
function bindKoreanControlButtons() {
    // 隨機排列按鈕
    const shuffleBtn = document.getElementById("shuffle-vocab");
    if (shuffleBtn) {
        shuffleBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新從字庫中挑選並隨機排列韓語單字
            const container = document.getElementById("vocabulary-container");
            if (container) {
                // 找到當前選中的分類
                const activeCategoryBtn = document.querySelector(".korean-category-btn.active");
                if (activeCategoryBtn) {
                    const category = activeCategoryBtn.dataset.category;
                    // 重新顯示該分類的單字（會自動重新挑選）
                    displayKoreanVocabulary(category);
                    console.log("🔀 韓語單字已重新挑選並隨機排列");
                }
            }
        };
    }
    
    // 重新開始按鈕
    const resetBtn = document.getElementById("reset-vocab");
    if (resetBtn) {
        resetBtn.onclick = () => {
            // 重置翻轉狀態
            if (typeof flippedCards !== 'undefined') flippedCards.clear();
            showAnswers = false;
            
            // 重新渲染當前卡片，保持相同順序，只是翻回覆蓋狀態
            if (koreanCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-container");
                renderCards(container, koreanCurrentDisplayCards, "korean-vocabulary", true);
                console.log("🔄 韓語單字已重新開始，卡片翻回覆蓋狀態");
            }
        };
    }
    
    // 顯示答案按鈕
    const showAnswerBtn = document.getElementById("show-answer-korean");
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
                    for (let i = 0; i < koreanCurrentDisplayCards.length; i++) {
                        flippedCards.add(i);
                    }
                }
            } else {
                // 隱藏答案時：將所有卡片翻回正面
                if (typeof flippedCards !== 'undefined') {
                    flippedCards.clear();
                }
            }
            
            // 使用當前顯示的卡片，保持順序
            if (koreanCurrentDisplayCards.length > 0) {
                const container = document.getElementById("vocabulary-container");
                renderCards(container, koreanCurrentDisplayCards, "korean-vocabulary", true);
                showAnswerBtn.textContent = showAnswers ? "隱藏答案" : "顯示答案";
                console.log("切換韓語單字答案顯示: " + (showAnswers ? "顯示" : "隱藏"));
            }
        };
    }
}
