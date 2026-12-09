import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const pkgPath = path.join(process.cwd(), 'dist/components/package.json');

if (!fs.existsSync(pkgPath)) {
  console.error('Package.json no encontrado en dist/components');
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));

console.log(`Publishing version: ${pkg.version}`);

// Set registry for Verdaccio
pkg.config = pkg.config || {};
pkg.config.registry = 'http://localhost:4873';

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log('Verdaccio registry configured');
