# Apply progress: posicionamiento profesional Full Stack

## U1 — Perfil y trayectoria

- Completadas: 1.1–1.3. Estrategia resuelta: `auto-chain` / `feature-branch-chain`; sin ramas, commits ni PRs creados.
- Cambios: título ES/EN estable, resumen del hero desde `professionalProfile`, narrativa contextual de About y contribuciones documentadas por empleo. Retirados temporizador, transición y altura fija del rol.
- Acceso desde experiencia a `/freelance#clients`; ancla añadida al bloque existente de casos de terceros. Header/footer consumen el mismo título sin duplicarlo.
- Archivos: `src/data/cvData.ts`, `src/data/translations.ts`, `src/components/HeroSection.vue`, `AboutMeSection.vue`, `ExperienceSection.vue`, `src/pages/FreelancePage.vue`.
- Verificación focalizada: `./node_modules/.bin/vue-tsc -b` → exit 0. `git diff --check` → exit 0.
- Regresión de datos con Node + `typescript.transpileModule`, comparando contra `git show HEAD:src/data/cvData.ts` → ES y EN aprobados: título, eliminación de «Experto/Expert», puestos/empleadores/fechas intactos, educación e idiomas intactos, contactos, inventario de proyectos y existencia de ambos CV PDF preservados.
- Runtime: se intentó renderizado SSR focalizado con Vite. Primer intento encontró restricción del puerto WebSocket y un problema de montaje de directiva del harness; reintento con escalación aprobada falló al cargar Vue como módulo (`module is not defined`). No prueba un fallo de la aplicación; SSR integrado pendiente del build U7. No se declara validación visual ni de navegación interactiva.
- Desviaciones: ninguna de alcance. No se atribuye arquitectura/liderazgo a empleos específicos; se comunica en el perfil general, conforme al usuario. Las descripciones conservan resultados funcionales sin métricas nuevas.
- Límite de revisión: 104 líneas de aplicación añadidas/eliminadas; más 6 líneas por cambios de checklist y 19 líneas de esta evidencia = 129 líneas de unidad. No se comprimió código para ajustar presupuesto.
- Rollback independiente: revertir conjuntamente el parche de perfil/descripciones de `cvData`, las tres etiquetas nuevas ES/EN, el rol estático del hero, el encabezado About, el enlace de experiencia y el ancla de freelance. Conservar proyectos, habilidades, metadatos y estilos de unidades posteriores.
- Pendientes manuales: asociar responsabilidades de liderazgo a casos específicos y comprobar contenido interno de los PDFs/OG (solo se confirmó existencia de PDFs). Navegador indisponible; no bloquea contenido.

## U2 — Evidencias de proyectos

- Completadas: 2.1–2.2; misma estrategia `auto-chain` / `feature-branch-chain`, sin commits.
- Contrato `Project`: contribución, decisiones y procedencia opcionales. Las contribuciones de RiskTrail, VentiBot y web PHP se respaldan en About y `cv.md`; IoT y procedencias individuales sin datos confirmados no reciben atribuciones inventadas.
- Vista destacada y detalles por tarjeta muestran solo evidencia disponible. Se conserva expansión por tarjeta, `inert`, enlaces, tecnologías y estado activo de RiskTrail. Traducciones centralizadas para contribución, decisiones, origen y tres estados.
- Corregidas afirmaciones absolutas de riesgo/desbordes, conversión comercial y modelos «validated»; VentiBot describe capacidad sin prometer servicio 24/7 verificado.
- Verificación focalizada: `./node_modules/.bin/vue-tsc -b` y `git diff --check` → exit 0.
- Datos ES/EN comparados con instantánea previa U2: inventario, títulos, enlaces, stack, estados y destacado intactos; tres contribuciones documentadas y ninguna procedencia inventada → aprobado.
- Runtime focalizado: Node + AST TypeScript extrae el `StatusBadge` real y lo renderiza con Vue SSR usando las traducciones de producción. `active`, `completed`, `archived`, ausencia y valor desconocido en ES/EN → aprobado; desconocidos no generan insignia. Navegación interactiva pendiente del entorno visual; no se repitió el harness Vite fallido de U1.
- Límite de revisión: 126 líneas añadidas/eliminadas frente a instantánea U2, incluidos checklist y evidencia; sin compresión artificial.
- Rollback independiente: retirar conjuntamente campos nuevos de `Project`, sus datos, etiquetas y bloques opcionales en Projects; revertir correcciones de textos/estado solo si se desea restaurar ese comportamiento. Conservar perfil U1 y unidades siguientes.
- Pendientes manuales: confirmar procedencia de cada proyecto, responsabilidad del IoT y resultados de uso real; no se presentan como comerciales ni se adjudica liderazgo por proyecto.

## U3 — Datos de habilidades

- Completada: 3.1. Añadidos `SkillGroupId`, `SkillGroup` y `CVData.skillGroups` compatible con consumidores existentes.
- Siete grupos ES/EN: frontend, backend, bases de datos, arquitectura, integraciones, despliegue/mantenimiento y liderazgo. Cada uno distingue tecnologías/herramientas de competencias; arquitectura y liderazgo no inventan herramientas para rellenar sus listas.
- El stack prioritario procede de proyectos, experiencia y CV. Git/Docker se conservan como herramientas declaradas; CI/CD se expresa como práctica. Listas antiguas e idiomas permanecen intactos, incluyendo herramientas complementarias que U4 puede presentar de forma discreta.
- Verificación: `./node_modules/.bin/vue-tsc -b`, `git diff --check` → exit 0. Comprobación Node de datos reales → ES/EN aprobados: exactamente siete IDs únicos y equivalentes, tecnologías presentes en fuentes anteriores, competencias no vacías, separación de arquitectura/liderazgo y contratos antiguos idénticos.
- Runtime: N/A en esta unidad de datos sin consumidor nuevo; U4 incorpora la vista y U7 comprueba generación/renderizado integrado.
- Límite de revisión: 105 líneas añadidas/eliminadas frente a instantánea U3, incluidos checklist y evidencia; sin compresión artificial.
- Rollback independiente: retirar `skillGroups` ES/EN y sus contratos opcionales; las listas anteriores siguen funcionando. Si U4 ya depende de estos campos, revertir su vista conjuntamente. No afecta perfil ni proyectos U1/U2.

## U4 — Habilidades visibles

- Completada: 4.1. Siete filas con encabezados localizados y herramientas/competencias diferenciadas; idiomas aparte. Se conservan consumidores de idiomas en About/Freelance, sin cambios a sus contratos.
- Eliminados marquee repetido, animación, iconos/imports y estilos obsoletos. Un único disclosure nativo y accesible conserva herramientas/prácticas declaradas complementarias, sin repetir el stack principal. DataBricks queda solo en datos previos, pendiente de confirmar dominio.
- Verificación: `./node_modules/.bin/vue-tsc -b` y `git diff --check` → exit 0. Comprobación Node de datos y cálculo real de complementarias extraído por AST → ES/EN aprobados: siete títulos localizados, listas sin duplicados, sin stack principal ni idiomas mezclados; Next.js/React Native/SQLite/SQL Server/Pandas/Figma conservados.
- Runtime: cálculo reactivo de complementarias ejecutado con Vue; renderizado integrado/teclado visual pendiente U7. No se declara inspección visual.
- Límite de revisión: 262 líneas añadidas/eliminadas frente a instantánea U4, incluidos checklist y evidencia; no fue necesario dividir ni comprimir código.
- Rollback independiente: restaurar vista anterior de Skills y retirar sus etiquetas específicas; `skillGroups` U3 puede permanecer sin consumidor. No modifica perfil, proyectos, navegación ni idiomas.

## U5 — SEO y posicionamiento coherentes

- Completada: 5.1. Metadatos de inicio/freelance actualizados; título profesional centralizado y descripciones naturales, conservando intención de servicios en freelance y rutas/canonical del composable existente.
- Los esquemas reactivos de ambas páginas describen a la persona con rol y perfil del idioma activo. Revisado `App.vue`: no añade otro JSON-LD; solo establece el idioma HTML. Respaldo estático Person, título, alt social y manifest coherentes. `alumniOf` se sustituye por `affiliation` para no insinuar graduación.
- Acordado con el orquestador: la descripción de contacto integra Mid-Level Full Stack Developer y Backend Developer una sola vez como oportunidades buscadas, sin modificar cargos históricos ni saturar metadatos.
- Verificación: `./node_modules/.bin/vue-tsc -b` y `git diff --check` → exit 0. Evaluación de los getters reales `usePageSeo` extraídos por AST en ES/EN → título/descripción, identidad de ruta y rol/perfil Person correctos. Catálogos/FAQ no modificados se sustituyen por listas vacías en este harness focalizado.
- JSON-LD de `index.html` y manifest parseados; afiliación sin graduación afirmada, arquitectura/liderazgo incluidos y ajustes/iconos/ruta de manifest preservados → aprobado.
- Runtime: getters de metadatos ejecutados sobre datos reales ES/EN; integración Unhead/SSG pendiente U7. No se alteró ni se afirma haber revisado la imagen OG o contenido interno de los CV.
- Límite de revisión: 76 líneas añadidas/eliminadas frente a instantánea U5, incluidos checklist y evidencia; sin compresión artificial.
- Rollback independiente: revertir los parches SEO de ambas páginas, respaldo index/manifest y descripción de contacto; conservar contenido profesional, proyectos y habilidades de U1–U4.

## U6 — Lectura y accesibilidad

- Completada: 6.1. Cuerpo principal compartido de 15/16 px mediante rem, altura natural del hero y hover de contacto con fondo/texto compatibles; se conserva el foco visible existente.
- Tokens de texto opacos y verdes ajustados dentro de la identidad bosque/lima para contrastar en ambos temas. Cálculo desde CSS real: 48 parejas de texto/enlaces/foco sobre superficies básicas y compuestos de spotlight/gradiente → mínimo oscuro 4.80:1, claro 4.61:1. CTA reposo/hover → oscuro 9.47/10.05:1, claro 6.46/5.91:1. El muestreo de píxeles renderizados sigue pendiente.
- Movimiento reducido elimina retrasos de animación/transición, revela contenido inmediatamente y fuerza scroll CSS automático incluso frente al estilo inline de App. El handler de contacto consulta preferencia en cada interacción. Un listener del hero detiene GSAP si reduce se activa durante la visita; se limpia al desmontar y también se detiene una inicialización asincrónica tardía.
- Verificación: `./node_modules/.bin/vue-tsc -b` y `git diff --check` → exit 0. Handlers reales extraídos por AST y ejecutados: contacto normal/sin movimiento y detención GSAP solo al reducir → aprobado.
- Runtime: ejecución focalizada de handlers y cálculo WCAG sobre tokens/compuestos; no se declara inspección visual ni de teclado. No se utilizaron herramientas de navegador alternativas ante la indisponibilidad CUA.
- Límite de revisión: 75 líneas añadidas/eliminadas frente a instantánea U6, incluidos checklist y evidencia; sin compresión artificial.
- Rollback independiente: revertir juntos tokens/tipografía/reduced-motion de `style.css` y los ajustes de clase/scroll/listener del hero; no afecta contenido, contratos ni SEO U1–U5. La preferencia desactivada tras detener GSAP conserva el avatar estático hasta remontar, sin forzar movimiento.

## U7 — Verificación integrada y pendientes

- Completadas: 7.1–7.3 como ejecución y documentación de verificación disponible; esto NO declara aprobados escenarios visuales imposibles de ejecutar.
- `npm run build` → exit 0: vue-tsc, bundle de cliente, bundle SSR y generación de ambas rutas. Advertencia preexistente: directiva `use client` de `useLanguage.ts` ignorada y sourcemap asociado; sin fallo de build.
- Corrección acotada detectada al verificar: `.bio-lead` mantenía 19–22 px; su cuerpo actualizado se ajusta a 1rem/1.75 para cumplir la escala 15–16. Build repetido por este cambio real → exit 0; CSS emitido confirma 1rem.
- HTML real parseado con Python `HTMLParser`/JSON: un título, descripción y canonical por ruta; OG/Twitter coherentes; JSON-LD válido y rol profesional correcto en ambos esquemas, sin `alumniOf` ni graduación afirmada.
- Inicio generado: siete encabezados de capacidades, idiomas separados, cuatro proyectos preservados, cifras generales confirmadas, fechas/puestos/pasantía/formación en curso y enlace `/freelance#clients` correctos. El destino `clients` existe; ambos PDF se copian a `dist/files`.
- ES inicial se verificó mediante SSR/SSG real; EN se verificó mediante datos y getters de producción en U1–U5, sin afirmar prerender EN ni interacción de cambio de idioma. Estados archivado/ausente/desconocido ejecutados con el componente real en U2; handlers de movimiento ejecutados en U6.
- Contraste: evidencia numérica U6 sobre 48 parejas modeladas y CTA; no se sustituye muestreo visual por cálculo. HTML final: inicio 105103 bytes, freelance 49227 bytes. Sin baseline/Lighthouse, no se afirma mejora de rendimiento.
- **NOT VERIFIED**: matriz visual de 32 variantes (2 rutas × 2 idiomas × 2 temas × 4 anchos 375/768/1024/1440), zoom 200%, teclado/foco renderizado, expansión interactiva, hidratación en navegador y estados reales de hover/movimiento. CUA informa `The browser access host is unavailable`; no se intentó control alternativo por shell. Envío del formulario y destinos externos tampoco se probaron.
- Revisión manual de contenido: confirmar origen de cada proyecto (personal/académico/investigación/profesional), responsabilidad individual del IoT, asociación de arquitectura/revisiones/coordinación a empleos concretos y resultados/uso real antes de añadir métricas. Perfil general y tecnologías actuales se respaldan en confirmación del usuario/fuentes previas.
- Revisar manualmente `cv.md`, contenido interno de ambos CV PDF e imagen OG para alinear el nuevo posicionamiento; permanecen sin regenerar. Confirmar dominio de DataBricks antes de volver a darle visibilidad. Formación sigue en curso y cifras generales no se recalculan sumando trabajos concurrentes.
- Estrategia mantenida: unidades revisables U1–U7, sin commits, ramas, PRs ni despliegue. U7 comprende 27 líneas añadidas/eliminadas con evidencia/checklist; diff acumulado de aplicación: 677 líneas, distribuido por unidades.
- Rollback U7: revertir únicamente tamaño/interlineado de `.bio-lead` y marcas/evidencia U7; no necesita revertir contenido ni unidades previas. Revalidar build tras cualquier cambio posterior.

## Remaining

Sin tareas de implementación pendientes. Verificación independiente SDD y revisión visual/manual pendientes según límites anteriores.
