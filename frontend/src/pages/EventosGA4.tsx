/** Apartado «Eventos GA4» del boceto (solo con VITE_DEMO=1): la guía de los 22 eventos de VELA dentro de la web,
 *  con lo que ya ocurrió en esta visita. No envía nada a Google: lee el mismo registro que el panel flotante. */
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Encabezado, Migas, Pendiente } from "../components/Ui";
import { EVENTO_REGISTRO, guardarConsentimiento, leerConsentimiento, leerRegistro, limpiarRegistro, type RegistroGA } from "../lib/analytics";
import { ETAPAS, GUIA_EVENTOS, guiaDe } from "../lib/guiaEventos";
import { Seo } from "../lib/seo";

/** Pide al panel flotante que se abra (lo escucha demo/PanelGA4.tsx). */
export const ABRIR_PANEL_GA4 = "vela-abrir-panel-ga4";

const hora = (iso: string) => new Date(iso).toLocaleTimeString("es-EC", { hour12: false });

export default function EventosGA4() {
  const [eventos, setEventos] = useState<RegistroGA[]>([]);
  const [acepto, setAcepto] = useState<boolean | null>(null);

  useEffect(() => {
    const leer = () => { setEventos(leerRegistro()); const c = leerConsentimiento(); setAcepto(c ? c.analitica : null); };
    leer();
    window.addEventListener(EVENTO_REGISTRO, leer);
    window.addEventListener("vela-consentimiento", leer);
    return () => { window.removeEventListener(EVENTO_REGISTRO, leer); window.removeEventListener("vela-consentimiento", leer); };
  }, []);

  const vistos = new Set(eventos.map((e) => e.nombre));
  const hechos = GUIA_EVENTOS.filter((g) => vistos.has(g.evento)).length;
  const clave = GUIA_EVENTOS.filter((g) => g.clave);

  return (
    <div className="contenedor pb-20">
      <Seo titulo="Eventos GA4 del boceto | VELA" ruta="/eventos-ga4" noindex
        descripcion="Guía de los eventos de Google Analytics 4 que mide la tienda VELA, con los que ya ocurrieron en esta visita." />
      <Migas items={[{ nombre: "Inicio", ruta: "/" }, { nombre: "Eventos GA4" }]} />
      <Encabezado sobre="Analítica · solo en el boceto" titulo="Eventos GA4 de VELA">
        <p>Lo que la tienda mide en cada paso de la clienta, qué aprende VELA con cada evento y cómo provocarlo aquí mismo.
          En el boceto no se envía nada a Google: los eventos solo se muestran en esta página y en el panel «Eventos GA4».</p>
      </Encabezado>

      {/* Estado y avance */}
      <section aria-labelledby="titulo-estado" className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl bg-vino p-6 text-perla lg:col-span-2">
          <h2 id="titulo-estado" className="text-3xl">Tu recorrido en esta visita</h2>
          <p className="mt-2 text-perla/85" data-testid="avance-ga4"><strong className="text-oro">{hechos} de {GUIA_EVENTOS.length}</strong> eventos ya ocurrieron · {eventos.length} {eventos.length === 1 ? "registro" : "registros"} en total</p>
          <progress value={hechos} max={GUIA_EVENTOS.length} aria-label="Eventos vistos" className="barra-avance mt-4 h-2 w-full overflow-hidden rounded-full" />
          {acepto !== true && (
            <div role="status" className="mt-5 rounded-2xl bg-perla/10 p-4 text-sm">
              {acepto === false ? "Rechazaste las cookies de analítica: no se registra ningún evento." : "Aún no aceptas las cookies de analítica: sin tu permiso no se registra ningún evento."}
              <button type="button" className="boton-perla mt-3 w-full sm:ml-3 sm:mt-0 sm:w-auto" onClick={() => guardarConsentimiento(true)}>Aceptar analítica</button>
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="boton-perla" onClick={() => window.dispatchEvent(new Event(ABRIR_PANEL_GA4))}>Abrir el panel flotante</button>
            <button type="button" className="inline-flex min-h-12 items-center rounded-full border border-perla/40 px-6 text-[0.8rem] font-semibold uppercase tracking-[0.16em] hover:border-oro hover:text-oro"
              onClick={() => { limpiarRegistro(); setEventos([]); }}>Empezar de cero</button>
          </div>
        </div>
        <div className="rounded-3xl bg-lino p-6">
          <h2 className="text-2xl">Eventos clave</h2>
          <p className="mt-1 text-sm text-humo">Se marcan como conversión en GA4.</p>
          <ul className="mt-3 space-y-2 text-sm">
            {clave.map((g) => (
              <li key={g.evento} className="flex items-center justify-between gap-2">
                <span><strong>{g.titulo}</strong> <code className="text-xs text-oro-oscuro">{g.evento}</code></span>
                <span className={vistos.has(g.evento) ? "font-semibold text-ok" : "text-humo"}>{vistos.has(g.evento) ? "✓" : "—"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-humo">ID de GA4 <Pendiente>G-XXXXXXXXXX</Pendiente></p>
        </div>
      </section>

      {/* Guía por etapa */}
      <section aria-labelledby="titulo-guia" className="mt-16" data-testid="pagina-guia-ga4">
        <p className="sobretitulo mb-3">Guía de eventos</p>
        <h2 id="titulo-guia" className="text-4xl sm:text-5xl">{ETAPAS.length} etapas, <em>{GUIA_EVENTOS.length} eventos</em></h2>
        {ETAPAS.map((etapa, i) => (
          <div key={etapa} className="mt-10">
            <h3 className="flex items-baseline gap-3 font-serif text-3xl"><span className="font-sans text-xs text-oro-oscuro">{String(i + 1).padStart(2, "0")}</span>{etapa}</h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {GUIA_EVENTOS.filter((g) => g.etapa === etapa).map((g) => {
                const hecho = vistos.has(g.evento);
                return (
                  <li key={g.evento} className={`rounded-3xl border p-5 ${hecho ? "border-ok/40 bg-[#eef5f0]" : "border-linea bg-perla"}`}>
                    <p className="flex items-start justify-between gap-3">
                      <span><strong className="block text-lg font-semibold">{g.titulo}</strong><code className="text-xs text-oro-oscuro">{g.evento}</code></span>
                      <span className={`shrink-0 text-xs ${hecho ? "font-semibold text-ok" : "text-humo"}`}>{hecho ? "✓ visto" : "pendiente"}</span>
                    </p>
                    {g.clave && <p className="insignia-oscura mt-2">Evento clave</p>}
                    <p className="mt-3 text-sm">{g.queMide}</p>
                    <p className="mt-2 text-sm text-humo"><strong className="text-noche">Pruébalo:</strong> {g.pruebalo}</p>
                    <p className="mt-2 font-mono text-[0.7rem] text-humo">{g.parametros}</p>
                    {g.ruta && <Link to={g.ruta} className="enlace-flecha mt-3">Ir a probarlo</Link>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      {/* Registro */}
      <section aria-labelledby="titulo-registro" className="mt-16">
        <p className="sobretitulo mb-3">Registro en vivo</p>
        <h2 id="titulo-registro" className="text-4xl">Lo que recibiría <em>Google Analytics</em></h2>
        <ol className="mt-6 divide-y divide-linea rounded-3xl border border-linea bg-perla" aria-live="polite">
          {eventos.length === 0 && <li className="p-6 text-center text-sm text-humo">Todavía no hay eventos. Acepta las cookies y navega la tienda.</li>}
          {eventos.slice(0, 15).map((e, i) => {
            const g = guiaDe(e.nombre);
            return (
              <li key={`${e.hora}-${i}`} className="p-4">
                <details>
                  <summary className="flex min-h-11 cursor-pointer list-none flex-wrap items-baseline justify-between gap-2">
                    <span><code className="font-semibold text-oro-oscuro">{e.nombre}</code>{g && <span className="ml-2 text-sm">{g.titulo} · {g.etapa}</span>}</span>
                    <time dateTime={e.hora} className="text-xs text-humo">{hora(e.hora)}</time>
                  </summary>
                  <pre className="mt-2 overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-crema p-3 font-mono text-xs">{JSON.stringify(e.params, null, 2)}</pre>
                </details>
              </li>
            );
          })}
        </ol>
        {eventos.length > 15 && <p className="mt-2 text-sm text-humo">Se muestran los 15 más recientes. El panel flotante tiene la lista completa.</p>}
      </section>
    </div>
  );
}
