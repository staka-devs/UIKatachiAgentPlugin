# ボトムシート

スマートフォンの画面下から表示するパネル。親指が届きやすい。広い画面では、メニューやモーダルに置き換える。

サンプル: `assets/examples/bottom-sheet.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 操作メニュー | 一覧の1件に、共有や名前の変更など4つ以上の操作がある | 削除は離して最後に置く。キャンセルボタンも用意する |
| 1つを選ぶ | 並び順やサイズなど、3〜8個から選ぶ | 選んだらすぐ閉じる。2個なら画面に直接置く |
| 段階的に広がるシート | 地図や一覧を見ながら、要点から詳細へ進む | ドラッグ以外に、広げるボタンを付ける |
| 常時表示のシート | 地図の検索結果や再生中の曲を、常に表示したい | 背面も操作できるようにし、本文の最後が隠れないよう余白を取る |

## 実装の要件

- 背面を暗くする場合は `dialog` の `showModal()` を使い、閉じたら元のボタンにフォーカスを戻す
- 下へのドラッグ、枠外のタップ、閉じるボタン、Escキーのいずれでも閉じられるようにする
- 長い内容はシート内だけでスクロールし、`overscroll-behavior: contain` で背面への連動を防ぐ
- 下部の余白に `env(safe-area-inset-bottom)` を加える

## 確認項目

- 入力欄を置く場合、キーボードを表示しても入力欄と決定ボタンが見える
- 横向きや文字を拡大した画面でも、最後の項目まで操作できる

## ガイドライン

- [Material 3: Bottom sheets](https://m3.material.io/components/bottom-sheets/guidelines) / [Apple HIG: Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) / [Apple HIG: Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)
- [WAI-ARIA APG: Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) / [WCAG 2.5.7 ドラッグ動作](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) / [Bootstrap: Offcanvas](https://getbootstrap.com/docs/5.3/components/offcanvas/)
