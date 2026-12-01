# Operación seguridad y continuidad

## Seguridad

- Mantener el repositorio privado y los accesos nominales, revocables y mínimos.
- Gestionar secretos fuera de Git y rotarlos al cambiar responsables o ante sospecha de exposición.
- Restringir la red del backend a MongoDB, SQL Server, SMTP y SFTP necesarios.
- Revisar periódicamente administradores y módulos activos.
- Comunicar de inmediato incidentes, accesos no autorizados, vulnerabilidades o pérdidas de información.
- No llevar datos productivos a pruebas sin autorización y medidas de minimización.

## Respuesta a incidentes

1. Preservar fecha, sistema afectado, usuario, alcance y registros disponibles.
2. Contener: revocar el secreto o token, bloquear accesos y aislar el componente si hiciera falta.
3. Informar a los responsables designados por las contratantes.
4. Rotar secretos, corregir la causa y validar recuperación.
5. Registrar impacto, decisiones, responsable y resultado.

## Backups

| Activo | Respaldo recomendado | Verificación |
| --- | --- | --- |
| MongoDB | Copia cifrada según RPO acordado | Restauración aislada periódica |
| Código | Repositorio privado y copia administrativa | Clonado desde cuenta receptora |
| Secretos | Gestor de secretos con historial | Recuperación controlada |
| Imágenes | Registry con tags identificados | Despliegue de versión previa |
| Archivos | Respaldo de origen y configuración SFTP | Lectura y trazabilidad |

El repositorio no reemplaza el backup de bases de datos ni de secretos.

## Jobs observados

| Proceso | Propósito | Programación |
| --- | --- | --- |
| Saldo operación NIC | Actualiza snapshots para tablero y análisis | Cada 2 min, 07:00 a 20:00, Buenos Aires |
| Saldo operación LIESS | Actualiza snapshots independientes | Cada 2 min, 07:00 a 20:00, Buenos Aires |
| Agenda de entrega | Envío/seguimiento de agenda | Diario, 20:00, Buenos Aires |
| Facturas, patentamientos, transferencias, dealers y VIN | Importaciones y sincronizaciones | Arrancan con el backend; revisar monitor |

Tras un despliegue, verificar healthchecks, logs y monitor de jobs. Los jobs de saldos evitan solapamientos.

## Recuperación

1. Identificar si la falla corresponde a frontend, API, MongoDB, SQL, red, secreto o proveedor.
2. Consultar healthcheck, logs y última ejecución, sin divulgar datos sensibles.
3. Si una versión causó la falla, volver a la imagen versionada anterior.
4. Restaurar MongoDB primero en un entorno aislado y validar consistencia.
5. Dejar registro del incidente y su resolución.
