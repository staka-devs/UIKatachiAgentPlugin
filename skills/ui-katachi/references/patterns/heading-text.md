# 見出しと本文

見出しと文章だけで内容を伝えるセクション。情報を無理にカードやアイコンへ分けたくないときに使う。

サンプル: `assets/examples/heading-text.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 1カラムの読み物 | 順番に読んで理解する | 1行を長くしすぎない。文章は左揃えにする |
| 見出しと本文の2カラム | 複数の話題を見出しから探す | 見出しが長い場合は上下に並べる |
| 本文と要点 | 先に結論だけ知りたい人もいる | 要点に、本文にない条件を書かない |
| 大きな引用 | 本人の言葉そのものに意味がある | 発言者と場面を示す。創作した言葉を実話のように見せない |

## 実装の要件

- 見出しだけを続けて読んでも、話の流れが分かるようにする
- 見出しの階層は文字の大きさでなく内容で決める
- 引用は `blockquote`、発言者は `figcaption` などで示す
- 両端揃えや、本文の中央揃えを使わない

## 確認項目

- 本文の幅は全角35〜45字程度に収まる
- 文字の間隔を広げる設定にしても、切れたり重なったりしない

## ガイドライン

- [WAI: 見出し](https://www.w3.org/WAI/tutorials/page-structure/headings/) / [WCAG 1.4.12 テキストの間隔](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- [Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography) / [Bootstrap: Typography](https://getbootstrap.com/docs/5.3/content/typography/)
