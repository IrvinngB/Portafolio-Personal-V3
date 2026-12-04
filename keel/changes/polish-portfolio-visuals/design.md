# Design: posicionamiento profesional Full Stack

## Technical Approach

Actualizar contenido y presentación Vue según las tres capacidades activas. Conservar marca, rutas, avatar, temas, navegación, enlaces y CV. Sustituye el diseño visual anterior: no se crea `ProjectMedia`, no se exigen imágenes ni se bloquea implementación por navegador indisponible. Resolver R1–R3 de clarificación; los supuestos Q1–Q4 permanecen explícitos.

## Architecture Decisions

### Decision: Perfil bilingüe centralizado
**Choice**: `cvData.title` será «Full Stack Software Engineer» en ES/EN; `professionalProfile` aportará el resumen utilizado por el hero. Eliminar rotación, temporizador y altura fija del rol. Sobre mí conserva su array de párrafos: alcance (~2 años, >5 proyectos), modo de trabajo/responsabilidades y formación/contexto personal. Experiencias mantienen cargos y fechas; solo reescribir descripciones documentadas.
**Alternatives considered**: textos independientes en cada componente o nuevo CMS.
**Rationale**: evita divergencia entre hero/header/footer y conserva contratos actuales. Liderazgo general no se atribuye a empresas concretas; el rol funcional no implica licenciatura concluida.

### Decision: Evidencias sin inventar procedencia
**Choice**: añadir a `Project` campos opcionales `responsibility?: string`, `decisions?: string[]` y `origin?: 'personal' | 'academic' | 'research' | 'professional'`. Renderizar solo datos confirmados, en destacado y detalles por tarjeta; reutilizar `problem`, `highlights`, `technologies`, `outcome`, `status`. RiskTrail permanece activo y destacado, sin eficacia acreditada. Un enlace desde experiencia a `/freelance#clients` hace visibles contribuciones existentes sobre sistemas de terceros; añadir ese ancla al bloque real de clientes. `StatusBadge` mapea tres estados; ausencia devuelve nada. No convertir `category` en procedencia.
**Alternatives considered**: duplicar clientes como productos propios o exigir completar todos los campos.
**Rationale**: muestra responsabilidad disponible sin falsificar autoría; contratos opcionales permiten completar evidencia posteriormente.

### Decision: Siete ámbitos con competencias diferenciadas
**Choice**: mantener `technicalSkills` y `languages` por compatibilidad. Añadir un array tipado `skillGroups` con identificador, `technologies: string[]` y `competencies: string[]`; títulos/etiquetas en traducciones. `SkillsSection` recorre siete grupos y muestra herramientas y competencias separadas; idiomas quedan aparte. Stack demostrado tiene prioridad; herramientas declaradas adicionales pueden mantenerse como complemento discreto. El marquee se elimina o limita a tecnologías prioritarias, sin nuevas animaciones.
**Alternatives considered**: cambiar todas las listas actuales y sus consumidores simultáneamente.
**Rationale**: evita romper About/Freelance y diferencia coordinación de herramientas concretas.

### Decision: Jerarquía y metadatos consistentes
**Choice**: hero con altura natural y rol legible que pueda envolver líneas; cuerpo compartido 15/16 px, tokens de texto contrastados sobre superficies y hover del contacto con fondo/texto compatibles. Bajo movimiento reducido eliminar retrasos afectados, mostrar revelados y usar scroll inmediato, consultando preferencia solo durante interacción cliente. Conservar protección GSAP. Actualizar títulos/descripciones de Home/Freelance y título/Person/OG alternativo en `index.html`, más manifest; `usePageSeo` conserva canonical y OG/Twitter reactivos.
**Alternatives considered**: rediseño completo o repetir palabras clave.
**Rationale**: mejora lectura y descubrimiento con el sistema existente y sin diferencias de hidratación.

## Data Flow

`idioma → cvData/traducciones → perfil, experiencia, proyectos, skillGroups → componentes`

`idioma/ruta → usePageSeo → title/description/OG/Twitter/schema; index/manifest → respaldo inicial`

## File Changes

| File | Action | Description |
|------|--------|-------------|
| `src/types/index.ts`, `src/data/cvData.ts`, `src/data/translations.ts` | Modify | Contratos opcionales y contenido ES/EN |
| `src/components/HeroSection.vue`, `AboutMeSection.vue`, `ExperienceSection.vue` | Modify | Perfil, lectura y acceso a casos profesionales |
| `src/components/ProjectsSection.vue`, `SkillsSection.vue` | Modify | Evidencias, estados y siete ámbitos |
| `src/pages/HomePage.vue`, `FreelancePage.vue` | Modify | SEO y ancla de clientes |
| `index.html`, `public/manifest.json`, `src/style.css` | Modify | Respaldo y accesibilidad |

## Interfaces / Contracts

`SkillGroup`: identificador estable de siete ámbitos, tecnologías y competencias. `CVData.skillGroups` opcional durante migración; datos ES/EN completan los siete. `technicalSkills.languages`, `WorkExperience` y enlaces existentes permanecen compatibles.

## Testing Strategy

| Layer | What to test | Approach |
|------|-------------|----------|
| Tipos/SSG | Ambas rutas, contrato y compilación | `npm run build` |
| Datos/contenido | Paridad ES/EN, siete IDs únicos, estados, cargos/destinos conservados | Comprobación focalizada de datos y HTML generado |
| Interacción/visual | Detalles, idioma, CV, contacto, foco, 375/768/1024/1440, zoom/temas/movimiento | Navegador si disponible; declarar pendientes sin simular resultados |
| Contraste/SEO | Parejas de color; metadatos iniciales | Cálculo de contraste y lectura de HTML/JSON-LD |

## Migration / Rollout

Sin migración persistente, dependencias ni despliegue. Planificar unidades coherentes revisables ≤400 líneas, incluyendo documentación correspondiente; estrategia de cadena se resuelve en tareas.

## Rollback & Reversibility

Sin feature flag ni pérdida de datos tras días. Revertir cada unidad y sus contratos/consumidores juntos mediante `git revert <commit>` si existen commits; en trabajo sin commit restaurar solo sus parches. Conservar cambios ajenos y comprobar build/rutas.

## Observability

Sin endpoints/jobs, errores remotos nuevos ni telemetría. Éxito verificable mediante HTML generado, paridad de contenido y controles conservados. Registrar pendientes manuales, build y límites de navegador en progreso/verificación; no afirmar mejoras de conversión sin medición.

## Open Questions

- Ningún bloqueo. Q1–Q4 no bloqueantes: responsabilidades/procedencias desconocidas omitidas; cifras generales sin recálculo; herramientas complementarias conservadas; cuerpo 15–16 px y scroll natural.
- Pendientes manuales: asociar liderazgo a casos, procedencias/resultados; comprobar CV/OG y validación visual si el navegador sigue indisponible.
