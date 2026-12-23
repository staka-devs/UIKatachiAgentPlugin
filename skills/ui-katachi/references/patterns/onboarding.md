# オンボーディング

利用開始直後の数分を支える部品。説明を読んでもらうより、早く1つの操作を体験してもらう。画面の一部を指し示す案内は「コーチマーク・初回ガイド」を参照する。

サンプル: `assets/examples/onboarding.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 機能紹介のスライド | 名前だけでは、どのようなアプリか分からない | 3枚までにし、いつでもスキップできるようにする |
| 質問に応じた提案 | 人によって見せる内容が変わる | 回答を、すぐ次の画面に反映する |
| 登録前のお試し | 使ってみないと、価値が伝わらない | データが端末にだけ保存されることと、消える条件を示す |
| 必要な時点での会員登録 | 保存や注文など、登録が必要な機能がある | 登録が済んだら、直前の操作に戻す |
| 以前の端末からの引き継ぎ | 機種変更をした人がいる | 最初の画面に置き、引き継げない内容も示す |
| 最初の登録のサポート | データがないと使いにくい | サンプルデータはサンプルだと分かるようにし、削除できるようにする |

## 実装の要件

- 権限の許可を、最初にまとめて求めない
- 進捗を示し、前の画面へ戻っても回答を残す
- 途中で離れた人は続きから再開できるようにする
- スキップした案内は設定やヘルプから見直せるようにする

## 確認項目

- 1分以内に、このアプリの主な操作を1つ完了できる
- 会員登録を断っても、使い続けられる

## ガイドライン

- [Apple HIG: Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) / [Apple HIG: Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts)
- [Android: アプリの中核的な品質](https://developer.android.com/docs/quality-guidelines/core-app-quality?hl=ja) / [WCAG 3.3.7 冗長な入力](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
