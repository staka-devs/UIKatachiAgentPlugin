# モーダル

元の画面の操作を一時的に止め、1つの判断や短い作業に集中してもらう部品。止める理由がなければ、ページ内の表示や別ページにする。

サンプル: `assets/examples/modal.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 確認ダイアログ | 取り消せない、または影響の大きい操作の直前 | 毎回出すと読まれなくなる。戻せる操作には「元に戻す」を使う |
| 補足情報 | 画面を離れずに、用語や条件を手短に確認する | 長い規約やURLで共有したい内容は別ページにする |
| 画像拡大 | 商品や作品を細部まで見る | 前後の移動はボタンとキーボードでも行えるようにする |
| 短い入力 | 2〜3項目で終わり、元の画面へ戻る | 長い入力や、他の画面を見ながらの入力には向かない |
| ボトムシート | スマートフォンで、選択肢や絞り込みを指の届く位置に出す | ドラッグ操作だけにせず、閉じるボタンも置く |
| タイムアウトの警告 | 自動ログアウトや入力の破棄が近い | 残り時間と延長方法を示す。直前ではなく余裕を持って出す |
| 年齢確認 | 閲覧前の年齢確認が必要 | 自己申告だけで足りるかを事前に確認する。断った人の行き先も用意する |
| サイドパネル | 一覧の位置を保ったまま、詳細を見る | 一覧も同時に操作するなら、モーダルにせず横並びの領域にする |

## 実装の要件

- `dialog` 要素を `showModal()` で開く。背面の操作停止とEscキーはブラウザーに任せられる
- 見出しを `aria-labelledby` で結び付ける
- 開いた直後のフォーカスは、確認なら安全な選択肢、入力なら最初の欄、長い説明なら見出しに置く
- 閉じたら、開いたボタンへフォーカスを戻す。そのボタンが消えた場合は、近くの見出しなどに移す
- 確認の文面には対象と結果を書く。ボタンは「はい・いいえ」ではなく「予約を取り消す・戻る」にする
- 入力途中で閉じるときは、内容を残すか、破棄してよいかを確認する
- モーダルの上に別のモーダルを重ねない

## 確認項目

- Tabキーで背面の部品に移動しない
- 画面の高さが低いときや文字を拡大したときも、本文を読めてボタンを押せる
- 背景を押して閉じる場合も、入力や重要な確認が誤って消えない

## ガイドライン

- [APG: Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) / [APG: Alert dialog](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)
- [Apple HIG: Modality](https://developer.apple.com/design/human-interface-guidelines/modality) / [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) / [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- [Material 3: Dialogs](https://m3.material.io/components/dialogs/guidelines) / [Bottom sheets](https://m3.material.io/components/bottom-sheets/guidelines) / [Bootstrap: Modal](https://getbootstrap.com/docs/5.3/components/modal/)
