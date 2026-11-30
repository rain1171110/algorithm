// あなたは、1 から 9 の数字が書かれたカードを用いて、簡易的なポーカーで遊ぶことにしました。
// この簡易ポーカーでは手札が 4 枚で、この 4 枚の組み合わせにより以下の 5 種類の役が存在します。

// ・「Four Card」 ...... 同じ数字 4 枚からなる役

// ・「Three Card」 ...... 同じ数字 3 枚とそれ以外の数字 1 枚からなる役

// ・「Two Pair」 ...... 同じ数字 2 枚のペア 2 つからなる役

// ・「One Pair」 ...... 同じ数字 2 枚とそれ以外の相異なる数字 2 枚からなる役

// ・「No Pair」 ...... 上の 4 つ以外（4 枚が全て相異なる数字）

// 簡易ポーカーの手札 4 枚の数字を小さい順に並べたものが N 個与えられるので、それぞれ上の 5 通りのうちどの役にあたるかを判定するプログラムを作成してください。

// 入力例1
// 8
// 7777
// 2229
// 5566
// 2669
// 1689
// 1333
// 1189
// 3588

// 出力例1
// Four Card
// Three Card
// Two Pair
// One Pair
// No Pair
// Three Card
// One Pair
// One Pair

const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(/\s+/);

const n = Number(input[0]);

for (let i = 0; i < n; i++) {
  let hand = input[i + 1];

  if (hand[0] === hand[3]) {
    console.log("Four Card");
  } else if (hand[0] === hand[2] || hand[1] === hand[3]) {
    console.log("Three Card");
  } else if (hand[0] === hand[1] && hand[2] === hand[3]) {
    console.log("Two Pair");
  } else if (
    hand[0] === hand[1] ||
    hand[1] === hand[2] ||
    hand[2] === hand[3]
  ) {
    console.log("One Pair");
  } else {
    console.log("No Pair");
  }
}
