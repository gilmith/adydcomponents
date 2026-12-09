# Guía de Release con Semantic Release

## Opción 1: Usar Semantic Release (Automático)

### Configuración inicial

```bash
# Inicializar changesets (opcional, recomendado)
npx changeset init

# O usar commits convencionales directamente
git commit -m "feat: añadir nueva funcionalidad"
git commit -m "fix: corregir bug en componente"
```

### Ejecutar release

```bash
# Esto analizará los commits y creará la versión automáticamente
npx semantic-release

# O para versión manual específica
npx semantic-release --dry-run  # Solo prueba, no publica
```

## Opción 2: Script manual con semantic-release

```bash
# 1. Hacer commits con tipo convencional
git add .
git commit -m "feat: añadir nuevo componente"

# 2. Ejecutar semantic-release
npx semantic-release
```

## Tipos de commits y versiones

| Tipo de commit | Versión generada |
|----------------|------------------|
| `feat:` | Minor (ej: 1.0.0 → 1.1.0) |
| `fix:` | Patch (ej: 1.0.0 → 1.0.1) |
| `docs:` | Patch |
| `style:` | Patch |
| `refactor:` | Patch |
| `perf:` | Patch |
| `test:` | Patch |
| `chore:` | Patch |

## Publicación a Verdaccio

El script está configurado para publicar automáticamente en:
- **URL**: `http://localhost:4873`
- **Paquete**: `@gilmith/components`

## Verificación

```bash
# Verificar que el paquete está en Verdaccio
curl http://localhost:4873/@gilmith/components

# Instalar desde local
npm install @gilmith/components --registry http://localhost:4873
```
