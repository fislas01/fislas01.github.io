// Define qué campos lleva cada tipo de contenido. Si falta un campo obligatorio,
// el sitio no se publica y el error indica qué archivo corregir.
import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const casos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/casos' }),
  schema: z.object({
    idioma: z.enum(['es', 'en']),
    slug: z.string(),
    orden: z.number(),
    titulo: z.string(),
    bajada: z.string(),
    categoria: z.enum(['e-learning', 'liderazgo', 'automatizacion', 'analytics']),
    etiquetas: z.array(z.string()),
    estado: z.enum(['resultados', 'prototipo']),
    destacado: z.object({ valor: z.string(), texto: z.string() }).optional(),
    ficha: z.array(z.object({ etiqueta: z.string(), valor: z.string() })),
    publicado: z.boolean().default(true),
  }),
});

const perfil = defineCollection({ loader: file('src/data/perfil.yaml') });
const trayectoria = defineCollection({ loader: file('src/data/trayectoria.yaml') });
const formacion = defineCollection({ loader: file('src/data/formacion.yaml') });
const herramientas = defineCollection({ loader: file('src/data/herramientas.yaml') });
const escenario = defineCollection({ loader: file('src/data/escenario.yaml') });
// Cursos reconstruidos con contexto ficticio: un YAML por demo.
const demos = defineCollection({ loader: glob({ pattern: '*.yaml', base: './src/content/demos' }) });

export const collections = { casos, perfil, trayectoria, formacion, herramientas, escenario, demos };
