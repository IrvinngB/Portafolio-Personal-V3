# Proposal: posicionamiento profesional Full Stack

## Intent

Comunicar autonomía y responsabilidad acordes con un perfil Mid-Level: aproximadamente dos años, más de cinco proyectos y experiencia de ciclo completo confirmados por el usuario. Evolucionar el portafolio existente conservando identidad, funciones y contenido. Sustituye el alcance anterior de pulido visual.

## Scope

### In Scope

- Hero estable «Full Stack Software Engineer» y presentación contextual de arquitectura, producción y coordinación técnica, sin cargos inventados.
- Sobre mí y experiencia ES/EN con contribuciones verificables; conservar puestos, fechas, pasantía y formación en curso.
- Proyectos con problema, contribución conocida, decisiones documentadas, stack, estado y resultado disponible. RiskTrail conserva protagonismo; distinguir procedencia cuando esté confirmada.
- Visibilizar contribuciones profesionales documentadas en `/freelance`; separar herramientas de competencias mediante los siete grupos solicitados.
- Jerarquía, lectura, contraste y adaptación acotados; coherencia de metadatos, datos estructurados, header/footer y ambas rutas.
- Registrar información pendiente y limitaciones de validación.

### Out of Scope

Reconstrucción, nueva marca, cargos Senior/Tech Lead, métricas o atribuciones inventadas, backend de contacto, paquetes nuevos, despliegue y regeneración de PDF/imagen social.

## Capabilities

### New Capabilities

- `portfolio-professional-positioning`: perfil auténtico, habilidades agrupadas y coherencia bilingüe/SEO.
- `portfolio-project-evidence`: experiencia y proyectos trazables con datos opcionales y procedencia confirmada.
- `portfolio-visual-presentation`: lectura, jerarquía e interacción conservando identidad.

La antigua capacidad propuesta `portfolio-project-media` queda fuera de esta entrega: añadir imágenes no es necesario para demostrar responsabilidad.

### Modified Capabilities

None. Los informes históricos existentes permanecen intactos.

## Approach

Reutilizar `cvData`, traducciones y componentes Vue. Mantener campos desconocidos opcionales; usar liderazgo confirmado en el perfil general, sin adjudicarlo a un empleo concreto. Preferir resultados funcionales a promesas comerciales. Implementar por unidades revisables.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/data/cvData.ts`, `src/data/translations.ts`, `src/types/index.ts` | Modified | Contenido y contratos |
| `src/components/HeroSection.vue`, `AboutMeSection.vue`, `ExperienceSection.vue`, `ProjectsSection.vue`, `SkillsSection.vue` | Modified | Presentación contextual |
| `src/pages/HomePage.vue`, `src/pages/FreelancePage.vue`, `index.html`, `public/manifest.json` | Modified | Coherencia y SEO |
| `src/style.css` | Modified | Legibilidad y estados |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Sobreafirmar responsabilidades | Media | Evidencia por contribución; pendientes explícitos |
| Divergencias ES/EN o consumidores | Media | Revisar ambas rutas y metadatos |

## Rollback Plan

Revertir cada unidad con sus contratos y consumidores conjuntamente, preservando cambios ajenos; verificar build y navegación.

## Dependencies

Ninguna nueva. Inspección visual deseable; su indisponibilidad se documenta sin bloquear contenido.

## Success Criteria

- [ ] Perfil, siete grupos y evidencias coherentes ES/EN, sin atribuciones nuevas no confirmadas.
- [ ] Proyectos, enlaces, contacto, CV, idiomas y temas conservados.
- [ ] Lectura responsive, teclado y contraste comprobados según herramientas disponibles.
- [ ] `npm run build` pasa; pendientes manuales identificados.
