module.exports = {
  verifyRelease: async ({ pkg, nextRelease }) => {
    console.log(`Configuring Verdaccio for version ${pkg.version}...`);
    
    const path = require('path');
    const fs = require('fs');
    
    const distPkgPath = path.join(__dirname, '..', 'dist', 'components', 'package.json');
    
    if (!fs.existsSync(distPkgPath)) {
      throw new Error('package.json no encontrado en dist/components. Asegúrate de haber ejecutado npm run build primero.');
    }
    
    const pkgJson = JSON.parse(fs.readFileSync(distPkgPath, 'utf-8'));
    pkgJson.config = pkgJson.config || {};
    pkgJson.config.registry = 'http://localhost:4873';
    pkgJson.version = nextRelease.version;
    
    fs.writeFileSync(distPkgPath, JSON.stringify(pkgJson, null, 2));
    
    console.log('✅ Verdaccio configured successfully');
  }
};
