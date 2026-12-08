#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🔧 Configurando publicación a Verdaccio...\n');

const DIST_DIR = path.join(process.cwd(), 'dist', 'components');
const DIST_PKG_PATH = path.join(DIST_DIR, 'package.json');
const PROJECTS_COMPONENTS_PKG_PATH = path.join(process.cwd(), 'projects', 'components', 'package.json');
const ROOT_PKG_PATH = path.join(process.cwd(), 'package.json');

// Leer el package.json raíz
const rootPkg = JSON.parse(fs.readFileSync(ROOT_PKG_PATH, 'utf-8'));

// Verificar que el build existe
if (!fs.existsSync(DIST_PKG_PATH)) {
  console.error('❌ Error: No se encontró dist/components/package.json');
  console.error('   Ejecuta primero: npm run build');
  process.exit(1);
}

// Actualizar versión en projects/components/package.json
if (fs.existsSync(PROJECTS_COMPONENTS_PKG_PATH)) {
  const projectsPkg = JSON.parse(fs.readFileSync(PROJECTS_COMPONENTS_PKG_PATH, 'utf-8'));
  projectsPkg.version = rootPkg.version;
  fs.writeFileSync(PROJECTS_COMPONENTS_PKG_PATH, JSON.stringify(projectsPkg, null, 2));
  console.log('✅ Versión sincronizada en projects/components/package.json');
}

// Leer y modificar el package.json del build
const pkg = JSON.parse(fs.readFileSync(DIST_PKG_PATH, 'utf-8'));

// Actualizar versión en el build con la versión del root
pkg.version = rootPkg.version;

// Configurar registry para Verdaccio
pkg.config = pkg.config || {};
pkg.config.registry = 'http://localhost:4873';

// Escribir el package.json modificado
fs.writeFileSync(DIST_PKG_PATH, JSON.stringify(pkg, null, 2));

console.log(`✅ Configuración aplicada:`);
console.log(`   📦 Versión: ${pkg.version}`);
console.log(`   📡 Registry: http://localhost:4873`);
console.log(`   📦 Paquete: @gilmith/components`);
console.log('');
console.log('📤 Publicando ahora...');
console.log('');

// Ejecutar npm publish a Verdaccio
try {
  execSync(
    'npm publish --registry http://localhost:4873 --access public',
    {
      cwd: DIST_DIR,
      stdio: 'inherit'
    }
  );
  console.log('✅ ¡Publicado exitosamente en Verdaccio!');
} catch (error) {
  console.error('❌ Error durante la publicación:', error.message);
  process.exit(1);
}
