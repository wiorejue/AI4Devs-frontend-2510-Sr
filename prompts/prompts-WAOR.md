Prompts de trabajo
Antigravity y Gemini 3 Flash

Prompt 1
formatear en markdwon archivo tarea.md

Prompt 2
Trabaja con archivo Tarea.md y crea un plan de trabajo. 
Guárdalo dentro de Prompts/

Prompt 3
Ejecuta los puntos del 1 al 3 y Registra las tareas en prompts-WAOR.md

### Registro de Tareas Ejecutadas (Fases 1-3)

**Fase 1: Entorno y Estructura Base**
- [x] Configuración de Rutas: Se añadió `/positions/:id` en `App.js`.
- [x] Enlace en Posiciones: Se actualizó `Positions.tsx` para navegar al detalle usando `useNavigate`.
- [x] Estructura de Carpetas: Creadas subcarpetas en `src/pages/PositionDetail/`.

**Fase 2: Capa de Datos (Services & Types)**
- [x] Definición de Tipos: Creado `src/types/index.ts` con interfaces para `Candidate`, `InterviewStep`, etc.
- [x] Integración de API: Creado `src/services/positionService.ts` usando `axios`.
- [x] Instalación de Dependencias: Se instaló `axios` en el frontend.

**Fase 3: Desarrollo de Componentes UI**
- [x] Componente `CandidateCard`: Tarjeta con soporte para Drag & Drop nativo.
- [x] Componente `KanbanColumn`: Columna dinámica que filtra candidatos por fase.
- [x] Componente `KanbanBoard`: Tablero que orquestra las columnas y maneja el estado de arrastre.
- [x] Página `PositionDetail`: Integración final con carga de datos real desde la API.

Prompt 4
en el navegador, en la consola sale este error:
http://localhost:3010/positions/1/interviewFlow 404 (Not Found)