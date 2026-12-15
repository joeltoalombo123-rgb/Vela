/** Bloque «Eventos GA4» de la página de inicio. Solo existe en el boceto (VITE_DEMO=1): invita a ver en vivo
 *  qué mediría Google Analytics mientras se navega la tienda. No envía nada a Google. */
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { EVENTO_REGISTRO, leerRegistro } from "../lib/analytics";
import { ETAPAS, GUIA_EVENTOS } from "../lib/guiaEventos";
import { ABRIR_PANEL_GA4 } from "../pages/EventosGA4";

export function BloqueEventosGA4() {
  const [vistos, setVistos] = useState<number | null>(null);   // null en el HTML prerenderizado
  useEffect(() => {
    const leer = () => setVistos(new Set(leerRegistro().map((e) => e.nombre)).size);
    leer();
    window.addEventListener(EVENTO_REGISTRO, leer);
    return () => window.removeEventListener(EVENTO_REGISTRO, leer);
  }, []);
  const clave = GUIA_EVENTOS.filter((g) => g.clave).length;

  return (
    <section aria-labelledby="titulo-bloque-ga4" className="contenedor pt-20" data-testid="bloque-ga4-inicio">
      <div className="grid gap-8 rounded-[2rem] border border-linea bg-perla p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="sobretitulo mb-3">Analítica del boceto · Google Analytics 4</p>
          <h2 id="titulo-bloque-ga4" className="text-4xl sm:text-5xl">Mira lo que mide <em>la tienda</em></h2>
          <p className="mt-4 max-w-xl text-humo">
            Cada paso de la clienta, desde ver un vestido hasta pagarlo, genera un evento de GA4. En este boceto puedes verlos en vivo
            mientras navegas, con lo que cada uno le dice a VELA. Nada se envía a Google.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/eventos-ga4" className="boton">Ver eventos GA4</Link>
            <button type="button" className="boton-claro" onClick={() => window.dispatchEvent(new Event(ABRIR_PANEL_GA4))}>Abrir el panel en vivo</button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <ul className="grid grid-cols-3 gap-3">
          {[
            [String(GUIA_EVENTOS.length), "eventos"],
            [String(clave), "eventos clave"],
            [vistos === null ? "—" : String(vistos), "vistos en tu visita"],
          ].map(([n, t]) => (
            <li key={t} className="rounded-3xl bg-lino p-4 text-center">
              <span className="block font-serif text-4xl text-vino sm:text-5xl">{n}</span>
              <span className="mt-1 block text-xs text-humo">{t}</span>
            </li>
          ))}
          </ul>
          <p className="mt-3 text-center text-xs text-humo">{ETAPAS.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
