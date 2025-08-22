// ============================================================================
// 分類管理器 - 管理學習分類和單字
// ============================================================================
// 作者：AI Assistant
// 功能：新增、編輯、刪除分類，管理分類中的單字
// 編碼：UTF8
// ============================================================================

// 全域變數
let categories = [];
let currentEditingCategory = null;

// 將 categories 設為全域可用
window.categories = categories;

// 已知可掃描的TXT清單（僅包含單字分類，不含四十音/五十音）
const KNOWN_VOCAB_TXT_FILES = [
    // Korean
    'korean_baseball.txt',
    'korean_cheerleading.txt',
    'korean_movie_quotes.txt',
    'Coffee_Prince.txt',
    'korean_vocabulary.txt',
    // English
    'english_news.txt',
    'english_american_comics.txt',
    'english_hollywood.txt',
    'english_entertainment.txt',
    // Japanese
    'japanese_anime.txt',
    'japanese_entertainment.txt',
    'japanese_movie.txt',
    'japanese_news.txt',
    'japanese_tv_media.txt',
    'japanese_music_concert.txt',
    'japanese_fashion_beauty.txt'
];

// 友善顯示名稱對照
const FILENAME_TO_DISPLAY_NAME = {
    korean_baseball: '韓語棒球用語',
    korean_cheerleading: '韓語啦啦隊用語',
    korean_movie_quotes: '韓語電影台詞用語',
    Coffee_Prince: '咖啡王子一號店',
    korean_vocabulary: '韓語單字',
    english_news: '英語新聞用語',
    english_american_comics: '英語美國漫畫用語',
    english_hollywood: '英語好萊塢電影台詞',
    english_entertainment: '英語演藝新聞用語',
    japanese_anime: '日語動漫用語',
    japanese_entertainment: '日語演藝新聞用語',
    japanese_movie: '日語電影用語',
    japanese_news: '日語新聞用語',
    japanese_tv_media: '日語電視與媒體',
    japanese_music_concert: '日語音樂與演唱會',
    japanese_fashion_beauty: '日語時尚與美容'
};

// 初始化分類管理器
async function initializeCategoryManager() {
    console.log("初始化分類管理器...");
    
    // 載入現有分類
    loadExistingCategories();
    // 掃描並載入現有TXT檔案成為分類（不覆蓋已存在的同名分類）
    await scanAndLoadExistingTxtCategories();
    
    // 綁定事件
    bindEvents();
    
    // 顯示分類列表
    displayCategories();
    
    // 初始化所有語言的分類按鈕
    updateAllCategoryButtons();
}

// 載入現有分類
function loadExistingCategories() {
    // 從localStorage載入分類，如果沒有則使用預設分類
    const savedCategories = localStorage.getItem('learning_categories');
    if (savedCategories) {
        categories = JSON.parse(savedCategories);
    } else {
        // 預設分類
        categories = [
            {
                id: 'korean_baseball',
                name: '韓語棒球用語',
                filename: 'korean_baseball',
                language: 'korean',
                description: '包含棒球相關的韓語單字和例句',
                words: []
            },
            {
                id: 'korean_cheerleading',
                name: '韓語啦啦隊用語',
                filename: 'korean_cheerleading',
                language: 'korean',
                description: '包含啦啦隊相關的韓語單字和例句',
                words: []
            },
            {
                id: 'english_news',
                name: '英語新聞用語',
                filename: 'english_news',
                language: 'english',
                description: '包含新聞相關的英語單字和例句',
                words: []
            },
            {
                id: 'japanese_anime',
                name: '日語動漫用語',
                filename: 'japanese_anime',
                language: 'japanese',
                description: '包含動漫相關的日語單字和例句',
                words: []
            }
        ];
        saveCategories();
    }
    
    // 更新全域變數
    window.categories = categories;
}

// 綁定事件
function bindEvents() {
    // 新增分類表單提交
    const newCategoryForm = document.getElementById('new-category-form');
    if (newCategoryForm) {
        newCategoryForm.addEventListener('submit', handleNewCategory);
    }
    
    // 新增單字按鈕
    const addWordBtn = document.getElementById('add-word-btn');
    if (addWordBtn) {
        addWordBtn.addEventListener('click', addNewWord);
    }
    
    // 儲存分類按鈕
    const saveCategoryBtn = document.getElementById('save-category-btn');
    if (saveCategoryBtn) {
        saveCategoryBtn.addEventListener('click', saveCategory);
    }
    
    // 取消編輯按鈕
    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', cancelEdit);
    }
    
    // 匯入TXT按鈕
    const importTxtBtn = document.getElementById('import-txt-btn');
    if (importTxtBtn) {
        importTxtBtn.addEventListener('click', () => {
            if (currentEditingCategory) {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.txt';
                input.onchange = (e) => {
                    if (e.target.files[0]) {
                        importTxtToCategory(currentEditingCategory.id, e.target.files[0]);
                    }
                };
                input.click();
            }
        });
    }
    
    // 匯出TXT按鈕
    const exportTxtBtn = document.getElementById('export-txt-btn');
    if (exportTxtBtn) {
        exportTxtBtn.addEventListener('click', () => {
            if (currentEditingCategory) {
                exportCategoryAsTxt(currentEditingCategory.id);
            }
        });
    }
}

// 嘗試以HEAD確認檔案是否存在
async function headExists(path) {
    try {
        const res = await fetch(path, { method: 'HEAD' });
        return res.ok;
    } catch (e) {
        return false;
    }
}

// 掃描並載入現有txt檔案
async function scanAndLoadExistingTxtCategories() {
    const discovered = [];
    for (const filename of KNOWN_VOCAB_TXT_FILES) {
        // 檢查檔案是否可取用
        // 直接嘗試GET，HEAD在部分伺服器上可能被阻擋
        try {
            const res = await fetch(filename);
            if (!res.ok) continue;
            const text = await res.text();
            const base = filename.replace(/\.txt$/i, '');
            const lowerBase = base.toLowerCase();
            const prefix = lowerBase.split('_')[0];
            const language = ['korean', 'english', 'japanese'].includes(prefix)
                            ? prefix
                            : (lowerBase === 'korean_vocabulary' ? 'korean' : 'japanese');
            const displayName = FILENAME_TO_DISPLAY_NAME[base] || `${languageEmoji(language)} ${base}`;
            const words = parseGenericVocabularyText(text);

            // 若已存在相同filename的分類則跳過（以使用者自訂/既有資料為主）
            if (categories.some(c => c.filename === base)) {
                continue;
            }

            discovered.push({
                id: base,
                name: displayName,
                filename: base,
                language,
                description: `自動載入自 ${filename}`,
                words
            });
        } catch (e) {
            // ignore single file errors
        }
    }

    if (discovered.length > 0) {
        categories = categories.concat(discovered);
        saveCategories();
        console.log(`已從現有TXT檔載入 ${discovered.length} 個分類`);
    }
    
    // 更新全域變數
    window.categories = categories;
}

// 語言對應emoji
function languageEmoji(language) {
    return language === 'korean' ? '🇰🇷' : language === 'english' ? '🇺🇸' : '🇯🇵';
}

// 解析一般分號分隔的單字TXT
// 支援兩種格式：
// 1) 4欄：單字;音標;例句;例句翻譯
// 2) 5欄：單字;音標;單字意思;例句;例句翻譯（推薦格式）
function parseGenericVocabularyText(text) {
    const lines = text.split(/\r?\n/);
    const words = [];
    for (let raw of lines) {
        if (!raw) continue;
        const line = raw.trim();
        if (!line || line.startsWith('#')) continue;
        const parts = line.split(';').map(s => s.trim());
        if (parts.length >= 5) {
            // 5欄格式：單字;音標;單字意思;例句;例句翻譯
            words.push({
                word: parts[0] || '',
                phonetic: parts[1] || '',
                meaning: parts[2] || '',
                example: parts[3] || '',
                translation: parts[4] || ''
            });
        } else if (parts.length >= 4) {
            // 4欄格式：單字;音標;例句;例句翻譯（相容舊格式）
            words.push({
                word: parts[0] || '',
                phonetic: parts[1] || '',
                meaning: '',
                example: parts[2] || '',
                translation: parts[3] || ''
            });
        }
    }
    return words;
}

// 產生語言前綴的檔名（避免重複前綴，僅保留小寫英數與底線/連字號）
function buildPrefixedFilename(rawFilename, language) {
    if (!rawFilename || !language) return '';
    const clean = String(rawFilename)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_-]/g, '');
    const lang = String(language).trim().toLowerCase();
    // 若已經有正確前綴，直接回傳
    if (clean.startsWith(`${lang}_`)) return clean;
    // 若出現其他語言前綴，先移除（korean/english/japanese）
    const withoutAnyLangPrefix = clean.replace(/^(korean|english|japanese)_/, '');
    return `${lang}_${withoutAnyLangPrefix}`;
}

// 處理新增分類
async function handleNewCategory(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const categoryName = formData.get('category-name');
    const inputFilename = formData.get('category-filename');
    const categoryLanguage = formData.get('category-language');
    const categoryDescription = formData.get('category-description');
    
    // 驗證輸入
    if (!categoryName || !inputFilename || !categoryLanguage) {
        alert('請填寫所有必填欄位！');
        return;
    }
    
    // 依語言自動加上前綴，並清理檔名
    const categoryFilename = buildPrefixedFilename(inputFilename, categoryLanguage);
    if (!categoryFilename) {
        alert('檔名格式不正確，請重新輸入！');
        return;
    }
    
    // 檢查檔案名稱是否重複
    if (categories.some(cat => cat.filename === categoryFilename)) {
        alert('檔案名稱已存在，請使用不同的名稱！');
        return;
    }
    
    // 創建新分類
    const newCategory = {
        id: categoryFilename,
        name: categoryName,
        filename: categoryFilename,
        language: categoryLanguage,
        description: categoryDescription,
        words: []
    };
    
    try {
        // 新增到分類列表
        categories.push(newCategory);
        
        // 儲存到localStorage
        saveCategories();
        
        // 嘗試儲存到伺服器端
        try {
            const response = await fetch('/api/save-category', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newCategory)
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ 新分類已儲存到伺服器:', result.message);
                alert(`分類「${categoryName}」新增成功！\n\n${result.message}`);
            } else {
                console.warn('⚠️ 伺服器儲存失敗:', result.error);
                alert(`分類「${categoryName}」已新增到瀏覽器，但伺服器儲存失敗：${result.error}`);
            }
        } catch (serverError) {
            console.warn('⚠️ 無法連接到伺服器，僅新增到瀏覽器:', serverError);
            alert(`分類「${categoryName}」已新增到瀏覽器，但無法連接到伺服器。\n\n請確保伺服器正在運行。`);
        }
        
        // 重新顯示分類列表
        displayCategories();
        
        // 動態更新 HTML 中的分類按鈕
        updateCategoryButtonsInHTML(newCategory);
        
        // 清空表單
        event.target.reset();
        
    } catch (error) {
        console.error('新增分類時發生錯誤:', error);
        alert('新增分類時發生錯誤：' + error.message);
    }
}

// 取得對應txt檔的最後修改時間（毫秒）
async function getTxtLastModified(filenameBase) {
    const txtPath = `${filenameBase}.txt`;
    try {
        const res = await fetch(txtPath, { method: 'HEAD' });
        if (!res.ok) return 0;
        const lastModified = res.headers.get('last-modified') || res.headers.get('Last-Modified');
        if (!lastModified) return 0;
        const ts = Date.parse(lastModified);
        return isNaN(ts) ? 0 : ts;
    } catch (e) {
        return 0;
    }
}

// 顯示分類列表（依 txt 檔案修改時間由新到舊排序）
async function displayCategories() {
    const categoriesList = document.getElementById('categories-list');
    if (!categoriesList) return;
    
    categoriesList.innerHTML = '';
    
    // 取得每個分類對應txt的修改時間
    const items = await Promise.all(categories.map(async (cat) => ({
        cat,
        mtime: await getTxtLastModified(cat.filename)
    })));
    
    // 依修改時間排序（沒有txt或無法取得者排在後面）
    items.sort((a, b) => (b.mtime || 0) - (a.mtime || 0));
    
    items.forEach(({ cat, mtime }) => {
        const categoryItem = createCategoryItem(cat, mtime);
        categoriesList.appendChild(categoryItem);
    });
}

// 將時間戳格式化為 yyyy-MM-dd HH:mm（本地時間）
function formatTimestamp(timestamp) {
    if (!timestamp) return '未知';
    try {
        const d = new Date(timestamp);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mi = String(d.getMinutes()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
    } catch (e) {
        return '未知';
    }
}

// 取得密碼
function getTodayPassword() {
	const d = new Date();
	const yyyy = d.getFullYear();
	const mm = String(d.getMonth() + 1).padStart(2, '0');
	const dd = String(d.getDate()).padStart(2, '0');
	return `${yyyy}${mm}${dd}`;
}

// 創建分類項目
function createCategoryItem(category, mtime) {
    const div = document.createElement('div');
    div.className = 'category-item';
    
    const languageEmoji = {
        'korean': '🇰🇷',
        'english': '🇺🇸',
        'japanese': '🇯🇵'
    };
    
    div.innerHTML = `
        <div class="category-info">
            <div class="category-name">${languageEmoji[category.language]} ${category.name}</div>
            <div class="category-details">
                檔案：${category.filename}.txt | 
                語言：${category.language} | 
                單字數量：${category.words.length} | 
                最後更新：${formatTimestamp(mtime)} | 
                ${category.description}
            </div>
        </div>
        <div class="category-actions">
            <button class="btn-edit" onclick="editCategory('${category.id}')">✏️ 編輯</button>
            <button class="btn-secondary" onclick="exportCategoryAsTxt('${category.id}')">💾 匯出</button>
            <button class="btn-delete" onclick="deleteCategory('${category.id}')">🗑️ 刪除</button>
        </div>
    `;
    
    return div;
}

// 編輯分類
function editCategory(categoryId) {
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return;
    
    currentEditingCategory = category;
    
    // 顯示編輯器
    const editor = document.getElementById('category-editor');
    const editingName = document.getElementById('editing-category-name');
    
    if (editor && editingName) {
        editingName.textContent = category.name;
        editor.style.display = 'block';
        
        // 顯示單字列表
        displayWordsList(category.words);
    }
    
    // 滾動到編輯器
    editor.scrollIntoView({ behavior: 'smooth' });
}

// 顯示單字列表
function displayWordsList(words) {
    const wordsList = document.getElementById('words-list');
    if (!wordsList) return;
    
    wordsList.innerHTML = '';
    
    words.forEach((word, index) => {
        const wordItem = createWordItem(word, index);
        wordsList.appendChild(wordItem);
    });
}

// 創建單字項目
function createWordItem(word, index) {
    const div = document.createElement('div');
    div.className = 'word-item';
    
    div.innerHTML = `
        <div class="word-fields">
            <div class="word-field">
                <label>單字：</label>
                <input type="text" value="${word.word || ''}" onchange="updateWord(${index}, 'word', this.value)">
            </div>
            <div class="word-field">
                <label>音標：</label>
                <input type="text" value="${word.phonetic || ''}" onchange="updateWord(${index}, 'phonetic', this.value)">
            </div>
            <div class="word-field">
                <label>單字意思：</label>
                <input type="text" value="${word.meaning || ''}" onchange="updateWord(${index}, 'meaning', this.value)">
            </div>
            <div class="word-field">
                <label>例句：</label>
                <textarea onchange="updateWord(${index}, 'example', this.value)">${word.example || ''}</textarea>
            </div>
            <div class="word-field">
                <label>例句翻譯：</label>
                <textarea onchange="updateWord(${index}, 'translation', this.value)">${word.translation || ''}</textarea>
            </div>
        </div>
        <div class="word-actions">
            <button class="btn-remove-word" onclick="removeWord(${index})">🗑️ 刪除單字</button>
        </div>
    `;
    
    return div;
}

// 新增單字
function addNewWord() {
    if (!currentEditingCategory) return;
    
    const newWord = {
        word: '',
        phonetic: '',
        meaning: '',
        example: '',
        translation: ''
    };
    
    // 新增到當前編輯的分類
    currentEditingCategory.words.push(newWord);
    
    // 同步新增到 categories 陣列
    const categoryIndex = categories.findIndex(cat => cat.id === currentEditingCategory.id);
    if (categoryIndex !== -1) {
        categories[categoryIndex].words.push(newWord);
    }
    
    // 重新顯示單字列表
    displayWordsList(currentEditingCategory.words);
}

// 更新單字
function updateWord(index, field, value) {
    if (!currentEditingCategory || !currentEditingCategory.words[index]) return;
    
    // 更新當前編輯的分類
    currentEditingCategory.words[index][field] = value;
    
    // 同步更新到 categories 陣列
    const categoryIndex = categories.findIndex(cat => cat.id === currentEditingCategory.id);
    if (categoryIndex !== -1) {
        categories[categoryIndex].words[index][field] = value;
    }
}

// 刪除單字
function removeWord(index) {
    if (!currentEditingCategory) return;
    
    if (confirm('確定要刪除這個單字嗎？')) {
        // 從當前編輯的分類中刪除
        currentEditingCategory.words.splice(index, 1);
        
        // 同步從 categories 陣列中刪除
        const categoryIndex = categories.findIndex(cat => cat.id === currentEditingCategory.id);
        if (categoryIndex !== -1) {
            categories[categoryIndex].words.splice(index, 1);
        }
        
        displayWordsList(currentEditingCategory.words);
    }
}

// 儲存分類
async function saveCategory() {
    if (!currentEditingCategory) return;
    
    try {
        // 顯示儲存中狀態
        const saveBtn = document.getElementById('save-category-btn');
        const originalText = saveBtn.textContent;
        saveBtn.textContent = '💾 儲存中...';
        saveBtn.disabled = true;
        
        // 更新分類資料
        const index = categories.findIndex(cat => cat.id === currentEditingCategory.id);
        if (index !== -1) {
            categories[index] = { ...currentEditingCategory };
        }
        
        // 儲存到localStorage
        saveCategories();
        
        // 嘗試儲存到伺服器端
        try {
            const response = await fetch('/api/save-category', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(currentEditingCategory)
            });
            
            const result = await response.json();
            
            if (result.success) {
                console.log('✅ 分類已儲存到伺服器:', result.message);
                alert(`分類儲存成功！\n\n${result.message}`);
            } else {
                console.warn('⚠️ 伺服器儲存失敗:', result.error);
                alert(`分類已儲存到瀏覽器，但伺服器儲存失敗：${result.error}`);
            }
        } catch (serverError) {
            console.warn('⚠️ 無法連接到伺服器，僅儲存到瀏覽器:', serverError);
            alert('分類已儲存到瀏覽器，但無法連接到伺服器。\n\n請確保伺服器正在運行。');
        }
        
        // 重新顯示分類列表
        displayCategories();
        
        // 隱藏編輯器
        const editor = document.getElementById('category-editor');
        if (editor) {
            editor.style.display = 'none';
        }
        
        currentEditingCategory = null;
        
    } catch (error) {
        console.error('儲存分類時發生錯誤:', error);
        alert('儲存分類時發生錯誤：' + error.message);
    } finally {
        // 恢復按鈕狀態
        const saveBtn = document.getElementById('save-category-btn');
        if (saveBtn) {
            saveBtn.textContent = originalText;
            saveBtn.disabled = false;
        }
    }
}

// 取消編輯
function cancelEdit() {
    currentEditingCategory = null;
    
    const editor = document.getElementById('category-editor');
    if (editor) {
        editor.style.display = 'none';
    }
}

// 刪除分類
async function deleteCategory(categoryId) {
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return;
    
    if (confirm(`確定要刪除分類「${category.name}」嗎？這個操作無法復原！`)) {
        // 密碼驗證：
        const input = prompt('請輸入密碼：');
        if (input === null) {
            // 使用者取消
            return;
        }
        const todayPwd = getTodayPassword();
        if (String(input).trim() !== todayPwd) {
            alert('密碼錯誤，已取消刪除。');
            return;
        }
        try {
            // 嘗試從伺服器刪除檔案
            try {
                const response = await fetch(`/api/delete-category/${category.filename}`, {
                    method: 'DELETE'
                });
                
                const result = await response.json();
                if (result.success) {
                    console.log('✅ 伺服器端檔案已刪除:', result.message);
                } else {
                    console.warn('⚠️ 伺服器端檔案刪除失敗:', result.error);
                }
            } catch (serverError) {
                console.warn('⚠️ 無法連接到伺服器，僅刪除瀏覽器資料:', serverError);
            }
            
            // 從localStorage刪除
            categories = categories.filter(cat => cat.id !== categoryId);
            saveCategories();
            displayCategories();
            
            // 更新對應語言的分類按鈕
            if (category.language === 'korean') {
                updateKoreanCategoryButtons();
            } else if (category.language === 'english') {
                updateEnglishCategoryButtons();
            } else if (category.language === 'japanese') {
                updateJapaneseCategoryButtons();
            }
            
            // 如果正在編輯這個分類，關閉編輯器
            if (currentEditingCategory && currentEditingCategory.id === categoryId) {
                cancelEdit();
            }
            
            alert('分類刪除成功！');
            
        } catch (error) {
            console.error('刪除分類時發生錯誤:', error);
            alert('刪除分類時發生錯誤：' + error.message);
        }
    }
}

// 儲存分類到localStorage
function saveCategories() {
    localStorage.setItem('learning_categories', JSON.stringify(categories));
    // 更新全域變數
    window.categories = categories;
}

// 匯出分類為TXT檔案
function exportCategoryAsTxt(categoryId) {
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return;
    
    // 如果正在編輯這個分類，使用最新的編輯資料
    let exportCategory = category;
    if (currentEditingCategory && currentEditingCategory.id === categoryId) {
        exportCategory = currentEditingCategory;
    }
    
    // 生成TXT內容
    let txtContent = `# ${exportCategory.name}\n`;
    txtContent += `# 語言：${exportCategory.language}\n`;
    txtContent += `# 描述：${exportCategory.description}\n`;
    txtContent += `# 格式：單字;音標;單字意思;例句;例句翻譯\n\n`;
    
    exportCategory.words.forEach(word => {
        if (word.word.trim()) {
            txtContent += `${word.word};${word.phonetic || ''};${word.meaning || ''};${word.example || ''};${word.translation || ''}\n`;
        }
    });
    
    // 創建下載連結
    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportCategory.filename}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 匯入TXT檔案到分類
function importTxtToCategory(categoryId, file) {
    const category = categories.find(cat => cat.id === categoryId);
    if (!category) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const content = e.target.result;
        const lines = content.split('\n');
        
        category.words = [];
        let formatDetected = null;
        let hasMeaningColumn = false;
        
        // 先分析檔案格式
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line && !line.startsWith('#')) {
                const parts = line.split(';');
                if (parts.length >= 5) {
                    formatDetected = '5欄';
                    hasMeaningColumn = true;
                } else if (parts.length >= 4) {
                    formatDetected = '4欄';
                    hasMeaningColumn = false;
                }
                break; // 只需要檢查第一行非註解行
            }
        }
        
        // 解析所有行
        lines.forEach(line => {
            line = line.trim();
            if (line && !line.startsWith('#')) {
                const parts = line.split(';');
                if (parts.length >= 5) {
                    // 5欄格式：單字;音標;單字意思;例句;例句翻譯
                    category.words.push({
                        word: parts[0].trim(),
                        phonetic: parts[1].trim(),
                        meaning: parts[2].trim(),
                        example: parts[3].trim(),
                        translation: parts[4].trim()
                    });
                } else if (parts.length >= 4) {
                    // 4欄格式：單字;音標;例句;例句翻譯
                    // 嘗試從例句翻譯中提取單字意思
                    let meaning = '';
                    if (parts[3] && parts[3].trim()) {
                        const translation = parts[3].trim();
                        // 嘗試從中文翻譯中提取單字意思
                        // 例如：從「這間咖啡廳的氣氛很好」中提取「咖啡廳」
                        const word = parts[0].trim();
                        if (word && translation.includes('咖啡')) {
                            if (word.includes('카페')) meaning = '咖啡廳';
                            else if (word.includes('커피')) meaning = '咖啡';
                            else if (word.includes('아메리카노')) meaning = '美式咖啡';
                            else if (word.includes('라떼')) meaning = '拿鐵';
                            else if (word.includes('에스프레소')) meaning = '濃縮咖啡';
                            else if (word.includes('바리스타')) meaning = '咖啡師';
                            else if (word.includes('메뉴')) meaning = '菜單';
                            else if (word.includes('주문')) meaning = '點餐';
                            else if (word.includes('직원')) meaning = '店員';
                            else if (word.includes('손님')) meaning = '客人';
                            else meaning = '請手動填寫';
                        } else {
                            meaning = '請手動填寫';
                        }
                    }
                    
                    category.words.push({
                        word: parts[0].trim(),
                        phonetic: parts[1].trim(),
                        meaning: meaning,
                        example: parts[2].trim(),
                        translation: parts[3].trim()
                    });
                }
            }
        });
        
        // 儲存並重新顯示
        saveCategories();
        displayCategories();
        
        if (currentEditingCategory && currentEditingCategory.id === categoryId) {
            displayWordsList(category.words);
        }
        
        // 顯示詳細的匯入結果
        let message = `成功匯入 ${category.words.length} 個單字！\n`;
        message += `檢測到格式：${formatDetected}\n`;
        
        if (!hasMeaningColumn) {
            message += `\n⚠️ 注意：檢測到 4 欄格式，已嘗試自動生成單字意思。\n`;
            message += `請檢查並手動修正不正確的單字意思。\n`;
            message += `建議：將檔案轉換為 5 欄格式以獲得最佳效果。`;
        }
        
        alert(message);
        
        // 在控制台輸出詳細資訊
        console.log(`匯入完成：${category.words.length} 個單字`);
        console.log(`檔案格式：${formatDetected}`);
        console.log(`單字意思欄位：${hasMeaningColumn ? '已包含' : '已自動生成'}`);
    };
    
    reader.readAsText(file, 'UTF-8');
}

// 動態更新 HTML 中的分類按鈕
function updateCategoryButtonsInHTML(newCategory) {
    // 根據語言類型更新對應的分類按鈕區域
    if (newCategory.language === 'korean') {
        updateKoreanCategoryButtons();
    } else if (newCategory.language === 'english') {
        updateEnglishCategoryButtons();
    } else if (newCategory.language === 'japanese') {
        updateJapaneseCategoryButtons();
    }
}

// 更新韓語分類按鈕
function updateKoreanCategoryButtons() {
    const categoryButtonsContainer = document.querySelector('#korean #vocabulary .vocabulary-categories .category-buttons');
    if (!categoryButtonsContainer) return;
    
    // 清空現有按鈕
    categoryButtonsContainer.innerHTML = '';
    
    // 重新生成所有韓語分類按鈕
    const koreanCategories = categories.filter(cat => cat.language === 'korean');
    koreanCategories.forEach((category, index) => {
        const button = document.createElement('button');
        button.className = 'korean-category-btn';
        button.setAttribute('data-category', category.filename);
        button.textContent = getCategoryEmoji(category.filename) + ' ' + category.name;
        
        // 第一個按鈕設為預設選中
        if (index === 0) {
            button.classList.add('active');
        }
        
        // 綁定點擊事件
        button.addEventListener('click', function() {
            // 更新按鈕狀態
            document.querySelectorAll('.korean-category-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 顯示對應分類的單字
            if (typeof displayKoreanVocabulary === 'function') {
                displayKoreanVocabulary(category.filename);
            }
        });
        
        categoryButtonsContainer.appendChild(button);
    });
}

// 更新英語分類按鈕
function updateEnglishCategoryButtons() {
    const categoryButtonsContainer = document.querySelector('#english #vocabulary-en .vocabulary-categories .category-buttons');
    if (!categoryButtonsContainer) return;
    
    // 清空現有按鈕
    categoryButtonsContainer.innerHTML = '';
    
    // 重新生成所有英語分類按鈕
    const englishCategories = categories.filter(cat => cat.language === 'english');
    englishCategories.forEach((category, index) => {
        const button = document.createElement('button');
        button.className = 'english-category-btn';
        button.setAttribute('data-category', category.filename);
        button.textContent = getCategoryEmoji(category.filename) + ' ' + category.name;
        
        // 第一個按鈕設為預設選中
        if (index === 0) {
            button.classList.add('active');
        }
        
        // 綁定點擊事件
        button.addEventListener('click', function() {
            // 更新按鈕狀態
            document.querySelectorAll('.english-category-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 顯示對應分類的單字
            if (typeof displayEnglishVocabulary === 'function') {
                displayEnglishVocabulary(category.filename);
            }
        });
        
        categoryButtonsContainer.appendChild(button);
    });
}

// 更新日語分類按鈕
function updateJapaneseCategoryButtons() {
    const categoryButtonsContainer = document.querySelector('#japanese #vocabulary-jp .vocabulary-categories .category-buttons');
    if (!categoryButtonsContainer) return;
    
    // 清空現有按鈕
    categoryButtonsContainer.innerHTML = '';
    
    // 重新生成所有日語分類按鈕
    const japaneseCategories = categories.filter(cat => cat.language === 'japanese');
    japaneseCategories.forEach((category, index) => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.setAttribute('data-category', category.filename);
        button.textContent = getCategoryEmoji(category.filename) + ' ' + category.name;
        
        // 第一個按鈕設為預設選中
        if (index === 0) {
            button.classList.add('active');
        }
        
        // 綁定點擊事件
        button.addEventListener('click', function() {
            // 更新按鈕狀態
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 顯示對應分類的單字
            if (typeof displayJapaneseVocabulary === 'function') {
                displayJapaneseVocabulary(category.filename);
            }
        });
        
        categoryButtonsContainer.appendChild(button);
    });
}

// 根據分類檔案名稱獲取對應的 emoji
function getCategoryEmoji(filename) {
    const emojiMap = {
        // 韓語分類
        'baseball': '⚾',
        'cheerleading': '🎉',
        'movie_quotes': '🎬',
        'Coffee_Prince': '☕',
        'coffee_prince': '☕',
        // 英語分類
        'news': '📰',
        'american-comics': '🦸‍♂️',
        'hollywood': '🎬',
        'entertainment': '🎭',
        // 日語分類
        'anime': '🎬',
        'movie': '🎭',
        'tv-media': '📺',
        'music-concert': '🎵',
        'fashion-beauty': '👗'
    };
    
    return emojiMap[filename] || '📚';
}

// 更新所有語言的分類按鈕
function updateAllCategoryButtons() {
    updateKoreanCategoryButtons();
    updateEnglishCategoryButtons();
    updateJapaneseCategoryButtons();
}

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    // 等待一下確保DOM完全載入
    setTimeout(initializeCategoryManager, 100);
});
