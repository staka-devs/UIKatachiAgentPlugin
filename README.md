# UI Katachi

画面の目的に合うUIパターンを選び、アクセシビリティと各プラットフォームの指針に沿って実装するためのエージェント向けプラグインです。部品ごとの選び方と、そのまま開けるHTML・CSSのサンプルが入っています。

Webサイト、ECサイト、管理画面、アプリの127部品と、業務システムの画面3種類（受注管理、伝票入力、取引先登録）を収録しています。一覧は [SKILL.md](skills/ui-katachi/SKILL.md) の索引にあります。

## 使い方

「料金ページを作って」「この削除ボタンを見直して」のように頼むと、スキル `ui-katachi` が読み込まれます。サンプルは外部ライブラリを使わず、幅320pxの画面、明暗の配色、キーボード操作に対応しています。部品は [assets/examples](skills/ui-katachi/assets/examples)、業務システムの画面は [assets/screens](skills/ui-katachi/assets/screens) にあります。それぞれのHTMLをブラウザーで開いてください。内容は架空のもので、購入や送信などの操作は実際には行われません。

## 導入

### Claude Code

```text
claude plugin marketplace add staka-devs/UIKatachiAgentPlugin
claude plugin install ui-katachi@ui-katachi
```

Anthropic製の `frontend-design` が必須です。公式マーケットプレイス `claude-plugins-official` が登録されていれば、一緒にインストールされます。インストールされていないと、このプラグインは有効になりません。その場合は次を実行してください。

```text
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install frontend-design@claude-plugins-official
```

### その他のエージェント

[Agent Plugins 1.1.0](https://agent-plugins.org/) の形式に沿っています。対応ツールでは、このフォルダーをプラグインとして読み込んでください。スキルだけを使う場合は `skills/ui-katachi` をツールのスキル用フォルダーへコピーします。プラグインの依存は標準仕様にないため、`frontend-design` は必要に応じて別に導入してください。

## 一緒に使うと便利なプラグイン

どちらもAnthropic製で、任意です。

| プラグイン | できること | 注意 |
|---|---|---|
| `design` | デザイン批評、アクセシビリティ監査、UI文言の作成 | SlackやFigmaなど、外部サービスへの接続設定が含まれます |
| `example-skills` | 画面の動作確認、テーマ作成など | `frontend-design` も含まれるため、内容が重複します |

```text
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install design@knowledge-work-plugins

claude plugin marketplace add anthropics/skills
claude plugin install example-skills@anthropic-agent-skills
```

## ガイドライン

各国のガイドラインに共通する考え方を [設計の原則](skills/ui-katachi/references/principles.md) と [UIの文言](skills/ui-katachi/references/ui-text.md) に整理し、スキルの判断基準にしています。資料ごとの違いは [ガイドラインごとの考え方](skills/ui-katachi/references/guidelines.md) で確認できます。準拠・参照する基準は [standards.md](skills/ui-katachi/references/standards.md) にまとめています。

## 開発

```text
node scripts/check.mjs
claude plugin validate . --strict
```

参照先のリンク切れも調べるときは `node scripts/check.mjs --links` を使います。

## ライセンス

[MIT](LICENSE)
