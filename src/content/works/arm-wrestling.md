---
title: "連打腕相撲ゲーム"
description: "最後まで気を抜けない腕相撲ゲーム"
date: "2025-07"
technologies:
  - "Java"
image: "/images/works/armWresling.gif"
---

山梨大学工学部コンピュータ理工学科の3年次前期に、授業で制作した腕相撲ゲームです。CPU戦と2人対戦があり、キーを連打して相手の腕を押し倒せば勝利です。

### あと一押しで勝てるところから、形勢が逆転

パワーゲージが30％以下または70％以上になると、押し込まれた側は一度だけパワーアップし、一打の力が2倍になります。そこから連打を続ければ、一気に押し返すチャンスです。優勢の側も、勝利を目前にして少しでも連打を緩めると押し返されるため、最後まで気を抜けません。

### 担当範囲

CPU戦と2人対戦に共通する処理の設計・実装、腕の傾きの表示、ランキング機能の実装、CPUの難易度調整、テストの作成を担当しました。

### MVCアーキテクチャで入力・進行管理・描画を分担

[Controller](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/Controller.java) がキー入力や時間の経過を [Model](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/Model.java) に伝え、Modelがゲームの状態を更新します。[View](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/View.java) はModelから現在の状態を取得し、その状態に描画を依頼します。ゲームの進行状況をModelで一元管理することで、入力と描画が同じ状態を参照する構成にしました。

### Stateパターンで画面ごとの振る舞いを切り替える

タイトル画面ではメニューを選び、対戦画面ではキーを連打して腕を押します。こうした画面ごとの入力処理や描画を、[TitleState](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/TitleState.java) や [PVPState](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/PVPState.java) などのクラスにまとめました。

各画面は入力や時間経過を処理した後、次の状態を返します。例えば、[対戦中に勝敗が決まる](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/GameBaseState.java) と、勝者の名前や決着時の腕の画像を渡して結果画面に移ります。画面を切り替える条件と、次の画面に引き継ぐ情報を同じ場所で確認できます。

### 抽象クラスでプレイヤーとCPUの一打を共通化

プレイヤーはキーを押したとき、CPUは次の行動までの待ち時間が過ぎたときに力を加えます。そこで、行動のタイミングと、一打で加える力の計算を分けました。

抽象クラス [Character](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/Character.java) に一打の力を加算する処理とパワーアップ処理をまとめ、[Enemy](https://github.com/KIKUSAN333/ArmWrestlingGame/blob/main/src/Enemy.java) では `doAction()` をオーバーライドしました。CPUは行動のタイミングが来たときだけ `super.doAction()` を呼び出すため、プレイヤーと同じ逆転ルールを使いながら、連打の速さを独立して調整できます。

[GitHubでプロジェクト全体を見る](https://github.com/KIKUSAN333/ArmWrestlingGame)
