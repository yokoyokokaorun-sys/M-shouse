// 5言語の原稿。「要確認」「TBD」の箇所は公開前に正しい情報へ差し替えてください。
const T = {
  ja: {
    eyebrow: "NAGOYA · SAKAE",
    title: "エムズハウス栄 6C",
    lead: "名古屋の中心・栄エリアにある、マンションの一室を丸ごと使えるお部屋です。大須商店街や名古屋城へのお出かけにも便利な、暮らすように泊まれる2DKです。",
    bookAirbnb: "Airbnbで予約",
    bookBooking: "Booking.comで予約",
    factLayoutK: "間取り", factLayoutV: "2DK・38.88㎡",
    factGuestsK: "定員", factGuestsV: "要確認",
    factInK: "チェックイン", factOutK: "チェックアウト",
    aboutH: "お部屋について",
    aboutP: "6階にある南向きの2DK（ダイニングキッチン・和室・洋室）です。エレベーター付きの建物で、セルフチェックインのため到着時間を気にせずお越しいただけます。",
    photo: "写真（準備中）",
    amenH: "設備・アメニティ",
    amen: ["無料Wi-Fi", "エアコン", "キッチン・食器・調理器具", "洗濯機（乾燥機能なし）・洗剤・物干し", "バスタオル・フェイスタオル", "バス・トイレ別（追い焚き機能付き）", "温水洗浄便座", "バルコニー", "エレベーター", "キーボックスによるセルフチェックイン"],
    accessH: "アクセス",
    access: ["地下鉄鶴舞線「大須観音」駅から徒歩約7分", "地下鉄東山線・鶴舞線「伏見」駅から徒歩約8分", "入口は黒い鉄製のアーチ門です（上部に「エムズハウス栄」の表示）", "専用駐車場はありません。近くの24時間コインパーキングをご利用ください"],
    map: "Googleマップで見る",
    rulesH: "ハウスルール",
    rules: ["チェックイン 16:00以降／チェックアウト 10:00まで", "宿泊者全員の事前登録が必要です（日本の法律による）", "マンションの一室です。21:00〜翌7:00は特に静かにお過ごしください", "室内・ベランダ・建物周辺を含め全面禁煙（電子タバコ含む）", "パーティー禁止。予約人数を超える宿泊はできません", "ペットの同伴はご遠慮ください"],
    faqH: "よくあるご質問",
    faq: [["アーリーチェックイン・レイトチェックアウトはできますか？", "レイトチェックアウトはお受けしていません。アーリーチェックインは当日の清掃が早く終わった場合にご案内できることがあります。"], ["荷物を預けられますか？", "お荷物のお預かりは行っていません。近隣のコインロッカーをご利用ください。"], ["タオルはありますか？", "バスタオル・フェイスタオルをご用意しています。寝間着はご持参ください。"]]
  },
  en: {
    eyebrow: "NAGOYA · SAKAE",
    title: "M's House Sakae 6C",
    lead: "A private apartment in Sakae, the heart of Nagoya. A 2-bedroom home base close to Osu shopping street and Nagoya Castle, where you can stay like a local.",
    bookAirbnb: "Book on Airbnb",
    bookBooking: "Book on Booking.com",
    factLayoutK: "Layout", factLayoutV: "2DK · 38.88 m²",
    factGuestsK: "Max guests", factGuestsV: "TBD",
    factInK: "Check-in", factOutK: "Check-out",
    aboutH: "The apartment",
    aboutP: "A south-facing apartment on the 6th floor with a dining kitchen, a Japanese tatami room and a Western-style room. The building has an elevator, and self check-in means you can arrive at your own pace.",
    photo: "Photos coming soon",
    amenH: "Amenities",
    amen: ["Free Wi-Fi", "Air conditioning", "Kitchen with tableware and cookware", "Washing machine (no dryer), detergent, drying rack", "Bath towels and face towels", "Separate bath and toilet (bath reheating)", "Heated bidet toilet", "Balcony", "Elevator", "Self check-in with key box"],
    accessH: "Access",
    access: ["About 7 min walk from Osu Kannon Station (Tsurumai Line)", "About 8 min walk from Fushimi Station (Higashiyama / Tsurumai Lines)", "The entrance is a black iron arch gate marked \"エムズハウス栄\"", "No on-site parking. Please use a nearby 24-hour coin parking lot"],
    map: "Open in Google Maps",
    rulesH: "House rules",
    rules: ["Check-in from 16:00 / check-out by 10:00", "Japanese law requires registration of every guest before arrival", "This is an apartment in a residential building. Please keep quiet, especially 21:00–7:00", "No smoking anywhere, including the balcony and around the building (e-cigarettes included)", "No parties. Only the number of guests booked may stay", "No pets"],
    faqH: "FAQ",
    faq: [["Can I check in early or check out late?", "Late check-out is not available. Early check-in may be possible on the day if cleaning finishes early."], ["Can I leave my luggage?", "We can't store luggage. Please use nearby coin lockers."], ["Are towels provided?", "Bath towels and face towels are provided. Please bring your own sleepwear."]]
  },
  "zh-Hans": {
    eyebrow: "名古屋 · 荣",
    title: "M's House 荣 6C",
    lead: "位于名古屋市中心荣地区的整套公寓。前往大须商店街和名古屋城都很方便，让您像当地人一样入住的两居室。",
    bookAirbnb: "在 Airbnb 预订",
    bookBooking: "在 Booking.com 预订",
    factLayoutK: "户型", factLayoutV: "2DK · 38.88㎡",
    factGuestsK: "最多入住人数", factGuestsV: "待确认",
    factInK: "入住", factOutK: "退房",
    aboutH: "关于房间",
    aboutP: "位于6楼的朝南两居室，含餐厅厨房、日式榻榻米房和西式房间。大楼设有电梯，自助入住，到达时间更自由。",
    photo: "照片准备中",
    amenH: "设施与用品",
    amen: ["免费 Wi-Fi", "空调", "厨房、餐具及厨具", "洗衣机（无烘干功能）、洗衣液、晾衣架", "浴巾、洗脸毛巾", "浴室与卫生间分离（浴缸可追加加热）", "智能温水马桶", "阳台", "电梯", "密码钥匙盒自助入住"],
    accessH: "交通",
    access: ["地铁鹤舞线「大须观音」站步行约7分钟", "地铁东山线·鹤舞线「伏见」站步行约8分钟", "入口为黑色铁艺拱门（上方写有「エムズハウス栄」）", "无专用停车场，请使用附近的24小时投币停车场"],
    map: "在 Google 地图中查看",
    rulesH: "入住须知",
    rules: ["16:00 后入住／10:00 前退房", "根据日本法律，所有入住者须提前登记", "本房源为公寓内的一户，21:00–次日7:00 请务必保持安静", "室内、阳台及大楼周边全面禁烟（含电子烟）", "禁止聚会，入住人数不得超过预订人数", "谢绝携带宠物"],
    faqH: "常见问题",
    faq: [["可以提前入住或延迟退房吗？", "不提供延迟退房。如当天清扫提前完成，有时可以提前入住。"], ["可以寄存行李吗？", "无法寄存行李，请使用附近的投币储物柜。"], ["提供毛巾吗？", "提供浴巾和洗脸毛巾。请自备睡衣。"]]
  },
  "zh-Hant": {
    eyebrow: "名古屋 · 榮",
    title: "M's House 榮 6C",
    lead: "位於名古屋市中心榮地區的整層公寓。前往大須商店街和名古屋城都很方便，讓您像在地人一樣入住的兩房住宅。",
    bookAirbnb: "在 Airbnb 預訂",
    bookBooking: "在 Booking.com 預訂",
    factLayoutK: "格局", factLayoutV: "2DK · 38.88㎡",
    factGuestsK: "最多入住人數", factGuestsV: "待確認",
    factInK: "入住", factOutK: "退房",
    aboutH: "關於房間",
    aboutP: "位於6樓的朝南兩房，含餐廳廚房、日式榻榻米房與西式房間。大樓設有電梯，自助入住，抵達時間更自由。",
    photo: "照片準備中",
    amenH: "設備與備品",
    amen: ["免費 Wi-Fi", "冷氣", "廚房、餐具及廚具", "洗衣機（無烘乾功能）、洗衣精、曬衣架", "浴巾、洗臉毛巾", "衛浴分離（浴缸可追加加熱）", "免治馬桶", "陽台", "電梯", "密碼鑰匙盒自助入住"],
    accessH: "交通",
    access: ["地下鐵鶴舞線「大須觀音」站步行約7分鐘", "地下鐵東山線·鶴舞線「伏見」站步行約8分鐘", "入口為黑色鐵製拱門（上方寫有「エムズハウス栄」）", "無專用停車場，請使用附近的24小時投幣停車場"],
    map: "在 Google 地圖中查看",
    rulesH: "入住須知",
    rules: ["16:00 後入住／10:00 前退房", "依日本法律，所有住客須事先登記", "本房源為公寓內的一戶，21:00–翌日7:00 請特別保持安靜", "室內、陽台及大樓周邊全面禁菸（含電子菸）", "禁止派對，入住人數不得超過預訂人數", "恕不接受攜帶寵物"],
    faqH: "常見問題",
    faq: [["可以提早入住或延後退房嗎？", "不提供延後退房。若當天清潔提早完成，有時可提早入住。"], ["可以寄放行李嗎？", "恕無法寄放行李，請使用附近的投幣置物櫃。"], ["有提供毛巾嗎？", "提供浴巾與洗臉毛巾。請自備睡衣。"]]
  },
  ko: {
    eyebrow: "NAGOYA · SAKAE",
    title: "M's House 사카에 6C",
    lead: "나고야 중심지 사카에에 위치한 아파트 한 채를 통째로 이용하는 숙소입니다. 오스 상점가와 나고야성으로의 이동이 편리한, 현지인처럼 머물 수 있는 투룸입니다.",
    bookAirbnb: "Airbnb에서 예약",
    bookBooking: "Booking.com에서 예약",
    factLayoutK: "구조", factLayoutV: "2DK · 38.88㎡",
    factGuestsK: "최대 인원", factGuestsV: "확인 필요",
    factInK: "체크인", factOutK: "체크아웃",
    aboutH: "객실 소개",
    aboutP: "6층에 있는 남향 투룸(다이닝 키친, 다다미방, 양실)입니다. 엘리베이터가 있는 건물이며, 셀프 체크인이라 도착 시간에 구애받지 않습니다.",
    photo: "사진 준비 중",
    amenH: "시설 및 어메니티",
    amen: ["무료 Wi-Fi", "에어컨", "주방, 식기 및 조리도구", "세탁기(건조 기능 없음), 세제, 빨래 건조대", "목욕 타월, 세안 타월", "욕실·화장실 분리(욕조 재가열 기능)", "온수 세정 비데", "발코니", "엘리베이터", "키박스 셀프 체크인"],
    accessH: "오시는 길",
    access: ["지하철 쓰루마이선 '오스칸논'역에서 도보 약 7분", "지하철 히가시야마선·쓰루마이선 '후시미'역에서 도보 약 8분", "입구는 검은 철제 아치형 문입니다(위에 'エムズハウス栄' 표시)", "전용 주차장은 없습니다. 근처 24시간 코인 주차장을 이용해 주세요"],
    map: "Google 지도에서 보기",
    rulesH: "하우스 룰",
    rules: ["체크인 16:00 이후 / 체크아웃 10:00까지", "일본 법률에 따라 모든 숙박객의 사전 등록이 필요합니다", "일반 아파트의 한 세대입니다. 21:00~다음 날 7:00에는 특히 조용히 해 주세요", "실내, 발코니, 건물 주변 전면 금연(전자담배 포함)", "파티 금지. 예약 인원을 초과한 숙박은 불가합니다", "반려동물 동반 불가"],
    faqH: "자주 묻는 질문",
    faq: [["얼리 체크인이나 레이트 체크아웃이 가능한가요?", "레이트 체크아웃은 불가합니다. 당일 청소가 일찍 끝나면 얼리 체크인을 안내해 드릴 수 있습니다."], ["짐을 맡길 수 있나요?", "짐 보관은 하지 않습니다. 근처 코인 로커를 이용해 주세요."], ["수건이 있나요?", "목욕 타월과 세안 타월을 준비해 두었습니다. 잠옷은 지참해 주세요."]]
  }
};

const LANGS = Object.keys(T);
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
function apply(lang) {
  const d = T[lang];
  document.documentElement.lang = lang;
  document.title = d.title + " | Nagoya";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = d[el.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-list]").forEach(el => {
    el.innerHTML = "";
    d[el.dataset.i18nList].forEach(t => { const li = document.createElement("li"); li.textContent = t; el.appendChild(li); });
  });
  document.querySelectorAll("[data-i18n-faq]").forEach(el => {
    el.innerHTML = "";
    d[el.dataset.i18nFaq].forEach(([q, a]) => {
      const dt = document.createElement("dt"); dt.textContent = q;
      const dd = document.createElement("dd"); dd.textContent = a;
      el.append(dt, dd);
    });
  });
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  localStorage.setItem("lang", lang);
  const u = new URL(location); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));
apply(detect());
