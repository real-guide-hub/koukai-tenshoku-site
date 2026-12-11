# 更新・運用メモ（後悔しない転職のリアル）

このサイトは **`data/services.json` を編集するだけ** で、クイック案内とサービスカードの両方が自動更新されます。

---

## 1. 新しい案件（サービス）を追加する方法

1. `data/services.json` を開きます。
2. 配列 `[ ... ]` の末尾に、既存のオブジェクトをコピーして `,`（カンマ）区切りで追加します。
3. 以下の項目を書き換えます。
   - `"id"`: 半角英数字とハイフンの一意なID（例: `"new-service"`）
   - `"enabled"`: 表示するなら `true`、一時停止するなら `false`
   - `"badge"`: カード上部の短いラベル
   - `"quick_nav_label"`: ページ上部の2択〜3択クイック案内に表示する文言
   - `"name"`: サービス名
   - `"subtitle"`: 一言サブタイトル
   - `"recommended_for"`: 「こんな人におすすめ」の箇条書き配列（2〜3個）
   - `"description"`: 2〜3行の誠実な説明文
   - `"note"`: 利用の目安（例: `"無料相談・オンライン対応"`）
   - `"cta_text"`: ボタン文言
   - `"url"`: アフィリエイトURL
4. ターミナルで以下を実行して本番反映します。

```bash
cd /Users/shogo/.gemini/antigravity/scratch/koukai-tenshoku-site
./deploy.sh "案件追加"
```

---

## 2. A8.net 副サイト登録後：通常リンクへ差し替える手順

現在はYouTube用のSNSリンク（`&a8sns=youtube` 付き）を設定しています。
このサイトをA8.netで「副サイト」として登録・審査通過した後は、以下の手順でWebサイト用の通常リンクへ差し替えてください。

1. A8.net管理画面で、副サイト（このGitHub PagesのURL）を選択して各プログラムの「広告リンク作成（通常テキスト/自由テキスト等）」から **`https://px.a8.net/svt/ejp?a8mat=...`** のURL部分のみをコピーする。
2. `data/services.json` の該当サービスの `"url"` の値だけを新しいURLに差し替える。
3. 以下のコマンドで公開反映する。

```bash
cd /Users/shogo/.gemini/antigravity/scratch/koukai-tenshoku-site
./deploy.sh "A8リンクを通常リンクへ差し替え"
```
