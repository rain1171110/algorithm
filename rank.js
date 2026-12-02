// 🎯 新問題：会員ランク判定プログラム

// 📋 問題文

// あなたはオンラインショップの運営者です。購入総額によって、会員を以下のランクに分類する
// 必要があります。

// ランク判定ルール：

// • 「Platinum」 ……購入総額が100,000円以上
// • 「Gold」 ……購入総額が50,000円以上100,000円未満
// • 「Silver」 ……購入総額が10,000円以上50,000円未満
// • 「Bronze」 ……購入総額が1,000円以上10,000円未満
// • 「Normal」 ……購入総額が1,000円未満

// N 人の会員の購入総額が与えられるので、それぞれのランクを判定して出力してください。

// 📥 入力例

// 5
// 150000
// 25000
// 999
// 50000
// 9999

// 📤 出力例

// Platinum
// Silver
// Normal
// Gold
// Bronze

const fs = require("fs");
const input = fs.readFileSync(0, "utf-8").trim().split(/\s+/);

const n = Number(input[0]);

for (let i = 0; i < n; i++) {
  let buy = input[i + 1];
  if (100000 <= Number(buy)) {
    console.log("Platinum");
  } else if (50000 <= Number(buy) && Number(buy) < 100000) {
    console.log("Gold");
  } else if (10000 <= Number(buy) && Number(buy) < 50000) {
    console.log("Silver");
  } else if (1000 <= Number(buy) && Number(buy) < 10000) {
    console.log("Bronze");
  } else {
    console.log("Normal");
  }
}
