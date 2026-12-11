import mongoose from "mongoose";
import { QueryTypes } from "sequelize";
import { sequelizeNIC } from "../config/database";
import Configuration from "../models/Config";
import OperacionBonoTasa from "../models/OperacionBonoTasa";
import { getVendedoresActivosNuevoNic } from "../controllers/querys/dms.query";
import {
  analisisVendedorCreditoMensualQuery,
  analisisVendedorDescuentoMensualQuery,
  analisisVendedorMensualPorModeloQuery,
  analisisVendedorOperacionesQuery,
  analisisVendedorTotalSucursalQuery,
  analisisVendedorUsadosMensualQuery,
  analisisOperacionesPreventaCreditoMensualQuery,
  analisisOperacionesPreventaDescuentoMensualQuery,
  analisisOperacionesPreventaDescuentoMensualSucursalQuery,
  analisisOperacionesPreventaDescuentoMensualVendedorQuery,
  analisisOperacionesPreventaFormaPagoChequesQuery,
  analisisOperacionesPreventaPromedioCreditoPorModeloQuery,
  analisisOperacionesPreventaFormaPagoQuery,
  analisisOperacionesPreventaQuery,
  analisisOperacionesPreventaResumenFinanciacionQuery,
  analisisOperacionesPreventaUsadosMensualQuery,
  dashboardSalonFinanciacionPorVendedorQuery,
  operacionesDashboardQuery,
} from "../controllers/querys/operaciones.query";

type OperacionesDashboardFilters = {
  anios: number[];
  meses: number[];
  sucursales: string[];
  modelos: string[];
  dias: number[];
};

export const OPERACIONES_ANALISIS_TIPO_VALUES = ["Cero"] as const;
export type OperacionesAnalisisTipo = (typeof OPERACIONES_ANALISIS_TIPO_VALUES)[number];

const serializeFechaAsignacion = (fechaAsignacion: string | Date) =>
  fechaAsignacion instanceof Date ? fechaAsignacion.toISOString() : fechaAsignacion;

const serializeNullableDate = (value: string | Date | null) => {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : value;
};

const normalizeNullableString = (value: unknown) => {
  if (value === null || value === undefined) return null;
  const normalized = String(value).trim();
  return normalized.length ? normalized : null;
};

const normalizeNullableNumber = (value: unknown) => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const normalizeBoolean = (value: unknown) => {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  const normalized = String(value ?? "").trim().toLowerCase();
  return normalized === "1" || normalized === "true";
};

const getDayFromFechaAsignacion = (fechaAsignacion: string | Date) => {
  if (fechaAsignacion instanceof Date) return fechaAsignacion.getDate();
  const match = fechaAsignacion.match(/^\d{4}-\d{2}-(\d{2})/);
  if (match) return Number(match[1]);
  return new Date(fechaAsignacion).getDate();
};

type OperacionesAnalisisPreventaFilters = {
  anio: number;
  mes: number;
  tipo: OperacionesAnalisisTipo;
};

type AnalisisOperacionesPreventaMovilResumenItem = {
  nombre: string;
  total: number;
};

type AnalisisOperacionesPreventaMovilDescuentoItem = {
  nombre: string;
  promedio: number;
};

type AnalisisOperacionesPreventaMovilResumenResponse = {
  filters: {
    anio: number;
    mes: number;
  };
  data: {
    totalOperaciones: number;
    sucursales: AnalisisOperacionesPreventaMovilResumenItem[];
    modelos: AnalisisOperacionesPreventaMovilResumenItem[];
    vendedores: AnalisisOperacionesPreventaMovilResumenItem[];
    usadosTomados: number;
    descuentosPromedio: {
      porModelo: AnalisisOperacionesPreventaMovilDescuentoItem[];
      porSucursal: AnalisisOperacionesPreventaMovilDescuentoItem[];
      porVendedor: AnalisisOperacionesPreventaMovilDescuentoItem[];
    };
  };
};

type DashboardSalonResponse = {
  periodo: { anio: number; mes: number };
  sucursal: string;
  totalOperaciones: number;
  totalOperacionesTodasSucursales: number;
  objetivoVendedores: number | null;
  objetivoOperacionesTotales: number | null;
  objetivoOperacionesDiarias: number | null;
  vendedores: Array<{ codigo: number; nombre: string; total: number }>;
  usadosPorVendedor: Array<{ codigo: number; nombre: string; total: number }>;
  creditosPorVendedor: Array<{ codigo: number; nombre: string; total: number }>;
  modelos: AnalisisOperacionesPreventaMovilResumenItem[];
  operacionesPorDia: Array<{ dia: number; total: number }>;
  imagenesModelos: Array<{ modelo: string; imageUrl: string }>;
  imagenesVendedores: Array<{ vendedorCodigo: number; imageUrl: string }>;
};

type AnalisisVendedorFilters = {
  anio: number;
  vendedor: number | null;
};

type AnalisisVendedorFilterOption = {
  label: string;
  value: number;
};

type AnalisisVendedorFiltersResponse = {
  filters: {
    vendedores: AnalisisVendedorFilterOption[];
  };
};

type AnalisisVendedorChartItem = {
  mes: number;
  label: string;
  total: number;
  [modelo: string]: string | number;
};

type AnalisisVendedorResponse = {
  filters: {
    anio: number;
    vendedor: number | null;
    vendedores: AnalisisVendedorFilterOption[];
  };
  context: {
    vendedorLabel: string;
    modelos: string[];
  };
  chartData: AnalisisVendedorChartItem[];
  operations: AnalisisOperacionPreventaItem[];
  summary: {
    totalOperaciones: number;
    cantidadOperacionesCredito: number;
    cantidadOperacionesUsado: number;
    porcentajeToma: number | null;
    porcentajeVendedor: number | null;
    porcentajeVendedorSucursal: number | null;
  };
  usadosMensual: Array<{
    mes: number;
    totalOperaciones: number;
    cantidadUsados: number;
    promedioValorUsado: number | null;
  }>;
  creditoMensual: Array<{
    mes: number;
    totalOperaciones: number;
    cantidadOperacionesCredito: number;
    promedioCredito: number | null;
  }>;
  descuentoMensual: Array<{
    mes: number;
    descuentoPromedio: number | null;
    descuentoPromedioHilux: number | null;
  }>;
};

type AnalisisVendedorMensualPorModeloRow = {
  mes: number | string | null;
  modelo: string | null;
  total: number | string | null;
};

type AnalisisVendedorTotalRow = {
  total: number | string | null;
};

type AnalisisVendedorUsadosMensualRow = {
  mes: number | string | null;
  total_operaciones: number | string | null;
  cantidad_usados: number | string | null;
  promedio_valor_usado: number | string | null;
};

type AnalisisVendedorCreditoMensualRow = {
  mes: number | string | null;
  total_operaciones: number | string | null;
  cantidad_operaciones_credito: number | string | null;
  promedio_credito: number | string | null;
};

type AnalisisVendedorDescuentoMensualRow = {
  mes: number | string | null;
  descuento_promedio: number | string | null;
  descuento_promedio_hilux: number | string | null;
};

type OperacionDashboardRow = {
  codigoOperacion: number;
  fechaAsignacion: string | Date;
  vendedorCodigo: number | string | null;
  vendedorNombre: string;
  sucursalNombre: string;
  modeloNombre: string;
  interno: string | number | null;
  chasis: string | null;
  __sucursalCodigo: string;
};

type DashboardSalonFinanciacionPorVendedorRow = {
  vendedorCodigo: number | string | null;
  vendedorNombre: string | null;
  cantidadUsados: number | string | null;
  cantidadCreditos: number | string | null;
};

type OperacionDashboard = Omit<OperacionDashboardRow, "__sucursalCodigo">;

type OperacionesGraficoItem = {
  vendedor: string;
  total: number;
};

type OperacionesTablaRow = {
  vendedor: string;
  total: number;
  modelos: Record<string, number>;
};

type OperacionesFiltroOption = {
  label: string;
  value: string;
};

type OperacionesDashboardResponse = {
  operaciones: OperacionDashboard[];
  grafico: OperacionesGraficoItem[];
  tabla: OperacionesTablaRow[];
  filtros: {
    sucursales: OperacionesFiltroOption[];
    modelos: OperacionesFiltroOption[];
    dias: number[];
  };
};

type AnalisisOperacionPreventaRow = {
  numero: number | string | null;
  interno: number | string | null;
  fecha: string | Date | null;
  fecha_factura: string | Date | null;
  cliente: string | null;
  sucursal: string | null;
  vendedor: string | null;
  version: string | null;
  modelo: string | null;
  precio: number | string | null;
  vehiculo: number | string | null;
  accesorios: number | string | null;
  patentamiento: number | string | null;
  flete: number | string | null;
  formulario: number | string | null;
  prenda: number | string | null;
  equipamiento: number | string | null;
  preentrega: number | string | null;
  otro: number | string | null;
  bonificacion: number | string | null;
};

type AnalisisOperacionPreventaItem = {
  numero: number | null;
  interno: number | null;
  fecha: string | null;
  fechaFactura: string | null;
  cliente: string;
  sucursal: string;
  vendedor: string;
  version: string;
  modelo: string;
  precio: number | null;
  vehiculo: number | null;
  accesorios: number | null;
  patentamiento: number | null;
  flete: number | null;
  formulario: number | null;
  prenda: number | null;
  equipamiento: number | null;
  preentrega: number | null;
  otro: number | null;
  bonificacion: number | null;
  bonoTasa: {
    bonoPatentamiento: boolean;
    bonoUsado: boolean;
    bonoFinanciacion: boolean;
    bonoPremium: boolean;
    observaciones: string;
  } | null;
};

type AnalisisOperacionPreventaFormaPagoRow = {
  numero: number | string | null;
  vendedor: string | null;
  sucursal: string | null;
  usados: number | null;
  contado: number | null;
  cheque: number | null;
  credito_bancario: number | null;
};

type AnalisisOperacionPreventaFormaPagoChequeRow = {
  oc_renglon: number | string | null;
  oc_fecha: string | Date | null;
  oc_capital: number | string | null;
  oc_interes: number | string | null;
};

type AnalisisOperacionPreventaFormaPagoChequeItem = {
  renglon: number | null;
  fecha: string | null;
  capital: number | null;
  interes: number | null;
  tasaInteres: number | null;
  importeTotal: number | null;
};

type AnalisisOperacionPreventaFormaPagoItem = {
  numero: number | null;
  vendedor: string;
  usados: number | null;
  contado: number | null;
  cheque: number | null;
  credito_bancario: number | null;
  cheques: AnalisisOperacionPreventaFormaPagoChequeItem[];
};

type AnalisisOperacionPreventaResponse = {
  filters: OperacionesAnalisisPreventaFilters;
  data: AnalisisOperacionPreventaItem[];
};

type AnalisisOperacionPreventaFormaPagoResponse = {
  data: AnalisisOperacionPreventaFormaPagoItem;
};

type AnalisisOperacionPreventaDescuentoMensualRow = {
  mes: number | string | null;
  modelo: string | null;
  sucursal?: string | null;
  vendedor?: string | null;
  descuento_promedio: number | string | null;
};

type AnalisisOperacionPreventaDescuentoMensualItem = {
  mes: number;
  modelo?: string;
  sucursal?: string;
  vendedor?: string;
  descuentoPromedio: number;
};

type AnalisisOperacionPreventaDescuentoMensualResponse = {
  filters: {
    anio: number;
    tipo: OperacionesAnalisisTipo;
  };
  data: AnalisisOperacionPreventaDescuentoMensualItem[];
};

type AnalisisOperacionPreventaResumenFinanciacionRow = {
  cantidad_operaciones_credito: number | string | null;
  cantidad_operaciones_usado: number | string | null;
  promedio_valor_usado: number | string | null;
};

type AnalisisOperacionPreventaPromedioCreditoPorModeloRow = {
  modelo: string | null;
  promedio_credito: number | string | null;
};

type AnalisisOperacionPreventaResumenFinanciacionResponse = {
  filters: {
    anio: number;
    mes: number;
    tipo: OperacionesAnalisisTipo;
  };
  data: {
    cantidadOperacionesCredito: number;
    cantidadOperacionesUsado: number;
    promedioValorUsado: number | null;
    promedioCreditoPorModelo: Array<{
      modelo: string;
      promedioCredito: number;
    }>;
  };
};

type AnalisisOperacionPreventaUsadosMensualRow = {
  mes: number | string | null;
  total_operaciones: number | string | null;
  cantidad_usados: number | string | null;
  promedio_valor_usado: number | string | null;
};

type AnalisisOperacionPreventaCreditoMensualRow = {
  mes: number | string | null;
  total_operaciones: number | string | null;
  cantidad_operaciones_credito: number | string | null;
  promedio_credito: number | string | null;
};

type AnalisisOperacionPreventaUsadosMensualResponse = {
  filters: {
    anio: number;
    tipo: OperacionesAnalisisTipo;
  };
  data: Array<{
    mes: number;
    totalOperaciones: number;
    cantidadUsados: number;
    promedioValorUsado: number | null;
  }>;
};

type AnalisisOperacionPreventaCreditoMensualResponse = {
  filters: {
    anio: number;
    tipo: OperacionesAnalisisTipo;
  };
  data: Array<{
    mes: number;
    totalOperaciones: number;
    cantidadOperacionesCredito: number;
    promedioCredito: number | null;
  }>;
};

const MONTH_LABELS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

export class OperacionesDashboardService {
  static async getAnalisisVendedorFilters(): Promise<AnalisisVendedorFiltersResponse> {
    const vendedores = await sequelizeNIC.query<{ vendedor: string; codigo: number }>(getVendedoresActivosNuevoNic(), {
      type: QueryTypes.SELECT,
    });

    return {
      filters: {
        vendedores: vendedores
          .map((item) => ({
            label: String(item.vendedor ?? "").trim(),
            value: Number(item.codigo),
          }))
          .filter((item) => Number.isFinite(item.value) && item.value > 0 && item.label.length > 0)
          .sort((a, b) => a.label.localeCompare(b.label)),
      },
    };
  }

  static async getDashboard(
    filters: OperacionesDashboardFilters,
  ): Promise<OperacionesDashboardResponse> {
    const [data, filterRows] = await Promise.all([
      sequelizeNIC.query<OperacionDashboardRow>(
        operacionesDashboardQuery({
          hasAnios: filters.anios.length > 0,
          hasMeses: filters.meses.length > 0,
          hasSucursales: filters.sucursales.length > 0,
          hasModelos: filters.modelos.length > 0,
          hasDias: filters.dias.length > 0,
        }),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anios: filters.anios,
            meses: filters.meses,
            sucursales: filters.sucursales,
            modelos: filters.modelos,
            dias: filters.dias,
          },
        },
      ),
      sequelizeNIC.query<OperacionDashboardRow>(
        operacionesDashboardQuery({
          hasAnios: filters.anios.length > 0,
          hasMeses: filters.meses.length > 0,
          hasSucursales: false,
          hasModelos: false,
          hasDias: false,
        }),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anios: filters.anios,
            meses: filters.meses,
          },
        },
      ),
    ]);

    const operaciones: OperacionDashboard[] = data.map(
      ({ __sucursalCodigo: _ignore, interno, fechaAsignacion, ...row }) => ({
        ...row,
        fechaAsignacion: serializeFechaAsignacion(fechaAsignacion),
        interno: interno === null ? null : String(interno),
      }),
    );

    const graficoMap = new Map<string, number>();
    const tablaMap = new Map<string, OperacionesTablaRow>();

    for (const row of data) {
      graficoMap.set(row.vendedorNombre, (graficoMap.get(row.vendedorNombre) ?? 0) + 1);

      if (!tablaMap.has(row.vendedorNombre)) {
        tablaMap.set(row.vendedorNombre, {
          vendedor: row.vendedorNombre,
          total: 0,
          modelos: {},
        });
      }

      const tablaRow = tablaMap.get(row.vendedorNombre)!;
      tablaRow.total += 1;
      tablaRow.modelos[row.modeloNombre] = (tablaRow.modelos[row.modeloNombre] ?? 0) + 1;
    }

    const sucursalesMap = new Map<string, string>();
    const modelosSet = new Set<string>();
    const diasSet = new Set<number>();

    for (const row of filterRows) {
      sucursalesMap.set(row.__sucursalCodigo, row.sucursalNombre);
      modelosSet.add(row.modeloNombre);

      const day = getDayFromFechaAsignacion(row.fechaAsignacion);
      if (Number.isInteger(day) && day > 0) {
        diasSet.add(day);
      }
    }

    const grafico = Array.from(graficoMap.entries())
      .map(([vendedor, total]) => ({ vendedor, total }))
      .sort((a, b) => b.total - a.total || a.vendedor.localeCompare(b.vendedor));

    const modelosOrdenados = Array.from(modelosSet).sort((a, b) => a.localeCompare(b));

    const tabla = Array.from(tablaMap.values())
      .map((row) => {
        const modelos = modelosOrdenados.reduce<Record<string, number>>((acc, modelo) => {
          if (row.modelos[modelo]) {
            acc[modelo] = row.modelos[modelo];
          }

          return acc;
        }, {});

        return {
          vendedor: row.vendedor,
          total: row.total,
          modelos,
        };
      })
      .sort((a, b) => b.total - a.total || a.vendedor.localeCompare(b.vendedor));

    const filtros = {
      sucursales: Array.from(sucursalesMap.entries())
        .map(([value, label]) => ({ value, label }))
        .sort((a, b) => a.label.localeCompare(b.label)),
      modelos: modelosOrdenados.map((modelo) => ({ value: modelo, label: modelo })),
      dias: Array.from(diasSet).sort((a, b) => a - b),
    };

    return {
      operaciones,
      grafico,
      tabla,
      filtros,
    };
  }

  static async getAnalisisPreventa(
    filters: OperacionesAnalisisPreventaFilters,
  ): Promise<AnalisisOperacionPreventaResponse> {
    const rows = await sequelizeNIC.query<AnalisisOperacionPreventaRow>(
      analisisOperacionesPreventaQuery(),
      {
        type: QueryTypes.SELECT,
        replacements: {
          anio: filters.anio,
          mes: filters.mes,
        },
      },
    );

    const numerosOperacion = rows
      .map((row) => normalizeNullableNumber(row.numero))
      .filter((numero): numero is number => numero !== null);
    const bonosTasa = await OperacionBonoTasa.find({ numeroOperacion: { $in: numerosOperacion } }).lean();
    const bonoTasaByOperacion = new Map(bonosTasa.map((bono) => [bono.numeroOperacion, bono]));

    const data = rows.map((row) => {
      const numero = normalizeNullableNumber(row.numero);
      const bonoTasa = numero === null ? null : bonoTasaByOperacion.get(numero);

      return {
      numero,
      interno: normalizeNullableNumber(row.interno),
      fecha: serializeNullableDate(row.fecha),
      fechaFactura: serializeNullableDate(row.fecha_factura),
      cliente: normalizeNullableString(row.cliente) ?? "-",
      sucursal: normalizeNullableString(row.sucursal) ?? "SIN SUCURSAL",
      vendedor: normalizeNullableString(row.vendedor) ?? "SIN VENDEDOR",
      version: normalizeNullableString(row.version) ?? "",
      modelo: normalizeNullableString(row.modelo) ?? "",
      precio: normalizeNullableNumber(row.precio),
      vehiculo: normalizeNullableNumber(row.vehiculo),
      accesorios: normalizeNullableNumber(row.accesorios),
      patentamiento: normalizeNullableNumber(row.patentamiento),
      flete: normalizeNullableNumber(row.flete),
      formulario: normalizeNullableNumber(row.formulario),
      prenda: normalizeNullableNumber(row.prenda),
      equipamiento: normalizeNullableNumber(row.equipamiento),
      preentrega: normalizeNullableNumber(row.preentrega),
      otro: normalizeNullableNumber(row.otro),
      bonificacion: normalizeNullableNumber(row.bonificacion),
      bonoTasa: bonoTasa
        ? {
            bonoPatentamiento: bonoTasa.bonoPatentamiento,
            bonoUsado: bonoTasa.bonoUsado,
            bonoFinanciacion: bonoTasa.bonoFinanciacion,
            bonoPremium: bonoTasa.bonoPremium ?? false,
            observaciones: bonoTasa.observaciones,
          }
        : null,
      };
    });

    return {
      filters,
      data,
    };
  }

  static async getDashboardMovilResumen(
    filters: { anio: number; mes: number },
  ): Promise<AnalisisOperacionesPreventaMovilResumenResponse> {
    const [rows, preventa, financiacion] = await Promise.all([
      sequelizeNIC.query<OperacionDashboardRow>(
        operacionesDashboardQuery({
          hasAnios: true,
          hasMeses: true,
          hasSucursales: false,
          hasModelos: false,
          hasDias: false,
        }),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anios: [filters.anio],
            meses: [filters.mes],
          },
        },
      ),
      this.getAnalisisPreventa({ ...filters, tipo: "Cero" }),
      this.getAnalisisPreventaResumenFinanciacion(filters.anio, filters.mes),
    ]);

    const summary = {
      totalOperaciones: rows.length,
      sucursales: [] as AnalisisOperacionesPreventaMovilResumenItem[],
      modelos: [] as AnalisisOperacionesPreventaMovilResumenItem[],
      vendedores: [] as AnalisisOperacionesPreventaMovilResumenItem[],
    };

    const groupRows = (value: (row: OperacionDashboardRow) => unknown) => {
      const totals = new Map<string, number>();
      rows.forEach((row) => {
        const label = normalizeNullableString(value(row)) ?? "SIN DATOS";
        totals.set(label, (totals.get(label) ?? 0) + 1);
      });
      return Array.from(totals, ([nombre, total]) => ({ nombre, total }));
    };

    summary.sucursales.push(...groupRows((row) => row.sucursalNombre));
    summary.modelos.push(...groupRows((row) => row.modeloNombre));
    summary.vendedores.push(...groupRows((row) => row.vendedorNombre));

    const sortItems = (items: AnalisisOperacionesPreventaMovilResumenItem[]) =>
      items.sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));

    const buildDescuentosPromedio = (key: "modelo" | "sucursal" | "vendedor") => {
      const totals = new Map<string, { suma: number; cantidad: number }>();

      preventa.data.forEach((row) => {
        if (row.precio === null || row.precio <= 0 || row.bonificacion === null || row.bonificacion <= 0) return;
        const nombre = row[key].trim() || `SIN ${key.toUpperCase()}`;
        const descuento = (row.bonificacion * 100) / row.precio;
        const current = totals.get(nombre) ?? { suma: 0, cantidad: 0 };
        totals.set(nombre, { suma: current.suma + descuento, cantidad: current.cantidad + 1 });
      });

      return Array.from(totals, ([nombre, value]) => ({
        nombre,
        promedio: value.suma / value.cantidad,
      })).sort((a, b) => b.promedio - a.promedio || a.nombre.localeCompare(b.nombre));
    };

    return {
      filters,
      data: {
        totalOperaciones: summary.totalOperaciones,
        sucursales: sortItems(summary.sucursales),
        modelos: sortItems(summary.modelos),
        vendedores: sortItems(summary.vendedores),
        usadosTomados: financiacion.data.cantidadOperacionesUsado,
        descuentosPromedio: {
          porModelo: buildDescuentosPromedio("modelo"),
          porSucursal: buildDescuentosPromedio("sucursal"),
          porVendedor: buildDescuentosPromedio("vendedor"),
        },
      },
    };
  }

  static async getDashboardSalon(
    filters: { anio: number; mes: number; sucursalCodigo: number },
  ): Promise<DashboardSalonResponse> {
    const [rows, allBranchesRows, config, financiacionRows] = await Promise.all([
      sequelizeNIC.query<OperacionDashboardRow>(
        operacionesDashboardQuery({
          hasAnios: true,
          hasMeses: true,
          hasSucursales: true,
          hasModelos: false,
          hasDias: false,
          soloNroFabNic: true,
        }),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anios: [filters.anio],
            meses: [filters.mes],
            sucursales: [String(filters.sucursalCodigo)],
          },
        },
      ),
      sequelizeNIC.query<OperacionDashboardRow>(
        operacionesDashboardQuery({
          hasAnios: true,
          hasMeses: true,
          hasSucursales: false,
          hasModelos: false,
          hasDias: false,
          soloNroFabNic: true,
        }),
        {
          type: QueryTypes.SELECT,
          replacements: { anios: [filters.anio], meses: [filters.mes] },
        },
      ),
      Configuration.findOne({}, { objetivosVendedoresDashboardSalon: 1, objetivosOperacionesTotalesDashboardSalon: 1, objetivosOperacionesDiariasDashboardSalon: 1, imagenesModelosDashboardSalon: 1, imagenesVendedoresDashboardSalon: 1, vendedoresDashboardSalonPorSucursal: 1 }).lean(),
      sequelizeNIC.query<DashboardSalonFinanciacionPorVendedorRow>(
        dashboardSalonFinanciacionPorVendedorQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            mes: filters.mes,
            sucursales: [String(filters.sucursalCodigo)],
          },
        },
      ),
    ]);

    const objetivoConfigurado = Number(
      config?.objetivosVendedoresDashboardSalon?.find(
        (item) =>
          item.sucursalCodigo === filters.sucursalCodigo &&
          item.anio === filters.anio &&
          item.mes === filters.mes,
      )?.objetivo,
    );
    const objetivoVendedores =
      Number.isFinite(objetivoConfigurado) && objetivoConfigurado > 0
        ? objetivoConfigurado
        : null;
    const objetivoOperacionesTotalesConfigurado = Number(
      config?.objetivosOperacionesTotalesDashboardSalon?.find(
        (item) => item.anio === filters.anio && item.mes === filters.mes,
      )?.objetivo,
    );
    const objetivoOperacionesTotales =
      Number.isFinite(objetivoOperacionesTotalesConfigurado) && objetivoOperacionesTotalesConfigurado > 0
        ? objetivoOperacionesTotalesConfigurado
        : null;
    const objetivoOperacionesDiariasConfigurado = Number(
      config?.objetivosOperacionesDiariasDashboardSalon?.find(
        (item) => item.sucursalCodigo === filters.sucursalCodigo && item.anio === filters.anio && item.mes === filters.mes,
      )?.objetivo,
    );
    const objetivoOperacionesDiarias =
      Number.isFinite(objetivoOperacionesDiariasConfigurado) && objetivoOperacionesDiariasConfigurado > 0
        ? objetivoOperacionesDiariasConfigurado
        : null;

    const groupRows = (value: (row: OperacionDashboardRow) => string) => {
      const totals = new Map<string, number>();
      rows.forEach((row) => {
        const label = normalizeNullableString(value(row)) ?? "SIN DATOS";
        totals.set(label, (totals.get(label) ?? 0) + 1);
      });
      return Array.from(totals, ([nombre, total]) => ({ nombre, total }))
        .sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));
    };
    const configuredSellerCodes = config?.vendedoresDashboardSalonPorSucursal?.find(
      (item) => item.sucursalCodigo === filters.sucursalCodigo,
    )?.vendedores;
    const configuredSellerCodeSet = Array.isArray(configuredSellerCodes)
      ? new Set(configuredSellerCodes.map(Number).filter(Number.isInteger))
      : null;
    const groupSellers = () => {
      const totals = new Map<number, { codigo: number; nombre: string; total: number }>();
      rows.forEach((row) => {
        const codigo = normalizeNullableNumber(row.vendedorCodigo) ?? 0;
        if (configuredSellerCodeSet && !configuredSellerCodeSet.has(codigo)) return;
        const nombre = normalizeNullableString(row.vendedorNombre) ?? "SIN DATOS";
        const current = totals.get(codigo);
        if (current) current.total += 1;
        else totals.set(codigo, { codigo, nombre, total: 1 });
      });
      return Array.from(totals.values())
        .filter((item) => item.total > 0)
        .sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));
    };

    const groupFinanciacionPorVendedor = (
      value: (row: DashboardSalonFinanciacionPorVendedorRow) => number | string | null,
    ) =>
      financiacionRows
        .map((row) => ({
          codigo: normalizeNullableNumber(row.vendedorCodigo) ?? 0,
          nombre: normalizeNullableString(row.vendedorNombre) ?? "SIN DATOS",
          total: normalizeNullableNumber(value(row)) ?? 0,
        }))
        .filter((item) => item.total > 0 && (!configuredSellerCodeSet || configuredSellerCodeSet.has(item.codigo)))
        .sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));
    const totalDiasDelMes = new Date(Date.UTC(filters.anio, filters.mes, 0)).getUTCDate();
    const operacionesPorDia = Array.from({ length: totalDiasDelMes }, (_, index) => index + 1)
      .filter((dia) => {
        const diaSemana = new Date(Date.UTC(filters.anio, filters.mes - 1, dia)).getUTCDay();
        return diaSemana !== 0 && diaSemana !== 6;
      })
      .map((dia) => ({ dia, total: 0 }));
    rows.forEach((row) => {
      const vendedorCodigo = normalizeNullableNumber(row.vendedorCodigo) ?? 0;
      if (configuredSellerCodeSet && !configuredSellerCodeSet.has(vendedorCodigo)) return;
      const dia = getDayFromFechaAsignacion(row.fechaAsignacion);
      const item = operacionesPorDia.find((operacion) => operacion.dia === dia);
      if (item) item.total += 1;
    });

    return {
      periodo: { anio: filters.anio, mes: filters.mes },
      sucursal: rows[0]?.sucursalNombre ?? `Sucursal ${filters.sucursalCodigo}`,
      totalOperaciones: rows.length,
      totalOperacionesTodasSucursales: allBranchesRows.length,
      objetivoVendedores,
      objetivoOperacionesTotales,
      objetivoOperacionesDiarias,
      vendedores: groupSellers(),
      usadosPorVendedor: groupFinanciacionPorVendedor((row) => row.cantidadUsados),
      creditosPorVendedor: groupFinanciacionPorVendedor((row) => row.cantidadCreditos),
      modelos: groupRows((row) => row.modeloNombre),
      operacionesPorDia,
      imagenesModelos: (config?.imagenesModelosDashboardSalon ?? []).map((item) => ({
        modelo: item.modelo,
        imageUrl: item.imagePath,
      })),
      imagenesVendedores: (config?.imagenesVendedoresDashboardSalon ?? []).map((item) => ({
        vendedorCodigo: item.vendedorCodigo,
        imageUrl: item.imagePath,
      })),
    };
  }

  static async getAnalisisVendedor(
    filters: AnalisisVendedorFilters,
  ): Promise<AnalisisVendedorResponse> {
    const [vendedores, resumenRows, operationRows, usadosRows, creditoRows, descuentoRows, totalRows] = await Promise.all([
      this.getAnalisisVendedorFilters(),
      sequelizeNIC.query<AnalisisVendedorMensualPorModeloRow>(
        analisisVendedorMensualPorModeloQuery(filters.vendedor !== null),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            vendedor: filters.vendedor ?? undefined,
          },
        },
      ),
      sequelizeNIC.query<AnalisisOperacionPreventaRow>(
        analisisVendedorOperacionesQuery(filters.vendedor !== null),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            vendedor: filters.vendedor ?? undefined,
          },
        },
      ),
      sequelizeNIC.query<AnalisisVendedorUsadosMensualRow>(
        analisisVendedorUsadosMensualQuery(filters.vendedor !== null),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            vendedor: filters.vendedor ?? undefined,
          },
        },
      ),
      sequelizeNIC.query<AnalisisVendedorCreditoMensualRow>(
        analisisVendedorCreditoMensualQuery(filters.vendedor !== null),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            vendedor: filters.vendedor ?? undefined,
          },
        },
      ),
      sequelizeNIC.query<AnalisisVendedorDescuentoMensualRow>(
        analisisVendedorDescuentoMensualQuery(filters.vendedor !== null),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
            vendedor: filters.vendedor ?? undefined,
          },
        },
      ),
      sequelizeNIC.query<AnalisisVendedorTotalRow>(
        analisisVendedorMensualPorModeloQuery(false),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio: filters.anio,
          },
        },
      ),
    ]);

    const totalSucursalRows =
      filters.vendedor === null
        ? []
        : await sequelizeNIC.query<AnalisisVendedorTotalRow>(
            analisisVendedorTotalSucursalQuery(),
            {
              type: QueryTypes.SELECT,
              replacements: {
                anio: filters.anio,
                vendedor: filters.vendedor,
              },
            },
          );

    const modelos = Array.from(
      new Set(
        resumenRows
          .map((row) => String(row.modelo ?? "").trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b));

    const chartData: AnalisisVendedorChartItem[] = MONTH_LABELS.map((label, index) => {
      const baseRow: AnalisisVendedorChartItem = {
        mes: index + 1,
        label,
        total: 0,
      };

      modelos.forEach((modelo) => {
        baseRow[modelo] = 0;
      });

      return baseRow;
    });

    resumenRows.forEach((row) => {
      const mes = normalizeNullableNumber(row.mes);
      const total = normalizeNullableNumber(row.total) ?? 0;
      const modelo = normalizeNullableString(row.modelo) ?? "SIN MODELO";

      if (!mes || mes < 1 || mes > 12) {
        return;
      }

      const currentMonth = chartData[mes - 1];

      if (!currentMonth) {
        return;
      }

      currentMonth[modelo] = total;
      currentMonth.total += total;
    });

    const vendedorLabel =
      filters.vendedor === null
        ? "Todos los vendedores"
        : vendedores.filters.vendedores.find((item) => item.value === filters.vendedor)?.label ?? `Vendedor ${filters.vendedor}`;

    const operations = operationRows.map((row) => ({
      numero: normalizeNullableNumber(row.numero),
      interno: normalizeNullableNumber(row.interno),
      fecha: serializeNullableDate(row.fecha),
      fechaFactura: null,
      cliente: normalizeNullableString(row.cliente) ?? "-",
      sucursal: "",
      vendedor: "",
      version: normalizeNullableString(row.version) ?? "",
      modelo: normalizeNullableString(row.modelo) ?? "",
      precio: normalizeNullableNumber(row.precio),
      vehiculo: null,
      accesorios: null,
      patentamiento: normalizeNullableNumber(row.patentamiento),
      flete: normalizeNullableNumber(row.flete),
      formulario: normalizeNullableNumber(row.formulario),
      prenda: normalizeNullableNumber(row.prenda),
      equipamiento: normalizeNullableNumber(row.equipamiento),
      preentrega: null,
      otro: normalizeNullableNumber(row.otro),
      bonificacion: normalizeNullableNumber(row.bonificacion),
      bonoTasa: null,
    }));

    const usadosMensual = usadosRows
      .map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        totalOperaciones: normalizeNullableNumber(row.total_operaciones) ?? 0,
        cantidadUsados: normalizeNullableNumber(row.cantidad_usados) ?? 0,
        promedioValorUsado: normalizeNullableNumber(row.promedio_valor_usado),
      }))
      .filter(
        (row): row is { mes: number; totalOperaciones: number; cantidadUsados: number; promedioValorUsado: number | null } =>
          row.mes !== null && row.mes >= 1 && row.mes <= 12,
      );

    const creditoMensual = creditoRows
      .map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        totalOperaciones: normalizeNullableNumber(row.total_operaciones) ?? 0,
        cantidadOperacionesCredito: normalizeNullableNumber(row.cantidad_operaciones_credito) ?? 0,
        promedioCredito: normalizeNullableNumber(row.promedio_credito),
      }))
      .filter(
        (row): row is { mes: number; totalOperaciones: number; cantidadOperacionesCredito: number; promedioCredito: number | null } =>
          row.mes !== null && row.mes >= 1 && row.mes <= 12,
      );

    const descuentoMensual = descuentoRows
      .map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        descuentoPromedio: normalizeNullableNumber(row.descuento_promedio),
        descuentoPromedioHilux: normalizeNullableNumber(row.descuento_promedio_hilux),
      }))
      .filter(
        (row): row is { mes: number; descuentoPromedio: number | null; descuentoPromedioHilux: number | null } =>
          row.mes !== null && row.mes >= 1 && row.mes <= 12,
      );

    const totalOperaciones = chartData.reduce((acc, row) => acc + row.total, 0);
    const cantidadOperacionesCredito = creditoMensual.reduce((acc, row) => acc + row.cantidadOperacionesCredito, 0);
    const cantidadOperacionesUsado = usadosMensual.reduce((acc, row) => acc + row.cantidadUsados, 0);
    const totalNegocio = totalRows.reduce((acc, row) => acc + (normalizeNullableNumber(row.total) ?? 0), 0);
    const porcentajeToma = totalOperaciones > 0 ? (cantidadOperacionesUsado / totalOperaciones) * 100 : null;
    const porcentajeVendedor =
      totalNegocio > 0 ? (totalOperaciones / totalNegocio) * 100 : null;
    const totalSucursal = totalSucursalRows.reduce((acc, row) => acc + (normalizeNullableNumber(row.total) ?? 0), 0);
    const porcentajeVendedorSucursal =
      filters.vendedor !== null && totalSucursal > 0 ? (totalOperaciones / totalSucursal) * 100 : null;

    return {
      filters: {
        anio: filters.anio,
        vendedor: filters.vendedor,
        vendedores: vendedores.filters.vendedores,
      },
      context: {
        vendedorLabel,
        modelos,
      },
      chartData,
      operations,
      summary: {
        totalOperaciones,
        cantidadOperacionesCredito,
        cantidadOperacionesUsado,
        porcentajeToma,
        porcentajeVendedor,
        porcentajeVendedorSucursal,
      },
      usadosMensual,
      creditoMensual,
      descuentoMensual,
    };
  }

  static async getAnalisisPreventaFormaPago(
    numero: number,
  ): Promise<AnalisisOperacionPreventaFormaPagoResponse | null> {
    const [rows, chequesRows] = await Promise.all([
      sequelizeNIC.query<AnalisisOperacionPreventaFormaPagoRow>(
        analisisOperacionesPreventaFormaPagoQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            numero,
          },
        },
      ),
      sequelizeNIC.query<AnalisisOperacionPreventaFormaPagoChequeRow>(
        analisisOperacionesPreventaFormaPagoChequesQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            numero,
          },
        },
      ),
    ]);

    const row = rows[0];

    if (!row) {
      return null;
    }

    const cheques = chequesRows.map((chequeRow) => {
      const capital = normalizeNullableNumber(chequeRow.oc_capital);
      const interes = normalizeNullableNumber(chequeRow.oc_interes);
      const importeTotal =
        capital === null && interes === null ? null : Number(capital ?? 0) + Number(interes ?? 0);
      const tasaInteres =
        capital !== null && capital > 0 && interes !== null ? (interes / capital) * 100 : null;

      return {
        renglon: normalizeNullableNumber(chequeRow.oc_renglon),
        fecha:
          chequeRow.oc_fecha instanceof Date
            ? chequeRow.oc_fecha.toISOString()
            : normalizeNullableString(chequeRow.oc_fecha),
        capital,
        interes,
        tasaInteres,
        importeTotal,
      };
    });

    return {
      data: {
        numero: normalizeNullableNumber(row.numero),
        vendedor: normalizeNullableString(row.vendedor) ?? "SIN VENDEDOR",
        usados: normalizeNullableNumber(row.usados),
        contado: normalizeNullableNumber(row.contado),
        cheque: normalizeNullableNumber(row.cheque),
        credito_bancario: normalizeNullableNumber(row.credito_bancario),
        cheques,
      },
    };
  }

  static async getAnalisisPreventaDescuentoMensual(
    anio: number,
    modelo?: string,
  ): Promise<AnalisisOperacionPreventaDescuentoMensualResponse> {
    const [rowsModelo, rowsSucursal, rowsVendedor] = await Promise.all([
      sequelizeNIC.query<AnalisisOperacionPreventaDescuentoMensualRow>(
        analisisOperacionesPreventaDescuentoMensualQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio,
          },
        },
      ),
      sequelizeNIC.query<AnalisisOperacionPreventaDescuentoMensualRow>(
        analisisOperacionesPreventaDescuentoMensualSucursalQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio,
          },
        },
      ),
      sequelizeNIC.query<AnalisisOperacionPreventaDescuentoMensualRow>(
        analisisOperacionesPreventaDescuentoMensualVendedorQuery(Boolean(modelo)),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio,
            modelo,
          },
        },
      ),
    ]);

    const normalizedRows = [
      ...rowsModelo.map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        modelo: normalizeNullableString(row.modelo) ?? "SIN MODELO",
        descuentoPromedio: normalizeNullableNumber(row.descuento_promedio),
      })),
      ...rowsSucursal.map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        sucursal: normalizeNullableString(row.sucursal) ?? "SIN SUCURSAL",
        descuentoPromedio: normalizeNullableNumber(row.descuento_promedio),
      })),
      ...rowsVendedor.map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        vendedor: normalizeNullableString(row.vendedor) ?? "SIN VENDEDOR",
        descuentoPromedio: normalizeNullableNumber(row.descuento_promedio),
      })),
    ];

    const data: AnalisisOperacionPreventaDescuentoMensualItem[] = normalizedRows
      .filter(
        (row) =>
          row.mes !== null &&
          row.mes >= 1 &&
          row.mes <= 12 &&
          row.descuentoPromedio !== null,
      )
      .map((row) => {
        const base = {
          mes: row.mes as number,
          descuentoPromedio: row.descuentoPromedio as number,
        };

        if ("modelo" in row) {
          return {
            ...base,
            modelo: row.modelo,
          };
        }

        if ("sucursal" in row) {
          return {
            ...base,
            sucursal: row.sucursal,
          };
        }

        return {
          ...base,
          vendedor: row.vendedor,
        };
      });

    return {
      filters: {
        anio,
        tipo: "Cero",
      },
      data,
    };
  }

  static async getAnalisisPreventaResumenFinanciacion(
    anio: number,
    mes: number,
  ): Promise<AnalisisOperacionPreventaResumenFinanciacionResponse> {
    const [rowsResumen, rowsPromedioCredito] = await Promise.all([
      sequelizeNIC.query<AnalisisOperacionPreventaResumenFinanciacionRow>(
        analisisOperacionesPreventaResumenFinanciacionQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio,
            mes,
          },
        },
      ),
      sequelizeNIC.query<AnalisisOperacionPreventaPromedioCreditoPorModeloRow>(
        analisisOperacionesPreventaPromedioCreditoPorModeloQuery(),
        {
          type: QueryTypes.SELECT,
          replacements: {
            anio,
            mes,
          },
        },
      ),
    ]);

    const resumen = rowsResumen[0];

    return {
      filters: {
        anio,
        mes,
        tipo: "Cero",
      },
      data: {
        cantidadOperacionesCredito: normalizeNullableNumber(resumen?.cantidad_operaciones_credito) ?? 0,
        cantidadOperacionesUsado: normalizeNullableNumber(resumen?.cantidad_operaciones_usado) ?? 0,
        promedioValorUsado: normalizeNullableNumber(resumen?.promedio_valor_usado),
        promedioCreditoPorModelo: rowsPromedioCredito
          .map((row) => ({
            modelo: normalizeNullableString(row.modelo) ?? "SIN MODELO",
            promedioCredito: normalizeNullableNumber(row.promedio_credito),
          }))
          .filter(
            (
              row,
            ): row is {
              modelo: string;
              promedioCredito: number;
            } => row.promedioCredito !== null,
          )
          .sort((a, b) => a.modelo.localeCompare(b.modelo)),
      },
    };
  }

  static async getAnalisisPreventaUsadosMensual(
    anio: number,
  ): Promise<AnalisisOperacionPreventaUsadosMensualResponse> {
    const rows = await sequelizeNIC.query<AnalisisOperacionPreventaUsadosMensualRow>(
      analisisOperacionesPreventaUsadosMensualQuery(),
      {
        type: QueryTypes.SELECT,
        replacements: { anio },
      },
    );

    const data = rows
      .map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        totalOperaciones: normalizeNullableNumber(row.total_operaciones) ?? 0,
        cantidadUsados: normalizeNullableNumber(row.cantidad_usados) ?? 0,
        promedioValorUsado: normalizeNullableNumber(row.promedio_valor_usado),
      }))
      .filter(
        (row): row is { mes: number; totalOperaciones: number; cantidadUsados: number; promedioValorUsado: number | null } =>
          row.mes !== null && row.mes >= 1 && row.mes <= 12,
      );

    return {
      filters: {
        anio,
        tipo: "Cero",
      },
      data,
    };
  }

  static async getAnalisisPreventaCreditoMensual(
    anio: number,
  ): Promise<AnalisisOperacionPreventaCreditoMensualResponse> {
    const rows = await sequelizeNIC.query<AnalisisOperacionPreventaCreditoMensualRow>(
      analisisOperacionesPreventaCreditoMensualQuery(),
      {
        type: QueryTypes.SELECT,
        replacements: { anio },
      },
    );

    const data = rows
      .map((row) => ({
        mes: normalizeNullableNumber(row.mes),
        totalOperaciones: normalizeNullableNumber(row.total_operaciones) ?? 0,
        cantidadOperacionesCredito: normalizeNullableNumber(row.cantidad_operaciones_credito) ?? 0,
        promedioCredito: normalizeNullableNumber(row.promedio_credito),
      }))
      .filter(
        (row): row is { mes: number; totalOperaciones: number; cantidadOperacionesCredito: number; promedioCredito: number | null } =>
          row.mes !== null && row.mes >= 1 && row.mes <= 12,
      );

    return {
      filters: {
        anio,
        tipo: "Cero",
      },
      data,
    };
  }

}
