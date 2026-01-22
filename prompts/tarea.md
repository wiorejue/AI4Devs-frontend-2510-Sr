# Tarea: Crear la Interfaz "Position"

En LTI ya tenemos la funcionalidad para listar las diferentes posiciones requeridas por la empresa. Está disponible en una página **"positions"** que muestra una lista de tarjetas que describen cada posición. Cuenta con filtros para poder buscar por texto, fecha límite, estado y manager responsable.

Queremos que al hacer clic en el botón **"Ver proceso"** de cualquiera de las posiciones, nos lleve a la vista de detalle de cada posición, denominada **"position"**.

## 1. Descarga el repositorio base de Github
Apóyate en el repositorio base para este ejercicio:
* [AI4Devs-frontend](https://github.com/example/AI4Devs-frontend)

## 2. Realiza el ejercicio
Tu misión en este ejercicio es crear la interfaz **"position"**, una página en la que poder visualizar y gestionar los diferentes candidatos de una posición específica.

Se ha decidido que la interfaz sea tipo **Kanban**, mostrando los candidatos como tarjetas en diferentes columnas que representan las fases del proceso de contratación, y pudiendo actualizar la fase en la que se encuentra un candidato solo arrastrando su tarjeta.

### Requerimientos de Diseño
Algunos de los requerimientos del equipo de diseño son:
- **Título de la posición**: Se debe mostrar en la parte superior para dar contexto.
- **Navegación**: Añadir una flecha a la izquierda del título que permita volver al listado de posiciones.
- **Columnas**: Deben mostrarse tantas columnas como fases haya en el proceso.
- **Tarjetas de candidatos**:
    - Deben situarse en la fase correspondiente.
    - Deben mostrar su nombre completo y su puntuación media.
- **Responsividad**: Si es posible, debe mostrarse adecuadamente en móvil (las fases en vertical ocupando todo el ancho).

### Observaciones
- Asume que la página de posiciones existe.
- Asume que existe la estructura global de la página (menú superior y footer). Lo que estás creando es el contenido interno de la página.

## API Endpoints Disponibles

Para implementar la funcionalidad de la página cuentas con diversos endpoints API preparados por el equipo de backend:

### GET `/positions/:id/interviewFlow`
Devuelve información sobre el proceso de contratación para una determinada posición.

**Respuesta de ejemplo:**
```json
{
  "positionName": "Senior backend engineer",
  "interviewFlow": {
    "id": 1,
    "description": "Standard development interview process",
    "interviewSteps": [
      {
        "id": 1,
        "interviewFlowId": 1,
        "interviewTypeId": 1,
        "name": "Initial Screening",
        "orderIndex": 1
      },
      {
        "id": 2,
        "interviewFlowId": 1,
        "interviewTypeId": 2,
        "name": "Technical Interview",
        "orderIndex": 2
      },
      {
        "id": 3,
        "interviewFlowId": 1,
        "interviewTypeId": 3,
        "name": "Manager Interview",
        "orderIndex": 3
      }
    ]
  }
}
```

### GET `/positions/:id/candidates`
Devuelve todos los candidatos en proceso para una determinada posición.

**Respuesta de ejemplo:**
```json
[
  {
    "fullName": "Jane Smith",
    "currentInterviewStep": "Technical Interview",
    "averageScore": 4
  },
  {
    "fullName": "Carlos García",
    "currentInterviewStep": "Initial Screening",
    "averageScore": 0            
  },        
  {
    "fullName": "John Doe",
    "currentInterviewStep": "Manager Interview",
    "averageScore": 5            
  }    
]
```

### PUT `/candidates/:id/stage`
Actualiza la etapa del candidato movido.

**Cuerpo de la petición (ejemplo):**
```json
{
  "applicationId": "1",
  "currentInterviewStep": "3"
}
```

**Respuesta de ejemplo:**
```json
{    
  "message": "Candidate stage updated successfully",
  "data": {
    "id": 1,
    "positionId": 1,
    "candidateId": 1,
    "applicationDate": "2024-06-04T13:34:58.304Z",
    "currentInterviewStep": 3,
    "notes": null,
    "interviews": []    
  }
}
```
