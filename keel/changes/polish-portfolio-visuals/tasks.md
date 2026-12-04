# Tasks: posicionamiento profesional Full Stack

## Review Workload Forecast

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: High

Estimated changed lines: 1050–1800 · Delivery strategy: auto-chain

Riesgo total alto; decisión resuelta por estrategia automática registrada, sin excepción de tamaño. Previsión incluye código, borrados y documentación de evidencia por unidad. No comprimir código para cumplir presupuesto; medir cada unidad y dividir antes de exceder400. No crear commits, ramas ni PRs sin encargo; límites sirven para revisión futura.

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| U1 | Perfil y trayectoria | #1 → tracker | 180–300 líneas; título estable y casos profesionales |
| U2 | Evidencias de proyectos | #2 → U1 | 160–280; contratos opcionales y estados |
| U3 | Datos de habilidades | #3 → U2 | 140–240; contrato compatible |
| U4 | Habilidades visibles | #4 → U3 | 180–320; siete ámbitos sin duplicar listas |
| U5 | SEO coherente | #5 → U4 | 90–180; rutas y respaldo |
| U6 | Lectura/accesibilidad | #6 → U5 | 100–200; estilos y movimiento |
| U7 | Verificación/pendientes | #7 → U6 | 80–180; evidencia y cierre |

Cada unidad inicia tras anterior, termina compilable y registra verificación/runtime o N/A justificado, delta medido y rollback independiente en `apply-progress`.

## Phase 1: Perfil y evidencia

- [x] 1.1 U1/M2: Actualizar título, perfil, About y descripciones ES/EN en `src/data/cvData.ts`; preservar puestos, fechas, formación y hechos.
- [x] 1.2 U1/M2: Estabilizar rol/resumen de `HeroSection.vue`, retirar intervalo/transición del rol; centralizar textos nuevos en `translations.ts`; encabezado About profesional.
- [x] 1.3 U1/M2: Enlazar desde `ExperienceSection.vue` a contribuciones sobre terceros; añadir `clients` a sección existente de `FreelancePage.vue`; comprobar header/footer y CV.
- [x] 2.1 U2/M3: Ampliar `Project` opcionalmente en `src/types/index.ts`; corregir exageraciones ES/EN en `cvData.ts`, conservar RiskTrail activo/destacado sin resultados inventados.
- [x] 2.2 U2/M3: Mostrar evidencia disponible en `ProjectsSection.vue`; localizar procedencia/estados y omitir desconocidos; conservar detalles por tarjeta, enlaces y `inert`.

## Phase 2: Capacidades

- [x] 3.1 U3/M1: Añadir contratos/grupos ES/EN en `types/index.ts` y `cvData.ts`; siete IDs, tecnologías/competencias separadas, idiomas y herramientas relevantes conservados.
- [x] 4.1 U4/M1: Adaptar `SkillsSection.vue` y etiquetas `translations.ts` a siete grupos e idiomas aparte; limitar/eliminar marquee sin duplicación; comprobar About/Freelance.

## Phase 3: Integración

- [x] 5.1 U5/M4: Actualizar SEO de Home/Freelance, `index.html` y `public/manifest.json`; conservar canonical, servicios y coherencia inicial ES/reactiva EN.
- [x] 6.1 U6/M5: Ajustar cuerpo15/16 y contraste en `style.css`; corregir hover/foco del hero, retrasos/revelados y scroll reducido incluso ante estilo inline.

## Phase 4: Verificación y entrega

- [x] 7.1 U7/M6: Ejecutar `npm run build`; comprobar HTML generado, siete grupos/localización, estados archivado/ausente, cargos y destinos contra las especificaciones.
- [x] 7.2 U7/M5–M6: Calcular contraste; revisar ambas rutas/idiomas/temas, teclado, anchos y zoom mediante navegador disponible; documentar exactamente validaciones imposibles.
- [x] 7.3 U7/M6: Registrar procedencias, liderazgo por caso, resultados, CV/OG pendientes y límites visuales en progreso/entrega; actualizar evidencia y checklist sin declarar verificaciones no realizadas.
