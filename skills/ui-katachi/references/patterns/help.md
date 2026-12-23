# ヘルプ・トラブル解決

困っている人を、解決方法か適切な窓口へ案内する部品。原因の名称ではなく、目に見える症状から始める。

サンプル: `assets/examples/help.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 機種と症状の選択 | 機種によって対処方法が異なる | 型番の記載場所を図で示し、不明でも進めるようにする |
| 症状別カード | よくあるトラブルが6件前後に絞れる | 「動作不良」より「水が出ない」と書く |
| 手順ごとの案内 | 利用者が安全に試せる | 1手順につき1つの操作にする。危険な作業は載せず、途中で解決したかを尋ねる |
| エラーコード検索 | 本体や画面にコードが表示される | 全角、小文字、ハイフンの有無を区別しない |
| 自動診断 | 原因の候補が複数ある | 断定せず、可能性の高い順に確認方法を示す |
| お問い合わせ窓口の選択 | 用件によって、早く解決できる窓口が異なる | 受付時間と待ち時間を示し、利用できない窓口には理由を書く |
| 修理依頼への引き継ぎ | 利用者では解決できないと分かった | 選択済みの機種と症状を、もう一度入力させない |

## 実装の要件

- 感電、発煙、水漏れなど危険な症状は、手順より先に使用の中止を伝える
- 試した手順と診断結果を、問い合わせ先へ引き継ぐ
- 自動診断は進捗を文字でも伝え、途中で中止できるようにする

## 確認項目

- 型番が分からない人も、先へ進める
- どの段階からでも、担当者に相談する方法が見つかる

## ガイドライン

- [WCAG 3.2.6 一貫したヘルプ](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) / [WCAG 3.3.7 冗長な入力項目](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
- [Apple HIG: Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help) / [GOV.UK: Contact a department or service team](https://design-system.service.gov.uk/patterns/contact-a-department-or-service-team/)
