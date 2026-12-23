# タブ

関連する内容を同じ場所に重ね、1つずつ見せる部品。順番に全部読む内容や、見比べる内容には使わない。

サンプル: `assets/examples/tabs.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 上部に並べる | 3〜5個の並列な内容がある | 名前は短くし、最初のタブに最もよく使う内容を置く |
| セグメント型 | 2〜3個から表示を切り替える | 4個以上や長い名前には使わない |
| 縦並び | 項目が多いか、名前が長い | 狭い画面では上に移すか、別の型にする |
| 狭い画面でのアコーディオン化 | タブ名が狭い画面に収まらない | 同じ内容を2回書かず、見た目だけを切り替える |
| 別ページへのリンク | 内容ごとにURLが必要 | タブの役割は付けず、`nav` の中のリンクにする |
| 横スクロール | 数の変わるカテゴリーを並べる | 続きがあると分かるように、端の項目を途中まで見せる |
| 画面例の切り替え | 機能の説明と画面を一緒に見せる | 自動で切り替えない。選んだ説明の近くに画面を置く |

## 実装の要件

- `tablist`、`tab`、`tabpanel` を関連付け、左右の矢印キーで移動できるようにする
- 選択中のタブだけをTabキーの対象にする
- 切り替えても、入力した内容や読んでいた位置をできるだけ保つ
- 選択中は色だけでなく、線や太さでも示す

## 確認項目

- 矢印、Home、Endのキーで選べる
- 文字を200%に拡大しても、タブ名が途切れない

## ガイドライン

- [APG: Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) / [GOV.UK: Tabs](https://design-system.service.gov.uk/components/tabs/)
- [Apple HIG: Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) / [Material Design: Tabs](https://m3.material.io/components/tabs/overview) / [Bootstrap: Navs and tabs](https://getbootstrap.com/docs/5.3/components/navs-tabs/)
