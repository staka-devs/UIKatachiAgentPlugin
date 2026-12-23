# 読み込み中

処理が終わるまでの表示。1秒もかからない処理では表示せず、まず処理を速くすることを考える。

サンプル: `assets/examples/loading.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| スケルトン表示 | 一覧やカードなど、表示される形が決まっている | 読み込み後と同じ大きさにし、レイアウトがずれないようにする |
| 一部だけの読み込み | 在庫やグラフだけ遅れて表示される | 読み込めた部分から使えるようにし、失敗も部分ごとに扱う |
| スピナー | 所要時間の分からない、数秒程度の処理 | 10秒を超えそうなら、進捗バーか段階表示に切り替える |
| 進捗バー | 全体の量が分かる、10秒を超える処理 | 止まって見えないようにし、中止ボタンを付ける |
| 画面上端のバー | 現在の画面を残したまま、次の画面を読み込む | 正確な割合に見せない。スクリーンリーダーにも別途伝える |
| 全画面表示 | 支払いの確定など、途中で操作されると困る | 多用しない。画面を閉じてよいかと、後で確認する方法を示す |
| 段階の表示 | 処理量は分からないが、手順が決まっている | 実際に完了した段階だけに印を付け、見せかけの進捗を示さない |

## 実装の要件

- 読み込む範囲に `aria-busy="true"` を付け、開始と完了だけを `role="status"` で伝える
- 割合が分かるときは `progress` に `value` を渡し、分からないときは省く
- 押したボタンは二重操作を防ぎ、その場所で処理中であることを示す
- タイムアウトや失敗のときは、待たせ続けず、再試行できるようにする

## 確認項目

- 低速な回線で、何も変化しない時間が1秒を超えない
- 動きを減らす設定でも、処理中だと分かる
- 途中で戻ったり、別の操作をしたりしたときに、古い結果が後から表示されない

## ガイドライン

- [Material 3: Progress indicators](https://m3.material.io/components/progress-indicators/guidelines) / [Apple HIG: Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) / [Apple HIG: Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
- [Bootstrap: Placeholders](https://getbootstrap.com/docs/5.3/components/placeholders/) / [WCAG 4.1.3 ステータスメッセージ](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
