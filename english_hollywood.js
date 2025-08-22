// ============================================================================
// 英語單字分類：好萊塢電影台詞
// ============================================================================
// 作者：AI Assistant
// 功能：好萊塢電影相關英語單字
// 內容：50個好萊塢電影台詞單字
// 編碼：UTF8
// ============================================================================

const hollywoodVocabulary = [
    // 基本電影用語
    { english: "blockbuster", phonetic: "/ˈblɒkbʌstə/", meaning: "大片", example: "The movie became a blockbuster hit.", exampleTrans: "這部電影成為票房大片。" },
    { english: "premiere", phonetic: "/ˈpremieə/", meaning: "首映", example: "The film premiere was spectacular.", exampleTrans: "電影首映非常壯觀。" },
    { english: "box office", phonetic: "/bɒks ˈɒfɪs/", meaning: "票房", example: "Box office numbers were impressive.", exampleTrans: "票房數字令人印象深刻。" },
    { english: "sequel", phonetic: "/ˈsiːkwəl/", meaning: "續集", example: "The sequel was even better.", exampleTrans: "續集甚至更好。" },
    { english: "franchise", phonetic: "/ˈfrantʃaɪz/", meaning: "系列", example: "Marvel franchise is very popular.", exampleTrans: "漫威系列非常受歡迎。" },
    
    // 電影製作
    { english: "casting", phonetic: "/ˈkɑːstɪŋ/", meaning: "選角", example: "Casting decisions were announced.", exampleTrans: "選角決定已宣布。" },
    { english: "trailer", phonetic: "/ˈtreɪlə/", meaning: "預告片", example: "The movie trailer went viral.", exampleTrans: "電影預告片瘋傳。" },
    { english: "award", phonetic: "/əˈwɔːd/", meaning: "獎項", example: "The film won several awards.", exampleTrans: "這部電影贏得了幾個獎項。" },
    { english: "director", phonetic: "/dəˈrektə/", meaning: "導演", example: "The director won an Oscar.", exampleTrans: "導演贏得了奧斯卡獎。" },
    { english: "producer", phonetic: "/prəˈdjuːsə/", meaning: "製片人", example: "The producer funded the project.", exampleTrans: "製片人資助了這個項目。" },
    
    // 電影技術
    { english: "screenplay", phonetic: "/ˈskriːnpleɪ/", meaning: "劇本", example: "The screenplay was well-written.", exampleTrans: "劇本寫得很好。" },
    { english: "cinematography", phonetic: "/ˌsɪnəməˈtɒɡrəfi/", meaning: "攝影", example: "The cinematography was beautiful.", exampleTrans: "攝影很美。" },
    { english: "soundtrack", phonetic: "/ˈsaʊndtræk/", meaning: "原聲帶", example: "The soundtrack became popular.", exampleTrans: "原聲帶變得很受歡迎。" },
    { english: "special effects", phonetic: "/ˈspeʃl ɪˈfekts/", meaning: "特效", example: "The special effects were amazing.", exampleTrans: "特效令人驚嘆。" },
    { english: "stunt", phonetic: "/stʌnt/", meaning: "特技", example: "The stunt was dangerous.", exampleTrans: "特技很危險。" },
    
    // 電影活動
    { english: "red carpet", phonetic: "/red ˈkɑːpɪt/", meaning: "紅毯", example: "Stars walked the red carpet.", exampleTrans: "明星們走紅毯。" },
    { english: "press conference", phonetic: "/pres ˈkɒnfərəns/", meaning: "記者會", example: "The press conference was crowded.", exampleTrans: "記者會很擁擠。" },
    { english: "film festival", phonetic: "/fɪlm ˈfestɪvl/", meaning: "電影節", example: "Cannes Film Festival is famous.", exampleTrans: "坎城電影節很有名。" },
    { english: "box office hit", phonetic: "/bɒks ˈɒfɪs hɪt/", meaning: "票房熱門", example: "The movie was a box office hit.", exampleTrans: "這部電影是票房熱門。" },
    { english: "movie star", phonetic: "/ˈmuːvi stɑː/", meaning: "電影明星", example: "She became a famous movie star.", exampleTrans: "她成為了著名的電影明星。" },
    
    // 新增電影類型
    { english: "action movie", phonetic: "/ˈækʃn ˈmuːvi/", meaning: "動作片", example: "Action movies are exciting.", exampleTrans: "動作片很刺激。" },
    { english: "romance", phonetic: "/ˈrəʊmæns/", meaning: "愛情片", example: "Romance films make people cry.", exampleTrans: "愛情片讓人落淚。" },
    { english: "horror", phonetic: "/ˈhɒrə/", meaning: "恐怖片", example: "Horror movies are scary.", exampleTrans: "恐怖片很嚇人。" },
    { english: "thriller", phonetic: "/ˈθrɪlə/", meaning: "驚悚片", example: "The thriller kept me on edge.", exampleTrans: "這部驚悚片讓我緊張不已。" },
    { english: "documentary", phonetic: "/ˌdɒkjʊˈmentri/", meaning: "紀錄片", example: "The documentary was informative.", exampleTrans: "這部紀錄片很有教育意義。" },
    
    // 新增電影角色
    { english: "lead actor", phonetic: "/liːd ˈæktə/", meaning: "男主角", example: "The lead actor was brilliant.", exampleTrans: "男主角表現出色。" },
    { english: "lead actress", phonetic: "/liːd ˈæktrəs/", meaning: "女主角", example: "The lead actress won an award.", exampleTrans: "女主角贏得了獎項。" },
    { english: "supporting role", phonetic: "/səˈpɔːtɪŋ rəʊl/", meaning: "配角", example: "He played a supporting role.", exampleTrans: "他演配角。" },
    { english: "extra", phonetic: "/ˈekstrə/", meaning: "臨時演員", example: "Extras were needed for the crowd scene.", exampleTrans: "群眾場面需要臨時演員。" },
    { english: "stand-in", phonetic: "/ˈstænd ɪn/", meaning: "替身", example: "A stand-in was used for dangerous scenes.", exampleTrans: "危險場面使用替身。" },
    
    // 新增電影技術
    { english: "green screen", phonetic: "/ɡriːn skriːn/", meaning: "綠幕", example: "The green screen was used for special effects.", exampleTrans: "綠幕用於特效。" },
    { english: "motion capture", phonetic: "/ˈməʊʃn ˈkæptʃə/", meaning: "動作捕捉", example: "Motion capture technology is amazing.", exampleTrans: "動作捕捉技術很驚人。" },
    { english: "CGI", phonetic: "/siː dʒiː ˈaɪ/", meaning: "電腦特效", example: "CGI made the movie spectacular.", exampleTrans: "電腦特效讓電影壯觀。" },
    { english: "3D", phonetic: "/θriː diː/", meaning: "3D", example: "3D movies are immersive.", exampleTrans: "3D電影很有沉浸感。" },
    { english: "IMAX", phonetic: "/ˈaɪmæks/", meaning: "IMAX", example: "IMAX provides the best viewing experience.", exampleTrans: "IMAX提供最佳觀影體驗。" },
    
    // 新增電影產業
    { english: "distribution", phonetic: "/ˌdɪstrɪˈbjuːʃn/", meaning: "發行", example: "Movie distribution is complex.", exampleTrans: "電影發行很複雜。" },
    { english: "marketing", phonetic: "/ˈmɑːkɪtɪŋ/", meaning: "行銷", example: "Movie marketing costs millions.", exampleTrans: "電影行銷花費數百萬。" },
    { english: "budget", phonetic: "/ˈbʌdʒɪt/", meaning: "預算", example: "The movie had a huge budget.", exampleTrans: "這部電影預算龐大。" },
    { english: "revenue", phonetic: "/ˈrevənjuː/", meaning: "收入", example: "Movie revenue exceeded expectations.", exampleTrans: "電影收入超出預期。" },
    { english: "profit", phonetic: "/ˈprɒfɪt/", meaning: "利潤", example: "The movie made a huge profit.", exampleTrans: "這部電影獲利豐厚。" },
    
    // 新增電影評價
    { english: "critic", phonetic: "/ˈkrɪtɪk/", meaning: "影評人", example: "Movie critics praised the film.", exampleTrans: "影評人讚揚這部電影。" },
    { english: "review", phonetic: "/rɪˈvjuː/", meaning: "評論", example: "The movie review was positive.", exampleTrans: "電影評論是正面的。" },
    { english: "rating", phonetic: "/ˈreɪtɪŋ/", meaning: "評分", example: "The movie got a high rating.", exampleTrans: "這部電影獲得高分。" },
    { english: "audience", phonetic: "/ˈɔːdiəns/", meaning: "觀眾", example: "The audience loved the movie.", exampleTrans: "觀眾喜歡這部電影。" },
    { english: "fan", phonetic: "/fæn/", meaning: "粉絲", example: "Movie fans are excited.", exampleTrans: "電影粉絲很興奮。" },
    
    // 新增電影體驗
    { english: "theater", phonetic: "/ˈθɪətə/", meaning: "電影院", example: "The theater was packed.", exampleTrans: "電影院爆滿。" },
    { english: "screen", phonetic: "/skriːn/", meaning: "銀幕", example: "The screen was huge.", exampleTrans: "銀幕很大。" },
    { english: "popcorn", phonetic: "/ˈpɒpkɔːn/", meaning: "爆米花", example: "Popcorn is a movie tradition.", exampleTrans: "爆米花是電影傳統。" },
    { english: "ticket", phonetic: "/ˈtɪkɪt/", meaning: "票", example: "Movie tickets are expensive.", exampleTrans: "電影票很貴。" },
    { english: "showtime", phonetic: "/ˈʃəʊtaɪm/", meaning: "放映時間", example: "What's the showtime?", exampleTrans: "放映時間是什麼時候？" },
    
    // 浪漫愛情電影常見單字
    { english: "romance", phonetic: "/ˈrəʊmæns/", meaning: "浪漫", example: "The romance in the movie was beautiful.", exampleTrans: "電影中的浪漫很美。" },
    { english: "love story", phonetic: "/lʌv ˈstɔːri/", meaning: "愛情故事", example: "This is a classic love story.", exampleTrans: "這是一個經典的愛情故事。" },
    { english: "relationship", phonetic: "/rɪˈleɪʃnʃɪp/", meaning: "關係", example: "Their relationship developed slowly.", exampleTrans: "他們的關係發展得很慢。" },
    { english: "chemistry", phonetic: "/ˈkemɪstri/", meaning: "化學反應", example: "The actors had great chemistry.", exampleTrans: "演員們有很好的化學反應。" },
    { english: "passion", phonetic: "/ˈpæʃn/", meaning: "熱情", example: "Their passion was undeniable.", exampleTrans: "他們的熱情是不可否認的。" },
    { english: "heartbreak", phonetic: "/ˈhɑːtbreɪk/", meaning: "心碎", example: "The movie showed real heartbreak.", exampleTrans: "這部電影展現了真正的心碎。" },
    { english: "reconciliation", phonetic: "/ˌrekənsɪliˈeɪʃn/", meaning: "和解", example: "The reconciliation scene was emotional.", exampleTrans: "和解的場景很感人。" },
    { english: "proposal", phonetic: "/prəˈpəʊzl/", meaning: "求婚", example: "The marriage proposal was romantic.", exampleTrans: "求婚很浪漫。" },
    { english: "wedding", phonetic: "/ˈwedɪŋ/", meaning: "婚禮", example: "The wedding scene was beautiful.", exampleTrans: "婚禮場景很美。" },
    { english: "happily ever after", phonetic: "/ˈhæpɪli ˈevər ˈɑːftə/", meaning: "幸福美滿", example: "They lived happily ever after.", exampleTrans: "他們從此過著幸福美滿的生活。" },
    
    // 更多浪漫愛情電影常見單字
    { english: "soulmate", phonetic: "/ˈsəʊlmeɪt/", meaning: "靈魂伴侶", example: "She found her soulmate in the movie.", exampleTrans: "她在電影中找到了她的靈魂伴侶。" },
    { english: "destiny", phonetic: "/ˈdestɪni/", meaning: "命運", example: "It was destiny that brought them together.", exampleTrans: "是命運讓他們相遇。" },
    { english: "fate", phonetic: "/feɪt/", meaning: "緣分", example: "Fate has a way of bringing people together.", exampleTrans: "緣分總有辦法讓人們相遇。" },
    { english: "love at first sight", phonetic: "/lʌv ət fɜːst saɪt/", meaning: "一見鍾情", example: "It was love at first sight for them.", exampleTrans: "他們是一見鍾情。" },
    { english: "crush", phonetic: "/krʌʃ/", meaning: "暗戀", example: "She had a crush on him since high school.", exampleTrans: "她從高中就暗戀他。" },
    { english: "infatuation", phonetic: "/ɪnˌfætʃuˈeɪʃn/", meaning: "迷戀", example: "His infatuation with her was obvious.", exampleTrans: "他對她的迷戀很明顯。" },
    { english: "adoration", phonetic: "/ˌædəˈreɪʃn/", meaning: "愛慕", example: "She looked at him with pure adoration.", exampleTrans: "她用純粹的愛慕看著他。" },
    { english: "devotion", phonetic: "/dɪˈvəʊʃn/", meaning: "奉獻", example: "His devotion to her was unwavering.", exampleTrans: "他對她的奉獻是堅定不移的。" },
    { english: "commitment", phonetic: "/kəˈmɪtmənt/", meaning: "承諾", example: "Their commitment to each other was strong.", exampleTrans: "他們對彼此的承諾很堅定。" },
    { english: "loyalty", phonetic: "/ˈlɔɪəlti/", meaning: "忠誠", example: "Loyalty is the foundation of true love.", exampleTrans: "忠誠是真愛的基礎。" },
    { english: "trust", phonetic: "/trʌst/", meaning: "信任", example: "Trust is essential in any relationship.", exampleTrans: "信任在任何關係中都很重要。" },
    { english: "understanding", phonetic: "/ˌʌndəˈstændɪŋ/", meaning: "理解", example: "Understanding each other deepened their love.", exampleTrans: "理解彼此加深了他們的愛。" },
    { english: "compromise", phonetic: "/ˈkɒmprəmaɪz/", meaning: "妥協", example: "Love requires compromise from both sides.", exampleTrans: "愛需要雙方的妥協。" },
    { english: "forgiveness", phonetic: "/fəˈɡɪvnəs/", meaning: "寬恕", example: "Forgiveness is the key to lasting love.", exampleTrans: "寬恕是持久愛的關鍵。" },
    { english: "second chance", phonetic: "/ˈsekənd tʃɑːns/", meaning: "第二次機會", example: "Love gives us second chances.", exampleTrans: "愛給我們第二次機會。" },
    { english: "new beginning", phonetic: "/njuː bɪˈɡɪnɪŋ/", meaning: "新的開始", example: "Every day is a new beginning in love.", exampleTrans: "在愛中，每一天都是新的開始。" },
    { english: "forever", phonetic: "/fəˈrevə/", meaning: "永遠", example: "I will love you forever.", exampleTrans: "我將永遠愛你。" },
    { english: "eternal", phonetic: "/ɪˈtɜːnl/", meaning: "永恆", example: "Their love was eternal.", exampleTrans: "他們的愛是永恆的。" },
    { english: "unconditional", phonetic: "/ˌʌnkənˈdɪʃənl/", meaning: "無條件的", example: "True love is unconditional.", exampleTrans: "真愛是無條件的。" },
    { english: "pure", phonetic: "/pjʊə/", meaning: "純潔的", example: "Their love was pure and innocent.", exampleTrans: "他們的愛是純潔而天真的。" },
    
    // 恐怖電影常見單字
    { english: "horror", phonetic: "/ˈhɒrə/", meaning: "恐怖", example: "This horror movie is terrifying.", exampleTrans: "這部恐怖電影很嚇人。" },
    { english: "scary", phonetic: "/ˈskeəri/", meaning: "可怕的", example: "The scene was really scary.", exampleTrans: "這個場景真的很可怕。" },
    { english: "terrifying", phonetic: "/ˈterɪfaɪɪŋ/", meaning: "令人恐懼的", example: "The monster was terrifying.", exampleTrans: "這個怪物令人恐懼。" },
    { english: "frightening", phonetic: "/ˈfraɪtnɪŋ/", meaning: "嚇人的", example: "The sound was frightening.", exampleTrans: "這個聲音很嚇人。" },
    { english: "spooky", phonetic: "/ˈspuːki/", meaning: "詭異的", example: "The old house was spooky.", exampleTrans: "這棟老房子很詭異。" },
    { english: "creepy", phonetic: "/ˈkriːpi/", meaning: "令人毛骨悚然的", example: "The doll was creepy.", exampleTrans: "這個娃娃令人毛骨悚然。" },
    { english: "eerie", phonetic: "/ˈɪəri/", meaning: "怪異的", example: "The atmosphere was eerie.", exampleTrans: "氣氛很怪異。" },
    { english: "haunted", phonetic: "/ˈhɔːntɪd/", meaning: "鬧鬼的", example: "The mansion was haunted.", exampleTrans: "這棟豪宅鬧鬼。" },
    { english: "ghost", phonetic: "/ɡəʊst/", meaning: "鬼魂", example: "A ghost appeared in the mirror.", exampleTrans: "鏡子裡出現了一個鬼魂。" },
    { english: "spirit", phonetic: "/ˈspɪrɪt/", meaning: "靈魂", example: "The spirit was restless.", exampleTrans: "這個靈魂不安寧。" },
    { english: "demon", phonetic: "/ˈdiːmən/", meaning: "惡魔", example: "The demon was summoned.", exampleTrans: "惡魔被召喚了。" },
    { english: "monster", phonetic: "/ˈmɒnstə/", meaning: "怪物", example: "The monster was huge.", exampleTrans: "這個怪物很大。" },
    { english: "vampire", phonetic: "/ˈvæmpaɪə/", meaning: "吸血鬼", example: "The vampire was immortal.", exampleTrans: "這個吸血鬼是不死的。" },
    { english: "zombie", phonetic: "/ˈzɒmbi/", meaning: "殭屍", example: "Zombies were everywhere.", exampleTrans: "殭屍到處都是。" },
    { english: "werewolf", phonetic: "/ˈweəwʊlf/", meaning: "狼人", example: "The werewolf transformed at night.", exampleTrans: "狼人在夜晚變身。" },
    { english: "witch", phonetic: "/wɪtʃ/", meaning: "女巫", example: "The witch cast a spell.", exampleTrans: "女巫施了咒語。" },
    { english: "curse", phonetic: "/kɜːs/", meaning: "詛咒", example: "The curse was ancient.", exampleTrans: "這個詛咒很古老。" },
    { english: "nightmare", phonetic: "/ˈnaɪtmeə/", meaning: "惡夢", example: "He had a terrible nightmare.", exampleTrans: "他做了一個可怕的惡夢。" },
    { english: "darkness", phonetic: "/ˈdɑːknəs/", meaning: "黑暗", example: "The darkness was overwhelming.", exampleTrans: "黑暗令人窒息。" },
    { english: "shadow", phonetic: "/ˈʃædəʊ/", meaning: "影子", example: "A shadow moved in the corner.", exampleTrans: "角落裡有個影子在移動。" },
    { english: "fear", phonetic: "/fɪə/", meaning: "恐懼", example: "Fear paralyzed them.", exampleTrans: "恐懼讓他們癱瘓了。" },
    { english: "panic", phonetic: "/ˈpænɪk/", meaning: "恐慌", example: "Panic spread through the crowd.", exampleTrans: "恐慌在人群中蔓延。" },
    { english: "scream", phonetic: "/skriːm/", meaning: "尖叫", example: "Her scream echoed in the hallway.", exampleTrans: "她的尖叫在走廊裡迴盪。" },
    { english: "blood", phonetic: "/blʌd/", meaning: "血", example: "Blood was everywhere.", exampleTrans: "血到處都是。" },
    { english: "death", phonetic: "/deθ/", meaning: "死亡", example: "Death was inevitable.", exampleTrans: "死亡是不可避免的。" },
    { english: "kill", phonetic: "/kɪl/", meaning: "殺害", example: "The killer was still at large.", exampleTrans: "兇手仍然在逃。" },
    
    // 科幻電影常見單字
    { english: "science fiction", phonetic: "/ˈsaɪəns ˈfɪkʃn/", meaning: "科幻", example: "Science fiction movies are popular.", exampleTrans: "科幻電影很受歡迎。" },
    { english: "futuristic", phonetic: "/ˌfjuːtʃəˈrɪstɪk/", meaning: "未來主義的", example: "The city looked futuristic.", exampleTrans: "這座城市看起來很未來主義。" },
    { english: "space", phonetic: "/speɪs/", meaning: "太空", example: "They traveled through space.", exampleTrans: "他們穿越太空旅行。" },
    { english: "galaxy", phonetic: "/ˈɡæləksi/", meaning: "銀河系", example: "The galaxy was vast.", exampleTrans: "銀河系很廣闊。" },
    { english: "planet", phonetic: "/ˈplænɪt/", meaning: "行星", example: "They discovered a new planet.", exampleTrans: "他們發現了一顆新行星。" },
    { english: "alien", phonetic: "/ˈeɪliən/", meaning: "外星人", example: "The alien was friendly.", exampleTrans: "這個外星人很友善。" },
    { english: "spaceship", phonetic: "/ˈspeɪsʃɪp/", meaning: "太空船", example: "The spaceship was huge.", exampleTrans: "這艘太空船很大。" },
    { english: "robot", phonetic: "/ˈrəʊbɒt/", meaning: "機器人", example: "The robot was intelligent.", exampleTrans: "這個機器人很聰明。" },
    { english: "artificial intelligence", phonetic: "/ˌɑːtɪˈfɪʃl ɪnˈtelɪdʒəns/", meaning: "人工智慧", example: "AI became self-aware.", exampleTrans: "人工智慧變得有自我意識。" },
    { english: "cyborg", phonetic: "/ˈsaɪbɔːɡ/", meaning: "生化人", example: "The cyborg was part human.", exampleTrans: "這個生化人部分是人類。" },
    { english: "time travel", phonetic: "/taɪm ˈtrævl/", meaning: "時光旅行", example: "Time travel was possible.", exampleTrans: "時光旅行是可能的。" },
    { english: "dimension", phonetic: "/daɪˈmenʃn/", meaning: "維度", example: "They entered another dimension.", exampleTrans: "他們進入了另一個維度。" },
    { english: "parallel universe", phonetic: "/ˈpærəlel ˈjuːnɪvɜːs/", meaning: "平行宇宙", example: "A parallel universe existed.", exampleTrans: "存在一個平行宇宙。" },
    { english: "teleportation", phonetic: "/ˌtelɪpɔːˈteɪʃn/", meaning: "瞬間移動", example: "Teleportation was invented.", exampleTrans: "瞬間移動被發明了。" },
    { english: "hologram", phonetic: "/ˈhɒləɡræm/", meaning: "全息影像", example: "The hologram looked real.", exampleTrans: "全息影像看起來很真實。" },
    { english: "virtual reality", phonetic: "/ˌvɜːtʃuəl riˈæləti/", meaning: "虛擬實境", example: "VR was immersive.", exampleTrans: "虛擬實境很有沉浸感。" },
    { english: "nanotechnology", phonetic: "/ˌnænəʊtekˈnɒlədʒi/", meaning: "奈米技術", example: "Nanotechnology was revolutionary.", exampleTrans: "奈米技術是革命性的。" },
    { english: "genetic engineering", phonetic: "/dʒɪˈnetɪk ˌendʒɪˈnɪərɪŋ/", meaning: "基因工程", example: "Genetic engineering was advanced.", exampleTrans: "基因工程很先進。" },
    { english: "clone", phonetic: "/kləʊn/", meaning: "複製人", example: "The clone was identical.", exampleTrans: "這個複製人完全一樣。" },
    { english: "mutation", phonetic: "/mjuːˈteɪʃn/", meaning: "突變", example: "The mutation was dangerous.", exampleTrans: "這個突變很危險。" },
    { english: "radiation", phonetic: "/ˌreɪdiˈeɪʃn/", meaning: "輻射", example: "Radiation caused changes.", exampleTrans: "輻射造成了變化。" },
    { english: "energy", phonetic: "/ˈenədʒi/", meaning: "能量", example: "The energy was powerful.", exampleTrans: "這個能量很強大。" },
    { english: "force field", phonetic: "/fɔːs fiːld/", meaning: "力場", example: "The force field protected them.", exampleTrans: "力場保護了他們。" },
    { english: "laser", phonetic: "/ˈleɪzə/", meaning: "雷射", example: "The laser was deadly.", exampleTrans: "這個雷射很致命。" },
    { english: "plasma", phonetic: "/ˈplæzmə/", meaning: "電漿", example: "Plasma weapons were used.", exampleTrans: "使用了電漿武器。" },
    { english: "quantum", phonetic: "/ˈkwɒntəm/", meaning: "量子", example: "Quantum physics was complex.", exampleTrans: "量子物理很複雜。" }
];

console.log("好萊塢電影台詞單字已載入: " + hollywoodVocabulary.length + " 個");
