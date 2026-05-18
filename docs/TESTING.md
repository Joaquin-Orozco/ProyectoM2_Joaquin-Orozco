# Testing Guide - MiniBlog API

Guía completa para probar manualmente la API MiniBlog usando diferentes herramientas.

## 🛠️ Herramientas Recomendadas

1. **curl** - CLI (incluido en la mayoría de sistemas)
2. **Postman** - Desktop app (interfaz gráfica)
3. **Thunder Client** - VS Code extension
4. **Insomnia** - API Client alternativo

## ✅ Checklist Antes de Probar

- [ ] PostgreSQL está corriendo
- [ ] `npm install` ejecutado
- [ ] `.env` configurado correctamente
- [ ] `npm run db:setup` ejecutado
- [ ] `npm run dev` está corriendo en otra terminal
- [ ] Server responde en `http://localhost:3000`

## 📡 Base URL
```
http://localhost:3000/api
```

## 🧪 Tests Manuales

### 1. Health Check

Verifica que el servidor esté vivo:

```bash
curl http://localhost:3000/health
```

**Respuesta esperada:**
```json
{
  "status": "OK",
  "timestamp": "2024-05-18T10:30:00.000Z",
  "environment": "development"
}
```

### 2. Ver Documentación

```bash
curl http://localhost:3000/api/docs
```

Muestra todos los endpoints disponibles.

---

## 👥 Authors (Autores)

### Listar Todos los Autores

```bash
curl -X GET http://localhost:3000/api/authors
```

**Respuesta (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Ana García",
      "email": "ana@example.com",
      "bio": "Desarrolladora full-stack apasionada por Node.js",
      "created_at": "2024-05-18T10:00:00.000Z"
    }
  ],
  "count": 5
}
```

### Obtener Autor Específico

```bash
curl http://localhost:3000/api/authors/1
```

### Crear Nuevo Autor

```bash
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Miguel Torres",
    "email": "miguel@example.com",
    "bio": "Ingeniero backend especializado en Go"
  }'
```

**Respuesta (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": 6,
    "name": "Miguel Torres",
    "email": "miguel@example.com",
    "bio": "Ingeniero backend especializado en Go",
    "created_at": "2024-05-18T11:45:00.000Z"
  },
  "message": "Author created successfully"
}
```

### Test: Email Duplicado (Debe fallar - 409)

```bash
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ana García 2",
    "email": "ana@example.com",
    "bio": "Intento duplicado"
  }'
```

**Respuesta (409 Conflict):**
```json
{
  "error": "Conflict",
  "message": "Email already exists"
}
```

### Test: Validación Fallida (Debe fallar - 400)

```bash
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com"
  }'
```

**Respuesta (400 Bad Request):**
```json
{
  "error": "Validation error",
  "message": "Name is required and must be a non-empty string"
}
```

### Actualizar Autor

```bash
curl -X PUT http://localhost:3000/api/authors/1 \
  -H "Content-Type: application/json" \
  -d '{
    "bio": "Full-stack developer, expert in Node.js and React"
  }'
```

### Eliminar Autor

```bash
curl -X DELETE http://localhost:3000/api/authors/1
```

**Respuesta (204 No Content)** - Sin body

---

## 📝 Posts

### Listar Todos los Posts

```bash
curl http://localhost:3000/api/posts
```

### Obtener Post Específico

```bash
curl http://localhost:3000/api/posts/1
```

### Posts Publicados Solamente

```bash
curl http://localhost:3000/api/posts/published/all
```

### Posts de un Autor Específico

```bash
curl http://localhost:3000/api/posts/author/1
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Introducción a Node.js",
      "content": "Node.js es un runtime de JavaScript...",
      "author_id": 1,
      "author_name": "Ana García",
      "author_email": "ana@example.com",
      "published": true,
      "created_at": "2024-05-18T09:00:00.000Z"
    }
  ],
  "count": 3,
  "author": {
    "id": 1,
    "name": "Ana García"
  }
}
```

### Crear Nuevo Post

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Mi Experiencia con Express.js",
    "content": "Express es un framework minimalista pero poderoso para Node.js...",
    "author_id": 1,
    "published": true
  }'
```

**Respuesta (201):**
```json
{
  "success": true,
  "data": {
    "id": 8,
    "title": "Mi Experiencia con Express.js",
    "content": "Express es un framework minimalista pero poderoso para Node.js...",
    "author_id": 1,
    "published": true,
    "created_at": "2024-05-18T11:50:00.000Z"
  },
  "message": "Post created successfully"
}
```

### Test: Author No Existe (Debe fallar - 404)

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "content": "Test content",
    "author_id": 99999,
    "published": false
  }'
```

**Respuesta (404):**
```json
{
  "error": "Not found",
  "message": "Author not found"
}
```

### Actualizar Post

```bash
curl -X PUT http://localhost:3000/api/posts/1 \
  -H "Content-Type: application/json" \
  -d '{
    "published": false
  }'
```

### Eliminar Post

```bash
curl -X DELETE http://localhost:3000/api/posts/1
```

---

## 💬 Comments

### Listar Todos los Comentarios

```bash
curl http://localhost:3000/api/comments
```

### Comentarios de un Post

```bash
curl http://localhost:3000/api/comments/post/1
```

### Comentarios de un Autor

```bash
curl http://localhost:3000/api/comments/author/1
```

### Crear Comentario

```bash
curl -X POST http://localhost:3000/api/comments \
  -H "Content-Type: application/json" \
  -d '{
    "content": "¡Excelente artículo sobre Node.js!",
    "author_id": 2,
    "post_id": 1
  }'
```

### Obtener Comentario Específico

```bash
curl http://localhost:3000/api/comments/1
```

### Eliminar Comentario

```bash
curl -X DELETE http://localhost:3000/api/comments/1
```

---

## 🧪 Usar Postman (Alternativa Gráfica)

### Importar Colección Automáticamente

1. Abre Postman
2. File → Import
3. Pega esta URL (si está disponible):
```
https://www.getpostman.com/collections/YOUR-COLLECTION-ID
```

O crea manualmente:

### Crear Request Manualmente

1. **New** → **Request**
2. Dale nombre: "GET All Authors"
3. Selecciona método: **GET**
4. URL: `http://localhost:3000/api/authors`
5. Click **Send**

Repite para cada endpoint.

### Guardar Como Colección

1. Crea una carpeta llamada "MiniBlog API"
2. Agrega todas las requests dentro
3. **Save** y comparte con el equipo

---

## 🔍 Debugging con curl -v

Para ver headers y detalles:

```bash
curl -v http://localhost:3000/api/authors
```

Muestra:
- Request headers
- Response headers
- Status code
- Body

---

## 📊 Test de Carga (Load Testing)

### Con Apache Bench

```bash
# Hacer 100 requests con 10 concurrentes
ab -n 100 -c 10 http://localhost:3000/api/authors

# Ver:
# - Requests per second
# - Time per request
# - Success rate
```

### Con wrk

```bash
# Instalar: brew install wrk (Mac)
wrk -t4 -c100 -d30s http://localhost:3000/api/authors
```

---

## ✔️ Escenarios de Test Completos

### Escenario 1: Crear Blog Completo

```bash
# 1. Crear autor
AUTHOR_ID=$(curl -s -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Lucia",
    "email": "lucia@example.com"
  }' | jq -r '.data.id')

# 2. Crear post
POST_ID=$(curl -s -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d "{
    \"title\": \"Mi primer post\",
    \"content\": \"Contenido aquí\",
    \"author_id\": $AUTHOR_ID,
    \"published\": true
  }" | jq -r '.data.id')

# 3. Crear comentario
curl -s -X POST http://localhost:3000/api/comments \
  -H "Content-Type: application/json" \
  -d "{
    \"content\": \"¡Muy bueno!\",
    \"author_id\": $AUTHOR_ID,
    \"post_id\": $POST_ID
  }"

# 4. Verificar
curl http://localhost:3000/api/comments/post/$POST_ID
```

### Escenario 2: Manejo de Errores

```bash
# Error de validación
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{"name": "", "email": "test@test.com"}'

# Error de conflicto
curl -X POST http://localhost:3000/api/authors \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "email": "ana@example.com"}'

# Error 404
curl http://localhost:3000/api/authors/99999
```

---

## 📋 Matriz de Testing

| Endpoint | Método | Status OK | Error | Notas |
|----------|--------|-----------|-------|-------|
| /authors | GET | 200 | - | Sin parámetros |
| /authors | POST | 201 | 400/409 | Crear, validar email único |
| /authors/:id | GET | 200 | 404 | ID debe existir |
| /authors/:id | PUT | 200 | 404/409 | Validar email único |
| /authors/:id | DELETE | 204 | 404 | Sin body |
| /posts | GET | 200 | - | Todos los posts |
| /posts | POST | 201 | 400/404 | Valida author_id |
| /posts/:id | GET | 200 | 404 | ID debe existir |
| /posts/:id | PUT | 200 | 404 | Parcial update |
| /posts/:id | DELETE | 204 | 404 | Sin body |
| /comments | GET | 200 | - | Todos los comentarios |
| /comments | POST | 201 | 400/404 | Valida author_id y post_id |

---

## 🚀 Próximos Pasos Después de Probar

1. ✅ Todos los endpoints responden correctamente
2. ✅ Validaciones funcionan
3. ✅ Errores tienen mensajes claros
4. ✅ Códigos HTTP son semánticamente correctos
5. → Ejecutar `npm test` para tests automatizados
6. → Preparar para deploy en Railway

---

**¡Happy Testing! 🎉**
