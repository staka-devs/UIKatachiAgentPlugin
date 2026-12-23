# 入力支援

繰り返しの入力を助ける部品。候補が10個程度までなら、標準の `select` やラジオボタンで足りる。

サンプル: `assets/examples/input-assist.html`

## 選び方

### 候補からの選択

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| 検索つき選択（コンボボックス） | 候補が15件を超え、名称を知っている | 読み仮名や番号でも検索できるようにする |
| 新規項目の追加 | 使ううちに候補が増える | 似た候補を先に示し、表記の揺れによる重複を防ぐ |
| 複数選択 | 決まった候補から2つ以上選ぶ | 閉じた後も選択数を示し、1回の操作で解除できるようにする |
| 連動する選択欄 | 建物、階、部屋のように、選択が次の候補を決める | 前の選択を変えたら次の欄を空にし、その旨を知らせる |
| 階層からの選択 | 部署やカテゴリーのような入れ子構造 | 選択後に、上位の階層も含めて表示する |

### 入力の手間を減らす

| 型 | 選ぶ場面 | 避ける場面・注意 |
|---|---|---|
| タグ入力 | 自由な語句を複数付ける | 区切り方を示し、貼り付けたときも自動で分割する |
| 定型文 | 返信やメモで同じ文章を繰り返し使う | 記号の入力だけでなくボタンからも呼び出せるようにし、挿入後に編集できるようにする |
| 画像からの自動入力 | 名刺やバーコードから情報を読み取る | 読み取り結果を修正できるようにし、手動入力の方法も必ず用意する |

## 実装の要件

- 候補の一覧は `role="combobox"` と `listbox` で作り、上下の矢印、Enter、Escで操作できるようにする
- 日本語の変換中に押したEnterを、選択の確定として扱わない
- 絞り込んだ件数は、入力が止まってから知らせる
- カメラの権限は読み取りボタンを押してから求める

## 確認項目

- マウスを使わずに、選択、解除、追加ができる
- 候補が0件、数千件、読み込み失敗の場合も先へ進める

## ガイドライン

- [WAI-ARIA APG: Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) / [WCAG 4.1.2 名前（name）・役割（role）・値（value）](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- [Apple HIG: Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) / [Material 3: Menus](https://m3.material.io/components/menus/guidelines) / [GOV.UK: Select](https://design-system.service.gov.uk/components/select/)
