# タブバー

アプリの主要な画面へ、いつでも1回の操作で移動できる部品。ページ内の表示切り替えには「[タブ](tabs.md)」を使う。

サンプル: `assets/examples/tab-bar.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 3〜5項目の基本形 | どの画面からも行き来する場所がある | アイコンだけにせず、短い名前を付ける。6つ以上になるなら構成を見直す |
| 中央に主要な操作 | 投稿や記録がアプリの中心になる | 移動先ではなく操作だと、形で区別できるようにする |
| 件数・新着バッジ | 未読や、対応待ちの項目がある | 開いたら消えるようにし、宣伝には使わない |
| 再タップで先頭へ移動 | 長い一覧がある | 階層の深い画面にいるときは、まず最初の画面へ戻す |
| スクロール時の縮小 | 写真や記事を広く見せたい | 上へ少しスクロールすれば元に戻し、スクリーンリーダーや拡大表示の使用中は隠さない |
| 広い画面でのサイド表示 | タブレットやパソコンでも使う | 並び順と名前は、下部に置くときと同じにする |

## 実装の要件

- 端末下部の操作領域と重ならないよう、`env(safe-area-inset-bottom)` を加える
- Webでは `nav` とリンクで作り、現在の場所に `aria-current="page"` を付ける。`role="tablist"` は使わない
- 画面を切り替えても、それぞれのスクロール位置を保つ
- キーボードの表示中は、入力欄を隠さない位置に置く

## 確認項目

- 片手の親指で、すべての項目を押せる
- 文字を200%に拡大しても、名前が読める

## ガイドライン

- [Apple HIG: Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) / [Material 3: Navigation bar](https://m3.material.io/components/navigation-bar/guidelines) / [Material 3: Navigation rail](https://m3.material.io/components/navigation-rail/guidelines)
- [WCAG 2.5.8 ターゲットのサイズ（最低限）](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
