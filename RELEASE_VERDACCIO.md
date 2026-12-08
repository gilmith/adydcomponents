# 📦 Publicación Automática a Verdaccio

## ✅ ¿Qué Configuré?

El sistema ahora publica **automáticamente** a Verdaccio cuando ejecutas:

```bash
npm run publish:verdaccio
```

## 🚀 Cómo Usar

### Método 1: Script Automático (Recomendado)

```bash
# 1. Construir el proyecto
npm run build

# 2. Publicar automáticamente a Verdaccio
npm run publish:verdaccio

# Esto hace:
# - Actualiza la versión en dist/components/package.json
# - Configura Verdaccio (http://localhost:4873)
# - Publica automáticamente
```

### Método 2: npm version + Publish

```bash
# Incrementar versión automáticamente
npm version patch -m "chore: release %s"

# Publicar
npm run publish:verdaccio
```

## 📊 Scripts Disponibles

| Command | Acción |
|---------|--------|
| `npm run build` | Construir el proyecto |
| `npm run publish:verdaccio` | Build + Publicar a Verdaccio |
| `npm run publish:github` | Build + Publicar a GitHub Packages |
| `npm run release` | Incrementar versión + Publish a Verdaccio |
| `npm run release:patch` | Incrementar patch + Publish |
| `npm run release:minor` | Incrementar minor + Publish |
| `npm run release:major` | Incrementar major + Publish |

## 🔧 Flujo de Trabajo

### Para Desarrollo Local

```bash
# Hacer cambios
git add .
git commit -m "feat: nueva funcionalidad"

# Publicar cuando quieras
npm run publish:verdaccio
```

### Para Release

```bash
# Ver commits pendientes
git log --oneline

# Incrementar versión y publicar
npm run release

# O manualmente:
npm version patch -m "chore: release 0.0.94"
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

- ✅ Build funciona correctamente
- ✅ Script actualiza versión automáticamente
- ✅ Script configura Verdaccio
- ✅ Publicación exitosa a localhost:4873
- ✅ Paquete disponible en Verdaccio

## 📝 Notas

- El script lee la versión de `package.json` raíz
- La actualiza en `dist/components/package.json`
- Configura el registry automáticamente
- Usa `--access public` para todos los paquetes
