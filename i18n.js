// 5言語の原稿（Airbnb掲載ページと施設資料をもとに作成）
const AIRBNB_URL = "https://www.airbnb.com/rooms/1772325567415739030?pp=4k9ua6dz&dlid=1lArd5gNiqrhMpUTltunatBZiUw96pjzZECSdAoVRXM";

const T = {
  ja: {
    eyebrow: "NAGOYA · FUSHIMI / SAKAE",
    title: "M's House Sakae 6C",
    lead: "畳の和室と洋室がある、和モダンな2DK（40㎡）を一室まるごと貸切。名古屋駅から地下鉄で1駅、大須や科学館へも歩いて行ける、旅の拠点にちょうどいいお部屋です。",
    reviews: "★ ゲストのレビューを見る",
    revH: "ゲストのレビュー", revNote: "Airbnbに寄せられたレビューから一部を抜粋しています。",
    rev1: "伏見駅から近く、名古屋駅や栄へのアクセスも良いので、観光の拠点としてとても便利でした！ お部屋は清潔で、和室と洋室があり、家族4人でも快適に過ごせました。キッチンやアメニティなど必要なものも揃っていて、自宅のようにくつろげました。", rev1by: "Ichiroさん・家族4人で宿泊（2026年10月）",
    rev2: "必要なものがほぼすべて揃っていて、少人数の家族でまるで自宅のように快適に過ごせました。全体的に清潔で、照明が温かく心地よい雰囲気でした。ホストの方は親切で、旅行中ずっとサポートしてくださいました。", rev2by: "Hwanjuさん（2026年10月・翻訳）",
    revAll: "Airbnbでレビューをすべて見る",
    superhost: "スーパーホスト",
    book: "Airbnbで空室を見る",
    bookShort: "予約する",
    stickyT: "最大7名・2DK貸切",
    h1t: "最大7名・ベッド5台", h1d: "2寝室＋布団1組。3〜5名ならゆったり",
    h2t: "伏見駅 徒歩8分", h2d: "名古屋駅へ地下鉄で約3分、栄へ約2分",
    h3t: "引き戸でつながる2部屋", h3d: "開ければみんなで、閉めれば別々に",
    h4t: "セルフチェックイン", h4d: "キーボックスで到着時間を気にせず",
    aboutH: "暮らすように泊まる、和モダンの2DK",
    aboutP1: "引き戸を開ければみんなでくつろげて、閉めれば2部屋に分かれて休めます。朝はダイニングでコーヒーを、夜は洋室と畳の和室に分かれてゆっくりと。ご家族やご友人同士でも気兼ねなく過ごせる間取りです。",
    aboutP2: "歴史ある御園通り沿い。御園座、白川公園、名古屋市科学館、大須観音も徒歩圏内です。繁華街に近いのに、夜は静かに過ごせます。バンテリンドーム ナゴヤでのライブ遠征や、ジブリパーク・白川郷・伊勢神宮への日帰り旅の拠点にもどうぞ。",
    roomsH: "お部屋のご紹介",
    r1t: "和室（畳）", r1b: "ダブル1台＋シングル1台", r1d: "木のルーバーのヘッドボードに間接照明。エアコン、ナイトテーブル、姿見、壁掛けフック。押し入れにスーツケースをしまえます。",
    r2t: "洋室", r2b: "シングル1台＋ソファベッド2台＋布団1組", r2d: "丸いローテーブルとプーフのくつろぎスペース。テレビ（地上波）とエアコン付き。夜はソファがベッドになります。",
    r3t: "ダイニングキッチン", r3b: "丸テーブル・チェア4脚＋スツール", r3d: "IHコンロ、電子レンジ、冷蔵庫、電気ケトル、調理器具と人数分の食器。コーヒーミルとドリッパーもあります（豆はお持ちください）。",
    r4t: "水まわり", r4b: "バス・トイレ別", r4d: "浴槽つきの浴室（洗面台は浴室内）。シャンプー・コンディショナー・ボディソープ、ドライヤー。トイレは温水洗浄便座付き。",
    planH: "間取り",
    planP: "2DK・40㎡。6階のお部屋まではエレベーターで上がれます。",
    sleep: ["和室：ダブルベッド1・シングルベッド1", "洋室：シングルベッド1・ソファベッド2", "布団1組", "定員 最大7名（3〜5名がおすすめ）"],
    galleryH: "ギャラリー",
    amenH: "設備・アメニティ",
    amen: [
      ["キッチン・ダイニング", ["IHクッキングヒーター", "電子レンジ・冷蔵庫（冷凍室つき）", "電気ケトル・トースター", "鍋・フライパン・調味料（油・塩・こしょう）", "人数分の食器・カトラリー・箸・ワイングラス", "コーヒーミル・ドリッパー"]],
      ["バス・ランドリー", ["浴槽つきバスルーム", "シャンプー・コンディショナー・ボディソープ", "ドライヤー", "温水洗浄便座", "洗濯機（乾燥機能なし）・洗剤", "物干しスタンド・ハンガー・アイロン"]],
      ["寝室・リビング", ["タオル・シーツ類", "予備の枕と毛布", "遮光カーテン", "テレビ（地上波）", "押し入れ収納", "姿見・丸鏡"]],
      ["快適・安心", ["無料Wi-Fi", "エアコン（各部屋）・サーキュレーター", "電源タップ・充電ケーブル", "ベビーチェア・子ども用食器", "エレベーター", "キーボックスでセルフチェックイン", "火災報知器"]]
    ],
    accessH: "アクセス",
    access: ["地下鉄鶴舞線「大須観音」駅 徒歩約7分", "地下鉄東山線・鶴舞線「伏見」駅 徒歩約8分", "名古屋駅へは伏見駅から東山線で1駅（約3分）、タクシーなら約6分", "専用駐車場はありません。徒歩圏に24時間のコインパーキングが複数あります"],
    nearH: "周辺スポット（徒歩）",
    near: ["御園座 約7分", "白川公園・名古屋市科学館 約8分", "名古屋市美術館 約10分", "大須観音 約10分", "大須商店街 約16分"],
    map: "Googleマップで開く",
    liveLink: "🎤 ライブ遠征ガイドを見る",
    capGate: "入口は黒いアーチ門。「エムズハウス栄」の表示が目印です。",
    capBuilding: "1階に店舗が入るマンションです。",
    rulesH: "ハウスルール",
    rules: ["チェックイン 16:00以降／チェックアウト 10:00", "日本の法律により、宿泊者全員の事前登録が必要です", "玄関で靴を脱いでお上がりください。畳の上にはスーツケースを置かないでください", "マンションの一室です。21:00〜翌7:00は特にお静かに", "全面禁煙（電子タバコ含む）・パーティー禁止・ペット不可", "ご予約人数以外の方の立ち入り・宿泊はご遠慮ください", "チェックアウト時は食器を洗い、窓を閉めてエアコンをお切りください"],
    faqH: "よくあるご質問",
    faq: [["何名まで泊まれますか？", "最大7名です。ベッド5台（うちソファベッド2台）と布団1組をご用意しています。ゆったり過ごすなら3〜5名がおすすめです。"], ["小さな子ども連れでも大丈夫？", "ベビーチェアとお子さま用の食器があります。2歳未満のお子さまは宿泊料金無料ですが、宿泊人数には含めてください。"], ["チェックインの方法は？", "キーボックスによるセルフチェックインです。宿泊者全員の登録完了後、到着日に暗証番号と入り方をお送りします。"], ["チェックイン前に荷物を置けますか？", "12:00以降であれば、チェックイン前にご自身でお荷物をお部屋に置いていただけます。清掃中の場合がありますので、あらかじめご了承ください。"], ["アーリーチェックイン・レイトチェックアウトは？", "レイトチェックアウトはお受けしていません。アーリーチェックインは、当日の清掃が早く終わった場合にご案内できることがあります。"]],
    ctaH: "名古屋の旅は、M's House Sakaeで。",
    capDiningView: "ダイニングから、和室とリビングを見通して。", capNight: "夜のリビング。コーヒーを淹れて、今日の話を。", capCoffee: "コーヒーの道具はひと通りそろっています。",
    capLiving: "みんなで集まれるリビング。", capTable: "丸テーブルから、和室とリビングまで見通せます。", capBed: "和室のベッドは木の格子のヘッドボード。", capSliding: "引き戸を閉じれば別々の寝室に。", capBedDetail: "枕元のしつらえ。壁の枝ものが和のアクセントに。", capKitchen: "IHクッキングヒーターのキッチン。", capCookware: "鍋・フライパン・包丁など、調理器具がひと通り。", capTableware: "白い食器とカトラリー、箸も人数分。", capBaby: "ベビーチェアと子ども用の食器。"
  },

  en: {
    eyebrow: "NAGOYA · FUSHIMI / SAKAE",
    title: "M's House Sakae 6C",
    lead: "A Japanese-modern 2-bedroom apartment (40 m²) with a tatami room, all to yourselves. One subway stop from Nagoya Station and within walking distance of Osu and the Science Museum.",
    reviews: "★ Read guest reviews",
    revH: "Guest reviews", revNote: "Excerpts from reviews on Airbnb.",
    rev1: "Close to Fushimi Station with easy access to Nagoya Station and Sakae — a very convenient base for sightseeing! The apartment was clean, with a tatami room and a Western room, so our family of four was comfortable. The kitchen and amenities had everything we needed; it felt like home.", rev1by: "Ichiro · stayed with family of 4 (Oct 2026, translated)",
    rev2: "Almost everything we needed was there, so our small family felt right at home. Clean throughout, with warm lighting that made it cozy. The host was kind and responsive and supported us throughout our trip.", rev2by: "Hwanju (Oct 2026, translated)",
    revAll: "Read all reviews on Airbnb",
    superhost: "Superhost",
    book: "Check availability on Airbnb",
    bookShort: "Book",
    stickyT: "Up to 7 guests · Entire 2DK",
    h1t: "Up to 7 guests · 5 beds", h1d: "2 bedrooms + 1 futon. Most comfortable for 3–5",
    h2t: "8 min walk to Fushimi Stn.", h2d: "Nagoya Station ~3 min, Sakae ~2 min by subway",
    h3t: "Two rooms, one sliding door", h3d: "Open it to gather, close it for privacy",
    h4t: "Self check-in", h4d: "Key box — arrive at your own pace",
    aboutH: "A Japanese-modern home in the city",
    aboutP1: "Slide the doors open to spend time together, or close them to sleep in two separate rooms. Coffee in the dining room in the morning, then a quiet night in the Western room and the tatami room. A layout that works for families and groups of friends.",
    aboutP2: "On historic Misono-dori street, with the Misonoza theater, Shirakawa Park, Nagoya City Science Museum and Osu Kannon all within walking distance. Close to the city center yet quiet at night. A great base for concerts at Vantelin Dome Nagoya and day trips to Ghibli Park, Shirakawa-go or Ise Jingu.",
    roomsH: "The rooms",
    r1t: "Tatami room", r1b: "1 double + 1 single bed", r1d: "Wooden louver headboard with soft indirect lighting. Air conditioning, nightstand, full-length mirror and wall hooks. Closet space for suitcases.",
    r2t: "Western room", r2b: "1 single + 2 sofa beds + 1 futon", r2d: "Lounge corner with round coffee tables and poufs. TV (Japanese channels) and air conditioning. The sofas turn into beds at night.",
    r3t: "Dining kitchen", r3b: "Round table, 4 chairs + stools", r3d: "IH cooktop, microwave, fridge, electric kettle, cookware and tableware for everyone. Coffee grinder and dripper included (please bring your own beans).",
    r4t: "Bath & toilet", r4b: "Separate bath and toilet", r4d: "Bathroom with a bathtub (washbasin inside). Shampoo, conditioner, body soap and hair dryer. Heated bidet toilet.",
    planH: "Floor plan",
    planP: "2DK, 40 m², on the 6th floor with elevator access.",
    sleep: ["Tatami room: 1 double, 1 single", "Western room: 1 single, 2 sofa beds", "1 futon set", "Up to 7 guests (3–5 recommended)"],
    galleryH: "Gallery",
    amenH: "Amenities",
    amen: [
      ["Kitchen & dining", ["IH cooktop", "Microwave, fridge with freezer", "Electric kettle, toaster", "Pots, pans, oil, salt and pepper", "Tableware, cutlery, chopsticks, wine glasses", "Coffee grinder and dripper"]],
      ["Bath & laundry", ["Bathtub", "Shampoo, conditioner, body soap", "Hair dryer", "Heated bidet toilet", "Washing machine (no dryer), detergent", "Drying rack, hangers, iron"]],
      ["Bedrooms & living", ["Towels and bed linen", "Extra pillows and blankets", "Blackout curtains", "TV", "Closet storage", "Full-length and round mirrors"]],
      ["Comfort & safety", ["Free Wi-Fi", "Air conditioning in each room, circulator fan", "Power strip and charging cables", "Baby chair and kids' tableware", "Elevator", "Self check-in with key box", "Smoke alarm"]]
    ],
    accessH: "Getting here",
    access: ["7 min walk from Osu Kannon Station (Tsurumai Line)", "8 min walk from Fushimi Station (Higashiyama / Tsurumai Lines)", "Nagoya Station: 1 stop from Fushimi on the Higashiyama Line (~3 min), or ~6 min by taxi", "No on-site parking. Several 24-hour coin parking lots nearby"],
    nearH: "Nearby (on foot)",
    near: ["Misonoza Theater ~7 min", "Shirakawa Park & Nagoya City Science Museum ~8 min", "Nagoya City Art Museum ~10 min", "Osu Kannon ~10 min", "Osu Shopping Street ~16 min"],
    map: "Open in Google Maps",
    liveLink: "🎤 Concert trip guide",
    capGate: "Look for the black arch gate marked \"エムズハウス栄\".",
    capBuilding: "A residential building with shops on the ground floor.",
    rulesH: "House rules",
    rules: ["Check-in from 16:00 / check-out by 10:00", "Japanese law requires every guest to register before arrival", "Please take off your shoes at the entrance, and keep suitcases off the tatami", "This is a residential building — please keep quiet, especially 21:00–7:00", "No smoking (incl. e-cigarettes), no parties, no pets", "Only registered guests may enter or stay", "At check-out, please wash the dishes, close the windows and turn off the AC"],
    faqH: "FAQ",
    faq: [["How many people can stay?", "Up to 7 guests, with 5 beds (including 2 sofa beds) and 1 futon. 3–5 guests is the most comfortable."], ["Is it good for small children?", "Yes — we have a baby chair and kids' tableware. Children under 2 stay free, but please include them in the guest count."], ["How do I check in?", "Self check-in with a key box. Once all guests have registered, we send the code and instructions on your arrival day."], ["Can I drop off my luggage before check-in?", "Yes — from 12:00 you can leave your luggage in the room yourself before check-in. Please note that cleaning may still be in progress."], ["Early check-in or late check-out?", "Late check-out isn't available. Early check-in may be possible if cleaning finishes early that day."]],
    ctaH: "Make M's House Sakae your home in Nagoya.",
    capDiningView: "From the dining room, looking through to the tatami room and living area.", capNight: "The living room at night.", capCoffee: "Everything you need for a good cup of coffee.",
    capLiving: "A living room for everyone.", capTable: "From the round table you can see into every room.", capBed: "Wooden lattice headboard in the tatami room.", capSliding: "Close the sliding door for two separate bedrooms.", capBedDetail: "A Japanese touch at the bedside.", capKitchen: "Kitchen with IH cooktop.", capCookware: "Pots, pans, knives and more.", capTableware: "White tableware and chopsticks for everyone.", capBaby: "Baby chair and kids' tableware."
  },

  "zh-Hans": {
    eyebrow: "名古屋 · 伏见 / 荣",
    title: "M's House 荣 6C",
    lead: "带榻榻米和室与西式房间的和风现代两居室（40㎡），整套独享。距名古屋站仅一站地铁，步行即可到大须和科学馆，是名古屋旅行的理想据点。",
    reviews: "★ 查看房客评价",
    revH: "房客评价", revNote: "以下摘自 Airbnb 上的评价。",
    rev1: "离伏见站很近，去名古屋站和荣都很方便，作为观光据点非常便利！房间干净，有和室和西式房间，一家四口住得很舒适。厨房和用品一应俱全，像在家一样放松。", rev1by: "Ichiro · 一家四口入住（2026年10月，译文）",
    rev2: "需要的东西几乎都有，我们一家住得像在自己家一样舒适。整体很干净，灯光营造出温暖舒适的氛围。房东亲切又回复及时，整个旅程都在帮助我们。", rev2by: "Hwanju（2026年10月，译文）",
    revAll: "在 Airbnb 查看全部评价",
    superhost: "超赞房东",
    book: "在 Airbnb 查看空房",
    bookShort: "预订",
    stickyT: "最多7人 · 整套两居室",
    h1t: "最多7人 · 5张床", h1d: "2间卧室＋1套被褥，3〜5人最舒适",
    h2t: "伏见站步行8分钟", h2d: "地铁到名古屋站约3分钟，到荣站约2分钟",
    h3t: "推拉门连通两个房间", h3d: "打开一起相聚，关上各自休息",
    h4t: "自助入住", h4d: "密码钥匙盒，到达时间更自由",
    aboutH: "像在名古屋生活一样入住",
    aboutP1: "拉开推拉门，大家可以一起放松；关上门，就是两间独立的卧室。早上在餐厅喝杯咖啡，晚上分别在西式房间和榻榻米和室安睡。家人或朋友同住都很自在。",
    aboutP2: "位于历史悠久的御园通沿线，御园座、白川公园、名古屋市科学馆、大须观音都在步行范围内。靠近繁华街区，夜晚却很安静。也适合作为前往万特力巨蛋名古屋看演唱会，或去吉卜力公园、白川乡、伊势神宫一日游的据点。",
    roomsH: "房间介绍",
    r1t: "和室（榻榻米）", r1b: "双人床1张＋单人床1张", r1d: "木质百叶床头板配间接照明。配有空调、床头柜、穿衣镜和挂钩。壁橱可放行李箱。",
    r2t: "西式房间", r2b: "单人床1张＋沙发床2张＋被褥1套", r2d: "圆形矮桌与蒲团的休闲区。配有电视（日本频道）和空调。夜间沙发可变成床。",
    r3t: "餐厅厨房", r3b: "圆桌·椅子4把＋凳子", r3d: "电磁炉、微波炉、冰箱、电热水壶、厨具及人数份餐具。备有咖啡磨豆机和滴滤杯（请自备咖啡豆）。",
    r4t: "卫浴", r4b: "浴室与卫生间分离", r4d: "带浴缸的浴室（洗脸台在浴室内）。洗发水、护发素、沐浴露、吹风机。智能温水马桶。",
    planH: "户型图",
    planP: "两居室（2DK）·40㎡，位于6楼，可乘电梯。",
    sleep: ["和室：双人床1·单人床1", "西式房间：单人床1·沙发床2", "被褥1套", "最多7人（推荐3〜5人）"],
    galleryH: "照片",
    amenH: "设施与用品",
    amen: [
      ["厨房·餐厅", ["电磁炉", "微波炉·冰箱（带冷冻室）", "电热水壶·烤面包机", "锅·平底锅·油盐胡椒", "人数份餐具·刀叉·筷子·红酒杯", "咖啡磨豆机·滴滤杯"]],
      ["卫浴·洗衣", ["带浴缸的浴室", "洗发水·护发素·沐浴露", "吹风机", "智能温水马桶", "洗衣机（无烘干）·洗衣液", "晾衣架·衣架·熨斗"]],
      ["卧室·客厅", ["毛巾·床单", "备用枕头和毛毯", "遮光窗帘", "电视", "壁橱收纳", "穿衣镜·圆镜"]],
      ["舒适·安全", ["免费Wi-Fi", "各房间空调·循环扇", "插线板·充电线", "儿童餐椅·儿童餐具", "电梯", "密码钥匙盒自助入住", "火灾报警器"]]
    ],
    accessH: "交通",
    access: ["地铁鹤舞线「大须观音」站步行约7分钟", "地铁东山线·鹤舞线「伏见」站步行约8分钟", "从伏见站乘东山线一站即到名古屋站（约3分钟），打车约6分钟", "无专用停车场，附近有多个24小时投币停车场"],
    nearH: "周边景点（步行）",
    near: ["御园座 约7分钟", "白川公园·名古屋市科学馆 约8分钟", "名古屋市美术馆 约10分钟", "大须观音 约10分钟", "大须商店街 约16分钟"],
    map: "在 Google 地图中打开",
    liveLink: "🎤 演唱会住宿指南",
    capGate: "入口是黑色拱门，上方写有「エムズハウス栄」。",
    capBuilding: "一楼有店铺的公寓楼。",
    rulesH: "入住须知",
    rules: ["16:00 后入住／10:00 前退房", "根据日本法律，所有入住者须提前登记", "请在玄关脱鞋，行李箱请勿放在榻榻米上", "本房源位于住宅楼内，21:00–次日7:00 请务必保持安静", "全面禁烟（含电子烟）·禁止聚会·谢绝宠物", "非预订人员不得进入或留宿", "退房时请清洗餐具、关好窗户并关闭空调"],
    faqH: "常见问题",
    faq: [["最多可以住几个人？", "最多7人。共有5张床（含2张沙发床）和1套被褥。3〜5人入住最宽敞舒适。"], ["适合带小孩入住吗？", "备有儿童餐椅和儿童餐具。2岁以下儿童免住宿费，但请计入入住人数。"], ["如何办理入住？", "通过密码钥匙盒自助入住。所有入住者完成登记后，我们会在到达当天发送密码和入住方法。"], ["入住前可以先放行李吗？", "12:00以后，您可以在入住前自行将行李放入房间。届时可能仍在清扫中，敬请谅解。"], ["可以提前入住或延迟退房吗？", "不提供延迟退房。如当天清扫提前完成，有时可以提前入住。"]],
    ctaH: "名古屋之旅，就住 M's House 荣。",
    capDiningView: "从餐厅望向和室与客厅。", capNight: "夜晚的客厅。", capCoffee: "咖啡器具一应俱全。",
    capLiving: "大家可以围坐的客厅。", capTable: "坐在圆桌旁即可望见各个房间。", capBed: "和室的木格床头板。", capSliding: "关上推拉门即成两间独立卧室。", capBedDetail: "床头的和风点缀。", capKitchen: "电磁炉厨房。", capCookware: "锅、平底锅、刀具等厨具齐全。", capTableware: "白色餐具和筷子，人数份。", capBaby: "儿童餐椅和儿童餐具。"
  },

  "zh-Hant": {
    eyebrow: "名古屋 · 伏見 / 榮",
    title: "M's House 榮 6C",
    lead: "附榻榻米和室與西式房間的和風現代兩房（40㎡），整層獨享。距名古屋站僅一站地鐵，步行即可到大須與科學館，是名古屋旅行的理想據點。",
    reviews: "★ 查看房客評價",
    revH: "房客評價", revNote: "以下摘自 Airbnb 上的評價。",
    rev1: "離伏見站很近，去名古屋站和榮都很方便，作為觀光據點非常便利！房間乾淨，有和室和西式房間，一家四口住得很舒適。廚房和備品一應俱全，像在家一樣放鬆。", rev1by: "Ichiro · 一家四口入住（2026年10月，譯文）",
    rev2: "需要的東西幾乎都有，我們一家住得像在自己家一樣舒適。整體很乾淨，燈光營造出溫暖舒適的氛圍。房東親切又回覆迅速，整趟旅程都在幫助我們。", rev2by: "Hwanju（2026年10月，譯文）",
    revAll: "在 Airbnb 查看全部評價",
    superhost: "超讚房東",
    book: "在 Airbnb 查看空房",
    bookShort: "預訂",
    stickyT: "最多7人 · 整層兩房",
    h1t: "最多7人 · 5張床", h1d: "2間臥室＋1套被褥，3〜5人最舒適",
    h2t: "伏見站步行8分鐘", h2d: "地鐵到名古屋站約3分鐘，到榮站約2分鐘",
    h3t: "拉門連通兩個房間", h3d: "打開一起相聚，關上各自休息",
    h4t: "自助入住", h4d: "密碼鑰匙盒，抵達時間更自由",
    aboutH: "像在名古屋生活一樣入住",
    aboutP1: "拉開拉門，大家可以一起放鬆；關上門，就是兩間獨立的臥室。早上在餐廳喝杯咖啡，晚上分別在西式房間與榻榻米和室安睡。家人或朋友同住都很自在。",
    aboutP2: "位於歷史悠久的御園通沿線，御園座、白川公園、名古屋市科學館、大須觀音都在步行範圍內。鄰近熱鬧街區，夜晚卻很安靜。也適合作為前往萬特力巨蛋名古屋看演唱會，或去吉卜力公園、白川鄉、伊勢神宮一日遊的據點。",
    roomsH: "房間介紹",
    r1t: "和室（榻榻米）", r1b: "雙人床1張＋單人床1張", r1d: "木質百葉床頭板搭配間接照明。附冷氣、床頭櫃、穿衣鏡與掛鉤。壁櫥可放行李箱。",
    r2t: "西式房間", r2b: "單人床1張＋沙發床2張＋被褥1套", r2d: "圓形矮桌與蒲團的休憩區。附電視（日本頻道）與冷氣。夜間沙發可變成床。",
    r3t: "餐廳廚房", r3b: "圓桌·椅子4張＋凳子", r3d: "電磁爐、微波爐、冰箱、電熱水壺、廚具及人數份餐具。備有咖啡磨豆機與濾杯（請自備咖啡豆）。",
    r4t: "衛浴", r4b: "衛浴分離", r4d: "附浴缸的浴室（洗臉台在浴室內）。洗髮精、潤髮乳、沐浴乳、吹風機。免治馬桶。",
    planH: "格局圖",
    planP: "兩房（2DK）·40㎡，位於6樓，可搭電梯。",
    sleep: ["和室：雙人床1·單人床1", "西式房間：單人床1·沙發床2", "被褥1套", "最多7人（建議3〜5人）"],
    galleryH: "照片",
    amenH: "設備與備品",
    amen: [
      ["廚房·餐廳", ["電磁爐", "微波爐·冰箱（附冷凍庫）", "電熱水壺·烤麵包機", "鍋·平底鍋·油鹽胡椒", "人數份餐具·刀叉·筷子·紅酒杯", "咖啡磨豆機·濾杯"]],
      ["衛浴·洗衣", ["附浴缸的浴室", "洗髮精·潤髮乳·沐浴乳", "吹風機", "免治馬桶", "洗衣機（無烘乾）·洗衣精", "曬衣架·衣架·熨斗"]],
      ["臥室·客廳", ["毛巾·床單", "備用枕頭與毛毯", "遮光窗簾", "電視", "壁櫥收納", "穿衣鏡·圓鏡"]],
      ["舒適·安全", ["免費Wi-Fi", "各房間冷氣·循環扇", "延長線·充電線", "兒童餐椅·兒童餐具", "電梯", "密碼鑰匙盒自助入住", "火災警報器"]]
    ],
    accessH: "交通",
    access: ["地下鐵鶴舞線「大須觀音」站步行約7分鐘", "地下鐵東山線·鶴舞線「伏見」站步行約8分鐘", "從伏見站搭東山線一站即到名古屋站（約3分鐘），搭計程車約6分鐘", "無專用停車場，附近有多個24小時投幣停車場"],
    nearH: "周邊景點（步行）",
    near: ["御園座 約7分鐘", "白川公園·名古屋市科學館 約8分鐘", "名古屋市美術館 約10分鐘", "大須觀音 約10分鐘", "大須商店街 約16分鐘"],
    map: "在 Google 地圖中開啟",
    liveLink: "🎤 演唱會住宿指南",
    capGate: "入口是黑色拱門，上方寫有「エムズハウス栄」。",
    capBuilding: "一樓有店鋪的公寓大樓。",
    rulesH: "入住須知",
    rules: ["16:00 後入住／10:00 前退房", "依日本法律，所有住客須事先登記", "請在玄關脫鞋，行李箱請勿放在榻榻米上", "本房源位於住宅大樓內，21:00–翌日7:00 請特別保持安靜", "全面禁菸（含電子菸）·禁止派對·恕不接受寵物", "非預訂人員不得進入或留宿", "退房時請清洗餐具、關好窗戶並關閉冷氣"],
    faqH: "常見問題",
    faq: [["最多可以住幾個人？", "最多7人。共有5張床（含2張沙發床）與1套被褥。3〜5人入住最寬敞舒適。"], ["適合帶小孩入住嗎？", "備有兒童餐椅與兒童餐具。2歲以下兒童免住宿費，但請計入入住人數。"], ["如何辦理入住？", "透過密碼鑰匙盒自助入住。所有住客完成登記後，我們會在抵達當天傳送密碼與入住方式。"], ["入住前可以先放行李嗎？", "12:00以後，您可以在入住前自行將行李放入房間。屆時可能仍在清潔中，敬請見諒。"], ["可以提早入住或延後退房嗎？", "不提供延後退房。若當天清潔提早完成，有時可提早入住。"]],
    ctaH: "名古屋之旅，就住 M's House 榮。",
    capDiningView: "從餐廳望向和室與客廳。", capNight: "夜晚的客廳。", capCoffee: "咖啡器具一應俱全。",
    capLiving: "大家可以圍坐的客廳。", capTable: "坐在圓桌旁即可望見各個房間。", capBed: "和室的木格床頭板。", capSliding: "關上拉門即成兩間獨立臥室。", capBedDetail: "床邊的和風點綴。", capKitchen: "電磁爐廚房。", capCookware: "鍋、平底鍋、刀具等廚具齊全。", capTableware: "白色餐具與筷子，人數份。", capBaby: "兒童餐椅與兒童餐具。"
  },

  ko: {
    eyebrow: "NAGOYA · FUSHIMI / SAKAE",
    title: "M's House 사카에 6C",
    lead: "다다미방과 양실이 있는 화모던 투룸(40㎡)을 통째로 이용하세요. 나고야역에서 지하철로 한 정거장, 오스와 과학관까지 걸어갈 수 있는 여행의 거점입니다.",
    reviews: "★ 게스트 후기 보기",
    revH: "게스트 후기", revNote: "Airbnb에 올라온 후기 중 일부를 발췌했습니다.",
    rev1: "후시미역에서 가깝고 나고야역과 사카에로 가기도 편해서 관광 거점으로 정말 편리했어요! 객실은 깨끗했고 다다미방과 양실이 있어 4인 가족도 편하게 지냈습니다. 주방과 어메니티도 다 갖춰져 있어 집처럼 편안했어요.", rev1by: "Ichiro · 4인 가족 숙박 (2026년 10월, 번역)",
    rev2: "필요한 것이 거의 다 갖춰져 있어 우리 가족은 집처럼 편하게 지냈어요. 전체적으로 깨끗하고 조명이 따뜻해서 아늑했습니다. 호스트는 친절하고 응대가 빨랐으며 여행 내내 도와주셨어요.", rev2by: "Hwanju (2026년 10월, 번역)",
    revAll: "Airbnb에서 모든 후기 보기",
    superhost: "슈퍼호스트",
    book: "Airbnb에서 예약 가능일 보기",
    bookShort: "예약",
    stickyT: "최대 7명 · 투룸 전체",
    h1t: "최대 7명 · 침대 5개", h1d: "침실 2개＋이불 1세트, 3~5명이 가장 여유로워요",
    h2t: "후시미역 도보 8분", h2d: "지하철로 나고야역 약 3분, 사카에 약 2분",
    h3t: "미닫이문으로 이어지는 2개의 방", h3d: "열면 다 함께, 닫으면 각자 편하게",
    h4t: "셀프 체크인", h4d: "키박스로 도착 시간 걱정 없이",
    aboutH: "현지인처럼 머무는 화모던 투룸",
    aboutP1: "미닫이문을 열면 다 함께 쉴 수 있고, 닫으면 두 개의 방으로 나뉘어 편히 잘 수 있어요. 아침에는 다이닝에서 커피를, 밤에는 양실과 다다미방에서 각자 여유롭게. 가족이나 친구끼리도 부담 없는 구조입니다.",
    aboutP2: "역사 깊은 미소노도리 거리에 있어 미소노자 극장, 시라카와 공원, 나고야시 과학관, 오스칸논까지 걸어갈 수 있어요. 번화가와 가깝지만 밤에는 조용합니다. 반테린 돔 나고야 공연 원정이나 지브리 파크·시라카와고·이세 신궁 당일치기 여행의 거점으로도 좋아요.",
    roomsH: "객실 소개",
    r1t: "다다미방", r1b: "더블 1개＋싱글 1개", r1d: "나무 루버 헤드보드와 간접 조명. 에어컨, 협탁, 전신 거울, 벽걸이 후크. 붙박이장에 캐리어를 넣을 수 있어요.",
    r2t: "양실", r2b: "싱글 1개＋소파베드 2개＋이불 1세트", r2d: "둥근 테이블과 푸프가 있는 휴식 공간. TV(일본 지상파)와 에어컨. 밤에는 소파가 침대가 됩니다.",
    r3t: "다이닝 키친", r3b: "원형 테이블·의자 4개＋스툴", r3d: "IH 레인지, 전자레인지, 냉장고, 전기포트, 조리도구와 인원수만큼의 식기. 커피 그라인더와 드리퍼도 있어요(원두는 지참해 주세요).",
    r4t: "욕실·화장실", r4b: "욕실·화장실 분리", r4d: "욕조가 있는 욕실(세면대는 욕실 안). 샴푸·컨디셔너·바디워시, 드라이어. 온수 세정 비데.",
    planH: "평면도",
    planP: "투룸(2DK)·40㎡, 6층이며 엘리베이터가 있어요.",
    sleep: ["다다미방: 더블 1·싱글 1", "양실: 싱글 1·소파베드 2", "이불 1세트", "최대 7명(3~5명 추천)"],
    galleryH: "갤러리",
    amenH: "시설 및 어메니티",
    amen: [
      ["주방·다이닝", ["IH 레인지", "전자레인지·냉장고(냉동실 포함)", "전기포트·토스터", "냄비·프라이팬·기름·소금·후추", "인원수만큼의 식기·커트러리·젓가락·와인잔", "커피 그라인더·드리퍼"]],
      ["욕실·세탁", ["욕조", "샴푸·컨디셔너·바디워시", "드라이어", "온수 세정 비데", "세탁기(건조 기능 없음)·세제", "빨래 건조대·옷걸이·다리미"]],
      ["침실·거실", ["수건·침구", "여분의 베개와 담요", "암막 커튼", "TV", "붙박이장 수납", "전신 거울·원형 거울"]],
      ["편의·안전", ["무료 Wi-Fi", "각 방 에어컨·서큘레이터", "멀티탭·충전 케이블", "유아용 의자·어린이 식기", "엘리베이터", "키박스 셀프 체크인", "화재경보기"]]
    ],
    accessH: "오시는 길",
    access: ["지하철 쓰루마이선 '오스칸논'역 도보 약 7분", "지하철 히가시야마선·쓰루마이선 '후시미'역 도보 약 8분", "나고야역까지 후시미역에서 히가시야마선으로 한 정거장(약 3분), 택시로 약 6분", "전용 주차장은 없으며, 근처에 24시간 코인 주차장이 여러 곳 있어요"],
    nearH: "주변 명소(도보)",
    near: ["미소노자 약 7분", "시라카와 공원·나고야시 과학관 약 8분", "나고야시 미술관 약 10분", "오스칸논 약 10분", "오스 상점가 약 16분"],
    map: "Google 지도에서 열기",
    liveLink: "🎤 콘서트 원정 가이드",
    capGate: "입구는 검은 아치형 문이에요. 'エムズハウス栄' 표시가 표지입니다.",
    capBuilding: "1층에 상점이 있는 맨션입니다.",
    rulesH: "하우스 룰",
    rules: ["체크인 16:00 이후 / 체크아웃 10:00", "일본 법률에 따라 모든 숙박객의 사전 등록이 필요합니다", "현관에서 신발을 벗어 주세요. 다다미 위에는 캐리어를 두지 마세요", "주거용 맨션입니다. 21:00~다음 날 7:00에는 특히 조용히 해 주세요", "전면 금연(전자담배 포함)·파티 금지·반려동물 불가", "예약 인원 외의 출입·숙박은 삼가 주세요", "체크아웃 시 식기를 씻고, 창문을 닫고 에어컨을 꺼 주세요"],
    faqH: "자주 묻는 질문",
    faq: [["몇 명까지 숙박할 수 있나요?", "최대 7명입니다. 침대 5개(소파베드 2개 포함)와 이불 1세트가 있어요. 3~5명이 가장 여유롭게 지낼 수 있어요."], ["어린아이와 함께 가도 괜찮나요?", "유아용 의자와 어린이 식기가 있어요. 2세 미만은 숙박 요금이 무료지만 숙박 인원에는 포함해 주세요."], ["체크인은 어떻게 하나요?", "키박스를 이용한 셀프 체크인입니다. 모든 숙박객의 등록이 완료되면 도착일에 비밀번호와 들어오는 방법을 보내드려요."], ["체크인 전에 짐을 둘 수 있나요?", "12:00 이후라면 체크인 전에 직접 짐을 객실에 두실 수 있어요. 청소 중일 수 있으니 양해 부탁드려요."], ["얼리 체크인·레이트 체크아웃이 가능한가요?", "레이트 체크아웃은 불가합니다. 당일 청소가 일찍 끝나면 얼리 체크인을 안내해 드릴 수 있어요."]],
    ctaH: "나고야 여행은 M's House 사카에에서.",
    capDiningView: "다이닝에서 다다미방과 거실을 바라본 모습.", capNight: "밤의 거실.", capCoffee: "커피 도구가 갖춰져 있어요.",
    capLiving: "다 함께 모일 수 있는 거실.", capTable: "원형 테이블에서 모든 방이 보여요.", capBed: "다다미방의 나무 격자 헤드보드.", capSliding: "미닫이문을 닫으면 각각의 침실로.", capBedDetail: "머리맡의 일본풍 장식.", capKitchen: "IH 레인지가 있는 주방.", capCookware: "냄비, 프라이팬, 칼 등 조리도구 완비.", capTableware: "흰 식기와 젓가락도 인원수만큼.", capBaby: "유아용 의자와 어린이 식기."
  }
};

function detect() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && T[q]) return q;
  const saved = localStorage.getItem("lang");
  if (saved && T[saved]) return saved;
  const n = (navigator.language || "ja").toLowerCase();
  if (n.startsWith("zh")) return /tw|hk|hant/.test(n) ? "zh-Hant" : "zh-Hans";
  if (n.startsWith("ko")) return "ko";
  if (n.startsWith("ja")) return "ja";
  return "en";
}
let current = "ja";
function li(text) { const e = document.createElement("li"); e.textContent = text; return e; }
function apply(lang) {
  const d = T[lang]; current = lang;
  document.documentElement.lang = lang;
  document.title = d.title + " | Nagoya";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = d[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-list]").forEach(el => { el.replaceChildren(...d[el.dataset.i18nList].map(li)); });
  document.querySelectorAll("[data-i18n-faq]").forEach(el => {
    el.replaceChildren(...d[el.dataset.i18nFaq].flatMap(([q, a]) => {
      const dt = document.createElement("dt"); dt.textContent = q;
      const dd = document.createElement("dd"); dd.textContent = a;
      return [dt, dd];
    }));
  });
  document.querySelectorAll("[data-i18n-groups]").forEach(el => {
    el.replaceChildren(...d[el.dataset.i18nGroups].map(([h, items]) => {
      const box = document.createElement("div");
      const h3 = document.createElement("h3"); h3.textContent = h;
      const ul = document.createElement("ul"); ul.replaceChildren(...items.map(li));
      box.append(h3, ul); return box;
    }));
  });
  document.querySelectorAll("img[data-cap]").forEach(img => { img.alt = d[img.dataset.cap] || ""; });
  document.querySelectorAll("a.book").forEach(a => { a.href = AIRBNB_URL; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  localStorage.setItem("lang", lang);
  const u = new URL(location); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));

// 写真をタップで拡大
const lb = document.querySelector(".lightbox");
document.querySelectorAll("img[data-cap]").forEach(img => img.addEventListener("click", () => {
  lb.querySelector("img").src = img.src; lb.querySelector("p").textContent = img.alt; lb.hidden = false;
}));
lb.addEventListener("click", e => { if (e.target !== lb.querySelector("img")) lb.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

apply(detect());
