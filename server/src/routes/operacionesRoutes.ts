import { Router, type NextFunction, type Request, type Response } from "express";
import multer from "multer";
import { authenticate } from "../middleware/authenticate";
import { OperacionesController } from "../controllers/OperacionesController";
import { authorizeModules } from "../middleware/authorizeModules";
import { SaldoOperacionSnapshotController } from "../controllers/SaldoOperacionSnapshotController";

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { files: 1, fileSize: 10 * 1024 * 1024 } });
const singleExcelUpload = (req: Request, res: Response, next: NextFunction) => {
  upload.single("file")(req, res, (error) => {
    if (!error) return next();
    const message = error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE"
      ? "El archivo supera el límite permitido de 10 MB"
      : "No se pudo recibir el archivo seleccionado";
    return res.status(400).json({ message });
  });
};

router.use(authenticate);
router.get("/dashboard-salon", authorizeModules("dashboardSalon"), OperacionesController.getDashboardSalon);
router.get("/dashboard-administracion/cobranzas", authorizeModules("dashboardAdministracion"), SaldoOperacionSnapshotController.dashboardAdministracionCobranzas);
router.get("/dashboard-administracion", authorizeModules("dashboardAdministracion"), SaldoOperacionSnapshotController.dashboardAdministracion);
router.get("/dashboard", authorizeModules("operaciones"), OperacionesController.getDashboard);
router.get(
  "/dashboard/movil/resumen",
  authorizeModules("operaciones"),
  OperacionesController.getDashboardMovilResumen,
);
router.get(
  "/analisis-vendedor/filtros",
  authorizeModules("analisisVendedor"),
  OperacionesController.getAnalisisVendedorFilters,
);
router.get(
  "/analisis-vendedor",
  authorizeModules("analisisVendedor"),
  OperacionesController.getAnalisisVendedor,
);
router.get(
  "/analisis-preventa",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventa,
);
router.get(
  "/analisis-preventa/descuento-mensual",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventaDescuentoMensual,
);
router.get(
  "/analisis-preventa/resumen-financiacion",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventaResumenFinanciacion,
);
router.get(
  "/analisis-preventa/usados-mensual",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventaUsadosMensual,
);
router.get(
  "/analisis-preventa/credito-mensual",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventaCreditoMensual,
);
router.patch(
  "/analisis-preventa/:numero/bono-tasa",
  authorizeModules("analisisOperaciones"),
  OperacionesController.updateAnalisisPreventaBonoTasa,
);
router.get(
  "/analisis-preventa/:numero/forma-pago",
  authorizeModules("analisisOperaciones"),
  OperacionesController.getAnalisisPreventaFormaPago,
);
router.get("/saldo-operacion/filtros", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.filters);
router.get("/saldo-operacion/sincronizacion", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.syncStatus);
router.post("/saldo-operacion/sincronizar", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.runSync);
router.get("/cobros-vendedor/vendedores", authorizeModules("cobrosVendedor"), SaldoOperacionSnapshotController.searchVendedoresCobros);
router.get("/cobros-vendedor/:codigoOperacion/detalle", authorizeModules("cobrosVendedor"), SaldoOperacionSnapshotController.detailCobrosVendedor);
router.get("/cobros-vendedor", authorizeModules("cobrosVendedor"), SaldoOperacionSnapshotController.listCobrosVendedor);
router.get("/saldo-operacion/usuarios", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.listUsuariosOperacion);
router.get("/saldo-operacion/resumen", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.summary);
router.get("/saldo-operacion/analisis-cancelacion", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.cancelacionAnalysis);
router.get("/saldo-operacion/analisis-no-canceladas", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.noCanceladasAnalysis);
router.get("/saldo-operacion/analisis-no-canceladas/detalle", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.noCanceladasAnalysisDetail);
router.get("/saldo-operacion/resumen-export", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.exportResumen);
router.get("/saldo-operacion/export", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.export);
router.post("/saldo-operacion/creditos-liquidados/importar", authorizeModules("saldoOperacion"), singleExcelUpload, SaldoOperacionSnapshotController.importCreditosLiquidados);
router.get("/saldo-operacion", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.list);
router.patch("/saldo-operacion/:codigoOperacion/cancelacion", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.updateFechaCancelacion);
router.patch("/saldo-operacion/:codigoOperacion/usuario-operacion", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.updateUsuarioOperacion);
router.patch("/saldo-operacion/:codigoOperacion/tipo-cliente", authorizeModules("saldoOperacion"), SaldoOperacionSnapshotController.updateTipoCliente);
export default router;
