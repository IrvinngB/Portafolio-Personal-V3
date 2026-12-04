# Blast Radius: posicionamiento profesional Full Stack

Mapa verificado sobre código actual; 2 superficies BREAKS, 6 AFFECTED y 1 INTERNAL.

| Surface | Consumers found | Class | Locations | Required handling |
|---------|----------------|-------|-----------|-------------------|
| `CVData.skillGroups`, traducciones | Skills; datos ES/EN | BREAKS | `src/components/SkillsSection.vue:100–135`; `src/data/cvData.ts:113,251` | Migrar render/config juntos; siete IDs y etiquetas bilingües; competencias separadas |
| `technicalSkills.languages` | About y Freelance | BREAKS | `src/components/AboutMeSection.vue:74`; `src/pages/FreelancePage.vue:191` | Conservar lista/contrato; idiomas aparte |
| Título/perfil | Hero, header, footer | AFFECTED | `src/components/HeroSection.vue:37–51,212–246`; `AppHeader.vue:19`; `AppFooter.vue:11` | Rol estable; retirar intervalo; texto compartido; comprobar envoltura |
| Experiencia/clientes | Timeline y página profesional | AFFECTED | `src/components/ExperienceSection.vue:17–42`; `src/pages/FreelancePage.vue:69–101,184` | Preservar puestos/fechas; enlace inicio a ancla nueva `clients`; no atribuir productos propios |
| `Project` opcional/estado | Destacado, detalles, insignia | AFFECTED | `src/components/ProjectsSection.vue:44–61,134–203,256–268` | Omitir evidencia desconocida; tres estados/ausencia; conservar `aria-expanded`/`inert` y enlaces |
| SEO/contenido inicial | Home, Freelance, head reactivo, Person/manifest | AFFECTED | `src/pages/HomePage.vue:26–60`; `FreelancePage.vue:312–339`; `src/composables/usePageSeo.ts:16–44`; `index.html:11,29,70–71`; `public/manifest.json:2–4` | Rol/descripciones coherentes; preservar canonical y contexto de servicios |
| Tokens/escala/movimiento | Ambas rutas y componentes compartidos | AFFECTED | `src/style.css:5–108,182–187`; `src/App.vue:21,63–65`; `src/components/HeroSection.vue:309`; `src/pages/FreelancePage.vue:674` | Contraste sobre superficies, cuerpo15/16, sin retrasos/revelados ocultos; override CSS de scroll inmediato incluso ante estilo inline |
| Datos bilingües | Selector y contenido localizado | AFFECTED | `src/composables/useLanguage.ts:8–28`; `src/data/translations.ts:1–108` | Paridad ES/EN; inicial ES compatible con SSG |
| Dominio/medios | Iconos por categoría | INTERNAL | `src/components/ProjectsSection.vue:248–254`; `src/types/index.ts:50` | Mantener dominio separado de procedencia; medios retirados sin consumidor nuevo |

## Must-handle list

- M1: Siete grupos tipados, traducciones y ES/EN sincronizados; conservar idiomas y herramientas relevantes.
- M2: Rol/perfil compartido y estable; cargos/educación intactos; acceso real a clientes profesionales.
- M3: Evidencia opcional, estados honestos y detalles/enlaces conservados.
- M4: SEO reactivo/inicial consistente y canonical intacto.
- M5: Validar tokens y movimiento sobre ambas rutas, incluyendo scroll inline.
- M6: Registrar datos pendientes y límites visuales; ejecutar build y comprobar HTML generado.

## Published surfaces & compatibility

Rutas `/` y `/freelance` públicas (`src/router.ts:4–5`), hashes/enlaces y CV se conservan. Añadir `#clients` es compatible. Sin API/DB ni paquete publicado; PDF/OG permanecen pendientes manuales. Sin runner de pruebas (`package.json:6–10`).

## Verdict: CONTAINED

Tareas MUST convertir M1–M6 en trabajo verificable.
