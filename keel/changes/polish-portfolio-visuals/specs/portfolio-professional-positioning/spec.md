# portfolio-professional-positioning Specification

## Purpose

Comunicar un perfil Full Stack de nivel Mid-Level mediante información auténtica, comprensible y coherente en español e inglés.

## Requirements

### Requirement: Posicionamiento inmediato y auténtico

El hero MUST mostrar de forma estable «Full Stack Software Engineer» y explicar desarrollo de extremo a extremo, decisiones de arquitectura y responsabilidad sobre implementación y mantenimiento. El perfil MUST comunicar aproximadamente dos años de experiencia y participación en más de cinco proyectos, conforme a lo confirmado por el usuario. MUST NOT atribuir cargos formales Senior o Tech Lead, un título universitario finalizado ni años acumulados sumando trabajos concurrentes.

#### Scenario: Primera lectura
- GIVEN la portada en ES o EN
- WHEN se consulta el encabezado y la presentación
- THEN se identifica el rol sin esperar una animación y se comprende el alcance Full Stack y de ciclo completo.

#### Scenario: Formación e historial
- GIVEN la presentación profesional actualizada
- WHEN se revisan educación y experiencia
- THEN se conservan formación en curso, cargos, fechas y condición de pasantía; Mid-Level describe el posicionamiento, no un ascenso histórico inventado.

### Requirement: Relato de responsabilidad

Sobre mí MUST contextualizar frontend, backend, APIs, bases de datos, arquitectura, despliegue, mantenimiento y coordinación técnica. Las responsabilidades globales confirmadas de estándares, revisión e integración de código y coordinación MUST NOT adjudicarse a empleadores o proyectos específicos sin evidencia. El contenido MUST evitar «experto», «gurú» y afirmaciones de eficacia sin respaldo.

#### Scenario: Responsabilidad sin atribución falsa
- GIVEN liderazgo confirmado de manera general, sin asociación a un empleo
- WHEN se redactan perfil y experiencia
- THEN aparece en el perfil general y las descripciones de cada empleo se limitan a sus contribuciones documentadas.

### Requirement: Siete grupos de habilidades

Las habilidades MUST organizarse en Frontend Development, Backend Development, Databases, Software Architecture, APIs & Integrations, Deployment & Maintenance y Technical Leadership, con equivalentes localizados. Tecnologías y herramientas MUST distinguirse de competencias. Los idiomas MUST conservarse por separado. Solo se mostrarán herramientas declaradas o respaldadas por las fuentes existentes o confirmadas por el usuario.

#### Scenario: Lectura de capacidades
- GIVEN la sección de habilidades en cada idioma
- WHEN se recorren sus grupos
- THEN se encuentran los siete ámbitos, herramientas concretas y competencias diferenciadas, sin presentar coordinación como tecnología ni idiomas como stack.

### Requirement: Coherencia bilingüe y descubrimiento

El contenido ES/EN, las páginas de inicio y freelance, y sus metadatos y datos estructurados MUST reflejar el mismo posicionamiento sin saturación de palabras clave. El título, descripción y perfil profesional de respaldo MUST ser coherentes con la presentación visible. Los términos Mid-Level Full Stack Developer, Software Engineer, Backend Developer, Software Architecture y Technical Leadership MAY integrarse donde aporten contexto, sin crear cargos históricos.

#### Scenario: Idioma y navegación
- GIVEN cualquiera de los idiomas
- WHEN se alterna idioma y se navega entre inicio y freelance
- THEN perfil, textos y metadatos siguen siendo coherentes y no aparecen afirmaciones contradictorias.

#### Scenario: Contenido inicial
- GIVEN la página antes de ejecutar interacciones del cliente
- WHEN un lector o buscador consulta su contenido inicial
- THEN encuentra el rol y una descripción profesional coherentes con el idioma inicial.
