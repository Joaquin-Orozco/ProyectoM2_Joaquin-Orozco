# MiniBlog API 🚀

![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![Express](https://img.shields.io/badge/Express-4.18+-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-336791)
![License](https://img.shields.io/badge/License-MIT-yellow)

Una API REST simple y funcional para gestionar un blog minimalista. Permite crear, leer, actualizar y eliminar usuarios (autores), posts y comentarios. Construida con Node.js, Express y PostgreSQL.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación Local](#instalación-local)
- [Configuración](#configuración)
- [Ejecución](#ejecución)
- [Tests](#tests)
- [Endpoints](#endpoints)
- [Documentación OpenAPI](#documentación-openapi)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Deployment en Railway](#deployment-en-railway)
- [Uso de IA en el Proyecto](#uso-de-ia-en-el-proyecto)
- [Errores Comunes](#errores-comunes)
- [Contribución](#contribución)

## ✨ Características

- ✅ **CRUD Completo** para autores, posts y comentarios
- ✅ **Base de datos relacional** con PostgreSQL
- ✅ **Validaciones de entrada** robustas con mensajes de error claros
- ✅ **Consultas SQL parametrizadas** para prevenir inyección SQL
- ✅ **Tests automatizados** con Jest y Supertest
- ✅ **Documentación OpenAPI/Swagger** completa
- ✅ **Manejo de errores** centralizado
- ✅ **Códigos HTTP estándar** (201, 204, 400, 404, 409, 500)
- ✅ **Relaciones entre entidades** (cascada de borrado)
- ✅ **Ready for production** con configuración de Railway

## 🔧 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (v18 o superior) - [Descargar](https://nodejs.org/)
- **npm** o **yarn** - Incluido con Node.js
- **PostgreSQL** (v13 o superior) - [Descargar](https://www.postgresql.org/download/)
- **Git** - [Descargar](https://git-scm.com/)

### Verificar instalación

```bash
node --version      # v18.x.x o superior
npm --version       # 9.x.x o superior
psql --version      # psql (PostgreSQL) 13 o superior
```

## 🛠️ Instalación Local

1. Abre la carpeta del proyecto `Proyecto M2` en tu editor.
2. Instala dependencias:

```bash
npm install
```

3. Crea el archivo de entorno copiando el ejemplo:

```bash
copy .env.example .env
```

4. Ajusta los valores de `.env` con tu configuración local de PostgreSQL.

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/miniblog

# Optional: Individual database credentials
DB_HOST=localhost
DB_PORT=5432
DB_NAME=miniblog
DB_USER=postgres
DB_PASSWORD=your_password

# Server Configuration
PORT=3000
HOST=localhost
NODE_ENV=development
```

5. Crea la base de datos y ejecuta el setup:

```bash
psql -U postgres -c "CREATE DATABASE miniblog;"
npm run db:setup
```

Este comando:
- Crea las tablas `authors`, `posts` y `comments`
- Crea índices para mejorar el rendimiento
- Inserta datos de ejemplo

## 📚 Configuración

### Estructura de Base de Datos

```sql
-- Tabla de autores
CREATE TABLE authors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de posts
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  author_id INTEGER NOT NULL,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE
);

-- Tabla de comentarios
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  content TEXT NOT NULL,
  author_id INTEGER NOT NULL,
  post_id INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  FOREIGN KEY (author_id) REFERENCES authors(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);
```

## ▶️ Ejecución

### Modo Desarrollo

Ejecuta el servidor con auto-reload:

```bash
npm run dev
```

El servidor iniciará en `http://localhost:3000`

### Modo Producción

```bash
npm start
```

### Verificar que está funcionando

```bash
# Verificar health check
curl http://localhost:3000/health

# Ver documentación de endpoints
curl http://localhost:3000/api/docs
```

## 🐳 Usando Docker (recomendado para tests reproducibles)

Antes de usar Docker, abre Docker Desktop y espera a que el daemon esté listo. Si Docker no está en ejecución, los comandos fallarán con `Docker Desktop is unable to start`.

Si tienes Docker instalado, puedes levantar una base de datos PostgreSQL lista para desarrollo y pruebas.

1. Levantar servicios (Postgres + Adminer):

```bash
npm run docker:up
```

2. Ejecutar el setup de la base de datos (crea tablas e inserta seed):

```bash
npm run docker:setup
```

3. Ejecutar tests contra la base de datos levantada:

```bash
npm run test:docker
```

4. Cuando termines, bajar los contenedores:

```bash
npm run docker:down
```

Adminer (UI) estará disponible en http://localhost:8080 (usuario: `postgres`, contraseña: `password`, base: `miniblog`).


## 🧪 Tests

### Ejecutar todos los tests

```bash
npm test
```

### Ejecutar tests en modo watch (re-ejecuta con cada cambio)

```bash
npm run test:watch
```

### Coverage de tests

```bash
npm test -- --coverage
```

### Qué cubre los tests

- ✅ Listado de autores
- ✅ Obtener autor por ID
- ✅ Crear nuevo autor
- ✅ Validación de email único
- ✅ Eliminación de autores
- ✅ CRUD de posts
- ✅ CRUD de comentarios
- ✅ Health check
- ✅ Errores 404 y validaciones 400

## 📡 Endpoints

### Base URL
```
http://localhost:3000/api
```

### Authors (Autores)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/authors` | Obtener todos los autores |
| GET | `/authors/:id` | Obtener un autor por ID |
| POST | `/authors` | Crear un nuevo autor |
| PUT | `/authors/:id` | Actualizar un autor |
| DELETE | `/authors/:id` | Eliminar un autor |

**Ejemplo - Crear un autor:**

```bash
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "bio": "Desarrollador backend apasionado"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "bio": "Desarrollador backend apasionado",
    "created_at": "2024-05-18T10:30:00.000Z"
  },
  "message": "Author created successfully"
}
```

### Posts

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/posts` | Obtener todos los posts |
| GET | `/posts/:id` | Obtener un post por ID |
| GET | `/posts/published/all` | Obtener solo posts publicados |
| GET | `/posts/author/:authorId` | Obtener posts de un autor |
| POST | `/posts` | Crear un nuevo post |
| PUT | `/posts/:id` | Actualizar un post |
| DELETE | `/posts/:id` | Eliminar un post |

**Ejemplo - Crear un post:**

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi primer post",
    "content": "Contenido del post...",
    "author_id": 1,
    "published": true
  }'
```

### Comments (Comentarios)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/comments` | Obtener todos los comentarios |
| GET | `/comments/:id` | Obtener un comentario por ID |
| GET | `/comments/post/:postId` | Obtener comentarios de un post |
| GET | `/comments/author/:authorId` | Obtener comentarios de un autor |
| POST | `/comments` | Crear un nuevo comentario |
| DELETE | `/comments/:id` | Eliminar un comentario |

**Ejemplo - Crear un comentario:**

```bash
curl -X POST http://localhost:3000/api/comments \
  -H "Content-Type: application/json" \
  -d '{
    "content": "¡Excelente artículo!",
    "author_id": 1,
    "post_id": 1
  }'
```

## 📖 Documentación OpenAPI

La documentación OpenAPI/Swagger está disponible en:

```
GET /api/docs
```

O puedes ver el archivo YAML directamente:
- [docs/openapi.yaml](./docs/openapi.yaml)

Para visualizar interactivamente, puedes usar [Swagger UI Online](https://editor.swagger.io/) y cargar el archivo `docs/openapi.yaml`.

## 📁 Estructura del Proyecto

```
miniblog-api/
├── src/
│   ├── app.js                    # Aplicación Express configurada
│   ├── server.js                 # Entrada del servidor
│   ├── db/
│   │   └── db.js                 # Conexión a PostgreSQL
│   ├── routes/
│   │   ├── authorRoutes.js        # Rutas de autores
│   │   ├── postRoutes.js          # Rutas de posts
│   │   └── commentRoutes.js       # Rutas de comentarios
│   ├── services/
│   │   ├── authorService.js       # Lógica CRUD de autores
│   │   ├── postService.js         # Lógica CRUD de posts
│   │   └── commentService.js      # Lógica CRUD de comentarios
│   └── middlewares/
│       ├── errorHandler.js        # Manejo global de errores
│       └── validation.js          # Validaciones de entrada
├── sql/
│   ├── schema.sql                # Definición de tablas
│   ├── seed.sql                  # Datos de ejemplo
│   ├── setup.js                  # Script para crear tablas
│   ├── seed.js                   # Script para llenar datos
│   └── reset.js                  # Script para resetear BD
├── tests/
│   └── api.test.js               # Tests de endpoints
├── docs/
│   └── openapi.yaml              # Documentación OpenAPI
├── .env.example                  # Variables de entorno ejemplo
├── .gitignore                    # Archivos a ignorar en Git
├── package.json                  # Dependencias del proyecto
└── README.md                     # Este archivo
```

## 🚀 Deployment en Railway

Railway es una plataforma moderna de deployment que facilita desplegar aplicaciones Node.js.

### Pasos para desplegar:

#### 1. Crear cuenta en Railway

- Ve a [railway.app](https://railway.app/)
- Regístrate con GitHub

#### 2. Crear nuevo proyecto

```bash
# Instalar CLI de Railway
npm install -g @railway/cli

# Conectarse a Railway
railway login

# Crear nuevo proyecto
railway init
```

#### 3. Agregar PostgreSQL

```bash
# Desde el dashboard de Railway, agrega PostgreSQL a tu proyecto
# O usa el CLI:
railway add
# Selecciona PostgreSQL
```

#### 4. Configurar variables de entorno

En el dashboard de Railway, ve a **Variables** y agrega:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=[Se genera automáticamente al agregar PostgreSQL]
```

#### 5. Desplegar

```bash
# Deploy automático desde Git
railway up

# O desde el dashboard, conecta tu repositorio de GitHub
# para deployments automáticos en cada push
```

#### 6. Ejecutar migraciones de base de datos

Después del primer deploy, ejecuta en la consola de Railway:

```bash
npm run db:setup
```

O en el dashboard de Railway, en la pestaña **Deploy**, puedes agregar un hook de post-deploy:

```bash
npm run db:setup
```

#### URLs útiles después del deploy

 - **API URL**: `https://proyectom2joaquin-orozco-production.up.railway.app`
 - **Health Check**: `https://proyectom2joaquin-orozco-production.up.railway.app/health`
 - **Docs**: `https://proyectom2joaquin-orozco-production.up.railway.app/api/docs`

## 📊 Flujo de datos

```
Cliente HTTP
    ↓
Express Router
    ↓
Middleware (validación)
    ↓
Controller/Route Handler
    ↓
Service (lógica de negocio)
    ↓
Database (PostgreSQL)
    ↓
Response JSON
```

## 🔒 Seguridad

### Implementado

- ✅ Consultas SQL parametrizadas (prevención de inyección SQL)
- ✅ Validación de entrada en todos los endpoints
- ✅ Códigos de error HTTP apropiados
- ✅ No almacenar credenciales en repositorio (`.env`)
- ✅ CORS configurado
- ✅ Rate limiting recomendado (puede agregarse con `express-rate-limit`)

### Recomendaciones para Producción

- Agregar autenticación JWT
- Implementar rate limiting
- Usar HTTPS (Railway lo proporciona)
- Agregar logging detallado
- Monitoreo y alertas
- Backup automático de base de datos

## 🤖 Uso de IA en el Proyecto

Este proyecto fue desarrollado con asistencia de GitHub Copilot. Los usos de IA fueron:

1. **Generación de estructura inicial** - Creación de carpetas y archivos base
2. **Servicios CRUD** - Queries parametrizadas para PostgreSQL
3. **Rutas y validaciones** - Endpoints REST completos
4. **Tests unitarios** - Casos de prueba con Supertest
5. **Documentación OpenAPI** - Especificación Swagger
6. **README y documentación** - Guías de instalación y deployment

**Impacto**: La IA aceleró significativamente el scaffolding inicial y la generación de código boilerplate, permitiendo enfocarse en arquitectura y buenas prácticas.

## 🐛 Errores Comunes

### Error: `ECONNREFUSED`
**Causa**: PostgreSQL no está ejecutándose
```bash
# Solución: Iniciar PostgreSQL
sudo service postgresql start   # Linux
brew services start postgresql  # Mac
# o desde los servicios de Windows
```

### Error: `column "xxx" does not exist`
**Causa**: Las tablas no fueron creadas correctamente
```bash
# Solución: resetear la BD
npm run db:reset
```

### Error: `Duplicate key value violates unique constraint`
**Causa**: El email ya existe
**Solución**: Usa un email diferente

### Error: `ENOENT: no such file or directory`
**Causa**: Archivo `.env` no existe
```bash
# Solución: crear .env desde .env.example
cp .env.example .env
```

## 📝 Scripts disponibles

```bash
npm start              # Inicia el servidor (producción)
npm run dev            # Inicia con nodemon (desarrollo)
npm test               # Ejecuta tests
npm run test:watch    # Tests con re-ejecución automática
npm run db:setup      # Crea tablas e inserta seed data
npm run db:seed       # Solo inserta seed data
npm run db:reset      # Limpia y recrea todo
```

## 📚 Recursos Útiles

- [Express.js Documentation](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [node-postgres (pg) Documentation](https://node-postgres.com/)
- [Jest Testing Framework](https://jestjs.io/)
- [Supertest](https://github.com/visionmedia/supertest)
- [OpenAPI Specification](https://spec.openapis.org/oas/v3.0.0)
- [Railway Documentation](https://docs.railway.app/)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](./LICENSE) para más detalles.

## 🤝 Contribución

Las contribuciones son bienvenidas. Para cambios grandes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 💬 Soporte

Si tienes preguntas o encuentras problemas, abre un issue en el repositorio.

---

**Hecho con ❤️ por Joaquín**

Última actualización: Junio 2026
