# 日付・時刻の選択

日付や時刻を選ぶ部品。生年月日のように覚えている日付は、[入力欄](input-field.md)で受け付ける。

サンプル: `assets/examples/date-picker.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 入力欄とカレンダーの併用 | 日付が決まっている人と、曜日を見て選ぶ人がいる | まず標準の `input type="date"` で足りるか試す |
| ボトムシート | スマートフォンで大きく見せたい | 閉じても選択途中の内容を失わない。広い画面では使わない |
| 期間の選択 | 宿泊や休暇の開始日と終了日 | 選択の順番を文章で示し、泊数か日数を表示する |
| 料金つきカレンダー | 日によって料金が変わる | 税や人数の条件を書き、安い日を色だけで示さない |
| 日付の帯 | 今日から1〜2週間以内の日付を選ぶ | さらに先の日付を選ぶ方法も用意する |
| クイック選択 | 今日、明日、週末を選ぶ人が多い | 実際の日付も併記する |
| 時刻の選択 | 一定の間隔で受け付ける | 午前と午後を分け、選択できない時刻には理由を示す |
| 予約枠の一覧 | 日と時刻の空き状況を比較する | ○や×の意味を書き、狭い画面では日ごとに表示する |

## 実装の要件

- 自作する場合は表で作り、矢印キーで日付を移動できるようにする
- 選択できない日を示し、受付期間を先に伝える
- 選んだ日付には曜日も表示する
- 時刻には、必要に応じてタイムゾーンを添える

## 確認項目

- 月末、年末、うるう日をまたいで正しく選べる
- マウスを使わず、選択して閉じるまで操作できる

## ガイドライン

- [APG: 日付を選ぶダイアログの例](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)
- [GOV.UK: Date input](https://design-system.service.gov.uk/components/date-input/) / [Apple HIG: Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) / [Material Design: Date pickers](https://m3.material.io/components/date-pickers/overview)
