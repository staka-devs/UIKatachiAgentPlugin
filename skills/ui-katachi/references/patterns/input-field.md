# 入力欄

1つの情報を入力してもらう部品。入力全体の流れや送信は[フォーム](form.md)で扱う。

サンプル: `assets/examples/input-field.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 郵便番号からの住所入力 | 日本の住所を入力する | 自動入力後も編集できるようにし、該当しない番号でも手動で進めるようにする |
| 氏名とフリガナ | 書類や呼び出しで読み方が必要 | 用途がなければフリガナを求めない。姓と名を分ける必要があるかも確認する |
| 入力ミスの検出 | メールで重要な連絡を送る | 候補を示すだけにし、自動で修正しない |
| 生年月日（3つの入力欄） | 覚えている日付を入力する | カレンダーで何十年もさかのぼらせない |
| 選択カード | 2〜5件を、イラストと説明を見て選ぶ | 件数が多いならリストか検索にする |
| 入力候補の表示 | 決まった名称が数十件以上ある | 候補にない回答を許可するかを先に決める |
| 数量の増減 | 0〜10程度の少ない数量 | 数値の直接入力もできるようにする |
| パスワードの表示切り替え | スマートフォンや長いパスワードで入力ミスが起きやすい | 初期状態は非表示にし、表示中かどうかを文字でも伝える |
| 文字数の表示 | 文字数に上限がある文章 | 入力を途中で止めず、超過した文字数を示す |
| スライダー | おおよその値を、結果を見ながら決める | 正確な値が必要なら、入力欄も並べる |
| 金額と単位 | 金額、長さ、重さを入力する | 単位を欄のすぐ隣に置き、カンマや全角数字も受け付ける |

## 実装の要件

- `label` を欄の上に常に表示し、プレースホルダーで代用しない
- `type`、`inputmode`、`autocomplete` を内容に合わせる
- 計算に使わない番号は、`type="number"` にせず文字列として扱う
- 全角、空白、ハイフンの違いは、受け取った後に変換する

## 確認項目

- スマートフォンで内容に合ったキーボードが表示され、保存済みの情報を自動入力できる
- エラーメッセージが欄と関連付けられ、修正方法が分かる

## ガイドライン

- [WCAG 1.3.5 入力目的の特定](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) / [WCAG 3.3.2 ラベル又は説明](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) / [APG: Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)
- [GOV.UK: Text input](https://design-system.service.gov.uk/components/text-input/) / [Dates](https://design-system.service.gov.uk/patterns/dates/) / [Password input](https://design-system.service.gov.uk/components/password-input/)
- [Material Design: Text fields](https://m3.material.io/components/text-fields/overview) / [Bootstrap: Forms](https://getbootstrap.com/docs/5.3/forms/overview/) / [Apple HIG: Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
