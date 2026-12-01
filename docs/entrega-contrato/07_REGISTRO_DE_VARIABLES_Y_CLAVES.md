# Registro de variables de entorno y claves

## Uso seguro

Completar este registro únicamente en una copia cifrada o dentro del gestor de secretos aprobado. No guardar secretos en Git, en tickets, por correo sin cifrar ni en una copia compartida de esta carpeta.

Para cada valor consignar el nombre del secreto, el lugar seguro donde está guardado y quién puede administrarlo. Evitar escribir el valor literal si se usará como documento de seguimiento.

| Entorno | Responsable técnico | Ubicación segura de secretos | Última actualización |
| --- | --- | --- | --- |
| Desarrollo | | | |
| Prueba | | | |
| Producción | | | |

## Frontend

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| VITE_API_URL | | | |

## Backend y seguridad

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| PORT | | | |
| NODE_ENV | | | |
| FRONTEND_URL_NIC | | | |
| JWT_SECRET | | | |
| DATABASE_MONGO | | | |

## SQL Server NIC

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| PORT_NIC | | | |
| DBHOST_NIC | | | |
| DBPORT_NIC | | | |
| DATABASE_NIC | | | |
| DBUSER_NIC | | | |
| DBPASS_NIC | | | |

## SQL Server LIESS

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| PORT_LIESS | | | |
| DBHOST_LIESS | | | |
| DBPORT_LIESS | | | |
| DATABASE_LIESS | | | |
| DBUSER_LIESS | | | |
| DBPASS_LIESS | | | |

## Correo SMTP

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| MAIL_APP_NAME | | | |
| SMTP_HOST | | | |
| SMTP_PORT | | | |
| SMTP_SECURE | | | |
| SMTP_USER | | | |
| SMTP_PASS | | | |
| SMTP_FROM_NAME | | | |
| SMTP_FROM_EMAIL | | | |

## SFTP e importaciones

| Variable | Valor o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| SFTP_HOST | | | |
| SFTP_PORT | | | |
| SFTP_USER | | | |
| SFTP_PASSWORD | | | |
| SFTP_REMOTE_PATH | | | |
| SFTP_CONNECT_TIMEOUT_MS | | | |
| SFTP_READY_TIMEOUT_MS | | | |
| PATENTAMIENTOS_IMPORT_TMP_DIR | | | |
| PATENTAMIENTOS_IMPORT_BATCH_SIZE | | | |

## Cuentas y accesos complementarios

| Recurso | Cuenta, URL o referencia segura | Responsable | Verificado |
| --- | --- | --- | --- |
| Repositorio privado | | | |
| Registro de imágenes | | | |
| Hosting o servidor | | | |
| DNS y dominio | | | |
| Certificados TLS | | | |
| Backup de MongoDB | | | |
| Monitor de jobs y logs | | | |
| InfoAuto o Swagger autenticado | | | |

## Entrega y rotación

| Evento | Fecha | Ejecutado por | Observaciones |
| --- | --- | --- | --- |
| Entrega inicial de secretos | | | |
| Rotación de JWT_SECRET | | | |
| Rotación SQL NIC | | | |
| Rotación SQL LIESS | | | |
| Rotación SMTP | | | |
| Rotación SFTP | | | |
