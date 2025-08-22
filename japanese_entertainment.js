// ============================================================================
// 日語演藝新聞用語
// ============================================================================
// 作者：AI Assistant
// 功能：提供演藝新聞相關的日語單字
// 內容：50個演藝新聞用語單字
// 編碼：UTF8
// ============================================================================

const japaneseEntertainmentVocabulary = [
    // 基本演藝用語
    { japanese: "芸能界", roman: "geinoukai", meaning: "演藝界", example: "芸能界の話題", exampleTrans: "演藝界的話題" },
    { japanese: "芸能人", roman: "geinoujin", meaning: "藝人", example: "人気芸能人", exampleTrans: "人氣藝人" },
    { japanese: "タレント", roman: "tarento", meaning: "藝人、明星", example: "人気タレント", exampleTrans: "人氣藝人" },
    { japanese: "アイドル", roman: "aidoru", meaning: "偶像", example: "アイドルグループ", exampleTrans: "偶像團體" },
    { japanese: "俳優", roman: "haiyuu", meaning: "演員", example: "人気俳優", exampleTrans: "人氣演員" },
    
    // 演藝活動
    { japanese: "イベント", roman: "ibento", meaning: "活動", example: "芸能イベント", exampleTrans: "演藝活動" },
    { japanese: "記者会見", roman: "kishakaiken", meaning: "記者會", example: "芸能人記者会見", exampleTrans: "藝人記者會" },
    { japanese: "インタビュー", roman: "intabyuu", meaning: "採訪", example: "テレビインタビュー", exampleTrans: "電視採訪" },
    { japanese: "サイン会", roman: "sainkai", meaning: "簽名會", example: "サイン会開催", exampleTrans: "舉辦簽名會" },
    { japanese: "握手会", roman: "akushukai", meaning: "握手會", example: "握手会参加", exampleTrans: "參加握手會" },
    
    // 演藝新聞類型
    { japanese: "スキャンダル", roman: "sukyandaru", meaning: "醜聞", example: "芸能界スキャンダル", exampleTrans: "演藝界醜聞" },
    { japanese: "不倫", roman: "furin", meaning: "外遇", example: "不倫報道", exampleTrans: "外遇報導" },
    { japanese: "浮気", roman: "uwaki", meaning: "出軌", example: "浮気疑惑", exampleTrans: "出軌疑慮" },
    { japanese: "離婚", roman: "rikon", meaning: "離婚", example: "芸能人離婚", exampleTrans: "藝人離婚" },
    { japanese: "結婚", roman: "kekkon", meaning: "結婚", example: "芸能人結婚", exampleTrans: "藝人結婚" },
    
    // 演藝事務所
    { japanese: "事務所", roman: "jimusho", meaning: "事務所", example: "芸能事務所", exampleTrans: "演藝事務所" },
    { japanese: "マネージャー", roman: "manejaa", meaning: "經紀人", example: "人気マネージャー", exampleTrans: "人氣經紀人" },
    { japanese: "契約", roman: "keiyaku", meaning: "合約", example: "芸能契約", exampleTrans: "演藝合約" },
    { japanese: "移籍", roman: "iseki", meaning: "轉籍", example: "事務所移籍", exampleTrans: "事務所轉籍" },
    { japanese: "独立", roman: "dokuritsu", meaning: "獨立", example: "芸能人独立", exampleTrans: "藝人獨立" },
    
    // 演藝作品
    { japanese: "ドラマ", roman: "dorama", meaning: "連續劇", example: "人気ドラマ", exampleTrans: "人氣連續劇" },
    { japanese: "映画", roman: "eiga", meaning: "電影", example: "映画主演", exampleTrans: "電影主演" },
    { japanese: "CM", roman: "shii emu", meaning: "廣告", example: "テレビCM", exampleTrans: "電視廣告" },
    { japanese: "番組", roman: "bangumi", meaning: "節目", example: "バラエティ番組", exampleTrans: "綜藝節目" },
    { japanese: "舞台", roman: "butai", meaning: "舞台", example: "舞台公演", exampleTrans: "舞台演出" },
    
    // 演藝評價
    { japanese: "人気", roman: "ninki", meaning: "人氣", example: "人気上昇", exampleTrans: "人氣上升" },
    { japanese: "話題", roman: "wadai", meaning: "話題", example: "話題の芸能人", exampleTrans: "話題藝人" },
    { japanese: "ブレイク", roman: "bureiku", meaning: "爆紅", example: "芸能人ブレイク", exampleTrans: "藝人爆紅" },
    { japanese: "売り出し", roman: "uridashi", meaning: "捧紅", example: "新人売り出し", exampleTrans: "新人捧紅" },
    { japanese: "引退", roman: "intai", meaning: "引退", example: "芸能界引退", exampleTrans: "演藝界引退" },
    
    // 演藝粉絲
    { japanese: "ファン", roman: "fan", meaning: "粉絲", example: "熱狂的ファン", exampleTrans: "狂熱粉絲" },
    { japanese: "応援", roman: "ouen", meaning: "支持", example: "ファン応援", exampleTrans: "粉絲支持" },
    { japanese: "追っかけ", roman: "okkake", meaning: "追星族", example: "人気追っかけ", exampleTrans: "人氣追星族" },
    { japanese: "握手券", roman: "akushuken", meaning: "握手券", example: "握手券入手", exampleTrans: "獲得握手券" },
    { japanese: "グッズ", roman: "guzzu", meaning: "周邊商品", example: "人気グッズ", exampleTrans: "人氣周邊商品" },
    
    // 新增單字
    { japanese: "デビュー", roman: "debyuu", meaning: "出道", example: "芸能界デビュー", exampleTrans: "演藝界出道" },
    { japanese: "再デビュー", roman: "saidebyuu", meaning: "重新出道", example: "再デビュー成功", exampleTrans: "重新出道成功" },
    { japanese: "復帰", roman: "fukki", meaning: "復出", example: "芸能界復帰", exampleTrans: "演藝界復出" },
    { japanese: "休業", roman: "kyuugyou", meaning: "暫停活動", example: "芸能活動休業", exampleTrans: "暫停演藝活動" },
    { japanese: "活動再開", roman: "katsudou saikai", meaning: "重新開始活動", example: "芸能活動再開", exampleTrans: "重新開始演藝活動" },
    { japanese: "共演", roman: "kyouen", meaning: "共同演出", example: "人気俳優共演", exampleTrans: "人氣演員共同演出" },
    { japanese: "W主演", roman: "daburu shuen", meaning: "雙主演", example: "W主演ドラマ", exampleTrans: "雙主演連續劇" },
    { japanese: "特別出演", roman: "tokubetsu shutsuen", meaning: "特別演出", example: "特別出演決定", exampleTrans: "決定特別演出" },
    { japanese: "カメオ出演", roman: "kameo shutsuen", meaning: "客串演出", example: "カメオ出演", exampleTrans: "客串演出" },
    { japanese: "友情出演", roman: "yuujou shutsuen", meaning: "友情演出", example: "友情出演", exampleTrans: "友情演出" },
    { japanese: "吹き替え", roman: "fukikae", meaning: "配音", example: "映画吹き替え", exampleTrans: "電影配音" },
    { japanese: "ナレーション", roman: "narashon", meaning: "旁白", example: "番組ナレーション", exampleTrans: "節目旁白" },
    { japanese: "司会", roman: "shikai", meaning: "主持", example: "番組司会", exampleTrans: "節目主持" },
    { japanese: "ゲスト", roman: "gesuto", meaning: "來賓", example: "番組ゲスト", exampleTrans: "節目來賓" },
    { japanese: "レギュラー", roman: "regyuraa", meaning: "固定班底", example: "番組レギュラー", exampleTrans: "節目固定班底" },
    { japanese: "スペシャル", roman: "supesharu", meaning: "特別節目", example: "スペシャル番組", exampleTrans: "特別節目" },
    { japanese: "生放送", roman: "namahousou", meaning: "現場直播", example: "生放送番組", exampleTrans: "現場直播節目" },
    { japanese: "収録", roman: "shuuroku", meaning: "錄製", example: "番組収録", exampleTrans: "節目錄製" },
    { japanese: "編集", roman: "henshuu", meaning: "剪輯", example: "番組編集", exampleTrans: "節目剪輯" },
    { japanese: "視聴率", roman: "shichouritsu", meaning: "收視率", example: "高視聴率", exampleTrans: "高收視率" }
];

console.log("日語演藝新聞用語已載入: " + japaneseEntertainmentVocabulary.length + " 個");
