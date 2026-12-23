# カルーセル

限られた幅で複数の内容を送って見せる部品。全部を見てもらう必要があるなら、並べて表示する。

サンプル: `assets/examples/carousel.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 1枚ずつ | 1件ごとに大きな画像が必要 | 重要な情報を2枚目以降だけに置かない |
| 複数枚を送る | 関連する項目を数件ずつ見比べる | 画面幅で枚数を変え、最後で空白を作らない |
| 次の端を見せる | 指で横に送れることを伝えたい | 縦のスクロールを妨げない |
| 見出しで切り替え | 内容の違いを先に見せる | 見出しが少なく短い場合に限る |
| 自動で流し続ける | 内容を読む必要のない装飾 | 停止ボタンを付ける。全件の一覧も別に置く |
| 中央を拡大 | 1件に注目させながら前後も見せる | 左右の項目を読めないほど薄くしない |
| ストーリー形式 | 短い内容を続けて見せる | 自動で進めるなら止められるようにし、位置と残りを示す |

## 実装の要件

- 自動再生を標準にしない。使う場合は停止ボタンを最初に置き、ポインターやフォーカスが入ったら止める
- 前へ・次へは `button` にし、「全4枚中2枚目」のような位置を示す
- 隠れたスライドのリンクは、Tabキーの対象から外す
- 横に送るだけなら、CSSのscroll snapを使い、キーボードでもスクロールできるようにする

## 確認項目

- JavaScriptが動かなくても、最初の内容か全件を読める
- 動きを減らす設定では、自動再生とスライドの動きが止まる

## ガイドライン

- [APG: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) / [WAI: カルーセルのチュートリアル](https://www.w3.org/WAI/tutorials/carousels/) / [WCAG 2.2.2 一時停止、停止、非表示](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- [Material 3: Carousel](https://m3.material.io/components/carousel/guidelines) / [Bootstrap: Carousel](https://getbootstrap.com/docs/5.3/components/carousel/)
