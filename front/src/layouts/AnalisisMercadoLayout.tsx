import Loading from "@/components/Loading";
import AppFooter from "@/components/AppFooter";
import { hasModulePathAccess } from "@/helpers/access";
import { useAuth } from "@/hooks/useAuthe";
import { paths } from "@/routes/paths";
import { ChevronLeft } from "lucide-react";
import { Link, NavLink, Navigate, Outlet } from "react-router-dom";

const patentamientosSections = [
  {
    key: "general",
    label: "General",
    to: paths.analisis.patentamientos.dashboardGeneral,
  },
  {
    key: "marcas",
    label: "Marcas",
    to: paths.analisis.patentamientos.dashboardMarcas,
  },
  {
    key: "pickup",
    label: "Hilux",
    to: paths.analisis.patentamientos.dashboardPickup,
  },
  { key: "sw4", label: "SW4", to: paths.analisis.patentamientos.dashboardSw4 },
  {
    key: "c-cross",
    label: "C. Cross",
    to: paths.analisis.patentamientos.dashboardCCross,
  },
  {
    key: "y-cross",
    label: "Y. Cross",
    to: paths.analisis.patentamientos.dashboardYCross,
  },
  {
    key: "yaris",
    label: "Yaris",
    to: paths.analisis.patentamientos.dashboardYaris,
  },
  {
    key: "localidad",
    label: "Localidad",
    to: paths.analisis.patentamientos.dashboardLocalidad,
  },
  {
    key: "inscripcion-unidades",
    label: "Traslado Furlong",
    to: paths.analisis.patentamientos.dashboardInscripcionUnidades,
  },
];

const transferenciasSections = [
  {
    key: "general",
    label: "General",
    to: paths.analisis.transferencias.dashboardGeneral,
  },
];

export default function AnalisisMercadoLayout() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) return <Loading />;

  if (!isAuthenticated || !user) {
    return <Navigate to={paths.login} replace />;
  }

  const canViewPatentamientos = hasModulePathAccess(
    user,
    "patentamientos",
    paths.analisis.patentamientos.dashboardGeneral,
  );
  const canViewTransferencias = hasModulePathAccess(
    user,
    "transferencias",
    paths.analisis.transferencias.dashboardGeneral,
  );

  const navGroups = [
    canViewPatentamientos
      ? {
          title: "Patentamiento",
          items: patentamientosSections,
        }
      : null,
    canViewTransferencias
      ? {
          title: "Transferencias",
          items: transferenciasSections,
        }
      : null,
  ].filter(Boolean) as Array<{
    title: string;
    items: typeof patentamientosSections;
  }>;

  return (
    <div className="font-preset min-h-screen bg-muted">
      <header data-print-hidden="true" className="border-b border-border bg-card px-3 py-2 shadow-sm">
        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="hidden shrink-0 xl:block">
              <p className="text-primary text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Modulo unificado
              </p>
              <h1 className="text-base font-semibold tracking-tight text-foreground">Analisis de mercado</h1>
            </div>
            <Link
              to={paths.home}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition hover:bg-secondary"
              aria-label="Volver al inicio"
              title="Volver al inicio"
            >
              <ChevronLeft size={15} />
              Inicio
            </Link>
          </div>

          <nav className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {navGroups.map((group) => (
              <div key={group.title} className="flex flex-wrap items-center gap-1">
                <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {group.title}
                </span>
                {group.items.map((section) => (
                  <NavLink
                    key={`${group.title}-${section.key}`}
                    to={section.to}
                    className={({ isActive }) =>
                      `inline-flex items-center rounded-md border px-2.5 py-1.5 text-xs font-medium transition ${
                        isActive
                          ? "border-border bg-primary text-primary-foreground"
                          : "border-transparent text-muted-foreground hover:border-border hover:bg-secondary hover:text-foreground"
                      }`
                    }
                    aria-label={section.label}
                    title={`${group.title} - ${section.label}`}
                  >
                    {section.label}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </header>

      <main className="min-w-0 px-2 py-3 print-main-area">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}
