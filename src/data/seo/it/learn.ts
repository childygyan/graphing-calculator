/**
 * Articoli didattici per l\u2019hub /it/learn/ (italiano).
 *
 * Traduzione di `src/data/seo/learn.ts`: stessa struttura, stessi slug,
 * stessi `tryExpressions` (sintassi inglese della calcolatrice — NON
 * tradotta), stessi link `related` con prefisso `/it/`. Tutta la prosa
 * afferma solo fatti matematicamente certi. `reviewedOn` \u00e8 preservato.
 */
import type { LearnArticle } from '../types.js';

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'what-is-a-function',
    title: 'Che cos\u2019\u00e8 una funzione? Una guida semplice',
    description:
      'Impara cos\u2019\u00e8 davvero una funzione: input, output, dominio, codominio e notazione f(x) — con esempi concreti da tracciare tu stesso.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La definizione di funzione',
        body: [
          'Formalmente, una funzione f da un insieme A a un insieme B assegna a ogni elemento x di A esattamente un elemento y di B, scritto y = f(x). La parola chiave \u00e8 esattamente uno: un input non pu\u00f2 mai produrre due output diversi. Un distributore automatico \u00e8 un\u2019utile analogia — premi B4 e ottieni sempre lo stesso articolo, mai a caso uno o l\u2019altro.',
          'Ci\u00f2 che una funzione NON pu\u00f2 fare \u00e8 importante quanto ci\u00f2 che pu\u00f2 fare. Il cerchio x² + y² = 1 non \u00e8 una funzione di x, perch\u00e9 l\u2019input x = 0 d\u00e0 due output, y = 1 e y = −1. Il test della retta verticale lo rileva istantaneamente: se una retta verticale tocca un grafico in pi\u00f9 di un punto, quel grafico non \u00e8 una funzione. Il cerchio fallisce il test; la parabola y = x² lo supera.',
        ],
      },
      {
        heading: 'Notazione: leggere f(x)',
        body: [
          'La notazione f(x) si legge “f di x” — NON “f per x”. La f nomina la regola, la x \u00e8 l\u2019input che stai inserendo. Quindi se f(x) = x² + 1, allora f(3) significa “applica la regola a 3”, dando 3² + 1 = 10. Le lettere sono arbitrarie: g(t) = 2t \u00e8 la stessa idea con una regola diversa chiamata g e una variabile diversa chiamata t.',
          'Pensa a f come a una macchina: la materia prima x entra, gli ingranaggi della formula girano, e il prodotto y esce. Comporre macchine d\u00e0 la composizione di funzioni — g(f(x)) significa far passare x prima attraverso f e poi attraverso g — che \u00e8 come le formule complesse sono costruite da quelle semplici. Nella calcolatrice puoi tracciare f(x) = x^2 + 1 e g(x) = 2*x separatamente, poi tracciare g(x^2+1) per vedere la composizione.',
        ],
      },
      {
        heading: 'Dominio e codominio',
        body: [
          'Il dominio \u00e8 l\u2019insieme di tutti gli input che una funzione accetta — gli ingredienti che la macchina pu\u00f2 gestire. Per f(x) = √x il dominio \u00e8 x ≥ 0, perch\u00e9 nessun numero reale al quadrato d\u00e0 un negativo; chiedere √(−4) sui reali \u00e8 come chiedere a un distributore un articolo che non ha. Per f(x) = 1/x il dominio esclude lo 0, perch\u00e9 la divisione per zero \u00e8 indefinita.',
          'Il codominio \u00e8 l\u2019insieme di tutti gli output possibili. Per f(x) = x² il codominio \u00e8 y ≥ 0 — gli output non sono mai negativi, per quanto l\u2019input sia grande o piccolo. Tracciare il grafico rende entrambi visibili: il dominio \u00e8 quanta parte dell\u2019asse x \u00e8 coperta dalla curva, il codominio \u00e8 quanta parte dell\u2019asse y. La V di |x| copre tutta la x ma solo la met\u00e0 superiore della y.',
        ],
      },
      {
        heading: 'Funzioni ovunque intorno a te',
        body: [
          'Le funzioni modellano il mondo perch\u00e9 il mondo \u00e8 pieno di relazioni input-output. L\u2019altezza di una palla lanciata \u00e8 una funzione del tempo trascorso dal lancio; la bolletta elettrica \u00e8 una funzione dei kilowattora consumati; la posizione di un\u2019ombra \u00e8 una funzione dell\u2019ora del giorno. Ciascuna prende un input e restituisce esattamente un output — la firma di una funzione.',
          'In informatica ogni subroutine \u00e8 una funzione in questo senso: stessi argomenti, stesso valore restituito (quando \u00e8 pura). Le reti neurali sono gigantesche funzioni composte — milioni di semplici regole incatenate — che mappano pixel in etichette o parole in risposte. Riconoscere lo schema input-output \u00e8 il primo passo per leggere la matematica dietro la tecnologia.',
        ],
      },
{
        heading: 'Esempio svolto: dominio e codominio di f(x) = sqrt(x − 2)',
        body: [
          'Prendi f(x) = sqrt(x − 2) e digita sqrt(x - 2) nella calcolatrice. La radice quadrata rifiuta gli input negativi, quindi l’espressione dentro deve soddisfare x − 2 ≥ 0, cioè x ≥ 2. Il dominio è [2, ∞) — e il grafico lo conferma: la curva inizia in x = 2 e prosegue verso destra, senza nulla disegnato a sinistra.',
          'Ora leggi il codominio dai valori. f(2) = sqrt(0) = 0, f(3) = sqrt(1) = 1, f(6) = sqrt(4) = 2, f(11) = sqrt(9) = 3. Gli output partono da 0 e salgono senza fine, quindi il codominio è y ≥ 0. Verificalo sul grafico: la curva parte dal punto (2, 0) e sale per sempre, senza mai scendere sotto l’asse x.',
          'Prova tu stesso: cambia il 2 in 5 digitando sqrt(x - 5). Tutta la curva scivola di 3 unità verso destra, il dominio diventa x ≥ 5 e il punto di partenza si sposta in (5, 0) — mentre il codominio resta y ≥ 0. Un numero cambiato, e il dominio lo ha seguito esattamente.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sqrt(x)', '1/x', 'sin(x)'],
    keyTakeaways: [
      'Una funzione assegna a ogni input esattamente un output — un input, un output, sempre.',
      'f(x) si legge “f di x”: f nomina la regola, x \u00e8 l\u2019input inserito.',
      'Il test della retta verticale: un grafico \u00e8 una funzione se ogni retta verticale lo tocca al massimo una volta.',
      'Il dominio \u00e8 l\u2019insieme degli input consentiti; il codominio \u00e8 l\u2019insieme degli output possibili.',
      'La composizione incatena le funzioni: g(f(x)) fa passare x prima attraverso f e poi attraverso g.',
    ],
    faqs: [
      {
        q: 'Una funzione pu\u00f2 avere due output per lo stesso input?',
        a: 'No — \u00e8 proprio ci\u00f2 che la definizione vieta. Se un input produce due output, la relazione non \u00e8 una funzione. Il cerchio x² + y² = 1 fallisce perch\u00e9 x = 0 d\u00e0 y = 1 e y = −1. Per\u00f2 l\u2019inverso va bene: input diversi possono condividere un output, come f(2) = f(−2) = 4 per f(x) = x².',
      },
      {
        q: 'Cosa significa f(x)?',
        a: 'Si legge “f di x” e significa il valore output della funzione f all\u2019input x. Se f(x) = 3x − 2, allora f(4) = 3·4 − 2 = 10. La lettera f \u00e8 solo un nome per la regola; g, h o qualsiasi lettera funzionano allo stesso modo.',
      },
      {
        q: 'Qual \u00e8 la differenza tra dominio e codominio?',
        a: 'Il dominio \u00e8 ci\u00f2 che puoi inserire (input consentiti); il codominio \u00e8 ci\u00f2 che pu\u00f2 uscire (output possibili). Per f(x) = 1/x, il dominio \u00e8 tutti i reali tranne 0 e il codominio \u00e8 tutti i reali tranne 0 — la funzione non tocca mai nessuno dei due assi.',
      },
{
        q: 'Qual è il dominio di f(x) = sqrt(x − 2)?',
        a: 'x ≥ 2. La radice quadrata richiede un input non negativo, quindi x − 2 deve essere almeno 0. Sul grafico la curva inizia in (2, 0) e prosegue verso destra, senza nulla a sinistra di x = 2.',
      },
{
        q: 'Come leggo il codominio da un grafico?',
        a: 'Guarda l’estensione verticale della curva — la sua ombra sull’asse y. Per f(x) = sqrt(x − 2) la curva parte da y = 0 e sale per sempre, quindi il codominio è y ≥ 0.',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/math-functions/sine/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/square-root/',
      '/it/math-functions/reciprocal/',
      '/it/examples/logistic-growth/',
      '/it/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-derivatives',
    title: 'Capire le derivate: pendenze e tassi di variazione',
    description:
      'Cosa misura una derivata, come d\u00e0 la pendenza di una curva e come leggervi crescenza, decrescenza, massimi e punti di minimo.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'Dalla pendenza media alla pendenza istantanea',
        body: [
          'La pendenza media tra due punti \u00e8 facile: (variazione di y)/(variazione di x), la salita sulla corsa della retta secante che li unisce. Ma “quanto in fretta sta cambiando proprio ORA?” richiede di restringere l\u2019intervallo a zero. Mentre il secondo punto scivola verso il primo, le pendenze delle secanti si assestano su un valore limite — la pendenza della retta tangente — e quel limite \u00e8 la derivata.',
          'Formalmente, f′(x) = lim(h→0) [f(x+h) − f(x)]/h. Il numeratore \u00e8 la variazione di output su un minuscolo passo h; dividere per h d\u00e0 il tasso; il limite restringe il passo a zero. Nella calcolatrice, traccia f(x) = x^2 e aumenta lo zoom su x = 1: la curva sembra sempre pi\u00f9 una retta di pendenza 2 — la derivata resa visibile.',
        ],
      },
      {
        heading: 'Cosa ti dice la derivata',
        body: [
          'Il segno della derivata racconta la direzione: f′ > 0 significa che la funzione sta salendo, f′ < 0 che sta scendendo, f′ = 0 un momento piatto — un potenziale picco, avvallamento o pianoro. La sua grandezza racconta la ripidit\u00e0: |f′| grande significa variazione rapida, |f′| piccolo significa deriva lenta. Per la posizione s(t), la derivata \u00e8 la velocit\u00e0; la derivata della velocit\u00e0 \u00e8 l\u2019accelerazione.',
          'I punti in cui f′ = 0 (o \u00e8 indefinita) sono punti critici — i candidati per max e min. La derivata seconda f″ misura la curvatura: f″ > 0 significa concava verso l\u2019alto (a forma di U, la pendenza aumenta), f″ < 0 concava verso il basso. Dove f″ cambia segno siede un punto di flesso, il momento in cui la curva passa dal piegarsi in un modo al piegarsi nell\u2019altro.',
        ],
      },
      {
        heading: 'Regole di derivazione che rendono tutto meccanico',
        body: [
          'I limiti sono la fondazione, ma le regole di derivazione sono gli strumenti di lavoro. La regola delle potenze — d/dx xⁿ = nx^(n−1) — gestisce da sola ogni polinomio: la derivata di x³ − 3x \u00e8 3x² − 3. Le regole di somma, prodotto e quoziente combinano i pezzi, e la regola della catena gestisce la composizione: la derivata di sin(x²) \u00e8 cos(x²)·2x, la derivata esterna per la derivata interna.',
          'Alcune derivate valgono la pena di essere memorizzate: d/dx eˣ = eˣ (l\u2019unica funzione uguale alla propria derivata), d/dx ln(x) = 1/x, d/dx sin(x) = cos(x) e d/dx cos(x) = −sin(x). Con queste pi\u00f9 la regola della catena puoi derivare quasi tutto ci\u00f2 che compare in un corso standard — la calcolatrice pu\u00f2 verificare il tuo lavoro numericamente.',
        ],
      },
      {
        heading: 'Vedere le derivate sulla calcolatrice',
        body: [
          'La calcolatrice grafica rende le derivate concrete. Traccia una funzione, poi traccia la sua derivata come seconda espressione — per f(x) = x^3 - 3*x aggiungi 3*x^2 - 3 e osserva la derivata attraversare lo zero esattamente dove f ha la sua collina e la sua valle. Dove la derivata \u00e8 positiva, f sale; dove \u00e8 negativa, f scende; la corrispondenza \u00e8 esatta.',
          'Puoi anche stimare le derivate numericamente con il quoziente differenziale: per f in x = a, calcola (f(a + 0.001) − f(a − 0.001))/0.002. Questo \u00e8 essenzialmente ci\u00f2 che la calcolatrice fa internamente per le sue tangenti e annotazioni — il limite reso computazionale restringendo h a una piccola tolleranza invece che a zero.',
        ],
      },
{
        heading: 'Esempio svolto: la derivata di f(x) = x² in x = 3',
        body: [
          'Digita x^2 nella calcolatrice e apri lo strumento della retta tangente nel pannello di analisi. Trascina il punto di tangenza in x = 3 e leggi la pendenza: è 6. Quel numero è la derivata f′(3) — il tasso di variazione istantaneo di x² in x = 3.',
          'Verificalo a mano con la regola delle potenze: la derivata di x² è 2x, e 2 × 3 = 6, esattamente ciò che riporta lo strumento. Prova poi x = 1: lo strumento dovrebbe leggere 2, e 2 × 1 = 2. In x = 0 la tangente è piatta con pendenza 0 — il fondo della parabola, dove la funzione smette di scendere e inizia a salire.',
          'Ora prova una curva con due punti di svolta: digita x^3 - 3*x e trascina la tangente lungo di essa. La pendenza è 0 in x = −1 e x = 1 — il picco e la valle — ed è negativa tra di essi, dove la curva scende. Quei due punti a pendenza zero sono esattamente dove la funzione cambia direzione.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'sin(x)', 'exp(x)', 'x^2 * sin(x)'],
    keyTakeaways: [
      'La derivata f′(x) \u00e8 il limite delle pendenze delle secanti — la pendenza della retta tangente, il tasso di variazione istantaneo.',
      'Il segno indica la direzione (salita/discesa/piatto); la grandezza indica la rapidit\u00e0 della variazione.',
      'f′ = 0 segna i punti critici; f″ misura la curvatura e i suoi cambi di segno segnano i punti di flesso.',
      'La regola delle potenze, la regola della catena e una manciata di derivate memorizzate coprono quasi tutto.',
      'Tracciare f e f′ insieme mostra la corrispondenza: gli zeri della derivata sono i picchi e gli avvallamenti di f.',
    ],
    faqs: [
      {
        q: 'Qual \u00e8 la differenza tra pendenza media e derivata?',
        a: 'La pendenza media \u00e8 la variazione su un intervallo — salita su corsa tra due punti. La derivata \u00e8 ci\u00f2 a cui tendono le pendenze medie mentre l\u2019intervallo si restringe a zero: il tasso istantaneo in un singolo punto. La media ti dice il viaggio; la derivata ti dice il tachimetro.',
      },
      {
        q: 'Perch\u00e9 la derivata di x² \u00e8 2x?',
        a: 'Dalla definizione di limite: [(x+h)² − x²]/h = [2xh + h²]/h = 2x + h, e mentre h → 0 questo tende a 2x. Geometricamente, la parabola si irripidisce linearmente — pendenza 0 nell\u2019origine, pendenza 2 in x = 1, pendenza −2 in x = −1 — ed \u00e8 per questo che la derivata \u00e8 essa stessa una retta.',
      },
      {
        q: 'Una funzione pu\u00f2 essere continua ma non derivabile?',
        a: 'S\u00ec — il valore assoluto |x| \u00e8 continua in 0 ma ha un punto angoloso l\u00ec, quindi non esiste retta tangente. La derivabilit\u00e0 richiede liscezza; la continuit\u00e0 richiede solo assenza di salti. Ogni funzione derivabile \u00e8 continua, ma non vale il viceversa.',
      },
{
        q: 'Qual è la derivata di x² in x = 3?',
        a: '6. La derivata di x² è 2x, e 2 × 3 = 6. Lo strumento della tangente della calcolatrice in x = 3 riporta la stessa pendenza.',
      },
{
        q: 'Come trovo dove una funzione è crescente?',
        a: 'Cerca dove la derivata è positiva. Sul grafico, è dove la curva sale da sinistra a destra; con lo strumento della tangente, è dove la pendenza riportata è maggiore di zero.',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/learn/understanding-integrals/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/cubic/',
      '/it/math-functions/sine/',
      '/it/math-functions/exponential/',
      '/it/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-integrals',
    title: 'Capire gli integrali: area e accumulo',
    description:
      'Cosa significano gli integrali definiti come area con segno sotto una curva, come il teorema fondamentale li lega alle derivate e quando usarli.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'Integrali come area sotto la curva',
        body: [
          'L\u2019immagine pi\u00f9 semplice: ∫ₐᵇ f(x)dx \u00e8 l\u2019area (con segno) tra il grafico di f e l\u2019asse x da a a b. L\u2019area sopra l\u2019asse conta positiva, quella sotto negativa — l\u2019integrale \u00e8 il netto. Per f(x) = x da 0 a 3, la regione \u00e8 un triangolo di area 9/2, quindi l\u2019integrale \u00e8 4.5, un controllo che puoi fare a occhio prima di fidarti di qualsiasi regola.',
          'Per le curve, l\u2019area \u00e8 definita tramite somme di Riemann: taglia [a, b] in n strisce, approssima ciascuna con un rettangolo di altezza f(xᵢ), somma e lascia n → ∞. Mentre le strisce si assottigliano, la somma a gradini converge all\u2019area vera — lo stesso schema limite delle derivate, applicato all\u2019accumulo invece che alla pendenza. La calcolatrice ombreggia questa regione quando esplori gli integrali.',
        ],
      },
      {
        heading: 'Il teorema fondamentale del calcolo',
        body: [
          'Il teorema fondamentale lega gli integrali alle derivate in entrambe le direzioni. Prima parte: se F \u00e8 una primitiva di f (cio\u00e8 F′ = f), allora ∫ₐᵇ f(x)dx = F(b) − F(a) — l\u2019area si calcola valutando una primitiva agli estremi. \u00c8 per questo che ∫x²dx = x³/3 + C rende banali gli integrali definiti: basta inserire gli estremi.',
          'Seconda parte: derivare una funzione integrale restituisce l\u2019integranda — d/dx ∫ₐˣ f(t)dt = f(x). Derivazione e integrazione si disfano a vicenda (a meno di una costante), ed \u00e8 per questo che sono insegnate come un\u2019unica materia. La costante +C ricorda che molte funzioni condividono la stessa derivata: l\u2019integrazione recupera la forma, non il punto di partenza.',
        ],
      },
      {
        heading: 'Integrali come accumulo',
        body: [
          'Oltre l\u2019area, pensa all\u2019accumulo: se f(t) \u00e8 un tasso (litri al minuto, dollari al giorno), allora ∫f(t)dt \u00e8 il totale accumulato. La distanza percorsa \u00e8 l\u2019integrale della velocit\u00e0; il saldo del conto \u00e8 l\u2019integrale del flusso di cassa netto. Il segno conta — il deflusso sottrae — quindi l\u2019integrale d\u00e0 la variazione netta, non la somma dei valori assoluti.',
          'Questa visione spiega perch\u00e9 gli integrali compaiono in fisica e ingegneria: lavoro = ∫forza·distanza, carica = ∫corrente·tempo, valore atteso = ∫x·densit\u00e0. Ogni volta che una quantit\u00e0 totale \u00e8 costruita da un tasso variabile, un integrale sta facendo la somma. Nella calcolatrice, l\u2019area ombreggiata sotto una curva di velocit\u00e0 \u00e8 letteralmente la distanza percorsa.',
        ],
      },
      {
        heading: 'Tecniche e quando usarle',
        body: [
          'Le primitive di base vengono dall\u2019invertire le regole di derivazione: la regola delle potenze al contrario d\u00e0 ∫xⁿdx = x^(n+1)/(n+1) (per n ≠ −1), e 1/x integra a ln|x|. La sostituzione disfa la regola della catena — se vedi f(g(x))·g′(x), poni u = g(x). L\u2019integrazione per parti disfa la regola del prodotto: ∫u dv = uv − ∫v du, la scelta giusta quando l\u2019integranda \u00e8 un prodotto come x·eˣ.',
          'Alcuni integrali non hanno primitive elementari — e^(−x²) \u00e8 il famoso esempio — e allora i metodi numerici prendono il posto: la regola dei trapezi, Simpson o il campionamento adattivo approssimano l\u2019area direttamente. \u00c8 ci\u00f2 che fa la calcolatrice sotto il cofano per gli integrali definiti: valuta la funzione in molti punti e somma con cura, gestendo gli asintoti dividendo l\u2019intervallo.',
        ],
      },
{
        heading: 'Esempio svolto: l’area sotto y = x² da 0 a 2',
        body: [
          'Digita x^2 nella calcolatrice e ombreggia l’area sotto la curva tra x = 0 e x = 2. La regione ombreggiata è l’integrale definito ∫₀² x² dx — e puoi calcolarlo a mano con il teorema fondamentale: una primitiva di x² è x³/3, quindi l’integrale è 2³/3 − 0³/3 = 8/3, circa 2.667.',
          'Confronta l’immagine con il numero. La regione è un triangolo curvo sotto una parabola che sale da 0 a 4 sull’intervallo, quindi un’area di poco inferiore a 3 è plausibile — e 8/3 ≈ 2.667 ci sta. Se lo strumento riportasse 20, sapresti che qualcosa non va prima ancora di fare algebra.',
          'Prova lo stesso integrale su x^3 - 3*x da 0 a 1: la sua primitiva è x⁴/4 − (3/2)x², quindi l’integrale è 1/4 − 3/2 = −5/4. Il segno negativo è corretto — la curva scende sotto l’asse x su quell’intervallo, quindi l’area con segno è negativa. Ombreggiala e osserva la regione stare sotto l’asse.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'abs(x - 2)', 'exp(-x^2)'],
    keyTakeaways: [
      'Un integrale definito \u00e8 l\u2019area (con segno) sotto la curva — sopra l\u2019asse positiva, sotto negativa.',
      'Le somme di Riemann definiscono l\u2019integrale come limite delle approssimazioni a rettangoli mentre le strisce si assottigliano.',
      'Il teorema fondamentale: gli integrali si valutano tramite primitive, e derivare un integrale restituisce l\u2019integranda.',
      'Gli integrali accumulano tassi in totali: distanza dalla velocit\u00e0, carica dalla corrente, lavoro dalla forza.',
      'La sostituzione disfa la regola della catena; l\u2019integrazione per parti disfa la regola del prodotto; i metodi numerici gestiscono il resto.',
    ],
    faqs: [
      {
        q: 'Qual \u00e8 la differenza tra integrale definito e indefinito?',
        a: 'L\u2019indefinito ∫f(x)dx \u00e8 una famiglia di funzioni (primitive, pi\u00f9 +C) la cui derivata \u00e8 f. Il definito ∫ₐᵇf(x)dx \u00e8 un numero — l\u2019area netta da a a b — calcolato come F(b) − F(a) per qualsiasi primitiva F. Uno d\u00e0 funzioni, l\u2019altro d\u00e0 valori.',
      },
      {
        q: 'Perch\u00e9 c\u2019\u00e8 +C negli integrali indefiniti?',
        a: 'Perch\u00e9 la derivazione distrugge le costanti additive — x², x² + 5 e x² − 100 hanno tutte derivata 2x. Quindi invertire la derivata pu\u00f2 recuperare la forma solo a meno di una costante sconosciuta, e +C la rappresenta. Gli integrali definiti non ne hanno bisogno perch\u00e9 la costante si cancella in F(b) − F(a).',
      },
      {
        q: 'L\u2019area pu\u00f2 essere negativa in un integrale?',
        a: 'L\u2019area geometrica no, ma l\u2019integrale s\u00ec — conta la regione sotto l\u2019asse come negativa. ∫₀^{2π} sin(x)dx = 0 perch\u00e9 i due lobi uguali si cancellano. Se vuoi l\u2019area totale geometrica, integra |f(x)| invece di f(x).',
      },
{
        q: 'Qual è l’integrale di x² da 0 a 2?',
        a: '8/3, circa 2.667. Una primitiva di x² è x³/3, quindi per il teorema fondamentale l’integrale è 2³/3 − 0 = 8/3.',
      },
{
        q: 'Qual è la differenza tra integrale definito e indefinito?',
        a: 'Un integrale definito ∫ₐᵇ f(x) dx è un numero — l’area con segno tra a e b. Un integrale indefinito è una famiglia di funzioni, F(x) + C, le cui derivate sono tutte f(x).',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/learn/what-is-a-function/',
      '/it/math-functions/sine/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/absolute-value/',
      '/it/examples/damped-oscillation/',
      '/it/graphing-calculator/',
    ],
  },
  {
    slug: 'asymptotes-explained',
    title: 'Asintoti spiegati: cosa i grafici non toccano mai',
    description:
      'Capisci gli asintoti — rette che un grafico avvicina ma non tocca mai: verticali, orizzontali e obliqui spiegati con esempi chiari.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'Asintoti verticali: i punti di esplosione',
        body: [
          'Un asintoto verticale in x = a significa che la funzione esplode a ±∞ mentre x si avvicina ad a. La causa classica \u00e8 la divisione per zero: in f(x) = 1/x, mentre x si restringe verso 0 il reciproco cresce senza limite — 1/0.1 = 10, 1/0.001 = 1000 — quindi x = 0 \u00e8 un asintoto verticale. La funzione \u00e8 indefinita l\u00ec; il grafico mostra due rami che schizzano in direzioni opposte.',
          'La tangente ha infiniti asintoti verticali, in x = π/2 + nπ, perch\u00e9 tan(x) = sin(x)/cos(x) e il coseno si annulla l\u00ec. Nota l\u2019asimmetria: 1/x tende a +∞ da destra e −∞ da sinistra, mentre tan(x) fa l\u2019opposto attorno a π/2. Il comportamento laterale pu\u00f2 differire — ci\u00f2 che conta \u00e8 che almeno un lato esploda.',
        ],
      },
      {
        heading: 'Asintoti orizzontali: i valori di assestamento',
        body: [
          'Un asintoto orizzontale y = L significa che la funzione si assesta su L mentre x → ±∞ — il valore lontano della funzione. Per f(x) = 1/x, mentre x cresce i valori si restringono verso 0, quindi y = 0 \u00e8 l\u2019asintoto orizzontale (l\u2019asse x). Per eˣ, mentre x → −∞ la funzione decade verso 0, quindi y = 0 \u00e8 di nuovo l\u2019asintoto — ma mentre x → +∞ non c\u2019\u00e8 assestamento, solo crescita.',
          'Le funzioni razionali seguono una regola semplice: se il grado del numeratore \u00e8 minore di quello del denominatore, l\u2019asintoto orizzontale \u00e8 y = 0; se i gradi sono uguali, \u00e8 il rapporto dei coefficienti direttori; se il numeratore \u00e8 di un grado pi\u00f9 alto, c\u2019\u00e8 un asintoto obliquo invece di uno orizzontale. E s\u00ec — un grafico PU\u00d2 attraversare il suo asintoto orizzontale: (2ˣ·sin x)/x² lo fa infinite volte mentre si assesta sullo zero.',
        ],
      },
      {
        heading: 'Asintoti obliqui e curiosit\u00e0',
        body: [
          'Quando il numeratore di una funzione razionale supera il denominatore di esattamente un grado, il grafico si assesta su una retta inclinata — un asintoto obliquo. Per f(x) = (x² + 1)/x = x + 1/x, il termine 1/x svanisce lontano, quindi la curva abbraccia la retta y = x mentre |x| cresce. La divisione tra polinomi rivela l\u2019asintoto: il quoziente \u00e8 la retta, il resto svanisce.',
          'Alcune “curiosit\u00e0” valgono la pena di essere sapute. Una curva pu\u00f2 attraversare un asintoto orizzontale o obliquo (ma mai uno verticale, dove la funzione \u00e8 indefinita). La funzione 1/x² ha lo stesso asintoto verticale di 1/x ma entrambi i rami puntano verso l\u2019alto. E alcune funzioni, come e^(−x²), hanno asintoti orizzontali in entrambe le direzioni — la curva a campana si assesta a zero su entrambi i lati.',
        ],
      },
      {
        heading: 'Individuare gli asintoti sulla calcolatrice',
        body: [
          'Traccia 1/x e allontana lo zoom: vedrai i rami appiattirsi contro l\u2019asse x e impennarsi lungo l\u2019asse y — entrambi gli asintoti resi visibili. Aumenta lo zoom vicino a x = 0 e osserva i valori esplodere: in x = 0.001, y = 1000. La calcolatrice potrebbe disegnare una quasi-linea verticale collegando i punti attraverso il varco — \u00e8 un artefatto di rendering, non parte del grafico; la funzione \u00e8 genuinamente indefinita in x = 0.',
          'Per tan(x), traccia su un intervallo ampio come [−2π, 2π] e conta i muri verticali — uno ogni π, in π/2 + nπ. Per gli asintoti orizzontali, valuta la funzione in x grandi: e^(−10) ≈ 0.000045 conferma che eˣ abbraccia lo zero a sinistra. I controlli numerici trasformano gli asintoti da definizioni astratte in fatti osservati.',
        ],
      },
{
        heading: 'Esempio svolto: gli asintoti di f(x) = (2x² + 3)/(x² − 1)',
        body: [
          'Digita (2*x^2 + 3)/(x^2 - 1) nella calcolatrice. Inizia con gli asintoti verticali: il denominatore è zero quando x² = 1, quindi x = 1 e x = −1. Nessun fattore si semplifica con il numeratore, quindi entrambi sono veri asintoti verticali — il grafico schizza verso l’infinito vicino a ciascuno di essi.',
          'Verifica l’esplosione numericamente. In x = 1.01 il valore è circa 250.7; in x = 0.99 è circa −249.2. Il segno si inverte perché il denominatore cambia segno attraverso x = 1 mentre il numeratore resta positivo. Aumenta lo zoom su x = 1 e osserva i due rami volare in direzioni opposte.',
          'Ora l’asintoto orizzontale: numeratore e denominatore hanno lo stesso grado, quindi l’asintoto è y = (coefficiente direttore del numeratore)/(coefficiente direttore del denominatore) = 2/1 = 2. Verificalo lontano: in x = 10 il valore è 203/99 ≈ 2.05, già vicino a 2, e continua ad avvicinarsi mentre x cresce.',
        ],
      },
    ],
    tryExpressions: ['1/x', '(x^2 + 1)/x', '(2*x^2 + 3)/(x^2 - 1)', 'tan(x)'],
    keyTakeaways: [
      'Asintoto verticale in x = a: la funzione → ±∞ mentre x → a — spesso da divisione per zero.',
      'Asintoto orizzontale y = L: la funzione → L mentre x → ±∞ — il valore di assestamento lontano.',
      'Asintoto obliquo: quando il numeratore supera il denominatore di un grado, il grafico abbraccia una retta inclinata.',
      'Le curve possono attraversare asintoti orizzontali/obliqui ma mai quelli verticali (la funzione l\u00ec \u00e8 indefinita).',
      'Le linee quasi-verticali vicino ai varchi nei grafici resi sono artefatti — la funzione \u00e8 davvero indefinita l\u00ec.',
    ],
    faqs: [
      {
        q: 'Un grafico pu\u00f2 toccare il suo asintoto?',
        a: 'Dipende dal tipo. Un grafico non pu\u00f2 mai toccare un asintoto verticale, perch\u00e9 la funzione \u00e8 indefinita l\u00ec. Ma pu\u00f2 attraversare un asintoto orizzontale o obliquo — l\u2019asintoto descrive solo il comportamento lontano. Molte curve oscillanti attraversano ripetutamente il loro asintoto orizzontale mentre si assestano.',
      },
      {
        q: 'Come si trova l\u2019asintoto orizzontale di una funzione razionale?',
        a: 'Confronta i gradi: numeratore di grado minore del denominatore → y = 0; gradi uguali → y = (coefficiente direttore del numeratore)/(coefficiente direttore del denominatore); numeratore di un grado pi\u00f9 alto → nessun asintoto orizzontale (ma uno obliquo); pi\u00f9 di un grado → nessun asintoto lineare.',
      },
      {
        q: 'Perch\u00e9 1/x ha due asintoti?',
        a: 'Perch\u00e9 due cose diverse vanno all\u2019infinito. Mentre x → 0 i valori esplodono (asintoto verticale x = 0); mentre x → ±∞ i valori si restringono a zero (asintoto orizzontale y = 0). Una funzione pu\u00f2 avere entrambi i tipi contemporaneamente — descrivono comportamenti in posti diversi.',
      },
{
        q: 'Quali sono gli asintoti di (2x² + 3)/(x² − 1)?',
        a: 'Asintoti verticali in x = 1 e x = −1, dove il denominatore è zero, e un asintoto orizzontale in y = 2, il rapporto dei coefficienti direttori (i due gradi sono uguali).',
      },
{
        q: 'Come distinguo un asintoto verticale da un buco?',
        a: 'Scomponi in fattori la funzione razionale. Un fattore del denominatore che si semplifica con il numeratore lascia un buco in quel valore di x; un fattore che non si semplifica lascia lì un asintoto verticale. La tabella dei valori lo conferma: valori vicini finiti significano un buco, valori vicini che esplodono significano un asintoto.',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/math-functions/reciprocal/',
      '/it/math-functions/tangent/',
      '/it/math-functions/natural-logarithm/',
      '/it/examples/logistic-growth/',
      '/it/graphing-calculator/',
    ],
  },
  {
    slug: 'graphing-inequalities',
    title: 'Tracciare disequazioni in due variabili',
    description:
      'Come tracciare disequazioni come y > x^2: curve di frontiera, linee tratteggiate o continue, ombreggiatura e punti di prova — passo passo.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'Dalle equazioni alle disequazioni',
        body: [
          'L\u2019equazione y = x^2 disegna una singola curva: la parabola. La disequazione y > x^2 chiede qualcosa di pi\u00f9 grande — ogni punto (x, y) la cui coordinata y sta sopra la parabola. Invece di una curva, la soluzione \u00e8 un\u2019intera regione: l\u2019area infinita che si estende sopra la curva. Tracciare una disequazione significa disegnare la frontiera e ombreggiare il lato che la soddisfa.',
          'Questo passaggio dalla curva alla regione \u00e8 l\u2019intero salto concettuale. Un\u2019equazione in due variabili descrive tipicamente una curva unidimensionale; una disequazione descrive una regione bidimensionale il cui bordo \u00e8 quella curva. Ogni punto che provi appartiene alla regione oppure no, e la curva di frontiera \u00e8 dove vale l\u2019uguaglianza.',
        ],
      },
      {
        heading: 'Curve di frontiera: tratteggiate o continue',
        body: [
          'Il primo passo \u00e8 tracciare la frontiera — l\u2019equazione che ottieni sostituendo il segno di disequazione con =. Per y ≥ x^2 la frontiera \u00e8 la parabola y = x^2, e si disegna continua perch\u00e9 i suoi punti soddisfano la disequazione: la frontiera \u00e8 inclusa nella soluzione.',
          'Per le disequazioni strette (< o >), la frontiera si disegna tratteggiata, perch\u00e9 i punti sulla curva non soddisfano la disequazione. y > x^2 e y ≥ x^2 differiscono solo sulla parabola stessa, eppure quella differenza spessa un punto conta nei problemi di ottimizzazione, dove un ottimo esattamente su una frontiera stretta \u00e8 irraggiungibile. La calcolatrice segue questa convenzione: tratteggiata per le strette, continua per le non strette.',
        ],
      },
      {
        heading: 'Ombreggiatura e metodo del punto di prova',
        body: [
          'Una volta disegnata la frontiera, essa divide il piano in regioni (di solito due). Scegli un punto qualsiasi non sulla frontiera — un punto di prova — inseriscilo nella disequazione e vedi se l\u2019affermazione \u00e8 vera. Se lo \u00e8, ombreggia l\u2019intera regione di quel punto; altrimenti ombreggia l\u2019altro lato.',
          'Per y > x^2, l\u2019origine (0, 0) \u00e8 un comodo punto di prova — aspetta, sta sulla frontiera. Scegli invece (0, 1): 1 > 0 \u00e8 vero, quindi ombreggia la regione sopra la parabola che contiene (0, 1). Un\u2019abitudine sicura: verifica sempre che il punto di prova non sia sulla frontiera prima di fidarti del risultato, e ricontrolla con un secondo punto nella regione ombreggiata se la disequazione \u00e8 complicata.',
        ],
      },
      {
        heading: 'Sistemi di disequazioni e regioni ammissibili',
        body: [
          'I problemi reali di solito coinvolgono pi\u00f9 disequazioni alla volta — un sistema. La soluzione \u00e8 l\u2019insieme dei punti che le soddisfano tutte simultaneamente: l\u2019intersezione delle singole regioni ombreggiate. Ogni nuova disequazione pu\u00f2 solo restringere la soluzione, mai allargarla, perch\u00e9 i punti devono ora superare un test in pi\u00f9.',
          'Questo \u00e8 il cuore geometrico della programmazione lineare: vincoli come x ≥ 0, y ≥ 0 e 2*x + 3*y ≤ 12 ritagliano una regione ammissibile poligonale, e l\u2019ottimo di un obiettivo lineare sta sempre in uno dei suoi vertici. Ombreggia ciascuna disequazione a turno, conserva solo la sovrapposizione, e la regione ammissibile che resta \u00e8 dove tutti i vincoli valgono insieme. Prova y ≤ x^2 e y ≥ −x insieme per vedere un\u2019intersezione a forma di lente delimitata da due curve.',
        ],
      },
      {
        heading: 'Leggere un grafico ombreggiato',
        body: [
          'Un grafico di disequazione finito comunica tre cose: la frontiera (con il suo significato tratteggiato/continuo), la regione di soluzione ombreggiata e implicitamente tutto ci\u00f2 fuori dall\u2019ombreggiatura che non va bene. Quando leggi un grafico del genere, identifica prima la curva di frontiera e la sua rigidit\u00e0, poi conferma che l\u2019ombreggiatura corrisponda a un rapido punto di prova mentale.',
          'Errori comuni: dimenticare che il lato non ombreggiato \u00e8 escluso (non “sconosciuto”), scambiare una frontiera tratteggiata per una inclusa e, per i sistemi, ombreggiare ciascuna disequazione senza mai prendere l\u2019intersezione. Inserisci le espressioni qui sotto, alterna le forme strette e non strette e osserva come cambiano ombreggiatura e stile della frontiera mentre il significato della regione cambia di esattamente la curva di frontiera.',
        ],
      },
{
        heading: 'Esempio svolto: traccia y > 2x − 1',
        body: [
          'Digita la disequazione y > 2*x - 1 (oppure inserisci 2*x - 1 come espressione di frontiera e ombreggia sopra di essa). La frontiera è la retta y = 2x − 1, disegnata tratteggiata perché la disequazione è stretta — i punti sulla retta stessa non soddisfano y > 2x − 1.',
          'Scegli un punto di prova fuori dalla retta: l’origine (0, 0) è il più facile. Sostituendo si ottiene 0 > −1, che è vero, quindi ombreggia il lato che contiene l’origine — tutto ciò che sta sopra la retta. Conferma con un secondo punto: (0, −2) dà −2 > −1, falso, quindi la regione sotto la retta resta non ombreggiata.',
          'Ora inverti il segno e digita y ≤ 2*x - 1. Cambiano due cose: la frontiera diventa continua, perché i punti sulla retta ora soddisfano la disequazione, e l’ombreggiatura si sposta sulla regione sotto la retta. L’unica differenza tra i due grafici è la frontiera stessa — una retta di punti, inclusa o no.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2 - x', 'abs(x)', 'sin(x)'],
    keyTakeaways: [
      'Una disequazione in due variabili descrive una regione del piano; il suo bordo \u00e8 la curva di frontiera dove vale l\u2019uguaglianza.',
      'Disegna la frontiera tratteggiata per le disequazioni strette (<, >) e continua quando la frontiera \u00e8 inclusa (≤, ≥).',
      'Usa un punto di prova fuori dalla frontiera per decidere quale lato ombreggiare; ricontrolla con un secondo punto nei casi complessi.',
      'La soluzione di un sistema di disequazioni \u00e8 l\u2019intersezione delle singole regioni — ogni vincolo pu\u00f2 solo restringerla.',
      'Nella programmazione lineare, i vertici della regione ammissibile sono dove deve trovarsi l\u2019ottimo di un obiettivo lineare.',
    ],
    faqs: [
      {
        q: 'Quando uso una linea tratteggiata invece di una continua?',
        a: 'Usa una frontiera tratteggiata per le disequazioni strette (< o >), perch\u00e9 i punti sulla frontiera non soddisfano la disequazione. Usa una frontiera continua per ≤ o ≥, dove i punti della frontiera sono inclusi nella soluzione.',
      },
      {
        q: 'Come faccio a sapere quale lato della frontiera ombreggiare?',
        a: 'Scegli un punto di prova che non sia sulla frontiera, sostituiscilo nella disequazione e ombreggia la regione che contiene il punto se l\u2019affermazione \u00e8 vera — altrimenti ombreggia l\u2019altra regione.',
      },
      {
        q: 'Cos\u2019\u00e8 la regione ammissibile in un sistema di disequazioni?',
        a: 'È l\u2019intersezione di tutte le singole regioni di soluzione: l\u2019insieme dei punti che soddisfano ogni disequazione alla volta. Nella programmazione lineare, l\u2019ottimo di un obiettivo lineare su una regione ammissibile poligonale sta sempre in un vertice di quella regione.',
      },
{
        q: 'Che aspetto ha il grafico di y > 2x − 1?',
        a: 'Una retta tratteggiata y = 2x − 1 con la regione sopra di essa ombreggiata. La frontiera è tratteggiata perché la disequazione è stretta, e l’origine (0, 0) supera il test (0 > −1), quindi il lato ombreggiato è quello che contiene l’origine.',
      },
{
        q: 'Come traccio y ≤ 3?',
        a: 'Disegna la retta orizzontale y = 3 continua — la frontiera è inclusa — e ombreggia tutto ciò che sta sotto di essa. Ogni punto con coordinata y pari a 3 o inferiore soddisfa la disequazione.',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/absolute-value/',
      '/it/math-functions/square-root/',
      '/it/examples/projectile-motion/',
      '/it/graphing-calculator/',
    ],
  },
  {
    slug: 'parametric-vs-cartesian',
    title: 'Equazioni parametriche contro cartesiane',
    description:
      'Equazioni cartesiane y = f(x) contro parametriche x(t), y(t): cosa esprime ciascuna, quando usare l\u2019una o l\u2019altra e come convertire tra loro.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'Forma cartesiana: y come funzione di x',
        body: [
          'La forma cartesiana y = f(x) \u00e8 quella familiare: per ogni x, l\u2019equazione ti consegna la y. \u00c8 il linguaggio naturale delle funzioni — ogni retta verticale incontra il grafico al massimo una volta, quindi la curva non torna mai indietro su s\u00e9 stessa verticalmente. Il pensiero input-output, dominio e codominio e il test della retta verticale appartengono tutti a questa forma.',
          'Ma la forma ha un limite invalicabile: non pu\u00f2 descrivere curve che formano cappi, si auto-intersecano o viaggiano verticalmente. Un cerchio richiede due equazioni cartesiane (met\u00e0 superiore e inferiore); una curva tracciata due volte, o tracciata all\u2019indietro, \u00e8 inesprimibile. Ogni volta che posizione, forma o moto sono pi\u00f9 ricchi di “un y per x”, la forma cartesiana esaurisce lo spazio.',
        ],
      },
      {
        heading: 'Forma parametrica: entrambe le coordinate seguono un parametro',
        body: [
          'Le equazioni parametriche introducono una terza variabile, il parametro t, e definiscono x e y separatamente: x = x(t), y = y(t). Mentre t percorre il suo intervallo, il punto (x(t), y(t)) traccia la curva. Il cerchio unitario diventa x = cos(t), y = sin(t) per t in [0, 2π) — una coppia pulita di equazioni, senza divisioni in met\u00e0, senza ambiguit\u00e0 ±.',
          'Il parametro spesso ha un significato: pu\u00f2 essere il tempo. Allora x = t, y = t^2 traccia la parabola y = x^2 da sinistra a destra mentre t cresce, mentre x = −t, y = t^2 traccia la stessa parabola da destra a sinistra. Stessa forma, viaggi opposti — una distinzione che la forma cartesiana non pu\u00f2 nemmeno esprimere. La forma parametrica separa l\u2019aspetto della curva dal modo in cui \u00e8 percorsa.',
        ],
      },
      {
        heading: 'Convertire tra le due forme',
        body: [
          'Passare da parametrico a cartesiano significa eliminare il parametro. Se x = t e y = t^2, la sostituzione d\u00e0 direttamente y = x^2. Per x = cos(t), y = sin(t), elevare al quadrato e sommare usa cos²t + sin²t = 1 per recuperare x² + y² = 1. L\u2019eliminazione \u00e8 di solito algebra pi\u00f9 un\u2019identit\u00e0 ben scelta.',
          'La direzione inversa — parametrizzare una curva cartesiana — ha sempre almeno una risposta banale: poni x = t, y = f(t). Le parametrizzazioni interessanti sono quelle non banali, come il cerchio sopra o x = t^2, y = t^4 − 3*t^2 per una curva che rivisita punti. Nota che la conversione pu\u00f2 perdere informazioni: eliminare t da x = t, y = t^2 scarta la direzione di percorrenza, che solo la forma parametrica registrava.',
        ],
      },
      {
        heading: 'Quando ciascuna forma \u00e8 lo strumento giusto',
        body: [
          'Usa la forma cartesiana quando la relazione \u00e8 genuinamente funzionale — un output per input — e quando vuoi gli strumenti del calcolo (derivate, integrali, ricerca di radici) nella loro forma pi\u00f9 semplice. La maggior parte delle formule in scienza ed economia arriva cos\u00ec.',
          'Usa la forma parametrica per curve chiuse, curve auto-intersecanti e tutto ci\u00f2 che coinvolge moto o tracciamento — traiettorie di proiettili con il tempo come parametro, figure di Lissajous, epicicli a forma di ingranaggio. Ricorri ad essa anche quando un\u2019equazione cartesiana \u00e8 scomoda: la curva x = y^2 \u00e8 una parabola orizzontale perfettamente valida, ma non \u00e8 una funzione di x, mentre x = t^2, y = t la parametrizza senza sforzo. Se la curva forma cappi o il viaggio conta, vai di parametrico.',
        ],
      },
      {
        heading: 'Vedere la differenza nella calcolatrice',
        body: [
          'Traccia y = sin(x) in forma cartesiana, poi traccia x = t, y = sin(t) in forma parametrica sulla stessa finestra: curve identiche, perch\u00e9 la seconda \u00e8 solo una riparametrizzazione della prima. Ora prova x = sin(t), y = sin(2*t) — una figura di Lissajous — e chiediti quale singola equazione cartesiana y = f(x) potrebbe produrla. Nessuna: la curva si auto-interseca e assegna pi\u00f9 valori y a una x.',
          'Regola l\u2019intervallo di t e osserva il tracciamento: con t da 0 a π ottieni met\u00e0 della figura, con 0 a 2π tutta quanta. Quel controllo su quanta parte della curva \u00e8 disegnata, e in quale ordine, \u00e8 il vantaggio distintivo della forma parametrica — e il motivo per cui il moto, dai proiettili alle orbite planetarie, \u00e8 modellato parametricamente.',
        ],
      },
{
        heading: 'Esempio svolto: traccia il cerchio e la parabola in forma parametrica',
        body: [
          'Digita la coppia parametrica x = cos(t), y = sin(t) con l’intervallo di t da 0 a 2*pi. Mentre t spazza da 0 a 2π, il punto traccia il cerchio unitario una volta, partendo da (1, 0) e tornando lì — una curva che nessuna singola equazione cartesiana y = f(x) può disegnare.',
          'Verifica il tracciamento con la tabella: in t = 0 il punto è (1, 0); in t = π/2 è (0, 1); in t = π è (−1, 0). Ora restringi l’intervallo di t da 0 a pi e osserva il cerchio diventare una semicirconferenza — viene disegnata solo la metà superiore, perché il parametro si è fermato a metà del suo percorso.',
          'Poi traccia una curva che conosci già: x = t, y = t^2 con t da −3 a 3. Il risultato è la parabola y = x², e la tabella lo conferma — in t = 2 il punto è (2, 4), in t = −2 è (−2, 4). La stessa forma, due descrizioni: la cartesiana dice qual è y per ogni x, la parametrica dice come viaggia il punto.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'cos(x)', 'sqrt(4 - x^2)'],
    keyTakeaways: [
      'La forma cartesiana y = f(x) d\u00e0 un y per x — non pu\u00f2 descrivere cappi, segmenti verticali o auto-intersezioni.',
      'La forma parametrica x = x(t), y = y(t) traccia una curva mentre t varia; t rappresenta spesso il tempo, codificando la direzione di percorrenza.',
      'Il cerchio unitario richiede due equazioni cartesiane ma una sola coppia parametrica: x = cos(t), y = sin(t).',
      'Eliminare il parametro converte da parametrico a cartesiano, ma l\u2019informazione sulla direzione di percorrenza va persa.',
      'Usa la forma parametrica quando la curva forma cappi, si auto-interseca o quando il viaggio lungo di essa conta; la cartesiana per relazioni funzionali.',
    ],
    faqs: [
      {
        q: 'Ogni curva parametrica pu\u00f2 essere scritta come y = f(x)?',
        a: 'No. Solo le curve che superano il test della retta verticale possono. Un cerchio, una figura di Lissajous o qualsiasi curva che assegna due valori y a una x non ha una singola equazione cartesiana y = f(x) — anche se i suoi pezzi possono essere scritti cos\u00ec separatamente.',
      },
      {
        q: 'Cosa rappresenta di solito il parametro t?',
        a: 'Spesso il tempo: x = x(t), y = y(t) descrive allora una posizione che evolve nel tempo. Ma t \u00e8 solo una variabile di tracciamento — va bene qualsiasi intervallo, e la stessa curva geometrica pu\u00f2 essere tracciata da molte parametrizzazioni diverse, in avanti o all\u2019indietro, veloce o lenta.',
      },
      {
        q: 'Come converto equazioni parametriche in forma cartesiana?',
        a: 'Elimina il parametro: risolvi un\u2019equazione per t (o usa un\u2019identit\u00e0) e sostituisci nell\u2019altra. Per x = cos(t), y = sin(t), elevare al quadrato e sommare d\u00e0 x² + y² = 1 tramite cos²t + sin²t = 1.',
      },
{
        q: 'Come traccio un cerchio in forma parametrica?',
        a: 'Inserisci x = cos(t), y = sin(t) come espressione parametrica con l’intervallo di t da 0 a 2*pi. Mentre t compie un giro completo, il punto traccia il cerchio unitario una volta.',
      },
{
        q: 'Cosa succede se cambio l’intervallo di t?',
        a: 'Viene disegnata solo una parte della curva. Con t da 0 a pi, il cerchio x = cos(t), y = sin(t) diventa una semicirconferenza — il parametro controlla quanta parte della curva viene tracciata.',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/learn/graphing-inequalities/',
      '/it/math-functions/sine/',
      '/it/math-functions/cosine/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/square-root/',
      '/it/examples/lissajous-curve/',
      '/it/examples/projectile-motion/',
      '/it/graphing-calculator/',
    ],
  },

{
    slug: 'graph-piecewise-functions',
    title: 'Come tracciare funzioni definite a tratti su una calcolatrice grafica',
    description: 'Funzioni definite a tratti sulla calcolatrice grafica: traccia ogni tratto come espressione parametrica con il proprio intervallo di t.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta',
        body: [
          'Una funzione definita a tratti è una funzione la cui regola cambia a seconda di dove ti trovi sull’asse x — una formula per le x negative, un’altra per le x maggiori di 2, e così via. La nostra calcolatrice non ha un inserimento nativo per le funzioni a tratti e non ha espressioni di confronto o indicatrici, quindi il flusso di lavoro onesto è questo: inserisci ogni tratto come una sua espressione parametrica. Scegli il tipo parametrico, imposta x = t e y = la formula del tratto, poi imposta l’intervallo di t (tMin e tMax) sull’intervallo di dominio di quel tratto. Ripeti per ogni tratto, e il grafico mostra ogni formula solo dove si applica la sua regola.',
          'Prendi l’esempio classico f(x) = x² per x < 0 e f(x) = 2x + 1 per x ≥ 0. Inserisci due espressioni parametriche: la prima è x = t, y = t² con l’intervallo di t impostato da −5 a 0; la seconda è x = t, y = 2t + 1 con l’intervallo di t impostato da 0 a 5. Poiché t svolge qui il ruolo di x, ogni tratto è disegnato esattamente sul suo intervallo. Prova le due espressioni qui sotto per vedere questa coppia su un unico schermo — il ramo sinistro è il tratto di parabola, che termina in (0, 0), e il ramo destro è il tratto di retta, che inizia in (0, 1). C’è un salto di 1 in x = 0, quindi i due tratti non si incontrano.',
          'Due note oneste prima di iniziare. Primo, gli estremi sono disegnati come semplici punti continui — la calcolatrice non segna i cerchietti aperti o chiusi, quindi leggi la titolarità del confine dalla tua definizione, non dall’immagine. Secondo, dove due tratti condividono un confine, assegnalo al tratto che lo possiede e verifica con la tabella dei valori.',
        ],
      },
      {
        heading: 'Passo passo: il tuo primo grafico a tratti',
        body: [
          'Parti da un’area di lavoro pulita e fai clic su Aggiungi espressione, poi scegli il tipo parametrico. Ottieni un campo x(t) e un campo y(t). Digita t in x(t) — questo fa sì che la coordinata orizzontale segua direttamente il parametro, così t si comporta esattamente come x. In y(t), digita la formula del primo tratto, per esempio t^2. Apri le impostazioni dell’espressione e trova i controlli dell’intervallo di t: imposta tMin = −5 e tMax = 0 per un tratto definito quando x < 0.',
          'Aggiungi una seconda espressione parametrica per il tratto successivo: x(t) = t, y(t) = 2*t + 1, con tMin = 0 e tMax = 5. Allontana lo zoom finché entrambi i rami sono visibili. Dovresti vedere la parabola a sinistra, che termina in (0, 0), e la retta a destra, che inizia in (0, 1) — il valore che il tratto di retta dà al confine. I due tratti non si incontrano: c’è un salto di 1 in x = 0, perché la definizione cambia regola lì. Se ti serve un terzo tratto, aggiungi un’altra espressione parametrica allo stesso modo; non c’è limite a quanti tratti puoi sovrapporre. Se un ramo non compare, controlla che l’intervallo di t copra davvero il suo intervallo e che il tipo di espressione sia parametrico, non cartesiano.',
        ],
      },
      {
        heading: 'Impostare il dominio di ogni tratto con l’intervallo di t',
        body: [
          'L’intervallo di t è il motore di tutto questo metodo, quindi vale la pena capirlo con precisione. Poiché x = t, l’intervallo in cui lasci correre t è esattamente l’intervallo su cui quel tratto è disegnato. Un tratto definito per x < 2 ottiene tMax = 2; un tratto definito per x ≥ −3 ottiene tMin = −3. Per un tratto senza limite da un lato — i tratti esterni della maggior parte delle definizioni — usa un intervallo generoso come da −10 a 10, e lascia che sia la finestra del grafico a decidere che cosa è visibile.',
          'Traduci la disequazione con cura. Il tratto x > 1 inizia appena sopra 1, quindi il suo tMin è 1. Il tratto x ≤ 4 corre fino a 4 incluso, quindi il suo tMax è 4. In notazione a intervalli il tratto su [−2, 3) ottiene tMin = −2 e tMax = 3. Scrivi l’intervallo di ogni tratto accanto alla sua formula prima di digitare qualsiasi cosa — è in questa traduzione che avviene la maggior parte degli errori.',
          'Quando due intervalli condividono un punto di confine, solo un tratto può possederlo. Per f(x) = x² quando x ≤ 0 e f(x) = x quando x > 0, il primo tratto possiede il confine: dagli tMax = 0 e dai al secondo tratto tMin = 0. La tua definizione è la fonte di verità per la titolarità — la calcolatrice non disegna alcun segno distintivo.',
        ],
      },
      {
        heading: 'Estremi: che cosa mostra il grafico (e che cosa non mostra)',
        body: [
          'L’unica cosa che questo metodo non può fare è disegnare cerchietti aperti e chiusi. Sulla carta segneresti un punto con un puntino pieno quando il tratto lo include e con un cerchietto aperto quando non lo include; la calcolatrice disegna ogni estremo allo stesso modo, come parte della curva continua. La forma, la pendenza e la posizione di ogni tratto sono tutte corrette — manca solo la convenzione aperto-contro-chiuso, e quell’informazione la porti con te dalla tua definizione scritta.',
          'Per questo, verifica sempre i valori al confine numericamente: apri la tabella dei valori per ogni espressione e guarda la riga per il valore del parametro al confine. Nell’esempio del salto f(x) = 1 per x < 0 e f(x) = 2 per x ≥ 0, la tabella del primo tratto in t = 0 mostra y = 1 e quella del secondo mostra y = 2 — il salto è reale, e la tabella lo dimostra anche se entrambi gli estremi sono resi come semplici punti. Se i valori non concordano con la tua definizione, regola quale tratto possiede il confine.',
          'Questa abitudine di verifica scopre anche gli errori di dominio: un tratto che parte dal punto sbagliato significa che il suo tMin è sbagliato, e uno che finisce in anticipo significa che il suo tMax è sbagliato. Confronta la tabella al confine con la tua definizione, e l’errore si rivela da sé.',
        ],
      },
      {
        heading: 'Esempio svolto: la funzione valore assoluto',
        body: [
          'La funzione valore assoluto è il classico esercizio a tratti: |x| è uguale a −x quando x < 0 e a x quando x ≥ 0. Inserisci due espressioni parametriche: x(t) = t, y(t) = -t con l’intervallo di t da −5 a 0, e x(t) = t, y(t) = t con l’intervallo di t da 0 a 5. Il risultato è la familiare forma a V con il suo angolo esattamente nell’origine. Puoi controllare il tuo lavoro confrontandolo con l’espressione integrata del valore assoluto abs(x) inserita come grafico cartesiano — le due dovrebbero giacere esattamente una sopra l’altra.',
          'L’angolo nell’origine è un buon promemoria di un errore comune: i due tratti devono concordare in un confine condiviso se la funzione è continua lì. In t = 0, sia −t sia t sono uguali a 0, quindi la V è senza soluzione di continuità. Se la tua definizione fa discordare i tratti in un confine — per esempio f(x) = 1 per x < 0 e f(x) = 2 per x ≥ 0 — il grafico mostra correttamente un salto, e quel salto lo leggi dalla tabella, non da segni speciali.',
          'Un esempio di salto che vale la pena provare: f(x) = 1 per x < 0 e f(x) = 2 per x ≥ 0. Due inserimenti parametrici — x = t, y = 1 con t da −5 a 0, e x = t, y = 2 con t da 0 a 5 — producono due semirette orizzontali con un salto visibile in x = 0. Su una TI-84 inseriresti i tratti tramite il menu Y= con logica di confronto; qui l’approccio parametrico sostituisce quella logica con un’espressione per tratto, un intervallo di t per intervallo, e la tabella come fonte di verità a ogni confine.',
        ],
      },
    ],
    tryExpressions: ['t^2', '2*t + 1'],
    keyTakeaways: [
      'Traccia ogni tratto come un’espressione parametrica x = t, y = tratto(t), con l’intervallo di t impostato sull’intervallo di dominio di quel tratto.',
      'Poiché x = t, t si comporta come x — quindi tMin e tMax sono semplicemente gli estremi dell’intervallo del tratto.',
      'Gli estremi sono disegnati come semplici punti: la calcolatrice non segna i cerchietti aperti o chiusi, quindi leggi la titolarità dalla tua definizione.',
      'Verifica ogni valore al confine con la tabella dei valori; mostra il numero esatto dove i tratti si incontrano o saltano.',
      'I tratti devono concordare ai confini condivisi per la continuità — la tabella al parametro di confine rivela qualsiasi discordanza.',
    ],
    images: [
      {
        src: '/images/learn/graph-piecewise-functions/graph-1.png',
        alt: 'Grafico parametrico a due tratti: la parabola y = t al quadrato per t negativi e la retta y = 2 t più 1 per t non negativi, con un salto di 1 in x = 0 — la parabola termina in (0, 0) e la retta inizia in (0, 1).',
        caption: 'Entrambe le espressioni di prova tracciate insieme come tratti parametrici: y = t² per t da −5 a 0 e y = 2t + 1 per t da 0 a 5. Nota il salto in x = 0: il tratto di parabola termina in (0, 0) e il tratto di retta inizia in (0, 1).',
      },
      {
        src: '/images/learn/graph-piecewise-functions/graph-2.png',
        alt: 'Grafico parametrico della singola espressione y = t al quadrato con x = t, che mostra il ramo sinistro della funzione definita a tratti.',
        caption: 'La prima espressione di prova da sola: x = t, y = t² è il tratto di parabola che forma il ramo sinistro (x < 0) della funzione definita a tratti.',
      },
    ],
    faqs: [
      {
        q: 'Posso digitare una funzione definita a tratti direttamente con parentesi graffe o logica se/allora?',
        a: 'No — la calcolatrice non ha un inserimento nativo per le funzioni a tratti e non ha espressioni di confronto o indicatrici. Il flusso di lavoro supportato è un’espressione parametrica per tratto: x = t, y = la formula del tratto, con un intervallo di t corrispondente all’intervallo di dominio del tratto.',
      },
      {
        q: 'Perché i miei estremi sembrano pieni anche quando la definizione esclude il punto?',
        a: 'Gli estremi sono sempre disegnati come parte della curva continua; i cerchietti aperti o chiusi non sono resi. Usa la tabella dei valori al parametro di confine per vedere il valore esatto e confermare quale tratto possiede il punto.',
      },
      {
        q: 'Posso tracciare una funzione a gradini in questo modo, con una costante diversa su ogni intervallo?',
        a: 'Sì — ogni gradino costante è un suo tratto: x = t, y = la costante del gradino, con l’intervallo di t che copre l’intervallo di quel gradino. Sovrapponi tutti i gradini che ti servono e conferma ogni salto con la tabella dei valori.',
      },
    ],
    related: [
      '/it/learn/parametric-vs-cartesian/',
      '/it/graphing-calculator/',
      '/it/learn/graphing-inequalities/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/absolute-value/',
      '/it/learn/what-is-a-function/',
    ],
  },

  {
    slug: 'find-roots-and-zeros',
    title: 'Come trovare radici e zeri su una calcolatrice grafica',
    description: 'Trova gli zeri di y = f(x) sulla calcolatrice grafica: apri il pannello di analisi e aggiungi i marcatori di radice alle intersezioni con l’asse x.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta',
        body: [
          'Le radici (zeri) di una funzione sono i valori di x in cui il suo grafico attraversa o tocca l’asse x — le soluzioni di f(x) = 0. Sulla nostra calcolatrice il percorso diretto è: digita il membro destro di y = f(x) come espressione cartesiana, poi apri il pannello di analisi e scegli lo strumento radice/zero. La calcolatrice segna ogni intersezione con l’asse x sul grafico e ne riporta le coordinate. Per y = x² − 4, ottieni marcatori in (−2, 0) e (2, 0) — i due valori che soddisfano x² − 4 = 0.',
          'È la stessa operazione che potresti conoscere da una TI-84, dove premi 2nd → TRACE → 2:zero e poi scegli i limiti sinistro e destro; qui non c’è alcun passaggio di scelta dei limiti perché il pannello di analisi scansiona il grafico visibile e segna le radici che riesce a vedere. Il risultato è identico: valori di x in cui la curva incontra l’asse.',
          'Un requisito: la radice deve essere visibile nella tua finestra attuale. Se il grafico non mostra intersezioni con l’asse x, allontana lo zoom o sposta la vista prima di usare lo strumento — segna ciò che riesce a vedere, non ciò che la funzione nasconde fuori dall’inquadratura.',
        ],
      },
      {
        heading: 'Passo passo: trovare gli zeri di y = x² − 4',
        body: [
          'Inserisci x^2 - 4 come espressione cartesiana. Ingrandisci a una finestra standard così che entrambe le intersezioni siano visibili — la parabola attraversa l’asse in x = −2 e x = 2. Apri il pannello di analisi e seleziona Radici. La calcolatrice colloca marcatori su ogni intersezione e ne elenca le coordinate.',
          'Leggi le coordinate: ogni marcatore si trova in y = 0 per costruzione, quindi la coordinata x è la radice. Conferma controllando l’algebra: (−2)² − 4 = 0 e 2² − 4 = 0. Lo strumento è un cercatore, non un dimostratore — una rapida sostituzione come questa è buona pratica.',
          'Usa la tabella dei valori come secondo controllo: scorri la tabella finché y cambia segno tra righe consecutive, o colpisce esattamente 0. Per x^2 - 4 la tabella mostra y = 0 in x = −2 e x = 2 direttamente, il che conferma entrambi i marcatori.',
        ],
      },
      {
        heading: 'Radici multiple, radici tangenti e radici che lo strumento manca',
        body: [
          'I polinomi possono avere diverse radici, e lo strumento segna tutte quelle che vede nella finestra — per x³ − 3x i marcatori cadono in x = −√3, x = 0 e x = √3 (circa −1.732, 0 e 1.732). Se ti aspetti più radici di quelle che vedi, allarga la finestra; le radici fuori dall’inquadratura visibile non sono riportate.',
          'Le radici tangenti richiedono attenzione: il grafico di y = (x − 1)² tocca l’asse in x = 1 senza attraversarlo, perché il valore è zero in esattamente un punto. Lo strumento lo segna comunque, poiché rileva gli zeri della funzione, non solo i cambi di segno. Verifica con la sostituzione: (1 − 1)² = 0.',
          'Una radice che lo strumento non può raggiungere è una nascosta dalla finestra o dalla risoluzione — un avvallamento molto stretto che attraversa appena l’asse può sfuggirgli. Ingrandisci con lo zoom sulle regioni sospette ed esegui di nuovo lo strumento; la tabella, scansionata con passi fini, è il controllo di riserva affidabile.',
        ],
      },
      {
        heading: 'Verificare una radice numericamente',
        body: [
          'I marcatori riportano approssimazioni decimali, quindi verificali. La sostituzione è la più veloce per le espressioni semplici: inserisci la x riportata nella formula e conferma che il risultato sia 0 (o entro l’arrotondamento da 0). Per x³ − 3x in x ≈ 1.732: 1.732³ − 3 × 1.732 ≈ 5.196 − 5.196 ≈ 0.',
          'La tabella dei valori dà un controllo sistematico. Inserisci l’espressione, apri la sua tabella e cerca una riga in cui y = 0 o in cui y cambia segno tra righe adiacenti — un cambio di segno racchiude una radice tra quei due valori di x. Restringi il passo della tabella per individuarla con maggiore precisione.',
          'Per controlli ripetuti su molte espressioni, mantieni un’abitudine: traccia, segna, poi sostituisci. Il grafico trova i candidati, il marcatore riporta le coordinate e la sostituzione dimostra la risposta. Ogni passaggio richiede secondi e insieme eliminano le letture errate.',
        ],
      },
      {
        heading: 'Quando non ci sono radici',
        body: [
          'Alcune funzioni non toccano mai l’asse x, e la risposta onesta è che non ci sono radici reali. y = x² + 1 è sempre almeno 1, quindi il suo grafico fluttua sopra l’asse e lo strumento non riporta nulla. Lo stesso vale per y = exp(x), che si avvicina all’asse ma non lo raggiunge mai.',
          'Distingui “nessuna radice” da “radici fuori dalla finestra”: prima di concludere, allontana lo zoom generosamente. Se una finestra ampia non mostra ancora intersezioni, la funzione probabilmente non ne ha. Un controllo finale è lo strumento di minimo/massimo locale — se il punto più basso di y = x² + 1 è in (0, 1), il grafico resta dimostrabilmente sopra l’asse.',
          'Ricorda che questo strumento trova solo radici reali. Un’equazione quadratica con discriminante negativo, come x² + 1 = 0, non ha soluzioni reali, quindi non c’è nulla da segnare su un grafico a valori reali. Non è un fallimento dello strumento; è la risposta corretta sulla retta dei numeri reali.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^3 - 3*x'],
    keyTakeaways: [
      'Le radici sono i valori di x in cui f(x) = 0 — le intersezioni con l’asse x del grafico.',
      'Digita il membro destro come espressione cartesiana, apri il pannello di analisi e scegli Radici per segnare ogni intersezione con l’asse x visibile.',
      'Lo strumento segna solo le radici dentro la finestra attuale — allontana lo zoom se ti aspetti radici che non riesci a vedere.',
      'Conferma ogni radice con la sostituzione o con la tabella dei valori, soprattutto dove il grafico tocca soltanto l’asse.',
      'Un grafico che non incontra mai l’asse non ha radici reali; il risultato corretto è un elenco di marcatori vuoto.',
    ],
    images: [
      {
        src: '/images/learn/find-roots-and-zeros/graph-1.png',
        alt: 'Grafico di y = x al quadrato meno 4 e y = x al cubo meno 3 x con marcatori di radice su ogni intersezione con l’asse x.',
        caption: 'Entrambe le espressioni di prova tracciate insieme: y = x² − 4 mostra radici in x = −2 e x = 2, mentre y = x³ − 3x mostra tre radici vicino a x = −1.732, 0 e 1.732. Nota come ogni marcatore si trovi esattamente dove la sua curva attraversa l’asse.',
      },
      {
        src: '/images/learn/find-roots-and-zeros/graph-2.png',
        alt: 'Grafico della singola parabola y = x al quadrato meno 4 con marcatori di radice alle sue due intersezioni con l’asse x.',
        caption: 'La prima espressione di prova da sola: y = x² − 4 attraversa l’asse x in x = −2 e x = 2, le due soluzioni di x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Qual è la differenza tra una radice e uno zero?',
        a: 'Sono la stessa cosa: uno zero di f è un valore di x con f(x) = 0, e una radice dell’equazione f(x) = 0 è lo stesso valore di x. Il nostro pannello di analisi chiama lo strumento Radici; entrambe le parole indicano le intersezioni con l’asse x.',
      },
      {
        q: 'Perché lo strumento riporta una radice con un valore di y minuscolo ma diverso da zero?',
        a: 'Le coordinate dei marcatori sono approssimazioni numeriche, quindi l’arrotondamento può lasciare una y microscopica diversa da zero. Leggila come zero — e conferma sostituendo il valore di x nella tua espressione.',
      },
      {
        q: 'Posso trovare dove due grafici si intersecano?',
        a: 'Sì — usa i marcatori di intersezione del pannello di analisi con entrambi i grafici visibili; segna i punti che le due curve condividono. Le intersezioni di y = f(x) con la retta y = 0 sono esattamente le radici di f.',
      },
    ],
    related: [
      '/it/learn/graph-piecewise-functions/',
      '/it/examples/projectile-motion/',
      '/it/graphing-calculator/',
      '/it/scientific-calculator/',
      '/it/math-functions/quadratic/',
      '/it/learn/understanding-derivatives/',
    ],
  },

  {
    slug: 'graph-polar-equations',
    title: 'Come tracciare equazioni polari su una calcolatrice grafica',
    description:
      'Traccia r = f(θ) sulla nostra calcolatrice: cambia il tipo di espressione in polare, digita il membro destro in theta e fai scorrere θ da 0 a 2π.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta',
        body: [
          'Un’equazione polare descrive una curva con r = f(θ): la distanza r dall’origine all’angolo θ. Per tracciarne una sulla nostra calcolatrice, aggiungi un’espressione e cambia il suo tipo da cartesiano a polare, poi digita il membro destro usando theta come variabile — per esempio 2*sin(3*theta) dà r = 2 sin(3θ). Il grafico è disegnato facendo scorrere θ nel suo intervallo, quindi un’immagine completa richiede di solito θ da 0 a 2π.',
          'Prova le tre espressioni qui sotto in modalità polare: 2*sin(3*theta) disegna una rosa a tre petali, 1 + cos(theta) disegna una cardioide (una curva a forma di cuore) e la costante 3 disegna un cerchio di raggio 3 centrato nell’origine. Vederle tutte e tre insieme mostra come formule r(θ) diverse producano forme completamente diverse dallo stesso meccanismo.',
          'Ricorda che theta è una variabile riservata su questa calcolatrice — come x e t, non può diventare un cursore. Ed è esattamente ciò che vuoi qui: θ è il parametro che scorre, non un valore che trascini. Se ti serve un parametro regolabile dentro una formula polare, usa un identificatore libero come a, e il cursore compare automaticamente.',
        ],
      },
      {
        heading: 'Passo passo: tracciare una rosa polare',
        body: [
          'Fai clic su Aggiungi espressione e cambia il tipo di espressione in polare — questo sostituisce il campo y = con un campo r =. Digita 2*sin(3*theta) nel campo r, usando la moltiplicazione esplicita tra 2 e sin. Se digiti 2sin(3theta) senza l’asterisco, il parser non lo capirà, quindi mantieni il * in ogni prodotto.',
          'Imposta l’intervallo di θ su una scansione completa: θ da 0 a 2*pi. Un intervallo parziale disegna una rosa parziale — utile più avanti per studiare come viene tracciata la curva, ma per il fiore completo vuoi l’intero 2π. Ingrandisci in modo che la finestra copra circa da −3 a 3 su entrambi gli assi, poiché questa rosa si estende 2 unità dall’origine in ogni direzione.',
          'Leggi il risultato: il grafico traccia tre petali identici. Il “3” in 3θ è ciò che fa tre petali — in generale, r = a sin(nθ) con n dispari produce n petali, e con n pari ne produce 2n. Cambia il 3 in un 2 e osserva la rosa ridisegnarsi con quattro petali; è il modo più veloce per interiorizzare la regola.',
        ],
      },
      {
        heading: 'Forme polari classiche da conoscere',
        body: [
          'Una piccola libreria di forme copre la maggior parte di ciò che incontrerai. I cerchi centrati nell’origine sono costanti: r = 3 è un cerchio di raggio 3. I cerchi che passano per l’origine vengono da r = a cos(θ) o r = a sin(θ), che danno cerchi di diametro |a| che giacciono rispettivamente lungo l’asse x e l’asse y.',
          'Le cardioidi e le lumache vivono nella famiglia r = a ± b cos(θ) (o sin). Quando a = b, come in 1 + cos(theta), ottieni la cardioide — una forma a cuore con la sua cuspide nell’origine. Quando a > b ottieni una lumaca con fossetta o convessa senza cappio interno; quando a < b la curva sviluppa un cappio interno.',
          'Le rose sono r = a sin(nθ) o r = a cos(nθ). L’ampiezza a imposta la lunghezza dei petali; la frequenza n imposta il numero di petali (n petali per n dispari, 2n per n pari). Le spirali come r = theta hanno bisogno di un intervallo di θ più lungo — prova θ da 0 a 6*pi per vedere la spirale avvolgersi verso l’esterno.',
        ],
      },
      {
        heading: 'Consigli su finestra e intervallo di θ',
        body: [
          'I grafici polari puniscono le finestre sbagliate più di quelli cartesiani, perché la curva si avvolge attorno all’origine. Se la tua rosa sembra tagliata, allontana lo zoom simmetricamente finché l’intera forma non entra; la finestra predefinita quasi quadrata di solito va bene una volta scalata. Poiché r può essere negativo, la curva può estendersi in direzione opposta a quella in cui punta θ — è il normale comportamento polare, non un errore.',
          'L’intervallo di θ controlla quanta parte della curva è disegnata. Uno 0 a 2π completo completa ogni forma standard; intervalli più corti disegnano archi parziali, il che è utile per vedere come viene tracciata la curva. Se una forma sembra incompiuta, l’intervallo è la prima cosa da controllare.',
          'Per le spirali e le altre curve che continuano a crescere con θ, estendi l’intervallo in multipli di 2π e allontana lo zoom tra un’estensione e l’altra. Ogni giro aggiunto di θ aggiunge un altro anello della spirale, e puoi osservare direttamente lo schema di crescita.',
        ],
      },
      {
        heading: 'Errori comuni',
        body: [
          'L’errore più comune è digitare una formula polare in un’espressione cartesiana: inserire 2*sin(3*theta) come y = 2 sin(3θ) disegna un’onda sinusoidale, non una rosa, perché theta non è l’asse orizzontale lì. Controlla sempre che l’etichetta del tipo di espressione dica polare prima di giudicare il risultato.',
          'Il secondo è dimenticare la moltiplicazione esplicita. Il motore ha bisogno di 2*sin(3*theta), non di 2sin(3theta); ha bisogno di cos(theta), e ha bisogno che theta sia scritto per esteso — il simbolo θ digitato da tastiera non è accettato. Se un’espressione mostra un errore, i segni * mancanti sono i primi sospetti.',
          'Il terzo è un intervallo di θ troncato che lascia una forma disegnata a metà, che può sembrare una curva completamente diversa. Una rosa a tre petali disegnata solo da 0 a π sembra una strana macchia; ripristina l’intervallo completo da 0 a 2π e i petali compaiono. Quando un grafico polare sembra sbagliato, controlla il tipo, poi il *, poi l’intervallo — in quest’ordine.',
        ],
      },
    ],
    tryExpressions: ['2*sin(3*theta)', '1 + cos(theta)', '3'],
    keyTakeaways: [
      'Cambia il tipo di espressione in polare e digita r come funzione di theta, per esempio 2*sin(3*theta).',
      'Usa il * esplicito per ogni moltiplicazione e scrivi theta per esteso — theta è riservata e non può diventare un cursore.',
      'Fai scorrere θ su un intero 0 a 2π per le forme standard complete; estendi l’intervallo per le spirali.',
      'r = a sin(nθ) fa rose (n petali per n dispari, 2n per n pari); r = a ± b cos(θ) fa cardioidi e lumache.',
      'Se un grafico polare sembra sbagliato, controlla prima il tipo di espressione, poi i segni * mancanti, poi l’intervallo di θ.',
    ],
    images: [
      {
        src: '/images/learn/graph-polar-equations/graph-1.png',
        alt: 'Grafico polare che mostra una rosa a tre petali r = 2 sin(3 θ), una cardioide r = 1 + cos θ e un cerchio r = 3, tutti centrati nell’origine.',
        caption: 'Tutte e tre le espressioni di prova in modalità polare: la rosa r = 2 sin(3θ) ha tre petali, r = 1 + cos θ traccia una cardioide e r = 3 è un cerchio di raggio 3. Nota come ogni formula produca una forma completamente diversa dallo stesso meccanismo r(θ).',
      },
      {
        src: '/images/learn/graph-polar-equations/graph-2.png',
        alt: 'Grafico polare della singola espressione r = 2 sin(3 θ), una rosa simmetrica a tre petali centrata nell’origine.',
        caption: 'La prima espressione di prova da sola: r = 2 sin(3θ) fa scorrere θ da 0 a 2π per tracciare tre petali identici, ciascuno lungo 2 unità.',
      },
    ],
    faqs: [
      {
        q: 'Perché la mia rosa ha un numero di petali diverso da quello atteso?',
        a: 'Per r = a sin(nθ) o a cos(nθ), n dispari dà n petali e n pari dà 2n petali — quindi n = 3 dà tre petali ma n = 2 ne dà quattro. Controlla anche che θ scorra su un intero 0 a 2π, poiché un intervallo troncato disegna un fiore parziale.',
      },
      {
        q: 'Che cosa significa quando r è negativo?',
        a: 'Un r negativo traccia il punto nella direzione opposta rispetto all’angolo θ — all’angolo θ + π invece che θ. È il comportamento polare standard ed è il motivo per cui rose e lumache ottengono le loro forme simmetriche; non è un errore.',
      },
      {
        q: 'Posso animare un grafico polare?',
        a: 'Sì — metti un identificatore libero come a dentro la formula (per esempio a*sin(3*theta)) e trascina il cursore che compare. I petali crescono e si restringono dal vivo, il che è un ottimo modo per vedere che cosa controlla l’ampiezza.',
      },
    ],
    related: [
      '/it/learn/graph-piecewise-functions/',
      '/it/learn/find-roots-and-zeros/',
      '/it/examples/polar-rose/',
      '/it/math-functions/sine/',
      '/it/math-functions/cosine/',
      '/it/learn/parametric-vs-cartesian/',
    ],
  },

  {
    slug: 'tangent-line-at-a-point',
    title: 'Come tracciare la retta tangente a una curva in un punto',
    description: 'Disegna la retta tangente in un punto: traccia y = f(x), apri il pannello di analisi, scegli lo strumento tangente e leggi la pendenza.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta',
        body: [
          'La retta tangente in un punto di una curva è la retta che tocca appena la curva lì e segue la sua direzione — la sua pendenza è uguale alla derivata in quel punto. Sulla nostra calcolatrice il flusso di lavoro è: traccia y = f(x) come espressione cartesiana, apri il pannello di analisi e scegli lo strumento della retta tangente. Fai clic su un punto della curva (o trascina il punto lungo di essa), e la calcolatrice disegna la retta tangente e ne riporta la pendenza.',
          'Per y = x² in x = 1, la retta tangente è y = 2x − 1 con pendenza 2 — esattamente la derivata 2x valutata in x = 1. Non devi calcolare nulla da solo: lo strumento misura la pendenza numericamente e la mostra. Non c’è alcuna formula nDeriv() da digitare su questa calcolatrice; il pannello di analisi è il flusso di lavoro per la derivata in un punto.',
          'Prova le due espressioni qui sotto, y = x² e y = sin(x), ed esegui lo strumento tangente su ciascuna. Sulla parabola la pendenza si fa più ripida man mano che ti allontani dal vertice; sull’onda sinusoidale la pendenza oscilla tra 1 e −1, diventando piatta a ogni picco e a ogni valle.',
        ],
      },
      {
        heading: 'Passo passo: la tangente a y = x² in x = 1',
        body: [
          'Inserisci x^2 come espressione cartesiana e ingrandisci in modo che il punto (1, 1) sia comodamente visibile. Apri il pannello di analisi e seleziona lo strumento della retta tangente. Sulla curva compare un punto trascinabile — trascinalo finché la sua coordinata x non legge 1.',
          'Leggi il risultato: il pannello mostra la retta tangente e la sua pendenza nel punto. Per y = x² in x = 1 dovresti vedere pendenza 2 e la retta y = 2x − 1. Verifica con il calcolo differenziale se lo conosci: la derivata di x² è 2x, e 2(1) = 2. Lo strumento e la teoria concordano.',
          'Trascina il punto lungo la curva e osserva la pendenza aggiornarsi dal vivo. In x = 0 la pendenza legge 0 e la tangente è orizzontale; in x = −1 la pendenza è −2. Questo trascinamento dal vivo è il modo più rapido per costruire l’intuizione di come cambia la derivata lungo una curva.',
        ],
      },
      {
        heading: 'Che cosa ti sta dicendo la pendenza',
        body: [
          'Il numero della pendenza che lo strumento riporta è il tasso di variazione istantaneo della funzione in quel punto — il valore della derivata f′(x) lì. Una pendenza di 2 in x = 1 significa che la funzione sta salendo di 2 unità di y per unità di x in quell’istante; una pendenza di −0.5 significherebbe che sta scendendo dolcemente.',
          'Dove la pendenza legge 0, la tangente è orizzontale e hai trovato un punto stazionario — un minimo locale, un massimo locale o un pianoro. Su y = x² la pendenza zero si trova nel vertice (0, 0), il minimo globale. Controlla incrociando con i marcatori di minimo/massimo locale del pannello di analisi: i marcatori di estremo e i punti a pendenza zero dovrebbero coincidere.',
          'Per y = sin(x), trascina il punto tangente attraverso un intero periodo e osserva la pendenza tracciare la forma di cos(x): 1 in x = 0, 0 al picco π/2, −1 in x = π, 0 alla valle 3π/2. Stai osservando la funzione derivata campionata punto per punto — è l’idea alla base del grafico della derivata numerica che anche il pannello di analisi può disegnare.',
        ],
      },
      {
        heading: 'Rette tangenti su altre curve',
        body: [
          'Lo strumento funziona su qualsiasi curva liscia che puoi tracciare. Su y = sin(x), le tangenti ai picchi e alle valli sono orizzontali con pendenza 0, e agli attraversamenti dello zero la pendenza è ±1 — i punti più ripidi dell’onda. Su una cubica come y = x³ − 3x, puoi trovare i due punti stazionari in cui la tangente diventa piatta.',
          'Le pendenze ripide meritano un controllo di buon senso con lo zoom allontanato: una pendenza riportata di 50 sembra quasi verticale su una finestra standard, il che è corretto — la retta è davvero così ripida. Se la retta disegnata sembra sbagliata, ingrandisci per adattarla al vicinato del punto e si risolverà.',
          'Le rette tangenti sono anche il modo in cui linearizzi: vicino al punto di tangenza, la retta è una buona approssimazione della curva. Ingrandisci da vicino sul punto e la curva e la sua tangente diventano visivamente indistinguibili — questa “linearità locale” è l’intero motivo per cui le rette tangenti contano nel calcolo differenziale.',
        ],
      },
      {
        heading: 'Dove le tangenti si rompono',
        body: [
          'Lo strumento ha bisogno di un punto liscio. In un angolo acuto — il vertice di y = abs(x) in x = 0, o qualsiasi angolo di un grafico a tratti — non c’è una singola retta tangente, perché la curva arriva con una pendenza e riparte con un’altra. La risposta onesta lì è che la derivata non esiste, e nessuna tangente disegnata è quella giusta.',
          'Lo stesso vale alle discontinuità: un salto nel grafico non ha tangente nel punto del salto. E su un tratto di curva quasi verticale la tangente sarebbe verticale con pendenza indefinita — casi del genere si studiano meglio con la forma parametrica.',
          'Quando lo strumento si comporta in modo inatteso — il punto salta, o la pendenza sfarfalla — ingrandisci prima quel vicinato. Di solito la curva ha un angolo, una cuspide o un tratto quasi verticale lì, e il primo piano rivela esattamente perché una singola tangente non può esistere.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)'],
    keyTakeaways: [
      'Traccia y = f(x), apri il pannello di analisi e scegli lo strumento della retta tangente; fai clic su un punto della curva o trascinalo.',
      'La pendenza riportata è la derivata in quel punto — non serve alcuna formula nDeriv().',
      'Una pendenza di 0 significa una tangente orizzontale: un minimo locale, un massimo o un pianoro — controlla incrociando con i marcatori di minimo/massimo.',
      'Trascinare il punto lungo la curva mostra come cambia la derivata; su sin(x) traccia la forma di cos(x).',
      'Angoli, cuspidi e salti non hanno una singola retta tangente — la derivata non esiste lì.',
    ],
    images: [
      {
        src: '/images/learn/tangent-line-at-a-point/graph-1.png',
        alt: 'Grafici di y = x al quadrato e y = sin x sugli stessi assi, con una retta tangente disegnata su ciascuna curva.',
        caption: 'Entrambe le espressioni di prova tracciate insieme: la parabola y = x² e l’onda y = sin(x). Usa lo strumento tangente su entrambe le curve — nota come le tangenti della parabola si facciano più ripide lontano dal vertice mentre quelle dell’onda sinusoidale si appiattiscono a ogni picco e valle.',
      },
      {
        src: '/images/learn/tangent-line-at-a-point/graph-2.png',
        alt: 'Grafico della singola parabola y = x al quadrato con una retta tangente disegnata nel punto (1, 1).',
        caption: 'La prima espressione di prova da sola: y = x² con la sua tangente in x = 1. La tangente ha pendenza 2, che corrisponde alla derivata 2x valutata in x = 1.',
      },
    ],
    faqs: [
      {
        q: 'In che modo la pendenza tangente è legata alla derivata?',
        a: 'Sono lo stesso numero: la pendenza della retta tangente in x = a è la derivata f′(a). Lo strumento misura questa pendenza numericamente, quindi ottieni il valore della derivata nel punto senza derivare a mano.',
      },
      {
        q: 'Posso ottenere l’equazione della retta tangente, non solo la pendenza?',
        a: 'Sì — il pannello di analisi riporta la retta tangente stessa, da cui puoi leggere l’equazione in forma pendenza-intercetta. Per y = x² in x = 1, è y = 2x − 1.',
      },
      {
        q: 'Perché la tangente sembra sbagliata in un angolo acuto?',
        a: 'Un angolo ha due diverse pendenze unilaterali, quindi nessuna singola retta è tangente lì — la derivata non esiste in quel punto. Ingrandisci e vedrai la curva arrivare e ripartire con angoli diversi.',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/graph-piecewise-functions/',
      '/it/math-functions/cubic/',
      '/it/scientific-calculator/',
      '/it/math-functions/quadratic/',
    ],
  },

  {
    slug: 'function-transformations',
    title: 'Come trasformare le funzioni: traslazioni, dilatazioni e riflessioni su una calcolatrice grafica',
    description: 'Trasla, dilata e rifletti le funzioni: traccia la base, aggiungi i cursori h, k e a e osserva y = a·f(x − h) + k trasformarsi mentre trascini.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta',
        body: [
          'Trasformare una funzione significa cambiare il suo grafico in modo prevedibile: spostarlo a sinistra, a destra, in su o in giù; dilatarlo o comprimerlo; o rifletterlo. La formula maestra è y = a · f(b(x − h)) + k applicata a qualsiasi funzione base f. Sulla nostra calcolatrice il modo più veloce per impararle è con i cursori: digita la funzione base, poi digita la versione trasformata usando identificatori liberi come h, k e a — diventano automaticamente cursori trascinabili, e il grafico si trasforma dal vivo mentre trascini.',
          'Parti dalla base y = x² delle espressioni qui sotto. Aggiungi y = (x - 2)^2 e osserva la parabola scivolare di 2 unità a destra; aggiungi y = x^2 + 3 e scivola di 3 unità in su; aggiungi y = 2*x^2 e si restringe; aggiungi y = -x^2 e si capovolge. Ogni cambiamento isola una trasformazione, che è esattamente il modo in cui dovresti studiarle — una alla volta.',
          'La versione con cursore è ancora migliore per l’intuizione: digita (x - h)^2 con h come identificatore libero, trascina h da −5 a 5, e la parabola scivola orizzontalmente. La direzione a volte sorprende — (x − 2)² si sposta a destra, non a sinistra — e vederla muoversi dal vivo fissa la regola molto meglio che memorizzarla.',
        ],
      },
      {
        heading: 'Traslazioni: spostare il grafico con h e k',
        body: [
          'Le traslazioni orizzontali vengono dall’interno della funzione: y = f(x − h) sposta il grafico di h unità a destra, e y = f(x + h) lo sposta di h unità a sinistra. La parte controintuitiva è il segno — (x − 2)² è la parabola spostata a destra di 2, perché il valore che prima si verificava in x = 0 ora si verifica in x = 2. Trascina il cursore h su (x - h)^2 e conferma: h positivo sposta a destra.',
          'Le traslazioni verticali vengono dall’esterno: y = f(x) + k sposta il grafico in su di k unità, y = f(x) − k lo sposta in giù. Si comportano esattamente come ti aspetti — x^2 + 3 solleva il vertice da (0, 0) a (0, 3). Combina entrambe per y = (x - h)^2 + k e trascina h e k indipendentemente: il vertice atterra in (h, k), che è il modo più veloce per leggere qualsiasi parabola traslata.',
          'Un errore comune è collocare male la traslazione: (x − 2)² non è x² − 2, e x² − 4 sposta la parabola in giù di 4 piuttosto che a sinistra o a destra. Traccia insieme x^2 - 4 e (x - 2)^2 per vedere la differenza — una si muove verticalmente, l’altra orizzontalmente, e la distinzione è inconfondibile.',
        ],
      },
      {
        heading: 'Dilatazioni e compressioni: il moltiplicatore a',
        body: [
          'La dilatazione e la compressione verticali vengono dal moltiplicare l’intera funzione: y = a · f(x). Quando |a| > 1 il grafico si dilata verticalmente lontano dall’asse x — 2*x^2 è più stretta e più ripida di x². Quando 0 < |a| < 1 si comprime verso l’asse — 0.5*x^2 è più larga e più piatta. Le intersezioni con l’asse x non si muovono; solo i valori di y scalano.',
          'La dilatazione e la compressione orizzontali vengono dal moltiplicare dentro: y = f(bx). Qui l’effetto è invertito rispetto all’intuizione: y = (2*x)^2 comprime la parabola orizzontalmente (si semplifica in 4x², una dilatazione verticale di 4), mentre y = (0.5*x)^2 la dilata orizzontalmente. La regola è che sostituire x con bx scala le distanze orizzontali di 1/b.',
          'Usa un cursore per a in a*x^2 e trascina da 0.2 a 3 per sentire la scalatura verticale in modo continuo. Nota che il vertice non si muove mai — la scalatura verticale ruota attorno alle intersezioni con l’asse x. Poi prova a*(x - h)^2 + k con tutti e tre i cursori: ora controlli completamente posizione e forma della parabola, che è l’abilità generale alla base della lettura di qualsiasi parabola quadratica trasformata.',
        ],
      },
      {
        heading: 'Riflessioni: capovolgere il grafico',
        body: [
          'Una riflessione rispetto all’asse x viene dal negare l’intera funzione: y = −f(x) capovolge ogni valore di y, quindi -x^2 è la parabola capovolta con il suo massimo nell’origine. Una riflessione rispetto all’asse y viene dal negare dentro: y = f(−x) capovolge sinistra e destra — per x² sembra identica perché la parabola è simmetrica, quindi provala su una base asimmetrica come x³, dove (-x)^3 si specchia visibilmente.',
          'Le riflessioni si combinano con le altre trasformazioni senza interferenze: y = -(x - 2)^2 + 1 è la parabola spostata a destra di 2, capovolta e sollevata di 1 — vertice in (2, 1), che si apre verso il basso. Costruiscila una trasformazione alla volta con i cursori per osservare ogni passaggio atterrare.',
          'Gli errori di segno sono la trappola classica: −x² (negare dopo aver elevato al quadrato) è la riflessione, mentre (−x)² è uguale a x² e non fa nulla. La calcolatrice segue l’ordine standard delle operazioni, quindi -x^2 significa −(x²). Se la tua “riflessione” sembra invariata, controlla le parentesi.',
        ],
      },
      {
        heading: 'L’ordine conta: leggere y = a·f(b(x − h)) + k',
        body: [
          'Quando diverse trasformazioni si combinano, leggile dall’interno verso l’esterno. In y = 2*(x - 3)^2 + 1: il (x − 3) sposta a destra di 3, il 2 dilata verticalmente di 2, e il +1 sposta in su di 1. Lavora dalla x verso l’esterno: prima i cambiamenti orizzontali (traslazioni, poi scala orizzontale), poi i cambiamenti verticali (scala verticale, poi traslazione verticale).',
          'La forma fattorizzata conta per le trasformazioni orizzontali. y = (2*x - 6)^2 deve essere letta come (2*(x - 3))^2 — una compressione orizzontale di 2 e uno spostamento a destra di 3 — non uno spostamento di 6. Fattorizza sempre il moltiplicatore interno prima di leggere la traslazione; tracciare insieme le forme fattorizzata e non fattorizzata conferma che sono identiche.',
          'Come esercizio finale, prendi una qualsiasi base delle espressioni di prova e predici il grafico di una versione trasformata prima di digitarla: scegli la traslazione, la dilatazione e la riflessione, abbozza mentalmente, poi inseriscila e controlla. Quando la tua predizione corrisponde allo schermo tre volte di fila, hai davvero imparato le trasformazioni — non le hai memorizzate.',
        ],
      },
    ],
    tryExpressions: ['x^2', '(x - 2)^2', '2*x^2', '-x^2'],
    keyTakeaways: [
      'y = f(x − h) + k trasla il grafico: h lo sposta a destra (controintuitivamente), k lo sposta in su — il vertice di (x − h)² + k si trova in (h, k).',
      'y = a·f(x) scala verticalmente (|a| > 1 dilata, |a| < 1 comprime); y = f(bx) scala le distanze orizzontali di 1/b.',
      'y = −f(x) riflette rispetto all’asse x; y = f(−x) riflette rispetto all’asse y.',
      'Identificatori liberi come h, k e a diventano cursori trascinabili — trascinali per osservare ogni trasformazione dal vivo.',
      'Leggi le trasformazioni combinate dall’interno verso l’esterno, e fattorizza i moltiplicatori orizzontali prima di leggere la traslazione.',
    ],
    images: [
      {
        src: '/images/learn/function-transformations/graph-1.png',
        alt: 'Quattro parabole: y = x al quadrato, y = (x − 2) al quadrato spostata a destra, y = 2 x al quadrato ristretta, y = −x al quadrato capovolta.',
        caption: 'Tutte e quattro le espressioni di prova tracciate insieme: la parabola base y = x² accanto alle sue versioni spostata a destra, dilatata verticalmente e riflessa. Nota come ogni trasformazione cambi la forma o la posizione mantenendo il carattere parabolico.',
      },
      {
        src: '/images/learn/function-transformations/graph-2.png',
        alt: 'Grafico della singola parabola base y = x al quadrato con il suo vertice nell’origine.',
        caption: 'La prima espressione di prova da sola: la funzione base y = x², il punto di partenza per ogni trasformazione di questo articolo.',
      },
    ],
    faqs: [
      {
        q: 'Perché (x − 2)² si sposta a destra invece che a sinistra?',
        a: 'Perché il grafico si sposta in modo che ogni valore di y si verifichi dove l’espressione interna è uguale a ciò che era prima: (x − 2)² è zero in x = 2, dove x² era zero in x = 0 — l’intera forma si è spostata a destra di 2. Trascinare il cursore h su (x - h)^2 lo mostra dal vivo.',
      },
      {
        q: 'Qual è la differenza tra 2x² e (2x)²?',
        a: '2x² moltiplica l’output per 2 (una dilatazione verticale), mentre (2x)² eleva 2x al quadrato per dare 4x² — equivalente a una dilatazione verticale di 4, o a una compressione orizzontale di 2. Le parentesi decidono se il 2 scala l’input o l’output.',
      },
      {
        q: 'Le trasformazioni cambiano dominio e codominio?',
        a: 'Traslazioni e dilatazioni possono cambiare il codominio: x² ha codominio y ≥ 0, ma −x² + 3 ha codominio y ≤ 3. Le trasformazioni orizzontali non cambiano mai il codominio, e le traslazioni verticali non cambiano mai quali valori di x sono consentiti — il dominio di un polinomio resta tutti i numeri reali.',
      },
    ],
    related: [
      '/it/learn/graph-piecewise-functions/',
      '/it/learn/tangent-line-at-a-point/',
      '/it/math-functions/cubic/',
      '/it/math-functions/quadratic/',
      '/it/scientific-calculator/',
      '/it/learn/parametric-vs-cartesian/',
    ],
  },

  {
    slug: 'find-local-minimum-and-maximum',
    title: 'Come trovare i valori di minimo e massimo locale su una calcolatrice grafica',
    description: 'Trova minimi e massimi locali: traccia la funzione, usa lo strumento degli estremi del pannello di analisi e leggi le coordinate esatte.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: traccia, apri il pannello di analisi, scegli lo strumento degli estremi',
        body: [
          'Un massimo locale è il punto più alto di un grafico nel suo vicinato immediato — un picco. Un minimo locale è il punto più basso nel suo vicinato — una valle. Su questa calcolatrice grafica, il modo più veloce per trovarli è lo strumento degli estremi del pannello di analisi: digita la tua funzione (per esempio x^3 - 3*x), apri il pannello di analisi, scegli il marcatore di minimo/massimo locale e fai clic vicino al picco o alla valle. Un marcatore cade sul punto esatto e ne riporta le coordinate — per x^3 - 3*x vedrai un massimo locale in (-1, 2) e un minimo locale in (1, -2).',
          'È l’equivalente integrato delle funzioni di minimo e massimo su una calcolatrice portatile: su una TI-84 premeresti 2nd → TRACE → 3:minimum o 4:maximum e ti sposteresti verso ciascun punto; qui apri semplicemente il pannello di analisi, scegli lo strumento degli estremi, e il marcatore trova l’estremo per te una volta che fai clic nelle vicinanze. Il resto di questo articolo percorre l’intero flusso di lavoro, come leggere correttamente il risultato e come ricontrollarlo con la derivata.',
        ],
      },
      {
        heading: 'Passo passo in questa calcolatrice',
        body: [
          '1. Inserisci la funzione. Digita il membro destro in una nuova espressione cartesiana — per questa procedura usa x^3 - 3*x. Usa ^ per le potenze e * esplicito per la moltiplicazione. Il grafico si disegna immediatamente. 2. Inquadra il punto. Se il picco o la valle è fuori schermo, regola la finestra (allontana lo zoom o sposta la vista) finché riesci a vederlo. Il marcatore ha bisogno di un estremo visibile a cui agganciarsi. 3. Apri il pannello di analisi e scegli lo strumento di minimo/massimo locale (estremi). Fai clic sul grafico vicino al picco che vuoi. Il marcatore si aggancia al punto più alto vicino e mostra le sue coordinate x e y. 4. Ripeti per la valle. Per x^3 - 3*x dovresti leggere un massimo locale di y = 2 in x = -1 e un minimo locale di y = -2 in x = 1.',
          'Perché fare clic nelle vicinanze conta: lo strumento cerca verso l’esterno da dove fai clic e si blocca sul primo estremo che trova. Se un grafico ha diversi picchi, ingrandisci un po’ con lo zoom e fai clic vicino a quello che vuoi, altrimenti il marcatore potrebbe agganciarsi a un picco vicino invece che a quello voluto.',
        ],
      },
      {
        heading: 'Locale contro globale: leggi il marcatore correttamente',
        body: [
          'Un massimo locale è il punto più alto vicino a esso — non necessariamente il punto più alto dell’intero grafico. Lo strumento degli estremi riporta estremi locali, quindi leggi ogni marcatore tenendolo a mente. Per esempio, x^4 - 4*x^2 ha un massimo locale di 0 in x = 0, ma i suoi minimi locali sono -4 in x ≈ ±1.414, e il grafico scende fino a -4. Il minimo globale qui è -4, trovato nei due minimi locali — e un marcatore sul solo picco non te lo direbbe mai.',
          'Se ti interessa solo un intervallo chiuso, diciamo [-2, 2], ricorda che lo strumento non segnalerà gli estremi: il massimo globale su un intervallo chiuso può trovarsi in un estremo, dove non c’è alcun picco a cui il marcatore possa agganciarsi. Apri la tabella dei valori, leggi i valori di y agli estremi e confrontali con gli estremi segnati prima di dichiarare un vincitore globale.',
        ],
      },
      {
        heading: 'Il controllo con la derivata: tangenti orizzontali e cambi di segno',
        body: [
          'Ogni estremo locale interno si trova dove la retta tangente diventa piatta. Apri lo strumento della retta tangente del pannello di analisi, appoggia una tangente nel punto segnato, e vedrai una retta orizzontale — la derivata è zero lì. Per x^3 - 3*x la tangente in x = -1 e in x = 1 è perfettamente piatta, confermando entrambi i marcatori.',
          'Puoi anche tracciare la derivata stessa. Inserisci 3*x^2 - 3 (la derivata di x^3 - 3*x) come seconda espressione: è negativa tra x = -1 e x = 1 e positiva all’esterno, attraversando lo zero esattamente negli estremi segnati. Quel cambio di segno — da crescente a decrescente in un massimo, da decrescente a crescente in un minimo — è la firma matematica di un estremo locale, e vedere la derivata attraversare lo zero esattamente dove si trova il tuo marcatore è la conferma più forte disponibile.',
        ],
      },
      {
        heading: 'Quando il marcatore manca (e come rimediare)',
        body: [
          'Tre situazioni confondono lo strumento. Primo, un angolo acuto o una cuspide — pensa ad abs(x) in x = 0 — è un vero minimo locale, ma il marcatore potrebbe non agganciarvisi perché lo strumento cerca un picco liscio; la tabella dei valori lo risolve invece. Secondo, un tratto piatto: un segmento costante non ha un unico punto più alto, quindi non aspettarti alcun marcatore lì. Terzo, un problema di finestra: se l’estremo si trova fuori dalla finestra visibile, lo strumento non ha nulla da trovare — allontana lo zoom o sposta la vista finché il picco o la valle è sullo schermo, poi fai clic vicino a esso.',
          'Se due estremi si trovano vicini tra loro, ingrandisci con lo zoom prima di fare clic così che il marcatore si blocchi su quello voluto. E se un marcatore atterra in un punto inatteso, controlla i valori di y nella tabella dei valori in valori di x vicini; un rapido controllo numerico richiede secondi e scopre i clic sbagliati.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^4 - 4*x^2'],
    keyTakeaways: [
      'Un massimo locale è un picco e un minimo locale è una valle nel suo vicinato; lo strumento degli estremi del pannello di analisi li trova.',
      'Fai clic vicino al picco o alla valle — il marcatore si aggancia e riporta le coordinate x e y esatte.',
      'I marcatori riportano estremi locali; su un intervallo chiuso, confronta con i valori agli estremi per una risposta globale.',
      'Una tangente orizzontale e un cambio di segno della derivata confermano ogni vero estremo.',
      'Ingrandisci in modo che il punto sia visibile, e usa la tabella dei valori per angoli, cuspidi e tratti piatti.',
    ],
    images: [
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-1.png',
        alt: 'Grafici di x^3 - 3x e x^4 - 4x^2 su un piano cartesiano, ciascuno con picchi e valli visibili',
        caption: 'Le funzioni x^3 - 3x e x^4 - 4x^2 tracciate insieme. Nota i picchi e le valli di ciascuna curva — sono gli estremi locali che lo strumento marcatore del pannello di analisi individua.',
      },
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-2.png',
        alt: 'Grafico di x^3 - 3x che mostra un massimo locale in (-1, 2) e un minimo locale in (1, -2)',
        caption: 'x^3 - 3x da solo. Il massimo locale si trova in (-1, 2) e il minimo locale in (1, -2) — fai clic vicino a entrambi i punti con lo strumento degli estremi per segnarli.',
      },
    ],
    faqs: [
      {
        q: 'Qual è la differenza tra un massimo locale e un massimo globale?',
        a: 'Un massimo locale è il punto più alto nel suo vicinato; un massimo globale è il punto più alto ovunque sul dominio o sull’intervallo che ti interessa. Lo strumento degli estremi trova estremi locali. Per una risposta globale su un intervallo chiuso, controlla anche i valori di y agli estremi con la tabella dei valori.',
      },
      {
        q: 'Lo strumento dice che non c’è minimo, ma io vedo una valle. Perché?',
        a: 'Molto probabilmente la valle è fuori dalla finestra visibile — allontana lo zoom o sposta la vista finché è sullo schermo, poi fai clic vicino a essa. Se la valle è un angolo acuto (come il vertice di abs(x)), il marcatore potrebbe non agganciarvisi; usa invece la tabella dei valori.',
      },
      {
        q: 'Una funzione può avere un massimo locale e un minimo locale nello stesso valore di x?',
        a: 'No — un singolo punto non può essere sia un picco sia una valle. Ma valori diversi di x possono condividere lo stesso valore di y, come i due minimi di x^4 - 4*x^2, entrambi in y = -4.',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/tangent-line-at-a-point/',
      '/it/learn/graphing-inequalities/',
      '/it/math-functions/cubic/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'graph-inverse-functions',
    title: 'Come tracciare funzioni inverse su una calcolatrice grafica',
    description: 'Traccia una funzione, la sua inversa e la retta y = x: la simmetria di riflessione, il metodo scambia-e-risolvi e il test della retta orizzontale.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: rifletti il grafico rispetto alla retta y = x',
        body: [
          'L’inversa di una funzione la annulla: se una funzione trasforma 2 in 8, la sua inversa trasforma 8 di nuovo in 2. Graficamente, l’inversa è l’immagine speculare del grafico originale rispetto alla retta diagonale y = x. Quindi per tracciare un’inversa su questa calcolatrice, inserisci la funzione (diciamo x^3), inserisci x come seconda espressione per disegnare la retta specchio, e inserisci la formula inversa — qui cbrt(x) — come terza espressione. Vedrai due curve che sono perfette riflessioni l’una dell’altra rispetto alla diagonale.',
          'Per ottenere la formula inversa, scambia x e y e risolvi per y. Per y = x^3, lo scambio dà x = y^3, quindi y = cbrt(x) — inserisci cbrt(x). Per y = 2*x + 1, lo scambio dà x = 2*y + 1, quindi y = (x - 1)/2 — inserisci (x - 1)/2. La calcolatrice fa il grafico; tu fai la riga di algebra.',
        ],
      },
      {
        heading: 'Passo passo in questa calcolatrice',
        body: [
          '1. Inserisci la funzione originale come espressione cartesiana, per esempio x^3. 2. Inserisci x in un nuovo spazio di espressione. Questo disegna la retta y = x — lo specchio di cui il tuo occhio ha bisogno per giudicare la riflessione. 3. Inserisci la formula inversa: cbrt(x). Osserva le due curve: prendi un qualsiasi punto su x^3, come (2, 8), e controlla che (8, 2) si trovi su cbrt(x). Quello scambio di coordinate — (a, b) diventa (b, a) — è esattamente ciò che fa la riflessione rispetto a y = x.',
          'Per un esempio lineare, inserisci 2*x + 1, poi x, poi (x - 1)/2. Le due rette si incrociano sulla diagonale y = x e si specchiano l’una nell’altra rispetto a essa. Se non sembrano simmetriche, ricontrolla la tua algebra scambiata — la maggior parte degli errori nel tracciare inverse sono errori di algebra, non errori della calcolatrice.',
        ],
      },
      {
        heading: 'Quando una funzione non ha inversa: il test della retta orizzontale',
        body: [
          'Una funzione ha un’inversa solo se non ripete mai un valore di y: ogni retta orizzontale deve attraversare il suo grafico al massimo una volta. Inserisci x^2, poi inserisci 4 come un’altra espressione per disegnare la retta orizzontale y = 4 — attraversa la parabola due volte, in x = -2 e x = 2. Nessuna inversa esiste per tutto x^2, perché annullare 4 dovrebbe dare due risposte alla volta.',
          'La soluzione è una restrizione di dominio: tieni solo metà della parabola e diventa invertibile. Inserisci la metà ristretta come espressione parametrica — x = t, y = t^2 — con l’intervallo di t impostato su [0, 10], che disegna solo la metà destra. Poi inserisci sqrt(x) come espressione cartesiana. La mezza parabola e sqrt(x) si specchiano l’una nell’altra in modo pulito rispetto a y = x.',
        ],
      },
      {
        heading: 'Controllare il tuo lavoro con la tabella dei valori',
        body: [
          'Apri la tabella dei valori per entrambe le espressioni e confronta le colonne. Per x^3 e cbrt(x), la tabella mostra x^3 che trasforma 2 in 8 mentre cbrt(x) trasforma 8 in 2 — ogni tabella è l’altra con le colonne scambiate. Se le tue due tabelle non mostrano questo scambio, la formula che hai inserito non è l’inversa.',
          'Un secondo controllo è la composizione. Inserisci (cbrt(x))^3 come espressione di prova — è uguale a x, quindi il suo grafico dovrebbe giacere esattamente sopra la retta y = x che hai già disegnato. Se lo fa, la tua inversa è corretta.',
        ],
      },
      {
        heading: 'Insidie: domini, valori principali e lo scambio saltato',
        body: [
          'Tre errori compaiono ancora e ancora. Primo, dimenticare di scambiare: inserire la formula originale una seconda volta invece della versione risolta per y dà due copie della stessa curva, non una riflessione. Secondo, il dominio: sqrt(x) e log(x) sono indefiniti per x non positive in questa calcolatrice, quindi i loro grafici si fermano semplicemente lì — la metà mancante è il comportamento corretto, non un bug. Terzo, la trigonometria inversa: asin, acos e atan restituiscono solo valori principali — asin(0.5) è π/6, non ogni angolo con seno 0.5 — quindi l’inversa che tracci copre un singolo ramo.',
          'Abbina la vista di riflessione alla tabella dei valori ogni volta che il dominio o il codominio di una funzione è ristretto, e il grafico dirà sempre la verità.',
        ],
      },
    ],
    tryExpressions: ['x^3', 'cbrt(x)', 'x'],
    keyTakeaways: [
      'Un grafico inverso è l’immagine speculare dell’originale rispetto alla retta y = x.',
      'Scambia x e y, risolvi per y e inserisci quella formula — x^3 diventa cbrt(x).',
      'Inserisci x come sua espressione per disegnare la retta specchio e giudicare la simmetria.',
      'Una funzione che fallisce il test della retta orizzontale, come x^2, non ha un’inversa completa — restringi prima il dominio.',
      'Verifica con la tabella dei valori: le colonne di input e output dovrebbero essere scambiate.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-functions/graph-1.png',
        alt: 'Grafici di x^3, della sua inversa cbrt(x) e della retta diagonale y = x, simmetrici rispetto alla diagonale',
        caption: 'x^3, cbrt(x) e la retta y = x tracciati insieme. Nota come le due curve si specchino l’una nell’altra rispetto alla diagonale — l’aspetto caratteristico di una funzione e della sua inversa.',
      },
      {
        src: '/images/learn/graph-inverse-functions/graph-2.png',
        alt: 'Grafico di x^3, una curva cubica strettamente crescente che passa per l’origine',
        caption: 'x^3 da solo. Poiché supera il test della retta orizzontale, ha un’inversa completa — la riflessione che vedi quando si aggiunge cbrt(x).',
      },
    ],
    faqs: [
      {
        q: 'Devo tracciare anche la retta y = x?',
        a: 'Non strettamente — l’inversa si traccia bene anche senza di essa. Ma la diagonale rende la riflessione visibile a colpo d’occhio e aiuta a scoprire errori di algebra nella formula scambiata.',
      },
      {
        q: 'Perché il mio grafico inverso sembra solo metà di una curva?',
        a: 'Restrizioni di dominio. sqrt(x) e log(x) sono indefiniti per x non positive, quindi i loro grafici si fermano all’asse y. Quella metà mancante è il grafico corretto, non un errore.',
      },
      {
        q: 'Posso tracciare l’inversa di x^2?',
        a: 'Non tutta — x^2 fallisce il test della retta orizzontale, quindi non esiste una singola inversa. Restringi prima il dominio: inserisci la metà destra come espressione parametrica x = t, y = t^2 con intervallo di t [0, 10], e traccia la sua inversa sqrt(x).',
      },
    ],
    related: [
      '/it/learn/function-transformations/',
      '/it/learn/what-is-a-function/',
      '/it/learn/graphing-inequalities/',
      '/it/learn/graph-piecewise-functions/',
      '/it/math-functions/cubic/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'find-intersection-of-two-graphs',
    title: 'Come trovare l’intersezione di due grafici su una calcolatrice grafica',
    description: 'Risolvi le equazioni graficamente: traccia f(x) e g(x), usa i marcatori di intersezione nel pannello di analisi e leggi le soluzioni.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: i punti di intersezione sono soluzioni grafiche',
        body: [
          'Dove due grafici si incrociano, entrambe le funzioni condividono la stessa x e la stessa y — quindi ogni punto di intersezione è una soluzione dell’equazione f(x) = g(x). Su questa calcolatrice: inserisci entrambe le funzioni come espressioni separate (per esempio x^2 e -x + 3), apri il pannello di analisi, scegli lo strumento di intersezione e fai clic vicino all’incrocio. Un marcatore riporta le coordinate. Qui troverai due intersezioni: circa (1.303, 1.697) e (-2.303, 5.303).',
          'Ogni punto segnato è una soluzione completa: inserisci x ≈ 1.303 in entrambe le formule e ottieni y ≈ 1.697. Se ti servono solo i valori di x — l’obiettivo usuale quando si risolve un’equazione — leggi la coordinata x del marcatore e ignora la y.',
        ],
      },
      {
        heading: 'Passo passo in questa calcolatrice',
        body: [
          '1. Inserisci ciascun membro come sua espressione: x^2 in uno spazio, -x + 3 nel successivo. Entrambi i grafici si disegnano in colori diversi. 2. Inquadra entrambi gli incroci. Sposta la vista o ingrandisci finché ogni intersezione è visibile; il marcatore può agganciarsi solo a ciò che è sullo schermo. 3. Apri il pannello di analisi e scegli lo strumento di intersezione. Fai clic vicino al primo incrocio — il marcatore si blocca e mostra le coordinate. Ripeti vicino al secondo. 4. Registra i risultati: (≈1.303, 1.697) e (≈-2.303, 5.303).',
          'Se i grafici si incrociano più di due volte, lavorali uno alla volta, facendo clic vicino a ciascuno. Ingrandisci con lo zoom sulle regioni affollate così che il marcatore afferri l’incrocio voluto piuttosto che il suo vicino.',
        ],
      },
      {
        heading: 'Risolvere le equazioni in modo grafico',
        body: [
          'Qualsiasi equazione in una variabile può essere risolta in questo modo: metti il membro sinistro in uno spazio di espressione e il membro destro in un altro, poi intersecali. Per risolvere 2*x + 1 = 8, inserisci 2*x + 1 e inserisci 8 (un’espressione costante disegna una retta orizzontale). La singola intersezione si trova in (3.5, 8) — e x = 3.5 è la soluzione, poiché 2(3.5) + 1 = 8.',
          'Questa impostazione è il modo onesto di usare una calcolatrice grafica come risolutore di equazioni: non stai digitando l’equazione in una casella di risoluzione, stai trovando dove due grafici si incontrano. Conferma con la tabella dei valori: in x = 3.5 entrambe le espressioni leggono 8.',
        ],
      },
      {
        heading: 'Leggere i casi difficili: tocchi, mancate e grafici extra',
        body: [
          'Non ogni coppia di grafici si comporta in modo ordinato. I grafici tangenti si toccano in un punto senza attraversarsi — lo strumento di intersezione lo segna comunque, e conta ancora come soluzione (una radice ripetuta, come x^2 che incontra y = 0 nell’origine). Le rette parallele non si incontrano mai: non compare alcun marcatore, il che riporta correttamente nessuna soluzione. E se due grafici coincidono ovunque, ogni punto è un’intersezione — infinite soluzioni.',
          'Con tre o più grafici sullo schermo, lo strumento interseca le coppie: fai clic vicino all’incrocio delle due curve che intendi. Se il marcatore continua ad afferrare la coppia sbagliata, nascondi temporaneamente le espressioni extra e lavora solo con le due che ti servono.',
        ],
      },
      {
        heading: 'Ottenere coordinate accurate ogni volta',
        body: [
          'Il marcatore è un metodo numerico, quindi dagli buone condizioni. Primo, ingrandisci con lo zoom: un marcatore collocato su una finestra ampia è approssimativo, mentre ingrandire da vicino sull’incrocio prima di fare clic rende più precise le coordinate riportate. Secondo, controlla con l’algebra o la tabella dei valori quando la precisione conta — le intersezioni esatte di x^2 e -x + 3 vengono dal risolvere x^2 + x - 3 = 0, che dà x = (-1 ± √13)/2, cioè x ≈ 1.303 e x ≈ -2.303.',
          'Terzo, osserva la finestra: le intersezioni fuori dalla finestra visibile non vengono mai trovate, quindi un risultato di “nessuna intersezione” su una vista ingrandita può significare solo che l’incrocio è fuori schermo. Allontana lo zoom, sposta la vista e riprova prima di concludere che i grafici non si incontrano mai.',
        ],
      },
    ],
    tryExpressions: ['x^2', '-x + 3', '8'],
    keyTakeaways: [
      'Un punto di intersezione soddisfa entrambe le funzioni alla volta — è una soluzione grafica di f(x) = g(x).',
      'Inserisci entrambi i membri separatamente, apri il pannello di analisi, scegli lo strumento di intersezione e fai clic vicino all’incrocio.',
      'Per risolvere un’equazione in una variabile, traccia ciascun membro e intersecali; la coordinata x è la soluzione.',
      'Un tocco conta ancora come soluzione (radice ripetuta); nessun marcatore significa nessuna soluzione.',
      'Ingrandisci con lo zoom per l’accuratezza, e verifica con la tabella dei valori o l’algebra quando la precisione conta.',
    ],
    images: [
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-1.png',
        alt: 'Grafici di x^2, -x + 3 e della retta orizzontale y = 8 su un piano cartesiano',
        caption: 'x^2, -x + 3 e la retta y = 8 tracciati insieme. La parabola e la retta inclinata si incrociano due volte — ogni incrocio è una soluzione di x^2 = -x + 3.',
      },
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-2.png',
        alt: 'Grafico della parabola x^2 che si apre verso l’alto con il suo vertice nell’origine',
        caption: 'x^2 da solo. Aggiungere una seconda espressione, come -x + 3, trasforma l’immagine in un risolutore grafico di equazioni.',
      },
    ],
    faqs: [
      {
        q: 'Che succede se i grafici si intersecano più di una volta?',
        a: 'Segnali uno alla volta: fai clic vicino a ciascun incrocio separatamente e registra le coordinate di ciascun marcatore. Ingrandisci con lo zoom sulle regioni affollate così che il marcatore si blocchi sull’incrocio voluto.',
      },
      {
        q: 'Lo strumento non ha trovato nulla, ma i grafici si incrociano chiaramente. Perché?',
        a: 'L’incrocio è probabilmente fuori dalla finestra visibile. Allontana lo zoom o sposta la vista finché l’intersezione è sullo schermo, poi fai clic vicino a essa.',
      },
      {
        q: 'Il valore di y dell’intersezione è mai utile, o solo la x?',
        a: 'Per la pura risoluzione di equazioni, la coordinata x è la soluzione. Il valore di y conta quando entrambe le coordinate hanno significato — per esempio, il punto di pareggio in cui un grafico dei costi incontra un grafico dei ricavi.',
      },
    ],
    related: [
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/graphing-inequalities/',
      '/it/learn/parametric-vs-cartesian/',
      '/it/math-functions/quadratic/',
      '/it/graphing-calculator/',
    ],
  },

{
    slug: 'increasing-and-decreasing-intervals',
    title: 'Come trovare gli intervalli di crescenza e decrescenza su una calcolatrice grafica',
    description: 'Trova dove una funzione sale e scende: usa il grafico della derivata e i marcatori di estremo per dividere il dominio in intervalli.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: trova gli estremi, poi leggi tra di essi',
        body: [
          'Una funzione è crescente su un intervallo quando il suo grafico sale da sinistra a destra, e decrescente quando scende. Il modo più rapido per trovare quegli intervalli su questa calcolatrice: segna gli estremi locali (picchi e valli) con lo strumento degli estremi del pannello di analisi — sono i punti di confine dove la salita si trasforma in discesa e viceversa. Per x^3 - 3*x i marcatori cadono in x = -1 (massimo) e x = 1 (minimo), il che divide la retta numerica in tre parti: crescente su (-∞, -1), decrescente su (-1, 1) e crescente su (1, ∞).',
          'Questo è l’intero metodo in una frase: gli estremi sono i recinti, e gli intervalli tra di essi sono i campi. Leggi se il grafico sale o scende dentro ogni campo, e hai la risposta.',
        ],
      },
      {
        heading: 'Passo passo in questa calcolatrice',
        body: [
          '1. Inserisci la funzione, per esempio x^3 - 3*x. 2. Apri il pannello di analisi, scegli lo strumento degli estremi e segna ogni massimo e minimo locale in vista. Annota le loro coordinate x: -1 e 1. 3. Elenca le coordinate x in ordine e leggi il grafico tra due consecutive. Tra -1 e 1 la curva scende, quindi la funzione è decrescente su (-1, 1); fuori di esse sale, quindi è crescente su (-∞, -1) e (1, ∞).',
          'Scrivi gli intervalli con estremi aperti in corrispondenza degli estremi — (-1, 1), non [-1, 1] — perché nel punto esatto del picco o della valle la funzione non è momentaneamente né crescente né decrescente. Quella convenzione degli intervalli aperti è ciò che i libri di testo e gli esami si aspettano.',
        ],
      },
      {
        heading: 'Conferma con il grafico della derivata',
        body: [
          'Un grafico che sale ha una pendenza positiva e un grafico che scende una negativa, quindi il segno della derivata è un secondo testimone indipendente. Inserisci 3*x^2 - 3 — la derivata di x^3 - 3*x — come seconda espressione. Dove questa curva sta sopra l’asse x, la funzione originale è crescente; dove sta sotto, l’originale è decrescente. La vedrai positiva fuori da [-1, 1] e negativa dentro, esattamente in accordo con gli intervalli trovati dagli estremi.',
          'In alternativa, usa il grafico numerico della derivata del pannello di analisi, che disegna la derivata senza che tu digiti la formula. In ogni caso, la derivata attraversa lo zero esattamente in corrispondenza degli estremi segnati — da salita a discesa in un massimo, da discesa a salita in un minimo — legando insieme le due viste.',
        ],
      },
      {
        heading: 'Un controllo numerico di buon senso con la tabella dei valori',
        body: [
          'Apri la tabella dei valori e leggi la colonna delle y. Prendi due valori di x dentro (-1, 1), per esempio 0 e 0.5: y va da 0 a -1.375, scende — decrescente, confermato. Prendi 2 e 3, entrambi a destra di 1: y va da 2 a 18, sale — crescente, confermato.',
          'La tabella è anche la tua riserva quando il grafico è ambiguo: per una funzione che oscilla molte volte, i marcatori degli estremi danno i confini e la tabella conferma la direzione dentro ciascuno. Due valori di x per intervallo bastano per un controllo di buon senso.',
        ],
      },
      {
        heading: 'Casi limite: tratti piatti, punti angolosi e funzioni monotone',
        body: [
          'I tratti costanti non sono né crescenti né decrescenti — il grafico della derivata sta sullo zero lì, e lo strumento degli estremi non trova alcun marcatore, che è la risposta corretta. Un punto angoloso, come il vertice di abs(x), può comunque separare un intervallo decrescente da uno crescente anche se non esiste un picco liscio; la tabella dei valori risolve la direzione su ciascun lato.',
          'Alcune funzioni non cambiano mai direzione. x^3 è crescente ovunque — su (-∞, ∞) — e -x^3 è decrescente ovunque. Se lo strumento degli estremi non trova nulla su tutto il grafico visibile, controlla la derivata: una derivata che non cambia mai segno significa un unico intervallo che copre l’intero dominio.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', '3*x^2 - 3'],
    keyTakeaways: [
      'Gli estremi sono i punti di confine: gli intervalli crescenti e decrescenti stanno tra di essi.',
      'Segna tutti gli estremi locali, ordina le loro coordinate x e leggi la direzione del grafico in ogni spazio tra essi.',
      'Una derivata positiva significa crescente, una derivata negativa significa decrescente — traccia la derivata per confermare.',
      'Scrivi gli intervalli con estremi aperti in corrispondenza degli estremi: (-1, 1), non [-1, 1].',
      'I tratti piatti non sono né crescenti né decrescenti; i punti angolosi possono comunque dividere gli intervalli — controlla con la tabella dei valori.',
    ],
    images: [
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-1.png',
        alt: 'Grafici di x^3 - 3x e della sua derivata 3x^2 - 3 su un piano cartesiano',
        caption:
          'x^3 - 3x con la sua derivata 3x^2 - 3 tracciate insieme. Nota che la derivata sta sopra l’asse x esattamente dove la cubica sale, e sotto di esso dove la cubica scende.',
      },
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-2.png',
        alt: 'Grafico di x^3 - 3x che sale, scende tra x = -1 e x = 1, poi sale di nuovo',
        caption:
          'x^3 - 3x da sola. Il picco in x = -1 e la valle in x = 1 dividono il grafico in intervalli crescenti e decrescenti.',
      },
    ],
    faqs: [
      {
        q: 'Gli estremi degli intervalli devono essere aperti o chiusi in corrispondenza degli estremi?',
        a: 'Aperti. Nel punto esatto del picco o della valle la funzione non è momentaneamente né crescente né decrescente, quindi la convenzione standard scrive (-1, 1) invece di [-1, 1].',
      },
      {
        q: 'Cosa succede se la derivata è zero su un intero intervallo?',
        a: 'Allora la funzione è costante lì — né crescente né decrescente. Il grafico della derivata starà sull’asse x per tutto quel tratto.',
      },
      {
        q: 'Posso trovare questi intervalli senza il calcolo differenziale?',
        a: 'Sì. I marcatori degli estremi più la tabella dei valori bastano: i marcatori danno i valori di x di confine e la tabella conferma se i valori di y salgono o scendono tra di essi. Il grafico della derivata è una conferma, non un requisito.',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/learn/find-local-minimum-and-maximum/',
      '/it/learn/tangent-line-at-a-point/',
      '/it/learn/graphing-inequalities/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'end-behavior-of-polynomial-graphs',
    title: 'Comportamento agli estremi dei grafici polinomiali: come determinarlo su una calcolatrice grafica',
    description: 'Prevedi dove vanno le estremità di un polinomio con il test del coefficiente direttore, poi conferma con una vista allontanata del grafico.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: il termine direttore decide entrambe le estremità',
        body: [
          'Il comportamento agli estremi è dove le due estremità di un grafico si dirigono mentre x → -∞ e x → +∞. Per un polinomio contano solo due cose: se il grado è dispari o pari, e se il coefficiente direttore è positivo o negativo. Le quattro combinazioni coprono tutto: grado dispari con coefficiente direttore positivo scende a sinistra e sale a destra; dispari con coefficiente negativo fa l’opposto; grado pari con coefficiente positivo sale a entrambe le estremità; pari con coefficiente negativo scende a entrambe le estremità.',
          'Quindi per x^3 - 2*x (grado dispari, coefficiente direttore positivo) la risposta è giù a sinistra, su a destra — prima ancora di toccare la calcolatrice. Il compito della calcolatrice è confermare la previsione, non sostituirla.',
        ],
      },
      {
        heading: 'Passo passo in questa calcolatrice',
        body: [
          '1. Inserisci il polinomio, per esempio x^3 - 2*x — grado dispari, coefficiente direttore positivo. 2. Allontana lo zoom: allarga la finestra su entrambi gli assi finché le oscillazioni centrali si restringono e le estremità dominano l’immagine. Vedrai l’estremità sinistra tuffarsi giù e l’estremità destra salire — giù a sinistra, su a destra, esattamente come prevede il test. 3. Ora inserisci -x^4 + 3*x^2 — grado pari, coefficiente direttore negativo. Con lo zoom allontanato, entrambe le estremità precipitano verso il basso. 4. Prevedi prima di guardare: pronuncia le due direzioni ad alta voce, poi allontana lo zoom per confermare. Quell’abitudine trasforma la calcolatrice da un libro delle risposte in un’insegnante.',
          'Usa le impostazioni di finestra e zoom deliberatamente qui: una finestra predefinita è dimensionata per il centro del grafico, non per le estremità, e giudicare il comportamento agli estremi senza allontanare lo zoom è l’errore più comune in assoluto.',
        ],
      },
      {
        heading: 'Perché conta solo il termine di grado più alto',
        body: [
          'Lontano dall’origine, il termine di grado più alto schiaccia tutto il resto. Prendi x^3 - 2*x in x = 100: x^3 vale 1.000.000 mentre -2*x è solo -200 — il -200 sposta appena il totale. In x = -100, x^3 vale -1.000.000 e domina di nuovo. Quindi per |x| grande il grafico si comporta come il solo termine direttore: x^3 si tuffa a sinistra e sale a destra, e -x^4 si tuffa da entrambi i lati.',
          'Questo è anche il motivo per cui i termini centrali possono essere ignorati per le estremità ma non per il centro: -x^4 + 3*x^2 oscilla vicino all’origine a causa del termine 3*x^2, eppure entrambe le estremità cadono comunque, perché -x^4 vince il tiro alla fune su larga scala.',
        ],
      },
      {
        heading: 'Confermare il comportamento agli estremi con la tabella dei valori',
        body: [
          'La tabella dei valori dà una conferma numerica contro cui nessuna immagine può discutere. Aprila per x^3 - 2*x e guarda |x| grandi: in x = 100, y ≈ 999.800; in x = -100, y ≈ -999.800 — giù a sinistra, su a destra. Per -x^4 + 3*x^2: in x = 100 e in x = -100, y ≈ -99.970.000 da entrambi i lati — giù, giù.',
          'Controlla anche una seconda coppia di valori di x più grandi: se i valori di y continuano a crescere nella stessa direzione, le estremità sono sistemate. La tabella è particolarmente utile quando il grafico è troppo ripido per essere letto comodamente con lo zoom allontanato.',
        ],
      },
      {
        heading: 'Errori da evitare',
        body: [
          'Primo, la finestra troppo piccola: in una finestra predefinita le estremità di un polinomio possono sembrare piatte o venire tagliate, e x^3 - 2*x può persino sembrare livellarsi. Allontana sempre lo zoom prima di giudicare le estremità. Secondo, il termine “direttore” sbagliato: il termine direttore è quello di grado più alto, non il primo scritto — in -x^4 + 3*x^2 è -x^4, e in x^2 - 3*x^5 è -3*x^5, che è di grado dispari con coefficiente negativo, quindi su a sinistra e giù a destra.',
          'Terzo, non confondere le estremità con le intercette: il test del coefficiente direttore non dice nulla su dove il grafico attraversa gli assi. Zeri e intercette sono una domanda diversa per uno strumento diverso — i marcatori delle radici nel pannello di analisi.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 2*x', '-x^4 + 3*x^2'],
    keyTakeaways: [
      'Il comportamento agli estremi è dove si dirige il grafico mentre x → ±∞; la parità del grado più il segno del coefficiente direttore lo decidono.',
      'Dispari/positivo: giù a sinistra, su a destra. Dispari/negativo: su a sinistra, giù a destra. Pari/positivo: su-su. Pari/negativo: giù-giù.',
      'Allontana lo zoom finché le estremità dominano prima di giudicare — una finestra predefinita inganna.',
      'Il termine di grado più alto domina per |x| grande; i termini centrali modellano solo il centro del grafico.',
      'Conferma numericamente con la tabella dei valori per x grandi, positivi e negativi.',
    ],
    images: [
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-1.png',
        alt: 'Grafici allontanati di x^3 - 2x e -x^4 + 3x^2 che mostrano i loro comportamenti agli estremi opposti',
        caption:
          'x^3 - 2x e -x^4 + 3x^2 tracciati insieme, con lo zoom allontanato. Nota che la cubica si tuffa a sinistra e sale a destra mentre la quartica cade a entrambe le estremità — il test del coefficiente direttore in azione.',
      },
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-2.png',
        alt: 'Grafico allontanato di x^3 - 2x con l’estremità sinistra che cade e l’estremità destra che sale',
        caption:
          'x^3 - 2x da sola, con lo zoom allontanato. Le oscillazioni centrali si restringono e le estremità prendono il sopravvento: giù a sinistra, su a destra.',
      },
    ],
    faqs: [
      {
        q: 'Il comportamento agli estremi mi dice l’intercetta y o gli zeri?',
        a: 'No — il comportamento agli estremi descrive solo l’estrema sinistra e l’estrema destra del grafico. Usa i marcatori delle radici del pannello di analisi per trovare zeri e intercette.',
      },
      {
        q: 'Perché le estremità del mio polinomio sembrano piatte sullo schermo?',
        a: 'La finestra è troppo piccola. Allarga la finestra su entrambi gli assi (allontana lo zoom) finché le estremità dominano l’immagine; una finestra predefinita è dimensionata per il centro del grafico, non per le sue estremità.',
      },
      {
        q: 'Qual è il coefficiente direttore di x^2 - 3*x^5?',
        a: '-3. Il termine direttore è il termine di grado più alto, -3*x^5, non il primo termine scritto. È di grado dispari con coefficiente negativo, quindi il grafico sale a sinistra e scende a destra.',
      },
    ],
    related: [
      '/it/learn/find-local-minimum-and-maximum/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/parametric-vs-cartesian/',
      '/it/math-functions/quadratic/',
      '/it/math-functions/cubic/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'graph-3d-functions',
    title: 'Come tracciare funzioni 3D su una calcolatrice grafica online',
    description:
      'Traccia funzioni 3D online: digita z = f(x, y), ruota la vista ed esplora superfici come paraboloidi e selle direttamente nel browser.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve: apri il grafico 3D e digita z',
        body: [
          'Per tracciare una funzione 3D, apri il grafico 3D in /it/3d/, fai clic sulla riga di inserimento dell’espressione e digita un’espressione in z come (x^2 + y^2)/10. La superficie appare immediatamente: per (x^2 + y^2)/10 ottieni un paraboloide a forma di ciotola che si apre verso l’alto. (L’ho scalata di 10 perché il tracciatore disegna meglio le superfici ripide quando restano vicino al centro del suo intervallo z; la forma è lo stesso paraboloide.) Poi trascina la superficie per ruotare la vista e scorri o pizzica per ingrandire e rimpicciolire.',
          'Questo è l’intero flusso di lavoro. Tutto il resto in questa pagina riguarda la lettura di ciò che vedi: ruotare la vista per capire la forma, ingrandire per ispezionare una regione e collegare la superficie ai grafici 2D che conosci già. Se sai digitare x^2 nella calcolatrice 2D, conosci già la sintassi per quella 3D.',
        ],
      },
      {
        heading: 'Digitare un’espressione 3D: la stessa sintassi, più y',
        body: [
          'Un’espressione 3D è una formula per z in termini di x e y, scritta esattamente come scriveresti un’espressione 2D, solo con y in più. Usa ^ per le potenze e scrivi sempre la moltiplicazione in modo esplicito: digita (x^2 + y^2)/10, 2*x*y o sin(x)*cos(y), mai 2xy o x2. Vale la stessa libreria di funzioni: sin, cos, tan, exp, log, sqrt, abs e le costanti pi ed e funzionano tutte dentro un’espressione in z.',
          'Fai attenzione al dominio, perché parti di una superficie possono legittimamente mancare. L’espressione sqrt(9 - x^2 - y^2) descrive la metà superiore di una sfera di raggio 3, ma è indefinita ovunque x^2 + y^2 sia maggiore di 9, quindi quelle parti della superficie semplicemente non sono disegnate. Una zona vuota su una superficie è di solito un problema di dominio, non un bug: la calcolatrice si rifiuta di tracciare punti dove la formula non ha valore.',
        ],
      },
      {
        heading: 'Ruotare e leggere la superficie',
        body: [
          'Una superficie può sembrare confusa dall’angolazione predefinita, quindi ruotala. Trascina la vista di lato e guarda dritto il paraboloide z = (x^2 + y^2)/10: di lato sembra la familiare parabola z = x^2/10. Non è una coincidenza. Tagliare una superficie con un piano verticale (qui, fissando y = 0) lascia una curva 2D, e quella curva è esattamente il tipo di grafico che sai già leggere. La rotazione è il modo per andare a caccia di queste sezioni trasversali.',
          'Ora traccia z = x^2 - y^2 e ruotala. Lungo l’asse x la superficie si incurva verso l’alto come una parabola, ma lungo l’asse y si incurva verso il basso come una parabola rovesciata. Il punto nell’origine è un punto di sella: un minimo in una direzione e un massimo nell’altra. Nessuna vista 2D di questa superficie racconta tutta la storia, ed è per questo che il grafico 3D vale la pena: la rotazione rivela una struttura che un singolo angolo fisso nasconde.',
        ],
      },
      {
        heading: 'Esplorare i parametri con i cursori',
        body: [
          'Gli identificatori liberi come a, b, h e k diventano automaticamente variabili con cursore che puoi trascinare. Nella pagina 3D questo è un modo potente per esplorare famiglie di superfici. Inserisci z = a*x^2 + b*y^2 e trascina i cursori: con a e b entrambi positivi vedi un paraboloide, e nel momento in cui uno dei due diventa negativo la superficie si trasforma in una sella. Stai guardando l’algebra trasformarsi in geometria in tempo reale.',
          'I cursori gestiscono anche gli spostamenti. L’espressione z = (x - h)^2 + y^2 è il paraboloide con il suo punto più basso spostato in x = h, e trascinando h fai scivolare l’intera ciotola a sinistra e a destra. È la stessa idea di spostamento che forse conosci dalle parabole 2D, ora applicata a una superficie. Cambia un parametro alla volta, ruota la vista e pronuncia ad alta voce ciò che è cambiato: quell’abitudine costruisce il collegamento tra formule e forme.',
        ],
      },
      {
        heading: 'Tre esercizi per costruire l’intuizione 3D',
        body: [
          'Primo, traccia z = (x^2 + y^2)/10, ruota fino a una vista laterale e conferma che la silhouette è la parabola z = x^2/10, l’analogo 2D elencato qui sotto tra le espressioni da provare. Poi guarda dritto dall’alto: la superficie è perfettamente circolare, simmetrica in ogni direzione. Secondo, traccia z = x^2 - y^2 e trova la sella nell’origine ruotando finché riesci a vedere la curva verso l’alto in un senso e la curva verso il basso nell’altro.',
          'Terzo, traccia z = sin(x)*cos(y) e allontana lo zoom. Vedrai uno schema ripetuto di colline e valli, la versione 3D dell’onda sinusoidale che conosci dal 2D. Nota come ciascuno di questi esercizi si muove tra una curva 2D e la sua controparte 3D: da paraboloide a parabola, da sella a due parabole opposte, da superficie ondulata a onda sinusoidale. Quel collegamento 2D-3D è la vera abilità che il grafico 3D insegna.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)', 'x^2 - 2*x'],
    keyTakeaways: [
      'Il grafico 3D traccia superfici z = f(x, y): digita l’espressione, trascina per ruotare, scorri per ingrandire.',
      'Usa ^ per le potenze e scrivi la moltiplicazione in modo esplicito, per esempio 2*x*y; la libreria di funzioni 2D funziona anche in 3D.',
      'Le zone vuote su una superficie significano che l’espressione è indefinita lì, per esempio la radice quadrata di un numero negativo.',
      'Gli identificatori liberi come a, b e h diventano cursori trascinabili, così puoi trasformare un paraboloide in una sella.',
      'Ruota fino a una vista laterale per leggere una superficie come le sue sezioni trasversali 2D, che sai già interpretare.',
    ],
    images: [
      {
        src: '/images/learn/graph-3d-functions/graph-1.png',
        alt: 'Superficie 3D di z = (x^2 + y^2)/10, un paraboloide che si apre verso l’alto, vista da un angolo',
        caption:
          'La superficie z = (x^2 + y^2)/10: un paraboloide che si apre verso l’alto, scalato in modo che rientri nell’intervallo z del tracciatore. Trascina per ruotare la vista e scorri per ingrandire sul punto più basso.',
      },
      {
        src: '/images/learn/graph-3d-functions/graph-2.png',
        alt: 'Superficie 3D di z = x^2 - y^2, una sella che si incurva verso l’alto lungo x e verso il basso lungo y',
        caption:
          'La superficie z = x^2 - y^2: una sella. Si incurva verso l’alto lungo l’asse x e verso il basso lungo l’asse y, con un punto di sella nell’origine.',
      },
    ],
    faqs: [
      {
        q: 'Perché la mia superficie 3D ha zone mancanti?',
        a: 'L’espressione è indefinita in quelle regioni, quindi lì non viene disegnato nulla. Per esempio, sqrt(9 - x^2 - y^2) non ha valori dove x^2 + y^2 supera 9, il che lascia la superficie come una mezza sfera. Ruota la vista per controllare se la zona mancante corrisponde al dominio che ti aspetti.',
      },
      {
        q: 'Il grafico 3D può trovare minimi, massimi o integrali?',
        a: 'No. Il grafico 3D copre l’inserimento di un’espressione in z, la rotazione della vista e lo zoom. Gli strumenti di analisi (radici, estremi, rette tangenti, ombreggiatura degli integrali) appartengono alla calcolatrice 2D. Per il 3D, leggi le forme visivamente: ruota fino a una vista laterale e interpreta la sezione trasversale.',
      },
      {
        q: 'Come è collegata una superficie 3D ai grafici 2D che conosco già?',
        a: 'Fissare una variabile trasforma una superficie in una curva 2D. Ponendo y = 0 in z = (x^2 + y^2)/10 resta z = x^2/10, una parabola ordinaria, ed è per questo che ruotare un paraboloide fino a una vista laterale mostra una silhouette a parabola.',
      },
    ],
    related: [
      '/it/3d/',
      '/it/graphing-calculator/',
      '/it/learn/function-transformations/',
      '/it/learn/parametric-vs-cartesian/',
      '/it/learn/graph-polar-equations/',
      '/it/examples/lissajous-curve/',
      '/it/math-functions/quadratic/',
    ],
  },

  {
    slug: 'holes-in-rational-functions',
    title: 'Come trovare i buchi nelle funzioni razionali (calcolatrice grafica)',
    description: 'Trova i buchi nelle funzioni razionali: fattorizza, semplifica e lascia che la tabella dei valori riveli il punto indefinito sul grafico.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve: il grafico mente, la tabella dice la verità',
        body: [
          'Un buco in una funzione razionale è un singolo punto mancante dove un fattore si è cancellato sia dal numeratore sia dal denominatore. Inserisci (x^2 - 1)/(x - 1) nella calcolatrice e disegna ciò che sembra una retta perfettamente solida. Ma apri la tabella dei valori e scorri fino a x = 1: quella riga è indefinita. Il grafico sembra continuo, eppure la funzione ha un buco nel punto (1, 2).',
          'Questa è la lezione chiave di questo articolo. Il solo grafico non ti mostrerà in modo affidabile un buco, perché un varco di un punto è di solito invisibile allo zoom normale. Il flusso di lavoro affidabile con la calcolatrice è: fattorizza l’espressione, semplificala e conferma il buco nella tabella dei valori, dove appare la riga indefinita.',
        ],
      },
      {
        heading: 'L’algebra dietro un buco',
        body: [
          'Fattorizza il numeratore di (x^2 - 1)/(x - 1) e ottieni (x - 1)*(x + 1). Il fattore (x - 1) compare sia nel numeratore sia nel denominatore, quindi si cancella, lasciando la forma semplificata x + 1. Ma la cancellazione è valida solo quando il fattore cancellato è diverso da zero: in x = 1 l’espressione originale divide per zero, quindi x = 1 è escluso dal dominio anche se la forma semplificata x + 1 è definita lì.',
          'La regola si generalizza: ogni volta che lo stesso fattore si cancella sopra e sotto, la funzione originale ha un buco nel valore di x che annulla quel fattore, e il buco sta sul grafico della funzione semplificata. Qui la funzione semplificata è y = x + 1, quindi il buco è il punto (1, 2), perché 1 + 1 = 2. Per trovare un buco qualsiasi: fattorizza completamente, cancella i fattori comuni e inserisci il valore di x cancellato nell’espressione semplificata per la coordinata y.',
        ],
      },
      {
        heading: 'Il flusso di lavoro con la calcolatrice, passo passo',
        body: [
          'Primo, inserisci (x^2 - 1)/(x - 1) come espressione cartesiana. Secondo, inserisci x + 1 come seconda espressione. I due grafici stanno esattamente uno sopra l’altro ovunque tranne che in x = 1. Vedere la sovrapposizione conferma la tua fattorizzazione: la funzione razionale si comporta come la retta semplificata per ogni x in cui è definita, che è esattamente ciò che significa una discontinuità eliminabile.',
          'Terzo, apri la tabella dei valori dal pannello di analisi e trova la riga per x = 1. Mostra indefinito, mentre le righe su entrambi i lati mostrano valori che si avvicinano a 2. Quarto, ingrandisci lo zoom intorno a x = 1 per convincerti che lì vicino non succede nulla di drammatico: nessun salto, nessun asintoto, solo una retta liscia con un punto mancante. Se riesci a vedere la sovrapposizione, la riga indefinita e il vicinato calmo, hai trovato il buco in tre modi indipendenti.',
        ],
      },
      {
        heading: 'Buco contro asintoto verticale: non confonderli',
        body: [
          'Un buco e un asintoto verticale derivano entrambi dalla divisione per zero, ma sono animali diversi. Un buco appare quando il fattore zero si cancella sia dal numeratore sia dal denominatore. Un asintoto verticale appare quando un fattore resta nel denominatore dopo la semplificazione, come in (x + 1)/(x - 1): in x = 1 il denominatore è zero e nulla si cancella, quindi il grafico schizza verso l’infinito positivo e negativo invece di passare tranquillamente.',
          'La tabella dei valori li distingue nettamente. Vicino a un buco, le righe vicine si avvicinano a un numero finito (qui, valori vicini a 2). Vicino a un asintoto verticale, le righe vicine crescono enormemente in grandezza. Se i vicini restano calmi, è un buco; se esplodono, è un asintoto. Tieni le due idee in caselle separate, e vedi l’articolo dedicato agli asintoti per il trattamento completo del secondo caso.',
        ],
      },
      {
        heading: 'Tre buchi su cui esercitarsi',
        body: [
          'Prova (x^2 - 4)/(x - 2). La fattorizzazione dà (x - 2)*(x + 2) su (x - 2), che si semplifica in x + 2 con x diverso da 2, quindi il buco è in (2, 4). Poi prova (x^2 + 2*x)/x: il numeratore si fattorizza come x*(x + 2), la x si cancella e il buco è in (0, 2). In ogni caso, sovrapponi l’espressione semplificata e controlla la tabella per la riga indefinita.',
          'Poi provane uno di cui non ti è stata detta la risposta: ((x - 3)*(x + 3))/(x - 3). Ricava da solo il fattore cancellato e il buco, poi verifica con la sovrapposizione e la tabella. L’abitudine da costruire è lo scetticismo verso i grafici razionali dall’aspetto liscio: ogni volta che vedi una funzione razionale che si traccia come una retta o una curva pulita, controlla la tabella prima di dichiararla priva di buchi.',
        ],
      },
    ],
    tryExpressions: ['(x^2 - 1)/(x - 1)', 'x + 1'],
    keyTakeaways: [
      'Un buco appare dove un fattore si cancella sia dal numeratore sia dal denominatore; il valore di x è escluso dal dominio.',
      'Il grafico di una funzione razionale con un buco sembra continuo, quindi il solo grafico non è un test affidabile.',
      'La tabella dei valori rivela il buco come una riga indefinita, con le righe vicine che si avvicinano a un valore finito.',
      'Il buco sta sulla funzione semplificata: inserisci il valore di x cancellato nell’espressione semplificata per la coordinata y.',
      'Un buco non è un asintoto verticale: vicino a un asintoto i valori vicini esplodono invece di restare calmi.',
    ],
    images: [
      {
        src: '/images/learn/holes-in-rational-functions/graph-1.png',
        alt: 'Grafici di (x^2 - 1)/(x - 1) e y = x + 1 sovrapposti, con un buco in (1, 2)',
        caption:
          'Le espressioni (x^2 - 1)/(x - 1) e x + 1 tracciate insieme. Coincidono ovunque tranne che in x = 1, dove la funzione razionale ha un buco in (1, 2).',
      },
      {
        src: '/images/learn/holes-in-rational-functions/graph-2.png',
        alt: 'Grafico di (x^2 - 1)/(x - 1), una retta con un singolo punto mancante in (1, 2)',
        caption:
          'L’espressione (x^2 - 1)/(x - 1) da sola. Sembra esattamente la retta y = x + 1, ma il punto (1, 2) manca.',
      },
    ],
    faqs: [
      {
        q: 'La calcolatrice grafica mostrerà il buco come un varco visibile?',
        a: 'Di solito no. Un buco è un singolo punto mancante, e allo zoom normale la retta sembra solida. È per questo che il flusso di lavoro in questo articolo si affida alla tabella dei valori, dove il buco appare come una riga indefinita, piuttosto che all’individuazione visiva di un varco.',
      },
      {
        q: 'Qual è la differenza tra un buco e un asintoto verticale?',
        a: 'Un buco è un punto mancante dove un fattore si è cancellato sia dal numeratore sia dal denominatore; il grafico passa tranquillamente nel vicinato. Un asintoto verticale deriva da un fattore del denominatore che non si cancella, e il grafico schizza verso l’infinito su entrambi i lati. La tabella li distingue: vicini finiti significano un buco, vicini che esplodono significano un asintoto.',
      },
      {
        q: 'Una funzione razionale può avere un buco se nulla si cancella?',
        a: 'No. Se nessun fattore si cancella tra numeratore e denominatore, non c’è discontinuità eliminabile e quindi nessun buco. In quel caso, cerca invece gli asintoti verticali negli zeri del denominatore.',
      },
    ],
    related: [
      '/it/learn/asymptotes-explained/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/graph-piecewise-functions/',
      '/it/scientific-calculator/',
      '/it/graphing-calculator/',
      '/it/learn/graph-3d-functions/',
      '/it/math-functions/reciprocal/',
    ],
  },

  {
    slug: 'even-and-odd-functions',
    title: 'Come capire se una funzione è pari o dispari (algebricamente e dal grafico)',
    description:
      'Verifica le funzioni pari e dispari in due modi: il test algebrico f(−x) e una sovrapposizione sulla calcolatrice grafica che rende visibile la simmetria.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve: sovrapponi tre curve e guardale coincidere',
        body: [
          'Una funzione è pari se f(-x) è uguale a f(x) per ogni x, il che significa che il suo grafico è un’immagine speculare rispetto all’asse y. È dispari se f(-x) è uguale a -f(x) per ogni x, il che significa che il suo grafico ha una simmetria rotazionale di 180 gradi rispetto all’origine. Se nessuna delle due uguaglianze vale, la funzione non è né pari né dispari.',
          'La calcolatrice rende questo un test visivo. Inserisci f(x) = x^3 - x, poi inserisci f(-x) come (-x)^3 - (-x), e -f(x) come -(x^3 - x). Due delle tre curve staranno esattamente una sopra l’altra: qui la curva f(-x) e la curva -f(x) coincidono, il che dimostra che la funzione è dispari. Se invece coincidessero le prime due, la funzione sarebbe pari.',
        ],
      },
      {
        heading: 'Il test algebrico, svolto',
        body: [
          'Prendi f(x) = x^2 + 3. Sostituire x con -x dà f(-x) = (-x)^2 + 3 = x^2 + 3, perché elevare al quadrato rimuove il segno negativo. Poiché f(-x) è uguale a f(x), la funzione è pari. Ora prendi g(x) = x^3 - x. Allora g(-x) = (-x)^3 - (-x) = -x^3 + x, che è uguale a -(x^3 - x), quindi g(-x) è uguale a -g(x) e la funzione è dispari.',
          'Infine, h(x) = x^3 + x^2 dà h(-x) = -x^3 + x^2. Questo non è uguale né a h(x) né a -h(x), quindi h non è né pari né dispari. Nota lo schema: i termini con sole potenze pari tendono a essere pari, i termini con sole potenze dispari tendono a essere dispari, e mescolare i due di solito distrugge entrambe le simmetrie.',
        ],
      },
      {
        heading: 'Il metodo della sovrapposizione, passo passo',
        body: [
          'Inserisci la tua funzione come prima espressione, per esempio x^3 - x. Poi inserisci la seconda espressione con ogni x sostituita da (-x), parentesi comprese: (-x)^3 - (-x). Le parentesi contano, perché -x^3 significa -(x^3) mentre (-x)^3 significa la quantità negativa elevata al cubo, e confonderle ti darà un verdetto sbagliato. Inserisci la terza espressione come il negativo dell’intera funzione: -(x^3 - x).',
          'Ora leggi la sovrapposizione. Se le curve 1 e 2 coincidono, la funzione è pari. Se le curve 2 e 3 coincidono, è dispari. Se nulla coincide, non è né l’una né l’altra. Prova la tripla su x^2: le prime due curve si sovrappongono, confermando che è pari. Provala su x^2 + x: nessuna sovrapposizione da nessuna parte, confermando che non è né l’una né l’altra. La sovrapposizione trasforma un’identità algebrica in qualcosa che puoi vedere, e vederla una volta fa sì che le definizioni restino impresse.',
        ],
      },
      {
        heading: 'Come appare la simmetria sul grafico',
        body: [
          'Una funzione pari è simmetrica rispetto all’asse y: piega il grafico lungo l’asse verticale e le due metà coincidono. Il coseno e x^2 sono gli esempi classici. Una funzione dispari ha una simmetria rotazionale rispetto all’origine: ruota il grafico di 180 gradi e cade su sé stesso, il che significa che ogni punto (a, b) sul grafico è abbinato a (-a, -b). Il seno e x^3 sono gli esempi classici.',
          'Una conseguenza che vale la pena conoscere: una funzione dispari definita in x = 0 deve passare per l’origine, perché la disparità impone che f(0) sia uguale a -f(0), e solo lo zero soddisfa questo. Quindi se tracci una funzione dispari e non attraversa (0, 0), qualcosa non va nella funzione o nella classificazione. Le funzioni pari non hanno tale requisito; x^2 + 3 non tocca affatto l’asse x.',
        ],
      },
      {
        heading: 'Prova tu: cinque funzioni da classificare',
        body: [
          'Esegui il test della sovrapposizione su x^4 - 2*x^2 (pari: solo potenze pari), x^5 (dispari: una singola potenza dispari) e x^2 + x (né l’una né l’altra: potenze miste). Poi prova la coppia trigonometrica: sin(x) è dispari, perché sin(-x) = -sin(x), mentre cos(x) è pari, perché cos(-x) = cos(x). Sovrapponi sin(x) con sin(-x) come seconda curva e -sin(x) come terza: la seconda e la terza coincidono, confermando che sin(x) è dispari. Fai lo stesso per cos(x): le prime due curve coincidono, confermando che è pari.',
          'Dopo il verdetto, collegalo all’immagine. Per ogni risultato pari, piega mentalmente il grafico lungo l’asse y; per ogni risultato dispari, verifica l’abbinamento da (a, b) a (-a, -b) su due punti a tua scelta. Il test algebrico dà la risposta e il grafico dà la comprensione, e la calcolatrice ti permette di fare entrambe le cose fianco a fianco.',
        ],
      },
    ],
    tryExpressions: ['x^3 - x', '(-x)^3 - (-x)', '-(x^3 - x)'],
    keyTakeaways: [
      'Pari significa f(-x) = f(x): simmetria speculare rispetto all’asse y. Dispari significa f(-x) = -f(x): simmetria rotazionale di 180 gradi rispetto all’origine.',
      'Il test della sovrapposizione: traccia f(x), f(-x) e -f(x); la coppia che coincide ti dice la classificazione.',
      'Scrivi f(-x) con le parentesi, come (-x)^3 - (-x): -x^3 significa qualcosa di diverso e ribalterà il tuo verdetto.',
      'Solo potenze pari di solito danno funzioni pari, solo potenze dispari danno funzioni dispari, e mescolarle di solito non dà né l’una né l’altra.',
      'Una funzione dispari definita in x = 0 passa sempre per l’origine; la funzione zero è l’unica funzione che è sia pari sia dispari.',
    ],
    images: [
      {
        src: '/images/learn/even-and-odd-functions/graph-1.png',
        alt: 'Curve x^3 - x, (-x)^3 - (-x) e -(x^3 - x); la seconda e la terza si sovrappongono esattamente, dimostrando che la funzione è dispari',
        caption:
          'f(x) = x^3 - x con f(-x) e -f(x) sovrapposte. Le curve f(-x) e -f(x) coincidono esattamente, il che dimostra che la funzione è dispari.',
      },
      {
        src: '/images/learn/even-and-odd-functions/graph-2.png',
        alt: 'Grafico di y = x^3 - x, una curva a forma di S con simmetria rotazionale rispetto all’origine',
        caption:
          'f(x) = x^3 - x da sola. Nota la simmetria rotazionale rispetto all’origine: ogni punto (a, b) è abbinato a (-a, -b).',
      },
    ],
    faqs: [
      {
        q: 'Una funzione può essere sia pari sia dispari?',
        a: 'Solo una: la funzione zero, f(x) = 0. Soddisfa f(-x) = f(x) e f(-x) = -f(x) contemporaneamente perché 0 è uguale a -0. Ogni altra funzione è pari, dispari o né l’una né l’altra, ma non entrambe.',
      },
      {
        q: 'Servono davvero tutte e tre le espressioni per il test della sovrapposizione?',
        a: 'In linea di principio ne bastano due: confrontare f(x) con f(-x) ti dice se è pari, e confrontare f(-x) con -f(x) ti dice se è dispari. La versione a tre curve rende solo il verdetto istantaneo, perché lo leggi dalla coppia che si sovrappone.',
      },
      {
        q: 'Una funzione pari è la stessa cosa di una funzione crescente o simmetrica rispetto a una retta?',
        a: 'No. Pari e dispari descrivono simmetrie specifiche: simmetria speculare rispetto all’asse y per le pari, simmetria rotazionale rispetto all’origine per le dispari. Una funzione può essere simmetrica rispetto a un’altra retta verticale, come una parabola spostata, senza essere pari.',
      },
    ],
    related: [
      '/it/learn/function-transformations/',
      '/it/learn/graph-inverse-functions/',
      '/it/learn/find-local-minimum-and-maximum/',
      '/it/learn/holes-in-rational-functions/',
      '/it/scientific-calculator/',
      '/it/math-functions/sine/',
      '/it/math-functions/cosine/',
    ],
  },

  {
    slug: 'graph-ellipses-and-hyperbolas',
    title: 'Come tracciare ellissi e iperboli su una calcolatrice grafica',
    description:
      'Traccia ellissi e iperboli su una calcolatrice grafica: risolvi per y, inserisci entrambe le metà con più/meno e mantieni la vista quadrata.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve: risolvi per y e inserisci entrambe le metà',
        body: [
          'La calcolatrice disegna funzioni della forma y = f(x), ma un’ellisse o un’iperbole non è una funzione: la maggior parte dei valori di x si abbina a due valori di y. La soluzione è risolvere l’equazione per y, il che dà una coppia più/meno, e inserire ogni metà come espressione a sé. Per il cerchio x^2 + y^2 = 9, risolvere dà y = ±sqrt(9 - x^2), quindi inserisci sqrt(9 - x^2) per la metà superiore e -sqrt(9 - x^2) per la metà inferiore. Insieme disegnano il cerchio completo.',
          'Questo unico trucco, inserire entrambe le metà, gestisce ogni ellisse e iperbole in questo articolo. Ogni sezione qui sotto lo applica a una nuova forma, aggiunge i passaggi con la calcolatrice per leggere i punti chiave e termina con l’impostazione di vista che mantiene oneste le tue forme.',
        ],
      },
      {
        heading: 'Tracciare un’ellisse',
        body: [
          'Prendi l’ellisse x^2/25 + y^2/9 = 1. Risolvere per y dà y = ±(3/5)*sqrt(25 - x^2), quindi inserisci 0.6*sqrt(25 - x^2) e -0.6*sqrt(25 - x^2). Le due metà si incontrano alle estremità del dominio, x = -5 e x = 5, e insieme tracciano l’ellisse completa, più larga che alta.',
          'Ora leggi i punti chiave. I marcatori delle radici nel pannello di analisi segnano dove ogni metà attraversa l’asse x: (-5, 0) e (5, 0), i vertici. Per i punti superiore e inferiore, valuta una delle due metà in x = 0: la tabella dei valori dà ±3, quindi i co-vertici sono (0, 3) e (0, -3). Vertici, co-vertici e il centro nell’origine descrivono completamente questa ellisse, e ognuno di essi è venuto dalle due espressioni delle metà.',
        ],
      },
      {
        heading: 'Tracciare un’iperbole',
        body: [
          'Lo stesso trucco funziona per le iperboli, con una differenza che dovresti aspettarti: le metà si dividono in rami separati. Per x^2 - y^2 = 1, risolvere dà y = ±sqrt(x^2 - 1), quindi inserisci sqrt(x^2 - 1) e -sqrt(x^2 - 1). Il dominio è |x| ≥ 1, perché l’espressione sotto la radice è negativa tra -1 e 1, quindi la calcolatrice disegna due rami che si aprono a sinistra e a destra, con un varco nel mezzo. Quel varco è vera matematica, non un problema di rendering.',
          'I rami si avvicinano alle rette y = x e y = -x come guide. Inserisci x e -x come altre due espressioni per vedere questi asintoti: i bracci dell’iperbole si avvicinano sempre più alle rette senza mai toccarle. I vertici, dove ogni ramo gira, sono in (1, 0) e (-1, 0); i marcatori delle radici li confermano. Nota il contrasto con l’ellisse: le metà dell’ellisse si sono unite in un’unica curva chiusa, mentre le metà dell’iperbole restano separate per sempre.',
        ],
      },
      {
        heading: 'Mantieni la vista quadrata, o i cerchi diventano ovali',
        body: [
          'Se il tuo cerchio sembra un ovale, la matematica va bene e la finestra di visualizzazione no. Quando l’asse x e l’asse y usano scale diverse, un vero cerchio viene reso come un’ellisse e una vera ellisse viene resa con le proporzioni sbagliate. Apri le impostazioni di finestra e zoom e scegli un aspetto quadrato o 1:1, così che un’unità appaia della stessa lunghezza su entrambi gli assi.',
          'Fanne un’abitudine per ogni conica: dopo aver inserito entrambe le metà, riquadra la vista prima di giudicare la forma. È il motivo più comune per cui una corretta immissione di ellisse sembra sbagliata, e ci vogliono cinque secondi per sistemarlo. Ingrandisci o rimpicciolisci dopo, se serve, ma mantieni gli assi scalati in modo uguale mentre lo fai.',
        ],
      },
      {
        heading: 'Scorciatoie: forma parametrica e spostamenti con cursore',
        body: [
          'Se preferisci un’unica espressione, il tipo parametrico disegna un’ellisse completa in una sola immissione: x = 5*cos(t), y = 3*sin(t), con l’intervallo di t da 0 a 2*pi, traccia completamente l’ellisse x^2/25 + y^2/9 = 1, senza più/meno necessario. Ogni tipo nella calcolatrice ha i propri campi per l’intervallo di t, quindi impostali quando aggiungi l’espressione parametrica.',
          'Per le coniche spostate, gli identificatori liberi diventano cursori che puoi trascinare. Inserisci sqrt(9 - (x - h)^2) e -sqrt(9 - (x - h)^2): la lettera h diventa un cursore, e trascinandolo fai scivolare l’intero cerchio a sinistra e a destra, disegnando la famiglia (x - h)^2 + y^2 = 9. La stessa idea sposta un’iperbole o allunga un’ellisse, ed è il modo più veloce per costruire l’intuizione di come i parametri di centro e dimensione nelle equazioni in forma standard controllano l’immagine.',
        ],
      },
    ],
    tryExpressions: ['sqrt(9 - x^2)', '-sqrt(9 - x^2)', 'sqrt(x^2 - 1)', '-sqrt(x^2 - 1)'],
    keyTakeaways: [
      'La calcolatrice disegna y = f(x), quindi risolvi la conica per y e inserisci le metà + e - come due espressioni.',
      'L’ellisse x^2/25 + y^2/9 = 1 diventa 0.6*sqrt(25 - x^2) e -0.6*sqrt(25 - x^2); le metà si uniscono in un’unica curva chiusa.',
      'L’iperbole x^2 - y^2 = 1 diventa sqrt(x^2 - 1) e -sqrt(x^2 - 1), con due rami separati e asintoti y = ±x.',
      'Riquadra la finestra di visualizzazione (aspetto 1:1) prima di giudicare qualsiasi conica, o i cerchi verranno resi come ovali.',
      'Un’espressione parametrica come x = 5*cos(t), y = 3*sin(t) disegna un’ellisse completa in una sola immissione; cursori come h spostano le coniche.',
    ],
    images: [
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-1.png',
        alt: 'Cerchio x^2 + y^2 = 9 e iperbole x^2 - y^2 = 1 disegnati da quattro metà con radice quadrata',
        caption:
          'Tutte e quattro le metà insieme: sqrt(9 - x^2) e -sqrt(9 - x^2) formano il cerchio, mentre sqrt(x^2 - 1) e -sqrt(x^2 - 1) formano l’iperbole.',
      },
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-2.png',
        alt: 'Metà superiore del cerchio x^2 + y^2 = 9: una semicirconferenza di raggio 3',
        caption:
          'sqrt(9 - x^2) da sola: la metà superiore del cerchio. Inserisci -sqrt(9 - x^2) come seconda espressione per completare la forma.',
      },
    ],
    faqs: [
      {
        q: 'Perché si vede solo metà della mia ellisse?',
        a: 'Hai inserito solo una delle due metà. Una radice quadrata dà la metà superiore (y positiva) o la metà inferiore (y negativa); la conica completa ha bisogno di entrambe. Aggiungi l’espressione negativa corrispondente e le metà si uniscono nella forma completa.',
      },
      {
        q: 'Perché il mio cerchio sembra un ovale?',
        a: 'Il tuo asse x e il tuo asse y sono scalati diversamente. Apri le impostazioni di finestra e zoom e passa a una vista quadrata, 1:1, così che un’unità misuri lo stesso su entrambi gli assi, e l’ovale tornerà a essere un cerchio.',
      },
      {
        q: 'Posso digitare x^2/9 + y^2/4 = 1 direttamente nella calcolatrice?',
        a: 'No. L’immissione delle espressioni accetta il lato destro di y = ..., quindi le equazioni in x e y devono essere prima risolte per y. Riordina nella forma y = ±sqrt e inserisci ogni metà, oppure usa il tipo parametrico come alternativa in un’unica espressione.',
      },
    ],
    related: [
      '/it/learn/parametric-vs-cartesian/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/even-and-odd-functions/',
      '/it/graphing-calculator/',
      '/it/learn/graph-polar-equations/',
      '/it/learn/function-transformations/',
      '/it/math-functions/square-root/',
    ],
  },

  {
    slug: 'how-to-use-the-table-of-values',
    title: 'Come usare la tabella dei valori su una calcolatrice grafica',
    description:
      'Come usare la tabella dei valori su una calcolatrice grafica: valuta funzioni, individua buchi e stima limiti con esempi passo passo.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve: coppie x/y esatte per ogni espressione',
        body: [
          'La tabella dei valori, che si trova nel pannello di analisi, elenca i valori di x accanto al valore di y di ogni espressione tracciata in quella x. Risponde alla domanda che il grafico approssima soltanto: quanto vale esattamente f(3)? Per x^2 - 4, la tabella mostra la riga x = 3, y = 5, senza bisogno di stime. Ogni espressione che hai inserito ottiene la propria colonna, così puoi confrontare più funzioni negli stessi valori di x fianco a fianco.',
          'Questo articolo copre i quattro compiti che la tabella svolge meglio: valutare una funzione in un punto, trovare zeri tra cambi di segno, esporre buchi e varchi di dominio e stimare limiti. Se impari un solo strumento di analisi oltre al grafico stesso, che sia questo.',
        ],
      },
      {
        heading: 'Leggere e navigare la tabella',
        body: [
          'Apri la tabella e scegli una x iniziale e un passo. Con inizio -10 e passo 1, ottieni valori interi di x da -10 in su; scorri per muoverti tra essi. Per x^2 - 4, scandisci la colonna finché il segno cambia: y è -3 in x = 1 e 0 in x = 2, ed esattamente 0 in x = 2 nella riga stessa. Un cambio di segno tra righe consecutive significa che uno zero sta tra di esse, che puoi poi individuare con i marcatori delle radici.',
          'Riduci il passo per ottenere dettagli più fini. Con passo 0.5, i valori di x cadono sulle metà, e con passo 0.1 sui decimi. Il passo giusto dipende dalla domanda: interi per una panoramica rapida, passi piccoli quando sei a caccia di uno zero, di un buco o di un limite. Non c’è un’unica impostazione corretta, quindi adattala al compito.',
        ],
      },
      {
        heading: 'Valutare una funzione in un punto specifico',
        body: [
          'L’uso più comune è il più semplice: trova f(a) per uno specifico a. Scorri la tabella fino alla riga per il tuo valore di x, o imposta il passo in modo che la tabella ci cada sopra, e leggi di traverso. Per x^2 - 4, la riga x = 2 legge y = 0 e la riga x = 3 legge y = 5. Per sin(x), la riga x = 0 legge y = 0 e la riga vicino a x = 1.57 legge y vicino a 1, poiché sin raggiunge il suo massimo in pi/2.',
          'Questo batte leggere i valori dal grafico, dove stai sempre indovinando tra le linee della griglia. Ogni volta che un compito di casa chiede un valore esatto di funzione, la tabella è lo strumento onesto: il grafico mostra la forma, la tabella dà i numeri. Usali insieme invece di trattare il grafico come l’intera risposta.',
        ],
      },
      {
        heading: 'Individuare buchi e stimare limiti',
        body: [
          'La tabella brilla dove il grafico tace. Per (x^2 - 1)/(x - 1), la riga in x = 1 mostra indefinito mentre le righe vicine leggono valori che si avvicinano a 2, il che espone il buco in (1, 2) che il grafico rende come una retta solida. Una riga indefinita con vicini calmi e finiti è la firma di una discontinuità eliminabile; una riga indefinita con vicini che esplodono in grandezza indica invece un asintoto verticale.',
          'La stessa tecnica stima i limiti. Per sin(x)/x, che è indefinito in x = 0, imposta un piccolo passo intorno allo zero: in x = 0.1 il valore è circa 0.9983, in x = 0.01 circa 0.99998, quindi i valori si stanno chiaramente avvicinando a 1, e il limite mentre x si avvicina a 0 è 1. La tabella suggerisce il limite; non lo dimostra. Tratta la stima come una congettura da confermare con l’algebra o un grafico, non come una dimostrazione finita.',
        ],
      },
      {
        heading: 'Cosa la tabella non può fare',
        body: [
          'Una tabella può ingannare se il passo salta il comportamento interessante. Una funzione che ha un picco tra i valori di x campionati sembrerà docile nella tabella, quindi una tabella grossolana non è mai prova che tra le righe non succeda nulla. Quando la tabella e il grafico non sono d’accordo, ingrandisci il grafico e riduci il passo prima di fidarti dell’uno o dell’altra.',
          'Ricorda anche che indefinito nella tabella significa che l’espressione non ha valore in quella x, non che la calcolatrice ha commesso un errore. Ti sta dicendo qualcosa sul dominio: buchi, asintoti e radici quadrate di numeri negativi compaiono tutti come righe indefinite. Leggi quelle righe come informazioni, abbina la tabella al grafico e all’algebra, e avrai un quadro completo che nessuna singola vista dà da sola.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'sin(x)', '(x^2 - 1)/(x - 1)'],
    keyTakeaways: [
      'La tabella dei valori elenca valori esatti di y per ogni espressione in valori scelti di x; aprila dal pannello di analisi.',
      'Scegli l’inizio e il passo in base alla domanda: interi per una panoramica, passi piccoli per zeri, buchi e limiti.',
      'Un cambio di segno tra righe individua uno zero; confermalo con i marcatori delle radici.',
      'Una riga indefinita con vicini finiti espone un buco; vicini che esplodono indicano un asintoto verticale.',
      'La tabella suggerisce i limiti ma non li dimostra mai: riduci il passo, controlla il grafico e conferma con l’algebra.',
    ],
    images: [
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-1.png',
        alt: 'Tre grafici: la parabola y = x^2 - 4, un’onda sinusoidale e il grafico simile a una retta di (x^2 - 1)/(x - 1)',
        caption:
          'Le tre espressioni x^2 - 4, sin(x) e (x^2 - 1)/(x - 1) tracciate insieme. La tabella dei valori confronta punti esatti tra tutte e tre in una volta.',
      },
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-2.png',
        alt: 'Parabola y = x^2 - 4 con vertice in (0, -4) e intercette x in (-2, 0) e (2, 0)',
        caption:
          'x^2 - 4 da sola. La sua tabella legge valori esatti come f(3) = 5 e f(2) = 0, con un cambio di segno che segna ogni zero.',
      },
    ],
    faqs: [
      {
        q: 'Come faccio a far mostrare alla tabella uno specifico valore di x come 2.5?',
        a: 'Regola il passo in modo che la tabella ci cada sopra: con inizio 0 e passo 0.5, le righe includono 2.5. In generale, scegli un passo che divida la distanza dal tuo valore iniziale al valore di x che vuoi.',
      },
      {
        q: 'Perché una riga della tabella mostra indefinito?',
        a: 'L’espressione non ha valore in quella x. Succede nei buchi delle funzioni razionali, negli asintoti verticali e ovunque una radice quadrata o un logaritmo riceva un input fuori dal suo dominio. Controlla le righe vicine: vicini finiti suggeriscono un buco, vicini che esplodono suggeriscono un asintoto.',
      },
      {
        q: 'La tabella dimostra a quanto è uguale un limite?',
        a: 'No. Una tabella può suggerire fortemente un limite, come mostrano le righe per sin(x)/x che si avvicinano a 1, ma un numero finito di campioni non costituisce mai una dimostrazione. Usa la tabella per formare la congettura, poi confermala con l’algebra o un grafico ingrandito.',
      },
    ],
    related: [
      '/it/learn/holes-in-rational-functions/',
      '/it/learn/understanding-derivatives/',
      '/it/scientific-calculator/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/graph-ellipses-and-hyperbolas/',
      '/it/learn/graph-3d-functions/',
      '/it/learn/increasing-and-decreasing-intervals/',
    ],
  },

  {
    slug: 'getting-started-graphing-calculator',
    title: 'Come tracciare grafici su una calcolatrice grafica: guida per principianti',
    description: 'Nuovo alle calcolatrici grafiche? Digita la tua prima funzione, regola la vista e aggiungi altre espressioni in questa guida per principianti.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve',
        body: [
          'Per tracciare una funzione sulla nostra calcolatrice grafica, digita solo il lato destro dell’equazione in una riga di espressione. Per y = x², digita x^2 e il grafico appare immediatamente — nessun segno di uguale necessario.',
          'Usa ^ per le potenze e * per la moltiplicazione, quindi y = 2x + 1 diventa 2*x + 1. Ogni funzione supportata — sin, cos, log, sqrt e altre — funziona allo stesso modo: digita semplicemente l’espressione e guarda apparire la curva.',
          'La riga di espressione ti dà anche i tasti matematici standard. Per y = √x, digita sqrt(x); per y = sin x, digita sin(x). Funzionano anche le costanti: pi ed e sono riconosciute, quindi sin(pi/2) si traccia correttamente ed e^x può essere digitato come e^x o exp(x). Se sai digitarlo su una calcolatrice scientifica, puoi digitarlo qui — la sintassi è deliberatamente la stessa.',
        ],
      },
      {
        heading: 'Digitare la tua prima funzione',
        body: [
          'Fai clic nella prima riga di espressione e digita x^2. La calcolatrice lo legge come un’espressione cartesiana, y = x², e disegna la familiare parabola verso l’alto. I tasti delle parentesi sono i tuoi migliori amici: per qualcosa come y = (x + 1)^2, le parentesi dicono alla calcolatrice esattamente a cosa si applica la potenza.',
          'Se digiti qualcosa che la calcolatrice non riesce a capire, te lo dirà invece di indovinare — controlla che ogni parentesi di apertura abbia una compagna e che la moltiplicazione usi *. Puoi modificare qualsiasi espressione facendoci clic sopra; il grafico si aggiorna in diretta mentre digiti.',
          'Due errori causano la maggior parte degli errori del primo giorno. Uno è il segno di moltiplicazione mancante: 2(x + 1) sembra giusto sulla carta, ma la calcolatrice ha bisogno di 2*(x + 1). L’altro è le parentesi sbilanciate — conta le parentesi di apertura e di chiusura prima di cercare problemi più grandi. Quando un’espressione mostra un errore, la soluzione è quasi sempre una di queste due.',
        ],
      },
      {
        heading: 'Regolare la vista: spostamento e zoom',
        body: [
          'La parte del grafico che vedi si chiama finestra. Trascina il grafico con il mouse (o con il dito sugli schermi touch) per spostarti a sinistra, a destra, su o giù, e usa i controlli di zoom — o lo scorrimento — per ingrandire un dettaglio o allontanare lo zoom per vedere il quadro generale.',
          'Una buona abitudine quando qualcosa sembra sbagliato: allontana lo zoom. Un grafico che sembra una retta potrebbe essere una curva ingrandita, e un grafico “mancante” è spesso solo fuori dalla finestra corrente. Lo zoom è il modo per abbinare la vista alla domanda che stai ponendo.',
          'Pensa alla finestra come a una fotocamera. Per y = sin(x), una finestra da x = −10 a x = 10 mostra circa tre onde complete — abbastanza per vedere lo schema che si ripete — mentre ingrandire sull’origine mostra un singolo picco in dettaglio. Non c’è una sola finestra corretta; quella giusta è quella che risponde alla tua domanda, quindi spostati e ingrandisci liberamente finché la caratteristica che ti serve è chiara.',
        ],
      },
      {
        heading: 'Aggiungere una seconda (e terza) espressione',
        body: [
          'Ogni riga di espressione contiene un grafico, quindi aggiungi una nuova riga per ogni nuova funzione. Prova a digitare sin(x) sotto la tua riga x^2 — ora entrambe le curve condividono gli assi, il che rende facili da vedere a colpo d’occhio confronti come “dove l’onda sinusoidale attraversa la parabola?”.',
          'Oltre alla forma cartesiana predefinita, la calcolatrice supporta anche espressioni parametriche, equazioni polari, disequazioni, punti e tabelle di valori. Non ti servono il primo giorno, ma sapere che esistono ti aiuta a riconoscere lo strumento giusto più tardi.',
          'Puoi anche mescolare tipi su un unico schermo. Traccia la disequazione y > x^2 accanto alla parabola x^2 stessa per vedere esattamente quale regione viene ombreggiata, o aggiungi un punto in (2, 4) per segnare una posizione sulla curva. Sovrapporre tipi così trasforma la calcolatrice da uno strumento di grafici in un intero spazio di lavoro per esplorare un problema.',
        ],
      },
      {
        heading: 'Dove andare dopo',
        body: [
          'Una volta che sai digitare, spostarti e ingrandire, le prossime abilità naturali sono leggere le caratteristiche chiave da un grafico: trovare radici e zeri, segnare minimi e massimi locali e trovare dove due grafici si intersecano. Sono tutte trattate in questo hub di apprendimento.',
          'Se la tua classe sta lavorando con una specifica famiglia di funzioni, l’hub ha anche guide per le quadratiche, le equazioni polari, le funzioni definite a tratti e la tabella dei valori — scegli quella che corrisponde ai compiti di stasera.',
          'Il modo più veloce per sentirsi a proprio agio è dieci minuti di gioco: traccia x^2, poi cambialo in x^3, poi in (x - 2)^2 + 1, guardando come ogni modifica muove la curva. Costruirai un’intuizione per la sintassi e la finestra che nessun manuale può darti — e ogni guida successiva in questo hub presuppone esattamente questo livello di confidenza.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2*x + 1', 'sin(x)'],
    keyTakeaways: [
      'Digita solo il lato destro dell’equazione — nessun segno di uguale necessario.',
      'Usa ^ per le potenze e * per la moltiplicazione, per esempio 2*x + 1.',
      'Trascina per spostarti e scorri per ingrandire, così che la finestra corrisponda alla tua domanda.',
      'Ogni nuova riga di espressione aggiunge un altro grafico sugli stessi assi.',
      'La cartesiana è la predefinita; esistono anche le forme parametriche, polari e le disequazioni.',
    ],
    images: [
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-1.png',
        alt: 'Tracciato pulito nella vista predefinita che mostra x^2 come parabola, 2*x + 1 come retta e sin(x) come onda, tutti su un unico sistema di assi',
        caption:
          'Tre espressioni — x^2, 2*x + 1 e sin(x) — tracciate insieme nella vista predefinita. Nota come ogni nuova riga di espressione aggiunge un altro grafico sugli stessi assi, così le curve possono essere confrontate direttamente.',
      },
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-2.png',
        alt: 'Tracciato pulito nella vista predefinita della singola parabola y = x^2 centrata sull’origine',
        caption:
          'Il tuo primo grafico: digitare x^2 da solo produce la familiare parabola verso l’alto. Questa vista predefinita è il punto di partenza per ogni grafico — spostati e ingrandisci da qui per esplorare.',
      },
    ],
    faqs: [
      {
        q: 'Devo digitare il segno di uguale quando inserisco una funzione?',
        a: 'No. Digita solo il lato destro dell’equazione. Per y = x², digita x^2 — la calcolatrice sa già che ogni riga di espressione è un’equazione y = ....',
      },
      {
        q: 'Perché il mio grafico non si vede?',
        a: 'Il motivo più comune è che il grafico sta fuori dalla finestra corrente. Allontana lo zoom per allargare la vista e trascina per spostarti. Controlla anche gli errori di battitura, come una parentesi mancante o un * dimenticato per la moltiplicazione.',
      },
      {
        q: 'Come scrivo 2x in modo che la calcolatrice lo capisca?',
        a: 'Digita 2*x con un segno di moltiplicazione esplicito. La calcolatrice non accetta la moltiplicazione implicita come 2x o 3(x + 1) — scrivi sempre 2*x e 3*(x + 1).',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/graph-piecewise-functions/',
      '/it/learn/graph-polar-equations/',
      '/it/learn/parametric-vs-cartesian/',
      '/it/graphing-calculator/',
    ],
  },

{
    slug: 'solve-quadratic-equations',
    title: 'Come risolvere le equazioni di secondo grado su una calcolatrice grafica',
    description: 'Risolvi le equazioni di secondo grado: traccia y = la quadratica, segna le intersezioni con l’asse x e leggi il discriminante a occhio.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve',
        body: [
          'Per risolvere un’equazione di secondo grado sulla nostra calcolatrice grafica, porta tutti i termini da un lato così da ottenere ax² + bx + c = 0, poi digita il membro di destra — per esempio x^2 - 4 — in una riga di espressione. Le soluzioni sono i valori di x in cui la parabola attraversa l’asse x.',
          'Usa i marcatori di radice/zero del pannello di analisi per individuare con precisione ogni intersezione. Dove la parabola attraversa l’asse x è dove y = 0, che è esattamente ciò che significa “risolvere l’equazione”.',
          'Funziona perché ogni punto del grafico è una coppia (x, y) che soddisfa y = ax² + bx + c. In un’intersezione con l’asse x, y = 0, quindi il valore di x soddisfa ax² + bx + c = 0 — proprio l’equazione che ti era stato chiesto di risolvere. Il grafico non è solo un’immagine della risposta; gli attraversamenti sono la risposta.',
        ],
      },
      {
        heading: 'Prima mettila in forma standard',
        body: [
          'Un’equazione di secondo grado può presentarsi in molte forme: x² + 5 = 6x, (x + 1)² = 9 oppure x² = 4. Porta ogni termine da un lato prima di tracciare, così che ciascuna equazione legga qualcosa = 0. I tre esempi sopra diventano x^2 - 6*x + 5, x^2 + 2*x - 8 e x^2 - 4.',
          'Questo passo non è facoltativo: le intersezioni con l’asse x del grafico sono le soluzioni solo quando tracci l’intera espressione uguale a zero. Se invece tracci x² su una riga e 4 su un’altra, usa lo strumento di intersezione sui due grafici — le coordinate x dei punti di intersezione sono le stesse soluzioni.',
          'La forma del vertice richiede lo stesso trattamento. Per (x + 1)² = 9, sposta i termini per ottenere x^2 + 2*x - 8 = 0 prima di tracciare. Se espandere a mano ti sembra soggetto a errori, traccia i due membri separatamente — (x+1)^2 su una riga e 9 sulla successiva — e leggi le intersezioni. Entrambe le strade portano agli stessi valori di x; scegli quella in cui è meno probabile sbagliare.',
        ],
      },
      {
        heading: 'Trova gli zeri con gli strumenti di analisi',
        body: [
          'Con la quadratica tracciata, apri il pannello di analisi e scegli il marcatore di radice/zero. Posizionalo vicino a un’intersezione con l’asse x e si aggancerà allo zero esatto. Per x^2 - 4 otterrai x = 2 e x = −2; verificali entrambi sostituendo: 2² − 4 = 0 e (−2)² − 4 = 0.',
          'Ingrandisci prima su un’intersezione se il marcatore finisce in un punto inatteso. Vicino a una radice, la parabola attraversa l’asse con un angolo poco ripido, e una vista più ravvicinata aiuta lo strumento ad agganciarsi al punto giusto.',
          'Controlla con la tabella dei valori: trova le righe in cui y cambia segno, e lo zero si trova tra di esse. Per x^2 - 4, la tabella mostra y = −3 in x = 1 e y = 0 in x = 2 — il cambio di segno racchiude la radice. Quando il marcatore e la tabella concordano, puoi fidarti della risposta.',
        ],
      },
      {
        heading: 'Leggi il discriminante a occhio',
        body: [
          'Prima ancora di segnare le radici, il grafico ti dice quante soluzioni reali esistono. Una parabola che attraversa l’asse x due volte significa due soluzioni reali (discriminante positivo). Una che sfiora appena l’asse nel suo vertice — come x^2 + 2*x + 1, che tocca in x = −1 — significa esattamente una soluzione ripetuta (discriminante zero).',
          'Una parabola che non tocca mai l’asse x, come x^2 + 1, significa nessuna soluzione reale (discriminante negativo). È il controllo di coerenza più veloce dell’algebra: l’equazione x² = −1 non ha soluzioni reali, e il grafico mostra la curva che fluttua interamente sopra l’asse.',
          'Il grafico mostra anche dove la quadratica è positiva o negativa — i tratti sopra l’asse rispetto a quelli sotto. Per x^2 - 4, la parabola scende sotto l’asse tra x = −2 e x = 2, quindi la disequazione x² − 4 < 0 vale esattamente lì. Risolvere equazioni e disequazioni è la stessa immagine letta in due modi.',
        ],
      },
      {
        heading: 'Collega il grafico alla scomposizione in fattori',
        body: [
          'Le intersezioni sono la forma fattorizzata resa visibile. La parabola x^2 - 3*x + 2 attraversa in x = 1 e x = 2, e infatti la quadratica si scompone come (x − 1)(x − 2). Ogni intersezione è la radice di un fattore: il grafico attraversa l’asse esattamente dove un fattore è uguale a zero.',
          'Usalo come abitudine di controllo: scomponi la quadratica su carta, poi traccia per confermare che le intersezioni corrispondano ai tuoi fattori. Quando non concordano, il grafico di solito rivela quale passaggio è andato storto.',
          'Puoi anche prevedere il numero di radici prima di tracciare, con il discriminante b² − 4ac. Per x^2 - 3*x + 2, vale 9 − 8 = 1, positivo, quindi aspettati due radici distinte — e il grafico conferma gli attraversamenti in x = 1 e x = 2. Previsione su carta, conferma sullo schermo: questo ciclo trasforma la calcolatrice in uno strumento di controllo anziché in una stampella.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^2 - 3*x + 2', 'x^2 + 2*x + 1', 'x^2 + 1'],
    keyTakeaways: [
      'Riscrivi l’equazione come ax² + bx + c = 0, poi traccia il membro di sinistra.',
      'Le soluzioni sono le intersezioni con l’asse x — segnale con lo strumento radice/zero.',
      'Due attraversamenti = due soluzioni reali; un solo contatto = una soluzione ripetuta; nessuno = nessuna soluzione reale.',
      'Ogni intersezione con l’asse x corrisponde a un fattore (x − intersezione) nella forma fattorizzata.',
      'Ingrandisci vicino a un’intersezione prima di posizionare un marcatore, per la massima precisione.',
    ],
    images: [
      {
        src: '/images/learn/solve-quadratic-equations/graph-1.png',
        alt: 'Quattro parabole: due attraversano l’asse x due volte, una tocca in x = -1 e una fluttua sopra l’asse',
        caption:
          'Tutte e quattro le espressioni di prova tracciate insieme. Da sinistra a destra puoi leggere i tre casi del discriminante: due attraversamenti (due soluzioni reali), un solo contatto in x = −1 (una soluzione ripetuta) e nessun contatto con l’asse (nessuna soluzione reale).',
      },
      {
        src: '/images/learn/solve-quadratic-equations/graph-2.png',
        alt: 'La parabola y = x^2 - 4 da sola, una forma a U simmetrica che attraversa l’asse x in x = -2 e x = 2',
        caption:
          'La parabola y = x^2 − 4 tracciata da sola. Attraversa l’asse x in x = −2 e x = 2 — esattamente le due soluzioni di x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Che succede se la parabola non attraversa mai l’asse x?',
        a: 'Allora l’equazione non ha soluzioni reali — il discriminante è negativo. Per esempio, x² + 1 = 0 non ha soluzioni reali, e il suo grafico fluttua interamente sopra l’asse x. Le soluzioni sono numeri complessi, che il solo grafico non può mostrare.',
      },
      {
        q: 'Traccio y = x² e y = 4 separatamente, oppure y = x² − 4?',
        a: 'Vanno bene entrambe. Tracciare x^2 - 4 e leggerne gli zeri è la strada più diretta. Tracciare x^2 e 4 come due espressioni e trovarne i punti di intersezione dà le stesse risposte — le coordinate x delle intersezioni sono le soluzioni.',
      },
      {
        q: 'Cosa significa quando la parabola sfiora appena l’asse?',
        a: 'È una radice ripetuta (doppia): il discriminante è uguale a zero. La quadratica x^2 + 2*x + 1 tocca l’asse in x = −1, quindi la soluzione è x = −1 due volte, e la forma fattorizzata è (x + 1)².',
      },
    ],
    related: [
      '/it/learn/getting-started-graphing-calculator/',
      '/it/learn/find-roots-and-zeros/',
      '/it/examples/projectile-motion/',
      '/it/learn/function-transformations/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/math-functions/quadratic/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'derivative-at-a-point',
    title: 'Come trovare la derivata in un punto su una calcolatrice grafica',
    description: 'Trova la derivata in un punto con lo strumento della retta tangente: posizionalo sul tuo valore di x e leggi la pendenza sul grafico.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve',
        body: [
          'Per trovare la derivata di una funzione in un punto sulla nostra calcolatrice grafica, traccia la funzione e apri lo strumento della retta tangente del pannello di analisi. Posiziona la tangente sul valore di x che ti interessa — la pendenza di quella retta tangente è la derivata in quel punto.',
          'Per esempio, traccia x^3 - 3*x, metti la tangente in x = 2 e leggi la pendenza: è 9, in accordo con la regola del calcolo f′(x) = 3x² − 3 valutata in x = 2. Nessuna formula da digitare — lo strumento misura la pendenza della curva per te.',
          'L’idea dietro lo strumento è la stessa definizione che incontri in classe: la derivata è il limite delle pendenze delle rette secanti mentre i due punti si fondono. Lo strumento della tangente salta il limite e misura direttamente la pendenza finale. È per questo che il suo numero concorda con le regole di derivazione — calcola la stessa quantità, solo numericamente invece che simbolicamente. Aiuta pensare alla derivata come alla lettura di un tachimetro. Su un grafico distanza-tempo, la pendenza della tangente in un istante è la velocità in quell’istante; su una curva di profitto, è il profitto marginale di un’unità in più. Lo strumento della tangente trasforma qualsiasi domanda del tipo “quanto velocemente proprio ora” in un numero leggibile sullo schermo.',
        ],
      },
      {
        heading: 'Passo passo con lo strumento della tangente',
        body: [
          'Per prima cosa, digita la funzione in una riga di espressione — usa x^3 - 3*x come curva di prova. Poi apri il pannello di analisi e seleziona lo strumento della retta tangente, quindi scegli (o digita) il valore di x in cui vuoi la derivata. Compare una retta che aderisce alla curva in quel punto, etichettata con la sua pendenza.',
          'L’etichetta della pendenza è la tua risposta: è f′(a), il tasso di variazione istantaneo in x = a. Sposta la tangente lungo la curva e osserva la pendenza cambiare — dove la curva è ripida la pendenza è grande, dove si appiattisce la pendenza si riduce a zero.',
          'Se il tuo valore di x non è un numero tondo, digitalo esattamente invece di trascinare il punto. Per la derivata di sin(x) in x = pi/2, inserisci pi/2 come punto — la tangente giace piatta e la pendenza legge 0, confermando che l’onda sinusoidale raggiunge il picco lì. Digitare il punto evita l’oscillazione del trascinamento e dà la lettura più pulita. Assicurati che la tangente sia agganciata all’espressione giusta quando ne sono tracciate diverse. Con x^3 - 3*x, x^2 e sin(x) tutti sullo schermo, seleziona prima la curva e poi il punto — altrimenti la pendenza che leggi potrebbe appartenere alla funzione sbagliata. In caso di dubbio, nascondi temporaneamente le altre espressioni così che solo la curva bersaglio resti visibile.',
        ],
      },
      {
        heading: 'Vedi l’intera derivata con il grafico della derivata',
        body: [
          'Se invece di un punto vuoi la derivata ovunque, usa il grafico della derivata numerica nel pannello di analisi. Disegna una nuova curva che mostra f′(x) in tutta la finestra visibile — la funzione pendenza stessa.',
          'Leggi il grafico come leggeresti qualsiasi grafico: la sua altezza in x = a è la derivata in a. Per la curva di prova x^3 - 3*x, il grafico della derivata è la parabola rivolta verso l’alto 3x² − 3, che scende sotto l’asse tra x = −1 e x = 1, dove la curva originale pende verso il basso. Passare il cursore sul grafico della derivata in qualsiasi x dà la derivata di quel punto in forma numerica.',
          'Il grafico della derivata è anche il modo più rapido per vedere dove una funzione cresce o decresce: ovunque la curva della derivata sta sopra l’asse, l’originale sta salendo; ovunque sta sotto, l’originale sta scendendo. Gli zeri del grafico della derivata sono i punti di svolta dell’originale — un’immagine sola risponde a tre domande. Il grafico chiarisce anche una confusione comune: la derivata non è la retta tangente stessa, ma la pendenza di quella retta. Il grafico disegna ogni pendenza come un’altezza, convertendo la “ripidità” in un ordinario valore y che puoi leggere, confrontare e persino analizzare ulteriormente. Quella riformulazione è l’intera idea del calcolo in un’immagine sola.',
        ],
      },
      {
        heading: 'Un esempio svolto per verificare la comprensione',
        body: [
          'Prendi f(x) = x². La sua derivata è f′(x) = 2x, quindi in x = 3 la derivata dovrebbe essere 6. Traccia x^2, posiziona la tangente in x = 3 e conferma che lo strumento riporta una pendenza di 6. Questo controllo crea fiducia: ogni volta che il numero dello strumento corrisponde alla regola delle potenze imparata in classe, sai di starlo usando correttamente.',
          'Ora prova un punto in cui la risposta è zero. Sullo stesso grafico, sposta la tangente in x = 0 — il fondo della parabola. La tangente giace piatta, pendenza 0, che è esattamente dove si trova il minimo della funzione. Una derivata zero segna i punti di svolta di una curva liscia.',
          'Prova lo stesso controllo su una funzione trigonometrica. La derivata di sin(x) è cos(x), quindi in x = 0 la derivata dovrebbe essere cos(0) = 1. Traccia sin(x), posiziona la tangente in x = 0 e conferma che la pendenza legge 1 — l’onda attraversa l’origine a 45 gradi. Un esempio confermato per famiglia di funzioni crea l’abitudine di verificare prima di fidarsi. Tieni una piccola raccolta di esempi verificati: x^2 in x = 3 dà 6, sin(x) in x = 0 dà 1, ed e^x in x = 0 dà 1, poiché la derivata di e^x è sé stessa. Ogni volta che una nuova risposta sembra sospetta, riesegui uno di questi controlli — se lo strumento concorda con il valore noto, il metodo è solido e la sorpresa sta nella tua algebra, non nello strumento.',
        ],
      },
      {
        heading: 'Dove la derivata non esiste',
        body: [
          'Lo strumento della tangente mostra anche dove il calcolo si interrompe. Traccia abs(x) — la funzione valore assoluto a forma di V — e posiziona la tangente in x = 0. Lo strumento non riesce a stabilirsi su un’unica pendenza perché la curva ha un punto angoloso lì; la pendenza da sinistra è −1 e da destra è +1.',
          'Questa è matematica onesta, non un guasto dello strumento: la derivata in un punto angoloso o in una cuspide non esiste davvero. Se la lettura della pendenza salta o rifiuta di stabilizzarsi mentre sposti il punto, guarda il grafico — probabilmente hai trovato un punto angoloso.',
          'Lo stesso avvertimento vale per le tangenti verticali. Vicino a una di esse, la lettura della pendenza cresce senza limite mentre ti avvicini al punto — il grafico diventa quasi verticale, e nessun numero finito è la risposta giusta. Ogni volta che la lettura si comporta in modo selvaggio, fermati e guarda la forma: la geometria spiega sempre il numero.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^2', 'sin(x)'],
    keyTakeaways: [
      'La derivata in un punto è uguale alla pendenza della retta tangente lì.',
      'Usa lo strumento della retta tangente del pannello di analisi — posizionalo sul tuo valore di x e leggi la pendenza.',
      'Il grafico della derivata numerica disegna l’intera funzione pendenza f′(x) in una volta sola.',
      'Verifica con la regola delle potenze su una funzione nota (x² in x = 3 → pendenza 6).',
      'I punti angolosi come abs(x) in x = 0 non hanno derivata — lo strumento non riesce a stabilirsi su un’unica pendenza.',
    ],
    images: [
      {
        src: '/images/learn/derivative-at-a-point/graph-1.png',
        alt: 'Tre curve: x^3 - 3*x con una forma ondulata, la parabola x^2 e l’onda sin(x), tracciate insieme su un unico sistema di assi',
        caption:
          'Le tre curve di prova — x^3 − 3x, x^2 e sin(x) — tracciate insieme. Posiziona lo strumento della tangente su una qualsiasi di esse e la lettura della pendenza dà la derivata in quel punto.',
      },
      {
        src: '/images/learn/derivative-at-a-point/graph-2.png',
        alt: 'La curva y = x^3 - 3*x da sola, che scende a un minimo locale vicino a x = 1 e sale a un massimo locale vicino a x = -1',
        caption:
          'La curva y = x³ − 3x tracciata da sola. La derivata è zero nei due punti di svolta (x = −1 e x = 1), positiva dove la curva sale e negativa dove scende — lo strumento della tangente lo rende visibile punto per punto.',
      },
    ],
    faqs: [
      {
        q: 'Posso semplicemente digitare una formula di derivata come nDeriv?',
        a: 'La nostra calcolatrice non ha una funzione nDeriv() da digitare. Usa invece il pannello di analisi: lo strumento della retta tangente dà la derivata in un singolo punto, e il grafico della derivata numerica disegna f′(x) in tutta la finestra. I risultati sono gli stessi — cambia solo il metodo.',
      },
      {
        q: 'Quanto è accurata la pendenza riportata dallo strumento?',
        a: 'È una stima numerica della derivata vera, accurata fino a diverse cifre decimali per le funzioni lisce. Per i compiti e per controllare il tuo lavoro è di fatto esatta; se ti serve la risposta simbolica, deriva su carta e usa lo strumento per verificare.',
      },
      {
        q: 'Perché lo strumento della tangente si comporta in modo strano in un punto angoloso?',
        a: 'Perché la derivata lì non esiste. Nel punto angoloso di abs(x) in x = 0, la pendenza da sinistra è −1 e da destra è +1, quindi nessuna singola pendenza tangente è corretta. Il rifiuto dello strumento di stabilirsi è la risposta giusta.',
      },
    ],
    related: [
      '/it/learn/understanding-derivatives/',
      '/it/learn/tangent-line-at-a-point/',
      '/it/learn/getting-started-graphing-calculator/',
      '/it/learn/solve-quadratic-equations/',
      '/it/learn/find-local-minimum-and-maximum/',
      '/it/learn/increasing-and-decreasing-intervals/',
      '/it/math-functions/cubic/',
    ],
  },

  {
    slug: 'graph-step-functions',
    title: 'Come tracciare funzioni a gradini e la funzione massimo intero',
    description: 'Traccia funzioni a gradini con floor(x): la funzione massimo intero disegna una scala. Sintassi, traslazioni e tabelle spiegate passo passo.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve',
        body: [
          'Per tracciare la funzione massimo intero sulla nostra calcolatrice grafica, digita floor(x) in una riga di espressione. La funzione floor arrotonda ogni x all’intero inferiore più vicino, e il grafico risulta una scala: gradini piatti che saltano di 1 a ogni intero.',
          'Ciò che vedrai è una serie di segmenti orizzontali — floor(2.7) = 2, floor(3) = 3, floor(3.2) = 3 — con una discontinuità a salto a ogni numero intero. Quella forma a scala è la firma di ogni funzione a gradini.',
          'Le funzioni a gradini compaiono ovunque una quantità salti in corrispondenza di soglie: tariffe postali in base al peso, scaglioni fiscali in base al reddito, soglie di voto in base al punteggio. La calcolatrice le tratta come qualsiasi altra funzione — digita floor(x) e ottieni la scala — il che rende facile modellare queste situazioni e leggere i valori dai gradini.',
        ],
      },
      {
        heading: 'Cosa fa la funzione massimo intero',
        body: [
          'La funzione massimo intero, scritta ⌊x⌋ e chiamata anche funzione parte intera (floor), restituisce il più grande intero minore o uguale a x. Quindi floor(4.9) = 4, floor(4) = 4 e — il caso insidioso — floor(−1.2) = −2, perché −2 è il più grande intero che è ancora minore o uguale a −1.2.',
          'Ogni valore di output vale su un intero intervallo: floor(x) = 2 per ogni x da 2 fino a (ma escluso) 3. È per questo che il grafico è piatto tra gli interi e salta negli interi stessi — la funzione è costante su ciascun intervallo [n, n + 1).',
          'Il lato negativo è dove gli studenti restano sorpresi, quindi provalo nella tabella: floor(−0.3) = −1, non 0. Arrotondare per difetto significa verso meno infinito, non verso zero. La scala mantiene la sua forma, ma le etichette si spostano: il gradino all’altezza −1 copre [−1, 0), proprio come il gradino all’altezza 2 copre [2, 3).',
        ],
      },
      {
        heading: 'Leggere la scala sul grafico',
        body: [
          'Guarda da vicino ciò che la calcolatrice disegna in corrispondenza di un salto, per esempio in x = 2. Il segmento che arriva da sinistra sta all’altezza 1, e il segmento che inizia in x = 2 sta all’altezza 2. C’è un vero vuoto tra loro — una discontinuità a salto — che la calcolatrice mostra come un’interruzione nella scala, non come un connettore inclinato.',
          'Nell’intero esatto, la funzione assume il valore più alto: floor(2) = 2, poiché l’intervallo [2, 3) include il suo estremo sinistro. Ogni gradino include quindi il suo estremo sinistro ed esclude il suo estremo destro, un dettaglio che puoi confermare nella tabella dei valori qui sotto.',
          'Confronta con ceil(x), la funzione soffitto (ceiling), per affinare il quadro. Dove floor salta verso l’alto nell’intero, ceil è già saltata: ceil(2) = 2 ma anche ceil(1.9) = 2, quindi i suoi gradini stanno un’unità più in alto su ciascun intervallo aperto. Tracciare floor(x) e ceil(x) insieme mostra due scale spostate di esattamente uno — la differenza visiva tra arrotondare per difetto e arrotondare per eccesso.',
        ],
      },
      {
        heading: 'Traslare e scalare i gradini',
        body: [
          'Le stesse trasformazioni che spostano i grafici lisci spostano anche le scale. Digitare floor(x) + 2 solleva ogni gradino di 2, e floor(x - 3) sposta l’intera scala di 3 unità a destra. Per rendere i gradini più stretti o più larghi, scala all’interno: floor(2*x) mette due salti per unità, mentre floor(x/2) allunga ogni gradino a larghezza 2.',
          'Puoi anche cambiare l’altezza dei gradini. floor(2*x)/2 produce gradini di altezza 0.5 invece di 1 — i salti cadono ancora sui multipli di 0.5, solo alti la metà. Sperimenta combinando traslazioni e scale finché non riesci a prevedere la scala prima che la calcolatrice la disegni.',
          'I cursori rendono questa esplorazione veloce. Digita floor(x - h) + k e la calcolatrice trasforma h e k in cursori trascinabili — trascina h e la scala scivola a sinistra e a destra; trascina k e sale o scende. Osservare i salti muoversi mentre trascini collega istantaneamente l’algebra delle trasformazioni all’immagine.',
        ],
      },
      {
        heading: 'Verificare i valori con la tabella',
        body: [
          'In corrispondenza di un salto, il solo grafico non può dirti quale valore di estremo la funzione assume davvero — quindi apri la tabella dei valori. Una tabella per floor(x) mostra 1.99 → 1, 2 → 2, 2.01 → 2, confermando che il salto in x = 2 cade sul valore più alto.',
          'La tabella è anche il modo in cui leggi il comportamento unilaterale vicino a un gradino: i valori appena a sinistra dell’intero si avvicinano al gradino inferiore, mentre l’intero stesso e tutto ciò che sta appena a destra si trovano sul gradino superiore. Per le domande in stile “a tratti” su “quanto vale f(2)?” rispetto a “a cosa tende f vicino a 2?”, il grafico più la tabella danno la risposta completa.',
          'Un’avvertenza: non leggere mai un limite in corrispondenza di un salto dal solo grafico. Mentre x si avvicina a 2 da sinistra, floor(x) tende a 1; da destra, tende a 2 — quindi il limite bilatero non esiste. La tabella lo mostra chiaramente con le righe a 1.99 e 2.01, mentre il grafico mostra il vuoto. Le funzioni a gradini sono l’esempio classico del perché il comportamento unilaterale conta.',
        ],
      },
    ],
    tryExpressions: ['floor(x)', 'floor(2*x)/2', 'ceil(x)'],
    keyTakeaways: [
      'floor(x) è la funzione massimo intero — digitala direttamente; il grafico è una scala.',
      'Ogni gradino copre [n, n + 1): include l’estremo sinistro, esclude il destro.',
      'I salti negli interi sono discontinuità — la calcolatrice disegna interruzioni, non connettori.',
      'floor(x) + 2 sposta in su, floor(x - 3) sposta a destra, floor(2*x) restringe i gradini.',
      'Usa la tabella dei valori per confermare quale valore la funzione assume esattamente in corrispondenza di un salto.',
    ],
    images: [
      {
        src: '/images/learn/graph-step-functions/graph-1.png',
        alt: 'Tre grafici a scala: floor(x) con gradini unitari, floor(2*x)/2 con gradini di mezza altezza e ceil(x) con gradini spostati a destra',
        caption:
          'Tutte e tre le espressioni di prova insieme. floor(x) dà la classica scala unitaria, floor(2*x)/2 dà gradini alti la metà, e ceil(x) — la funzione soffitto — mostra la scala speculare che arrotonda per eccesso invece che per difetto.',
      },
      {
        src: '/images/learn/graph-step-functions/graph-2.png',
        alt: 'Il grafico a scala di y = floor(x) da solo, gradini piatti che salgono di 1 a ogni intero con interruzioni visibili nei salti',
        caption:
          'La funzione massimo intero y = floor(x) tracciata da sola. Ogni gradino orizzontale copre un’unità e la funzione salta di 1 a ogni intero — la forma che definisce una funzione a gradini.',
      },
    ],
    faqs: [
      {
        q: 'Qual è la differenza tra floor(x) e ceil(x)?',
        a: 'floor(x) arrotonda per difetto all’intero più vicino (floor(2.7) = 2), mentre ceil(x) arrotonda per eccesso (ceil(2.1) = 3). Sul grafico, la scala di ceil è l’immagine speculare: i suoi gradini stanno un’unità più in alto, poiché ceil(x) è uguale a floor(x) + 1 per ogni x non intero.',
      },
      {
        q: 'Perché ci sono vuoti nel grafico invece di linee verticali che collegano i gradini?',
        a: 'Perché la funzione non ha genuinamente valori tra i gradini in corrispondenza del salto — il grafico passa dall’altezza 1 appena a sinistra di x = 2 all’altezza 2 in x = 2, senza nulla in mezzo. Disegnare l’interruzione mostra onestamente la discontinuità a salto; una linea di collegamento implicherebbe valori che non esistono.',
      },
      {
        q: 'Posso tracciare una funzione a gradini personalizzata, come un tariffario di spedizione?',
        a: 'Sì, usando la soluzione parametrica per le funzioni a tratti: traccia un’espressione parametrica per ogni pezzo piatto (x = t, y = <prezzo>, con l’intervallo di t impostato sull’intervallo di quel pezzo). Ogni pezzo disegna il proprio segmento orizzontale, costruendo il tariffario gradino dopo gradino.',
      },
    ],
    related: [
      '/it/learn/graph-piecewise-functions/',
      '/it/learn/what-is-a-function/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/graphing-inequalities/',
      '/it/learn/getting-started-graphing-calculator/',
      '/it/math-functions/absolute-value/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'evaluate-functions-at-a-point',
    title: 'Come valutare una funzione in un punto su una calcolatrice grafica',
    description: 'Valuta una funzione in un punto: usa la tabella dei valori o traccia il grafico per rispondere a f(3) = ?. Flusso di lavoro rapido.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta breve',
        body: [
          'Per valutare una funzione in un punto — per rispondere a “f(3) = ?” — digita la funzione in una riga di espressione e apri la tabella dei valori. Trova la riga per il tuo valore di x e leggi la y corrispondente: quel numero è il valore della funzione in quel punto.',
          'Per f(x) = x² + 1, la riga della tabella per x = 3 legge 10, quindi f(3) = 10. La tabella fa la sostituzione per te, esattamente e istantaneamente, senza errori di calcolo.',
          'La sostituzione è tutto ciò che la calcolatrice sta facendo — sostituisce x con 3 in x² + 1 e calcola 9 + 1 = 10. Sapere questo ti mantiene al comando: la tabella fa sostituzioni veloci, non magia. Per le funzioni semplici, prova prima il calcolo mentale e usa la tabella per confermare; per quelle complicate come 2.7*sin(1.3) + sqrt(5), lascia fare alla tabella.',
        ],
      },
      {
        heading: 'Usare la tabella dei valori',
        body: [
          'La tabella dei valori elenca x da un lato e la f(x) calcolata dall’altro. Digita x^2 + 1 in una riga di espressione, apri la tabella e scorri o salta a x = 3 — la tabella mostra 10. Molte tabelle ti permettono di inserire direttamente uno specifico x, che è la strada più veloce quando ti serve un solo valore.',
          'La tabella brilla quando ti servono più valori alla volta: f(−2), f(−1), f(0), f(1), f(2) compaiono come cinque righe ordinate. Sono esattamente i dati che ti servono per abbozzare un grafico a mano o per riempire una tabella dei compiti, calcolati senza toccare un solo passaggio aritmetico.',
          'La maggior parte delle tabelle ti permette di impostare il passo — lo spazio tra righe consecutive di x. Un passo di 1 dà il reticolo intero; un passo di 0.5 riempie anche le metà. Quando cerchi dove una funzione attraversa lo zero, restringi il passo attorno al cambio di segno: le righe a 1.9, 2.0, 2.1 individuano l’attraversamento molto meglio delle righe a 1, 2, 3. Il passo è un controllo di zoom per la tabella.',
        ],
      },
      {
        heading: 'Tracciare il punto sul grafico',
        body: [
          'Se vuoi vedere il valore sulla curva stessa, passa il cursore o traccia lungo il grafico. Mentre ti muovi lungo x^2 + 1, un marcatore segue la curva e mostra le coordinate (x, y) in tempo reale — fermati in x = 3 e la lettura conferma (3, 10).',
          'Il tracciamento è particolarmente utile per i punti tra gli interi “comodi”, dove la tabella potrebbe non avere una riga. Fai scorrere il marcatore fino a x = 2.5 su x^2 + 1 e leggi y = 7.25 direttamente: il grafico ti dà valori che la tabella ha saltato.',
          'Il tracciamento ha un altro trucco: il marcatore resta attaccato alla curva, quindi non puoi leggere accidentalmente un punto fuori dal grafico. Negli schizzi su carta gli studenti spesso leggono male le altezze; la lettura di tracciamento (2.5, 7.25) garantisce che il punto sia esattamente sulla funzione. Usala ogni volta che una domanda chiede un valore “dal grafico”.',
        ],
      },
      {
        heading: 'Valori esatti e input speciali',
        body: [
          'Alcuni input meritano risposte esatte piuttosto che decimali. Digita sin(x), apri la tabella e guarda x = pi/2: il valore è 1, esattamente ciò che prevede il cerchio unitario. La calcolatrice intende pi come una costante, quindi sin(pi/2) viene valutato a partire dall’input esatto e dà la risposta pulita.',
          'Fai attenzione alle restrizioni di dominio allo stesso modo. Traccia sqrt(x) e controlla la tabella in x = −4: non c’è un valore reale, perché la radice quadrata di un numero negativo non è reale. La riga vuota o di errore della tabella è la calcolatrice che ti dice che −4 è fuori dal dominio della funzione — un fatto da notare prima di dare per scontato che ogni x abbia una risposta.',
          'Anche le frazioni funzionano come input. Valuta sin(x) in x = pi/6 nella tabella e ottieni 0.5 — il valore esatto dal cerchio unitario, senza polvere decimale. Poiché pi è memorizzato come una vera costante anziché come 3.14159, le valutazioni agli angoli speciali risultano pulite. Questo rende la tabella uno strumento legittimo per controllare i compiti di trigonometria, non solo approssimazioni decimali.',
        ],
      },
      {
        heading: 'Perché conta: la notazione di funzione',
        body: [
          'Ogni domanda del tipo “f(3) = ?” è la stessa idea vestita da notazione di funzione: il 3 entra nella regola, l’output esce. Valutare sulla calcolatrice rafforza questo — la riga di espressione contiene la regola f, e la tabella o il tracciamento le forniscono gli input.',
          'Questa è l’abilità alla base di argomenti più grandi: controllare se un punto giace su un grafico (la tabella dà y = 10 in x = 3?), testare soluzioni candidate di equazioni e costruire le coppie ordinate (3, 10) che diventano punti su uno schizzo disegnato a mano. Padroneggia la valutazione e il resto del lavoro sulle funzioni diventa più facile.',
          'La valutazione è anche il motore dentro la risoluzione delle equazioni. Per controllare se x = 2 risolve x² − 3x + 2 = 0, valuta x^2 - 3*x + 2 in x = 2: la tabella legge 0, quindi 2 è confermato come soluzione. Ogni passaggio “sostituisci di nuovo” che il tuo insegnante ti chiede è una valutazione — e ora hai un modo veloce e affidabile per farla.',
        ],
      },
    ],
    tryExpressions: ['x^2 + 1', 'sin(x)', 'sqrt(x)'],
    keyTakeaways: [
      'Digita la funzione, apri la tabella dei valori e leggi f(x) per il tuo x.',
      'Inserisci direttamente uno specifico x nella tabella per la ricerca più veloce di un singolo valore.',
      'Traccia o passa il cursore lungo il grafico per leggere i valori tra le righe della tabella.',
      'Costanti come pi funzionano nella tabella — sin(pi/2) viene valutato esattamente a 1.',
      'Una riga vuota o di errore nella tabella significa che l’x è fuori dal dominio della funzione.',
    ],
    images: [
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-1.png',
        alt: 'Tre curve tracciate insieme: la parabola x^2 + 1, l’onda sin(x) e la curva radice quadrata sqrt(x) che parte dall’origine',
        caption:
          'Tutte e tre le espressioni di prova tracciate insieme: la parabola x² + 1, l’onda sinusoidale sin(x) e la semicurva di sqrt(x) che parte dall’origine. Apri la tabella con una qualsiasi di queste tracciate per valutarla in qualsiasi x.',
      },
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-2.png',
        alt: 'La parabola y = x^2 + 1 da sola, una forma a U con il punto più basso in (0, 1)',
        caption:
          'La parabola y = x² + 1 tracciata da sola. La sua tabella legge f(3) = 10 — trova la riga x = 3 e la colonna y dà direttamente il valore valutato.',
      },
    ],
    faqs: [
      {
        q: 'Come valuto f(3) se la mia funzione usa la notazione di funzione?',
        a: 'La calcolatrice non ha bisogno della parte f(x) = — digita solo la regola, x^2 + 1, in una riga di espressione. Poi la tabella dei valori o la lettura di tracciamento ti dà f(3) in x = 3.',
      },
      {
        q: 'E se il valore di x che mi serve non è nella tabella?',
        a: 'Inseriscilo direttamente se la tua tabella consente valori di x personalizzati, oppure traccia lungo il grafico: sposta il marcatore sul tuo x e leggi la lettura live (x, y). Il tracciamento funziona per qualsiasi x nella finestra visibile, inclusi i decimali saltati dalla tabella.',
      },
      {
        q: 'La calcolatrice può mostrare risposte esatte come √2 invece di 1.414?',
        a: 'La tabella e il tracciamento danno valori decimali. Per forme esatte come sin(pi/2) = 1, l’input usa la costante esatta pi e il risultato è il valore pulito; per output irrazionali come sqrt(2), ottieni l’approssimazione decimale.',
      },
    ],
    related: [
      '/it/learn/what-is-a-function/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/getting-started-graphing-calculator/',
      '/it/learn/solve-quadratic-equations/',
      '/it/learn/find-roots-and-zeros/',
      '/it/math-functions/cubic/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'estimate-limits-with-table',
    title: 'Come stimare i limiti con una calcolatrice grafica (metodo della tabella)',
    description: 'Stima i limiti con la tabella dei valori: campiona x da entrambi i lati, lavora su tre esempi classici e scopri cosa una tabella può dimostrare.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: costruisci una tabella da entrambi i lati',
        body: [
          'Un limite chiede a quale valore tende una funzione mentre x si avvicina a un certo numero — e una calcolatrice grafica lo stima valutando la funzione in valori di x che si avvicinano sempre più a quel numero sia da sinistra che da destra. Se gli output si assestano verso lo stesso numero da entrambi i lati, quel numero è la tua stima del limite.',
          'Lo strumento per farlo è la tabella dei valori: invece di indovinare dal grafico, leggi numeri calcolati reali. Apri il pannello di analisi, scegli la tabella dei valori e inserisci valori di x come 0.9, 0.99, 0.999 sul lato sinistro di x = 1 e 1.001, 1.01, 1.1 sul lato destro. Quando i valori di y convergono allo stesso valore da entrambe le direzioni, hai una stima affidabile — ma una stima, non una dimostrazione, come spiega la sezione 4.',
        ],
      },
      {
        heading: 'Passo passo: il classico esempio (x^2 − 1)/(x − 1)',
        body: [
          'Digita (x^2-1)/(x-1) come espressione cartesiana. Prova a valutarla in x = 1 e la calcolatrice si rifiuta — la divisione per zero è indefinita lì, quindi la funzione ha un buco in x = 1. Ma il limite chiede a cosa tende la funzione vicino a x = 1, non a quanto vale in x = 1, e sono due domande diverse.',
          'Apri la tabella dei valori e inserisci 0.9, 0.99, 0.999, poi 1.001, 1.01, 1.1. Gli output leggono 1.9, 1.99, 1.999, 2.001, 2.01, 2.1 — si chiudono su 2 da entrambi i lati. L’algebra lo conferma: per x ≠ 1 l’espressione si semplifica a x + 1. Quindi il limite mentre x tende a 1 è 2, anche se la funzione stessa è indefinita lì. Questo è l’intero senso dei limiti: il comportamento vicino a un punto, indipendente dal comportamento nel punto.',
          'Un secondo classico appartiene al tuo bagaglio: sin(x)/x mentre x tende a 0. La funzione è indefinita in 0, ma la tabella a 0.1, 0.01, 0.001 legge 0.9983, 0.99998, 0.9999998 — si avvicina a 1. Questo limite è famoso perché nessuna algebra lo semplifica; la tabella è genuinamente il modo in cui la maggior parte degli studenti lo incontra per la prima volta, e il grafico conferma il picco liscio in (0, 1).',
        ],
      },
      {
        heading: 'Perché entrambi i lati contano',
        body: [
          'Un limite bilatero esiste solo quando gli avvicinamenti da sinistra e da destra concordano. Traccia abs(x)/x e costruisci una tabella attorno a x = 0: da destra (0.1, 0.01, 0.001) ogni output è 1, e da sinistra (−0.1, −0.01, −0.001) ogni output è −1. I due lati si rifiutano di concordare, quindi il limite mentre x tende a 0 non esiste.',
          'Questo è il passo che i principianti saltano: leggere un solo lato e dichiarare vittoria. Campiona sempre entrambi. Nella nostra calcolatrice la tabella ti permette di mescolare liberamente i valori di x, quindi metti i valori del lato sinistro e del lato destro nella stessa tabella e osserva se gli output marciano verso un unico numero condiviso o si dividono in due schieramenti. Una divisione significa che non c’è limite bilatero — ed è una risposta vera, non un fallimento del metodo.',
          'I limiti unilaterali meritano la stessa cura. A volte un problema chiede specificamente il limite da destra (scritto con un piccolo apice +) o da sinistra — per esempio, il limite destro di abs(x)/x in 0 è 1, mentre il limite sinistro è −1. Nella tabella, questo significa semplicemente leggere solo i valori sul lato richiesto. I limiti bilaterali richiedono che entrambi i limiti unilaterali esistano e concordino; quando un libro di testo chiede un limite unilaterale, metà della tabella è l’intera risposta.',
        ],
      },
      {
        heading: 'Ciò che una tabella non può dimostrare',
        body: [
          'Una calcolatrice valuta un numero finito di punti; un limite è un’affermazione su infiniti punti. Per 1/x vicino a x = 0, la tabella mostra output come 10, 100, 1000 a destra e −10, −100, −1000 a sinistra — la funzione esplode in direzioni opposte, quindi non c’è un limite finito. La tabella lo suggerisce fortemente, ma la conclusione che cresce senza limite è il tuo giudizio matematico, non qualcosa che la tabella ha dimostrato.',
          'Peggio ancora, le tabelle possono ingannare per funzioni oscillanti come sin(1/x) vicino a 0, che oscilla tra −1 e 1 per sempre — pochi punti campionati potrebbero suggerire accidentalmente uno schema che non c’è. Tratta la tabella come evidenza, abbinala al grafico e riserva la parola dimostrare all’algebra: la calcolatrice stima, e tu concludi.',
        ],
      },
      {
        heading: 'Abbina la tabella al grafico',
        body: [
          'Il flusso di lavoro più forte usa entrambe le viste. Traccia (x^2-1)/(x-1) insieme alla retta orizzontale y = 2 (prova le espressioni qui sotto): la curva abbraccia la retta ovunque tranne il buco in x = 1, che il grafico rivela e la tabella da sola nasconde. Nel frattempo sin(x)/x mostra un picco liscio di 1 in x = 0 in entrambe le viste, confermando la tabella numericamente.',
          'Un’abitudine pratica: ogni volta che una tabella suggerisce un limite, ingrandisci il grafico attorno a quel punto e controlla che l’immagine concordi — nessun asintoto nascosto, nessuna oscillazione, nessun comportamento diviso. Quando entrambe le viste raccontano la stessa storia, la tua stima è solida quanto può esserlo un’evidenza numerica. Per il lato asintoti di questa storia, vedi l’articolo sugli asintoti.',
          'Un consiglio pratico: scegli i tuoi valori di x geometricamente, non aritmeticamente. Valori come 0.9, 0.99, 0.999 si avvicinano all’obiettivo dieci volte più velocemente a ogni passo, quindi tre voci rivelano la tendenza che dieci valori equidistanti sfocerebbero. Se gli output si stabilizzano alle cifre decimali che ti interessano, fermati — più cifre costano tempo senza aggiungere intuizione. E quando un limite coinvolge l’infinito stesso, come 1/x mentre x cresce, lo stesso metodo funziona al contrario: metti in tabella x = 10, 100, 1000 e osserva gli output 0.1, 0.01, 0.001 assestarsi verso 0.',
        ],
      },
    ],
    tryExpressions: ['(x^2-1)/(x-1)', '2', 'sin(x)/x'],
    keyTakeaways: [
      'Un limite si stima valutando la funzione in valori di x che si avvicinano all’obiettivo sia da sinistra che da destra.',
      'Per (x^2-1)/(x-1), i valori della tabella 1.9, 1.99, 1.999, … e 2.001, 2.01, 2.1, … convergono a 2 — il limite in x = 1.',
      'Un limite bilatero esiste solo se entrambi i lati concordano; abs(x)/x tende a 1 da destra e a −1 da sinistra, quindi il suo limite in 0 non esiste.',
      'Le tabelle suggeriscono ma non dimostrano mai: 1/x esplode vicino a 0 e sin(1/x) oscilla per sempre, casi in cui il solo campionamento può ingannare.',
      'Controlla sempre la tabella con il grafico — la tabella dà precisione, il grafico rivela buchi, asintoti e oscillazioni.',
    ],
    images: [
      {
        src: '/images/learn/estimate-limits-with-table/graph-1.png',
        alt: 'Grafico di (x^2-1)/(x-1) con la retta y = 2 e sin(x)/x, che mostra entrambe le funzioni avvicinarsi ai loro limiti',
        caption:
          'Le espressioni (x^2-1)/(x-1), y = 2 e sin(x)/x tracciate insieme. Nota la prima curva che abbraccia y = 2 tranne il buco in x = 1, e sin(x)/x che raggiunge il picco in (0, 1).',
      },
      {
        src: '/images/learn/estimate-limits-with-table/graph-2.png',
        alt: 'Grafico di (x^2-1)/(x-1) da solo, una curva simile a una retta con un buco in x = 1',
        caption:
          'La funzione (x^2-1)/(x-1) da sola. La curva segue y = x + 1 ovunque tranne il buco in (1, 2), che il metodo della tabella rileva numericamente.',
      },
    ],
    faqs: [
      {
        q: 'Una funzione può avere un limite in un punto in cui è indefinita?',
        a: 'Sì — il limite descrive il comportamento vicino al punto, non nel punto. (x^2-1)/(x-1) è indefinita in x = 1, eppure il suo limite lì è 2, perché i valori vicini da entrambi i lati tendono tutti a 2.',
      },
      {
        q: 'Quanti valori di tabella bastano?',
        a: 'Non c’è un numero magico. Usane diversi per lato, ciascuno circa dieci volte più vicino del precedente (0.9, 0.99, 0.999, …), e fermati quando gli output si stabilizzano alla precisione che ti serve. Se non si stabilizzano mai, anche questo è un’informazione.',
      },
      {
        q: 'Perché non leggere semplicemente il limite dal grafico?',
        a: 'Puoi farlo, e dovresti controllare — ma i grafici hanno una risoluzione in pixel limitata, mentre una tabella dà valori calcolati esatti come 1.999 contro 2.001. La tabella è lo strumento più preciso; il grafico è la panoramica migliore.',
      },
    ],
    related: [
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/asymptotes-explained/',
      '/it/learn/holes-in-rational-functions/',
      '/it/learn/evaluate-functions-at-a-point/',
      '/it/math-functions/reciprocal/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'line-of-best-fit',
    title: 'Come trovare la retta di regressione su una calcolatrice grafica',
    description: 'Nessun pulsante di regressione qui: traccia i dati come punti, aggiungi y = m*x + b e trascina i cursori finché la retta non si adatta.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta — e un limite onesto',
        body: [
          'Una retta di regressione è la retta che riassume al meglio la tendenza in una nuvola di punti dati. Su alcune calcolatrici la calcoli con un comando di regressione (STAT, poi CALC, poi LinReg); la nostra calcolatrice non ha un modulo di statistica o regressione, quindi non può calcolare quella retta per te. Ciò che può fare è meglio per imparare: tracci i tuoi dati come punti, aggiungi l’espressione m*x + b e trascini i cursori di m e b finché la retta non attraversa il centro dei punti a occhio.',
          'Il risultato è una retta adattata, non la retta dei minimi quadrati — adattare a occhio è una stima, e due persone possono arrivare a rette leggermente diverse. Quell’onestà è il punto: vedi esattamente cosa significa migliore (la retta che bilancia i punti sopra e sotto di essa) invece di fidarti di un numero da scatola nera. Per dati approssimativamente lineari, la retta a occhio e la vera retta di regressione di solito finiscono vicine.',
        ],
      },
      {
        heading: 'Cosa significa davvero migliore approssimazione',
        body: [
          'La definizione formale: la retta di regressione, o retta dei minimi quadrati, è la retta che minimizza la somma delle distanze verticali al quadrato — i residui — tra la retta e i punti dati. Elevare al quadrato punisce gli errori grandi più di quelli piccoli, quindi la retta segue la tendenza generale anziché inseguire un singolo valore anomalo.',
          'Non ti serve la formula per usare l’idea. Un buon adattamento significa che i punti si sparpagliano uniformemente sopra e sotto la retta senza alcuna curva evidente rimasta. Se i punti formano una curva, nessuna retta si adatta bene — ed è il segnale che un modello lineare è il modello sbagliato, qualcosa che un pulsante di regressione non ti direbbe mai.',
          'I due numeri che leggi dai cursori hanno significati semplici. La pendenza m è la variazione prevista di y per ogni aumento di un’unità di x — nell’esempio dello studio, circa 6.5 punti di test per ora di studio. L’intercetta b è la y prevista quando x = 0, che ha senso solo se x = 0 si trova vicino ai tuoi dati; prevedere punteggi per zero ore di studio da questa retta è un’estrapolazione, ed è lì che i modelli lineari sbagliano più spesso.',
        ],
      },
      {
        heading: 'Il flusso di lavoro usato dalle altre calcolatrici (conoscenza di base)',
        body: [
          'Su una calcolatrice in stile TI il flusso di lavoro classico è: inserisci i dati come due liste in STAT EDIT, apri STAT CALC, scegli LinReg(ax+b) e leggi la pendenza a, l’intercetta b e il coefficiente di correlazione r. Vale la pena sapere che esiste, perché i libri di testo e gli esami spesso lo danno per scontato, e il confronto ti aiuta a capire cosa sostituisce il nostro flusso di lavoro con i cursori.',
          'Ma nota ciò che il pulsante nasconde: la macchina sceglie la retta, e gli studenti copiano i numeri senza chiedersi se una retta fosse appropriata. Il nostro flusso di lavoro con i cursori lascia quel giudizio a te — decidi tu che l’adattamento sembra giusto, leggi m e b dai cursori e puoi vedere immediatamente quando i dati si rifiutano di essere dritti.',
        ],
      },
      {
        heading: 'Adattare a occhio nella nostra calcolatrice, passo passo',
        body: [
          'Per prima cosa, inserisci i tuoi dati come espressioni di punti — un’espressione di punto per ogni coppia (x, y). Prendi cinque studenti con ore di studio e punteggi di test: (1, 52), (2, 58), (3, 65), (4, 71), (5, 78). I punti appaiono come un grafico a dispersione. Poi aggiungi l’espressione cartesiana m*x + b: poiché m e b sono identificatori liberi, diventano automaticamente variabili cursore che puoi trascinare.',
          'Trascina m per impostare l’inclinazione e b per impostare l’altezza finché la retta non attraversa il centro della nuvola, con circa tanti punti sopra quanti sotto e nessuna curva sistematica rimasta. Leggi i valori finali di m e b dai cursori — sono la tua pendenza e intercetta adattate. Per i dati delle ore di studio sopra, un attento adattamento a occhio arriva vicino a m = 6.5 e b = 45: ogni ora di studio in più prevede circa 6.5 punti in più, a partire da una base vicina a 45.',
          'Due consigli pratici. Primo, parti con i cursori a m = 1 e b = 0, e regola prima m e poi b: sistema l’inclinazione, poi solleva o abbassa la retta al suo posto. Secondo, imposta la finestra per adattarla ai tuoi dati prima di adattare — se i punti sono schiacciati in un angolo, ogni retta sembra uguale. Una buona finestra mostra l’intera nuvola con un piccolo margine, il che rende il giudizio a occhio drasticamente più facile.',
        ],
      },
      {
        heading: 'Giudicare l’adattamento con i residui',
        body: [
          'Dopo l’adattamento, apri la tabella dei valori per la tua retta ai valori di x dei dati e confronta ogni y prevista con la y misurata. Le differenze — misurata meno prevista — sono i residui. Residui buoni sono piccoli e non mostrano alcuno schema: più, meno, più, meno senza un ordine particolare.',
          'Un controllo concreto dei residui sui dati dello studio: con m = 6.5 e b = 45, le previsioni in x = 1, 2, 3, 4, 5 sono 51.5, 58, 64.5, 71, 77.5, contro i valori misurati 52, 58, 65, 71, 78 — residui 0.5, 0, 0.5, 0, 0.5. Sono minuscoli e non mostrano alcuno schema, che è esattamente l’aspetto di un adattamento lineare affidabile. Se i tuoi residui sono dieci volte più grandi o marciano in una sequenza chiara, continua a regolare i cursori.',
          'Se i residui iniziano negativi, diventano positivi e poi tornano negativi, i dati si curvano e una retta è il modello sbagliato — prova invece una quadratica. Questo controllo dei residui è la stessa diagnostica usata dagli statistici professionisti, e funziona altrettanto bene su un adattamento a occhio. Ricorda il limite: la tua retta è una stima visiva, quindi riportala come un’approssimazione (circa 6.5 punti per ora), non come una statistica calcolata.',
        ],
      },
    ],
    tryExpressions: ['m*x + b', '2*x + 1'],
    keyTakeaways: [
      'La nostra calcolatrice non ha un comando di regressione; il flusso di lavoro onesto è tracciare i punti, aggiungere y = m*x + b e trascinare i cursori di m e b finché la retta non si adatta a occhio.',
      'La retta di regressione (minimi quadrati) minimizza la somma delle distanze verticali al quadrato — i residui — tra la retta e i punti.',
      'Un buon adattamento ha i punti sparsi uniformemente sopra e sotto la retta; m è la variazione prevista di y per unità di x, e b è la y prevista quando x = 0.',
      'Controlla i residui — misurata meno prevista — nella tabella dei valori; uno schema nei residui significa che una retta è il modello sbagliato.',
      'Gli adattamenti a occhio sono stime: riportali come approssimazioni e usa un software statistico adeguato quando la precisione conta.',
    ],
    images: [
      {
        src: '/images/learn/line-of-best-fit/graph-1.png',
        alt: 'Grafico a dispersione di punti dati con una retta adattata y = m*x + b che attraversa il centro dei punti',
        caption:
          'Punti dati tracciati con la retta adattata y = m*x + b. Trascina i cursori di m e b finché la retta non attraversa il centro della nuvola, bilanciando i punti sopra e sotto.',
      },
      {
        src: '/images/learn/line-of-best-fit/graph-2.png',
        alt: 'La retta y = m*x + b mostrata da sola con i suoi cursori di pendenza e intercetta',
        caption:
          'La retta cursore y = m*x + b da sola. Regolare m cambia l’inclinazione e b cambia l’altezza — i due controlli di qualsiasi adattamento lineare.',
      },
    ],
    faqs: [
      {
        q: 'Perché la calcolatrice non calcola semplicemente la retta di regressione?',
        a: 'La nostra calcolatrice è uno strumento di grafici, non un pacchetto di statistica — non ha un modulo LinReg o di statistica per liste. Il flusso di lavoro con i cursori sostituisce il pulsante con il giudizio: adatti la retta a occhio, il che insegna cosa significa migliore approssimazione invece di nasconderlo.',
      },
      {
        q: 'Adattare a occhio è abbastanza accurato?',
        a: 'Per dati approssimativamente lineari, un attento adattamento a occhio di solito arriva vicino alla retta dei minimi quadrati — abbastanza vicino per stime dei compiti e per decidere se un modello lineare ha senso. Per analisi pubblicate, usa un software statistico adeguato e riporta il metodo.',
      },
      {
        q: 'E se i punti formano una curva?',
        a: 'Allora nessuna retta si adatta bene, e i residui mostreranno uno schema — per esempio, negativi, poi positivi, poi di nuovo negativi. Quello schema ti sta dicendo di provare un modello curvo come una quadratica; non forzare una retta attraverso dati curvi.',
      },
    ],
    related: [
      '/it/learn/estimate-limits-with-table/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/evaluate-functions-at-a-point/',
      '/it/learn/function-transformations/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'amplitude-period-phase-shift',
    title: 'Ampiezza, periodo e sfasamento: tracciare le trasformazioni di seno e coseno',
    description: 'Digita A*sin(B*(x − C)) + D e trascina quattro cursori per vedere cosa fanno ampiezza, periodo, sfasamento e traslazione verticale.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: un’espressione, quattro cursori',
        body: [
          'Digita A*sin(B*(x - C)) + D come espressione cartesiana. Poiché A, B, C e D sono identificatori liberi, ciascuno diventa automaticamente un cursore che puoi trascinare — e ogni cursore controlla esattamente una caratteristica dell’onda: A l’altezza, B la frequenza, C la posizione orizzontale, D la posizione verticale. Trascina uno alla volta e osserva cosa cambia; quel singolo esperimento insegna più di qualsiasi definizione.',
          'I quattro numeri hanno nomi standard: l’ampiezza è |A| (metà dell’altezza totale dell’onda), il periodo è 2*π/|B| (la lunghezza di un ciclo completo), lo sfasamento è C (di quanto l’onda scivola a sinistra o a destra) e D è la traslazione verticale (la retta media attorno a cui oscilla l’onda). Tutto ciò che segue è solo lo sviluppo di questi quattro fatti.',
        ],
      },
      {
        heading: 'Ampiezza e traslazione verticale: A e D',
        body: [
          'L’ampiezza |A| misura quanto l’onda oscilla sopra e sotto la sua retta media. Con D = 0, il grafico di 2*sin(x) raggiunge y = 2 e y = −2 — alto il doppio di sin(x). Una A negativa, come −2*sin(x), capovolge l’onda; l’ampiezza è comunque |−2| = 2, perché l’ampiezza è una distanza e non è mai negativa.',
          'D fa scivolare l’intera onda su o giù: la retta media si sposta da y = 0 a y = D, e l’onda oscilla tra D − |A| e D + |A|. Quindi 2*sin(x) + 1 oscilla tra −1 e 3. Trascina il cursore di D e nota che la forma non cambia mai — la traslazione verticale è pura traslazione, indipendente da tutto il resto.',
          'Prova a leggerne una a freddo: per y = 3*sin(x) − 2, l’ampiezza è 3, la retta media è y = −2 e l’onda oscilla tra −5 e 1. Inseriscila, poi trascina A da 3 a 1 e osserva la banda restringersi verso la retta media — la retta media stessa non si muove mai, perché A e D sono controlli indipendenti. Questa indipendenza è l’intero motivo per cui vale la pena imparare la forma a quattro parametri: ogni cursore fa esattamente un lavoro.',
        ],
      },
      {
        heading: 'Periodo: B comprime e allunga',
        body: [
          'Il periodo di sin(x) è 2π — un’onda completa ogni 2π unità. Moltiplicare l’input per B comprime (|B| > 1) o allunga (|B| < 1) l’onda orizzontalmente, e il nuovo periodo è 2*π/|B|. Per 2*sin(3*x) il periodo è 2π/3, quindi tre onde complete stanno nello spazio dove prima ne stava una.',
          'Osserva il cursore di B: mentre B cresce, più onde si affollano nella stessa finestra mentre l’altezza non cambia mai. Una B negativa, come sin(−x), specchia l’onda da sinistra a destra — che per il seno equivale a −sin(x) — e la formula del periodo usa |B| perché un periodo, come un’ampiezza, è sempre positivo.',
          'Una confusione frequente: B non è esattamente il numero di onde per unità di 2π — l’affermazione precisa è che esattamente |B| cicli completi stanno in ogni finestra larga 2π. Per B = 3, tre onde occupano da 0 a 2π; per B = 0.5, una singola onda si allunga da 0 a 4π. Se vuoi un’onda che completi esattamente 5 cicli tra 0 e 2π, imposta B = 5 — e la formula del periodo 2π/5 conferma che ogni ciclo è largo 2π/5.',
        ],
      },
      {
        heading: 'Sfasamento: C fa scivolare l’onda lateralmente',
        body: [
          'L’espressione sin(B*(x − C)) sposta l’onda orizzontalmente di C: una C positiva la sposta a destra, una C negativa a sinistra. È la stessa inversione dentro le parentesi delle trasformazioni generali di funzione — ciò che sembra una sottrazione sposta il grafico a destra. In 2*sin(3*(x − π/4)) + 1, lo sfasamento è π/4 verso destra.',
          'Mettendo tutto insieme su quell’esempio: ampiezza 2, periodo 2π/3, sfasamento π/4 a destra, retta media y = 1, quindi l’onda oscilla tra −1 e 3. Leggi qualsiasi seno trasformato in questo modo — A, B, C, D in ordine — e puoi abbozzarlo senza toccare la calcolatrice.',
          'Fai attenzione alla forma fattorizzata: lo sfasamento è C solo quando l’espressione è scritta come B*(x − C). In 2*sin(3*x − π/4), lo spostamento non è π/4 — raccogli prima il 3 per ottenere 2*sin(3*(x − π/12)), rivelando uno spostamento a destra di π/12. Questo è il singolo errore di algebra più comune con gli sfasamenti, e la forma con i cursori A*sin(B*(x - C)) + D esiste proprio per tenerti nella forma fattorizzata sicura.',
        ],
      },
      {
        heading: 'Il coseno segue le stesse regole',
        body: [
          'Tutto quanto sopra vale per il coseno: A*cos(B*(x − C)) + D ha ampiezza |A|, periodo 2π/|B|, sfasamento C e retta media y = D. L’unica differenza è la forma iniziale — il coseno inizia dal suo massimo mentre il seno inizia dalla sua retta media in salita.',
          'Infatti, uno sfasamento trasforma l’uno nell’altro: cos(x) = sin(x + π/2). Se i tuoi dati iniziano da un picco, scegli il coseno; se iniziano a metà salita, scegli il seno — poi regola A, B, C, D esattamente allo stesso modo. Confronta la tua onda trasformata con il seno genitore sin(x) usando le espressioni qui sotto per vedere l’effetto di ciascun parametro isolatamente.',
          'Puoi anche lavorare al contrario: data un’onda tracciata, misura i parametri. La retta media D è a metà strada tra il massimo e il minimo; l’ampiezza A è la distanza dalla retta media a uno qualsiasi degli estremi; il periodo è la distanza orizzontale tra due picchi adiacenti, che dà B = 2π/periodo; e lo sfasamento è di quanto il primo picco si trova rispetto a dove sin(x) raggiunge il picco. Usa i marcatori di min e max del pannello di analisi per leggere gli estremi con precisione, e puoi ricostruire l’intera formula dall’immagine.',
        ],
      },
    ],
    tryExpressions: ['A*sin(B*(x - C)) + D', 'sin(x)'],
    keyTakeaways: [
      'y = A*sin(B*(x − C)) + D mette ogni caratteristica dell’onda sul proprio cursore: A ampiezza, B frequenza, C sfasamento, D traslazione verticale.',
      'Ampiezza = |A|, metà dell’altezza da picco a valle; periodo = 2π/|B|, la lunghezza di un ciclo completo.',
      'Una C positiva sposta l’onda a destra e una C negativa a sinistra; D sposta la retta media a y = D, quindi l’onda copre da D − |A| a D + |A|.',
      'Il coseno segue regole identiche — cos(x) = sin(x + π/2), quindi uno sfasamento converte l’uno nell’altro.',
      'Leggi qualsiasi seno trasformato nell’ordine A, B, C, D per abbozzare ampiezza, periodo, spostamento e retta media senza la calcolatrice.',
    ],
    images: [
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-1.png',
        alt: 'L’onda trasformata A*sin(B*(x - C)) + D tracciata con la funzione genitore sin(x) per confronto',
        caption:
          'A*sin(B*(x - C)) + D insieme a sin(x). Trascina i cursori A, B, C, D uno alla volta per isolare l’effetto di ampiezza, periodo, sfasamento e traslazione verticale.',
      },
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-2.png',
        alt: 'L’espressione A*sin(B*(x - C)) + D tracciata da sola come un’onda sinusoidale trasformata',
        caption:
          'A*sin(B*(x - C)) + D da sola. L’ampiezza |A| imposta l’altezza, 2π/|B| imposta il periodo, C imposta lo sfasamento e D imposta la retta media.',
      },
    ],
    faqs: [
      {
        q: 'Qual è la differenza tra sfasamento e periodo?',
        a: 'Il periodo (2π/|B|) è la lunghezza di un ciclo d’onda — quanto è compressa l’onda. Lo sfasamento (C) è dove inizia l’onda — di quanto scivola a sinistra o a destra. Cambiare B non sposta mai l’onda lateralmente; cambiare C non cambia mai la sua larghezza.',
      },
      {
        q: 'L’ampiezza può essere negativa?',
        a: 'No — l’ampiezza è definita come |A|, una distanza, quindi è sempre non negativa. Una A negativa capovolge l’onda verticalmente (2*sin(x) contro −2*sin(x) sono immagini speculari), ma entrambe hanno ampiezza 2.',
      },
      {
        q: 'Perché (x − C) sposta il grafico a destra invece che a sinistra?',
        a: 'Perché lo spostamento chiede dove l’onda raggiunge il valore che raggiungeva in 0. Perché sin(x − π/4) sia uguale a sin(0), serve x = π/4 — un punto a destra. Dentro le parentesi, la direzione orizzontale sembra sempre invertita.',
      },
    ],
    related: [
      '/it/learn/line-of-best-fit/',
      '/it/learn/function-transformations/',
      '/it/math-functions/sine/',
      '/it/math-functions/cosine/',
      '/it/examples/trigonometric-interference/',
      '/it/graphing-calculator/',
    ],
  },

{
    slug: 'solve-systems-of-equations',
    title: 'Come risolvere un sistema di equazioni con la calcolatrice grafica',
    description: 'Converti in forma esplicita, traccia le rette e lascia che i marcatori di intersezione risolvano il sistema, casi parallelo e coincidente inclusi.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: traccia entrambe, leggi l’intersezione',
        body: [
          'Un sistema di equazioni chiede il punto o i punti che soddisfano ogni equazione alla volta — e su un grafico è esattamente il punto in cui le curve si incrociano. Inserisci ogni equazione risolta rispetto a y come una sua espressione cartesiana, poi apri il pannello di analisi e usa i marcatori di intersezione: ogni marcatore è una soluzione del sistema.',
          'Per esempio, inserisci 2*x + 1 e -x + 4. Le rette si incrociano in (1, 3), e il marcatore di intersezione lo legge direttamente: x = 1, y = 3 soddisfa entrambe le equazioni, perché 2*1 + 1 = 3 e −1 + 4 = 3. Tracciare il grafico trasforma il faticoso lavoro algebrico della risoluzione simultanea nella domanda visiva di dove i grafici si incontrano.',
        ],
      },
      {
        heading: 'Prima converti in forma esplicita',
        body: [
          'La calcolatrice traccia espressioni y =, quindi un’equazione in forma standard come 3*x + 2*y = 12 richiede prima una riscrittura: sottrai 3*x da entrambi i membri per ottenere 2*y = -3*x + 12, poi dividi per 2 per ottenere y = -1.5*x + 6. Inseriscila. L’insieme delle soluzioni è invariato — hai solo riscritto la stessa retta in una forma tracciabile.',
          'La forma esplicita ha un vantaggio: mostra subito la pendenza, che ti dice in quale dei tre casi ti trovi prima ancora di tracciare il grafico. Stessa pendenza con intercetta diversa significa rette parallele e nessuna soluzione. Stessa pendenza con la stessa intercetta significa la stessa retta due volte e infinite soluzioni. Pendenze diverse significano esattamente un incrocio e esattamente una soluzione.',
          'Le frazioni sono il solito ostacolo nella conversione. Prendi 2*x + 3*y = 7: sottrai 2*x per ottenere 3*y = -2*x + 7, poi dividi ogni termine per 3 — compresa la costante — per ottenere y = (-2/3)*x + 7/3. Dimenticare di dividere la costante è l’errore classico, e produce una retta parallela con l’intercetta sbagliata, che cambia silenziosamente la soluzione. Converti con calma, poi lascia che il grafico confermi che la retta si trova dove ti aspetti.',
        ],
      },
      {
        heading: 'Passo passo nella calcolatrice',
        body: [
          'Aggiungi un’espressione cartesiana per equazione — per il sistema y = 2*x + 1 e y = -x + 4, sono due espressioni. Regola la finestra in modo che l’incrocio sia visibile; qui la vista predefinita va bene, perché le rette si incrociano in (1, 3). Poi apri il pannello di analisi e seleziona lo strumento di intersezione, che pone un marcatore in ogni punto in cui due grafici si incontrano.',
          'Leggi le coordinate del marcatore — quelle sono la tua soluzione. Verifica per sostituzione: 3 è uguale a 2*1 + 1? Sì. 3 è uguale a −1 + 4? Sì. Per una seconda verifica, apri la tabella dei valori in x = 1 e conferma che entrambe le espressioni danno 3. Due verifiche indipendenti, una sola risposta.',
          'Lo stesso metodo gestisce le curve, dove l’algebra diventa faticosa: per il sistema y = x^2 e y = 2*x + 1, inserisci entrambe le espressioni e poni i marcatori di intersezione a ogni incrocio. I marcatori trovano ogni soluzione — comprese quelle per cui la formula quadratica ti farebbe lavorare — perché allo strumento non importa se i grafici sono retti.',
        ],
      },
      {
        heading: 'I due casi speciali: nessuna soluzione e infinite soluzioni',
        body: [
          'Traccia insieme 2*x + 1 e 2*x - 3 (entrambe sono nelle espressioni qui sotto). Le rette corrono affiancate per sempre — stessa pendenza 2, intercette diverse — quindi lo strumento di intersezione non trova nulla, ed è corretto: un sistema di rette parallele non ha soluzione, perché nessun punto giace su entrambe le rette.',
          'Il caso opposto: il sistema y = 2*x + 1 e 2*y = 4*x + 2. Dividi la seconda equazione per 2 e diventa y = 2*x + 1 — la retta identica. Ogni punto della retta soddisfa entrambe le equazioni, quindi ci sono infinite soluzioni. Regola pratica: se semplificando un’equazione diventa identica all’altra, fermati — il sistema è dipendente, e non serve risolvere oltre.',
          'I sistemi dipendenti si nascondono spesso dietro equazioni dall’aspetto diverso. La coppia 3*x + 2*y = 12 e 6*x + 4*y = 24 sembra fatta di due vincoli, ma la seconda è solo la prima raddoppiata — una retta sotto mentite spoglie. Il segnale: ogni coefficiente e la costante sono scalati dello stesso fattore. Quando lo noti, sai subito che ci sono infinite soluzioni senza tracciare nulla.',
        ],
      },
      {
        heading: 'Verificare la risposta con cura',
        body: [
          'Un marcatore su un grafico convince, ma prendi l’abitudine di verificare algebricamente. Sostituisci le coordinate in ogni equazione originale — non nelle versioni riscritte — e conferma che i due membri coincidono. Per (1, 3) nel sistema sopra, entrambe le equazioni tornano esattamente.',
          'La tabella dei valori offre una seconda via di verifica: inserisci il valore x della soluzione e conferma che ogni espressione del sistema dà la stessa y. Se i risultati non coincidono, hai letto male il marcatore o digitato male un’espressione — la tabella scopre entrambi gli errori. Quando tutte e tre le viste (grafico, sostituzione, tabella) concordano, la soluzione è certa.',
          'Un’ultima nota sui problemi con testo: i sistemi di solito arrivano camuffati, con x e y che stanno per quantità come biglietti venduti o litri mescolati. Definisci prima le variabili, scrivi un’equazione per ogni frase del problema, e solo allora inizia a convertire e tracciare. La calcolatrice risolve il sistema che le dai — assicurarsi che sia il sistema giusto è la parte umana.',
        ],
      },
    ],
    tryExpressions: ['2*x + 1', '-x + 4', '2*x - 3'],
    keyTakeaways: [
      'Le soluzioni di un sistema sono i punti di intersezione dei grafici — inserisci ogni equazione come y = un’espressione e usa i marcatori di intersezione del pannello di analisi.',
      'Converti prima la forma standard in forma esplicita (3*x + 2*y = 12 diventa y = -1.5*x + 6); la pendenza rivela poi in quale caso ti trovi.',
      'y = 2*x + 1 e y = -x + 4 si incrociano in (1, 3) — un incrocio significa esattamente una soluzione.',
      'Stessa pendenza con intercetta diversa significa rette parallele e nessuna soluzione; rette identiche significano infinite soluzioni.',
      'Verifica sempre: sostituisci le coordinate in entrambe le equazioni originali, oppure confronta entrambi i risultati nella tabella dei valori.',
    ],
    images: [
      {
        src: '/images/learn/solve-systems-of-equations/graph-1.png',
        alt: 'Le rette y = 2*x + 1 e y = -x + 4 che si incrociano in (1, 3), con y = 2*x - 3 parallela alla prima',
        caption:
          '2*x + 1, -x + 4 e 2*x - 3 tracciate insieme. Le prime due si incrociano in (1, 3) — la soluzione — mentre 2*x - 3 resta parallela a 2*x + 1 per sempre: nessuna soluzione.',
      },
      {
        src: '/images/learn/solve-systems-of-equations/graph-2.png',
        alt: 'La retta y = 2*x + 1 tracciata da sola',
        caption:
          '2*x + 1 da sola: pendenza 2, intercetta y 1. Ogni equazione di un sistema diventa una retta come questa prima che lo strumento di intersezione trovi dove si incontrano.',
      },
    ],
    faqs: [
      {
        q: 'In che cosa differisce dall’articolo sullo strumento di intersezione?',
        a: 'L’articolo sull’intersezione riguarda lo strumento in sé; questo articolo riguarda il procedimento algebrico — convertire la forma standard in forma esplicita, riconoscere i casi parallelo e coincidente e verificare le soluzioni. Usali insieme.',
      },
      {
        q: 'Posso risolvere sistemi con tre equazioni?',
        a: 'Graficamente sì, per due incognite: traccia tutte e tre le rette e cerca un unico punto comune. Ma tre rette in un piano raramente si incontrano in un punto — di solito non c’è una soluzione esatta, e il grafico te lo mostra subito.',
      },
      {
        q: 'Lo strumento di intersezione non ha trovato nulla — ho sbagliato qualcosa?',
        a: 'Probabilmente no: nessun marcatore di solito significa nessuna soluzione. Controlla le pendenze — se entrambe le rette condividono la pendenza ma hanno intercette diverse, sono parallele e non si incontrano mai. Se le equazioni si semplificano nella stessa retta, ogni punto è invece una soluzione.',
      },
    ],
    related: [
      '/it/learn/find-intersection-of-two-graphs/',
      '/it/learn/amplitude-period-phase-shift/',
      '/it/learn/solve-quadratic-equations/',
      '/it/learn/graphing-inequalities/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'graph-logarithmic-functions',
    title: 'Come tracciare le funzioni logaritmiche con la calcolatrice grafica',
    description:
      'Digita log(x) per il logaritmo naturale, log10(x) per la base 10 e log(x)/log(2) per qualsiasi altra base — con l’asintoto verticale in x = 0 spiegato.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: digita log(x)',
        body: [
          'Per tracciare il logaritmo naturale, inserisci log(x) come espressione cartesiana. Un chiarimento onesto subito: su questa calcolatrice, log significa il logaritmo naturale (base e) — la funzione che molti libri di testo scrivono come ln. Se digiti ln(x), funziona comunque, perché ln è un alias di log. Non c’è un pulsante separato per il logaritmo naturale da cercare.',
          'La curva sale ripida appena a destra dell’asse y, passa per (1, 0) — perché log(1) = 0 in ogni base — poi si appiattisce mentre sale: log(e) = 1, log(e^2) = 2, e ogni ulteriore unità di altezza richiede una x moltiplicativamente più grande. Quell’appiattimento inesorabile è la forma caratteristica di ogni logaritmo.',
        ],
      },
      {
        heading: 'log, log10 e ln — qual è quale',
        body: [
          'Tre nomi, due funzioni su questa calcolatrice: log(x) e ln(x) sono entrambe il logaritmo naturale (base e, circa 2.718), mentre log10(x) è il logaritmo decimale (base 10). Quindi log10(100) = 2 e log10(1000) = 3 — il logaritmo decimale conta le cifre, ed è per questo che gli scienziati lo usano per il pH, i decibel e le magnitudo dei terremoti.',
          'Questa denominazione differisce da alcuni libri di testo e calcolatrici in cui log significa base 10 — una classica fonte di risposte sbagliate. Sulla nostra calcolatrice, se vuoi la base 10 devi digitare log10 esplicitamente. In caso di dubbio, verifica: log(e) deve essere uguale a 1, e log10(10) deve essere uguale a 1. Qui entrambe sono vere.',
          'La confusione è storica: sulle calcolatrici portatili, il pulsante LOG significava tradizionalmente la base 10 mentre LN significava la base e, ma nella matematica superiore log da solo significa quasi sempre il logaritmo naturale. La nostra calcolatrice segue la convenzione matematica. Se stai lavorando da un libro di testo che usa log per la base 10, traduci ogni suo esempio log(x) in log10(x) qui — una modifica di una sola parola che previene un’intera categoria di risposte sbagliate.',
        ],
      },
      {
        heading: 'Qualsiasi altra base con il cambiamento di base',
        body: [
          'Non c’è un pulsante log2, e non serve: la formula del cambiamento di base dice log_b(x) = log(x)/log(b) per qualsiasi base b. Per tracciare il logaritmo in base 2, inserisci log(x)/log(2). Per tracciare il logaritmo in base 5, inserisci log(x)/log(5). La formula funziona con il nostro log perché qualsiasi base logaritmica può fare da base comune nella frazione.',
          'Verificalo: log(8)/log(2) = 3, perché 2^3 = 8. Sul grafico, log(x)/log(2) passa per (2, 1), (4, 2) e (8, 3) — ogni raddoppio di x aggiunge esattamente 1, che è precisamente ciò che significa base 2. Prova insieme le tre espressioni qui sotto per vedere come la base controlla la ripidità.',
          'Verifica la formula numericamente prima di fidarti: apri la tabella dei valori per log(x)/log(2) in x = 2, 4, 8 e conferma i risultati 1, 2, 3. Questa verifica di due secondi scopre l’errore classico di scrivere log(2)/log(x) — la frazione capovolta — che darebbe reciproci invece di logaritmi.',
        ],
      },
      {
        heading: 'Il dominio e l’asintoto in x = 0',
        body: [
          'I logaritmi sono definiti solo per x positive — nessuna potenza di e o di 10 può produrre zero o un numero negativo, quindi log(x) rifiuta ogni x ≤ 0. Mentre x si avvicina a 0 da destra, log(x) precipita verso l’infinito negativo: l’asse y (x = 0) è un asintoto verticale, e la curva lo stringe sempre più forte senza mai toccarlo.',
          'Questo rende i logaritmi il compagno perfetto dell’articolo sugli asintoti: aumenta lo zoom vicino a x = 0 e osserva la tabella dei valori dare −2.3, −4.6, −6.9 in x = 0.1, 0.01, 0.001 — scendendo di passi uguali mentre x si riduce di dieci volte. Confrontalo con 1/x, il cui asintoto destro sale verso l’infinito positivo; log(x) si tuffa invece verso l’infinito negativo.',
          'C’è una sottigliezza che vale la pena di notare: vicino all’asintoto il logaritmo si tuffa lentamente rispetto a 1/x. In x = 0.001, 1/x ha già raggiunto 1000 mentre log(x) si trova solo a −6.9. Il logaritmo esplode comunque, ma pigramente — è la funzione illimitata a crescita più lenta che incontrerai, ed è esattamente per questo che le scale logaritmiche possono comprimere intervalli enormi su un unico asse leggibile.',
        ],
      },
      {
        heading: 'Confrontare le basi e incontrare l’inversa',
        body: [
          'Traccia insieme log(x), log10(x) e log(x)/log(2): tutte e tre passano per (1, 0) e condividono l’asintoto x = 0, ma più grande è la base, più piatto è il salire — la base 10 sale più lentamente perché ogni unità di y richiede una x dieci volte più grande. Per una base tra 0 e 1 il grafico si capovolge: log(x)/log(0.5) decresce, perché log(0.5) è negativo.',
          'Quel caso decrescente merita un’immagine concreta: log(x)/log(0.5) passa per (1, 0) come le altre, ma in x = 2 vale −1 e in x = 4 vale −2 — ogni raddoppio di x sottrae 1 invece di aggiungerlo. La curva è l’immagine speculare di log(x)/log(2) rispetto all’asse x, e ha senso: log(0.5) = −log(2), quindi dividere per esso capovolge ogni segno. Le basi sotto 1 sono rare nella pratica, ma riconoscere il capovolgimento fa sì che la formula del cambiamento di base sembri un’unica idea coerente.',
          'Infine, nota la collaborazione: log ed exp sono funzioni inverse — exp(log(x)) = x per x > 0 — e i loro grafici si specchiano l’uno nell’altro rispetto alla retta y = x. Tracciarle insieme è il modo più chiaro di vedere che cos’è davvero una funzione inversa. I logaritmi crescono più lentamente di qualsiasi potenza di x, ed è per questo che le scale logaritmiche domano quantità che abbracciano molti ordini di grandezza.',
        ],
      },
    ],
    tryExpressions: ['log(x)', 'log10(x)', 'log(x)/log(2)'],
    keyTakeaways: [
      'Su questa calcolatrice log(x) è il logaritmo naturale (ln(x) è un alias); log10(x) è la base 10 — non dare mai per scontato che log significhi base 10.',
      'Qualsiasi base funziona con il cambiamento di base: log_b(x) = log(x)/log(b), quindi il logaritmo in base 2 è log(x)/log(2).',
      'Ogni logaritmo passa per (1, 0), è definito solo per x > 0 e ha un asintoto verticale in x = 0.',
      'Le basi più grandi salgono più lentamente; le basi tra 0 e 1 fanno decrescere il grafico invece di farlo crescere.',
      'log ed exp sono funzioni inverse: exp(log(x)) = x, e i loro grafici si specchiano rispetto alla retta y = x.',
    ],
    images: [
      {
        src: '/images/learn/graph-logarithmic-functions/graph-1.png',
        alt: 'Le curve log(x), log10(x) e log(x)/log(2) insieme, tutte passanti per (1, 0) con un asintoto verticale in x = 0',
        caption:
          'log(x), log10(x) e log(x)/log(2) tracciate insieme. Tutte e tre passano per (1, 0) e condividono l’asintoto x = 0; le basi più grandi salgono più lentamente.',
      },
      {
        src: '/images/learn/graph-logarithmic-functions/graph-2.png',
        alt: 'Il logaritmo naturale log(x) tracciato da solo, che sale ripido vicino a x = 0 e si appiattisce mentre x cresce',
        caption:
          'log(x) da solo — il logaritmo naturale. Nota la salita ripida appena a destra dell’asse y, il punto (1, 0) e l’appiattimento inesorabile mentre x cresce.',
      },
    ],
    faqs: [
      {
        q: 'log(x) è il logaritmo naturale o la base 10 su questa calcolatrice?',
        a: 'Il logaritmo naturale (base e). Il nome ln(x) funziona come alias della stessa funzione. Per la base 10, digita log10(x) esplicitamente — a differenza di alcuni libri di testo, il nostro log non significa mai base 10.',
      },
      {
        q: 'Come traccio il logaritmo in base 2 (o qualsiasi altra base)?',
        a: 'Usa la formula del cambiamento di base: log_b(x) = log(x)/log(b). Per la base 2, inserisci log(x)/log(2); passa per (2, 1), (4, 2) e (8, 3), perché ogni raddoppio di x aggiunge esattamente 1.',
      },
      {
        q: 'Perché il grafico si ferma all’asse y?',
        a: 'Il logaritmo è definito solo per x > 0 — nessuna potenza della base può produrre zero o un numero negativo. L’asse y è un asintoto verticale: la curva si tuffa verso l’infinito negativo mentre x si avvicina a 0 da destra.',
      },
    ],
    related: [
      '/it/learn/solve-systems-of-equations/',
      '/it/learn/asymptotes-explained/',
      '/it/learn/graph-inverse-functions/',
      '/it/math-functions/natural-logarithm/',
      '/it/math-functions/exponential/',
      '/it/examples/logistic-growth/',
      '/it/graphing-calculator/',
    ],
  },

  {
    slug: 'reciprocal-trig-functions',
    title: 'Come tracciare secante, cosecante e cotangente con la calcolatrice grafica',
    description:
      'Traccia secante, cosecante e cotangente digitando 1/cos(x), 1/sin(x) e cos(x)/sin(x) — con asintoti, codomini e suggerimenti per risolvere i problemi.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: digita il reciproco',
        body: [
          'Non ci sono pulsanti sec, csc o cot su questa calcolatrice — e non ti servono. La secante è il reciproco del coseno, la cosecante il reciproco del seno e la cotangente il reciproco della tangente. Quindi digita il reciproco direttamente in una casella y =: 1/cos(x) per la secante, 1/sin(x) per la cosecante e cos(x)/sin(x) per la cotangente. Il parser accetta tutte e tre esattamente come scritte, e come tutte le funzioni trigonometriche qui prendono l’input in radianti.',
          'Nel momento in cui premi invio vedrai l’aspetto caratteristico della trigonometria reciproca: rami ripetuti a forma di U separati da vuoti. Quei vuoti non sono un bug — sono asintoti verticali nei punti esatti in cui il denominatore è uguale a zero, e sono tutta la storia di questi grafici. Tutto ciò che segue riguarda leggerli correttamente.',
        ],
      },
      {
        heading: 'Dove il grafico si spezza: asintoti negli zeri',
        body: [
          'Un reciproco esplode ovunque il suo denominatore è zero. Per y = 1/cos(x), è ovunque cos(x) = 0, cioè x = π/2 + kπ (…, −π/2, π/2, 3π/2, …). Per y = 1/sin(x) e y = cos(x)/sin(x), è ovunque sin(x) = 0, cioè x = kπ (…, −π, 0, π, …). Memorizza questi due insiemi di zeri e potrai prevedere ogni interruzione in tutti e tre i grafici prima ancora di tracciarli.',
          'Sull’intervallo [0, 2π] questo è concreto: la secante si spezza in π/2 e 3π/2, mentre cosecante e cotangente si spezzano in 0, π e 2π. Imposta la finestra in modo che abbracci da −2π a 2π e vedrai due periodi completi di secante e cosecante disposti con i loro asintoti equidistanti — la singola vista migliore per imparare queste forme.',
          'La cotangente guadagna una caratteristica in più: i suoi zeri. Poiché cot(x) = cos(x)/sin(x), è uguale a zero ovunque cos(x) = 0 — in x = π/2 + kπ, esattamente dove la secante ha i suoi asintoti. Traccia tan(x) accanto a cos(x)/sin(x) e osserva come i loro zeri si intrecciano: tan(x) attraversa lo zero in x = kπ, esattamente dove la cotangente esplode, mentre la cotangente attraversa lo zero in x = π/2 + kπ, esattamente dove la tangente esplode — gli zeri di ciascuna funzione sono gli asintoti dell’altra.',
        ],
      },
      {
        heading: 'Leggere i rami: codomini e curva genitrice',
        body: [
          'Confronta ogni reciproco con la sua funzione genitrice e la forma si spiega da sé. Dove cos(x) = ±1, sec(x) = ±1; dove cos(x) si restringe verso zero, |sec(x)| cresce senza limite. Questo costringe i rami di secante e cosecante a vivere interamente fuori dalla striscia tra −1 e 1 — il loro codominio è (−∞, −1] ∪ [1, ∞), quindi non vedrai mai un ramo attraversare l’asse x. La cotangente non ha questa restrizione: passa per lo zero in ogni x = π/2 + kπ e il suo codominio è tutti i numeri reali.',
          'Anche il segno segue la genitrice: la secante è positiva esattamente dove il coseno è positivo, quindi le sue U rivolte verso l’alto stanno sopra le gobbe del coseno e le sue U rivolte verso il basso pendono sotto gli avvallamenti del coseno. Traccia sin(x) insieme a 1/sin(x) e osserva il meccanismo direttamente — ogni U della curva cosecante culla una gobba dell’onda sinusoidale, toccandola esattamente dove sin(x) = ±1 e volando via verso gli asintoti dove sin(x) = 0.',
          'I periodi si trasferiscono invariati: secante e cosecante si ripetono ogni 2π, la cotangente ogni π. Se un ramo sembra stirato o compresso, controlla di non aver confuso il periodo più breve della cotangente con quello delle altre due.',
        ],
      },
      {
        heading: 'Provalo: verifica con la tabella dei valori',
        body: [
          'Non fidarti dell’immagine — controlla alcuni punti esatti. Apri la tabella dei valori per y = 1/cos(x): in x = 0 ottieni 1, e in x = π/3 ottieni esattamente 2, perché cos(π/3) = 1/2. Per y = cos(x)/sin(x), campiona vicino a x = π/2 e osserva i valori collassare verso zero, confermando lo zero che avevi previsto dall’algebra.',
          'La tabella è anche il modo più rapido per confermare un asintoto. Campiona y = 1/cos(x) appena a sinistra e appena a destra di x = π/2: i valori esplodono in direzioni opposte, che è esattamente ciò che significa un asintoto verticale. Poi aumenta lo zoom vicino a quell’asintoto sul grafico — da lontano la curva sembra quasi toccare il vuoto, ma da vicino puoi vedere che non lo tocca mai.',
        ],
      },
      {
        heading: 'Risoluzione dei problemi: quando il grafico sembra sbagliato',
        body: [
          'La sorpresa più comune è un segmento quasi verticale che sembra collegare due rami attraverso un asintoto. Quel segmento è un artefatto di disegno: tra due punti campionati sui lati opposti dell’asintoto, lo schermo unisce i punti attraverso il vuoto. Non significa che la funzione sia definita lì — aumenta lo zoom e l’interruzione diventa visibile. Se l’intero schermo sembra un groviglio di rette ripide, stai semplicemente guardando troppi periodi alla volta; restringi l’intervallo di x.',
          'Un grafico completamente vuoto di solito significa un errore di battitura (cos senza la (x), per esempio) o una finestra che non contiene periodi della funzione. E ricorda che la calcolatrice lavora in radianti: gli asintoti stanno sui multipli di π/2, non a 90°, quindi 1/cos(90) è un numero finito perfettamente ordinario, non un’esplosione. Mantieni la finestra in multipli di π e gli asintoti cadranno dove ti aspetti.',
        ],
      },
    ],
    tryExpressions: ['1/cos(x)', '1/sin(x)', 'cos(x)/sin(x)'],
    keyTakeaways: [
      'Digita 1/cos(x), 1/sin(x) e cos(x)/sin(x) — non ci sono funzioni sec, csc o cot integrate.',
      'Ogni vuoto è un asintoto verticale in uno zero del denominatore: x = π/2 + kπ per la secante, x = kπ per cosecante e cotangente.',
      'Secante e cosecante non entrano mai in (−1, 1); la cotangente attraversa lo zero ovunque cos(x) = 0 e il suo codominio è tutti i reali.',
      'I segmenti quasi verticali che collegano i rami attraverso un vuoto sono artefatti di campionamento — aumenta lo zoom per vedere la vera interruzione.',
      'Le funzioni trigonometriche prendono i radianti, quindi gli asintoti cadono sui multipli di π/2; una finestra da −2π a 2π mostra due periodi completi.',
    ],
    images: [
      {
        src: '/images/learn/reciprocal-trig-functions/graph-1.png',
        alt: 'I grafici di y = 1/cos(x), y = 1/sin(x) e y = cos(x)/sin(x) tracciati insieme, con rami a forma di U separati da asintoti verticali.',
        caption:
          'Secante (1/cos(x)), cosecante (1/sin(x)) e cotangente (cos(x)/sin(x)) tracciate insieme. Ogni ramo si spezza in un asintoto verticale ovunque il denominatore è uguale a zero.',
      },
      {
        src: '/images/learn/reciprocal-trig-functions/graph-2.png',
        alt: 'Il grafico di y = 1/cos(x) da solo, che mostra rami ripetuti di secante a forma di U con asintoti verticali sui multipli di π/2.',
        caption:
          'y = 1/cos(x) da sola: la curva secante. Ogni ramo a forma di U abbraccia l’onda coseno dove |cos(x)| è vicino a 1 e schizza verso gli asintoti dove cos(x) = 0.',
      },
    ],
    faqs: [
      {
        q: 'Perché il mio grafico della secante ha dei vuoti?',
        a: 'Quei vuoti sono il punto. La secante è indefinita ovunque cos(x) = 0 — in x = π/2 + kπ — quindi la calcolatrice non disegna correttamente nulla lì. I vuoti sono asintoti verticali, non dati mancanti.',
      },
      {
        q: 'Posso digitare 1/tan(x) per la cotangente invece di cos(x)/sin(x)?',
        a: 'Sì. Le due espressioni sono uguali ovunque entrambe sono definite, quindi i loro grafici coincidono. Scrivere cos(x)/sin(x) tiene semplicemente tutto in seni e coseni, il che rende gli zeri e gli asintoti più facili da leggere.',
      },
      {
        q: 'Il mio grafico della cosecante mostra rette ripide che uniscono i rami — è giusto?',
        a: 'No — è un artefatto di campionamento. Tra due punti tracciati sui lati opposti di un asintoto, lo schermo unisce i punti attraverso il vuoto. Aumenta lo zoom sull’asintoto e vedrai che i rami si spezzano davvero.',
      },
    ],
    related: [
      '/it/math-functions/cosine/',
      '/it/math-functions/sine/',
      '/it/math-functions/tangent/',
      '/it/learn/asymptotes-explained/',
      '/it/learn/amplitude-period-phase-shift/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/examples/trigonometric-interference/',
    ],
  },

  {
    slug: 'window-and-zoom-settings',
    title: 'Finestra e zoom della calcolatrice grafica: una guida pratica',
    description: 'Padroneggia la finestra della calcolatrice: ingrandisci sugli zeri, allontana per gli estremi, correggi cerchi stirati e artefatti di campionamento.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: la finestra è un rettangolo',
        body: [
          'Tutto ciò che è sullo schermo è un rettangolo del piano x–y, fissato da quattro numeri: il minimo e il massimo di x, e il minimo e il massimo di y. Se un grafico sembra sbagliato — vuoto, piatto o tagliato — la finestra è il primo sospettato, non l’espressione. Apri le impostazioni della finestra e pensa a quei quattro numeri come alla scelta di quale fetta del piano infinito stai guardando.',
          'Due abitudini coprono la maggior parte dei casi: allontana lo zoom quando vuoi il quadro generale (comportamento agli estremi, la forma completa di una curva), e aumenta lo zoom quando vuoi il dettaglio (uno zero, un punto di svolta, ciò che accade vicino a un asintoto). Un comando di adattamento automatico — spesso chiamato ZoomFit — ridimensiona la finestra per inquadrare tutto ciò che hai tracciato, ed è il recupero più rapido quando ti sei perso.',
          'Un’illusione classica della finestra: traccia y = 0.001*x^2 nella finestra predefinita e sembra l’asse x stesso — una retta piatta. Niente è sbagliato nell’espressione; la parabola è solo così poco profonda che la sua curvatura è invisibile a quella scala. Allontana lo zoom e appare la vera forma a U. Ogni volta che un grafico sembra sospettosamente semplice, sospetta la finestra prima di sospettare la matematica.',
        ],
      },
      {
        heading: 'Allontana lo zoom: vedi il quadro generale',
        body: [
          'Prendi y = x^2. Nella finestra predefinita vedi un fondo di conca poco profondo con i bracci che schizzano fuori dalla parte superiore dello schermo — che è corretto, perché entrambe le estremità salgono verso l’infinito, ma non puoi vedere la forma. Allontana lo zoom e emerge la U completa: simmetrica, che si irripidisce mentre |x| cresce, esattamente il comportamento agli estremi che l’algebra prevede.',
          'Usa la stessa mossa ogni volta che un grafico sembra una parete verticale diritta — probabilmente stai vedendo un unico pezzo ripido di una curva le cui caratteristiche interessanti vivono molto fuori dall’inquadratura. Allontana lo zoom (o usa l’adattamento automatico) prima, orientati, poi torna a ingrandire la regione che ti interessa.',
          'Un onesto avvertimento sull’adattamento automatico: inquadra tutto ciò che è visibile, quindi una funzione con asintoti verticali può far esplodere l’intervallo di y fino a valori enormi e schiacciare il resto del grafico. Se l’adattamento automatico produce una frittella, restringi manualmente l’intervallo di y intorno alle caratteristiche che vuoi davvero studiare.',
        ],
      },
      {
        heading: 'Aumenta lo zoom: ispeziona i dettagli',
        body: [
          'Aumentare lo zoom è il modo in cui rispondi alle domande “dove esattamente?”. Centra la vista su uno zero sospetto e restringi gli intervalli: l’attraversamento si fa più nitido, e puoi leggere lo zero molto più precisamente che dalla vista predefinita. Lo stesso vale per il vertice di una parabola o per il comportamento di una curva vicino a un asintoto — il dettaglio vive nelle finestre piccole.',
          'Un flusso di lavoro utile: aumenta lo zoom finché la caratteristica riempie lo schermo, poni un marcatore di zero o di estremo dal pannello di analisi, poi allontana di nuovo lo zoom per confermare che il marcatore si trova dove il quadro generale dice che dovrebbe stare. Le due viste si controllano a vicenda, e il marcatore ti dà un numero che la sola immagine non può dare.',
        ],
      },
      {
        heading: 'Correggere la distorsione: perché il tuo cerchio sembra un ovale',
        body: [
          'Se un cerchio viene fuori come un ovale, niente è rotto — le tue scale x e y semplicemente differiscono. Un cerchio unitario disegnato su una finestra in cui l’asse x abbraccia il doppio dell’intervallo dell’asse y si stirerà sempre in orizzontale, perché un’unità x e un’unità y occupano un numero diverso di pixel.',
          'La correzione è un rapporto d’aspetto quadrato: scegli intervalli in modo che un’unità abbia la stessa lunghezza su entrambi gli assi. Traccia un cerchio — per esempio il cerchio parametrico x = cos(t), y = sin(t) — e regola la finestra finché sembra tondo. Quella è la tua vista quadrata calibrata, e ogni angolo e ogni pendenza che leggerai dopo saranno onesti.',
          'Questo conta oltre i cerchi: su una finestra stirata, le rette perpendicolari non sembrano perpendicolari e una pendenza di 45° non sembra di 45°. Ogni volta che una domanda geometrica dipende dalla forma — tangenza, misure di angoli, simmetria — verifica prima il rapporto d’aspetto.',
        ],
      },
      {
        heading: 'Quando il grafico mente: artefatti di campionamento',
        body: [
          'La calcolatrice disegna le curve valutando l’espressione in punti discreti e unendo i punti. Funziona benissimo finché la funzione non oscilla più velocemente di quanto il campionamento possa seguire. Prova y = sin(100*x): il suo periodo è π/50, circa 0.063, quindi una finestra da −10 a 10 contiene più di 300 onde complete — molto più di quanto lo schermo possa disegnare una per una. Il risultato sembra rumore frastagliato o una banda solida, e non è il vero grafico.',
          'La correzione è restringere la finestra finché pochi periodi riempiono lo schermo — allora appare la pulita onda sinusoidale. Regola pratica: se un grafico trigonometrico sembra rumoroso o mostra bande simili a un moiré, la finestra è troppo larga per la sua frequenza. In caso di dubbio, controlla la tabella dei valori: i numeri esatti non soffrono mai di artefatti di campionamento, quindi la tabella ti dice come dovrebbe apparire il grafico.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(100*x)'],
    keyTakeaways: [
      'La finestra è quattro numeri — xMin, xMax, yMin, yMax — che scelgono quale rettangolo del piano vedi.',
      'Allontana lo zoom per il comportamento agli estremi e la forma completa; aumenta lo zoom per zeri, vertici e comportamento vicino agli asintoti.',
      'Un comando di adattamento automatico (in stile ZoomFit) inquadra ogni grafico alla volta — il recupero più rapido quando ti sei perso.',
      'I cerchi dall’aspetto ovale significano scale x e y disuguali; imposta un rapporto d’aspetto quadrato per correggerli.',
      'I grafici rumorosi ad alta frequenza sono artefatti di campionamento — restringi la finestra e verifica con la tabella dei valori.',
    ],
    images: [
      {
        src: '/images/learn/window-and-zoom-settings/graph-1.png',
        alt: 'La parabola y = x^2 e la curva y = sin(100*x) mostrate nella finestra predefinita della calcolatrice.',
        caption:
          'La parabola y = x^2 (con y = sin(100*x) accanto) nella finestra predefinita. La vista predefinita mostra solo il fondo della parabola — il suo comportamento agli estremi sta fuori dall’inquadratura.',
      },
      {
        src: '/images/learn/window-and-zoom-settings/graph-2.png',
        alt: 'Gli stessi grafici con lo zoom allontanato, che rivelano la forma a U completa della parabola y = x^2.',
        caption:
          'La stessa parabola con lo zoom allontanato, che rivela la sua forma a U completa. Allontanare lo zoom espone il comportamento agli estremi; aumentare lo zoom serve per zeri e punti di svolta.',
      },
    ],
    faqs: [
      {
        q: 'Il mio grafico è completamente vuoto. Cosa devo controllare prima?',
        a: 'La finestra. Allontana lo zoom o esegui l’adattamento automatico per assicurarti che la parte interessante del grafico non si trovi fuori dal rettangolo visibile. Se è ancora vuoto, controlla che l’espressione non abbia errori di battitura e controlla il dominio — per esempio, asin(x) non disegna nulla oltre |x| > 1.',
      },
      {
        q: 'Come faccio a far sembrare un cerchio tondo invece che stirato?',
        a: 'Dai a x e y la stessa scala — un rapporto d’aspetto quadrato. Quando un’unità x e un’unità y occupano lo stesso numero di pixel, i cerchi si disegnano come cerchi e le pendenze si leggono onestamente.',
      },
      {
        q: 'Perché y = sin(100*x) sembra elettricità statica casuale?',
        a: 'Il suo periodo è π/50 ≈ 0.063, quindi una finestra larga impacchetta centinaia di onde sullo schermo e il campionatore non riesce a risolverle. Restringi l’intervallo di x finché pochi periodi riempiono lo schermo e appare la vera onda sinusoidale.',
      },
    ],
    related: [
      '/it/learn/getting-started-graphing-calculator/',
      '/it/learn/find-roots-and-zeros/',
      '/it/learn/end-behavior-of-polynomial-graphs/',
      '/it/learn/parametric-vs-cartesian/',
      '/it/learn/how-to-use-the-table-of-values/',
      '/it/learn/holes-in-rational-functions/',
      '/it/learn/reciprocal-trig-functions/',
    ],
  },

  {
    slug: 'find-vertex-of-parabola',
    title: 'Come trovare il vertice di una parabola con la calcolatrice grafica',
    description: 'Trova il vertice di una parabola: leggilo dalla forma del vertice, calcolalo con x = -b/2a oppure segnalo con lo strumento di estremo.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: il vertice è il punto di svolta',
        body: [
          'Digita la parabola — per esempio x^2 - 4*x + 3 — in una casella y =, e cerca l’unico punto in cui la curva gira. Quel punto di svolta è il vertice: il punto più basso se la parabola si apre verso l’alto, il più alto se si apre verso il basso. Per x^2 − 4x + 3 si trova in (2, −1), e puoi leggerlo direttamente dal grafico.',
          'Leggerlo dal grafico è rapido ma approssimativo — l’immagine ti dà la posizione, non le coordinate esatte. Questo articolo ti dà due metodi esatti, la forma del vertice e la formula −b/2a, più un trucco con i cursori che fa muovere visibilmente il vertice, così non dovrai mai tirare a indovinare.',
        ],
      },
      {
        heading: 'La forma del vertice ti consegna il vertice direttamente',
        body: [
          'Una parabola scritta come y = a(x − h)² + k ha il suo vertice in (h, k) — senza bisogno di calcoli. In y = -(x - 1)^2 + 4, il vertice è (1, 4): il termine al quadrato non è mai positivo, quindi l’intera espressione è massima esattamente quando il quadrato è zero, in x = 1. Il segno di a ti dice che tipo di vertice è: a > 0 si apre verso l’alto (il vertice è un minimo), a < 0 si apre verso il basso (un massimo).',
          'Puoi convertire qualsiasi quadratica in forma standard completando il quadrato. Per x^2 − 4x + 3: prendi la metà di −4, elevala al quadrato per ottenere 4, e riscrivi come (x² − 4x + 4) − 1 = (x − 2)² − 1. Ecco di nuovo il vertice in (2, −1). Le due forme descrivono la stessa curva — la forma del vertice mette semplicemente la risposta in vista.',
        ],
      },
      {
        heading: 'Dalla forma standard: x = −b/2a',
        body: [
          'Per y = ax² + bx + c, la coordinata x del vertice è sempre x = −b/2a, e l’asse di simmetria è la retta verticale che passa per esso. Prendi x^2 + 2*x - 3: qui a = 1 e b = 2, quindi x = −2/2 = −1. Sostituisci di nuovo — f(−1) = 1 − 2 − 3 = −4 — e il vertice è (−1, −4). Due passaggi, senza bisogno di tracciare il grafico.',
          'Confermalo nella calcolatrice con la valutazione in un punto: valuta la tua espressione in x = −b/2a e controlla che il valore y corrisponda al tuo calcolo a mano. È un controllo di dieci secondi che scopre gli errori di segno nella formula, che sono l’errore classico qui.',
          'Vale la pena di immaginare anche l’asse di simmetria: la parabola è un’immagine speculare rispetto alla retta verticale x = −b/2a, quindi f(−b/2a + d) = f(−b/2a − d) per qualsiasi d. Puoi disegnare quell’asse come espressione parametrica (per esempio x = −1, y = t) e guardarlo dividere la curva in metà speculari.',
        ],
      },
      {
        heading: 'Guardalo muoversi: variabili con cursore',
        body: [
          'Digita a*(x - h)^2 + k in una casella y =. Le lettere a, h e k sono identificatori liberi, quindi la calcolatrice trasforma ciascuna in un cursore che puoi trascinare. Trascina h a sinistra e a destra e il vertice scivola in orizzontale; trascina k e scivola in verticale; trascina a attraverso lo zero e guarda la parabola capovolgersi da un minimo a un massimo — il vertice che salta dal fondo della curva alla cima mentre a cambia segno.',
          'È il modo più rapido per costruire l’intuizione delle trasformazioni: il vertice di a(x − h)² + k è sempre (h, k), e i cursori lo dimostrano dal vivo. Come verifica, imposta a = 1, h = 2, k = −1 e conferma che la curva diventa x^2 − 4x + 3 — sviluppando (x − 2)² − 1 si ottiene esattamente quella.',
        ],
      },
      {
        heading: 'Conferma con il marcatore di estremo',
        body: [
          'Il vertice di una parabola è anche il suo unico estremo locale — e il suo estremo globale, perché i bracci corrono verso l’infinito. Quindi i marcatori di minimo/massimo locale del pannello di analisi trovano il vertice direttamente: poni un marcatore di minimo su x^2 - 4*x + 3 e cade su (2, −1). Per le parabole che si aprono verso l’alto usa il marcatore di minimo; per quelle che si aprono verso il basso, il marcatore di massimo.',
          'Tratta il marcatore come una conferma numerica e le formule come la risposta esatta: il marcatore calcola dal grafico campionato, mentre −b/2a e la forma del vertice sono algebra esatta. Nota la divisione del lavoro con il procedimento generale di minimo/massimo — quello copre gli estremi di curve più complicate, ma per le parabole i metodi del vertice qui sopra sono più brevi ed esatti.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4*x + 3', 'x^2 + 2*x - 3', '-(x - 1)^2 + 4'],
    keyTakeaways: [
      'Il vertice è il punto di svolta della parabola: un minimo se a > 0, un massimo se a < 0.',
      'Nella forma del vertice a(x − h)² + k, il vertice è (h, k) — leggilo direttamente.',
      'Nella forma standard ax² + bx + c, il vertice si trova in x = −b/2a sull’asse di simmetria.',
      'Digita a*(x - h)^2 + k per ottenere cursori trascinabili che muovono il vertice dal vivo.',
      'Il marcatore di minimo/massimo del pannello di analisi cade esattamente sul vertice — l’estremo di una parabola è globale.',
    ],
    images: [
      {
        src: '/images/learn/find-vertex-of-parabola/graph-1.png',
        alt: 'Tre parabole y = x^2 - 4x + 3, y = x^2 + 2x - 3 e y = -(x-1)^2 + 4 tracciate insieme, ciascuna con il suo vertice visibile.',
        caption:
          'Tre parabole tracciate insieme. Le prime due si aprono verso l’alto con i vertici in basso — (2, −1) e (−1, −4) — mentre la terza si apre verso il basso con il vertice in alto, (1, 4).',
      },
      {
        src: '/images/learn/find-vertex-of-parabola/graph-2.png',
        alt: 'La parabola y = x^2 - 4x + 3 da sola, che si apre verso l’alto con il vertice in (2, -1).',
        caption:
          'y = x^2 − 4x + 3 da sola. Il vertice (2, −1) è il punto più basso della curva, sull’asse di simmetria x = 2.',
      },
    ],
    faqs: [
      {
        q: 'Il vertice è la stessa cosa del minimo o massimo locale?',
        a: 'Per una parabola, sì. Il suo unico punto di svolta è il vertice, e poiché i bracci corrono verso l’infinito è anche il minimo globale (a > 0) o il massimo globale (a < 0). È per questo che il marcatore di estremo lo trova.',
      },
      {
        q: 'La mia quadratica è in forma fattorizzata, come (x - 1)*(x - 5). Dov’è il vertice?',
        a: 'Usa la simmetria: le radici sono 1 e 5, quindi la coordinata x del vertice è il loro punto medio, 3. Poi f(3) = (2)*(−2) = −4, che dà il vertice (3, −4).',
      },
      {
        q: '−b/2a funziona per ogni quadratica?',
        a: 'Sì — per ogni y = ax² + bx + c con a ≠ 0. Ma se l’equazione è già nella forma del vertice a(x − h)² + k, salta la formula e leggi (h, k) direttamente.',
      },
    ],
    related: [
      '/it/math-functions/quadratic/',
      '/it/learn/solve-quadratic-equations/',
      '/it/learn/find-local-minimum-and-maximum/',
      '/it/learn/function-transformations/',
      '/it/learn/evaluate-functions-at-a-point/',
      '/it/learn/window-and-zoom-settings/',
      '/it/examples/projectile-motion/',
    ],
  },

  {
    slug: 'graph-inverse-trig-functions',
    title: 'Come tracciare le funzioni trigonometriche inverse (arcoseno, arcocoseno, arcotangente)',
    description:
      'Traccia arcoseno, arcocoseno e arcotangente con asin(x), acos(x) e atan(x): intervalli principali, radianti contro gradi e insidie del dominio.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: digita asin, acos, atan',
        body: [
          'Digita asin(x) per l’arcoseno, acos(x) per l’arcocoseno e atan(x) per l’arcotangente. Anche i nomi più lunghi arcsin, arccos e arctan funzionano — sono alias delle stesse funzioni. Ciò che ottieni sono tre curve corte e modeste vicino all’origine, ed è corretto: ogni funzione trigonometrica inversa restituisce esattamente un angolo per input, quindi il suo grafico è un unico ramo.',
          'Una cosa da sistemare subito: la calcolatrice lavora in radianti. Gli output sono angoli misurati in radianti, quindi asin(1) = π/2 ≈ 1.5708, non 90. Se la tua classe lavora in gradi, la conversione è una sola moltiplicazione — trattata qui sotto.',
        ],
      },
      {
        heading: 'Cosa vedrai: tre curve corte',
        body: [
          'y = asin(x) è una curva a forma di S che passa per l’origine, da (−1, −π/2) fino a (1, π/2) — ripida alle estremità, dolce nel mezzo. y = acos(x) è la sua controparte inclinata verso il basso: scende da (−1, π) a (1, 0), attraversando l’asse y in (0, π/2). y = atan(x) è la più allungata delle tre — una S che passa per l’origine definita per ogni x, che si appiattisce verso gli asintoti orizzontali y = π/2 sopra e y = −π/2 sotto senza mai toccarli.',
          'Fissale con punti esatti: asin(−1) = −π/2, asin(0) = 0, asin(1) = π/2; acos(0) = π/2; atan(1) = π/4. Ogni curva è il riflesso della sua funzione trigonometrica genitrice — ristretta a un unico tratto monotono — rispetto alla retta y = x. È per questo che asin disfa sin: valuta sin(asin(0.5)) in un punto e guarda il viaggio di andata e ritorno restituire esattamente 0.5.',
          'Scegli la finestra adatta alla famiglia: x da −2 a 2 inquadra comodamente tutta asin e acos, mentre atan merita una vista più larga (per esempio da −10 a 10) così le sue lunghe code appiattite si leggono chiaramente. E le trasformazioni si comportano onestamente qui — traccia y = asin(2*x) e il dominio si restringe a [−1/2, 1/2], perché è |2x| ≤ 1 ciò che la funzione richiede. L’algebra ti dice sempre dove la curva può vivere.',
        ],
      },
      {
        heading: 'Perché i grafici si fermano: domini e valori principali',
        body: [
          'asin e acos accettano solo input tra −1 e 1, perché nessun angolo ha un seno o un coseno fuori da quell’intervallo. Digita asin(2) e non ottieni nulla — non un malfunzionamento della calcolatrice, solo un grafico vuoto, perché la funzione non ha davvero alcun valore lì. atan non ha questa restrizione: ogni input reale produce un angolo, ed è per questo che la sua curva attraversa l’intera larghezza dello schermo.',
          'L’idea di “valore principale” è il motivo per cui vedi una sola curva invece di infinite. Infiniti angoli condividono lo stesso seno, ma una funzione deve restituire esattamente un output per input — quindi asin restituisce l’angolo in [−π/2, π/2], acos quello in [0, π] e atan quello in (−π/2, π/2). È anche per questo che ogni genitrice viene prima ristretta a un intervallo in cui supera il test della retta orizzontale: sin su [−π/2, π/2] è iniettiva, quindi ha una vera inversa lì.',
        ],
      },
      {
        heading: 'Radianti in ingresso, radianti in uscita — convertire in gradi',
        body: [
          'Poiché le funzioni trigonometriche della calcolatrice prendono i radianti, mantieni gli input in radianti quando componi: asin(sin(1)) ha senso con 1 come misura in radianti. L’input di asin in sé è un rapporto — cateto opposto su ipotenusa, per esempio — quindi non porta alcuna unità; la questione delle unità morde solo in uscita.',
          'Per leggere una risposta in gradi, moltiplica l’output per 180/pi. Digita asin(0.5)*180/pi e la calcolatrice restituisce 30 — il familiare angolo il cui seno è 1/2. E se un problema chiede “l’angolo il cui seno è 0.5” e si aspetta 30°, lo 0.5236 della calcolatrice è la stessa risposta con unità in radianti.',
        ],
      },
      {
        heading: 'Verifica da solo: il viaggio di andata e ritorno',
        body: [
          'Il modo più rapido per fidarti di questi grafici è il viaggio di andata e ritorno: scegli x = 0.5, valuta asin(0.5) ≈ 0.5236, poi valuta il sin di quel risultato — ottieni 0.5 indietro. Fai lo stesso con acos e atan. Se la composizione restituisce il numero di partenza, sia la funzione sia il grafico stanno facendo il loro lavoro.',
          'Una sottigliezza che vale la pena di conoscere: il viaggio di andata e ritorno collabora in un solo ordine sull’intervallo principale. asin(sin(x)) = x vale per x in [−π/2, π/2], ma fuori da quell’intervallo ottieni invece l’angolo equivalente dentro l’intervallo — la funzione cade sempre sul suo ramo principale. Per una dimostrazione sorprendente, traccia y = asin(sin(x)): la regola del valore principale piega l’onda sinusoidale in un’onda triangolare perfetta. Non è una stranezza della calcolatrice; è la definizione che fa il suo lavoro.',
        ],
      },
    ],
    tryExpressions: ['asin(x)', 'acos(x)', 'atan(x)'],
    keyTakeaways: [
      'Digita asin(x), acos(x), atan(x) — arcsin, arccos e arctan sono alias delle stesse funzioni.',
      'Ogni grafico è un unico ramo principale: asin → [−π/2, π/2], acos → [0, π], atan → (−π/2, π/2).',
      'asin e acos sono definite solo per |x| ≤ 1; atan è definita ovunque, con asintoti orizzontali y = ±π/2.',
      'Gli output sono in radianti — moltiplica per 180/pi per i gradi.',
      'Verifica con il viaggio di andata e ritorno: sin(asin(0.5)) = 0.5.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-1.png',
        alt: 'I grafici di y = asin(x), y = acos(x) e y = atan(x) tracciati insieme vicino all’origine.',
        caption:
          'Le tre funzioni trigonometriche inverse insieme: asin sale attraverso l’origine, acos scende da (−1, π) a (1, 0) e atan si allunga con asintoti orizzontali in y = ±π/2.',
      },
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-2.png',
        alt: 'Il grafico di y = asin(x) da solo, una curva a forma di S da (-1, -π/2) a (1, π/2) che passa per l’origine.',
        caption:
          'y = asin(x) da sola — il ramo principale dell’arcoseno. Un input, un angolo: la curva va da (−1, −π/2) a (1, π/2) e si ferma dove finisce il dominio.',
      },
    ],
    faqs: [
      {
        q: 'Perché il mio grafico dell’arcoseno si ferma in x = 1?',
        a: 'Perché l’arcoseno è definito solo per input da −1 a 1 — nessun angolo ha un seno fuori da quell’intervallo. Il grafico finisce dove finisce la funzione; non manca nulla.',
      },
      {
        q: 'Come ottengo risposte in gradi invece che in radianti?',
        a: 'Moltiplica l’output per 180/pi. Per esempio, asin(0.5)*180/pi dà 30, la misura in gradi dell’angolo il cui seno è 1/2.',
      },
      {
        q: 'Posso vedere gli altri rami dell’arcoseno, non solo quello principale?',
        a: 'Ogni ramo è di per sé una funzione, quindi puoi tracciarli separatamente: asin(x) + 2*pi disegna il ramo spostato in alto di un giro completo. Tutti soddisfano sin(y) = x — la calcolatrice usa semplicemente il ramo principale per impostazione predefinita, come ogni asin standard.',
      },
    ],
    related: [
      '/it/learn/graph-inverse-functions/',
      '/it/math-functions/sine/',
      '/it/math-functions/cosine/',
      '/it/math-functions/tangent/',
      '/it/learn/asymptotes-explained/',
      '/it/learn/function-transformations/',
      '/it/learn/amplitude-period-phase-shift/',
    ],
  },

  {
    slug: 'graph-vertical-line',
    title: 'Come tracciare una retta verticale (x = a) con la calcolatrice grafica',
    description:
      'Traccia la retta verticale x = a con un’espressione parametrica (x = 3, y = t): perché la casella y = rifiuta, più il controllo dell’intervallo di t.',
    reviewedOn: '2026-11-28',
    sections: [
      {
        heading: 'La risposta diretta: usa la forma parametrica',
        body: [
          'Digita x = 3 in una casella y = e la calcolatrice rifiuta — correttamente. Quelle caselle si aspettano il membro destro di y = f(x), e x = 3 non lo è. La risposta è un’espressione parametrica: aggiungine una, imposta x = 3 e y = t, e dai a t un intervallo come da −5 a 5. Ne esce una retta verticale perfetta in x = 3.',
          'Perché funziona? Un’espressione parametrica traccia i punti (x(t), y(t)) mentre t varia. Con x fissata a 3 e y = t che percorre il suo intervallo, ogni punto tracciato ha coordinata x 3 — che è esattamente ciò che è la retta verticale x = 3. Nell’interfaccia questo significa: scegli il tipo parametrico, digita 3 nello spazio x(t), t nello spazio y(t), e imposta l’intervallo di t in modo che copra il segmento che vuoi.',
        ],
      },
      {
        heading: 'Perché la casella y = non può farlo: non è una funzione',
        body: [
          'Una casella y = traccia funzioni: regole che assegnano esattamente un valore y a ogni valore x. La retta verticale x = 3 assegna infiniti valori y al singolo valore x 3, quindi fallisce il test della retta verticale in modo spettacolare — è l’esempio stesso da cui il test prende il nome. Nessuna espressione della forma y = f(x) potrà mai disegnarla, su nessuna calcolatrice.',
          'Questa è matematica, non una funzione mancante. La correzione è smettere di pensare “y in funzione di x” e passare al punto di vista parametrico, in cui x e y sono entrambe descritte in funzione di t e nessuna delle due è ostaggio dell’altra.',
        ],
      },
      {
        heading: 'Controllare la lunghezza con l’intervallo di t',
        body: [
          'La tua retta verticale è lunga solo quanto il viaggio di t. Con y = t che va da t = −5 a t = 5, il segmento abbraccia da y = −5 a y = 5 — una retta alta dieci unità centrata sull’asse x. Ogni espressione parametrica porta il suo intervallo di t (tMin e tMax), quindi regola quei due numeri per inquadrare esattamente il segmento che vuoi.',
          'Due note pratiche: se la retta sembra tagliata, l’intervallo di t è più stretto della tua finestra — allargalo (prova da −10 a 10) così la retta riempie la vista. E la retta è perfettamente diritta comunque, perché x non cambia mai mentre t varia; qui non c’è alcun artefatto di campionamento di cui preoccuparsi. Nemmeno la direzione dell’intervallo conta: y = t da 5 giù a −5 disegna esattamente lo stesso segmento che da −5 a 5, perché l’insieme dei punti tracciati è identico. E niente ti impedisce di aggiungerne diverse: studiando tan(x) su una finestra ampia, inserisci x = -pi/2 e x = pi/2 come due espressioni parametriche separate e ogni asintoto ottiene il suo punto di riferimento.',
          'Nota l’asimmetria con le rette orizzontali: y = 3 è una funzione perfettamente valida, quindi si digita direttamente in una casella y =. Le rette verticali hanno bisogno della porta parametrica; le rette orizzontali entrano dalla porta principale.',
        ],
      },
      {
        heading: 'Dove le rette verticali guadagnano il loro posto',
        body: [
          'Le rette verticali sono il cast di supporto della grafica: asintoti, confini e assi di simmetria. Studi y = tan(x)? Metti una x = pi/2 parametrica accanto a essa e l’asintoto diventa un punto di riferimento visibile invece di un’idea invisibile. Lavori con una parabola? Il suo asse di simmetria x = −b/2a si disegna come una retta parametrica che divide la curva in metà speculari.',
          'Segnano anche i tagli di dominio quando tracci funzioni definite a tratti — un’espressione parametrica per confine, nel valore x in cui cambia la regola — e una disequazione come x > 2 ombreggia il semipiano che crea un confine verticale. Una retta verticale non ruba mai la scena, ma i grafici intorno a essa diventano molto più facili da leggere.',
        ],
      },
      {
        heading: 'Leggere le intersezioni con una retta verticale',
        body: [
          'Disegna x = 3 attraverso qualsiasi curva e lo strumento di intersezione segnerà esattamente dove si incontrano — che è semplicemente il valore della funzione in x = 3. È la versione grafica della valutazione di f(3), e un modo comodo per leggere un valore da un grafico affollato senza seguire la curva. Se vuoi, confermalo con la tabella dei valori in x = 3; i numeri concorderanno.',
          'Abbinalo all’idea delle funzioni inverse: riflettere y = f(x) rispetto alla retta y = x scambia i ruoli delle coordinate, trasformando le rette verticali in rette orizzontali e viceversa. Una volta che sai disegnare x = a in forma parametrica, l’intera famiglia di grafici “non una funzione di x” — relazioni inverse e simili — si apre attraverso la stessa porta parametrica.',
        ],
      },
    ],
    tryExpressions: ['3', 't'],
    keyTakeaways: [
      'Una casella y = non può tracciare x = a — non è una funzione di x (una x, infinite y).',
      'La risposta: un’espressione parametrica con x = 3 e y = t.',
      'L’intervallo di t (da tMin a tMax) fissa la lunghezza del segmento — allargalo per riempire la finestra.',
      'Usa le rette verticali per asintoti, assi di simmetria (x = −b/2a) e confini di dominio delle funzioni definite a tratti.',
      'Intersecare una curva con x = a legge il valore della funzione in x = a.',
    ],
    images: [
      {
        src: '/images/learn/graph-vertical-line/graph-1.png',
        alt: 'La retta verticale x = 3 disegnata come espressione parametrica con x = 3 e y = t.',
        caption:
          'La retta verticale x = 3 disegnata come espressione parametrica (x = 3, y = t). Nessuna casella y = potrebbe produrla — è il tipo parametrico a rendere possibili le rette verticali.',
      },
      {
        src: '/images/learn/graph-vertical-line/graph-2.png',
        alt: 'La retta verticale parametrica x = 3 che abbraccia la finestra visibile, con y = t che va da -5 a 5.',
        caption:
          'La stessa retta verticale parametrica x = 3, con l’intervallo di t impostato da −5 a 5. Allargare tMin e tMax allunga il segmento; la coordinata x resta fissa a 3.',
      },
    ],
    faqs: [
      {
        q: 'Perché la calcolatrice non accetta x = 3 nella casella y =?',
        a: 'La casella si aspetta il membro destro di y = f(x) — una y per x. La retta x = 3 dà infiniti valori y per x = 3, quindi nessuna espressione di funzione può descriverla. È per questo che esiste il tipo parametrico.',
      },
      {
        q: 'Come allungo o accorcio la retta verticale?',
        a: 'Cambia l’intervallo di t dell’espressione parametrica. Con y = t, la retta va da y = tMin a y = tMax — quindi t da −10 a 10 dà una retta alta venti unità.',
      },
      {
        q: 'Posso trovare dove x = 3 incontra la mia curva?',
        a: 'Sì — traccia entrambe, poi usa il marcatore di intersezione del pannello di analisi. Il punto di incontro è (3, f(3)), il valore della funzione in x = 3.',
      },
    ],
    related: [
      '/it/learn/parametric-vs-cartesian/',
      '/it/learn/graph-inverse-functions/',
      '/it/learn/what-is-a-function/',
      '/it/learn/asymptotes-explained/',
      '/it/learn/find-intersection-of-two-graphs/',
      '/it/learn/find-vertex-of-parabola/',
      '/it/learn/graph-piecewise-functions/',
    ],
  },
];
