const fs = require('fs');
const path = require('path');

function setupVerdaccioPublish() {
  const distPkgPath = path.join(__dirname, '..', 'dist', 'components', 'package.json');
  
  if (!fs.existsSync(distPkgPath)) {
    console.error('❌ package.json no encontrado en dist/components');
    console.error('Primero haz: npm run build');
    process.exit(1);
  }

  const pkg = JSON.parse(fs.readFileSync(distPkgPath, 'utf-8'));
  
  pkg.config = pkg.config || {};
  pkg.config.registry = 'http://localhost:4873';
  
  fs.writeFileSync(distPkgPath, JSON.stringify(pkg, null, 2));
  
  console.log('✅ Verdaccio registry configurado en dist/components/package.json');
  console.log(`   Versión: ${pkg.version}`);
  console.log(`   Registry: http://localhost:4873`);
}

setupVerdaccioPublish();
