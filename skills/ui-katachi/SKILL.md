---
name: ui-katachi
description: "Webサイト、LP、ECサイト、管理画面、業務システム、モバイルアプリの画面部品を、目的に合う型から選び、アクセシブルなHTML・CSSとして実装・見直しする。ヘッダー、ヒーロー、カード、FAQ、料金表、フォーム、モーダル、通知、カート、予約、ダッシュボード、グラフ、一覧表、権限、請求書、タブバー、オンボーディング、ウィジェットなど127部品の選び方とサンプルを収録。画面や部品を作る、改善する、レビューする、ボタンやエラーなどのUI文言を書く、どの見せ方がよいか相談されたときに使う。Use when designing, building or reviewing UI: landing pages, navigation, cards, forms, dialogs, pricing, checkout, dashboards, charts, data tables or mobile app screens, against WCAG, Apple HIG, Material Design or Bootstrap."
license: MIT
---

# UIパターンの選定と実装

見た目より先に、利用者の目的と画面の状態から型を決める。リンクとパスは、このSKILL.mdがあるフォルダーを起点にする。

## 原則

各国のガイドラインに共通する考え方。どの作業でも守り、迷ったらここに戻る。

1. **必要から始める。** 依頼された機能ではなく、利用者が終えたい用事を見る
2. **状況を広く見る。** 見えている依頼だけで答えを決めず、使う場面、前後の作業、これからの変化まで考える
3. **時間を奪わない。** 利用者の時間には限りがある。待つ、探す、読む、入力し直す手間を減らす
4. **複雑さを引き受ける。** 必要なものに絞り、難しい判断は作り手が済ませる
5. **慣れた形にそろえる。** 同じ役割には、同じ見た目、言葉、動きを使う
6. **結果を伝え、やり直せるようにする。** 今の状態を示し、間違えても作業を失わせない
7. **誰でも使えるようにする。** 体の状態、端末、慣れの違いを最初から考える
8. **正直に伝える。** 条件や不利な点は、利用者が決める前に示す
9. **作って終わりにしない。** 実際の使われ方を確かめ、直し続けられるようにする

新しい画面を作るとき、依頼と困りごとがずれていそうなとき、原則同士がぶつかるときは [references/principles.md](references/principles.md) を読む。

## 手順

1. **前提を把握する。** 既存のデザインシステム、使用中のライブラリ、対象の環境（Web、iOS、Android）をコードから確認する。既存の部品があれば、それを使う。
2. **目的を1文にする。** 「誰が、どんな場面で、何を判断または完了する画面か」を決める。依頼どおりに作ってもその用事が終わらないときは、足りない点と別の案を短く伝える。依頼から読み取れない点が型の選択を左右するときだけ質問する。新しい画面や手続きの流れを作るとき、または合う型がないときは [references/design-process.md](references/design-process.md) を読み、画面の前後の流れと、未決定の事項を洗い出す。小さな修正では省く。販売管理、勤怠、経理など、同じ人が毎日使う業務システムを作るときは、[references/business-systems.md](references/business-systems.md) も読む。
3. **型を選ぶ。** 下の索引から該当する部品のファイルだけを読み、「選び方」の表で決める。迷う場合は候補を2つまでに絞り、違いと推奨を伝える。
4. **基準を確認する。** 対象の環境や基準同士の優先順位が関わるときは [references/standards.md](references/standards.md) を読む。iOSやAndroid、導入済みのデザインシステム、行政、AIを使う機能など、決まった環境や題材に合わせるときは [references/guidelines.md](references/guidelines.md) の該当する見出しだけを読む。
5. **実装する。** サンプルは構造と動作の参考として使う。色、書体、余白、文言は対象のプロダクトに合わせ、サンプルの見た目をそのまま持ち込まない。画面の文言を書く、直すときは [ui-text.md](references/ui-text.md) を読む。見た目や文章を新しく作る場合は、[design-process.md](references/design-process.md) の「言葉と見た目を整える」を読み、使えるなら `frontend-design` スキルも使う。
6. **確認する。** 部品ファイルの「確認項目」と、下の共通チェックを実際の画面で試す。

## 部品の索引

### 管理画面

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| 管理画面のレイアウト | メニューの配置、現在地の表示、店舗や組織の切り替え | [admin-shell.md](references/patterns/admin-shell.md) | [admin-shell.html](assets/examples/admin-shell.html) |
| ダッシュボード | 主要指標と要対応の項目をまとめて確認する | [dashboard.md](references/patterns/dashboard.md) | [dashboard.html](assets/examples/dashboard.html) |
| グラフ | 数量の比較、内訳、相関、分布を図で示す | [charts.md](references/patterns/charts.md) | [charts.html](assets/examples/charts.html) |
| 管理画面の一覧 | 大量のデータの検索、編集、一括操作 | [admin-list.md](references/patterns/admin-list.md) | [admin-list.html](assets/examples/admin-list.html) |
| 詳細と編集 | 1件のデータの閲覧、編集、変更履歴 | [detail-edit.md](references/patterns/detail-edit.md) | [detail-edit.html](assets/examples/detail-edit.html) |
| 申請・承認 | 承認の順番と担当者の表示、承認・差し戻し・却下 | [approval.md](references/patterns/approval.md) | [approval.html](assets/examples/approval.html) |
| 誤操作の防止 | 削除、上書き、長時間の処理などを安全に行う | [safe-actions.md](references/patterns/safe-actions.md) | [safe-actions.html](assets/examples/safe-actions.html) |
| データのインポート・エクスポート | CSVなどのファイルによるデータの一括入出力 | [data-import-export.md](references/patterns/data-import-export.md) | [data-import-export.html](assets/examples/data-import-export.html) |
| メンバー・権限管理 | メンバーの招待、ロールの設定、操作履歴 | [members-permissions.md](references/patterns/members-permissions.md) | [members-permissions.html](assets/examples/members-permissions.html) |
| アバター | 利用者を画像や頭文字で識別する | [avatar.md](references/patterns/avatar.md) | [avatar.html](assets/examples/avatar.html) |
| 設定 | 個人やチームの設定を変更する | [settings.md](references/patterns/settings.md) | [settings.html](assets/examples/settings.html) |
| 入力支援 | 候補からの選択、定型文、自動入力 | [input-assist.md](references/patterns/input-assist.md) | [input-assist.html](assets/examples/input-assist.html) |
| ツリービュー・階層表示 | フォルダーや組織などの階層をたどる | [tree.md](references/patterns/tree.md) | [tree.html](assets/examples/tree.html) |
| 在庫・貸出管理 | 在庫数、貸出状況、返却期限、棚卸し | [inventory.md](references/patterns/inventory.md) | [inventory.html](assets/examples/inventory.html) |
| 日報・作業報告 | 日報や作業報告の作成、提出、確認 | [daily-report.md](references/patterns/daily-report.md) | [daily-report.html](assets/examples/daily-report.html) |
| 電子署名 | 署名の依頼、内容の確認、署名、控えの保管 | [e-signature.md](references/patterns/e-signature.md) | [e-signature.html](assets/examples/e-signature.html) |
| 見積書・請求書 | 見積書や請求書の作成、税計算、送付 | [quote-invoice.md](references/patterns/quote-invoice.md) | [quote-invoice.html](assets/examples/quote-invoice.html) |

### アプリ

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| ペイウォール | アプリ内の有料プラン、無料体験、購入の復元 | [paywall.md](references/patterns/paywall.md) | [paywall.html](assets/examples/paywall.html) |
| タブバー | アプリの主要画面を下部のメニューで切り替える | [tab-bar.md](references/patterns/tab-bar.md) | [tab-bar.html](assets/examples/tab-bar.html) |
| アプリの起動・更新 | 起動画面、初回の読み込み、アップデートの案内 | [app-launch.md](references/patterns/app-launch.md) | [app-launch.html](assets/examples/app-launch.html) |
| オンボーディング | 初めて使う人への機能紹介と初期設定 | [onboarding.md](references/patterns/onboarding.md) | [onboarding.html](assets/examples/onboarding.html) |
| アカウント管理・退会 | 登録情報の変更、データの書き出し、退会 | [account-manage.md](references/patterns/account-manage.md) | [account-manage.html](assets/examples/account-manage.html) |
| カメラ | 写真や動画の撮影、確認、撮り直し | [camera.md](references/patterns/camera.md) | [camera.html](assets/examples/camera.html) |
| コード・書類の読み取り | QRコード、バーコード、書類をカメラで読み取る | [scanner.md](references/patterns/scanner.md) | [scanner.html](assets/examples/scanner.html) |
| 音声・動画プレーヤー | 音楽、番組、動画の再生、再生キュー、文字起こし | [media-player.md](references/patterns/media-player.md) | [media-player.html](assets/examples/media-player.html) |
| オフライン対応・同期 | オフラインでの閲覧と編集、再接続後の同期 | [offline-sync.md](references/patterns/offline-sync.md) | [offline-sync.html](assets/examples/offline-sync.html) |
| 現在地と到着予定 | 配達や送迎の現在地と到着予定時刻 | [live-tracking.md](references/patterns/live-tracking.md) | [live-tracking.html](assets/examples/live-tracking.html) |
| 記録・目標管理 | 運動や習慣の記録、目標、達成状況 | [activity-tracking.md](references/patterns/activity-tracking.md) | [activity-tracking.html](assets/examples/activity-tracking.html) |
| 投稿フィード・リアクション | 投稿の閲覧、リアクション、投稿の作成、報告 | [post-feed.md](references/patterns/post-feed.md) | [post-feed.html](assets/examples/post-feed.html) |
| ホーム画面のウィジェット | アプリを開かずに情報を確認し、簡単な操作をする | [home-widgets.md](references/patterns/home-widgets.md) | [home-widgets.html](assets/examples/home-widgets.html) |

### ヘッダー・最初の画面

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| ヘッダー | サイト共通のヘッダー、主要メニュー、固定表示 | [header.md](references/patterns/header.md) | [header.html](assets/examples/header.html) |
| ハンバーガーメニュー | スマートフォンのメニュー、深い階層、収まらない項目 | [hamburger-menu.md](references/patterns/hamburger-menu.md) | [hamburger-menu.html](assets/examples/hamburger-menu.html) |
| ドロップダウンメニュー | アカウントメニュー、行の「…」メニュー、下層ページの一覧 | [dropdown-menu.md](references/patterns/dropdown-menu.md) | [dropdown-menu.html](assets/examples/dropdown-menu.html) |
| パンくずリスト | 現在地と上位の階層、一覧へ戻るリンク | [breadcrumb.md](references/patterns/breadcrumb.md) | [breadcrumb.html](assets/examples/breadcrumb.html) |
| ページタイトル | 下層ページの見出し、背景写真、リード文 | [page-title.md](references/patterns/page-title.md) | [page-title.html](assets/examples/page-title.html) |
| 告知バー | 臨時のお知らせ、重要度、期限、試験運用の表示 | [announcement-bar.md](references/patterns/announcement-bar.md) | [announcement-bar.html](assets/examples/announcement-bar.html) |
| 言語切り替え | 多言語サイト、未翻訳のページ、やさしい日本語 | [language-switcher.md](references/patterns/language-switcher.md) | [language-switcher.html](assets/examples/language-switcher.html) |
| 表示設定・閲覧補助 | 文字サイズ、配色、動きの停止、読み上げ | [accessibility-controls.md](references/patterns/accessibility-controls.md) | [accessibility-controls.html](assets/examples/accessibility-controls.html) |
| サイト内検索 | 検索欄、入力候補、結果一覧、0件、コマンドパレット | [search.md](references/patterns/search.md) | [search.html](assets/examples/search.html) |
| ファーストビュー | トップページやLPの最初の画面 | [first-view.md](references/patterns/first-view.md) | [first-view.html](assets/examples/first-view.html) |
| CTA | 申し込みや相談への案内、相談方法の選択 | [cta.md](references/patterns/cta.md) | [cta.html](assets/examples/cta.html) |
| LINE公式アカウントの案内 | LINEでの相談や予約、友だち追加の案内 | [line-official-account.md](references/patterns/line-official-account.md) | [line-official-account.html](assets/examples/line-official-account.html) |

### カード・一覧

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| テーブル | 比較、一覧、並べ替え、一括操作、スマートフォンでの表示 | [table.md](references/patterns/table.md) | [table.html](assets/examples/table.html) |
| カード | 記事、商品、人物、求人などを並べて選んでもらう | [card.md](references/patterns/card.md) | [card.html](assets/examples/card.html) |
| バッジ・ラベル | 新着、受付状況、カテゴリー、未読件数を短く示す | [badge.md](references/patterns/badge.md) | [badge.html](assets/examples/badge.html) |
| お知らせ一覧 | 新着情報、休業の案内、障害や稼働状況 | [news.md](references/patterns/news.md) | [news.html](assets/examples/news.html) |
| 更新情報・リリースノート | 新機能、修正、仕様変更、開発予定 | [release-notes.md](references/patterns/release-notes.md) | [release-notes.html](assets/examples/release-notes.html) |
| ギャラリー | 施工例、作品、商品、客室などの写真を見せる | [gallery.md](references/patterns/gallery.md) | [gallery.html](assets/examples/gallery.html) |
| カルーセル | 同じ場所で画像やカードを順に見せる | [carousel.md](references/patterns/carousel.md) | [carousel.html](assets/examples/carousel.html) |
| スケジュール・予定表 | 月間予定、タイムテーブル、残席、会議室の空き状況 | [schedule.md](references/patterns/schedule.md) | [schedule.html](assets/examples/schedule.html) |
| 記事・記事一覧 | 記事の一覧、本文、関連記事、会員限定記事、コメント | [article.md](references/patterns/article.md) | [article.html](assets/examples/article.html) |
| メルマガ登録 | 登録、配信内容の選択、確認、配信停止 | [newsletter.md](references/patterns/newsletter.md) | [newsletter.html](assets/examples/newsletter.html) |
| 資料ダウンロード | カタログ、ホワイトペーパー、申請書類の配布と請求 | [resource-download.md](references/patterns/resource-download.md) | [resource-download.html](assets/examples/resource-download.html) |
| 空の状態 | データなし、検索結果0件、空のカートやお気に入り | [empty-state.md](references/patterns/empty-state.md) | [empty-state.html](assets/examples/empty-state.html) |

### セクション

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| 画像とテキスト | 写真や図に説明を添えて伝える | [image-text.md](references/patterns/image-text.md) | [image-text.html](assets/examples/image-text.html) |
| 見出しと本文 | 考え方や説明を文章で読んでもらう | [heading-text.md](references/patterns/heading-text.md) | [heading-text.html](assets/examples/heading-text.html) |
| スタッフ紹介 | スタッフ、代表、講師、担当者を紹介する | [people.md](references/patterns/people.md) | [people.html](assets/examples/people.html) |
| 年表・沿革 | 会社の沿革や計画の経過を時系列で示す | [timeline.md](references/patterns/timeline.md) | [timeline.html](assets/examples/timeline.html) |
| ロゴ・認証・掲載実績 | 認証、メディア掲載、取引先を示す | [logos.md](references/patterns/logos.md) | [logos.html](assets/examples/logos.html) |
| 動画 | 紹介動画、使い方、講演を見せる | [video.md](references/patterns/video.md) | [video.html](assets/examples/video.html) |
| 数字で見る | 実績、社員の構成、推移を数字で伝える | [numbers.md](references/patterns/numbers.md) | [numbers.html](assets/examples/numbers.html) |
| レビュー・お客様の声 | 口コミ、評価の集計、レビューの投稿、導入企業の声 | [reviews.md](references/patterns/reviews.md) | [reviews.html](assets/examples/reviews.html) |
| 導入事例・制作実績 | 導入事例、施工例、制作物から近い例を探す | [case-studies.md](references/patterns/case-studies.md) | [case-studies.html](assets/examples/case-studies.html) |
| 悩み・課題 | 悩みを示し、該当する解決策へ案内する | [pain-points.md](references/patterns/pain-points.md) | [pain-points.html](assets/examples/pain-points.html) |
| 強み・選ばれる理由 | サービスの特徴、選ばれる理由、仕組みを伝える | [strengths.md](references/patterns/strengths.md) | [strengths.html](assets/examples/strengths.html) |
| 著者・監修者 | 記事の著者、監修者、更新の経過を示す | [author-box.md](references/patterns/author-box.md) | [author-box.html](assets/examples/author-box.html) |
| 会話の吹き出し | 記事中の質疑応答、座談会、専門家の助言 | [dialogue-bubble.md](references/patterns/dialogue-bubble.md) | [dialogue-bubble.html](assets/examples/dialogue-bubble.html) |
| 福利厚生・制度 | 休暇、手当、働き方に関する制度を紹介する | [benefits.md](references/patterns/benefits.md) | [benefits.html](assets/examples/benefits.html) |
| 採用情報 | 職種、求人検索、募集要項、選考の流れ、面談の案内 | [careers.md](references/patterns/careers.md) | [careers.html](assets/examples/careers.html) |
| 企業理念・価値観 | 理念、ビジョン、行動指針を伝える | [corporate-philosophy.md](references/patterns/corporate-philosophy.md) | [corporate-philosophy.html](assets/examples/corporate-philosophy.html) |

### FAQ・タブ・目次

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| アコーディオン | 見出しを一覧で示し、必要な説明だけを開いて読む | [accordion.md](references/patterns/accordion.md) | [accordion.html](assets/examples/accordion.html) |
| よくある質問 | 検討中や利用中の疑問に答える | [faq.md](references/patterns/faq.md) | [faq.html](assets/examples/faq.html) |
| ヘルプ・トラブル解決 | 症状から原因を調べ、対処方法や窓口へ案内する | [help.md](references/patterns/help.md) | [help.html](assets/examples/help.html) |
| タブ | 同じ場所で、並列の内容を切り替える | [tabs.md](references/patterns/tabs.md) | [tabs.html](assets/examples/tabs.html) |
| 目次 | 長いページの全体像を示し、読みたい章へ移動する | [toc.md](references/patterns/toc.md) | [toc.html](assets/examples/toc.html) |
| 流れ・手順 | 申し込みから完了までの流れを伝える | [process.md](references/patterns/process.md) | [process.html](assets/examples/process.html) |
| ページネーション | 長い一覧を分割し、続きや前後のページへ移動する | [pagination.md](references/patterns/pagination.md) | [pagination.html](assets/examples/pagination.html) |
| 用語集 | 専門用語の検索、意味、似た用語の比較 | [glossary-pages.md](references/patterns/glossary-pages.md) | [glossary-pages.html](assets/examples/glossary-pages.html) |

### 料金・店舗案内

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| 料金表 | プラン比較、従量課金、見積もり、定期購入 | [pricing.md](references/patterns/pricing.md) | [pricing.html](assets/examples/pricing.html) |
| 飲食・施術メニュー | 飲食店や施術のメニュー、価格、注文条件 | [shop-menu.md](references/patterns/shop-menu.md) | [shop-menu.html](assets/examples/shop-menu.html) |
| アクセス・店舗検索 | 所在地と行き方、店舗の検索、比較 | [access.md](references/patterns/access.md) | [access.html](assets/examples/access.html) |
| 営業日カレンダー | 営業日、混雑の目安、お届け日 | [business-calendar.md](references/patterns/business-calendar.md) | [business-calendar.html](assets/examples/business-calendar.html) |

### 入力・ボタン

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| ボタン | 操作の優先順位、処理中、押せない理由、削除 | [button.md](references/patterns/button.md) | [button.html](assets/examples/button.html) |
| フォーム | 問い合わせ、申し込み、予約、入力エラー | [form.md](references/patterns/form.md) | [form.html](assets/examples/form.html) |
| 入力欄 | 住所、氏名、金額、パスワードなどの入力 | [input-field.md](references/patterns/input-field.md) | [input-field.html](assets/examples/input-field.html) |
| トグルスイッチ | 設定のオン・オフを、その場で切り替える | [toggle-switch.md](references/patterns/toggle-switch.md) | [toggle-switch.html](assets/examples/toggle-switch.html) |
| 日付・時刻の選択 | 日付、期間、時刻を選んでもらう | [date-picker.md](references/patterns/date-picker.md) | [date-picker.html](assets/examples/date-picker.html) |
| 予約 | 日時や担当者の選択、申し込み、変更、キャンセル | [reservation.md](references/patterns/reservation.md) | [reservation.html](assets/examples/reservation.html) |
| 順番待ち | 混雑状況と順番の案内、呼び出し | [waiting-queue.md](references/patterns/waiting-queue.md) | [waiting-queue.html](assets/examples/waiting-queue.html) |
| エリア選択 | 都道府県、市区町村、駅から場所を絞り込む | [area-selection.md](references/patterns/area-selection.md) | [area-selection.html](assets/examples/area-selection.html) |
| セミナー・イベント | イベントの検索、概要、申し込み、アーカイブ | [seminar-event.md](references/patterns/seminar-event.md) | [seminar-event.html](assets/examples/seminar-event.html) |
| アンケート・投票 | 意見の収集、満足度調査、投票、結果の公開 | [survey-poll.md](references/patterns/survey-poll.md) | [survey-poll.html](assets/examples/survey-poll.html) |
| 会員証・チケット | 会員証、回数券、電子チケットを提示してもらう | [member-pass.md](references/patterns/member-pass.md) | [member-pass.html](assets/examples/member-pass.html) |
| 座席選択 | 座席表からの選択、枚数と金額の確認 | [seat-selection.md](references/patterns/seat-selection.md) | [seat-selection.html](assets/examples/seat-selection.html) |
| 診断・クイズ | 質問への回答から、タイプやおすすめを示す | [quiz.md](references/patterns/quiz.md) | [quiz.html](assets/examples/quiz.html) |
| ファイルアップロード | 写真や書類の選択、プレビュー、アップロード | [file-upload.md](references/patterns/file-upload.md) | [file-upload.html](assets/examples/file-upload.html) |
| ログイン・会員登録 | ログイン、会員登録、パスワードの再設定 | [login.md](references/patterns/login.md) | [login.html](assets/examples/login.html) |
| アカウントのセキュリティ | 二段階認証、パスキー、ログイン履歴 | [account-security.md](references/patterns/account-security.md) | [account-security.html](assets/examples/account-security.html) |
| 絞り込み・並べ替え | 条件を指定して一覧を絞り込み、並べ替える | [filter.md](references/patterns/filter.md) | [filter.html](assets/examples/filter.html) |

### フッターまわり

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| フッター | ページ末尾のリンク、連絡先、運営者情報 | [footer.md](references/patterns/footer.md) | [footer.html](assets/examples/footer.html) |
| ページトップへ戻る | 長いページの途中から、先頭へ戻る | [back-to-top.md](references/patterns/back-to-top.md) | [back-to-top.html](assets/examples/back-to-top.html) |
| SNSシェア・公式アカウント | 記事やページの共有、公式アカウントの案内 | [sns.md](references/patterns/sns.md) | [sns.html](assets/examples/sns.html) |
| ページが見つからない（404） | 該当するページがない人を、目的のページへ案内する | [page-not-found.md](references/patterns/page-not-found.md) | [page-not-found.html](assets/examples/page-not-found.html) |

### ポップアップ・通知

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| モーダル | 確認、補足、短い入力、詳細パネル | [modal.md](references/patterns/modal.md) | [modal.html](assets/examples/modal.html) |
| ボトムシート | 画面下部から、操作や選択肢を表示する | [bottom-sheet.md](references/patterns/bottom-sheet.md) | [bottom-sheet.html](assets/examples/bottom-sheet.html) |
| タッチ操作 | スワイプ、長押し、ピンチなどの操作 | [touch.md](references/patterns/touch.md) | [touch.html](assets/examples/touch.html) |
| ツールチップ・ヒント | アイコンの名称、用語の説明、入力の補足 | [tooltip.md](references/patterns/tooltip.md) | [tooltip.html](assets/examples/tooltip.html) |
| 通知・お知らせ | 通知の一覧、新着バッジ、受け取り方法 | [notification.md](references/patterns/notification.md) | [notification.html](assets/examples/notification.html) |
| Cookieの同意 | Cookieの利用目的の説明と、同意の選択 | [cookie-consent.md](references/patterns/cookie-consent.md) | [cookie-consent.html](assets/examples/cookie-consent.html) |
| 利用規約・法定表示 | 利用規約、特定商取引法に基づく表記、改定のお知らせ | [legal-pages.md](references/patterns/legal-pages.md) | [legal-pages.html](assets/examples/legal-pages.html) |
| 読み込み中 | 処理中の表示、進捗、スケルトン表示 | [loading.md](references/patterns/loading.md) | [loading.html](assets/examples/loading.html) |
| トースト・アラート | 操作の結果、入力エラー、通信エラー | [toast-alert.md](references/patterns/toast-alert.md) | [toast-alert.html](assets/examples/toast-alert.html) |
| コーチマーク・初回ガイド | 操作方法の案内、新機能の紹介、初期設定の手順 | [coach-mark.md](references/patterns/coach-mark.md) | [coach-mark.html](assets/examples/coach-mark.html) |
| 権限リクエスト | 位置情報、カメラ、通知などの利用許可 | [permission-requests.md](references/patterns/permission-requests.md) | [permission-requests.html](assets/examples/permission-requests.html) |
| チャットサポート | サイト内の質問に、自動応答や担当者が答える | [chatbot.md](references/patterns/chatbot.md) | [chatbot.html](assets/examples/chatbot.html) |
| メッセージ・取引チャット | 利用者同士や店舗とのメッセージ、取引の相談 | [messaging.md](references/patterns/messaging.md) | [messaging.html](assets/examples/messaging.html) |
| AIアシスト機能 | AIによる文章や画像の生成、確認、修正 | [ai-features.md](references/patterns/ai-features.md) | [ai-features.html](assets/examples/ai-features.html) |

### EC・契約

| 部品 | 使う場面 | 解説 | サンプル |
|---|---|---|---|
| 商品画像 | 商品の形、サイズ、細部を写真で確認してもらう | [product-images.md](references/patterns/product-images.md) | [product-images.html](assets/examples/product-images.html) |
| 商品の発見・比較 | お気に入り、関連商品、比較、ランキング | [product-discovery.md](references/patterns/product-discovery.md) | [product-discovery.html](assets/examples/product-discovery.html) |
| 商品の購入エリア | カラーや数量の選択、在庫、お届け予定日 | [product-purchase.md](references/patterns/product-purchase.md) | [product-purchase.html](assets/examples/product-purchase.html) |
| カート・購入手続き | カートの確認、配送先、支払い、注文の確定 | [cart-checkout.md](references/patterns/cart-checkout.md) | [cart-checkout.html](assets/examples/cart-checkout.html) |
| 保証・返品・サポート | 保証期間、返品、修理、サポートの範囲 | [guarantee.md](references/patterns/guarantee.md) | [guarantee.html](assets/examples/guarantee.html) |
| キャンペーン | 期間や条件のある特典、クーポン、抽選 | [campaign.md](references/patterns/campaign.md) | [campaign.html](assets/examples/campaign.html) |
| マイページ | 注文履歴、予約、ポイント、登録情報の確認と変更 | [mypage.md](references/patterns/mypage.md) | [mypage.html](assets/examples/mypage.html) |
| プランの変更・解約 | プランの変更、休止、解約、再開 | [plan-change.md](references/patterns/plan-change.md) | [plan-change.html](assets/examples/plan-change.html) |
| 請求・支払い | 請求書の確認、支払い方法、支払いの失敗 | [billing.md](references/patterns/billing.md) | [billing.html](assets/examples/billing.html) |
| 寄付 | 寄付の金額、頻度、使いみち、領収書 | [donation.md](references/patterns/donation.md) | [donation.html](assets/examples/donation.html) |

### 業務システムの画面

複数の部品を組み合わせた、画面単位のサンプル。画面のつなぎ方は [business-systems.md](references/business-systems.md) で解説している。

| 画面 | 参考にする場面 | サンプル |
|---|---|---|
| 受注管理 | 検索、一覧、詳細、編集のつなぎ方。検索条件の保持、一括処理、同時編集の競合 | [order-management.html](assets/screens/order-management.html) |
| 売上伝票の入力 | キーボード中心の連続入力。コード検索、明細行、税率ごとの合計 | [slip-entry.html](assets/screens/slip-entry.html) |
| 取引先の登録 | 法人名、フリガナ、和暦、法人番号、締め日の入力。表記の統一と重複の確認 | [partner-master.html](assets/screens/partner-master.html) |

サンプルの共通スタイルは [base.css](assets/examples/base.css) にある。索引にない部品は、`standards.md` の基準とこの手順で設計する。

## 共通チェック

- 目的: 想定した場面で、最初から最後まで用事が終わるか。省ける操作、入力、待ち時間、説明が残っていないか
- 変化: 件数の増減、中断と再開、担当者や条件の変更があっても使えるか
- 状態: 初期、入力中、読み込み中、空、一部だけ表示、エラー、完了、権限なしのうち、起こりうるものをすべて用意したか
- キーボード: Tabで順番に進め、Enter・Space・Escが期待どおりに機能し、フォーカスが常に見えるか
- 読み上げ: 名前、役割、状態が伝わり、画面の変化も通知されるか
- 色: 文字は4.5:1以上、大きな文字と操作部品の境界は3:1以上か。色だけで意味を伝えていないか
- 大きさ: 操作範囲はWebで最低24×24px、指で使う画面では44〜48pxあるか
- 画面幅: 幅320pxでも、横スクロールなしで読めて操作できるか（データ表などは例外）
- 動き: `prefers-reduced-motion` で動きを減らしているか
- 文言: ボタンは「送信」より「予約を確定」のように結果を書いたか。「保存」と「保存する」のような揺れ、直訳調、重ねた敬語がないか。エラーには対処方法を書いたか
- 誠実さ: 料金、更新、解約の条件を隠していないか。断る選択肢を見つけにくくしていないか

## 避けること

- 見慣れた標準部品（`button`、`dialog`、`table`、`input`）を `div` で作り直す
- 根拠のない数字、架空の実績やレビューを、本物のように載せる
- 実在するサービスの画面、文言、画像をそのまま写す
- どの題材にも、同じ配色、角丸のカード、淡い色のアイコン、影、中央揃えを当てはめる
