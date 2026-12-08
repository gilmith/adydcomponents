# 📦 Publicación Automática a Verdaccio

## ✅ Configuración Completada

El script `verdaccio-publish.mjs` ahora:
1. ✅ Sincroniza la versión de `package.json` raíz → `projects/components/package.json`
2. ✅ Actualiza la versión en `dist/components/package.json`
3. ✅ Configura Verdaccio (`http://localhost:4873`)
4. ✅ Publica automáticamente el paquete

## 🚀 Cómo Usar

### Método 1: Script Automático (Recomendado)

```bash
# 1. Construir
npm run build

# 2. Publicar automáticamente
npm run publish:verdaccio

# El script hará:
# - Sincronizar versiones
# - Configurar Verdaccio
# - Publicar automáticamente
```

### Método 2: npm publish directo

```bash
npm publish --registry http://localhost:4873
```

### Método 3: Semántico Release

```bash
# Incrementar versión y publicar
npm run release

# O manualmente:
npm version patch -m "chore: release %s"
npm run publish:verdaccio
```

## 📊 Scripts Disponibles

| Command | Acción |
|---------|--------|
| `npm run build` | Construir el proyecto |
| `npm run publish:verdaccio` | Build + Publicar a Verdaccio ✅ |
| `npm run publish:github` | Build + Publicar a GitHub Packages |
| `npm run release` | Semantic Release automático |
| `npm run release:patch` | Incrementar patch + Publish |
| `npm run release:minor` | Incrementar minor + Publish |
| `npm run release:major` | Incrementar major + Publish |

## 📝 Flujo de Trabajo

### Para Desarrollo

```bash
# Hacer cambios
git add .
git commit -m "feat: nueva funcionalidad"

# Publicar cuando quieras
npm run publish:verdaccio
```

### Para Release

```bash
# Usar semantic-release
npx semantic-release

# O manualmente:
npm version patch -m "chore: release 0.0.95"
npm run publish:verdaccio
```

## 📍 URLs

### Verdaccio (Local)
```
http://localhost:4873/@gilmith/components
```

### Instalar desde Verdaccio
```bash
npm install @gilmith/components --registry http://localhost:4873
```

## ✅ Pruebas Realizadas

- ✅ Versión 0.0.94 publicada correctamente
- ✅ Script sincroniza versiones automáticamente
- ✅ Script configura Verdaccio correctamente
- ✅ Paquete disponible en Verdaccio
- ✅ `latest` apunta a la última versión

## 🔧 Script: verdaccio-publish.mjs

```javascript
// 1. Lee versión de package.json raíz
// 2. Sincroniza en projects/components/package.json
// 3. Actualiza dist/components/package.json
// 4. Configura registry: http://localhost:4873
// 5. Ejecuta: npm publish --registry http://localhost:4873
```

## 📋 Versiones en Verdaccio

```bash
# Ver todas las versiones
curl http://localhost:4873/@gilmith/components

# Ver última versión
curl http://localhost:4873/@gilmith/components/latest
```
