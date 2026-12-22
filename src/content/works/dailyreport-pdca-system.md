---
title: "日報によるPDCAサイクル支援システム"
description: "日報の分析と店舗間での改善案の共有を通じて、飲食店のPDCAサイクルを支援するWebアプリ"
date: "2026-02"
technologies:
  - "Django"
  - "Python"
  - "HTML"
  - "CSS"
  - "GitHub Actions"
image: "/images/works/dailyreport-pdca-system/dailyreport-pdca-system.gif"
gallery:
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage00.jpg"
    alt: "日報システムのログイン画面"
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage01.jpg"
    alt: "本部管理サイトのメニュー"
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage02.jpg"
    alt: "Action一覧の検索条件と検索結果"
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage03.jpg"
    alt: "イベント日報の詳細とコメント入力欄"
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage04.jpg"
    alt: "Actionの詳細と進捗バー"
  - src: "/images/works/dailyreport-pdca-system/PDCASystemImage05.jpg"
    alt: "店舗側のイベント登録フォーム"
---

**制作形態：3人での授業制作（大学3年次後期）**<br>
**制作期間：約6か月（大学3年次後期・企画から評価まで）**

### システム概要

山梨大学「ソフトウェア開発プロジェクト実習Ⅱ」で制作した飲食店向けのWebアプリです。日報の集計に追われる店長が、記録した内容を分析や改善に生かせるよう、売上や営業中の出来事を自動で集計します。

### 担当範囲

企業との打ち合わせや提案書の作成、画面設計に携わりました。日報の登録・絞り込み、店舗・タグ管理、ダッシュボードの実装に加え、性能テストの作成と自動テスト環境の構築を担当しました。

### システムとしての工夫

#### PDCAの各段階を支える機能

- **Plan（計画）**　自店舗や他店舗で共有された改善案と、そのきっかけになった日報を参考に、店舗の運営方針を決められます。
- **Do（実行）**　店舗の取り組みを「Good Point」で数値化し、スタッフが改善策を実行する意欲を支えます。
- **Check（評価）**　日報の一覧や分析画面で、売上の推移やタグ別の発生件数を確認し、繰り返し起きているミスや事故を把握できます。
- **Act（改善）**　問題点やうまくいった事例を記録した日報に、新たな改善案をひも付けて共有し、次の計画に生かせます。

#### Good Pointによる実行意欲の支援

改善策を実行するかどうかは、現場のスタッフ一人ひとりに委ねられます。そこで、改善案が承認されたときや、本部が店舗の取り組みを評価したときにポイントを付与し、日々の工夫が評価されたことをスタッフが実感できるようにしました。

### 技術的な工夫

#### 応答時間とSQLの発行回数を使った性能テスト

イベント日報を5万件生成し、一覧画面の応答時間を測る自動テストを作成しました。応答時間は実行環境によって変わるため、日付の絞り込み条件ごとにSQLの発行回数にも上限を設け、不要な問い合わせの増加を検出できるようにしました。

#### GitHub Actionsによるテストの自動化

チーム全員が同じ環境で変更の影響を確認できるよう、プッシュ時とプルリクエストの作成・更新時に、環境構築からテストまでを自動で実行するようにしました。単体・結合・総合テストを別々のステップに分け、どの段階で失敗したかを実行履歴から確認できます。

### 成果・評価

実習の最終評価では、1日500件の日報を10年間蓄積した場合を想定し、約180万件のデータを使ってSQLite環境で一覧画面の応答時間を測定しました。

- **イベント日報**　1.767秒（SQL発行10回）
- **売上日報**　7.407秒（SQL発行6回）

### 関連リンク

- [GitHubリポジトリ](https://github.com/KIKUSAN333/dailyreport_pdca_system)
