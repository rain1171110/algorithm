// 🏨 新問題：会員割引の総割引額集計

// 問題文：

// ホテルのデータベースに複数の宿泊予約があります。
// そのうち「実際に割引が適用された人たち」の「割引前から割引後の差額（= 割引額）」
// を全部足して、「総割引額」を出力するプログラムを作成してください。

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

// 16920

// 計算のポイント：

// 割引が適用される条件：

// • プラチナ会員（member = 2） → 常に割引
// • ゴールド会員（member = 1） → 10,000円以上の購入なら割引

// 各人の「割引額 = 割引前の料金 - 割引後の料金」を計算して、全員の割引額を合計する。

const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split("\n");

const n = Number(input[0]);
let totalDiscount = 0;

for (let i = 0; i < n; i++) {
  const line = input[i + 1].split(" ");
  let fee = 0;
  let feeBeforeDiscount = 0;
  let feeAfterDiscount = 0;
  let stay = Number(line[0]);
  // 基本料金
  if (stay === 1) {
    feeBeforeDiscount = 10000;
  } else if (stay === 2) {
    feeBeforeDiscount = 19000;
  } else {
    feeBeforeDiscount = 9000 * stay;
  }
  //   シーズン
  let season = Number(line[1]);
  if (season === 1) {
    feeBeforeDiscount = Math.ceil(feeBeforeDiscount * 1.3);
  }
  feeAfterDiscount = feeBeforeDiscount;

  // 会員
  let member = Number(line[2]);
  if (member === 2) {
    feeAfterDiscount = Math.floor(feeAfterDiscount * 0.85);
  } else if (member === 1) {
    if (10000 <= feeAfterDiscount) {
      feeAfterDiscount = Math.floor(feeAfterDiscount * 0.9);
    }
  }
  totalDiscount += feeBeforeDiscount - feeAfterDiscount;
}
console.log(totalDiscount);
