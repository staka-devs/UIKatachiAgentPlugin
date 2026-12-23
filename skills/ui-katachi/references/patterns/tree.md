# ツリービュー・階層表示

フォルダー、カテゴリー、組織など、親子関係を示す部品。2階層までなら、見出しの付いた一覧のほうが分かりやすい。

サンプル: `assets/examples/tree.html`

## 選び方

### 移動・検索

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 基本のツリービュー | 3階層以上を行き来する | 開閉のアイコンと選択の範囲を分け、階層を字下げで示す |
| ツリーと内容の2画面表示 | フォルダーとファイルを扱う | 選択した場所の階層を上部に示す |
| カラム表示 | 深い階層を、たどった経路を見ながら進む | 狭い画面では1列ずつ表示し、戻るボタンを置く |
| ツリー内の検索 | 項目が50を超える | 該当した項目の親も残し、一致した文字を強調する |

### 数値・選択・関係

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 階層つきの表 | 部品表や予算のように、数値も確認する | 親の行には、子の合計かどうかを示す |
| 並べ替えできるツリー | メニューや目次を編集する | 上下と階層の移動をボタンでもできるようにし、元に戻せるようにする |
| チェックボックスつきツリー | 店舗や部署をまとめて選択する | 子の一部だけを選択した親は、中間の状態で示す |
| 組織図 | 人や部署の上下関係を1枚で見る | 狭い画面では、字下げした一覧にする |

## 実装の要件

- 開閉だけなら入れ子の `ul` とボタンで足りる。`role="tree"` にするなら矢印キーの操作まで実装する
- 開いている階層を保存し、戻ったときに同じ状態で表示する
- 子の多い階層は、開いたときに読み込み、読み込み中であることを示す

## 確認項目

- 5階層の深さと長い名前でも、字下げで文字がつぶれない
- スクリーンリーダーで、階層の深さと開閉の状態が分かる

## ガイドライン

- [WAI-ARIA APG: Tree view](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) / [WAI-ARIA APG: Treegrid](https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/) / [WAI-ARIA APG: Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- [Apple HIG: Outline views](https://developer.apple.com/design/human-interface-guidelines/outline-views) / [Apple HIG: Column views](https://developer.apple.com/design/human-interface-guidelines/column-views) / [WCAG 2.5.7 ドラッグ動作](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
