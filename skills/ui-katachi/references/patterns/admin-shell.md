# 管理画面のレイアウト

管理画面のすべてのページに共通する外枠。毎日使う人が位置を覚えるため、配置や並び順をむやみに変えない。

サンプル: `assets/examples/admin-shell.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 固定サイドバー | 機能が5つ以上あり、頻繁に行き来する | 業務で使う用語で名付け、7項目ほどごとにまとめる |
| 折りたためるサイドバー | 表やグラフを広く表示したい場面がある | 折りたたんだ状態を保存する。アイコンだけのときも、名称を確認できるようにする |
| トップバー | 検索、通知、ヘルプ、個人設定 | 機能の入口を左と上に分散させない |
| ページヘッダー | すべてのページ | ページ名、ステータス、最もよく使う操作を1か所にまとめる |
| 組織・店舗の切り替え | 1人で複数の店舗や会社を担当する | 選択中の名称を常に表示し、切り替え直後の取り違えを防ぐ |
| 設定画面の2段階メニュー | 設定が2階層で、20項目を超える | 3階層目は作らず、ページ内の見出しで区切る |
| 主要指標のサマリー | 画面を開いてすぐ、状況の良し悪しを把握したい | 4つ程度に絞り、比較対象と期間を示す |

## 実装の要件

- メニューは `nav` にし、表示中のページに `aria-current="page"` を付ける
- 先頭に「本文へスキップ」リンクを置き、毎回メニューを通らずに済むようにする
- 狭い画面ではサイドバーを隠し、ボタンで開く
- 利用できない機能を表示するかどうかは、権限の方針に合わせて統一する

## 確認項目

- 200%に拡大しても、メニューと本文の両方を使える
- 店舗を切り替えた後、前の店舗のデータが画面に残っていない

## ガイドライン

- [Material 3: Navigation rail](https://m3.material.io/components/navigation-rail/guidelines) / [Apple HIG: Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) / [Bootstrap: Offcanvas](https://getbootstrap.com/docs/5.3/components/offcanvas/)
- [WCAG 2.4.1 ブロックスキップ](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) / [WCAG 3.2.3 一貫したナビゲーション](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)
