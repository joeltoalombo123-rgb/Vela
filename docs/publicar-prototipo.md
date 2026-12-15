# Publicar el prototipo para presentarlo (solo la web, gratis, sin claves)

Este camino sirve para **mostrar y aprobar** el diseño. Se publica **solo la web** en Cloudflare Pages. No hace falta Railway, base de datos ni ninguna clave.

**Qué funciona en el prototipo:**
- Todas las páginas, fotos, filtros, búsqueda y carrito.
- Checkout de 3 pasos con totales, envío e IVA calculados con las mismas reglas de la tienda real.
- Pago con tarjeta simulado, confirmación y «Seguir mi pedido».

**Qué es simulado:**
- No hay ventas ni cobros.
- Los pedidos se guardan solo en el navegador de quien prueba.
- El formulario de contacto no envía mensajes.
- Arriba se ve el aviso «Boceto de presentación de VELA… No se realizan ventas ni cobros».
- Google no lo indexa.

## Pasos (≈ 10 min)

1. Entra a **dash.cloudflare.com** y crea una cuenta gratuita.
2. **Workers & Pages → Create → Pages → Connect to Git** → conecta GitHub y elige **VELA-tienda**.
3. Configuración de compilación:

   | Campo | Valor |
   |---|---|
   | Framework preset | `None` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory (avanzado) | `frontend` |

4. **Environment variables** (ninguna es secreta):

   | Variable | Valor |
   |---|---|
   | `VITE_DEMO` | `1` |
   | `VITE_SITE_URL` | `https://vela-tienda.pages.dev` (o la dirección que te dé Cloudflare) |
   | `NODE_VERSION` | `22` |

5. **Save and Deploy**. En 1 a 3 minutos tendrás el link, por ejemplo `https://vela-tienda.pages.dev`.

Cada vez que se suba un cambio a GitHub, Cloudflare publica la nueva versión solo.

## Para la presentación

- Recorrido sugerido: Inicio → Vestidos → un vestido → elegir color y talla → carrito → Continuar con la compra → Tarjeta → «Simular pago aprobado» → Seguir mi pedido.
- **Analítica en vivo:** acepta las cookies. Hay tres entradas: el enlace **«Ver eventos GA4 →»** en la franja negra de arriba, la dirección **`/eventos-ga4`** y el botón **«Eventos GA4 · n»** (abajo a la izquierda). El panel «Eventos GA4 (solo prototipo)» muestra cada evento con su hora y su JSON, el más reciente arriba. Nada se envía a Google. Si rechazas las cookies, el panel lo dice y no registra nada: así se demuestra que se respeta el consentimiento. Documento para presentar: `docs/eventos-ga4-vela.pdf`.
- Los recuadros **[PENDIENTE]** marcan datos reales que el negocio aún debe entregar (WhatsApp, RUC, medidas, etc.). No se inventaron a propósito.

## Después de la aprobación

Se sigue `docs/fase-4-publicacion.md`: servidor en Railway, pasarela real, textos legales revisados y dominio propio. En Cloudflare se quita `VITE_DEMO`.

## Si publicas con Cloudflare Workers (`wrangler`)

La web se compila **en tu computadora** y se sube la carpeta `dist`. Compila siempre en modo boceto antes de subir:

```bash
cd frontend
VITE_DEMO=1 npm run build
npx wrangler deploy
```

En Windows (PowerShell): `$env:VITE_DEMO="1"; npm run build; npx wrangler deploy`.
Si al abrir `/eventos-ga4` sale la página 404, o no ves el botón «Eventos GA4» abajo a la izquierda, la versión publicada es anterior o se compiló sin `VITE_DEMO=1`.
