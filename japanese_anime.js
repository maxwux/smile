// ============================================================================
// 日語動漫用語
// ============================================================================
// 作者：AI Assistant
// 功能：提供動漫相關的日語單字
// 內容：145個動漫用語單字（包含100個哆啦A夢相關單字）
// 編碼：UTF8
// ============================================================================

const japaneseAnimeVocabulary = [
    // 基本動漫用語
    { japanese: "アニメ", roman: "anime", meaning: "動畫", example: "人気アニメ", exampleTrans: "人氣動畫" },
    { japanese: "漫画", roman: "manga", meaning: "漫畫", example: "週刊漫画", exampleTrans: "週刊漫畫" },
    { japanese: "キャラクター", roman: "kyarakutaa", meaning: "角色", example: "主人公キャラクター", exampleTrans: "主角角色" },
    { japanese: "声優", roman: "seiyuu", meaning: "聲優", example: "人気声優", exampleTrans: "人氣聲優" },
    { japanese: "主題歌", roman: "shudaika", meaning: "主題曲", example: "アニメ主題歌", exampleTrans: "動畫主題曲" },
    
    // 動漫類型
    { japanese: "アクション", roman: "akushon", meaning: "動作", example: "アクションアニメ", exampleTrans: "動作動畫" },
    { japanese: "ロマンス", roman: "romansu", meaning: "愛情", example: "ロマンス漫画", exampleTrans: "愛情漫畫" },
    { japanese: "ファンタジー", roman: "fantajii", meaning: "奇幻", example: "ファンタジー作品", exampleTrans: "奇幻作品" },
    { japanese: "SF", roman: "esu efu", meaning: "科幻", example: "SFアニメ", exampleTrans: "科幻動畫" },
    { japanese: "ホラー", roman: "horaa", meaning: "恐怖", example: "ホラー漫画", exampleTrans: "恐怖漫畫" },
    
    // 動漫製作
    { japanese: "監督", roman: "kantoku", meaning: "導演", example: "アニメ監督", exampleTrans: "動畫導演" },
    { japanese: "脚本", roman: "kyakuhon", meaning: "劇本", example: "アニメ脚本", exampleTrans: "動畫劇本" },
    { japanese: "作画", roman: "sakuga", meaning: "作畫", example: "作画監督", exampleTrans: "作畫監督" },
    { japanese: "音楽", roman: "ongaku", meaning: "音樂", example: "アニメ音楽", exampleTrans: "動畫音樂" },
    { japanese: "制作", roman: "seisaku", meaning: "製作", example: "アニメ制作", exampleTrans: "動畫製作" },
    
    // 動漫角色類型
    { japanese: "主人公", roman: "shujinkou", meaning: "主角", example: "主人公の成長", exampleTrans: "主角的成長" },
    { japanese: "ヒロイン", roman: "hiroin", meaning: "女主角", example: "ヒロイン役", exampleTrans: "女主角角色" },
    { japanese: "悪役", roman: "akuyaku", meaning: "反派", example: "悪役キャラクター", exampleTrans: "反派角色" },
    { japanese: "相棒", roman: "aibou", meaning: "搭檔", example: "相棒との絆", exampleTrans: "與搭檔的羈絆" },
    { japanese: "ライバル", roman: "raibaru", meaning: "對手", example: "ライバル関係", exampleTrans: "對手關係" },
    
    // 動漫情節
    { japanese: "ストーリー", roman: "sutoorii", meaning: "故事", example: "感動的なストーリー", exampleTrans: "感人的故事" },
    { japanese: "展開", roman: "tenkai", meaning: "發展", example: "物語の展開", exampleTrans: "故事的發展" },
    { japanese: "クライマックス", roman: "kuraimakkusu", meaning: "高潮", example: "物語のクライマックス", exampleTrans: "故事的高潮" },
    { japanese: "結末", roman: "ketsumatsu", meaning: "結局", example: "ハッピーエンドの結末", exampleTrans: "快樂結局" },
    { japanese: "伏線", roman: "fukusen", meaning: "伏筆", example: "巧みな伏線", exampleTrans: "巧妙的伏筆" },
    
    // 動漫粉絲用語
    { japanese: "ファン", roman: "fan", meaning: "粉絲", example: "アニメファン", exampleTrans: "動畫粉絲" },
    { japanese: "コスプレ", roman: "kosupure", meaning: "角色扮演", example: "コスプレイベント", exampleTrans: "角色扮演活動" },
    { japanese: "グッズ", roman: "guzzu", meaning: "周邊商品", example: "アニメグッズ", exampleTrans: "動畫周邊" },
    { japanese: "フィギュア", roman: "figyua", meaning: "模型", example: "キャラクターフィギュア", exampleTrans: "角色模型" },
    { japanese: "同人誌", roman: "doujinshi", meaning: "同人誌", example: "同人誌即売会", exampleTrans: "同人誌販售會" },
    
    // 新增單字
    { japanese: "エンディング", roman: "endingu", meaning: "片尾曲", example: "エンディングテーマ", exampleTrans: "片尾主題曲" },
    { japanese: "オープニング", roman: "opuningu", meaning: "片頭曲", example: "オープニングテーマ", exampleTrans: "片頭主題曲" },
    { japanese: "挿入歌", roman: "sounyuu ka", meaning: "插曲", example: "感動的な挿入歌", exampleTrans: "感人的插曲" },
    { japanese: "サウンドトラック", roman: "saundotorakku", meaning: "原聲帶", example: "アニメサウンドトラック", exampleTrans: "動畫原聲帶" },
    { japanese: "キャラソン", roman: "kyarason", meaning: "角色歌", example: "人気キャラソン", exampleTrans: "人氣角色歌" },
    { japanese: "アニメーション", roman: "animeeshon", meaning: "動畫製作", example: "アニメーション技術", exampleTrans: "動畫製作技術" },
    { japanese: "セル画", roman: "seru ga", meaning: "賽璐珞畫", example: "セル画アニメ", exampleTrans: "賽璐珞動畫" },
    { japanese: "デジタル", roman: "dejitaru", meaning: "數位", example: "デジタルアニメ", exampleTrans: "數位動畫" },
    { japanese: "レイアウト", roman: "reiauto", meaning: "分鏡", example: "レイアウト作業", exampleTrans: "分鏡作業" },
    { japanese: "原画", roman: "gen ga", meaning: "原畫", example: "原画担当", exampleTrans: "原畫擔當" },
    { japanese: "動画", roman: "dou ga", meaning: "動畫", example: "動画担当", exampleTrans: "動畫擔當" },
    { japanese: "仕上げ", roman: "shiage", meaning: "上色", example: "仕上げ作業", exampleTrans: "上色作業" },
    { japanese: "撮影", roman: "satsuei", meaning: "攝影", example: "撮影監督", exampleTrans: "攝影監督" },
    { japanese: "編集", roman: "henshuu", meaning: "剪輯", example: "編集作業", exampleTrans: "剪輯作業" },
    { japanese: "音響", roman: "onkyou", meaning: "音響", example: "音響監督", exampleTrans: "音響監督" },
    { japanese: "美術", roman: "bijutsu", meaning: "美術", example: "美術監督", exampleTrans: "美術監督" },
    { japanese: "色彩", roman: "shikisai", meaning: "色彩", example: "色彩設計", exampleTrans: "色彩設計" },
    { japanese: "設定", roman: "settei", meaning: "設定", example: "世界観設定", exampleTrans: "世界觀設定" },
    { japanese: "企画", roman: "kikaku", meaning: "企劃", example: "アニメ企画", exampleTrans: "動畫企劃" },
    { japanese: "配信", roman: "haishin", meaning: "播放", example: "ネット配信", exampleTrans: "網路播放" },

    // ============================================================================
    // ドラえもん（哆啦A夢）相關詞彙
    // ============================================================================
    
    // 主要角色
    { japanese: "ドラえもん", roman: "doraemon", meaning: "哆啦A夢", example: "ドラえもんのポケット", exampleTrans: "哆啦A夢的口袋" },
    { japanese: "野比のび太", roman: "nobi nobita", meaning: "野比大雄", example: "のび太の部屋", exampleTrans: "大雄的房間" },
    { japanese: "源静香", roman: "minamoto shizuka", meaning: "源靜香", example: "静香ちゃん", exampleTrans: "靜香" },
    { japanese: "骨川スネ夫", roman: "honekawa suneo", meaning: "骨川小夫", example: "スネ夫の自慢", exampleTrans: "小夫的炫耀" },
    { japanese: "剛田武", roman: "gouda takeshi", meaning: "剛田武", example: "ジャイアンの歌", exampleTrans: "胖虎的歌" },
    { japanese: "ジャイアン", roman: "jaian", meaning: "胖虎", example: "ジャイアンのコンサート", exampleTrans: "胖虎的演唱會" },
    { japanese: "ドラミ", roman: "dorami", meaning: "哆啦美", example: "ドラミの登場", exampleTrans: "哆啦美的登場" },
    { japanese: "野比玉子", roman: "nobi tamako", meaning: "野比玉子", example: "のび太の母", exampleTrans: "大雄的媽媽" },
    { japanese: "野比のび助", roman: "nobi nobisuke", meaning: "野比助", example: "のび太の父", exampleTrans: "大雄的爸爸" },
    { japanese: "野比のび子", roman: "nobi nobiko", meaning: "野比子", example: "のび太の妹", exampleTrans: "大雄的妹妹" },

    // 重要道具
    { japanese: "四次元ポケット", roman: "yojigen poketto", meaning: "四次元口袋", example: "四次元ポケットから", exampleTrans: "從四次元口袋中" },
    { japanese: "タケコプター", roman: "takekoputaa", meaning: "竹蜻蜓", example: "タケコプターで空を飛ぶ", exampleTrans: "用竹蜻蜓在空中飛翔" },
    { japanese: "どこでもドア", roman: "dokodemo doa", meaning: "任意門", example: "どこでもドアで旅行", exampleTrans: "用任意門旅行" },
    { japanese: "タイムマシン", roman: "taimu mashin", meaning: "時光機", example: "タイムマシンで過去へ", exampleTrans: "用時光機回到過去" },
    { japanese: "もしもボックス", roman: "moshimo bokkusu", meaning: "如果電話亭", example: "もしもボックスで願いを", exampleTrans: "用如果電話亭許願" },
    { japanese: "スモールライト", roman: "sumooru raito", meaning: "縮小燈", example: "スモールライトで小さく", exampleTrans: "用縮小燈變小" },
    { japanese: "ビッグライト", roman: "biggu raito", meaning: "放大燈", example: "ビッグライトで大きく", exampleTrans: "用放大燈變大" },
    { japanese: "通り抜けフープ", roman: "toorinuke fuupu", meaning: "穿透環", example: "通り抜けフープで壁を", exampleTrans: "用穿透環穿過牆壁" },
    { japanese: "空気砲", roman: "kuuki hou", meaning: "空氣砲", example: "空気砲で攻撃", exampleTrans: "用空氣砲攻擊" },
    { japanese: "翻訳こんにゃく", roman: "honnyaku konnyaku", meaning: "翻譯蒟蒻", example: "翻訳こんにゃくで会話", exampleTrans: "用翻譯蒟蒻對話" },

    // 更多道具
    { japanese: "記憶パン", roman: "kioku pan", meaning: "記憶麵包", example: "記憶パンで勉強", exampleTrans: "用記憶麵包學習" },
    { japanese: "暗記パン", roman: "anki pan", meaning: "背書麵包", example: "暗記パンでテスト", exampleTrans: "用背書麵包考試" },
    { japanese: "時計", roman: "tokei", meaning: "時鐘", example: "ドラえもんの時計", exampleTrans: "哆啦A夢的時鐘" },
    { japanese: "ポケット", roman: "poketto", meaning: "口袋", example: "四次元ポケット", exampleTrans: "四次元口袋" },
    { japanese: "ベルト", roman: "beruto", meaning: "腰帶", example: "重力調節ベルト", exampleTrans: "重力調節腰帶" },
    { japanese: "ライト", roman: "raito", meaning: "燈", example: "スモールライト", exampleTrans: "縮小燈" },
    { japanese: "マシン", roman: "mashin", meaning: "機器", example: "タイムマシン", exampleTrans: "時光機" },
    { japanese: "ドア", roman: "doa", meaning: "門", example: "どこでもドア", exampleTrans: "任意門" },
    { japanese: "ボックス", roman: "bokkusu", meaning: "盒子", example: "もしもボックス", exampleTrans: "如果電話亭" },
    { japanese: "フープ", roman: "fuupu", meaning: "環", example: "通り抜けフープ", exampleTrans: "穿透環" },

    // 場景地點
    { japanese: "のび太の部屋", roman: "nobita no heya", meaning: "大雄的房間", example: "のび太の部屋で遊ぶ", exampleTrans: "在大雄的房間玩耍" },
    { japanese: "学校", roman: "gakkou", meaning: "學校", example: "学校で勉強する", exampleTrans: "在學校學習" },
    { japanese: "公園", roman: "kouen", meaning: "公園", example: "公園で遊ぶ", exampleTrans: "在公園玩耍" },
    { japanese: "空き地", roman: "akichi", meaning: "空地", example: "空き地で野球", exampleTrans: "在空地打棒球" },
    { japanese: "商店街", roman: "shoutengai", meaning: "商店街", example: "商店街で買い物", exampleTrans: "在商店街購物" },
    { japanese: "未来", roman: "mirai", meaning: "未來", example: "未来の世界", exampleTrans: "未來的世界" },
    { japanese: "過去", roman: "kako", meaning: "過去", example: "過去の時代", exampleTrans: "過去的時代" },
    { japanese: "宇宙", roman: "uchuu", meaning: "宇宙", example: "宇宙旅行", exampleTrans: "宇宙旅行" },
    { japanese: "海底", roman: "kaitei", meaning: "海底", example: "海底探検", exampleTrans: "海底探險" },
    { japanese: "空", roman: "sora", meaning: "天空", example: "空を飛ぶ", exampleTrans: "在空中飛翔" },

    // 日常活動
    { japanese: "勉強", roman: "benkyou", meaning: "學習", example: "勉強が苦手", exampleTrans: "不擅長學習" },
    { japanese: "遊ぶ", roman: "asobu", meaning: "玩耍", example: "友達と遊ぶ", exampleTrans: "和朋友玩耍" },
    { japanese: "寝る", roman: "neru", meaning: "睡覺", example: "昼寝をする", exampleTrans: "睡午覺" },
    { japanese: "食べる", roman: "taberu", meaning: "吃", example: "おやつを食べる", exampleTrans: "吃點心" },
    { japanese: "走る", roman: "hashiru", meaning: "跑步", example: "学校へ走る", exampleTrans: "跑向學校" },
    { japanese: "泣く", roman: "naku", meaning: "哭泣", example: "のび太が泣く", exampleTrans: "大雄哭泣" },
    { japanese: "笑う", roman: "warau", meaning: "笑", example: "みんなで笑う", exampleTrans: "大家一起笑" },
    { japanese: "怒る", roman: "okoru", meaning: "生氣", example: "ジャイアンが怒る", exampleTrans: "胖虎生氣" },
    { japanese: "驚く", roman: "odoroku", meaning: "驚訝", example: "道具に驚く", exampleTrans: "對道具感到驚訝" },
    { japanese: "困る", roman: "komaru", meaning: "困擾", example: "問題で困る", exampleTrans: "因問題而困擾" },

    // 情感表達
    { japanese: "嬉しい", roman: "ureshii", meaning: "開心", example: "嬉しい気持ち", exampleTrans: "開心的心情" },
    { japanese: "悲しい", roman: "kanashii", meaning: "悲傷", example: "悲しい出来事", exampleTrans: "悲傷的事件" },
    { japanese: "楽しい", roman: "tanoshii", meaning: "快樂", example: "楽しい時間", exampleTrans: "快樂的時光" },
    { japanese: "怖い", roman: "kowai", meaning: "可怕", example: "怖い話", exampleTrans: "可怕的故事" },
    { japanese: "面白い", roman: "omoshiroi", meaning: "有趣", example: "面白い道具", exampleTrans: "有趣的道具" },
    { japanese: "不思議", roman: "fushigi", meaning: "不可思議", example: "不思議な世界", exampleTrans: "不可思議的世界" },
    { japanese: "大変", roman: "taihen", meaning: "辛苦", example: "大変な作業", exampleTrans: "辛苦的工作" },
    { japanese: "簡単", roman: "kantan", meaning: "簡單", example: "簡単な使い方", exampleTrans: "簡單的使用方法" },
    { japanese: "難しい", roman: "muzukashii", meaning: "困難", example: "難しい問題", exampleTrans: "困難的問題" },
    { japanese: "危険", roman: "kiken", meaning: "危險", example: "危険な冒険", exampleTrans: "危險的冒險" },

    // 時間相關
    { japanese: "今日", roman: "kyou", meaning: "今天", example: "今日の出来事", exampleTrans: "今天發生的事" },
    { japanese: "明日", roman: "ashita", meaning: "明天", example: "明日の予定", exampleTrans: "明天的計畫" },
    { japanese: "昨日", roman: "kinou", meaning: "昨天", example: "昨日の記憶", exampleTrans: "昨天的記憶" },
    { japanese: "朝", roman: "asa", meaning: "早上", example: "朝の準備", exampleTrans: "早上的準備" },
    { japanese: "昼", roman: "hiru", meaning: "中午", example: "昼休み", exampleTrans: "午休時間" },
    { japanese: "夜", roman: "yoru", meaning: "晚上", example: "夜の冒険", exampleTrans: "晚上的冒險" },
    { japanese: "時間", roman: "jikan", meaning: "時間", example: "時間を戻す", exampleTrans: "回到過去" },
    { japanese: "未来", roman: "mirai", meaning: "未來", example: "未来の世界", exampleTrans: "未來的世界" },
    { japanese: "過去", roman: "kako", meaning: "過去", example: "過去の時代", exampleTrans: "過去的時代" },
    { japanese: "現在", roman: "genzai", meaning: "現在", example: "現在の状況", exampleTrans: "現在的狀況" },

    // 數量形容詞
    { japanese: "大きい", roman: "ookii", meaning: "大的", example: "大きい道具", exampleTrans: "大的道具" },
    { japanese: "小さい", roman: "chiisai", meaning: "小的", example: "小さいサイズ", exampleTrans: "小的尺寸" },
    { japanese: "長い", roman: "nagai", meaning: "長的", example: "長い冒険", exampleTrans: "長的冒險" },
    { japanese: "短い", roman: "mijikai", meaning: "短的", example: "短い時間", exampleTrans: "短的時間" },
    { japanese: "新しい", roman: "atarashii", meaning: "新的", example: "新しい道具", exampleTrans: "新的道具" },
    { japanese: "古い", roman: "furui", meaning: "舊的", example: "古い時代", exampleTrans: "舊的時代" },
    { japanese: "良い", roman: "ii", meaning: "好的", example: "良いアイデア", exampleTrans: "好的想法" },
    { japanese: "悪い", roman: "warui", meaning: "壞的", example: "悪い結果", exampleTrans: "壞的結果" },
    { japanese: "強い", roman: "tsuyoi", meaning: "強的", example: "強い力", exampleTrans: "強的力量" },
    { japanese: "弱い", roman: "yowai", meaning: "弱的", example: "弱い体", exampleTrans: "弱的身體" },

    // 動作動詞
    { japanese: "飛ぶ", roman: "tobu", meaning: "飛", example: "空を飛ぶ", exampleTrans: "在空中飛翔" },
    { japanese: "歩く", roman: "aruku", meaning: "走", example: "道を歩く", exampleTrans: "在路上行走" },
    { japanese: "泳ぐ", roman: "oyogu", meaning: "游泳", example: "海で泳ぐ", exampleTrans: "在海中游泳" },
    { japanese: "登る", roman: "noboru", meaning: "爬", example: "山に登る", exampleTrans: "爬山" },
    { japanese: "降りる", roman: "oriru", meaning: "下來", example: "階段を降りる", exampleTrans: "下樓梯" },
    { japanese: "入る", roman: "hairu", meaning: "進入", example: "部屋に入る", exampleTrans: "進入房間" },
    { japanese: "出る", roman: "deru", meaning: "出去", example: "家を出る", exampleTrans: "出門" },
    { japanese: "開ける", roman: "akeru", meaning: "打開", example: "ドアを開ける", exampleTrans: "開門" },
    { japanese: "閉める", roman: "shimeru", meaning: "關閉", example: "窓を閉める", exampleTrans: "關窗" },
    { japanese: "見る", roman: "miru", meaning: "看", example: "景色を見る", exampleTrans: "看風景" },

    // 特殊用語
    { japanese: "ドラえもん", roman: "doraemon", meaning: "哆啦A夢", example: "ドラえもんの世界", exampleTrans: "哆啦A夢的世界" },
    { japanese: "四次元", roman: "yojigen", meaning: "四次元", example: "四次元ポケット", exampleTrans: "四次元口袋" },
    { japanese: "タイムトラベル", roman: "taimu toraberu", meaning: "時光旅行", example: "タイムトラベル冒険", exampleTrans: "時光旅行冒險" },
    { japanese: "未来世界", roman: "mirai sekai", meaning: "未來世界", example: "未来世界の様子", exampleTrans: "未來世界的樣子" },
    { japanese: "過去時代", roman: "kako jidai", meaning: "過去時代", example: "過去時代の生活", exampleTrans: "過去時代的生活" },
    { japanese: "宇宙旅行", roman: "uchuu ryokou", meaning: "宇宙旅行", example: "宇宙旅行の準備", exampleTrans: "宇宙旅行的準備" },
    { japanese: "海底探検", roman: "kaitei tanken", meaning: "海底探險", example: "海底探検の道具", exampleTrans: "海底探險的道具" },
    { japanese: "空飛ぶ", roman: "sora tobu", meaning: "空中飛翔", example: "空飛ぶ冒険", exampleTrans: "空中飛翔的冒險" },
    { japanese: "時間操作", roman: "jikan sousa", meaning: "時間操作", example: "時間操作の道具", exampleTrans: "時間操作的道具" },
    { japanese: "空間移動", roman: "kuukan idou", meaning: "空間移動", example: "空間移動の方法", exampleTrans: "空間移動的方法" },

    // ============================================================================
    // ドラゴンボール（七龍珠）相關詞彙
    // ============================================================================
    
    // 主要角色
    { japanese: "孫悟空", roman: "son gokuu", meaning: "孫悟空", example: "孫悟空の戦い", exampleTrans: "孫悟空的戰鬥" },
    { japanese: "孫悟飯", roman: "son gohan", meaning: "孫悟飯", example: "悟飯の修行", exampleTrans: "悟飯的修行" },
    { japanese: "孫悟天", roman: "son goten", meaning: "孫悟天", example: "悟天の成長", exampleTrans: "悟天的成長" },
    { japanese: "ベジータ", roman: "bejita", meaning: "貝吉塔", example: "ベジータのプライド", exampleTrans: "貝吉塔的驕傲" },
    { japanese: "トランクス", roman: "torankusu", meaning: "特蘭克斯", example: "トランクスの剣", exampleTrans: "特蘭克斯的劍" },
    { japanese: "クリリン", roman: "kuririn", meaning: "克林", example: "クリリンの友情", exampleTrans: "克林的友情" },
    { japanese: "ピッコロ", roman: "pikkoro", meaning: "比克", example: "ピッコロの指導", exampleTrans: "比克的指導" },
    { japanese: "ヤムチャ", roman: "yamucha", meaning: "雅木茶", example: "ヤムチャの修行", exampleTrans: "雅木茶的修行" },
    { japanese: "天津飯", roman: "tenshinhan", meaning: "天津飯", example: "天津飯の技", exampleTrans: "天津飯的招式" },
    { japanese: "餃子", roman: "chaozu", meaning: "餃子", example: "餃子の超能力", exampleTrans: "餃子的超能力" },

    // 重要角色
    { japanese: "ブルマ", roman: "buruma", meaning: "布爾瑪", example: "ブルマの発明", exampleTrans: "布爾瑪的發明" },
    { japanese: "チチ", roman: "chichi", meaning: "琪琪", example: "チチの心配", exampleTrans: "琪琪的擔心" },
    { japanese: "ブルマ", roman: "buruma", meaning: "布爾瑪", example: "ブルマのドラゴンレーダー", exampleTrans: "布爾瑪的龍珠雷達" },
    { japanese: "ウーロン", roman: "uuron", meaning: "烏龍", example: "ウーロンの変身", exampleTrans: "烏龍的變身" },
    { japanese: "プーアル", roman: "puaru", meaning: "普爾", example: "プーアルの飛行", exampleTrans: "普爾的飛行" },
    { japanese: "神様", roman: "kami sama", meaning: "神", example: "神様の神殿", exampleTrans: "神的神殿" },
    { japanese: "界王", roman: "kaiou", meaning: "界王", example: "界王の指導", exampleTrans: "界王的指導" },
    { japanese: "界王神", roman: "kaiou shin", meaning: "界王神", example: "界王神の力", exampleTrans: "界王神的力量" },
    { japanese: "ビルス", roman: "birusu", meaning: "比魯斯", example: "ビルスの破壊", exampleTrans: "比魯斯的破壞" },
    { japanese: "ウイス", roman: "uizu", meaning: "維斯", example: "ウイスの訓練", exampleTrans: "維斯的訓練" },

    // 反派角色
    { japanese: "フリーザ", roman: "furiiza", meaning: "弗利沙", example: "フリーザの恐怖", exampleTrans: "弗利沙的恐怖" },
    { japanese: "セル", roman: "seru", meaning: "沙魯", example: "セルの完全体", exampleTrans: "沙魯的完全體" },
    { japanese: "魔人ブウ", roman: "majin buu", meaning: "魔人布歐", example: "魔人ブウの復活", exampleTrans: "魔人布歐的復活" },
    { japanese: "ベジット", roman: "bejitto", meaning: "貝吉特", example: "ベジットの合体", exampleTrans: "貝吉特的合體" },
    { japanese: "ゴジータ", roman: "gojita", meaning: "悟吉塔", example: "ゴジータの強さ", exampleTrans: "悟吉塔的強大" },
    { japanese: "ラディッツ", roman: "radittsu", meaning: "拉帝茲", example: "ラディッツの攻撃", exampleTrans: "拉帝茲的攻擊" },
    { japanese: "ナッパ", roman: "nappa", meaning: "那巴", example: "ナッパの戦闘力", exampleTrans: "那巴的戰鬥力" },
    { japanese: "ドドリア", roman: "dodoria", meaning: "多多利亞", example: "ドドリアの追跡", exampleTrans: "多多利亞的追蹤" },
    { japanese: "ザーボン", roman: "zaabon", meaning: "薩博", example: "ザーボンの変身", exampleTrans: "薩博的變身" },
    { japanese: "ギニュー", roman: "ginyuu", meaning: "基紐", example: "ギニュー特戦隊", exampleTrans: "基紐特戰隊" },

    // 重要道具
    { japanese: "ドラゴンボール", roman: "doragon booru", meaning: "龍珠", example: "七つのドラゴンボール", exampleTrans: "七顆龍珠" },
    { japanese: "ドラゴンレーダー", roman: "doragon reidaa", meaning: "龍珠雷達", example: "ドラゴンレーダーで探す", exampleTrans: "用龍珠雷達尋找" },
    { japanese: "筋斗雲", roman: "kintoun", meaning: "筋斗雲", example: "筋斗雲に乗る", exampleTrans: "乘坐筋斗雲" },
    { japanese: "如意棒", roman: "nyoibou", meaning: "如意棒", example: "如意棒を伸ばす", exampleTrans: "伸長如意棒" },
    { japanese: "カプセル", roman: "kapuseru", meaning: "膠囊", example: "カプセルから車を出す", exampleTrans: "從膠囊中取出車子" },
    { japanese: "仙豆", roman: "senzu", meaning: "仙豆", example: "仙豆で体力回復", exampleTrans: "用仙豆恢復體力" },
    { japanese: "重力室", roman: "juuryoku shitsu", meaning: "重力室", example: "重力室で修行", exampleTrans: "在重力室修行" },
    { japanese: "精神と時の部屋", roman: "seishin to toki no heya", meaning: "精神時光屋", example: "精神と時の部屋で修行", exampleTrans: "在精神時光屋修行" },
    { japanese: "ポタラ", roman: "potara", meaning: "坡塔拉耳環", example: "ポタラで合体", exampleTrans: "用坡塔拉耳環合體" },
    { japanese: "融合", roman: "yuugou", meaning: "融合", example: "融合で強くなる", exampleTrans: "透過融合變強" },

    // 戰鬥相關
    { japanese: "戦闘力", roman: "sentou ryoku", meaning: "戰鬥力", example: "戦闘力を測る", exampleTrans: "測量戰鬥力" },
    { japanese: "気", roman: "ki", meaning: "氣", example: "気を感じる", exampleTrans: "感受氣" },
    { japanese: "気功波", roman: "kikouha", meaning: "氣功波", example: "気功波を放つ", exampleTrans: "發射氣功波" },
    { japanese: "かめはめ波", roman: "kamehameha", meaning: "龜派氣功", example: "かめはめ波を撃つ", exampleTrans: "發射龜派氣功" },
    { japanese: "元気玉", roman: "genki dama", meaning: "元氣彈", example: "元気玉を作る", exampleTrans: "製造元氣彈" },
    { japanese: "太陽拳", roman: "taiyou ken", meaning: "太陽拳", example: "太陽拳で目を眩ます", exampleTrans: "用太陽拳使敵人眼花" },
    { japanese: "気円斬", roman: "kienzan", meaning: "氣圓斬", example: "気円斬で切る", exampleTrans: "用氣圓斬切割" },
    { japanese: "スピリットボム", roman: "supiritto bomu", meaning: "氣功彈", example: "スピリットボムを放つ", exampleTrans: "發射氣功彈" },
    { japanese: "フルパワー", roman: "furu pawaa", meaning: "全力", example: "フルパワーで戦う", exampleTrans: "全力戰鬥" },
    { japanese: "超サイヤ人", roman: "chou saiya jin", meaning: "超級賽亞人", example: "超サイヤ人に変身", exampleTrans: "變身超級賽亞人" },

    // 變身形態
    { japanese: "超サイヤ人1", roman: "chou saiya jin ichi", meaning: "超級賽亞人1", example: "超サイヤ人1の状態", exampleTrans: "超級賽亞人1的狀態" },
    { japanese: "超サイヤ人2", roman: "chou saiya jin ni", meaning: "超級賽亞人2", example: "超サイヤ人2の変身", exampleTrans: "超級賽亞人2的變身" },
    { japanese: "超サイヤ人3", roman: "chou saiya jin san", meaning: "超級賽亞人3", example: "超サイヤ人3の力", exampleTrans: "超級賽亞人3的力量" },
    { japanese: "超サイヤ人ゴッド", roman: "chou saiya jin goddo", meaning: "超級賽亞人神", example: "超サイヤ人ゴッドの姿", exampleTrans: "超級賽亞人神的姿態" },
    { japanese: "超サイヤ人ブルー", roman: "chou saiya jin buruu", meaning: "超級賽亞人藍", example: "超サイヤ人ブルーの変身", exampleTrans: "超級賽亞人藍的變身" },
    { japanese: "超サイヤ人ロゼ", roman: "chou saiya jin roze", meaning: "超級賽亞人玫瑰", example: "超サイヤ人ロゼの力", exampleTrans: "超級賽亞人玫瑰的力量" },
    { japanese: "超サイヤ人4", roman: "chou saiya jin yon", meaning: "超級賽亞人4", example: "超サイヤ人4の姿", exampleTrans: "超級賽亞人4的姿態" },
    { japanese: "ゴールデンオーザ", roman: "gooruden ooza", meaning: "黃金歐茲", example: "ゴールデンオーザの合体", exampleTrans: "黃金歐茲的合體" },
    { japanese: "超サイヤ人ゴジータ", roman: "chou saiya jin gojita", meaning: "超級賽亞人悟吉塔", example: "超サイヤ人ゴジータの強さ", exampleTrans: "超級賽亞人悟吉塔的強大" },
    { japanese: "超サイヤ人ベジット", roman: "chou saiya jin bejitto", meaning: "超級賽亞人貝吉特", example: "超サイヤ人ベジットの戦い", exampleTrans: "超級賽亞人貝吉特的戰鬥" },

    // 戰鬥技巧
    { japanese: "瞬間移動", roman: "shunkan idou", meaning: "瞬間移動", example: "瞬間移動で移動", exampleTrans: "用瞬間移動移動" },
    { japanese: "舞空術", roman: "bukujutsu", meaning: "舞空術", example: "舞空術で空を飛ぶ", exampleTrans: "用舞空術在空中飛翔" },
    { japanese: "残像拳", roman: "zanzou ken", meaning: "殘像拳", example: "残像拳で攻撃", exampleTrans: "用殘像拳攻擊" },
    { japanese: "界王拳", roman: "kaiou ken", meaning: "界王拳", example: "界王拳で力を増す", exampleTrans: "用界王拳增加力量" },
    { japanese: "元気玉", roman: "genki dama", meaning: "元氣彈", example: "元気玉を集める", exampleTrans: "收集元氣彈" },
    { japanese: "気円斬", roman: "kienzan", meaning: "氣圓斬", example: "気円斬で敵を切る", exampleTrans: "用氣圓斬切割敵人" },
    { japanese: "太陽拳", roman: "taiyou ken", meaning: "太陽拳", example: "太陽拳で目を眩ます", exampleTrans: "用太陽拳使敵人眼花" },
    { japanese: "気功波", roman: "kikouha", meaning: "氣功波", example: "気功波を放つ", exampleTrans: "發射氣功波" },
    { japanese: "かめはめ波", roman: "kamehameha", meaning: "龜派氣功", example: "かめはめ波を撃つ", exampleTrans: "發射龜派氣功" },
    { japanese: "フルパワー", roman: "furu pawaa", meaning: "全力", example: "フルパワーで戦う", exampleTrans: "全力戰鬥" },

    // 修行訓練
    { japanese: "修行", roman: "shugyou", meaning: "修行", example: "厳しい修行", exampleTrans: "嚴格的修行" },
    { japanese: "訓練", roman: "kunren", meaning: "訓練", example: "毎日の訓練", exampleTrans: "每天的訓練" },
    { japanese: "鍛錬", roman: "tanren", meaning: "鍛鍊", example: "体の鍛錬", exampleTrans: "身體的鍛鍊" },
    { japanese: "成長", roman: "seichou", meaning: "成長", example: "力の成長", exampleTrans: "力量的成長" },
    { japanese: "進歩", roman: "shinpo", meaning: "進步", example: "技術の進歩", exampleTrans: "技術的進步" },
    { japanese: "向上", roman: "koujou", meaning: "提升", example: "能力の向上", exampleTrans: "能力的提升" },
    { japanese: "努力", roman: "doryoku", meaning: "努力", example: "努力の結果", exampleTrans: "努力的結果" },
    { japanese: "忍耐", roman: "nintai", meaning: "忍耐", example: "忍耐の限界", exampleTrans: "忍耐的極限" },
    { japanese: "集中", roman: "shuuchuu", meaning: "集中", example: "集中力を高める", exampleTrans: "提高集中力" },
    { japanese: "精神力", roman: "seishin ryoku", meaning: "精神力", example: "精神力の強化", exampleTrans: "精神力的強化" },

    // 世界觀設定
    { japanese: "地球", roman: "chikyuu", meaning: "地球", example: "地球を守る", exampleTrans: "保護地球" },
    { japanese: "ナメック星", roman: "namekku sei", meaning: "那美克星", example: "ナメック星の危機", exampleTrans: "那美克星的危機" },
    { japanese: "惑星", roman: "wakusei", meaning: "行星", example: "惑星の破壊", exampleTrans: "行星的破壞" },
    { japanese: "宇宙", roman: "uchuu", meaning: "宇宙", example: "宇宙の果て", exampleTrans: "宇宙的盡頭" },
    { japanese: "次元", roman: "jigen", meaning: "次元", example: "異次元への移動", exampleTrans: "移動到異次元" },
    { japanese: "時空", roman: "jikuu", meaning: "時空", example: "時空の歪み", exampleTrans: "時空的扭曲" },
    { japanese: "平行世界", roman: "heikou sekai", meaning: "平行世界", example: "平行世界の存在", exampleTrans: "平行世界的存在" },
    { japanese: "未来", roman: "mirai", meaning: "未來", example: "未来の世界", exampleTrans: "未來的世界" },
    { japanese: "過去", roman: "kako", meaning: "過去", example: "過去への時間旅行", exampleTrans: "回到過去的時間旅行" },
    { japanese: "現在", roman: "genzai", meaning: "現在", example: "現在の状況", exampleTrans: "現在的狀況" },

    // 情感表達
    { japanese: "友情", roman: "yuujou", meaning: "友情", example: "友情の力", exampleTrans: "友情的力量" },
    { japanese: "愛", roman: "ai", meaning: "愛", example: "愛の力", exampleTrans: "愛的力量" },
    { japanese: "勇気", roman: "yuuki", meaning: "勇氣", example: "勇気を出す", exampleTrans: "拿出勇氣" },
    { japanese: "希望", roman: "kibou", meaning: "希望", example: "希望を抱く", exampleTrans: "懷抱希望" },
    { japanese: "信念", roman: "shinnen", meaning: "信念", example: "信念を貫く", exampleTrans: "貫徹信念" },
    { japanese: "正義", roman: "seigi", meaning: "正義", example: "正義の味方", exampleTrans: "正義的夥伴" },
    { japanese: "平和", roman: "heiwa", meaning: "和平", example: "平和を守る", exampleTrans: "守護和平" },
    { japanese: "絆", roman: "kizuna", meaning: "羈絆", example: "絆の力", exampleTrans: "羈絆的力量" },
    { japanese: "信頼", roman: "shinrai", meaning: "信賴", example: "信頼関係", exampleTrans: "信賴關係" },
    { japanese: "協力", roman: "kyouryoku", meaning: "協力", example: "協力して戦う", exampleTrans: "協力戰鬥" },

    // ============================================================================
    // らんま1/2（亂馬1/2）相關詞彙
    // ============================================================================
    
    // 主要角色
    { japanese: "早乙女乱馬", roman: "saotome ranma", meaning: "早乙女亂馬", example: "乱馬の変身", exampleTrans: "亂馬的變身" },
    { japanese: "天道あかね", roman: "tendou akane", meaning: "天道茜", example: "あかねの怒り", exampleTrans: "茜的憤怒" },
    { japanese: "天道なびき", roman: "tendou nabiki", meaning: "天道靡", example: "なびきの策略", exampleTrans: "靡的策略" },
    { japanese: "天道かすみ", roman: "tendou kasumi", meaning: "天道霞", example: "かすみの料理", exampleTrans: "霞的料理" },
    { japanese: "天道早雲", roman: "tendou souun", meaning: "天道早雲", example: "早雲の道場", exampleTrans: "早雲的道場" },
    { japanese: "早乙女玄馬", roman: "saotome genma", meaning: "早乙女玄馬", example: "玄馬の修行", exampleTrans: "玄馬的修行" },
    { japanese: "早乙女佳香", roman: "saotome natsume", meaning: "早乙女佳香", example: "佳香の心配", exampleTrans: "佳香的擔心" },
    { japanese: "九能帯刀", roman: "kunou tatewaki", meaning: "九能帶刀", example: "帯刀の剣術", exampleTrans: "帶刀的劍術" },
    { japanese: "九能小太刀", roman: "kunou kotachi", meaning: "九能小太刀", example: "小太刀の恋", exampleTrans: "小太刀的戀愛" },
    { japanese: "九能校長", roman: "kunou kouchou", meaning: "九能校長", example: "校長の威厳", exampleTrans: "校長的威嚴" },

    // 重要角色
    { japanese: "響良牙", roman: "hibiki ryoga", meaning: "響良牙", example: "良牙の迷子", exampleTrans: "良牙的迷路" },
    { japanese: "響良美", roman: "hibiki ryoko", meaning: "響良美", example: "良美の心", exampleTrans: "良美的心" },
    { japanese: "響良太", roman: "hibiki ryota", meaning: "響良太", example: "良太の修行", exampleTrans: "良太的修行" },
    { japanese: "響良一", roman: "hibiki ryouichi", meaning: "響良一", example: "良一の指導", exampleTrans: "良一的指導" },
    { japanese: "響良子", roman: "hibiki ryoko", meaning: "響良子", example: "良子の優しさ", exampleTrans: "良子的溫柔" },
    { japanese: "八宝斎", roman: "happosai", meaning: "八寶齋", example: "八宝斎の技", exampleTrans: "八寶齋的招式" },
    { japanese: "熊鷹", roman: "kumon ryuu", meaning: "熊鷹", example: "熊鷹の強さ", exampleTrans: "熊鷹的強大" },
    { japanese: "熊鷹の妻", roman: "kumon ryuu no tsuma", meaning: "熊鷹的妻子", example: "熊鷹の妻の力", exampleTrans: "熊鷹妻子的力量" },
    { japanese: "熊鷹の息子", roman: "kumon ryuu no musuko", meaning: "熊鷹的兒子", example: "熊鷹の息子の修行", exampleTrans: "熊鷹兒子的修行" },
    { japanese: "熊鷹の娘", roman: "kumon ryuu no musume", meaning: "熊鷹的女兒", example: "熊鷹の娘の優しさ", exampleTrans: "熊鷹女兒的溫柔" },

    // 變身相關
    { japanese: "変身", roman: "henshin", meaning: "變身", example: "水をかぶって変身", exampleTrans: "潑水變身" },
    { japanese: "女の子", roman: "onna no ko", meaning: "女孩子", example: "女の子の乱馬", exampleTrans: "女孩子的亂馬" },
    { japanese: "男の子", roman: "otoko no ko", meaning: "男孩子", example: "男の子の乱馬", exampleTrans: "男孩子的亂馬" },
    { japanese: "水", roman: "mizu", meaning: "水", example: "冷たい水", exampleTrans: "冷水" },
    { japanese: "お湯", roman: "oyu", meaning: "熱水", example: "熱いお湯", exampleTrans: "熱水" },
    { japanese: "温泉", roman: "onsen", meaning: "溫泉", example: "温泉で変身", exampleTrans: "在溫泉變身" },
    { japanese: "風呂", roman: "furo", meaning: "浴缸", example: "風呂に入る", exampleTrans: "泡澡" },
    { japanese: "シャワー", roman: "shawaa", meaning: "淋浴", example: "シャワーを浴びる", exampleTrans: "淋浴" },
    { japanese: "雨", roman: "ame", meaning: "雨", example: "雨に濡れる", exampleTrans: "被雨淋濕" },
    { japanese: "濡れる", roman: "nureru", meaning: "淋濕", example: "服が濡れる", exampleTrans: "衣服淋濕" },

    // 武術格鬥
    { japanese: "格闘技", roman: "kakutougi", meaning: "格鬥技", example: "格闘技の試合", exampleTrans: "格鬥技比賽" },
    { japanese: "武術", roman: "bujutsu", meaning: "武術", example: "武術の修行", exampleTrans: "武術修行" },
    { japanese: "道場", roman: "doujou", meaning: "道場", example: "道場で練習", exampleTrans: "在道場練習" },
    { japanese: "修行", roman: "shugyou", meaning: "修行", example: "厳しい修行", exampleTrans: "嚴格的修行" },
    { japanese: "練習", roman: "renshuu", meaning: "練習", example: "毎日の練習", exampleTrans: "每天的練習" },
    { japanese: "試合", roman: "shiai", meaning: "比賽", example: "格闘技の試合", exampleTrans: "格鬥技比賽" },
    { japanese: "戦い", roman: "tatakai", meaning: "戰鬥", example: "激しい戦い", exampleTrans: "激烈的戰鬥" },
    { japanese: "技", roman: "waza", meaning: "招式", example: "必殺技", exampleTrans: "必殺技" },
    { japanese: "必殺技", roman: "hissatsu waza", meaning: "必殺技", example: "必殺技を放つ", exampleTrans: "釋放必殺技" },
    { japanese: "奥義", roman: "ougi", meaning: "奧義", example: "奥義を習得", exampleTrans: "習得奧義" },

    // 武術招式
    { japanese: "猫拳", roman: "neko ken", meaning: "貓拳", example: "猫拳を習う", exampleTrans: "學習貓拳" },
    { japanese: "猫の手", roman: "neko no te", meaning: "貓手", example: "猫の手で攻撃", exampleTrans: "用貓手攻擊" },
    { japanese: "猫の足", roman: "neko no ashi", meaning: "貓腳", example: "猫の足で移動", exampleTrans: "用貓腳移動" },
    { japanese: "猫の尻尾", roman: "neko no shippo", meaning: "貓尾", example: "猫の尻尾でバランス", exampleTrans: "用貓尾保持平衡" },
    { japanese: "猫の目", roman: "neko no me", meaning: "貓眼", example: "猫の目で見る", exampleTrans: "用貓眼觀察" },
    { japanese: "猫の耳", roman: "neko no mimi", meaning: "貓耳", example: "猫の耳で聞く", exampleTrans: "用貓耳聆聽" },
    { japanese: "猫の鼻", roman: "neko no hana", meaning: "貓鼻", example: "猫の鼻で嗅ぐ", exampleTrans: "用貓鼻嗅聞" },
    { japanese: "猫の口", roman: "neko no kuchi", meaning: "貓嘴", example: "猫の口で鳴く", exampleTrans: "用貓嘴叫" },
    { japanese: "猫の爪", roman: "neko no tsume", meaning: "貓爪", example: "猫の爪で引っ掻く", exampleTrans: "用貓爪抓" },
    { japanese: "猫の毛", roman: "neko no ke", meaning: "貓毛", example: "猫の毛が生える", exampleTrans: "長出貓毛" },

    // 學校生活
    { japanese: "学校", roman: "gakkou", meaning: "學校", example: "学校で勉強", exampleTrans: "在學校學習" },
    { japanese: "教室", roman: "kyoushitsu", meaning: "教室", example: "教室で授業", exampleTrans: "在教室上課" },
    { japanese: "授業", roman: "jugyou", meaning: "上課", example: "授業を受ける", exampleTrans: "接受上課" },
    { japanese: "勉強", roman: "benkyou", meaning: "學習", example: "勉強が苦手", exampleTrans: "不擅長學習" },
    { japanese: "テスト", roman: "tesuto", meaning: "考試", example: "テストで良い点", exampleTrans: "考試得好成績" },
    { japanese: "宿題", roman: "shukudai", meaning: "作業", example: "宿題を出す", exampleTrans: "交作業" },
    { japanese: "先生", roman: "sensei", meaning: "老師", example: "先生に教わる", exampleTrans: "向老師學習" },
    { japanese: "生徒", roman: "seito", meaning: "學生", example: "生徒の生活", exampleTrans: "學生的生活" },
    { japanese: "友達", roman: "tomodachi", meaning: "朋友", example: "友達と遊ぶ", exampleTrans: "和朋友玩耍" },
    { japanese: "クラス", roman: "kurasu", meaning: "班級", example: "クラスの仲間", exampleTrans: "班級同學" },

    // 日常生活
    { japanese: "家", roman: "ie", meaning: "家", example: "家に帰る", exampleTrans: "回家" },
    { japanese: "部屋", roman: "heya", meaning: "房間", example: "部屋で休む", exampleTrans: "在房間休息" },
    { japanese: "台所", roman: "daidokoro", meaning: "廚房", example: "台所で料理", exampleTrans: "在廚房做菜" },
    { japanese: "風呂場", roman: "furoba", meaning: "浴室", example: "風呂場で変身", exampleTrans: "在浴室變身" },
    { japanese: "玄関", roman: "genkan", meaning: "玄關", example: "玄関で靴を脱ぐ", exampleTrans: "在玄關脫鞋" },
    { japanese: "庭", roman: "niwa", meaning: "庭院", example: "庭で練習", exampleTrans: "在庭院練習" },
    { japanese: "道場", roman: "doujou", meaning: "道場", example: "道場で修行", exampleTrans: "在道場修行" },
    { japanese: "神社", roman: "jinja", meaning: "神社", example: "神社で祈る", exampleTrans: "在神社祈禱" },
    { japanese: "公園", roman: "kouen", meaning: "公園", example: "公園で散歩", exampleTrans: "在公園散步" },
    { japanese: "商店街", roman: "shoutengai", meaning: "商店街", example: "商店街で買い物", exampleTrans: "在商店街購物" },

    // 情感表達
    { japanese: "怒る", roman: "okoru", meaning: "生氣", example: "あかねが怒る", exampleTrans: "茜生氣" },
    { japanese: "喜ぶ", roman: "yorokobu", meaning: "開心", example: "喜びの表情", exampleTrans: "開心的表情" },
    { japanese: "悲しむ", roman: "kanashimu", meaning: "悲傷", example: "悲しい気持ち", exampleTrans: "悲傷的心情" },
    { japanese: "驚く", roman: "odoroku", meaning: "驚訝", example: "変身に驚く", exampleTrans: "對變身感到驚訝" },
    { japanese: "恥ずかしい", roman: "hazukashii", meaning: "害羞", example: "恥ずかしい思い", exampleTrans: "害羞的感覺" },
    { japanese: "困る", roman: "komaru", meaning: "困擾", example: "変身で困る", exampleTrans: "因變身而困擾" },
    { japanese: "心配", roman: "shinpai", meaning: "擔心", example: "家族の心配", exampleTrans: "家人的擔心" },
    { japanese: "安心", roman: "anshin", meaning: "安心", example: "安心の表情", exampleTrans: "安心的表情" },
    { japanese: "緊張", roman: "kinchou", meaning: "緊張", example: "試合で緊張", exampleTrans: "在比賽中緊張" },
    { japanese: "リラックス", roman: "rirakkusu", meaning: "放鬆", example: "リラックスする", exampleTrans: "放鬆" },

    // 戀愛相關
    { japanese: "恋", roman: "koi", meaning: "戀愛", example: "恋の気持ち", exampleTrans: "戀愛的心情" },
    { japanese: "愛", roman: "ai", meaning: "愛", example: "愛の告白", exampleTrans: "愛的告白" },
    { japanese: "告白", roman: "kokuhaku", meaning: "告白", example: "告白する勇気", exampleTrans: "告白的勇氣" },
    { japanese: "デート", roman: "deeto", meaning: "約會", example: "デートの約束", exampleTrans: "約會的約定" },
    { japanese: "キス", roman: "kisu", meaning: "親吻", example: "キスシーン", exampleTrans: "親吻場景" },
    { japanese: "抱擁", roman: "houyou", meaning: "擁抱", example: "抱擁する", exampleTrans: "擁抱" },
    { japanese: "手をつなぐ", roman: "te wo tsunagu", meaning: "牽手", example: "手をつないで歩く", exampleTrans: "牽手走路" },
    { japanese: "肩を組む", roman: "kata wo kumu", meaning: "搭肩", example: "肩を組んで歩く", exampleTrans: "搭肩走路" },
    { japanese: "目を見る", roman: "me wo miru", meaning: "對視", example: "目を見つめる", exampleTrans: "凝視" },
    { japanese: "微笑む", roman: "hohoemu", meaning: "微笑", example: "優しく微笑む", exampleTrans: "溫柔地微笑" },

    // 特殊用語
    { japanese: "らんま", roman: "ranma", meaning: "亂馬", example: "らんまの世界", exampleTrans: "亂馬的世界" },
    { japanese: "変身", roman: "henshin", meaning: "變身", example: "変身の秘密", exampleTrans: "變身的秘密" },
    { japanese: "呪泉", roman: "jusen", meaning: "詛咒溫泉", example: "呪泉の力", exampleTrans: "詛咒溫泉的力量" },
    { japanese: "格闘", roman: "kakutou", meaning: "格鬥", example: "格闘の技", exampleTrans: "格鬥的招式" },
    { japanese: "武術", roman: "bujutsu", meaning: "武術", example: "武術の道", exampleTrans: "武術之道" },
    { japanese: "道場", roman: "doujou", meaning: "道場", example: "道場の精神", exampleTrans: "道場的精神" },
    { japanese: "修行", roman: "shugyou", meaning: "修行", example: "修行の成果", exampleTrans: "修行的成果" },
    { japanese: "試合", roman: "shiai", meaning: "比賽", example: "試合の結果", exampleTrans: "比賽的結果" },
    { japanese: "必殺技", roman: "hissatsu waza", meaning: "必殺技", example: "必殺技の威力", exampleTrans: "必殺技的威力" },
    { japanese: "奥義", roman: "ougi", meaning: "奧義", example: "奥義の伝授", exampleTrans: "奧義的傳授" },

    // ============================================================================
    // ハンター×ハンター（獵人×獵人）相關詞彙
    // ============================================================================
    
    // 主要角色
    { japanese: "ゴン・フリークス", roman: "gon furiikusu", meaning: "小傑·富力士", example: "ゴンの冒険", exampleTrans: "小傑的冒險" },
    { japanese: "キルア・ゾルディック", roman: "kirua zorudikku", meaning: "奇犽·揍敵客", example: "キルアの友情", exampleTrans: "奇犽的友情" },
    { japanese: "クラピカ", roman: "kurapika", meaning: "酷拉皮卡", example: "クラピカの復讐", exampleTrans: "酷拉皮卡的復仇" },
    { japanese: "レオリオ", roman: "reorio", meaning: "雷歐力", example: "レオリオの医者", exampleTrans: "雷歐力的醫生" },
    { japanese: "ヒソカ", roman: "hisoka", meaning: "西索", example: "ヒソカの戦い", exampleTrans: "西索的戰鬥" },
    { japanese: "イルミ・ゾルディック", roman: "irumi zorudikku", meaning: "伊路米·揍敵客", example: "イルミの暗殺", exampleTrans: "伊路米的暗殺" },
    { japanese: "ミルキ・ゾルディック", roman: "miruki zorudikku", meaning: "糜稽·揍敵客", example: "ミルキの技術", exampleTrans: "糜稽的技術" },
    { japanese: "カイト", roman: "kaito", meaning: "凱特", example: "カイトの指導", exampleTrans: "凱特的指導" },
    { japanese: "ビスケ", roman: "bisuke", meaning: "比司吉", example: "ビスケの修行", exampleTrans: "比司吉的修行" },
    { japanese: "ネテロ", roman: "netero", meaning: "尼特羅", example: "ネテロの会長", exampleTrans: "尼特羅會長" },

    // 重要角色
    { japanese: "ジン・フリークス", roman: "jin furiikusu", meaning: "金·富力士", example: "ジンの探索", exampleTrans: "金的探索" },
    { japanese: "ミト・フリークス", roman: "mito furiikusu", meaning: "米特·富力士", example: "ミトの愛情", exampleTrans: "米特的愛" },
    { japanese: "アバン", roman: "aban", meaning: "阿班", example: "アバンの店", exampleTrans: "阿班的店" },
    { japanese: "サトツ", roman: "satotsu", meaning: "薩托茲", example: "サトツの試験", exampleTrans: "薩托茲的考試" },
    { japanese: "メンタ", roman: "menta", meaning: "門塔", example: "メンタの審査", exampleTrans: "門塔的審查" },
    { japanese: "リッパー", roman: "rippaa", meaning: "里帕", example: "リッパーの試験", exampleTrans: "里帕的考試" },
    { japanese: "トノパ", roman: "tonopa", meaning: "東巴", example: "トノパの策略", exampleTrans: "東巴的策略" },
    { japanese: "ハンゾー", roman: "hanzou", meaning: "半藏", example: "ハンゾーの忍術", exampleTrans: "半藏的忍術" },
    { japanese: "ポン", roman: "pon", meaning: "彭絲", example: "ポンの料理", exampleTrans: "彭絲的料理" },
    { japanese: "ボドロ", roman: "bodoro", meaning: "波德羅", example: "ボドロの力", exampleTrans: "波德羅的力量" },

    // 獵人相關
    { japanese: "ハンター", roman: "hantaa", meaning: "獵人", example: "プロハンター", exampleTrans: "職業獵人" },
    { japanese: "ハンター試験", roman: "hantaa shiken", meaning: "獵人考試", example: "ハンター試験に合格", exampleTrans: "通過獵人考試" },
    { japanese: "ハンター協会", roman: "hantaa kyoukai", meaning: "獵人協會", example: "ハンター協会の会員", exampleTrans: "獵人協會會員" },
    { japanese: "プロハンター", roman: "puro hantaa", meaning: "職業獵人", example: "プロハンターの仕事", exampleTrans: "職業獵人的工作" },
    { japanese: "ハンターライセンス", roman: "hantaa raisensu", meaning: "獵人執照", example: "ハンターライセンスを取得", exampleTrans: "取得獵人執照" },
    { japanese: "ハンターの星", roman: "hantaa no hoshi", meaning: "獵人星", example: "ハンターの星の意味", exampleTrans: "獵人星的意義" },
    { japanese: "ハンターの道", roman: "hantaa no michi", meaning: "獵人之道", example: "ハンターの道を歩む", exampleTrans: "走獵人之道" },
    { japanese: "ハンターの精神", roman: "hantaa no seishin", meaning: "獵人精神", example: "ハンターの精神を持つ", exampleTrans: "擁有獵人精神" },
    { japanese: "ハンターの使命", roman: "hantaa no shimei", meaning: "獵人使命", example: "ハンターの使命を果たす", exampleTrans: "完成獵人使命" },
    { japanese: "ハンターの誇り", roman: "hantaa no hokori", meaning: "獵人驕傲", example: "ハンターの誇りを持つ", exampleTrans: "擁有獵人驕傲" },

    // 念能力
    { japanese: "ネン", roman: "nen", meaning: "念", example: "ネンを覚醒", exampleTrans: "覺醒念" },
    { japanese: "念能力", roman: "nen nouryoku", meaning: "念能力", example: "念能力を習得", exampleTrans: "習得念能力" },
    { japanese: "念の基本", roman: "nen no kihon", meaning: "念的基本", example: "念の基本を学ぶ", exampleTrans: "學習念的基本" },
    { japanese: "念の修行", roman: "nen no shugyou", meaning: "念的修行", example: "念の修行をする", exampleTrans: "進行念的修行" },
    { japanese: "念の制御", roman: "nen no seigyo", meaning: "念的控制", example: "念の制御を学ぶ", exampleTrans: "學習念的控制" },
    { japanese: "念の防御", roman: "nen no bougyo", meaning: "念的防禦", example: "念の防御を身につける", exampleTrans: "掌握念的防禦" },
    { japanese: "念の攻撃", roman: "nen no kougeki", meaning: "念的攻擊", example: "念の攻撃を放つ", exampleTrans: "釋放念的攻擊" },
    { japanese: "念の探知", roman: "nen no tanchi", meaning: "念的探知", example: "念の探知で敵を発見", exampleTrans: "用念的探知發現敵人" },
    { japanese: "念の隠蔽", roman: "nen no inpei", meaning: "念的隱蔽", example: "念の隠蔽で身を隠す", exampleTrans: "用念的隱蔽隱藏自己" },
    { japanese: "念の強化", roman: "nen no kyouka", meaning: "念的強化", example: "念の強化を図る", exampleTrans: "謀求念的強化" },

    // 念系統
    { japanese: "強化系", roman: "kyouka kei", meaning: "強化系", example: "強化系の能力", exampleTrans: "強化系的能力" },
    { japanese: "変化系", roman: "henka kei", meaning: "變化系", example: "変化系の特性", exampleTrans: "變化系的特性" },
    { japanese: "具現化系", roman: "gugenka kei", meaning: "具現化系", example: "具現化系の技", exampleTrans: "具現化系的招式" },
    { japanese: "操作系", roman: "sousa kei", meaning: "操作系", example: "操作系の能力", exampleTrans: "操作系的能力" },
    { japanese: "放出系", roman: "houshutsu kei", meaning: "放出系", example: "放出系の技", exampleTrans: "放出系的招式" },
    { japanese: "特質系", roman: "tokushitsu kei", meaning: "特質系", example: "特質系の能力", exampleTrans: "特質系的能力" },
    { japanese: "念の相性", roman: "nen no aishou", meaning: "念的相性", example: "念の相性を調べる", exampleTrans: "調查念的相性" },
    { japanese: "念の相乗効果", roman: "nen no soujou kouka", meaning: "念的相乘效果", example: "念の相乗効果を活用", exampleTrans: "活用念的相乘效果" },
    { japanese: "念の相殺", roman: "nen no sousai", meaning: "念的相殺", example: "念の相殺が起こる", exampleTrans: "發生念的相殺" },
    { japanese: "念の相性表", roman: "nen no aishou hyou", meaning: "念的相性表", example: "念の相性表を確認", exampleTrans: "確認念的相性表" },

    // 獵人考試
    { japanese: "試験官", roman: "shikenkan", meaning: "考官", example: "試験官の指示", exampleTrans: "考官的指示" },
    { japanese: "試験会場", roman: "shiken kaijou", meaning: "考試會場", example: "試験会場に集合", exampleTrans: "在考試會場集合" },
    { japanese: "試験内容", roman: "shiken naiyou", meaning: "考試內容", example: "試験内容を説明", exampleTrans: "說明考試內容" },
    { japanese: "試験規則", roman: "shiken kisoku", meaning: "考試規則", example: "試験規則を守る", exampleTrans: "遵守考試規則" },
    { japanese: "試験時間", roman: "shiken jikan", meaning: "考試時間", example: "試験時間を確認", exampleTrans: "確認考試時間" },
    { japanese: "試験結果", roman: "shiken kekka", meaning: "考試結果", example: "試験結果を発表", exampleTrans: "發表考試結果" },
    { japanese: "試験対策", roman: "shiken taisaku", meaning: "考試對策", example: "試験対策を練る", exampleTrans: "制定考試對策" },
    { japanese: "試験勉強", roman: "shiken benkyou", meaning: "考試學習", example: "試験勉強をする", exampleTrans: "進行考試學習" },
    { japanese: "試験準備", roman: "shiken junbi", meaning: "考試準備", example: "試験準備を整える", exampleTrans: "做好考試準備" },
    { japanese: "試験当日", roman: "shiken toujitsu", meaning: "考試當天", example: "試験当日の朝", exampleTrans: "考試當天的早晨" },

    // 戰鬥技能
    { japanese: "戦闘", roman: "sentou", meaning: "戰鬥", example: "激しい戦闘", exampleTrans: "激烈的戰鬥" },
    { japanese: "戦闘力", roman: "sentou ryoku", meaning: "戰鬥力", example: "戦闘力を測る", exampleTrans: "測量戰鬥力" },
    { japanese: "戦闘技術", roman: "sentou gijutsu", meaning: "戰鬥技術", example: "戦闘技術を習得", exampleTrans: "習得戰鬥技術" },
    { japanese: "戦闘経験", roman: "sentou keiken", meaning: "戰鬥經驗", example: "戦闘経験を積む", exampleTrans: "累積戰鬥經驗" },
    { japanese: "戦闘スタイル", roman: "sentou sutairu", meaning: "戰鬥風格", example: "独自の戦闘スタイル", exampleTrans: "獨特的戰鬥風格" },
    { japanese: "戦闘本能", roman: "sentou honnou", meaning: "戰鬥本能", example: "戦闘本能を発揮", exampleTrans: "發揮戰鬥本能" },
    { japanese: "戦闘意識", roman: "sentou ishiki", meaning: "戰鬥意識", example: "戦闘意識を高める", exampleTrans: "提高戰鬥意識" },
    { japanese: "戦闘能力", roman: "sentou nouryoku", meaning: "戰鬥能力", example: "戦闘能力を向上", exampleTrans: "提升戰鬥能力" },
    { japanese: "戦闘訓練", roman: "sentou kunren", meaning: "戰鬥訓練", example: "戦闘訓練を受ける", exampleTrans: "接受戰鬥訓練" },
    { japanese: "戦闘準備", roman: "sentou junbi", meaning: "戰鬥準備", example: "戦闘準備を整える", exampleTrans: "做好戰鬥準備" },

    // 特殊能力
    { japanese: "特殊能力", roman: "tokushu nouryoku", meaning: "特殊能力", example: "特殊能力を発現", exampleTrans: "覺醒特殊能力" },
    { japanese: "能力開発", roman: "nouryoku kaihatsu", meaning: "能力開發", example: "能力開発を進める", exampleTrans: "推進能力開發" },
    { japanese: "能力向上", roman: "nouryoku koujou", meaning: "能力提升", example: "能力向上を図る", exampleTrans: "謀求能力提升" },
    { japanese: "能力制限", roman: "nouryoku seigen", meaning: "能力限制", example: "能力制限を設ける", exampleTrans: "設置能力限制" },
    { japanese: "能力相性", roman: "nouryoku aishou", meaning: "能力相性", example: "能力相性を調べる", exampleTrans: "調查能力相性" },
    { japanese: "能力習得", roman: "nouryoku shuutoku", meaning: "能力習得", example: "能力習得に励む", exampleTrans: "努力習得能力" },
    { japanese: "能力活用", roman: "nouryoku katsuyou", meaning: "能力活用", example: "能力活用を図る", exampleTrans: "謀求能力活用" },
    { japanese: "能力進化", roman: "nouryoku shinka", meaning: "能力進化", example: "能力進化を遂げる", exampleTrans: "實現能力進化" },
    { japanese: "能力融合", roman: "nouryoku yuugou", meaning: "能力融合", example: "能力融合を試みる", exampleTrans: "嘗試能力融合" },
    { japanese: "能力継承", roman: "nouryoku keishou", meaning: "能力繼承", example: "能力継承を行う", exampleTrans: "進行能力繼承" },

    // 世界觀設定
    { japanese: "暗黒大陸", roman: "ankoku tairiku", meaning: "暗黑大陸", example: "暗黒大陸への旅", exampleTrans: "前往暗黑大陸的旅程" },
    { japanese: "新世界", roman: "shin sekai", meaning: "新世界", example: "新世界の探索", exampleTrans: "探索新世界" },
    { japanese: "未知の地", roman: "michi no chi", meaning: "未知之地", example: "未知の地を冒険", exampleTrans: "在未知之地冒險" },
    { japanese: "危険地帯", roman: "kiken chitai", meaning: "危險地帶", example: "危険地帯を突破", exampleTrans: "突破危險地帶" },
    { japanese: "秘境", roman: "hikyou", meaning: "秘境", example: "秘境を発見", exampleTrans: "發現秘境" },
    { japanese: "遺跡", roman: "iseki", meaning: "遺跡", example: "古代遺跡を調査", exampleTrans: "調查古代遺跡" },
    { japanese: "迷宮", roman: "meikyuu", meaning: "迷宮", example: "迷宮を攻略", exampleTrans: "攻略迷宮" },
    { japanese: "地下世界", roman: "chika sekai", meaning: "地下世界", example: "地下世界を探索", exampleTrans: "探索地下世界" },
    { japanese: "異世界", roman: "isekai", meaning: "異世界", example: "異世界への扉", exampleTrans: "通往異世界的門" },
    { japanese: "時空の歪み", roman: "jikuu no yugami", meaning: "時空的扭曲", example: "時空の歪みを利用", exampleTrans: "利用時空的扭曲" },

    // 特殊用語
    { japanese: "ハンター", roman: "hantaa", meaning: "獵人", example: "ハンターの世界", exampleTrans: "獵人的世界" },
    { japanese: "ネン", roman: "nen", meaning: "念", example: "ネンの奥義", exampleTrans: "念的奧義" },
    { japanese: "念能力", roman: "nen nouryoku", meaning: "念能力", example: "念能力の真髄", exampleTrans: "念能力的真髓" },
    { japanese: "ハンター試験", roman: "hantaa shiken", meaning: "獵人考試", example: "ハンター試験の真実", exampleTrans: "獵人考試的真相" },
    { japanese: "暗黒大陸", roman: "ankoku tairiku", meaning: "暗黑大陸", example: "暗黒大陸の秘密", exampleTrans: "暗黑大陸的秘密" },
    { japanese: "念の修行", roman: "nen no shugyou", meaning: "念的修行", example: "念の修行の成果", exampleTrans: "念修行的成果" },
    { japanese: "戦闘技術", roman: "sentou gijutsu", meaning: "戰鬥技術", example: "戦闘技術の向上", exampleTrans: "戰鬥技術的提升" },
    { japanese: "特殊能力", roman: "tokushu nouryoku", meaning: "特殊能力", example: "特殊能力の開発", exampleTrans: "特殊能力的開發" },
    { japanese: "ハンターの道", roman: "hantaa no michi", meaning: "獵人之道", example: "ハンターの道の真髄", exampleTrans: "獵人之道的真髓" },
    { japanese: "念の真髄", roman: "nen no shinzui", meaning: "念的真髓", example: "念の真髄を理解", exampleTrans: "理解念的真髓" },

    // ============================================================================
    // ワンピース（航海王）相關詞彙
    // ============================================================================

    // 主要角色
    { japanese: "モンキー・D・ルフィ", roman: "monki dii rufi", meaning: "蒙其·D·魯夫", example: "ルフィの冒険", exampleTrans: "魯夫的冒險" },
    { japanese: "ロロノア・ゾロ", roman: "roronoa zoro", meaning: "羅羅亞·索隆", example: "ゾロの剣術", exampleTrans: "索隆的劍術" },
    { japanese: "ナミ", roman: "nami", meaning: "娜美", example: "ナミの航海術", exampleTrans: "娜美的航海術" },
    { japanese: "ウソップ", roman: "usoppu", meaning: "騙人布", example: "ウソップの狙撃", exampleTrans: "騙人布的狙擊" },
    { japanese: "サンジ", roman: "sanji", meaning: "香吉士", example: "サンジの料理", exampleTrans: "香吉士的料理" },
    { japanese: "トニートニー・チョッパー", roman: "toni toni choppaa", meaning: "多尼多尼·喬巴", example: "チョッパーの医術", exampleTrans: "喬巴的醫術" },
    { japanese: "ニコ・ロビン", roman: "niko robin", meaning: "妮可·羅賓", example: "ロビンの考古学", exampleTrans: "羅賓的考古學" },
    { japanese: "フランキー", roman: "furankii", meaning: "佛朗基", example: "フランキーの造船", exampleTrans: "佛朗基的造船" },
    { japanese: "ブルック", roman: "burukku", meaning: "布魯克", example: "ブルックの音楽", exampleTrans: "布魯克的音樂" },
    { japanese: "ジンベエ", roman: "jinbee", meaning: "吉貝爾", example: "ジンベエの魚人空手", exampleTrans: "吉貝爾的魚人空手" },

    // 重要角色
    { japanese: "ゴール・D・ロジャー", roman: "gooru dii rojaa", meaning: "哥爾·D·羅傑", example: "海賊王ロジャー", exampleTrans: "海賊王羅傑" },
    { japanese: "エドワード・ニューゲート", roman: "edowado nyuugeito", meaning: "愛德華·紐蓋特", example: "白ひげの伝説", exampleTrans: "白鬍子的傳說" },
    { japanese: "シャンクス", roman: "shankusu", meaning: "香克斯", example: "シャンクスの威厳", exampleTrans: "香克斯的威嚴" },
    { japanese: "マーシャル・D・ティーチ", roman: "maasharu dii tiichi", meaning: "馬歇爾·D·汀奇", example: "黒ひげの野望", exampleTrans: "黑鬍子的野心" },
    { japanese: "ドンキホーテ・ドフラミンゴ", roman: "donkihote dofuramingo", meaning: "唐吉訶德·多佛朗明哥", example: "ドフラミンゴの支配", exampleTrans: "多佛朗明哥的統治" },
    { japanese: "カイドウ", roman: "kaidou", meaning: "凱多", example: "カイドウの最強", exampleTrans: "凱多的最強" },
    { japanese: "ビッグ・マム", roman: "biggu mamu", meaning: "大媽", example: "ビッグ・マムの恐怖", exampleTrans: "大媽的恐怖" },
    { japanese: "モンキー・D・ガープ", roman: "monki dii gaapu", meaning: "蒙其·D·卡普", example: "海軍英雄ガープ", exampleTrans: "海軍英雄卡普" },
    { japanese: "モンキー・D・ドラゴン", roman: "monki dii doragon", meaning: "蒙其·D·龍", example: "革命軍ドラゴン", exampleTrans: "革命軍龍" },
    { japanese: "サボ", roman: "sabo", meaning: "薩波", example: "サボの革命", exampleTrans: "薩波的革命" },

    // 海賊相關
    { japanese: "海賊", roman: "kaizoku", meaning: "海賊", example: "海賊の冒険", exampleTrans: "海賊的冒險" },
    { japanese: "海賊団", roman: "kaizoku dan", meaning: "海賊團", example: "海賊団の結成", exampleTrans: "海賊團的結成" },
    { japanese: "海賊旗", roman: "kaizoku ki", meaning: "海賊旗", example: "海賊旗を掲げる", exampleTrans: "升起海賊旗" },
    { japanese: "海賊船", roman: "kaizoku sen", meaning: "海賊船", example: "海賊船の修理", exampleTrans: "海賊船的修理" },
    { japanese: "海賊王", roman: "kaizoku ou", meaning: "海賊王", example: "海賊王を目指す", exampleTrans: "以海賊王為目標" },
    { japanese: "海賊同盟", roman: "kaizoku doumei", meaning: "海賊同盟", example: "海賊同盟を結ぶ", exampleTrans: "結成海賊同盟" },
    { japanese: "海賊の掟", roman: "kaizoku no okite", meaning: "海賊的規矩", example: "海賊の掟を守る", exampleTrans: "遵守海賊的規矩" },
    { japanese: "海賊の自由", roman: "kaizoku no jiyuu", meaning: "海賊的自由", example: "海賊の自由を求める", exampleTrans: "追求海賊的自由" },
    { japanese: "海賊の冒険", roman: "kaizoku no bouken", meaning: "海賊的冒險", example: "海賊の冒険を楽しむ", exampleTrans: "享受海賊的冒險" },
    { japanese: "海賊の夢", roman: "kaizoku no yume", meaning: "海賊的夢想", example: "海賊の夢を追う", exampleTrans: "追逐海賊的夢想" },

    // 悪魔の実
    { japanese: "悪魔の実", roman: "akuma no mi", meaning: "惡魔果實", example: "悪魔の実を食べる", exampleTrans: "吃下惡魔果實" },
    { japanese: "超人系", roman: "choujin kei", meaning: "超人系", example: "超人系の能力", exampleTrans: "超人系的能力" },
    { japanese: "自然系", roman: "shizen kei", meaning: "自然系", example: "自然系の能力", exampleTrans: "自然系的能力" },
    { japanese: "動物系", roman: "doubutsu kei", meaning: "動物系", example: "動物系の能力", exampleTrans: "動物系的能力" },
    { japanese: "幻獣種", roman: "genjuu shu", meaning: "幻獸種", example: "幻獣種の能力", exampleTrans: "幻獸種的能力" },
    { japanese: "古代種", roman: "kodai shu", meaning: "古代種", example: "古代種の能力", exampleTrans: "古代種的能力" },
    { japanese: "能力者", roman: "nouryoku sha", meaning: "能力者", example: "能力者の戦い", exampleTrans: "能力者的戰鬥" },
    { japanese: "能力覚醒", roman: "nouryoku kakusei", meaning: "能力覚醒", example: "能力覚醒を目指す", exampleTrans: "以能力覺醒為目標" },
    { japanese: "能力開発", roman: "nouryoku kaihatsu", meaning: "能力開發", example: "能力開発を進める", exampleTrans: "推進能力開發" },
    { japanese: "能力相性", roman: "nouryoku aishou", meaning: "能力相性", example: "能力相性を調べる", exampleTrans: "調查能力相性" },

    // 海軍関連
    { japanese: "海軍", roman: "kaigun", meaning: "海軍", example: "海軍の正義", exampleTrans: "海軍的正義" },
    { japanese: "海軍本部", roman: "kaigun honbu", meaning: "海軍本部", example: "海軍本部の指令", exampleTrans: "海軍本部的指令" },
    { japanese: "海軍大将", roman: "kaigun taishou", meaning: "海軍大將", example: "海軍大将の実力", exampleTrans: "海軍大將的實力" },
    { japanese: "海軍中将", roman: "kaigun chuujou", meaning: "海軍中將", example: "海軍中将の任務", exampleTrans: "海軍中將的任務" },
    { japanese: "海軍少将", roman: "kaigun shoushou", meaning: "海軍少將", example: "海軍少将の指揮", exampleTrans: "海軍少將的指揮" },
    { japanese: "海軍兵士", roman: "kaigun heishi", meaning: "海軍士兵", example: "海軍兵士の訓練", exampleTrans: "海軍士兵的訓練" },
    { japanese: "海軍の正義", roman: "kaigun no seigi", meaning: "海軍的正義", example: "海軍の正義を守る", exampleTrans: "守護海軍的正義" },
    { japanese: "海軍の使命", roman: "kaigun no shimei", meaning: "海軍的使命", example: "海軍の使命を果たす", exampleTrans: "完成海軍的使命" },
    { japanese: "海軍の誇り", roman: "kaigun no hokori", meaning: "海軍的驕傲", example: "海軍の誇りを持つ", exampleTrans: "擁有海軍的驕傲" },
    { japanese: "海軍の規律", roman: "kaigun no kiritsu", meaning: "海軍的紀律", example: "海軍の規律を守る", exampleTrans: "遵守海軍的紀律" },

    // 世界政府
    { japanese: "世界政府", roman: "sekai seifu", meaning: "世界政府", example: "世界政府の支配", exampleTrans: "世界政府的統治" },
    { japanese: "五老星", roman: "gorousei", meaning: "五老星", example: "五老星の決定", exampleTrans: "五老星的決定" },
    { japanese: "CP9", roman: "shiipi nain", meaning: "CP9", example: "CP9の任務", exampleTrans: "CP9的任務" },
    { japanese: "CP0", roman: "shiipi zero", meaning: "CP0", example: "CP0の存在", exampleTrans: "CP0的存在" },
    { japanese: "海軍元帥", roman: "kaigun gensui", meaning: "海軍元帥", example: "海軍元帥の権限", exampleTrans: "海軍元帥的權限" },
    { japanese: "政府の陰謀", roman: "seifu no inbou", meaning: "政府的陰謀", example: "政府の陰謀を暴く", exampleTrans: "揭露政府的陰謀" },
    { japanese: "政府の秘密", roman: "seifu no himitsu", meaning: "政府的秘密", example: "政府の秘密を探る", exampleTrans: "探索政府的秘密" },
    { japanese: "政府の圧制", roman: "seifu no assei", meaning: "政府的壓制", example: "政府の圧制に抵抗", exampleTrans: "抵抗政府的壓制" },
    { japanese: "政府の腐敗", roman: "seifu no fuhai", meaning: "政府的腐敗", example: "政府の腐敗を糾弾", exampleTrans: "譴責政府的腐敗" },
    { japanese: "政府の改革", roman: "seifu no kaikaku", meaning: "政府的改革", example: "政府の改革を求める", exampleTrans: "要求政府的改革" },

    // 革命軍
    { japanese: "革命軍", roman: "kakumei gun", meaning: "革命軍", example: "革命軍の活動", exampleTrans: "革命軍的活動" },
    { japanese: "革命", roman: "kakumei", meaning: "革命", example: "革命を起こす", exampleTrans: "發動革命" },
    { japanese: "革命家", roman: "kakumei ka", meaning: "革命家", example: "革命家の思想", exampleTrans: "革命家的思想" },
    { japanese: "革命の火", roman: "kakumei no hi", meaning: "革命之火", example: "革命の火を広げる", exampleTrans: "擴散革命之火" },
    { japanese: "革命の理念", roman: "kakumei no rinen", meaning: "革命的理念", example: "革命の理念を掲げる", exampleTrans: "高舉革命的理念" },
    { japanese: "革命の戦い", roman: "kakumei no tatakai", meaning: "革命的戰鬥", example: "革命の戦いを戦う", exampleTrans: "進行革命的戰鬥" },
    { japanese: "革命の勝利", roman: "kakumei no shouri", meaning: "革命的勝利", example: "革命の勝利を目指す", exampleTrans: "以革命的勝利為目標" },
    { japanese: "革命の未来", roman: "kakumei no mirai", meaning: "革命的未來", example: "革命の未来を築く", exampleTrans: "建設革命的未來" },
    { japanese: "革命の同志", roman: "kakumei no doushi", meaning: "革命的同志", example: "革命の同志と共に", exampleTrans: "與革命的同志一起" },
    { japanese: "革命の精神", roman: "kakumei no seishin", meaning: "革命的精神", example: "革命の精神を持つ", exampleTrans: "擁有革命的精神" },

    // 四皇
    { japanese: "四皇", roman: "yonkou", meaning: "四皇", example: "四皇の一角", exampleTrans: "四皇的一角" },
    { japanese: "白ひげ海賊団", roman: "shirohige kaizoku dan", meaning: "白鬍子海賊團", example: "白ひげ海賊団の威厳", exampleTrans: "白鬍子海賊團的威嚴" },
    { japanese: "ビッグ・マム海賊団", roman: "biggu mamu kaizoku dan", meaning: "大媽海賊團", example: "ビッグ・マム海賊団の恐怖", exampleTrans: "大媽海賊團的恐怖" },
    { japanese: "百獣海賊団", roman: "hyakujuu kaizoku dan", meaning: "百獣海賊團", example: "百獣海賊団の最強", exampleTrans: "百獣海賊團的最強" },
    { japanese: "黒ひげ海賊団", roman: "kurohige kaizoku dan", meaning: "黑鬍子海賊團", example: "黒ひげ海賊団の野望", exampleTrans: "黑鬍子海賊團的野心" },
    { japanese: "四皇の戦い", roman: "yonkou no tatakai", meaning: "四皇的戰鬥", example: "四皇の戦いの激しさ", exampleTrans: "四皇戰鬥的激烈" },
    { japanese: "四皇の勢力", roman: "yonkou no seiryoku", meaning: "四皇的勢力", example: "四皇の勢力の均衡", exampleTrans: "四皇勢力的均衡" },
    { japanese: "四皇の領地", roman: "yonkou no ryouchi", meaning: "四皇的領地", example: "四皇の領地の支配", exampleTrans: "四皇領地的統治" },
    { japanese: "四皇の同盟", roman: "yonkou no doumei", meaning: "四皇的同盟", example: "四皇の同盟の結成", exampleTrans: "四皇同盟的結成" },
    { japanese: "四皇の没落", roman: "yonkou no botsuraku", meaning: "四皇的沒落", example: "四皇の没落の危機", exampleTrans: "四皇沒落的危機" },

    // 新世界
    { japanese: "新世界", roman: "shin sekai", meaning: "新世界", example: "新世界への航海", exampleTrans: "前往新世界的航海" },
    { japanese: "楽園", roman: "rakuen", meaning: "樂園", example: "楽園の冒険", exampleTrans: "樂園的冒險" },
    { japanese: "偉大なる航路", roman: "idai naru kouro", meaning: "偉大航路", example: "偉大なる航路の挑戦", exampleTrans: "偉大航路的挑戰" },
    { japanese: "赤い土の大陸", roman: "akai tsuchi no tairiku", meaning: "紅土大陸", example: "赤い土の大陸の謎", exampleTrans: "紅土大陸的謎團" },
    { japanese: "空島", roman: "sora shima", meaning: "空島", example: "空島の冒険", exampleTrans: "空島的冒險" },
    { japanese: "魚人島", roman: "gyojin tou", meaning: "魚人島", example: "魚人島の平和", exampleTrans: "魚人島的和平" },
    { japanese: "ドレスローザ", roman: "doresuroza", meaning: "德雷斯羅薩", example: "ドレスローザの闘技場", exampleTrans: "德雷斯羅薩的鬥技場" },
    { japanese: "ワノ国", roman: "wano kuni", meaning: "和之國", example: "ワノ国の侍", exampleTrans: "和之國的武士" },
    { japanese: "エルバフ", roman: "erubafu", meaning: "艾爾巴夫", example: "エルバフの巨人", exampleTrans: "艾爾巴夫的巨人" },
    { japanese: "最終島", roman: "saishuu tou", meaning: "最終島", example: "最終島への到達", exampleTrans: "到達最終島" },

    // 特殊用語
    { japanese: "海賊王", roman: "kaizoku ou", meaning: "海賊王", example: "海賊王への道", exampleTrans: "通往海賊王的道路" },
    { japanese: "悪魔の実", roman: "akuma no mi", meaning: "惡魔果實", example: "悪魔の実の力", exampleTrans: "惡魔果實的力量" },
    { japanese: "覇気", roman: "haki", meaning: "霸氣", example: "覇気の覚醒", exampleTrans: "霸氣的覺醒" },
    { japanese: "新世界", roman: "shin sekai", meaning: "新世界", example: "新世界の冒険", exampleTrans: "新世界的冒險" },
    { japanese: "四皇", roman: "yonkou", meaning: "四皇", example: "四皇の戦い", exampleTrans: "四皇的戰鬥" },
    { japanese: "海軍", roman: "kaigun", meaning: "海軍", example: "海軍の正義", exampleTrans: "海軍的正義" },
    { japanese: "革命軍", roman: "kakumei gun", meaning: "革命軍", example: "革命軍の活動", exampleTrans: "革命軍的活動" },
    { japanese: "世界政府", roman: "sekai seifu", meaning: "世界政府", example: "世界政府の支配", exampleTrans: "世界政府的統治" },
    { japanese: "偉大なる航路", roman: "idai naru kouro", meaning: "偉大航路", example: "偉大なる航路の挑戦", exampleTrans: "偉大航路的挑戰" },
    { japanese: "海賊の自由", roman: "kaizoku no jiyuu", meaning: "海賊的自由", example: "海賊の自由を求める", exampleTrans: "追求海賊的自由" }
];

console.log("日語動漫用語已載入: " + japaneseAnimeVocabulary.length + " 個（包含100個哆啦A夢相關單字 + 100個七龍珠相關單字 + 100個亂馬相關單字 + 100個獵人相關單字 + 100個航海王相關單字）");
