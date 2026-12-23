# ホーム画面のウィジェット

端末のホーム画面やロック画面に置く小さな表示。アプリの縮小版ではなく、今知りたい情報を1つ選んで示す。

サンプル: `assets/examples/home-widgets.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| サイズ別（小・中・大） | 利用者がサイズを選ぶ | 大きなサイズでは、同じ内容を引き伸ばさず、情報を1段階詳しくする |
| 直接操作 | 完了のチェックや停止など、すぐ終わる操作 | 押せる箇所は少なくし、結果をその場で示す |
| ロック画面のウィジェット | ロックを解除する前に見たい数値がある | 他人に見られてもよい内容だけにする。単色でも読めるようにする |
| ライブアクティビティ | 配達、試合、タイマーなど、終わりのある出来事 | 終了したら消す。長期間続くものや広告には使わない |
| 更新切れ・空・ロック中の表示 | 更新が遅れている、まだ使い始めていない | 最終更新時刻か、次にすべきことを示す |
| 追加方法の案内 | ウィジェットの存在を知らない人がいる | 図で示し、よく利用する人にだけ一度表示する |

## 実装の要件

- 更新回数はOSに制限されている。秒単位の表示はOS標準のタイマー部品に任せる
- 押したら、表示内容に対応する画面を直接開く
- ライト、ダーク、色合いを合わせる表示の3種類で確認する
- 文字サイズを大きくしても、最も重要な数値が途切れないようにする

## 確認項目

- 1秒見ただけで、知りたいことが分かる
- オフラインでも、古い数値を最新のように見せない

## ガイドライン

- [Apple HIG: Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets) / [Android: ウィジェットの品質](https://developer.android.com/docs/quality-guidelines/widget-quality?hl=ja)
- [Apple HIG: Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities) / [WCAG 1.4.3 コントラスト（最低限）](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
