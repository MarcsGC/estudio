/* =========================================================
   CURSOS, ASIGNATURAS Y APUNTES
   ---------------------------------------------------------
   Para añadir una asignatura, copia un bloque { ... } dentro de
   "asignaturas" y cambia los datos.

   - id:      nombre corto sin espacios ni tildes (se usa en las rutas
              y en el nombre del archivo de preguntas)
   - temas:   orden en que salen los temas. Usa los mismos nombres
              en los PDFs y en las preguntas.
   - apuntes: opcional. true si hay apuntes explicados en data/apuntes/<curso>/<id>.js
              (o un texto, p. ej. "Resúmenes por tema", que se usa como título de la sección)
   - parciales: opcional. Qué temas entran en cada examen parcial.
   - pdfs:    lista de apuntes. "archivo" es la ruta dentro del repositorio.
              Si no es un PDF (.sh, .php, .zip…) sale como archivo para descargar.
   ========================================================= */

window.SITIO = {
  titulo: "Mi web de estudio",
  subtitulo: "Apuntes del campus y tests para repasar, organizados por curso, asignatura y tema."
};

window.CURSOS = [
  {
    id: "3",
    corto: "3º",
    nombre: "3º curso",
    descripcion: "Grado en Ingeniería Informática del Software · Universidad de Oviedo",
    asignaturas: [
      {
        id: "sew",
        nombre: "Software y Estándares para la Web",
        descripcion: "Lenguajes de marcado, HTML5 y CSS, tecnologías XML, computación en el cliente (JavaScript) y en el servidor (PHP y MySQL), y seminarios.",
        color: "#2f5d8a",
        apuntes: "Resúmenes por tema",
        temas: [
          "T1 · Lenguajes de marcado",
          "T2 · HTML5",
          "T3 · Lenguajes de presentación",
          "T4 · CSS",
          "T5 · CSS: posicionamiento y maquetación",
          "T6 · Diseño con estándares",
          "T7 · XML: introducción",
          "T8 · XML: DTD",
          "T9 · XML Schema",
          "T10 · XPath",
          "T11 · XSLT",
          "T12 · Procesamiento de XML",
          "S1-2 · Usabilidad",
          "S3 · Adaptabilidad",
          "S4 · Accesibilidad",
          "T13 · Computación en la Web",
          "T14 · Lenguajes de script",
          "T15 · JavaScript",
          "T16 · Tecnologías JavaScript",
          "T17 · Computación en el servidor",
          "T18 · PHP",
          "T19 · PHP y MySQL",
          "S5 · Pruebas de usabilidad",
          "S6 · Computación en la nube",
          "S7 · Azure: servidor web"
        ],
        /* Qué temas entran en cada parcial (salen como botones al elegir temas) */
        parciales: [
          { nombre: "1º parcial", temas: ["T1 · Lenguajes de marcado", "T2 · HTML5", "T3 · Lenguajes de presentación", "T4 · CSS", "T5 · CSS: posicionamiento y maquetación", "T6 · Diseño con estándares", "T7 · XML: introducción", "T8 · XML: DTD", "T9 · XML Schema", "T10 · XPath", "T11 · XSLT", "T12 · Procesamiento de XML", "S1-2 · Usabilidad", "S3 · Adaptabilidad"] },
          { nombre: "2º parcial", temas: ["S4 · Accesibilidad", "T13 · Computación en la Web", "T14 · Lenguajes de script", "T15 · JavaScript", "T16 · Tecnologías JavaScript", "T17 · Computación en el servidor", "T18 · PHP", "T19 · PHP y MySQL", "S5 · Pruebas de usabilidad", "S6 · Computación en la nube", "S7 · Azure: servidor web"] }
        ],
        pdfs: [
          { titulo: "Lenguajes de marcado", archivo: "pdfs/3/sew/01-lenguajes-de-marcado.pdf", tema: "T1 · Lenguajes de marcado", nota: "14 diapositivas" },
          { titulo: "HTML5", archivo: "pdfs/3/sew/02-html5.pdf", tema: "T2 · HTML5", nota: "180 diapositivas" },
          { titulo: "Lenguajes de presentación", archivo: "pdfs/3/sew/03-lenguajes-de-presentacion.pdf", tema: "T3 · Lenguajes de presentación", nota: "20 diapositivas" },
          { titulo: "CSS - Cascading Style Sheets", archivo: "pdfs/3/sew/04-css.pdf", tema: "T4 · CSS", nota: "98 diapositivas" },
          { titulo: "CSS - Técnicas de posicionamiento y maquetación", archivo: "pdfs/3/sew/05-css-posicionamiento.pdf", tema: "T5 · CSS: posicionamiento y maquetación", nota: "69 diapositivas" },
          { titulo: "Diseño con estándares", archivo: "pdfs/3/sew/06-diseno-con-estandares.pdf", tema: "T6 · Diseño con estándares", nota: "55 diapositivas" },
          { titulo: "XML: introducción", archivo: "pdfs/3/sew/07-xml-introduccion.pdf", tema: "T7 · XML: introducción", nota: "109 diapositivas" },
          { titulo: "DTD (Document Type Definition)", archivo: "pdfs/3/sew/08-xml-dtd.pdf", tema: "T8 · XML: DTD", nota: "69 diapositivas" },
          { titulo: "Esquemas XML (XML Schema)", archivo: "pdfs/3/sew/09-xml-schema.pdf", tema: "T9 · XML Schema", nota: "130 diapositivas" },
          { titulo: "XPath", archivo: "pdfs/3/sew/10-xpath.pdf", tema: "T10 · XPath", nota: "35 diapositivas" },
          { titulo: "Transformación de documentos XML (XSLT)", archivo: "pdfs/3/sew/11-xslt.pdf", tema: "T11 · XSLT", nota: "148 diapositivas" },
          { titulo: "Procesamiento y generación de XML", archivo: "pdfs/3/sew/12-procesamiento-xml.pdf", tema: "T12 · Procesamiento de XML", nota: "126 diapositivas" },
          { titulo: "Seminario 1: Usabilidad en la Web (parte 1)", archivo: "pdfs/3/sew/s1-usabilidad-parte1.pdf", tema: "S1-2 · Usabilidad", nota: "63 diapositivas" },
          { titulo: "Seminario 2: Usabilidad en la Web (parte 2)", archivo: "pdfs/3/sew/s2-usabilidad-parte2.pdf", tema: "S1-2 · Usabilidad", nota: "67 diapositivas" },
          { titulo: "Seminario 3: Adaptabilidad en la Web", archivo: "pdfs/3/sew/s3-adaptabilidad.pdf", tema: "S3 · Adaptabilidad", nota: "64 diapositivas" },
          { titulo: "Seminario 4: Accesibilidad en la Web", archivo: "pdfs/3/sew/s4-accesibilidad.pdf", tema: "S4 · Accesibilidad", nota: "142 diapositivas" },
          { titulo: "Cliente · Tema 1: Computación en la Web", archivo: "pdfs/3/sew/13-computacion-web.pdf", tema: "T13 · Computación en la Web", nota: "73 diapositivas" },
          { titulo: "Cliente · Tema 2: Lenguajes de script", archivo: "pdfs/3/sew/14-lenguajes-de-script.pdf", tema: "T14 · Lenguajes de script", nota: "100 diapositivas" },
          { titulo: "Cliente · Tema 3: El lenguaje JavaScript", archivo: "pdfs/3/sew/15-javascript.pdf", tema: "T15 · JavaScript", nota: "298 diapositivas" },
          { titulo: "Cliente · Tema 4: Tecnologías y recursos relacionados con JavaScript", archivo: "pdfs/3/sew/16-tecnologias-javascript.pdf", tema: "T16 · Tecnologías JavaScript", nota: "221 diapositivas · jQuery, Ajax, JSON, servicios web y APIs de HTML5" },
          { titulo: "Servidor · Tema 1: Computación en el servidor", archivo: "pdfs/3/sew/17-computacion-servidor.pdf", tema: "T17 · Computación en el servidor", nota: "27 diapositivas" },
          { titulo: "Servidor · Tema 2: El lenguaje PHP", archivo: "pdfs/3/sew/18-php.pdf", tema: "T18 · PHP", nota: "117 diapositivas" },
          { titulo: "Servidor · Tema 3: Archivos y bases de datos. PHP y MySQL", archivo: "pdfs/3/sew/19-php-mysql.pdf", tema: "T19 · PHP y MySQL", nota: "214 diapositivas" },
          { titulo: "Seminario 5: Pruebas de usabilidad", archivo: "pdfs/3/sew/s5-pruebas-usabilidad.pdf", tema: "S5 · Pruebas de usabilidad", nota: "36 diapositivas" },
          { titulo: "Seminario 6: Computación en la nube", archivo: "pdfs/3/sew/s6-computacion-nube.pdf", tema: "S6 · Computación en la nube", nota: "93 diapositivas" },
          { titulo: "Seminario 7: Azure – Servidor Web", archivo: "pdfs/3/sew/s7-azure-servidor-web.pdf", tema: "S7 · Azure: servidor web", nota: "125 diapositivas" },
          { titulo: "Script InstalarApachePHPMySQL.sh", archivo: "pdfs/3/sew/s7-archivos/InstalarApachePHPMySQL.sh", tema: "S7 · Azure: servidor web", nota: "Archivo del seminario 7 · instala Apache, PHP y MySQL en Ubuntu" },
          { titulo: "index.html de prueba", archivo: "pdfs/3/sew/s7-archivos/index.html", tema: "S7 · Azure: servidor web", nota: "Archivo del seminario 7" },
          { titulo: "info.php de prueba", archivo: "pdfs/3/sew/s7-archivos/info.php", tema: "S7 · Azure: servidor web", nota: "Archivo del seminario 7 · llama a phpinfo()" }
        ]
      }

      ,{
        id: "ds",
        nombre: "Diseño del Software",
        descripcion: "Diseño orientado a objetos: modelo de objetos, jerarquías, principios SOLID y GRASP, y patrones de diseño (GoF).",
        color: "#6b4f9a",
        apuntes: true,
        temas: [
          "T2 · Elementos del modelo de objetos",
          "T3 · Jerarquías",
          "T4 · Principios de diseño OO",
          "T5 · Introducción a los patrones",
          "T6 · Strategy",
          "T7 · Factorías",
          "T8 · Composite",
          "T9 · State",
          "T10 · Template Method",
          "T11 · Adapter",
          "T12 · Command",
          "T13 · Decorator",
          "T14 · Observer",
          "T15 · Visitor",
          "T16 · Prototype"
        ],
        pdfs: [
          { titulo: "Tema 2: Elementos del modelo de objetos", archivo: "pdfs/3/ds/02-elementos-modelo-objetos.pdf", tema: "T2 · Elementos del modelo de objetos", nota: "171 diapositivas" },
          { titulo: "Tema 3: Jerarquías (interfaces y clases abstractas)", archivo: "pdfs/3/ds/03-jerarquias.pdf", tema: "T3 · Jerarquías", nota: "230 diapositivas" },
          { titulo: "Tema 4: Principios de diseño orientado a objetos (SOLID y GRASP)", archivo: "pdfs/3/ds/04-principios-oo.pdf", tema: "T4 · Principios de diseño OO", nota: "291 diapositivas" },
          { titulo: "Tema 5: Introducción a los patrones de diseño", archivo: "pdfs/3/ds/05-intro-patrones.pdf", tema: "T5 · Introducción a los patrones", nota: "202 diapositivas" },
          { titulo: "Tema 6: Strategy", archivo: "pdfs/3/ds/06-strategy.pdf", tema: "T6 · Strategy", nota: "110 diapositivas" },
          { titulo: "Tema 7: Factorías (Factory Method y Abstract Factory)", archivo: "pdfs/3/ds/07-factorias.pdf", tema: "T7 · Factorías", nota: "224 diapositivas" },
          { titulo: "Tema 8: Composite", archivo: "pdfs/3/ds/08-composite.pdf", tema: "T8 · Composite", nota: "50 diapositivas" },
          { titulo: "Tema 9: State", archivo: "pdfs/3/ds/09-state.pdf", tema: "T9 · State", nota: "75 diapositivas" },
          { titulo: "Tema 10: Template Method", archivo: "pdfs/3/ds/10-template-method.pdf", tema: "T10 · Template Method", nota: "53 diapositivas" },
          { titulo: "Tema 11: Adapter", archivo: "pdfs/3/ds/11-adapter.pdf", tema: "T11 · Adapter", nota: "53 diapositivas" },
          { titulo: "Tema 12: Command", archivo: "pdfs/3/ds/12-command.pdf", tema: "T12 · Command", nota: "72 diapositivas" },
          { titulo: "Tema 13: Decorator", archivo: "pdfs/3/ds/13-decorator.pdf", tema: "T13 · Decorator", nota: "91 diapositivas" },
          { titulo: "Tema 14: Observer", archivo: "pdfs/3/ds/14-observer.pdf", tema: "T14 · Observer", nota: "75 diapositivas" },
          { titulo: "Tema 15: Visitor", archivo: "pdfs/3/ds/15-visitor.pdf", tema: "T15 · Visitor", nota: "105 diapositivas" },
          { titulo: "Tema 16: Prototype", archivo: "pdfs/3/ds/16-prototype.pdf", tema: "T16 · Prototype", nota: "68 diapositivas" }
        ]
      }

      /* Plantilla para otra asignatura (borra la barra-asterisco de esta
         línea y la del final del bloque para activarla):
      ,{
        id: "mi-asignatura",
        nombre: "Nombre de la asignatura",
        descripcion: "Profesor/a, cuatrimestre…",
        color: "#8a4b2f",
        temas: ["Tema 1", "Tema 2", "Tema 3"],
        pdfs: [
          { titulo: "Tema 1 - Introducción", archivo: "pdfs/3/mi-asignatura/tema1.pdf", tema: "Tema 1" }
        ]
      }
      */
    ]
  }

  /* Cuando pases de curso, añade otro bloque igual con id: "4" */
];
