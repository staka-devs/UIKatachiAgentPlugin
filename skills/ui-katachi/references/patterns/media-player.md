# 音声・動画プレーヤー

音楽、トーク番組、動画をアプリ内で再生する部品。ページに動画を1本置くだけなら「[動画](video.md)」を参照する。

サンプル: `assets/examples/media-player.html`

## 選び方

### 再生

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| フルプレーヤー | 音楽や番組が主役のアプリ | 再生・一時停止ボタンを最も大きくし、再生位置と残り時間を数字でも示す |
| ミニプレーヤー | 再生しながら、ほかの画面を見る | タブバーと重ねず、押すとフルプレーヤーに広がるようにする |
| 再生キュー | 複数の曲や番組を続けて再生する | 並べ替えと削除を、ボタンでも操作できるようにする |
| ロック画面の操作 | 画面を消して聴く、イヤホンで操作する | タイトル、カバー画像、操作ボタンをOSに渡す |

### 聴き方に合わせる

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 再生オプション | 学習教材、トーク番組、オーディオブック | 15秒戻す、再生速度、スリープタイマーを置く |
| 文字起こしの同期表示 | 歌詞や文字起こしがある | 再生中の行を強調し、行を押すとその位置へ移動できるようにする |
| ダウンロード再生 | オフラインで聴く | ファイルサイズを示し、ダウンロード中と完了を表示する |
| 再生先の切り替え | テレビやスピーカーにつなぐ | どの機器から音が出ているかを、常に示す |

## 実装の要件

- 画面を開いただけで音を出さない。再生は必ず利用者の操作で始める
- `<audio>` と `<video>` を使い、Media Session APIでOSの操作と連携する
- 再生位置は `input type="range"` で作り、`aria-valuetext` に「3分12秒」のように入れる
- 停止した位置を保存し、ほかの端末でも続きから再生できるようにする

## 確認項目

- 電話や通知音で中断された後、再生が再開する
- 音を消していても、歌詞や字幕で内容が分かる

## ガイドライン

- [Apple HIG: Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio) / [Apple HIG: Playing video](https://developer.apple.com/design/human-interface-guidelines/playing-video)
- [WCAG 1.4.2 音声の制御](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) / [WAI-ARIA APG: Media seek slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/)
