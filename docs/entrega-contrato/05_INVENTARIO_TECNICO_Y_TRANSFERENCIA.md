# Inventario técnico y transferencia

## Activos de software

| Activo | Referencia | Entrega |
| --- | --- | --- |
| Código frontend | `front/` | Acceso permanente al repositorio privado y copia clonable |
| Código backend | `server/` | Acceso permanente al repositorio privado y copia clonable |
| Infraestructura | `docker-compose.yml`, Dockerfiles | Junto al código |
| Acceso | `REGLAS_ACCESO.md`, constantes de módulos | Junto al código |
| Scripts | `server/scripts/` | Junto al código; revisar parámetros antes de ejecutar |
| Integraciones | `docs/INFOAUTO_API.md` | Junto al código |
| Cambios | `CHANGELOG.md` | Junto al código |

## Entrega segura de servicios

| Recurso | Datos que se transfieren | Responsable receptor |
| --- | --- | --- |
| Repositorio | Administración, URL, grupo, ramas protegidas y accesos | |
| Registro de imágenes | Organización, permisos y tags vigentes | |
| Hosting | Host, acceso, DNS, proxy, certificados y firewall | |
| MongoDB | URI por entorno, cuenta administrativa y backup | |
| SQL NIC / LIESS | Host, base, usuario técnico y permiso mínimo | |
| SMTP y SFTP | Cuenta, TLS/ruta, responsable funcional | |
| Monitoreo | Acceso, retención y alertas | |

No completar esta tabla con claves en una copia no cifrada. Registrar el canal y la persona que recibió cada secreto en el acta. El formato editable para completar las variables se encuentra en 07_REGISTRO_DE_VARIABLES_Y_CLAVES.md.

## Datos y terceros

MongoDB persiste usuarios, configuraciones, links, talleres, presupuestos, licitaciones, test drives, agenda, snapshots, reparaciones, proformas, minutas, rendiciones y catálogos. SQL Server se consulta para información operativa NIC y LIESS.

Las dependencias Node están declaradas en los `package.json` y lockfiles. Antes de una cesión definitiva, revisar licencias y condiciones de cada dependencia o servicio de terceros; si no fueran cedibles, garantizar derecho de uso o reemplazo.

## Criterios de aceptación

- El receptor clona el repositorio desde una cuenta de las contratantes.
- Puede recuperar una imagen identificada o construirla desde fuente.
- Las variables están inventariadas y los secretos se entregaron por canal seguro.
- Un entorno de prueba responde healthcheck, login y módulo autorizado.
- Se conoce el último backup y se validó su restauración.
