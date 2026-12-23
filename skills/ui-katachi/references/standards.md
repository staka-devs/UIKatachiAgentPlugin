# 基準とガイドラインの使い分け

版や審査の規定は変わる。数値や規定が結論を左右するときは、リンク先で現在の内容を確認する。

## 優先順位

上ほど優先する。下の資料が上の基準を満たさないときは、上に合わせる。

1. 国際基準・国内規格: WCAG、ISO、JIS
2. 対象プラットフォームの指針: iOSならApple HIG、AndroidならMaterial Design
3. プロジェクトのデザインシステムとライブラリ: 社内規定、Bootstrapなど
4. 参考資料: 公的機関や他社のデザインシステム

見た目の一貫性は3を先に見てよい。ただし、1の必須項目は下げない。

資料に書かれていない場面では、どの資料にも共通する [設計の原則](principles.md) で判断する。資料ごとの考え方と、意見が分かれるところは [guidelines.md](guidelines.md) にまとめた。

## 国際基準と国内規格

| 基準 | 使う場面 |
|---|---|
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/)（[日本語訳](https://waic.jp/translations/WCAG22/)） | すべての画面。特に指定がなければレベルAAを目標にする |
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/) | タブやメニューなど、HTMLの標準部品にない操作を作るとき |
| JIS X 8341-3 | 日本の公的機関や、JIS対応を求められる案件。改正の作業が進んでいるため、求められている版と試験方法を確認する |
| ISO 9241-110 | 対話の設計原則。作業への適合、分かりやすさ、期待との一致、学びやすさ、操作の主導権、誤操作への強さ、使いたくなる工夫の観点で見直す |
| ISO 9241-210 | 利用者の状況の把握、要件定義、設計、評価を繰り返す進め方を決めるとき |

### よく使うWCAG 2.2の達成基準

| 番号 | レベル | 内容 |
|---|---|---|
| 1.3.1 | A | 見出し、表、ラベルなどの関係をコードでも表す |
| 1.4.1 | A | 色だけで情報を伝えない |
| 1.4.3 | AA | 文字のコントラストは4.5:1以上（大きな文字は3:1以上） |
| 1.4.10 | AA | 幅320 CSSピクセル相当で、縦横両方向のスクロールを求めない |
| 1.4.11 | AA | 操作部品や図の判別に必要な部分は3:1以上 |
| 2.1.1 | A | すべての機能をキーボードで使える |
| 2.4.7 | AA | フォーカスの位置が見える |
| 2.4.11 | AA | フォーカスした部品が、固定ヘッダーなどで完全に隠れない |
| 2.5.7 | AA | ドラッグ操作には、ドラッグしない方法も用意する |
| 2.5.8 | AA | 操作範囲は24×24 CSSピクセル以上、または十分な間隔を取る（例外あり） |
| 3.3.1 / 3.3.3 | A / AA | エラーの場所を文字で示し、分かる場合は修正方法も示す |
| 3.3.4 | AA | 契約や支払いなどは、取り消し、検証、確認のいずれかをできるようにする |
| 3.3.7 | A | 同じ手続きの中で、入力済みの情報を再入力させない（例外あり） |
| 3.3.8 | AA | 認証で記憶や書き写しだけに依存させない。貼り付けとパスワード管理ツールを妨げない |
| 4.1.2 / 4.1.3 | A / AA | 名前・役割・値を伝える。状態の変化をフォーカス移動なしで伝える |

## プラットフォームの指針

| 指針 | 使う場面 | 要点 |
|---|---|---|
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | iOS、iPadOS、macOSなど | 操作範囲は原則44×44pt以上。標準部品、安全領域、文字サイズの変更に対応する |
| [Material Design 3](https://m3.material.io/) | Android、Materialを採用したWeb | 操作範囲は48×48dpが目安。色の役割と状態の表し方をそろえる |
| [Fluent 2](https://fluent2.microsoft.design/) | Windows、Microsoft 365に組み込む画面 | Fluentの部品とトークンを優先する |

iOSとAndroidの見た目を無理にそろえない。情報の順序と用語はそろえ、戻る操作、シート、選択部品は各OSに合わせる。Webで一方のOSだけをまねる必要はない。

## ライブラリとデザインシステム

| 資料 | 使う場面 |
|---|---|
| [Bootstrap](https://getbootstrap.com/docs/) | 導入済みのプロジェクト。使用中の版の文書を開き、独自のCSSより標準のクラスと変数を先に使う |
| [デジタル庁デザインシステム](https://design.digital.go.jp/dads/) | 日本語の画面、行政サービス、幅広い利用者向けの画面 |
| [GOV.UK Design System](https://design-system.service.gov.uk/) | 手続きやフォームを簡潔にしたいとき |

### 業務システムで参考になるガイドライン

業務画面の考え方は [business-systems.md](business-systems.md) にまとめた。詳しい規定や部品が必要なときに、目的に合うものを1つか2つ開く。

| 資料 | 使う場面 |
|---|---|
| [デジタル庁 標準ガイドライン群](https://www.digital.go.jp/resources/standard_guidelines)（DS-670.1 ユーザビリティガイドライン） | 行政機関のシステム、利用者の調査と評価の進め方を決めるとき |
| [デジタル庁デザインシステム: テーブル](https://design.digital.go.jp/dads/components/table/usage/) | 一覧表の配置、選択、並べ替え、行の高さを決めるとき |
| [SmartHR Design System](https://smarthr.design/products/design-patterns/) | 一覧、一括操作、権限、画面の配置を日本語の業務サービスに合わせるとき。文言は [ui-text.md](ui-text.md) を参照 |
| [intra-mart 画面遷移](https://document.intra-mart.jp/library/iap/public/im_ui/im_design_guideline_pc/texts/screen_transition/index.html) | 登録・更新・削除の画面のつなぎ方と、検索条件の保持を決めるとき |
| [SAP Fiori](https://www.sap.com/design-system/fiori-design-web/) | SAPの画面、役割ごとに分かれた大規模な業務システム |
| [Carbon](https://carbondesignsystem.com/components/data-table/usage/) | 行の高さが選べる一覧表、一括操作のツールバーを設計するとき |
| [Atlassian Design System](https://atlassian.design/) | チームで共同編集する画面、課題や文書を扱う画面 |
| [Lightning Design System](https://www.lightningdesignsystem.com/) | Salesforceに組み込む画面 |
| [Ant Design](https://ant.design/docs/spec/data-list) | Reactの管理画面。導入済みのプロジェクトで使う |

企業の指針は、その会社の製品に合わせて作られている。資料同士で方針が違う場合は、対象の業務に合うほうを選ぶ。

ライブラリを使っていないプロジェクトに、1部品のためだけに追加しない。

## 基準同士が食い違うとき

- 操作範囲の大きさ: WCAGの24pxは下限。指で使う画面では44pt（Apple）または48dp（Material）を採る
- 色: ブランド色が比率を満たさないときは、文字用に濃い色を別に用意する
- 部品の挙動: HTML標準、APG、ライブラリ独自の順に確認する
- 採用理由: 指針から外れるときは、理由と影響を利用者に短く伝える
