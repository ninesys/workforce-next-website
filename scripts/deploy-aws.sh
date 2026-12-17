#!/usr/bin/env bash
# Publish out/ and the form Lambda. Needs S3_BUCKET, DISTRIBUTION_ID, LAMBDA_NAME.
set -euo pipefail
: "${S3_BUCKET:?}" "${DISTRIBUTION_ID:?}" "${LAMBDA_NAME:?}"

# Hashed assets first and never deleted, so pages already open keep working.
aws s3 sync out/_next/static "s3://$S3_BUCKET/_next/static" \
  --cache-control "public,max-age=31536000,immutable"

CACHE="public,max-age=0,s-maxage=31536000,must-revalidate"
aws s3 sync out "s3://$S3_BUCKET" --delete --exclude "_next/static/*" --exclude "md/*" \
  --cache-control "$CACHE"
# Markdown alternates have no file extension, so the type must be set here.
aws s3 sync out/md "s3://$S3_BUCKET/md" --delete --cache-control "$CACHE" \
  --content-type "text/markdown; charset=utf-8"

npm run build:lambda
(cd dist/submit-form && zip -q -r ../submit-form.zip .)
aws lambda update-function-code --function-name "$LAMBDA_NAME" \
  --zip-file fileb://dist/submit-form.zip >/dev/null

aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/*" >/dev/null
echo "Deployed to s3://$S3_BUCKET"
