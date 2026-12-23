# ドロップダウンメニュー

ボタンの近くに、行き先や操作の候補を一時的に開く部品。値を選んで入力するなら `select` を使う。

サンプル: `assets/examples/dropdown-menu.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 写真つき | 商品など、見た目でカテゴリーを選べる | 写真だけにせず、カテゴリー名を付ける |
| カテゴリーの切り替え | カテゴリーも項目も多い | ポインターが通過しただけで切り替えない |
| 特集つき | 一覧に1つだけ案内を足したい | 本来のカテゴリーより目立たせない |
| 対象者別の区分け | 立場ごとに見るページが違う | 1人が複数の立場に当たる場合も考える |
| 検索欄つき | 行き先が多く、名前で探せる | メニューを開いただけでは、入力欄へフォーカスを移さない |
| アカウント | 個人用のページとログアウトをまとめる | 現在のアカウントを示し、ログアウトを区切る |
| 項目への操作 | 行やカードごとに複数の操作がある | よく使う操作は外に出し、削除は区切って置く |

## 実装の要件

- リンクの一覧: `button` で開き、中は通常のリンクにする。`role="menu"` は付けない
- 操作の一覧: `role="menu"` を使うなら、矢印、Home、End、Escキーの動きもすべて実装する
- ボタンの名前には対象を含める。「…」だけでは、どの行の操作か分からない
- 画面の端で切れないように、開く向きを調整する

## 確認項目

- 外側を押す、Escキー、項目の選択のどれでも閉じる
- 削除した行にあったフォーカスが、次の行や見出しへ移る

## ガイドライン

- [APG: Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) / [APG: Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- [Apple HIG: Menus](https://developer.apple.com/design/human-interface-guidelines/menus) / [Material 3: Menus](https://m3.material.io/components/menus/guidelines) / [Bootstrap: Dropdowns](https://getbootstrap.com/docs/5.3/components/dropdowns/)
