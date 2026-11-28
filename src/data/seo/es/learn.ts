/**
 * Artículos de aprendizaje en español para el centro /learn/.
 *
 * Cada dato es matemáticamente cierto. Sin estadísticas inventadas,
 * estudios, valoraciones ni afirmaciones de popularidad.
 * Los slugs, la notación matemática, las expresiones `tryExpressions`,
 * las fechas `reviewedOn` y las rutas con prefijo `/es/` NO SE TRADUCEN
 * (salvo el prefijo de locale en `related`).
 */
import type { LearnArticle } from '../types.js';

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'what-is-a-function',
    reviewedOn: '2026-11-28',
    title: '¿Qué es una función? Dominio, rango y notación',
    description:
      'Aprende qué es realmente una función: entradas, salidas, dominio, rango y notación f(x), con ejemplos concretos que puedes graficar tú mismo.',
    sections: [
      {
        heading: 'Una función es una regla con una promesa',
        body: [
          'Una función es una regla que toma cada valor de entrada y le asigna exactamente un valor de salida. Esa palabra «exactamente» hace todo el trabajo: una función nunca puede entregar dos salidas distintas para la misma entrada. Si introduces x = 2, la función te devuelve una respuesta, y si introduces 2 de nuevo mañana, obtienes la misma respuesta. Los matemáticos llaman a este requisito estar «bien definida», y es lo que separa las funciones de tipos más laxos de relaciones entre cantidades.',
          'Considera f(x) = x^2. La entrada 3 produce la salida 9, y la entrada −3 también produce 9. Eso está bien —dos entradas distintas pueden compartir una salida. Lo que no estaría bien es que la regla asignara tanto 9 como 10 a la entrada 3. Entonces la regla no sería una función en absoluto.',
        ],
      },
      {
        heading: 'La notación f(x) y lo que significa',
        body: [
          'La expresión f(x) se lee «f de x», y nombra la salida de la función f cuando la entrada es x. La letra f es solo un nombre; igual podrías usar g, h o costeDe. Escribir f(x) = 2*x + 1 dice: la función f calcula su salida duplicando su entrada y sumando uno. Entonces f(4) = 9, f(−1) = −1, y así sucesivamente.',
          'Esta notación se vuelve poderosa cuando comparas funciones. Si g(x) = x^2, entonces f(g(2)) = f(4) = 9 —metiste la salida de g dentro de f. Encadenar funciones así se llama composición, y la notación facilita rastrear exactamente qué regla se aplica a qué valor. También te permite hablar de toda la función a la vez («f es creciente») en lugar de solo de valores individuales.',
        ],
      },
      {
        heading: 'Dominio: el conjunto de entradas permitidas',
        body: [
          'Toda función tiene un dominio: el conjunto de valores de entrada que acepta. Para f(x) = x^2, cualquier número real vale, así que el dominio son todos los números reales. Pero g(x) = sqrt(x) rechaza las entradas negativas —no hay ningún número real cuyo cuadrado sea negativo—, así que su dominio es x ≥ 0.',
          'A veces el dominio lo restringe la propia regla, y a veces la situación que la función modela. La función h(x) = 1/x excluye x = 0, porque dividir entre cero no está definido. Y si una función modela el precio de n manzanas, su dominio natural podrían ser los números de contar 1, 2, 3, …, aunque la fórmula 2.5*n aceptaría encantada entradas fraccionarias. Cuando trabajes con una función, ten siempre claro qué entradas puede realmente tomar.',
        ],
      },
      {
        heading: 'Rango: el conjunto de salidas producidas',
        body: [
          'El rango es el conjunto de valores de salida que la función produce realmente a medida que la entrada recorre el dominio. Para f(x) = x^2, elevar al cuadrado nunca da un número negativo, y todo número no negativo aparece como algún cuadrado (el cuadrado de su raíz cuadrada). Así que el rango son todos los números y ≥ 0.',
          'Dominio y rango responden preguntas distintas: el dominio pregunta «¿qué puedo meter?» y el rango pregunta «¿qué puede salir?». Para f(x) = 2*x + 1 ambos son todos los números reales, porque duplicar y desplazar puede alcanzar cualquier valor real. Para f(x) = sin(x) el dominio son todos los números reales pero el rango es solo [−1, 1], ya que la onda senoidal oscila entre −1 y 1 eternamente. Fijarse en el rango ayuda a leer una gráfica: es exactamente la extensión vertical de la curva.',
        ],
      },
      {
        heading: 'Leyendo todo esto en una gráfica',
        body: [
          'Una gráfica muestra una función directamente: cada punto (x, y) de la curva dice f(x) = y. El dominio es la sombra de la curva sobre el eje x —el tramo horizontal de puntos que aparecen realmente. El rango es la sombra sobre el eje y. Si la curva se rompe o se detiene, esas rupturas aparecen como huecos en el dominio.',
          'También hay una prueba rápida: la prueba de la recta vertical. Si cada recta vertical que dibujes cruza la curva como máximo una vez, la curva representa una función —porque cada x tiene como máximo una y. Un círculo falla esta prueba (una recta vertical por su centro lo cruza dos veces), y por eso un círculo completo no es la gráfica de una sola función. Prueba a introducir las expresiones de abajo en la calculadora gráfica, ajusta la vista y lee tú mismo el dominio y el rango de cada una.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: dominio y rango de f(x) = sqrt(x − 2)',
        body: [
          'Toma f(x) = sqrt(x − 2) y escribe sqrt(x - 2) en la calculadora. La raíz cuadrada rechaza las entradas negativas, así que la expresión de dentro debe cumplir x − 2 ≥ 0, lo que significa x ≥ 2. El dominio es [2, ∞) —y la gráfica lo confirma: la curva empieza en x = 2 y corre hacia la derecha, sin nada dibujado a la izquierda.',
          'Ahora lee el rango a partir de los valores. f(2) = sqrt(0) = 0, f(3) = sqrt(1) = 1, f(6) = sqrt(4) = 2, f(11) = sqrt(9) = 3. Las salidas empiezan en 0 y suben sin fin, así que el rango es y ≥ 0. Compruébalo en la gráfica: la curva empieza en el punto (2, 0) y sube eternamente, sin bajar nunca del eje x.',
          'Pruébalo tú mismo: cambia el 2 por un 5 escribiendo sqrt(x - 5). Toda la curva se desliza 3 unidades a la derecha, el dominio pasa a ser x ≥ 5 y el punto inicial se mueve a (5, 0) —mientras el rango sigue siendo y ≥ 0. Un solo número cambiado, y el dominio lo siguió exactamente.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sqrt(x)', '1/x', 'sin(x)'],
    keyTakeaways: [
      'Una función asigna exactamente una salida a cada entrada —esa promesa de salida única es la propiedad definitoria.',
      'f(x) es «f de x»: la salida de f en la entrada x. La composición f(g(x)) encadena dos reglas.',
      'El dominio es el conjunto de entradas permitidas; la división entre cero y las raíces cuadradas de negativos son las restricciones clásicas del dominio.',
      'El rango es el conjunto de salidas que la función produce realmente —la extensión vertical de su gráfica.',
      'La prueba de la recta vertical decide si una curva es una función: cualquier recta vertical puede cruzarla como máximo una vez.',
    ],
    faqs: [
      {
        q: '¿Un círculo es una función?',
        a: 'No —un círculo completo no es la gráfica de una función, porque algunas rectas verticales lo cruzan dos veces (falla la prueba de la recta vertical). Sin embargo, la mitad superior del círculo sí lo es: y = sqrt(r^2 − x^2) asigna a cada x exactamente una y, igual que la mitad inferior y = −sqrt(r^2 − x^2).',
      },
      {
        q: '¿Cuál es la diferencia entre dominio y rango?',
        a: 'El dominio es el conjunto de entradas que acepta una función; el rango es el conjunto de salidas que produce realmente. Para sin(x) el dominio son todos los números reales mientras que el rango es [−1, 1].',
      },
      {
        q: '¿Pueden dos entradas distintas dar la misma salida?',
        a: 'Sí. Una función debe dar a cada entrada exactamente una salida, pero entradas distintas pueden compartir una salida —por ejemplo, f(x) = x^2 da f(3) = f(−3) = 9.',
      },
      {
        q: '¿Cuál es el dominio de f(x) = sqrt(x − 2)?',
        a: 'x ≥ 2. La raíz cuadrada necesita una entrada no negativa, así que x − 2 debe ser al menos 0. En la gráfica la curva empieza en (2, 0) y corre hacia la derecha, sin nada a la izquierda de x = 2.',
      },
      {
        q: '¿Cómo leo el rango a partir de una gráfica?',
        a: 'Mira la extensión vertical de la curva —su sombra sobre el eje y. Para f(x) = sqrt(x − 2) la curva empieza en y = 0 y sube eternamente, así que el rango es y ≥ 0.',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/math-functions/sine/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/square-root/',
      '/es/math-functions/reciprocal/',
      '/es/examples/logistic-growth/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-derivatives',
    reviewedOn: '2026-11-28',
    title: 'Derivadas: entender la razón de cambio y la pendiente',
    description:
      'Qué mide una derivada, cómo da la pendiente de una curva y cómo leer el crecimiento, el decrecimiento y los puntos extremos a partir de ella.',
    sections: [
      {
        heading: 'La derivada mide lo rápido que cambian las cosas',
        body: [
          'La derivada de una función es una nueva función que informa, en cada punto, lo rápido que cambia la función original. Si f(x) describe una cantidad —posición, precio, población—, entonces f′(x), la derivada en x, es la razón a la que esa cantidad cambia cuando la entrada es x. Una derivada positiva significa que la cantidad crece; una negativa, que se reduce; cero significa que está momentáneamente plana.',
          'En concreto, f′(x) es la pendiente de la recta tangente a la curva en x. Acércate lo suficiente a casi cualquier curva suave y parece una recta —la recta tangente—, y su inclinación es la derivada. Por eso la derivada tiene un significado geométrico y uno físico a la vez: pendiente en la gráfica, razón de cambio en el mundo.',
        ],
      },
      {
        heading: 'Razón de cambio media frente a instantánea',
        body: [
          'En un intervalo, la razón de cambio media de f desde x = a hasta x = b es (f(b) − f(a)) / (b − a) —elevación sobre avance de la recta secante entre los dos puntos. Así es exactamente como calculas la velocidad media: distancia recorrida dividida entre tiempo transcurrido. Pero no dice nada sobre lo que pasó entre a y b.',
          'La razón de cambio instantánea es lo que obtienes cuando el intervalo se encoge hasta desaparecer: el límite de (f(a+h) − f(a)) / h cuando h tiende a cero. Ese límite, cuando existe, es f′(a). En la práctica la calculadora computa las derivadas numéricamente a partir de esta idea, y puedes ver cómo la recta secante se inclina hasta convertirse en la tangente a medida que el intervalo se encoge. La razón instantánea es lo que muestra el velocímetro; la media es lo que muestra el ordenador de a bordo.',
        ],
      },
      {
        heading: 'Leer el crecimiento y el decrecimiento',
        body: [
          'El signo de la derivada te dice el comportamiento de la función. Donde f′(x) > 0, la función es creciente —la gráfica sube de izquierda a derecha. Donde f′(x) < 0, es decreciente. Donde f′(x) = 0, la tangente es horizontal y la función no está ni subiendo ni bajando momentáneamente.',
          'Toma f(x) = x^2. Su derivada es f′(x) = 2*x, negativa para x < 0 y positiva para x > 0. Efectivamente, la parábola desciende hacia el origen desde la izquierda y asciende alejándose de él a la derecha. Para f(x) = sin(x), la derivada es cos(x): la onda senoidal sube donde el coseno es positivo y baja donde es negativo, con picos planos exactamente donde cos(x) = 0.',
        ],
      },
      {
        heading: 'Puntos críticos y extremos locales',
        body: [
          'Los puntos donde f′(x) = 0 o donde la derivada no existe se llaman puntos críticos, y son los candidatos a máximos y mínimos locales —los picos y valles de la curva. En x = 0, f(x) = x^2 tiene derivada 2*x = 0, y efectivamente (0, 0) es el fondo de la parábola: la función cae, se aplana y luego sube.',
          'Pero una derivada cero no garantiza un pico o un valle. Para f(x) = x^3, la derivada es 3*x^2, que es cero en x = 0 —y sin embargo la función lo atraviesa directamente, aplanándose un instante en un punto de inflexión y siguiendo subiendo. Para clasificar un punto crítico, comprueba si la derivada cambia de signo a su alrededor: de negativo a positivo es un mínimo local, de positivo a negativo es un máximo local, sin cambio no es ninguno.',
        ],
      },
      {
        heading: 'La segunda derivada y la concavidad',
        body: [
          'Derivar dos veces da f′′(x), la segunda derivada —la razón de cambio de la razón de cambio. Geométricamente describe la concavidad: donde f′′(x) > 0 la curva se dobla hacia arriba como una copa (cóncava hacia arriba), y donde f′′(x) < 0 se dobla hacia abajo como un ceño (cóncava hacia abajo).',
          'Para f(x) = x^3, la segunda derivada es f′′(x) = 6*x: negativa a la izquierda del origen, positiva a su derecha. La cúbica se dobla hacia abajo a la izquierda, hacia arriba a la derecha, y cambia de concavidad en x = 0 —ese cambio es un punto de inflexión. La concavidad completa el retrato de la forma de una curva una vez que la primera derivada te ha dicho dónde sube y baja.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: la derivada de f(x) = x² en x = 3',
        body: [
          'Escribe x^2 en la calculadora y abre la herramienta de recta tangente del panel de análisis. Arrastra el punto de tangencia hasta x = 3 y lee la pendiente: es 6. Ese número es la derivada f′(3) —la razón de cambio instantánea de x² en x = 3.',
          'Compruébalo a mano con la regla de la potencia: la derivada de x² es 2x, y 2 × 3 = 6, exactamente lo que informa la herramienta. Prueba con x = 1: la herramienta debería leer 2, y 2 × 1 = 2. En x = 0 la tangente queda plana con pendiente 0 —el fondo de la parábola, donde la función deja de bajar y empieza a subir.',
          'Ahora prueba una curva con dos puntos de giro: escribe x^3 - 3*x y arrastra la tangente a lo largo de ella. La pendiente lee 0 en x = −1 y x = 1 —el pico y el valle— y es negativa entre ellos, donde la curva baja. Esos dos puntos de pendiente cero son exactamente donde la función cambia de dirección.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'sin(x)', 'exp(x)', 'x^2 * sin(x)'],
    keyTakeaways: [
      'La derivada f′(x) es la razón de cambio instantánea de f en x —la pendiente de la recta tangente.',
      'Derivada positiva significa creciente, negativa significa decreciente, cero significa momentáneamente plana.',
      'Los puntos críticos (donde f′ = 0 o no existe) son los candidatos a máximos y mínimos locales; el cambio de signo de f′ los clasifica.',
      'Una derivada cero no siempre marca un extremo —x^3 tiene f′(0) = 0 pero sigue subiendo a través de un punto de inflexión.',
      'La segunda derivada f′′ describe la concavidad: copa hacia arriba donde es positiva, ceño hacia abajo donde es negativa.',
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre razón de cambio media e instantánea?',
        a: 'La razón media en [a, b] es (f(b) − f(a)) / (b − a), la pendiente de la recta secante entre los extremos. La instantánea en a es el límite de ese cociente cuando el intervalo se encoge a cero —la pendiente de la recta tangente, es decir, f′(a).',
      },
      {
        q: 'Si la derivada es cero en un punto, ¿siempre es un máximo o un mínimo?',
        a: 'No. Una derivada cero solo convierte el punto en crítico. Para f(x) = x^3, f′(0) = 0 pero la función sigue creciendo a través de x = 0 (un punto de inflexión). Comprueba si f′ cambia de signo a cada lado para clasificar el punto.',
      },
      {
        q: '¿Qué te dice la segunda derivada?',
        a: 'Describe la concavidad: donde f′′(x) > 0 la curva se dobla hacia arriba (cóncava hacia arriba), y donde f′′(x) < 0 se dobla hacia abajo (cóncava hacia abajo). Los puntos donde cambia la concavidad son puntos de inflexión.',
      },
      {
        q: '¿Cuál es la derivada de x² en x = 3?',
        a: '6. La derivada de x² es 2x, y 2 × 3 = 6. La herramienta de tangente de la calculadora en x = 3 informa la misma pendiente.',
      },
      {
        q: '¿Cómo hallo dónde crece una función?',
        a: 'Busca dónde la derivada es positiva. En la gráfica, ahí es donde la curva sube de izquierda a derecha; con la herramienta de tangente, ahí es donde la pendiente informada es mayor que cero.',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/learn/understanding-integrals/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/cubic/',
      '/es/math-functions/sine/',
      '/es/math-functions/exponential/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-integrals',
    reviewedOn: '2026-11-28',
    title: 'Integrales y el área bajo la curva',
    description:
      'Aprende qué significan las integrales definidas como área con signo, cómo el teorema fundamental las vincula con las derivadas y cuándo usarlas.',
    sections: [
      {
        heading: 'Una integral mide la cantidad acumulada',
        body: [
          'La integral definida ∫ₐᵇ f(x) dx mide la acumulación total de f entre a y b. Si f(x) es una razón —velocidad, lluvia por hora, euros por artículo—, entonces la integral de esa razón en un intervalo es la cantidad total: distancia total, lluvia total, costo total. La integración suma infinitas piezas infinitesimales, dx, cada una ponderada por f(x).',
          'El retrato más directo es geométrico: cuando f(x) es positiva en [a, b], la integral equivale al área encerrada por la curva, el eje x y las rectas verticales x = a y x = b. Cada aplicación de las integrales es alguna versión de esta idea —primero el área, en general la acumulación.',
        ],
      },
      {
        heading: 'Área con signo: por qué el área puede ser negativa',
        body: [
          'Cuando la curva baja del eje x, la integral cuenta esa región como área negativa. La integral es área con signo: las regiones sobre el eje suman, las de debajo restan. Así ∫₀^{2π} sin(x) dx = 0, porque la joroba positiva de 0 a π y el valle negativo de π a 2π tienen áreas exactamente iguales y se cancelan.',
          'Esta cancelación es una virtud, no un defecto: refleja física genuina. Si la velocidad es positiva en la primera mitad de un viaje y negativa en la segunda, la integral da el desplazamiento (cambio neto de posición), que puede ser cero aunque el cuentakilómetros haya acumulado distancia. Si quieres el área total sin importar el signo, integra |f(x)| o integra las partes positiva y negativa por separado.',
        ],
      },
      {
        heading: 'El teorema fundamental del cálculo',
        body: [
          'El teorema fundamental del cálculo une integrales y derivadas como inversas. Si F es una antiderivada de f —es decir, F′(x) = f(x)—, entonces ∫ₐᵇ f(x) dx = F(b) − F(a). En lugar de aproximar un área con miles de rectángulos, evalúas una sola función en dos puntos y restas.',
          'Por eso las integrales se calculan simbólicamente cuando es posible: la antiderivada de 2*x es x^2, así que ∫₀³ 2*x dx = 3² − 0² = 9, y puedes verificar que esto equivale al área de un triángulo de base 3 y altura 6. El teorema convierte el problema difícil (sumar infinitas lonchas) en el problema fácil (evaluar una función dos veces).',
        ],
      },
      {
        heading: 'Área entre dos curvas',
        body: [
          'Las integrales también miden el área atrapada entre dos curvas. Si g(x) ≤ h(x) en [a, b], la región entre ellas tiene área ∫ₐᵇ (h(x) − g(x)) dx. Restas la curva inferior de la superior, convirtiendo el hueco en un problema ordinario de área bajo una curva.',
          'Por ejemplo, entre x = 0 y x = 1 la recta y = x está por encima de la curva y = x². El área entre ellas es ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6. Un error común es olvidar que las curvas pueden cruzarse: donde intercambian papeles, divide la integral en los puntos de cruce e integra |h(x) − g(x)|, o dejarás que el área con signo cancele regiones que deberían sumar.',
        ],
      },
      {
        heading: 'Probar integrales en la calculadora',
        body: [
          'Elige cualquier expresión de abajo y usa las herramientas de integración de la calculadora para sombrear el área bajo la curva entre dos límites. Observa cómo la región sombreada cambia de signo cuando la curva cruza el eje —la herramienta informa el área con signo, así que una onda simétrica como sin(x) en un período completo da neto cero.',
          'Luego prueba la relación con la antiderivada: grafica f(x) y su acumulación derivada de la integral juntas. Donde f es positiva, la curva acumulada sube; donde f es negativa, baja; donde f es cero, se nivela. Esa conexión —la derivada de la acumulación es la función original— es el teorema fundamental en forma visible.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: el área bajo y = x² de 0 a 2',
        body: [
          'Escribe x^2 en la calculadora y sombrea el área bajo la curva entre x = 0 y x = 2. La región sombreada es la integral definida ∫₀² x² dx —y puedes calcularla a mano con el teorema fundamental: una antiderivada de x² es x³/3, así que la integral es 2³/3 − 0³/3 = 8/3, aproximadamente 2,667.',
          'Comprueba la imagen con el número. La región es un triángulo curvo bajo una parábola que sube de 0 a 4 en el intervalo, así que un área un poco menor que 3 es plausible —y 8/3 ≈ 2,667 encaja. Si la herramienta informara 20, sabrías que algo va mal antes de hacer álgebra.',
          'Prueba la misma integral con x^3 - 3*x de 0 a 1: su antiderivada es x⁴/4 − (3/2)x², así que la integral es 1/4 − 3/2 = −5/4. El signo negativo es correcto —la curva baja del eje x en ese intervalo, así que el área con signo es negativa. Sombréala y observa cómo la región queda bajo el eje.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'abs(x - 2)', 'exp(-x^2)'],
    keyTakeaways: [
      'La integral definida ∫ₐᵇ f(x) dx mide la cantidad acumulada —geométricamente, el área bajo la curva cuando f es positiva.',
      'Las integrales calculan área con signo: las regiones bajo el eje x cuentan como negativas y pueden cancelar las de arriba.',
      'El teorema fundamental del cálculo: ∫ₐᵇ f(x) dx = F(b) − F(a), donde F′ = f —derivación e integración se deshacen mutuamente.',
      'El área entre dos curvas es ∫ₐᵇ (superior − inferior) dx; divide la integral dondequiera que las curvas se crucen.',
      'Desplazamiento frente a distancia: la integral de la velocidad da el cambio neto; integrar el valor absoluto da la distancia total recorrida.',
    ],
    faqs: [
      {
        q: '¿Puede una integral definida ser negativa?',
        a: 'Sí. La integral mide área con signo, así que los tramos de la curva bajo el eje x aportan área negativa. Por ejemplo, ∫₀^{2π} sin(x) dx = 0 porque las jorobas positiva y negativa se cancelan exactamente.',
      },
      {
        q: '¿Qué es el teorema fundamental del cálculo?',
        a: 'Dice que si F′(x) = f(x), entonces ∫ₐᵇ f(x) dx = F(b) − F(a). En palabras: para integrar f, encuentra una función cuya derivada sea f, evalúala en los extremos y resta.',
      },
      {
        q: '¿Cómo hallo el área entre dos curvas?',
        a: 'Integra la diferencia superior − inferior en el intervalo: ∫ₐᵇ (h(x) − g(x)) dx donde h es la curva superior. Si las curvas se cruzan dentro de [a, b], divide la integral en cada cruce para que nada se cancele incorrectamente.',
      },
      {
        q: '¿Cuál es la integral de x² de 0 a 2?',
        a: '8/3, aproximadamente 2,667. Una antiderivada de x² es x³/3, así que por el teorema fundamental la integral es 2³/3 − 0 = 8/3.',
      },
      {
        q: '¿Cuál es la diferencia entre una integral definida y una indefinida?',
        a: 'Una integral definida ∫ₐᵇ f(x) dx es un número —el área con signo entre a y b. Una integral indefinida es una familia de funciones, F(x) + C, cuyas derivadas son todas f(x).',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/learn/what-is-a-function/',
      '/es/math-functions/sine/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/absolute-value/',
      '/es/examples/damped-oscillation/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'asymptotes-explained',
    reviewedOn: '2026-11-28',
    title: 'Asíntotas: verticales, horizontales y oblicuas',
    description:
      'Entiende las asíntotas —rectas a las que una gráfica se acerca sin tocar. Cubre asíntotas verticales, horizontales y oblicuas con ejemplos claros.',
    sections: [
      {
        heading: 'Qué es realmente una asíntota',
        body: [
          'Una asíntota es una recta a la que una curva se acerca arbitrariamente cuando la entrada se va a algún extremo —hacia el infinito, o hacia un punto donde la función explota— sin llegar a tocar la recta (en el sentido del límite). La idea clave es el acercamiento, no el contacto: la curva puede pegarse a la recta tanto como quieras, siempre que vayas lo bastante lejos.',
          'Las asíntotas vienen en tres sabores. Las asíntotas verticales son rectas verticales x = a donde la función crece sin cota cerca de a. Las horizontales son rectas horizontales y = L hacia las que la función se asienta cuando x → ±∞. Las oblicuas son rectas diagonales que la función sigue cuando crece aproximadamente lineal en el infinito. Cada tipo se diagnostica de forma distinta, y cada uno te dice algo sobre el comportamiento a largo plazo o cerca de la singularidad.',
        ],
      },
      {
        heading: 'Asíntotas verticales: donde la función explota',
        body: [
          'Una asíntota vertical x = a ocurre donde los valores de la función se disparan hacia +∞ o −∞ cuando x se acerca a a. El ejemplo clásico es f(x) = 1/x en x = 0: mete 0.1 y obtén 10, mete 0.001 y obtén 1000, y no hay ningún valor finito exactamente en 0 porque dividir entre cero no está definido.',
          'Para hallarlas en una función racional, factoriza el denominador: cada factor (x − a) que no se cancele con el numerador suele dar una asíntota vertical en x = a. Pero la cancelación importa —en g(x) = (x^2 − 1)/(x − 1), el factor (x − 1) se cancela, así que x = 1 es un hueco (una discontinuidad removible), no una asíntota. Cuando graficas f(x) = 1/x y amplías hacia x = 0, las dos ramas se separan volando verticalmente, y el muestreo adaptativo de la calculadora debe evitar dibujar una racha engañosa cruzando el hueco.',
        ],
      },
      {
        heading: 'Asíntotas horizontales: el comportamiento final',
        body: [
          'Una asíntota horizontal describe hacia qué tiende la función cuando x crece en cualquier dirección. Si f(x) se acerca a un valor finito L cuando x → ∞ (o x → −∞), entonces y = L es una asíntota horizontal. Para f(x) = 1/x, los valores se encogen hacia 0 cuando x crece —así que y = 0 es la asíntota horizontal.',
          'Para una función racional p(x)/q(x), compara grados: si el grado del denominador es mayor, la asíntota horizontal es y = 0; si los grados son iguales, es y = (coeficiente principal de p) / (coeficiente principal de q); si el grado del numerador es mayor, no hay asíntota horizontal —la función crece sin cota, y posiblemente siga una oblicua en su lugar. Observa que una curva puede cruzar su asíntota horizontal para x moderados; la asíntota solo restringe los extremos lejanos.',
        ],
      },
      {
        heading: 'Asíntotas oblicuas: seguir una recta diagonal',
        body: [
          'Cuando el numerador de una función racional supera exactamente en un grado al denominador, la función crece aproximadamente como una recta en el infinito, y esa recta es la asíntota oblicua. Toma f(x) = (x^2 + 1)/x: la división polinómica da x + 1/x, y cuando x → ±∞, el término 1/x se desvanece, dejando y = x como la asíntota a la que la curva se abraza.',
          'Puedes verificarlo visualmente graficando la función y la recta y = x juntas y alejando mucho la vista: el hueco entre ellas se encoge hasta desaparecer. Las asíntotas oblicuas son más raras en la práctica que los otros dos tipos, pero aparecen siempre que un cociente crece linealmente —por ejemplo en ciertos modelos económicos con costo por unidad más un costo fijo dividido entre la cantidad.',
        ],
      },
      {
        heading: 'Por qué importan las asíntotas al graficar',
        body: [
          'Las asíntotas son el esqueleto de una gráfica: te dicen a dónde debe ir la curva cerca de sus puntos problemáticos y en los extremos, antes de calcular un solo punto intermedio. Esbozar primero las asíntotas —rectas verticales en los puntos de explosión, la guía horizontal u oblicua en el infinito— deja solo rellenar segmentos bien portados entre ellas.',
          'También advierten sobre restricciones del dominio (las asíntotas verticales marcan entradas excluidas) y sobre representaciones engañosas. Un trazador ingenuo puede dibujar una línea casi vertical cruzando una asíntota vertical, conectando las dos ramas como si la función pasara por el hueco. Introduce 1/x en la calculadora, amplía en x = 0 y confirma que ves dos ramas separadas con un hueco genuino —ese hueco es la asíntota hecha visible.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: las asíntotas de f(x) = (2x² + 3)/(x² − 1)',
        body: [
          'Escribe (2*x^2 + 3)/(x^2 - 1) en la calculadora. Empieza con las asíntotas verticales: el denominador es cero cuando x² = 1, así que x = 1 y x = −1. Ningún factor se cancela con el numerador, así que ambas son asíntotas verticales genuinas —la gráfica se dispara hacia el infinito cerca de cada una.',
          'Comprueba la explosión numéricamente. En x = 1,01 el valor es aproximadamente 250,7; en x = 0,99 es aproximadamente −249,2. El signo cambia porque el denominador cambia de signo al cruzar x = 1 mientras el numerador sigue positivo. Amplía en x = 1 y observa cómo las dos ramas se separan volando en direcciones opuestas.',
          'Ahora la asíntota horizontal: el numerador y el denominador tienen el mismo grado, así que la asíntota es y = (coeficiente principal del numerador)/(coeficiente principal del denominador) = 2/1 = 2. Compruébalo lejos: en x = 10 el valor es 203/99 ≈ 2,05, ya cerca de 2, y se sigue acercando a medida que x crece.',
        ],
      },
    ],
    tryExpressions: ['1/x', '(x^2 + 1)/x', '(2*x^2 + 3)/(x^2 - 1)', 'tan(x)'],
    keyTakeaways: [
      'Una asíntota es una recta a la que una curva se acerca arbitrariamente —vertical (x = a), horizontal (y = L) u oblicua (diagonal).',
      'Las asíntotas verticales ocurren donde la función explota a ±∞; en funciones racionales, busca ceros no cancelados del denominador.',
      'Las asíntotas horizontales describen el comportamiento final: compara los grados del numerador y el denominador en funciones racionales.',
      'Cuando el numerador supera en un grado al denominador, la gráfica sigue una asíntota oblicua como y = x.',
      'Una curva puede cruzar una asíntota horizontal con valores moderados de x —la asíntota solo gobierna los extremos lejanos.',
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre una asíntota vertical y un hueco?',
        a: 'Una asíntota vertical x = a es donde la función crece sin cota cerca de a (p. ej., 1/x en x = 0). Un hueco (discontinuidad removible) es donde un factor cancelado dejó la función indefinida en un solo punto pero los valores cercanos se mantienen finitos —p. ej., (x^2 − 1)/(x − 1) se simplifica a x + 1 con un hueco en x = 1.',
      },
      {
        q: '¿Puede una gráfica cruzar su asíntota?',
        a: 'Puede cruzar una asíntota horizontal con x finita —por ejemplo, f(x) = sin(x)/x cruza y = 0 repetidamente, y aun así y = 0 sigue siendo su asíntota horizontal ya que f(x) → 0 cuando x → ±∞. Las asíntotas verticales, en el sentido de cruzarlas, no se cruzan en el propio punto de explosión puesto que la función no está definida allí.',
      },
      {
        q: '¿Cómo hallo la asíntota horizontal de una función racional?',
        a: 'Compara grados: si el grado del denominador es mayor, la asíntota es y = 0; si los grados son iguales, es y = (coeficiente principal del numerador)/(coeficiente principal del denominador); si el grado del numerador es exactamente uno mayor, hay en su lugar una asíntota oblicua (se halla con división polinómica).',
      },
      {
        q: '¿Cuáles son las asíntotas de (2x² + 3)/(x² − 1)?',
        a: 'Asíntotas verticales en x = 1 y x = −1, donde el denominador es cero, y una asíntota horizontal en y = 2, el cociente de los coeficientes principales (ambos grados son iguales).',
      },
      {
        q: '¿Cómo distingo una asíntota vertical de un hueco?',
        a: 'Factoriza la función racional. Un factor del denominador que se cancela con el numerador deja un hueco en ese valor de x; un factor que no se cancela deja una asíntota vertical ahí. La tabla de valores lo confirma: vecinos finitos significan un hueco, vecinos que explotan significan una asíntota.',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/math-functions/reciprocal/',
      '/es/math-functions/tangent/',
      '/es/math-functions/natural-logarithm/',
      '/es/examples/logistic-growth/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'graphing-inequalities',
    reviewedOn: '2026-11-28',
    title: 'Graficar desigualdades en dos variables',
    description:
      'Cómo graficar desigualdades como y > x^2: curvas frontera, líneas discontinuas frente a continuas, sombreado y puntos de prueba, paso a paso.',
    sections: [
      {
        heading: 'De ecuaciones a desigualdades',
        body: [
          'La ecuación y = x^2 dibuja una sola curva: la parábola. La desigualdad y > x^2 pide algo más grande —cada punto (x, y) cuya coordenada y esté por encima de la parábola. En lugar de una curva, la solución es una región entera: el área infinita barrida por encima de la curva. Graficar una desigualdad significa dibujar la frontera y sombrear el lado que la satisface.',
          'Este paso de curva a región es todo el salto conceptual. Una ecuación en dos variables suele describir una curva unidimensional; una desigualdad describe una región bidimensional cuyo borde es esa curva. Cada punto que pruebes o bien pertenece a la región o bien no, y la curva frontera es donde se cumple la igualdad.',
        ],
      },
      {
        heading: 'Curvas frontera: discontinuas frente a continuas',
        body: [
          'El primer paso es graficar la frontera —la ecuación que obtienes al reemplazar el signo de desigualdad por =. Para y ≥ x^2 la frontera es la parábola y = x^2, y se dibuja continua porque sus puntos satisfacen la desigualdad: la frontera está incluida en la solución.',
          'Para desigualdades estrictas (< o >), la frontera se dibuja discontinua, porque los puntos de la propia curva no satisfacen la desigualdad. y > x^2 e y ≥ x^2 difieren solo en la propia parábola, y sin embargo esa diferencia de un punto de grosor importa en problemas de optimización, donde un óptimo situado exactamente sobre una frontera estricta es inalcanzable. La calculadora sigue esta convención: discontinua para estrictas, continua para no estrictas.',
        ],
      },
      {
        heading: 'Sombreado y el método del punto de prueba',
        body: [
          'Una vez dibujada la frontera, esta divide el plano en regiones (normalmente dos). Elige cualquier punto que no esté en la frontera —un punto de prueba—, mételo en la desigualdad y mira si el enunciado es verdadero. Si lo es, sombrea toda la región de ese punto; si no, sombrea el otro lado.',
          'Para y > x^2, el origen (0, 0) es un punto de prueba cómodo —un momento, está en la frontera. Elige (0, 1) en su lugar: 1 > 0 es verdadero, así que sombrea la región sobre la parábola que contiene a (0, 1). Un hábito seguro: verifica siempre que tu punto de prueba no esté en la frontera antes de confiar en el resultado, y confirma con un segundo punto de la región sombreada si la desigualdad es complicada.',
        ],
      },
      {
        heading: 'Sistemas de desigualdades y regiones factibles',
        body: [
          'Los problemas reales suelen implicar varias desigualdades a la vez —un sistema. La solución es el conjunto de puntos que las satisfacen todas simultáneamente: la intersección de las regiones sombreadas individuales. Cada desigualdad nueva solo puede encoger la solución, nunca agrandarla, porque los puntos ahora deben pasar una prueba más.',
          'Este es el corazón geométrico de la programación lineal: restricciones como x ≥ 0, y ≥ 0 y 2*x + 3*y ≤ 12 recortan una región factible poligonal, y el óptimo de un objetivo lineal siempre está en una de sus esquinas. Sombrea cada desigualdad por turno, conserva solo el solapamiento, y la región factible que queda es donde todas las restricciones se cumplen a la vez. Prueba y ≤ x^2 e y ≥ −x juntas para ver una intersección en forma de lente limitada por dos curvas.',
        ],
      },
      {
        heading: 'Leer una gráfica sombreada',
        body: [
          'Una gráfica de desigualdad terminada comunica tres cosas: la frontera (con su significado discontinuo/continuo), la región sombreada de la solución e implícitamente todo lo que queda fuera del sombreado, que no la satisface. Al leer una gráfica así, primero identifica la curva frontera y su rigidez, luego confirma que el sombreado coincide con un rápido punto de prueba mental.',
          'Lecturas erróneas comunes: olvidar que el lado sin sombrear está excluido (no «se desconoce»), confundir una frontera discontinua con una incluida y, en sistemas, sombrear cada desigualdad pero no tomar nunca la intersección. Introduce las expresiones de abajo, alterna entre formas estrictas y no estrictas, y observa cómo cambian el sombreado y el estilo de la frontera mientras el significado de la región cambia exactamente en la curva frontera.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: grafica y > 2x − 1',
        body: [
          'Escribe la desigualdad y > 2*x - 1 (o introduce 2*x - 1 como expresión frontera y sombrea por encima de ella). La frontera es la recta y = 2x − 1, dibujada discontinua porque la desigualdad es estricta —los puntos de la propia recta no satisfacen y > 2x − 1.',
          'Elige un punto de prueba fuera de la recta: el origen (0, 0) es el más fácil. Sustituir da 0 > −1, que es verdadero, así que sombrea el lado que contiene al origen —todo lo que está por encima de la recta. Confirma con un segundo punto: (0, −2) da −2 > −1, falso, así que la región bajo la recta queda sin sombrear.',
          'Ahora cambia el signo y escribe y ≤ 2*x - 1. Dos cosas cambian: la frontera se vuelve continua, porque los puntos de la recta ahora satisfacen la desigualdad, y el sombreado pasa a la región bajo la recta. La única diferencia entre las dos gráficas es la propia frontera —una línea de puntos, incluida o no.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2 - x', 'abs(x)', 'sin(x)'],
    keyTakeaways: [
      'Una desigualdad en dos variables describe una región del plano; su borde es la curva frontera donde se cumple la igualdad.',
      'Dibuja la frontera discontinua para desigualdades estrictas (<, >) y continua cuando la frontera está incluida (≤, ≥).',
      'Usa un punto de prueba fuera de la frontera para decidir qué lado sombrear; reconfirma con un segundo punto en casos complejos.',
      'La solución de un sistema de desigualdades es la intersección de las regiones individuales —cada restricción solo puede encogerla.',
      'En programación lineal, el óptimo de un objetivo lineal sobre una región factible poligonal siempre ocurre en una esquina de esa región.',
    ],
    faqs: [
      {
        q: '¿Cuándo uso una línea discontinua en lugar de una continua?',
        a: 'Usa una frontera discontinua para desigualdades estrictas (< o >), porque los puntos de la frontera no satisfacen la desigualdad. Usa una frontera continua para ≤ o ≥, donde los puntos de la frontera están incluidos en la solución.',
      },
      {
        q: '¿Cómo sé qué lado de la frontera sombrear?',
        a: 'Elige un punto de prueba que no esté en la frontera, sustitúyelo en la desigualdad y sombrea la región que contiene al punto si el enunciado es verdadero —si no, sombrea la otra región.',
      },
      {
        q: '¿Qué es la región factible en un sistema de desigualdades?',
        a: 'Es la intersección de todas las regiones de solución individuales: el conjunto de puntos que satisfacen cada desigualdad a la vez. En programación lineal, el óptimo de un objetivo lineal sobre una región factible poligonal siempre ocurre en una esquina (vértice) de esa región.',
      },
      {
        q: '¿Cómo es la gráfica de y > 2x − 1?',
        a: 'Una recta discontinua y = 2x − 1 con la región por encima sombreada. La frontera es discontinua porque la desigualdad es estricta, y el origen (0, 0) pasa la prueba (0 > −1), así que el lado sombreado es el que contiene al origen.',
      },
      {
        q: '¿Cómo grafico y ≤ 3?',
        a: 'Dibuja la recta horizontal y = 3 continua —la frontera está incluida— y sombrea todo lo que está debajo de ella. Cada punto con coordenada y igual o menor que 3 satisface la desigualdad.',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/absolute-value/',
      '/es/math-functions/square-root/',
      '/es/examples/projectile-motion/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'parametric-vs-cartesian',
    reviewedOn: '2026-11-28',
    title: 'Ecuaciones paramétricas frente a cartesianas',
    description:
      'Ecuaciones cartesianas y = f(x) frente a paramétricas x(t), y(t): qué puede expresar cada una, cuándo usar cada cuál y cómo convertir entre ellas.',
    sections: [
      {
        heading: 'Forma cartesiana: y como función de x',
        body: [
          'La forma cartesiana y = f(x) es la familiar: para cada x, la ecuación te entrega la y. Es el lenguaje natural de las funciones —cada recta vertical corta la gráfica como máximo una vez, así que la curva nunca se repliega sobre sí misma verticalmente. El pensamiento entrada-salida, el dominio y el rango, y la prueba de la recta vertical pertenecen a esta forma.',
          'Pero la forma tiene un límite duro: no puede describir curvas que se enrollan, se auto-intersecan o viajan verticalmente. Un círculo necesita dos ecuaciones cartesianas (mitades superior e inferior); una curva trazada dos veces, o trazada hacia atrás, es inexpresable. Siempre que la posición, la forma o el movimiento son más ricos que «una y por x», la forma cartesiana se queda sin espacio.',
        ],
      },
      {
        heading: 'Forma paramétrica: ambas coordenadas siguen un parámetro',
        body: [
          'Las ecuaciones paramétricas introducen una tercera variable, el parámetro t, y definen x e y por separado: x = x(t), y = y(t). A medida que t recorre su rango, el punto (x(t), y(t)) traza la curva. El círculo unitario se convierte en x = cos(t), y = sin(t) para t en [0, 2π) —un par limpio de ecuaciones, sin partir en mitades, sin ambigüedad de ±.',
          'El parámetro a menudo tiene significado: puede ser el tiempo. Entonces x = t, y = t^2 traza la parábola y = x^2 de izquierda a derecha a medida que t crece, mientras que x = −t, y = t^2 traza la misma parábola de derecha a izquierda. Misma forma, viajes opuestos —una distinción que la forma cartesiana ni siquiera puede enunciar. La forma paramétrica separa cómo es la curva de cómo se recorre.',
        ],
      },
      {
        heading: 'Convertir entre las dos formas',
        body: [
          'Pasar de paramétrica a cartesiana significa eliminar el parámetro. Si x = t e y = t^2, sustituir da y = x^2 directamente. Para x = cos(t), y = sin(t), elevar al cuadrado y sumar usa cos²t + sin²t = 1 para recuperar x² + y² = 1. La eliminación suele ser álgebra más una identidad bien elegida.',
          'La dirección inversa —parametrizar una curva cartesiana— siempre tiene al menos una respuesta trivial: pon x = t, y = f(t). Las parametrizaciones interesantes son las no triviales, como la del círculo de arriba o x = t^2, y = t^4 − 3*t^2 para una curva que revisita puntos. Observa que la conversión puede perder información: eliminar t de x = t, y = t^2 descarta la dirección del recorrido, que solo la forma paramétrica registraba.',
        ],
      },
      {
        heading: 'Cuándo cada forma es la herramienta adecuada',
        body: [
          'Usa la forma cartesiana cuando la relación sea genuinamente funcional —una salida por entrada— y cuando quieras las herramientas del cálculo (derivadas, integrales, búsqueda de raíces) en su escenario más simple. La mayoría de las fórmulas de la ciencia y la economía llegan así.',
          'Usa la forma paramétrica para curvas cerradas, curvas auto-intersecadas y todo lo que implique movimiento o trazado —trayectorias de proyectiles con el tiempo como parámetro, figuras de Lissajous, epiciclos como engranajes. Recurre también a ella cuando una ecuación cartesiana sea torpe: la curva x = y^2 es una parábola tumbada perfectamente buena, pero no es una función de x, mientras que x = t^2, y = t la parametriza sin esfuerzo. Si la curva se enrolla o el viaje importa, ve a lo paramétrico.',
        ],
      },
      {
        heading: 'Ver la diferencia en la calculadora',
        body: [
          'Grafica y = sin(x) en forma cartesiana, luego grafica x = t, y = sin(t) paramétricamente sobre la misma ventana: curvas idénticas, porque la segunda es solo una reparametrización de la primera. Ahora prueba x = sin(t), y = sin(2*t) —una figura de Lissajous— y pregunta qué única ecuación cartesiana y = f(x) podría producirla. Ninguna puede: la curva se cruza a sí misma y asigna múltiples valores de y a una x.',
          'Ajusta el rango de t y observa el trazado: con t de 0 a π obtienes la mitad de la figura, con 0 a 2π la figura entera. Ese control sobre cuánto de la curva se dibuja, y en qué orden, es la ventaja distintiva de la forma paramétrica —y la razón por la que el movimiento, desde proyectiles hasta órbitas planetarias, se modela paramétricamente.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: traza el círculo y la parábola paramétricamente',
        body: [
          'Escribe el par paramétrico x = cos(t), y = sin(t) con el rango de t de 0 a 2*pi. A medida que t barre de 0 a 2π, el punto traza el círculo unitario una vez, empezando en (1, 0) y volviendo ahí —una curva que ninguna ecuación cartesiana y = f(x) puede dibujar.',
          'Comprueba el trazado con la tabla: en t = 0 el punto es (1, 0); en t = π/2 es (0, 1); en t = π es (−1, 0). Ahora reduce el rango de t a 0 a pi y observa cómo el círculo se convierte en un semicírculo —solo se dibuja la mitad superior, porque el parámetro se detuvo a mitad de su recorrido.',
          'Luego traza una curva que ya conoces: x = t, y = t^2 con t de −3 a 3. El resultado es la parábola y = x², y la tabla lo confirma —en t = 2 el punto es (2, 4), en t = −2 es (−2, 4). La misma forma, dos descripciones: la cartesiana dice qué y corresponde a cada x, la paramétrica dice cómo viaja el punto.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'cos(x)', 'sqrt(4 - x^2)'],
    keyTakeaways: [
      'La forma cartesiana y = f(x) da una y por x —no puede describir bucles, segmentos verticales ni auto-intersecciones.',
      'La forma paramétrica x = x(t), y = y(t) traza una curva a medida que t varía; t a menudo representa el tiempo, codificando la dirección del recorrido.',
      'El círculo unitario necesita dos ecuaciones cartesianas pero un solo par paramétrico: x = cos(t), y = sin(t).',
      'Eliminar el parámetro convierte de paramétrica a cartesiana, pero la información de la dirección del recorrido se pierde.',
      'Usa la forma paramétrica cuando la curva se enrolla, se auto-interseca o cuando el viaje a lo largo de ella importa; usa la cartesiana para relaciones funcionales.',
    ],
    faqs: [
      {
        q: '¿Toda curva paramétrica puede escribirse como y = f(x)?',
        a: 'No. Solo las curvas que pasan la prueba de la recta vertical pueden. Un círculo, una figura de Lissajous o cualquier curva que asigne dos valores de y a una x no tiene una única ecuación cartesiana y = f(x) —aunque sus trozos sí puedan escribirse así por separado.',
      },
      {
        q: '¿Qué suele representar el parámetro t?',
        a: 'A menudo el tiempo: x = x(t), y = y(t) describe entonces una posición que evoluciona con el tiempo. Pero t es solo una variable de trazado —vale cualquier intervalo, y la misma curva geométrica puede trazarse con muchas parametrizaciones distintas, hacia adelante o hacia atrás, rápido o despacio.',
      },
      {
        q: '¿Cómo convierto ecuaciones paramétricas a forma cartesiana?',
        a: 'Elimina el parámetro: despeja t en una ecuación (o usa una identidad) y sustituye en la otra. Para x = cos(t), y = sin(t), elevar al cuadrado y sumar da x² + y² = 1 vía cos²t + sin²t = 1.',
      },
      {
        q: '¿Cómo grafico un círculo paramétricamente?',
        a: 'Introduce x = cos(t), y = sin(t) como expresión paramétrica con el rango de t de 0 a 2*pi. A medida que t da una vuelta completa, el punto traza el círculo unitario una vez.',
      },
      {
        q: '¿Qué pasa si cambio el rango de t?',
        a: 'Solo se dibuja parte de la curva. Con t de 0 a pi, el círculo x = cos(t), y = sin(t) se convierte en un semicírculo —el parámetro controla cuánto de la curva se traza.',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/learn/graphing-inequalities/',
      '/es/math-functions/sine/',
      '/es/math-functions/cosine/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/square-root/',
      '/es/examples/lissajous-curve/',
      '/es/examples/projectile-motion/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-piecewise-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones a trozos en una calculadora gráfica',
    description:
      'Grafica funciones a trozos en nuestra calculadora: cada trozo es una expresión paramétrica con su propio rango de t. Guía paso a paso.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Una función a trozos es una función cuya regla cambia según dónde estés en el eje x —una fórmula para x negativas, otra para x mayores que 2, y así sucesivamente. Nuestra calculadora no tiene entrada nativa para funciones a trozos ni expresiones de comparación o indicadoras, así que el flujo de trabajo honesto es este: introduce cada trozo como su propia expresión paramétrica. Elige el tipo paramétrico, pon x = t e y = la fórmula del trozo, y luego pon el rango de t (tMin y tMax) en el intervalo de dominio de ese trozo. Repite para cada trozo, y la gráfica muestra cada fórmula solo donde se aplica su regla.',
          'Toma el ejemplo clásico f(x) = x² para x < 0 y f(x) = 2x + 1 para x ≥ 0. Introduces dos expresiones paramétricas: la primera es x = t, y = t² con el rango de t de −5 a 0; la segunda es x = t, y = 2t + 1 con el rango de t de 0 a 5. Como t hace el papel de x aquí, cada trozo se dibuja exactamente sobre su intervalo. Prueba las dos expresiones de abajo para ver este par en una pantalla —la rama izquierda es el trozo de parábola, que termina en (0, 0), y la rama derecha es el trozo de recta, que empieza en (0, 1). Hay un salto de 1 en x = 0, así que los dos trozos no se encuentran.',
          'Dos notas honestas antes de empezar. Primero, los extremos se dibujan como puntos continuos simples —la calculadora no marca los círculos abiertos frente a los cerrados, así que lee la pertenencia de la frontera a partir de tu definición, no de la imagen. Segundo, donde dos trozos comparten una frontera, dásela al trozo que la posee y verifícala con la tabla de valores.',
        ],
      },
      {
        heading: 'Paso a paso: tu primera gráfica a trozos',
        body: [
          'Empieza con un espacio de trabajo limpio y haz clic en Añadir expresión, luego elige el tipo paramétrico. Obtienes un campo x(t) y un campo y(t). Escribe t en x(t) —esto hace que la coordenada horizontal siga al parámetro directamente, así que t se comporta exactamente como x. En y(t), escribe la fórmula del primer trozo, por ejemplo t^2. Abre los ajustes de la expresión y busca los controles del rango de t: pon tMin = −5 y tMax = 0 para un trozo definido cuando x < 0.',
          'Añade una segunda expresión paramétrica para el siguiente trozo: x(t) = t, y(t) = 2*t + 1, con tMin = 0 y tMax = 5. Aleja la vista hasta que ambas ramas sean visibles. Deberías ver la parábola a la izquierda, terminando en (0, 0), y la recta a la derecha, empezando en (0, 1) —el valor que el trozo de recta da en la frontera. Los dos trozos no se encuentran: hay un salto de 1 en x = 0, porque la definición cambia de regla ahí. Si necesitas un tercer trozo, añade otra expresión paramétrica de la misma forma; no hay límite en cuántos trozos puedes apilar. Si una rama no aparece, comprueba que el rango de t cubre realmente su intervalo y que el tipo de expresión es paramétrico, no cartesiano.',
        ],
      },
      {
        heading: 'Poner el dominio de cada trozo con el rango de t',
        body: [
          'El rango de t es el motor de todo este método, así que merece la pena entenderlo con precisión. Como x = t, el intervalo por el que permites correr a t es exactamente el intervalo sobre el que se dibuja ese trozo. Un trozo definido para x < 2 recibe tMax = 2; un trozo definido para x ≥ −3 recibe tMin = −3. Para un trozo sin límite en un lado —los trozos exteriores de la mayoría de las definiciones— usa un rango generoso como −10 a 10, y deja que la ventana de la gráfica decida qué es visible.',
          'Traduce la desigualdad con cuidado. El trozo x > 1 empieza justo por encima de 1, así que su tMin es 1. El trozo x ≤ 4 corre hasta 4 incluido, así que su tMax es 4. En notación de intervalos el trozo en [−2, 3) recibe tMin = −2 y tMax = 3. Escribe el intervalo de cada trozo junto a su fórmula antes de teclear nada —esta traducción es donde ocurren la mayoría de los errores.',
          'Cuando dos intervalos comparten un punto frontera, solo un trozo puede poseerlo. Para f(x) = x² cuando x ≤ 0 y f(x) = x cuando x > 0, el primer trozo posee la frontera: dale tMax = 0 y dale al segundo trozo tMin = 0. Tu definición es la fuente de verdad para la pertenencia —la calculadora no dibuja ninguna marca distintiva.',
        ],
      },
      {
        heading: 'Extremos: lo que muestra la gráfica (y lo que no)',
        body: [
          'Lo único que este método no puede hacer es dibujar círculos abiertos y cerrados. En papel marcarías un punto con un punto relleno cuando el trozo lo incluye y con un círculo abierto cuando no; la calculadora dibuja cada extremo de la misma forma, como parte de la curva continua. La forma, la pendiente y la posición de cada trozo son todas correctas —solo falta la convención de abierto frente a cerrado, y esa información la llevas desde tu definición escrita.',
          'Por eso, verifica siempre los valores frontera numéricamente: abre la tabla de valores de cada expresión y mira la fila del valor frontera del parámetro. En el ejemplo del salto f(x) = 1 para x < 0 y f(x) = 2 para x ≥ 0, la tabla del primer trozo en t = 0 muestra y = 1 y la del segundo muestra y = 2 —el salto es real, y la tabla lo prueba aunque ambos extremos se dibujen como puntos simples. Si los valores no concuerdan con tu definición, ajusta qué trozo posee la frontera.',
          'Este hábito de verificación también atrapa errores de dominio: un trozo que se dibuja desde un inicio equivocado significa que su tMin está mal, y uno que termina antes significa que su tMax está mal. Compara la tabla en la frontera con tu definición, y el error se revela solo.',
        ],
      },
      {
        heading: 'Ejemplo resuelto: la función valor absoluto',
        body: [
          'La función valor absoluto es el ejercicio clásico a trozos: |x| es igual a −x cuando x < 0 y a x cuando x ≥ 0. Introduce dos expresiones paramétricas: x(t) = t, y(t) = -t con el rango de t de −5 a 0, y x(t) = t, y(t) = t con el rango de t de 0 a 5. El resultado es la familiar forma de V con su esquina exactamente en el origen. Puedes comprobar tu trabajo comparándolo con la expresión integrada de valor absoluto abs(x) introducida como gráfica cartesiana —las dos deberían quedar exactamente una encima de la otra.',
          'La esquina en el origen es un buen recordatorio de un error común: los dos trozos deben coincidir en una frontera compartida si la función es continua ahí. En t = 0, tanto −t como t valen 0, así que la V es perfecta. Si tu definición hace que los trozos no coincidan en una frontera —por ejemplo f(x) = 1 para x < 0 y f(x) = 2 para x ≥ 0— la gráfica muestra correctamente un salto, y lees ese salto a partir de la tabla, no de marcadores especiales.',
          'Un ejemplo de salto que merece la pena probar: f(x) = 1 para x < 0 y f(x) = 2 para x ≥ 0. Dos entradas paramétricas —x = t, y = 1 con t de −5 a 0, y x = t, y = 2 con t de 0 a 5— producen dos rayos horizontales con un salto visible en x = 0. En una TI-84 introducirías los trozos a través del menú Y= con lógica de comparación; aquí el enfoque paramétrico reemplaza esa lógica con una expresión por trozo, un rango de t por intervalo, y la tabla como tu fuente de verdad en cada frontera.',
        ],
      },
    ],
    tryExpressions: ['t^2', '2*t + 1'],
    keyTakeaways: [
      'Grafica cada trozo como una expresión paramétrica x = t, y = trozo(t), con el rango de t puesto en el intervalo de dominio de ese trozo.',
      'Como x = t, t se comporta como x —así que tMin y tMax son simplemente los extremos del intervalo del trozo.',
      'Los extremos se dibujan como puntos simples: la calculadora no marca los círculos abiertos frente a los cerrados, así que lee la pertenencia a partir de tu definición.',
      'Verifica cada valor frontera con la tabla de valores; muestra el número exacto donde los trozos se encuentran o saltan.',
      'Los trozos deben coincidir en las fronteras compartidas para la continuidad —la tabla en el parámetro frontera expone cualquier desajuste.',
    ],
    images: [
      {
        src: '/images/learn/graph-piecewise-functions/graph-1.png',
        alt: 'Gráfica paramétrica de dos trozos: la parábola y = t al cuadrado para t negativas y la recta y = 2 t más 1 para t no negativas, con un salto de 1 en x = 0 — la parábola termina en (0, 0) y la recta empieza en (0, 1).',
        caption:
          'Ambas expresiones de prueba trazadas juntas como trozos paramétricos: y = t² para t de −5 a 0 y y = 2t + 1 para t de 0 a 5. Observa el salto en x = 0: el trozo de parábola termina en (0, 0) y el trozo de recta empieza en (0, 1).',
      },
      {
        src: '/images/learn/graph-piecewise-functions/graph-2.png',
        alt: 'Gráfica paramétrica de la expresión única y = t al cuadrado con x = t, que muestra la rama izquierda de la función a trozos.',
        caption:
          'La primera expresión de prueba sola: x = t, y = t² es el trozo de parábola que forma la rama izquierda (x < 0) de la función a trozos.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo escribir una función a trozos directamente con llaves o lógica si/entonces?',
        a: 'No —la calculadora no tiene entrada nativa para funciones a trozos ni expresiones de comparación o indicadoras. El flujo de trabajo admitido es una expresión paramétrica por trozo: x = t, y = la fórmula del trozo, con un rango de t que coincida con el intervalo de dominio del trozo.',
      },
      {
        q: '¿Por qué mis extremos se ven rellenos aunque la definición excluya el punto?',
        a: 'Los extremos siempre se dibujan como parte de la curva continua; los círculos abiertos frente a los cerrados no se representan. Usa la tabla de valores en el parámetro frontera para ver el valor exacto y confirmar qué trozo posee el punto.',
      },
      {
        q: '¿Puedo graficar una función escalonada así, con una constante distinta en cada intervalo?',
        a: 'Sí —cada escalón constante es su propio trozo: x = t, y = la constante del escalón, con el rango de t cubriendo el intervalo de ese escalón. Apila tantos escalones como necesites y confirma cada salto con la tabla de valores.',
      },
    ],
    related: [
      '/es/learn/parametric-vs-cartesian/',
      '/es/graphing-calculator/',
      '/es/learn/graphing-inequalities/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/absolute-value/',
      '/es/learn/what-is-a-function/',
    ],
  },
  {
    slug: 'find-roots-and-zeros',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar raíces y ceros en una calculadora gráfica',
    description:
      'Halla las raíces y ceros en nuestra calculadora: introduce y = f(x), abre el panel de análisis y marca las intersecciones con el eje x.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Las raíces (ceros) de una función son los valores de x donde su gráfica cruza o toca el eje x —las soluciones de f(x) = 0. En nuestra calculadora el camino directo es: escribe el lado derecho de y = f(x) como expresión cartesiana, luego abre el panel de análisis y elige la herramienta de raíz/cero. La calculadora marca cada intersección con el eje x en la gráfica e informa sus coordenadas. Para y = x² − 4, obtienes marcadores en (−2, 0) y (2, 0) —los dos valores que satisfacen x² − 4 = 0.',
          'Es la misma operación que quizá conozcas de una TI-84, donde pulsas 2nd → TRACE → 2:zero y luego eliges los límites izquierdo y derecho; aquí no hay paso de elegir límites porque el panel de análisis escanea la gráfica visible y marca las raíces que puede ver. El resultado es idéntico: valores de x donde la curva se encuentra con el eje.',
          'Un requisito: la raíz debe ser visible en tu ventana actual. Si la gráfica no muestra intersecciones con el eje x, aleja la vista o desplázate antes de usar la herramienta —marca lo que puede ver, no lo que la función esconde fuera del encuadre.',
        ],
      },
      {
        heading: 'Paso a paso: hallar los ceros de y = x² − 4',
        body: [
          'Introduce x^2 - 4 como expresión cartesiana. Amplía a una ventana estándar para que ambas intersecciones sean visibles —la parábola cruza el eje en x = −2 y x = 2. Abre el panel de análisis y selecciona Raíces. La calculadora coloca marcadores en cada intersección e indica sus coordenadas.',
          'Lee las coordenadas: cada marcador se sitúa en y = 0 por construcción, así que la coordenada x es la raíz. Confirma comprobando el álgebra: (−2)² − 4 = 0 y 2² − 4 = 0. La herramienta es un buscador, no un demostrador —una sustitución rápida como esta es una buena práctica.',
          'Usa la tabla de valores como segunda comprobación: desplázate por la tabla hasta que y cambie de signo entre filas consecutivas, o llegue exactamente a 0. Para x^2 - 4 la tabla muestra y = 0 en x = −2 y x = 2 directamente, lo que confirma ambos marcadores.',
        ],
      },
      {
        heading: 'Raíces múltiples, raíces tangentes y raíces que la herramienta pasa por alto',
        body: [
          'Los polinomios pueden tener varias raíces, y la herramienta marca todas las que ve en la ventana —para x³ − 3x los marcadores caen en x = −√3, x = 0 y x = √3 (aproximadamente −1,732, 0 y 1,732). Si esperas más raíces de las que ves, ensancha la ventana; las raíces fuera del encuadre visible no se informan.',
          'Las raíces tangentes necesitan cuidado: la gráfica de y = (x − 1)² toca el eje en x = 1 sin cruzarlo, porque el valor es cero en exactamente un punto. La herramienta aun así la marca, ya que detecta ceros de la función, no solo cambios de signo. Verifica con sustitución: (1 − 1)² = 0.',
          'Una raíz que la herramienta no puede alcanzar es una oculta por la ventana o por la resolución —una caída muy estrecha que apenas cruza el eje puede escaparse. Amplía las regiones sospechosas y vuelve a ejecutar la herramienta; la tabla, escaneada con pasos finos, es el respaldo fiable.',
        ],
      },
      {
        heading: 'Verificar una raíz numéricamente',
        body: [
          'Los marcadores informan aproximaciones decimales, así que verifícalas. La sustitución es lo más rápido para expresiones simples: mete el valor de x informado de nuevo en la fórmula y confirma que el resultado es 0 (o dentro del redondeo de 0). Para x³ − 3x en x ≈ 1,732: 1,732³ − 3 × 1,732 ≈ 5,196 − 5,196 ≈ 0.',
          'La tabla de valores da una comprobación sistemática. Introduce la expresión, abre su tabla y busca una fila donde y = 0 o donde y cambie de signo entre filas adyacentes —un cambio de signo encierra una raíz entre esos dos valores de x. Reduce el paso de la tabla para precisarla más.',
          'Para comprobaciones repetidas en muchas expresiones, mantén un hábito: grafica, marca y luego sustituye. La gráfica halla candidatos, el marcador informa coordenadas y la sustitución prueba la respuesta. Cada paso lleva segundos y juntos eliminan lecturas erróneas.',
        ],
      },
      {
        heading: 'Cuando no hay raíces',
        body: [
          'Algunas funciones nunca tocan el eje x, y la respuesta honesta es que no hay raíces reales. y = x² + 1 siempre es al menos 1, así que su gráfica flota por encima del eje y la herramienta no informa nada. Lo mismo vale para y = exp(x), que se acerca al eje pero nunca lo alcanza.',
          'Distingue «sin raíces» de «raíces fuera de la ventana»: antes de concluir, aleja mucho la vista. Si una ventana amplia sigue sin mostrar intersecciones, es probable que la función no tenga ninguna. Una comprobación final es la herramienta de mínimo/máximo local —si el punto más bajo de y = x² + 1 está en (0, 1), la gráfica se mantiene demostrablemente por encima del eje.',
          'Recuerda que esta herramienta solo halla raíces reales. Una cuadrática con discriminante negativo, como x² + 1 = 0, no tiene soluciones reales, así que no hay nada que marcar en una gráfica de valores reales. Eso no es un fallo de la herramienta; es la respuesta correcta en la recta numérica real.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^3 - 3*x'],
    keyTakeaways: [
      'Las raíces son los valores de x donde f(x) = 0 —las intersecciones con el eje x de la gráfica.',
      'Escribe el lado derecho como expresión cartesiana, abre el panel de análisis y elige Raíces para marcar cada intersección visible con el eje x.',
      'La herramienta solo marca raíces dentro de la ventana actual —aleja la vista si esperas raíces que no puedes ver.',
      'Confirma cada raíz por sustitución o con la tabla de valores, especialmente donde la gráfica solo toca el eje.',
      'Una gráfica que nunca se encuentra con el eje no tiene raíces reales; el resultado correcto es una lista vacía de marcadores.',
    ],
    images: [
      {
        src: '/images/learn/find-roots-and-zeros/graph-1.png',
        alt: 'Gráfica de y = x al cuadrado menos 4 e y = x al cubo menos 3 x con marcadores de raíz en cada intersección con el eje x.',
        caption:
          'Ambas expresiones de prueba trazadas juntas: y = x² − 4 muestra raíces en x = −2 y x = 2, mientras que y = x³ − 3x muestra tres raíces cerca de x = −1,732, 0 y 1,732. Observa cómo cada marcador se sitúa exactamente donde su curva cruza el eje.',
      },
      {
        src: '/images/learn/find-roots-and-zeros/graph-2.png',
        alt: 'Gráfica de la parábola y = x al cuadrado menos 4 con marcadores de raíz en sus dos intersecciones con el eje x.',
        caption:
          'La primera expresión de prueba sola: y = x² − 4 cruza el eje x en x = −2 y x = 2, las dos soluciones de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre una raíz y un cero?',
        a: 'Son lo mismo: un cero de f es un valor de x con f(x) = 0, y una raíz de la ecuación f(x) = 0 es ese mismo valor de x. Nuestro panel de análisis llama a la herramienta Raíces; ambas palabras significan las intersecciones con el eje x.',
      },
      {
        q: '¿Por qué la herramienta informa una raíz con un valor de y diminuto distinto de cero?',
        a: 'Las coordenadas del marcador son aproximaciones numéricas, así que el redondeo puede dejar una y microscópica distinta de cero. Léela como cero —y confirma sustituyendo el valor de x de nuevo en tu expresión.',
      },
      {
        q: '¿Puedo hallar dónde se intersecan dos gráficas?',
        a: 'Sí —usa los marcadores de intersección del panel de análisis con ambas gráficas visibles; marca los puntos que las dos curvas comparten. Las intersecciones de y = f(x) con la recta y = 0 son exactamente las raíces de f.',
      },
    ],
    related: [
      '/es/learn/graph-piecewise-functions/',
      '/es/examples/projectile-motion/',
      '/es/graphing-calculator/',
      '/es/scientific-calculator/',
      '/es/math-functions/quadratic/',
      '/es/learn/understanding-derivatives/',
    ],
  },
  {
    slug: 'graph-polar-equations',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar ecuaciones polares en una calculadora gráfica',
    description:
      'Grafica r = f(θ) en nuestra calculadora: cambia el tipo de expresión a polar, escribe el lado derecho en theta y barre θ de 0 a 2π.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Una ecuación polar describe una curva con r = f(θ): la distancia r desde el origen en el ángulo θ. Para graficar una en nuestra calculadora, añade una expresión y cambia su tipo de cartesiano a polar, luego escribe el lado derecho usando theta como variable —por ejemplo 2*sin(3*theta) da r = 2 sin(3θ). La gráfica se dibuja barriendo θ a través de su rango, así que una imagen completa suele necesitar θ de 0 a 2π.',
          'Prueba las tres expresiones de abajo en modo polar: 2*sin(3*theta) dibuja una rosa de tres pétalos, 1 + cos(theta) dibuja una cardioide (una curva con forma de corazón), y la constante 3 dibuja un círculo de radio 3 centrado en el origen. Ver las tres juntas muestra cómo fórmulas r(θ) distintas producen formas completamente distintas con el mismo mecanismo.',
          'Recuerda que theta es una variable reservada en esta calculadora —como x y t, no puede convertirse en un deslizador. Eso es exactamente lo que quieres aquí: θ es el parámetro de barrido, no un valor que arrastras. Si necesitas un parámetro ajustable dentro de una fórmula polar, usa un identificador libre como a, y el deslizador aparece automáticamente.',
        ],
      },
      {
        heading: 'Paso a paso: graficar una rosa polar',
        body: [
          'Haz clic en Añadir expresión y cambia el tipo de expresión a polar —esto reemplaza el campo y = por un campo r =. Escribe 2*sin(3*theta) en el campo r, usando multiplicación explícita entre 2 y sin. Si escribes 2sin(3theta) sin el asterisco, el analizador no lo entenderá, así que mantén el * en cada producto.',
          'Pon el rango de θ en un barrido completo: θ de 0 a 2*pi. Un rango parcial dibuja una rosa parcial —útil más tarde para estudiar cómo se traza la curva, pero para la flor completa quieres los 2π enteros. Amplía para que la ventana abarque aproximadamente de −3 a 3 en ambos ejes, ya que esta rosa se extiende 2 unidades desde el origen en todas las direcciones.',
          'Lee el resultado: la gráfica traza tres pétalos idénticos. El «3» en 3θ es lo que hace tres pétalos —en general, r = a sin(nθ) con n impar produce n pétalos, y con n par produce 2n pétalos. Cambia el 3 por un 2 y observa cómo la rosa se redibuja con cuatro pétalos; es la forma más rápida de interiorizar la regla.',
        ],
      },
      {
        heading: 'Formas polares clásicas que conviene conocer',
        body: [
          'Una pequeña biblioteca de formas cubre la mayoría de lo que encontrarás. Los círculos centrados en el origen son constantes: r = 3 es un círculo de radio 3. Los círculos que pasan por el origen vienen de r = a cos(θ) o r = a sin(θ), que dan círculos de diámetro |a| situados sobre el eje x y el eje y respectivamente.',
          'Las cardioides y las limaçons viven en la familia r = a ± b cos(θ) (o sin). Cuando a = b, como en 1 + cos(theta), obtienes la cardioide —una forma de corazón con su cúspide en el origen. Cuando a > b obtienes una limaçon abollada o convexa sin bucle interior; cuando a < b la curva desarrolla un bucle interior.',
          'Las rosas son r = a sin(nθ) o r = a cos(nθ). La amplitud a fija la longitud del pétalo; la frecuencia n fija el número de pétalos (n pétalos para n impar, 2n para n par). Las espirales como r = theta necesitan un rango de θ más largo —prueba θ de 0 a 6*pi para ver cómo la espiral se enrolla hacia fuera.',
        ],
      },
      {
        heading: 'Consejos sobre la ventana y el rango de θ',
        body: [
          'Las gráficas polares castigan más las ventanas malas que las cartesianas, porque la curva se enrolla alrededor del origen. Si tu rosa se ve recortada, aleja la vista simétricamente hasta que toda la forma quepa; la ventana cuadrada por defecto suele ser la correcta una vez escalada. Como r puede ser negativa, la curva puede extenderse en sentido opuesto a donde apunta θ —eso es comportamiento polar normal, no un error.',
          'El rango de θ controla cuánto de la curva se dibuja. Un 0 a 2π completo termina cada forma estándar; los rangos más cortos dibujan arcos parciales, lo que es útil para ver cómo se traza la curva. Si una forma parece inacabada, el rango es lo primero que hay que comprobar.',
          'Para espirales y otras curvas que siguen creciendo con θ, extiende el rango en múltiplos de 2π y aleja la vista entre extensiones. Cada vuelta añadida de θ añade otro bucle de la espiral, y puedes observar el patrón de crecimiento directamente.',
        ],
      },
      {
        heading: 'Errores comunes',
        body: [
          'El error más común es escribir una fórmula polar en una expresión cartesiana: introducir 2*sin(3*theta) como y = 2 sin(3θ) dibuja una onda senoidal, no una rosa, porque theta no es el eje horizontal ahí. Comprueba siempre que la insignia del tipo de expresión diga polar antes de juzgar el resultado.',
          'El segundo es olvidar la multiplicación explícita. El motor necesita 2*sin(3*theta), no 2sin(3theta); necesita cos(theta), y necesita theta escrito —el símbolo θ tecleado desde un teclado no se acepta. Si una expresión muestra un error, los signos * que faltan son el primer sospechoso.',
          'El tercero es un rango de θ truncado que deja una forma a medio dibujar, lo que puede parecer una curva completamente distinta. Una rosa de tres pétalos dibujada solo de 0 a π parece una mancha extraña; restaura el rango completo de 0 a 2π y los pétalos aparecen. Cuando una gráfica polar se ve mal, comprueba el tipo, luego los *, luego el rango —en ese orden.',
        ],
      },
    ],
    tryExpressions: ['2*sin(3*theta)', '1 + cos(theta)', '3'],
    keyTakeaways: [
      'Cambia el tipo de expresión a polar y escribe r como función de theta, p. ej. 2*sin(3*theta).',
      'Usa * explícito en cada multiplicación y escribe theta —theta es reservada y no puede convertirse en deslizador.',
      'Barre θ en un 0 a 2π completo para formas estándar completas; extiende el rango para espirales.',
      'r = a sin(nθ) forma rosas (n pétalos para n impar, 2n para n par); r = a ± b cos(θ) forma cardioides y limaçons.',
      'Si una gráfica polar se ve mal, comprueba primero el tipo de expresión, luego los signos * que faltan, luego el rango de θ.',
    ],
    images: [
      {
        src: '/images/learn/graph-polar-equations/graph-1.png',
        alt: 'Gráfica polar que muestra una rosa de tres pétalos r = 2 sin(3 θ), una cardioide r = 1 + cos θ y un círculo r = 3, todos centrados en el origen.',
        caption:
          'Las tres expresiones de prueba en modo polar: la rosa r = 2 sin(3θ) tiene tres pétalos, r = 1 + cos θ traza una cardioide, y r = 3 es un círculo de radio 3. Observa cómo cada fórmula produce una forma completamente distinta con el mismo mecanismo r(θ).',
      },
      {
        src: '/images/learn/graph-polar-equations/graph-2.png',
        alt: 'Gráfica polar de la expresión única r = 2 sin(3 θ), una rosa simétrica de tres pétalos centrada en el origen.',
        caption:
          'La primera expresión de prueba sola: r = 2 sin(3θ) barre θ de 0 a 2π para trazar tres pétalos idénticos, cada uno de 2 unidades de largo.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi rosa tiene un número de pétalos distinto del esperado?',
        a: 'Para r = a sin(nθ) o a cos(nθ), n impar da n pétalos y n par da 2n pétalos —así que n = 3 da tres pétalos pero n = 2 da cuatro. Comprueba también que θ barre un 0 a 2π completo, ya que un rango truncado dibuja una flor parcial.',
      },
      {
        q: '¿Qué significa cuando r es negativa?',
        a: 'Una r negativa traza el punto en la dirección opuesta al ángulo θ —en el ángulo θ + π en lugar de θ. Este es el comportamiento polar estándar y es la razón por la que las rosas y las limaçons obtienen sus formas simétricas; no es un error.',
      },
      {
        q: '¿Puedo animar una gráfica polar?',
        a: 'Sí —pon un identificador libre como a dentro de la fórmula (por ejemplo a*sin(3*theta)) y arrastra el deslizador que aparece. Los pétalos crecen y se encogen en vivo, lo que es una forma excelente de ver qué controla la amplitud.',
      },
    ],
    related: [
      '/es/learn/graph-piecewise-functions/',
      '/es/learn/find-roots-and-zeros/',
      '/es/examples/polar-rose/',
      '/es/math-functions/sine/',
      '/es/math-functions/cosine/',
      '/es/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'tangent-line-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar una recta tangente a una curva en un punto',
    description:
      'Dibuja la recta tangente en cualquier punto: grafica y = f(x), abre el panel de análisis, elige la herramienta y lee la pendiente.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'La recta tangente en un punto de una curva es la recta que apenas toca la curva ahí y sigue su dirección —su pendiente es igual a la derivada en ese punto. En nuestra calculadora el flujo de trabajo es: grafica y = f(x) como expresión cartesiana, abre el panel de análisis y elige la herramienta de recta tangente. Haz clic en un punto de la curva (o arrastra el punto a lo largo de ella), y la calculadora dibuja la recta tangente e informa su pendiente.',
          'Para y = x² en x = 1, la recta tangente es y = 2x − 1 con pendiente 2 —exactamente la derivada 2x evaluada en x = 1. No necesitas calcular nada tú mismo: la herramienta mide la pendiente numéricamente y la muestra. No hay fórmula nDeriv() que escribir en esta calculadora; el panel de análisis es el flujo de trabajo de la derivada en un punto.',
          'Prueba las dos expresiones de abajo, y = x² e y = sin(x), y ejecuta la herramienta de tangente en cada una. En la parábola la pendiente se empina a medida que te alejas del vértice; en la onda senoidal la pendiente oscila entre 1 y −1, quedando plana en cada pico y valle.',
        ],
      },
      {
        heading: 'Paso a paso: la tangente a y = x² en x = 1',
        body: [
          'Introduce x^2 como expresión cartesiana y amplía para que el punto (1, 1) quede cómodamente visible. Abre el panel de análisis y selecciona la herramienta de recta tangente. Aparece un punto arrastrable sobre la curva —arrástralo hasta que su coordenada x lea 1.',
          'Lee el resultado: el panel muestra la recta tangente y su pendiente en el punto. Para y = x² en x = 1 deberías ver pendiente 2 y la recta y = 2x − 1. Verifica con cálculo si lo conoces: la derivada de x² es 2x, y 2(1) = 2. La herramienta y la teoría coinciden.',
          'Arrastra el punto a lo largo de la curva y observa cómo la pendiente se actualiza en vivo. En x = 0 la pendiente lee 0 y la tangente es horizontal; en x = −1 la pendiente es −2. Este arrastre en vivo es la forma más rápida de construir intuición sobre cómo cambia la derivada a lo largo de una curva.',
        ],
      },
      {
        heading: 'Lo que te dice la pendiente',
        body: [
          'El número de pendiente que informa la herramienta es la razón de cambio instantánea de la función en ese punto —el valor de la derivada f′(x) ahí. Una pendiente de 2 en x = 1 significa que la función sube 2 unidades de y por unidad de x en ese instante; una pendiente de −0,5 significaría que baja suavemente.',
          'Donde la pendiente lee 0, la tangente es horizontal y has hallado un punto estacionario —un mínimo local, un máximo local o una meseta. En y = x² la pendiente cero está en el vértice (0, 0), el mínimo global. Comprueba con los marcadores de mínimo/máximo local del panel de análisis: los marcadores de extremo y los puntos de pendiente cero deberían coincidir.',
          'Para y = sin(x), arrastra el punto de tangencia a lo largo de un período completo y observa cómo la pendiente traza la forma de cos(x): 1 en x = 0, 0 en el pico π/2, −1 en x = π, 0 en el valle 3π/2. Estás observando cómo se muestrea la función derivada punto a punto —esta es la idea detrás de la gráfica de derivada numérica que el panel de análisis también puede dibujar.',
        ],
      },
      {
        heading: 'Rectas tangentes en otras curvas',
        body: [
          'La herramienta funciona en cualquier curva suave que puedas graficar. En y = sin(x), las tangentes en los picos y valles son horizontales con pendiente 0, y en los cruces por cero la pendiente es ±1 —los puntos más empinados de la onda. En una cúbica como y = x³ − 3x, puedes hallar los dos puntos estacionarios donde la tangente se aplana.',
          'Las pendientes empinadas merecen una comprobación con la vista alejada: una pendiente informada de 50 se ve casi vertical en una ventana estándar, lo cual es correcto —la recta realmente es así de empinada. Si la recta dibujada se ve mal, amplía para encajar el vecindario del punto y se resolverá.',
          'Las rectas tangentes también son como linealizas: cerca del punto de tangencia, la recta es una buena aproximación de la curva. Amplía cerca del punto y la curva y su tangente se vuelven visualmente indistinguibles —esta «linealidad local» es toda la razón por la que las rectas tangentes importan en cálculo.',
        ],
      },
      {
        heading: 'Dónde se rompen las tangentes',
        body: [
          'La herramienta necesita un punto suave. En una esquina afilada —el vértice de y = abs(x) en x = 0, o cualquier esquina de una gráfica a trozos— no hay una única recta tangente, porque la curva llega con una pendiente y sale con otra. La respuesta honesta ahí es que la derivada no existe, y ninguna tangente dibujada es la correcta.',
          'Lo mismo vale en las discontinuidades: un salto en la gráfica no tiene tangente en el punto del salto. Y en un tramo casi vertical de la curva la tangente sería vertical con pendiente indefinida —esos casos se estudian mejor con la forma paramétrica.',
          'Cuando la herramienta se comporta de forma inesperada —el punto salta, o la pendiente parpadea— amplía primero ese vecindario. Normalmente la curva tiene una esquina, una cúspide o un tramo casi vertical ahí, y el primer plano revela exactamente por qué no puede existir una única tangente.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)'],
    keyTakeaways: [
      'Grafica y = f(x), abre el panel de análisis y elige la herramienta de recta tangente; haz clic o arrastra un punto sobre la curva.',
      'La pendiente informada es la derivada en ese punto —no se necesita ninguna fórmula nDeriv().',
      'Una pendiente de 0 significa una tangente horizontal: un mínimo local, máximo o meseta —comprueba con los marcadores de mínimo/máximo.',
      'Arrastrar el punto a lo largo de la curva muestra cómo cambia la derivada; en sin(x) traza la forma de cos(x).',
      'Las esquinas, cúspides y saltos no tienen una única recta tangente —la derivada no existe ahí.',
    ],
    images: [
      {
        src: '/images/learn/tangent-line-at-a-point/graph-1.png',
        alt: 'Gráficas de y = x al cuadrado e y = sin x en los mismos ejes, con una recta tangente dibujada en cada curva.',
        caption:
          'Ambas expresiones de prueba trazadas juntas: la parábola y = x² y la onda y = sin(x). Usa la herramienta de tangente en cualquiera de las curvas —observa cómo las tangentes de la parábola se empinan lejos del vértice mientras las de la onda senoidal se aplanan en cada pico y valle.',
      },
      {
        src: '/images/learn/tangent-line-at-a-point/graph-2.png',
        alt: 'Gráfica de la parábola y = x al cuadrado con una recta tangente dibujada en el punto (1, 1).',
        caption:
          'La primera expresión de prueba sola: y = x² con su tangente en x = 1. La tangente tiene pendiente 2, igual que la derivada 2x evaluada en x = 1.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo se relaciona la pendiente de la tangente con la derivada?',
        a: 'Son el mismo número: la pendiente de la recta tangente en x = a es la derivada f′(a). La herramienta mide esta pendiente numéricamente, así que obtienes el valor de la derivada en el punto sin derivar a mano.',
      },
      {
        q: '¿Puedo obtener la ecuación de la recta tangente, no solo la pendiente?',
        a: 'Sí —el panel de análisis informa la propia recta tangente, de la que puedes leer la ecuación en forma pendiente-intersección. Para y = x² en x = 1, eso es y = 2x − 1.',
      },
      {
        q: '¿Por qué la tangente se ve mal en una esquina afilada?',
        a: 'Una esquina tiene dos pendientes unilaterales distintas, así que ninguna recta es tangente ahí —la derivada no existe en ese punto. Amplía y verás cómo la curva llega y sale en ángulos distintos.',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/graph-piecewise-functions/',
      '/es/math-functions/cubic/',
      '/es/scientific-calculator/',
      '/es/math-functions/quadratic/',
    ],
  },
  {
    slug: 'function-transformations',
    reviewedOn: '2026-11-28',
    title: 'Cómo transformar funciones: desplazamientos, estiramientos y reflexiones en una calculadora gráfica',
    description:
      'Desplaza, estira y refleja funciones en nuestra calculadora con deslizadores h, k y a: observa cómo y = a·f(x − h) + k se transforma al arrastrar.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Transformar una función significa cambiar su gráfica de forma predecible: desplazarla a la izquierda, derecha, arriba o abajo; estirarla o comprimirla; o reflejarla. La fórmula maestra es y = a · f(b(x − h)) + k aplicada a cualquier función base f. En nuestra calculadora la forma más rápida de aprenderlas es con deslizadores: escribe la función base, luego escribe la versión transformada usando identificadores libres como h, k y a —se convierten automáticamente en deslizadores arrastrables, y la gráfica se transforma en vivo al arrastrar.',
          'Empieza con la base y = x² de las expresiones de abajo. Añade y = (x - 2)^2 y observa cómo la parábola se desliza 2 unidades a la derecha; añade y = x^2 + 3 y se desliza 3 unidades hacia arriba; añade y = 2*x^2 y se estrecha; añade y = -x^2 y se da la vuelta. Cada cambio aísla una transformación, que es exactamente como deberías estudiarlas —una a la vez.',
          'La versión con deslizadores es aún mejor para la intuición: escribe (x - h)^2 con h como identificador libre, arrastra h de −5 a 5, y la parábola se desliza horizontalmente. La dirección a veces sorprende —(x − 2)² se desplaza a la derecha, no a la izquierda— y verla moverse en vivo consolida la regla mucho mejor que memorizarla.',
        ],
      },
      {
        heading: 'Desplazamientos: mover la gráfica con h y k',
        body: [
          'Los desplazamientos horizontales vienen de dentro de la función: y = f(x − h) mueve la gráfica h unidades a la derecha, y y = f(x + h) la mueve h unidades a la izquierda. La parte contraintuitiva es el signo —(x − 2)² es la parábola desplazada a la derecha en 2, porque el valor que antes ocurría en x = 0 ahora ocurre en x = 2. Arrastra el deslizador h en (x - h)^2 y confirma: h positiva mueve a la derecha.',
          'Los desplazamientos verticales vienen de fuera: y = f(x) + k mueve la gráfica hacia arriba k unidades, y = f(x) − k la mueve hacia abajo. Estos se comportan exactamente como esperas —x^2 + 3 eleva el vértice de (0, 0) a (0, 3). Combina ambos para y = (x - h)^2 + k y arrastra h y k de forma independiente: el vértice cae en (h, k), que es la forma más rápida de leer cualquier parábola desplazada.',
          'Un error común es colocar mal el desplazamiento: (x − 2)² no es x² − 2, y x² − 4 desplaza la parábola hacia abajo 4 en lugar de a la izquierda o a la derecha. Grafica x^2 - 4 y (x - 2)^2 juntas para ver la diferencia —una se mueve verticalmente, la otra horizontalmente, y la distinción es inconfundible.',
        ],
      },
      {
        heading: 'Estiramientos y compresiones: el multiplicador a',
        body: [
          'El estiramiento y la compresión verticales vienen de multiplicar toda la función: y = a · f(x). Cuando |a| > 1 la gráfica se estira verticalmente alejándose del eje x —2*x^2 es más estrecha y empinada que x². Cuando 0 < |a| < 1 se comprime hacia el eje —0.5*x^2 es más ancha y plana. Las intersecciones con el eje x no se mueven; solo escalan los valores de y.',
          'El estiramiento y la compresión horizontales vienen de multiplicar dentro: y = f(bx). Aquí el efecto es inverso respecto a la intuición: y = (2*x)^2 comprime la parábola horizontalmente (se simplifica a 4x², un estiramiento vertical por 4), mientras que y = (0.5*x)^2 la estira horizontalmente. La regla es que reemplazar x por bx escala las distancias horizontales por 1/b.',
          'Usa un deslizador para a en a*x^2 y arrastra de 0,2 a 3 para sentir el escalado vertical continuamente. Observa que el vértice nunca se mueve —el escalado vertical pivota alrededor de las intersecciones con el eje x. Luego prueba a*(x - h)^2 + k con los tres deslizadores: ahora controlas la posición y la forma de la parábola por completo, que es la habilidad general detrás de leer cualquier cuadrática transformada.',
        ],
      },
      {
        heading: 'Reflexiones: dar la vuelta a la gráfica',
        body: [
          'Una reflexión respecto al eje x viene de negar toda la función: y = −f(x) invierte cada valor de y, así que -x^2 es la parábola boca abajo con su máximo en el origen. Una reflexión respecto al eje y viene de negar dentro: y = f(−x) invierte izquierda y derecha —para x² esto se ve idéntico porque la parábola es simétrica, así que pruébalo en una base asimétrica como x³, donde (-x)^3 se refleja visiblemente.',
          'Las reflexiones se combinan con las demás transformaciones sin interferencia: y = -(x - 2)^2 + 1 es la parábola desplazada a la derecha 2, dada la vuelta y elevada 1 —vértice en (2, 1), abriendo hacia abajo. Constrúyela una transformación a la vez con deslizadores para ver cómo aterriza cada paso.',
          'Los errores de signo son el escollo clásico: −x² (negar después de elevar al cuadrado) es la reflexión, mientras que (−x)² es igual a x² y no hace nada. La calculadora sigue el orden estándar de las operaciones, así que -x^2 significa −(x²). Si tu «reflexión» se ve igual, comprueba los paréntesis.',
        ],
      },
      {
        heading: 'El orden importa: leer y = a·f(b(x − h)) + k',
        body: [
          'Cuando varias transformaciones se combinan, léelas de dentro hacia fuera. En y = 2*(x - 3)^2 + 1: el (x − 3) desplaza a la derecha 3, el 2 estira verticalmente por 2, y el +1 desplaza hacia arriba 1. Trabaja desde la x hacia fuera: primero los cambios horizontales (desplazamientos, luego escala horizontal), luego los cambios verticales (escala vertical, luego desplazamiento vertical).',
          'La forma factorizada importa para las transformaciones horizontales. y = (2*x - 6)^2 debe leerse como (2*(x - 3))^2 —una compresión horizontal por 2 y un desplazamiento a la derecha de 3— no un desplazamiento de 6. Factoriza siempre el multiplicador interior antes de leer el desplazamiento; graficar juntas las formas factorizada y sin factorizar confirma que son idénticas.',
          'Como ejercicio final, toma cualquier base de las expresiones de prueba y predice la gráfica de una versión transformada antes de escribirla: elige el desplazamiento, el estiramiento y la reflexión, esboza mentalmente, luego introdúcela y comprueba. Cuando tu predicción coincida con la pantalla tres veces seguidas, habrás aprendido de verdad las transformaciones —no las habrás memorizado.',
        ],
      },
    ],
    tryExpressions: ['x^2', '(x - 2)^2', '2*x^2', '-x^2'],
    keyTakeaways: [
      'y = f(x − h) + k desplaza la gráfica: h la mueve a la derecha (contraintuitivamente), k la mueve hacia arriba —el vértice de (x − h)² + k está en (h, k).',
      'y = a·f(x) escala verticalmente (|a| > 1 estira, |a| < 1 comprime); y = f(bx) escala las distancias horizontales por 1/b.',
      'y = −f(x) refleja respecto al eje x; y = f(−x) refleja respecto al eje y.',
      'Los identificadores libres como h, k y a se convierten en deslizadores arrastrables —arrástralos para ver cada transformación en vivo.',
      'Lee las transformaciones combinadas de dentro hacia fuera, y factoriza los multiplicadores horizontales antes de leer el desplazamiento.',
    ],
    images: [
      {
        src: '/images/learn/function-transformations/graph-1.png',
        alt: 'Cuatro parábolas: y = x al cuadrado, y = (x − 2) al cuadrado desplazada a la derecha, y = 2 x al cuadrado estrechada, y = −x al cuadrado dada la vuelta.',
        caption:
          'Las cuatro expresiones de prueba trazadas juntas: la parábola base y = x² junto a sus versiones desplazada a la derecha, estirada verticalmente y reflejada. Observa cómo cada transformación cambia la forma o la posición manteniendo el carácter parabólico.',
      },
      {
        src: '/images/learn/function-transformations/graph-2.png',
        alt: 'Gráfica de la parábola base y = x al cuadrado con su vértice en el origen.',
        caption:
          'La primera expresión de prueba sola: la función base y = x², el punto de partida de cada transformación de este artículo.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué (x − 2)² se desplaza a la derecha en lugar de a la izquierda?',
        a: 'Porque la gráfica se mueve de forma que cada valor de y ocurra donde la expresión interior igualaba lo que antes igualaba: (x − 2)² es cero en x = 2, donde x² era cero en x = 0 —toda la forma se movió a la derecha en 2. Arrastrar el deslizador h en (x - h)^2 muestra esto en vivo.',
      },
      {
        q: '¿Cuál es la diferencia entre 2x² y (2x)²?',
        a: '2x² multiplica la salida por 2 (un estiramiento vertical), mientras que (2x)² eleva 2x al cuadrado para dar 4x² —equivalente a un estiramiento vertical por 4, o una compresión horizontal por 2. Los paréntesis deciden si el 2 escala la entrada o la salida.',
      },
      {
        q: '¿Las transformaciones cambian el dominio y el rango?',
        a: 'Los desplazamientos y estiramientos pueden cambiar el rango: x² tiene rango y ≥ 0, pero −x² + 3 tiene rango y ≤ 3. Las transformaciones horizontales nunca cambian el rango, y los desplazamientos verticales nunca cambian qué valores de x están permitidos —el dominio de un polinomio sigue siendo todos los números reales en todo momento.',
      },
    ],
    related: [
      '/es/learn/graph-piecewise-functions/',
      '/es/learn/tangent-line-at-a-point/',
      '/es/math-functions/cubic/',
      '/es/math-functions/quadratic/',
      '/es/scientific-calculator/',
      '/es/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'find-local-minimum-and-maximum',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar valores mínimos y máximos locales en una calculadora gráfica',
    description:
      'Traza tu función y usa la herramienta de extremos del panel de análisis para leer las coordenadas exactas de mínimos y máximos locales.',
    sections: [
      {
        heading: 'La respuesta directa: grafica, abre el panel de análisis, elige la herramienta de extremos',
        body: [
          'Un máximo local es el punto más alto de una gráfica en su vecindario inmediato —un pico. Un mínimo local es el punto más bajo de su vecindario —un valle. En esta calculadora gráfica, la forma más rápida de hallarlos es la herramienta de extremos del panel de análisis: escribe tu función (por ejemplo x^3 - 3*x), abre el panel de análisis, elige el marcador de mínimo/máximo local y haz clic cerca del pico o del valle. Un marcador cae sobre el punto exacto e informa sus coordenadas —para x^3 - 3*x verás un máximo local en (-1, 2) y un mínimo local en (1, -2).',
          'Este es el equivalente integrado de las funciones de mínimo y máximo de una calculadora de mano: en una TI-84 pulsarías 2nd → TRACE → 3:minimum o 4:maximum y te desplazarías hacia cada punto; aquí simplemente abres el panel de análisis, eliges la herramienta de extremos y el marcador halla el extremo por ti una vez que haces clic cerca. El resto de este artículo recorre el flujo de trabajo completo, cómo leer el resultado correctamente y cómo comprobarlo dos veces con la derivada.',
        ],
      },
      {
        heading: 'Paso a paso en esta calculadora',
        body: [
          '1. Introduce la función. Escribe el lado derecho en una nueva expresión cartesiana —para este recorrido usa x^3 - 3*x. Usa ^ para las potencias y * explícito para la multiplicación. La gráfica se dibuja inmediatamente. 2. Encuadra el punto. Si el pico o el valle está fuera de pantalla, ajusta la ventana (aleja la vista o desplázate) hasta que puedas verlo. El marcador necesita un extremo visible al que ajustarse. 3. Abre el panel de análisis y elige la herramienta de mínimo/máximo local (extremos). Haz clic en la gráfica cerca del pico que quieras. El marcador se ajusta al punto más alto cercano y muestra sus coordenadas x e y. 4. Repite para el valle. Para x^3 - 3*x deberías leer un máximo local de y = 2 en x = -1 y un mínimo local de y = -2 en x = 1.',
          'Por qué importa hacer clic cerca: la herramienta busca hacia fuera desde donde haces clic y se bloquea en el primer extremo que halla. Si una gráfica tiene varios picos, amplía un poco y haz clic cerca del que quieras, o el marcador podría ajustarse a un pico vecino.',
        ],
      },
      {
        heading: 'Local frente a global: lee el marcador correctamente',
        body: [
          'Un máximo local es el punto más alto cerca de él —no necesariamente el punto más alto de toda la gráfica. La herramienta de extremos informa extremos locales, así que lee cada marcador con eso en mente. Por ejemplo, x^4 - 4*x^2 tiene un máximo local de 0 en x = 0, pero sus mínimos locales son -4 en x ≈ ±1,414, y la gráfica baja hasta -4. El mínimo global aquí es -4, hallado en los dos mínimos locales —y un marcador solo en el pico nunca te diría eso.',
          'Si solo te importa un intervalo cerrado, digamos [-2, 2], recuerda que la herramienta no marcará los extremos: el máximo global en un intervalo cerrado puede estar en un extremo, donde no hay pico que el marcador pueda hallar. Abre la tabla de valores, lee los valores de y en los extremos y compáralos con los extremos marcados antes de declarar un ganador global.',
        ],
      },
      {
        heading: 'La comprobación de la derivada: tangentes horizontales y cambios de signo',
        body: [
          'Cada extremo local interior se sitúa donde la recta tangente se vuelve plana. Abre la herramienta de recta tangente del panel de análisis, coloca una tangente en el punto marcado y verás una recta horizontal —la derivada es cero ahí. Para x^3 - 3*x la tangente en x = -1 y en x = 1 es perfectamente plana, confirmando ambos marcadores.',
          'También puedes graficar la propia derivada. Introduce 3*x^2 - 3 (la derivada de x^3 - 3*x) como segunda expresión: es negativa entre x = -1 y x = 1 y positiva fuera, cruzando cero exactamente en los extremos marcados. Ese cambio de signo —de subir a bajar en un máximo, de bajar a subir en un mínimo— es la firma matemática de un extremo local, y ver cómo la derivada cruza cero exactamente donde está tu marcador es la confirmación más fuerte disponible.',
        ],
      },
      {
        heading: 'Cuando el marcador falla (y cómo arreglarlo)',
        body: [
          'Tres situaciones confunden a la herramienta. Primero, una esquina afilada o cúspide —piensa en abs(x) en x = 0— es un mínimo local genuino, pero el marcador podría no ajustarse a ella porque la herramienta busca un pico suave; la tabla de valores lo resuelve. Segundo, un tramo plano: un segmento constante no tiene un único punto más alto, así que no esperes marcador ahí. Tercero, un problema de ventana: si el extremo está fuera de la ventana visible, la herramienta no tiene nada que hallar —aleja la vista o desplázate hasta que el pico o el valle esté en pantalla, luego haz clic cerca de él.',
          'Si dos extremos están muy juntos, amplía antes de hacer clic para que el marcador se bloquee en el que quieres. Y si un marcador cae en un lugar inesperado, comprueba los valores de y en la tabla de valores en valores de x cercanos; una comprobación numérica rápida lleva segundos y atrapa clics erróneos.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^4 - 4*x^2'],
    keyTakeaways: [
      'Un máximo local es un pico y un mínimo local es un valle en su vecindario; la herramienta de extremos del panel de análisis los halla.',
      'Haz clic cerca del pico o del valle —el marcador se ajusta e informa las coordenadas x e y exactas.',
      'Los marcadores informan extremos locales; en un intervalo cerrado, compáralos con los valores de los extremos para una respuesta global.',
      'Una tangente horizontal y un cambio de signo de la derivada confirman cada extremo genuino.',
      'Amplía para que el punto sea visible, y usa la tabla de valores para esquinas, cúspides y tramos planos.',
    ],
    images: [
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-1.png',
        alt: 'Gráficas de x^3 - 3x y x^4 - 4x^2 en un plano de coordenadas, cada una con picos y valles visibles',
        caption:
          'Las funciones x^3 - 3x y x^4 - 4x^2 trazadas juntas. Observa los picos y valles de cada curva —estos son los extremos locales que localiza la herramienta de marcadores del panel de análisis.',
      },
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-2.png',
        alt: 'Gráfica de x^3 - 3x que muestra un máximo local en (-1, 2) y un mínimo local en (1, -2)',
        caption:
          'x^3 - 3x sola. El máximo local está en (-1, 2) y el mínimo local en (1, -2) —haz clic cerca de cualquiera de los puntos con la herramienta de extremos para marcarlo.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre un máximo local y un máximo global?',
        a: 'Un máximo local es el punto más alto de su vecindario; un máximo global es el punto más alto en todo el dominio o intervalo que te importa. La herramienta de extremos halla extremos locales. Para una respuesta global en un intervalo cerrado, comprueba también los valores de y en los extremos con la tabla de valores.',
      },
      {
        q: 'La herramienta dice que no hay mínimo, pero puedo ver un valle. ¿Por qué?',
        a: 'Lo más probable es que el valle esté fuera de la ventana visible —aleja la vista o desplázate hasta que esté en pantalla, luego haz clic cerca de él. Si el valle es una esquina afilada (como el vértice de abs(x)), es posible que el marcador no se ajuste a ella; usa la tabla de valores.',
      },
      {
        q: '¿Puede una función tener un máximo local y un mínimo local en el mismo valor de x?',
        a: 'No —un solo punto no puede ser a la vez un pico y un valle. Pero valores distintos de x pueden compartir el mismo valor de y, como con los dos mínimos de x^4 - 4*x^2, ambos en y = -4.',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/tangent-line-at-a-point/',
      '/es/learn/graphing-inequalities/',
      '/es/math-functions/cubic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-inverse-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones inversas en una calculadora gráfica',
    description:
      'Grafica una función, su inversa y la recta y = x para ver la simetría: aprende a intercambiar y despejar y la prueba de la recta horizontal.',
    sections: [
      {
        heading: 'La respuesta directa: refleja la gráfica respecto a la recta y = x',
        body: [
          'La inversa de una función la deshace: si una función convierte 2 en 8, su inversa convierte 8 de nuevo en 2. Gráficamente, la inversa es la imagen especular de la gráfica original respecto a la recta diagonal y = x. Así que para graficar una inversa en esta calculadora, introduce la función (digamos x^3), introduce x como segunda expresión para dibujar la recta espejo, e introduce la fórmula inversa —aquí cbrt(x)— como tercera expresión. Verás dos curvas que son reflejos perfectos la una de la otra respecto a la diagonal.',
          'Para obtener la fórmula inversa, intercambia x e y y despeja y. Para y = x^3, intercambiar da x = y^3, así que y = cbrt(x) —introduce cbrt(x). Para y = 2*x + 1, intercambiar da x = 2*y + 1, así que y = (x - 1)/2 —introduce (x - 1)/2. La calculadora hace la gráfica; tú haces la línea de álgebra.',
        ],
      },
      {
        heading: 'Paso a paso en esta calculadora',
        body: [
          '1. Introduce la función original como expresión cartesiana, p. ej. x^3. 2. Introduce x en una nueva ranura de expresión. Esto dibuja la recta y = x —el espejo que tu ojo necesita para juzgar la reflexión. 3. Introduce la fórmula inversa: cbrt(x). Observa las dos curvas: toma cualquier punto en x^3, como (2, 8), y comprueba que (8, 2) está en cbrt(x). Ese intercambio de coordenadas —(a, b) se convierte en (b, a)— es exactamente lo que hace la reflexión respecto a y = x.',
          'Para un ejemplo lineal, introduce 2*x + 1, luego x, luego (x - 1)/2. Las dos rectas se cruzan en la diagonal y = x y se reflejan la una en la otra respecto a ella. Si no se ven simétricas, revisa tu álgebra intercambiada —la mayoría de los errores al graficar inversas son errores de álgebra, no errores de la calculadora.',
        ],
      },
      {
        heading: 'Cuando una función no tiene inversa: la prueba de la recta horizontal',
        body: [
          'Una función tiene inversa solo si nunca repite un valor de y: cada recta horizontal debe cruzar su gráfica como máximo una vez. Introduce x^2, luego introduce 4 como otra expresión para dibujar la recta horizontal y = 4 —cruza la parábola dos veces, en x = -2 y x = 2. No existe inversa para toda x^2, porque deshacer 4 tendría que dar dos respuestas a la vez.',
          'La solución es una restricción de dominio: quédate solo con la mitad de la parábola y se vuelve invertible. Introduce la mitad restringida como expresión paramétrica —x = t, y = t^2— con el rango de t puesto en [0, 10], lo que dibuja solo la mitad derecha. Luego introduce sqrt(x) como expresión cartesiana. La media parábola y sqrt(x) se reflejan limpiamente la una en la otra respecto a y = x.',
        ],
      },
      {
        heading: 'Comprobar tu trabajo con la tabla de valores',
        body: [
          'Abre la tabla de valores de ambas expresiones y compara las columnas. Para x^3 y cbrt(x), la tabla muestra cómo x^3 convierte 2 en 8 mientras que cbrt(x) convierte 8 en 2 —cada tabla es la otra con sus columnas intercambiadas. Si tus dos tablas no muestran este intercambio, la fórmula que introdujiste no es la inversa.',
          'Una segunda comprobación es la composición. Introduce (cbrt(x))^3 como expresión de prueba —es igual a x, así que su gráfica debería quedar exactamente encima de la recta y = x que ya dibujaste. Si lo hace, tu inversa es correcta.',
        ],
      },
      {
        heading: 'Escollos: dominios, valores principales y el intercambio omitido',
        body: [
          'Tres errores aparecen una y otra vez. Primero, olvidar intercambiar: introducir la fórmula original una segunda vez en lugar de la versión despejada para y da dos copias de la misma curva, no una reflexión. Segundo, el dominio: sqrt(x) y log(x) no están definidos para x no positivas en esta calculadora, así que sus gráficas simplemente se detienen ahí —la mitad que falta es el comportamiento correcto, no un error. Tercero, la trigonometría inversa: asin, acos y atan solo devuelven valores principales —asin(0.5) es π/6, no cada ángulo con seno 0,5— así que la inversa que graficas cubre una sola rama.',
          'Combina la vista de reflexión con la tabla de valores siempre que el dominio o el rango de una función esté restringido, y la gráfica siempre dirá la verdad.',
        ],
      },
    ],
    tryExpressions: ['x^3', 'cbrt(x)', 'x'],
    keyTakeaways: [
      'Una gráfica inversa es la imagen especular de la original respecto a la recta y = x.',
      'Intercambia x e y, despeja y e introduce esa fórmula —x^3 se convierte en cbrt(x).',
      'Introduce x como su propia expresión para dibujar la recta espejo y juzgar la simetría.',
      'Una función que no pasa la prueba de la recta horizontal, como x^2, no tiene inversa completa —restringe primero el dominio.',
      'Verifica con la tabla de valores: las columnas de entrada y salida deberían estar intercambiadas.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-functions/graph-1.png',
        alt: 'Gráficas de x^3, su inversa cbrt(x) y la recta diagonal y = x, simétricas respecto a la diagonal',
        caption:
          'x^3, cbrt(x) y la recta y = x trazadas juntas. Observa cómo las dos curvas se reflejan la una en la otra respecto a la diagonal —el aspecto característico de una función y su inversa.',
      },
      {
        src: '/images/learn/graph-inverse-functions/graph-2.png',
        alt: 'Gráfica de x^3, una curva cúbica estrictamente creciente que pasa por el origen',
        caption:
          'x^3 sola. Como pasa la prueba de la recta horizontal, tiene una inversa completa —la reflexión que ves cuando se añade cbrt(x).',
      },
    ],
    faqs: [
      {
        q: '¿Necesito graficar también la recta y = x?',
        a: 'No estrictamente —la inversa se grafica bien sin ella. Pero la diagonal hace visible la reflexión de un vistazo y te ayuda a detectar errores de álgebra en la fórmula intercambiada.',
      },
      {
        q: '¿Por qué mi gráfica inversa se ve como solo media curva?',
        a: 'Restricciones de dominio. sqrt(x) y log(x) no están definidos para x no positivas, así que sus gráficas se detienen en el eje y. Esa mitad que falta es la gráfica correcta, no un error.',
      },
      {
        q: '¿Puedo graficar la inversa de x^2?',
        a: 'No toda —x^2 no pasa la prueba de la recta horizontal, así que no existe una única inversa. Restringe primero el dominio: introduce la mitad derecha como la expresión paramétrica x = t, y = t^2 con rango de t [0, 10], y grafica su inversa sqrt(x).',
      },
    ],
    related: [
      '/es/learn/function-transformations/',
      '/es/learn/what-is-a-function/',
      '/es/learn/graphing-inequalities/',
      '/es/learn/graph-piecewise-functions/',
      '/es/math-functions/cubic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'find-intersection-of-two-graphs',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar la intersección de dos gráficas en una calculadora gráfica',
    description:
      'Resuelve f(x) = g(x) gráficamente: traza ambos lados, usa los marcadores de intersección del panel de análisis y lee las soluciones en la gráfica.',
    sections: [
      {
        heading: 'La respuesta directa: los puntos de intersección son soluciones gráficas',
        body: [
          'Donde dos gráficas se cruzan, ambas funciones comparten la misma x y la misma y —así que cada punto de intersección es una solución de la ecuación f(x) = g(x). En esta calculadora: introduce ambas funciones como expresiones separadas (por ejemplo x^2 y -x + 3), abre el panel de análisis, elige la herramienta de intersección y haz clic cerca del cruce. Un marcador informa las coordenadas. Aquí hallarás dos intersecciones: aproximadamente (1,303, 1,697) y (-2,303, 5,303).',
          'Cada punto marcado es una solución completa: mete x ≈ 1,303 en cualquiera de las fórmulas y obtienes y ≈ 1,697. Si solo necesitas los valores de x —el objetivo habitual al resolver una ecuación— lee la coordenada x del marcador e ignora la y.',
        ],
      },
      {
        heading: 'Paso a paso en esta calculadora',
        body: [
          '1. Introduce cada lado como su propia expresión: x^2 en una ranura, -x + 3 en la siguiente. Ambas gráficas se dibujan en colores distintos. 2. Encuadra ambos cruces. Desplázate o amplía hasta que cada intersección sea visible; el marcador solo puede ajustarse a lo que está en pantalla. 3. Abre el panel de análisis y elige la herramienta de intersección. Haz clic cerca del primer cruce —el marcador se bloquea y muestra las coordenadas. Repite cerca del segundo. 4. Anota los resultados: (≈1,303, 1,697) y (≈-2,303, 5,303).',
          'Si las gráficas se cruzan más de dos veces, recórrelas una a la vez, haciendo clic cerca de cada una. Amplía las regiones concurridas para que el marcador agarre el cruce que quieres en lugar de su vecino.',
        ],
      },
      {
        heading: 'Resolver ecuaciones a la manera gráfica',
        body: [
          'Cualquier ecuación en una variable puede resolverse así: pon el lado izquierdo en una ranura de expresión y el lado derecho en otra, luego intersécalas. Para resolver 2*x + 1 = 8, introduce 2*x + 1 e introduce 8 (una expresión constante dibuja una recta horizontal). La única intersección está en (3,5, 8) —y x = 3,5 es la solución, ya que 2(3,5) + 1 = 8.',
          'Este encuadre es la forma honesta de usar una calculadora gráfica como solucionador de ecuaciones: no estás escribiendo la ecuación en un cuadro de solución, estás hallando dónde se encuentran dos gráficas. Confirma con la tabla de valores: en x = 3,5 ambas expresiones leen 8.',
        ],
      },
      {
        heading: 'Leer casos difíciles: contactos, fallos y gráficas extra',
        body: [
          'No todos los pares de gráficas se comportan ordenadamente. Las gráficas tangentes se tocan en un punto sin cruzarse —la herramienta de intersección aun así lo marca, y sigue contando como solución (una raíz repetida, como x^2 encontrándose con y = 0 en el origen). Las rectas paralelas nunca se encuentran: no aparece marcador, lo que informa correctamente que no hay solución. Y si dos gráficas coinciden en todas partes, cada punto es una intersección —infinitas soluciones.',
          'Con tres o más gráficas en pantalla, la herramienta interseca pares: haz clic cerca del cruce de las dos curvas que quieres. Si el marcador sigue agarrando el par equivocado, oculta temporalmente las expresiones extra y trabaja solo con las dos que necesitas.',
        ],
      },
      {
        heading: 'Obtener coordenadas precisas cada vez',
        body: [
          'El marcador es un método numérico, así que dale buenas condiciones. Primero, amplía: un marcador colocado en una ventana amplia es aproximado, mientras que ampliar cerca del cruce antes de hacer clic afina las coordenadas informadas. Segundo, comprueba con álgebra o con la tabla de valores cuando la precisión importe —las intersecciones exactas de x^2 y -x + 3 vienen de resolver x^2 + x - 3 = 0, lo que da x = (-1 ± √13)/2, es decir, x ≈ 1,303 y x ≈ -2,303.',
          'Tercero, vigila la ventana: las intersecciones fuera de la ventana visible nunca se hallan, así que un resultado de «sin intersección» en una vista ampliada puede significar solo que el cruce está fuera de pantalla. Aleja la vista, desplázate y prueba de nuevo antes de concluir que las gráficas nunca se encuentran.',
        ],
      },
    ],
    tryExpressions: ['x^2', '-x + 3', '8'],
    keyTakeaways: [
      'Un punto de intersección satisface ambas funciones a la vez —es una solución gráfica de f(x) = g(x).',
      'Introduce ambos lados por separado, abre el panel de análisis, elige la herramienta de intersección y haz clic cerca del cruce.',
      'Para resolver una ecuación de una variable, grafica cada lado e intersécalos; la coordenada x es la solución.',
      'Un contacto sigue contando como solución (raíz repetida); la ausencia de marcador significa que no hay solución.',
      'Amplía para mayor precisión, y verifica con la tabla de valores o el álgebra cuando la precisión importe.',
    ],
    images: [
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-1.png',
        alt: 'Gráficas de x^2, -x + 3 y la recta horizontal y = 8 en un plano de coordenadas',
        caption:
          'x^2, -x + 3 y la recta y = 8 trazadas juntas. La parábola y la recta inclinada se cruzan dos veces —cada cruce es una solución de x^2 = -x + 3.',
      },
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-2.png',
        alt: 'Gráfica de la parábola x^2 abriendo hacia arriba con su vértice en el origen',
        caption:
          'x^2 sola. Añadir una segunda expresión, como -x + 3, convierte la imagen en un solucionador gráfico de ecuaciones.',
      },
    ],
    faqs: [
      {
        q: '¿Qué pasa si las gráficas se intersecan más de una vez?',
        a: 'Márcalas una a la vez: haz clic cerca de cada cruce por separado y anota las coordenadas de cada marcador. Amplía las regiones concurridas para que el marcador se bloquee en el cruce previsto.',
      },
      {
        q: 'La herramienta no halló nada, pero las gráficas se cruzan claramente. ¿Por qué?',
        a: 'El cruce probablemente está fuera de la ventana visible. Aleja la vista o desplázate hasta que la intersección esté en pantalla, luego haz clic cerca de ella.',
      },
      {
        q: '¿El valor de y de la intersección es útil alguna vez, o solo la x?',
        a: 'Para resolver ecuaciones puras, la coordenada x es la solución. El valor de y importa cuando ambas coordenadas tienen significado —por ejemplo, el punto de equilibrio donde una gráfica de costos se encuentra con una de ingresos.',
      },
    ],
    related: [
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/graphing-inequalities/',
      '/es/learn/parametric-vs-cartesian/',
      '/es/math-functions/quadratic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'increasing-and-decreasing-intervals',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar intervalos crecientes y decrecientes en una calculadora gráfica',
    description:
      'Halla dónde sube y baja una función: usa la gráfica de la derivada y los marcadores de mínimo y máximo local para dividir el dominio en intervalos.',
    sections: [
      {
        heading: 'La respuesta directa: halla los extremos y luego lee entre ellos',
        body: [
          'Una función es creciente en un intervalo cuando su gráfica sube de izquierda a derecha, y decreciente cuando baja. La forma más rápida de hallar esos intervalos en esta calculadora: marca los extremos locales (picos y valles) con la herramienta de extremos del panel de análisis —son los puntos frontera donde subir se convierte en bajar y viceversa. Para x^3 - 3*x los marcadores caen en x = -1 (máximo) y x = 1 (mínimo), lo que divide la recta numérica en tres trozos: creciente en (-∞, -1), decreciente en (-1, 1) y creciente en (1, ∞).',
          'Ese es todo el método en una frase: los extremos son las vallas, y los intervalos entre ellos son los campos. Lee si la gráfica sube o baja dentro de cada campo, y tienes tu respuesta.',
        ],
      },
      {
        heading: 'Paso a paso en esta calculadora',
        body: [
          '1. Introduce la función, p. ej. x^3 - 3*x. 2. Abre el panel de análisis, elige la herramienta de extremos y marca cada máximo y mínimo local a la vista. Anota sus coordenadas x: -1 y 1. 3. Enumera las coordenadas x en orden y lee la gráfica entre las consecutivas. Entre -1 y 1 la curva baja, así que la función es decreciente en (-1, 1); fuera de ellas sube, así que es creciente en (-∞, -1) y (1, ∞).',
          'Escribe los intervalos con extremos abiertos en los extremos —(-1, 1), no [-1, 1]— porque en el pico o valle exactos la función no está ni creciendo ni decreciendo momentáneamente. Esa convención de intervalo abierto es lo que esperan los libros de texto y los exámenes.',
        ],
      },
      {
        heading: 'Confirmar con la gráfica de la derivada',
        body: [
          'Una gráfica que sube tiene pendiente positiva y una que baja la tiene negativa, así que el signo de la derivada es un segundo testigo independiente. Introduce 3*x^2 - 3 —la derivada de x^3 - 3*x— como segunda expresión. Donde esta curva está por encima del eje x, la función original es creciente; donde está por debajo, la original es decreciente. Verás que es positiva fuera de [-1, 1] y negativa dentro, exactamente igual que los intervalos hallados a partir de los extremos.',
          'Como alternativa, usa la gráfica de derivada numérica del panel de análisis, que dibuja la derivada sin que escribas la fórmula. De cualquier forma, la derivada cruza cero precisamente en los extremos marcados —de subir a bajar en un máximo, de bajar a subir en un mínimo— uniendo las dos vistas.',
        ],
      },
      {
        heading: 'Una comprobación numérica de cordura con la tabla de valores',
        body: [
          'Abre la tabla de valores y lee la columna y hacia abajo. Toma dos valores de x dentro de (-1, 1), digamos 0 y 0,5: y va de 0 a -1,375, bajando —decreciente, confirmado. Toma 2 y 3, ambos a la derecha de 1: y va de 2 a 18, subiendo —creciente, confirmado.',
          'La tabla también es tu respaldo cuando la gráfica es ambigua: para una función que se mueve muchas veces, los marcadores de extremos dan las fronteras y la tabla confirma la dirección dentro de cada una. Dos valores de x por intervalo bastan para una comprobación de cordura.',
        ],
      },
      {
        heading: 'Casos límite: puntos planos, esquinas y funciones monótonas',
        body: [
          'Los tramos constantes no son ni crecientes ni decrecientes —la gráfica de la derivada se sitúa en cero ahí, y la herramienta de extremos no halla marcador, lo cual es la respuesta correcta. Una esquina afilada, como el vértice de abs(x), puede seguir separando un intervalo decreciente de uno creciente aunque no exista un pico suave; la tabla de valores resuelve la dirección a cada lado.',
          'Algunas funciones nunca cambian de dirección. x^3 es creciente en todas partes —en (-∞, ∞)— y -x^3 es decreciente en todas partes. Si la herramienta de extremos no halla nada en toda la gráfica visible, comprueba la derivada: una derivada que nunca cambia de signo significa un único intervalo que cubre todo el dominio.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', '3*x^2 - 3'],
    keyTakeaways: [
      'Los extremos son los puntos frontera: los intervalos crecientes y decrecientes están entre ellos.',
      'Marca todos los extremos locales, ordena sus coordenadas x y lee la dirección de la gráfica en cada hueco.',
      'Una derivada positiva significa creciente, una derivada negativa significa decreciente —grafica la derivada para confirmar.',
      'Escribe los intervalos con extremos abiertos en los extremos: (-1, 1), no [-1, 1].',
      'Los tramos planos no son ni crecientes ni decrecientes; los puntos de esquina pueden seguir dividiendo intervalos —comprueba con la tabla de valores.',
    ],
    images: [
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-1.png',
        alt: 'Gráficas de x^3 - 3x y su derivada 3x^2 - 3 en un plano de coordenadas',
        caption:
          'x^3 - 3x con su derivada 3x^2 - 3 trazadas juntas. Observa cómo la derivada está por encima del eje x exactamente donde la cúbica sube, y por debajo donde la cúbica baja.',
      },
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-2.png',
        alt: 'Gráfica de x^3 - 3x subiendo, bajando entre x = -1 y x = 1, y luego subiendo de nuevo',
        caption:
          'x^3 - 3x sola. El pico en x = -1 y el valle en x = 1 dividen la gráfica en intervalos crecientes y decrecientes.',
      },
    ],
    faqs: [
      {
        q: '¿Los extremos del intervalo deben ser abiertos o cerrados en los extremos?',
        a: 'Abiertos. En el pico o valle exactos la función no está ni creciendo ni decreciendo momentáneamente, así que la convención estándar escribe (-1, 1) en lugar de [-1, 1].',
      },
      {
        q: '¿Qué pasa si la derivada es cero en todo un intervalo?',
        a: 'Entonces la función es constante ahí —ni creciente ni decreciente. La gráfica de la derivada se situará sobre el eje x en ese tramo.',
      },
      {
        q: '¿Puedo hallar estos intervalos sin cálculo?',
        a: 'Sí. Los marcadores de extremos más la tabla de valores bastan: los marcadores dan los valores frontera de x y la tabla confirma si los valores de y suben o bajan entre ellos. La gráfica de la derivada es confirmación, no un requisito.',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/learn/find-local-minimum-and-maximum/',
      '/es/learn/tangent-line-at-a-point/',
      '/es/learn/graphing-inequalities/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'end-behavior-of-polynomial-graphs',
    reviewedOn: '2026-11-28',
    title: 'Comportamiento final de gráficas polinómicas: cómo determinarlo en una calculadora gráfica',
    description:
      'Predice hacia dónde van los extremos de un polinomio con la prueba del coeficiente principal y confírmalo alejando la vista de la gráfica.',
    sections: [
      {
        heading: 'La respuesta directa: el término principal decide ambos extremos',
        body: [
          'El comportamiento final es hacia dónde se dirigen los dos extremos de una gráfica cuando x → -∞ y x → +∞. Para un polinomio, solo importan dos cosas: si el grado es impar o par, y si el coeficiente principal es positivo o negativo. Las cuatro combinaciones lo cubren todo: grado impar con coeficiente principal positivo baja a la izquierda y sube a la derecha; impar con coeficiente negativo hace lo contrario; grado par con coeficiente positivo sube en ambos extremos; par con coeficiente negativo baja en ambos extremos.',
          'Así que para x^3 - 2*x (grado impar, coeficiente principal positivo) la respuesta es abajo a la izquierda, arriba a la derecha —antes de tocar la calculadora. El trabajo de la calculadora es confirmar la predicción, no reemplazarla.',
        ],
      },
      {
        heading: 'Paso a paso en esta calculadora',
        body: [
          '1. Introduce el polinomio, p. ej. x^3 - 2*x —grado impar, coeficiente principal positivo. 2. Aleja la vista: ensancha la ventana en ambos ejes hasta que los vaivenes del medio se encojan y los extremos dominen la imagen. Verás el extremo izquierdo buceando hacia abajo y el extremo derecho subiendo —abajo a la izquierda, arriba a la derecha, exactamente como predice la prueba. 3. Ahora introduce -x^4 + 3*x^2 —grado par, coeficiente principal negativo. Con la vista alejada, ambos extremos se hunden hacia abajo. 4. Predice antes de mirar: di las dos direcciones en voz alta, luego aleja la vista para confirmar. Ese hábito convierte la calculadora de una clave de respuestas en una maestra.',
          'Usa los ajustes de ventana y zoom deliberadamente aquí: una ventana por defecto está dimensionada para el medio de la gráfica, no para los extremos, y juzgar el comportamiento final sin alejar la vista es el error más común.',
        ],
      },
      {
        heading: 'Por qué solo importa el término de mayor grado',
        body: [
          'Lejos del origen, el término de mayor grado eclipsa todo lo demás. Toma x^3 - 2*x en x = 100: x^3 es igual a 1.000.000 mientras que -2*x es solo -200 —el -200 apenas mueve el total. En x = -100, x^3 es igual a -1.000.000 y de nuevo domina. Así que para |x| grandes la gráfica se comporta como su término principal solo: x^3 bucea a la izquierda y sube a la derecha, y -x^4 bucea en ambos lados.',
          'Esta es también la razón por la que los términos del medio pueden ignorarse para los extremos pero no para el medio: -x^4 + 3*x^2 se mueve cerca del origen por el término 3*x^2, pero ambos extremos siguen cayendo, porque -x^4 gana el tira y afloja a escala.',
        ],
      },
      {
        heading: 'Confirmar el comportamiento final con la tabla de valores',
        body: [
          'La tabla de valores da una confirmación numérica con la que ninguna imagen puede discutir. Ábrela para x^3 - 2*x y mira |x| grandes: en x = 100, y ≈ 999.800; en x = -100, y ≈ -999.800 —abajo a la izquierda, arriba a la derecha. Para -x^4 + 3*x^2: en x = 100 y x = -100, y ≈ -99.970.000 en ambos lados —abajo, abajo.',
          'Comprueba también un segundo par más grande de valores de x: si los valores de y siguen creciendo en la misma dirección, los extremos están fijados. La tabla es especialmente útil cuando la gráfica es demasiado empinada para leerla cómodamente con mucho zoom alejado.',
        ],
      },
      {
        heading: 'Errores que hay que evitar',
        body: [
          'Primero, la ventana demasiado pequeña: en una ventana por defecto los extremos de un polinomio pueden parecer planos o quedar cortados, y x^3 - 2*x puede incluso parecer que se nivela. Aleja siempre la vista antes de juzgar los extremos. Segundo, el término «principal» equivocado: el término principal es el de mayor grado, no el primero escrito —en -x^4 + 3*x^2 es -x^4, y en x^2 - 3*x^5 es -3*x^5, que es de grado impar con coeficiente negativo, así que arriba a la izquierda y abajo a la derecha.',
          'Tercero, no confundas los extremos con las intersecciones: la prueba del coeficiente principal no dice nada sobre dónde cruza la gráfica los ejes. Los ceros y las intersecciones son una pregunta distinta para una herramienta distinta —los marcadores de raíz del panel de análisis.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 2*x', '-x^4 + 3*x^2'],
    keyTakeaways: [
      'El comportamiento final es hacia dónde se dirige la gráfica cuando x → ±∞; la paridad del grado más el signo del coeficiente principal lo deciden.',
      'Impar/positivo: abajo a la izquierda, arriba a la derecha. Impar/negativo: arriba a la izquierda, abajo a la derecha. Par/positivo: arriba-arriba. Par/negativo: abajo-abajo.',
      'Aleja la vista hasta que los extremos dominen antes de juzgar —una ventana por defecto engaña.',
      'El término de mayor grado domina con |x| grandes; los términos del medio solo dan forma al medio de la gráfica.',
      'Confirma numéricamente con la tabla de valores en x positivas y negativas grandes.',
    ],
    images: [
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-1.png',
        alt: 'Gráficas alejadas de x^3 - 2x y -x^4 + 3x^2 que muestran sus comportamientos finales opuestos',
        caption:
          'x^3 - 2x y -x^4 + 3x^2 trazadas juntas, con la vista alejada. Observa cómo la cúbica bucea a la izquierda y sube a la derecha mientras la cuártica cae en ambos extremos —la prueba del coeficiente principal en acción.',
      },
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-2.png',
        alt: 'Gráfica alejada de x^3 - 2x con su extremo izquierdo cayendo y su extremo derecho subiendo',
        caption:
          'x^3 - 2x sola, con la vista alejada. Los vaivenes del medio se encogen y los extremos toman el control: abajo a la izquierda, arriba a la derecha.',
      },
    ],
    faqs: [
      {
        q: '¿El comportamiento final me dice la intersección con el eje y o los ceros?',
        a: 'No —el comportamiento final describe solo el extremo izquierdo y el extremo derecho de la gráfica. Usa los marcadores de raíz del panel de análisis para hallar ceros e intersecciones.',
      },
      {
        q: '¿Por qué los extremos de mi polinomio se ven planos en la pantalla?',
        a: 'La ventana es demasiado pequeña. Ensancha la ventana en ambos ejes (aleja la vista) hasta que los extremos dominen la imagen; una ventana por defecto está dimensionada para el medio de la gráfica, no para sus extremos.',
      },
      {
        q: '¿Cuál es el coeficiente principal de x^2 - 3*x^5?',
        a: '-3. El término principal es el término de mayor grado, -3*x^5, no el primer término escrito. Es de grado impar con coeficiente negativo, así que la gráfica sube a la izquierda y baja a la derecha.',
      },
    ],
    related: [
      '/es/learn/find-local-minimum-and-maximum/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/parametric-vs-cartesian/',
      '/es/math-functions/quadratic/',
      '/es/math-functions/cubic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-3d-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones 3D en una calculadora gráfica en línea',
    description:
      'Grafica funciones 3D en línea: escribe z = f(x, y), gira la vista y explora superficies como paraboloides y sillas de montar directamente en tu navegador.',
    sections: [
      {
        heading: 'La respuesta directa: abre el graficador 3D y escribe z',
        body: [
          'Para graficar una función 3D, abre el graficador 3D en /3d/, haz clic en la entrada de expresión y escribe una expresión de z como (x^2 + y^2)/10. La superficie aparece de inmediato: para (x^2 + y^2)/10 obtienes un paraboloide en forma de cuenco que se abre hacia arriba. (La escalé dividiéndola entre 10 porque el trazador dibuja mejor las superficies empinadas cuando se mantienen cerca del medio de su rango de z; la forma es el mismo paraboloide.) Luego arrastra la superficie para girar la vista y desplázate o pellizca para acercar y alejar.',
          'Ese es todo el flujo de trabajo. Todo lo demás en esta página trata de leer lo que ves: girar la vista para entender la forma, acercar para inspeccionar una región y conectar la superficie con las gráficas 2D que ya conoces. Si puedes escribir x^2 en la calculadora 2D, ya conoces la sintaxis de la 3D.',
        ],
      },
      {
        heading: 'Escribir una expresión 3D: la misma sintaxis, más y',
        body: [
          'Una expresión 3D es una fórmula para z en términos de x e y, escrita exactamente como escribirías una expresión 2D, solo que con y añadida. Usa ^ para las potencias y escribe siempre la multiplicación explícitamente: escribe (x^2 + y^2)/10, 2*x*y o sin(x)*cos(y), nunca 2xy ni x2. Se aplica la misma biblioteca de funciones: sin, cos, tan, exp, log, sqrt, abs y las constantes pi y e funcionan dentro de una expresión de z.',
          'Vigila el dominio, porque partes de una superficie pueden faltar legítimamente. La expresión sqrt(9 - x^2 - y^2) describe la mitad superior de una esfera de radio 3, pero no está definida donde x^2 + y^2 es mayor que 9, así que esas partes de la superficie simplemente no se dibujan. Un hueco en blanco en una superficie suele ser un problema de dominio, no un error: la calculadora se niega a trazar puntos donde la fórmula no tiene valor.',
        ],
      },
      {
        heading: 'Girar y leer la superficie',
        body: [
          'Una superficie puede verse confusa desde el ángulo por defecto, así que gírala. Arrastra la vista hacia un lado y mira el paraboloide z = (x^2 + y^2)/10 de frente: desde el lado se ve como la parábola conocida z = x^2/10. Eso no es casualidad. Cortar una superficie con un plano vertical (aquí, fijando y = 0) deja una curva 2D, y esa curva es exactamente el tipo de gráfica que ya sabes leer. Girar es como se buscan estas secciones transversales.',
          'Ahora grafica z = x^2 - y^2 y gírala. A lo largo del eje x la superficie se curva hacia arriba como una parábola, pero a lo largo del eje y se curva hacia abajo como una parábola boca abajo. El punto en el origen es un punto de silla: un mínimo en una dirección y un máximo en otra. Ninguna vista 2D de esta superficie muestra la historia completa, y por eso el graficador 3D se gana su lugar: la rotación revela estructura que un solo ángulo fijo oculta.',
        ],
      },
      {
        heading: 'Explorar parámetros con deslizadores',
        body: [
          'Los identificadores libres como a, b, h y k se convierten automáticamente en variables de deslizador que puedes arrastrar. En la página 3D esta es una forma potente de explorar familias de superficies. Introduce z = a*x^2 + b*y^2 y arrastra los deslizadores: con a y b ambos positivos ves un paraboloide, y en el momento en que uno de ellos se vuelve negativo la superficie se transforma en una silla de montar. Estás viendo cómo el álgebra se convierte en geometría en tiempo real.',
          'Los deslizadores también manejan desplazamientos. La expresión z = (x - h)^2 + y^2 es el paraboloide con su punto más bajo movido a x = h, y arrastrar h desliza todo el cuenco a izquierda y derecha. Esta es la misma idea de desplazamiento que quizá conozcas de las parábolas 2D, ahora actuando sobre una superficie. Cambia un parámetro a la vez, gira la vista y di en voz alta qué cambió: ese hábito construye la conexión entre fórmulas y formas.',
        ],
      },
      {
        heading: 'Tres ejercicios para desarrollar intuición 3D',
        body: [
          'Primero, grafica z = (x^2 + y^2)/10, gira hasta una vista lateral y confirma que la silueta es la parábola z = x^2/10, el análogo 2D que aparece abajo como expresión para probar. Luego mira directamente desde arriba: la superficie es perfectamente circular, simétrica en todas direcciones. Segundo, grafica z = x^2 - y^2 y halla la silla de montar en el origen girando hasta que puedas ver la curva hacia arriba en un sentido y la curva hacia abajo en el otro.',
          'Tercero, grafica z = sin(x)*cos(y) y aleja la vista. Verás un patrón repetido de colinas y valles, la versión 3D de la onda sinusoidal que conoces de 2D. Observa cómo cada uno de estos ejercicios se mueve entre una curva 2D y su contraparte 3D: del paraboloide a la parábola, de la silla de montar a dos parábolas opuestas, de la superficie ondulada a la onda sinusoidal. Esa conexión 2D-a-3D es la habilidad real que enseña el graficador 3D.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)', 'x^2 - 2*x'],
    keyTakeaways: [
      'El graficador 3D traza superficies z = f(x, y): escribe la expresión, arrastra para girar, desplázate para acercar.',
      'Usa ^ para las potencias y escribe la multiplicación explícitamente, p. ej. 2*x*y; la biblioteca de funciones 2D también funciona en 3D.',
      'Los huecos en blanco en una superficie significan que la expresión no está definida ahí, por ejemplo la raíz cuadrada de un número negativo.',
      'Los identificadores libres como a, b y h se convierten en deslizadores arrastrables, así que puedes transformar un paraboloide en una silla de montar.',
      'Gira hasta una vista lateral para leer una superficie como sus secciones transversales 2D, que ya sabes interpretar.',
    ],
    images: [
      {
        src: '/images/learn/graph-3d-functions/graph-1.png',
        alt: 'Superficie 3D de z = (x^2 + y^2)/10, un paraboloide que se abre hacia arriba, vista en ángulo',
        caption:
          'La superficie z = (x^2 + y^2)/10: un paraboloide que se abre hacia arriba, escalado para que quepa en el rango de z del trazador. Arrastra para girar la vista y desplázate para acercar al punto más bajo.',
      },
      {
        src: '/images/learn/graph-3d-functions/graph-2.png',
        alt: 'Superficie 3D de z = x^2 - y^2, una silla de montar que se curva hacia arriba a lo largo de x y hacia abajo a lo largo de y',
        caption:
          'La superficie z = x^2 - y^2: una silla de montar. Se curva hacia arriba a lo largo del eje x y hacia abajo a lo largo del eje y, con un punto de silla en el origen.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi superficie 3D tiene huecos que faltan?',
        a: 'La expresión no está definida en esas regiones, así que no se dibuja nada ahí. Por ejemplo, sqrt(9 - x^2 - y^2) no tiene valores donde x^2 + y^2 supera 9, lo que deja la superficie como una media esfera. Gira la vista para comprobar si el hueco que falta coincide con el dominio que esperas.',
      },
      {
        q: '¿Puede el graficador 3D hallar mínimos, máximos o integrales?',
        a: 'No. El graficador 3D cubre introducir una expresión de z, girar la vista y acercar. Las herramientas de análisis (raíces, extremos, rectas tangentes, sombreado de integrales) pertenecen a la calculadora 2D. Para 3D, lee las formas visualmente: gira hasta una vista lateral e interpreta la sección transversal.',
      },
      {
        q: '¿Cómo se relaciona una superficie 3D con las gráficas 2D que ya conozco?',
        a: 'Fijar una variable convierte una superficie en una curva 2D. Poner y = 0 en z = (x^2 + y^2)/10 deja z = x^2/10, una parábola ordinaria, y por eso girar un paraboloide hasta una vista lateral muestra una silueta de parábola.',
      },
    ],
    related: [
      '/es/3d/',
      '/es/graphing-calculator/',
      '/es/learn/function-transformations/',
      '/es/learn/parametric-vs-cartesian/',
      '/es/learn/graph-polar-equations/',
      '/es/examples/lissajous-curve/',
      '/es/math-functions/quadratic/',
    ],
  },
  {
    slug: 'holes-in-rational-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar huecos en funciones racionales (calculadora gráfica)',
    description:
      'Halla huecos en funciones racionales con una calculadora gráfica: factoriza, simplifica y luego deja que la tabla de valores revele el punto no definido.',
    sections: [
      {
        heading: 'La respuesta directa: la gráfica miente, la tabla dice la verdad',
        body: [
          'Un hueco en una función racional es un solo punto que falta donde un factor se canceló tanto del numerador como del denominador. Introduce (x^2 - 1)/(x - 1) en la calculadora y dibuja lo que parece una recta perfectamente sólida. Pero abre la tabla de valores y desplázate hasta x = 1: esa fila no está definida. La gráfica parece continua, pero la función tiene un hueco en el punto (1, 2).',
          'Esa es la lección clave de este artículo. La gráfica por sí sola no te mostrará un hueco de forma fiable, porque un hueco de un punto suele ser invisible con zoom normal. El flujo de trabajo fiable con la calculadora es: factoriza la expresión, simplifícala y confirma el hueco en la tabla de valores, donde aparece la fila no definida.',
        ],
      },
      {
        heading: 'El álgebra detrás de un hueco',
        body: [
          'Factoriza el numerador de (x^2 - 1)/(x - 1) y obtienes (x - 1)*(x + 1). El factor (x - 1) aparece tanto en el numerador como en el denominador, así que se cancela, dejando la forma simplificada x + 1. Pero la cancelación solo es válida cuando el factor cancelado es distinto de cero: en x = 1 la expresión original divide entre cero, así que x = 1 está excluido del dominio aunque la forma simplificada x + 1 esté definida ahí.',
          'La regla se generaliza: siempre que el mismo factor se cancela de arriba y abajo, la función original tiene un hueco en el valor de x que hace cero ese factor, y el hueco se sitúa en la gráfica de la función simplificada. Aquí la función simplificada es y = x + 1, así que el hueco es el punto (1, 2), porque 1 + 1 = 2. Para hallar cualquier hueco: factoriza por completo, cancela los factores comunes y mete el valor de x cancelado en la expresión simplificada para obtener la coordenada y.',
        ],
      },
      {
        heading: 'El flujo de trabajo con la calculadora, paso a paso',
        body: [
          'Primero, introduce (x^2 - 1)/(x - 1) como expresión cartesiana. Segundo, introduce x + 1 como segunda expresión. Las dos gráficas quedan exactamente una encima de la otra en todas partes excepto en x = 1. Ver la superposición confirma tu factorización: la función racional se comporta como la recta simplificada en cada x donde está definida, que es exactamente lo que significa una discontinuidad removible.',
          'Tercero, abre la tabla de valores desde el panel de análisis y busca la fila de x = 1. Muestra «no definida», mientras las filas de ambos lados muestran valores que se acercan a 2. Cuarto, amplía alrededor de x = 1 para convencerte de que cerca no pasa nada dramático: ni salto, ni asíntota, solo una recta suave con un punto que falta. Si puedes ver la superposición, la fila no definida y el vecindario tranquilo, has hallado el hueco de tres maneras independientes.',
        ],
      },
      {
        heading: 'Hueco frente a asíntota vertical: no los confundas',
        body: [
          'Un hueco y una asíntota vertical vienen ambos de la división entre cero, pero son animales distintos. Un hueco aparece cuando el factor cero se cancela tanto del numerador como del denominador. Una asíntota vertical aparece cuando un factor permanece en el denominador después de simplificar, como en (x + 1)/(x - 1): en x = 1 el denominador es cero y nada se cancela, así que la gráfica se dispara hacia infinito positivo y negativo en lugar de pasar tranquilamente.',
          'La tabla de valores los distingue limpiamente. Cerca de un hueco, las filas vecinas se acercan a un número finito (aquí, valores cercanos a 2). Cerca de una asíntota vertical, las filas vecinas crecen enormemente en magnitud. Si las vecinas se mantienen tranquilas, es un hueco; si explotan, es una asíntota. Mantén las dos ideas en cajas separadas, y consulta el artículo dedicado a las asíntotas para el tratamiento completo del segundo caso.',
        ],
      },
      {
        heading: 'Tres huecos para practicar',
        body: [
          'Prueba (x^2 - 4)/(x - 2). Factorizar da (x - 2)*(x + 2) sobre (x - 2), lo que se simplifica a x + 2 con x distinto de 2, así que el hueco está en (2, 4). Luego prueba (x^2 + 2*x)/x: el numerador se factoriza como x*(x + 2), la x se cancela y el hueco está en (0, 2). En cada caso, superpón la expresión simplificada y comprueba la tabla para la fila no definida.',
          'Luego prueba uno del que no te han dado la respuesta: ((x - 3)*(x + 3))/(x - 3). Calcula tú mismo el factor cancelado y el hueco, luego verifícalo con la superposición y la tabla. El hábito a construir es el escepticismo hacia las gráficas racionales de aspecto suave: siempre que veas una función racional que se grafica como una recta o curva limpia, comprueba la tabla antes de declararla sin huecos.',
        ],
      },
    ],
    tryExpressions: ['(x^2 - 1)/(x - 1)', 'x + 1'],
    keyTakeaways: [
      'Un hueco aparece donde un factor se cancela tanto del numerador como del denominador; el valor de x está excluido del dominio.',
      'La gráfica de una función racional con un hueco parece continua, así que la gráfica por sí sola no es una prueba fiable.',
      'La tabla de valores revela el hueco como una fila no definida, con las filas vecinas acercándose a un valor finito.',
      'El hueco se sitúa en la función simplificada: mete el valor de x cancelado en la expresión simplificada para obtener la coordenada y.',
      'Un hueco no es una asíntota vertical: cerca de una asíntota los valores vecinos explotan en lugar de mantenerse tranquilos.',
    ],
    images: [
      {
        src: '/images/learn/holes-in-rational-functions/graph-1.png',
        alt: 'Gráficas de (x^2 - 1)/(x - 1) e y = x + 1 superpuestas, con un hueco en (1, 2)',
        caption:
          'Las expresiones (x^2 - 1)/(x - 1) y x + 1 trazadas juntas. Coinciden en todas partes excepto en x = 1, donde la función racional tiene un hueco en (1, 2).',
      },
      {
        src: '/images/learn/holes-in-rational-functions/graph-2.png',
        alt: 'Gráfica de (x^2 - 1)/(x - 1), una recta con un solo punto que falta en (1, 2)',
        caption:
          'La expresión (x^2 - 1)/(x - 1) sola. Se ve exactamente como la recta y = x + 1, pero falta el punto (1, 2).',
      },
    ],
    faqs: [
      {
        q: '¿La calculadora gráfica mostrará el hueco como un hueco visible?',
        a: 'Normalmente no. Un hueco es un solo punto que falta, y con zoom normal la recta parece sólida. Por eso el flujo de trabajo de este artículo se apoya en la tabla de valores, donde el hueco aparece como una fila no definida, en lugar de detectar un hueco a simple vista.',
      },
      {
        q: '¿Cuál es la diferencia entre un hueco y una asíntota vertical?',
        a: 'Un hueco es un punto que falta donde un factor se canceló tanto del numerador como del denominador; la gráfica pasa tranquilamente por el vecindario. Una asíntota vertical viene de un factor del denominador que no se cancela, y la gráfica se dispara hacia infinito a ambos lados. La tabla los distingue: vecinas finitas significan un hueco, vecinas que explotan significan una asíntota.',
      },
      {
        q: '¿Puede una función racional tener un hueco si nada se cancela?',
        a: 'No. Si ningún factor se cancela entre numerador y denominador, no hay discontinuidad removible y, por tanto, no hay hueco. En ese caso, busca asíntotas verticales en los ceros del denominador.',
      },
    ],
    related: [
      '/es/learn/asymptotes-explained/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/graph-piecewise-functions/',
      '/es/scientific-calculator/',
      '/es/graphing-calculator/',
      '/es/learn/graph-3d-functions/',
      '/es/math-functions/reciprocal/',
    ],
  },
  {
    slug: 'even-and-odd-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo saber si una función es par o impar (algebraicamente y a partir de la gráfica)',
    description:
      'Comprueba funciones pares e impares de dos maneras: la prueba algebraica f(−x), y una superposición en la calculadora gráfica que hace visible la simetría.',
    sections: [
      {
        heading: 'La respuesta directa: superpón tres curvas y observa cómo coinciden',
        body: [
          'Una función es par si f(-x) es igual a f(x) para todo x, lo que significa que su gráfica es una imagen especular respecto al eje y. Es impar si f(-x) es igual a -f(x) para todo x, lo que significa que su gráfica tiene simetría rotacional de 180 grados respecto al origen. Si ninguna de las dos igualdades se cumple, la función no es ni par ni impar.',
          'La calculadora convierte esto en una prueba visual. Introduce f(x) = x^3 - x, luego introduce f(-x) como (-x)^3 - (-x), y -f(x) como -(x^3 - x). Dos de las tres curvas quedarán exactamente una encima de la otra: aquí la curva f(-x) y la curva -f(x) coinciden, lo que demuestra que la función es impar. Si coincidieran las dos primeras, la función sería par.',
        ],
      },
      {
        heading: 'La prueba algebraica, resuelta',
        body: [
          'Toma f(x) = x^2 + 3. Sustituir x por -x da f(-x) = (-x)^2 + 3 = x^2 + 3, porque elevar al cuadrado elimina el signo negativo. Como f(-x) es igual a f(x), la función es par. Ahora toma g(x) = x^3 - x. Entonces g(-x) = (-x)^3 - (-x) = -x^3 + x, que es igual a -(x^3 - x), así que g(-x) es igual a -g(x) y la función es impar.',
          'Por último, h(x) = x^3 + x^2 da h(-x) = -x^3 + x^2. Eso no es igual ni a h(x) ni a -h(x), así que h no es ni par ni impar. Observa el patrón: los términos con solo potencias pares tienden a ser pares, los términos con solo potencias impares tienden a ser impares, y mezclar los dos suele destruir ambas simetrías.',
        ],
      },
      {
        heading: 'El método de superposición, paso a paso',
        body: [
          'Introduce tu función como primera expresión, por ejemplo x^3 - x. Luego introduce la segunda expresión con cada x sustituida por (-x), incluidos los paréntesis: (-x)^3 - (-x). Los paréntesis importan, porque -x^3 significa -(x^3) mientras que (-x)^3 significa la cantidad negativa al cubo, y confundirlos te dará un veredicto equivocado. Introduce la tercera expresión como el negativo de toda la función: -(x^3 - x).',
          'Ahora lee la superposición. Si las curvas 1 y 2 coinciden, la función es par. Si las curvas 2 y 3 coinciden, es impar. Si nada coincide, no es ni una ni otra. Prueba el trío en x^2: las dos primeras curvas se superponen, confirmando par. Pruébalo en x^2 + x: no hay superposición en ninguna parte, confirmando ni una ni otra. La superposición convierte una identidad algebraica en algo que puedes ver, y verla una vez hace que las definiciones se fijen.',
        ],
      },
      {
        heading: 'Cómo se ve la simetría en la gráfica',
        body: [
          'Una función par es simétrica respecto al eje y: dobla la gráfica a lo largo del eje vertical y las dos mitades coinciden. El coseno y x^2 son los ejemplos clásicos. Una función impar tiene simetría rotacional respecto al origen: gira la gráfica 180 grados y cae sobre sí misma, lo que significa que cada punto (a, b) de la gráfica está emparejado con (-a, -b). El seno y x^3 son los ejemplos clásicos.',
          'Una consecuencia que vale la pena conocer: una función impar definida en x = 0 debe pasar por el origen, porque la imparidad obliga a que f(0) sea igual a -f(0), y solo el cero satisface eso. Así que si graficas una función impar y no cruza (0, 0), algo está mal con la función o con la clasificación. Las funciones pares no tienen tal requisito; x^2 + 3 nunca toca el eje x.',
        ],
      },
      {
        heading: 'Pruébalo: cinco funciones para clasificar',
        body: [
          'Ejecuta la prueba de superposición en x^4 - 2*x^2 (par: solo potencias pares), x^5 (impar: una sola potencia impar) y x^2 + x (ni una ni otra: potencias mezcladas). Luego prueba el par trigonométrico: sin(x) es impar, porque sin(-x) = -sin(x), mientras que cos(x) es par, porque cos(-x) = cos(x). Superpón sin(x) con sin(-x) como segunda curva y -sin(x) como tercera: la segunda y la tercera coinciden, confirmando que sin(x) es impar. Haz lo mismo con cos(x): las dos primeras curvas coinciden, confirmando que es par.',
          'Después del veredicto, conéctalo con la imagen. Para cada resultado par, dobla la gráfica mentalmente a lo largo del eje y; para cada resultado impar, comprueba el emparejamiento de (a, b) a (-a, -b) en dos puntos de tu elección. La prueba algebraica da la respuesta y la gráfica da la comprensión, y la calculadora te permite hacer ambas lado a lado.',
        ],
      },
    ],
    tryExpressions: ['x^3 - x', '(-x)^3 - (-x)', '-(x^3 - x)'],
    keyTakeaways: [
      'Par significa f(-x) = f(x): simetría especular respecto al eje y. Impar significa f(-x) = -f(x): simetría rotacional de 180 grados respecto al origen.',
      'La prueba de superposición: grafica f(x), f(-x) y -f(x); el par que coincida te dice la clasificación.',
      'Escribe f(-x) con paréntesis, como (-x)^3 - (-x): -x^3 significa algo distinto y cambiará tu veredicto.',
      'Las potencias solo pares suelen dar funciones pares, las potencias solo impares dan funciones impares, y mezclarlas suele dar ni una ni otra.',
      'Una función impar definida en x = 0 siempre pasa por el origen; la función cero es la única función que es a la vez par e impar.',
    ],
    images: [
      {
        src: '/images/learn/even-and-odd-functions/graph-1.png',
        alt: 'Curvas x^3 - x, (-x)^3 - (-x) y -(x^3 - x); la segunda y la tercera se superponen exactamente, demostrando que la función es impar',
        caption:
          'f(x) = x^3 - x con f(-x) y -f(x) superpuestas. Las curvas f(-x) y -f(x) coinciden exactamente, lo que demuestra que la función es impar.',
      },
      {
        src: '/images/learn/even-and-odd-functions/graph-2.png',
        alt: 'Gráfica de y = x^3 - x, una curva en forma de S con simetría rotacional respecto al origen',
        caption:
          'f(x) = x^3 - x sola. Observa la simetría rotacional respecto al origen: cada punto (a, b) está emparejado con (-a, -b).',
      },
    ],
    faqs: [
      {
        q: '¿Puede una función ser a la vez par e impar?',
        a: 'Solo una: la función cero, f(x) = 0. Satisface f(-x) = f(x) y f(-x) = -f(x) a la vez porque 0 es igual a -0. Cualquier otra función es par, impar o ni una ni otra, pero no ambas.',
      },
      {
        q: '¿De verdad necesito las tres expresiones para la prueba de superposición?',
        a: 'Dos bastan en principio: comparar f(x) con f(-x) te dice si es par, y comparar f(-x) con -f(x) te dice si es impar. La versión de tres curvas solo hace instantáneo el veredicto, porque lo lees del par que se superpone.',
      },
      {
        q: '¿Es una función par lo mismo que una función creciente o simétrica respecto a una recta?',
        a: 'No. Par e impar describen simetrías específicas: simetría especular respecto al eje y para par, simetría rotacional respecto al origen para impar. Una función puede ser simétrica respecto a alguna otra recta vertical, como una parábola desplazada, sin ser par.',
      },
    ],
    related: [
      '/es/learn/function-transformations/',
      '/es/learn/graph-inverse-functions/',
      '/es/learn/find-local-minimum-and-maximum/',
      '/es/learn/holes-in-rational-functions/',
      '/es/scientific-calculator/',
      '/es/math-functions/sine/',
      '/es/math-functions/cosine/',
    ],
  },
  {
    slug: 'graph-ellipses-and-hyperbolas',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar elipses e hipérbolas en una calculadora gráfica',
    description:
      'Grafica elipses e hipérbolas en una calculadora gráfica: despeja y, introduce ambas mitades con más/menos y mantén la vista cuadrada.',
    sections: [
      {
        heading: 'La respuesta directa: despeja y e introduce ambas mitades',
        body: [
          'La calculadora dibuja funciones de la forma y = f(x), pero una elipse o hipérbola no es una función: la mayoría de los valores de x se emparejan con dos valores de y. La solución es despejar la ecuación para y, lo que da un par con más/menos, e introducir cada mitad como su propia expresión. Para el círculo x^2 + y^2 = 9, despejar da y = ±sqrt(9 - x^2), así que introduces sqrt(9 - x^2) para la mitad superior y -sqrt(9 - x^2) para la mitad inferior. Juntas dibujan el círculo completo.',
          'Ese único truco, introducir ambas mitades, maneja cada elipse e hipérbola de este artículo. Cada sección siguiente lo aplica a una forma nueva, añade los pasos de la calculadora para leer puntos clave y termina con el ajuste de vista que mantiene tus formas honestas.',
        ],
      },
      {
        heading: 'Graficar una elipse',
        body: [
          'Toma la elipse x^2/25 + y^2/9 = 1. Despejar para y da y = ±(3/5)*sqrt(25 - x^2), así que introduce 0.6*sqrt(25 - x^2) y -0.6*sqrt(25 - x^2). Las dos mitades se encuentran en los extremos del dominio, x = -5 y x = 5, y juntas trazan la elipse completa, más ancha que alta.',
          'Ahora lee los puntos clave. Los marcadores de raíz del panel de análisis marcan dónde cada mitad cruza el eje x: (-5, 0) y (5, 0), los vértices. Para los puntos superior e inferior, evalúa cualquiera de las mitades en x = 0: la tabla de valores da ±3, así que los covértices son (0, 3) y (0, -3). Vértices, covértices y el centro en el origen describen por completo esta elipse, y cada uno de ellos vino de las dos expresiones de mitad.',
        ],
      },
      {
        heading: 'Graficar una hipérbola',
        body: [
          'El mismo truco funciona para las hipérbolas, con una diferencia que debes esperar: las mitades se dividen en ramas separadas. Para x^2 - y^2 = 1, despejar da y = ±sqrt(x^2 - 1), así que introduce sqrt(x^2 - 1) y -sqrt(x^2 - 1). El dominio es |x| ≥ 1, porque la expresión bajo la raíz es negativa entre -1 y 1, así que la calculadora dibuja dos ramas que se abren a izquierda y derecha, con un hueco en el medio. Ese hueco es matemática real, no un problema de renderizado.',
          'Las ramas se acercan a las rectas y = x e y = -x como guías. Introduce x y -x como dos expresiones más para ver estas asíntotas: los brazos de la hipérbola se acercan cada vez más a las rectas sin tocarlas jamás. Los vértices, donde cada rama da la vuelta, están en (1, 0) y (-1, 0); los marcadores de raíz los confirman. Observa el contraste con la elipse: las mitades de la elipse se unieron en una curva cerrada, mientras que las mitades de la hipérbola permanecen separadas para siempre.',
        ],
      },
      {
        heading: 'Mantén la vista cuadrada, o los círculos se convierten en óvalos',
        body: [
          'Si tu círculo parece un óvalo, la matemática está bien y la ventana de visualización no. Cuando el eje x y el eje y usan escalas distintas, un círculo verdadero se renderiza como una elipse y una elipse verdadera se renderiza con las proporciones equivocadas. Abre los ajustes de ventana y zoom y elige un aspecto cuadrado o 1:1 para que una unidad se vea con la misma longitud en ambos ejes.',
          'Haz de esto un hábito para cada cónica: después de introducir ambas mitades, cuadra la vista antes de juzgar la forma. Es la razón más común por la que una entrada de elipse correcta se ve mal, y lleva cinco segundos arreglarla. Acerca o aleja después según necesites, pero mantén los ejes escalados por igual mientras lo haces.',
        ],
      },
      {
        heading: 'Atajos: forma paramétrica y deslizadores de desplazamiento',
        body: [
          'Si prefieres una sola expresión, el tipo paramétrico dibuja una elipse completa en una entrada: x = 5*cos(t), y = 3*sin(t), con el rango de t de 0 a 2*pi, traza la elipse x^2/25 + y^2/9 = 1 por completo, sin necesidad de más/menos. Cada tipo en la calculadora tiene sus propios campos de rango de t, así que configúralos cuando añadas la expresión paramétrica.',
          'Para cónicas desplazadas, los identificadores libres se convierten en deslizadores que puedes arrastrar. Introduce sqrt(9 - (x - h)^2) y -sqrt(9 - (x - h)^2): la letra h se convierte en un deslizador, y arrastrarla desliza todo el círculo a izquierda y derecha, dibujando la familia (x - h)^2 + y^2 = 9. La misma idea desplaza una hipérbola o estira una elipse, y es la forma más rápida de desarrollar intuición sobre cómo los parámetros de centro y tamaño en las ecuaciones de forma estándar controlan la imagen.',
        ],
      },
    ],
    tryExpressions: ['sqrt(9 - x^2)', '-sqrt(9 - x^2)', 'sqrt(x^2 - 1)', '-sqrt(x^2 - 1)'],
    keyTakeaways: [
      'La calculadora dibuja y = f(x), así que despeja la cónica para y e introduce las mitades + y - como dos expresiones.',
      'La elipse x^2/25 + y^2/9 = 1 se convierte en 0.6*sqrt(25 - x^2) y -0.6*sqrt(25 - x^2); las mitades se unen en una curva cerrada.',
      'La hipérbola x^2 - y^2 = 1 se convierte en sqrt(x^2 - 1) y -sqrt(x^2 - 1), con dos ramas separadas y asíntotas y = ±x.',
      'Cuadra la ventana de visualización (aspecto 1:1) antes de juzgar cualquier cónica, o los círculos se renderizarán como óvalos.',
      'Una expresión paramétrica como x = 5*cos(t), y = 3*sin(t) dibuja una elipse completa en una entrada; deslizadores como h desplazan cónicas.',
    ],
    images: [
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-1.png',
        alt: 'Círculo x^2 + y^2 = 9 e hipérbola x^2 - y^2 = 1 dibujados a partir de cuatro mitades de raíz cuadrada',
        caption:
          'Las cuatro mitades juntas: sqrt(9 - x^2) y -sqrt(9 - x^2) forman el círculo, mientras que sqrt(x^2 - 1) y -sqrt(x^2 - 1) forman la hipérbola.',
      },
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-2.png',
        alt: 'Mitad superior del círculo x^2 + y^2 = 9: un semicírculo de radio 3',
        caption:
          'sqrt(9 - x^2) sola: la mitad superior del círculo. Introduce -sqrt(9 - x^2) como segunda expresión para completar la forma.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué solo se ve la mitad de mi elipse?',
        a: 'Introdujiste solo una de las dos mitades. Una raíz cuadrada da la mitad superior (y positiva) o la mitad inferior (y negativa); la cónica completa necesita ambas. Añade la expresión negativa correspondiente y las mitades se unirán en la forma completa.',
      },
      {
        q: '¿Por qué mi círculo parece un óvalo?',
        a: 'Tus ejes x e y están escalados de forma distinta. Abre los ajustes de ventana y zoom y cambia a una vista cuadrada, 1:1, para que una unidad mida lo mismo en ambos ejes, y el óvalo volverá a ser un círculo.',
      },
      {
        q: '¿Puedo escribir x^2/9 + y^2/4 = 1 directamente en la calculadora?',
        a: 'No. La entrada de expresión toma el lado derecho de y = ..., así que las ecuaciones en x e y deben despejarse para y primero. Reordena a la forma y = ±sqrt e introduce cada mitad, o usa el tipo paramétrico como alternativa de una sola expresión.',
      },
    ],
    related: [
      '/es/learn/parametric-vs-cartesian/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/even-and-odd-functions/',
      '/es/graphing-calculator/',
      '/es/learn/graph-polar-equations/',
      '/es/learn/function-transformations/',
      '/es/math-functions/square-root/',
    ],
  },
  {
    slug: 'how-to-use-the-table-of-values',
    reviewedOn: '2026-11-28',
    title: 'Cómo usar la tabla de valores en una calculadora gráfica',
    description:
      'Cómo usar la tabla de valores en una calculadora gráfica: evalúa funciones, detecta huecos y estima límites con ejemplos paso a paso.',
    sections: [
      {
        heading: 'La respuesta directa: pares x/y exactos para cada expresión',
        body: [
          'La tabla de valores, que se encuentra en el panel de análisis, enumera valores de x junto al valor de y de cada expresión graficada en esa x. Responde la pregunta que la gráfica solo aproxima: ¿cuánto es exactamente f(3)? Para x^2 - 4, la tabla muestra la fila x = 3, y = 5, sin estimación necesaria. Cada expresión que has introducido tiene su propia columna, así que puedes comparar varias funciones en los mismos valores de x lado a lado.',
          'Este artículo cubre los cuatro trabajos que la tabla hace mejor: evaluar una función en un punto, hallar ceros entre cambios de signo, exponer huecos y huecos de dominio, y estimar límites. Si solo aprendes una herramienta de análisis más allá de la propia gráfica, que sea esta.',
        ],
      },
      {
        heading: 'Leer y navegar por la tabla',
        body: [
          'Abre la tabla y elige una x inicial y un tamaño de paso. Con inicio -10 y paso 1, obtienes valores enteros de x desde -10 hacia arriba; desplázate para moverte por ellos. Para x^2 - 4, recorre la columna hasta el cambio de signo: y es -3 en x = 1 y 0 en x = 2, y exactamente 0 en x = 2 en la propia fila. Un cambio de signo entre filas consecutivas significa que hay un cero entre ellas, que luego puedes fijar con los marcadores de raíz.',
          'Reduce el paso para obtener detalles más finos. Con paso 0,5, los valores de x caen en mitades, y con paso 0,1 en décimas. El tamaño de paso adecuado depende de la pregunta: enteros para una vista general rápida, pasos pequeños cuando buscas un cero, un hueco o un límite. No hay un único ajuste correcto, así que ajústalo al trabajo.',
        ],
      },
      {
        heading: 'Evaluar una función en un punto específico',
        body: [
          'El uso más común es el más sencillo: hallar f(a) para un a específico. Desplázate por la tabla hasta la fila de tu valor de x, o ajusta el paso para que la tabla caiga en él, y lee de lado. Para x^2 - 4, la fila x = 2 lee y = 0 y la fila x = 3 lee y = 5. Para sin(x), la fila x = 0 lee y = 0 y la fila cercana a x = 1,57 lee y cercana a 1, ya que sin alcanza su máximo en pi/2.',
          'Esto supera leer valores de la gráfica, donde siempre estás adivinando entre líneas de cuadrícula. Siempre que una pregunta de tarea pida un valor exacto de función, la tabla es la herramienta honesta: la gráfica muestra la forma, la tabla da los números. Úsalas juntas en lugar de tratar la gráfica como toda la respuesta.',
        ],
      },
      {
        heading: 'Detectar huecos y estimar límites',
        body: [
          'La tabla brilla donde la gráfica se queda callada. Para (x^2 - 1)/(x - 1), la fila en x = 1 muestra «no definida» mientras las filas vecinas leen valores que se acercan a 2, lo que expone el hueco en (1, 2) que la gráfica renderiza como una recta sólida. Una fila no definida con vecinas tranquilas y finitas es la firma de una discontinuidad removible; una fila no definida con vecinas que explotan en magnitud apunta a una asíntota vertical.',
          'La misma técnica estima límites. Para sin(x)/x, que no está definida en x = 0, pon un paso pequeño alrededor de cero: en x = 0,1 el valor es aproximadamente 0,9983, en x = 0,01 aproximadamente 0,99998, así que los valores se acercan claramente a 1, y el límite cuando x se acerca a 0 es 1. La tabla sugiere el límite; no lo demuestra. Trata la estimación como una conjetura a confirmar con álgebra o una gráfica, no como una prueba terminada.',
        ],
      },
      {
        heading: 'Lo que la tabla no puede hacer',
        body: [
          'Una tabla puede engañar si el tamaño de paso salta por encima del comportamiento interesante. Una función que se dispara entre tus valores de x muestreados parecerá dócil en la tabla, así que una tabla gruesa nunca es evidencia de que no pasa nada entre las filas. Cuando la tabla y la gráfica no están de acuerdo, amplía la gráfica y reduce el paso antes de confiar en ninguna de las dos.',
          'Recuerda también que «no definida» en la tabla significa que la expresión no tiene valor en esa x, no que la calculadora cometió un error. Te está informando sobre el dominio: huecos, asíntotas y raíces cuadradas de números negativos aparecen todos como filas no definidas. Lee esas filas como información, empareja la tabla con la gráfica y el álgebra, y tienes una imagen completa que ninguna vista por sí sola da.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'sin(x)', '(x^2 - 1)/(x - 1)'],
    keyTakeaways: [
      'La tabla de valores enumera valores exactos de y para cada expresión en valores elegidos de x; ábrela desde el panel de análisis.',
      'Elige el inicio y el paso según la pregunta: enteros para una vista general, pasos pequeños para ceros, huecos y límites.',
      'Un cambio de signo entre filas localiza un cero; confírmalo con los marcadores de raíz.',
      'Una fila no definida con vecinas finitas expone un hueco; vecinas que explotan apuntan a una asíntota vertical.',
      'La tabla sugiere límites pero nunca los demuestra: reduce el paso, comprueba la gráfica y confirma con álgebra.',
    ],
    images: [
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-1.png',
        alt: 'Tres gráficas: la parábola y = x^2 - 4, una onda sinusoidal y la gráfica con aspecto de recta de (x^2 - 1)/(x - 1)',
        caption:
          'Las tres expresiones x^2 - 4, sin(x) y (x^2 - 1)/(x - 1) trazadas juntas. La tabla de valores compara puntos exactos de las tres a la vez.',
      },
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-2.png',
        alt: 'Parábola y = x^2 - 4 con vértice en (0, -4) e intersecciones con el eje x en (-2, 0) y (2, 0)',
        caption:
          'x^2 - 4 sola. Su tabla lee valores exactos como f(3) = 5 y f(2) = 0, con un cambio de signo marcando cada cero.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo consigo que la tabla muestre un valor específico de x como 2,5?',
        a: 'Ajusta el tamaño de paso para que la tabla caiga en él: con inicio 0 y paso 0,5, las filas incluyen 2,5. En general, elige un paso que divida la distancia desde tu valor inicial hasta el valor de x que quieres.',
      },
      {
        q: '¿Por qué una fila de la tabla muestra «no definida»?',
        a: 'La expresión no tiene valor en esa x. Eso ocurre en huecos de funciones racionales, en asíntotas verticales y donde una raíz cuadrada o logaritmo recibe una entrada fuera de su dominio. Comprueba las filas vecinas: vecinas finitas sugieren un hueco, vecinas que explotan sugieren una asíntota.',
      },
      {
        q: '¿La tabla demuestra lo que vale un límite?',
        a: 'No. Una tabla puede sugerir fuertemente un límite, como muestran las filas de sin(x)/x acercándose a 1, pero un número finito de muestras nunca constituye una prueba. Usa la tabla para formular la conjetura, luego confírmala con álgebra o una gráfica ampliada.',
      },
    ],
    related: [
      '/es/learn/holes-in-rational-functions/',
      '/es/learn/understanding-derivatives/',
      '/es/scientific-calculator/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/graph-ellipses-and-hyperbolas/',
      '/es/learn/graph-3d-functions/',
      '/es/learn/increasing-and-decreasing-intervals/',
    ],
  },
  {
    slug: 'getting-started-graphing-calculator',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar en una calculadora gráfica: guía para principiantes',
    description:
      '¿Nuevo en las calculadoras gráficas? Aprende a escribir tu primera función, ajustar la vista y añadir más expresiones, paso a paso.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Para graficar una función en nuestra calculadora gráfica, escribe solo el lado derecho de la ecuación en una línea de expresión. Para y = x², escribe x^2 y la gráfica aparece de inmediato —no hace falta el signo igual.',
          'Usa ^ para las potencias y * para la multiplicación, así y = 2x + 1 se convierte en 2*x + 1. Cada función compatible —sin, cos, log, sqrt y más— funciona igual: solo escribe la expresión y observa cómo aparece la curva.',
          'La línea de expresión también te da las teclas matemáticas estándar. Para y = √x, escribe sqrt(x); para y = sin x, escribe sin(x). Las constantes también funcionan: pi y e se reconocen, así que sin(pi/2) se traza correctamente y e^x puede escribirse como e^x o exp(x). Si puedes escribirlo en una calculadora científica, puedes escribirlo aquí —la sintaxis es deliberadamente la misma.',
        ],
      },
      {
        heading: 'Escribir tu primera función',
        body: [
          'Haz clic en la primera línea de expresión y escribe x^2. La calculadora lo lee como una expresión cartesiana, y = x², y dibuja la conocida parábola hacia arriba. Las teclas de paréntesis son tu mejor aliado: para algo como y = (x + 1)^2, los paréntesis le dicen a la calculadora exactamente a qué se aplica la potencia.',
          'Si escribes algo que la calculadora no puede entender, lo dirá en lugar de adivinar —comprueba que cada paréntesis de apertura tenga su pareja y que la multiplicación use *. Puedes editar cualquier expresión haciendo clic en ella; la gráfica se actualiza en vivo mientras escribes.',
          'Dos errores causan la mayoría de los errores del primer día. Uno es el signo de multiplicación que falta: 2(x + 1) se ve bien en papel, pero la calculadora necesita 2*(x + 1). El otro son los paréntesis desequilibrados —cuenta tus corchetes de apertura y cierre antes de buscar problemas mayores. Cuando una expresión muestra un error, la solución casi siempre es una de estas dos.',
        ],
      },
      {
        heading: 'Ajustar la vista: desplazar y acercar',
        body: [
          'La parte de la gráfica que ves se llama ventana. Arrastra la gráfica con el ratón (o el dedo en pantallas táctiles) para desplazar a izquierda, derecha, arriba o abajo, y usa los controles de zoom —o desplázate— para acercar a un detalle o alejar para ver el panorama general.',
          'Un buen hábito cuando algo se ve mal: aleja la vista. Una gráfica que parece una recta podría ser una curva ampliada, y una gráfica «que falta» suele estar simplemente fuera de la ventana actual. Acercar es como ajustas la vista a la pregunta que estás haciendo.',
          'Piensa en la ventana como una cámara. Para y = sin(x), una ventana de x = −10 a x = 10 muestra unas tres ondas completas —suficiente para ver el patrón repetido— mientras que acercar al origen muestra una sola cresta en detalle. No hay una única ventana correcta; la adecuada es la que responde a tu pregunta, así que desplaza y acerca libremente hasta que el elemento que necesitas esté claro.',
        ],
      },
      {
        heading: 'Añadir una segunda (y tercera) expresión',
        body: [
          'Cada línea de expresión contiene una gráfica, así que añade una línea nueva por cada función nueva. Prueba escribir sin(x) debajo de tu línea x^2 —ahora ambas curvas comparten los ejes, lo que hace que comparaciones como «¿dónde cruza la onda sinusoidal a la parábola?» sean fáciles de ver de un vistazo.',
          'Más allá de la forma cartesiana por defecto, la calculadora también admite expresiones paramétricas, ecuaciones polares, desigualdades, puntos y tablas de valores. No las necesitas el primer día, pero saber que existen te ayuda a reconocer la herramienta adecuada más adelante.',
          'También puedes mezclar tipos en una pantalla. Traza la desigualdad y > x^2 junto a la propia parábola x^2 para ver exactamente qué región se sombrea, o añade un punto en (2, 4) para marcar una ubicación en la curva. Superponer tipos así convierte la calculadora de una herramienta de graficado en un espacio de trabajo completo para explorar un problema.',
        ],
      },
      {
        heading: 'Adónde ir a continuación',
        body: [
          'Una vez que puedes escribir, desplazar y acercar, las siguientes habilidades naturales son leer características clave de una gráfica: hallar raíces y ceros, marcar mínimos y máximos locales, y hallar dónde se intersecan dos gráficas. Todo eso está cubierto en este centro de aprendizaje.',
          'Si tu clase está trabajando con una familia específica de funciones, el centro también tiene guías para cuadráticas, ecuaciones polares, funciones a trozos y la tabla de valores —elige la que coincida con la tarea de esta noche.',
          'La forma más rápida de sentirte cómodo es diez minutos de juego: grafica x^2, luego cámbiala a x^3, luego a (x - 2)^2 + 1, observando cómo cada edición mueve la curva. Desarrollarás una intuición por la sintaxis y la ventana que ningún manual puede darte —y cada guía posterior de este centro asume exactamente este nivel de comodidad.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2*x + 1', 'sin(x)'],
    keyTakeaways: [
      'Escribe solo el lado derecho de la ecuación —no hace falta el signo igual.',
      'Usa ^ para las potencias y * para la multiplicación, p. ej. 2*x + 1.',
      'Arrastra para desplazar y desplázate para acercar, para que la ventana coincida con tu pregunta.',
      'Cada línea de expresión nueva añade otra gráfica sobre los mismos ejes.',
      'Cartesiana es la forma por defecto; también existen formas paramétricas, polares y de desigualdad.',
    ],
    images: [
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-1.png',
        alt: 'Gráfica limpia en la vista por defecto que muestra x^2 como una parábola, 2*x + 1 como una recta y sin(x) como una onda, todas en un mismo conjunto de ejes',
        caption:
          'Tres expresiones —x^2, 2*x + 1 y sin(x)— trazadas juntas en la vista por defecto. Observa cómo cada línea de expresión nueva añade otra gráfica sobre los mismos ejes, así las curvas pueden compararse directamente.',
      },
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-2.png',
        alt: 'Gráfica limpia en la vista por defecto de la parábola única y = x^2 centrada en el origen',
        caption:
          'Tu primera gráfica: escribir x^2 sola produce la conocida parábola hacia arriba. Esta vista en la ventana por defecto es el punto de partida de cada gráfica —desplaza y acerca desde aquí para explorar.',
      },
    ],
    faqs: [
      {
        q: '¿Escribo el signo igual al introducir una función?',
        a: 'No. Escribe solo el lado derecho de la ecuación. Para y = x², escribe x^2 —la calculadora ya sabe que cada línea de expresión es una ecuación y = ....',
      },
      {
        q: '¿Por qué no se ve mi gráfica?',
        a: 'La razón más común es que la gráfica está fuera de la ventana actual. Aleja la vista para ampliar la vista y arrastra para desplazarte. Comprueba también errores tipográficos, como un paréntesis que falta o un * olvidado para la multiplicación.',
      },
      {
        q: '¿Cómo escribo 2x para que la calculadora lo entienda?',
        a: 'Escribe 2*x con un signo de multiplicación explícito. La calculadora no acepta la multiplicación implícita como 2x o 3(x + 1) —escribe siempre 2*x y 3*(x + 1).',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/graph-piecewise-functions/',
      '/es/learn/graph-polar-equations/',
      '/es/learn/parametric-vs-cartesian/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-quadratic-equations',
    reviewedOn: '2026-11-28',
    title: 'Cómo resolver ecuaciones cuadráticas en una calculadora gráfica',
    description:
      'Resuelve ecuaciones cuadráticas en una calculadora gráfica: grafica la cuadrática, marca las intersecciones con el eje x y comprueba el discriminante.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Para resolver una ecuación cuadrática en nuestra calculadora gráfica, pasa todo a un lado para que se lea ax² + bx + c = 0, luego escribe el lado derecho —por ejemplo x^2 - 4— en una línea de expresión. Las soluciones son los valores de x donde la parábola cruza el eje x.',
          'Usa los marcadores de raíz/cero del panel de análisis para fijar cada intersección con precisión. Donde la parábola cruza el eje x es donde y = 0, que es exactamente lo que significa «resolver la ecuación».',
          'Esto funciona porque cada punto de la gráfica es un par (x, y) que satisface y = ax² + bx + c. En una intersección con el eje x, y = 0, así que el valor de x satisface ax² + bx + c = 0 —la misma ecuación que te pidieron resolver. La gráfica no es solo una imagen de la respuesta; los cruces son la respuesta.',
        ],
      },
      {
        heading: 'Ponla primero en forma estándar',
        body: [
          'Una ecuación cuadrática puede llegar con muchos atuendos: x² + 5 = 6x, (x + 1)² = 9 o x² = 4. Pasa cada término a un lado antes de graficar, para que cada ecuación se lea algo = 0. Los tres ejemplos anteriores se convierten en x^2 - 6*x + 5, x^2 + 2*x - 8 y x^2 - 4.',
          'Este paso no es opcional: las intersecciones con el eje x de la gráfica son las soluciones solo cuando graficas toda la expresión igual a cero. Si graficas x² en una línea y 4 en otra, usa la herramienta de intersección en las dos gráficas —las coordenadas x de los puntos de intersección son las mismas soluciones.',
          'La forma de vértice necesita el mismo tratamiento. Para (x + 1)² = 9, pasa los términos para obtener x^2 + 2*x - 8 = 0 antes de graficar. Si desarrollar a mano parece propenso a errores, grafica los dos lados por separado —(x+1)^2 en una línea y 9 en la siguiente— y lee las intersecciones. Ambas rutas terminan en los mismos valores de x; elige aquella en la que sea menos probable que te equivoques.',
        ],
      },
      {
        heading: 'Halla los ceros con las herramientas de análisis',
        body: [
          'Con la cuadrática graficada, abre el panel de análisis y elige el marcador de raíz/cero. Colócalo cerca de una intersección con el eje x y se ajustará al cero exacto. Para x^2 - 4 obtendrás x = 2 y x = −2; comprueba ambos sustituyendo de nuevo: 2² − 4 = 0 y (−2)² − 4 = 0.',
          'Amplía primero una intersección si el marcador cae en un lugar inesperado. Cerca de una raíz, la parábola cruza el eje con un ángulo poco pronunciado, y una vista más cercana ayuda a la herramienta a fijarse en el punto correcto.',
          'Comprueba con la tabla de valores: busca las filas donde y cambia de signo, y el cero está entre ellas. Para x^2 - 4, la tabla muestra y = −3 en x = 1 e y = 0 en x = 2 —el cambio de signo encierra la raíz. Cuando el marcador y la tabla están de acuerdo, puedes confiar en la respuesta.',
        ],
      },
      {
        heading: 'Lee el discriminante a simple vista',
        body: [
          'Antes incluso de marcar las raíces, la gráfica te dice cuántas soluciones reales existen. Una parábola que cruza el eje x dos veces significa dos soluciones reales (discriminante positivo). Una que solo toca el eje en su vértice —como x^2 + 2*x + 1, que toca en x = −1— significa exactamente una solución repetida (discriminante cero).',
          'Una parábola que nunca toca el eje x, como x^2 + 1, significa que no hay soluciones reales (discriminante negativo). Esta es la comprobación de cordura más rápida del álgebra: la ecuación x² = −1 no tiene solución real, y la gráfica muestra la curva flotando por completo por encima del eje.',
          'La gráfica también muestra dónde la cuadrática es positiva o negativa —los tramos por encima del eje frente a los de abajo. Para x^2 - 4, la parábola baja por debajo del eje entre x = −2 y x = 2, así que la desigualdad x² − 4 < 0 se cumple exactamente ahí. Resolver ecuaciones y desigualdades es la misma imagen leída de dos maneras.',
        ],
      },
      {
        heading: 'Conecta la gráfica con la factorización',
        body: [
          'Las intersecciones son la forma factorizada hecha visible. La parábola x^2 - 3*x + 2 cruza en x = 1 y x = 2, y en efecto la cuadrática se factoriza como (x − 1)(x − 2). Cada intersección es la raíz de un factor: la gráfica cruza el eje exactamente donde un factor es igual a cero.',
          'Usa esto como hábito de comprobación: factoriza la cuadrática en papel, luego grafica para confirmar que las intersecciones coinciden con tus factores. Cuando no están de acuerdo, la gráfica suele revelar qué paso salió mal.',
          'También puedes predecir el número de raíces antes de graficar con el discriminante b² − 4ac. Para x^2 - 3*x + 2, eso es 9 − 8 = 1, positivo, así que espera dos raíces distintas —y la gráfica confirma cruces en x = 1 y x = 2. Predicción en papel, confirmación en pantalla: ese ciclo convierte la calculadora en una herramienta de comprobación en lugar de una muleta.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^2 - 3*x + 2', 'x^2 + 2*x + 1', 'x^2 + 1'],
    keyTakeaways: [
      'Reescribe la ecuación como ax² + bx + c = 0, luego grafica el lado izquierdo.',
      'Las soluciones son las intersecciones con el eje x —márcalas con la herramienta de raíz/cero.',
      'Dos cruces = dos soluciones reales; un toque = una solución repetida; ninguno = no hay soluciones reales.',
      'Cada intersección con el eje x corresponde a un factor (x − intersección) en la forma factorizada.',
      'Amplía cerca de una intersección antes de colocar un marcador para mayor precisión.',
    ],
    images: [
      {
        src: '/images/learn/solve-quadratic-equations/graph-1.png',
        alt: 'Cuatro parábolas: dos que cruzan el eje x dos veces, una que toca en x = -1 y una que flota por encima del eje',
        caption:
          'Las cuatro expresiones para probar trazadas juntas. De izquierda a derecha puedes leer los tres casos del discriminante: dos cruces (dos soluciones reales), un solo toque en x = −1 (una solución repetida) y ningún contacto con el eje (no hay soluciones reales).',
      },
      {
        src: '/images/learn/solve-quadratic-equations/graph-2.png',
        alt: 'La parábola y = x^2 - 4 sola, una forma de U simétrica que cruza el eje x en x = -2 y x = 2',
        caption:
          'La parábola y = x^2 − 4 trazada sola. Cruza el eje x en x = −2 y x = 2 —exactamente las dos soluciones de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: '¿Qué pasa si la parábola nunca cruza el eje x?',
        a: 'Entonces la ecuación no tiene soluciones reales —el discriminante es negativo. Por ejemplo, x² + 1 = 0 no tiene solución real, y su gráfica flota por completo por encima del eje x. Las soluciones son números complejos, que la gráfica por sí sola no puede mostrar.',
      },
      {
        q: '¿Grafico y = x² e y = 4 por separado, o y = x² − 4?',
        a: 'Ambas funcionan. Graficar x^2 - 4 y leer sus ceros es la ruta más directa. Graficar x^2 y 4 como dos expresiones y hallar sus puntos de intersección da las mismas respuestas —las coordenadas x de las intersecciones son las soluciones.',
      },
      {
        q: '¿Qué significa cuando la parábola solo toca el eje?',
        a: 'Es una raíz repetida (doble): el discriminante es igual a cero. La cuadrática x^2 + 2*x + 1 toca el eje en x = −1, así que la solución es x = −1 dos veces, y la forma factorizada es (x + 1)².',
      },
    ],
    related: [
      '/es/learn/getting-started-graphing-calculator/',
      '/es/learn/find-roots-and-zeros/',
      '/es/examples/projectile-motion/',
      '/es/learn/function-transformations/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/math-functions/quadratic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'derivative-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar la derivada en un punto en una calculadora gráfica',
    description:
      'Halla la derivada en un punto en una calculadora gráfica con la herramienta de recta tangente: colócala en tu valor de x y lee la pendiente.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Para hallar la derivada de una función en un punto en nuestra calculadora gráfica, grafica la función y abre la herramienta de recta tangente del panel de análisis. Coloca la tangente en el valor de x que te importa —la pendiente de esa recta tangente es la derivada en ese punto.',
          'Por ejemplo, grafica x^3 - 3*x, pon la tangente en x = 2 y lee la pendiente: es 9, coincidiendo con la regla de cálculo f\'(x) = 3x² − 3 evaluada en x = 2. No hay fórmula que escribir —la herramienta mide la pendiente de la curva por ti.',
          'La idea detrás de la herramienta es la misma definición que ves en clase: la derivada es el límite de las pendientes de las rectas secantes cuando los dos puntos se fusionan. La herramienta de tangente se salta el límite y mide la pendiente final directamente. Por eso su número coincide con las reglas de derivación —calcula la misma cantidad, solo numéricamente en lugar de simbólicamente. Ayuda pensar en la derivada como la lectura de un velocímetro. En una gráfica de distancia frente a tiempo, la pendiente de la tangente en un momento es la velocidad en ese instante; en una curva de beneficio, es el beneficio marginal de una unidad más. La herramienta de tangente convierte cualquier pregunta de «qué tan rápido ahora mismo» en un número que puedes leer en la pantalla.',
        ],
      },
      {
        heading: 'Paso a paso con la herramienta de tangente',
        body: [
          'Primero, escribe la función en una línea de expresión —usa x^3 - 3*x como tu curva de práctica. Luego, abre el panel de análisis y selecciona la herramienta de recta tangente, luego elige (o escribe) el valor de x donde quieres la derivada. Aparece una recta pegada a la curva en ese punto, etiquetada con su pendiente.',
          'La etiqueta de pendiente es tu respuesta: es f\'(a), la tasa de cambio instantánea en x = a. Mueve la tangente a lo largo de la curva y observa cómo cambia la pendiente —donde la curva es empinada la pendiente es grande, donde se aplana la pendiente se reduce a cero.',
          'Si tu valor de x no es un número redondo, escríbelo exactamente en lugar de arrastrar el punto. Para la derivada de sin(x) en x = pi/2, introduce pi/2 como el punto —la tangente queda plana y la pendiente lee 0, confirmando que la onda sinusoidal alcanza su máximo ahí. Escribir el punto evita el tambaleo de arrastrar y da la lectura más limpia. Asegúrate de que la tangente esté unida a la expresión correcta cuando hay varias graficadas. Con x^3 - 3*x, x^2 y sin(x) todos en pantalla, selecciona primero la curva y luego el punto —de lo contrario, la pendiente que leas podría pertenecer a la función equivocada. Cuando dudes, oculta las otras expresiones temporalmente para que solo tu curva objetivo sea visible.',
        ],
      },
      {
        heading: 'Ver toda la derivada con la gráfica de derivada',
        body: [
          'Si en lugar de un punto quieres la derivada en todas partes, usa la gráfica de derivada numérica del panel de análisis. Dibuja una curva nueva que muestra f\'(x) a lo largo de la ventana visible —la propia función pendiente.',
          'Lee la gráfica igual que leerías cualquier gráfica: su altura en x = a es la derivada en a. Para la curva de práctica x^3 - 3*x, la gráfica de derivada es la parábola hacia arriba 3x² − 3, que baja por debajo del eje entre x = −1 y x = 1 donde la curva original desciende. Pasar el cursor sobre la gráfica de derivada en cualquier x da la derivada de ese punto numéricamente.',
          'La gráfica de derivada también es la forma más rápida de ver dónde crece o decrece una función: donde la curva de derivada se sitúa por encima del eje, la original está subiendo; donde se sitúa por debajo, la original está bajando. Los ceros de la gráfica de derivada son los puntos de retorno de la original —una imagen responde tres preguntas. La gráfica también resuelve una confusión común: la derivada no es la propia recta tangente, sino la pendiente de esa recta. La gráfica dibuja cada pendiente como una altura, convirtiendo la «inclinación» en un valor de y ordinario que puedes leer, comparar e incluso analizar más. Esa reformulación es toda la idea del cálculo en una imagen.',
        ],
      },
      {
        heading: 'Un ejemplo resuelto para comprobar tu comprensión',
        body: [
          'Toma f(x) = x². Su derivada es f\'(x) = 2x, así que en x = 3 la derivada debería ser 6. Grafica x^2, coloca la tangente en x = 3 y confirma que la herramienta informa una pendiente de 6. Esta comprobación genera confianza: siempre que el número de la herramienta coincida con la regla de potencia que aprendiste en clase, sabes que la estás usando correctamente.',
          'Ahora prueba un punto donde la respuesta sea cero. En la misma gráfica, mueve la tangente a x = 0 —la parte inferior de la parábola. La tangente queda plana, pendiente 0, que es exactamente donde se sitúa el mínimo de la función. La derivada cero marca los puntos de retorno de una curva suave.',
          'Prueba la misma comprobación en una función trigonométrica. La derivada de sin(x) es cos(x), así que en x = 0 la derivada debería ser cos(0) = 1. Grafica sin(x), coloca la tangente en x = 0 y confirma que la pendiente lee 1 —la onda cruza el origen a 45 grados. Un ejemplo confirmado por familia de funciones construye el hábito de verificar antes de confiar. Ten una pequeña biblioteca de ejemplos verificados: x^2 en x = 3 da 6, sin(x) en x = 0 da 1, y e^x en x = 0 da 1, ya que la derivada de e^x es ella misma. Siempre que una respuesta nueva parezca sospechosa, vuelve a ejecutar una de estas comprobaciones —si la herramienta está de acuerdo con el valor conocido, el método es sólido y la sorpresa está en tu álgebra, no en la herramienta.',
        ],
      },
      {
        heading: 'Donde la derivada no existe',
        body: [
          'La herramienta de tangente también expone dónde se rompe el cálculo. Grafica abs(x) —la función de valor absoluto en forma de V— y coloca la tangente en x = 0. La herramienta no puede decidirse por una sola pendiente porque la curva tiene una esquina afilada ahí; la pendiente que viene de la izquierda es −1 y la de la derecha es +1.',
          'Esto es matemática honesta, no un fallo de la herramienta: la derivada en una esquina o cúspide realmente no existe. Si la lectura de pendiente salta o se niega a estabilizarse mientras mueves el punto, mira la gráfica —probablemente has hallado un punto afilado.',
          'La misma advertencia se aplica en las tangentes verticales. Cerca de una, la lectura de pendiente crece sin límite a medida que te acercas al punto —la gráfica se vuelve casi vertical, y ningún número finito es la respuesta correcta. Siempre que la lectura se comporte de forma salvaje, detente y mira la forma: la geometría siempre explica el número.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^2', 'sin(x)'],
    keyTakeaways: [
      'La derivada en un punto es igual a la pendiente de la recta tangente ahí.',
      'Usa la herramienta de recta tangente del panel de análisis —colócala en tu valor de x y lee la pendiente.',
      'La gráfica de derivada numérica dibuja toda la función pendiente f\'(x) de una vez.',
      'Comprueba con la regla de potencia en una función conocida (x² en x = 3 → pendiente 6).',
      'Las esquinas afiladas como abs(x) en x = 0 no tienen derivada —la herramienta no puede decidirse por una pendiente.',
    ],
    images: [
      {
        src: '/images/learn/derivative-at-a-point/graph-1.png',
        alt: 'Tres curvas: x^3 - 3*x con forma de onda, la parábola x^2 y la onda sin(x), trazadas juntas en un mismo conjunto de ejes',
        caption:
          'Las tres curvas de práctica —x^3 − 3x, x^2 y sin(x)— trazadas juntas. Coloca la herramienta de tangente en cualquiera de ellas y la lectura de pendiente da la derivada en ese punto.',
      },
      {
        src: '/images/learn/derivative-at-a-point/graph-2.png',
        alt: 'La curva y = x^3 - 3*x sola, bajando hasta un mínimo local cerca de x = 1 y subiendo hasta un máximo local cerca de x = -1',
        caption:
          'La curva y = x³ − 3x trazada sola. La derivada es cero en los dos puntos de retorno (x = −1 y x = 1), positiva donde la curva sube y negativa donde baja —la herramienta de tangente hace esto visible punto por punto.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo simplemente escribir una fórmula de derivada como nDeriv?',
        a: 'Nuestra calculadora no tiene función nDeriv() para escribir. En su lugar, usa el panel de análisis: la herramienta de recta tangente da la derivada en un solo punto, y la gráfica de derivada numérica dibuja f\'(x) en toda la ventana. Los resultados son los mismos —solo cambia el método.',
      },
      {
        q: '¿Qué tan precisa es la pendiente que informa la herramienta?',
        a: 'Es una estimación numérica de la derivada verdadera, precisa hasta varias cifras decimales para funciones suaves. Para la tarea y para comprobar tu trabajo es efectivamente exacta; si necesitas la respuesta simbólica, deriva en papel y usa la herramienta para verificar.',
      },
      {
        q: '¿Por qué la herramienta de tangente se comporta de forma extraña en una esquina?',
        a: 'Porque la derivada no existe ahí. En la esquina de abs(x) en x = 0, la pendiente desde la izquierda es −1 y desde la derecha es +1, así que ninguna pendiente tangente única es correcta. La negativa de la herramienta a decidirse es la respuesta correcta.',
      },
    ],
    related: [
      '/es/learn/understanding-derivatives/',
      '/es/learn/tangent-line-at-a-point/',
      '/es/learn/getting-started-graphing-calculator/',
      '/es/learn/solve-quadratic-equations/',
      '/es/learn/find-local-minimum-and-maximum/',
      '/es/learn/increasing-and-decreasing-intervals/',
      '/es/math-functions/cubic/',
    ],
  },
  {
    slug: 'graph-step-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones escalonadas y la función mayor entero',
    description:
      'Grafica funciones escalonadas en una calculadora gráfica con floor(x): la función mayor entero dibuja una escalera. Sintaxis y desplazamientos.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Para graficar la función mayor entero en nuestra calculadora gráfica, escribe floor(x) en una línea de expresión. La función floor redondea cada x hacia abajo al entero más cercano, y la gráfica sale como una escalera: escalones planos que saltan 1 en cada entero.',
          'Lo que verás es una serie de segmentos horizontales —floor(2.7) = 2, floor(3) = 3, floor(3.2) = 3— con una discontinuidad de salto en cada número entero. Esa forma de escalera es la firma de cada función escalonada.',
          'Las funciones escalonadas aparecen dondequiera que una cantidad salta en umbrales: tarifas postales por peso, tramos impositivos por ingresos, cortes de calificación por puntuación. La calculadora las trata como cualquier otra función —escribe floor(x) y obtienes la escalera— lo que facilita modelar estas situaciones y leer valores de los escalones.',
        ],
      },
      {
        heading: 'Qué hace la función mayor entero',
        body: [
          'La función mayor entero, escrita ⌊x⌋ y también llamada función floor, devuelve el mayor entero menor o igual que x. Así floor(4.9) = 4, floor(4) = 4 y —el complicado— floor(−1.2) = −2, porque −2 es el mayor entero que sigue siendo menor o igual que −1.2.',
          'Cada valor de salida se mantiene en todo un intervalo: floor(x) = 2 para cada x desde 2 hasta (pero sin incluir) 3. Por eso la gráfica es plana entre enteros y salta en los propios enteros —la función es constante en cada intervalo [n, n + 1).',
          'El lado negativo es donde los estudiantes se sorprenden, así que pruébalo en la tabla: floor(−0.3) = −1, no 0. Redondear hacia abajo significa hacia infinito negativo, no hacia cero. La escalera mantiene su forma, pero las etiquetas cambian: el escalón a altura −1 abarca [−1, 0), igual que el escalón a altura 2 abarca [2, 3).',
        ],
      },
      {
        heading: 'Leer la escalera en la gráfica',
        body: [
          'Mira de cerca lo que dibuja la calculadora en un salto, digamos en x = 2. El segmento que viene de la izquierda se sitúa a altura 1, y el segmento que empieza en x = 2 se sitúa a altura 2. Hay un hueco genuino entre ellos —una discontinuidad de salto— que la calculadora muestra como una ruptura en la escalera, no como un conector inclinado.',
          'En el entero exacto, la función toma el valor superior: floor(2) = 2, ya que el intervalo [2, 3) incluye su extremo izquierdo. Cada escalón incluye por tanto su extremo izquierdo y excluye su extremo derecho, un detalle que puedes confirmar en la tabla de valores siguiente.',
          'Compara con ceil(x), la función techo, para afinar la imagen. Donde floor salta hacia arriba en el entero, ceil ya ha saltado: ceil(2) = 2 pero ceil(1.9) = 2 también, así que sus escalones se sitúan una unidad más arriba en cada intervalo abierto. Graficar floor(x) y ceil(x) juntas muestra dos escaleras desplazadas exactamente una —la diferencia visual entre redondear hacia abajo y redondear hacia arriba.',
        ],
      },
      {
        heading: 'Desplazar y escalar los escalones',
        body: [
          'Las mismas transformaciones que mueven gráficas suaves también mueven escaleras. Escribir floor(x) + 2 eleva cada escalón 2, y floor(x - 3) desplaza toda la escalera 3 unidades a la derecha. Para hacer los escalones más estrechos o más anchos, escala dentro: floor(2*x) pone dos saltos por unidad, mientras que floor(x/2) estira cada escalón a ancho 2.',
          'También puedes cambiar la altura del escalón. floor(2*x)/2 produce escalones de altura 0,5 en lugar de 1 —los saltos siguen cayendo en múltiplos de 0,5, solo la mitad de altos. Experimenta combinando desplazamientos y escalas hasta que puedas predecir la escalera antes de que la calculadora la dibuje.',
          'Los deslizadores hacen rápida esta exploración. Escribe floor(x - h) + k y la calculadora convierte h y k en deslizadores arrastrables —arrastra h y la escalera se desliza a izquierda y derecha; arrastra k y sube o baja. Ver cómo se mueven los saltos mientras arrastras conecta el álgebra de las transformaciones con la imagen al instante.',
        ],
      },
      {
        heading: 'Comprobar valores con la tabla',
        body: [
          'En un salto, la gráfica por sí sola no puede decirte qué valor de extremo toma realmente la función —así que abre la tabla de valores. Una tabla para floor(x) muestra 1,99 → 1, 2 → 2, 2,01 → 2, confirmando que el salto en x = 2 cae en el valor superior.',
          'La tabla también es como lees el comportamiento unilateral cerca de un escalón: los valores justo a la izquierda del entero se acercan al escalón inferior, mientras que el propio entero y todo lo justo a su derecha se sitúan en el escalón superior. Para preguntas de estilo a trozos sobre «¿cuánto es f(2)?» frente a «¿a qué se acerca f cerca de 2?», la gráfica más la tabla dan la respuesta completa.',
          'Una precaución: nunca leas un límite en un salto solo de la gráfica. Cuando x se acerca a 2 desde la izquierda, floor(x) se acerca a 1; desde la derecha, se acerca a 2 —así que el límite bilateral no existe. La tabla muestra esto limpiamente con filas en 1,99 y 2,01, mientras la gráfica muestra el hueco. Las funciones escalonadas son el ejemplo clásico de por qué importa el comportamiento unilateral.',
        ],
      },
    ],
    tryExpressions: ['floor(x)', 'floor(2*x)/2', 'ceil(x)'],
    keyTakeaways: [
      'floor(x) es la función mayor entero —escríbela directamente; la gráfica es una escalera.',
      'Cada escalón abarca [n, n + 1): incluye el extremo izquierdo, excluye el derecho.',
      'Los saltos en los enteros son discontinuidades —la calculadora dibuja rupturas, no conectores.',
      'floor(x) + 2 desplaza hacia arriba, floor(x - 3) desplaza a la derecha, floor(2*x) estrecha los escalones.',
      'Usa la tabla de valores para confirmar qué valor toma la función exactamente en un salto.',
    ],
    images: [
      {
        src: '/images/learn/graph-step-functions/graph-1.png',
        alt: 'Tres gráficas de escalera: floor(x) con escalones unitarios, floor(2*x)/2 con escalones de media altura y ceil(x) con escalones desplazados a la derecha',
        caption:
          'Las tres expresiones para probar juntas. floor(x) da la escalera unitaria clásica, floor(2*x)/2 da escalones de la mitad de altos, y ceil(x) —la función techo— muestra la escalera de imagen especular que redondea hacia arriba en lugar de hacia abajo.',
      },
      {
        src: '/images/learn/graph-step-functions/graph-2.png',
        alt: 'La gráfica de escalera de y = floor(x) sola, escalones planos que suben 1 en cada entero con rupturas visibles en los saltos',
        caption:
          'La función mayor entero y = floor(x) trazada sola. Cada escalón horizontal abarca una unidad y la función salta 1 en cada entero —la forma definitoria de una función escalonada.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre floor(x) y ceil(x)?',
        a: 'floor(x) redondea hacia abajo al entero más cercano (floor(2.7) = 2), mientras que ceil(x) redondea hacia arriba (ceil(2.1) = 3). En la gráfica, la escalera de ceil es la imagen especular: sus escalones se sitúan una unidad más arriba, ya que ceil(x) es igual a floor(x) + 1 para cada x no entero.',
      },
      {
        q: '¿Por qué hay huecos en la gráfica en lugar de rectas verticales que conecten los escalones?',
        a: 'Porque la función realmente no tiene valores entre los escalones en el salto —la gráfica va de altura 1 justo a la izquierda de x = 2 a altura 2 en x = 2, sin nada en medio. Dibujar la ruptura honestamente muestra la discontinuidad de salto; una recta conectora implicaría valores que no existen.',
      },
      {
        q: '¿Puedo graficar una función escalonada personalizada, como un horario de costos de envío?',
        a: 'Sí, usando la solución paramétrica para funciones a trozos: grafica una expresión paramétrica por cada pieza plana (x = t, y = <precio>, con el rango de t puesto en el intervalo de esa pieza). Cada pieza dibuja su propio segmento horizontal, construyendo el horario escalón a escalón.',
      },
    ],
    related: [
      '/es/learn/graph-piecewise-functions/',
      '/es/learn/what-is-a-function/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/graphing-inequalities/',
      '/es/learn/getting-started-graphing-calculator/',
      '/es/math-functions/absolute-value/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'evaluate-functions-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Cómo evaluar una función en un punto en una calculadora gráfica',
    description:
      'Evalúa una función en un punto en una calculadora gráfica: usa la tabla de valores o traza la gráfica para responder f(3) = ?. Flujo rápido.',
    sections: [
      {
        heading: 'La respuesta directa',
        body: [
          'Para evaluar una función en un punto —para responder «f(3) = ?»— escribe la función en una línea de expresión y abre la tabla de valores. Busca la fila de tu valor de x y lee la y correspondiente: ese número es el valor de la función en ese punto.',
          'Para f(x) = x² + 1, la fila de la tabla para x = 3 lee 10, así que f(3) = 10. La tabla hace la sustitución por ti, exacta e instantánea, sin errores aritméticos.',
          'La sustitución es todo lo que hace la calculadora —sustituye x por 3 en x² + 1 y calcula 9 + 1 = 10. Saber esto te mantiene al mando: la tabla está haciendo sustitución rápida, no magia. Para funciones sencillas, prueba primero la aritmética mental y usa la tabla para confirmar; para las complicadas como 2.7*sin(1.3) + sqrt(5), deja que la tabla haga el trabajo.',
        ],
      },
      {
        heading: 'Usar la tabla de valores',
        body: [
          'La tabla de valores enumera x en un lado y la f(x) calculada en el otro. Escribe x^2 + 1 en una línea de expresión, abre la tabla y desplázate o salta a x = 3 —la tabla muestra 10. Muchas tablas te permiten introducir una x específica directamente, que es la ruta más rápida cuando solo necesitas un valor.',
          'La tabla brilla cuando necesitas varios valores a la vez: f(−2), f(−1), f(0), f(1), f(2) aparecen como cinco filas ordenadas. Esos son exactamente los datos que necesitas para esbozar una gráfica a mano o rellenar una tabla de tarea, calculados sin tocar un solo paso aritmético.',
          'La mayoría de las tablas te permiten fijar el tamaño de paso —el hueco entre filas consecutivas de x. Un paso de 1 da la retícula entera; un paso de 0,5 rellena las mitades. Cuando busques dónde una función cruza cero, reduce el paso alrededor del cambio de signo: las filas en 1,9, 2,0, 2,1 fijan el cruce mucho mejor que las filas en 1, 2, 3. El tamaño de paso es un control de zoom para la tabla.',
        ],
      },
      {
        heading: 'Trazar el punto en la gráfica',
        body: [
          'Si quieres ver el valor en la propia curva, pasa el cursor sobre la gráfica o traza a lo largo de ella. A medida que te mueves por x^2 + 1, un marcador sigue la curva y muestra las coordenadas (x, y) en vivo —detente en x = 3 y la lectura confirma (3, 10).',
          'Trazar es especialmente útil para puntos entre los enteros bonitos, donde la tabla podría no tener fila. Desliza el marcador a x = 2,5 en x^2 + 1 y lee y = 7,25 directamente: la gráfica te da valores que la tabla se saltó.',
          'Trazar tiene un truco más: el marcador se pega a la curva, así que no puedes leer accidentalmente un punto que está fuera de la gráfica. En bocetos en papel los estudiantes suelen leer mal las alturas; la lectura de trazo (2,5, 7,25) garantiza que el punto está exactamente en la función. Úsala siempre que una pregunta pida un valor «de la gráfica».',
        ],
      },
      {
        heading: 'Valores exactos y entradas especiales',
        body: [
          'Algunas entradas merecen respuestas exactas en lugar de decimales. Escribe sin(x), abre la tabla y mira x = pi/2: el valor es 1, exactamente lo que predice el círculo unitario. La calculadora entiende pi como una constante, así que sin(pi/2) evalúa la entrada consciente simbólicamente a la respuesta limpia.',
          'Vigila las restricciones de dominio de la misma manera. Grafica sqrt(x) y comprueba la tabla en x = −4: no hay valor real, porque la raíz cuadrada de un número negativo no es real. La entrada en blanco o de error de la tabla es la calculadora diciéndote que −4 está fuera del dominio de la función —un hecho que vale la pena anotar antes de asumir que cada x tiene respuesta.',
          'Las fracciones también funcionan como entradas. Evalúa sin(x) en x = pi/6 en la tabla y obtienes 0,5 —el valor exacto del círculo unitario, sin polvo decimal. Como pi se almacena como una constante verdadera en lugar de 3,14159, las evaluaciones de ángulos especiales salen limpias. Esto hace que la tabla sea una herramienta legítima para comprobar la tarea de trigonometría, no solo aproximaciones decimales.',
        ],
      },
      {
        heading: 'Por qué importa esto: notación de función',
        body: [
          'Cada pregunta «f(3) = ?» es la misma idea con notación de función: el 3 entra en la regla, la salida sale. Evaluar en la calculadora refuerza esto —la línea de expresión contiene la regla f, y la tabla o el trazo le alimentan entradas.',
          'Esta es la habilidad bajo temas mayores: comprobar si un punto está en una gráfica (¿la tabla da y = 10 en x = 3?), probar soluciones candidatas a ecuaciones y construir los pares ordenados (3, 10) que se convierten en puntos en un boceto dibujado a mano. Domina la evaluación y el resto del trabajo con funciones se vuelve más fácil.',
          'La evaluación también es el motor dentro de la resolución de ecuaciones. Para comprobar si x = 2 resuelve x² − 3x + 2 = 0, evalúa x^2 - 3*x + 2 en x = 2: la tabla lee 0, así que 2 queda confirmado como solución. Cada paso de «sustitúyelo de nuevo» que pide tu profesor es una evaluación —y ahora tienes una forma rápida y fiable de hacerlo.',
        ],
      },
    ],
    tryExpressions: ['x^2 + 1', 'sin(x)', 'sqrt(x)'],
    keyTakeaways: [
      'Escribe la función, abre la tabla de valores y lee f(x) en tu x.',
      'Introduce una x específica directamente en la tabla para la búsqueda de un solo valor más rápida.',
      'Traza o pasa el cursor a lo largo de la gráfica para leer valores entre filas de la tabla.',
      'Constantes como pi funcionan en la tabla —sin(pi/2) se evalúa exactamente a 1.',
      'Una entrada en blanco o de error en la tabla significa que la x está fuera del dominio de la función.',
    ],
    images: [
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-1.png',
        alt: 'Tres curvas trazadas juntas: la parábola x^2 + 1, la onda sin(x) y la curva de raíz cuadrada sqrt(x) que empieza en el origen',
        caption:
          'Las tres expresiones para probar trazadas juntas: la parábola x² + 1, la onda sinusoidal sin(x) y la media curva de sqrt(x) que empieza en el origen. Abre la tabla con cualquiera de estas graficadas para evaluarla en cualquier x.',
      },
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-2.png',
        alt: 'La parábola y = x^2 + 1 sola, una forma de U con su punto más bajo en (0, 1)',
        caption:
          'La parábola y = x² + 1 trazada sola. Su tabla lee f(3) = 10 —busca la fila x = 3 y la columna y da el valor evaluado directamente.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo evalúo f(3) si mi función usa notación de función?',
        a: 'La calculadora no necesita la parte f(x) = —escribe solo la regla, x^2 + 1, en una línea de expresión. Luego la tabla de valores o la lectura de trazo te da f(3) en x = 3.',
      },
      {
        q: '¿Qué pasa si el valor de x que necesito no está en la tabla?',
        a: 'Introdúcelo directamente si tu tabla permite valores personalizados de x, o traza a lo largo de la gráfica: pasa el cursor del marcador hasta tu x y lee la lectura (x, y) en vivo. Trazar funciona para cualquier x en la ventana visible, incluidos decimales que la tabla se saltó.',
      },
      {
        q: '¿Puede la calculadora mostrar respuestas exactas como √2 en lugar de 1,414?',
        a: 'La tabla y el trazo dan valores decimales. Para formas exactas como sin(pi/2) = 1, la entrada usa la constante exacta pi y el resultado es el valor limpio; para salidas irracionales como sqrt(2), obtienes la aproximación decimal.',
      },
    ],
    related: [
      '/es/learn/what-is-a-function/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/getting-started-graphing-calculator/',
      '/es/learn/solve-quadratic-equations/',
      '/es/learn/find-roots-and-zeros/',
      '/es/math-functions/cubic/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'estimate-limits-with-table',
    reviewedOn: '2026-11-28',
    title: 'Cómo estimar límites con una calculadora gráfica (método de tabla)',
    description:
      'Estima límites con el método de la tabla de valores: muestrea valores de x desde ambos lados con tres ejemplos clásicos y sus límites.',
    sections: [
      {
        heading: 'La respuesta directa: construye una tabla en ambos lados',
        body: [
          'Un límite pregunta a qué valor se acerca una función cuando x se acerca a algún número —y una calculadora gráfica lo estima evaluando la función en valores de x que se acercan cada vez más a ese número tanto desde la izquierda como desde la derecha. Si las salidas se asientan hacia el mismo número desde ambos lados, ese número es tu estimación del límite.',
          'La herramienta para esto es la tabla de valores: en lugar de adivinar a partir de la gráfica, lees números reales calculados. Abre el panel de análisis, elige la tabla de valores e introduce valores de x como 0,9, 0,99, 0,999 en el lado izquierdo de x = 1 y 1,001, 1,01, 1,1 en el lado derecho. Cuando los valores de y convergen al mismo valor desde ambas direcciones, tienes una estimación confiable —pero una estimación, no una prueba, como explica la sección 4.',
        ],
      },
      {
        heading: 'Paso a paso: el ejemplo clásico (x^2 − 1)/(x − 1)',
        body: [
          'Escribe (x^2-1)/(x-1) como expresión cartesiana. Prueba evaluarla en x = 1 y la calculadora se niega —la división entre cero no está definida ahí, así que la función tiene un hueco en x = 1. Pero el límite pregunta a qué se acerca la función cerca de x = 1, no a qué es igual en x = 1, y son dos preguntas distintas.',
          'Abre la tabla de valores e introduce 0,9, 0,99, 0,999, luego 1,001, 1,01, 1,1. Las salidas leen 1,9, 1,99, 1,999, 2,001, 2,01, 2,1 —acercándose a 2 desde ambos lados. El álgebra lo confirma: para x ≠ 1 la expresión se simplifica a x + 1. Así que el límite cuando x se acerca a 1 es 2, aunque la propia función no esté definida ahí. Este es todo el sentido de los límites: comportamiento cerca de un punto, independiente del comportamiento en el punto.',
          'Un segundo clásico pertenece a tu kit de herramientas: sin(x)/x cuando x se acerca a 0. La función no está definida en 0, pero la tabla en 0,1, 0,01, 0,001 lee 0,9983, 0,99998, 0,9999998 —acercándose a 1. Este límite es famoso porque ningún álgebra lo simplifica; la tabla es realmente como la mayoría de los estudiantes lo conocen por primera vez, y la gráfica confirma el pico suave en (0, 1).',
        ],
      },
      {
        heading: 'Por qué importan ambos lados',
        body: [
          'Un límite bilateral existe solo cuando los acercamientos por la izquierda y por la derecha coinciden. Grafica abs(x)/x y construye una tabla alrededor de x = 0: desde la derecha (0,1, 0,01, 0,001) cada salida es 1, y desde la izquierda (−0,1, −0,01, −0,001) cada salida es −1. Los dos lados se niegan a coincidir, así que el límite cuando x se acerca a 0 no existe.',
          'Este es el paso que los principiantes se saltan: leer un lado y declarar la victoria. Muestra siempre ambos. En nuestra calculadora la tabla te permite mezclar valores de x libremente, así que pon valores del lado izquierdo y del lado derecho en la misma tabla y observa si las salidas marchan hacia un número compartido o se dividen en dos bandos. Una división significa que no hay límite bilateral —y esa es una respuesta real, no un fracaso del método.',
          'Los límites unilaterales merecen el mismo cuidado. A veces un problema pide específicamente el límite desde la derecha (escrito con un pequeño superíndice +) o desde la izquierda —por ejemplo, el límite por la derecha de abs(x)/x en 0 es 1, mientras que el límite por la izquierda es −1. En la tabla, eso solo significa leer los valores del lado solicitado. Los límites bilaterales requieren que ambos límites unilaterales existan y coincidan; cuando un libro de texto pide un límite unilateral, la mitad de la tabla es toda la respuesta.',
        ],
      },
      {
        heading: 'Lo que una tabla no puede demostrar',
        body: [
          'Una calculadora evalúa un número finito de puntos; un límite es una afirmación sobre infinitos. Para 1/x cerca de x = 0, la tabla muestra salidas como 10, 100, 1000 a la derecha y −10, −100, −1000 a la izquierda —la función explota en direcciones opuestas, así que no hay límite finito. La tabla lo sugiere fuertemente, pero la conclusión de que crece sin límite es tu juicio matemático, no algo que la tabla haya demostrado.',
          'Peor aún, las tablas pueden engañar con funciones oscilantes como sin(1/x) cerca de 0, que oscila entre −1 y 1 para siempre —unos pocos puntos muestreados podrían sugerir accidentalmente un patrón que no existe. Trata la tabla como evidencia, emparéjala con la gráfica y reserva la palabra demostrar para el álgebra: la calculadora estima, y tú concluyes.',
        ],
      },
      {
        heading: 'Empareja la tabla con la gráfica',
        body: [
          'El flujo de trabajo más fuerte usa ambas vistas. Grafica (x^2-1)/(x-1) junto a la recta horizontal y = 2 (prueba las expresiones siguientes): la curva se pega a la recta en todas partes excepto el hueco en x = 1, que la gráfica revela y la tabla por sí sola oculta. Mientras tanto sin(x)/x muestra un pico suave de 1 en x = 0 en ambas vistas, confirmando la tabla numéricamente.',
          'Un hábito práctico: siempre que una tabla sugiera un límite, amplía la gráfica alrededor de ese punto y comprueba que la imagen esté de acuerdo —ninguna asíntota oculta, ninguna oscilación, ningún comportamiento dividido. Cuando ambas vistas cuentan la misma historia, tu estimación es tan sólida como puede ser la evidencia numérica. Para el lado de asíntotas de esta historia, consulta el artículo sobre asíntotas.',
          'Un consejo práctico: elige tus valores de x geométricamente, no aritméticamente. Valores como 0,9, 0,99, 0,999 se acercan al objetivo diez veces más rápido con cada paso, así que tres entradas revelan la tendencia que diez valores espaciados uniformemente difuminarían. Si las salidas se estabilizan en las cifras decimales que te importan, detente —más dígitos cuestan tiempo sin añadir información. Y cuando un límite involucra el propio infinito, como 1/x cuando x crece mucho, el mismo método funciona al revés: tabula x = 10, 100, 1000 y observa las salidas 0,1, 0,01, 0,001 asentarse hacia 0.',
        ],
      },
    ],
    tryExpressions: ['(x^2-1)/(x-1)', '2', 'sin(x)/x'],
    keyTakeaways: [
      'Un límite se estima evaluando la función en valores de x que se acercan al objetivo tanto desde la izquierda como desde la derecha.',
      'Para (x^2-1)/(x-1), los valores de la tabla 1,9, 1,99, 1,999, … y 2,001, 2,01, 2,1, … convergen a 2 —el límite en x = 1.',
      'Un límite bilateral existe solo si ambos lados coinciden; abs(x)/x se acerca a 1 desde la derecha y a −1 desde la izquierda, así que su límite en 0 no existe.',
      'Las tablas sugieren pero nunca demuestran: 1/x explota cerca de 0 y sin(1/x) oscila para siempre, casos en los que el muestreo por sí solo puede engañar.',
      'Comprueba siempre la tabla con la gráfica —la tabla da precisión, la gráfica revela huecos, asíntotas y oscilación.',
    ],
    images: [
      {
        src: '/images/learn/estimate-limits-with-table/graph-1.png',
        alt: 'Gráfica de (x^2-1)/(x-1) con la recta y = 2 y sin(x)/x, mostrando cómo ambas funciones se acercan a sus límites',
        caption:
          'Las expresiones (x^2-1)/(x-1), y = 2 y sin(x)/x trazadas juntas. Observa la primera curva pegada a y = 2 excepto por el hueco en x = 1, y sin(x)/x alcanzando su máximo en (0, 1).',
      },
      {
        src: '/images/learn/estimate-limits-with-table/graph-2.png',
        alt: 'Gráfica de (x^2-1)/(x-1) sola, una curva con aspecto de recta con un hueco en x = 1',
        caption:
          'La función (x^2-1)/(x-1) por sí sola. La curva sigue y = x + 1 en todas partes excepto el hueco en (1, 2), que el método de tabla detecta numéricamente.',
      },
    ],
    faqs: [
      {
        q: '¿Puede una función tener un límite en un punto donde no está definida?',
        a: 'Sí —el límite describe el comportamiento cerca del punto, no en él. (x^2-1)/(x-1) no está definida en x = 1, pero su límite ahí es 2, porque los valores cercanos de ambos lados se acercan todos a 2.',
      },
      {
        q: '¿Cuántos valores de tabla son suficientes?',
        a: 'No hay un número mágico. Usa varios en cada lado, cada uno aproximadamente diez veces más cerca que el anterior (0,9, 0,99, 0,999, …), y detente cuando las salidas se estabilicen en la precisión que necesitas. Si nunca se estabilizan, eso mismo es información.',
      },
      {
        q: '¿Por qué no leer simplemente el límite de la gráfica?',
        a: 'Puedes, y debes comprobarlo —pero las gráficas tienen resolución de píxeles limitada, mientras que una tabla da valores calculados exactos como 1,999 frente a 2,001. La tabla es el instrumento más preciso; la gráfica es la mejor vista general.',
      },
    ],
    related: [
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/asymptotes-explained/',
      '/es/learn/holes-in-rational-functions/',
      '/es/learn/evaluate-functions-at-a-point/',
      '/es/math-functions/reciprocal/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'line-of-best-fit',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar la recta de mejor ajuste en una calculadora gráfica',
    description:
      'No hay botón de regresión aquí: traza tus datos como puntos, añade y = m*x + b y arrastra los deslizadores hasta que la recta se ajuste.',
    sections: [
      {
        heading: 'La respuesta directa —y una limitación honesta',
        body: [
          'Una recta de mejor ajuste es la recta que mejor resume la tendencia en una nube de puntos de datos. En algunas calculadoras la calculas con un comando de regresión (STAT, luego CALC, luego LinReg); nuestra calculadora no tiene módulo de estadística ni de regresión, así que no puede calcular esa recta por ti. Lo que sí puede hacer es mejor para aprender: trazas tus datos como puntos, añades la expresión m*x + b y arrastras los deslizadores de m y b hasta que la recta atraviese el medio de los puntos a ojo.',
          'El resultado es una recta ajustada, no la recta de mínimos cuadrados —ajustar a ojo es una estimación, y dos personas pueden llegar a rectas ligeramente distintas. Esa honestidad es el punto: ves exactamente qué significa mejor (la recta que equilibra los puntos por encima y por debajo de ella) en lugar de confiar en un número de caja negra. Para datos aproximadamente lineales, la recta a ojo y la verdadera recta de regresión suelen terminar cerca.',
        ],
      },
      {
        heading: 'Qué significa realmente mejor ajuste',
        body: [
          'La definición formal: la recta de mejor ajuste, o recta de mínimos cuadrados, es la recta que minimiza la suma de las distancias verticales al cuadrado —los residuos— entre la recta y los puntos de datos. Elevar al cuadrado castiga más los errores grandes que los pequeños, así que la recta sigue la tendencia general en lugar de perseguir cualquier valor atípico.',
          'No necesitas la fórmula para usar la idea. Un buen ajuste significa que los puntos se dispersan uniformemente por encima y por debajo de la recta sin ninguna curva obvia que sobre. Si los puntos forman una curva, ninguna recta se ajusta bien —y esa es tu señal de que un modelo lineal es el modelo equivocado, algo que un botón de regresión nunca te diría.',
          'Los dos números que lees de los deslizadores tienen significados sencillos. La pendiente m es el cambio previsto en y por cada aumento de una unidad en x —en el ejemplo de estudio, unos 6,5 puntos de examen por hora de estudio. La intersección b es la y prevista cuando x = 0, que solo tiene sentido si x = 0 se sitúa cerca de tus datos; predecir puntuaciones para cero horas de estudio a partir de esta recta es extrapolación, y la extrapolación es donde los modelos lineales se equivocan con más frecuencia.',
        ],
      },
      {
        heading: 'El flujo de trabajo que usan otras calculadoras (conocimiento de fondo)',
        body: [
          'En una calculadora de estilo TI el flujo de trabajo clásico es: introduce tus datos como dos listas en STAT EDIT, abre STAT CALC, elige LinReg(ax+b) y lee la pendiente a, la intersección b y el coeficiente de correlación r. Vale la pena saber que esto existe, porque los libros de texto y los exámenes suelen asumirlo, y la comparación te ayuda a entender qué sustituye nuestro flujo de trabajo con deslizadores.',
          'Pero observa lo que el botón oculta: la máquina elige la recta, y los estudiantes copian los números sin preguntarse si una recta era adecuada. Nuestro flujo de trabajo con deslizadores mantiene ese juicio contigo —tú decides que el ajuste se ve bien, tú lees m y b de los deslizadores, y puedes ver de inmediato cuando los datos se niegan a ser rectos.',
        ],
      },
      {
        heading: 'Ajustar a ojo en nuestra calculadora, paso a paso',
        body: [
          'Primero, introduce tus datos como expresiones de punto —una expresión de punto por cada par (x, y). Toma cinco estudiantes con horas de estudio y puntuaciones de examen: (1, 52), (2, 58), (3, 65), (4, 71), (5, 78). Los puntos aparecen como un diagrama de dispersión. Luego añade la expresión cartesiana m*x + b: como m y b son identificadores libres, se convierten automáticamente en variables de deslizador que puedes arrastrar.',
          'Arrastra m para fijar la inclinación y b para fijar la altura hasta que la recta pase por el medio de la nube, con aproximadamente tantos puntos por encima como por debajo y sin ninguna curva sistemática que sobre. Lee los valores finales de m y b de los deslizadores —esos son tu pendiente e intersección ajustadas. Para los datos de horas de estudio anteriores, un ajuste cuidadoso a ojo cae cerca de m = 6,5 y b = 45: cada hora extra de estudio predice unos 6,5 puntos extra, empezando desde una base cercana a 45.',
          'Dos consejos prácticos. Primero, empieza con los deslizadores en m = 1 y b = 0, y ajusta m antes que b: consigue la inclinación correcta, luego levanta o baja la recta hasta su lugar. Segundo, ajusta la ventana a tus datos antes de ajustar —si los puntos están apretados en una esquina, cada recta se ve igual. Una buena ventana muestra toda la nube con un poco de margen, lo que hace el juicio a ojo mucho más fácil.',
        ],
      },
      {
        heading: 'Juzgar el ajuste con residuos',
        body: [
          'Después de ajustar, abre la tabla de valores de tu recta en los valores de x de los datos y compara cada y prevista con la y medida. Las diferencias —medida menos prevista— son los residuos. Los residuos buenos son pequeños y no muestran patrón: más, menos, más, menos sin orden particular.',
          'Una comprobación concreta de residuos con los datos de estudio: con m = 6,5 y b = 45, las predicciones en x = 1, 2, 3, 4, 5 son 51,5, 58, 64,5, 71, 77,5, frente a las medidas 52, 58, 65, 71, 78 —residuos 0,5, 0, 0,5, 0, 0,5. Son diminutos y no muestran patrón, que es exactamente como se ve un ajuste lineal confiable. Si tus residuos son diez veces mayores o marchan en una secuencia clara, sigue ajustando los deslizadores.',
          'Si los residuos empiezan negativos, se vuelven positivos y luego vuelven a ser negativos, los datos se curvan y una recta es el modelo equivocado —prueba una cuadrática. Esta comprobación de residuos es el mismo diagnóstico que usan los estadísticos profesionales, y funciona igual de bien en un ajuste a ojo. Recuerda la limitación: tu recta es una estimación visual, así que infórmala como una aproximación (unos 6,5 puntos por hora), no como una estadística calculada.',
        ],
      },
    ],
    tryExpressions: ['m*x + b', '2*x + 1'],
    keyTakeaways: [
      'Nuestra calculadora no tiene comando de regresión; el flujo de trabajo honesto es trazar los puntos, añadir y = m*x + b y arrastrar los deslizadores de m y b hasta que la recta se ajuste a ojo.',
      'La recta de mejor ajuste (mínimos cuadrados) minimiza la suma de las distancias verticales al cuadrado —los residuos— entre la recta y los puntos.',
      'Un buen ajuste tiene puntos dispersos uniformemente por encima y por debajo de la recta; m es el cambio previsto en y por unidad de x, y b es la y prevista cuando x = 0.',
      'Comprueba los residuos —medida menos prevista— en la tabla de valores; un patrón en los residuos significa que una recta es el modelo equivocado.',
      'Los ajustes a ojo son estimaciones: infórmalos como aproximaciones, y usa software estadístico adecuado cuando importe la precisión.',
    ],
    images: [
      {
        src: '/images/learn/line-of-best-fit/graph-1.png',
        alt: 'Diagrama de dispersión de puntos de datos con una recta ajustada y = m*x + b que pasa por el medio de los puntos',
        caption:
          'Puntos de datos trazados con la recta ajustada y = m*x + b. Arrastra los deslizadores de m y b hasta que la recta atraviese el medio de la nube, equilibrando puntos por encima y por debajo.',
      },
      {
        src: '/images/learn/line-of-best-fit/graph-2.png',
        alt: 'La recta y = m*x + b mostrada sola con sus deslizadores de pendiente e intersección',
        caption:
          'La recta con deslizadores y = m*x + b por sí sola. Ajustar m cambia la inclinación y b cambia la altura —los dos controles de cualquier ajuste lineal.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué la calculadora no calcula simplemente la recta de regresión?',
        a: 'Nuestra calculadora es una herramienta de graficado, no un paquete estadístico —no tiene módulo LinReg ni de estadística de listas. El flujo de trabajo con deslizadores sustituye el botón por juicio: ajustas la recta a ojo, lo que enseña qué significa mejor ajuste en lugar de ocultarlo.',
      },
      {
        q: '¿Ajustar a ojo es suficientemente preciso?',
        a: 'Para datos aproximadamente lineales, un ajuste cuidadoso a ojo suele caer cerca de la recta de mínimos cuadrados —suficientemente cerca para estimaciones de tarea y para decidir si un modelo lineal tiene sentido. Para análisis publicados, usa software estadístico adecuado e informa el método.',
      },
      {
        q: '¿Qué pasa si los puntos forman una curva?',
        a: 'Entonces ninguna recta se ajusta bien, y los residuos mostrarán un patrón —por ejemplo, negativo, luego positivo, luego negativo de nuevo. Ese patrón te está diciendo que pruebes un modelo curvo como una cuadrática; no fuerces una recta a través de datos curvos.',
      },
    ],
    related: [
      '/es/learn/estimate-limits-with-table/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/evaluate-functions-at-a-point/',
      '/es/learn/function-transformations/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'amplitude-period-phase-shift',
    reviewedOn: '2026-11-28',
    title: 'Amplitud, periodo y desplazamiento de fase: graficar transformaciones de seno y coseno',
    description:
      'Escribe A*sin(B*(x − C)) + D y arrastra cuatro deslizadores para ver exactamente qué hacen la amplitud, el periodo y los desplazamientos de fase.',
    sections: [
      {
        heading: 'La respuesta directa: una expresión, cuatro deslizadores',
        body: [
          'Escribe A*sin(B*(x - C)) + D como expresión cartesiana. Como A, B, C y D son identificadores libres, cada uno se convierte automáticamente en un deslizador que puedes arrastrar —y cada deslizador controla exactamente una característica de la onda: A la altura, B la frecuencia, C la posición horizontal, D la posición vertical. Arrastra uno a la vez y observa qué cambia; ese único experimento enseña más que cualquier definición.',
          'Los cuatro números tienen nombres estándar: la amplitud es |A| (la mitad de la altura total de la onda), el periodo es 2*π/|B| (la longitud de un ciclo completo), el desplazamiento de fase es C (cuánto se desliza la onda a izquierda o derecha) y D es el desplazamiento vertical (la línea media alrededor de la cual oscila la onda). Todo lo siguiente es solo desarrollar esos cuatro hechos.',
        ],
      },
      {
        heading: 'Amplitud y desplazamiento vertical: A y D',
        body: [
          'La amplitud |A| mide cuánto oscila la onda por encima y por debajo de su línea media. Con D = 0, la gráfica de 2*sin(x) alcanza y = 2 e y = −2 —el doble de alta que sin(x). Una A negativa, como −2*sin(x), voltea la onda boca abajo; la amplitud sigue siendo |−2| = 2, porque la amplitud es una distancia y nunca es negativa.',
          'D desliza toda la onda hacia arriba o hacia abajo: la línea media se mueve de y = 0 a y = D, y la onda oscila entre D − |A| y D + |A|. Así 2*sin(x) + 1 oscila entre −1 y 3. Arrastra el deslizador D y observa que la forma nunca cambia —el desplazamiento vertical es pura traslación, independiente de todo lo demás.',
          'Prueba leer una en frío: para y = 3*sin(x) − 2, la amplitud es 3, la línea media es y = −2 y la onda oscila entre −5 y 1. Introdúcela, luego arrastra A de 3 a 1 y observa cómo la banda se encoge hacia la línea media —la propia línea media nunca se mueve, porque A y D son controles independientes. Esta independencia es toda la razón por la que vale la pena aprender la forma de cuatro parámetros: cada deslizador hace exactamente un trabajo.',
        ],
      },
      {
        heading: 'Periodo: B comprime y estira',
        body: [
          'El periodo de sin(x) es 2π —una onda completa cada 2π unidades. Multiplicar la entrada por B comprime (|B| > 1) o estira (|B| < 1) la onda horizontalmente, y el nuevo periodo es 2*π/|B|. Para 2*sin(3*x) el periodo es 2π/3, así que tres ondas completas caben en el espacio donde antes cabía una.',
          'Observa el deslizador B: a medida que B crece, más ondas se apiñan en la misma ventana mientras la altura nunca cambia. Una B negativa, como sin(−x), refleja la onda de izquierda a derecha —que para el seno es igual a −sin(x)— y la fórmula del periodo usa |B| porque un periodo, como una amplitud, siempre es positivo.',
          'Una confusión frecuente: B no es exactamente el número de ondas por cada 2π unidades —la afirmación precisa es que exactamente |B| ciclos completos caben en cada ventana de 2π de ancho. Para B = 3, tres ondas ocupan de 0 a 2π; para B = 0,5, una sola onda se estira de 0 a 4π. Si quieres una onda que complete exactamente 5 ciclos entre 0 y 2π, pon B = 5 —y la fórmula del periodo 2π/5 confirma que cada ciclo tiene 2π/5 de ancho.',
        ],
      },
      {
        heading: 'Desplazamiento de fase: C desliza la onda hacia los lados',
        body: [
          'La expresión sin(B*(x − C)) desplaza la onda horizontalmente en C: una C positiva la mueve a la derecha, una C negativa la mueve a la izquierda. Esta es la misma inversión dentro del paréntesis de las transformaciones generales de funciones —lo que parece una resta mueve la gráfica a la derecha. En 2*sin(3*(x − π/4)) + 1, el desplazamiento de fase es π/4 a la derecha.',
          'Juntándolo todo en ese ejemplo: amplitud 2, periodo 2π/3, desplazamiento de fase π/4 a la derecha, línea media y = 1, así que la onda oscila entre −1 y 3. Lee cualquier seno transformado así —A, B, C, D en orden— y puedes esbozarlo sin tocar la calculadora.',
          'Ten cuidado con la forma factorizada: el desplazamiento de fase es solo C cuando la expresión se escribe como B*(x − C). En 2*sin(3*x − π/4), el desplazamiento no es π/4 —factoriza primero el 3 para obtener 2*sin(3*(x − π/12)), revelando un desplazamiento a la derecha de π/12. Este es el error de álgebra más común con los desplazamientos de fase, y la forma con deslizadores A*sin(B*(x - C)) + D existe precisamente para mantenerte en la forma factorizada segura.',
        ],
      },
      {
        heading: 'El coseno sigue las mismas reglas',
        body: [
          'Todo lo anterior se aplica al coseno: A*cos(B*(x − C)) + D tiene amplitud |A|, periodo 2π/|B|, desplazamiento de fase C y línea media y = D. La única diferencia es la forma inicial —el coseno empieza en su máximo mientras el seno empieza en su línea media subiendo.',
          'De hecho, un desplazamiento de fase convierte uno en el otro: cos(x) = sin(x + π/2). Si tus datos empiezan en un máximo, usa el coseno; si empiezan a mitad de subida, usa el seno —luego ajusta A, B, C, D exactamente igual. Compara tu onda transformada con el seno padre sin(x) usando las expresiones siguientes para ver cada efecto de parámetro de forma aislada.',
          'También puedes trabajar hacia atrás: dada una onda graficada, mide los parámetros. La línea media D está a mitad de camino entre el máximo y el mínimo; la amplitud A es la distancia desde la línea media hasta cualquiera de los extremos; el periodo es la distancia horizontal entre dos picos adyacentes, dando B = 2π/periodo; y el desplazamiento de fase es cuánto se sitúa el primer pico desde donde sin(x) alcanza su máximo. Usa los marcadores de mínimo y máximo del panel de análisis para leer los extremos con precisión, y puedes reconstruir toda la fórmula a partir de la imagen.',
        ],
      },
    ],
    tryExpressions: ['A*sin(B*(x - C)) + D', 'sin(x)'],
    keyTakeaways: [
      'y = A*sin(B*(x − C)) + D pone cada característica de la onda en su propio deslizador: A amplitud, B frecuencia, C desplazamiento de fase, D desplazamiento vertical.',
      'Amplitud = |A|, la mitad de la altura de pico a valle; periodo = 2π/|B|, la longitud de un ciclo completo.',
      'Una C positiva desplaza la onda a la derecha y una C negativa la desplaza a la izquierda; D mueve la línea media a y = D, así que la onda abarca de D − |A| a D + |A|.',
      'El coseno sigue reglas idénticas —cos(x) = sin(x + π/2), así que un desplazamiento de fase convierte uno en el otro.',
      'Lee cualquier seno transformado en orden A, B, C, D para esbozar amplitud, periodo, desplazamiento y línea media sin la calculadora.',
    ],
    images: [
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-1.png',
        alt: 'La onda transformada A*sin(B*(x - C)) + D trazada con la función padre sin(x) para comparar',
        caption:
          'A*sin(B*(x - C)) + D junto a sin(x). Arrastra los deslizadores A, B, C, D uno a la vez para aislar el efecto de la amplitud, el periodo, el desplazamiento de fase y el desplazamiento vertical.',
      },
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-2.png',
        alt: 'La expresión A*sin(B*(x - C)) + D graficada sola como una onda sinusoidal transformada',
        caption:
          'A*sin(B*(x - C)) + D por sí sola. La amplitud |A| fija la altura, 2π/|B| fija el periodo, C fija el desplazamiento de fase y D fija la línea media.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre desplazamiento de fase y periodo?',
        a: 'El periodo (2π/|B|) es la longitud de un ciclo de onda —cuánto está comprimida la onda. El desplazamiento de fase (C) es dónde empieza la onda —cuánto se desliza a izquierda o derecha. Cambiar B nunca mueve la onda hacia los lados; cambiar C nunca cambia su ancho.',
      },
      {
        q: '¿Puede la amplitud ser negativa?',
        a: 'No —la amplitud se define como |A|, una distancia, así que siempre es no negativa. Una A negativa voltea la onda verticalmente (2*sin(x) frente a −2*sin(x) son imágenes especulares), pero ambas tienen amplitud 2.',
      },
      {
        q: '¿Por qué (x − C) desplaza la gráfica a la derecha en lugar de a la izquierda?',
        a: 'Porque el desplazamiento pregunta dónde alcanza la onda el valor que solía alcanzar en 0. Para que sin(x − π/4) sea igual a sin(0), necesitas x = π/4 —un punto a la derecha. Dentro del paréntesis, la dirección horizontal siempre se siente invertida.',
      },
    ],
    related: [
      '/es/learn/line-of-best-fit/',
      '/es/learn/function-transformations/',
      '/es/math-functions/sine/',
      '/es/math-functions/cosine/',
      '/es/examples/trigonometric-interference/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-systems-of-equations',
    reviewedOn: '2026-11-28',
    title: 'Cómo resolver un sistema de ecuaciones en una calculadora gráfica',
    description:
      'Convierte la forma estándar a pendiente-intersección, grafica ambas rectas y deja que los marcadores de intersección resuelvan el sistema.',
    sections: [
      {
        heading: 'La respuesta directa: grafica ambas, lee la intersección',
        body: [
          'Un sistema de ecuaciones pide el punto o los puntos que satisfacen cada ecuación a la vez —y en una gráfica, eso es exactamente donde se cruzan las curvas. Introduce cada ecuación despejada para y como su propia expresión cartesiana, luego abre el panel de análisis y usa los marcadores de intersección: cada marcador es una solución del sistema.',
          'Por ejemplo, introduce 2*x + 1 y -x + 4. Las rectas se cruzan en (1, 3), y el marcador de intersección lo lee: x = 1, y = 3 satisface ambas ecuaciones, ya que 2*1 + 1 = 3 y −1 + 4 = 3. Graficar convierte la tarea algebraica de resolver simultáneamente en la pregunta visual de dónde se encuentran las gráficas.',
        ],
      },
      {
        heading: 'Primero convierte a la forma pendiente-intersección',
        body: [
          'La calculadora grafica expresiones de y = , así que una ecuación en forma estándar como 3*x + 2*y = 12 necesita primero una reordenación: resta 3*x de ambos lados para obtener 2*y = -3*x + 12, luego divide entre 2 para obtener y = -1.5*x + 6. Introdúcela. El conjunto de soluciones no cambia —solo reescribiste la misma recta en una forma graficable.',
          'La forma pendiente-intersección tiene una ventaja: expone la pendiente de inmediato, lo que te dice en cuál de los tres casos estás antes incluso de graficar. Misma pendiente con distinta intersección significa rectas paralelas y ninguna solución. Misma pendiente con la misma intersección significa la misma recta dos veces e infinitas soluciones. Pendientes distintas significan exactamente un cruce y exactamente una solución.',
          'Las fracciones son el obstáculo habitual en la conversión. Toma 2*x + 3*y = 7: resta 2*x para obtener 3*y = -2*x + 7, luego divide cada término entre 3 —incluida la constante— para obtener y = (-2/3)*x + 7/3. Olvidar dividir el término constante es el error clásico, y produce una recta paralela con la intersección equivocada, lo que cambia silenciosamente la solución. Convierte despacio, luego deja que la gráfica confirme que la recta se sitúa donde esperas.',
        ],
      },
      {
        heading: 'Paso a paso en la calculadora',
        body: [
          'Añade una expresión cartesiana por ecuación —para el sistema y = 2*x + 1 e y = -x + 4, son dos expresiones. Ajusta la ventana para que el cruce sea visible; aquí funciona la vista por defecto, ya que las rectas se cruzan en (1, 3). Luego abre el panel de análisis y selecciona la herramienta de intersección, que coloca un marcador en cada punto donde se encuentran dos gráficas.',
          'Lee las coordenadas del marcador —esas son tu solución. Verifica por sustitución: ¿3 es igual a 2*1 + 1? Sí. ¿3 es igual a −1 + 4? Sí. Para una segunda comprobación, abre la tabla de valores en x = 1 y confirma que ambas expresiones dan 3. Dos comprobaciones independientes, una respuesta.',
          'El mismo método maneja curvas, donde el álgebra se vuelve dolorosa: para el sistema y = x^2 e y = 2*x + 1, introduce ambas expresiones y coloca marcadores de intersección en cada cruce. Los marcadores hallan cada solución —incluidas las que la fórmula cuadrática te haría trabajar— porque a la herramienta no le importa si las gráficas son rectas.',
        ],
      },
      {
        heading: 'Los dos casos especiales: ninguna solución e infinitas',
        body: [
          'Grafica 2*x + 1 y 2*x - 3 juntas (ambas están en las expresiones siguientes). Las rectas corren lado a lado para siempre —misma pendiente 2, distintas intersecciones— así que la herramienta de intersección no halla nada, correctamente: un sistema de rectas paralelas no tiene solución, porque ningún punto está en ambas rectas.',
          'El caso opuesto: el sistema y = 2*x + 1 y 2*y = 4*x + 2. Divide la segunda ecuación entre 2 y se convierte en y = 2*x + 1 —la recta idéntica. Cada punto de la recta satisface ambas ecuaciones, así que hay infinitas soluciones. Regla práctica: si simplificar hace que una ecuación sea idéntica a la otra, detente —el sistema es dependiente, y no hace falta resolver más.',
          'Los sistemas dependientes suelen esconderse detrás de ecuaciones de aspecto distinto. El par 3*x + 2*y = 12 y 6*x + 4*y = 24 parece dos restricciones, pero la segunda es solo la primera duplicada —una recta con disfraz. La señal: cada coeficiente y la constante escalan por el mismo factor. Cuando detectes eso, sabes de inmediato que hay infinitas soluciones sin graficar nada.',
        ],
      },
      {
        heading: 'Comprobar tu respuesta de la manera cuidadosa',
        body: [
          'Un marcador en una gráfica es convincente, pero construye el hábito de verificar algebraicamente. Sustituye las coordenadas de nuevo en cada ecuación original —no en las versiones reordenadas— y confirma que ambos lados coinciden. Para (1, 3) en el sistema anterior, ambas ecuaciones se verifican exactamente.',
          'La tabla de valores da una segunda vía de verificación: introduce el valor de x de la solución y confirma que cada expresión del sistema da la misma y. Si las salidas no están de acuerdo, leíste mal el marcador o escribiste mal una expresión —la tabla atrapa ambos errores. Cuando las tres vistas (gráfica, sustitución, tabla) están de acuerdo, la solución es segura.',
          'Una nota final sobre problemas de palabras: los sistemas suelen llegar disfrazados, con x e y representando cantidades como entradas vendidas o litros mezclados. Define primero tus variables, escribe una ecuación por cada frase del problema, y solo entonces empieza a convertir y graficar. La calculadora resuelve el sistema que le das —asegurarse de que sea el sistema correcto es la parte humana.',
        ],
      },
    ],
    tryExpressions: ['2*x + 1', '-x + 4', '2*x - 3'],
    keyTakeaways: [
      'Las soluciones de un sistema son los puntos de intersección de las gráficas —introduce cada ecuación como y = una expresión y usa los marcadores de intersección del panel de análisis.',
      'Convierte primero la forma estándar a pendiente-intersección (3*x + 2*y = 12 se convierte en y = -1.5*x + 6); la pendiente revela entonces en qué caso estás.',
      'y = 2*x + 1 e y = -x + 4 se cruzan en (1, 3) —un cruce significa exactamente una solución.',
      'La misma pendiente con distinta intersección significa rectas paralelas y ninguna solución; rectas idénticas significan infinitas soluciones.',
      'Verifica siempre: sustituye las coordenadas en ambas ecuaciones originales, o compara ambas salidas en la tabla de valores.',
    ],
    images: [
      {
        src: '/images/learn/solve-systems-of-equations/graph-1.png',
        alt: 'Las rectas y = 2*x + 1 e y = -x + 4 cruzándose en (1, 3), con y = 2*x - 3 corriendo paralela a la primera',
        caption:
          '2*x + 1, -x + 4 y 2*x - 3 trazadas juntas. Las dos primeras se cruzan en (1, 3) —la solución— mientras 2*x - 3 permanece paralela a 2*x + 1 para siempre: ninguna solución.',
      },
      {
        src: '/images/learn/solve-systems-of-equations/graph-2.png',
        alt: 'La recta y = 2*x + 1 graficada sola',
        caption:
          '2*x + 1 por sí sola: pendiente 2, intersección con y 1. Cada ecuación de un sistema se convierte en una recta así antes de que la herramienta de intersección halle dónde se encuentran.',
      },
    ],
    faqs: [
      {
        q: '¿En qué se diferencia esto del artículo del buscador de intersecciones?',
        a: 'El artículo de intersecciones trata de la herramienta en sí; este artículo trata del flujo de trabajo algebraico —convertir la forma estándar a pendiente-intersección, reconocer los casos paralelo y coincidente, y verificar soluciones. Úsalos juntos.',
      },
      {
        q: '¿Puedo resolver sistemas con tres ecuaciones?',
        a: 'Gráficamente, sí, para dos incógnitas: grafica las tres rectas y busca un único punto común. Pero tres rectas en un plano rara vez se encuentran en un punto —normalmente no hay solución exacta, y la gráfica te muestra por qué al instante.',
      },
      {
        q: 'La herramienta de intersección no halló nada —¿hice algo mal?',
        a: 'Probablemente no: ningún marcador suele significar ninguna solución. Comprueba las pendientes —si ambas rectas comparten pendiente pero tienen distintas intersecciones, son paralelas y nunca se encuentran. Si las ecuaciones se simplifican a la misma recta, cada punto es una solución.',
      },
    ],
    related: [
      '/es/learn/find-intersection-of-two-graphs/',
      '/es/learn/amplitude-period-phase-shift/',
      '/es/learn/solve-quadratic-equations/',
      '/es/learn/graphing-inequalities/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-logarithmic-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones logarítmicas en una calculadora gráfica',
    description:
      'Escribe log(x) para el logaritmo natural, log10(x) para base 10 y log(x)/log(2) para cualquier otra base —con la asíntota vertical en x = 0 explicada.',
    sections: [
      {
        heading: 'La respuesta directa: escribe log(x)',
        body: [
          'Para graficar el logaritmo natural, introduce log(x) como expresión cartesiana. Una honestidad de nombres por adelantado: en esta calculadora, log significa el logaritmo natural (base e) —la función que muchos libros de texto escriben como ln. Si escribes ln(x), también funciona, porque ln es un alias de log. No hay botón separado de logaritmo natural que buscar.',
          'La curva sube empinadamente justo a la derecha del eje y, pasa por (1, 0) —porque log(1) = 0 en cada base— luego se aplana mientras sube: log(e) = 1, log(e^2) = 2, cada unidad extra de altura exigiendo una x multiplicativamente mayor. Ese aplanamiento implacable es la forma característica de cada logaritmo.',
        ],
      },
      {
        heading: 'log, log10 y ln —cuál es cuál',
        body: [
          'Tres nombres, dos funciones en esta calculadora: log(x) y ln(x) son ambos el logaritmo natural (base e, aproximadamente 2,718), mientras que log10(x) es el logaritmo común (base 10). Así log10(100) = 2 y log10(1000) = 3 —el logaritmo común cuenta dígitos, por eso los científicos lo usan para pH, decibelios y magnitudes de terremotos.',
          'Esta denominación difiere de algunos libros de texto y calculadoras donde log significa base 10 —una fuente clásica de respuestas equivocadas. En nuestra calculadora, si quieres base 10 debes escribir log10 explícitamente. Cuando dudes, prueba: log(e) debería ser igual a 1, y log10(10) debería ser igual a 1. Ambas son ciertas aquí.',
          'La confusión es histórica: en las calculadoras de mano, el botón LOG tradicionalmente significaba base 10 mientras LN significaba base e, pero en matemáticas superiores log solo casi siempre significa el logaritmo natural. Nuestra calculadora sigue la convención matemática. Si trabajas desde un libro de texto que usa log para base 10, traduce cada uno de sus ejemplos log(x) a log10(x) aquí —un cambio de una palabra que previene toda una categoría de respuestas equivocadas.',
        ],
      },
      {
        heading: 'Cualquier otra base mediante cambio de base',
        body: [
          'No hay botón log2, y no hace falta: la fórmula de cambio de base dice log_b(x) = log(x)/log(b) para cualquier base b. Para graficar log base 2, introduce log(x)/log(2). Para graficar log base 5, introduce log(x)/log(5). La fórmula funciona con nuestro log porque cualquier base de logaritmo puede desempeñar el papel de base común en la fracción.',
          'Compruébalo: log(8)/log(2) = 3, ya que 2^3 = 8. En la gráfica, log(x)/log(2) pasa por (2, 1), (4, 2) y (8, 3) —cada duplicación de x añade exactamente 1, que es precisamente lo que significa base 2. Prueba las tres expresiones siguientes juntas para ver cómo la base controla la inclinación.',
          'Verifica la fórmula numéricamente antes de confiar en ella: abre la tabla de valores para log(x)/log(2) en x = 2, 4, 8 y confirma las salidas 1, 2, 3. Esta comprobación de dos segundos atrapa el error clásico de escribir log(2)/log(x) —la fracción al revés— que daría recíprocos en lugar de logaritmos.',
        ],
      },
      {
        heading: 'El dominio y la asíntota en x = 0',
        body: [
          'Los logaritmos están definidos solo para x positivas —ninguna potencia de e o 10 puede producir cero o un número negativo, así que log(x) rechaza cada x ≤ 0. Cuando x se acerca a 0 desde la derecha, log(x) se sumerge hacia infinito negativo: el eje y (x = 0) es una asíntota vertical, y la curva se pega a él cada vez más sin tocarlo jamás.',
          'Esto hace que los logaritmos sean el compañero perfecto del artículo de asíntotas: amplía cerca de x = 0 y observa la tabla de valores dar −2,3, −4,6, −6,9 en x = 0,1, 0,01, 0,001 —bajando en pasos iguales mientras x se encoge diez veces. Contrasta esto con 1/x, cuya asíntota por la derecha sube a infinito positivo; log(x) se sumerge a infinito negativo.',
          'Hay una sutileza que vale la pena notar: cerca de la asíntota el logaritmo se sumerge despacio comparado con 1/x. En x = 0,001, 1/x ya ha llegado a 1000 mientras log(x) se sitúa solo en −6,9. El logaritmo sigue explotando, pero perezosamente —es la función no acotada de crecimiento más lento que encontrarás, y por eso las escalas logarítmicas pueden comprimir rangos enormes en un eje legible.',
        ],
      },
      {
        heading: 'Comparar bases y conocer la inversa',
        body: [
          'Grafica log(x), log10(x) y log(x)/log(2) juntas: las tres pasan por (1, 0) y comparten la asíntota x = 0, pero cuanto mayor es la base, más plana es la subida —la base 10 sube más despacio porque cada unidad de y exige una x diez veces mayor. Para una base entre 0 y 1 la gráfica se voltea: log(x)/log(0.5) decrece, porque log(0.5) es negativo.',
          'Ese caso decreciente merece una imagen concreta: log(x)/log(0.5) pasa por (1, 0) como las demás, pero en x = 2 lee −1 y en x = 4 lee −2 —cada duplicación de x resta 1 en lugar de sumar. La curva es la imagen especular de log(x)/log(2) respecto al eje x, lo que tiene sentido: log(0.5) = −log(2), así que dividir entre él voltea cada signo. Las bases por debajo de 1 son raras en la práctica, pero reconocer el volteo mantiene la fórmula de cambio de base como una idea coherente.',
          'Por último, observa la asociación: log y exp son funciones inversas —exp(log(x)) = x para x > 0— y sus gráficas se reflejan la una en la otra respecto a la recta y = x. Graficarlas juntas es la forma más clara de ver qué es realmente una función inversa. Los logaritmos crecen más despacio que cualquier potencia de x, por eso las escalas logarítmicas dominan cantidades que abarcan muchos órdenes de magnitud.',
        ],
      },
    ],
    tryExpressions: ['log(x)', 'log10(x)', 'log(x)/log(2)'],
    keyTakeaways: [
      'En esta calculadora log(x) es el logaritmo natural (ln(x) es un alias); log10(x) es base 10 —nunca asumas que log significa base 10.',
      'Cualquier base funciona mediante cambio de base: log_b(x) = log(x)/log(b), así que log base 2 es log(x)/log(2).',
      'Cada logaritmo pasa por (1, 0), está definido solo para x > 0 y tiene una asíntota vertical en x = 0.',
      'Las bases mayores suben más despacio; las bases entre 0 y 1 hacen que la gráfica decrezca en lugar de crecer.',
      'log y exp son funciones inversas: exp(log(x)) = x, y sus gráficas se reflejan respecto a la recta y = x.',
    ],
    images: [
      {
        src: '/images/learn/graph-logarithmic-functions/graph-1.png',
        alt: 'Las curvas log(x), log10(x) y log(x)/log(2) juntas, todas pasando por (1, 0) con una asíntota vertical en x = 0',
        caption:
          'log(x), log10(x) y log(x)/log(2) trazadas juntas. Las tres pasan por (1, 0) y comparten la asíntota x = 0; las bases mayores suben más despacio.',
      },
      {
        src: '/images/learn/graph-logarithmic-functions/graph-2.png',
        alt: 'El logaritmo natural log(x) graficado solo, subiendo empinadamente cerca de x = 0 y aplanándose a medida que x crece',
        caption:
          'log(x) por sí solo —el logaritmo natural. Observa la subida empinada justo a la derecha del eje y, el punto (1, 0) y el aplanamiento implacable a medida que x crece.',
      },
    ],
    faqs: [
      {
        q: '¿Es log(x) el logaritmo natural o base 10 en esta calculadora?',
        a: 'El logaritmo natural (base e). El nombre ln(x) funciona como alias de la misma función. Para base 10, escribe log10(x) explícitamente —a diferencia de algunos libros de texto, nuestro log nunca significa base 10.',
      },
      {
        q: '¿Cómo grafico log base 2 (o cualquier otra base)?',
        a: 'Usa la fórmula de cambio de base: log_b(x) = log(x)/log(b). Para base 2, introduce log(x)/log(2); pasa por (2, 1), (4, 2) y (8, 3), ya que cada duplicación de x añade exactamente 1.',
      },
      {
        q: '¿Por qué la gráfica se detiene en el eje y?',
        a: 'El logaritmo está definido solo para x > 0 —ninguna potencia de la base puede producir cero o un número negativo. El eje y es una asíntota vertical: la curva se sumerge hacia infinito negativo cuando x se acerca a 0 desde la derecha.',
      },
    ],
    related: [
      '/es/learn/solve-systems-of-equations/',
      '/es/learn/asymptotes-explained/',
      '/es/learn/graph-inverse-functions/',
      '/es/math-functions/natural-logarithm/',
      '/es/math-functions/exponential/',
      '/es/examples/logistic-growth/',
      '/es/graphing-calculator/',
    ],
  },
  {
    slug: 'reciprocal-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar secante, cosecante y cotangente en una calculadora gráfica',
    description:
      'Grafica secante, cosecante y cotangente escribiendo 1/cos(x), 1/sin(x) y cos(x)/sin(x): asíntotas, rangos y consejos para resolver problemas.',
    sections: [
      {
        heading: 'La respuesta directa: escribe el recíproco',
        body: [
          'En esta calculadora no hay botones de sec, csc ni cot, y no hacen falta. La secante es el recíproco del coseno, la cosecante el del seno y la cotangente el de la tangente. Así que escribe el recíproco directamente en una casilla de y = : 1/cos(x) para la secante, 1/sin(x) para la cosecante y cos(x)/sin(x) para la cotangente. El analizador acepta las tres tal cual, y como todas las funciones trigonométricas aquí, toman la entrada en radianes.',
          'En cuanto pulses enter verás el aspecto característico de la trigonometría recíproca: ramas repetidas en forma de U separadas por huecos. Esos huecos no son un error: son asíntotas verticales justo en los puntos donde el denominador es cero, y son toda la historia de estas gráficas. Todo lo que sigue trata de leerlas bien.',
        ],
      },
      {
        heading: 'Dónde se rompe la gráfica: asíntotas en los ceros',
        body: [
          'Un recíproco se dispara donde su denominador es cero. Para y = 1/cos(x), eso ocurre donde cos(x) = 0, es decir, en x = π/2 + kπ (…, −π/2, π/2, 3π/2, …). Para y = 1/sin(x) e y = cos(x)/sin(x), donde sin(x) = 0, es decir, en x = kπ (…, −π, 0, π, …). Memoriza estos dos conjuntos de ceros y podrás predecir cada ruptura de las tres gráficas antes incluso de trazarlas.',
          'En el intervalo [0, 2π] esto es concreto: la secante se rompe en π/2 y 3π/2, mientras que la cosecante y la cotangente se rompen en 0, π y 2π. Ajusta la ventana para que abarque de −2π a 2π y verás dos periodos completos de secante y cosecante con sus asíntotas espaciadas uniformemente: la mejor vista para aprender estas formas.',
          'La cotangente tiene un rasgo extra: sus ceros. Como cot(x) = cos(x)/sin(x), vale cero donde cos(x) = 0, en x = π/2 + kπ, justo donde la secante tiene sus asíntotas. Traza tan(x) junto a cos(x)/sin(x) y observa cómo se entrelazan sus ceros: tan(x) cruza el cero en x = kπ, justo donde la cotangente se dispara, mientras que la cotangente cruza el cero en x = π/2 + kπ, justo donde la tangente se dispara — los ceros de cada función son las asíntotas de la otra.',
        ],
      },
      {
        heading: 'Leer las ramas: rangos y la curva original',
        body: [
          'Compara cada recíproco con su función original y la forma se explica sola. Donde cos(x) = ±1, sec(x) = ±1; donde cos(x) se acerca a cero, |sec(x)| crece sin límite. Eso obliga a las ramas de secante y cosecante a vivir por completo fuera de la franja entre −1 y 1: su rango es (−∞, −1] ∪ [1, ∞), así que nunca verás una rama cruzar el eje x. La cotangente no tiene esa restricción: pasa por cero en cada x = π/2 + kπ y su rango son todos los números reales.',
          'El signo también sigue a la función original: la secante es positiva justo donde el coseno es positivo, así que sus U abiertas hacia arriba se sitúan sobre las jorobas del coseno y sus U hacia abajo cuelgan bajo los valles del coseno. Traza sin(x) junto a 1/sin(x) y observa el mecanismo directamente: cada U de la cosecante acuna una joroba de la onda sinusoidal, tocándola justo donde sin(x) = ±1 y disparándose hacia las asíntotas donde sin(x) = 0.',
          'Los periodos se mantienen: secante y cosecante se repiten cada 2π, y la cotangente cada π. Si una rama parece estirada o comprimida, comprueba que no hayas confundido el periodo más corto de la cotangente con el de las otras dos.',
        ],
      },
      {
        heading: 'Pruébalo: verifica con la tabla de valores',
        body: [
          'No te fíes solo de la imagen: comprueba algunos puntos exactos. Abre la tabla de valores para y = 1/cos(x): en x = 0 obtienes 1, y en x = π/3 obtienes exactamente 2, ya que cos(π/3) = 1/2. Para y = cos(x)/sin(x), toma valores cerca de x = π/2 y observa cómo los valores caen hacia cero, confirmando el cero que predijiste con el álgebra.',
          'La tabla también es la forma más rápida de confirmar una asíntota. Toma valores de y = 1/cos(x) justo a la izquierda y justo a la derecha de x = π/2: los valores explotan en direcciones opuestas, que es justo lo que significa una asíntota vertical. Luego amplía cerca de esa asíntota en la gráfica: desde lejos la curva parece que podría tocar el hueco, pero de cerca se ve que nunca lo hace.',
        ],
      },
      {
        heading: 'Resolver problemas: cuando la gráfica se ve mal',
        body: [
          'La sorpresa más común es un segmento casi vertical que parece conectar dos ramas a través de una asíntota. Ese segmento es un artefacto del dibujo: entre dos puntos muestreados a lados opuestos de la asíntota, la pantalla une los puntos a través del hueco. No significa que la función esté definida ahí: amplía y la ruptura se hace visible. Si toda la pantalla parece un enredo de líneas empinadas, es que estás viendo demasiados periodos a la vez; reduce el rango de x.',
          'Una gráfica completamente en blanco suele significar un error tipográfico (cos sin el (x), por ejemplo) o una ventana que no contiene ningún periodo de la función. Y recuerda que la calculadora trabaja en radianes: las asíntotas están en múltiplos de π/2, no en 90°, así que 1/cos(90) es un número finito perfectamente normal, no una explosión. Mantén la ventana en múltiplos de π y las asíntotas caerán donde esperas.',
        ],
      },
    ],
    tryExpressions: ['1/cos(x)', '1/sin(x)', 'cos(x)/sin(x)'],
    keyTakeaways: [
      'Escribe 1/cos(x), 1/sin(x) y cos(x)/sin(x): no hay funciones sec, csc ni cot integradas.',
      'Cada hueco es una asíntota vertical en un cero del denominador: x = π/2 + kπ para la secante, x = kπ para la cosecante y la cotangente.',
      'La secante y la cosecante nunca entran en (−1, 1); la cotangente cruza el cero donde cos(x) = 0 y su rango son todos los reales.',
      'Los segmentos casi verticales que unen ramas a través de un hueco son artefactos del muestreo: amplía para ver la verdadera ruptura.',
      'Las funciones trigonométricas toman radianes, así que las asíntotas caen en múltiplos de π/2; una ventana de −2π a 2π muestra dos periodos completos.',
    ],
    images: [
      {
        src: '/images/learn/reciprocal-trig-functions/graph-1.png',
        alt: 'Gráficas de y = 1/cos(x), y = 1/sin(x) e y = cos(x)/sin(x) trazadas juntas, con ramas en forma de U separadas por asíntotas verticales',
        caption:
          'Secante (1/cos(x)), cosecante (1/sin(x)) y cotangente (cos(x)/sin(x)) trazadas juntas. Cada rama se rompe en una asíntota vertical donde el denominador es cero.',
      },
      {
        src: '/images/learn/reciprocal-trig-functions/graph-2.png',
        alt: 'Gráfica de y = 1/cos(x) sola, con ramas repetidas de secante en forma de U y asíntotas verticales en múltiplos de pi/2',
        caption:
          'y = 1/cos(x) sola: la curva secante. Cada rama en forma de U se pega a la onda del coseno donde |cos(x)| está cerca de 1 y se dispara hacia las asíntotas donde cos(x) = 0.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi gráfica de secante tiene huecos?',
        a: 'Esos huecos son el punto. La secante no está definida donde cos(x) = 0, en x = π/2 + kπ, así que la calculadora no dibuja nada ahí, como debe ser. Los huecos son asíntotas verticales, no datos que falten.',
      },
      {
        q: '¿Puedo escribir 1/tan(x) para la cotangente en lugar de cos(x)/sin(x)?',
        a: 'Sí. Las dos expresiones son iguales donde ambas están definidas, así que sus gráficas coinciden. Escribir cos(x)/sin(x) solo mantiene todo en senos y cosenos, lo que hace más fácil leer los ceros y las asíntotas.',
      },
      {
        q: 'Mi gráfica de cosecante muestra líneas empinadas que unen las ramas, ¿es correcto?',
        a: 'No, es un artefacto del muestreo. Entre dos puntos trazados a lados opuestos de una asíntota, la pantalla une los puntos a través del hueco. Amplía en la asíntota y verás que las ramas se separan de verdad.',
      },
    ],
    related: [
      '/es/math-functions/cosine/',
      '/es/math-functions/sine/',
      '/es/math-functions/tangent/',
      '/es/learn/asymptotes-explained/',
      '/es/learn/amplitude-period-phase-shift/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/examples/trigonometric-interference/',
    ],
  },
  {
    slug: 'window-and-zoom-settings',
    reviewedOn: '2026-11-28',
    title: 'Ventana y zoom en la calculadora gráfica: guía práctica',
    description:
      'Domina la ventana de la calculadora gráfica: acerca para ver raíces, aleja para ver el comportamiento final y corrige círculos estirados.',
    sections: [
      {
        heading: 'La respuesta directa: la ventana es un rectángulo',
        body: [
          'Todo lo que ves en pantalla es un rectángulo del plano x–y, definido por cuatro números: el mínimo y el máximo de x, y el mínimo y el máximo de y. Si una gráfica se ve mal —en blanco, plana o cortada—, la ventana es la primera sospechosa, no la expresión. Abre los ajustes de ventana y piensa en esos cuatro números como la elección de qué parte del plano infinito estás mirando.',
          'Dos hábitos cubren la mayoría de los casos: aleja la vista cuando quieras el panorama general (comportamiento final, la forma completa de una curva) y acerca cuando quieras detalle (una raíz, un punto de retorno, lo que pasa cerca de una asíntota). Un comando de ajuste automático —a menudo llamado ZoomFit— cambia el tamaño de la ventana para encuadrar todo lo que has graficado, y es la recuperación más rápida cuando te pierdes.',
          'Una ilusión clásica de ventana: grafica y = 0.001*x^2 en la ventana por defecto y parece el propio eje x, una recta plana. No hay nada malo en la expresión; la parábola es tan poco pronunciada que su curva es invisible a esa escala. Aleja la vista y aparece la verdadera forma de U. Siempre que una gráfica parezca sospechosamente sencilla, sospecha de la ventana antes que de la matemática.',
        ],
      },
      {
        heading: 'Alejar la vista: ver el panorama general',
        body: [
          'Toma y = x^2. En la ventana por defecto ves la parte inferior de un cuenco poco profundo con los brazos saliendo por la parte superior de la pantalla, lo cual es correcto, ya que ambos extremos suben hacia infinito, pero no puedes ver la forma. Aleja la vista y emerge la U completa: simétrica, cada vez más empinada a medida que crece |x|, justo el comportamiento final que predice el álgebra.',
          'Usa el mismo movimiento siempre que una gráfica parezca una pared vertical recta: probablemente estás viendo un trozo empinado de una curva cuyas características interesantes están muy fuera del marco. Aleja la vista (o usa el ajuste automático) primero, oriéntate y luego vuelve a acercar a la región que te interesa.',
          'Una advertencia honesta sobre el ajuste automático: encuadra todo lo visible, así que una función con asíntotas verticales puede inflar el rango de y hasta valores enormes y aplastar el resto de la gráfica. Si el ajuste automático produce una tortita, reduce el rango de y manualmente alrededor de las características que de verdad quieres estudiar.',
        ],
      },
      {
        heading: 'Acercar la vista: inspeccionar los detalles',
        body: [
          'Acercar es como se responde a las preguntas de «¿dónde exactamente?». Centra la vista en una raíz sospechosa y reduce los rangos: el cruce se afina y puedes leer el cero con mucha más precisión que desde la vista por defecto. Lo mismo vale para el vértice de una parábola o el comportamiento de una curva cerca de una asíntota: el detalle vive en ventanas pequeñas.',
          'Un flujo de trabajo útil: acerca hasta que la característica llene la pantalla, coloca un marcador de raíz o extremo desde el panel de análisis y luego aleja de nuevo para confirmar que el marcador está donde dice el panorama general. Las dos vistas se comprueban mutuamente, y el marcador te da un número que la imagen por sí sola no puede dar.',
        ],
      },
      {
        heading: 'Corregir la distorsión: por qué tu círculo parece un óvalo',
        body: [
          'Si un círculo sale con aspecto de óvalo, no hay nada roto: tus escalas de x e y simplemente difieren. Un círculo unitario dibujado en una ventana donde el eje x abarca el doble de rango que el eje y siempre se estirará horizontalmente, porque una unidad de x y una unidad de y ocupan distinto número de píxeles.',
          'La solución es una proporción cuadrada: elige rangos para que una unidad tenga la misma longitud en ambos ejes. Grafica un círculo —por ejemplo, el círculo paramétrico x = cos(t), y = sin(t)— y ajusta la ventana hasta que se vea redondo. Esa es tu vista cuadrada calibrada, y cada ángulo y pendiente que leas después será honesto.',
          'Esto importa más allá de los círculos: en una ventana estirada, las rectas perpendiculares no parecen perpendiculares y una pendiente de 45° no parece de 45°. Siempre que una pregunta geométrica dependa de la forma —tangencia, medidas de ángulos, simetría—, verifica primero la proporción.',
        ],
      },
      {
        heading: 'Cuando la gráfica miente: artefactos del muestreo',
        body: [
          'La calculadora dibuja curvas evaluando la expresión en puntos discretos y uniendo los puntos. Eso funciona de maravilla hasta que la función oscila más rápido de lo que el muestreo puede seguir. Prueba y = sin(100*x): su periodo es π/50, unos 0,063, así que una ventana de −10 a 10 contiene más de 300 ondas completas, muchas más de las que la pantalla puede dibujar una a una. El resultado parece ruido dentado o una banda sólida, y no es la verdadera gráfica.',
          'La solución es estrechar la ventana hasta que unos pocos periodos llenen la pantalla; entonces aparece la onda sinusoidal limpia. Regla práctica: si una gráfica trigonométrica se ve ruidosa o muestra bandas como de moaré, la ventana es demasiado ancha para su frecuencia. Cuando dudes, comprueba la tabla de valores: los números exactos nunca sufren artefactos del muestreo, así que la tabla te dice cómo debería verse la gráfica.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(100*x)'],
    keyTakeaways: [
      'La ventana son cuatro números —xMin, xMax, yMin, yMax— que eligen qué rectángulo del plano ves.',
      'Aleja la vista para el comportamiento final y la forma completa; acerca para raíces, vértices y el comportamiento cerca de asíntotas.',
      'Un comando de ajuste automático (estilo ZoomFit) encuadra todas las gráficas a la vez: la recuperación más rápida cuando te pierdes.',
      'Los círculos con aspecto de óvalo significan escalas distintas en x e y; pon una proporción cuadrada para corregirlos.',
      'Las gráficas ruidosas de alta frecuencia son artefactos del muestreo: estrecha la ventana y verifica con la tabla de valores.',
    ],
    images: [
      {
        src: '/images/learn/window-and-zoom-settings/graph-1.png',
        alt: 'La parábola y = x^2 y la curva y = sin(100*x) en la ventana por defecto de la calculadora',
        caption:
          'La parábola y = x^2 (con y = sin(100*x) al lado) en la ventana por defecto. La vista por defecto muestra solo la parte inferior de la parábola: su comportamiento final queda fuera del marco.',
      },
      {
        src: '/images/learn/window-and-zoom-settings/graph-2.png',
        alt: 'Las mismas gráficas con la vista alejada, revelando la forma de U completa de la parábola y = x^2',
        caption:
          'La misma parábola con la vista alejada, revelando su forma de U completa. Alejar la vista expone el comportamiento final; acercar sirve para raíces y puntos de retorno.',
      },
    ],
    faqs: [
      {
        q: 'Mi gráfica está completamente en blanco. ¿Qué compruebo primero?',
        a: 'La ventana. Aleja la vista o usa el ajuste automático para asegurarte de que la parte interesante de la gráfica no está fuera del rectángulo visible. Si sigue en blanco, comprueba la expresión por si hay errores tipográficos y revisa el dominio: por ejemplo, asin(x) no dibuja nada más allá de |x| > 1.',
      },
      {
        q: '¿Cómo hago que un círculo se vea redondo en lugar de estirado?',
        a: 'Dale a x e y la misma escala: una proporción cuadrada. Cuando una unidad de x y una unidad de y ocupan el mismo número de píxeles, los círculos se dibujan como círculos y las pendientes se leen con honestidad.',
      },
      {
        q: '¿Por qué y = sin(100*x) parece estática aleatoria?',
        a: 'Su periodo es π/50 ≈ 0,063, así que una ventana ancha mete cientos de ondas en la pantalla y el muestreador no puede resolverlas. Reduce el rango de x hasta que unos pocos periodos llenen la pantalla y aparecerá la verdadera onda sinusoidal.',
      },
    ],
    related: [
      '/es/learn/getting-started-graphing-calculator/',
      '/es/learn/find-roots-and-zeros/',
      '/es/learn/end-behavior-of-polynomial-graphs/',
      '/es/learn/parametric-vs-cartesian/',
      '/es/learn/how-to-use-the-table-of-values/',
      '/es/learn/holes-in-rational-functions/',
      '/es/learn/reciprocal-trig-functions/',
    ],
  },
  {
    slug: 'find-vertex-of-parabola',
    reviewedOn: '2026-11-28',
    title: 'Cómo hallar el vértice de una parábola en una calculadora gráfica',
    description:
      'Halla el vértice de una parábola en una calculadora gráfica: léelo de la forma vértice, calcula x = -b/2a o márcalo con la herramienta de extremos.',
    sections: [
      {
        heading: 'La respuesta directa: el vértice es el punto de retorno',
        body: [
          'Escribe la parábola —por ejemplo, x^2 - 4*x + 3— en una casilla de y = y busca el único punto donde la curva da la vuelta. Ese punto de retorno es el vértice: el punto más bajo si la parábola se abre hacia arriba, el más alto si se abre hacia abajo. Para x^2 − 4x + 3 está en (2, −1), y se puede leer directamente de la gráfica.',
          'Leerlo de la gráfica es rápido pero aproximado: la imagen te da la ubicación, no las coordenadas exactas. Este artículo te da dos métodos exactos, la forma vértice y la fórmula −b/2a, además de un truco con deslizadores que hace que el vértice se mueva a la vista, para que nunca tengas que adivinar.',
        ],
      },
      {
        heading: 'La forma vértice te da el vértice directamente',
        body: [
          'Una parábola escrita como y = a(x − h)² + k tiene su vértice en (h, k), sin ningún cálculo. En y = -(x - 1)^2 + 4, el vértice es (1, 4): el término al cuadrado nunca es positivo, así que toda la expresión es mayor justo cuando el cuadrado es cero, en x = 1. El signo de a te dice qué tipo de vértice es: a > 0 se abre hacia arriba (el vértice es un mínimo), a < 0 se abre hacia abajo (un máximo).',
          'Puedes convertir cualquier cuadrática en forma estándar completando el cuadrado. Para x^2 − 4x + 3: toma la mitad de −4, elévala al cuadrado para obtener 4 y reescribe como (x² − 4x + 4) − 1 = (x − 2)² − 1. Ahí está el vértice de nuevo, en (2, −1). Las dos formas describen la misma curva; la forma vértice simplemente pone la respuesta a la vista.',
        ],
      },
      {
        heading: 'Desde la forma estándar: x = −b/2a',
        body: [
          'Para y = ax² + bx + c, la coordenada x del vértice siempre es x = −b/2a, y el eje de simetría es la recta vertical que pasa por él. Toma x^2 + 2*x - 3: aquí a = 1 y b = 2, así que x = −2/2 = −1. Sustituye de nuevo —f(−1) = 1 − 2 − 3 = −4— y el vértice es (−1, −4). Dos pasos, sin necesidad de graficar.',
          'Confírmalo en la calculadora evaluando en un punto: evalúa tu expresión en x = −b/2a y comprueba que el valor de y coincide con tu cálculo a mano. Es una comprobación de diez segundos que atrapa errores de signo en la fórmula, que son el error clásico aquí.',
          'También vale la pena imaginarse el eje de simetría: la parábola es una imagen especular a través de la recta vertical x = −b/2a, así que f(−b/2a + d) = f(−b/2a − d) para cualquier d. Puedes dibujar ese eje como una expresión paramétrica (por ejemplo, x = −1, y = t) y ver cómo divide la curva en dos mitades especulares.',
        ],
      },
      {
        heading: 'Míralo moverse: variables con deslizadores',
        body: [
          'Escribe a*(x - h)^2 + k en una casilla de y =. Las letras a, h y k son identificadores libres, así que la calculadora convierte cada una en un deslizador que puedes arrastrar. Tira de h a izquierda y derecha y el vértice se desliza horizontalmente; tira de k y se desliza verticalmente; arrastra a a través de cero y observa cómo la parábola se voltea de mínimo a máximo, con el vértice saltando de la parte inferior de la curva a la superior cuando a cambia de signo.',
          'Es la forma más rápida de desarrollar intuición sobre las transformaciones: el vértice de a(x − h)² + k siempre es (h, k), y los deslizadores lo demuestran en vivo. Como comprobación, pon a = 1, h = 2, k = −1 y confirma que la curva se convierte en x^2 − 4x + 3: al desarrollar (x − 2)² − 1 se obtiene exactamente eso.',
        ],
      },
      {
        heading: 'Confirma con el marcador de extremos',
        body: [
          'El vértice de una parábola también es su único extremo local, y también global, ya que los brazos se van a infinito. Así que los marcadores de mínimo/máximo locales del panel de análisis encuentran el vértice directamente: coloca un marcador de mínimo en x^2 - 4*x + 3 y caerá en (2, −1). Para parábolas que se abren hacia arriba usa el marcador de mínimo; para las que se abren hacia abajo, el de máximo.',
          'Trata el marcador como una confirmación numérica y las fórmulas como la respuesta exacta: el marcador calcula a partir de la gráfica muestreada, mientras que −b/2a y la forma vértice son álgebra exacta. Observa el reparto de trabajo con el flujo general de mínimos/máximos: ese cubre extremos de curvas más complicadas, pero para parábolas los métodos de vértice anteriores son más cortos y exactos.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4*x + 3', 'x^2 + 2*x - 3', '-(x - 1)^2 + 4'],
    keyTakeaways: [
      'El vértice es el punto de retorno de la parábola: un mínimo si a > 0, un máximo si a < 0.',
      'En la forma vértice a(x − h)² + k, el vértice es (h, k): se lee directamente.',
      'En la forma estándar ax² + bx + c, el vértice está en x = −b/2a, sobre el eje de simetría.',
      'Escribe a*(x - h)^2 + k para tener deslizadores arrastrables que mueven el vértice en vivo.',
      'El marcador de mínimo/máximo del panel de análisis cae justo sobre el vértice: el extremo de una parábola es global.',
    ],
    images: [
      {
        src: '/images/learn/find-vertex-of-parabola/graph-1.png',
        alt: 'Tres parábolas y = x^2 - 4x + 3, y = x^2 + 2x - 3 e y = -(x-1)^2 + 4 trazadas juntas, cada una con su vértice visible',
        caption:
          'Tres parábolas trazadas juntas. Las dos primeras se abren hacia arriba con los vértices abajo —(2, −1) y (−1, −4)— mientras que la tercera se abre hacia abajo con su vértice arriba, en (1, 4).',
      },
      {
        src: '/images/learn/find-vertex-of-parabola/graph-2.png',
        alt: 'La parábola y = x^2 - 4x + 3 sola, abriéndose hacia arriba con su vértice en (2, -1)',
        caption:
          'y = x^2 − 4x + 3 sola. El vértice (2, −1) es el punto más bajo de la curva, sobre el eje de simetría x = 2.',
      },
    ],
    faqs: [
      {
        q: '¿El vértice es lo mismo que el mínimo o máximo local?',
        a: 'Para una parábola, sí. Su único punto de retorno es el vértice, y como los brazos se van a infinito, también es el mínimo global (a > 0) o el máximo global (a < 0). Por eso lo encuentra el marcador de extremos.',
      },
      {
        q: 'Mi cuadrática está en forma factorizada, como (x - 1)*(x - 5). ¿Dónde está el vértice?',
        a: 'Usa la simetría: las raíces son 1 y 5, así que la coordenada x del vértice es su punto medio, 3. Luego f(3) = (2)*(−2) = −4, así que el vértice es (3, −4).',
      },
      {
        q: '¿−b/2a funciona para todas las cuadráticas?',
        a: 'Sí, para cualquier y = ax² + bx + c con a ≠ 0. Pero si la ecuación ya está en forma vértice a(x − h)² + k, sáltate la fórmula y lee (h, k) directamente.',
      },
    ],
    related: [
      '/es/math-functions/quadratic/',
      '/es/learn/solve-quadratic-equations/',
      '/es/learn/find-local-minimum-and-maximum/',
      '/es/learn/function-transformations/',
      '/es/learn/evaluate-functions-at-a-point/',
      '/es/learn/window-and-zoom-settings/',
      '/es/examples/projectile-motion/',
    ],
  },
  {
    slug: 'graph-inverse-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar funciones trigonométricas inversas (arcoseno, arcocoseno, arcotangente)',
    description:
      'Grafica arcoseno, arcocoseno y arcotangente con asin(x), acos(x) y atan(x): rangos principales, radianes frente a grados y trampas del dominio.',
    sections: [
      {
        heading: 'La respuesta directa: escribe asin, acos, atan',
        body: [
          'Escribe asin(x) para el arcoseno, acos(x) para el arcocoseno y atan(x) para la arcotangente. Los nombres largos arcsin, arccos y arctan también funcionan: son alias de las mismas funciones. Lo que obtienes son tres curvas cortas y modestas cerca del origen, y así debe ser: cada función trigonométrica inversa devuelve exactamente un ángulo por entrada, así que su gráfica es una sola rama.',
          'Una cosa que hay que dejar clara de inmediato: la calculadora trabaja en radianes. Las salidas son ángulos medidos en radianes, así que asin(1) = π/2 ≈ 1,5708, no 90. Si tu clase trabaja en grados, la conversión es una multiplicación, como se explica abajo.',
        ],
      },
      {
        heading: 'Lo que verás: tres curvas cortas',
        body: [
          'y = asin(x) es una curva en forma de S que pasa por el origen, desde (−1, −π/2) hasta (1, π/2): empinada en los extremos, suave en el medio. y = acos(x) es su contraparte inclinada hacia abajo: baja desde (−1, π) hasta (1, 0), cruzando el eje y en (0, π/2). y = atan(x) es la más estirada de las tres: una S que pasa por el origen y está definida para todo x, aplanándose hacia las asíntotas horizontales y = π/2 arriba e y = −π/2 abajo sin tocarlas jamás.',
          'Anótalas con puntos exactos: asin(−1) = −π/2, asin(0) = 0, asin(1) = π/2; acos(0) = π/2; atan(1) = π/4. Cada curva es el reflejo de su función trigonométrica original —restringida a un trozo monótono— respecto a la recta y = x. Por eso asin deshace a sin: evalúa sin(asin(0.5)) en un punto y verás que el viaje de ida y vuelta sale exactamente 0,5.',
          'Elige la ventana según la familia: x de −2 a 2 encuadra asin y acos con comodidad, mientras que atan merece una vista más amplia (por ejemplo, de −10 a 10) para que sus largas colas aplanadas se lean con claridad. Y las transformaciones se comportan con honestidad aquí: grafica y = asin(2*x) y el dominio se encoge a [−1/2, 1/2], porque |2x| ≤ 1 es lo que exige la función. El álgebra siempre te dice dónde puede vivir la curva.',
        ],
      },
      {
        heading: 'Por qué se detienen las gráficas: dominios y valores principales',
        body: [
          'asin y acos solo aceptan entradas entre −1 y 1, porque ningún ángulo tiene un seno o coseno fuera de ese rango. Escribe asin(2) y no obtienes nada: no es un fallo de la calculadora, solo una gráfica vacía, porque la función realmente no tiene valor ahí. atan no tiene esa restricción: cada entrada real produce un ángulo, y por eso su curva recorre todo el ancho de la pantalla.',
          'La idea de «valor principal» explica por qué ves una curva en lugar de infinitas. Infinitos ángulos comparten el mismo seno, pero una función debe devolver exactamente una salida por entrada, así que asin devuelve el ángulo en [−π/2, π/2], acos el de [0, π] y atan el de (−π/2, π/2). Por eso cada función original se restringe primero a un intervalo donde pasa la prueba de la recta horizontal: sin en [−π/2, π/2] es uno a uno, así que tiene una verdadera inversa ahí.',
        ],
      },
      {
        heading: 'Radianes dentro, radianes fuera: pasar a grados',
        body: [
          'Como las funciones trigonométricas de la calculadora toman radianes, mantén las entradas en radianes al componer: asin(sin(1)) tiene sentido con 1 como medida en radianes. La entrada de asin en sí es una razón —cateto opuesto entre hipotenusa, por ejemplo— así que no lleva unidades; la cuestión de las unidades solo aparece en la salida.',
          'Para leer una respuesta en grados, multiplica la salida por 180/pi. Escribe asin(0.5)*180/pi y la calculadora devuelve 30, el ángulo conocido cuyo seno es 1/2. Y si un problema pide «el ángulo cuyo seno es 0,5» y espera 30°, el 0,5236 de la calculadora es la misma respuesta con unidades en radianes.',
        ],
      },
      {
        heading: 'Compruébalo: el viaje de ida y vuelta',
        body: [
          'La forma más rápida de confiar en estas gráficas es el viaje de ida y vuelta: toma x = 0,5, evalúa asin(0.5) ≈ 0,5236 y luego evalúa el seno de ese resultado: obtienes 0,5 de nuevo. Haz lo mismo con acos y atan. Si la composición te devuelve el número inicial, tanto la función como la gráfica están haciendo su trabajo.',
          'Una sutileza que vale la pena conocer: el viaje de ida y vuelta solo coopera en un sentido dentro del rango principal. asin(sin(x)) = x se cumple para x en [−π/2, π/2], pero fuera de ese intervalo obtienes el ángulo equivalente dentro del rango: la función siempre cae en su rama principal. Para una demostración llamativa, grafica y = asin(sin(x)): la regla del valor principal pliega la onda sinusoidal en una onda triangular perfecta. Eso no es un capricho de la calculadora; es la definición haciendo su trabajo.',
        ],
      },
    ],
    tryExpressions: ['asin(x)', 'acos(x)', 'atan(x)'],
    keyTakeaways: [
      'Escribe asin(x), acos(x), atan(x): arcsin, arccos y arctan son alias de las mismas funciones.',
      'Cada gráfica es una sola rama principal: asin → [−π/2, π/2], acos → [0, π], atan → (−π/2, π/2).',
      'asin y acos solo están definidos para |x| ≤ 1; atan está definido en todas partes, con asíntotas horizontales y = ±π/2.',
      'Las salidas están en radianes: multiplica por 180/pi para pasar a grados.',
      'Verifica con el viaje de ida y vuelta: sin(asin(0.5)) = 0,5.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-1.png',
        alt: 'Gráficas de y = asin(x), y = acos(x) e y = atan(x) trazadas juntas cerca del origen',
        caption:
          'Las tres funciones trigonométricas inversas juntas: asin sube por el origen, acos baja desde (−1, π) hasta (1, 0) y atan se estira con asíntotas horizontales en y = ±π/2.',
      },
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-2.png',
        alt: 'Gráfica de y = asin(x) sola, una curva en forma de S desde (-1, -pi/2) hasta (1, pi/2) que pasa por el origen',
        caption:
          'y = asin(x) sola: la rama principal del arcoseno. Una entrada, un ángulo: la curva va de (−1, −π/2) a (1, π/2) y se detiene donde termina el dominio.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi gráfica de arcoseno se detiene en x = 1?',
        a: 'Porque el arcoseno solo está definido para entradas de −1 a 1: ningún ángulo tiene un seno fuera de ese rango. La gráfica termina donde termina la función; no falta nada.',
      },
      {
        q: '¿Cómo obtengo respuestas en grados en lugar de radianes?',
        a: 'Multiplica la salida por 180/pi. Por ejemplo, asin(0.5)*180/pi da 30, la medida en grados del ángulo cuyo seno es 1/2.',
      },
      {
        q: '¿Puedo ver las otras ramas del arcoseno, no solo la principal?',
        a: 'Cada rama es en sí misma una función, así que puedes trazarlas por separado: asin(x) + 2*pi dibuja la rama desplazada una vuelta completa hacia arriba. Todas cumplen sin(y) = x; la calculadora simplemente usa la rama principal por defecto, como hace todo asin estándar.',
      },
    ],
    related: [
      '/es/learn/graph-inverse-functions/',
      '/es/math-functions/sine/',
      '/es/math-functions/cosine/',
      '/es/math-functions/tangent/',
      '/es/learn/asymptotes-explained/',
      '/es/learn/function-transformations/',
      '/es/learn/amplitude-period-phase-shift/',
    ],
  },
  {
    slug: 'graph-vertical-line',
    reviewedOn: '2026-11-28',
    title: 'Cómo graficar una recta vertical (x = a) en una calculadora gráfica',
    description:
      'Grafica la recta vertical x = a con una expresión paramétrica (x = 3, y = t): por qué la casilla de y = se niega, además del control del rango de t.',
    sections: [
      {
        heading: 'La respuesta directa: usa la forma paramétrica',
        body: [
          'Escribe x = 3 en una casilla de y = y la calculadora se niega, y con razón. Esas casillas esperan el lado derecho de y = f(x), y x = 3 no lo es. La respuesta es una expresión paramétrica: añade una, pon x = 3 e y = t y dale a t un rango como de −5 a 5. Y sale una recta vertical perfecta en x = 3.',
          '¿Por qué funciona? Una expresión paramétrica traza los puntos (x(t), y(t)) a medida que varía t. Con x fija en 3 e y = t recorriendo su rango, cada punto trazado tiene coordenada x igual a 3, que es exactamente lo que es la recta vertical x = 3. En la interfaz esto significa: elige el tipo paramétrico, escribe 3 en la casilla x(t), t en la casilla y(t) y ajusta el rango de t para cubrir el segmento que quieres.',
        ],
      },
      {
        heading: 'Por qué la casilla de y = no puede: no es una función',
        body: [
          'Una casilla de y = grafica funciones: reglas que asignan exactamente un valor de y a cada valor de x. La recta vertical x = 3 asigna infinitos valores de y al único valor de x = 3, así que falla la prueba de la recta vertical de forma espectacular: es el ejemplo del que toma nombre la prueba. Ninguna expresión de la forma y = f(x) puede dibujarla jamás, en ninguna calculadora.',
          'Esto es matemática, no una función que falte. La solución es dejar de pensar «y en función de x» y cambiar al punto de vista paramétrico, donde x e y se describen ambas en función de t y ninguna depende de la otra.',
        ],
      },
      {
        heading: 'Controlar la longitud con el rango de t',
        body: [
          'Tu recta vertical es tan larga como el recorrido de t. Con y = t yendo de t = −5 a t = 5, el segmento abarca de y = −5 a y = 5: una recta de diez unidades de alto centrada en el eje x. Cada expresión paramétrica lleva su propio rango de t (tMin y tMax), así que ajusta esos dos números para encuadrar justo el segmento que quieres.',
          'Dos notas prácticas: si la recta parece cortada, el rango de t es más estrecho que tu ventana; amplíalo (prueba de −10 a 10) para que la recta llene la vista. Y la recta es perfectamente recta pase lo que pase, porque x nunca cambia mientras varía t; aquí no hay artefactos del muestreo de los que preocuparse. La dirección del rango tampoco importa: y = t de 5 a −5 dibuja exactamente el mismo segmento que de −5 a 5, ya que el conjunto de puntos trazados es idéntico. Y nada te impide añadir varias: si estudias tan(x) en una ventana amplia, pon x = -pi/2 y x = pi/2 como dos expresiones paramétricas separadas y cada asíntota tendrá su referencia.',
          'Observa la asimetría con las rectas horizontales: y = 3 es una función perfectamente válida, así que se escribe directamente en una casilla de y =. Las rectas verticales necesitan la puerta paramétrica; las horizontales entran por la puerta principal.',
        ],
      },
      {
        heading: 'Dónde resultan útiles las rectas verticales',
        body: [
          'Las rectas verticales son el reparto de apoyo del graficado: asíntotas, límites y ejes de simetría. ¿Estudias y = tan(x)? Pon una paramétrica x = pi/2 a su lado y la asíntota se convierte en una referencia visible en lugar de una idea invisible. ¿Trabajas con una parábola? Su eje de simetría x = −b/2a se dibuja como una recta paramétrica que divide la curva en dos mitades especulares.',
          'También marcan cortes de dominio al graficar funciones a trozos —una expresión paramétrica por cada límite, en el valor de x donde cambia la regla— y una desigualdad como x > 2 sombrea el semiplano que crea un límite vertical. Una recta vertical nunca se roba el protagonismo, pero las gráficas de alrededor se leen mucho mejor.',
        ],
      },
      {
        heading: 'Leer intersecciones con una recta vertical',
        body: [
          'Dibuja x = 3 sobre cualquier curva y la herramienta de intersección marcará justo donde se encuentran, que es simplemente el valor de la función en x = 3. Es la versión gráfica de evaluar f(3), y una forma práctica de leer un valor de una gráfica llena sin trazar a lo largo de la curva. Confírmalo con la tabla de valores en x = 3 si quieres; los números coincidirán.',
          'Combínalo con la idea de las funciones inversas: reflejar y = f(x) respecto a la recta y = x intercambia los papeles de las coordenadas, convirtiendo las rectas verticales en horizontales y viceversa. Una vez que te sientas cómodo dibujando x = a de forma paramétrica, toda la familia de gráficas «que no son función de x» —relaciones inversas y similares— se abre a través de la misma puerta paramétrica.',
        ],
      },
    ],
    tryExpressions: ['3', 't'],
    keyTakeaways: [
      'Una casilla de y = no puede graficar x = a: no es una función de x (una x, infinitas y).',
      'La respuesta: una expresión paramétrica con x = 3 e y = t.',
      'El rango de t (de tMin a tMax) fija la longitud del segmento: amplíalo para llenar la ventana.',
      'Usa rectas verticales para asíntotas, ejes de simetría (x = −b/2a) y límites de dominio en funciones a trozos.',
      'Intersecar una curva con x = a lee el valor de la función en x = a.',
    ],
    images: [
      {
        src: '/images/learn/graph-vertical-line/graph-1.png',
        alt: 'La recta vertical x = 3 dibujada como expresión paramétrica con x = 3 e y = t',
        caption:
          'La recta vertical x = 3 dibujada como expresión paramétrica (x = 3, y = t). Ninguna casilla de y = podría producirla: el tipo paramétrico es lo que hace posibles las rectas verticales.',
      },
      {
        src: '/images/learn/graph-vertical-line/graph-2.png',
        alt: 'La recta vertical paramétrica x = 3 abarcando la ventana visible, con y = t yendo de -5 a 5',
        caption:
          'La misma recta vertical paramétrica x = 3, con el rango de t de −5 a 5. Ampliar tMin y tMax alarga el segmento; la coordenada x se mantiene fija en 3.',
      },
    ],
    faqs: [
      {
        q: '¿Por qué la calculadora no acepta x = 3 en la casilla de y =?',
        a: 'La casilla espera el lado derecho de y = f(x): una y por cada x. La recta x = 3 da infinitos valores de y para x = 3, así que ninguna expresión de función puede describirla. Por eso existe el tipo paramétrico.',
      },
      {
        q: '¿Cómo hago la recta vertical más larga o más corta?',
        a: 'Cambia el rango de t de la expresión paramétrica. Con y = t, la recta va de y = tMin a y = tMax, así que t de −10 a 10 da una recta de veinte unidades de alto.',
      },
      {
        q: '¿Puedo hallar dónde x = 3 se encuentra con mi curva?',
        a: 'Sí: grafica ambas y usa el marcador de intersección del panel de análisis. El punto de encuentro es (3, f(3)), el valor de la función en x = 3.',
      },
    ],
    related: [
      '/es/learn/parametric-vs-cartesian/',
      '/es/learn/graph-inverse-functions/',
      '/es/learn/what-is-a-function/',
      '/es/learn/asymptotes-explained/',
      '/es/learn/find-intersection-of-two-graphs/',
      '/es/learn/find-vertex-of-parabola/',
      '/es/learn/graph-piecewise-functions/',
    ],
  },
];
