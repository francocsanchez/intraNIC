from pathlib import Path
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "Manual de entrega IntraNIC.docx"

doc = Document()
section = doc.sections[0]
section.top_margin = Cm(2.2)
section.bottom_margin = Cm(2)
section.left_margin = Cm(2.2)
section.right_margin = Cm(2.2)

styles = doc.styles
styles["Normal"].font.name = "Aptos"
styles["Normal"]._element.rPr.rFonts.set(qn("w:ascii"), "Aptos")
styles["Normal"]._element.rPr.rFonts.set(qn("w:hAnsi"), "Aptos")
styles["Normal"].font.size = Pt(10.5)
styles["Normal"].paragraph_format.space_after = Pt(6)

for name, size in [("Title", 24), ("Heading 1", 16), ("Heading 2", 12)]:
    style = styles[name]
    style.font.name = "Aptos"
    style._element.rPr.rFonts.set(qn("w:ascii"), "Aptos")
    style._element.rPr.rFonts.set(qn("w:hAnsi"), "Aptos")
    style.font.size = Pt(size)
    style.font.color.rgb = RGBColor(0, 0, 0)

def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)

def set_cell_text(cell, value, bold=False, color=None):
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    r = p.add_run(value)
    r.bold = bold
    if color:
        r.font.color.rgb = RGBColor(*color)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER

def table(headers, rows, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = "Table Grid"
    t.autofit = False
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        shade(c, "1F4E78")
        set_cell_text(c, h, True, (255, 255, 255))
        if widths:
            c.width = Cm(widths[i])
    for row_index, row in enumerate(rows):
        cells = t.add_row().cells
        for i, value in enumerate(row):
            if row_index % 2:
                shade(cells[i], "F3F6F8")
            set_cell_text(cells[i], value)
            if widths:
                cells[i].width = Cm(widths[i])
    doc.add_paragraph()
    return t

title = doc.add_paragraph(style="Title")
title.alignment = WD_ALIGN_PARAGRAPH.LEFT
title.add_run("Manual de entrega y continuidad de IntraNIC")
sub = doc.add_paragraph()
sub.add_run("Documentación técnica y operativa para NIPPON CAR S.R.L. y LIESS S.A.S.").bold = True
doc.add_paragraph("Preparado el 27 de noviembre de 2026. Este documento acompaña la entrega de código fuente, infraestructura, información operativa y control de continuidad previstos en el acuerdo de prestación de servicios.")
doc.add_paragraph("No incluye contraseñas, tokens, certificados, datos personales ni exportaciones productivas. Dichos elementos se transfieren mediante canal seguro y se registran en el acta de recepción.")

doc.add_heading("1 Propósito y alcance", level=1)
doc.add_paragraph("IntraNIC centraliza gestión operativa, comercial y administrativa para el grupo económico. La entrega contempla el código fuente de frontend y backend, definiciones de despliegue, documentación de permisos, inventario técnico y pautas de operación, seguridad, backup y recuperación.")
table(
    ["Área", "Capacidades"],
    [
        ("Stock y gestión", "Stock convencional, usados, Belgrano y LIESS; reservas, asignaciones, pedidos y análisis."),
        ("Comercial", "Preventas, proformas, minutas, test drives, rendiciones y reportes."),
        ("Operaciones", "Saldos, cobranzas, dashboards, patentamientos y transferencias."),
        ("Entregas", "Agenda, turnos, sucursales y registros."),
        ("Talleres", "Talleres y presupuestos de usados, dashboard y reparaciones LIESS."),
        ("Administración", "Usuarios, permisos, configuraciones, catálogos, links, facturas y reventas."),
    ],
    [4.2, 12.2],
)

doc.add_heading("2 Arquitectura", level=1)
doc.add_paragraph("El frontend es una SPA construida con React 19, TypeScript, Vite y Tailwind CSS. El backend es una API REST en Express 5 y TypeScript. La persistencia propia opera en MongoDB; SQL Server NIC y LIESS proveen información e integraciones operativas. SMTP y SFTP completan los servicios externos.")
table(
    ["Capa", "Responsabilidad"],
    [
        ("Frontend", "Interfaz web; consume la API mediante VITE_API_URL."),
        ("Backend", "Autenticación JWT, autorización, reglas de negocio y endpoints /api."),
        ("MongoDB", "Usuarios, configuraciones, entidades propias, snapshots y auditorías."),
        ("SQL Server", "Consultas operativas de NIC y LIESS."),
        ("Contenedores", "Node 20 Alpine para API y Nginx para frontend."),
    ],
    [4.2, 12.2],
)

doc.add_heading("3 Instalación y despliegue", level=1)
doc.add_paragraph("Para desarrollo se requiere Node.js 20, npm, acceso a MongoDB y a las bases SQL necesarias. Las plantillas server/.env.example y front/.env.example enumeran la configuración requerida: aplicación, JWT, MongoDB, SQL NIC, SQL LIESS, SMTP y SFTP.")
doc.add_paragraph("Nunca deben registrarse valores reales de estas variables en Git, en documentos o en capturas. Los secretos se administran en el canal o gestor definido por las contratantes.")
doc.add_paragraph("El despliegue de referencia usa docker-compose.yml con intranic-backend (puerto host 4003 hacia 4002) e intranic-frontend (puerto host 8080). Se recomienda publicar imágenes con un tag identificable, comprobar healthchecks, login y jobs, y anotar commit, fecha y responsable.")

doc.add_heading("4 Acceso y operación funcional", level=1)
doc.add_paragraph("La aplicación usa JWT. Un módulo se habilita con modules = 1; roles complementan acciones específicas y superAdmin conserva acceso total. REGLAS_ACCESO.md es la fuente de verdad de permisos.")
table(
    ["Sección", "Módulos representativos"],
    [
        ("Stock", "Convencional, Valorización, Usados y Belgrano."),
        ("LIESS", "LIESS, Saldo de operación y Reparaciones."),
        ("Comercial", "Preventas, Proformas, TestDrive Comercial y Minutas."),
        ("Análisis", "Operaciones, dashboards, saldos, cobranzas, promedio, patentamientos y transferencias."),
        ("Sistema", "Usuarios, configuración, links, TestDrive y actualización de registros."),
        ("Kinto y licitaciones", "Flota, matafuegos, multas, NPS Share y licitaciones."),
    ],
    [4.2, 12.2],
)
doc.add_paragraph("El formulario público /test-drive registra reservas sin autenticación y no duplica DNI. Los tableros de saldo consultan snapshots Mongo, no SQL directamente. En entregas, el selector de hora es nativo. Talleres y reparaciones mantienen los ámbitos de usados y LIESS separados.")

doc.add_heading("5 Operación y continuidad", level=1)
table(
    ["Proceso", "Programación observada"],
    [
        ("Saldo de operación NIC", "Cada 2 minutos, de 07:00 a 20:00, Buenos Aires."),
        ("Saldo de operación LIESS", "Cada 2 minutos, de 07:00 a 20:00, Buenos Aires."),
        ("Agenda de entrega", "Diario a las 20:00, Buenos Aires."),
        ("Importaciones", "Facturas, patentamientos, transferencias, dealers y VIN/chasis inician con el backend."),
    ],
    [6.2, 10.2],
)
doc.add_paragraph("En la operación diaria, verificar frontend, API, healthchecks, logs y monitor de jobs. Ante una falla, determinar si afecta frontend, API, MongoDB, SQL, red, secreto o proveedor; contener el impacto, comunicar a los responsables y registrar la resolución. Si una versión originó el problema, volver a una imagen identificada previamente validada.")

doc.add_heading("6 Seguridad, respaldos y recuperación", level=1)
doc.add_paragraph("Mantener repositorio privado, accesos nominales y mínimo privilegio. Rotar secretos ante cambios de responsables o incidentes. Limitar conectividad del backend a los servicios requeridos y no copiar datos productivos a entornos de prueba sin autorización.")
table(
    ["Activo", "Control mínimo"],
    [
        ("MongoDB", "Backups cifrados y restauración aislada periódica."),
        ("Código", "Repositorio privado, protección de ramas y copia administrativa."),
        ("Secretos", "Gestor de secretos con control de acceso e historial."),
        ("Imágenes", "Registry con tags identificables y capacidad de rollback."),
        ("Archivos", "Respaldo de origen y configuración SFTP con trazabilidad."),
    ],
    [4.2, 12.2],
)

doc.add_heading("7 Transferencia y aceptación", level=1)
doc.add_paragraph("La transferencia debe incluir control administrativo del repositorio, registry, hosting, DNS, certificados, MongoDB, accesos SQL, SMTP, SFTP y monitoreo. Las claves se entregan por un canal seguro y no deben escribirse en el acta ni en esta documentación.")
checklist = [
    "Acceso administrativo al repositorio privado de la organización receptora.",
    "Código, scripts, infraestructura y documentación disponibles.",
    "Commit/tag e imágenes identificados.",
    "Secretos inventariados y transferidos de manera segura.",
    "Responsables y procedimiento de backups definidos.",
    "Prueba de humo de healthcheck, login y módulo autorizado completada.",
    "Monitor de jobs y calendario de sincronización revisados.",
    "Licencias de terceros revisadas.",
]
for item in checklist:
    p = doc.add_paragraph(style="Normal")
    p.paragraph_format.left_indent = Cm(0.4)
    p.add_run("☐ ").bold = True
    p.add_run(item)

doc.add_paragraph()
doc.add_paragraph("Documentos asociados: README.md, REGLAS_ACCESO.md, AGENTS.md, CHANGELOG.md, docs/INFOAUTO_API.md y los seis documentos del paquete docs/entrega-contrato/.")

doc.add_heading("8 Registro de variables y claves", level=1)
doc.add_paragraph("Complete los siguientes campos solo en una copia cifrada o dentro del gestor de secretos aprobado. Se recomienda consignar la referencia segura, responsable y fecha de verificación, no el secreto literal.")
table(
    ["Variable", "Valor o referencia segura", "Responsable", "Verificado"],
    [
        ("VITE_API_URL", "", "", ""),
        ("PORT / NODE_ENV", "", "", ""),
        ("FRONTEND_URL_NIC", "", "", ""),
        ("JWT_SECRET", "", "", ""),
        ("DATABASE_MONGO", "", "", ""),
        ("DBHOST_NIC / DBPORT_NIC / DATABASE_NIC", "", "", ""),
        ("DBUSER_NIC / DBPASS_NIC", "", "", ""),
        ("DBHOST_LIESS / DBPORT_LIESS / DATABASE_LIESS", "", "", ""),
        ("DBUSER_LIESS / DBPASS_LIESS", "", "", ""),
        ("SMTP_HOST / SMTP_PORT / SMTP_SECURE", "", "", ""),
        ("SMTP_USER / SMTP_PASS / SMTP_FROM_EMAIL", "", "", ""),
        ("SFTP_HOST / SFTP_PORT / SFTP_REMOTE_PATH", "", "", ""),
        ("SFTP_USER / SFTP_PASSWORD", "", "", ""),
    ],
    [5.5, 5.2, 3.1, 2.6],
)
doc.add_paragraph("Completar también los accesos a repositorio, registro de imágenes, hosting, DNS, certificados TLS, backup de MongoDB, monitor de jobs y Swagger autenticado de InfoAuto. El detalle por variable se encuentra en 07_REGISTRO_DE_VARIABLES_Y_CLAVES.md.")

footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
footer.add_run("IntraNIC · Manual de entrega y continuidad").font.size = Pt(8)

doc.core_properties.title = "Manual de entrega y continuidad de IntraNIC"
doc.core_properties.author = "IntraNIC"
doc.save(OUT)
print(OUT)
