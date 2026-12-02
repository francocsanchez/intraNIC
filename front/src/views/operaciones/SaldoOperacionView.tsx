import AutocompleteSelect from "@/components/ui/autocomplete-select";
import Loading from "@/components/Loading";
import { Button } from "@/components/ui/button";
import { paths } from "@/routes/paths";
import {
  exportSaldoOperacionSnapshot,
  exportSaldoOperacionResumen,
  getSaldoOperacionSnapshot,
  getSaldoOperacionSnapshotFilters,
  getSaldoOperacionSnapshotSyncStatus,
  getSaldoOperacionSnapshotSummary,
  getSaldoOperacionUsuarios,
  importSaldoOperacionCreditosLiquidados,
  syncSaldoOperacionSnapshot,
  updateSaldoOperacionSnapshotCancelacion,
  updateSaldoOperacionTipoCliente,
  updateSaldoOperacionUsuario,
} from "@/services/operacionesService";
import type {
  SaldoOperacionCreditoImportResponse,
  SaldoOperacionSnapshotItem,
  SaldoOperacionUsuario,
} from "@/types/index";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  Download,
  FileCheck2,
  GitBranch,
  Hourglass,
  Pencil,
  Search,
  RefreshCw,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import type {
  SaldoOperacionSnapshotSortKey,
  SaldoOperacionTipoCliente,
} from "@/services/operacionesService";

const PAGE_SIZE = 60;
const ALL = "__TODAS__";
type Section = "conSaldo" | "canceladas";
type Entrega = "entregadas" | "sin-entregar";
type SortDirection = "asc" | "desc";
const tableColumns: Array<{
  label: string;
  key: SaldoOperacionSnapshotSortKey;
}> = [
  { label: "OP", key: "codigoOperacion" },
  { label: "Cliente", key: "clienteNombre" },
  { label: "T. Cliente", key: "tipoCliente" },
  { label: "Sucursal", key: "sucursal" },
  { label: "Vendedor", key: "vendedor" },
  { label: "Usuario operación", key: "nombreUsuarioOperacion" },
  { label: "Modelo", key: "modeloGeneral" },
  { label: "Versión", key: "version" },
  { label: "Ubicación", key: "ubicacion" },
  { label: "F. asignación", key: "fechaAsignacion" },
  { label: "D. Asig", key: "diasAsignada" },
  { label: "F. cancelación", key: "fechaCancelacion" },
  { label: "D. Cancelación", key: "diasHastaCancelacion" },
  { label: "Cred", key: "creditoEstado" },
  { label: "Saldo", key: "saldo" },
];

const money = (value: number | null) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value ?? 0);
const syncDate = (value: string | null | undefined) => value ? new Intl.DateTimeFormat("es-AR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Argentina/Buenos_Aires" }).format(new Date(value)) : "Sin sincronizaciones";
const download = (blob: Blob, name: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
};

export default function SaldoOperacionView() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [section, setSection] = useState<Section>("conSaldo");
  const [entrega, setEntrega] = useState<Entrega>("sin-entregar");
  const [sucursal, setSucursal] = useState(ALL);
  const [ubicacion, setUbicacion] = useState(ALL);
  const [usuario, setUsuario] = useState(ALL);
  const [vendedor, setVendedor] = useState(ALL);
  const [operacionDraft, setOperacionDraft] = useState("");
  const [operacion, setOperacion] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] =
    useState<SaldoOperacionSnapshotSortKey>("saldo");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [pending, setPending] = useState<SaldoOperacionSnapshotItem | null>(
    null,
  );
  const [fechaCancelacion, setFechaCancelacion] = useState("");
  const [usuarioPending, setUsuarioPending] =
    useState<SaldoOperacionSnapshotItem | null>(null);
  const [usuarioSearch, setUsuarioSearch] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importResult, setImportResult] = useState<
    SaldoOperacionCreditoImportResponse["data"] | null
  >(null);
  const params = {
    section,
    entrega,
    sucursal: sucursal === ALL ? undefined : sucursal,
    ubicacion: ubicacion === ALL ? undefined : ubicacion,
    usuario: usuario === ALL ? undefined : usuario,
    vendedor: vendedor === ALL ? undefined : vendedor,
    operacion: operacion || undefined,
    page,
    limit: PAGE_SIZE,
    sortKey,
    sortDirection,
  };
  const table = useQuery({
    queryKey: ["saldo-operacion-snapshot", params],
    queryFn: ({ signal }) => getSaldoOperacionSnapshot(params, signal),
    refetchOnWindowFocus: false,
  });
  const filters = useQuery({
    queryKey: ["saldo-operacion-snapshot-filters"],
    queryFn: getSaldoOperacionSnapshotFilters,
    staleTime: 60_000,
  });
  const syncStatus = useQuery({
    queryKey: ["saldo-operacion-snapshot-sync-status"],
    queryFn: getSaldoOperacionSnapshotSyncStatus,
    staleTime: 30_000,
    refetchInterval: 30_000,
    refetchIntervalInBackground: true,
  });
  const summary = useQuery({
    queryKey: [
      "saldo-operacion-snapshot-summary",
      entrega,
      sucursal,
      ubicacion,
      usuario,
      vendedor,
    ],
    queryFn: ({ signal }) =>
      getSaldoOperacionSnapshotSummary(
        {
          entrega,
          sucursal: sucursal === ALL ? undefined : sucursal,
          ubicacion: ubicacion === ALL ? undefined : ubicacion,
          usuario: usuario === ALL ? undefined : usuario,
          vendedor: vendedor === ALL ? undefined : vendedor,
        },
        signal,
      ),
    staleTime: 30_000,
  });
  const usuarioSearchReady = usuarioSearch.trim().length >= 3;
  const usuarios = useQuery({
    queryKey: ["saldo-operacion-usuarios", usuarioSearch],
    queryFn: ({ signal }) =>
      getSaldoOperacionUsuarios(usuarioSearch.trim(), signal),
    enabled: Boolean(usuarioPending) && usuarioSearchReady,
    staleTime: 60_000,
  });
  const update = useMutation({
    mutationFn: (nextFechaCancelacion: string | null) =>
      pending
        ? updateSaldoOperacionSnapshotCancelacion(
            pending.codigoOperacion,
            nextFechaCancelacion,
          )
        : Promise.reject(new Error("No hay operacion seleccionada")),
    onSuccess: (_data, nextFechaCancelacion) => {
      toast.success(
        nextFechaCancelacion
          ? "Fecha de cancelacion actualizada"
          : "Fecha de cancelacion anulada",
      );
      setPending(null);
      queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot"] });
      queryClient.invalidateQueries({
        queryKey: ["saldo-operacion-snapshot-filters"],
      });
      queryClient.invalidateQueries({
        queryKey: ["saldo-operacion-snapshot-summary"],
      });
      queryClient.invalidateQueries({
        queryKey: ["saldo-operacion-tiempo-analysis"],
      });
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const syncMutation = useMutation({
    mutationFn: syncSaldoOperacionSnapshot,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot"] }),
        queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot-filters"] }),
        queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot-summary"] }),
        queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot-sync-status"] }),
        queryClient.invalidateQueries({ queryKey: ["saldo-operacion-tiempo-analysis"] }),
      ]);
      toast.success("Saldo de operación sincronizado");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const exporter = useMutation({
    mutationFn: () => exportSaldoOperacionSnapshot(params),
    onSuccess: (blob) => {
      download(
        blob,
        `saldo-operacion-${new Date().toISOString().slice(0, 10)}.xlsx`,
      );
      toast.success("Excel exportado");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const summaryExporter = useMutation({
    mutationFn: () =>
      exportSaldoOperacionResumen({
        entrega,
        sucursal: sucursal === ALL ? undefined : sucursal,
        ubicacion: ubicacion === ALL ? undefined : ubicacion,
        usuario: usuario === ALL ? undefined : usuario,
        vendedor: vendedor === ALL ? undefined : vendedor,
      }),
    onSuccess: (blob) => {
      download(
        blob,
        `saldo-operacion-detalle-cuadros-${new Date().toISOString().slice(0, 10)}.xlsx`,
      );
      toast.success("Detalle de cuadros exportado");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const importer = useMutation({
    mutationFn: (file: File) => importSaldoOperacionCreditosLiquidados(file),
    onSuccess: (response) => {
      setImportResult(response.data);
      queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot"] });
      queryClient.invalidateQueries({
        queryKey: ["saldo-operacion-snapshot-summary"],
      });
      queryClient.invalidateQueries({
        queryKey: ["saldo-operacion-tiempo-analysis"],
      });
      toast.success("Créditos liquidados importados");
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const updateUsuario = useMutation({
    mutationFn: (usuario: SaldoOperacionUsuario) =>
      usuarioPending
        ? updateSaldoOperacionUsuario(
            usuarioPending.codigoOperacion,
            usuario.codigo,
          )
        : Promise.reject(new Error("No hay operacion seleccionada")),
    onSuccess: () => {
      toast.success("Usuario de operacion actualizado");
      setUsuarioPending(null);
      setUsuarioSearch("");
      queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const updateTipoCliente = useMutation({
    mutationFn: ({
      codigoOperacion,
      tipoCliente,
    }: {
      codigoOperacion: number;
      tipoCliente: SaldoOperacionTipoCliente | null;
    }) => updateSaldoOperacionTipoCliente(codigoOperacion, tipoCliente),
    onSuccess: () => {
      toast.success("Tipo de cliente actualizado");
      queryClient.invalidateQueries({ queryKey: ["saldo-operacion-snapshot"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  if (table.isLoading) return <Loading />;
  if (table.isError)
    return <div className="p-4 text-destructive">{table.error.message}</div>;
  const rows = table.data?.data ?? [];
  const pagination = table.data?.pagination;
  const searchOperacion = () => {
    setOperacion(operacionDraft.trim());
    setPage(1);
  };
  const toggleSort = (nextKey: SaldoOperacionSnapshotSortKey) => {
    if (nextKey === sortKey)
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
    else {
      setSortKey(nextKey);
      setSortDirection("asc");
    }
    setPage(1);
  };
  const SortIcon = ({
    columnKey,
  }: {
    columnKey: SaldoOperacionSnapshotSortKey;
  }) =>
    columnKey !== sortKey ? (
      <ArrowUpDown className="size-3 text-muted-foreground" />
    ) : sortDirection === "asc" ? (
      <ArrowUp className="size-3" />
    ) : (
      <ArrowDown className="size-3" />
    );

  return (
    <div className="space-y-3 bg-muted p-2 font-preset">
      <section className="space-y-2 rounded-md border border-border bg-card p-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="whitespace-nowrap text-xs text-muted-foreground">
            Operaciones:{" "}
            <b className="text-foreground">{pagination?.total ?? 0}</b>
          </span>
          <AutocompleteSelect
            aria-label="Sucursal"
            value={sucursal}
            onChange={(event) => {
              setSucursal(event.target.value);
              setPage(1);
            }}
            className="h-9 min-w-40 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value={ALL}>Todas las sucursales</option>
            {filters.data?.meta.sucursales.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </AutocompleteSelect>
          <AutocompleteSelect
            aria-label="Usuario"
            value={usuario}
            onChange={(event) => {
              setUsuario(event.target.value);
              setPage(1);
            }}
            className="h-9 min-w-40 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value={ALL}>Todos los usuarios</option>
            {filters.data?.meta.usuarios.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </AutocompleteSelect>
          <AutocompleteSelect
            aria-label="Vendedor"
            value={vendedor}
            onChange={(event) => {
              setVendedor(event.target.value);
              setPage(1);
            }}
            className="h-9 min-w-40 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value={ALL}>Todos los vendedores</option>
            {filters.data?.meta.vendedores.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </AutocompleteSelect>
          <AutocompleteSelect
            aria-label="Entrega"
            value={entrega}
            onChange={(event) => {
              setEntrega(event.target.value as Entrega);
              setPage(1);
            }}
            className="h-9 min-w-36 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value="sin-entregar">No entregadas</option>
            <option value="entregadas">Entregadas</option>
          </AutocompleteSelect>
          {entrega === "sin-entregar" && (
            <AutocompleteSelect
              aria-label="Sección"
              value={section}
              onChange={(event) => {
                setSection(event.target.value as Section);
                setPage(1);
              }}
              className="h-9 rounded-md border border-border bg-background px-2 text-xs"
            >
              <option value="conSaldo">Con saldo</option>
              <option value="canceladas">Canceladas</option>
            </AutocompleteSelect>
          )}
          <AutocompleteSelect
            aria-label="Ubicación"
            value={ubicacion}
            onChange={(event) => {
              setUbicacion(event.target.value);
              setPage(1);
            }}
            className="h-9 min-w-44 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value={ALL}>Todas las ubicaciones</option>
            {filters.data?.meta.ubicaciones.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </AutocompleteSelect>
          <Button
            size="sm"
            variant="outline"
            className="ml-auto h-8 px-2 text-[11px]"
            onClick={() => {
              setImportOpen(true);
              setImportFile(null);
              setImportResult(null);
            }}
          >
            <Upload className="size-3" /> Importar créditos
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={summaryExporter.isPending}
            onClick={() => summaryExporter.mutate()}
            className="h-8 px-2 text-[11px]"
          >
            <Download className="size-3" /> Detalle de cuadros
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 border-green-300 bg-green-100 px-2 text-[11px] text-green-800 hover:bg-green-200"
            onClick={() => navigate(paths.analisis.saldoOperacionCancelaciones)}
          >
            <GitBranch className="size-3" /> A. Canceladas
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 border-red-300 bg-red-100 px-2 text-[11px] text-red-800 hover:bg-red-200"
            onClick={() => navigate(paths.analisis.saldoOperacionNoCanceladas)}
          >
            <GitBranch className="size-3" /> A. No canceladas
          </Button>
          <Button
            size="sm"
            variant="outline"
            aria-label="Exportar Excel"
            title="Exportar Excel"
            disabled={exporter.isPending}
            onClick={() => exporter.mutate()}
            className="size-9 border-green-300 bg-green-100 p-0 text-green-800 hover:bg-green-200"
          >
            <Download />
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-1 md:grid-cols-4 xl:grid-cols-6">
          {summary.data?.data.map((item) => (
            <div
              key={item.modelo}
              className="rounded-md border border-border bg-muted p-2"
            >
              <div className="text-[11px] tracking-wide">{item.modelo}</div>
              <div className="text-base text-destructive">
                {money(item.saldo)}
              </div>
            </div>
          ))}
          <div className="rounded-md border border-border bg-muted p-2">
            <div className="text-[11px]">
              Crédito pendiente de liquidar - (
              {summary.data?.creditoPendienteCantidad ?? 0} cred)
            </div>
            <div className="text-base text-destructive">
              {money(summary.data?.creditoTotal ?? 0)}
            </div>
          </div>
          <div className="rounded-md border border-border bg-muted p-2">
            <div className="text-[11px]">
              Usado no cancelado - ({summary.data?.usadoCantidad ?? 0} usados)
            </div>
            <div className="text-base text-destructive">
              {money(summary.data?.usadoTotal ?? 0)}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-x-auto rounded-md border border-border bg-card">
        <div className="flex items-center justify-between gap-2 border-b border-border p-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Últ. sincronización: {syncDate(syncStatus.data?.data.sincronizadoEn)}</span>
            <Button size="xs" variant="ghost" title="Forzar sincronización" aria-label="Forzar sincronización" disabled={syncMutation.isPending} onClick={() => syncMutation.mutate()}>
              <RefreshCw className={`size-4 ${syncMutation.isPending ? "animate-spin" : ""}`} />
            </Button>
          </div>
          <div className="flex items-center gap-2">
          <input
            aria-label="Buscar operación"
            inputMode="numeric"
            value={operacionDraft}
            onChange={(event) =>
              setOperacionDraft(event.target.value.replace(/\D/g, ""))
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") searchOperacion();
            }}
            placeholder="Buscar OP"
            className="h-8 w-32 rounded-md border border-border bg-background px-2 text-xs"
          />
          <Button size="sm" variant="outline" onClick={searchOperacion}>
            <Search /> Buscar
          </Button>
          </div>
        </div>
        <table className="w-full min-w-[1680px] text-xs">
          <thead className="border-b border-border bg-muted text-left">
            <tr>
              {tableColumns.map((column) => (
                <th key={column.key} className="px-2 py-2 font-medium">
                  <button
                    type="button"
                    onClick={() => toggleSort(column.key)}
                    className="inline-flex items-center gap-1 whitespace-nowrap hover:text-foreground"
                    aria-label={`Ordenar por ${column.label}`}
                    aria-pressed={sortKey === column.key}
                  >
                    {column.label}
                    <SortIcon columnKey={column.key} />
                  </button>
                </th>
              ))}
              <th className="px-2 py-2 text-center font-medium" scope="col">
                Fact.
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.codigoOperacion}
                className={`border-b border-border last:border-0 ${row.entregada && !row.fechaCancelacion ? "bg-amber-100/70 hover:bg-amber-100" : ""}`}
              >
                <td className="px-2 py-1.5">{row.codigoOperacion}</td>
                <td className="px-2 py-1.5">{row.clienteNombre}</td>
                <td className="px-2 py-1.5">
                  <AutocompleteSelect
                    aria-label={`Tipo de cliente de la operación ${row.codigoOperacion}`}
                    value={row.tipoCliente ?? ""}
                    disabled={updateTipoCliente.isPending}
                    onChange={(event) =>
                      updateTipoCliente.mutate({
                        codigoOperacion: row.codigoOperacion,
                        tipoCliente: (event.target.value ||
                          null) as SaldoOperacionTipoCliente | null,
                      })
                    }
                    className="h-7 min-w-24 rounded-md border border-border bg-background px-1 text-xs"
                  >
                    <option value="">Sin clasificar</option>
                    <option value="Particular">Particular</option>
                    <option value="Leasing">Leasing</option>
                    <option value="Reventa">Reventa</option>
                    <option value="Empresa">Empresa</option>
                    <option value="Licitación">Licitación</option>
                  </AutocompleteSelect>
                </td>
                <td className="px-2 py-1.5">{row.sucursal}</td>
                <td className="px-2 py-1.5">{row.vendedor}</td>
                <td className="px-2 py-1.5">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setUsuarioPending(row);
                      setUsuarioSearch("");
                    }}
                  >
                    <Pencil />{" "}
                    {row.nombreUsuarioOperacion || row.usuarioOperacion}
                  </Button>
                </td>
                <td className="px-2 py-1.5">{row.modeloGeneral}</td>
                <td className="px-2 py-1.5">{row.version}</td>
                <td className="px-2 py-1.5">{row.ubicacion}</td>
                <td className="px-2 py-1.5">{row.fechaAsignacion ?? "-"}</td>
                <td className="px-2 py-1.5">{row.diasAsignada ?? "-"}</td>
                <td className="px-2 py-1.5">
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => {
                      setPending(row);
                      setFechaCancelacion(
                        row.fechaCancelacion ??
                          new Date().toISOString().slice(0, 10),
                      );
                    }}
                  >
                    {row.fechaCancelacion ?? "Ingresar fecha"}
                  </Button>
                </td>
                <td className="px-2 py-1.5">
                  {row.diasHastaCancelacion ?? "-"}
                </td>
                <td className="px-2 py-1.5 text-center">
                  {row.creditoEstado === "liquidado" ? (
                    <span
                      title={`Crédito liquidado por ${money(row.creditoLiquidadoMonto)}`}
                    >
                      <CheckCircle2
                        aria-label={`Crédito liquidado por ${money(row.creditoLiquidadoMonto)}`}
                        className="mx-auto size-4 text-green-700"
                      />
                    </span>
                  ) : row.creditoEstado === "pendiente" ? (
                    <span
                      title={`Crédito pendiente de liquidar por ${money(row.creditoBanco)}`}
                    >
                      <Hourglass
                        aria-label={`Crédito pendiente de liquidar por ${money(row.creditoBanco)}`}
                        className="mx-auto size-4 text-amber-700"
                      />
                    </span>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`px-2 py-1.5 font-medium ${row.saldo > 0 ? "text-destructive" : "text-green-700"}`}
                >
                  {money(row.saldo)}
                </td>
                <td className="px-2 py-1.5 text-center">
                  {row.fechaFactura && (
                    <FileCheck2
                      aria-label={`Facturada el ${row.fechaFactura}`}
                      className="mx-auto size-4 text-primary"
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <p className="p-6 text-center text-sm text-muted-foreground">
            No hay operaciones para los filtros seleccionados.
          </p>
        )}
      </section>
      <div className="flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={!pagination || pagination.page <= 1}
          onClick={() => setPage((value) => value - 1)}
        >
          Anterior
        </Button>
        <span className="text-xs">
          Página {pagination?.page ?? 1} de {pagination?.totalPages ?? 1}
        </span>
        <Button
          size="sm"
          variant="outline"
          disabled={!pagination?.hasNextPage}
          onClick={() => setPage((value) => value + 1)}
        >
          Siguiente
        </Button>
      </div>
      {importOpen && (
        <div
          className="fixed inset-0 z-50 bg-foreground/30 p-4"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className="max-h-[calc(100vh-2rem)] overflow-y-auto rounded-md border border-border bg-card p-4"
            style={{ width: "min(34rem, calc(100vw - 2rem))", flex: "none" }}
          >
            <h2 className="text-base font-semibold">
              Importar créditos liquidados
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              El Excel debe incluir las columnas Chasis y $ a Financiar.
            </p>
            <input
              type="file"
              accept=".xls,.xlsx"
              disabled={importer.isPending}
              onChange={(event) => {
                setImportFile(event.target.files?.[0] ?? null);
                setImportResult(null);
              }}
              className="mt-3 block w-full rounded-md border border-border bg-background p-2 text-xs"
            />
            {importResult && (
              <div className="mt-3 space-y-2 rounded-md border border-border bg-muted p-3 text-xs">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <span>
                    Válidas: <b>{importResult.validas}</b>
                  </span>
                  <span>
                    Nuevas: <b>{importResult.nuevas}</b>
                  </span>
                  <span>
                    Actualizadas: <b>{importResult.actualizadas}</b>
                  </span>
                  <span>
                    Repetidas: <b>{importResult.repetidas}</b>
                  </span>
                  <span>
                    Conciliadas: <b>{importResult.conciliadas}</b>
                  </span>
                  <span>
                    Sin coincidencia: <b>{importResult.sinCoincidencia}</b>
                  </span>
                  <span>
                    Descartadas: <b>{importResult.descartadas}</b>
                  </span>
                  <span>
                    Total filas: <b>{importResult.totalFilas}</b>
                  </span>
                </div>
                {importResult.errores.length > 0 && (
                  <div className="max-h-36 overflow-y-auto border-t border-border pt-2 text-destructive">
                    {importResult.errores.map((error) => (
                      <p key={`${error.row}-${error.chasis ?? ""}`}>
                        Fila {error.row}
                        {error.chasis ? ` · ${error.chasis}` : ""}:{" "}
                        {error.message}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setImportOpen(false)}>
                {importResult ? "Cerrar" : "Cancelar"}
              </Button>
              <Button
                disabled={!importFile || importer.isPending}
                onClick={() => {
                  if (importFile) importer.mutate(importFile);
                }}
              >
                {importer.isPending ? "Importando..." : "Importar"}
              </Button>
            </div>
          </div>
        </div>
      )}
      {pending && (
        <div
          className="fixed inset-0 z-50 bg-foreground/30 p-4"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className="rounded-md border border-border bg-card p-4"
            style={{
              width: "min(28rem, calc(100vw - 2rem))",
              height: "fit-content",
              flex: "none",
            }}
          >
            <h2 className="text-base font-semibold">Confirmar cancelación</h2>
            <div className="mt-3 space-y-2 text-sm">
              <p>
                OP: <b>{pending.codigoOperacion}</b>
              </p>
              <p>
                F. asignación:{" "}
                <b>{pending.fechaAsignacion ?? "Sin asignación"}</b>
              </p>
              <label className="grid gap-1">
                F. cancelación
                <input
                  type="date"
                  value={fechaCancelacion}
                  onChange={(event) => setFechaCancelacion(event.target.value)}
                  className="h-8 rounded-md border border-border bg-background px-2"
                />
              </label>
              <p>
                Días hasta cancelación:{" "}
                <b>
                  {pending.fechaAsignacion && fechaCancelacion
                    ? Math.round(
                        (Date.parse(`${fechaCancelacion}T00:00:00Z`) -
                          Date.parse(`${pending.fechaAsignacion}T00:00:00Z`)) /
                          86_400_000,
                      )
                    : "-"}
                </b>
              </p>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPending(null)}>
                Cancelar
              </Button>
              {pending.fechaCancelacion && (
                <Button
                  variant="outline"
                  disabled={update.isPending}
                  onClick={() => update.mutate(null)}
                >
                  Anular fecha
                </Button>
              )}
              <Button
                disabled={
                  update.isPending ||
                  !fechaCancelacion ||
                  !pending.fechaAsignacion
                }
                onClick={() => update.mutate(fechaCancelacion)}
              >
                {update.isPending ? "Guardando..." : "Confirmar"}
              </Button>
            </div>
          </div>
        </div>
      )}
      {usuarioPending && (
        <div
          className="fixed inset-0 z-50 bg-foreground/30 p-4"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            className="rounded-md border border-border bg-card p-4"
            style={{
              width: "min(28rem, calc(100vw - 2rem))",
              height: "fit-content",
              flex: "none",
            }}
          >
            <h2 className="text-base font-semibold">
              Corregir usuario de operación
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              OP {usuarioPending.codigoOperacion} · SIAC:{" "}
              {usuarioPending.nombreUsuarioOperacionOriginal ||
                usuarioPending.usuarioOperacionOriginal ||
                "Sin usuario"}
            </p>
            <input
              autoFocus
              value={usuarioSearch}
              onChange={(event) => setUsuarioSearch(event.target.value)}
              placeholder="Escribí al menos 3 caracteres"
              className="mt-3 h-8 w-full rounded-md border border-border bg-background px-2 text-sm"
            />
            <div className="mt-2 max-h-52 overflow-y-auto rounded-md border border-border">
              {!usuarioSearchReady ? (
                <p className="p-2 text-xs text-muted-foreground">
                  Ingresá al menos 3 caracteres para buscar.
                </p>
              ) : usuarios.isLoading ? (
                <p className="p-2 text-xs text-muted-foreground">
                  Buscando usuarios...
                </p>
              ) : usuarios.isError ? (
                <div className="space-y-2 p-2 text-xs text-destructive">
                  <p>{usuarios.error.message}</p>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => usuarios.refetch()}
                  >
                    Reintentar
                  </Button>
                </div>
              ) : !usuarios.data?.length ? (
                <p className="p-2 text-xs text-muted-foreground">
                  No se encontraron usuarios habilitados.
                </p>
              ) : (
                usuarios.data.map((usuario) => (
                  <button
                    key={usuario.codigo}
                    type="button"
                    disabled={updateUsuario.isPending}
                    onClick={() => updateUsuario.mutate(usuario)}
                    className="flex w-full items-center justify-between border-b border-border px-2 py-2 text-left text-xs last:border-0 hover:bg-muted"
                  >
                    <span>{usuario.nombre}</span>
                    <span className="text-muted-foreground">
                      {usuario.codigo}
                    </span>
                  </button>
                ))
              )}
            </div>
            <div className="mt-3 flex justify-end">
              <Button variant="outline" onClick={() => setUsuarioPending(null)}>
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
