#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

COMMIT_MSG="${1:-Update services}"

# JSON構文チェック
python3 -m json.tool data/services.json > /dev/null

# 変更確認・コミット・プッシュ
if [ -z "$(git status --porcelain)" ]; then
  echo "変更はありません。"
  exit 0
fi

git add -A
git commit -m "$COMMIT_MSG"
git push

echo "OK: 本番反映コマンドを送信しました（数分以内にGitHub Pagesへ反映されます）"
