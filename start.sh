#!/bin/sh
set -e

echo "=== NYX Hosting Panel ==="
echo "Waiting for database..."
until npx prisma db push --skip-generate 2>/dev/null; do
  echo "Database not ready, retrying in 2s..."
  sleep 2
done

echo "Seeding database..."
npx prisma db seed 2>/dev/null || echo "Seed skipped or already done."

echo "Database ready, starting server..."
exec npx next start
