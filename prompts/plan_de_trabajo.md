# Plan de Trabajo: Interfaz de Gestión de Candidatos (Kanban)

Este plan detalla los pasos necesarios para implementar la vista de detalle de una posición, permitiendo gestionar candidatos mediante un tablero Kanban.

## Fase 1: Entorno y Estructura Base
- [x] **Configuración de Rutas**: Registrar la nueva ruta dinámica `/positions/:id` en el Router de la aplicación.
- [x] **Estructura de Carpetas**:
    - Crear `src/pages/PositionDetail/`
    - Crear subcarpetas para componentes específicos.

## Fase 2: Capa de Datos (Services & Types)
- [x] **Definición de Tipos (TypeScript)**: `InterviewStep`, `Candidate`.
- [x] **Integración de API**:
    - `fetchInterviewFlow(positionId)`
    - `fetchCandidates(positionId)`
    - `updateCandidateStage(candidateId, newStepId)`

## Fase 3: Desarrollo de Componentes UI
- [x] **Header de Posición**: Botón de retroceso y título dinámico.
- [x] **Tablero Kanban (Layout)**: Columnas dinámicas.
- [x] **Tarjeta de Candidato**: Visualización de nombre y puntuación.

## Fase 4: Lógica de Negocio y Drag & Drop
- [ ] **Estado Global/Local**: Manejar el estado de los candidatos para permitir actualizaciones fluidas.
- [ ] **Manejo de Arrastre**:
    - Implementar lógica para detectar el inicio y fin del arrastre.
    - Si no hay librería específica (como `dnd-kit`), considerar su instalación o el uso de la API nativa de HTML5.
- [ ] **Sincronización**: Al soltar una tarjeta en una nueva columna, disparar la petición `PUT` al backend.

## Fase 5: Estilos y Responsividad
- [ ] **Adaptación Móvil**: Configurar CSS (Bootstrap/Media Queries) para que las columnas se apilen verticalmente en pantallas pequeñas.
- [ ] **Feedback Visual**: Añadir estados de carga (Spinners) y notificaciones de éxito/error tras actualizar un candidato.

## Fase 6: Pruebas y Validación
- [ ] **Prueba de Flujo Completo**: Desde la lista de posiciones -> entrar al detalle -> mover un candidato -> verificar persistencia.
- [ ] **Validación de Datos**: Asegurar que los candidatos sin puntuación se muestren correctamente (score 0).
