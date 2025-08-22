# 📚 TXT 檔案讀取器使用說明

## 🎯 系統概述

這個系統允許你直接編輯 txt 檔案來管理單字資料，而不需要修改 JavaScript 程式碼。當你編輯 txt 檔案後，應用程式會自動讀取最新的內容。

## 📁 檔案結構

### 核心檔案
- `txt_loader.js` - TXT 檔案讀取器核心
- `main.js` - 已修改為支援 txt 檔案讀取
- `index.html` - 已更新為引入 txt_loader.js

### TXT 單字檔案
**英語分類：**
- `english_news.txt` - 英語新聞用語
- `english_american_comics.txt` - 英語美國漫畫用語
- `english_entertainment.txt` - 英語演藝新聞用語
- `english_hollywood.txt` - 英語好萊塢電影台詞

**日語分類：**
- `japanese_anime.txt` - 日語動漫用語
- `japanese_entertainment.txt` - 日語演藝新聞用語
- `japanese_movie.txt` - 日語電影用語
- `japanese_news.txt` - 日語新聞用語
- `japanese_tv_media.txt` - 日語電視與媒體用語
- `japanese_music_concert.txt` - 日語音樂與演唱會用語
- `japanese_fashion_beauty.txt` - 日語時尚與美容用語

**音標檔案：**
- `korean_hangeul.txt` - 韓語四十音
- `japanese_hiragana.txt` - 日語平假名五十音
- `japanese_katakana.txt` - 日語片假名五十音

## 🔧 使用方法

### 1. 編輯單字
直接編輯任何 txt 檔案，例如 `english_news.txt`：

```txt
英語新聞用語單字資料
這個檔案包含常見的英語新聞單字，用於多語言學習應用程式

單字,音標,翻譯,例句,例句翻譯
government;/ˈɡʌvənmənt/;政府;The government announced new policies;政府宣布了新政策
economy;/ɪˈkɒnəmi/;經濟;The economy is growing steadily;經濟正在穩定增長
```

### 2. 儲存檔案
儲存 txt 檔案後，重新整理瀏覽器頁面，應用程式會自動讀取最新的單字資料。

### 3. 即時生效
編輯完成後，在應用程式中選擇對應的分類，就能看到更新後的單字內容。

## 📋 檔案格式

### 英語檔案格式
```
單字,音標,翻譯,例句,例句翻譯
word;/wɜːd/;單字;This is a word;這是一個單字
```

### 日語檔案格式
```
日語,羅馬拼音,翻譯,例句,例句翻譯
アニメ;anime;動畫;人気アニメ;人氣動畫
```

### 音標檔案格式
**韓語四十音：**
```
音標,羅馬拼音,發音,單字,翻譯
ㅏ;a;啊;아버지;父親
```

**日語平假名：**
```
平假名,片假名,羅馬拼音,發音,單字,翻譯
あ;ア;a;啊;あめ;雨
```

**日語片假名：**
```
片假名,平假名,羅馬拼音,發音,單字,翻譯
ア;あ;a;啊;アメ;雨
```

## 🚀 進階功能

### 重新載入特定分類
```javascript
// 重新載入英語新聞用語
await reloadVocabularyCategory('english_news.txt', 'english_news');
```

### 重新載入所有資料
```javascript
// 重新載入所有分類
await reloadAllVocabulary();
```

### 檢查載入狀態
```javascript
// 檢查特定分類是否已載入
if (isVocabularyLoaded('english_news')) {
    console.log('英語新聞用語已載入');
}

// 獲取特定分類的單字資料
const vocabulary = getVocabularyByCategory('english_news');
```

## 🧪 測試

使用 `test_txt_loader.html` 來測試系統是否正常工作：

1. 在瀏覽器中開啟 `test_txt_loader.html`
2. 檢查載入狀態
3. 測試各個分類的單字資料
4. 查看資料統計

## ⚠️ 注意事項

1. **檔案編碼**：確保所有 txt 檔案都使用 UTF-8 編碼
2. **格式一致性**：保持 CSV 格式的一致性，用逗號分隔各欄位
3. **檔案路徑**：txt 檔案必須與 HTML 檔案在同一目錄下
4. **瀏覽器支援**：需要支援 ES6+ 的現代瀏覽器

## 🔄 故障排除

### 問題：單字沒有顯示
**解決方案：**
1. 檢查瀏覽器控制台是否有錯誤訊息
2. 確認 txt 檔案格式是否正確
3. 重新整理頁面
4. 使用測試頁面檢查載入狀態

### 問題：載入超時
**解決方案：**
1. 檢查 txt 檔案是否存在
2. 確認檔案路徑是否正確
3. 檢查檔案內容格式
4. 重新啟動伺服器

### 問題：字元顯示異常
**解決方案：**
1. 確認 txt 檔案使用 UTF-8 編碼
2. 檢查檔案是否包含 BOM 標記
3. 使用純文字編輯器重新儲存檔案

## 📈 效能優化

- 系統會自動快取已載入的單字資料
- 只有重新載入時才會重新讀取檔案
- 支援非同步載入，不會阻塞頁面渲染

## 🎉 總結

現在你可以：
1. ✅ 直接編輯 txt 檔案來管理單字
2. ✅ 即時看到修改效果（重新整理後）
3. ✅ 保持原有的 JavaScript 功能作為備用
4. ✅ 輕鬆管理多個語言和分類的單字

享受更靈活的單字管理體驗！
