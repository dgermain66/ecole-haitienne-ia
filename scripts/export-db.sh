#!/bin/bash
# =====================================================================
# SCRIPT DE DUMP DE BASE DE DONNÉES — École Haïtienne IA
# Permet d'exporter toutes les données pour installation sur un autre PC
# =====================================================================
# Usage: bash scripts/export-db.sh
# =====================================================================

set -e

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DB_FILE="$PROJECT_DIR/db/custom.db"
EXPORT_FILE="$PROJECT_DIR/download/ecole-haitienne-ia-export-$(date +%Y%m%d).sql"

if [ ! -f "$DB_FILE" ]; then
  echo "❌ Base de données introuvable: $DB_FILE"
  echo "   Exécutez d'abord: bun run scripts/seed.ts"
  exit 1
fi

echo "📦 Export de la base de données..."
echo "   Source: $DB_FILE"
echo "   Export: $EXPORT_FILE"

# Using sqlite3 CLI (install with: apt install sqlite3 / brew install sqlite)
if command -v sqlite3 &> /dev/null; then
  sqlite3 "$DB_FILE" .dump > "$EXPORT_FILE"
  echo "✅ Export terminé: $EXPORT_FILE"
  echo ""
  echo "📋 Pour restaurer sur un autre PC:"
  echo "   1. Installez sqlite3"
  echo "   2. Copiez ce fichier .sql sur le PC cible"
  echo "   3. Dans le dossier du projet, exécutez:"
  echo "      sqlite3 db/custom.db < $EXPORT_FILE"
else
  echo "⚠️  sqlite3 CLI non installé. Utilisation de la copie de fichier..."
  cp "$DB_FILE" "$PROJECT_DIR/download/ecole-haitienne-ia-$(date +%Y%m%d).db"
  echo "✅ Copie créée: $PROJECT_DIR/download/ecole-haitienne-ia-$(date +%Y%m%d).db"
  echo ""
  echo "📋 Pour restaurer: copiez ce fichier .db dans le dossier db/ du projet cible."
fi

# Also create a JSON export for portability
echo ""
echo "📊 Création d'un export JSON..."
cd "$PROJECT_DIR"
bun -e "
const { PrismaClient } = require('@prisma/client')
const fs = require('fs')
const db = new PrismaClient()
async function main() {
  const data = {
    levels: await db.level.findMany(),
    subjects: await db.subject.findMany(),
    aiTeachers: await db.aITeacher.findMany(),
    curriculums: await db.curriculum.findMany({ include: { units: { include: { chapters: { include: { lessons: true } } } } } }),
    questions: await db.question.findMany({ include: { subject: true, level: true } }),
    exams: await db.exam.findMany({ include: { questions: true } }),
    users: await db.user.findMany({ select: { id: true, email: true, firstName: true, lastName: true, role: true, createdAt: true } }),
  }
  fs.writeFileSync('download/ecole-haitienne-ia-data.json', JSON.stringify(data, null, 2))
  console.log('✅ Export JSON créé')
}
main().finally(() => db.\$disconnect())
" 2>&1 | tail -5

echo ""
echo "📦 Fichiers d'export disponibles dans: $PROJECT_DIR/download/"
ls -lh "$PROJECT_DIR/download/" | grep -E "ecole-haitienne|export"
