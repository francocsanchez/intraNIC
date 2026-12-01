import Loading from "@/components/Loading";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { desmarcarPreventa, getPreventasPendientesAsignacion, marcarPreventa } from "@/api/dms/preventasAPI";
import { formatCurrency } from "@/helpers/preventas";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Info, PackageCheck, Search, Undo2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type FiltroPreventa = "todas" | "marcadas" | "no-marcadas";

const formatFechaCarga = (value: string | null) => {
  if (!value) return "-";

  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
};

const formatFechaMarca = (value: string | null) => {
  if (!value) return "Fecha no disponible";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Fecha no disponible"
    : new Intl.DateTimeFormat("es-AR", { dateStyle: "short", timeStyle: "short" }).format(date);
};

const normalizeSearchText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-AR");

export default function PreventasView() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filtroPreventa, setFiltroPreventa] = useState<FiltroPreventa>("todas");
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["preventas", "pendientes-asignacion"],
    queryFn: getPreventasPendientesAsignacion,
  });
  const marcarMutation = useMutation({
    mutationFn: marcarPreventa,
    onSuccess: (response) => {
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["preventas", "pendientes-asignacion"] });
    },
    onError: (mutationError: Error) => toast.error(mutationError.message),
  });
  const desmarcarMutation = useMutation({
    mutationFn: desmarcarPreventa,
    onSuccess: (response) => {
      toast.success(response.message);
      queryClient.invalidateQueries({ queryKey: ["preventas", "pendientes-asignacion"] });
    },
    onError: (mutationError: Error) => toast.error(mutationError.message),
  });

  const preventas = data?.data ?? [];
  const preventasVisibles = useMemo(() => {
    const normalizedSearch = normalizeSearchText(search.trim());

    return preventas
      .filter(
        (preventa) =>
          !normalizedSearch ||
          normalizeSearchText(preventa.cliente).includes(normalizedSearch) ||
          String(preventa.numeroOperacion).includes(search.trim()),
      )
      .filter(
        (preventa) =>
          filtroPreventa === "todas" ||
          (filtroPreventa === "marcadas" ? preventa.esPreventa : !preventa.esPreventa),
      )
      .sort(
        (left, right) =>
          left.vendedor.localeCompare(right.vendedor, "es", { sensitivity: "base" }) ||
          (right.fechaCarga ?? "").localeCompare(left.fechaCarga ?? "") ||
          left.modelo.localeCompare(right.modelo, "es", { sensitivity: "base" }) ||
          left.version.localeCompare(right.version, "es", { sensitivity: "base" }) ||
          right.numeroOperacion - left.numeroOperacion,
      );
  }, [filtroPreventa, preventas, search]);

  const cantidadMarcadas = preventas.filter((preventa) => preventa.esPreventa).length;
  const cantidadNoMarcadas = preventas.length - cantidadMarcadas;
  const cantidadSinAnticipo = preventas.filter((preventa) => preventa.anticipos === 0).length;
  const cantidadConAnticipo = preventas.length - cantidadSinAnticipo;

  if (isLoading) return <Loading />;

  if (isError) {
    return (
      <div className="font-preset w-full bg-muted px-2 py-3">
        <section className="rounded-lg border border-destructive/30 bg-card p-3 shadow-sm">
          <h1 className="text-lg font-semibold text-foreground">Error al cargar preventas pendientes</h1>
          <p className="mt-1 text-sm text-destructive">{error.message}</p>
        </section>
      </div>
    );
  }

  return (
    <div className="font-preset w-full space-y-3 bg-muted px-2 py-3">
      <section className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm">
        <div className="px-3 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">SIAC</p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-foreground">Preventas pendientes</h1>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-muted-foreground">
            <span>Operaciones nuevas activas sin fecha de asignación, actualizadas directamente desde SIAC.</span>
            <span className="whitespace-nowrap">Sin anticipo: <strong className="font-semibold text-destructive">{cantidadSinAnticipo}</strong></span>
            <span className="whitespace-nowrap">Con anticipo: <strong className="font-semibold text-foreground">{cantidadConAnticipo}</strong></span>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col gap-3 border-b border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-base font-semibold tracking-tight text-foreground">Listado operativo</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {preventasVisibles.length} de {preventas.length} operaciones pendientes de asignación.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
            <Tabs value={filtroPreventa} onValueChange={(value) => setFiltroPreventa(value as FiltroPreventa)} className="shrink-0">
              <TabsList aria-label="Estado de preventa" className="w-full gap-1 rounded-md border border-border bg-background p-1 sm:w-auto">
                <TabsTrigger value="todas" className="flex-1 gap-1.5 sm:flex-none">
                  Todas <span className="tabular-nums text-[11px] opacity-75">{preventas.length}</span>
                </TabsTrigger>
                <TabsTrigger value="marcadas" className="flex-1 gap-1.5 sm:flex-none">
                  Marcadas <span className="tabular-nums text-[11px] opacity-75">{cantidadMarcadas}</span>
                </TabsTrigger>
                <TabsTrigger value="no-marcadas" className="flex-1 gap-1.5 sm:flex-none">
                  Sin marcar <span className="tabular-nums text-[11px] opacity-75">{cantidadNoMarcadas}</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <label className="relative block w-full sm:w-80">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar cliente u OP"
                className="h-8 w-full rounded-md border border-input bg-background py-1 pl-8 pr-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] text-sm">
            <thead className="bg-muted text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left">OP</th>
                <th className="px-3 py-2 text-left">F. carga</th>
                <th className="px-3 py-2 text-left">Cliente</th>
                <th className="px-3 py-2 text-left">Vendedor</th>
                <th className="px-3 py-2 text-left">Modelo</th>
                <th className="px-3 py-2 text-left">Versión</th>
                <th className="px-3 py-2 text-left">Color 1</th>
                <th className="px-3 py-2 text-left">Color 2</th>
                <th className="px-3 py-2 text-right">Anticipos</th>
                <th className="px-3 py-2 text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {preventasVisibles.map((preventa) => (
                <tr key={preventa.numeroOperacion} className="hover:bg-muted">
                  <td className="px-3 py-2 font-semibold text-foreground">{preventa.numeroOperacion}</td>
                  <td className="px-3 py-2 tabular-nums text-muted-foreground">{formatFechaCarga(preventa.fechaCarga)}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.cliente}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.vendedor}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.modelo}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.version}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.color1}</td>
                  <td className="px-3 py-2 text-muted-foreground">{preventa.color2}</td>
                  <td
                    className={`px-3 py-2 text-right font-medium tabular-nums ${
                      preventa.anticipos === 0 ? "bg-destructive/10 text-destructive" : "text-foreground"
                    }`}
                  >
                    {formatCurrency(preventa.anticipos)}
                  </td>
                  <td className="px-3 py-2 text-center">
                    {preventa.esPreventa ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => desmarcarMutation.mutate(preventa.numeroOperacion)}
                          disabled={desmarcarMutation.isPending}
                          title="Revertir marca de PREVENTA"
                          aria-label={`Desmarcar PREVENTA de la operación ${preventa.numeroOperacion}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Undo2 size={16} />
                        </button>
                        <Tooltip>
                          <TooltipTrigger
                            aria-label={`Ver quién marcó como PREVENTA la operación ${preventa.numeroOperacion}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            <Info size={15} />
                          </TooltipTrigger>
                          <TooltipContent>
                            Marcada por {preventa.marcadaPorNombre ?? "usuario desconocido"} el {formatFechaMarca(preventa.marcadaEn)}.
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => marcarMutation.mutate(preventa.numeroOperacion)}
                        disabled={marcarMutation.isPending}
                        title="Informar a Stock: PREVENTA"
                        aria-label="Informar a Stock: PREVENTA"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <PackageCheck size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!preventasVisibles.length ? (
                <tr>
                  <td colSpan={10} className="px-3 py-12 text-center text-sm text-muted-foreground">
                    {preventas.length
                      ? "No hay operaciones que coincidan con la búsqueda."
                      : "No hay operaciones nuevas pendientes de asignación."}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
