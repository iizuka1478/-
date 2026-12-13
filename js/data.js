/* ============================================================
   中学受験サポート - データ
   ------------------------------------------------------------
   ・日付と数字は、各校の公式サイトと栄光ゼミナールの個人成績表から
     2026年12月13日に集めたものです。推測で入れた日付はありません。
   ・発表されていないものは「未発表」としています。
   ・息子さんの受験は 2029年1月（2029年4月入学）です。
     2029年入試の日程はまだどの学校も発表していないので、
     参考として「2027年1月入試」の日程を載せています。
   ・events の date は "YYYY-MM-DD"、start/end は "HH:MM"（日本時間）。
     end が null のものは、学校の案内に終了時刻が書かれていません。
   ============================================================ */

/* 息子さんの成績（栄光ゼミナール アタックテスト） */
const STUDENT = {
  examYear: 2029,
  latestJudge: { name: "小4 第6回アタックテスト", month: "2026年9月", two: 43, three: 42, four: 45 },
  history: [
    { name: "第6回", month: "2026年9月", kokugo: 42, sansu: 45, shakai: 58, rika: 42, two: 43, four: 45 },
    { name: "第8回", month: "2026年11月", kokugo: null, sansu: 40, shakai: null, rika: 44, two: null, four: null,
      note: "国語・社会は成績表に点の記載なし。志望校判定のない回" }
  ],
  scaleNote:
    "偏差値は栄光ゼミナールのアタックテストの物差しです。四谷大塚や首都圏模試の偏差値とは数字の高さが違います。"
};

const SCHOOLS = [
  {
    id: "omiyakaisei",
    name: "大宮開成中学校",
    short: "大宮開成",
    type: "共学",
    tier: "挑戦",
    capacity: "150名（英数特科コース）",
    url: "https://www.omiyakaisei.jp/jshs/entrance/",
    eventUrl: "https://www.omiyakaisei.jp/jshs/entrance/jshsevent/",
    judge: {
      source: "栄光 第6回アタックテスト（2026年9月）の志望校判定",
      lines: [
        { round: "算数選抜入試PM", subjects: "2科判定", p80: 62, p50: 59, p20: 55, chance: "20%未満" }
      ],
      eikohList: "栄光の併願候補では「第2回入試（2科）」が挑戦校",
      other: "首都圏模試（80%ライン・2025年9月版）では 65〜69"
    },
    exams2027: [
      { name: "第1回（前半／後半）", date: "2027-01-10", time: "午前", subjects: "4科", capacity: "70名", result: "1/11 11:00" },
      { name: "特待生選抜", date: "2027-01-12", time: "午前", subjects: "4科", capacity: "30名", result: "1/13" },
      { name: "算数選抜", date: "2027-01-12", time: "午後（集合15:00）", subjects: "算数のみ", capacity: "20名", result: "1/13" },
      { name: "第2回", date: "2027-01-14", time: "午前", subjects: "4科", capacity: "30名", result: "1/15" }
    ],
    examNote: "出願は12/1から。受験料25,000円（4科の回を追加すると1回5,000円、算数選抜は10,000円）。",
    events: [
      { date: "2027-03-06", start: "09:30", end: null, title: "学校説明会（小学4・5年生対象）", kind: "説明会",
        place: "大宮開成中学校 体育館", note: "予約制（miraicompass）。予約受付は約1か月前から。" }
    ],
    lastYear: [
      { when: "2026年7月5日・7月25日・8月23日・12月5日", what: "学校説明会（第1〜4回、予約制）" },
      { when: "2026年9月12日・13日", what: "開成祭（文化祭・予約不要）" },
      { when: "2026年10月17日・11月15日", what: "入試対策会" }
    ],
    access: {
      address: "埼玉県さいたま市大宮区堀の内町1-615",
      lines: [
        "JR大宮駅 東口から約2km（徒歩約25分）",
        "国際興業バス 大宮駅東口6番乗り場から約7分「天沼町（大宮開成中学・高校前）」",
        "登校日は大宮駅11番乗り場から直行便（7:18〜8:15）"
      ]
    },
    fees: { entrance: 250000, firstYear: 940000, note: "入学金・施設費・授業料・施設維持費の合計。ほかに給食費・制服・予納金・端末代など" },
    features: [
      "英数特科コースの1コース制",
      "特待: 1年特待は中1で30万円、3年特待（特待選抜・算数選抜）は3年間で90万円"
    ]
  },
  {
    id: "johokusaitama",
    name: "城北埼玉中学校",
    short: "城北埼玉",
    type: "男子校",
    tier: "相応",
    capacity: "120名",
    url: "https://www.johokusaitama.ac.jp/junior-high-school/junior/",
    eventUrl: "https://www.johokusaitama.ac.jp/junior-high-school/junior/",
    judge: {
      source: "栄光 第6回アタックテスト（2026年9月）の志望校判定",
      lines: [
        { round: "第2回", subjects: "2科判定", p80: 52, p50: 47, p20: 42, chance: "約30%" },
        { round: "第4回", subjects: "2科判定", p80: 46, p50: 43, p20: 39, chance: "約50%" }
      ],
      eikohList: "栄光の併願候補では「第1回（4科）」が実力相応校",
      other: "首都圏模試（80%ライン・2025年9月版）では 第1回54・第2回53・第4回46"
    },
    exams2027: [
      { name: "第1回", date: "2027-01-10", time: "午前", subjects: "4科", capacity: "50名", result: "当日23:00頃" },
      { name: "特待", date: "2027-01-10", time: "午後", subjects: "算数・理科", capacity: "20名", result: "当日23:00頃" },
      { name: "第2回", date: "2027-01-11", time: "午前", subjects: "2科／4科", capacity: "25名", result: "当日21:00頃" },
      { name: "第3回", date: "2027-01-12", time: "午前", subjects: "2科／4科", capacity: "25名", result: "当日19:00頃" },
      { name: "第4回", date: "2027-01-18", time: "午前", subjects: "2科", capacity: "若干名", result: "当日17:00頃" },
      { name: "第5回", date: "2027-02-04", time: "午後", subjects: "算数のみ", capacity: "若干名", result: "当日18:00頃" }
    ],
    examNote: "合格発表はネットのみ。受験料26,000円で2回分、追加は1回5,000円。",
    events: [
      { date: "2026-12-13", start: "10:00", end: "12:00", title: "入試直前説明会（3部）", kind: "説明会",
        place: "城北埼玉中学校", note: "予約制・定員100。14:00〜16:00の4部もあり。" }
    ],
    lastYear: [
      { when: "2026年6月20日・7月20日・9月5日・9月26日・11月14日", what: "学校説明会（9月の回は受験学年以外も参加可）" },
      { when: "2026年12月12日・13日", what: "入試直前説明会" },
      { when: "2026年10月3日・4日", what: "けやき祭（文化祭・予約不要）" }
    ],
    access: {
      address: "埼玉県川越市古市場585-1",
      lines: [
        "スクールバス: ふじみ野駅 東口から約15分",
        "スクールバス: 南古谷駅 南口から約10分",
        "スクールバス: 本川越駅前から約25分"
      ]
    },
    fees: { entrance: 260000, firstYear: 942000, note: "入学金・授業料・施設設備費・会費などを足した概算。教材費などは別" },
    features: [
      "男子校。高校は本科コースとフロンティアコース",
      "特待合格者には入学後に奨学金30万円"
    ]
  },
  {
    id: "saitamasakae",
    name: "埼玉栄中学校",
    short: "埼玉栄",
    type: "共学",
    tier: "相応",
    capacity: "医学・難関大・進学の3クラス",
    url: "https://www.saitamasakae-h.ed.jp/junior/j-examee/j-requirements/",
    eventUrl: "https://www.saitamasakae-h.ed.jp/junior/j-examee/j-tours/",
    judge: {
      source: "栄光の志望校判定には入っていません",
      lines: [],
      eikohList: null,
      other: "首都圏模試（80%ライン・2025年9月版）では 進学55・難関大56〜61・医学57〜62。同じ表で城北埼玉の第1回は54なので、進学コースは城北埼玉とほぼ同じ高さです"
    },
    exams2027: [
      { name: "第1回", date: "2027-01-10", time: "午前", subjects: "4科", capacity: "50名", result: "未確認" },
      { name: "第2回", date: "2027-01-10", time: "午後", subjects: "2科", capacity: "10名", result: "未確認" },
      { name: "第3回", date: "2027-01-11", time: "午前", subjects: "4科", capacity: "30名", result: "未確認" },
      { name: "第4回", date: "2027-01-11", time: "午後", subjects: "2科", capacity: "10名", result: "未確認" },
      { name: "第5回", date: "2027-01-13", time: "午前", subjects: "4科", capacity: "20名", result: "未確認" }
    ],
    examNote: "全員同じ試験で、成績の上位から医学→難関大→進学クラス。合格発表日は募集要項が画像のため未確認。",
    events: [
      { date: "2027-02-06", start: "10:00", end: null, title: "第6回学校説明会の予約開始", kind: "予約",
        place: "", note: "miraicompassで予約。" },
      { date: "2027-02-27", start: "10:00", end: "11:30", title: "第6回学校説明会", kind: "説明会",
        place: "埼玉栄中学校", note: "教育概要・入試概要の説明、施設見学・個別相談（希望者）。予約は2/6 10:00から。" }
    ],
    lastYear: [
      { when: "2026年5月16日・6月13日・7月11日・10月3日・12月5日", what: "学校説明会（第1〜5回）" },
      { when: "2026年9月12日・13日", what: "文化・美の祭典（文化祭・予約不要）" },
      { when: "2026年11月23日", what: "入試問題分析会（小6のみ）" }
    ],
    access: {
      address: "埼玉県さいたま市西区西大宮3-11-1",
      lines: ["JR川越線 西大宮駅から徒歩4分"]
    },
    fees: { entrance: 250000, firstYear: 830000, note: "初年度納付金（学校サイト掲載の令和6年度の数字）" },
    features: [
      "医学・難関大・進学の3クラス制",
      "スポーツの強い学校としても知られる"
    ]
  },
  {
    id: "urawagakuin",
    name: "浦和学院中学校",
    short: "浦和学院",
    type: "共学",
    tier: "安全",
    capacity: "100名（2026年4月開校）",
    url: "https://ugj.jp/about-exam/",
    eventUrl: "https://ugj.jp/event/",
    judge: {
      source: "栄光 第6回アタックテスト（2026年9月）の併願候補",
      lines: [],
      eikohList: "栄光の併願候補では「第1回（4科）」「第5回（2科）」が安全校",
      other: "開校したばかりで、模試の偏差値はまだ出ていません"
    },
    exams2027: [
      { name: "第1回", date: "2027-01-10", time: "午前", subjects: "4科", capacity: "25名", result: "1/10 20:00〜" },
      { name: "第2回", date: "2027-01-10", time: "午後（集合14:30）", subjects: "2科", capacity: "15名", result: "1/10 20:00〜" },
      { name: "第3回", date: "2027-01-11", time: "午前", subjects: "4科／2科", capacity: "20名", result: "募集要項の表記は1/10 20:00〜" },
      { name: "第4回", date: "2027-01-11", time: "午後（集合14:00）", subjects: "自己アピール型", capacity: "10名", result: "募集要項の表記は1/10 20:00〜" },
      { name: "第5回", date: "2027-01-16", time: "午前", subjects: "4科／2科", capacity: "10名", result: "1/16 20:00〜" },
      { name: "第6回", date: "2027-01-16", time: "午後", subjects: "自己アピール型", capacity: "10名", result: "1/16 20:00〜" },
      { name: "第7回", date: "2027-02-09", time: "午前", subjects: "2科", capacity: "10名", result: "2/9 15:00〜" }
    ],
    examNote: "自己アピール型は国語か算数（100点）＋3分のプレゼン（80点）＋活動報告書（20点）。受験料25,000円、1回増えるごとに5,000円。",
    events: [
      { date: "2026-12-20", start: "08:30", end: "12:05", title: "第4回 入試体験会", kind: "体験",
        place: "浦和学院中学校", note: "4科型と自己アピール型。予約制（miraicompass）。東川口駅・浦和美園駅からスクールバスあり。" }
    ],
    lastYear: [
      { when: "2026年10月18日・11月15日・12月12日", what: "入試体験会" },
      { when: "2026年10月3日", what: "カルチャーフェスタ（第1回文化祭・事前予約制）" },
      { when: "2026年11月29日", what: "授業体験会「1日だけ、浦学生。」（小5・6）" }
    ],
    access: {
      address: "埼玉県さいたま市緑区代山629-1",
      lines: [
        "無料スクールバス: 浦和美園駅から約10分",
        "無料スクールバス: 東川口駅から約20分",
        "大宮駅から国際興業バスで約30分"
      ]
    },
    fees: { entrance: 350000, firstYear: 878000, note: "入学手続金35万円（入学金＋施設費）＋年間基本費用52.8万円。ほかに制服・給食費など" },
    features: [
      "2026年4月開校。さいたまブロンコスとバスケットボール教育の協定（2025年10月）",
      "特待はA（手続金35万円免除）・B（入学金免除）・C（施設費免除）、全7回が対象"
    ]
  }
];

/* ルート検索の出発駅（設定画面で変更できます） */
const DEFAULT_HOME = { stationName: "北与野駅" };
