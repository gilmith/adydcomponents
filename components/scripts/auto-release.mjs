import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

const DIST_PKG_PATH = path.join(process.cwd(), 'dist/components/package.json');

function autoRelease() {
  console.log('🚀 Iniciando auto-release...\n');
  
  // 1. Verificar que existe dist/components
  if (!fs.existsSync(DIST_PKG_PATH)) {
    console.error('❌ package.json no encontrado en dist/components');
    console.error('Primero ejecuta: npm run build');
    process.exit(1);
  }
  
  const pkg = JSON.parse(fs.readFileSync(DIST_PKG_PATH, 'utf-8'));
  console.log(`📦 Versión actual: ${pkg.version}`);
  console.log(`📁 Paquete: @gilmith/components\n`);
  
  // 2. Configurar registry para Verdaccio
  pkg.config = pkg.config || {};
  pkg.config.registry = 'http://localhost:4873';
  
  fs.writeFileSync(DIST_PKG_PATH, JSON.stringify(pkg, null, 2));
  console.log('✅ Registry configurado: http://localhost:4873\n');
  
  // 3. Publicar a Verdaccio
  console.log('📤 Publicando a Verdaccio...');
  
  return new Promise((resolve, reject) => {
    const npm = spawn('npm', [
      'publish',
      './dist/components',
      '--registry=http://localhost:4873',
      '--access=public'
    ], {
      cwd: process.cwd(),
      stdio: 'inherit'
    });
    
    npm.on('close', (code) => {
      if (code === 0) {
        console.log('\n✅ ¡Publicado exitosamente en Verdaccio!');
        console.log(`📍 URL: http://localhost:4873/@gilmith/components`);
        resolve();
      } else {
        reject(new Error('Publicación fallida'));
      }
    });
  });
}

autoRelease().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
