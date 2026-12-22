---
title: "花うらない"
description: "花びらを摘んでヒントを得ながら、森の道のつながりを読み解くローグライク脱出ゲーム"
date: "2026-03"
technologies:
  - "Unity"
  - "C#"
image: "/images/works/FlowerFortuneTelling/FlowerFortuneTelling.gif"
gallery:
  - src: "/images/works/FlowerFortuneTelling/FlowerFortuneTellingPlayImage00.jpg"
    alt: "森を背景にした花うらないのタイトル画面"
  - src: "/images/works/FlowerFortuneTelling/FlowerFortuneTellingPlayImage01.jpg"
    alt: "コスモスやひまわりを選ぶ画面"
  - src: "/images/works/FlowerFortuneTelling/FlowerFortuneTellingPlayImage02.jpg"
    alt: "森の中で進む方向を選ぶ場面"
  - src: "/images/works/FlowerFortuneTelling/FlowerFortuneTellingPlayImage03.jpg"
    alt: "コスモスの花びらを一枚摘む場面"
  - src: "/images/works/FlowerFortuneTelling/FlowerFortuneTellingPlayImage04.jpg"
    alt: "森の中で選択肢が表示された場面"
---

**制作形態：2人でのチーム制作（大学3年次）**<br>
**制作期間：約10日**

### ゲーム概要

遊ぶたびに道のつながりが変わる森で、宝石を集めながら出口を目指す脱出ゲームです。最初に選んだ花の花びらをマウスで摘むと、出口や宝物の方向を探るなど、花ごとに異なる能力を使えます。

[unityroomでプレイする](https://unityroom.com/games/flowerfortunetelling)

### 担当範囲

もう1人のメンバーがエンディングの一場面に使うイラストを制作し、私はそれ以外の制作を担当しました。企画・設計から迷路の自動生成や花の能力の実装、グラフィック制作、演出まで手がけました。

### ゲームとしての工夫

#### 自分で地図を描く楽しさ

森の道はマス目に沿っていないため、進んだ方向と歩数だけでは現在地をつかみにくくなっています。背景やキャラクターのセリフ、分かれ道の形を目印に、通った場所を手元の地図に書き足しながら、離れた場所が思わぬ道でつながっていることを発見できます。

#### 体力を兼ねる花びら

花に残っている花びらの枚数がプレイヤーの体力です。例えば「道標の祝福」で出口へ向かう方向を知るには、花びらを2枚摘みます。道に迷ったとき、体力を使ってヒントを得るか、自分で描いた地図を頼りに進むかを選べます。

### 技術的な工夫

#### グラフ構造を使った迷路の自動生成

森の各地点をノードとし、上下左右の移動先を辞書で管理しました。まずすべての地点を一本道でつなぎ、入口から出口までの経路を確保します。次に、まだ道がない方向にランダムに選んだ地点への双方向の道を追加し、マス目の位置関係に縛られない分かれ道や近道を作りました。

#### 幅優先探索による道案内

どの道も1回の移動で次の地点に着くため、幅優先探索で移動回数が最も少ない経路を求めました。各地点を初めて訪れたときに直前の地点を記録し、出口から逆にたどって経路を復元します。「道標の祝福」では、その経路の最初の一歩だけをキャラクターのセリフで伝えます。
