# Manual funcional y permisos

## Acceso

La aplicación usa JWT. Un módulo está habilitado cuando el valor de `modules` es `1`; `0`, vacío o ausente lo deshabilita. Los roles complementan acciones puntuales. `superAdmin` tiene acceso total. La definición vigente y detallada está en `REGLAS_ACCESO.md`.

Los errores transitorios de red no deben cerrar sesión. Solo una respuesta 401 o 403 invalida la sesión.

## Mapa de módulos

| Sección | Módulos |
| --- | --- |
| Stock | Convencional, Valorización, Usados, Belgrano |
| LIESS | LIESS, Saldo de operación LIESS, Reparaciones |
| Comercial | Preventas, Proformas, TestDrive Comercial, Minutas |
| Plan de ahorro | TestDrive y Promedios |
| Gestión convencional | Asignaciones, pedidos, análisis, pendientes, cambio de color y repuestos |
| Gestión usados | No reparado, documentación, ingresos, talleres y Dashboard Reparaciones |
| Análisis | Operaciones, dashboards, saldos, cobranzas, promedio, patentamientos y transferencias |
| Entregas | Agenda y pendientes de turnar |
| Sistema | Usuarios, configuración, links, TestDrive y actualización de registros |
| Kinto y licitaciones | Flota, matafuegos, multas, NPS Share, administración y resumen |

## Flujos relevantes

### Test drive

El formulario público `/test-drive` no requiere autenticación. Solicita datos de contacto y vendedor SIAC activo; el DNI es único y ante duplicado informa que ya existe una reserva sin crear otra. `TD - Nueva Hilux` muestra esos registros a quienes tengan su permiso independiente.

### Entregas

Agenda y pendientes de turnar organizan turnos, reservas, sucursales y registros. La hora se selecciona con control nativo. Las acciones particulares se limitan por módulo y, donde existe regla, por rol de coordinación, entrega o accesorios.

### Talleres, reparaciones y saldos

Talleres y presupuestos opera entidades de usados en MongoDB, con historial, filtros y exportación. Reparaciones LIESS mantiene su persistencia independiente. Los tableros de saldo se alimentan por snapshots Mongo; sus vistas no consultan SQL directamente.

### Administración de usuarios

1. Acceder con `usuarios` habilitado.
2. Crear o editar al usuario, sus roles y sus módulos necesarios.
3. Aplicar mínimo privilegio y asociar vendedor SIAC cuando corresponda.
4. Validar navegación y endpoint con una cuenta de prueba autorizada.

La compañía no se utiliza como control general de autorización; el mecanismo principal es el módulo habilitado.
