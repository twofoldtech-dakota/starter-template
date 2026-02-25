#!/usr/bin/env bash
set -euo pipefail

# ── Starter Template Setup Script ────────────────────────────────────────────
# Usage: ./setup.sh <project-name>
# This script renames all @repo/* references, sets up the environment,
# installs dependencies, and initializes a fresh git repository.

PROJECT_NAME="${1:-}"

if [ -z "$PROJECT_NAME" ]; then
  echo "Usage: ./setup.sh <project-name>"
  echo "Example: ./setup.sh my-app"
  exit 1
fi

# Validate project name (lowercase, hyphens, numbers)
if ! echo "$PROJECT_NAME" | grep -qE '^[a-z][a-z0-9-]*$'; then
  echo "Error: Project name must start with a lowercase letter and contain only lowercase letters, numbers, and hyphens."
  exit 1
fi

echo "Setting up project: $PROJECT_NAME"

# ── Rename @repo/* to @$PROJECT_NAME/* ──────────────────────────────────────
echo "Renaming @repo/* to @${PROJECT_NAME}/*..."

find . -type f \( -name "*.json" -o -name "*.ts" -o -name "*.tsx" -o -name "*.mjs" -o -name "*.yml" \) \
  -not -path "*/node_modules/*" \
  -not -path "*/.git/*" \
  -not -path "*/.next/*" \
  -exec sed -i '' "s|@repo/|@${PROJECT_NAME}/|g" {} +

# Rename root package name
sed -i '' "s|\"starter-template\"|\"${PROJECT_NAME}\"|g" package.json

# Rename docker container name
sed -i '' "s|starter-template-postgres|${PROJECT_NAME}-postgres|g" docker/docker-compose.yml

# ── Environment setup ───────────────────────────────────────────────────────
echo "Creating .env from .env.example..."
if [ ! -f .env ]; then
  cp .env.example .env

  # Generate a random auth secret
  AUTH_SECRET=$(openssl rand -base64 32)
  if [[ "$OSTYPE" == "darwin"* ]]; then
    sed -i '' "s|change-me-to-a-random-secret|${AUTH_SECRET}|g" .env
  else
    sed -i "s|change-me-to-a-random-secret|${AUTH_SECRET}|g" .env
  fi
  echo "Generated BETTER_AUTH_SECRET in .env"
fi

# ── Install dependencies ────────────────────────────────────────────────────
echo "Installing dependencies..."
bun install

# ── Initialize git ──────────────────────────────────────────────────────────
echo "Initializing git repository..."
rm -rf .git
git init
git add .
git commit -m "Initial commit from starter-template"

echo ""
echo "Setup complete! Next steps:"
echo ""
echo "  1. Start the database:    docker compose -f docker/docker-compose.yml up -d"
echo "  2. Push the schema:       bun run db:push"
echo "  3. Start development:     bun run dev"
echo ""
echo "Happy coding!"
