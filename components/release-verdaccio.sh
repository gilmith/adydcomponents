#!/bin/bash

# Script de release para publicar en Verdaccio con semantic-release

set -e

echo "📦 Configurando release para Verdaccio..."

# Verificar que hay dist
if [ ! -d "dist/components" ]; then
    echo "❌ El directorio dist/components no existe"
    echo "   Ejecuta primero: npm run build"
    exit 1
fi

# Verificar package.json en dist
if [ ! -f "dist/components/package.json" ]; then
    echo "❌ package.json no encontrado en dist/components"
    exit 1
fi

# Mostrar versión actual
VERSION=$(node -e "console.log(require('./dist/components/package.json').version)")
echo "📌 Versión: $VERSION"
echo "📡 Destino: http://localhost:4873"
echo ""
echo "🚀 Publicando a Verdaccio..."
echo ""

# Publicar a Verdaccio
npm publish ./dist/components --registry http://localhost:4873 --access public

echo ""
echo "✅ ¡Éxito! Paquete publicado en Verdaccio"
echo ""
echo "📍 URL: http://localhost:4873/@gilmith/components"
