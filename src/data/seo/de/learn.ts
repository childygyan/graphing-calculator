/**
 * Lernartikel (Phase 8) — deutsche Übersetzung.
 *
 * Slugs, reviewedOn und tryExpressions sind DO-NOT-TRANSLATE.
 * `related`-Pfade tragen das `/de/`-Präfix.
 */
import type { LearnArticle } from '../types.js';

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'what-is-a-function',
    reviewedOn: '2026-11-28',
    title: 'Was ist eine Funktion? Definitionsbereich, Wertebereich und Notation',
    description:
      'Was eine Funktion wirklich ist: Eingaben, Ausgaben, Definitionsbereich, Wertebereich und f(x)-Notation — mit konkreten Beispielen zum Selberzeichnen.',
    sections: [
      {
        heading: 'Eine Funktion ist eine Regel mit einem Versprechen',
        body: [
          'Eine Funktion ist eine Regel, die jedem Eingabewert exakt einen Ausgabewert zuordnet. Das Wort „exakt“ leistet die ganze Arbeit: Eine Funktion darf niemals derselben Eingabe zwei verschiedene Ausgaben geben. Wenn Sie x = 2 hineingeben, liefert die Funktion eine Antwort zurück, und wenn Sie morgen wieder 2 hineingeben, erhalten Sie dieselbe Antwort. Mathematiker nennen diese Anforderung „wohldefiniert“, und sie trennt Funktionen von lockereren Beziehungen zwischen Größen.',
          'Betrachten Sie f(x) = x^2. Die Eingabe 3 erzeugt die Ausgabe 9, und die Eingabe −3 erzeugt ebenfalls 9. Das ist in Ordnung — zwei verschiedene Eingaben dürfen eine Ausgabe teilen. Was nicht in Ordnung wäre: wenn die Regel der Eingabe 3 sowohl 9 als auch 10 zuordnete. Dann wäre die Regel überhaupt keine Funktion.',
        ],
      },
      {
        heading: 'Die Notation f(x) und was sie bedeutet',
        body: [
          'Der Ausdruck f(x) wird „f von x“ gelesen und benennt die Ausgabe der Funktion f bei der Eingabe x. Der Buchstabe f ist nur ein Name; genauso gut könnten Sie g, h oder kostenVon verwenden. f(x) = 2*x + 1 zu schreiben heißt: Die Funktion f berechnet ihre Ausgabe, indem sie ihre Eingabe verdoppelt und eins addiert. Dann ist f(4) = 9, f(−1) = −1 und so weiter.',
          'Diese Notation wird mächtig, wenn Sie Funktionen vergleichen. Wenn g(x) = x^2, dann ist f(g(2)) = f(4) = 9 — Sie haben die Ausgabe von g in f hineingefüttert. Funktionen so zu verketten heißt Komposition, und die Notation macht es leicht zu verfolgen, welche Regel auf welchen Wert angewendet wird. Sie lässt Sie auch über die ganze Funktion auf einmal sprechen („f ist steigend“) statt nur über einzelne Werte.',
        ],
      },
      {
        heading: 'Definitionsbereich: die Menge der erlaubten Eingaben',
        body: [
          'Jede Funktion hat einen Definitionsbereich: die Menge der Eingabewerte, die sie akzeptiert. Für f(x) = x^2 ist jede reelle Zahl erlaubt, der Definitionsbereich ist also alle reellen Zahlen. Aber g(x) = sqrt(x) verweigert negative Eingaben — es gibt keine reelle Zahl, deren Quadrat negativ ist — also ist ihr Definitionsbereich x ≥ 0.',
          'Manchmal wird der Definitionsbereich durch die Regel selbst eingeschränkt, manchmal durch die Situation, die die Funktion modelliert. Die Funktion h(x) = 1/x schließt x = 0 aus, weil Division durch null undefiniert ist. Und wenn eine Funktion den Preis von n Äpfeln modelliert, könnte ihr natürlicher Definitionsbereich die Zählzahlen 1, 2, 3, … sein, obwohl die Formel 2.5*n gerne auch Bruchteile akzeptieren würde. Wenn Sie mit einer Funktion arbeiten, wissen Sie immer, welche Eingaben sie tatsächlich nehmen kann.',
        ],
      },
      {
        heading: 'Wertebereich: die Menge der erzeugten Ausgaben',
        body: [
          'Der Wertebereich ist die Menge der Ausgabewerte, die die Funktion tatsächlich erzeugt, während die Eingabe den Definitionsbereich durchläuft. Für f(x) = x^2 gibt Quadrieren niemals eine negative Zahl, und jede nicht-negative Zahl erscheint als irgendein Quadrat (das Quadrat ihrer Quadratwurzel). Der Wertebereich ist also alle Zahlen y ≥ 0.',
          'Definitionsbereich und Wertebereich beantworten verschiedene Fragen: Der Definitionsbereich fragt „was darf ich hineingeben?“, der Wertebereich „was kann herauskommen?“ Für f(x) = 2*x + 1 sind beide alle reellen Zahlen, weil Verdoppeln und Verschieben jeden reellen Wert erreichen kann. Für f(x) = sin(x) ist der Definitionsbereich alle reellen Zahlen, aber der Wertebereich nur [−1, 1], da die Sinuswelle ewig zwischen −1 und 1 oszilliert. Den Wertebereich zu beachten hilft, einen Graphen zu lesen: Er ist exakt die vertikale Ausdehnung der Kurve.',
        ],
      },
      {
        heading: 'All das aus einem Graphen ablesen',
        body: [
          'Ein Graph zeigt eine Funktion direkt: Jeder Punkt (x, y) auf der Kurve sagt f(x) = y. Der Definitionsbereich ist der Schatten der Kurve auf der x-Achse — die horizontale Spanne der Punkte, die tatsächlich erscheinen. Der Wertebereich ist der Schatten auf der y-Achse. Wenn die Kurve bricht oder aufhört, erscheinen diese Brüche als Lücken im Definitionsbereich.',
          'Es gibt auch einen schnellen Test: den Vertikallinientest. Wenn jede senkrechte Linie, die Sie zeichnen, die Kurve höchstens einmal kreuzt, stellt die Kurve eine Funktion dar — weil jedes x höchstens ein y hat. Ein Kreis besteht diesen Test nicht (eine senkrechte Linie durch seinen Mittelpunkt trifft ihn zweimal), darum ist ein voller Kreis nicht der Graph einer einzigen Funktion. Geben Sie die Ausdrücke unten in den Grafikrechner ein, passen Sie den Ansichtsausschnitt an und lesen Sie selbst Definitionsbereich und Wertebereich ab.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: Definitionsbereich und Wertebereich von f(x) = sqrt(x − 2)',
        body: [
          'Nehmen Sie f(x) = sqrt(x − 2) und geben Sie sqrt(x - 2) in den Rechner ein. Die Quadratwurzel lässt keine negativen Eingaben zu, also muss der Ausdruck darunter x − 2 ≥ 0 erfüllen, was x ≥ 2 bedeutet. Der Definitionsbereich ist [2, ∞) — und der Graph bestätigt es: Die Kurve beginnt bei x = 2 und läuft nach rechts, links davon ist nichts gezeichnet.',
          'Lesen Sie nun den Wertebereich aus den Werten ab. f(2) = sqrt(0) = 0, f(3) = sqrt(1) = 1, f(6) = sqrt(4) = 2, f(11) = sqrt(9) = 3. Die Ausgaben beginnen bei 0 und steigen ohne Ende, also ist der Wertebereich y ≥ 0. Prüfen Sie das am Graphen: Die Kurve beginnt im Punkt (2, 0) und steigt für immer, ohne je unter die x-Achse zu tauchen.',
          'Probieren Sie es selbst: Ändern Sie die 2 in eine 5, indem Sie sqrt(x - 5) eingeben. Die ganze Kurve wandert 3 Einheiten nach rechts, der Definitionsbereich wird x ≥ 5, und der Anfangspunkt wandert nach (5, 0) — während der Wertebereich y ≥ 0 bleibt. Eine Zahl geändert, und der Definitionsbereich folgte ihr exakt.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sqrt(x)', '1/x', 'sin(x)'],
    keyTakeaways: [
      'Eine Funktion ordnet jeder Eingabe exakt eine Ausgabe zu — dieses „eine Eingabe, eine Ausgabe“ ist ihre definierende Eigenschaft.',
      'f(x) ist „f von x“: die Ausgabe von f bei Eingabe x. Komposition f(g(x)) verkettet zwei Regeln.',
      'Der Definitionsbereich ist die Menge der erlaubten Eingaben; Division durch null und Wurzeln aus Negativen sind die klassischen Einschränkungen.',
      'Der Wertebereich ist die Menge der Ausgaben, die die Funktion tatsächlich erzeugt — die vertikale Ausdehnung ihres Graphen.',
      'Der Vertikallinientest entscheidet, ob eine Kurve eine Funktion ist: Jede senkrechte Linie darf sie höchstens einmal kreuzen.',
    ],
    faqs: [
      {
        q: 'Ist ein Kreis eine Funktion?',
        a: 'Nein — ein voller Kreis ist nicht der Graph einer Funktion, weil manche senkrechten Linien ihn zweimal kreuzen (er besteht den Vertikallinientest nicht). Die obere Kreishälfte ist es jedoch: y = sqrt(r^2 − x^2) ordnet jedem x exakt ein y zu, und die untere Hälfte y = −sqrt(r^2 − x^2) ebenso.',
      },
      {
        q: 'Was ist der Unterschied zwischen Definitionsbereich und Wertebereich?',
        a: 'Der Definitionsbereich ist die Menge der Eingaben, die eine Funktion akzeptiert; der Wertebereich ist die Menge der Ausgaben, die sie tatsächlich erzeugt. Für sin(x) ist der Definitionsbereich alle reellen Zahlen, während der Wertebereich [−1, 1] ist.',
      },
      {
        q: 'Können zwei verschiedene Eingaben dieselbe Ausgabe geben?',
        a: 'Ja. Eine Funktion muss jeder Eingabe exakt eine Ausgabe geben, aber verschiedene Eingaben dürfen eine Ausgabe teilen — zum Beispiel gilt für f(x) = x^2: f(3) = f(−3) = 9.',
      },
      {
        q: 'Was ist der Definitionsbereich von f(x) = sqrt(x − 2)?',
        a: 'x ≥ 2. Die Quadratwurzel braucht eine nicht-negative Eingabe, also muss x − 2 mindestens 0 sein. Auf dem Graphen beginnt die Kurve bei (2, 0) und läuft nach rechts, links von x = 2 ist nichts.',
      },
      {
        q: 'Wie lese ich den Wertebereich aus einem Graphen ab?',
        a: 'Sehen Sie sich die vertikale Ausdehnung der Kurve an — ihren Schatten auf der y-Achse. Für f(x) = sqrt(x − 2) beginnt die Kurve bei y = 0 und steigt für immer, also ist der Wertebereich y ≥ 0.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/math-functions/sine/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/square-root/',
      '/de/math-functions/reciprocal/',
      '/de/examples/logistic-growth/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-derivatives',
    reviewedOn: '2026-11-28',
    title: 'Ableitungen: Änderungsrate und Steigung verstehen',
    description:
      'Was eine Ableitung misst, wie sie die Steigung einer Kurve liefert und wie man steigende, fallende und Extremstellen aus ihr abliest.',
    sections: [
      {
        heading: 'Die Ableitung misst, wie schnell sich Dinge ändern',
        body: [
          'Die Ableitung einer Funktion ist eine neue Funktion, die an jedem Punkt berichtet, wie schnell sich die ursprüngliche Funktion ändert. Wenn f(x) eine Größe beschreibt — Position, Preis, Population — dann ist f′(x), die Ableitung bei x, die Rate, mit der sich diese Größe an der Stelle x ändert. Eine positive Ableitung bedeutet, dass die Größe wächst; eine negative, dass sie schrumpft; null bedeutet, dass sie momentan flach ist.',
          'Konkret ist f′(x) die Steigung der Tangente an die Kurve bei x. Zoomen Sie nah genug an fast jede glatte Kurve heran, und sie sieht wie eine Gerade aus — die Tangente — und ihre Steilheit ist die Ableitung. Darum hat die Ableitung gleichzeitig eine geometrische und eine physikalische Bedeutung: Steigung auf dem Graphen, Änderungsrate in der Welt.',
        ],
      },
      {
        heading: 'Durchschnittliche vs. momentane Änderungsrate',
        body: [
          'Über einem Intervall ist die durchschnittliche Änderungsrate von f von x = a bis x = b (f(b) − f(a)) / (b − a) — Anstieg über Lauf der Sekante zwischen den beiden Punkten. Genau so berechnen Sie Durchschnittsgeschwindigkeit: zurückgelegte Strecke geteilt durch verstrichene Zeit. Aber sie sagt nichts darüber, was zwischen a und b geschah.',
          'Die momentane Änderungsrate erhalten Sie, wenn das Intervall auf nichts schrumpft: der Grenzwert von (f(a+h) − f(a)) / h für h gegen null. Dieser Grenzwert, wenn er existiert, ist f′(a). In der Praxis berechnet der Rechner Ableitungen numerisch aus dieser Idee, und Sie können beobachten, wie sich die Sekante in die Tangente neigt, während das Intervall schrumpft. Die momentane Rate zeigt der Tacho, die durchschnittliche der Bordcomputer.',
        ],
      },
      {
        heading: 'Steigendes und fallendes Verhalten ablesen',
        body: [
          'Das Vorzeichen der Ableitung sagt Ihnen das Verhalten der Funktion. Wo f′(x) > 0, steigt die Funktion — der Graph klettert von links nach rechts. Wo f′(x) < 0, fällt er. Wo f′(x) = 0, ist die Tangente waagrecht, und die Funktion steigt und fällt momentan weder.',
          'Nehmen Sie f(x) = x^2. Ihre Ableitung ist f′(x) = 2*x, negativ für x < 0 und positiv für x > 0. Tatsächlich fällt die Parabel von links zum Ursprung hinab und steigt von dort rechts wieder auf. Für f(x) = sin(x) ist die Ableitung cos(x): Die Sinuswelle steigt, wo der Kosinus positiv ist, und fällt, wo er negativ ist, mit flachen Gipfeln exakt dort, wo cos(x) = 0.',
        ],
      },
      {
        heading: 'Kritische Punkte und lokale Extrema',
        body: [
          'Punkte, wo f′(x) = 0 oder wo die Ableitung nicht existiert, heißen kritische Punkte, und sie sind die Kandidaten für lokale Maxima und Minima — die Gipfel und Täler der Kurve. Bei x = 0 hat f(x) = x^2 die Ableitung 2*x = 0, und tatsächlich ist (0, 0) der Boden der Parabel: Die Funktion fällt, wird flach, steigt dann.',
          'Aber eine null Ableitung garantiert keinen Gipfel oder kein Tal. Für f(x) = x^3 ist die Ableitung 3*x^2, null bei x = 0 — doch die Funktion läuft gerade durch, wird für einen Augenblick an einem Wendepunkt flach und klettert dann weiter. Um einen kritischen Punkt zu klassifizieren, prüfen Sie, ob die Ableitung um ihn herum das Vorzeichen wechselt: negativ-zu-positiv ist ein lokales Minimum, positiv-zu-negativ ein lokales Maximum, kein Wechsel bedeutet keins von beiden.',
        ],
      },
      {
        heading: 'Die zweite Ableitung und die Krümmung',
        body: [
          'Zweimaliges Differenzieren gibt f′′(x), die zweite Ableitung — die Änderungsrate der Änderungsrate. Geometrisch beschreibt sie die Krümmung: Wo f′′(x) > 0, ist die Kurve linksgekrümmt und biegt sich wie eine Schale nach oben; wo f′′(x) < 0, ist sie rechtsgekrümmt und biegt sich nach unten.',
          'Für f(x) = x^3 ist die zweite Ableitung f′′(x) = 6*x: negativ links vom Ursprung, positiv rechts davon. Die Kubik biegt sich links nach unten, rechts nach oben und wechselt die Krümmung bei x = 0 — dieser Wechsel ist ein Wendepunkt. Die Krümmung vervollständigt das Bild der Kurvenform, sobald die erste Ableitung gesagt hat, wo sie steigt und fällt.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: die Ableitung von f(x) = x² bei x = 3',
        body: [
          'Geben Sie x^2 in den Rechner ein und öffnen Sie das Tangentenwerkzeug des Analysebereichs. Ziehen Sie den Tangentenpunkt auf x = 3 und lesen Sie die Steigung ab: Sie ist 6. Diese Zahl ist die Ableitung f′(3) — die momentane Änderungsrate von x² bei x = 3.',
          'Prüfen Sie es von Hand mit der Potenzregel: Die Ableitung von x² ist 2x, und 2 × 3 = 6, genau das, was das Werkzeug meldet. Versuchen Sie als Nächstes x = 1: Das Werkzeug sollte 2 melden, und 2 × 1 = 2. Bei x = 0 liegt die Tangente flach mit Steigung 0 — der Boden der Parabel, wo die Funktion aufhört zu fallen und zu steigen beginnt.',
          'Versuchen Sie nun eine Kurve mit zwei Extremstellen: Geben Sie x^3 - 3*x ein und ziehen Sie die Tangente an ihr entlang. Die Steigung meldet 0 bei x = −1 und x = 1 — Gipfel und Tal — und ist zwischen ihnen negativ, wo die Kurve fällt. Diese beiden Null-Steigungs-Punkte sind genau dort, wo die Funktion die Richtung wechselt.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'sin(x)', 'exp(x)', 'x^2 * sin(x)'],
    keyTakeaways: [
      'Die Ableitung f′(x) ist die momentane Änderungsrate von f bei x — die Steigung der Tangente.',
      'Positive Ableitung bedeutet steigend, negative fallend, null momentan flach.',
      'Kritische Punkte (wo f′ = 0 oder undefiniert ist) sind die Kandidaten für lokale Maxima und Minima; der Vorzeichenwechsel von f′ klassifiziert sie.',
      'Eine null Ableitung markiert nicht immer ein Extrem — x^3 hat f′(0) = 0, klettert aber durch einen Wendepunkt weiter.',
      'Die zweite Ableitung f′′ beschreibt die Krümmung: schalenförmig nach oben, wo positiv, nach unten, wo negativ.',
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen durchschnittlicher und momentaner Änderungsrate?',
        a: 'Die durchschnittliche Rate über [a, b] ist (f(b) − f(a)) / (b − a), die Steigung der Sekante zwischen den Endpunkten. Die momentane Rate bei a ist der Grenzwert dieses Quotienten, wenn das Intervall auf null schrumpft — die Steigung der Tangente, also f′(a).',
      },
      {
        q: 'Wenn die Ableitung an einem Punkt null ist, ist es immer ein Maximum oder Minimum?',
        a: 'Nein. Eine null Ableitung macht den Punkt nur zu einem kritischen Punkt. Für f(x) = x^3 ist f′(0) = 0, aber die Funktion steigt durch x = 0 weiter (ein Wendepunkt). Prüfen Sie, ob f′ auf beiden Seiten das Vorzeichen wechselt, um den Punkt zu klassifizieren.',
      },
      {
        q: 'Was sagt Ihnen die zweite Ableitung?',
        a: 'Sie beschreibt die Krümmung: Wo f′′(x) > 0, biegt sich die Kurve nach oben (linksgekrümmt), und wo f′′(x) < 0, biegt sie sich nach unten (rechtsgekrümmt). Punkte, wo die Krümmung wechselt, sind Wendepunkte.',
      },
      {
        q: 'Was ist die Ableitung von x² bei x = 3?',
        a: '6. Die Ableitung von x² ist 2x, und 2 × 3 = 6. Das Tangentenwerkzeug des Rechners meldet bei x = 3 dieselbe Steigung.',
      },
      {
        q: 'Wie finde ich heraus, wo eine Funktion steigt?',
        a: 'Suchen Sie, wo die Ableitung positiv ist. Auf dem Graphen ist das dort, wo die Kurve von links nach rechts steigt; mit dem Tangentenwerkzeug ist es dort, wo die gemeldete Steigung größer als null ist.',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/learn/understanding-integrals/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/cubic/',
      '/de/math-functions/sine/',
      '/de/math-functions/exponential/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-integrals',
    reviewedOn: '2026-11-28',
    title: 'Integrale und die Fläche unter einer Kurve',
    description:
      'Was bestimmte Integrale als orientierte Fläche unter einer Kurve bedeuten, wie der Hauptsatz sie mit Ableitungen verbindet und wann man sie nutzt.',
    sections: [
      {
        heading: 'Ein Integral misst angesammelte Menge',
        body: [
          'Das bestimmte Integral ∫ₐᵇ f(x) dx misst die gesamte Ansammlung von f zwischen a und b. Wenn f(x) eine Rate ist — Geschwindigkeit, Regen pro Stunde, Euro pro Stück — dann ist das Integral dieser Rate über ein Intervall die Gesamtmenge: Gesamtstrecke, Gesamtregen, Gesamtkosten. Integration addiert unendlich viele unendlich kleine Stücke, dx, jedes gewichtet mit f(x).',
          'Das direkteste Bild ist geometrisch: Wenn f(x) auf [a, b] positiv ist, gleicht das Integral der Fläche, die von der Kurve, der x-Achse und den senkrechten Linien x = a und x = b eingeschlossen wird. Jede Anwendung von Integralen ist eine Variante dieser Idee: im Kern Fläche, allgemein Ansammlung.',
        ],
      },
      {
        heading: 'Orientierte Fläche: warum Fläche negativ sein kann',
        body: [
          'Wenn die Kurve unter die x-Achse taucht, zählt das Integral diese Region als negative Fläche. Das Integral ist orientierte Fläche: Regionen über der Achse addieren, Regionen darunter subtrahieren. Also ist ∫₀^{2π} sin(x) dx = 0, weil der positive Buckel von 0 bis π und das negative Tal von π bis 2π exakt gleiche Flächen haben und sich aufheben.',
          'Diese Aufhebung ist kein Fehler, sondern ein Merkmal: Sie spiegelt echte Physik wider. Wenn die Geschwindigkeit in der ersten Hälfte einer Fahrt positiv und in der zweiten negativ ist, gibt das Integral die Verschiebung (Nettoänderung der Position), die null sein kann, obwohl der Kilometerzähler weiter Strecke gesammelt hat. Wenn Sie die Gesamtfläche unabhängig vom Vorzeichen wollen, integrieren Sie |f(x)| oder integrieren Sie die positiven und negativen Teile getrennt.',
        ],
      },
      {
        heading: 'Der Hauptsatz der Differential- und Integralrechnung',
        body: [
          'Der Hauptsatz der Differential- und Integralrechnung bindet Integrale und Ableitungen als Umkehrungen aneinander. Wenn F eine Stammfunktion von f ist — das heißt F′(x) = f(x) — dann ist ∫ₐᵇ f(x) dx = F(b) − F(a). Statt eine Fläche mit Tausenden Rechtecken anzunähern, werten Sie eine einzige Funktion an zwei Punkten aus und subtrahieren.',
          'Darum werden Integrale wo möglich symbolisch berechnet: Die Stammfunktion von 2*x ist x^2, also ist ∫₀³ 2*x dx = 3² − 0² = 9, und Sie können verifizieren, dass dies der Fläche eines Dreiecks mit Basis 3 und Höhe 6 gleicht. Der Satz verwandelt das schwere Problem (unendlich viele Schnipsel addieren) in das leichte Problem (eine Funktion zweimal auswerten).',
        ],
      },
      {
        heading: 'Fläche zwischen zwei Kurven',
        body: [
          'Integrale messen auch die Fläche, die zwischen zwei Kurven gefangen ist. Wenn g(x) ≤ h(x) auf [a, b], hat die Region zwischen ihnen die Fläche ∫ₐᵇ (h(x) − g(x)) dx. Sie subtrahieren die untere Kurve von der oberen und machen aus der Lücke ein gewöhnliches Problem der Fläche unter einer Kurve.',
          'Zum Beispiel liegt zwischen x = 0 und x = 1 die Gerade y = x über der Kurve y = x². Die Fläche zwischen ihnen ist ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6. Ein häufiger Fehler ist zu vergessen, dass sich die Kurven kreuzen können: Wo sie die Rollen tauschen, teilen Sie das Integral an den Kreuzungspunkten und integrieren |h(x) − g(x)| — sonst heben sich durch die orientierte Fläche Regionen auf, die sich addieren sollten.',
        ],
      },
      {
        heading: 'Integrale im Rechner ausprobieren',
        body: [
          'Nehmen Sie einen beliebigen Ausdruck unten und nutzen Sie die Integralwerkzeuge des Rechners, um die Fläche unter der Kurve zwischen zwei Grenzen zu schraffieren. Beobachten Sie, wie die schraffierte Region das Vorzeichen wechselt, wenn die Kurve die Achse kreuzt — das Werkzeug meldet orientierte Fläche, sodass eine symmetrische Welle wie sin(x) über eine volle Periode netto null ergibt.',
          'Versuchen Sie dann die Stammfunktions-Beziehung: Zeichnen Sie f(x) und die daraus durch Integration gebildete Ansammlung zusammen. Wo f positiv ist, steigt die angesammelte Kurve; wo f negativ ist, fällt sie; wo f null ist, verläuft sie flach. Diese Verbindung — die Ableitung der Ansammlung ist die ursprüngliche Funktion — ist der Hauptsatz in sichtbarer Form.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: die Fläche unter y = x² von 0 bis 2',
        body: [
          'Geben Sie x^2 in den Rechner ein und schraffieren Sie die Fläche unter der Kurve zwischen x = 0 und x = 2. Die schraffierte Region ist das bestimmte Integral ∫₀² x² dx — und Sie können es von Hand mit dem Hauptsatz berechnen: Eine Stammfunktion von x² ist x³/3, also ist das Integral 2³/3 − 0³/3 = 8/3, etwa 2,667.',
          'Prüfen Sie das Bild an der Zahl. Die Region ist ein gekrümmtes Dreieck unter einer Parabel, die über das Intervall von 0 auf 4 steigt, also ist eine Fläche knapp unter 3 plausibel — und 8/3 ≈ 2,667 passt. Würde das Werkzeug 20 melden, wüssten Sie schon vor jeder Algebra, dass etwas nicht stimmt.',
          'Versuchen Sie dasselbe Integral bei x^3 - 3*x von 0 bis 1: Seine Stammfunktion ist x⁴/4 − (3/2)x², also ist das Integral 1/4 − 3/2 = −5/4. Das negative Vorzeichen ist richtig — die Kurve taucht auf diesem Intervall unter die x-Achse, also ist die orientierte Fläche negativ. Schraffieren Sie sie und beobachten Sie, wie die Region unter der Achse liegt.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'abs(x - 2)', 'exp(-x^2)'],
    keyTakeaways: [
      'Das bestimmte Integral ∫ₐᵇ f(x) dx misst angesammelte Menge — geometrisch die Fläche unter der Kurve, wenn f positiv ist.',
      'Integrale berechnen orientierte Fläche: Regionen unter der x-Achse zählen als negativ und können Regionen darüber aufheben.',
      'Der Hauptsatz: ∫ₐᵇ f(x) dx = F(b) − F(a), wobei F′ = f — Differenzieren und Integrieren heben sich gegenseitig auf.',
      'Die Fläche zwischen zwei Kurven ist ∫ₐᵇ (oben − unten) dx; teilen Sie das Integral überall, wo sich die Kurven kreuzen.',
      'Verschiebung vs. Weg: Das Integral der Geschwindigkeit gibt die Nettoänderung; das Integral des Betrags gibt die insgesamt zurückgelegte Strecke.',
    ],
    faqs: [
      {
        q: 'Kann ein bestimmtes Integral negativ sein?',
        a: 'Ja. Das Integral misst orientierte Fläche, sodass Kurvenanteile unter der x-Achse negative Fläche beitragen. Zum Beispiel ist ∫₀^{2π} sin(x) dx = 0, weil sich der positive und der negative Buckel exakt aufheben.',
      },
      {
        q: 'Was ist der Hauptsatz der Differential- und Integralrechnung?',
        a: 'Er besagt: Wenn F′(x) = f(x), dann ist ∫ₐᵇ f(x) dx = F(b) − F(a). In Worten: Um f zu integrieren, finden Sie eine Funktion, deren Ableitung f ist, werten Sie sie an den Endpunkten aus und subtrahieren.',
      },
      {
        q: 'Wie finde ich die Fläche zwischen zwei Kurven?',
        a: 'Integrieren Sie die Differenz oben − unten über das Intervall: ∫ₐᵇ (h(x) − g(x)) dx, wobei h die obere Kurve ist. Wenn sich die Kurven innerhalb von [a, b] kreuzen, teilen Sie das Integral an jeder Kreuzung, damit sich nichts falsch aufhebt.',
      },
      {
        q: 'Was ist das Integral von x² von 0 bis 2?',
        a: '8/3, etwa 2,667. Eine Stammfunktion von x² ist x³/3, also ist das Integral nach dem Hauptsatz 2³/3 − 0 = 8/3.',
      },
      {
        q: 'Was ist der Unterschied zwischen einem bestimmten und einem unbestimmten Integral?',
        a: 'Ein bestimmtes Integral ∫ₐᵇ f(x) dx ist eine Zahl — die orientierte Fläche zwischen a und b. Ein unbestimmtes Integral ist eine Familie von Funktionen, F(x) + C, deren Ableitungen alle f(x) sind.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/learn/what-is-a-function/',
      '/de/math-functions/sine/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/absolute-value/',
      '/de/examples/damped-oscillation/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'asymptotes-explained',
    reviewedOn: '2026-11-28',
    title: 'Asymptoten: Senkrecht, waagrecht und schräg',
    description:
      'Asymptoten verstehen — Geraden, denen sich ein Graph nähert, ohne sie je zu berühren. Senkrechte, waagrechte und schräge Asymptoten mit klaren Beispielen.',
    sections: [
      {
        heading: 'Was eine Asymptote wirklich ist',
        body: [
          'Eine Asymptote ist eine Gerade, der sich eine Kurve beliebig nahe annähert, während die Eingabe irgendwohin Extremes geht — hinaus ins Unendliche oder hinein in einen Punkt, wo die Funktion explodiert — ohne die Gerade je zu berühren (im Grenzwertsinn). Die Kernidee ist Annäherung, nicht Kontakt: Die Kurve kann der Geraden so nahe kommen, wie Sie wollen, vorausgesetzt, Sie gehen weit genug.',
          'Es gibt drei Arten von Asymptoten. Senkrechte Asymptoten sind senkrechte Geraden x = a, wo die Funktion nahe a unbeschränkt wächst. Waagrechte Asymptoten sind waagrechte Geraden y = L, auf die sich die Funktion für x → ±∞ einpendelt. Schräge Asymptoten sind diagonale Geraden, denen die Funktion folgt, wenn sie im Unendlichen ungefähr linear wächst. Jeder Typ wird anders erkannt und sagt Ihnen etwas über das Verhalten der Funktion auf lange Sicht oder nahe einer Singularität.',
        ],
      },
      {
        heading: 'Senkrechte Asymptoten: wo die Funktion explodiert',
        body: [
          'Eine senkrechte Asymptote x = a tritt auf, wo die Funktionswerte gegen +∞ oder −∞ schießen, während x sich a nähert. Das klassische Beispiel ist f(x) = 1/x bei x = 0: Setzen Sie 0,1 ein und erhalten Sie 10, setzen Sie 0,001 ein und erhalten Sie 1000, und es gibt keinen endlichen Wert bei exakt 0, weil Division durch null undefiniert ist.',
          'Um sie in einer rationalen Funktion zu finden, faktorisieren Sie den Nenner: Jeder Faktor (x − a), der sich nicht mit dem Zähler kürzt, gibt typischerweise eine senkrechte Asymptote bei x = a. Aber Kürzung zählt — in g(x) = (x^2 − 1)/(x − 1) kürzt sich der Faktor (x − 1), sodass x = 1 ein Loch (eine hebbare Unstetigkeit) ist, keine Asymptote. Wenn Sie f(x) = 1/x zeichnen und auf x = 0 zoomen, fliegen die zwei Äste vertikal auseinander, und der Rechner muss beim Zeichnen vermeiden, einen irreführenden Strich über die Lücke zu ziehen.',
        ],
      },
      {
        heading: 'Waagrechte Asymptoten: das Verhalten im Unendlichen',
        body: [
          'Eine waagrechte Asymptote beschreibt, wohin die Funktion tendiert, wenn x in einer Richtung groß wird. Wenn sich f(x) einem endlichen Wert L nähert für x → ∞ (oder x → −∞), dann ist y = L eine waagrechte Asymptote. Für f(x) = 1/x schrumpfen die Werte gegen 0, wenn x wächst — also ist y = 0 die waagrechte Asymptote.',
          'Für eine rationale Funktion p(x)/q(x) vergleichen Sie die Grade: Wenn der Grad des Nenners höher ist, ist die waagrechte Asymptote y = 0; wenn die Grade gleich sind, ist sie y = (Leitkoeffizient von p) / (Leitkoeffizient von q); wenn der Grad des Zählers höher ist, gibt es keine waagrechte Asymptote — die Funktion wächst unbeschränkt und folgt möglicherweise stattdessen einer schrägen. Beachten Sie, dass eine Kurve ihre waagrechte Asymptote für moderate x-Werte kreuzen darf; die Asymptote beschränkt nur die fernen Enden.',
        ],
      },
      {
        heading: 'Schräge Asymptoten: einer diagonalen Geraden folgen',
        body: [
          'Wenn der Zähler einer rationalen Funktion exakt einen Grad höher ist als der Nenner, wächst die Funktion im Unendlichen ungefähr wie eine Gerade, und diese Gerade ist die schräge Asymptote. Nehmen Sie f(x) = (x^2 + 1)/x: Polynomdivision gibt x + 1/x, und für x → ±∞ verschwindet der 1/x-Term und lässt y = x als die Asymptote zurück, der sich die Kurve anschmiegt.',
          'Sie können das visuell prüfen, indem Sie Funktion und Gerade y = x zusammen zeichnen und weit herauszoomen: Die Lücke zwischen ihnen schrumpft auf null zusammen. Schräge Asymptoten kommen in der Praxis seltener vor als die anderen beiden Typen, tauchen aber immer auf, wenn ein Quotient linear wächst — zum Beispiel in manchen Wirtschaftsmodellen mit Stückkosten plus fixen Gemeinkosten, geteilt durch die Menge.',
        ],
      },
      {
        heading: 'Warum Asymptoten beim Zeichnen wichtig sind',
        body: [
          'Asymptoten sind das Skelett eines Graphen: Sie sagen Ihnen, wohin die Kurve nahe ihrer Problemstellen und an den Enden muss, bevor Sie einen einzigen Zwischenpunkt berechnen. Skizzieren Sie zuerst die Asymptoten — senkrechte Linien an den Explosionspunkten, die waagrechte oder schräge Leitlinie im Unendlichen — und füllen Sie dann die braven Segmente dazwischen aus.',
          'Sie warnen auch vor Einschränkungen des Definitionsbereichs (senkrechte Asymptoten markieren ausgeschlossene Eingaben) und vor irreführenden Darstellungen. Ein einfacher Plotter kann eine fast senkrechte Linie über eine senkrechte Asymptote zeichnen und die zwei Äste verbinden, als ginge die Funktion durch die Lücke. Geben Sie 1/x in den Rechner ein, zoomen Sie auf x = 0 und überzeugen Sie sich, dass Sie zwei getrennte Äste mit einer echten Lücke sehen — diese Lücke ist die sichtbar gemachte Asymptote.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: die Asymptoten von f(x) = (2x² + 3)/(x² − 1)',
        body: [
          'Geben Sie (2*x^2 + 3)/(x^2 - 1) in den Rechner ein. Beginnen Sie mit den senkrechten Asymptoten: Der Nenner ist null, wenn x² = 1, also x = 1 und x = −1. Kein Faktor kürzt sich mit dem Zähler, also sind beide echte senkrechte Asymptoten — der Graph schießt nahe jeder von ihnen Richtung Unendlichkeit.',
          'Prüfen Sie das Explodieren numerisch. Bei x = 1,01 ist der Wert etwa 250,7; bei x = 0,99 ist er etwa −249,2. Das Vorzeichen wechselt, weil der Nenner über x = 1 hinweg das Vorzeichen wechselt, während der Zähler positiv bleibt. Zoomen Sie auf x = 1 und beobachten Sie, wie die zwei Äste in entgegengesetzte Richtungen auseinanderfliegen.',
          'Nun die waagrechte Asymptote: Zähler und Nenner haben denselben Grad, also ist die Asymptote y = (Leitkoeffizient des Zählers)/(Leitkoeffizient des Nenners) = 2/1 = 2. Prüfen Sie es weit draußen: Bei x = 10 ist der Wert 203/99 ≈ 2,05, schon nahe bei 2, und er nähert sich weiter an, wenn x wächst.',
        ],
      },
    ],
    tryExpressions: ['1/x', '(x^2 + 1)/x', '(2*x^2 + 3)/(x^2 - 1)', 'tan(x)'],
    keyTakeaways: [
      'Eine Asymptote ist eine Gerade, der sich eine Kurve beliebig nahe annähert — senkrecht (x = a), waagrecht (y = L) oder schräg (diagonal).',
      'Senkrechte Asymptoten treten auf, wo die Funktion gegen ±∞ explodiert; bei rationalen Funktionen suchen Sie nach ungekürzten Nennernullstellen.',
      'Waagrechte Asymptoten beschreiben das Verhalten im Unendlichen: Vergleichen Sie Zähler- und Nennergrad bei rationalen Funktionen.',
      'Wenn der Zähler einen Grad höher ist als der Nenner, folgt der Graph einer schrägen Asymptote wie y = x.',
      'Eine Kurve kann eine waagrechte Asymptote bei moderaten x-Werten kreuzen — die Asymptote regiert nur die fernen Enden.',
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen einer senkrechten Asymptote und einem Loch?',
        a: 'Eine senkrechte Asymptote x = a ist, wo die Funktion nahe a unbeschränkt wächst (z. B. 1/x bei x = 0). Ein Loch (hebbare Unstetigkeit) ist, wo ein gekürzter Faktor die Funktion an einem einzelnen Punkt undefiniert lässt, die nahen Werte aber endlich bleiben — z. B. vereinfacht sich (x^2 − 1)/(x − 1) zu x + 1 mit einem Loch bei x = 1.',
      },
      {
        q: 'Kann ein Graph seine Asymptote kreuzen?',
        a: 'Er kann eine waagrechte Asymptote für endliche x kreuzen — zum Beispiel kreuzt f(x) = sin(x)/x die Gerade y = 0 immer wieder, doch y = 0 ist trotzdem ihre waagrechte Asymptote, da f(x) → 0 für x → ±∞. Eine senkrechte Asymptote kann man am Explosionspunkt selbst nicht kreuzen, da die Funktion dort undefiniert ist.',
      },
      {
        q: 'Wie finde ich die waagrechte Asymptote einer rationalen Funktion?',
        a: 'Grade vergleichen: Wenn der Grad des Nenners größer ist, ist die Asymptote y = 0; wenn die Grade gleich sind, ist sie y = (Leitkoeffizient des Zählers)/(Leitkoeffizient des Nenners); wenn der Grad des Zählers exakt um eins größer ist, gibt es stattdessen eine schräge Asymptote (gefunden durch Polynomdivision).',
      },
      {
        q: 'Was sind die Asymptoten von (2x² + 3)/(x² − 1)?',
        a: 'Senkrechte Asymptoten bei x = 1 und x = −1, wo der Nenner null ist, und eine waagrechte Asymptote bei y = 2, dem Verhältnis der Leitkoeffizienten (beide Grade sind gleich).',
      },
      {
        q: 'Wie unterscheide ich eine senkrechte Asymptote von einem Loch?',
        a: 'Faktorisieren Sie die rationale Funktion. Ein Nennerfaktor, der sich mit dem Zähler kürzt, hinterlässt ein Loch an diesem x-Wert; ein Faktor, der sich nicht kürzt, hinterlässt dort eine senkrechte Asymptote. Die Wertetabelle bestätigt es: Endliche Nachbarn bedeuten ein Loch, explodierende Nachbarn eine Asymptote.',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/math-functions/reciprocal/',
      '/de/math-functions/tangent/',
      '/de/math-functions/natural-logarithm/',
      '/de/examples/logistic-growth/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'graphing-inequalities',
    reviewedOn: '2026-11-28',
    title: 'Ungleichungen in zwei Variablen zeichnen',
    description:
      'Ungleichungen wie y > x^2 zeichnen: Randkurven, gestrichelte vs. durchgezogene Linien, Schraffur und Testpunkte — Schritt für Schritt erklärt.',
    sections: [
      {
        heading: 'Von Gleichungen zu Ungleichungen',
        body: [
          'Die Gleichung y = x^2 zeichnet eine einzige Kurve: die Parabel. Die Ungleichung y > x^2 verlangt mehr — jeden Punkt (x, y), dessen y-Koordinate über der Parabel liegt. Statt einer Kurve ist die Lösung eine ganze Region: die unendliche Fläche über der Kurve. Eine Ungleichung zu zeichnen heißt, die Grenze zu zeichnen und die Seite zu schraffieren, die sie erfüllt.',
          'Dieser Wechsel von Kurve zu Region ist der eigentliche gedankliche Schritt. Eine Gleichung in zwei Variablen beschreibt typischerweise eine eindimensionale Kurve; eine Ungleichung beschreibt eine zweidimensionale Region, deren Rand diese Kurve ist. Jeder Punkt, den Sie testen, gehört entweder zur Region oder nicht, und die Randkurve ist die Stelle, an der Gleichheit gilt.',
        ],
      },
      {
        heading: 'Randkurven: gestrichelt vs. durchgezogen',
        body: [
          'Der erste Schritt ist, die Grenze zu zeichnen — die Gleichung, die Sie erhalten, wenn Sie das Ungleichheitszeichen durch = ersetzen. Für y ≥ x^2 ist die Grenze die Parabel y = x^2, und sie wird durchgezogen gezeichnet, weil ihre Punkte die Ungleichung erfüllen: Die Grenze ist in der Lösung enthalten.',
          'Für strikte Ungleichungen (< oder >) wird die Grenze gestrichelt gezeichnet, weil Punkte auf der Kurve selbst die Ungleichung nicht erfüllen. y > x^2 und y ≥ x^2 unterscheiden sich nur an der Parabel selbst, doch dieser hauchdünne Unterschied zählt in Optimierungsproblemen, in denen ein Optimum exakt auf einer strikten Grenze unerreichbar ist. Der Rechner folgt dieser Konvention: gestrichelt für strikt, durchgezogen für nicht-strikt.',
        ],
      },
      {
        heading: 'Schraffur und die Testpunkt-Methode',
        body: [
          'Sobald die Grenze gezeichnet ist, teilt sie die Ebene in Regionen (meist zwei). Wählen Sie einen beliebigen Punkt abseits der Grenze — einen Testpunkt —, setzen Sie ihn in die Ungleichung ein und prüfen Sie, ob die Aussage wahr ist. Wenn ja, schraffieren Sie die ganze Region, in der dieser Punkt liegt; wenn nicht, die andere Seite.',
          'Für y > x^2 liegt der Ursprung (0, 0) nahe — Moment, er liegt auf der Grenze. Nehmen Sie stattdessen (0, 1): 1 > 0 ist wahr, also schraffieren Sie die Region über der Parabel, die (0, 1) enthält. Machen Sie es sich zur Gewohnheit: Prüfen Sie immer zuerst, dass Ihr Testpunkt nicht auf der Grenze liegt, und vergewissern Sie sich bei komplizierten Ungleichungen mit einem zweiten Punkt in der schraffierten Region.',
        ],
      },
      {
        heading: 'Systeme von Ungleichungen und zulässige Bereiche',
        body: [
          'In der Praxis kommen meist mehrere Ungleichungen auf einmal vor — ein System. Die Lösung ist die Menge der Punkte, die alle gleichzeitig erfüllen: der Schnitt der einzelnen schraffierten Regionen. Jede neue Ungleichung kann die Lösung nur verkleinern, niemals vergrößern, weil Punkte nun einen weiteren Test bestehen müssen.',
          'Das ist das geometrische Herz der linearen Programmierung: Nebenbedingungen wie x ≥ 0, y ≥ 0 und 2*x + 3*y ≤ 12 schneiden einen polygonalen zulässigen Bereich aus der Ebene heraus, und das Optimum einer linearen Zielfunktion sitzt immer an einer seiner Ecken. Schraffieren Sie jede Ungleichung der Reihe nach, behalten Sie nur die Überlappung — der zulässige Bereich, der übrig bleibt, ist der Ort, an dem alle Nebenbedingungen zugleich gelten. Probieren Sie y ≤ x^2 und y ≥ −x zusammen aus, um einen linsenförmigen Schnitt zu sehen, der von zwei Kurven begrenzt wird.',
        ],
      },
      {
        heading: 'Einen schraffierten Graphen lesen',
        body: [
          'Ein fertiger Ungleichungsgraph sagt drei Dinge: die Grenze (mit ihrer gestrichelt/durchgezogen-Bedeutung), die schraffierte Lösungsregion und — implizit — alles außerhalb der Schraffur, das die Ungleichung nicht erfüllt. Wenn Sie einen solchen Graphen lesen, bestimmen Sie zuerst die Randkurve und ob sie strikt ist, und bestätigen Sie dann die Schraffur mit einem schnellen Testpunkt im Kopf.',
          'Häufige Fehler beim Ablesen: vergessen, dass die unschraffierte Seite ausgeschlossen ist (nicht „unbekannt“), eine gestrichelte Grenze für eine enthaltene halten und bei Systemen jede Ungleichung schraffieren, ohne je den Schnitt zu bilden. Geben Sie die Ausdrücke unten ein, wechseln Sie zwischen strikten und nicht-strikten Formen und beobachten Sie, wie sich Schraffur und Grenzstil ändern, während sich die Bedeutung der Region um genau die Randkurve verschiebt.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: y > 2x − 1 zeichnen',
        body: [
          'Geben Sie die Ungleichung y > 2*x - 1 ein (oder geben Sie 2*x - 1 als Randausdruck ein und schraffieren Sie darüber). Die Grenze ist die Gerade y = 2x − 1, gestrichelt gezeichnet, weil die Ungleichung strikt ist — Punkte auf der Geraden selbst erfüllen y > 2x − 1 nicht.',
          'Wählen Sie einen Testpunkt abseits der Geraden: Der Ursprung (0, 0) ist am einfachsten. Einsetzen ergibt 0 > −1, was wahr ist, also schraffieren Sie die Seite, die den Ursprung enthält — alles über der Geraden. Bestätigen Sie mit einem zweiten Punkt: (0, −2) ergibt −2 > −1, falsch, also bleibt die Region unter der Geraden unschraffiert.',
          'Drehen Sie nun das Vorzeichen um und geben Sie y ≤ 2*x - 1 ein. Zwei Dinge ändern sich: Die Grenze wird durchgezogen, weil Punkte auf der Geraden die Ungleichung nun erfüllen, und die Schraffur wechselt auf die Region unter der Geraden. Der einzige Unterschied zwischen den beiden Graphen liegt in der Grenze selbst — eine Geradenbreite an Punkten, enthalten oder nicht.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2 - x', 'abs(x)', 'sin(x)'],
    keyTakeaways: [
      'Eine Ungleichung in zwei Variablen beschreibt eine Region der Ebene; ihr Rand ist die Randkurve, wo Gleichheit gilt.',
      'Zeichnen Sie die Grenze gestrichelt für strikte Ungleichungen (<, >) und durchgezogen, wenn die Grenze enthalten ist (≤, ≥).',
      'Nutzen Sie einen Testpunkt abseits der Grenze, um zu entscheiden, welche Seite zu schraffieren ist; prüfen Sie bei komplexen Fällen mit einem zweiten Punkt nach.',
      'Die Lösung eines Ungleichungssystems ist der Schnitt der einzelnen Regionen — jede Nebenbedingung kann ihn nur schrumpfen.',
      'In der linearen Programmierung tritt das Optimum einer linearen Zielfunktion an einem Eckpunkt des zulässigen Bereichs auf.',
    ],
    faqs: [
      {
        q: 'Wann nutze ich eine gestrichelte statt einer durchgezogenen Linie?',
        a: 'Nutzen Sie eine gestrichelte Grenze für strikte Ungleichungen (< oder >), weil Punkte auf der Grenze die Ungleichung nicht erfüllen. Nutzen Sie eine durchgezogene Grenze für ≤ oder ≥, wo die Grenzpunkte in der Lösung enthalten sind.',
      },
      {
        q: 'Woher weiß ich, welche Seite der Grenze zu schraffieren ist?',
        a: 'Wählen Sie einen Testpunkt, der nicht auf der Grenze liegt, setzen Sie ihn in die Ungleichung ein und schraffieren Sie die Region, die den Punkt enthält, wenn die Aussage wahr ist — sonst schraffieren Sie die andere Region.',
      },
      {
        q: 'Was ist der zulässige Bereich in einem Ungleichungssystem?',
        a: 'Es ist der Schnitt aller einzelnen Lösungsregionen: die Menge der Punkte, die jede Ungleichung auf einmal erfüllen. In der linearen Programmierung tritt das Optimum einer linearen Zielfunktion über einem polygonalen zulässigen Bereich immer an einer Ecke (einem Scheitel) dieses Bereichs auf.',
      },
      {
        q: 'Wie sieht der Graph von y > 2x − 1 aus?',
        a: 'Eine gestrichelte Gerade y = 2x − 1 mit der Region darüber schraffiert. Die Grenze ist gestrichelt, weil die Ungleichung strikt ist, und der Ursprung (0, 0) besteht den Test (0 > −1), also ist die schraffierte Seite die, die den Ursprung enthält.',
      },
      {
        q: 'Wie zeichne ich y ≤ 3?',
        a: 'Zeichnen Sie die waagrechte Gerade y = 3 durchgezogen — die Grenze ist enthalten — und schraffieren Sie alles darunter. Jeder Punkt mit y-Koordinate 3 oder weniger erfüllt die Ungleichung.',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/absolute-value/',
      '/de/math-functions/square-root/',
      '/de/examples/projectile-motion/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'parametric-vs-cartesian',
    reviewedOn: '2026-11-28',
    title: 'Parametrische vs. kartesische Gleichungen',
    description:
      'Kartesische Gleichungen y = f(x) vs. parametrische x(t), y(t): was jede ausdrücken kann, wann welche passt und wie man zwischen ihnen umrechnet.',
    sections: [
      {
        heading: 'Kartesische Form: y als Funktion von x',
        body: [
          'Die kartesische Form y = f(x) ist die vertraute: Für jedes x liefert die Gleichung das y. Sie ist die natürliche Sprache der Funktionen — jede senkrechte Linie trifft den Graphen höchstens einmal, sodass die Kurve sich vertikal niemals auf sich selbst zurückbiegt. Eingabe-Ausgabe-Denken, Definitionsbereich und Wertebereich sowie der Vertikallinientest gehören alle zu dieser Form.',
          'Aber die Form hat eine harte Grenze: Sie kann keine Kurven beschreiben, die Schleifen bilden, sich selbst schneiden oder vertikal verlaufen. Ein Kreis braucht zwei kartesische Gleichungen (obere und untere Hälfte); eine zweimal gezeichnete oder rückwärts durchlaufene Kurve ist unausdrückbar. Wann immer Position, Form oder Bewegung reicher ist als „ein y pro x“, geht der kartesischen Form der Platz aus.',
        ],
      },
      {
        heading: 'Parametrische Form: beide Koordinaten folgen einem Parameter',
        body: [
          'Parametrische Gleichungen führen eine dritte Variable ein, den Parameter t, und definieren x und y getrennt: x = x(t), y = y(t). Während t seinen Bereich durchläuft, zeichnet der Punkt (x(t), y(t)) die Kurve. Der Einheitskreis wird zu x = cos(t), y = sin(t) für t in [0, 2π) — ein sauberes Gleichungspaar, kein Aufteilen in Hälften, keine ±-Mehrdeutigkeit.',
          'Der Parameter trägt oft Bedeutung: Er kann Zeit sein. Dann zeichnet x = t, y = t^2 die Parabel y = x^2 von links nach rechts, während t wächst, während x = −t, y = t^2 dieselbe Parabel von rechts nach links zeichnet. Gleiche Form, entgegengesetzte Reisen — eine Unterscheidung, die die kartesische Form nicht einmal aussprechen kann. Die parametrische Form trennt, wie die Kurve aussieht, davon, wie sie durchlaufen wird.',
        ],
      },
      {
        heading: 'Zwischen den beiden Formen umrechnen',
        body: [
          'Von parametrisch zu kartesisch zu gehen heißt, den Parameter zu eliminieren. Wenn x = t und y = t^2, gibt Einsetzen direkt y = x^2. Für x = cos(t), y = sin(t) nutzt Quadrieren und Addieren cos²t + sin²t = 1, um x² + y² = 1 zurückzugewinnen. Zum Eliminieren braucht es meist etwas Algebra und eine gut gewählte Identität.',
          'Die umgekehrte Richtung — eine kartesische Kurve parametrisieren — hat immer mindestens eine triviale Antwort: Setzen Sie x = t, y = f(t). Die interessanten Parametrisierungen sind die nicht-trivialen, wie der Kreis oben oder x = t^2, y = t^4 − 3*t^2 für eine Kurve, die Punkte erneut besucht. Beachten Sie, dass beim Umrechnen Information verloren gehen kann: t aus x = t, y = t^2 zu eliminieren verwirft die Durchlaufrichtung, die nur die parametrische Form festhielt.',
        ],
      },
      {
        heading: 'Wann jede Form das richtige Werkzeug ist',
        body: [
          'Nutzen Sie die kartesische Form, wenn die Beziehung echt funktional ist — eine Ausgabe pro Eingabe — und wenn Sie Analysis-Werkzeuge (Ableitungen, Integrale, Nullstellensuche) in ihrer einfachsten Gestalt wollen. Die meisten Formeln in Wissenschaft und Wirtschaft kommen so daher.',
          'Nutzen Sie die parametrische Form für geschlossene Kurven, sich selbst schneidende Kurven und alles mit Bewegung oder Durchlauf — Wurfbahnen mit Zeit als Parameter, Lissajous-Figuren, zahnradartige Epizykel. Greifen Sie auch zu ihr, wenn eine kartesische Gleichung sperrig ist: Die Kurve x = y^2 ist eine vollkommen gute seitliche Parabel, aber sie ist keine Funktion von x, während x = t^2, y = t sie mühelos parametrisiert. Wenn die Kurve Schleifen bildet oder der Durchlauf zählt, gehen Sie parametrisch.',
        ],
      },
      {
        heading: 'Den Unterschied im Rechner sehen',
        body: [
          'Zeichnen Sie y = sin(x) in kartesischer Form, dann zeichnen Sie x = t, y = sin(t) parametrisch über demselben Fenster: identische Kurven, weil das zweite nur eine Umparametrisierung des ersten ist. Versuchen Sie nun x = sin(t), y = sin(2*t) — eine Lissajous-Figur — und fragen Sie, welche einzige kartesische Gleichung y = f(x) sie erzeugen könnte. Keine kann: Die Kurve kreuzt sich selbst und ordnet einem x mehrere y-Werte zu.',
          'Passen Sie den t-Bereich an und beobachten Sie den Durchlauf: Mit t von 0 bis π erhalten Sie die halbe Figur, mit 0 bis 2π das Ganze. Diese Kontrolle darüber, wie viel der Kurve gezeichnet wird und in welcher Reihenfolge, ist der entscheidende Vorteil der parametrischen Form — und der Grund, warum Bewegung, von Wurfgeschossen bis zu Planetenbahnen, parametrisch modelliert wird.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: Kreis und Parabel parametrisch nachzeichnen',
        body: [
          'Geben Sie das parametrische Paar x = cos(t), y = sin(t) mit dem t-Bereich von 0 bis 2*pi ein. Während t von 0 bis 2π läuft, zeichnet der Punkt den Einheitskreis einmal, beginnend bei (1, 0) und dorthin zurückkehrend — eine Kurve, die keine einzige kartesische Gleichung y = f(x) zeichnen kann.',
          'Prüfen Sie den Durchlauf mit der Tabelle: Bei t = 0 ist der Punkt (1, 0); bei t = π/2 ist er (0, 1); bei t = π ist er (−1, 0). Verkleinern Sie nun den t-Bereich auf 0 bis pi und beobachten Sie, wie der Kreis ein Halbkreis wird — nur die obere Hälfte wird gezeichnet, weil der Parameter auf halbem Weg stehen blieb.',
          'Zeichnen Sie dann eine Kurve nach, die Sie schon kennen: x = t, y = t^2 mit t von −3 bis 3. Das Ergebnis ist die Parabel y = x², und die Tabelle bestätigt es — bei t = 2 ist der Punkt (2, 4), bei t = −2 ist er (−2, 4). Dieselbe Form, zwei Beschreibungen: Kartesisch sagt, was y für jedes x ist, parametrisch sagt, wie der Punkt reist.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'cos(x)', 'sqrt(4 - x^2)'],
    keyTakeaways: [
      'Die kartesische Form y = f(x) gibt ein y pro x — sie kann keine Schleifen, senkrechten Segmente oder Selbstschnitte beschreiben.',
      'Die parametrische Form x = x(t), y = y(t) zeichnet eine Kurve, während t variiert; t repräsentiert oft Zeit und kodiert die Durchlaufrichtung.',
      'Der Einheitskreis braucht zwei kartesische Gleichungen, aber ein parametrisches Paar: x = cos(t), y = sin(t).',
      'Das Eliminieren des Parameters rechnet parametrisch in kartesisch um, aber die Information über die Durchlaufrichtung geht verloren.',
      'Nutzen Sie die parametrische Form, wenn die Kurve Schleifen bildet, sich selbst schneidet oder wenn es auf den Durchlauf ankommt; nutzen Sie kartesisch für funktionale Beziehungen.',
    ],
    faqs: [
      {
        q: 'Kann jede parametrische Kurve als y = f(x) geschrieben werden?',
        a: 'Nein. Nur Kurven, die den Vertikallinientest bestehen, können das. Ein Kreis, eine Lissajous-Figur oder jede Kurve, die einem x zwei y-Werte zuordnet, hat keine einzige kartesische Gleichung y = f(x) — obwohl Teile davon separat so geschrieben werden können.',
      },
      {
        q: 'Was repräsentiert der Parameter t normalerweise?',
        a: 'Oft Zeit: x = x(t), y = y(t) beschreibt dann eine Position, die sich über die Zeit entwickelt. Aber t ist nur eine Durchlaufvariable — jedes Intervall funktioniert, und dieselbe geometrische Kurve kann von vielen verschiedenen Parametrisierungen durchlaufen werden, vorwärts oder rückwärts, schnell oder langsam.',
      },
      {
        q: 'Wie rechne ich parametrische Gleichungen in kartesische Form um?',
        a: 'Eliminieren Sie den Parameter: Lösen Sie eine Gleichung nach t auf (oder nutzen Sie eine Identität) und setzen Sie in die andere ein. Für x = cos(t), y = sin(t) gibt Quadrieren und Addieren x² + y² = 1 via cos²t + sin²t = 1.',
      },
      {
        q: 'Wie zeichne ich einen Kreis parametrisch?',
        a: 'Geben Sie x = cos(t), y = sin(t) als parametrischen Ausdruck mit dem t-Bereich von 0 bis 2*pi ein. Während t eine volle Runde läuft, zeichnet der Punkt den Einheitskreis einmal.',
      },
      {
        q: 'Was passiert, wenn ich den t-Bereich ändere?',
        a: 'Nur ein Teil der Kurve wird gezeichnet. Mit t von 0 bis pi wird der Kreis x = cos(t), y = sin(t) ein Halbkreis — der Parameter steuert, wie viel der Kurve nachgezeichnet wird.',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/learn/graphing-inequalities/',
      '/de/math-functions/sine/',
      '/de/math-functions/cosine/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/square-root/',
      '/de/examples/lissajous-curve/',
      '/de/examples/projectile-motion/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-piecewise-functions',
    reviewedOn: '2026-11-28',
    title: 'Stückweise definierte Funktionen mit dem Grafikrechner zeichnen',
    description:
      'Stückweise Funktionen auf dem Rechner ehrlich zeichnen: jedes Stück als parametrischer Ausdruck mit eigenem t-Bereich — Schritt für Schritt.',
    sections: [
      {
        heading: 'Die kurze Antwort',
        body: [
          'Eine stückweise definierte Funktion ist eine Funktion, deren Regel sich ändert, je nachdem, wo Sie sich auf der x-Achse befinden — eine Formel für negative x, eine andere für x größer als 2, und so weiter. Unser Rechner hat keine native stückweise Eingabe und keine Vergleichs- oder Indikatorausdrücke — also gehen Sie so vor: Geben Sie jedes Stück als eigenen parametrischen Ausdruck ein. Wählen Sie die parametrische Art, setzen Sie x = t und y = die Formel des Stücks, dann setzen Sie den t-Bereich (tMin und tMax) auf das Definitionsintervall dieses Stücks. Wiederholen Sie das für jedes Stück, und der Graph zeigt jede Formel nur dort, wo ihre Regel gilt.',
          'Nehmen Sie das klassische Beispiel f(x) = x² für x < 0 und f(x) = 2x + 1 für x ≥ 0. Sie geben zwei parametrische Ausdrücke ein: Der erste ist x = t, y = t² mit dem t-Bereich von −5 bis 0; der zweite ist x = t, y = 2t + 1 mit dem t-Bereich von 0 bis 5. Weil t hier die Rolle von x spielt, wird jedes Stück exakt über seinem Intervall gezeichnet. Probieren Sie die beiden Ausdrücke unten aus, um dieses Paar auf einem Bildschirm zu sehen — der linke Ast ist das Parabelstück, das bei (0, 0) endet, und der rechte Ast ist das Geradenstück, das bei (0, 1) beginnt. Bei x = 0 gibt es einen Sprung von 1, also treffen sich die beiden Stücke nicht.',
          'Zwei Hinweise vorab. Erstens werden Endpunkte als einfache durchgehende Punkte gezeichnet — der Rechner markiert offene versus geschlossene Kreise nicht — lesen Sie also aus Ihrer Definition ab, welchem Stück die Grenze gehört, nicht aus dem Bild. Zweitens, wo zwei Stücke eine Grenze teilen, geben Sie sie dem Stück, dem sie gehört, und verifizieren Sie mit der Wertetabelle.',
        ],
      },
      {
        heading: 'Schritt für Schritt: Ihr erster stückweiser Graph',
        body: [
          'Beginnen Sie mit einem sauberen Arbeitsbereich und klicken Sie auf „Ausdruck hinzufügen“, dann wählen Sie die parametrische Art. Sie erhalten ein x(t)-Feld und ein y(t)-Feld. Tippen Sie t in x(t) — dadurch folgt die horizontale Koordinate direkt dem Parameter, sodass t sich exakt wie x verhält. In y(t) tippen Sie die Formel des ersten Stücks, zum Beispiel t^2. Öffnen Sie die Einstellungen des Ausdrucks und finden Sie die t-Bereich-Steuerung: Setzen Sie tMin = −5 und tMax = 0 für ein Stück, das für x < 0 definiert ist.',
          'Fügen Sie einen zweiten parametrischen Ausdruck für das nächste Stück hinzu: x(t) = t, y(t) = 2*t + 1, mit tMin = 0 und tMax = 5. Zoomen Sie heraus, bis beide Äste sichtbar sind. Sie sollten links die Parabel sehen, die bei (0, 0) endet, und rechts die Gerade, die bei (0, 1) beginnt — dem Wert, den das Geradenstück an der Grenze liefert. Die beiden Stücke treffen sich nicht: Bei x = 0 gibt es einen Sprung von 1, weil die Definition dort die Regel wechselt. Wenn Sie ein drittes Stück brauchen, fügen Sie einen weiteren parametrischen Ausdruck auf dieselbe Weise hinzu; es gibt keine Grenze dafür, wie viele Stücke Sie stapeln können. Wenn ein Ast nicht erscheint, prüfen Sie, ob der t-Bereich sein Intervall wirklich abdeckt und ob die Ausdrucksart parametrisch ist, nicht kartesisch.',
        ],
      },
      {
        heading: 'Jedes Stück mit dem t-Bereich auf sein Definitionsintervall setzen',
        body: [
          'Der t-Bereich ist der Motor dieser ganzen Methode, also lohnt es sich, ihn genau zu verstehen. Weil x = t ist, ist das Intervall, über das Sie t laufen lassen, exakt das Intervall, über das dieses Stück gezeichnet wird. Ein Stück, das für x < 2 definiert ist, bekommt tMax = 2; ein Stück, das für x ≥ −3 definiert ist, bekommt tMin = −3. Für ein Stück ohne Grenze auf einer Seite — die äußeren Stücke der meisten Definitionen — nutzen Sie einen großzügigen Bereich wie −10 bis 10 und lassen Sie das Graphenfenster entscheiden, was sichtbar ist.',
          'Übersetzen Sie die Ungleichung sorgfältig. Das Stück x > 1 beginnt knapp über 1, also ist sein tMin 1. Das Stück x ≤ 4 läuft bis einschließlich 4, also ist sein tMax 4. In Intervallschreibweise bekommt das Stück auf [−2, 3) tMin = −2 und tMax = 3. Schreiben Sie das Intervall jedes Stücks neben seine Formel, bevor Sie etwas tippen — diese Übersetzung ist, wo die meisten Fehler passieren.',
          'Wenn zwei Intervalle einen Grenzpunkt teilen, darf nur ein Stück ihn besitzen. Für f(x) = x², wenn x ≤ 0, und f(x) = x, wenn x > 0, besitzt das erste Stück die Grenze: Geben Sie ihm tMax = 0 und dem zweiten Stück tMin = 0. Ihre Definition entscheidet, welchem Stück die Grenze gehört — der Rechner zeichnet keinen unterscheidenden Marker.',
        ],
      },
      {
        heading: 'Endpunkte: was der Graph zeigt (und was nicht)',
        body: [
          'Das eine, was diese Methode nicht kann, ist offene und geschlossene Kreise zu zeichnen. Auf Papier würden Sie einen Punkt mit einem ausgefüllten Punkt markieren, wenn das Stück ihn enthält, und mit einem offenen Kreis, wenn nicht; der Rechner zeichnet jeden Endpunkt gleich, als Teil der durchgehenden Kurve. Form, Steigung und Position jedes Stücks sind alle richtig — nur die Offen-versus-Geschlossen-Konvention fehlt, und Sie tragen diese Information aus Ihrer schriftlichen Definition mit.',
          'Verifizieren Sie deshalb Grenzwerte immer numerisch: Öffnen Sie die Wertetabelle für jeden Ausdruck und schauen Sie sich die Zeile für den Grenzparameterwert an. Im Sprungbeispiel f(x) = 1 für x < 0 und f(x) = 2 für x ≥ 0 zeigt die Tabelle des ersten Stücks bei t = 0 y = 1 und die des zweiten y = 2 — der Sprung ist echt, und die Tabelle beweist ihn, auch wenn beide Endpunkte als einfache Punkte dargestellt werden. Wenn die Werte mit Ihrer Definition nicht übereinstimmen, passen Sie an, welches Stück die Grenze besitzt.',
          'Diese Verifizierungsgewohnheit fängt auch Definitionsbereichsfehler: Ein Stück, das vom falschen Start zeichnet, bedeutet, dass sein tMin falsch ist, und eines, das zu früh endet, bedeutet, dass sein tMax falsch ist. Vergleichen Sie die Tabelle an der Grenze mit Ihrer Definition, und der Fehler verrät sich selbst.',
        ],
      },
      {
        heading: 'Durchgerechnetes Beispiel: die Betragsfunktion',
        body: [
          'Die Betragsfunktion ist die klassische stückweise Übung: |x| ist gleich −x, wenn x < 0, und x, wenn x ≥ 0. Geben Sie zwei parametrische Ausdrücke ein: x(t) = t, y(t) = -t mit dem t-Bereich von −5 bis 0, und x(t) = t, y(t) = t mit dem t-Bereich von 0 bis 5. Das Ergebnis ist die vertraute V-Form mit ihrer Ecke exakt im Ursprung. Sie können Ihre Arbeit prüfen, indem Sie sie mit dem eingebauten Betragsausdruck abs(x) vergleichen, der als kartesischer Graph eingegeben wird — die beiden sollten exakt übereinander liegen.',
          'Die Ecke im Ursprung ist eine gute Erinnerung an einen häufigen Fehler: Die beiden Stücke müssen an einer gemeinsamen Grenze übereinstimmen, wenn die Funktion dort stetig ist. Bei t = 0 sind sowohl −t als auch t gleich 0, also ist das V nahtlos. Wenn Ihre Definition die Stücke an einer Grenze nicht übereinstimmen lässt — zum Beispiel f(x) = 1 für x < 0 und f(x) = 2 für x ≥ 0 — zeigt der Graph korrekt einen Sprung, und Sie lesen diesen Sprung aus der Tabelle ab, nicht aus speziellen Markern.',
          'Ein Sprungbeispiel, das sich auszuprobieren lohnt: f(x) = 1 für x < 0 und f(x) = 2 für x ≥ 0. Zwei parametrische Einträge — x = t, y = 1 mit t von −5 bis 0, und x = t, y = 2 mit t von 0 bis 5 — erzeugen zwei waagrechte Strahlen mit einem sichtbaren Sprung bei x = 0. Auf einem TI-84 würden Sie Stücke über das Y=-Menü mit Vergleichslogik eingeben; hier ersetzt der parametrische Ansatz diese Logik durch einen Ausdruck pro Stück, einen t-Bereich pro Intervall und die Tabelle als verlässliche Prüfung an jeder Grenze.',
        ],
      },
    ],
    tryExpressions: ['t^2', '2*t + 1'],
    keyTakeaways: [
      'Zeichnen Sie jedes Stück als parametrischen Ausdruck x = t, y = Stück(t), mit dem t-Bereich auf das Definitionsintervall dieses Stücks gesetzt.',
      'Weil x = t ist, verhält sich t wie x — tMin und tMax sind also einfach die Intervallendpunkte des Stücks.',
      'Endpunkte werden als einfache Punkte gezeichnet: Der Rechner markiert offene versus geschlossene Kreise nicht, also lesen Sie die Zugehörigkeit aus Ihrer Definition ab.',
      'Verifizieren Sie jeden Grenzwert mit der Wertetabelle; sie zeigt die exakte Zahl, wo sich die Stücke treffen oder springen.',
      'Stücke müssen an gemeinsamen Grenzen übereinstimmen, damit Stetigkeit gilt — die Tabelle am Grenzparameter deckt jede Abweichung auf.',
    ],
    images: [
      {
        src: '/images/learn/graph-piecewise-functions/graph-1.png',
        alt: 'Zweistückiger parametrischer Graph: die Parabel y = t hoch 2 für negative t und die Gerade y = 2 t plus 1 für nicht-negative t, mit einem Sprung von 1 bei x = 0 — die Parabel endet bei (0, 0) und die Gerade beginnt bei (0, 1).',
        caption: 'Beide Probeausdrücke zusammen als parametrische Stücke gezeichnet: y = t² für t von −5 bis 0 und y = 2t + 1 für t von 0 bis 5. Beachten Sie den Sprung bei x = 0: Das Parabelstück endet bei (0, 0) und das Geradenstück beginnt bei (0, 1).',
      },
      {
        src: '/images/learn/graph-piecewise-functions/graph-2.png',
        alt: 'Parametrischer Graph des einzelnen Ausdrucks y = t hoch 2 mit x = t, der den linken Ast der stückweisen Funktion zeigt.',
        caption: 'Der erste Probeausdruck allein: x = t, y = t² ist das Parabelstück, das den linken Ast (x < 0) der stückweisen Funktion bildet.',
      },
    ],
    faqs: [
      {
        q: 'Kann ich eine stückweise Funktion direkt mit geschweiften Klammern oder Wenn-dann-Logik eingeben?',
        a: 'Nein — der Rechner hat keine native stückweise Eingabe und keine Vergleichs- oder Indikatorausdrücke. Der unterstützte Ablauf ist ein parametrischer Ausdruck pro Stück: x = t, y = die Formel des Stücks, mit einem t-Bereich, der zum Definitionsintervall des Stücks passt.',
      },
      {
        q: 'Warum sehen meine Endpunkte ausgefüllt aus, auch wenn die Definition den Punkt ausschließt?',
        a: 'Endpunkte werden immer als Teil der durchgehenden Kurve gezeichnet; offene versus geschlossene Kreise werden nicht dargestellt. Nutzen Sie die Wertetabelle am Grenzparameter, um den exakten Wert zu sehen und zu bestätigen, welches Stück den Punkt besitzt.',
      },
      {
        q: 'Kann ich eine Treppenfunktion auf diese Weise zeichnen, mit einer anderen Konstanten auf jedem Intervall?',
        a: 'Ja — jede konstante Stufe ist ihr eigenes Stück: x = t, y = die Konstante der Stufe, mit dem t-Bereich, der das Intervall dieser Stufe abdeckt. Stapeln Sie so viele Stufen, wie Sie brauchen, und bestätigen Sie jeden Sprung mit der Wertetabelle.',
      },
    ],
    related: [
      '/de/learn/parametric-vs-cartesian/',
      '/de/graphing-calculator/',
      '/de/learn/graphing-inequalities/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/absolute-value/',
      '/de/learn/what-is-a-function/',
    ],
  },
  {
    slug: 'find-roots-and-zeros',
    reviewedOn: '2026-11-28',
    title: 'Nullstellen auf dem Grafikrechner finden',
    description:
      'Nullstellen finden: y = f(x) eingeben, den Analysebereich öffnen und x-Achsenabschnitte mit Markern ablesen — Schritt für Schritt.',
    sections: [
      {
        heading: 'Die kurze Antwort',
        body: [
          'Die Nullstellen einer Funktion sind die x-Werte, wo ihr Graph die x-Achse kreuzt oder berührt — die Lösungen von f(x) = 0. Auf unserem Rechner ist der direkte Weg: Tippen Sie die rechte Seite von y = f(x) als kartesischen Ausdruck, dann öffnen Sie den Analysebereich und wählen Sie das Nullstellen-Werkzeug. Der Rechner markiert jeden x-Achsenabschnitt auf dem Graphen und meldet seine Koordinaten. Für y = x² − 4 erhalten Sie Marker bei (−2, 0) und (2, 0) — die beiden Werte, die x² − 4 = 0 erfüllen.',
          'Das ist dieselbe Operation, die Sie vielleicht von einem TI-84 kennen, wo Sie 2nd → TRACE → 2:zero drücken und dann linke und rechte Grenzen wählen; hier gibt es keinen Grenzen-Wählschritt, weil der Analysebereich den sichtbaren Graphen scannt und die Nullstellen markiert, die er sehen kann. Das Ergebnis ist identisch: x-Werte, wo die Kurve die Achse trifft.',
          'Eine Voraussetzung: Die Nullstelle muss in Ihrem aktuellen Fenster sichtbar sein. Wenn der Graph keine x-Achsenabschnitte zeigt, zoomen Sie heraus oder verschieben Sie, bevor Sie das Werkzeug nutzen — es markiert, was es sehen kann, nicht was die Funktion außerhalb des Rahmens versteckt.',
        ],
      },
      {
        heading: 'Schritt für Schritt: die Nullstellen von y = x² − 4 finden',
        body: [
          'Geben Sie x^2 - 4 als kartesischen Ausdruck ein. Zoomen Sie auf ein Standardfenster, sodass beide Achsenabschnitte sichtbar sind — die Parabel kreuzt die Achse bei x = −2 und x = 2. Öffnen Sie den Analysebereich und wählen Sie „Nullstellen“. Der Rechner setzt Marker auf jeden Achsenabschnitt und listet ihre Koordinaten auf.',
          'Lesen Sie die Koordinaten ab: Jeder Marker sitzt konstruktionsbedingt bei y = 0, also ist die x-Koordinate die Nullstelle. Bestätigen Sie durch algebraisches Prüfen: (−2)² − 4 = 0 und 2² − 4 = 0. Das Werkzeug ist ein Finder, kein Beweiser — ein schnelles Einsetzen wie dieses ist gute Praxis.',
          'Nutzen Sie die Wertetabelle als zweite Prüfung: Scrollen Sie die Tabelle, bis y zwischen aufeinanderfolgenden Zeilen das Vorzeichen wechselt oder exakt 0 trifft. Für x^2 - 4 zeigt die Tabelle y = 0 bei x = −2 und x = 2 direkt, was beide Marker bestätigt.',
        ],
      },
      {
        heading: 'Mehrfache Nullstellen, berührende Nullstellen und Nullstellen, die das Werkzeug verpasst',
        body: [
          'Polynome können mehrere Nullstellen haben, und das Werkzeug markiert alle, die es im Fenster sieht — für x³ − 3x landen die Marker bei x = −√3, x = 0 und x = √3 (etwa −1,732, 0 und 1,732). Wenn Sie mehr Nullstellen erwarten, als Sie sehen, erweitern Sie das Fenster; Nullstellen außerhalb des sichtbaren Rahmens werden nicht gemeldet.',
          'Berührende Nullstellen brauchen Sorgfalt: Der Graph von y = (x − 1)² berührt die Achse bei x = 1, ohne zu kreuzen, weil der Wert an genau einem Punkt null ist. Das Werkzeug markiert ihn trotzdem, da es Nullstellen der Funktion erkennt, nicht nur Vorzeichenwechsel. Verifizieren Sie durch Einsetzen: (1 − 1)² = 0.',
          'Eine Nullstelle, die das Werkzeug nicht erreichen kann, ist eine, die das Fenster oder die Auflösung versteckt — eine sehr schmale Senke, die die Achse kaum kreuzt, kann durchrutschen. Zoomen Sie auf verdächtige Regionen hinein und führen Sie das Werkzeug erneut aus; die Tabelle, mit feinen Schritten gescannt, ist die zuverlässige Absicherung.',
        ],
      },
      {
        heading: 'Eine Nullstelle numerisch verifizieren',
        body: [
          'Marker melden dezimale Näherungen, also verifizieren Sie sie. Einsetzen ist am schnellsten für einfache Ausdrücke: Setzen Sie das gemeldete x wieder in die Formel ein und bestätigen Sie, dass das Ergebnis 0 ist (oder innerhalb der Rundung bei 0 liegt). Für x³ − 3x bei x ≈ 1,732: 1,732³ − 3 × 1,732 ≈ 5,196 − 5,196 ≈ 0.',
          'Die Wertetabelle gibt eine systematische Prüfung. Geben Sie den Ausdruck ein, öffnen Sie seine Tabelle und suchen Sie eine Zeile, wo y = 0 ist oder wo y zwischen benachbarten Zeilen das Vorzeichen wechselt — ein Vorzeichenwechsel klammert eine Nullstelle zwischen diesen beiden x-Werten ein. Verkleinern Sie den Tabellenschritt, um sie weiter einzugrenzen.',
          'Machen Sie es sich zur Gewohnheit: Zeichnen, markieren, dann einsetzen. Der Graph findet Kandidaten, der Marker meldet Koordinaten, und Einsetzen beweist die Antwort. Jeder Schritt dauert Sekunden, und zusammen schließen sie Fehlablesungen aus.',
        ],
      },
      {
        heading: 'Wenn es keine Nullstellen gibt',
        body: [
          'Manche Funktionen berühren die x-Achse nie, und die ehrliche Antwort ist, dass es keine reellen Nullstellen gibt. y = x² + 1 ist immer mindestens 1, also schwebt ihr Graph über der Achse und das Werkzeug meldet nichts. Dasselbe gilt für y = exp(x), die sich der Achse nähert, sie aber nie erreicht.',
          'Unterscheiden Sie „keine Nullstellen“ von „Nullstellen außerhalb des Fensters“: Bevor Sie schließen, zoomen Sie großzügig heraus. Wenn ein weites Fenster immer noch keine Achsenabschnitte zeigt, hat die Funktion wahrscheinlich keine. Eine letzte Prüfung ist das lokale Min/Max-Werkzeug — wenn der tiefste Punkt von y = x² + 1 bei (0, 1) liegt, bleibt der Graph nachweislich über der Achse.',
          'Denken Sie daran, dass dieses Werkzeug nur reelle Nullstellen findet. Eine quadratische Gleichung mit negativer Diskriminante, wie x² + 1 = 0, hat keine reellen Lösungen, also gibt es auf einem reellwertigen Graphen nichts zu markieren. Das ist kein Versagen des Werkzeugs; es ist die richtige Antwort auf der reellen Zahlengeraden.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^3 - 3*x'],
    keyTakeaways: [
      'Nullstellen sind die x-Werte, wo f(x) = 0 — die x-Achsenabschnitte des Graphen.',
      'Tippen Sie die rechte Seite als kartesischen Ausdruck, öffnen Sie den Analysebereich und wählen Sie „Nullstellen“, um jeden sichtbaren x-Achsenabschnitt zu markieren.',
      'Das Werkzeug markiert nur Nullstellen innerhalb des aktuellen Fensters — zoomen Sie heraus, wenn Sie Nullstellen erwarten, die Sie nicht sehen können.',
      'Bestätigen Sie jede Nullstelle durch Einsetzen oder mit der Wertetabelle, besonders dort, wo der Graph die Achse nur berührt.',
      'Ein Graph, der die Achse nie trifft, hat keine reellen Nullstellen; das richtige Ergebnis ist eine leere Markerliste.',
    ],
    images: [
      {
        src: '/images/learn/find-roots-and-zeros/graph-1.png',
        alt: 'Graph von y = x hoch 2 minus 4 und y = x hoch 3 minus 3 x mit Nullstellen-Markern auf jedem x-Achsenabschnitt.',
        caption: 'Beide Probeausdrücke zusammen gezeichnet: y = x² − 4 zeigt Nullstellen bei x = −2 und x = 2, während y = x³ − 3x drei Nullstellen nahe x = −1,732, 0 und 1,732 zeigt. Beachten Sie, wie jeder Marker exakt dort sitzt, wo seine Kurve die Achse kreuzt.',
      },
      {
        src: '/images/learn/find-roots-and-zeros/graph-2.png',
        alt: 'Graph der einzelnen Parabel y = x hoch 2 minus 4 mit Nullstellen-Markern an ihren beiden x-Achsenabschnitten.',
        caption: 'Der erste Probeausdruck allein: y = x² − 4 kreuzt die x-Achse bei x = −2 und x = 2, den beiden Lösungen von x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen einer Nullstelle und einer Wurzel?',
        a: 'Sie sind dasselbe: Eine Nullstelle von f ist ein x-Wert mit f(x) = 0, und eine Wurzel der Gleichung f(x) = 0 ist derselbe x-Wert. Unser Analysebereich nennt das Werkzeug „Nullstellen“; beide Wörter bedeuten die x-Achsenabschnitte.',
      },
      {
        q: 'Warum meldet das Werkzeug eine Nullstelle mit einem winzigen y-Wert ungleich null?',
        a: 'Die Markerkoordinaten sind numerische Näherungen, also kann Rundung ein mikroskopisch kleines y ungleich null hinterlassen. Lesen Sie es als null — und bestätigen Sie, indem Sie den x-Wert wieder in Ihren Ausdruck einsetzen.',
      },
      {
        q: 'Kann ich finden, wo sich zwei Graphen schneiden?',
        a: 'Ja — nutzen Sie die Schnittpunkt-Marker des Analysebereichs, wenn beide Graphen sichtbar sind; er markiert die Punkte, die die beiden Kurven gemeinsam haben. Schnittpunkte von y = f(x) mit der Geraden y = 0 sind genau die Nullstellen von f.',
      },
    ],
    related: [
      '/de/learn/graph-piecewise-functions/',
      '/de/examples/projectile-motion/',
      '/de/graphing-calculator/',
      '/de/scientific-calculator/',
      '/de/math-functions/quadratic/',
      '/de/learn/understanding-derivatives/',
    ],
  },
  {
    slug: 'graph-polar-equations',
    reviewedOn: '2026-11-28',
    title: 'Polargleichungen mit dem Grafikrechner zeichnen',
    description:
      'Polargleichungen r = f(θ) auf dem Rechner zeichnen: Ausdrucksart auf polar umschalten, theta tippen und θ von 0 bis 2π laufen lassen.',
    sections: [
      {
        heading: 'Die kurze Antwort',
        body: [
          'Eine Polargleichung beschreibt eine Kurve mit r = f(θ): der Abstand r vom Ursprung beim Winkel θ. Um eine auf unserem Rechner zu zeichnen, fügen Sie einen Ausdruck hinzu und schalten Sie seine Art von kartesisch auf polar, dann tippen Sie die rechte Seite mit theta als Variable — zum Beispiel ergibt 2*sin(3*theta) r = 2 sin(3θ). Der Graph entsteht, indem θ seinen Bereich durchläuft — ein vollständiges Bild braucht also typischerweise θ von 0 bis 2π.',
          'Probieren Sie die drei Ausdrücke unten im polaren Modus aus: 2*sin(3*theta) zeichnet eine dreiblättrige Rose, 1 + cos(theta) zeichnet eine Kardioide (eine herzförmige Kurve), und die Konstante 3 zeichnet einen Kreis mit Radius 3 um den Ursprung. Alle drei zusammen zeigen, wie verschiedene r(θ)-Formeln aus demselben Mechanismus völlig unterschiedliche Formen erzeugen.',
          'Beachten Sie: theta ist auf diesem Rechner eine reservierte Variable — wie x und t kann sie nicht zum Schieberegler werden. Genau das brauchen Sie hier: θ ist der durchlaufende Parameter, kein Wert zum Ziehen. Wenn Sie einen einstellbaren Parameter innerhalb einer polaren Formel brauchen, nutzen Sie einen freien Buchstaben wie a, und der Schieberegler erscheint automatisch.',
        ],
      },
      {
        heading: 'Schritt für Schritt: eine polare Rose zeichnen',
        body: [
          'Klicken Sie auf „Ausdruck hinzufügen“ und ändern Sie die Ausdrucksart auf polar — dadurch wird das y=-Feld durch ein r=-Feld ersetzt. Tippen Sie 2*sin(3*theta) in das r-Feld und schreiben Sie die Multiplikation zwischen 2 und sin explizit. Wenn Sie 2sin(3theta) ohne Stern tippen, versteht der Rechner es nicht — schreiben Sie also in jedem Produkt das *.',
          'Setzen Sie den θ-Bereich auf einen vollen Durchlauf: θ von 0 bis 2*pi. Ein Teilbereich zeichnet nur eine Teilrose — praktisch, um zu beobachten, wie die Kurve entsteht, aber für die volle Blüte brauchen Sie die vollen 2π. Zoomen Sie so, dass das Fenster auf beiden Achsen etwa −3 bis 3 umspannt, da diese Rose sich in jede Richtung 2 Einheiten vom Ursprung erstreckt.',
          'Lesen Sie das Ergebnis ab: Der Graph zeichnet drei identische Blütenblätter. Die „3“ in 3θ sorgt für die drei Blütenblätter — allgemein erzeugt r = a sin(nθ) mit ungeradem n n Blütenblätter und mit geradem n 2n Blütenblätter. Ändern Sie die 3 in eine 2 und sehen Sie zu, wie die Rose sich mit vier Blütenblättern neu zeichnet — der schnellste Weg, die Regel zu verinnerlichen.',
        ],
      },
      {
        heading: 'Klassische polare Formen, die man kennen sollte',
        body: [
          'Eine kleine Bibliothek von Formen deckt das meiste ab, was Ihnen begegnen wird. Kreise um den Ursprung sind Konstanten: r = 3 ist ein Kreis mit Radius 3. Kreise durch den Ursprung kommen von r = a cos(θ) oder r = a sin(θ), die Kreise mit Durchmesser |a| entlang der x-Achse beziehungsweise y-Achse ergeben.',
          'Kardioiden und Pascalsche Schnecken gehören zur Familie r = a ± b cos(θ) (oder sin). Wenn a = b ist, wie in 1 + cos(theta), erhalten Sie die Kardioide — eine Herzform mit ihrer Spitze im Ursprung. Wenn a > b ist, erhalten Sie eine eingedellte oder konvexe Pascalsche Schnecke ohne innere Schleife; wenn a < b ist, bildet die Kurve eine innere Schleife.',
          'Rosen sind r = a sin(nθ) oder r = a cos(nθ). Die Amplitude a bestimmt die Blütenblattlänge, die Frequenz n die Blütenblattzahl (n Blütenblätter für ungerades n, 2n für gerades n). Spiralen wie r = theta brauchen einen längeren θ-Bereich — probieren Sie θ von 0 bis 6*pi aus, um zu sehen, wie sich die Spirale nach außen windet.',
        ],
      },
      {
        heading: 'Fenster- und θ-Bereich-Tipps',
        body: [
          'Polare Graphen reagieren empfindlicher auf ein schlecht gewähltes Fenster als kartesische, weil die Kurve sich um den Ursprung windet. Wenn Ihre Rose beschnitten aussieht, zoomen Sie symmetrisch heraus, bis die ganze Form passt; das voreingestellte, annähernd quadratische Fenster passt meist, sobald man es skaliert hat. Da r negativ sein kann, kann sich die Kurve entgegengesetzt zu der Richtung erstrecken, in die θ zeigt — das ist normales Verhalten in Polarkoordinaten, kein Fehler.',
          'Der θ-Bereich bestimmt, wie viel von der Kurve gezeichnet wird. Volle 0 bis 2π vervollständigen jede Standardform; kürzere Bereiche zeichnen Teilbögen, was praktisch ist, um zu sehen, wie die Kurve nachgezeichnet wird. Wenn eine Form unvollständig aussieht, ist der Bereich das Erste, was Sie prüfen sollten.',
          'Für Spiralen und andere Kurven, die mit θ weiter wachsen, verlängern Sie den Bereich in Vielfachen von 2π und zoomen Sie zwischendurch heraus. Jede zusätzliche Windung von θ fügt der Spirale eine weitere Schleife hinzu, und Sie können das Wachstumsmuster direkt beobachten.',
        ],
      },
      {
        heading: 'Häufige Fehler',
        body: [
          'Der häufigste Fehler: eine polare Formel in einen kartesischen Ausdruck zu tippen. 2*sin(3*theta) als y = 2 sin(3θ) einzugeben zeichnet eine Sinuswelle, keine Rose, weil theta dort nicht die horizontale Achse ist. Prüfen Sie immer, ob die Ausdrucksart „polar“ lautet, bevor Sie das Ergebnis beurteilen.',
          'Der zweite ist, die explizite Multiplikation zu vergessen. Der Rechner braucht 2*sin(3*theta), nicht 2sin(3theta); er braucht cos(theta), und er braucht theta ausgeschrieben — das Symbol θ, von einer Tastatur getippt, wird nicht akzeptiert. Wenn ein Ausdruck einen Fehler zeigt, prüfen Sie zuerst die *-Zeichen.',
          'Der dritte ist ein verkürzter θ-Bereich, der eine Form halb gezeichnet lässt, was wie eine völlig andere Kurve aussehen kann. Eine dreiblättrige Rose, die nur über 0 bis π gezeichnet wird, sieht aus wie ein seltsamer Klecks; stellen Sie den vollen Bereich 0 bis 2π wieder her und die Blütenblätter erscheinen. Wenn ein polarer Graph falsch aussieht, prüfen Sie Art, dann *, dann Bereich — in dieser Reihenfolge.',
        ],
      },
    ],
    tryExpressions: ['2*sin(3*theta)', '1 + cos(theta)', '3'],
    keyTakeaways: [
      'Schalten Sie die Ausdrucksart auf polar und tippen Sie r als Funktion von theta, z. B. 2*sin(3*theta).',
      'Nutzen Sie ein explizites * für jede Multiplikation und schreiben Sie theta aus — theta ist reserviert und kann kein Schieberegler werden.',
      'Lassen Sie θ über volle 0 bis 2π laufen für vollständige Standardformen; verlängern Sie den Bereich für Spiralen.',
      'r = a sin(nθ) macht Rosen (n Blütenblätter für ungerades n, 2n für gerades n); r = a ± b cos(θ) macht Kardioiden und Pascalsche Schnecken.',
      'Wenn ein polarer Graph falsch aussieht, prüfen Sie zuerst die Ausdrucksart, dann fehlende *-Zeichen, dann den θ-Bereich.',
    ],
    images: [
      {
        src: '/images/learn/graph-polar-equations/graph-1.png',
        alt: 'Polarer Graph mit einer dreiblättrigen Rose r = 2 sin(3 θ), einer Kardioide r = 1 + cos θ und einem Kreis r = 3, alle um den Ursprung.',
        caption: 'Alle drei Probeausdrücke im polaren Modus: Die Rose r = 2 sin(3θ) hat drei Blütenblätter, r = 1 + cos θ zeichnet eine Kardioide und r = 3 ist ein Kreis mit Radius 3. Beachten Sie, wie jede Formel aus demselben r(θ)-Mechanismus eine völlig andere Form erzeugt.',
      },
      {
        src: '/images/learn/graph-polar-equations/graph-2.png',
        alt: 'Polarer Graph des einzelnen Ausdrucks r = 2 sin(3 θ), eine symmetrische dreiblättrige Rose um den Ursprung.',
        caption: 'Der erste Probeausdruck allein: r = 2 sin(3θ) lässt θ von 0 bis 2π laufen, um drei identische Blütenblätter zu zeichnen, jedes 2 Einheiten lang.',
      },
    ],
    faqs: [
      {
        q: 'Warum hat meine Rose eine andere Blütenblattzahl als erwartet?',
        a: 'Für r = a sin(nθ) oder a cos(nθ) ergibt ungerades n n Blütenblätter und gerades n 2n Blütenblätter — n = 3 gibt also drei Blütenblätter, aber n = 2 gibt vier. Prüfen Sie auch, ob θ volle 0 bis 2π durchläuft, da ein verkürzter Bereich eine Teilblume zeichnet.',
      },
      {
        q: 'Was bedeutet es, wenn r negativ ist?',
        a: 'Ein negatives r setzt den Punkt in die entgegengesetzte Richtung des Winkels θ — beim Winkel θ + π statt θ. Das ist ganz normales Verhalten in Polarkoordinaten — und der Grund für die symmetrischen Formen von Rosen und Pascalschen Schnecken. Kein Fehler.',
      },
      {
        q: 'Kann ich einen polaren Graphen animieren?',
        a: 'Ja — setzen Sie einen freien Buchstaben wie a in die Formel (zum Beispiel a*sin(3*theta)) und ziehen Sie den Schieberegler, der erscheint. Die Blütenblätter wachsen und schrumpfen live — eine ausgezeichnete Art zu sehen, was die Amplitude bewirkt.',
      },
    ],
    related: [
      '/de/learn/graph-piecewise-functions/',
      '/de/learn/find-roots-and-zeros/',
      '/de/examples/polar-rose/',
      '/de/math-functions/sine/',
      '/de/math-functions/cosine/',
      '/de/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'tangent-line-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Eine Tangente an eine Kurve in einem Punkt zeichnen',
    description:
      'Tangente an jedem Punkt der Kurve zeichnen: y = f(x) eingeben, Tangentenwerkzeug im Analysebereich wählen und die Steigung ablesen.',
    sections: [
      {
        heading: 'Die kurze Antwort',
        body: [
          'Die Tangente an einem Punkt einer Kurve ist die Gerade, die die Kurve dort gerade berührt und ihrer Richtung folgt — ihre Steigung ist gleich der Ableitung an diesem Punkt. Auf unserem Rechner gehen Sie so vor: Zeichnen Sie y = f(x) als kartesischen Ausdruck, öffnen Sie den Analysebereich und wählen Sie das Tangentenwerkzeug. Klicken Sie einen Punkt auf der Kurve an (oder ziehen Sie den Punkt an ihr entlang), und der Rechner zeichnet die Tangente und meldet ihre Steigung.',
          'Für y = x² bei x = 1 ist die Tangente y = 2x − 1 mit Steigung 2 — genau die Ableitung 2x, ausgewertet bei x = 1. Sie müssen nichts selbst berechnen: Das Werkzeug misst die Steigung numerisch und zeigt sie an. Eine nDeriv()-Formel zum Eintippen gibt es auf diesem Rechner nicht — der Analysebereich übernimmt die Ableitung an einem Punkt.',
          'Probieren Sie die beiden Ausdrücke unten aus, y = x² und y = sin(x), und wenden Sie das Tangentenwerkzeug auf jeden an. Auf der Parabel wird die Steigung steiler, je weiter Sie sich vom Scheitel entfernen; auf der Sinuswelle oszilliert die Steigung zwischen 1 und −1 und wird an jedem Gipfel und Tal flach.',
        ],
      },
      {
        heading: 'Schritt für Schritt: die Tangente an y = x² bei x = 1',
        body: [
          'Geben Sie x^2 als kartesischen Ausdruck ein und zoomen Sie so, dass der Punkt (1, 1) bequem sichtbar ist. Öffnen Sie den Analysebereich und wählen Sie das Tangentenwerkzeug. Ein ziehbarer Punkt erscheint auf der Kurve — ziehen Sie ihn, bis seine x-Koordinate 1 lautet.',
          'Der Analysebereich zeigt die Tangente und ihre Steigung am Punkt. Für y = x² bei x = 1 sollten Sie Steigung 2 und die Gerade y = 2x − 1 sehen. Prüfen Sie es mit Analysis nach, wenn Sie sie kennen: Die Ableitung von x² ist 2x, und 2(1) = 2. Werkzeug und Theorie stimmen überein.',
          'Ziehen Sie den Punkt an der Kurve entlang und beobachten Sie, wie sich die Steigung live aktualisiert. Bei x = 0 meldet die Steigung 0 und die Tangente ist waagrecht; bei x = −1 ist die Steigung −2. Dieses Ziehen in Echtzeit ist der schnellste Weg, ein Gefühl dafür zu bekommen, wie sich die Ableitung entlang einer Kurve ändert.',
        ],
      },
      {
        heading: 'Was die Steigung Ihnen sagt',
        body: [
          'Die Steigungszahl, die das Werkzeug meldet, ist die momentane Änderungsrate der Funktion an diesem Punkt — der Wert der Ableitung f′(x) dort. Eine Steigung von 2 bei x = 1 bedeutet, dass die Funktion in diesem Augenblick 2 Einheiten y pro Einheit x steigt; eine Steigung von −0,5 würde bedeuten, dass sie sanft fällt.',
          'Wo die Steigung 0 meldet, ist die Tangente waagrecht und Sie haben einen stationären Punkt gefunden — ein lokales Minimum, lokales Maximum oder Plateau. Auf y = x² sitzt die Null-Steigung am Scheitel (0, 0), dem globalen Minimum. Prüfen Sie mit den lokalen Min/Max-Markern des Analysebereichs nach: Die Extremstellen-Marker und die Null-Steigungs-Punkte sollten übereinstimmen.',
          'Ziehen Sie bei y = sin(x) den Tangentenpunkt über eine volle Periode und beobachten Sie, wie die Steigung die Form von cos(x) nachzeichnet: 1 bei x = 0, 0 am Gipfel π/2, −1 bei x = π, 0 am Tal 3π/2. Sie sehen, wie die Ableitungsfunktion Punkt für Punkt abgetastet wird — das ist die Idee hinter dem numerischen Ableitungsplot, den der Analysebereich ebenfalls zeichnen kann.',
        ],
      },
      {
        heading: 'Tangenten auf anderen Kurven',
        body: [
          'Das Werkzeug funktioniert auf jeder glatten Kurve, die Sie zeichnen können. Auf y = sin(x) sind Tangenten an den Gipfeln und Tälern waagrecht mit Steigung 0, und an den Nulldurchgängen ist die Steigung ±1 — die steilsten Punkte der Welle. Auf einer Kubik wie y = x³ − 3x können Sie die beiden stationären Punkte finden, wo die Tangente flach wird.',
          'Bei steilen Steigungen lohnt sich eine herausgezoomte Plausibilitätsprüfung: Eine gemeldete Steigung von 50 sieht auf einem Standardfenster fast senkrecht aus, was richtig ist — die Gerade ist wirklich so steil. Wenn die gezeichnete Gerade falsch aussieht, zoomen Sie so, dass die Umgebung des Punkts ins Bild passt.',
          'Mit Tangenten linearisieren Sie auch: Nahe am Berührpunkt ist die Gerade eine gute Näherung der Kurve. Zoomen Sie nah an den Punkt heran, und Kurve und Tangente lassen sich optisch nicht mehr unterscheiden — diese „lokale Linearität“ ist der Grund, warum Tangenten in der Analysis so wichtig sind.',
        ],
      },
      {
        heading: 'Wo Tangenten versagen',
        body: [
          'Das Werkzeug braucht einen glatten Punkt. An einer scharfen Ecke — dem Scheitel von y = abs(x) bei x = 0 oder jeder Ecke eines stückweisen Graphen — gibt es keine einzige Tangente, weil die Kurve mit einer Steigung ankommt und mit einer anderen wieder geht. Die ehrliche Antwort lautet: Die Ableitung existiert dort nicht, und keine gezeichnete Tangente ist die richtige.',
          'Dasselbe gilt an Unstetigkeiten: Ein Sprung im Graphen hat keine Tangente am Sprungpunkt. Und auf einem fast senkrechten Kurvenstück wäre die Tangente senkrecht mit undefinierter Steigung — solche Fälle studiert man besser mit der parametrischen Form.',
          'Wenn das Werkzeug sich unerwartet verhält — der Punkt springt oder die Steigung flackert — zoomen Sie zuerst auf diese Umgebung hinein. Meist hat die Kurve dort eine Ecke, eine Spitze oder ein fast senkrechtes Stück, und die Nahansicht zeigt genau, warum eine einzige Tangente nicht existieren kann.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)'],
    keyTakeaways: [
      'Zeichnen Sie y = f(x), öffnen Sie den Analysebereich und wählen Sie das Tangentenwerkzeug; klicken Sie einen Punkt auf der Kurve an oder ziehen Sie ihn.',
      'Die gemeldete Steigung ist die Ableitung an diesem Punkt — keine nDeriv()-Formel nötig.',
      'Eine Steigung von 0 bedeutet eine waagrechte Tangente: ein lokales Minimum, Maximum oder Plateau — prüfen Sie mit den Min/Max-Markern gegen.',
      'Wenn Sie den Punkt an der Kurve entlangziehen, sehen Sie, wie sich die Ableitung ändert; auf sin(x) zeichnet sie die Form von cos(x) nach.',
      'Ecken, Spitzen und Sprünge haben keine einzige Tangente — die Ableitung existiert dort nicht.',
    ],
    images: [
      {
        src: '/images/learn/tangent-line-at-a-point/graph-1.png',
        alt: 'Graphen von y = x hoch 2 und y = sin x auf denselben Achsen, mit einer Tangente auf jeder Kurve.',
        caption: 'Beide Probeausdrücke zusammen gezeichnet: die Parabel y = x² und die Welle y = sin(x). Nutzen Sie das Tangentenwerkzeug auf jeder Kurve — beachten Sie, wie die Tangenten der Parabel vom Scheitel weg steiler werden, während die Tangenten der Sinuswelle an jedem Gipfel und Tal flach werden.',
      },
      {
        src: '/images/learn/tangent-line-at-a-point/graph-2.png',
        alt: 'Graph der einzelnen Parabel y = x hoch 2 mit einer Tangente am Punkt (1, 1).',
        caption: 'Der erste Probeausdruck allein: y = x² mit seiner Tangente bei x = 1. Die Tangente hat Steigung 2, passend zur Ableitung 2x, ausgewertet bei x = 1.',
      },
    ],
    faqs: [
      {
        q: 'Wie hängt die Tangentensteigung mit der Ableitung zusammen?',
        a: 'Sie sind dieselbe Zahl: Die Steigung der Tangente bei x = a ist die Ableitung f′(a). Das Werkzeug misst diese Steigung numerisch, also erhalten Sie den Wert der Ableitung am Punkt, ohne von Hand zu differenzieren.',
      },
      {
        q: 'Kann ich die Gleichung der Tangente bekommen, nicht nur die Steigung?',
        a: 'Ja — der Analysebereich meldet die Tangente selbst, aus der Sie die Gleichung in Achsenabschnittsform ablesen können. Für y = x² bei x = 1 ist das y = 2x − 1.',
      },
      {
        q: 'Warum sieht die Tangente an einer scharfen Ecke falsch aus?',
        a: 'Eine Ecke hat zwei verschiedene einseitige Steigungen, also ist keine einzige Gerade dort Tangente — die Ableitung existiert an diesem Punkt nicht. Zoomen Sie hinein: Sie sehen, wie die Kurve unter verschiedenen Winkeln ankommt und wieder geht.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/graph-piecewise-functions/',
      '/de/math-functions/cubic/',
      '/de/scientific-calculator/',
      '/de/math-functions/quadratic/',
    ],
  },
  {
    slug: 'function-transformations',
    reviewedOn: '2026-11-28',
    title: 'Funktionen transformieren: Verschiebungen, Streckungen und Spiegelungen auf dem Grafikrechner',
    description:
      'Funktionen verschieben, strecken und spiegeln: mit Schiebereglern h, k und a live sehen, wie y = a·f(x − h) + k sich beim Ziehen wandelt.',
    sections: [
      {
        heading: 'Die kurze Antwort',
        body: [
          'Eine Funktion zu transformieren heißt, ihren Graphen auf vorhersagbare Weise zu ändern: ihn nach links, rechts, oben oder unten zu verschieben; ihn zu strecken oder zu stauchen; oder ihn zu spiegeln. Die Hauptformel ist y = a · f(b(x − h)) + k, angewendet auf jede Grundfunktion f. Auf unserem Rechner lernen Sie sie am schnellsten mit Schiebereglern: Tippen Sie die Grundfunktion, dann tippen Sie die transformierte Version mit freien Buchstaben wie h, k und a — sie werden automatisch zu Schiebereglern, und der Graph verwandelt sich live, während Sie ziehen.',
          'Beginnen Sie mit der Grundfunktion y = x² aus den Ausdrücken unten. Fügen Sie y = (x - 2)^2 hinzu und beobachten Sie, wie die Parabel 2 Einheiten nach rechts wandert; fügen Sie y = x^2 + 3 hinzu und sie wandert 3 Einheiten nach oben; fügen Sie y = 2*x^2 hinzu und sie wird schmaler; fügen Sie y = -x^2 hinzu und sie dreht sich um. Jede Änderung zeigt eine Transformation für sich — studieren Sie sie genau so, eine nach der anderen.',
          'Mit Schiebereglern geht das noch besser: Tippen Sie (x - h)^2 mit h als freiem Buchstaben, ziehen Sie h von −5 bis 5, und die Parabel gleitet waagrecht dahin. Die Richtung überrascht manchmal — (x − 2)² verschiebt sich nach rechts, nicht nach links — und sie live in Bewegung zu sehen, prägt die Regel weit besser ein als Auswendiglernen.',
        ],
      },
      {
        heading: 'Verschiebungen: den Graphen mit h und k bewegen',
        body: [
          'Waagrechte Verschiebungen entstehen innen in der Funktion: y = f(x − h) bewegt den Graphen h Einheiten nach rechts, und y = f(x + h) bewegt ihn h Einheiten nach links. Das Vorzeichen ist der kontraintuitive Teil — (x − 2)² ist die Parabel, die um 2 nach rechts verschoben ist, weil der Wert, der früher bei x = 0 auftrat, nun bei x = 2 auftritt. Ziehen Sie den h-Schieberegler bei (x - h)^2 und überzeugen Sie sich selbst: Positives h bewegt die Parabel nach rechts.',
          'Senkrechte Verschiebungen entstehen außen: y = f(x) + k bewegt den Graphen k Einheiten nach oben, y = f(x) − k bewegt ihn nach unten. Diese verhalten sich genau wie erwartet — x^2 + 3 hebt den Scheitel von (0, 0) auf (0, 3). Kombinieren Sie beides für y = (x - h)^2 + k und ziehen Sie h und k unabhängig: Der Scheitel landet bei (h, k) — so lesen Sie jede verschobene Parabel am schnellsten ab.',
          'Ein häufiger Fehler: die Verschiebung falsch zu platzieren. (x − 2)² ist nicht x² − 2, und x² − 4 verschiebt die Parabel um 4 nach unten statt nach links oder rechts. Zeichnen Sie x^2 - 4 und (x - 2)^2 zusammen — eine bewegt sich senkrecht, die andere waagrecht, und der Unterschied ist unverkennbar.',
        ],
      },
      {
        heading: 'Streckungen und Stauchungen: der Multiplikator a',
        body: [
          'Senkrechte Streckung und Stauchung entstehen, wenn Sie die ganze Funktion multiplizieren: y = a · f(x). Wenn |a| > 1 ist, streckt sich der Graph senkrecht von der x-Achse weg — 2*x^2 ist schmaler und steiler als x². Wenn 0 < |a| < 1 ist, staucht er sich zur Achse hin — 0.5*x^2 ist breiter und flacher. Die x-Achsenabschnitte bewegen sich nicht; nur die y-Werte skalieren.',
          'Waagrechte Streckung und Stauchung entstehen durch Multiplikation innen: y = f(bx). Hier wirkt der Effekt umgekehrt als erwartet: y = (2*x)^2 staucht die Parabel waagrecht (sie vereinfacht sich zu 4x², einer senkrechten Streckung um 4), während y = (0.5*x)^2 sie waagrecht streckt. Merken Sie sich: x durch bx zu ersetzen, skaliert waagrechte Abstände um 1/b.',
          'Nutzen Sie einen Schieberegler für a in a*x^2 und ziehen Sie von 0,2 bis 3 — so spüren Sie die senkrechte Skalierung Schritt für Schritt. Beachten Sie: Der Scheitel bewegt sich nie — die senkrechte Skalierung dreht sich um die x-Achsenabschnitte. Versuchen Sie dann a*(x - h)^2 + k mit allen drei Schiebereglern: Jetzt steuern Sie Position und Form der Parabel vollständig — genau die Fähigkeit, die Sie brauchen, um jede transformierte quadratische Funktion zu lesen.',
        ],
      },
      {
        heading: 'Spiegelungen: den Graphen umdrehen',
        body: [
          'Eine Spiegelung an der x-Achse entsteht, wenn Sie die ganze Funktion negieren: y = −f(x) dreht jeden y-Wert um, also ist -x^2 die umgedrehte Parabel mit ihrem Maximum im Ursprung. Eine Spiegelung an der y-Achse entsteht, wenn Sie innen negieren: y = f(−x) dreht links und rechts um — für x² sieht das identisch aus, weil die Parabel symmetrisch ist, also testen Sie es an einer asymmetrischen Grundfunktion wie x³, wo (-x)^3 sich sichtbar spiegelt.',
          'Spiegelungen lassen sich problemlos mit den anderen Transformationen kombinieren: y = -(x - 2)^2 + 1 ist die Parabel, die um 2 nach rechts verschoben, umgedreht und um 1 angehoben ist — Scheitel bei (2, 1), nach unten geöffnet. Bauen Sie sie mit Schiebereglern eine Transformation nach der anderen auf und beobachten Sie, was jeder Schritt bewirkt.',
          'Vorzeichenfehler sind die klassische Falle: −x² (nach dem Quadrieren negieren) ist die Spiegelung, während (−x)² gleich x² ist und nichts bewirkt. Der Rechner hält sich an die übliche Reihenfolge der Operationen, also bedeutet -x^2 −(x²). Wenn Ihre „Spiegelung“ unverändert aussieht, prüfen Sie die Klammern.',
        ],
      },
      {
        heading: 'Reihenfolge zählt: y = a·f(b(x − h)) + k lesen',
        body: [
          'Wenn sich mehrere Transformationen kombinieren, lesen Sie sie von innen nach außen. In y = 2*(x - 3)^2 + 1: Das (x − 3) verschiebt um 3 nach rechts, die 2 streckt senkrecht um 2, und das +1 verschiebt um 1 nach oben. Arbeiten Sie von x nach außen: zuerst waagrechte Änderungen (Verschiebungen, dann waagrechte Skalierung), dann senkrechte Änderungen (senkrechte Skalierung, dann senkrechte Verschiebung).',
          'Bei waagrechten Transformationen zählt die faktorisierte Form. y = (2*x - 6)^2 muss als (2*(x - 3))^2 gelesen werden — eine waagrechte Stauchung um 2 und eine Verschiebung um 3 nach rechts — nicht eine Verschiebung um 6. Faktorisieren Sie den inneren Multiplikator immer heraus, bevor Sie die Verschiebung ablesen. Zeichnen Sie beide Formen zusammen — faktorisiert und unfaktorisiert — und Sie sehen, dass sie identisch sind.',
          'Als letzte Übung nehmen Sie eine beliebige Grundfunktion aus den Probeausdrücken und sagen Sie voraus, wie der Graph einer transformierten Version aussieht, bevor Sie sie tippen: Wählen Sie die Verschiebung, die Streckung und die Spiegelung, skizzieren Sie im Kopf, geben Sie sie dann ein und prüfen Sie. Wenn Ihre Vorhersage dreimal hintereinander mit dem Bildschirm übereinstimmt, haben Sie Transformationen wirklich verstanden — nicht nur auswendig gelernt.',
        ],
      },
    ],
    tryExpressions: ['x^2', '(x - 2)^2', '2*x^2', '-x^2'],
    keyTakeaways: [
      'y = f(x − h) + k verschiebt den Graphen: h bewegt ihn nach rechts (kontraintuitiv), k bewegt ihn nach oben — der Scheitel von (x − h)² + k sitzt bei (h, k).',
      'y = a·f(x) skaliert senkrecht (|a| > 1 streckt, |a| < 1 staucht); y = f(bx) skaliert waagrechte Abstände um 1/b.',
      'y = −f(x) spiegelt an der x-Achse; y = f(−x) spiegelt an der y-Achse.',
      'Freie Buchstaben wie h, k und a werden zu Schiebereglern — ziehen Sie sie, um jede Transformation live zu beobachten.',
      'Lesen Sie kombinierte Transformationen von innen nach außen und faktorisieren Sie waagrechte Multiplikatoren heraus, bevor Sie die Verschiebung ablesen.',
    ],
    images: [
      {
        src: '/images/learn/function-transformations/graph-1.png',
        alt: 'Vier Parabeln: y = x hoch 2, y = (x − 2) hoch 2 nach rechts verschoben, y = 2 x hoch 2 verengt, y = −x hoch 2 umgedreht.',
        caption: 'Alle vier Probeausdrücke zusammen gezeichnet: die Grundparabel y = x² neben ihren nach rechts verschobenen, senkrecht gestreckten und gespiegelten Versionen. Beachten Sie, wie jede Transformation Form oder Position ändert, während der parabolische Charakter erhalten bleibt.',
      },
      {
        src: '/images/learn/function-transformations/graph-2.png',
        alt: 'Graph der einzelnen Grundparabel y = x hoch 2 mit ihrem Scheitel im Ursprung.',
        caption: 'Der erste Probeausdruck allein: die Grundfunktion y = x², der Ausgangspunkt für jede Transformation in diesem Artikel.',
      },
    ],
    faqs: [
      {
        q: 'Warum verschiebt (x − 2)² nach rechts statt nach links?',
        a: 'Weil sich der Graph so bewegt, dass jeder y-Wert dort auftritt, wo der innere Ausdruck denselben Wert annimmt wie früher: (x − 2)² ist null bei x = 2, wo x² bei x = 0 null war — die ganze Form hat sich um 2 nach rechts bewegt. Den h-Schieberegler bei (x - h)^2 zu ziehen zeigt das live.',
      },
      {
        q: 'Was ist der Unterschied zwischen 2x² und (2x)²?',
        a: '2x² multipliziert die Ausgabe mit 2 (eine senkrechte Streckung), während (2x)² 2x quadriert und 4x² ergibt — äquivalent zu einer senkrechten Streckung um 4 oder einer waagrechten Stauchung um 2. Die Klammern entscheiden, ob die 2 die Eingabe oder die Ausgabe skaliert.',
      },
      {
        q: 'Ändern Transformationen Definitionsbereich und Wertebereich?',
        a: 'Verschiebungen und Streckungen können den Wertebereich ändern: x² hat Wertebereich y ≥ 0, aber −x² + 3 hat Wertebereich y ≤ 3. Waagrechte Transformationen ändern den Wertebereich nie, und senkrechte Verschiebungen ändern nie, welche x-Werte erlaubt sind — der Definitionsbereich eines Polynoms bleibt durchgehend alle reellen Zahlen.',
      },
    ],
    related: [
      '/de/learn/graph-piecewise-functions/',
      '/de/learn/tangent-line-at-a-point/',
      '/de/math-functions/cubic/',
      '/de/math-functions/quadratic/',
      '/de/scientific-calculator/',
      '/de/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'find-local-minimum-and-maximum',
    reviewedOn: '2026-11-28',
    title: 'Lokale Minima und Maxima auf dem Grafikrechner finden',
    description:
      'Lokale Minima und Maxima finden: Funktion zeichnen, Extrema-Werkzeug öffnen und exakte Koordinaten von Spitzen und Tälern ablesen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Zeichnen, Analysebereich öffnen, Extrema-Werkzeug wählen',
        body: [
          'Ein lokales Maximum ist der höchste Punkt eines Graphen in seiner unmittelbaren Umgebung — ein Gipfel. Ein lokales Minimum ist der tiefste Punkt in seiner Umgebung — ein Tal. Auf diesem Grafikrechner ist der schnellste Weg, sie zu finden, das Extrema-Werkzeug des Analysebereichs: Tippen Sie Ihre Funktion (zum Beispiel x^3 - 3*x), öffnen Sie den Analysebereich, wählen Sie den lokalen Minimum/Maximum-Marker und klicken Sie nahe dem Gipfel oder Tal. Der Marker setzt eine Markierung auf den exakten Punkt und meldet seine Koordinaten — für x^3 - 3*x sehen Sie ein lokales Maximum bei (-1, 2) und ein lokales Minimum bei (1, -2).',
          'Das ist das Gegenstück zu den Minimum- und Maximum-Funktionen eines Taschenrechners: Auf einem TI-84 würden Sie 2nd → TRACE → 3:minimum oder 4:maximum drücken und zu jedem Punkt hin verfolgen; hier öffnen Sie einfach den Analysebereich, wählen das Extrema-Werkzeug, und der Marker findet das Extremum für Sie, sobald Sie in der Nähe klicken. Im Rest dieses Artikels lesen wir das Ergebnis richtig und prüfen es mit der Ableitung nach.',
        ],
      },
      {
        heading: 'Schritt für Schritt in diesem Rechner',
        body: [
          '1. Geben Sie die Funktion ein. Tippen Sie die rechte Seite in einen neuen kartesischen Ausdruck — für diese Anleitung nutzen Sie x^3 - 3*x. Nutzen Sie ^ für Potenzen und ein explizites * für Multiplikation. Der Graph zeichnet sich sofort. 2. Rahmen Sie den Punkt ein. Wenn der Gipfel oder das Tal außerhalb des Bildschirms liegt, passen Sie das Fenster an (zoomen Sie heraus oder verschieben Sie), bis Sie ihn sehen können. Der Marker braucht ein sichtbares Extremum, an dem er einrasten kann. 3. Öffnen Sie den Analysebereich und wählen Sie das lokale Min/Max-Werkzeug (Extrema). Klicken Sie auf den Graphen nahe dem Gipfel, den Sie wollen. Der Marker rastet am höchsten nahen Punkt ein und zeigt seine x- und y-Koordinaten an. 4. Wiederholen Sie das für das Tal. Für x^3 - 3*x sollten Sie ein lokales Maximum von y = 2 bei x = -1 und ein lokales Minimum von y = -2 bei x = 1 ablesen.',
          'Warum das Klicken in der Nähe wichtig ist: Das Werkzeug sucht von der Klickstelle aus nach außen und rastet am ersten Extremum ein, das es findet. Wenn ein Graph mehrere Gipfel hat, zoomen Sie etwas hinein und klicken Sie nahe dem, den Sie wollen, sonst rastet der Marker vielleicht stattdessen am benachbarten Gipfel ein.',
        ],
      },
      {
        heading: 'Lokal vs. global: den Marker richtig lesen',
        body: [
          'Ein lokales Maximum ist der höchste Punkt in seiner Nähe — nicht unbedingt der höchste Punkt auf dem ganzen Graphen. Denken Sie daran, wenn Sie einen Marker ablesen: Das Werkzeug meldet lokale Extrema. Zum Beispiel hat x^4 - 4*x^2 ein lokales Maximum von 0 bei x = 0, aber seine lokalen Minima liegen bei -4 (x ≈ ±1,414), und der Graph reicht bis -4 hinunter. Das globale Minimum hier ist -4, gefunden an den beiden lokalen Minima — ein Marker allein auf dem Gipfel würde Ihnen das nie verraten.',
          'Wenn Sie sich nur für ein abgeschlossenes Intervall interessieren, sagen wir [-2, 2], denken Sie daran, dass das Werkzeug die Endpunkte nicht markiert: Das globale Maximum auf einem abgeschlossenen Intervall kann an einem Endpunkt liegen, wo es keinen Gipfel gibt, an dem der Marker einrasten könnte. Öffnen Sie die Wertetabelle, lesen Sie die y-Werte an den Endpunkten ab und vergleichen Sie sie mit den markierten Extrema, bevor Sie einen globalen Sieger küren.',
        ],
      },
      {
        heading: 'Die Ableitungsprüfung: waagrechte Tangenten und Vorzeichenwechsel',
        body: [
          'Jedes innere lokale Extremum sitzt dort, wo die Tangente flach wird. Öffnen Sie das Tangentenwerkzeug des Analysebereichs, setzen Sie eine Tangente an den markierten Punkt, und Sie sehen eine waagrechte Gerade — die Ableitung ist dort null. Für x^3 - 3*x ist die Tangente bei x = -1 und bei x = 1 vollkommen flach, was beide Marker bestätigt.',
          'Sie können auch die Ableitung selbst zeichnen: Geben Sie 3*x^2 - 3 (die Ableitung von x^3 - 3*x) als zweiten Ausdruck ein. Sie ist negativ zwischen x = -1 und x = 1 und positiv außerhalb und kreuzt null exakt an den markierten Extrema. Dieser Vorzeichenwechsel — von steigend zu fallend an einem Maximum, von fallend zu steigend an einem Minimum — ist das mathematische Kennzeichen eines lokalen Extremums. Und zu sehen, wie die Ableitung null exakt dort kreuzt, wo Ihr Marker sitzt, ist die stärkste Bestätigung, die es gibt.',
        ],
      },
      {
        heading: 'Wenn der Marker danebenliegt (und wie man es behebt)',
        body: [
          'Drei Situationen bringen das Werkzeug durcheinander. Erstens eine scharfe Ecke oder Spitze — denken Sie an abs(x) bei x = 0 — ist ein echtes lokales Minimum, aber der Marker rastet vielleicht nicht daran ein, weil das Werkzeug nach einem glatten Gipfel sucht. Die Wertetabelle klärt es stattdessen. Zweitens eine flache Strecke: Ein konstantes Segment hat keinen einzigen höchsten Punkt — erwarten Sie dort also keinen Marker. Drittens ein Fensterproblem: Liegt das Extremum außerhalb des sichtbaren Fensters, hat das Werkzeug nichts zu finden — zoomen Sie heraus oder verschieben Sie, bis Gipfel oder Tal auf dem Bildschirm sind, und klicken Sie dann in der Nähe.',
          'Wenn zwei Extrema nahe beieinander liegen, zoomen Sie hinein, bevor Sie klicken, damit der Marker am beabsichtigten einrastet. Und wenn ein Marker an einer unerwarteten Stelle landet, prüfen Sie die y-Werte in der Wertetabelle bei nahen x-Werten — eine schnelle numerische Prüfung dauert Sekunden und fängt Fehlklicks ab.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^4 - 4*x^2'],
    keyTakeaways: [
      'Ein lokales Maximum ist ein Gipfel und ein lokales Minimum ein Tal in seiner Umgebung; das Extrema-Werkzeug des Analysebereichs findet sie.',
      'Klicken Sie nahe dem Gipfel oder Tal — der Marker rastet ein und meldet exakte x- und y-Koordinaten.',
      'Marker melden lokale Extrema; auf einem abgeschlossenen Intervall vergleichen Sie mit den Endpunktwerten für eine globale Antwort.',
      'Eine waagrechte Tangente und ein Vorzeichenwechsel der Ableitung bestätigen jedes echte Extremum.',
      'Zoomen Sie so, dass der Punkt sichtbar ist, und nutzen Sie die Wertetabelle für Ecken, Spitzen und flache Strecken.',
    ],
    images: [
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-1.png',
        alt: 'Graphen von x^3 - 3x und x^4 - 4x^2 auf einer Koordinatenebene, jeder mit sichtbaren Gipfeln und Tälern',
        caption:
          'Die Funktionen x^3 - 3x und x^4 - 4x^2 zusammen gezeichnet. Beachten Sie die Gipfel und Täler jeder Kurve — das sind die lokalen Extrema, die das Marker-Werkzeug des Analysebereichs lokalisiert.',
      },
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-2.png',
        alt: 'Graph von x^3 - 3x mit einem lokalen Maximum bei (-1, 2) und einem lokalen Minimum bei (1, -2)',
        caption:
          'x^3 - 3x allein. Das lokale Maximum sitzt bei (-1, 2) und das lokale Minimum bei (1, -2) — klicken Sie mit dem Extrema-Werkzeug nahe einem der beiden Punkte, um ihn zu markieren.',
      },
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen einem lokalen Maximum und einem globalen Maximum?',
        a: 'Ein lokales Maximum ist der höchste Punkt in seiner Umgebung; ein globales Maximum ist der höchste Punkt überall auf dem Definitionsbereich oder Intervall, das Sie interessiert. Das Extrema-Werkzeug findet lokale Extrema. Für eine globale Antwort auf einem abgeschlossenen Intervall prüfen Sie zusätzlich die y-Werte an den Endpunkten mit der Wertetabelle.',
      },
      {
        q: 'Das Werkzeug sagt, es gibt kein Minimum, aber ich kann ein Tal sehen. Warum?',
        a: 'Höchstwahrscheinlich liegt das Tal außerhalb des sichtbaren Fensters — zoomen Sie heraus oder verschieben Sie, bis es auf dem Bildschirm ist, und klicken Sie dann in seiner Nähe. Wenn das Tal eine scharfe Ecke ist (wie der Scheitel von abs(x)), rastet der Marker vielleicht nicht daran ein; nutzen Sie stattdessen die Wertetabelle.',
      },
      {
        q: 'Kann eine Funktion ein lokales Maximum und ein lokales Minimum am selben x-Wert haben?',
        a: 'Nein — ein einzelner Punkt kann nicht gleichzeitig ein Gipfel und ein Tal sein. Aber verschiedene x-Werte können denselben y-Wert teilen, wie bei den beiden Minima von x^4 - 4*x^2, beide bei y = -4.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/tangent-line-at-a-point/',
      '/de/learn/graphing-inequalities/',
      '/de/math-functions/cubic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-inverse-functions',
    reviewedOn: '2026-11-28',
    title: 'Umkehrfunktionen mit dem Grafikrechner zeichnen',
    description:
      'Umkehrfunktionen zeichnen: Funktion, Umkehrung und y = x übereinanderlegen und die Spiegelungssymmetrie mit dem Waagrechtlinientest prüfen.',
    sections: [
      {
        heading: 'Die kurze Antwort: den Graphen an der Geraden y = x spiegeln',
        body: [
          'Die Umkehrung einer Funktion macht sie rückgängig: Wenn eine Funktion 2 in 8 verwandelt, verwandelt ihre Umkehrung 8 wieder in 2. Grafisch ist die Umkehrung das Spiegelbild des ursprünglichen Graphen an der Diagonalen y = x. Um also eine Umkehrung auf diesem Rechner zu zeichnen, geben Sie die Funktion ein (sagen wir x^3), geben Sie x als zweiten Ausdruck ein, um die Spiegellinie zu zeichnen, und geben Sie die Umkehrformel — hier cbrt(x) — als dritten Ausdruck ein. Sie sehen zwei Kurven, die perfekte Spiegelungen voneinander an der Diagonalen sind.',
          'Um die Umkehrformel zu erhalten, vertauschen Sie x und y und lösen Sie nach y auf. Für y = x^3 ergibt Vertauschen x = y^3, also y = cbrt(x) — geben Sie cbrt(x) ein. Für y = 2*x + 1 ergibt Vertauschen x = 2*y + 1, also y = (x - 1)/2 — geben Sie (x - 1)/2 ein. Das Zeichnen übernimmt der Rechner — Sie machen die eine Zeile Algebra.',
        ],
      },
      {
        heading: 'Schritt für Schritt in diesem Rechner',
        body: [
          '1. Geben Sie die ursprüngliche Funktion als kartesischen Ausdruck ein, z. B. x^3. 2. Geben Sie x in einen neuen Ausdrucksplatz ein. Das zeichnet die Gerade y = x — den Spiegel, den Ihr Auge braucht, um die Spiegelung zu beurteilen. 3. Geben Sie die Umkehrformel ein: cbrt(x). Schauen Sie sich die beiden Kurven an: Nehmen Sie einen beliebigen Punkt auf x^3, zum Beispiel (2, 8), und prüfen Sie, ob (8, 2) auf cbrt(x) liegt. Dieser Koordinatentausch — (a, b) wird zu (b, a) — ist genau das, was Spiegelung an y = x bewirkt.',
          'Für ein lineares Beispiel geben Sie 2*x + 1 ein, dann x, dann (x - 1)/2. Die beiden Geraden kreuzen sich auf der Diagonalen y = x und spiegeln sich an ihr. Wenn sie nicht symmetrisch aussehen, prüfen Sie Ihre vertauschte Algebra noch einmal — die meisten Fehler bei Umkehrungen sind Algebrafehler, keine Rechnerfehler.',
        ],
      },
      {
        heading: 'Wenn eine Funktion keine Umkehrung hat: der Waagrechtlinientest',
        body: [
          'Eine Funktion hat nur dann eine Umkehrung, wenn sie einen y-Wert nie wiederholt: Jede waagrechte Gerade muss ihren Graphen höchstens einmal kreuzen. Geben Sie x^2 ein, dann geben Sie 4 als weiteren Ausdruck ein, um die waagrechte Gerade y = 4 zu zeichnen — sie kreuzt die Parabel zweimal, bei x = -2 und x = 2. Für ganz x^2 gibt es keine Umkehrung, weil das Rückgängigmachen von 4 zwei Antworten auf einmal liefern müsste.',
          'Die Lösung: Schränken Sie den Definitionsbereich ein. Behalten Sie nur die halbe Parabel, und sie wird umkehrbar. Geben Sie die eingeschränkte Hälfte als parametrischen Ausdruck ein — x = t, y = t^2 — mit dem t-Bereich auf [0, 10] gesetzt; das zeichnet nur die rechte Hälfte. Geben Sie dann sqrt(x) als kartesischen Ausdruck ein. Die halbe Parabel und sqrt(x) spiegeln sich sauber an y = x.',
        ],
      },
      {
        heading: 'Ihre Arbeit mit der Wertetabelle prüfen',
        body: [
          'Öffnen Sie die Wertetabelle für beide Ausdrücke und vergleichen Sie die Spalten. Für x^3 und cbrt(x) zeigt die Tabelle, wie x^3 2 in 8 verwandelt, während cbrt(x) 8 in 2 verwandelt — jede Tabelle ist die andere mit vertauschten Spalten. Wenn Ihre beiden Tabellen diesen Tausch nicht zeigen, ist die eingegebene Formel nicht die Umkehrung.',
          'Eine zweite Prüfung: die Verkettung. Geben Sie (cbrt(x))^3 als Testausdruck ein — er ist gleich x, also sollte sein Graph exakt auf der Geraden y = x liegen, die Sie schon gezeichnet haben. Wenn das stimmt, ist Ihre Umkehrung richtig.',
        ],
      },
      {
        heading: 'Fallen: Definitionsbereiche, Hauptwerte und der übersprungene Tausch',
        body: [
          'Drei Fehler tauchen immer wieder auf. Erstens das vergessene Vertauschen: Wenn Sie die ursprüngliche Formel ein zweites Mal eingeben statt der nach y aufgelösten Version, erhalten Sie zwei Kopien derselben Kurve, keine Spiegelung. Zweitens der Definitionsbereich: sqrt(x) und log(x) sind für nicht-positive x in diesem Rechner undefiniert — ihre Graphen hören dort einfach auf. Die fehlende Hälfte ist richtig so, kein Fehler. Drittens die Umkehr-Trig-Funktionen: asin, acos und atan geben nur Hauptwerte zurück — asin(0.5) ist π/6, nicht jeder Winkel mit Sinus 0,5. Die Umkehrung, die Sie zeichnen, deckt also nur einen einzigen Ast ab.',
          'Kombinieren Sie die Spiegelungsansicht mit der Wertetabelle, wann immer Definitionsbereich oder Wertebereich einer Funktion eingeschränkt sind — der Graph sagt dann immer die Wahrheit.',
        ],
      },
    ],
    tryExpressions: ['x^3', 'cbrt(x)', 'x'],
    keyTakeaways: [
      'Ein Umkehrgraph ist das Spiegelbild des Originals an der Geraden y = x.',
      'Vertauschen Sie x und y, lösen Sie nach y auf und geben Sie diese Formel ein — x^3 wird zu cbrt(x).',
      'Geben Sie x als eigenen Ausdruck ein, um die Spiegellinie zu zeichnen und die Symmetrie zu beurteilen.',
      'Eine Funktion, die den Waagrechtlinientest nicht besteht, wie x^2, hat keine volle Umkehrung — schränken Sie zuerst den Definitionsbereich ein.',
      'Verifizieren Sie mit der Wertetabelle: Die Eingabe- und Ausgabespalten sollten vertauscht sein.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-functions/graph-1.png',
        alt: 'Graphen von x^3, seiner Umkehrung cbrt(x) und der Diagonalen y = x, symmetrisch an der Diagonalen',
        caption:
          'x^3, cbrt(x) und die Gerade y = x zusammen gezeichnet. Beachten Sie, wie die beiden Kurven sich an der Diagonalen spiegeln — das typische Aussehen einer Funktion und ihrer Umkehrung.',
      },
      {
        src: '/images/learn/graph-inverse-functions/graph-2.png',
        alt: 'Graph von x^3, einer streng steigenden kubischen Kurve durch den Ursprung',
        caption:
          'x^3 allein. Weil sie den Waagrechtlinientest besteht, hat sie eine volle Umkehrung — die Spiegelung, die Sie sehen, wenn cbrt(x) hinzugefügt wird.',
      },
    ],
    faqs: [
      {
        q: 'Muss ich die Gerade y = x auch zeichnen?',
        a: 'Nicht unbedingt — die Umkehrung zeichnet sich auch ohne sie gut. Aber die Diagonale macht die Spiegelung auf einen Blick sichtbar und hilft Ihnen, Algebrafehler in der vertauschten Formel zu fangen.',
      },
      {
        q: 'Warum sieht mein Umkehrgraph wie nur eine halbe Kurve aus?',
        a: 'Definitionsbereichseinschränkungen. sqrt(x) und log(x) sind für nicht-positive x undefiniert, also hören ihre Graphen an der y-Achse auf. Diese fehlende Hälfte ist der richtige Graph, kein Fehler.',
      },
      {
        q: 'Kann ich die Umkehrung von x^2 zeichnen?',
        a: 'Nicht die ganze — x^2 besteht den Waagrechtlinientest nicht, also existiert keine einzelne Umkehrung. Schränken Sie zuerst den Definitionsbereich ein: Geben Sie die rechte Hälfte als parametrischen Ausdruck x = t, y = t^2 mit t-Bereich [0, 10] ein und zeichnen Sie ihre Umkehrung sqrt(x).',
      },
    ],
    related: [
      '/de/learn/function-transformations/',
      '/de/learn/what-is-a-function/',
      '/de/learn/graphing-inequalities/',
      '/de/learn/graph-piecewise-functions/',
      '/de/math-functions/cubic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'find-intersection-of-two-graphs',
    reviewedOn: '2026-11-28',
    title: 'Schnittpunkte zweier Graphen auf dem Grafikrechner finden',
    description:
      'Gleichungen grafisch lösen: beide Seiten von f(x) = g(x) zeichnen und mit Schnittpunkt-Markern im Analysebereich die Lösungen ablesen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Schnittpunkte sind grafische Lösungen',
        body: [
          'Wo sich zwei Graphen kreuzen, teilen beide Funktionen dasselbe x und dasselbe y — also ist jeder Schnittpunkt eine Lösung der Gleichung f(x) = g(x). Auf diesem Rechner: Geben Sie beide Funktionen als separate Ausdrücke ein (zum Beispiel x^2 und -x + 3), öffnen Sie den Analysebereich, wählen Sie das Schnittpunkt-Werkzeug und klicken Sie nahe der Kreuzung. Ein Marker meldet die Koordinaten. Hier finden Sie zwei Schnittpunkte: etwa (1,303, 1,697) und (-2,303, 5,303).',
          'Jeder markierte Punkt ist eine vollständige Lösung: Setzen Sie x ≈ 1,303 in eine der beiden Formeln ein und Sie erhalten y ≈ 1,697. Wenn Sie nur die x-Werte brauchen — das übliche Ziel beim Lösen einer Gleichung — lesen Sie die x-Koordinate des Markers ab und ignorieren Sie das y.',
        ],
      },
      {
        heading: 'Schritt für Schritt in diesem Rechner',
        body: [
          '1. Geben Sie jede Seite als eigenen Ausdruck ein: x^2 in einen Platz, -x + 3 in den nächsten. Beide Graphen zeichnen sich in verschiedenen Farben. 2. Rahmen Sie beide Kreuzungen ein. Verschieben oder zoomen Sie, bis jede Kreuzung sichtbar ist; der Marker kann nur an dem einrasten, was auf dem Bildschirm ist. 3. Öffnen Sie den Analysebereich und wählen Sie das Schnittpunkt-Werkzeug. Klicken Sie nahe der ersten Kreuzung — der Marker rastet ein und zeigt die Koordinaten. Wiederholen Sie das nahe der zweiten. 4. Notieren Sie die Ergebnisse: (≈1,303, 1,697) und (≈-2,303, 5,303).',
          'Wenn sich die Graphen mehr als zweimal kreuzen, arbeiten Sie sie einen nach dem anderen ab und klicken Sie nahe jedem. Zoomen Sie auf überfüllte Regionen hinein, damit der Marker die Kreuzung greift, die Sie meinen, und nicht ihre Nachbarin.',
        ],
      },
      {
        heading: 'Gleichungen auf grafische Weise lösen',
        body: [
          'Jede Gleichung in einer Variablen lässt sich so lösen: Setzen Sie die linke Seite in einen Ausdrucksplatz und die rechte Seite in einen anderen und schneiden Sie sie dann. Um 2*x + 1 = 8 zu lösen, geben Sie 2*x + 1 ein und geben Sie 8 ein (ein konstanter Ausdruck zeichnet eine waagrechte Gerade). Der einzige Schnittpunkt sitzt bei (3,5, 8) — und x = 3,5 ist die Lösung, da 2(3,5) + 1 = 8.',
          'So nutzen Sie einen Grafikrechner als Gleichungslöser: Sie tippen die Gleichung nicht in ein Löserfeld, sondern finden heraus, wo sich zwei Graphen treffen. Bestätigen Sie mit der Wertetabelle: Bei x = 3,5 lesen beide Ausdrücke 8.',
        ],
      },
      {
        heading: 'Schwierige Fälle lesen: Berührungen, Fehlschläge und zusätzliche Graphen',
        body: [
          'Nicht jedes Graphenpaar verhält sich ordentlich. Tangenten-Graphen berühren sich an einem Punkt, ohne zu kreuzen — das Schnittpunkt-Werkzeug markiert ihn trotzdem, und er zählt als Lösung (eine doppelte Wurzel, wie x^2, das y = 0 im Ursprung trifft). Parallele Geraden treffen sich nie: Es erscheint kein Marker, was korrekt meldet, dass es keine Lösung gibt. Und wenn zwei Graphen überall übereinstimmen, ist jeder Punkt ein Schnittpunkt — unendlich viele Lösungen.',
          'Mit drei oder mehr Graphen auf dem Bildschirm arbeitet das Werkzeug paarweise: Klicken Sie nahe der Kreuzung der beiden Kurven, die Sie meinen. Wenn der Marker immer wieder das falsche Paar greift, blenden Sie die zusätzlichen Ausdrücke vorübergehend aus und arbeiten Sie nur mit den beiden, die Sie brauchen.',
        ],
      },
      {
        heading: 'Jedes Mal genaue Koordinaten erhalten',
        body: [
          'Der Marker arbeitet numerisch — geben Sie ihm also gute Bedingungen. Erstens: Zoomen Sie hinein. Ein Marker, der in einem weiten Fenster gesetzt wird, ist ungenau; zoomen Sie vor dem Klicken nah an die Kreuzung heran, dann werden die gemeldeten Koordinaten schärfer. Zweitens: Prüfen Sie mit Algebra oder der Wertetabelle nach, wenn Genauigkeit wichtig ist — die exakten Schnittpunkte von x^2 und -x + 3 kommen vom Lösen von x^2 + x - 3 = 0, was x = (-1 ± √13)/2 ergibt, also x ≈ 1,303 und x ≈ -2,303.',
          'Drittens: Achten Sie auf das Fenster. Schnittpunkte außerhalb des sichtbaren Fensters werden nie gefunden — ein „kein Schnittpunkt“ in einer hineingezoomten Ansicht kann also nur bedeuten, dass die Kreuzung außerhalb des Bildschirms liegt. Zoomen Sie heraus, verschieben Sie, und versuchen Sie es erneut, bevor Sie schließen, dass sich die Graphen nie treffen.',
        ],
      },
    ],
    tryExpressions: ['x^2', '-x + 3', '8'],
    keyTakeaways: [
      'Ein Schnittpunkt erfüllt beide Funktionen auf einmal — er ist eine grafische Lösung von f(x) = g(x).',
      'Geben Sie beide Seiten separat ein, öffnen Sie den Analysebereich, wählen Sie das Schnittpunkt-Werkzeug und klicken Sie nahe der Kreuzung.',
      'Um eine Gleichung in einer Variablen zu lösen, zeichnen Sie jede Seite und schneiden Sie sie; die x-Koordinate ist die Lösung.',
      'Eine Berührung zählt trotzdem als Lösung (doppelte Wurzel); kein Marker bedeutet keine Lösung.',
      'Zoomen Sie hinein für Genauigkeit und verifizieren Sie mit der Wertetabelle oder Algebra, wenn Genauigkeit wichtig ist.',
    ],
    images: [
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-1.png',
        alt: 'Graphen von x^2, -x + 3 und der waagrechten Geraden y = 8 auf einer Koordinatenebene',
        caption:
          'x^2, -x + 3 und die Gerade y = 8 zusammen gezeichnet. Die Parabel und die schräge Gerade kreuzen sich zweimal — jede Kreuzung ist eine Lösung von x^2 = -x + 3.',
      },
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-2.png',
        alt: 'Graph der Parabel x^2, die nach oben geöffnet ist und ihren Scheitel im Ursprung hat',
        caption:
          'x^2 allein. Das Hinzufügen eines zweiten Ausdrucks, wie -x + 3, verwandelt das Bild in einen grafischen Gleichungslöser.',
      },
    ],
    faqs: [
      {
        q: 'Was, wenn sich die Graphen mehr als einmal schneiden?',
        a: 'Markieren Sie sie einen nach dem anderen: Klicken Sie nahe jeder Kreuzung separat und notieren Sie die Koordinaten jedes Markers. Zoomen Sie auf überfüllte Regionen hinein, damit der Marker an der beabsichtigten Kreuzung einrastet.',
      },
      {
        q: 'Das Werkzeug hat nichts gefunden, aber die Graphen kreuzen sich eindeutig. Warum?',
        a: 'Die Kreuzung liegt wahrscheinlich außerhalb des sichtbaren Fensters. Zoomen Sie heraus oder verschieben Sie, bis die Kreuzung auf dem Bildschirm ist, und klicken Sie dann in ihrer Nähe.',
      },
      {
        q: 'Ist der y-Wert des Schnittpunkts je nützlich, oder nur das x?',
        a: 'Für reines Gleichungslösen ist die x-Koordinate die Lösung. Der y-Wert ist wichtig, wenn beide Koordinaten Bedeutung tragen — zum Beispiel der Break-even-Punkt, wo ein Kostengraph einen Erlösgraphen trifft.',
      },
    ],
    related: [
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/graphing-inequalities/',
      '/de/learn/parametric-vs-cartesian/',
      '/de/math-functions/quadratic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'increasing-and-decreasing-intervals',
    reviewedOn: '2026-11-28',
    title: 'Steigende und fallende Intervalle auf dem Grafikrechner finden',
    description:
      'Steigende und fallende Intervalle finden: Ableitungsplot und lokale Min/Max-Marker nutzen, um den Definitionsbereich genau zu teilen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Finden Sie die Extrema, dann lesen Sie zwischen ihnen',
        body: [
          'Eine Funktion steigt auf einem Intervall, wenn ihr Graph von links nach rechts steigt, und fällt, wenn er fällt. Der schnellste Weg, diese Intervalle auf diesem Rechner zu finden: Markieren Sie die lokalen Extrema (Gipfel und Täler) mit dem Extrema-Werkzeug des Analysebereichs — sie sind die Grenzpunkte, wo Steigen in Fallen übergeht und wieder zurück. Für x^3 - 3*x landen die Marker bei x = -1 (Maximum) und x = 1 (Minimum), was die Zahlengerade in drei Stücke teilt: steigend auf (-∞, -1), fallend auf (-1, 1) und steigend auf (1, ∞).',
          'Die Methode in einem Satz: Die Extrema sind die Grenzpfosten, die Intervalle dazwischen die Abschnitte. Lesen Sie ab, ob der Graph in jedem Abschnitt steigt oder fällt — und Sie haben Ihre Antwort.',
        ],
      },
      {
        heading: 'Schritt für Schritt in diesem Rechner',
        body: [
          '1. Geben Sie die Funktion ein, z. B. x^3 - 3*x. 2. Öffnen Sie den Analysebereich, wählen Sie das Extrema-Werkzeug und markieren Sie jedes lokale Maximum und Minimum im Blickfeld. Notieren Sie ihre x-Koordinaten: -1 und 1. 3. Listen Sie die x-Koordinaten der Reihe nach auf und lesen Sie den Graphen zwischen zwei aufeinanderfolgenden ab. Zwischen -1 und 1 fällt die Kurve, also fällt die Funktion auf (-1, 1); außerhalb davon klettert sie, also steigt sie auf (-∞, -1) und (1, ∞).',
          'Schreiben Sie die Intervalle mit offenen Endpunkten an den Extrema — (-1, 1), nicht [-1, 1] —, weil die Funktion am exakten Gipfel oder Tal momentan weder steigt noch fällt. Diese Konvention mit offenen Intervallen erwarten Lehrbücher und Prüfungen.',
        ],
      },
      {
        heading: 'Mit dem Ableitungsplot bestätigen',
        body: [
          'Ein steigender Graph hat eine positive Steigung, ein fallender eine negative — das Vorzeichen der Ableitung ist also ein zweiter, unabhängiger Zeuge. Geben Sie 3*x^2 - 3 — die Ableitung von x^3 - 3*x — als zweiten Ausdruck ein. Wo diese Kurve über der x-Achse sitzt, steigt die ursprüngliche Funktion; wo sie darunter sitzt, fällt die ursprüngliche. Sie werden sehen, dass sie außerhalb von [-1, 1] positiv und innerhalb negativ ist — genau passend zu den Intervallen, die Sie aus den Extrema abgelesen haben.',
          'Alternativ nutzen Sie den numerischen Ableitungsplot des Analysebereichs, der die Ableitung zeichnet, ohne dass Sie die Formel tippen. In beiden Fällen kreuzt die Ableitung null genau an den markierten Extrema — von steigend zu fallend an einem Maximum, von fallend zu steigend an einem Minimum — und verbindet so die beiden Ansichten.',
        ],
      },
      {
        heading: 'Eine numerische Plausibilitätsprüfung mit der Wertetabelle',
        body: [
          'Öffnen Sie die Wertetabelle und lesen Sie die y-Spalte von oben nach unten. Nehmen Sie zwei x-Werte innerhalb von (-1, 1), sagen wir 0 und 0,5: y geht von 0 auf -1,375 — fallend, bestätigt. Nehmen Sie 2 und 3, beide rechts von 1: y geht von 2 auf 18, steigend — steigend, bestätigt.',
          'Die Tabelle ist auch Ihre Absicherung, wenn der Graph mehrdeutig ist: Bei einer Funktion, die sich oft windet, geben die Extrema-Marker die Grenzen vor, und die Tabelle bestätigt die Richtung in jedem Abschnitt. Zwei x-Werte pro Intervall reichen für eine Plausibilitätsprüfung.',
        ],
      },
      {
        heading: 'Randfälle: flache Stellen, Ecken und monotone Funktionen',
        body: [
          'Konstante Strecken steigen weder noch fallen — der Ableitungsplot liegt dort auf null, und das Extrema-Werkzeug findet keinen Marker. Das ist die richtige Antwort. Eine scharfe Ecke, wie der Scheitel von abs(x), kann trotzdem ein fallendes Intervall von einem steigenden trennen, auch wenn kein glatter Gipfel existiert; die Wertetabelle klärt die Richtung auf jeder Seite.',
          'Manche Funktionen ändern nie die Richtung. x^3 steigt überall — auf (-∞, ∞) — und -x^3 fällt überall. Wenn das Extrema-Werkzeug auf dem ganzen sichtbaren Graphen nichts findet, prüfen Sie die Ableitung: Wechselt sie nie das Vorzeichen, gibt es ein einziges Intervall, das den ganzen Definitionsbereich abdeckt.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', '3*x^2 - 3'],
    keyTakeaways: [
      'Extrema sind die Grenzpunkte: Die steigenden und fallenden Intervalle liegen zwischen ihnen.',
      'Markieren Sie alle lokalen Extrema, ordnen Sie ihre x-Koordinaten und lesen Sie die Richtung des Graphen in jeder Lücke ab.',
      'Eine positive Ableitung bedeutet steigend, eine negative Ableitung fallend — zeichnen Sie die Ableitung zur Bestätigung.',
      'Schreiben Sie Intervalle mit offenen Endpunkten an den Extrema: (-1, 1), nicht [-1, 1].',
      'Flache Strecken steigen weder noch fallen; Eckpunkte können trotzdem Intervalle teilen — prüfen Sie mit der Wertetabelle.',
    ],
    images: [
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-1.png',
        alt: 'Graphen von x^3 - 3x und seiner Ableitung 3x^2 - 3 auf einer Koordinatenebene',
        caption:
          'x^3 - 3x mit seiner Ableitung 3x^2 - 3 zusammen gezeichnet. Beachten Sie, dass die Ableitung exakt dort über der x-Achse sitzt, wo die Kubik steigt, und darunter, wo die Kubik fällt.',
      },
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-2.png',
        alt: 'Graph von x^3 - 3x, der steigt, zwischen x = -1 und x = 1 fällt und dann wieder steigt',
        caption:
          'x^3 - 3x allein. Der Gipfel bei x = -1 und das Tal bei x = 1 teilen den Graphen in steigende und fallende Intervalle.',
      },
    ],
    faqs: [
      {
        q: 'Sollten die Intervallendpunkte an den Extrema offen oder geschlossen sein?',
        a: 'Offen. Am exakten Gipfel oder Tal steigt oder fällt die Funktion momentan weder — die Standardkonvention schreibt daher (-1, 1) statt [-1, 1].',
      },
      {
        q: 'Was, wenn die Ableitung über ein ganzes Intervall null ist?',
        a: 'Dann ist die Funktion dort konstant — weder steigend noch fallend. Der Ableitungsplot liegt über diese Strecke auf der x-Achse.',
      },
      {
        q: 'Kann ich diese Intervalle ohne Analysis finden?',
        a: 'Ja. Die Extrema-Marker und die Wertetabelle reichen: Die Marker geben die Grenz-x-Werte vor, und die Tabelle bestätigt, ob die y-Werte dazwischen steigen oder fallen. Der Ableitungsplot ist eine Bestätigung, keine Voraussetzung.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/learn/find-local-minimum-and-maximum/',
      '/de/learn/tangent-line-at-a-point/',
      '/de/learn/graphing-inequalities/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'end-behavior-of-polynomial-graphs',
    reviewedOn: '2026-11-28',
    title: 'Endverhalten von Polynomgraphen: Wie man es auf dem Grafikrechner bestimmt',
    description:
      'Endverhalten von Polynomen vorhersagen: Leitkoeffizienten-Test anwenden und die Enden mit einem herausgezoomten Graphen bestätigen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Der Leitterm entscheidet beide Enden',
        body: [
          'Endverhalten ist, wohin die beiden Enden eines Graphen gehen, wenn x → -∞ und x → +∞. Für ein Polynom zählen nur zwei Dinge: ob der Grad ungerade oder gerade ist, und ob der Leitkoeffizient positiv oder negativ ist. Die vier Kombinationen decken alles ab: ungerader Grad mit positivem Leitkoeffizienten fällt links und steigt rechts; ungerade mit negativem Koeffizienten macht das Umgekehrte; gerader Grad mit positivem Koeffizienten steigt an beiden Enden; gerade mit negativem Koeffizienten fällt an beiden Enden.',
          'Für x^3 - 2*x (ungerader Grad, positiver Leitkoeffizient) ist die Antwort also unten links, oben rechts — bevor Sie den Rechner je berühren. Die Aufgabe des Rechners ist es, die Vorhersage zu bestätigen, nicht sie zu ersetzen.',
        ],
      },
      {
        heading: 'Schritt für Schritt in diesem Rechner',
        body: [
          '1. Geben Sie das Polynom ein, z. B. x^3 - 2*x — ungerader Grad, positiver Leitkoeffizient. 2. Zoomen Sie heraus: Erweitern Sie das Fenster auf beiden Achsen, bis die mittleren Windungen schrumpfen und die Enden das Bild beherrschen. Sie sehen, wie das linke Ende nach unten taucht und das rechte Ende nach oben klettert — unten-links, oben-rechts, genau wie der Test vorhersagt. 3. Geben Sie nun -x^4 + 3*x^2 ein — gerader Grad, negativer Leitkoeffizient. Herausgezoomt stürzen beide Enden nach unten. 4. Sagen Sie voraus, bevor Sie hinschauen: Sagen Sie die beiden Richtungen laut, dann zoomen Sie heraus, um zu bestätigen. Diese Gewohnheit verwandelt den Rechner von einem Antwortschlüssel in einen Lehrer.',
          'Nutzen Sie die Fenster- und Zoomeinstellungen bewusst: Ein Standardfenster ist für die Mitte des Graphen bemessen, nicht für die Enden — und das Endverhalten zu beurteilen, ohne herauszuzoomen, ist der häufigste Fehler überhaupt.',
        ],
      },
      {
        heading: 'Warum nur der Term höchsten Grades zählt',
        body: [
          'Fern vom Ursprung stellt der Term höchsten Grades alles andere in den Schatten. Nehmen Sie x^3 - 2*x bei x = 100: x^3 ist gleich 1.000.000, während -2*x nur -200 ist — die −200 ändert an der Summe kaum etwas. Bei x = -100 ist x^3 gleich -1.000.000 und dominiert wieder. Für große |x| verhält sich der Graph also wie sein Leitterm allein: x^3 taucht links und klettert rechts, und -x^4 taucht auf beiden Seiten.',
          'Das ist auch, warum die mittleren Terme für die Enden ignoriert werden können, aber nicht für die Mitte: -x^4 + 3*x^2 windet sich nahe dem Ursprung wegen des 3*x^2-Terms, doch beide Enden fallen trotzdem, weil −x^4 im großen Maßstab gewinnt.',
        ],
      },
      {
        heading: 'Endverhalten mit der Wertetabelle bestätigen',
        body: [
          'Die Wertetabelle liefert eine numerische Bestätigung, gegen die kein Bild ankommt. Öffnen Sie sie für x^3 - 2*x und schauen Sie sich große |x| an: Bei x = 100 ist y ≈ 999.800; bei x = -100 ist y ≈ -999.800 — unten links, oben rechts. Für -x^4 + 3*x^2: Bei x = 100 und x = -100 ist y ≈ -99.970.000 auf beiden Seiten — unten, unten.',
          'Prüfen Sie auch ein zweites, größeres Paar von x-Werten: Wenn die y-Werte weiter in dieselbe Richtung wachsen, stehen die Enden fest. Die Tabelle ist besonders nützlich, wenn der Graph bei starkem Herauszoomen zu steil ist, um bequem gelesen zu werden.',
        ],
      },
      {
        heading: 'Fehler, die man vermeiden sollte',
        body: [
          'Erstens ein zu kleines Fenster: In einem Standardfenster können die Enden eines Polynoms flach oder abgeschnitten wirken, und x^3 - 2*x kann sogar aussehen, als würde es sich einpendeln. Zoomen Sie immer heraus, bevor Sie die Enden beurteilen. Zweitens der falsche „führende“ Term: Der Leitterm ist der mit dem höchsten Grad, nicht der, der zuerst geschrieben steht — in -x^4 + 3*x^2 ist es -x^4, und in x^2 - 3*x^5 ist es -3*x^5, was ungerader Grad mit negativem Koeffizienten ist, also oben links und unten rechts.',
          'Drittens: Verwechseln Sie Enden nicht mit Achsenabschnitten: Der Leitkoeffizienten-Test sagt nichts darüber, wo der Graph die Achsen kreuzt. Nullstellen und Achsenabschnitte sind eine andere Frage für ein anderes Werkzeug — die Nullstellen-Marker im Analysebereich.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 2*x', '-x^4 + 3*x^2'],
    keyTakeaways: [
      'Endverhalten ist, wohin der Graph geht, wenn x → ±∞; Gradparität plus das Vorzeichen des Leitkoeffizienten entscheiden es.',
      'Ungerade/positiv: unten-links, oben-rechts. Ungerade/negativ: oben-links, unten-rechts. Gerade/positiv: oben-oben. Gerade/negativ: unten-unten.',
      'Zoomen Sie heraus, bis die Enden dominieren, bevor Sie urteilen — ein Standardfenster täuscht.',
      'Der Term höchsten Grades dominiert bei großem |x|; mittlere Terme formen nur die Mitte des Graphen.',
      'Bestätigen Sie numerisch mit der Wertetabelle bei großem positivem und negativem x.',
    ],
    images: [
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-1.png',
        alt: 'Herausgezoomte Graphen von x^3 - 2x und -x^4 + 3x^2, die ihr entgegengesetztes Endverhalten zeigen',
        caption:
          'x^3 - 2x und -x^4 + 3x^2 zusammen gezeichnet, herausgezoomt. Beachten Sie, wie die Kubik links taucht und rechts klettert, während die Quartik an beiden Enden fällt — der Leitkoeffizienten-Test in Aktion.',
      },
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-2.png',
        alt: 'Herausgezoomter Graph von x^3 - 2x, dessen linkes Ende fällt und dessen rechtes Ende steigt',
        caption:
          'x^3 - 2x allein, herausgezoomt. Die mittleren Windungen schrumpfen weg und die Enden übernehmen: unten links, oben rechts.',
      },
    ],
    faqs: [
      {
        q: 'Sagt mir das Endverhalten den y-Achsenabschnitt oder die Nullstellen?',
        a: 'Nein — Endverhalten beschreibt nur das ferne linke und ferne rechte Ende des Graphen. Nutzen Sie die Nullstellen-Marker des Analysebereichs, um Nullstellen und Achsenabschnitte zu finden.',
      },
      {
        q: 'Warum sehen die Enden meines Polynoms auf dem Bildschirm flach aus?',
        a: 'Das Fenster ist zu klein. Erweitern Sie das Fenster auf beiden Achsen (zoomen Sie heraus), bis die Enden das Bild beherrschen; ein Standardfenster ist für die Mitte des Graphen bemessen, nicht für seine Enden.',
      },
      {
        q: 'Was ist der Leitkoeffizient von x^2 - 3*x^5?',
        a: '-3. Der Leitterm ist der Term höchsten Grades, -3*x^5, nicht der zuerst geschriebene Term. Er ist ungerader Grad mit negativem Koeffizienten, also steigt der Graph links und fällt rechts.',
      },
    ],
    related: [
      '/de/learn/find-local-minimum-and-maximum/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/parametric-vs-cartesian/',
      '/de/math-functions/quadratic/',
      '/de/math-functions/cubic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-3d-functions',
    reviewedOn: '2026-11-28',
    title: '3D-Funktionen mit einem Online-Grafikrechner zeichnen',
    description:
      '3D-Funktionen online zeichnen: Tippen Sie z = f(x, y), drehen Sie die Ansicht und erkunden Sie Oberflächen wie Paraboloide und Sättel direkt im Browser.',
    sections: [
      {
        heading: 'Die kurze Antwort: Öffnen Sie den 3D-Rechner und tippen Sie z',
        body: [
          'Um eine 3D-Funktion zu zeichnen, öffnen Sie den 3D-Rechner unter /3d/, klicken Sie auf das Ausdruckseingabefeld und tippen Sie einen z-Ausdruck wie (x^2 + y^2)/10. Die Oberfläche erscheint sofort: Für (x^2 + y^2)/10 erhalten Sie ein schalenförmiges Paraboloid, das sich nach oben öffnet. (Ich habe die Funktion durch 10 geteilt, damit die Oberfläche flacher ausfällt und gut in den z-Bereich des Plotters passt; die Form ist dasselbe Paraboloid.) Ziehen Sie dann die Oberfläche mit der Maus, um die Ansicht zu drehen, und scrollen Sie zum Zoomen oder nutzen Sie die Pinch-Geste.',
          'Das ist der ganze Ablauf. Alles andere auf dieser Seite handelt davon, zu lesen, was Sie sehen: die Ansicht drehen, um die Form zu verstehen, zoomen, um einen Bereich zu untersuchen, und die Oberfläche mit den 2D-Graphen zu verbinden, die Sie schon kennen. Wenn Sie x^2 im 2D-Rechner tippen können, kennen Sie die Syntax für den 3D-Rechner schon.',
        ],
      },
      {
        heading: 'Einen 3D-Ausdruck tippen: dieselbe Syntax, plus y',
        body: [
          'Ein 3D-Ausdruck ist eine Formel für z in Abhängigkeit von x und y, geschrieben genau so, wie Sie einen 2D-Ausdruck schreiben würden, nur mit y dazu. Nutzen Sie ^ für Potenzen und schreiben Sie Multiplikation immer explizit: Tippen Sie (x^2 + y^2)/10, 2*x*y oder sin(x)*cos(y), niemals 2xy oder x2. Dieselbe Funktionsbibliothek gilt: sin, cos, tan, exp, log, sqrt, abs und die Konstanten pi und e funktionieren alle innerhalb eines z-Ausdrucks.',
          'Achten Sie auf den Definitionsbereich, denn Teile einer Oberfläche können berechtigterweise fehlen. Der Ausdruck sqrt(9 - x^2 - y^2) beschreibt die obere Hälfte einer Kugel mit Radius 3, ist aber dort undefiniert, wo x^2 + y^2 größer als 9 ist, also werden diese Teile der Oberfläche einfach nicht gezeichnet. Ein leerer Fleck auf einer Oberfläche ist meist ein Definitionsbereichsproblem, kein Fehler: Der Rechner weigert sich, Punkte zu zeichnen, wo die Formel keinen Wert hat.',
        ],
      },
      {
        heading: 'Die Oberfläche drehen und lesen',
        body: [
          'Eine Oberfläche kann aus dem Standardwinkel verwirrend aussehen — drehen Sie sie also. Ziehen Sie die Ansicht zur Seite und betrachten Sie das Paraboloid z = (x^2 + y^2)/10 von der Seite: Es sieht aus wie die vertraute Parabel z = x^2/10. Das ist kein Zufall. Schneidet man eine Oberfläche mit einer vertikalen Ebene (hier, indem man y = 0 festhält), bleibt eine 2D-Kurve übrig — genau die Art von Graph, die Sie schon lesen können. Durch Drehen finden Sie genau diese Querschnitte.',
          'Zeichnen Sie nun z = x^2 - y^2 und drehen Sie sie. Entlang der x-Achse krümmt sich die Oberfläche nach oben wie eine Parabel, aber entlang der y-Achse krümmt sie sich nach unten wie eine umgedrehte Parabel. Der Punkt im Ursprung ist ein Sattelpunkt: ein Minimum in eine Richtung und ein Maximum in eine andere. Keine 2D-Ansicht dieser Oberfläche zeigt die ganze Geschichte — hier zeigt der 3D-Rechner, was er kann: Drehen enthüllt Struktur, die ein einziger fester Winkel verbirgt.',
        ],
      },
      {
        heading: 'Parameter mit Schiebereglern erkunden',
        body: [
          'Freie Buchstaben wie a, b, h und k werden automatisch zu Schiebereglern, die Sie ziehen können. Auf der 3D-Seite ist das eine mächtige Art, Familien von Oberflächen zu erkunden. Geben Sie z = a*x^2 + b*y^2 ein und ziehen Sie die Regler: Sind a und b beide positiv, sehen Sie ein Paraboloid, und sobald einer von beiden negativ wird, verwandelt sich die Oberfläche in einen Sattel. Sie sehen zu, wie aus Algebra in Echtzeit Geometrie wird.',
          'Schieberegler handhaben auch Verschiebungen. Der Ausdruck z = (x - h)^2 + y^2 ist das Paraboloid, dessen tiefster Punkt nach x = h verschoben ist, und das Ziehen von h schiebt die ganze Schale nach links und rechts. Das ist dieselbe Verschiebungsidee, die Sie vielleicht von 2D-Parabeln kennen, nun auf eine Oberfläche angewandt. Ändern Sie jeweils einen Parameter, drehen Sie die Ansicht und sagen Sie laut, was sich geändert hat: Diese Gewohnheit baut die Verbindung zwischen Formeln und Formen auf.',
        ],
      },
      {
        heading: 'Drei Übungen, um 3D-Intuition aufzubauen',
        body: [
          'Erstens: Zeichnen Sie z = (x^2 + y^2)/10, drehen Sie auf eine Seitenansicht und überzeugen Sie sich, dass die Silhouette die Parabel z = x^2/10 ist — das 2D-Gegenstück, das unten als Ausprobieren-Ausdruck aufgeführt ist. Schauen Sie dann von oben gerade hinunter: Die Oberfläche ist vollkommen kreisförmig, in jede Richtung symmetrisch. Zweitens: Zeichnen Sie z = x^2 - y^2 und finden Sie den Sattel im Ursprung, indem Sie drehen, bis Sie die nach oben gerichtete Krümmung in eine Richtung und die nach unten gerichtete in die andere sehen können.',
          'Drittens: Zeichnen Sie z = sin(x)*cos(y) und zoomen Sie heraus. Sie sehen ein sich wiederholendes Muster aus Hügeln und Tälern, die 3D-Version der Sinuswelle, die Sie aus 2D kennen. Beachten Sie, wie jede dieser Übungen zwischen einer 2D-Kurve und ihrem 3D-Gegenstück wechselt: Paraboloid zu Parabel, Sattel zu zwei entgegengesetzten Parabeln, wellige Oberfläche zu Sinuswelle. Diese 2D-zu-3D-Verbindung ist die eigentliche Fähigkeit, die der 3D-Rechner lehrt.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)', 'x^2 - 2*x'],
    keyTakeaways: [
      'Der 3D-Rechner zeichnet Oberflächen z = f(x, y): Tippen Sie den Ausdruck, ziehen Sie zum Drehen, scrollen Sie zum Zoomen.',
      'Nutzen Sie ^ für Potenzen und schreiben Sie Multiplikation explizit, z. B. 2*x*y; die 2D-Funktionsbibliothek funktioniert auch in 3D.',
      'Leere Flecken auf einer Oberfläche bedeuten, dass der Ausdruck dort undefiniert ist, zum Beispiel die Wurzel einer negativen Zahl.',
      'Freie Buchstaben wie a, b und h werden zu Schiebereglern, sodass Sie ein Paraboloid in einen Sattel verwandeln können.',
      'Drehen Sie auf eine Seitenansicht, um eine Oberfläche als ihre 2D-Querschnitte zu lesen, die Sie schon deuten können.',
    ],
    images: [
      {
        src: '/images/learn/graph-3d-functions/graph-1.png',
        alt: '3D-Oberfläche von z = (x^2 + y^2)/10, ein sich nach oben öffnendes Paraboloid, aus einem Winkel betrachtet',
        caption:
          'Die Oberfläche z = (x^2 + y^2)/10: ein sich nach oben öffnendes Paraboloid, verkleinert, damit es in den z-Bereich des Plotters passt. Ziehen Sie zum Drehen der Ansicht und scrollen Sie, um auf den tiefsten Punkt zu zoomen.',
      },
      {
        src: '/images/learn/graph-3d-functions/graph-2.png',
        alt: '3D-Oberfläche von z = x^2 - y^2, ein Sattel, der sich entlang von x nach oben und entlang von y nach unten krümmt',
        caption:
          'Die Oberfläche z = x^2 - y^2: ein Sattel. Sie krümmt sich entlang der x-Achse nach oben und entlang der y-Achse nach unten, mit einem Sattelpunkt im Ursprung.',
      },
    ],
    faqs: [
      {
        q: 'Warum hat meine 3D-Oberfläche fehlende Flecken?',
        a: 'Der Ausdruck ist in diesen Bereichen undefiniert, also wird dort nichts gezeichnet. Zum Beispiel hat sqrt(9 - x^2 - y^2) keine Werte, wo x^2 + y^2 größer als 9 ist, was die Oberfläche zu einer Halbkugel macht. Drehen Sie die Ansicht, um zu prüfen, ob der fehlende Fleck zum Definitionsbereich passt, den Sie erwarten.',
      },
      {
        q: 'Kann der 3D-Rechner Minima, Maxima oder Integrale finden?',
        a: 'Nein. Der 3D-Rechner deckt das Eingeben eines z-Ausdrucks, das Drehen der Ansicht und das Zoomen ab. Die Analysewerkzeuge (Nullstellen, Extrema, Tangenten, Integralschattierung) gehören zum 2D-Rechner. Lesen Sie in 3D Formen visuell: Drehen Sie auf eine Seitenansicht und deuten Sie den Querschnitt.',
      },
      {
        q: 'Wie hängt eine 3D-Oberfläche mit den 2D-Graphen zusammen, die ich schon kenne?',
        a: 'Hält man eine Variable fest, wird eine Oberfläche zu einer 2D-Kurve. Setzt man y = 0 in z = (x^2 + y^2)/10, bleibt z = x^2/10 übrig, eine gewöhnliche Parabel — weshalb das Drehen eines Paraboloids auf eine Seitenansicht eine Parabelsilhouette zeigt.',
      },
    ],
    related: [
      '/de/3d/',
      '/de/graphing-calculator/',
      '/de/learn/function-transformations/',
      '/de/learn/parametric-vs-cartesian/',
      '/de/learn/graph-polar-equations/',
      '/de/examples/lissajous-curve/',
      '/de/math-functions/quadratic/',
    ],
  },
  {
    slug: 'holes-in-rational-functions',
    reviewedOn: '2026-11-28',
    title: 'Löcher in rationalen Funktionen finden (Grafikrechner)',
    description:
      'Löcher in rationalen Funktionen auf dem Grafikrechner finden: faktorisieren, vereinfachen und den undefinierten Punkt per Wertetabelle aufdecken.',
    sections: [
      {
        heading: 'Die kurze Antwort: Der Graph lügt, die Tabelle sagt die Wahrheit',
        body: [
          'Ein Loch in einer rationalen Funktion ist ein einzelner fehlender Punkt, an dem sich ein Faktor aus Zähler und Nenner herausgekürzt hat. Geben Sie (x^2 - 1)/(x - 1) in den Rechner ein, und er zeichnet, was wie eine vollkommen durchgezogene Gerade aussieht. Aber öffnen Sie die Wertetabelle und scrollen Sie zu x = 1: Diese Zeile ist undefiniert. Der Graph sieht stetig aus, doch die Funktion hat ein Loch am Punkt (1, 2).',
          'Das ist die Kernaussage dieses Artikels. Der Graph allein zeigt Ihnen ein Loch nicht zuverlässig, weil eine Lücke von einem Punkt bei normalem Zoom meist unsichtbar ist. Der zuverlässige Rechner-Ablauf ist: Faktorisieren Sie den Ausdruck, vereinfachen Sie ihn und bestätigen Sie das Loch in der Wertetabelle, wo die undefinierte Zeile erscheint.',
        ],
      },
      {
        heading: 'Die Algebra hinter einem Loch',
        body: [
          'Faktorisieren Sie den Zähler von (x^2 - 1)/(x - 1) und Sie erhalten (x - 1)*(x + 1). Der Faktor (x - 1) erscheint sowohl im Zähler als auch im Nenner, kürzt sich also heraus und lässt die vereinfachte Form x + 1 übrig. Aber das Kürzen gilt nur, wenn der gekürzte Faktor ungleich null ist: Bei x = 1 teilt der ursprüngliche Ausdruck durch null, also ist x = 1 aus dem Definitionsbereich ausgeschlossen, auch wenn die vereinfachte Form x + 1 dort definiert ist.',
          'Das gilt allgemein: Wann immer sich derselbe Faktor oben und unten herauskürzt, hat die ursprüngliche Funktion ein Loch an dem x-Wert, der diesen Faktor null macht, und das Loch sitzt auf dem Graphen der vereinfachten Funktion. Hier ist die vereinfachte Funktion y = x + 1, also ist das Loch der Punkt (1, 2), weil 1 + 1 = 2 ist. Um ein beliebiges Loch zu finden: Faktorisieren Sie vollständig, kürzen Sie gemeinsame Faktoren und setzen Sie den gekürzten x-Wert in den vereinfachten Ausdruck ein, um die y-Koordinate zu erhalten.',
        ],
      },
      {
        heading: 'Der Rechner-Ablauf, Schritt für Schritt',
        body: [
          'Erstens: Geben Sie (x^2 - 1)/(x - 1) als kartesischen Ausdruck ein. Zweitens: Geben Sie x + 1 als zweiten Ausdruck ein. Die beiden Graphen liegen überall exakt übereinander, außer bei x = 1. Die Überlappung zu sehen bestätigt Ihre Faktorisierung: Die rationale Funktion verhält sich wie die vereinfachte Gerade an jedem x, an dem sie definiert ist — genau das bedeutet eine hebbare Unstetigkeit.',
          'Drittens: Öffnen Sie die Wertetabelle aus dem Analysebereich und finden Sie die Zeile für x = 1. Sie zeigt „undefiniert", während die Zeilen auf beiden Seiten Werte nahe 2 zeigen. Viertens: Zoomen Sie um x = 1 herum hinein, um sich zu überzeugen, dass in der Nähe nichts Dramatisches passiert: kein Sprung, keine Asymptote, nur eine glatte Gerade mit einem fehlenden Punkt. Wenn Sie die Überlappung sehen, die undefinierte Zeile finden und die ruhige Umgebung prüfen, haben Sie das Loch auf drei unabhängige Weisen nachgewiesen.',
        ],
      },
      {
        heading: 'Loch vs. vertikale Asymptote: Verwechseln Sie sie nicht',
        body: [
          'Ein Loch und eine vertikale Asymptote entstehen beide durch Division durch null, sind aber zwei völlig verschiedene Dinge. Ein Loch erscheint, wenn sich der Nullfaktor aus Zähler und Nenner herauskürzt. Eine vertikale Asymptote erscheint, wenn ein Faktor nach dem Vereinfachen im Nenner bleibt, wie bei (x + 1)/(x - 1): Bei x = 1 ist der Nenner null und nichts kürzt sich, also schießt der Graph stattdessen gegen positive und negative Unendlichkeit, anstatt ruhig hindurchzugehen.',
          'Die Wertetabelle unterscheidet sie sauber. Nahe einem Loch nähern sich die benachbarten Zeilen einer endlichen Zahl (hier Werte nahe 2). Nahe einer vertikalen Asymptote wachsen die benachbarten Zeilen enorm an. Wenn die Nachbarn ruhig bleiben, ist es ein Loch; wenn sie explodieren, ist es eine Asymptote. Behalten Sie die beiden Fälle sauber auseinander — mehr dazu steht im eigenen Artikel über Asymptoten.',
        ],
      },
      {
        heading: 'Drei Löcher zum Üben',
        body: [
          'Versuchen Sie (x^2 - 4)/(x - 2). Faktorisieren ergibt (x - 2)*(x + 2) über (x - 2), was sich zu x + 2 vereinfacht, mit x ungleich 2, also ist das Loch bei (2, 4). Versuchen Sie als Nächstes (x^2 + 2*x)/x: Der Zähler faktorisiert zu x*(x + 2), das x kürzt sich, und das Loch ist bei (0, 2). Überlagern Sie in jedem Fall den vereinfachten Ausdruck und prüfen Sie die Tabelle auf die undefinierte Zeile.',
          'Versuchen Sie dann ein Beispiel, zu dem ich Ihnen die Antwort nicht verrate: ((x - 3)*(x + 3))/(x - 3). Arbeiten Sie den gekürzten Faktor und das Loch selbst aus und verifizieren Sie dann mit der Überlagerung und der Tabelle. Gewöhnen Sie sich Skepsis gegenüber glatt aussehenden rationalen Graphen an: Wann immer Sie eine rationale Funktion sehen, die sich als saubere Gerade oder Kurve zeichnet, prüfen Sie die Tabelle, bevor Sie sie für lochfrei erklären.',
        ],
      },
    ],
    tryExpressions: ['(x^2 - 1)/(x - 1)', 'x + 1'],
    keyTakeaways: [
      'Ein Loch erscheint, wo sich ein Faktor aus Zähler und Nenner herauskürzt; der x-Wert ist aus dem Definitionsbereich ausgeschlossen.',
      'Der Graph einer rationalen Funktion mit einem Loch sieht stetig aus, also ist der Graph allein kein zuverlässiger Test.',
      'Die Wertetabelle deckt das Loch als undefinierte Zeile auf, mit benachbarten Zeilen, die sich einem endlichen Wert nähern.',
      'Das Loch sitzt auf der vereinfachten Funktion: Setzen Sie den gekürzten x-Wert in den vereinfachten Ausdruck ein, um die y-Koordinate zu erhalten.',
      'Ein Loch ist keine vertikale Asymptote: Nahe einer Asymptote explodieren die benachbarten Werte, statt ruhig zu bleiben.',
    ],
    images: [
      {
        src: '/images/learn/holes-in-rational-functions/graph-1.png',
        alt: 'Graphen von (x^2 - 1)/(x - 1) und y = x + 1, die sich überlappen, mit einem Loch bei (1, 2)',
        caption:
          'Die Ausdrücke (x^2 - 1)/(x - 1) und x + 1 zusammen gezeichnet. Sie fallen überall zusammen, außer bei x = 1, wo die rationale Funktion ein Loch bei (1, 2) hat.',
      },
      {
        src: '/images/learn/holes-in-rational-functions/graph-2.png',
        alt: 'Graph von (x^2 - 1)/(x - 1), eine Gerade mit einem einzigen fehlenden Punkt bei (1, 2)',
        caption:
          'Der Ausdruck (x^2 - 1)/(x - 1) allein. Er sieht exakt aus wie die Gerade y = x + 1, aber der Punkt (1, 2) fehlt.',
      },
    ],
    faqs: [
      {
        q: 'Zeigt der Grafikrechner das Loch als sichtbare Lücke?',
        a: 'Meist nicht. Ein Loch ist ein einzelner fehlender Punkt, und bei normalem Zoom sieht die Gerade durchgezogen aus. Deshalb stützt sich der Ablauf in diesem Artikel auf die Wertetabelle, wo das Loch als undefinierte Zeile erscheint, statt darauf, eine Lücke visuell zu erkennen.',
      },
      {
        q: 'Was ist der Unterschied zwischen einem Loch und einer vertikalen Asymptote?',
        a: 'Ein Loch ist ein fehlender Punkt, an dem sich ein Faktor aus Zähler und Nenner herausgekürzt hat; der Graph geht ruhig durch die Umgebung hindurch. Eine vertikale Asymptote kommt von einem Nennerfaktor, der sich nicht kürzt, und der Graph schießt auf beiden Seiten gegen Unendlichkeit. Die Tabelle unterscheidet sie: Endliche Nachbarn bedeuten ein Loch, explodierende Nachbarn eine Asymptote.',
      },
      {
        q: 'Kann eine rationale Funktion ein Loch haben, wenn sich nichts kürzt?',
        a: 'Nein. Wenn sich kein Faktor zwischen Zähler und Nenner kürzt, gibt es keine hebbare Unstetigkeit und daher kein Loch. Suchen Sie in diesem Fall stattdessen nach vertikalen Asymptoten an den Nennernullstellen.',
      },
    ],
    related: [
      '/de/learn/asymptotes-explained/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/graph-piecewise-functions/',
      '/de/scientific-calculator/',
      '/de/graphing-calculator/',
      '/de/learn/graph-3d-functions/',
      '/de/math-functions/reciprocal/',
    ],
  },
  {
    slug: 'even-and-odd-functions',
    reviewedOn: '2026-11-28',
    title: 'Gerade oder ungerade Funktion erkennen (algebraisch und am Graphen)',
    description:
      'Gerade und ungerade Funktionen erkennen: mit algebraischem f(−x)-Test und Grafikrechner-Überlagerung die Symmetrie sichtbar machen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Drei Kurven übereinanderlegen und zusehen, wie sie zusammenfallen',
        body: [
          'Eine Funktion ist gerade, wenn f(-x) für jedes x gleich f(x) ist, was bedeutet, dass ihr Graph ein Spiegelbild an der y-Achse ist. Sie ist ungerade, wenn f(-x) für jedes x gleich -f(x) ist, was bedeutet, dass ihr Graph eine 180-Grad-Drehsymmetrie um den Ursprung hat. Wenn keine der beiden Gleichheiten gilt, ist die Funktion weder gerade noch ungerade.',
          'Der Rechner macht daraus einen visuellen Test. Geben Sie f(x) = x^3 - x ein, dann geben Sie f(-x) als (-x)^3 - (-x) ein und -f(x) als -(x^3 - x). Zwei der drei Kurven liegen exakt übereinander: Hier fallen die f(-x)-Kurve und die -f(x)-Kurve zusammen, was beweist, dass die Funktion ungerade ist. Wenn stattdessen die ersten beiden zusammenfielen, wäre die Funktion gerade.',
        ],
      },
      {
        heading: 'Der algebraische Test, ausgearbeitet',
        body: [
          'Nehmen Sie f(x) = x^2 + 3. Ersetzt man x durch -x, ergibt sich f(-x) = (-x)^2 + 3 = x^2 + 3, weil das Quadrieren das Minuszeichen entfernt. Da f(-x) gleich f(x) ist, ist die Funktion gerade. Nehmen Sie nun g(x) = x^3 - x. Dann ist g(-x) = (-x)^3 - (-x) = -x^3 + x, was gleich -(x^3 - x) ist, also ist g(-x) gleich -g(x) und die Funktion ist ungerade.',
          'Schließlich ergibt h(x) = x^3 + x^2 den Wert h(-x) = -x^3 + x^2. Das ist weder gleich h(x) noch gleich -h(x), also ist h weder gerade noch ungerade. Beachten Sie das Muster: Terme mit nur geraden Potenzen sind tendenziell gerade, Terme mit nur ungeraden Potenzen tendenziell ungerade, und das Mischen der beiden zerstört meist beide Symmetrien.',
        ],
      },
      {
        heading: 'Die Überlagerungsmethode, Schritt für Schritt',
        body: [
          'Geben Sie Ihre Funktion als ersten Ausdruck ein, zum Beispiel x^3 - x. Geben Sie dann den zweiten Ausdruck ein, wobei jedes x durch (-x) ersetzt wird, einschließlich der Klammern: (-x)^3 - (-x). Die Klammern sind wichtig, denn -x^3 bedeutet -(x^3), während (-x)^3 die negative Größe hoch drei bedeutet, und eine Verwechslung gibt Ihnen ein falsches Urteil. Geben Sie den dritten Ausdruck als das Negative der ganzen Funktion ein: -(x^3 - x).',
          'Lesen Sie nun die Überlappung ab. Wenn Kurve 1 und 2 zusammenfallen, ist die Funktion gerade. Wenn Kurve 2 und 3 zusammenfallen, ist sie ungerade. Wenn nichts zusammenfällt, ist sie keines von beiden. Probieren Sie die drei Kurven an x^2 aus: Die ersten beiden überlappen sich und bestätigen gerade. Probieren Sie es an x^2 + x: keine Überlappung irgendwo — das bestätigt weder noch. Die Überlagerung macht aus einer algebraischen Identität etwas Sichtbares — einmal gesehen, prägen sich die Definitionen ein.',
        ],
      },
      {
        heading: 'Wie die Symmetrie auf dem Graphen aussieht',
        body: [
          'Eine gerade Funktion ist symmetrisch zur y-Achse: Falten Sie den Graphen entlang der vertikalen Achse und die beiden Hälften stimmen überein. Kosinus und x^2 sind die klassischen Beispiele. Eine ungerade Funktion hat Drehsymmetrie um den Ursprung: Drehen Sie den Graphen um 180 Grad und er landet auf sich selbst, was bedeutet, dass jeder Punkt (a, b) auf dem Graphen von (-a, -b) gespiegelt wird. Sinus und x^3 sind die klassischen Beispiele.',
          'Wissenswert: Eine ungerade Funktion, die bei x = 0 definiert ist, muss durch den Ursprung gehen, weil die Ungeradheit erzwingt, dass f(0) gleich -f(0) ist, und nur null erfüllt das. Wenn Sie also eine ungerade Funktion zeichnen und sie (0, 0) nicht kreuzt, stimmt etwas mit der Funktion oder der Klassifizierung nicht. Gerade Funktionen haben keine solche Anforderung; x^2 + 3 berührt die x-Achse überhaupt nie.',
        ],
      },
      {
        heading: 'Ausprobieren: Fünf Funktionen zum Klassifizieren',
        body: [
          'Führen Sie den Überlagerungstest an x^4 - 2*x^2 (gerade: nur gerade Potenzen), x^5 (ungerade: eine einzelne ungerade Potenz) und x^2 + x (weder noch: gemischte Potenzen) durch. Versuchen Sie dann das trigonometrische Paar: sin(x) ist ungerade, weil sin(-x) = -sin(x), während cos(x) gerade ist, weil cos(-x) = cos(x). Legen Sie sin(x) mit sin(-x) als zweiter Kurve und -sin(x) als dritter Kurve übereinander: Die zweite und dritte fallen zusammen, was bestätigt, dass sin(x) ungerade ist. Machen Sie dasselbe für cos(x): Die ersten beiden Kurven fallen zusammen, was bestätigt, dass sie gerade ist.',
          'Ordnen Sie das Ergebnis danach dem Bild zu. Falten Sie den Graphen für jedes gerade Ergebnis gedanklich entlang der y-Achse; prüfen Sie für jedes ungerade Ergebnis die Paarung von (a, b) zu (-a, -b) an zwei Punkten Ihrer Wahl. Die Algebra liefert die Antwort, der Graph das Verständnis — und der Rechner lässt Sie beides Seite an Seite tun.',
        ],
      },
    ],
    tryExpressions: ['x^3 - x', '(-x)^3 - (-x)', '-(x^3 - x)'],
    keyTakeaways: [
      'Gerade bedeutet f(-x) = f(x): Spiegelsymmetrie an der y-Achse. Ungerade bedeutet f(-x) = -f(x): 180-Grad-Drehsymmetrie um den Ursprung.',
      'Der Überlagerungstest: Zeichnen Sie f(x), f(-x) und -f(x); welches Paar zusammenfällt, sagt Ihnen die Klassifizierung.',
      'Schreiben Sie f(-x) mit Klammern, als (-x)^3 - (-x): -x^3 bedeutet etwas anderes und wird Ihr Urteil umkehren.',
      'Nur gerade Potenzen ergeben meist gerade Funktionen, nur ungerade Potenzen ungerade Funktionen, und das Mischen ergibt meist keines von beiden.',
      'Eine ungerade Funktion, die bei x = 0 definiert ist, geht immer durch den Ursprung; die Nullfunktion ist die einzige Funktion, die sowohl gerade als auch ungerade ist.',
    ],
    images: [
      {
        src: '/images/learn/even-and-odd-functions/graph-1.png',
        alt: 'Kurven x^3 - x, (-x)^3 - (-x) und -(x^3 - x); die zweite und dritte überlappen sich exakt, was beweist, dass die Funktion ungerade ist',
        caption:
          'f(x) = x^3 - x mit f(-x) und -f(x) übereinandergelegt. Die f(-x)- und -f(x)-Kurven fallen exakt zusammen, was beweist, dass die Funktion ungerade ist.',
      },
      {
        src: '/images/learn/even-and-odd-functions/graph-2.png',
        alt: 'Graph von y = x^3 - x, eine S-förmige Kurve mit Drehsymmetrie um den Ursprung',
        caption:
          'f(x) = x^3 - x allein. Beachten Sie die Drehsymmetrie um den Ursprung: Jeder Punkt (a, b) wird von (-a, -b) gespiegelt.',
      },
    ],
    faqs: [
      {
        q: 'Kann eine Funktion sowohl gerade als auch ungerade sein?',
        a: 'Nur eine: die Nullfunktion f(x) = 0. Sie erfüllt f(-x) = f(x) und f(-x) = -f(x) gleichzeitig, weil 0 gleich -0 ist. Jede andere Funktion ist gerade, ungerade oder keines von beiden, aber nicht beides.',
      },
      {
        q: 'Brauche ich wirklich alle drei Ausdrücke für den Überlagerungstest?',
        a: 'Zwei reichen im Prinzip: Der Vergleich von f(x) mit f(-x) sagt Ihnen, ob sie gerade ist, und der Vergleich von f(-x) mit -f(x), ob sie ungerade ist. Die Drei-Kurven-Version macht das Urteil nur sofort ablesbar, weil Sie es an dem Paar ablesen, das sich überlappt.',
      },
      {
        q: 'Ist eine gerade Funktion dasselbe wie eine steigende oder um eine Gerade symmetrische Funktion?',
        a: 'Nein. Gerade und ungerade beschreiben bestimmte Symmetrien: Spiegelsymmetrie an der y-Achse für gerade, Drehsymmetrie um den Ursprung für ungerade. Eine Funktion kann um eine andere vertikale Gerade symmetrisch sein, wie eine verschobene Parabel, ohne gerade zu sein.',
      },
    ],
    related: [
      '/de/learn/function-transformations/',
      '/de/learn/graph-inverse-functions/',
      '/de/learn/find-local-minimum-and-maximum/',
      '/de/learn/holes-in-rational-functions/',
      '/de/scientific-calculator/',
      '/de/math-functions/sine/',
      '/de/math-functions/cosine/',
    ],
  },
  {
    slug: 'graph-ellipses-and-hyperbolas',
    reviewedOn: '2026-11-28',
    title: 'Ellipsen und Hyperbeln mit einem Grafikrechner zeichnen',
    description:
      'Ellipsen und Hyperbeln auf dem Grafikrechner zeichnen: nach y auflösen, beide Plus/Minus-Hälften eingeben und die Ansicht quadratisch halten.',
    sections: [
      {
        heading: 'Die kurze Antwort: Lösen Sie nach y auf und geben Sie beide Hälften ein',
        body: [
          'Der Rechner zeichnet Funktionen der Form y = f(x), aber eine Ellipse oder Hyperbel ist keine Funktion: Die meisten x-Werte gehören zu zwei y-Werten. Die Lösung ist, die Gleichung nach y aufzulösen, was ein Plus/Minus-Paar ergibt, und jede Hälfte als eigenen Ausdruck einzugeben. Für den Kreis x^2 + y^2 = 9 ergibt das Auflösen y = ±sqrt(9 - x^2), also geben Sie sqrt(9 - x^2) für die obere Hälfte und -sqrt(9 - x^2) für die untere Hälfte ein. Zusammen zeichnen sie den vollständigen Kreis.',
          'Dieser eine Trick — beide Hälften eingeben — reicht für jede Ellipse und Hyperbel in diesem Artikel. In den folgenden Abschnitten wenden wir ihn auf immer neue Formen an, lesen wichtige Punkte ab und kommen am Ende zu der Ansichtseinstellung, die Ihre Formen ehrlich hält.',
        ],
      },
      {
        heading: 'Eine Ellipse zeichnen',
        body: [
          'Nehmen Sie die Ellipse x^2/25 + y^2/9 = 1. Das Auflösen nach y ergibt y = ±(3/5)*sqrt(25 - x^2), also geben Sie 0.6*sqrt(25 - x^2) und -0.6*sqrt(25 - x^2) ein. Die beiden Hälften treffen sich an den Enden des Definitionsbereichs, x = -5 und x = 5, und zusammen zeichnen sie die volle Ellipse, breiter als hoch.',
          'Lesen Sie nun die wichtigen Punkte ab. Die Nullstellen-Marker im Analysebereich markieren, wo jede Hälfte die x-Achse kreuzt: (-5, 0) und (5, 0), die Scheitel. Für die oberen und unteren Punkte werten Sie eine der Hälften bei x = 0 aus: Die Wertetabelle ergibt ±3, also sind die Nebenscheitel (0, 3) und (0, -3). Scheitel, Nebenscheitel und der Mittelpunkt im Ursprung beschreiben diese Ellipse vollständig, und jeder von ihnen kam aus den beiden Halbausdrücken.',
        ],
      },
      {
        heading: 'Eine Hyperbel zeichnen',
        body: [
          'Derselbe Trick funktioniert für Hyperbeln, mit einem Unterschied, den Sie erwarten sollten: Die Hälften teilen sich in getrennte Äste. Für x^2 - y^2 = 1 ergibt das Auflösen y = ±sqrt(x^2 - 1), also geben Sie sqrt(x^2 - 1) und -sqrt(x^2 - 1) ein. Der Definitionsbereich ist |x| ≥ 1, weil der Ausdruck unter der Wurzel zwischen -1 und 1 negativ ist, also zeichnet der Rechner zwei Äste, die sich nach links und rechts öffnen, mit einer Lücke in der Mitte. Diese Lücke ist echte Mathematik, kein Darstellungsproblem.',
          'Die Äste nähern sich den Geraden y = x und y = -x als Leitlinien. Geben Sie x und -x als zwei weitere Ausdrücke ein, um diese Asymptoten zu sehen: Die Hyperbelarme kommen den Geraden immer näher, ohne sie je zu berühren. Die Scheitel, an denen jeder Ast umkehrt, liegen bei (1, 0) und (-1, 0); die Nullstellen-Marker bestätigen sie. Beachten Sie den Kontrast zur Ellipse: Die Ellipsenhälften schlossen sich zu einer geschlossenen Kurve zusammen, während die Hyperbelhälften für immer getrennt bleiben.',
        ],
      },
      {
        heading: 'Halten Sie die Ansicht quadratisch, sonst werden Kreise zu Ovalen',
        body: [
          'Wenn Ihr Kreis wie ein Oval aussieht, liegt es nicht an der Mathematik, sondern am Ansichtsfenster. Wenn x-Achse und y-Achse unterschiedliche Maßstäbe nutzen, wird ein echter Kreis als Ellipse dargestellt und eine echte Ellipse mit falschen Proportionen. Öffnen Sie die Fenster- und Zoomeinstellungen und wählen Sie ein quadratisches oder 1:1-Verhältnis, sodass eine Einheit auf beiden Achsen gleich lang aussieht.',
          'Machen Sie das bei jedem Kegelschnitt zur Gewohnheit: Nachdem Sie beide Hälften eingegeben haben, quadrieren Sie die Ansicht, bevor Sie die Form beurteilen. Es ist der häufigste Grund, warum eine korrekt eingegebene Ellipse falsch aussieht — und es dauert fünf Sekunden, ihn zu beheben. Zoomen Sie danach nach Bedarf hinein oder heraus, aber halten Sie die Achsen gleich skaliert, während Sie es tun.',
        ],
      },
      {
        heading: 'Abkürzungen: parametrische Form und Schieberegler-Verschiebungen',
        body: [
          'Wenn Sie einen einzelnen Ausdruck bevorzugen: Die parametrische Darstellung zeichnet eine volle Ellipse mit einem einzigen Ausdruck — x = 5*cos(t), y = 3*sin(t), mit dem t-Bereich von 0 bis 2*pi, zeichnet die Ellipse x^2/25 + y^2/9 = 1 vollständig, ohne Plus/Minus. Jeder Ausdruckstyp hat eigene Felder für den t-Bereich — stellen Sie sie ein, wenn Sie den parametrischen Ausdruck hinzufügen.',
          'Bei verschobenen Kegelschnitten werden freie Buchstaben zu Schiebereglern, die Sie ziehen können. Geben Sie sqrt(9 - (x - h)^2) und -sqrt(9 - (x - h)^2) ein: Der Buchstabe h wird zu einem Schieberegler, und das Ziehen schiebt den ganzen Kreis nach links und rechts und zeichnet die Familie (x - h)^2 + y^2 = 9. Dieselbe Idee verschiebt eine Hyperbel oder streckt eine Ellipse — der schnellste Weg, ein Gefühl dafür zu bekommen, wie die Mittelpunkts- und Größenparameter in den Standardform-Gleichungen das Bild steuern.',
        ],
      },
    ],
    tryExpressions: ['sqrt(9 - x^2)', '-sqrt(9 - x^2)', 'sqrt(x^2 - 1)', '-sqrt(x^2 - 1)'],
    keyTakeaways: [
      'Der Rechner zeichnet y = f(x), also lösen Sie den Kegelschnitt nach y auf und geben Sie die +- und --Hälften als zwei Ausdrücke ein.',
      'Die Ellipse x^2/25 + y^2/9 = 1 wird zu 0.6*sqrt(25 - x^2) und -0.6*sqrt(25 - x^2); die Hälften schließen sich zu einer geschlossenen Kurve.',
      'Die Hyperbel x^2 - y^2 = 1 wird zu sqrt(x^2 - 1) und -sqrt(x^2 - 1), mit zwei getrennten Ästen und Asymptoten y = ±x.',
      'Quadrieren Sie das Ansichtsfenster (1:1-Verhältnis), bevor Sie einen Kegelschnitt beurteilen, sonst werden Kreise als Ovale dargestellt.',
      'Ein parametrischer Ausdruck wie x = 5*cos(t), y = 3*sin(t) zeichnet eine volle Ellipse in einem Eintrag; Schieberegler wie h verschieben Kegelschnitte.',
    ],
    images: [
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-1.png',
        alt: 'Kreis x^2 + y^2 = 9 und Hyperbel x^2 - y^2 = 1, gezeichnet aus vier Quadratwurzel-Hälften',
        caption:
          'Alle vier Hälften zusammen: sqrt(9 - x^2) und -sqrt(9 - x^2) bilden den Kreis, während sqrt(x^2 - 1) und -sqrt(x^2 - 1) die Hyperbel bilden.',
      },
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-2.png',
        alt: 'Obere Hälfte des Kreises x^2 + y^2 = 9: ein Halbkreis mit Radius 3',
        caption:
          'sqrt(9 - x^2) allein: die obere Hälfte des Kreises. Geben Sie -sqrt(9 - x^2) als zweiten Ausdruck ein, um die Form zu vervollständigen.',
      },
    ],
    faqs: [
      {
        q: 'Warum zeigt sich nur die Hälfte meiner Ellipse?',
        a: 'Sie haben nur eine der beiden Hälften eingegeben. Eine Quadratwurzel ergibt die obere Hälfte (positives y) oder die untere Hälfte (negatives y); der volle Kegelschnitt braucht beide. Fügen Sie den passenden negativen Ausdruck hinzu und die Hälften schließen sich zur vollständigen Form.',
      },
      {
        q: 'Warum sieht mein Kreis wie ein Oval aus?',
        a: 'Ihre x-Achse und y-Achse sind unterschiedlich skaliert. Öffnen Sie die Fenster- und Zoomeinstellungen und wechseln Sie zu einer quadratischen 1:1-Ansicht, sodass eine Einheit auf beiden Achsen gleich misst, und das Oval springt zurück in einen Kreis.',
      },
      {
        q: 'Kann ich x^2/9 + y^2/4 = 1 direkt in den Rechner tippen?',
        a: 'Nein. Die Ausdruckseingabe nimmt die rechte Seite von y = ..., also müssen Gleichungen in x und y zuerst nach y aufgelöst werden. Stellen Sie auf die y = ±Wurzel-Form um und geben Sie jede Hälfte ein, oder nutzen Sie die parametrische Art als Alternative in einem Ausdruck.',
      },
    ],
    related: [
      '/de/learn/parametric-vs-cartesian/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/even-and-odd-functions/',
      '/de/graphing-calculator/',
      '/de/learn/graph-polar-equations/',
      '/de/learn/function-transformations/',
      '/de/math-functions/square-root/',
    ],
  },
  {
    slug: 'how-to-use-the-table-of-values',
    reviewedOn: '2026-11-28',
    title: 'Die Wertetabelle auf dem Grafikrechner nutzen',
    description:
      'Die Wertetabelle auf einem Grafikrechner nutzen: Funktionen auswerten, Löcher erkennen und Grenzwerte mit Schritt-für-Schritt-Beispielen schätzen.',
    sections: [
      {
        heading: 'Die kurze Antwort: Exakte x/y-Paare für jeden Ausdruck',
        body: [
          'Die Wertetabelle finden Sie im Analysebereich: Sie listet x-Werte neben dem y-Wert jedes gezeichneten Ausdrucks an diesem x auf. Sie beantwortet die Frage, die der Graph nur annähert: Was ist f(3) genau? Für x^2 - 4 zeigt die Tabelle die Zeile x = 3, y = 5, ohne Schätzen. Jeder Ausdruck, den Sie eingegeben haben, bekommt eine eigene Spalte, sodass Sie mehrere Funktionen an denselben x-Werten nebeneinander vergleichen können.',
          'Dieser Artikel behandelt die vier Aufgaben, für die die Tabelle am besten geeignet ist: eine Funktion an einem Punkt auswerten, Nullstellen zwischen Vorzeichenwechseln finden, Löcher und Definitionsbereichslücken aufdecken und Grenzwerte schätzen. Wenn Sie sich nur ein Analysewerkzeug zusätzlich zum Graphen aneignen, dann dieses.',
        ],
      },
      {
        heading: 'Die Tabelle lesen und darin navigieren',
        body: [
          'Öffnen Sie die Tabelle und wählen Sie ein Start-x und eine Schrittweite. Mit Start -10 und Schritt 1 erhalten Sie ganzzahlige x-Werte ab -10 aufwärts; scrollen Sie, um sich durch sie zu bewegen. Für x^2 - 4 scannen Sie die Spalte, bis das Vorzeichen wechselt: y ist -3 bei x = 1 und 0 bei x = 2. Ein Vorzeichenwechsel zwischen aufeinanderfolgenden Zeilen bedeutet, dass eine Nullstelle dazwischen liegt, die Sie dann mit den Nullstellen-Markern genau bestimmen können.',
          'Verkleinern Sie den Schritt für feinere Details. Mit Schritt 0,5 landen die x-Werte auf Halben, und mit Schritt 0,1 auf Zehnteln. Die richtige Schrittweite hängt von der Frage ab: ganze Zahlen für einen schnellen Überblick, kleine Schritte, wenn Sie eine Nullstelle, ein Loch oder einen Grenzwert jagen. Es gibt keine einzige richtige Einstellung, also passen Sie sie an die Aufgabe an.',
        ],
      },
      {
        heading: 'Eine Funktion an einem bestimmten Punkt auswerten',
        body: [
          'Die häufigste Verwendung ist die einfachste: Finden Sie f(a) für ein bestimmtes a. Scrollen Sie die Tabelle zur Zeile für Ihren x-Wert, oder stellen Sie den Schritt so ein, dass die Tabelle darauf landet, und lesen Sie den y-Wert in derselben Zeile ab. Für x^2 - 4 liest die Zeile x = 2 y = 0 und die Zeile x = 3 y = 5. Für sin(x) liest die Zeile x = 0 y = 0 und die Zeile nahe x = 1,57 y nahe 1, da sin sein Maximum bei pi/2 erreicht.',
          'Das ist genauer als das Ablesen von Werten vom Graphen, wo Sie immer zwischen Gitternetzlinien raten. Wann immer eine Hausaufgabe nach einem exakten Funktionswert fragt, ist die Tabelle das richtige Werkzeug: Der Graph zeigt die Form, die Tabelle gibt die Zahlen. Nutzen Sie sie zusammen, statt den Graphen als die ganze Antwort zu behandeln.',
        ],
      },
      {
        heading: 'Löcher erkennen und Grenzwerte schätzen',
        body: [
          'Die Tabelle glänzt, wo der Graph schweigt. Für (x^2 - 1)/(x - 1) zeigt die Zeile bei x = 1 „undefiniert", während die benachbarten Zeilen Werte nahe 2 lesen, was das Loch bei (1, 2) aufdeckt, das der Graph als durchgezogene Gerade darstellt. Eine undefinierte Zeile mit ruhigen, endlichen Nachbarn ist das Kennzeichen einer hebbaren Unstetigkeit; eine undefinierte Zeile mit Nachbarn, die in ihrer Größe explodieren, weist stattdessen auf eine vertikale Asymptote hin.',
          'Dieselbe Technik schätzt Grenzwerte. Für sin(x)/x, das bei x = 0 undefiniert ist, setzen Sie einen kleinen Schritt um null herum: Bei x = 0,1 ist der Wert etwa 0,9983, bei x = 0,01 etwa 0,99998, also nähern sich die Werte eindeutig 1, und der Grenzwert, wenn x gegen 0 geht, ist 1. Die Tabelle legt den Grenzwert nahe; sie beweist ihn nicht. Behandeln Sie die Schätzung als Vermutung, die Sie mit Algebra oder einem Graphen bestätigen, nicht als fertigen Beweis.',
        ],
      },
      {
        heading: 'Was die Tabelle nicht kann',
        body: [
          'Eine Tabelle kann irreführen, wenn die Schrittweite über das interessante Verhalten hinwegspringt. Eine Funktion, die zwischen Ihren abgetasteten x-Werten hochschnellt, sieht in der Tabelle zahm aus, also ist eine grobe Tabelle nie ein Beweis dafür, dass zwischen den Zeilen nichts passiert. Wenn Tabelle und Graph sich widersprechen, zoomen Sie den Graphen hinein und verkleinern Sie den Schritt, bevor Sie einem von beiden vertrauen.',
          'Denken Sie auch daran, dass „undefiniert" in der Tabelle bedeutet, dass der Ausdruck an diesem x keinen Wert hat, nicht dass der Rechner einen Fehler gemacht hat. Es sagt Ihnen etwas über den Definitionsbereich: Löcher, Asymptoten und Quadratwurzeln negativer Zahlen zeigen sich alle als undefinierte Zeilen. Lesen Sie diese Zeilen als Information. Zusammen mit Graph und Algebra ergibt die Tabelle ein vollständiges Bild, das keine Ansicht allein liefert.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'sin(x)', '(x^2 - 1)/(x - 1)'],
    keyTakeaways: [
      'Die Wertetabelle listet exakte y-Werte für jeden Ausdruck an gewählten x-Werten auf; öffnen Sie sie aus dem Analysebereich.',
      'Wählen Sie Start und Schritt passend zur Frage: ganze Zahlen für einen Überblick, kleine Schritte für Nullstellen, Löcher und Grenzwerte.',
      'Ein Vorzeichenwechsel zwischen Zeilen lokalisiert eine Nullstelle; bestätigen Sie sie mit den Nullstellen-Markern.',
      'Eine undefinierte Zeile mit endlichen Nachbarn deckt ein Loch auf; Nachbarn, die explodieren, weisen auf eine vertikale Asymptote hin.',
      'Die Tabelle legt Grenzwerte nahe, beweist sie aber nie: Verkleinern Sie den Schritt, prüfen Sie den Graphen und bestätigen Sie mit Algebra.',
    ],
    images: [
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-1.png',
        alt: 'Drei Graphen: die Parabel y = x^2 - 4, eine Sinuswelle und der geradenähnliche Graph von (x^2 - 1)/(x - 1)',
        caption:
          'Die drei Ausdrücke x^2 - 4, sin(x) und (x^2 - 1)/(x - 1) zusammen gezeichnet. Die Wertetabelle vergleicht exakte Punkte über alle drei auf einmal.',
      },
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-2.png',
        alt: 'Parabel y = x^2 - 4 mit Scheitel bei (0, -4) und x-Achsenabschnitten bei (-2, 0) und (2, 0)',
        caption:
          'x^2 - 4 allein. Ihre Tabelle liest exakte Werte wie f(3) = 5 und f(2) = 0, mit einem Vorzeichenwechsel, der jede Nullstelle markiert.',
      },
    ],
    faqs: [
      {
        q: 'Wie bringe ich die Tabelle dazu, einen bestimmten x-Wert wie 2,5 zu zeigen?',
        a: 'Passen Sie die Schrittweite so an, dass die Tabelle darauf landet: Mit Start 0 und Schritt 0,5 enthalten die Zeilen 2,5. Allgemein: Wählen Sie einen Schritt, der den Abstand von Ihrem Startwert zum gewünschten x-Wert teilt.',
      },
      {
        q: 'Warum zeigt eine Tabellenzeile „undefiniert"?',
        a: 'Der Ausdruck hat an diesem x keinen Wert. Das passiert bei Löchern in rationalen Funktionen, bei vertikalen Asymptoten und überall, wo eine Quadratwurzel oder ein Logarithmus eine Eingabe außerhalb seines Definitionsbereichs erhält. Prüfen Sie die benachbarten Zeilen: Endliche Nachbarn deuten auf ein Loch hin, explodierende Nachbarn auf eine Asymptote.',
      },
      {
        q: 'Beweist die Tabelle, was ein Grenzwert ist?',
        a: 'Nein. Eine Tabelle kann einen Grenzwert stark nahelegen, wie die Zeilen für sin(x)/x, die sich 1 nähern, zeigen, aber endlich viele Stichproben sind nie ein Beweis. Nutzen Sie die Tabelle, um die Vermutung zu bilden, und bestätigen Sie sie dann mit Algebra oder einem hineingezoomten Graphen.',
      },
    ],
    related: [
      '/de/learn/holes-in-rational-functions/',
      '/de/learn/understanding-derivatives/',
      '/de/scientific-calculator/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/graph-ellipses-and-hyperbolas/',
      '/de/learn/graph-3d-functions/',
      '/de/learn/increasing-and-decreasing-intervals/',
    ],
  },
  {
    slug: 'getting-started-graphing-calculator',
    reviewedOn: '2026-11-28',
    title: 'Auf dem Grafikrechner zeichnen: Eine Anleitung für Einsteiger',
    description:
      'Erste Schritte mit dem Grafikrechner: erste Funktion tippen, Ansicht anpassen und weitere Ausdrücke hinzufügen — eine Anleitung für Einsteiger.',
    sections: [
      {
        heading: 'Kurz gesagt',
        body: [
          'Um eine Funktion auf unserem Grafikrechner zu zeichnen, tippen Sie einfach die rechte Seite der Gleichung in eine Ausdruckszeile. Für y = x² tippen Sie x^2 — der Graph erscheint sofort, ganz ohne Gleichheitszeichen.',
          'Nutzen Sie ^ für Potenzen und * für Multiplikation: Aus y = 2x + 1 wird 2*x + 1. Jede unterstützte Funktion — sin, cos, log, sqrt und mehr — funktioniert gleich: Tippen Sie den Ausdruck, und die Kurve erscheint.',
          'Die Ausdruckszeile bietet auch die üblichen Mathe-Tasten. Für y = √x tippen Sie sqrt(x), für y = sin x tippen Sie sin(x). Auch Konstanten funktionieren: pi und e werden erkannt — sin(pi/2) wird korrekt gezeichnet, und e^x tippen Sie als e^x oder exp(x). Wenn Sie es auf einem Taschenrechner tippen können, können Sie es hier tippen — die Syntax ist bewusst dieselbe.',
        ],
      },
      {
        heading: 'Die erste Funktion tippen',
        body: [
          'Klicken Sie in die erste Ausdruckszeile und tippen Sie x^2. Der Rechner liest das als kartesischen Ausdruck, y = x², und zeichnet die vertraute Parabel nach oben. Die Klammertasten sind Ihre besten Freunde: Bei y = (x + 1)^2 sagen die Klammern dem Rechner genau, worauf sich die Potenz bezieht.',
          'Wenn Sie etwas tippen, das der Rechner nicht versteht, sagt er das, statt zu raten — prüfen Sie, ob jede öffnende Klammer einen Partner hat und ob Multiplikation mit * geschrieben ist. Jeden Ausdruck können Sie per Klick bearbeiten; der Graph aktualisiert sich live beim Tippen.',
          'Zwei Fehler verursachen die meisten Anfängerprobleme. Der eine ist das fehlende Multiplikationszeichen: 2(x + 1) sieht auf Papier richtig aus, aber der Rechner braucht 2*(x + 1). Der andere sind unausgeglichene Klammern — zählen Sie öffnende und schließende Klammern, bevor Sie nach größeren Problemen suchen. Wenn ein Ausdruck einen Fehler zeigt, liegt die Lösung fast immer bei einem dieser beiden.',
        ],
      },
      {
        heading: 'Die Ansicht anpassen: Verschieben und Zoomen',
        body: [
          'Der Teil des Graphen, den Sie sehen, heißt Fenster. Ziehen Sie den Graphen mit der Maus (oder dem Finger auf Touchscreens), um nach links, rechts, oben oder unten zu verschieben, und nutzen Sie die Zoom-Steuerung — oder das Scrollen —, um auf ein Detail zu zoomen oder das große Ganze zu sehen.',
          'Eine gute Gewohnheit, wenn etwas falsch aussieht: Zoomen Sie heraus. Ein Graph, der wie eine Gerade aussieht, könnte eine hineingezoomte Kurve sein, und ein „fehlender" Graph liegt oft einfach außerhalb des aktuellen Fensters. Mit Zoomen passen Sie die Ansicht an die Frage an, die Sie stellen.',
          'Stellen Sie sich das Fenster als Kamera vor. Für y = sin(x) zeigt ein Fenster von x = −10 bis x = 10 etwa drei volle Wellen — genug, um das sich wiederholende Muster zu sehen —, während ein Zoom auf den Ursprung eine einzelne Welle im Detail zeigt. Es gibt kein einziges richtiges Fenster; das richtige ist das, das Ihre Frage beantwortet. Verschieben und zoomen Sie also frei, bis das, was Sie brauchen, klar zu sehen ist.',
        ],
      },
      {
        heading: 'Einen zweiten (und dritten) Ausdruck hinzufügen',
        body: [
          'Jede Ausdruckszeile enthält einen Graphen — fügen Sie also für jede neue Funktion eine neue Zeile hinzu. Tippen Sie sin(x) unter Ihre x^2-Zeile: Jetzt teilen sich beide Kurven die Achsen, und Vergleiche wie „Wo kreuzt die Sinuswelle die Parabel?" sind auf einen Blick zu sehen.',
          'Neben der kartesischen Standardform unterstützt der Rechner auch parametrische Ausdrücke, Polargleichungen, Ungleichungen, Punkte und Wertetabellen. Am ersten Tag brauchen Sie das nicht, aber es hilft zu wissen, dass es existiert — dann erkennen Sie später das richtige Werkzeug.',
          'Sie können auch Arten auf einem Bildschirm mischen. Zeichnen Sie die Ungleichung y > x^2 neben die Parabel x^2 selbst, um genau zu sehen, welche Region schraffiert wird, oder fügen Sie einen Punkt bei (2, 4) hinzu, um eine Stelle auf der Kurve zu markieren. So wird der Rechner vom Zeichentool zum vollen Arbeitsplatz, um ein Problem zu erkunden.',
        ],
      },
      {
        heading: 'Wie es weitergeht',
        body: [
          'Sobald Sie tippen, verschieben und zoomen können, sind die nächsten Fähigkeiten das Ablesen wichtiger Merkmale aus einem Graphen: Nullstellen finden, lokale Minima und Maxima markieren und herausfinden, wo sich zwei Graphen schneiden. All das finden Sie in diesem Lernzentrum.',
          'Wenn Ihre Klasse gerade mit einer bestimmten Funktionsfamilie arbeitet, hat das Lernzentrum auch Anleitungen für quadratische Funktionen, Polargleichungen, stückweise Funktionen und die Wertetabelle — wählen Sie die, die zu den heutigen Hausaufgaben passt.',
          'Am schnellsten gewöhnen Sie sich mit zehn Minuten Spielen daran: Zeichnen Sie x^2, ändern Sie es zu x^3, dann zu (x - 2)^2 + 1, und beobachten Sie, wie jede Änderung die Kurve bewegt. So bauen Sie ein Gefühl für Syntax und Fenster auf, das kein Handbuch vermitteln kann — und jede spätere Anleitung in diesem Lernzentrum setzt genau dieses Gefühl voraus.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2*x + 1', 'sin(x)'],
    keyTakeaways: [
      'Tippen Sie nur die rechte Seite der Gleichung — kein Gleichheitszeichen nötig.',
      'Nutzen Sie ^ für Potenzen und * für Multiplikation, z. B. 2*x + 1.',
      'Ziehen Sie zum Verschieben und scrollen Sie zum Zoomen, damit das Fenster zu Ihrer Frage passt.',
      'Jede neue Ausdruckszeile fügt einen weiteren Graphen auf denselben Achsen hinzu.',
      'Kartesisch ist die Standardform; parametrische, polare und Ungleichungsformen gibt es auch.',
    ],
    images: [
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-1.png',
        alt: 'Sauberer Graph in der Standardansicht: x^2 als Parabel, 2*x + 1 als Gerade und sin(x) als Welle, alle auf einem Achsensystem',
        caption:
          'Drei Ausdrücke — x^2, 2*x + 1 und sin(x) — zusammen in der Standardansicht gezeichnet. Beachten Sie, wie jede neue Ausdruckszeile einen weiteren Graphen auf denselben Achsen hinzufügt, sodass sich Kurven direkt vergleichen lassen.',
      },
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-2.png',
        alt: 'Sauberer Graph der einzelnen Parabel y = x^2 in der Standardansicht, zentriert auf den Ursprung',
        caption:
          'Ihr erster Graph: Allein x^2 zu tippen ergibt die vertraute Parabel nach oben. Diese Standardansicht ist der Ausgangspunkt für jeden Graphen — verschieben und zoomen Sie von hier aus, um zu erkunden.',
      },
    ],
    faqs: [
      {
        q: 'Tippe ich das Gleichheitszeichen, wenn ich eine Funktion eingebe?',
        a: 'Nein. Tippen Sie nur die rechte Seite der Gleichung. Für y = x² tippen Sie x^2 — der Rechner weiß schon, dass jede Ausdruckszeile eine y = ...-Gleichung ist.',
      },
      {
        q: 'Warum wird mein Graph nicht angezeigt?',
        a: 'Der häufigste Grund: Der Graph liegt außerhalb des aktuellen Fensters. Zoomen Sie heraus, um die Ansicht zu erweitern, und ziehen Sie, um sich umzusehen. Prüfen Sie auch auf Tippfehler, etwa eine fehlende Klammer oder ein vergessenes * für Multiplikation.',
      },
      {
        q: 'Wie schreibe ich 2x, damit der Rechner es versteht?',
        a: 'Tippen Sie 2*x mit einem expliziten Multiplikationszeichen. Der Rechner akzeptiert keine implizite Multiplikation wie 2x oder 3(x + 1) — schreiben Sie immer 2*x und 3*(x + 1).',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/graph-piecewise-functions/',
      '/de/learn/graph-polar-equations/',
      '/de/learn/parametric-vs-cartesian/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-quadratic-equations',
    reviewedOn: '2026-11-28',
    title: 'Quadratische Gleichungen auf dem Grafikrechner lösen',
    description:
      'Quadratische Gleichungen lösen: y = quadratische Funktion zeichnen, x-Achsenabschnitte markieren und die Diskriminante mit dem Auge ablesen.',
    sections: [
      {
        heading: 'Kurz gesagt',
        body: [
          'Um eine quadratische Gleichung auf unserem Grafikrechner zu lösen, bringen Sie alles auf eine Seite, sodass sie ax² + bx + c = 0 lautet, und tippen Sie dann die rechte Seite — zum Beispiel x^2 - 4 — in eine Ausdruckszeile. Die Lösungen sind die x-Werte, an denen die Parabel die x-Achse kreuzt.',
          'Nutzen Sie die Nullstellen-Marker des Analysebereichs, um jeden Achsenabschnitt genau zu bestimmen. Wo die Parabel die x-Achse kreuzt, ist y = 0 — genau das bedeutet „die Gleichung lösen".',
          'Das funktioniert, weil jeder Punkt auf dem Graphen ein Paar (x, y) ist, das y = ax² + bx + c erfüllt. An einem x-Achsenabschnitt ist y = 0, also erfüllt der x-Wert ax² + bx + c = 0 — genau die Gleichung, die Sie lösen sollten. Der Graph ist nicht nur ein Bild der Antwort; die Kreuzungen sind die Antwort.',
        ],
      },
      {
        heading: 'Zuerst in Standardform bringen',
        body: [
          'Eine quadratische Gleichung kann in vielen Formen auftreten: x² + 5 = 6x, (x + 1)² = 9 oder x² = 4. Bringen Sie jeden Term auf eine Seite, bevor Sie zeichnen, sodass jede Gleichung „etwas = 0" lautet. Aus den drei Beispielen oben werden x^2 - 6*x + 5, x^2 + 2*x - 8 und x^2 - 4.',
          'Dieser Schritt ist nicht optional: Die x-Achsenabschnitte des Graphen sind nur dann die Lösungen, wenn Sie den ganzen Ausdruck gleich null zeichnen. Wenn Sie stattdessen x² auf einer Zeile und 4 auf einer anderen zeichnen, nutzen Sie das Schnittpunkt-Werkzeug auf den beiden Graphen — die x-Koordinaten der Schnittpunkte sind dieselben Lösungen.',
          'Auch die Scheitelform braucht dieselbe Behandlung. Für (x + 1)² = 9 bringen Sie die Terme um, bis x^2 + 2*x - 8 = 0 dasteht, bevor Sie zeichnen. Wenn das Ausmultiplizieren von Hand fehleranfällig wirkt, zeichnen Sie die beiden Seiten getrennt — (x+1)^2 auf einer Zeile und 9 auf der nächsten — und lesen Sie die Schnittpunkte ab. Beide Wege enden bei denselben x-Werten; wählen Sie den, bei dem Sie am wenigsten danebenliegen.',
        ],
      },
      {
        heading: 'Die Nullstellen mit den Analysewerkzeugen finden',
        body: [
          'Wenn die quadratische Funktion gezeichnet ist, öffnen Sie den Analysebereich und wählen Sie den Nullstellen-Marker. Setzen Sie ihn nahe einen x-Achsenabschnitt, und er rastet an der exakten Nullstelle ein. Für x^2 - 4 erhalten Sie x = 2 und x = −2; prüfen Sie beides durch Einsetzen: 2² − 4 = 0 und (−2)² − 4 = 0.',
          'Zoomen Sie zuerst auf einen Achsenabschnitt, wenn der Marker unerwartet landet. Nahe einer Nullstelle kreuzt die Parabel die Achse in einem flachen Winkel, und eine nähere Ansicht hilft dem Werkzeug, den richtigen Punkt zu treffen.',
          'Prüfen Sie mit der Wertetabelle nach: Finden Sie die Zeilen, in denen y das Vorzeichen wechselt — die Nullstelle liegt dazwischen. Für x^2 - 4 zeigt die Tabelle y = −3 bei x = 1 und y = 0 bei x = 2 — der Vorzeichenwechsel umschließt die Nullstelle. Wenn Marker und Tabelle übereinstimmen, können Sie der Antwort vertrauen.',
        ],
      },
      {
        heading: 'Die Diskriminante mit dem Auge ablesen',
        body: [
          'Noch bevor Sie die Nullstellen markieren, verrät der Graph, wie viele reelle Lösungen es gibt. Eine Parabel, die die x-Achse zweimal kreuzt, bedeutet zwei reelle Lösungen (positive Diskriminante). Eine, die die Achse nur an ihrem Scheitel berührt — wie x^2 + 2*x + 1, die bei x = −1 berührt — bedeutet genau eine doppelte Lösung (Diskriminante null).',
          'Eine Parabel, die die x-Achse nie berührt, wie x^2 + 1, bedeutet keine reellen Lösungen (negative Diskriminante). Das ist die schnellste Plausibilitätsprüfung in der Algebra: Die Gleichung x² = −1 hat keine reelle Lösung, und der Graph zeigt die Kurve vollständig über der Achse schwebend.',
          'Der Graph zeigt auch, wo die quadratische Funktion positiv oder negativ ist — die Abschnitte über der Achse gegenüber denen darunter. Für x^2 - 4 taucht die Parabel zwischen x = −2 und x = 2 unter die Achse, also gilt die Ungleichung x² − 4 < 0 genau dort. Gleichungen und Ungleichungen lösen ist dasselbe Bild, auf zwei Arten gelesen.',
        ],
      },
      {
        heading: 'Den Graphen mit der Faktorisierung verbinden',
        body: [
          'Die Achsenabschnitte sind die faktorisierte Form, sichtbar gemacht. Die Parabel x^2 - 3*x + 2 kreuzt bei x = 1 und x = 2, und tatsächlich faktorisiert die quadratische Funktion als (x − 1)(x − 2). Jeder Achsenabschnitt ist die Nullstelle eines Faktors: Der Graph kreuzt die Achse genau dort, wo ein Faktor null wird.',
          'Machen Sie das zur Prüfgewohnheit: Faktorisieren Sie die quadratische Funktion auf Papier und zeichnen Sie dann, um zu bestätigen, dass die Achsenabschnitte zu Ihren Faktoren passen. Wenn sie nicht übereinstimmen, zeigt der Graph meist, welcher Schritt schiefging.',
          'Sie können die Anzahl der Nullstellen auch vor dem Zeichnen mit der Diskriminante b² − 4ac vorhersagen. Für x^2 - 3*x + 2 ist das 9 − 8 = 1, positiv, also erwarten Sie zwei verschiedene Nullstellen — und der Graph bestätigt Kreuzungen bei x = 1 und x = 2. Vorhersage auf Papier, Bestätigung auf dem Bildschirm: Diese Schleife macht aus dem Rechner ein Prüfwerkzeug statt eine Krücke.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^2 - 3*x + 2', 'x^2 + 2*x + 1', 'x^2 + 1'],
    keyTakeaways: [
      'Schreiben Sie die Gleichung als ax² + bx + c = 0 um und zeichnen Sie dann die linke Seite.',
      'Die Lösungen sind die x-Achsenabschnitte — markieren Sie sie mit dem Nullstellen-Werkzeug.',
      'Zwei Kreuzungen = zwei reelle Lösungen; eine Berührung = eine doppelte Lösung; keine = keine reellen Lösungen.',
      'Jeder x-Achsenabschnitt entspricht einem Faktor (x − Achsenabschnitt) in der faktorisierten Form.',
      'Zoomen Sie nahe einen Achsenabschnitt, bevor Sie einen Marker setzen, für beste Genauigkeit.',
    ],
    images: [
      {
        src: '/images/learn/solve-quadratic-equations/graph-1.png',
        alt: 'Vier Parabeln: zwei kreuzen die x-Achse zweimal, eine berührt bei x = -1, und eine schwebt über der Achse',
        caption:
          'Alle vier Probeausdrücke zusammen gezeichnet. Von links nach rechts lesen Sie die drei Diskriminantenfälle ab: zwei Kreuzungen (zwei reelle Lösungen), eine einzige Berührung bei x = −1 (eine doppelte Lösung) und kein Kontakt mit der Achse (keine reellen Lösungen).',
      },
      {
        src: '/images/learn/solve-quadratic-equations/graph-2.png',
        alt: 'Die Parabel y = x^2 - 4 allein, eine symmetrische U-Form, die die x-Achse bei x = -2 und x = 2 kreuzt',
        caption:
          'Die Parabel y = x^2 − 4 allein gezeichnet. Sie kreuzt die x-Achse bei x = −2 und x = 2 — genau die beiden Lösungen von x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Was, wenn die Parabel die x-Achse nie kreuzt?',
        a: 'Dann hat die Gleichung keine reellen Lösungen — die Diskriminante ist negativ. Zum Beispiel hat x² + 1 = 0 keine reelle Lösung, und ihr Graph schwebt vollständig über der x-Achse. Die Lösungen sind komplexe Zahlen, die der Graph allein nicht zeigen kann.',
      },
      {
        q: 'Zeichne ich y = x² und y = 4 getrennt oder y = x² − 4?',
        a: 'Beides funktioniert. x^2 - 4 zu zeichnen und seine Nullstellen abzulesen ist der direkteste Weg. x^2 und 4 als zwei Ausdrücke zu zeichnen und ihre Schnittpunkte zu finden gibt dieselben Antworten — die x-Koordinaten der Schnittpunkte sind die Lösungen.',
      },
      {
        q: 'Was bedeutet es, wenn die Parabel die Achse nur berührt?',
        a: 'Das ist eine doppelte Nullstelle: Die Diskriminante ist null. Die quadratische Funktion x^2 + 2*x + 1 berührt die Achse bei x = −1, also ist die Lösung x = −1 doppelt, und die faktorisierte Form ist (x + 1)².',
      },
    ],
    related: [
      '/de/learn/getting-started-graphing-calculator/',
      '/de/learn/find-roots-and-zeros/',
      '/de/examples/projectile-motion/',
      '/de/learn/function-transformations/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/math-functions/quadratic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'derivative-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Die Ableitung an einem Punkt auf dem Grafikrechner finden',
    description:
      'Ableitung an einem Punkt auf dem Grafikrechner finden: Tangentenwerkzeug am x-Wert ansetzen und die Steigung ablesen — mit Beispielen.',
    sections: [
      {
        heading: 'Kurz gesagt',
        body: [
          'Um die Ableitung einer Funktion an einem Punkt auf unserem Grafikrechner zu finden, zeichnen Sie die Funktion und öffnen Sie das Tangentenwerkzeug des Analysebereichs. Setzen Sie die Tangente an den x-Wert, der Sie interessiert — die Steigung dieser Tangente ist die Ableitung an diesem Punkt.',
          'Zum Beispiel: Zeichnen Sie x^3 - 3*x, setzen Sie die Tangente bei x = 2, und lesen Sie die Steigung ab: Sie ist 9, passend zur Ableitungsregel f′(x) = 3x² − 3, ausgewertet bei x = 2. Keine Formel zum Tippen — das Werkzeug misst die Steigung der Kurve für Sie.',
          'Hinter dem Werkzeug steckt dieselbe Definition, die Sie aus dem Unterricht kennen: Die Ableitung ist der Grenzwert der Sekantensteigungen, wenn die beiden Punkte zusammenrücken. Das Tangentenwerkzeug überspringt den Grenzwert und misst die fertige Steigung direkt. Deshalb stimmt seine Zahl mit den Ableitungsregeln überein — es berechnet dieselbe Größe, nur numerisch statt symbolisch. Stellen Sie sich die Ableitung wie eine Tachoanzeige vor: Auf einem Weg-Zeit-Graphen ist die Tangentensteigung in einem Moment die Geschwindigkeit in diesem Augenblick; auf einer Gewinnkurve ist sie der Grenzgewinn einer weiteren Einheit. Das Tangentenwerkzeug verwandelt jede „Wie schnell genau jetzt"-Frage in eine Zahl, die Sie vom Bildschirm ablesen können.',
        ],
      },
      {
        heading: 'Schritt für Schritt mit dem Tangentenwerkzeug',
        body: [
          'Zuerst tippen Sie die Funktion in eine Ausdruckszeile — nehmen Sie x^3 - 3*x als Übungskurve. Öffnen Sie dann den Analysebereich, wählen Sie das Tangentenwerkzeug und wählen Sie den x-Wert (oder tippen Sie ihn), an dem Sie die Ableitung wollen. Eine Gerade erscheint, die sich an diesem Punkt an die Kurve schmiegt, beschriftet mit ihrer Steigung.',
          'Die Steigungsangabe ist Ihre Antwort: Sie ist f′(a), die momentane Änderungsrate bei x = a. Bewegen Sie die Tangente entlang der Kurve und beobachten Sie, wie sich die Steigung ändert — wo die Kurve steil ist, ist die Steigung groß; wo sie flach wird, schrumpft die Steigung gegen null.',
          'Wenn Ihr x-Wert keine runde Zahl ist, tippen Sie ihn exakt, statt den Punkt zu ziehen. Für die Ableitung von sin(x) bei x = pi/2 geben Sie pi/2 als Punkt ein — die Tangente liegt flach und die Steigung liest 0, was bestätigt, dass die Sinuswelle dort ihren Gipfel hat. Den Punkt zu tippen vermeidet das Wackeln beim Ziehen und gibt die sauberste Ablesung. Achten Sie darauf, dass die Tangente am richtigen Ausdruck hängt, wenn mehrere gezeichnet sind. Wenn x^3 - 3*x, x^2 und sin(x) alle auf dem Bildschirm sind, wählen Sie zuerst die Kurve und dann den Punkt — sonst gehört die Steigung, die Sie ablesen, vielleicht zur falschen Funktion. Im Zweifel blenden Sie die anderen Ausdrücke vorübergehend aus, sodass nur Ihre Zielkurve sichtbar ist.',
        ],
      },
      {
        heading: 'Die ganze Ableitung mit dem Ableitungsplot sehen',
        body: [
          'Wenn Sie statt eines Punkts die Ableitung überall wollen, nutzen Sie den numerischen Ableitungsplot im Analysebereich. Er zeichnet eine neue Kurve, die f′(x) über das sichtbare Fenster zeigt — die Steigungsfunktion selbst.',
          'Lesen Sie den Plot wie jeden anderen Graphen: Seine Höhe bei x = a ist die Ableitung bei a. Für die Übungskurve x^3 - 3*x ist der Ableitungsplot die nach oben geöffnete Parabel 3x² − 3, die zwischen x = −1 und x = 1 unter die Achse taucht, wo die ursprüngliche Kurve nach unten läuft. Wenn Sie über den Ableitungsplot fahren, erhalten Sie bei jedem x die Ableitung an diesem Punkt numerisch.',
          'Der Ableitungsplot ist auch der schnellste Weg zu sehen, wo eine Funktion steigt oder fällt: Wo die Ableitungskurve über der Achse sitzt, steigt die ursprüngliche; wo sie darunter sitzt, fällt die ursprüngliche. Die Nullstellen des Ableitungsplots sind die Umkehrpunkte der ursprünglichen — ein Bild beantwortet drei Fragen. Der Plot klärt auch eine häufige Verwechslung: Die Ableitung ist nicht die Tangente selbst, sondern die Steigung dieser Geraden. Der Plot zeichnet jede Steigung als Höhe und verwandelt „Steilheit" in einen gewöhnlichen y-Wert, den Sie ablesen, vergleichen und sogar weiter analysieren können. Diese Umdeutung ist die ganze Idee der Analysis in einem Bild.',
        ],
      },
      {
        heading: 'Ein durchgerechnetes Beispiel zur Selbstprüfung',
        body: [
          'Nehmen Sie f(x) = x². Ihre Ableitung ist f′(x) = 2x, also sollte die Ableitung bei x = 3 gleich 6 sein. Zeichnen Sie x^2, setzen Sie die Tangente bei x = 3 und bestätigen Sie, dass das Werkzeug eine Steigung von 6 meldet. Diese Prüfung schafft Vertrauen: Wann immer die Zahl des Werkzeugs zur Potenzregel passt, die Sie im Unterricht gelernt haben, wissen Sie, dass Sie es richtig benutzen.',
          'Versuchen Sie nun einen Punkt, an dem die Antwort null ist. Bewegen Sie auf demselben Graphen die Tangente zu x = 0 — dem Boden der Parabel. Die Tangente liegt flach, Steigung 0, genau dort, wo das Minimum der Funktion sitzt. Eine Ableitung von null markiert die Umkehrpunkte einer glatten Kurve.',
          'Machen Sie dieselbe Prüfung an einer trigonometrischen Funktion. Die Ableitung von sin(x) ist cos(x), also sollte die Ableitung bei x = 0 gleich cos(0) = 1 sein. Zeichnen Sie sin(x), setzen Sie die Tangente bei x = 0 und bestätigen Sie, dass die Steigung 1 liest — die Welle kreuzt den Ursprung im 45-Grad-Winkel. Ein bestätigtes Beispiel pro Funktionsfamilie schafft die Gewohnheit, erst zu prüfen und dann zu vertrauen. Halten Sie eine kleine Bibliothek geprüfter Beispiele bereit: x^2 bei x = 3 ergibt 6, sin(x) bei x = 0 ergibt 1, und e^x bei x = 0 ergibt 1, da die Ableitung von e^x sie selbst ist. Wann immer eine neue Antwort verdächtig aussieht, prüfen Sie eines dieser Beispiele erneut — wenn das Werkzeug mit dem bekannten Wert übereinstimmt, ist die Methode in Ordnung und die Überraschung steckt in Ihrer Algebra, nicht im Werkzeug.',
        ],
      },
      {
        heading: 'Wo die Ableitung nicht existiert',
        body: [
          'Das Tangentenwerkzeug zeigt auch, wo die Analysis an ihre Grenzen stößt. Zeichnen Sie abs(x) — die V-förmige Betragsfunktion — und setzen Sie die Tangente bei x = 0. Das Werkzeug kann sich auf keine einzige Steigung einigen, weil die Kurve dort eine scharfe Ecke hat; die Steigung von links ist −1 und von rechts +1.',
          'Das ist ehrliche Mathematik, kein Werkzeugfehler: Die Ableitung an einer Ecke oder Spitze existiert wirklich nicht. Wenn die Steigungsanzeige springt oder sich nicht beruhigt, während Sie den Punkt verschieben, schauen Sie auf den Graphen — Sie haben wahrscheinlich einen scharfen Punkt gefunden.',
          'Dieselbe Warnung gilt bei senkrechten Tangenten. In ihrer Nähe wächst die Steigungsanzeige ohne Grenze, wenn Sie sich dem Punkt nähern — der Graph verläuft fast senkrecht, und keine endliche Zahl ist die richtige Antwort. Wann immer sich die Anzeige wild verhält, halten Sie inne und schauen Sie auf die Form: Die Geometrie erklärt immer die Zahl.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^2', 'sin(x)'],
    keyTakeaways: [
      'Die Ableitung an einem Punkt ist die Steigung der Tangente dort.',
      'Nutzen Sie das Tangentenwerkzeug des Analysebereichs — setzen Sie es an Ihren x-Wert und lesen Sie die Steigung ab.',
      'Der numerische Ableitungsplot zeichnet die ganze Steigungsfunktion f′(x) auf einmal.',
      'Prüfen Sie mit der Potenzregel an einer bekannten Funktion (x² bei x = 3 → Steigung 6).',
      'Scharfe Ecken wie abs(x) bei x = 0 haben keine Ableitung — das Werkzeug kann sich auf keine Steigung einigen.',
    ],
    images: [
      {
        src: '/images/learn/derivative-at-a-point/graph-1.png',
        alt: 'Drei Kurven: x^3 - 3*x mit wellenförmiger Gestalt, die Parabel x^2 und die Welle sin(x), zusammen auf einem Achsensystem gezeichnet',
        caption:
          'Die drei Übungskurven — x^3 − 3x, x^2 und sin(x) — zusammen gezeichnet. Setzen Sie das Tangentenwerkzeug auf eine von ihnen, und die Steigungsanzeige gibt die Ableitung an diesem Punkt.',
      },
      {
        src: '/images/learn/derivative-at-a-point/graph-2.png',
        alt: 'Die Kurve y = x^3 - 3*x allein, die nahe x = 1 zu einem lokalen Minimum abfällt und nahe x = -1 zu einem lokalen Maximum ansteigt',
        caption:
          'Die Kurve y = x³ − 3x allein gezeichnet. Die Ableitung ist null an den beiden Umkehrpunkten (x = −1 und x = 1), positiv, wo die Kurve steigt, und negativ, wo sie fällt — das Tangentenwerkzeug macht das Punkt für Punkt sichtbar.',
      },
    ],
    faqs: [
      {
        q: 'Kann ich einfach eine Ableitungsformel wie nDeriv tippen?',
        a: 'Unser Rechner hat keine nDeriv()-Funktion zum Tippen. Nutzen Sie stattdessen den Analysebereich: Das Tangentenwerkzeug gibt die Ableitung an einem einzelnen Punkt, und der numerische Ableitungsplot zeichnet f′(x) über das ganze Fenster. Die Ergebnisse sind dieselben — nur die Methode unterscheidet sich.',
      },
      {
        q: 'Wie genau ist die Steigung, die das Werkzeug meldet?',
        a: 'Sie ist eine numerische Schätzung der wahren Ableitung, genau auf mehrere Dezimalstellen bei glatten Funktionen. Für Hausaufgaben und zum Prüfen Ihrer Arbeit ist sie praktisch exakt; wenn Sie die symbolische Antwort brauchen, differenzieren Sie auf Papier und nutzen Sie das Werkzeug zur Prüfung.',
      },
      {
        q: 'Warum verhält sich das Tangentenwerkzeug an einer Ecke seltsam?',
        a: 'Weil die Ableitung dort nicht existiert. An der Ecke von abs(x) bei x = 0 ist die Steigung von links −1 und von rechts +1, also ist keine einzige Tangentensteigung richtig. Dass das Werkzeug sich nicht einigen kann, ist die richtige Antwort.',
      },
    ],
    related: [
      '/de/learn/understanding-derivatives/',
      '/de/learn/tangent-line-at-a-point/',
      '/de/learn/getting-started-graphing-calculator/',
      '/de/learn/solve-quadratic-equations/',
      '/de/learn/find-local-minimum-and-maximum/',
      '/de/learn/increasing-and-decreasing-intervals/',
      '/de/math-functions/cubic/',
    ],
  },
  {
    slug: 'graph-step-functions',
    reviewedOn: '2026-11-28',
    title: 'Treppenfunktionen und die Größte-Ganze-Zahl-Funktion zeichnen',
    description:
      'Treppenfunktionen auf dem Grafikrechner mit floor(x) zeichnen: Syntax, Verschiebungen und Wertetabelle erklärt — Schritt für Schritt.',
    sections: [
      {
        heading: 'Kurz gesagt',
        body: [
          'Um die Größte-Ganze-Zahl-Funktion auf unserem Grafikrechner zu zeichnen, tippen Sie floor(x) in eine Ausdruckszeile. Die floor-Funktion rundet jedes x auf die nächste ganze Zahl ab, und der Graph wird zur Treppe: flache Stufen, die bei jeder ganzen Zahl um 1 nach oben springen.',
          'Was Sie sehen, ist eine Reihe waagrechter Abschnitte — floor(2.7) = 2, floor(3) = 3, floor(3.2) = 3 — mit einer Sprungunstetigkeit bei jeder ganzen Zahl. Diese Treppenform ist das Kennzeichen jeder Treppenfunktion.',
          'Treppenfunktionen tauchen überall auf, wo eine Größe an Schwellen springt: Portopreise nach Gewicht, Steuerklassen nach Einkommen, Notengrenzen nach Punktzahl. Der Rechner behandelt sie wie jede andere Funktion — tippen Sie floor(x) und Sie erhalten die Treppe —, was es leicht macht, solche Situationen zu modellieren und Werte von den Stufen abzulesen.',
        ],
      },
      {
        heading: 'Was die Größte-Ganze-Zahl-Funktion tut',
        body: [
          'Die Größte-Ganze-Zahl-Funktion, geschrieben ⌊x⌋ und auch floor-Funktion genannt, gibt die größte ganze Zahl zurück, die kleiner oder gleich x ist. Also ist floor(4.9) = 4, floor(4) = 4 und — der knifflige Fall — floor(−1.2) = −2, weil −2 die größte ganze Zahl ist, die noch kleiner oder gleich −1.2 ist.',
          'Jeder Ausgabewert gilt über ein ganzes Intervall: floor(x) = 2 für jedes x von 2 bis (aber nicht einschließlich) 3. Deshalb ist der Graph zwischen ganzen Zahlen flach und springt an den ganzen Zahlen selbst — die Funktion ist auf jedem Intervall [n, n + 1) konstant.',
          'Die negative Seite ist es, wo Schüler überrascht werden — testen Sie es also in der Tabelle: floor(−0.3) = −1, nicht 0. Abrunden heißt in Richtung negativer Unendlichkeit, nicht in Richtung null. Die Treppe behält ihre Form, aber die Beschriftungen verschieben sich: Die Stufe auf Höhe −1 erstreckt sich über [−1, 0), genau wie die Stufe auf Höhe 2 über [2, 3).',
        ],
      },
      {
        heading: 'Die Treppe auf dem Graphen lesen',
        body: [
          'Schauen Sie genau hin, was der Rechner an einem Sprung zeichnet, sagen wir bei x = 2. Der Abschnitt, der von links kommt, sitzt auf Höhe 1, und der Abschnitt, der bei x = 2 beginnt, sitzt auf Höhe 2. Dazwischen gibt es eine echte Lücke — eine Sprungunstetigkeit —, die der Rechner als Bruch in der Treppe zeigt, nicht als schrägen Verbinder.',
          'An der exakten ganzen Zahl nimmt die Funktion den höheren Wert an: floor(2) = 2, da das Intervall [2, 3) seinen linken Endpunkt einschließt. Jede Stufe schließt also ihren linken Endpunkt ein und ihren rechten aus — ein Detail, das Sie in der Wertetabelle unten bestätigen können.',
          'Vergleichen Sie mit ceil(x), der Ceiling-Funktion, um das Bild zu schärfen. Wo floor an der ganzen Zahl nach oben springt, ist ceil schon gesprungen: ceil(2) = 2, aber ceil(1.9) = 2 ebenfalls, also sitzen ihre Stufen auf jedem offenen Intervall eine Einheit höher. floor(x) und ceil(x) zusammen zu zeichnen zeigt zwei Treppen, die um genau eins versetzt sind — der sichtbare Unterschied zwischen Abrunden und Aufrunden.',
        ],
      },
      {
        heading: 'Die Stufen verschieben und skalieren',
        body: [
          'Dieselben Transformationen, die glatte Graphen bewegen, bewegen auch Treppen. floor(x) + 2 zu tippen hebt jede Stufe um 2 an, und floor(x - 3) verschiebt die ganze Treppe 3 Einheiten nach rechts. Um die Stufen schmaler oder breiter zu machen, skalieren Sie innen: floor(2*x) setzt zwei Sprünge pro Einheit, während floor(x/2) jede Stufe auf Breite 2 dehnt.',
          'Sie können auch die Stufenhöhe ändern. floor(2*x)/2 erzeugt Stufen der Höhe 0.5 statt 1 — die Sprünge landen weiterhin bei Vielfachen von 0.5, nur halb so hoch. Experimentieren Sie, indem Sie Verschiebungen und Skalierungen kombinieren, bis Sie die Treppe vorhersagen können, bevor der Rechner sie zeichnet.',
          'Schieberegler machen dieses Erkunden schnell. Tippen Sie floor(x - h) + k, und der Rechner verwandelt h und k in ziehbare Schieberegler — ziehen Sie h, und die Treppe gleitet nach links und rechts; ziehen Sie k, und sie steigt oder sinkt. Zu beobachten, wie sich die Sprünge beim Ziehen bewegen, verbindet die Algebra der Transformationen sofort mit dem Bild.',
        ],
      },
      {
        heading: 'Werte mit der Tabelle prüfen',
        body: [
          'An einem Sprung kann der Graph allein Ihnen nicht sagen, welchen Endpunktwert die Funktion tatsächlich annimmt — öffnen Sie also die Wertetabelle. Eine Tabelle für floor(x) zeigt 1.99 → 1, 2 → 2, 2.01 → 2 und bestätigt, dass der Sprung bei x = 2 auf dem höheren Wert landet.',
          'Die Tabelle zeigt auch, wie sich die Funktion einseitig nahe einer Stufe verhält: Die Werte knapp links der ganzen Zahl nähern sich der unteren Stufe, während die ganze Zahl selbst und alles knapp rechts davon auf der oberen Stufe sitzt. Für stückweise Fragen wie „Was ist f(2)?" gegenüber „Wogegen strebt f nahe 2?" geben Graph plus Tabelle die vollständige Antwort.',
          'Eine Warnung: Lesen Sie einen Grenzwert an einem Sprung nie allein vom Graphen ab. Wenn x sich 2 von links nähert, strebt floor(x) gegen 1; von rechts strebt es gegen 2 — der zweiseitige Grenzwert existiert also nicht. Die Tabelle zeigt das sauber mit Zeilen bei 1.99 und 2.01, während der Graph die Lücke zeigt. Treppenfunktionen sind das klassische Beispiel dafür, warum einseitiges Verhalten wichtig ist.',
        ],
      },
    ],
    tryExpressions: ['floor(x)', 'floor(2*x)/2', 'ceil(x)'],
    keyTakeaways: [
      'floor(x) ist die Größte-Ganze-Zahl-Funktion — tippen Sie sie direkt; der Graph ist eine Treppe.',
      'Jede Stufe erstreckt sich über [n, n + 1): Sie schließt den linken Endpunkt ein, den rechten aus.',
      'Die Sprünge an ganzen Zahlen sind Unstetigkeiten — der Rechner zeichnet Brüche, keine Verbinder.',
      'floor(x) + 2 verschiebt nach oben, floor(x - 3) nach rechts, floor(2*x) macht die Stufen schmaler.',
      'Nutzen Sie die Wertetabelle, um zu bestätigen, welchen Wert die Funktion genau an einem Sprung annimmt.',
    ],
    images: [
      {
        src: '/images/learn/graph-step-functions/graph-1.png',
        alt: 'Drei Treppengraphen: floor(x) mit Einheitsstufen, floor(2*x)/2 mit halbhohen Stufen und ceil(x) mit nach rechts versetzten Stufen',
        caption:
          'Alle drei Probeausdrücke zusammen. floor(x) gibt die klassische Einheitstreppe, floor(2*x)/2 gibt halb so hohe Stufen, und ceil(x) — die Ceiling-Funktion — zeigt die spiegelbildliche Treppe, die aufrundet statt abzurunden.',
      },
      {
        src: '/images/learn/graph-step-functions/graph-2.png',
        alt: 'Der Treppengraph von y = floor(x) allein, flache Stufen, die bei jeder ganzen Zahl um 1 steigen, mit sichtbaren Brüchen an den Sprüngen',
        caption:
          'Die Größte-Ganze-Zahl-Funktion y = floor(x) allein gezeichnet. Jede waagrechte Stufe erstreckt sich über eine Einheit, und die Funktion springt bei jeder ganzen Zahl um 1 — die definierende Form einer Treppenfunktion.',
      },
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen floor(x) und ceil(x)?',
        a: 'floor(x) rundet auf die nächste ganze Zahl ab (floor(2.7) = 2), während ceil(x) aufrundet (ceil(2.1) = 3). Auf dem Graphen ist die Treppe von ceil das Spiegelbild: Ihre Stufen sitzen eine Einheit höher, da ceil(x) für jedes nicht-ganze x gleich floor(x) + 1 ist.',
      },
      {
        q: 'Warum gibt es Lücken im Graphen statt senkrechter Linien, die die Stufen verbinden?',
        a: 'Weil die Funktion am Sprung wirklich keine Werte zwischen den Stufen hat — der Graph geht von Höhe 1 knapp links von x = 2 zu Höhe 2 bei x = 2, ohne etwas dazwischen. Den Bruch ehrlich zu zeichnen zeigt die Sprungunstetigkeit; eine Verbindungslinie würde Werte vortäuschen, die es nicht gibt.',
      },
      {
        q: 'Kann ich eine eigene Treppenfunktion zeichnen, etwa einen Versandkostentarif?',
        a: 'Ja, mit dem parametrischen Trick für stückweise Funktionen: Zeichnen Sie einen parametrischen Ausdruck pro flachem Stück (x = t, y = <Preis>, mit dem t-Bereich auf das Intervall dieses Stücks gesetzt). Jedes Stück zeichnet sein eigenes waagrechtes Segment und baut den Tarif Schritt für Schritt auf.',
      },
    ],
    related: [
      '/de/learn/graph-piecewise-functions/',
      '/de/learn/what-is-a-function/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/graphing-inequalities/',
      '/de/learn/getting-started-graphing-calculator/',
      '/de/math-functions/absolute-value/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'evaluate-functions-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Eine Funktion an einem Punkt auf dem Grafikrechner auswerten',
    description:
      'Funktion an einem Punkt auf dem Grafikrechner auswerten: Wertetabelle nutzen oder den Graphen verfolgen und f(3) = ? schnell beantworten.',
    sections: [
      {
        heading: 'Kurz gesagt',
        body: [
          'Um eine Funktion an einem Punkt auszuwerten — um „f(3) = ?" zu beantworten — tippen Sie die Funktion in eine Ausdruckszeile und öffnen Sie die Wertetabelle. Finden Sie die Zeile für Ihren x-Wert und lesen Sie das zugehörige y ab: Diese Zahl ist der Wert der Funktion an diesem Punkt.',
          'Für f(x) = x² + 1 liest die Tabellenzeile für x = 3 den Wert 10, also ist f(3) = 10. Die Tabelle übernimmt das Einsetzen für Sie — exakt und sofort, ohne Rechenfehler.',
          'Einsetzen ist alles, was der Rechner tut — er ersetzt x durch 3 in x² + 1 und berechnet 9 + 1 = 10. Das zu wissen hält Sie am Steuer: Die Tabelle macht schnelles Einsetzen, keine Magie. Bei einfachen Funktionen versuchen Sie zuerst die Kopfrechnung und nutzen Sie die Tabelle zur Bestätigung; bei vertrackten wie 2.7*sin(1.3) + sqrt(5) lassen Sie die Tabelle die Arbeit machen.',
        ],
      },
      {
        heading: 'Die Wertetabelle nutzen',
        body: [
          'Die Wertetabelle listet x auf einer Seite und das berechnete f(x) auf der anderen. Tippen Sie x^2 + 1 in eine Ausdruckszeile, öffnen Sie die Tabelle und scrollen oder springen Sie zu x = 3 — die Tabelle zeigt 10. Viele Tabellen lassen Sie ein bestimmtes x direkt eingeben, was der schnellste Weg ist, wenn Sie nur einen Wert brauchen.',
          'Die Tabelle glänzt, wenn Sie mehrere Werte auf einmal brauchen: f(−2), f(−1), f(0), f(1), f(2) erscheinen als fünf ordentliche Zeilen. Genau die Daten, die Sie brauchen, um einen Graphen von Hand zu skizzieren oder eine Hausaufgabentabelle auszufüllen — berechnet, ohne einen einzigen Rechenschritt anzufassen.',
          'Die meisten Tabellen lassen Sie die Schrittweite einstellen — den Abstand zwischen aufeinanderfolgenden x-Zeilen. Ein Schritt von 1 gibt das ganzzahlige Gitter; ein Schritt von 0.5 füllt die Hälften aus. Wenn Sie jagen, wo eine Funktion null kreuzt, verkleinern Sie den Schritt um den Vorzeichenwechsel herum: Zeilen bei 1.9, 2.0, 2.1 grenzen die Kreuzung weit besser ein als Zeilen bei 1, 2, 3. Die Schrittweite ist eine Zoomsteuerung für die Tabelle.',
        ],
      },
      {
        heading: 'Den Punkt auf dem Graphen verfolgen',
        body: [
          'Wenn Sie den Wert auf der Kurve selbst sehen wollen, fahren Sie mit der Maus über den Graphen oder verfolgen Sie ihn. Während Sie sich entlang von x^2 + 1 bewegen, folgt eine Markierung der Kurve und zeigt die (x, y)-Koordinaten live an — halten Sie bei x = 3 an, und die Anzeige bestätigt (3, 10).',
          'Das Verfolgen ist besonders nützlich für Punkte zwischen den schönen ganzen Zahlen, wo die Tabelle vielleicht keine Zeile hat. Schieben Sie die Markierung zu x = 2.5 auf x^2 + 1 und lesen Sie y = 7.25 direkt ab: Der Graph gibt Ihnen Werte, die die Tabelle übersprungen hat.',
          'Das Verfolgen hat noch einen Trick: Die Markierung klebt an der Kurve, also können Sie versehentlich keinen Punkt ablesen, der nicht auf dem Graphen liegt. Auf Papierskizzen lesen Schüler Höhen oft falsch ab; die Verfolgungsanzeige (2.5, 7.25) garantiert, dass der Punkt exakt auf der Funktion liegt. Nutzen Sie sie, wann immer eine Frage nach einem Wert „aus dem Graphen" fragt.',
        ],
      },
      {
        heading: 'Exakte Werte und besondere Eingaben',
        body: [
          'Manche Eingaben verdienen exakte Antworten statt Dezimalzahlen. Tippen Sie sin(x), öffnen Sie die Tabelle und schauen Sie bei x = pi/2: Der Wert ist 1, genau das, was der Einheitskreis vorhersagt. Der Rechner kennt pi als Konstante, also kommt die saubere Antwort heraus.',
          'Achten Sie auf Definitionsbereichseinschränkungen genauso. Zeichnen Sie sqrt(x) und prüfen Sie die Tabelle bei x = −4: Es gibt keinen reellen Wert, weil die Quadratwurzel einer negativen Zahl nicht reell ist. Der leere oder fehlerhafte Tabelleneintrag sagt Ihnen, dass −4 außerhalb des Definitionsbereichs der Funktion liegt — eine Tatsache, die es wert ist, festzuhalten, bevor Sie annehmen, dass jedes x eine Antwort hat.',
          'Auch Brüche funktionieren als Eingaben. Werten Sie sin(x) bei x = pi/6 in der Tabelle aus, und Sie erhalten 0.5 — den exakten Wert aus dem Einheitskreis, ohne Dezimalstaub. Weil pi als echte Konstante gespeichert ist statt als 3.14159, kommen Auswertungen bei besonderen Winkeln sauber heraus. Das macht die Tabelle zu einem legitimen Werkzeug zum Prüfen von Trigonometrie-Hausaufgaben, nicht nur zu Dezimalnäherungen.',
        ],
      },
      {
        heading: 'Warum das wichtig ist: Funktionsschreibweise',
        body: [
          'Jede „f(3) = ?"-Frage ist dieselbe Idee in Funktionsschreibweise: Die 3 geht in die Regel hinein, die Ausgabe kommt heraus. Das Auswerten auf dem Rechner verstärkt das — die Ausdruckszeile enthält die Regel f, und die Tabelle oder das Verfolgen füttert sie mit Eingaben.',
          'Das ist die Fähigkeit unter größeren Themen: zu prüfen, ob ein Punkt auf einem Graphen liegt (gibt die Tabelle bei x = 3 y = 10?), Kandidatenlösungen von Gleichungen zu testen und die geordneten Paare (3, 10) zu bilden, die Punkte auf einer handgezeichneten Skizze werden. Meistern Sie das Auswerten, und der Rest der Funktionsarbeit wird leichter.',
          'Das Auswerten ist auch der Motor im Gleichungslösen. Um zu prüfen, ob x = 2 die Gleichung x² − 3x + 2 = 0 löst, werten Sie x^2 - 3*x + 2 bei x = 2 aus: Die Tabelle liest 0, also ist 2 als Lösung bestätigt. Jeder „Setzen Sie es wieder ein"-Schritt, den Ihr Lehrer verlangt, ist eine Auswertung — und jetzt haben Sie eine schnelle, verlässliche Art, sie zu tun.',
        ],
      },
    ],
    tryExpressions: ['x^2 + 1', 'sin(x)', 'sqrt(x)'],
    keyTakeaways: [
      'Tippen Sie die Funktion, öffnen Sie die Wertetabelle und lesen Sie f(x) bei Ihrem x ab.',
      'Geben Sie ein bestimmtes x direkt in der Tabelle ein für die schnellste Einzelwert-Abfrage.',
      'Verfolgen Sie den Graphen oder fahren Sie darüber, um Werte zwischen Tabellenzeilen abzulesen.',
      'Konstanten wie pi funktionieren in der Tabelle — sin(pi/2) ergibt exakt 1.',
      'Ein leerer oder fehlerhafter Tabelleneintrag bedeutet, dass das x außerhalb des Definitionsbereichs der Funktion liegt.',
    ],
    images: [
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-1.png',
        alt: 'Drei Kurven zusammen gezeichnet: die Parabel x^2 + 1, die Welle sin(x) und die Quadratwurzelkurve sqrt(x), die im Ursprung beginnt',
        caption:
          'Alle drei Probeausdrücke zusammen gezeichnet: die Parabel x² + 1, die Sinuswelle sin(x) und die Halbkurve von sqrt(x), die im Ursprung beginnt. Öffnen Sie die Tabelle mit einer dieser gezeichneten Funktionen, um sie bei beliebigem x auszuwerten.',
      },
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-2.png',
        alt: 'Die Parabel y = x^2 + 1 allein, eine U-Form mit ihrem tiefsten Punkt bei (0, 1)',
        caption:
          'Die Parabel y = x² + 1 allein gezeichnet. Ihre Tabelle liest f(3) = 10 — finden Sie die Zeile x = 3, und die y-Spalte gibt den ausgewerteten Wert direkt.',
      },
    ],
    faqs: [
      {
        q: 'Wie werte ich f(3) aus, wenn meine Funktion Funktionsschreibweise nutzt?',
        a: 'Der Rechner braucht den f(x) = -Teil nicht — tippen Sie einfach die Regel, x^2 + 1, in eine Ausdruckszeile. Dann gibt Ihnen die Wertetabelle oder die Verfolgungsanzeige f(3) bei x = 3.',
      },
      {
        q: 'Was, wenn der x-Wert, den ich brauche, nicht in der Tabelle steht?',
        a: 'Geben Sie ihn direkt ein, wenn Ihre Tabelle eigene x-Werte erlaubt, oder verfolgen Sie den Graphen: Fahren Sie mit der Markierung zu Ihrem x und lesen Sie die live (x, y)-Anzeige ab. Das Verfolgen funktioniert für jedes x im sichtbaren Fenster, einschließlich Dezimalzahlen, die die Tabelle übersprungen hat.',
      },
      {
        q: 'Kann der Rechner exakte Antworten wie √2 statt 1.414 zeigen?',
        a: 'Tabelle und Verfolgung geben Dezimalwerte. Für exakte Formen wie sin(pi/2) = 1 nutzt die Eingabe die exakte Konstante pi und das Ergebnis ist der saubere Wert; für irrationale Ausgaben wie sqrt(2) erhalten Sie die Dezimalnäherung.',
      },
    ],
    related: [
      '/de/learn/what-is-a-function/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/getting-started-graphing-calculator/',
      '/de/learn/solve-quadratic-equations/',
      '/de/learn/find-roots-and-zeros/',
      '/de/math-functions/cubic/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'estimate-limits-with-table',
    reviewedOn: '2026-11-28',
    title: 'Grenzwerte mit einem Grafikrechner schätzen (Tabellenmethode)',
    description:
      'Grenzwerte mit der Wertetabelle schätzen: x-Werte von beiden Seiten nehmen, drei Beispiele durcharbeiten und Grenzen der Methode lernen.',
    sections: [
      {
        heading: 'Kurz gesagt: Bauen Sie eine Tabelle auf beiden Seiten',
        body: [
          'Ein Grenzwert fragt, welchem Wert sich eine Funktion nähert, wenn x sich einer Zahl nähert — und ein Grafikrechner schätzt ihn, indem er die Funktion an x-Werten auswertet, die dieser Zahl von links und rechts immer näher kommen. Wenn sich die Ausgaben von beiden Seiten demselben Wert nähern, ist diese Zahl Ihre Schätzung des Grenzwerts.',
          'Das Werkzeug dafür ist die Wertetabelle: Statt vom Graphen zu raten, lesen Sie echte berechnete Zahlen ab. Öffnen Sie den Analysebereich, wählen Sie die Wertetabelle und geben Sie x-Werte wie 0.9, 0.99, 0.999 links von x = 1 und 1.001, 1.01, 1.1 rechts davon ein. Wenn die y-Werte von beiden Richtungen gegen denselben Wert laufen, haben Sie eine verlässliche Schätzung — aber eine Schätzung, keinen Beweis, wie Abschnitt 4 erklärt.',
        ],
      },
      {
        heading: 'Schritt für Schritt: Das klassische Beispiel (x^2 − 1)/(x − 1)',
        body: [
          'Tippen Sie (x^2-1)/(x-1) als kartesischen Ausdruck. Versuchen Sie, ihn bei x = 1 auszuwerten, und der Rechner verweigert es — Division durch null ist dort undefiniert, also hat die Funktion ein Loch bei x = 1. Aber der Grenzwert fragt, wogegen die Funktion nahe x = 1 strebt, nicht was sie bei x = 1 ist — zwei verschiedene Fragen.',
          'Öffnen Sie die Wertetabelle und geben Sie 0.9, 0.99, 0.999, dann 1.001, 1.01, 1.1 ein. Die Ausgaben lesen 1.9, 1.99, 1.999, 2.001, 2.01, 2.1 — sie nähern sich von beiden Seiten 2 an. Die Algebra bestätigt es: Für x ≠ 1 vereinfacht sich der Ausdruck zu x + 1. Der Grenzwert, wenn x gegen 1 geht, ist also 2, auch wenn die Funktion selbst dort undefiniert ist. Das ist der ganze Sinn von Grenzwerten: Verhalten nahe einem Punkt, unabhängig vom Verhalten am Punkt.',
          'Ein zweiter Klassiker gehört in Ihren Werkzeugkasten: sin(x)/x, wenn x gegen 0 geht. Die Funktion ist bei 0 undefiniert, aber die Tabelle bei 0.1, 0.01, 0.001 liest 0.9983, 0.99998, 0.9999998 — sie nähert sich 1 an. Dieser Grenzwert ist berühmt, weil keine Algebra ihn vereinfacht; die Tabelle ist wirklich, wie die meisten Schüler ihm zuerst begegnen, und der Graph bestätigt den glatten Gipfel bei (0, 1).',
        ],
      },
      {
        heading: 'Warum beide Seiten wichtig sind',
        body: [
          'Ein zweiseitiger Grenzwert existiert nur, wenn die Annäherung von links und rechts übereinstimmt. Zeichnen Sie abs(x)/x und bauen Sie eine Tabelle um x = 0: Von rechts (0.1, 0.01, 0.001) ist jede Ausgabe 1, und von links (−0.1, −0.01, −0.001) ist jede Ausgabe −1. Die beiden Seiten weigern sich, übereinzustimmen — der Grenzwert, wenn x gegen 0 geht, existiert also nicht.',
          'Das ist der Schritt, den Anfänger überspringen: eine Seite abzulesen und den Sieg zu verkünden. Nehmen Sie immer beide Seiten. In unserem Rechner lässt die Tabelle Sie x-Werte frei mischen — setzen Sie also Werte von links und rechts in dieselbe Tabelle und beobachten Sie, ob die Ausgaben zu einer gemeinsamen Zahl marschieren oder sich in zwei Lager spalten. Eine Spaltung bedeutet, dass es keinen zweiseitigen Grenzwert gibt — und das ist eine echte Antwort, kein Versagen der Methode.',
          'Einseitige Grenzwerte verdienen dieselbe Sorgfalt. Manchmal fragt ein Problem gezielt nach dem Grenzwert von rechts (geschrieben mit einem kleinen +-Hochzeichen) oder von links — zum Beispiel ist der rechtsseitige Grenzwert von abs(x)/x bei 0 gleich 1, während der linksseitige −1 ist. In der Tabelle heißt das einfach, nur die Werte auf der verlangten Seite abzulesen. Zweiseitige Grenzwerte brauchen beide einseitigen Grenzwerte, und sie müssen übereinstimmen; wenn ein Lehrbuch nach einem einseitigen Grenzwert fragt, ist die halbe Tabelle die ganze Antwort.',
        ],
      },
      {
        heading: 'Was eine Tabelle nicht beweisen kann',
        body: [
          'Ein Rechner wertet endlich viele Punkte aus; ein Grenzwert ist eine Behauptung über unendlich viele. Für 1/x nahe x = 0 zeigt die Tabelle Ausgaben wie 10, 100, 1000 rechts und −10, −100, −1000 links — die Funktion explodiert in entgegengesetzte Richtungen, also gibt es keinen endlichen Grenzwert. Die Tabelle legt das stark nahe, aber die Schlussfolgerung, dass sie ohne Grenze wächst, ist Ihr mathematisches Urteil, nicht etwas, das die Tabelle bewiesen hätte.',
          'Schlimmer noch: Tabellen können bei oszillierenden Funktionen wie sin(1/x) nahe 0 irreführen, die für immer zwischen −1 und 1 hin- und herschwingt — ein paar abgetastete Punkte könnten zufällig ein Muster vortäuschen, das es nicht gibt. Behandeln Sie die Tabelle als Beweisstück, kombinieren Sie sie mit dem Graphen und reservieren Sie das Wort „beweisen" für die Algebra: Der Rechner schätzt, und Sie schließen.',
        ],
      },
      {
        heading: 'Die Tabelle mit dem Graphen kombinieren',
        body: [
          'Der stärkste Ablauf nutzt beide Ansichten. Zeichnen Sie (x^2-1)/(x-1) neben die waagrechte Gerade y = 2 (probieren Sie die Ausdrücke unten aus): Die Kurve schmiegt sich überall an die Gerade, außer am Loch bei x = 1, das der Graph aufdeckt und die Tabelle allein verbirgt. Währenddessen zeigt sin(x)/x in beiden Ansichten einen glatten Gipfel von 1 bei x = 0 und bestätigt die Tabelle numerisch.',
          'Eine praktische Gewohnheit: Wann immer eine Tabelle einen Grenzwert nahelegt, zoomen Sie den Graphen um diesen Punkt herum und prüfen Sie, ob das Bild übereinstimmt — keine versteckte Asymptote, keine Oszillation, kein gespaltenes Verhalten. Wenn beide Ansichten dieselbe Geschichte erzählen, ist Ihre Schätzung so solide, wie numerische Beweise nur sein können. Für die Asymptotenseite dieser Geschichte lesen Sie den Artikel über Asymptoten.',
          'Ein praktischer Tipp: Wählen Sie Ihre x-Werte geometrisch, nicht arithmetisch. Werte wie 0.9, 0.99, 0.999 nähern sich dem Ziel mit jedem Schritt zehnmal schneller an, sodass drei Einträge den Trend zeigen, den zehn gleichmäßig verteilte Werte verwischen würden. Wenn sich die Ausgaben auf die Dezimalstellen stabilisieren, die Sie brauchen, hören Sie auf — mehr Stellen kosten Zeit, ohne Erkenntnis zu bringen. Und wenn ein Grenzwert die Unendlichkeit selbst betrifft, etwa 1/x, wenn x groß wird, funktioniert dieselbe Methode umgekehrt: Tabellieren Sie x = 10, 100, 1000 und beobachten Sie, wie sich die Ausgaben 0.1, 0.01, 0.001 gegen 0 einpendeln.',
        ],
      },
    ],
    tryExpressions: ['(x^2-1)/(x-1)', '2', 'sin(x)/x'],
    keyTakeaways: [
      'Ein Grenzwert wird geschätzt, indem man die Funktion an x-Werten auswertet, die sich dem Ziel von links und rechts nähern.',
      'Für (x^2-1)/(x-1) laufen die Tabellenwerte 1.9, 1.99, 1.999, … und 2.001, 2.01, 2.1, … gegen 2 — der Grenzwert bei x = 1.',
      'Ein zweiseitiger Grenzwert existiert nur, wenn beide Seiten übereinstimmen; abs(x)/x nähert sich von rechts 1 und von links −1, also existiert sein Grenzwert bei 0 nicht.',
      'Tabellen legen nahe, beweisen aber nie: 1/x explodiert nahe 0 und sin(1/x) oszilliert für immer — Fälle, in denen Abtasten allein irreführen kann.',
      'Prüfen Sie die Tabelle immer gegen den Graphen — die Tabelle gibt Genauigkeit, der Graph zeigt Löcher, Asymptoten und Oszillation.',
    ],
    images: [
      {
        src: '/images/learn/estimate-limits-with-table/graph-1.png',
        alt: 'Graph von (x^2-1)/(x-1) mit der Geraden y = 2 und sin(x)/x, der zeigt, wie sich beide Funktionen ihren Grenzwerten nähern',
        caption:
          'Die Ausdrücke (x^2-1)/(x-1), y = 2 und sin(x)/x zusammen gezeichnet. Beachten Sie, wie sich die erste Kurve an y = 2 schmiegt, außer am Loch bei x = 1, und wie sin(x)/x bei (0, 1) seinen Gipfel hat.',
      },
      {
        src: '/images/learn/estimate-limits-with-table/graph-2.png',
        alt: 'Graph von (x^2-1)/(x-1) allein, eine geradenähnliche Kurve mit einem Loch bei x = 1',
        caption:
          'Die Funktion (x^2-1)/(x-1) allein. Die Kurve folgt überall y = x + 1, außer am Loch bei (1, 2), das die Tabellenmethode numerisch aufdeckt.',
      },
    ],
    faqs: [
      {
        q: 'Kann eine Funktion einen Grenzwert an einem Punkt haben, an dem sie undefiniert ist?',
        a: 'Ja — der Grenzwert beschreibt das Verhalten nahe dem Punkt, nicht an ihm. (x^2-1)/(x-1) ist bei x = 1 undefiniert, doch ihr Grenzwert dort ist 2, weil sich die nahen Werte auf beiden Seiten alle 2 nähern.',
      },
      {
        q: 'Wie viele Tabellenwerte reichen aus?',
        a: 'Es gibt keine magische Zahl. Nehmen Sie mehrere auf jeder Seite, jeden etwa zehnmal näher als den letzten (0.9, 0.99, 0.999, …), und hören Sie auf, wenn sich die Ausgaben auf die Genauigkeit stabilisieren, die Sie brauchen. Wenn sie sich nie stabilisieren, ist das selbst eine Information.',
      },
      {
        q: 'Warum lese ich den Grenzwert nicht einfach vom Graphen ab?',
        a: 'Das können Sie — und Sie sollten es zur Prüfung tun. Aber Graphen haben eine begrenzte Pixelauflösung, während eine Tabelle exakte berechnete Werte wie 1.999 gegenüber 2.001 gibt. Die Tabelle ist das genauere Instrument; der Graph ist die bessere Übersicht.',
      },
    ],
    related: [
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/asymptotes-explained/',
      '/de/learn/holes-in-rational-functions/',
      '/de/learn/evaluate-functions-at-a-point/',
      '/de/math-functions/reciprocal/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'line-of-best-fit',
    reviewedOn: '2026-11-28',
    title: 'Die Ausgleichsgerade auf dem Grafikrechner finden',
    description:
      'Keine Regressions-Taste hier: Daten als Punkte zeichnen, y = m*x + b hinzufügen und die Schieberegler ziehen, bis die Gerade passt.',
    sections: [
      {
        heading: 'Kurz gesagt — und eine ehrliche Einschränkung',
        body: [
          'Eine Ausgleichsgerade ist die Gerade, die den Trend in einer Punktwolke am besten zusammenfasst. Auf manchen Rechnern berechnen Sie sie mit einem Regressionsbefehl (STAT, dann CALC, dann LinReg); unser Rechner hat kein Statistik- oder Regressionsmodul, also kann er diese Gerade nicht für Sie berechnen. Was er kann, ist besser zum Lernen: Sie zeichnen Ihre Daten als Punkte, fügen den Ausdruck m*x + b hinzu und ziehen die Schieberegler für m und b, bis die Gerade mit dem Auge durch die Mitte der Punkte läuft.',
          'Das Ergebnis ist eine angepasste Gerade, nicht die Kleinste-Quadrate-Gerade — Anpassen mit dem Auge ist eine Schätzung, und zwei Personen können bei leicht verschiedenen Geraden landen. Genau darum geht es: Sie sehen, was „am besten" bedeutet (die Gerade, die die Punkte über und unter ihr ausgleicht), statt einer Blackbox-Zahl zu vertrauen. Bei Daten, die ungefähr linear sind, landen die Gerade mit dem Auge und die echte Regressionsgerade meist nahe beieinander.',
        ],
      },
      {
        heading: 'Was „beste Anpassung" wirklich bedeutet',
        body: [
          'Die formale Definition: Die Ausgleichsgerade, oder Kleinste-Quadrate-Gerade, ist die Gerade, die die Summe der quadrierten senkrechten Abstände — der Residuen — zwischen Gerade und Datenpunkten minimiert. Quadrieren bestraft große Fehler stärker als kleine, also folgt die Gerade dem Gesamttrend, statt einem einzelnen Ausreißer hinterherzujagen.',
          'Sie brauchen die Formel nicht, um die Idee zu nutzen. Eine gute Anpassung bedeutet, dass die Punkte gleichmäßig über und unter der Geraden streuen, ohne dass eine offensichtliche Kurve übrig bleibt. Wenn die Punkte eine Kurve bilden, passt keine Gerade gut — und das ist Ihr Hinweis, dass ein lineares Modell das falsche Modell ist, etwas, das eine Regressionstaste Ihnen nie sagen würde.',
          'Die beiden Zahlen, die Sie an den Schiebereglern ablesen, haben einfache Bedeutungen. Die Steigung m ist die vorhergesagte Änderung von y für jede Erhöhung von x um eine Einheit — im Lernbeispiel etwa 6.5 Testpunkte pro Lernstunde. Der Achsenabschnitt b ist das vorhergesagte y, wenn x = 0 ist, was nur sinnvoll ist, wenn x = 0 nahe Ihren Daten liegt; Punktzahlen für null Lernstunden aus dieser Geraden vorherzusagen ist Extrapolation, und Extrapolation ist, wo lineare Modelle am häufigsten danebenliegen.',
        ],
      },
      {
        heading: 'Der Ablauf anderer Rechner (Hintergrundwissen)',
        body: [
          'Auf einem TI-Rechner ist der klassische Ablauf: Geben Sie Ihre Daten als zwei Listen unter STAT EDIT ein, öffnen Sie STAT CALC, wählen Sie LinReg(ax+b) und lesen Sie Steigung a, Achsenabschnitt b und Korrelationskoeffizient r ab. Es lohnt sich zu wissen, dass es das gibt, weil Lehrbücher und Prüfungen es oft voraussetzen — und der Vergleich hilft Ihnen zu verstehen, was unser Schieberegler-Ablauf ersetzt.',
          'Aber beachten Sie, was die Taste verbirgt: Die Maschine wählt die Gerade, und Schüler schreiben die Zahlen ab, ohne zu fragen, ob eine Gerade überhaupt angemessen war. Unser Schieberegler-Ablauf lässt dieses Urteil bei Ihnen — Sie entscheiden, ob die Anpassung richtig aussieht, Sie lesen m und b an den Schiebereglern ab, und Sie sehen sofort, wenn die Daten sich weigern, gerade zu sein.',
        ],
      },
      {
        heading: 'Mit dem Auge anpassen in unserem Rechner, Schritt für Schritt',
        body: [
          'Geben Sie zuerst Ihre Daten als Punktausdrücke ein — einen Punktausdruck pro (x, y)-Paar. Nehmen Sie fünf Schüler mit Lernstunden und Testergebnissen: (1, 52), (2, 58), (3, 65), (4, 71), (5, 78). Die Punkte erscheinen als Streudiagramm. Fügen Sie dann den kartesischen Ausdruck m*x + b hinzu: Weil m und b freie Buchstaben sind, werden sie automatisch zu Schiebereglern, die Sie ziehen können.',
          'Ziehen Sie m, um die Steilheit einzustellen, und b, um die Höhe einzustellen, bis die Gerade durch die Mitte der Wolke läuft, mit etwa so vielen Punkten darüber wie darunter und ohne systematische Kurve, die übrig bleibt. Lesen Sie die endgültigen m- und b-Werte an den Schiebereglern ab — das sind Ihre angepasste Steigung und Ihr Achsenabschnitt. Für die Lernstunden-Daten oben landet eine sorgfältige Anpassung mit dem Auge nahe m = 6.5 und b = 45: Jede zusätzliche Lernstunde sagt etwa 6.5 zusätzliche Punkte voraus, ausgehend von einer Basis nahe 45.',
          'Zwei praktische Tipps. Erstens: Beginnen Sie mit den Schiebereglern bei m = 1 und b = 0 und passen Sie zuerst m an, dann b: Stellen Sie die Neigung richtig ein, heben oder senken Sie dann die Gerade an ihren Platz. Zweitens: Stellen Sie das Fenster auf Ihre Daten ein, bevor Sie anpassen — wenn die Punkte in eine Ecke gequetscht sind, sieht jede Gerade gleich aus. Ein gutes Fenster zeigt die volle Wolke mit etwas Rand, was das Urteil mit dem Auge dramatisch einfacher macht.',
        ],
      },
      {
        heading: 'Die Anpassung mit Residuen beurteilen',
        body: [
          'Öffnen Sie nach dem Anpassen die Wertetabelle für Ihre Gerade bei den Daten-x-Werten und vergleichen Sie jedes vorhergesagte y mit dem gemessenen y. Die Differenzen — gemessen minus vorhergesagt — sind die Residuen. Gute Residuen sind klein und zeigen kein Muster: plus, minus, plus, minus ohne besondere Reihenfolge.',
          'Eine konkrete Residuenprüfung an den Lerndaten: Mit m = 6.5 und b = 45 sind die Vorhersagen bei x = 1, 2, 3, 4, 5 gleich 51.5, 58, 64.5, 71, 77.5, gegenüber gemessenen 52, 58, 65, 71, 78 — Residuen 0.5, 0, 0.5, 0, 0.5. Sie sind winzig und zeigen kein Muster — genau das, wie eine vertrauenswürdige lineare Anpassung aussieht. Wenn Ihre Residuen zehnmal größer sind oder in einer klaren Reihenfolge marschieren, passen Sie die Schieberegler weiter an.',
          'Wenn die Residuen negativ beginnen, positiv werden und dann wieder negativ, krümmen sich die Daten und eine Gerade ist das falsche Modell — versuchen Sie stattdessen eine quadratische Funktion. Diese Residuenprüfung ist dieselbe Diagnose, die professionelle Statistiker nutzen, und sie funktioniert bei einer Anpassung mit dem Auge genauso gut. Denken Sie an die Einschränkung: Ihre Gerade ist eine visuelle Schätzung, also melden Sie sie als Näherung (etwa 6.5 Punkte pro Stunde), nicht als berechnete Statistik.',
        ],
      },
    ],
    tryExpressions: ['m*x + b', '2*x + 1'],
    keyTakeaways: [
      'Unser Rechner hat keinen Regressionsbefehl; der ehrliche Ablauf ist, die Punkte zu zeichnen, y = m*x + b hinzuzufügen und die Schieberegler für m und b zu ziehen, bis die Gerade mit dem Auge passt.',
      'Die Ausgleichsgerade (kleinste Quadrate) minimiert die Summe der quadrierten senkrechten Abstände — der Residuen — zwischen Gerade und Punkten.',
      'Eine gute Anpassung hat Punkte, die gleichmäßig über und unter der Geraden streuen; m ist die vorhergesagte Änderung von y pro Einheit x, und b ist das vorhergesagte y, wenn x = 0 ist.',
      'Prüfen Sie Residuen — gemessen minus vorhergesagt — in der Wertetabelle; ein Muster in den Residuen bedeutet, dass eine Gerade das falsche Modell ist.',
      'Anpassungen mit dem Auge sind Schätzungen: Melden Sie sie als Näherungen und nutzen Sie richtige Statistik-Software, wenn Genauigkeit wichtig ist.',
    ],
    images: [
      {
        src: '/images/learn/line-of-best-fit/graph-1.png',
        alt: 'Streudiagramm von Datenpunkten mit einer angepassten Geraden y = m*x + b, die durch die Mitte der Punkte läuft',
        caption:
          'Datenpunkte mit der angepassten Geraden y = m*x + b gezeichnet. Ziehen Sie die Schieberegler für m und b, bis die Gerade durch die Mitte der Wolke läuft und Punkte über und unter ihr ausgleicht.',
      },
      {
        src: '/images/learn/line-of-best-fit/graph-2.png',
        alt: 'Die Gerade y = m*x + b allein gezeigt mit ihren Schiebereglern für Steigung und Achsenabschnitt',
        caption:
          'Die Schieberegler-Gerade y = m*x + b allein. m anzupassen ändert die Steilheit und b die Höhe — die beiden Steuerungen jeder linearen Anpassung.',
      },
    ],
    faqs: [
      {
        q: 'Warum berechnet der Rechner die Regressionsgerade nicht einfach?',
        a: 'Unser Rechner ist ein Zeichentool, kein Statistikpaket — er hat kein LinReg- oder Listenstatistik-Modul. Der Schieberegler-Ablauf ersetzt die Taste durch Urteil: Sie passen die Gerade mit dem Auge an, was lehrt, was „beste Anpassung" bedeutet, statt es zu verbergen.',
      },
      {
        q: 'Ist Anpassen mit dem Auge genau genug?',
        a: 'Bei ungefähr linearen Daten landet eine sorgfältige Anpassung mit dem Auge meist nahe der Kleinste-Quadrate-Geraden — nahe genug für Hausaufgabenschätzungen und um zu entscheiden, ob ein lineares Modell sinnvoll ist. Für veröffentlichte Analysen nutzen Sie richtige Statistik-Software und melden Sie die Methode.',
      },
      {
        q: 'Was, wenn die Punkte eine Kurve bilden?',
        a: 'Dann passt keine Gerade gut, und die Residuen zeigen ein Muster — zum Beispiel negativ, dann positiv, dann wieder negativ. Dieses Muster sagt Ihnen, ein gekrümmtes Modell wie eine quadratische Funktion zu versuchen; zwingen Sie keine Gerade durch gekrümmte Daten.',
      },
    ],
    related: [
      '/de/learn/estimate-limits-with-table/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/evaluate-functions-at-a-point/',
      '/de/learn/function-transformations/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'amplitude-period-phase-shift',
    reviewedOn: '2026-11-28',
    title: 'Amplitude, Periode und Phasenverschiebung: Sinus- und Kosinus-Transformationen zeichnen',
    description:
      'A*sin(B*(x − C)) + D tippen und vier Schieberegler ziehen, um Amplitude, Periode, Phasen- und senkrechte Verschiebung live zu erleben.',
    sections: [
      {
        heading: 'Kurz gesagt: Ein Ausdruck, vier Schieberegler',
        body: [
          'Tippen Sie A*sin(B*(x - C)) + D als kartesischen Ausdruck. Weil A, B, C und D freie Buchstaben sind, wird jeder automatisch zu einem Schieberegler, den Sie ziehen können — und jeder Schieberegler steuert genau ein Merkmal der Welle: A die Höhe, B die Frequenz, C die waagrechte Position, D die senkrechte Position. Ziehen Sie einen nach dem anderen und beobachten Sie, was sich ändert; dieses eine Experiment lehrt mehr als jede Definition.',
          'Die vier Zahlen haben Standardnamen: Die Amplitude ist |A| (die halbe Gesamthöhe der Welle), die Periode ist 2*π/|B| (die Länge eines vollen Zyklus), die Phasenverschiebung ist C (wie weit die Welle nach links oder rechts rutscht), und D ist die senkrechte Verschiebung (die Mittellinie, um die die Welle schwingt). Alles unten ist nur das Auspacken dieser vier Fakten.',
        ],
      },
      {
        heading: 'Amplitude und senkrechte Verschiebung: A und D',
        body: [
          'Die Amplitude |A| misst, wie weit die Welle über und unter ihrer Mittellinie schwingt. Mit D = 0 erreicht der Graph von 2*sin(x) y = 2 und y = −2 — doppelt so hoch wie sin(x). Ein negatives A, wie −2*sin(x), dreht die Welle auf den Kopf; die Amplitude ist weiterhin |−2| = 2, weil Amplitude ein Abstand ist und nie negativ.',
          'D schiebt die ganze Welle nach oben oder unten: Die Mittellinie bewegt sich von y = 0 zu y = D, und die Welle schwingt zwischen D − |A| und D + |A|. Also schwingt 2*sin(x) + 1 zwischen −1 und 3. Ziehen Sie den D-Schieberegler und beachten Sie, dass sich die Form nie ändert — senkrechte Verschiebung ist reine Translation, unabhängig von allem anderen.',
          'Lesen Sie eine aus dem Stegreif ab: Für y = 3*sin(x) − 2 ist die Amplitude 3, die Mittellinie y = −2, und die Welle schwingt zwischen −5 und 1. Geben Sie sie ein, ziehen Sie dann A von 3 auf 1 herunter und beobachten Sie, wie das Band zur Mittellinie hin schrumpft — die Mittellinie selbst bewegt sich nie, weil A und D unabhängige Steuerungen sind. Diese Unabhängigkeit ist der ganze Grund, warum sich die Vier-Parameter-Form zu lernen lohnt: Jeder Schieberegler macht genau eine Aufgabe.',
        ],
      },
      {
        heading: 'Periode: B staucht und streckt',
        body: [
          'Die Periode von sin(x) ist 2π — eine volle Welle alle 2π Einheiten. Die Eingabe mit B zu multiplizieren staucht (|B| > 1) oder streckt (|B| < 1) die Welle waagrecht, und die neue Periode ist 2*π/|B|. Für 2*sin(3*x) ist die Periode 2π/3, also passen drei volle Wellen in den Raum, wo früher eine war.',
          'Beobachten Sie den B-Schieberegler: Wenn B wächst, drängen sich mehr Wellen in dasselbe Fenster, während die Höhe nie ändert. Ein negatives B, wie sin(−x), spiegelt die Welle links-rechts — was für Sinus gleich −sin(x) ist — und die Periodenformel nutzt |B|, weil eine Periode, wie eine Amplitude, immer positiv ist.',
          'Eine häufige Verwechslung: B ist nicht ganz die Anzahl der Wellen pro 2π Einheiten — die genaue Aussage ist, dass genau |B| volle Zyklen in jedes 2π-breite Fenster passen. Für B = 3 besetzen drei Wellen 0 bis 2π; für B = 0.5 erstreckt sich eine einzige Welle über 0 bis 4π. Wenn Sie eine Welle wollen, die genau 5 Zyklen zwischen 0 und 2π vollendet, setzen Sie B = 5 — und die Periodenformel 2π/5 bestätigt, dass jeder Zyklus 2π/5 breit ist.',
        ],
      },
      {
        heading: 'Phasenverschiebung: C schiebt die Welle seitwärts',
        body: [
          'Der Ausdruck sin(B*(x − C)) verschiebt die Welle waagrecht um C: Ein positives C bewegt sie nach rechts, ein negatives C nach links. Das ist dieselbe Umkehrung innerhalb der Klammern wie bei allgemeinen Funktionstransformationen — was wie Subtraktion aussieht, bewegt den Graphen nach rechts. In 2*sin(3*(x − π/4)) + 1 ist die Phasenverschiebung π/4 nach rechts.',
          'Alles zusammen an diesem Beispiel: Amplitude 2, Periode 2π/3, Phasenverschiebung π/4 nach rechts, Mittellinie y = 1, also schwingt die Welle zwischen −1 und 3. Lesen Sie jeden transformierten Sinus so — A, B, C, D der Reihe nach — und Sie können ihn skizzieren, ohne den Rechner anzufassen.',
          'Passen Sie bei der faktorisierten Form auf: Die Phasenverschiebung ist nur dann C, wenn der Ausdruck als B*(x − C) geschrieben ist. In 2*sin(3*x − π/4) ist die Verschiebung nicht π/4 — klammern Sie zuerst die 3 aus, um 2*sin(3*(x − π/12)) zu erhalten, was eine Verschiebung um π/12 nach rechts zeigt. Das ist der häufigste Algebrafehler bei Phasenverschiebungen, und die Schieberegler-Form A*sin(B*(x - C)) + D existiert genau, um Sie in der sicheren faktorisierten Form zu halten.',
        ],
      },
      {
        heading: 'Kosinus folgt denselben Regeln',
        body: [
          'Alles oben gilt auch für Kosinus: A*cos(B*(x − C)) + D hat Amplitude |A|, Periode 2π/|B|, Phasenverschiebung C und Mittellinie y = D. Der einzige Unterschied ist die Ausgangsform — Kosinus beginnt an seinem Maximum, während Sinus an seiner Mittellinie steigend beginnt.',
          'Tatsächlich verwandelt eine Phasenverschiebung das eine ins andere: cos(x) = sin(x + π/2). Wenn Ihre Daten an einem Gipfel beginnen, greifen Sie zu Kosinus; wenn sie mitten im Anstieg beginnen, greifen Sie zu Sinus — und stimmen Sie dann A, B, C, D genau gleich ab. Vergleichen Sie Ihre transformierte Welle mit dem Eltern-sinus(x) anhand der Ausdrücke unten, um jeden Parametereffekt für sich zu sehen.',
          'Sie können auch rückwärts arbeiten: Messen Sie bei einer gezeichneten Welle die Parameter. Die Mittellinie D liegt auf halbem Weg zwischen Maximum und Minimum; die Amplitude A ist der Abstand von der Mittellinie zu einem der Extreme; die Periode ist der waagrechte Abstand zwischen zwei benachbarten Gipfeln, was B = 2π/Periode ergibt; und die Phasenverschiebung ist, wie weit der erste Gipfel von der Stelle entfernt sitzt, an der sin(x) seinen Gipfel hat. Nutzen Sie die Min- und Max-Marker des Analysebereichs, um die Extreme genau abzulesen, und Sie können die ganze Formel aus dem Bild rekonstruieren.',
        ],
      },
    ],
    tryExpressions: ['A*sin(B*(x - C)) + D', 'sin(x)'],
    keyTakeaways: [
      'y = A*sin(B*(x − C)) + D legt jedes Wellenmerkmal auf seinen eigenen Schieberegler: A Amplitude, B Frequenz, C Phasenverschiebung, D senkrechte Verschiebung.',
      'Amplitude = |A|, die halbe Höhe von Gipfel zu Tal; Periode = 2π/|B|, die Länge eines vollen Zyklus.',
      'Positives C verschiebt die Welle nach rechts und negatives C nach links; D bewegt die Mittellinie zu y = D, also erstreckt sich die Welle von D − |A| bis D + |A|.',
      'Kosinus folgt identischen Regeln — cos(x) = sin(x + π/2), also verwandelt eine Phasenverschiebung das eine ins andere.',
      'Lesen Sie jeden transformierten Sinus in der Reihenfolge A, B, C, D, um Amplitude, Periode, Verschiebung und Mittellinie ohne Rechner zu skizzieren.',
    ],
    images: [
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-1.png',
        alt: 'Die transformierte Welle A*sin(B*(x - C)) + D gezeichnet mit der Elternfunktion sin(x) zum Vergleich',
        caption:
          'A*sin(B*(x - C)) + D neben sin(x). Ziehen Sie die Schieberegler für A, B, C, D einen nach dem anderen, um den Effekt von Amplitude, Periode, Phasenverschiebung und senkrechter Verschiebung für sich zu sehen.',
      },
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-2.png',
        alt: 'Der Ausdruck A*sin(B*(x - C)) + D allein gezeichnet als transformierte Sinuswelle',
        caption:
          'A*sin(B*(x - C)) + D allein. Amplitude |A| setzt die Höhe, 2π/|B| setzt die Periode, C setzt die Phasenverschiebung und D setzt die Mittellinie.',
      },
    ],
    faqs: [
      {
        q: 'Was ist der Unterschied zwischen Phasenverschiebung und Periode?',
        a: 'Die Periode (2π/|B|) ist die Länge eines Wellenzugs — wie gestaucht die Welle ist. Die Phasenverschiebung (C) ist, wo die Welle beginnt — wie weit sie nach links oder rechts rutscht. B zu ändern bewegt die Welle nie seitwärts; C zu ändern ändert nie ihre Breite.',
      },
      {
        q: 'Kann die Amplitude negativ sein?',
        a: 'Nein — Amplitude ist als |A| definiert, ein Abstand, also immer nicht-negativ. Ein negatives A dreht die Welle senkrecht um (2*sin(x) gegenüber −2*sin(x) sind Spiegelbilder), aber beide haben Amplitude 2.',
      },
      {
        q: 'Warum verschiebt (x − C) den Graphen nach rechts statt nach links?',
        a: 'Weil die Verschiebung fragt, wo die Welle den Wert erreicht, den sie früher bei 0 erreichte. Damit sin(x − π/4) gleich sin(0) ist, brauchen Sie x = π/4 — einen Punkt rechts. Innerhalb der Klammern fühlt sich die waagrechte Richtung immer umgekehrt an.',
      },
    ],
    related: [
      '/de/learn/line-of-best-fit/',
      '/de/learn/function-transformations/',
      '/de/math-functions/sine/',
      '/de/math-functions/cosine/',
      '/de/examples/trigonometric-interference/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-systems-of-equations',
    reviewedOn: '2026-11-28',
    title: 'Ein Gleichungssystem auf dem Grafikrechner lösen',
    description:
      'Gleichungssysteme grafisch lösen: beide Geraden zeichnen und Schnittpunkt-Marker nutzen — parallele und identische Fälle inklusive.',
    sections: [
      {
        heading: 'Kurz gesagt: Beide zeichnen, den Schnittpunkt ablesen',
        body: [
          'Ein Gleichungssystem fragt nach dem Punkt oder den Punkten, die jede Gleichung auf einmal erfüllen — und auf einem Graphen ist das genau dort, wo sich die Kurven kreuzen. Geben Sie jede Gleichung, nach y aufgelöst, als eigenen kartesischen Ausdruck ein und öffnen Sie dann den Analysebereich und nutzen Sie die Schnittpunkt-Marker: Jeder Marker ist eine Lösung des Systems.',
          'Zum Beispiel: Geben Sie 2*x + 1 und -x + 4 ein. Die Geraden kreuzen sich bei (1, 3), und der Schnittpunkt-Marker liest es ab: x = 1, y = 3 erfüllt beide Gleichungen, da 2*1 + 1 = 3 und −1 + 4 = 3. Das Zeichnen verwandelt die algebraische Mühe, gleichzeitig zu lösen, in die visuelle Frage, wo sich die Graphen treffen.',
        ],
      },
      {
        heading: 'Zuerst in Achsenabschnittsform umwandeln',
        body: [
          'Der Rechner zeichnet y = -Ausdrücke, also braucht eine Gleichung in Standardform wie 3*x + 2*y = 12 zuerst eine Umstellung: Ziehen Sie 3*x auf beiden Seiten ab, um 2*y = -3*x + 12 zu erhalten, und teilen Sie dann durch 2, um y = -1.5*x + 6 zu erhalten. Geben Sie das ein. Die Lösungsmenge ist unverändert — Sie haben dieselbe Gerade nur in einer zeichnbaren Form neu geschrieben.',
          'Die Achsenabschnittsform hat einen Bonus: Sie zeigt die Steigung sofort, was Ihnen sagt, in welchem der drei Fälle Sie sind, bevor Sie überhaupt zeichnen. Gleiche Steigung mit anderem Achsenabschnitt bedeutet parallele Geraden und keine Lösung. Gleiche Steigung mit gleichem Achsenabschnitt bedeutet dieselbe Gerade zweimal und unendlich viele Lösungen. Verschiedene Steigungen bedeuten genau eine Kreuzung und genau eine Lösung.',
          'Brüche sind der übliche Stolperstein bei der Umwandlung. Nehmen Sie 2*x + 3*y = 7: Ziehen Sie 2*x ab, um 3*y = -2*x + 7 zu erhalten, und teilen Sie dann jeden Term durch 3 — einschließlich der Konstanten —, um y = (-2/3)*x + 7/3 zu erhalten. Die Konstante beim Teilen zu vergessen ist der klassische Fehler, und er erzeugt eine parallele Gerade mit dem falschen Achsenabschnitt, was die Lösung lautlos ändert. Wandeln Sie langsam um und lassen Sie dann den Graphen bestätigen, dass die Gerade sitzt, wo Sie sie erwarten.',
        ],
      },
      {
        heading: 'Schritt für Schritt im Rechner',
        body: [
          'Fügen Sie einen kartesischen Ausdruck pro Gleichung hinzu — für das System y = 2*x + 1 und y = -x + 4 sind das zwei Ausdrücke. Passen Sie das Fenster so an, dass die Kreuzung sichtbar ist; hier funktioniert die Standardansicht, da sich die Geraden bei (1, 3) kreuzen. Öffnen Sie dann den Analysebereich und wählen Sie das Schnittpunkt-Werkzeug, das an jedem Punkt, wo sich zwei Graphen treffen, einen Marker setzt.',
          'Lesen Sie die Markerkoordinaten ab — das sind Ihre Lösungen. Prüfen Sie durch Einsetzen: Ist 3 gleich 2*1 + 1? Ja. Ist 3 gleich −1 + 4? Ja. Zur zweiten Prüfung öffnen Sie die Wertetabelle bei x = 1 und bestätigen Sie, dass beide Ausdrücke 3 ausgeben. Zwei unabhängige Prüfungen, eine Antwort.',
          'Dieselbe Methode bewältigt Kurven, wo Algebra mühsam wird: Für das System y = x^2 und y = 2*x + 1 geben Sie beide Ausdrücke ein und setzen Sie Schnittpunkt-Marker an jede Kreuzung. Die Marker finden jede Lösung — einschließlich derer, für die Sie mit der Mitternachtsformel arbeiten müssten —, weil es dem Werkzeug egal ist, ob die Graphen gerade sind.',
        ],
      },
      {
        heading: 'Die zwei Sonderfälle: keine Lösung und unendlich viele',
        body: [
          'Zeichnen Sie 2*x + 1 und 2*x - 3 zusammen (beide stehen in den Ausdrücken unten). Die Geraden laufen für immer nebeneinander her — gleiche Steigung 2, verschiedene Achsenabschnitte —, also findet das Schnittpunkt-Werkzeug nichts, korrekterweise: Ein System paralleler Geraden hat keine Lösung, weil kein Punkt auf beiden Geraden liegt.',
          'Der umgekehrte Fall: das System y = 2*x + 1 und 2*y = 4*x + 2. Teilen Sie die zweite Gleichung durch 2, und sie wird zu y = 2*x + 1 — die identische Gerade. Jeder Punkt auf der Geraden erfüllt beide Gleichungen, also gibt es unendlich viele Lösungen. Faustregel: Wenn Vereinfachen eine Gleichung mit der anderen identisch macht, hören Sie auf — das System ist abhängig, und kein weiteres Lösen ist nötig.',
          'Abhängige Systeme verstecken sich oft hinter verschieden aussehenden Gleichungen. Das Paar 3*x + 2*y = 12 und 6*x + 4*y = 24 sieht aus wie zwei Bedingungen, aber die zweite ist nur die erste verdoppelt — eine Gerade in Verkleidung. Das verräterische Zeichen: Jeder Koeffizient und die Konstante skalieren um denselben Faktor. Wenn Sie das erkennen, wissen Sie sofort, dass es unendlich viele Lösungen gibt, ohne irgendetwas zu zeichnen.',
        ],
      },
      {
        heading: 'Ihre Antwort sorgfältig prüfen',
        body: [
          'Ein Marker auf einem Graphen ist überzeugend, aber gewöhnen Sie sich an, algebraisch zu prüfen. Setzen Sie die Koordinaten in jede ursprüngliche Gleichung ein — nicht in die umgestellten Versionen — und bestätigen Sie, dass beide Seiten übereinstimmen. Für (1, 3) im System oben stimmen beide Gleichungen exakt.',
          'Die Wertetabelle gibt einen zweiten Prüfungsweg: Geben Sie den Lösungs-x-Wert ein und bestätigen Sie, dass jeder Ausdruck im System dasselbe y ausgibt. Wenn die Ausgaben nicht übereinstimmen, haben Sie den Marker falsch abgelesen oder einen Ausdruck falsch getippt — die Tabelle fängt beide Fehler. Wenn alle drei Ansichten (Graph, Einsetzen, Tabelle) übereinstimmen, ist die Lösung sicher.',
          'Eine letzte Anmerkung zu Textaufgaben: Systeme kommen meist verkleidet an, wobei x und y für Größen wie verkaufte Tickets oder gemischte Liter stehen. Definieren Sie zuerst Ihre Variablen, schreiben Sie eine Gleichung pro Satz der Aufgabe und beginnen Sie erst dann mit Umwandeln und Zeichnen. Der Rechner löst das System, das Sie ihm geben — sicherzustellen, dass es das richtige System ist, ist der menschliche Teil.',
        ],
      },
    ],
    tryExpressions: ['2*x + 1', '-x + 4', '2*x - 3'],
    keyTakeaways: [
      'Die Lösungen eines Systems sind die Schnittpunkte der Graphen — geben Sie jede Gleichung als y = Ausdruck ein und nutzen Sie die Schnittpunkt-Marker des Analysebereichs.',
      'Wandeln Sie zuerst die Standardform in Achsenabschnittsform um (3*x + 2*y = 12 wird zu y = -1.5*x + 6); die Steigung zeigt dann, in welchem Fall Sie sind.',
      'y = 2*x + 1 und y = -x + 4 kreuzen sich bei (1, 3) — eine Kreuzung bedeutet genau eine Lösung.',
      'Gleiche Steigung mit anderem Achsenabschnitt bedeutet parallele Geraden und keine Lösung; identische Geraden bedeuten unendlich viele Lösungen.',
      'Prüfen Sie immer: Setzen Sie die Koordinaten in beide ursprünglichen Gleichungen ein oder vergleichen Sie beide Ausgaben in der Wertetabelle.',
    ],
    images: [
      {
        src: '/images/learn/solve-systems-of-equations/graph-1.png',
        alt: 'Die Geraden y = 2*x + 1 und y = -x + 4 kreuzen sich bei (1, 3), während y = 2*x - 3 parallel zur ersten verläuft',
        caption:
          '2*x + 1, -x + 4 und 2*x - 3 zusammen gezeichnet. Die ersten beiden kreuzen sich bei (1, 3) — der Lösung —, während 2*x - 3 für immer parallel zu 2*x + 1 bleibt: keine Lösung.',
      },
      {
        src: '/images/learn/solve-systems-of-equations/graph-2.png',
        alt: 'Die Gerade y = 2*x + 1 allein gezeichnet',
        caption:
          '2*x + 1 allein: Steigung 2, y-Achsenabschnitt 1. Jede Gleichung in einem System wird zu einer solchen Geraden, bevor das Schnittpunkt-Werkzeug findet, wo sie sich treffen.',
      },
    ],
    faqs: [
      {
        q: 'Worin unterscheidet sich das vom Artikel über den Schnittpunkt-Finder?',
        a: 'Der Schnittpunkt-Artikel handelt vom Werkzeug selbst; dieser Artikel handelt vom Algebra-Ablauf — Standardform in Achsenabschnittsform umwandeln, die parallelen und identischen Fälle erkennen und Lösungen prüfen. Nutzen Sie beide zusammen.',
      },
      {
        q: 'Kann ich Systeme mit drei Gleichungen lösen?',
        a: 'Grafisch ja, für zwei Unbekannte: Zeichnen Sie alle drei Geraden und suchen Sie einen einzigen gemeinsamen Punkt. Aber drei Geraden in einer Ebene treffen sich selten an einem Punkt — meist gibt es keine exakte Lösung, und der Graph zeigt Ihnen sofort, warum.',
      },
      {
        q: 'Das Schnittpunkt-Werkzeug hat nichts gefunden — habe ich etwas falsch gemacht?',
        a: 'Wahrscheinlich nicht: Kein Marker bedeutet meist keine Lösung. Prüfen Sie die Steigungen — wenn beide Geraden dieselbe Steigung, aber verschiedene Achsenabschnitte haben, sind sie parallel und treffen sich nie. Wenn sich die Gleichungen zur selben Geraden vereinfachen, ist stattdessen jeder Punkt eine Lösung.',
      },
    ],
    related: [
      '/de/learn/find-intersection-of-two-graphs/',
      '/de/learn/amplitude-period-phase-shift/',
      '/de/learn/solve-quadratic-equations/',
      '/de/learn/graphing-inequalities/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-logarithmic-functions',
    reviewedOn: '2026-11-28',
    title: 'Logarithmusfunktionen auf dem Grafikrechner zeichnen',
    description:
      'log(x) für den natürlichen Logarithmus, log10(x) für Basis 10 und log(x)/log(2) für jede andere Basis — mit senkrechter Asymptote bei x = 0.',
    sections: [
      {
        heading: 'Kurz gesagt: Tippen Sie log(x)',
        body: [
          'Um den natürlichen Logarithmus zu zeichnen, geben Sie log(x) als kartesischen Ausdruck ein. Eine Ehrlichkeit zur Benennung vorab: Auf diesem Rechner bedeutet log den natürlichen Logarithmus (Basis e) — die Funktion, die viele Lehrbücher als ln schreiben. Wenn Sie ln(x) tippen, funktioniert es auch, weil ln ein Alias für log ist. Es gibt keine separate Taste für den natürlichen Logarithmus, nach der Sie suchen müssten.',
          'Die Kurve steigt knapp rechts der y-Achse steil an, geht durch (1, 0) — weil log(1) = 0 in jeder Basis ist — und flacht dann ab, während sie steigt: log(e) = 1, log(e^2) = 2, wobei jede weitere Einheit Höhe ein multiplikativ größeres x verlangt. Dieses unermüdliche Abflachen ist die Kennform jedes Logarithmus.',
        ],
      },
      {
        heading: 'log, log10 und ln — was ist was',
        body: [
          'Drei Namen, zwei Funktionen auf diesem Rechner: log(x) und ln(x) sind beide der natürliche Logarithmus (Basis e, etwa 2.718), während log10(x) der dekadische Logarithmus (Basis 10) ist. Also ist log10(100) = 2 und log10(1000) = 3 — der dekadische Logarithmus zählt Stellen, weshalb Wissenschaftler ihn für pH, Dezibel und Erdbebenstärken nutzen.',
          'Diese Benennung unterscheidet sich von manchen Lehrbüchern und Rechnern, wo log Basis 10 bedeutet — eine klassische Quelle falscher Antworten. Auf unserem Rechner müssen Sie, wenn Sie Basis 10 wollen, log10 explizit tippen. Im Zweifel testen Sie: log(e) sollte gleich 1 sein und log10(10) sollte gleich 1 sein. Beides stimmt hier.',
          'Die Verwirrung ist historisch: Auf Taschenrechnern bedeutete die LOG-Taste traditionell Basis 10, während LN Basis e bedeutete, aber in der höheren Mathematik bedeutet log allein fast immer den natürlichen Logarithmus. Unser Rechner folgt der mathematischen Konvention. Wenn Sie mit einem Lehrbuch arbeiten, das log für Basis 10 nutzt, übersetzen Sie jedes seiner log(x)-Beispiele hier in log10(x) — eine Änderung um ein Wort, die eine ganze Kategorie falscher Antworten verhindert.',
        ],
      },
      {
        heading: 'Jede andere Basis über Basiswechsel',
        body: [
          'Es gibt keine log2-Taste, und keine wird gebraucht: Die Basiswechselformel sagt log_b(x) = log(x)/log(b) für jede Basis b. Um den Logarithmus zur Basis 2 zu zeichnen, geben Sie log(x)/log(2) ein. Um den Logarithmus zur Basis 5 zu zeichnen, geben Sie log(x)/log(5) ein. Die Formel funktioniert mit unserem log, weil jede Logarithmusbasis die Rolle der gemeinsamen Basis im Bruch spielen kann.',
          'Prüfen Sie es: log(8)/log(2) = 3, da 2^3 = 8 ist. Auf dem Graphen geht log(x)/log(2) durch (2, 1), (4, 2) und (8, 3) — jede Verdopplung von x addiert genau 1, was genau das ist, was Basis 2 bedeutet. Probieren Sie die drei Ausdrücke unten zusammen aus, um zu sehen, wie die Basis die Steilheit steuert.',
          'Verifizieren Sie die Formel numerisch, bevor Sie ihr vertrauen: Öffnen Sie die Wertetabelle für log(x)/log(2) bei x = 2, 4, 8 und bestätigen Sie die Ausgaben 1, 2, 3. Diese Zwei-Sekunden-Prüfung fängt den klassischen Fehler ab, log(2)/log(x) zu schreiben — den Bruch umgedreht —, was Kehrwerte statt Logarithmen geben würde.',
        ],
      },
      {
        heading: 'Der Definitionsbereich und die Asymptote bei x = 0',
        body: [
          'Logarithmen sind nur für positive x definiert — keine Potenz von e oder 10 kann null oder eine negative Zahl erzeugen, also verweigert log(x) jedes x ≤ 0. Wenn x sich von rechts 0 nähert, stürzt log(x) gegen negative Unendlichkeit: Die y-Achse (x = 0) ist eine senkrechte Asymptote, und die Kurve schmiegt sich immer enger an sie, ohne sie je zu berühren.',
          'Das macht Logarithmen zum perfekten Begleiter des Asymptoten-Artikels: Zoomen Sie nahe x = 0 hinein und beobachten Sie, wie die Wertetabelle −2.3, −4.6, −6.9 bei x = 0.1, 0.01, 0.001 ausgibt — sie fallen in gleichen Schritten, während x sich verzehnfacht. Vergleichen Sie das mit 1/x, dessen rechtsseitige Asymptote gegen positive Unendlichkeit steigt; log(x) taucht stattdessen gegen negative Unendlichkeit.',
          'Eine Feinheit, die es wert ist, bemerkt zu werden: Nahe der Asymptote taucht der Logarithmus langsam im Vergleich zu 1/x. Bei x = 0.001 hat 1/x schon 1000 erreicht, während log(x) nur bei −6.9 sitzt. Der Logarithmus explodiert trotzdem, aber gemächlich — er ist die am langsamsten wachsende unbeschränkte Funktion, der Sie begegnen werden, was genau der Grund ist, warum Logarithmenskalen enorme Bereiche auf eine lesbare Achse komprimieren können.',
        ],
      },
      {
        heading: 'Basen vergleichen und die Umkehrung treffen',
        body: [
          'Zeichnen Sie log(x), log10(x) und log(x)/log(2) zusammen: Alle drei gehen durch (1, 0) und teilen die Asymptote x = 0, aber je größer die Basis, desto flacher der Anstieg — Basis 10 steigt am langsamsten, weil jede Einheit y ein verzehnfachtes x verlangt. Für eine Basis zwischen 0 und 1 dreht sich der Graph um: log(x)/log(0.5) fällt, weil log(0.5) negativ ist.',
          'Dieser fallende Fall verdient ein konkretes Bild: log(x)/log(0.5) geht wie die anderen durch (1, 0), aber bei x = 2 liest er −1 und bei x = 4 liest er −2 — jede Verdopplung von x subtrahiert 1 statt 1 zu addieren. Die Kurve ist das Spiegelbild von log(x)/log(2) an der x-Achse, was Sinn ergibt: log(0.5) = −log(2), also dreht das Teilen dadurch jedes Vorzeichen um. Basen unter 1 sind in der Praxis selten, aber das Umklappen zu erkennen hält die Basiswechselformel als eine zusammenhängende Idee.',
          'Schließlich: Beachten Sie die Partnerschaft: log und exp sind Umkehrfunktionen — exp(log(x)) = x für x > 0 — und ihre Graphen spiegeln sich an der Geraden y = x. Sie zusammen zu zeichnen ist der klarste Weg zu sehen, was eine Umkehrfunktion wirklich ist. Logarithmen wachsen langsamer als jede Potenz von x, weshalb Logarithmenskalen Größen zähmen, die viele Größenordnungen umspannen.',
        ],
      },
    ],
    tryExpressions: ['log(x)', 'log10(x)', 'log(x)/log(2)'],
    keyTakeaways: [
      'Auf diesem Rechner ist log(x) der natürliche Logarithmus (ln(x) ist ein Alias); log10(x) ist Basis 10 — nehmen Sie nie an, dass log Basis 10 bedeutet.',
      'Jede Basis funktioniert über Basiswechsel: log_b(x) = log(x)/log(b), also ist der Logarithmus zur Basis 2 log(x)/log(2).',
      'Jeder Logarithmus geht durch (1, 0), ist nur für x > 0 definiert und hat eine senkrechte Asymptote bei x = 0.',
      'Größere Basen steigen langsamer; Basen zwischen 0 und 1 lassen den Graphen fallen statt steigen.',
      'log und exp sind Umkehrfunktionen: exp(log(x)) = x, und ihre Graphen spiegeln sich an der Geraden y = x.',
    ],
    images: [
      {
        src: '/images/learn/graph-logarithmic-functions/graph-1.png',
        alt: 'Die Kurven log(x), log10(x) und log(x)/log(2) zusammen, alle durch (1, 0) gehend mit einer senkrechten Asymptote bei x = 0',
        caption:
          'log(x), log10(x) und log(x)/log(2) zusammen gezeichnet. Alle drei gehen durch (1, 0) und teilen die Asymptote x = 0; größere Basen steigen langsamer.',
      },
      {
        src: '/images/learn/graph-logarithmic-functions/graph-2.png',
        alt: 'Der natürliche Logarithmus log(x) allein gezeichnet, der nahe x = 0 steil steigt und sich abflacht, wenn x wächst',
        caption:
          'log(x) allein — der natürliche Logarithmus. Beachten Sie den steilen Anstieg knapp rechts der y-Achse, den Punkt (1, 0) und das unermüdliche Abflachen, wenn x wächst.',
      },
    ],
    faqs: [
      {
        q: 'Ist log(x) auf diesem Rechner der natürliche Logarithmus oder Basis 10?',
        a: 'Der natürliche Logarithmus (Basis e). Der Name ln(x) funktioniert als Alias für dieselbe Funktion. Für Basis 10 tippen Sie log10(x) explizit — anders als in manchen Lehrbüchern bedeutet unser log nie Basis 10.',
      },
      {
        q: 'Wie zeichne ich den Logarithmus zur Basis 2 (oder einer anderen Basis)?',
        a: 'Nutzen Sie die Basiswechselformel: log_b(x) = log(x)/log(b). Für Basis 2 geben Sie log(x)/log(2) ein; er geht durch (2, 1), (4, 2) und (8, 3), da jede Verdopplung von x genau 1 addiert.',
      },
      {
        q: 'Warum hört der Graph an der y-Achse auf?',
        a: 'Der Logarithmus ist nur für x > 0 definiert — keine Potenz der Basis kann null oder eine negative Zahl erzeugen. Die y-Achse ist eine senkrechte Asymptote: Die Kurve taucht gegen negative Unendlichkeit, wenn x sich von rechts 0 nähert.',
      },
    ],
    related: [
      '/de/learn/solve-systems-of-equations/',
      '/de/learn/asymptotes-explained/',
      '/de/learn/graph-inverse-functions/',
      '/de/math-functions/natural-logarithm/',
      '/de/math-functions/exponential/',
      '/de/examples/logistic-growth/',
      '/de/graphing-calculator/',
    ],
  },
  {
    slug: 'reciprocal-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Sekans, Kosekans und Kotangens auf dem Grafikrechner zeichnen',
    description:
      'Sekans, Kosekans und Kotangens zeichnen: 1/cos(x), 1/sin(x) und cos(x)/sin(x) tippen — mit Asymptoten, Wertebereichen und Tipps zur Fehlersuche.',
    sections: [
      {
        heading: 'Kurz gesagt: Tippen Sie den Kehrwert',
        body: [
          'Es gibt keine sec-, csc- oder cot-Tasten auf diesem Rechner — und Sie brauchen sie nicht. Sekans ist der Kehrwert des Kosinus, Kosekans der Kehrwert des Sinus und Kotangens der Kehrwert des Tangens. Tippen Sie also den Kehrwert direkt in ein y = -Feld: 1/cos(x) für Sekans, 1/sin(x) für Kosekans und cos(x)/sin(x) für Kotangens. Der Parser akzeptiert alle drei genau wie geschrieben, und wie alle Trig-Funktionen hier nehmen sie ihre Eingabe im Bogenmaß.',
          'Sobald Sie Enter drücken, sehen Sie das typische Aussehen reziproker Trig-Funktionen: sich wiederholende U-förmige Äste, getrennt durch Lücken. Diese Lücken sind kein Fehler — es sind senkrechte Asymptoten genau an den Punkten, an denen der Nenner null wird, und sie sind die ganze Geschichte dieser Graphen. Alles unten handelt davon, sie richtig zu lesen.',
        ],
      },
      {
        heading: 'Wo der Graph bricht: Asymptoten an den Nullstellen',
        body: [
          'Ein Kehrwert explodiert überall, wo sein Nenner null ist. Für y = 1/cos(x) ist das überall, wo cos(x) = 0 ist, nämlich x = π/2 + kπ (…, −π/2, π/2, 3π/2, …). Für y = 1/sin(x) und y = cos(x)/sin(x) ist es überall, wo sin(x) = 0 ist, nämlich x = kπ (…, −π, 0, π, …). Merken Sie sich diese beiden Nullstellenmengen, und Sie können jeden Bruch in allen drei Graphen vorhersagen, bevor Sie sie überhaupt zeichnen.',
          'Auf dem Intervall [0, 2π] ist das konkret: Sekans bricht bei π/2 und 3π/2, während Kosekans und Kotangens bei 0, π und 2π brechen. Stellen Sie Ihr Fenster so ein, dass es −2π bis 2π umspannt, und Sie sehen zwei volle Perioden von Sekans und Kosekans, mit ihren Asymptoten gleichmäßig verteilt — die beste Ansicht, um diese Formen zu lernen.',
          'Kotangens verdient ein zusätzliches Merkmal: seine Nullstellen. Da cot(x) = cos(x)/sin(x) ist, ist er null, wo immer cos(x) = 0 ist — bei x = π/2 + kπ, genau dort, wo Sekans seine Asymptoten hat. Zeichnen Sie tan(x) neben cos(x)/sin(x) und beobachten Sie, wie sich ihre Nullstellen verzahnen: tan(x) kreuzt null bei x = kπ, genau dort, wo der Kotangens gegen unendlich geht, während der Kotangens null bei x = π/2 + kπ kreuzt, genau dort, wo der Tangens gegen unendlich geht — die Nullstellen jeder Funktion sind die Asymptoten der anderen.',
        ],
      },
      {
        heading: 'Die Äste lesen: Wertebereiche und die Elternkurve',
        body: [
          'Vergleichen Sie jeden Kehrwert mit seiner Elternfunktion, und die Form erklärt sich selbst. Wo cos(x) = ±1 ist, ist sec(x) = ±1; wo cos(x) gegen null schrumpft, wächst |sec(x)| ohne Grenze. Das zwingt die Sekans- und Kosekans-Äste, vollständig außerhalb des Streifens zwischen −1 und 1 zu leben — ihr Wertebereich ist (−∞, −1] ∪ [1, ∞), also sehen Sie nie einen Ast die x-Achse kreuzen. Kotangens hat keine solche Einschränkung: Er geht bei jedem x = π/2 + kπ durch null, und sein Wertebereich ist alle reellen Zahlen.',
          'Auch das Vorzeichen folgt der Elternfunktion: Sekans ist genau dort positiv, wo Kosinus positiv ist — seine nach oben geöffneten U\'s sitzen also über den Buckeln des Kosinus, und seine nach unten gerichteten U\'s hängen unter den Tälern des Kosinus. Zeichnen Sie sin(x) zusammen mit 1/sin(x) und beobachten Sie den Mechanismus direkt — jedes U der Kosekanskurve umschließt einen Buckel der Sinuswelle, berührt sie genau dort, wo sin(x) = ±1 ist, und fliegt zu den Asymptoten hin, wo sin(x) = 0 ist.',
          'Die Perioden übertragen sich unverändert: Sekans und Kosekans wiederholen sich alle 2π, Kotangens alle π. Wenn ein Ast gestreckt oder gestaucht aussieht, prüfen Sie, ob Sie nicht die kürzere Periode des Kotangens mit den anderen beiden verwechselt haben.',
        ],
      },
      {
        heading: 'Ausprobieren: Mit der Wertetabelle prüfen',
        body: [
          'Glauben Sie dem Bild nicht blind — prüfen Sie ein paar exakte Punkte. Öffnen Sie die Wertetabelle für y = 1/cos(x): Bei x = 0 erhalten Sie 1, und bei x = π/3 erhalten Sie exakt 2, da cos(π/3) = 1/2 ist. Für y = cos(x)/sin(x) nehmen Sie Werte nahe x = π/2 und beobachten Sie, wie die Werte gegen null zusammenfallen — das bestätigt die Nullstelle, die Sie aus der Algebra vorhergesagt haben.',
          'Die Tabelle ist auch der schnellste Weg, eine Asymptote zu bestätigen. Nehmen Sie y = 1/cos(x) knapp links und knapp rechts von x = π/2: Die Werte explodieren in entgegengesetzte Richtungen — genau das bedeutet eine senkrechte Asymptote. Zoomen Sie dann nahe an diese Asymptote auf dem Graphen heran — von weitem sieht die Kurve aus, als könnte sie die Lücke berühren, aber aus der Nähe sehen Sie, dass sie es nie tut.',
        ],
      },
      {
        heading: 'Fehlersuche: Wenn der Graph falsch aussieht',
        body: [
          'Die häufigste Überraschung ist ein fast senkrechtes Liniensegment, das zwei Äste über eine Asymptote hinweg zu verbinden scheint. Dieses Segment ist ein Zeichnungsartefakt: Zwischen zwei abgetasteten Punkten auf entgegengesetzten Seiten der Asymptote verbindet der Bildschirm die Punkte über die Lücke hinweg. Es bedeutet nicht, dass die Funktion dort definiert ist — zoomen Sie hinein, und der Bruch wird sichtbar. Wenn der ganze Bildschirm wie ein Gewirr steiler Linien aussieht, betrachten Sie einfach zu viele Perioden auf einmal; verengen Sie den x-Bereich.',
          'Ein vollständig leerer Graph bedeutet meist einen Tippfehler (cos ohne das (x), sagen wir) oder ein Fenster, das keine Periode der Funktion enthält. Und denken Sie daran, dass der Rechner im Bogenmaß arbeitet: Die Asymptoten sitzen bei Vielfachen von π/2, nicht bei 90° — 1/cos(90) ist also eine vollkommen gewöhnliche endliche Zahl, keine Explosion. Halten Sie das Fenster in Vielfachen von π, und die Asymptoten landen, wo Sie sie erwarten.',
        ],
      },
    ],
    tryExpressions: ['1/cos(x)', '1/sin(x)', 'cos(x)/sin(x)'],
    keyTakeaways: [
      'Tippen Sie 1/cos(x), 1/sin(x) und cos(x)/sin(x) — es gibt keine eingebauten sec-, csc- oder cot-Funktionen.',
      'Jede Lücke ist eine senkrechte Asymptote an einer Nullstelle des Nenners: x = π/2 + kπ für Sekans, x = kπ für Kosekans und Kotangens.',
      'Sekans und Kosekans betreten nie (−1, 1); Kotangens kreuzt null, wo immer cos(x) = 0 ist, und erstreckt sich über alle reellen Zahlen.',
      'Fast senkrechte Verbindungssegmente über eine Lücke sind Abtastungsartefakte — zoomen Sie hinein, um den echten Bruch zu sehen.',
      'Trig-Funktionen nehmen Bogenmaß, also landen Asymptoten auf Vielfachen von π/2; ein Fenster von −2π bis 2π zeigt zwei volle Perioden.',
    ],
    images: [
      {
        src: '/images/learn/reciprocal-trig-functions/graph-1.png',
        alt: 'Graphen von y = 1/cos(x), y = 1/sin(x) und y = cos(x)/sin(x) zusammen gezeichnet, mit U-förmigen Ästen, getrennt durch senkrechte Asymptoten.',
        caption:
          'Sekans (1/cos(x)), Kosekans (1/sin(x)) und Kotangens (cos(x)/sin(x)) zusammen gezeichnet. Jeder Ast bricht an einer senkrechten Asymptote, wo immer der Nenner null wird.',
      },
      {
        src: '/images/learn/reciprocal-trig-functions/graph-2.png',
        alt: 'Graph von y = 1/cos(x) allein, der sich wiederholende U-förmige Sekansäste mit senkrechten Asymptoten bei Vielfachen von pi/2 zeigt.',
        caption:
          'y = 1/cos(x) allein: die Sekanskurve. Jeder U-förmige Ast schmiegt sich an die Kosinuswelle, wo |cos(x)| nahe 1 ist, und schießt zu den Asymptoten hin, wo cos(x) = 0 ist.',
      },
    ],
    faqs: [
      {
        q: 'Warum hat mein Sekansgraph Lücken?',
        a: 'Diese Lücken sind der Punkt. Sekans ist undefiniert, wo immer cos(x) = 0 ist — bei x = π/2 + kπ —, also zeichnet der Rechner dort korrekterweise nichts. Die Lücken sind senkrechte Asymptoten, keine fehlenden Daten.',
      },
      {
        q: 'Kann ich 1/tan(x) für Kotangens statt cos(x)/sin(x) tippen?',
        a: 'Ja. Die beiden Ausdrücke sind gleich, wo immer beide definiert sind, also fallen ihre Graphen zusammen. cos(x)/sin(x) zu schreiben hält nur alles in Sinus und Kosinus, was die Nullstellen und Asymptoten leichter ablesbar macht.',
      },
      {
        q: 'Mein Kosekansgraph zeigt steile Linien, die die Äste verbinden — ist das richtig?',
        a: 'Nein — das ist ein Abtastungsartefakt. Zwischen zwei gezeichneten Punkten auf entgegengesetzten Seiten einer Asymptote verbindet der Bildschirm die Punkte über die Lücke hinweg. Zoomen Sie auf die Asymptote hinein, und Sie sehen, wie die Äste wirklich auseinanderbrechen.',
      },
    ],
    related: [
      '/de/math-functions/cosine/',
      '/de/math-functions/sine/',
      '/de/math-functions/tangent/',
      '/de/learn/asymptotes-explained/',
      '/de/learn/amplitude-period-phase-shift/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/examples/trigonometric-interference/',
    ],
  },
  {
    slug: 'window-and-zoom-settings',
    reviewedOn: '2026-11-28',
    title: 'Fenster- und Zoomeinstellungen des Grafikrechners: Ein praktischer Leitfaden',
    description:
      'Das Fenster des Grafikrechners beherrschen: auf Nullstellen hinein-, für Endverhalten herauszoomen und gestreckte Kreise korrigieren.',
    sections: [
      {
        heading: 'Kurz gesagt: Das Fenster ist ein Rechteck',
        body: [
          'Alles auf dem Bildschirm ist ein Rechteck der x–y-Ebene, festgelegt durch vier Zahlen: das Minimum und Maximum von x und das Minimum und Maximum von y. Wenn ein Graph falsch aussieht — leer, flach oder abgeschnitten — ist das Fenster der erste Verdächtige, nicht der Ausdruck. Öffnen Sie die Fenstereinstellungen und stellen Sie sich diese vier Zahlen als die Wahl vor, welchen Ausschnitt der unendlichen Ebene Sie betrachten.',
          'Zwei Gewohnheiten decken die meisten Situationen ab: Zoomen Sie heraus, wenn Sie das große Bild wollen (Endverhalten, die volle Form einer Kurve), und zoomen Sie hinein, wenn Sie Details wollen (eine Nullstelle, einen Wendepunkt, was nahe einer Asymptote passiert). Ein Auto-Fit-Befehl — oft ZoomFit genannt — passt das Fenster so an, dass es alles umrahmt, was Sie gezeichnet haben, und ist die schnellste Rettung, wenn Sie verloren sind.',
          'Eine klassische Fensterillusion: Zeichnen Sie y = 0.001*x^2 im Standardfenster, und sie sieht aus wie die x-Achse selbst — eine flache Gerade. Mit dem Ausdruck ist nichts falsch; die Parabel ist nur so flach, dass ihre Krümmung in diesem Maßstab unsichtbar ist. Zoomen Sie heraus, und die echte U-Form erscheint. Wann immer ein Graph verdächtig einfach aussieht, verdächtigen Sie das Fenster, bevor Sie die Mathematik verdächtigen.',
        ],
      },
      {
        heading: 'Herauszoomen: Das große Bild sehen',
        body: [
          'Nehmen Sie y = x^2. Im Standardfenster sehen Sie einen flachen Schalenboden, dessen Arme oben aus dem Bildschirm schießen — was richtig ist, da beide Enden gegen Unendlichkeit steigen, aber Sie können die Form nicht sehen. Zoomen Sie heraus, und das volle U taucht auf: symmetrisch, steiler werdend, wenn |x| wächst — genau das Endverhalten, das die Algebra vorhersagt.',
          'Nutzen Sie denselben Schritt, wann immer ein Graph wie eine gerade senkrechte Wand aussieht — Sie sehen wahrscheinlich ein steiles Stück einer Kurve, deren interessante Merkmale weit außerhalb des Rahmens leben. Zoomen Sie zuerst heraus (oder nutzen Sie Auto-Fit), orientieren Sie sich und zoomen Sie dann zurück in die Region, die Sie interessiert.',
          'Eine ehrliche Warnung zu Auto-Fit: Es umrahmt alles Sichtbare, also kann eine Funktion mit senkrechten Asymptoten den y-Bereich auf enorme Werte aufblähen und den Rest des Graphen flach quetschen. Wenn Auto-Fit einen Pfannkuchen erzeugt, verengen Sie den y-Bereich von Hand um die Merkmale herum, die Sie wirklich untersuchen wollen.',
        ],
      },
      {
        heading: 'Hineinzoomen: Die Details untersuchen',
        body: [
          'Hineinzoomen ist, wie Sie „Wo genau?"-Fragen beantworten. Zentrieren Sie die Ansicht auf eine vermutete Nullstelle und verkleinern Sie die Bereiche: Die Kreuzung wird schärfer, und Sie können die Nullstelle weit genauer ablesen als aus der Standardansicht. Dasselbe gilt für den Scheitel einer Parabel oder das Verhalten einer Kurve nahe einer Asymptote — Details leben in kleinen Fenstern.',
          'Ein nützlicher Ablauf: Zoomen Sie hinein, bis das Merkmal den Bildschirm füllt, setzen Sie einen Nullstellen- oder Extremum-Marker aus dem Analysebereich und zoomen Sie dann wieder heraus, um zu bestätigen, dass der Marker sitzt, wo das große Bild sagt, dass er sitzen sollte. Die beiden Ansichten prüfen sich gegenseitig, und der Marker gibt Ihnen eine Zahl, die das Bild allein nicht geben kann.',
        ],
      },
      {
        heading: 'Verzerrung korrigieren: Warum Ihr Kreis wie ein Oval aussieht',
        body: [
          'Wenn ein Kreis wie ein Oval herauskommt, ist nichts kaputt — Ihre x- und y-Maßstäbe unterscheiden sich nur. Ein Einheitskreis, auf einem Fenster gezeichnet, in dem die x-Achse den doppelten Bereich der y-Achse umspannt, wird sich immer waagrecht strecken, weil eine x-Einheit und eine y-Einheit unterschiedlich viele Pixel einnehmen.',
          'Die Lösung ist ein quadratisches Seitenverhältnis: Wählen Sie Bereiche so, dass eine Einheit auf beiden Achsen gleich lang ist. Zeichnen Sie einen Kreis — zum Beispiel den parametrischen Kreis x = cos(t), y = sin(t) — und passen Sie das Fenster an, bis er rund aussieht. Das ist Ihre kalibrierte quadratische Ansicht, und jeder Winkel und jede Steigung, die Sie danach ablesen, wird ehrlich sein.',
          'Das ist wichtig über Kreise hinaus: Auf einem gestreckten Fenster sehen senkrechte Geraden nicht senkrecht aus und eine Steigung von 45° sieht nicht wie 45° aus. Wann immer eine geometrische Frage von der Form abhängt — Tangenten, Winkelmaße, Symmetrie — prüfen Sie zuerst das Seitenverhältnis.',
        ],
      },
      {
        heading: 'Wenn der Graph lügt: Abtastungsartefakte',
        body: [
          'Der Rechner zeichnet Kurven, indem er den Ausdruck an einzelnen Punkten auswertet und die Punkte verbindet. Das funktioniert wunderbar, bis die Funktion schneller oszilliert, als die Abtastung folgen kann. Probieren Sie y = sin(100*x): Ihre Periode ist π/50, etwa 0.063, also enthält ein Fenster von −10 bis 10 mehr als 300 volle Wellen — weit mehr, als der Bildschirm eine nach der anderen zeichnen kann. Das Ergebnis sieht aus wie gezacktes Rauschen oder ein festes Band, und es ist nicht der wahre Graph.',
          'Die Lösung ist, das Fenster zu verengen, bis ein paar Perioden den Bildschirm füllen — dann erscheint die saubere Sinuswelle. Faustregel: Wenn ein Trig-Graph verrauscht aussieht oder moiréartige Streifen zeigt, ist das Fenster zu breit für seine Frequenz. Im Zweifel prüfen Sie die Wertetabelle: Exakte Zahlen leiden nie unter Abtastungsartefakten, also sagt Ihnen die Tabelle, wie der Graph aussehen sollte.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(100*x)'],
    keyTakeaways: [
      'Das Fenster sind vier Zahlen — xMin, xMax, yMin, yMax — die wählen, welches Rechteck der Ebene Sie sehen.',
      'Zoomen Sie heraus für Endverhalten und die volle Form; zoomen Sie hinein für Nullstellen, Scheitel und Verhalten nahe Asymptoten.',
      'Ein Auto-Fit-Befehl (im ZoomFit-Stil) umrahmt jeden Graphen auf einmal — die schnellste Rettung, wenn Sie verloren sind.',
      'Oval aussehende Kreise bedeuten ungleiche x- und y-Maßstäbe; stellen Sie ein quadratisches Seitenverhältnis ein, um sie zu korrigieren.',
      'Verrauschte hochfrequente Graphen sind Abtastungsartefakte — verengen Sie das Fenster und prüfen Sie mit der Wertetabelle.',
    ],
    images: [
      {
        src: '/images/learn/window-and-zoom-settings/graph-1.png',
        alt: 'Die Parabel y = x^2 und die Kurve y = sin(100*x), gezeigt im Standardfenster des Rechners.',
        caption:
          'Die Parabel y = x^2 (mit y = sin(100*x) daneben) im Standardfenster. Die Standardansicht zeigt nur den Boden der Parabel — ihr Endverhalten liegt außerhalb des Rahmens.',
      },
      {
        src: '/images/learn/window-and-zoom-settings/graph-2.png',
        alt: 'Dieselben Graphen herausgezoomt, die die volle U-Form der Parabel y = x^2 zeigen.',
        caption:
          'Dieselbe Parabel herausgezoomt, die ihre volle U-Form zeigt. Herauszoomen zeigt Endverhalten; Hineinzoomen ist für Nullstellen und Wendepunkte.',
      },
    ],
    faqs: [
      {
        q: 'Mein Graph ist vollständig leer. Was sollte ich zuerst prüfen?',
        a: 'Das Fenster. Zoomen Sie heraus oder nutzen Sie Auto-Fit, um sicherzustellen, dass der interessante Teil des Graphen nicht außerhalb des sichtbaren Rechtecks liegt. Wenn er immer noch leer ist, prüfen Sie den Ausdruck auf Tippfehler und prüfen Sie den Definitionsbereich — zum Beispiel zeichnet asin(x) jenseits von |x| > 1 nichts.',
      },
      {
        q: 'Wie mache ich einen Kreis rund statt gestreckt?',
        a: 'Geben Sie x und y denselben Maßstab — ein quadratisches Seitenverhältnis. Wenn eine x-Einheit und eine y-Einheit gleich viele Pixel einnehmen, zeichnen sich Kreise als Kreise und Steigungen lesen sich ehrlich.',
      },
      {
        q: 'Warum sieht y = sin(100*x) wie zufälliges Rauschen aus?',
        a: 'Ihre Periode ist π/50 ≈ 0.063, also packt ein breites Fenster Hunderte von Wellen auf den Bildschirm und die Abtastung kann sie nicht auflösen. Verengen Sie den x-Bereich, bis ein paar Perioden den Bildschirm füllen, und die echte Sinuswelle erscheint.',
      },
    ],
    related: [
      '/de/learn/getting-started-graphing-calculator/',
      '/de/learn/find-roots-and-zeros/',
      '/de/learn/end-behavior-of-polynomial-graphs/',
      '/de/learn/parametric-vs-cartesian/',
      '/de/learn/how-to-use-the-table-of-values/',
      '/de/learn/holes-in-rational-functions/',
      '/de/learn/reciprocal-trig-functions/',
    ],
  },
  {
    slug: 'find-vertex-of-parabola',
    reviewedOn: '2026-11-28',
    title: 'Den Scheitel einer Parabel auf dem Grafikrechner finden',
    description:
      'Den Scheitelpunkt einer Parabel finden: aus der Scheitelform ablesen, mit x = -b/2a berechnen oder per Extremum-Werkzeug markieren.',
    sections: [
      {
        heading: 'Kurz gesagt: Der Scheitel ist der Umkehrpunkt',
        body: [
          'Tippen Sie die Parabel — sagen wir x^2 - 4*x + 3 — in ein y = -Feld und suchen Sie den einen Punkt, an dem die Kurve umkehrt. Dieser Umkehrpunkt ist der Scheitel: der tiefste Punkt, wenn die Parabel sich nach oben öffnet, der höchste, wenn sie sich nach unten öffnet. Für x^2 − 4x + 3 sitzt er bei (2, −1), und Sie können ihn direkt vom Graphen ablesen.',
          'Vom Graphen abzulesen ist schnell, aber ungefähr — das Bild gibt Ihnen die Lage, nicht exakte Koordinaten. Dieser Artikel gibt Ihnen zwei exakte Methoden, Scheitelform und die −b/2a-Formel, plus einen Schieberegler-Trick, der den Scheitel sichtbar bewegen lässt, sodass Sie nie raten müssen.',
        ],
      },
      {
        heading: 'Die Scheitelform gibt Ihnen den Scheitel direkt',
        body: [
          'Eine Parabel, geschrieben als y = a(x − h)² + k, hat ihren Scheitel bei (h, k) — keine Berechnung nötig. In y = -(x - 1)^2 + 4 ist der Scheitel (1, 4): Der quadrierte Term ist nie positiv, also ist der ganze Ausdruck genau dann am größten, wenn das Quadrat null ist, bei x = 1. Das Vorzeichen von a sagt Ihnen, welche Art von Scheitel es ist: a > 0 öffnet sich nach oben (der Scheitel ist ein Minimum), a < 0 öffnet sich nach unten (ein Maximum).',
          'Sie können jede quadratische Funktion in Standardform durch quadratische Ergänzung umwandeln. Für x^2 − 4x + 3: Nehmen Sie die Hälfte von −4, quadrieren Sie sie, um 4 zu erhalten, und schreiben Sie um als (x² − 4x + 4) − 1 = (x − 2)² − 1. Da ist der Scheitel wieder bei (2, −1). Die beiden Formen beschreiben dieselbe Kurve — die Scheitelform legt die Antwort nur offen.',
        ],
      },
      {
        heading: 'Aus der Standardform: x = −b/2a',
        body: [
          'Für y = ax² + bx + c ist die x-Koordinate des Scheitels immer x = −b/2a, und die Symmetrieachse ist die senkrechte Gerade durch ihn. Nehmen Sie x^2 + 2*x - 3: Hier ist a = 1 und b = 2, also x = −2/2 = −1. Setzen Sie zurück ein — f(−1) = 1 − 2 − 3 = −4 — und der Scheitel ist (−1, −4). Zwei Schritte, kein Zeichnen nötig.',
          'Bestätigen Sie es im Rechner mit Auswerten-an-einem-Punkt: Werten Sie Ihren Ausdruck bei x = −b/2a aus und prüfen Sie, ob der y-Wert zu Ihrer Handrechnung passt. Es ist eine Zehn-Sekunden-Plausibilitätsprüfung, die Vorzeichenfehler in der Formel fängt, den klassischen Fehler hier.',
          'Die Symmetrieachse ist es auch wert, sie sich vorzustellen: Die Parabel ist ein Spiegelbild über die senkrechte Gerade x = −b/2a, also ist f(−b/2a + d) = f(−b/2a − d) für jedes d. Sie können diese Achse als parametrischen Ausdruck zeichnen (zum Beispiel x = −1, y = t) und beobachten, wie sie die Kurve in Spiegelhälften teilt.',
        ],
      },
      {
        heading: 'Beobachten Sie, wie er sich bewegt: Schieberegler',
        body: [
          'Tippen Sie a*(x - h)^2 + k in ein y = -Feld. Die Buchstaben a, h und k sind freie Buchstaben, also verwandelt der Rechner jeden in einen Schieberegler, den Sie ziehen können. Ziehen Sie h nach links und rechts, und der Scheitel gleitet waagrecht; ziehen Sie k, und er gleitet senkrecht; ziehen Sie a durch null und beobachten Sie, wie die Parabel von einem Minimum zu einem Maximum kippt — der Scheitel springt vom Boden der Kurve nach oben, wenn a das Vorzeichen wechselt.',
          'Das ist der schnellste Weg, Intuition für Transformationen aufzubauen: Der Scheitel von a(x − h)² + k ist immer (h, k), und die Schieberegler beweisen es live. Zur Prüfung setzen Sie a = 1, h = 2, k = −1 und bestätigen Sie, dass die Kurve zu x^2 − 4x + 3 wird — (x − 2)² − 1 ausmultipliziert ergibt genau das.',
        ],
      },
      {
        heading: 'Mit dem Extremum-Marker bestätigen',
        body: [
          'Der Scheitel einer Parabel ist auch ihr einziges lokales Extremum — und ihr globales, da die Arme gegen Unendlichkeit laufen. Die lokalen Min/Max-Marker des Analysebereichs finden den Scheitel also direkt: Setzen Sie einen Minimum-Marker auf x^2 - 4*x + 3, und er landet auf (2, −1). Für nach oben geöffnete Parabeln nutzen Sie den Minimum-Marker; für nach unten geöffnete den Maximum-Marker.',
          'Behandeln Sie den Marker als numerische Bestätigung und die Formeln als exakte Antwort: Der Marker berechnet aus dem abgetasteten Graphen, während −b/2a und die Scheitelform exakte Algebra sind. Beachten Sie die Arbeitsteilung mit dem allgemeinen Min/Max-Ablauf — der deckt Extrema vertrackterer Kurven ab, aber für Parabeln sind die Scheitelmethoden oben kürzer und exakt.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4*x + 3', 'x^2 + 2*x - 3', '-(x - 1)^2 + 4'],
    keyTakeaways: [
      'Der Scheitel ist der Umkehrpunkt der Parabel: ein Minimum, wenn a > 0 ist, ein Maximum, wenn a < 0 ist.',
      'In der Scheitelform a(x − h)² + k ist der Scheitel (h, k) — lesen Sie ihn direkt ab.',
      'In der Standardform ax² + bx + c sitzt der Scheitel bei x = −b/2a auf der Symmetrieachse.',
      'Tippen Sie a*(x - h)^2 + k, um ziehbare Schieberegler zu erhalten, die den Scheitel live bewegen.',
      'Der Min/Max-Marker des Analysebereichs landet exakt auf dem Scheitel — das Extremum einer Parabel ist global.',
    ],
    images: [
      {
        src: '/images/learn/find-vertex-of-parabola/graph-1.png',
        alt: 'Drei Parabeln y = x^2 - 4x + 3, y = x^2 + 2x - 3 und y = -(x-1)^2 + 4 zusammen gezeichnet, jede mit ihrem sichtbaren Scheitel.',
        caption:
          'Drei Parabeln zusammen gezeichnet. Die ersten beiden öffnen sich nach oben mit Scheiteln unten — (2, −1) und (−1, −4) —, während die dritte sich nach unten öffnet mit ihrem Scheitel oben, (1, 4).',
      },
      {
        src: '/images/learn/find-vertex-of-parabola/graph-2.png',
        alt: 'Die Parabel y = x^2 - 4x + 3 allein, die sich nach oben öffnet mit ihrem Scheitel bei (2, -1).',
        caption:
          'y = x^2 − 4x + 3 allein. Der Scheitel (2, −1) ist der tiefste Punkt der Kurve und sitzt auf der Symmetrieachse x = 2.',
      },
    ],
    faqs: [
      {
        q: 'Ist der Scheitel dasselbe wie das lokale Minimum oder Maximum?',
        a: 'Für eine Parabel ja. Ihr einziger Umkehrpunkt ist der Scheitel, und weil die Arme gegen Unendlichkeit laufen, ist er auch das globale Minimum (a > 0) oder globale Maximum (a < 0). Deshalb findet ihn der Extremum-Marker.',
      },
      {
        q: 'Meine quadratische Funktion ist in faktorisierter Form, etwa (x - 1)*(x - 5). Wo ist der Scheitel?',
        a: 'Nutzen Sie die Symmetrie: Die Nullstellen sind 1 und 5, also ist die x-Koordinate des Scheitels ihr Mittelpunkt, 3. Dann ist f(3) = (2)*(−2) = −4, was den Scheitel (3, −4) ergibt.',
      },
      {
        q: 'Funktioniert −b/2a für jede quadratische Funktion?',
        a: 'Ja — für jedes y = ax² + bx + c mit a ≠ 0. Aber wenn die Gleichung schon in Scheitelform a(x − h)² + k ist, überspringen Sie die Formel und lesen Sie (h, k) direkt ab.',
      },
    ],
    related: [
      '/de/math-functions/quadratic/',
      '/de/learn/solve-quadratic-equations/',
      '/de/learn/find-local-minimum-and-maximum/',
      '/de/learn/function-transformations/',
      '/de/learn/evaluate-functions-at-a-point/',
      '/de/learn/window-and-zoom-settings/',
      '/de/examples/projectile-motion/',
    ],
  },
  {
    slug: 'graph-inverse-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Umkehr-Trig-Funktionen zeichnen (Arkussinus, Arkuskosinus, Arkustangens)',
    description:
      'Zeichnen Sie Arkussinus, Arkuskosinus und Arkustangens mit asin(x), acos(x) und atan(x): Hauptwerte, Bogenmaß vs. Grad und Definitionsbereichsfallen.',
    sections: [
      {
        heading: 'Kurz gesagt: Tippen Sie asin, acos, atan',
        body: [
          'Tippen Sie asin(x) für Arkussinus, acos(x) für Arkuskosinus und atan(x) für Arkustangens. Die längeren Namen arcsin, arccos und arctan funktionieren auch — sie sind Aliase für dieselben Funktionen. Was Sie erhalten, sind drei kurze, bescheidene Kurven nahe dem Ursprung, und das ist richtig: Jede Umkehr-Trig-Funktion gibt genau einen Winkel pro Eingabe zurück, also ist ihr Graph ein einziger Ast.',
          'Eine Sache ist sofort zu klären: Der Rechner arbeitet im Bogenmaß. Die Ausgaben sind Winkel, gemessen im Bogenmaß, also ist asin(1) = π/2 ≈ 1.5708, nicht 90. Wenn Ihre Klasse in Grad arbeitet, ist die Umrechnung eine Multiplikation — weiter unten erklärt.',
        ],
      },
      {
        heading: 'Was Sie sehen: Drei kurze Kurven',
        body: [
          'y = asin(x) ist eine S-förmige Kurve durch den Ursprung, die von (−1, −π/2) bis (1, π/2) läuft — steil an den Enden, sanft in der Mitte. y = acos(x) ist ihr nach unten geneigtes Gegenstück: Sie fällt von (−1, π) bis (1, 0) und kreuzt die y-Achse bei (0, π/2). y = atan(x) ist die dehnbarste der drei — ein S durch den Ursprung, definiert für jedes x, das sich den waagrechten Asymptoten y = π/2 oben und y = −π/2 unten nähert, ohne sie je zu berühren.',
          'Merken Sie sie sich an exakten Punkten: asin(−1) = −π/2, asin(0) = 0, asin(1) = π/2; acos(0) = π/2; atan(1) = π/4. Jede Kurve ist die Spiegelung ihrer Eltern-Trig-Funktion — beschränkt auf ein monotones Stück — an der Geraden y = x. Deshalb macht asin sin rückgängig: Werten Sie sin(asin(0.5)) an einem Punkt aus und beobachten Sie, wie die Hin- und Rückfahrt exakt 0.5 ergibt.',
          'Wählen Sie das Fenster passend zur Familie: x von −2 bis 2 umrahmt asin und acos bequem, während atan eine breitere Ansicht verdient (sagen wir −10 bis 10), damit seine langen abflachenden Enden klar lesbar sind. Und Transformationen verhalten sich hier ehrlich — zeichnen Sie y = asin(2*x), und der Definitionsbereich schrumpft auf [−1/2, 1/2], weil |2x| ≤ 1 das ist, was die Funktion verlangt. Die Algebra sagt Ihnen immer, wo die Kurve leben darf.',
        ],
      },
      {
        heading: 'Warum die Graphen aufhören: Definitionsbereiche und Hauptwerte',
        body: [
          'asin und acos akzeptieren nur Eingaben zwischen −1 und 1, weil kein Winkel einen Sinus oder Kosinus außerhalb dieses Bereichs hat. Tippen Sie asin(2), und Sie erhalten nichts — keine Fehlfunktion des Rechners, nur einen leeren Graphen, weil die Funktion dort wirklich keinen Wert hat. atan hat keine solche Einschränkung: Jede reelle Eingabe erzeugt einen Winkel, weshalb seine Kurve über die volle Breite des Bildschirms läuft.',
          'Die „Hauptwert"-Idee ist der Grund, warum Sie eine Kurve statt unendlich vieler sehen. Unendlich viele Winkel teilen denselben Sinus, aber eine Funktion muss pro Eingabe genau eine Ausgabe zurückgeben — also gibt asin den Winkel in [−π/2, π/2] zurück, acos den in [0, π] und atan den in (−π/2, π/2). Deshalb wird jede Elternfunktion zuerst auf ein Intervall beschränkt, in dem sie den Waagrechtlinientest besteht: sin auf [−π/2, π/2] ist eineindeutig, also hat es dort eine echte Umkehrung.',
        ],
      },
      {
        heading: 'Bogenmaß rein, Bogenmaß raus — in Grad umrechnen',
        body: [
          'Weil die Trig-Funktionen des Rechners Bogenmaß nehmen, halten Sie Ihre Eingaben im Bogenmaß, wenn Sie verketten: asin(sin(1)) ist sinnvoll, wenn 1 ein Bogenmaß ist. Die Eingabe von asin selbst ist ein Verhältnis — Gegenkathete durch Hypotenuse, sagen wir —, also trägt sie überhaupt keine Einheiten; die Einheitenfrage beißt nur auf dem Weg hinaus.',
          'Um eine Antwort in Grad abzulesen, multiplizieren Sie die Ausgabe mit 180/pi. Tippen Sie asin(0.5)*180/pi, und der Rechner gibt 30 zurück — den vertrauten Winkel, dessen Sinus 1/2 ist. Und wenn ein Problem nach „dem Winkel, dessen Sinus 0.5 ist" fragt und 30° erwartet, ist die 0.5236 des Rechners dieselbe Antwort im Bogenmaß.',
        ],
      },
      {
        heading: 'Selbstprüfung: Die Hin- und Rückfahrt',
        body: [
          'Der schnellste Weg, diesen Graphen zu vertrauen, ist die Hin- und Rückfahrt: Nehmen Sie x = 0.5, werten Sie asin(0.5) ≈ 0.5236 aus und werten Sie dann sin dieses Ergebnisses aus — Sie erhalten 0.5 zurück. Machen Sie dasselbe mit acos und atan. Wenn die Verkettung Ihre Startzahl zurückgibt, machen sowohl die Funktion als auch der Graph ihre Arbeit.',
          'Eine Feinheit, die es wert ist, gekannt zu werden: Die Hin- und Rückfahrt funktioniert nur in einer Reihenfolge auf dem Hauptbereich. asin(sin(x)) = x gilt für x in [−π/2, π/2], aber außerhalb dieses Intervalls erhalten Sie stattdessen den äquivalenten Winkel innerhalb des Bereichs — die Funktion landet immer auf ihrem Hauptast. Für eine eindrucksvolle Demo zeichnen Sie y = asin(sin(x)): Die Hauptwertregel faltet die Sinuswelle zu einer perfekten Dreieckswelle. Das ist keine Rechnermacke; es ist die Definition, die ihre Arbeit tut.',
        ],
      },
    ],
    tryExpressions: ['asin(x)', 'acos(x)', 'atan(x)'],
    keyTakeaways: [
      'Tippen Sie asin(x), acos(x), atan(x) — arcsin, arccos und arctan sind Aliase für dieselben Funktionen.',
      'Jeder Graph ist ein einziger Hauptast: asin → [−π/2, π/2], acos → [0, π], atan → (−π/2, π/2).',
      'asin und acos sind nur für |x| ≤ 1 definiert; atan ist überall definiert, mit waagrechten Asymptoten y = ±π/2.',
      'Ausgaben sind im Bogenmaß — multiplizieren Sie mit 180/pi für Grad.',
      'Prüfen Sie mit der Hin- und Rückfahrt: sin(asin(0.5)) = 0.5.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-1.png',
        alt: 'Graphen von y = asin(x), y = acos(x) und y = atan(x) zusammen gezeichnet nahe dem Ursprung.',
        caption:
          'Die drei Umkehr-Trig-Funktionen zusammen: asin steigt durch den Ursprung, acos fällt von (−1, π) bis (1, 0), und atan dehnt sich weit mit waagrechten Asymptoten bei y = ±π/2.',
      },
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-2.png',
        alt: 'Graph von y = asin(x) allein, eine S-förmige Kurve von (-1, -pi/2) bis (1, pi/2) durch den Ursprung.',
        caption:
          'y = asin(x) allein — der Hauptast des Arkussinus. Eine Eingabe, ein Winkel: Die Kurve läuft von (−1, −π/2) bis (1, π/2) und hört auf, wo der Definitionsbereich endet.',
      },
    ],
    faqs: [
      {
        q: 'Warum hört mein Arkussinus-Graph bei x = 1 auf?',
        a: 'Weil Arkussinus nur für Eingaben von −1 bis 1 definiert ist — kein Winkel hat einen Sinus außerhalb dieses Bereichs. Der Graph endet, wo die Funktion endet; nichts fehlt.',
      },
      {
        q: 'Wie erhalte ich Grad-Antworten statt Bogenmaß?',
        a: 'Multiplizieren Sie die Ausgabe mit 180/pi. Zum Beispiel gibt asin(0.5)*180/pi 30, das Gradmaß des Winkels, dessen Sinus 1/2 ist.',
      },
      {
        q: 'Kann ich die anderen Äste des Arkussinus sehen, nicht nur den Hauptast?',
        a: 'Jeder Ast ist selbst eine Funktion, also können Sie sie getrennt zeichnen: asin(x) + 2*pi zeichnet den Ast, der um eine volle Drehung nach oben verschoben ist. Sie alle erfüllen sin(y) = x — der Rechner nutzt standardmäßig den Hauptast, wie jedes Standard-asin.',
      },
    ],
    related: [
      '/de/learn/graph-inverse-functions/',
      '/de/math-functions/sine/',
      '/de/math-functions/cosine/',
      '/de/math-functions/tangent/',
      '/de/learn/asymptotes-explained/',
      '/de/learn/function-transformations/',
      '/de/learn/amplitude-period-phase-shift/',
    ],
  },
  {
    slug: 'graph-vertical-line',
    reviewedOn: '2026-11-28',
    title: 'Eine senkrechte Gerade (x = a) auf dem Grafikrechner zeichnen',
    description:
      'Zeichnen Sie die senkrechte Gerade x = a mit einem parametrischen Ausdruck (x = 3, y = t): Warum das y = -Feld sich weigert, plus t-Bereichssteuerung.',
    sections: [
      {
        heading: 'Kurz gesagt: Gehen Sie parametrisch',
        body: [
          'Tippen Sie x = 3 in ein y = -Feld, und der Rechner weigert sich — korrekterweise. Diese Felder erwarten die rechte Seite von y = f(x), und x = 3 ist keine. Die Antwort ist ein parametrischer Ausdruck: Fügen Sie einen hinzu, setzen Sie x = 3 und y = t und geben Sie t einen Bereich wie −5 bis 5. Heraus kommt eine perfekte senkrechte Gerade bei x = 3.',
          'Warum funktioniert das? Ein parametrischer Ausdruck zeichnet die Punkte (x(t), y(t)), während t variiert. Mit x fest auf 3 und y = t, das seinen Bereich durchläuft, hat jeder gezeichnete Punkt die x-Koordinate 3 — genau das, was die senkrechte Gerade x = 3 ist. In der Oberfläche heißt das: Wählen Sie die parametrische Art, tippen Sie 3 in das x(t)-Feld, t in das y(t)-Feld und setzen Sie den t-Bereich so, dass er das Segment abdeckt, das Sie wollen.',
        ],
      },
      {
        heading: 'Warum das y = -Feld es nicht kann: Es ist keine Funktion',
        body: [
          'Ein y = -Feld zeichnet Funktionen: Regeln, die jedem x-Wert genau einen y-Wert zuordnen. Die senkrechte Gerade x = 3 ordnet dem einzigen x-Wert 3 unendlich viele y-Werte zu, also besteht sie den Vertikallinientest spektakulär nicht — sie ist genau das Beispiel, nach dem der Test benannt ist. Kein Ausdruck der Form y = f(x) kann sie je zeichnen, auf keinem Rechner.',
          'Das ist Mathematik, kein fehlendes Merkmal. Die Lösung ist, aufzuhören, in „y in Abhängigkeit von x" zu denken, und zur parametrischen Sichtweise zu wechseln, in der x und y beide in Abhängigkeit von t beschrieben werden und keines vom anderen abhängt.',
        ],
      },
      {
        heading: 'Die Länge mit dem t-Bereich steuern',
        body: [
          'Ihre senkrechte Gerade ist nur so lang wie die Reise von t. Wenn y = t von t = −5 bis t = 5 läuft, erstreckt sich das Segment von y = −5 bis y = 5 — eine Gerade, zehn Einheiten hoch, zentriert auf der x-Achse. Jeder parametrische Ausdruck trägt seinen eigenen t-Bereich (tMin und tMax), also passen Sie diese beiden Zahlen an, um genau das Segment zu umrahmen, das Sie wollen.',
          'Zwei praktische Hinweise: Wenn die Gerade abgeschnitten aussieht, ist der t-Bereich schmaler als Ihr Fenster — erweitern Sie ihn (probieren Sie −10 bis 10), damit die Gerade die Ansicht füllt. Und die Gerade ist vollkommen gerade, egal was passiert, weil x sich nie ändert, während t variiert; hier gibt es kein Abtastungsartefakt, um das Sie sich sorgen müssten. Auch die Richtung des Bereichs spielt keine Rolle: y = t von 5 hinunter bis −5 zeichnet exakt dasselbe Segment wie −5 bis 5, da die Menge der gezeichneten Punkte identisch ist. Und nichts hindert Sie daran, mehrere hinzuzufügen: Wenn Sie tan(x) über ein breites Fenster untersuchen, fügen Sie x = -pi/2 und x = pi/2 als zwei separate parametrische Ausdrücke hinzu, und jede Asymptote erhält ihren Markstein.',
          'Beachten Sie die Asymmetrie zu waagrechten Geraden: y = 3 ist eine vollkommen gute Funktion, also tippt sie sich direkt in ein y = -Feld. Senkrechte Geraden brauchen die parametrische Tür; waagrechte Geraden gehen durch die Vordertür.',
        ],
      },
      {
        heading: 'Wo sich senkrechte Geraden bezahlt machen',
        body: [
          'Senkrechte Geraden sind die Nebenrollen des Zeichnens: Asymptoten, Grenzen und Symmetrieachsen. Untersuchen Sie y = tan(x)? Setzen Sie eine parametrische Gerade x = pi/2 daneben, und die Asymptote wird zu einem sichtbaren Markstein statt einer unsichtbaren Idee. Arbeiten Sie mit einer Parabel? Ihre Symmetrieachse x = −b/2a zeichnet sich als parametrische Gerade, die die Kurve in Spiegelhälften teilt.',
          'Sie markieren auch Definitionsbereichsgrenzen, wenn Sie stückweise Funktionen zeichnen — ein parametrischer Ausdruck pro Grenze, beim x-Wert, an dem die Regel wechselt —, und eine Ungleichung wie x > 2 schraffiert die Halbebene, die eine senkrechte Grenze erzeugt. Eine senkrechte Gerade stiehlt nie die Show, aber die Graphen um sie herum werden viel leichter lesbar.',
        ],
      },
      {
        heading: 'Schnittpunkte mit einer senkrechten Geraden ablesen',
        body: [
          'Zeichnen Sie x = 3 über eine beliebige Kurve, und das Schnittpunkt-Werkzeug markiert genau, wo sie sich treffen — was einfach der Wert der Funktion bei x = 3 ist. Es ist die grafische Version, f(3) auszuwerten, und eine praktische Art, einen Wert von einem überfüllten Graphen abzulesen, ohne entlang der Kurve zu verfolgen. Bestätigen Sie es mit der Wertetabelle bei x = 3, wenn Sie möchten; die Zahlen stimmen überein.',
          'Kombinieren Sie das mit der Umkehrfunktionen-Idee: y = f(x) an der Geraden y = x zu spiegeln vertauscht die Rollen der Koordinaten und verwandelt senkrechte Geraden in waagrechte und umgekehrt. Sobald Sie sich wohlfühlen, x = a parametrisch zu zeichnen, öffnet sich die ganze Familie der „keine Funktion von x"-Graphen — Umkehrrelationen und ihre Verwandten — durch dieselbe parametrische Tür.',
        ],
      },
    ],
    tryExpressions: ['3', 't'],
    keyTakeaways: [
      'Ein y = -Feld kann x = a nicht zeichnen — es ist keine Funktion von x (ein x, unendlich viele y).',
      'Die Antwort: ein parametrischer Ausdruck mit x = 3 und y = t.',
      'Der t-Bereich (tMin bis tMax) setzt die Länge des Segments — erweitern Sie ihn, um das Fenster zu füllen.',
      'Nutzen Sie senkrechte Geraden für Asymptoten, Symmetrieachsen (x = −b/2a) und stückweise Definitionsbereichsgrenzen.',
      'Eine Kurve mit x = a zu schneiden liest den Wert der Funktion bei x = a ab.',
    ],
    images: [
      {
        src: '/images/learn/graph-vertical-line/graph-1.png',
        alt: 'Die senkrechte Gerade x = 3, gezeichnet als parametrischer Ausdruck mit x = 3 und y = t.',
        caption:
          'Die senkrechte Gerade x = 3, gezeichnet als parametrischer Ausdruck (x = 3, y = t). Kein y = -Feld könnte das erzeugen — die parametrische Art macht senkrechte Geraden erst möglich.',
      },
      {
        src: '/images/learn/graph-vertical-line/graph-2.png',
        alt: 'Die parametrische senkrechte Gerade x = 3, die das sichtbare Fenster umspannt, mit y = t von -5 bis 5 laufend.',
        caption:
          'Dieselbe parametrische senkrechte Gerade x = 3, mit dem t-Bereich von −5 bis 5 gesetzt. tMin und tMax zu erweitern verlängert das Segment; die x-Koordinate bleibt fest bei 3.',
      },
    ],
    faqs: [
      {
        q: 'Warum akzeptiert der Rechner x = 3 im y = -Feld nicht?',
        a: 'Das Feld erwartet die rechte Seite von y = f(x) — ein y pro x. Die Gerade x = 3 gibt unendlich viele y-Werte für x = 3, also kann kein Funktionsausdruck sie beschreiben. Deshalb existiert die parametrische Art.',
      },
      {
        q: 'Wie mache ich die senkrechte Gerade länger oder kürzer?',
        a: 'Ändern Sie den t-Bereich des parametrischen Ausdrucks. Mit y = t läuft die Gerade von y = tMin bis y = tMax — t von −10 bis 10 gibt also eine Gerade, zwanzig Einheiten hoch.',
      },
      {
        q: 'Kann ich finden, wo x = 3 meine Kurve trifft?',
        a: 'Ja — zeichnen Sie beide und nutzen Sie dann den Schnittpunkt-Marker aus dem Analysebereich. Der Treffpunkt ist (3, f(3)), der Wert der Funktion bei x = 3.',
      },
    ],
    related: [
      '/de/learn/parametric-vs-cartesian/',
      '/de/learn/graph-inverse-functions/',
      '/de/learn/what-is-a-function/',
      '/de/learn/asymptotes-explained/',
      '/de/learn/find-intersection-of-two-graphs/',
      '/de/learn/find-vertex-of-parabola/',
      '/de/learn/graph-piecewise-functions/',
    ],
  },
];
