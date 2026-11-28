# portfolio-project-evidence Specification

## Purpose

Presentar experiencia y proyectos como evidencia de capacidades y responsabilidades reales, con límites claros entre hechos confirmados e información pendiente.

## Requirements

### Requirement: Experiencia basada en contribuciones

La experiencia MUST conservar cargos, empleadores, fechas y condición de pasantía. Sus descripciones MUST expresar contribuciones documentadas con verbos precisos y resultados funcionales; MUST NOT convertir colaboración en liderazgo ni añadir métricas, tecnologías o responsabilidades no confirmadas. La portada MUST dar acceso explícito a las contribuciones profesionales ya documentadas en la página freelance, indicando su carácter de trabajo sobre sistemas de terceros.

#### Scenario: Trayectoria verificable
- GIVEN las experiencias existentes
- WHEN se consulta cada descripción actualizada
- THEN se distinguen implementación, integración, mantenimiento u otras contribuciones respaldadas, sin inventar promoción, autoría total ni impacto cuantificado.

#### Scenario: Evidencia profesional accesible
- GIVEN un reclutador en la página principal
- WHEN busca trabajo realizado para clientes
- THEN encuentra un enlace identificable a los casos profesionales y sus contribuciones, diferenciadas de los proyectos propios.

### Requirement: Casos de proyecto completos cuando existe evidencia

Los proyectos existentes MUST conservarse. Su presentación MUST mostrar problema, solución, tecnologías y estado documentados; SHOULD incorporar contribución específica, decisiones técnicas, complejidad y resultado cuando exista información verificable. Un resultado cualitativo MUST describir una función o entrega comprobable, sin implicar adopción comercial o mejoras medidas no acreditadas.

#### Scenario: Proyecto con información suficiente
- GIVEN un proyecto con contribuciones y decisiones documentadas
- WHEN se consulta su caso o sus detalles
- THEN se comprende qué resuelve, qué aportó el autor, su stack, complejidad y estado, sin repetición innecesaria.

#### Scenario: Información incompleta
- GIVEN un proyecto sin contribución individual, procedencia o resultado confirmado
- WHEN se presenta al público
- THEN se omiten los campos desconocidos sin etiquetas vacías ni atribuciones inventadas; los datos pendientes quedan identificados para revisión manual.

### Requirement: Procedencia y estado honestos

Los proyectos MUST distinguir origen profesional, personal, académico o de investigación únicamente cuando esté confirmado. Un dominio técnico no cuenta como origen. MUST NOT presentar prototipos como productos comerciales ni proyectos académicos como empleo remunerado. Un estado archivado o desconocido MUST NOT mostrarse como completado.

#### Scenario: Estado no completado
- GIVEN un proyecto archivado o sin estado confirmado
- WHEN se presenta su estado
- THEN se indica archivado o se omite el estado desconocido, sin mostrarlo como terminado.

### Requirement: Protagonismo de RiskTrail

RiskTrail MUST mantenerse destacado por su integración documentada de rutas GPX, clima, análisis espacial y modelos biomecánicos. MUST conservar su estado en desarrollo y MUST NOT afirmar validación científica, precisión acreditada, usuarios reales o explotación comercial no confirmados.

#### Scenario: Caso destacado
- GIVEN RiskTrail como proyecto destacado
- WHEN se lee su presentación
- THEN se reconocen problema, integraciones y complejidad técnica, junto con su condición en desarrollo y sin promesas de eficacia no verificadas.

### Requirement: Continuidad de detalles y enlaces

Los controles existentes MUST conservar la expansión de detalles de cada tarjeta, el estado accesible y los destinos de sus enlaces.

#### Scenario: Detalles por tarjeta
- GIVEN un proyecto secundario contraído
- WHEN se activa su control mediante teclado
- THEN aparecen los detalles de esa tarjeta, el control comunica su estado y los enlaces mantienen sus destinos.
