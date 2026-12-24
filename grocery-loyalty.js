// ────────────────────

// 📋 問題文

// 食料品店の複数の顧客について、以下の3つのルールで各顧客のポイント付与額を計算し、
// 全体の合計ポイントを出力します。

// 【ルール1：基本ポイント】

// • 購入金額が 1,000円未満：10ポイント
// • 購入金額が 1,000円以上 5,000円未満：50ポイント
// • 購入金額が 5,000円以上 10,000円未満：100ポイント
// • 購入金額が 10,000円以上：200ポイント

// 【ルール2：曜日ボーナス】

// • 土曜日（day = 1）：基本ポイントに 20% 加算（端数切り上げ）
// • その他（day = 0）：変わらず

// 【ルール3：会員ランク倍率】

// • プレミアム会員（member = 2）：1.5倍（端数切り下げ）
// • 標準会員（member = 1）：1.2倍（端数切り下げ）
// • 非会員（member = 0）：倍率なし

// ────────────────────

// 📥 入力例

// 3
// 5000 0 2
// 8000 1 1
// 500 0 0

// 📤 出力例

// 454

// ────────────────────

// 🧮 計算例

// ケース1：5000円、その他、プレミアム会員

// • ルール1：5000 ≥ 5000 → ポイント 100
// • ルール2：day = 0 → 100
// • ルール3：member = 2 → floor(100 × 1.5) = 150

// ケース2：8000円、土曜日、標準会員

// • ルール1：5000 ≤ 8000 < 10000 → ポイント 100
// • ルール2：day = 1 → ceil(100 × 1.2) = 120
// • ルール3：member = 1 → floor(120 × 1.2) = 144

// ケース3：500円、その他、非会員

// • ルール1：500 < 1000 → ポイント 10
// • ルール2：day = 0 → 10
// • ルール3：member = 0 → 10

// 合計： 150 + 144 + 10 = 454

// ────────────────────

// 実装のコツ：

// • let pointBefore と let pointAfter で2つの変数を使う（discount-total.js と同じ）
// • 各ルール後に pointAfter = pointBefore; で値をコピー
// • ループの最後に totalPoints += pointAfter; で累積加算

const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const n = Number(input[0]);
let totalPoints = 0;

for (let i = 0; i < n; i++) {
  const line = input[i + 1].split(" ");
  let pointBefore = 0;
  let pointAfter = 0;

  // 基本ポイント
  let buy = Number(line[0]);
  if (buy < 1000) {
    pointBefore = 10;
  } else if (1000 <= buy && buy < 5000) {
    pointBefore = 50;
  } else if (5000 <= buy && buy < 10000) {
    pointBefore = 100;
  } else {
    pointBefore = 200;
  }

  // 曜日ボーナス
  let day = Number(line[1]);
  if (day === 1) {
    pointBefore = Math.ceil(pointBefore * 1.2);
  }
  pointAfter = pointBefore;

  // 会員ラングによる倍率
  let member = Number(line[2]);
  if (member === 2) {
    pointAfter = Math.floor(pointAfter * 1.5);
  } else if (member === 1) {
    pointAfter = Math.floor(pointAfter * 1.2);
  }
  totalPoints += pointAfter;
}
console.log(totalPoints);
