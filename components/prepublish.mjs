#!/usr/bin/env node

/**
 * Script de prepublish: se ejecuta automáticamente antes de npm publish
 * Configura el build para que publique en Verdaccio
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const DIST_DIR = path.join(process.cwd(), 'dist', 'components');
const DIST_PKG_PATH = path.join(DIST_DIR, 'package.json');

console.log('🔧 prepublish.mjs - Configurando publicación...\n');

if (!fs.existsSync(DIST_PKG_PATH)) {
  console.error('❌ Error: No se encontró dist/components/package.json');
  console.error('   Asegúrate de ejecutar: npm run build primero');
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(DIST_PKG_PATH, 'utf-8'));

console.log(`📦 Paquete: ${pkg.name} v${pkg.version}`);

// Configurar Verdaccio
pkg.config = pkg.config || {};
pkg.config.registry = 'http://localhost:4873';

console.log(`📡 Registry: http://localhost:4873`);
console.log(`📦 Scoped: @gilmith/components`);
console.log('');
console.log('✅ Configuración aplicada en dist/components/package.json');
console.log('🚀 Publicando ahora...\n');

// Ejecutar publish
execSync('npm publish --access public', {
  cwd: DIST_DIR,
  stdio: 'inherit'
});

console.log('\n✅ ¡Publicado exitosamente!');
