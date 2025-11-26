# 📋 Guía de Organización en Trello

## Estructura del Tablero CodeFlix - Aventura

### Listas Principales

1. **📚 Backlog**
2. **📝 Por Hacer (To Do)**
3. **🔄 En Progreso (In Progress)**
4. **👀 En Revisión (Review)**
5. **✅ Completado (Done)**

---

## 🎯 User Stories y Tareas

### SEMANA 1: Planificación y Diseño

#### Lista: Backlog → Por Hacer

**📄 US-01: Documentación de Requisitos**
- **Responsable:** Integrante 1
- **Descripción:** Como equipo, necesitamos documentar todos los requisitos funcionales y no funcionales del proyecto
- **Tareas:**
  - [ ] Listar requisitos funcionales (página principal, catálogo, detalle, búsqueda, formulario)
  - [ ] Listar requisitos no funcionales (responsive, performance, accesibilidad)
  - [ ] Crear documento de especificaciones
  - [ ] Definir criterios de aceptación
- **Etiqueta:** 🔴 Documentación
- **Fecha límite:** Día 3

---

**🎨 US-02: Diseño UML**
- **Responsable:** Integrante 2
- **Descripción:** Como desarrollador, necesito diagramas UML para entender la arquitectura del sistema
- **Tareas:**
  - [ ] Crear diagrama de casos de uso
  - [ ] Crear diagrama de clases
  - [ ] Crear diagrama de secuencia (búsqueda de películas)
  - [ ] Crear diagrama de secuencia (detalle de película)
- **Etiqueta:** 🔵 Diseño
- **Fecha límite:** Día 5

---

**🎨 US-03: Wireframes y Diseño Visual**
- **Responsable:** Integrante 3
- **Descripción:** Como diseñador, necesito crear wireframes para guiar el desarrollo visual
- **Tareas:**
  - [ ] Wireframe de página principal
  - [ ] Wireframe de catálogo
  - [ ] Wireframe de detalle de película
  - [ ] Wireframe de formulario de contacto
  - [ ] Definir paleta de colores verde
  - [ ] Seleccionar tipografías
- **Etiqueta:** 🔵 Diseño
- **Fecha límite:** Día 5

---

**⚙️ US-04: Configuración del Proyecto**
- **Responsable:** Integrante 4
- **Descripción:** Como desarrollador, necesito un proyecto configurado correctamente para empezar a programar
- **Tareas:**
  - [ ] Crear repositorio en GitHub
  - [ ] Configurar Next.js con TypeScript
  - [ ] Instalar y configurar Tailwind CSS
  - [ ] Instalar shadcn/ui
  - [ ] Crear estructura de carpetas
  - [ ] Configurar .gitignore
  - [ ] Crear ramas de desarrollo
  - [ ] Documentar setup en README
- **Etiqueta:** 🟡 Setup
- **Fecha límite:** Día 4

---

### SEMANA 2: Desarrollo Sprint 1

#### Lista: Por Hacer → En Progreso → Revisión → Completado

**🏠 US-05: Página Principal**
- **Responsable:** Integrante 1
- **Descripción:** Como usuario, quiero ver una página principal atractiva con películas destacadas
- **Tareas:**
  - [ ] Crear componente Header con navegación
  - [ ] Crear componente Hero con slider
  - [ ] Implementar slider automático (6 segundos)
  - [ ] Agregar indicadores de slide
  - [ ] Hacer responsive (mobile, tablet, desktop)
  - [ ] Integrar en app/page.tsx
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 10

---

**🎬 US-06: Catálogo de Películas**
- **Responsable:** Integrante 2
- **Descripción:** Como usuario, quiero ver un catálogo completo de películas de aventura
- **Tareas:**
  - [ ] Crear componente MovieCatalog
  - [ ] Implementar grid responsive (2-3-4-6 columnas)
  - [ ] Crear tarjetas de película con hover effects
  - [ ] Agregar datos de 12 películas de aventura
  - [ ] Implementar efectos de animación
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 11

---

**🔍 US-07: Sistema de Búsqueda y Filtros**
- **Responsable:** Integrante 2
- **Descripción:** Como usuario, quiero buscar y filtrar películas fácilmente
- **Tareas:**
  - [ ] Implementar barra de búsqueda en tiempo real
  - [ ] Crear filtro por categoría (dropdown)
  - [ ] Crear ordenamiento (título, año, calificación)
  - [ ] Mostrar contador de resultados
  - [ ] Manejar estado "sin resultados"
  - [ ] Hacer responsive
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 12

---

**📄 US-08: Página de Detalle de Película**
- **Responsable:** Integrante 3
- **Descripción:** Como usuario, quiero ver información detallada de cada película
- **Tareas:**
  - [ ] Crear ruta dinámica /movie/[id]
  - [ ] Crear componente de detalle con hero banner
  - [ ] Mostrar poster, título, calificación, duración
  - [ ] Mostrar sinopsis completa
  - [ ] Mostrar director y reparto
  - [ ] Agregar botones de acción (Ver, Lista, Compartir)
  - [ ] Implementar botón "Volver"
  - [ ] Hacer responsive
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 13

---

**ℹ️ US-09: Sección Sobre Nosotros**
- **Responsable:** Integrante 4
- **Descripción:** Como usuario, quiero conocer más sobre CodeFlix
- **Tareas:**
  - [ ] Crear componente AboutSection
  - [ ] Agregar descripción de CodeFlix
  - [ ] Crear tarjetas de estadísticas (4 stats)
  - [ ] Agregar imagen representativa
  - [ ] Incluir mención "Parte de CodeFlix"
  - [ ] Hacer responsive
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 13

---

**📧 US-10: Formulario de Contacto**
- **Responsable:** Integrante 4
- **Descripción:** Como usuario, quiero enviar sugerencias o contactar al equipo
- **Tareas:**
  - [ ] Crear componente ContactForm
  - [ ] Implementar campos (nombre, email, mensaje)
  - [ ] Agregar validación de formulario
  - [ ] Implementar toast notifications
  - [ ] Manejar estado de envío (loading)
  - [ ] Limpiar formulario después de enviar
  - [ ] Hacer responsive
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 14

---

**🎨 US-11: Tema Visual y Estilos**
- **Responsable:** Integrante 5
- **Descripción:** Como usuario, quiero una experiencia visual coherente con el tema verde
- **Tareas:**
  - [ ] Configurar tema verde en globals.css
  - [ ] Definir design tokens (colores, espaciado, tipografía)
  - [ ] Implementar animaciones y transiciones
  - [ ] Crear efectos hover en tarjetas
  - [ ] Agregar glow effects
  - [ ] Implementar scrollbar personalizado
  - [ ] Optimizar para dark mode
- **Etiqueta:** 🟣 Estilos
- **Fecha límite:** Día 14

---

**🦶 US-12: Footer**
- **Responsable:** Integrante 5
- **Descripción:** Como usuario, quiero acceder a enlaces importantes en el footer
- **Tareas:**
  - [ ] Crear componente Footer
  - [ ] Agregar logo y descripción
  - [ ] Crear secciones (Enlaces, Categorías, Contacto)
  - [ ] Agregar copyright y créditos del equipo
  - [ ] Hacer responsive
- **Etiqueta:** 🟢 Desarrollo
- **Fecha límite:** Día 14

---

### SEMANA 3: Pruebas y Refinamiento

#### Lista: Por Hacer → En Progreso → Revisión → Completado

**🧪 US-13: Pruebas de Funcionalidad**
- **Responsable:** Integrante 1
- **Descripción:** Como QA, necesito verificar que todas las funcionalidades trabajen correctamente
- **Tareas:**
  - [ ] Probar navegación entre páginas
  - [ ] Probar búsqueda en tiempo real
  - [ ] Probar filtros y ordenamiento
  - [ ] Probar formulario de contacto
  - [ ] Probar slider automático
  - [ ] Documentar bugs encontrados
  - [ ] Verificar criterios de aceptación
- **Etiqueta:** 🟠 Testing
- **Fecha límite:** Día 18

---

**📱 US-14: Pruebas Responsive**
- **Responsable:** Integrante 2
- **Descripción:** Como QA, necesito verificar que el sitio funcione en todos los dispositivos
- **Tareas:**
  - [ ] Probar en móvil (320px, 375px, 414px)
  - [ ] Probar en tablet (768px, 1024px)
  - [ ] Probar en desktop (1280px, 1920px)
  - [ ] Verificar menú móvil
  - [ ] Verificar grids responsive
  - [ ] Documentar problemas de layout
- **Etiqueta:** 🟠 Testing
- **Fecha límite:** Día 18

---

**♿ US-15: Pruebas de Accesibilidad**
- **Responsable:** Integrante 3
- **Descripción:** Como usuario con discapacidad, necesito que el sitio sea accesible
- **Tareas:**
  - [ ] Verificar navegación por teclado
  - [ ] Verificar etiquetas ARIA
  - [ ] Probar con lector de pantalla
  - [ ] Verificar contraste de colores
  - [ ] Verificar textos alternativos en imágenes
  - [ ] Documentar mejoras de accesibilidad
- **Etiqueta:** 🟠 Testing
- **Fecha límite:** Día 19

---

**📚 US-16: Documentación Técnica**
- **Responsable:** Integrante 3
- **Descripción:** Como desarrollador futuro, necesito documentación clara del proyecto
- **Tareas:**
  - [ ] Completar README.md
  - [ ] Documentar estructura de archivos
  - [ ] Documentar instalación y ejecución
  - [ ] Agregar comentarios en código complejo
  - [ ] Crear guía de contribución
  - [ ] Documentar decisiones de diseño
- **Etiqueta:** 🔴 Documentación
- **Fecha límite:** Día 20

---

**🐛 US-17: Corrección de Bugs**
- **Responsable:** Todo el equipo
- **Descripción:** Como equipo, necesitamos corregir todos los bugs encontrados
- **Tareas:**
  - [ ] Revisar lista de bugs documentados
  - [ ] Priorizar bugs críticos
  - [ ] Asignar bugs a integrantes
  - [ ] Corregir y probar fixes
  - [ ] Hacer commits con mensajes descriptivos
  - [ ] Cerrar issues en GitHub
- **Etiqueta:** 🔴 Bug
- **Fecha límite:** Día 21

---

### SEMANA 4: Presentación y Deployment

#### Lista: Por Hacer → En Progreso → Completado

**🚀 US-18: Deployment en Vercel**
- **Responsable:** Integrante 5
- **Descripción:** Como equipo, necesitamos que el sitio esté disponible en producción
- **Tareas:**
  - [ ] Crear cuenta en Vercel
  - [ ] Conectar repositorio de GitHub
  - [ ] Configurar variables de entorno (si aplica)
  - [ ] Hacer deploy inicial
  - [ ] Verificar que todo funcione en producción
  - [ ] Configurar dominio personalizado (opcional)
  - [ ] Documentar URL de producción
- **Etiqueta:** 🟡 Deployment
- **Fecha límite:** Día 24

---

**📊 US-19: Presentación del Proyecto**
- **Responsable:** Integrante 4
- **Descripción:** Como equipo, necesitamos preparar una presentación profesional
- **Tareas:**
  - [ ] Crear slides de presentación
  - [ ] Incluir introducción del equipo
  - [ ] Mostrar metodología ágil utilizada
  - [ ] Incluir diagramas UML
  - [ ] Preparar demo en vivo
  - [ ] Crear video demostrativo (backup)
  - [ ] Preparar respuestas a preguntas frecuentes
  - [ ] Ensayar presentación
- **Etiqueta:** 🟣 Presentación
- **Fecha límite:** Día 26

---

**📹 US-20: Video Demostrativo**
- **Responsable:** Integrante 1
- **Descripción:** Como equipo, necesitamos un video que muestre todas las funcionalidades
- **Tareas:**
  - [ ] Escribir guion del video
  - [ ] Grabar navegación por el sitio
  - [ ] Mostrar búsqueda y filtros
  - [ ] Mostrar página de detalle
  - [ ] Mostrar formulario de contacto
  - [ ] Mostrar responsive design
  - [ ] Editar video (2-3 minutos)
  - [ ] Subir a YouTube/Drive
- **Etiqueta:** 🟣 Presentación
- **Fecha límite:** Día 27

---

**📝 US-21: Informe Final**
- **Responsable:** Todo el equipo
- **Descripción:** Como equipo, necesitamos entregar un informe completo del proyecto
- **Tareas:**
  - [ ] Compilar toda la documentación
  - [ ] Incluir diagramas UML
  - [ ] Incluir capturas de pantalla
  - [ ] Documentar proceso ágil (sprints, retrospectivas)
  - [ ] Incluir métricas (commits, issues, PRs)
  - [ ] Documentar desafíos y soluciones
  - [ ] Incluir conclusiones y aprendizajes
  - [ ] Revisar y corregir formato
  - [ ] Exportar a PDF
- **Etiqueta:** 🔴 Documentación
- **Fecha límite:** Día 28

---

## 🏷️ Etiquetas (Labels) Sugeridas

- 🔴 **Documentación** - Tareas de documentación y reportes
- 🔵 **Diseño** - Wireframes, UML, diseño visual
- 🟢 **Desarrollo** - Implementación de código
- 🟡 **Setup** - Configuración inicial del proyecto
- 🟠 **Testing** - Pruebas y QA
- 🔴 **Bug** - Corrección de errores
- 🟣 **Estilos** - CSS, animaciones, tema visual
- 🟣 **Presentación** - Slides, video, demo
- 🟡 **Deployment** - Deploy y producción

---

## 👥 Asignación de Responsables

### Integrante 1
- Documentación de requisitos
- Página principal y Hero
- Pruebas de funcionalidad
- Video demostrativo

### Integrante 2
- Diseño UML
- Catálogo de películas
- Sistema de búsqueda y filtros
- Pruebas responsive

### Integrante 3
- Wireframes y diseño visual
- Página de detalle de película
- Pruebas de accesibilidad
- Documentación técnica

### Integrante 4
- Configuración del proyecto
- Sección About y formulario de contacto
- Presentación del proyecto

### Integrante 5
- Componentes base (Header, Footer)
- Tema visual y estilos
- Deployment en Vercel

---

## 📅 Calendario de Sprints

### Sprint 1: Fundamentos (Días 1-7)
- **Objetivo:** Completar documentación, diseño y setup
- **Entregables:** Requisitos, UML, wireframes, proyecto configurado

### Sprint 2: Desarrollo Core (Días 8-14)
- **Objetivo:** Implementar todas las funcionalidades principales
- **Entregables:** Sitio web funcional con todas las páginas

### Sprint 3: Pruebas y Refinamiento (Días 15-21)
- **Objetivo:** Probar, corregir bugs y documentar
- **Entregables:** Sitio probado, bugs corregidos, documentación completa

### Sprint 4: Presentación (Días 22-28)
- **Objetivo:** Deploy, presentación e informe final
- **Entregables:** Sitio en producción, presentación, video, informe

---

## 🎯 Definición de "Hecho" (Definition of Done)

Una tarea se considera completada cuando:

✅ El código está escrito y funciona correctamente  
✅ El código está comentado (si es complejo)  
✅ Se hizo commit con mensaje descriptivo  
✅ Se probó en diferentes dispositivos (responsive)  
✅ Se probó la funcionalidad manualmente  
✅ Se hizo Pull Request y fue revisado  
✅ Se hizo merge a la rama principal  
✅ Se actualizó la documentación (si aplica)  
✅ Se movió la tarjeta a "Completado" en Trello

---

## 💡 Tips para Usar Trello Efectivamente

1. **Actualiza diariamente:** Mueve las tarjetas según tu progreso
2. **Comenta en las tarjetas:** Agrega notas, preguntas o actualizaciones
3. **Usa checklists:** Marca las subtareas completadas
4. **Agrega fechas límite:** Mantén el proyecto en tiempo
5. **Adjunta archivos:** Sube capturas, diagramas o documentos
6. **Menciona a compañeros:** Usa @nombre para notificar
7. **Revisa el tablero en equipo:** Hagan daily standups virtuales

---

## 📞 Comunicación del Equipo

**Reuniones Sugeridas:**

- **Daily Standup (5-10 min):** Cada día
  - ¿Qué hice ayer?
  - ¿Qué haré hoy?
  - ¿Tengo algún bloqueador?

- **Sprint Planning:** Inicio de cada sprint
  - Revisar backlog
  - Asignar tareas
  - Definir objetivos del sprint

- **Sprint Review:** Final de cada sprint
  - Demostrar lo completado
  - Obtener feedback

- **Sprint Retrospective:** Final de cada sprint
  - ¿Qué salió bien?
  - ¿Qué podemos mejorar?
  - Acciones para el próximo sprint

---

¡Éxito con el proyecto CodeFlix - Aventura! 🎬🌿
