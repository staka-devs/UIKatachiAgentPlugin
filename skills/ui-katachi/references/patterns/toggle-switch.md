# トグルスイッチ

押すと同時に設定が切り替わる部品。後で「保存」を押すフォームでは、チェックボックスを使う。

サンプル: `assets/examples/toggle-switch.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 基本形 | 1つの設定をすぐに切り替える | ラベルは「通知」など設定の名前にし、状態によって変えない |
| 設定の一覧 | 関連する設定を複数並べる | 行全体を押せるようにし、説明は1行までにする |
| 外部サービス連携の一覧 | 外部のサービスとの連携を切り替える | 許可画面への移動が必要なら、スイッチではなくボタンにする |
| 親子関係のある設定 | 上位の設定をオフにすると、下位の設定も無効になる | 下位の設定値は残し、オンに戻したときに復元する |
| 処理中の表示 | 保存や通信に時間がかかる | 処理中は二重操作を防ぎ、失敗したら元に戻して理由を示す |
| 表の中のスイッチ | 多数の項目の状態を、一覧で切り替える | どの行のスイッチかを名前に含め、重要な変更は確認する |
| アイコン・状態の文字つき | 形だけではオン・オフが伝わりにくい | 色だけに頼らず「オン」「オフ」も表示する |

## 実装の要件

- `<input type="checkbox" role="switch">` を使う
- 切り替えた結果を `role="status"` で伝える
- つまみのアニメーションは短くし、動きを減らす設定では止める
- 削除、公開、課金を伴う操作には、直前の確認を挟む

## 確認項目

- スペースキーで切り替えられ、名前と状態が読み上げられる
- 通信に失敗したとき、画面と実際の設定が食い違わない

## ガイドライン

- [APG: Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) / [WCAG 1.4.11 非テキストのコントラスト](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Apple HIG: Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) / [Material Design: Switch](https://m3.material.io/components/switch/overview) / [Bootstrap: Switches](https://getbootstrap.com/docs/5.3/forms/checks-radios/#switches)
