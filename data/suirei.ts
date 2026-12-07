export const DEMO_NOW = "2026/09/12 14:52";
export const DEMO_CLOCK = "14:52";
export const DEMO_DATE = "2026/09/12";

export type DueKind = "overdue" | "thisMonth" | "recorded" | "none";
export type Judgment = "usable" | "conditional" | "unusable" | "unknown";

export type CheckCells = {
  fire: string;
  gen: string;
  tank: string;
  wall: string;
  door: string;
};

export type Facility = {
  id: string;
  name: string;
  kind: string;
  capacity: number | null;
  stock: string;
  water: string;
  record: string;
  due: DueKind;
  judgment: Judgment;
  shelter: boolean;
  reason: string;
  cells: CheckCells;
  map: { x: number; y: number };
};

export const FACILITIES: Facility[] = [
  {
    id: "F01",
    name: "翠嶺市総合体育館",
    kind: "総合体育館",
    capacity: 720,
    stock: "5日",
    water: "なし",
    record: "非常用発電機 期限切れ（2026/08/28）。非常口前に備品",
    due: "overdue",
    judgment: "conditional",
    shelter: true,
    reason: "発電機 2026/08/28 · 非常口",
    cells: { fire: "備品", gen: "期限切れ", tank: "記録", wall: "—", door: "—" },
    map: { x: 48, y: 36 }
  },
  {
    id: "F10",
    name: "北公民館",
    kind: "公民館",
    capacity: 120,
    stock: "3日",
    water: "なし",
    record: "2026/08/14 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/08/14 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 50, y: 16 }
  },
  {
    id: "F11",
    name: "南公民館",
    kind: "公民館",
    capacity: 100,
    stock: "3日",
    water: "なし",
    record: "2026/08/11 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/08/11 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 52, y: 72 }
  },
  {
    id: "F12",
    name: "東公民館",
    kind: "公民館",
    capacity: 90,
    stock: "2日",
    water: "なし",
    record: "外壁の剥離。2026/06/03 記録。開設に使わない",
    due: "overdue",
    judgment: "unusable",
    shelter: true,
    reason: "外壁の剥離（2026/06/03）",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "剥離", door: "記録" },
    map: { x: 74, y: 40 }
  },
  {
    id: "F13",
    name: "西公民館",
    kind: "公民館",
    capacity: 110,
    stock: "3日",
    water: "なし",
    record: "2026/09/01 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/01 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 26, y: 40 }
  },
  {
    id: "F14",
    name: "中央公民館",
    kind: "公民館",
    capacity: 140,
    stock: "4日",
    water: "なし",
    record: "消火器の位置が図面と違う。消防設備の期限は 2026/09/30",
    due: "thisMonth",
    judgment: "conditional",
    shelter: true,
    reason: "消火器の位置",
    cells: { fire: "位置", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 46, y: 48 }
  },
  {
    id: "F15",
    name: "緑が丘公民館",
    kind: "公民館",
    capacity: 100,
    stock: "記録なし",
    water: "記録なし",
    record: "記録なし",
    due: "none",
    judgment: "unknown",
    shelter: true,
    reason: "記録がない",
    cells: { fire: "—", gen: "—", tank: "—", wall: "—", door: "—" },
    map: { x: 34, y: 78 }
  },
  {
    id: "F16",
    name: "川辺公民館",
    kind: "公民館",
    capacity: 80,
    stock: "2日",
    water: "なし",
    record: "2026/07/29 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/07/29 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 64, y: 80 }
  },
  {
    id: "F17",
    name: "桜公民館",
    kind: "公民館",
    capacity: 100,
    stock: "3日",
    water: "なし",
    record: "2026/08/25 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/08/25 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 38, y: 62 }
  },
  {
    id: "F18",
    name: "丘陵公民館",
    kind: "公民館",
    capacity: 90,
    stock: "記録なし",
    water: "記録なし",
    record: "記録なし",
    due: "none",
    judgment: "unknown",
    shelter: true,
    reason: "記録がない",
    cells: { fire: "—", gen: "—", tank: "—", wall: "—", door: "—" },
    map: { x: 70, y: 22 }
  },
  {
    id: "F19",
    name: "南丘公民館",
    kind: "公民館",
    capacity: 95,
    stock: "3日",
    water: "なし",
    record: "2026/09/04 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/04 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 58, y: 64 }
  },
  {
    id: "F21",
    name: "北福祉センター",
    kind: "福祉センター",
    capacity: 160,
    stock: "4日",
    water: "なし",
    record: "2026/09/03 点検済み。要配慮者の部屋あり",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/03 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 42, y: 24 }
  },
  {
    id: "F22",
    name: "南福祉センター",
    kind: "福祉センター",
    capacity: 150,
    stock: "3日",
    water: "なし",
    record: "受水槽の残留塩素が記録の下限近く",
    due: "thisMonth",
    judgment: "conditional",
    shelter: true,
    reason: "受水槽 残留塩素",
    cells: { fire: "記録", gen: "記録", tank: "下限近", wall: "記録", door: "記録" },
    map: { x: 60, y: 74 }
  },
  {
    id: "F20",
    name: "翠嶺市庁舎",
    kind: "市庁舎",
    capacity: null,
    stock: "職員用",
    water: "なし",
    record: "2026/09/05 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: false,
    reason: "指定避難所ではない",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 50, y: 50 }
  },
  {
    id: "F02",
    name: "南小学校体育館",
    kind: "小学校体育館",
    capacity: 280,
    stock: "5日",
    water: "なし",
    record: "2026/09/02 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/02 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 48, y: 84 }
  },
  {
    id: "F03",
    name: "東小学校体育館",
    kind: "小学校体育館",
    capacity: 260,
    stock: "4日",
    water: "なし",
    record: "2026/08/19 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/08/19 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 78, y: 52 }
  },
  {
    id: "F04",
    name: "西小学校体育館",
    kind: "小学校体育館",
    capacity: 240,
    stock: "4日",
    water: "なし",
    record: "2026/08/21 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/08/21 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 20, y: 54 }
  },
  {
    id: "F05",
    name: "中央小学校体育館",
    kind: "小学校体育館",
    capacity: 360,
    stock: "5日",
    water: "なし",
    record: "2026/09/04 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/04 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 40, y: 56 }
  },
  {
    id: "F06",
    name: "緑小学校体育館",
    kind: "小学校体育館",
    capacity: 300,
    stock: "3日",
    water: "なし",
    record: "受水槽 水位が下限近く。給水は可",
    due: "thisMonth",
    judgment: "conditional",
    shelter: true,
    reason: "受水槽 水位",
    cells: { fire: "記録", gen: "記録", tank: "下限近", wall: "記録", door: "記録" },
    map: { x: 28, y: 70 }
  },
  {
    id: "F07",
    name: "桜小学校体育館",
    kind: "小学校体育館",
    capacity: 220,
    stock: "2日",
    water: "なし",
    record: "外壁のひび。西側扉が閉まり切らない（2026/07/16）",
    due: "overdue",
    judgment: "unusable",
    shelter: true,
    reason: "外壁のひび · 扉",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "ひび", door: "隙間" },
    map: { x: 32, y: 86 }
  },
  {
    id: "F08",
    name: "川辺小学校体育館",
    kind: "小学校体育館",
    capacity: 240,
    stock: "記録なし",
    water: "記録なし",
    record: "記録なし",
    due: "none",
    judgment: "unknown",
    shelter: true,
    reason: "記録がない",
    cells: { fire: "—", gen: "—", tank: "—", wall: "—", door: "—" },
    map: { x: 72, y: 82 }
  },
  {
    id: "F09",
    name: "北中学校体育館",
    kind: "中学校体育館",
    capacity: 480,
    stock: "5日",
    water: "なし",
    record: "2026/09/08 点検済み",
    due: "recorded",
    judgment: "usable",
    shelter: true,
    reason: "2026/09/08 点検済み",
    cells: { fire: "記録", gen: "記録", tank: "記録", wall: "記録", door: "記録" },
    map: { x: 56, y: 18 }
  }
];

export const DASHBOARD = {
  facilities: 22,
  shelters: 21,
  usableShelters: 12,
  usableCapacity: 2385,
  conditional: 4,
  unusable: 2,
  unknown: 3,
  incidentId: "INC-20260912-007",
  integrations: "5 / 8"
} as const;

export const INCIDENT = {
  id: "INC-20260912-007",
  facilityId: "F01",
  facilityName: "翠嶺市総合体育館",
  judgment: "conditional" as Judgment,
  headline: "搬入口の車両と、発電機の期限切れが同じ体育館に残っている",
  confidence: 81,
  confidenceNote: "抽出静止画と平常時の記録が、同じ施設を指している確からしさ",
  conclusion:
    "東側の搬入口が車両で狭く、西側の非常口前に備品がある。夜間の電源は、発電機の点検期限が 2026/08/28 で切れており確認できていない。条件付きで使える。白天に開設するなら、搬入口の車両と非常口前の備品を先にどかす。",
  frames: [
    {
      id: "b1",
      time: "14:08",
      ago: "44分前",
      cameraId: "CAM-総合-E01",
      file: "/img/b1.png",
      fileName: "b1.png",
      place: "東側搬入口",
      label: "車両 白バン",
      caption: "白バンが搬入口をふさいでいる",
      note: "運転者もナンバーも見ていない",
      box: { left: 24, top: 37, width: 28, height: 34 }
    },
    {
      id: "b2",
      time: "14:21",
      ago: "31分前",
      cameraId: "CAM-総合-N02",
      file: "/img/b2.png",
      fileName: "b2.png",
      place: "体育館入口",
      label: "人物 8名",
      caption: "入口に8人いる",
      note: "個人は分からない。開設前に人が来ている",
      box: { left: 18, top: 41, width: 30, height: 16 }
    },
    {
      id: "b3",
      time: "14:36",
      ago: "16分前",
      cameraId: "CAM-総合-W03",
      file: "/img/b3.png",
      fileName: "b3.png",
      place: "西側非常口",
      label: "備品",
      caption: "非常口の前に備品がある",
      note: "2026/09/09 の「対応が必要」と同じ場所",
      box: { left: 24, top: 53, width: 27, height: 27 }
    }
  ],
  records: [
    "2026/03/18 高木がファイル。非常用発電機の業者紙。次回点検 2026/08/28。期限切れ（K-G3）",
    "2026/09/09 高木が画像確認で「対応が必要」。非常口前の備品（K-F4）"
  ],
  actions: [
    {
      text: "受付予定と、体育館入口に来ている人の数を照合する（予約台帳は未接続）",
      href: "/console/integrations"
    },
    {
      text: "東側搬入口の車両をどかせるか、体育施設係に確認する",
      href: "/console/review"
    },
    {
      text: "非常口前の備品をどかす（2026/09/09 の「対応が必要」が未了）",
      href: "/console/review"
    },
    {
      text: "発電機の業者紙を見て、今夜の電源を別施設にするか決める。第一の代替は北中学校体育館（点検 2026/09/08、使える、収容 480）",
      href: "/console/facilities?view=shelter&facility=F09"
    }
  ],
  nodes: ["搬入口", "体育館入口", "非常口", "点検記録"]
} as const;

export type ReviewDecision = "needed" | "ok" | "pending";

export type ReviewItem = {
  id: "exit" | "van" | "extinguisher";
  facilityId: string;
  facilityName: string;
  place: string;
  file: string;
  fileName: string;
  knowledge: string;
  label?: string;
  box?: { left: number; top: number; width: number; height: number };
  ratio?: "wide" | "photo";
  initial: ReviewDecision;
  decidedNote?: string;
};

export const REVIEW_ITEMS: ReviewItem[] = [
  {
    id: "exit",
    facilityId: "F01",
    facilityName: "翠嶺市総合体育館",
    place: "非常口前の備品",
    file: "/img/c1.png",
    fileName: "c1.png",
    knowledge: "K-F4",
    ratio: "photo",
    initial: "needed",
    decidedNote: "対応が必要（2026/09/09 高木）"
  },
  {
    id: "van",
    facilityId: "F01",
    facilityName: "翠嶺市総合体育館",
    place: "東側搬入口",
    file: "/img/b1.png",
    fileName: "b1.png",
    knowledge: "K-D3",
    label: "車両 白バン",
    initial: "pending",
    box: { left: 24, top: 37, width: 28, height: 34 }
  },
  {
    id: "extinguisher",
    facilityId: "F14",
    facilityName: "中央公民館",
    place: "消火器の位置",
    file: "/img/c2.png",
    fileName: "c2.png",
    knowledge: "K-F2",
    label: "消火器",
    ratio: "photo",
    initial: "pending",
    box: { left: 49, top: 44, width: 20, height: 38 }
  }
];

export const QA = {
  fallback:
    "このデモでは、開設できる場所と、翠嶺市総合体育館の記録だけを固定の文で返しています。",
  chips: [
    {
      id: "q1",
      q: "今、開設できる避難所はどこですか",
      a: "使える指定避難所は 12。収容の合計は 2,385。確認できていない 3 と、条件付き 4 は入れていません。\n\n収容が大きい順の先頭は、北中学校体育館（480、点検 2026/09/08）、中央小学校体育館（360）、南小学校体育館（280）です。\n\n翠嶺市総合体育館は条件付きです。搬入口の車両、非常口前の備品、発電機の期限切れ（2026/08/28）が理由です。使えないのは桜小学校体育館と東公民館です。理由は平常時の外壁と扉の記録です。\n\n決めるのは人です。この回答は 2026/09/12 14:52 のモックです。"
    },
    {
      id: "q2",
      q: "総合体育館は使えますか",
      a: "条件付きで使えます。使えない、ではありません。\n\n理由は3つです。東側搬入口を白バンがふさいでいること（14:08、CAM-総合-E01）。西側非常口の前に備品があること（2026/09/09 に高木が対応が必要と入力。14:36 の静止画は同じ場所）。非常用発電機の点検期限が 2026/08/28 で切れていること。\n\n夜間の電源は確認できていません。白天に開設するなら、車両と備品を先にどかしてください。代替は北中学校体育館です。"
    },
    {
      id: "q3",
      q: "確認できていない施設はなぜ残していますか",
      a: "川辺小学校体育館、緑が丘公民館、丘陵公民館には、消防・発電機・受水槽・外壁・扉の記録がありません。台帳に収容人数があっても、開設の判定には使っていません。記録がない施設を、画面が埋めないためです。"
    }
  ]
} as const;

export const FACILITY_DOCUMENTS = {
  gym: {
    facilityId: "F01",
    verdictType: "conditional",
    verdictLabel: "判定：条件付きで使える",
    conditionsTitle: "いまの条件（解消が必要な項目）",
    conditions: [
      "東側搬入口の車両をどかす",
      "西側非常口前の備品をどかす",
      "夜間電源は未確認"
    ],
    evidences: [
      {
        no: 1,
        date: "2026/03/18",
        type: "点検記録",
        text: "発電機 次回点検 2026/08/28（期限切れ）",
        refId: "K-G3"
      },
      {
        no: 2,
        date: "2026/09/09",
        type: "画像確認",
        text: "非常口前の備品。対応が必要（高木・総務）",
        refId: "K-F4"
      },
      {
        no: 3,
        date: "2026/09/12 14:08",
        type: "抽出静止画",
        text: "車両 白バン（東側搬入口）",
        refId: "CAM-総合-E01"
      }
    ],
    lastRecordDate: "2026/03/18",
    recorder: "高木（総務）",
    inspections: [
      { item: "消防設備", status: "action", statusLabel: "要対応", note: "非常口前の備品あり（2026/09/09 追加）", refId: "K-F4" },
      { item: "非常用発電機", status: "expired", statusLabel: "期限切れ", note: "業者紙をファイル。次回点検 2026/08/28", refId: "K-G3" },
      { item: "受水槽", status: "ok", statusLabel: "正常", note: "2026/03/18 時点、水位は下限を超えていた。断水の記録なし", refId: "—" },
      { item: "外壁", status: "none", statusLabel: "未記録", note: "記録なし", refId: "—" },
      { item: "扉", status: "partial", statusLabel: "一部のみ", note: "常用扉の記録なし。搬入口は 2026/09/12 の静止画のみ", refId: "CAM-総合-E01" }
    ],
    stamped: false
  },

  north: {
    facilityId: "F10",
    verdictType: "available",
    verdictLabel: "判定：そのまま使える",
    conditionsTitle: "確認事項（特段の支障なし）",
    conditions: [
      "全5設備項目の定期点検が有効期限内",
      "正面エントランスの滞水疑いは現地確認済み（排水良好・通行支障なし）"
    ],
    evidences: [
      {
        no: 1,
        date: "2026/08/20",
        type: "点検記録",
        text: "消防設備・発電機・受水槽・外壁・扉 いずれも異常なし",
        refId: "K-N1"
      },
      {
        no: 2,
        date: "2026/09/12 14:20",
        type: "画像確認",
        text: "正面エントランス滞水疑い → 問題なし（佐藤・防災課）",
        refId: "K-E2"
      }
    ],
    lastRecordDate: "2026/08/20",
    recorder: "佐藤（防災課）",
    inspections: [
      { item: "消防設備", status: "ok", statusLabel: "正常", note: "消火器・誘導灯ともに有効期限内", refId: "K-N1" },
      { item: "非常用発電機", status: "ok", statusLabel: "正常", note: "試運転良好。燃料残量90%以上", refId: "K-N2" },
      { item: "受水槽", status: "ok", statusLabel: "正常", note: "水位・水質とも基準値内", refId: "K-N3" },
      { item: "外壁", status: "ok", statusLabel: "正常", note: "目視異常なし", refId: "K-N4" },
      { item: "扉", status: "ok", statusLabel: "正常", note: "非常口・正面自動ドアとも開閉良好", refId: "CAM-北公-N01" }
    ],
    stamped: true
  },

  east: {
    facilityId: "F12",
    verdictType: "unavailable",
    verdictLabel: "判定：使えない（開設不可）",
    conditionsTitle: "開設不可の理由（重大な安全リスク）",
    conditions: [
      "西側外壁にタイル剥離および亀裂を確認（強風時の落下危険あり）",
      "外壁補修および安全確認完了まで立入制限が必要"
    ],
    evidences: [
      {
        no: 1,
        date: "2026/05/12",
        type: "点検記録",
        text: "外壁の打診検査で浮き・剥離を指摘（補修手配中）",
        refId: "K-W1"
      },
      {
        no: 2,
        date: "2026/09/12 13:45",
        type: "抽出静止画",
        text: "西側外壁 剥離・ひび割れ拡大疑い（AI信頼度 82%）",
        refId: "CAM-東公-W02"
      }
    ],
    lastRecordDate: "2026/05/12",
    recorder: "高木（総務）",
    inspections: [
      { item: "消防設備", status: "ok", statusLabel: "正常", note: "異常なし", refId: "K-E1" },
      { item: "非常用発電機", status: "ok", statusLabel: "正常", note: "試運転良好", refId: "K-E2" },
      { item: "受水槽", status: "ok", statusLabel: "正常", note: "水位正常", refId: "—" },
      { item: "外壁", status: "action", statusLabel: "剥離・危険", note: "西側外壁に剥離あり。強風時の落下危険により立入制限", refId: "K-W1" },
      { item: "扉", status: "ok", statusLabel: "正常", note: "開閉異常なし", refId: "—" }
    ],
    stamped: false
  }
} as const;

export const INTEGRATIONS = [
  { name: "施設台帳", status: "connected" as const, note: "22施設の名前と種別" },
  { name: "備蓄台帳", status: "connected" as const, note: "日数。記録がない施設は空欄" },
  { name: "消防設備の点検紙", status: "connected" as const, note: "期限と位置の指摘" },
  { name: "点検記録の転記", status: "connected" as const, note: "高木がファイルした日付" },
  { name: "受水槽・給水", status: "connected" as const, note: "水位と残留塩素。断水の有無" },
  { name: "非常用発電機", status: "checking" as const, note: "業者紙はある。試験の値が項目としてそろっていない" },
  { name: "固定カメラの静止画", status: "checking" as const, note: "総合体育館の3台だけ抽出できている。公民館と学校は未接続" },
  { name: "外壁・躯体", status: "unlinked" as const, note: "紙のまま。桜小学校体育館と東公民館は手入力の記録だけ" }
];

export function dueLabel(due: DueKind): string {
  if (due === "overdue") return "期限切れ";
  if (due === "thisMonth") return "今月";
  if (due === "recorded") return "記録済み";
  return "記録なし";
}

export function judgmentLabel(j: Judgment): string {
  if (j === "usable") return "使える";
  if (j === "conditional") return "条件付きで使える";
  if (j === "unusable") return "使えない";
  return "確認できていない";
}

export function formatCapacity(n: number): string {
  return n.toLocaleString("ja-JP");
}
