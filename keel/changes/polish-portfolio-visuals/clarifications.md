# Clarifications: posicionamiento profesional Full Stack

Revisión del alcance estratégico, 2026-11-07. Sustituye las aclaraciones previas limitadas al pulido visual. El usuario autorizó avanzar automáticamente; las decisiones siguientes distinguen hechos verificados y supuestos reversibles, sin inventar aprobaciones. Solo se consideran las tres especificaciones activas; `portfolio-project-media` está retirada.

## BLOCKER — must answer before design

Ninguno. `open_questions: 0`. Los datos específicos pendientes se omiten públicamente y se identifican para completar; no bloquean el perfil general confirmado. La indisponibilidad del navegador no bloquea diseño ni contenido: se documentará el alcance real de validación.

## ASSUMPTION — proceeding with default unless corrected

### Q1: ¿Cómo se muestran responsabilidades de liderazgo y procedencias aún no asociadas a proyectos concretos?
- Targets: «Relato de responsabilidad» (`specs/portfolio-professional-positioning/spec.md`), «Casos de proyecto completos cuando existe evidencia» y «Procedencia y estado honestos» (`specs/portfolio-project-evidence/spec.md`).
- Assumed: arquitectura, estándares, revisión/integración de código y coordinación aparecen en el perfil general, conforme a confirmación del usuario; no se adjudican a una empresa. Procedencia, decisiones o responsabilidad individual desconocidas se mantienen opcionales, sin etiquetas vacías ni mensajes de incertidumbre en las tarjetas. Registrar pendientes en la entrega y el artefacto de progreso.
- Evidence: el usuario confirmó esas responsabilidades globalmente. `src/types/index.ts:33–50` y `src/data/cvData.ts:34–78,173–216` no documentan procedencias individuales. `Project.category` es dominio técnico, no origen. Los cuatro casos en `freelanceClients` sí se describen explícitamente como contribuciones a sistemas de terceros.

### Q2: ¿Cómo interpretar las cifras de experiencia y el término Mid-Level?
- Targets: «Posicionamiento inmediato y auténtico» (`specs/portfolio-professional-positioning/spec.md`).
- Assumed: usar «aproximadamente dos años» y «más de cinco proyectos» como declaración general del usuario, sin recálculo por fechas ni vincular el total al número de tarjetas. Mid-Level identifica el perfil buscado; no sustituye cargos históricos ni implica una licenciatura terminada. No es necesario repetir todas las palabras clave en todas las secciones.
- Evidence: confirmación explícita del usuario; `src/data/cvData.ts:16–30,155–169` muestra trabajos concurrentes y `:107–110,245–248` mantiene formación en curso. Hay cuatro tarjetas existentes, no un inventario completo del trabajo.

### Q3: ¿Se eliminan tecnologías declaradas que no tienen un caso detallado visible?
- Targets: «Siete grupos de habilidades» (`specs/portfolio-professional-positioning/spec.md`).
- Assumed: priorizar el stack demostrado en siete grupos; conservar herramientas previamente declaradas que aporten como información complementaria, sin inventar dominio ni nuevas tecnologías. Separar competencias mediante etiquetas o descripción y mantener idiomas aparte. Las listas antiguas pueden conservarse como compatibilidad interna; no deben reaparecer como una segunda pared de tecnologías.
- Evidence: `src/types/index.ts:77–86` define ocho listas; `src/components/SkillsSection.vue:101–135` forma categorías y marquee a partir de ellas. `src/components/AboutMeSection.vue:74` y `src/pages/FreelancePage.vue:191` dependen de `technicalSkills.languages`, que debe conservar su contrato.

### Q4: ¿Qué cambios visuales son necesarios frente al alcance de contenido?
- Targets: «Identidad y jerarquía centradas en contenido», «Lectura y contraste» y «Teclado y movimiento reducido» (`specs/portfolio-visual-presentation/spec.md`).
- Assumed: 15–16 px corresponde al cuerpo modificado, no títulos ni metadatos. Permitir altura natural y scroll; no exigir una única pantalla ni nuevas imágenes. El rol será estático, con lo que desaparecen su temporizador y sus transiciones. Corregir estados afectados y respetar movimiento reducido sin ampliar a un rediseño de todas las animaciones existentes.
- Evidence: `src/components/HeroSection.vue:3,37–51,212–218,242–246` impone altura mínima y rotación de rol; `src/style.css:66–79` separa escalas. La propuesta revisada no exige capturas ni inspección visual como dependencia bloqueante.

## Resolved

### R1: ¿Qué consumidores deben adoptar el título estable y cómo conservar acciones?
- Targets: «Posicionamiento inmediato y auténtico», «Coherencia bilingüe y descubrimiento» (`specs/portfolio-professional-positioning/spec.md`) y «Adaptación y continuidad» (`specs/portfolio-visual-presentation/spec.md`).
- Resolved with evidence: `cvData.title` alimenta header/footer (`src/components/AppHeader.vue:19`, `src/components/AppFooter.vue:12`), pero el hero contiene su propia rotación y descripción (`HeroSection.vue:37–51,212–218`): actualizar ambos caminos. El título será «Full Stack Software Engineer» en ES/EN. Contacto conserva `#contact`; CV conserva el PDF del idioma (`HeroSection.vue:223–237`). Los PDFs e imagen OG no se regeneran; advertir su posible desalineación manual.

### R2: ¿Qué interacción y estados de proyecto existen realmente?
- Targets: «Procedencia y estado honestos» y «Continuidad de detalles y enlaces» (`specs/portfolio-project-evidence/spec.md`).
- Resolved with evidence: cada tarjeta expande sus propios detalles, sin lista global oculta (`src/components/ProjectsSection.vue:120–203`). `StatusBadge` trata cualquier estado distinto de `active` como completado (`:256–268`), aunque el tipo permite `archived` y ausencia (`src/types/index.ts:40`). Corregir ese camino: etiqueta archivado localizada, ausencia sin insignia; conservar enlaces y `aria-expanded`.

### R3: ¿Dónde persiste texto de posicionamiento adicional al contenido visible?
- Targets: «Relato de responsabilidad» y «Coherencia bilingüe y descubrimiento» (`specs/portfolio-professional-positioning/spec.md`).
- Resolved with evidence: `professionalProfile` contiene «Experto/Expert» (`src/data/cvData.ts:13,152`) aunque no tiene consumidor visible. `src/pages/HomePage.vue:26–49`, `src/pages/FreelancePage.vue:312`, `index.html:11,70–71` y `public/manifest.json:2–4` conservan denominaciones anteriores. Actualizar posicionamiento y descripciones conservando el contexto comercial de freelance y la generación inicial ES; no prometer prerender separado EN inexistente.

## Gate result

- Status: success.
- BLOCKERs pendientes / `open_questions`: 0.
- Supuestos reversibles: 4; información profesional específica pendiente no bloqueante.
- Next recommended: `sdd-design`.
- Validación: build, coherencia ES/EN y de metadatos, contratos de idiomas, estados de proyecto y conservación de enlaces; inspección de tamaños, teclado, temas y movimiento según herramientas disponibles, declarando lo no comprobado.
