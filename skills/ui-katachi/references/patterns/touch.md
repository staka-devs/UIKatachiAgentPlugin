# タッチ操作

スワイプや長押しなどの操作。画面からは分からないため補助的な手段とし、同じことができるボタンを必ず用意する。

サンプル: `assets/examples/touch.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| スワイプで操作を表示 | 一覧の1件に、よく使う操作が1〜3個ある | 横にスクロールする部品の中では使わない |
| 端までスワイプして実行 | アーカイブなどの作業を何十件も続ける | 必ず元に戻せるようにする。取り消せない操作には使わない |
| 引っ張って更新 | 新しい順に並ぶ一覧や受信箱 | 更新した時刻を示す。地図など、上下に動かす画面には向かない |
| 長押しでメニューを表示 | 1件に対する操作を、画面を移らずに行いたい | 「…」ボタンからも同じメニューを開けるようにする |
| 長押しで複数選択 | 写真やメールを、まとめて操作する | 「選択」ボタンも置き、選択数を常に表示する |
| 左右のスワイプで選別 | 候補を1件ずつ、残すか見送るかを決める | 比較して選ぶ用途には向かない。1つ前に戻れるようにする |
| ドラッグで並べ替え | 順番に意味がある、短い一覧 | 上下のボタンも付ける。長い一覧では、番号を指定して移動できるようにする |
| ピンチで拡大・縮小 | 図面、写真、地図の細部を見る | 拡大と縮小のボタンを付け、ページ自体の拡大は妨げない |

## 実装の要件

- Pointer Eventsで作り、`touch-action` で縦スクロールをブラウザーに任せる
- わずかな動きでは開始せず、縦と横のどちらに動いたかを判定してから処理する
- `pointercancel` が発生したら元の位置へ戻す
- 結果は `role="status"` で伝える

## 確認項目

- タッチのジェスチャーを一度も使わずに、すべての操作を終えられる
- 画面の端から始まる、端末の「戻る」操作と競合しない
- マウスとキーボードでも同じ結果になる

## ガイドライン

- [WCAG 2.5.1 ポインタのジェスチャ](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html) / [WCAG 2.5.2 ポインタのキャンセル](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html) / [WCAG 2.5.7 ドラッグ動作](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- [Apple HIG: Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures) / [Material 3: Gestures](https://m3.material.io/foundations/interaction/gestures)
