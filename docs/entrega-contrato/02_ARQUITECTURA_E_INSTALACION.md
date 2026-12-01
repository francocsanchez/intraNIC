# Arquitectura e instalación

## Componentes

| Capa | Tecnología y responsabilidad |
| --- | --- |
| Frontend | React 19, TypeScript, Vite y Tailwind CSS. Consume la API mediante `VITE_API_URL`. |
| Backend | Express 5 y TypeScript. Expone servicios REST bajo `/api`. |
| Datos propios | MongoDB con Mongoose: usuarios, configuraciones, entidades propias, snapshots y auditorías. |
| Datos operativos | SQL Server NIC y LIESS con Sequelize/Tedious. |
| Comunicaciones | SMTP para avisos y SFTP para el flujo de patentamientos. |
| Ejecución | Backend Node 20 Alpine y frontend Nginx en contenedores Docker. |

## Flujo general

```text
Navegador → Frontend React/Nginx → API Express → MongoDB
                                         ├── SQL Server NIC
                                         ├── SQL Server LIESS
                                         ├── SMTP
                                         └── SFTP / importaciones
```

La API autentica con JWT y resuelve el acceso por módulos. El frontend protege navegación; el backend es el control obligatorio para endpoints sensibles.

## Estructura

```text
front/                  SPA, rutas, vistas, componentes y clientes API
server/                 API, controladores, modelos, servicios, jobs y scripts
docs/                   documentación técnica y de integraciones
docker-compose.yml      despliegue de las imágenes publicadas
```

## Variables de entorno

Las plantillas `server/.env.example` y `front/.env.example` son la referencia. Agrupan `PORT`, `NODE_ENV`, `VITE_API_URL`, `FRONTEND_URL_NIC`, `JWT_SECRET`, `DATABASE_MONGO`, credenciales SQL de NIC y LIESS, configuración SMTP y parámetros SFTP.

Nunca almacenar valores reales en Git, tickets, capturas o documentación. Usar el gestor de secretos definido por las contratantes y credenciales distintas por entorno.

## Desarrollo local

1. Crear `front/.env` y `server/.env` desde las plantillas, con un entorno no productivo.
2. Ejecutar `npm install` en cada carpeta.
3. Iniciar backend: `npm run dev` en `server` (puerto 4002 por defecto).
4. Iniciar frontend: `npm run dev` en `front`.
5. Verificar `GET /api/health`, inicio de sesión y un módulo de prueba autorizado.

## Despliegue

`docker-compose.yml` define `intranic-backend` (host 4003 hacia 4002) e `intranic-frontend` (host 8080 hacia Nginx), ambos con healthcheck y reinicio `unless-stopped`.

1. Preparar secretos fuera del repositorio.
2. Verificar conectividad hacia MongoDB, SQL, SMTP y SFTP.
3. Publicar imágenes con tag inmutable; evitar depender de `latest` en una liberación controlada.
4. Ejecutar el despliegue y validar healthchecks, login, consultas autorizadas y jobs.
5. Registrar versión, fecha, responsable y resultado de la prueba de humo.
