# EduManager - Prueba Técnica Senior

<<<<<<< HEAD
Implementación del punto 1 de la prueba práctica: núcleo de gestión educativa para universidades, programas y usuarios con roles. Incluye CRUD REST para universidades, programas y usuarios.
=======
Implementación del punto 1 de la prueba práctica: núcleo de gestión educativa para universidades, programas y usuarios con roles.
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf

## Stack

- Backend principal: NestJS + TypeORM + PostgreSQL
- Auth: JWT
- Validación: class-validator / class-transformer
- Documentación: Swagger
- Microservicio de reportes: NestJS, consume el backend por HTTP interno
- Frontend: React + TypeScript + Vite
- Docker Compose: PostgreSQL, backend, microservicio de reportes y frontend

## Requisitos instalados en tu equipo

1. Docker Desktop
2. Git
3. Node.js 20 LTS, solo si quieres correr algo fuera de Docker
4. Postman o Insomnia, opcional para probar APIs

## Ejecutar todo con Docker

```bash
cd edumanager-senior
docker compose up --build
```

Servicios disponibles:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Swagger Backend: http://localhost:3000/docs
- Microservicio Reportes: http://localhost:3001
- Swagger Reportes: http://localhost:3001/docs
- PostgreSQL: localhost:5432

## Usuario semilla

El backend carga datos iniciales para facilitar la revisión.

```txt
email: director@edumanager.com
password: Admin123!
```

## Diagrama de arquitectura

```mermaid
flowchart LR
    U[Usuario] --> F[React + TypeScript]
    F -->|REST + JWT| B[NestJS Backend]
    B -->|TypeORM| DB[(PostgreSQL)]
    R[Reports Microservice] -->|HTTP interno + token| B
    B -->|Agregaciones| DB
```

<<<<<<< HEAD

## CRUD implementado

El backend principal expone operaciones CRUD para los tres recursos base:

| Recurso | Endpoints | Nota |
|---|---|---|
| Universidades | `GET /universities`, `GET /universities/:id`, `POST /universities`, `PATCH /universities/:id`, `DELETE /universities/:id` | No permite duplicar nombre. |
| Programas | `GET /programs`, `GET /programs/:id`, `POST /programs`, `PATCH /programs/:id`, `DELETE /programs/:id` | Crear, actualizar y eliminar requieren JWT. |
| Usuarios | `GET /users`, `GET /users/:id`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id` | No expone `passwordHash`. |

> Para la prueba se mantiene abierto el CRUD de usuarios y universidades para facilitar validación en Swagger. En producción se protegerían con JWT y control por roles.

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
## Endpoints principales

### Login

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"director@edumanager.com","password":"Admin123!"}'
```

Guarda el `accessToken` para crear programas.

### Listar universidades

```bash
curl http://localhost:3000/universities
```

### Crear universidad

```bash
curl -X POST http://localhost:3000/universities \
  -H "Content-Type: application/json" \
  -d '{"name":"Universidad del Valle Digital"}'
```

### Crear usuario

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "fullName":"Laura Gómez",
    "email":"laura.gomez@demo.com",
    "password":"User123!",
    "role":"ALUMNO",
    "active":true
  }'
```

Roles válidos:

```txt
DIRECTIVO, PROFESOR, ALUMNO
```

### Listar programas

```bash
curl http://localhost:3000/programs
```

### Crear programa protegido con JWT

```bash
TOKEN="PEGA_AQUI_EL_ACCESS_TOKEN"
UNIVERSITY_ID="PEGA_AQUI_UN_ID_DE_UNIVERSIDAD"

curl -X POST http://localhost:3000/programs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Ingeniería de Software",
    "universityId":"'"$UNIVERSITY_ID"'",
    "durationMonths":48,
    "cost":9200000
  }'
```

<<<<<<< HEAD
### Consultar programa por id

```bash
curl http://localhost:3000/programs/PEGA_AQUI_EL_PROGRAM_ID
```

### Actualizar programa protegido con JWT

```bash
curl -X PATCH http://localhost:3000/programs/PEGA_AQUI_EL_PROGRAM_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "durationMonths":60,
    "cost":9800000
  }'
```

### Eliminar programa protegido con JWT

```bash
curl -X DELETE http://localhost:3000/programs/PEGA_AQUI_EL_PROGRAM_ID \
  -H "Authorization: Bearer $TOKEN"
```

=======
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
### Reporte JSON

```bash
curl http://localhost:3001/reports/summary
```

### Reporte CSV

```bash
curl "http://localhost:3001/reports/summary?format=csv"
```

## Decisiones técnicas

- El backend es la fuente de verdad; el microservicio de reportes no accede directo a la base de datos.
- El endpoint interno de reportes usa `x-internal-token` para evitar exposición pública accidental.
<<<<<<< HEAD
- `POST /programs`, `PATCH /programs/:id` y `DELETE /programs/:id` están protegidos con JWT.
=======
- `POST /programs` está protegido con JWT, como pide la prueba.
>>>>>>> 5fc4cc70a564f532482f91b814a26b617685a6bf
- `synchronize=true` se deja solo para la prueba técnica. En producción se cambia por migraciones.
- El frontend mantiene el token en memoria/localStorage únicamente para simplificar la revisión.

## Apagar servicios

```bash
docker compose down
```

Para borrar también la base de datos local:

```bash
docker compose down -v
```

## Nota de build Docker

Los `Dockerfile` instalan explícitamente dependencias de desarrollo en la etapa de build (`npm install --include=dev --production=false`) para evitar errores como `tsc: not found` cuando Docker o npm toman `NODE_ENV=production`.

