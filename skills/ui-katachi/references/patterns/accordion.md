# アコーディオン

見出しを押すと、その下の内容が開く部品。全員が読むべき内容や、見比べたい内容は隠さない。

サンプル: `assets/examples/accordion.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 1つだけ開く | 縦の長さを抑え、1項目ずつ見る | 2つを見比べる内容には使わない。閉じた分だけ画面が動く |
| すべて開閉できる | 項目が多く、印刷や検索もしたい | ボタンは一覧の上に置き、一部だけ開いた状態にも対応する |
| 入れ子 | 大分類と小分類がはっきりしている | 2段まで。3段になるならページを分ける |
| 選んだ内容を見せる | 設定や注文条件を、必要な箇所だけ変更する | 閉じた見出しに現在の値を表示し、変更したらすぐ反映する |
| カード型 | 項目の違いを、イラストと1行の説明で伝える | 開いたカードだけが広がり、隣の高さは変えない |
| 本文を折りたたむ | 長い説明の冒頭で読むか決める | 残りの分量を示す。重要な条件を折りたたんだ側に置かない |
| 手順の表示 | 順番のある作業を、1段階ずつ確認する | 番号と線で順序を示し、どの段階も自由に開けるようにする |
| 補足を1か所だけ開く | 一部の人だけに必要な説明がある | 「詳しく」ではなく「引っ越したばかりの場合」のように対象を書く |
| 横に展開 | 写真のある3〜5件を、並べたまま見せる | 狭い画面では縦に並べる。ホバーだけで開かない |

## 実装の要件

- まず `details` と `summary` を使う。1つだけ開く場合は、同じ `name` を付ける
- 独自に作る場合は、見出しの中に `button` を置き、`aria-expanded` で開閉を伝える
- 見出しの行全体を押せるようにし、開閉アイコンは文字の隣にそろえる
- `summary` の中に、別のボタンやリンクを入れない

## 確認項目

- キーボードで順に開閉でき、閉じた内容にはフォーカスが移らない
- ページ内検索やリンクで、閉じた項目の中へ移ったときも内容が見える

## ガイドライン

- [APG: Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) / [APG: Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- [GOV.UK: Accordion](https://design-system.service.gov.uk/components/accordion/) / [Bootstrap: Accordion](https://getbootstrap.com/docs/5.3/components/accordion/) / [Apple HIG: Disclosure controls](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)
