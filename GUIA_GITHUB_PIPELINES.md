# Guía de Configuración de GitHub y Pipelines

## Parte 1: Configurar GitHub para tu Equipo

### Paso 1: Crear el Repositorio

1. Ve a https://github.com y accede con tu cuenta
2. Clic en el botón verde **"New"** o **"Nuevo repositorio"**
3. Configurar:
   - **Nombre**: `codeflix-aventura`
   - **Descripción**: `Sitio web de películas de aventura - Proyecto de Ingeniería de Software`
   - **Visibilidad**: Public o Private (según prefieras)
   - **NO** marcar "Add README" (ya lo tenemos)
4. Clic en **"Create repository"**

### Paso 2: Subir el Proyecto a GitHub

\`\`\`bash
# En tu terminal de Ubuntu, dentro del proyecto
cd ~/Documentos/codeflix-aventura

# Inicializar Git (si no está inicializado)
git init

# Agregar el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/codeflix-aventura.git

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "feat: proyecto inicial CodeFlix Aventura"

# Subir a GitHub
git branch -M main
git push -u origin main
\`\`\`

### Paso 3: Crear Ramas para el Equipo

\`\`\`bash
# Crear rama de desarrollo
git checkout -b develop
git push -u origin develop

# Volver a main
git checkout main
\`\`\`

**Estructura de ramas recomendada:**
\`\`\`
main            → Producción (código estable)
develop         → Desarrollo (integración)
feature/nombre  → Nuevas funcionalidades
bugfix/nombre   → Corrección de errores
\`\`\`

### Paso 4: Agregar Colaboradores

1. En GitHub, ve a tu repositorio
2. Clic en **Settings** → **Collaborators**
3. Clic en **"Add people"**
4. Busca por nombre de usuario de GitHub de cada integrante
5. Enviar invitación

**Repetir para los 4 integrantes restantes del equipo**

### Paso 5: Configurar Protección de Ramas

1. Ve a **Settings** → **Branches**
2. Clic en **"Add branch protection rule"**
3. En "Branch name pattern" escribir: `main`
4. Marcar:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
5. Clic en **"Create"**

---

## Parte 2: Cómo Funcionan los Pipelines

### ¿Qué es un Pipeline (GitHub Actions)?

Un pipeline es un proceso automatizado que se ejecuta cuando ocurre un evento en tu repositorio (push, pull request, etc.). 

**Nuestros pipelines hacen:**
1. Instalan las dependencias
2. Ejecutan las pruebas
3. Verifican que el código compile
4. Notifican si algo falla

### Archivos de Pipeline Creados

\`\`\`
.github/
└── workflows/
    ├── ci.yml              # Integración continua (pruebas)
    ├── deploy-preview.yml  # Preview en Pull Requests
    └── release.yml         # Release de versiones
\`\`\`

### Pipeline Principal (ci.yml)

**Se ejecuta cuando:**
- Haces push a `main` o `develop`
- Abres un Pull Request hacia `main` o `develop`

**Jobs que ejecuta:**
\`\`\`
┌─────────────────┐  ┌─────────────────────┐  ┌────────────────────┐
│ Pruebas         │  │ Pruebas             │  │ Pruebas            │
│ Unitarias       │  │ Integración         │  │ Funcionales        │
└────────┬────────┘  └──────────┬──────────┘  └──────────┬─────────┘
         │                      │                        │
         └──────────────────────┼────────────────────────┘
                                │
                                ▼
                    ┌───────────────────────┐
                    │   Verificar Build     │
                    │   (solo si todo pasa) │
                    └───────────────────────┘
\`\`\`

---

## Parte 3: Activar los Pipelines

### Los pipelines se activan automáticamente

Solo necesitas que los archivos estén en `.github/workflows/`. GitHub los detecta automáticamente.

\`\`\`bash
# Verificar que los archivos existen
ls -la .github/workflows/

# Subir los cambios a GitHub
git add .
git commit -m "ci: agregar pipelines de GitHub Actions"
git push
\`\`\`

### Ver los Pipelines en Acción

1. Ve a tu repositorio en GitHub
2. Clic en la pestaña **"Actions"**
3. Verás los workflows ejecutándose

---

## Parte 4: Flujo de Trabajo del Equipo

### Para cada integrante:

#### 1. Clonar el repositorio (solo la primera vez)
\`\`\`bash
git clone https://github.com/USUARIO/codeflix-aventura.git
cd codeflix-aventura
npm install
\`\`\`

#### 2. Crear una rama para tu tarea
\`\`\`bash
# Asegurarte de estar en develop actualizado
git checkout develop
git pull origin develop

# Crear tu rama de trabajo
git checkout -b feature/nombre-de-tu-tarea

# Ejemplos:
git checkout -b feature/mejorar-header
git checkout -b feature/agregar-animaciones
git checkout -b bugfix/corregir-filtro
\`\`\`

#### 3. Trabajar en tu código
\`\`\`bash
# Hacer cambios...
# Ejecutar pruebas localmente
npm test

# Guardar cambios
git add .
git commit -m "feat: descripción de lo que hiciste"
\`\`\`

#### 4. Subir tu rama
\`\`\`bash
git push -u origin feature/nombre-de-tu-tarea
\`\`\`

#### 5. Crear Pull Request
1. Ve a GitHub
2. Verás un mensaje "Compare & pull request"
3. Clic en ese botón
4. Escribir descripción de los cambios
5. Seleccionar **develop** como rama destino
6. Clic en "Create pull request"

#### 6. Esperar que pasen los pipelines
- GitHub ejecutará automáticamente las pruebas
- Verás ✅ verde si todo pasa
- Verás ❌ rojo si algo falla

#### 7. Merge después de aprobación
- Un compañero revisa el código
- Si está bien, hace clic en "Merge pull request"

---

## Parte 5: Comandos Git Esenciales

### Comandos diarios
\`\`\`bash
# Ver estado de archivos
git status

# Ver ramas
git branch -a

# Cambiar de rama
git checkout nombre-rama

# Actualizar tu rama con los últimos cambios
git pull origin develop

# Ver historial de commits
git log --oneline -10
\`\`\`

### Resolver conflictos
\`\`\`bash
# Si hay conflictos al hacer pull
git pull origin develop

# Git marcará los archivos con conflictos
# Abrirlos y resolver manualmente
# Buscar: <<<<<<< HEAD y >>>>>>> 

# Después de resolver
git add .
git commit -m "fix: resolver conflictos"
git push
\`\`\`

### Deshacer cambios
\`\`\`bash
# Deshacer cambios no guardados
git checkout -- archivo.tsx

# Deshacer último commit (mantiene cambios)
git reset --soft HEAD~1

# Deshacer último commit (elimina cambios)
git reset --hard HEAD~1
\`\`\`

---

## Parte 6: Badges para el README

Agrega estos badges a tu README.md para mostrar el estado del proyecto:

\`\`\`markdown
# CodeFlix Aventura

![CI Status](https://github.com/TU-USUARIO/codeflix-aventura/workflows/CI%20-%20CodeFlix%20Aventura/badge.svg)
![GitHub last commit](https://img.shields.io/github/last-commit/TU-USUARIO/codeflix-aventura)
![GitHub contributors](https://img.shields.io/github/contributors/TU-USUARIO/codeflix-aventura)
\`\`\`

---

## Resumen de Comandos

| Acción | Comando |
|--------|---------|
| Clonar repo | `git clone URL` |
| Crear rama | `git checkout -b feature/nombre` |
| Ver estado | `git status` |
| Agregar cambios | `git add .` |
| Hacer commit | `git commit -m "mensaje"` |
| Subir cambios | `git push` |
| Actualizar | `git pull origin develop` |
| Cambiar rama | `git checkout nombre-rama` |
| Ejecutar pruebas | `npm test` |
| Ver pipelines | GitHub → Actions |
