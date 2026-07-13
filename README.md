# 分報日記

非公開・一人用の日記/分報アプリ。パスワードでロックされ、スマホやPCなどどの端末からでもブラウザでアクセスできます。

## デプロイ手順（Vercel + 無料Postgres）

1. **Vercelアカウントを作成**
   - https://vercel.com/signup で「Continue with GitHub」からGitHubアカウントで登録する

2. **このリポジトリをインポート**
   - Vercelダッシュボードの「Add New... > Project」からこのリポジトリ（`takahasu-project`）を選択してインポート

3. **Postgresデータベースを追加**
   - プロジェクト作成後、プロジェクトの「Storage」タブから「Create Database」→「Postgres（Neon）」を選択して作成
   - 作成すると自動的に `POSTGRES_URL` などの環境変数がプロジェクトに追加されます

4. **環境変数を設定**
   - プロジェクトの「Settings > Environment Variables」で以下を追加
     - `DIARY_PASSWORD` : ログインに使う自分だけのパスワード
     - `AUTH_SECRET` : ランダムな文字列（例: `openssl rand -hex 32` で生成したもの）

5. **デプロイ**
   - 「Deploy」を押すとビルドが始まり、完了するとURLが発行されます
   - そのURLをスマホのホーム画面に追加しておくと、アプリのように開けます

## ローカルで動かす場合

```bash
npm install
# .env.local に DIARY_PASSWORD, AUTH_SECRET, POSTGRES_URL などを設定
npm run dev
```

## 機能

- パスワード1つでロックされた非公開ページ
- 1日に何度でも投稿できる分報形式（日付ごとにグループ表示）
- 投稿の削除
