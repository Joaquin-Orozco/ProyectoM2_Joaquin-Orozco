# Guía de Deployment en Railway

Railway es una plataforma moderna y simple para desplegar aplicaciones Node.js con PostgreSQL.

## 🚀 Inicio Rápido

### 1. Cuenta en Railway

- Ve a [railway.app](https://railway.app)
- Haz clic en "Start a New Project"
- Conecta tu cuenta de GitHub

### 2. Crear Proyecto

Opción A - Desde GitHub (Recomendado)
```bash
# 1. Pushea tu código a GitHub
git push origin main

# 2. En railway.app, haz clic en "New Project"
# 3. Selecciona "GitHub Repo"
# 4. Elige tu repositorio miniblog-api
```

Opción B - Desde CLI
```bash
# Instalar CLI
npm install -g @railway/cli

# Login
railway login

# Crear proyecto
railway init
```

### 3. Agregar PostgreSQL

En el dashboard de Railway:

1. Haz clic en "+ Add"
2. Selecciona "Database"
3. Elige "PostgreSQL"
4. Espera a que se provision (2-3 minutos)

Las variables de entorno se crearán automáticamente.

### 4. Configurar Variables de Entorno

En el dashboard, ve a tu servicio de Node.js:

```
Variables
├── NODE_ENV: production
├── PORT: 3000
└── DATABASE_URL: (Auto-generado por PostgreSQL)
```

**Nota**: Railway automáticamente detecta `package.json` y ejecuta `npm start`

### 5. Deploy

#### Automático (Recomendado)
```bash
git push origin main
# Railway se redeploya automáticamente
```

#### Manual desde CLI
```bash
railway up
```

## 📋 Post-Deploy

### 1. Ejecutar Migraciones

Después del primer deploy, ejecuta el setup de base de datos:

**Opción A - Desde CLI**
```bash
# Conectarse al proyecto
railway link

# Ejecutar setup
railway run npm run db:setup
```

**Opción B - Desde Dashboard**
```bash
# En la pestaña de servicio Node.js
# Abre "Deployments" -> últimas instancia
# Usa la consola para ejecutar:
npm run db:setup
```

### 2. Verificar Deploy

```bash
# Obtener URL de tu app
railway status

# Probar salud
curl https://your-app.up.railway.app/health

# Ver documentación
curl https://your-app.up.railway.app/api/docs
```

## 🔧 Troubleshooting

### El app está con estado "Crashed"

```bash
# Ver logs
railway logs

# Mensaje típico: DATABASE_URL no configurada
# Solución: Agregar PostgreSQL desde el dashboard
```

### Puerto ya en uso

Railway asigna el puerto automáticamente. No fijes Puerto manualmente.

```javascript
// ✅ Correcto
const PORT = process.env.PORT || 3000;

// ❌ Incorrecto
const PORT = 3000;
```

### Conexión a BD rechazada

1. Verifica que PostgreSQL esté corriendo
2. Chequea la variable `DATABASE_URL`
3. Ejecuta setup: `railway run npm run db:setup`

## 📊 Monitoreo

### Ver Logs en Vivo
```bash
railway logs -f
```

### Métricas del Servidor
En el dashboard → pestaña "Metrics"

### Redeploy Manual
```bash
railway redeploy
```


Después de desplegar en Railway:

```
Public URL:   https://your-app.up.railway.app
API Base:     https://your-app.up.railway.app/api
Health:       https://your-app.up.railway.app/health
Authors:      https://your-app.up.railway.app/api/authors
Posts:        https://your-app.up.railway.app/api/posts
Comments:     https://your-app.up.railway.app/api/comments
## Public URLs after deploy

```
Public URL:   https://proyectom2joaquin-orozco-production.up.railway.app
API Base:     https://proyectom2joaquin-orozco-production.up.railway.app/api
Health:       https://proyectom2joaquin-orozco-production.up.railway.app/health
Authors:      https://proyectom2joaquin-orozco-production.up.railway.app/api/authors
Posts:        https://proyectom2joaquin-orozco-production.up.railway.app/api/posts
Comments:     https://proyectom2joaquin-orozco-production.up.railway.app/api/comments
Docs:         https://proyectom2joaquin-orozco-production.up.railway.app/api/docs
```
Docs:         https://your-app.up.railway.app/api/docs
```

## 💾 Backups de Base de Datos

Railway crea backups automáticos. Para exportar:

### Exportar SQL
```bash
# Conectar a la BD en producción
railway connect -s postgres

# Hacer dump
pg_dump -U postgres -d miniblog > backup.sql

# Salir
\q
```

### Restaurar desde Backup
```bash
# Conectar
railway connect -s postgres

# Restaurar
psql -U postgres -d miniblog < backup.sql
```

## 🔐 Variables de Entorno en Producción

### Recomendadas para agregar

```env
# Seguridad
CORS_ORIGIN=https://your-frontend.com
JWT_SECRET=your-secret-key-here

# Logging
LOG_LEVEL=info

# Rate limiting
RATE_LIMIT=100

# Email (si implementas)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

## 📈 Escalado

### Aumentar Recursos

En el dashboard → pestaña "Settings" → "Plan"

Railway ofrece:
- Starter (Free): Perfecto para desarrollo
- Pro: Recomendado para producción

## 🚨 Monitoreo de Errores

### Agregar Sentry (Opcional)

```bash
npm install @sentry/node

# En app.js
const Sentry = require('@sentry/node');
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
app.use(Sentry.Handlers.requestHandler());
```

Luego agregar `SENTRY_DSN` en variables de Railway.

## 🔄 CI/CD Pipeline

Railway integra CI/CD automáticamente:

```
Push a GitHub
      ↓
Railway detecta cambios
      ↓
npm install (automático)
      ↓
npm start (automático)
      ↓
Deploy
```

Para agregar tests:

```bash
# En package.json
"scripts": {
  "test": "jest",
  "predeploy": "npm test"
}
```

## 📞 Soporte y Recursos

- [Railway Docs](https://docs.railway.app/)
- [Railway CLI](https://docs.railway.app/cli/commands)
- [Discord Community](https://discord.gg/railway)
- [Email Support](support@railway.app)

## Checklist Pre-Deploy

- [ ] `.env` no está en Git (solo `.env.example`)
- [ ] `package.json` tiene `npm start` correcto
- [ ] PostgreSQL está agregado en Railway
- [ ] `NODE_ENV=production` configurado
- [ ] Migraciones listas para ejecutar
- [ ] Tests pasan localmente
- [ ] Git tiene código limpio (sin archivos de más)
- [ ] README actualizado

## Comandos Útiles

```bash
# Login en Railway
railway login

# Ver status del proyecto
railway status

# Ver logs
railway logs

# Ejecutar comando en producción
railway run npm run db:setup

# Shell interactivo
railway shell

# Desconectar del proyecto
railway unlink

# Listar proyectos
railway list

# Cambiar proyecto activo
railway switch
```

---

**¡Deployment exitoso en Railway! 🎉**
