# Changelog

## 2026-12-11

- **Dashboard Salón:** los totales de venta y sus desgloses cuentan únicamente operaciones con Nro. Fab. que comienza con `NIC`.

## 2026-12-02

- **Saldo de operación:** se incorporaron la fecha de última sincronización y la acción para forzar el job desde la grilla; al completar, se actualizan los datos, filtros, resúmenes y análisis.
- **Saldo de operación:** se corrigió el saldo comercial para incluir Gestoría y descontar Bonificación adicional, tal como lo calcula el comprobante de SIAC. La fórmula se unificó en grilla, exportación, resúmenes y análisis.
- **Análisis / Operaciones Preventa:** Bono tasa incorpora la opción acumulable `Bono Premium`, persistida en Mongo y contabilizada en el resumen del período.
- **Análisis / Operaciones Preventa:** la lectura del análisis tolera temporalmente respuestas previas sin el nuevo campo Bono Premium, interpretándolo como desmarcado.
- **Análisis / Patentamientos:** la columna Marca de las comparativas ahora se ajusta al nombre más largo y cede el espacio restante a importes y porcentajes, que se muestran con mayor tamaño cuando la cantidad de columnas lo permite.
- **Análisis / Patentamientos:** se redujo el tamaño y el espaciado de los títulos y descripciones de las tablas comparativas.
- **Análisis / Patentamientos:** se aumentó la tipografía de los valores de las tablas comparativas, manteniendo los encabezados compactos.

## 2026-12-01

- **Análisis / Patentamientos:** se reemplazó el menú lateral del dashboard por una barra superior compacta y las tablas comparativas ahora ajustan columnas, tipografía y celdas al ancho disponible, sin desplazamiento horizontal.
- **Análisis / Operaciones Preventa:** se agregó por operación la acción `Bono tasa`, con checks acumulables para Patentamiento, Usado y Financiación, más observaciones persistidas localmente en Mongo. Se retiró la columna EQ de la tabla.
- **Análisis / Operaciones Preventa:** la acción de bono se compactó con ícono de cupón y color ámbar suave para distinguirla de las demás acciones de la grilla.
- **Análisis / Operaciones Preventa:** la cabecera de la tabla ahora muestra los conteos de bonos de Patentamiento, Usado y Financiación del período.
- **Comercial / Preventas:** la vista principal ahora consulta SIAC en vivo y muestra únicamente operaciones nuevas activas sin fechas de asignación, facturación ni entrega, con número de operación, fecha de carga, cliente, vendedor, modelo, versión, ambos colores y total de anticipos cobrados. Solo la celda de Anticipos se resalta en rojo suave cuando vale cero. Incluye búsqueda por cliente u operación y orden por Vendedor, Fecha de carga descendente, Modelo y Versión. Cada fila permite informar a Stock que es `PREVENTA` o revertir la marca; Mongo conserva el usuario y la fecha, disponibles mediante tooltip. Los registros manuales históricos se preservan durante la transición.
- **Comercial / Preventas:** se corrigió el orden de hooks durante la carga para evitar el error de renderizado de React.
- **Comercial / Preventas:** se agregaron los tabs Todas, Marcadas y Sin marcar; las preventas marcadas ahora muestran un ícono de información junto a Revertir con tooltip de usuario y fecha de marca.
- **Comercial / Preventas:** los tabs de estado ahora se ubican a la izquierda del buscador en una única fila de escritorio para mantener compacta la cabecera.
- **Comercial / Preventas:** el resumen superior ahora informa las cantidades de operaciones con anticipo y sin anticipo.
- **Comercial / Preventas:** el total de anticipos ahora conserva las anulaciones SIAC y refleja el importe neto del comprobante de operación.
- **Saldo de operación:** el snapshot NIC y LIESS ahora calculan anticipos netos, incluyendo reversas de recibos, para mantener el saldo alineado al comprobante SIAC.

## 2026-11-27

- Se incorporó el paquete `docs/entrega-contrato/` para la entrega documental de IntraNIC: alcance, arquitectura, instalación, operación, seguridad, inventario de transferencia y acta de recepción. El paquete excluye secretos y datos productivos.
- Se añadió el registro editable de variables de entorno, cuentas y claves de entrega con campos vacíos y referencia al uso de un canal seguro.

## 2026-11-24


- **Saldo de operación LIESS:** se agregó una acción por fila para dejar o editar una observación en un diálogo; el comentario se conserva en el snapshot aunque se sincronice la operación.
- **Configuración / Dashboard Salón:** se incorporó la selección persistente de vendedores visibles por sucursal, usando exclusivamente el listado activo de vendedores SIAC; el tablero ahora oculta los vendedores sin operaciones y calcula las asignaciones diarias solo con esa selección.
- **Talleres y presupuestos:** se corrigió la consulta SQL inválida que impedía mostrar modelos de unidades externas y se reemplazó el buscador más selector por un único autocompletado de Modelo.
- **Entregas pendientes:** el campo Hora del modal para turnar una unidad ahora usa un desplegable común, sin búsqueda.
- **Agenda de entrega:** el campo Hora de los modales de agenda también usa un desplegable común, sin búsqueda.
- **Reservas de entrega:** el campo Hora de Nueva reserva ahora usa el mismo desplegable común, sin búsqueda.
- **Stock usados reservado:** la columna `Días` pasó a llamarse `D. Estadía` y se agregó `D. Reserva`, calculada desde la fecha de creación de la reserva.
- **Stock usados reservado:** la respuesta de reservas tolera temporalmente registros sin fecha de reserva para evitar que una actualización escalonada deje vacía la vista.

## 2026-11-20

- **Solicitudes de cambio de color:** se reemplazaron los filtros de estado por tabs compactos con badge y conteo global de Pendientes, Pedidas, Completadas y Rechazadas.
- **Lista previa de pedido de unidades:** `Año pat.` ahora puede corregirse desde la tabla y la prioridad usa un selector directo, sin autocompletado.
- **Lista previa de pedido de unidades:** se incorporó `Año pat.` al alta de internos, con selector 2026/2027, 2026 como valor predeterminado y visualización persistente en la lista y su selector de Pedido de Unidades.
- **Licitaciones · Resumen:** las licitaciones con todas sus unidades entregadas se archivan automáticamente en la pestaña `Finalizadas`; `En gestión` concentra las restantes.
- **Licitaciones · Administración:** la acción para quitar una fila del pliego ahora es una columna `Eliminar` visible junto a las columnas operativas, para reducir unidades sin desplazamiento horizontal.
- **Licitaciones · Administración:** quitar una fila del pliego se realiza directamente, sin alerta de confirmación; la eliminación de la licitación completa continúa confirmándose.
- **Licitaciones · Administración:** al quitar una fila, el servidor ahora admite como respaldo su posición actual en el pliego para eliminar correctamente unidades históricas cuyos IDs internos no coincidan.
- **Licitaciones · Administración:** los checks de encabezado de avance ahora reconocen temporalmente la API anterior y actualizan las filas de forma compatible durante despliegues escalonados, evitando el error `La unidad no es válida`.
- **Licitaciones · Administración:** se incorporó la eliminación confirmada de una licitación junto con todas sus unidades, la confirmación al quitar una unidad y los checks en los encabezados de avance para marcar o desmarcar cada columna completa en una sola operación.

## 2026-11-19

- **Permisos de usuarios:** el permiso compartido de Talleres y presupuestos ahora identifica explícitamente que también habilita Dashboard Reparaciones.
- **Dashboard Reparaciones:** la tabla de gasto mensual ahora inicia con una fila Total que consolida el importe mensual de todos los talleres y centra todas sus columnas.
- **Dashboard Reparaciones:** se compactaron las tablas de unidades y gasto mensual para evitar desplazamiento horizontal, y el gráfico de operatoria se redujo a un tercio del bloque superior.
- **Dashboard Reparaciones:** se agregó una tabla de gasto mensual por taller, con Taller como primera columna, meses como columnas e importes con IVA de presupuestos aprobados.
- **Dashboard Reparaciones:** la tabla y los gráficos ahora incorporan unidades externas, identificadas por dominio, además de los internos; los datos demo vuelven a alimentar toda la operatoria y se informa un error si la carga falla.
- **Talleres y presupuestos:** se quitaron las tarjetas de estado; los estados quedaron exclusivamente como tabs compactos con conteos globales en la barra de filtros.
- **Dashboard Reparaciones:** se corrigió el crecimiento vertical continuo al respetar las alturas explícitas de sus gráficos ECharts, sin combinarse con `h-full`.
- **Dashboard Reparaciones:** se agregó el acceso directo en Inicio, dentro de Gestión de stock usados.
- **Dashboard Reparaciones:** se incorporó `/gestion/usados/dashboard-reparaciones` dentro de Gestión de stock usados, con el tablero de Intra-Talleres: métricas, etapas mensuales por interno, operatoria, aprobados por taller y distribución por período.
- **Talleres y presupuestos:** se incrementó nuevamente el alto del gráfico de días de reparación a `h-64` para priorizar su lectura.
- **Talleres y presupuestos:** el selector de año del gráfico quedó flotante en la esquina superior derecha para no restar altura útil al gráfico.
- **Talleres y presupuestos:** el gráfico de días de reparación incorpora un selector de año que consulta y muestra el período elegido.
- **Talleres y presupuestos:** se amplió la altura del gráfico de días de reparación para mejorar la lectura de etiquetas y variaciones mensuales.
- **Talleres y presupuestos:** el gráfico de días de reparación ahora conserva su alto y ocupa todo el ancho disponible cuando los tabs de estado se integran a la barra de filtros.
- **Talleres y presupuestos:** se unificó el formulario de alta para que las unidades externas vuelvan a mostrar el check `Es re-ingreso` junto a `Nro. presupuesto`; el valor se envía y persiste como `esReingreso`.
- **Talleres y presupuestos:** la grilla ahora separa `Tipo / Interno` de Unidad; muestra `Externo` o el número de interno y concentra marca, modelo y dominio en una sola línea truncable para reducir la altura de cada fila.
- **Talleres y presupuestos:** se agregó el comando `talleres-usados:seed-demo` para recrear 100 presupuestos externos y tres talleres DEMO aislados, útiles para validar grilla, alertas y dashboard.
- **Talleres y presupuestos:** las cuatro métricas de estado se compactaron en una sola fila de tarjetas, siguiendo el patrón de Card de Shadcn Studio.
- **Talleres y presupuestos:** los estados se trasladaron a la barra de filtros como tabs, después de Estado, Interno y Dominio.
- **Talleres y presupuestos:** se compactó la grilla; Tipo pasó a su propia columna y Unidad quedó en una línea para reducir el alto de las filas.
- **Talleres y presupuestos:** los tabs de estado se alinearon a la derecha y conservan sus conteos globales al filtrar la tabla.
- **Talleres y presupuestos:** los tabs de estado ahora usan colores semánticos.
- **Talleres y presupuestos:** se restauró `Es re-ingreso` para altas externas y Ver ahora abre el historial agrupado de presupuestos de una unidad, con tabla de seguimiento y totales.
- **Talleres y presupuestos:** `Es re-ingreso` se trasladó junto a Nro. presupuesto y se oculta automáticamente para unidades del sistema.
- **Talleres y presupuestos:** Costo ARS ahora informa en vivo el importe Neto y Con IVA durante la carga.
- **Talleres y presupuestos:** se corrigió el ciclo de sincronización de tabs que podía bloquear el formulario de nuevo presupuesto.
- **Talleres y presupuestos:** los tabs de estado se conservan dentro de la barra de filtros mediante una reubicación única y acotada, sin observadores continuos ni solicitudes al abrir el formulario.
- **Talleres y presupuestos:** los estados de la barra recuperaron el diseño compacto de tabs: etiqueta y contador en una línea, subrayado y color semántico.
- **Talleres y presupuestos:** los contadores de tabs ahora se resuelven contra el total global, por lo que no pasan a cero al filtrar, y conservan su diseño al seleccionarlos.
- **Talleres y presupuestos:** el gráfico operativo fue reemplazado por `Promedio anualizado de días de reparación`, una línea ECharts mensual de presupuestos aprobados con ingreso que continúa los casos sin egreso hasta hoy.
- **Talleres y presupuestos:** el seed DEMO ahora distribuye fechas de egreso, re-ingresos y grupos de dos o tres presupuestos por unidad; la grilla identifica cada re-ingreso con su indicador.
- **Talleres y presupuestos:** Ver ahora abre el historial agrupado de la unidad en formato tabular, con seguimiento, importes netos/con IVA y totales pendientes, aprobados y generales de la reparación.
- **Talleres y presupuestos:** los presupuestos Rechazados permanecen visibles en el historial, pero se excluyen de los totales y del conteo económico de la reparación.
- **Talleres y presupuestos:** el indicador de re-ingreso de la grilla ahora usa una flecha circular compacta junto al tipo de unidad.
- **Talleres y presupuestos:** el alta ahora muestra KM informado con separador de miles y aplica máscara de pesos argentinos a Costo ARS y Valor info ARS, preservando el valor numérico al guardar.
- **Talleres y presupuestos:** el alta calcula en vivo Valor ingreso y Diferencia, y destaca en rojo el costo junto con la alerta `Presupuesto supera diferencia` cuando corresponde.
- **Talleres y presupuestos:** la alerta de presupuesto superior a la diferencia ahora es un badge superpuesto en el encabezado de Costo ARS, sin agregar filas ni desplazar campos del diálogo.
- **Talleres y presupuestos:** el botón de búsqueda de Interno ahora tiene la misma altura que su campo de texto.
- **Talleres y presupuestos:** la unidad encontrada se compactó en una línea centrada verticalmente para no ampliar el diálogo.
- **Talleres y presupuestos:** la ficha compacta de unidad encontrada se alineó visualmente con el campo de Interno.
- **Talleres y presupuestos:** se integró la funcionalidad de Intra-Talleres en `/gestion/usados/talleres`, con permiso independiente `talleresUsados`, autenticación/usuarios de IntraNIC y API protegida propia.
- **Talleres y presupuestos:** se incorporaron talleres y presupuestos en colecciones Mongo aisladas, consultas SIAC de unidades usadas y catálogo para externas, gestión de estados/fechas, historial por unidad, paginación de 40 registros, dashboard operativo y exportación Excel.
- **Migración:** se agregaron `npm run talleres-usados:backup` y `npm run talleres-usados:migrate`: respaldo local previo e importador idempotente y de sólo lectura desde `intra_talleres` usando `TALLERES_MONGO_URI` y referencias históricas `legacySourceId`.

## 2026-11-18

- **Licitaciones · Administración:** se corrigió la identificación de la fila al guardar checks de avance, evitando el error `Unidad no encontrada`.
- **Licitaciones · Administración:** se retiró la acción de vista de Gestión; permanecen la carga de unidades y el informe PDF.
- **Licitaciones · Administración:** los internos asignados ahora incluyen una X de liberación con confirmación para corregir una asignación errónea y devolver la fila al buscador.
- **Licitaciones · Resumen:** cada tarjeta muestra, sin desplegar, el avance de Asignadas, EQ / Transformadas, Arribadas, Patentadas, Pagadas y Entregadas como cantidad sobre el total de unidades.
- **Licitaciones · Resumen:** se incorporó el módulo independiente y de solo lectura en `/licitaciones/resumen`, con tarjetas expandibles por licitación, total de unidades y detalle de versión/asignación.
- **Licitaciones · Resumen:** la vista ahora utiliza todo el ancho disponible de pantalla.
- **Licitaciones · Resumen:** las tarjetas incorporan el badge central de estado con la semántica de color de Administración.
- **Licitaciones · Resumen:** se agregaron las columnas operativas de avance de unidad, pendientes de su futura fuente de información.
- **Licitaciones · Resumen:** el detalle de unidades ahora se ordena por Versión.
- **Licitaciones · Administración:** se simplificó la gestión de unidades con checks de avance manual y se retiraron los datos operativos anteriores.
- **Licitaciones · Administración:** se corrigió la apertura del diálogo de carga de unidades.
- **Licitaciones · Administración:** se corrigieron referencias heredadas que impedían renderizar el diálogo simplificado.
- **Licitaciones · Administración:** se restauró la asignación de Interno y el indicador automático de unidad asignada.
- **Licitaciones · Resumen:** se rediseñaron las tarjetas para mejorar la jerarquía visual y lectura de los avances.
- **Licitaciones · Resumen:** las tarjetas se compactaron en una única línea horizontal.
- **Licitaciones · Resumen:** los nombres extensos de entidad ahora se ajustan hasta dos líneas.
- **Kinto:** se eliminó el Dashboard, su ruta `/kinto/dashboard`, acceso, permiso, API y componentes asociados.
- **Reventas pendientes:** se rediseñó `/administracion/reventa-pendientes` como tablero compacto, con resumen por modelo y antigüedad, pestañas delineadas para filtrar modelos, actualización manual y orden por columnas. La grilla redujo tipografía y alto de fila para priorizar más operaciones visibles.
- **Análisis de stock:** se incorporó un informe Excel de control del cálculo P.Vta, con el detalle de las operaciones incluidas y el promedio por Modelo y Versión.
- **Solicitud de cambio de color:** el interno ahora es opcional. Las solicitudes sin interno se registran como `PREVENTA` y las que lo informan como `CAMBIO COLOR`; la grilla muestra esa clasificación en su primera columna con badges de color.
- **Solicitud de cambio de color:** se renombró la identificación visual de las solicitudes sin interno a `ADELANTO`.

## 2026-11-16

- **Configuración:** se unificaron todos los accesos dentro de una única tarjeta de Parámetros de sistema, en una grilla de dos columnas sin explicaciones, subtarjetas ni botones.
- **Configuración:** se compactaron las tarjetas de asignación de vendedores, con tres columnas en escritorio, accesos de texto y listas de vendedores más densas.
- **Configuración:** se ocultaron los vendedores asignados; las tarjetas Convencional, Usados y Belgrano ahora muestran solo su estado visual verde o rojo y el acceso a edición.
- **Configuración convencional:** los selectores de vendedores ahora usan autocompletado múltiple con búsqueda por nombre o código, selección acumulada y etiquetas removibles.
- **Configuración de Usados y Belgrano:** se incorporó el mismo autocompletado múltiple acumulativo para sus selectores de vendedores.
- **Configuración de unidades:** se compactaron los encabezados de Convencional, Usados y Belgrano; se eliminaron las tarjetas de estado redundantes y el switch ahora comunica claramente Activo en verde o Desactivado en rojo.
- **Inicio:** los accesos de Sistema se reemplazaron por un único acceso directo y Links se trasladó a Herramientas.
- **Inicio:** la barra superior adoptó fondo negro, con marca y cierre de sesión de alto contraste.
- **Control de cronos:** las sincronizaciones periódicas de Saldo de operación NIC y LIESS se ocultan tras una ejecución correcta; el último error permanece visible con su detalle y sin ejecución manual.
- **Control de cronos:** el horario se trasladó a la columna `Cuándo se ejecuta` para compactar las filas.
- **Licitaciones · Administración:** se agregó la pestaña `Todas` como vista predeterminada para consultar todas las licitaciones sin filtro de estado.
- **Promedio convencional:** se excluyen vendedores sin unidades asignadas en el mes seleccionado para que la tabla y los resúmenes reflejen solo actividad vigente.
- **Usuarios:** se rediseñó la edición de usuarios con un encabezado compacto, sin tarjetas de resumen redundantes, y una grilla de campos y permisos más densa.
- **Usuarios:** los permisos de módulos ahora usan checks simples sin bordes ni tarjetas individuales.
- **Usuarios:** Roles y Vendedor NIC reemplazaron sus selectores por autocompletados compactos.
- **Frontend:** todos los selectores nativos se reemplazaron por un autocompletado reutilizable; las listas extensas solicitan tres caracteres antes de buscar y las cortas se despliegan de inmediato.
- **Frontend:** los autocompletados reservan padding fijo para sus íconos de búsqueda y despliegue, evitando que los textos se superpongan.
- **Inicio:** se retiró el acceso pendiente de Saldo de operación LIESS para mantener el build del frontend hasta publicar ese módulo completo.

- **Footer:** se unificó el pie de página de toda la aplicación con fondo negro y la leyenda institucional de IntraNIC para Nippon Car S.R.L. y Liess S.A.S.

- **Saldo de operación LIESS:** se incorporó el módulo independiente en `/stock/liess/saldo-operacion`, con snapshots propios en Mongo, resumen, exportación Excel y cancelación. La pantalla adopta la misma composición visual compacta del tablero NIC, sin importador de créditos, sucursal ni tipo de cliente.
- **Saldo de operación LIESS:** se agregó el acceso visible dentro de la sección LIESS de Inicio, condicionado a su permiso propio.
- **Saldo de operación LIESS:** la acción de cancelación ahora usa un check verde que identifica visualmente el pago total del saldo.
- **Saldo de operación LIESS:** las tarjetas superiores ahora consolidan el saldo por marca.
- **Saldo de operación LIESS:** los análisis de canceladas y no canceladas adoptaron la presentación visual del análisis de Saldo de operación y agrupan por vendedor.
- **Saldo de operación LIESS:** el resumen ahora tolera respuestas anteriores durante un despliegue escalonado, evitando que el tablero desaparezca.
- **Saldo de operación LIESS:** el acceso se habilita también para usuarios que ya poseen el módulo LIESS, sin requerir una reasignación inmediata del permiso nuevo.
- **Saldo de operación LIESS:** el saldo incorpora gestoría al total de venta y la grilla muestra Gestoría y Crédito bancario como importes independientes.
- **Saldo de operación LIESS:** el crédito bancario se conserva únicamente como dato informativo y no descuenta el saldo comercial.
- **Saldo de operación LIESS:** se quitó la columna Facturada de la grilla.
- **Saldo de operación LIESS:** se agregó la columna Pago con el desglose de gestoría, anticipo, crédito, usado y saldo comercial por operación.
- **Saldo de operación LIESS:** el detalle de Pago se abre desde la fila ya cargada para evitar fallas de consulta adicionales.
- **Saldo de operación LIESS:** la columna OP identifica el tipo de unidad con `N` para nueva y `U` para usada.
- **Saldo de operación LIESS:** el sincronizador ahora incluye operaciones activas todavía no asignadas; permanecen fuera de los análisis de días hasta recibir fecha de asignación.
- **Saldo de operación LIESS:** se incorporaron las operaciones usadas activas junto con las nuevas; la columna OP mantiene la identificación `U`.
- **Saldo de operación LIESS:** los snapshots distinguen la combinación de tipo y número de operación, evitando que una usada reemplace una nueva con el mismo número.
- **Saldo de operación LIESS:** las bonificaciones de preventa se descuentan del saldo comercial y se muestran en la composición del pago.
- **Saldo de operación LIESS:** el saldo ahora descuenta únicamente créditos bancarios realmente aplicados en LIESS, detectados desde `salglo` con movimiento 150; el crédito pactado sin movimiento contable continúa pendiente.
- **Saldo de operación LIESS:** las tarjetas por Marca excluyen saldos negativos; el diálogo de cancelación anticipa sus días y actualiza automáticamente la tabla, los resúmenes y análisis al confirmar.
- **Saldo de operación LIESS:** la columna OP ahora identifica visualmente las unidades Nuevas en verde y Usadas en amarillo.
- **Saldo de operación LIESS:** el número de operación y su etiqueta quedaron centrados dentro de la columna OP.
- **Saldo de operación LIESS:** se agregó el selector de tipo Todas, Nuevas y Usadas para grilla, tarjetas y exportación.
- **Saldo de operación LIESS:** las operaciones usadas se consolidan en la tarjeta `OP Usados`, separada de las marcas; se renombró el indicador a `Usados NO comprados`.
- **Saldo de operación LIESS:** el chasis de las operaciones usadas se obtiene desde `anexusa` cuando no existe en `movnped`.
- **Saldo de operación LIESS:** la grilla informa la última sincronización y permite forzar el job desde un ícono de actualización.
- **Saldo de operación LIESS:** la hora de última sincronización se refresca automáticamente cada 30 segundos, incluso cuando la pestaña no tiene foco.
- **Saldo de operación LIESS:** se simplificó la grilla retirando Chasis, Gestoría, Fecha de cancelación y Crédito.
- **Saldo de operación LIESS:** se depuró el Excel exportado y Tipo de operación ahora informa Nueva o Usada en lugar del código SIAC.
- **Saldo de operación LIESS:** el Excel ubica Fecha de asignación y Días asignados antes de Total.
- **Saldo de operación LIESS:** el Excel renombró Señas a Anticipos y se ordena por tipo, vendedor, cliente y saldo.
- **Saldo de operación LIESS:** el acceso visual, rutas y APIs ahora requieren exclusivamente el permiso `saldoOperacionLiess`.
- **Saldo de operación LIESS:** el check de crédito junto a Saldo ahora es manual, persiste por operación y solo se habilita cuando existe crédito; se ajustaron sus filtros.
- **Saldo de operación LIESS:** el sincronizador ahora conserva únicamente operaciones cargadas desde el 1 de mayo de 2026.
- **Saldo de operación LIESS:** el nuevo sincronizador monitorizable consulta exclusivamente la base LIESS mediante `opera`, `viewpreventa`, `stoauto`, `movnped`, `cliente`, `vendedor`, `sucursal`, `auto`, auditoría y cobranzas SIAC; la unión conserva una sola preventa por operación y marca entregadas según estados 35/40.

- **Retiro de módulos:** se eliminaron Ranking Convencional, Central de Deudores y toda la sección Calidad, incluyendo rutas, accesos, permisos, APIs y la tarea programada de Hot Alert. Los registros históricos de Mongo se conservan.

- **Configuración:** los accesos de Parámetros de sistema se agruparon en una tarjeta independiente y se agregó el catálogo Mongo de Conversiones, con Tipo de conversión y Proveedor obligatorios, alta, edición y validación de combinación única.
- **Licitaciones · Administración:** cada unidad ahora puede seleccionar opcionalmente una conversión y registrar sus etapas Pendiente, En Proveedor o Convertida; quitar la conversión limpia su estado.
- **Licitaciones · Administración:** el resumen PDF reemplazó la columna Color por Conversión y Estado de conversión.
- **Licitaciones · Administración:** cada unidad ahora registra ACC (Sí/No), con No por defecto, y el resumen PDF lo incluye como columna.
- **Licitaciones · Administración:** la grilla separó Editar y Prórroga en Acciones, y Carga de unidades e Informe PDF en Gestión, con íconos más grandes y colores diferenciados.
- **Licitaciones · Administración:** las unidades cuyo interno SIAC tenga `sa_estado` 35 o 40 ahora pasan automáticamente a Entregada, incluso al refrescar la grilla o generar el PDF.
- **Licitaciones · Administración:** Gestión incorpora Ver, una vista de solo lectura del resumen y las unidades para consultar la operatoria sin descargar ni modificar datos.
- **Licitaciones · Administración:** la vista de solo lectura colorea los estados de conversión para distinguir Pendiente, En Proveedor y Convertida.
- **Licitaciones · Administración:** la vista de solo lectura también colorea los estados de unidad Pendiente, Asignada y Entregada.
- **Licitaciones · Administración:** se amplió y compactó el diálogo de unidades; los datos no se quiebran en varias líneas y, una vez asignado, el interno se muestra fijo sin input ni botón de búsqueda.
- **Licitaciones · Administración:** se redujo el buscador de interno y la asignación ahora marca la unidad como `Asignada` en verde; Estado se ubica después de Cant. servicios.
- **Licitaciones · Administración:** se agregó la descarga de resumen PDF por licitación: A4 horizontal de una hoja, ficha completa, sello circular de estado, gráfico de unidades asignadas/pendientes e inventario de unidades.
- **Licitaciones · Administración:** el resumen PDF migró a ReportLab, el mismo motor de las proformas, con diseño de cabecera, tarjetas de datos, gráfico y tabla compacta mejorados.
- **Licitaciones · Administración:** el resumen PDF ahora se genera en A4 vertical para priorizar el alto disponible de la tabla de unidades.
- **Licitaciones · Administración:** el PDF se optimizó para impresión en blanco y negro, eliminando fondos sólidos y el banner; el encabezado muestra solo la entidad y el estado se representa con un círculo de borde.
- **Licitaciones · Administración:** el PDF dejó de incluir datos de contacto y CUIT; el gráfico se reemplazó por el conteo tabular de unidades totales, asignadas y pendientes.
- **Licitaciones · Administración:** el estado del PDF ahora se muestra en una tarjeta rectangular contorneada, en lugar de un círculo.
- **Licitaciones · Administración:** se quitó la fila redundante de hitos del PDF; la tarjeta de estado se ensanchó para una sola línea y la tabla de versiones incrementó su tipografía.
- **Licitaciones · Administración:** se eliminó el título `Detalle de unidades` del PDF para simplificar el encabezado de la tabla.
- **PDF:** en Windows, la generación ahora detecta automáticamente Chrome o Edge instalados para evitar fallas cuando Playwright no tiene su navegador embebido.
- **Licitaciones · Administración:** se incorporó el módulo protegido para cargar y administrar licitaciones en Mongo, con trazabilidad, baja lógica y el flujo Técnica → mantenimiento de oferta → Pre-adjudicado → Pagaré → OC.
- **Licitaciones · Administración:** Técnica y Pre-adjudicado ahora pueden regresar a `Pendiente`, limpiando los hitos dependientes para corregir una decisión.
- **Licitaciones · Administración:** la grilla muestra los días restantes al vencimiento y permite prorrogar el mantenimiento de oferta desde Acciones; se quitó el historial del módulo.
- **Licitaciones · Administración:** se eliminaron la acción y endpoint de borrado; la grilla ahora organiza los registros en las pestañas Pendientes, Adjudicadas y Perdidas.
- **Licitaciones · Administración:** la tabla dejó de mostrar las columnas CUIT y Contacto; ambos datos se conservan para la carga y edición.
- **Licitaciones · Administración:** se reemplazó la fecha de vencimiento visible por los días de mantenimiento de oferta; el cálculo permanece interno para habilitar el flujo y mostrar días restantes.
- **Licitaciones · Administración:** se agregó la carga de unidades del pliego por Versión, Cantidad y Color, con edición, eliminación de líneas y acumulación de la misma combinación.
- **Licitaciones · Administración:** las unidades del pliego ahora se desglosan en una línea por unidad, incluso para la misma versión y color; cada una se crea con estado `Pend de Asignar` y las cargas históricas agrupadas se normalizan al consultarse.
- **Licitaciones · Administración:** se amplió el diálogo de unidades del pliego para dejar espacio a los campos que se incorporarán.
- **Licitaciones · Administración:** se retiró la edición de líneas de unidades; la grilla conserva la eliminación individual y resume arriba el total y las cantidades por versión, sin mostrar la cantidad repetida en cada fila.
- **Licitaciones · Administración:** la grilla principal ahora muestra el total de unidades de cada licitación, sin distinguir modelo ni color.
- **Licitaciones · Administración:** cada unidad ahora administra Patentamiento y Flete (ambos inician en No), además de Cant. servicios (inicia en 0); los valores se editan y persisten desde su propia fila.
- **Licitaciones · Administración:** se eliminó Color de la carga, persistencia y grilla de unidades; ahora se cargan exclusivamente Versión y Cantidad.
- **Licitaciones · Administración:** cada fila permite buscar un Interno nuevo y completar desde SIAC su versión y color; un interno asignado no puede reutilizarse hasta quitarlo de su fila.
- **Licitaciones · Administración:** la asignación por interno ya no exige que la versión exista en el catálogo local; conserva directamente los datos resueltos desde `stoauto` y sus relaciones SIAC.
- **Licitaciones · Administración:** el cliente tolera temporalmente respuestas anteriores sin interno o color durante un despliegue escalonado, sin impedir que la asignación reemplace versión y color desde SIAC.

## 2026-11-11

- **InfoAuto:** se incorporó `docs/INFOAUTO_API.md`, una guía de integración de la API Autos con autenticación JWT, endpoints actuales e históricos, filtros, modelo de datos, límites y patrones de uso seguro; no contiene credenciales.

## 2026-11-06

- **Dashboard Salón:** los rankings centrales ahora se identifican como Top 3 Usados y Top 3 Créditos.

- **Dashboard Salón:** se ampliaron los íconos y las cantidades totales de usados y créditos en la esquina superior del ranking de vendedores.

- **Dashboard Salón:** los encabezados de los rankings centrales ahora se presentan simplemente como Usados y Créditos, sin prefijos alfabéticos.

- **Dashboard Salón:** cuando el usuario no tiene Sucursal SIAC configurada, la pantalla informa el requisito inmediatamente y ofrece reintento, sin quedar detenida en la carga.

- **Dashboard Salón:** la proyección de cierre fue reemplazada por dos rankings centrales: A muestra el top 3 de usados tomados y B el top 3 de créditos generados, por cantidad y vendedor.

- **Dashboard Salón / Sesión:** una recuperación transitoria del usuario autenticado ya no se interpreta como cierre de sesión al abrir o refrescar el dashboard; solo las respuestas 401 o 403 eliminan las credenciales locales.

## 2026-11-05

- **Dashboard Administración:** el modo TV elimina la tarjeta Tiempo total y redistribuye la grilla jerárquica en 40% usuarios y 60% sucursales.

- **Dashboard Administración:** el gráfico por Tipo de cliente usa barras horizontales ECharts para mostrar siempre el nombre completo de cada tipo junto a su cantidad; rojo para el mayor volumen, verde para el menor y tonos intermedios ordenados entre ambos.

- **Dashboard Administración:** `Operaciones pendientes por modelo` fue reemplazado por barras ECharts agrupadas por Tipo de cliente, respetando la Sucursal SIAC del usuario cuando corresponde.

- **LIESS · Reparaciones:** se rediseñó el módulo protegido con una colección de presupuestos v2 aislada de los históricos. Permite buscar internos nuevos o usados, cargar los datos iniciales, seleccionar talleres existentes activos y gestionar Pendiente, Aprobado o Rechazado; al aprobar exige fecha de ingreso y calcula los días hasta el egreso opcional.
- **LIESS · Reparaciones:** la búsqueda del interno deja KM informado vacío y Costo se carga con máscara de pesos argentinos.
- **LIESS · Reparaciones:** la grilla ahora oculta N. Presupuesto y Detalles; ambos se consultan desde un diálogo de solo lectura.
- **LIESS · Reparaciones:** aprobar un presupuesto ya no exige F. Ingreso; F. Egreso continúa requiriendo ingreso válido.
- **LIESS · Reparaciones:** Gestión incorpora las etapas secuenciales Pendiente de ingreso, Diagnóstico, Esperando Repuestos, En Reparación y Reparada (OK), visibles también en la grilla.
- **LIESS · Reparaciones:** se agregó la administración de talleres con alta, edición, desactivación y reactivación; los presupuestos solo permiten seleccionar talleres activos.
- **LIESS · Reparaciones:** se agregó el filtro de la grilla por etapa de reparación.
- **LIESS · Reparaciones:** se agregó la etapa `Ingresada`; F. Ingreso la completa automáticamente junto con Pendiente de ingreso.

- **Sesión:** las caídas transitorias del backend durante un deploy ya no eliminan la sesión local; el usuario se desconecta solo ante una respuesta 401 o 403 y la validación se reintenta automáticamente.

- **Stock LIESS · Usados:** se agregó el Estado persistido (`OK` o `Reparación`) por interno. Los vendedores solo ven unidades `OK`; supervisores, gerentes y superAdmin pueden actualizarlo desde la tabla.

- **Dashboard Administración:** las tarjetas compactas de usuario del modo TV reservan siempre espacio para el nombre antes de días e importe, incluso con muchas operaciones visibles.

- **Dashboard Administración:** la grilla jerárquica del modo TV no genera desplazamiento y ordena los usuarios en una única columna, distribuyendo las tarjetas dentro del alto disponible.

- **Dashboard Administración:** el modo TV reemplaza el árbol ECharts por una grilla HTML/CSS de tarjetas jerárquicas, permitiendo ampliar al máximo nombres, días e importes sin depender del SVG del navegador de TV.

- **Dashboard Administración:** el modo TV acepta `?mode=tv` y `?modo=tv`, para habilitar la visualización de tarjetas en ambas variantes de enlace.

- **Dashboard Administración:** el árbol en modo TV representa usuarios, sucursales y total como tarjetas rectangulares conectadas, para aumentar la lectura de nombres, días e importes sin perder la jerarquía gráfica.

- **Dashboard Administración:** el árbol, los modelos y los indicadores de saldo se limitan a la Sucursal SIAC del usuario autenticado cuando la tiene configurada; Cobranzas semanales conserva el total global.

- **Dashboard Administración:** el árbol en modo TV amplía aún más nombres, pendientes de cobranza, días, nodos y aristas para aprovechar su superficie disponible.

- **Dashboard Administración:** los importes del árbol se muestran abreviados en millones enteros (por ejemplo, `$ 363M`) para priorizar su lectura en TV.

- **Dashboard Administración:** se agregó el modo TV opcional (`?mode=tv`) para 1920×1080: conserva ECharts en SVG, amplía tipografía, nodos, líneas, etiquetas y contraste de los tres gráficos sin usar escalado CSS ni modificar datos.

- **Dashboard Salón:** `Operaciones por modelo` fue reemplazado por una proyección de cierre mensual calculada según el promedio de asignaciones por día hábil y contrastada con la meta mensual estimada desde el objetivo diario.
- **Dashboard Salón:** se agregó un objetivo único diario de operaciones por sucursal y período; la tabla diaria indica el cumplimiento con un check verde o una cruz roja y colorea la celda del total, dejando sin indicador los días futuros y los períodos sin objetivo.
- **Stock LIESS · Nuevos y Usados:** las tablas por marca ahora comparten anchos de columna fijos para conservar alineados los datos y encabezados entre grupos.
- **Dashboard Salón:** debajo de la tabla inferior de vendedores se muestran avatares sin borde, rótulo ni líneas de celda, con foto por código SIAC o iniciales como fallback; la gestión de enlaces HTTP(S) para cada vendedor activo se trasladó a su pantalla propia de Configuración.
- **Links:** se corrigió la lectura transitoria sin respuesta de la consulta de links para que el build estricto de frontend en Docker compile correctamente.
- **LIESS · Reparaciones:** los presupuestos ahora nacen en estado Pendiente y, tras su alta, se gestionan desde la acción de cambio de estado (Pendiente, Aprobado o Rechazado) en lugar de editarse integralmente. El rechazo bloquea las fechas de ingreso y egreso; el diálogo incorpora un Resumen con estado, días de reparación y valor.
- **Links:** se incorporó el módulo independiente `links` en Sistema, con ruta protegida `/sistema/links` y habilitación desde usuarios.
- **Links:** se agregó el CRUD Mongo de URL y descripción, con alta y edición en diálogo, eliminación confirmada, copiado compatible con HTTP interno y apertura segura de enlaces.

## 2026-11-04

- **LIESS · Reparaciones:** se incorporó el módulo protegido `/stock/liess/reparaciones`, con listado, alta y edición de presupuestos vinculados a cualquier interno LIESS, fecha de egreso y cálculos automáticos de toma.
- **LIESS · Reparaciones:** se agregó la administración de talleres con alta, edición, desactivación y reactivación, sin eliminación física.
- **LIESS · Reparaciones:** el botón de alta o edición de talleres ahora ocupa el mismo ancho que los campos del formulario.
- **LIESS · Reparaciones:** la búsqueda de interno se compactó en un botón cuadrado con ícono de lupa.
- **LIESS · Reparaciones:** Costo ARS se resalta y aparece una alerta roja integrada al formulario si supera la Diferencia calculada.
- **LIESS · Reparaciones:** la búsqueda de internos ahora permite elegir Nuevo o Usado para resolver correctamente los códigos de cada stock.
- **LIESS · Reparaciones:** la fecha de egreso se quitó del alta inicial y queda disponible únicamente al editar un presupuesto existente.
- **LIESS · Reparaciones:** Costo ARS ahora se carga con máscara de pesos y separador de miles.
- **LIESS:** se creó su sección propia en Inicio y en la administración de módulos; el acceso existente a Nuevos conserva la ruta `/stock/liess/nuevos` y el permiso `liess`.

## 2026-11-03

- **Saldo de operación:** el árbol de Análisis de no canceladas ahora permite abrir desde cualquier nodo un detalle ancho con todas las operaciones Mongo que integran el indicador, respetando período y jerarquía activa.
- **Dashboard Salón:** el refresco automático cada minuto continúa activo aun cuando la pantalla de TV o el navegador no tengan foco.
- **Dashboard Administración:** se incorporó `/analisis/dashboard-administracion`, protegido por el nuevo permiso independiente `dashboardAdministracion` y disponible desde Inicio y Análisis.
- **Dashboard Administración:** la vista sin navbar ni footer ocupa el viewport completo y presenta el árbol de operaciones no canceladas de todas las sucursales para el mes vigente de Buenos Aires, obtenido exclusivamente desde snapshots Mongo.
- **Dashboard Administración:** el árbol inicial se simplificó a la jerarquía Usuario → Sucursal → Tiempo total.
- **Dashboard Administración:** se dividió el contenido en dos mitades iguales separadas por una línea vertical; el árbol ocupa la izquierda y la derecha reserva los gráficos futuros.
- **Dashboard Administración:** el árbol izquierdo adopta el estilo básico de ECharts con aristas curvas.
- **Dashboard Administración:** la mitad derecha ahora se divide en dos zonas horizontales; la superior presenta una rosa con la cantidad de operaciones pendientes por modelo.
- **Dashboard Administración:** se retiró la leyenda inferior de la rosa por modelo para aprovechar mejor su superficie.
- **Dashboard Administración:** la rosa por modelo ahora comparte su zona con el saldo total y las sumas de créditos y usados de las operaciones representadas.
- **Dashboard Administración:** el resumen renombró sus métricas a Saldo pendiente, Créditos y Usados; ahora expresa importes en millones, prioriza visualmente el saldo y detalla las cantidades de créditos y usados.
- **Dashboard Administración:** las métricas del resumen se centraron y Saldo pendiente amplió su tipografía para aprovechar la superficie disponible.
- **Dashboard Administración:** se quitó el filtro del mes vigente; todos los gráficos y métricas ahora incluyen todas las operaciones no canceladas con asignación válida.
- **Dashboard Administración:** Créditos y Usados ahora reutilizan las reglas de las tarjetas de Saldo de operación para alinear importes y cantidades pendientes.
- **Dashboard Administración:** Saldo pendiente ahora se calcula como la suma exacta de los saldos por modelo de Saldo de operación.
- **Dashboard Administración:** Zona 2 incorpora el gráfico semanal de cobranzas del mes actual, con la misma fuente SIAC y rangos de Tablero de cobranzas.
- **Dashboard Administración:** las barras de cobranzas semanales ahora muestran su importe fijo en millones, sin requerir hover.
- **Dashboard Administración:** las etiquetas de cobranzas semanales se ampliaron y ahora se muestran dentro de un recuadro.
- **Dashboard Administración:** se agregaron objetivos de cobranzas semanales configurables por año/mes desde Sistema; el gráfico muestra la meta punteada y colorea cada barra por cumplimiento.
- **Dashboard Administración:** los campos de objetivos semanales ahora muestran pesos y separador de miles durante la carga.
- **Dashboard Administración:** saldo y cobranzas se actualizan automáticamente cada minuto.
- **Dashboard Administración:** el refresco por minuto continúa activo aunque la pantalla de TV pierda el foco del navegador.

## 2026-10-28

- **Dashboard Salón:** se agregó una tabla diaria de asignaciones por sucursal entre el ranking de vendedores y los gráficos inferiores, con todos los días del mes seleccionado.
- **Dashboard Salón:** el título, sucursal y navegación de período se integraron a la tarjeta de vendedores para aprovechar mejor el alto disponible.
- **Dashboard Salón:** las etiquetas visibles ahora identifican el objetivo como `Target`, la rosa con el nombre de sucursal y el medidor global como `Ventas NIC Totales`.
- **Dashboard Salón:** `Ventas NIC Totales` reemplazó el velocímetro por una barra de Target restante que se reduce conforme se generan ventas.
- **Dashboard Salón:** el indicador de ventas totales ahora resalta en grande las ventas restantes y utiliza contraste azul/verde en la barra según el avance del Target.
- **Dashboard Salón:** la barra y cantidad restante de ventas totales ahora son verdes con menos de 20% pendiente, amarillas hasta 60% y rojas por encima de ese umbral.
- **Dashboard Salón:** `Ventas NIC Totales` ahora informa también el porcentaje entero de cumplimiento del Target.
- **Dashboard Salón:** el estado verde de ventas totales ahora se activa al quedar menos del 10% pendiente del Target.
- **Dashboard Salón:** la tabla de asignaciones diarias ahora muestra solamente los días hábiles de lunes a viernes.
- **Dashboard Salón:** la vista refuerza el filtro de días hábiles, de modo que nunca renderiza sábados ni domingos aunque una respuesta anterior los incluya temporalmente.

## 2026-10-23

- **Dashboard Salón:** las imágenes de modelos ahora se configuran mediante enlaces HTTP(S), evitando depender del almacenamiento local del contenedor al actualizar el servidor.
- **Dashboard Salón:** cada enlace de imagen por modelo puede eliminarse desde Configuración, con confirmación previa y actualización inmediata del gráfico.
- **Calidad · Ventas:** se incorporó el módulo protegido `/calidad/ventas`, con permiso independiente, consulta mensual y carga o corrección por vendedor.
- **Calidad · Ventas:** los resultados se persisten exclusivamente en Mongo con un único registro por vendedor, mes y año, fotografía histórica del vendedor y auditoría de altas y cambios.
- **Calidad · Ventas:** la carga busca únicamente vendedores SIAC activos de ventas nuevas y calcula en servidor los puntos de Oportunidades con presupuesto, Entrega usado, TCFA y SSI Interno, con máximo de 8 puntos.
- **Calidad · Ventas:** SSI Interno requiere valor con hasta dos decimales y estado consistente: Cumple desde 95,00; la grilla conserva los resultados históricos de vendedores inactivos.
- **Calidad · Ventas:** al modificar el valor SSI, el estado se ajusta automáticamente según el objetivo de 95,00 para permitir registrar resultados menores sin bloquear la carga.
- **Calidad · Ventas:** se corrigió la auditoría de altas y se normalizan registros históricos incompletos al editarlos, evitando que bloqueen el guardado.

## 2026-10-22

- **Operaciones Preventa:** el gráfico `Montos Promedios de Credito` ahora combina barras de cantidad mensual de créditos y una línea con su monto promedio.
- **Dashboard Salón:** se agregó el módulo protegido `/analisis/dashboard-salon`, sin navbar ni footer, para mostrar en pantalla completa las asignaciones activas del mes vigente de la sucursal SIAC del usuario.
- **Dashboard Salón:** la vista actualiza los datos cada minuto y muestra el ranking de vendedores, el total de operaciones en un medidor y el ranking estático por modelo.
- **Dashboard Salón:** se reorganizó la pantalla en dos filas, con las barras horizontales de vendedores en la fila superior y el medidor junto al ranking por modelo en la inferior.
- **Dashboard Salón:** el tablero fija su altura al viewport y no permite desplazamiento vertical; los gráficos ocupan el espacio disponible de ambas filas.
- **Dashboard Salón:** el ranking de vendedores ahora usa columnas verticales, con los vendedores en el eje X y las cantidades en el eje Y.
- **Dashboard Salón:** se agregó el medidor de cantidad total de operaciones de todas las sucursales, ubicado a la derecha del ranking por modelo.
- **Dashboard Salón:** el vendedor con más asignaciones HILUX del período se identifica con un ícono de vehículo sobre su columna.
- **Dashboard Salón:** se retiró el ícono del vendedor con más HILUX; la tabla ahora destaca con estrella verde al líder de usados y con estrella amarilla al líder de créditos.
- **Dashboard Salón:** se incorporó la configuración del objetivo mensual de vendedores en `/sistema/configuracion/dashboard-salon`; el ranking se colorea en verde al alcanzarlo, amarillo desde el 70% y rojo por debajo.
- **Dashboard Salón:** los objetivos ahora se guardan por sucursal SIAC, mes y año, y los gráficos de barras no muestran líneas de ejes ni de grilla.
- **Dashboard Salón:** se agregó el objetivo mensual de operaciones totales y su medidor global ahora usa un velocímetro por etapas, en rojo al alcanzar o superar la meta.
- **Dashboard Salón:** el objetivo total se configura independientemente de la sucursal; el velocímetro usa escala redondeada, más espacio visual y etapas verde, amarillo y rojo.
- **Dashboard Salón:** el velocímetro total ahora ocupa casi toda su tarjeta; el título se superpone sin restar superficie al gráfico.
- **Dashboard Salón:** el medidor de operaciones de la sucursal fue reemplazado por un contador numérico.
- **Dashboard Salón:** la tarjeta de cantidad de operaciones ahora presenta una rosa por modelo, con un color y una etiqueta de cantidad/participación por segmento, y conserva en el centro el total y el porcentaje de la sucursal.
- **Dashboard Salón:** el total de operaciones de la sucursal de la rosa se muestra en una capa frontal independiente, sin porcentaje, para que nunca quede oculto por sus segmentos.
- **Dashboard Salón:** el ranking por vendedor ahora señala el objetivo con una línea horizontal roja punteada.
- **Dashboard Salón:** el contador de operaciones de la sucursal ahora informa su porcentaje entero sobre el total real de operaciones del período.
- **Dashboard Salón:** se registró el componente ECharts necesario para renderizar la línea punteada del objetivo de vendedores.
- **Dashboard Salón:** se agregaron flechas centrales para consultar meses anteriores y volver al período vigente.
- **Dashboard Salón:** el ranking de vendedores eliminó el padding interno para aprovechar más la altura disponible.
- **Dashboard Salón:** el ranking por vendedor reemplazó las líneas de usados y créditos por una tabla inferior alineada con sus barras, con una fila para cada modalidad.
- **Dashboard Salón:** la tarjeta de vendedores ahora informa en su esquina superior derecha los totales de usados y créditos con sus íconos.
- **Dashboard Salón:** el velocímetro de operaciones totales ahora progresa rojo → amarillo → verde y se pinta de verde al alcanzar la meta.
- **Dashboard Salón:** se agregó la carga de una imagen por modelo desde Configuración; el gráfico la muestra junto a la etiqueta del modelo y usa un ícono cuando no existe imagen.
- **Dashboard Salón:** cargar una nueva imagen para un modelo reemplaza y elimina de forma segura el archivo anterior del servidor.
- **Dashboard Salón:** se amplió el tamaño de las imágenes e íconos de modelos en el gráfico para mejorar su visibilidad.
- **Dashboard Salón:** la tabla de modalidades ahora usa íconos, líneas de celda y guiones para los valores sin operaciones.
- **Dashboard Salón:** se compactó el margen inferior del gráfico de vendedores para acercar la tabla y ampliar visualmente las barras.
- **Dashboard Salón:** se corrigió la alineación entre las barras de vendedores y las celdas de usados/créditos, eliminando el margen automático del eje oculto.
- **Dashboard Salón:** la tabla de usados y créditos usa la misma fuente y reglas de Operaciones Preventa; informa por vendedor las cantidades de operaciones activas, asignadas, NIC y no anuladas con cada modalidad.
- **Dashboard Salón:** la respuesta de las nuevas series de usados y créditos admite ausencia temporal durante actualizaciones escalonadas.
- **Usuarios:** se incorporó la sucursal SIAC independiente, seleccionable desde la tabla `sucursal` de SIAC; no modifica la sucursal predeterminada utilizada por Entregas.
- **Usuarios:** el selector de sucursal SIAC ahora informa los errores de consulta y permite reintentar, evitando que una falla se vea como una lista vacía.

## 2026-10-21

- **Stock disponible:** se agregó en Convencional, Usados y LIESS nuevos un buscador inmediato por modelo o versión y color, combinado con los filtros existentes e indiferente de mayúsculas o tildes.

- **Kinto · NPS Share:** se incorporó el módulo protegido `/kinto/nps-share`, con permiso independiente, filtro anual, gráfico de líneas y tabla mensual para Promotores, Pasivos y Detractores.
- **Kinto · NPS Share:** la carga se realiza desde un diálogo y guarda un único registro por mes/año, actualizable con porcentajes entre 0 y 100.
- **Kinto · NPS Share:** el gráfico identifica claramente las dimensiones con verde para Promotores, amarillo para Pasivos y rojo para Detractores.
- **Kinto · NPS Share:** el gráfico anual ahora muestra sobre cada punto la etiqueta con su porcentaje.
- **Kinto · NPS Share:** se agregó el acceso directo desde la sección Kinto de la portada.
- **Kinto · Dashboard:** se incorporó `/kinto/dashboard` con permiso independiente, filtros anuales, mensuales y por sucursal, categoría/estado interactivos, indicadores actuales de flota y Geotab, control de matafuegos, gastos históricos y análisis de multas por sucursal.
- **Kinto · Multas:** se incorporó el módulo protegido `/kinto/multas`, con permiso independiente, carga mediante autocomplete de Dominio y captura histórica de sucursal, fecha, booking y monto.
- **Kinto · Multas:** la grilla permite avanzar Cobrado → Facturado → Pagado, filtrar los pendientes de cada etapa y corregir mediante retrocesos que limpian estados dependientes.
- **Kinto · Multas:** cada cargo, edición, modificación de check y eliminación lógica conserva en Mongo el actor, fecha y valores anteriores/nuevos, visible desde el historial de la multa.
- **Kinto · Multas:** se corrigió la actualización de checks cuando existían auditorías iniciales sin valor anterior y se centraron todos los encabezados, datos, checks y acciones de la grilla.
- **Kinto · Multas:** se corrigió el tipado de la eliminación para que el build Docker de frontend valide la respuesta del endpoint correctamente.
- **Kinto · Flota:** la consulta de alta por patente ahora parte directamente de `siac.dbo.anexnvo`; conserva el modelo, año vigente y VIN completo de la operación mediante `auto`, sin consultar la vista lenta `viewunidades`.

## 2026-10-20

- **Kinto · Flota:** se incorporó la sección protegida `/kinto/flota`, con permiso independiente, navegación propia y listado de unidades de alquiler.
- **Kinto · Flota:** el alta consulta `siac.dbo.viewunidades` por `patente`, completa modelo, `modelo_ano` y VIN con una coincidencia única, y permite la carga manual si la búsqueda no resuelve una unidad.
- **Kinto · Flota:** las unidades se persisten en Mongo con dominio y VIN únicos, KM iniciales y estado Geotab; la primera etapa no incluye edición ni baja.
- **Kinto · Flota:** el botón de búsqueda de patente muestra un spinner y bloquea reintentos mientras SIAC responde.
- **Kinto · Flota:** KM iniciales comienza vacío para evitar ceros prefijados; la grilla permite asignar o quitar por fila una sucursal de entrega, incluyendo las inactivas.
- **Kinto · Flota:** se agregó la columna Acciones con actualización de KM actual e historial, cambio de Geotab y desactivación de unidades. Las tres acciones guardan usuario, fecha y valores anteriores/nuevos en Mongo; Geotab se representa con icono verde al reportar y rojo sin conexión.
- **Kinto · Flota:** Geotab ahora recibe el estado de destino explícitamente, las unidades se separan entre activas y desactivadas, y la baja se confirma en un diálogo. Se agregó un acceso al historial completo de cambios por unidad, se quitaron las etiquetas de sucursal inactiva y la inicialización elimina el índice legado `chasis_1` que podía bloquear altas válidas.
- **Kinto · Flota:** el diálogo de actualización de KM inicia vacío y bloquea valores inferiores al kilometraje vigente tanto en la interfaz como en la API.
- **Kinto · Flota:** el historial de cambios compacta los valores anterior y nuevo en una misma línea por registro.
- **Kinto · Flota:** las unidades desactivadas ahora pueden reactivarse con confirmación y auditoría de usuario.
- **Kinto · Flota:** se agregaron tarjetas de resumen por sucursal, con total de unidades y estado Geotab reportando/sin conexión.
- **Kinto · Matafuegos:** se incorporó el módulo protegido para controlar recargas y vencimientos de las unidades activas de Flota, agrupadas por sucursal. Registra historial auditable por recarga y marca como vencidas las unidades sin registro o con vencimiento igual o anterior a hoy.
- **Kinto · Matafuegos:** las observaciones de recarga ahora son opcionales, la fecha de recarga se precarga con hoy y la tabla informa los días restantes hasta el vencimiento.
- **Kinto · Matafuegos:** las tablas por sucursal fijan los anchos de columnas para mantener sus datos alineados.
- **Kinto · Matafuegos:** cada recarga registra su importe en pesos, validado como un valor igual o mayor a cero, y lo muestra en el historial para futuros análisis de costos.
- **Kinto · Flota:** las unidades activas y desactivadas ahora se presentan en tablas separadas por sucursal, conservando el selector de reasignación y columnas alineadas.
- **Kinto · Flota:** se compactó la grilla por sucursal para mostrar todas sus columnas sin desplazamiento horizontal; los textos largos se truncan y las acciones se acomodan dentro de la celda.
- **Kinto · Flota:** se bloqueó la eliminación de sucursales de entrega que tengan unidades asignadas y las referencias antiguas que ya no existan se muestran como `Sin asignar` para permitir su reasignación.

- **Saldo de operación:** se incorporó `Detalle de cuadros`, una descarga Excel que audita las operaciones que componen las tarjetas por modelo, crédito pendiente y usado, junto con cada componente de su cálculo y los filtros activos.
- **Saldo de operación:** el Excel de detalle de cuadros ahora incluye el tipo de cliente de cada operación.
- **Saldo de operación:** las columnas monetarias de las exportaciones Excel se presentan con un único símbolo de pesos argentinos, sin duplicarlo.
- **Saldo de operación:** la tarjeta y el detalle de crédito pendiente ahora incluyen créditos aún no liquidados de operaciones canceladas, porque continúan siendo importes cobrables.
- **Saldo de operación:** se agregó la importación Excel de créditos liquidados por las columnas `Chasis` y `$ a Financiar`, disponible para todos los usuarios con acceso al módulo.
- **Saldo de operación:** el cron sincroniza el chasis desde SIAC y concilia importaciones acumulativas por VIN, incluso cuando la operación aparece después; las correcciones de monto conservan auditoría y las reimportaciones no duplican descuentos.
- **Saldo de operación:** el saldo ahora descuenta únicamente el crédito efectivamente liquidado, la grilla incorpora el estado `Cred` y la exportación incluye chasis, estado y monto liquidado.
- **Saldo de operación:** la tarjeta de crédito ahora suma los créditos pendientes de liquidación y el análisis de No canceladas utiliza la misma fórmula conciliada.
- **Saldo de operación:** la tarjeta de crédito pendiente ahora informa también la cantidad de operaciones que todavía requieren liquidación.
- **Saldo de operación:** la tarjeta de usados no cancelados ahora informa en su título la cantidad de operaciones con usado, junto al monto.
- **Saldo de operación · No canceladas:** el resumen mensual ahora desglosa crédito pendiente, usado pendiente, monto pendiente y total pendiente por mes de asignación.

## 2026-10-19

- **Saldo de operación:** los árboles de cancelaciones y no canceladas ahora permiten quitar y volver a agregar T. Cliente, Vendedor, Usuario y Sucursal, además de reordenarlas; Tiempo total permanece fijo y siempre debe quedar al menos una dimensión activa.
- **Saldo de operación · No canceladas:** se agregó un resumen mensual de promedio de días y monto pendiente, con el total del período seleccionado, antes de la tabla histórica por sucursal.
- **Saldo de operación:** la fecha de asignación ahora toma la última auditoría SIAC de `Asignación Unidad` cuando existe, para que las reasignaciones reinicien los días y el período de análisis.
- **Saldo de operación:** el saldo pendiente deja de descontar temporalmente el crédito bancario; ahora se calcula como total de venta menos señas y usado, también en No canceladas y en la exportación.

## 2026-10-14

- **Gestión de stock convencional · Rep. Siniestros:** se registró la ruta protegida `/gestion/convencional/rep-siniestros` en el router principal, restaurando el acceso a la vista ya implementada para usuarios con el permiso `repuestosSiniestros`.
- **Gestión de stock convencional · Rep. Siniestros:** se agregó el rol `repuestos`; junto con `superAdmin`, es el único habilitado para crear, editar, actualizar etapas o eliminar. Los demás usuarios con el módulo conservan acceso de consulta.
- **Gestión de stock convencional · Rep. Siniestros:** en el detalle de solo lectura, los estados de artículos ahora se representan con check o `-`, en lugar de checkboxes deshabilitados.
- **Gestión de stock convencional · Rep. Siniestros:** los casos permanecen visibles en Pedido, Arribado o Retirado hasta que sus artículos avancen a la siguiente etapa, evitando que desaparezcan al completar una etapa intermedia.
- **Gestión de stock convencional · Rep. Siniestros:** los retiros ahora se seleccionan y guardan por lote, requiriendo registrar el usuario de IntraNIC que retiró cada repuesto.

## 2026-10-13

- **Saldo de operación:** se agregó la columna editable `T. Cliente` para clasificar cada operación como Particular, Leasing, Reventa o Empresa. La clasificación comienza vacía, se conserva en el snapshot Mongo sin ser alterada por la sincronización SIAC y se incluye en el Excel exportado.
- **Saldo de operación:** los árboles de Cancelaciones y No canceladas ahora permiten ordenar T. Cliente, Vendedor, Usuario y Sucursal con controles compactos; la jerarquía elegida se conserva por navegador, se valida en la API y agrupa las operaciones sin tipo como `Sin clasificar`.
- **Saldo de operación:** el orden de dimensiones de ambos árboles ahora se ajusta mediante arrastrar y soltar.
- **Saldo de operación:** se agregó Licitación como tipo de cliente seleccionable y analizable.
- **Saldo de operación:** el cron ahora elimina snapshots activos cuando SIAC devuelve la operación sin fecha de asignación o deja de reportarla como asignada, evitando contabilizar operaciones sin unidad asignada.

## 2026-10-10

- **Cobros x Vendedor:** se agregó `/analisis/cobros-vendedor` con permiso independiente, autocomplete de vendedores desde tres caracteres y filtros mensuales.
- **Cobros x Vendedor:** la grilla consulta exclusivamente los snapshots Mongo conservados, incluye entregadas y canceladas, pagina de a 60 y muestra total, saldo y porcentaje pagado por operación.
- **Cobros x Vendedor:** la grilla ahora desglosa Total, `$ Anticipos` y Saldo, calculado como total menos anticipos; dejó de mostrar porcentaje pagado.
- **Cobros x Vendedor:** el total mostrado descuenta la bonificación de la operación antes de calcular el saldo pendiente.
- **Cobros x Vendedor:** la grilla ahora parte de las operaciones SIAC del vendedor y período, y calcula `$ Anticipos` con la suma histórica de recibos imputados por la misma relación usada en Tablero de cobranzas; ya no depende de la disponibilidad del snapshot Mongo.
- **Cobros x Vendedor:** el total ahora replica la fórmula SIAC `venta + gestoría - bonificación` antes de descontar los anticipos.
- **Cobros x Vendedor:** al cambiar de vendedor, mes, año o página se muestra un spinner hasta completar la consulta SIAC, sin conservar la grilla del período anterior.
- **Cobros x Vendedor:** se incorporó `$ Deudores varios`, tomado del importe SIAC aplicado a crédito/deudores, y el saldo ahora descuenta tanto anticipos como ese cobro.
- **Cobros x Vendedor:** se redujeron la tipografía, los encabezados y el espaciado de filas para hacer la grilla más compacta.
- **Cobros x Vendedor:** anticipos y deudores varios se agrupan ahora en la única columna `$ Cobrado`; el saldo se calcula contra ese acumulado.
- **Cobros x Vendedor:** se agregó la columna `$ Usado` proveniente de SIAC y el saldo ahora se resuelve como `Total - Cobrado - Usado`.
- **Cobros x Vendedor:** `$ Cobrado` ahora incorpora también los recibos de Deudores Varios registrados en cuenta corriente cuando cierran exactamente el pendiente facturado de la operación.
- **Cobros x Vendedor:** cada operación incorpora un acceso por ícono al detalle SIAC de valores, bonificación, recibos de anticipo, Deudores Varios, usado y crédito.
- **Cobros x Vendedor:** se habilitó la búsqueda excluyente por número exacto de operación, sin requerir vendedor ni período.

## 2026-10-09

- **Tablero de operaciones:** se incorporó la SPA móvil protegida en `/analisis/operaciones/movil`, con navegación mensual, actualización manual y rankings de operaciones por sucursal, modelo y vendedor.
- **Tablero de operaciones:** la vista de escritorio incorpora `Copiar link` para compartir el acceso móvil; el enlace conserva el control de sesión y abre el período vigente en el dispositivo receptor.
- **Tablero de operaciones:** `Copiar link` incorpora compatibilidad para despliegues internos por HTTP y navegadores donde no está disponible la Clipboard API.
- **Tablero de operaciones:** la SPA móvil se presenta sin navegación ni footer, e incorpora usados tomados y descuentos promedio de Preventas por modelo y sucursal.
- **Tablero de operaciones:** los descuentos promedio se integraron como columna en las tablas móviles por modelo y sucursal.
- **Tablero de operaciones:** la tabla móvil por vendedor incorpora el descuento promedio; las tablas muestran primero cantidad y luego descuento.
- **Rend. Gastos:** se corrigió la validación de importes positivos con dos decimales para que no rechace comprobantes válidos por la precisión interna de números decimales; los comprobantes pueden editarse antes de guardar la rendición.
- **Valorización de stock:** el resumen ahora detalla el importe valorizado de las unidades disponibles, reservadas, guardadas y del total, además de sus cantidades.
- **Saldo de operación:** la grilla incorpora el indicador `Fact.` para identificar con un icono las operaciones facturadas según la fecha SIAC sincronizada; además, se abreviaron los encabezados de días para ganar densidad.

## 2026-10-08

- **Tablero de cobranzas:** se agregó el gráfico de cobranzas semanales, calculado con la misma matriz diaria del período seleccionado.
- **Tablero de cobranzas:** se compactó la matriz diaria, se ocultó Divisas y el detalle por día incorpora un diálogo para consultar los recibos SIAC vinculados de cada operación.
- **Tablero de cobranzas:** se incorporó `/analisis/tablero-cobranzas` con permiso independiente, filtro mensual predeterminado en el mes actual y matriz diaria de 1 a 31.
- **Tablero de cobranzas:** la cobranza diaria se alimenta exclusivamente de los recibos SIAC imputados mediante `opera → salglo → movcajh`; conserva operaciones facturadas o entregadas y excluye vínculos inferidos por cliente, descripción o `mc_opera`.
- **Tablero de cobranzas:** al seleccionar un día, se muestra el detalle de las operaciones involucradas con cliente, modelo, versión y monto abonado en la fecha.
- **Tablero de cobranzas:** se eliminó la sección de pendientes de imputación; la matriz y el detalle usan la misma relación de recibos, por lo que sus totales son consistentes.
- **Navegación:** la portada autenticada incorpora la sección Herramientas, que agrupa Central de Deudores, Rend. Gastos y Minutas sin modificar sus rutas ni permisos.

## 2026-10-06

- **Saldo de operación:** las operaciones entregadas guardadas en Mongo permanecen visibles en tablero, filtros, resumen y Excel hasta cargar su fecha de cancelación; al completar ambos estados se ocultan sin consultar historial SQL.
- **Saldo de operación:** se agregó el filtro de entrega y el resaltado amarillo suave para entregadas aún no canceladas.
- **Saldo de operación:** la fecha de cancelación puede anularse desde el diálogo para corregir registros cargados por error.
- **Saldo de operación:** se reemplazó el acceso separado por un selector con `No entregadas` predeterminado y `Entregadas`, que muestra exclusivamente los snapshots Mongo entregados —incluidos los cancelados— para revisarlos y corregirlos.
- **Saldo de operación:** el acceso de exportación Excel ahora es cuadrado, verde y se alinea a la derecha de los filtros.
- **Saldo de operación:** el conteo pasó al inicio como `Operaciones`, y los accesos a análisis se compactaron y renombraron para acompañar la exportación.
- **Análisis de no canceladas:** incorpora operaciones entregadas sin fecha de cancelación en sus árboles, promedios y saldos pendientes.

## 2026-10-05

- Análisis de no canceladas: cada nodo del árbol y el indicador principal muestran ahora los días promedio junto con el monto pendiente acumulado para cancelar; se corrigió el cálculo Mongo para restar correctamente señas, usados y crédito.

## 2026-10-05

- Saldo de operación: los encabezados de la grilla ahora ordenan ascendente o descendente todas las operaciones filtradas, incluidos importes, fechas y días.

## 2026-10-05

- Análisis de saldos: se estabilizó el cambio de mes de ambos árboles; ECharts descarta las aristas previas antes de recibir una nueva estructura para evitar el error de renderizado `_edge`.

## 2026-10-05

- **Saldo de operación:** se incorporó el análisis de no canceladas, con promedios de días desde asignación, árbol por vendedor/usuario/sucursal y los mismos filtros anual, mensual y resumen por sucursal. Los accesos distinguen cancelación en verde y no canceladas en rojo.
- **Análisis de cancelación:** se conserva la respuesta previa durante los cambios de filtro para evitar pantallas vacías al seleccionar un mes.
- **Análisis de cancelación:** año y mes actuales quedan preseleccionados; se estabilizó el árbol al cambiar de período para evitar fallas de ECharts.

## 2026-10-05

- **Saldo de operación:** se agregó la búsqueda exacta por número de operación en la cabecera de la tabla, aplicable con Buscar o Enter.
- **Saldo de operación:** el indicador Crédito no facturado ahora suma exclusivamente operaciones SIAC no facturadas.
- **Saldo de operación:** la facturación del indicador Crédito se determina por `ope_fecfac` sincronizado desde SIAC, no por el estado físico de la operación.

## 2026-10-04

- **Saldo de operación:** se hizo compatible la lectura de filtros con respuestas de backend previas, evitando que la ausencia temporal de usuario/vendedor oculte sucursales y ubicaciones.

## 2026-10-04

- **Saldo de operación:** la columna Saldo ahora identifica en verde los valores en cero o negativos y en rojo los saldos positivos pendientes de cobro.
- **Saldo de operación:** se retiró la columna Estado de la tabla para priorizar densidad.

## 2026-10-04

- **Saldo de operación:** se unificaron filtros y saldos por modelo en una sola superficie compacta; se añadieron filtros por usuario efectivo y vendedor, y sección/ubicación pasaron a selects. Los nuevos filtros también aplican al resumen y Excel.

## 2026-10-04

- **Análisis de cancelación:** se agregó el filtro por año de asignación y la tabla anualizada ahora muestra el promedio general y el desglose mensual por sucursal.

## 2026-10-03

- **Análisis de cancelación:** se corrigió el alto efectivo del contenedor ECharts del árbol, que impedía su renderizado, y se compactó su superficie responsive.
- **Análisis de cancelación:** el árbol quedó fijo, sin zoom ni arrastre, y adapta su alto a la cantidad de vendedores visualizados.
- **Análisis de cancelación:** se reservaron márgenes para etiquetas y los nombres extensos ahora se dividen en líneas para evitar que los nodos sobresalgan del contenedor.
- **Análisis de cancelación:** se corrigió el renderizado de nombres multilínea de los nodos del árbol.
- **Análisis de cancelación:** se corrigió la composición de los nombres para que cada nodo conserve su etiqueta completa.

## 2026-10-02

### Saldo de operación

- Se corrigió el build de frontend retirando una ruta de Repuestos Siniestros cuyo componente no formaba parte del commit publicado.
- Se incorporó Análisis de cancelación: un árbol histórico Mongo de promedios por vendedor, usuario efectivo y sucursal, con promedio total y rangos visuales por tiempo.
- El análisis ahora permite filtrar el árbol por mes de asignación e incorpora una tabla comparativa de promedios históricos mensuales, además de un árbol más amplio e interactivo.
- Al guardar una cancelación se invalida el caché del análisis, evitando tener que recargar la página para ver el árbol actualizado.
- Se agregó la corrección local del usuario de operación mediante el catálogo SIAC habilitado sincronizado en Mongo; las correcciones no modifican SIAC ni son sobrescritas por el cron.
- Se retiró la etiqueta visual `local` de usuarios corregidos; la grilla muestra solo el usuario efectivo.
- El selector de usuario ahora busca en Mongo a partir de tres caracteres, evitando cargar el catálogo completo en el navegador.
- El autocomplete diferencia errores de API de una búsqueda sin coincidencias e incorpora reintento.
- La respuesta del tablero tolera temporalmente servidores que aún no informen los campos nuevos de usuario, evitando fallos de carga durante despliegues escalonados.
- El sincronizador quedó limitado al horario operativo: cada dos minutos entre las 07:00 y las 20:00 de Buenos Aires, sin ejecución nocturna ni sincronización inicial fuera de esa franja.
- Se reconstruyó el tablero sobre snapshots Mongo sincronizados desde SIAC.
- Se agregaron filtros por sucursal y ubicación, resumen, exportación Excel, fecha de cancelación con días calendario y permiso independiente.
- Las operaciones entregadas se conservan como historial en Mongo y se ocultan de ambas secciones.

## 2026-10-02

### Analisis

- Se retiró temporalmente el tablero Saldo de operación, sus rutas, permisos, endpoints, consultas, acciones, job heredado y el historial Mongo asociado para reemplazarlo por una nueva arquitectura de snapshot.

## 2026-10-01

### Analisis · Saldo de operacion

- Las cancelaciones ahora guardan de forma permanente la fecha de asignación de SIAC, la fecha de cancelación y los días calendario transcurridos. La fecha se confirma antes de guardar, puede corregirse desde Canceladas y no se admite si la operación no tiene asignación válida o si es anterior a ella.
- Canceladas incorpora las columnas F. Asignación, F. Cancelación y Días hasta cancelación; los registros históricos sin fecha permanecen visibles como pendientes de completar. Se retiró el retorno a Con saldo y la limpieza programada que eliminaba historiales al facturar.
- La exportación Excel incluye las fechas y los días de cancelación junto a la información existente.
- Se eliminó una consulta SQL duplicada por carga al obtener el total de registros dentro de la misma consulta paginada.
- Los filtros visibles, las cancelaciones y el resumen por modelo usan cachés breves e invalidadas al modificar una cancelación; además se dejó de consultar el catálogo de estados que la interfaz no usa, reduciendo consultas repetidas a SIAC y MongoDB.
- Marcar una operación como cancelada o con saldo actualiza la tabla y los totales en pantalla sin esperar una recarga completa; las demás páginas se refrescan al volver a utilizarlas.
- La tabla deja de esperar el cálculo global de saldos por modelo y los filtros: ambos se cargan en segundo plano, para mostrar la primera página apenas responde SIAC.
- Se agregó filtro por sucursal y su columna se muestra inmediatamente a la izquierda de Vendedor, tanto en la grilla como en la exportación Excel.
- Se ocultó Número de fábrica de la tabla para ganar densidad visual —sin quitarlo del Excel— y se compactaron los filtros e indicadores por modelo.
- Los filtros superiores se ordenaron como Sucursal, cantidad de registros, sección Con saldo/Canceladas y estados operativos; el contador se presenta en una sola línea.
- El listado ya no excluye operaciones facturadas; solo se excluyen las operaciones entregadas.
- La carga inicial evita el cruce costoso con movimientos de pedido cuando no se filtró por estado operativo; ese cruce se realiza únicamente al seleccionar una ubicación.
- El conteo total se desacopló de la primera página: la tabla se muestra sin esperar el recorrido completo y el contador se actualiza luego en segundo plano.
- Los filtros y saldos por modelo se difieren hasta mostrar la tabla; el resumen presenta un spinner mientras se calcula para no competir con la primera carga.
- Los cambios de estado operativo ahora cancelan las solicitudes de saldo, total y resumen que quedaron obsoletas; la búsqueda de ubicación usa la igualdad directa del interno para aprovechar índices de SQL Server.
- La primera página sin filtros pagina `csqUnidades` antes de resolver operación, modelo y sucursal, limitando esos cruces a las filas visibles.
- La misma paginación temprana se extendió a los filtros de ubicación y sucursal: los candidatos se acotan desde `movnped` u operaciones SIAC antes de armar el detalle de la tabla.
- El contador general sin filtros dejó de cruzar operación y sucursal, porque esos datos no intervienen en el total; se conserva la carga diferida de indicadores y tarjetas.
- Al iniciar el servidor se precalienta la primera página y los datos secundarios del tablero. La respuesta inicial, total y saldos por modelo usan cachés de 30 segundos e invalidación al modificar cancelaciones, eliminando la espera de la primera consulta fría de SQL.
- La tabla se ordena por saldo ascendente y el resumen incorpora tarjetas de Crédito y Usado, calculadas sobre todas las operaciones no canceladas y filtradas del tablero.
- Las tarjetas de Crédito y Usado también permanecen disponibles al consultar Canceladas, sin alterar su criterio de operaciones con saldo.

## 2026-09-26

### Gestion de stock convencional · Analisis de stock

- Se incorporaron los indicadores `Unidades + PED` y `M. stock negocio + PED` para diferenciar el stock físico de la proyección que incluye unidades pedidas.
- El indicador `M. stock negocio` ahora refleja exclusivamente las unidades físicas, manteniendo ambos cálculos visibles también en la impresión.

## 2026-09-24

### Stock Usados

- Stock disponible ahora muestra las observaciones de cada unidad directamente en una columna de la tabla.

## 2026-09-23

### Entregas

- La búsqueda de turnos por interno ahora consulta la agenda completa sin depender del día, sucursal ni del formato histórico del interno, y conserva el modal con el detalle de entrega encontrado.
- El resultado global se entrega aunque la sucursal encontrada no esté asignada al usuario, incluyendo internos históricos con ceros a la izquierda.
- El filtro Interno de Registros ahora consulta solo al confirmar con Buscar o Enter, eliminando las recargas por cada dígito ingresado.

## 2026-09-28

### Gestion de stock convencional · Rep. Siniestros
- Se incorporó el módulo independiente `Rep. Siniestros`, con permiso, acceso desde Inicio y Gestión Convencional, ruta protegida y endpoints propios.
- Permite validar internos 0 km, buscar y seleccionar una Nota de Pedido SIAC por número, visualizar sus coincidencias y artículos, y crear el caso en estado Pendiente.
- Los casos guardan una fotografía de la unidad, cabecera, artículos y auditoría; la creación y los cambios vuelven a validar SIAC, bloquean duplicados activos por interno y operación, y conservan la eliminación como un evento auditado.
- Se prepararon los campos de pedido, arribo y retiro por artículo para las próximas etapas, sin habilitar todavía esos cambios en la interfaz.
- La selección de Notas de Pedido muestra ahora el nombre de sucursal y cada caso pendiente incluye una vista de detalle con la unidad, cabecera y artículos persistidos.
- La respuesta de búsqueda conserva compatibilidad con servidores que todavía devuelven el código numérico de sucursal, evitando que se descarte toda la lista durante una actualización.
- El detalle permite ahora marcar o desmarcar individualmente cada repuesto como pedido, persistiendo el cambio y su auditoría.
- Se agregaron los checks individuales de Arribado y Retirado. El flujo exige Pedido → Arribado → Retirado y completa automáticamente el caso al retirar el último artículo.
- El listado incorpora los filtros Pendientes, Pedidos, Arribados y Retirados, y expone los conteos de cada etapa por nota.
- Las notas ahora pueden aparecer en varios filtros: cada vista lista únicamente los repuestos que están en esa etapa y muestra los porcentajes de progreso sobre el total.
- Se eliminó la columna de repuestos por etapa del listado para dedicar ese espacio al avance de Pedido, Arribado y Retirado.
- Los porcentajes de avance se calculan sobre los repuestos habilitados en la etapa anterior: los retiros se miden sobre los arribos y los arribos sobre los pedidos.
- La tabla muestra únicamente el avance de la etapa seleccionada, evitando mezclar las cuatro métricas en una misma fila.
- El filtro por interno dejó de recargar por cada dígito; aplica la búsqueda únicamente con el botón Buscar o al presionar Enter.
- Las notas dejan de mostrarse en una etapa cuando completan su avance en ella; por ejemplo, un Pedido `10/10` ya no aparece en el filtro Pedidos.

## 2026-09-17

### Comercial — Rend. Gastos

- Se incorporó el módulo universal y privado `Rend. Gastos` para registrar rendiciones de viaje, con detalle de comprobantes, saldo automático y consulta exclusiva del usuario creador.
- Se agregó el catálogo canónico de empresas por CUIT, que completa y protege el nombre ya registrado para normalizar futuras cargas.
- Se habilitó la exportación bajo demanda a PDF A4 con tabla de gastos, resumen de importes y espacio de firma para supervisor.
- La carga de cada gasto ahora se realiza mediante un diálogo, mientras el formulario principal conserva una tabla compacta de comprobantes agregados.
- Las empresas se registran al confirmar cada gasto en el diálogo y se recuperan automáticamente al completar su CUIT.
- Se unificó la dimensión de las acciones de detalle y el PDF ahora identifica al empleado y ordena los gastos de la fecha más antigua a la más reciente.
- El PDF de rendiciones incorpora el membrete institucional de Nippon Car, alineado al utilizado en las proformas.
- El membrete de rendiciones se simplificó a un banner gris claro, sin datos legales, para reducir consumo de tinta.

## 2026-09-17

### Gestion de stock convencional · Sol. cambio color
- El rechazo de solicitudes ahora se restringe exclusivamente a los roles Stock, Gerente y SuperAdmin.
- El rechazo se persiste mediante una actualización atómica, compatible con solicitudes existentes y con protección ante cambios simultáneos de estado.
- Los estados Pedida y Completada ahora también se actualizan de forma atómica, evitando fallas de auditoría para usuarios Stock y preservando su secuencia obligatoria.

## 2026-09-09

### Registro TestDrive · Comercial y Plan de ahorro
- Se ordenaron los registros por fecha de retiro descendente y se agregó el filtro por patente de la unidad.
- El listado incorpora las pestañas `Por ocurrir` y `Ocurridos`; abre en las reservas cuya fecha de devolución aún no pasó y separa el historial ya finalizado.

### Gestion de stock convencional · Prediccion de asignaciones
- Se incorporo el modulo independiente de Prediccion de asignaciones, con acceso por permiso, ruta y navegacion dentro de Gestion convencional.
- La consulta identifica operaciones 0 km activas, no facturadas y no entregadas, y propone la unidad disponible mas antigua de igual modelo, version y color cuando su ORDER es anterior al interno asignado.
- La vista presenta las coincidencias con operacion, unidades, versiones y colores para evaluar la re-asignacion sin modificar datos operativos.
- Junto a cada interno se informa su mes y ano de produccion, extraidos del ORDER en formato `MM/AAAA`.
- Un divisor vertical grueso separa visualmente los datos del stock actual de la posible re-asignacion.
- Se agregaron Cliente y Vendedor de la operacion al lado actual de la tabla.
- La tabla se compacto a tipografia de datos e incorpora la ubicacion operativa de ambos internos: Produccion, Furlong, Stock concesionario u otro estado disponible.
- La prediccion ahora normaliza las nueve prioridades de ubicacion y elige primero la unidad de mejor disponibilidad; una alternativa del mismo mes solo aparece cuando mejora la ubicacion del interno asignado.
- Las operaciones se ordenan por version asignada y luego por codigo de OP para mantener agrupadas las coincidencias comparables.
- La celda que define la prioridad de cada sugerencia se resalta en verde: ubicacion cuando mejora la disponibilidad, o mes de produccion cuando rota una unidad mas antigua.

## 2026-09-08

### Gestion de stock convencional · Sol. cambio color
- Se incorporo el modulo `Sol. cambio color` con permiso independiente, acceso desde Gestion Convencional y proteccion de API y ruta.
- Permite consultar internos 0 km, conservar su version y color de origen, seleccionar el destino desde los catalogos activos y editar el destino posteriormente.
- El listado permite filtrar solicitudes, marcar el pedido y la completitud en secuencia, y consultar un historial inmutable con usuario, fecha y valores anteriores/nuevos de cada accion.
- El acceso al modulo ahora tambien aparece en la portada, dentro de Gestion de stock convencional, cuando el permiso esta habilitado.
- Los checks de solicitud pedida y completada ahora solo pueden modificarse por usuarios con rol Stock o SuperAdmin.
- Se retiró el filtro redundante “Todas”; el listado inicial sigue mostrando todas las solicitudes y los filtros de estado se pueden activar o desactivar.
- Las solicitudes ahora admiten un segundo color de destino opcional y el campo persistente `Observaciones / N° OP.`, ambos visibles en la tabla y registrados en el historial.
- Se incorporó el rechazo final de solicitudes para roles Stock y SuperAdmin, con auditoría y bloqueo posterior de edición/estados.
- Las solicitudes ahora se bloquean para internos con chasis; la tabla alerta cuando un interno ya cargado adquiere chasis.
- La vista inicial de Sol. cambio color ahora abre directamente sobre solicitudes pendientes.
- El buscador de vendedores de Sol. cambio color requiere tres caracteres antes de filtrar, evitando renderizar el listado completo.
- El historial de solicitudes ahora usa un diálogo amplio y presenta los valores anteriores y nuevos como campos individuales y legibles.

## 2026-09-07

### Colores de unidades
- Se incorporó el catálogo independiente `Colores de unidades`, separado del catálogo de Preventas, para definir el color hexadecimal con selector y vista previa de cada unidad.
- Los badges de color de Convencional, Usados, Belgrano, LIESS, análisis, operaciones y Entregas ahora resuelven esa configuración centralizada y preservan un estilo neutro cuando no hay asignación.

### Auditoria de preset
- Se corrigio la navegacion de Stock Usados para usar explicitamente el preset comun.
- Se normalizaron superficies, radios, espaciado y sombreado heredados en los paneles de Patentamientos y Analisis de operaciones, vendedor, saldo y resumen.
- La escala de intensidad de la tabla comparativa de Patentamientos ahora usa tonos suaves y tokens semanticos, sin la paleta intensa heredada.
- Se corrigieron todos los hovers primarios locales detectados para conservar `bg-primary/90` y el contraste del texto.
- Se eliminaron los layouts no enrutados de Patentamientos, Transferencias y Stock Usados, junto con la variante de compatibilidad sin preset de `GlobalNavbar` y `BaseAppLayout`.

### Patentamientos
- La columna `%` de todas las tablas comparativas de Marcas, Hilux, SW4, C. Cross, Y. Cross, Yaris y Localidad ahora usa una escala relativa suave: menor participacion en rojo y mayor participacion en verde.
- Se aumento moderadamente la intensidad de esa escala para hacer mas evidente el peso relativo de cada fila.
- El treemap de `/analisis/patentamientos/dashboard/inscripcion-unidades` ahora ocupa toda el area disponible, sin padding interno.
- Se compacto la tabla consolidada por dealer: tipografia, encabezado y celdas reducen su altura sin cambiar datos ni columnas.

### Stock Convencional
- Se unifico la ubicacion del filtro de unidades en Disponible y Guardado con Reservado: ahora se muestra debajo del filtro de modelo y antes del detalle.
- Se incorporaron colores suaves consistentes por modelo en Operaciones anualizadas y Distribucion por modelo de `/stock/convencional/mis-operaciones`.

### Asignaciones
- Estado de recepcion ahora diferencia Recibido en verde suave y Pendiente en amarillo suave en su grafico, leyenda y tabla mensual; Pedido muestra un check solo para unidades solicitadas.
- Se aclararon los colores de estado y la tabla mensual ahora muestra solamente el check o reloj, sin etiquetas de texto visibles.

### Acciones primarias
- Se corrigio el hover de botones y badges primarios locales para conservar fondo oscuro y texto legible, en lugar de cambiar a un fondo claro.

### Gestion Convencional
- Se migraron Analisis de stock y Pend Fac al hero integrado y compacto del preset, eliminando fondos secundarios, radios grandes, tarjetas de resumen separadas y divisores gruesos heredados.
- Las celdas de conteo en cero de ambas matrices ahora se muestran vacias para priorizar los datos con unidades.

### Stock Usados
- Se alineo Stock Ingresos con No reparado: hero, filtros, tabla densa, badges, estados de carga/error y dialogo de observaciones ahora comparten el preset.

## 2026-09-05

### Stock Belgrano y navegacion
- Se compacto `GlobalNavbar` a la altura comun `min-h-14`, incluyendo la navegacion de Analisis de operaciones.
- Se aplico una paleta suave solicitada a `/analisis/operaciones-preventa`: barras azules y linea negra para usados anualizados, barras rojas para credito y lineas diferenciadas para descuentos por modelo y sucursal.
- Los cuatro graficos de operaciones preventa ahora resaltan la serie sobre la que se hace hover, atenuando las restantes sin afectar los demas graficos de la aplicacion.
- El resaltado seguro al hover se extendio al wrapper comun de ECharts, por lo que todos los graficos del proyecto enfatizan la serie activa sin perder color ni desaparecer.
- El wrapper ahora preserva el color base de cada serie durante `emphasis` y `blur`, corrigiendo la desaparicion de la barra o linea activa al hacer hover.
- Se compactaron los resumenes de `/analisis/operaciones-preventa`: tarjetas, etiquetas y metricas reducen padding y escala tipografica para aumentar la densidad visual.
- Usados anualizados muestra el valor sobre cada barra; los importes de usados y credito ahora se presentan en pesos argentinos con separadores locales y dos decimales en ejes y tooltips.
- Se alinearon los graficos de `/analisis/vendedor`: usados anualizados replica etiquetas, barras azules y linea negra; credito usa barras rojas, importes ARS y dos decimales; descuento promedio usa barra violeta y linea negra.
- El tooltip y eje de Descuento promedio en Vendedor ahora muestran porcentajes con dos decimales y formato local.
- Se compacto el resumen de Vendedor y el grafico anual ahora diferencia cada modelo con un color suave y muestra el total mensual sobre sus barras apiladas.
- Se corrigio la serie transparente de total mensual para que la etiqueta acumulada sea visible sobre cada barra apilada.
- Los graficos de descuento por modelo y sucursal de Operaciones Preventa ahora muestran porcentajes con dos decimales y formato local en tooltip y eje.
- Se alineo `/stock/belgrano/disponible` al patron de stock disponible: hero y resumen integrados, filtros compactos, tabla densa y badges uniformes de marca y color.
- Se unifico la marca de Inicio y todos los navbars mediante `AppBrand`: mismo bloque NIC, texto `IntraNIC`, dimensiones y posicion de inicio en cada modulo.
- Se incorporaron botones de accion reutilizables para eliminar, editar y ejecutar acciones operativas; las acciones de tablas se normalizaron al mismo formato compacto y semantico en todos los modulos.

## 2026-09-04

### Rutas por seccion
- Se reorganizaron las rutas del frontend para que cada seccion use su propio prefijo visible: `Sistema` bajo `/sistema`, `Comercial` bajo `/comercial`, `Plan de ahorro` bajo `/plan-ahorro` y `Stock de unidades` bajo `/stock`.
- Se movio `Act. Registros` al espacio de `Sistema` con la ruta `/sistema/registros` y se actualizaron los layouts y detecciones de navegacion que dependian de prefijos anteriores.

### Migracion de preset
- Se estabilizo el wrapper comun de ECharts: conserva una unica instancia por grafico, resuelve los tokens de paleta para SVG y desactiva los estados visuales de hover que volvían transparente la serie enfocada.
- Se retiraron las referencias activas a `recharts`, se eliminó la dependencia y se migraron los gráficos restantes de operaciones, asignaciones, patentamientos y transferencias al wrapper común de ECharts con la paleta `--chart-*`.
- Se normalizaron los residuos visuales detectados en `front/src`: no quedan clases cromáticas heredadas, valores hexadecimales, radios grandes heredados ni adaptadores de color del diseño anterior.
- Se unificaron los layouts base de Analisis, Entregas, Gestion Convencional, Belgrano, Calidad y Analisis de mercado con fondo `muted`, navegacion semantica, espaciado compacto y footer institucional.
- Se amplio el componente compartido de ECharts para soportar treemap y se agrego una utilidad que resuelve la paleta monocromatica desde los tokens `chart` del preset.
- Se ajusto TestDrive administrativo con dialogo, formulario, acciones y tabla compacta bajo los tokens semanticos del preset.
- Se compacto el flujo de Usuarios: listado de alta densidad, resumen de edición y formulario compartido para altas y cambios de datos.
- Se migraron los parámetros de Hot Alert y Envío de agenda a superficies compactas, campos semánticos y acciones del preset.
- Se extendió temporalmente la capa de compatibilidad del contexto `font-preset` para que los formularios de configuración que comparten markup heredado respeten los radios y acciones del preset durante la migración final de sus componentes.

### Valorizacion de stock convencional
- Se migraron `/convencional/stock/valorizacion` y `/convencional/stock/valorizacion/lista-precios` al preset compacto, con hero y resumen integrados, fondo `muted`, superficies semanticas y tablas de alta densidad.
- Se alinearon la edición por fila, los estados de precio y las acciones de importar, exportar y guardar a los tokens del preset, sin modificar la lógica de consulta, actualización ni archivos Excel.

### Plan de ahorro
- Se migraron el Registro TestDrive y su calendario mensual/semanal al preset compacto, incluyendo alta, edición, eliminación, modal y controles de agenda.
- Se ajustó `/gestion/plan-ahorro/promedios` con selector anual, resumen integrado y tabla sticky de alta densidad, retirando colores, gradientes y bordes heredados.

### Calidad
- Se migró `/calidad/ssi-ventas` al preset compacto, incluyendo listado, importación CSV, filtros por estado, paginación y estados de carga y error.
- Se unificaron los diálogos de gestión de encuesta y asignación de ADM: campos, historial, acciones y estados usan superficies y tokens semánticos, sin cards anidadas ni colores heredados.

### Entregas
- Se actualizaron Agenda de entrega y Pendientes de turnar con heroes compactos, filtros semánticos, acciones consistentes y tablas de alta densidad.
- La búsqueda por interno conserva la consulta global y presenta en un diálogo el turno encontrado con sucursal, fecha y hora, o el estado `turno sin asignar`.

### Minutas
- Se migraron el listado, alta, edición, detalle y gestor de grupos de difusión al preset, con fondo unificado, superficies compactas, tablas densas y diálogos semánticos.
- Se consolidó el formulario en una única superficie con divisores y se alinearon selectores de participantes, grupos y editor enriquecido a los tokens del preset.

## 2026-09-03

### Preventas
- Se migro `/gestion/convencional/preventas/resumen` al preset con resumen unificado, fondo `muted` y tablas de alta densidad sin estilos heredados.

### Gestion personal
- Se migraron `/convencional/mis-reservas` y `/convencional/mi-lista-espera` al preset con superficies unificadas, tablas compactas, badges de color de ancho consistente y dialogo de cliente alineado a los tokens semanticos.

### Stock usados
- Se migraron `/usados/stock/disponible`, `/usados/stock/reservado` y `/usados/stock/guardado` al preset con heroes integrados, filtros y tablas compactas, badges de color unificados y dialogos semanticos.
- Se actualizo el layout de Usados con el fondo, navbar y footer institucional del preset.
- `/usados/mis-operaciones` utiliza el mismo componente de operaciones con ECharts, superficies compactas y tokens semanticos del preset.

### Stock LIESS
- Se migraron `/liess/stock/nuevos` y `/liess/stock/usados` al preset con resumen integrado, filtros compactos, tablas densas, navbar y footer institucionales.

### Preventas y administracion
- Se ajustaron Preventas, Lista previa, Facturas de anticipo y Proformas al preset compacto, con encabezados integrados, controles semanticos y tablas de alta densidad.
- Se actualizaron los formularios y dialogos de Preventas y Nueva proforma para usar los bordes, fondos y acciones del nuevo sistema visual.
- Se compacto Nueva proforma eliminando cards por unidad y se migro el detalle de proforma al preset con resumen integrado y tabla de alta densidad.
- Se unifico el ancho de Señores, Cliente y CUIT en el formulario de Nueva proforma.

### Stock convencional
- Se migro `/convencional/stock/disponible` al preset con navbar, footer y fondo unificados, hero y resumen en una unica superficie, filtros compactos y tabla de alta densidad.
- Se conservaron exclusivamente los colores que representan datos operativos de la unidad y alertas de reserva.
- Se migraron `/convencional/stock/reservado` y `/convencional/stock/guardado` con el mismo esquema visual, incluyendo tablas compactas y resumen integrado.
- Se unifico la fila de filtros de modelo en las tres vistas de stock convencional, con desplazamiento horizontal en pantallas angostas.
- Se unifico el ancho y la alineacion de los badges de color en las tres tablas de stock convencional.

### Inicio
- Se migro `/` al preset con una portada compacta, accesos por modulo bajo tokens semanticos, header simplificado y footer institucional.
- Se separaron los accesos de cada modulo para recuperar la lectura de botones independientes, sin fondos de relleno ni huecos visuales.
- Se establecio `bg-muted` como fondo global de las vistas migradas para distinguir las superficies `bg-card` sin incorporar tonos fijos.
- Se cubrieron las vistas migradas que no heredan `BaseAppLayout` y Plan de negocio, evitando excepciones de fondo dentro de los modulos existentes.

### Acceso
- Se migro `/login` al preset: superficie unica compacta, tipografia Nunito Sans, controles semanticos, fondo unificado y footer institucional.

### Configuracion administrativa
- Se alinearon los dialogos de colores, versiones y plan de negocio con los tokens del preset: paneles, controles, acciones y pies compactos, sin colores hexadecimales ni utilidades visuales heredadas.

## 2026-09-03

### Mis operaciones
- Se reemplazaron los graficos de `/convencional/mis-operaciones` por ECharts con renderizado SVG y paleta resuelta desde los tokens del preset.
- Se migro la vista completa al preset compacto: fondo, superficies, filtros, indicadores, tabla y estados sin clases ni colores del diseno anterior.

### Sistema de diseno
- Se inicializo shadcn/ui para Vite con el preset `b1D0dvg8`, aliases para componentes y la utilidad compartida `cn`.
- Se agregaron los tokens de color, radio y modo oscuro para que los nuevos componentes shadcn adopten el nuevo sistema visual sin modificar las vistas existentes.
- Se actualizo Tailwind CSS a la version 4 para usar los componentes generados por el preset de shadcn/ui.
- Se incorporo Nunito Sans para las vistas migradas al preset.

### Plan de negocio
- Se rediseño `/gestion/convencional/plan-negocio` con shadcn/ui, indicadores anuales y una grilla mensual con el mes actual destacado.
- Se redujo el espaciado de la vista para concentrar mas informacion en pantalla.
- Se unificaron el encabezado y los indicadores del resumen anual en una sola card.
- Se elimino el contenedor de la tabla para que la grilla ocupe todo el ancho disponible.
- Se resaltan en verde los avances iguales o superiores al 100%.

### Vistas operativas
- Se normalizaron las rutas de Colores, Versiones y Pedido mensual bajo `/admin/configuracion`, y se redujo el padding de sus tablas y tabs al preset.
- Se movieron los catalogos de Colores y Versiones a AdminLayout y se compactaron sus resumenes, tablas y dialogos junto con Plan de negocio administrativo y Pedido mensual.
- Se compactaron las filas, encabezados y badges de la tabla de Promedio convencional para mostrar mas registros en pantalla.
- Se unifico el fondo global de Reventas y Stock Usados al activar el layout del preset en el modulo de administracion.
- Se unificaron los filtros de Reventas y Stock Usados con una unica especificacion de espaciado, dimensiones y estados del preset.
- Se migraron No reparado, Pendiente de documentacion e Ingresos de Stock Usados al preset, con navbar, footer, heroes integrados y filtros compactos.
- Se rediseño Mi Perfil con el preset compacto: navbar y footer semánticos, hero con resumen integrado y datos sin cards anidadas.
- Se simplificaron los datos principales y el cambio de contraseña de Mi Perfil para eliminar divisores verticales y contenedores redundantes.
- Se adapto el navbar y footer exclusivos de Administracion al preset, con la leyenda de uso interno y autoria solicitadas.
- Se adaptaron los flujos de creación y edición de usuarios, incluido el formulario compartido y sus estados de carga, al preset compacto.
- Se simplifico el bloque de módulos del formulario de usuarios para eliminar cards anidadas y reducir el espaciado.
- Se migraron Usuarios, Configuración, TestDrive y Registros al preset visual compacto, con superficies, bordes y tipografía semánticos.
- Se integro el detalle de cheques rechazados en el panel de Titular de Central de Deudores para eliminar su fila independiente.
- Se alineo toda la vista Central de Deudores con los tokens del preset, incluidos sus estados de riesgo, paneles y detalles.
- Se adaptaron Reventas pendientes, Central de Deudores y Promedio convencional al sistema visual shadcn, con encabezados compactos que unifican filtros y resúmenes.
- Se mejoraron los indicadores de antigüedad de Reventas pendientes con cantidades centradas y de mayor tamaño.
- Se organizo el resumen por modelo en una sola fila desplazable para eliminar espacios vacios.
- Se unificaron los bordes, radios y colores de Reventas pendientes con los tokens del preset shadcn.

## 2026-09-03

### Agenda de entregas
- Se incorporo la busqueda global de turnos por interno, sin depender del dia ni de la sucursal seleccionados en la agenda.
- El resultado ahora informa en forma destacada la sucursal, fecha y hora de entrega, y permite abrir directamente esa agenda diaria.

## 2026-08-07

### Analisis de descuentos
- Se ajusto `/analisis/vendedor` para calcular descuentos promedio solo con operaciones que tienen bonificacion efectiva.
- Se ajusto `/analisis/operaciones-preventa` para calcular `PROM DESC.`, `Descuento Por Mes` y `Descuento Anual Sucursal` solo con operaciones bonificadas.
- Se alineo `/convencional/mis-operaciones` para que el resumen de descuentos use exclusivamente operaciones con bonificacion.
- Se agrego la columna `Cliente` en las tablas de operaciones encontradas de `/analisis/vendedor` y `/analisis/operaciones-preventa`.
- Se agrego el vendedor de la operacion en el dialogo de forma de pago de `/analisis/operaciones-preventa`.

## 2026-08-06

### Modulo Valorizacion
- Se agrego el modulo `Valorizacion` dentro de `Convencional > Stock de unidades`.
- Se incorporo control de acceso por `modules.valorizacion` y su documentacion funcional.
- Se creo la vista principal con resumen por modelo, columna `$ Valorizacion` y fila totalizadora.
- Se agrego la vista `Lista de precios` para administrar precios vigentes por version.
- Se implemento persistencia propia de precios de valorizacion sin historial.
- Se agregaron endpoints para listar, guardar, exportar e importar precios por version.
- Se habilito exportacion e importacion Excel para carga masiva de precios.
- La valorizacion ahora consolida stock por modelo a partir de precios vigentes por version.
