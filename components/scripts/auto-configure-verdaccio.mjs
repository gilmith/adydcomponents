#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

console.log('🔧 Auto-configurando para Verdaccio...\n');

const DIST_DIR = path.join(process.cwd(), 'dist', 'components');
const DIST_PKG_PATH = path.join(DIST_DIR, 'package.json');

if (!fs.existsSync(DIST_PKG_PATH)) {
  console.log('⚠️  No hay build disponible');
  console.log('   Ejecuta: npm run build primero');
  process.exit(0);
}

const pkg = JSON.parse(fs.readFileSync(DIST_PKG_PATH, 'utf-8'));

console.log(`📦 Versión: ${pkg.version}`);
console.log(`📡 Configurando: http://localhost:4873`);

pkg.config = pkg.config || {};
pkg.config.registry = 'http://localhost:4873';

fs.writeFileSync(DIST_PKG_PATH, JSON.stringify(pkg, null, 2));

console.log('✅ Configurado correctamente\n');
console.log('📤 Ahora puedes publicar con: npm publish');
