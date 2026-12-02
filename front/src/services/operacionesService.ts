import api from "@/libs/axios";
import {
  analisisVendedorFiltersResponseSchema,
  analisisVendedorResponseSchema,
  analisisOperacionesPreventaCreditoMensualResponseSchema,
  analisisOperacionesPreventaDescuentoMensualResponseSchema,
  analisisOperacionesPreventaFormaPagoResponseSchema,
  analisisOperacionesPreventaMovilResumenResponseSchema,
  analisisOperacionesPreventaResumenFinanciacionResponseSchema,
  analisisOperacionesPreventaResponseSchema,
  operacionesDashboardResponseSchema,
  type AnalisisVendedorFiltersResponse,
  type AnalisisVendedorResponse,
  type AnalisisOperacionesPreventaCreditoMensualResponse,
  type AnalisisOperacionesPreventaDescuentoMensualResponse,
  type AnalisisOperacionesPreventaFormaPagoResponse,
  type AnalisisOperacionesPreventaMovilResumenResponse,
  type AnalisisOperacionesPreventaResumenFinanciacionResponse,
  type AnalisisOperacionesPreventaResponse,
  type AnalisisOperacionesPreventaItem,
  type AnalisisOperacionesPreventaUsadosMensualResponse,
  type OperacionesDashboardResponse,
  analisisOperacionesPreventaUsadosMensualResponseSchema,
  saldoOperacionSnapshotFiltersResponseSchema,
  saldoOperacionSnapshotListResponseSchema,
  saldoOperacionSnapshotSummaryResponseSchema,
  saldoOperacionSnapshotUpdateResponseSchema,
  saldoOperacionCancelacionAnalysisResponseSchema,
  type SaldoOperacionCancelacionAnalysisResponse,
  saldoOperacionNoCanceladasDetailResponseSchema,
  type SaldoOperacionNoCanceladasDetailResponse,
  dashboardAdministracionResponseSchema,
  type DashboardAdministracionResponse,
  saldoOperacionUsuariosResponseSchema,
  cobrosVendedorOptionsResponseSchema,
  cobrosVendedorListResponseSchema,
  cobrosVendedorDetalleResponseSchema,
  type CobrosVendedorListResponse,
  type CobrosVendedorDetalleResponse,
  type CobrosVendedorOption,
  type SaldoOperacionSnapshotFiltersResponse,
  type SaldoOperacionSnapshotListResponse,
  type SaldoOperacionSnapshotSummaryResponse,
  saldoOperacionCreditoImportResponseSchema,
  type SaldoOperacionCreditoImportResponse,
  type SaldoOperacionUsuario,
  tableroCobranzasDiarioResponseSchema,
  dashboardAdministracionCobranzasResponseSchema,
  tableroCobranzasDetalleDiarioResponseSchema,
  tableroCobranzasRecibosOperacionResponseSchema,
  dashboardSalonResponseSchema,
  type DashboardAdministracionCobranzasResponse,
  type TableroCobranzasDetalleDiarioResponse,
  type TableroCobranzasDiarioResponse,
  type TableroCobranzasRecibosOperacionResponse,
} from "@/types/index";
import { isAxiosError } from "axios";

type OperacionesDashboardParams = {
  anios: number[];
  meses?: number[];
  sucursales?: string[];
  modelos?: string[];
  dias?: number[];
};

type AnalisisOperacionesPreventaParams = {
  anio: number;
  mes: number;
};

type AnalisisVendedorParams = {
  anio: number;
  vendedor?: number | null;
};

export type SaldoOperacionSnapshotSortKey = "codigoOperacion" | "clienteNombre" | "tipoCliente" | "sucursal" | "vendedor" | "nombreUsuarioOperacion" | "modeloGeneral" | "version" | "ubicacion" | "fechaAsignacion" | "diasAsignada" | "fechaCancelacion" | "diasHastaCancelacion" | "creditoEstado" | "saldo";
export type SaldoOperacionTipoCliente = "Particular" | "Leasing" | "Reventa" | "Empresa" | "Licitación";
export type SaldoOperacionAnalysisDimension = "tipoCliente" | "vendedor" | "usuario" | "sucursal";
export type SaldoOperacionSnapshotParams = { section?: "conSaldo" | "canceladas"; entrega?: "entregadas" | "sin-entregar"; sucursal?: string; ubicacion?: string; usuario?: string; vendedor?: string; operacion?: string; page?: number; limit?: number; sortKey?: SaldoOperacionSnapshotSortKey; sortDirection?: "asc" | "desc" };

export async function getTableroCobranzasDiario(
  params: { anio: number; mes: number },
  signal?: AbortSignal,
): Promise<TableroCobranzasDiarioResponse> {
  try {
    const { data } = await api.get("/cobranzas/diario", { params, signal });
    const parsed = tableroCobranzasDiarioResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta del tablero de cobranzas no tiene el formato esperado");
    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener la cobranza diaria"));
  }
}

export async function getTableroCobranzasDetalleDiario(
  params: { anio: number; mes: number; dia: number },
  signal?: AbortSignal,
): Promise<TableroCobranzasDetalleDiarioResponse> {
  try {
    const { data } = await api.get("/cobranzas/diario/detalle", { params, signal });
    const parsed = tableroCobranzasDetalleDiarioResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("El detalle diario de cobranzas no tiene el formato esperado");
    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el detalle diario de cobranzas"));
  }
}

export async function getTableroCobranzasRecibosOperacion(
  operacion: number,
  signal?: AbortSignal,
): Promise<TableroCobranzasRecibosOperacionResponse> {
  try {
    const { data } = await api.get(`/cobranzas/operaciones/${operacion}/recibos`, { signal });
    const parsed = tableroCobranzasRecibosOperacionResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("Los recibos de la operación no tienen el formato esperado");
    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener los recibos de la operación"));
  }
}


const getErrorMessage = (error: unknown, fallback: string) => {
  if (isAxiosError(error)) {
    return error.response?.data?.error || error.response?.data?.message || error.message || fallback;
  }

  return fallback;
};

export async function getSaldoOperacionSnapshot(params: SaldoOperacionSnapshotParams, signal?: AbortSignal): Promise<SaldoOperacionSnapshotListResponse> {
  try {
    const { data } = await api.get("/operaciones/saldo-operacion", { params, signal });
    const parsed = saldoOperacionSnapshotListResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta del tablero no tiene el formato esperado");
    return parsed.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al obtener Saldo de operacion")); }
}
export async function searchCobrosVendedorVendedores(buscar: string, signal?: AbortSignal): Promise<CobrosVendedorOption[]> {
  try {
    const { data } = await api.get("/operaciones/cobros-vendedor/vendedores", { params: { buscar }, signal });
    const parsed = cobrosVendedorOptionsResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta de vendedores no tiene el formato esperado");
    return parsed.data.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al buscar vendedores")); }
}
export async function getCobrosVendedor(
  params: { vendedor?: number; anio?: number; mes?: number; operacion?: number; page?: number; limit?: number },
  signal?: AbortSignal,
): Promise<CobrosVendedorListResponse> {
  try {
    const { data } = await api.get("/operaciones/cobros-vendedor", { params, signal });
    const parsed = cobrosVendedorListResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta de cobros no tiene el formato esperado");
    return parsed.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al obtener los cobros del vendedor")); }
}
export async function getCobrosVendedorDetalle(codigoOperacion: number, signal?: AbortSignal): Promise<CobrosVendedorDetalleResponse> {
  try {
    const { data } = await api.get(`/operaciones/cobros-vendedor/${codigoOperacion}/detalle`, { signal });
    const parsed = cobrosVendedorDetalleResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("El detalle de cobros no tiene el formato esperado");
    return parsed.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al obtener el detalle de cobros")); }
}
export async function getSaldoOperacionSnapshotFilters(): Promise<SaldoOperacionSnapshotFiltersResponse> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/filtros"); const parsed = saldoOperacionSnapshotFiltersResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Filtros invalidos"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener filtros")); }
}
export async function getSaldoOperacionSnapshotSyncStatus(): Promise<{ data: { sincronizadoEn: string | null } }> {
  try { return (await api.get("/operaciones/saldo-operacion/sincronizacion")).data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener la última sincronización")); }
}
export async function syncSaldoOperacionSnapshot(): Promise<{ message: string; data: { sincronizadoEn: string } }> {
  try { return (await api.post("/operaciones/saldo-operacion/sincronizar")).data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al sincronizar saldo de operación")); }
}
export async function getSaldoOperacionSnapshotSummary(params: Pick<SaldoOperacionSnapshotParams, "entrega" | "sucursal" | "ubicacion" | "usuario" | "vendedor">, signal?: AbortSignal): Promise<SaldoOperacionSnapshotSummaryResponse> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/resumen", { params, signal }); const parsed = saldoOperacionSnapshotSummaryResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Resumen invalido"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener resumen")); }
}
export async function getSaldoOperacionCancelacionAnalysis(params: { mesAsignacion?: string; anioAsignacion?: string; dimensionOrder?: SaldoOperacionAnalysisDimension[] }, signal?: AbortSignal): Promise<SaldoOperacionCancelacionAnalysisResponse> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/analisis-cancelacion", { params: { ...params, dimensionOrder: params.dimensionOrder?.join(",") }, signal }); const parsed = saldoOperacionCancelacionAnalysisResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Analisis de cancelacion invalido"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener el analisis de cancelacion")); }
}
export async function getSaldoOperacionNoCanceladasAnalysis(params: { mesAsignacion?: string; anioAsignacion?: string; dimensionOrder?: SaldoOperacionAnalysisDimension[] }, signal?: AbortSignal): Promise<SaldoOperacionCancelacionAnalysisResponse> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/analisis-no-canceladas", { params: { ...params, dimensionOrder: params.dimensionOrder?.join(",") }, signal }); const parsed = saldoOperacionCancelacionAnalysisResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Analisis de no canceladas invalido"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener el analisis de no canceladas")); }
}
export async function getSaldoOperacionNoCanceladasDetail(params: { mesAsignacion?: string; anioAsignacion?: string; dimensionOrder: SaldoOperacionAnalysisDimension[]; dimensionFilters?: Partial<Record<SaldoOperacionAnalysisDimension, string>> }, signal?: AbortSignal): Promise<SaldoOperacionNoCanceladasDetailResponse> {
  try {
    const { data } = await api.get("/operaciones/saldo-operacion/analisis-no-canceladas/detalle", {
      params: { mesAsignacion: params.mesAsignacion, anioAsignacion: params.anioAsignacion, dimensionOrder: params.dimensionOrder.join(","), ...params.dimensionFilters }, signal,
    });
    const parsed = saldoOperacionNoCanceladasDetailResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("Detalle de no canceladas inválido");
    return parsed.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al obtener el detalle de no canceladas")); }
}

export async function getDashboardAdministracion(signal?: AbortSignal): Promise<DashboardAdministracionResponse> {
  try { const { data } = await api.get("/operaciones/dashboard-administracion", { signal }); const parsed = dashboardAdministracionResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Dashboard Administración inválido"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener el Dashboard Administración")); }
}

export async function getDashboardAdministracionCobranzas(signal?: AbortSignal): Promise<DashboardAdministracionCobranzasResponse> {
  try {
    const { data } = await api.get("/operaciones/dashboard-administracion/cobranzas", { signal });
    const parsed = dashboardAdministracionCobranzasResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("Cobranzas inválidas");
    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener las cobranzas del mes actual"));
  }
}
export async function updateSaldoOperacionSnapshotCancelacion(codigoOperacion: number, fechaCancelacion: string | null) {
  try { const { data } = await api.patch(`/operaciones/saldo-operacion/${codigoOperacion}/cancelacion`, { fechaCancelacion }); const parsed = saldoOperacionSnapshotUpdateResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Respuesta invalida"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al actualizar la cancelacion")); }
}
export async function getSaldoOperacionUsuarios(buscar: string, signal?: AbortSignal): Promise<SaldoOperacionUsuario[]> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/usuarios", { params: { buscar }, signal }); const parsed = saldoOperacionUsuariosResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Usuarios invalidos"); return parsed.data.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al obtener usuarios SIAC")); }
}
export async function updateSaldoOperacionUsuario(codigoOperacion: number, codigoUsuario: string) {
  try { const { data } = await api.patch(`/operaciones/saldo-operacion/${codigoOperacion}/usuario-operacion`, { codigoUsuario }); const parsed = saldoOperacionSnapshotUpdateResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Respuesta invalida"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al actualizar el usuario de operacion")); }
}
export async function updateSaldoOperacionTipoCliente(codigoOperacion: number, tipoCliente: SaldoOperacionTipoCliente | null) {
  try { const { data } = await api.patch(`/operaciones/saldo-operacion/${codigoOperacion}/tipo-cliente`, { tipoCliente }); const parsed = saldoOperacionSnapshotUpdateResponseSchema.safeParse(data); if (!parsed.success) throw new Error("Respuesta invalida"); return parsed.data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al actualizar el tipo de cliente")); }
}
export async function importSaldoOperacionCreditosLiquidados(file: File): Promise<SaldoOperacionCreditoImportResponse> {
  const form = new FormData();
  form.append("file", file);
  try {
    const { data } = await api.post("/operaciones/saldo-operacion/creditos-liquidados/importar", form);
    const parsed = saldoOperacionCreditoImportResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta de importación no tiene el formato esperado");
    return parsed.data;
  } catch (error) { throw new Error(getErrorMessage(error, "Error al importar créditos liquidados")); }
}
export async function exportSaldoOperacionSnapshot(params: Pick<SaldoOperacionSnapshotParams, "section" | "entrega" | "sucursal" | "ubicacion" | "usuario" | "vendedor" | "operacion">): Promise<Blob> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/export", { params, responseType: "blob" }); return data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al exportar Saldo de operacion")); }
}
export async function exportSaldoOperacionResumen(params: Pick<SaldoOperacionSnapshotParams, "entrega" | "sucursal" | "ubicacion" | "usuario" | "vendedor">): Promise<Blob> {
  try { const { data } = await api.get("/operaciones/saldo-operacion/resumen-export", { params, responseType: "blob" }); return data; }
  catch (error) { throw new Error(getErrorMessage(error, "Error al exportar el detalle de los cuadros")); }
}

export async function getOperacionesDashboard(
  params: OperacionesDashboardParams,
): Promise<OperacionesDashboardResponse> {
  try {
    const { data } = await api.get("/operaciones/dashboard", {
      params: {
        anios: params.anios.join(","),
        meses: params.meses?.length ? params.meses.join(",") : undefined,
        sucursales: params.sucursales?.length ? params.sucursales.join(",") : undefined,
        modelos: params.modelos?.length ? params.modelos.join(",") : undefined,
        dias: params.dias?.length ? params.dias.join(",") : undefined,
      },
    });

    const parsed = operacionesDashboardResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el dashboard de operaciones"));
  }
}

export async function getAnalisisOperacionesPreventa(
  params: AnalisisOperacionesPreventaParams,
): Promise<AnalisisOperacionesPreventaResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-preventa", {
      params,
    });

    const parsed = analisisOperacionesPreventaResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener Analisis Operaciones"));
  }
}

export async function updateAnalisisOperacionesPreventaBonoTasa(
  numero: number,
  payload: NonNullable<AnalisisOperacionesPreventaItem["bonoTasa"]>,
) {
  try {
    const { data } = await api.patch(`/operaciones/analisis-preventa/${numero}/bono-tasa`, payload);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "No se pudo actualizar el bono tasa"));
  }
}

export async function getOperacionesDashboardMovilResumen(
  params: AnalisisOperacionesPreventaParams,
): Promise<AnalisisOperacionesPreventaMovilResumenResponse> {
  try {
    const { data } = await api.get("/operaciones/dashboard/movil/resumen", { params });
    const parsed = analisisOperacionesPreventaMovilResumenResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del resumen móvil no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el resumen móvil de operaciones"));
  }
}

export async function getDashboardSalon(params?: { anio: number; mes: number }) {
  try {
    const { data } = await api.get("/operaciones/dashboard-salon", { params });
    const parsed = dashboardSalonResponseSchema.safeParse(data);
    if (!parsed.success) throw new Error("La respuesta del Dashboard Salón no tiene el formato esperado");
    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener Dashboard Salón"));
  }
}

export async function getAnalisisOperacionesPreventaFormaPago(
  numero: number,
): Promise<AnalisisOperacionesPreventaFormaPagoResponse> {
  try {
    const { data } = await api.get(`/operaciones/analisis-preventa/${numero}/forma-pago`);

    const parsed = analisisOperacionesPreventaFormaPagoResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener la forma de pago"));
  }
}

export async function getAnalisisOperacionesPreventaDescuentoMensual(
  anio: number,
  modelo?: string,
): Promise<AnalisisOperacionesPreventaDescuentoMensualResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-preventa/descuento-mensual", {
      params: { anio, modelo: modelo || undefined },
    });

    const parsed = analisisOperacionesPreventaDescuentoMensualResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el descuento mensual por modelo"));
  }
}

export async function getAnalisisOperacionesPreventaResumenFinanciacion(
  params: AnalisisOperacionesPreventaParams,
): Promise<AnalisisOperacionesPreventaResumenFinanciacionResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-preventa/resumen-financiacion", {
      params,
    });

    const parsed = analisisOperacionesPreventaResumenFinanciacionResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el resumen de financiacion"));
  }
}

export async function getAnalisisOperacionesPreventaUsadosMensual(
  anio: number,
): Promise<AnalisisOperacionesPreventaUsadosMensualResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-preventa/usados-mensual", {
      params: { anio },
    });

    const parsed = analisisOperacionesPreventaUsadosMensualResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el resumen anualizado de usados"));
  }
}

export async function getAnalisisOperacionesPreventaCreditoMensual(
  anio: number,
): Promise<AnalisisOperacionesPreventaCreditoMensualResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-preventa/credito-mensual", {
      params: { anio },
    });

    const parsed = analisisOperacionesPreventaCreditoMensualResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener el promedio mensual de credito"));
  }
}

export async function getAnalisisVendedorFilters(): Promise<AnalisisVendedorFiltersResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-vendedor/filtros");

    const parsed = analisisVendedorFiltersResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener los filtros de Analisis Vendedor"));
  }
}

export async function getAnalisisVendedor(
  params: AnalisisVendedorParams,
): Promise<AnalisisVendedorResponse> {
  try {
    const { data } = await api.get("/operaciones/analisis-vendedor", {
      params: {
        anio: params.anio,
        vendedor: params.vendedor ?? undefined,
      },
    });

    const parsed = analisisVendedorResponseSchema.safeParse(data);

    if (!parsed.success) {
      console.error(parsed.error.issues);
      throw new Error("La respuesta del endpoint no tiene el formato esperado");
    }

    return parsed.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, "Error al obtener Analisis Vendedor"));
  }
}

