# 流れ・手順

作業や手続きの順番を示す部品。利用者が行うことと、待つ時間を分けて伝える。

サンプル: `assets/examples/process.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 横並びのステップ | 3〜5段階の全体像を一目で見せる | 説明は1行までにし、狭い画面では縦に並べる |
| 縦並びのステップ | 段階ごとに説明や準備がある | 期間と利用者の作業を、毎回同じ位置に書く |
| 期間の横棒表示（ガントチャート） | 複数の作業が重なり、全体の日数が重要 | 日付や週数も書き、棒の長さだけに頼らない |
| 担当別の流れ | 双方の作業が入り交じる | 誰の担当かを、色と文字の両方で示す |
| 開閉式の詳細 | 段階が多く、詳しく知りたい部分が人によって異なる | 閉じた状態でも、名前と期間を見せる |
| 条件による切り替え | 依頼の種類で流れが変わる | 異なる部分を示し、共通の段階まで隠さない |
| 現在の進捗 | 申し込み後の状況を伝える | 完了、進行中、予定を文字でも示し、更新日時を添える |
| 作業のチェックリスト | 長い準備を、何日かに分けて進める | 先に必要な作業があるなら、まだ始められない理由を示す |

## 実装の要件

- 順番に意味があるので `ol` を使う
- 現在の段階には `aria-current="step"` を付ける
- 期間は「最短」だけでなく、通常かかる長さを書く

## 確認項目

- 色を消しても、完了と未着手を見分けられる
- 利用者が次にすることと期限が分かる

## ガイドライン

- [GOV.UK: Task list](https://design-system.service.gov.uk/components/task-list/) / [GOV.UK: Step by step navigation](https://design-system.service.gov.uk/patterns/step-by-step-navigation/)
- [WCAG 1.4.1 色の使用](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) / [Apple HIG: Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)
