# トースト・アラート

保存や送信の結果、入力エラー、通信の切断を伝える表示。自動で消える表示は、見逃しても支障のない内容だけに使う。

サンプル: `assets/examples/toast-alert.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| トースト | 保存やコピーなどの成功を手短に知らせる | エラーには使わない。5秒以上表示し、フォーカスがある間は消さない |
| 元に戻すボタンつき | 削除やアーカイブを、確認なしですぐに行う | 元に戻せる時間を長めに取り、別の復元方法も用意する |
| エラー一覧 | 項目の多いフォームで、送信後にエラーがある | 各欄のそばにも理由を示す。一覧だけで済ませない |
| 結果のバナー | 変更内容を後で読み返す | 次の画面へ移っても、最初に見える位置に置く |
| 本文中の注意書き | 操作の前に知っておくべきことがある | 1ページに何個も置かない。色だけで種類を分けない |
| 部分的な再読み込み | ページの一部だけ読み込めなかった | 失敗した部分以外は、使える状態を保つ |
| オフラインのお知らせ | 屋外で使うアプリや、入力に時間のかかる画面 | できることを書き、入力した内容は端末に保存する |

## 実装の要件

- 成功は `role="status"`、すぐに対処が必要なものだけ `role="alert"` にする
- 読み上げ用の領域は最初から用意し、中の文章だけを入れ替える
- エラーは「何が起きたか」と「対処方法」を書き、コード番号だけを表示しない
- 続けて表示するときは重ねすぎず、同じ内容は1つにまとめる

## 確認項目

- 画面を拡大している人にも、表示された場所が分かる
- トーストが操作したいボタンや画面下部のメニューを隠さない
- 通信を切った状態で操作しても、入力内容が残る

## ガイドライン

- [WCAG 4.1.3 ステータスメッセージ](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) / [WCAG 3.3.1 エラーの特定](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) / [WCAG 2.2.1 タイミング調整可能](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
- [Material 3: Snackbar](https://m3.material.io/components/snackbar/guidelines) / [GOV.UK: Error summary](https://design-system.service.gov.uk/components/error-summary/) / [Bootstrap: Toasts](https://getbootstrap.com/docs/5.3/components/toasts/) / [Bootstrap: Alerts](https://getbootstrap.com/docs/5.3/components/alerts/)
