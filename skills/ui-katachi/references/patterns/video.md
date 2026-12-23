# 動画

動きや音声が理解に役立つ内容を見せるセクション。同じ情報を、文字でも受け取れるようにする。

サンプル: `assets/examples/video.html`

## 選び方

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 1本と説明 | 伝えたい内容が1つに絞れる | 長さと、見て分かることを再生前に示す |
| 一覧から開く | 複数の動画から選ぶ | タイトルと長さを並べ、モーダルを閉じたら再生も止める |
| チャプターつき | 長い動画の一部だけを見たい | 時刻とタイトルを示し、現在の場面も分かるようにする |
| 縦型動画の一覧 | 短い手本や様子を続けて見る | 自動で音を出さない。画面外の動画は止める |
| 文字起こしつき | 話の内容を読んだり検索したりする | 話者と、意味のある音も書く |

## 実装の要件

- `video` の標準の操作部品を基本にし、`poster` で再生前の画像を指定する
- 音声のある動画には字幕を付ける。映像だけで伝える情報には音声解説か説明文を付ける
- 自動再生は避ける。使う場合も音を消し、停止できるようにする
- 外部の動画は、再生ボタンを押してから読み込むと、通信量とトラッキングを減らせる

## 確認項目

- 動画を取得できない場合も、説明と文字起こしを読める
- 字幕が操作部品や画面の下端に隠れない

## ガイドライン

- [WAI: 音声と動画をアクセシブルにする](https://www.w3.org/WAI/media/av/) / [WCAG 1.2.2 キャプション](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html) / [1.4.2 音声の制御](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
- [Apple HIG: Playing video](https://developer.apple.com/design/human-interface-guidelines/playing-video) / [Bootstrap: Ratios](https://getbootstrap.com/docs/5.3/helpers/ratio/)
