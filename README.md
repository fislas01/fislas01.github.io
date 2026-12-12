# Portfolio de Franco Islas

Sitio estático hecho con [Astro](https://astro.build). El contenido (casos, formación, textos) está separado del diseño: para actualizar el sitio solo se editan archivos de texto, sin tocar código.

## Dónde está cada cosa

| Qué querés cambiar | Archivo |
| --- | --- |
| Hero, diagnóstico del hero, sobre mí, método, contacto, datos destacados | `src/data/perfil.yaml` |
| Escenario jugable (situaciones, opciones, consecuencias) | `src/data/escenario.yaml` |
| Trayectoria laboral | `src/data/trayectoria.yaml` |
| Formación y certificaciones | `src/data/formacion.yaml` |
| Herramientas | `src/data/herramientas.yaml` |
| Casos de estudio en español | `src/content/casos/es/*.md` |
| Casos de estudio en inglés | `src/content/casos/en/*.md` |
| CV en PDF | Contenido en `cv/contenido.mjs`; se regenera con `node cv/generar.mjs` |
| Foto | `public/img/franco.jpg` (cuadrada, mínimo 640 × 640 px) |
| Datos ficticios del dashboard | `src/data/analytics-demo.json` |

El botón **Descargar CV** y la **foto** aparecen solos cuando el archivo existe con ese nombre exacto. Mientras no estén, el sitio muestra "Contacto" en lugar del CV y no muestra foto.

## Marcadores pendientes

Cualquier texto entre corchetes que empiece con `[COMPLETAR` o `[VALIDAR` aparece resaltado en amarillo en el sitio. Cuando tengas el dato, reemplazá todo el marcador, corchetes incluidos.

## Publicación (una sola vez)

1. En GitHub, creá un repositorio nuevo llamado exactamente **`fislas01.github.io`**, público y vacío (sin README).
2. Subí esta carpeta a ese repositorio (ver la guía de publicación que te pasé).
3. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Esperá 1 o 2 minutos. El sitio queda en `https://fislas01.github.io`.

Cada cambio que guardes en la rama `main` se publica solo. Podés seguir el estado en la pestaña **Actions**: verde es publicado, rojo es error (el detalle dice qué archivo revisar).

## Cómo editar desde la web de GitHub (sin instalar nada)

1. Entrá al repositorio y abrí el archivo (por ejemplo `src/data/formacion.yaml`).
2. Tocá el ícono del lápiz (**Edit this file**).
3. Hacé el cambio y tocá **Commit changes**.
4. En 1 o 2 minutos el sitio se actualiza.

## Agregar un caso nuevo

1. Copiá un caso existente, por ejemplo `src/content/casos/es/lms.md`, con otro nombre.
2. En el encabezado (entre las líneas `---`) cambiá:
   - `slug`: la dirección de la página, en minúsculas y con guiones (`mi-caso-nuevo`).
   - `orden`: el siguiente número libre. **Tiene que ser el mismo en la versión en inglés**: así el selector de idioma conecta las dos versiones.
   - `titulo`, `bajada`, `etiquetas`, `ficha`.
   - `categoria`: una de `e-learning`, `liderazgo`, `automatizacion`, `analytics` (define el filtro).
   - `estado`: `resultados` o `prototipo`.
   - `destacado` es opcional: un número y una frase corta.
3. Escribí el cuerpo con títulos `##`.
4. Repetí en `src/content/casos/en/` para el inglés.

Para ocultar un caso sin borrarlo, agregá `publicado: false` en su encabezado.

## Reglas de formato en los archivos `.yaml`

- Respetá la sangría (espacios al principio de la línea): YAML la usa para entender la estructura.
- Si un texto tiene dos puntos (`:`), ponelo entre comillas.
- Si GitHub Actions marca error después de un cambio, casi siempre es una sangría o unas comillas.

## Dominio propio (opcional)

1. Comprá el dominio (por ejemplo, `francoislas.com`) en un registrador como NIC Argentina, Namecheap o Cloudflare.
2. En GitHub: **Settings → Pages → Custom domain**, escribí el dominio y guardá.
3. En el registrador, creá estos registros DNS:
   - Cuatro registros `A` para `@` apuntando a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
   - Un registro `CNAME` para `www` apuntando a `fislas01.github.io`.
4. Activá **Enforce HTTPS** cuando GitHub lo habilite.
5. En `astro.config.mjs` cambiá `site` por el dominio nuevo, y en `public/robots.txt` la línea `Sitemap`.

## Trabajar en tu computadora (opcional)

Requiere Node.js 22.

```bash
npm install
npm run dev
```

El sitio queda en `http://localhost:4321` y se actualiza al guardar.

## Enlaces de seguimiento

Agregá `?ref=` y una etiqueta al final de la dirección para saber desde dónde llegó cada visita. Las estadísticas muestran las visitas agrupadas por etiqueta. Usá minúsculas, sin espacios ni tildes.

| Dónde lo usás | Enlace |
| --- | --- |
| Campo "Sitio web" del perfil de LinkedIn | `https://fislas01.github.io/?ref=linkedin` |
| Sección "Destacado" de LinkedIn | `https://fislas01.github.io/?ref=linkedin-destacado` |
| Publicaciones de LinkedIn | `https://fislas01.github.io/?ref=linkedin-post` |
| Firma de mail | `https://fislas01.github.io/?ref=firma` |
| CV en PDF (ya incluido) | `?ref=cv-es` y `?ref=cv-en` |
| Una postulación puntual | `https://fislas01.github.io/?ref=empresa-puesto` (por ejemplo, `?ref=acme-lyd`) |
| Postulación internacional | `https://fislas01.github.io/en/?ref=empresa-puesto` |

Para mandar directamente a un caso, la etiqueta va igual: `https://fislas01.github.io/casos/migracion-lms/?ref=acme-lyd`.

## Estadísticas de visitas

Panel: **https://fislas01.goatcounter.com** (entrás con tu mail y contraseña de GoatCounter). Son anónimas y sin cookies: muestran cantidades, no personas.

- **Pages:** visitas por página. `/` es el inicio en español y `/en/` en inglés.
- **Referrers / Campaigns:** desde dónde llegaron. Los enlaces con `?ref=` aparecen con su etiqueta.
- **Locations, Browsers, Systems, Sizes:** país, navegador, sistema operativo y tamaño de pantalla.

Acciones que el sitio registra como eventos:

| Evento | Qué significa |
| --- | --- |
| `cv-descarga-es` / `cv-descarga-en` | Descargaron el CV |
| `contacto-email` / `contacto-linkedin` | Tocaron el botón de mail o de LinkedIn en Contacto |
| `hero-diagnostico-...` | Qué situación eligieron en el inicio (aplicacion, lideres, plataforma, pedidos, medicion) |
| `escenario-inicio` | Empezaron el escenario jugable |
| `escenario-final-...` | Lo terminaron, con el resultado obtenido (equilibrio, riesgo, cliente, mejora) |
| `dashboard-filtro-...` | Filtraron el dashboard por puesto |
| `caso3-formulario-completo` | Recorrieron la réplica del formulario hasta el final |

Para que tus propias visitas no se cuenten: entrá una vez a `https://fislas01.github.io/#toggle-goatcounter` desde cada navegador que uses.
