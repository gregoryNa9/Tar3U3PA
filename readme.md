# Micro-Blog de la Tarea 3 Unidad 3 - ESPE
# Juan Carlos Yasig - 7mo - Programacion avanzada

## Qué es
Micro-Blog Institucional es una pequeña aplicación web para publicar mensajes cortos (≤280 caracteres) visible para toda la comunidad de la universidad.

## Tecnologías
- Frontend: React (Vite)
- Backend: Node.js + Express
- DB: memoria (MVP) / opción a SQLite
- CI/CD: GitHub Actions
- Deploy: Heroku
- Contenerización: Docker

## Cómo ejecutar localmente (sin Docker)
1. Clonar:
   git clone https://github.com/<tu_usuario>/micro-blog.git

2. Backend:
    cd /backend
    npm install
    npm start

3. Frontend
    cd /frontend
    npm install
    npm run dev

4. Abrir frontend en http://localhost:3000 (o el puerto que use Vite).

## Arquitectura del proyecto: 
+-------------+        +-------------+         +------------+
|   Frontend  | <--->  |   Backend   |  <--->  |  Base de   |
|  React +    |        | Node.js/    |         |   Datos    |
|  Vite       |        | Express.js  |         | (en memoria|
+-------------+        +-------------+         +------------+
       |                      ^
       |                      |
       v                      |
    Navegador                 |
 (http://localhost:3000)      |
                             v
                     Servicios externos:
                   - Plataforma despliegue (Heroku)
                   - CI/CD (GitHub Actions)
                   - Monitoreo (UptimeRobot)


## Flujo DevOps implementado
### Planificación: Uso de tablero Kanban (GitHub Projects / Trello) para gestionar tareas y historias de usuario.
### Codificación: Desarrollo con control de versiones Git y commits semánticos.

### Integración Continua (CI):
#### Cada push a la rama principal activa un pipeline en GitHub Actions.
#### Se instalan dependencias y se ejecutan pruebas automatizadas (frontend y backend).

### Despliegue Continuo (CD):
#### Si las pruebas pasan, el pipeline despliega automáticamente la app en Heroku.
#### Se genera una release con notas de versión.

### Monitoreo:
#### Se utiliza UptimeRobot para verificar la disponibilidad de la app cada 5 minutos.
#### Métricas clave: tiempo de actividad, tiempos de respuesta, tasa de errores.


## Evidencias Funcionalidad

### Registro de mensajes a nivel de Backend
![Registro de mensajes a nivel de Backend](/imagenes/registroMensajesBackend.png)

### Funcionalidad del micro blog a nivel de Frontend
![Funcionalidad del micro blog a nivel de Frontend](/imagenes/ejecucionMicroblog.png)
