---
title: "連打腕相撲ゲーム"
description: "最後まで気を抜けない腕相撲ゲーム"
date: "2025-07"
technologies:
  - "Java"
image: "/images/works/armWresling/armWresling.gif"
gallery:
  - src: "/images/works/armWresling/ArmWreslingPlayImage00.jpg"
    alt: "対戦モードやランキングを選ぶメニュー"
  - src: "/images/works/armWresling/ArmWreslingPlayImage01.jpg"
    alt: "腕の傾きと赤青のゲージで優勢を示す対戦画面"
  - src: "/images/works/armWresling/ArmWreslingPlayImage02.jpg"
    alt: "勝者の名前を表示した試合終了画面"
  - src: "/images/works/armWresling/ArmWreslingPlayImage03.jpg"
    alt: "上位3組の対戦記録を並べたランキング"
---

**制作形態：授業制作（大学3年次前期）**

### ゲーム概要

キーを連打して相手の腕を押し倒す腕相撲ゲームです。CPU戦と2人対戦があり、劣勢になると一度だけ一打の力が2倍になります。

### 担当範囲

CPU戦と2人対戦に共通する処理の設計・実装、腕の傾きの表示、ランキング機能の実装、CPUの難易度調整、テストの作成を担当しました。

### ゲームとしての工夫

#### 劣勢時のパワーアップ

パワーゲージが30％以下または70％以上になると、押し込まれた側は一度だけパワーアップし、一打の力が2倍になります。そこから連打を続ければ、一気に押し返すチャンスです。優勢の側も、勝利を目前にして少しでも連打を緩めると押し返されるため、最後まで気を抜けません。

### 技術的な工夫

#### MVCとStateパターンによる画面管理

MVCで入力・進行管理・描画の役割を分け、画面ごとの操作と表示はStateパターンで切り替えました。例えば対戦画面では、勝敗が決まった時点で勝者の名前と腕の画像を結果画面に渡します。画面を切り替える条件と引き継ぐ情報をまとめて管理できます。

#### プレイヤーとCPUの連打処理の共通化

プレイヤーはキーを押すたびに、CPUは次の行動までの待ち時間が過ぎると腕を押します。そこで、一打ごとに力を加える処理と劣勢時のパワーアップ処理を抽象クラスにまとめました。両者に同じ逆転ルールを適用しながら、CPUの連打間隔を変えて難易度を調整できます。

### 関連リンク

- [GitHubリポジトリ](https://github.com/KIKUSAN333/ArmWrestlingGame)
