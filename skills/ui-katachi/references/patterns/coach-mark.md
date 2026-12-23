# コーチマーク・初回ガイド

初めて使う人を助け、新機能を知らせる案内。説明が長くなるなら、画面そのものを分かりやすくするほうが先。

サンプル: `assets/examples/coach-mark.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| スポットライト | 重要な新機能を、一度だけ確実に知らせる | 作業の途中で表示しない。3か所を超えるなら別の方法にする |
| その場で表示するヒント | 操作した直後に、次の一手を伝える | 画面を暗くせず、作業を続けられるようにする |
| 新機能のバッジ | メニューに機能が追加された | 期限を決めて外す。同時に複数のバッジを付けない |
| 初期設定のチェックリスト | 設定が3〜6項目あり、順番は自由 | 完了数を示し、折りたためるようにする |
| 空の状態での案内 | まだ何も登録されていない | イラストだけで終わらせず、最初の操作のボタンを置く |
| ジェスチャーの案内 | スワイプや長押しなど、見えない操作がある | 表示は一度だけにする。同じ操作ができるボタンも置く |
| ウェルカム画面 | アプリの価値を、使う前に伝える | 3枚までにし、1枚目からスキップボタンを表示する |

## 実装の要件

- 表示済みかどうかを利用者ごとに記録し、端末を替えても繰り返さない
- 後から見直せる場所（「使い方」など）を必ず用意する
- 背面を操作できない形は `dialog`、操作できる形は通常の領域として作る
- 案内の対象が画面にないときは表示せず、画面サイズが変わったら位置を調整する

## 確認項目

- スキップしても、同じ機能を自分で見つけられる
- 案内を閉じた後、対象の部品へフォーカスが移る
- 動きを減らす設定では、ジェスチャーの例を静止画で表示する

## ガイドライン

- [Apple HIG: Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) / [Apple HIG: Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help) / [Material 3: Tooltips](https://m3.material.io/components/tooltips/guidelines)
- [WCAG 2.4.3 フォーカス順序](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) / [WCAG 2.2.2 一時停止、停止、非表示](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
