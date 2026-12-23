# 通知・お知らせ

利用者に関係する出来事を伝える仕組み。押した直後の結果は[トースト](toast-alert.md)で伝える。

サンプル: `assets/examples/notification.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| ベル型の通知一覧 | ログイン後のどの画面でも、新しい通知を示す | 件数は「99+」を上限にする。一覧を開いただけで、すべて既読にしない |
| 画面端から開くパネル | 店舗や施設のサイトで、休業やイベントを控えめに知らせる | 縦書きの小さなボタンは見落とされやすい |
| 画面隅のカード | イベントや新商品を、写真つきで1つだけ知らせる | 閉じたら再表示しない。スマートフォンでは操作の妨げにならない高さにする |
| 新着バッジ | 既存のメニューに、新しい内容が追加された | 点の色だけにせず、件数か「新着」を文字で示す |
| 受信箱 | 毎日何件も届き、業務の起点になる | 種類と相手で絞り込めるようにし、まとめて既読にできるようにする |
| 通知許可の事前案内 | 通知が役立つ場面で、ブラウザーの通知を使う | ページを開いた直後に求めない。拒否しても使えるようにする |

## 実装の要件

- 件数はボタンの名前に含める（例: 「通知、未読3件」）
- 途中で届いた通知は `role="status"` で控えめに伝え、入力中のフォーカスを動かさない
- 通知を押したら、該当する画面の該当箇所を開く
- 種類ごとに、受け取り方法と停止方法を選べるようにする

## 確認項目

- 既読と未読の違いが、色以外でも分かる
- 0件、100件以上、長い文章でもレイアウトが崩れない
- 別の端末で読んだ通知が未読のまま残らない

## ガイドライン

- [Apple HIG: Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications) / [Apple HIG: Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications) / [Material 3: Badges](https://m3.material.io/components/badges/guidelines)
- [WCAG 4.1.3 ステータスメッセージ](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) / [Bootstrap: Badges](https://getbootstrap.com/docs/5.3/components/badge/)
