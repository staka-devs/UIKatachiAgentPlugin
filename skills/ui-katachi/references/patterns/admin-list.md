# 管理画面の一覧

注文や予定などのデータを一覧にし、その場で処理するための画面。閲覧や比較が目的の表は [table.md](table.md) を参照。

サンプル: `assets/examples/admin-list.html`

## 選び方

### データを編集する

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 行ごとの操作ボタン | 1件ずつ操作する | よく使う操作を1つ表示し、残りは「…」にまとめる。削除は離して置く |
| 行単位の編集 | 編集する項目が2〜4つ | 同時に編集できるのは1行だけにする。保存とキャンセルは同じ行に置く |
| 行の追加・削除 | 見積もりや経費の明細 | 合計をすぐに再計算し、削除した行は元に戻せるようにする |
| 一括編集 | 複数のデータに同じ値を設定する | 対象の件数と変更内容を、実行前に文章で示す |

### 表示を変える

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 列の表示切り替え | 列が8つを超え、人によって必要な列が異なる | 名前の列は非表示にできないようにし、初期状態に戻せるようにする |
| ビューの保存 | 同じ絞り込みを毎日使う | 個人用か、チーム共有かを区別する |
| カンバン | 業務が段階ごとに進む | ドラッグ以外に、ボタンでも移動できるようにする |
| ガントチャート | 期間の重なり、順序、遅れを把握する | 今日の位置に線を引き、日付は表でも確認できるようにする |
| 一覧と詳細の2分割 | 複数の詳細を続けて確認する | 狭い画面では、一覧と詳細を別の画面に分ける |

## 実装の要件

- 並び順、絞り込み、ページ番号をURLに残し、戻ったときに同じ状態を再現する
- 「すべて選択」の対象が、表示中のページだけか全件かを明記する
- 操作の後は、削除された行の次の行か見出しへフォーカスを移す

## 確認項目

- 0件、1件、数万件、長い名前でも使える
- 一括編集の一部が失敗したとき、どれが失敗したか分かる

## ガイドライン

- [WAI-ARIA APG: Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) / [WCAG 2.5.7 ドラッグ動作](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) / [WCAG 4.1.3 ステータスメッセージ](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- [Apple HIG: Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) / [Material 3: Canonical layouts](https://m3.material.io/foundations/layout/canonical-layouts) / [W3C: 表の作り方](https://www.w3.org/WAI/tutorials/tables/)
