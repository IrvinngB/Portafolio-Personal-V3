# portfolio-visual-presentation Specification

## Purpose

Facilitar la evaluación profesional mediante jerarquía y lectura claras, conservando identidad y funciones existentes.

## Requirements

### Requirement: Identidad y jerarquía centradas en contenido

La presentación MUST conservar verde bosque/lima, Bricolage Grotesque, Plus Jakarta Sans, avatar y estilo minimalista. La portada MUST dar prioridad al nombre, rol estable y descripción profesional, con contacto como acción principal y CV como secundaria. El recorrido hacia proyectos y experiencia MUST evitar espacio vacío innecesario, permitiendo scroll natural cuando el contenido lo requiera. No se exige añadir imágenes ni nuevas decoraciones.

#### Scenario: Presentación reconocible
- GIVEN la portada en ES/EN y tema claro u oscuro
- WHEN se consulta a 375 o 1440 px de ancho
- THEN nombre, rol, descripción y acciones mantienen una jerarquía clara, sin superposición y conservando destinos de contacto y descarga del CV correspondiente.

### Requirement: Lectura y contraste

El texto principal modificado MUST medir 15–16 px con configuración normal y MUST permitir ampliación. El texto normal modificado MUST mantener contraste de al menos 4.5:1 con su fondo en estados de reposo, hover y foco aplicables. Encabezados, etiquetas y controles SHOULD mantener una escala diferenciada y legible.

#### Scenario: Lectura en ambos temas
- GIVEN los bloques modificados con configuración predeterminada
- WHEN se alterna tema y se activan estados interactivos
- THEN el cuerpo principal conserva 15–16 px y los textos normales mantienen contraste de al menos 4.5:1.

### Requirement: Adaptación y continuidad

Inicio y freelance MUST conservar información importante, navegación, enlaces, idiomas, temas y controles existentes. Los cambios MUST evitar recortes, superposición y desplazamiento horizontal a 375/768/1024/1440 px en ES/EN y ambos temas.

#### Scenario: Variantes de presentación
- GIVEN cualquiera de las dos páginas, idiomas y temas
- WHEN se consulta a cada ancho especificado
- THEN la información permanece legible, sin contenido oculto por la navegación ni desbordamiento horizontal.

#### Scenario: Ampliación
- GIVEN una página a 1280 px de ancho con zoom normal
- WHEN se aumenta el zoom al 200 %
- THEN textos y acciones continúan disponibles sin recortes, superposiciones ni pérdida de funciones.

### Requirement: Teclado y movimiento reducido

Los controles modificados MUST ofrecer foco visible, nombre accesible y funcionamiento mediante teclado. Las entradas y decoraciones animadas afectadas MUST respetar movimiento reducido y mantener el contenido disponible sin esperar animación. La reorganización MUST NOT añadir movimiento continuo innecesario.

#### Scenario: Navegación por teclado
- GIVEN una página modificada
- WHEN se recorren y activan sus controles con teclado
- THEN el foco es visible, cada acción está identificada y mantiene su funcionamiento.

#### Scenario: Preferencia de movimiento
- GIVEN movimiento reducido activado antes o durante la visita
- WHEN se presenta contenido modificado
- THEN puede leerse inmediatamente y las animaciones afectadas no fuerzan movimiento continuo.
