# 順番待ち

店舗、病院、役所、混雑するサイトで順番を案内する部品。待ち時間は約束ではなく、目安として伝える。

サンプル: `assets/examples/waiting-queue.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 現在の待ち状況 | 来店前に混雑の程度を知りたい | 人数、待ち時間の目安、更新時刻をそろえて示す |
| 用件別の待ち人数 | 窓口によって待ち時間が異なる | 窓口の番号だけでなく、できる用件を書く |
| 店舗・窓口の比較 | 近くに別の店舗や窓口がある | 近さと待ち時間の両方で並べ替えられるようにする |
| 順番待ちの受付 | 離れた場所で待てる | 入力は人数と連絡方法だけにし、受付後に戻る方法も伝える |
| 時間指定の整理券 | 人気のイベントや売り場 | 集合時刻、有効時間、残りの枚数を示す |
| 受付の休止・終了 | 混雑や閉店で新たに受け付けられない | 次の受付時刻と、別の方法を示す |
| 自分の順番 | 番号を受け取って待っている | あと何組かを最も大きく示し、更新方法を伝える |
| 呼び出し中 | 戻る必要がある | 戻る期限と、間に合わないときの操作を示す |
| サイトの待機画面 | アクセスが集中し、順番に案内する | 画面を閉じても順番が保たれるかを、最初に書く |

## 実装の要件

- 自動で更新し、順番が大きく変わったときだけ読み上げる
- 呼び出しは画面、音、通知など、2つ以上の方法で伝える
- 通信が切れたら、最後の情報と時刻を残したまま知らせる
- 取り消しを簡単にし、来られない人の枠を早く空ける

## 確認項目

- ページを再読み込みしても、順番が後ろにならない
- 通知を許可しない人も呼び出しに気づける

## ガイドライン

- [WCAG 4.1.3 ステータスメッセージ](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) / [WCAG 2.2.2 一時停止、停止、非表示](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) / [WCAG 2.2.1 タイミング調整可能](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
- [Apple HIG: Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities) / [Apple HIG: Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications)
