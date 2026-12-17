# CISSPなかよしアカデミー 設計メモ

## コンセプト
- 対象:CISSP受験者(子どもでも読めるレベルのやさしさ)
- 手法:たとえ話 + かわいいキャラのふきだし + 「CISSPでは」ボックスで試験との橋渡し
- 技術:素のHTML/CSS/SVG(ビルド不要、`index.html` を開くだけ)

## ページ構成
```
/ (index.html)               ホーム:4つの基礎 / 8ドメイン / なかま
├─ characters.html           キャラクター紹介
├─ glossary.html             ✅ 用語集(87語・図解つき)  データ: js/glossary-data.js
├─ attacks.html              ✅ 攻撃と対策(15件)        データ: js/attacks-data.js
├─ quiz.html                 ✅ クイズ(72問)            データ: js/quiz-data.js
├─ pages/basics/             ① 4つの基礎
│   ├─ network.html          ✅ サンプル完成(OSI・TCP/UDP)
│   ├─ computer.html         ✅ CPU・メモリ・OS・安全な開発
│   ├─ security.html         ✅ CIA・多層防御・リスク
│   └─ compliance.html       ✅ 法律・規格・知的財産
└─ pages/domains/            ✅ ② CISSP 8ドメイン(1ドメイン=1ページ。図解は js/lesson.js が用語集から差し込む)
    ├─ d1-risk.html          セキュリティとリスク管理
    ├─ d2-asset.html         資産のセキュリティ
    ├─ d3-architecture.html  セキュリティアーキテクチャとエンジニアリング
    ├─ d4-network.html       通信とネットワークのセキュリティ
    ├─ d5-iam.html           IDとアクセス管理
    ├─ d6-assessment.html    セキュリティの評価とテスト
    ├─ d7-operations.html    セキュリティ運用
    └─ d8-sdlc.html          ソフトウェア開発のセキュリティ
```
将来追加の候補:学習進捗(localStorage)、試験直前チートシート。

## レッスンページの型(network.html を雛形に)
1. 見出し + パンくず
2. `.lesson` ブロックを複数(1ブロック=1テーマ、短く)
3. 各ブロック:`.say`(ふきだし)→ 表/図 → `.box.remember`(おぼえよう)→ `.box.cissp`(CISSPでは)
4. 末尾に `details.quiz`(クイズ)と `.pager`

## キャラクター
| 名前 | 役割 | モチーフ | テーマ色 | 担当 |
|---|---|---|---|---|
| まもるん | 案内役 | 盾 | 水色 `#7cc4ff` | セキュリティ全般・CIA |
| パケットくん | 配達員 | 封筒 | 黄 `#ffe27a` | ネットワーク(D4) |
| チップちゃん | 頭脳 | CPUチップ | 緑 `#9be8b8` | コンピュータ(D3, D8) |
| カギくん | 門番 | 鍵 | 橙 `#ffd98f` | 認証・暗号(D5) |
| ほうりちゃん | 博士 | ふくろう+本 | 紫 `#d9c0ff` | コンプライアンス(D1) |
| ワルバグ | 悪役 | ウイルス | 濃紫 `#9b7be0` | 攻撃・脆弱性の例 |

### デザインルール(新キャラ追加時)
- viewBox `0 0 200 200`、太め輪郭線(4〜5px)、輪郭色は塗り色の濃い版
- 顔は共通:丸い黒目 + 白ハイライト + ピンクのほっぺ + にっこり口(悪役のみ怒り眉と牙)
- 足元に薄い影の楕円、`<title>` でアクセシビリティ名を付与
- 色は `css/style.css` の `:root` 変数に対応づける

### 今後の拡張アイデア
- 表情差分(よろこぶ/こまる/おどろく)を `<g id="face-*">` で切り替え
- ドメインごとの脇役(例:D6 虫めがねの「しらべるん」、D7 ベルの「みはりん」)
- 各キャラのポーズ違い(指さし・考え中)

## コンテンツの増やし方(データ駆動)
- **用語**:`js/glossary-data.js` の配列に1件追加(id, term, kid, detail, diagram ...)
- **攻撃**:`js/attacks-data.js` に1件追加(how=攻撃のしくみ, defense=対策)
- **クイズ**:`js/quiz-data.js` に1件追加(`a` の先頭が正解。表示時にシャッフル)
- **レッスンへの図解の差し込み**:`<div data-gloss="用語ID"></div>` / `<div data-attack="攻撃ID">`(diagram を持つ項目のみ)
- **クイズの ref**:`glossary:id` / `attack:id` / `domain:d1-risk`
- **図解**:`js/diagram.js` の `box / arrow / label / icon / rect / svg` を組み合わせて書く
- 確認:ブラウザで開くだけ。`glossary.html#用語ID` で個別の用語へリンクできる
