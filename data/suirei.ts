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

export const EQUIPMENT_COLUMNS: { key: keyof CheckCells; label: string }[] = [
  { key: "fire", label: "消防設備" },
  { key: "gen", label: "非常用発電機" },
  { key: "tank", label: "受水槽" },
  { key: "wall", label: "外壁" },
  { key: "door", label: "扉" }
];

const CHECK_CELL_LABELS: Record<string, string> = {
  記録: "記録あり",
  "—": "記録なし",
  備品: "備品の指摘あり",
  位置: "位置の指摘あり",
  下限近: "下限に近い",
  ひび: "ひび割れ"
};

export function checkCellLabel(value: string) {
  return CHECK_CELL_LABELS[value] ?? value;
}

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
    record: "非常用発電機の点検期限切れ（2026/08/28）。非常口前に備品があります。",
    due: "overdue",
    judgment: "conditional",
    shelter: true,
    reason: "非常用発電機の点検期限切れ（2026/08/28）・非常口前の備品",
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
    record: "2026/06/03に外壁の剥離を記録。開設判定は「使用不可」です。",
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
    record: "消火器の位置が図面と異なります。消防設備の点検期限は2026/09/30です。",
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
    reason: "記録なし",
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
    reason: "記録なし",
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
    record: "2026/09/03 点検済み。要配慮者向けの部屋があります。",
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
    record: "受水槽の残留塩素濃度は、記録上の下限に近い状態です。",
    due: "thisMonth",
    judgment: "conditional",
    shelter: true,
    reason: "受水槽の残留塩素濃度が下限に近い",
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
    reason: "指定避難所の対象外",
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
    record: "受水槽の水位が下限に近い状態です。給水は可能です。",
    due: "thisMonth",
    judgment: "conditional",
    shelter: true,
    reason: "受水槽の水位が下限に近い",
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
    record: "外壁にひび割れがあり、西側の扉が完全に閉まりません（2026/07/16）。",
    due: "overdue",
    judgment: "unusable",
    shelter: true,
    reason: "外壁のひび割れ・西側の扉の不具合",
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
    reason: "記録なし",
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
  headline: "総合体育館で搬入口の車両と発電機の点検期限切れを確認",
  confidence: 81,
  confidenceNote: "抽出静止画と平常時の記録が、同じ施設を指している確からしさ",
  conclusion:
    "東側搬入口に車両があり、西側非常口前に備品があります。非常用発電機は点検期限切れ（2026/08/28）で、夜間の電源は未確認です。開設判定は「条件付き使用可」です。日中に開設する場合は、車両と備品を移動してください。",
  frames: [
    {
      id: "b1",
      time: "14:08",
      ago: "44分前",
      cameraId: "CAM-総合-E01",
      file: "/img/b1.png",
      fileName: "b1.png",
      place: "東側搬入口",
      label: "白いバン",
      caption: "白いバンが搬入口をふさいでいます。",
      note: "運転者と車両番号は未確認です。",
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
      label: "人物8名",
      caption: "体育館入口に8名を検知しました。",
      note: "開設前の画像です。人物の身元は未確認です。",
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
      caption: "非常口前に備品があります。",
      note: "2026/09/09に「対応が必要」と判定した場所です。",
      box: { left: 24, top: 53, width: 27, height: 27 }
    }
  ],
  records: [
    "2026/03/18 高木がファイル。非常用発電機の業者紙。次回点検 2026/08/28。期限切れ（K-G3）",
    "2026/09/09 高木が画像確認で「対応が必要」。非常口前の備品（K-F4）"
  ],
  actions: [
    {
      text: "受付予定と、体育館入口にいる人数を照合する（予約台帳は未接続）。",
      href: "/console/integrations"
    },
    {
      text: "東側搬入口の車両を移動できるか、体育施設係に確認する。",
      href: "/console/review"
    },
    {
      text: "非常口前の備品を移動する（2026/09/09の指摘への対応は未完了）。",
      href: "/console/review"
    },
    {
      text: "非常用発電機の点検報告書を確認し、夜間の開設先を検討する。代替候補は北中学校体育館（使用可、収容定員480名、点検日2026/09/08）。",
      href: "/console/facilities?view=shelter&facility=F09"
    }
  ],
  nodes: ["搬入口", "体育館入口", "非常口", "点検記録"]
} as const;

export type ReviewDecision = "needed" | "ok" | "pending";

export const REVIEW_DECISION_LABELS: Record<ReviewDecision, string> = {
  needed: "対応が必要",
  ok: "問題なし",
  pending: "判定未入力"
};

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
    decidedNote: "対応が必要（2026/09/09、高木）"
  },
  {
    id: "van",
    facilityId: "F01",
    facilityName: "翠嶺市総合体育館",
    place: "東側搬入口",
    file: "/img/b1.png",
    fileName: "b1.png",
    knowledge: "K-D3",
    label: "白いバン",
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
  fallback: "このデモで回答できるのは、指定避難所の開設判定、翠嶺市総合体育館の記録、開設判定が「未確認」の施設についての質問です。画面の質問例から選択できます。",
  chips: [
    {
      id: "q1",
      q: "現在、使用可の指定避難所はどこですか？",
      previousQuestion: "今、開設できる避難所はどこですか",
      a: "使用可の指定避難所は12施設で、収容定員の合計は2,385名です。この合計には「未確認」の3施設と「条件付き使用可」の4施設を含めていません。\n\n収容定員が多い上位3施設は、北中学校体育館（480名、点検日2026/09/08）、中央小学校体育館（360名）、南小学校体育館（280名）です。\n\n翠嶺市総合体育館は「条件付き使用可」です。搬入口の車両、非常口前の備品、非常用発電機の点検期限切れ（2026/08/28）が根拠です。桜小学校体育館と東公民館は「使用不可」です。根拠は平常時の外壁・扉の記録です。\n\n実際の開設は職員が判断します。この回答には2026/09/12 14:52時点のデモデータを使用しています。"
    },
    {
      id: "q2",
      q: "翠嶺市総合体育館は避難所として使えますか？",
      previousQuestion: "総合体育館は使えますか",
      a: "翠嶺市総合体育館の開設判定は「条件付き使用可」です。\n\n14:08の抽出静止画（CAM-総合-E01）では、白いバンが東側搬入口をふさいでいます。西側非常口前の備品は、2026/09/09に高木が「対応が必要」と判定した場所にあり、14:36の抽出静止画でも確認できます。非常用発電機の点検期限は2026/08/28で切れています。\n\n夜間の電源は未確認です。日中に開設する場合は、搬入口の車両と非常口前の備品を移動してください。代替候補は北中学校体育館です。"
    },
    {
      id: "q3",
      q: "開設判定が未確認の施設は、なぜ一覧に残っているのですか？",
      previousQuestion: "確認できていない施設はなぜ残していますか",
      a: "川辺小学校体育館、緑が丘公民館、丘陵公民館には、消防設備・非常用発電機・受水槽・外壁・扉の点検記録がありません。収容定員だけでは開設可否を判定できないため、「未確認」として一覧に表示しています。"
    }
  ]
} as const;

export const FACILITY_DOCUMENTS = {
  gym: {
    facilityId: "F01",
    verdictType: "conditional",
    conditionsTitle: "開設条件（対応が必要な項目）",
    conditions: [
      "東側搬入口の車両を移動する",
      "西側非常口前の備品を移動する",
      "夜間の電源は未確認"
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
        text: "白いバン（東側搬入口）",
        refId: "CAM-総合-E01"
      }
    ],
    lastRecordDate: "2026/03/18",
    recorder: "高木（総務）",
    inspections: [
      { item: "消防設備", status: "action", statusLabel: "対応が必要", note: "非常口前の備品あり（2026/09/09 追加）", refId: "K-F4" },
      { item: "非常用発電機", status: "expired", statusLabel: "期限切れ", note: "保守業者の点検報告書を保管済み。次回点検期限は2026/08/28です。", refId: "K-G3" },
      { item: "受水槽", status: "ok", statusLabel: "正常", note: "2026/03/18 時点、水位は下限を超えていた。断水の記録なし", refId: "—" },
      { item: "外壁", status: "none", statusLabel: "記録なし", note: "記録なし", refId: "—" },
      { item: "扉", status: "partial", statusLabel: "一部記録あり", note: "常用扉の記録なし。搬入口は 2026/09/12 の静止画のみ", refId: "CAM-総合-E01" }
    ],
    stamped: false
  },

  north: {
    facilityId: "F10",
    verdictType: "available",
    conditionsTitle: "確認事項（特に支障なし）",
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
    conditionsTitle: "使用不可の理由（安全上の問題）",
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

export type IntegrationStatus = "connected" | "checking" | "unlinked";

export const INTEGRATION_STATUS_LABELS: Record<IntegrationStatus, string> = {
  connected: "接続済み",
  checking: "確認中",
  unlinked: "未接続"
};

export type Integration = {
  id: string;
  name: string;
  method: string;
  status: IntegrationStatus;
  note: string;
  lastSync: string;
  inspectionDue?: string;
  covered: number;
  total: number;
  scopeNote: string;
  issueTitle: string;
  issueDetail: string;
  fields: { name: string; state: string; ok: boolean }[];
};

export const INTEGRATIONS: Integration[] = [
  {
    id: "facility-master",
    name: "施設台帳",
    method: "CSV自動連携",
    status: "connected",
    note: "22施設の名前と種別",
    lastSync: "2026/09/12 06:00",
    covered: 22,
    total: 22,
    scopeNote: "22/22施設",
    issueTitle: "正常に自動同期されています",
    issueDetail: "毎朝06:00に、庁内基幹サーバーから管理対象22施設の名称・種別・収容定員を取得しています。未取得の項目はありません。",
    fields: [
      { name: "施設名・コード", state: "自動取得", ok: true },
      { name: "施設種別（体育館等）", state: "自動取得", ok: true },
      { name: "収容定員（台帳）", state: "自動取得", ok: true },
      { name: "地区区分", state: "自動取得", ok: true }
    ]
  },
  {
    id: "stock-master",
    name: "備蓄台帳",
    method: "Excel取込",
    status: "connected",
    note: "日数。記録がない施設は空欄",
    lastSync: "2026/09/10 17:15",
    covered: 19,
    total: 22,
    scopeNote: "19/22施設",
    issueTitle: "接続済み（一部施設は空欄あり）",
    issueDetail: "防災危機管理課のExcel台帳を取り込んでいます。児童館など3施設は備蓄品目が未登録のため、空欄で表示します。",
    fields: [
      { name: "飲料水・食料（日数）", state: "Excel取込", ok: true },
      { name: "毛布・簡易トイレ数", state: "Excel取込", ok: true },
      { name: "消費期限アラート", state: "自動計算", ok: true },
      { name: "未登録3施設", state: "空欄扱い", ok: false }
    ]
  },
  {
    id: "fire-inspection",
    name: "消防設備の点検紙",
    method: "OCR読取・職員確認",
    status: "connected",
    note: "点検期限と、設備の位置に関する指摘",
    lastSync: "2026/09/09 14:20",
    covered: 21,
    total: 22,
    scopeNote: "21/22施設",
    issueTitle: "OCR読取・職員確認で連携中",
    issueDetail: "点検報告書のPDFをOCRで項目抽出し、指摘事項（非常口前の備品、消火器位置など）を施設一覧とインシデントへ反映済みです。",
    fields: [
      { name: "次回点検期限", state: "OCR抽出済", ok: true },
      { name: "指摘内容（備品・位置）", state: "確認済", ok: true },
      { name: "ナレッジ参照ID", state: "自動採番", ok: true }
    ]
  },
  {
    id: "inspection-log",
    name: "点検記録の転記",
    method: "フォルダ監視",
    status: "connected",
    note: "高木がファイルした日付",
    lastSync: "2026/09/12 11:30",
    covered: 20,
    total: 22,
    scopeNote: "20/22施設",
    issueTitle: "共有フォルダ監視で自動反映",
    issueDetail: "総務担当（高木）が共有フォルダに格納した点検記録ファイルの更新日時とファイル名を自動取り込みしています。",
    fields: [
      { name: "格納日時・記録日", state: "自動取得", ok: true },
      { name: "担当者名", state: "フォルダ名抽出", ok: true },
      { name: "添付PDFリンク", state: "紐付け済", ok: true }
    ]
  },
  {
    id: "water-tank",
    name: "受水槽・給水",
    method: "API連携",
    status: "connected",
    note: "水位、残留塩素濃度、断水の有無",
    lastSync: "2026/09/12 14:45",
    covered: 22,
    total: 22,
    scopeNote: "22/22施設",
    issueTitle: "15分間隔のAPI自動連携が稼働中",
    issueDetail: "水道局の監視システムとAPIで接続しています。全22施設の受水槽の水位、残留塩素濃度、断水アラートを15分間隔で取得します。",
    fields: [
      { name: "受水槽水位（下限判定）", state: "API自動", ok: true },
      { name: "残留塩素濃度", state: "API自動", ok: true },
      { name: "断水・減圧アラート", state: "API自動", ok: true }
    ]
  },
  {
    id: "generator",
    name: "非常用発電機",
    method: "保守業者の点検報告書（PDF）",
    status: "checking",
    note: "保守業者の点検報告書はありますが、試験結果の記載項目が統一されていません。",
    lastSync: "記録なし",
    inspectionDue: "2026/08/28",
    covered: 14,
    total: 22,
    scopeNote: "14/22施設",
    issueTitle: "書式が未統一のため、一部の項目を取得できていません",
    issueDetail: "保守業者の点検報告書は受領済みです。負荷試験の結果や燃料残量の書式が統一されておらず、8施設の項目を整理できていません。総合体育館の点検期限は2026/08/28で切れています。",
    fields: [
      { name: "次回点検日", state: "一部抽出（14/22）", ok: false },
      { name: "無負荷・負荷試験結果", state: "書式が未統一", ok: false },
      { name: "燃料残量（%）", state: "PDFで確認", ok: false },
      { name: "業者点検紙PDF", state: "ファイル保管済", ok: true }
    ]
  },
  {
    id: "fixed-camera",
    name: "固定カメラの静止画",
    method: "カメラから静止画を抽出（RTSP）",
    status: "checking",
    note: "総合体育館のカメラ3台から静止画を抽出しています。公民館と学校のカメラは未接続です。",
    lastSync: "2026/09/12 14:36",
    covered: 1,
    total: 22,
    scopeNote: "1/22施設（3台）",
    issueTitle: "総合体育館のみ先行接続・他21施設が未接続",
    issueDetail: "翠嶺市総合体育館のカメラ3台（東側搬入口・北側入口・西側非常口）から静止画を抽出し、AIで検知しています。公民館と学校はネットワークの開通待ちです。",
    fields: [
      { name: "静止画スナップショット", state: "3台のみ稼働", ok: true },
      { name: "AI物体検知（車両/人物/備品）", state: "総合体育館のみ", ok: true },
      { name: "公民館・学校カメラ接続", state: "未接続（21施設）", ok: false }
    ]
  },
  {
    id: "outer-wall",
    name: "外壁・躯体",
    method: "紙台帳",
    status: "unlinked",
    note: "紙台帳で管理しています。桜小学校体育館と東公民館の記録のみ手入力済みです。",
    lastSync: "未連携",
    covered: 2,
    total: 22,
    scopeNote: "2/22施設（手入力）",
    issueTitle: "紙台帳で管理中（システム未接続）",
    issueDetail: "法定点検の結果は建築課の紙台帳で管理しており、システムは未接続です。桜小学校体育館と東公民館の2施設は、危険箇所の記録を手入力で反映しています。",
    fields: [
      { name: "法定点検日", state: "手入力のみ（2施設）", ok: false },
      { name: "剥離・ひび割れ指摘", state: "紙台帳に記載", ok: false },
      { name: "現地写真添付", state: "添付なし", ok: false },
      { name: "立入制限フラグ", state: "手動反映", ok: false }
    ]
  }
];

export function dueLabel(due: DueKind): string {
  if (due === "overdue") return "期限切れ";
  if (due === "thisMonth") return "今月が期限";
  if (due === "recorded") return "記録あり";
  return "記録なし";
}

export function judgmentLabel(j: Judgment): string {
  if (j === "usable") return "使用可";
  if (j === "conditional") return "条件付き使用可";
  if (j === "unusable") return "使用不可";
  return "未確認";
}

export function formatCapacity(n: number): string {
  return n.toLocaleString("ja-JP");
}
