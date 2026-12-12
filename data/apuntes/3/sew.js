/* =========================================================
   RESÚMENES DE: Software y Estándares para la Web (3º)
   ---------------------------------------------------------
   Cada apunte:
     id:      nombre corto (se usa en la dirección de la página)
     num:     número del tema que se muestra en la tarjeta
     tema:    igual que en data/cursos.js (enlaza con el PDF y los tests)
     titulo, resumen
     md:      el texto en Markdown, entre comillas invertidas.
              Los diagramas van en bloques ```mermaid.
   ========================================================= */

registrarApuntes("3", "sew", [
  {
    id: "t1",
    num: "T1",
    tema: "T1 · Lenguajes de marcado",
    titulo: "Lenguajes de marcado",
    resumen: "SGML, HTML, XHTML, XML y HTML5: qué es cada uno y la línea de tiempo hasta el acuerdo W3C–WHATWG.",
    md: `## Idea clave

Un lenguaje de marcado describe la **estructura** de un documento con etiquetas. Todos los de la asignatura descienden de **SGML**.

## Los cinco lenguajes

| Lenguaje | Qué es | Lo que hay que recordar |
|---|---|---|
| **SGML** | *Standard Generalized Markup Language*. Sistema para crear formatos de documento mediante marcado estructural. | Solo se ocupa de la **estructura**. Norma **ISO 8879:1986**. Demasiado complicado para la Web. |
| **HTML** | *HyperText Markup Language*. **Subconjunto de SGML**. | Tim Berners-Lee, 1991: 22 elementos. Primer navegador: ViolaWWW (textual, UNIX). |
| **XHTML** | *eXtensible HTML*: **reformulación de HTML 4 en XML 1.0**. | No es un lenguaje, sino una **familia de tipos de documento**. Misma semántica que HTML 4. Busca interoperabilidad. |
| **XML** | Versión simplificada de SGML; es un **metalenguaje** (W3C). | Intercambio de información en la Web, formato abierto e independiente de la plataforma, vocabularios propios, documentos **autodescritos**. |
| **HTML5** | La versión actual de HTML, nacida en el **WHATWG**. | Desde 2019 hay **una única especificación viva** (la del WHATWG). |

## Línea de tiempo

| Año | Hito |
|---|---|
| 1986 | SGML: ISO 8879:1986 |
| 1991 | Tim Berners-Lee publica *HTML Tags* (22 elementos) |
| 1993–1995 | **HTML 2.0** (RFC 1866, IETF; Berners-Lee y Dan Connolly) |
| 1995 | Borrador de **HTML 3.0** (tablas, texto alrededor de imágenes, fórmulas). Demasiado ambicioso. |
| ene. 1997 | **HTML 3.2** (IBM, Microsoft, Netscape, Sun…): tablas, applets, subíndices |
| dic. 1997 | **HTML 4.0**: scripts, hojas de estilo, impresión, accesibilidad, internacionalización |
| dic. 1999 | **HTML 4.01**: correcciones. Los agentes deben admitir versiones anteriores. |
| 2000 | **XHTML 1.0** (HTML 4 en XML 1.0) |
| 2001 | **XHTML 1.1** (basado en módulos) |
| 2004 | El W3C crea un grupo para HTML5 pero lo paraliza para priorizar XHTML. **Nace el WHATWG** (Apple, Mozilla, Opera). |
| 2007 | El W3C adopta la especificación HTML5 del WHATWG |
| 2010 | Se cierra el grupo de **XHTML2** |
| 28/10/2014 | **HTML5 Recomendación** del W3C |
| 28/05/2019 | **Memorandum of Understanding** W3C–WHATWG: versión única de HTML y del DOM, la del WHATWG |

> **Para el examen**: HTML es subconjunto de SGML; XML es una simplificación de SGML y un metalenguaje; XHTML es HTML 4 reformulado en XML. El WHATWG nace en 2004 por la paralización de HTML en el W3C.
`
  },
  {
    id: "t2",
    num: "T2",
    tema: "T2 · HTML5",
    titulo: "HTML5",
    resumen: "Reglas del lenguaje, estructura del documento, DOM, metadatos del head, elementos semánticos de estructura, agrupación, texto, contenido incrustado, tablas, formularios, interactivos, atributos globales y errores comunes.",
    md: `## Características

- Se popularizó como **HTML5**, pero hoy HTML es un **estándar vivo (*Living Standard*) mantenido por el WHATWG**.
- Un documento HTML es un **árbol de elementos y texto**. Cada elemento lleva **etiqueta de inicio y de cierre** (\`<body>…</body>\`). La especificación define los elementos y **cómo se anidan**.
- **Elementos vacíos** sin cierre (no existe \`</img>\`; se puede cerrar con \`/>\`). Algunos cierres se pueden omitir, pero se **recomienda cerrar siempre** (coherencia con XML; el validador da un aviso INFO).
- **Siempre en minúsculas** (las mayúsculas eran cosa de HTML4).
- **Anidar sin solapar**: \`<p><em>…</em></p>\`. El solapamiento genera errores, altera el DOM y afecta a CSS, JS y accesibilidad.
- **Atributos** en la etiqueta de inicio: \`nombre="valor"\`. **Siempre comillas dobles** (obligatorias si hay espacios). Los **booleanos** se indican solo con el nombre (\`disabled\`).

## Estructura básica

\`\`\`html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Universidad de Oviedo - Inicio</title>
</head>
<body> … </body>
</html>
\`\`\`

- **\`<!DOCTYPE html>\`**: imprescindible, activa el **modo estándar** del navegador. A diferencia de XHTML 1.1, **no usa un DTD externo**.
- **\`<html lang="es">\`**: elemento raíz con el **idioma** (código ISO 639 de 2 letras).
- **\`<head>\`**: metadatos (no se ven). Siempre con **\`charset\`** y **\`<title>\`** (identifica el documento fuera de contexto; sale en la pestaña y el historial).
- **\`<body>\`**: el contenido visible; **único**.

## HTML y DOM

El navegador **analiza** el HTML y construye el **árbol DOM**: representación en memoria con nodos de **tipo de documento, elementos, texto, comentarios e instrucciones de procesamiento**. Los espacios y saltos de línea generan muchos nodos \`#text\`. Cada nodo es un **objeto con una API** manipulable desde scripts (\`a.href = 'sample.html'\`, \`setAttribute\`…).

## Metadatos del \`<head>\`

| Elemento | Para qué |
|---|---|
| \`<title>\` | Título del documento |
| \`<base>\` | URL base para **todas** las direcciones relativas (¡precaución!) |
| \`<link>\` | Recursos externos (hojas de estilo…); **obligatorio el atributo \`rel\`** |
| \`<meta>\` | Información del documento: \`name\` + \`content\`, \`http-equiv\`, **\`charset\`** |
| \`<style>\` | Estilos internos (\`media\`, \`type\`, \`title\`); dificulta separar estructura y presentación |

## Elementos semánticos de estructura

| Elemento | Representa |
|---|---|
| \`<body>\` | Contenido del documento (único) |
| **\`<article>\`** | Composición **autocontenida**, que se podría **distribuir o reutilizar por separado** (con encabezado, o aviso del validador) |
| **\`<section>\`** | Sección **temática**: agrupa contenido relacionado del documento (con encabezado) |
| **\`<nav>\`** | Enlaces de **navegación** importantes (menú, índice, paginación, migas); suele contener una lista |
| **\`<aside>\`** | Contenido **tangencial o complementario**. **No significa «barra lateral»**: puede estar dentro de un \`section\` o \`article\` |
| \`<h1>\`–\`<h6>\` | Encabezados con **jerarquía lógica**; se recomienda **un solo \`<h1>\`** |
| \`<hgroup>\` | Encabezado + subtítulo o eslogan (poco usado) |
| **\`<header>\`** | Contenido **introductorio** (encabezados, logo, navegación, búsqueda); puede haber varios |
| **\`<footer>\`** | Contenido de **cierre** (autor, copyright, enlaces legales, contacto); de la página, una sección o un artículo |
| \`<address>\` | Contacto del autor del contenido más próximo |
| **\`<main>\`** | Contenido **principal** del documento, sin lo que se repite en todas las páginas (navegación, logo, copyright). **Como mucho uno visible.** |

> **¿\`article\` o \`section\`?** \`section\` agrupa contenido relacionado **del** documento; \`article\` agrupa contenido que **tendría sentido fuera** de él (la ficha de Bora Bora se podría publicar tal cual en otra página).

**\`<div>\` y \`<span>\`**: genéricos de bloque y de línea, **sin significado**. Eran lo principal en HTML 4.01. Hoy son **el último recurso** («cajón de sastre»), solo si ningún elemento semántico encaja.

## Agrupación de contenido

La elección depende de la **semántica**, no del aspecto.

- **\`<p>\`**: párrafo (unidad temática). **No usar \`<br>\` para separar párrafos**. El navegador **ignora saltos y espacios extra**.
- **\`<pre>\`**: texto preformateado (**conserva** saltos y espacios): código, consola, poemas.
- **\`<blockquote>\`**: cita **extensa** de otra fuente (no para sangrar).
- **\`<hr>\`**: **ruptura temática** (cambio de tema), no una línea decorativa.
- **Listas**: **\`<ul>\`** (orden no significativo), **\`<ol>\`** (el orden importa), **\`<dl>\`** con \`<dt>\` (término) y \`<dd>\` (descripción) para glosarios y FAQ. Se anidan **dentro de un \`<li>\`**.
- **\`<figure>\`** + **\`<figcaption>\`** (como mucho uno): contenido **autónomo ilustrativo** (imagen, diagrama, tabla, código) que se podría mover sin afectar al resto.
- \`<menu>\` (acciones u opciones; poco usado), \`<search>\` (zona de búsqueda; reciente, alternativa \`<form role="search">\`).

## Semántica de texto

| Elemento | Significado |
|---|---|
| **\`<a>\`** | Hiperenlace. \`href\` (absoluto, relativo, \`#fragmento\`, \`mailto:\`, \`tel:\`), **\`target\`** (\`_self\` por defecto, **\`_blank\`** nueva pestaña —avisar al usuario—, \`_parent\`, \`_top\`), **\`rel\`** (\`noopener\`, \`noreferrer\` —habituales con \`_blank\`—, \`external\`, \`nofollow\`), **\`download\`**, \`title\` (no para información importante: en táctiles no se ve) |
| **\`<em>\`** | **Énfasis** (puede cambiar el significado); cursiva |
| **\`<strong>\`** | **Importancia**, urgencia; negrita |
| \`<small>\` | Comentarios, letra pequeña legal |
| \`<s>\` | Ya no es correcto o relevante (tachado) |
| \`<del>\` / \`<ins>\` | Contenido **eliminado** / **añadido** (ediciones) |
| \`<cite>\` | **Título de una obra** (no el autor) |
| \`<q>\` | Cita **breve en línea** (comillas automáticas) |
| \`<dfn>\`, \`<abbr title="…">\` | Término que se define; abreviatura (mejora la accesibilidad) |
| \`<ruby>\`, \`<rt>\`, \`<rp>\` | Anotaciones de pronunciación (lenguas asiáticas) |
| \`<data value>\`, \`<time datetime>\` | Valor o fecha **legible por máquinas** |
| \`<code>\`, \`<var>\`, \`<samp>\`, \`<kbd>\` | Código, variable, **salida** de un programa, **entrada** del usuario |
| \`<sub>\`, \`<sup>\` | Subíndice, superíndice |
| \`<mark>\` | Resaltado por **relevancia en un contexto** (no importancia) |
| \`<b>\` | Llamar la atención **sin importancia** semántica |
| \`<i>\` | Voz distinta (términos técnicos, extranjerismos), **sin énfasis** |
| \`<u>\` | Anotación no textual (p. ej. faltas de ortografía), no para subrayar |
| \`<bdi>\`, \`<bdo dir>\` | Aislar / forzar la dirección del texto |
| \`<br>\`, \`<wbr>\` | Salto de línea con significado / posible punto de corte |

## Contenido incrustado

- **\`<img>\`**: **\`src\` y \`alt\` obligatorios** (\`alt\` lo usan los lectores de pantalla). \`width\`/\`height\` **no son para redimensionar**: informan del tamaño para **reservar espacio** y mejorar la carga y la estabilidad visual.
- **\`<picture>\`** con \`<source media srcset>\` + \`<img>\`: el navegador elige la versión según el dispositivo o el formato (AVIF, WebP…). Mantener la **relación de aspecto** (800×533 → 400×267 en móvil, 600×400 en tableta).
- **\`<audio>\`** y **\`<video>\`**: \`src\`, **\`controls\`**; varios **\`<source type="…">\`** (MP3 \`audio/mpeg\`, OGG, WAV; MP4 \`video/mp4\`, WEBM, OGG) y el navegador usa **la primera compatible**; \`poster\` en vídeo; texto alternativo si no se soporta.
- **\`<track>\`**: subtítulos y descripciones en **WebVTT (.vtt)**; mejora la accesibilidad.
- **\`<iframe>\`** (otro documento HTML), **\`<embed>\`** y **\`<object>\`** (recursos externos; \`object\` permite contenido alternativo). Usar con precaución por **accesibilidad**; mejor elementos nativos.

## Tablas

**Solo para datos tabulares, nunca para maquetar.** \`<table>\`, \`<tr>\` (fila), \`<td>\` (dato), \`<th>\` (encabezado), \`<caption>\` (título), y \`<thead>\`, \`<tbody>\`, \`<tfoot>\`.

**Accesibilidad**: usar \`<th>\`; **\`scope\`** en tablas sencillas; en las complejas, **\`id\`** en los \`<th>\` y **\`headers\`** en los \`<td>\`.

## Formularios

\`<form>\`, \`<input type="…">\` (\`text\`, \`email\`, \`password\`, \`date\`, \`number\`, \`tel\`, \`url\`, \`checkbox\`, \`radio\`, \`range\`, \`submit\`…), **\`<label>\`** (asociarlo al control mejora la accesibilidad), \`<textarea>\`, \`<fieldset>\` + \`<legend>\`, \`<button>\`.

**Validación en el cliente sin JavaScript**: \`required\`, \`maxlength\`, \`min\`/\`max\`, **\`pattern\`** (expresión regular), \`type="email"\`.

## Elementos interactivos (sin JavaScript)

**\`<details>\`** + **\`<summary>\`** (desplegable) y **\`<dialog>\`** (ventana modal).

## Atributos globales

- **\`id\`**: identificador **único** en el documento. Como selector CSS altera la cascada.
- **\`class\`**: clasifica elementos (varios pueden compartirla; varias clases separadas por espacios). Mejor nombres que describan el **contenido**, no la presentación.
- Otros: **\`accesskey\`** (atajo de teclado de **un carácter**; se activa distinto según el navegador: Alt en Chrome/Safari, Mayús+Alt en Firefox…), **\`contenteditable\`**, **\`dir\`** (\`ltr\`, \`rtl\`, \`auto\`), **\`hidden\`**, **\`lang\`**, \`spellcheck\`, \`style\`, **\`tabindex\`** (orden de tabulación, con prudencia), \`title\` (*tooltip*; no accesible en muchos agentes), \`translate\`, **\`data-*\`** (datos personalizados), \`draggable\`, \`inert\`, \`popover\`…

## Errores comunes

- Usar elementos **pensando en el diseño** y no en el contenido (p. ej. \`<strong>\` solo para poner negrita).
- **No cerrar bien** los elementos y **solaparlos** (el navegador intenta corregirlo).
- No poner **\`width\` y \`height\`** en imágenes y multimedia: sirven para que el navegador **reserve el espacio** (relación de aspecto).

**Validadores**: el del W3C para HTML5.
`
  },
  {
    id: "t3",
    num: "T3",
    tema: "T3 · Lenguajes de presentación",
    titulo: "Lenguajes de presentación",
    resumen: "Separar contenido (HTML) y presentación (CSS), evolución de CSS por niveles y módulos y sus principios de diseño.",
    md: `## Contenido frente a presentación

- **Contenido** (la información): HTML. Títulos, párrafos, tablas, listas, imágenes…
- **Presentación** (cómo se ve): CSS. Colores, tipografía, márgenes, disposición…

HTML se diseñó para describir documentos. Al crecer la Web hizo falta controlar el aspecto, y para eso nació CSS.

**Ventajas de separarlos**: facilita el mantenimiento, permite reutilizar el contenido, mejora la accesibilidad, reduce el código duplicado y facilita adaptarse a distintos dispositivos.

## Evolución: niveles, no versiones

En CSS se habla de **niveles** (*levels*). Cada nivel se construye sobre el anterior: es un **superconjunto** del inferior.

| Nivel | Fecha | Aporta |
|---|---|---|
| **CSS1** | REC 17/12/1996 | Colores, tipografía, márgenes |
| **CSS2** | REC 12/05/1998 | Posicionamiento, nuevos tipos de medios, más diseño. Tenía tantos errores que se hicieron **revisiones** en vez de erratas. |
| **CSS 2.1** | REC 07/06/2011 | Revisión 1 de CSS2 |
| **CSS 2.2** | WD 12/04/2016 | Revisión 2 (borrador) |
| **CSS3** | Por módulos | Usa **CSS 2.1 como núcleo** y no puede contradecirlo. |

Reglas de los módulos de CSS3:

- Los módulos **nuevos** (que no existían en CSS 2.1) empiezan en el **nivel 1**.
- Los que **actualizan** algo de CSS 2.1 empiezan en el **nivel 3**.
- **No existe «CSS4»**: son los módulos los que llegan al nivel 4 o más (p. ej. CSS-COLOR-4, SELECTORS-4).
- El nombre «CSS3» solo sirve para distinguirlo de las versiones monolíticas (CSS1 y CSS2).

## Principios de diseño de CSS

1. **Separación** entre contenido (HTML) y presentación (CSS).
2. **Compatibilidad** entre navegadores y versiones.
3. **Independencia** del dispositivo, la plataforma o el agente.
4. **Mantenibilidad**: cambiar el estilo sin tocar el contenido.
5. **Flexibilidad y reutilización**: una hoja de estilo para muchas páginas.
6. **Accesibilidad**: adaptarse a usuarios, dispositivos y tecnologías de apoyo.
7. **Simplicidad** de la sintaxis.
8. **Evolución por módulos**, manteniendo la compatibilidad.
`
  },
  {
    id: "t4",
    num: "T4",
    tema: "T4 · CSS",
    titulo: "CSS: hojas de estilo en cascada",
    resumen: "Formas de aplicar estilos, anatomía de una regla, selectores (también Level 4), cascada, especificidad, herencia, valores, modelo de caja, unidades, calc, variables y buenas prácticas.",
    md: `## Qué es y para qué sirve

**CSS (*Cascading Style Sheets*)** es el lenguaje de **presentación** de los documentos HTML (estructura = HTML, presentación = CSS, comportamiento = JS).

**Funciones**: colores, fuentes y tipografía; tamaño y apariencia; distribución y maquetación; transiciones y animaciones; adaptación a dispositivos.

**Ventajas**: separar contenido y presentación, reutilizar estilos, consistencia visual, mantenimiento sencillo con hojas externas y adaptación a dispositivos.

## Tres formas de aplicar estilos

| Forma | Cómo | Ventajas e inconvenientes |
|---|---|---|
| **En línea** | Atributo \`style\` del elemento | Rápido, pero **poco reutilizable y difícil de mantener** |
| **Interna** | Elemento \`<style>\` en el documento | Centraliza los estilos de una página (uso docente), pero **solo afecta a ese documento** |
| **Externa** | \`<link rel="stylesheet" href="…">\` | **Reutilización, mantenimiento y separación**; el navegador la guarda en **caché**; se pueden ofrecer varias hojas para que elija el usuario |

También a XML: \`<?xml-stylesheet type="text/css" href="estiloXML.css"?>\`.

## Anatomía de una regla

\`\`\`css
h2 { color: green; }
/* selector { propiedad: valor; }   ← lo de dentro de las llaves es la declaración */
\`\`\`

- **Selector**: a qué elementos se aplica. **Declaración**: entre llaves, **propiedad : valor**, terminada en \`;\`. Una regla puede tener varias declaraciones.
- **Agrupar selectores**: \`h1, h2, h3 { … }\` (si uno no es válido, **no se aplica la regla**).
- **Propiedades abreviadas** (\`padding\`, \`margin\`…) con la **regla del reloj** (arriba, derecha, abajo, izquierda): 4 valores = cada lado; 3 = arriba, lados, abajo; 2 = vertical, horizontal; 1 = todos. Ojo: pueden provocar **redefiniciones** que el validador avisa.

## Selectores

Módulo **Selectors**: **Level 3** Recomendación (06/11/2018); **Level 4** borrador (2026), con compatibilidad parcial. Los mismos selectores se usan en JS con **\`querySelector()\`** y **\`querySelectorAll()\`**.

| Tipo | Ejemplo | Selecciona |
|---|---|---|
| **De tipo** | \`p\` | Todos los \`<p>\` |
| **Universal** | \`*\` | Todos los elementos |
| **De clase** | \`.destacado\` | Elementos con esa clase (**puede repetirse**; un elemento puede tener varias) |
| **De identificador** | \`#principal\` | El elemento con ese \`id\` (**único**) |
| **De atributo** | \`a[href]\`, \`[type="text"]\`, \`[attr^="x"]\` (empieza), \`[attr$="x"]\` (termina), \`[attr*="x"]\` (contiene) | Por atributos o sus valores |
| **Descendiente** | \`section p\` | \`p\` dentro de \`section\` a **cualquier profundidad** |
| **Hijo** | \`section > p\` | Solo **hijos directos** |
| **Hermano adyacente** | \`h2 + p\` | El **primer** hermano justo después |
| **Hermano general** | \`h2 ~ p\` | **Todos** los hermanos posteriores |
| **Pseudoclases** (\`:\`) | \`a:hover\`, \`input:focus\`, \`button:active\`, \`a:link\`, \`a:visited\`, \`:required\`, \`:optional\`, \`:valid\`, \`:invalid\`, \`:checked\`, \`:first-child\`, \`:last-child\`, \`:nth-child(2)\`, \`:empty\` | Elementos en un **estado** o condición |
| **Pseudoelementos** | \`::first-line\`… | **Partes** de un elemento |
| **Level 4** | \`:is(h1, h2)\`, \`:where(h1, h2)\`, \`article:has(img)\` | Agrupar; \`:has\` = elementos que **contienen** otros |

Se pueden combinar: \`p.destacado\` (solo los párrafos con esa clase).

## Cómo procesa el navegador el CSS

HTML → **árbol DOM** → carga y análisis del CSS → **evaluación de selectores** → **resolución de conflictos** → aplicación de estilos → representación.

**Del valor declarado al real**:
1. **Declarados**: todos los que afectan a la propiedad (0 o varios).
2. **De la cascada**: uno solo, tras cascada y especificidad.
3. **Por defecto**: si no hay ninguno, el **inicial** o el **heredado**.
4. **Calculado**: se resuelven unidades (\`3em\` con padre de 16px → \`48px\`).
5. **Utilizado**: el que se aplica.
6. **Real**: ajustado al dispositivo (48,2px → 48px).

## Cascada

Cuando varias reglas dan valor a la misma propiedad, se ordenan por:

### 1. Origen e importancia

Orígenes: **agente de usuario** (estilos del navegador), **autor** (el desarrollador) y **usuario** (personalización, p. ej. por accesibilidad). **\`!important\`** invierte la precedencia; **debe evitarse**.

Precedencia, **de mayor a menor**:
1. Transiciones
2. Agente de usuario **importantes**
3. Usuario **importantes**
4. Autor **importantes**
5. Animaciones
6. Autor normales
7. Usuario normales
8. Agente de usuario normales

### 2. Especificidad

Se calcula **abc** (no es una suma, son tres cifras):
- **a** = nº de **ID**.
- **b** = nº de **clases, selectores de atributo y pseudoclases**.
- **c** = nº de **selectores de tipo y pseudoelementos**.
- El universal \`*\` no cuenta.

| Selector | Especificidad |
|---|---|
| \`*\` | 000 |
| \`li\` | 001 |
| \`ul li\` | 002 |
| \`.destacado\` | 010 |
| \`h1 + *[rel=up]\` | 011 |
| \`ul ol li.aviso\` | 013 |
| \`li.aviso.nivel\` | 021 |
| \`#principal\` | 100 |
| \`:is(li, .aviso, #contenedor)\` | **100** (la del más específico) |
| \`:where(…)\` | **000** (no aporta) |
| \`li:has(a)\` | 002 (la de su contenido) |

Mejor no inflar la especificidad con IDs y clases: priorizar selectores de tipo, atributo y pseudoclase.

### 3. Orden de aparición

Con igual origen, importancia y especificidad, **gana la última** declaración.

## Valores por defecto y herencia

Si no hay ninguna declaración: **valor inicial** (lo fija la especificación), **herencia** o palabras clave **\`inherit\`, \`initial\`, \`unset\`, \`revert\`**.

**Herencia**: los descendientes heredan el **valor calculado** del padre, **solo en las propiedades heredables** (p. ej. \`color\`).

## Modelo de caja

Cada elemento es una **caja rectangular** con cuatro áreas (de dentro afuera): **contenido** (\`width\`, \`height\`), **relleno** (\`padding\`), **borde** (\`border\`) y **margen** (\`margin\`).

**Ancho total** = margin izq. + border izq. + padding izq. + contenido + padding der. + border der. + margin der. (igual para el alto).

## Unidades (CSS Values and Units Level 3)

| Absolutas | Relativas |
|---|---|
| \`cm\`, \`mm\`, \`Q\` (¼ mm), \`in\` (= 2,54 cm = 96px), \`pc\` (1/6 in), \`pt\` (1/72 in), **\`px\` (1/96 in)** | **\`em\`** (fuente del elemento / padre), \`ex\` (altura de la «x»), \`ch\` (ancho del «0»), **\`rem\`** (fuente de la **raíz**), **\`vw\`/\`vh\`** (1 % del ancho/alto del viewport), \`vmin\`/\`vmax\` |

**Usar unidades relativas para la adaptabilidad.** Ejemplo: \`html\` 16px, \`body\` 20px → \`h1 { font-size: 2rem }\` = 32px; \`p { font-size: 1.5em }\` = 30px.

Otras: ángulos (\`deg\`, \`grad\`, \`rad\`, \`turn\`), tiempo (\`s\`, \`ms\`), frecuencia (\`Hz\`, \`kHz\`), resolución (\`dpi\`, \`dpcm\`, \`dppx\`).

- **Funciones**: \`rgb(100, 200, 50)\`…
- **\`calc()\`**: operaciones \`+ - * /\` con unidades mezcladas: \`font-size: calc(100vw / 40)\`, \`margin: calc(1rem - 2px)\`.
- **Variables (*custom properties*)**: \`:root { --color-principal: navy; }\` y \`color: var(--color-principal)\`. Reutilización, mantenimiento, consistencia y **temas**.

## Módulos y buenas prácticas

Módulos fundamentales: Selectors, Cascade, Box Model, Values & Units, Color, Fonts, Backgrounds & Borders, **Flexbox**, **Grid**, **Media Queries**, Animations & Transforms.

Buenas prácticas de los navegadores:
- **Implementaciones parciales**: lo que no soportan lo tratan como **inválido** y **ignoran la declaración entera**.
- **Características inestables** (antes de *Candidate Recommendation*): solo para uso experimental; los navegadores **deben ignorarlas**.
- **Extensiones propietarias** (*vendor-specific*): con prefijo, p. ej. \`-moz-border-radius\`, \`-wap-accesskey\`; solo para entornos cerrados.
`
  },
  {
    id: "t5",
    num: "T5",
    tema: "T5 · CSS: posicionamiento y maquetación",
    titulo: "CSS: posicionamiento y maquetación",
    resumen: "Modelo de cajas, display, position (static, relative, absolute, fixed, sticky), float, Flexbox, Grid y media queries.",
    md: `## Modelo de formato visual

Cada elemento HTML genera una o varias **cajas** que CSS controla (tamaño, posición, separación, apariencia).

| Elemento de **bloque** (\`<p>\`, \`<section>\`) | Elemento de **línea** (\`<a>\`, \`<img>\`) |
|---|---|
| Ocupa todo el ancho disponible. | Ocupa solo lo necesario. |
| Empieza en una línea nueva. | Sigue en la misma línea. |

- **Modelo de caja**: \`margin\`, \`border\`, \`padding\`, \`width\`, \`height\`.
- **Flujo normal**: las cajas se colocan según su tipo **en el orden del HTML**. Respetarlo ayuda a la **accesibilidad**.
- **\`display\`**: \`inline\` (cajas de línea), \`block\` (caja de bloque), \`inline-block\` (bloque que fluye como línea), \`flex\`, \`grid\`, \`none\` (no genera caja).

## Posicionamiento tradicional

Tres esquemas: **flujo normal**, **flotantes** (se sacan del flujo y se mueven a un lado; el contenido fluye alrededor) y **absoluto** (fuera del flujo, respecto a un contenedor).

| \`position\` | Comportamiento | Uso típico |
|---|---|---|
| **static** | Por defecto. Flujo normal; **ignora** \`top\`, \`right\`, \`bottom\`, \`left\`. | — |
| **relative** | Se coloca en el flujo y se **desplaza** respecto a su posición normal. **Conserva su hueco**. Sirve de **contenedor** para hijos absolutos. | Contenedor de referencia |
| **absolute** | **Sale del flujo**; se coloca respecto al ancestro posicionado más cercano (o la raíz). Puede superponerse. | Iconos, etiquetas sobre imágenes |
| **fixed** | Fijo respecto a la **pantalla**; sigue visible al hacer scroll. | Menús superiores, botón de ayuda |
| **sticky** | Como \`relative\` hasta llegar a una posición al hacer scroll; luego se queda pegado **dentro de su contenedor**. | Cabeceras y barras de navegación |

**Bloque de contención**: el rectángulo respecto al que se calcula la posición. En \`fixed\` es la pantalla; en \`absolute\`, el ancestro posicionado o la raíz; \`relative\` no tiene, pero puede serlo de otros.

**\`float\`** (\`left | right | none\`) y **\`clear\`** (\`none | left | right | both\`): se usaron años para maquetar. **Hoy no deben usarse para layouts**.

> \`position\` sirve para menús fijos, cabeceras adhesivas, etiquetas y botones flotantes, pero **no** para estructurar la página, hacer columnas o diseños responsive complejos: para eso, **Flexbox y Grid**.

Problemas del enfoque tradicional: adaptabilidad, centrar verticalmente, columnas equilibradas y mantener layouts complejos.

## Flexbox: una dimensión

\`display: flex;\` en el contenedor. Organiza en **fila** o en **columna**, con un **eje principal** y un **eje transversal**.

| Propiedad | Para qué |
|---|---|
| \`flex-direction\` | \`row\` (por defecto) o \`column\` |
| \`justify-content\` | Alinear en el **eje principal**: \`flex-start\`, \`center\`, \`flex-end\`, \`space-between\`, \`space-around\`, \`space-evenly\` |
| \`align-items\` | Alinear en el **eje transversal**: \`stretch\`, \`center\`… |
| \`flex-wrap: wrap\` | Permite saltar de línea |
| \`gap\` | Separación entre elementos (abrevia \`row-gap\` y \`column-gap\`) |

**\`gap\` frente a \`margin\`**: \`margin\` pertenece al **elemento**; \`gap\` pertenece al **layout** (contenedor flex o grid).

Usos: menús, botones, formularios, tarjetas, barras de herramientas. **Regla: una dimensión → Flexbox.**

## Grid: dos dimensiones

\`display: grid;\` trabaja con **filas y columnas a la vez**.

\`\`\`css
body {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-areas:
    "cabecera cabecera"
    "adicional principal"
    "pie pie";
}
header { grid-area: cabecera; }
main   { grid-area: principal; }
aside  { grid-area: adicional; }
footer { grid-area: pie; }
\`\`\`

- **\`fr\`**: fracción del espacio disponible (\`1fr 2fr 1fr\` ≈ 25 % 50 % 25 %).
- **\`repeat()\`**: evita repetir patrones.
- **\`grid-column\` / \`grid-row\`**: abrevian \`-start\` y \`-end\` (\`grid-column: 1 / -1\` ocupa toda la fila).
- **\`grid-template-areas\`**: cada cadena es una fila y cada palabra una zona; repetir una palabra la extiende.
- **\`minmax(200px, 1fr)\`**: tamaño mínimo y máximo de una fila o columna.
- **\`auto-fill\`**: crea tantas columnas como quepan y **mantiene las vacías** (reserva espacio).
- **\`auto-fit\`**: igual, pero **las vacías desaparecen** y el espacio se reparte (ideal para tarjetas responsive).
- Abreviadas: **\`grid-template\`** (filas, columnas y áreas) y **\`grid\`**.

## Flexbox frente a Grid

| Flexbox | Grid |
|---|---|
| Una dimensión (fila **o** columna) | Dos dimensiones (filas **y** columnas) |
| Para **componentes** | Para la **estructura** de la página |

Lo típico: **Grid para las grandes regiones** y **Flexbox para el contenido de cada región**.

## Media queries

\`\`\`css
@media (max-width: 768px) { main { grid-template-columns: 1fr; } }
\`\`\`

- Aplican estilos según condiciones. **Breakpoints** de ejemplo: 768px (móviles), 1024px (tabletas).
- **Mobile first**: se diseña primero para móvil y se amplía con \`@media (min-width: 768px)\`.

> **Regla de oro**: HTML semántico para el contenido, Flexbox para componentes, Grid para la estructura, y media queries para adaptarse.
`
  },
  {
    id: "t6",
    num: "T6",
    tema: "T6 · Diseño con estándares",
    titulo: "Diseño con estándares",
    resumen: "Origen de la Web, conceptos clave (cliente, servidor, frontend, backend), el W3C y sus objetivos, por qué usar estándares y los tres componentes de un sitio web.",
    md: `## Un poco de historia

- Internet empieza en los años 60, pero **la Web se inventa en 1989**: **Tim Berners-Lee**, en el **CERN** (Premio Príncipe de Asturias 2002).
- Creó los **cuatro componentes esenciales**: **HTML, HTTP, un servidor web y un navegador**.

## Conceptos clave

- **Navegador (agente de usuario)**: tiene un analizador, el **árbol DOM**, un **motor de visualización** y un **intérprete ECMAScript**.
- **Cliente web**: cualquier dispositivo conectado con un navegador capaz de hacer peticiones HTTP/HTTPS y mostrar el HTML devuelto (hoy móviles, televisiones, coches…).
- **Servidor web**: procesa una aplicación del lado del servidor mediante conexiones con el cliente (bidireccionales o unidireccionales, síncronas o asíncronas) y genera una respuesta. Arquitectura en capas: vista, negocio y datos.
- **Desarrollo web** (funcionalidad) frente a **diseño web** (apariencia, estética y experiencia de usuario).
- **Frontend**: tecnologías del cliente (HTML, CSS, XML, JavaScript). **Backend**: del servidor (PHP). **Full-stack**: los dos.

### Los 8 estándares de diseño web

Simplicidad · jerarquía visual identificable · navegabilidad · consistencia · capacidad de respuesta · accesibilidad · convencionalidad · credibilidad.

**Tendencias**: diseño simple, diseño *responsive* (un desarrollo para muchos dispositivos), aplicaciones gráficas y uso de *frameworks*.

## El W3C

**World Wide Web Consortium**, fundado en **1994 por Tim Berners-Lee**. Misión: llevar la Web a su máximo potencial con **estándares y directrices abiertos**.

| Objetivo | En qué consiste |
|---|---|
| **Estándares web** | Estándares abiertos para que los sitios sean accesibles, interoperables y preparados para el futuro. |
| **Accesibilidad** | Web para todos; pautas **WCAG**. |
| **Herramientas de validación** | Validador de marcado y validador de CSS. |
| **Educación y divulgación** | Recursos, conferencias, talleres. |
| **Internacionalización** | Sitios fáciles de traducir y localizar. |

## ¿Por qué estándares?

Los estándares se definen en **especificaciones** («manuales técnicos») creadas por organismos: **W3C**, **WHATWG** (HTML5), **ECMA** (ECMAScript), **Khronos** (WebGL, 3D).

- **Abiertos**: libres de usar y de contribuir, sin patentes ni licencias.
- **Compatibilidad, «no rompas la Web»**: lo nuevo debe ser compatible con lo anterior.
- **Accesibilidad y usabilidad** mejoradas (personas con discapacidad visual, auditiva o motora).
- **Seguridad** mejorada (HTTPS, evitar *cross-site scripting*, proteger datos).
- **SEO** mejorado: mejor posicionamiento en buscadores.

## Componentes de un sitio web

| Componente | Tecnología | Claves |
|---|---|---|
| **Estructura** | Marcado: HTML, XML | Títulos, párrafos, listas, tablas… Bien hecho es **totalmente portable**. Usar etiquetas **semánticas**, sangría, comentarios y código **válido** (también ayuda al SEO). |
| **Presentación** | CSS | Tipografía, colores, disposición. Se cambia **sin afectar a la estructura**. Validar las hojas y usar bien la especificidad de selectores. |
| **Comportamiento** | ECMAScript (cliente) y PHP (servidor) | Efectos y comportamiento que funcionen en distintos navegadores y plataformas. |

## Usabilidad, adaptabilidad y accesibilidad

- **Usable = fácil de aprender + fácil de usar**. Es más que colores y fuentes: diseño de diálogos, enlace cognitivo usuario-sistema, documentación, metáforas.
- **Diseño adaptable (*responsive*)**: el sitio se ajusta solo a cualquier resolución.
- **Accesibilidad**: la Web debe ser usable por todas las personas, sin barreras innecesarias. La **WAI** (*Web Accessibility Initiative*) del W3C: asegura que las tecnologías permitan la accesibilidad, la difunde y coordina investigación y desarrollo.

> **Conclusión**: usar bien los estándares garantiza compatibilidad entre dispositivos y en el tiempo, usabilidad, adaptabilidad, accesibilidad, seguridad y buen posicionamiento.
`
  },
  {
    id: "t7",
    num: "T7",
    tema: "T7 · XML: introducción",
    titulo: "XML: introducción",
    resumen: "De SGML a XML, qué es un metalenguaje, ejemplos (pizzas, poema, libros), lenguajes derivados (KML, SVG, WaterML…), partes de un documento, bien formado frente a válido, ventajas e inconvenientes.",
    md: `## De HTML y SGML a XML

- **HTML** (1991) → HTML 2.0 (1995) → 4.0 (1997) → **XHTML** (HTML expresado como **XML válido**; XHTML 1.0 en 2000, 1.1 en 2001) → **HTML5** (2008) → 5.1, 5.2 → **Living Standard**. Hubo un **XHTML5** (adaptación a XML de HTML5), suspendido.
- **SGML** (*Standard Generalized Markup Language*): desciende de **GML de IBM** (años 60), **ISO 8879:1986**, anterior a la Web. Principio: **separar el contenido de su representación**; marcas propias para cada aplicación; usa **DTD**; admite otros delimitadores distintos de \`<>\`. **Demasiado complicado** para la Web. Según el tema, es un lenguaje de **tipo 2 (libre de contexto)** de Chomsky, y XML de **tipo 3 (regular)**.
- **XML** (*eXtensible Markup Language*, W3C, 1995): **subconjunto / versión simplificada de SGML**. Última versión: **XML 1.1 (29/09/2006)**.

## Qué es XML

- **Metalenguaje**: un lenguaje para **definir lenguajes**.
- **Extensible**: las **etiquetas no están predefinidas**.
- Diseñado para **describir datos**: especifica **contenido y estructura, pero no la presentación**.
- Un documento XML forma un **árbol DOM** (árbol n-ario).

**Objetivos**: estándar de **intercambio** en la Web; formato **abierto e independiente de la plataforma**; **vocabularios propios**; documentos **autodescritos** (las aplicaciones descubren el formato y actúan en consecuencia).

**Por qué usarlo**: fácil de procesar; intercambio entre sistemas distintos; base de los **servicios web** y de muchos estándares; APIs en todos los lenguajes. *«XML define datos portables como Java define código portable.»*

**Para estructurarlo**:
- **DTD**: breves y escuetos, pero **sin tipos de datos ni rangos** (abusan de las cadenas).
- **XML Schema**: igual pero **en formato XML**, con **tipos y rangos**; mucho más extensos.

## Ejemplos del tema

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE pizzas SYSTEM "pizzas.dtd">
<pizzas>
  <pizza nombre="Margarita" precio="8">
    <ingrediente nombre="tomate"/>
  </pizza>
</pizzas>
\`\`\`

\`\`\`
<!ELEMENT pizzas (pizza*)>
<!ELEMENT pizza (ingrediente*)>
<!ATTLIST pizza nombre CDATA #REQUIRED precio CDATA #REQUIRED>
\`\`\`

- \`pizzas.xml\` modela con **atributos**; \`alba.xml\` (poema) usa **elementos** con versos (\`<!ELEMENT poema (título, verso+)>\`, \`lugar CDATA #IMPLIED\` = opcional); \`libros.xml\` combina ambos (\`isbn ID #REQUIRED\`). **Usar elementos o atributos produce árboles DOM distintos.**
- La herramienta **xml2svg** dibuja el árbol de un XML como SVG.

## Lenguajes derivados de XML

| Ámbito | Lenguaje |
|---|---|
| Interfaces .NET | **XAML** |
| Libros electrónicos | **ePub** |
| Información geográfica | **KML/KMZ** (Google Earth/Maps), **GPX** |
| Gráficos | **SVG**, X3D, VRML, 3DXML |
| Matemáticas | **MathML**, OpenMath |
| Documentos de Office | **Office Open XML** |
| Modelos UML | **XMI** (intercambio de metadatos) |
| Firmas y criptografía | **XML Signature**, XKMS |
| Negocios / contabilidad | ebXML, **XBRL** |
| Multimedia, voz, subtítulos | **SMIL**, **VoiceXML**, **TTML** (Netflix) |
| Otros | UPnP, SyncXML, XML Query, P3P (privacidad), WML (móviles, obsoleto) |

### KML

Estándar del **Open Geospatial Consortium (OGC)** para mostrar **datos geográficos** en Google Earth y Maps. **KMZ = KML comprimido en ZIP** (binario).

### SVG

***Scalable Vector Graphics***: gráficos **vectoriales 2D** con sintaxis XML (W3C: 1.0 en 2001, 1.1 en 2003, **2.0 Candidate Recommendation en 2018**).
- Objetos: **formas** (líneas y curvas), **imágenes** y **texto**. Se agrupan, transforman, enmascaran, filtran; pueden ser **interactivos y animados**.
- Se **incrusta en HTML** o va en archivo **.svg** (texto) / **.svgz** (comprimido).
- **Ventajas**: se edita con cualquier editor de texto, se puede **buscar e indexar**, es **escalable sin perder calidad**, se imprime a cualquier resolución, es estándar abierto y es XML. Herramientas: **Inkscape**, LibreOffice Draw, Illustrator, CorelDRAW, Gnuplot…

### WaterML

Estándar del **OGC** para intercambiar **datos hidrológicos** (series temporales: precipitación, caudales, niveles de agua…).

## Partes de un documento XML

**Documento XML = datos + marcado.** Editores: Visual Studio Code (recomendado), Notepad++…, o especializados como **XMLSpy**.

**Prólogo**:

\`\`\`xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<!DOCTYPE nombre SYSTEM "archivo.dtd">
\`\`\`

- **\`version\`** (**obligatoria**): 1.0 (habitual) o 1.1 (más Unicode).
- **\`encoding\`** (opcional): **UTF-8 por defecto**; otras UTF-16, ISO-8859-1…
- **\`standalone\`** (opcional): \`yes\` = **no depende de fuentes externas**; \`no\` = depende de declaraciones externas (p. ej. una DTD externa).
- **\`DOCTYPE\`**: **\`SYSTEM\`** (DTD privada, en nuestro equipo) o **\`PUBLIC\`** (pública y disponible). Se identifica con una **URI = URL** (identifica y da el protocolo de acceso) **+ URN** (nombre único, p. ej. \`urn:isbn:…\`).

**Cuerpo**:

- **Un único elemento raíz.** Elementos con etiqueta inicial (con atributos) y **final con el mismo nombre**; vacíos con \`<etiqueta/>\`. **Hay que cerrarlo todo.** **Sensible a mayúsculas.**
- **Nombres**: empiezan por **letra o \`_\`**, sin espacios, cualquier Unicode después (válidos \`_Estudiante\`, \`Estudiante1234\`; no válidos \`-Estudiante\`, \`1234\`, \`Estudiante 1234\`).
- **Anidamiento** correcto, sin solapamientos.
- **Atributos**: entre comillas dobles o simples (se pueden anidar distintas: \`"Diego dijo 'digo'"\`), **el orden no importa**, **no se repiten**.
- **Atributos predefinidos**: \`xml:lang\` (idioma), \`xml:space\` (\`preserve\`/\`default\`), \`xml:base\` (URL base).
- **Entidades predefinidas**: \`&amp;\` (&), \`&lt;\` (<), \`&gt;\` (>), \`&apos;\` ('), \`&quot;\` ("); y \`&#número;\` para cualquier Unicode.
- **Instrucciones de proceso** \`<? … ?>\` para las aplicaciones (\`<?xml-stylesheet type="text/xsl" href="…"?>\`); en desuso por seguridad.
- **Secciones CDATA**: \`<![CDATA[ if (x < 3 && x > 4) … ]]>\`: datos con cualquier carácter **sin interpretarlos como marcado** (útil para código fuente).
- **Comentarios** \`<!-- … -->\`: en prólogo o cuerpo, pero nunca dentro de etiquetas o declaraciones, y sin \`--\` dentro.

## Bien formado frente a válido

| **Bien formado** | **Válido** |
|---|---|
| Cumple las **reglas sintácticas** de XML. | Está **bien formado** **y** su estructura **encaja con un DTD o un XML Schema**. |
| **Un único elemento raíz** y etiquetas **bien anidadas y cerradas**. | Se puede validar con **DTD**, **XML Schema**, **Relax NG** o **Schematron**. |
| **Los navegadores lo comprueban** (detectan etiquetas sin cerrar o varios elementos raíz). | |

**Todo documento válido está bien formado, pero no al revés.**

## Ventajas e inconvenientes

| Ventajas | Inconvenientes |
|---|---|
| Formato **estructurado** (definido por una gramática) | Puede requerir **demasiado espacio, ancho de banda y procesamiento** |
| Contiene **información y metainformación** | Documentos largos con **mucha redundancia** |
| Diseñado para Internet; muchas herramientas | Es una **sintaxis de documentos, no un lenguaje de programación** |
| **Legible por personas** (texto) | Permite formatos **propietarios** y la **proliferación de vocabularios** |
| Vocabularios específicos | **Bueno para texto, malo para datos binarios** |
| **Separa** contenido, procesamiento y visualización | **Poco eficiente para almacenar bases de datos** |
| Más **seguridad** gracias a la validación | **Lo está sustituyendo JSON** en muchas aplicaciones |
| Formato abierto; con un DTD o esquema común facilita el intercambio | |
`
  },
  {
    id: "t8",
    num: "T8",
    tema: "T8 · XML: DTD",
    titulo: "XML: DTD",
    resumen: "Qué es una DTD y cómo se vincula, declaraciones ELEMENT, ATTLIST, ENTITY y NOTATION con cardinalidades y tipos, espacios de nombres y proceso de validación.",
    md: `## Qué es una DTD

**DTD (*Document Type Definition*)**: conjunto de **reglas** que debe cumplir un documento XML; una **plantilla o gramática** (archivos \`.dtd\`).
- Un XML que se ajusta a su DTD (y está bien formado) es **válido**.
- Históricamente fue la **primera** forma de validar XML, y es **la más simple y la menos potente**. Es un paso intermedio hacia **XML Schema**.
- Determina **qué elementos se permiten** y las **relaciones entre elementos y atributos**.

## Tres formas de vincularla

| Forma | Sintaxis |
|---|---|
| **Interna** (incrustada) | \`<!DOCTYPE poema [ <!ELEMENT poema (titulo, verso+)> … ]>\` |
| **Externa privada** (archivo aparte, reutilizable en muchos XML) | \`<!DOCTYPE factura SYSTEM "factura.dtd">\` (con \`standalone="no"\`) |
| **Pública** | \`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">\` |

**Cuatro tipos de declaraciones**: **\`ELEMENT\`** (elementos), **\`ATTLIST\`** (atributos), **\`ENTITY\`** (entidades, como macros) y **\`NOTATION\`** (formatos no XML, como imágenes o vídeos).

## \`<!ELEMENT nombre regla>\`

| Regla | Significado | Ejemplo |
|---|---|---|
| \`(#PCDATA)\` | **Solo texto**, sin anidar | \`<!ELEMENT enfasis (#PCDATA)>\` |
| \`ANY\` | Cualquier contenido (**mejor evitarlo**) | \`<!ELEMENT batiburrillo ANY>\` |
| \`EMPTY\` | Vacío | \`<!ELEMENT linea-horizontal EMPTY>\` |
| **Mixto** | Texto mezclado con subelementos | \`<!ELEMENT parrafo (#PCDATA\\|enfasis)*>\` |
| Subelementos | Hijos | \`<!ELEMENT html (head, body)>\` |

**Cardinalidad y operadores** (van **pegados**, sin espacios):

| Símbolo | Significado |
|---|---|
| (ninguno) | Exactamente 1 |
| \`?\` | 0 o 1 |
| \`*\` | 0 o más |
| \`+\` | 1 o más |
| \`,\` | **Secuencia** (en ese orden) |
| \`\\|\` | **Alternativa** |

\`\`\`
<!ELEMENT libro (título, autor+, año?, precio)>
<!ELEMENT servicio (domicilio | restaurante)>
<!ELEMENT aviso (título?, (párrafo+, gráfico)*)>
<!ELEMENT p (font | (img, br?) | a | ul | ol)+>   <!-- conjunto no ordenado -->
\`\`\`

> Si \`receta\` es \`(titulo, ingredientes, procedimiento)\`, meter un \`<párrafo>\` dentro la hace **no válida** (aunque esté bien formada).

## \`<!ATTLIST elemento atributo TIPO modificador>\`

**Modificadores**:
- **\`#REQUIRED\`**: obligatorio, sin valor por defecto.
- **\`#IMPLIED\`**: opcional, sin valor por defecto.
- **\`#FIXED "valor"\`**: constante.
- **\`"valor"\`**: valor por defecto (p. ej. \`(normal|urgente) "normal"\`).

**Tipos**:

| Tipo | Significado |
|---|---|
| **\`CDATA\`** | Cadena de caracteres (cualquier texto) |
| **Enumeración** | Un valor entre varios: \`moneda (euros\\|dólares)\` |
| **\`ID\`** | Nombre **único** en el documento (sin duplicados) |
| **\`IDREF\`** | Su valor **apunta a un \`ID\`** existente (permite hipervínculos internos); \`IDREFS\` = varios |
| **\`NMTOKEN\`** | Una «palabra»: letras, números, \`.\`, \`-\`, \`_\`, \`:\`, **sin espacios** (puede empezar por número): \`fecha="15-12-1999"\` |
| **\`NMTOKENS\`** | Varios NMTOKEN **separados por espacios** |
| \`ENTITY\` | Nombre de una entidad no analizada (ver notaciones) |

\`\`\`
<!ATTLIST persona código ID #REQUIRED>
<!ATTLIST dueño código IDREF #REQUIRED>
<!ATTLIST impuesto tipo CDATA #FIXED "IVA">
<!ATTLIST mensaje prioridad (normal | urgente) "normal">
\`\`\`

## \`<!ENTITY>\`

Referencias a **textos u objetos** (ficheros, imágenes…) que a veces no deben analizarse como XML. Se clasifican en **internas o externas**, **analizadas o no analizadas** y **generales o parámetro**.

| Tipo | Ejemplo | Uso |
|---|---|---|
| **General interna** | \`<!ENTITY ovni "Objeto Volador No Identificado">\` → \`&ovni;\` | **Abreviaturas o macros**; siempre analizadas |
| **General externa analizada** | \`<!ENTITY uniovi SYSTEM "http://…/intro.xml">\` | **Incluir otro XML** |
| **No analizada** | \`<!ENTITY logo SYSTEM "logo.gif" NDATA gif>\` | Datos binarios |
| **Parámetro** (interna/externa) | \`<!ENTITY % elem "…">\` → \`%elem;\` | Se usan **dentro de la propia DTD** |

## \`<!NOTATION>\`

Especifica el **formato de entidades externas no XML** (imágenes, música, vídeo), que el procesador **no analiza**. Puede ser **\`SYSTEM\`** (privada) o **\`PUBLIC\`** (pública).

\`\`\`
<!ATTLIST fruta foto ENTITY #REQUIRED>
<!ENTITY manzana SYSTEM "manzana.gif" NDATA gif>
<!NOTATION gif SYSTEM "image/gif">
<fruta foto="manzana"/>
\`\`\`

**\`NDATA\`** (*Notation Data*) asocia la entidad a la notación \`gif\`, que equivale al tipo MIME \`image/gif\`.

## Espacios de nombres (*namespaces*)

**Problema: homonimia**, el mismo nombre con distintos propósitos (\`<capital>París</capital>\` frente a \`<capital>1200€</capital>\`).

**Solución**: asociar cada nombre a una **URI**, que solo sirve para que el nombre sea **único** (**no es un enlace** ni tiene por qué contener nada).

\`\`\`xml
<b:inversiones xmlns:b="http://www.bolsa.com" xmlns:geo="http://www.geo.es">
  <geo:país geo:nombre="Francia">
    <geo:capital>París</geo:capital>
    <b:capital>1200€</b:capital>
  </geo:país>
</b:inversiones>
\`\`\`

- Se declaran con **\`xmlns:prefijo="URI"\`** en la etiqueta de inicio; el prefijo **no puede ser \`xml\` ni \`xmlns\`**.
- Los hijos **heredan** el espacio del padre o lo **sobrescriben**. Se pueden ir declarando sobre la marcha (**asignación dinámica**).
- **Espacio por defecto**: \`xmlns="URI"\` (sin prefijo).
- **Las DTD no entienden de espacios de nombres**: hay que declarar los nombres con prefijo y los \`xmlns\` como atributos \`#FIXED\`.
- **Valoración**: muy usados para **combinar vocabularios** y añadir elementos no previstos; sintaxis extraña al principio; **complican las DTD** (se aprovechan en XML Schema).

## Proceso de validación

\`\`\`mermaid
flowchart LR
  A[Documento XML] --> B{¿Bien formado?}
  B -- No --> E[Error: mal formado]
  B -- Sí --> C{¿Tiene DTD?}
  C -- No --> P[Procesar información]
  C -- Sí --> D{¿Válido?}
  D -- No --> F[Error: no válido]
  D -- Sí --> P
\`\`\`

**Herramientas**: **VS Code** con *XML Language Support by Red Hat* (**recomendado para prácticas**), Notepad++ (plugin XML Tools), validadores en línea, Eclipse, Visual Studio, y en Linux **\`xmllint --noout --dtdvalid poema.dtd alba.xml\`**.
`
  },
  {
    id: "t9",
    num: "T9",
    tema: "T9 · XML Schema",
    titulo: "XML Schema",
    resumen: "Por qué sustituye a las DTD, vinculación con el XML, elementos simples y atributos, tipos predefinidos, restricciones y facetas, listas y uniones, tipos complejos (sequence, choice, all), herencia, claves, nulos y limitaciones.",
    md: `## Por qué XML Schema

| Problemas de las DTD | XML Schema |
|---|---|
| **No son XML** (difíciles de manipular) | **Sintaxis XML** (archivos **\`.xsd\`**) |
| **No son extensibles** | **Extensible**: inclusión y redefinición de esquemas, **herencia de tipos** |
| **Sin tipos de datos** (enteros, float…) | **Muchos tipos predefinidos** y **tipos de usuario** |
| Poco soporte de herramientas | **Espacios de nombres**, restricciones numéricas, integridad, documentación |

Describe la **estructura** (anidamiento, multiplicidad, orden) y los **tipos** (para operar más rápido, almacenar mejor, buscar, introducir datos y **detectar errores**). Alternativas para validar: **RELAX NG**, **Schematron**.

## Esquema y vinculación

\`\`\`xml
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           targetNamespace="http://www.uniovi.es"
           xmlns="http://www.uniovi.es"
           elementFormDefault="qualified">
  <xs:element name="pizzas"> … </xs:element>
</xs:schema>
\`\`\`

- **\`xs:schema\`** es el **elemento raíz**; el prefijo habitual es **\`xs:\`** (o \`xsd:\`).
- En el XML, **con espacio de nombres** (que debe **coincidir** con \`targetNamespace\`):
  \`\`\`xml
  <pizzas xmlns="http://www.uniovi.es"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.uniovi.es pizzas.xsd">
  \`\`\`
- **Sin espacio de nombres**: \`xsi:noNamespaceSchemaLocation="pizzas.xsd"\`.

**Conversión desde DTD**:

| DTD | XML Schema |
|---|---|
| \`,\` | \`xs:sequence\` |
| \`\\|\` | \`xs:choice\` |
| \`?\` | \`minOccurs="0" maxOccurs="1"\` |
| \`*\` | \`minOccurs="0" maxOccurs="unbounded"\` |
| \`+\` | \`minOccurs="1" maxOccurs="unbounded"\` |

## Elementos simples y atributos

- **Elemento simple**: **solo texto** (de cualquier tipo), **sin hijos ni atributos**: \`<xs:element name="apellido" type="xs:string"/>\`. Tipos habituales: \`xs:string\`, \`xs:integer\`, \`xs:decimal\`, \`xs:boolean\`, \`xs:date\`, \`xs:time\`.
- **Atributo**: \`<xs:attribute name="radio" type="xs:float" use="required"/>\`.
  - **Por defecto los atributos son opcionales** (\`use="optional"\`); \`use="required"\` para obligarlos.
- En ambos casos: **\`default\`** (valor si no se indica; se puede poner otro) y **\`fixed\`** (si se indica, **debe coincidir**).

## Tipos

- **Simples** (\`xs:simpleType\`): solo texto, **sin elementos ni atributos**. Son **predefinidos** (primitivos o derivados) o **de usuario**.
- **Complejos** (\`xs:complexType\`): cualquier combinación de **elementos, texto y atributos**.

**Primitivos**: \`string\`, \`boolean\`, \`decimal\`, \`float\`, \`double\`, \`duration\`, \`dateTime\`, \`time\`, \`date\`, \`gYearMonth\`, **\`gYear\`**, \`gMonthDay\`, \`gDay\`, \`gMonth\`, \`hexBinary\`, \`base64Binary\`, \`anyURI\`, **\`QName\`** (nombre cualificado), \`NOTATION\`.

**Derivados**: \`normalizedString\`, \`token\`, \`language\`, \`ID\`, \`IDREF(S)\`, \`ENTITY\`/\`ENTITIES\`, \`NMTOKEN(S)\`, \`Name\`, \`NCName\`, y la familia de **\`integer\`** (\`long\` → \`int\` → \`short\` → \`byte\`; \`nonNegativeInteger\`, \`positiveInteger\`, \`unsigned…\`, \`negativeInteger\`…).

**Fechas**:
- \`xs:date\` → \`2018-10-20\` (con zona horaria: \`2018-10-20-05:00\`).
- \`xs:dateTime\` → \`2018-10-20T12:30:00\`.
- **\`xs:duration\`** → **\`PnYnMnDTnHnMnS\`**: \`P\` obligatoria; \`T\` separa la parte de tiempo. \`PT7H\` = 7 horas; \`P1Y7M29DT12H\` = 1 año, 7 meses, 29 días y 12 horas. **\`M\` antes de \`T\` son meses; después, minutos.**

## Restricciones (facetas)

\`\`\`xml
<xs:element name="edad">
  <xs:simpleType>
    <xs:restriction base="xs:integer">
      <xs:minInclusive value="0"/>
      <xs:maxInclusive value="140"/>
    </xs:restriction>
  </xs:simpleType>
</xs:element>
\`\`\`

| Faceta | Restringe |
|---|---|
| **\`minInclusive\` / \`minExclusive\`** | ≥ / > valor |
| **\`maxInclusive\` / \`maxExclusive\`** | ≤ / < valor |
| \`totalDigits\` / \`fractionDigits\` | Dígitos **exactos** / **máximo** de decimales |
| **\`length\`, \`minLength\`, \`maxLength\`** | Longitud de la cadena (en una **lista**, **número de ítems**) |
| **\`enumeration\`** | Conjunto de valores (\`primavera\`, \`verano\`…) |
| **\`pattern\`** | **Expresión regular**: \`\\d{7,8}[A-Z]\` (NIF) |
| **\`whiteSpace\`** | **\`preserve\`** (tal cual), **\`replace\`** (tabuladores y saltos → espacios), **\`collapse\`** (secuencias → un espacio) |

Las **facetas fundamentales** (\`equal\`, \`ordered\`, \`bounded\`, \`cardinality\`, \`numeric\`) describen el tipo; las de restricción son las de la tabla.

**Expresiones regulares**:

| Patrón | Valores |
|---|---|
| \`a*b\` | b, ab, aab… |
| \`a+b\` | ab, aab… |
| \`a?b\` | b, ab |
| \`[xyz]b\` | xb, yb, zb |
| \`[a-c]x\` | ax, bx, cx |
| \`[^0-9]x\` o \`\\Dx\` | Un no dígito seguido de x |
| \`(pa){2}rucha\` | paparucha |
| \`.abc\` | Cualquier carácter + abc |
| \`(a\\|b)+x\` | ax, bx, abx… |
| \`a{1,3}x\` | ax, aax, aaax |
| \`\\d\` / \`\\p{Lu}\` / \`\\p{Sc}\` | Dígito / letra mayúscula / símbolo de moneda |

**Listas** (\`xs:list itemType\`, valores separados por espacios; \`length\` cuenta **ítems**) y **uniones** (\`xs:union\`):

\`\`\`xml
<xs:simpleType name="ColorRGB">
  <xs:restriction base="ComponentesRGB"><xs:length value="3"/></xs:restriction>
</xs:simpleType>
<!-- <color>255 255 0</color> -->
<!-- TipoNota = unión de float 0..10 y la enumeración "No presentado" -->
\`\`\`

## Elementos complejos

**Cuatro tipos**: **vacíos** (con atributos), **con atributos**, **con hijos** y **con hijos y texto** (mixto).

**Indicadores de orden**:
- **\`xs:sequence\`**: **en ese orden**.
- **\`xs:choice\`**: **solo uno** de ellos (**o exclusivo**).
- **\`xs:all\`**: **todos, en cualquier orden**. En una DTD habría que enumerar todas las permutaciones.

**Cardinalidad**: \`minOccurs="0"\` hace el hijo opcional; \`maxOccurs="unbounded"\` quita el límite. Ambos valen 1 por defecto.

> **Ejercicio típico**: la DTD \`(a | (b, c?))*\` se convierte en \`<xs:choice minOccurs="0" maxOccurs="unbounded">\` con \`a\` y una \`xs:sequence\` de \`b\` y \`c\` (\`minOccurs="0"\`).

- **Contenido mixto**: \`<xs:complexType mixed="true">\`.
- **\`xs:simpleContent\` + \`xs:extension base="xs:string"\`**: texto propio más atributos.
- **Grupos**: \`xs:group\` y \`xs:attributeGroup\` con nombre, reutilizados con \`ref\`.
- Tipos **anónimos** (dentro del elemento, **más legibles**) frente a **con nombre** (\`type="TipoAlumno"\`, **reutilizables**); también **referencias** \`ref="alumno"\`.

## Herencia y modularidad

- **Extensión** (como subclases en POO): \`xs:complexContent\` + \`xs:extension base="Figura"\`. En el XML se indica el tipo concreto con **\`xsi:type="Rectángulo"\`**.
- **\`abstract="true"\`**: el tipo no se usa directamente. **\`final="restriction"\`** limita la derivación.
- **\`xs:include\`**: esquemas del **mismo espacio de nombres** (como si estuvieran en un solo archivo).
- **\`xs:import\`**: esquemas de **otro espacio de nombres**.
- **\`xs:redefine\`**: como \`include\`, pero **permite modificar** lo incluido.

## Claves, nulos y comodines

- **\`xs:unique\`**: el valor **debe ser único, pero puede no existir**.
- **\`xs:key\`**: único, **debe existir y no puede ser nulo**. Se define con \`xs:selector\` y \`xs:field\` (expresiones **XPath** con prefijo de espacio de nombres). Puede ser **compuesta**.
- **\`xs:keyref\`**: **referencia a una clave** (clave externa).
- **Nulos**: \`nillable="true"\` en el esquema y **\`xsi:nil="true"\`** en el XML. **Nulo ≠ vacío**: nulo significa «no hay valor».
- **\`xs:any\`** y **\`xs:anyAttribute\`**: cualquier contenido de un espacio de nombres (\`##any\`, \`##local\`, \`##other\`). \`processContents\` puede ser **\`strict\`** (obliga a validar), **\`lax\`** (valida si puede) o **\`skip\`**.
- **Documentación**: \`xs:annotation\` con \`xs:documentation\` (para personas) y \`xs:appinfo\` (para aplicaciones).

## Validación

- **\`xmllint --schema pizzas.xsd pizzas.xml --noout\`**, validadores en línea, VS Code (Red Hat), Notepad++ (XML Tools), OxygenXML, XMLSpy.
- **Conviene usar varios validadores**: cada uno tiene una implementación distinta y da mensajes diferentes.

## Limitaciones

- **No soporta entidades** (macros): hay que seguir usando DTD para eso.
- **Lenguaje de restricciones limitado** (no puede comprobar que total = suma de parciales).
- **Poca sensibilidad al contexto** (contenido que dependa del valor de un atributo).
- Archivos **muy grandes**, **poco legibles** y una especificación **compleja**. Alternativas: **Relax NG**, **Schematron**.

**Generación automática** (Visual Studio, herramientas en línea) a partir de un XML o una DTD: ahorra tiempo, pero **hay que revisarla**: tipos demasiado concretos, opcionales que faltan si el ejemplo no era genérico, codificación…
`
  },
  {
    id: "t10",
    num: "T10",
    tema: "T10 · XPath",
    titulo: "XPath",
    resumen: "Sintaxis abreviada para seleccionar nodos de un XML, funciones más comunes, ejemplos con biblioteca.xml y uso desde Python (ElementTree y lxml).",
    md: `## Qué es

**XPath** (*XML Path Language*) es una **sintaxis no basada en XML** para **referirse a partes de un documento XML**. Recomendación W3C (XPath 2.0, 14/12/2010).

- Objetivo: **identificar elementos del árbol DOM** del XML.
- Forma: un **camino** \`nodo1/nodo2/.../nodoN\` (p. ej. \`persona/apellido/materno\`).
- Resultado: un **conjunto de nodos**, o un string, número o booleano.

| Sistema de archivos | XPath |
|---|---|
| Archivos dentro de directorios | Nodos dentro de nodos |
| Rutas respecto al directorio actual | Respecto al **nodo actual o de contexto** |
| \`*\` = cualquier archivo | \`*\` = cualquier nodo |
| Una ruta → un archivo | Una ruta → **uno o varios nodos** |

## Sintaxis abreviada (apréndetela)

| Expresión | Selecciona |
|---|---|
| \`X\` | Elementos \`X\` hijos del nodo actual |
| \`*\` | Todos los elementos hijo del nodo actual |
| \`text()\` | Nodos de texto hijos del nodo actual |
| \`@Y\` | El atributo \`Y\` |
| \`X[1]\` | El **primer** \`X\` entre sus hermanos del mismo nombre (índices desde 1) |
| \`X[last()]\` | El **último** \`X\` |
| \`*/X\` | Los \`X\` nietos (hijos de cualquier hijo) |
| \`X//Y\` | Los \`Y\` **descendientes** de un \`X\` (a cualquier profundidad) |
| \`//Y\` | Todos los \`Y\` del documento, desde la raíz |
| \`//Y/X\` | Los \`X\` hijos directos de cualquier \`Y\` |
| \`..\` | El padre |
| \`.\` | El nodo actual |
| \`//X[1][@Y='Z']\` | Los \`X\` que son primeros entre sus hermanos **y** tienen \`Y='Z'\` |

## Funciones más comunes

| Función | Ejemplo |
|---|---|
| \`count()\` | \`count(/biblioteca/libro)\` → número de libros |
| \`contains()\` | \`libro[contains(editorial, 'Planeta')]\` |
| \`starts-with()\` | \`libro[starts-with(@id, 'ISBN-978')]\` |
| \`substring()\` | \`substring(titulo, 1, 4)\` → 4 primeras letras |
| \`string-length()\` | \`string-length(autor)\` |
| \`last()\` | \`/biblioteca/libro[last()]\` → último libro |
| \`position()\` | \`/biblioteca/libro[position() = 2]\` → segundo libro |
| \`normalize-space()\` | Quita espacios sobrantes |
| \`not()\` | \`libro[not(anio > 2000)]\` |
| \`name()\` | \`name(/biblioteca/libro[1])\` → \`"libro"\` |
| \`number()\` | \`//libro[number(anio) < 1950]\` |

## Ejemplos con biblioteca.xml

\`<biblioteca>\` contiene \`<libro id="ISBN-…">\` con \`titulo\`, \`autor\`, \`editorial\`, \`anio\` e \`isbn\`.

| Qué se busca | Expresión |
|---|---|
| Libros de George Orwell | \`/biblioteca/libro[autor='George Orwell']\` |
| El libro más reciente | \`/biblioteca/libro[not(anio < //libro/anio)][last()]\` |
| \`id\` que empieza por un prefijo | \`/biblioteca/libro[starts-with(@id, 'ISBN-978-84-339')]\` |
| Antes de 1958 **y** editorial con «Planeta» | \`/biblioteca/libro[anio < 1958 and contains(editorial, 'Planeta')]\` |
| Últimos 6 caracteres del ISBN | \`libro[substring(isbn, string-length(isbn) - 5) = '5191-1']\` |
| Editorial del libro con «Gatsby» | \`//libro[contains(titulo, 'Gatsby')]/editorial\` |
| Hijos de cada libro | \`//libro/*\` |
| Todos los títulos | \`//titulo\` |

## XPath desde Python

| \`xml.etree.ElementTree\` (estándar) | \`lxml\` (hay que instalarla) |
|---|---|
| **Soporte limitado**: nombres (\`tag\`, \`./tag\`, \`tag/subtag\`), \`//*\`, \`./*\`, atributo (\`tag[@attr="v"]\`) y posición (\`tag[1]\`). | **XPath completo**. |
| **No** admite funciones (\`contains\`…), \`and\`/\`or\`, condiciones complejas, \`text()\` ni ejes (\`ancestor\`, \`preceding-sibling\`). | \`arbol.xpath('//titulo')\` |
| \`raiz.findall(expresion)\` | |

> Si el documento usa un **XML Schema con espacio de nombres**, en ElementTree el nombre lleva el prefijo: \`{http://www.uniovi.es}pizza\`.
`
  },
  {
    id: "t11",
    num: "T11",
    tema: "T11 · XSLT",
    titulo: "XSLT",
    resumen: "XSL y sus tres partes, cómo funciona una transformación, estructura de la hoja (stylesheet, output, template, apply-templates, value-of), sort, for-each, if, choose, construcción de elementos, variables y parámetros.",
    md: `## XSL: tres especificaciones del W3C

XML **no tiene semántica de presentación**. Dos soluciones: **XML + CSS** o **XML + XSL** (*eXtensible Stylesheet Language*).

| Parte | Qué hace |
|---|---|
| **XSLT** (*Transformations*) | **Convierte un XML a otra sintaxis**: otro XML, HTML, texto… |
| **XSL-FO** (*Formatting Objects*) | Especifica el **formato visual**; se usa sobre todo para generar **PDF** |
| **XPath** | Sintaxis (**no XML**) para **localizar partes** de un documento |

**CSS frente a XSL**:
- CSS sirve con HTML y con XML; XSL **solo con XML**.
- CSS **no transforma**; XSL **sí**.
- La sintaxis de CSS es propia; la de XSL **es XML**.

XSL está integrado en la arquitectura XML, es **mucho más potente que CSS** y es estándar del W3C (**XSLT 3.0, junio de 2017**).

> **Aviso importante**: **por seguridad, los navegadores actuales ya no aplican XSLT** a los XML (solo navegadores antiguos como Internet Explorer). Se usan **procesadores** u otras herramientas, como los plugins de Notepad++ o \`xsltproc\`.

## Cómo funciona

1. Hay una **transformación estructural** de la estructura de entrada a la de salida, y un **formato de salida** (HTML, CSV, PDF…).
2. **¿Por qué transformar?** XML está pensado para el **intercambio entre aplicaciones**; hace falta una **capa de presentación** para las personas (separa los datos de su presentación).
3. El procesador **recorre el árbol** del XML. Cuando un nodo **encaja** con una **plantilla** (patrón **XPath**), genera su resultado. **Lo que no encaja con ninguna plantilla no se modifica.**

\`\`\`mermaid
flowchart LR
  X[XML original] --> P[Procesador XSLT]
  S[Hoja XSL] --> P
  P --> H[HTML / texto / XML]
  P --> F[XML + FO] --> FO[Procesador XSL-FO] --> PDF[PDF]
\`\`\`

**Asociar la hoja al XML** (instrucción de procesamiento):

\`\`\`xml
<?xml-stylesheet type="text/xsl" href="poema.xsl"?>
<?xml-stylesheet type="text/css" href="poema.css"?>
\`\`\`

## Estructura de una hoja XSL

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html><body>
      <h1>Mi catálogo de CD's</h1>
      <ul><xsl:apply-templates/></ul>
    </body></html>
  </xsl:template>
  <xsl:template match="cd">
    <li><xsl:value-of select="title"/> - <xsl:value-of select="@pais"/></li>
  </xsl:template>
</xsl:stylesheet>
\`\`\`

**Tipos de elementos en la hoja**:
- **Elementos XSLT** (prefijo \`xsl:\`): las «palabras clave» del lenguaje, estándar.
- **LRE** (*Literal Result Elements*): como \`<html>\` o \`<li>\`, se **copian tal cual** a la salida.
- **De extensión**: no estándar, propios de un procesador concreto (no se usan).

**\`xsl:stylesheet\`**: elemento **raíz**, con \`version\` (1.0, 2.0 o 3.0) y \`xmlns:xsl\`.

**Elementos de nivel superior**: hijos **directos** de \`stylesheet\`, que **no se anidan**. Son \`output\`, \`template\`, \`include\`, \`import\`, \`strip-space\`, \`preserve-space\`, \`key\`, \`decimal-format\`, \`namespace-alias\`, \`attribute-set\`, \`variable\` y \`param\` (estos dos últimos también pueden ir dentro de una plantilla).

**\`xsl:output\`**:
- **\`method\`**: \`xml\`, \`html\` o \`text\`.
- \`encoding\`.
- \`omit-xml-declaration\`: \`yes\` o \`no\`.
- **\`indent\`**: \`yes\` o \`no\`.

**\`xsl:include\`** (plantillas externas), **\`strip-space\`** (elimina nodos que solo tienen espacios) y **\`preserve-space\`** (los mantiene).

## Plantillas y valores

- **\`xsl:template\`**: la **regla** básica. Tiene un **patrón** \`match\` (**XPath**, p. ej. **\`match="/"\` = todo el documento**) y una **acción**. También puede tener **\`name\`** para invocarla explícitamente con \`xsl:call-template\`. **Toda hoja necesita al menos una plantilla.**
- **\`xsl:apply-templates select="…"\`**: pide que se apliquen las plantillas a un conjunto de nodos; sin \`select\`, a **todos los hijos**. Permite un **tratamiento recursivo**.
- **\`xsl:value-of select="…"\`**: inserta el **valor** de un nodo:
  - \`"."\` es el nodo actual.
  - \`"@autor"\` es un atributo.
  - \`"catalogo/cd/titulo"\` es una ruta.
- **\`xsl:text\`**: texto literal (\`<xsl:text>, </xsl:text>\`). Con \`disable-output-escaping="yes"\` se genera \`<!DOCTYPE html>\`.

## Ordenar e iterar

\`\`\`xml
<xsl:for-each select="catalogo/cd">
  <xsl:sort select="artist" order="ascending" data-type="text"/>
  <tr><td><xsl:value-of select="title"/></td></tr>
</xsl:for-each>
\`\`\`

- **\`xsl:for-each select\`**: recorre **todos** los nodos seleccionados.
- **\`xsl:sort\`**: va **dentro** de \`for-each\` o \`apply-templates\`. Tiene \`select\`, **\`data-type\`** (\`text\` o \`number\`) y **\`order\`** (\`ascending\` o \`descending\`).

## Selección

- **\`xsl:if test="…"\`**: **no tiene \`else\`**. Operadores \`=\`, \`!=\`, \`>\`, \`>=\` y \`not()\`. Dentro del XML, **\`>\` y \`<\` se escriben \`&gt;\` y \`&lt;\`**: \`test="year &gt; 1990"\`.
  \`\`\`xml
  <xsl:value-of select="@name"/>
  <xsl:if test="not(position()=last())">, </xsl:if>   <!-- A, B, C, D sin coma final -->
  \`\`\`
- **\`xsl:choose\`** con **\`xsl:when test\`** (los «casos» de un CASE) y **\`xsl:otherwise\`** (caso por defecto):
  \`\`\`xml
  <xsl:choose>
    <xsl:when test="price &gt; 10"><td>*** <xsl:value-of select="artist"/></td></xsl:when>
    <xsl:otherwise><td><xsl:value-of select="artist"/></td></xsl:otherwise>
  </xsl:choose>
  \`\`\`

## Construir elementos y atributos

- **AVT** (*Attribute Value Templates*): \`{expresión}\` dentro de un atributo **se evalúa como un \`value-of\`**: \`order="{$orden}"\`. Para una llave literal, se escribe **doble** (\`{{\`).
- **\`xsl:element name="…"\`** construye un elemento; **\`xsl:attribute name="…"\`** le añade un atributo. Sirven para generar **XML a partir de XML**:

\`\`\`xml
<xsl:template match="//verso">
  <xsl:element name="elemento">
    <xsl:attribute name="{name()}"><xsl:value-of select="."/></xsl:attribute>
  </xsl:element>
</xsl:template>
<!-- <verso>verso1</verso>  →  <elemento verso="verso1"/> -->
\`\`\`

## Variables y parámetros

- **\`xsl:variable name select\`**: **no son verdaderas variables**, porque **no cambian de valor** (son más bien **constantes**). Solo «cambian» dentro de un \`for-each\`, en cada iteración.
  - En el **nivel superior** son **globales** (válidas también al importar la hoja); dentro de una plantilla son **locales** y **no conservan el valor** entre llamadas.
  - Se usan con **\`$nombre\`**.
  - El valor se da con \`select\` o con el **contenido** del elemento.
- **\`xsl:param\`**: **parámetros** de las plantillas (globales o locales), con un valor por defecto en \`select\`. Se usan con \`$nombre\`.
- **\`xsl:with-param\`**: **pasa un argumento** a una plantilla. Su nombre debe **coincidir con un \`xsl:param\`**. Se permite dentro de **\`apply-templates\`** y **\`call-template\`**.

\`\`\`xml
<xsl:param name="ordenadoPor" select="'artist'"/>
<xsl:param name="orden" select="'ascending'"/>
<xsl:sort select="*[name()=$ordenadoPor]" order="{$orden}"/>
\`\`\`

> **La idea clave**: el mismo XML con hojas distintas da salidas distintas (tabla, gráfico de barras, móvil, otro formato XML para otro sistema…). XSLT **separa los datos de su presentación**.
`
  },
  {
    id: "t12",
    num: "T12",
    tema: "T12 · Procesamiento de XML",
    titulo: "Procesamiento y generación de XML",
    resumen: "Qué es un parser y sus tipos, SAX frente a DOM y JAXP, procesamiento en C# (XmlReader, XmlDocument, LINQ to XML), Python (ElementTree), JavaScript (jQuery + AJAX), servicios web y generación de XML (KML desde NMEA, SVG).",
    md: `## Parsers XML

Un **parser** (procesador o analizador sintáctico) **procesa el XML y verifica que está bien formado (y/o es válido)**. Es la **herramienta principal** de cualquier aplicación que use XML: se incorpora a nuestras aplicaciones para manipular los documentos.

\`\`\`mermaid
flowchart LR
  X[Documento XML] --> P[Parser XML]
  D[DTD / XML Schema] -.-> P
  P --> A[Aplicación]
\`\`\`

| Parser **sin validación** | Parser **con validación** |
|---|---|
| Solo comprueba que esté **bien formado** | Además comprueba que sea **válido** (DTD o Schema) |

- Los **navegadores** traen el suyo (MSXML en Internet Explorer; **Expat**, escrito en C, en Mozilla).
- **SAX y DOM**: APIs **estandarizadas** con implementaciones en muchos lenguajes. Apache ofrece **Xerces** (SAX y DOM), Crimson (solo Java) y **Xalan** (XSL). En Java están los paquetes \`org.xml.sax\` y \`org.w3c.dom\`. **Lo que no está estandarizado es cómo crear las instancias** de los parsers.
- **JAXP** (*Java API for XML Processing*, en J2SE desde la 1.4): API para SAX, DOM y transformaciones XSL, con **factorías** para crear parsers y transformadores de forma **portable**.

> **SAX frente a DOM** (idea general): **SAX** recorre el documento **secuencialmente, por eventos**, sin cargarlo entero (rápido, poca memoria, solo hacia delante). **DOM** carga **el árbol completo en memoria** y permite navegar y modificar libremente. En C#, \`XmlReader\` sigue el estilo SAX y \`XmlDocument\` el estilo DOM.

## C#: tres alternativas

### \`XmlReader\` (y \`XmlWriter\`)

- **Acceso rápido**, **sin caché**, **solo hacia delante**.
- Pasos:
  1. Crear: \`XmlReader.Create(archivo)\`.
  2. Recorrer con \`while (xml.Read())\`.
  3. Atributos con \`HasAttributes\` y \`MoveToNextAttribute()\`.
  4. Procesar según **\`NodeType\`**.

| \`XmlNodeType\` | Ejemplo |
|---|---|
| \`Element\` | \`<libro isbn="…">\` |
| \`EndElement\` | \`</libro>\` |
| \`Text\` | \`El Aleph\` |
| \`XmlDeclaration\` | \`<?xml version="1.0"?>\` |
| \`ProcessingInstruction\` | \`<?xml-stylesheet …?>\` |
| \`Comment\` | \`<!-- … -->\` |

\`\`\`cs
XmlReader xml = XmlReader.Create(nombreArchivoXML);
while (xml.Read()) {
    switch (xml.NodeType) {
        case XmlNodeType.Element:
            Console.WriteLine("Element.Name: {0}", xml.Name);
            if (xml.HasAttributes)
                while (xml.MoveToNextAttribute())
                    Console.WriteLine(" {0}={1}", xml.Name, xml.Value);
            break;
        case XmlNodeType.Text:
            Console.WriteLine("Text.Value: {0}", xml.Value);
            break;
    }
}
\`\`\`

### \`XmlDocument\` (DOM)

- Representa el documento como **árbol DOM** en memoria, que se puede **consultar y modificar**.
- Métodos: \`Load()\`, **\`GetElementsByTagName()\`** (devuelve una \`XmlNodeList\` de \`XmlNode\`), \`AppendChild()\`, \`CreateNode()\`, \`RemoveChild()\`, \`Save()\`.

> **Pregunta típica**: con \`<uno><dos><tres>Valor 1</tres></dos><tres>Valor 2</tres></uno>\`, \`GetElementsByTagName("tres")[0].Name\` es **\`tres\`**, y el texto **\`Valor 1\`** está en **\`[0].FirstChild.Value\`**: el texto es un **nodo hijo** del elemento. El \`Value\` de un elemento está vacío.

### LINQ to XML

- **LINQ** (*Language-Integrated Query*, Visual Studio 2008) añade **consultas** a la sintaxis de C# y Visual Basic. **LINQ to XML** es una interfaz XML **en memoria**: **consultar, modificar y crear** documentos (y guardarlos).
- **Diferente de DOM**: modelo de objetos **más ligero y fácil** (\`XDocument\`, **\`XElement\`**, \`XAttribute\`) que aprovecha la potencia de .NET.

\`\`\`cs
XElement libros = XElement.Load("libros.xml");
var titulos = from l in libros.Elements("libro")
              where (string) l.Element("idioma") == "Inglés"
              select (string) l.Element("titulo");
\`\`\`

## Python: \`xml.etree.ElementTree\`

\`\`\`python
import xml.etree.ElementTree as ET
arbol = ET.parse(archivoXML)          # IOError si no existe, ET.ParseError si está mal formado
raiz = arbol.getroot()
print(raiz.tag, raiz.text, raiz.attrib)
for hijo in raiz.findall('.//'):      # expresión XPath: todos los descendientes
    print(hijo.tag, hijo.text, hijo.attrib)
\`\`\`

Las propiedades clave son **\`tag\`** (nombre), **\`text\`** (contenido) y **\`attrib\`** (diccionario de atributos).

## JavaScript: jQuery + AJAX

JavaScript se ejecuta en el **cliente** (el navegador trae el intérprete). Puede **cargar un XML del servidor** con AJAX y extraer datos con selectores jQuery:

\`\`\`js
$.ajax({
  dataType: "xml", url: "Oviedo.xml", method: "GET",
  success: function (datos) {
    var ciudad = $('city', datos).attr("name");       // atributo
    var pais   = $('country', datos).text();          // texto
    var total  = $('*', datos).length;                // nº de elementos
    var str    = new XMLSerializer().serializeToString(datos);
  },
  error: function () { $("h3").html("No se pudo cargar el XML"); }
});
\`\`\`

**Servicios web** como **OpenWeatherMap** devuelven el tiempo en **XML o JSON**, y se consumen igual (\`mode=xml\`).

## Generación de XML

El resultado de muchas aplicaciones es un **archivo XML** que sirve de **entrada a otra**: es otra forma de transformar.

- **De NMEA a KML**: algunas cámaras **Nikon** con GPS guardan un \`.LOG\` con frases **NMEA** (\`$GPGGA\` con hora, posición, altitud y satélites; \`$GPRMC\` con validez, velocidad en nudos, rumbo y fecha) en **WGS84**.
  - Un script Python **trocea** cada línea (\`split(',')\`).
  - Convierte las coordenadas: **grados + minutos/60**, con signo negativo para **S** y **W**.
  - Escribe un **KML**: \`<kml xmlns="http://www.opengis.net/kml/2.2">\` → \`Document\` → \`Placemark\` → **\`LineString\`** con \`<coordinates>lon,lat,alt</coordinates>\`, \`extrude\`, \`tessellate\`, \`altitudeMode\`, y un \`Style\`/\`LineStyle\` con color y anchura. Se ve en **Google Earth**.
- **Generación directa** con clases Python sobre **ElementTree**:
  - **\`Kml\`**: \`addPlacemark\`, \`addLineString\`, \`escribir\`.
  - **\`Svg\`**: raíz \`ET.Element('svg', xmlns=…)\` y \`ET.SubElement(raiz, 'rect' | 'circle' | 'line' | 'polyline' | 'text', …)\`.
  - Al final: \`ET.ElementTree(raiz).write(archivo, encoding="UTF-8", xml_declaration=True)\`.

> **Ojo con el orden de las coordenadas**: en KML se escriben **longitud, latitud, altitud**, no al revés.
`
  },
  {
    id: "s1-2",
    num: "S1-2",
    tema: "S1-2 · Usabilidad",
    titulo: "Usabilidad en la Web (seminarios 1 y 2)",
    resumen: "UX y usabilidad, atributos de Krug, sus tres normas (No me hagas pensar, clics mecánicos, quitar palabras), diseño de la navegación y de la página principal.",
    md: `## Conceptos

- **Experiencia de usuario (UX)**: el conjunto de factores de la interacción del usuario con un sistema, **considerados de forma integral**. Depende de la funcionalidad y utilidad, el hardware y el software, la **usabilidad**, el diseño de interacción, la **accesibilidad**, el diseño visual, los contenidos, la navegación y búsqueda, la eficacia y eficiencia, las **emociones y sentimientos**, la imagen de marca y la confianza.
- **Sistema usable = fácil de aprender + fácil de utilizar.** Es mucho más que colores y fuentes: incluye el **diseño de diálogos**, el **enlace cognitivo** usuario-sistema, la **calidad de la documentación** y las **metáforas**.
- **RAE**: «facilidad con que un usuario puede utilizar una herramienta fabricada por otras personas para alcanzar un objetivo».
- **Familiaridad**: correlación entre lo que sabe el usuario y lo que exige el sistema nuevo. Se facilita con **metáforas** del mundo real (los **iconos** son metáforas gráficas reducidas; Word imita la máquina de escribir). **Si no hay metáforas, hay que hacer más pruebas de usabilidad.**
- Ejemplo de mala usabilidad fuera de la informática: un mueble cuyo tirador parece abrir un cajón que en realidad se abre por otro sitio.

### Atributos de la usabilidad (Steve Krug)

| Atributo | Pregunta |
|---|---|
| **Útil** | ¿Hace algo que la gente necesita? |
| **Comprensible** | ¿Entienden lo que están haciendo? |
| **Recordable** | ¿No tienen que volver a aprender la tarea cada vez? |
| **Eficaz** | ¿Consiguen hacer la tarea? |
| **Eficiente** | ¿Con un tiempo y esfuerzo razonables? |
| **Deseable** | ¿Les gusta y lo quieren? |
| **Delicioso** | ¿Les resulta agradable, incluso divertido? |

## Las tres normas de Krug

### 1.ª No me hagas pensar (la fundamental)

La página debe ser **obvia, evidente, clara y fácil de entender** sin esfuerzo. Hay que evitar interrogantes: ¿dónde estoy?, ¿por dónde empiezo?, ¿qué es lo más importante?, ¿por qué se llama así?, ¿puedo hacer clic aquí?

**Qué nos hace pensar**: nombres ingeniosos, propios de la empresa o técnicos («Rama de trabajo» frente a «Ofertas de trabajo») y no saber **dónde se puede hacer clic**.

**Por qué importa**: «la competencia está a un clic». La gente pasa en nuestras páginas mucho menos tiempo del que creemos.

**Cómo usamos la Web realmente**:
- **No leemos, hojeamos**: como una valla publicitaria a 100 km/h. Vamos con prisa, sabemos que hay mucho irrelevante y estamos acostumbrados. Nos fijamos en palabras de la tarea, de nuestros intereses o «gatillo» (gratis, oferta, nuestro nombre).
- **No tomamos decisiones óptimas**: elegimos **la primera opción razonable** (prisa, errar cuesta poco, sopesar no garantiza acertar, adivinar es más divertido).
- **No averiguamos cómo funciona: nos las arreglamos**. Nadie lee instrucciones. Aun así, es mejor que entiendan el sitio: encuentran más, ven toda la oferta, se les guía mejor y vuelven.

**Diseñar como vallas publicitarias**:
1. **Jerarquía visual clara**: lo más importante, más prominente (tamaño, negrita, color, arriba); lo relacionado lógicamente, relacionado visualmente; anidar visualmente lo que forma parte de algo.
2. **Aprovechar las convenciones** (carrito de la compra). Solo innovar si lo nuevo es tan claro que no requiere aprendizaje o el valor añadido compensa.
3. **Dividir la página en zonas** bien definidas: el usuario decide enseguida qué mirar e ignora el resto.
4. **Dejar claro dónde se puede hacer clic**.
5. **Minimizar el ruido**.

### 2.ª No importa el número de clics si cada elección es mecánica e inequívoca

> **Regla de oro**: tres clics mecánicos e inequívocos equivalen a un clic que requiere reflexión.

Importa la **dificultad** de cada elección, no el número de clics (las normas tipo «máximo 3 clics» no tienen sentido).

### 3.ª Elimina la mitad de las palabras de cada página y luego la mitad de lo que quede

Reduce el ruido, realza lo útil y acorta las páginas (más contenido sin desplazarse). Hay que quitar:
- **El discurso innecesario** («Bienvenido a…», autoelogios, «bla, bla, bla»).
- **Las instrucciones**: nadie las lee. Mejor que todo se explique solo; si hacen falta, al mínimo. (Ejemplo del cuestionario: de 103 a 43 palabras.)

**Estilo de texto**: dos o tres niveles de títulos (\`<h1>\`, \`<h2>\`; ayuda a los lectores de pantalla), títulos significativos, listas, párrafos cortos y resaltado. Para hipertexto: visión general con enlaces a lo específico y **lo más importante al principio**.

## Diseño de la navegación (seminario 2)

No se vuelve a un sitio en el que no encontramos lo que buscamos. Como en un centro comercial, primero decidimos si **preguntar (buscar)** o **indagar (navegar)**.

**Diferencias con el mundo físico**: no hay **sensación de escala** (¿cuántas páginas tiene?), ni de **dirección**, y es fácil **perder la ubicación**. Por eso son tan importantes los **favoritos**, el **botón Atrás** (30–40 % de los clics) y la **página principal**.

**Para qué sirve la navegación**: encontrar lo que buscamos, decir **dónde estamos**, mostrar qué hay en el sitio, enseñar a usarlo y **generar confianza** (clave en comercio electrónico).

### Convenciones de la navegación

- **Navegación constante (global)**: en todas las páginas (salvo quizá la principal y los formularios), **siempre en el mismo lugar y con la misma apariencia**. Elementos: **identificación del sitio**, **enlace a la página principal**, **secciones**, **búsqueda** y **utilidades**.
- **Identificación del sitio**: visible en todas las páginas, **arriba a la izquierda** (a la derecha en idiomas que se leen de derecha a izquierda, o en el centro por multiculturalidad), con aspecto de logotipo.
- **Secciones**: navegación principal (nivel superior); puede incluir las subsecciones de la actual.
- **Utilidades**: ayuda, mapa del sitio, carrito, «acerca de», contacto… Algo **menos prominentes** que las secciones; solo **4 o 5** en la navegación global.
- **Página principal (Home)**: el **identificador del sitio lleva a ella**; conviene además un enlace «Inicio» en todas partes, salvo en la propia principal.
- **Búsqueda**: en todas las páginas. Etiqueta **«Buscar»** (no «encontrar rápidamente»), sin instrucciones; opciones avanzadas mejor en la página de resultados.
- **Niveles inferiores**: a partir del segundo nivel la navegación se deteriora; hay que diseñar ejemplos de todos los niveles **antes** de decidir colores de la portada.
- **Nombre de cada página**: en el lugar adecuado, **prominente**, enmarcando el contenido propio, y **coincidiendo con lo que se pulsó**.
- **«Usted está aquí»**: resaltar la opción actual con más de una distinción visual (color + negrita…).
- **Migas (*breadcrumbs*)**: camino desde la principal; útiles en sitios profundos. **Arriba del todo**, separadas con \`>\`, letra pequeña, **último término en negrita**; **no sustituyen** al nombre de la página.
- **Pestañas o solapas**: claras, difíciles de perder y sugieren un espacio físico. Requisitos: bien dibujadas, carga rápida, la activa **delante, de otro color y conectada** con el contenido; una seleccionada al entrar. No escalan bien con muchas.

**Prueba del maletero**: en cualquier página deberías poder decir qué sitio es, qué página es, cuáles son las secciones principales, qué opciones tienes en este nivel, dónde estás y cómo buscar.

## Diseño de la página principal

Debe responder **de un vistazo y sin ambigüedad**: **qué es esto, qué puedo hacer aquí, qué hay aquí y por qué estar aquí y no en otro sitio**. Lo primero que se suele sacrificar, «qué es el sitio», es justo lo que no se debe quitar.

Contiene identidad y misión, jerarquía del sitio, búsqueda, novedades, promociones, accesos rápidos, registro/login… y conviene que lo esencial esté **por encima del pliegue** (lo visible sin desplazarse, término de los periódicos).

- **Tagline**: frase **bajo o junto al identificador** que caracteriza a todo el sitio. Clara, informativa, **de 6 a 8 palabras**; no es un lema («Está en buenas manos»). Los sitios muy conocidos pueden prescindir de ella.
- **Aviso de bienvenida**: breve descripción en un bloque destacado visible sin desplazarse (que no parezca un anuncio).
- **¿Por dónde empiezo?**: debe verse dónde empezar para **buscar**, **navegar** o ver lo mejor. Los puntos de entrada deben parecerlo.
- **Navegación de la portada**: puede ser distinta (descripciones de secciones, otra orientación, más espacio para la identidad), pero con los **mismos nombres, orden y señales visuales** que el resto.
- **Rollovers/carruseles (obsoletos)**: ahorran espacio pero hay que buscarlos, solo se ve uno a la vez, no se pueden comparar y «son inquietos».
- **Menús desplegables**: ahorran espacio pero no llaman la atención y son difíciles de revisar. Útiles en **listas alfabéticas de nombres conocidos** (países, ciudades).
- **Promociones alternas**: mejor tres grandes promociones rotando (cada una enlaza a las otras) que tres pequeñas fijas.

**Detalles que arruinan la portada**: poner un **banner** (empuja todo bajo el pliegue y carga lento), **promocionarlo todo**, dejar que los **intereses de negocio** dirijan el diseño y **pedir datos del usuario** antes de tiempo (peor caso: registrarse para poder navegar). En la Web, **«ver antes de comprar»**.

**Evaluación**: test en el Campus y preguntas en los exámenes, también sobre *No me hagas pensar* (Steve Krug, 3.ª ed., Anaya, 2014).
`
  },
  {
    id: "s3",
    num: "S3",
    tema: "S3 · Adaptabilidad",
    titulo: "Adaptabilidad en la Web",
    resumen: "Diseño web adaptable (responsive): viewport, imágenes flexibles, diseños fluidos, mobile first, breakpoints, media queries, frameworks, herramientas y usabilidad en móviles.",
    md: `## Qué es

El **diseño web adaptable** (*Responsive Web Design*) hace que **una misma aplicación web se adapte automáticamente** a distintos dispositivos y tamaños de pantalla, con una buena experiencia sea cual sea el medio. Es una aplicación práctica de la **usabilidad y la UX**.

| Ventajas para los usuarios | Para desarrolladores y organizaciones |
|---|---|
| Mejor experiencia en cualquier dispositivo | **Un único sitio** para todos los dispositivos |
| Más legible y fácil de navegar | Menos mantenimiento |
| Interacción cómoda en pantallas táctiles | Más alcance y accesibilidad |

## Evolución

- **Web de escritorio (hasta mediados de los 2000)**: un único dispositivo, resoluciones homogéneas (640×480, 800×600), **ancho fijo**, teclado y ratón.
- **Revolución móvil (desde 2007)**: **2007 iPhone**, **2008 Android**, **2010 iPad**. Gran diversidad de pantallas, uso en cualquier lugar y **navegación táctil**.

## Técnicas fundamentales

### Viewport

Es el **área visible** de la página en el dispositivo.

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
\`\`\`

\`width=device-width\` usa el ancho real del dispositivo; \`initial-scale=1.0\` evita que la página aparezca ampliada o reducida al principio.

### Imágenes y contenido flexibles

Una imagen flexible **nunca debe ser más ancha que su contenedor**. Importa más el ancho que el alto (\`height: auto\`).

| \`width: 100%\` | \`max-width: 100%\` |
|---|---|
| Ocupa siempre el 100 % del contenedor: **se amplía** y puede deformarse (imagen de 300px en contenedor de 500px → 500px). | Como mucho el 100 %: **nunca se amplía** por encima de su tamaño (300px en 500px → 300px; en 250px → 250px). |

- **\`<picture>\`** con varios \`<source media="(max-width: 600px)" srcset="…">\` y un \`<img>\` final: distintas versiones de la imagen según la pantalla.
- **Vídeo**: mismas reglas que las imágenes. **Audio**: los controles tienen tamaño casi fijo; se limita el ancho (\`max-width: 600px\`).

### Diseños fluidos

Usan **unidades relativas** en vez de fijas:

| Unidad | Relativa a |
|---|---|
| \`%\` | El contenedor |
| \`em\` | La fuente del **padre** |
| \`rem\` | La fuente de la **raíz** (más predecible: evita escalados encadenados) |
| \`vw\` / \`vh\` | El ancho / alto de la ventana (*viewport*) |

Y los sistemas modernos de CSS: **Flexbox** (una dimensión) y **Grid** (dos dimensiones), que se adaptan solos al espacio.

### Mobile first

Diseñar **primero para el móvil** y ampliar para pantallas mayores. Obliga a **priorizar lo esencial** y facilita escalar. Es la estrategia predominante.

### Breakpoints y media queries

- **Breakpoints**: umbrales donde la interfaz se reorganiza. Por ejemplo: móvil por debajo de **768px**, tableta entre **768 y 1024px** y escritorio por encima de **1024px**.
- **Media queries**: aplican CSS según condiciones (ancho, alto, **orientación**, tipo de dispositivo). Implementan los breakpoints: \`@media (min-width: 768px) { nav { flex-direction: row; } }\`.
- Con Flexbox y Grid hacen falta menos, pero siguen siendo necesarias para cambiar el número de columnas, la posición de elementos, el tamaño de letra, mostrar u ocultar contenido o cambiar menús.

### Frameworks

**No son técnicas**: **implementan** las técnicas y facilitan usarlas. Bootstrap, Tailwind CSS, Foundation, Bulma, React, Angular, Vue. Ventajas: desarrollo rápido, componentes reutilizables, diseños adaptables ya hechos, compatibilidad.

**W3C**: *Mobile Web Best Practices 1.0* (29/07/2008) y estándares para aplicaciones web móviles (2020), dentro de su iniciativa de Web móvil.

## Herramientas de comprobación

- **Integradas**: Chrome DevTools (F12 → icono de dispositivos), Firefox (F12 → *Responsive Design Mode*); Edge y Opera usan las de Chrome.
- **En línea**: **BrowserStack** (dispositivos reales), **Screenfly** (simula tamaños).
- **Extensiones**: Window Resizer, Responsive Viewer.
- El validador móvil del W3C está **suspendido**.

## Usabilidad en dispositivos móviles

**Los mismos principios** que la usabilidad general, pero:

- **Menos espacio** en pantalla.
- Los usuarios **se mueven más rápido** y **leen todavía menos**.
- **Más limitaciones** en la interfaz; hay que compensar con buenas experiencias.
- Por falta de espacio, los sitios móviles son **más largos y profundos**: más clics y desplazamiento.
- Carga **más lenta** (ancho de banda): probar la carga de código e imágenes.
- Los **navegadores móviles** son versiones adaptadas: comprobar HTML, CSS y JavaScript.

Tendencia actual: mostrar **lo mismo que en escritorio, adaptado** (antes se hacía una versión reducida, priorizando lo más usado). Lo mejor: **probar** en distintos dispositivos, sistemas operativos y navegadores.

**Evaluación**: test en el Campus y preguntas en los exámenes (también sobre el libro de Steve Krug).
`
  },
  {
    id: "s4",
    num: "S4",
    tema: "S4 · Accesibilidad",
    titulo: "Accesibilidad en la Web",
    resumen: "Diseño universal y sus 7 principios, tipos de discapacidades (visuales, auditivas, motoras y cognitivas) con sus barreras y soluciones, normativa (AENOR/UNE, leyes españolas y europeas, WCAG de WAI, ISO 40500) y herramientas de comprobación.",
    md: `## Idea de partida

- Las personas **somos diferentes**, y las interfaces deben **acomodarse a esas diferencias** (**usabilidad universal**). Hay que evitar diseñar para un grupo concreto y crear **barreras innecesarias**.
- Cuando una diferencia individual **supera un límite más o menos arbitrario**, se llama **discapacidad**. Muchas de sus características están presentes **en mayor o menor grado en cualquiera** (como la ceguera al color), así que las recomendaciones **benefician a todos**.
- **La Web debe ser accesible para todas las personas.**

## Diseño universal

**Diseñar productos usables por el rango más amplio de personas, en el rango más amplio de situaciones, y que sean comercialmente practicables.** La Web debe tener diseño universal.

**Por qué importa**:
- En un grupo de unas 30 personas, las diferencias individuales pueden llegar a un **factor de 20** [Egan, 1988].
- Según Microsoft (2000), **1 de cada 5** estadounidenses tiene alguna necesidad especial.
- Hay **leyes** que obligan a la administración pública y a sus proveedores.
- La Web puede **paliar las barreras de movilidad** si el software es fácil de usar.

**Los 7 principios**:

| # | Principio | Idea |
|---|---|---|
| 1 | **Uso equitativo** | Usable y a precio razonable para personas con distintas habilidades |
| 2 | **Uso flexible** | Se acomoda a distintos gustos y habilidades |
| 3 | **Uso simple e intuitivo** | Fácil de entender sea cual sea la experiencia, el conocimiento o la concentración |
| 4 | **Información perceptible** | Comunica bien sean cuales sean las condiciones ambientales o sensoriales |
| 5 | **Tolerancia al error** | Minimiza accidentes y consecuencias de acciones no previstas |
| 6 | **Mínimo esfuerzo físico** | Uso eficiente y cómodo, con poca fatiga |
| 7 | **Tamaño y espacio** para acercarse y usarlo | Espacio adecuado para la aproximación, el alcance y el uso |

## Tipos de discapacidades

Se clasifican según los **sentidos** y la **capacidad de aprender**: **visuales** (ceguera al color, visión reducida, ceguera), **auditivas**, **motoras** y **cognitivas**.

### Ceguera al color (daltonismo)

- El ojo tiene **bastones** y **conos**. Los conos (rojo, verde y azul) son los del color, y el daltonismo se debe a que **falta algún tipo de cono**.
- Afecta al **8 % de los hombres** y al **0,5 % de las mujeres**.
- Tipos:
  - **Protanopia**: sin sensibilidad al **rojo**.
  - **Deuteranopia**: no distingue **verde y rojo**.
  - **Tritanopia**: sin sensibilidad al **azul**.
- **Barreras**: texto con **poco contraste** con el fondo; color usado como **único** medio para resaltar.
- **Soluciones**:
  - **Reforzar con etiquetas**, iconos o formas (el ejemplo del semáforo con «Adelante», «Ayuda» y «Salir»).
  - En los mensajes de **éxito o error**, no basta el verde o el rojo.
  - **Campos obligatorios** con **asterisco** o icono, no solo con color.
  - En **gráficos**, **tramas, texturas y texto**.
  - **Hojas de estilo correctoras** del usuario.

> **Conclusión clave**: **no codificar ninguna conducta importante únicamente mediante colores.**

### Visión reducida

- **Barreras**:
  - **Poco contraste** que no se puede cambiar con hojas de estilo.
  - Páginas difíciles de navegar **al ampliarlas** (se pierde el contexto).
  - **Tamaños de letra absolutos**.
- **Soluciones**: monitores grandes, **teclados de baja visión** y **ampliadores de pantalla** (suelen mostrar dos vistas coordinadas; los traen Windows, Linux y Mac).

### Ceguera

- Se **cambia de canal**: **voz sintetizada** y **líneas braille** actualizables. Toda la información pasa a ser **verbal**, y lo gráfico necesita **descripciones textuales**.
- **Barreras**:
  - **Vídeo sin descripción** ni alternativa.
  - **Imágenes sin texto alternativo** (o con uno que no corresponde).
  - **Formularios** mal etiquetados o sin secuencia lógica.
  - **iframes** sin alternativa ni nombre significativo.
  - **Tablas usadas para maquetar**.
  - Aplicaciones con **JavaScript y AJAX**.
  - **CAPTCHA** sin alternativa (por ejemplo, por sonido).
- **Soluciones**:
  - **Lectores de pantalla** (p. ej. **JAWS**) con voz o braille.
  - **Navegadores de texto** y **navegadores de voz**.
  - **Todo debe poder usarse con teclado**, ya que el ratón les sirve de poco o nada.

### Auditivas

- Tienen **menos problemas**, porque las interfaces son sobre todo **visuales**. **Cuidado con los avisos solo sonoros** (pueden no advertir un riesgo).
- **Lengua de signos**:
  - Quien la usa desde su nacimiento puede tener un **vocabulario escrito reducido**.
  - Según el tema, no es una lengua «auténtica» sino un código mnemotécnico, **no está normalizada**: **cambia según el país**, incluso con el mismo idioma.
  - Es independiente de la lengua oral.
  - Hay que **cuidar el vocabulario**.
- **Barreras**: páginas **llenas de texto sin imágenes** de apoyo; **falta de transcripciones** del audio.
- **Soluciones**: **subtitular** el audio; **SWML** (*SignWriting Markup Language*, basado en XML).

### Motoras

- **Problemas**: mover el puntero, **pulsar dos teclas a la vez**, mantener una tecla pulsada. En el caso extremo, no poder usar ni teclado ni ratón (se usa la voz u otras partes del cuerpo).
- **Barreras**: **sin alternativa de teclado** a las órdenes del ratón; páginas con **tiempo de respuesta limitado**.
- **Soluciones**: ratones y teclados especializados, **reconocimiento de voz**, **seguimiento ocular**, **acceso por teclado a todo** y programas que **filtran pulsaciones** (repeticiones, errores).

### Cognitivas

- El ordenador ya es necesario **para todo tipo de personas**, y se suma el **envejecimiento** de la población y las enfermedades degenerativas.
- **Recomendaciones**: **sencillez** y **evaluar con las personas apropiadas**; ampliación de pantalla; **iconos y enlaces grandes** (temblor de manos).
- **Síndrome de Down**, problemas por tipo de memoria y habilidad:

| Área | Problemas |
|---|---|
| **Memoria de trabajo (corto plazo)** | Formularios (**olvidan pulsar Enviar** o terminarlos), no cierran ventanas, les cuesta **decidir entre opciones**, olvidan las páginas visitadas, **la navegación les fatiga** |
| **Memoria a largo plazo** | **Iconos, metáforas y abstracciones**; distintos dispositivos; **actualizaciones**; recordar muchos términos; transferir lo aprendido a programas parecidos |
| **Memoria verbal** | Comprender el lenguaje hablado, los **sintetizadores de voz** y los **asistentes** (Siri, Cortana, OK Google, Alexa) |
| **Habilidad visoespacial** | **Encontrar elementos** en la página, elegir caminos, **cierre gestáltico** |
| **Aprendizaje asociativo** | Abstracción de iconos y emoticonos, que hay que **completar con texto** |
| **Memoria implícita** | Hábitos, respuesta motora, **ritmo de aprendizaje**, aislamiento |
| **Lenguaje** | **Comandos de voz** |

## Comprobación: cómo evaluar

1. **Lo mejor**: que **personas con discapacidad evalúen** nuestras interfaces.
2. En su defecto: **listas de recomendaciones** (las de los sistemas operativos, AENOR, WAI) y pruebas propias:
   - Manejar la interfaz **solo con teclado**.
   - Probar los **ampliadores** del sistema operativo.
   - **Cambiar los tipos de letra**.

## Normativa

### AENOR (España)

- **UNE 139801**: **hardware** (CPU, periféricos, teclado, ratón, pantalla).
  - Periféricos **independientes** y reemplazables, que no exijan fuerza.
  - Mostrar en pantalla la información **sonora**.
  - Altavoces regulables y cercanos.
  - Controles accesibles y **consistentes**.
- **UNE 139802**: **software** (sistema operativo, aplicaciones e Internet).
  - Los **mensajes permanecen** hasta que el usuario quiera, siempre en la **misma zona**.
  - Datos legibles por **lectores de pantalla**.
  - **Redundancia de canal**: color + texto, color + forma; entrada por ratón, voz o teclado.
  - **Atajos de teclado** en los menús.
- **UNE 139803** (contenidos web) ha evolucionado así:

| Norma | Basada en |
|---|---|
| 139803:**2004** | **WCAG 1.0** |
| 139803:**2012** | **WCAG 2.0** |
| UNE-EN **301549:2019** | **WCAG 2.1** |
| **UNE-EN 301549:2022** (referencia actual) | **WCAG 2.1** |

- **A quién obliga**:
  - **Administraciones** y webs financiadas con dinero público (**RD 1112/2018**).
  - Gestores de **servicios públicos** (educativos, sanitarios, sociales).
  - Empresas de **más de 100 trabajadores o más de 6 M€** de «especial trascendencia económica»: banca, seguros, ***utilities*** (agua, gas, luz), agencias de viajes, transporte…

### Leyes españolas y europeas

- **Ley 56/2007** (Medidas de Impulso de la Sociedad de la Información): desde el **31/12/2008**, las webs de las administraciones deben cumplir al menos el **nivel medio (AA)**.
  - La obligación alcanza a las webs **financiadas** con dinero público, los **centros educativos**, universitarios y centros privados con financiación pública, y las **grandes empresas** de servicios al público.
  - Las administraciones deben **informar de su nivel de accesibilidad** y ofrecer un **sistema de contacto** para quejas y sugerencias.
  - Los incumplimientos tienen **sanciones**.
- **RD 1494/2007**: exige las prioridades **1 y 2** de la norma UNE (niveles **A y AA**).
- **Directiva (UE) 2016/2102**: accesibilidad de webs y **apps móviles del sector público** (estatal, regional, local, universidades, hospitales, bibliotecas, tribunales…). **Todas las apps antes del 23/06/2021.** En España se traspuso con el **RD 1112/2018**, la referencia principal actual junto con la UNE-EN 301549.
- **Guía de accesibilidad de apps** (Ministerio de Hacienda y Función Pública, 2017) y el **Observatorio de Accesibilidad Web**.

### WAI y WCAG (W3C)

**WAI** (*Web Accessibility Initiative*): la iniciativa del W3C. Se ocupa de que las tecnologías web permitan la accesibilidad, de **pautas**, de **herramientas** de evaluación, de difusión y de coordinar la investigación.

| Versión | Fecha | Claves |
|---|---|---|
| **WCAG 1.0** | 05/1999 (**obsoletas**, retiradas en 2021) | **14 pautas** con puntos de **prioridad 1, 2 y 3** → niveles **A** (todos los de P1), **AA** (P1 + P2) y **AAA** (P1 + P2 + P3). El W3C **no verifica** el uso de los logos |
| **WCAG 2.0** | 12/2008 | **4 principios** → **12 pautas** (no verificables) → **criterios de éxito** verificables (A, AA, AAA) → **técnicas** (suficientes y aconsejables) |
| **WCAG 2.1** | 06/2018 | **13 pautas** |
| **WCAG 2.2** | 12/2024 (según el tema) | La más reciente: **áreas de clic más grandes**, mejoras en la **autenticación** |
| **WCAG 3** | En desarrollo (*Working Draft*) | |

**Los 4 principios (POUR)**: **Perceptible**, **Operable**, **Comprensible** y **Robusto**.

**Pautas de WCAG 1.0**:
1. Alternativas al contenido sonoro y visual.
2. No basarse solo en el color.
3. Marcado y hojas de estilo bien usados.
4. Identificar el idioma.
5. Tablas que se transformen bien.
6. Nuevas tecnologías que se transformen bien.
7. Control de los contenidos que cambian con el tiempo.
8. Accesibilidad de las interfaces incrustadas.
9. Independencia del dispositivo.
10. Soluciones provisionales.
11. Usar tecnologías y pautas del W3C.
12. Información de contexto y orientación.
13. Navegación clara.
14. Documentos claros y sencillos.

**ISO/IEC 40500**: estandarización de las **WCAG** por ISO (el tema la asocia a la 2.2).

> **Resumen normativo**: en España, las **administraciones públicas y las grandes empresas** deben cumplir el **nivel AA**. Si no se cumplen las normas, **hay sanciones**.

## Herramientas de comprobación

| Tipo | Herramientas |
|---|---|
| **Analizadores automáticos** de HTML y CSS | **TAW** (WCAG 1.0 y 2.x; resultados **automáticos** y **manuales** que debe revisar un experto; no analiza el JavaScript), **AChecker** (problemas conocidos, posibles y potenciales; valida HTML y CSS), **WAVE** (errores, alertas, estructura, **ARIA**, contraste), Observatorio de Accesibilidad |
| **Navegadores de solo texto** | **Lynx**, **ELinks** |
| **Contraste de colores** | **Colour Contrast Analyser** (simula protanopia, deuteranopia y tritanopia), Color Tester, WebAIM Contrast Checker, Color Oracle |

> El seminario se evalúa con preguntas en los exámenes y en tests del Campus sobre los seminarios y el libro de **Steve Krug, *No me hagas pensar***.
`
  },
  {
    id: "t13",
    num: "T13",
    tema: "T13 · Computación en la Web",
    titulo: "Computación en la Web",
    resumen: "Sitios estáticos y dinámicos, computación en cliente y servidor, TCP/IP, HTTP (métodos, cabeceras, códigos, sin estado), HTTPS y computación con object/embed y script.",
    md: `## Sitios estáticos y dinámicos

| Estáticos | Dinámicos |
|---|---|
| La Web de 1989: **solo HTML**. | La información **se genera al pedirla** y puede cambiar según quién o cuándo (noticias, el tiempo). |
| La información **no cambia** desde que se crea; solo enlaces. | Necesitan **computación** (y a menudo una base de datos). |
| **Sin computación**: no admiten bases de datos, foros, servicios web… | **Flexibilidad** (se adaptan al cliente) y **eficiencia** (el usuario no guarda nada en local). |
| Los **más baratos, seguros y estables**. Suficientes para webs informativas. | |

**Cómo hacer sitios dinámicos**:
- **En el cliente**: etiquetas \`<object>\`/\`<embed>\` o \`<script>\`.
- **En el servidor**: **CGI** (*Common Gateway Interface*: ejecutar programas en el servidor, en Perl, C, Visual Basic…), **código incrustado o scripts de servidor** (PHP, ASP, JSP, Node.js) y **servicios web** o REST.

**Cliente (*front-end*)**: el navegador pide (*HTTP request*), recibe HTML (*response*) y computa en la máquina cliente. **Servidor**: la computación se hace en el servidor al recibir la petición y se devuelve el resultado en HTML.

**Servidor web**: programa que **procesa peticiones HTTP y envía respuestas HTTP**. **Cookies**: pequeños archivos de datos que intercambian navegador y servidor, para identificar usuarios y mejorar la navegación.

## TCP/IP

*Transmission Control Protocol / Internet Protocol*: reglas para que los equipos se comuniquen en una red. Son **dos protocolos**:
- **IP** obtiene la **dirección** a la que se envían los datos.
- **TCP** se encarga de **entregarlos** una vez hallada la dirección.

## HTTP

*HyperText Transfer Protocol*: protocolo de **nivel de aplicación**, de **petición/respuesta**, sobre TCP/IP. El servidor escucha por el **puerto 80**. Versiones: HTTP/1.1 (1999), **HTTP/2** (2015), **HTTP/3** (borrador 2021).

- Sintaxis: \`http://<dirección>:<puerto>/<ruta>\` (sin puerto → 80; sin ruta → \`/\`).
- **Recursos**: cualquier fuente de contenido, identificados por **URI**. Estáticos (ficheros) o dinámicos (bases de datos, otros servicios). Su tipo se indica con **MIME** (\`text/html\`, \`application/xml\`, \`image/jpeg\`…) y **el cliente decide qué hacer** con cada tipo.

**Formato**: línea inicial, cabeceras (\`nombre: valor\`), línea en blanco y cuerpo opcional.

\`\`\`
GET /index.html HTTP/1.1          HTTP/1.1 200 OK
Host: www.uniovi.es               Content-type: text/html; charset=utf-8
User-Agent: Mozilla/5.0           Content-length: 80554
Accept-language: es, en           <html>…
\`\`\`

### Métodos (verbos)

| Método | Para qué |
|---|---|
| **GET** | Pedir un recurso por su URI (también puede enviar datos) |
| **POST** | Enviar información para que el recurso la procese |
| **HEAD** | Como GET pero **solo la cabecera** |
| **PUT** | Crear un recurso |
| **DELETE** | Eliminar un recurso |
| **TRACE** | Devuelve la petición que llegó al servidor |
| **CONNECT** | Convierte la conexión en un **túnel TCP/IP** (para SSL) |
| **OPTIONS** | Pregunta qué métodos admite el servidor |

### Cabeceras importantes

- **Petición**: \`Accept\`, \`Accept-charset\`, \`Accept-encoding\`, \`Accept-language\`, \`Authorization\`, \`Cache-control\`, \`Cookie\`, \`Content-type\`, \`If-Modified-Since\` / \`If-None-Match\` (permiten **304 No modificado**), \`User-Agent\`.
- **Respuesta**: \`Content-type\`, \`Content-encoding\`, \`Content-language\`, \`Content-length\`, \`ETag\` (versión del recurso), \`Expires\`, \`Server\`, \`Set-cookie\`, \`WWW-Authenticate\`.

### Códigos de estado

**2xx** OK · **3xx** redirecciones · **4xx** errores **del cliente** (404 Not Found) · **5xx** errores **del servidor**.

### HTTP no tiene estado

Cada operación abre una conexión que se libera al acabar, recoge **un solo recurso** y **no depende de las anteriores**. Por eso se usan **cookies**.

**Peticiones simples** (solo GET y sin contenido) y **respuestas simples** (solo contenido) se mantienen por compatibilidad con HTTP/0.9; las **completas** llevan cabeceras y contenido separados por una línea en blanco.

**Herramientas**: curl, Redbot, Web-sniffer, RestClient, las **herramientas de desarrollo** de los navegadores (pestaña Red) o Python (\`http.client\`).

## HTTPS

**Versión segura de HTTP**: crea un canal cifrado con **SSL/TLS** (*Secure Sockets Layer* / *Transport Layer Security*). Si alguien intercepta los datos (usuario, clave…), solo obtiene datos cifrados. **Puerto 443** (también 4433). El nivel de cifrado depende del servidor y del navegador.

## Computación en el cliente

El navegador interpreta el HTML, que puede traer dos tipos de etiquetas de computación (*client-side programming*):

### \`<object>\` y \`<embed>\`

Indican un **recurso externo** que se trata como imagen, como navegador incrustado o con un **plug-in**. \`<embed>\` se incluyó en HTML5 por compatibilidad. Ejemplos históricos (todos **obsoletos**):
- **Applets de Java** (Netscape 2.0, etiqueta \`<applet>\`, hoy *deprecated*; necesitaban la JVM).
- **ActiveX** (Microsoft, Internet Explorer): se instalaban permanentemente y **podían hacer cualquier cosa** en el cliente (firma digital), con problemas de seguridad.
- **Flash** (Adobe): **retirado en diciembre de 2020**.
- **Silverlight** (Microsoft): descontinuado el **12/10/2021**.

| Ventajas | Inconvenientes |
|---|---|
| Menos carga en el servidor | Depende de la potencia del cliente |
| Menos ancho de banda: se descarga una vez y se ejecuta en local | Hay que instalar el **plug-in** |
| | **Seguridad**: plug-ins maliciosos; los administradores restringen su instalación |
| | No siempre es **accesible**; un plug-in propio no genera confianza |

### \`<script>\`

Incluye **código fuente en el HTML** que el navegador interpreta, normalmente un dialecto de **ECMAScript**. El código **siempre es visible**, **no necesita plug-ins** y casi todos los navegadores lo soportan.

**DHTML** (*Dynamic HTML*, **obsoleto**): HTML + script + CSS + DOM para webs interactivas. Problema: cada navegador tenía el suyo; la solución fue el **estándar DOM del W3C**.
`
  },
  {
    id: "t14",
    num: "T14",
    tema: "T14 · Lenguajes de script",
    titulo: "Lenguajes de script",
    resumen: "Para qué sirven, historia (JavaScript, VBScript, JScript), el estándar ECMAScript y sus versiones, paradigmas del lenguaje, motores, preprocesadores como TypeScript y WebAssembly.",
    md: `## Para qué sirven y cómo funcionan

**Usos**: interfaces interactivas (menús, botones), validar y enviar formularios, cálculos, personalizar páginas, datos del cliente (hora, fecha, relojes), manipular el HTML, juegos, mapas y geolocalización, consumir servicios web.

**Funcionamiento**:
- El **navegador** es la clave: **interpreta y ejecuta** el código incrustado en el HTML.
- Lee la página de principio a fin, mostrando el HTML y ejecutando los scripts **en orden** (salvo llamadas a funciones).
- Aunque haya scripts en varias partes, es **un único código que comparte memoria**.
- Hay que **separar la computación (JS) de la presentación (HTML y CSS)**: archivos \`.js\` aparte, enlazados desde el \`.html\`.

## Historia

| Año | Hito |
|---|---|
| **1995** | **JavaScript**, de **Brendan Eich** (Netscape): **Mocha → LiveScript → JavaScript**. El nombre coincidió con el soporte de Java en Netscape 2.0 y crea confusión (no es una extensión de Java; se ve como marketing). Hoy **JavaScript es marca de Oracle**. |
| **1996** | Internet Explorer 3.0 incorpora **VBScript** (adaptación de Visual Basic, solo en IE; base de **ASP**) y **JScript** (copia de JavaScript con otro nombre; última versión 11.0 en 2013, basada en ES5; **JScript.NET** para ASP.NET). Edge no admite JScript. |

## ECMAScript

- Lenguaje definido en el estándar **ECMA-262** de **Ecma International**, también norma **ISO/IEC 16262**.
- Empezó en **noviembre de 1996** por las diferencias en el **manejo de fechas** entre JavaScript y JScript. Primera versión: **junio de 1997**. El nombre es un acuerdo entre Netscape y Microsoft.
- JavaScript y JScript se declaran compatibles pero añaden extensiones propias: **conviene usar solo lo estándar**.
- Hoy **Google (Chrome)** lidera la mayoría de las iniciativas. Edición actual: **17.ª, junio de 2026**.

| Versión | Novedades clave |
|---|---|
| 1 (1997) | Primera edición |
| 2 (1998) | Ajustes a ISO/IEC 16262 |
| 3 (1999) | **Expresiones regulares**, \`try/catch\`, mejor manejo de strings |
| 4 | **Desechada** por desacuerdos |
| 5 (2009) | Getters/setters, **soporte JSON**, aclara ambigüedades |
| 5.1 (2011) | **Modo estricto** |
| **6 / ES2015** | **Clases y módulos**, iteradores, funciones flecha, *typed arrays*, colecciones |
| 7 (2016) | Operador \`**\` y \`Array.prototype.includes\` |
| 9 (2018) | Rest/spread en objetos, iteración asíncrona, \`finally\` |
| 10 (2019) | \`flat\`, \`flatMap\`, \`trimStart/End\`, \`Object.fromEntries\` |
| 11 (2020) | Módulos (\`import\`/\`export\`), **BigInt**, \`matchAll\`, \`globalThis\` |
| 12 (2021) | \`replaceAll\`, **atributos y métodos privados con \`#\`**, \`Promise.any\`, separadores numéricos (\`1_000_000\`), \`&&=\`, \`||=\`, \`??=\` |
| 13 (2022) | \`await\` de nivel superior, campos privados y estáticos, \`.at()\`, \`Object.hasOwn\` |
| 14 (2023) | \`toSorted\`, \`toReversed\`, \`with\`, \`findLast\`, \`toSpliced\` |
| 16 (2025) | API **Temporal** (sustituto de \`Date\`; de momento solo Firefox) |
| 17 (2026) | \`Math.sumPrecise\`, \`Error.isError\`, \`Array.fromAsync\`, \`getOrInsert\`, \`rawJSON\`, base64/hex en \`Uint8Array\`. Temporal y la gestión explícita de recursos pasan a ES2027. |

## El lenguaje («un pato creado por un comité»)

Es **multiparadigma**:

- **Procedimental**: imperativo y estructurado, **sintaxis parecida a C**. Diferencias:
  - Con \`var\`, el ámbito es la **función**, no el bloque \`{}\`; **\`let\`** da ámbito de bloque.
  - El punto y coma es **opcional**.
  - Fuera de una función las variables son globales; dentro, son locales si llevan \`var\` o \`let\` (sin ellas, globales).
- **Dinámico**: **tipos dinámicos** (no se declaran; se infieren del valor en tiempo de ejecución). ES6 añade clases; ES8 mejora la metaprogramación, ES9 lo asíncrono y ES12 los privados.
- **Funcional**: funciones de **primera clase** (se pasan, se devuelven y se manipulan como objetos), **funciones anidadas** y **cierres** (*closures*).
- **Orientado a objetos basado en prototipos**: los objetos se **clonan de otros que hacen de prototipo** y se amplían. Objeto base \`Object\`; constructores y métodos con funciones; acceso con \`.\` o \`[]\`. Desde ES6 también **clases**; desde ES12, privados con \`#\`.
- **Objetos predefinidos** para el HTML y el navegador (\`document.write(...)\`) y **expresiones regulares** al estilo de Perl.

Detalle del ejemplo del cronómetro con clase: \`setTimeout(this.reloj.bind(this), 100)\`. Sin \`bind\`, \`this\` sería \`window\`.

## Dialectos y motores

Los dialectos están ligados al **motor de maquetado** (*browser/layout/rendering engine*): el componente que toma el marcado, el script y el formato (CSS) y lo muestra. Un motor puede servir a varios navegadores: **Blink** (Chrome, Edge, Opera; JS con **V8**), **Gecko** (Firefox), **WebKit** (Safari), **Trident** (IE).

**Extensiones obsoletas**: **E4X** (ECMA-357, XML nativo) y **Compact Profile** (ECMA-327, dispositivos limitados).

## Preprocesadores

Lenguajes que **al compilarse generan ECMAScript**: **TypeScript**, CoffeeScript, Dart, Elm, Opa, Amber Smalltalk, Nim…

**TypeScript**: libre, de **Microsoft**, creado por **Anders Hejlsberg** (C#, Delphi, Turbo Pascal). Añade **tipos estáticos** a JavaScript para evitar errores en tiempo de ejecución; vale para cliente y servidor (Node.js).

## WebAssembly (Wasm)

- Estándar web de **2017** (**Recomendación W3C en 2019**; versiones 2.0 y 3.0). Lo desarrolla el **WebAssembly Working Group del W3C**.
- **Formato binario portable** basado en una **máquina de pila**, con representación textual **WAT**. Ejecución **cercana a la nativa**.
- Pensado para generarse desde lenguajes eficientes (**C, C++, Rust, Go**). **No sustituye a JavaScript: lo complementa** e interactúa con él.
- Nació porque JS no se diseñó para tareas intensivas y hacía falta portar aplicaciones de escritorio. Objetivos: velocidad, uso de CPU, portabilidad y seguridad.
- Componentes: **Core** (formato \`.wasm\`, tipos, instrucciones, validación), **JavaScript API** (cargar e instanciar módulos), **Web API** (carga en *streaming*) y **WASI** (fuera del navegador: ficheros, red, relojes).
- Tipos numéricos: **\`i32\`, \`i64\`, \`f32\`, \`f64\`**. **No hay strings**: son bytes en la memoria lineal (puntero + longitud).
- Las instrucciones toman operandos de la cima de la pila y dejan ahí el resultado: \`i32.const 10\`, \`i32.const 20\`, \`i32.add\` → \`[30]\`.
- Herramienta **WABT**: \`wat2wasm\` convierte WAT a binario \`.wasm\`.
`
  },
  {
    id: "t15",
    num: "T15",
    tema: "T15 · JavaScript",
    titulo: "El lenguaje JavaScript",
    resumen: "Generalidades y objetos predefinidos, variables y ámbito, funciones, orientación a objetos (prototipos y clases), eventos, arrays, Map y Set, expresiones regulares, eval, excepciones, DOM, promesas y referencias débiles.",
    md: `## Generalidades

- El dialecto de ECMAScript que se impone es **JavaScript** (hasta Microsoft lo llama así). Cada navegador acepta uno ligeramente distinto: **hay que probar en varios navegadores** (antes se detectaba el navegador; hoy ayudan los motores de Google y bibliotecas como jQuery).
- Lenguaje **estructurado, funcional y orientado a objetos** (basado en **prototipos** y en **clases**). Se parece a Java **solo en la sintaxis**.
- **Interpretado** y **dinámico** (tipos inferidos en ejecución). **Sensible a mayúsculas.**
- Funciones **asíncronas**: tareas lentas (peticiones HTTP, ficheros, temporizadores) **sin bloquear el hilo principal**.

**Objetos predefinidos**: \`window\` (la ventana; es **global** y no hace falta escribirlo) con \`location\`, \`history\`, \`navigator\`, \`console\`, \`document\` (el **árbol DOM**); y \`String\`, \`Math\`, \`Date\`, \`Array\`, \`Boolean\`, \`Number\`, \`JSON\`…

**Normas de la asignatura**: tres tipos de archivo separados (**.html, .css y .js**), programas **totalmente orientados a objetos** (solo clases y objetos) y **ECMAScript puro («vanilla»)**, sin bibliotecas salvo que se indique.

## La etiqueta \`<script>\`

Puede ir en \`<head>\`, en \`<body>\` (si genera salida), tras el elemento al que se refiere, en atributos de eventos o en un **archivo externo**. Lo aconsejado:

\`\`\`html
<script src="app.js" defer></script>
\`\`\`

**\`defer\`** en el \`<head>\` retrasa la ejecución hasta que el HTML se ha cargado: **no bloquea la carga** y **garantiza que el DOM existe**.

Primer programa moderno (\`document.write\` está obsoleto):

\`\`\`js
const h1 = document.createElement("h1");
h1.textContent = "¡Hola a todos!";
document.body.insertBefore(h1, document.body.firstChild);
\`\`\`

## Elementos básicos

- **Variables**: \`var\` (ámbito de **función**), **\`let\`** y **\`const\`** (ES6, ámbito de **bloque**; \`const\` no se puede reasignar). Sin declarar, la variable es **global** (¡incluso dentro de una función!). Conviene declararlas siempre. Nombres: empiezan por letra o \`_\`, no pueden ser palabras reservadas.
- **\`typeof\`** da el tipo. **Punto y coma opcional.** Comentarios \`//\` y \`/* */\`.
- **Number**: \`Number('0x11')\` → 17, \`Number('0b11')\` → 3, \`Number('unicornio')\` → \`NaN\`; \`MAX_SAFE_INTEGER\` = 2⁵³ − 1; \`isNaN\`, \`isInteger\`, \`parseInt\`, \`parseFloat\`.
- **Bucles** como en C (\`while\`, \`do…while\`, \`for\`) y **\`for…in\`**. \`if\` y \`switch\` como en C.
- **Operadores** como en C, más cierre \`()\`, acceso \`.\` y \`[]\` y \`new\`. **\`===\` (igualdad estricta)**: mismo tipo **y** mismo valor; \`==\` convierte tipos.
- **\`navigator\`**: datos del navegador (\`userAgent\`, \`language\`, \`platform\`, \`cookieEnabled\`…); sirve p. ej. para internacionalizar.
- **\`console\`**: depuración en las herramientas de desarrollo del navegador.

**Mensajes emergentes** (de \`window\`): \`alert()\` (aviso), \`confirm()\` (aceptar/cancelar) y \`prompt()\` (pide un texto, con valor por defecto).

## Funciones

- Cada función es un **objeto \`Function\`**. Pueden ser **recursivas**, **pasarse como parámetro** y **devolverse**.
- **\`arguments\`**: número variable de argumentos.
- **Generadores** (\`function*\` + \`yield\`): pausan y reanudan su ejecución; se recorren con \`for…of\` o \`.next()\` → \`{ value, done }\`.
- Propiedades \`name\` y \`length\`; \`new Function("a", "b", "return a * b")\`.
- **\`bind(thisArg)\`**: crea una función con \`this\` fijado (en \`setTimeout(this.reloj.bind(this), 100)\`, sin \`bind\` \`this\` sería \`window\`). **\`call\`** (argumentos sueltos) y **\`apply\`** (un array).

## Orientación a objetos

Formas de crear objetos:

1. **Literal**: \`persona = { nombre: "Juan", edad: 49 }\` (también anónimos).
2. **Función constructora + \`new\`**: \`function persona(nombre) { this.nombre = nombre; }\`.
3. **\`new Object()\`** y añadir propiedades.
4. **Instancia de una clase** (ES6):

\`\`\`js
"use strict";
class Forma {
  constructor(nombre, x, y) { this.nombre = nombre; this.x = x; this.y = y; }
  posicion() { return this.nombre + "(" + this.x + "," + this.y + ")"; }
  static distancia(a, b) { /* método de clase */ }
}
class Circulo extends Forma {
  #radio;                                   // privado (ES12)
  constructor(nombre, x, y, radio) { super(nombre, x, y); this.#radio = radio; }
  posicion() { return super.posicion() + " Radio = " + this.#radio; }
}
\`\`\`

- Acceso con \`.\` o \`[]\` (\`miCoche.color\` ≡ \`miCoche["color"]\`). Objetos **compuestos** de otros (\`coche1.propietario.nombre\`).
- **Modo estricto** (\`"use strict"\`, ES5): comprobación estricta de sintaxis y semántica.

### Prototipos

- Cada función constructora tiene una propiedad **\`prototype\`**; los objetos creados con ella **heredan** lo que se defina ahí.
- Cada objeto enlaza con su prototipo mediante **\`__proto__\`** (o \`Object.getPrototypeOf\`). Al buscar una propiedad, se mira en el objeto y luego se sube por la **cadena de prototipos**.
- Se pueden **extender objetos estándar** (\`Array.prototype.ultimo = …\`), pero con cuidado: no sobrescribir métodos existentes ni abusar (afecta a bibliotecas).

## Modelo de eventos

Un **evento** es un acontecimiento provocado por el usuario o el sistema (clic, carga de la página, envío de un formulario) que gestiona un **manejador** en JavaScript.

| Evento | Cuándo |
|---|---|
| \`click\`, \`dblclick\` | Clic / doble clic |
| \`load\`, \`unload\` | La página termina de cargar / se abandona |
| \`submit\`, \`reset\` | Se envía / se reinicia un formulario |
| \`focus\`, \`blur\` | Un elemento gana / pierde el foco |
| \`change\`, \`select\` | Cambia un valor / se selecciona texto |
| \`keydown\`, \`keypress\`, \`keyup\` | Teclado |
| \`mousedown\`, \`mouseup\`, \`mousemove\`, \`mouseover\`, \`mouseout\` | Ratón |
| \`resize\` | Cambia el tamaño de la ventana |

**Tres formas de manejarlos**:
1. **Atributos HTML** (\`<button onclick="…">\`): la primera y más sencilla, pero **no aconsejable** porque **mezcla HTML y JS**.
2. **Propiedades JS** (\`elemento.onclick = …\`, o \`setAttribute\`), seleccionando con \`querySelector\`.
3. **\`addEventListener("click", manejador)\`**: la recomendada; admite **varios manejadores** para el mismo evento.

El objeto \`event\` da información (\`clientX\`, \`clientY\`, \`keyCode\`…).

## Arrays, Map y Set

- **Arrays**: ordenados, índices desde 0, **dinámicos**, **heterogéneos** y pueden ser **dispersos**. \`length\` es el nº de elementos (o el índice máximo + 1 si es disperso). Se crean con \`[]\` o \`new Array()\`.
- Métodos: \`sort\` (para números, con función de comparación \`(x, y) => x - y\`), \`concat\`, \`reverse\`, \`push\`/\`pop\` (al final), \`unshift\`/\`shift\` (al principio). Con ellos se hacen **pilas** (\`push\`/\`pop\`), **colas** (\`unshift\`/\`pop\`) y **listas dobles**.
- **Map** (ES6): pares **clave/valor** con cualquier tipo de clave; recorre **en orden de inserción**. \`set\`, \`get\`, \`has\`, \`delete\`, \`clear\`, \`size\`, \`keys()\`, \`values()\`, \`for (const [k, v] of mapa)\`.
- **Set**: colección de **valores únicos** (sin duplicados). \`[...new Set(array)]\` quita duplicados; con \`filter\` se hacen unión, intersección y diferencia.

## Expresiones regulares

Patrones para encontrar combinaciones de caracteres. Se crean con un literal \`/ab+c/\` o con \`new RegExp('ab+c')\`. Se usan en \`exec\` y \`test\` (de RegExp) y en \`match\`, \`replace\`, \`search\` y \`split\` (de String). Con **banderas** (\`/patrón/i\`: sin distinguir mayúsculas; \`g\`: global).

| Símbolo | Significado |
|---|---|
| \`*\` \`+\` \`?\` | 0 o más · 1 o más · 0 o 1 |
| \`\\d\` \`\\D\` | Dígito · no dígito |
| \`\\w\` \`\\W\` | Carácter de palabra · no |
| \`\\s\` \`\\S\` | Espacio · no espacio |
| \`{3}\` \`{1,5}\` \`{2,}\` | Exactamente 3 · de 1 a 5 · 2 o más |
| \`^\` \`$\` | Inicio · fin de la cadena |

Ejemplo de matrícula española: \`^[A-Z]{1,2}\\s\\d{4}\\s([B-D]|[F-H]|[J-N]|[P-T]|[V-Z]){3}$\` (letras sin vocales al final).

## eval y excepciones

- **\`eval()\`**: un intérprete de JavaScript dentro del intérprete. **Potente pero peligroso**: si ejecuta código del usuario abre la puerta a **inyección de código**. **No se aconseja.**
- **\`try { … } catch (err) { … } finally { … }\`**: intenta un bloque y responde si se produce una excepción.

## DOM (Document Object Model)

Al cargar la página se crea un **árbol de objetos**; **\`document\` es la raíz**. Cada contenedor y su contenido es un **nodo** (relaciones padre/hijo/hermano).

**Evolución**: DOM nivel 0 (Netscape), DOM de Netscape 4 (\`document.layers\`) y de IE 4 (\`document.all\`), todos **obsoletos**; el estándar es el **W3C DOM** (niveles 1, 2…), con \`getElementById\`.

- **Interfaz \`Node\`**: la implementan todos los nodos. **\`nodeType\`**: **1** elemento, **3** texto, **9** document. \`nodeName\`, \`nodeValue\` (texto de un nodo de texto), \`innerHTML\`.
- **Relaciones**: \`firstChild\`, \`lastChild\`, \`childNodes\`, \`previousSibling\`, \`nextSibling\`.
- **Métodos**: \`appendChild\`, \`insertBefore\`, \`replaceChild\`, \`removeChild\`, \`hasChildNodes\`, \`cloneNode(true)\` (copia con hijos), y \`document.createElement\` / \`createTextNode\`.
- **Acceso**: por \`id\` (\`getElementById\`) o \`name\` (**no aconsejados**), por etiqueta (\`getElementsByTagName\`), por clase (\`getElementsByClassName\`) y con **selectores CSS**: **\`querySelector()\`** y **\`querySelectorAll()\`**.

## Promesas

Una **promesa** (\`Promise\`) representa el **resultado futuro (éxito o error) de una operación asíncrona**. Estados: **pendiente**, **cumplida** (\`resolve\`) o **rechazada** (\`reject\`).

\`\`\`js
const pedido = new Promise((resolve, reject) => {
  setTimeout(() => menu.includes(sabor) ? resolve("¡Lista!") : reject("No hay"), 2000);
});
pedido.then(msg => …).then(…).catch(err => …);
\`\`\`

Evitan el **«infierno de los callbacks»**, hacen el código más legible y son la base de **\`async\`/\`await\`**. **\`fetch()\`** hace peticiones HTTP y devuelve una promesa.

## Memoria y referencias débiles

- JS libera memoria con un **recolector de basura** (*mark-and-sweep*): elimina lo que no es **alcanzable** desde una raíz (globales, pila de llamadas…).
- **\`WeakRef\`** (ES2021): referencia que **no impide** que el objeto se recoja; se accede con **\`.deref()\`**. No confiar en que siga existiendo. Útil en cachés.
- **\`WeakMap\`**: claves que **deben ser objetos**, con referencia débil; **no es iterable**. Sirve para datos privados y evitar fugas de memoria.
- **\`WeakSet\`**: conjunto de **objetos** con referencias débiles; tampoco iterable.

**DHTML** (obsoleto): HTML + JS + CSS + DOM de cada fabricante; lo sustituyó el DOM estándar.
`
  },
  {
    id: "t16",
    num: "T16",
    tema: "T16 · Tecnologías JavaScript",
    titulo: "Tecnologías relacionadas con JavaScript",
    resumen: "jQuery (selectores, eventos, efectos, DOM), Ajax y XMLHttpRequest, novedades de HTML5 para JS, JSON, consumo de servicios web con fetch, APIs de HTML5 (Canvas, Geolocation, File…) y bibliotecas como Plotly.",
    md: `## jQuery

**Biblioteca de JavaScript**, libre, que simplifica interactuar con el HTML: **manipular el DOM, manejar eventos, animaciones y Ajax**. Nació el **14/01/2006**; versión actual **4.1.0**. Es la biblioteca JS más extendida (la usa ~63 % de los sitios, ~85 % de cuota entre bibliotecas).

**Características**: selección de elementos, modificar el DOM, eventos, manipular CSS, efectos y animaciones, Ajax fácil, utilidades, **compatibilidad entre navegadores** (elimina muchas incompatibilidades) y extensible con **plug-ins**.

**Configuración**: un único archivo con toda la biblioteca. **Offline**: se descarga (\`jquery-x.y.z.min.js\`) y se referencia en local. **Online**: se enlaza a un servidor público (jQuery, Google, Microsoft), con \`integrity\` y \`crossorigin\`.

\`\`\`js
$(document).ready(function () {
  $("button").click(function () {
    $("p").hide();
  });
});
\`\`\`

- **\`$\`** = \`jQuery\`: el constructor de objetos jQuery.
- Sintaxis básica: **\`$(selector).acción()\`**.
- **\`ready\`**: se dispara cuando el **DOM está cargado** (marcado, scripts y CSS, **pero no las imágenes**).

### Selectores

Como CSS: \`#id\`, \`.clase\`, \`elemento\`, \`.c1.c2\`, \`s1, s2\`, y además: \`:first\`, \`:last\`, \`:even\`/\`:odd\` (pares/impares), \`:eq(i)\`, \`:gt(n)\`, \`:lt(n)\`, \`:not(sel)\`, \`:header\`, \`:animated\`, \`:contains(texto)\`, \`:empty\`, \`:hidden\`, \`:visible\`; atributos \`[href]\`, \`[href='x']\`, \`[href!='x']\`, \`[href$='.jpg']\`; formularios \`:input\`, \`:text\`, \`:password\`, \`:radio\`, \`:checkbox\`, \`:submit\`, \`:button\`, \`:enabled\`, \`:disabled\`, \`:checked\`…

### Eventos, efectos y DOM

- **Eventos**: \`click()\`, \`dblclick()\`, \`ready()\`, \`bind()\`/\`unbind()\`; \`event.target\`, \`event.type\`, \`event.which\`.
- **Efectos**: \`hide()\`, \`show()\`, **\`toggle()\`**, \`fadeIn()\`, \`fadeOut()\`, \`fadeTo()\`, \`slideUp()\`, \`slideDown()\`, \`slideToggle()\`, \`animate()\`, \`stop()\`.
- **Manipular el DOM** (casi todos hacen *get* sin argumento y *set* con él): \`text()\`, **\`html()\`**, **\`val()\`** (formularios), **\`attr()\`**, \`prop()\`, \`css()\`, \`addClass()\`, \`removeClass()\`, \`toggleClass()\`, \`append()\`/\`prepend()\`, \`after()\`/\`before()\`, \`remove()\`, \`empty()\`, \`clone()\`, \`wrap()\`; dimensiones \`width()\`, \`height()\`, \`innerWidth()\` (con padding), \`outerWidth()\` (con padding y borde).
- **Recorrer el DOM**: antepasados (\`parent()\`, \`parents()\`, \`closest()\`), descendientes (\`children()\`, \`find()\`) y hermanos (\`siblings()\`, \`next()\`, \`prev()\`); filtros \`first()\`, \`last()\`, \`eq()\`, \`filter()\`, \`not()\`, \`each()\`.

**Encapsular jQuery en clases**: código más limpio, interfaz más sencilla, **integra el paradigma funcional en el orientado a objetos** y facilita el mantenimiento.

## Ajax

***Asynchronous JavaScript And XML***: técnica para crear **aplicaciones de Internet ricas (RIA)** que se comunican con el servidor **de forma asíncrona, en segundo plano**, y **cambian partes de la página sin recargarla**. Término acuñado el **18/02/2005** (ya se usaba: Outlook Web App 2000, Gmail 2004, Google Maps 2005). El W3C empezó a especificar **XMLHttpRequest** el 05/04/2006.

**Tecnologías que agrupa**: HTML + CSS (presentación), **DOM** (manipulación dinámica), **XML** (intercambio; hoy también **JSON**), **XMLHttpRequest** (comunicación asíncrona) y **JavaScript** para unirlo todo.

| Síncrono (tradicional) | Asíncrono (Ajax) |
|---|---|
| Cada petición, una respuesta y una página nueva. | Un **motor Ajax** hace de intermediario y pide lo que necesita. |
| El cliente espera y recarga. | **No hay correspondencia una a una** entre interacciones y peticiones. |

### XMLHttpRequest, paso a paso

1. **Crear el objeto**: \`new XMLHttpRequest()\` (en IE antiguos, \`ActiveXObject("Microsoft.XMLHTTP")\`, hoy inseguro).
2. **Indicar quién procesa la respuesta**: \`onreadystatechange = funcion\` (sin paréntesis).
3. **Hacer la petición**: \`open("GET", url, true)\` (método en mayúsculas, URL, **\`true\` = asíncrona**, la «A» de Ajax) y \`send(datos)\` (datos solo con POST).
4. **Procesar la respuesta**: comprobar **\`readyState == 4\`** (0 no inicializada, 1 leyendo, 2 leído, 3 interactiva, **4 completa**) y **\`status == 200\`**. Leer **\`responseText\`** (texto) o **\`responseXML\`** (documento XML).

**Con jQuery**: \`$("#zona").load("test.txt")\` carga un archivo en un elemento (URL obligatoria, datos y función final opcionales; \`load("test.txt #p2")\` carga solo un fragmento). También \`$.ajax({ url, method, dataType })\`.

| Ventajas | Inconvenientes |
|---|---|
| **Usabilidad**: parece una aplicación de escritorio, sin esperas por recargas | **No funciona el botón Atrás** |
| Sensación de **rapidez** | Hay que **avisar visualmente** de lo que se recarga |
| **Menos carga** en el servidor y **menos ancho de banda** | Problemas con **buscadores**, **enlaces permanentes** y **favoritos** |
| Compatible con servicios web y REST | Respuesta lenta si el servidor va cargado; problemas de **accesibilidad** |

## Novedades de JavaScript en HTML5

- **DOM**: nuevas etiquetas (\`<article>\`, \`<aside>\`, \`<audio>\`, \`<canvas>\`, \`<video>\`) y nuevas formas de buscar: **\`querySelector()\`** y **\`querySelectorAll()\`**. Hoy todos los navegadores entienden el mismo DOM.
- **\`<script async>\` y \`<script defer>\`**:
  - \`async\`: se ejecuta **en paralelo** al análisis de la página.
  - \`defer\` (sin async): se ejecuta **al terminar de cargar el DOM** → lo aconsejado, en el \`<head>\`.
  - Ninguno: se ejecuta inmediatamente y **el análisis espera**.
- **JSON** estándar (ES5): \`JSON.parse()\` y \`JSON.stringify()\`.
- **Consola**: depuración, registro (\`console.log\`), traza…

## JSON

***JavaScript Object Notation***: formato de **intercambio de datos** en texto, fácil de leer y escribir para personas y de generar para máquinas. Basado en un subconjunto de ECMA-262 pero **independiente del lenguaje**. Muy usado en **datos abiertos**.

Dos estructuras universales: una **colección de pares nombre : valor** (objeto, diccionario…) y una **lista ordenada de valores** (array).

\`\`\`json
{ "usuarios": [ { "nombre": "Juan Manuel", "dia": 29, "mes": "Marzo" } ] }
\`\`\`

Se lee con jQuery (\`$.getJSON\`, \`$.ajax({ dataType: "json" })\`) o con \`fetch\`.

## Consumo de servicios web

Un **servicio web** permite la **interacción ordenador-ordenador por la red de forma interoperable** (independiente del SO y del lenguaje). Datos normalmente en **XML o JSON**, sobre **HTTP**. Ejemplos: **OpenWeatherMap** (el tiempo, en JSON o XML) y **Flickr** (fotos).

**\`fetch()\`** (ES6, función global): hace peticiones HTTP **asíncronas** y **devuelve una promesa** que se resuelve con un objeto **\`Response\`**. Con \`await\` se espera la respuesta; se comprueba \`response.ok\`, se convierte con \`response.json()\` y se muestran los datos.

## APIs de JavaScript en HTML5

| API | Para qué |
|---|---|
| **Canvas** | Dibujar, animar y procesar imágenes en 2D |
| **WebGL** | Gráficos **3D** (con Three.js) |
| **Geolocation** | Ubicación (latitud, longitud; a veces altitud, rumbo, velocidad). **Pide permiso** y requiere **HTTPS** |
| **File** | Leer archivos locales elegidos por el usuario sin subirlos |
| **Web Storage** | Mejora de las **cookies**: guardar datos en el cliente |
| **IndexedDB** | Pequeña base de datos indexada en el cliente |
| **Drag and Drop**, **Fullscreen**, **Pointer Lock** | Arrastrar y soltar, pantalla completa, control del puntero |
| **History**, **Offline**, **Page Visibility** | Historial, navegación sin conexión, saber si la página está visible |
| **Web Workers** | Tareas en **segundo plano** |
| **WebSocket**, **WebRTC**, **Web Messaging** | Conexión bidireccional con el servidor, comunicación en tiempo real, mensajes entre orígenes |
| **Web Audio**, **TextTrack**, **Stream** | Audio, pistas de vídeo/audio, contenido en streaming |
| **Clipboard**, **Device Orientation**, **Quota Management**, **SVG** | Portapapeles, orientación del dispositivo, espacio disponible, gráficos vectoriales |

**Canvas en detalle**:
- \`<canvas width="600" height="500">\` y \`getContext("2d")\` → objeto **\`CanvasRenderingContext2D\`**.
- Origen **(0,0) arriba a la izquierda**; X crece a la derecha e **Y hacia abajo** (coordenadas *float*).
- \`fillRect(x, y, ancho, alto)\`, \`fillStyle = "rgba(r, g, b, alfa)"\` (alfa: 0 invisible, 1 opaco), \`strokeStyle\`.
- Trayectorias: \`beginPath()\`, \`moveTo()\` (sin pintar), \`lineTo()\` (pintando), \`closePath()\`, \`stroke()\`.

**Mapas**: la API de **Google Maps no es de HTML5** (alternativas: OpenLayers, OpenStreetMap, Leaflet). Se combina con Geolocation para mapas estáticos, dinámicos, marcadores y polilíneas.

## Bibliotecas externas

Código de terceros que se reutiliza. Ejemplo: **Plotly**, para **gráficos interactivos** (JS, Python, R), muy usada en análisis de datos.
`
  },
  {
    id: "t17",
    num: "T17",
    tema: "T17 · Computación en el servidor",
    titulo: "Computación en el servidor",
    resumen: "Arquitectura cliente-servidor, servidores estáticos y dinámicos y arquitectura en tres capas.",
    md: `## Cliente-servidor

La Web sigue la arquitectura **cliente-servidor**: un servidor (Apache, IIS…) y muchos clientes potenciales.

1. El cliente hace una **petición** (HTTP) al servidor.
2. La aplicación del servidor **localiza el recurso** (servidor estático) o **hace la computación** necesaria para obtener la respuesta (servidor dinámico).
3. El servidor **devuelve la respuesta**.

## Servidor estático frente a dinámico

| Estático | Dinámico |
|---|---|
| Funciona como un **«directorio»**: recupera el recurso pedido y lo devuelve tal cual. | Contiene **código que se ejecuta en el servidor** (p. ej. PHP con su intérprete). |
| \`aficiones.html\` se envía como está. | \`aficiones.php\` se ejecuta y se envía el HTML **generado** (p. ej. la lista \`<ul>\` de aficiones). |
| | Genera la respuesta con cálculos, acceso a archivos, bases de datos… |
| | Contiene la **lógica de negocio**: las reglas que determinan la funcionalidad de la aplicación. |

## Arquitectura en capas

Petición → **Vista** → **Negocio** → **Datos**, y la respuesta vuelve en sentido contrario.

| Capa | Responsabilidad |
|---|---|
| **Vista o presentación** | Interfaz de usuario: el usuario elige acciones, introduce datos y recibe respuestas. Normalmente HTML, CSS y JavaScript (generados también con código de servidor como PHP). |
| **Negocio** | Funcionamiento de la aplicación: implementa las **reglas de negocio**, trabaja con lo que introduce el usuario, se comunica con la capa de datos, cambia el estado de la aplicación y devuelve respuestas a la presentación. |
| **Datos** | Gestiona los **datos persistentes** (una o varias bases de datos o almacenes). Atiende peticiones de la capa de negocio: crear, modificar, recuperar o eliminar datos. |
`
  },
  {
    id: "t18",
    num: "T18",
    tema: "T18 · PHP",
    titulo: "El lenguaje PHP",
    resumen: "Historia y versiones, para qué se usa, sintaxis, tipos, variables y ámbito, operadores, arrays, funciones, clases, superglobales, métodos mágicos, clonación y gestión de memoria.",
    md: `## Historia

| Año | Versión | Novedades |
|---|---|---|
| **1994** | **PHP/FI** | **Rasmus Lerdorf**. *Personal Home Page*: binarios CGI en C para seguir las visitas a su currículum. |
| 1995 | Personal Home Page Construction Kit | Sintaxis parecida a C y Perl |
| 1996 | PHP/FI 2.0 | Bases de datos, cookies, funciones de usuario |
| **1998** | **PHP 3.0** — ***Hypertext Preprocessor*** | Lerdorf, **Andi Gutmans y Zeev Suraski**: nuevo analizador, **orientación a objetos**, extensibilidad (≈10 % de los servidores web) |
| 1999 | **Motor Zend** | **ZE**ev + **AND**i |
| 2000 | PHP 4.0 | Rendimiento, **sesiones HTTP**, buffers de salida |
| **2004** | **PHP 5.0** | Zend Engine 2.0, **nuevo modelo de objetos**, MySQL/SQLite, **XML** (XPath, DOM), **SOAP**, **excepciones**. Lenguaje del año. |
| — | PHP 6 | **No se publicó** (sus mejoras pasaron a PHP 5) |
| 2015 | PHP 7.0 | Rendimiento, **tipos de retorno** (y \`void\`), capturar varias excepciones |
| 2020 | **PHP 8.0** | **Enum**, **Fibers** (concurrencia), propiedades **readonly**, tipos **unión e intersección**, clases **final** |
| 2026 | PHP 8.6 | Aplicación parcial de funciones, \`clamp()\`, \`\\Time\\Duration\`, enum \`SortDirection\`… |

Ejemplo de uso: el **Campus Virtual** de la Universidad de Oviedo (**Moodle**: Apache, MySQL y PHP).

## Qué es y para qué se usa

- **Código abierto**, **multiplataforma** (casi todos los SO y servidores: Apache, IIS…) y **centrado en scripts**.
- **Tres usos**:
  1. **Scripts del lado del servidor** (el principal): se ejecuta en el servidor y envía **HTML** al cliente. Hace falta **analizador PHP + servidor web + navegador**.
  2. **Línea de comandos** (tareas de cron o del planificador de Windows): solo el analizador.
  3. **Aplicaciones de escritorio** (PHP-GTK): **no es lo más adecuado**.
- Paradigmas **procedimental, funcional y orientado a objetos**.
- Muchas **bases de datos**, protocolos (LDAP, IMAP, POP3, HTTP…), objetos Java, **expresiones regulares** y **XML** (DOM, SimpleXML, XMLReader/Writer). Más de 150 extensiones.
- **Laravel**: el framework PHP más usado (rutas y controladores, ORM **Eloquent**, plantillas **Blade**, migraciones, seguridad contra CSRF).

## Sintaxis básica

\`\`\`php
<?php
  echo "<p>Hola mundo</p>";   // . concatena cadenas
?>
\`\`\`

- El código va entre **\`<?php\` y \`?>\`**, en cualquier parte del HTML y en tantos bloques como haga falta.
- Comentarios \`#\`, \`//\` y \`/* … */\`.
- **El código se interpreta en cada ejecución** (por eso \`time()\` cambia al recargar).
- \`phpversion()\` da la versión; **\`phpinfo()\`** muestra toda la configuración del servidor: **problema de seguridad, nunca dejarlo público**.

## Tipos, variables y constantes

- **Tipos**: escalares (\`boolean\`, \`integer\`, \`float\`, \`string\`), compuestos (\`array\`, \`object\`, \`callable\`, \`iterable\`) y especiales (\`null\`, \`resource\`).
- **Variables con \`$\`**: \`[a-zA-Z_][a-zA-Z0-9_]*\`, **sensibles a mayúsculas**. **Inferencia de tipos** (el tipo se decide al asignar; \`gettype()\`, \`is_int()\`…). Una variable no definida es \`null\`.
- **Asignación por valor** por defecto; **por referencia** con \`&\`: \`$b = &$a\` (ambas apuntan a los mismos datos).
- **Ámbito**: global, **local de función** (las de dentro de una función son locales), **\`global\`** (para usar una global dentro de una función), **\`static\`** (conserva su valor entre llamadas), y de clase (\`$this\` para el objeto, **\`self\`** para constantes y estáticos de la clase).
- **Constantes**: en mayúsculas por convención, con **\`const\`** o **\`define()\`**.

## Operadores y control

- Aritméticos (\`+ - * / % **\`), asignación (\`=\`, **\`.=\`** concatena), bit a bit, incremento, lógicos (\`and\`, \`or\`, \`xor\`, \`!\`, \`&&\`, \`||\`), ternario \`?:\`.
- Comparación: **\`==\`** (igual valor) frente a **\`===\`** (**idéntico: valor y tipo**); \`!=\`, \`<>\`, \`!==\`.
- Arrays: \`+\` (unión), \`==\`, \`===\`.
- **Si una expresión necesita explicación, pon paréntesis.**
- Control: \`if\`, \`elseif\`, \`switch\`, \`while\`, \`do-while\`, \`for\`, **\`foreach ($array as $clave => $valor)\`**. Sintaxis alternativa con \`endif\`, \`endfor\`, \`endforeach\`, \`endwhile\`, \`endswitch\`.

## Arrays

Dinámicos. Tres tipos:
- **Indexados** (posición 0, 1, 2…).
- **Asociativos** (pares **clave => valor**).
- **Multidimensionales** (arrays dentro de arrays: \`"Madrid" => array("temperatura" => 37, …)\`).

\`var_dump()\` muestra la estructura de una variable (y recorre arrays).

## Funciones y archivos

\`function nombre($param) { … }\`, recursivas, paso por valor (o por referencia con \`&\`). Funciones de archivo: \`fopen\`, \`fgets\`, \`feof\`, \`fclose\`, \`readfile\`, **\`file_get_contents\`** (leer texto, JSON o XML); \`eval()\` con manejo de excepciones.

## Clases y objetos

- \`class\`, \`new\`, \`__construct\`, **\`public\`/\`protected\`/\`private\`**, atributos y métodos **\`static\`**, constantes de clase, \`$this\` y \`self\`.
- **Herencia con \`extends\`**; **no hay herencia múltiple**.
- Las clases se ponen en scripts aparte y se incluyen con **\`include\`** o **\`require\`**.

## Variables predefinidas (superglobales)

Arrays especiales **disponibles en cualquier parte del script** sin declararlos; sus nombres no se pueden usar para variables propias.

| Superglobal | Contiene |
|---|---|
| \`$_SERVER\` | Datos del servidor y de la petición (p. ej. la IP del cliente) |
| \`$_GET\` | Datos de un formulario enviados por **GET** (en la URL) |
| \`$_POST\` | Datos de un formulario enviados por **POST** |
| \`$_SESSION\` | Variables de **sesión** (contador de visitas, registro de acontecimientos) |
| \`$_COOKIE\` | **Cookies** del cliente |
| \`$_FILES\` | **Archivos subidos** por el cliente |

## Métodos mágicos

Empiezan por **\`__\`** y se ejecutan **automáticamente** ante ciertas acciones:

| Método | Cuándo se ejecuta |
|---|---|
| \`__construct()\` / \`__destruct()\` | Al crear (\`new\`) / destruir el objeto |
| \`__call()\` / \`__callStatic()\` | Al llamar a un método (estático) inexistente o inaccesible |
| \`__get()\` / \`__set()\` | Al leer / escribir una propiedad inaccesible |
| \`__isset()\` / \`__unset()\` | Al usar \`isset()\`/\`empty()\` o \`unset()\` sobre una propiedad inaccesible |
| \`__sleep()\` / \`__wakeup()\` | Antes / después de serializar |
| \`__clone()\` | Al clonar |

Permiten crear propiedades y métodos dinámicamente (metaprogramación).

## Clonación de objetos

- **Asignar (\`$p2 = $p1\`) no copia**: las dos variables apuntan **al mismo objeto**.
- **\`clone\`** crea un objeto nuevo e invoca **\`__clone()\`**.
- Por defecto la copia es **superficial** (*shallow*): si una propiedad es otro objeto, **los dos clones la comparten**.
- Para una **copia profunda** (*deep*) hay que **redefinir \`__clone()\`** y clonar explícitamente los objetos internos.

## Gestión de memoria

- Cada valor se guarda en una estructura **zval** (valor, tipo, **contador de referencias**…).
- **Contador de referencias**: al llegar a cero, la memoria se libera sola. \`unset()\` lo reduce.
- **Copy-On-Write**: dos variables comparten memoria **hasta que una se modifica** (también con arrays). Menos memoria y más rendimiento.
- Los objetos se manejan mediante **referencias internas**.
- **Recolector de basura**: resuelve las **referencias circulares**, que el conteo no puede liberar (\`gc_collect_cycles()\` lo fuerza).
- \`__destruct()\` libera recursos; \`memory_get_usage()\` y \`memory_get_peak_usage()\` miden el consumo; \`memory_limit\` fija el máximo.

**Consumo de servicios web**: se pueden leer servicios como OpenWeatherMap en **JSON o XML** desde PHP.
`
  },
  {
    id: "t19",
    num: "T19",
    tema: "T19 · PHP y MySQL",
    titulo: "Archivos y bases de datos: PHP y MySQL",
    resumen: "Manejo de archivos en PHP (fopen, modos, lectura, escritura, CSV, bloqueos), problemas de los archivos planos, MySQL y MariaDB, MySQLi, consultas preparadas contra la inyección SQL, PDO y XAMPP.",
    md: `## Dónde guardar los datos

Las aplicaciones web necesitan almacenar datos (incluso un blog usa un SGBD). Se elige según **funcionalidad, capacidad, rendimiento y seguridad**. Dos opciones: **archivos** o **sistemas de gestión de bases de datos (SGBD)**.

## Archivos

**Lectura**: abrir (error si no se puede) → leer → cerrar. **Escritura**: abrir (crear si no existe) → escribir → cerrar.

### Abrir: \`fopen($archivo, $modo)\`

Devuelve un **puntero (recurso)** al archivo, o **\`false\` con un aviso \`E_WARNING\`** (el script sigue). \`$_SERVER['DOCUMENT_ROOT']\` da la carpeta raíz del servidor (\`C:/xampp/htdocs\`, \`/var/www/html\`) para construir rutas absolutas.

| Modo | Significado |
|---|---|
| \`r\` / \`r+\` | Solo lectura / lectura y escritura; puntero **al principio** |
| \`w\` / \`w+\` | Solo escritura / lectura y escritura; **vacía el archivo** (lo crea si no existe) |
| \`x\` / \`x+\` | **Creación**; **error si ya existe** |
| \`a\` / \`a+\` | Escritura / lectura y escritura **al final** (*append*); lo crea si no existe |
| \`b\` | **Binario** (predeterminado y recomendado), combinado con los anteriores |
| \`t\` | Texto (Windows) |

\`fopen\` también abre **flujos (*streams*)**: archivos remotos, protocolos (https, ftps), sockets… El flujo especial **\`php://output\`** escribe directamente en la salida al navegador. **Ojo con los permisos**: darlos a todos los usuarios es peligroso.

### Leer, escribir y cerrar

| Función | Para qué |
|---|---|
| \`fread($h, $n)\` | Lee hasta \`$n\` bytes (o hasta el final) |
| \`fgets($h)\` | Lee **una línea** |
| \`fgetc($h)\` | Lee un carácter |
| \`fwrite($h, $s)\` / \`fputs\` (alias) | Escribe |
| \`fclose($h)\` | Cierra (true/false) |
| **\`file_get_contents()\`** | Abre, lee **todo** y cierra (mapeo a memoria, más rápido). **Se usa para consumir servicios web.** |
| **\`file_put_contents()\`** | Equivale a \`fopen\` + \`fwrite\` + \`fclose\` |
| \`readfile()\` | Lee y lo envía a la salida |
| \`file()\` | Lee el archivo a un **array** (una línea por elemento) |
| \`fgetcsv()\` / \`fputcsv()\` | Leen / escriben líneas **CSV** (separadas por \`,\` o \`;\`) |

- \`fgetss\` está **obsoleta** (eliminada en PHP 8): usar \`strip_tags\`.
- **\`mixed\`** (PHP 8): tipo que admite cualquier valor; resta ventajas al sistema de tipos.
- **Control**: \`file_exists\`, \`filesize\`, \`unlink\` (borrar). **Posición**: \`rewind\`, \`fseek\`, \`ftell\`.
- **Bloqueos con \`flock\`**: \`LOCK_SH\` (lectura, compartido), \`LOCK_EX\` (escritura, **exclusivo**), \`LOCK_UN\` (liberar), \`LOCK_NB\` (no bloquear al esperar).

**Ejemplo del scraper de la Vuelta**: descarga la página con \`file_get_contents\`, la recorre como árbol con **DOMDocument y XPath**, crea objetos \`Corredor\` y **exporta un CSV** con cabeceras \`Content-Type: text/csv\` y \`Content-Disposition: attachment\`, escribiendo en \`php://output\` con **BOM UTF-8** (para que Excel muestre bien tildes y eñes).

### Problemas de los archivos planos

Lentos con archivos grandes; **búsquedas complicadas**; los **accesos simultáneos** crean cuellos de botella; acceso **secuencial** (para modificar hay que cargarlo todo); **sin niveles de permisos**; problemas de **seguridad**.

**Consumir servicios web en PHP**: \`file_get_contents\` + **\`json_decode\`** (JSON), **\`SimpleXMLElement\`** (XML) o des-serializar objetos PHP en un array asociativo.

## Bases de datos

**Ventajas frente a archivos**: acceso más rápido, consultas más fáciles, **accesos simultáneos**, **acceso aleatorio**, **sistema de privilegios** y más seguridad.

- **MySQL**: SGBD **relacional** (MySQL AB → Sun → **Oracle**), **licencia dual GPL / comercial**, escrito en C y C++. Lo usan Wikipedia, Google, Facebook, Twitter, YouTube.
- **MariaDB**: **derivado de MySQL** con licencia **GPL**, creado por **Michael «Monty» Widenius** (uno de los creadores de MySQL) tras la **compra por Oracle**, pensando que Oracle solo quería frenar la competencia. **Compatible con MySQL**, lo reemplaza y mejora. Lo impulsa la Fundación MariaDB.

**Arquitectura**: el navegador pide \`pagina.php\` → el servidor web ejecuta el intérprete PHP → PHP consulta MySQL → se genera el HTML y se devuelve.

## MySQLi

**MySQL Improved**: interfaz **dual (procedimental y orientada a objetos)**, **sentencias preparadas**, múltiples sentencias, **transacciones** y mejor depuración.

| Paso | Cómo |
|---|---|
| Conectar | \`new mysqli(servidor, usuario, clave)\` (con \`mysqli_report\` para lanzar excepciones) |
| Seleccionar BD | \`$db->select_db("agenda")\` |
| Consultar | \`$db->query($sql)\` → objeto **\`mysqli_result\`**; \`num_rows\` = filas |
| Recorrer | \`$resultado->fetch_array()\` / \`fetch_assoc()\` → cada fila como array asociativo (clave = nombre del campo) |
| Liberar y cerrar | \`$resultado->free()\` y \`$db->close()\` |

**SQL básico**: \`SELECT\`, \`UPDATE\`, \`DELETE\`, \`INSERT INTO\`, \`CREATE DATABASE\`, \`ALTER DATABASE\`, \`CREATE TABLE\`, \`ALTER TABLE\`, \`DROP TABLE\`, \`CREATE INDEX\`, \`DROP INDEX\`.

## Seguridad: inyección SQL y consultas preparadas

Si los datos del usuario se meten directamente en el SQL, alguien puede escribir \`' OR 1=1 --\` y la consulta \`WHERE nombre = '' OR 1=1 --'\` **devuelve todos los registros**.

> **Nunca** ejecutar SQL que venga directamente de campos del usuario (formularios): hay que **prepararlo**.

Las **consultas preparadas** separan **la estructura de la consulta** de **los datos**: el servidor trata los valores **solo como datos, nunca como código SQL**.

\`\`\`php
$stmt = $db->prepare("SELECT * FROM persona WHERE nombre = ?");
$stmt->bind_param("s", $nombre);   // s string · i integer · d double · b blob
$stmt->execute();
$resultado = $stmt->get_result();
\`\`\`

- \`?\` marca cada dato; **\`bind_param\`** asocia cada \`?\` con una variable y su **tipo** (\`"sss"\` = tres strings; \`b\` para imágenes, PDF, vídeos…).
- \`get_result()\` o \`bind_result()\` recuperan los resultados.
- Insertar o modificar: igual, con \`INSERT\`/\`UPDATE\` preparados.

## PDO

**PHP Data Objects**: **capa de abstracción** de acceso a datos; **las mismas funciones sea cual sea el SGBD** (con su driver: \`pdo_mysql\`, \`pdo_sqlite\`, \`pdo_odbc\`…). **Totalmente orientada a objetos**. **No reescribe el SQL ni simula funciones** que el SGBD no tenga.

\`\`\`php
$pdo = new PDO("mysql:host=localhost;dbname=empresa;charset=utf8", "usuario", "password");
$stmt = $pdo->prepare("SELECT * FROM empleados WHERE departamento = :dep AND salario > :salario");
$stmt->execute([':dep' => $departamento, ':salario' => $salario]);
\`\`\`

Admite \`?\` (hay que recordar el **orden**) o **parámetros con nombre** (\`:dep\`): más legibles, menos errores y más fáciles de mantener.

| MySQLi | PDO |
|---|---|
| Solo MySQL/MariaDB | **Varias bases de datos** |
| Procedimental y OO | Solo OO |
| Parámetros \`?\` | \`?\` **y parámetros con nombre** |
| Buena opción si solo se usa MySQL | **Más flexible y elegante** |

## XAMPP

**Entorno de desarrollo local** con **Apache, PHP y MySQL (MariaDB)**; para Windows, Linux y macOS.

- Panel de control → **Start** en Apache y MySQL.
- El contenido web va en **\`C:\\xampp\\htdocs\`** (p. ej. una carpeta \`SEW\`) y se prueba en \`http://localhost/SEW/…\`.
- **Shell** (\`xampp_shell.bat\`): \`mysql --version\`, **\`mysql -u root -p\`** (cliente de MySQL como \`root\`; \`-p\` pide la contraseña) y ejecutar scripts \`.sql\` (crear BD, usuarios, contraseñas y permisos).
`
  },
  {
    id: "s5",
    num: "S5",
    tema: "S5 · Pruebas de usabilidad",
    titulo: "Pruebas de usabilidad",
    resumen: "Por qué y cómo probar (Steve Krug), cuántos usuarios y rondas, y cómo se hacen las pruebas del proyecto LaVuelta2026.",
    md: `## Por qué probar

- Creemos que a los usuarios les gusta lo mismo que a nosotros, pero **cada usuario es único**. Ej.: Flash gusta a unos y no a otros; lo que todos detestan es que **se use mal**.
- Hay cosas apropiadas en unas circunstancias y no en otras, y formas de diseñar claramente erróneas. **La solución siempre es probar.**

## Ideas clave (Steve Krug, *No me hagas pensar*)

- Hay que probar porque **los autores pierden la objetividad**.
- **Probar con un usuario es 100 % mejor que no probar con ninguno.**
- **Un usuario al principio del diseño es mejor que 50 casi al final.**
- La importancia de los usuarios **representativos está sobreestimada**: mejor **probar mucho**.
- Probar **no es aprobar o desaprobar**: es **informar** las decisiones.
- Es un proceso **iterativo**: **hacer → probar → solucionar → volver a probar**.
- Nada sustituye la **reacción en directo** del usuario.

## Cómo se hace

| Pregunta | Respuesta |
|---|---|
| **¿Qué?** | Se encarga al usuario una **tarea concreta** (también una **prueba de captación**: si entiende el sitio, si le gusta y si volvería). Se **registran y cronometran** sus acciones. |
| **¿Cuántos usuarios?** | **3 o 4 por ronda** como mucho. **Mejor muchas rondas** que una con muchos usuarios. |
| **¿Dónde?** | Una oficina con ordenador, dos sillas, cámara y un cable a una tele en otra oficina; o una sola oficina con webcam, captura de pantalla y notas. |
| **¿Quién la dirige?** | Alguien **paciente, buen oyente y razonable**. |
| **¿Quién observa?** | **Cualquiera** que quiera; conviene animar a todo el equipo. |
| **¿Y después?** | Revisar los problemas, modificar el diseño y **volver a probar**. |

**Sistema usable = fácil de aprender + fácil de usar.**

## Pruebas del proyecto LaVuelta2026

- Antes: **pruebas de funcionalidad** en **Chrome, Edge, Firefox y Opera**, y en ordenador, tableta y teléfono. Revisar la **ayuda** para usuarios no informáticos.
- **Tarea**: responder un formulario con preguntas sobre la información del sitio. Resultados en una hoja de cálculo (\`pruebasUsabilidad.xlsx\`): **usuarios en filas, variables en columnas**.
- **3 rondas**, con mejoras entre cada una (en proyectos reales, hasta alcanzar los objetivos).
- **4 usuarios por ronda**, identificados con un **código del 1 al 12** (nada de datos personales: **LOPDGDD 3/2018** y RGPD). **1 con formación informática** (prueba los **tres dispositivos**) y **3 sin ella** (un dispositivo cada uno). Los menos expertos suelen detectar más problemas.
- **Datos por usuario**: código, profesión, edad, género, **pericia informática (0–10)** valorada por el evaluador, **tiempo** (segundos) y dispositivo, si **completó o abandonó**, **comentarios** sobre problemas (lo más importante), **propuestas de mejora** y **valoración (0–10)**.
- **Estadísticas** (por ronda y globales): edad media, % por intervalos de edad (0-20, 20-30, 30-40, 40-65, >65), % por género, % por pericia (0-3, 3-5, 5-7, 7-10), tiempo medio, % que completan y valoración media.
- **Gráficos**: histogramas de edad y de pericia, tarta de género y **diagrama de 4 líneas con la evolución de los tiempos medios** (las tres rondas y el global). **Es el más importante**: los tiempos deberían bajar; si no, hay que explicar las anomalías.
- **Informe**: condiciones, selección de usuarios, qué pasó en cada ronda, mejoras entre rondas, datos globales, conclusiones técnicas y personales. El estudiante hace de **facilitador, observador y anotador**.

**Evaluación**: test en el Campus y preguntas en el **2º parcial** sobre el seminario y el libro de Krug.

**Bibliografía**: Steve Krug, *Don't Make Me Think* (3.ª ed., 2014); Jakob Nielsen, *Designing Web Usability* (2000); Rubin y Chisnell, *Handbook of Usability Testing* (2008).
`
  },
  {
    id: "s6",
    num: "S6",
    tema: "S6 · Computación en la nube",
    titulo: "Computación en la nube",
    resumen: "Qué es la nube, proveedores, tipos de nube (pública, privada, híbrida, multinube), IaaS/PaaS/SaaS/serverless, AWS y cómo crear y conectarse a una máquina virtual en Azure.",
    md: `## Qué es

*Cloud computing* = **computación en la nube**: «la nube» es una **metáfora de Internet** («un todo conectado»).

La nube es el **almacén permanente** de la información, con una **capacidad de procesamiento colosal**, **escalabilidad** (se adapta a la información que generan dispositivos, sensores y personas), **alta disponibilidad** (confianza y fiabilidad), **seguridad** y **bajos costes**.

**Seguridad**: la información se **fracciona y duplica**, y se envía **cifrada** a servidores de distintos lugares del mundo, garantizando la confidencialidad.

## Proveedores principales

| Proveedor | Especialidad |
|---|---|
| **AWS** (Amazon) | **Dominante** en infraestructura y servicios globales. «El ganador de momento». |
| **Microsoft Azure** | Integración empresarial y soluciones **híbridas** |
| **Google Cloud (GCP)** | **Inteligencia artificial** y análisis de datos |
| **IBM Cloud** | Soluciones híbridas y empresariales |
| **Oracle Cloud** | **Bases de datos** |

Los grandes invierten en centros de datos por todo el mundo y en **cables submarinos**.

**5 beneficios de AWS**: pago por uso; escalabilidad instantánea; fiable, redundante y seguro; servicios accesibles por **APIs JSON, REST o SOAP** (con bibliotecas para casi todos los lenguajes); más de 20 años de experiencia.

## Tipos de nube

| Tipo | Qué es |
|---|---|
| **Pública** | Infraestructura **compartida** de un proveedor. Escalabilidad rápida y bajo coste (p. ej. Google Drive). |
| **Privada** | Dedicada a **una sola organización**: más control, seguridad y personalización. En sus instalaciones o en un proveedor externo. |
| **Multinube** | Varias nubes públicas de **distintos proveedores**: evita depender de uno. |
| **Híbrida** | **Pública + privada**: datos sensibles en la privada y aplicaciones en la pública; se mueven cargas según convenga. |

## Estructura y niveles de servicio

Estructura: infraestructura (centros de datos con **contenedores** de servidores) → **capa de hardware escalable** → **capa de infraestructura software** (*grid*, servicios, almacenamiento, colas). El almacenamiento **particiona y reparte los datos automáticamente** al añadir servidores.

| Nivel | Qué ofrece | Ejemplo |
|---|---|---|
| **IaaS** (infraestructura) | Servidores, redes, almacenamiento | **Azure VM** |
| **PaaS** (plataforma) | Entorno para desarrollar apps **sin gestionar hardware** | **Google App Engine** |
| **SaaS** (software) | Aplicaciones listas para usar (normalmente desde el navegador) | **Gmail, Dropbox** |
| **Serverless** | Ejecuta **funciones** sin gestionar servidores; escala solo | **AWS Lambda** |

## Máquina virtual Linux en Azure (lo que se hace en el seminario)

1. Cuenta **Azure para estudiantes** con el correo de la **Universidad de Oviedo**: **no pide tarjeta de crédito** (si la pide, vas mal) y da un crédito gratuito (100 $).
2. Portal → **Máquinas virtuales → Crear**: nombre, imagen **Ubuntu Server** más reciente, tamaño (si no aparece, cambiar de ubicación), autenticación con **clave pública SSH**, puerto de entrada **SSH 22**. El resto por defecto → **Revisar y crear** → descargar el **.pem**.
3. Conectarse:
   - Windows: \`icacls archivo.pem /inheritance:r\` (quitar permisos heredados) y \`ssh -i archivo.pem azureuser@IP\`.
   - macOS/Linux: los mismos comandos \`ssh -i\`.
   - Transferir archivos: \`sftp -i archivo.pem azureuser@IP\` y \`put <archivo>\`.
   - Alternativa gráfica en Windows: **Bitvise** (host = IP, puerto 22, usuario \`azureuser\`, método \`publickey\`, importar el \`.pem\`).

> **Importante**: las máquinas **detenidas también consumen crédito**. Hay que **destruirlas** al terminar.

**Evaluación**: test en el Campus, informe de despliegue en la documentación del proyecto y preguntas en los exámenes de teoría.
`
  },
  {
    id: "s7",
    num: "S7",
    tema: "S7 · Azure: servidor web",
    titulo: "Azure: servidor web (LAMP)",
    resumen: "Qué es un servidor web, Apache y sus módulos, LAMP, e instalación paso a paso de Apache, PHP y MySQL/MariaDB en una máquina Ubuntu de Azure para desplegar el proyecto.",
    md: `## Servidor web y HTTP

- **Servidor web**: programa que **procesa peticiones HTTP y envía respuestas HTTP**.
- **HTTP**: define la sintaxis y semántica con que se comunican clientes, servidores y proxies. **Sin estado** (por eso existen las **cookies**). HTTP/1.1 (1999), HTTP/2 (2015), HTTP/3 (2021). **HTTPS**: extensión segura.

## Apache

- Servidor **HTTP de código abierto**, para páginas **estáticas y dinámicas**. Multiplataforma (Unix/Linux, Windows, Mac).
- Arquitectura **muy modular**: un **núcleo (*core*)** más **módulos** que aportan funcionalidad: \`mod_php\`, \`mod_perl\`, \`mod_python\`, \`mod_ruby\`, \`mod_mono\`…

## LAMP

Infraestructura de Internet formada por:

| Letra | Componente |
|---|---|
| **L** | **Linux** (sistema operativo) |
| **A** | **Apache** (servidor web) |
| **M** | **MySQL / MariaDB / MongoDB** (bases de datos) |
| **P** | **Perl, PHP o Python** (lenguaje) |

## Paso a paso en Azure

**1. Máquina virtual Ubuntu**: Portal de Azure → Máquinas virtuales → Crear. Imagen **Ubuntu Server** más reciente (no beta), tamaño aconsejado **Standard B2ms (2 vCPU, 8 GB)**, autenticación con **clave pública SSH**, puerto **22**. Descargar el **.pem** y anotar nombre e **IP pública**.

**2. Conectarse** (el usuario \`azureuser\` hace de root):

| | Windows | macOS / Linux |
|---|---|---|
| Permisos del .pem | \`icacls archivo.pem /inheritance:r\` | **\`chmod 400 archivo.pem\`** |
| Terminal | \`ssh -i archivo.pem azureuser@IP\` | igual |
| Archivos | \`sftp -i archivo.pem azureuser@IP\` y \`put <archivo>\` | igual |
| Gráfico | **Bitvise** (terminal y ventana SFTP con arrastrar y soltar) | — |

**3. Apache**:

\`\`\`bash
sudo apt-get update && sudo apt upgrade
sudo apt-get install apache2 -y
sudo systemctl status apache2 --no-pager
\`\`\`

Después, en Azure, **abrir el puerto HTTP** añadiendo una **regla de entrada en el grupo de seguridad de red**. Dos configuraciones:

- **Varios usuarios, cada uno con su web**: carpeta \`public_html\` en su *home*; se accede con \`http://IP/~usuario\`.
- **Servidor dedicado a un solo sitio** (lo que se pide): el *document root* **\`/var/www/html\`**, accesible en \`http://IP\`. Para que \`azureuser\` pueda escribir ahí:

\`\`\`bash
sudo groupadd www
sudo usermod -a -G www azureuser          # cerrar sesión y volver a entrar
sudo chown -R root:www /var/www
sudo chmod 2775 /var/www
find /var/www -type d -exec sudo chmod 2775 {} \\;
find /var/www -type f -exec sudo chmod 0664 {} \\;
\`\`\`

**4. PHP** (última versión, repositorio \`ppa:ondrej/php\`):

\`\`\`bash
sudo apt install php8.6 libapache2-mod-php8.6
sudo apt install php8.6-mysql      # mysqli, pdo_mysql y mysqlnd
sudo a2dismod php* && sudo a2enmod php8.6
sudo systemctl restart apache2
\`\`\`

Comprobar con \`php -v\` y un \`info.php\` con \`phpinfo()\` (no dejarlo público). **PHP y MySQL/MariaDB deben ser compatibles** (el módulo \`php-mysql\` de la misma versión que PHP).

**5. MySQL o MariaDB**:

\`\`\`bash
sudo apt install mysql-server -y        # o mariadb-server
mysql --version
sudo systemctl status mysql
php -m | grep -E "mysqli|pdo_mysql|mysqlnd"
sudo mysql
\`\`\`

Prueba: script SQL que crea la base \`agenda\` (tabla \`persona\`), un usuario con \`CREATE USER … IDENTIFIED BY …\`, permisos con **\`GRANT SELECT, INSERT, UPDATE, DELETE ON agenda.* TO …\`** y \`FLUSH PRIVILEGES\`, datos de prueba con \`INSERT\`; luego \`agenda.php\` en \`/var/www/html\`.

**Automatizar**: un script bash (\`instalarApachePHPMySQL.sh\`, con \`set -e\` para parar al primer error) que actualiza, instala Apache, PHP (con extensiones) y MySQL, habilita los servicios y configura los permisos. Se ejecuta con \`sudo bash instalarApachePHPMySQL.sh\`.

## Despliegue de LaVuelta2026

Desplegar el proyecto completo y comprobar HTML, CSS, JS, PHP y MySQL/MariaDB. **Informe en PDF**: cuenta de estudiante (sin tarjeta), máquina Ubuntu, Apache dedicado a un solo sitio, PHP y MySQL/MariaDB compatibles, despliegue y capturas de pantalla.

> **Muy importante**: **eliminar la máquina virtual** al terminar. **Incluso parada consume saldo.**
`
  }
]);
