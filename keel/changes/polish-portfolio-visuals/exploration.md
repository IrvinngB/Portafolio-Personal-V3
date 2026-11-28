## Exploration: posicionamiento profesional y evolución visual del portafolio

### Current State

**Revisión de alcance, 2026-11-07.** El nuevo encargo amplía el pulido visual a contenido, pruebas de responsabilidad profesional, habilidades y SEO. Sustituye el alcance de la propuesta anterior, que excluía contenido profesional/SEO; propuesta, specs, clarificaciones y diseño existentes requieren revalidación antes de implementar. Se conservan sus hallazgos útiles, no sus decisiones incompatibles. Fase de investigación: no cambia la aplicación.

Vue 3/TypeScript, Tailwind y vite-ssg; contenido bilingüe duplicado en `cvDataES`/`cvDataEN`, etiquetas en `translations.ts` y abundantes textos locales en componentes. `useLanguage` selecciona los datos. Inicio: Hero → Proyectos → Sobre mí → Experiencia → Habilidades → Educación → Contacto; `/freelance` ofrece servicios y cuatro trabajos para terceros. Se conserva estructura, verde bosque/lima, fuentes, avatar, temas, navegación y funciones.

Revisión de código y extracción textual del sitio publicado facilitada por el orquestador; **no hay inspección visual renderizada**. El navegador no está disponible. Esto no impide investigar el contenido.

No se encontraron títulos Junior, Senior ni Tech Lead en el código activo. La subrepresentación es narrativa: `aboutMe.description` abre con estudios, la experiencia presenta funcionalidades sin explicar responsabilidad y el hero alterna rol/stack/disponibilidad freelance. `professionalProfile` contiene «Experto/Expert» y retórica genérica; actualmente no se renderiza, pero debe quedar coherente. `cvData.title` también alimenta header/footer.

**Evidencia y límites:**

| Información | Fuente disponible | Uso propuesto / límite |
|---|---|---|
| ~2 años, más de 5 proyectos, ciclo completo, arquitectura y coordinación técnica | Confirmación expresa del usuario | Perfil general; no convertir en años por empresa, equipo de tamaño inventado ni cargo formal |
| Sistema científico UTP, Django/PostgreSQL, ORCID e informes | `cvData.ts`; `cv.md` precisa centralización científica, CONACYT/SENACYT | Explicar implementación/integración; no atribuir arquitectura o liderazgo a ese empleo sin asociación confirmada |
| Pasantía UTP, Flask/Vue/MariaDB, mantenimiento/inventario | `cvData.ts`; `cv.md` añade autenticación, seguimiento y calendario | Conservar condición de pasantía y fechas; no inventar métricas |
| JIC, FlexWMS, LCDM, PGT: mantenimiento, módulos, correcciones, APIs | `freelanceClients`, visible en `/freelance` | Evidencia profesional de evolución de sistemas; no afirmar autoría completa ni duplicar LCDM como producto independiente sin matiz |
| RiskTrail: GPX, clima, modelos biomecánicos, PostGIS/pgRouting, FastAPI/Vue; estado activo | `projects`, destacado existente | Caso fuerte de integración y complejidad; no afirmar validación científica, precisión, usuarios ni servicio comercial |
| VentiBot, alerta IoT y web de diseño; estado completado | `projects`; `cv.md` respalda web/chatbot | Mantener; origen personal/académico/investigación y rol individual no están explícitos para todos |

`Project.category` significa dominio (`geo/ai/iot/web`), no procedencia. Faltan campos de responsabilidad, decisiones y contexto; `outcome` ya es opcional y no hay resultados cuantificados. `StatusBadge` trata todo estado no activo como completado: contemplar archivado/ausente si se modifica. No usar datos de `activeProjects` como logro actual: su único consumidor es `BuildingNowPanel`, sin uso en páginas.

### Affected Areas

- `src/data/cvData.ts`, `src/data/translations.ts`, `src/types/index.ts`: narrativa ES/EN, responsabilidades/contexto opcionales y categorías de habilidades.
- `src/components/HeroSection.vue`, `AboutMeSection.vue`, `ExperienceSection.vue`: título estable, relato contextual y contribuciones; conservar cargos históricos y CTA.
- `src/components/ProjectsSection.vue`: evidencia y detalles por tarjeta; RiskTrail sigue destacado. No existe expansión global de proyectos.
- `src/components/SkillsSection.vue`: siete grupos, separación entre herramientas y competencias; revisar marquee decorativo.
- `src/pages/HomePage.vue`, `index.html`, `public/manifest.json`: título, descripción, JSON-LD y metadatos coherentes; `usePageSeo` ya propaga OG/Twitter.
- `src/pages/FreelancePage.vue`, `AppHeader.vue`, `AppFooter.vue`: consumidores compartidos, coherencia comercial/profesional. About y Freelance consumen `technicalSkills.languages`: conservar idiomas aparte.
- `src/style.css`: mejoras acotadas de lectura/contraste. `cv.md`, PDF ES/EN y `public/og-image.png`: revisar coherencia manual; no regenerar ni afirmar haber inspeccionado PDFs en esta fase.

### Approaches

1. **Cambiar solo el título** — esfuerzo bajo; rápido, pero no demuestra autonomía ni reorganiza evidencias.
2. **Actualizar contenido y presentación existente** — esfuerzo medio; perfil claro, casos trazables y habilidades enfocadas sin reconstrucción. Requiere sincronía ES/EN y separar hechos de datos pendientes.
3. **Reconstruir como landing nueva** — esfuerzo alto y contrario al encargo; descartar.

### Recommendation

Elegir 2. Título estable **Full Stack Software Engineer** en ambos idiomas. Integrar Mid-Level como objetivo profesional de forma natural, no como cargo histórico; backend, arquitectura y liderazgo deben aparecer en contexto, evitando repetir todas las palabras clave en cada sección.

**Hero candidato:** «Desarrollo software de extremo a extremo: diseño la estructura técnica, implemento interfaces e integraciones y llevo las aplicaciones a producción. Combino desarrollo Full Stack y coordinación técnica para construir soluciones mantenibles.»

**Sobre mí candidato:** «Soy ingeniero de software Full Stack con aproximadamente dos años de experiencia y participación en más de cinco proyectos. Conecto interfaces, lógica de negocio, APIs y bases de datos para convertir necesidades concretas en aplicaciones que se pueden desplegar, mantener y evolucionar.

He trabajado en sistemas de información científica, plataformas de gestión e integraciones. Además del desarrollo, asumo decisiones de arquitectura, definición de estándares, revisión e integración de código y coordinación con otros desarrolladores. Me interesa entender el problema y responsabilizarme de la solución a lo largo de su ciclo de vida.» La formación y detalle personal pueden conservarse después. “Ingeniero de software” se usa como perfil funcional solicitado, sin atribuir título universitario finalizado; alternativa prudente: «Me dedico al desarrollo Full Stack…».

**Habilidades basadas en evidencia:**

| Grupo solicitado | Tecnologías / competencias respaldadas |
|---|---|
| Frontend Development | Vue, React, TypeScript; HTML/CSS/JS en web existente |
| Backend Development | Django, Flask, FastAPI, Python, PHP, Laravel |
| Databases | PostgreSQL, MySQL, MariaDB; PostGIS/pgRouting en análisis espacial |
| Software Architecture | Diseño de estructuras/componentes confirmado; MVC/UML declarados en `cv.md`, sin convertirlos en certificaciones |
| APIs & Integrations | ORCID, Open-Meteo, WhatsApp, Gemini; integración de servicios como competencia |
| Deployment & Maintenance | Despliegue/correcciones/evolución confirmados; Git y CI/CD declarados en `cv.md`, sin añadir proveedores |
| Technical Leadership | Estándares, revisión/integración de código y coordinación confirmados por usuario, sin título Tech Lead |

Next.js, React Native, SQLite, SQL Server, Docker, Pandas/Jupyter, Figma, Scrum/DevSecOps/Jira están declarados en fuentes existentes, pero carecen de casos detallados; no confundir falta de caso con falta de dominio. Mantener información importante como complementaria cuando aporte, sin protagonismo igual al stack demostrado. DataBricks solo aparece en lista: no reforzarlo sin confirmación. No sumar tecnologías de planes futuros.

Reescribir experiencia con verbos precisos y resultados funcionales; no sustituir indiscriminadamente «colaboré» por «lideré». Proyectos: problema → contribución conocida → decisiones documentadas → stack → estado → resultado si existe. Omitir campos desconocidos en público y registrarlos para completar. Las categorías de procedencia requieren confirmación; no deducirlas del nombre del repositorio. Visibilizar en inicio las contribuciones profesionales ya documentadas, enlazando a `/freelance`.

Se conservan hallazgos visuales previos: hero `min-h-screen`, nombre máximo 56 px, texto 13–15 px y etiquetas pequeñas; hover de contacto cambia fondo sin texto; protección parcial de movimiento reducido. Imágenes locales son portadas gráficas, no capturas; `Chatbot.png` anuncia stack distinto. Priorizar contenido y legibilidad; ninguna imagen ni decoración es requisito para demostrar responsabilidad.

### Risks

- Confirmar vinculación de arquitectura/liderazgo a cada empleo/proyecto, origen de proyectos, situación real de producción y métricas. No bloquear el perfil general ya confirmado.
- Más de cinco proyectos no equivale al número de tarjetas visibles ni a años sumables entre trabajos concurrentes.
- Evitar absolutos sin evidencia: «no tiene cómo saber», «optimizada para conversiones», «validated models» en EN; describir propósito/implementación, no eficacia acreditada.
- Vigilar divergencias entre ES/EN, JSON-LD estático, CV descargable y OG. Preservar formación en curso y cargos originales.
- Cambios de tipos/estilos afectan ambas rutas; validar anchos, temas, teclado, zoom y movimiento reducido, además de `npm run build`. No se ejecutaron pruebas: no hubo cambios de código.

### Ready for Proposal

Sí. El encargo define la dirección suficiente para revisar la propuesta. Los campos individuales desconocidos se mantienen opcionales y documentados; no inventarlos. Revalidar luego specs → clarify → design → blast-radius → tasks antes de aplicar. La inspección visual sigue pendiente para decisiones finales de proporción y verificación, no como requisito de esta exploración.
