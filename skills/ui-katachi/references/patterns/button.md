# ボタン

その場で操作を実行する部品。別のページへ移るだけならリンク（`a`）を使う。

サンプル: `assets/examples/button.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 優先度3段階 | 1画面に複数の操作がある | 主ボタンが並ぶと優先度が伝わらない。1つのまとまりに1つにする |
| アイコン＋文字 | ダウンロードや外部サイトなど、結果を先に伝えたい | 装飾だけのアイコンは付けない |
| アイコンのみ | 閉じる、検索など意味が定着していて場所が狭い | 初めて見る操作には文字を付ける。`aria-label` は必須 |
| 処理中 | 通信に時間がかかり、二重実行を防ぎたい | すぐ終わる処理では点滅に見える |
| 無効の理由つき | 条件を満たすまで実行できない | 可能なら押せるままにし、押した時点で不足を伝える |
| オン・オフ切り替え | お気に入り、フォローなど、すぐ反映される状態 | 送信が必要な設定にはチェックボックスを使う |
| 取り消せない操作 | 削除、退会、解約 | 元に戻せるなら、確認より「元に戻す」を優先する |
| 分割 | よく使う操作が1つあり、似た別の方法も必要 | 種類の違う操作を▼に混ぜない |
| 浮かぶ主操作（FAB） | 長い一覧や地図で、作成などの主操作を常に使う | 1画面に1つ。本文や下部ナビゲーションを隠さない |

複数の操作が並ぶなら「優先度3段階」を基本にし、必要な型を重ねる。

## 実装の要件

- `button` には `type` を書く。フォーム内で省くと `submit` になる
- ラベルは「OK」ではなく「予約を取り消す」のように、結果が分かる動詞にする
- 処理中は幅を変えず、文言でも状態を伝える。失敗したら押せる状態に戻し、理由を出す
- 理由を読ませたい無効状態では `disabled` ではなく `aria-disabled="true"` と `aria-describedby` を使い、実行はスクリプトで止める
- 切り替えは `aria-pressed` で表し、オンとオフでラベルの文言を変えない
- 危険な操作は主操作から離し、色に加えて文言でも区別する

## 確認項目

- 通常、ホバー、フォーカス、押下、処理中、無効を見分けられる
- 二重に押しても、処理は1回だけ実行される
- 文字を200%に拡大しても、ラベルが切れない

## ガイドライン

- [WCAG 2.5.8 ターゲットのサイズ（最低限）](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) / [APG: Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
- [Apple HIG: Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) / [Material 3: Buttons](https://m3.material.io/components/buttons/guidelines) / [FAB](https://m3.material.io/components/floating-action-button/guidelines)
- [Bootstrap: Buttons](https://getbootstrap.com/docs/5.3/components/buttons/) / [デジタル庁: ボタン](https://design.digital.go.jp/dads/components/button/)
