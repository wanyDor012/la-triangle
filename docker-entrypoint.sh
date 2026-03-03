#!/bin/sh
set -e

echo "Running Prisma migrations..."
npx prisma migrate deploy 2>/dev/null || echo "Migration skipped (may already be applied)"

echo "Seeding database..."
npx tsx prisma/seed.ts 2>/dev/null || echo "Seed skipped (may already exist)"

echo "Starting application..."
exec "$@"
