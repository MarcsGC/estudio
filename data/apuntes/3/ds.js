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

<!--ej-->
**La idea de toda la asignatura en dos versiones del mismo código:**

\`\`\`java
// «¿De qué tipo eres?» → falta un objeto al que delegar
double area(Object figura) {
    if (figura instanceof Circulo c)   return Math.PI * c.radio * c.radio;
    if (figura instanceof Cuadrado q)  return q.lado * q.lado;
    throw new IllegalArgumentException();
}

// Cada objeto sabe hacer lo suyo: se decide QUIÉN lo hace
interface Figura { double area(); }
class Circulo  implements Figura { public double area() { return Math.PI * radio * radio; } }
class Cuadrado implements Figura { public double area() { return lado * lado; } }
double area(Figura f) { return f.area(); }
\`\`\`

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

<!--ej-->
**Una línea de código que resume cada bloque:**

\`\`\`java
cuenta.ingresar(100);                         // Fundamentos: mensajes y encapsulación
class Circulo implements Figura { … }         // Jerarquías: interfaces como contratos
Cliente(Servidor s) { … }                     // Principios: depender de abstracciones (OCP, DIP)
Pizza p = tienda.createPizza("cheese");       // Creación: sin new concretos
new BorderDecorator(new TextView());          // Estructurales: componer objetos
pato.setFlyBehaviour(new FlyWithRocket());    // Comportamiento: repartir algoritmos
\`\`\`

## Cómo son los exámenes

Los exámenes de teoría que tenemos (2016, diciembre 2017, 2018 y 2019, uno sin fecha, enero 2022, mayo 2023 y diciembre 2026) son **teóricos y de desarrollo**. Se repiten cuatro tipos de pregunta:

1. **Teoría de un patrón**: intención, aplicabilidad, estructura (diagrama de clases), participantes, colaboraciones (diagrama de secuencia) y consecuencias. Han caído Adapter, Strategy, Observer y State.
2. **Aplicar un patrón a un código**: te dan una clase con un \`if\`/\`instanceof\`/\`switch\` y piden quitarlo con un patrón (Factory Method, Prototype, Strategy…), con código, diagrama y participantes.
3. **Diseñar para un enunciado**: p. ej. facturas con varias cabeceras y pies en orden variable → Decorator (o lista de estrategias); un mapa que debe mostrar monumentos, fotos y restaurantes → Adapter; un intérprete de expresiones → Visitor.
4. **Preguntas de criterio**: «¿es correcto este diagrama?» (jerarquía de figuras), tabla interfaces vs. clases abstractas, DIP aplicado a un botón y una lámpara, principio abierto-cerrado, diferencias Strategy/State/Decorator y Decorator/Composite.

Para practicar, tienes **«Exámenes de práctica»** (tres simulacros nuevos con el mismo estilo) y **«Exámenes por convocatoria»** (cada examen real completo, ejercicio a ejercicio), con la solución plegada para que la abras después de intentarlo. Las mismas soluciones están agrupadas por tipo de pregunta en **«Exámenes resueltos»**, y también como preguntas cortas en la web.

<!--ej-->
**Ejemplo del tipo 2 («aplica un patrón a este código»):**

\`\`\`java
// Te dan esto…
class Exportador {
    void exportar(Informe i, String formato) {
        if (formato.equals("pdf"))      { /* … */ }
        else if (formato.equals("csv")) { /* … */ }
        else if (formato.equals("xml")) { /* … */ }
    }
}

// …y se espera algo así (Strategy), con diagrama y participantes
interface FormatoExportacion { void exportar(Informe i); }
class FormatoPDF implements FormatoExportacion { … }
class FormatoCSV implements FormatoExportacion { … }
class Exportador {
    private FormatoExportacion formato;
    Exportador(FormatoExportacion f) { formato = f; }
    void exportar(Informe i) { formato.exportar(i); }
}
\`\`\`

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

<!--ej-->
**En el punto de la estructura, acompaña el diagrama con el esqueleto en código** (aquí, Observer):

\`\`\`java
interface Observer { void update(Subject s); }                  // Observer
abstract class Subject {                                         // Subject
    private List<Observer> observers = new ArrayList<>();
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    protected void notifyObservers() { for (Observer o : observers) o.update(this); }
}
class ConcreteSubject extends Subject {                          // ConcreteSubject
    private int state;
    public void setState(int s) { state = s; notifyObservers(); }
    public int getState() { return state; }
}
class ConcreteObserver implements Observer {                     // ConcreteObserver
    public void update(Subject s) { … ((ConcreteSubject) s).getState() … }
}
\`\`\`

## Cómo dibujar los diagramas en el examen

- **Interfaz**: caja con \`«interface»\` y métodos en cursiva o sin implementación. Realización con flecha discontinua y triángulo hueco.
- **Herencia de clase**: línea continua y triángulo hueco.
- **Asociación / agregación**: línea continua con flecha hacia el objeto referenciado; rombo hueco en el que *contiene* (Composite: \`Composite ◇→ Component\`).
- Pon **notas** con el pseudocódigo de los métodos clave (\`for each o in observers: o.update()\`). El profesor las usa siempre y valen mucho.
- En el diagrama de secuencia: objetos arriba (\`:Clase\`), líneas de vida, mensajes con nombre y orden temporal de arriba abajo.

<!--ej-->
**Cada flecha del diagrama y su equivalente en Java:**

\`\`\`java
interface Figura { void dibujar(); }        // caja «interface»
class Circulo implements Figura { … }       // realización: discontinua + triángulo hueco
class Elipse extends Circulo { … }          // herencia: continua + triángulo hueco
class Dibujo {
    private List<Figura> figuras;           // agregación: rombo hueco en Dibujo → Figura (*)
}
class Pedido {
    private Cliente cliente;                // asociación: flecha continua Pedido → Cliente
}
class Impresora {
    void imprimir(Documento d) { … }        // dependencia: flecha discontinua Impresora ⇢ Documento
}
\`\`\`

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

<!--ej-->
**La «firma» en código de cada patrón**, para reconocerlos de un vistazo:

\`\`\`java
class Context   { private Strategy s;  void op() { s.algorithm(); } }                 // Strategy
class Context   { private State st;    void op() { st.handle(this); } }               // State (st cambia solo)
class Deco implements C { private C c; void op() { c.op(); extra(); } }               // Decorator
class Comp implements C { private List<C> hijos; void op() { for (C h : hijos) h.op(); } }  // Composite
class Adapter implements Target { private Adaptee a; void request() { a.specificRequest(); } } // Adapter
interface Command { void execute(); void undo(); }                                    // Command
class Subject { List<Observer> obs; void notifyObservers() { for (…) o.update(this); } }   // Observer
class Elem { void accept(Visitor v) { v.visit(this); } }                              // Visitor
abstract class A { final void plantilla() { paso1(); paso2(); } abstract void paso1(); } // Template Method
abstract class Creator { abstract Product factoryMethod(); }                          // Factory Method
interface Factory { A createA(); B createB(); }                                       // Abstract Factory
Figure f = prototipo.clone();                                                         // Prototype
\`\`\`
`
  },
  {
    id: "uml",
    num: "⇢",
    tema: "",
    titulo: "Chuleta de UML: flechas y relaciones",
    resumen: "Qué significa cada flecha de un diagrama de clases (herencia, implementación, asociación, agregación, composición y dependencia), cómo se escribe en Java y cómo aparecen en los patrones.",
    md: `## La regla para no perderte

Fíjate en **tres cosas** de cada flecha: si la línea es **continua o punteada**, qué **punta** tiene y si hay un **rombo** en el otro extremo.

| Lo que ves | Se lee | Relación | En Java |
|---|---|---|---|
| Línea **continua** + **triángulo hueco** ▷ | «es un» | **Herencia** | \`extends\` |
| Línea **punteada** + **triángulo hueco** ▷ | «es un» (cumple el contrato) | **Implementación** | \`implements\` |
| Línea **continua** + **punta abierta** → | «conoce a» / «tiene un» | **Asociación** | un **atributo** |
| **Rombo hueco** ◇ + línea continua | «tiene» (las partes vienen de fuera) | **Agregación** | atributo (normalmente una lista) que le pasan |
| **Rombo relleno** ◆ + línea continua | «se compone de» (las partes son suyas) | **Composición** | atributo que **crea él mismo** |
| Línea **punteada** + **punta abierta** ⇢ | «usa» | **Dependencia** | parámetro, variable local o \`new\` dentro de un método, **sin atributo** |

Tres trucos:

- **Triángulo = tipos.** El triángulo siempre apunta al padre o a la interfaz. Si la línea es continua, es una clase (\`extends\`); si es punteada, una interfaz (\`implements\`).
- **Continua = lo guarda; punteada = lo usa un momento.** Pasa igual con las puntas: \`──→\` es un atributo y \`┄┄→\` solo se usa dentro de un método.
- **El rombo va en el lado del «todo».** En \`Coche ◆── Rueda\`, el rombo está pegado a \`Coche\`.

## Herencia: \`extends\`

\`\`\`mermaid
classDiagram
  direction LR
  class Animal {
    +comer()
  }
  class Perro {
    +ladrar()
  }
  Animal <|-- Perro
\`\`\`

\`\`\`java
class Perro extends Animal { void ladrar() { … } }
\`\`\`

## Implementación: \`implements\`

\`\`\`mermaid
classDiagram
  direction LR
  class Forma {
    <<interface>>
    +dibujar()
  }
  class Circulo {
    +dibujar()
  }
  Forma <|.. Circulo
\`\`\`

\`\`\`java
interface Forma { void dibujar(); }
class Circulo implements Forma { public void dibujar() { … } }
\`\`\`

## Asociación: un atributo

\`\`\`mermaid
classDiagram
  direction LR
  class Pedido {
    -cliente: Cliente
  }
  Pedido --> Cliente : cliente
\`\`\`

\`\`\`java
class Pedido {
    private Cliente cliente;      // lo GUARDA
}
\`\`\`

La punta indica **quién conoce a quién** (navegabilidad): el pedido conoce a su cliente, pero el cliente no tiene por qué conocer sus pedidos. El texto de la flecha (\`cliente\`) es el **rol**, que suele coincidir con el nombre del atributo.

## Agregación: «tiene», pero las partes vienen de fuera

\`\`\`mermaid
classDiagram
  direction LR
  class Equipo {
    -jugadores: List~Jugador~
    +Equipo(List~Jugador~)
  }
  Equipo o--> "*" Jugador : jugadores
\`\`\`

\`\`\`java
class Equipo {
    private List<Jugador> jugadores;
    Equipo(List<Jugador> js) { jugadores = js; }    // se los pasan de fuera
}
// Si el equipo desaparece, los jugadores siguen existiendo
\`\`\`

## Composición: las partes son suyas

\`\`\`mermaid
classDiagram
  direction LR
  class Casa {
    -habitaciones: List~Habitacion~
  }
  Casa *--> "1..*" Habitacion : habitaciones
\`\`\`

\`\`\`java
class Casa {
    private List<Habitacion> habitaciones = new ArrayList<>();
    Casa() { habitaciones.add(new Habitacion()); }   // las CREA ella
}
// Si la casa desaparece, sus habitaciones también
\`\`\`

## Dependencia: la usa, pero no la guarda

\`\`\`mermaid
classDiagram
  direction LR
  class Informe {
    +imprimir(Impresora)
  }
  Informe ..> Impresora
\`\`\`

\`\`\`java
class Informe {
    void imprimir(Impresora imp) { imp.print(this); }   // parámetro, NO atributo
}
\`\`\`

También es dependencia crear un objeto en un método sin guardarlo (\`new Producto()\` en un factory method). En los patrones se usa mucho con la etiqueta «crea».

## Lo que va dentro de las cajas

| Símbolo | Significa |
|---|---|
| \`+\` | \`public\` |
| \`-\` | \`private\` |
| \`#\` | \`protected\` |
| \`~\` | de paquete (sin modificador) |
| \`«interface»\` encima del nombre | Es una interfaz |
| Nombre en *cursiva* o \`«abstract»\` | Clase o método abstracto |
| Subrayado | \`static\` |
| \`nombre: Tipo\` | Atributo y su tipo |
| \`metodo(Param): Retorno\` | Método, parámetros y tipo que devuelve |
| Nota (rectángulo con la esquina doblada) unida con línea punteada | Código o comentario de un método: muy útil en el examen |

**Multiplicidad** (los números junto a la punta): \`1\` exactamente uno, \`0..1\` uno o ninguno, \`*\` o \`0..*\` cualquier número, \`1..*\` al menos uno.

\`\`\`mermaid
classDiagram
  direction LR
  class Figura {
    <<abstract>>
    #color: Color
    -id: int
    +dibujar()*
    +getColor() Color
  }
  note for Figura "dibujar() es abstracto (*)\\n# protected, - private, + public"
\`\`\`

## Las flechas en los patrones

Leyenda: \`──▷\` herencia · \`┄┄▷\` implementación · \`──→\` asociación (atributo) · \`◇──→\` agregación · \`┄┄→\` dependencia.

| Patrón | Relaciones clave |
|---|---|
| **Strategy** | \`Context ◇──→ Strategy\` (atributo \`strategy\`) · \`ConcreteStrategyA ┄┄▷ Strategy\` |
| **State** | \`Context ◇──→ State\` (atributo \`state\`) · \`ConcreteStateA ┄┄▷ State\` |
| **Template Method** | Solo herencia: \`ConcreteClass ──▷ AbstractClass\` |
| **Factory Method** | \`ConcreteCreator ──▷ Creator\` · \`ConcreteCreator ┄┄→ ConcreteProduct\` («crea») · \`ConcreteProduct ┄┄▷ Product\` |
| **Abstract Factory** | \`ConcreteFactory1 ┄┄▷ AbstractFactory\` · \`ConcreteFactory1 ┄┄→ ProductA1\` («crea») |
| **Prototype** | \`Client ──→ Prototype\` (atributo \`prototype\`) · \`ConcretePrototype ┄┄▷ Prototype\` |
| **Composite** | \`Leaf ┄┄▷ Component\` · \`Composite ┄┄▷ Component\` · \`Composite ◇──→ * Component\` (atributo \`hijos\`) |
| **Decorator** | \`Decorator ┄┄▷ Component\` **y** \`Decorator ◇──→ Component\` (implementa y tiene) · \`ConcreteDecoratorA ──▷ Decorator\` |
| **Adapter (objetos)** | \`Adapter ┄┄▷ Target\` · \`Adapter ──→ Adaptee\` (atributo \`adaptee\`) |
| **Adapter (clases)** | \`Adapter ┄┄▷ Target\` · \`Adapter ──▷ Adaptee\` (**dos triángulos**) |
| **Observer** | \`Subject ◇──→ * Observer\` · \`ConcreteObserver ──→ ConcreteSubject\` (atributo \`subject\`) |
| **Command** | \`Invoker ◇──→ Command\` · \`ConcreteCommand ──→ Receiver\` (atributo \`receiver\`) |
| **Visitor** | \`Element ┄┄→ Visitor\` (parámetro de \`accept\`) · \`ConcreteVisitor ┄┄▷ Visitor\` |

Fíjate en que **Composite y Decorator** son los dos casos en los que una clase **implementa** una interfaz **y a la vez tiene** objetos de esa misma interfaz (dos flechas entre las mismas cajas). Eso es lo que los hace recursivos.

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  Client --> Target
  Target <|.. ObjectAdapter
  ObjectAdapter --> Adaptee : adaptee
  Target <|.. ClassAdapter
  Adaptee <|-- ClassAdapter
  note for ObjectAdapter "objetos: TIENE un Adaptee"
  note for ClassAdapter "clases: ES un Adaptee"
\`\`\`

## Diagramas de secuencia

| Lo que ves | Significa |
|---|---|
| Caja arriba \`:Clase\` o \`nombre:Clase\` | Un **objeto** (no una clase) |
| Línea punteada vertical bajo la caja | Su **línea de vida** |
| Rectángulo estrecho sobre la línea de vida | El objeto está **ejecutando** un método |
| Flecha **continua** con punta llena → | **Llamada** a un método (mensaje) |
| Flecha **punteada** de vuelta ⇠ | **Retorno** (opcional si no devuelve nada interesante) |
| Flecha que vuelve al mismo objeto | Se llama **a sí mismo** (\`this.metodo()\`) |
| Flecha a una caja nueva con \`new\` / «create» | **Crea** un objeto |

\`\`\`mermaid
sequenceDiagram
  participant C as :Cliente
  participant S as :ConcreteSubject
  participant O as :ConcreteObserver
  C->>S: setState(5)
  S->>S: notify()
  S->>O: update()
  O->>S: getState()
  S-->>O: 5
\`\`\`

## Errores típicos en el examen

- **Herencia con línea punteada** (o implementación con línea continua): el triángulo apunta bien, pero el tipo de línea dice otra cosa.
- **Flecha al revés**: el triángulo apunta al **padre**, no al hijo. La punta de asociación apunta **al que es conocido**.
- **Poner asociación cuando no hay atributo**: si solo es un parámetro, es **dependencia** (punteada).
- **Rombo en el lado equivocado**: va pegado al **todo** (\`Composite\`), no a la parte.
- **Olvidar «interface» o la cursiva** de lo abstracto: el profesor lo mira.
- **Mezclar clases y objetos**: en el diagrama de clases van **clases** (\`Ticket\`); en el de secuencia y el de objetos, **objetos** (\`:Header1\`).

Si dudas entre asociación, agregación y composición, una **asociación** (flecha continua normal) con el nombre del atributo nunca está mal.
`
  },
  {
    id: "diagramas",
    num: "▦",
    tema: "",
    titulo: "Diagramas de todos los patrones",
    resumen: "Solo los diagramas de clases de cada patrón, con sus participantes y el código clave en notas, para repasarlos de un vistazo.",
    md: `La estructura de cada patrón con los nombres del libro (GoF). Las notas tienen el código clave de los métodos, que es lo que conviene poner también en el examen. Si dudas de qué significa una flecha, mira la **Chuleta de UML**.

## Strategy

*Encapsular algoritmos intercambiables. El cliente elige.*

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    -strategy: Strategy
    +Context(Strategy)
    +setStrategy(Strategy)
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
  note for Context "contextInterface(): strategy.algorithmInterface()"
\`\`\`

## State

*El comportamiento cambia con el estado. Los estados hacen las transiciones.*

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    -state: State
    +request()
    ~setState(State)
  }
  class State {
    <<interface>>
    +handle(Context)
  }
  Context o--> State : state
  State <|.. ConcreteStateA
  State <|.. ConcreteStateB
  note for Context "request(): state.handle(this)"
  note for ConcreteStateA "handle(c): ... c.setState(new ConcreteStateB())"
\`\`\`

## Template Method

*El padre fija el esqueleto. Las subclases rellenan los pasos.*

\`\`\`mermaid
classDiagram
  direction TB
  class AbstractClass {
    <<abstract>>
    +templateMethod()
    #primitiveOperation1()*
    #primitiveOperation2()*
    #hook()
  }
  class ConcreteClass {
    #primitiveOperation1()
    #primitiveOperation2()
  }
  AbstractClass <|-- ConcreteClass
  note for AbstractClass "final templateMethod(): primitiveOperation1(); ... primitiveOperation2(); if (hook()) ..."
\`\`\`

## Factory Method

*Una subclase decide qué producto se crea.*

\`\`\`mermaid
classDiagram
  direction TB
  class Creator {
    <<abstract>>
    +anOperation()
    #factoryMethod()* Product
  }
  class ConcreteCreator {
    #factoryMethod() Product
  }
  class Product {
    <<interface>>
  }
  Creator <|-- ConcreteCreator
  Product <|.. ConcreteProduct
  ConcreteCreator ..> ConcreteProduct : crea
  Creator ..> Product
  note for Creator "anOperation(): product = factoryMethod(); ..."
  note for ConcreteCreator "factoryMethod(): return new ConcreteProduct()"
\`\`\`

## Abstract Factory

*Una fábrica crea una familia entera de productos que van juntos.*

\`\`\`mermaid
classDiagram
  direction TB
  class AbstractFactory {
    <<interface>>
    +createProductA() AbstractProductA
    +createProductB() AbstractProductB
  }
  class AbstractProductA {
    <<interface>>
  }
  class AbstractProductB {
    <<interface>>
  }
  Client --> AbstractFactory
  Client --> AbstractProductA
  Client --> AbstractProductB
  AbstractFactory <|.. ConcreteFactory1
  AbstractFactory <|.. ConcreteFactory2
  AbstractProductA <|.. ProductA1
  AbstractProductA <|.. ProductA2
  AbstractProductB <|.. ProductB1
  AbstractProductB <|.. ProductB2
  ConcreteFactory1 ..> ProductA1 : crea
  ConcreteFactory1 ..> ProductB1 : crea
  ConcreteFactory2 ..> ProductA2 : crea
  ConcreteFactory2 ..> ProductB2 : crea
\`\`\`

## Prototype

*Se crean objetos copiando un prototipo.*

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
  class ConcretePrototype1 {
    +clone() Prototype
  }
  class ConcretePrototype2 {
    +clone() Prototype
  }
  Client --> Prototype : prototype
  Prototype <|.. ConcretePrototype1
  Prototype <|.. ConcretePrototype2
  note for Client "operation(): p = prototype.clone()"
  note for ConcretePrototype1 "clone(): return copia de this (profunda)"
\`\`\`

## Composite

*Árbol todo-parte. Hojas y grupos se tratan igual.*

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
    +add(Component)
    +remove(Component)
    +getChild(int) Component
  }
  class Leaf {
    +operation()
  }
  class Composite {
    -children: List~Component~
    +operation()
    +add(Component)
    +remove(Component)
    +getChild(int) Component
  }
  Client --> Component
  Component <|.. Leaf
  Component <|.. Composite
  Composite o--> "*" Component : children
  note for Composite "operation(): for (c : children) c.operation()"
\`\`\`

## Decorator

*Envolver un objeto para añadirle responsabilidades. Misma interfaz.*

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  class ConcreteComponent {
    +operation()
  }
  class Decorator {
    <<abstract>>
    #component: Component
    +Decorator(Component)
    +operation()
  }
  class ConcreteDecoratorA {
    -addedState
    +operation()
  }
  class ConcreteDecoratorB {
    +operation()
    -addedBehavior()
  }
  Component <|.. ConcreteComponent
  Component <|.. Decorator
  Decorator o--> Component : component
  Decorator <|-- ConcreteDecoratorA
  Decorator <|-- ConcreteDecoratorB
  note for Decorator "operation(): component.operation()"
  note for ConcreteDecoratorB "operation(): super.operation(); addedBehavior()"
\`\`\`

## Adapter (versión de objetos)

*El adaptador TIENE un adaptado y traduce las llamadas.*

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  class Adapter {
    -adaptee: Adaptee
    +Adapter(Adaptee)
    +request()
  }
  class Adaptee {
    +specificRequest()
  }
  Client --> Target
  Target <|.. Adapter
  Adapter --> Adaptee : adaptee
  note for Adapter "request(): adaptee.specificRequest()"
\`\`\`

## Adapter (versión de clases)

*El adaptador ES un adaptado (hereda). Dos triángulos.*

\`\`\`mermaid
classDiagram
  direction LR
  class Target {
    <<interface>>
    +request()
  }
  class Adapter {
    +request()
  }
  class Adaptee {
    +specificRequest()
  }
  Client --> Target
  Target <|.. Adapter
  Adaptee <|-- Adapter
  note for Adapter "request(): specificRequest()"
\`\`\`

## Command

*La petición es un objeto: se guarda, se encola y se deshace.*

\`\`\`mermaid
classDiagram
  direction LR
  class Invoker {
    -command: Command
    +setCommand(Command)
    +invoke()
  }
  class Command {
    <<interface>>
    +execute()
    +undo()
  }
  class ConcreteCommand {
    -receiver: Receiver
    -state
    +execute()
    +undo()
  }
  class Receiver {
    +action()
  }
  Client ..> ConcreteCommand : crea
  Client ..> Receiver
  Invoker o--> Command : command
  Command <|.. ConcreteCommand
  ConcreteCommand --> Receiver : receiver
  note for ConcreteCommand "execute(): receiver.action()"
  note for Invoker "invoke(): command.execute()"
\`\`\`

## Observer

*Cuando el sujeto cambia, avisa a todos sus observadores.*

\`\`\`mermaid
classDiagram
  direction TB
  class Subject {
    <<abstract>>
    -observers: List~Observer~
    +attach(Observer)
    +detach(Observer)
    +notify()
  }
  class ConcreteSubject {
    -subjectState
    +getState()
    +setState()
  }
  class Observer {
    <<interface>>
    +update()
  }
  class ConcreteObserver {
    -subject: ConcreteSubject
    -observerState
    +update()
  }
  Subject o--> "*" Observer : observers
  Subject <|-- ConcreteSubject
  Observer <|.. ConcreteObserver
  ConcreteObserver --> ConcreteSubject : subject
  note for Subject "notify(): for (o : observers) o.update()"
  note for ConcreteObserver "update(): observerState = subject.getState()"
\`\`\`

Secuencia típica (lo que pidió el examen de 2016):

\`\`\`mermaid
sequenceDiagram
  participant C as :Cliente
  participant S as :ConcreteSubject
  participant O1 as :ConcreteObserver
  participant O2 as :ConcreteObserver
  C->>S: attach(o1)
  C->>S: attach(o2)
  C->>S: setState()
  S->>S: notify()
  S->>O1: update()
  O1->>S: getState()
  S->>O2: update()
  O2->>S: getState()
\`\`\`

## Visitor

*Operaciones nuevas sin tocar los elementos. Despacho doble.*

\`\`\`mermaid
classDiagram
  direction TB
  class Visitor {
    <<interface>>
    +visitConcreteElementA(ConcreteElementA)
    +visitConcreteElementB(ConcreteElementB)
  }
  class Element {
    <<interface>>
    +accept(Visitor)
  }
  class ConcreteElementA {
    +accept(Visitor)
    +operationA()
  }
  class ConcreteElementB {
    +accept(Visitor)
    +operationB()
  }
  Client --> Visitor
  Client --> ObjectStructure
  ObjectStructure o--> "*" Element
  Visitor <|.. ConcreteVisitor1
  Visitor <|.. ConcreteVisitor2
  Element <|.. ConcreteElementA
  Element <|.. ConcreteElementB
  Element ..> Visitor
  note for ConcreteElementA "accept(v): v.visitConcreteElementA(this)"
\`\`\`

## Los que se parecen, juntos

| Misma estructura | Qué los distingue |
|---|---|
| **Strategy** y **State** | Strategy: la elige el cliente y no hay transiciones. State: los estados cambian solos (\`setState\`). |
| **Decorator** y **Composite** | Los dos implementan y tienen \`Component\`. Decorator envuelve **uno** y añade algo; Composite tiene **muchos** hijos. |
| **Decorator** y **Adapter (objetos)** | Los dos envuelven. Decorator **mantiene** la interfaz; Adapter la **cambia** (\`Target\` ≠ \`Adaptee\`). |
| **Factory Method** y **Template Method** | Los dos usan herencia y métodos abstractos. Factory Method es un caso de Template Method cuyo paso es **crear** un objeto. |
| **Command** y **Strategy** | Los dos encapsulan algo en un objeto. Command es **una petición** concreta (con receptor y \`undo\`); Strategy es **un algoritmo** que usa el contexto. |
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

<!--ej-->
**En código:** el cliente no toca el estado del objeto, le envía un mensaje y el objeto decide cómo responder.

\`\`\`java
class CuentaBancaria {
    private double saldo;                        // oculto: nadie lo toca desde fuera

    public void ingresar(double cantidad) {     // mensaje que la cuenta sabe recibir
        if (cantidad <= 0) throw new IllegalArgumentException("Cantidad no válida");
        saldo += cantidad;
    }
    public boolean puedeRetirar(double cantidad) { return saldo >= cantidad; }
}

// Cliente: envía mensajes (nombre + argumentos); no sabe cómo se guarda el saldo
cuenta.ingresar(100);
// cuenta.saldo += 100;   ← no compila: el estado está encapsulado
\`\`\`

## Signatura, interfaz y tipo

| Concepto | Definición |
|---|---|
| **Signatura** de un método | Su nombre, los parámetros que recibe y el tipo que devuelve. |
| **Método** | Representa dos cosas: el mensaje que el objeto es capaz de recibir *y* cómo reacciona al recibirlo. |
| **Interfaz** de un objeto | El conjunto de todas sus signaturas públicas: lo que le podemos pedir. |
| **Tipo** | El nombre que denota una interfaz concreta. |

Un objeto puede tener **varios tipos**: parte de su interfaz se describe con un tipo y el resto con otros (por ejemplo, una clase que implementa \`Figura\` y \`Serializable\`). Cada cliente lo ve solo por el tipo que le interesa.

<!--ej-->
\`\`\`java
interface Figura {                // TIPO «Figura» = nombre de una interfaz
    void dibujar();               // signatura: nombre dibujar, sin parámetros, devuelve void
    double area();
}

class Circulo implements Figura, Serializable {   // el objeto tiene VARIOS tipos
    private double radio;
    public void dibujar() { … }                    // método: el mensaje + cómo reacciona
    public double area() { return Math.PI * radio * radio; }
}

Figura f = new Circulo();         // el dibujo lo ve solo como Figura
Serializable s = new Circulo();   // el guardado en disco lo ve solo como Serializable
\`\`\`

La **interfaz** de \`Circulo\` es el conjunto de sus signaturas públicas: \`dibujar()\` y \`area()\`.

## Síntomas de «programación estructurada encubierta»

Si ves esto en un diseño, no se están repartiendo bien las responsabilidades:

- **Métodos largos**: no se está delegando.
- **Muchas llamadas a métodos del mismo objeto** («C con clases»).
- **Preguntarse *cómo* se calcula algo** (el factorial) en vez de *quién* lo calcula.
- **La típica clase \`Util\`**: no se ha encontrado un «quién».
- **Mezclar operandos y opciones** en los parámetros (lo verás más abajo).

<!--ej-->
**Síntoma: método largo que no delega y clase \`Util\`.**

\`\`\`java
// MAL: un método que lo hace todo y una clase Util sin «quién»
class Util {
    static double totalFactura(Factura f) {
        double total = 0;
        for (Linea l : f.getLineas())
            total += l.getPrecio() * l.getCantidad() * (1 + l.getProducto().getIva());
        return total;
    }
}

// BIEN: cada objeto hace lo suyo y delega
class Linea {
    double importe() { return precio * cantidad * (1 + producto.iva()); }
}
class Factura {
    double total() {
        double total = 0;
        for (Linea l : lineas) total += l.importe();
        return total;
    }
}
\`\`\`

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

<!--ej-->
\`\`\`java
// Versión 1: guarda Fahrenheit
class Temperatura {
    private double fahrenheit;
    Temperatura(double celsius) { fahrenheit = celsius * 9 / 5 + 32; }
    double celsius() { return (fahrenheit - 32) * 5 / 9; }
}

// Versión 2: guarda Celsius
class Temperatura {
    private double celsius;
    Temperatura(double celsius) { this.celsius = celsius; }
    double celsius() { return celsius; }
}
\`\`\`

El **estado concreto** (los atributos) es distinto en las dos versiones. El **estado abstracto** es el mismo: \`new Temperatura(20).celsius()\` devuelve 20 en ambas. Para el cliente son el mismo objeto porque **se comportan igual**.

## Métodos de acceso: la verdadera razón

\`getEdad()\`/\`setEdad()\` parecen «lo mismo que un atributo público con más código». Sus ventajas:

1. **Controlar la modificación**: se puede validar (\`if (edad < 0 || edad > 120) throw …\`) y se sabe quién corrompe los datos.
2. La importante: **ocultar la información** (criterio de independencia). Si cambiamos \`edad\` por \`fechaDeNacimiento\`, \`getEdad()\` sigue igual y los clientes no se enteran.

> **Criterio de independencia**: una clase no debe saber de otra ni su implementación, ni sus atributos, ni sus modos de operación. Solo los mensajes que puede recibir.

Ojo: si los getters/setters se generan a partir de los atributos (y no de lo que necesitan los clientes), cambiarán cada vez que cambie la implementación y no ganas nada.

<!--ej-->
\`\`\`java
// Antes: se guarda la edad
class Persona {
    private int edad;
    public int getEdad() { return edad; }
    public void setEdad(int edad) {
        if (edad < 0 || edad > 120) throw new IllegalArgumentException();   // ventaja 1: control
        this.edad = edad;
    }
}

// Después: se guarda la fecha de nacimiento. getEdad() no cambia de signatura.
class Persona {
    private LocalDate nacimiento;
    public int getEdad() {                                                  // ventaja 2: ocultación
        return Period.between(nacimiento, LocalDate.now()).getYears();
    }
}
\`\`\`

Los clientes que llaman a \`getEdad()\` **no se enteran del cambio**. Si \`edad\` hubiera sido un atributo público, habría que cambiarlos todos.

## Pequeña guía de diseño basado en responsabilidades

Lo difícil es **extraer responsabilidades y saber a quién asignarlas**. Hay que centrarse en el *qué*, pero sin separarlo nunca del *quién*.

1. **Elegir una tarea** (el qué): extraer la responsabilidad.
2. **Decidir quién la hace**: ¿alguna clase o interfaz que ya tengamos? Si no, acabamos de descubrir una nueva, y con una responsabilidad concreta.
3. **Decidir los mensajes**: atómicos (para poder combinarlos), con solo la información imprescindible, aprovechando que los objetos recuerdan su estado.
4. **Implementar**, sin errores: constructores que dejen el objeto en estado válido, salir de cada método en estado válido, comprobar parámetros. **No preocuparse por la eficiencia hasta el final**: no tiene sentido optimizar algo que puede desaparecer al refactorizar.

Los **patrones de diseño** ayudan en los pasos 2 y 3.

<!--ej-->
**Ejemplo de los pasos con una biblioteca:**

1. Tarea: «prestar un libro a un socio».
2. ¿Quién? El socio sabe cuántos préstamos tiene; el libro sabe si está disponible. Aparece una clase nueva, \`Prestamo\`.
3. Mensajes atómicos y con la información justa.
4. Implementación que deja siempre los objetos en estado válido:

\`\`\`java
class Socio {
    private List<Prestamo> prestamos = new ArrayList<>();
    boolean puedePedirPrestado() { return prestamos.size() < 3; }

    Prestamo tomarPrestado(Libro libro) {
        if (!puedePedirPrestado() || !libro.estaDisponible())
            throw new IllegalStateException("No se puede prestar");   // se comprueban los parámetros
        Prestamo p = new Prestamo(this, libro);   // el constructor deja el préstamo en estado válido
        prestamos.add(p);
        libro.marcarPrestado();
        return p;
    }
}
\`\`\`

## Fichas CRC

**Clase – Responsabilidades – Colaboraciones** (Beck y Cunningham). Una ficha por clase con su nombre, lo que hace y con quién colabora. Sirven para repartir responsabilidades «jugando» los escenarios antes de programar (el ejemplo de las diapositivas es Modelo-Vista-Controlador).

<!--ej-->
**Ficha CRC y su traducción a código:**

| Clase: \`Pedido\` | |
|---|---|
| **Responsabilidades** | **Colaboraciones** |
| Calcular su total | \`LineaPedido\` |
| Confirmarse | \`Almacen\`, \`Notificador\` |

\`\`\`java
class Pedido {
    private List<LineaPedido> lineas;          // colabora con LineaPedido
    private Almacen almacen;                    // colabora con Almacen
    private Notificador notificador;            // colabora con Notificador

    double total() {                            // responsabilidad 1
        return lineas.stream().mapToDouble(LineaPedido::importe).sum();
    }
    void confirmar() {                          // responsabilidad 2
        almacen.reservar(lineas);
        notificador.enviar("Pedido confirmado");
    }
}
\`\`\`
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

<!--ej-->
\`\`\`java
// Herencia de INTERFAZ: me comprometo a cumplir un tipo (subtipo de Figura)
class Circulo implements Figura {
    public void dibujar() { … }
}

// Herencia de IMPLEMENTACIÓN: reutilizo el código de otra clase
class PilaConLista extends ArrayList<Object> {      // hereda add, remove, get…
    void apilar(Object o) { add(o); }
    Object desapilar() { return remove(size() - 1); }
}
\`\`\`

El segundo caso es un mal ejemplo a propósito: \`PilaConLista\` hereda también \`add(int, Object)\` o \`get(i)\`, que rompen la idea de pila. Para reutilizar código suele ser mejor **delegar** en un atributo \`private List<Object> elementos\`.

**Criterio de diseño en código:** el objeto que delega pide una interfaz, no una clase.

\`\`\`java
class Impresora {
    void imprimir(Imprimible doc) { doc.formatear(); … }   // le da igual de quién herede doc
}
\`\`\`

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

<!--ej-->
**Las tres partes completas, cada una escrita por alguien distinto:**

\`\`\`java
// Programador A (no conoce a Persona)
interface Ordenable { boolean anteriorA(Ordenable otro); }
class Ordenatriz {
    public void ordena(Ordenable[] v) {
        for (int i = 0; i < v.length - 1; i++)
            for (int j = 0; j < v.length - 1 - i; j++)
                if (v[j + 1].anteriorA(v[j])) { Ordenable t = v[j]; v[j] = v[j + 1]; v[j + 1] = t; }
    }
}

// Programador C (escribe Persona mucho después)
class Persona implements Ordenable {
    private String nombre;
    public boolean anteriorA(Ordenable otro) {
        return nombre.compareTo(((Persona) otro).nombre) < 0;
    }
}

new Ordenatriz().ordena(personas);   // funciona sin que A y C se conozcan
\`\`\`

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

<!--ej-->
**Uso desde el cliente y por qué el método es \`protected\`:**

\`\`\`java
Cantaor c = new Jubilado();
c.canta();                    // Carraspea / Soy mineroooOOOooo... / Esquiva tomates
// c.cuandoQuieraMaestro();   ← no compila: es protected, el cliente solo ve canta()
\`\`\`

| Si el método fuera… | Problema |
|---|---|
| \`public abstract\` | El cliente podría llamar solo al trozo del medio, sin carraspear ni esquivar tomates. |
| \`private abstract\` | No compila: las subclases no podrían implementarlo. |
| \`abstract\` sin modificador (de paquete) | Una subclase de otro paquete no podría implementarlo. |

### «Añadir métodos en la subclase»: la falsa ventaja

Se dice que la ventaja de la OO es coger una clase hecha y añadirle operaciones. En la práctica **no mucho**: los clientes usan los objetos a través de una interfaz, que no tiene los métodos añadidos, y no saben de qué clase concreta es el objeto. La **verdadera gran ventaja es poder sustituir unos objetos por otros**.

<!--ej-->
\`\`\`java
class Catedratico extends StandardAdepto {
    public void hacerMuchosMuchosArticulos() { … }   // método añadido
}

Adepto a = new Catedratico();      // los clientes trabajan con la interfaz…
a.trabaja();                        // ✔
// a.hacerMuchosMuchosArticulos(); ← no compila: Adepto no lo tiene
((Catedratico) a).hacerMuchosMuchosArticulos();   // solo con un cast: acoplamiento
\`\`\`

Lo valioso no es el método añadido, sino que en \`a\` se puede poner **cualquier** \`Adepto\`.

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

<!--ej-->
\`\`\`java
interface Figura { void dibujar(); void mover(int dx, int dy); }     // contrato: no cambia

abstract class FiguraConOrigen implements Figura {                  // detalle de implementación
    protected int x, y;
    public void mover(int dx, int dy) { x += dx; y += dy; }          // código común
}
class Circulo extends FiguraConOrigen { public void dibujar() { … } }
class Cuadrado extends FiguraConOrigen { public void dibujar() { … } }
\`\`\`

Si mañana se cambia \`FiguraConOrigen\` (por ejemplo, se divide en dos clases abstractas o se elimina), los clientes no se enteran, porque solo conocen \`Figura\`.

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

<!--ej-->
**La tabla en un ejemplo:**

\`\`\`java
// INTERFAZ: la pide un cliente (el Dibujo necesita delegar «dibujarse»). Es la raíz.
interface Figura { void dibujar(); }
class Dibujo { void pintar(List<Figura> fs) { for (Figura f : fs) f.dibujar(); } }

// CLASE ABSTRACTA: la crea el programador para no repetir código. Cuelga de la interfaz.
abstract class AbstractFigura implements Figura {
    public void dibujar() { prepararLienzo(); trazar(); }   // implementa la del ancestro
    protected abstract void trazar();                        // añade una implementación parcial
    private void prepararLienzo() { … }
}
\`\`\`

Cambiar \`Figura\` obliga a revisar \`Dibujo\` y todas las figuras (impacto alto). Cambiar \`AbstractFigura\` no afecta a \`Dibujo\` (impacto bajo).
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

<!--ej-->
**Rigidez y repetición en un mismo ejemplo:** el tipo de envío se comprueba en varios sitios.

\`\`\`java
class Pedido {
    double coste() {
        if (tipoEnvio.equals("normal"))  return 3;
        if (tipoEnvio.equals("urgente")) return 8;
        return 0;
    }
    int diasEntrega() {
        if (tipoEnvio.equals("normal"))  return 5;      // el mismo if, repetido
        if (tipoEnvio.equals("urgente")) return 1;
        return 0;
    }
}
// Añadir "internacional" obliga a tocar coste(), diasEntrega() y cualquier otro if → rigidez.
// Olvidar uno de ellos da un fallo en otra parte → fragilidad.
\`\`\`

Arreglo: un \`interface Envio { double coste(); int diasEntrega(); }\` con una clase por tipo de envío.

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

<!--ej-->
\`\`\`java
// MAL: dos motivos para cambiar (reglas de nómina y base de datos)
class Employee {
    double calculatePay() { … }
    void store() { /* SQL */ }
}

// BIEN: una responsabilidad por clase
class Employee {
    double calculatePay() { … }                // solo cambia si cambian las reglas de pago
}
class EmployeeRepository {
    void store(Employee e) { /* SQL */ }       // solo cambia si cambia la base de datos
}
\`\`\`

Ahora \`calculatePay()\` se puede probar sin tener la base de datos hecha.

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

<!--ej-->
\`\`\`java
interface Servidor { String atender(String peticion); }

class Cliente {
    private final Servidor servidor;                     // depende de la interfaz
    Cliente(Servidor s) { servidor = s; }
    void trabajar() { System.out.println(servidor.atender("datos")); }
}

class ServidorLocal  implements Servidor { public String atender(String p) { … } }
class ServidorRemoto implements Servidor { public String atender(String p) { … } }   // extensión

new Cliente(new ServidorRemoto()).trabajar();   // Cliente no se ha modificado
\`\`\`

Aquí «servidor» no es un servidor web: es la clase que presta un servicio a otra.

### LSP · Principio de sustitución de Liskov

> **Los subtipos deben poder sustituir a sus tipos base.**

Las funciones que usan referencias a una clase base deben poder usar objetos de cualquier clase derivada **sin saberlo**. Las derivadas extienden la base **sin alterar su comportamiento** ni violar su contrato.

- Ejemplo clásico: \`Cuadrado extends Rectangulo\`. Si \`setAncho()\` en un cuadrado cambia también el alto, un cliente que espera un rectángulo se rompe.
- Síntoma: el cliente necesita \`instanceof\` o *downcasts* para tratar a los subtipos. No debería ni saber que existen.

<!--ej-->
\`\`\`java
class Rectangulo {
    protected int ancho, alto;
    void setAncho(int a) { ancho = a; }
    void setAlto(int h)  { alto = h; }
    int area() { return ancho * alto; }
}

class Cuadrado extends Rectangulo {
    void setAncho(int a) { ancho = alto = a; }   // cambia el comportamiento heredado
    void setAlto(int h)  { ancho = alto = h; }
}

void prueba(Rectangulo r) {
    r.setAncho(5);
    r.setAlto(4);
    assert r.area() == 20;   // con un Cuadrado da 16: el subtipo no sustituye a la base
}
\`\`\`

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

<!--ej-->
\`\`\`java
class Sale {
    private List<SalesLineItem> lineas;
    double getTotal() {                                  // Sale conoce sus líneas
        double total = 0;
        for (SalesLineItem l : lineas) total += l.getSubtotal();
        return total;
    }
}
class SalesLineItem {
    private int cantidad;
    private ProductSpecification producto;
    double getSubtotal() { return cantidad * producto.getPrice(); }   // conoce cantidad y producto
}
class ProductSpecification {
    private double precio;
    double getPrice() { return precio; }                  // conoce el precio
}
\`\`\`

### Creador

> Asignar a B la responsabilidad de crear objetos A si (cuantas más, mejor): **B contiene A**, **B registra A**, **B usa estrechamente A**, o **B tiene los datos de inicialización de A**.

Idea: si B ya está asociada a A, que la cree no añade acoplamiento. Ejemplo: \`Sale.makeLineItem(quantity)\` crea las \`SalesLineItem\`.

> **Opinión del profesor**: el principio es demasiado general («registra» y «usa estrechamente» no están claros). Larman prefiere la clase contenedora, pero para el profesor **la mejor candidata suele ser la que tiene los datos de inicialización**. Para crear objetos en serio, mejor patrones como Factory Method o Abstract Factory.

<!--ej-->
\`\`\`java
class Sale {
    private List<SalesLineItem> lineas = new ArrayList<>();

    // Sale CONTIENE las líneas → Sale las crea
    SalesLineItem makeLineItem(ProductSpecification p, int cantidad) {
        SalesLineItem l = new SalesLineItem(p, cantidad);
        lineas.add(l);
        return l;
    }
}
\`\`\`

### Bajo acoplamiento

> Asignar la responsabilidad de forma que el acoplamiento **permanezca bajo**.

El **acoplamiento** mide la fuerza con que un elemento está conectado con otros. Mucho acoplamiento → le afectan los cambios de otros, cuesta entenderlo aislado y cuesta reutilizarlo.

**Formas comunes de acoplamiento**: tener un atributo de otro tipo; invocar sus servicios; tener un método que lo referencia (parámetro, variable local o valor devuelto); implementar una interfaz; y **ser subclase** de otro, que es una de las causas de acoplamiento **más fuertes**.

**Ejemplo \`Register\`/\`Sale\`/\`Payment\`**: si el registro crea el pago y se lo pasa a la venta, \`Register\` queda acoplado a \`Payment\`. Si lo crea la venta (\`sale.makePayment()\`), no aumenta el acoplamiento, porque la venta iba a conocer el pago de todos modos.

Matices importantes:

- No hay medida absoluta. Cero acoplamiento es un **mal diseño OO**: los objetos tienen que colaborar.
- El problema no es el acoplamiento en sí, sino el acoplamiento con **elementos inestables**. Céntrate en lo que realmente puede variar, sin flexibilidad de más.
- Kent Beck: *el acoplamiento propaga el cambio*. Dos elementos están acoplados respecto a un cambio si cambiar uno obliga a cambiar el otro.

<!--ej-->
\`\`\`java
// Más acoplamiento: Register conoce Payment, Sale y la relación entre ellos
class Register {
    void makePayment(double cantidad) {
        Payment p = new Payment(cantidad);
        sale.addPayment(p);
    }
}

// Menos acoplamiento: Register solo habla con Sale; Sale ya conocía Payment
class Register {
    void makePayment(double cantidad) { sale.makePayment(cantidad); }
}
class Sale {
    void makePayment(double cantidad) { payment = new Payment(cantidad); }
}
\`\`\`

### Alta cohesión

> Asignar la responsabilidad de forma que la cohesión **permanezca alta**.

La **cohesión** mide cuánto se relacionan las responsabilidades de un elemento. Baja cohesión → la clase hace demasiadas cosas sin relación: difícil de entender, reutilizar y mantener, y siempre afectada por los cambios. La mejor es la **cohesión funcional** (todo contribuye a una única tarea). Beck: la cohesión sirve para **«barrer el acoplamiento a un solo montón»** y limitar su propagación.

<!--ej-->
\`\`\`java
// Baja cohesión: hace cosas sin relación
class GestorTienda {
    double calcularTotal(Sale s) { … }
    void enviarEmail(String txt) { … }
    void guardarEnBD(Object o) { … }
    void imprimirTicket(Sale s) { … }
}

// Alta cohesión: cada clase, una tarea
class Sale        { double getTotal() { … } }
class Notificador { void enviarEmail(String txt) { … } }
class Impresora   { void imprimirTicket(Sale s) { … } }
\`\`\`

### Suficiente, completa y primitiva (Booch)

Cualidades de la interfaz de una clase:

- **Suficiente**: tiene lo mínimo para servir a su propósito (un \`Conjunto\` con \`eliminar\` pero sin \`añadir\` no sirve).
- **Completa**: representa todas las características de la abstracción, para que la pueda usar cualquier cliente. Subjetivo y peligroso.
- **Primitiva**: cada operación necesita acceder a la representación interna. \`añadir\` es primitiva; \`añadirVarios\` no (se hace con \`añadir\`).

<!--ej-->
\`\`\`java
interface Conjunto<T> {
    void anadir(T e);              // primitiva
    void eliminar(T e);            // primitiva
    boolean contiene(T e);         // primitiva
    // suficiente: sin anadir() no serviría para nada
}

// anadirVarios NO es primitiva: se construye con anadir
static <T> void anadirVarios(Conjunto<T> c, List<T> elementos) {
    for (T e : elementos) c.anadir(e);
}
\`\`\`

### Controlador

> ¿Quién gestiona un evento de entrada al sistema? Una clase que represente **el sistema, un dispositivo o un subsistema** (*controlador de fachada*: \`Register\`, \`POSSystem\`) o **el escenario de caso de uso** (\`ProcessSaleHandler\`).

La ventana (\`SaleJFrame\`) **no** debe llamar a \`makeLineItem\` del dominio; debe delegar en el controlador (\`register.enterItem(id, qty)\`). Así la lógica de negocio no se mete en la presentación.

<!--ej-->
\`\`\`java
// La ventana no conoce el dominio: delega el evento en el controlador
class SaleJFrame extends JFrame {
    private Register register;                         // controlador de fachada
    void botonAñadirPulsado() {
        register.enterItem(idProducto(), cantidad());
    }
}

class Register {
    private Sale sale;
    void enterItem(String id, int cantidad) {          // aquí empieza la lógica de negocio
        ProductSpecification p = catalogo.buscar(id);
        sale.makeLineItem(p, cantidad);
    }
}
\`\`\`

### Polimorfismo

> Cuando el comportamiento varía según el tipo, asigna la responsabilidad **a los tipos para los que varía**, con operaciones polimórficas.

Si un programa usa lógica condicional según el tipo, cada variante nueva obliga a cambiar esa lógica, y normalmente en varios sitios. Ejemplo: el **Monopoly**, donde cada casilla hace algo distinto cuando cae un jugador (\`square.landedOn(player)\`).

> Uncle Bob: la OO escondió el «goto indirecto» detrás del polimorfismo. Su regla **«ONE SWITCH»**: como mucho un \`switch\` por tipo, y solo para crear los objetos polimórficos (en una factoría); el resto del sistema no lo ve.

<!--ej-->
\`\`\`java
// SIN polimorfismo: lógica condicional por tipo
void caer(Jugador j, Casilla c) {
    switch (c.tipo) {
        case IMPUESTO: j.pagar(200); break;
        case CARCEL:   j.irACarcel(); break;
        case SALIDA:   j.cobrar(200); break;
    }
}

// CON polimorfismo: cada tipo hace lo suyo
interface Casilla { void landedOn(Jugador j); }
class CasillaImpuesto implements Casilla { public void landedOn(Jugador j) { j.pagar(200); } }
class CasillaCarcel   implements Casilla { public void landedOn(Jugador j) { j.irACarcel(); } }

casilla.landedOn(jugador);   // ningún switch
\`\`\`

### Fabricación pura

> Cuando ningún objeto del dominio puede asumir una responsabilidad sin romper la cohesión o el acoplamiento, **inventa una clase artificial** muy cohesiva.

Ejemplo: \`PersistentStorage\` con \`insert(Object)\` y \`update(Object)\`. No es un concepto del dominio (el dependiente de la tienda no sabe qué es), pero libera a \`Sale\` de la persistencia.

<!--ej-->
\`\`\`java
// Clase inventada: no existe en el dominio de la tienda, pero es muy cohesiva
class PersistentStorage {
    void insert(Object o) { /* SQL INSERT */ }
    void update(Object o) { /* SQL UPDATE */ }
}

class Sale { double getTotal() { … } }          // Sale ya no sabe nada de la base de datos
storage.insert(sale);
\`\`\`

### Indirección

> Para evitar el acoplamiento directo entre dos elementos, **pon un objeto intermedio** que medie entre ellos.

*«La mayoría de los problemas en informática se resuelven con otro nivel de indirección»* (David Wheeler).

<!--ej-->
\`\`\`java
// Directo: la tienda depende de la API de un banco concreto
class Tienda { void cobrar(double c) { new BancoSantanderAPI().cargo(c); } }

// Con un intermediario: la tienda solo conoce la pasarela
interface PasarelaPago { void cobrar(double cantidad); }
class PasarelaSantander implements PasarelaPago {
    public void cobrar(double c) { new BancoSantanderAPI().cargo(c); }
}
class Tienda {
    private PasarelaPago pasarela;
    void cobrar(double c) { pasarela.cobrar(c); }
}
\`\`\`

### Variaciones protegidas

> Identifica los puntos de **variación o inestabilidad previsibles** y crea una **interfaz estable** alrededor de ellos.

Es decir, **encapsular y aislar el concepto que varía**. Mecanismos: el principio abierto-cerrado, la ocultación de la información y el polimorfismo.

<!--ej-->
\`\`\`java
// Lo que puede variar: cómo se calculan los impuestos (cambia por país o por ley)
interface CalculadoraImpuestos { double impuestos(Sale s); }      // interfaz estable

class ImpuestosEspaña   implements CalculadoraImpuestos { … }
class ImpuestosPortugal implements CalculadoraImpuestos { … }

class Sale {
    private CalculadoraImpuestos calculadora;   // Sale está protegida frente a ese cambio
    double total() { return subtotal() + calculadora.impuestos(this); }
}
\`\`\`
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

<!--ej-->
**El novato y el experto ante el mismo problema** («hay que calcular el envío de varias formas»):

\`\`\`java
// Novato: vuelve a técnicas no OO
double envio(String tipo, double peso) {
    if (tipo.equals("normal"))  return peso * 1.0;
    if (tipo.equals("urgente")) return peso * 2.5;
    throw new IllegalArgumentException();
}

// Experto: reconoce el problema y reutiliza una solución que ya le funcionó (Strategy)
interface TarifaEnvio { double calcular(double peso); }
class Normal  implements TarifaEnvio { public double calcular(double p) { return p * 1.0; } }
class Urgente implements TarifaEnvio { public double calcular(double p) { return p * 2.5; } }
\`\`\`

## Qué es un patrón

> «Cada patrón describe un problema que se repite una y otra vez en nuestro entorno, y describe el núcleo de la solución a dicho problema, de modo que pueda usarse esta solución millones de veces, aunque siempre de forma ligeramente distinta.» — **Christopher Alexander** (1977)

Alexander era **arquitecto** (de edificios). En *A Pattern Language* (1977) recoge 253 patrones para diseñar casas y ciudades. Los patrones de software son deudores de su trabajo. Habla de **«la calidad sin nombre»**: algo común a los buenos diseños que no se puede reducir a una lista de requisitos.

Ejemplo de Alexander, *Window Place*: en una habitación sin un sitio cómodo junto a la ventana, la persona está dividida entre dos **fuerzas**: quiere sentarse cómoda y se siente atraída por la luz. Solución: haz que al menos una ventana sea un «lugar».

Historia en software: Ward Cunningham y Kent Beck (los primeros en aplicarlos), y Erich Gamma y la «Banda de los Cuatro».

<!--ej-->
**«La misma solución, siempre de forma ligeramente distinta»:** el mismo patrón (Strategy) en dos problemas que no tienen nada que ver.

\`\`\`java
// 1) Ordenar con distintos criterios
interface Comparador { int comparar(Alumno a, Alumno b); }
class PorNota   implements Comparador { … }
class PorNombre implements Comparador { … }

// 2) Comprimir con distintos algoritmos
interface Compresor { byte[] comprimir(byte[] datos); }
class Zip  implements Compresor { … }
class Gzip implements Compresor { … }
\`\`\`

Las clases y los nombres cambian; la estructura (un contexto que delega en una interfaz con varias implementaciones) es la misma.

## Elementos de un patrón

> «Cada patrón es una regla de tres partes que expresa una relación entre un **contexto**, un **problema** y una **solución**.» — Alexander (1979)

- **Contexto**: las situaciones en que aparece el problema.
- **Problema**: la cuestión de diseño recurrente, más un conjunto de **fuerzas**: requisitos, restricciones y propiedades deseables que hay que equilibrar (pueden complementarse o contradecirse). Ejemplo, MVC: debe ser fácil cambiar la interfaz *sin* que se vea afectado el núcleo funcional.
- **Solución**: cómo equilibrar esas fuerzas. En software tiene dos aspectos:
  - **Estructura** (estática): clases participantes y relaciones, cada una con una responsabilidad.
  - **Comportamiento** (dinámico): cómo colaboran, se reparten el trabajo y se comunican.

Un patrón es un **esquema**, no un artefacto implementado para usar tal cual. **No hay dos implementaciones idénticas**: se reconocen la estructura y los roles, pero ajustados a cada problema.

<!--ej-->
**Contexto, problema y solución en un caso concreto:**

\`\`\`java
// CONTEXTO: una aplicación con una vista que muestra un modelo de datos.
// PROBLEMA: cambiar la interfaz gráfica no debe afectar al núcleo (fuerza 1),
//           pero la vista tiene que enterarse de los cambios del modelo (fuerza 2).
// SOLUCIÓN (estructura): el modelo solo conoce una interfaz de observador.
interface ObservadorModelo { void modeloCambiado(); }

class Modelo {
    private List<ObservadorModelo> observadores = new ArrayList<>();
    void suscribir(ObservadorModelo o) { observadores.add(o); }
    void setDato(int d) {
        dato = d;
        // SOLUCIÓN (comportamiento): al cambiar, avisa a todos
        for (ObservadorModelo o : observadores) o.modeloCambiado();
    }
}
\`\`\`

## Niveles de abstracción

| Nivel | Qué describe | Ejemplo |
|---|---|---|
| **Arquitectónicos** | La estructura global de un sistema en subsistemas y sus relaciones. | Modelo-Vista-Controlador (MVC) |
| **De diseño** | Unas pocas clases e interfaces, sus responsabilidades y colaboraciones. Independientes del lenguaje. | Observer y los 23 del GoF |
| **De implementación (modismos, *idioms*)** | Específicos de un lenguaje. Dan un estilo consistente; distinguen a quien domina el lenguaje de quien solo conoce su sintaxis. | Iterar con \`for-each\` en Java |

**MVC**: el **modelo** encapsula el estado y notifica a las vistas sus cambios; la **vista** lo representa y envía los gestos del usuario al controlador; el **controlador** traduce acciones del usuario en cambios del modelo y elige la vista. Internamente usa Observer (vistas observando al modelo), Strategy (controlador como estrategia de la vista) y Composite (vistas anidadas).

<!--ej-->
**Arquitectónico (MVC), muy simplificado:**

\`\`\`java
class Modelo      { int valor; void incrementar() { valor++; notificar(); } … }
class Vista implements ObservadorModelo {
    public void modeloCambiado() { System.out.println("Valor: " + modelo.valor); }
}
class Controlador {
    void botonPulsado() { modelo.incrementar(); }   // traduce la acción del usuario
}
\`\`\`

**De diseño:** cualquiera de los 23 del GoF (Observer está dentro del MVC de arriba).

**Modismo (de implementación), propio de Java:**

\`\`\`java
for (int i = 0; i < lista.size(); i++) procesar(lista.get(i));   // funciona…
for (Elemento e : lista) procesar(e);                            // …pero así escribe Java quien lo domina
\`\`\`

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

<!--ej-->
**El vocabulario común en la práctica:** el nombre del patrón en el código ya explica el diseño.

\`\`\`java
// «El precio se calcula con un Strategy y el carrito avisa con un Observer»
class Carrito {
    private EstrategiaPrecio estrategia;                 // Strategy
    private List<CarritoListener> listeners;             // Observer
    …
}
\`\`\`

Quien conoce los patrones entiende esta clase sin leer el resto del código.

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

<!--ej-->
**La sección «Código de ejemplo»** muestra una implementación mínima. En Java, la de Strategy sería:

\`\`\`java
interface Strategy { int execute(int a, int b); }          // Strategy
class Suma implements Strategy {                            // ConcreteStrategy
    public int execute(int a, int b) { return a + b; }
}
class Context {                                             // Context
    private Strategy strategy;
    Context(Strategy s) { strategy = s; }
    int ejecutar(int a, int b) { return strategy.execute(a, b); }
}
\`\`\`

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

<!--ej-->
**Un ejemplo de cada propósito:**

\`\`\`java
// DE CREACIÓN (Factory Method): cómo se crean los objetos
abstract class PizzaStore { protected abstract Pizza createPizza(String tipo); }

// ESTRUCTURAL (Composite): cómo se componen
class Picture implements Graphic { private List<Graphic> hijos; … }

// DE COMPORTAMIENTO (Observer): cómo se comunican
interface Observer { void update(Subject s); }
\`\`\`

**Ámbito de clases frente a ámbito de objetos:**

\`\`\`java
// DE CLASES: se fija en compilación, con herencia
class NYPizzaStore extends PizzaStore { … }        // la tienda de NY siempre crea pizzas de NY

// DE OBJETOS: se decide en ejecución, con composición
Aplicacion app = new Aplicacion(new MotifWidgetFactory());   // se puede pasar otra factoría
\`\`\`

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

<!--ej-->
**Ejemplo de la primera causa:** crear un objeto especificando su clase.

\`\`\`java
// Causa de rediseño: el informe queda atado a PDF
class Informe {
    void exportar() { Exportador e = new ExportadorPDF(); e.exportar(this); }
}

// Con una factoría, cambiar de formato no obliga a tocar Informe
class Informe {
    private FabricaExportadores fabrica;
    void exportar() { fabrica.crearExportador().exportar(this); }
}
\`\`\`

## Los dos principios del GoF

### 1. Favorecer la composición de objetos frente a la herencia de clases

| Herencia de clases | Composición de objetos |
|---|---|
| Fácil de entender y usar. | Se define **en ejecución**: objetos que tienen referencias a otros. |
| Se fija **en compilación**: no se puede cambiar la implementación heredada en ejecución. | Solo se accede a los objetos por su interfaz: **no rompe la encapsulación**. |
| El padre define parte de la representación de las subclases: **«la herencia rompe la encapsulación»**. | Cualquier objeto se sustituye por otro del mismo tipo. |
| | Clases pequeñas y centradas en una tarea. **Pega**: más objetos, y el comportamiento depende de sus interrelaciones. |

La **delegación** es la forma de composición que permite combinar comportamientos de forma flexible.

<!--ej-->
\`\`\`java
// HERENCIA: el comportamiento queda fijo en compilación
class PatoDeGoma extends PatoQueNoVuela { … }        // no puede empezar a volar nunca

// COMPOSICIÓN: el comportamiento es un objeto que se cambia en ejecución
class Pato {
    private FlyBehaviour vuelo;                        // delegación
    void setVuelo(FlyBehaviour v) { vuelo = v; }
    void volar() { vuelo.fly(); }
}
pato.setVuelo(new FlyWithRocket());                    // ahora vuela con un cohete
\`\`\`

### 2. Programar para una interfaz, no para una implementación

Lo mismo que el DIP: los clientes solo conocen los tipos abstractos, no las clases concretas.

<!--ej-->
\`\`\`java
ArrayList<String> nombres = new ArrayList<>();   // para una implementación
List<String> nombres = new ArrayList<>();        // para una interfaz: luego se puede usar LinkedList

void imprimir(ArrayList<String> l) { … }         // solo acepta ArrayList
void imprimir(List<String> l) { … }              // acepta cualquier lista
\`\`\`

## Cómo elegir un patrón

1. Pensar cómo los patrones resuelven problemas de diseño (encontrar objetos, decidir granularidad, especificar interfaces…).
2. **Leer las intenciones** de los patrones.
3. Estudiar **cómo se relacionan** entre sí.
4. Estudiar **patrones con propósitos parecidos** (las comparativas al final de cada capítulo del GoF).
5. Examinar las **causas de rediseño** y ver si tu problema tiene que ver con alguna.
6. Considerar **qué es lo más probable que cambie** en tu diseño y **encapsular el concepto que varía**.

<!--ej-->
**Paso 6 en código: encapsular el concepto que varía.** Si lo que cambia a menudo es la forma de notificar al usuario:

\`\`\`java
// Lo que varía, detrás de una interfaz…
interface Notificador { void enviar(String msg); }
class PorEmail implements Notificador { … }
class PorSMS   implements Notificador { … }

// …y lo estable, usándola sin saber cuál es
class Pedido {
    private Notificador notificador;
    void confirmar() { notificador.enviar("Pedido confirmado"); }
}
\`\`\`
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

<!--ej-->
**El problema con herencia, en código:**

\`\`\`java
abstract class Duck {
    public void quack() { System.out.println("¡Cuac!"); }
    public void swim()  { System.out.println("Nado"); }
    public void fly()   { System.out.println("Vuelo con mis alas"); }   // ← añadido: ¡todos vuelan!
    public abstract void display();
}

class RubberDuck extends Duck {
    public void quack() { System.out.println("¡Chiflido!"); }   // redefinir…
    public void fly()   { }                                     // …y redefinir
    public void display() { … }
}
class DecoyDuck extends Duck {
    public void quack() { }                                     // otra vez
    public void fly()   { }                                     // código repetido con RubberDuck
    public void display() { … }
}
// Y si se factoriza en NotFlyingDuck, SqueakingDuck, NotFlyingSqueakingDuck…
// aparece la explosión de subclases.
\`\`\`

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

<!--ej-->
**La solución completa en Java:**

\`\`\`java
interface QuackBehaviour { void quack(); }
class Quack     implements QuackBehaviour { public void quack() { System.out.println("¡Cuac!"); } }
class Squeak    implements QuackBehaviour { public void quack() { System.out.println("¡Chiflido!"); } }
class Mute      implements QuackBehaviour { public void quack() { } }

interface FlyBehaviour { void fly(); }
class FlyWithWings implements FlyBehaviour { public void fly() { System.out.println("Vuelo con mis alas"); } }
class NoFly        implements FlyBehaviour { public void fly() { } }   // «no volar» es otra forma de volar

abstract class Duck {
    private QuackBehaviour quackBehaviour;
    private FlyBehaviour flyBehaviour;
    protected Duck(QuackBehaviour q, FlyBehaviour f) { quackBehaviour = q; flyBehaviour = f; }

    public void quack() { quackBehaviour.quack(); }    // delega
    public void fly()   { flyBehaviour.fly(); }        // delega
    public void swim()  { System.out.println("Nado"); }
    public abstract void display();

    public void setFlyBehaviour(FlyBehaviour f)     { flyBehaviour = f; }
    public void setQuackBehaviour(QuackBehaviour q) { quackBehaviour = q; }
}

class MallardDuck extends Duck {
    public MallardDuck() { super(new Quack(), new FlyWithWings()); }
    public void display() { System.out.println("Ánade real"); }
}
class RubberDuck extends Duck {
    public RubberDuck() { super(new Squeak(), new NoFly()); }
    public void display() { System.out.println("Pato de goma"); }
}
class DecoyDuck extends Duck {
    public DecoyDuck() { super(new Mute(), new NoFly()); }
    public void display() { System.out.println("Pato de reclamo"); }
}
\`\`\`

**Uso:**

\`\`\`java
Duck goma = new RubberDuck();
goma.quack();                              // ¡Chiflido!
goma.fly();                                // (nada)
goma.setFlyBehaviour(() -> System.out.println("¡Vuelo con un cohete!"));
goma.fly();                                // ¡Vuelo con un cohete!  (nuevo comportamiento sin tocar Duck)
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** el comportamiento que varía se mete en la clase con condicionales (o se redefine en subclases, como con los patos).

\`\`\`java
class Navegador {
    String modo;   // "coche", "andando", "bus"
    Ruta calcularRuta(Punto a, Punto b) {
        if (modo.equals("coche"))        { /* algoritmo por carreteras */ }
        else if (modo.equals("andando")) { /* algoritmo por aceras */ }
        else if (modo.equals("bus"))     { /* algoritmo por líneas de bus */ }
        …
    }
}
// Modo nuevo → tocar Navegador (rompe OCP). Navegador crece con todos los algoritmos (rompe SRP).
\`\`\`

**✅ Con Strategy:** cada algoritmo en su clase y el contexto delega.

\`\`\`java
interface EstrategiaRuta { Ruta calcular(Punto a, Punto b); }
class RutaCoche   implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }
class RutaAndando implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }
class RutaBus     implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }

class Navegador {
    private EstrategiaRuta estrategia;
    void setEstrategia(EstrategiaRuta e) { estrategia = e; }
    Ruta calcularRuta(Punto a, Punto b) { return estrategia.calcular(a, b); }   // sin if
}

navegador.setEstrategia(new RutaAndando());   // el CLIENTE elige
\`\`\`

| | Sin el patrón | Con Strategy |
|---|---|---|
| Algoritmo nuevo | Modificar \`Navegador\` | Una clase nueva |
| Cambiar en ejecución | Cambiar un String y confiar | \`setEstrategia(...)\` |
| Cada algoritmo | Mezclado con los demás | Aislado y probable por separado |

## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *define una familia de algoritmos, encapsula cada uno de ellos y los hace intercambiables. Permite que el algoritmo varíe independientemente de los clientes que lo usan.*
- **También conocido como**: *Policy*.

<!--ej-->
**La intención en código:** una familia de algoritmos (\`Strategy\`) intercambiables dentro del mismo contexto.

\`\`\`java
Context c = new Context(new ConcreteStrategyA());
c.contextInterface();                   // usa A
c.setStrategy(new ConcreteStrategyB());
c.contextInterface();                   // mismo contexto, ahora con B
\`\`\`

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

<!--ej-->
\`\`\`java
interface Compositor {                       // Strategy
    List<Linea> compose(List<Palabra> texto, int anchoLinea);
}
class SimpleCompositor implements Compositor { … }   // línea a línea
class TeXCompositor    implements Compositor { … }   // por párrafos, como TeX
class ArrayCompositor  implements Compositor { … }   // número fijo de elementos por línea

class Composition {                          // Context
    private Compositor compositor;
    private List<Palabra> texto;
    Composition(Compositor c) { compositor = c; }

    void repair() {
        List<Linea> lineas = compositor.compose(texto, 80);   // sin switch por tipo de algoritmo
        mostrar(lineas);
    }
}
\`\`\`

### Aplicabilidad

Úsese Strategy cuando:

- **Muchas clases relacionadas solo se diferencian en su comportamiento**: se configura una sola clase con uno de varios comportamientos.
- Se necesitan **distintas versiones de un algoritmo**.
- Un algoritmo usa **datos que el contexto no debería conocer** (se evita exponer estructuras específicas de cada algoritmo).
- Los distintos comportamientos aparecen como **múltiples sentencias condicionales**: cada rama pasa a su propia clase.
- Además (no lo dice el libro, sí el profesor): una clase tiene **dos o más aspectos que varían** (con herencia → explosión de subclases), o se quiere **cambiar el comportamiento en tiempo de ejecución**.

<!--ej-->
**El caso de las «múltiples sentencias condicionales»:**

\`\`\`java
// Antes
double precio(Producto p, String tipoCliente) {
    switch (tipoCliente) {
        case "normal":   return p.precio();
        case "socio":    return p.precio() * 0.9;
        case "empleado": return p.precio() * 0.7;
        default: throw new IllegalArgumentException();
    }
}

// Después: cada rama es una estrategia
interface Tarifa { double aplicar(double precio); }
class TarifaNormal   implements Tarifa { public double aplicar(double p) { return p; } }
class TarifaSocio    implements Tarifa { public double aplicar(double p) { return p * 0.9; } }
class TarifaEmpleado implements Tarifa { public double aplicar(double p) { return p * 0.7; } }

double precio(Producto p, Tarifa t) { return t.aplicar(p.precio()); }
\`\`\`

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

<!--ej-->
\`\`\`java
interface Strategy { void algorithmInterface(); }

class ConcreteStrategyA implements Strategy { public void algorithmInterface() { /* algoritmo A */ } }
class ConcreteStrategyB implements Strategy { public void algorithmInterface() { /* algoritmo B */ } }

class Context {
    private Strategy strategy;
    public Context(Strategy s) { strategy = s; }
    public void setStrategy(Strategy s) { strategy = s; }
    public void contextInterface() { strategy.algorithmInterface(); }
}
\`\`\`

### Participantes

- **Strategy** (\`Compositor\`): declara una interfaz común a todos los algoritmos. El contexto la usa para llamar al algoritmo.
- **ConcreteStrategy** (\`SimpleCompositor\`, \`TeXCompositor\`, \`ArrayCompositor\`): implementa un algoritmo.
- **Context** (\`Composition\`): se configura con una estrategia concreta y mantiene una referencia a ella. Puede definir operaciones para que la estrategia acceda a sus datos.

<!--ej-->
\`\`\`java
interface Compositor { List<Linea> compose(List<Palabra> t, int ancho); }   // Strategy

class TeXCompositor implements Compositor {                                 // ConcreteStrategy
    public List<Linea> compose(List<Palabra> t, int ancho) { /* algoritmo de TeX */ }
}

class Composition {                                                          // Context
    private Compositor compositor;                                           // referencia a la estrategia
    public void setCompositor(Compositor c) { compositor = c; }
    public void repair() { compositor.compose(texto, ancho); }
}
\`\`\`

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

<!--ej-->
\`\`\`java
// 1. El cliente crea la estrategia concreta y se la pasa al contexto
Composition doc = new Composition(new TeXCompositor());

// 2. Después solo habla con el contexto
doc.repair();     // el contexto reenvía a compositor.compose(...)

// Las dos formas de pasar la información a la estrategia:
lineas = compositor.compose(texto, ancho);   // a) el contexto pasa los datos
lineas = compositor.compose(this);           // b) el contexto se pasa a sí mismo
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

<!--ej-->
**Ventajas clave en código:**

\`\`\`java
// Cambio dinámico, en ejecución
doc.setCompositor(new SimpleCompositor());

// OCP: una estrategia nueva no modifica Composition
class JustificadoCompositor implements Compositor { … }
doc.setCompositor(new JustificadoCompositor());
\`\`\`

**Inconveniente: el cliente tiene que conocer las estrategias para elegir una.**

\`\`\`java
Composition doc = new Composition(new TeXCompositor());   // el cliente sabe que existe TeXCompositor
\`\`\`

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

<!--ej-->
**El contexto se pasa a sí mismo** (la estrategia pide solo lo que necesita):

\`\`\`java
interface Compositor { List<Linea> compose(Composition c); }

class SimpleCompositor implements Compositor {
    public List<Linea> compose(Composition c) {
        int ancho = c.getAnchoLinea();          // la Composition tiene que ofrecer estos métodos
        List<Palabra> palabras = c.getPalabras();
        …
    }
}
\`\`\`

**Estrategias sin estado compartidas** (para no crear tantos objetos):

\`\`\`java
class Tarifas {
    static final Tarifa NORMAL = new TarifaNormal();   // una sola instancia para todos los contextos
    static final Tarifa SOCIO  = new TarifaSocio();
}
\`\`\`

### Usos conocidos

Optimizadores de código del sistema RTL, *allocators* de las colecciones de C++ (\`Collection<Item, PoolAllocator>\`), algoritmos de enrutado (\`ShortestPathRouter\`, \`CongestionAwareRouter\`), los comparadores de Java (\`Comparator\`), los \`LayoutManager\` de Swing.

<!--ej-->
**Un uso conocido en Java: \`Comparator\`.** \`Collections.sort\` es el contexto y el comparador es la estrategia.

\`\`\`java
List<Alumno> alumnos = …;
alumnos.sort(Comparator.comparing(Alumno::getNota));      // estrategia: por nota
alumnos.sort(Comparator.comparing(Alumno::getNombre));    // estrategia: por nombre
\`\`\`

En Swing, el \`LayoutManager\` de un panel también es una estrategia: \`panel.setLayout(new FlowLayout())\` o \`new BorderLayout()\`.

## Strategy frente a State (pregunta de examen)

Tienen **el mismo diagrama de clases**; se diferencian en todo lo demás:

| | Strategy | State |
|---|---|---|
| **Intención** | Distintas **formas de hacer lo mismo**. | Cada estado puede hacer **cosas muy distintas** ante la misma petición. |
| **Número de métodos** | Normalmente **uno** (o pocos y muy cohesivos). | **Varios**, sin relación entre sí más allá de depender del estado. |
| **Signatura** | Una operación de más bajo nivel que el contexto necesita. | Las **mismas operaciones públicas del contexto**, con la misma signatura (quizá recibiendo el contexto). |
| **Transiciones** | Las estrategias son **independientes** entre sí. | Hay **transiciones**: normalmente cada estado decide el siguiente. |
| **Visibilidad para el cliente** | **El cliente la elige y la configura** (y la cambia en ejecución). | **Transparente**: el cliente no sabe que hay estados. *Probablemente la diferencia más importante.* |

<!--ej-->
\`\`\`java
// STRATEGY: un método, el cliente elige, sin transiciones
interface Ordenacion { void ordenar(int[] v); }
lista.setOrdenacion(new QuickSort());             // el cliente decide

// STATE: varios métodos (los del contexto), transiciones internas, el cliente no lo ve
interface EstadoPuerta { void abrir(Puerta p); void cerrar(Puerta p); void bloquear(Puerta p); }
class Cerrada implements EstadoPuerta {
    public void abrir(Puerta p)    { p.setEstado(new Abierta()); }     // el estado elige el siguiente
    public void cerrar(Puerta p)   { /* ya está cerrada */ }
    public void bloquear(Puerta p) { p.setEstado(new Bloqueada()); }
}
puerta.abrir();                                   // el cliente no sabe que hay estados
\`\`\`

## Strategy frente a Decorator

- **Intención**: la estrategia **cambia** la funcionalidad existente (otra forma de hacer lo mismo); el decorador **añade** funcionalidad.
- **Estructura**: la estrategia cambia **«las tripas»** del objeto (el contexto conoce y llama a su estrategia); el decorador cambia **«la piel»** (envuelve al objeto desde fuera y este no sabe nada).
- En casos concretos pueden ser alternativas: una **lista de estrategias** recorrida por el contexto puede hacer lo mismo que una cadena de decoradores (lo verás en Decorator).

<!--ej-->
\`\`\`java
// STRATEGY: cambia «las tripas»; el contexto conoce y llama a su estrategia
class Texto {
    private Formateador formato;                  // otra forma de hacer lo mismo
    String mostrar() { return formato.formatear(contenido); }
}

// DECORATOR: cambia «la piel»; envuelve al objeto sin que este lo sepa
class TextoEnNegrita implements Mostrable {
    private Mostrable envuelto;
    public String mostrar() { return "<b>" + envuelto.mostrar() + "</b>"; }   // añade algo
}
\`\`\`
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

<!--ej-->
**La factoría de figuras en código** (un método por producto):

\`\`\`java
interface ShapeFactory {
    Shape makeCircle(Point centro, int radio);
    Shape makeSquare(Point esquina, int lado);
}
class ShapeFactoryImpl implements ShapeFactory {
    public Shape makeCircle(Point c, int r) { return new Circle(c, r); }
    public Shape makeSquare(Point e, int l) { return new Square(e, l); }
}

class SomeApp {
    private ShapeFactory factory;                // solo conoce Shape y la factoría
    SomeApp(ShapeFactory f) { factory = f; }
    void dibujar() {
        Shape s = factory.makeCircle(origen, 150);   // ningún new Circle aquí
        s.draw();
    }
}
\`\`\`

**Variante parametrizada** (un único método):

\`\`\`java
Shape make(String tipo) {
    switch (tipo) {
        case "circle": return new Circle();
        case "square": return new Square();
        default: throw new IllegalArgumentException(tipo);   // un error de tipo solo se ve en ejecución
    }
}
\`\`\`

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

<!--ej-->
**La intención en código:** una interfaz para crear (\`createPizza\`) y las subclases deciden qué clase instanciar.

\`\`\`java
abstract class PizzaStore {
    public Pizza orderPizza(String tipo) {
        Pizza p = createPizza(tipo);               // usa el factory method
        p.prepare(); p.bake(); p.cut(); p.box();
        return p;
    }
    protected abstract Pizza createPizza(String tipo);   // el factory method
}
\`\`\`

### Sin el patrón y con el patrón

**❌ Sin el patrón:** el algoritmo común (\`pedir\`) está atado a clases concretas con \`new\` y condicionales.

\`\`\`java
class Pizzeria {
    String ciudad;   // "NY" o "Chicago"
    Pizza pedir() {
        Pizza p;
        if (ciudad.equals("NY")) p = new PizzaNY();        // new concreto dentro del algoritmo
        else                     p = new PizzaChicago();
        p.hornear(); p.cortar(); p.empaquetar();
        return p;
    }
}
// Ciudad nueva → modificar pedir(), que es el código que NO debería cambiar.
\`\`\`

**✅ Con Factory Method:** el padre mantiene el algoritmo y deja la creación a las subclases.

\`\`\`java
abstract class Pizzeria {
    public Pizza pedir() {
        Pizza p = crearPizza();          // factory method
        p.hornear(); p.cortar(); p.empaquetar();
        return p;
    }
    protected abstract Pizza crearPizza();
}
class PizzeriaNY      extends Pizzeria { protected Pizza crearPizza() { return new PizzaNY(); } }
class PizzeriaChicago extends Pizzeria { protected Pizza crearPizza() { return new PizzaChicago(); } }
// Ciudad nueva → una subclase nueva; pedir() no se toca.
\`\`\`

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

<!--ej-->
\`\`\`java
abstract class Application {                         // Creator: sabe CUÁNDO crear
    private List<Document> docs = new ArrayList<>();
    public void newDocument() {
        Document doc = createDocument();             // pero no QUÉ crear
        docs.add(doc);
        doc.open();
    }
    protected abstract Document createDocument();    // factory method
}

class DrawingApplication extends Application {       // ConcreteCreator
    protected Document createDocument() { return new DrawingDocument(); }
}
class TextApplication extends Application {
    protected Document createDocument() { return new TextDocument(); }
}
\`\`\`

El framework (\`Application\`, \`Document\`) se escribe **antes** de que existan \`DrawingDocument\` o \`TextDocument\`.

### Aplicabilidad

- Una clase **no puede anticipar** la clase de objetos que debe crear.
- Una clase quiere que **sus subclases especifiquen** los objetos a crear.

<!--ej-->
**«Una clase no puede anticipar qué objetos crear»:** un framework de juegos crea enemigos sin conocer los del juego concreto.

\`\`\`java
abstract class Nivel {                                 // en el framework
    void generarOleada() {
        for (int i = 0; i < 10; i++) enemigos.add(crearEnemigo());
    }
    protected abstract Enemigo crearEnemigo();
}

class NivelBosque extends Nivel {                      // en el juego
    protected Enemigo crearEnemigo() { return new Lobo(); }
}
class NivelCastillo extends Nivel {
    protected Enemigo crearEnemigo() { return new Esqueleto(); }
}
\`\`\`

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

<!--ej-->
\`\`\`java
interface Product { void usar(); }                              // Product (Document)
class ConcreteProduct implements Product { public void usar() { … } }   // ConcreteProduct (MyDocument)

abstract class Creator {                                        // Creator (Application)
    public void anOperation() {
        Product p = factoryMethod();                            // lo llama para crear el producto
        p.usar();
    }
    protected abstract Product factoryMethod();
}

class ConcreteCreator extends Creator {                         // ConcreteCreator (MyApplication)
    protected Product factoryMethod() { return new ConcreteProduct(); }
}
\`\`\`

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

<!--ej-->
**Gancho (*hook*): implementación por defecto que las subclases pueden redefinir.**

\`\`\`java
class Document {
    protected FileDialog createFileDialog() { return new FileDialog(); }   // por defecto
}
class ImageDocument extends Document {
    protected FileDialog createFileDialog() { return new ImageFileDialog(); }  // con vista previa
}
\`\`\`

**Jerarquías paralelas:** cada figura sabe qué manipulador le corresponde.

\`\`\`java
interface Figure { Manipulator createManipulator(); }
class LineFigure implements Figure {
    public Manipulator createManipulator() { return new LineManipulator(this); }
}
class TextFigure implements Figure {
    public Manipulator createManipulator() { return new TextManipulator(this); }
}

Manipulator m = figuraSeleccionada.createManipulator();   // la herramienta no sabe de qué tipo es
\`\`\`

### Implementación

- **Dos variantes**: (1) \`Creator\` abstracto sin implementación del método; (2) \`Creator\` concreto con una implementación por defecto.
- **Métodos de fabricación parametrizados**: un parámetro indica qué producto crear.
- **Aprovechar el lenguaje**: en Smalltalk un método puede devolver la *clase* a instanciar (\`self documentClass new\`); en Java, con reflexión, si todos los productos tienen el mismo constructor.
- **Convenios de nombrado**: \`DoMakeClass()\` en MacApp; en Java, \`createX\`, \`newX\`, \`valueOf\`, \`getInstance\`, \`newInstance\`, \`EnumSet.of(…)\`.

<!--ej-->
**Variante con implementación por defecto** (el creador no es abstracto):

\`\`\`java
class Application {
    protected Document createDocument() { return new TextDocument(); }   // por defecto
}
\`\`\`

**Factory method parametrizado:**

\`\`\`java
class Creator {
    protected Product create(String id) {
        if (id.equals("MINE"))  return new MyProduct();
        if (id.equals("YOURS")) return new YourProduct();
        return null;
    }
}
class MyCreator extends Creator {
    protected Product create(String id) {
        if (id.equals("YOURS")) return new MyProduct();   // cambia un producto…
        if (id.equals("THEIRS")) return new TheirProduct(); // …y añade otro
        return super.create(id);                          // el resto, como el padre
    }
}
\`\`\`

**Con reflexión en Java** (si todos los productos tienen constructor sin parámetros):

\`\`\`java
class Application {
    private Class<? extends Document> documentClass;
    Document createDocument() throws ReflectiveOperationException {
        return documentClass.getDeclaredConstructor().newInstance();
    }
}
\`\`\`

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

<!--ej-->
**La intención en código:** una interfaz para crear una familia entera sin nombrar ninguna clase concreta.

\`\`\`java
interface WidgetFactory {
    Window    createWindow();
    ScrollBar createScrollBar();
    Button    createButton();
}
\`\`\`

### Sin el patrón y con el patrón

**❌ Sin el patrón:** cada \`new\` decide la familia por su cuenta; nada impide mezclar.

\`\`\`java
class Formulario {
    String so;   // "windows" o "mac"
    void construir() {
        Boton b    = so.equals("mac") ? new BotonMac()    : new BotonWindows();
        Ventana v  = so.equals("mac") ? new VentanaMac()  : new VentanaWindows();
        Casilla c  = new CasillaWindows();   // ¡error! se ha colado una de Windows en Mac
    }
}
// El mismo if repetido por cada producto; nadie garantiza que sean de la misma familia.
\`\`\`

**✅ Con Abstract Factory:** se elige la fábrica una vez y todo sale de la misma familia.

\`\`\`java
interface FabricaGUI { Boton crearBoton(); Ventana crearVentana(); Casilla crearCasilla(); }
class FabricaMac     implements FabricaGUI { public Boton crearBoton() { return new BotonMac(); } … }
class FabricaWindows implements FabricaGUI { public Boton crearBoton() { return new BotonWindows(); } … }

class Formulario {
    private final FabricaGUI fabrica;
    Formulario(FabricaGUI f) { fabrica = f; }
    void construir() {
        Boton b = fabrica.crearBoton();
        Ventana v = fabrica.crearVentana();
        Casilla c = fabrica.crearCasilla();   // imposible mezclar familias
    }
}
new Formulario(new FabricaMac()).construir();
\`\`\`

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

<!--ej-->
\`\`\`java
class MotifWidgetFactory implements WidgetFactory {
    public Window    createWindow()    { return new MotifWindow(); }
    public ScrollBar createScrollBar() { return new MotifScrollBar(); }
    public Button    createButton()    { return new MotifButton(); }
}
class PMWidgetFactory implements WidgetFactory {
    public Window    createWindow()    { return new PMWindow(); }
    public ScrollBar createScrollBar() { return new PMScrollBar(); }
    public Button    createButton()    { return new PMButton(); }
}

class Editor {                                   // cliente: solo conoce interfaces
    Editor(WidgetFactory f) {
        Window w = f.createWindow();
        w.add(f.createScrollBar());              // seguro que es de la misma familia que la ventana
        w.add(f.createButton());
    }
}

new Editor(new MotifWidgetFactory());            // todo Motif
new Editor(new PMWidgetFactory());               // todo Presentation Manager
\`\`\`

### Aplicabilidad

- Un sistema debe ser **independiente de cómo se crean, componen y representan sus productos**.
- Un sistema debe **configurarse con una de varias familias** de productos.
- Una familia de productos está pensada para **usarse junta** y hay que imponer esa restricción.
- Se quiere ofrecer una biblioteca de productos **revelando solo sus interfaces**.

<!--ej-->
**«Configurar el sistema con una de varias familias»:** la familia se elige una sola vez, al arrancar.

\`\`\`java
WidgetFactory fabrica = System.getProperty("os.name").startsWith("Windows")
        ? new WindowsWidgetFactory()
        : new LinuxWidgetFactory();
Aplicacion app = new Aplicacion(fabrica);     // el resto del programa no vuelve a preguntar
\`\`\`

### Participantes

- **AbstractFactory** (\`WidgetFactory\`): interfaz con una operación de creación por producto abstracto.
- **ConcreteFactory** (\`MotifWidgetFactory\`, \`PMWidgetFactory\`): crea los productos concretos de su familia.
- **AbstractProduct** (\`Window\`, \`ScrollBar\`): interfaz de cada tipo de producto.
- **ConcreteProduct** (\`MotifWindow\`, \`MotifScrollBar\`): el producto creado por su fábrica.
- **Client**: usa solo las interfaces \`AbstractFactory\` y \`AbstractProduct\`.

**Colaboraciones**: normalmente hay **una única fábrica concreta** en ejecución; para otra familia, otra fábrica. La fábrica abstracta delega la creación en sus subclases.

<!--ej-->
\`\`\`java
interface WidgetFactory { Window createWindow(); ScrollBar createScrollBar(); }   // AbstractFactory
class MotifWidgetFactory implements WidgetFactory { … }                           // ConcreteFactory

interface Window { void dibujar(); }                                              // AbstractProduct
class MotifWindow implements Window { public void dibujar() { … } }               // ConcreteProduct

class Client {                                                                    // Client
    Client(WidgetFactory f) { Window w = f.createWindow(); w.dibujar(); }
}
\`\`\`

### Consecuencias

| Ventajas | Inconvenientes |
|---|---|
| **Aísla las clases concretas**: sus nombres solo aparecen dentro de las fábricas. | **Difícil añadir nuevos tipos de producto**: hay que cambiar la interfaz \`AbstractFactory\` y todas sus implementaciones. |
| **Cambiar de familia es fácil**: la fábrica concreta aparece una sola vez, al crearla. | |
| **Consistencia entre productos**: no se pueden mezclar familias. | |

<!--ej-->
**El inconveniente en código:** añadir un tipo de producto nuevo (por ejemplo, un menú) obliga a cambiar la interfaz y **todas** las fábricas.

\`\`\`java
interface WidgetFactory {
    Window createWindow();
    ScrollBar createScrollBar();
    Menu createMenu();                 // ← nuevo
}
class MotifWidgetFactory implements WidgetFactory { … public Menu createMenu() { return new MotifMenu(); } }
class PMWidgetFactory    implements WidgetFactory { … public Menu createMenu() { return new PMMenu(); } }
// …y así con cada familia que exista
\`\`\`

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

<!--ej-->
**Fábrica extensible con una sola operación** (más flexible, menos segura):

\`\`\`java
interface WidgetFactory { Widget make(String tipo); }

Widget w = fabrica.make("scrollbar");
ScrollBar sb = (ScrollBar) w;           // hay que hacer un cast: el compilador ya no lo comprueba
\`\`\`

## Comparativa (Kerievsky)

| | Qué es | Quién decide la clase concreta |
|---|---|---|
| **Factoría simple** | Una clase con métodos de creación. No es un patrón GoF. | La propia factoría (a menudo con un parámetro). |
| **Factory Method** | Un método (normalmente protegido) en una clase que también hace otras cosas. | Las **subclases** del creador (herencia). |
| **Abstract Factory** | Un objeto cuya única responsabilidad es crear **una familia** de productos. | La **fábrica concreta** con la que se configura el cliente (composición). |

<!--ej-->
**Las tres, una al lado de otra:**

\`\`\`java
// FACTORÍA SIMPLE: decide la propia factoría
Pizza p = new SimplePizzaFactory().createPizza("cheese");

// FACTORY METHOD: decide la subclase del creador (herencia)
PizzaStore tienda = new NYPizzaStore();
Pizza p = tienda.orderPizza("cheese");        // dentro llama a createPizza()

// ABSTRACT FACTORY: decide la fábrica con la que se configura el cliente (composición)
PizzaIngredientFactory ing = new NYPizzaIngredientFactory();
Pizza p = new CheesePizza(ing);               // la pizza pide masa, salsa y queso a la fábrica
\`\`\`

## Refactorizaciones de *Refactoring to Patterns*

- **Encapsulate Classes with Factory**: los clientes instancian directamente clases de un paquete que implementan una interfaz común → constructores no públicos y métodos de creación (\`AttributeDescriptor.forBoolean(…)\`). Ejemplo en la API: **\`EnumSet\`** solo tiene métodos estáticos y devuelve \`RegularEnumSet\` (≤ 64 elementos, un \`long\`) o \`JumboEnumSet\` (un array), invisibles para el cliente.
- **Replace Constructors with Creation Methods**: muchos constructores y no se sabe cuál usar → métodos de creación con nombres que revelan la intención (\`Loan.createTermLoan\`, \`createRevolver\`, \`createRCTL\`). Ejemplo en Java: \`BigInteger.probablePrime(int, Random)\` frente al constructor \`BigInteger(int, int, Random)\`.
- **Move Creation Knowledge to Factory**: la lógica de creación está repartida → llevarla a una clase factoría (\`LoanCreator\`).

<!--ej-->
**Replace Constructors with Creation Methods:**

\`\`\`java
// Antes: ¿qué constructor crea cada tipo de préstamo?
new Loan(compromiso, riesgo, vencimiento);
new Loan(compromiso, riesgo, vencimiento, expiracion);

// Después: el nombre dice lo que se crea
Loan.createTermLoan(compromiso, riesgo, vencimiento);
Loan.createRevolver(compromiso, riesgo, expiracion);
\`\`\`

**Encapsulate Classes with Factory** (como hace \`EnumSet\`):

\`\`\`java
public abstract class EnumSet<E> {
    public static <E extends Enum<E>> EnumSet<E> noneOf(Class<E> tipo) {
        return tamaño(tipo) <= 64 ? new RegularEnumSet<>(tipo) : new JumboEnumSet<>(tipo);
    }
}
EnumSet<Dia> dias = EnumSet.noneOf(Dia.class);   // el cliente nunca ve RegularEnumSet ni JumboEnumSet
\`\`\`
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

<!--ej-->
**En código, la idea en tres líneas:** hoja y grupo implementan la misma interfaz, y el grupo reenvía la operación a sus hijos.

\`\`\`java
interface Graphic { void draw(); }                       // Component
class Line implements Graphic { public void draw() { /* dibuja la línea */ } }   // Leaf
class Picture implements Graphic {                        // Composite
    private List<Graphic> graphics = new ArrayList<>();
    public void add(Graphic g) { graphics.add(g); }
    public void draw() { for (Graphic g : graphics) g.draw(); }
}
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** el cliente distingue entre archivo y carpeta y hace la recursión él mismo.

\`\`\`java
class Archivo { long bytes; }
class Carpeta {
    List<Archivo> archivos = new ArrayList<>();
    List<Carpeta> subcarpetas = new ArrayList<>();   // dos listas: hojas y compuestos por separado
}

// Código del cliente
long tamaño(Carpeta c) {
    long total = 0;
    for (Archivo a : c.archivos)    total += a.bytes;
    for (Carpeta s : c.subcarpetas) total += tamaño(s);   // el cliente conoce la estructura
    return total;
}
// Nuevo tipo de elemento (acceso directo, enlace…) → tocar Carpeta y todo el código cliente.
\`\`\`

**✅ Con Composite:** una interfaz común; la carpeta se trata igual que un archivo.

\`\`\`java
interface Elemento { long tamaño(); }
class Archivo implements Elemento { private long bytes; public long tamaño() { return bytes; } }
class Carpeta implements Elemento {
    private List<Elemento> hijos = new ArrayList<>();       // una sola lista
    public void add(Elemento e) { hijos.add(e); }
    public long tamaño() {
        long t = 0;
        for (Elemento e : hijos) t += e.tamaño();           // la recursión va dentro
        return t;
    }
}

// Cliente: no sabe si es hoja o compuesto
Elemento e = …;
e.tamaño();
\`\`\`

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

<!--ej-->
**Sin el patrón**, el cliente tiene que distinguir cada caso y recorrer él mismo los grupos:

\`\`\`java
void dibujarTodo(List<Object> elementos) {
    for (Object o : elementos) {
        if (o instanceof Line)           ((Line) o).draw();
        else if (o instanceof Rectangle) ((Rectangle) o).draw();
        else if (o instanceof Picture)   dibujarTodo(((Picture) o).getElementos()); // recursión a mano
    }
}
\`\`\`

Cada nuevo tipo de elemento obliga a añadir otro \`if\` aquí y en cualquier otro sitio que recorra el dibujo.

## Aplicabilidad

- Queremos representar **jerarquías de parte-todo**.
- Queremos que los clientes **traten igual** a los objetos individuales y a los compuestos.

<!--ej-->
Ejemplo típico de jerarquía parte-todo: **carpetas y archivos**. El tamaño de una carpeta es la suma del de sus hijos, y el cliente pide el tamaño igual a un archivo que a una carpeta.

\`\`\`java
interface Elemento { long tamaño(); }

class Archivo implements Elemento {
    private long bytes;
    Archivo(long bytes) { this.bytes = bytes; }
    public long tamaño() { return bytes; }
}

class Carpeta implements Elemento {
    private List<Elemento> hijos = new ArrayList<>();
    public void add(Elemento e) { hijos.add(e); }
    public long tamaño() {
        long total = 0;
        for (Elemento e : hijos) total += e.tamaño();   // hoja o carpeta, da igual
        return total;
    }
}
\`\`\`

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

<!--ej-->
La estructura traducida a Java (versión del profesor, con \`add\`/\`remove\` solo en el compuesto):

\`\`\`java
interface Component {
    void operation();
}

class Leaf implements Component {
    public void operation() { /* trabajo de la hoja */ }
}

class Composite implements Component {
    private List<Component> children = new ArrayList<>();

    public void add(Component c)       { children.add(c); }
    public void remove(Component c)    { children.remove(c); }
    public Component getChild(int i)   { return children.get(i); }

    public void operation() {
        for (Component c : children) c.operation();
    }
}
\`\`\`

## Participantes

- **Component** (\`Graphic\`): interfaz común de todos los objetos de la estructura. Según el libro también declara las operaciones para acceder a los hijos (y opcionalmente al padre).
- **Leaf** (\`Line\`, \`Rectangle\`, \`Text\`): objetos hoja; no tienen hijos. Definen el comportamiento de los elementos primitivos.
- **Composite** (\`Picture\`): comportamiento de los componentes con hijos; guarda sus hijos e implementa las operaciones relacionadas con ellos.
- **Client**: manipula los objetos a través de la interfaz \`Component\`.

<!--ej-->
\`\`\`java
interface Graphic { void draw(); }                 // Component

class Line implements Graphic {                    // Leaf
    public void draw() { System.out.println("línea"); }
}
class Text implements Graphic {                    // Leaf
    private String texto;
    Text(String t) { texto = t; }
    public void draw() { System.out.println("texto: " + texto); }
}

class Picture implements Graphic {                 // Composite
    private List<Graphic> graphics = new ArrayList<>();
    public void add(Graphic g)    { graphics.add(g); }
    public void remove(Graphic g) { graphics.remove(g); }
    public void draw() { for (Graphic g : graphics) g.draw(); }
}

class Editor {                                     // Client: solo conoce Graphic
    void imprimir(Graphic g) { g.draw(); }
}
\`\`\`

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

<!--ej-->
El código que produce el diagrama de secuencia anterior:

\`\`\`java
Picture otra = new Picture();
otra.add(new Rectangle());

Picture dibujo = new Picture();
dibujo.add(new Line());
dibujo.add(otra);              // un compuesto dentro de otro

dibujo.draw();
// dibujo.draw() → line.draw()
//               → otra.draw() → rectangle.draw()
\`\`\`

Un compuesto también puede **hacer algo antes o después** de reenviar:

\`\`\`java
public void draw() {
    System.out.println("<grupo>");
    for (Graphic g : graphics) g.draw();
    System.out.println("</grupo>");
}
\`\`\`

## Consecuencias

- **Define jerarquías** de objetos primitivos y compuestos, recursivamente. Donde el cliente espera un primitivo puede recibir un compuesto sin darse cuenta.
- **Simplifica al cliente**: trata igual estructuras y objetos individuales; no sabe (ni le importa) si es hoja o compuesto. Sin \`if (x instanceof Picture)\`.
- **Facilita añadir nuevos tipos de componentes**: funcionan solos con las estructuras y clientes existentes (OCP).
- **Posible desventaja (según el libro)**: el diseño puede quedar **demasiado general**. Es difícil restringir qué componentes admite un compuesto y habría que comprobarlo en ejecución.
  > ¿Seguro? Para el profesor, eso solo pasa si los componentes se añaden dinámicamente. Si se sabe a priori o se puede cambiar el diseño, suele bastar con introducir nuevos tipos.

<!--ej-->
**Añadir un tipo nuevo no toca nada de lo que ya existe (OCP):**

\`\`\`java
class Circle implements Graphic {
    public void draw() { System.out.println("círculo"); }
}

dibujo.add(new Circle());   // Picture, Editor y el resto del código siguen igual
\`\`\`

**La desventaja (restringir hijos) solo se puede comprobar en ejecución:**

\`\`\`java
class Menu implements ElementoMenu {
    public void add(ElementoMenu e) {
        if (e instanceof Menu && profundidad() > 2)       // regla que el tipo no expresa
            throw new IllegalArgumentException("Demasiados niveles");
        hijos.add(e);
    }
}
\`\`\`

## Implementación

- **Referencias explícitas al padre**: facilitan recorrer la estructura hacia arriba.
- **Maximizar la interfaz de \`Component\`**: dar implementaciones por defecto que hojas y compuestos redefinan. Problema: hay operaciones que no tienen sentido en las hojas (las de gestión de hijos).

### Seguridad frente a transparencia: ¿dónde se declaran \`add\`/\`remove\`?

| Declararlas en **Component** | Declararlas solo en **Composite** |
|---|---|
| **Transparencia**: todos los componentes se tratan igual. | **Seguridad**: añadir hijos a una hoja da **error de compilación**. |
| Pierde seguridad: un cliente puede intentar añadir hijos a una hoja (habrá que lanzar una excepción o no hacer nada). | Pierde transparencia: hojas y compuestos tienen interfaces distintas. |
| Es lo que **prioriza el GoF**. | Es lo que **prefiere el profesor** normalmente. |

<!--ej-->
**Referencia al padre:**

\`\`\`java
abstract class Graphic {
    private Picture parent;
    Picture getParent()        { return parent; }
    void setParent(Picture p)  { parent = p; }
    abstract void draw();
}
// en Picture.add(g): graphics.add(g); g.setParent(this);
\`\`\`

**Opción transparencia (GoF): \`add\` en \`Component\`.** El cliente trata todo igual, pero se puede llamar a \`add\` sobre una hoja:

\`\`\`java
abstract class Graphic {
    public abstract void draw();
    public void add(Graphic g) { throw new UnsupportedOperationException(); }
}
class Line extends Graphic { public void draw() { … } }   // hereda el add que falla

Graphic g = new Line();
g.add(new Text("hola"));   // compila, pero falla en ejecución
\`\`\`

**Opción seguridad (profesor): \`add\` solo en \`Composite\`.**

\`\`\`java
interface Graphic { void draw(); }
class Picture implements Graphic { public void add(Graphic g) { … } … }

Graphic g = new Line();
g.add(new Text("hola"));   // ERROR DE COMPILACIÓN: Graphic no tiene add
Picture p = new Picture();
p.add(new Text("hola"));   // correcto: para añadir hay que saber que es un Picture
\`\`\`

## Patrones relacionados

- **Decorator**: estructura parecida, propósito distinto. El decorador **añade responsabilidades a un objeto**; el compuesto **ensambla objetos** para representar jerarquías y aplica la misma operación a cada uno. Un decorador sería como un compuesto «degenerado» de un solo hijo, pero no está pensado para componer.
- **Iterator** y **Visitor**: para recorrer la estructura o aplicarle operaciones.

<!--ej-->
**Composite frente a Decorator en código:** misma forma (implementan la interfaz y contienen objetos de ella), distinto propósito.

\`\`\`java
// Composite: MUCHOS hijos, aplica la operación a todos
class Picture implements Graphic {
    private List<Graphic> graphics;
    public void draw() { for (Graphic g : graphics) g.draw(); }
}

// Decorator: UN solo componente, le AÑADE algo
class ConBorde implements Graphic {
    private Graphic componente;
    ConBorde(Graphic c) { componente = c; }
    public void draw() { componente.draw(); dibujarBorde(); }
}
\`\`\`

**Con Visitor**, para añadir operaciones sobre el árbol sin tocar sus clases:

\`\`\`java
interface Graphic { void draw(); void accept(GraphicVisitor v); }
class Picture implements Graphic {
    public void accept(GraphicVisitor v) {
        v.visitPicture(this);
        for (Graphic g : graphics) g.accept(v);
    }
}
\`\`\`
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

<!--ej-->
**«Como si el objeto cambiara de clase»:**

\`\`\`java
TCPConnection c = new TCPConnection();   // estado inicial: cerrada
c.open();       // se comporta como una conexión cerrada que se abre
c.open();       // ahora responde como una conexión ya establecida (otro comportamiento)
// c sigue siendo el mismo objeto de la misma clase; lo que ha cambiado es su objeto estado
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** un \`switch\` sobre el estado repetido en cada operación.

\`\`\`java
class Conexion {
    enum Estado { CERRADA, ABIERTA, ESCUCHANDO }
    private Estado estado = Estado.CERRADA;

    void abrir() {
        switch (estado) {
            case CERRADA:    /* abrir */ estado = Estado.ABIERTA; break;
            case ABIERTA:    System.out.println("Ya abierta"); break;
            case ESCUCHANDO: /* … */ break;
        }
    }
    void cerrar() {
        switch (estado) { case CERRADA: … case ABIERTA: … case ESCUCHANDO: … }
    }
    void enviar(String d) {
        switch (estado) { case CERRADA: … case ABIERTA: … case ESCUCHANDO: … }
    }
}
// Estado nuevo → añadir un case en TODOS los métodos. Lo de un estado está repartido por toda la clase.
\`\`\`

**✅ Con State:** cada \`case\` pasa a ser una clase; el contexto delega en el estado actual.

\`\`\`java
interface EstadoConexion {
    void abrir(Conexion c); void cerrar(Conexion c); void enviar(Conexion c, String d);
}

class Conexion {
    private EstadoConexion estado = new Cerrada();
    void setEstado(EstadoConexion e) { estado = e; }
    void abrir()          { estado.abrir(this); }
    void cerrar()         { estado.cerrar(this); }
    void enviar(String d) { estado.enviar(this, d); }
}

class Cerrada implements EstadoConexion {
    public void abrir(Conexion c)            { /* abrir */ c.setEstado(new Abierta()); }   // transición
    public void cerrar(Conexion c)           { }
    public void enviar(Conexion c, String d) { System.out.println("Error: cerrada"); }
}
class Abierta implements EstadoConexion { … }
class Escuchando implements EstadoConexion { … }
// Estado nuevo → una clase nueva. Todo lo de un estado, junto.
\`\`\`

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

<!--ej-->
**Sin el patrón:** cada operación repite el mismo \`switch\` sobre el estado.

\`\`\`java
class TCPConnection {
    private static final int CLOSED = 0, LISTEN = 1, ESTABLISHED = 2;
    private int estado = CLOSED;

    void open() {
        switch (estado) {
            case CLOSED:      enviarSYN(); estado = ESTABLISHED; break;
            case LISTEN:      /* error */ break;
            case ESTABLISHED: /* ya abierta */ break;
        }
    }
    void close() {
        switch (estado) {                       // el mismo switch, otra vez
            case CLOSED:      break;
            case LISTEN:      estado = CLOSED; break;
            case ESTABLISHED: enviarFIN(); estado = CLOSED; break;
        }
    }
    void acknowledge() { switch (estado) { … } } // y otra
}
\`\`\`

## Aplicabilidad

- El comportamiento de un objeto **depende de su estado**, y este **cambia en ejecución**.
- Las operaciones tienen **grandes sentencias condicionales** sobre el estado (normalmente constantes), a menudo **repetidas en varias operaciones**. El patrón mueve cada rama a su propia clase y convierte el estado en un objeto de pleno derecho.

<!--ej-->
**Señal típica:** constantes de estado y el mismo \`if\`/\`switch\` en varios métodos.

\`\`\`java
class Reproductor {
    private String estado = "PARADO";
    void play()  { if (estado.equals("PARADO")) … else if (estado.equals("PAUSA")) … }
    void pause() { if (estado.equals("PARADO")) … else if (estado.equals("REPRODUCIENDO")) … }
    void stop()  { if (estado.equals("PAUSA")) … else if (estado.equals("REPRODUCIENDO")) … }
}
// → candidato claro a State: Parado, Reproduciendo y EnPausa como clases
\`\`\`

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

<!--ej-->
**La versión del profesor en Java** (varias operaciones, misma signatura que el contexto, recibiendo el contexto):

\`\`\`java
interface State {
    void open(Context c);
    void close(Context c);
    void acknowledge(Context c);
}

class Context {
    private State state = new ConcreteStateA();
    void setState(State s) { state = s; }

    public void open()        { state.open(this); }        // delega
    public void close()       { state.close(this); }
    public void acknowledge() { state.acknowledge(this); }
}

class ConcreteStateA implements State {
    public void open(Context c)        { …; c.setState(new ConcreteStateB()); }
    public void close(Context c)       { … }
    public void acknowledge(Context c) { … }
}
\`\`\`

## Participantes

- **Context** (\`TCPConnection\`): la interfaz que interesa a los clientes. Mantiene una referencia al estado concreto actual.
- **State** (\`TCPState\`): interfaz que encapsula el comportamiento asociado a un estado del contexto.
- **ConcreteState** (\`TCPEstablished\`, \`TCPListen\`, \`TCPClosed\`): implementa ese comportamiento para su estado.

<!--ej-->
\`\`\`java
interface TCPState {                                  // State
    void open(TCPConnection c);
    void close(TCPConnection c);
    void acknowledge(TCPConnection c);
}

class TCPClosed implements TCPState {                 // ConcreteState
    public void open(TCPConnection c)  { c.enviarSYN(); c.setState(new TCPEstablished()); }
    public void close(TCPConnection c) { /* ya está cerrada */ }
    public void acknowledge(TCPConnection c) { /* error */ }
}
class TCPEstablished implements TCPState {            // ConcreteState
    public void open(TCPConnection c)  { /* ya está abierta */ }
    public void close(TCPConnection c) { c.enviarFIN(); c.setState(new TCPClosed()); }
    public void acknowledge(TCPConnection c) { c.enviarACK(); }
}

class TCPConnection {                                 // Context
    private TCPState state = new TCPClosed();
    void setState(TCPState s) { state = s; }
    public void open()        { state.open(this); }
    public void close()       { state.close(this); }
    public void acknowledge() { state.acknowledge(this); }
    void enviarSYN() { … } void enviarFIN() { … } void enviarACK() { … }
}
\`\`\`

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

<!--ej-->
\`\`\`java
TCPConnection conexion = new TCPConnection();   // el cliente solo conoce el contexto
conexion.open();          // TCPClosed.open(conexion)       → pasa a TCPEstablished
conexion.acknowledge();   // TCPEstablished.acknowledge(...)
conexion.close();         // TCPEstablished.close(conexion) → pasa a TCPClosed
// El cliente nunca ha visto TCPClosed ni TCPEstablished: el patrón es transparente.
\`\`\`

## Consecuencias

- **Localiza el comportamiento específico de cada estado y lo aísla en un objeto**. Añadir estados y transiciones es fácil (definiendo subclases), en vez de tener condicionales dispersos por varias operaciones. (*No siempre es tan fácil*: ver implementación.)
- **Inconveniente**: reparte el comportamiento en varias clases; hay **más clases** y es menos compacto. Compensa si hay muchos estados (o pueden aparecer nuevos).
- **Hace explícitas las transiciones**: cada estado es un objeto, lo que da estructura al código y deja clara su intención.
- Los estados **pueden compartirse** (si no tienen estado propio, como *singletons*).

<!--ej-->
**Añadir un estado = añadir una clase** (y las transiciones que lleguen a él):

\`\`\`java
class TCPListen implements TCPState {
    public void open(TCPConnection c)  { /* error: ya escucha */ }
    public void close(TCPConnection c) { c.setState(new TCPClosed()); }
    public void acknowledge(TCPConnection c) { c.enviarSYNACK(); c.setState(new TCPEstablished()); }
}
\`\`\`

**Estados compartidos** (no guardan datos propios, así que basta una instancia):

\`\`\`java
class TCPClosed implements TCPState {
    static final TCPClosed INSTANCIA = new TCPClosed();
    private TCPClosed() { }
    …
}
c.setState(TCPClosed.INSTANCIA);
\`\`\`

## Implementación

### ¿Quién define las transiciones?

El patrón no lo dice.

- Si el criterio es fijo, **el propio contexto**.
- Normalmente es más flexible que **cada estado decida su sucesor** y cuándo. Hace falta una operación en el contexto para cambiar el estado (\`setState\`). **Pega**: cada estado concreto conoce al menos a otro, lo que crea dependencias de implementación entre ellos.

<!--ej-->
\`\`\`java
// a) Las define el CONTEXTO (criterio fijo)
class Semaforo {
    private EstadoSemaforo estado = Rojo.I;
    void avanzar() {
        if (estado == Rojo.I)          estado = Verde.I;
        else if (estado == Verde.I)    estado = Ambar.I;
        else                           estado = Rojo.I;
    }
}

// b) Las define CADA ESTADO (más flexible; los estados se conocen entre sí)
interface EstadoSemaforo { void avanzar(Semaforo s); }

class Semaforo {
    private EstadoSemaforo estado = Rojo.I;          // el «estado» es el OBJETO al que apunta
    void setEstado(EstadoSemaforo e) { estado = e; }
    void avanzar() { estado.avanzar(this); }          // sin if: enlace dinámico
}

// I = la única instancia de cada estado (Singleton: no tienen atributos, sobra con una)
class Rojo implements EstadoSemaforo {
    static final Rojo I = new Rojo();
    public void avanzar(Semaforo s) { s.setEstado(Verde.I); }   // Rojo solo sabe que le sigue Verde
}
class Verde implements EstadoSemaforo {
    static final Verde I = new Verde();
    public void avanzar(Semaforo s) { s.setEstado(Ambar.I); }
}
class Ambar implements EstadoSemaforo {
    static final Ambar I = new Ambar();
    public void avanzar(Semaforo s) { s.setEstado(Rojo.I); }
}

// Traza
Semaforo s = new Semaforo();  // estado → Rojo.I
s.avanzar();                  // ejecuta Rojo.avanzar  → estado → Verde.I
s.avanzar();                  // ejecuta Verde.avanzar → estado → Ambar.I
s.avanzar();                  // ejecuta Ambar.avanzar → estado → Rojo.I
\`\`\`

### Alternativa con tablas

Una tabla que asigna a cada (estado, entrada) un estado siguiente. Las transiciones se cambian con **datos**, no con código, pero si hay que ejecutar acciones en cada transición la tabla crece. *State modela el comportamiento de cada estado; las tablas se centran en las transiciones.*

<!--ej-->
\`\`\`java
enum Estado  { CERRADA, ESCUCHANDO, ESTABLECIDA }
enum Entrada { OPEN, CLOSE, ACK }

Map<Estado, Map<Entrada, Estado>> tabla = Map.of(
    Estado.CERRADA,     Map.of(Entrada.OPEN, Estado.ESTABLECIDA),
    Estado.ESCUCHANDO,  Map.of(Entrada.ACK, Estado.ESTABLECIDA, Entrada.CLOSE, Estado.CERRADA),
    Estado.ESTABLECIDA, Map.of(Entrada.CLOSE, Estado.CERRADA)
);

void recibir(Entrada e) {
    Estado siguiente = tabla.get(estado).get(e);
    if (siguiente != null) estado = siguiente;   // cambiar transiciones = cambiar datos
}
// Problema: ¿dónde va el código que hay que ejecutar en cada transición (enviar SYN, FIN…)?
\`\`\`

### Herencia dinámica

Los pocos lenguajes que permiten cambiar la clase de un objeto en ejecución lo harían de forma nativa.

<!--ej-->
Java no permite cambiar la clase de un objeto, por eso se **simula** con un atributo que apunta al objeto estado:

\`\`\`java
// Imposible en Java:   conexion.setClass(TCPEstablished.class);
// Lo que hace State:   conexion.setState(new TCPEstablished());   // cambia el objeto al que delega
\`\`\`

### Acciones de entrada y salida (no está en el libro)

Como en los diagramas de estados de UML: añadir \`enter()\` y \`exit()\` a \`State\`. Al cambiar de estado el contexto llama a \`exit()\` en el actual y a \`enter()\` en el nuevo (inicializar al entrar; limpiar o registrar al salir).

<!--ej-->
\`\`\`java
interface State {
    default void enter(Context c) { }     // al entrar
    default void exit(Context c)  { }     // al salir
    void buttonPressed(Context c);
}

class Context {
    private State state;
    void setState(State nuevo) {
        if (state != null) state.exit(this);
        state = nuevo;
        state.enter(this);                // así ningún estado olvida inicializarse
    }
}
\`\`\`

### Ejemplo: el frontal (*Headlamp*)

Un frontal con botón: apagado → luz constante nivel 1 (\`entry/ brillo 120\`) → nivel 2 (\`entry/ brillo 530\`) → apagado; con pulsación larga, modo reactivo. \`ButtonController\` recibe \`buttonPressed()\`/\`buttonLongPressed()\` y delega en el estado actual, que configura la \`Lamp\` en su acción de entrada y decide el siguiente estado.

<!--ej-->
\`\`\`java
interface LampState {
    default void enter(Headlamp h) { }
    void buttonPressed(Headlamp h);
    default void longPress(Headlamp h) { h.setState(new Reactive()); }
}

class Off implements LampState {
    public void enter(Headlamp h)         { h.setBrightness(0); }
    public void buttonPressed(Headlamp h) { h.setState(new Level1()); }
}
class Level1 implements LampState {
    public void enter(Headlamp h)         { h.setBrightness(120); }   // entry/ brillo 120
    public void buttonPressed(Headlamp h) { h.setState(new Level2()); }
}
class Level2 implements LampState {
    public void enter(Headlamp h)         { h.setBrightness(530); }   // entry/ brillo 530
    public void buttonPressed(Headlamp h) { h.setState(new Off()); }
}

class Headlamp {
    private LampState state;
    Headlamp() { setState(new Off()); }
    void setState(LampState s) { state = s; state.enter(this); }
    void buttonPressed() { state.buttonPressed(this); }
    void longPress()     { state.longPress(this); }
    void setBrightness(int lumens) { … }
}
\`\`\`

### Usos conocidos

Las **herramientas** de los editores gráficos (HotDraw, Unidraw): el \`DrawingController\` delega los eventos del ratón en su \`currentTool\` (\`CreationTool\`, \`SelectionTool\`, \`TextTool\`), y el comportamiento cambia según la herramienta activa.

<!--ej-->
\`\`\`java
class DrawingController {
    private Tool currentTool = new SelectionTool();   // el estado actual
    void setTool(Tool t) { currentTool = t; }

    void mousePressed(Point p)  { currentTool.mousePressed(this, p); }
    void mouseDragged(Point p)  { currentTool.mouseDragged(this, p); }
    void mouseReleased(Point p) { currentTool.mouseReleased(this, p); }
}
// Con SelectionTool, arrastrar mueve figuras; con CreationTool, arrastrar dibuja una nueva.
\`\`\`

## State frente a Strategy (pregunta recurrente)

Mismo diagrama de clases, distinto patrón. Ralph Johnson: *una estrategia es un algoritmo, la elige alguien de fuera o el contexto, suele tener un único método de «arranque» muy cohesivo; un estado suele elegir el siguiente estado y tiene muchos métodos poco relacionados.*

| | Strategy | State |
|---|---|---|
| **Intención** | Distintas formas de hacer **lo mismo**. | Cada estado puede hacer cosas **muy distintas** ante la misma petición. |
| **Número de métodos** | Uno o pocos, muy cohesivos. | Varios, sin relación entre sí (salvo que varían a la vez con el estado). |
| **Signatura** | Una operación de bajo nivel que el contexto necesita. | Las mismas operaciones públicas del contexto (quizá recibiendo el contexto). |
| **Cambios** | Estrategias independientes entre sí. | **Transiciones**, normalmente decididas por los propios estados. |
| **Cliente** | **Elige y configura** la estrategia. | **No sabe nada**: el patrón es **transparente**. *La diferencia más importante.* |

<!--ej-->
\`\`\`java
// STRATEGY: el cliente la elige; un solo método; no hay transiciones
Composition doc = new Composition(new TeXCompositor());
doc.repair();

// STATE: el cliente no sabe nada; varios métodos; los estados cambian solos
TCPConnection c = new TCPConnection();
c.open(); c.acknowledge(); c.close();   // por dentro ha pasado por varios estados
\`\`\`

## Patrones relacionados

- **Singleton**: los estados a veces pueden ser *singletons*.
- **Strategy**: ver la tabla.

<!--ej-->
**State con Singleton** (estados sin datos propios):

\`\`\`java
enum EstadoPuerta implements EstadoPuertaI {     // un enum es la forma más sencilla de singleton en Java
    ABIERTA { public void cerrar(Puerta p) { p.setEstado(CERRADA); } },
    CERRADA { public void cerrar(Puerta p) { /* ya está cerrada */ } };
}
\`\`\`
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

<!--ej-->
**El esqueleto fijo y los pasos diferidos, en un ejemplo cotidiano:**

\`\`\`java
abstract class Bebida {
    public final void preparar() {      // método plantilla: el orden no cambia
        hervirAgua();
        infusionar();                    // paso que decide la subclase
        servirEnTaza();
        if (quiereExtras()) añadirExtras();   // gancho
    }
    protected abstract void infusionar();
    protected abstract void añadirExtras();
    protected boolean quiereExtras() { return true; }   // gancho con valor por defecto
    private void hervirAgua()   { System.out.println("Hirviendo agua"); }
    private void servirEnTaza() { System.out.println("Sirviendo"); }
}

class Te extends Bebida {
    protected void infusionar()   { System.out.println("Reposando el té"); }
    protected void añadirExtras() { System.out.println("Añadiendo limón"); }
}
class Cafe extends Bebida {
    protected void infusionar()   { System.out.println("Pasando el agua por el café"); }
    protected void añadirExtras() { System.out.println("Añadiendo leche"); }
    protected boolean quiereExtras() { return false; }   // redefine el gancho
}
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** dos clases con el mismo algoritmo copiado; solo cambian dos pasos.

\`\`\`java
class Cafe {
    void preparar() {
        hervirAgua();
        System.out.println("Filtrando el café");        // ← distinto
        servirEnTaza();
        System.out.println("Añadiendo azúcar y leche"); // ← distinto
    }
    void hervirAgua()   { System.out.println("Hirviendo agua"); }    // repetido
    void servirEnTaza() { System.out.println("Sirviendo en taza"); } // repetido
}
class Te {
    void preparar() {
        hervirAgua();
        System.out.println("Infusionando el té");       // ← distinto
        servirEnTaza();
        System.out.println("Añadiendo limón");          // ← distinto
    }
    void hervirAgua()   { System.out.println("Hirviendo agua"); }    // repetido
    void servirEnTaza() { System.out.println("Sirviendo en taza"); } // repetido
}
// Cambiar el orden o un paso común → cambiarlo en todas las clases (y olvidar alguna).
\`\`\`

**✅ Con Template Method:** el padre fija el esqueleto; las subclases rellenan los huecos.

\`\`\`java
abstract class Bebida {
    public final void preparar() {          // método plantilla (final: nadie cambia el orden)
        hervirAgua();
        infusionar();                        // operación primitiva
        servirEnTaza();
        if (quiereExtras()) añadirExtras();  // hook + operación primitiva
    }
    private void hervirAgua()   { System.out.println("Hirviendo agua"); }    // común, UNA vez
    private void servirEnTaza() { System.out.println("Sirviendo en taza"); }

    protected abstract void infusionar();
    protected abstract void añadirExtras();
    protected boolean quiereExtras() { return true; }   // hook: redefinirlo es opcional
}

class Cafe extends Bebida {
    protected void infusionar()   { System.out.println("Filtrando el café"); }
    protected void añadirExtras() { System.out.println("Añadiendo azúcar y leche"); }
}
class Te extends Bebida {
    protected void infusionar()   { System.out.println("Infusionando el té"); }
    protected void añadirExtras() { System.out.println("Añadiendo limón"); }
    protected boolean quiereExtras() { return false; }
}

new Cafe().preparar();   // el padre dirige: «no nos llames, ya te llamaremos»
\`\`\`

| | Sin el patrón | Con Template Method |
|---|---|---|
| Pasos comunes | Copiados en cada clase | En el padre, una vez |
| Orden del algoritmo | Repetido, se puede desincronizar | Fijo en \`preparar()\` (\`final\`) |
| Bebida nueva | Copiar y pegar | Subclase con 2 métodos |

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

<!--ej-->
**«Refactorizar para generalizar»:** dos clases con el mismo algoritmo y alguna diferencia.

\`\`\`java
// Antes: casi todo repetido
class InformePDF { void generar() { abrir(); cabecera(); cuerpoPDF(); pie(); cerrar(); } }
class InformeCSV { void generar() { abrir(); cabecera(); cuerpoCSV(); pie(); cerrar(); } }

// Después: la parte común sube a la clase base y la diferencia queda como paso abstracto
abstract class Informe {
    public final void generar() { abrir(); cabecera(); cuerpo(); pie(); cerrar(); }
    protected abstract void cuerpo();
}
class InformePDF extends Informe { protected void cuerpo() { … } }
class InformeCSV extends Informe { protected void cuerpo() { … } }
\`\`\`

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

<!--ej-->
\`\`\`java
abstract class AbstractClass {
    public final void templateMethod() {
        primitiveOperation1();
        // …pasos fijos…
        primitiveOperation2();
    }
    protected abstract void primitiveOperation1();
    protected abstract void primitiveOperation2();
}

class ConcreteClass extends AbstractClass {
    protected void primitiveOperation1() { /* paso específico 1 */ }
    protected void primitiveOperation2() { /* paso específico 2 */ }
}
\`\`\`

## Participantes

- **AbstractClass** (\`Application\`): define las **operaciones primitivas** abstractas que redefinen las subclases e implementa el **método plantilla** con el esqueleto del algoritmo.
- **ConcreteClass** (\`MyApplication\`): implementa las operaciones primitivas con los pasos específicos.

**Colaboraciones**: \`ConcreteClass\` se apoya en \`AbstractClass\` para los pasos invariantes.

<!--ej-->
\`\`\`java
abstract class Application {                                   // AbstractClass
    public final void openDocument(String nombre) {            // método plantilla
        if (!canOpenDocument(nombre)) return;
        Document doc = createDocument();                       // primitiva (factory method)
        docs.add(doc);
        aboutToOpenDocument(doc);                              // gancho
        doc.open();
        doc.read();
    }
    protected boolean canOpenDocument(String n) { return true; }   // concreta, redefinible
    protected abstract Document createDocument();                 // primitiva
    protected void aboutToOpenDocument(Document d) { }            // gancho vacío
}

class MyApplication extends Application {                      // ConcreteClass
    protected Document createDocument() { return new MyDocument(); }
}
\`\`\`

## Consecuencias

- Técnica fundamental de **reutilización de código** (sobre todo en bibliotecas y frameworks).
- Da lugar a una **inversión de control**: el **principio de Hollywood**, *«no nos llames, ya te llamaremos nosotros»*. Es la clase padre la que llama a las operaciones de la subclase, no al revés. Como dicen Johnson y Foote, el framework hace de programa principal y llama a los métodos que pone el usuario.

<!--ej-->
**Principio de Hollywood:** la subclase no llama al padre; el padre la llama a ella.

\`\`\`java
Application app = new MyApplication();
app.openDocument("informe.txt");
// Quien ejecuta createDocument() de MyApplication es openDocument() de Application.
// MyApplication nunca decide CUÁNDO se ejecuta su código.
\`\`\`

### Tipos de operaciones que llama un método plantilla

| Tipo | Qué es | Ejemplo |
|---|---|---|
| **Operaciones concretas** de otras clases o privadas | Llamadas normales. | \`docs.add(doc)\`, \`doc.read()\` |
| **Operaciones concretas de la clase abstracta** | Implementación por defecto que las subclases **pueden** redefinir. | \`canOpenDocument()\` devuelve \`true\` |
| **Operaciones abstractas («primitivas»)** | Pasos que las subclases **deben** implementar. | \`createDocument()\` |
| **Factory methods** | Caso especial de primitiva que crea un objeto. | \`createDocument()\` |
| **Operaciones gancho (*hooks*)** | Vacías por defecto: la subclase **puede** inyectar código en ese punto, pero no tiene por qué. Mejor nombre en español: *métodos de extensión*. | \`aboutToOpenDocument()\` |

<!--ej-->
**Todos los tipos en un mismo método plantilla:**

\`\`\`java
public final void openDocument(String nombre) {
    if (!canOpenDocument(nombre)) return;   // concreta de la clase abstracta (redefinible)
    Document doc = createDocument();        // factory method (primitiva que crea)
    docs.add(doc);                          // concreta de otra clase
    aboutToOpenDocument(doc);               // gancho: vacío por defecto
    doc.open();                             // concreta de otra clase
    validar(doc);                           // privada
}
\`\`\`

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

<!--ej-->
**Control de acceso en Java:**

\`\`\`java
abstract class Application {
    public final void openDocument(String n) { … }   // final: ninguna subclase cambia el orden
    protected abstract Document createDocument();    // protected: solo para las subclases
}

class Mala extends Application {
    public void openDocument(String n) { … }   // ERROR DE COMPILACIÓN: es final
}
\`\`\`

**El ejemplo de NeXT en Java:**

\`\`\`java
abstract class View {
    public final void display() {
        setFocus();           // siempre antes
        doDisplay();          // lo que cambia
        resetFocus();         // siempre después
    }
    protected void doDisplay() { }   // gancho: cada vista dibuja lo suyo
}
class MyView extends View {
    protected void doDisplay() { /* dibuja el contenido de la vista */ }
}
\`\`\`

## Relación con lo visto en Jerarquías

Es exactamente el \`AbstractCantaor\` del tema 3: \`canta()\` hace la parte obligatoria (carraspear, esquivar tomates) y llama a \`protected abstract cuandoQuieraMaestro()\`.

<!--ej-->
\`\`\`java
abstract class AbstractCantaor implements Cantaor {
    public void canta() {                          // método plantilla
        System.out.println("Carraspea");
        cuandoQuieraMaestro();                     // operación primitiva
        System.out.println("Esquiva tomates");
    }
    protected abstract void cuandoQuieraMaestro();
}
\`\`\`

## Patrones relacionados

- **Factory Method**: casi siempre se llaman desde un *template method* (\`createDocument\` desde \`openDocument\`; \`createPizza\` desde \`orderPizza\`).
- **Strategy**: Template Method usa **herencia** para variar **parte** de un algoritmo; Strategy usa **delegación** para variar el algoritmo **entero**.

<!--ej-->
**Template Method frente a Strategy:**

\`\`\`java
// TEMPLATE METHOD: herencia, varía UN PASO, se fija al crear la subclase
abstract class Ordenador {
    public final void ordenar(int[] v) { … if (antes(v[i], v[j])) … }
    protected abstract boolean antes(int a, int b);
}
class Ascendente extends Ordenador { protected boolean antes(int a, int b) { return a < b; } }

// STRATEGY: delegación, varía el ALGORITMO ENTERO, se cambia en ejecución
class Lista {
    private AlgoritmoOrdenacion algoritmo;               // QuickSort, MergeSort…
    void setAlgoritmo(AlgoritmoOrdenacion a) { algoritmo = a; }
    void ordenar() { algoritmo.ordenar(elementos); }
}
\`\`\`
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

<!--ej-->
**El ejemplo del enchufe en código:** el portátil espera un enchufe europeo y tenemos uno británico.

\`\`\`java
interface EnchufeEuropeo { void conectarDosPatas(); }        // Target
class EnchufeBritanico { void conectarTresPatas() { … } }    // Adaptee (no se puede cambiar)

class AdaptadorBritanico implements EnchufeEuropeo {         // Adapter
    private EnchufeBritanico enchufe;
    AdaptadorBritanico(EnchufeBritanico e) { enchufe = e; }
    public void conectarDosPatas() { enchufe.conectarTresPatas(); }   // traduce la llamada
}

portatil.cargar(new AdaptadorBritanico(new EnchufeBritanico()));
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** el cliente distingue a mano la clase que no encaja, o se modifica la clase ajena.

\`\`\`java
interface Forma { void dibujar(); }
class TextView { void mostrarTexto() { … } }   // de una librería: no se puede cambiar

// Cliente
for (Object o : elementos) {
    if (o instanceof Forma)    ((Forma) o).dibujar();
    else if (o instanceof TextView) ((TextView) o).mostrarTexto();   // caso especial
}
// Cada clase ajena nueva → otro instanceof en todos los clientes.
\`\`\`

**✅ Con Adapter:** un objeto traduce la interfaz y el cliente no ve la diferencia.

\`\`\`java
class TextShape implements Forma {             // adaptador (versión de objetos)
    private final TextView texto;
    TextShape(TextView t) { texto = t; }
    public void dibujar() { texto.mostrarTexto(); }
}

List<Forma> elementos = List.of(new Circulo(), new TextShape(new TextView()));
for (Forma f : elementos) f.dibujar();         // sin casos especiales
\`\`\`

## Motivación

Un editor de dibujo trabaja con la interfaz \`Shape\` (\`boundingBox()\`, \`createManipulator()\`), con \`LineShape\`, \`PolygonShape\`… Hacer un \`TextShape\` es difícil, así que queremos usar la clase \`TextView\` de una **biblioteca externa**. Pero \`TextView\` no es un \`Shape\` (tiene \`getExtent()\`).

¿Cambiamos \`TextView\`? No se puede sin el código fuente y, aunque se pudiera, **no tendría sentido** que una biblioteca conociera los tipos de una aplicación concreta. Solución: un **adaptador** \`TextShape\`.

<!--ej-->
**El problema en código:**

\`\`\`java
interface Shape {                        // lo que espera el editor
    Rectangle boundingBox();
    Manipulator createManipulator();
}

class TextView {                         // biblioteca de terceros, sin código fuente
    Point getOrigin()  { … }
    Dimension getExtent() { … }
    boolean isEmpty() { … }
}

editor.add(new TextView());              // ERROR: TextView no es un Shape
\`\`\`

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

<!--ej-->
**Versión genérica:**

\`\`\`java
interface Target { void request(); }
class Adaptee { void specificRequest() { … } }

class Adapter implements Target {
    private final Adaptee adaptee;                 // composición
    Adapter(Adaptee a) { adaptee = a; }
    public void request() { adaptee.specificRequest(); }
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

<!--ej-->
**Versión genérica:**

\`\`\`java
class Adapter extends Adaptee implements Target {   // herencia del adaptado
    public void request() { specificRequest(); }    // llama al método heredado
}
\`\`\`

## Aplicabilidad

- Queremos **usar una clase existente** cuya interfaz no coincide con la que necesitamos.
- Queremos crear una **clase reutilizable que coopere con clases no relacionadas** (con interfaces incompatibles).
- *(Solo versión de objetos)* Necesitamos usar **varias subclases existentes** sin crear un adaptador para cada una: un adaptador de objetos puede adaptar la interfaz de su clase padre.

<!--ej-->
**Varias subclases con un único adaptador de objetos:**

\`\`\`java
class TextView { … }
class RichTextView extends TextView { … }
class CodeView     extends TextView { … }

editor.add(new TextShape(new TextView()));
editor.add(new TextShape(new RichTextView()));   // el mismo adaptador vale para todas
editor.add(new TextShape(new CodeView()));
\`\`\`

Con la versión de clases habría que hacer \`TextShape\`, \`RichTextShape\` y \`CodeShape\`.

## Participantes

- **Target** (\`Shape\`): la interfaz del dominio que usan los clientes.
- **Client** (\`DrawingEditor\`): colabora con objetos \`Target\`.
- **Adaptee** (\`TextView\`): la clase existente cuya interfaz hay que adaptar.
- **Adapter** (\`TextShape\`): adapta la interfaz de \`Adaptee\` a la de \`Target\`.

<!--ej-->
\`\`\`java
interface Shape { Rectangle boundingBox(); }                     // Target

class TextView { Point getOrigin() { … } Dimension getExtent() { … } }   // Adaptee

class TextShape implements Shape {                               // Adapter
    private TextView text;
    TextShape(TextView t) { text = t; }
    public Rectangle boundingBox() {
        return new Rectangle(text.getOrigin(), text.getExtent());
    }
}

class DrawingEditor {                                            // Client
    void añadir(Shape s) { Rectangle r = s.boundingBox(); … }
}
\`\`\`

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

<!--ej-->
\`\`\`java
Shape s = new TextShape(new TextView());
s.boundingBox();
// DrawingEditor → TextShape.boundingBox()
//              → TextView.getOrigin()
//              → TextView.getExtent()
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

<!--ej-->
**Las diferencias de la tabla, en código:**

\`\`\`java
// DE CLASES: es un TextView, así que sirve donde se espera un TextView…
TextShapeDeClases ts = new TextShapeDeClases();
visorDeTexto.mostrar(ts);                  // ✔ (mostrar espera un TextView)
// …y puede redefinir su comportamiento
class TextShapeDeClases extends TextView implements Shape {
    @Override Point getOrigin() { return super.getOrigin().desplazar(5, 5); }
}

// DE OBJETOS: envuelve un objeto que ya existía
TextView existente = documento.getTexto();
editor.add(new TextShape(existente));     // ✔ en ejecución
// visorDeTexto.mostrar(new TextShape(existente));  ✘ no es un TextView
\`\`\`

**Adaptación que implementa una operación nueva** (no existe nada parecido en \`TextView\`):

\`\`\`java
public Manipulator createManipulator() { return new TextManipulator(this); }
\`\`\`

## Implementación

**Adaptadores conectables (*pluggable*)**: la clase se diseña de antemano para adaptarse, con una interfaz estrecha que otros implementan (p. ej. un componente de árbol que pide a un objeto «cómo obtener los hijos de un nodo»).

<!--ej-->
**Adaptador conectable:** el componente define de antemano una interfaz estrecha y cada aplicación la adapta.

\`\`\`java
// Componente genérico de árbol (no sabe nada de carpetas ni de empleados)
interface TreeAccessor<T> {
    List<T> hijos(T nodo);
    String etiqueta(T nodo);
}
class TreeDisplay<T> {
    TreeDisplay(T raiz, TreeAccessor<T> accesor) { … }
}

// Adaptador para un sistema de archivos
class CarpetaAccessor implements TreeAccessor<File> {
    public List<File> hijos(File f) { return List.of(f.listFiles()); }
    public String etiqueta(File f)  { return f.getName(); }
}
new TreeDisplay<>(new File("/"), new CarpetaAccessor());
\`\`\`

## Patrones relacionados

- **Decorator**: estructura parecida (envuelve un objeto), pero el decorador **añade responsabilidades sin cambiar la interfaz** y se puede **anidar recursivamente**; el adaptador **cambia la interfaz** y no está pensado para encadenarse.
- **Observer**: en el ejemplo de la API de seguridad (tema 14), un \`SecurityAdapter\` adapta un \`SecurityMonitor\` existente para que haga de observador.

<!--ej-->
**Adapter frente a Decorator:**

\`\`\`java
// ADAPTER: cambia la interfaz (TextView → Shape)
class TextShape implements Shape { private TextView t; … }

// DECORATOR: mantiene la interfaz (Shape → Shape) y añade algo; se puede anidar
class ShapeConSombra implements Shape {
    private Shape s;
    public Rectangle boundingBox() { return s.boundingBox().ampliar(3); }
}
Shape x = new ShapeConSombra(new ShapeConSombra(new TextShape(tv)));
\`\`\`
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

<!--ej-->
**Una petición convertida en objeto:**

\`\`\`java
interface Command { void execute(); }

Command apagar = () -> lampara.apagar();   // la petición ya es un objeto…
cola.add(apagar);                          // …que se puede guardar,
apagar.execute();                          // ejecutar cuando se quiera,
historial.push(apagar);                    // o registrar para deshacer
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** el botón (o el menú) sabe qué hacer y a quién se lo hace.

\`\`\`java
class Boton {
    String accion;   // "copiar", "pegar", "guardar"
    Editor editor;
    void pulsar() {
        if (accion.equals("copiar"))       editor.copiar();
        else if (accion.equals("pegar"))   editor.pegar();
        else if (accion.equals("guardar")) editor.getDocumento().guardar();
    }
}
// Acción nueva → tocar Boton. No hay forma de deshacer, ni de guardar la petición para después.
\`\`\`

**✅ Con Command:** la petición es un objeto; el botón solo sabe llamar a \`execute()\`.

\`\`\`java
interface Command { void execute(); void undo(); }

class PegarCommand implements Command {
    private final Editor editor; private String antes;
    PegarCommand(Editor e) { editor = e; }
    public void execute() { antes = editor.getTexto(); editor.pegar(); }
    public void undo()    { editor.setTexto(antes); }
}

class Boton {                                  // invoker
    private Command comando;
    void setCommand(Command c) { comando = c; }
    void pulsar() { comando.execute(); historial.push(comando); }
}

botonPegar.setCommand(new PegarCommand(editor));
historial.pop().undo();                        // deshacer: gratis
\`\`\`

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

<!--ej-->
\`\`\`java
interface Command { void execute(); }

class MenuItem {                                   // biblioteca: no sabe qué hace la aplicación
    private Command command;
    MenuItem(String texto, Command c) { command = c; }
    void clicked() { command.execute(); }
}

class OpenCommand implements Command {             // aplicación: sabe qué hacer
    private Application app;
    OpenCommand(Application a) { app = a; }
    public void execute() {
        String nombre = pedirNombreAlUsuario();
        Document doc = new Document(nombre);
        app.add(doc);
        doc.open();
    }
}
class PasteCommand implements Command {
    private Document doc;
    PasteCommand(Document d) { doc = d; }
    public void execute() { doc.paste(); }
}

menu.add(new MenuItem("Abrir", new OpenCommand(app)));
menu.add(new MenuItem("Pegar", new PasteCommand(documento)));
\`\`\`

## Aplicabilidad

- **Parametrizar objetos con una acción** (como los \`MenuItem\`). En un lenguaje procedimental se haría con un *callback* (puntero a función). **Los comandos son el sustituto OO de los callbacks.**
- **Especificar, guardar y ejecutar peticiones en momentos distintos**: el comando tiene un ciclo de vida independiente de la petición original.
- **Deshacer/repetir**: \`execute()\` guarda el estado necesario y se añade \`undo()\`. Las acciones ejecutadas van a un **historial**.
- **Registrar los cambios** para reaplicarlos tras una caída: añadir \`load()\`/\`store()\` y, al recuperar, volver a ejecutar los comandos guardados.
- **Estructurar un sistema en operaciones de alto nivel** construidas sobre primitivas (**transacciones**).

> **Desacoplamiento temporal: la esencia del patrón.** Command no solo separa quién crea la petición (el cliente) de quién la lanza (el *invoker*), o a este de qué se ejecuta: sobre todo separa **cuándo** se ejecuta. Por eso sirve para ejecución diferida, deshacer, colas, etc.

<!--ej-->
**Deshacer con un historial:**

\`\`\`java
interface Command { void execute(); void undo(); }

class Editor {
    private Deque<Command> historial = new ArrayDeque<>();
    void ejecutar(Command c) { c.execute(); historial.push(c); }
    void deshacer() { if (!historial.isEmpty()) historial.pop().undo(); }
}
\`\`\`

**Desacoplamiento temporal: crear ahora, ejecutar después** (una cola de tareas):

\`\`\`java
Queue<Command> tareas = new LinkedList<>();
tareas.add(new EnviarEmailCommand(usuario, "Bienvenido"));   // se decide QUÉ hacer ahora
tareas.add(new GenerarInformeCommand(mes));
…
while (!tareas.isEmpty()) tareas.poll().execute();            // CUÁNDO, más tarde (otro hilo, de noche…)
\`\`\`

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

<!--ej-->
\`\`\`java
interface Command { void execute(); }

class Receiver { void action() { … } }

class ConcreteCommand implements Command {
    private Receiver receiver;
    ConcreteCommand(Receiver r) { receiver = r; }
    public void execute() { receiver.action(); }
}

class Invoker {
    private Command command;
    void setCommand(Command c) { command = c; }
    void invocar() { command.execute(); }
}

// Client
Invoker boton = new Invoker();
boton.setCommand(new ConcreteCommand(new Receiver()));
boton.invocar();
\`\`\`

## Participantes

- **Command**: interfaz para ejecutar una operación.
- **ConcreteCommand** (\`PasteCommand\`, \`OpenCommand\`): asocia un receptor con una acción; implementa \`execute()\` llamando a operaciones del receptor.
- **Client** (\`Application\`): crea el comando concreto, le asigna su receptor y lo guarda en el *invoker*.
- **Invoker** (\`MenuItem\`): le pide al comando que se ejecute.
- **Receiver** (\`Document\`, \`Application\`): sabe hacer las operaciones. Puede ser cualquier clase.

<!--ej-->
\`\`\`java
interface Command { void execute(); }                         // Command

class Document { void paste() { … } }                         // Receiver

class PasteCommand implements Command {                       // ConcreteCommand
    private Document doc;
    PasteCommand(Document d) { doc = d; }
    public void execute() { doc.paste(); }
}

class MenuItem {                                              // Invoker
    private Command command;
    void setCommand(Command c) { command = c; }
    void clicked() { command.execute(); }
}

class Application {                                           // Client
    void montarMenu(Document d) {
        MenuItem pegar = new MenuItem();
        pegar.setCommand(new PasteCommand(d));
    }
}
\`\`\`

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

<!--ej-->
\`\`\`java
// 1. El cliente crea el comando con su receptor (y los datos que necesitará después)
Command c = new MoverFiguraCommand(figura, 10, 20);
// 2. El invoker lo guarda
botonMover.setCommand(c);
// 3. Más tarde (cuando se pulse el botón), el invoker llama a execute()
botonMover.clicked();
// 4. El comando usa al receptor
//    MoverFiguraCommand.execute() → figura.mover(10, 20)
\`\`\`

## Consecuencias

- **Desacopla** al objeto que invoca la operación del que sabe hacerla, y separa **qué** hay que hacer (decidido al crear el comando) de **cuándo** se hace (decidido por el invoker). Ejemplo: un \`Button\` (invoker) con un comando \`SetExposure\` que llama a \`Photo.setExposure()\` (receiver).
- Los comandos son **objetos de primera clase**: se pasan como parámetro, se guardan y se tratan polimórficamente.
- **Se pueden ensamblar**: con **Composite** se hacen comandos compuestos (macros, transacciones).
- **Es fácil añadir acciones nuevas** sin cambiar las clases existentes (**OCP**).

<!--ej-->
**Comandos compuestos (macro) con Composite:**

\`\`\`java
class MacroCommand implements Command {
    private List<Command> comandos = new ArrayList<>();
    void add(Command c) { comandos.add(c); }
    public void execute() { for (Command c : comandos) c.execute(); }
}

MacroCommand modoCine = new MacroCommand();
modoCine.add(new ApagarLucesCommand(salon));
modoCine.add(new EncenderTeleCommand(tele));
modoCine.add(new BajarPersianaCommand(persiana));
botonCine.setCommand(modoCine);          // un botón, tres acciones
\`\`\`

## Implementación

### ¿Cómo de inteligente debe ser un comando?

- En un extremo, **tonto**: solo asocia receptor y acción (\`execute() { receiver.action(); }\`).
- En el otro, **listo**: lo hace todo él, sin receptor. Útil cuando no existe una clase adecuada o la acción es independiente de las existentes.

<!--ej-->
\`\`\`java
// Comando TONTO: solo une receptor y acción
class GuardarCommand implements Command {
    private Document doc;
    public void execute() { doc.save(); }
}

// Comando LISTO: hace él todo el trabajo, sin receptor
class MostrarAcercaDeCommand implements Command {
    public void execute() {
        JOptionPane.showMessageDialog(null, "Mi editor v1.0");
    }
}
\`\`\`

### Deshacer y repetir

Cada comando guarda lo necesario para revertirse: **el receptor**, **los parámetros** de la operación y **los valores originales** del receptor que cambien. El receptor debe ofrecer operaciones para volver al estado anterior. Puede hacer falta **copiar** el comando antes de meterlo en el historial (si su estado cambia entre invocaciones): esos comandos actúan como **prototipos**.

<!--ej-->
\`\`\`java
class MoverCommand implements Command {
    private Figura figura;          // el receptor
    private int dx, dy;             // los parámetros
    private Point posicionAnterior; // el valor original que cambia

    MoverCommand(Figura f, int dx, int dy) { figura = f; this.dx = dx; this.dy = dy; }

    public void execute() {
        posicionAnterior = figura.getPosicion();
        figura.mover(dx, dy);
    }
    public void undo() { figura.setPosicion(posicionAnterior); }
}

class Editor {
    private Deque<Command> deshacer = new ArrayDeque<>(), rehacer = new ArrayDeque<>();
    void ejecutar(Command c) { c.execute(); deshacer.push(c); rehacer.clear(); }
    void undo() { Command c = deshacer.pop(); c.undo(); rehacer.push(c); }
    void redo() { Command c = rehacer.pop(); c.execute(); deshacer.push(c); }
}
\`\`\`

### Ejemplo en Swing: las \`Action\`

Sin comandos (mal), un único \`actionPerformed\` con un \`if\` por cada elemento de menú. Con comandos (bien), cada acción es un objeto \`Action\` que se comparte entre el menú y la barra de herramientas:

\`\`\`java
cutAction = new CutAction("Cut", cutIcon, "Cut stuff onto the clipboard", ...);
JMenuItem cutMenuItem = new JMenuItem(cutAction);
editMenu.add(cutMenuItem);
// el botón de la barra de herramientas usa la misma cutAction
\`\`\`

<!--ej-->
**Sin comandos (mal):**

\`\`\`java
public void actionPerformed(ActionEvent e) {
    if (e.getSource() == cutMenuItem || e.getSource() == cutButton) cortar();
    else if (e.getSource() == copyMenuItem) copiar();
    else if (e.getSource() == pasteMenuItem) pegar();
}
\`\`\`

**Con comandos (bien):**

\`\`\`java
class CutAction extends AbstractAction {
    CutAction() { super("Cortar"); }
    public void actionPerformed(ActionEvent e) { textArea.cut(); }
}
Action cut = new CutAction();
editMenu.add(new JMenuItem(cut));
toolBar.add(new JButton(cut));
cut.setEnabled(false);            // desactiva a la vez el menú y el botón
\`\`\`

## Lo que NO es un Command

\`\`\`java
public void operation() {
    Command aCommand = new ConcreteCommand(aReceiver);
    aCommand.execute();
}
\`\`\`

¿Tiene sentido? **No.** Si el comando se crea, se ejecuta y se destruye en el acto, no se guarda para ejecutarlo más tarde: «para ese viaje no hacían falta tantas alforjas». Es lo mismo que \`aReceiver.action()\`, solo que más complicado. **Sin desacoplamiento temporal no hay Command.**

<!--ej-->
**La versión correcta:** si no se guarda, no se deshace ni se ejecuta más tarde, basta con llamar directamente.

\`\`\`java
public void operation() {
    receiver.action();     // sin crear ningún comando
}
\`\`\`

Command tiene sentido cuando el objeto **vive más allá** de ese momento:

\`\`\`java
public void operation() {
    Command c = new AccionCommand(receiver);
    historial.push(c);     // se guarda para deshacer…
    cola.add(c);           // …o para ejecutarlo después
}
\`\`\`

## Patrones relacionados

- **Composite**: comandos compuestos (macros, transacciones).
- **Prototype**: un comando que se copia antes de guardarlo en el historial.
- **Memento**: puede guardar el estado necesario para deshacer.

<!--ej-->
**Command con Prototype:** el menú tiene un comando «plantilla» y se guarda una copia en el historial, porque cada ejecución recuerda datos distintos para deshacerla.

\`\`\`java
class MenuItem {
    private UndoableCommand prototipo;
    void clicked() {
        UndoableCommand c = prototipo.clone();   // copia
        c.execute();
        historial.push(c);
    }
}
\`\`\`

**Command con Memento:** el comando guarda una instantánea del receptor para deshacer.

\`\`\`java
class CambiarTextoCommand implements Command {
    private Document doc; private Document.Memento antes;
    public void execute() { antes = doc.crearMemento(); doc.setTexto(nuevo); }
    public void undo()    { doc.restaurar(antes); }
}
\`\`\`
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

## Sin el patrón y con el patrón

**❌ Sin el patrón:** una subclase por cada combinación de extras.

\`\`\`java
class Cafe { double precio() { return 1.0; } }
class CafeConLeche          extends Cafe { double precio() { return 1.2; } }
class CafeConNata           extends Cafe { double precio() { return 1.3; } }
class CafeConLecheYNata     extends Cafe { double precio() { return 1.5; } }
class CafeConLecheYCanela   extends Cafe { … }
class CafeConLecheNataYCanela extends Cafe { … }
// n extras → 2ⁿ clases. ¿Doble de leche? Otra clase más. Y no se puede añadir un extra en ejecución.
\`\`\`

**✅ Con Decorator:** cada extra envuelve a lo anterior y se combinan en ejecución.

\`\`\`java
interface Bebida { double precio(); }
class Cafe implements Bebida { public double precio() { return 1.0; } }

abstract class Extra implements Bebida {        // decorador
    protected final Bebida bebida;
    Extra(Bebida b) { bebida = b; }
}
class Leche extends Extra {
    Leche(Bebida b) { super(b); }
    public double precio() { return bebida.precio() + 0.2; }   // delega y añade
}
class Nata extends Extra {
    Nata(Bebida b) { super(b); }
    public double precio() { return bebida.precio() + 0.3; }
}

Bebida b = new Nata(new Leche(new Leche(new Cafe())));   // doble de leche con nata
b.precio();   // 1.7 — con 1 clase por extra, no una por combinación
\`\`\`

## Ficha del patrón

- **Clasificación**: estructural, de objetos. (El profesor opina que debería ser **de comportamiento**, porque añade responsabilidades en ejecución.)
- **Intención**: *añade responsabilidades adicionales a un objeto dinámicamente. Los decoradores proporcionan una alternativa flexible a la herencia para extender la funcionalidad.*
- **También conocido como**: *Wrapper* (envoltorio).

<!--ej-->
**«Añadir responsabilidades dinámicamente»:**

\`\`\`java
VisualComponent v = new TextView();                 // sin nada
v = new ScrollDecorator(v);                         // ahora con barra de desplazamiento
v = new BorderDecorator(v, 2);                      // y además con borde
v.draw();                                           // dibuja borde → scroll → texto
\`\`\`

## Motivación

A veces queremos añadir responsabilidades a **objetos individuales**, no a toda la clase. Por ejemplo, bordes o barras de desplazamiento a cualquier componente gráfico. Con herencia, la elección es **estática** y combinar bordes, sombras y barras da una **explosión de subclases** (\`ScrollableTextViewWithBorderAndShadow\`…).

Con decoradores: \`aBorderDecorator → aScrollDecorator → aTextView\`. Cada decorador **tiene la misma interfaz** que el componente, así que es **transparente** para los clientes; delega en el componente y hace algo más antes o después. Se pueden **anidar recursivamente**.

<!--ej-->
\`\`\`java
interface VisualComponent { void draw(); }

class TextView implements VisualComponent {
    public void draw() { System.out.println("texto"); }
}

abstract class Decorator implements VisualComponent {
    protected final VisualComponent component;
    Decorator(VisualComponent c) { component = c; }
    public void draw() { component.draw(); }           // por defecto, solo reenvía
}

class BorderDecorator extends Decorator {
    private int ancho;
    BorderDecorator(VisualComponent c, int ancho) { super(c); this.ancho = ancho; }
    public void draw() { super.draw(); drawBorder(ancho); }      // añade DESPUÉS
    private void drawBorder(int w) { System.out.println("borde de " + w + "px"); }
}

class ScrollDecorator extends Decorator {
    ScrollDecorator(VisualComponent c) { super(c); }
    public void draw() { super.draw(); System.out.println("barra de scroll"); }
}

window.setContents(new BorderDecorator(new ScrollDecorator(new TextView()), 1));
\`\`\`

## Aplicabilidad

- Añadir responsabilidades a objetos **dinámicamente y de forma transparente** (sin afectar a otros objetos ni que los clientes lo noten).
- Cuando **no se puede heredar o no es práctico** (p. ej. explosión de subclases para cubrir todas las combinaciones).

<!--ej-->
**Por qué no herencia: la explosión de subclases.**

\`\`\`java
// Con herencia hace falta una clase por combinación…
class TextViewConBorde extends TextView { … }
class TextViewConScroll extends TextView { … }
class TextViewConBordeYScroll extends TextView { … }
class TextViewConBordeScrollYSombra extends TextView { … }   // …y crece sin parar

// Con decoradores, se combinan piezas
new SombraDecorator(new BorderDecorator(new ScrollDecorator(new TextView()), 1));
\`\`\`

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

<!--ej-->
\`\`\`java
interface Component { void operation(); }

class ConcreteComponent implements Component {
    public void operation() { /* comportamiento base */ }
}

abstract class Decorator implements Component {     // ES un Component…
    protected final Component component;            // …y TIENE un Component
    Decorator(Component c) { component = c; }
    public void operation() { component.operation(); }
}

class ConcreteDecoratorA extends Decorator {
    private String addedState;                       // puede ampliar el estado
    ConcreteDecoratorA(Component c) { super(c); }
    public void operation() { super.operation(); addedState = "hecho"; }
}

class ConcreteDecoratorB extends Decorator {
    ConcreteDecoratorB(Component c) { super(c); }
    public void operation() { addedBehavior(); super.operation(); }   // añade ANTES
    void addedBehavior() { … }
}
\`\`\`

## Participantes

- **Component** (\`VisualComponent\`): interfaz de los objetos a los que se pueden añadir responsabilidades.
- **ConcreteComponent** (\`TextView\`): objeto al que se le añaden responsabilidades.
- **Decorator**: tiene una referencia a un \`Component\` y su misma interfaz.
- **ConcreteDecorator** (\`BorderDecorator\`, \`ScrollDecorator\`): añade responsabilidades.

**Colaboraciones**: el decorador reenvía las peticiones a su componente y puede hacer acciones adicionales antes o después.

<!--ej-->
\`\`\`java
interface VisualComponent { void draw(); }                       // Component
class TextView implements VisualComponent { … }                   // ConcreteComponent
abstract class Decorator implements VisualComponent {             // Decorator
    protected VisualComponent component;
    …
}
class BorderDecorator extends Decorator { … }                     // ConcreteDecorator
class ScrollDecorator extends Decorator { … }                     // ConcreteDecorator
\`\`\`

## Consecuencias

- **Más flexible que la herencia estática**: responsabilidades que se añaden y quitan en ejecución, sin una clase por combinación. Permite incluso añadir lo mismo **dos veces** (¿tiene sentido un borde doble? A veces no es deseable).
- **Evita clases sobrecargadas arriba de la jerarquía**: en vez de una clase compleja y configurable, la funcionalidad se compone de piezas simples. Es fácil crear decoradores nuevos, incluso para ampliaciones imprevistas.
- **Transparente para los clientes**: el decorador es del mismo tipo, así que vale donde se espere un componente.
- **Transparente para el componente**: el componente no sabe nada de sus decoradores.
- (El GoF añade como inconvenientes: un decorador y su componente **no son el mismo objeto** —cuidado con comparar identidades— y aparecen **muchos objetos pequeños** parecidos, más difíciles de depurar.)

<!--ej-->
**Una misma responsabilidad dos veces** (doble borde), imposible con herencia:

\`\`\`java
VisualComponent v = new BorderDecorator(new BorderDecorator(new TextView(), 1), 3);
\`\`\`

**Transparente para el cliente:**

\`\`\`java
void imprimir(VisualComponent v) { v.draw(); }   // le da igual si está decorado o no
imprimir(new TextView());
imprimir(new BorderDecorator(new TextView(), 1));
\`\`\`

**Cuidado con la identidad:**

\`\`\`java
TextView t = new TextView();
VisualComponent d = new BorderDecorator(t, 1);
System.out.println(d == t);   // false: el decorador NO es el mismo objeto que el componente
\`\`\`

## Implementación

**Se puede omitir la clase abstracta \`Decorator\`** si no hay código repetido. Es útil cuando solo se decoran algunos métodos: da una implementación por defecto que simplemente delega en el componente.

<!--ej-->
**Sin clase \`Decorator\` abstracta** (un solo decorador, nada repetido):

\`\`\`java
class BorderDecorator implements VisualComponent {
    private final VisualComponent component;
    BorderDecorator(VisualComponent c) { component = c; }
    public void draw() { component.draw(); dibujarBorde(); }
}
\`\`\`

**Con la clase abstracta** cuando la interfaz tiene muchos métodos y solo se decoran algunos:

\`\`\`java
interface VisualComponent { void draw(); void resize(int w, int h); Rect bounds(); }

abstract class Decorator implements VisualComponent {
    protected VisualComponent c;
    public void draw()               { c.draw(); }        // reenvíos por defecto
    public void resize(int w, int h) { c.resize(w, h); }
    public Rect bounds()             { return c.bounds(); }
}
class BorderDecorator extends Decorator {
    public void draw() { c.draw(); dibujarBorde(); }      // solo redefine draw
}
\`\`\`

## Usos conocidos

Los *streams* de Java:

\`\`\`java
Reader in = new BufferedReader(new InputStreamReader(System.in));
\`\`\`

\`FilterInputStream\` es el decorador abstracto de \`InputStream\`; \`BufferedInputStream\`, \`DataInputStream\`, \`PushbackInputStream\` y \`LineNumberInputStream\` son decoradores concretos de \`FileInputStream\`, \`ByteArrayInputStream\`…

<!--ej-->
**Un decorador propio de \`InputStream\`** (cuenta los bytes leídos):

\`\`\`java
class ContadorInputStream extends FilterInputStream {      // FilterInputStream = Decorator
    private long leidos;
    ContadorInputStream(InputStream in) { super(in); }
    @Override public int read() throws IOException {
        int b = super.read();
        if (b != -1) leidos++;
        return b;
    }
    long getLeidos() { return leidos; }
}

InputStream in = new BufferedInputStream(new ContadorInputStream(new FileInputStream("datos.bin")));
\`\`\`

## Decorator frente a Strategy

| | Decorator | Strategy |
|---|---|---|
| **Intención** | **Añade** funcionalidad. | Es **otra forma de hacer lo mismo** (cambia la existente). |
| **Estructura** | Cambia **«la piel»**: envuelve al objeto desde fuera. | Cambia **«las tripas»**: el contexto delega parte de su comportamiento. |
| **Conocimiento** | El componente **no sabe nada** de sus decoradores. | El contexto **conoce** a su estrategia (tiene una referencia). |

<!--ej-->
\`\`\`java
// DECORATOR: el texto no sabe que lo decoran
VisualComponent v = new BorderDecorator(new TextView());

// STRATEGY: el TextView conoce y usa su estrategia de borde
class TextView {
    private BorderStrategy borde = new SinBorde();
    void setBorde(BorderStrategy b) { borde = b; }
    void draw() { dibujarTexto(); borde.dibujar(this); }
}
\`\`\`

### Decorator frente a lista de estrategias

Conceptualmente parecen la misma cadena, pero **no lo son** en ejecución. En la lista de estrategias **el contexto** recorre la lista y llama a cada una (quizá pasándole el resultado de la anterior); **las estrategias no se conocen entre sí**. El decorador **sabe que forma parte de una cadena** y quién le sigue: puede hacer algo antes o después de llamar al siguiente, **o incluso cortar la cadena** y no llamarlo.

<!--ej-->
\`\`\`java
// LISTA DE ESTRATEGIAS: el contexto controla el recorrido
for (Header h : headers) h.print();
printBody();
for (Footer f : footers) f.print();

// DECORADORES: no hay recorrido central; cada uno llama al siguiente
new Header1(new Header2(new Footer1(new SalesTicket()))).printTicket();
\`\`\`

## Decorator, Adapter y Composite

- **Adapter**: el decorador cambia las **responsabilidades** de un objeto, no su **interfaz**; el adaptador le da una **interfaz nueva**.
- **Composite**: se podría ver un decorador como un compuesto degenerado con un solo hijo, pero el decorador **añade responsabilidades**; no está pensado para agregar objetos.

<!--ej-->
\`\`\`java
class X implements Shape   { private Shape s;        … }   // DECORATOR: misma interfaz, un objeto, añade
class Y implements Shape   { private TextView t;     … }   // ADAPTER: cambia la interfaz
class Z implements Shape   { private List<Shape> hs; … }   // COMPOSITE: muchos hijos, la misma operación a todos
\`\`\`

## Epílogo

- Al mantener una interfaz mínima en el componente, promueve el **principio de segregación de interfaces**.
- Encarna de forma elegante el **principio abierto-cerrado**: se añade funcionalidad sin tocar el componente.

<!--ej-->
**OCP con decoradores:** una funcionalidad nueva es una clase nueva, sin tocar \`SalesTicket\` ni los demás decoradores.

\`\`\`java
class FooterCodigoQR extends TicketDecorator {
    FooterCodigoQR(Component c) { super(c); }
    public void printTicket() { super.printTicket(); System.out.println("[QR]"); }
}
Component t = new Header1(new FooterCodigoQR(new SalesTicket()));
\`\`\`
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

<!--ej-->
\`\`\`java
interface SecurityObserver {
    int ALARM = 1, LOW_POWER = 2, DIAGNOSTIC = 3;
    void update(int dispositivo, int evento);
}

class SecurityNotifier {                                  // el sujeto (nuestra API)
    private List<SecurityObserver> observers = new ArrayList<>();
    public void addObserver(SecurityObserver o)    { observers.add(o); }
    public void removeObserver(SecurityObserver o) { observers.remove(o); }
    void notifyObservers(int dispositivo, int evento) {
        for (SecurityObserver o : observers) o.update(dispositivo, evento);
    }
}

class SecurityClient implements SecurityObserver {       // clase nueva del cliente
    public void update(int dispositivo, int evento) {
        if (evento == ALARM) llamarAlaPolicia(dispositivo);
    }
}

class SecurityMonitor {                                   // ya existía y no se puede cambiar
    void securityAlert(int dispositivo) { … }
    void lowPower(int dispositivo) { … }
}
class SecurityAdapter implements SecurityObserver {       // Adapter para que observe
    private SecurityMonitor monitor = new SecurityMonitor();
    public void update(int dispositivo, int evento) {
        if (evento == ALARM)     monitor.securityAlert(dispositivo);
        if (evento == LOW_POWER) monitor.lowPower(dispositivo);
    }
}

notifier.addObserver(new SecurityClient());
notifier.addObserver(new SecurityAdapter());
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** el objeto que cambia conoce y llama a cada interesado.

\`\`\`java
class EstacionMeteo {
    private double t;
    private Pantalla pantalla; private AppMovil app; private Registro registro;   // acoplado a todos
    void setTemperatura(double t) {
        this.t = t;
        pantalla.mostrar(t);
        app.enviarPush(t);
        registro.guardar(t);
    }
}
// Nuevo interesado → modificar EstacionMeteo. No se pueden añadir/quitar en ejecución.
\`\`\`

**✅ Con Observer:** los interesados se suscriben; el sujeto solo conoce la interfaz.

\`\`\`java
interface Observador { void actualizar(double t); }

class EstacionMeteo {
    private double t;
    private final List<Observador> obs = new ArrayList<>();
    void suscribir(Observador o)   { obs.add(o); }
    void desuscribir(Observador o) { obs.remove(o); }
    void setTemperatura(double t) {
        this.t = t;
        for (Observador o : obs) o.actualizar(t);   // no sabe quiénes son ni cuántos
    }
}
class Pantalla implements Observador { public void actualizar(double t) { mostrar(t); } }

estacion.suscribir(new Pantalla());
estacion.suscribir(t -> System.out.println("Log: " + t));   // nuevo interesado sin tocar nada
\`\`\`

## Ficha del patrón

- **Clasificación**: de comportamiento, de objetos.
- **Intención**: *define una dependencia de uno a muchos entre objetos, de forma que cuando un objeto cambie de estado se notifique y se actualicen automáticamente todos los objetos que dependen de él.*
- **También conocido como**: *Dependents* (dependientes), *Publish-Subscribe* (publicar-suscribir).

<!--ej-->
**«Dependencia uno a muchos»:** un canal de YouTube y sus suscriptores.

\`\`\`java
canal.suscribir(ana);
canal.suscribir(luis);
canal.subirVideo("Patrón Observer");   // ana y luis reciben el aviso automáticamente
\`\`\`

## Motivación

Partir un sistema en objetos que colaboran obliga a **mantener la consistencia** entre objetos relacionados, pero **sin acoplarlos fuertemente** (eso reduciría su reutilización). Ejemplo: una hoja de cálculo, un gráfico de barras y uno de sectores muestran los mismos datos; si cambian, se actualizan todos, pero ninguno conoce a los otros.

Elementos clave: el **sujeto** (observado) y los **observadores**. El sujeto puede tener cualquier número de observadores; cuando cambia, **los notifica a todos** y cada uno consulta al sujeto para sincronizarse. El sujeto **publica** sin saber quién está suscrito.

<!--ej-->
**Sin Observer, el modelo conoce a todas sus vistas** (acoplamiento fuerte):

\`\`\`java
class DatosVentas {
    private HojaCalculo hoja; private GraficoBarras barras; private GraficoTarta tarta;
    void setVentas(double[] v) {
        ventas = v;
        hoja.refrescar(v); barras.refrescar(v); tarta.refrescar(v);   // añadir una vista = tocar esta clase
    }
}
\`\`\`

**Con Observer, solo conoce una interfaz:**

\`\`\`java
class DatosVentas {
    private List<Observer> observers = new ArrayList<>();
    void attach(Observer o) { observers.add(o); }
    void setVentas(double[] v) { ventas = v; notifyObservers(); }
    private void notifyObservers() { for (Observer o : observers) o.update(this); }
}
\`\`\`

## Aplicabilidad

- Una abstracción tiene **dos aspectos, uno dependiente del otro**: separarlos permite variarlos y reutilizarlos de forma independiente.
- Un cambio en un objeto obliga a cambiar otros **y no se sabe cuántos**.
- Un objeto debe **notificar a otros sin hacer suposiciones sobre quiénes son** (no queremos acoplarlos).

<!--ej-->
**«Un cambio obliga a cambiar otros y no se sabe cuántos»:**

\`\`\`java
Termostato t = new Termostato();
t.attach(new PantallaSalon());
t.attach(new AppMovil());
t.attach(new RegistroHistorico());   // mañana se añade otro sin tocar Termostato
t.setTemperatura(22.5);              // los tres se enteran
\`\`\`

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

<!--ej-->
\`\`\`java
interface Observer { void update(Subject s); }

abstract class Subject {
    private List<Observer> observers = new ArrayList<>();
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    protected void notifyObservers() { for (Observer o : observers) o.update(this); }
}

class ConcreteSubject extends Subject {
    private int state;
    public int getState() { return state; }
    public void setState(int s) { state = s; notifyObservers(); }
}

class ConcreteObserver implements Observer {
    private int observerState;
    public void update(Subject s) {
        observerState = ((ConcreteSubject) s).getState();   // se sincroniza con el sujeto
    }
}
\`\`\`

## Participantes

- **Subject**: conoce a sus observadores (cualquier número) y ofrece una interfaz para suscribirlos y darlos de baja.
- **Observer**: interfaz de actualización para los objetos que deben ser notificados.
- **ConcreteSubject**: guarda el estado que interesa a los observadores y los **notifica cuando cambia**.
- **ConcreteObserver**: implementa \`Observer\`, mantiene una referencia al sujeto y hace algo en respuesta a sus cambios (sincroniza su estado con el del sujeto).

Normalmente el sujeto pasa **datos de contexto** en la notificación, o **se pasa a sí mismo** para que el observador consulte lo que necesite.

<!--ej-->
\`\`\`java
interface Observer { void update(Reloj r); }              // Observer

class Reloj {                                             // Subject + ConcreteSubject (en la misma clase)
    private List<Observer> observers = new ArrayList<>();
    private int hora, minuto;
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    public void tic() { minuto++; …; for (Observer o : observers) o.update(this); }
    public int getHora() { return hora; }
    public int getMinuto() { return minuto; }
}

class RelojDigital implements Observer {                  // ConcreteObserver
    public void update(Reloj r) { System.out.printf("%02d:%02d%n", r.getHora(), r.getMinuto()); }
}
class RelojAnalogico implements Observer {                // ConcreteObserver
    public void update(Reloj r) { moverAgujas(r.getHora(), r.getMinuto()); }
}
\`\`\`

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

<!--ej-->
\`\`\`java
Reloj reloj = new Reloj();
reloj.attach(new RelojDigital());     // 1. se suscriben
reloj.attach(new RelojAnalogico());
reloj.tic();                          // 2. cambia el estado
// 3. tic() llama a update(this) en cada observador
// 4. cada observador pide lo que necesita: r.getHora(), r.getMinuto()
\`\`\`

## Consecuencias

- **Sujetos y observadores varían de forma independiente**: se reutilizan por separado y se pueden **añadir observadores sin tocar ninguna clase existente** (OCP).
- **Acoplamiento abstracto y mínimo**: el sujeto solo sabe que tiene una lista de objetos que cumplen la interfaz \`Observer\`; no conoce sus clases. Pueden estar en **capas distintas** o incluso en aplicaciones distintas.
- **Comunicación por difusión (*broadcast*)**: la notificación no tiene un destinatario concreto, va a todos los suscritos. Al sujeto no le importa cuántos hay ni de qué tipo; se pueden añadir y quitar en cualquier momento, y cada observador decide si procesa o ignora el aviso.
- **Actualizaciones inesperadas** (inconveniente): como los observadores no se conocen entre sí, no ven el coste total de cambiar el sujeto. Una operación aparentemente simple puede provocar una **cascada de actualizaciones** muy ineficiente.

<!--ej-->
**Actualizaciones inesperadas:** un observador que modifica el sujeto provoca una cascada.

\`\`\`java
class Normalizador implements Observer {
    public void update(Subject s) {
        Termostato t = (Termostato) s;
        if (t.getTemperatura() > 30) t.setTemperatura(30);   // ¡vuelve a notificar a todos!
    }
}
\`\`\`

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

<!--ej-->
**Push frente a pull:**

\`\`\`java
// PUSH: el sujeto manda los datos (decide qué necesitan los observadores)
interface ObservadorPush { void update(double temperatura, double humedad); }

// PULL: el sujeto solo avisa; cada observador pide lo que quiera
interface ObservadorPull { void update(EstacionMeteo origen); }
class Pantalla implements ObservadorPull {
    public void update(EstacionMeteo e) { mostrar(e.getTemperatura()); }   // solo pide lo que usa
}
\`\`\`

**Suscribirse solo a ciertos eventos:**

\`\`\`java
class Sujeto {
    private Map<String, List<Observer>> porEvento = new HashMap<>();
    void addObserver(Observer o, String evento) {
        porEvento.computeIfAbsent(evento, k -> new ArrayList<>()).add(o);
    }
    void notify(String evento) {
        for (Observer o : porEvento.getOrDefault(evento, List.of())) o.update(this);
    }
}
\`\`\`

**¿Quién llama a notify? Los clientes, para evitar notificaciones intermedias:**

\`\`\`java
documento.setTitulo("Nuevo");     // sin notificar
documento.setAutor("Ana");        // sin notificar
documento.notifyObservers();      // una sola notificación (si el cliente no se olvida)
\`\`\`

## Usos conocidos

### Modelo-Vista-Controlador

El ejemplo más conocido: el **modelo** es el sujeto y las **vistas** son observadores. El modelo notifica los cambios y cada vista le pide el estado para representarse.

<!--ej-->
\`\`\`java
class ContadorModel {                                   // modelo = sujeto
    private int valor;
    private List<ContadorView> vistas = new ArrayList<>();
    void addView(ContadorView v) { vistas.add(v); }
    void incrementar() { valor++; for (ContadorView v : vistas) v.modelChanged(this); }
    int getValor() { return valor; }
}
interface ContadorView { void modelChanged(ContadorModel m); }   // vistas = observadores

class EtiquetaView implements ContadorView {
    public void modelChanged(ContadorModel m) { label.setText("" + m.getValor()); }
}
class ControladorBoton {                                // controlador: cambia el modelo
    void botonPulsado() { modelo.incrementar(); }
}
\`\`\`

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

<!--ej-->
**El modelo de delegación desde el lado del cliente** (Swing):

\`\`\`java
JButton boton = new JButton("Guardar");                          // sujeto
boton.addActionListener(e -> guardar());                         // observador 1
boton.addActionListener(e -> System.out.println("Guardado"));    // observador 2
// Al pulsar, el botón llama a actionPerformed(e) en todos sus ActionListener
\`\`\`

**El sensor completo con oyentes propios:**

\`\`\`java
interface TemperatureListener { void temperatureChanged(TemperatureEvent e); }

class TemperatureSensor {
    private List<TemperatureListener> listeners = new ArrayList<>();
    public void addTemperatureListener(TemperatureListener l)    { listeners.add(l); }
    public void removeTemperatureListener(TemperatureListener l) { listeners.remove(l); }
    void nuevaLectura(double grados) {
        TemperatureEvent e = new TemperatureEvent(this, grados);
        for (TemperatureListener l : listeners) l.temperatureChanged(e);
    }
}
\`\`\`

## Patrones relacionados

- **Mediator**: un gestor de cambios intermedio puede encapsular actualizaciones complejas entre sujetos y observadores.
- **Singleton**: ese gestor puede ser único.
- **Adapter**: para que una clase existente haga de observador (el \`SecurityAdapter\`).

<!--ej-->
**Observer con Mediator (gestor de cambios):** los sujetos no notifican directamente; avisan al gestor, que decide a quién y en qué orden.

\`\`\`java
class ChangeManager {                                     // Mediator (a menudo Singleton)
    static final ChangeManager INSTANCIA = new ChangeManager();
    private Map<Subject, List<Observer>> registro = new HashMap<>();
    void registrar(Subject s, Observer o) { registro.computeIfAbsent(s, k -> new ArrayList<>()).add(o); }
    void notify(Subject s) {
        // puede evitar avisar dos veces al mismo observador, ordenar las actualizaciones…
        for (Observer o : registro.getOrDefault(s, List.of())) o.update(s);
    }
}
\`\`\`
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

<!--ej-->
**«Nuevas operaciones sin cambiar las clases»:**

\`\`\`java
Node programa = parser.parse("a = 3; print a;");
programa.accept(new TypeCheckingVisitor());   // operación 1
programa.accept(new PrettyPrintVisitor());    // operación 2
programa.accept(new ExecutionVisitor());      // operación 3: los nodos no han cambiado
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón (opción 1):** cada operación nueva se añade a **todas** las clases de la jerarquía.

\`\`\`java
interface Figura { double area(); String aXML(); String aJSON(); void exportarSVG(); /* … */ }
class Circulo    implements Figura { … todas … }
class Rectangulo implements Figura { … todas … }
// Operación nueva → tocar todas las figuras. Las figuras se llenan de cosas que no son suyas.
\`\`\`

**❌ Sin el patrón (opción 2):** la operación fuera, con \`instanceof\`.

\`\`\`java
class ExportadorXML {
    String exportar(Figura f) {
        if (f instanceof Circulo)         return "<circulo r='" + ((Circulo) f).r + "'/>";
        else if (f instanceof Rectangulo) return "<rect …/>";
        else throw new IllegalArgumentException();   // figura nueva olvidada → error en ejecución
    }
}
\`\`\`

**✅ Con Visitor:** cada figura solo sabe \`accept\`; cada operación es un visitante con un método por figura.

\`\`\`java
interface Visitante { void visitar(Circulo c); void visitar(Rectangulo r); }

interface Figura { void accept(Visitante v); }
class Circulo implements Figura {
    double r;
    public void accept(Visitante v) { v.visitar(this); }   // despacho doble
}
class Rectangulo implements Figura {
    public void accept(Visitante v) { v.visitar(this); }
}

class ExportadorXML implements Visitante {               // operación nueva = clase nueva
    public void visitar(Circulo c)    { System.out.println("<circulo r='" + c.r + "'/>"); }
    public void visitar(Rectangulo r) { System.out.println("<rect …/>"); }
}

for (Figura f : dibujo) f.accept(new ExportadorXML());   // sin instanceof
// Figura nueva → el compilador obliga a añadir su visitar() en todos los visitantes.
\`\`\`

## Motivación: el árbol sintáctico de un compilador

Un compilador representa el programa como un **AST**, con una clase por tipo de nodo (\`Program\`, \`Assignment\`, \`Print\`, \`Sum\`, \`Variable\`, \`IntegerLiteral\`). Sobre él hay que hacer muchas operaciones: **resaltado de sintaxis, análisis semántico, comprobación de tipos, generación de código**…

El enfoque OO típico (el del patrón **Interpreter**, el de la práctica de la máquina virtual) mete todas esas operaciones en cada nodo: \`typeChecking()\`, \`generateCode()\`, \`prettyPrint()\`. Problemas:

- **Mezcla responsabilidades** sin relación (viola el **SRP**): clases poco cohesivas.
- **Cada operación está esparcida** por todas las clases de nodos: difícil de entender y mantener.
- **Añadir una operación nueva** obliga a cambiar la interfaz raíz y **todas** las clases.

**Solución**: sacar cada operación de los nodos a una clase aparte, el **visitante**, con un método \`visit\` por tipo de nodo (\`PrettyPrintVisitor\`, \`CodeGenerationVisitor\`, \`TypeCheckingVisitor\`).

<!--ej-->
**Enfoque Interpreter: cada operación repartida por todos los nodos.**

\`\`\`java
abstract class Node {
    abstract void typeCheck();
    abstract String prettyPrint();
    abstract void generateCode();
    abstract Object execute();          // añadir otra operación = tocar TODAS las clases
}
class Sum extends Node {
    Node left, right;
    void typeCheck()        { … }
    String prettyPrint()    { return left.prettyPrint() + " + " + right.prettyPrint(); }
    void generateCode()     { … }
    Object execute()        { return (int) left.execute() + (int) right.execute(); }
}
\`\`\`

**Con Visitor: cada operación en su clase.**

\`\`\`java
class PrettyPrintVisitor implements Visitor {
    public String visit(Sum s)      { return s.left.accept(this) + " + " + s.right.accept(this); }
    public String visit(Variable v) { return v.name; }
    …
}
\`\`\`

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

<!--ej-->
**Por qué falla la sobrecarga:** se elige en compilación según el tipo **declarado**.

\`\`\`java
class Impresora {
    void imprimir(Figura f)     { System.out.println("figura genérica"); }
    void imprimir(Circulo c)    { System.out.println("círculo"); }
}

Figura f = new Circulo();
new Impresora().imprimir(f);   // imprime «figura genérica»: f está declarada como Figura
\`\`\`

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

<!--ej-->
**El ejemplo completo con despacho doble:**

\`\`\`java
interface Printer {
    void print(Rectangle r);
    void print(Circle c);
}
class LaserPrinter implements Printer {
    public void print(Rectangle r) { System.out.println("Láser: rectángulo"); }
    public void print(Circle c)    { System.out.println("Láser: círculo"); }
}
class InkjetPrinter implements Printer {
    public void print(Rectangle r) { System.out.println("Tinta: rectángulo"); }
    public void print(Circle c)    { System.out.println("Tinta: círculo"); }
}

interface Figure { void printIn(Printer p); }
class Rectangle implements Figure { public void printIn(Printer p) { p.print(this); } }  // this es Rectangle
class Circle    implements Figure { public void printIn(Printer p) { p.print(this); } }  // this es Circle

Printer impresora = new InkjetPrinter();
for (Figure f : List.of(new Rectangle(), new Circle()))
    f.printIn(impresora);   // Tinta: rectángulo / Tinta: círculo
\`\`\`

## Aplicabilidad

- Una estructura tiene objetos de **distintas clases** y queremos hacer operaciones que **dependen de su clase concreta**.
- Hay que hacer **muchas operaciones distintas y no relacionadas** sobre la estructura y no queremos «contaminar» sus clases. El visitante agrupa las operaciones relacionadas en una clase.
- **Las clases de la estructura casi nunca cambian, pero se añaden operaciones a menudo.** Si las clases cambian con frecuencia, mejor definir las operaciones en ellas (cambiar la estructura obliga a cambiar todos los visitantes).

<!--ej-->
**Estructura estable, operaciones que cambian a menudo:** un sistema de nóminas con pocos tipos de empleado y muchos informes.

\`\`\`java
interface Empleado { <R> R accept(EmpleadoVisitor<R> v); }
class Fijo     implements Empleado { public <R> R accept(EmpleadoVisitor<R> v) { return v.visit(this); } }
class Temporal implements Empleado { public <R> R accept(EmpleadoVisitor<R> v) { return v.visit(this); } }

interface EmpleadoVisitor<R> { R visit(Fijo f); R visit(Temporal t); }

class CalculoNomina   implements EmpleadoVisitor<Double> { … }
class InformeHacienda implements EmpleadoVisitor<String> { … }
class ExportarXML     implements EmpleadoVisitor<String> { … }   // nuevas operaciones, sin tocar Fijo ni Temporal
\`\`\`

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

<!--ej-->
\`\`\`java
interface Visitor {
    void visit(ConcreteElementA a);
    void visit(ConcreteElementB b);
}

interface Element { void accept(Visitor v); }

class ConcreteElementA implements Element {
    public void accept(Visitor v) { v.visit(this); }
    void operationA() { … }
}
class ConcreteElementB implements Element {
    public void accept(Visitor v) { v.visit(this); }
    void operationB() { … }
}

class ConcreteVisitor1 implements Visitor {
    public void visit(ConcreteElementA a) { a.operationA(); }
    public void visit(ConcreteElementB b) { b.operationB(); }
}
\`\`\`

**Versión genérica de las prácticas:**

\`\`\`java
interface Visitor { Object visit(Assignment a, Object param); Object visit(Variable v, Object param); }
interface Node    { Object accept(Visitor v, Object param); }
class Variable implements Node {
    public Object accept(Visitor v, Object param) { return v.visit(this, param); }
}
\`\`\`

## Participantes

- **Visitor**: declara un \`visit\` por cada clase de elemento concreto. Así el visitante accede al elemento por su interfaz particular.
- **ConcreteVisitor** (\`TypeCheckingVisitor\`, \`PrettyPrintVisitor\`): implementa cada \`visit\` (un fragmento del algoritmo por clase). Da el **contexto** del algoritmo y guarda el estado, a menudo acumulando resultados durante el recorrido.
- **Element** (\`Node\`): define \`accept(Visitor)\`.
- **ConcreteElement** (\`Assignment\`, \`Variable\`): implementa \`accept\` delegando en el \`visit\` del visitante y **pasándose a sí mismo**.
- **ObjectStructure** (\`Program\`): permite enumerar sus elementos (puede ser un Composite o una colección).

<!--ej-->
\`\`\`java
interface Visitor {                                           // Visitor
    void visit(Assignment a);
    void visit(Variable v);
}
class PrettyPrintVisitor implements Visitor {                 // ConcreteVisitor
    public void visit(Assignment a) { a.getVariable().accept(this); System.out.print(" = "); a.getExpr().accept(this); }
    public void visit(Variable v)   { System.out.print(v.getName()); }
}

interface Node { void accept(Visitor v); }                    // Element
class Variable implements Node {                              // ConcreteElement
    public void accept(Visitor v) { v.visit(this); }
}

class Program {                                               // ObjectStructure
    private List<Node> sentencias;
    void accept(Visitor v) { for (Node n : sentencias) n.accept(v); }
}
\`\`\`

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

<!--ej-->
**El intérprete de \`a = 3; print a;\` en código:**

\`\`\`java
class ExecutionVisitor implements Visitor {
    private Map<String, Integer> memoria = new HashMap<>();

    public Object visit(Program p, Object param) {
        for (Statement s : p.getStatements()) s.accept(this, null);
        return null;
    }
    public Object visit(Assignment a, Object param) {
        int valor = (Integer) a.getExpression().accept(this, null);
        memoria.put(a.getVariable().getName(), valor);
        return null;
    }
    public Object visit(Print p, Object param) {
        System.out.println(p.getExpression().accept(this, null));
        return null;
    }
    public Object visit(IntegerLiteral l, Object param) { return l.getValue(); }
    public Object visit(Variable v, Object param)       { return memoria.get(v.getName()); }
}
\`\`\`

## Consecuencias

| Ventajas | Inconvenientes |
|---|---|
| **Fácil añadir operaciones nuevas**: una clase visitante nueva, sin tocar los elementos. | **Difícil añadir nuevas clases de elementos**: cada \`ConcreteElement\` nuevo añade un \`visit\` abstracto al \`Visitor\` y su implementación en **todos** los visitantes. |
| **Agrupa las operaciones relacionadas y separa las que no lo están**: cada algoritmo en su visitante; elementos y algoritmos más simples. | Puede obligar a **romper la encapsulación**: los elementos deben exponer su estado para que el visitante trabaje. |
| **Puede visitar jerarquías distintas**: objetos sin clase o interfaz común (cosa que no se consigue simplemente iterando). | |
| **Seguridad de tipos**: si aparece un elemento nuevo, el compilador obliga a tratarlo en todos los visitantes (no se olvida ningún nodo, cosa que sí puede pasar con un recorrido recursivo típico). | |

> **La pregunta clave**: ¿qué es más probable que cambie, **los algoritmos** sobre la estructura o **las clases** de la estructura? Visitor deja el diseño **cerrado frente a nuevas operaciones** (OCP en ese eje). Eso no impide usarlo si ocasionalmente aparecen elementos nuevos.

<!--ej-->
**Añadir una operación: fácil.**

\`\`\`java
class ContarVariablesVisitor implements Visitor {   // clase nueva; los nodos no se tocan
    int total;
    public void visit(Variable v)   { total++; }
    public void visit(Assignment a) { a.getVariable().accept(this); a.getExpr().accept(this); }
}
\`\`\`

**Añadir un tipo de nodo: difícil, pero el compilador avisa.**

\`\`\`java
class Multiplicacion implements Node { public void accept(Visitor v) { v.visit(this); } }
interface Visitor { …; void visit(Multiplicacion m); }   // nuevo método en la interfaz
// → error de compilación en TODOS los visitantes hasta que lo implementen (no se olvida ninguno)
\`\`\`

## Implementación: despacho doble

Visitor añade operaciones a clases sin cambiarlas mediante el **despacho doble**: la operación que se ejecuta depende del tipo **de dos receptores** (el visitante y el elemento). Algunos lenguajes lo tienen de forma nativa (**CLOS**, multimétodos); ahí el patrón sigue siendo aplicable pero sobra el método \`accept\`.

<!--ej-->
\`\`\`java
Node n = new Variable("a");          // tipo declarado: Node
Visitor v = new PrettyPrintVisitor(); // tipo declarado: Visitor

n.accept(v);
// 1er despacho (enlace dinámico sobre n): se ejecuta Variable.accept
// dentro, v.visit(this): this es Variable en compilación → se elige visit(Variable)
// 2º despacho (enlace dinámico sobre v): se ejecuta PrettyPrintVisitor.visit(Variable)
\`\`\`

## Patrones relacionados

- **Composite**: el Visitor se usa para aplicar operaciones sobre una estructura Composite.
- **Interpreter**: el Visitor es otra forma de ejecutar un programa representado como árbol (lo que se hizo en la práctica de la máquina virtual).

<!--ej-->
**Visitor sobre un Composite:**

\`\`\`java
class Picture implements Graphic {
    private List<Graphic> hijos;
    public void accept(GraphicVisitor v) {
        v.visit(this);
        for (Graphic g : hijos) g.accept(v);   // el compuesto propaga la visita
    }
}
class AreaTotalVisitor implements GraphicVisitor {
    double total;
    public void visit(Circle c)  { total += c.area(); }
    public void visit(Picture p) { }            // nada: sus hijos ya se visitan
}
\`\`\`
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

<!--ej-->
**Por qué no basta con \`new\`:** la figura del usuario no es ninguna clase del programa.

\`\`\`java
// Tipos predefinidos: cada uno, una clase
Figure f = new Rectangle(p1, p2);

// Figura del usuario: «estrella roja con texto»; existe solo en ejecución
Group estrella = new Group();
estrella.add(new Polygon(puntosEstrella));
estrella.add(new Text("¡Nuevo!"));
estrella.setColor(Color.RED);
paleta.registrar("Estrella", estrella);     // se guarda como prototipo…

Figure otra = paleta.get("Estrella").clone();   // …y se crean más copiándola
\`\`\`

## Sin el patrón y con el patrón

**❌ Sin el patrón:** la herramienta de creación necesita saber qué clase crear (un \`if\` o una subclase por tipo).

\`\`\`java
class CreationTool {
    String tipo;
    Figure crear() {
        if (tipo.equals("rect"))         return new Rectangle();
        else if (tipo.equals("circulo")) return new Circle();
        else if (tipo.equals("estrella")) { /* ¿y las que define el usuario en ejecución? imposible */ }
        return null;
    }
}
// O bien RectangleTool, CircleTool…: una subclase de herramienta por cada tipo de figura.
\`\`\`

**✅ Con Prototype:** la herramienta guarda un objeto modelo y crea copiándolo.

\`\`\`java
class CreationTool {
    private final Figure prototipo;
    CreationTool(Figure p) { prototipo = p; }
    Figure crear() { return prototipo.clone(); }   // no sabe ni le importa la clase
}

new CreationTool(new Rectangle());

// Figura que el usuario se inventa en ejecución: NO es una clase, es un objeto montado con clases que ya existen
Group estrellaRoja = new Group();
estrellaRoja.add(new Polygon(puntosQueHaDibujado));
estrellaRoja.add(new Text("¡Nuevo!"));
estrellaRoja.setColor(Color.RED);
new CreationTool(estrellaRoja);                    // cada crear() devuelve otra estrella roja igual
\`\`\`

## Ficha del patrón

- **Clasificación**: de creación, de objetos.
- **Intención**: *especifica los tipos de objetos a crear usando una instancia prototípica, y crea nuevos objetos copiando dicho prototipo.*

<!--ej-->
**«Crear copiando una instancia prototípica»:**

\`\`\`java
Figure prototipo = new Circle(10, Color.BLUE);   // la instancia que sirve de modelo
Figure nueva1 = prototipo.clone();               // un círculo azul de radio 10
Figure nueva2 = prototipo.clone();               // otro, independiente del primero
\`\`\`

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

<!--ej-->
**Una sola clase de herramienta, configurada con distintos prototipos:**

\`\`\`java
class GraphicTool implements Tool {
    private Graphic prototype;
    GraphicTool(Graphic prototype) { this.prototype = prototype; }
    public void click(Point p) {
        Graphic g = prototype.clone();      // no sabe si es una nota, una clave o un pentagrama
        g.moveTo(p);
        partitura.add(g);
    }
}

paleta.add(new GraphicTool(new WholeNote()));   // redonda
paleta.add(new GraphicTool(new HalfNote()));    // blanca
paleta.add(new GraphicTool(new Staff()));       // pentagrama
// Con Factory Method harían falta WholeNoteTool, HalfNoteTool, StaffTool…
\`\`\`

## Aplicabilidad

Úsese cuando un sistema deba ser **independiente de cómo se crean, componen y representan sus productos** y además:

- Las clases a instanciar se **definen en ejecución** (las figuras de usuario).
- Para **evitar una jerarquía paralela de factorías** de productos (si esas clases no hacen falta por otros motivos).
- Las instancias de una clase solo pueden tener **unos pocos estados**: es más cómodo tener un prototipo de cada uno y clonarlo que instanciar y configurar cada vez.

<!--ej-->
**«Unos pocos estados»:** en vez de construir y configurar cada vez, se clona el que ya está configurado.

\`\`\`java
Enemigo orcoBase   = new Enemigo("Orco", 100, 15, Arma.HACHA);
Enemigo orcoJefe   = new Enemigo("Orco jefe", 300, 40, Arma.MAZA);

for (int i = 0; i < 20; i++) mapa.add(orcoBase.clone());   // 20 orcos normales
mapa.add(orcoJefe.clone());                                // y un jefe
\`\`\`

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

<!--ej-->
\`\`\`java
interface Prototype { Prototype clone(); }

class ConcretePrototype1 implements Prototype {
    private int dato;
    ConcretePrototype1(int d) { dato = d; }
    private ConcretePrototype1(ConcretePrototype1 otro) { dato = otro.dato; }   // constructor de copia
    public Prototype clone() { return new ConcretePrototype1(this); }
}

class Client {
    private Prototype prototype;
    Client(Prototype p) { prototype = p; }
    Prototype operation() { return prototype.clone(); }
}
\`\`\`

## Participantes

- **Prototype** (\`Graphic\`): declara la interfaz para clonarse.
- **ConcretePrototype** (\`Staff\`, \`WholeNote\`, \`HalfNote\`): implementa la clonación.
- **Client** (\`GraphicTool\`): crea objetos nuevos pidiéndole al prototipo que se clone.

**Colaboraciones**: el cliente le pide al prototipo que se clone.

<!--ej-->
\`\`\`java
interface Graphic { Graphic clone(); void draw(); }          // Prototype

class HalfNote implements Graphic {                           // ConcretePrototype
    private int duracion = 2;
    public Graphic clone() { HalfNote h = new HalfNote(); h.duracion = duracion; return h; }
    public void draw() { … }
}

class GraphicTool {                                           // Client
    private Graphic prototype;
    Graphic crear() { return prototype.clone(); }
}
\`\`\`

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

<!--ej-->
**Añadir un producto en ejecución = registrar un prototipo** (sin clases nuevas):

\`\`\`java
Map<String, Figure> prototipos = new HashMap<>();
prototipos.put("rectángulo", new Rectangle());
prototipos.put("círculo", new Circle());
prototipos.put("logo empresa", logoQueHaDibujadoElUsuario);   // nuevo «tipo» sin escribir código

Figure f = prototipos.get(elegido).clone();
\`\`\`

**El inconveniente: implementar bien \`clone\`.**

\`\`\`java
class Circle implements Figure {
    private Point centro;                 // objeto mutable
    public Figure clone() {
        Circle c = new Circle();
        c.centro = centro;                // ✘ copia superficial: los dos círculos comparten el centro
        c.centro = new Point(centro);     // ✔ copia profunda
        return c;
    }
}
\`\`\`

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

<!--ej-->
**Gestor de prototipos:**

\`\`\`java
class PrototypeManager {
    private Map<String, Figure> prototipos = new HashMap<>();
    void registrar(String clave, Figure p) { prototipos.put(clave, p); }
    void eliminar(String clave)            { prototipos.remove(clave); }
    Figure crear(String clave)             { return prototipos.get(clave).clone(); }
}
\`\`\`

**Inicializar el clon** después de copiarlo:

\`\`\`java
Figure f = prototipo.clone();
f.moveTo(puntoDelRaton);     // cada clon en su sitio
f.resize(ancho, alto);
\`\`\`

## Patrones relacionados

- **Factory Method**: Prototype y Factory Method son a menudo **alternativos**. Por eso un **Abstract Factory** se puede implementar con prototipos en vez de con *factory methods*.
- **Composite** y **Decorator**: los diseños que los usan mucho suelen beneficiarse de Prototype.
- **Command**: un comando que se copia antes de guardarlo en el historial actúa como prototipo.

<!--ej-->
**Abstract Factory implementada con prototipos:**

\`\`\`java
class PrototypeWidgetFactory implements WidgetFactory {
    private Window ventana; private ScrollBar barra;
    PrototypeWidgetFactory(Window v, ScrollBar b) { ventana = v; barra = b; }
    public Window createWindow()       { return ventana.clone(); }
    public ScrollBar createScrollBar() { return barra.clone(); }
}

// Una familia nueva = otros prototipos, sin crear una subclase de fábrica
WidgetFactory oscura = new PrototypeWidgetFactory(new DarkWindow(), new DarkScrollBar());
\`\`\`

## Para el examen de 2016: CreationTool sin condicionales

Te dan un \`CreationTool\` con un \`enum FigureType\` y un \`if/else\` que hace \`new Rectangle\`, \`new Circle\` o \`new Triangle\`. Dos soluciones:

- **Factory Method**: \`CreationTool\` abstracto con \`protected abstract Figure createFigure(Point, Point)\` llamado desde \`releasedOn\`; subclases \`RectangleCreationTool\`, \`CircleCreationTool\`, \`TriangleCreationTool\`.
- **Prototype**: un único \`CreationTool(Figure prototype)\` cuyo \`releasedOn\` hace \`prototype.clone()\`. **Sin subclases de herramienta**, y admite figuras definidas en ejecución.

La solución completa está en «Exámenes resueltos».

<!--ej-->
**El código de partida y las dos soluciones, resumidas:**

\`\`\`java
// Partida: lógica condicional
class CreationTool implements Tool {
    private FigureType tipo;
    public void releasedOn(Point a, Point b) {
        Figure f;
        if (tipo == FigureType.RECTANGLE)   f = new Rectangle(a, b);
        else if (tipo == FigureType.CIRCLE) f = new Circle(a, b);
        else                                f = new Triangle(a, b);
        drawing.add(f);
    }
}

// Factory Method
abstract class CreationTool implements Tool {
    public void releasedOn(Point a, Point b) { drawing.add(createFigure(a, b)); }
    protected abstract Figure createFigure(Point a, Point b);
}
class RectangleCreationTool extends CreationTool {
    protected Figure createFigure(Point a, Point b) { return new Rectangle(a, b); }
}

// Prototype
class CreationTool implements Tool {
    private Figure prototype;
    CreationTool(Figure p) { prototype = p; }
    public void releasedOn(Point a, Point b) {
        Figure f = prototype.clone();
        f.setBounds(a, b);
        drawing.add(f);
    }
}
\`\`\`
`
  },
  {
    id: "examenes-convocatoria",
    num: "✎",
    tema: "",
    titulo: "Exámenes por convocatoria",
    resumen: "Cada examen tal como se puso, ejercicio a ejercicio. La solución está plegada: intenta responder primero y ábrela después.",
    md: `Cada examen aparece **completo y en orden**. Para estudiar: lee el ejercicio, **respóndelo en papel** (diagrama, código y explicación, como en el examen) y solo entonces pulsa **«Ver solución»** para corregirte.

Las mismas soluciones están agrupadas por tipo de pregunta en el apunte **Exámenes resueltos**.

## Diciembre 2026

*Reconstruido de memoria justo después del examen: los enunciados exactos pueden variar un poco.*

### Ejercicio 1: Observer, intención y tipos

> Patrón **Observer**: ¿cuál es su intención? Explica los **tipos** (modelos) de actualización que existen, con sus ventajas e inconvenientes.

<details class="solucion"><summary>Ver solución</summary>

**Intención**: *definir una dependencia de uno a muchos entre objetos, de forma que cuando un objeto (el sujeto) cambie de estado, se notifique y se actualicen automáticamente todos los que dependen de él (los observadores).* El sujeto no conoce las clases concretas de sus observadores: solo la interfaz \`Observer\` (acoplamiento abstracto).

\`\`\`mermaid
classDiagram
  direction TB
  class Subject {
    <<abstract>>
    -observers: List~Observer~
    +attach(Observer)
    +detach(Observer)
    +notify()
  }
  class Observer {
    <<interface>>
    +update()
  }
  class ConcreteObserver {
    -subject: ConcreteSubject
    +update()
  }
  Subject o--> "*" Observer : observers
  Subject <|-- ConcreteSubject
  Observer <|.. ConcreteObserver
  ConcreteObserver --> ConcreteSubject : subject
  note for Subject "notify(): for (o : observers) o.update()"
\`\`\`

**Tipos de actualización**:

- **Push (empujar)**: el sujeto **envía los datos del cambio** en la notificación, los necesite el observador o no.

\`\`\`java
interface Observer { void update(double temperatura); }
// En el sujeto: for (Observer o : observers) o.update(temperatura);
class Pantalla implements Observer {
    public void update(double t) { mostrar(t); }          // el dato le llega
}
\`\`\`

- **Pull (tirar)**: el sujeto **solo avisa** de que ha cambiado y cada observador **pide** después lo que necesita.

\`\`\`java
interface Observer { void update(); }
// En el sujeto: for (Observer o : observers) o.update();
class Pantalla implements Observer {
    private final EstacionMeteo estacion;                  // conoce a su sujeto concreto
    public void update() { mostrar(estacion.getTemperatura()); }   // va a buscar el dato
}
\`\`\`

| | Push | Pull |
|---|---|---|
| Ventaja | El observador no necesita conocer al sujeto concreto | El sujeto no sabe qué necesita cada observador: interfaz genérica y más reutilizable |
| Inconveniente | El sujeto debe saber qué datos interesan; si cambian, cambia la signatura de \`update\` para todos | El observador depende del sujeto concreto y tiene que averiguar qué ha cambiado (puede ser ineficiente) |

Término medio frecuente: \`update(Subject s)\`, en el que el sujeto se pasa a sí mismo para que el observador sepa **quién** cambió y tire de lo que necesite. El diagrama del GoF usa **pull**; el modelo de eventos de Java (los *listeners*), **push**.

Otras cosas que se pueden mencionar: los observadores se pueden añadir y quitar en ejecución (\`attach\`/\`detach\`), y Observer cumple el principio abierto-cerrado (un observador nuevo no toca al sujeto). Como riesgo, las actualizaciones en cascada inesperadas.

</details>

### Ejercicio 2: polígonos y no polígonos, ¿tiene sentido el diagrama?

> ¿Tiene sentido el siguiente diagrama? Razona la respuesta con un ejemplo de código.

\`\`\`mermaid
classDiagram
  direction TB
  class Figura {
    <<interface>>
  }
  class Poligono {
    <<interface>>
  }
  class NoPoligono {
    <<interface>>
  }
  Figura <|-- Poligono
  Figura <|-- NoPoligono
  Poligono <|.. Triangulo
  Poligono <|.. Cuadrado
  NoPoligono <|.. Circulo
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

Es la misma pregunta que el «¿es correcto el diagrama?» de 2022 y 2023 (\`FiguraConVertice\` y \`FiguraSinVertice\`), con otros nombres.

**Respuesta: depende de los clientes.** Las interfaces nacen porque **un cliente necesita delegar responsabilidades**. Una jerarquía de interfaces **no debe surgir como mera clasificación** («las figuras se dividen en polígonos y no polígonos») ni por simetría. Cada interfaz debe tener **al menos un cliente** que la use.

- Si el único cliente es un \`Dibujo\` que trata todas las figuras igual, \`Poligono\` y \`NoPoligono\` **sobran**: basta con \`Figura\`.

\`\`\`java
class Dibujo {
    private List<Figura> figuras;
    void dibujar() { for (Figura f : figuras) f.dibujar(); }   // solo necesita Figura
}
\`\`\`

- \`Poligono\` **sí tendría sentido** si hay un cliente que trabaja **solo con polígonos** y usa algo que solo ellos tienen, por ejemplo sus vértices o lados:

\`\`\`java
interface Poligono extends Figura {
    List<Punto> getVertices();
    int getNumLados();
}

class HerramientaVertices {                      // cliente que justifica Poligono
    void moverVertice(Poligono p, int i, Punto destino) {
        p.getVertices().get(i).moverA(destino);
    }
}
\`\`\`

- Aun así, **\`NoPoligono\` no tiene sentido** salvo que algún cliente trabaje específicamente con «figuras que no son polígonos», lo que es raro: no aporta operaciones propias y solo existe por simetría. Sobra.

**Diseño razonable**: \`Figura\` (con lo que usa \`Dibujo\`) y, si hay un cliente que lo necesita, \`Poligono extends Figura\` con sus operaciones propias. \`Circulo\` implementa directamente \`Figura\`.

\`\`\`mermaid
classDiagram
  direction TB
  class Figura {
    <<interface>>
    +dibujar()
  }
  class Poligono {
    <<interface>>
    +getVertices() List~Punto~
  }
  Figura <|-- Poligono
  Poligono <|.. Triangulo
  Poligono <|.. Cuadrado
  Figura <|.. Circulo
  Dibujo --> "*" Figura
  HerramientaVertices ..> Poligono
\`\`\`

(Notación: una interfaz que **extiende** otra se dibuja con **generalización**, línea continua y triángulo; una clase que la **implementa**, con línea punteada.)

</details>

### Ejercicio 3: una factoría que funcione con Prototype

> Implementa una **factoría** que funcione con el patrón **Prototype**: escribe el código y el diagrama UML, y explica qué se consigue frente a una factoría que use \`new\`.

<details class="solucion"><summary>Ver solución</summary>

En lugar de hacer \`new\` de una clase concreta (con un \`if\` o una subclase por tipo), la factoría **guarda prototipos** y crea los objetos **clonándolos**.

\`\`\`java
public interface Figura {
    Figura clone();                      // operación clave de Prototype
    void dibujar();
}

public class Circulo implements Figura {
    private double radio; private Color color;
    public Circulo(double radio, Color color) { this.radio = radio; this.color = color; }
    public Circulo clone() { return new Circulo(radio, color); }   // copia de sí mismo
    public void dibujar() { … }
}

public class Grupo implements Figura {   // objeto compuesto: copia PROFUNDA
    private final List<Figura> hijos = new ArrayList<>();
    public void add(Figura f) { hijos.add(f); }
    public Grupo clone() {
        Grupo copia = new Grupo();
        for (Figura h : hijos) copia.add(h.clone());   // clona también los hijos
        return copia;
    }
    public void dibujar() { for (Figura h : hijos) h.dibujar(); }
}

// LA FACTORÍA: guarda un prototipo por cada tipo y crea clonando
public class FactoriaFiguras {
    private final Map<String, Figura> prototipos = new HashMap<>();

    public void registrar(String nombre, Figura prototipo) { prototipos.put(nombre, prototipo); }

    public Figura crear(String nombre) {
        Figura p = prototipos.get(nombre);
        if (p == null) throw new IllegalArgumentException(nombre);
        return p.clone();                 // ni new ni if: copia el modelo
    }
}

// Uso
FactoriaFiguras fabrica = new FactoriaFiguras();
fabrica.registrar("circuloRojo", new Circulo(1, Color.RED));
fabrica.registrar("cuadradoAzul", new Cuadrado(2, Color.BLUE));

Grupo casa = new Grupo();                 // un «tipo» creado en ejecución
casa.add(new Cuadrado(4, Color.WHITE));
casa.add(new Triangulo(4, Color.RED));
fabrica.registrar("casa", casa);

Figura f1 = fabrica.crear("circuloRojo");
Figura f2 = fabrica.crear("casa");       // una casa nueva, independiente de la original
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class FactoriaFiguras {
    -prototipos: Map~String, Figura~
    +registrar(String, Figura)
    +crear(String) Figura
  }
  class Figura {
    <<interface>>
    +clone() Figura
    +dibujar()
  }
  FactoriaFiguras o--> "*" Figura : prototipos
  Figura <|.. Circulo
  Figura <|.. Cuadrado
  Figura <|.. Grupo
  Grupo o--> "*" Figura : hijos
  note for FactoriaFiguras "crear(n): return prototipos.get(n).clone()"
\`\`\`

| Participante de Prototype | Clase |
|---|---|
| Prototype | \`Figura\` (declara \`clone()\`) |
| ConcretePrototype | \`Circulo\`, \`Cuadrado\`, \`Grupo\` |
| Client | \`FactoriaFiguras\` (pide a los prototipos que se clonen) |

**Qué se consigue frente a una factoría con \`new\`**:

- **Sin condicionales ni una clase concreta por tipo**: la factoría no nombra \`Circulo\` ni \`Cuadrado\`; solo conoce \`Figura\`.
- **Tipos nuevos en ejecución**: se registran objetos ya configurados (un círculo rojo, una casa hecha de figuras) sin escribir clases nuevas.
- **Sin jerarquía de fábricas**: con Factory Method o Abstract Factory haría falta una subclase de fábrica por producto o familia; aquí basta una clase.
- **Inconveniente**: todos los productos deben implementar \`clone()\` bien, con **copia profunda** si contienen otros objetos (como \`Grupo\`); si no, la copia compartiría los hijos con el original.

Variante equivalente, más parecida a Abstract Factory: una fábrica que recibe en el constructor un prototipo de cada producto (\`new FabricaPrototipos(new BotonMac(), new VentanaMac())\`) y cuyos métodos hacen \`return protoBoton.clone();\`.

</details>

## Mayo 2023

### Ejercicio 1 (3 puntos): facturas con cabeceras y pies

> Una tienda necesita imprimir facturas de las compras realizadas por los clientes. Ahora algunas facturas necesitan una cabecera y un pie. Necesitamos imprimir más de un tipo de cabecera o pie en una misma factura y su orden puede cambiar.
>
> - ¿Qué **dos patrones** solucionarían este problema? UML de cada uno con métodos, atributos, constructores…
> - **Diagrama de secuencia** de cada uno para el segundo ejemplo.
> - **Código** para crear y configurar un ticket para el segundo ejemplo.

Ejemplo de factura:

\`\`\`
HEADER 1
HEADER 2
SALES TICKET
FOOTER 1
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

#### Patrón 1: Decorator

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
public class Header2 extends TicketDecorator {      // otro TIPO de cabecera (otro contenido)
    public Header2(Ticket ticket) { super(ticket); }
    public void printTicket() { printHeader(); ticket.printTicket(); }
    private void printHeader() { System.out.println("HEADER 2"); }
}

public class Footer1 extends TicketDecorator {
    public Footer1(Ticket ticket) { super(ticket); }
    public void printTicket() { ticket.printTicket(); printFooter(); }
    private void printFooter() { System.out.println("FOOTER 1"); }
}

// Configurar el segundo ejemplo: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1
Ticket ticket = new Header1(new Header2(new Footer1(new SalesTicket())));
ticket.printTicket();
\`\`\`

**¿Por qué \`Header1\` y \`Header2\` y no una sola clase \`Header\`?** El enunciado dice que hay **varios tipos** de cabecera y de pie (\`HEADER 1\` y \`HEADER 2\` son cabeceras distintas, por ejemplo una con el logo y otra con una promoción). Cada tipo es un decorador concreto. Si las cabeceras **solo se diferenciasen en el texto**, también valdría una única clase con el texto como parámetro:

\`\`\`java
public class Header extends TicketDecorator {
    private final String texto;
    public Header(String texto, Ticket ticket) { super(ticket); this.texto = texto; }
    public void printTicket() { System.out.println(texto); ticket.printTicket(); }
}

Ticket ticket = new Header("HEADER 1", new Header("HEADER 2", new Footer("FOOTER 1", new SalesTicket())));
\`\`\`

En el examen es más seguro hacer **una clase por tipo**, porque así se ve que cada cabecera puede tener un comportamiento propio (no solo otro texto) y que añadir un tipo nuevo es añadir una clase (OCP).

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

#### Patrón 2: Strategy (una lista de estrategias para cabeceras y otra para pies)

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

</details>

### Ejercicio 2: patrón Adapter

> Patrón **Adapter**. Definición (propósito), diagrama UML de la versión de **clases** y de **objetos**, y consecuencias de aplicar una y otra (ventajas e inconvenientes).

<details class="solucion"><summary>Ver solución</summary>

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

<!--ej-->
**Las dos versiones en código, para acompañar al diagrama:**

\`\`\`java
interface Target { void request(); }
class Adaptee { public void specificRequest() { System.out.println("adaptado"); } }

// Versión de CLASES (herencia)
class ClassAdapter extends Adaptee implements Target {
    public void request() { specificRequest(); }
}

// Versión de OBJETOS (composición)
class ObjectAdapter implements Target {
    private final Adaptee adaptee;
    public ObjectAdapter(Adaptee adaptee) { this.adaptee = adaptee; }
    public void request() { adaptee.specificRequest(); }
}

// Uso
Target t1 = new ClassAdapter();
Target t2 = new ObjectAdapter(adapteeQueYaExistia);   // solo la de objetos envuelve uno existente
\`\`\`

</details>

### Ejercicio 3: ¿es correcto el diagrama?

> ¿Es correcto el diagrama? Razona la respuesta y pon un ejemplo de código que ilustre el razonamiento.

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

<details class="solucion"><summary>Ver solución</summary>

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

</details>

### Ejercicio 4: quitar la lógica condicional del reproductor

> ¿Cómo podríamos eliminar la lógica condicional que se encarga de elegir entre un tipo de reproductor y otro? ¿Qué patrón sería? ¿Cómo quedaría el código después de aplicar el patrón (las líneas en negrita)? Diagrama UML con la solución y correspondencia de participantes y métodos.

\`\`\`java
public class ListaDeReproduccion {
    private List<Elemento> elementos;
    public void reproducir() {
        for (Elemento elemento : elementos) {
            Reproductor reproductor;
            if (elemento instanceof Video)                  // ← líneas en negrita
                reproductor = new ReproductorDeVideo();     // ←
            else if (elemento instanceof Cancion)           // ←
                reproductor = new ReproductorDeAudio();     // ←
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Patrón: Factory Method**, en su variante de **jerarquías de clases paralelas** (como \`Figure.createManipulator()\`): cada elemento sabe qué reproductor le corresponde. El método de creación es **público** porque lo llama el cliente.

\`\`\`java
// Los productos: ya existían en el enunciado (son los que se creaban con new dentro del if)
public interface Reproductor {                         // Product
    void reproducir(Elemento elemento);
}
public class ReproductorDeVideo implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar imagen y sonido y mostrarlos */ }
}
public class ReproductorDeAudio implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar el sonido y reproducirlo */ }
}

// Los creadores: cada elemento sabe qué reproductor le corresponde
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

</details>

## Enero 2022

*Prácticamente el mismo examen que mayo de 2023, con otro orden. El enunciado del ejercicio 4 no se ve en la copia que tenemos; por el resto de convocatorias, es el del reproductor.*

### Ejercicio 1: ¿es correcto el diagrama?

> Explica si el diagrama es correcto o no. Razona tu respuesta.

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

<details class="solucion"><summary>Ver solución</summary>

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

</details>

### Ejercicio 2: tickets con varias cabeceras y pies

> Una tienda necesita imprimir tickets de las compras realizadas por los clientes. Cada ticket podrá tener **varias cabeceras y varios pies** y su orden puede variar, además del cuerpo del ticket en el que se lista la compra realizada. Realiza el diseño usando los **posibles patrones distintos** y para cada uno de ellos dibuja el UML y el diagrama de secuencia.

<details class="solucion"><summary>Ver solución</summary>

#### Patrón 1: Decorator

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
public class Header2 extends TicketDecorator {      // otro TIPO de cabecera (otro contenido)
    public Header2(Ticket ticket) { super(ticket); }
    public void printTicket() { printHeader(); ticket.printTicket(); }
    private void printHeader() { System.out.println("HEADER 2"); }
}

public class Footer1 extends TicketDecorator {
    public Footer1(Ticket ticket) { super(ticket); }
    public void printTicket() { ticket.printTicket(); printFooter(); }
    private void printFooter() { System.out.println("FOOTER 1"); }
}

// Configurar el segundo ejemplo: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1
Ticket ticket = new Header1(new Header2(new Footer1(new SalesTicket())));
ticket.printTicket();
\`\`\`

**¿Por qué \`Header1\` y \`Header2\` y no una sola clase \`Header\`?** El enunciado dice que hay **varios tipos** de cabecera y de pie (\`HEADER 1\` y \`HEADER 2\` son cabeceras distintas, por ejemplo una con el logo y otra con una promoción). Cada tipo es un decorador concreto. Si las cabeceras **solo se diferenciasen en el texto**, también valdría una única clase con el texto como parámetro:

\`\`\`java
public class Header extends TicketDecorator {
    private final String texto;
    public Header(String texto, Ticket ticket) { super(ticket); this.texto = texto; }
    public void printTicket() { System.out.println(texto); ticket.printTicket(); }
}

Ticket ticket = new Header("HEADER 1", new Header("HEADER 2", new Footer("FOOTER 1", new SalesTicket())));
\`\`\`

En el examen es más seguro hacer **una clase por tipo**, porque así se ve que cada cabecera puede tener un comportamiento propio (no solo otro texto) y que añadir un tipo nuevo es añadir una clase (OCP).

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

#### Patrón 2: Strategy (una lista de estrategias para cabeceras y otra para pies)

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

</details>

### Ejercicio 3: patrón Adapter

> Explica el patrón **Adapter**: cuál es su propósito, ventajas e inconvenientes, y dibuja su diagrama UML.

<details class="solucion"><summary>Ver solución</summary>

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

<!--ej-->
**Las dos versiones en código, para acompañar al diagrama:**

\`\`\`java
interface Target { void request(); }
class Adaptee { public void specificRequest() { System.out.println("adaptado"); } }

// Versión de CLASES (herencia)
class ClassAdapter extends Adaptee implements Target {
    public void request() { specificRequest(); }
}

// Versión de OBJETOS (composición)
class ObjectAdapter implements Target {
    private final Adaptee adaptee;
    public ObjectAdapter(Adaptee adaptee) { this.adaptee = adaptee; }
    public void request() { adaptee.specificRequest(); }
}

// Uso
Target t1 = new ClassAdapter();
Target t2 = new ObjectAdapter(adapteeQueYaExistia);   // solo la de objetos envuelve uno existente
\`\`\`

</details>

### Ejercicio 4: quitar la lógica condicional del reproductor (probable)

> (No se ve en la copia.) Probablemente: elimina la lógica condicional que elige el reproductor, di qué patrón es, cómo queda el código y el UML.

\`\`\`java
public class ListaDeReproduccion {
    private List<Elemento> elementos;
    public void reproducir() {
        for (Elemento elemento : elementos) {
            Reproductor reproductor;
            if (elemento instanceof Video)                  // ← líneas en negrita
                reproductor = new ReproductorDeVideo();     // ←
            else if (elemento instanceof Cancion)           // ←
                reproductor = new ReproductorDeAudio();     // ←
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Patrón: Factory Method**, en su variante de **jerarquías de clases paralelas** (como \`Figure.createManipulator()\`): cada elemento sabe qué reproductor le corresponde. El método de creación es **público** porque lo llama el cliente.

\`\`\`java
// Los productos: ya existían en el enunciado (son los que se creaban con new dentro del if)
public interface Reproductor {                         // Product
    void reproducir(Elemento elemento);
}
public class ReproductorDeVideo implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar imagen y sonido y mostrarlos */ }
}
public class ReproductorDeAudio implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar el sonido y reproducirlo */ }
}

// Los creadores: cada elemento sabe qué reproductor le corresponde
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

</details>

## Diciembre 2019

*Este enunciado lo tenemos solo resumido, de las notas de un alumno.*

### Ejercicio 1 (3 puntos): mapa con monumentos, fotos y restaurantes

> Plantea el problema del mapa con monumentos, fotos y restaurantes. Diseña un UML que solucione el problema, di el patrón y los participantes, escribe el código para que funcione en el \`main\` y di qué otras soluciones había y por qué no las escogiste.

<details class="solucion"><summary>Ver solución</summary>

**Patrón Adapter, versión de objetos.**

\`\`\`java
interface Marker {                                   // Target
    Coordenadas getPosicion();
    Icono getIcono();
    String getInfo();
}
class Map {                                          // Client
    private List<Marker> marcadores = new ArrayList<>();
    void add(Marker m) { marcadores.add(m); }
    void dibujar() { for (Marker m : marcadores) pintar(m.getPosicion(), m.getIcono()); }
}

// Adaptees: clases que ya existen, cada una con su propia interfaz
class Monument   { Coordenadas getCoordenadas() {…} String getNombre() {…} }
class Photo      { double getLatitud() {…} double getLongitud() {…} Imagen getMiniatura() {…} }
class Restaurant { String getDireccion() {…} String getNombre() {…} }

// Adapters
class MonumentMarker implements Marker {
    private final Monument monumento;
    MonumentMarker(Monument m) { monumento = m; }
    public Coordenadas getPosicion() { return monumento.getCoordenadas(); }
    public Icono getIcono() { return Icono.MONUMENTO; }
    public String getInfo() { return monumento.getNombre(); }
}
class PhotoMarker implements Marker {
    private final Photo foto;
    PhotoMarker(Photo f) { foto = f; }
    public Coordenadas getPosicion() { return new Coordenadas(foto.getLatitud(), foto.getLongitud()); }
    public Icono getIcono() { return new Icono(foto.getMiniatura()); }
    public String getInfo() { return "Foto"; }
}
class RestaurantMarker implements Marker {
    private final Restaurant restaurante;
    RestaurantMarker(Restaurant r) { restaurante = r; }
    public Coordenadas getPosicion() { return Geocoder.buscar(restaurante.getDireccion()); }  // más trabajo de adaptación
    public Icono getIcono() { return Icono.RESTAURANTE; }
    public String getInfo() { return restaurante.getNombre(); }
}

// main
Monument colosseum = new Monument(...);
map.add(new MonumentMarker(colosseum));       // envuelve un objeto que ya existía
map.add(new PhotoMarker(foto));
map.add(new RestaurantMarker(restaurante));
map.dibujar();
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Marker {
    <<interface>>
    +getPosicion()
    +getIcono()
    +getInfo()
  }
  Map --> "*" Marker
  Marker <|.. MonumentMarker
  Marker <|.. PhotoMarker
  Marker <|.. RestaurantMarker
  MonumentMarker --> Monument : monumento
  PhotoMarker --> Photo : foto
  RestaurantMarker --> Restaurant : restaurante
\`\`\`

| Participante | En el ejercicio |
|---|---|
| Target | \`Marker\` |
| Client | \`Map\` |
| Adaptee | \`Monument\`, \`Photo\`, \`Restaurant\` |
| Adapter | \`MonumentMarker\`, \`PhotoMarker\`, \`RestaurantMarker\` |

**Otras soluciones y por qué no**:

1. **Que \`Monument\`, \`Photo\` y \`Restaurant\` implementen \`Marker\`**: no siempre se puede (son de otras librerías) y mezclaría lógica del mapa en clases que no tienen nada que ver (SRP).
2. **Que \`Map\` distinga con \`instanceof\`**: lógica condicional que hay que tocar con cada tipo nuevo (OCP) y \`Map\` acoplado a todas esas clases.
3. **Adapter de clases** (\`MonumentMarker extends Monument implements Marker\`): no puede envolver objetos que ya existen (habría que cambiar los \`new\`) y solo adapta una clase concreta, no sus subclases.

</details>

### Ejercicio 2 (3 puntos): Abstract Factory y Prototype

> Pon un ejemplo de **Abstract Factory**, dibuja el UML y di qué resuelve. Vuelve a hacerlo todo pero aplicando **Prototype**.

<details class="solucion"><summary>Ver solución</summary>

**Ejemplo**: una interfaz gráfica que puede tener aspecto de Windows o de Mac. Todos los elementos de una pantalla deben ser de la **misma familia**.

\`\`\`java
interface Boton   { void pintar(); }                      // AbstractProduct
interface Ventana { void abrir(); }
class BotonWindows implements Boton { … }   class BotonMac implements Boton { … }       // ConcreteProduct
class VentanaWindows implements Ventana { … } class VentanaMac implements Ventana { … }

interface FabricaGUI { Boton crearBoton(); Ventana crearVentana(); }   // AbstractFactory
class FabricaWindows implements FabricaGUI {                           // ConcreteFactory
    public Boton crearBoton()     { return new BotonWindows(); }
    public Ventana crearVentana() { return new VentanaWindows(); }
}
class FabricaMac implements FabricaGUI {
    public Boton crearBoton()     { return new BotonMac(); }
    public Ventana crearVentana() { return new VentanaMac(); }
}

class Formulario {                                                     // Client
    private final FabricaGUI fabrica;
    Formulario(FabricaGUI f) { fabrica = f; }
    void construir() { Ventana v = fabrica.crearVentana(); Boton b = fabrica.crearBoton(); … }
}
new Formulario(new FabricaMac()).construir();
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class FabricaGUI {
    <<interface>>
    +crearBoton() Boton
    +crearVentana() Ventana
  }
  class Boton {
    <<interface>>
  }
  class Ventana {
    <<interface>>
  }
  Formulario --> FabricaGUI
  Formulario --> Boton
  Formulario --> Ventana
  FabricaGUI <|.. FabricaWindows
  FabricaGUI <|.. FabricaMac
  Boton <|.. BotonWindows
  Boton <|.. BotonMac
  Ventana <|.. VentanaWindows
  Ventana <|.. VentanaMac
  FabricaWindows ..> BotonWindows : crea
  FabricaWindows ..> VentanaWindows : crea
  FabricaMac ..> BotonMac : crea
  FabricaMac ..> VentanaMac : crea
\`\`\`

**Qué resuelve**: crear **familias de objetos relacionados** sin especificar sus clases concretas. El cliente solo ve interfaces, se **garantiza la consistencia** (no se mezcla un botón de Windows con una ventana de Mac) y cambiar de familia es cambiar un objeto. Pega: añadir un **tipo de producto** nuevo (una \`Casilla\`) obliga a cambiar \`FabricaGUI\` y todas sus implementaciones.

**Con Prototype**: una sola fábrica, configurada con un **prototipo** de cada producto, que crea clonando.

\`\`\`java
class FabricaPrototipos implements FabricaGUI {
    private final Boton protoBoton; private final Ventana protoVentana;
    FabricaPrototipos(Boton b, Ventana v) { protoBoton = b; protoVentana = v; }
    public Boton crearBoton()     { return protoBoton.clone(); }
    public Ventana crearVentana() { return protoVentana.clone(); }
}

FabricaGUI mac   = new FabricaPrototipos(new BotonMac(), new VentanaMac());
FabricaGUI mixta = new FabricaPrototipos(new BotonMac(), new VentanaOscura());   // familia nueva sin crear clases
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Boton {
    <<interface>>
    +clone() Boton
  }
  class Ventana {
    <<interface>>
    +clone() Ventana
  }
  FabricaPrototipos --> Boton : protoBoton
  FabricaPrototipos --> Ventana : protoVentana
  Boton <|.. BotonWindows
  Boton <|.. BotonMac
  Ventana <|.. VentanaWindows
  Ventana <|.. VentanaMac
  note for FabricaPrototipos "crearBoton(): return protoBoton.clone()"
\`\`\`

**Qué cambia**: ya no hace falta **una subclase de fábrica por familia**; las familias se forman combinando prototipos, incluso **en tiempo de ejecución**, y un prototipo puede estar ya configurado (color, tamaño…) para que sus copias salgan así. Pega: todos los productos deben implementar \`clone()\` bien (copia profunda si tienen referencias).

</details>

### Ejercicio 3 (2,5 puntos): un problema para Strategy

> Pon un ejemplo de problema que se beneficiaría de **Strategy** (con código), dibuja el UML y di qué resuelve.

<details class="solucion"><summary>Ver solución</summary>

**Escenario**: un navegador que calcula rutas en coche, andando o en autobús.

**Antes**:

\`\`\`java
class Navegador {
    enum Modo { COCHE, ANDANDO, BUS }
    private Modo modo;
    Ruta calcularRuta(Punto a, Punto b) {
        if (modo == Modo.COCHE)        { /* por carreteras */ }
        else if (modo == Modo.ANDANDO) { /* por aceras */ }
        else                           { /* por líneas de bus */ }
    }
}
\`\`\`

**Después**:

\`\`\`java
interface EstrategiaRuta { Ruta calcular(Punto a, Punto b); }               // Strategy

class RutaCoche   implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }  // ConcreteStrategy
class RutaAndando implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }
class RutaBus     implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }

class Navegador {                                                           // Context
    private EstrategiaRuta estrategia;
    void setEstrategia(EstrategiaRuta e) { estrategia = e; }
    Ruta calcularRuta(Punto a, Punto b) { return estrategia.calcular(a, b); }   // sin if
}

// Cliente
navegador.setEstrategia(new RutaAndando());
navegador.calcularRuta(casa, trabajo);
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Navegador {
    -estrategia: EstrategiaRuta
    +setEstrategia(EstrategiaRuta)
    +calcularRuta(a, b)
  }
  class EstrategiaRuta {
    <<interface>>
    +calcular(a, b) Ruta
  }
  Navegador o--> EstrategiaRuta : estrategia
  EstrategiaRuta <|.. RutaCoche
  EstrategiaRuta <|.. RutaAndando
  EstrategiaRuta <|.. RutaBus
  note for Navegador "Context"
  note for EstrategiaRuta "Strategy"
\`\`\`

**Ventajas frente a la herencia estática** (subclases \`NavegadorCoche\`, \`NavegadorAndando\`… que redefinen \`calcularRuta\`):

- **Cambio en tiempo de ejecución**: con herencia, el algoritmo queda fijado al crear el objeto; con Strategy basta un \`setEstrategia\`.
- **Sin explosión de subclases**: si varían dos cosas (la ruta y, por ejemplo, la forma de dar las indicaciones), con herencia hace falta una subclase por combinación; con Strategy, dos estrategias independientes.
- **Separa el algoritmo del contexto** (SRP), que además puede reutilizarse en otros contextos.
- **Composición frente a herencia**, y **OCP**: un modo nuevo es una clase nueva.
- Pegas: el cliente debe conocer las estrategias para elegir, y hay más objetos.

</details>

### Ejercicio 4 (1,5 puntos): principio abierto-cerrado

> Define el principio **abierto-cerrado** y pon un ejemplo. Di un patrón que lo ejemplifique y por qué.

<details class="solucion"><summary>Ver solución</summary>

**Definición** (Bertrand Meyer): *las entidades software (clases, módulos, funciones…) deben estar abiertas a la extensión y cerradas a la modificación*. Se debe poder añadir comportamiento nuevo **sin cambiar el código que ya funciona**. La clave es depender de **abstracciones** y usar el **enlace dinámico**.

\`\`\`java
// ❌ No lo cumple: cada figura nueva obliga a modificar Dibujo
class Dibujo {
    void dibujar() {
        for (Object f : figuras) {
            if (f instanceof Circulo)         dibujarCirculo((Circulo) f);
            else if (f instanceof Rectangulo) dibujarRectangulo((Rectangulo) f);
        }
    }
}

// ✅ Lo cumple: añadir un Triangulo es crear una clase; Dibujo no se toca
interface Figura { void dibujar(); }
class Triangulo implements Figura { public void dibujar() { … } }
class Dibujo {
    void dibujar() { for (Figura f : figuras) f.dibujar(); }
}
\`\`\`

**Un patrón que lo ejemplifica**: **Strategy**. El contexto depende solo de la interfaz \`Strategy\`, así que un algoritmo nuevo es una \`ConcreteStrategy\` nueva sin tocar el contexto. También valen Decorator (funcionalidad nueva con decoradores nuevos), Observer (observadores nuevos sin tocar el sujeto) o Visitor (operaciones nuevas sin tocar los elementos).

</details>

## Diciembre 2018

### Ejercicio 1: Strategy elimina condicionales

> Una de las consecuencias del patrón Strategy es eliminar sentencias condicionales. Pon un ejemplo de escenario de uso, el diagrama UML después de aplicar el patrón identificando cada uno de sus componentes y un ejemplo de código antes y después de aplicarlo. Ventajas de aplicarlo frente a la herencia estática mediante polimorfismo.

<details class="solucion"><summary>Ver solución</summary>

**Escenario**: un navegador que calcula rutas en coche, andando o en autobús.

**Antes**:

\`\`\`java
class Navegador {
    enum Modo { COCHE, ANDANDO, BUS }
    private Modo modo;
    Ruta calcularRuta(Punto a, Punto b) {
        if (modo == Modo.COCHE)        { /* por carreteras */ }
        else if (modo == Modo.ANDANDO) { /* por aceras */ }
        else                           { /* por líneas de bus */ }
    }
}
\`\`\`

**Después**:

\`\`\`java
interface EstrategiaRuta { Ruta calcular(Punto a, Punto b); }               // Strategy

class RutaCoche   implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }  // ConcreteStrategy
class RutaAndando implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }
class RutaBus     implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }

class Navegador {                                                           // Context
    private EstrategiaRuta estrategia;
    void setEstrategia(EstrategiaRuta e) { estrategia = e; }
    Ruta calcularRuta(Punto a, Punto b) { return estrategia.calcular(a, b); }   // sin if
}

// Cliente
navegador.setEstrategia(new RutaAndando());
navegador.calcularRuta(casa, trabajo);
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Navegador {
    -estrategia: EstrategiaRuta
    +setEstrategia(EstrategiaRuta)
    +calcularRuta(a, b)
  }
  class EstrategiaRuta {
    <<interface>>
    +calcular(a, b) Ruta
  }
  Navegador o--> EstrategiaRuta : estrategia
  EstrategiaRuta <|.. RutaCoche
  EstrategiaRuta <|.. RutaAndando
  EstrategiaRuta <|.. RutaBus
  note for Navegador "Context"
  note for EstrategiaRuta "Strategy"
\`\`\`

**Ventajas frente a la herencia estática** (subclases \`NavegadorCoche\`, \`NavegadorAndando\`… que redefinen \`calcularRuta\`):

- **Cambio en tiempo de ejecución**: con herencia, el algoritmo queda fijado al crear el objeto; con Strategy basta un \`setEstrategia\`.
- **Sin explosión de subclases**: si varían dos cosas (la ruta y, por ejemplo, la forma de dar las indicaciones), con herencia hace falta una subclase por combinación; con Strategy, dos estrategias independientes.
- **Separa el algoritmo del contexto** (SRP), que además puede reutilizarse en otros contextos.
- **Composición frente a herencia**, y **OCP**: un modo nuevo es una clase nueva.
- Pegas: el cliente debe conocer las estrategias para elegir, y hay más objetos.

</details>

### Ejercicio 2: Decorator frente a Strategy y frente a Composite

> Diferencias entre el patrón **Decorator** y **Strategy**. Representa un diagrama de clases en tiempo de ejecución (de objetos) para ambos patrones.
>
> Diferencias entre el patrón **Decorator** y **Composite**. Representa un diagrama UML identificando los participantes de cada patrón.

<details class="solucion"><summary>Ver solución</summary>

| | Decorator | Strategy | State |
|---|---|---|---|
| Qué hace | **Añade** responsabilidades | **Cambia** cómo se hace algo | Cambia el comportamiento **según el estado** |
| Metáfora | La piel | Las tripas | — |
| ¿El objeto lo sabe? | No: el componente no conoce a sus decoradores | Sí: el contexto guarda su estrategia | Sí: el contexto guarda su estado |
| ¿Quién lo elige? | Quien construye la cadena | El cliente | Los propios estados (transiciones) |
| Varios a la vez | Cadena: cada uno conoce al siguiente | Lista: el contexto las recorre | Uno cada vez |

**Diagramas de objetos en tiempo de ejecución** (lo que pedía 2018):

\`\`\`mermaid
classDiagram
  direction LR
  class cliente["cliente"]
  class h1[":Header1"]
  class h2[":Header2"]
  class f1[":Footer1"]
  class st[":SalesTicket"]
  cliente --> h1 : ticket
  h1 --> h2 : ticket
  h2 --> f1 : ticket
  f1 --> st : ticket
  note for h1 "Decorator: una cadena; cada uno apunta al siguiente"
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class ctx[":Navegador"]
  class est[":RutaAndando"]
  ctx --> est : estrategia
  note for ctx "Strategy: el contexto apunta a su estrategia, y esta no apunta a nadie"
\`\`\`

\`\`\`java
// Decorator: se construye desde fuera; el ticket no sabe nada
Ticket t = new Header1(new Header2(new Footer1(new SalesTicket())));

// Strategy: el contexto conoce su estrategia
navegador.setEstrategia(new RutaAndando());

// State: el cliente no elige; cambia solo
conexion.abrir();   // dentro: Cerrada → setEstado(new Abierta())
\`\`\`

#### Decorator frente a Composite

Los dos son **recursivos**: una clase implementa la interfaz \`Component\` y a la vez guarda referencias a otros \`Component\`. La diferencia:

| | Decorator | Composite |
|---|---|---|
| Propósito | **Añadir responsabilidades** | Representar un **todo-parte** y tratarlo de forma uniforme |
| Cuántos envuelve | **Uno** | **Muchos** (lista de hijos) |
| Qué hace la operación | Algo propio antes o después de delegar | Aplicarla a todos los hijos |
| Se centra en | La funcionalidad | La representación (árbol) |

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  Component <|.. ConcreteComponent
  Component <|.. Decorator
  Decorator o--> Component : component
  Decorator <|-- ConcreteDecoratorA
  Decorator <|-- ConcreteDecoratorB
  note for Decorator "DECORATOR: operation() { component.operation(); }"
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  class Composite {
    -hijos: List~Component~
    +operation()
    +add(Component)
    +remove(Component)
  }
  Client --> Component
  Component <|.. Leaf
  Component <|.. Composite
  Composite o--> "*" Component : hijos
  note for Composite "COMPOSITE: operation() { for (c : hijos) c.operation(); }"
\`\`\`

\`\`\`java
// Decorator: UNO
class Borde implements Figura { private Figura f; public void dibujar() { f.dibujar(); dibujarBorde(); } }
// Composite: MUCHOS
class Grupo implements Figura { private List<Figura> hijos; public void dibujar() { for (Figura f : hijos) f.dibujar(); } }

// Y se combinan: un borde alrededor de un grupo
Figura g = new Borde(new Grupo(List.of(new Circulo(), new Rectangulo())));
\`\`\`

</details>

### Ejercicio 3: quitar la lógica condicional del reproductor

> Tenemos un reproductor para cada tipo de elemento multimedia: canciones y vídeos. Aplica un patrón para eliminar las sentencias condicionales. Identifica el patrón aplicado, su estructura y componentes, y cómo quedaría el código al eliminar las sentencias condicionales.

\`\`\`java
public class ListaDeReproduccion {
    private List<Elemento> elementos;
    public void reproducir() {
        for (Elemento elemento : elementos) {
            Reproductor reproductor;
            if (elemento instanceof Video)                  // ← líneas en negrita
                reproductor = new ReproductorDeVideo();     // ←
            else if (elemento instanceof Cancion)           // ←
                reproductor = new ReproductorDeAudio();     // ←
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Patrón: Factory Method**, en su variante de **jerarquías de clases paralelas** (como \`Figure.createManipulator()\`): cada elemento sabe qué reproductor le corresponde. El método de creación es **público** porque lo llama el cliente.

\`\`\`java
// Los productos: ya existían en el enunciado (son los que se creaban con new dentro del if)
public interface Reproductor {                         // Product
    void reproducir(Elemento elemento);
}
public class ReproductorDeVideo implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar imagen y sonido y mostrarlos */ }
}
public class ReproductorDeAudio implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar el sonido y reproducirlo */ }
}

// Los creadores: cada elemento sabe qué reproductor le corresponde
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

</details>

### Ejercicio 4: DIP con el botón y la lámpara

> Define el principio de **inversión de dependencias**. Aplícalo para mejorar el siguiente diseño, en el que un botón permite encender o apagar una lámpara (representa cómo quedaría el diagrama de clases tras aplicarlo). ¿Qué se ha logrado?

\`\`\`mermaid
classDiagram
  direction LR
  class Button {
    +poll()
  }
  class Lamp {
    +turnOn()
    +turnOff()
  }
  Button ..> Lamp
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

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

</details>

### Ejercicio 5: interfaces y clases abstractas

> **Interfaces y clases abstractas**. Para qué se usan, su posición en la jerarquía e importancia de sus cambios.

<details class="solucion"><summary>Ver solución</summary>

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en que se originan** | Extracción de responsabilidades: un cliente necesita delegar. | Facilitar nuevas implementaciones / no repetir código. |
| **Creador** | Analista / diseñador. | Programador. |
| **¿Raíz?** | Sí. | No. |
| **Importancia** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. | Comodidad (un mero «cortar y pegar»). |
| **Operaciones** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales. |
| **Importancia de los cambios** | Alta: es un contrato que afecta a varios programadores. | Baja: la interfaz hace de cortafuegos. |

<!--ej-->
**La tabla, fila a fila, en un ejemplo:**

\`\`\`java
// Interfaz: nace porque Reproductor necesita delegar «reproducir». Es la raíz.
interface Reproducible { void reproducir(); }
class Reproductor { void play(Reproducible r) { r.reproducir(); } }

// Clase abstracta: la crea el programador para no repetir código; cuelga de la interfaz,
// implementa reproducir() y añade una implementación parcial (protected abstract).
abstract class AbstractCancion implements Reproducible {
    public void reproducir() { abrirAudio(); decodificar(); cerrarAudio(); }
    protected abstract void decodificar();
    private void abrirAudio() { … }
    private void cerrarAudio() { … }
}
class CancionMP3 extends AbstractCancion { protected void decodificar() { … } }
\`\`\`

</details>

## Diciembre 2017

### Ejercicio 1: tabla interfaces y clases abstractas

> Rellena la siguiente tabla:

| | Interfaces | Clases abstractas |
|---|---|---|
| Situación en la que se originan | | |
| Creador | | |
| Raíz de la jerarquía | | |
| Importancia | | |
| Operaciones | | |
| Impacto de los cambios | | |

<details class="solucion"><summary>Ver solución</summary>

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en que se originan** | Extracción de responsabilidades: un cliente necesita delegar. | Facilitar nuevas implementaciones / no repetir código. |
| **Creador** | Analista / diseñador. | Programador. |
| **¿Raíz?** | Sí. | No. |
| **Importancia** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. | Comodidad (un mero «cortar y pegar»). |
| **Operaciones** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales. |
| **Importancia de los cambios** | Alta: es un contrato que afecta a varios programadores. | Baja: la interfaz hace de cortafuegos. |

<!--ej-->
**La tabla, fila a fila, en un ejemplo:**

\`\`\`java
// Interfaz: nace porque Reproductor necesita delegar «reproducir». Es la raíz.
interface Reproducible { void reproducir(); }
class Reproductor { void play(Reproducible r) { r.reproducir(); } }

// Clase abstracta: la crea el programador para no repetir código; cuelga de la interfaz,
// implementa reproducir() y añade una implementación parcial (protected abstract).
abstract class AbstractCancion implements Reproducible {
    public void reproducir() { abrirAudio(); decodificar(); cerrarAudio(); }
    protected abstract void decodificar();
    private void abrirAudio() { … }
    private void cerrarAudio() { … }
}
class CancionMP3 extends AbstractCancion { protected void decodificar() { … } }
\`\`\`

</details>

### Ejercicio 2: DIP

> Define el principio de **dependencia de inversión** y pon un ejemplo de él.

<details class="solucion"><summary>Ver solución</summary>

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

</details>

### Ejercicio 3: Decorator frente a Strategy y State

> **Decorator**. Diferencias entre el Decorator y el Strategy y el State.

<details class="solucion"><summary>Ver solución</summary>

| | Decorator | Strategy | State |
|---|---|---|---|
| Qué hace | **Añade** responsabilidades | **Cambia** cómo se hace algo | Cambia el comportamiento **según el estado** |
| Metáfora | La piel | Las tripas | — |
| ¿El objeto lo sabe? | No: el componente no conoce a sus decoradores | Sí: el contexto guarda su estrategia | Sí: el contexto guarda su estado |
| ¿Quién lo elige? | Quien construye la cadena | El cliente | Los propios estados (transiciones) |
| Varios a la vez | Cadena: cada uno conoce al siguiente | Lista: el contexto las recorre | Uno cada vez |

**Diagramas de objetos en tiempo de ejecución** (lo que pedía 2018):

\`\`\`mermaid
classDiagram
  direction LR
  class cliente["cliente"]
  class h1[":Header1"]
  class h2[":Header2"]
  class f1[":Footer1"]
  class st[":SalesTicket"]
  cliente --> h1 : ticket
  h1 --> h2 : ticket
  h2 --> f1 : ticket
  f1 --> st : ticket
  note for h1 "Decorator: una cadena; cada uno apunta al siguiente"
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class ctx[":Navegador"]
  class est[":RutaAndando"]
  ctx --> est : estrategia
  note for ctx "Strategy: el contexto apunta a su estrategia, y esta no apunta a nadie"
\`\`\`

\`\`\`java
// Decorator: se construye desde fuera; el ticket no sabe nada
Ticket t = new Header1(new Header2(new Footer1(new SalesTicket())));

// Strategy: el contexto conoce su estrategia
navegador.setEstrategia(new RutaAndando());

// State: el cliente no elige; cambia solo
conexion.abrir();   // dentro: Cerrada → setEstado(new Abierta())
\`\`\`

</details>

### Ejercicio 4: práctica Ball Game

> Práctica **Ball Game**. Propón dos soluciones con dos patrones distintos, dibuja el diagrama, explica qué ventajas tiene un patrón frente al otro y escribe cómo quedaría la clase \`BallGame\` en ambos casos.

<details class="solucion"><summary>Ver solución</summary>

Sin resolver: depende del enunciado de la práctica *Ball Game*, que no tenemos. Si lo consigues, se puede añadir.

</details>

## Diciembre 2016

### Pregunta 1 (1,5 puntos): tabla interfaces y clases abstractas

> En las hojas de respuestas, crea una tabla como la siguiente resumiendo las **diferencias entre las interfaces y las clases abstractas**: en qué momento se crea cada una, quién es el creador (analista, diseñador o programador), si pueden ser raíz de la jerarquía o no, su importancia dentro del paradigma de la orientación a objetos, qué hacen con respecto a las operaciones de sus ancestros y el impacto de los cambios en unas u otras.

| | Interfaces | Clases abstractas |
|---|---|---|
| Situación en la que se originan | | |
| Creador | | |
| Raíz de la jerarquía | | |
| Importancia | | |
| Operaciones | | |
| Impacto de los cambios | | |

<details class="solucion"><summary>Ver solución</summary>

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en que se originan** | Extracción de responsabilidades: un cliente necesita delegar. | Facilitar nuevas implementaciones / no repetir código. |
| **Creador** | Analista / diseñador. | Programador. |
| **¿Raíz?** | Sí. | No. |
| **Importancia** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. | Comodidad (un mero «cortar y pegar»). |
| **Operaciones** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales. |
| **Importancia de los cambios** | Alta: es un contrato que afecta a varios programadores. | Baja: la interfaz hace de cortafuegos. |

<!--ej-->
**La tabla, fila a fila, en un ejemplo:**

\`\`\`java
// Interfaz: nace porque Reproductor necesita delegar «reproducir». Es la raíz.
interface Reproducible { void reproducir(); }
class Reproductor { void play(Reproducible r) { r.reproducir(); } }

// Clase abstracta: la crea el programador para no repetir código; cuelga de la interfaz,
// implementa reproducir() y añade una implementación parcial (protected abstract).
abstract class AbstractCancion implements Reproducible {
    public void reproducir() { abrirAudio(); decodificar(); cerrarAudio(); }
    protected abstract void decodificar();
    private void abrirAudio() { … }
    private void cerrarAudio() { … }
}
class CancionMP3 extends AbstractCancion { protected void decodificar() { … } }
\`\`\`

</details>

### Pregunta 2 (1,5 puntos): DIP con el botón y la lámpara

> Define el principio de **dependencia de inversión**. Aplícalo para mejorar el siguiente diseño, en el que un botón permite encender o apagar una lámpara (representa cómo quedaría el diagrama de clases tras aplicarlo). ¿Qué se ha logrado?

\`\`\`mermaid
classDiagram
  direction LR
  class Button {
    +poll()
  }
  class Lamp {
    +turnOn()
    +turnOff()
  }
  Button ..> Lamp
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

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

</details>

### Pregunta 3 (2 puntos): CreationTool

> A continuación se representa el diseño actual de la parte del editor gráfico encargada de crear los distintos tipos de figuras, junto con un esbozo del código de la clase \`CreationTool\`. ¿Qué hay de malo en el código? Aplica un patrón que permita eliminar la lógica condicional a la hora de crear unas figuras u otras empleando polimorfismo. Representa un diagrama de clases con la solución y escribe cómo quedaría el código con el nuevo diseño (tanto la clase original como al menos la correspondiente a la creación de una figura determinada, así como la creación de los tres objetos que representan las distintas herramientas de creación). ¿De qué patrón se trata? ¿Qué se ha conseguido al aplicarlo?
>
> Haz lo mismo con el patrón **Prototype**.

\`\`\`java
public class CreationTool {
    public enum FigureType {RECTANGLE, CIRCLE, TRIANGLE}
    private FigureType type;
    private Editor editor;
    private Point initialPoint;

    public void releasedOn(Point endPoint) {
        Figure newFigure;
        if (type == FigureType.RECTANGLE)
            newFigure = new Rectangle(initialPoint, endPoint);
        else if (type == FigureType.CIRCLE)
            newFigure = new Circle(initialPoint, endPoint);
        // ... TRIANGLE ...
        editor.getDrawing().addFigure(newFigure);
        editor.toolDone();
    }
}

// Creación de las tres herramientas en la versión actual
CreationTool rectangleTool = new CreationTool(CreationTool.FigureType.RECTANGLE);
CreationTool circleTool    = new CreationTool(CreationTool.FigureType.CIRCLE);
CreationTool triangleTool  = new CreationTool(CreationTool.FigureType.TRIANGLE);
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Qué hay de malo**: el \`if/else\` sobre \`FigureType\` en \`releasedOn\`. Cada figura nueva obliga a modificar \`CreationTool\` (viola el **OCP**) y la herramienta depende de todas las figuras concretas (viola el **DIP**). Es lógica condicional según el tipo (GRASP Polimorfismo).

#### Con Factory Method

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

#### Con Prototype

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

</details>

### Pregunta 4 (2,5 puntos): Strategy

> Define el patrón **Strategy** (su intención) y representa su estructura con un diagrama de clases UML donde aparezcan todos los participantes y métodos relevantes. ¿Cuándo es aplicable y cuáles son sus consecuencias? ¿En qué se diferencia del *State*? ¿Y del *Decorator*?

<details class="solucion"><summary>Ver solución</summary>

Mira el apunte de Strategy. Resumen para el examen:

- **Intención**: definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables; el algoritmo varía independientemente de los clientes.
- **Estructura**: \`Context\` (con referencia a \`Strategy\`) → \`«interface» Strategy\` (\`algorithmInterface()\`) ← \`ConcreteStrategyA/B/C\`.
- **Aplicabilidad**: clases que solo se diferencian en comportamiento; varias versiones de un algoritmo; ocultar datos del algoritmo; sustituir condicionales; varios aspectos que varían (explosión de subclases); cambiar en ejecución.
- **Consecuencias**: familias de algoritmos, SRP, sin duplicación ni explosión de subclases, cambio dinámico, sin condicionales, OCP. Pegas: el cliente debe conocer las estrategias, comunicación contexto-estrategia, más objetos.
- **Frente a State**: misma estructura; Strategy = formas de hacer lo mismo, un método cohesivo, sin transiciones, **elegida por el cliente**; State = comportamientos distintos, varios métodos con la signatura del contexto, transiciones entre estados, **transparente** para el cliente.
- **Frente a Decorator**: la estrategia **cambia** cómo se hace algo (las tripas, el contexto la conoce); el decorador **añade** funcionalidad desde fuera (la piel, el componente no lo sabe).

<!--ej-->
**Esqueleto para escribir en el examen:**

\`\`\`java
interface Strategy { int algorithmInterface(int[] datos); }

class ConcreteStrategyA implements Strategy { public int algorithmInterface(int[] d) { /* algoritmo A */ } }
class ConcreteStrategyB implements Strategy { public int algorithmInterface(int[] d) { /* algoritmo B */ } }

class Context {
    private Strategy strategy;
    public Context(Strategy s) { strategy = s; }
    public void setStrategy(Strategy s) { strategy = s; }        // se cambia en ejecución
    public int contextInterface(int[] d) { return strategy.algorithmInterface(d); }
}

// El cliente elige la estrategia
Context c = new Context(new ConcreteStrategyA());
c.contextInterface(datos);
c.setStrategy(new ConcreteStrategyB());
\`\`\`

</details>

### Pregunta 5 (2,5 puntos): Observer

> Patrón **Observer**: cuál es su intención, cuándo es aplicable y qué se consigue al aplicarlo. Representa la estructura del patrón mediante un diagrama de clases UML y explica el papel de los distintos participantes y los métodos relevantes del patrón. Igualmente, dibuja un diagrama de secuencia donde se vea un escenario de uso típico del patrón en tiempo de ejecución, representando todas las colaboraciones que se dan entre los distintos objetos participantes.

<details class="solucion"><summary>Ver solución</summary>

Mira el apunte de Observer. Resumen:

- **Intención**: dependencia uno a muchos; cuando el sujeto cambia, todos sus dependientes se notifican y actualizan automáticamente.
- **Aplicabilidad**: dos aspectos dependientes; un cambio obliga a cambiar a otros sin saber cuántos; notificar sin saber quiénes son.
- **Qué se consigue**: acoplamiento abstracto y mínimo, sujeto y observadores varían por separado, difusión, observadores nuevos sin tocar nada (OCP). Pega: actualizaciones inesperadas en cascada.
- **Participantes**: \`Subject\` (\`attach\`, \`detach\`, \`notify\`), \`Observer\` (\`update\`), \`ConcreteSubject\` (estado, \`getState\`/\`setState\`, notifica al cambiar), \`ConcreteObserver\` (referencia al sujeto, \`update\` consulta \`getState\`).
- **Diagrama de secuencia**: \`attach(o1)\`, \`attach(o2)\` → \`setState()\` → \`notify()\` → \`o1.update()\` → \`getState()\` → \`o2.update()\` → \`getState()\`.

<!--ej-->
**Esqueleto para escribir en el examen** (coincide con el diagrama de secuencia):

\`\`\`java
interface Observer { void update(); }

abstract class Subject {
    private List<Observer> observers = new ArrayList<>();
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    public void notifyObservers()  { for (Observer o : observers) o.update(); }
}

class ConcreteSubject extends Subject {
    private int state;
    public int getState() { return state; }
    public void setState(int s) { state = s; notifyObservers(); }
}

class ConcreteObserver implements Observer {
    private final ConcreteSubject subject;
    private int observerState;
    public ConcreteObserver(ConcreteSubject s) { subject = s; }
    public void update() { observerState = subject.getState(); }   // pull
}

// Secuencia: attach(o1), attach(o2), setState(5) → notify → o1.update → getState → o2.update → getState
ConcreteSubject s = new ConcreteSubject();
s.attach(new ConcreteObserver(s));
s.attach(new ConcreteObserver(s));
s.setState(5);
\`\`\`

</details>

## Examen sin fecha

*La primera página del ejercicio 3 está cortada en la copia que tenemos.*

### Pregunta 1 (3 puntos): Visitor, intérprete de expresiones

> Sea la estructura de clases e interfaces que se muestra a continuación, que representa un sencillo lenguaje de expresiones aritméticas (por simplicidad, únicamente sumas, restas y constantes enteras). Se ha omitido, por brevedad, el código obvio de los constructores.
>
> Aplica la **forma genérica del patrón Visitor** y pruébalo creando un **intérprete** que evalúe dichas expresiones. Escribe todo el código pertinente: nuevas clases o interfaces, y los cambios a las existentes, si los hubo (si hay métodos iguales o muy similares que se repiten en varias, puedes escribirlo solo una vez si lo indicas claramente).
>
> Completa también la línea del programa principal para que se muestre el resultado de evaluar la expresión.
>
> En líneas generales, ¿cuál es el principal motivo para usar Visitor (frente a, por ejemplo, añadir un método para evaluar a las propias expresiones)? ¿Hay algún otro requisito que debería darse para que tenga sentido aplicarlo?

\`\`\`java
public interface Expression { }

public class Number implements Expression {
    public int value;
    public Number(int value) { ... }
}
public class Sum implements Expression {
    public Expression left, right;
    public Sum(Expression left, Expression right) { ... }
}
public class Subtraction implements Expression {
    public Expression left, right;
    public Subtraction(Expression left, Expression right) { ... }
}

public class Main {
    public static void main(String[] args) {
        // 3 + ((3 + 5) - 2)
        Expression expression = new Sum(
            new Number(3),
            new Subtraction(
                new Sum(new Number(3), new Number(5)),
                new Number(2)));
        Visitor interpreter = new InterpreterVisitor();
        int result = ______________________________;
        System.out.println(result);
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Forma genérica**: \`visit\` y \`accept\` reciben un parámetro y devuelven un resultado de tipo \`Object\`, para que sirva para cualquier operación.

\`\`\`java
public interface Visitor {
    Object visit(Number n, Object param);
    Object visit(Sum s, Object param);
    Object visit(Subtraction s, Object param);
}

public interface Expression {
    Object accept(Visitor v, Object param);
}

// En Number, Sum y Subtraction se añade el MISMO método (se escribe una vez):
public Object accept(Visitor v, Object param) { return v.visit(this, param); }   // despacho doble

public class InterpreterVisitor implements Visitor {
    public Object visit(Number n, Object param) {
        return n.value;
    }
    public Object visit(Sum s, Object param) {
        int izq = (int) s.left.accept(this, param);
        int der = (int) s.right.accept(this, param);
        return izq + der;
    }
    public Object visit(Subtraction s, Object param) {
        int izq = (int) s.left.accept(this, param);
        int der = (int) s.right.accept(this, param);
        return izq - der;
    }
}

// main
Visitor interpreter = new InterpreterVisitor();
int result = (int) expression.accept(interpreter, null);
System.out.println(result);   // 9
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Expression {
    <<interface>>
    +accept(Visitor, Object) Object
  }
  class Visitor {
    <<interface>>
    +visit(Number, Object) Object
    +visit(Sum, Object) Object
    +visit(Subtraction, Object) Object
  }
  Expression <|.. Number
  Expression <|.. Sum
  Expression <|.. Subtraction
  Sum --> Expression : left, right
  Subtraction --> Expression : left, right
  Visitor <|.. InterpreterVisitor
\`\`\`

Aquí se usa \`Object param\` **porque el enunciado pide la forma genérica**. El intérprete en sí no lo necesita: si no se pidiera, bastaría con devolver el resultado.

\`\`\`java
interface Visitor { Object visit(Number n); Object visit(Sum s); Object visit(Subtraction s); }
public Object accept(Visitor v) { return v.visit(this); }
public Object visit(Sum s) { return (int) s.left.accept(this) + (int) s.right.accept(this); }
int result = (int) expression.accept(interpreter);
\`\`\`

**Por qué Visitor y no un \`evaluar()\` en cada expresión**: para poder **añadir operaciones nuevas** (imprimir, comprobar tipos, generar código…) **sin modificar las clases de los nodos**, y tener cada operación entera en **una sola clase** en lugar de repartida por toda la jerarquía.

**Requisito**: que la **jerarquía de elementos sea estable** (casi no se añaden clases de nodos), porque añadir un nodo obliga a cambiar la interfaz \`Visitor\` y todos los visitantes.

</details>

### Pregunta 2 (3 puntos): State

> Patrón **State**: categoría, propósito y aplicabilidad. Representa la estructura del patrón mediante un diagrama de clases UML y enumera las responsabilidades de los distintos participantes. ¿Cómo colaboran estos entre sí? Por último, ¿quién se encarga de las transiciones entre estados?

<details class="solucion"><summary>Ver solución</summary>

- **Categoría**: de comportamiento, de objetos.
- **Propósito**: *permitir que un objeto altere su comportamiento cuando cambia su estado interno. Parecerá que cambia de clase.*
- **Aplicabilidad**: el comportamiento depende del estado y debe cambiar en ejecución; las operaciones tienen grandes condicionales (\`switch\`) sobre el estado, repetidos en varios métodos.

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    -state: State
    +request()
    +setState(State)
  }
  class State {
    <<interface>>
    +handle(Context)
  }
  Context o--> State : state
  State <|.. ConcreteStateA
  State <|.. ConcreteStateB
  note for Context "request(): state.handle(this)"
\`\`\`

| Participante | Responsabilidad |
|---|---|
| \`Context\` | Define la interfaz que usan los clientes y guarda el estado actual. |
| \`State\` | Define la interfaz del comportamiento que depende del estado (las operaciones del contexto). |
| \`ConcreteStateA/B\` | Implementan el comportamiento de un estado concreto. |

**Colaboraciones**: el contexto **delega** en el estado actual las peticiones que dependen del estado, y puede pasarse a sí mismo como parámetro para que el estado acceda a él. Los clientes solo hablan con el contexto: una vez configurado, no tratan con los estados.

**Transiciones**: las puede definir el **contexto** (si el criterio es fijo) o, de forma más flexible y habitual, **cada estado concreto**, que conoce a su sucesor y llama a \`context.setState(...)\`. En ese caso los estados se conocen entre sí.

\`\`\`java
class Cerrada implements EstadoConexion {
    public void abrir(Conexion c) { /* abrir */ c.setEstado(new Abierta()); }   // el estado hace la transición
}
\`\`\`

</details>

### Pregunta 3: quitar la lógica condicional del reproductor

> … ¿Cómo podríamos eliminar la lógica condicional que se encarga de seleccionar entre uno y otro? ¿Qué patrón de diseño es?
>
> Representa un diagrama de clases UML con la solución y establece la correspondencia entre las clases y métodos que aparecen en él y los participantes del patrón correspondiente.
>
> Asimismo, escribe cómo quedarían las cuatro líneas en negrita después de aplicar el patrón.

\`\`\`java
public class ListaDeReproduccion {
    private List<Elemento> elementos;
    public void reproducir() {
        for (Elemento elemento : elementos) {
            Reproductor reproductor;
            if (elemento instanceof Video)                  // ← líneas en negrita
                reproductor = new ReproductorDeVideo();     // ←
            else if (elemento instanceof Cancion)           // ←
                reproductor = new ReproductorDeAudio();     // ←
            reproductor.reproducir(elemento);
        }
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Patrón: Factory Method**, en su variante de **jerarquías de clases paralelas** (como \`Figure.createManipulator()\`): cada elemento sabe qué reproductor le corresponde. El método de creación es **público** porque lo llama el cliente.

\`\`\`java
// Los productos: ya existían en el enunciado (son los que se creaban con new dentro del if)
public interface Reproductor {                         // Product
    void reproducir(Elemento elemento);
}
public class ReproductorDeVideo implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar imagen y sonido y mostrarlos */ }
}
public class ReproductorDeAudio implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar el sonido y reproducirlo */ }
}

// Los creadores: cada elemento sabe qué reproductor le corresponde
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

</details>
`
  },
  {
    id: "simulacros",
    num: "✎",
    tema: "",
    titulo: "Exámenes de práctica",
    resumen: "Tres simulacros con el mismo estilo y tipo de preguntas que los exámenes reales, pero con enunciados nuevos. La solución está plegada.",
    md: `Tres exámenes **inventados** con el mismo formato que los reales: los tipos de pregunta que más se repiten (eliminar un condicional con un patrón, dos patrones para un problema, «¿es correcto el diagrama?», teoría de un patrón completo, principios) con **escenarios nuevos**.

Cómo usarlos: ponte un **tiempo** (unas 2 horas por examen), hazlo en **papel** con diagramas y código, y después corrígete abriendo **«Ver solución»**.

## Simulacro 1 (estilo enero 2022 y mayo 2023)

### Ejercicio 1 (3 puntos): mensajes de registro

> Una aplicación escribe mensajes de registro (*logs*). Algunos mensajes deben llevar una **marca de tiempo**, otros el **nivel** (\`INFO\`, \`ERROR\`…) y otros el **nombre del usuario**. Un mismo mensaje puede llevar **varios de estos añadidos** y **su orden puede cambiar**.
>
> - ¿Qué **dos patrones** solucionarían este problema? Dibuja el UML de cada uno con métodos, atributos y constructores.
> - Dibuja el **diagrama de secuencia** de cada uno para este ejemplo: \`[12:00] [ERROR] Disco lleno\`.
> - Escribe el **código** que crea y configura el registro para ese ejemplo.

<details class="solucion"><summary>Ver solución</summary>

Es el mismo problema que el de las facturas: añadidos combinables y en orden variable. Los dos patrones son **Decorator** y **Strategy (con una lista de estrategias)**.

#### Patrón 1: Decorator

\`\`\`mermaid
classDiagram
  direction TB
  class Mensaje {
    <<interface>>
    +texto() String
  }
  class MensajeBase {
    -contenido: String
    +MensajeBase(String)
    +texto() String
  }
  class Añadido {
    <<abstract>>
    #mensaje: Mensaje
    +Añadido(Mensaje)
  }
  class ConHora {
    +ConHora(Mensaje)
    +texto() String
  }
  class ConNivel {
    -nivel: String
    +ConNivel(String, Mensaje)
    +texto() String
  }
  class ConUsuario {
    -usuario: String
    +ConUsuario(String, Mensaje)
    +texto() String
  }
  Mensaje <|.. MensajeBase
  Mensaje <|.. Añadido
  Añadido o--> Mensaje : mensaje
  Añadido <|-- ConHora
  Añadido <|-- ConNivel
  Añadido <|-- ConUsuario
  note for ConHora "texto(): hora + mensaje.texto()"
\`\`\`

\`\`\`java
public interface Mensaje { String texto(); }

public class MensajeBase implements Mensaje {
    private final String contenido;
    public MensajeBase(String contenido) { this.contenido = contenido; }
    public String texto() { return contenido; }
}

public abstract class Añadido implements Mensaje {
    protected final Mensaje mensaje;
    public Añadido(Mensaje mensaje) { this.mensaje = mensaje; }
}

public class ConHora extends Añadido {
    public ConHora(Mensaje m) { super(m); }
    public String texto() { return "[" + LocalTime.now() + "] " + mensaje.texto(); }
}

public class ConNivel extends Añadido {
    private final String nivel;
    public ConNivel(String nivel, Mensaje m) { super(m); this.nivel = nivel; }
    public String texto() { return "[" + nivel + "] " + mensaje.texto(); }
}

// Configuración del ejemplo: [12:00] [ERROR] Disco lleno
Mensaje m = new ConHora(new ConNivel("ERROR", new MensajeBase("Disco lleno")));
System.out.println(m.texto());
\`\`\`

\`\`\`mermaid
sequenceDiagram
  participant C as :Cliente
  participant H as :ConHora
  participant N as :ConNivel
  participant B as :MensajeBase
  C->>H: texto()
  H->>N: texto()
  N->>B: texto()
  B-->>N: "Disco lleno"
  N-->>H: "[ERROR] Disco lleno"
  H-->>C: "[12:00] [ERROR] Disco lleno"
\`\`\`

#### Patrón 2: Strategy con una lista de estrategias

El registro guarda una **lista de añadidos** y los aplica en orden. Las estrategias no se conocen entre sí: es el contexto quien las recorre.

\`\`\`mermaid
classDiagram
  direction LR
  class Registro {
    -añadidos: List~Añadido~
    +añadir(Añadido)
    +escribir(String) String
  }
  class Añadido {
    <<interface>>
    +prefijo() String
  }
  Registro o--> "*" Añadido : añadidos
  Añadido <|.. Hora
  Añadido <|.. Nivel
  Añadido <|.. Usuario
\`\`\`

\`\`\`java
public interface Añadido { String prefijo(); }
public class Hora  implements Añadido { public String prefijo() { return "[" + LocalTime.now() + "] "; } }
public class Nivel implements Añadido {
    private final String nivel;
    public Nivel(String n) { nivel = n; }
    public String prefijo() { return "[" + nivel + "] "; }
}

public class Registro {
    private final List<Añadido> añadidos = new ArrayList<>();
    public void añadir(Añadido a) { añadidos.add(a); }
    public String escribir(String texto) {
        StringBuilder sb = new StringBuilder();
        for (Añadido a : añadidos) sb.append(a.prefijo());   // el contexto recorre la lista
        return sb.append(texto).toString();
    }
}

Registro r = new Registro();
r.añadir(new Hora());
r.añadir(new Nivel("ERROR"));
r.escribir("Disco lleno");
\`\`\`

\`\`\`mermaid
sequenceDiagram
  participant C as :Cliente
  participant R as :Registro
  participant H as :Hora
  participant N as :Nivel
  C->>R: escribir("Disco lleno")
  R->>H: prefijo()
  H-->>R: "[12:00] "
  R->>N: prefijo()
  N-->>R: "[ERROR] "
  R-->>C: "[12:00] [ERROR] Disco lleno"
\`\`\`

**Diferencia**: con Decorator el mensaje no sabe que está decorado y cada decorador conoce al siguiente (cadena). Con Strategy el registro conoce sus añadidos y los recorre (lista).

</details>

### Ejercicio 2: patrón Composite

> Patrón **Composite**. Propósito, aplicabilidad y diagrama UML con sus participantes. ¿Dónde se declaran las operaciones para gestionar los hijos (\`add\`, \`remove\`) y qué se gana o se pierde según dónde se pongan?

<details class="solucion"><summary>Ver solución</summary>

- **Propósito**: componer objetos en estructuras de árbol para representar jerarquías **todo-parte**, y permitir que los clientes traten **igual** a los objetos individuales y a los compuestos.
- **Aplicabilidad**: cuando hay jerarquías todo-parte y se quiere que el cliente ignore la diferencia entre un objeto simple y un grupo.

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
    -hijos: List~Component~
    +operation()
    +add(Component)
    +remove(Component)
    +getChild(int) Component
  }
  Client --> Component
  Component <|.. Leaf
  Component <|.. Composite
  Composite o--> "*" Component : hijos
  note for Composite "operation(): for (c : hijos) c.operation()"
\`\`\`

| Participante | Responsabilidad |
|---|---|
| \`Component\` | Interfaz común de hojas y compuestos |
| \`Leaf\` | Objeto simple, sin hijos |
| \`Composite\` | Guarda hijos y les reenvía las operaciones |
| \`Client\` | Trabaja solo con \`Component\` |

**Dónde poner \`add\`/\`remove\`** (transparencia frente a seguridad):

- **En \`Component\` (transparencia)**: el cliente trata todo igual, sin preguntar si es hoja o compuesto. Pero se puede llamar a \`add\` sobre una hoja, que no tiene sentido (error en ejecución).
- **Solo en \`Composite\` (seguridad)**: el compilador impide añadir hijos a una hoja. Pero el cliente tiene que saber si tiene un compuesto (perder transparencia, a veces con \`instanceof\`).

</details>

### Ejercicio 3: ¿es correcto el diagrama?

> ¿Es correcto este diseño? Razona la respuesta y pon un ejemplo de código que ilustre el razonamiento. Si no lo es, propón uno correcto.

\`\`\`mermaid
classDiagram
  direction TB
  class Ave {
    <<interface>>
    +comer()
    +volar()
  }
  Ave <|.. Gorrion
  Ave <|.. Pinguino
  note for Pinguino "volar(): throw new UnsupportedOperationException()"
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**No es correcto**. \`Pinguino\` implementa \`volar()\` lanzando una excepción porque no sabe volar. Eso viola:

- **Liskov (LSP)**: un \`Pinguino\` no se puede usar en cualquier sitio donde se espere un \`Ave\`.
- **Segregación de interfaces (ISP)**: \`Pinguino\` depende de un método que no usa.

\`\`\`java
void migrar(List<Ave> aves) {
    for (Ave a : aves) a.volar();    // con un Pinguino en la lista → excepción en ejecución
}
\`\`\`

**Diseño correcto**: separar la capacidad de volar en otra interfaz, que solo implementan las aves que vuelan.

\`\`\`mermaid
classDiagram
  direction TB
  class Ave {
    <<interface>>
    +comer()
  }
  class Voladora {
    <<interface>>
    +volar()
  }
  Ave <|.. Gorrion
  Voladora <|.. Gorrion
  Ave <|.. Pinguino
\`\`\`

\`\`\`java
void migrar(List<Voladora> aves) { for (Voladora v : aves) v.volar(); }   // el compilador no deja meter un Pinguino
\`\`\`

Otra opción, **si «no volar» fuera una variante válida** del comportamiento (como el pato de goma), sería Strategy: \`ComportamientoVuelo\` con \`NoVuela\`. Pero aquí \`migrar\` necesita que vuelen de verdad, así que lo correcto es separar las interfaces.

</details>

### Ejercicio 4: quitar la lógica condicional del pedido

> ¿Cómo podrías eliminar la lógica condicional de esta clase? ¿Qué patrón es? Dibuja el diagrama UML de la solución, indica la correspondencia con los participantes del patrón y escribe cómo quedaría el código.

\`\`\`java
public class Pedido {
    private String estado = "NUEVO";        // NUEVO, PAGADO, ENVIADO

    public void pagar() {
        if (estado.equals("NUEVO"))        { cobrar(); estado = "PAGADO"; }
        else                                System.out.println("Ya está pagado");
    }
    public void enviar() {
        if (estado.equals("NUEVO"))        System.out.println("Primero hay que pagar");
        else if (estado.equals("PAGADO"))  { mandarAlTransportista(); estado = "ENVIADO"; }
        else                                System.out.println("Ya está enviado");
    }
    public void cancelar() {
        if (estado.equals("NUEVO"))        estado = "CANCELADO";
        else if (estado.equals("PAGADO"))  { devolverDinero(); estado = "CANCELADO"; }
        else                                System.out.println("No se puede cancelar");
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

Los condicionales dependen del **estado** del pedido y se repiten en todos los métodos, y el estado cambia tras las operaciones: es el patrón **State**.

\`\`\`mermaid
classDiagram
  direction LR
  class Pedido {
    -estado: EstadoPedido
    +pagar()
    +enviar()
    +cancelar()
    ~setEstado(EstadoPedido)
  }
  class EstadoPedido {
    <<interface>>
    +pagar(Pedido)
    +enviar(Pedido)
    +cancelar(Pedido)
  }
  Pedido o--> EstadoPedido : estado
  EstadoPedido <|.. Nuevo
  EstadoPedido <|.. Pagado
  EstadoPedido <|.. Enviado
  EstadoPedido <|.. Cancelado
  note for Pedido "pagar(): estado.pagar(this)"
\`\`\`

| Participante | Clase |
|---|---|
| Context | \`Pedido\` |
| State | \`EstadoPedido\` |
| ConcreteState | \`Nuevo\`, \`Pagado\`, \`Enviado\`, \`Cancelado\` |
| \`request()\` / \`handle()\` | \`pagar()\`, \`enviar()\`, \`cancelar()\` |

\`\`\`java
public interface EstadoPedido {
    void pagar(Pedido p);
    void enviar(Pedido p);
    void cancelar(Pedido p);
}

public class Pedido {
    private EstadoPedido estado = new Nuevo();
    void setEstado(EstadoPedido e) { estado = e; }
    public void pagar()    { estado.pagar(this); }
    public void enviar()   { estado.enviar(this); }
    public void cancelar() { estado.cancelar(this); }
    void cobrar() { … }  void mandarAlTransportista() { … }  void devolverDinero() { … }
}

public class Nuevo implements EstadoPedido {
    public void pagar(Pedido p)    { p.cobrar(); p.setEstado(new Pagado()); }       // transición
    public void enviar(Pedido p)   { System.out.println("Primero hay que pagar"); }
    public void cancelar(Pedido p) { p.setEstado(new Cancelado()); }
}

public class Pagado implements EstadoPedido {
    public void pagar(Pedido p)    { System.out.println("Ya está pagado"); }
    public void enviar(Pedido p)   { p.mandarAlTransportista(); p.setEstado(new Enviado()); }
    public void cancelar(Pedido p) { p.devolverDinero(); p.setEstado(new Cancelado()); }
}
// Enviado y Cancelado igual, con sus mensajes
\`\`\`

**Qué se consigue**: cada estado tiene su comportamiento junto en una clase, un estado nuevo es una clase nueva (OCP) y las transiciones quedan explícitas. Las deciden los propios estados con \`setEstado\`.

</details>

## Simulacro 2 (estilo diciembre 2016, 2017 y 2018)

### Pregunta 1 (1,5 puntos): segregación de interfaces

> Define el **principio de segregación de interfaces**. Aplícalo para mejorar el siguiente diseño, en el que tanto los empleados como los robots de una fábrica implementan \`Trabajador\`. ¿Qué se ha logrado?

\`\`\`java
interface Trabajador {
    void trabajar();
    void comer();
    void cobrarNomina();
}
class Empleado implements Trabajador { … }
class Robot implements Trabajador {
    public void trabajar()     { … }
    public void comer()        { }   // ¿?
    public void cobrarNomina() { }   // ¿?
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**ISP**: *los clientes no deben verse obligados a depender de métodos que no usan*. Es mejor tener varias interfaces pequeñas y específicas que una general.

El problema: \`Robot\` implementa \`comer()\` y \`cobrarNomina()\` vacíos, y un cliente que solo reparte el trabajo depende también de la comida y las nóminas.

\`\`\`java
interface Trabajable { void trabajar(); }
interface Comensal   { void comer(); }
interface Asalariado { void cobrarNomina(); }

class Empleado implements Trabajable, Comensal, Asalariado { … }
class Robot implements Trabajable { public void trabajar() { … } }

class JefeDeTurno    { void repartir(List<Trabajable> t) { … } }   // solo ve trabajar()
class Contabilidad   { void pagar(List<Asalariado> a) { … } }      // solo ve cobrarNomina()
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class Trabajable {
    <<interface>>
    +trabajar()
  }
  class Comensal {
    <<interface>>
    +comer()
  }
  class Asalariado {
    <<interface>>
    +cobrarNomina()
  }
  Trabajable <|.. Empleado
  Comensal <|.. Empleado
  Asalariado <|.. Empleado
  Trabajable <|.. Robot
\`\`\`

**Qué se ha logrado**: no hay métodos vacíos ni falsos (también se respeta Liskov), cada cliente depende solo de lo que usa, y un cambio en las nóminas no afecta a quien reparte el trabajo.

</details>

### Pregunta 2 (2,5 puntos): el editor de documentos

> El siguiente código crea documentos en un editor. ¿Qué hay de malo en él? Aplica un patrón que elimine la lógica condicional empleando polimorfismo. Dibuja el diagrama de clases y escribe cómo quedaría el código, incluida la creación de los tres objetos que crean cada tipo de documento. ¿Qué patrón es y qué se ha conseguido?
>
> Haz lo mismo con el patrón **Prototype**.

\`\`\`java
public class NuevoDocumento {
    public enum Tipo { CARTA, FACTURA, INFORME }
    private Tipo tipo;
    private Editor editor;
    public NuevoDocumento(Tipo tipo, Editor editor) { this.tipo = tipo; this.editor = editor; }

    public void ejecutar() {
        Documento doc;
        if (tipo == Tipo.CARTA)        doc = new Carta();
        else if (tipo == Tipo.FACTURA) doc = new Factura();
        else                           doc = new Informe();
        doc.aplicarPlantilla();
        editor.abrir(doc);
    }
}
\`\`\`

<details class="solucion"><summary>Ver solución</summary>

**Qué tiene de malo**: un condicional sobre el tipo para elegir la clase que se crea. Cada tipo de documento nuevo obliga a modificar \`NuevoDocumento\` (incumple OCP), y la clase depende de todas las clases concretas.

#### Con Factory Method

\`\`\`java
public abstract class NuevoDocumento {
    private final Editor editor;
    protected NuevoDocumento(Editor e) { editor = e; }

    public void ejecutar() {                          // el algoritmo no cambia
        Documento doc = crearDocumento();             // factory method
        doc.aplicarPlantilla();
        editor.abrir(doc);
    }
    protected abstract Documento crearDocumento();
}

public class NuevaCarta extends NuevoDocumento {
    public NuevaCarta(Editor e) { super(e); }
    protected Documento crearDocumento() { return new Carta(); }
}
// NuevaFactura y NuevoInforme igual

NuevoDocumento carta   = new NuevaCarta(editor);
NuevoDocumento factura = new NuevaFactura(editor);
NuevoDocumento informe = new NuevoInforme(editor);
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class NuevoDocumento {
    <<abstract>>
    +ejecutar()
    #crearDocumento()* Documento
  }
  class Documento {
    <<interface>>
    +aplicarPlantilla()
  }
  NuevoDocumento <|-- NuevaCarta
  NuevoDocumento <|-- NuevaFactura
  NuevoDocumento <|-- NuevoInforme
  Documento <|.. Carta
  Documento <|.. Factura
  Documento <|.. Informe
  NuevaCarta ..> Carta : crea
  NuevaFactura ..> Factura : crea
  NuevoInforme ..> Informe : crea
\`\`\`

Participantes: \`NuevoDocumento\` = Creator, \`NuevaCarta\`… = ConcreteCreator, \`Documento\` = Product, \`Carta\`… = ConcreteProduct, \`crearDocumento()\` = factory method.

**Qué se consigue**: no hay condicional, un documento nuevo es una subclase nueva sin tocar el algoritmo (OCP) y \`NuevoDocumento\` ya no depende de las clases concretas.

#### Con Prototype

\`\`\`java
public class NuevoDocumento {
    private final Documento prototipo;
    private final Editor editor;
    public NuevoDocumento(Documento prototipo, Editor editor) { this.prototipo = prototipo; this.editor = editor; }

    public void ejecutar() {
        Documento doc = prototipo.clone();          // copia el modelo
        doc.aplicarPlantilla();
        editor.abrir(doc);
    }
}

NuevoDocumento carta   = new NuevoDocumento(new Carta(), editor);
NuevoDocumento factura = new NuevoDocumento(new Factura(), editor);
NuevoDocumento informe = new NuevoDocumento(new Informe(), editor);
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Documento {
    <<interface>>
    +clone() Documento
    +aplicarPlantilla()
  }
  NuevoDocumento --> Documento : prototipo
  Documento <|.. Carta
  Documento <|.. Factura
  Documento <|.. Informe
\`\`\`

**Diferencia**: con Prototype no hace falta una subclase por tipo de documento (una sola clase y un prototipo distinto), y se pueden crear «tipos» nuevos en ejecución, por ejemplo una plantilla de carta que guarda el usuario. A cambio, todos los documentos deben implementar \`clone()\` correctamente.

</details>

### Pregunta 3 (2,5 puntos): Command

> Define el patrón **Command** (su intención) y representa su estructura con un diagrama de clases UML con todos los participantes y métodos relevantes. ¿Cuándo es aplicable y cuáles son sus consecuencias? ¿Cómo se implementa la operación de deshacer?

<details class="solucion"><summary>Ver solución</summary>

- **Intención**: encapsular una petición en un objeto, permitiendo parametrizar a los clientes con distintas peticiones, encolarlas o registrarlas, y deshacer operaciones.
- **Aplicabilidad**: parametrizar objetos (botones, menús) con la acción que deben ejecutar; encolar o programar peticiones; deshacer y rehacer; registrar operaciones para repetirlas; transacciones o macros.

\`\`\`mermaid
classDiagram
  direction LR
  class Command {
    <<interface>>
    +execute()
    +undo()
  }
  class ConcreteCommand {
    -receiver: Receiver
    -estadoAnterior
    +execute()
    +undo()
  }
  class Receiver {
    +action()
  }
  Invoker o--> Command : command
  Command <|.. ConcreteCommand
  ConcreteCommand --> Receiver : receiver
  Client ..> ConcreteCommand : crea
  Client ..> Receiver
  note for ConcreteCommand "execute(): receiver.action()"
\`\`\`

| Participante | Responsabilidad |
|---|---|
| \`Command\` | Declara \`execute()\` (y \`undo()\`) |
| \`ConcreteCommand\` | Une un receptor con una acción; implementa \`execute\` llamando al receptor |
| \`Client\` | Crea el comando concreto y le asigna su receptor |
| \`Invoker\` | Pide al comando que se ejecute (botón, menú) |
| \`Receiver\` | Sabe hacer realmente la operación |

**Consecuencias**: desacopla al invocador del receptor; los comandos son objetos (se pueden guardar, extender y combinar en macros con Composite); es fácil añadir comandos nuevos (OCP). Inconveniente: aparecen muchas clases pequeñas.

**Deshacer**: cada comando guarda **antes de ejecutarse** lo necesario para volver atrás, e implementa \`undo()\`. El invocador apila los comandos ejecutados en un **historial**; deshacer es sacar el último y llamar a \`undo()\`.

\`\`\`java
public class MoverCommand implements Command {
    private final Figura figura; private final int dx, dy;
    public MoverCommand(Figura f, int dx, int dy) { figura = f; this.dx = dx; this.dy = dy; }
    public void execute() { figura.mover(dx, dy); }
    public void undo()    { figura.mover(-dx, -dy); }
}

Deque<Command> historial = new ArrayDeque<>();
Command c = new MoverCommand(figura, 10, 0);
c.execute(); historial.push(c);
historial.pop().undo();      // deshacer
\`\`\`

</details>

### Pregunta 4 (2 puntos): Template Method frente a Strategy

> Una aplicación genera informes en PDF y en HTML. En los dos casos se hace lo mismo (abrir, escribir la cabecera, escribir el cuerpo y cerrar), pero cambia cómo se escribe cada parte. Resuélvelo con **Template Method** y con **Strategy**, escribe el código de ambos y explica qué diferencias hay entre las dos soluciones.

<details class="solucion"><summary>Ver solución</summary>

#### Con Template Method (herencia)

\`\`\`java
public abstract class Informe {
    public final void generar() {             // método plantilla: fija el orden
        abrir();
        escribirCabecera();
        escribirCuerpo();
        cerrar();
    }
    protected abstract void escribirCabecera();
    protected abstract void escribirCuerpo();
    private void abrir()  { … }
    private void cerrar() { … }
}
public class InformePDF  extends Informe { protected void escribirCabecera() { … } protected void escribirCuerpo() { … } }
public class InformeHTML extends Informe { protected void escribirCabecera() { … } protected void escribirCuerpo() { … } }

new InformePDF().generar();
\`\`\`

#### Con Strategy (composición)

\`\`\`java
public interface Formato {
    void escribirCabecera();
    void escribirCuerpo();
}
public class FormatoPDF  implements Formato { … }
public class FormatoHTML implements Formato { … }

public class Informe {
    private Formato formato;
    public Informe(Formato f) { formato = f; }
    public void setFormato(Formato f) { formato = f; }
    public void generar() {
        abrir();
        formato.escribirCabecera();
        formato.escribirCuerpo();
        cerrar();
    }
}

Informe i = new Informe(new FormatoPDF());
i.generar();
i.setFormato(new FormatoHTML());   // se puede cambiar en ejecución
i.generar();
\`\`\`

| | Template Method | Strategy |
|---|---|---|
| Mecanismo | **Herencia**: la subclase rellena los pasos | **Composición**: el contexto delega en un objeto |
| Qué varía | **Partes** de un algoritmo | El algoritmo (o sus partes) **entero**, en otro objeto |
| Cambio en ejecución | No: se fija al crear el objeto | Sí, con \`setFormato\` |
| Control | El padre llama a las subclases (Hollywood) | El contexto llama a la estrategia |
| Reutilización | El formato no se puede usar en otra clase | La estrategia se puede reutilizar en otros contextos |

</details>

### Pregunta 5 (1,5 puntos): Observer push y pull

> En el patrón **Observer**, explica la diferencia entre el modelo **push** y el modelo **pull** de actualización, con el código de \`update()\` en cada caso. ¿Qué ventajas e inconvenientes tiene cada uno?

<details class="solucion"><summary>Ver solución</summary>

\`\`\`java
// PUSH: el sujeto envía los datos en la notificación
interface Observer { void update(double temperatura); }
class Pantalla implements Observer {
    public void update(double t) { mostrar(t); }
}
// En el sujeto: for (Observer o : observers) o.update(temperatura);

// PULL: el sujeto solo avisa; el observador pide lo que necesita
interface Observer { void update(); }
class Pantalla implements Observer {
    private final EstacionMeteo estacion;
    public void update() { mostrar(estacion.getTemperatura()); }
}
// En el sujeto: for (Observer o : observers) o.update();
\`\`\`

| | Push | Pull |
|---|---|---|
| Quién lleva los datos | El sujeto, en \`update(datos)\` | El observador, que llama a \`getState()\` |
| Ventaja | El observador no necesita conocer al sujeto concreto | El sujeto no sabe qué necesita cada observador: interfaz más genérica |
| Inconveniente | El sujeto debe saber qué datos interesan; puede enviar datos que no se usan | El observador debe conocer al sujeto concreto y averiguar qué ha cambiado |

</details>

## Simulacro 3 (estilo diciembre 2019 y examen sin fecha)

### Pregunta 1 (3 puntos): Visitor con figuras

> Tenemos \`Figura\` (interfaz), \`Circulo\` (\`radio\`) y \`Rectangulo\` (\`ancho\`, \`alto\`). Aplica el patrón **Visitor** y escribe todo el código para dos operaciones: **calcular el área** y **exportar a XML**. Completa el \`main\` para calcular el área total de un dibujo con un círculo de radio 1 y un rectángulo de 2 × 3. ¿Qué pasaría si mañana se añade la figura \`Triangulo\`?

<details class="solucion"><summary>Ver solución</summary>

\`\`\`java
public interface Visitor {
    Object visit(Circulo c);          // devuelve Object porque cada operación da un tipo distinto
    Object visit(Rectangulo r);       // (el área un double, el XML un String)
}

public interface Figura {
    Object accept(Visitor v);
}
public class Circulo implements Figura {
    public double radio;
    public Circulo(double radio) { this.radio = radio; }
    public Object accept(Visitor v) { return v.visit(this); }   // despacho doble
}
public class Rectangulo implements Figura {
    public double ancho, alto;
    public Rectangulo(double ancho, double alto) { this.ancho = ancho; this.alto = alto; }
    public Object accept(Visitor v) { return v.visit(this); }
}

public class AreaVisitor implements Visitor {
    public Object visit(Circulo c)    { return Math.PI * c.radio * c.radio; }
    public Object visit(Rectangulo r) { return r.ancho * r.alto; }
}

public class XMLVisitor implements Visitor {
    public Object visit(Circulo c)    { return "<circulo radio='" + c.radio + "'/>"; }
    public Object visit(Rectangulo r) { return "<rect ancho='" + r.ancho + "' alto='" + r.alto + "'/>"; }
}

public class Main {
    public static void main(String[] args) {
        List<Figura> dibujo = List.of(new Circulo(1), new Rectangulo(2, 3));
        Visitor area = new AreaVisitor();
        double total = 0;
        for (Figura f : dibujo) total += (double) f.accept(area);
        System.out.println(total);    // 3,14… + 6 = 9,14…
    }
}
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Figura {
    <<interface>>
    +accept(Visitor) Object
  }
  class Visitor {
    <<interface>>
    +visit(Circulo) Object
    +visit(Rectangulo) Object
  }
  Figura <|.. Circulo
  Figura <|.. Rectangulo
  Visitor <|.. AreaVisitor
  Visitor <|.. XMLVisitor
  Figura ..> Visitor
\`\`\`

No hace falta el \`Object param\` de la forma genérica: ninguna de las dos operaciones necesita datos del recorrido. Solo se usaría si el enunciado pide expresamente la forma genérica o si alguna operación lo necesitara (por ejemplo, una sangría al imprimir).

**Si se añade \`Triangulo\`**: hay que añadir \`visit(Triangulo, Object)\` a la interfaz \`Visitor\` y **a todos los visitantes**. Es el inconveniente de Visitor: es fácil añadir operaciones, pero difícil añadir elementos. Como ventaja, el compilador obliga a hacerlo y no se olvida ninguno. Por eso Visitor solo conviene si la jerarquía de elementos es **estable**.

</details>

### Pregunta 2 (3 puntos): Abstract Factory en un videojuego

> Un videojuego tiene dos niveles de dificultad, **fácil** y **difícil**. En cada nivel se crean **enemigos** y **obstáculos** acordes a esa dificultad, y no se deben mezclar. Pon una solución con **Abstract Factory**: diagrama UML, código y qué resuelve. ¿Qué cambiaría si mañana hubiera que añadir un tercer tipo de producto, los **premios**?

<details class="solucion"><summary>Ver solución</summary>

\`\`\`java
public interface Enemigo   { void atacar(); }
public interface Obstaculo { void colocar(); }

public class EnemigoFacil     implements Enemigo   { … }
public class EnemigoDificil   implements Enemigo   { … }
public class ObstaculoFacil   implements Obstaculo { … }
public class ObstaculoDificil implements Obstaculo { … }

public interface FabricaNivel {
    Enemigo crearEnemigo();
    Obstaculo crearObstaculo();
}
public class FabricaFacil implements FabricaNivel {
    public Enemigo crearEnemigo()     { return new EnemigoFacil(); }
    public Obstaculo crearObstaculo() { return new ObstaculoFacil(); }
}
public class FabricaDificil implements FabricaNivel {
    public Enemigo crearEnemigo()     { return new EnemigoDificil(); }
    public Obstaculo crearObstaculo() { return new ObstaculoDificil(); }
}

public class Nivel {
    private final FabricaNivel fabrica;
    public Nivel(FabricaNivel f) { fabrica = f; }
    public void construir() {
        Enemigo e = fabrica.crearEnemigo();
        Obstaculo o = fabrica.crearObstaculo();   // imposible mezclar dificultades
    }
}

new Nivel(new FabricaDificil()).construir();
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class FabricaNivel {
    <<interface>>
    +crearEnemigo() Enemigo
    +crearObstaculo() Obstaculo
  }
  class Enemigo {
    <<interface>>
  }
  class Obstaculo {
    <<interface>>
  }
  Nivel --> FabricaNivel
  FabricaNivel <|.. FabricaFacil
  FabricaNivel <|.. FabricaDificil
  Enemigo <|.. EnemigoFacil
  Enemigo <|.. EnemigoDificil
  Obstaculo <|.. ObstaculoFacil
  Obstaculo <|.. ObstaculoDificil
  FabricaFacil ..> EnemigoFacil : crea
  FabricaFacil ..> ObstaculoFacil : crea
  FabricaDificil ..> EnemigoDificil : crea
  FabricaDificil ..> ObstaculoDificil : crea
\`\`\`

**Qué resuelve**: crear familias de objetos relacionados (todo fácil o todo difícil) sin que \`Nivel\` conozca las clases concretas, garantizando que no se mezclan. Cambiar de dificultad es cambiar un objeto. Una dificultad nueva (*experto*) es una fábrica y sus productos, sin tocar \`Nivel\`.

**Si se añaden premios**: es el inconveniente de Abstract Factory. Hay que añadir \`crearPremio()\` a la interfaz \`FabricaNivel\` y **modificar todas las fábricas concretas**. Añadir una **familia** es fácil; añadir un **tipo de producto**, no.

</details>

### Pregunta 3 (2,5 puntos): Adapter con una librería de mapas

> Una aplicación de reparto calcula distancias con la interfaz \`CalculadorRuta\`, con el método \`double distanciaKm(Punto a, Punto b)\`. Se quiere usar una librería externa que no se puede modificar, \`GeoLib\`, cuyo método es \`int metersBetween(double lat1, double lon1, double lat2, double lon2)\`. Di qué patrón usarías, dibuja el UML con los participantes y escribe el código para que funcione. ¿Qué otras soluciones había y por qué no las escogiste?

<details class="solucion"><summary>Ver solución</summary>

Patrón **Adapter**, versión de objetos.

\`\`\`java
public interface CalculadorRuta {                        // Target
    double distanciaKm(Punto a, Punto b);
}

public class GeoLib {                                    // Adaptee (librería externa)
    public int metersBetween(double lat1, double lon1, double lat2, double lon2) { … }
}

public class GeoLibAdapter implements CalculadorRuta {   // Adapter
    private final GeoLib geo;
    public GeoLibAdapter(GeoLib geo) { this.geo = geo; }
    public double distanciaKm(Punto a, Punto b) {
        int metros = geo.metersBetween(a.lat, a.lon, b.lat, b.lon);   // traduce los parámetros
        return metros / 1000.0;                                       // y el resultado
    }
}

// Cliente
Reparto reparto = new Reparto(new GeoLibAdapter(new GeoLib()));
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class CalculadorRuta {
    <<interface>>
    +distanciaKm(Punto, Punto) double
  }
  class GeoLib {
    +metersBetween(lat1, lon1, lat2, lon2) int
  }
  Reparto --> CalculadorRuta
  CalculadorRuta <|.. GeoLibAdapter
  GeoLibAdapter --> GeoLib : geo
  note for GeoLibAdapter "distanciaKm(a, b): return geo.metersBetween(...) / 1000.0"
\`\`\`

| Participante | Clase |
|---|---|
| Target | \`CalculadorRuta\` |
| Client | \`Reparto\` |
| Adaptee | \`GeoLib\` |
| Adapter | \`GeoLibAdapter\` |

**Otras soluciones**:

1. **Cambiar todo el código de reparto para usar \`GeoLib\` directamente**: acopla la aplicación a una librería concreta; cambiar de librería obligaría a tocarlo todo (DIP).
2. **Modificar \`GeoLib\`**: no se puede, es externa.
3. **Adapter de clases** (\`GeoLibAdapter extends GeoLib implements CalculadorRuta\`): **también es una solución válida aquí** (\`CalculadorRuta\` es una interfaz y \`GeoLib\` no es \`final\`). Se elige la de objetos porque es más flexible: si el \`GeoLib\` ya viene creado y configurado (con una clave de API, por ejemplo) o tiene subclases, solo la de objetos los puede envolver. La de clases sería mejor si hubiera que redefinir algún método de \`GeoLib\`.

\`\`\`java
public class GeoLibAdapter extends GeoLib implements CalculadorRuta {   // versión de clases
    public double distanciaKm(Punto a, Punto b) {
        return metersBetween(a.lat, a.lon, b.lat, b.lon) / 1000.0;      // heredado: se llama sobre sí mismo
    }
}
Reparto reparto = new Reparto(new GeoLibAdapter());
\`\`\`

</details>

### Pregunta 4 (1,5 puntos): principio de sustitución de Liskov

> Define el **principio de sustitución de Liskov** y pon un ejemplo de un diseño que lo incumpla. ¿Qué síntomas indican que se está violando? ¿Cómo se corrige tu ejemplo?

<details class="solucion"><summary>Ver solución</summary>

**LSP**: *los subtipos deben poder sustituir a sus tipos base sin alterar el correcto funcionamiento del programa*. Quien usa una clase base debe poder usar cualquier subclase sin saberlo.

**Ejemplo que lo incumple**: \`Cuadrado extends Rectangulo\`.

\`\`\`java
class Rectangulo {
    protected int ancho, alto;
    void setAncho(int a) { ancho = a; }
    void setAlto(int h)  { alto = h; }
    int area() { return ancho * alto; }
}
class Cuadrado extends Rectangulo {
    void setAncho(int a) { ancho = a; alto = a; }   // para seguir siendo cuadrado
    void setAlto(int h)  { ancho = h; alto = h; }
}

void probar(Rectangulo r) {
    r.setAncho(5); r.setAlto(4);
    assert r.area() == 20;      // con un Cuadrado da 16: el cliente se rompe
}
\`\`\`

**Síntomas**:

- Subclases que **lanzan excepciones** en métodos heredados, o los dejan vacíos.
- Clientes que preguntan con **\`instanceof\`** para tratar a una subclase de forma especial.
- Subclases que **cambian lo que el cliente espera** del método (sus precondiciones o postcondiciones).

**Corrección**: no relacionar \`Cuadrado\` y \`Rectangulo\` por herencia. Que los dos implementen una interfaz \`Figura\` con \`area()\`, y que cada uno tenga sus propios métodos para cambiar su tamaño.

</details>
`
  },
  {
    id: "examenes",
    num: "✎",
    tema: "",
    titulo: "Exámenes resueltos (2016 a 2026)",
    resumen: "Las preguntas de todos los exámenes de teoría que tenemos (2016, 2017, 2018, 2019, uno sin fecha, 2022, 2023 y diciembre de 2026), con la respuesta que se espera, diagramas y código.",
    md: `## Qué cae y cuánto se repite

| Pregunta | 2016 | Dic 2017 | Dic 2018 | Dic 2019 | Sin fecha | Ene 2022 | May 2023 | Dic 2026 |
|---|---|---|---|---|---|---|---|---|
| Facturas con varias cabeceras y pies (Decorator / lista de estrategias) | | | | | | ✔ | ✔ (3 puntos) | |
| Patrón Adapter (clases y objetos, consecuencias) | | | | | | ✔ | ✔ | |
| ¿Es correcto el diagrama? (\`FiguraConVertice\`/\`FiguraSinVertice\`, o polígonos y no polígonos) | | | | | | ✔ | ✔ | ✔ |
| Quitar el \`instanceof\` de \`ListaDeReproduccion\` (Factory Method) | | | ✔ | | ✔ | ✔ | ✔ | |
| Tabla interfaces frente a clases abstractas | ✔ | ✔ | ✔ | | | | | |
| DIP aplicado a \`Button\` y \`Lamp\` | ✔ | ✔ | ✔ | | | | | |
| \`CreationTool\` con Factory Method y con Prototype | ✔ | | | | | | | |
| Strategy (definición, o un ejemplo que elimina condicionales) | ✔ | | ✔ | ✔ | | | | |
| Observer (intención, push y pull, diagrama de secuencia) | ✔ | | | | | | | ✔ |
| Decorator frente a Strategy y State | | ✔ | ✔ | | | | | |
| Decorator frente a Composite | | | ✔ | | | | | |
| Mapa con monumentos, fotos y restaurantes (Adapter) | | | | ✔ | | | | |
| Abstract Factory, o una factoría, con Prototype | | | | ✔ | | | | ✔ |
| Principio abierto-cerrado | | | | ✔ | | | | |
| Visitor: intérprete de expresiones | | | | | ✔ | | | |
| State completo | | | | | ✔ | | | |
| Práctica *Ball Game* con dos patrones | | ✔ | | | | | | |

Lo que **más se repite**: el \`instanceof\` del reproductor (4 exámenes), «¿es correcto el diagrama?» (3, el último en diciembre de 2026 con polígonos y no polígonos), la tabla de interfaces y clases abstractas (3), el DIP con la lámpara (3) y Strategy (3). Los exámenes de 2022 y 2023 son prácticamente el mismo. La pregunta de la práctica *Ball Game* (diciembre 2017) no está resuelta porque depende del enunciado de esa práctica.

<!--ej-->
**El patrón de casi todas las preguntas de aplicar código:** quitar un \`if\`/\`instanceof\` delegando en objetos.

\`\`\`java
// Lo que suelen darte
if (x instanceof A) … else if (x instanceof B) … else if (x instanceof C) …

// Lo que suelen pedir: que cada clase haga lo suyo (polimorfismo + el patrón que toque)
x.operacion();
\`\`\`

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
public class Header2 extends TicketDecorator {      // otro TIPO de cabecera (otro contenido)
    public Header2(Ticket ticket) { super(ticket); }
    public void printTicket() { printHeader(); ticket.printTicket(); }
    private void printHeader() { System.out.println("HEADER 2"); }
}

public class Footer1 extends TicketDecorator {
    public Footer1(Ticket ticket) { super(ticket); }
    public void printTicket() { ticket.printTicket(); printFooter(); }
    private void printFooter() { System.out.println("FOOTER 1"); }
}

// Configurar el segundo ejemplo: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1
Ticket ticket = new Header1(new Header2(new Footer1(new SalesTicket())));
ticket.printTicket();
\`\`\`

**¿Por qué \`Header1\` y \`Header2\` y no una sola clase \`Header\`?** El enunciado dice que hay **varios tipos** de cabecera y de pie (\`HEADER 1\` y \`HEADER 2\` son cabeceras distintas, por ejemplo una con el logo y otra con una promoción). Cada tipo es un decorador concreto. Si las cabeceras **solo se diferenciasen en el texto**, también valdría una única clase con el texto como parámetro:

\`\`\`java
public class Header extends TicketDecorator {
    private final String texto;
    public Header(String texto, Ticket ticket) { super(ticket); this.texto = texto; }
    public void printTicket() { System.out.println(texto); ticket.printTicket(); }
}

Ticket ticket = new Header("HEADER 1", new Header("HEADER 2", new Footer("FOOTER 1", new SalesTicket())));
\`\`\`

En el examen es más seguro hacer **una clase por tipo**, porque así se ve que cada cabecera puede tener un comportamiento propio (no solo otro texto) y que añadir un tipo nuevo es añadir una clase (OCP).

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

<!--ej-->
**Las dos versiones en código, para acompañar al diagrama:**

\`\`\`java
interface Target { void request(); }
class Adaptee { public void specificRequest() { System.out.println("adaptado"); } }

// Versión de CLASES (herencia)
class ClassAdapter extends Adaptee implements Target {
    public void request() { specificRequest(); }
}

// Versión de OBJETOS (composición)
class ObjectAdapter implements Target {
    private final Adaptee adaptee;
    public ObjectAdapter(Adaptee adaptee) { this.adaptee = adaptee; }
    public void request() { adaptee.specificRequest(); }
}

// Uso
Target t1 = new ClassAdapter();
Target t2 = new ObjectAdapter(adapteeQueYaExistia);   // solo la de objetos envuelve uno existente
\`\`\`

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

## 4. Quitar el \`instanceof\` del reproductor (2018, sin fecha, 2022 y 2023)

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
// Los productos: ya existían en el enunciado (son los que se creaban con new dentro del if)
public interface Reproductor {                         // Product
    void reproducir(Elemento elemento);
}
public class ReproductorDeVideo implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar imagen y sonido y mostrarlos */ }
}
public class ReproductorDeAudio implements Reproductor {   // ConcreteProduct
    public void reproducir(Elemento e) { /* decodificar el sonido y reproducirlo */ }
}

// Los creadores: cada elemento sabe qué reproductor le corresponde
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

## 5. Tabla interfaces frente a clases abstractas (2016, 2017 y 2018)

| | Interfaz | Clase abstracta |
|---|---|---|
| **Situación en que se originan** | Extracción de responsabilidades: un cliente necesita delegar. | Facilitar nuevas implementaciones / no repetir código. |
| **Creador** | Analista / diseñador. | Programador. |
| **¿Raíz?** | Sí. | No. |
| **Importancia** | Fundamental: es el enlace dinámico, lo que permite eliminar la lógica condicional. | Comodidad (un mero «cortar y pegar»). |
| **Operaciones** | Añaden operaciones a las de sus ancestros. | Implementan las de sus ancestros y añaden operaciones de implementaciones parciales. |
| **Importancia de los cambios** | Alta: es un contrato que afecta a varios programadores. | Baja: la interfaz hace de cortafuegos. |

<!--ej-->
**La tabla, fila a fila, en un ejemplo:**

\`\`\`java
// Interfaz: nace porque Reproductor necesita delegar «reproducir». Es la raíz.
interface Reproducible { void reproducir(); }
class Reproductor { void play(Reproducible r) { r.reproducir(); } }

// Clase abstracta: la crea el programador para no repetir código; cuelga de la interfaz,
// implementa reproducir() y añade una implementación parcial (protected abstract).
abstract class AbstractCancion implements Reproducible {
    public void reproducir() { abrirAudio(); decodificar(); cerrarAudio(); }
    protected abstract void decodificar();
    private void abrirAudio() { … }
    private void cerrarAudio() { … }
}
class CancionMP3 extends AbstractCancion { protected void decodificar() { … } }
\`\`\`

## 6. DIP: botón y lámpara (2016, 2017 y 2018)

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

<!--ej-->
**Esqueleto para escribir en el examen:**

\`\`\`java
interface Strategy { int algorithmInterface(int[] datos); }

class ConcreteStrategyA implements Strategy { public int algorithmInterface(int[] d) { /* algoritmo A */ } }
class ConcreteStrategyB implements Strategy { public int algorithmInterface(int[] d) { /* algoritmo B */ } }

class Context {
    private Strategy strategy;
    public Context(Strategy s) { strategy = s; }
    public void setStrategy(Strategy s) { strategy = s; }        // se cambia en ejecución
    public int contextInterface(int[] d) { return strategy.algorithmInterface(d); }
}

// El cliente elige la estrategia
Context c = new Context(new ConcreteStrategyA());
c.contextInterface(datos);
c.setStrategy(new ConcreteStrategyB());
\`\`\`

## 9. Observer completo (2016)

Mira el apunte de Observer. Resumen:

- **Intención**: dependencia uno a muchos; cuando el sujeto cambia, todos sus dependientes se notifican y actualizan automáticamente.
- **Aplicabilidad**: dos aspectos dependientes; un cambio obliga a cambiar a otros sin saber cuántos; notificar sin saber quiénes son.
- **Qué se consigue**: acoplamiento abstracto y mínimo, sujeto y observadores varían por separado, difusión, observadores nuevos sin tocar nada (OCP). Pega: actualizaciones inesperadas en cascada.
- **Participantes**: \`Subject\` (\`attach\`, \`detach\`, \`notify\`), \`Observer\` (\`update\`), \`ConcreteSubject\` (estado, \`getState\`/\`setState\`, notifica al cambiar), \`ConcreteObserver\` (referencia al sujeto, \`update\` consulta \`getState\`).
- **Diagrama de secuencia**: \`attach(o1)\`, \`attach(o2)\` → \`setState()\` → \`notify()\` → \`o1.update()\` → \`getState()\` → \`o2.update()\` → \`getState()\`.

<!--ej-->
**Esqueleto para escribir en el examen** (coincide con el diagrama de secuencia):

\`\`\`java
interface Observer { void update(); }

abstract class Subject {
    private List<Observer> observers = new ArrayList<>();
    public void attach(Observer o) { observers.add(o); }
    public void detach(Observer o) { observers.remove(o); }
    public void notifyObservers()  { for (Observer o : observers) o.update(); }
}

class ConcreteSubject extends Subject {
    private int state;
    public int getState() { return state; }
    public void setState(int s) { state = s; notifyObservers(); }
}

class ConcreteObserver implements Observer {
    private final ConcreteSubject subject;
    private int observerState;
    public ConcreteObserver(ConcreteSubject s) { subject = s; }
    public void update() { observerState = subject.getState(); }   // pull
}

// Secuencia: attach(o1), attach(o2), setState(5) → notify → o1.update → getState → o2.update → getState
ConcreteSubject s = new ConcreteSubject();
s.attach(new ConcreteObserver(s));
s.attach(new ConcreteObserver(s));
s.setState(5);
\`\`\`

## 10. Strategy para eliminar condicionales (diciembre 2018 y 2019)

> *Una de las consecuencias del patrón Strategy es eliminar sentencias condicionales. Ejemplo de escenario de uso, diagrama UML después de aplicar el patrón identificando sus componentes, código antes y después, y ventajas frente a la herencia estática mediante polimorfismo.* (En 2019: *pon un ejemplo de problema que se beneficie de Strategy, con código, UML y qué resuelve*.)

**Escenario**: un navegador que calcula rutas en coche, andando o en autobús.

**Antes**:

\`\`\`java
class Navegador {
    enum Modo { COCHE, ANDANDO, BUS }
    private Modo modo;
    Ruta calcularRuta(Punto a, Punto b) {
        if (modo == Modo.COCHE)        { /* por carreteras */ }
        else if (modo == Modo.ANDANDO) { /* por aceras */ }
        else                           { /* por líneas de bus */ }
    }
}
\`\`\`

**Después**:

\`\`\`java
interface EstrategiaRuta { Ruta calcular(Punto a, Punto b); }               // Strategy

class RutaCoche   implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }  // ConcreteStrategy
class RutaAndando implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }
class RutaBus     implements EstrategiaRuta { public Ruta calcular(Punto a, Punto b) { … } }

class Navegador {                                                           // Context
    private EstrategiaRuta estrategia;
    void setEstrategia(EstrategiaRuta e) { estrategia = e; }
    Ruta calcularRuta(Punto a, Punto b) { return estrategia.calcular(a, b); }   // sin if
}

// Cliente
navegador.setEstrategia(new RutaAndando());
navegador.calcularRuta(casa, trabajo);
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Navegador {
    -estrategia: EstrategiaRuta
    +setEstrategia(EstrategiaRuta)
    +calcularRuta(a, b)
  }
  class EstrategiaRuta {
    <<interface>>
    +calcular(a, b) Ruta
  }
  Navegador o--> EstrategiaRuta : estrategia
  EstrategiaRuta <|.. RutaCoche
  EstrategiaRuta <|.. RutaAndando
  EstrategiaRuta <|.. RutaBus
  note for Navegador "Context"
  note for EstrategiaRuta "Strategy"
\`\`\`

**Ventajas frente a la herencia estática** (subclases \`NavegadorCoche\`, \`NavegadorAndando\`… que redefinen \`calcularRuta\`):

- **Cambio en tiempo de ejecución**: con herencia, el algoritmo queda fijado al crear el objeto; con Strategy basta un \`setEstrategia\`.
- **Sin explosión de subclases**: si varían dos cosas (la ruta y, por ejemplo, la forma de dar las indicaciones), con herencia hace falta una subclase por combinación; con Strategy, dos estrategias independientes.
- **Separa el algoritmo del contexto** (SRP), que además puede reutilizarse en otros contextos.
- **Composición frente a herencia**, y **OCP**: un modo nuevo es una clase nueva.
- Pegas: el cliente debe conocer las estrategias para elegir, y hay más objetos.

## 11. Decorator frente a Strategy y State (diciembre 2017 y 2018)

| | Decorator | Strategy | State |
|---|---|---|---|
| Qué hace | **Añade** responsabilidades | **Cambia** cómo se hace algo | Cambia el comportamiento **según el estado** |
| Metáfora | La piel | Las tripas | — |
| ¿El objeto lo sabe? | No: el componente no conoce a sus decoradores | Sí: el contexto guarda su estrategia | Sí: el contexto guarda su estado |
| ¿Quién lo elige? | Quien construye la cadena | El cliente | Los propios estados (transiciones) |
| Varios a la vez | Cadena: cada uno conoce al siguiente | Lista: el contexto las recorre | Uno cada vez |

**Diagramas de objetos en tiempo de ejecución** (lo que pedía 2018):

\`\`\`mermaid
classDiagram
  direction LR
  class cliente["cliente"]
  class h1[":Header1"]
  class h2[":Header2"]
  class f1[":Footer1"]
  class st[":SalesTicket"]
  cliente --> h1 : ticket
  h1 --> h2 : ticket
  h2 --> f1 : ticket
  f1 --> st : ticket
  note for h1 "Decorator: una cadena; cada uno apunta al siguiente"
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class ctx[":Navegador"]
  class est[":RutaAndando"]
  ctx --> est : estrategia
  note for ctx "Strategy: el contexto apunta a su estrategia, y esta no apunta a nadie"
\`\`\`

\`\`\`java
// Decorator: se construye desde fuera; el ticket no sabe nada
Ticket t = new Header1(new Header2(new Footer1(new SalesTicket())));

// Strategy: el contexto conoce su estrategia
navegador.setEstrategia(new RutaAndando());

// State: el cliente no elige; cambia solo
conexion.abrir();   // dentro: Cerrada → setEstado(new Abierta())
\`\`\`

## 12. Decorator frente a Composite (diciembre 2018)

Los dos son **recursivos**: una clase implementa la interfaz \`Component\` y a la vez guarda referencias a otros \`Component\`. La diferencia:

| | Decorator | Composite |
|---|---|---|
| Propósito | **Añadir responsabilidades** | Representar un **todo-parte** y tratarlo de forma uniforme |
| Cuántos envuelve | **Uno** | **Muchos** (lista de hijos) |
| Qué hace la operación | Algo propio antes o después de delegar | Aplicarla a todos los hijos |
| Se centra en | La funcionalidad | La representación (árbol) |

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  Component <|.. ConcreteComponent
  Component <|.. Decorator
  Decorator o--> Component : component
  Decorator <|-- ConcreteDecoratorA
  Decorator <|-- ConcreteDecoratorB
  note for Decorator "DECORATOR: operation() { component.operation(); }"
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class Component {
    <<interface>>
    +operation()
  }
  class Composite {
    -hijos: List~Component~
    +operation()
    +add(Component)
    +remove(Component)
  }
  Client --> Component
  Component <|.. Leaf
  Component <|.. Composite
  Composite o--> "*" Component : hijos
  note for Composite "COMPOSITE: operation() { for (c : hijos) c.operation(); }"
\`\`\`

\`\`\`java
// Decorator: UNO
class Borde implements Figura { private Figura f; public void dibujar() { f.dibujar(); dibujarBorde(); } }
// Composite: MUCHOS
class Grupo implements Figura { private List<Figura> hijos; public void dibujar() { for (Figura f : hijos) f.dibujar(); } }

// Y se combinan: un borde alrededor de un grupo
Figura g = new Borde(new Grupo(List.of(new Circulo(), new Rectangulo())));
\`\`\`

## 13. Mapa con monumentos, fotos y restaurantes: Adapter (diciembre 2019)

> *Planteado a partir del ejemplo de clase: un mapa muestra marcadores, y hay que poner en él monumentos, fotos y restaurantes, que ya existen y no tienen la interfaz del mapa. Diseña un UML, di el patrón y los participantes, escribe el código para que funcione el \`main\` y di qué otras soluciones había y por qué no las escogiste.* (El enunciado exacto no lo tenemos; viene de los apuntes de un alumno.)

**Patrón Adapter, versión de objetos.**

\`\`\`java
interface Marker {                                   // Target
    Coordenadas getPosicion();
    Icono getIcono();
    String getInfo();
}
class Map {                                          // Client
    private List<Marker> marcadores = new ArrayList<>();
    void add(Marker m) { marcadores.add(m); }
    void dibujar() { for (Marker m : marcadores) pintar(m.getPosicion(), m.getIcono()); }
}

// Adaptees: clases que ya existen, cada una con su propia interfaz
class Monument   { Coordenadas getCoordenadas() {…} String getNombre() {…} }
class Photo      { double getLatitud() {…} double getLongitud() {…} Imagen getMiniatura() {…} }
class Restaurant { String getDireccion() {…} String getNombre() {…} }

// Adapters
class MonumentMarker implements Marker {
    private final Monument monumento;
    MonumentMarker(Monument m) { monumento = m; }
    public Coordenadas getPosicion() { return monumento.getCoordenadas(); }
    public Icono getIcono() { return Icono.MONUMENTO; }
    public String getInfo() { return monumento.getNombre(); }
}
class PhotoMarker implements Marker {
    private final Photo foto;
    PhotoMarker(Photo f) { foto = f; }
    public Coordenadas getPosicion() { return new Coordenadas(foto.getLatitud(), foto.getLongitud()); }
    public Icono getIcono() { return new Icono(foto.getMiniatura()); }
    public String getInfo() { return "Foto"; }
}
class RestaurantMarker implements Marker {
    private final Restaurant restaurante;
    RestaurantMarker(Restaurant r) { restaurante = r; }
    public Coordenadas getPosicion() { return Geocoder.buscar(restaurante.getDireccion()); }  // más trabajo de adaptación
    public Icono getIcono() { return Icono.RESTAURANTE; }
    public String getInfo() { return restaurante.getNombre(); }
}

// main
Monument colosseum = new Monument(...);
map.add(new MonumentMarker(colosseum));       // envuelve un objeto que ya existía
map.add(new PhotoMarker(foto));
map.add(new RestaurantMarker(restaurante));
map.dibujar();
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Marker {
    <<interface>>
    +getPosicion()
    +getIcono()
    +getInfo()
  }
  Map --> "*" Marker
  Marker <|.. MonumentMarker
  Marker <|.. PhotoMarker
  Marker <|.. RestaurantMarker
  MonumentMarker --> Monument : monumento
  PhotoMarker --> Photo : foto
  RestaurantMarker --> Restaurant : restaurante
\`\`\`

| Participante | En el ejercicio |
|---|---|
| Target | \`Marker\` |
| Client | \`Map\` |
| Adaptee | \`Monument\`, \`Photo\`, \`Restaurant\` |
| Adapter | \`MonumentMarker\`, \`PhotoMarker\`, \`RestaurantMarker\` |

**Otras soluciones y por qué no**:

1. **Que \`Monument\`, \`Photo\` y \`Restaurant\` implementen \`Marker\`**: no siempre se puede (son de otras librerías) y mezclaría lógica del mapa en clases que no tienen nada que ver (SRP).
2. **Que \`Map\` distinga con \`instanceof\`**: lógica condicional que hay que tocar con cada tipo nuevo (OCP) y \`Map\` acoplado a todas esas clases.
3. **Adapter de clases** (\`MonumentMarker extends Monument implements Marker\`): no puede envolver objetos que ya existen (habría que cambiar los \`new\`) y solo adapta una clase concreta, no sus subclases.

## 14. Abstract Factory, y lo mismo con Prototype (diciembre 2019)

**Ejemplo**: una interfaz gráfica que puede tener aspecto de Windows o de Mac. Todos los elementos de una pantalla deben ser de la **misma familia**.

\`\`\`java
interface Boton   { void pintar(); }                      // AbstractProduct
interface Ventana { void abrir(); }
class BotonWindows implements Boton { … }   class BotonMac implements Boton { … }       // ConcreteProduct
class VentanaWindows implements Ventana { … } class VentanaMac implements Ventana { … }

interface FabricaGUI { Boton crearBoton(); Ventana crearVentana(); }   // AbstractFactory
class FabricaWindows implements FabricaGUI {                           // ConcreteFactory
    public Boton crearBoton()     { return new BotonWindows(); }
    public Ventana crearVentana() { return new VentanaWindows(); }
}
class FabricaMac implements FabricaGUI {
    public Boton crearBoton()     { return new BotonMac(); }
    public Ventana crearVentana() { return new VentanaMac(); }
}

class Formulario {                                                     // Client
    private final FabricaGUI fabrica;
    Formulario(FabricaGUI f) { fabrica = f; }
    void construir() { Ventana v = fabrica.crearVentana(); Boton b = fabrica.crearBoton(); … }
}
new Formulario(new FabricaMac()).construir();
\`\`\`

\`\`\`mermaid
classDiagram
  direction TB
  class FabricaGUI {
    <<interface>>
    +crearBoton() Boton
    +crearVentana() Ventana
  }
  class Boton {
    <<interface>>
  }
  class Ventana {
    <<interface>>
  }
  Formulario --> FabricaGUI
  Formulario --> Boton
  Formulario --> Ventana
  FabricaGUI <|.. FabricaWindows
  FabricaGUI <|.. FabricaMac
  Boton <|.. BotonWindows
  Boton <|.. BotonMac
  Ventana <|.. VentanaWindows
  Ventana <|.. VentanaMac
  FabricaWindows ..> BotonWindows : crea
  FabricaWindows ..> VentanaWindows : crea
  FabricaMac ..> BotonMac : crea
  FabricaMac ..> VentanaMac : crea
\`\`\`

**Qué resuelve**: crear **familias de objetos relacionados** sin especificar sus clases concretas. El cliente solo ve interfaces, se **garantiza la consistencia** (no se mezcla un botón de Windows con una ventana de Mac) y cambiar de familia es cambiar un objeto. Pega: añadir un **tipo de producto** nuevo (una \`Casilla\`) obliga a cambiar \`FabricaGUI\` y todas sus implementaciones.

**Con Prototype**: una sola fábrica, configurada con un **prototipo** de cada producto, que crea clonando.

\`\`\`java
class FabricaPrototipos implements FabricaGUI {
    private final Boton protoBoton; private final Ventana protoVentana;
    FabricaPrototipos(Boton b, Ventana v) { protoBoton = b; protoVentana = v; }
    public Boton crearBoton()     { return protoBoton.clone(); }
    public Ventana crearVentana() { return protoVentana.clone(); }
}

FabricaGUI mac   = new FabricaPrototipos(new BotonMac(), new VentanaMac());
FabricaGUI mixta = new FabricaPrototipos(new BotonMac(), new VentanaOscura());   // familia nueva sin crear clases
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Boton {
    <<interface>>
    +clone() Boton
  }
  class Ventana {
    <<interface>>
    +clone() Ventana
  }
  FabricaPrototipos --> Boton : protoBoton
  FabricaPrototipos --> Ventana : protoVentana
  Boton <|.. BotonWindows
  Boton <|.. BotonMac
  Ventana <|.. VentanaWindows
  Ventana <|.. VentanaMac
  note for FabricaPrototipos "crearBoton(): return protoBoton.clone()"
\`\`\`

**Qué cambia**: ya no hace falta **una subclase de fábrica por familia**; las familias se forman combinando prototipos, incluso **en tiempo de ejecución**, y un prototipo puede estar ya configurado (color, tamaño…) para que sus copias salgan así. Pega: todos los productos deben implementar \`clone()\` bien (copia profunda si tienen referencias).

## 15. Principio abierto-cerrado (diciembre 2019)

**Definición** (Bertrand Meyer): *las entidades software (clases, módulos, funciones…) deben estar abiertas a la extensión y cerradas a la modificación*. Se debe poder añadir comportamiento nuevo **sin cambiar el código que ya funciona**. La clave es depender de **abstracciones** y usar el **enlace dinámico**.

\`\`\`java
// ❌ No lo cumple: cada figura nueva obliga a modificar Dibujo
class Dibujo {
    void dibujar() {
        for (Object f : figuras) {
            if (f instanceof Circulo)         dibujarCirculo((Circulo) f);
            else if (f instanceof Rectangulo) dibujarRectangulo((Rectangulo) f);
        }
    }
}

// ✅ Lo cumple: añadir un Triangulo es crear una clase; Dibujo no se toca
interface Figura { void dibujar(); }
class Triangulo implements Figura { public void dibujar() { … } }
class Dibujo {
    void dibujar() { for (Figura f : figuras) f.dibujar(); }
}
\`\`\`

**Un patrón que lo ejemplifica**: **Strategy**. El contexto depende solo de la interfaz \`Strategy\`, así que un algoritmo nuevo es una \`ConcreteStrategy\` nueva sin tocar el contexto. También valen Decorator (funcionalidad nueva con decoradores nuevos), Observer (observadores nuevos sin tocar el sujeto) o Visitor (operaciones nuevas sin tocar los elementos).

## 16. Visitor: intérprete de expresiones (examen sin fecha)

> *Expression, Number (value), Sum (left, right) y Subtraction (left, right). Aplica la forma genérica de Visitor y escribe el código de un intérprete que evalúe las expresiones. Completa \`int result = …;\` para \`3 + ((3 + 5) - 2)\`. ¿Por qué usar Visitor en vez de añadir un método de evaluar? ¿Qué otro requisito debe darse?*

**Forma genérica**: \`visit\` y \`accept\` reciben un parámetro y devuelven un resultado de tipo \`Object\`, para que sirva para cualquier operación.

\`\`\`java
public interface Visitor {
    Object visit(Number n, Object param);
    Object visit(Sum s, Object param);
    Object visit(Subtraction s, Object param);
}

public interface Expression {
    Object accept(Visitor v, Object param);
}

// En Number, Sum y Subtraction se añade el MISMO método (se escribe una vez):
public Object accept(Visitor v, Object param) { return v.visit(this, param); }   // despacho doble

public class InterpreterVisitor implements Visitor {
    public Object visit(Number n, Object param) {
        return n.value;
    }
    public Object visit(Sum s, Object param) {
        int izq = (int) s.left.accept(this, param);
        int der = (int) s.right.accept(this, param);
        return izq + der;
    }
    public Object visit(Subtraction s, Object param) {
        int izq = (int) s.left.accept(this, param);
        int der = (int) s.right.accept(this, param);
        return izq - der;
    }
}

// main
Visitor interpreter = new InterpreterVisitor();
int result = (int) expression.accept(interpreter, null);
System.out.println(result);   // 9
\`\`\`

\`\`\`mermaid
classDiagram
  direction LR
  class Expression {
    <<interface>>
    +accept(Visitor, Object) Object
  }
  class Visitor {
    <<interface>>
    +visit(Number, Object) Object
    +visit(Sum, Object) Object
    +visit(Subtraction, Object) Object
  }
  Expression <|.. Number
  Expression <|.. Sum
  Expression <|.. Subtraction
  Sum --> Expression : left, right
  Subtraction --> Expression : left, right
  Visitor <|.. InterpreterVisitor
\`\`\`

Aquí se usa \`Object param\` **porque el enunciado pide la forma genérica**. El intérprete en sí no lo necesita: si no se pidiera, bastaría con devolver el resultado.

\`\`\`java
interface Visitor { Object visit(Number n); Object visit(Sum s); Object visit(Subtraction s); }
public Object accept(Visitor v) { return v.visit(this); }
public Object visit(Sum s) { return (int) s.left.accept(this) + (int) s.right.accept(this); }
int result = (int) expression.accept(interpreter);
\`\`\`

**Por qué Visitor y no un \`evaluar()\` en cada expresión**: para poder **añadir operaciones nuevas** (imprimir, comprobar tipos, generar código…) **sin modificar las clases de los nodos**, y tener cada operación entera en **una sola clase** en lugar de repartida por toda la jerarquía.

**Requisito**: que la **jerarquía de elementos sea estable** (casi no se añaden clases de nodos), porque añadir un nodo obliga a cambiar la interfaz \`Visitor\` y todos los visitantes.

## 17. State completo (examen sin fecha)

> *Categoría, propósito y aplicabilidad. Estructura con un diagrama UML y responsabilidades de los participantes. ¿Cómo colaboran? ¿Quién se encarga de las transiciones?*

- **Categoría**: de comportamiento, de objetos.
- **Propósito**: *permitir que un objeto altere su comportamiento cuando cambia su estado interno. Parecerá que cambia de clase.*
- **Aplicabilidad**: el comportamiento depende del estado y debe cambiar en ejecución; las operaciones tienen grandes condicionales (\`switch\`) sobre el estado, repetidos en varios métodos.

\`\`\`mermaid
classDiagram
  direction LR
  class Context {
    -state: State
    +request()
    +setState(State)
  }
  class State {
    <<interface>>
    +handle(Context)
  }
  Context o--> State : state
  State <|.. ConcreteStateA
  State <|.. ConcreteStateB
  note for Context "request(): state.handle(this)"
\`\`\`

| Participante | Responsabilidad |
|---|---|
| \`Context\` | Define la interfaz que usan los clientes y guarda el estado actual. |
| \`State\` | Define la interfaz del comportamiento que depende del estado (las operaciones del contexto). |
| \`ConcreteStateA/B\` | Implementan el comportamiento de un estado concreto. |

**Colaboraciones**: el contexto **delega** en el estado actual las peticiones que dependen del estado, y puede pasarse a sí mismo como parámetro para que el estado acceda a él. Los clientes solo hablan con el contexto: una vez configurado, no tratan con los estados.

**Transiciones**: las puede definir el **contexto** (si el criterio es fijo) o, de forma más flexible y habitual, **cada estado concreto**, que conoce a su sucesor y llama a \`context.setState(...)\`. En ese caso los estados se conocen entre sí.

\`\`\`java
class Cerrada implements EstadoConexion {
    public void abrir(Conexion c) { /* abrir */ c.setEstado(new Abierta()); }   // el estado hace la transición
}
\`\`\`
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

<!--ej-->
**La línea de código que delata a cada patrón:**

\`\`\`java
contexto.setStrategy(new Rapida());                 // Strategy: el cliente elige
conexion.open();  /* y por dentro cambia de estado */ // State
public final void plantilla() { paso1(); paso2(); } // Template Method
historial.push(comando); comando.execute();         // Command
sujeto.attach(observador);                          // Observer
nodo.accept(visitante);                             // Visitor
grupo.add(hoja); grupo.add(otroGrupo);              // Composite
new Negrita(new Cursiva(new Texto("hola")));        // Decorator
Target t = new Adapter(new Adaptee());              // Adapter
protected abstract Product factoryMethod();         // Factory Method
fabrica.createWindow(); fabrica.createButton();     // Abstract Factory
Figure f = prototipo.clone();                       // Prototype
\`\`\`

## Strategy, State y Template Method

| | Strategy | State | Template Method |
|---|---|---|---|
| Mecanismo | Delegación (composición) | Delegación (composición) | Herencia |
| Qué varía | El algoritmo **entero** | El comportamiento de **varias operaciones** según el estado | **Algunos pasos** del algoritmo |
| ¿Quién elige? | El **cliente** | Los propios **estados** (transiciones) | La **subclase** concreta (en compilación) |
| ¿Cambia en ejecución? | Sí, si el cliente la cambia | Sí, solo | No |
| Visible para el cliente | Sí | No (transparente) | No |

<!--ej-->
**El mismo problema («calcular el precio») con los tres:**

\`\`\`java
// STRATEGY: el cliente elige el algoritmo entero
carrito.setTarifa(new TarifaSocio());
carrito.total();

// STATE: el pedido cambia solo de estado y cada estado responde distinto
pedido.pagar();     // Pendiente → Pagado
pedido.cancelar();  // en Pagado: hay que devolver el dinero; en Pendiente: solo se anula

// TEMPLATE METHOD: el padre fija los pasos y la subclase rellena uno
abstract class Factura {
    public final double total() { return base() + impuestos(base()); }
    protected abstract double impuestos(double base);
}
class FacturaCanarias extends Factura { protected double impuestos(double b) { return b * 0.07; } }
\`\`\`

## Decorator, Adapter y Composite (todos «envuelven»)

| | Decorator | Adapter | Composite |
|---|---|---|---|
| ¿Cambia la interfaz? | No | **Sí** | No |
| ¿Añade comportamiento? | **Sí**, antes o después de delegar | A veces (lo que falte para la interfaz) | Aplica la operación a todos los hijos |
| Número de envueltos | Uno | Uno | **Muchos** (hijos) |
| ¿Se anida? | Sí, en cadena | No está pensado para ello | Sí, en árbol |

<!--ej-->
\`\`\`java
class Decorator implements Shape { private Shape c;            public void draw() { c.draw(); extra(); } }
class Adapter   implements Shape { private TextView t;         public void draw() { t.render(); } }
class Composite implements Shape { private List<Shape> hijos;  public void draw() { for (Shape s : hijos) s.draw(); } }
//                 misma interfaz      UNO de la misma interfaz / UNO de OTRA interfaz / MUCHOS de la misma
\`\`\`

## Decorator frente a Strategy

| | Decorator | Strategy |
|---|---|---|
| Intención | **Añade** funcionalidad | **Cambia** cómo se hace |
| Metáfora | Cambia la **piel** | Cambia las **tripas** |
| ¿El objeto lo conoce? | No: el componente no sabe nada de sus decoradores | Sí: el contexto guarda y llama a la estrategia |
| Lista / cadena | Cada decorador conoce al siguiente y puede cortar la cadena | Si hay varias, **el contexto** las recorre; no se conocen entre sí |

<!--ej-->
\`\`\`java
// DECORATOR: desde fuera; el texto no se entera
Mostrable m = new Negrita(new Texto("hola"));

// STRATEGY: desde dentro; el texto conoce su estrategia
Texto t = new Texto("hola");
t.setFormato(new FormatoNegrita());
\`\`\`

## Factorías y Prototype

| | Factoría simple | Factory Method | Abstract Factory | Prototype |
|---|---|---|---|---|
| ¿Patrón GoF? | No | Sí (clases) | Sí (objetos) | Sí (objetos) |
| Quién decide la clase | La factoría (a menudo con un parámetro) | Las **subclases** del creador | La **fábrica concreta** elegida | El **prototipo** que se clona |
| Qué crea | Lo que se le pida | Un producto | Una **familia** de productos | Copias del prototipo |
| Pega principal | Puede repetir condicionales | Una subclase de creador por producto | Difícil añadir tipos de producto | Implementar \`clone\` en todo |
| Añadir tipos en ejecución | No | No | No | **Sí** |

<!--ej-->
\`\`\`java
Pizza a = factoria.createPizza("cheese");          // factoría simple: decide la factoría
Pizza b = new NYPizzaStore().orderPizza("cheese");  // Factory Method: decide la subclase
Pizza c = new CheesePizza(new NYIngredientes());    // Abstract Factory: decide la fábrica (familia)
Pizza d = pizzaDeLaCasa.clone();                    // Prototype: se copia un modelo
\`\`\`

## Command frente a Strategy

Los dos encapsulan comportamiento en un objeto. La **estrategia** es una forma de hacer algo que el contexto usa **cuando la necesita**; el **comando** es una petición concreta (receptor + acción) que se guarda para ejecutarla **más tarde**, deshacerla o registrarla. Sin desacoplamiento temporal no hay Command.

<!--ej-->
\`\`\`java
// STRATEGY: el contexto la usa cuando la necesita, sin guardarla en ningún historial
class Mapa { private Ruta ruta; void calcular(Punto a, Punto b) { ruta.calcular(a, b); } }

// COMMAND: una petición concreta con su receptor y sus datos, lista para ejecutar luego
Command c = new MoverCommand(figura, 10, 0);
historial.push(c);
c.execute();
c.undo();
\`\`\`

## Observer frente a Command

Los dos desacoplan quien lanza algo de quien lo hace. En **Observer** el sujeto avisa a **todos** sus suscritos de que **ha cambiado**; en **Command** un invoker ejecuta **una** petición concreta en un receptor.

<!--ej-->
\`\`\`java
// OBSERVER: «he cambiado» → a TODOS los suscritos
termostato.attach(pantalla); termostato.attach(app);
termostato.setTemperatura(22);   // avisa a pantalla y a app

// COMMAND: «haz esto» → UNA petición a UN receptor
boton.setCommand(new EncenderCalefaccionCommand(caldera));
boton.pulsar();                  // solo la caldera
\`\`\`
`
  }
]);
