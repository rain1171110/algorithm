// ────────────────────

// 🏨 新問題：VIP会員の宿泊実績集計

// 問題文：

// ホテルのデータベースに複数の宿泊予約があります。
// そのうち「プラチナ会員（member = 2）で、最終料金が30,000円以上の人」だけを抽出して、
// その人たちの最終料金を出力するプログラムを作成してください。

// 入力：

// 5
// 1 0 2
// 3 1 2
// 2 0 1
// 4 1 2
// 2 1 0

// 入力形式：

// • 第1行：テストケース数 N
// • 以降N行：「宿泊日数 シーズン 会員ランク」

// 出力例：

// 39780

// 計算のポイント：

// 1. hotel.js のルール1→2→3を使って、全員の最終料金を計算する
// 2. その中で「プラチナ会員 AND 最終料金 ≥ 30,000円」の人だけ 抽出して出力

// ────────────────────

const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const n = Number(input[0]);

for (let i = 0; i < n; i++) {
  const line = input[i + 1].split(" ");
  let fee = 0;
  let stay = Number(line[0]);
  // 基本料金
  if (stay === 1) {
    fee = 10000;
  } else if (stay === 2) {
    fee = 19000;
  } else {
    fee = 9000 * stay;
  }
  //   シーズン
  let season = Number(line[1]);
  if (season === 1) {
    fee = Math.ceil(fee * 1.3);
  }
  // 会員
  let member = Number(line[2]);
  if (member === 2) {
    fee = Math.floor(fee * 0.85);
  } else if (member === 1) {
    if (10000 <= fee) {
      fee = Math.floor(fee * 0.9);
    }
  }
  if(member ===2 && 30000<= fee) {
    console.log(fee);
  }
}
