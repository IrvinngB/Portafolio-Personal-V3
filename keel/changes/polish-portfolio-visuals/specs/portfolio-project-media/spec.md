# portfolio-project-media Specification

> RETIRED — Fuera del alcance activo desde 2026-11-07. La propuesta revisada prioriza contenido y no exige medios nuevos. El texto siguiente se conserva únicamente como historial; sus requisitos y escenarios NO se aplican a esta entrega ni deben sincronizarse como capacidad activa al archivar. La continuidad de detalles por tarjeta corresponde ahora a `portfolio-project-evidence`.

## Purpose

Presentar los proyectos mediante medios honestos y accesibles sin perder información ni interacciones existentes.

## Requirements

### Requirement: Presentación visual de proyectos

El proyecto destacado MUST disponer de una zona visual. Los proyectos secundarios MUST mostrar una miniatura cuando exista una imagen válida asignada. Las capturas MUST corresponder al proyecto identificado; una ilustración decorativa MUST ser distinguible de una captura y MUST NOT simular evidencia de una interfaz real.

#### Scenario: Captura disponible
- GIVEN un proyecto con una captura válida asignada
- WHEN se muestra su presentación
- THEN aparece la captura correspondiente junto al nombre y contenido del proyecto, conservando su proporción y sin deformación.

#### Scenario: Destacado sin captura real
- GIVEN RiskTrail destacado sin captura disponible
- WHEN se presenta el proyecto
- THEN su zona visual contiene una ilustración topográfica decorativa, sin presentarla como captura ni inventar una interfaz del producto.

### Requirement: Ausencia y fallo de imagen

Los proyectos sin imagen asignada o cuya imagen falle MUST conservar una presentación completa y coherente mediante una alternativa decorativa. MUST NOT aparecer un icono de imagen rota ni perderse texto, acciones o identidad del proyecto.

#### Scenario: Proyecto sin imagen
- GIVEN un proyecto sin imagen asignada
- WHEN se muestra su tarjeta
- THEN aparece una alternativa decorativa y permanecen disponibles su nombre, descripción y acciones existentes.

#### Scenario: Recurso inaccesible
- GIVEN un proyecto con imagen asignada
- WHEN la imagen no puede cargarse
- THEN la alternativa decorativa sustituye el medio fallido sin icono roto y el resto de la presentación sigue siendo utilizable.

### Requirement: Accesibilidad y localización de medios

Cada captura informativa MUST disponer de una alternativa textual descriptiva en el idioma seleccionado. Las ilustraciones meramente decorativas MUST quedar excluidas de la lectura asistida. Los medios MUST NOT crear controles sin propósito o duplicar acciones existentes.

#### Scenario: Lectura asistida e idioma
- GIVEN proyectos con capturas e ilustraciones decorativas
- WHEN se recorre su contenido con lectura asistida en ES y EN
- THEN cada captura tiene descripción en el idioma seleccionado y las decoraciones no se anuncian.

### Requirement: Estabilidad y adaptación

La zona de medios MUST reservar su espacio antes de completar la carga. Los medios MUST adaptarse al ancho disponible en ambos temas sin provocar recortes de información, solapamientos ni desplazamiento horizontal.

#### Scenario: Carga lenta
- GIVEN una captura cuya descarga está demorada
- WHEN finaliza su carga
- THEN el área de medios conserva sus dimensiones y no desplaza el texto o las acciones por la aparición de la imagen.

#### Scenario: Tarjetas adaptadas
- GIVEN los proyectos en ES/EN y ambos temas
- WHEN se muestran a 375/768/1024/1440 px
- THEN medios, texto y acciones caben sin deformación ni desbordamiento horizontal.

### Requirement: Continuidad de interacción

La expansión de proyectos y los enlaces existentes MUST conservar su comportamiento y acceso por teclado después de incorporar medios.

#### Scenario: Expandir y seguir un enlace
- GIVEN la lista de proyectos inicialmente contraída
- WHEN se activa su expansión con teclado y se accede a un enlace de proyecto
- THEN se muestran los proyectos adicionales, el control comunica su estado y el enlace mantiene su destino existente.
