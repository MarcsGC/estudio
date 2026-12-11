/* =========================================================
   PREGUNTAS CORTAS DE: Diseño del Software (3º)
   ---------------------------------------------------------
   Cada pregunta:
     tema:      igual que en data/cursos.js
     pregunta:  enunciado
     respuesta: respuesta modelo
     claves:    conceptos que debería tener tu respuesta. Para cada uno:
                  t:   texto que se muestra
                  b:   palabras o trozos que se buscan en tu respuesta
                       (vale con que aparezca uno; sin tildes ni mayúsculas;
                       "a&b" significa que deben aparecer los dos)
     fuente:    opcional (examen del que sale la pregunta)
   ========================================================= */

registrarCortas("3", "ds", [

  // ===== PREGUNTAS DE EXÁMENES =====
  { tema: "T13 · Decorator", fuente: "Examen mayo 2023 y enero 2022", pregunta: "Una tienda necesita imprimir facturas. Algunas llevan cabecera y pie, puede haber más de un tipo de cabecera o pie en la misma factura y su orden puede cambiar (p. ej.: HEADER 1, HEADER 2, SALES TICKET, FOOTER 1). ¿Qué dos patrones solucionan el problema? Describe la estructura de cada uno y cómo se construiría ese ticket.",
    respuesta: "1) Decorator: interfaz Ticket con printTicket(); SalesTicket es el componente concreto; TicketDecorator (abstracto) implementa Ticket y tiene una referencia a otro Ticket que recibe en el constructor. Header1/Header2 imprimen su cabecera y después delegan (ticket.printTicket()); Footer1 delega primero y luego imprime el pie. Construcción: new Header1(new Header2(new Footer1(new SalesTicket()))). La cadena se construye fuera y el cliente (SalesOrder) solo ve un Ticket.\n2) Strategy, con una lista de estrategias: SalesTicket tiene una lista de Header y otra de Footer (interfaces con printHeader()/printFooter()); printTicket() recorre las cabeceras, imprime el cuerpo y recorre los pies. Construcción: ticket.addHeader(new Header1()); ticket.addHeader(new Header2()); ticket.addFooter(new Footer1()).\nDiferencia: el decorador envuelve desde fuera y conoce al siguiente de la cadena; en la lista de estrategias es el contexto quien las recorre y no se conocen entre sí. Ambas cumplen el principio abierto-cerrado.",
    claves: [
      { t: "Decorator", b: ["decorator","decorador"] },
      { t: "Strategy / lista de estrategias", b: ["strategy","estrategia"] },
      { t: "Los decoradores tienen una referencia al Ticket que envuelven", b: ["referencia","envuelv","delega"] },
      { t: "Las cabeceras imprimen antes de delegar y los pies después", b: ["antes&despues","primero&luego","despues"] },
      { t: "Construcción anidada con new", b: ["new header1(new header2","anidad"] },
      { t: "El ticket recorre una lista de cabeceras y otra de pies", b: ["lista","recorre"] }
    ] },
  { tema: "T11 · Adapter", fuente: "Examen mayo 2023 y enero 2022", pregunta: "Explica el patrón Adapter: propósito, estructura de la versión de clases y de la de objetos, y consecuencias (ventajas e inconvenientes) de cada una.",
    respuesta: "Propósito: convertir la interfaz de una clase en otra que es la que esperan los clientes, para que puedan trabajar juntas clases con interfaces incompatibles (también llamado Wrapper). Participantes: Target (interfaz del cliente), Client, Adaptee (clase existente) y Adapter.\nVersión de clases: el adaptador hereda del adaptado e implementa Target; request() llama a specificRequest() heredado. Ventajas: es del mismo tipo que el adaptado y puede redefinir parte de su comportamiento. Inconvenientes: solo adapta una clase concreta (no sus subclases) y la adaptación se decide al crear el objeto (hay que cambiar los new).\nVersión de objetos: el adaptador implementa Target y tiene una referencia al adaptado (composición); request() llama a adaptee.specificRequest(). Ventajas: adapta al adaptado y a todas sus subclases y puede envolver objetos ya existentes en ejecución. Inconvenientes: no es del tipo del adaptado y hay un objeto más.\nEn ambos casos se cumplen SRP y OCP.",
    claves: [
      { t: "Convierte una interfaz en la que espera el cliente", b: ["interfaz&espera","interfaces incompatibles","convierte"] },
      { t: "Target, Adaptee y Adapter", b: ["target&adaptee","adaptado&objetivo"] },
      { t: "Versión de clases: herencia del adaptado", b: ["hereda","herencia"] },
      { t: "Versión de objetos: composición / referencia al adaptado", b: ["composicion","referencia"] },
      { t: "La de clases no adapta las subclases", b: ["subclases"] },
      { t: "La de objetos puede envolver objetos ya existentes", b: ["existentes","ya creados","en ejecucion"] }
    ] },
  { tema: "T3 · Jerarquías", fuente: "Examen mayo 2023 y enero 2022", pregunta: "¿Es correcto este diagrama? Figura es una interfaz; FiguraSinVertice y FiguraConVertice son interfaces que extienden Figura; Círculo implementa FiguraSinVertice y Triángulo implementa FiguraConVertice. Razona la respuesta con un ejemplo de código.",
    respuesta: "Depende. Las interfaces surgen porque un cliente necesita delegar unas responsabilidades: una jerarquía nunca debe surgir como mera clasificación ni para conseguir un árbol equilibrado. Hay que comprobar que cada interfaz tenga al menos un cliente que la use.\nSi solo existe un Dibujo que trabaja con Figura (for (Figura f : figuras) f.dibujar()), las interfaces intermedias sobran. FiguraConVertice estaría justificada si hay un cliente que trabaje solo con ese tipo, por ejemplo una HerramientaVertices con manipula(FiguraConVertice f) que llama a f.getVertices(). Aun así, eso no obliga a crear FiguraSinVertice por simetría: si nadie la usa, sobra.",
    claves: [
      { t: "Depende", b: ["depende"] },
      { t: "Cada interfaz necesita un cliente que la use", b: ["cliente"] },
      { t: "No debe ser una mera clasificación", b: ["clasificacion"] },
      { t: "No se busca un árbol equilibrado / simetría", b: ["equilibrad","simetri"] },
      { t: "Ejemplo de cliente que usa la interfaz intermedia", b: ["herramienta","manipula","getvertices"] }
    ] },
  { tema: "T7 · Factorías", fuente: "Examen mayo 2023 y enero 2022", pregunta: "En ListaDeReproduccion.reproducir() se recorre la lista y, con instanceof, se crea un ReproductorDeVideo si el elemento es un Video o un ReproductorDeAudio si es una Cancion, y luego se llama a reproductor.reproducir(elemento). ¿Cómo eliminarías la lógica condicional? ¿Qué patrón es? ¿Cómo queda el código y quién es cada participante?",
    respuesta: "Con el patrón Factory Method, en su variante de jerarquías de clases paralelas: cada elemento sabe crear su reproductor. La interfaz Elemento declara Reproductor crearReproductor() (público, porque lo llama el cliente); Video devuelve new ReproductorDeVideo() y Cancion devuelve new ReproductorDeAudio().\nCódigo: for (Elemento elemento : elementos) { Reproductor reproductor = elemento.crearReproductor(); reproductor.reproducir(elemento); }\nParticipantes: Creator = Elemento; ConcreteCreator = Video y Cancion; Product = Reproductor; ConcreteProduct = ReproductorDeVideo y ReproductorDeAudio; el cliente que llama al método es ListaDeReproduccion.\nSe consigue eliminar el instanceof (polimorfismo), que la lista no dependa de los reproductores concretos (DIP) y poder añadir nuevos tipos de elemento sin tocarla (OCP).",
    claves: [
      { t: "Factory Method", b: ["factory method","metodo de fabricacion"] },
      { t: "Cada elemento crea su reproductor (crearReproductor)", b: ["crearreproductor","crea su reproductor"] },
      { t: "elemento.crearReproductor() sustituye al instanceof", b: ["elemento.crearreproductor"] },
      { t: "Creator = Elemento y ConcreteCreator = Video/Cancion", b: ["creator"] },
      { t: "Product = Reproductor", b: ["product"] },
      { t: "Jerarquías paralelas", b: ["paralela"] }
    ] },
  { tema: "T3 · Jerarquías", fuente: "Examen 2016", pregunta: "Completa la comparación entre interfaces y clases abstractas: situación en que se originan, quién las crea, si son raíz de la jerarquía, su importancia, qué hacen con las operaciones y el impacto de sus cambios.",
    respuesta: "Origen: las interfaces surgen de la extracción de responsabilidades (un cliente necesita delegar); las clases abstractas, de facilitar nuevas implementaciones y no repetir código.\nCreador: la interfaz, el analista/diseñador; la clase abstracta, el programador.\nRaíz: la interfaz sí; la clase abstracta no.\nImportancia: la interfaz es fundamental (es el enlace dinámico, lo que permite eliminar la lógica condicional); la clase abstracta es comodidad (un mero cortar y pegar).\nOperaciones: la interfaz añade operaciones a las de sus ancestros; la clase abstracta implementa las de sus ancestros y añade operaciones de implementaciones parciales.\nCambios: en la interfaz, impacto alto (es un contrato que afecta a varios programadores); en la clase abstracta, bajo (la interfaz hace de cortafuegos).",
    claves: [
      { t: "Interfaz: extracción de responsabilidades", b: ["responsabilidades"] },
      { t: "Clase abstracta: no repetir código / facilitar implementaciones", b: ["repetir","facilitar"] },
      { t: "Analista/diseñador frente a programador", b: ["analista&programador","disenador&programador"] },
      { t: "La interfaz es raíz; la clase abstracta no", b: ["raiz"] },
      { t: "Interfaz fundamental (enlace dinámico); clase abstracta comodidad", b: ["enlace dinamico","comodidad","cortar y pegar"] },
      { t: "Cambios: alto en la interfaz (contrato), bajo en la abstracta (cortafuegos)", b: ["cortafuegos","contrato"] }
    ] },
  { tema: "T4 · Principios de diseño OO", fuente: "Examen 2016", pregunta: "Define el principio de inversión de dependencias y aplícalo a un diseño en el que la clase Button (con poll()) usa directamente una Lamp con turnOn() y turnOff(). ¿Qué se consigue?",
    respuesta: "DIP: a) los módulos de alto nivel no deben depender de los de bajo nivel, ambos deben depender de abstracciones; b) las abstracciones no deben depender de los detalles, sino los detalles de las abstracciones.\nAplicación: se crea una interfaz (ButtonServer o Switchable) con turnOn() y turnOff(), que pertenece al botón. Button depende solo de esa interfaz (la recibe en el constructor) y en poll() llama a server.turnOn()/turnOff(). Lamp implementa la interfaz.\nSe consigue invertir la dependencia (ahora la lámpara depende de una abstracción), que el botón sea reutilizable con cualquier dispositivo (un motor, una alarma), que se puedan añadir dispositivos sin tocar Button (OCP) y que los cambios de la lámpara no afecten al botón.",
    claves: [
      { t: "Alto y bajo nivel dependen de abstracciones", b: ["abstraccion"] },
      { t: "Los detalles dependen de las abstracciones", b: ["detalles"] },
      { t: "Interfaz con turnOn/turnOff (ButtonServer)", b: ["interfaz","buttonserver","switchable"] },
      { t: "Lamp implementa la interfaz", b: ["lamp&implementa","lampara&implementa"] },
      { t: "Button reutilizable con otros dispositivos", b: ["reutiliza","motor","otros dispositivos"] }
    ] },
  { tema: "T7 · Factorías", fuente: "Examen 2016", pregunta: "Un CreationTool tiene un enum FigureType y en releasedOn(Point endPoint) hace if/else para crear un Rectangle, Circle o Triangle, que añade al dibujo. ¿Qué tiene de malo? Aplica Factory Method para eliminar la lógica condicional y explica qué se consigue.",
    respuesta: "Lo malo: la lógica condicional según el tipo. Cada figura nueva obliga a modificar CreationTool (viola el OCP) y la herramienta depende de todas las figuras concretas (viola el DIP).\nCon Factory Method: CreationTool pasa a ser abstracta, y releasedOn llama a protected abstract Figure createFigure(Point initial, Point end); después añade la figura al dibujo y llama a editor.toolDone(). Subclases RectangleCreationTool, CircleCreationTool y TriangleCreationTool redefinen createFigure devolviendo new Rectangle(initial, end), etc. Las herramientas se crean con new RectangleCreationTool(), new CircleCreationTool()...\nParticipantes: Creator = CreationTool, ConcreteCreator = cada subclase, Product = Figure, ConcreteProduct = Rectangle, Circle, Triangle. Se consigue eliminar el if, que la herramienta solo conozca Figure y añadir figuras con una subclase nueva. Inconveniente: una subclase de herramienta por figura.",
    claves: [
      { t: "Lógica condicional que viola el OCP", b: ["abierto","ocp","condicional"] },
      { t: "createFigure abstracto/protegido", b: ["createfigure"] },
      { t: "Subclases RectangleCreationTool, etc.", b: ["rectanglecreationtool","subclase"] },
      { t: "Creator / ConcreteCreator / Product", b: ["creator","product"] },
      { t: "Una subclase por figura como inconveniente", b: ["subclase por","una subclase"] }
    ] },
  { tema: "T16 · Prototype", fuente: "Examen 2016", pregunta: "Resuelve el mismo problema del CreationTool (if/else sobre FigureType para crear Rectangle, Circle o Triangle) con el patrón Prototype. ¿Cómo queda el código, cómo se crean las tres herramientas y qué se consigue frente a Factory Method?",
    respuesta: "CreationTool recibe en el constructor una figura que hace de prototipo y la guarda en un atributo. En releasedOn(endPoint) hace Figure newFigure = prototype.clone(); newFigure.setBoundingBox(initialPoint, endPoint); y la añade al dibujo. Cada figura implementa clone() devolviendo una copia de sí misma.\nLas herramientas se crean así: new CreationTool(new Rectangle()), new CreationTool(new Circle()), new CreationTool(new Triangle()).\nParticipantes: Client = CreationTool, Prototype = Figure, ConcretePrototype = Rectangle, Circle, Triangle.\nFrente a Factory Method: no hace falta una jerarquía paralela de herramientas (una sola clase) y se pueden crear herramientas para figuras definidas en ejecución, como grupos guardados como plantillas. Inconveniente: todas las figuras deben implementar clone, lo que no siempre es fácil (copia profunda o superficial).",
    claves: [
      { t: "El constructor recibe una figura prototipo", b: ["prototipo","prototype"] },
      { t: "Se crea con prototype.clone()", b: ["clone"] },
      { t: "new CreationTool(new Rectangle())", b: ["new creationtool(new"] },
      { t: "Una sola clase, sin jerarquía paralela de herramientas", b: ["una sola","paralela","sin subclases"] },
      { t: "Figuras definidas en ejecución", b: ["ejecucion","plantilla"] }
    ] },
  { tema: "T6 · Strategy", fuente: "Examen 2016", pregunta: "Patrón Strategy: intención, estructura (participantes y métodos), aplicabilidad y consecuencias. ¿En qué se diferencia del State? ¿Y del Decorator?",
    respuesta: "Intención: definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables, de modo que el algoritmo varíe independientemente de los clientes.\nEstructura: Context (con una referencia a Strategy y contextInterface(), que llama a strategy.algorithmInterface()); «interface» Strategy con algorithmInterface(); ConcreteStrategyA/B/C que la implementan. El cliente crea la estrategia y se la pasa al contexto.\nAplicabilidad: clases que solo se diferencian en su comportamiento; varias versiones de un algoritmo; ocultar datos del algoritmo; sustituir sentencias condicionales; varios aspectos que varían (explosión de subclases) o cambiar en ejecución.\nConsecuencias: familias de algoritmos reutilizables, SRP, evita duplicación y explosión de subclases, cambio dinámico, elimina condicionales, OCP. Inconvenientes: los clientes deben conocer las estrategias, comunicación contexto-estrategia, más objetos.\nFrente a State: misma estructura, pero la estrategia es otra forma de hacer lo mismo, suele tener un método, no hay transiciones y la elige el cliente; el State tiene varios métodos con la signatura del contexto, transiciones y es transparente para el cliente.\nFrente a Decorator: la estrategia cambia la funcionalidad (las tripas, el contexto la conoce); el decorador añade funcionalidad desde fuera (la piel, el componente no lo conoce).",
    claves: [
      { t: "Familia de algoritmos intercambiables", b: ["intercambiable","familia de algoritmos"] },
      { t: "Context, Strategy y ConcreteStrategy", b: ["context&concretestrategy","contexto&estrategia concreta"] },
      { t: "Elimina condicionales / cambio en ejecución", b: ["condicional","ejecucion"] },
      { t: "El cliente debe conocer las estrategias", b: ["conocer las estrategias","cliente&conoc"] },
      { t: "State es transparente y tiene transiciones", b: ["transparente","transicion"] },
      { t: "Decorator añade funcionalidad (piel frente a tripas)", b: ["anade","piel","tripas"] }
    ] },
  { tema: "T14 · Observer", fuente: "Examen 2016", pregunta: "Patrón Observer: intención, aplicabilidad, qué se consigue, estructura con los participantes y sus métodos, y un escenario típico en tiempo de ejecución (diagrama de secuencia descrito con palabras).",
    respuesta: "Intención: definir una dependencia uno a muchos entre objetos, de forma que cuando uno cambie de estado se notifique y actualicen automáticamente todos los que dependen de él (Dependents, Publish-Subscribe).\nAplicabilidad: una abstracción con dos aspectos dependientes; un cambio en un objeto obliga a cambiar otros sin saber cuántos; notificar sin saber quiénes son.\nSe consigue: acoplamiento abstracto y mínimo, variar sujetos y observadores por separado, difusión (broadcast) y añadir observadores sin tocar nada. Inconveniente: actualizaciones inesperadas en cascada.\nParticipantes: Subject (attach, detach, notify), Observer (update), ConcreteSubject (guarda el estado, getState/setState y notifica al cambiar), ConcreteObserver (referencia al sujeto; en update llama a getState y sincroniza su estado).\nSecuencia: observer1 y observer2 hacen attach en el sujeto; un cliente llama a setState; el sujeto llama a notify, que llama a update de observer1, que pide getState; luego update de observer2, que pide getState.",
    claves: [
      { t: "Dependencia uno a muchos", b: ["uno a muchos"] },
      { t: "Se notifica automáticamente a los dependientes", b: ["notific"] },
      { t: "attach / detach / notify", b: ["attach","detach"] },
      { t: "update del observador", b: ["update"] },
      { t: "getState / setState", b: ["getstate","setstate"] },
      { t: "Acoplamiento abstracto o mínimo", b: ["acoplamiento"] }
    ] },

  // T2 · Elementos del modelo de objetos
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "¿Qué cambia al pasar de la programación estructurada a la orientada a objetos según el tema?",
    respuesta: "En la programación estructurada se separan los datos de los algoritmos y se decide qué hay que hacer, repartiéndolo en una jerarquía de funciones. En OO se le pide a alguien que haga algo (tú.hazEsto()): además de decidir el qué, hay que decidir quién lo hace.",
    claves: [
      { t: "Estructurada: datos separados de algoritmos / funciones", b: ["funciones","datos"] },
      { t: "En OO hay que decidir quién", b: ["quien"] },
      { t: "Se le pide a alguien que haga algo (mensajes)", b: ["pide","mensaje"] }
    ] },
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "Define enlace dinámico y polimorfismo y explica por qué el profesor dice que son la esencia de la OO.",
    respuesta: "El enlace dinámico es la asociación, en tiempo de ejecución, entre una petición a un objeto y el método concreto que la atiende. Su consecuencia es el polimorfismo: poder sustituir en ejecución un objeto por otro con la misma interfaz. Es la esencia de la OO porque el emisor no necesita saber a quién envía el mensaje (por ejemplo, el Dibujo llama a figura.dibujar() sin saber si es un círculo o un rectángulo).",
    claves: [
      { t: "Asociación en ejecución petición-método", b: ["ejecucion"] },
      { t: "Sustituir un objeto por otro con la misma interfaz", b: ["sustitu"] },
      { t: "El emisor no sabe a quién envía el mensaje", b: ["no necesita saber","sin saber","no sabe"] }
    ] },
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "¿Qué diferencia hay entre operandos y opciones en los parámetros de un método? Pon el ejemplo de la impresora.",
    respuesta: "Los operandos son la información imprescindible para hacer la operación y suelen ser estables (el documento a imprimir). Las opciones indican formas de hacerla y admiten un valor por defecto (tamaño de papel, color, orientación). Si se pasan como parámetros, añadir una opción nueva (modo ahorro) rompe a todos los clientes. Por eso las opciones deben ser estado del objeto configurado con métodos set: print(document) imprime según cómo esté configurada la impresora.",
    claves: [
      { t: "Operandos imprescindibles", b: ["imprescindible","necesaria"] },
      { t: "Opciones con valor por defecto", b: ["por defecto","predeterminado"] },
      { t: "Las opciones como estado con métodos set", b: ["metodos set","con set","setcolor","setters"] },
      { t: "Una opción nueva rompería a los clientes", b: ["romp","clientes"] }
    ] },
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "¿Qué diferencia hay entre estado concreto y estado abstracto de un objeto?",
    respuesta: "El estado concreto se define por los valores de los atributos y depende de la implementación. El estado abstracto se define por las respuestas del objeto a los mensajes: dos objetos tienen el mismo estado si ante la misma secuencia de mensajes responden igual. El que interesa es el abstracto (ejemplo: una Temperatura que pasa a guardar Celsius en vez de Fahrenheit no cambia de estado, porque responde igual).",
    claves: [
      { t: "Concreto: valores de los atributos", b: ["atributos"] },
      { t: "Abstracto: respuestas a los mensajes / comportamiento", b: ["respuestas","comporta"] },
      { t: "Interesa el abstracto", b: ["abstracto"] }
    ] },
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "¿Cuál es la verdadera razón para usar métodos de acceso en lugar de atributos públicos?",
    respuesta: "Además de controlar la modificación (validar valores y saber quién corrompe los datos), la razón principal es la ocultación de la información o criterio de independencia: una clase solo debe conocer de otra los mensajes que puede recibir. Así se puede cambiar la implementación (guardar la fecha de nacimiento en vez de la edad) sin que getEdad() cambie ni los clientes se enteren.",
    claves: [
      { t: "Ocultación de la información / independencia", b: ["ocultacion","independencia"] },
      { t: "Cambiar la implementación sin afectar a los clientes", b: ["implementacion"] },
      { t: "Controlar / validar la modificación", b: ["valid","control"] }
    ] },
  { tema: "T2 · Elementos del modelo de objetos", pregunta: "¿Cuáles son los pasos de la pequeña guía de diseño basado en responsabilidades?",
    respuesta: "1) Elegir una tarea a realizar (el qué), es decir, extraer la responsabilidad. 2) Decidir quién debe hacerla: una clase o interfaz existente o, si no, una nueva. 3) Decidir los mensajes: atómicos, con los parámetros imprescindibles y aprovechando que el objeto recuerda su estado. 4) Implementarlos sin errores (objetos siempre en estado válido, comprobar parámetros) y sin preocuparse por la eficiencia hasta el final.",
    claves: [
      { t: "Elegir la tarea / responsabilidad", b: ["tarea","responsabilidad"] },
      { t: "Decidir quién la hace", b: ["quien"] },
      { t: "Mensajes atómicos", b: ["atomic"] },
      { t: "Implementar sin preocuparse por la eficiencia hasta el final", b: ["eficiencia"] }
    ] },

  // T3 · Jerarquías
  { tema: "T3 · Jerarquías", pregunta: "¿Qué diferencia hay entre herencia de interfaz y herencia de implementación?",
    respuesta: "La herencia de interfaz declara el compromiso de implementar unos tipos: define tipos y subtipos y es lo que permite el polimorfismo. La herencia de implementación crea una clase a partir de la implementación de otra: es un mecanismo de reutilización de código. Cuando un objeto delega en otro debe exigirle lo que necesita mediante una interfaz.",
    claves: [
      { t: "Interfaz: compromiso de implementar tipos / subtipos", b: ["tipos"] },
      { t: "Implementación: reutilizar código", b: ["reutiliza"] },
      { t: "Delegar mediante interfaces", b: ["interfaz"] }
    ] },
  { tema: "T3 · Jerarquías", pregunta: "¿Cuáles son los dos únicos usos de las clases abstractas? Pon un ejemplo de cada uno.",
    respuesta: "1) Factorizar código propio para eliminar código repetido: AbstractAdepto implementa duerme, trabaja y dameTusPosesiones, comunes a Jubilado y Catedrático, que solo implementan habla. 2) Facilitar la extensión: el autor de un framework acompaña una interfaz de implementaciones predeterminadas, totales o parciales, como Tool y AbstractTool o Drawing y StandardDrawing. La herencia de clases tiene un papel secundario.",
    claves: [
      { t: "Factorizar / no repetir código", b: ["repet","factoriz"] },
      { t: "Facilitar la extensión de un framework", b: ["extension","framework"] },
      { t: "Ejemplo AbstractAdepto", b: ["adepto"] },
      { t: "Ejemplo AbstractTool o StandardDrawing", b: ["abstracttool","standarddrawing"] }
    ] },
  { tema: "T3 · Jerarquías", pregunta: "¿Para qué sirve declarar un método protected abstract en una clase abstracta? Usa el ejemplo de los cantaores.",
    respuesta: "Para separar la parte común obligatoria de la parte específica de una implementación. AbstractCantaor implementa canta(): carraspea, llama a cuandoQuieraMaestro() y esquiva tomates. cuandoQuieraMaestro() es protected abstract y cada subclase (Jubilado, Catedrático) aporta lo que canta. El protected indica que hay que completar una implementación parcial (es el germen del Template Method).",
    claves: [
      { t: "Parte común en la clase base y específica en las subclases", b: ["comun","especific"] },
      { t: "canta llama a cuandoQuieraMaestro", b: ["cuandoquieramaestro"] },
      { t: "Completar una implementación parcial", b: ["parcial"] },
      { t: "Relación con Template Method", b: ["template"] }
    ] },
  { tema: "T3 · Jerarquías", pregunta: "¿Por qué se dice que una jerarquía nunca debe surgir como una mera clasificación?",
    respuesta: "Porque las interfaces surgen de la necesidad de un cliente de delegar unas responsabilidades. Clasificar entidades con relaciones «es un» lleva a preguntas sin respuesta (¿el cuadrado es un rectángulo o al revés?) y a interfaces que nadie usa. No se busca un árbol equilibrado: basta con comprobar que cada interfaz tenga al menos un cliente que la use. Sin cliente, la jerarquía no tiene sentido.",
    claves: [
      { t: "Las interfaces surgen de las necesidades de un cliente", b: ["cliente"] },
      { t: "No buscar un árbol equilibrado", b: ["equilibrad"] },
      { t: "Las relaciones «es un» no sirven", b: ["es un","clasific"] }
    ] },

  // T4 · Principios de diseño OO
  { tema: "T4 · Principios de diseño OO", pregunta: "Enumera y define brevemente los síntomas de un mal diseño.",
    respuesta: "Rigidez: un cambio simple provoca una cascada de cambios. Fragilidad: un cambio rompe partes no relacionadas. Inmovilidad: es difícil separar componentes reutilizables. Viscosidad: es más fácil hacer las cosas mal que bien (del software o del entorno). Complejidad innecesaria: elementos que no se usan por anticipar cambios (YAGNI). Repetición innecesaria: código duplicado. Opacidad: código difícil de entender.",
    claves: [
      { t: "Rigidez", b: ["rigidez"] },
      { t: "Fragilidad", b: ["fragilidad"] },
      { t: "Inmovilidad", b: ["inmovilidad"] },
      { t: "Viscosidad", b: ["viscosidad"] },
      { t: "Complejidad innecesaria", b: ["complejidad"] },
      { t: "Repetición innecesaria", b: ["repeticion"] },
      { t: "Opacidad", b: ["opacidad"] }
    ] },
  { tema: "T4 · Principios de diseño OO", pregunta: "Enuncia los cinco principios SOLID.",
    respuesta: "SRP (responsabilidad única): una clase debe tener un único motivo para cambiar. OCP (abierto-cerrado): abierta a la extensión y cerrada a la modificación. LSP (sustitución de Liskov): los subtipos deben poder sustituir a sus tipos base. ISP (segregación de interfaces): los clientes no deben depender de métodos que no usan. DIP (inversión de dependencias): los módulos de alto y bajo nivel deben depender de abstracciones, y los detalles de las abstracciones.",
    claves: [
      { t: "SRP: un único motivo para cambiar", b: ["unico motivo","una razon"] },
      { t: "OCP: abierto a extensión, cerrado a modificación", b: ["extension&modificacion"] },
      { t: "LSP: subtipos sustituyen a sus tipos base", b: ["sustitu"] },
      { t: "ISP: no depender de métodos que no se usan", b: ["no usan","no utilizan"] },
      { t: "DIP: depender de abstracciones", b: ["abstraccion"] }
    ] },
  { tema: "T4 · Principios de diseño OO", pregunta: "Explica el principio de segregación de interfaces con el ejemplo de Database.",
    respuesta: "Los clientes no deberían depender de métodos que no usan: mejor muchas interfaces específicas que una general. Si mil clientes usan Database con add() y unos pocos necesitan read(), añadir read() a Database obligaría a los mil a depender de un método que no les interesa. La solución es DatabaseV2 extends Database con read(), implementada por AccountWithRead; los clientes antiguos siguen con Database y los nuevos usan DatabaseV2.",
    claves: [
      { t: "No depender de métodos que no se usan", b: ["no usan","no les interesa"] },
      { t: "DatabaseV2 extiende Database", b: ["databasev2"] },
      { t: "Los clientes antiguos no se ven afectados", b: ["antiguos","mil clientes"] }
    ] },
  { tema: "T4 · Principios de diseño OO", pregunta: "Explica los principios GRASP Experto en información y Creador, con el ejemplo de la venta.",
    respuesta: "Experto: asignar la responsabilidad a la clase que tiene la información para cumplirla. Para el total de una venta, Sale calcula el total (conoce sus líneas), SalesLineItem el subtotal (conoce la cantidad y su producto) y ProductSpecification conoce el precio. Ojo: aplicado a la persistencia daría una Sale poco cohesiva y acoplada a la base de datos. Creador: B crea objetos de A si B contiene, registra o usa estrechamente objetos de A, o tiene sus datos de inicialización; Sale crea sus SalesLineItem con makeLineItem. El profesor prefiere la clase con los datos de inicialización.",
    claves: [
      { t: "Experto: quien tiene la información", b: ["informacion"] },
      { t: "Sale, SalesLineItem y ProductSpecification", b: ["saleslineitem","productspecification"] },
      { t: "Creador: contiene, registra, usa o tiene los datos", b: ["contiene","registra"] },
      { t: "El profesor prefiere los datos de inicialización", b: ["inicializacion"] }
    ] },
  { tema: "T4 · Principios de diseño OO", pregunta: "¿Qué dicen los principios GRASP de bajo acoplamiento y alta cohesión? ¿Es malo cualquier acoplamiento?",
    respuesta: "Bajo acoplamiento: asignar responsabilidades de forma que las dependencias entre elementos sean pocas (el acoplamiento mide la fuerza con que un elemento está conectado con otros). Alta cohesión: que las responsabilidades de un elemento estén muy relacionadas (la mejor es la funcional). No todo acoplamiento es malo: sin acoplamiento no hay colaboración y sería un mal diseño OO; el problema es acoplarse a elementos inestables, que pueden cambiar. Kent Beck: el acoplamiento propaga el cambio y la cohesión lo concentra.",
    claves: [
      { t: "Acoplamiento: fuerza de conexión con otros", b: ["conect","dependencias"] },
      { t: "Cohesión: responsabilidades relacionadas", b: ["relacionad"] },
      { t: "Sin acoplamiento no hay colaboración", b: ["colabor"] },
      { t: "El problema son los elementos inestables", b: ["inestable","cambiar"] }
    ] },
  { tema: "T4 · Principios de diseño OO", pregunta: "¿Qué dicen los principios GRASP Polimorfismo, Fabricación pura, Indirección y Variaciones protegidas?",
    respuesta: "Polimorfismo: si el comportamiento varía según el tipo, asignarlo a los tipos con operaciones polimórficas en vez de usar condicionales (regla ONE SWITCH). Fabricación pura: inventar una clase artificial muy cohesiva cuando ninguna del dominio puede asumir la responsabilidad (PersistentStorage). Indirección: poner un objeto intermedio para que dos elementos no se acoplen directamente. Variaciones protegidas: identificar los puntos de variación y rodearlos de una interfaz estable (encapsular lo que varía).",
    claves: [
      { t: "Polimorfismo en vez de condicionales", b: ["condicional","polimorf"] },
      { t: "Fabricación pura: clase inventada (PersistentStorage)", b: ["inventa","persistentstorage","artificial"] },
      { t: "Indirección: objeto intermedio", b: ["intermedi"] },
      { t: "Variaciones protegidas: interfaz estable", b: ["estable"] }
    ] },

  // T5 · Introducción a los patrones
  { tema: "T5 · Introducción a los patrones", pregunta: "¿Qué es un patrón según Christopher Alexander y cuáles son sus elementos?",
    respuesta: "Un patrón describe un problema que se repite una y otra vez en nuestro entorno y el núcleo de su solución, de modo que se pueda usar millones de veces sin hacerlo dos veces igual. Es una regla de tres partes que relaciona un contexto, un problema (con sus fuerzas: requisitos, restricciones y propiedades deseables) y una solución, que en software tiene una estructura estática y un comportamiento dinámico.",
    claves: [
      { t: "Problema que se repite y núcleo de la solución", b: ["repite"] },
      { t: "Contexto, problema y solución", b: ["contexto&problema&solucion"] },
      { t: "Fuerzas", b: ["fuerza"] },
      { t: "Estructura y comportamiento", b: ["estructura&comportamiento"] }
    ] },
  { tema: "T5 · Introducción a los patrones", pregunta: "Enumera las secciones con que el GoF describe cada patrón.",
    respuesta: "Nombre y clasificación, intención, también conocido como, motivación, aplicabilidad, estructura, participantes, colaboraciones, consecuencias, implementación, código de ejemplo, usos conocidos y patrones relacionados.",
    claves: [
      { t: "Intención", b: ["intencion"] },
      { t: "Motivación", b: ["motivacion"] },
      { t: "Aplicabilidad", b: ["aplicabilidad"] },
      { t: "Estructura y participantes", b: ["participantes"] },
      { t: "Colaboraciones", b: ["colaboraciones"] },
      { t: "Consecuencias", b: ["consecuencias"] },
      { t: "Usos conocidos y patrones relacionados", b: ["usos conocidos","relacionados"] }
    ] },
  { tema: "T5 · Introducción a los patrones", pregunta: "¿Cómo clasifica el GoF los patrones? ¿Qué patrones son de ámbito de clases?",
    respuesta: "Por propósito: de creación (creación de objetos), estructurales (composición de clases u objetos) y de comportamiento (cómo interactúan y se reparten responsabilidades). Por ámbito: de clases (relaciones por herencia, fijadas en compilación) y de objetos (relaciones que pueden cambiar en ejecución). Son de clases Factory Method, Adapter (versión de clases), Interpreter y Template Method; el resto son de objetos.",
    claves: [
      { t: "Creación, estructurales y comportamiento", b: ["creacion&estructural&comportamiento"] },
      { t: "Ámbito de clases y de objetos", b: ["clases&objetos"] },
      { t: "Factory Method", b: ["factory method"] },
      { t: "Template Method", b: ["template method"] },
      { t: "Interpreter y Adapter", b: ["interpreter","adapter"] }
    ] },
  { tema: "T5 · Introducción a los patrones", pregunta: "¿Qué dos principios de diseño propone el GoF? Explica el primero.",
    respuesta: "Programar para una interfaz, no para una implementación, y favorecer la composición de objetos frente a la herencia de clases. La herencia se fija en compilación y expone a la subclase a detalles del padre («rompe la encapsulación»). La composición se define en ejecución, accede a los objetos solo por su interfaz y permite sustituirlos; mantiene las clases pequeñas y centradas en una tarea, a cambio de tener más objetos y un comportamiento repartido.",
    claves: [
      { t: "Programar para una interfaz", b: ["interfaz"] },
      { t: "Composición frente a herencia", b: ["composicion"] },
      { t: "La herencia rompe la encapsulación / se fija en compilación", b: ["encapsulacion","compilacion"] },
      { t: "La composición se define en ejecución", b: ["ejecucion"] }
    ] },
  { tema: "T5 · Introducción a los patrones", pregunta: "Cita tres causas de rediseño y los patrones que las evitan.",
    respuesta: "Crear un objeto especificando su clase: Abstract Factory, Factory Method y Prototype. Depender de algoritmos concretos: Strategy, Template Method, Visitor, Iterator y Builder. Extender la funcionalidad mediante herencia: Composite, Decorator, Observer, Strategy, Bridge y Chain of Responsibility. Otras: depender de operaciones concretas (Command), fuerte acoplamiento (Observer, Mediator, Facade…) o no poder modificar una clase (Adapter, Decorator, Visitor).",
    claves: [
      { t: "Crear objetos indicando su clase → factorías / Prototype", b: ["factory","prototype"] },
      { t: "Dependencia de algoritmos → Strategy / Template Method", b: ["strategy","template"] },
      { t: "Extender con herencia → Decorator / Composite", b: ["decorator","composite"] },
      { t: "No poder modificar una clase → Adapter / Visitor", b: ["adapter","visitor"] }
    ] },

  // T6 · Strategy
  { tema: "T6 · Strategy", pregunta: "En el simulador de patos, ¿qué problema aparece con la herencia y cómo lo resuelve Strategy? ¿Qué matiz añade el profesor?",
    respuesta: "Al añadir fly() a Duck todos los patos lo heredan, y al ir redefiniendo (patos de goma, de reclamo, silenciosos) aparece código duplicado y una explosión de subclases, porque volar y graznar varían por separado. Strategy saca esos comportamientos a interfaces FlyBehaviour y QuackBehaviour con implementaciones (FlyWithWings, NoFly, Quack, Squeak, Mute) que Duck compone. Matiz: «no volar» debe ser otra forma válida de volar; si no se cumple Liskov, el patrón no es aplicable.",
    claves: [
      { t: "Explosión de subclases / duplicación", b: ["explosion","duplic"] },
      { t: "FlyBehaviour y QuackBehaviour", b: ["flybehaviour","quackbehaviour","interfaces"] },
      { t: "Duck compone los comportamientos", b: ["compo"] },
      { t: "No volar es otra forma de volar (Liskov)", b: ["liskov","otra forma"] }
    ] },
  { tema: "T6 · Strategy", pregunta: "¿Qué dos formas hay de comunicar el contexto con la estrategia y qué ventajas e inconvenientes tienen?",
    respuesta: "1) El contexto pasa los datos como parámetros: quedan desacoplados, pero puede pasar datos que no se necesitan y hay que asegurarse de que bastan también para estrategias futuras. 2) El contexto se pasa a sí mismo (o la estrategia guarda una referencia): la estrategia pide justo lo que necesita, pero el contexto debe ofrecer una interfaz más elaborada, hay más acoplamiento y puede romperse la ocultación de información.",
    claves: [
      { t: "Pasar los datos como parámetros", b: ["parametro"] },
      { t: "Pasarse a sí mismo", b: ["si mismo","referencia"] },
      { t: "Desacoplamiento frente a datos innecesarios", b: ["desacopl","innecesari"] },
      { t: "Más acoplamiento al pasarse el contexto", b: ["acoplamiento"] }
    ] },
  { tema: "T6 · Strategy", pregunta: "¿Qué propone el libro para las estrategias opcionales y qué prefiere el profesor?",
    respuesta: "El libro propone que el contexto compruebe si tiene una estrategia y, si no, haga un comportamiento por defecto. El profesor prefiere una estrategia predeterminada que crea el propio contexto, por ejemplo Composition() { this(new SimpleCompositor()); }, para no tener que comprobar si es nula.",
    claves: [
      { t: "El libro: comprobar si hay estrategia", b: ["comprob","null","nula"] },
      { t: "Estrategia por defecto creada por el contexto", b: ["por defecto","predeterminada"] },
      { t: "Ejemplo con el constructor", b: ["constructor","this(new"] }
    ] },

  // T7 · Factorías
  { tema: "T7 · Factorías", pregunta: "¿Qué problema tiene el operador new según el tema y qué es una factoría simple?",
    respuesta: "Al hacer new Circle(...) el cliente depende de la clase concreta aunque luego use la interfaz Shape: viola el DIP y el principio de programar para una interfaz. Además, la lógica que decide qué clase crear suele repetirse en varios sitios, violando el OCP. Una factoría simple es una clase con métodos de creación que concentra esa lógica en un solo sitio, de modo que los clientes solo conocen la interfaz; no es un patrón del GoF y no hay que sobrediseñar.",
    claves: [
      { t: "Dependencia de la clase concreta (DIP)", b: ["concreta","inversion","dip"] },
      { t: "La lógica de creación se repite (OCP)", b: ["repite","ocp","abierto"] },
      { t: "Factoría simple: clase con métodos de creación", b: ["metodos de creacion","clase factoria","factoria simple"] },
      { t: "No es un patrón del GoF", b: ["no es un patron","gof"] }
    ] },
  { tema: "T7 · Factorías", pregunta: "Explica Factory Method: intención, participantes y consecuencias.",
    respuesta: "Intención: definir una interfaz para crear un objeto pero dejar que las subclases decidan qué clase instanciar (Virtual Constructor). Participantes: Product (Document), ConcreteProduct (MyDocument), Creator (Application, declara el método de fabricación y lo llama, p. ej. desde newDocument) y ConcreteCreator (MyApplication, lo redefine para devolver el producto concreto). Consecuencias: el creador solo maneja Product y admite cualquier producto nuevo; da ganchos a las subclases; conecta jerarquías paralelas (Figure.createManipulator, público). Inconveniente: obliga a crear una subclase del creador.",
    claves: [
      { t: "Las subclases deciden qué clase instanciar", b: ["subclases"] },
      { t: "Creator y ConcreteCreator", b: ["creator"] },
      { t: "Product y ConcreteProduct", b: ["product"] },
      { t: "Jerarquías paralelas o ganchos", b: ["paralela","gancho","hook"] },
      { t: "Inconveniente: crear subclase del creador", b: ["subclase del creador","crear una subclase"] }
    ] },
  { tema: "T7 · Factorías", pregunta: "Explica Abstract Factory y sus consecuencias.",
    respuesta: "Proporciona una interfaz para crear familias de objetos relacionados sin especificar sus clases concretas (Kit). Ejemplo: WidgetFactory con createWindow y createScrollBar, implementada por MotifWidgetFactory y PMWidgetFactory. Consecuencias: aísla las clases concretas, facilita cambiar de familia (la fábrica concreta aparece una sola vez), promueve la consistencia entre productos (no se mezclan familias), pero dificulta añadir nuevos tipos de producto, porque hay que cambiar la interfaz de la fábrica y todas sus implementaciones.",
    claves: [
      { t: "Familias de objetos relacionados", b: ["familia"] },
      { t: "Sin especificar clases concretas", b: ["concretas"] },
      { t: "Consistencia entre productos", b: ["consisten"] },
      { t: "Difícil añadir nuevos productos", b: ["nuevos tipos","nuevos productos","dificil"] }
    ] },
  { tema: "T7 · Factorías", pregunta: "¿En qué se diferencian una factoría simple, Factory Method y Abstract Factory?",
    respuesta: "La factoría simple es una clase con métodos de creación (no es patrón GoF), que a menudo decide con un parámetro. Factory Method es un método, normalmente protegido, dentro de una clase que hace otras cosas, y la clase concreta la deciden sus subclases (herencia). Abstract Factory es un objeto cuya única responsabilidad es crear una familia de productos, y la familia la decide la fábrica concreta con la que se configura el cliente (composición).",
    claves: [
      { t: "Factoría simple: clase con métodos de creación", b: ["simple"] },
      { t: "Factory Method: deciden las subclases", b: ["subclases"] },
      { t: "Abstract Factory: objeto que crea una familia", b: ["familia"] },
      { t: "Herencia frente a composición", b: ["herencia","composicion"] }
    ] },

  // T8 · Composite
  { tema: "T8 · Composite", pregunta: "Explica el patrón Composite: intención, participantes y colaboraciones.",
    respuesta: "Intención: componer objetos en estructuras de árbol para representar jerarquías todo-parte, de forma que los clientes traten igual a los objetos individuales y a los compuestos. Participantes: Component (Graphic, interfaz común), Leaf (Line, Rectangle, Text: sin hijos), Composite (Picture: guarda sus hijos y es a la vez un Component) y Client. Colaboraciones: si el receptor es una hoja responde ella; si es un compuesto reenvía la petición a sus hijos, quizá haciendo algo antes o después.",
    claves: [
      { t: "Estructuras de árbol / todo-parte", b: ["arbol","todo-parte","todo parte"] },
      { t: "Tratar igual individuales y compuestos", b: ["igual","uniforme"] },
      { t: "Component, Leaf y Composite", b: ["leaf","hoja"] },
      { t: "El compuesto reenvía a sus hijos", b: ["hijos"] }
    ] },
  { tema: "T8 · Composite", pregunta: "¿Qué es el compromiso entre seguridad y transparencia en Composite y qué prefiere el profesor?",
    respuesta: "Es dónde declarar las operaciones de gestión de hijos (add, remove, getChild). En Component dan transparencia (todo se trata igual) pero no seguridad, porque se pueden añadir hijos a una hoja. Solo en Composite dan seguridad (error en compilación) pero se pierde transparencia, porque hojas y compuestos tienen interfaces distintas. El GoF prioriza la transparencia; el profesor normalmente prefiere declararlas solo en el compuesto.",
    claves: [
      { t: "Operaciones de gestión de hijos (add/remove)", b: ["add","hijos"] },
      { t: "En Component: transparencia", b: ["transparencia"] },
      { t: "En Composite: seguridad de tipos", b: ["seguridad"] },
      { t: "El profesor prefiere el compuesto", b: ["profesor&compuesto","profesor&composite"] }
    ] },

  // T9 · State
  { tema: "T9 · State", pregunta: "Explica el patrón State: intención, aplicabilidad y participantes.",
    respuesta: "Intención: permitir que un objeto cambie su comportamiento cuando cambia su estado interno, como si cambiara de clase. Aplicabilidad: el comportamiento depende del estado y este cambia en ejecución, y hay grandes sentencias condicionales sobre el estado repetidas en varias operaciones. Participantes: Context (TCPConnection, interfaz para los clientes y referencia al estado actual), State (TCPState, interfaz del comportamiento dependiente del estado) y ConcreteState (TCPEstablished, TCPListen, TCPClosed).",
    claves: [
      { t: "Cambia de comportamiento al cambiar el estado", b: ["comportamiento&estado"] },
      { t: "Como si cambiara de clase", b: ["cambiara de clase","cambiado de clase","cambia de clase"] },
      { t: "Sustituye condicionales sobre el estado", b: ["condicional"] },
      { t: "Context, State y ConcreteState", b: ["context","contexto"] }
    ] },
  { tema: "T9 · State", pregunta: "En el patrón State, ¿quién puede definir las transiciones entre estados y qué implica cada opción?",
    respuesta: "El patrón no lo especifica. Puede hacerlo el contexto, si el criterio es fijo. Normalmente es más flexible que cada estado concreto decida su sucesor y cuándo, para lo que el contexto ofrece una operación para cambiar el estado (setState); así se añaden estados con nuevas subclases, aunque cada estado conoce al menos a otro (dependencias entre las subclases). Otra alternativa son las tablas de transiciones, que se cambian con datos en vez de código.",
    claves: [
      { t: "El contexto, si el criterio es fijo", b: ["contexto"] },
      { t: "Los propios estados deciden su sucesor", b: ["estados","sucesor"] },
      { t: "Operación setState en el contexto", b: ["setstate","cambiar el estado"] },
      { t: "Pega: los estados se conocen entre sí", b: ["conoce","dependencia"] }
    ] },
  { tema: "T9 · State", pregunta: "Explica las diferencias entre los patrones State y Strategy.",
    respuesta: "Tienen el mismo diagrama de clases, pero: por intención, la estrategia es otra forma de hacer lo mismo y el estado puede hacer cosas muy distintas ante la misma petición; por número de métodos, la estrategia suele tener uno muy cohesivo y el estado varios sin relación; por signatura, los métodos del estado repiten las operaciones públicas del contexto; en State hay transiciones, normalmente decididas por los estados, mientras que las estrategias son independientes; y, sobre todo, State es transparente para el cliente mientras que la estrategia la elige y configura el cliente.",
    claves: [
      { t: "Mismo diagrama de clases", b: ["mismo diagrama","misma estructura"] },
      { t: "Estrategia: otra forma de hacer lo mismo", b: ["lo mismo"] },
      { t: "Número de métodos", b: ["metodo"] },
      { t: "Transiciones entre estados", b: ["transicion"] },
      { t: "State transparente; Strategy la elige el cliente", b: ["transparente"] }
    ] },

  // T10 · Template Method
  { tema: "T10 · Template Method", pregunta: "Explica el patrón Template Method y el principio de Hollywood.",
    respuesta: "Template Method define el esqueleto de un algoritmo en una operación de la clase base y difiere algunos pasos a las subclases, que los redefinen sin cambiar la estructura del algoritmo (ejemplo: Application.openDocument). Da lugar a una inversión de control llamada principio de Hollywood («no nos llames, ya te llamaremos»): es la clase padre la que llama a las operaciones de las subclases y no al revés, como hacen los frameworks.",
    claves: [
      { t: "Esqueleto de un algoritmo", b: ["esqueleto"] },
      { t: "Pasos que redefinen las subclases", b: ["subclases"] },
      { t: "Principio de Hollywood / inversión de control", b: ["hollywood","inversion de control"] },
      { t: "El padre llama a la subclase", b: ["padre","base"] }
    ] },
  { tema: "T10 · Template Method", pregunta: "¿Qué tipos de operaciones puede llamar un template method?",
    respuesta: "Operaciones concretas de otras clases o privadas de la propia clase; operaciones concretas de la clase abstracta con una implementación por defecto que las subclases pueden redefinir (canOpenDocument); operaciones abstractas o primitivas que las subclases deben implementar; factory methods, caso especial de primitiva que crea objetos (createDocument); y operaciones gancho o hooks, vacías por defecto, que las subclases pueden redefinir si quieren (aboutToOpenDocument).",
    claves: [
      { t: "Operaciones concretas / por defecto", b: ["concreta","por defecto"] },
      { t: "Operaciones abstractas o primitivas", b: ["primitiva","abstracta"] },
      { t: "Factory methods", b: ["factory"] },
      { t: "Ganchos (hooks)", b: ["gancho","hook"] }
    ] },

  // T11 · Adapter
  { tema: "T11 · Adapter", pregunta: "En el ejemplo del editor de dibujo, ¿por qué se usa un adaptador TextShape en vez de modificar TextView?",
    respuesta: "TextView es de una biblioteca externa: sin su código fuente no se puede cambiar y, aunque se pudiera, no tiene sentido que una biblioteca dependa de los tipos de una aplicación concreta (Shape). El adaptador TextShape implementa Shape y traduce sus operaciones: boundingBox() llama a getExtent() del TextView, y createManipulator() añade funcionalidad nueva devolviendo un TextManipulator.",
    claves: [
      { t: "Biblioteca externa / sin código fuente", b: ["biblioteca","codigo fuente"] },
      { t: "No debe depender de la aplicación", b: ["depend","aplicacion"] },
      { t: "TextShape implementa Shape", b: ["implementa"] },
      { t: "boundingBox llama a getExtent", b: ["getextent"] }
    ] },

  // T12 · Command
  { tema: "T12 · Command", pregunta: "Explica el patrón Command: intención, participantes y colaboraciones.",
    respuesta: "Intención: encapsular una petición en un objeto, para parametrizar clientes con distintas peticiones, encolarlas o registrarlas y poder deshacerlas (Action, Transaction). Participantes: Command (interfaz con execute), ConcreteCommand (asocia un receptor con una acción), Client (crea el comando y le asigna el receptor), Invoker (MenuItem, guarda el comando y le pide que se ejecute) y Receiver (Document, sabe hacer la operación). Colaboraciones: el cliente crea el comando y lo guarda en el invoker; más tarde el invoker llama a execute(), y el comando llama a las operaciones del receptor.",
    claves: [
      { t: "Encapsular una petición en un objeto", b: ["encapsula&peticion","peticion&objeto"] },
      { t: "Deshacer / encolar / registrar", b: ["deshacer","undo","registrar"] },
      { t: "Invoker", b: ["invoker"] },
      { t: "Receiver / receptor", b: ["receiver","receptor"] },
      { t: "execute()", b: ["execute"] }
    ] },
  { tema: "T12 · Command", pregunta: "¿Qué es el desacoplamiento temporal y por qué es la esencia del patrón Command? ¿Qué no tiene sentido hacer?",
    respuesta: "Command separa quién crea la petición (cliente) de quién la lanza (invoker) y de qué se ejecuta, pero sobre todo cuándo se ejecuta: el comando se guarda y se ejecuta más tarde. Eso es lo que permite la ejecución diferida, las colas, el registro y el deshacer/repetir. Por eso no tiene sentido crear un comando y ejecutarlo inmediatamente en el mismo método: equivale a llamar directamente al receptor (aReceiver.action()), solo que más complicado.",
    claves: [
      { t: "Separar cuándo se ejecuta", b: ["cuando"] },
      { t: "El comando se guarda para ejecutarlo más tarde", b: ["mas tarde","despues","guarda"] },
      { t: "Permite deshacer o ejecución diferida", b: ["deshacer","diferid"] },
      { t: "Crear y ejecutar en el acto no tiene sentido", b: ["inmediatamente","en el acto","no tiene sentido"] }
    ] },

  // T13 · Decorator
  { tema: "T13 · Decorator", pregunta: "Explica el patrón Decorator: intención, estructura y consecuencias.",
    respuesta: "Intención: añadir responsabilidades a un objeto dinámicamente, como alternativa flexible a la herencia (Wrapper). Estructura: Component (interfaz), ConcreteComponent, Decorator (implementa Component y tiene una referencia a un Component) y ConcreteDecorators que hacen algo antes o después de delegar. Consecuencias: más flexible que la herencia (responsabilidades que se añaden y quitan en ejecución, sin explosión de subclases), evita clases sobrecargadas arriba de la jerarquía, es transparente para los clientes y para el componente; se puede añadir lo mismo dos veces y aparecen muchos objetos pequeños.",
    claves: [
      { t: "Añadir responsabilidades dinámicamente", b: ["responsabilidades"] },
      { t: "Alternativa a la herencia", b: ["herencia"] },
      { t: "El decorador es un Component y tiene un Component", b: ["referencia","tiene un"] },
      { t: "Antes o después de delegar", b: ["antes","despues"] },
      { t: "Sin explosión de subclases", b: ["explosion"] }
    ] },
  { tema: "T13 · Decorator", pregunta: "¿En qué se diferencia una cadena de decoradores de una lista de estrategias?",
    respuesta: "En la lista de estrategias es el contexto quien recorre las estrategias y llama a cada una (quizá pasándole el resultado de la anterior); las estrategias no se conocen entre sí y el contexto las conoce (cambian las tripas). En la cadena de decoradores cada decorador sabe que forma parte de una cadena y conoce al siguiente: puede hacer algo antes o después de llamarlo o incluso cortar la cadena; y el componente no sabe nada de sus decoradores (cambian la piel).",
    claves: [
      { t: "El contexto recorre la lista de estrategias", b: ["contexto"] },
      { t: "Las estrategias no se conocen entre sí", b: ["no se conocen"] },
      { t: "El decorador conoce al siguiente", b: ["siguiente"] },
      { t: "Puede cortar la cadena", b: ["cortar"] }
    ] },

  // T14 · Observer
  { tema: "T14 · Observer", pregunta: "Explica los modelos push y pull de actualización en Observer.",
    respuesta: "En el modelo push el sujeto envía a los observadores información detallada sobre el cambio, la necesiten o no; supone que el sujeto sabe algo de lo que necesitan y dificulta añadir observadores que necesiten datos no previstos en la signatura de update. En el modelo pull el sujeto solo avisa de que ha cambiado (quizá pasándose a sí mismo) y cada observador le pide los datos que necesita; refuerza que el sujeto no sabe nada de sus observadores.",
    claves: [
      { t: "Push: el sujeto envía información detallada", b: ["push"] },
      { t: "Pull: los observadores piden los datos", b: ["pull"] },
      { t: "Push dificulta añadir observadores nuevos", b: ["dificulta","nuevos observadores"] },
      { t: "Pull: el sujeto no conoce a los observadores", b: ["no sabe","desconoc"] }
    ] },
  { tema: "T14 · Observer", pregunta: "¿Quién puede lanzar la actualización en Observer y qué ventajas e inconvenientes tiene cada opción?",
    respuesta: "a) Las propias operaciones del sujeto llaman a notify cada vez que cambian su estado: los clientes no tienen que hacer nada, pero varias operaciones seguidas lanzan varias actualizaciones, lo que puede ser ineficiente. b) Los clientes llaman a notify cuando corresponda: pueden esperar a terminar todos los cambios y evitar actualizaciones intermedias, pero tienen una responsabilidad más y pueden olvidarse de hacerlo.",
    claves: [
      { t: "Las operaciones del sujeto", b: ["sujeto"] },
      { t: "Los clientes", b: ["clientes"] },
      { t: "Varias actualizaciones seguidas, ineficiente", b: ["ineficien","varias"] },
      { t: "Los clientes pueden olvidarse", b: ["olvid"] }
    ] },
  { tema: "T14 · Observer", pregunta: "¿Cómo implementa Java el patrón Observer en su modelo de eventos desde el JDK 1.1?",
    respuesta: "Con el modelo de delegación de eventos de JavaBeans. Los objetos evento extienden java.util.EventObject, acaban en -Event y guardan los datos y el origen (TemperatureChangeEvent). Las interfaces de oyentes extienden java.util.EventListener, acaban en -Listener y tienen un método por tipo de evento (temperatureChanged). Los generadores de eventos ofrecen métodos addXxxListener y removeXxxListener y notifican a los oyentes registrados. Sustituyó al modelo del JDK 1.0, basado en herencia.",
    claves: [
      { t: "Modelo de delegación de eventos (JavaBeans)", b: ["delegacion","javabeans"] },
      { t: "EventObject / -Event", b: ["eventobject"] },
      { t: "EventListener / -Listener", b: ["eventlistener","listener"] },
      { t: "addXxxListener / removeXxxListener", b: ["addxxx","removexxx","addtemperature","add y remove"] }
    ] },

  // T15 · Visitor
  { tema: "T15 · Visitor", pregunta: "¿Qué es el despacho doble y por qué lo necesita el patrón Visitor?",
    respuesta: "En Java y C# el enlace dinámico solo se aplica al receptor del mensaje, no a los parámetros: la sobrecarga se elige con el tipo estático. Por eso visit(nodo.expression()) no compila. El despacho doble hace que la operación dependa del tipo de dos objetos: el elemento recibe accept(visitor) (primer despacho, según su clase) y llama a visitor.visit(this) (segundo despacho; como this tiene el tipo concreto, se elige el visit correcto). Lenguajes como CLOS lo tienen de forma nativa.",
    claves: [
      { t: "El enlace dinámico solo se aplica al receptor", b: ["receptor"] },
      { t: "Los parámetros usan el tipo estático", b: ["estatico"] },
      { t: "accept llama a visit(this)", b: ["visit(this)","accept"] },
      { t: "Depende del tipo de dos objetos", b: ["dos objetos","dos receptores","doble"] }
    ] },
  { tema: "T15 · Visitor", pregunta: "¿Cuándo conviene aplicar el patrón Visitor y cuáles son sus consecuencias?",
    respuesta: "Conviene cuando hay una estructura de objetos de distintas clases sobre la que se hacen muchas operaciones distintas y no relacionadas, y las clases de la estructura rara vez cambian. Consecuencias: es fácil añadir operaciones (un visitante nuevo), agrupa las operaciones relacionadas y separa las que no lo están, puede visitar jerarquías distintas y da seguridad de tipos; pero es difícil añadir nuevas clases de elementos, porque cada una obliga a cambiar todos los visitantes, y puede romper la encapsulación. La clave es qué es más probable que cambie: los algoritmos o las clases.",
    claves: [
      { t: "Las clases de la estructura cambian poco", b: ["rara vez","cambian poco","no cambian"] },
      { t: "Fácil añadir operaciones", b: ["anadir operaciones","nuevas operaciones"] },
      { t: "Difícil añadir clases de elementos", b: ["dificil"] },
      { t: "Algoritmos frente a clases", b: ["algoritmo"] }
    ] },

  // T16 · Prototype
  { tema: "T16 · Prototype", pregunta: "Explica el patrón Prototype con el ejemplo del editor de partituras.",
    respuesta: "Prototype especifica los tipos de objetos a crear mediante una instancia prototípica y crea objetos nuevos copiándola. En el editor de partituras, GraphicTool es del framework y no sabe crear notas ni pentagramas; en vez de una subclase de herramienta por símbolo (Factory Method), cada GraphicTool recibe en el constructor un Graphic prototipo y, al usarse, llama a prototype.clone() y añade la copia al documento. Participantes: Prototype (Graphic, declara clone), ConcretePrototype (Staff, WholeNote, HalfNote) y Client (GraphicTool).",
    claves: [
      { t: "Crear copiando una instancia prototípica", b: ["copi","clon"] },
      { t: "GraphicTool recibe el prototipo", b: ["graphictool"] },
      { t: "Evita una subclase por símbolo", b: ["subclase"] },
      { t: "Prototype, ConcretePrototype y Client", b: ["concreteprototype","client"] }
    ] },
  { tema: "T16 · Prototype", pregunta: "¿Cuáles son las ventajas e inconvenientes de Prototype y qué cuestiones de implementación plantea?",
    respuesta: "Ventajas: oculta las clases concretas, permite añadir y quitar productos en ejecución registrando prototipos, definir objetos nuevos cambiando valores o estructura (parece que el usuario crea clases sin programar) y reduce las subclases (sin jerarquía paralela de creadores). Inconveniente: todas las clases deben implementar la clonación, lo que no siempre es fácil. Implementación: un gestor o registro de prototipos (diccionario clave-prototipo), decidir entre copia profunda y superficial (referencias circulares) e inicializar los clones con parámetros o con métodos set tras clonar.",
    claves: [
      { t: "Añadir productos en ejecución", b: ["ejecucion"] },
      { t: "Menos subclases / sin jerarquía de creadores", b: ["subclases"] },
      { t: "Hay que implementar clone en todas las clases", b: ["clon"] },
      { t: "Gestor de prototipos", b: ["gestor","registro"] },
      { t: "Copia profunda o superficial", b: ["profunda","superficial"] }
    ] }
]);
