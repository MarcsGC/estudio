/* =========================================================
   APUNTES EXPLICADOS DE: Diseño del Software (3º)
   ---------------------------------------------------------
   Cada apunte:
     id:      nombre corto (se usa en la dirección de la página)
     num:     número del tema que se muestra en la tarjeta
     tema:    igual que en data/cursos.js (enlaza con el PDF y los tests)
     titulo, resumen
     md:      el texto en Markdown, entre comillas invertidas.
              Los diagramas van en bloques ```mermaid (clases y secuencia).
   ========================================================= */

registrarApuntes("3", "ds", [
  {
    id: "guia",
    num: "★",
    tema: "",
    titulo: "Cómo estudiar DS y cómo es el examen",
    resumen: "Qué preguntan, cómo responder una pregunta de patrón y un mapa de toda la asignatura.",
    md: `## Qué es esta asignatura, en una frase

Diseño del Software (DS) va de **repartir responsabilidades entre objetos** de forma que el programa aguante bien los cambios. Todo lo demás (interfaces, SOLID, GRASP, patrones) son herramientas para eso.

La idea que el profesor repite en todos los temas:

> **No basta con decidir *qué* hay que hacer: hay que decidir *quién* lo hace.**
> Si el diseño se llena de \`if\`/\`switch\` que preguntan «¿de qué tipo eres?», casi siempre falta un objeto (una interfaz) al que delegar.

## Mapa de la asignatura

| Bloque | Temas | Idea clave |
|---|---|---|
| Fundamentos | T2 Elementos del modelo de objetos | Mensajes, encapsulación, enlace dinámico → polimorfismo. Diseñar por responsabilidades, nunca por atributos. |
| | T3 Jerarquías | Interfaces = contratos que pide un cliente. Clases abstractas = comodidad para no repetir código. |
| | T4 Principios | Síntomas de mal diseño, SOLID y GRASP. |
| Patrones | T5 Introducción | Qué es un patrón, secciones del GoF, clasificación, «composición antes que herencia». |
| Creación | T7 Factorías, T16 Prototype | Quitar \`new\` concretos del código cliente. |
| Estructurales | T8 Composite, T11 Adapter, T13 Decorator | Cómo se componen los objetos. |
| Comportamiento | T6 Strategy, T9 State, T10 Template Method, T12 Command, T14 Observer, T15 Visitor | Cómo se reparten algoritmos y responsabilidades. |

> Las diapositivas empiezan en el **tema 2**: el tema 1 (presentación de la asignatura) no está entre los PDF.

## Cómo son los exámenes

Los tres exámenes de modelo (2016, enero 2022 y mayo 2023) son **teóricos y de desarrollo**. Se repiten cuatro tipos de pregunta:

1. **Teoría de un patrón**: intención, aplicabilidad, estructura (diagrama de clases), participantes, colaboraciones (diagrama de secuencia) y consecuencias. Han caído Adapter, Strategy y Observer.
2. **Aplicar un patrón a un código**: te dan una clase con un \`if\`/\`instanceof\`/\`switch\` y piden quitarlo con un patrón (Factory Method, Prototype, Strategy…), con código, diagrama y participantes.
3. **Diseñar para un enunciado**: p. ej. facturas con varias cabeceras y pies en orden variable → Decorator (o lista de estrategias).
4. **Preguntas de criterio**: «¿es correcto este diagrama?» (jerarquía de figuras), tabla interfaces vs. clases abstractas, DIP aplicado a un botón y una lámpara, diferencias Strategy/State/Decorator.

Todas están resueltas en el apunte **«Exámenes resueltos»** y como preguntas cortas en la web.

## Plantilla para responder «explica el patrón X»

Sigue siempre el orden del GoF; el profesor lo usa en todas las diapositivas:

1. **Nombre y clasificación**: propósito (creación / estructural / comportamiento) y ámbito (clases / objetos).
2. **Intención**: la frase oficial, casi de memoria.
3. **Motivación**: un ejemplo corto del problema (el de las diapositivas vale).
4. **Aplicabilidad**: «úsese cuando…», dos o tres casos.
5. **Estructura**: diagrama de clases con los nombres genéricos (Context, Strategy, ConcreteStrategy…).
6. **Participantes**: una línea por clase, diciendo su responsabilidad.
7. **Colaboraciones**: quién llama a quién; si piden diagrama de secuencia, dibújalo.
8. **Consecuencias**: ventajas **y** inconvenientes. Relaciónalas con SOLID (OCP, SRP) siempre que puedas.
9. **Patrones relacionados** y diferencias con los que se parecen.

> **Truco**: en las consecuencias suma puntos decir *qué principio se cumple* («se cumple el principio abierto-cerrado porque añadir una estrategia nueva no obliga a tocar el contexto»).

## Cómo dibujar los diagramas en el examen

- **Interfaz**: caja con \`«interface»\` y métodos en cursiva o sin implementación. Realización con flecha discontinua y triángulo hueco.
- **Herencia de clase**: línea continua y triángulo hueco.
- **Asociación / agregación**: línea continua con flecha hacia el objeto referenciado; rombo hueco en el que *contiene* (Composite: \`Composite ◇→ Component\`).
- Pon **notas** con el pseudocódigo de los métodos clave (\`for each o in observers: o.update()\`). El profesor las usa siempre y valen mucho.
- En el diagrama de secuencia: objetos arriba (\`:Clase\`), líneas de vida, mensajes con nombre y orden temporal de arriba abajo.

## Atajos para reconocer el patrón en un enunciado

| Si el enunciado dice… | Piensa en… |
|---|---|
| «distintas formas de hacer lo mismo», «algoritmo intercambiable» | Strategy |
| «el comportamiento depende del estado y cambia solo» | State |
| «añadir funcionalidad a algunos objetos, combinable y en cualquier orden» | Decorator |
| «tratar igual un elemento y un grupo de elementos» (árbol) | Composite |
| «una clase ya existe pero no tiene la interfaz que necesito» | Adapter |
| «deshacer», «cola de peticiones», «botón de menú configurable» | Command |
| «avisar a varios objetos cuando algo cambia» | Observer |
| «muchas operaciones distintas sobre una estructura que casi no cambia» | Visitor |
| «el esqueleto del algoritmo es fijo, los pasos varían» | Template Method |
| «crear un objeto sin saber su clase concreta» / \`if\` que hace \`new\` | Factory Method, Abstract Factory o Prototype |
| «el usuario define nuevos tipos en ejecución», «crear copiando» | Prototype |
`
  },
  {
    id: "elementos",
    num: "2",
    tema: "T2 · Elementos del modelo de objetos",
    titulo: "Elementos del modelo de objetos",
    resumen: "Quién y qué, mensajes, interfaz y tipo, enlace dinámico, estado abstracto y cómo diseñar una clase empezando por sus responsabilidades.",
    md: `## La idea de fondo: no solo *qué*, también *quién*

En la programación estructurada los datos y los algoritmos van separados. Se decide **qué** hay que hacer y se reparte en una jerarquía de funciones: se aplica \`f(x)\` a unos datos y sale un resultado.

En orientación a objetos el modelo cambia: **se le pide a alguien que haga algo**.

\`\`\`java
tú.hazEsto();
\`\`\`

Ya no basta con decidir el qué; también hay que decidir **quién** lo hace. Si aprendes a programar sin «quién», luego no ves la necesidad de introducirlo, y acabas haciendo programación estructurada con clases.

## Encapsulación y mensajes

- **Encapsulación / ocultación de la información**: no se puede acceder directamente al estado interno de un objeto; su representación es invisible desde fuera.
- **Mensaje**: el emisor (cliente) envía al receptor un nombre y unos argumentos. El receptor decide cómo responder.
- **Colaboraciones**: una aplicación OO es una estructura de objetos que cooperan.

Según Rebecca Wirfs-Brock, el resultado del diseño OO es: *un sistema de objetos* que cumple los requisitos, *una descripción del comportamiento público* de esos objetos y *cómo se comunican* entre sí.

Mensajes, peticiones, operaciones y métodos son caras de la misma moneda: **las responsabilidades**.

## Signatura, interfaz y tipo

| Concepto | Definición |
|---|---|
| **Signatura** de un método | Su nombre, los parámetros que recibe y el tipo que devuelve. |
| **Método** | Representa dos cosas: el mensaje que el objeto es capaz de recibir *y* cómo reacciona al recibirlo. |
| **Interfaz** de un objeto | El conjunto de todas sus signaturas públicas: lo que le podemos pedir. |
| **Tipo** | El nombre que denota una interfaz concreta. |

Un objeto puede tener **varios tipos**: parte de su interfaz se describe con un tipo y el resto con otros (por ejemplo, una clase que implementa \`Figura\` y \`Serializable\`). Cada cliente lo ve solo por el tipo que le interesa.

## Síntomas de «programación estructurada encubierta»

Si ves esto en un diseño, no se están repartiendo bien las responsabilidades:

- **Métodos largos**: no se está delegando.
- **Muchas llamadas a métodos del mismo objeto** («C con clases»).
- **Preguntarse *cómo* se calcula algo** (el factorial) en vez de *quién* lo calcula.
- **La típica clase \`Util\`**: no se ha encontrado un «quién».
- **Mezclar operandos y opciones** en los parámetros (lo verás más abajo).

## Enlace dinámico y polimorfismo: la esencia de la OO

- **Enlace dinámico**: la asociación *en tiempo de ejecución* entre una petición a un objeto y el método concreto que la atiende (\`receptor.petición()\`).
- **Polimorfismo**: gracias al enlace dinámico, se puede **sustituir en ejecución un objeto por otro con la misma interfaz**. El emisor no necesita saber a quién envía el mensaje.

> «Y esto, queridos alumnos, es la verdadera esencia de la orientación a objetos.»

El ejemplo clásico: dibujar una lista de figuras sin preguntar de qué tipo es cada una.

\`\`\`java
class Dibujo {
    private List<Figura> figuras = new ArrayList<>();

    public void dibujar() {
        for (Figura figura : figuras)
            figura.dibujar();   // cada figura sabe dibujarse
    }
}
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Figura {
    <<interface>>
    +dibujar()
  }
  Dibujo o--> "*" Figura : figuras
  Figura <|.. Circulo
  Figura <|.. Rectangulo
  class Circulo {
    +dibujar()
  }
  class Rectangulo {
    +dibujar()
  }
\`\`\`

## Cómo se diseña una clase

1. **Elegir el nombre** de ese conjunto de responsabilidades.
2. **Elegir las responsabilidades y definir los métodos** (la interfaz pública).
3. **Implementarla**: aquí, y solo aquí, aparecen los atributos.

Fíjate en la separación entre los pasos 2 y 3. Ejemplo del cronómetro:

\`\`\`java
// Paso 2: qué se le puede pedir
class Cronómetro {
    public void ponerEnMarcha() { ... }
    public void parar() { ... }
    public long tiempoTranscurrido() { ... }
}

// Paso 3: los atributos surgen al implementar
class Cronómetro {
    private boolean parado;
    private long horaDeComienzo;
    private long tiempo;

    public void ponerEnMarcha() { horaDeComienzo = System.currentTimeMillis(); }
    public void parar() {
        parado = true;
        tiempo = System.currentTimeMillis() - horaDeComienzo;
    }
    public long tiempoTranscurrido() { return tiempo; }
}
\`\`\`

### Para qué sirven los atributos

Los atributos son **la memoria del objeto (no su cerebro)**. Sirven para dos cosas: guardar el estado entre peticiones y dar soporte a la implementación. Si la clase se implementara de otra forma, saldrían otros atributos. A los clientes **no les interesan**.

> **Nunca se empieza a diseñar una clase por sus atributos.** Criterio para decidir si algo es atributo: *¿este dato afecta al comportamiento de otra operación como para que haya que recordarlo?*

### Criterios para los métodos

- **No hacer asunciones**: un objeto no puede presuponer una secuencia concreta de mensajes.
- **Cohesión**: el objeto debe centrarse en una única funcionalidad.

## Parámetros: operandos frente a opciones

\`\`\`java
class Printer {
    public void print(String document, PaperSize paperSize,
                      boolean color, Orientation orientation) { ... }
}
\`\`\`

Si mañana aparece un **modo ahorro de tinta** y lo añadimos como parámetro, **rompemos a todos los clientes** de la impresora.

- **Operandos**: la información imprescindible para que la operación pueda hacerse (el documento). Suelen ser estables.
- **Opciones**: todo lo que no es imprescindible. Indican *formas* de hacer la operación. Pista: *¿se le puede dar un valor por defecto?* Entonces es una opción.

Solución: los operandos van como parámetros y las opciones pasan a ser **estado del objeto**, configurado con \`set\`:

\`\`\`java
class Printer {
    public void print(String document) { /* según cómo esté configurada */ }
    public void setPaperSize(PaperSize paperSize) { ... }
    public void setColor(boolean color) { ... }
    public void setOrientation(Orientation orientation) { ... }
}
\`\`\`

Si ahora se añade \`setEcoMode\`, los clientes no se enteran, *aunque la estén usando*: quien configura la impresora puede activarla y pasársela a otro objeto (\`pepe.trabaja(impresora)\`) que no sabe nada del modo ahorro.

> Mezclar operandos y opciones es otro síntoma de programación estructurada encubierta: significa no haber entendido aún la noción de **estado** de un objeto.

## Estado de un objeto: abstracto frente a concreto

La definición «el estado es la combinación de los valores de sus atributos» es pobre: define algo muy importante en función de algo irrelevante (los atributos).

- **Estado concreto**: definido por los atributos. Depende de la implementación.
- **Estado abstracto**: definido por **las respuestas a los mensajes**. Es el que interesa.

> Dos objetos tienen el mismo estado si, ante la misma secuencia (infinita) de mensajes, dan las mismas respuestas. Es decir, **si se comportan igual**.

Ejemplo: una clase \`Temperatura\` guarda los grados en Fahrenheit y le pedimos Celsius. Si internamente convierte y guarda Celsius, los atributos cambian pero **el estado no**, porque las respuestas son las mismas.

## Métodos de acceso: la verdadera razón

\`getEdad()\`/\`setEdad()\` parecen «lo mismo que un atributo público con más código». Sus ventajas:

1. **Controlar la modificación**: se puede validar (\`if (edad < 0 || edad > 120) throw …\`) y se sabe quién corrompe los datos.
2. La importante: **ocultar la información** (criterio de independencia). Si cambiamos \`edad\` por \`fechaDeNacimiento\`, \`getEdad()\` sigue igual y los clientes no se enteran.

> **Criterio de independencia**: una clase no debe saber de otra ni su implementación, ni sus atributos, ni sus modos de operación. Solo los mensajes que puede recibir.

Ojo: si los getters/setters se generan a partir de los atributos (y no de lo que necesitan los clientes), cambiarán cada vez que cambie la implementación y no ganas nada.

## Pequeña guía de diseño basado en responsabilidades

Lo difícil es **extraer responsabilidades y saber a quién asignarlas**. Hay que centrarse en el *qué*, pero sin separarlo nunca del *quién*.

1. **Elegir una tarea** (el qué): extraer la responsabilidad.
2. **Decidir quién la hace**: ¿alguna clase o interfaz que ya tengamos? Si no, acabamos de descubrir una nueva, y con una responsabilidad concreta.
3. **Decidir los mensajes**: atómicos (para poder combinarlos), con solo la información imprescindible, aprovechando que los objetos recuerdan su estado.
4. **Implementar**, sin errores: constructores que dejen el objeto en estado válido, salir de cada método en estado válido, comprobar parámetros. **No preocuparse por la eficiencia hasta el final**: no tiene sentido optimizar algo que puede desaparecer al refactorizar.

Los **patrones de diseño** ayudan en los pasos 2 y 3.

## Fichas CRC

**Clase – Responsabilidades – Colaboraciones** (Beck y Cunningham). Una ficha por clase con su nombre, lo que hace y con quién colabora. Sirven para repartir responsabilidades «jugando» los escenarios antes de programar (el ejemplo de las diapositivas es Modelo-Vista-Controlador).
`
  },
  {
    id: "jerarquias",
    num: "3",
    tema: "T3 · Jerarquías",
    titulo: "Jerarquías: interfaces y clases abstractas",
    resumen: "Herencia de interfaz frente a herencia de implementación, para qué sirven de verdad las clases abstractas y la tabla comparativa que cae en el examen.",
    md: `## El problema de partida: diseñar por atributos

\`\`\`java
class Dibujo {
    private Rectángulo[] rectángulos = new Rectángulo[30];
    private int contador = 0;

    public void dibujar() {
        for (int i = 0; i < contador; i++) {
            System.out.println(rectángulos[i].x1 + ", " + rectángulos[i].y1);
            System.out.println(rectángulos[i].x2 + ", " + rectángulos[i].y2);
        }
    }
}
\`\`\`

¿Qué pasa si el rectángulo pasa a definirse con un punto, un ancho y un alto? **Hay que cambiar \`Dibujo\`**, y no debería. ¿Y si queremos añadir círculos? Otra vez a cambiar \`Dibujo\`.

Dos problemas:

1. **Se ha diseñado a partir de los atributos.** Daría igual usar \`getX1()\`: si los métodos se derivan de los atributos y no de lo que necesita el cliente, cambian con ellos.
2. **El dibujo tiene que conocer a cada clase** con la que colabora y tratarla por separado.

La pregunta correcta es: **¿qué necesita el dibujo de los objetos con los que colabora?** Que sepan dibujarse. Y se lo exige **mediante una interfaz**:

\`\`\`java
interface Figura { void dibujar(); }

class Dibujo {
    private List<Figura> figuras = new ArrayList<>();
    public void dibujar() {
        for (Figura figura : figuras) figura.dibujar();
    }
}
\`\`\`

¿Tiene sentido crear objetos «Figura»? No. ¿El dibujo necesita una implementación concreta? Tampoco. Por eso es una **interfaz** y no una clase.

## Las interfaces comunican objetos que no se conocen

Ejemplo del **jefe** que necesita delegar en alguien que sepa bailar. ¿Tiene que ser alguien concreto? No. ¿Puede ser cualquiera? Tampoco: tiene que saber bailar. El jefe expresa esa condición como un **contrato**:

\`\`\`java
interface EmpleadoBailón { void baila(); }

class Jefe {
    public void contrata(EmpleadoBailón empleado) { ... }
    public void trabaja() { empleado.baila(); }
}

class Británico implements EmpleadoBailón {
    public void baila() { System.out.println("Y con salero, como buen inglés."); }
}
class Catedrático implements EmpleadoBailón {
    public void baila() { System.out.println("¡Ahora se lo mando a mi ayudante!"); }
}
\`\`\`

\`Británico\` y \`Catedrático\` no tienen por qué compartir ninguna herencia de implementación, pero se pueden sustituir el uno por el otro. Y el contrato **se comprueba estáticamente**, en compilación.

## Dos tipos de herencia

| Herencia de **interfaz** | Herencia de **implementación** |
|---|---|
| Declaramos el compromiso de implementar unos tipos. | Creamos una clase a partir de la implementación de otra. |
| Define **tipos y subtipos**. | Es un mecanismo de **reutilización de código**. |

> **Criterio de diseño**: cuando un objeto deba delegar ciertas operaciones en otro, **se las exigirá mediante una interfaz**. Importan los mensajes que acepta el objeto, no de quién ha heredado su implementación.

## Reutilización sin acoplamiento

Ejemplo de la **Ordenatriz** y el **Detective**:

\`\`\`java
interface Ordenable { boolean anteriorA(Ordenable otro); }
interface Buscable  { boolean igualA(Object id); boolean menorQue(Object id); }

class Ordenatriz { public void ordena(Ordenable[] elementos) { ... } }
class Detective  { public int buscar(Buscable[] elementos, Object id) { ... } }

class Persona implements Ordenable, Buscable { ... }
\`\`\`

Tres módulos que pudieron escribir **personas distintas, en momentos distintos y sin conocerse**. Si \`ordena\` hubiese pedido una clase concreta, no habría sido posible: ¡\`Persona\` ni siquiera existía cuando se escribió la ordenatriz!

## Clases abstractas: sus dos únicos usos

### 1. Factorizar código propio (quitar código repetido)

\`\`\`java
interface Adepto { void dameTusPosesiones(); void duerme(); void trabaja(); void habla(); }

abstract class AbstractAdepto implements Adepto {
    public void dameTusPosesiones() { System.out.println("Ni un duro"); }
    public void duerme()  { System.out.println("zzzZZZzzz"); }
    public void trabaja() { System.out.println("zzzZZZzzz"); }
}
class Jubilado extends AbstractAdepto {
    public void habla() { System.out.println("¡Esta obra va muy lenta!"); }
}
class Catedrático extends AbstractAdepto {
    public void habla() { System.out.println("¡El COBOL es el futuro, queridos alumnos!"); }
}
\`\`\`

\`AbstractAdepto\` es una **clase base abstracta**: deja sin implementar lo que no es común, así que no se puede instanciar. Si implementa *todos* los métodos se llama **clase base concreta** y suele llamarse \`Default…\` o \`Standard…\`.

### 2. Facilitar la extensión (las da el autor del framework)

Quien crea una interfaz suele acompañarla de **implementaciones predeterminadas**, totales o parciales. Para implementar la interfaz, miramos primero qué nos dan hecho y escogemos lo más cercano; si nada sirve, se implementa desde cero.

Ejemplos: \`Tool\` y \`AbstractTool\`, \`Drawing\` y \`StandardDrawing\` (JHotDraw); \`PersonaTrabajadora\` / \`PersonaChigrera\` en las diapositivas.

> Fíjate en el **papel secundario de la herencia de clases**: solo sirve para evitar código duplicado o para que implementar interfaces sea más cómodo. Si todos los métodos fueran distintos en cada clase, no habría clases abstractas.

### Ampliar un método heredado: \`super\`

Si no quieres sustituir toda la implementación heredada sino ampliarla:

\`\`\`java
class Catedrático extends AbstractAdepto {
    public void trabaja() {
        System.out.println("¡Que alguien escriba un artículo!");
        super.trabaja();
        System.out.println("¡Ponme como autor!");
    }
}
\`\`\`

### Implementaciones parciales: \`protected abstract\`

Todos los cantaores deben **carraspear** antes y **esquivar tomates** después; lo que cantan varía. En vez de copiar el principio y el final en cada clase:

\`\`\`java
abstract class AbstractCantaor implements Cantaor {
    public void canta() {
        System.out.println("Carraspea");
        cuandoQuieraMaestro();          // la parte específica
        System.out.println("Esquiva tomates");
    }
    protected abstract void cuandoQuieraMaestro();
}

class Jubilado extends AbstractCantaor {
    protected void cuandoQuieraMaestro() { System.out.println("Soy mineroooOOOooo..."); }
}
\`\`\`

La clase base tiene la parte obligatoria y las derivadas aportan la específica. **Para esto es \`protected\`**: indica que hay que completar una implementación parcial. (Es el germen del patrón **Template Method**.)

### «Añadir métodos en la subclase»: la falsa ventaja

Se dice que la ventaja de la OO es coger una clase hecha y añadirle operaciones. En la práctica **no mucho**: los clientes usan los objetos a través de una interfaz, que no tiene los métodos añadidos, y no saben de qué clase concreta es el objeto. La **verdadera gran ventaja es poder sustituir unos objetos por otros**.

## Jerarquías de interfaces: nunca una mera clasificación

Los métodos tradicionales (sacar entidades y relaciones «es un», «tiene un»…) no sirven: ¿el círculo *es un* punto con radio o *tiene* un punto? ¿El cuadrado es un rectángulo o al revés? Preguntas sin respuesta, porque se está clasificando, no diseñando.

### Pregunta de examen: ¿es correcto este diseño?

\`\`\`mermaid
classDiagram
  direction TB
  class Figura {
    <<interface>>
  }
  class FiguraSinVertice {
    <<interface>>
  }
  class FiguraPoligonal {
    <<interface>>
  }
  Dibujo o--> "*" Figura
  Figura <|-- FiguraSinVertice
  Figura <|-- FiguraPoligonal
  FiguraSinVertice <|.. Circulo
  FiguraSinVertice <|.. Elipse
  FiguraPoligonal <|.. Triangulo
\`\`\`

**Respuesta: depende.** Las interfaces surgen por la necesidad de un cliente de declarar unas responsabilidades. Por tanto:

- **Nunca** debe surgir una jerarquía como mera clasificación.
- **No** se trata de buscar un árbol equilibrado.
- Basta con comprobar que **toda interfaz tiene al menos un cliente que la use**.

\`FiguraPoligonal\` tiene sentido **si existe algún cliente** que trabaje solo con polígonos, por ejemplo:

\`\`\`java
class HerramientaX {
    void manipula(FiguraPoligonal polígono) {
        List<Punto> puntos = polígono.getPuntos();
        ...
    }
}
\`\`\`

Pero eso **no obliga** a crear \`FiguraSinVertice\` «para que quede simétrico». Si nadie la usa, sobra.

> Está mal *empezar* un diseño haciendo jerarquías. Cuando un objeto necesita delegar una responsabilidad, se saca a una interfaz y, a partir de ahí, aparece una jerarquía (normalmente de un solo nivel) de alternativas de implementación. Sin cliente que lo pida, la jerarquía no tiene sentido.

## Jerarquías de clases abstractas

Las clases abstractas surgen del **implementador** de la interfaz, para facilitarse el trabajo. Como son un detalle de implementación (la interfaz hace de cortafuegos), **se pueden reestructurar libremente** sin afectar a los clientes.

## La tabla del examen: interfaces frente a clases abstractas

Cayó tal cual en 2016. Apréndetela:

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en la que se originan** | Extracción de responsabilidades (un cliente necesita delegar). | Facilitar nuevas implementaciones / no repetir código. |
| **Quién las crea** | Analista / diseñador. | Programador. |
| **¿Raíz de la jerarquía?** | Sí. | No (cuelgan de una interfaz). |
| **Importancia en el paradigma** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. Sin ellas no hay polimorfismo. | Comodidad: es un mero «cortar y pegar». Sin ellas el lenguaje seguiría siendo OO. |
| **Qué hacen con las operaciones de sus ancestros** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales (\`protected abstract\`). |
| **Impacto de sus cambios** | Alto: es un contrato que afecta a varios programadores. | Bajo: la interfaz hace de cortafuegos. |
`
  },
  {
    id: "principios",
    num: "4",
    tema: "T4 · Principios de diseño OO",
    titulo: "Principios de diseño OO: síntomas, SOLID y GRASP",
    resumen: "Los siete síntomas de un mal diseño, los cinco principios SOLID con sus ejemplos y los principios GRASP para repartir responsabilidades.",
    md: `## Síntomas de un mal diseño

Son los «olores» que indican que algo va mal. Apréndete el nombre y la definición corta:

| Síntoma | Qué es |
|---|---|
| **Rigidez** | Resistencia al cambio: un cambio simple provoca una **cascada de cambios** en módulos dependientes. Lo que se estimó en dos días acaba llevando dos semanas. |
| **Fragilidad** | Un cambio en una parte provoca **fallos en partes no relacionadas**. Arreglarlos crea más fallos: los módulos que «todo el mundo sabe que habría que rediseñar». |
| **Inmovilidad** | Es difícil separar el código en **componentes reutilizables** en otros sistemas; el esfuerzo y el riesgo de separarlos es demasiado grande. |
| **Viscosidad** | Es **más fácil hacer las cosas mal que bien**. Del *software*: respetar el diseño cuesta más que meter un «hack». Del *entorno*: si compilar o probar es lento, condiciona las decisiones. |
| **Complejidad innecesaria** | El diseño tiene elementos que no se usan, por querer **anticipar cambios** que quizá nunca lleguen (sobrediseño). *Do the simplest thing that could possibly work* / YAGNI: *You aren't going to need it*. |
| **Repetición innecesaria** | Código duplicado («copiar y pegar»). Cada cambio cuesta más y es propenso a errores. |
| **Opacidad** | Código difícil de entender. Hay que escribirlo para quien lo va a leer: se lee 10 veces más de lo que se escribe (Robert C. Martin). |

## SOLID

Cinco principios de Robert C. Martin (*Uncle Bob*).

### SRP · Principio de responsabilidad única

> **Una clase debería tener un único motivo para cambiar.**

Responsabilidad = **razón para el cambio**. Si se te ocurre más de un motivo por el que la clase cambiaría, tiene más de una responsabilidad.

**Ejemplo \`Rectangle\`**: tiene \`draw()\` y \`area()\`. Lo usan una aplicación de geometría (nunca dibuja) y una aplicación gráfica. La de geometría arrastra la GUI, y un cambio pedido por una afecta a la otra (aunque solo sea recompilar, probar y desplegar). Solución: separar \`GeometricRectangle\` (\`area()\`) del rectángulo que se dibuja.

\`\`\`mermaid
classDiagram
  direction LR
  GeometriaComputacional --> GeometricRectangle
  AplicacionGrafica --> Rectangle
  Rectangle --> GeometricRectangle
  Rectangle --> GUI
  class GeometricRectangle {
    +area() double
  }
  class Rectangle {
    +draw()
  }
\`\`\`

**Ejemplo \`Employee\`**: \`calculatePay()\` (reglas de negocio, cambian a menudo) y \`store()\` (persistencia, puede cambiar el SGBD). Casi nunca van juntas. Con TDD lo verías enseguida: no tiene sentido no poder probar el cálculo del salario hasta tener hecha la base de datos.

### OCP · Principio abierto-cerrado

> **Las clases deben estar abiertas a la extensión pero cerradas a la modificación.**

Los cambios se hacen **añadiendo código nuevo**, no modificando el que ya funcionaba. Es la cura de la rigidez.

Si \`Cliente\` usa directamente la clase concreta \`Servidor\`, cambiar de servidor obliga a cambiar el cliente. Si el cliente depende de una **interfaz** \`Servidor\` con implementaciones, ya está abierto y cerrado.

\`\`\`mermaid
classDiagram
  direction LR
  class Servidor {
    <<interface>>
  }
  Cliente --> Servidor
  Servidor <|.. ServidorImpl
\`\`\`

El otro ejemplo es el \`Dibujo\` con una lista de \`Figura\`: añadir una figura nueva no cambia \`Dibujo\`.

> Es imposible estar cerrado ante *cualquier* cambio. Kent Beck distingue el **diseño ordinario** (lo nuevo encaja en el diseño) del **revolucionario** (la funcionalidad nueva no encaja), que «viola el principio abierto-cerrado casi por definición».

### LSP · Principio de sustitución de Liskov

> **Los subtipos deben poder sustituir a sus tipos base.**

Las funciones que usan referencias a una clase base deben poder usar objetos de cualquier clase derivada **sin saberlo**. Las derivadas extienden la base **sin alterar su comportamiento** ni violar su contrato.

- Ejemplo clásico: \`Cuadrado extends Rectangulo\`. Si \`setAncho()\` en un cuadrado cambia también el alto, un cliente que espera un rectángulo se rompe.
- Síntoma: el cliente necesita \`instanceof\` o *downcasts* para tratar a los subtipos. No debería ni saber que existen.

### ISP · Principio de segregación de interfaces

> **Los clientes no deberían depender de métodos que no usan.** Mejor muchas interfaces específicas que una de propósito general.

Trata las interfaces «gordas» (poco cohesivas). Cada cliente debe ver solo la interfaz mínima que necesita.

**Ejemplo**: mil clientes usan \`Database { void add(); }\`, implementada por \`Account\`. Unos pocos necesitan \`read()\`. Si se añade \`read()\` a \`Database\`, **rompemos a los mil clientes** con un método que ni les interesa. Mejor:

\`\`\`java
public interface Database { void add(); }
public interface DatabaseV2 extends Database { void read(); }

public class AccountWithRead implements DatabaseV2 { ... }

Database db = new Account();             // los mil clientes, intactos
DatabaseV2 db2 = new AccountWithRead();  // los nuevos
db2.read();
\`\`\`

### DIP · Principio de inversión de dependencias

> a. Los módulos de alto nivel no deben depender de los de bajo nivel; **ambos deben depender de abstracciones**.
> b. Las abstracciones no deben depender de los detalles; **los detalles deben depender de las abstracciones**.

**¿Por qué «inversión»?** Los métodos estructurados hacían que la capa de política se apoyara en la de mecanismo, y esta en la de utilidades. En un buen diseño OO cada capa define la **interfaz que necesita** y la de abajo la implementa: la dependencia se invierte.

\`\`\`mermaid
classDiagram
  direction TB
  class MechanismInterface {
    <<interface>>
  }
  class UtilityInterface {
    <<interface>>
  }
  PolicyLayer --> MechanismInterface
  MechanismInterface <|.. MechanismLayer
  MechanismLayer --> UtilityInterface
  UtilityInterface <|.. UtilityLayer
\`\`\`

**Ejemplo del pedido**: un \`switch\` que crea \`CreditCardProcessor\`, \`PayPalAPI\`… según un \`String\`. Con DIP:

\`\`\`java
interface PaymentMethod { void pay(Money amount); }

class Order {
    public void checkOut(PaymentMethod paymentMethod) {
        Money amount = ...; // calcular el total
        paymentMethod.pay(amount);
    }
}
\`\`\`

En resumen: **programar para una interfaz, no para una implementación**.

> **Ejemplo de examen (2016): botón y lámpara.** Si \`Button\` llama directamente a \`Lamp.turnOn()/turnOff()\`, el botón (alto nivel: «detectar pulsación y activar algo») depende de un detalle (la lámpara) y no se puede reutilizar para un motor o una alarma. Con DIP, \`Button\` usa una interfaz \`ButtonServer\` (o \`Switchable\`) con \`turnOn()\`/\`turnOff()\`, y \`Lamp\` la implementa. Mira la solución completa en «Exámenes resueltos».

## GRASP

*General Responsibility Assignment Software Patterns* (Craig Larman, *Applying UML and Patterns*). El profesor insiste en que «patrón» está mal usado: son **principios generales** para asignar responsabilidades. Se aplican juntos, buscando compromisos.

### Experto en información

> Asignar una responsabilidad a la clase que **tiene la información** necesaria para cumplirla.

Se mira primero el modelo de diseño y, si no hay clase adecuada, el del dominio.

**Ejemplo de la venta**: para calcular el total de una \`Sale\`:

| Clase | Responsabilidad |
|---|---|
| \`Sale\` | Calcular el total (conoce sus líneas). |
| \`SalesLineItem\` | Calcular el subtotal (conoce la cantidad y su producto). |
| \`ProductSpecification\` | Conocer el precio. |

\`\`\`mermaid
sequenceDiagram
  participant C as cliente
  participant S as :Sale
  participant L as :SalesLineItem
  participant P as :ProductSpecification
  C->>S: getTotal()
  loop para cada línea
    S->>L: getSubtotal()
    L->>P: getPrice()
  end
\`\`\`

Ventajas: mantiene la encapsulación (y suele dar bajo acoplamiento) y reparte el comportamiento en clases cohesivas.

**Pega**: según el experto, ¿quién guarda una venta en la base de datos? ¡La propia \`Sale\`! Eso daría baja cohesión, acoplamiento con el subsistema de persistencia y código duplicado en todas las clases persistentes. Por eso los principios no se aplican aislados.

### Creador

> Asignar a B la responsabilidad de crear objetos A si (cuantas más, mejor): **B contiene A**, **B registra A**, **B usa estrechamente A**, o **B tiene los datos de inicialización de A**.

Idea: si B ya está asociada a A, que la cree no añade acoplamiento. Ejemplo: \`Sale.makeLineItem(quantity)\` crea las \`SalesLineItem\`.

> **Opinión del profesor**: el principio es demasiado general («registra» y «usa estrechamente» no están claros). Larman prefiere la clase contenedora, pero para el profesor **la mejor candidata suele ser la que tiene los datos de inicialización**. Para crear objetos en serio, mejor patrones como Factory Method o Abstract Factory.

### Bajo acoplamiento

> Asignar la responsabilidad de forma que el acoplamiento **permanezca bajo**.

El **acoplamiento** mide la fuerza con que un elemento está conectado con otros. Mucho acoplamiento → le afectan los cambios de otros, cuesta entenderlo aislado y cuesta reutilizarlo.

**Formas comunes de acoplamiento**: tener un atributo de otro tipo; invocar sus servicios; tener un método que lo referencia (parámetro, variable local o valor devuelto); implementar una interfaz; y **ser subclase** de otro, que es una de las causas de acoplamiento **más fuertes**.

**Ejemplo \`Register\`/\`Sale\`/\`Payment\`**: si el registro crea el pago y se lo pasa a la venta, \`Register\` queda acoplado a \`Payment\`. Si lo crea la venta (\`sale.makePayment()\`), no aumenta el acoplamiento, porque la venta iba a conocer el pago de todos modos.

Matices importantes:

- No hay medida absoluta. Cero acoplamiento es un **mal diseño OO**: los objetos tienen que colaborar.
- El problema no es el acoplamiento en sí, sino el acoplamiento con **elementos inestables**. Céntrate en lo que realmente puede variar, sin flexibilidad de más.
- Kent Beck: *el acoplamiento propaga el cambio*. Dos elementos están acoplados respecto a un cambio si cambiar uno obliga a cambiar el otro.

### Alta cohesión

> Asignar la responsabilidad de forma que la cohesión **permanezca alta**.

La **cohesión** mide cuánto se relacionan las responsabilidades de un elemento. Baja cohesión → la clase hace demasiadas cosas sin relación: difícil de entender, reutilizar y mantener, y siempre afectada por los cambios. La mejor es la **cohesión funcional** (todo contribuye a una única tarea). Beck: la cohesión sirve para **«barrer el acoplamiento a un solo montón»** y limitar su propagación.

### Suficiente, completa y primitiva (Booch)

Cualidades de la interfaz de una clase:

- **Suficiente**: tiene lo mínimo para servir a su propósito (un \`Conjunto\` con \`eliminar\` pero sin \`añadir\` no sirve).
- **Completa**: representa todas las características de la abstracción, para que la pueda usar cualquier cliente. Subjetivo y peligroso.
- **Primitiva**: cada operación necesita acceder a la representación interna. \`añadir\` es primitiva; \`añadirVarios\` no (se hace con \`añadir\`).

### Controlador

> ¿Quién gestiona un evento de entrada al sistema? Una clase que represente **el sistema, un dispositivo o un subsistema** (*controlador de fachada*: \`Register\`, \`POSSystem\`) o **el escenario de caso de uso** (\`ProcessSaleHandler\`).

La ventana (\`SaleJFrame\`) **no** debe llamar a \`makeLineItem\` del dominio; debe delegar en el controlador (\`register.enterItem(id, qty)\`). Así la lógica de negocio no se mete en la presentación.

### Polimorfismo

> Cuando el comportamiento varía según el tipo, asigna la responsabilidad **a los tipos para los que varía**, con operaciones polimórficas.

Si un programa usa lógica condicional según el tipo, cada variante nueva obliga a cambiar esa lógica, y normalmente en varios sitios. Ejemplo: el **Monopoly**, donde cada casilla hace algo distinto cuando cae un jugador (\`square.landedOn(player)\`).

> Uncle Bob: la OO escondió el «goto indirecto» detrás del polimorfismo. Su regla **«ONE SWITCH»**: como mucho un \`switch\` por tipo, y solo para crear los objetos polimórficos (en una factoría); el resto del sistema no lo ve.

### Fabricación pura

> Cuando ningún objeto del dominio puede asumir una responsabilidad sin romper la cohesión o el acoplamiento, **inventa una clase artificial** muy cohesiva.

Ejemplo: \`PersistentStorage\` con \`insert(Object)\` y \`update(Object)\`. No es un concepto del dominio (el dependiente de la tienda no sabe qué es), pero libera a \`Sale\` de la persistencia.

### Indirección

> Para evitar el acoplamiento directo entre dos elementos, **pon un objeto intermedio** que medie entre ellos.

*«La mayoría de los problemas en informática se resuelven con otro nivel de indirección»* (David Wheeler).

### Variaciones protegidas

> Identifica los puntos de **variación o inestabilidad previsibles** y crea una **interfaz estable** alrededor de ellos.

Es decir, **encapsular y aislar el concepto que varía**. Mecanismos: el principio abierto-cerrado, la ocultación de la información y el polimorfismo.
`
  },
  {
    id: "intro-patrones",
    num: "5",
    tema: "T5 · Introducción a los patrones",
    titulo: "Introducción a los patrones de diseño",
    resumen: "Qué es un patrón (Alexander), sus elementos y niveles, las secciones del GoF, la clasificación de los 23 patrones y las causas de rediseño.",
    md: `## Por qué existen los patrones

Diseñar software OO es difícil; diseñar software OO **reutilizable** lo es todavía más. El diseño debe resolver el problema que tenemos entre manos pero ser lo bastante general para futuros cambios, y casi nunca sale bien a la primera.

Los diseñadores expertos **reutilizan soluciones que les funcionaron antes**: eso es lo que los hace expertos. Los novatos se pierden entre tantas opciones y vuelven a técnicas no OO. Los patrones sirven para **documentar y comunicar esa experiencia**, para no reinventar la rueda en el diseño.

## Qué es un patrón

> «Cada patrón describe un problema que se repite una y otra vez en nuestro entorno, y describe el núcleo de la solución a dicho problema, de modo que pueda usarse esta solución millones de veces, aunque siempre de forma ligeramente distinta.» — **Christopher Alexander** (1977)

Alexander era **arquitecto** (de edificios). En *A Pattern Language* (1977) recoge 253 patrones para diseñar casas y ciudades. Los patrones de software son deudores de su trabajo. Habla de **«la calidad sin nombre»**: algo común a los buenos diseños que no se puede reducir a una lista de requisitos.

Ejemplo de Alexander, *Window Place*: en una habitación sin un sitio cómodo junto a la ventana, la persona está dividida entre dos **fuerzas**: quiere sentarse cómoda y se siente atraída por la luz. Solución: haz que al menos una ventana sea un «lugar».

Historia en software: Ward Cunningham y Kent Beck (los primeros en aplicarlos), y Erich Gamma y la «Banda de los Cuatro».

## Elementos de un patrón

> «Cada patrón es una regla de tres partes que expresa una relación entre un **contexto**, un **problema** y una **solución**.» — Alexander (1979)

- **Contexto**: las situaciones en que aparece el problema.
- **Problema**: la cuestión de diseño recurrente, más un conjunto de **fuerzas**: requisitos, restricciones y propiedades deseables que hay que equilibrar (pueden complementarse o contradecirse). Ejemplo, MVC: debe ser fácil cambiar la interfaz *sin* que se vea afectado el núcleo funcional.
- **Solución**: cómo equilibrar esas fuerzas. En software tiene dos aspectos:
  - **Estructura** (estática): clases participantes y relaciones, cada una con una responsabilidad.
  - **Comportamiento** (dinámico): cómo colaboran, se reparten el trabajo y se comunican.

Un patrón es un **esquema**, no un artefacto implementado para usar tal cual. **No hay dos implementaciones idénticas**: se reconocen la estructura y los roles, pero ajustados a cada problema.

## Niveles de abstracción

| Nivel | Qué describe | Ejemplo |
|---|---|---|
| **Arquitectónicos** | La estructura global de un sistema en subsistemas y sus relaciones. | Modelo-Vista-Controlador (MVC) |
| **De diseño** | Unas pocas clases e interfaces, sus responsabilidades y colaboraciones. Independientes del lenguaje. | Observer y los 23 del GoF |
| **De implementación (modismos, *idioms*)** | Específicos de un lenguaje. Dan un estilo consistente; distinguen a quien domina el lenguaje de quien solo conoce su sintaxis. | Iterar con \`for-each\` en Java |

**MVC**: el **modelo** encapsula el estado y notifica a las vistas sus cambios; la **vista** lo representa y envía los gestos del usuario al controlador; el **controlador** traduce acciones del usuario en cambios del modelo y elige la vista. Internamente usa Observer (vistas observando al modelo), Strategy (controlador como estrategia de la vista) y Composite (vistas anidadas).

## Propiedades de los patrones

- Responden a un **problema de diseño que se repite**.
- **Documentan experiencia probada**: no se inventan, se *destilan* de diseños que funcionaron en dominios muy distintos.
- Identifican y especifican abstracciones **por encima de clases individuales** (varios participantes que resuelven juntos el problema).
- Dan un **vocabulario común**: «aquí pondría un Strategy». *Quizá su principal aportación.*
- Permiten **documentar diseños** (ejemplos: *JUnit: A Cook's Tour*, de Gamma y Beck; el editor Lexi en el capítulo 2 del GoF).
- Ayudan a construir software con **propiedades definidas**, incluidos requisitos no funcionales (modificable, comprobable, reutilizable).
- Son **bloques de construcción** de arquitecturas complejas.
- **No dan soluciones completas**: dan el esquema, hay que adaptarlo.
- Ayudan a **gestionar la complejidad**.

Un **catálogo** de patrones reduce la **curva de aprendizaje** del diseño: no es para el experto, sino para que el novato adquiera rápido su experiencia.

## El GoF y las secciones de un patrón

*Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson y Vlissides, 1995), la «**Banda de los Cuatro**» (*Gang of Four*). 23 patrones. Cada patrón se describe con las mismas secciones:

| Sección | Qué contiene |
|---|---|
| **Nombre y clasificación** | El nombre (pasa a ser vocabulario) y su propósito y ámbito. |
| **Intención** | Una o dos frases: qué hace, para qué y qué problema aborda. |
| **También conocido como** | Otros nombres. |
| **Motivación** | Un escenario con el problema y cómo lo resuelve el patrón. |
| **Aplicabilidad** | En qué situaciones usarlo y cómo reconocerlas. |
| **Estructura** | Diagrama de clases (y a veces de secuencia). |
| **Participantes** | Clases e interfaces y sus responsabilidades. |
| **Colaboraciones** | Cómo colaboran los participantes. |
| **Consecuencias** | Ventajas e inconvenientes; qué permite variar de forma independiente. |
| **Implementación** | Trucos y detalles a tener en cuenta. |
| **Código de ejemplo** | Fragmentos (en el libro, C++ o Smalltalk). |
| **Usos conocidos** | Al menos dos sistemas reales de ámbitos distintos. |
| **Patrones relacionados** | Con cuáles se parece, en qué se diferencia, con cuáles se combina. |

## Clasificación de los 23 patrones

**Por propósito** (qué hace):

- **De creación**: el proceso de creación de objetos.
- **Estructurales**: la composición de clases u objetos.
- **De comportamiento**: cómo interactúan y se reparten responsabilidades.

**Por ámbito**:

- **De clases**: relaciones entre clases y subclases por herencia, **fijadas en compilación** (y, en la asignatura, también entre interfaces y sus implementaciones).
- **De objetos**: relaciones entre objetos, que **pueden cambiar en ejecución**. Son la mayoría.

| Ámbito | De creación | Estructurales | De comportamiento |
|---|---|---|---|
| **Clases** | Factory Method | Adapter (de clases) | Interpreter, Template Method |
| **Objetos** | Abstract Factory, Builder, Prototype, Singleton | Adapter (de objetos), Bridge, Composite, Decorator, Facade, Flyweight, Proxy | Chain of Responsibility, Command, Iterator, Mediator, Memento, Observer, State, Strategy, Visitor |

> Los patrones de creación de clases **difieren** parte de la creación a las subclases; los de objetos la **delegan** en otro objeto. Los estructurales de clases usan la herencia para componer clases; los de objetos ensamblan objetos. Los de comportamiento de clases usan herencia para describir algoritmos; los de objetos describen cómo un grupo de objetos coopera en una tarea que ninguno haría solo.

Otras relaciones: algunos patrones se usan juntos (Composite con Iterator o Visitor), otros son alternativos (Prototype frente a Factory Method) y otros tienen estructuras parecidas con intenciones distintas (Composite y Decorator).

## Diseñar para el cambio: causas de rediseño

Cada patrón permite que **un aspecto del sistema varíe independientemente** de los demás. Causas típicas de rediseño y patrones que las evitan:

| Causa de rediseño | Patrones |
|---|---|
| Crear un objeto **especificando su clase** (\`new Concreta()\`) | Abstract Factory, Factory Method, Prototype |
| Depender de **operaciones concretas** | Command, Chain of Responsibility |
| Depender de la **plataforma** (hardware o software) | Abstract Factory, Adapter, Bridge |
| Depender de **implementaciones o representaciones** de objetos | Abstract Factory, Bridge, Memento, Proxy |
| Depender de **algoritmos** concretos | Strategy, Template Method, Visitor, Iterator, Builder |
| **Fuerte acoplamiento** | Abstract Factory, Command, Observer, Bridge, Chain of Responsibility, Facade, Mediator |
| **Extender la funcionalidad mediante herencia** | Composite, Decorator, Observer, Strategy, Bridge, Chain of Responsibility |
| **No se puede modificar una clase** (no hay código fuente o hay demasiadas subclases) | Adapter, Decorator, Visitor |

## Los dos principios del GoF

### 1. Favorecer la composición de objetos frente a la herencia de clases

| Herencia de clases | Composición de objetos |
|---|---|
| Fácil de entender y usar. | Se define **en ejecución**: objetos que tienen referencias a otros. |
| Se fija **en compilación**: no se puede cambiar la implementación heredada en ejecución. | Solo se accede a los objetos por su interfaz: **no rompe la encapsulación**. |
| El padre define parte de la representación de las subclases: **«la herencia rompe la encapsulación»**. | Cualquier objeto se sustituye por otro del mismo tipo. |
| | Clases pequeñas y centradas en una tarea. **Pega**: más objetos, y el comportamiento depende de sus interrelaciones. |

La **delegación** es la forma de composición que permite combinar comportamientos de forma flexible.

### 2. Programar para una interfaz, no para una implementación

Lo mismo que el DIP: los clientes solo conocen los tipos abstractos, no las clases concretas.

## Cómo elegir un patrón

1. Pensar cómo los patrones resuelven problemas de diseño (encontrar objetos, decidir granularidad, especificar interfaces…).
2. **Leer las intenciones** de los patrones.
3. Estudiar **cómo se relacionan** entre sí.
4. Estudiar **patrones con propósitos parecidos** (las comparativas al final de cada capítulo del GoF).
5. Examinar las **causas de rediseño** y ver si tu problema tiene que ver con alguna.
6. Considerar **qué es lo más probable que cambie** en tu diseño y **encapsular el concepto que varía**.
`
  },
  {
    id: "strategy",
    num: "6",
    tema: "T6 · Strategy",
    titulo: "Strategy",
    resumen: "Encapsular una familia de algoritmos intercambiables. Simulador de patos, Composition/Compositor, consecuencias y diferencias con State y Decorator.",
    md: `## El problema: el simulador de patos

Una clase \`Duck\` con \`quack()\`, \`swim()\` y \`display()\` abstracto. Piden que los patos **vuelen**: añadimos \`fly()\` a \`Duck\` y todos lo heredan… incluidos los **patos de goma**.

> **Ojo con el ejemplo** (el profesor dice que *Head First* lo explica mal): el problema **no** es que unos patos vuelen y otros no. Aquí «no volar» es **otra forma de volar**, igual de válida que volar con un cohete, y tiene sentido llamar a \`fly()\` en cualquier pato aunque no haga nada. Si no fuera así (si no se cumpliera el **principio de sustitución de Liskov**), el patrón no sería aplicable.

Con herencia vamos redefiniendo: \`RubberDuck\` hace \`squeak\` y no vuela; \`DecoyDuck\` (de reclamo) ni grazna ni vuela; factorizamos en \`NotFlyingDuck\`; luego aparece un \`SilentDuck\` que vuela… y necesitaríamos herencia múltiple, que Java no tiene. Al final: **explosión de subclases** (\`NotFlyingSqueakingDuck\`, \`FlyingWithAPoleQuackingDuck\`…).

Volar y graznar no son comunes a todas las clases ni específicos de cada una: son **varios comportamientos compartidos** entre clases. Y además van a cambiar (¿y si algunos vuelan en cohete?).

## La solución: sacar fuera lo que varía

\`\`\`mermaid
classDiagram
  direction LR
  class Duck {
    -flyBehaviour: FlyBehaviour
    -quackBehaviour: QuackBehaviour
    +fly()
    +quack()
    +swim()
    +display()
  }
  class FlyBehaviour {
    <<interface>>
    +fly()
  }
  class QuackBehaviour {
    <<interface>>
    +quack()
  }
  Duck o--> FlyBehaviour
  Duck o--> QuackBehaviour
  FlyBehaviour <|.. FlyWithWings
  FlyBehaviour <|.. NoFly
  QuackBehaviour <|.. Quack
  QuackBehaviour <|.. Squeak
  QuackBehaviour <|.. Mute
\`\`\`

Se han aplicado tres principios:

1. **Encapsular el concepto que varía** (las formas de volar y de graznar salen de \`Duck\`).
2. **Favorecer la composición** frente a la herencia.
3. **Programar para una interfaz**: \`Duck\` solo conoce \`FlyBehaviour\` y \`QuackBehaviour\`, no quiénes son.

## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *define una familia de algoritmos, encapsula cada uno de ellos y los hace intercambiables. Permite que el algoritmo varíe independientemente de los clientes que lo usan.*
- **También conocido como**: *Policy*.

### Motivación

Un procesador de textos puede partir el texto en líneas con varios algoritmos: **línea a línea** (simple, mala tipografía; lo que hacen Word, Pages, Kindle, los navegadores), el de **TeX** (optimiza el párrafo entero y minimiza los «ríos») o **un número fijo de elementos por línea**. \`Composition\` delega en un \`Compositor\`:

\`\`\`mermaid
classDiagram
  direction LR
  class Compositor {
    <<interface>>
    +compose()
  }
  Composition o--> Compositor : compositor
  Compositor <|.. SimpleCompositor
  Compositor <|.. TeXCompositor
  Compositor <|.. ArrayCompositor
  note for Composition "traverse()\\nrepair() { compositor.compose() }"
\`\`\`

### Aplicabilidad

Úsese Strategy cuando:

- **Muchas clases relacionadas solo se diferencian en su comportamiento**: se configura una sola clase con uno de varios comportamientos.
- Se necesitan **distintas versiones de un algoritmo**.
- Un algoritmo usa **datos que el contexto no debería conocer** (se evita exponer estructuras específicas de cada algoritmo).
- Los distintos comportamientos aparecen como **múltiples sentencias condicionales**: cada rama pasa a su propia clase.
- Además (no lo dice el libro, sí el profesor): una clase tiene **dos o más aspectos que varían** (con herencia → explosión de subclases), o se quiere **cambiar el comportamiento en tiempo de ejecución**.

### Estructura

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    +contextInterface()
  }
  class Strategy {
    <<interface>>
    +algorithmInterface()
  }
  Context o--> Strategy : strategy
  Strategy <|.. ConcreteStrategyA
  Strategy <|.. ConcreteStrategyB
  Strategy <|.. ConcreteStrategyC
  note for Context "strategy.algorithmInterface()"
\`\`\`

### Participantes

- **Strategy** (\`Compositor\`): declara una interfaz común a todos los algoritmos. El contexto la usa para llamar al algoritmo.
- **ConcreteStrategy** (\`SimpleCompositor\`, \`TeXCompositor\`, \`ArrayCompositor\`): implementa un algoritmo.
- **Context** (\`Composition\`): se configura con una estrategia concreta y mantiene una referencia a ella. Puede definir operaciones para que la estrategia acceda a sus datos.

### Colaboraciones

- Estrategia y contexto colaboran para implementar el algoritmo: el contexto le **pasa los datos** que necesita o **se pasa a sí mismo**.
- El contexto **reenvía** las peticiones de los clientes a su estrategia.
- **Los clientes crean la estrategia concreta y se la pasan al contexto**; a partir de ahí solo hablan con el contexto.

\`\`\`mermaid
sequenceDiagram
  participant Cl as cliente
  participant Ctx as :Context
  participant S as :ConcreteStrategyA
  Cl->>S: new
  Cl->>Ctx: new Context(estrategia) / setStrategy(estrategia)
  Cl->>Ctx: contextInterface()
  Ctx->>S: algorithmInterface(datos o this)
  S-->>Ctx: resultado
\`\`\`

### Consecuencias

Frente a heredar del contexto para cada comportamiento:

| Ventajas | Inconvenientes |
|---|---|
| **Familias de algoritmos** reutilizables por varios contextos. | **Los clientes deben conocer las estrategias** para elegir una: úsalo solo si la variación es relevante para ellos. |
| Contexto **más fácil de entender, cambiar y mantener**: contexto y estrategias se centran en una tarea (**SRP**). | **Comunicación contexto-estrategia más compleja**: unas estrategias necesitan datos que otras no; el contexto puede preparar datos que nadie usa. |
| **Evita duplicar código** cuando varían varios aspectos y no hay herencia múltiple. | **Más objetos** (se mitiga con estrategias sin estado compartidas; rara vez es un problema). |
| **Evita la explosión de subclases**. | |
| **Se puede cambiar dinámicamente**, en ejecución. | |
| **Elimina las sentencias condicionales** (el \`switch\` de \`Composition::Repair()\` pasa a ser \`compositor->Compose()\`). | |
| Ofrece **varias implementaciones** del mismo comportamiento. | |
| (Del profesor, clave) **Se pueden añadir estrategias nuevas sin que el contexto se entere: cumple el OCP.** | |

### Implementación

**Interfaz entre estrategia y contexto**:

- **El contexto pasa los datos como parámetros**: se mantienen desacoplados, pero puede pasar datos innecesarios… y hay que asegurarse de que bastan para las estrategias **futuras** (esto no lo dice el libro).
- **El contexto se pasa a sí mismo** (o la estrategia guarda una referencia al crearse): la estrategia pide justo lo que necesita, pero el contexto debe ofrecer una interfaz más rica, hay más acoplamiento y puede romperse la ocultación de información.

**Estrategias opcionales**: el libro propone que el contexto compruebe si tiene estrategia y, si no, haga un comportamiento por defecto. El profesor prefiere **una estrategia predeterminada creada por el propio contexto**:

\`\`\`java
class Composition {
    private Compositor compositor;

    public Composition() { this(new SimpleCompositor()); }
    public Composition(Compositor compositor) { this.compositor = compositor; }
}
\`\`\`

### Usos conocidos

Optimizadores de código del sistema RTL, *allocators* de las colecciones de C++ (\`Collection<Item, PoolAllocator>\`), algoritmos de enrutado (\`ShortestPathRouter\`, \`CongestionAwareRouter\`), los comparadores de Java (\`Comparator\`), los \`LayoutManager\` de Swing.

## Strategy frente a State (pregunta de examen)

Tienen **el mismo diagrama de clases**; se diferencian en todo lo demás:

| | Strategy | State |
|---|---|---|
| **Intención** | Distintas **formas de hacer lo mismo**. | Cada estado puede hacer **cosas muy distintas** ante la misma petición. |
| **Número de métodos** | Normalmente **uno** (o pocos y muy cohesivos). | **Varios**, sin relación entre sí más allá de depender del estado. |
| **Signatura** | Una operación de más bajo nivel que el contexto necesita. | Las **mismas operaciones públicas del contexto**, con la misma signatura (quizá recibiendo el contexto). |
| **Transiciones** | Las estrategias son **independientes** entre sí. | Hay **transiciones**: normalmente cada estado decide el siguiente. |
| **Visibilidad para el cliente** | **El cliente la elige y la configura** (y la cambia en ejecución). | **Transparente**: el cliente no sabe que hay estados. *Probablemente la diferencia más importante.* |

## Strategy frente a Decorator

- **Intención**: la estrategia **cambia** la funcionalidad existente (otra forma de hacer lo mismo); el decorador **añade** funcionalidad.
- **Estructura**: la estrategia cambia **«las tripas»** del objeto (el contexto conoce y llama a su estrategia); el decorador cambia **«la piel»** (envuelve al objeto desde fuera y este no sabe nada).
- En casos concretos pueden ser alternativas: una **lista de estrategias** recorrida por el contexto puede hacer lo mismo que una cadena de decoradores (lo verás en Decorator).
`
  },
  {
    id: "factorias",
    num: "7",
    tema: "T7 · Factorías",
    titulo: "Factorías: Factory Method y Abstract Factory",
    resumen: "El problema de new, factorías simples, Factory Method (pizzerías, Application/Document, jerarquías paralelas) y Abstract Factory (familias de productos).",
    md: `## El problema con \`new\`

\`\`\`java
Shape shape = new Circle(origin, 150);
\`\`\`

\`SomeApp\` trabaja con \`Shape\` (bien), pero como **crea** \`Square\` y \`Circle\` también depende de esas clases concretas, aunque no use ningún método suyo. **Viola el principio de inversión de dependencias** y el de «programar para una interfaz».

Peor aún es el código que decide qué crear en ejecución:

\`\`\`java
Shape shape;
if (type.equals("rectangle"))      shape = new Rectangle(...);
else if (type.equals("circle"))    shape = new Circle(...);
else if (type.equals("triangle"))  shape = new Triangle(...);
else throw new IllegalArgumentException("Invalid shape type: " + type);
\`\`\`

Cada clase nueva obliga a tocarlo. El problema no es tanto que exista (en algún sitio habrá que crear los objetos) sino que **se repita en varios sitios**, violando el principio abierto-cerrado.

> «Pero en algún momento habrá que hacer \`new\`…» Sí: la idea es **identificar lo que varía y separarlo de lo que no**, de forma que solo haya un sitio que conozca las clases concretas.

## Factorías simples (no son un patrón GoF)

\`\`\`mermaid
classDiagram
  direction LR
  class Shape {
    <<interface>>
  }
  class ShapeFactory {
    <<interface>>
    +createSquare() Shape
    +createCircle() Shape
  }
  SomeApp --> Shape
  SomeApp --> ShapeFactory
  ShapeFactory <|.. ShapeFactoryImpl
  Shape <|.. Square
  Shape <|.. Circle
  ShapeFactoryImpl ..> Square : crea
  ShapeFactoryImpl ..> Circle : crea
\`\`\`

Ahora la aplicación solo conoce \`Shape\` y la factoría. (Ejemplo de *Agile Software Development*, Robert C. Martin.) **¡No sobrediseñéis!** Solo merece la pena si las clases pueden cambiar y, sobre todo, si la creación se repite en varios sitios.

**Variante con método parametrizado** (\`createShape(String type)\`): no hace falta un método por figura, pero hay que añadir una rama, **se pierde la comprobación estática de tipos** y, si los constructores reciben parámetros distintos, se complica.

### El ejemplo de las pizzas (Head First)

\`orderPizza(type)\` mezcla lo que **cambia** (qué pizzas hay) con lo que **no** (preparar, hornear, cortar, empaquetar). Se saca la creación a una \`SimplePizzaFactory\`:

\`\`\`java
public class PizzaStore {
    private SimplePizzaFactory factory;
    public PizzaStore(SimplePizzaFactory factory) { this.factory = factory; }

    public Pizza orderPizza(String type) {
        Pizza pizza = factory.createPizza(type);
        pizza.prepare(); pizza.bake(); pizza.cut(); pizza.box();
        return pizza;
    }
}
\`\`\`

¿Hemos ganado algo? En un ejemplo tan pequeño, poco (legibilidad y que cada clase haga una cosa). Lo importante: la creación deja de repetirse por el programa y **los clientes solo conocen \`Pizza\`**.

¿Y con un **método estático**? No haría falta crear la factoría, pero **no se podría redefinir en una subclase**, que suele ser casi la única razón para tener una factoría «a secas».

> **El profesor discrepa de Head First.** El libro dice que con factorías simples por composición (\`new PizzaStore(new NYPizzaFactory())\`) las franquicias podrían hornear a su manera u olvidarse de cortar. **Es falso**: \`PizzaStore\` sigue siendo la misma para todas; solo cambia la factoría. El único «problema» sería el contrario: demasiada flexibilidad (podrías darle a la pizzería de Nueva York la factoría de Chicago).

Para volver a meter la creación en la propia \`PizzaStore\` sin perder flexibilidad llegamos a **Factory Method**:

\`\`\`java
public abstract class PizzaStore {
    public Pizza orderPizza(String type) {          // podría ser final
        Pizza pizza = createPizza(type);
        pizza.prepare(); pizza.bake(); pizza.cut(); pizza.box();
        return pizza;
    }
    protected abstract Pizza createPizza(String type);   // el factory method
}

class NYPizzaStore extends PizzaStore {
    protected Pizza createPizza(String type) {
        if (type.equals("cheese")) return new NYStyleCheesePizza();
        ...
    }
}
\`\`\`

¿Quién decide qué pizza se crea? **Las subclases.** Que esté parametrizado es opcional; la esencia es **delegar la creación en las subclases** (lo más habitual es un único producto por creador). \`protected\` refuerza que es para las subclases.

## Factory Method

- **Clasificación**: de creación, **de clases** (el único de creación de ámbito de clases).
- **Intención**: *define una interfaz para crear un objeto, pero deja que sean las subclases quienes decidan qué clase instanciar. Permite que una clase delegue en sus subclases la creación de objetos.*
- **También conocido como**: *Virtual Constructor* (constructor «polimórfico»).

### Motivación

Un framework de editores con dos abstracciones, \`Application\` y \`Document\`. La aplicación sabe **cuándo** crear un documento (Nuevo, Abrir) pero no **de qué tipo**: el framework debe instanciar clases y solo conoce abstracciones.

\`\`\`mermaid
classDiagram
  direction LR
  class Document {
    +open()
    +close()
    +save()
    +revert()
  }
  class Application {
    +newDocument()
    +openDocument()
    #createDocument() Document
  }
  Application o--> "*" Document : docs
  Document <|-- MyDocument
  Application <|-- MyApplication
  class MyApplication {
    #createDocument() Document
  }
  MyApplication ..> MyDocument : crea
  note for Application "newDocument():\\ndoc = createDocument()\\ndocs.add(doc)\\ndoc.open()"
\`\`\`

### Aplicabilidad

- Una clase **no puede anticipar** la clase de objetos que debe crear.
- Una clase quiere que **sus subclases especifiquen** los objetos a crear.

### Estructura y participantes

\`\`\`mermaid
classDiagram
  direction LR
  class Product {
    <<interface>>
  }
  class Creator {
    +anOperation()
    #factoryMethod() Product
  }
  class ConcreteCreator {
    #factoryMethod() Product
  }
  Product <|.. ConcreteProduct
  Creator <|-- ConcreteCreator
  ConcreteCreator ..> ConcreteProduct : crea
  note for Creator "anOperation():\\nproduct = factoryMethod()"
  note for ConcreteCreator "return new ConcreteProduct()"
\`\`\`

- **Product** (\`Document\`): interfaz de los objetos que crea el método de fabricación.
- **ConcreteProduct** (\`MyDocument\`): la implementa.
- **Creator** (\`Application\`): declara el método de fabricación (puede dar una implementación por defecto) y lo llama para crear el producto.
- **ConcreteCreator** (\`MyApplication\`): redefine el método para devolver un \`ConcreteProduct\`.

**Colaboraciones**: el creador se apoya en sus subclases para que el método de fabricación devuelva el objeto adecuado.

### Consecuencias

- **Elimina la necesidad de enlazar clases específicas** de la aplicación en el código: el creador solo maneja \`Product\`, así que admite cualquier producto concreto nuevo.
- **Inconveniente**: obliga a crear una **subclase de \`Creator\`** aunque no hiciera falta por otros motivos. Funciona mejor cuando esa jerarquía de creadores ya existe.
- **Proporciona «ganchos» (*hooks*)** a las subclases: el método puede tener una implementación por defecto razonable (p. ej. \`createFileDialog()\` en \`Document\`) que las subclases redefinen.
- **Conecta jerarquías de clases paralelas**: cada \`Figure\` sabe crear su \`Manipulator\` con \`createManipulator()\`. El método «sabe qué clases van juntas». Aquí **lo llama el cliente**, así que es **público** (en la versión normal es protegido).

\`\`\`mermaid
classDiagram
  direction LR
  class Figure {
    <<interface>>
    +createManipulator() Manipulator
  }
  class Manipulator {
    <<interface>>
    +downClick()
    +drag()
    +upClick()
  }
  Editor --> Figure
  Editor --> Manipulator
  Figure <|.. Rectangle
  Figure <|.. Star
  Manipulator <|.. RectangleManipulator
  Manipulator <|.. StarManipulator
  Rectangle ..> RectangleManipulator : crea
  Star ..> StarManipulator : crea
\`\`\`

### Implementación

- **Dos variantes**: (1) \`Creator\` abstracto sin implementación del método; (2) \`Creator\` concreto con una implementación por defecto.
- **Métodos de fabricación parametrizados**: un parámetro indica qué producto crear.
- **Aprovechar el lenguaje**: en Smalltalk un método puede devolver la *clase* a instanciar (\`self documentClass new\`); en Java, con reflexión, si todos los productos tienen el mismo constructor.
- **Convenios de nombrado**: \`DoMakeClass()\` en MacApp; en Java, \`createX\`, \`newX\`, \`valueOf\`, \`getInstance\`, \`newInstance\`, \`EnumSet.of(…)\`.

### Ejemplo del proyecto fin de carrera del profesor (SmallScript)

Antes, para ejecutar \`new <Clase>\` en un procesador de lenguaje:

\`\`\`java
theClass = classTable.get(className);
if (theClass.isPredefined()) {
    if (theClass instanceof ConsoleClass) instance = new ConsoleInstance(theClass);
    if (theClass instanceof StringClass)  instance = new StringInstance(theClass);
} else {
    instance = new UserInstance(theClass);
}
\`\`\`

Después: cada clase sabe crear sus instancias (\`UserClass\` → \`UserInstance\`, \`StringClass\` → \`StringInstance\`…):

\`\`\`java
instance = theClass.newInstance();   // sea cual sea la clase
\`\`\`

**Usos conocidos**: \`iterator()\` en las colecciones de Java (cada colección crea su iterador: \`LinkedList\` devuelve un \`ListItr\`).

**Relacionados**: Abstract Factory (suele implementarse con *factory methods*), **Template Method** (los *factory methods* suelen llamarse desde *template methods*: \`orderPizza\` es uno) y **Prototype** (no necesita jerarquía de creadores; a veces son alternativas).

## Abstract Factory

- **Clasificación**: de creación, de objetos.
- **Intención**: *proporciona una interfaz para crear familias de objetos relacionados o que dependen entre sí, sin especificar sus clases concretas.*
- **También conocido como**: *Kit*.

### Motivación

Una biblioteca gráfica para varios entornos de ventanas (Motif, Presentation Manager). Cada uno tiene su ventana, su barra de desplazamiento, su botón… El cliente debe tratar solo con \`Window\`, \`ScrollBar\`… y ni siquiera conocer las fábricas concretas.

\`\`\`mermaid
classDiagram
  direction TB
  class WidgetFactory {
    <<interface>>
    +createWindow() Window
    +createScrollBar() ScrollBar
  }
  class Window {
    <<interface>>
  }
  class ScrollBar {
    <<interface>>
  }
  Client --> WidgetFactory
  Client --> Window
  Client --> ScrollBar
  WidgetFactory <|.. MotifWidgetFactory
  WidgetFactory <|.. PMWidgetFactory
  Window <|.. MotifWindow
  Window <|.. PMWindow
  ScrollBar <|.. MotifScrollBar
  ScrollBar <|.. PMScrollBar
  MotifWidgetFactory ..> MotifWindow
  MotifWidgetFactory ..> MotifScrollBar
  PMWidgetFactory ..> PMWindow
  PMWidgetFactory ..> PMScrollBar
\`\`\`

Solo por usar el patrón ya se garantiza que una barra de Motif solo se use con una ventana de Motif: **familias de objetos relacionados**.

### Aplicabilidad

- Un sistema debe ser **independiente de cómo se crean, componen y representan sus productos**.
- Un sistema debe **configurarse con una de varias familias** de productos.
- Una familia de productos está pensada para **usarse junta** y hay que imponer esa restricción.
- Se quiere ofrecer una biblioteca de productos **revelando solo sus interfaces**.

### Participantes

- **AbstractFactory** (\`WidgetFactory\`): interfaz con una operación de creación por producto abstracto.
- **ConcreteFactory** (\`MotifWidgetFactory\`, \`PMWidgetFactory\`): crea los productos concretos de su familia.
- **AbstractProduct** (\`Window\`, \`ScrollBar\`): interfaz de cada tipo de producto.
- **ConcreteProduct** (\`MotifWindow\`, \`MotifScrollBar\`): el producto creado por su fábrica.
- **Client**: usa solo las interfaces \`AbstractFactory\` y \`AbstractProduct\`.

**Colaboraciones**: normalmente hay **una única fábrica concreta** en ejecución; para otra familia, otra fábrica. La fábrica abstracta delega la creación en sus subclases.

### Consecuencias

| Ventajas | Inconvenientes |
|---|---|
| **Aísla las clases concretas**: sus nombres solo aparecen dentro de las fábricas. | **Difícil añadir nuevos tipos de producto**: hay que cambiar la interfaz \`AbstractFactory\` y todas sus implementaciones. |
| **Cambiar de familia es fácil**: la fábrica concreta aparece una sola vez, al crearla. | |
| **Consistencia entre productos**: no se pueden mezclar familias. | |

### Implementación

- **Fábricas como singletons**: suele bastar una por familia. Que se *pueda* no significa que se *deba*.
- **Crear los productos**: lo normal es un *factory method* por producto (necesita una subclase por familia). Alternativa: **prototipos** (la fábrica se inicializa con un prototipo de cada producto y los clona), sin una clase nueva por familia.
- **Fábricas extensibles**: una única operación \`make(tipo)\` con parámetro. Más flexible pero menos segura: todos los productos vuelven con la **misma interfaz** y **se pierde la comprobación estática de tipos**.

**Uso conocido**: \`DbProviderFactory\` en .NET. \`SqlClientFactory\` o \`NpgsqlFactory\` crean conexión, comando y parámetro compatibles:

\`\`\`cs
DbProviderFactory factory = NpgsqlFactory.Instance;   // se elige la familia
DbConnection connection = factory.CreateConnection();
DbCommand command = factory.CreateCommand();
DbParameter parameter = factory.CreateParameter();
\`\`\`

## Comparativa (Kerievsky)

| | Qué es | Quién decide la clase concreta |
|---|---|---|
| **Factoría simple** | Una clase con métodos de creación. No es un patrón GoF. | La propia factoría (a menudo con un parámetro). |
| **Factory Method** | Un método (normalmente protegido) en una clase que también hace otras cosas. | Las **subclases** del creador (herencia). |
| **Abstract Factory** | Un objeto cuya única responsabilidad es crear **una familia** de productos. | La **fábrica concreta** con la que se configura el cliente (composición). |

## Refactorizaciones de *Refactoring to Patterns*

- **Encapsulate Classes with Factory**: los clientes instancian directamente clases de un paquete que implementan una interfaz común → constructores no públicos y métodos de creación (\`AttributeDescriptor.forBoolean(…)\`). Ejemplo en la API: **\`EnumSet\`** solo tiene métodos estáticos y devuelve \`RegularEnumSet\` (≤ 64 elementos, un \`long\`) o \`JumboEnumSet\` (un array), invisibles para el cliente.
- **Replace Constructors with Creation Methods**: muchos constructores y no se sabe cuál usar → métodos de creación con nombres que revelan la intención (\`Loan.createTermLoan\`, \`createRevolver\`, \`createRCTL\`). Ejemplo en Java: \`BigInteger.probablePrime(int, Random)\` frente al constructor \`BigInteger(int, int, Random)\`.
- **Move Creation Knowledge to Factory**: la lógica de creación está repartida → llevarla a una clase factoría (\`LoanCreator\`).
`
  },
  {
    id: "composite",
    num: "8",
    tema: "T8 · Composite",
    titulo: "Composite",
    resumen: "Estructuras en árbol de todo-parte donde el cliente trata igual a un elemento y a un grupo. Seguridad frente a transparencia.",
    md: `## Ficha del patrón

- **Clasificación**: estructural, de objetos.
- **Intención**: *compone objetos en estructuras de árbol para representar jerarquías de todo-parte, de modo que los clientes puedan tratar de manera uniforme a los objetos individuales y a los compuestos.*

## Motivación

Un editor de dibujo permite hacer dibujos complejos a partir de elementos simples (líneas, rectángulos, textos) **u otros dibujos**. El usuario agrupa componentes en componentes mayores, que a su vez se agrupan… ¿Cómo evitar que los clientes tengan que distinguir entre elementos simples y grupos?

\`\`\`mermaid
classDiagram
  direction TB
  class Graphic {
    <<interface>>
    +draw()
  }
  class Picture {
    +draw()
    +add(Graphic)
    +remove(Graphic)
    +getChild(int) Graphic
  }
  Graphic <|.. Line
  Graphic <|.. Rectangle
  Graphic <|.. Text
  Graphic <|.. Picture
  Picture o--> "*" Graphic : graphics
  note for Picture "draw():\\nforall g in graphics\\n  g.draw()"
\`\`\`

Un \`Picture\` **es** un \`Graphic\` (se puede meter en otro \`Picture\`) y **contiene** \`Graphic\`. Esa doble relación (hereda de y agrega a la misma interfaz) es la firma del patrón.

## Aplicabilidad

- Queremos representar **jerarquías de parte-todo**.
- Queremos que los clientes **traten igual** a los objetos individuales y a los compuestos.

## Estructura

Versión que **prefiere el profesor** (operaciones de gestión de hijos solo en el compuesto):

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  class Leaf {
    +operation()
  }
  class Composite {
    +operation()
    +add(Component)
    +remove(Component)
    +getChild(int) Component
  }
  Client --> Component
  Component <|.. Leaf
  Component <|.. Composite
  Composite o--> "*" Component : children
  note for Composite "operation():\\nforall g in children\\n  g.operation()"
\`\`\`

En el GoF, \`add\`, \`remove\` y \`getChild\` aparecen también en \`Component\`.

## Participantes

- **Component** (\`Graphic\`): interfaz común de todos los objetos de la estructura. Según el libro también declara las operaciones para acceder a los hijos (y opcionalmente al padre).
- **Leaf** (\`Line\`, \`Rectangle\`, \`Text\`): objetos hoja; no tienen hijos. Definen el comportamiento de los elementos primitivos.
- **Composite** (\`Picture\`): comportamiento de los componentes con hijos; guarda sus hijos e implementa las operaciones relacionadas con ellos.
- **Client**: manipula los objetos a través de la interfaz \`Component\`.

## Colaboraciones

Los clientes usan la interfaz \`Component\`. Si el receptor es una **hoja**, responde directamente; si es un **compuesto**, normalmente **reenvía la petición a sus hijos**, quizá haciendo algo antes o después.

\`\`\`mermaid
sequenceDiagram
  participant Cl as cliente
  participant P as aPicture
  participant L as aLine
  participant Q as otraPicture
  participant R as aRectangle
  Cl->>P: draw()
  P->>L: draw()
  P->>Q: draw()
  Q->>R: draw()
\`\`\`

## Consecuencias

- **Define jerarquías** de objetos primitivos y compuestos, recursivamente. Donde el cliente espera un primitivo puede recibir un compuesto sin darse cuenta.
- **Simplifica al cliente**: trata igual estructuras y objetos individuales; no sabe (ni le importa) si es hoja o compuesto. Sin \`if (x instanceof Picture)\`.
- **Facilita añadir nuevos tipos de componentes**: funcionan solos con las estructuras y clientes existentes (OCP).
- **Posible desventaja (según el libro)**: el diseño puede quedar **demasiado general**. Es difícil restringir qué componentes admite un compuesto y habría que comprobarlo en ejecución.
  > ¿Seguro? Para el profesor, eso solo pasa si los componentes se añaden dinámicamente. Si se sabe a priori o se puede cambiar el diseño, suele bastar con introducir nuevos tipos.

## Implementación

- **Referencias explícitas al padre**: facilitan recorrer la estructura hacia arriba.
- **Maximizar la interfaz de \`Component\`**: dar implementaciones por defecto que hojas y compuestos redefinan. Problema: hay operaciones que no tienen sentido en las hojas (las de gestión de hijos).

### Seguridad frente a transparencia: ¿dónde se declaran \`add\`/\`remove\`?

| Declararlas en **Component** | Declararlas solo en **Composite** |
|---|---|
| **Transparencia**: todos los componentes se tratan igual. | **Seguridad**: añadir hijos a una hoja da **error de compilación**. |
| Pierde seguridad: un cliente puede intentar añadir hijos a una hoja (habrá que lanzar una excepción o no hacer nada). | Pierde transparencia: hojas y compuestos tienen interfaces distintas. |
| Es lo que **prioriza el GoF**. | Es lo que **prefiere el profesor** normalmente. |

## Patrones relacionados

- **Decorator**: estructura parecida, propósito distinto. El decorador **añade responsabilidades a un objeto**; el compuesto **ensambla objetos** para representar jerarquías y aplica la misma operación a cada uno. Un decorador sería como un compuesto «degenerado» de un solo hijo, pero no está pensado para componer.
- **Iterator** y **Visitor**: para recorrer la estructura o aplicarle operaciones.
`
  },
  {
    id: "state",
    num: "9",
    tema: "T9 · State",
    titulo: "State",
    resumen: "Un objeto que cambia de comportamiento según su estado interno, como si cambiara de clase. Transiciones, tablas, acciones de entrada/salida y diferencias con Strategy.",
    md: `## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *permite a un objeto alterar su comportamiento cuando cambia su estado interno. Parecerá como si el objeto hubiera cambiado su clase.*
- **También conocido como**: *Objects for States* (estados como objetos).

## Motivación

Una \`TCPConnection\` puede estar **establecida**, **escuchando** o **cerrada**, y responde distinto a \`open()\`, \`close()\` o \`acknowledge()\` según su estado. Sin el patrón, cada método tendría un \`switch (estado)\`. Con él, la conexión delega en un objeto estado:

\`\`\`mermaid
classDiagram
  direction LR
  class TCPConnection {
    -state: TCPState
    +open()
    +close()
    +acknowledge()
  }
  class TCPState {
    <<interface>>
    +open(TCPConnection)
    +close(TCPConnection)
    +acknowledge(TCPConnection)
  }
  TCPConnection o--> TCPState : state
  TCPState <|.. TCPEstablished
  TCPState <|.. TCPListen
  TCPState <|.. TCPClosed
  note for TCPConnection "open(): state.open(this)"
\`\`\`

## Aplicabilidad

- El comportamiento de un objeto **depende de su estado**, y este **cambia en ejecución**.
- Las operaciones tienen **grandes sentencias condicionales** sobre el estado (normalmente constantes), a menudo **repetidas en varias operaciones**. El patrón mueve cada rama a su propia clase y convierte el estado en un objeto de pleno derecho.

## Estructura

La del GoF tiene un solo \`request()\`/\`handle()\`. El profesor propone una versión que refleja mejor el patrón real: **varias operaciones** del contexto que dependen del estado, con la **misma signatura** en la interfaz \`State\`.

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    -state: State
    +request1()
    +request2()
    +request3()
    +setState(State)
  }
  class State {
    <<interface>>
    +request1(Context)
    +request2(Context)
    +request3(Context)
  }
  Context o--> State : state
  State <|.. StateA
  State <|.. StateB
  note for Context "request1(): state.request1(this)\\n(otras operaciones no dependen del estado)"
\`\`\`

## Participantes

- **Context** (\`TCPConnection\`): la interfaz que interesa a los clientes. Mantiene una referencia al estado concreto actual.
- **State** (\`TCPState\`): interfaz que encapsula el comportamiento asociado a un estado del contexto.
- **ConcreteState** (\`TCPEstablished\`, \`TCPListen\`, \`TCPClosed\`): implementa ese comportamiento para su estado.

## Colaboraciones

- El contexto **delega** las operaciones dependientes del estado en el objeto estado actual, y puede **pasarse a sí mismo** para que el estado lo consulte o lo cambie.
- **Los clientes solo hablan con el contexto**: una vez inicializado, no necesitan (ni deben) tratar con los estados.
- **O el contexto o los estados concretos** deciden cuándo y a qué estado se pasa.

\`\`\`mermaid
sequenceDiagram
  participant Cl as cliente
  participant C as :TCPConnection
  participant E1 as :TCPClosed
  participant E2 as :TCPEstablished
  Cl->>C: open()
  C->>E1: open(this)
  E1->>C: setState(TCPEstablished)
  Cl->>C: close()
  C->>E2: close(this)
  E2->>C: setState(TCPClosed)
\`\`\`

## Consecuencias

- **Localiza el comportamiento específico de cada estado y lo aísla en un objeto**. Añadir estados y transiciones es fácil (definiendo subclases), en vez de tener condicionales dispersos por varias operaciones. (*No siempre es tan fácil*: ver implementación.)
- **Inconveniente**: reparte el comportamiento en varias clases; hay **más clases** y es menos compacto. Compensa si hay muchos estados (o pueden aparecer nuevos).
- **Hace explícitas las transiciones**: cada estado es un objeto, lo que da estructura al código y deja clara su intención.
- Los estados **pueden compartirse** (si no tienen estado propio, como *singletons*).

## Implementación

### ¿Quién define las transiciones?

El patrón no lo dice.

- Si el criterio es fijo, **el propio contexto**.
- Normalmente es más flexible que **cada estado decida su sucesor** y cuándo. Hace falta una operación en el contexto para cambiar el estado (\`setState\`). **Pega**: cada estado concreto conoce al menos a otro, lo que crea dependencias de implementación entre ellos.

### Alternativa con tablas

Una tabla que asigna a cada (estado, entrada) un estado siguiente. Las transiciones se cambian con **datos**, no con código, pero si hay que ejecutar acciones en cada transición la tabla crece. *State modela el comportamiento de cada estado; las tablas se centran en las transiciones.*

### Herencia dinámica

Los pocos lenguajes que permiten cambiar la clase de un objeto en ejecución lo harían de forma nativa.

### Acciones de entrada y salida (no está en el libro)

Como en los diagramas de estados de UML: añadir \`enter()\` y \`exit()\` a \`State\`. Al cambiar de estado el contexto llama a \`exit()\` en el actual y a \`enter()\` en el nuevo (inicializar al entrar; limpiar o registrar al salir).

### Ejemplo: el frontal (*Headlamp*)

Un frontal con botón: apagado → luz constante nivel 1 (\`entry/ brillo 120\`) → nivel 2 (\`entry/ brillo 530\`) → apagado; con pulsación larga, modo reactivo. \`ButtonController\` recibe \`buttonPressed()\`/\`buttonLongPressed()\` y delega en el estado actual, que configura la \`Lamp\` en su acción de entrada y decide el siguiente estado.

### Usos conocidos

Las **herramientas** de los editores gráficos (HotDraw, Unidraw): el \`DrawingController\` delega los eventos del ratón en su \`currentTool\` (\`CreationTool\`, \`SelectionTool\`, \`TextTool\`), y el comportamiento cambia según la herramienta activa.

## State frente a Strategy (pregunta recurrente)

Mismo diagrama de clases, distinto patrón. Ralph Johnson: *una estrategia es un algoritmo, la elige alguien de fuera o el contexto, suele tener un único método de «arranque» muy cohesivo; un estado suele elegir el siguiente estado y tiene muchos métodos poco relacionados.*

| | Strategy | State |
|---|---|---|
| **Intención** | Distintas formas de hacer **lo mismo**. | Cada estado puede hacer cosas **muy distintas** ante la misma petición. |
| **Número de métodos** | Uno o pocos, muy cohesivos. | Varios, sin relación entre sí (salvo que varían a la vez con el estado). |
| **Signatura** | Una operación de bajo nivel que el contexto necesita. | Las mismas operaciones públicas del contexto (quizá recibiendo el contexto). |
| **Cambios** | Estrategias independientes entre sí. | **Transiciones**, normalmente decididas por los propios estados. |
| **Cliente** | **Elige y configura** la estrategia. | **No sabe nada**: el patrón es **transparente**. *La diferencia más importante.* |

## Patrones relacionados

- **Singleton**: los estados a veces pueden ser *singletons*.
- **Strategy**: ver la tabla.
`
  },
  {
    id: "template-method",
    num: "10",
    tema: "T10 · Template Method",
    titulo: "Template Method",
    resumen: "El esqueleto de un algoritmo en la clase base y los pasos variables en las subclases. Principio de Hollywood, tipos de operaciones y métodos gancho.",
    md: `## Ficha del patrón

- **Clasificación**: de comportamiento, **de clases** (usa herencia).
- **Intención**: *define el esqueleto de un algoritmo en una operación, difiriendo algunos pasos hasta las subclases. Permite que estas redefinan ciertos pasos del algoritmo sin cambiar su estructura.*

## Motivación

Un framework con \`Application\` y \`Document\`. Abrir un documento siempre sigue los mismos pasos: comprobar si se puede abrir, crear el documento concreto, añadirlo a la lista, avisar de que se va a abrir, abrirlo y leerlo. Lo que varía (qué documento crear, cómo leerlo) depende de cada aplicación (dibujo, hoja de cálculo…).

\`\`\`java
public abstract class Application {
    public void openDocument(String name) {        // template method
        if (!canOpenDocument(name)) return;
        Document doc = createDocument();
        docs.add(doc);
        aboutToOpenDocument(doc);
        doc.open();
        doc.read();
    }
    protected boolean canOpenDocument(String name) { return true; }  // por defecto
    protected abstract Document createDocument();                    // factory method
    protected void aboutToOpenDocument(Document doc) { }             // gancho
}
\`\`\`

\`openDocument\` fija **el orden** de los pasos; las subclases solo cambian los pasos.

## Aplicabilidad

- Implementar **las partes que no cambian** de un algoritmo y dejar a las subclases las que varían.
- **Factorizar código común** a una clase base para evitar duplicados («refactorizar para generalizar»): identificar las diferencias, sacarlas a operaciones nuevas y sustituir el código por un método plantilla que las llame.
- **Controlar cómo extienden las subclases** la clase base: solo pueden hacerlo en los puntos donde el método plantilla llama a operaciones gancho.

## Estructura

\`\`\`mermaid
classDiagram
  direction TB
  class AbstractClass {
    +templateMethod()
    #primitiveOperation1()
    #primitiveOperation2()
  }
  class ConcreteClass {
    #primitiveOperation1()
    #primitiveOperation2()
  }
  AbstractClass <|-- ConcreteClass
  note for AbstractClass "templateMethod():\\n...\\nprimitiveOperation1()\\n...\\nprimitiveOperation2()"
\`\`\`

## Participantes

- **AbstractClass** (\`Application\`): define las **operaciones primitivas** abstractas que redefinen las subclases e implementa el **método plantilla** con el esqueleto del algoritmo.
- **ConcreteClass** (\`MyApplication\`): implementa las operaciones primitivas con los pasos específicos.

**Colaboraciones**: \`ConcreteClass\` se apoya en \`AbstractClass\` para los pasos invariantes.

## Consecuencias

- Técnica fundamental de **reutilización de código** (sobre todo en bibliotecas y frameworks).
- Da lugar a una **inversión de control**: el **principio de Hollywood**, *«no nos llames, ya te llamaremos nosotros»*. Es la clase padre la que llama a las operaciones de la subclase, no al revés. Como dicen Johnson y Foote, el framework hace de programa principal y llama a los métodos que pone el usuario.

### Tipos de operaciones que llama un método plantilla

| Tipo | Qué es | Ejemplo |
|---|---|---|
| **Operaciones concretas** de otras clases o privadas | Llamadas normales. | \`docs.add(doc)\`, \`doc.read()\` |
| **Operaciones concretas de la clase abstracta** | Implementación por defecto que las subclases **pueden** redefinir. | \`canOpenDocument()\` devuelve \`true\` |
| **Operaciones abstractas («primitivas»)** | Pasos que las subclases **deben** implementar. | \`createDocument()\` |
| **Factory methods** | Caso especial de primitiva que crea un objeto. | \`createDocument()\` |
| **Operaciones gancho (*hooks*)** | Vacías por defecto: la subclase **puede** inyectar código en ese punto, pero no tiene por qué. Mejor nombre en español: *métodos de extensión*. | \`aboutToOpenDocument()\` |

## Implementación

- **Usar el control de acceso**: las operaciones primitivas, \`protected\`; el método plantilla puede ser \`final\` para que no se redefina.
- **Minimizar las operaciones primitivas**: cuantas más haya que redefinir, más tedioso para las subclases.
- **Convenios de nombrado**: MacApp prefijaba con \`Do-\` las operaciones a redefinir (\`DoCreateDocument\`, \`DoRead\`).

**Código de ejemplo (NeXT)**: una \`View\` solo puede dibujar tras obtener el foco y debe liberarlo al terminar:

\`\`\`cpp
void View::Display() {
    SetFocus();
    DoDisplay();      // lo redefinen las subclases
    ResetFocus();
}
void View::DoDisplay() { }
\`\`\`

**Usos conocidos**: casi cualquier clase abstracta; papel esencial en los **frameworks** (se personalizan sin tocar su código y mantienen el control del flujo).

## Relación con lo visto en Jerarquías

Es exactamente el \`AbstractCantaor\` del tema 3: \`canta()\` hace la parte obligatoria (carraspear, esquivar tomates) y llama a \`protected abstract cuandoQuieraMaestro()\`.

## Patrones relacionados

- **Factory Method**: casi siempre se llaman desde un *template method* (\`createDocument\` desde \`openDocument\`; \`createPizza\` desde \`orderPizza\`).
- **Strategy**: Template Method usa **herencia** para variar **parte** de un algoritmo; Strategy usa **delegación** para variar el algoritmo **entero**.
`
  },
  {
    id: "adapter",
    num: "11",
    tema: "T11 · Adapter",
    titulo: "Adapter",
    resumen: "Convertir la interfaz de una clase existente en la que esperan los clientes. Versión de clases frente a versión de objetos y sus consecuencias (cayó en 2022 y 2023).",
    md: `## Ficha del patrón

- **Clasificación**: estructural, **de clases y de objetos** (tiene las dos versiones).
- **Intención**: *convierte la interfaz de una clase en otra que es la que esperan los clientes. Permite que trabajen juntas clases que de otro modo no podrían por tener interfaces incompatibles.*
- **También conocido como**: *Wrapper* (envoltorio).

## Motivación

Un editor de dibujo trabaja con la interfaz \`Shape\` (\`boundingBox()\`, \`createManipulator()\`), con \`LineShape\`, \`PolygonShape\`… Hacer un \`TextShape\` es difícil, así que queremos usar la clase \`TextView\` de una **biblioteca externa**. Pero \`TextView\` no es un \`Shape\` (tiene \`getExtent()\`).

¿Cambiamos \`TextView\`? No se puede sin el código fuente y, aunque se pudiera, **no tendría sentido** que una biblioteca conociera los tipos de una aplicación concreta. Solución: un **adaptador** \`TextShape\`.

## Estructura: versión de objetos (composición)

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  class Adaptee {
    +specificRequest()
  }
  class Adapter {
    -adaptee: Adaptee
    +Adapter(Adaptee)
    +request()
  }
  Client --> Target
  Target <|.. Adapter
  Adapter --> Adaptee : adaptee
  note for Adapter "request():\\nadaptee.specificRequest()"
\`\`\`

Aplicado al ejemplo:

\`\`\`java
class TextShape implements Shape {
    private TextView text;
    public TextShape(TextView text) { this.text = text; }

    public Rectangle boundingBox() { return text.getExtent(); }        // adaptación simple
    public Manipulator createManipulator() { return new TextManipulator(); } // funcionalidad nueva
}
\`\`\`

## Estructura: versión de clases (herencia)

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  class Adaptee {
    +specificRequest()
  }
  class Adapter {
    +request()
  }
  Client --> Target
  Target <|.. Adapter
  Adaptee <|-- Adapter
  note for Adapter "request():\\nspecificRequest()"
\`\`\`

\`\`\`java
class TextShape extends TextView implements Shape {
    public Rectangle boundingBox() { return getExtent(); }
    public Manipulator createManipulator() { return new TextManipulator(); }
}
\`\`\`

> Con interfaces en Java, la versión de clases es: **hereda del adaptado e implementa la interfaz objetivo**. (En C++ se usaba herencia múltiple, privada del adaptado.)

## Aplicabilidad

- Queremos **usar una clase existente** cuya interfaz no coincide con la que necesitamos.
- Queremos crear una **clase reutilizable que coopere con clases no relacionadas** (con interfaces incompatibles).
- *(Solo versión de objetos)* Necesitamos usar **varias subclases existentes** sin crear un adaptador para cada una: un adaptador de objetos puede adaptar la interfaz de su clase padre.

## Participantes

- **Target** (\`Shape\`): la interfaz del dominio que usan los clientes.
- **Client** (\`DrawingEditor\`): colabora con objetos \`Target\`.
- **Adaptee** (\`TextView\`): la clase existente cuya interfaz hay que adaptar.
- **Adapter** (\`TextShape\`): adapta la interfaz de \`Adaptee\` a la de \`Target\`.

## Colaboraciones

Los clientes llaman a operaciones del adaptador; este llama a las del adaptado que llevan a cabo la petición.

\`\`\`mermaid
sequenceDiagram
  participant E as :DrawingEditor
  participant A as :TextShape
  participant T as :TextView
  E->>A: boundingBox()
  A->>T: getExtent()
  T-->>A: extent
  A-->>E: rectángulo
\`\`\`

## Consecuencias: clases frente a objetos (pregunta de examen)

| | Adaptador **de clases** (herencia) | Adaptador **de objetos** (composición) |
|---|---|---|
| **Qué adapta** | Una clase adaptada **concreta**: no sirve para adaptar una clase **y todas sus subclases**. | El adaptado **y todas sus subclases** (vale cualquier objeto del tipo \`Adaptee\`). |
| **Tipo** | **Es del mismo tipo que el adaptado**: se puede pasar donde se espere un \`Adaptee\`; transparente para sus clientes. | **No** es un \`Adaptee\`: no se puede usar donde se espera el adaptado. |
| **Redefinir comportamiento** | Puede redefinir parte del comportamiento del adaptado (es una subclase). | Redefinirlo es más difícil (habría que heredar del adaptado y adaptar esa subclase). |
| **Objetos existentes** | La adaptación solo puede hacerse **al crear el objeto**: habría que cambiar los \`new\`. | **Puede envolver objetos ya creados**, en ejecución. *Probablemente su principal ventaja.* |
| **Objetos implicados** | Uno solo (no hay indirección extra). | Dos (adaptador + adaptado). |

Ejemplo de adaptar un objeto existente:

\`\`\`java
Monument colosseum = new Monument(...);
// ...
map.add(new MonumentMarker(colosseum));   // se envuelve en ejecución
\`\`\`

**Otras consecuencias**:

- **¿Cuánta adaptación?** Desde una simple traducción de llamadas (\`boundingBox\` → \`getExtent\`) hasta implementar operaciones totalmente nuevas (\`createManipulator\`). Depende de lo parecidas que sean las interfaces.
- **SRP**: separa el código de conversión de interfaces de la lógica de negocio.
- **OCP**: se pueden añadir adaptadores nuevos sin cambiar el código existente.

## Implementación

**Adaptadores conectables (*pluggable*)**: la clase se diseña de antemano para adaptarse, con una interfaz estrecha que otros implementan (p. ej. un componente de árbol que pide a un objeto «cómo obtener los hijos de un nodo»).

## Patrones relacionados

- **Decorator**: estructura parecida (envuelve un objeto), pero el decorador **añade responsabilidades sin cambiar la interfaz** y se puede **anidar recursivamente**; el adaptador **cambia la interfaz** y no está pensado para encadenarse.
- **Observer**: en el ejemplo de la API de seguridad (tema 14), un \`SecurityAdapter\` adapta un \`SecurityMonitor\` existente para que haga de observador.
`
  },
  {
    id: "command",
    num: "12",
    tema: "T12 · Command",
    titulo: "Command",
    resumen: "Convertir una petición en un objeto para guardarla, ejecutarla más tarde, deshacerla o registrarla. La esencia es el desacoplamiento temporal.",
    md: `## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *encapsula una petición en un objeto, permitiendo parametrizar a los clientes con distintas peticiones, guardarlas en una cola o registrarlas, y permitir deshacer las operaciones.*
- **También conocido como**: *Action*, *Transaction*.

## Motivación

Una biblioteca de interfaz de usuario tiene botones y elementos de menú que deben hacer algo cuando el usuario los pulsa. Pero **solo la aplicación** sabe qué hay que hacer y sobre qué objeto: los diseñadores de la biblioteca no conocen ni el receptor ni la operación.

Solución: el \`MenuItem\` guarda un objeto \`Command\` y, al pulsarlo, llama a \`command.execute()\`. Cada comando concreto sabe a quién llamar.

\`\`\`mermaid
classDiagram
  direction LR
  class Command {
    <<interface>>
    +execute()
  }
  class MenuItem {
    -command: Command
    +MenuItem(Command)
    +clicked()
  }
  class Document {
    +open()
    +close()
    +cut()
    +copy()
    +paste()
  }
  class PasteCommand {
    +execute()
  }
  class OpenCommand {
    +execute()
    -askUser()
  }
  MenuItem o--> Command
  Command <|.. PasteCommand
  Command <|.. OpenCommand
  PasteCommand --> Document : document
  OpenCommand --> Application : application
  note for MenuItem "clicked(): command.execute()"
  note for PasteCommand "execute(): document.paste()"
\`\`\`

\`OpenCommand.execute()\` pide el nombre al usuario, crea el documento, lo añade a la aplicación y lo abre.

> El patrón **desacopla al objeto que invoca la operación del que sabe llevarla a cabo**. Así, un elemento de menú y un botón pueden compartir la misma acción, se pueden cambiar comandos en ejecución, etc.

## Aplicabilidad

- **Parametrizar objetos con una acción** (como los \`MenuItem\`). En un lenguaje procedimental se haría con un *callback* (puntero a función). **Los comandos son el sustituto OO de los callbacks.**
- **Especificar, guardar y ejecutar peticiones en momentos distintos**: el comando tiene un ciclo de vida independiente de la petición original.
- **Deshacer/repetir**: \`execute()\` guarda el estado necesario y se añade \`undo()\`. Las acciones ejecutadas van a un **historial**.
- **Registrar los cambios** para reaplicarlos tras una caída: añadir \`load()\`/\`store()\` y, al recuperar, volver a ejecutar los comandos guardados.
- **Estructurar un sistema en operaciones de alto nivel** construidas sobre primitivas (**transacciones**).

> **Desacoplamiento temporal: la esencia del patrón.** Command no solo separa quién crea la petición (el cliente) de quién la lanza (el *invoker*), o a este de qué se ejecuta: sobre todo separa **cuándo** se ejecuta. Por eso sirve para ejecución diferida, deshacer, colas, etc.

## Estructura

\`\`\`mermaid
classDiagram
  direction LR
  class Command {
    <<interface>>
    +execute()
  }
  class ConcreteCommand {
    -state
    +execute()
  }
  class Receiver {
    +action()
  }
  Invoker o--> Command : command
  Command <|.. ConcreteCommand
  ConcreteCommand --> Receiver : receiver
  Client ..> ConcreteCommand : crea
  Client --> Receiver
  note for ConcreteCommand "execute(): receiver.action()"
\`\`\`

## Participantes

- **Command**: interfaz para ejecutar una operación.
- **ConcreteCommand** (\`PasteCommand\`, \`OpenCommand\`): asocia un receptor con una acción; implementa \`execute()\` llamando a operaciones del receptor.
- **Client** (\`Application\`): crea el comando concreto, le asigna su receptor y lo guarda en el *invoker*.
- **Invoker** (\`MenuItem\`): le pide al comando que se ejecute.
- **Receiver** (\`Document\`, \`Application\`): sabe hacer las operaciones. Puede ser cualquier clase.

## Colaboraciones

1. El **cliente** crea un \`ConcreteCommand\` y le pasa su receptor (normalmente en el constructor, con los datos necesarios para ejecutarlo luego).
2. Un **invoker** guarda el comando.
3. **Más tarde**, el invoker llama a \`execute()\` (si se puede deshacer, el comando guarda antes su estado).
4. El comando usa las operaciones del **receptor** para hacer la acción.

\`\`\`mermaid
sequenceDiagram
  participant Cl as :Client
  participant R as aReceiver
  participant Cm as aCommand
  participant I as :Invoker
  Cl->>Cm: new ConcreteCommand(aReceiver)
  Cl->>I: storeCommand(aCommand)
  Note over I: desacoplamiento temporal
  I->>Cm: execute()
  Cm->>R: action()
\`\`\`

## Consecuencias

- **Desacopla** al objeto que invoca la operación del que sabe hacerla, y separa **qué** hay que hacer (decidido al crear el comando) de **cuándo** se hace (decidido por el invoker). Ejemplo: un \`Button\` (invoker) con un comando \`SetExposure\` que llama a \`Photo.setExposure()\` (receiver).
- Los comandos son **objetos de primera clase**: se pasan como parámetro, se guardan y se tratan polimórficamente.
- **Se pueden ensamblar**: con **Composite** se hacen comandos compuestos (macros, transacciones).
- **Es fácil añadir acciones nuevas** sin cambiar las clases existentes (**OCP**).

## Implementación

### ¿Cómo de inteligente debe ser un comando?

- En un extremo, **tonto**: solo asocia receptor y acción (\`execute() { receiver.action(); }\`).
- En el otro, **listo**: lo hace todo él, sin receptor. Útil cuando no existe una clase adecuada o la acción es independiente de las existentes.

### Deshacer y repetir

Cada comando guarda lo necesario para revertirse: **el receptor**, **los parámetros** de la operación y **los valores originales** del receptor que cambien. El receptor debe ofrecer operaciones para volver al estado anterior. Puede hacer falta **copiar** el comando antes de meterlo en el historial (si su estado cambia entre invocaciones): esos comandos actúan como **prototipos**.

### Ejemplo en Swing: las \`Action\`

Sin comandos (mal), un único \`actionPerformed\` con un \`if\` por cada elemento de menú. Con comandos (bien), cada acción es un objeto \`Action\` que se comparte entre el menú y la barra de herramientas:

\`\`\`java
cutAction = new CutAction("Cut", cutIcon, "Cut stuff onto the clipboard", ...);
JMenuItem cutMenuItem = new JMenuItem(cutAction);
editMenu.add(cutMenuItem);
// el botón de la barra de herramientas usa la misma cutAction
\`\`\`

## Lo que NO es un Command

\`\`\`java
public void operation() {
    Command aCommand = new ConcreteCommand(aReceiver);
    aCommand.execute();
}
\`\`\`

¿Tiene sentido? **No.** Si el comando se crea, se ejecuta y se destruye en el acto, no se guarda para ejecutarlo más tarde: «para ese viaje no hacían falta tantas alforjas». Es lo mismo que \`aReceiver.action()\`, solo que más complicado. **Sin desacoplamiento temporal no hay Command.**

## Patrones relacionados

- **Composite**: comandos compuestos (macros, transacciones).
- **Prototype**: un comando que se copia antes de guardarlo en el historial.
- **Memento**: puede guardar el estado necesario para deshacer.
`
  },
  {
    id: "decorator",
    num: "13",
    tema: "T13 · Decorator",
    titulo: "Decorator",
    resumen: "Añadir responsabilidades a un objeto en ejecución envolviéndolo en otros del mismo tipo. El ejemplo de las facturas (cae siempre), Java I/O y diferencias con Strategy, Adapter y Composite.",
    md: `## El ejemplo de las facturas (examen de 2022 y 2023)

Una tienda imprime facturas (\`SalesTicket.printTicket()\`). Nuevo requisito: algunas facturas llevan **cabecera y pie**.

**Primer enfoque**: lógica condicional en \`SalesTicket\`:

\`\`\`java
void printTicket() {
    if (hasHeader) printHeader();
    // imprimir la factura
    if (hasFooter) printFooter();
}
\`\`\`

Funciona si solo hay un tipo de cabecera y de pie y el orden no cambia. Si hay **muchos tipos pero solo uno cada vez**, bastaría con un **Strategy** para la cabecera y otro para el pie.

Pero ¿y si hay que imprimir **varias cabeceras o pies en la misma factura**, y **en orden variable**?

\`\`\`
HEADER 1          HEADER 1
SALES TICKET      HEADER 2
FOOTER 1          SALES TICKET
                  FOOTER 1
\`\`\`

Las combinaciones son **infinitas**. Dos soluciones válidas:

### Solución A: listas de estrategias

> El libro de donde sale el ejemplo usa este requisito para introducir Decorator, pero el profesor recalca que **hay otra opción perfectamente válida**: en vez de una estrategia, **una lista de estrategias**.

\`\`\`mermaid
classDiagram
  direction LR
  class Header {
    <<interface>>
    +printHeader()
  }
  class Footer {
    <<interface>>
    +printFooter()
  }
  SalesTicket o--> "*" Header : headers
  SalesTicket o--> "*" Footer : footers
  Header <|.. Header1
  Header <|.. Header2
  Footer <|.. Footer1
  Footer <|.. Footer2
\`\`\`

\`\`\`java
void printTicket() {
    for (Header header : headers) header.printHeader();
    // imprimir la factura
    for (Footer footer : footers) footer.printFooter();
}
\`\`\`

### Solución B: decoradores

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +printTicket()
  }
  class TicketDecorator {
    <<abstract>>
    #ticket: Component
    +TicketDecorator(Component)
    +printTicket()
  }
  Component <|.. SalesTicket
  Component <|.. TicketDecorator
  TicketDecorator o--> Component : ticket
  TicketDecorator <|-- Header1
  TicketDecorator <|-- Header2
  TicketDecorator <|-- Footer1
  TicketDecorator <|-- Footer2
  note for Header1 "printTicket():\\nprintHeader()\\nticket.printTicket()"
  note for Footer1 "printTicket():\\nticket.printTicket()\\nprintFooter()"
\`\`\`

\`\`\`java
interface Component { void printTicket(); }

class SalesTicket implements Component {
    public void printTicket() { /* imprime la factura */ }
}

abstract class TicketDecorator implements Component {
    protected Component ticket;
    protected TicketDecorator(Component ticket) { this.ticket = ticket; }
    public void printTicket() { ticket.printTicket(); }
}

class Header1 extends TicketDecorator {
    public Header1(Component ticket) { super(ticket); }
    public void printTicket() { printHeader(); ticket.printTicket(); }
    private void printHeader() { System.out.println("HEADER 1"); }
}

class Footer1 extends TicketDecorator {
    public Footer1(Component ticket) { super(ticket); }
    public void printTicket() { ticket.printTicket(); printFooter(); }
    private void printFooter() { System.out.println("FOOTER 1"); }
}

// Construir: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1
Component ticket = new Header1(new Header2(new Footer1(new SalesTicket())));
ticket.printTicket();
\`\`\`

Estructura de objetos en ejecución: \`:Header1 → :Header2 → :Footer1 → :SalesTicket\`.

\`\`\`mermaid
sequenceDiagram
  participant SO as :SalesOrder
  participant H1 as :Header1
  participant H2 as :Header2
  participant F1 as :Footer1
  participant T as :SalesTicket
  SO->>H1: printTicket()
  H1->>H1: printHeader()
  H1->>H2: printTicket()
  H2->>H2: printHeader()
  H2->>F1: printTicket()
  F1->>T: printTicket()
  F1->>F1: printFooter()
\`\`\`

En vez de un método central de control, Decorator **construye una cadena** envolviendo unos objetos en otros en el orden adecuado. Y **separa la construcción de la cadena del cliente que la usa** (\`SalesOrder\` solo ve un \`Component\`).

## Ficha del patrón

- **Clasificación**: estructural, de objetos. (El profesor opina que debería ser **de comportamiento**, porque añade responsabilidades en ejecución.)
- **Intención**: *añade responsabilidades adicionales a un objeto dinámicamente. Los decoradores proporcionan una alternativa flexible a la herencia para extender la funcionalidad.*
- **También conocido como**: *Wrapper* (envoltorio).

## Motivación

A veces queremos añadir responsabilidades a **objetos individuales**, no a toda la clase. Por ejemplo, bordes o barras de desplazamiento a cualquier componente gráfico. Con herencia, la elección es **estática** y combinar bordes, sombras y barras da una **explosión de subclases** (\`ScrollableTextViewWithBorderAndShadow\`…).

Con decoradores: \`aBorderDecorator → aScrollDecorator → aTextView\`. Cada decorador **tiene la misma interfaz** que el componente, así que es **transparente** para los clientes; delega en el componente y hace algo más antes o después. Se pueden **anidar recursivamente**.

## Aplicabilidad

- Añadir responsabilidades a objetos **dinámicamente y de forma transparente** (sin afectar a otros objetos ni que los clientes lo noten).
- Cuando **no se puede heredar o no es práctico** (p. ej. explosión de subclases para cubrir todas las combinaciones).

## Estructura

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +methodA()
    +methodB()
  }
  class ConcreteComponent {
    +methodA()
    +methodB()
  }
  class Decorator {
    <<abstract>>
    #wrappedObj: Component
    +methodA()
    +methodB()
  }
  class ConcreteDecoratorA {
    +methodA()
    +methodB()
  }
  class ConcreteDecoratorB {
    -nuevoEstado
    +methodA()
    +methodB()
  }
  Component <|.. ConcreteComponent
  Component <|.. Decorator
  Decorator o--> Component : wrappedObj
  Decorator <|-- ConcreteDecoratorA
  Decorator <|-- ConcreteDecoratorB
  note for ConcreteDecoratorA "methodA():\\nwrappedObj.methodA()\\n// comportamiento añadido"
\`\`\`

Claves del diagrama:

- Cada decorador **ES un** \`Component\` (mismo tipo) y **TIENE un** \`Component\` (lo envuelve).
- Cada componente puede usarse solo o envuelto.
- Los decoradores pueden **ampliar el estado** y añadir métodos, aunque lo normal es añadir comportamiento **antes o después** de llamar al método del componente.

## Participantes

- **Component** (\`VisualComponent\`): interfaz de los objetos a los que se pueden añadir responsabilidades.
- **ConcreteComponent** (\`TextView\`): objeto al que se le añaden responsabilidades.
- **Decorator**: tiene una referencia a un \`Component\` y su misma interfaz.
- **ConcreteDecorator** (\`BorderDecorator\`, \`ScrollDecorator\`): añade responsabilidades.

**Colaboraciones**: el decorador reenvía las peticiones a su componente y puede hacer acciones adicionales antes o después.

## Consecuencias

- **Más flexible que la herencia estática**: responsabilidades que se añaden y quitan en ejecución, sin una clase por combinación. Permite incluso añadir lo mismo **dos veces** (¿tiene sentido un borde doble? A veces no es deseable).
- **Evita clases sobrecargadas arriba de la jerarquía**: en vez de una clase compleja y configurable, la funcionalidad se compone de piezas simples. Es fácil crear decoradores nuevos, incluso para ampliaciones imprevistas.
- **Transparente para los clientes**: el decorador es del mismo tipo, así que vale donde se espere un componente.
- **Transparente para el componente**: el componente no sabe nada de sus decoradores.
- (El GoF añade como inconvenientes: un decorador y su componente **no son el mismo objeto** —cuidado con comparar identidades— y aparecen **muchos objetos pequeños** parecidos, más difíciles de depurar.)

## Implementación

**Se puede omitir la clase abstracta \`Decorator\`** si no hay código repetido. Es útil cuando solo se decoran algunos métodos: da una implementación por defecto que simplemente delega en el componente.

## Usos conocidos

Los *streams* de Java:

\`\`\`java
Reader in = new BufferedReader(new InputStreamReader(System.in));
\`\`\`

\`FilterInputStream\` es el decorador abstracto de \`InputStream\`; \`BufferedInputStream\`, \`DataInputStream\`, \`PushbackInputStream\` y \`LineNumberInputStream\` son decoradores concretos de \`FileInputStream\`, \`ByteArrayInputStream\`…

## Decorator frente a Strategy

| | Decorator | Strategy |
|---|---|---|
| **Intención** | **Añade** funcionalidad. | Es **otra forma de hacer lo mismo** (cambia la existente). |
| **Estructura** | Cambia **«la piel»**: envuelve al objeto desde fuera. | Cambia **«las tripas»**: el contexto delega parte de su comportamiento. |
| **Conocimiento** | El componente **no sabe nada** de sus decoradores. | El contexto **conoce** a su estrategia (tiene una referencia). |

### Decorator frente a lista de estrategias

Conceptualmente parecen la misma cadena, pero **no lo son** en ejecución. En la lista de estrategias **el contexto** recorre la lista y llama a cada una (quizá pasándole el resultado de la anterior); **las estrategias no se conocen entre sí**. El decorador **sabe que forma parte de una cadena** y quién le sigue: puede hacer algo antes o después de llamar al siguiente, **o incluso cortar la cadena** y no llamarlo.

## Decorator, Adapter y Composite

- **Adapter**: el decorador cambia las **responsabilidades** de un objeto, no su **interfaz**; el adaptador le da una **interfaz nueva**.
- **Composite**: se podría ver un decorador como un compuesto degenerado con un solo hijo, pero el decorador **añade responsabilidades**; no está pensado para agregar objetos.

## Epílogo

- Al mantener una interfaz mínima en el componente, promueve el **principio de segregación de interfaces**.
- Encarna de forma elegante el **principio abierto-cerrado**: se añade funcionalidad sin tocar el componente.
`
  },
  {
    id: "observer",
    num: "14",
    tema: "T14 · Observer",
    titulo: "Observer",
    resumen: "Dependencia uno a muchos para que, cuando un objeto cambie, se avise a todos los que dependen de él. Push/pull, quién lanza la actualización, MVC y los eventos de Java (cayó en 2016).",
    md: `## El ejemplo de la API de seguridad

Fabricamos detectores de humo y sensores de movimiento y queremos una API para que las empresas de domótica los integren **sin cambiar la arquitectura de su software**. ¿Cómo sabemos a qué objetos avisar?

\`\`\`mermaid
classDiagram
  direction LR
  class SecurityObserver {
    <<interface>>
    +ALARM: int = 1
    +LOW_POWER: int = 2
    +DIAGNOSTIC: int = 3
    +update(device: int, event: int)
  }
  class SecurityNotifier {
    +addObserver(SecurityObserver)
    +removeObserver(SecurityObserver)
  }
  SecurityNotifier o--> "0..*" SecurityObserver : notifica
  SecurityObserver <|.. SecurityClient
  SecurityObserver <|.. SecurityAdapter
  SecurityAdapter --> SecurityMonitor
\`\`\`

- \`SecurityNotifier\` avisa llamando a \`update(dispositivo, evento)\`.
- \`SecurityClient\`: una clase del cliente que implementa \`SecurityObserver\`.
- \`SecurityMonitor\`: una clase **que ya existía** en el software del cliente y no implementa la interfaz. El cliente escribe un **\`SecurityAdapter\`** (patrón Adapter) cuyo \`update\` llama al método adecuado del monitor, sin modificarlo.

## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *define una dependencia de uno a muchos entre objetos, de forma que cuando un objeto cambie de estado se notifique y se actualicen automáticamente todos los objetos que dependen de él.*
- **También conocido como**: *Dependents* (dependientes), *Publish-Subscribe* (publicar-suscribir).

## Motivación

Partir un sistema en objetos que colaboran obliga a **mantener la consistencia** entre objetos relacionados, pero **sin acoplarlos fuertemente** (eso reduciría su reutilización). Ejemplo: una hoja de cálculo, un gráfico de barras y uno de sectores muestran los mismos datos; si cambian, se actualizan todos, pero ninguno conoce a los otros.

Elementos clave: el **sujeto** (observado) y los **observadores**. El sujeto puede tener cualquier número de observadores; cuando cambia, **los notifica a todos** y cada uno consulta al sujeto para sincronizarse. El sujeto **publica** sin saber quién está suscrito.

## Aplicabilidad

- Una abstracción tiene **dos aspectos, uno dependiente del otro**: separarlos permite variarlos y reutilizarlos de forma independiente.
- Un cambio en un objeto obliga a cambiar otros **y no se sabe cuántos**.
- Un objeto debe **notificar a otros sin hacer suposiciones sobre quiénes son** (no queremos acoplarlos).

## Estructura

Tal como aparece en el GoF:

\`\`\`mermaid
classDiagram
  direction LR
  class Subject {
    +attach(Observer)
    +detach(Observer)
    -notify()
  }
  class Observer {
    <<interface>>
    +update()
  }
  class ConcreteSubject {
    -subjectState
    +getState()
    +setState()
  }
  class ConcreteObserver {
    -observerState
    +update()
  }
  Subject o--> "*" Observer : observers
  Subject <|-- ConcreteSubject
  Observer <|.. ConcreteObserver
  ConcreteObserver --> ConcreteSubject : subject
  note for Subject "notify():\\nfor all o in observers\\n  o.update()"
  note for ConcreteObserver "update():\\nobserverState = subject.getState()"
\`\`\`

En la práctica es más común **no tener una clase \`Subject\` aparte**: el objeto observado incorpora directamente \`attach\`, \`detach\` y \`notify\`.

## Participantes

- **Subject**: conoce a sus observadores (cualquier número) y ofrece una interfaz para suscribirlos y darlos de baja.
- **Observer**: interfaz de actualización para los objetos que deben ser notificados.
- **ConcreteSubject**: guarda el estado que interesa a los observadores y los **notifica cuando cambia**.
- **ConcreteObserver**: implementa \`Observer\`, mantiene una referencia al sujeto y hace algo en respuesta a sus cambios (sincroniza su estado con el del sujeto).

Normalmente el sujeto pasa **datos de contexto** en la notificación, o **se pasa a sí mismo** para que el observador consulte lo que necesite.

## Colaboraciones

1. Los observadores concretos **se suscriben** al sujeto (lo hacen ellos mismos o un cliente).
2. Se produce un **cambio de estado** en el sujeto (por un cliente o por un observador).
3. El sujeto **notifica a todos** sus observadores.
4. Cada observador **le pide al sujeto la información** que necesita y actúa.

\`\`\`mermaid
sequenceDiagram
  participant S as :ConcreteSubject
  participant O1 as observer1
  participant O2 as observer2
  O1->>S: attach(observer1)
  O2->>S: attach(observer2)
  Note over S: un cliente u observador cambia el estado
  O1->>S: setState(...)
  S->>S: notify()
  S->>O1: update()
  O1->>S: getState()
  S->>O2: update()
  O2->>S: getState()
\`\`\`

## Consecuencias

- **Sujetos y observadores varían de forma independiente**: se reutilizan por separado y se pueden **añadir observadores sin tocar ninguna clase existente** (OCP).
- **Acoplamiento abstracto y mínimo**: el sujeto solo sabe que tiene una lista de objetos que cumplen la interfaz \`Observer\`; no conoce sus clases. Pueden estar en **capas distintas** o incluso en aplicaciones distintas.
- **Comunicación por difusión (*broadcast*)**: la notificación no tiene un destinatario concreto, va a todos los suscritos. Al sujeto no le importa cuántos hay ni de qué tipo; se pueden añadir y quitar en cualquier momento, y cada observador decide si procesa o ignora el aviso.
- **Actualizaciones inesperadas** (inconveniente): como los observadores no se conocen entre sí, no ven el coste total de cambiar el sujeto. Una operación aparentemente simple puede provocar una **cascada de actualizaciones** muy ineficiente.

## Implementación

- **Correspondencia sujeto-observadores**: lo simple es que el sujeto guarde referencias. Si hay muchos sujetos y pocos observadores, puede ahorrar espacio una **tabla hash** sujeto → observadores.
- **Observar varios sujetos**: \`update\` debe decir **quién** avisa (p. ej. el sujeto se pasa como parámetro).
- **¿Quién lanza la actualización?**
  - **Las operaciones del sujeto** llaman a \`notify()\` tras cada cambio: los clientes no tienen que acordarse, pero varias operaciones seguidas generan **varias notificaciones** (ineficiente).
  - **Los clientes** llaman a \`notify()\` cuando han terminado: se evitan notificaciones intermedias, pero tienen una responsabilidad más **y pueden olvidarse**.
- **Modelos *push* y *pull***:
  - ***Push***: el sujeto envía información **detallada** del cambio, la necesiten o no. Supone que el sujeto sabe algo de lo que necesitan los observadores; **dificulta añadir observadores nuevos** que necesiten datos no previstos en la signatura de \`update\`.
  - ***Pull***: el sujeto solo avisa (quizá pasándose a sí mismo) y **cada observador pide lo que necesita**. Refuerza que el sujeto no sabe nada de sus observadores (puede ser menos eficiente).
- **Especificar los cambios de interés**: los observadores se suscriben solo a ciertos eventos (\`addObserver(observer, eventType)\` con un mapa evento → lista) o hay **interfaces distintas por tipo de evento** (\`MouseListener\`, \`MouseMotionListener\`).

## Usos conocidos

### Modelo-Vista-Controlador

El ejemplo más conocido: el **modelo** es el sujeto y las **vistas** son observadores. El modelo notifica los cambios y cada vista le pide el estado para representarse.

### Eventos en Java

- **JDK 1.0 (AWT)**: modelo **basado en herencia**. Para manejar eventos había que heredar de cada componente y redefinir \`action\` o \`handleEvent\` (un sinfín de clases o un método enorme con condicionales). Sin separación entre interfaz y lógica, sin filtrado de eventos y con el origen pasado como cadena.
- **Desde JDK 1.1 (JavaBeans)**: **modelo de delegación de eventos**, que es el patrón Observer:
  - **Objetos evento**: subclases de \`java.util.EventObject\`, con nombre acabado en \`-Event\` (\`TemperatureChangeEvent\`), con los datos y el origen.
  - **Interfaces de oyentes**: extienden \`java.util.EventListener\`, acaban en \`-Listener\` y tienen un método por tipo de evento (\`temperatureChanged(TemperatureChangeEvent)\`).
  - **Generadores de eventos**: ofrecen \`addXxxListener\`/\`removeXxxListener\`.

\`\`\`java
public class TemperatureSensor {
    private List<TemperatureChangeListener> listeners = new ArrayList<>();
    public void addTemperatureChangeListener(TemperatureChangeListener l) { listeners.add(l); }
    public void removeTemperatureChangeListener(TemperatureChangeListener l) { listeners.remove(l); }

    private void fireTemperatureChanged(double t) {
        TemperatureChangeEvent evt = new TemperatureChangeEvent(this, t);
        for (TemperatureChangeListener l : listeners) l.temperatureChanged(evt);
    }
}
\`\`\`

## Patrones relacionados

- **Mediator**: un gestor de cambios intermedio puede encapsular actualizaciones complejas entre sujetos y observadores.
- **Singleton**: ese gestor puede ser único.
- **Adapter**: para que una clase existente haga de observador (el \`SecurityAdapter\`).
`
  },
  {
    id: "visitor",
    num: "15",
    tema: "T15 · Visitor",
    titulo: "Visitor",
    resumen: "Definir operaciones nuevas sobre una estructura de objetos sin cambiar sus clases. El problema del despacho simple, el despacho doble y cuándo compensa.",
    md: `## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *representa una operación a realizar sobre los elementos de una estructura de objetos. Permite definir nuevas operaciones sin cambiar las clases de los elementos sobre los que opera.*

## Motivación: el árbol sintáctico de un compilador

Un compilador representa el programa como un **AST**, con una clase por tipo de nodo (\`Program\`, \`Assignment\`, \`Print\`, \`Sum\`, \`Variable\`, \`IntegerLiteral\`). Sobre él hay que hacer muchas operaciones: **resaltado de sintaxis, análisis semántico, comprobación de tipos, generación de código**…

El enfoque OO típico (el del patrón **Interpreter**, el de la práctica de la máquina virtual) mete todas esas operaciones en cada nodo: \`typeChecking()\`, \`generateCode()\`, \`prettyPrint()\`. Problemas:

- **Mezcla responsabilidades** sin relación (viola el **SRP**): clases poco cohesivas.
- **Cada operación está esparcida** por todas las clases de nodos: difícil de entender y mantener.
- **Añadir una operación nueva** obliga a cambiar la interfaz raíz y **todas** las clases.

**Solución**: sacar cada operación de los nodos a una clase aparte, el **visitante**, con un método \`visit\` por tipo de nodo (\`PrettyPrintVisitor\`, \`CodeGenerationVisitor\`, \`TypeCheckingVisitor\`).

## El problema: Java solo tiene despacho simple

Lo que nos gustaría escribir:

\`\`\`java
public class IdealPrint {
    public void visit(Assignment a) {
        visit(a.variable());     // ¡no compila!
        System.out.print(" = ");
        visit(a.expression());   // ¿qué visit? expression() devuelve Expression
        System.out.println(";");
    }
    public void visit(Sum s) { ... }
    public void visit(Variable v) { ... }
    public void visit(IntegerLiteral n) { ... }
}
\`\`\`

**No compila**: \`a.expression()\` devuelve una \`Expression\` y no hay ningún \`visit(Expression)\`. En Java, C# y casi todos los lenguajes **el enlace dinámico solo se aplica al receptor** del mensaje (lo que hay a la izquierda del punto), **no a los parámetros**: para la sobrecarga solo cuenta el **tipo estático** de la referencia. No hay «polimorfismo de parámetros».

### Ejemplo de figuras e impresoras

Dos jerarquías: figuras (rectángulo, círculo…) e impresoras (láser, chorro de tinta…), y cada impresora imprime cada figura a su manera.

\`\`\`java
for (Figure figure : figures)
    for (Printer printer : printers)
        printer.print(figure);   // ¿print(Rectangle)? ¿print(Circle)? No compila
\`\`\`

- **Opción 1**: un \`print(Figure)\` con \`instanceof\` y *casts* que redirige al método concreto. **Se pierde la comprobación estática de tipos** y seguimos con lógica condicional.
- **Opción 2: despacho doble**. Añadimos a \`Figure\` un método que se lo pregunta a la propia figura:

\`\`\`java
interface Figure { void draw(); void printIn(Printer printer); }

class Rectangle implements Figure {
    public void printIn(Printer printer) { printer.print(this); }  // aquí this es Rectangle
}
class Circle implements Figure {
    public void printIn(Printer printer) { printer.print(this); }  // aquí this es Circle
}

for (Figure figure : figures)
    for (Printer printer : printers)
        figure.printIn(printer);
\`\`\`

Primer despacho: \`figure.printIn(…)\` elige el método según la clase **de la figura**. Segundo despacho: \`printer.print(this)\` elige según la clase **de la impresora**, y como dentro de \`Rectangle\` el tipo estático de \`this\` es \`Rectangle\`, la sobrecarga correcta se elige en compilación. Esto **simula el despacho doble**, y en eso se basa el Visitor: \`printIn\` es el \`accept\` y \`print\` es el \`visit\`.

## Aplicabilidad

- Una estructura tiene objetos de **distintas clases** y queremos hacer operaciones que **dependen de su clase concreta**.
- Hay que hacer **muchas operaciones distintas y no relacionadas** sobre la estructura y no queremos «contaminar» sus clases. El visitante agrupa las operaciones relacionadas en una clase.
- **Las clases de la estructura casi nunca cambian, pero se añaden operaciones a menudo.** Si las clases cambian con frecuencia, mejor definir las operaciones en ellas (cambiar la estructura obliga a cambiar todos los visitantes).

## Estructura

\`\`\`mermaid
classDiagram
  direction TB
  class Visitor {
    <<interface>>
    +visit(ConcreteElementA)
    +visit(ConcreteElementB)
  }
  class Element {
    <<interface>>
    +accept(Visitor)
  }
  class ConcreteElementA {
    +accept(Visitor v)
    +operationA()
  }
  class ConcreteElementB {
    +accept(Visitor v)
    +operationB()
  }
  Client --> Visitor
  Client --> ObjectStructure
  ObjectStructure o--> "*" Element
  Visitor <|.. ConcreteVisitor1
  Visitor <|.. ConcreteVisitor2
  Element <|.. ConcreteElementA
  Element <|.. ConcreteElementB
  note for ConcreteElementA "accept(v): v.visit(this)"
\`\`\`

**Versión genérica** (la de las prácticas): \`visit(ConcreteElementA, Object param): Object\` y \`accept(Visitor, Object): Object\`, para pasar información hacia abajo y devolver resultados.

## Participantes

- **Visitor**: declara un \`visit\` por cada clase de elemento concreto. Así el visitante accede al elemento por su interfaz particular.
- **ConcreteVisitor** (\`TypeCheckingVisitor\`, \`PrettyPrintVisitor\`): implementa cada \`visit\` (un fragmento del algoritmo por clase). Da el **contexto** del algoritmo y guarda el estado, a menudo acumulando resultados durante el recorrido.
- **Element** (\`Node\`): define \`accept(Visitor)\`.
- **ConcreteElement** (\`Assignment\`, \`Variable\`): implementa \`accept\` delegando en el \`visit\` del visitante y **pasándose a sí mismo**.
- **ObjectStructure** (\`Program\`): permite enumerar sus elementos (puede ser un Composite o una colección).

## Colaboraciones

El cliente crea un visitante concreto y recorre la estructura visitando cada elemento. Cada elemento llama al \`visit\` de su clase pasándose como parámetro, para que el visitante acceda a su estado.

\`\`\`mermaid
sequenceDiagram
  participant OS as anObjectStructure
  participant A as a:ConcreteElementA
  participant B as b:ConcreteElementB
  participant V as aVisitor
  OS->>A: accept(aVisitor)
  A->>V: visit(a)
  V->>A: operationA()
  OS->>B: accept(aVisitor)
  B->>V: visit(b)
  V->>B: operationB()
\`\`\`

Ejemplo del intérprete con \`a = 3; print a;\`: \`Program.accept\` → \`visit(Program)\` → cada sentencia \`accept\` → \`visit(Assignment)\` (pide el nombre \`"a"\`, visita el \`Number\` 3, \`store("a", 3)\`) → \`visit(Print)\` → \`visit(VarRef)\` → \`load("a")\` → imprime 3.

## Consecuencias

| Ventajas | Inconvenientes |
|---|---|
| **Fácil añadir operaciones nuevas**: una clase visitante nueva, sin tocar los elementos. | **Difícil añadir nuevas clases de elementos**: cada \`ConcreteElement\` nuevo añade un \`visit\` abstracto al \`Visitor\` y su implementación en **todos** los visitantes. |
| **Agrupa las operaciones relacionadas y separa las que no lo están**: cada algoritmo en su visitante; elementos y algoritmos más simples. | Puede obligar a **romper la encapsulación**: los elementos deben exponer su estado para que el visitante trabaje. |
| **Puede visitar jerarquías distintas**: objetos sin clase o interfaz común (cosa que no se consigue simplemente iterando). | |
| **Seguridad de tipos**: si aparece un elemento nuevo, el compilador obliga a tratarlo en todos los visitantes (no se olvida ningún nodo, cosa que sí puede pasar con un recorrido recursivo típico). | |

> **La pregunta clave**: ¿qué es más probable que cambie, **los algoritmos** sobre la estructura o **las clases** de la estructura? Visitor deja el diseño **cerrado frente a nuevas operaciones** (OCP en ese eje). Eso no impide usarlo si ocasionalmente aparecen elementos nuevos.

## Implementación: despacho doble

Visitor añade operaciones a clases sin cambiarlas mediante el **despacho doble**: la operación que se ejecuta depende del tipo **de dos receptores** (el visitante y el elemento). Algunos lenguajes lo tienen de forma nativa (**CLOS**, multimétodos); ahí el patrón sigue siendo aplicable pero sobra el método \`accept\`.

## Patrones relacionados

- **Composite**: el Visitor se usa para aplicar operaciones sobre una estructura Composite.
- **Interpreter**: el Visitor es otra forma de ejecutar un programa representado como árbol (lo que se hizo en la práctica de la máquina virtual).
`
  },
  {
    id: "prototype",
    num: "16",
    tema: "T16 · Prototype",
    titulo: "Prototype",
    resumen: "Crear objetos copiando una instancia prototípica. Figuras definidas por el usuario, GraphicTool, gestor de prototipos, copia profunda o superficial y relación con Factory Method.",
    md: `## El problema: figuras definidas por el usuario

En una herramienta de diagramas (OmniGraffle) crear un rectángulo, un círculo… no tiene misterio: cada tipo predefinido es una clase. Pero el programa también permite al **usuario** crear **nuevos tipos de figura** (elementos UML, bocetos de interfaces, cualquier figura compleja guardada como plantilla) **dibujando**, sin programar clases.

El programa no conoce esos tipos: se crean en ejecución y son infinitos. Hay que **guardarlos** y luego **crear figuras nuevas a partir de ellos** igual que con las predefinidas. Para eso **deben saber clonarse**.

## Ficha del patrón

- **Clasificación**: de creación, de objetos.
- **Intención**: *especifica los tipos de objetos a crear usando una instancia prototípica, y crea nuevos objetos copiando dicho prototipo.*

## Motivación

Un editor de **partituras** construido sobre un framework genérico de editores gráficos. El framework da la interfaz \`Graphic\`, la interfaz \`Tool\` y una \`GraphicTool\` que crea gráficos y los añade al documento. Pero \`GraphicTool\` es del framework: **no sabe crear notas ni pentagramas**, que son de nuestra aplicación.

Podríamos hacer una subclase de \`GraphicTool\` por cada símbolo (eso sería **Factory Method**), pero tendríamos muchas clases que solo se diferencian en la figura que crean. Mejor: **parametrizar cada \`GraphicTool\` con un prototipo** y que lo clone.

\`\`\`mermaid
classDiagram
  direction LR
  class Tool {
    <<interface>>
    +manipulate()
  }
  class GraphicTool {
    -prototype: Graphic
    +GraphicTool(Graphic)
    +manipulate()
  }
  class Graphic {
    <<interface>>
    +draw(position)
    +clone() Graphic
  }
  Tool <|.. GraphicTool
  Tool <|.. RotateTool
  GraphicTool --> Graphic : prototype
  Graphic <|.. Staff
  Graphic <|.. WholeNote
  Graphic <|.. HalfNote
  note for GraphicTool "manipulate():\\np = prototype.clone()\\nmientras se arrastra: p.draw(pos)\\ndrawing.add(p)"
\`\`\`

## Aplicabilidad

Úsese cuando un sistema deba ser **independiente de cómo se crean, componen y representan sus productos** y además:

- Las clases a instanciar se **definen en ejecución** (las figuras de usuario).
- Para **evitar una jerarquía paralela de factorías** de productos (si esas clases no hacen falta por otros motivos).
- Las instancias de una clase solo pueden tener **unos pocos estados**: es más cómodo tener un prototipo de cada uno y clonarlo que instanciar y configurar cada vez.

## Estructura

\`\`\`mermaid
classDiagram
  direction LR
  class Client {
    -prototype: Prototype
    +operation()
  }
  class Prototype {
    <<interface>>
    +clone() Prototype
  }
  Client --> Prototype : prototype
  Prototype <|.. ConcretePrototype1
  Prototype <|.. ConcretePrototype2
  note for Client "operation():\\np = prototype.clone()"
  note for ConcretePrototype1 "clone(): return copia de sí mismo"
\`\`\`

## Participantes

- **Prototype** (\`Graphic\`): declara la interfaz para clonarse.
- **ConcretePrototype** (\`Staff\`, \`WholeNote\`, \`HalfNote\`): implementa la clonación.
- **Client** (\`GraphicTool\`): crea objetos nuevos pidiéndole al prototipo que se clone.

**Colaboraciones**: el cliente le pide al prototipo que se clone.

## Consecuencias

Comparte consecuencias con **Abstract Factory** (y, cuando lo llama directamente el cliente, con la variante de jerarquías paralelas de **Factory Method**):

- **Oculta las clases concretas** al cliente, que puede trabajar con clases propias de cada aplicación sin cambios.

Ventajas propias:

- **Añadir y quitar productos en ejecución**: basta con registrar un prototipo. Más flexible que otros patrones de creación.
- **Especificar objetos nuevos cambiando valores**: se «definen» tipos nuevos configurando instancias de clases existentes y registrándolas como prototipos. **Parece que el usuario crea «clases» sin programar.**
- **Especificar objetos nuevos variando su estructura**: estructuras de partes y subpartes (subcircuitos en un editor de circuitos, las figuras compuestas de OmniGraffle).
- **Reduce las subclases**: a diferencia de Factory Method, **no hace falta una jerarquía paralela de creadores**.

Inconveniente principal:

- **Hay que implementar la clonación en todas las clases**, y no siempre es fácil: copia **profunda** o **superficial**, **referencias circulares**…

## Implementación

- **Gestor (registro) de prototipos**: si los prototipos se crean y eliminan dinámicamente, un **diccionario clave → prototipo**. Los clientes extienden el sistema sin tocar código.
- **Implementar \`clone\`**: ¿copia profunda (se clonan también los objetos referenciados) o superficial (se copian las referencias)? Difícil con referencias circulares.
- **Inicializar los clones**: a veces basta la copia tal cual; otras hay que darle valores. Pasarlos en \`clone(…)\` no siempre es posible si cada prototipo necesita parámetros distintos; alternativa: llamar a métodos \`set\` (o a una operación de inicialización) justo después de clonar.

Las dos variantes del \`CreationTool\` de las diapositivas:

\`\`\`java
public class CreationTool implements Tool {
    private Figure prototype;
    public CreationTool(Figure prototype) { this.prototype = prototype; }

    // Variante 1: clone con parámetros
    public void mouseUp(int x, int y) {
        Figure newFigure = prototype.clone(initialPoint, new Point(x, y));
        drawing.addFigure(newFigure);
        editor.toolDone();
    }

    // Variante 2: clone sin parámetros y luego inicializar
    public void mouseUp2(int x, int y) {
        Figure newFigure = prototype.clone();
        newFigure.setBoundingBox(initialPoint, new Point(x, y));
        drawing.addFigure(newFigure);
        editor.toolDone();
    }
}
\`\`\`

Y una figura compuesta se clona clonando a sus hijas (Composite + Prototype):

\`\`\`java
class Group implements Figure {
    private List<Figure> figures = new ArrayList<>();
    public Figure clone() {
        Group result = new Group();
        for (Figure each : figures) result.add(each.clone());
        return result;
    }
}
\`\`\`

## Patrones relacionados

- **Factory Method**: Prototype y Factory Method son a menudo **alternativos**. Por eso un **Abstract Factory** se puede implementar con prototipos en vez de con *factory methods*.
- **Composite** y **Decorator**: los diseños que los usan mucho suelen beneficiarse de Prototype.
- **Command**: un comando que se copia antes de guardarlo en el historial actúa como prototipo.

## Para el examen de 2016: CreationTool sin condicionales

Te dan un \`CreationTool\` con un \`enum FigureType\` y un \`if/else\` que hace \`new Rectangle\`, \`new Circle\` o \`new Triangle\`. Dos soluciones:

- **Factory Method**: \`CreationTool\` abstracto con \`protected abstract Figure createFigure(Point, Point)\` llamado desde \`releasedOn\`; subclases \`RectangleCreationTool\`, \`CircleCreationTool\`, \`TriangleCreationTool\`.
- **Prototype**: un único \`CreationTool(Figure prototype)\` cuyo \`releasedOn\` hace \`prototype.clone()\`. **Sin subclases de herramienta**, y admite figuras definidas en ejecución.

La solución completa está en «Exámenes resueltos».
`
  },
  {
    id: "examenes",
    num: "✎",
    tema: "",
    titulo: "Exámenes resueltos (2016, enero 2022 y mayo 2023)",
    resumen: "Todas las preguntas de los tres exámenes de modelo, con la respuesta que se espera, diagramas y código.",
    md: `## Qué cae y cuánto se repite

| Pregunta | 2016 | Ene 2022 | May 2023 |
|---|---|---|---|
| Facturas con varias cabeceras y pies (Decorator / lista de estrategias) | | ✔ | ✔ (3 puntos) |
| Patrón Adapter (clases y objetos, consecuencias) | | ✔ | ✔ |
| ¿Es correcto el diagrama de \`Figura\`/\`FiguraSinVertice\`/\`FiguraConVertice\`? | | ✔ | ✔ |
| Quitar el \`instanceof\` de \`ListaDeReproduccion\` (Factory Method) | | ✔ | ✔ |
| Tabla interfaces frente a clases abstractas | ✔ | | |
| DIP aplicado a \`Button\` y \`Lamp\` | ✔ | | |
| \`CreationTool\` con Factory Method y con Prototype | ✔ | | |
| Strategy (y diferencias con State y Decorator) | ✔ | | |
| Observer (con diagrama de secuencia) | ✔ | | |

Los exámenes de 2022 y 2023 son **prácticamente el mismo**: si te sabes esas cuatro preguntas, tienes mucho ganado.

## 1. Facturas con varias cabeceras y pies (2022 y 2023)

> *Una tienda necesita imprimir facturas. Algunas necesitan cabecera y pie, puede haber más de un tipo de cabecera o pie en una misma factura y su orden puede cambiar (ejemplo: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1). ¿Qué dos patrones lo solucionan? UML de cada uno con métodos, atributos y constructores, diagrama de secuencia para el segundo ejemplo y código para crear y configurar ese ticket.*

### Patrón 1: Decorator

\`\`\`mermaid
classDiagram
  direction TB
  class Ticket {
    <<interface>>
    +printTicket()
  }
  class SalesTicket {
    +printTicket()
  }
  class TicketDecorator {
    <<abstract>>
    #ticket: Ticket
    +TicketDecorator(Ticket)
    +printTicket()
  }
  class Header1 {
    +Header1(Ticket)
    +printTicket()
    -printHeader()
  }
  class Header2 {
    +Header2(Ticket)
    +printTicket()
    -printHeader()
  }
  class Footer1 {
    +Footer1(Ticket)
    +printTicket()
    -printFooter()
  }
  SalesOrder --> Ticket
  Ticket <|.. SalesTicket
  Ticket <|.. TicketDecorator
  TicketDecorator o--> Ticket : ticket
  TicketDecorator <|-- Header1
  TicketDecorator <|-- Header2
  TicketDecorator <|-- Footer1
  note for Header1 "printTicket():\\nprintHeader()\\nticket.printTicket()"
  note for Footer1 "printTicket():\\nticket.printTicket()\\nprintFooter()"
\`\`\`

\`\`\`java
public interface Ticket { void printTicket(); }

public class SalesTicket implements Ticket {
    public void printTicket() { System.out.println("SALES TICKET"); }
}

public abstract class TicketDecorator implements Ticket {
    protected Ticket ticket;
    public TicketDecorator(Ticket ticket) { this.ticket = ticket; }
    public void printTicket() { ticket.printTicket(); }
}

public class Header1 extends TicketDecorator {
    public Header1(Ticket ticket) { super(ticket); }
    public void printTicket() { printHeader(); ticket.printTicket(); }
    private void printHeader() { System.out.println("HEADER 1"); }
}
// Header2 igual que Header1 con "HEADER 2"

public class Footer1 extends TicketDecorator {
    public Footer1(Ticket ticket) { super(ticket); }
    public void printTicket() { ticket.printTicket(); printFooter(); }
    private void printFooter() { System.out.println("FOOTER 1"); }
}

// Configurar el segundo ejemplo: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1
Ticket ticket = new Header1(new Header2(new Footer1(new SalesTicket())));
ticket.printTicket();
\`\`\`

\`\`\`mermaid
sequenceDiagram
  participant SO as :SalesOrder
  participant H1 as :Header1
  participant H2 as :Header2
  participant F1 as :Footer1
  participant T as :SalesTicket
  SO->>H1: printTicket()
  H1->>H1: printHeader()
  H1->>H2: printTicket()
  H2->>H2: printHeader()
  H2->>F1: printTicket()
  F1->>T: printTicket()
  F1->>F1: printFooter()
\`\`\`

### Patrón 2: Strategy (una lista de estrategias para cabeceras y otra para pies)

\`\`\`mermaid
classDiagram
  direction LR
  class SalesTicket {
    -headers: List~Header~
    -footers: List~Footer~
    +SalesTicket()
    +addHeader(Header)
    +addFooter(Footer)
    +printTicket()
  }
  class Header {
    <<interface>>
    +printHeader()
  }
  class Footer {
    <<interface>>
    +printFooter()
  }
  SalesTicket o--> "*" Header : headers
  SalesTicket o--> "*" Footer : footers
  Header <|.. Header1
  Header <|.. Header2
  Footer <|.. Footer1
  note for SalesTicket "printTicket():\\nfor h in headers: h.printHeader()\\nimprimir cuerpo\\nfor f in footers: f.printFooter()"
\`\`\`

\`\`\`java
public class SalesTicket {
    private List<Header> headers = new ArrayList<>();
    private List<Footer> footers = new ArrayList<>();

    public void addHeader(Header h) { headers.add(h); }
    public void addFooter(Footer f) { footers.add(f); }

    public void printTicket() {
        for (Header h : headers) h.printHeader();
        System.out.println("SALES TICKET");
        for (Footer f : footers) f.printFooter();
    }
}

SalesTicket ticket = new SalesTicket();
ticket.addHeader(new Header1());
ticket.addHeader(new Header2());
ticket.addFooter(new Footer1());
ticket.printTicket();
\`\`\`

\`\`\`mermaid
sequenceDiagram
  participant SO as :SalesOrder
  participant T as :SalesTicket
  participant H1 as :Header1
  participant H2 as :Header2
  participant F1 as :Footer1
  SO->>T: printTicket()
  T->>H1: printHeader()
  T->>H2: printHeader()
  T->>T: imprimir cuerpo
  T->>F1: printFooter()
\`\`\`

**Qué comentar para sacar nota**: con decoradores la cadena se construye fuera y el ticket no sabe nada de sus decoradores (cambian «la piel»); cada decorador sabe quién le sigue y puede actuar antes o después o cortar la cadena. Con la lista de estrategias es **el contexto** quien recorre la lista y las estrategias no se conocen (cambian «las tripas»). Ambas cumplen el OCP: añadir una cabecera nueva es añadir una clase.

> Un **Composite** no es la respuesta: aunque el ticket «contenga» cabeceras, no hay una jerarquía todo-parte de elementos tratados igual.

## 2. Patrón Adapter (2022 y 2023)

> *Definición (propósito), diagrama UML de la versión de clases y de objetos, y consecuencias (ventajas e inconvenientes) de cada una.*

- **Propósito**: convertir la interfaz de una clase en otra que esperan los clientes, para que trabajen juntas clases con interfaces incompatibles. También conocido como *Wrapper*. Estructural, de clases y de objetos.
- **Participantes**: \`Target\` (interfaz que usa el cliente), \`Client\`, \`Adaptee\` (clase existente), \`Adapter\` (la adapta).

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  class Adaptee {
    +specificRequest()
  }
  class ClassAdapter {
    +request()
  }
  class ObjectAdapter {
    -adaptee: Adaptee
    +ObjectAdapter(Adaptee)
    +request()
  }
  Client --> Target
  Target <|.. ClassAdapter
  Adaptee <|-- ClassAdapter
  Target <|.. ObjectAdapter
  ObjectAdapter --> Adaptee : adaptee
  note for ClassAdapter "versión de clases:\\nrequest(): specificRequest()"
  note for ObjectAdapter "versión de objetos:\\nrequest(): adaptee.specificRequest()"
\`\`\`

| | Versión de **clases** (herencia) | Versión de **objetos** (composición) |
|---|---|---|
| Ventajas | Es del mismo tipo que el adaptado (vale donde se espere un \`Adaptee\`). Puede redefinir comportamiento del adaptado. Un solo objeto. | Adapta al adaptado **y a todas sus subclases**. **Puede envolver objetos ya existentes** en ejecución (\`map.add(new MonumentMarker(colosseum))\`). |
| Inconvenientes | Solo adapta **una clase concreta**, no sus subclases. La adaptación se decide al crear el objeto: hay que cambiar los \`new\`. | No es del tipo del adaptado. Redefinir comportamiento del adaptado es más difícil. Un objeto más. |

Comunes: **SRP** (separa la conversión de interfaces de la lógica de negocio) y **OCP** (adaptadores nuevos sin tocar el código existente). La cantidad de trabajo del adaptador va de una simple traducción de llamadas a implementar operaciones nuevas.

## 3. ¿Es correcto el diagrama? (2022 y 2023)

\`\`\`mermaid
classDiagram
  direction TB
  class Figura {
    <<interface>>
  }
  class FiguraSinVertice {
    <<interface>>
  }
  class FiguraConVertice {
    <<interface>>
  }
  Figura <|-- FiguraSinVertice
  Figura <|-- FiguraConVertice
  FiguraSinVertice <|.. Circulo
  FiguraConVertice <|.. Triangulo
\`\`\`

**Respuesta: depende.** Las interfaces surgen porque **un cliente necesita delegar unas responsabilidades**; una jerarquía nunca debe surgir como **mera clasificación** ni para conseguir un árbol «equilibrado». Hay que comprobar que **cada interfaz tenga al menos un cliente que la use**.

- Si solo hay un \`Dibujo\` que trabaja con \`Figura\` (\`figura.dibujar()\`), las interfaces intermedias **sobran**.
- \`FiguraConVertice\` estaría justificada si existe un cliente que trabaja solo con figuras con vértices:

\`\`\`java
class Dibujo {
    private List<Figura> figuras;
    void dibujar() { for (Figura f : figuras) f.dibujar(); }
}

class HerramientaVertices {                      // cliente que justifica la interfaz
    void manipula(FiguraConVertice figura) {
        List<Punto> vertices = figura.getVertices();
        ...
    }
}
\`\`\`

- Aun así, que \`FiguraConVertice\` tenga sentido **no obliga** a crear \`FiguraSinVertice\` por simetría. Si nadie la usa, sobra.

(Detalle de notación: una interfaz que extiende otra se dibuja con **generalización**, línea continua, no con la discontinua de realización.)

## 4. Quitar el \`instanceof\` del reproductor (2022 y 2023)

\`\`\`java
public class ListaDeReproduccion {
    public void reproducir() {
        Iterator<Elemento> iterator = elementos.iterator();
        while (iterator.hasNext()) {
            Elemento elemento = iterator.next();
            Reproductor reproductor;
            if (elemento instanceof Video)
                reproductor = new ReproductorDeVideo();
            else if (elemento instanceof Cancion)
                reproductor = new ReproductorDeAudio();
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

**Patrón: Factory Method**, en su variante de **jerarquías de clases paralelas** (como \`Figure.createManipulator()\`): cada elemento sabe qué reproductor le corresponde. El método de creación es **público** porque lo llama el cliente.

\`\`\`java
public interface Elemento {
    Reproductor crearReproductor();          // factory method
}
public class Video implements Elemento {
    public Reproductor crearReproductor() { return new ReproductorDeVideo(); }
}
public class Cancion implements Elemento {
    public Reproductor crearReproductor() { return new ReproductorDeAudio(); }
}

public class ListaDeReproduccion {
    public void reproducir() {
        for (Elemento elemento : elementos) {
            Reproductor reproductor = elemento.crearReproductor();   // sin if
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Elemento {
    <<interface>>
    +crearReproductor() Reproductor
  }
  class Reproductor {
    <<interface>>
    +reproducir(Elemento)
  }
  ListaDeReproduccion o--> "*" Elemento : elementos
  ListaDeReproduccion ..> Reproductor
  Elemento <|.. Video
  Elemento <|.. Cancion
  Reproductor <|.. ReproductorDeVideo
  Reproductor <|.. ReproductorDeAudio
  Video ..> ReproductorDeVideo : crea
  Cancion ..> ReproductorDeAudio : crea
\`\`\`

| Participante | En el ejercicio |
|---|---|
| Creator | \`Elemento\` (\`crearReproductor()\`) |
| ConcreteCreator | \`Video\`, \`Cancion\` |
| Product | \`Reproductor\` |
| ConcreteProduct | \`ReproductorDeVideo\`, \`ReproductorDeAudio\` |
| Cliente que llama al método | \`ListaDeReproduccion\` |

**Qué se consigue**: se elimina la lógica condicional (GRASP Polimorfismo), la lista no depende de los reproductores concretos (DIP) y añadir un tipo nuevo de elemento (podcast) no obliga a tocarla (OCP). Cada elemento «sabe qué clases van juntas».

## 5. Tabla interfaces frente a clases abstractas (2016)

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en que se originan** | Extracción de responsabilidades: un cliente necesita delegar. | Facilitar nuevas implementaciones / no repetir código. |
| **Creador** | Analista / diseñador. | Programador. |
| **¿Raíz?** | Sí. | No. |
| **Importancia** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. | Comodidad (un mero «cortar y pegar»). |
| **Operaciones** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales. |
| **Importancia de los cambios** | Alta: es un contrato que afecta a varios programadores. | Baja: la interfaz hace de cortafuegos. |

## 6. DIP: botón y lámpara (2016)

> *Define el principio de inversión de dependencias. Aplícalo al diseño en el que \`Button\` (\`poll()\`) usa directamente \`Lamp\` (\`turnOn()\`, \`turnOff()\`). ¿Qué se ha logrado?*

**Definición**: (a) los módulos de alto nivel no deben depender de los de bajo nivel, ambos deben depender de abstracciones; (b) las abstracciones no deben depender de los detalles, sino los detalles de las abstracciones.

\`Button\` es la **política** («detectar si me pulsan y encender o apagar algo») y \`Lamp\` un **detalle**. Ahora el botón no se puede reutilizar para encender un motor o una alarma.

\`\`\`mermaid
classDiagram
  direction LR
  class Button {
    -server: ButtonServer
    +Button(ButtonServer)
    +poll()
  }
  class ButtonServer {
    <<interface>>
    +turnOn()
    +turnOff()
  }
  class Lamp {
    +turnOn()
    +turnOff()
  }
  Button --> ButtonServer
  ButtonServer <|.. Lamp
  ButtonServer <|.. Motor
\`\`\`

\`\`\`java
public interface ButtonServer { void turnOn(); void turnOff(); }

public class Button {
    private ButtonServer server;
    public Button(ButtonServer server) { this.server = server; }
    public void poll() {
        if (/* el usuario lo ha pulsado */) server.turnOn(); else server.turnOff();
    }
}
public class Lamp implements ButtonServer { ... }
\`\`\`

**Qué se logra**: la dependencia se **invierte** (ahora \`Lamp\` depende de una abstracción que pertenece al botón), \`Button\` es **reutilizable** con cualquier dispositivo, se cumple el **OCP** (dispositivos nuevos sin tocar el botón) y la lámpara puede cambiar sin afectar al botón. La interfaz la define quien la **necesita** (el cliente), no quien la implementa.

## 7. CreationTool con Factory Method y con Prototype (2016)

**Qué hay de malo**: el \`if/else\` sobre \`FigureType\` en \`releasedOn\`. Cada figura nueva obliga a modificar \`CreationTool\` (viola el **OCP**) y la herramienta depende de todas las figuras concretas (viola el **DIP**). Es lógica condicional según el tipo (GRASP Polimorfismo).

### Con Factory Method

\`\`\`mermaid
classDiagram
  direction TB
  class CreationTool {
    <<abstract>>
    -editor: Editor
    -initialPoint: Point
    +clickedOn(Point)
    +releasedOn(Point)
    #createFigure(Point, Point) Figure
  }
  class Figure {
    <<interface>>
  }
  CreationTool <|-- RectangleCreationTool
  CreationTool <|-- CircleCreationTool
  CreationTool <|-- TriangleCreationTool
  Figure <|.. Rectangle
  Figure <|.. Circle
  Figure <|.. Triangle
  CreationTool ..> Figure
  RectangleCreationTool ..> Rectangle : crea
  CircleCreationTool ..> Circle : crea
  TriangleCreationTool ..> Triangle : crea
\`\`\`

\`\`\`java
public abstract class CreationTool {
    private Editor editor;
    private Point initialPoint;

    public void releasedOn(Point endPoint) {
        Figure newFigure = createFigure(initialPoint, endPoint);   // factory method
        editor.getDrawing().addFigure(newFigure);
        editor.toolDone();
    }
    protected abstract Figure createFigure(Point initial, Point end);
}

public class RectangleCreationTool extends CreationTool {
    protected Figure createFigure(Point initial, Point end) { return new Rectangle(initial, end); }
}

CreationTool rectangleTool = new RectangleCreationTool();
CreationTool circleTool    = new CircleCreationTool();
CreationTool triangleTool  = new TriangleCreationTool();
\`\`\`

Participantes: Creator = \`CreationTool\`, ConcreteCreator = \`RectangleCreationTool\`…, Product = \`Figure\`, ConcreteProduct = \`Rectangle\`… \`releasedOn\` es además un *template method*. **Se consigue**: sin condicionales, la herramienta solo conoce \`Figure\`, y añadir una figura es añadir una subclase (OCP). **Pega**: una subclase de herramienta por figura.

### Con Prototype

\`\`\`mermaid
classDiagram
  direction LR
  class CreationTool {
    -editor: Editor
    -initialPoint: Point
    -prototype: Figure
    +CreationTool(Figure)
    +releasedOn(Point)
  }
  class Figure {
    <<interface>>
    +clone() Figure
    +setBoundingBox(Point, Point)
  }
  CreationTool --> Figure : prototype
  Figure <|.. Rectangle
  Figure <|.. Circle
  Figure <|.. Triangle
\`\`\`

\`\`\`java
public class CreationTool {
    private Editor editor;
    private Point initialPoint;
    private Figure prototype;

    public CreationTool(Figure prototype) { this.prototype = prototype; }

    public void releasedOn(Point endPoint) {
        Figure newFigure = prototype.clone();
        newFigure.setBoundingBox(initialPoint, endPoint);
        editor.getDrawing().addFigure(newFigure);
        editor.toolDone();
    }
}

public class Rectangle implements Figure {
    public Figure clone() { return new Rectangle(this); }  // copia de sí mismo
}

CreationTool rectangleTool = new CreationTool(new Rectangle());
CreationTool circleTool    = new CreationTool(new Circle());
CreationTool triangleTool  = new CreationTool(new Triangle());
\`\`\`

Participantes: Client = \`CreationTool\`, Prototype = \`Figure\`, ConcretePrototype = \`Rectangle\`, \`Circle\`, \`Triangle\`. **Se consigue**, además de lo anterior: **una sola clase de herramienta** (no hay jerarquía paralela de creadores) y se pueden crear herramientas para **figuras definidas en ejecución** (p. ej. un grupo de figuras guardado como plantilla). **Pega**: todas las figuras deben implementar \`clone\`.

## 8. Strategy completo (2016)

Mira el apunte de Strategy. Resumen para el examen:

- **Intención**: definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables; el algoritmo varía independientemente de los clientes.
- **Estructura**: \`Context\` (con referencia a \`Strategy\`) → \`«interface» Strategy\` (\`algorithmInterface()\`) ← \`ConcreteStrategyA/B/C\`.
- **Aplicabilidad**: clases que solo se diferencian en comportamiento; varias versiones de un algoritmo; ocultar datos del algoritmo; sustituir condicionales; varios aspectos que varían (explosión de subclases); cambiar en ejecución.
- **Consecuencias**: familias de algoritmos, SRP, sin duplicación ni explosión de subclases, cambio dinámico, sin condicionales, OCP. Pegas: el cliente debe conocer las estrategias, comunicación contexto-estrategia, más objetos.
- **Frente a State**: misma estructura; Strategy = formas de hacer lo mismo, un método cohesivo, sin transiciones, **elegida por el cliente**; State = comportamientos distintos, varios métodos con la signatura del contexto, transiciones entre estados, **transparente** para el cliente.
- **Frente a Decorator**: la estrategia **cambia** cómo se hace algo (las tripas, el contexto la conoce); el decorador **añade** funcionalidad desde fuera (la piel, el componente no lo sabe).

## 9. Observer completo (2016)

Mira el apunte de Observer. Resumen:

- **Intención**: dependencia uno a muchos; cuando el sujeto cambia, todos sus dependientes se notifican y actualizan automáticamente.
- **Aplicabilidad**: dos aspectos dependientes; un cambio obliga a cambiar a otros sin saber cuántos; notificar sin saber quiénes son.
- **Qué se consigue**: acoplamiento abstracto y mínimo, sujeto y observadores varían por separado, difusión, observadores nuevos sin tocar nada (OCP). Pega: actualizaciones inesperadas en cascada.
- **Participantes**: \`Subject\` (\`attach\`, \`detach\`, \`notify\`), \`Observer\` (\`update\`), \`ConcreteSubject\` (estado, \`getState\`/\`setState\`, notifica al cambiar), \`ConcreteObserver\` (referencia al sujeto, \`update\` consulta \`getState\`).
- **Diagrama de secuencia**: \`attach(o1)\`, \`attach(o2)\` → \`setState()\` → \`notify()\` → \`o1.update()\` → \`getState()\` → \`o2.update()\` → \`getState()\`.
`
  },
  {
    id: "comparativas",
    num: "⇄",
    tema: "",
    titulo: "Chuleta: patrones que se parecen",
    resumen: "Tabla resumen de los 13 patrones y las diferencias entre los que se confunden (Strategy/State/Template Method, Decorator/Adapter/Composite, las factorías y Prototype).",
    md: `## Los patrones de la asignatura de un vistazo

| Patrón | Tipo | Intención en una línea | Pista para reconocerlo |
|---|---|---|---|
| **Strategy** | Comportamiento, objetos | Familia de algoritmos intercambiables. | El cliente elige «cómo» se hace algo. |
| **State** | Comportamiento, objetos | Cambiar de comportamiento al cambiar de estado. | \`switch (estado)\` repetido en varios métodos. |
| **Template Method** | Comportamiento, **clases** | Esqueleto del algoritmo en el padre, pasos en las hijas. | Pasos fijos con huecos que varían. |
| **Command** | Comportamiento, objetos | Petición convertida en objeto. | Deshacer, colas, menús configurables, ejecutar más tarde. |
| **Observer** | Comportamiento, objetos | Uno a muchos: avisar a los dependientes. | «Cuando cambie X, actualiza a todos los interesados». |
| **Visitor** | Comportamiento, objetos | Operaciones nuevas sin tocar las clases. | Muchas operaciones sobre un árbol que casi no cambia. |
| **Composite** | Estructural, objetos | Árbol todo-parte tratado de forma uniforme. | Un grupo que se comporta como un elemento. |
| **Decorator** | Estructural, objetos | Añadir responsabilidades envolviendo. | Extras combinables y en cualquier orden. |
| **Adapter** | Estructural, clases y objetos | Cambiar la interfaz de una clase existente. | «Tengo la clase pero no encaja». |
| **Factory Method** | Creación, **clases** | Las subclases deciden qué crear. | \`new\` concreto dentro de un algoritmo del padre. |
| **Abstract Factory** | Creación, objetos | Crear familias de productos relacionados. | Productos que deben ser de la misma familia. |
| **Prototype** | Creación, objetos | Crear copiando un prototipo. | Tipos definidos en ejecución; evitar subclases de creadores. |

## Strategy, State y Template Method

| | Strategy | State | Template Method |
|---|---|---|---|
| Mecanismo | Delegación (composición) | Delegación (composición) | Herencia |
| Qué varía | El algoritmo **entero** | El comportamiento de **varias operaciones** según el estado | **Algunos pasos** del algoritmo |
| ¿Quién elige? | El **cliente** | Los propios **estados** (transiciones) | La **subclase** concreta (en compilación) |
| ¿Cambia en ejecución? | Sí, si el cliente la cambia | Sí, solo | No |
| Visible para el cliente | Sí | No (transparente) | No |

## Decorator, Adapter y Composite (todos «envuelven»)

| | Decorator | Adapter | Composite |
|---|---|---|---|
| ¿Cambia la interfaz? | No | **Sí** | No |
| ¿Añade comportamiento? | **Sí**, antes o después de delegar | A veces (lo que falte para la interfaz) | Aplica la operación a todos los hijos |
| Número de envueltos | Uno | Uno | **Muchos** (hijos) |
| ¿Se anida? | Sí, en cadena | No está pensado para ello | Sí, en árbol |

## Decorator frente a Strategy

| | Decorator | Strategy |
|---|---|---|
| Intención | **Añade** funcionalidad | **Cambia** cómo se hace |
| Metáfora | Cambia la **piel** | Cambia las **tripas** |
| ¿El objeto lo conoce? | No: el componente no sabe nada de sus decoradores | Sí: el contexto guarda y llama a la estrategia |
| Lista / cadena | Cada decorador conoce al siguiente y puede cortar la cadena | Si hay varias, **el contexto** las recorre; no se conocen entre sí |

## Factorías y Prototype

| | Factoría simple | Factory Method | Abstract Factory | Prototype |
|---|---|---|---|---|
| ¿Patrón GoF? | No | Sí (clases) | Sí (objetos) | Sí (objetos) |
| Quién decide la clase | La factoría (a menudo con un parámetro) | Las **subclases** del creador | La **fábrica concreta** elegida | El **prototipo** que se clona |
| Qué crea | Lo que se le pida | Un producto | Una **familia** de productos | Copias del prototipo |
| Pega principal | Puede repetir condicionales | Una subclase de creador por producto | Difícil añadir tipos de producto | Implementar \`clone\` en todo |
| Añadir tipos en ejecución | No | No | No | **Sí** |

## Command frente a Strategy

Los dos encapsulan comportamiento en un objeto. La **estrategia** es una forma de hacer algo que el contexto usa **cuando la necesita**; el **comando** es una petición concreta (receptor + acción) que se guarda para ejecutarla **más tarde**, deshacerla o registrarla. Sin desacoplamiento temporal no hay Command.

## Observer frente a Command

Los dos desacoplan quien lanza algo de quien lo hace. En **Observer** el sujeto avisa a **todos** sus suscritos de que **ha cambiado**; en **Command** un invoker ejecuta **una** petición concreta en un receptor.
`
  }
]);
