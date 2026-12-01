# Guía ejecutiva y alcance

## Propósito

IntraNIC es una aplicación interna para NIPPON CAR S.R.L., LIESS S.A.S. y sociedades de su grupo económico. Centraliza gestión operativa, comercial y administrativa de unidades, operaciones, entregas, talleres, licitaciones, reportes y configuraciones.

La entrega incluye el código fuente, la configuración reproducible de infraestructura, la documentación de acceso y los procedimientos necesarios para la continuidad técnica. El uso queda limitado al grupo económico conforme al acuerdo.

## Alcance implementado

| Área | Capacidades principales |
| --- | --- |
| Stock y gestión | Stock convencional, usados, Belgrano y LIESS; reservas, asignaciones, pedidos, cambios de color y análisis. |
| Comercial | Preventas, proformas, minutas, test drives, rendiciones y reportes. |
| Operaciones | Saldos, cobranzas, dashboards, patentamientos, transferencias y análisis. |
| Entregas | Agenda, turnos, sucursales y registros. |
| Talleres | Talleres y presupuestos de usados, Dashboard Reparaciones y reparaciones LIESS. |
| Administración | Usuarios, permisos, configuraciones, catálogos, links, lista previa, facturas y reventas. |
| Kinto y licitaciones | Flota, matafuegos, multas, NPS Share y licitaciones. |

## Continuidad cubierta

- Repositorio con frontend y backend.
- Dockerfiles y Compose de despliegue.
- Plantillas de entorno sin valores sensibles.
- Persistencia propia en MongoDB e integración con SQL Server NIC y LIESS.
- Autenticación JWT y autorización por módulos.
- Jobs programados de sincronización e importación.
- Procedimientos de transferencia, seguridad, backup y recuperación.

## Límites de la entrega

Este paquete no expone secretos, datos productivos, certificados ni backups reales. Deben transferirse por separado, con acceso limitado e inventario firmado. Las licencias de terceros deben revisarse para identificar componentes no cedibles y garantizar los derechos de uso que correspondan.
