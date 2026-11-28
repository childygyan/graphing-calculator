/**
 * French learn articles for the /fr/learn/ hub — hand-written educational
 * prose.
 *
 * Mirrors `src/data/seo/learn.ts` exactly: same exported name
 * (LEARN_ARTICLES), same TS type (imported from '../types.js'), same slugs,
 * same `reviewedOn` dates, same `tryExpressions` (MATH — never translated).
 * Translated: title, description, sections, keyTakeaways, faqs. `related`
 * arrays carry the `/fr/` prefix.
 *
 * Every fact here is mathematically certain. No fabricated statistics,
 * studies, ratings, or popularity claims.
 */

import type { LearnArticle } from '../types.js';

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'what-is-a-function',
    reviewedOn: '2026-11-28',
    title: 'Qu’est-ce qu’une fonction ? Domaine, ensemble d’arrivée et notation',
    description:
      'Apprenez ce qu’est une fonction : entrées, sorties, domaine, ensemble ' +
      'd’arrivée et notation f(x) — avec des exemples concrets à tracer vous-même.',
    sections: [
      {
        heading: 'Une fonction est une règle assortie d’une promesse',
        body: [
          'Une fonction est une règle qui prend chaque valeur d’entrée et lui attribue exactement une valeur de sortie. Ce mot « exactement » fait tout le travail : une fonction ne peut jamais attribuer deux sorties différentes à la même entrée. Si vous entrez x = 2, elle vous renvoie une réponse, et si vous entrez 2 à nouveau demain, vous obtenez la même. Les mathématiciens appellent cette exigence le caractère « bien défini », et c’est ce qui sépare les fonctions des relations plus lâches entre grandeurs.',
          'Prenez f(x) = x^2. L’entrée 3 produit la sortie 9, et l’entrée −3 produit aussi 9. C’est parfaitement acceptable — deux entrées différentes peuvent partager une sortie. Ce qui ne serait pas acceptable, c’est que la règle attribue à la fois 9 et 10 à l’entrée 3. Alors la règle ne serait plus du tout une fonction.',
        ],
      },
      {
        heading: 'La notation f(x) et ce qu’elle signifie',
        body: [
          'L’expression f(x) se lit « f de x » et nomme la sortie de la fonction f quand l’entrée vaut x. La lettre f n’est qu’un nom ; vous pourriez tout aussi bien utiliser g, h ou coutDe. Écrire f(x) = 2*x + 1 signifie : la fonction f calcule sa sortie en doublant son entrée et en ajoutant un. Alors f(4) = 9, f(−1) = −1, et ainsi de suite.',
          'Cette notation devient puissante quand on compare des fonctions. Si g(x) = x^2, alors f(g(2)) = f(4) = 9 — vous avez injecté la sortie de g dans f. Enchaîner ainsi des fonctions s’appelle la composition, et la notation permet de suivre exactement quelle règle s’applique à quelle valeur. Elle permet aussi de parler de la fonction entière d’un coup (« f est croissante ») plutôt que de valeurs isolées.',
        ],
      },
      {
        heading: 'Domaine : l’ensemble des entrées autorisées',
        body: [
          'Toute fonction a un domaine : l’ensemble des valeurs d’entrée qu’elle accepte. Pour f(x) = x^2, tout nombre réel est autorisé, donc le domaine est l’ensemble des réels. Mais g(x) = sqrt(x) refuse les entrées négatives — aucun réel n’a un carré négatif — donc son domaine est x ≥ 0.',
          'Parfois le domaine est restreint par la règle elle-même, parfois par la situation modélisée. La fonction h(x) = 1/x exclut x = 0, car la division par zéro est indéfinie. Et si une fonction modélise le prix de n pommes, son domaine naturel pourrait être les entiers 1, 2, 3, …, même si la formule 2.5*n accepterait volontiers des entrées fractionnaires. Quand vous travaillez avec une fonction, sachez toujours quelles entrées elle peut réellement prendre.',
        ],
      },
      {
        heading: 'Ensemble d’arrivée : l’ensemble des sorties produites',
        body: [
          'L’ensemble d’arrivée (ou image) est l’ensemble des valeurs de sortie que la fonction produit réellement quand l’entrée parcourt le domaine. Pour f(x) = x^2, élever au carré ne donne jamais un nombre négatif, et tout nombre non négatif apparaît comme un carré (le carré de sa racine carrée). L’ensemble d’arrivée est donc l’ensemble des nombres y ≥ 0.',
          'Domaine et ensemble d’arrivée répondent à des questions différentes : le domaine demande « que puis-je entrer ? » et l’ensemble d’arrivée demande « que peut-il sortir ? » Pour f(x) = 2*x + 1, les deux sont l’ensemble des réels, car doubler puis décaler peut atteindre n’importe quelle valeur réelle. Pour f(x) = sin(x), le domaine est l’ensemble des réels mais l’ensemble d’arrivée n’est que [−1, 1], puisque l’onde sinusoïdale oscille entre −1 et 1 pour toujours. Remarquer l’ensemble d’arrivée aide à lire un graphe : c’est exactement l’étendue verticale de la courbe.',
        ],
      },
      {
        heading: 'Tout cela lu sur un graphe',
        body: [
          'Un graphe montre directement une fonction : chaque point (x, y) de la courbe dit f(x) = y. Le domaine est l’ombre de la courbe sur l’axe des x — l’étendue horizontale des points qui apparaissent réellement. L’ensemble d’arrivée est l’ombre sur l’axe des y. Si la courbe se brise ou s’arrête, ces ruptures apparaissent comme des trous dans le domaine.',
          'Il existe aussi un test rapide : le test de la droite verticale. Si chaque droite verticale que vous tracez coupe la courbe au plus une fois, la courbe représente une fonction — car chaque x a au plus un y. Un cercle échoue à ce test (une droite verticale passant par son centre le rencontre deux fois), voilà pourquoi un cercle complet n’est pas le graphe d’une seule fonction. Essayez d’entrer les expressions ci-dessous dans la calculatrice graphique, ajustez la fenêtre d’affichage et lisez vous-même chaque domaine et chaque ensemble d’arrivée.',
        ],
      },
      {
        heading: 'Exemple résolu : domaine et ensemble d’arrivée de f(x) = sqrt(x − 2)',
        body: [
          'Prenez f(x) = sqrt(x − 2) et tapez sqrt(x - 2) dans la calculatrice. La racine carrée refuse les entrées négatives, donc l’expression sous la racine doit vérifier x − 2 ≥ 0, ce qui donne x ≥ 2. Le domaine est [2, ∞) — et le graphe le confirme : la courbe commence en x = 2 et file vers la droite, sans rien à gauche.',
          'Lisez maintenant l’ensemble d’arrivée à partir des valeurs. f(2) = sqrt(0) = 0, f(3) = sqrt(1) = 1, f(6) = sqrt(4) = 2, f(11) = sqrt(9) = 3. Les sorties partent de 0 et grimpent sans fin, donc l’ensemble d’arrivée est y ≥ 0. Vérifiez-le sur le graphe : la courbe commence au point (2, 0) et monte toujours, sans jamais passer sous l’axe des x.',
          'Essayez vous-même : remplacez le 2 par un 5 en tapant sqrt(x - 5). Toute la courbe glisse de 3 unités vers la droite, le domaine devient x ≥ 5, et le point de départ se déplace en (5, 0) — tandis que l’ensemble d’arrivée reste y ≥ 0. Changez un seul nombre, et le domaine suit immédiatement.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sqrt(x)', '1/x', 'sin(x)'],
    keyTakeaways: [
      'Une fonction attribue exactement une sortie à chaque entrée — cette promesse de sortie unique est sa propriété définissante.',
      'f(x) se lit « f de x » : la sortie de f à l’entrée x. La composition f(g(x)) enchaîne deux règles.',
      'Le domaine est l’ensemble des entrées autorisées ; la division par zéro et les racines carrées de négatifs sont les restrictions classiques.',
      'L’ensemble d’arrivée est l’ensemble des sorties réellement produites — l’étendue verticale de son graphe.',
      'Le test de la droite verticale décide si une courbe est une fonction : toute droite verticale la coupe au plus une fois.',
    ],
    faqs: [
      {
        q: 'Un cercle est-il une fonction ?',
        a: 'Non — un cercle complet n’est pas le graphe d’une fonction, car certaines droites verticales le coupent deux fois (échec au test de la droite verticale). En revanche, la moitié supérieure d’un cercle l’est : y = sqrt(r^2 − x^2) attribue à chaque x exactement un y, et il en va de même pour la moitié inférieure y = −sqrt(r^2 − x^2).',
      },
      {
        q: 'Quelle est la différence entre le domaine et l’ensemble d’arrivée ?',
        a: 'Le domaine est l’ensemble des entrées qu’une fonction accepte ; l’ensemble d’arrivée est l’ensemble des sorties qu’elle produit réellement. Pour sin(x), le domaine est l’ensemble des réels tandis que l’ensemble d’arrivée est [−1, 1].',
      },
      {
        q: 'Deux entrées différentes peuvent-elles donner la même sortie ?',
        a: 'Oui. Une fonction doit donner à chaque entrée exactement une sortie, mais des entrées différentes peuvent partager une sortie — par exemple, f(x) = x^2 donne f(3) = f(−3) = 9.',
      },
      {
        q: 'Quel est le domaine de f(x) = sqrt(x − 2) ?',
        a: 'x ≥ 2. La racine carrée exige une entrée non négative, donc x − 2 doit être au moins égal à 0. Sur le graphe, la courbe commence en (2, 0) et file vers la droite, sans rien à gauche de x = 2.',
      },
      {
        q: 'Comment lire l’ensemble d’arrivée sur un graphe ?',
        a: 'Regardez l’étendue verticale de la courbe — son ombre sur l’axe des y. Pour f(x) = sqrt(x − 2), la courbe commence en y = 0 et monte toujours, donc l’ensemble d’arrivée est y ≥ 0.',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/square-root/',
      '/fr/math-functions/reciprocal/',
      '/fr/examples/logistic-growth/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-derivatives',
    reviewedOn: '2026-11-28',
    title: 'Dérivées : comprendre le taux de variation et la pente',
    description:
      'Ce que mesure une dérivée, comment elle donne la pente d’une courbe, et comment y lire ' +
      'croissance, décroissance et points extrêmes.',
    sections: [
      {
        heading: 'La dérivée mesure la vitesse de variation',
        body: [
          'La dérivée d’une fonction est une nouvelle fonction qui indique, en chaque point, à quelle vitesse la fonction d’origine varie. Si f(x) décrit une grandeur — position, prix, population — alors f′(x), la dérivée en x, est le taux auquel cette grandeur varie quand l’entrée vaut x. Une dérivée positive signifie que la grandeur augmente ; une négative, qu’elle diminue ; une nulle, qu’elle est momentanément plate.',
          'Concrètement, f′(x) est la pente de la tangente à la courbe en x. Zoomez suffisamment près sur presque n’importe quelle courbe lisse et elle ressemble à une droite — la tangente — dont l’inclinaison est la dérivée. Voilà pourquoi la dérivée a en même temps un sens géométrique et un sens physique : pente sur le graphe, taux de variation dans le monde réel.',
        ],
      },
      {
        heading: 'Taux de variation moyen vs instantané',
        body: [
          'Sur un intervalle, le taux de variation moyen de f entre x = a et x = b vaut (f(b) − f(a)) / (b − a) — la pente de la sécante entre les deux points. C’est exactement ainsi qu’on calcule une vitesse moyenne : distance parcourue divisée par temps écoulé. Mais cela ne dit rien de ce qui s’est passé entre a et b.',
          'Le taux de variation instantané est ce qu’on obtient quand on fait tendre l’intervalle vers zéro : la limite de (f(a+h) − f(a)) / h quand h tend vers zéro. Cette limite, quand elle existe, est f′(a). En pratique, la calculatrice calcule les dérivées numériquement à partir de cette idée, et vous pouvez regarder la sécante basculer vers la tangente à mesure que l’intervalle se rétrécit. Le taux instantané, c’est ce qu’affiche le compteur de vitesse ; le taux moyen, ce qu’affiche l’ordinateur de bord.',
        ],
      },
      {
        heading: 'Lire la croissance et la décroissance',
        body: [
          'Le signe de la dérivée indique le comportement de la fonction. Là où f′(x) > 0, la fonction est croissante — le graphe monte de gauche à droite. Là où f′(x) < 0, elle est décroissante. Là où f′(x) = 0, la tangente est horizontale, et la fonction ne monte ni ne descend momentanément.',
          'Prenez f(x) = x^2. Sa dérivée est f′(x) = 2*x, négative pour x < 0 et positive pour x > 0. Et en effet, la parabole descend vers l’origine depuis la gauche et remonte vers la droite. Pour f(x) = sin(x), la dérivée est cos(x) : l’onde sinusoïdale monte là où le cosinus est positif et descend là où il est négatif, avec des sommets plats exactement là où cos(x) = 0.',
        ],
      },
      {
        heading: 'Points critiques et extrêmes locaux',
        body: [
          'Les points où f′(x) = 0 ou où la dérivée n’existe pas s’appellent points critiques, et ce sont les candidats aux maxima et minima locaux — les sommets et les vallées de la courbe. En x = 0, f(x) = x^2 a pour dérivée 2*x = 0, et (0, 0) est bien le fond de la parabole : la fonction descend, s’aplatit, puis remonte.',
          'Mais une dérivée nulle ne garantit pas un sommet ou une vallée. Pour f(x) = x^3, la dérivée est 3*x^2, nulle en x = 0 — pourtant la fonction traverse ce point en ligne droite, s’aplatissant un instant en un point d’inflexion avant de continuer à monter. Pour classer un point critique, regardez si la dérivée change de signe autour de lui : si elle passe du négatif au positif, c’est un minimum local ; du positif au négatif, un maximum local ; si elle ne change pas de signe, ce n’est ni l’un ni l’autre.',
        ],
      },
      {
        heading: 'La dérivée seconde et la concavité',
        body: [
          'Dériver deux fois donne f′′(x), la dérivée seconde — le taux de variation du taux de variation. Géométriquement, elle décrit la concavité : là où f′′(x) > 0, la courbe se creuse vers le haut comme une coupe (concave vers le haut), et là où f′′(x) < 0, elle se courbe vers le bas comme une bouche triste (concave vers le bas).',
          'Pour f(x) = x^3, la dérivée seconde est f′′(x) = 6*x : négative à gauche de l’origine, positive à droite. La cubique se courbe vers le bas à gauche, vers le haut à droite, et change de concavité en x = 0 — ce changement est un point d’inflexion. La concavité complète le portrait de la forme d’une courbe une fois que la dérivée première a indiqué où elle monte et descend.',
        ],
      },
      {
        heading: 'Exemple résolu : la dérivée de f(x) = x² en x = 3',
        body: [
          'Tapez x^2 dans la calculatrice et ouvrez l’outil de tangente du panneau d’analyse. Glissez le point de tangence jusqu’à x = 3 et lisez la pente : elle vaut 6. Ce nombre est la dérivée f′(3) — le taux de variation instantané de x² en x = 3.',
          'Vérifiez-le à la main avec la règle de la puissance : la dérivée de x² est 2x, et 2 × 3 = 6, exactement ce que l’outil indique. Essayez ensuite x = 1 : l’outil devrait afficher 2, et 2 × 1 = 2. En x = 0, la tangente est horizontale avec une pente de 0 — le fond de la parabole, là où la fonction cesse de descendre et commence à monter.',
          'Essayez maintenant une courbe à deux points de retournement : tapez x^3 - 3*x et glissez la tangente le long de la courbe. La pente vaut 0 en x = −1 et en x = 1 — le sommet et la vallée — et elle est négative entre les deux, là où la courbe descend. Ces deux points de pente nulle sont exactement là où la fonction change de sens.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'sin(x)', 'exp(x)', 'x^2 * sin(x)'],
    keyTakeaways: [
      'La dérivée f′(x) est le taux de variation instantané de f en x — la pente de la tangente.',
      'Dérivée positive = croissante, négative = décroissante, nulle = momentanément plate.',
      'Les points critiques (où f′ = 0 ou n’existe pas) sont les candidats aux maxima et minima locaux ; le changement de signe de f′ les classe.',
      'Une dérivée nulle ne marque pas toujours un extrême — x^3 a f′(0) = 0 mais continue de monter à travers un point d’inflexion.',
      'La dérivée seconde f′′ décrit la concavité : coupe vers le haut là où elle est positive, vers le bas là où elle est négative.',
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre taux de variation moyen et instantané ?',
        a: 'Le taux moyen sur [a, b] vaut (f(b) − f(a)) / (b − a), la pente de la sécante entre les extrémités. Le taux instantané en a est la limite de ce quotient quand l’intervalle se réduit à zéro — la pente de la tangente, c’est-à-dire f′(a).',
      },
      {
        q: 'Si la dérivée est nulle en un point, est-ce toujours un maximum ou un minimum ?',
        a: 'Non. Une dérivée nulle fait seulement du point un point critique. Pour f(x) = x^3, f′(0) = 0 mais la fonction continue d’augmenter à travers x = 0 (un point d’inflexion). Vérifiez si f′ change de signe de part et d’autre pour classer le point.',
      },
      {
        q: 'Que dit la dérivée seconde ?',
        a: 'Elle décrit la concavité : là où f′′(x) > 0, la courbe se creuse vers le haut (concave vers le haut), et là où f′′(x) < 0, elle se courbe vers le bas (concave vers le bas). Les points où la concavité change sont des points d’inflexion.',
      },
      {
        q: 'Quelle est la dérivée de x² en x = 3 ?',
        a: '6. La dérivée de x² est 2x, et 2 × 3 = 6. L’outil de tangente de la calculatrice en x = 3 indique la même pente.',
      },
      {
        q: 'Comment trouver où une fonction est croissante ?',
        a: 'Cherchez là où la dérivée est positive. Sur le graphe, c’est là où la courbe monte de gauche à droite ; avec l’outil de tangente, c’est là où la pente affichée est supérieure à zéro.',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/learn/understanding-integrals/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/cubic/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/exponential/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-integrals',
    reviewedOn: '2026-11-28',
    title: 'Intégrales et aire sous une courbe',
    description:
      'Intégrales définies : l’aire signée sous une courbe, le théorème fondamental qui les ' +
      'relie aux dérivées, et quand les utiliser.',
    sections: [
      {
        heading: 'Une intégrale mesure une quantité accumulée',
        body: [
          'L’intégrale définie ∫ₐᵇ f(x) dx mesure l’accumulation totale de f entre a et b. Si f(x) est un taux — vitesse, pluie par heure, euros par article — alors l’intégrale de ce taux sur un intervalle est la quantité totale : distance totale, pluie totale, coût total. L’intégration additionne une infinité de morceaux infinitésimaux, dx, chacun pondéré par f(x).',
          'L’image la plus directe est géométrique : quand f(x) est positive sur [a, b], l’intégrale égale l’aire enfermée par la courbe, l’axe des x et les droites verticales x = a et x = b. Toute application des intégrales est une version de cette idée — l’aire d’abord, l’accumulation en général.',
        ],
      },
      {
        heading: 'Aire signée : pourquoi une aire peut être négative',
        body: [
          'Quand la courbe plonge sous l’axe des x, l’intégrale compte cette région comme une aire négative. L’intégrale est une aire signée : les régions au-dessus de l’axe s’ajoutent, celles en dessous se soustraient. Ainsi ∫₀^{2π} sin(x) dx = 0, car la bosse positive de 0 à π et le creux négatif de π à 2π ont exactement la même aire et s’annulent.',
          'Cette annulation est une fonctionnalité, pas un bogue : elle reflète une vraie physique. Si la vitesse est positive pendant la première moitié d’un trajet et négative pendant la seconde, l’intégrale donne le déplacement (la variation nette de position), qui peut être nul même si le compteur kilométrique a tourné. Si vous voulez l’aire totale sans tenir compte du signe, intégrez |f(x)| ou intégrez séparément les parties positive et négative.',
        ],
      },
      {
        heading: 'Le théorème fondamental du calcul différentiel et intégral',
        body: [
          'Le théorème fondamental du calcul lie intégrales et dérivées comme des inverses. Si F est une primitive de f — c’est-à-dire F′(x) = f(x) — alors ∫ₐᵇ f(x) dx = F(b) − F(a). Au lieu d’approximer une aire avec des milliers de rectangles, vous évaluez une seule fonction en deux points et soustrayez.',
          'Voilà pourquoi on calcule les intégrales symboliquement quand c’est possible : la primitive de 2*x est x^2, donc ∫₀³ 2*x dx = 3² − 0² = 9, et vous pouvez vérifier que cela égale l’aire d’un triangle de base 3 et de hauteur 6. Le théorème transforme le problème difficile (additionner une infinité de lamelles) en problème facile (évaluer une fonction deux fois).',
        ],
      },
      {
        heading: 'Aire entre deux courbes',
        body: [
          'Les intégrales mesurent aussi l’aire coincée entre deux courbes. Si g(x) ≤ h(x) sur [a, b], la région entre elles a pour aire ∫ₐᵇ (h(x) − g(x)) dx. Vous soustrayez la courbe inférieure de la supérieure, ramenant l’écart à un problème ordinaire d’aire sous une courbe.',
          'Par exemple, entre x = 0 et x = 1, la droite y = x se trouve au-dessus de la courbe y = x². L’aire entre elles vaut ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6. Une erreur fréquente est d’oublier que les courbes peuvent se croiser : là où elles échangent leurs rôles, découpez l’intégrale aux points de croisement et intégrez |h(x) − g(x)|, sinon l’aire signée annulera des régions qui devraient s’ajouter.',
        ],
      },
      {
        heading: 'Essayer les intégrales dans la calculatrice',
        body: [
          'Choisissez une expression ci-dessous et utilisez les outils d’intégration de la calculatrice pour colorer l’aire sous la courbe entre deux bornes. Regardez comment la région coloriée change de signe quand la courbe traverse l’axe — l’outil donne une aire signée, donc une onde symétrique comme sin(x) sur une période complète donne un net de zéro.',
          'Essayez ensuite le lien avec les primitives : tracez f(x) et sa fonction d’accumulation (son intégrale) ensemble. Là où f est positive, la courbe d’accumulation monte ; là où f est négative, elle descend ; là où f est nulle, elle se stabilise. Ce lien — la dérivée de l’accumulation redonne la fonction de départ — rend le théorème fondamental visible.',
        ],
      },
      {
        heading: 'Exemple résolu : l’aire sous y = x² de 0 à 2',
        body: [
          'Tapez x^2 dans la calculatrice et coloriez l’aire sous la courbe entre x = 0 et x = 2. La région coloriée est l’intégrale définie ∫₀² x² dx — et vous pouvez la calculer à la main avec le théorème fondamental : une primitive de x² est x³/3, donc l’intégrale vaut 2³/3 − 0³/3 = 8/3, environ 2,667.',
          'Comparez l’image au nombre. La région est un triangle courbe sous une parabole qui monte de 0 à 4 sur l’intervalle, donc une aire un peu inférieure à 3 est plausible — et 8/3 ≈ 2,667 convient. Si l’outil affichait 20, vous sauriez que quelque chose cloche avant même de faire de l’algèbre.',
          'Essayez la même intégrale sur x^3 - 3*x de 0 à 1 : sa primitive est x⁴/4 − (3/2)x², donc l’intégrale vaut 1/4 − 3/2 = −5/4. Le signe négatif est correct — la courbe plonge sous l’axe des x sur cet intervalle, donc l’aire signée est négative. Coloriez-la et regardez la région se placer sous l’axe.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'abs(x - 2)', 'exp(-x^2)'],
    keyTakeaways: [
      'L’intégrale définie ∫ₐᵇ f(x) dx mesure une quantité accumulée — géométriquement, l’aire sous la courbe quand f est positive.',
      'Les intégrales calculent une aire signée : les régions sous l’axe des x comptent négativement et peuvent annuler celles du dessus.',
      'Théorème fondamental : ∫ₐᵇ f(x) dx = F(b) − F(a), où F′ = f — la dérivation et l’intégration sont des opérations inverses l’une de l’autre.',
      'L’aire entre deux courbes vaut ∫ₐᵇ (courbe du haut − courbe du bas) dx ; découpez l’intégrale partout où les courbes se croisent.',
      'Déplacement vs distance : l’intégrale de la vitesse donne la variation nette ; intégrer la valeur absolue donne la distance totale parcourue.',
    ],
    faqs: [
      {
        q: 'Une intégrale définie peut-elle être négative ?',
        a: 'Oui. L’intégrale mesure une aire signée, donc les portions de courbe sous l’axe des x contribuent une aire négative. Par exemple, ∫₀^{2π} sin(x) dx = 0 car les bosses positive et négative s’annulent exactement.',
      },
      {
        q: 'Qu’est-ce que le théorème fondamental du calcul ?',
        a: 'Il affirme que si F′(x) = f(x), alors ∫ₐᵇ f(x) dx = F(b) − F(a). En mots : pour intégrer f, trouvez une fonction dont la dérivée est f, évaluez-la aux bornes et soustrayez.',
      },
      {
        q: 'Comment trouver l’aire entre deux courbes ?',
        a: 'Intégrez la différence haut − bas sur l’intervalle : ∫ₐᵇ (h(x) − g(x)) dx où h est la courbe supérieure. Si les courbes se croisent dans [a, b], découpez l’intégrale à chaque croisement pour éviter toute annulation fautive.',
      },
      {
        q: 'Quelle est l’intégrale de x² de 0 à 2 ?',
        a: '8/3, environ 2,667. Une primitive de x² est x³/3, donc par le théorème fondamental l’intégrale vaut 2³/3 − 0 = 8/3.',
      },
      {
        q: 'Quelle est la différence entre une intégrale définie et une intégrale indéfinie ?',
        a: 'Une intégrale définie ∫ₐᵇ f(x) dx est un nombre — l’aire signée entre a et b. Une intégrale indéfinie est une famille de fonctions, F(x) + C, dont toutes les dérivées sont f(x).',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/learn/what-is-a-function/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/absolute-value/',
      '/fr/examples/damped-oscillation/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'asymptotes-explained',
    reviewedOn: '2026-11-28',
    title: 'Asymptotes : verticales, horizontales et obliques',
    description:
      'Comprenez les asymptotes — ces droites dont un graphe s’approche sans jamais les toucher : ' +
      'verticales, horizontales et obliques, avec des exemples clairs.',
    sections: [
      {
        heading: 'Ce qu’est vraiment une asymptote',
        body: [
          'Une asymptote est une droite dont une courbe s’approche d’aussi près qu’on veut quand l’entrée part vers un extrême — vers l’infini, ou vers un point où la fonction explose — sans jamais toucher la droite (au sens de la limite). L’idée clé est l’approche, pas le contact : la courbe peut se rapprocher de la droite autant qu’on veut, pourvu qu’on aille assez loin.',
          'Les asymptotes existent en trois types. Les asymptotes verticales sont des droites verticales x = a où la fonction grandit sans borne près de a. Les asymptotes horizontales sont des droites horizontales y = L vers lesquelles la fonction se stabilise quand x → ±∞. Les asymptotes obliques sont des droites diagonales que la fonction suit quand elle croît à peu près linéairement à l’infini. Chaque type se repère différemment, et chacun renseigne sur le comportement à long terme ou près d’une singularité.',
        ],
      },
      {
        heading: 'Asymptotes verticales : là où la fonction explose',
        body: [
          'On parle d’asymptote verticale x = a quand les valeurs de la fonction filent vers +∞ ou −∞ à mesure que x s’approche de a. L’exemple classique est f(x) = 1/x en x = 0 : tapez 0,1 et vous obtenez 10, tapez 0,001 et vous obtenez 1000, et il n’existe aucune valeur finie en exactement 0 car la division par zéro est indéfinie.',
          'Pour les trouver dans une fonction rationnelle, factorisez le dénominateur : chaque facteur (x − a) qui ne se simplifie pas avec le numérateur donne typiquement une asymptote verticale en x = a. Mais attention à la simplification — dans g(x) = (x^2 − 1)/(x − 1), le facteur (x − 1) se simplifie, donc x = 1 est un trou (une discontinuité effaçable), pas une asymptote. Quand vous tracez f(x) = 1/x et zoomez vers x = 0, les deux branches s’envolent verticalement, et l’échantillonnage adaptatif de la calculatrice doit éviter de tracer un trait trompeur à travers le vide.',
        ],
      },
      {
        heading: 'Asymptotes horizontales : le comportement aux extrêmes',
        body: [
          'Une asymptote horizontale décrit ce vers quoi tend la fonction quand x devient grand dans un sens ou dans l’autre. Si f(x) s’approche d’une valeur finie L quand x → ∞ (ou x → −∞), alors y = L est une asymptote horizontale. Pour f(x) = 1/x, les valeurs se réduisent vers 0 quand x grandit — donc y = 0 est l’asymptote horizontale.',
          'Pour une fonction rationnelle p(x)/q(x), comparez les degrés : si le degré du dénominateur est plus élevé, l’asymptote horizontale est y = 0 ; si les degrés sont égaux, c’est y = (coefficient dominant de p) / (coefficient dominant de q) ; si le degré du numérateur est plus élevé, il n’y a pas d’asymptote horizontale — la fonction grandit sans borne, et suit peut-être une oblique à la place. Notez qu’une courbe peut traverser son asymptote horizontale pour des x modérés ; l’asymptote ne décrit que le comportement aux extrémités lointaines.',
        ],
      },
      {
        heading: 'Asymptotes obliques : suivre une droite diagonale',
        body: [
          'Quand le numérateur d’une fonction rationnelle a exactement un degré de plus que le dénominateur, la fonction croît à peu près comme une droite à l’infini, et cette droite est l’asymptote oblique. Prenez f(x) = (x^2 + 1)/x : la division polynomiale donne x + 1/x, et quand x → ±∞, le terme 1/x s’évanouit — il ne reste que y = x, l’asymptote que la courbe épouse.',
          'Vous pouvez le vérifier visuellement en traçant la fonction et la droite y = x ensemble puis en dézoomant loin : l’écart entre elles tend vers zéro. Les asymptotes obliques sont plus rares en pratique que les deux autres types, mais elles apparaissent dès qu’un quotient croît linéairement — par exemple dans certains modèles économiques avec un coût unitaire plus des frais fixes divisés par la quantité.',
        ],
      },
      {
        heading: 'Pourquoi les asymptotes comptent quand on trace',
        body: [
          'Les asymptotes sont le squelette d’un graphe : elles disent où la courbe doit aller près de ses points délicats et aux extrêmes, avant même de calculer un seul point intermédiaire. Esquisser d’abord les asymptotes — droites verticales aux points d’explosion, guide horizontal ou oblique à l’infini — ne laisse plus qu’à remplir des segments bien sages entre elles.',
          'Elles signalent aussi les restrictions de domaine (les asymptotes verticales marquent les entrées exclues) et les rendus trompeurs. Un traceur naïf peut dessiner une ligne quasi verticale à travers une asymptote verticale, reliant les deux branches comme si la fonction traversait le vide. Entrez 1/x dans la calculatrice, zoomez sur x = 0, et vérifiez que vous voyez bien deux branches séparées avec un vrai vide — ce vide, c’est l’asymptote rendue visible.',
        ],
      },
      {
        heading: 'Exemple résolu : les asymptotes de f(x) = (2x² + 3)/(x² − 1)',
        body: [
          'Tapez (2*x^2 + 3)/(x^2 - 1) dans la calculatrice. Commencez par les asymptotes verticales : le dénominateur s’annule quand x² = 1, donc x = 1 et x = −1. Aucun facteur ne se simplifie avec le numérateur, donc ce sont deux vraies asymptotes verticales — le graphe s’envole vers l’infini près de chacune.',
          'Testez l’explosion avec des nombres. En x = 1,01, la valeur vaut environ 250,7 ; en x = 0,99, elle vaut environ −249,2. Le signe bascule parce que le dénominateur change de signe de part et d’autre de x = 1 tandis que le numérateur reste positif. Zoomez sur x = 1 et regardez les deux branches s’envoler dans des directions opposées.',
          'Passons à l’asymptote horizontale : le numérateur et le dénominateur ont le même degré, donc l’asymptote est y = (coefficient dominant du numérateur)/(coefficient dominant du dénominateur) = 2/1 = 2. Vérifiez-la pour de grandes valeurs de x : en x = 10, la valeur vaut 203/99 ≈ 2,05, déjà proche de 2, et elle continue de s’en rapprocher quand x grandit.',
        ],
      },
    ],
    tryExpressions: ['1/x', '(x^2 + 1)/x', '(2*x^2 + 3)/(x^2 - 1)', 'tan(x)'],
    keyTakeaways: [
      'Une asymptote est une droite dont une courbe s’approche d’aussi près qu’on veut — verticale (x = a), horizontale (y = L) ou oblique (diagonale).',
      'Les asymptotes verticales apparaissent là où la fonction explose vers ±∞ ; dans les fractions rationnelles, cherchez les zéros non simplifiés du dénominateur.',
      'Les asymptotes horizontales décrivent le comportement aux extrêmes : comparez les degrés du numérateur et du dénominateur.',
      'Quand le numérateur a un degré de plus que le dénominateur, le graphe suit une asymptote oblique comme y = x.',
      'Une courbe peut traverser une asymptote horizontale pour des x modérés — l’asymptote ne décrit que le comportement aux extrémités lointaines.',
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre une asymptote verticale et un trou ?',
        a: 'Une asymptote verticale x = a est un endroit où la fonction grandit sans borne près de a (p. ex. 1/x en x = 0). Un trou (discontinuité effaçable) est un endroit où un facteur simplifié a rendu la fonction indéfinie en un seul point alors que les valeurs voisines restent finies — p. ex. (x^2 − 1)/(x − 1) se simplifie en x + 1 avec un trou en x = 1.',
      },
      {
        q: 'Un graphe peut-il traverser son asymptote ?',
        a: 'Il peut traverser une asymptote horizontale pour des x finis — par exemple, f(x) = sin(x)/x traverse y = 0 à répétition, et pourtant y = 0 reste son asymptote horizontale puisque f(x) → 0 quand x → ±∞. Quant aux asymptotes verticales, la courbe ne peut pas les traverser au point d’explosion lui-même, puisque la fonction y est indéfinie.',
      },
      {
        q: 'Comment trouver l’asymptote horizontale d’une fonction rationnelle ?',
        a: 'Comparez les degrés : si le degré du dénominateur est plus grand, l’asymptote est y = 0 ; si les degrés sont égaux, c’est y = (coefficient dominant du numérateur)/(coefficient dominant du dénominateur) ; si le degré du numérateur est exactement un de plus, il y a une asymptote oblique à la place (trouvée par division polynomiale).',
      },
      {
        q: 'Quelles sont les asymptotes de (2x² + 3)/(x² − 1) ?',
        a: 'Des asymptotes verticales en x = 1 et x = −1, là où le dénominateur s’annule, et une asymptote horizontale en y = 2, le rapport des coefficients dominants (les deux degrés sont égaux).',
      },
      {
        q: 'Comment distinguer une asymptote verticale d’un trou ?',
        a: 'Factorisez la fonction rationnelle. Un facteur du dénominateur qui se simplifie avec le numérateur laisse un trou en cette valeur de x ; un facteur qui ne se simplifie pas laisse une asymptote verticale. Le tableau de valeurs le confirme : des valeurs voisines finies indiquent un trou, des valeurs voisines qui explosent indiquent une asymptote.',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/math-functions/reciprocal/',
      '/fr/math-functions/tangent/',
      '/fr/math-functions/natural-logarithm/',
      '/fr/examples/logistic-growth/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'graphing-inequalities',
    reviewedOn: '2026-11-28',
    title: 'Tracer des inégalités à deux variables',
    description:
      'Comment tracer des inégalités comme y > x^2 : courbes frontières, pointillés vs traits ' +
      'pleins, hachures et points de test, étape par étape.',
    sections: [
      {
        heading: 'Des équations aux inégalités',
        body: [
          'L’équation y = x^2 dessine une seule courbe : la parabole. L’inégalité y > x^2, elle, demande bien plus — tous les points (x, y) dont l’ordonnée se trouve au-dessus de la parabole. Au lieu d’une courbe, la solution est une région entière : l’aire infinie qui s’étend au-dessus de la courbe. Tracer une inégalité, c’est dessiner la frontière et hachurer le côté qui la vérifie.',
          'Passer de la courbe à la région, c’est tout le saut conceptuel. Une équation à deux variables décrit typiquement une courbe unidimensionnelle ; une inégalité décrit une région bidimensionnelle dont le bord est cette courbe. Chaque point testé appartient à la région ou non, et la courbe frontière est l’endroit où l’égalité est vérifiée.',
        ],
      },
      {
        heading: 'Courbes frontières : pointillés vs traits pleins',
        body: [
          'La première étape est de tracer la frontière — l’équation obtenue en remplaçant le signe d’inégalité par =. Pour y ≥ x^2, la frontière est la parabole y = x^2, tracée en trait plein car ses points vérifient l’inégalité : la frontière est incluse dans la solution.',
          'Pour les inégalités strictes (< ou >), la frontière se trace en pointillés, car les points de la courbe elle-même ne vérifient pas l’inégalité. y > x^2 et y ≥ x^2 ne diffèrent qu’au niveau de la parabole elle-même, et pourtant ce détail — une simple ligne de points — change tout dans les problèmes d’optimisation, où un optimum situé exactement sur une frontière stricte est inatteignable. La calculatrice suit cette convention : pointillés pour strict, trait plein pour non strict.',
        ],
      },
      {
        heading: 'Hachures et méthode du point de test',
        body: [
          'Une fois la frontière tracée, elle divise le plan en régions (généralement deux). Choisissez n’importe quel point hors de la frontière — un point de test — remplacez ses coordonnées dans l’inégalité et regardez si l’énoncé est vrai. Si oui, hachurez toute la région de ce point ; sinon, hachurez l’autre côté.',
          'Pour y > x^2, l’origine (0, 0) est un point de test commode — attendez, elle est sur la frontière. Choisissez plutôt (0, 1) : 1 > 0 est vrai, donc hachurez la région au-dessus de la parabole contenant (0, 1). Une bonne habitude : vérifiez toujours que votre point de test n’est pas sur la frontière avant de vous fier au résultat, et contrôlez avec un second point dans la région hachurée si l’inégalité est compliquée.',
        ],
      },
      {
        heading: 'Systèmes d’inégalités et régions admissibles',
        body: [
          'Dans la pratique, on a souvent plusieurs inégalités à la fois — un système. La solution est l’ensemble des points qui les vérifient toutes simultanément : l’intersection des régions hachurées individuelles. Chaque nouvelle inégalité ne peut que rétrécir la solution, jamais l’agrandir, car les points doivent désormais passer un test de plus.',
          'C’est le cœur géométrique de la programmation linéaire : des contraintes comme x ≥ 0, y ≥ 0 et 2*x + 3*y ≤ 12 découpent une région admissible polygonale, et l’optimum d’un objectif linéaire se trouve toujours à l’un de ses coins. Hachurez chaque inégalité à tour de rôle, ne gardez que le chevauchement, et la région admissible restante est l’endroit où toutes les contraintes sont vérifiées à la fois. Essayez y ≤ x^2 et y ≥ −x ensemble pour voir une intersection en forme de lentille bordée par deux courbes.',
        ],
      },
      {
        heading: 'Lire un graphe hachuré',
        body: [
          'Un graphe d’inégalité terminé vous dit trois choses : la frontière (avec son sens pointillé/plein), la région solution hachurée, et implicitement tout ce qui, hors des hachures, échoue. Quand vous lisez un tel graphe, identifiez d’abord la courbe frontière — en pointillés ou en trait plein — puis confirmez les hachures avec un rapide point de test mental.',
          'Erreurs de lecture fréquentes : oublier que le côté non hachuré est exclu (et non « inconnu »), prendre une frontière en pointillés pour une frontière incluse, et pour les systèmes, hachurer chaque inégalité sans jamais prendre l’intersection. Entrez les expressions ci-dessous, basculez entre formes strictes et non strictes, et regardez comment les hachures et le style de la frontière changent, alors que la région elle-même ne se déplace que de la courbe frontière.',
        ],
      },
      {
        heading: 'Exemple résolu : tracer y > 2x − 1',
        body: [
          'Tapez l’inégalité y > 2*x - 1 (ou entrez 2*x - 1 comme expression frontière et hachurez au-dessus). La frontière est la droite y = 2x − 1, tracée en pointillés parce que l’inégalité est stricte — les points de la droite elle-même ne vérifient pas y > 2x − 1.',
          'Choisissez un point de test hors de la droite : l’origine (0, 0) est le plus simple. En substituant, on obtient 0 > −1, ce qui est vrai, donc hachurez le côté contenant l’origine — tout ce qui est au-dessus de la droite. Confirmez avec un second point : (0, −2) donne −2 > −1, faux, donc la région sous la droite reste non hachurée.',
          'Inversez maintenant le signe et tapez y ≤ 2*x - 1. Deux choses changent : la frontière devient pleine, parce que les points de la droite vérifient désormais l’inégalité, et les hachures basculent vers la région sous la droite. La seule différence entre les deux graphes est la frontière elle-même — une ligne de points, incluse ou non.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2 - x', 'abs(x)', 'sin(x)'],
    keyTakeaways: [
      'Une inégalité à deux variables décrit une région du plan ; son bord est la courbe frontière où l’égalité est vérifiée.',
      'Tracez la frontière en pointillés pour les inégalités strictes (<, >) et en trait plein quand la frontière est incluse (≤, ≥).',
      'Utilisez un point de test hors de la frontière pour décider quel côté hachurer ; recontrôlez avec un second point dans les cas complexes.',
      'La solution d’un système d’inégalités est l’intersection des régions individuelles — chaque contrainte ne peut que la rétrécir.',
      'En programmation linéaire, les coins de la région admissible sont là où l’optimum d’un objectif linéaire doit se trouver.',
    ],
    faqs: [
      {
        q: 'Quand utiliser des pointillés plutôt qu’un trait plein ?',
        a: 'Utilisez une frontière en pointillés pour les inégalités strictes (< ou >), car les points de la frontière ne vérifient pas l’inégalité. Utilisez un trait plein pour ≤ ou ≥, où les points de la frontière sont inclus dans la solution.',
      },
      {
        q: 'Comment savoir quel côté de la frontière hachurer ?',
        a: 'Choisissez un point de test qui n’est pas sur la frontière, remplacez ses coordonnées dans l’inégalité, et hachurez la région contenant le point si l’énoncé est vrai — sinon hachurez l’autre région.',
      },
      {
        q: 'Qu’est-ce que la région admissible d’un système d’inégalités ?',
        a: 'C’est l’intersection de toutes les régions solutions individuelles : l’ensemble des points vérifiant chaque inégalité à la fois. En programmation linéaire, l’optimum d’un objectif linéaire sur une région admissible polygonale se trouve toujours à un coin (sommet) de cette région.',
      },
      {
        q: 'À quoi ressemble le graphe de y > 2x − 1 ?',
        a: 'Une droite en pointillés y = 2x − 1 avec la région au-dessus hachurée. La frontière est en pointillés parce que l’inégalité est stricte, et l’origine (0, 0) passe le test (0 > −1), donc le côté hachuré est celui qui contient l’origine.',
      },
      {
        q: 'Comment tracer y ≤ 3 ?',
        a: 'Tracez la droite horizontale y = 3 en trait plein — la frontière est incluse — et hachurez tout ce qui est en dessous. Chaque point dont l’ordonnée est inférieure ou égale à 3 vérifie l’inégalité.',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/absolute-value/',
      '/fr/math-functions/square-root/',
      '/fr/examples/projectile-motion/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'parametric-vs-cartesian',
    reviewedOn: '2026-11-28',
    title: 'Équations paramétriques vs cartésiennes',
    description:
      'Cartésien y = f(x) vs paramétrique x(t), y(t) : ce que chaque forme exprime, quand ' +
      'l’utiliser, et comment passer de l’une à l’autre.',
    sections: [
      {
        heading: 'Forme cartésienne : y comme fonction de x',
        body: [
          'La forme cartésienne y = f(x) est la forme familière : pour chaque x, l’équation vous donne le y. C’est le langage naturel des fonctions — chaque droite verticale rencontre le graphe au plus une fois, donc la courbe ne revient jamais en arrière verticalement. L’idée d’entrée-sortie, le domaine, l’ensemble d’arrivée et le test de la droite verticale appartiennent tous à cette forme.',
          'Mais cette forme a une limite nette : elle ne peut pas décrire les courbes qui bouclent, s’auto-intersectent ou montent verticalement. Un cercle a besoin de deux équations cartésiennes (moitiés haute et basse) ; une courbe tracée deux fois, ou tracée à rebours, ne peut pas s’exprimer. Dès que la position, la forme ou le mouvement est plus riche qu’« un y par x », la forme cartésienne manque de place.',
        ],
      },
      {
        heading: 'Forme paramétrique : les deux coordonnées suivent un paramètre',
        body: [
          'Les équations paramétriques introduisent une troisième variable, le paramètre t, et définissent x et y séparément : x = x(t), y = y(t). Quand t parcourt son intervalle, le point (x(t), y(t)) trace la courbe. Le cercle unité devient x = cos(t), y = sin(t) pour t dans [0, 2π) — une seule paire d’équations propre, sans découpage en moitiés, sans ambiguïté ±.',
          'Le paramètre porte souvent un sens : ce peut être le temps. Alors x = t, y = t^2 trace la parabole y = x^2 de gauche à droite quand t augmente, tandis que x = −t, y = t^2 trace la même parabole de droite à gauche. Même forme, trajets opposés — une distinction que la forme cartésienne ne peut même pas exprimer. La forme paramétrique sépare ce à quoi ressemble la courbe de la façon dont on la parcourt.',
        ],
      },
      {
        heading: 'Passer d’une forme à l’autre',
        body: [
          'Passer du paramétrique au cartésien signifie éliminer le paramètre. Si x = t et y = t^2, la substitution donne directement y = x^2. Pour x = cos(t), y = sin(t), élever au carré et additionner utilise cos²t + sin²t = 1 pour retrouver x² + y² = 1. L’élimination se fait généralement par un peu d’algèbre et une identité bien choisie.',
          'Le sens inverse — paramétrer une courbe cartésienne — a toujours au moins une réponse triviale : posez x = t, y = f(t). Les paramétrisations intéressantes sont les non triviales, comme le cercle ci-dessus ou x = t^2, y = t^4 − 3*t^2 pour une courbe qui repasse par des points déjà visités. Notez que la conversion peut perdre de l’information : éliminer t de x = t, y = t^2 fait perdre le sens de parcours, que seule la forme paramétrique avait enregistré.',
        ],
      },
      {
        heading: 'Quand chaque forme est le bon outil',
        body: [
          'Utilisez la forme cartésienne quand la relation est véritablement fonctionnelle — une sortie par entrée — et quand vous voulez les outils du calcul différentiel (dérivées, intégrales, recherche de racines) dans leur cadre le plus simple. La plupart des formules en science et en économie arrivent ainsi.',
          'Utilisez la forme paramétrique pour les courbes fermées, les courbes auto-intersectées, et tout ce qui implique un mouvement ou un tracé — trajectoires de projectiles avec le temps comme paramètre, figures de Lissajous, épicycles en forme d’engrenages. Utilisez-la aussi quand une équation cartésienne est maladroite : la courbe x = y^2 est bien une parabole couchée, mais ce n’est pas une fonction de x, tandis que x = t^2, y = t la paramètre sans effort. Si la courbe boucle ou si le trajet compte, prenez le paramétrique.',
        ],
      },
      {
        heading: 'Voir la différence dans la calculatrice',
        body: [
          'Tracez y = sin(x) en forme cartésienne, puis x = t, y = sin(t) en paramétrique sur la même fenêtre : des courbes identiques, car la seconde n’est qu’une reparamétrisation de la première. Essayez maintenant x = sin(t), y = sin(2*t) — une figure de Lissajous — et demandez quelle équation cartésienne unique y = f(x) pourrait la produire. Aucune : la courbe se croise elle-même et attribue plusieurs y à un même x.',
          'Ajustez l’intervalle de t et regardez le tracé : avec t de 0 à π vous obtenez la moitié de la figure, avec 0 à 2π la figure entière. Ce contrôle sur la portion de courbe dessinée, et sur l’ordre du tracé, c’est là l’atout majeur de la forme paramétrique — et la raison pour laquelle le mouvement, des projectiles aux orbites planétaires, se modélise en paramétrique.',
        ],
      },
      {
        heading: 'Exemple résolu : tracer le cercle et la parabole en paramétrique',
        body: [
          'Tapez la paire paramétrique x = cos(t), y = sin(t) avec l’intervalle de t de 0 à 2*pi. Quand t balaye de 0 à 2π, le point trace le cercle unité une fois, en partant de (1, 0) et en y revenant — une courbe qu’aucune équation cartésienne unique y = f(x) ne peut dessiner.',
          'Vérifiez le tracé avec le tableau : en t = 0, le point est (1, 0) ; en t = π/2, il est (0, 1) ; en t = π, il est (−1, 0). Réduisez maintenant l’intervalle de t à 0 à pi et regardez le cercle devenir un demi-cercle — seule la moitié supérieure est dessinée, parce que le paramètre s’est arrêté à mi-parcours.',
          'Tracez ensuite une courbe que vous connaissez déjà : x = t, y = t^2 avec t de −3 à 3. Le résultat est la parabole y = x², et le tableau le confirme — en t = 2, le point est (2, 4), en t = −2, il est (−2, 4). La même forme, deux descriptions : le cartésien dit ce que vaut y pour chaque x, le paramétrique dit comment le point voyage.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'cos(x)', 'sqrt(4 - x^2)'],
    keyTakeaways: [
      'La forme cartésienne y = f(x) donne un y par x — elle ne peut pas décrire les boucles, les segments verticaux ni les auto-intersections.',
      'La forme paramétrique x = x(t), y = y(t) trace une courbe quand t varie ; t représente souvent le temps, encodant le sens de parcours.',
      'Le cercle unité demande deux équations cartésiennes mais une seule paire paramétrique : x = cos(t), y = sin(t).',
      'Éliminer le paramètre convertit le paramétrique en cartésien, mais l’information du sens de parcours est perdue.',
      'Utilisez le paramétrique quand la courbe boucle, s’auto-intersecte, ou quand le trajet le long d’elle compte ; le cartésien pour les relations fonctionnelles.',
    ],
    faqs: [
      {
        q: 'Toute courbe paramétrique peut-elle s’écrire y = f(x) ?',
        a: 'Non. Seules les courbes qui passent le test de la droite verticale le peuvent. Un cercle, une figure de Lissajous, ou toute courbe attribuant deux y à un même x n’a pas d’équation cartésienne unique y = f(x) — même si on peut écrire ses morceaux séparément.',
      },
      {
        q: 'Que représente généralement le paramètre t ?',
        a: 'Souvent le temps : x = x(t), y = y(t) décrit alors une position qui évolue dans le temps. Mais t n’est qu’une variable de tracé — tout intervalle convient, et la même courbe géométrique peut être tracée par bien des paramétrisations différentes, en avant ou en arrière, vite ou lentement.',
      },
      {
        q: 'Comment convertir des équations paramétriques en forme cartésienne ?',
        a: 'Éliminez le paramètre : résolvez une équation pour t (ou utilisez une identité) et substituez dans l’autre. Pour x = cos(t), y = sin(t), élever au carré et additionner donne x² + y² = 1 via cos²t + sin²t = 1.',
      },
      {
        q: 'Comment tracer un cercle en paramétrique ?',
        a: 'Entrez x = cos(t), y = sin(t) comme expression paramétrique avec l’intervalle de t de 0 à 2*pi. Quand t effectue un tour complet, le point trace le cercle unité une fois.',
      },
      {
        q: 'Que se passe-t-il si je change l’intervalle de t ?',
        a: 'Seule une partie de la courbe est dessinée. Avec t de 0 à pi, le cercle x = cos(t), y = sin(t) devient un demi-cercle — le paramètre contrôle la portion de courbe tracée.',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/learn/graphing-inequalities/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/cosine/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/square-root/',
      '/fr/examples/lissajous-curve/',
      '/fr/examples/projectile-motion/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-piecewise-functions',
    reviewedOn: '2026-11-28',
    title: 'Tracer des fonctions définies par morceaux sur une calculatrice graphique',
    description: 'Fonctions par morceaux : tracez chaque morceau comme une expression paramétrique avec son propre intervalle de t. Guide étape par étape.',
    sections: [
      {
        heading: 'La réponse directe',
        body: [
          'Une fonction définie par morceaux est une fonction dont la règle change selon l’endroit où l’on se trouve sur l’axe des x — une formule pour les x négatifs, une autre pour les x supérieurs à 2, et ainsi de suite. Notre calculatrice n’a pas de saisie native des fonctions par morceaux, ni d’expressions de comparaison ou d’indicatrices, la solution consiste donc à entrer chaque morceau comme sa propre expression paramétrique. Choisissez le type paramétrique, posez x = t et y = la formule du morceau, puis réglez l’intervalle de t (tMin et tMax) sur l’intervalle de domaine de ce morceau. Répétez pour chaque morceau, et le graphe montre chaque formule seulement là où sa règle s’applique.',
          'Prenez l’exemple classique f(x) = x² pour x < 0 et f(x) = 2x + 1 pour x ≥ 0. Vous entrez deux expressions paramétriques : la première est x = t, y = t² avec l’intervalle de t réglé de −5 à 0 ; la seconde est x = t, y = 2t + 1 avec l’intervalle de t réglé de 0 à 5. Comme t joue ici le rôle de x, chaque morceau est dessiné exactement sur son intervalle. Essayez les deux expressions ci-dessous pour voir cette paire sur un seul écran — la branche de gauche est le morceau parabolique, qui se termine en (0, 0), et la branche de droite est le morceau linéaire, qui commence en (0, 1). Il y a un saut de 1 en x = 0, donc les deux morceaux ne se rejoignent pas.',
          'Deux précisions avant de commencer. D’abord, les extrémités sont dessinées comme de simples points de la courbe — la calculatrice ne marque pas les cercles ouverts ou fermés, donc lisez l’appartenance des bornes dans votre définition, pas sur l’image. Ensuite, quand deux morceaux partagent une borne, donnez-la au morceau qui la possède et vérifiez avec le tableau de valeurs.',
        ],
      },
      {
        heading: 'Étape par étape : votre premier graphe par morceaux',
        body: [
          'Commencez avec un espace de travail propre et cliquez sur Ajouter une expression, puis choisissez le type paramétrique. Vous obtenez un champ x(t) et un champ y(t). Tapez t dans x(t) — la coordonnée horizontale suit alors directement le paramètre, donc t se comporte exactement comme x. Dans y(t), tapez la formule du premier morceau, par exemple t^2. Ouvrez les réglages de l’expression et trouvez les contrôles de l’intervalle de t : réglez tMin = −5 et tMax = 0 pour un morceau défini quand x < 0.',
          'Ajoutez une seconde expression paramétrique pour le morceau suivant : x(t) = t, y(t) = 2*t + 1, avec tMin = 0 et tMax = 5. Dézoomez jusqu’à voir les deux branches. Vous voyez alors la parabole à gauche, qui se termine en (0, 0), et la droite à droite, qui commence en (0, 1) — la valeur que le morceau linéaire donne à la borne. Les deux morceaux ne se rejoignent pas : il y a un saut de 1 en x = 0, parce que la définition change de règle à cet endroit. S’il vous faut un troisième morceau, ajoutez une autre expression paramétrique de la même façon ; il n’y a pas de limite au nombre de morceaux que vous pouvez empiler. Si une branche n’apparaît pas, vérifiez que l’intervalle de t couvre bien son intervalle et que le type d’expression est paramétrique, et non cartésien.',
        ],
      },
      {
        heading: 'Régler le domaine de chaque morceau avec l’intervalle de t',
        body: [
          'L’intervalle de t est le moteur de toute cette méthode, il mérite donc d’être bien compris. Comme x = t, l’intervalle sur lequel vous laissez courir t est exactement l’intervalle sur lequel ce morceau est dessiné. Un morceau défini pour x < 2 reçoit tMax = 2 ; un morceau défini pour x ≥ −3 reçoit tMin = −3. Pour un morceau sans borne d’un côté — les morceaux extérieurs de la plupart des définitions — utilisez un intervalle généreux comme −10 à 10, et laissez la fenêtre du graphe décider de ce qui est visible.',
          'Traduisez l’inégalité avec soin. Le morceau x > 1 commence juste au-dessus de 1, donc son tMin est 1. Le morceau x ≤ 4 va jusqu’à 4 inclus, donc son tMax est 4. En notation d’intervalle, le morceau sur [−2, 3) reçoit tMin = −2 et tMax = 3. Écrivez l’intervalle de chaque morceau à côté de sa formule avant de taper quoi que ce soit — c’est à cette étape que se glissent la plupart des erreurs.',
          'Quand deux intervalles partagent un point de borne, un seul morceau peut le posséder. Pour f(x) = x² quand x ≤ 0 et f(x) = x quand x > 0, le premier morceau possède la borne : donnez-lui tMax = 0 et donnez au second morceau tMin = 0. C’est votre définition qui fait foi pour l’appartenance — la calculatrice ne dessine aucun marqueur distinctif.',
        ],
      },
      {
        heading: 'Extrémités : ce que le graphe montre (et ce qu’il ne montre pas)',
        body: [
          'La seule chose que cette méthode ne peut pas faire, c’est dessiner des cercles ouverts et fermés. Sur papier, vous marqueriez l’extrémité d’un point plein quand le morceau l’inclut, et d’un cercle ouvert quand il ne l’inclut pas ; la calculatrice dessine chaque extrémité de la même façon, comme partie de la courbe continue. La forme, la pente et la position de chaque morceau sont toutes correctes — seule la convention ouvert/fermé est absente, et c’est votre définition écrite qui porte cette information.',
          'Pour cette raison, vérifiez toujours les valeurs aux bornes numériquement : ouvrez le tableau de valeurs de chaque expression et regardez la ligne correspondant à la valeur du paramètre à la borne. Dans l’exemple du saut f(x) = 1 pour x < 0 et f(x) = 2 pour x ≥ 0, le tableau du premier morceau en t = 0 montre y = 1 et celui du second montre y = 2 — le saut est réel, et le tableau le prouve même si les deux extrémités s’affichent comme de simples points. Si les valeurs ne correspondent pas à votre définition, ajustez quel morceau possède la borne.',
          'Cette habitude de vérification repère aussi les erreurs de domaine : un morceau qui part du mauvais endroit signifie que son tMin est faux, et un morceau qui s’arrête trop tôt signifie que son tMax est faux. Comparez le tableau à la borne avec votre définition, et l’erreur se révèle d’elle-même.',
        ],
      },
      {
        heading: 'Exemple résolu : la fonction valeur absolue',
        body: [
          'La fonction valeur absolue est l’exercice classique des fonctions par morceaux : |x| vaut −x quand x < 0 et x quand x ≥ 0. Entrez deux expressions paramétriques : x(t) = t, y(t) = -t avec l’intervalle de t de −5 à 0, et x(t) = t, y(t) = t avec l’intervalle de t de 0 à 5. Le résultat est la forme en V familière, avec son coin exactement à l’origine. Vous pouvez vérifier votre travail en le comparant à l’expression de valeur absolue intégrée abs(x), entrée comme graphe cartésien — les deux devraient se superposer exactement.',
          'Le coin à l’origine est un bon rappel d’une erreur fréquente : les deux morceaux doivent s’accorder à une borne partagée si la fonction y est continue. En t = 0, −t et t valent tous deux 0, donc le V est sans couture. Si, dans votre définition, les morceaux ne s’accordent pas à une borne — par exemple f(x) = 1 pour x < 0 et f(x) = 2 pour x ≥ 0 — le graphe montre correctement un saut, et vous lisez ce saut dans le tableau, pas dans des marqueurs spéciaux.',
          'Voici un exemple de saut à essayer : f(x) = 1 pour x < 0 et f(x) = 2 pour x ≥ 0. Deux entrées paramétriques — x = t, y = 1 avec t de −5 à 0, et x = t, y = 2 avec t de 0 à 5 — produisent deux rayons horizontaux avec un saut visible en x = 0. Sur une TI-84, vous entreriez les morceaux via le menu Y= avec une logique de comparaison ; ici, l’approche paramétrique remplace cette logique par une expression par morceau, un intervalle de t par intervalle, et le tableau pour vérifier chaque borne.',
        ],
      },
    ],
    tryExpressions: ['t^2', '2*t + 1'],
    keyTakeaways: [
      'Tracez chaque morceau comme une expression paramétrique x = t, y = morceau(t), avec l’intervalle de t réglé sur l’intervalle de domaine du morceau.',
      'Comme x = t, t se comporte comme x — donc tMin et tMax sont simplement les bornes de l’intervalle du morceau.',
      'Les extrémités sont dessinées comme de simples points : la calculatrice ne marque pas les cercles ouverts ou fermés, donc lisez l’appartenance dans votre définition.',
      'Vérifiez chaque valeur à la borne avec le tableau de valeurs ; il montre le nombre exact là où les morceaux se rejoignent ou sautent.',
      'Les morceaux doivent s’accorder aux bornes partagées pour la continuité — le tableau au paramètre de la borne révèle tout désaccord.',
    ],
    images: [
      {
        src: '/images/learn/graph-piecewise-functions/graph-1.png',
        alt: 'Graphe paramétrique à deux morceaux : la parabole y = t² pour t négatif et la droite y = 2t + 1 pour t non négatif, avec un saut de 1 en x = 0.',
        caption: 'Les deux expressions à essayer tracées ensemble comme morceaux paramétriques : y = t² pour t de −5 à 0 et y = 2t + 1 pour t de 0 à 5. Remarquez le saut en x = 0 : le morceau parabolique se termine en (0, 0) et le morceau linéaire commence en (0, 1).',
      },
      {
        src: '/images/learn/graph-piecewise-functions/graph-2.png',
        alt: 'Graphe paramétrique de la seule expression y = t² avec x = t, montrant la branche gauche de la fonction par morceaux.',
        caption: 'La première expression à essayer seule : x = t, y = t² est le morceau parabolique qui forme la branche gauche (x < 0) de la fonction par morceaux.',
      },
    ],
    faqs: [
      {
        q: 'Puis-je taper une fonction par morceaux directement avec des accolades ou une logique si/alors ?',
        a: 'Non — la calculatrice n’a pas de saisie native des fonctions par morceaux, ni d’expressions de comparaison ou d’indicatrices. La méthode prise en charge est une expression paramétrique par morceau : x = t, y = la formule du morceau, avec un intervalle de t correspondant à l’intervalle de domaine du morceau.',
      },
      {
        q: 'Pourquoi mes extrémités semblent-elles pleines même quand la définition exclut le point ?',
        a: 'Les extrémités sont toujours dessinées comme partie de la courbe continue ; les cercles ouverts ou fermés ne sont pas rendus. Utilisez le tableau de valeurs au paramètre de la borne pour voir la valeur exacte et confirmer quel morceau possède le point.',
      },
      {
        q: 'Puis-je tracer une fonction en escalier ainsi, avec une constante différente sur chaque intervalle ?',
        a: 'Oui — chaque marche constante est son propre morceau : x = t, y = la constante de la marche, avec l’intervalle de t couvrant l’intervalle de cette marche. Empilez autant de marches que nécessaire et confirmez chaque saut avec le tableau de valeurs.',
      },
    ],
    related: [
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/graphing-calculator/',
      '/fr/learn/graphing-inequalities/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/absolute-value/',
      '/fr/learn/what-is-a-function/',
    ],
  },
  {
    slug: 'find-roots-and-zeros',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver les racines et les zéros sur une calculatrice graphique',
    description: 'Trouvez les zéros d’une fonction : entrez y = f(x), ouvrez le panneau d’analyse et ajoutez des marqueurs de racines. Racines multiples incluses.',
    sections: [
      {
        heading: 'La réponse directe',
        body: [
          'Les racines (zéros) d’une fonction sont les valeurs de x où son graphe croise ou touche l’axe des x — les solutions de f(x) = 0. Sur notre calculatrice, voici la marche à suivre : tapez le membre de droite de y = f(x) comme expression cartésienne, puis ouvrez le panneau d’analyse et choisissez l’outil racine/zéro. La calculatrice marque chaque abscisse à l’origine sur le graphe et indique ses coordonnées. Pour y = x² − 4, vous obtenez des marqueurs en (−2, 0) et (2, 0) — les deux valeurs qui vérifient x² − 4 = 0.',
          'C’est la même opération que vous connaissez peut-être sur une TI-84, où vous appuyez sur 2nd → TRACE → 2:zero puis choisissez des bornes gauche et droite ; ici, il n’y a pas d’étape de choix de bornes, car le panneau d’analyse balaye le graphe visible et marque les racines qu’il peut voir. Le résultat est identique : les valeurs de x où la courbe rencontre l’axe.',
          'Une condition : la racine doit être visible dans votre fenêtre actuelle. Si le graphe ne montre aucune abscisse à l’origine, dézoomez ou déplacez-vous avant d’utiliser l’outil — il marque ce qu’il peut voir, pas ce que la fonction cache hors du cadre.',
        ],
      },
      {
        heading: 'Étape par étape : trouver les zéros de y = x² − 4',
        body: [
          'Entrez x^2 - 4 comme expression cartésienne. Zoomez sur une fenêtre standard pour que les deux abscisses soient visibles — la parabole croise l’axe en x = −2 et x = 2. Ouvrez le panneau d’analyse et sélectionnez Racines. La calculatrice place des marqueurs sur chaque abscisse et liste leurs coordonnées.',
          'Lisez les coordonnées : chaque marqueur se trouve en y = 0 par construction, donc l’abscisse est la racine. Confirmez en vérifiant l’algèbre : (−2)² − 4 = 0 et 2² − 4 = 0. L’outil est un chercheur, pas un démonstrateur — une rapide substitution comme celle-ci est une bonne habitude.',
          'Utilisez le tableau de valeurs comme second contrôle : parcourez le tableau jusqu’à ce que y change de signe entre deux lignes consécutives, ou atteigne exactement 0. Pour x^2 - 4, le tableau montre y = 0 en x = −2 et x = 2 directement, ce qui confirme les deux marqueurs.',
        ],
      },
      {
        heading: 'Racines multiples, racines tangentes et racines manquées par l’outil',
        body: [
          'Les polynômes peuvent avoir plusieurs racines, et l’outil marque toutes celles qu’il voit dans la fenêtre — pour x³ − 3x, les marqueurs se placent en x = −√3, x = 0 et x = √3 (environ −1,732, 0 et 1,732). Si vous attendez plus de racines que vous n’en voyez, élargissez la fenêtre ; les racines hors du cadre visible ne sont pas signalées.',
          'Les racines tangentes demandent de l’attention : le graphe de y = (x − 1)² touche l’axe en x = 1 sans le traverser, parce que la valeur est nulle en exactement un point. L’outil la marque quand même, puisqu’il détecte les zéros de la fonction, pas seulement les changements de signe. Vérifiez par substitution : (1 − 1)² = 0.',
          'Une racine que l’outil ne peut pas atteindre est une racine cachée par la fenêtre ou par la résolution — un creux très étroit qui croise à peine l’axe peut lui échapper. Zoomez sur les régions suspectes et relancez l’outil ; le tableau, parcouru avec des pas fins, reste le recours fiable.',
        ],
      },
      {
        heading: 'Vérifier une racine numériquement',
        body: [
          'Les marqueurs indiquent des approximations décimales, vérifiez-les donc. La substitution est la plus rapide pour les expressions simples : remplacez x par la valeur indiquée dans la formule et confirmez que le résultat est 0 (ou à l’arrondi près). Pour x³ − 3x en x ≈ 1,732 : 1,732³ − 3 × 1,732 ≈ 5,196 − 5,196 ≈ 0.',
          'Le tableau de valeurs donne un contrôle systématique. Entrez l’expression, ouvrez son tableau, et cherchez une ligne où y = 0 ou où y change de signe entre deux lignes adjacentes — un changement de signe encadre une racine entre ces deux valeurs de x. Réduisez le pas du tableau pour la cerner davantage.',
          'Pour des vérifications répétées sur beaucoup d’expressions, adoptez ce réflexe : tracez, marquez, puis substituez. Le graphe trouve des candidats, le marqueur indique les coordonnées, et la substitution prouve la réponse. Chaque étape prend quelques secondes et, ensemble, elles éliminent les erreurs de lecture.',
        ],
      },
      {
        heading: 'Quand il n’y a pas de racines',
        body: [
          'Certaines fonctions ne touchent jamais l’axe des x : elles n’ont tout simplement pas de racines réelles. y = x² + 1 vaut toujours au moins 1, donc son graphe flotte au-dessus de l’axe et l’outil ne signale rien. Il en va de même pour y = exp(x), qui s’approche de l’axe sans jamais l’atteindre.',
          'Distinguez « pas de racines » de « racines hors de la fenêtre » : avant de conclure, dézoomez généreusement. Si une large fenêtre ne montre toujours aucune abscisse, la fonction n’en a probablement aucune. Un dernier contrôle est l’outil de min/max locaux — si le point le plus bas de y = x² + 1 est en (0, 1), vous avez la preuve que le graphe reste au-dessus de l’axe.',
          'Souvenez-vous que cet outil ne trouve que des racines réelles. Une équation du second degré à discriminant négatif, comme x² + 1 = 0, n’a pas de solutions réelles, donc il n’y a rien à marquer sur un graphe à valeurs réelles. Ce n’est pas un échec de l’outil ; c’est la bonne réponse sur la droite des réels.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^3 - 3*x'],
    keyTakeaways: [
      'Les racines sont les valeurs de x où f(x) = 0 — les abscisses à l’origine du graphe.',
      'Tapez le membre de droite comme expression cartésienne, ouvrez le panneau d’analyse et choisissez Racines pour marquer chaque abscisse visible.',
      'L’outil ne marque que les racines à l’intérieur de la fenêtre actuelle — dézoomez si vous attendez des racines que vous ne voyez pas.',
      'Confirmez chaque racine par substitution ou avec le tableau de valeurs, surtout là où le graphe ne fait que toucher l’axe.',
      'Un graphe qui ne rencontre jamais l’axe n’a pas de racines réelles ; dans ce cas, l’absence de marqueurs est le bon résultat.',
    ],
    images: [
      {
        src: '/images/learn/find-roots-and-zeros/graph-1.png',
        alt: 'Graphe de y = x² − 4 et y = x³ − 3x avec des marqueurs de racines sur chaque abscisse à l’origine.',
        caption: 'Les deux expressions à essayer tracées ensemble : y = x² − 4 montre des racines en x = −2 et x = 2, tandis que y = x³ − 3x montre trois racines près de x = −1,732, 0 et 1,732. Remarquez que chaque marqueur tombe exactement là où sa courbe croise l’axe.',
      },
      {
        src: '/images/learn/find-roots-and-zeros/graph-2.png',
        alt: 'Graphe de la seule parabole y = x² − 4 avec des marqueurs de racines à ses deux abscisses à l’origine.',
        caption: 'La première expression à essayer seule : y = x² − 4 croise l’axe des x en x = −2 et x = 2, les deux solutions de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre une racine et un zéro ?',
        a: 'C’est la même chose : un zéro de f est une valeur de x avec f(x) = 0, et une racine de l’équation f(x) = 0 est cette même valeur de x. Notre panneau d’analyse appelle l’outil Racines ; les deux mots désignent les abscisses à l’origine.',
      },
      {
        q: 'Pourquoi l’outil signale-t-il une racine avec une valeur de y minuscule mais non nulle ?',
        a: 'Les coordonnées des marqueurs sont des approximations numériques, donc l’arrondi peut laisser un y microscopique non nul. Lisez-le comme zéro — et confirmez en remplaçant x par cette valeur dans votre expression.',
      },
      {
        q: 'Puis-je trouver où deux graphes se croisent ?',
        a: 'Oui — utilisez les marqueurs d’intersection du panneau d’analyse avec les deux graphes visibles ; ils marquent les points que les deux courbes partagent. Les intersections de y = f(x) avec la droite y = 0 sont exactement les racines de f.',
      },
    ],
    related: [
      '/fr/learn/graph-piecewise-functions/',
      '/fr/examples/projectile-motion/',
      '/fr/graphing-calculator/',
      '/fr/scientific-calculator/',
      '/fr/math-functions/quadratic/',
      '/fr/learn/understanding-derivatives/',
    ],
  },
  {
    slug: 'graph-polar-equations',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des équations polaires sur une calculatrice graphique',
    description:
      'Tracez r = f(θ) sur notre calculatrice : basculez le type d’expression en polaire, tapez le membre ' +
      'de droite en theta, et balayez θ de 0 à 2π.',
    sections: [
      {
        heading: 'La réponse directe',
        body: [
          'Une équation polaire décrit une courbe par r = f(θ) : la distance r depuis l’origine à l’angle θ. Pour en tracer une sur notre calculatrice, ajoutez une expression et basculez son type de cartésien à polaire, puis tapez le membre de droite en utilisant theta comme variable — par exemple 2*sin(3*theta) donne r = 2 sin(3θ). Le graphe est dessiné en balayant θ sur son intervalle, donc pour obtenir la figure complète, il faut généralement balayer θ de 0 à 2π.',
          'Essayez les trois expressions ci-dessous en mode polaire : 2*sin(3*theta) dessine une rosace à trois pétales, 1 + cos(theta) dessine une cardioïde (une courbe en forme de cœur), et la constante 3 dessine un cercle de rayon 3 centré à l’origine. Les voir ensemble montre comment différentes formules r(θ) produisent des formes complètement différentes à partir du même mécanisme.',
          'Souvenez-vous que theta est une variable réservée sur cette calculatrice — comme x et t, elle ne peut pas devenir un curseur. C’est exactement ce que vous voulez ici : θ est le paramètre de balayage, pas une valeur que vous glissez. S’il vous faut un paramètre réglable à l’intérieur d’une formule polaire, utilisez un identifiant libre comme a, et le curseur apparaît automatiquement.',
        ],
      },
      {
        heading: 'Étape par étape : tracer une rosace polaire',
        body: [
          'Cliquez sur Ajouter une expression et changez le type d’expression en polaire — cela remplace le champ y = par un champ r =. Tapez 2*sin(3*theta) dans le champ r, en écrivant explicitement la multiplication entre 2 et sin. Si vous tapez 2sin(3theta) sans l’étoile, l’analyseur ne le comprendra pas, donc gardez le * dans chaque produit.',
          'Réglez l’intervalle de θ sur un balayage complet : θ de 0 à 2*pi. Un intervalle partiel dessine une rosace partielle — utile plus tard pour étudier comment la courbe est tracée, mais pour la fleur complète, il faut tout le 2π. Zoomez pour que la fenêtre s’étende à peu près de −3 à 3 sur les deux axes, puisque cette rosace s’étend de 2 unités depuis l’origine dans toutes les directions.',
          'Lisez le résultat : le graphe trace trois pétales identiques. Le « 3 » dans 3θ est ce qui fait trois pétales — en général, r = a sin(nθ) avec n impair produit n pétales, et avec n pair, il en produit 2n. Changez le 3 en 2 et regardez la rosace se redessiner avec quatre pétales ; c’est le moyen le plus rapide de retenir la règle.',
        ],
      },
      {
        heading: 'Formes polaires classiques à connaître',
        body: [
          'Une petite bibliothèque de formes couvre la plupart de ce que vous rencontrerez. Les cercles centrés à l’origine sont des constantes : r = 3 est un cercle de rayon 3. Les cercles passant par l’origine viennent de r = a cos(θ) ou r = a sin(θ), qui donnent des cercles de diamètre |a| situés le long de l’axe des x et de l’axe des y respectivement.',
          'Les cardioïdes et les limaçons appartiennent à la famille r = a ± b cos(θ) (ou sin). Quand a = b, comme dans 1 + cos(theta), vous obtenez la cardioïde — une forme de cœur avec sa pointe à l’origine. Quand a > b, vous obtenez un limaçon bosselé ou convexe sans boucle intérieure ; quand a < b, la courbe développe une boucle intérieure.',
          'Les rosaces sont r = a sin(nθ) ou r = a cos(nθ). L’amplitude a fixe la longueur des pétales ; la fréquence n fixe le nombre de pétales (n pétales pour n impair, 2n pour n pair). Les spirales comme r = theta demandent un intervalle de θ plus long — essayez θ de 0 à 6*pi pour voir la spirale s’enrouler vers l’extérieur.',
        ],
      },
      {
        heading: 'Conseils de fenêtre et d’intervalle de θ',
        body: [
          'Les graphes polaires sont plus sensibles aux mauvaises fenêtres que les graphes cartésiens, parce que la courbe s’enroule autour de l’origine. Si votre rosace semble coupée, dézoomez symétriquement jusqu’à ce que toute la forme tienne ; la fenêtre par défaut, à peu près carrée, convient généralement une fois mise à l’échelle. Comme r peut être négatif, la courbe peut s’étendre à l’opposé de la direction indiquée par θ — c’est un comportement polaire normal, pas une erreur.',
          'L’intervalle de θ contrôle la portion de courbe dessinée. Un 0 à 2π complet achève chaque forme standard ; des intervalles plus courts dessinent des arcs partiels, ce qui est pratique pour voir comment la courbe est tracée. Si une forme semble inachevée, l’intervalle est la première chose à vérifier.',
          'Pour les spirales et les autres courbes qui continuent de croître avec θ, prolongez l’intervalle par multiples de 2π et dézoomez entre les prolongements. Chaque tour de θ supplémentaire ajoute une boucle de plus à la spirale, et vous pouvez regarder le motif de croissance directement.',
        ],
      },
      {
        heading: 'Erreurs fréquentes',
        body: [
          'L’erreur la plus fréquente est de taper une formule polaire dans une expression cartésienne : entrer 2*sin(3*theta) comme y = 2 sin(3θ) dessine une onde sinusoïdale, pas une rosace, parce que theta n’y est pas l’axe horizontal. Vérifiez toujours que le badge du type d’expression indique polaire avant de juger le résultat.',
          'La deuxième est d’oublier la multiplication explicite. Le moteur a besoin de 2*sin(3*theta), pas de 2sin(3theta) ; il a besoin de cos(theta), et il a besoin que theta soit écrit en toutes lettres — le symbole θ tapé au clavier n’est pas accepté. Si une expression affiche une erreur, les signes * manquants sont le premier suspect.',
          'La troisième est un intervalle de θ tronqué qui laisse une forme à moitié dessinée, ce qui peut ressembler à une courbe complètement différente. Une rosace à trois pétales dessinée seulement de 0 à π ressemble à une tache étrange ; rétablissez l’intervalle complet de 0 à 2π et les pétales apparaissent. Quand un graphe polaire semble faux, vérifiez le type, puis les *, puis l’intervalle — dans cet ordre.',
        ],
      },
    ],
    tryExpressions: ['2*sin(3*theta)', '1 + cos(theta)', '3'],
    keyTakeaways: [
      'Basculez le type d’expression en polaire et tapez r comme une fonction de theta, par exemple 2*sin(3*theta).',
      'Utilisez un * explicite pour chaque multiplication et écrivez theta en toutes lettres — theta est réservé et ne peut pas devenir un curseur.',
      'Balayez θ sur un 0 à 2π complet pour les formes standard complètes ; prolongez l’intervalle pour les spirales.',
      'r = a sin(nθ) fait des rosaces (n pétales pour n impair, 2n pour n pair) ; r = a ± b cos(θ) fait des cardioïdes et des limaçons.',
      'Si un graphe polaire semble faux, vérifiez d’abord le type d’expression, puis les signes * manquants, puis l’intervalle de θ.',
    ],
    images: [
      {
        src: '/images/learn/graph-polar-equations/graph-1.png',
        alt: 'Graphe polaire montrant une rosace à trois pétales r = 2 sin(3 θ), une cardioïde r = 1 + cos θ et un cercle r = 3, tous centrés à l’origine.',
        caption: 'Les trois expressions à essayer en mode polaire : la rosace r = 2 sin(3θ) a trois pétales, r = 1 + cos θ trace une cardioïde, et r = 3 est un cercle de rayon 3. Remarquez que chaque formule produit une forme complètement différente à partir du même mécanisme r(θ).',
      },
      {
        src: '/images/learn/graph-polar-equations/graph-2.png',
        alt: 'Graphe polaire de la seule expression r = 2 sin(3 θ), une rosace symétrique à trois pétales centrée à l’origine.',
        caption: 'La première expression à essayer seule : r = 2 sin(3θ) balaye θ de 0 à 2π pour tracer trois pétales identiques, chacun de 2 unités de long.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi ma rosace a-t-elle un nombre de pétales différent de celui attendu ?',
        a: 'Pour r = a sin(nθ) ou a cos(nθ), n impair donne n pétales et n pair donne 2n pétales — donc n = 3 donne trois pétales mais n = 2 en donne quatre. Vérifiez aussi que θ balaye un 0 à 2π complet, puisqu’un intervalle tronqué dessine une fleur partielle.',
      },
      {
        q: 'Que signifie un r négatif ?',
        a: 'Un r négatif trace le point dans la direction opposée à l’angle θ — à l’angle θ + π au lieu de θ. C’est un comportement polaire standard et c’est pourquoi les rosaces et les limaçons obtiennent leurs formes symétriques ; ce n’est pas une erreur.',
      },
      {
        q: 'Puis-je animer un graphe polaire ?',
        a: 'Oui — mettez un identifiant libre comme a dans la formule (par exemple a*sin(3*theta)) et glissez le curseur qui apparaît. Les pétales grandissent et rétrécissent en direct, ce qui est un excellent moyen de voir ce que contrôle l’amplitude.',
      },
    ],
    related: [
      '/fr/learn/graph-piecewise-functions/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/examples/polar-rose/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/cosine/',
      '/fr/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'tangent-line-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer une tangente à une courbe en un point',
    description: 'Tracez la tangente en n’importe quel point : ouvrez le panneau d’analyse, choisissez l’outil de tangente et lisez la pente sur le graphe.',
    sections: [
      {
        heading: 'La réponse directe',
        body: [
          'La tangente en un point d’une courbe est la droite qui effleure la courbe en ce point et suit sa direction — sa pente égale la dérivée en ce point. Sur notre calculatrice, voici comment faire : tracez y = f(x) comme expression cartésienne, ouvrez le panneau d’analyse et choisissez l’outil de tangente. Cliquez sur un point de la courbe (ou glissez le point le long d’elle), et la calculatrice dessine la tangente et indique sa pente.',
          'Pour y = x² en x = 1, la tangente est y = 2x − 1 avec une pente de 2 — exactement la dérivée 2x évaluée en x = 1. Vous n’avez rien besoin de calculer vous-même : l’outil mesure la pente numériquement et l’affiche. Il n’y a pas de formule nDeriv() à taper sur cette calculatrice ; le panneau d’analyse remplace la formule nDeriv() pour la dérivée en un point.',
          'Essayez les deux expressions ci-dessous, y = x² et y = sin(x), et lancez l’outil de tangente sur chacune. Sur la parabole, la pente se raidit à mesure qu’on s’éloigne du sommet ; sur l’onde sinusoïdale, la pente oscille entre 1 et −1, s’aplatissant à chaque sommet et chaque vallée.',
        ],
      },
      {
        heading: 'Étape par étape : la tangente à y = x² en x = 1',
        body: [
          'Entrez x^2 comme expression cartésienne et zoomez pour que le point (1, 1) soit bien visible. Ouvrez le panneau d’analyse et sélectionnez l’outil de tangente. Un point déplaçable apparaît sur la courbe — glissez-le jusqu’à ce que son abscisse affiche 1.',
          'Lisez le résultat : le panneau montre la tangente et sa pente au point. Pour y = x² en x = 1, vous y lisez une pente de 2 et la droite y = 2x − 1. Vérifiez avec le calcul différentiel si vous le connaissez : la dérivée de x² est 2x, et 2(1) = 2. L’outil et la théorie sont d’accord.',
          'Glissez le point le long de la courbe et regardez la pente se mettre à jour en direct. En x = 0, la pente affiche 0 et la tangente est horizontale ; en x = −1, la pente est −2. Ce glissement en direct est le moyen le plus rapide de sentir comment la dérivée change le long d’une courbe.',
        ],
      },
      {
        heading: 'Ce que la pente vous dit',
        body: [
          'La pente indiquée par l’outil est le taux de variation instantané de la fonction en ce point — la valeur de la dérivée f′(x) à cet endroit. Une pente de 2 en x = 1 signifie que la fonction monte de 2 unités de y par unité de x à cet instant ; une pente de −0,5 signifierait qu’elle descend doucement.',
          'Là où la pente affiche 0, la tangente est horizontale et vous avez trouvé un point stationnaire — un minimum local, un maximum local ou un plateau. Sur y = x², la pente nulle se trouve au sommet (0, 0), le minimum global. Vérifiez avec les marqueurs de min/max locaux du panneau d’analyse : les marqueurs d’extrémum et les points de pente nulle coïncident.',
          'Pour y = sin(x), glissez le point de tangence sur une période complète et regardez la pente tracer la forme de cos(x) : 1 en x = 0, 0 au sommet π/2, −1 en x = π, 0 à la vallée 3π/2. Vous voyez la fonction dérivée se construire point par point — c’est l’idée derrière le tracé de dérivée numérique que le panneau d’analyse peut aussi dessiner.',
        ],
      },
      {
        heading: 'Tangentes sur d’autres courbes',
        body: [
          'L’outil fonctionne sur n’importe quelle courbe lisse que vous pouvez tracer. Sur y = sin(x), les tangentes aux sommets et aux vallées sont horizontales avec une pente de 0, et aux passages par zéro, la pente est ±1 — les points les plus raides de l’onde. Sur une cubique comme y = x³ − 3x, vous pouvez trouver les deux points stationnaires où la tangente s’aplatit.',
          'Les pentes raides méritent un contrôle en dézoomant : une pente annoncée de 50 semble presque verticale sur une fenêtre standard, ce qui est correct — la droite est vraiment aussi raide. Si la droite dessinée semble fausse, zoomez pour cadrer le voisinage du point et elle apparaîtra clairement.',
          'Les tangentes sont aussi la façon de linéariser : près du point de tangence, la droite est une bonne approximation de la courbe. Zoomez de près sur le point et la courbe et sa tangente deviennent visuellement indiscernables — cette « linéarité locale » est la raison pour laquelle les tangentes sont si importantes en calcul différentiel.',
        ],
      },
      {
        heading: 'Là où les tangentes échouent',
        body: [
          'L’outil a besoin d’un point lisse. À un coin vif — le sommet de y = abs(x) en x = 0, ou n’importe quel coin d’un graphe par morceaux — il n’y a pas de tangente unique, parce que la courbe arrive avec une pente et repart avec une autre. En réalité, la dérivée n’existe alors pas, et aucune tangente dessinée n’est la bonne.',
          'Il en va de même aux discontinuités : un saut dans le graphe n’a pas de tangente au point du saut. Et sur un tronçon de courbe presque vertical, la tangente serait verticale avec une pente indéfinie — de tels cas s’étudient mieux sous forme paramétrique.',
          'Quand l’outil se comporte bizarrement — le point saute, ou la pente clignote — zoomez d’abord sur ce voisinage. Généralement, la courbe y a un coin, un point de rebroussement ou un tronçon presque vertical, et le gros plan révèle exactement pourquoi une tangente unique ne peut pas exister.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)'],
    keyTakeaways: [
      'Tracez y = f(x), ouvrez le panneau d’analyse et choisissez l’outil de tangente ; cliquez ou glissez un point sur la courbe.',
      'La pente indiquée est la dérivée en ce point — pas besoin de formule nDeriv().',
      'Une pente de 0 signifie une tangente horizontale : un minimum local, un maximum ou un plateau — vérifiez avec les marqueurs de min/max.',
      'Glisser le point le long de la courbe montre comment la dérivée change ; sur sin(x), elle trace la forme de cos(x).',
      'Les coins, les points de rebroussement et les sauts n’ont pas de tangente unique — la dérivée n’y existe pas.',
    ],
    images: [
      {
        src: '/images/learn/tangent-line-at-a-point/graph-1.png',
        alt: 'Graphes de y = x² et y = sin(x) sur les mêmes axes, avec une tangente dessinée sur chaque courbe.',
        caption: 'Les deux expressions à essayer tracées ensemble : la parabole y = x² et l’onde y = sin(x). Utilisez l’outil de tangente sur l’une ou l’autre courbe — remarquez que les tangentes de la parabole se raidissent loin du sommet tandis que celles de l’onde sinusoïdale s’aplatissent à chaque sommet et chaque vallée.',
      },
      {
        src: '/images/learn/tangent-line-at-a-point/graph-2.png',
        alt: 'Graphe de la seule parabole y = x² avec une tangente dessinée au point (1, 1).',
        caption: 'La première expression à essayer seule : y = x² avec sa tangente en x = 1. La tangente a une pente de 2, qui correspond à la dérivée 2x évaluée en x = 1.',
      },
    ],
    faqs: [
      {
        q: 'Quel est le lien entre la pente de la tangente et la dérivée ?',
        a: 'C’est le même nombre : la pente de la tangente en x = a est la dérivée f′(a). L’outil mesure cette pente numériquement, donc vous obtenez la valeur de la dérivée au point sans dériver à la main.',
      },
      {
        q: 'Puis-je obtenir l’équation de la tangente, pas seulement la pente ?',
        a: 'Oui — le panneau d’analyse indique la tangente elle-même, d’où vous pouvez lire l’équation sous forme pente-ordonnée à l’origine. Pour y = x² en x = 1, c’est y = 2x − 1.',
      },
      {
        q: 'Pourquoi la tangente semble-t-elle fausse à un coin vif ?',
        a: 'Un coin a deux pentes unilatérales différentes, donc aucune droite unique n’y est tangente — la dérivée n’existe pas en ce point. Zoomez et vous verrez la courbe arriver et repartir sous des angles différents.',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/graph-piecewise-functions/',
      '/fr/math-functions/cubic/',
      '/fr/scientific-calculator/',
      '/fr/math-functions/quadratic/',
    ],
  },
  {
    slug: 'function-transformations',
    reviewedOn: '2026-11-28',
    title: 'Comment transformer des fonctions : translations, étirements et réflexions sur une calculatrice graphique',
    description: 'Transformez des fonctions : ajoutez des curseurs h, k et a, et regardez y = a·f(x − h) + k se transformer pendant que vous glissez.',
    sections: [
      {
        heading: 'La réponse directe',
        body: [
          'Transformer une fonction signifie changer son graphe d’une façon prévisible : la décaler vers la gauche, la droite, le haut ou le bas ; l’étirer ou la comprimer ; ou la réfléchir. La formule générale est y = a · f(b(x − h)) + k, valable pour n’importe quelle fonction de base f. Sur notre calculatrice, la façon la plus rapide de les apprendre est avec des curseurs : tapez la fonction de base, puis tapez la version transformée en utilisant des identifiants libres comme h, k et a — ils deviennent automatiquement des curseurs déplaçables, et le graphe se transforme en direct pendant que vous glissez.',
          'Commencez avec la base y = x² des expressions ci-dessous. Ajoutez y = (x - 2)^2 et regardez la parabole glisser de 2 unités vers la droite ; ajoutez y = x^2 + 3 et elle glisse de 3 unités vers le haut ; ajoutez y = 2*x^2 et elle se resserre ; ajoutez y = -x^2 et elle se retourne. Chaque changement isole une transformation, et c’est exactement ainsi qu’il faut les étudier — une à la fois.',
          'La version avec curseurs est encore meilleure pour l’intuition : tapez (x - h)^2 avec h comme identifiant libre, glissez h de −5 à 5, et la parabole glisse horizontalement. La direction surprend parfois — (x − 2)² décale vers la droite, pas vers la gauche — et la voir bouger en direct fait retenir la règle bien mieux que l’apprentissage par cœur.',
        ],
      },
      {
        heading: 'Translations : déplacer le graphe avec h et k',
        body: [
          'Les translations horizontales viennent de l’intérieur de la fonction : y = f(x − h) déplace le graphe de h unités vers la droite, et y = f(x + h) le déplace de h unités vers la gauche. La partie contre-intuitive est le signe — (x − 2)² est la parabole décalée vers la droite de 2, parce que la valeur qui se produisait en x = 0 se produit maintenant en x = 2. Glissez le curseur h sur (x - h)^2 et confirmez : un h positif déplace vers la droite.',
          'Les translations verticales viennent de l’extérieur : y = f(x) + k déplace le graphe de k unités vers le haut, y = f(x) − k le déplace vers le bas. Celles-ci se comportent exactement comme on s’y attend — x^2 + 3 soulève le sommet de (0, 0) à (0, 3). Combinez les deux pour y = (x - h)^2 + k et glissez h et k indépendamment : le sommet se trouve en (h, k), ce qui est la façon la plus rapide de lire n’importe quelle parabole décalée.',
          'Une erreur fréquente est de mal placer la translation : (x − 2)² n’est pas x² − 2, et x² − 4 décale la parabole de 4 vers le bas plutôt que vers la gauche ou la droite. Tracez x^2 - 4 et (x - 2)^2 ensemble pour voir la différence — l’une bouge verticalement, l’autre horizontalement, et la distinction est sans équivoque.',
        ],
      },
      {
        heading: 'Étirements et compressions : le multiplicateur a',
        body: [
          'L’étirement et la compression verticaux viennent de la multiplication de toute la fonction : y = a · f(x). Quand |a| > 1, le graphe s’étire verticalement loin de l’axe des x — 2*x^2 est plus étroite et plus raide que x². Quand 0 < |a| < 1, il se comprime vers l’axe — 0.5*x^2 est plus large et plus plate. Les abscisses à l’origine ne bougent pas ; seules les valeurs de y sont mises à l’échelle.',
          'L’étirement et la compression horizontaux viennent de la multiplication à l’intérieur : y = f(bx). Ici, l’effet est inversé par rapport à l’intuition : y = (2*x)^2 comprime la parabole horizontalement (cela se simplifie en 4x², un étirement vertical par 4), tandis que y = (0.5*x)^2 l’étire horizontalement. La règle est que remplacer x par bx met les distances horizontales à l’échelle 1/b.',
          'Utilisez un curseur pour a dans a*x^2 et glissez de 0,2 à 3 pour sentir la mise à l’échelle verticale en continu. Remarquez que le sommet ne bouge jamais — la mise à l’échelle verticale laisse les abscisses à l’origine fixes. Essayez ensuite a*(x - h)^2 + k avec les trois curseurs : vous contrôlez désormais entièrement la position et la forme de la parabole — c’est la compétence clé pour lire n’importe quelle quadratique transformée.',
        ],
      },
      {
        heading: 'Réflexions : retourner le graphe',
        body: [
          'Une réflexion par rapport à l’axe des x vient de la négation de toute la fonction : y = −f(x) retourne chaque valeur de y, donc -x^2 est la parabole retournée avec son maximum à l’origine. Une réflexion par rapport à l’axe des y vient de la négation à l’intérieur : y = f(−x) retourne gauche et droite — pour x², cela semble identique parce que la parabole est symétrique, donc testez-la sur une base asymétrique comme x³, où (-x)^3 se reflète visiblement.',
          'Les réflexions se combinent librement avec les autres transformations : y = -(x - 2)^2 + 1 est la parabole décalée de 2 vers la droite, retournée, et soulevée de 1 — sommet en (2, 1), ouverte vers le bas. Construisez-la une transformation à la fois avec des curseurs pour voir chaque étape agir à son tour.',
          'Les erreurs de signe sont le piège classique : −x² (négation après la mise au carré) est la réflexion, tandis que (−x)² égale x² et ne fait rien. La calculatrice suit l’ordre standard des opérations, donc -x^2 signifie −(x²). Si votre « réflexion » semble inchangée, vérifiez les parenthèses.',
        ],
      },
      {
        heading: 'L’ordre compte : lire y = a·f(b(x − h)) + k',
        body: [
          'Quand plusieurs transformations se combinent, lisez-les de l’intérieur vers l’extérieur. Dans y = 2*(x - 3)^2 + 1 : le (x − 3) décale de 3 vers la droite, le 2 étire verticalement par 2, et le +1 décale de 1 vers le haut. Travaillez depuis le x vers l’extérieur : d’abord les changements horizontaux (translations, puis échelle horizontale), puis les changements verticaux (échelle verticale, puis translation verticale).',
          'La forme factorisée compte pour les transformations horizontales. y = (2*x - 6)^2 doit se lire comme (2*(x - 3))^2 — une compression horizontale par 2 et un décalage de 3 vers la droite — et non un décalage de 6. Factorisez toujours le multiplicateur intérieur avant de lire la translation ; tracer ensemble les formes factorisée et non factorisée confirme qu’elles sont identiques.',
          'En dernier exercice, prenez n’importe quelle base des expressions à essayer et prédisez le graphe d’une version transformée avant de la taper : choisissez la translation, l’étirement et la réflexion, esquissez mentalement, puis entrez-la et vérifiez. Quand votre prédiction correspond à l’écran trois fois de suite, vous les avez vraiment comprises — pas seulement apprises par cœur.',
        ],
      },
    ],
    tryExpressions: ['x^2', '(x - 2)^2', '2*x^2', '-x^2'],
    keyTakeaways: [
      'y = f(x − h) + k translate le graphe : h le déplace vers la droite (contre-intuitivement), k le déplace vers le haut — le sommet de (x − h)² + k se trouve en (h, k).',
      'y = a·f(x) met à l’échelle verticalement (|a| > 1 étire, |a| < 1 comprime) ; y = f(bx) met les distances horizontales à l’échelle 1/b.',
      'y = −f(x) réfléchit par rapport à l’axe des x ; y = f(−x) réfléchit par rapport à l’axe des y.',
      'Les identifiants libres comme h, k et a deviennent des curseurs déplaçables — glissez-les pour voir chaque transformation en direct.',
      'Lisez les transformations combinées de l’intérieur vers l’extérieur, et factorisez les multiplicateurs horizontaux avant de lire la translation.',
    ],
    images: [
      {
        src: '/images/learn/function-transformations/graph-1.png',
        alt: 'Quatre paraboles : y = x², y = (x − 2)² décalée vers la droite, y = 2x² resserrée, y = −x² retournée.',
        caption: 'Les quatre expressions à essayer tracées ensemble : la parabole de base y = x² aux côtés de ses versions décalée vers la droite, étirée verticalement et réfléchie. Remarquez que chaque transformation change la forme ou la position tout en gardant le caractère parabolique.',
      },
      {
        src: '/images/learn/function-transformations/graph-2.png',
        alt: 'Graphe de la seule parabole de base y = x² avec son sommet à l’origine.',
        caption: 'La première expression à essayer seule : la fonction de base y = x², le point de départ de chaque transformation de cet article.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi (x − 2)² décale-t-elle vers la droite plutôt que vers la gauche ?',
        a: 'Parce que le graphe se déplace de sorte que chaque valeur de y se produise là où l’expression intérieure égale ce qu’elle valait avant : (x − 2)² est nulle en x = 2, là où x² était nulle en x = 0 — toute la forme s’est déplacée de 2 vers la droite. Glisser le curseur h sur (x - h)^2 le montre en direct.',
      },
      {
        q: 'Quelle est la différence entre 2x² et (2x)² ?',
        a: '2x² multiplie la sortie par 2 (un étirement vertical), tandis que (2x)² élève 2x au carré pour donner 4x² — équivalent à un étirement vertical par 4, ou à une compression horizontale par 2. Les parenthèses décident si le 2 met à l’échelle l’entrée ou la sortie.',
      },
      {
        q: 'Les transformations changent-elles le domaine et l’ensemble d’arrivée ?',
        a: 'Les translations et les étirements peuvent changer l’ensemble d’arrivée : x² a pour ensemble d’arrivée y ≥ 0, mais −x² + 3 a pour ensemble d’arrivée y ≤ 3. Les transformations horizontales ne changent jamais l’ensemble d’arrivée, et les translations verticales ne changent jamais quelles valeurs de x sont autorisées — le domaine d’un polynôme reste l’ensemble des réels partout.',
      },
    ],
    related: [
      '/fr/learn/graph-piecewise-functions/',
      '/fr/learn/tangent-line-at-a-point/',
      '/fr/math-functions/cubic/',
      '/fr/math-functions/quadratic/',
      '/fr/scientific-calculator/',
      '/fr/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'find-local-minimum-and-maximum',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver les valeurs de minimum et maximum locaux sur une calculatrice graphique',
    description: 'Trouvez les min et max locaux : ouvrez l’outil d’extrémum du panneau d’analyse et lisez les coordonnées exactes. Guide pour les élèves.',
    sections: [
      {
        heading: 'La réponse directe : tracez, ouvrez le panneau d’analyse, choisissez l’outil d’extrémum',
        body: [
          'Un maximum local est le point le plus haut d’un graphe dans son voisinage immédiat — un sommet. Un minimum local est le point le plus bas de son voisinage — une vallée. Sur cette calculatrice graphique, la façon la plus rapide de les trouver est l’outil d’extrémum du panneau d’analyse : tapez votre fonction (par exemple x^3 - 3*x), ouvrez le panneau d’analyse, choisissez le marqueur de minimum/maximum local, et cliquez près du sommet ou de la vallée. Un marqueur se pose sur le point exact et indique ses coordonnées — pour x^3 - 3*x, vous verrez un maximum local en (-1, 2) et un minimum local en (1, -2).',
          'C’est l’équivalent intégré des fonctions minimum et maximum d’une calculatrice portable : sur une TI-84, vous appuieriez sur 2nd → TRACE → 3:minimum ou 4:maximum et vous suivriez chaque point ; ici, vous ouvrez simplement le panneau d’analyse, choisissez l’outil d’extrémum, et le marqueur trouve l’extrémum pour vous une fois que vous cliquez à proximité. La suite de cet article détaille toute la méthode, la bonne lecture du résultat et sa vérification avec la dérivée.',
        ],
      },
      {
        heading: 'Étape par étape dans cette calculatrice',
        body: [
          '1. Entrez la fonction. Tapez le membre de droite dans une nouvelle expression cartésienne — pour cette démonstration, utilisez x^3 - 3*x. Utilisez ^ pour les puissances et un * explicite pour la multiplication. Le graphe se dessine immédiatement. 2. Cadrez le point. Si le sommet ou la vallée est hors écran, ajustez la fenêtre (dézoomez ou déplacez-vous) jusqu’à pouvoir le voir. Le marqueur a besoin d’un extrémum visible pour s’y accrocher. 3. Ouvrez le panneau d’analyse et choisissez l’outil de min/max locaux (extrémum). Cliquez sur le graphe près du sommet voulu. Le marqueur s’accroche au point le plus haut à proximité et affiche ses abscisses et ordonnées. 4. Répétez pour la vallée. Pour x^3 - 3*x, vous devriez lire un maximum local de y = 2 en x = -1 et un minimum local de y = -2 en x = 1.',
          'Pourquoi cliquer à proximité compte : l’outil explore autour du point où vous cliquez et se verrouille sur le premier extrémum rencontré. Si un graphe a plusieurs sommets, zoomez un peu et cliquez près de celui que vous voulez, sinon le marqueur risque de s’accrocher à un sommet voisin.',
        ],
      },
      {
        heading: 'Local vs global : bien lire le marqueur',
        body: [
          'Un maximum local est le point le plus haut près de lui — pas nécessairement le point le plus haut de tout le graphe. L’outil d’extrémum indique des extrémums locaux, donc chaque marqueur doit être lu comme un extrémum local, pas global. Par exemple, x^4 - 4*x^2 a un maximum local de 0 en x = 0, mais ses minima locaux sont de -4 en x ≈ ±1,414, et le graphe descend jusqu’à -4. Le minimum global ici est -4, trouvé aux deux minima locaux — et le seul marqueur du sommet ne vous l’apprendrait pas.',
          'Si seul un intervalle fermé vous intéresse, disons [-2, 2], souvenez-vous que l’outil ne signalera pas les bornes : le maximum global sur un intervalle fermé peut se trouver à une borne, où il n’y a pas de sommet sur lequel le marqueur puisse se poser. Ouvrez le tableau de valeurs, lisez les valeurs de y aux bornes, et comparez-les aux extrémums marqués avant de conclure sur le maximum global.',
        ],
      },
      {
        heading: 'Le contrôle par la dérivée : tangentes horizontales et changements de signe',
        body: [
          'Chaque extrémum local intérieur se trouve là où la tangente devient horizontale. Ouvrez l’outil de tangente du panneau d’analyse, posez une tangente au point marqué, et vous verrez une droite horizontale — la dérivée y est nulle. Pour x^3 - 3*x, la tangente en x = -1 et en x = 1 est parfaitement horizontale, ce qui confirme les deux marqueurs.',
          'Vous pouvez aussi tracer la dérivée elle-même. Entrez 3*x^2 - 3 (la dérivée de x^3 - 3*x) comme seconde expression : elle est négative entre x = -1 et x = 1 et positive à l’extérieur, traversant zéro exactement aux extrémums marqués. Ce changement de signe — de croissante à décroissante à un maximum, de décroissante à croissante à un minimum — est la signature mathématique d’un extrémum local, et voir la dérivée traverser zéro exactement là où se trouve votre marqueur est la confirmation la plus forte qui soit.',
        ],
      },
      {
        heading: 'Quand le marqueur rate (et comment corriger)',
        body: [
          'Trois situations déroutent l’outil. D’abord, un coin vif ou un point de rebroussement — pensez à abs(x) en x = 0 — est un vrai minimum local, mais le marqueur risque de ne pas s’y accrocher parce que l’outil cherche un sommet lisse ; c’est le tableau de valeurs qui tranche. Ensuite, un tronçon plat : un segment constant n’a pas de point le plus haut unique, donc n’attendez aucun marqueur là. Troisièmement, un problème de fenêtre : si l’extrémum se trouve hors de la fenêtre visible, l’outil n’a rien à trouver — dézoomez ou déplacez-vous jusqu’à ce que le sommet ou la vallée soit à l’écran, puis cliquez près de lui.',
          'Si deux extrémums sont proches l’un de l’autre, zoomez avant de cliquer pour que le marqueur se verrouille sur celui voulu. Et si un marqueur se pose à un endroit inattendu, vérifiez les valeurs de y dans le tableau de valeurs aux x voisins ; un rapide contrôle numérique prend quelques secondes et repère les mauvais clics.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^4 - 4*x^2'],
    keyTakeaways: [
      'Un maximum local est un sommet et un minimum local est une vallée dans son voisinage ; l’outil d’extrémum du panneau d’analyse les trouve.',
      'Cliquez près du sommet ou de la vallée — le marqueur s’accroche et indique les coordonnées exactes en x et en y.',
      'Les marqueurs indiquent des extrémums locaux ; sur un intervalle fermé, comparez avec les valeurs aux bornes pour une réponse globale.',
      'Une tangente horizontale et un changement de signe de la dérivée confirment chaque vrai extrémum.',
      'Zoomez pour que le point soit visible, et utilisez le tableau de valeurs pour les coins, les points de rebroussement et les tronçons plats.',
    ],
    images: [
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-1.png',
        alt: 'Graphes de x^3 - 3x et x^4 - 4x^2 sur un plan de coordonnées, chacun avec des sommets et des vallées visibles',
        caption: 'Les fonctions x^3 - 3x et x^4 - 4x^2 tracées ensemble. Remarquez les sommets et les vallées de chaque courbe — ce sont les extrémums locaux que l’outil de marqueurs du panneau d’analyse localise.',
      },
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-2.png',
        alt: 'Graphe de x^3 - 3x montrant un maximum local en (-1, 2) et un minimum local en (1, -2)',
        caption: 'x^3 - 3x seul. Le maximum local se trouve en (-1, 2) et le minimum local en (1, -2) — cliquez près de l’un ou l’autre point avec l’outil d’extrémum pour le marquer.',
      },
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre un maximum local et un maximum global ?',
        a: 'Un maximum local est le point le plus haut de son voisinage ; un maximum global est le point le plus haut partout sur le domaine ou l’intervalle qui vous intéresse. L’outil d’extrémum trouve des extrémums locaux. Pour une réponse globale sur un intervalle fermé, vérifiez aussi les valeurs de y aux bornes avec le tableau de valeurs.',
      },
      {
        q: 'L’outil dit qu’il n’y a pas de minimum, mais je vois une vallée. Pourquoi ?',
        a: 'Le plus probable est que la vallée soit hors de la fenêtre visible — dézoomez ou déplacez-vous jusqu’à ce qu’elle soit à l’écran, puis cliquez près d’elle. Si la vallée est un coin vif (comme le sommet de abs(x)), le marqueur risque de ne pas s’y accrocher ; utilisez le tableau de valeurs à la place.',
      },
      {
        q: 'Une fonction peut-elle avoir un maximum local et un minimum local à la même valeur de x ?',
        a: 'Non — un seul point ne peut pas être à la fois un sommet et une vallée. Mais des valeurs de x différentes peuvent partager la même valeur de y, comme les deux minima de x^4 - 4*x^2, tous deux en y = -4.',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/tangent-line-at-a-point/',
      '/fr/learn/graphing-inequalities/',
      '/fr/math-functions/cubic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-inverse-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des fonctions réciproques sur une calculatrice graphique',
    description: 'Tracez une fonction, sa réciproque et la droite y = x pour voir la symétrie. Méthode échanger-et-résoudre et test de la droite horizontale.',
    sections: [
      {
        heading: 'La réponse directe : réfléchir le graphe par rapport à la droite y = x',
        body: [
          'La réciproque d’une fonction la défait : si une fonction transforme 2 en 8, sa réciproque ramène 8 à 2. Graphiquement, la réciproque est l’image miroir du graphe d’origine par rapport à la droite diagonale y = x. Pour tracer une réciproque sur cette calculatrice, entrez donc la fonction (disons x^3), entrez x comme seconde expression pour dessiner la droite miroir, et entrez la formule réciproque — ici cbrt(x) — comme troisième expression. Vous verrez deux courbes qui sont des réflexions parfaites l’une de l’autre par rapport à la diagonale.',
          'Pour obtenir la formule réciproque, échangez x et y et résolvez pour y. Pour y = x^3, l’échange donne x = y^3, donc y = cbrt(x) — entrez cbrt(x). Pour y = 2*x + 1, l’échange donne x = 2*y + 1, donc y = (x - 1)/2 — entrez (x - 1)/2. La calculatrice fait le tracé ; à vous de faire le calcul.',
        ],
      },
      {
        heading: 'Étape par étape dans cette calculatrice',
        body: [
          '1. Entrez la fonction d’origine comme expression cartésienne, par exemple x^3. 2. Entrez x dans un nouvel emplacement d’expression. Cela dessine la droite y = x — le miroir dont votre œil a besoin pour juger la réflexion. 3. Entrez la formule réciproque : cbrt(x). Regardez les deux courbes : prenez n’importe quel point sur x^3, comme (2, 8), et vérifiez que (8, 2) se trouve sur cbrt(x). Cet échange de coordonnées — (a, b) devient (b, a) — est exactement ce que fait la réflexion par rapport à y = x.',
          'Pour un exemple linéaire, entrez 2*x + 1, puis x, puis (x - 1)/2. Les deux droites se croisent sur la diagonale y = x et se reflètent l’une l’autre par rapport à elle. Si elles ne semblent pas symétriques, revérifiez l’échange des variables dans votre calcul — la plupart des erreurs de tracé de réciproque sont des erreurs d’algèbre, pas des erreurs de calculatrice.',
        ],
      },
      {
        heading: 'Quand une fonction n’a pas de réciproque : le test de la droite horizontale',
        body: [
          'Une fonction n’a de réciproque que si elle ne répète jamais une valeur de y : chaque droite horizontale doit croiser son graphe au plus une fois. Entrez x^2, puis entrez 4 comme autre expression pour dessiner la droite horizontale y = 4 — elle croise la parabole deux fois, en x = -2 et x = 2. Aucune réciproque n’existe pour tout x^2, parce qu’il faudrait que 4 donne deux réponses à la fois.',
          'La solution est une restriction de domaine : ne gardez que la moitié de la parabole et elle devient inversible. Entrez la moitié restreinte comme expression paramétrique — x = t, y = t^2 — avec l’intervalle de t réglé sur [0, 10], ce qui ne dessine que la moitié droite. Entrez ensuite sqrt(x) comme expression cartésienne. La demi-parabole et sqrt(x) sont alors bien le reflet l’une de l’autre par rapport à y = x.',
        ],
      },
      {
        heading: 'Vérifier votre travail avec le tableau de valeurs',
        body: [
          'Ouvrez le tableau de valeurs des deux expressions et comparez les colonnes. Pour x^3 et cbrt(x), le tableau montre que x^3 transforme 2 en 8 tandis que cbrt(x) transforme 8 en 2 — chaque tableau est l’autre avec ses colonnes échangées. Si vos deux tableaux ne montrent pas cet échange, la formule que vous avez entrée n’est pas la réciproque.',
          'Un second contrôle est la composition. Entrez (cbrt(x))^3 comme expression de test — elle vaut x, donc son graphe devrait se trouver exactement sur la droite y = x que vous avez déjà dessinée. Si c’est le cas, votre réciproque est correcte.',
        ],
      },
      {
        heading: 'Pièges : domaines, valeurs principales et l’échange oublié',
        body: [
          'Trois erreurs reviennent sans cesse. D’abord, oublier d’échanger : entrer la formule d’origine une seconde fois au lieu de la version résolue pour y donne deux copies de la même courbe, pas une réflexion. Ensuite, le domaine : sqrt(x) et log(x) sont indéfinis pour les x non positifs dans cette calculatrice, donc leurs graphes s’arrêtent simplement là — la moitié manquante est le comportement correct, pas un bogue. Troisièmement, la trigonométrie inverse : asin, acos et atan ne renvoient que des valeurs principales — asin(0.5) vaut π/6, pas tous les angles dont le sinus vaut 0,5 — donc la réciproque que vous tracez ne couvre qu’une seule branche.',
          'Croisez la vue de réflexion avec le tableau de valeurs chaque fois que le domaine ou l’ensemble d’arrivée d’une fonction est restreint, et le graphe dira toujours la vérité.',
        ],
      },
    ],
    tryExpressions: ['x^3', 'cbrt(x)', 'x'],
    keyTakeaways: [
      'Le graphe d’une réciproque est l’image miroir de l’original par rapport à la droite y = x.',
      'Échangez x et y, résolvez pour y, et entrez cette formule — x^3 devient cbrt(x).',
      'Entrez x comme sa propre expression pour dessiner la droite miroir et juger la symétrie.',
      'Une fonction qui échoue au test de la droite horizontale, comme x^2, n’a pas de réciproque complète — restreignez d’abord le domaine.',
      'Vérifiez avec le tableau de valeurs : les colonnes d’entrée et de sortie doivent être échangées.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-functions/graph-1.png',
        alt: 'Graphes de x^3, de sa réciproque cbrt(x) et de la droite diagonale y = x, symétriques par rapport à la diagonale',
        caption: 'x^3, cbrt(x) et la droite y = x tracés ensemble. Remarquez que les deux courbes se reflètent l’une l’autre par rapport à la diagonale — c’est le signe distinctif d’une fonction et de sa réciproque.',
      },
      {
        src: '/images/learn/graph-inverse-functions/graph-2.png',
        alt: 'Graphe de x^3, une courbe cubique strictement croissante passant par l’origine',
        caption: 'x^3 seul. Comme il passe le test de la droite horizontale, il a une réciproque complète — la réflexion que vous voyez quand cbrt(x) est ajouté.',
      },
    ],
    faqs: [
      {
        q: 'Faut-il aussi tracer la droite y = x ?',
        a: 'Pas strictement — la réciproque se trace très bien sans elle. Mais la diagonale rend la réflexion visible d’un coup d’œil et aide à repérer les erreurs d’algèbre dans la formule échangée.',
      },
      {
        q: 'Pourquoi le graphe de ma réciproque ressemble-t-il à une demi-courbe seulement ?',
        a: 'Des restrictions de domaine. sqrt(x) et log(x) sont indéfinis pour les x non positifs, donc leurs graphes s’arrêtent à l’axe des y. Cette moitié manquante est le graphe correct, pas une erreur.',
      },
      {
        q: 'Puis-je tracer la réciproque de x^2 ?',
        a: 'Pas entièrement — x^2 échoue au test de la droite horizontale, donc aucune réciproque unique n’existe. Restreignez d’abord le domaine : entrez la moitié droite comme expression paramétrique x = t, y = t^2 avec un intervalle de t de [0, 10], et tracez sa réciproque sqrt(x).',
      },
    ],
    related: [
      '/fr/learn/function-transformations/',
      '/fr/learn/what-is-a-function/',
      '/fr/learn/graphing-inequalities/',
      '/fr/learn/graph-piecewise-functions/',
      '/fr/math-functions/cubic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'find-intersection-of-two-graphs',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver l’intersection de deux graphes sur une calculatrice graphique',
    description: 'Résolvez f(x) = g(x) graphiquement : tracez les deux côtés, utilisez les marqueurs d’intersection et lisez les solutions sur le graphe.',
    sections: [
      {
        heading: 'La réponse directe : les points d’intersection sont des solutions graphiques',
        body: [
          'Là où deux graphes se croisent, les deux fonctions partagent le même x et le même y — donc chaque point d’intersection est une solution de l’équation f(x) = g(x). Sur cette calculatrice : entrez les deux fonctions comme des expressions séparées (par exemple x^2 et -x + 3), ouvrez le panneau d’analyse, choisissez l’outil d’intersection, et cliquez près du croisement. Un marqueur indique les coordonnées. Ici, vous trouverez deux intersections : environ (1,303, 1,697) et (-2,303, 5,303).',
          'Chaque point marqué est une solution complète : remplacez x par ≈ 1,303 dans l’une ou l’autre formule et vous obtenez y ≈ 1,697. Si vous n’avez besoin que des valeurs de x — le but habituel quand on résout une équation — lisez l’abscisse du marqueur et ignorez l’ordonnée.',
        ],
      },
      {
        heading: 'Étape par étape dans cette calculatrice',
        body: [
          '1. Entrez chaque côté comme sa propre expression : x^2 dans un emplacement, -x + 3 dans le suivant. Les deux graphes se dessinent en couleurs différentes. 2. Cadrez les deux croisements. Déplacez-vous ou zoomez jusqu’à ce que chaque intersection soit visible ; le marqueur ne peut s’accrocher qu’à ce qui est à l’écran. 3. Ouvrez le panneau d’analyse et choisissez l’outil d’intersection. Cliquez près du premier croisement — le marqueur se verrouille et montre les coordonnées. Répétez près du second. 4. Notez les résultats : (≈1,303, 1,697) et (≈-2,303, 5,303).',
          'Si les graphes se croisent plus de deux fois, traitez-les un par un en cliquant près de chacun. Zoomez sur les régions encombrées pour que le marqueur saisisse le croisement voulu plutôt que son voisin.',
        ],
      },
      {
        heading: 'Résoudre des équations à la façon graphique',
        body: [
          'Toute équation à une variable peut se résoudre ainsi : mettez le côté gauche dans un emplacement d’expression et le côté droit dans un autre, puis croisez-les. Pour résoudre 2*x + 1 = 8, entrez 2*x + 1 et entrez 8 (une expression constante dessine une droite horizontale). La seule intersection se trouve en (3,5, 8) — et x = 3,5 est la solution, puisque 2(3,5) + 1 = 8.',
          'C’est la façon naturelle d’utiliser une calculatrice graphique comme résolveur d’équations : vous ne tapez pas l’équation dans une boîte de résolution, vous trouvez où deux graphes se rencontrent. Confirmez avec le tableau de valeurs : en x = 3,5, les deux expressions affichent 8.',
        ],
      },
      {
        heading: 'Lire les cas délicats : contacts, ratés et graphes supplémentaires',
        body: [
          'Tous les couples de graphes ne se comportent pas proprement. Des graphes tangents se touchent en un point sans se croiser — l’outil d’intersection le marque quand même, et cela compte toujours comme une solution (une racine répétée, comme x^2 touchant y = 0 à l’origine). Des droites parallèles ne se rencontrent jamais : aucun marqueur n’apparaît, ce qui indique correctement qu’il n’y a pas de solution. Et si deux graphes coïncident partout, chaque point est une intersection — une infinité de solutions.',
          'Avec trois graphes ou plus à l’écran, l’outil croise les paires : cliquez près du croisement des deux courbes que vous visez. Si le marqueur continue de saisir la mauvaise paire, masquez temporairement les expressions supplémentaires et travaillez avec seulement les deux dont vous avez besoin.',
        ],
      },
      {
        heading: 'Obtenir des coordonnées précises à chaque fois',
        body: [
          'Le marqueur est un outil numérique : mettez-le dans de bonnes conditions. D’abord, zoomez : un marqueur placé sur une large fenêtre est approximatif, tandis que zoomer près du croisement avant de cliquer affine les coordonnées indiquées. Ensuite, vérifiez avec l’algèbre ou le tableau de valeurs quand la précision compte — les intersections exactes de x^2 et -x + 3 viennent de la résolution de x^2 + x - 3 = 0, qui donne x = (-1 ± √13)/2, soit x ≈ 1,303 et x ≈ -2,303.',
          'Troisièmement, surveillez la fenêtre : les intersections hors de la fenêtre visible ne sont jamais trouvées, donc un résultat « pas d’intersection » sur une vue zoomée peut simplement signifier que le croisement est hors écran. Dézoomez, déplacez-vous, et réessayez avant de conclure que les graphes ne se rencontrent jamais.',
        ],
      },
    ],
    tryExpressions: ['x^2', '-x + 3', '8'],
    keyTakeaways: [
      'Un point d’intersection vérifie les deux fonctions à la fois — c’est une solution graphique de f(x) = g(x).',
      'Entrez les deux côtés séparément, ouvrez le panneau d’analyse, choisissez l’outil d’intersection, et cliquez près du croisement.',
      'Pour résoudre une équation à une variable, tracez chaque côté et croisez-les ; l’abscisse est la solution.',
      'Un contact compte toujours comme une solution (racine répétée) ; l’absence de marqueur signifie l’absence de solution.',
      'Zoomez pour la précision, et vérifiez avec le tableau de valeurs ou l’algèbre quand la précision compte.',
    ],
    images: [
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-1.png',
        alt: 'Graphes de x^2, -x + 3 et de la droite horizontale y = 8 sur un plan de coordonnées',
        caption: 'x^2, -x + 3 et la droite y = 8 tracés ensemble. La parabole et la droite inclinée se croisent deux fois — chaque croisement est une solution de x^2 = -x + 3.',
      },
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-2.png',
        alt: 'Graphe de la parabole x^2 ouverte vers le haut avec son sommet à l’origine',
        caption: 'x^2 seul. Ajouter une seconde expression, comme -x + 3, transforme le graphe en résolveur d’équations graphique.',
      },
    ],
    faqs: [
      {
        q: 'Et si les graphes se croisent plus d’une fois ?',
        a: 'Marquez-les un à la fois : cliquez près de chaque croisement séparément et notez les coordonnées de chaque marqueur. Zoomez sur les régions encombrées pour que le marqueur se verrouille sur le croisement voulu.',
      },
      {
        q: 'L’outil n’a rien trouvé, mais les graphes se croisent clairement. Pourquoi ?',
        a: 'Le croisement est probablement hors de la fenêtre visible. Dézoomez ou déplacez-vous jusqu’à ce que l’intersection soit à l’écran, puis cliquez près d’elle.',
      },
      {
        q: 'L’ordonnée de l’intersection est-elle jamais utile, ou seulement l’abscisse ?',
        a: 'Pour la résolution d’équations pure, l’abscisse est la solution. L’ordonnée compte quand les deux coordonnées ont un sens — par exemple, le seuil de rentabilité où un graphe de coût rencontre un graphe de revenu.',
      },
    ],
    related: [
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/graphing-inequalities/',
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/math-functions/quadratic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'increasing-and-decreasing-intervals',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver les intervalles de croissance et de décroissance sur une calculatrice graphique',
    description: 'Trouvez où une fonction monte et descend : utilisez le tracé de la dérivée et les marqueurs de min/max pour découper le domaine en intervalles.',
    sections: [
      {
        heading: 'La réponse directe : trouvez les extrémums, puis lisez entre eux',
        body: [
          'Une fonction est croissante sur un intervalle quand son graphe monte de gauche à droite, et décroissante quand il descend. La façon la plus rapide de trouver ces intervalles sur cette calculatrice : marquez les extrémums locaux (sommets et vallées) avec l’outil d’extrémum du panneau d’analyse — ce sont les points de frontière où la montée devient descente et inversement. Pour x^3 - 3*x, les marqueurs se placent en x = -1 (maximum) et x = 1 (minimum), ce qui découpe la droite des nombres en trois morceaux : croissante sur (-∞, -1), décroissante sur (-1, 1), et croissante sur (1, ∞).',
          'C’est toute la méthode en une phrase : les extrémums sont les bornes, et les intervalles entre eux sont les zones à lire. Regardez si le graphe monte ou descend à l’intérieur de chaque zone, et vous avez votre réponse.',
        ],
      },
      {
        heading: 'Étape par étape dans cette calculatrice',
        body: [
          '1. Entrez la fonction, par exemple x^3 - 3*x. 2. Ouvrez le panneau d’analyse, choisissez l’outil d’extrémum, et marquez chaque maximum et minimum local en vue. Notez leurs abscisses : -1 et 1. 3. Listez les abscisses dans l’ordre et lisez le graphe entre deux consécutives. Entre -1 et 1, la courbe descend, donc la fonction est décroissante sur (-1, 1) ; à l’extérieur, elle monte, donc elle est croissante sur (-∞, -1) et (1, ∞).',
          'Écrivez les intervalles avec des bornes ouvertes aux extrémums — (-1, 1), et non [-1, 1] — parce qu’au sommet ou à la vallée exacts, la fonction n’est momentanément ni croissante ni décroissante. Cette convention d’intervalle ouvert est celle qu’attendent les manuels et les examens.',
        ],
      },
      {
        heading: 'Confirmer avec le tracé de la dérivée',
        body: [
          'Un graphe qui monte a une pente positive et un graphe qui descend une pente négative, le signe de la dérivée est donc une seconde confirmation indépendante. Entrez 3*x^2 - 3 — la dérivée de x^3 - 3*x — comme seconde expression. Là où cette courbe se trouve au-dessus de l’axe des x, la fonction d’origine est croissante ; là où elle se trouve en dessous, l’originale est décroissante. Vous la verrez positive hors de [-1, 1] et négative à l’intérieur, ce qui correspond exactement aux intervalles trouvés à partir des extrémums.',
          'Vous pouvez aussi utiliser le tracé de dérivée numérique du panneau d’analyse, qui dessine la dérivée sans que vous tapiez la formule. Dans les deux cas, la dérivée traverse zéro précisément aux extrémums marqués — de croissante à décroissante à un maximum, de décroissante à croissante à un minimum — reliant les deux vues.',
        ],
      },
      {
        heading: 'Un contrôle numérique de bon sens avec le tableau de valeurs',
        body: [
          'Ouvrez le tableau de valeurs et lisez la colonne des y. Prenez deux valeurs de x à l’intérieur de (-1, 1), disons 0 et 0,5 : y passe de 0 à -1,375, en descendant — décroissante, confirmé. Prenez 2 et 3, tous deux à droite de 1 : y passe de 2 à 18, en montant — croissante, confirmé.',
          'Le tableau est aussi votre recours quand le graphe est ambigu : pour une fonction qui ondule beaucoup, les marqueurs d’extrémum donnent les bornes et le tableau confirme la direction à l’intérieur de chacune. Deux valeurs de x par intervalle suffisent pour un contrôle de bon sens.',
        ],
      },
      {
        heading: 'Cas limites : plats, coins et fonctions monotones',
        body: [
          'Les tronçons constants ne sont ni croissants ni décroissants — la dérivée y vaut zéro, et l’outil d’extrémum ne trouve aucun marqueur, ce qui est la bonne réponse. Un coin vif, comme le sommet de abs(x), peut toujours séparer un intervalle décroissant d’un intervalle croissant même si aucun sommet lisse n’existe ; le tableau de valeurs indique la direction de chaque côté.',
          'Certaines fonctions ne changent jamais de direction. x^3 est croissante partout — sur (-∞, ∞) — et -x^3 est décroissante partout. Si l’outil d’extrémum ne trouve rien sur tout le graphe visible, vérifiez la dérivée : une dérivée qui ne change jamais de signe signifie un seul intervalle couvrant tout le domaine.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', '3*x^2 - 3'],
    keyTakeaways: [
      'Les extrémums sont les points de frontière : les intervalles croissants et décroissants se trouvent entre eux.',
      'Marquez tous les extrémums locaux, ordonnez leurs abscisses, et lisez la direction du graphe dans chaque écart.',
      'Une dérivée positive signifie croissante, une dérivée négative signifie décroissante — tracez la dérivée pour confirmer.',
      'Écrivez les intervalles avec des bornes ouvertes aux extrémums : (-1, 1), et non [-1, 1].',
      'Les tronçons plats ne sont ni croissants ni décroissants ; les coins peuvent toujours découper des intervalles — vérifiez avec le tableau de valeurs.',
    ],
    images: [
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-1.png',
        alt: 'Graphes de x^3 - 3x et de sa dérivée 3x^2 - 3 sur un plan de coordonnées',
        caption: 'x^3 - 3x avec sa dérivée 3x^2 - 3 tracés ensemble. Remarquez que la dérivée se trouve au-dessus de l’axe des x exactement là où la cubique monte, et en dessous là où la cubique descend.',
      },
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-2.png',
        alt: 'Graphe de x^3 - 3x montant, descendant entre x = -1 et x = 1, puis montant à nouveau',
        caption: 'x^3 - 3x seul. Le sommet en x = -1 et la vallée en x = 1 découpent le graphe en intervalles croissants et décroissants.',
      },
    ],
    faqs: [
      {
        q: 'Les bornes des intervalles doivent-elles être ouvertes ou fermées aux extrémums ?',
        a: 'Ouvertes. Au sommet ou à la vallée exacts, la fonction n’est momentanément ni croissante ni décroissante, donc la convention standard écrit (-1, 1) plutôt que [-1, 1].',
      },
      {
        q: 'Et si la dérivée est nulle sur tout un intervalle ?',
        a: 'Alors la fonction y est constante — ni croissante ni décroissante. La dérivée y vaut zéro sur tout ce tronçon.',
      },
      {
        q: 'Puis-je trouver ces intervalles sans calcul différentiel ?',
        a: 'Oui. Les marqueurs d’extrémum plus le tableau de valeurs suffisent : les marqueurs donnent les valeurs de x de frontière et le tableau confirme si les valeurs de y montent ou descendent entre elles. Le tracé de la dérivée est une confirmation, pas une exigence.',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/learn/find-local-minimum-and-maximum/',
      '/fr/learn/tangent-line-at-a-point/',
      '/fr/learn/graphing-inequalities/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'end-behavior-of-polynomial-graphs',
    reviewedOn: '2026-11-28',
    title: 'Comportement aux extrémités des graphes de polynômes : comment le déterminer sur une calculatrice graphique',
    description: 'Prévoyez où vont les extrémités d’un polynôme grâce au test du coefficient dominant, puis confirmez avec une vue dézoomée du graphe.',
    sections: [
      {
        heading: 'La réponse directe : le terme dominant décide des deux extrémités',
        body: [
          'Le comportement aux extrémités est la direction que prennent les deux bouts d’un graphe quand x → -∞ et x → +∞. Pour un polynôme, seules deux choses comptent : si le degré est impair ou pair, et si le coefficient dominant est positif ou négatif. Les quatre combinaisons couvrent tout : degré impair avec coefficient dominant positif, descend à gauche et monte à droite ; impair avec coefficient négatif, l’inverse ; degré pair avec coefficient positif, monte aux deux bouts ; pair avec coefficient négatif, descend aux deux bouts.',
          'Donc pour x^3 - 2*x (degré impair, coefficient dominant positif), la réponse est : en bas à gauche, en haut à droite — avant même de toucher à la calculatrice. Le rôle de la calculatrice est de confirmer la prédiction, pas de la remplacer.',
        ],
      },
      {
        heading: 'Étape par étape dans cette calculatrice',
        body: [
          '1. Entrez le polynôme, par exemple x^3 - 2*x — degré impair, coefficient dominant positif. 2. Dézoomez : élargissez la fenêtre sur les deux axes jusqu’à ce que les ondulations du milieu rétrécissent et que les extrémités dominent l’image. Vous verrez l’extrémité gauche plonger vers le bas et l’extrémité droite grimper vers le haut — en bas à gauche, en haut à droite, exactement comme le test le prédit. 3. Entrez maintenant -x^4 + 3*x^2 — degré pair, coefficient dominant négatif. En dézoomant, les deux extrémités plongent vers le bas. 4. Prédisez avant de regarder : dites les deux directions à voix haute, puis dézoomez pour confirmer. Cette habitude fait de la calculatrice un professeur plutôt qu’un simple corrigé.',
          'Utilisez délibérément les réglages de fenêtre et de zoom ici : une fenêtre par défaut est dimensionnée pour le milieu du graphe, pas pour les extrémités, et juger le comportement aux extrémités sans dézoomer est l’erreur la plus fréquente.',
        ],
      },
      {
        heading: 'Pourquoi seul le terme de plus haut degré compte',
        body: [
          'Loin de l’origine, le terme de plus haut degré écrase tout le reste. Prenez x^3 - 2*x en x = 100 : x^3 vaut 1 000 000 tandis que -2*x vaut juste -200 — le -200 déplace à peine le total. En x = -100, x^3 vaut -1 000 000 et domine à nouveau. Donc pour les grands |x|, le graphe se comporte comme son seul terme dominant : x^3 plonge à gauche et grimpe à droite, et -x^4 plonge des deux côtés.',
          'C’est aussi pourquoi les termes du milieu peuvent être ignorés pour les extrémités mais pas pour le milieu : -x^4 + 3*x^2 ondule près de l’origine à cause du terme 3*x^2, pourtant les deux extrémités tombent toujours, parce que -x^4 gagne le bras de fer à grande échelle.',
        ],
      },
      {
        heading: 'Confirmer le comportement aux extrémités avec le tableau de valeurs',
        body: [
          'Le tableau de valeurs donne une confirmation numérique indiscutable. Ouvrez-le pour x^3 - 2*x et regardez les grands |x| : en x = 100, y ≈ 999 800 ; en x = -100, y ≈ -999 800 — en bas à gauche, en haut à droite. Pour -x^4 + 3*x^2 : en x = 100 et x = -100, y ≈ -99 970 000 des deux côtés — en bas, en bas.',
          'Vérifiez aussi une seconde paire de valeurs de x plus grandes : si les valeurs de y continuent de croître dans la même direction, les extrémités sont fixées. Le tableau est particulièrement utile quand le graphe est trop raide pour être lu confortablement à fort dézoom.',
        ],
      },
      {
        heading: 'Erreurs à éviter',
        body: [
          'D’abord, la fenêtre trop petite : sur une fenêtre par défaut, les extrémités d’un polynôme peuvent sembler plates ou être coupées, et x^3 - 2*x peut même sembler se stabiliser. Dézoomez toujours avant de juger les extrémités. Ensuite, le mauvais terme « dominant » : le terme dominant est celui de plus haut degré, pas le premier écrit — dans -x^4 + 3*x^2, c’est -x^4, et dans x^2 - 3*x^5, c’est -3*x^5, qui est de degré impair avec un coefficient négatif, donc en haut à gauche et en bas à droite.',
          'Troisièmement, ne confondez pas les extrémités avec les abscisses à l’origine : le test du coefficient dominant ne dit rien sur l’endroit où le graphe croise les axes. Les zéros et les abscisses sont une autre question pour un autre outil — les marqueurs de racines du panneau d’analyse.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 2*x', '-x^4 + 3*x^2'],
    keyTakeaways: [
      'Le comportement aux extrémités est la direction que prend le graphe quand x → ±∞ ; la parité du degré plus le signe du coefficient dominant le décident.',
      'Impair/positif : en bas à gauche, en haut à droite. Impair/négatif : en haut à gauche, en bas à droite. Pair/positif : en haut, en haut. Pair/négatif : en bas, en bas.',
      'Dézoomez jusqu’à ce que les extrémités dominent avant de juger — une fenêtre par défaut trompe.',
      'Le terme de plus haut degré domine pour les grands |x| ; les termes du milieu ne façonnent que le milieu du graphe.',
      'Confirmez numériquement avec le tableau de valeurs aux grands x positifs et négatifs.',
    ],
    images: [
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-1.png',
        alt: 'Graphes dézoomés de x^3 - 2x et -x^4 + 3x^2 montrant leurs comportements aux extrémités opposés',
        caption: 'x^3 - 2x et -x^4 + 3x^2 tracés ensemble, en dézoomant. Remarquez que la cubique plonge à gauche et grimpe à droite tandis que la quartique tombe aux deux bouts — le test du coefficient dominant en action.',
      },
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-2.png',
        alt: 'Graphe dézoomé de x^3 - 2x avec son extrémité gauche qui descend et son extrémité droite qui monte',
        caption: 'x^3 - 2x seul, en dézoomant. Les ondulations du milieu rétrécissent et les extrémités prennent le dessus : en bas à gauche, en haut à droite.',
      },
    ],
    faqs: [
      {
        q: 'Le comportement aux extrémités m’indique-t-il l’ordonnée à l’origine ou les zéros ?',
        a: 'Non — le comportement aux extrémités ne décrit que l’extrême gauche et l’extrême droite du graphe. Utilisez les marqueurs de racines du panneau d’analyse pour trouver les zéros et les abscisses à l’origine.',
      },
      {
        q: 'Pourquoi les extrémités de mon polynôme semblent-elles plates à l’écran ?',
        a: 'La fenêtre est trop petite. Élargissez la fenêtre sur les deux axes (dézoomez) jusqu’à ce que les extrémités dominent l’image ; une fenêtre par défaut est dimensionnée pour le milieu du graphe, pas pour ses extrémités.',
      },
      {
        q: 'Quel est le coefficient dominant de x^2 - 3*x^5 ?',
        a: '-3. Le terme dominant est le terme de plus haut degré, -3*x^5, et non le premier terme écrit. Il est de degré impair avec un coefficient négatif, donc le graphe monte à gauche et descend à droite.',
      },
    ],
    related: [
      '/fr/learn/find-local-minimum-and-maximum/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/math-functions/quadratic/',
      '/fr/math-functions/cubic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-3d-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des fonctions 3D sur une calculatrice graphique en ligne',
    description: 'Tracez des fonctions 3D en ligne : tapez z = f(x, y), tournez la vue et explorez des surfaces comme les paraboloïdes et les selles.',
    sections: [
      {
        heading: 'La réponse courte : ouvrez le traceur 3D et tapez z',
        body: [
          'Pour tracer une fonction 3D, ouvrez le traceur 3D sur /3d/, cliquez sur la saisie d’expression, et tapez une expression en z comme (x^2 + y^2)/10. La surface apparaît immédiatement : pour (x^2 + y^2)/10, vous obtenez un paraboloïde en forme de bol ouvert vers le haut. (J’ai divisé par 10 parce que le traceur dessine mieux les surfaces raides quand elles restent près du milieu de son intervalle en z ; la forme reste le même paraboloïde.) Glissez ensuite la surface pour tourner la vue et faites défiler ou pincez pour zoomer et dézoomer.',
          'C’est toute la méthode. La suite de cette page vous apprend à lire ce que vous voyez : tourner la vue pour comprendre la forme, zoomer pour inspecter une région, et relier la surface aux graphes 2D que vous connaissez déjà. Si vous savez taper x^2 dans la calculatrice 2D, vous connaissez déjà la syntaxe de la 3D.',
        ],
      },
      {
        heading: 'Taper une expression 3D : la même syntaxe, plus y',
        body: [
          'Une expression 3D est une formule pour z en fonction de x et y, écrite exactement comme vous écririez une expression 2D, avec y en plus. Utilisez ^ pour les puissances et écrivez toujours la multiplication explicitement : tapez (x^2 + y^2)/10, 2*x*y ou sin(x)*cos(y), jamais 2xy ou x2. La même bibliothèque de fonctions s’applique : sin, cos, tan, exp, log, sqrt, abs et les constantes pi et e fonctionnent tous dans une expression en z.',
          'Surveillez le domaine, parce que des parties d’une surface peuvent légitimement manquer. L’expression sqrt(9 - x^2 - y^2) décrit la moitié supérieure d’une sphère de rayon 3, mais elle est indéfinie partout où x^2 + y^2 est supérieur à 9, donc ces parties de la surface ne sont tout simplement pas dessinées. Une zone vide sur une surface est généralement un problème de domaine, pas un bogue : la calculatrice refuse de tracer des points où la formule n’a pas de valeur.',
        ],
      },
      {
        heading: 'Tourner et lire la surface',
        body: [
          'Une surface peut sembler déroutante sous l’angle par défaut, tournez-la donc. Glissez la vue sur le côté et regardez le paraboloïde z = (x^2 + y^2)/10 de face : de côté, il ressemble à la parabole familière z = x^2/10. Ce n’est pas un hasard. Découper une surface avec un plan vertical (ici, fixer y = 0) laisse une courbe 2D, et cette courbe est exactement le type de graphe que vous savez déjà lire. La rotation est la façon de chercher ces coupes.',
          'Tracez maintenant z = x^2 - y^2 et tournez-la. Le long de l’axe des x, la surface se courbe vers le haut comme une parabole, mais le long de l’axe des y, elle se courbe vers le bas comme une parabole renversée. Le point à l’origine est un point de selle : un minimum dans une direction et un maximum dans une autre. Aucune vue 2D de cette surface ne raconte toute l’histoire, et c’est pourquoi le traceur 3D vaut le coup : la rotation révèle une structure qu’un seul angle fixe cache.',
        ],
      },
      {
        heading: 'Explorer les paramètres avec des curseurs',
        body: [
          'Les identifiants libres comme a, b, h et k deviennent automatiquement des variables curseur que vous pouvez glisser. Sur la page 3D, c’est un moyen puissant d’explorer des familles de surfaces. Entrez z = a*x^2 + b*y^2 et glissez les curseurs : avec a et b tous deux positifs, vous voyez un paraboloïde, et dès que l’un d’eux devient négatif, la surface se transforme en selle. Vous regardez l’algèbre devenir géométrie en temps réel.',
          'Les curseurs servent aussi pour les décalages. L’expression z = (x - h)^2 + y^2 est le paraboloïde avec son point le plus bas déplacé en x = h, et glisser h fait glisser tout le bol vers la gauche et la droite. C’est la même idée de décalage que vous connaissez peut-être pour les paraboles 2D, agissant maintenant sur une surface. Changez un paramètre à la fois, tournez la vue, et dites à voix haute ce qui a changé : c’est ainsi qu’on finit par relier les formules aux formes.',
        ],
      },
      {
        heading: 'Trois exercices pour développer l’intuition 3D',
        body: [
          'D’abord, tracez z = (x^2 + y^2)/10, tournez vers une vue de côté, et confirmez que la silhouette est la parabole z = x^2/10, l’analogue 2D proposé ci-dessous parmi les expressions à essayer. Puis regardez directement d’en haut : la surface est parfaitement circulaire, symétrique dans toutes les directions. Ensuite, tracez z = x^2 - y^2 et trouvez la selle à l’origine en tournant jusqu’à pouvoir voir la courbe vers le haut d’un côté et la courbe vers le bas de l’autre.',
          'Troisièmement, tracez z = sin(x)*cos(y) et dézoomez. Vous verrez un motif répété de collines et de vallées, la version 3D de l’onde sinusoïdale que vous connaissez en 2D. Remarquez que chacun de ces exercices part d’une courbe 2D pour arriver à sa contrepartie 3D : du paraboloïde à la parabole, de la selle à deux paraboles opposées, de la surface ondulée à l’onde sinusoïdale. C’est ce lien entre 2D et 3D que le traceur 3D vous apprend vraiment.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)', 'x^2 - 2*x'],
    keyTakeaways: [
      'Le traceur 3D trace des surfaces z = f(x, y) : tapez l’expression, glissez pour tourner, faites défiler pour zoomer.',
      'Utilisez ^ pour les puissances et écrivez la multiplication explicitement, par exemple 2*x*y ; la bibliothèque de fonctions 2D fonctionne aussi en 3D.',
      'Les zones vides d’une surface signifient que l’expression y est indéfinie, par exemple la racine carrée d’un nombre négatif.',
      'Les identifiants libres comme a, b et h deviennent des curseurs déplaçables, vous pouvez donc transformer un paraboloïde en selle.',
      'Tournez vers une vue de côté pour lire une surface comme ses coupes 2D, que vous savez déjà interpréter.',
    ],
    images: [
      {
        src: '/images/learn/graph-3d-functions/graph-1.png',
        alt: 'Surface 3D de z = (x^2 + y^2)/10, un paraboloïde ouvert vers le haut, vu sous un angle',
        caption: 'La surface z = (x^2 + y^2)/10 : un paraboloïde ouvert vers le haut, réduit pour tenir dans l’intervalle en z du traceur. Glissez pour tourner la vue et faites défiler pour zoomer sur le point le plus bas.',
      },
      {
        src: '/images/learn/graph-3d-functions/graph-2.png',
        alt: 'Surface 3D de z = x^2 - y^2, une selle qui se courbe vers le haut le long de x et vers le bas le long de y',
        caption: 'La surface z = x^2 - y^2 : une selle. Elle se courbe vers le haut le long de l’axe des x et vers le bas le long de l’axe des y, avec un point de selle à l’origine.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi ma surface 3D a-t-elle des zones manquantes ?',
        a: 'L’expression est indéfinie dans ces régions, donc rien n’y est dessiné. Par exemple, sqrt(9 - x^2 - y^2) n’a pas de valeurs là où x^2 + y^2 dépasse 9, la surface se réduit alors à une demi-sphère. Tournez la vue pour vérifier si la zone manquante correspond au domaine que vous attendez.',
      },
      {
        q: 'Le traceur 3D peut-il trouver des minimums, des maximums ou des intégrales ?',
        a: 'Non. Le traceur 3D couvre la saisie d’une expression en z, la rotation de la vue et le zoom. Les outils d’analyse (racines, extrémums, tangentes, aires intégrales) appartiennent à la calculatrice 2D. Pour la 3D, lisez les formes visuellement : tournez vers une vue de côté et interprétez la coupe.',
      },
      {
        q: 'Quel est le lien entre une surface 3D et les graphes 2D que je connais déjà ?',
        a: 'Fixer une variable transforme une surface en courbe 2D. Fixer y = 0 dans z = (x^2 + y^2)/10 laisse z = x^2/10, une parabole ordinaire, et c’est pourquoi tourner un paraboloïde vers une vue de côté montre une silhouette de parabole.',
      },
    ],
    related: [
      '/fr/3d/',
      '/fr/graphing-calculator/',
      '/fr/learn/function-transformations/',
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/learn/graph-polar-equations/',
      '/fr/examples/lissajous-curve/',
      '/fr/math-functions/quadratic/',
    ],
  },
  {
    slug: 'holes-in-rational-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver les trous dans les fonctions rationnelles (calculatrice graphique)',
    description: 'Trouvez les trous des fonctions rationnelles : factorisez, simplifiez, puis laissez le tableau de valeurs révéler le point indéfini.',
    sections: [
      {
        heading: 'La réponse courte : le graphe ment, le tableau dit la vérité',
        body: [
          'Un trou dans une fonction rationnelle est un seul point manquant où un facteur s’est simplifié à la fois au numérateur et au dénominateur. Entrez (x^2 - 1)/(x - 1) dans la calculatrice et elle dessine ce qui ressemble à une droite parfaitement solide. Mais ouvrez le tableau de valeurs et parcourez jusqu’à x = 1 : cette ligne est indéfinie. Le graphe semble continu, pourtant la fonction a un trou au point (1, 2).',
          'C’est la leçon clé de cet article. Le graphe seul ne vous montrera pas un trou de façon fiable, parce qu’un écart d’un point est généralement invisible à un zoom normal. Avec la calculatrice, la méthode fiable consiste à factoriser l’expression, la simplifier, puis confirmer le trou dans le tableau de valeurs, où apparaît la ligne indéfinie.',
        ],
      },
      {
        heading: 'L’algèbre derrière un trou',
        body: [
          'Factorisez le numérateur de (x^2 - 1)/(x - 1) et vous obtenez (x - 1)*(x + 1). Le facteur (x - 1) apparaît à la fois au numérateur et au dénominateur, donc il se simplifie, laissant la forme simplifiée x + 1. Mais la simplification n’est valable que quand le facteur simplifié est non nul : en x = 1, l’expression d’origine divise par zéro, donc x = 1 est exclu du domaine même si la forme simplifiée x + 1 y est définie.',
          'La règle se généralise : chaque fois que le même facteur se simplifie en haut et en bas, la fonction d’origine a un trou à la valeur de x qui annule ce facteur, et le trou se trouve sur le graphe de la fonction simplifiée. Ici, la fonction simplifiée est y = x + 1, donc le trou est le point (1, 2), parce que 1 + 1 = 2. Pour trouver n’importe quel trou : factorisez complètement, simplifiez les facteurs communs, et remplacez x par cette valeur dans l’expression simplifiée pour obtenir l’ordonnée.',
        ],
      },
      {
        heading: 'La méthode avec la calculatrice, étape par étape',
        body: [
          'D’abord, entrez (x^2 - 1)/(x - 1) comme expression cartésienne. Ensuite, entrez x + 1 comme seconde expression. Les deux graphes se superposent exactement partout sauf en x = 1. Voir le chevauchement confirme votre factorisation : la fonction rationnelle se comporte comme la droite simplifiée à chaque x où elle est définie, ce qui est exactement ce que signifie une discontinuité effaçable.',
          'Troisièmement, ouvrez le tableau de valeurs depuis le panneau d’analyse et trouvez la ligne pour x = 1. Elle montre indéfini, tandis que les lignes de part et d’autre montrent des valeurs qui approchent 2. Quatrièmement, zoomez autour de x = 1 pour vous convaincre que rien de spectaculaire ne se passe à proximité : pas de saut, pas d’asymptote, juste une droite lisse avec un point manquant. Si vous pouvez voir le chevauchement, la ligne indéfinie et un comportement calme au voisinage du point, vous avez trouvé le trou de trois façons indépendantes.',
        ],
      },
      {
        heading: 'Trou vs asymptote verticale : ne les confondez pas',
        body: [
          'Un trou et une asymptote verticale viennent tous deux d’une division par zéro, mais ce sont deux choses très différentes. Un trou apparaît quand le facteur nul se simplifie à la fois au numérateur et au dénominateur. Une asymptote verticale apparaît quand un facteur reste au dénominateur après simplification, comme dans (x + 1)/(x - 1) : en x = 1, le dénominateur est nul et rien ne se simplifie, donc le graphe s’envole vers l’infini positif et négatif au lieu de traverser la zone sans histoire.',
          'Le tableau de valeurs permet de les distinguer sans ambiguïté. Près d’un trou, les lignes voisines approchent un nombre fini (ici, des valeurs proches de 2). Près d’une asymptote verticale, les lignes voisines grandissent énormément en valeur absolue. Si les valeurs voisines restent finies, c’est un trou ; si elles explosent, c’est une asymptote. Gardez bien ces deux cas distincts, et consultez l’article dédié aux asymptotes pour le traitement complet du second cas.',
        ],
      },
      {
        heading: 'Trois trous pour s’entraîner',
        body: [
          'Essayez (x^2 - 4)/(x - 2). La factorisation donne (x - 2)*(x + 2) sur (x - 2), ce qui se simplifie en x + 2 avec x différent de 2, donc le trou est en (2, 4). Essayez ensuite (x^2 + 2*x)/x : le numérateur se factorise en x*(x + 2), le x se simplifie, et le trou est en (0, 2). Dans chaque cas, superposez l’expression simplifiée et vérifiez le tableau pour la ligne indéfinie.',
          'Essayez ensuite un cas dont on ne vous a pas donné la réponse : ((x - 3)*(x + 3))/(x - 3). Trouvez vous-même le facteur simplifié et le trou, puis vérifiez avec la superposition et le tableau. Prenez l’habitude de vous méfier des graphes rationnels qui ont l’air trop lisses : chaque fois qu’une fonction rationnelle se trace comme une droite ou une courbe bien propre, vérifiez le tableau avant de la déclarer sans trou.',
        ],
      },
    ],
    tryExpressions: ['(x^2 - 1)/(x - 1)', 'x + 1'],
    keyTakeaways: [
      'Un trou apparaît là où un facteur se simplifie à la fois au numérateur et au dénominateur ; la valeur de x est exclue du domaine.',
      'Le graphe d’une fonction rationnelle avec un trou semble continu, donc le graphe seul n’est pas un test fiable.',
      'Le tableau de valeurs révèle le trou comme une ligne indéfinie, avec des lignes voisines qui approchent une valeur finie.',
      'Le trou se trouve sur la fonction simplifiée : remplacez x par cette valeur dans l’expression simplifiée pour obtenir l’ordonnée.',
      'Un trou n’est pas une asymptote verticale : près d’une asymptote, les valeurs voisines explosent au lieu de rester finies.',
    ],
    images: [
      {
        src: '/images/learn/holes-in-rational-functions/graph-1.png',
        alt: 'Graphes de (x^2 - 1)/(x - 1) et y = x + 1 superposés, avec un trou en (1, 2)',
        caption: 'Les expressions (x^2 - 1)/(x - 1) et x + 1 tracées ensemble. Elles coïncident partout sauf en x = 1, où la fonction rationnelle a un trou en (1, 2).',
      },
      {
        src: '/images/learn/holes-in-rational-functions/graph-2.png',
        alt: 'Graphe de (x^2 - 1)/(x - 1), une droite avec un seul point manquant en (1, 2)',
        caption: 'L’expression (x^2 - 1)/(x - 1) seule. Elle ressemble exactement à la droite y = x + 1, mais le point (1, 2) manque.',
      },
    ],
    faqs: [
      {
        q: 'La calculatrice graphique montrera-t-elle le trou comme un écart visible ?',
        a: 'Généralement non. Un trou est un seul point manquant, et à un zoom normal, la droite semble solide. C’est pourquoi la méthode de cet article repose sur le tableau de valeurs, où le trou apparaît comme une ligne indéfinie, plutôt que sur le repérage visuel d’un écart.',
      },
      {
        q: 'Quelle est la différence entre un trou et une asymptote verticale ?',
        a: 'Un trou est un point manquant où un facteur s’est simplifié à la fois au numérateur et au dénominateur ; le graphe traverse la zone sans histoire. Une asymptote verticale vient d’un facteur du dénominateur qui ne se simplifie pas, et le graphe s’envole vers l’infini de part et d’autre. Le tableau permet de les distinguer : des valeurs voisines finies indiquent un trou, des valeurs voisines qui explosent indiquent une asymptote.',
      },
      {
        q: 'Une fonction rationnelle peut-elle avoir un trou si rien ne se simplifie ?',
        a: 'Non. Si aucun facteur ne se simplifie entre le numérateur et le dénominateur, il n’y a pas de discontinuité effaçable et donc pas de trou. Dans ce cas, cherchez plutôt des asymptotes verticales aux zéros du dénominateur.',
      },
    ],
    related: [
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/graph-piecewise-functions/',
      '/fr/scientific-calculator/',
      '/fr/graphing-calculator/',
      '/fr/learn/graph-3d-functions/',
      '/fr/math-functions/reciprocal/',
    ],
  },
  {
    slug: 'even-and-odd-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment dire si une fonction est paire ou impaire (algébriquement et d’après le graphe)',
    description: 'Vérifiez les fonctions paires et impaires : test algébrique f(−x) et superposition sur la calculatrice graphique qui rend la symétrie visible.',
    sections: [
      {
        heading: 'La réponse courte : superposez trois courbes et regardez-les coïncider',
        body: [
          'Une fonction est paire si f(-x) égale f(x) pour chaque x, ce qui signifie que son graphe est une image miroir par rapport à l’axe des y. Elle est impaire si f(-x) égale -f(x) pour chaque x, ce qui signifie que son graphe a une symétrie de rotation de 180 degrés autour de l’origine. Si aucune égalité ne tient, la fonction n’est ni paire ni impaire.',
          'La calculatrice en fait un test visuel. Entrez f(x) = x^3 - x, puis entrez f(-x) comme (-x)^3 - (-x), et -f(x) comme -(x^3 - x). Deux des trois courbes se superposent exactement : ici, la courbe f(-x) et la courbe -f(x) coïncident, ce qui prouve que la fonction est impaire. Si les deux premières coïncidaient à la place, la fonction serait paire.',
        ],
      },
      {
        heading: 'Le test algébrique, détaillé',
        body: [
          'Prenez f(x) = x^2 + 3. Si l’on remplace x par -x, on obtient f(-x) = (-x)^2 + 3 = x^2 + 3, parce que la mise au carré supprime le signe négatif. Comme f(-x) égale f(x), la fonction est paire. Prenez maintenant g(x) = x^3 - x. Alors g(-x) = (-x)^3 - (-x) = -x^3 + x, ce qui égale -(x^3 - x), donc g(-x) égale -g(x) et la fonction est impaire.',
          'Enfin, h(x) = x^3 + x^2 donne h(-x) = -x^3 + x^2. Ce n’est ni égal à h(x) ni à -h(x), donc h n’est ni paire ni impaire. On voit se dégager une règle : les termes avec seulement des puissances paires tendent à être pairs, les termes avec seulement des puissances impaires tendent à être impairs, et mélanger les deux détruit généralement les deux symétries.',
        ],
      },
      {
        heading: 'La méthode de superposition, étape par étape',
        body: [
          'Entrez votre fonction comme première expression, par exemple x^3 - x. Entrez ensuite la seconde expression avec chaque x remplacé par (-x), parenthèses comprises : (-x)^3 - (-x). Les parenthèses sont essentielles, parce que -x^3 signifie -(x^3) tandis que (-x)^3 signifie la quantité négative au cube, et les confondre fausserait votre conclusion. Entrez la troisième expression comme le négatif de toute la fonction : -(x^3 - x).',
          'Lisez maintenant le chevauchement. Si les courbes 1 et 2 coïncident, la fonction est paire. Si les courbes 2 et 3 coïncident, elle est impaire. Si rien ne coïncide, elle n’est ni l’une ni l’autre. Essayez avec x^2 : les deux premières courbes se superposent, confirmant paire. Essayez-le sur x^2 + x : aucun chevauchement nulle part, confirmant ni l’une ni l’autre. La superposition rend visible une identité algébrique : une fois qu’on l’a vue, les définitions s’impriment.',
        ],
      },
      {
        heading: 'À quoi ressemble la symétrie sur le graphe',
        body: [
          'Une fonction paire est symétrique par rapport à l’axe des y : pliez le graphe le long de l’axe vertical et les deux moitiés correspondent. Le cosinus et x^2 sont les exemples classiques. Une fonction impaire a une symétrie de rotation autour de l’origine : tournez le graphe de 180 degrés et il retombe sur lui-même, ce qui signifie que chaque point (a, b) du graphe est apparié à (-a, -b). Le sinus et x^3 sont les exemples classiques.',
          'Une conséquence à connaître : une fonction impaire définie en x = 0 doit passer par l’origine, parce que, pour une fonction impaire, f(0) doit être égal à -f(0), ce qui n’est possible que si f(0) = 0. Donc si vous tracez une fonction impaire et qu’elle ne croise pas (0, 0), c’est que la fonction ou sa classification pose problème. Les fonctions paires n’ont pas une telle exigence ; x^2 + 3 ne touche jamais l’axe des x.',
        ],
      },
      {
        heading: 'Essayez : cinq fonctions à classer',
        body: [
          'Lancez le test de superposition sur x^4 - 2*x^2 (paire : seulement des puissances paires), x^5 (impaire : une seule puissance impaire), et x^2 + x (ni l’une ni l’autre : puissances mélangées). Essayez ensuite la paire trigonométrique : sin(x) est impaire, parce que sin(-x) = -sin(x), tandis que cos(x) est paire, parce que cos(-x) = cos(x). Superposez sin(x) avec sin(-x) comme seconde courbe et -sin(x) comme troisième : la deuxième et la troisième coïncident, confirmant que sin(x) est impaire. Faites de même pour cos(x) : les deux premières courbes coïncident, confirmant qu’elle est paire.',
          'Une fois le verdict tombé, revenez au graphe. Pour chaque résultat pair, pliez mentalement le graphe le long de l’axe des y ; pour chaque résultat impair, vérifiez l’appariement (a, b) vers (-a, -b) sur deux points de votre choix. Le test algébrique donne la réponse et le graphe donne la compréhension, et la calculatrice vous permet de faire les deux côte à côte.',
        ],
      },
    ],
    tryExpressions: ['x^3 - x', '(-x)^3 - (-x)', '-(x^3 - x)'],
    keyTakeaways: [
      'Paire signifie f(-x) = f(x) : symétrie miroir par rapport à l’axe des y. Impaire signifie f(-x) = -f(x) : symétrie de rotation de 180 degrés autour de l’origine.',
      'Le test de superposition : tracez f(x), f(-x) et -f(x) ; les deux qui coïncident vous donnent la classification.',
      'Écrivez f(-x) avec des parenthèses, comme (-x)^3 - (-x) : -x^3 signifie autre chose et l’oublier fausserait votre conclusion.',
      'Seules des puissances paires donnent généralement des fonctions paires, seules des puissances impaires donnent des fonctions impaires, et les mélanger donne généralement ni l’une ni l’autre.',
      'Une fonction impaire définie en x = 0 passe toujours par l’origine ; la fonction nulle est la seule fonction à la fois paire et impaire.',
    ],
    images: [
      {
        src: '/images/learn/even-and-odd-functions/graph-1.png',
        alt: 'Courbes x^3 - x, (-x)^3 - (-x) et -(x^3 - x) ; la deuxième et la troisième se superposent exactement, prouvant que la fonction est impaire',
        caption: 'f(x) = x^3 - x avec f(-x) et -f(x) superposés. Les courbes f(-x) et -f(x) coïncident exactement, ce qui prouve que la fonction est impaire.',
      },
      {
        src: '/images/learn/even-and-odd-functions/graph-2.png',
        alt: 'Graphe de y = x^3 - x, une courbe en S avec une symétrie de rotation autour de l’origine',
        caption: 'f(x) = x^3 - x seul. Remarquez la symétrie de rotation autour de l’origine : chaque point (a, b) est apparié à (-a, -b).',
      },
    ],
    faqs: [
      {
        q: 'Une fonction peut-elle être à la fois paire et impaire ?',
        a: 'Une seule : la fonction nulle, f(x) = 0. Elle vérifie f(-x) = f(x) et f(-x) = -f(x) simultanément parce que 0 égale -0. Toute autre fonction est paire, impaire, ou ni l’une ni l’autre, mais pas les deux.',
      },
      {
        q: 'Ai-je vraiment besoin des trois expressions pour le test de superposition ?',
        a: 'Deux suffisent en principe : comparer f(x) et f(-x) suffit à déterminer si elle est paire, et comparer f(-x) et -f(x) suffit à déterminer si elle est impaire. Avec trois courbes, le verdict se lit d’un coup d’œil : c’est la paire qui se superpose qui donne la réponse.',
      },
      {
        q: 'Une fonction paire est-elle la même chose qu’une fonction croissante ou symétrique par rapport à une droite ?',
        a: 'Non. Paire et impaire décrivent des symétries précises : symétrie miroir par rapport à l’axe des y pour paire, symétrie de rotation autour de l’origine pour impaire. Une fonction peut être symétrique par rapport à une autre droite verticale, comme une parabole décalée, sans être paire.',
      },
    ],
    related: [
      '/fr/learn/function-transformations/',
      '/fr/learn/graph-inverse-functions/',
      '/fr/learn/find-local-minimum-and-maximum/',
      '/fr/learn/holes-in-rational-functions/',
      '/fr/scientific-calculator/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/cosine/',
    ],
  },
  {
    slug: 'graph-ellipses-and-hyperbolas',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des ellipses et des hyperboles sur une calculatrice graphique',
    description:
      'Tracez des ellipses et des hyperboles sur une calculatrice graphique : résolvez pour y, entrez les deux ' +
      'moitiés plus/moins, et gardez la vue carrée.',
    sections: [
      {
        heading: 'La réponse courte : résolvez pour y et entrez les deux moitiés',
        body: [
          'La calculatrice dessine des fonctions de la forme y = f(x), mais une ellipse ou une hyperbole n’est pas une fonction : la plupart des valeurs de x correspondent à deux valeurs de y. La solution est de résoudre l’équation pour y, ce qui donne une paire plus/moins, et d’entrer chaque moitié comme sa propre expression. Pour le cercle x^2 + y^2 = 9, la résolution donne y = ±sqrt(9 - x^2), donc vous entrez sqrt(9 - x^2) pour la moitié supérieure et -sqrt(9 - x^2) pour la moitié inférieure. Ensemble, elles dessinent le cercle complet.',
          'Cette seule astuce — entrer les deux moitiés — suffit pour chaque ellipse et hyperbole de cet article. Chaque section ci-dessous l’applique à une nouvelle forme, ajoute les étapes de la calculatrice pour lire les points clés, et se termine par le réglage de vue qui préserve les proportions de vos formes.',
        ],
      },
      {
        heading: 'Tracer une ellipse',
        body: [
          'Prenez l’ellipse x^2/25 + y^2/9 = 1. Résoudre pour y donne y = ±(3/5)*sqrt(25 - x^2), donc entrez 0.6*sqrt(25 - x^2) et -0.6*sqrt(25 - x^2). Les deux moitiés se rejoignent aux extrémités du domaine, x = -5 et x = 5, et ensemble elles tracent l’ellipse complète, plus large que haute.',
          'Lisez maintenant les points clés. Les marqueurs de racines du panneau d’analyse marquent où chaque moitié croise l’axe des x : (-5, 0) et (5, 0), les sommets. Pour les points supérieur et inférieur, évaluez l’une ou l’autre moitié en x = 0 : le tableau de valeurs donne ±3, donc les co-sommets sont (0, 3) et (0, -3). Sommets, co-sommets et le centre à l’origine décrivent complètement cette ellipse, et chacun se lit à partir des deux expressions de moitié.',
        ],
      },
      {
        heading: 'Tracer une hyperbole',
        body: [
          'La même astuce fonctionne pour les hyperboles, avec une différence importante : les moitiés se séparent en branches distinctes. Pour x^2 - y^2 = 1, la résolution donne y = ±sqrt(x^2 - 1), donc entrez sqrt(x^2 - 1) et -sqrt(x^2 - 1). Le domaine est |x| ≥ 1, parce que l’expression sous la racine est négative entre -1 et 1, donc la calculatrice dessine deux branches ouvertes vers la gauche et la droite, avec un écart au milieu. Cet écart est de vraies mathématiques, pas un problème de rendu.',
          'Les droites y = x et y = -x leur servent de guides. Entrez x et -x comme deux autres expressions pour voir ces asymptotes : les bras de l’hyperbole s’en rapprochent de plus en plus sans jamais les toucher. Les sommets, où chaque branche fait demi-tour, sont en (1, 0) et (-1, 0) ; les marqueurs de racines les confirment. Remarquez le contraste avec l’ellipse : les moitiés de l’ellipse se sont jointes en une courbe fermée, tandis que les moitiés de l’hyperbole restent séparées pour toujours.',
        ],
      },
      {
        heading: 'Gardez la vue carrée, sinon les cercles deviennent des ovales',
        body: [
          'Si votre cercle ressemble à un ovale, les mathématiques sont bonnes et la fenêtre de visualisation ne l’est pas. Quand l’axe des x et l’axe des y utilisent des échelles différentes, un vrai cercle s’affiche comme une ellipse et une vraie ellipse s’affiche avec de mauvaises proportions. Ouvrez les réglages de fenêtre et de zoom et choisissez un aspect carré ou 1:1 pour qu’une unité ait la même longueur sur les deux axes.',
          'Faites-en une habitude pour chaque conique : après avoir entré les deux moitiés, mettez la vue au carré avant de juger la forme. C’est la raison la plus fréquente pour laquelle une saisie d’ellipse correcte semble fausse, et cela prend cinq secondes à corriger. Zoomez ou dézoomez ensuite selon les besoins, mais gardez les axes à la même échelle pendant que vous le faites.',
        ],
      },
      {
        heading: 'Raccourcis : forme paramétrique et décalages par curseur',
        body: [
          'Si vous préférez une seule expression, le type paramétrique dessine une ellipse complète en une entrée : x = 5*cos(t), y = 3*sin(t), avec l’intervalle de t de 0 à 2*pi, trace complètement l’ellipse x^2/25 + y^2/9 = 1, sans plus/moins nécessaire. Chaque type de la calculatrice a ses propres champs d’intervalle de t, réglez-les donc quand vous ajoutez l’expression paramétrique.',
          'Pour les coniques décalées, les identifiants libres deviennent des curseurs que vous pouvez glisser. Entrez sqrt(9 - (x - h)^2) et -sqrt(9 - (x - h)^2) : la lettre h devient un curseur, et la glisser fait glisser tout le cercle vers la gauche et la droite, dessinant la famille (x - h)^2 + y^2 = 9. La même idée décale une hyperbole ou étire une ellipse, et c’est le moyen le plus rapide de sentir comment les paramètres de centre et de taille des équations de forme standard commandent l’image.',
        ],
      },
    ],
    tryExpressions: ['sqrt(9 - x^2)', '-sqrt(9 - x^2)', 'sqrt(x^2 - 1)', '-sqrt(x^2 - 1)'],
    keyTakeaways: [
      'La calculatrice dessine y = f(x), donc résolvez la conique pour y et entrez les moitiés + et - comme deux expressions.',
      'L’ellipse x^2/25 + y^2/9 = 1 devient 0.6*sqrt(25 - x^2) et -0.6*sqrt(25 - x^2) ; les moitiés se joignent en une courbe fermée.',
      'L’hyperbole x^2 - y^2 = 1 devient sqrt(x^2 - 1) et -sqrt(x^2 - 1), avec deux branches séparées et des asymptotes y = ±x.',
      'Mettez la fenêtre de visualisation au carré (aspect 1:1) avant de juger une conique, sinon les cercles s’afficheront comme des ovales.',
      'Une expression paramétrique comme x = 5*cos(t), y = 3*sin(t) dessine une ellipse complète en une entrée ; des curseurs comme h décalent les coniques.',
    ],
    images: [
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-1.png',
        alt: 'Cercle x^2 + y^2 = 9 et hyperbole x^2 - y^2 = 1 dessinés à partir de quatre moitiés en racine carrée',
        caption: 'Les quatre moitiés ensemble : sqrt(9 - x^2) et -sqrt(9 - x^2) forment le cercle, tandis que sqrt(x^2 - 1) et -sqrt(x^2 - 1) forment l’hyperbole.',
      },
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-2.png',
        alt: 'Moitié supérieure du cercle x^2 + y^2 = 9 : un demi-cercle de rayon 3',
        caption: 'sqrt(9 - x^2) seul : la moitié supérieure du cercle. Entrez -sqrt(9 - x^2) comme seconde expression pour compléter la forme.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi seule la moitié de mon ellipse s’affiche-t-elle ?',
        a: 'Vous n’avez entré qu’une des deux moitiés. Une racine carrée donne la moitié supérieure (y positif) ou la moitié inférieure (y négatif) ; la conique complète a besoin des deux. Ajoutez l’expression négative correspondante et les moitiés se joignent en la forme complète.',
      },
      {
        q: 'Pourquoi mon cercle ressemble-t-il à un ovale ?',
        a: 'Vos axes des x et des y sont mis à l’échelle différemment. Ouvrez les réglages de fenêtre et de zoom et passez à une vue carrée, 1:1, pour qu’une unité mesure la même chose sur les deux axes, et l’ovale redeviendra un cercle.',
      },
      {
        q: 'Puis-je taper x^2/9 + y^2/4 = 1 directement dans la calculatrice ?',
        a: 'Non. La saisie d’expression prend le membre de droite de y = ..., donc les équations en x et y doivent d’abord être résolues pour y. Réarrangez en forme y = ±racine et entrez chaque moitié, ou utilisez le type paramétrique comme alternative en une expression.',
      },
    ],
    related: [
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/even-and-odd-functions/',
      '/fr/graphing-calculator/',
      '/fr/learn/graph-polar-equations/',
      '/fr/learn/function-transformations/',
      '/fr/math-functions/square-root/',
    ],
  },
  {
    slug: 'how-to-use-the-table-of-values',
    reviewedOn: '2026-11-28',
    title: 'Comment utiliser le tableau de valeurs sur une calculatrice graphique',
    description: 'Comment utiliser le tableau de valeurs : évaluez des fonctions, repérez les trous et estimez des limites avec des exemples étape par étape.',
    sections: [
      {
        heading: 'La réponse courte : des paires x/y exactes pour chaque expression',
        body: [
          'Le tableau de valeurs, qui se trouve dans le panneau d’analyse, liste les valeurs de x avec la valeur de y de chaque expression tracée à ce x. Il répond précisément à la question que le graphe ne fait qu’approcher : que vaut exactement f(3) ? Pour x^2 - 4, le tableau montre la ligne x = 3, y = 5, sans aucune estimation. Chaque expression saisie a sa propre colonne, vous pouvez donc comparer plusieurs fonctions aux mêmes valeurs de x côte à côte.',
          'Cet article couvre les quatre tâches pour lesquelles le tableau est le meilleur : évaluer une fonction en un point, trouver des zéros entre des changements de signe, révéler des trous et des lacunes de domaine, et estimer des limites. Si vous ne devez retenir qu’un seul outil d’analyse en plus du graphe lui-même, que ce soit celui-ci.',
        ],
      },
      {
        heading: 'Lire et parcourir le tableau',
        body: [
          'Ouvrez le tableau et choisissez un x de départ et un pas. Avec un départ de -10 et un pas de 1, vous obtenez des valeurs entières de x à partir de -10 ; faites défiler pour les parcourir. Pour x^2 - 4, parcourez la colonne jusqu’au changement de signe : y vaut -3 en x = 1 et 0 en x = 2. Un changement de signe entre deux lignes consécutives signifie qu’un zéro se trouve entre elles, que vous pouvez ensuite localiser précisément avec les marqueurs de racines.',
          'Réduisez le pas pour obtenir des détails plus fins. Avec un pas de 0.5, les valeurs de x sont des multiples de 0,5, et avec un pas de 0.1 des multiples de 0,1. Le bon pas dépend de la question : des entiers pour un aperçu rapide, de petits pas quand vous cherchez un zéro, un trou ou une limite. Il n’existe pas un seul réglage correct, adaptez-le donc à la tâche.',
        ],
      },
      {
        heading: 'Évaluer une fonction en un point précis',
        body: [
          'L’utilisation la plus courante est la plus simple : trouver f(a) pour un a précis. Faites défiler le tableau jusqu’à la ligne de votre valeur de x, ou réglez le pas pour que cette valeur apparaisse dans le tableau, et lisez en travers. Pour x^2 - 4, la ligne x = 2 donne y = 0 et la ligne x = 3 donne y = 5. Pour sin(x), la ligne x = 0 donne y = 0 et la ligne près de x = 1.57 donne y proche de 1, puisque sin atteint son maximum en pi/2.',
          'Cela vaut mieux que de lire des valeurs sur le graphe, où vous devinez toujours entre les lignes de la grille. Chaque fois qu’un devoir demande une valeur exacte de fonction, le tableau est l’outil honnête : le graphe montre la forme, le tableau donne les nombres. Utilisez-les ensemble plutôt que de traiter le graphe comme la réponse complète.',
        ],
      },
      {
        heading: 'Repérer les trous et estimer les limites',
        body: [
          'C’est là que le tableau montre toute sa force, là où le graphe reste muet. Pour (x^2 - 1)/(x - 1), la ligne en x = 1 montre indéfini tandis que les lignes voisines donnent des valeurs qui approchent 2, ce qui révèle le trou en (1, 2) que le graphe affiche comme une droite continue. Une ligne indéfinie entourée de valeurs finies signale une discontinuité effaçable ; une ligne indéfinie avec des voisins qui explosent en valeur absolue indique plutôt une asymptote verticale.',
          'La même technique estime les limites. Pour sin(x)/x, qui est indéfini en x = 0, réglez un petit pas autour de zéro : en x = 0.1 la valeur est d’environ 0.9983, en x = 0.01 d’environ 0.99998, donc les valeurs approchent clairement 1, et la limite quand x tend vers 0 est 1. Le tableau suggère la limite ; il ne la prouve pas. Traitez l’estimation comme une conjecture à confirmer avec l’algèbre ou un graphe, pas comme une preuve.',
        ],
      },
      {
        heading: 'Ce que le tableau ne peut pas faire',
        body: [
          'Un tableau peut induire en erreur si le pas saute par-dessus le comportement intéressant. Une fonction qui grimpe entre deux valeurs de x échantillonnées passera inaperçue dans le tableau, donc un tableau grossier ne prouve jamais qu’il ne se passe rien entre les lignes. Quand le tableau et le graphe ne sont pas d’accord, zoomez sur le graphe et réduisez le pas avant de faire confiance à l’un ou à l’autre.',
          'Souvenez-vous aussi qu’indéfini dans le tableau signifie que l’expression n’a pas de valeur à ce x, pas que la calculatrice a fait une erreur. Cela vous renseigne sur le domaine : les trous, les asymptotes et les racines carrées de nombres négatifs apparaissent tous comme des lignes indéfinies. Lisez ces lignes comme des informations, associez le tableau au graphe et à l’algèbre, et vous obtenez une image complète qu’aucune vue seule ne donne.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'sin(x)', '(x^2 - 1)/(x - 1)'],
    keyTakeaways: [
      'Le tableau de valeurs liste les valeurs exactes de y pour chaque expression aux valeurs de x choisies ; ouvrez-le depuis le panneau d’analyse.',
      'Choisissez le départ et le pas selon la question : des entiers pour un aperçu, de petits pas pour les zéros, les trous et les limites.',
      'Un changement de signe entre deux lignes situe un zéro ; confirmez-le avec les marqueurs de racines.',
      'Une ligne indéfinie entourée de valeurs finies révèle un trou ; des valeurs qui explosent indiquent une asymptote verticale.',
      'Le tableau suggère les limites mais ne les prouve jamais : réduisez le pas, vérifiez le graphe et confirmez avec l’algèbre.',
    ],
    images: [
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-1.png',
        alt: 'Trois graphes : la parabole y = x^2 - 4, une onde sinusoïdale et le graphe en forme de droite de (x^2 - 1)/(x - 1)',
        caption: 'Les trois expressions x^2 - 4, sin(x) et (x^2 - 1)/(x - 1) tracées ensemble. Le tableau de valeurs compare des points exacts des trois à la fois.',
      },
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-2.png',
        alt: 'Parabole y = x^2 - 4 avec un sommet en (0, -4) et des abscisses à l’origine en (-2, 0) et (2, 0)',
        caption: 'x^2 - 4 seul. Son tableau donne des valeurs exactes comme f(3) = 5 et f(2) = 0, avec un changement de signe marquant chaque zéro.',
      },
    ],
    faqs: [
      {
        q: 'Comment faire afficher une valeur de x précise comme 2.5 dans le tableau ?',
        a: 'Ajustez le pas pour que cette valeur apparaisse dans le tableau : avec un départ de 0 et un pas de 0.5, les lignes incluent 2.5. En général, choisissez un pas qui divise la distance entre votre valeur de départ et la valeur de x que vous voulez.',
      },
      {
        q: 'Pourquoi une ligne du tableau montre-t-elle indéfini ?',
        a: 'L’expression n’a pas de valeur à ce x. Cela se produit aux trous des fonctions rationnelles, aux asymptotes verticales, et partout où une racine carrée ou un logarithme reçoit une entrée hors de son domaine. Vérifiez les lignes voisines : des voisins finis suggèrent un trou, des voisins qui explosent suggèrent une asymptote.',
      },
      {
        q: 'Le tableau prouve-t-il ce que vaut une limite ?',
        a: 'Non. Un tableau peut fortement suggérer une limite, comme le montrent les lignes de sin(x)/x qui approchent 1, mais un nombre fini d’échantillons ne constitue jamais une preuve. Utilisez le tableau pour formuler la conjecture, puis confirmez-la avec l’algèbre ou un graphe zoomé.',
      },
    ],
    related: [
      '/fr/learn/holes-in-rational-functions/',
      '/fr/learn/understanding-derivatives/',
      '/fr/scientific-calculator/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/graph-ellipses-and-hyperbolas/',
      '/fr/learn/graph-3d-functions/',
      '/fr/learn/increasing-and-decreasing-intervals/',
    ],
  },
  {
    slug: 'getting-started-graphing-calculator',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer un graphe sur une calculatrice graphique : guide pour débutants',
    description: 'Vous débutez avec les calculatrices graphiques ? Tapez votre première fonction, réglez la vue et ajoutez d’autres expressions étape par étape.',
    sections: [
      {
        heading: 'La réponse courte',
        body: [
          'Pour tracer une fonction sur notre calculatrice graphique, tapez simplement le membre de droite de l’équation dans une ligne d’expression. Pour y = x², tapez x^2 et le graphe apparaît immédiatement — aucun signe égal nécessaire.',
          'Utilisez ^ pour les puissances et * pour la multiplication, donc y = 2x + 1 devient 2*x + 1. Chaque fonction prise en charge — sin, cos, log, sqrt, et bien d’autres — fonctionne de la même façon : tapez simplement l’expression et regardez la courbe apparaître.',
          'La ligne d’expression vous donne aussi les touches mathématiques standard. Pour y = √x, tapez sqrt(x) ; pour y = sin x, tapez sin(x). Les constantes fonctionnent aussi : pi et e sont reconnus, donc sin(pi/2) se trace correctement et e^x peut se taper e^x ou exp(x). Si vous pouvez le taper sur une calculatrice scientifique, vous pouvez le taper ici — la syntaxe est délibérément la même.',
        ],
      },
      {
        heading: 'Taper votre première fonction',
        body: [
          'Cliquez dans la première ligne d’expression et tapez x^2. La calculatrice lit cela comme une expression cartésienne, y = x², et dessine la parabole familière ouverte vers le haut. Les parenthèses sont vos meilleures alliées : pour quelque chose comme y = (x + 1)^2, les parenthèses disent à la calculatrice exactement à quoi s’applique la puissance.',
          'Si vous tapez quelque chose que la calculatrice ne peut pas comprendre, elle le dira plutôt que de deviner — vérifiez que chaque parenthèse ouvrante a sa partenaire et que la multiplication utilise *. Vous pouvez modifier n’importe quelle expression en cliquant dessus ; le graphe se met à jour en direct pendant que vous tapez.',
          'Deux erreurs expliquent la plupart des ratés du premier jour. La première est le signe de multiplication manquant : 2(x + 1) semble correct sur papier, mais la calculatrice a besoin de 2*(x + 1). La seconde, ce sont les parenthèses déséquilibrées — comptez vos parenthèses ouvrantes et fermantes avant de chercher des problèmes plus gros. Quand une expression montre une erreur, la correction est presque toujours l’une de ces deux.',
        ],
      },
      {
        heading: 'Régler la vue : déplacer et zoomer',
        body: [
          'La partie du graphe que vous voyez s’appelle la fenêtre. Glissez le graphe avec votre souris (ou votre doigt sur les écrans tactiles) pour le déplacer vers la gauche, la droite, le haut ou le bas, et utilisez les contrôles de zoom — ou faites défiler — pour zoomer sur un détail ou dézoomer pour voir l’ensemble.',
          'Une bonne habitude quand quelque chose semble faux : dézoomez. Un graphe qui semble être une droite peut être une courbe zoomée, et un graphe « manquant » se trouve souvent juste hors de la fenêtre actuelle. Zoomer est la façon d’adapter la vue à la question que vous posez.',
          'Pensez à la fenêtre comme à un appareil photo. Pour y = sin(x), une fenêtre de x = −10 à x = 10 montre environ trois vagues complètes — assez pour voir le motif répété — tandis que zoomer sur l’origine montre une seule crête en détail. Il n’existe pas une seule fenêtre correcte ; la bonne est celle qui répond à votre question, déplacez et zoomez donc librement jusqu’à ce que l’élément dont vous avez besoin soit clair.',
        ],
      },
      {
        heading: 'Ajouter une deuxième (et une troisième) expression',
        body: [
          'Chaque ligne d’expression contient un graphe, ajoutez donc une nouvelle ligne pour chaque nouvelle fonction. Essayez de taper sin(x) sous votre ligne x^2 — les deux courbes partagent maintenant les mêmes axes, ce qui rend des comparaisons comme « où l’onde sinusoïdale croise-t-elle la parabole ? » faciles à voir d’un coup d’œil.',
          'Au-delà de la forme cartésienne par défaut, la calculatrice prend aussi en charge les expressions paramétriques, les équations polaires, les inéquations, les points et les tableaux de valeurs. Vous n’en avez pas besoin le premier jour, mais savoir qu’ils existent vous aide à reconnaître le bon outil plus tard.',
          'Vous pouvez aussi mélanger les types sur un même écran. Tracez l’inéquation y > x^2 à côté de la parabole x^2 elle-même pour voir exactement quelle région est ombrée, ou ajoutez un point en (2, 4) pour marquer un emplacement sur la courbe. Superposer les types de cette façon transforme la calculatrice d’un outil de traçage en un espace de travail complet pour explorer un problème.',
        ],
      },
      {
        heading: 'Où aller ensuite',
        body: [
          'Une fois que vous savez taper, déplacer et zoomer, l’étape suivante consiste à lire les éléments clés d’un graphe : trouver les racines et les zéros, marquer les minimums et maximums locaux, et trouver où deux graphes se croisent. Tout cela est couvert dans ce centre d’apprentissage.',
          'Si votre classe travaille avec une famille de fonctions précise, le centre propose aussi des guides pour les quadratiques, les équations polaires, les fonctions définies par morceaux et le tableau de valeurs — choisissez celui qui correspond aux devoirs de ce soir.',
          'Le moyen le plus rapide de vous familiariser est dix minutes de jeu : tracez x^2, puis changez-le en x^3, puis en (x - 2)^2 + 1, en regardant comment chaque modification déplace la courbe. Vous développerez une intuition pour la syntaxe et la fenêtre qu’aucun manuel ne peut vous donner — et chaque guide ultérieur de ce centre suppose exactement ce niveau d’aisance.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2*x + 1', 'sin(x)'],
    keyTakeaways: [
      'Tapez seulement le membre de droite de l’équation — aucun signe égal nécessaire.',
      'Utilisez ^ pour les puissances et * pour la multiplication, par exemple 2*x + 1.',
      'Glissez pour déplacer et faites défiler pour zoomer afin que la fenêtre corresponde à votre question.',
      'Chaque nouvelle ligne d’expression ajoute un autre graphe sur les mêmes axes.',
      'Cartésien est la forme par défaut ; les formes paramétrique, polaire et d’inéquation existent aussi.',
    ],
    images: [
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-1.png',
        alt: 'Graphe en fenêtre par défaut montrant x^2 comme une parabole, 2*x + 1 comme une droite, et sin(x) comme une onde, tous sur les mêmes axes',
        caption:
          'Trois expressions — x^2, 2*x + 1, et sin(x) — tracées ensemble dans la vue par défaut. Remarquez comment chaque nouvelle ligne d’expression ajoute un autre graphe sur les mêmes axes, permettant de comparer les courbes directement.',
      },
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-2.png',
        alt: 'Graphe en fenêtre par défaut de la seule parabole y = x^2 centrée sur l’origine',
        caption:
          'Votre premier graphe : taper x^2 seul produit la parabole familière ouverte vers le haut. Cette vue en fenêtre par défaut est le point de départ de chaque graphe — déplacez et zoomez à partir d’ici pour explorer.',
      },
    ],
    faqs: [
      {
        q: 'Dois-je taper le signe égal quand je saisis une fonction ?',
        a: 'Non. Tapez seulement le membre de droite de l’équation. Pour y = x², tapez x^2 — la calculatrice sait déjà que chaque ligne d’expression est une équation y = ...',
      },
      {
        q: 'Pourquoi mon graphe ne s’affiche-t-il pas ?',
        a: 'La raison la plus courante est que le graphe se trouve hors de la fenêtre actuelle. Dézoomez pour élargir la vue, et glissez pour déplacer. Vérifiez aussi les fautes de frappe, comme une parenthèse manquante ou un * oublié pour la multiplication.',
      },
      {
        q: 'Comment écrire 2x pour que la calculatrice le comprenne ?',
        a: 'Tapez 2*x avec un signe de multiplication explicite. La calculatrice n’accepte pas la multiplication implicite comme 2x ou 3(x + 1) — écrivez toujours 2*x et 3*(x + 1).',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/graph-piecewise-functions/',
      '/fr/learn/graph-polar-equations/',
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-quadratic-equations',
    reviewedOn: '2026-11-28',
    title: 'Comment résoudre des équations du second degré sur une calculatrice graphique',
    description: 'Résolvez des équations du second degré : tracez y = la quadratique, marquez les abscisses à l’origine et vérifiez le discriminant à l’œil.',
    sections: [
      {
        heading: 'La réponse courte',
        body: [
          'Pour résoudre une équation du second degré sur notre calculatrice graphique, déplacez tout d’un côté pour qu’elle se lise ax² + bx + c = 0, puis tapez le membre de droite — par exemple x^2 - 4 — dans une ligne d’expression. Les solutions sont les valeurs de x où la parabole croise l’axe des x.',
          'Utilisez les marqueurs de racines/zéros du panneau d’analyse pour localiser précisément chaque abscisse à l’origine. Là où la parabole croise l’axe des x, y = 0, ce qui est exactement ce que signifie « résoudre l’équation ».',
          'Cela fonctionne parce que chaque point du graphe est un couple (x, y) qui vérifie y = ax² + bx + c. À une abscisse à l’origine, y = 0, donc la valeur de x vérifie ax² + bx + c = 0 — l’équation même qu’on vous a demandé de résoudre. Le graphe n’est pas seulement une image de la réponse ; les croisements sont la réponse.',
        ],
      },
      {
        heading: 'Mettez-la d’abord sous forme standard',
        body: [
          'Une équation du second degré peut se présenter sous bien des formes : x² + 5 = 6x, (x + 1)² = 9, ou x² = 4. Déplacez chaque terme d’un côté avant de tracer, pour que chaque équation se lise quelque chose = 0. Les trois exemples ci-dessus deviennent x^2 - 6*x + 5, x^2 + 2*x - 8, et x^2 - 4.',
          'Cette étape n’est pas facultative : les abscisses à l’origine du graphe ne sont les solutions que quand vous tracez l’expression complète égale à zéro. Si vous tracez x² sur une ligne et 4 sur une autre à la place, utilisez l’outil d’intersection sur les deux graphes — les abscisses des points d’intersection sont les mêmes solutions.',
          'La forme canonique exige le même traitement. Pour (x + 1)² = 9, déplacez les termes pour obtenir x^2 + 2*x - 8 = 0 avant de tracer. Si le développement à la main risque d’introduire des erreurs, tracez les deux côtés séparément — (x+1)^2 sur une ligne et 9 sur la suivante — et lisez les intersections. Les deux chemins aboutissent aux mêmes valeurs de x ; choisissez celui où vous risquez le moins de vous tromper.',
        ],
      },
      {
        heading: 'Trouvez les zéros avec les outils d’analyse',
        body: [
          'Avec la quadratique tracée, ouvrez le panneau d’analyse et choisissez le marqueur de racine/zéro. Placez-le près d’une abscisse à l’origine et il s’accroche au zéro exact. Pour x^2 - 4 vous obtiendrez x = 2 et x = −2 ; vérifiez les deux par substitution : 2² − 4 = 0 et (−2)² − 4 = 0.',
          'Zoomez d’abord sur une abscisse à l’origine si le marqueur se place à un endroit inattendu. Près d’une racine, la parabole croise l’axe avec un angle faible, et une vue plus rapprochée aide l’outil à bien cibler le bon point.',
          'Vérifiez avec le tableau de valeurs : trouvez les lignes où y change de signe, et le zéro se trouve entre elles. Pour x^2 - 4, le tableau montre y = −3 en x = 1 et y = 0 en x = 2 — le changement de signe encadre la racine. Quand le marqueur et le tableau sont d’accord, vous pouvez faire confiance à la réponse.',
        ],
      },
      {
        heading: 'Lisez le discriminant à l’œil',
        body: [
          'Avant même de marquer les racines, le graphe vous dit combien de solutions réelles existent. Une parabole qui croise l’axe des x deux fois signifie deux solutions réelles (discriminant positif). Une qui touche juste l’axe à son sommet — comme x^2 + 2*x + 1, qui touche en x = −1 — signifie exactement une solution répétée (discriminant nul).',
          'Une parabole qui ne touche jamais l’axe des x, comme x^2 + 1, signifie aucune solution réelle (discriminant négatif). C’est le contrôle de cohérence le plus rapide en algèbre : l’équation x² = −1 n’a pas de solution réelle, et le graphe montre la courbe flottant entièrement au-dessus de l’axe.',
          'Le graphe montre aussi où la quadratique est positive ou négative — les parties au-dessus de l’axe et celles en dessous. Pour x^2 - 4, la parabole plonge sous l’axe entre x = −2 et x = 2, donc l’inéquation x² − 4 < 0 est vraie exactement là. Résoudre des équations et des inéquations, c’est la même image lue de deux façons.',
        ],
      },
      {
        heading: 'Reliez le graphe à la factorisation',
        body: [
          'Les abscisses à l’origine sont la forme factorisée rendue visible. La parabole x^2 - 3*x + 2 croise en x = 1 et x = 2, et en effet la quadratique se factorise en (x − 1)(x − 2). Chaque abscisse à l’origine est la racine d’un facteur : le graphe croise l’axe exactement là où un facteur égale zéro.',
          'Utilisez cela comme habitude de vérification : factorisez la quadratique sur papier, puis tracez pour confirmer que les abscisses à l’origine correspondent à vos facteurs. Quand elles ne correspondent pas, le graphe révèle généralement quelle étape a mal tourné.',
          'Vous pouvez aussi prédire le nombre de racines avant de tracer avec le discriminant b² − 4ac. Pour x^2 - 3*x + 2, cela donne 9 − 8 = 1, positif, attendez-vous donc à deux racines distinctes — et le graphe confirme des croisements en x = 1 et x = 2. Prédiction sur papier, confirmation à l’écran : cette boucle transforme la calculatrice en outil de vérification plutôt qu’en béquille.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^2 - 3*x + 2', 'x^2 + 2*x + 1', 'x^2 + 1'],
    keyTakeaways: [
      'Réécrivez l’équation sous la forme ax² + bx + c = 0, puis tracez le membre de gauche.',
      'Les solutions sont les abscisses à l’origine — marquez-les avec l’outil racine/zéro.',
      'Deux croisements = deux solutions réelles ; un contact = une solution répétée ; aucun = aucune solution réelle.',
      'Chaque abscisse à l’origine correspond à un facteur (x − abscisse) dans la forme factorisée.',
      'Zoomez près d’une abscisse à l’origine avant de placer un marqueur pour une meilleure précision.',
    ],
    images: [
      {
        src: '/images/learn/solve-quadratic-equations/graph-1.png',
        alt: 'Quatre paraboles : deux croisant l’axe des x deux fois, une touchant en x = -1, et une flottant au-dessus de l’axe',
        caption:
          'Les quatre expressions à essayer tracées ensemble. De gauche à droite, vous pouvez lire les trois cas de discriminant : deux croisements (deux solutions réelles), un seul contact en x = −1 (une solution répétée), et aucun contact avec l’axe (aucune solution réelle).',
      },
      {
        src: '/images/learn/solve-quadratic-equations/graph-2.png',
        alt: 'La parabole y = x^2 - 4 seule, une forme en U symétrique croisant l’axe des x en x = -2 et x = 2',
        caption:
          'La parabole y = x^2 − 4 tracée seule. Elle croise l’axe des x en x = −2 et x = 2 — exactement les deux solutions de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Et si la parabole ne croise jamais l’axe des x ?',
        a: 'Alors l’équation n’a pas de solution réelle — le discriminant est négatif. Par exemple, x² + 1 = 0 n’a pas de solution réelle, et son graphe flotte entièrement au-dessus de l’axe des x. Les solutions sont des nombres complexes, que le graphe seul ne peut pas montrer.',
      },
      {
        q: 'Dois-je tracer y = x² et y = 4 séparément, ou y = x² − 4 ?',
        a: 'Les deux fonctionnent. Tracer x^2 - 4 et lire ses zéros est la voie la plus directe. Tracer x^2 et 4 comme deux expressions et trouver leurs points d’intersection donne les mêmes réponses — les abscisses des intersections sont les solutions.',
      },
      {
        q: 'Que signifie le fait que la parabole touche juste l’axe ?',
        a: 'C’est une racine répétée (double) : le discriminant égale zéro. La quadratique x^2 + 2*x + 1 touche l’axe en x = −1, donc la solution est x = −1 deux fois, et la forme factorisée est (x + 1)².',
      },
    ],
    related: [
      '/fr/learn/getting-started-graphing-calculator/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/examples/projectile-motion/',
      '/fr/learn/function-transformations/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/math-functions/quadratic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'derivative-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver la dérivée en un point sur une calculatrice graphique',
    description: 'Trouvez la dérivée en un point avec l’outil de droite tangente : placez-la à votre valeur de x et lisez la pente. Exemples résolus.',
    sections: [
      {
        heading: 'La réponse courte',
        body: [
          'Pour trouver la dérivée d’une fonction en un point sur notre calculatrice graphique, tracez la fonction et ouvrez l’outil de droite tangente du panneau d’analyse. Placez la tangente à la valeur de x qui vous intéresse — la pente de cette droite tangente est la dérivée en ce point.',
          'Par exemple, tracez x^3 - 3*x, placez la tangente en x = 2, et lisez la pente : elle est de 9, ce qui correspond à la règle de calcul f\'(x) = 3x² − 3 évaluée en x = 2. Aucune formule à taper — l’outil mesure la pente de la courbe pour vous.',
          'L’idée derrière l’outil est la même définition que vous rencontrez en cours : la dérivée est la limite des pentes des droites sécantes quand les deux points se confondent. L’outil de tangente court-circuite la limite et mesure directement la pente finale. C’est pourquoi son nombre concorde avec les règles de dérivation — il calcule la même quantité, mais numériquement plutôt que symboliquement. Il est utile de penser à la dérivée comme à une lecture de compteur de vitesse. Sur un graphe distance-temps, la pente de la tangente à un instant est la vitesse à cet instant ; sur une courbe de profit, c’est le profit marginal d’une unité de plus. L’outil de tangente transforme n’importe quelle question « à quelle vitesse maintenant » en un nombre que vous pouvez lire à l’écran.',
        ],
      },
      {
        heading: 'Étape par étape avec l’outil de tangente',
        body: [
          'D’abord, tapez la fonction dans une ligne d’expression — utilisez x^3 - 3*x comme courbe d’entraînement. Ensuite, ouvrez le panneau d’analyse et sélectionnez l’outil de droite tangente, puis choisissez (ou tapez) la valeur de x où vous voulez la dérivée. Une droite apparaît collée à la courbe en ce point, avec sa pente affichée.',
          'La pente affichée est votre réponse : c’est f\'(a), le taux de variation instantané en x = a. Déplacez la tangente le long de la courbe et regardez la pente changer — là où la courbe est raide, la pente est grande, là où elle s’aplatit, la pente diminue jusqu’à zéro.',
          'Si votre valeur de x n’est pas un nombre rond, tapez-la exactement plutôt que de glisser le point. Pour la dérivée de sin(x) en x = pi/2, entrez pi/2 comme point — la tangente est horizontale et la pente est 0, confirmant que l’onde sinusoïdale atteint son maximum là. Taper le point évite les imprécisions du glissement et donne la lecture la plus nette. Assurez-vous que la tangente est attachée à la bonne expression quand plusieurs sont tracées. Avec x^3 - 3*x, x^2, et sin(x) tous à l’écran, sélectionnez d’abord la courbe puis le point — sinon la pente que vous lisez peut appartenir à la mauvaise fonction. En cas de doute, masquez temporairement les autres expressions pour que seule votre courbe cible soit visible.',
        ],
      },
      {
        heading: 'Voir toute la dérivée avec le tracé de la dérivée',
        body: [
          'Si au lieu d’un point vous voulez la dérivée partout, utilisez le tracé de la dérivée numérique dans le panneau d’analyse. Il dessine une nouvelle courbe montrant f\'(x) sur toute la fenêtre visible — la fonction pente elle-même.',
          'Lisez le tracé comme vous liriez n’importe quel graphe : sa hauteur en x = a est la dérivée en a. Pour la courbe d’entraînement x^3 - 3*x, le tracé de la dérivée est la parabole ouverte vers le haut 3x² − 3, qui plonge sous l’axe entre x = −1 et x = 1, là où la courbe d’origine descend. Survoler le tracé de la dérivée à n’importe quel x donne numériquement la dérivée de ce point.',
          'Le tracé de la dérivée est aussi le moyen le plus rapide de voir où une fonction croît ou décroît : partout où la courbe de la dérivée se trouve au-dessus de l’axe, l’originale monte ; partout où elle se trouve en dessous, l’originale descend. Les zéros du tracé de la dérivée sont les points de retournement de l’originale — une image répond à trois questions. Le tracé dissipe aussi une confusion fréquente : la dérivée n’est pas la droite tangente elle-même, mais la pente de cette droite. Le tracé dessine chaque pente comme une hauteur, convertissant la « raideur » en une valeur de y ordinaire que vous pouvez lire, comparer, et même analyser davantage. Voilà toute l’idée du calcul différentiel résumée en une image.',
        ],
      },
      {
        heading: 'Un exemple résolu pour vérifier votre compréhension',
        body: [
          'Prenez f(x) = x². Sa dérivée est f\'(x) = 2x, donc en x = 3 la dérivée devrait être 6. Tracez x^2, placez la tangente en x = 3, et confirmez que l’outil signale une pente de 6. Cette vérification vous donne confiance : chaque fois que le nombre de l’outil correspond à la règle de puissance apprise en cours, vous savez que vous l’utilisez correctement.',
          'Essayez maintenant un point où la réponse est zéro. Sur le même graphe, déplacez la tangente en x = 0 — le bas de la parabole. La tangente est horizontale, pente 0, ce qui est exactement là où se trouve le minimum de la fonction. Une dérivée nulle marque les points de retournement d’une courbe lisse.',
          'Essayez la même vérification sur une fonction trigonométrique. La dérivée de sin(x) est cos(x), donc en x = 0 la dérivée devrait être cos(0) = 1. Tracez sin(x), placez la tangente en x = 0, et confirmez que la pente est 1 — l’onde croise l’origine à 45 degrés. Un exemple vérifié par famille de fonctions suffit à prendre l’habitude de vérifier avant de faire confiance. Gardez une petite bibliothèque d’exemples vérifiés : x^2 en x = 3 donne 6, sin(x) en x = 0 donne 1, et e^x en x = 0 donne 1, puisque la dérivée de e^x est elle-même. Chaque fois qu’une nouvelle réponse semble suspecte, relancez l’une de ces vérifications — si l’outil confirme la valeur connue, c’est que la méthode est bonne et que la surprise vient de votre algèbre, pas de l’outil.',
        ],
      },
      {
        heading: 'Là où la dérivée n’existe pas',
        body: [
          'L’outil de tangente révèle aussi où le calcul différentiel s’arrête. Tracez abs(x) — la fonction valeur absolue en forme de V — et placez la tangente en x = 0. L’outil ne peut pas se fixer sur une seule pente parce que la courbe a un coin aigu là ; la pente venant de la gauche est −1 et venant de la droite est +1.',
          'Ce sont des mathématiques honnêtes, pas une défaillance de l’outil : la dérivée en un coin ou un point de rebroussement n’existe vraiment pas. Si la lecture de la pente saute ou refuse de se stabiliser quand vous déplacez le point, regardez le graphe — vous avez probablement trouvé un point aigu.',
          'Le même avertissement s’applique aux tangentes verticales. Près d’une, la lecture de la pente croît sans borne quand vous vous approchez du point — le graphe devient presque vertical, et aucun nombre fini n’est la bonne réponse. Chaque fois que la lecture devient erratique, arrêtez-vous et regardez la forme : la géométrie explique toujours le nombre.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^2', 'sin(x)'],
    keyTakeaways: [
      'La dérivée en un point égale la pente de la droite tangente en ce point.',
      'Utilisez l’outil de droite tangente du panneau d’analyse — placez-le à votre valeur de x et lisez la pente.',
      'Le tracé de la dérivée numérique dessine toute la fonction pente f\'(x) d’un coup.',
      'Vérifiez avec la règle de puissance sur une fonction connue (x² en x = 3 → pente 6).',
      'Les coins aigus comme abs(x) en x = 0 n’ont pas de dérivée — l’outil ne peut pas se fixer sur une seule pente.',
    ],
    images: [
      {
        src: '/images/learn/derivative-at-a-point/graph-1.png',
        alt: 'Trois courbes : x^3 - 3*x avec une forme ondulée, la parabole x^2, et l’onde sin(x), tracées ensemble sur les mêmes axes',
        caption:
          'Les trois courbes d’entraînement — x^3 − 3x, x^2, et sin(x) — tracées ensemble. Placez l’outil de tangente sur l’une d’elles et la lecture de la pente donne la dérivée en ce point.',
      },
      {
        src: '/images/learn/derivative-at-a-point/graph-2.png',
        alt: 'La courbe y = x^3 - 3*x seule, descendant vers un minimum local près de x = 1 et montant vers un maximum local près de x = -1',
        caption:
          'La courbe y = x³ − 3x tracée seule. La dérivée est nulle aux deux points de retournement (x = −1 et x = 1), positive là où la courbe monte, et négative là où elle descend — l’outil de tangente rend cela visible point par point.',
      },
    ],
    faqs: [
      {
        q: 'Puis-je simplement taper une formule de dérivée comme nDeriv ?',
        a: 'Notre calculatrice n’a pas de fonction nDeriv() à taper. Utilisez plutôt le panneau d’analyse : l’outil de droite tangente donne la dérivée en un seul point, et le tracé de la dérivée numérique dessine f\'(x) sur toute la fenêtre. Les résultats sont les mêmes — seule la méthode diffère.',
      },
      {
        q: 'Quelle est la précision de la pente signalée par l’outil ?',
        a: 'C’est une estimation numérique de la vraie dérivée, précise à plusieurs décimales pour les fonctions lisses. Pour les devoirs et la vérification de votre travail, elle est effectivement exacte ; si vous avez besoin de la réponse symbolique, dérivez sur papier et utilisez l’outil pour vérifier.',
      },
      {
        q: 'Pourquoi l’outil de tangente se comporte-t-il bizarrement à un coin ?',
        a: 'Parce que la dérivée n’existe pas là. Au coin de abs(x) en x = 0, la pente venant de la gauche est −1 et venant de la droite est +1, donc aucune pente de tangente unique n’est correcte. Le refus de l’outil de se fixer est la bonne réponse.',
      },
    ],
    related: [
      '/fr/learn/understanding-derivatives/',
      '/fr/learn/tangent-line-at-a-point/',
      '/fr/learn/getting-started-graphing-calculator/',
      '/fr/learn/solve-quadratic-equations/',
      '/fr/learn/find-local-minimum-and-maximum/',
      '/fr/learn/increasing-and-decreasing-intervals/',
      '/fr/math-functions/cubic/',
    ],
  },
  {
    slug: 'graph-step-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des fonctions en escalier et la fonction partie entière',
    description: 'Tracez des fonctions en escalier avec floor(x) : la fonction partie entière dessine un escalier. Syntaxe, décalages et tableaux expliqués.',
    sections: [
      {
        heading: 'La réponse courte',
        body: [
          'Pour tracer la fonction partie entière sur notre calculatrice graphique, tapez floor(x) dans une ligne d’expression. La fonction floor arrondit chaque x vers le bas à l’entier le plus proche, et le graphe se présente comme un escalier : des marches plates qui sautent de 1 à chaque entier.',
          'Ce que vous verrez est une série de segments horizontaux — floor(2.7) = 2, floor(3) = 3, floor(3.2) = 3 — avec une discontinuité de saut à chaque nombre entier. Cette forme d’escalier est la forme caractéristique de toute fonction en escalier.',
          'Les fonctions en escalier apparaissent partout où une quantité saute à des seuils : tarifs postaux selon le poids, tranches d’imposition selon le revenu, seuils de notation selon le score. La calculatrice les traite comme n’importe quelle autre fonction — tapez floor(x) et vous obtenez l’escalier — ce qui facilite la modélisation de ces situations et la lecture des valeurs sur les marches.',
        ],
      },
      {
        heading: 'Ce que fait la fonction partie entière',
        body: [
          'La fonction partie entière, écrite ⌊x⌋ et aussi appelée fonction floor, renvoie le plus grand entier inférieur ou égal à x. Donc floor(4.9) = 4, floor(4) = 4, et — le cas délicat — floor(−1.2) = −2, parce que −2 est le plus grand entier qui est encore inférieur ou égal à −1.2.',
          'Chaque valeur est valable sur tout un intervalle : floor(x) = 2 pour chaque x de 2 jusqu’à (mais sans inclure) 3. C’est pourquoi le graphe est plat entre les entiers et saute aux entiers eux-mêmes — la fonction est constante sur chaque intervalle [n, n + 1).',
          'C’est du côté négatif que les élèves sont surpris : testez-le donc dans le tableau : floor(−0.3) = −1, pas 0. Arrondir vers le bas signifie vers l’infini négatif, pas vers zéro. L’escalier garde sa forme, mais les étiquettes se décalent : la marche à la hauteur −1 s’étend sur [−1, 0), tout comme la marche à la hauteur 2 s’étend sur [2, 3).',
        ],
      },
      {
        heading: 'Lire l’escalier sur le graphe',
        body: [
          'Regardez attentivement ce que la calculatrice dessine à un saut, disons en x = 2. Le segment venant de la gauche se trouve à la hauteur 1, et le segment commençant en x = 2 se trouve à la hauteur 2. Il y a un vrai écart entre eux — une discontinuité de saut — que la calculatrice montre comme une rupture dans l’escalier, pas comme une ligne oblique qui les relierait.',
          'À l’entier exact, la fonction prend la valeur la plus haute : floor(2) = 2, puisque l’intervalle [2, 3) inclut son extrémité gauche. Chaque marche inclut donc son extrémité gauche et exclut son extrémité droite, un détail que vous pouvez confirmer dans le tableau de valeurs ci-dessous.',
          'Comparez avec ceil(x), la fonction plafond, pour affiner l’image. Là où floor saute vers le haut à l’entier, ceil a déjà sauté : ceil(2) = 2 mais ceil(1.9) = 2 aussi, donc ses marches se trouvent une unité plus haut sur chaque intervalle ouvert. Tracer floor(x) et ceil(x) ensemble montre deux escaliers décalés d’exactement un — la différence visuelle entre arrondir vers le bas et arrondir vers le haut.',
        ],
      },
      {
        heading: 'Décaler et mettre à l’échelle les marches',
        body: [
          'Les mêmes transformations qui déplacent les graphes lisses déplacent aussi les escaliers. Taper floor(x) + 2 soulève chaque marche de 2, et floor(x - 3) décale tout l’escalier de 3 unités vers la droite. Pour rendre les marches plus étroites ou plus larges, mettez à l’échelle à l’intérieur : floor(2*x) place deux sauts par unité, tandis que floor(x/2) étire chaque marche à une largeur de 2.',
          'Vous pouvez aussi changer la hauteur des marches. floor(2*x)/2 produit des marches de hauteur 0.5 au lieu de 1 — les sauts ont toujours lieu à des multiples de 0,5, simplement deux fois moins hauts. Expérimentez en combinant décalages et échelles jusqu’à pouvoir prédire l’escalier avant que la calculatrice ne le dessine.',
          'Les curseurs rendent cette exploration rapide. Tapez floor(x - h) + k et la calculatrice transforme h et k en curseurs déplaçables — glissez h et l’escalier glisse vers la gauche et la droite ; glissez k et il monte ou descend. Voir les sauts bouger pendant que vous glissez suffit à relier l’algèbre des transformations à l’image.',
        ],
      },
      {
        heading: 'Vérifier les valeurs avec le tableau',
        body: [
          'À un saut, le graphe seul ne peut pas vous dire quelle valeur d’extrémité la fonction prend réellement — ouvrez donc le tableau de valeurs. Un tableau pour floor(x) montre 1.99 → 1, 2 → 2, 2.01 → 2, confirmant qu’en x = 2 la fonction prend bien la valeur la plus haute.',
          'Le tableau permet aussi de lire le comportement unilatéral près d’une marche : les valeurs juste à gauche de l’entier approchent la marche inférieure, tandis que l’entier lui-même et tout ce qui se trouve juste à droite se trouvent sur la marche supérieure. Pour les questions de type défini par morceaux sur « que vaut f(2) ? » contre « vers quoi f tend-elle près de 2 ? », le graphe plus le tableau donnent la réponse complète.',
          'Une mise en garde : ne lisez jamais une limite à un saut à partir du graphe seul. Quand x s’approche de 2 par la gauche, floor(x) approche 1 ; par la droite, elle approche 2 — donc la limite bilatérale n’existe pas. Le tableau montre cela proprement avec des lignes à 1.99 et 2.01, tandis que le graphe montre l’écart. Les fonctions en escalier sont l’exemple classique de l’importance du comportement unilatéral.',
        ],
      },
    ],
    tryExpressions: ['floor(x)', 'floor(2*x)/2', 'ceil(x)'],
    keyTakeaways: [
      'floor(x) est la fonction partie entière — tapez-la directement ; le graphe est un escalier.',
      'Chaque marche s’étend sur [n, n + 1) : elle inclut l’extrémité gauche, exclut la droite.',
      'Les sauts aux entiers sont des discontinuités — la calculatrice dessine des ruptures, pas des lignes de liaison.',
      'floor(x) + 2 décale vers le haut, floor(x - 3) décale vers la droite, floor(2*x) rétrécit les marches.',
      'Utilisez le tableau de valeurs pour confirmer quelle valeur la fonction prend exactement à un saut.',
    ],
    images: [
      {
        src: '/images/learn/graph-step-functions/graph-1.png',
        alt: 'Trois graphes en escalier : floor(x) avec des marches unitaires, floor(2*x)/2 avec des marches de demi-hauteur, et ceil(x) avec des marches décalées vers la droite',
        caption:
          'Les trois expressions à essayer ensemble. floor(x) donne l’escalier unitaire classique, floor(2*x)/2 donne des marches deux fois moins hautes, et ceil(x) — la fonction plafond — montre l’escalier en image miroir qui arrondit vers le haut au lieu de vers le bas.',
      },
      {
        src: '/images/learn/graph-step-functions/graph-2.png',
        alt: 'Le graphe en escalier de y = floor(x) seul, des marches plates montant de 1 à chaque entier avec des ruptures visibles aux sauts',
        caption:
          'La fonction partie entière y = floor(x) tracée seule. Chaque marche horizontale s’étend sur une unité et la fonction saute de 1 à chaque entier — la forme caractéristique d’une fonction en escalier.',
      },
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre floor(x) et ceil(x) ?',
        a: 'floor(x) arrondit vers le bas à l’entier le plus proche (floor(2.7) = 2), tandis que ceil(x) arrondit vers le haut (ceil(2.1) = 3). Sur le graphe, l’escalier de ceil est l’image miroir : ses marches se trouvent une unité plus haut, puisque ceil(x) égale floor(x) + 1 pour chaque x non entier.',
      },
      {
        q: 'Pourquoi y a-t-il des écarts dans le graphe au lieu de lignes verticales reliant les marches ?',
        a: 'Parce que la fonction n’a vraiment aucune valeur entre les marches au saut — le graphe passe de la hauteur 1 juste à gauche de x = 2 à la hauteur 2 en x = 2, sans rien entre les deux. Dessiner la rupture honnêtement montre la discontinuité de saut ; une ligne de liaison impliquerait des valeurs qui n’existent pas.',
      },
      {
        q: 'Puis-je tracer une fonction en escalier personnalisée, comme un barème de frais d’envoi ?',
        a: 'Oui, avec l’astuce paramétrique pour les fonctions définies par morceaux : tracez une expression paramétrique par morceau plat (x = t, y = <prix>, avec l’intervalle de t réglé sur l’intervalle de ce morceau). Chaque morceau dessine son propre segment horizontal, construisant le barème marche par marche.',
      },
    ],
    related: [
      '/fr/learn/graph-piecewise-functions/',
      '/fr/learn/what-is-a-function/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/graphing-inequalities/',
      '/fr/learn/getting-started-graphing-calculator/',
      '/fr/math-functions/absolute-value/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'evaluate-functions-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Comment évaluer une fonction en un point sur une calculatrice graphique',
    description: 'Évaluez une fonction en un point : utilisez le tableau de valeurs ou suivez le graphe pour répondre à f(3) = ?. Flux de travail rapide.',
    sections: [
      {
        heading: 'La réponse courte',
        body: [
          'Pour évaluer une fonction en un point — pour répondre à « f(3) = ? » — tapez la fonction dans une ligne d’expression et ouvrez le tableau de valeurs. Trouvez la ligne de votre valeur de x et lisez le y correspondant : ce nombre est la valeur de la fonction en ce point.',
          'Pour f(x) = x² + 1, la ligne du tableau pour x = 3 donne 10, donc f(3) = 10. Le tableau fait la substitution pour vous, exactement et instantanément, sans aucune erreur de calcul.',
          'La substitution est tout ce que fait la calculatrice — elle remplace x par 3 dans x² + 1 et calcule 9 + 1 = 10. Savoir cela, c’est rester maître du calcul : le tableau fait une substitution rapide, pas de la magie. Pour les fonctions simples, essayez d’abord le calcul mental et utilisez le tableau pour confirmer ; pour les plus compliquées comme 2.7*sin(1.3) + sqrt(5), laissez le tableau faire le travail.',
        ],
      },
      {
        heading: 'Utiliser le tableau de valeurs',
        body: [
          'Le tableau de valeurs liste x d’un côté et le f(x) calculé de l’autre. Tapez x^2 + 1 dans une ligne d’expression, ouvrez le tableau, et faites défiler ou sautez jusqu’à x = 3 — le tableau montre 10. Beaucoup de tableaux vous permettent de saisir directement un x précis, ce qui est la voie la plus rapide quand vous n’avez besoin que d’une seule valeur.',
          'Le tableau montre toute son utilité quand vous avez besoin de plusieurs valeurs à la fois : f(−2), f(−1), f(0), f(1), f(2) apparaissent comme cinq lignes bien rangées. Ce sont exactement les données dont vous avez besoin pour esquisser un graphe à la main ou remplir un tableau de devoir, calculées sans aucun calcul à faire à la main.',
          'La plupart des tableaux vous permettent de régler le pas — l’écart entre les lignes de x consécutives. Un pas de 1 donne les entiers ; un pas de 0.5 ajoute les demis. Quand vous cherchez où une fonction croise zéro, réduisez le pas autour du changement de signe : des lignes à 1.9, 2.0, 2.1 localisent le croisement bien mieux que des lignes à 1, 2, 3. Le pas, c’est le zoom du tableau.',
        ],
      },
      {
        heading: 'Suivre le point sur le graphe',
        body: [
          'Si vous voulez voir la valeur sur la courbe elle-même, survolez le graphe ou suivez-le. Quand vous vous déplacez le long de x^2 + 1, un marqueur suit la courbe et affiche les coordonnées (x, y) en direct — arrêtez-vous en x = 3 et la lecture confirme (3, 10).',
          'Le suivi est particulièrement utile pour les points entre deux entiers, où le tableau n’a peut-être pas de ligne. Glissez le marqueur jusqu’à x = 2.5 sur x^2 + 1 et lisez y = 7.25 directement : le graphe vous donne des valeurs que le tableau a sautées.',
          'Le suivi a un autre atout : le marqueur reste collé à la courbe, vous ne pouvez donc pas lire accidentellement un point qui n’est pas sur le graphe. Sur les esquisses papier, les élèves lisent souvent mal les hauteurs ; la lecture de suivi (2.5, 7.25) garantit que le point est exactement sur la fonction. Utilisez-la chaque fois qu’une question demande une valeur « d’après le graphe ».',
        ],
      },
      {
        heading: 'Valeurs exactes et entrées spéciales',
        body: [
          'Certaines entrées méritent des réponses exactes plutôt que décimales. Tapez sin(x), ouvrez le tableau, et regardez x = pi/2 : la valeur est 1, exactement ce que prédit le cercle trigonométrique. La calculatrice comprend pi comme une constante, donc sin(pi/2) donne directement la réponse exacte.',
          'Surveillez les restrictions de domaine de la même façon. Tracez sqrt(x) et vérifiez le tableau en x = −4 : il n’y a pas de valeur réelle, parce que la racine carrée d’un nombre négatif n’est pas réelle. L’entrée vide ou d’erreur du tableau est la calculatrice qui vous dit que −4 est hors du domaine de la fonction — un fait qui vaut la peine d’être noté avant de supposer que chaque x a une réponse.',
          'Les fractions fonctionnent aussi comme entrées. Évaluez sin(x) en x = pi/6 dans le tableau et vous obtenez 0.5 — la valeur exacte du cercle trigonométrique, sans décimales superflues. Parce que pi est stocké comme une vraie constante plutôt que 3.14159, les évaluations aux angles remarquables tombent juste. Cela fait du tableau un outil légitime pour vérifier les devoirs de trigonométrie, pas seulement des approximations décimales.',
        ],
      },
      {
        heading: 'Pourquoi cela compte : la notation de fonction',
        body: [
          'Chaque question « f(3) = ? » est la même idée portant la notation de fonction : le 3 entre dans la règle et une valeur en sort. Évaluer sur la calculatrice renforce cela — la ligne d’expression contient la règle f, et le tableau ou le suivi lui fournit des entrées.',
          'C’est la compétence qui sous-tend les sujets plus avancés : vérifier si un point se trouve sur un graphe (le tableau donne-t-il y = 10 en x = 3 ?), tester des solutions candidates à des équations, et construire les couples ordonnés (3, 10) qui deviennent des points sur une esquisse dessinée à la main. Maîtrisez l’évaluation et le reste du travail sur les fonctions devient plus facile.',
          'L’évaluation est aussi au cœur de la résolution d’équations. Pour vérifier si x = 2 résout x² − 3x + 2 = 0, évaluez x^2 - 3*x + 2 en x = 2 : le tableau donne 0, donc 2 est confirmé comme solution. Chaque étape « remplacez pour vérifier » que votre professeur demande est une évaluation — et vous avez maintenant un moyen rapide et fiable de la faire.',
        ],
      },
    ],
    tryExpressions: ['x^2 + 1', 'sin(x)', 'sqrt(x)'],
    keyTakeaways: [
      'Tapez la fonction, ouvrez le tableau de valeurs, et lisez f(x) à votre x.',
      'Saisissez directement un x précis dans le tableau pour la recherche la plus rapide d’une seule valeur.',
      'Suivez ou survolez le graphe pour lire des valeurs entre les lignes du tableau.',
      'Des constantes comme pi fonctionnent dans le tableau — sin(pi/2) s’évalue à exactement 1.',
      'Une entrée vide ou d’erreur dans le tableau signifie que le x est hors du domaine de la fonction.',
    ],
    images: [
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-1.png',
        alt: 'Trois courbes tracées ensemble : la parabole x^2 + 1, l’onde sin(x), et la courbe racine carrée sqrt(x) commençant à l’origine',
        caption:
          'Les trois expressions à essayer tracées ensemble : la parabole x² + 1, l’onde sinusoïdale sin(x), et la demi-courbe de sqrt(x) commençant à l’origine. Ouvrez le tableau avec l’une d’elles tracée pour l’évaluer à n’importe quel x.',
      },
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-2.png',
        alt: 'La parabole y = x^2 + 1 seule, une forme en U avec son point le plus bas en (0, 1)',
        caption:
          'La parabole y = x² + 1 tracée seule. Son tableau donne f(3) = 10 — trouvez la ligne x = 3 et la colonne y donne directement la valeur évaluée.',
      },
    ],
    faqs: [
      {
        q: 'Comment évaluer f(3) si ma fonction utilise la notation de fonction ?',
        a: 'La calculatrice n’a pas besoin de la partie f(x) = — tapez juste la règle, x^2 + 1, dans une ligne d’expression. Ensuite, le tableau de valeurs ou la lecture de suivi vous donne f(3) en x = 3.',
      },
      {
        q: 'Et si la valeur de x dont j’ai besoin n’est pas dans le tableau ?',
        a: 'Saisissez-la directement si votre tableau permet des valeurs de x personnalisées, ou suivez le graphe : survolez le marqueur jusqu’à votre x et lisez la lecture (x, y) en direct. Le suivi fonctionne pour n’importe quel x dans la fenêtre visible, y compris les décimales que le tableau a sautées.',
      },
      {
        q: 'La calculatrice peut-elle montrer des réponses exactes comme √2 au lieu de 1.414 ?',
        a: 'Le tableau et le suivi donnent des valeurs décimales. Pour les formes exactes comme sin(pi/2) = 1, l’entrée utilise la constante exacte pi et le résultat est la valeur exacte ; pour les sorties irrationnelles comme sqrt(2), vous obtenez l’approximation décimale.',
      },
    ],
    related: [
      '/fr/learn/what-is-a-function/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/getting-started-graphing-calculator/',
      '/fr/learn/solve-quadratic-equations/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/math-functions/cubic/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'estimate-limits-with-table',
    reviewedOn: '2026-11-28',
    title: 'Comment estimer des limites avec une calculatrice graphique (méthode du tableau)',
    description: 'Estimez des limites avec le tableau de valeurs : échantillonnez x des deux côtés, travaillez trois exemples classiques et leurs limites.',
    sections: [
      {
        heading: 'La réponse directe : construisez un tableau des deux côtés',
        body: [
          'Une limite demande quelle valeur une fonction approche quand x s’approche d’un nombre — et une calculatrice graphique l’estime en évaluant la fonction à des valeurs de x qui se rapprochent de plus en plus de ce nombre, depuis la gauche et depuis la droite. Si les sorties se stabilisent vers le même nombre des deux côtés, ce nombre est votre estimation de la limite.',
          'L’outil pour cela est le tableau de valeurs : au lieu de deviner à partir du graphe, vous lisez des nombres réellement calculés. Ouvrez le panneau d’analyse, choisissez le tableau de valeurs, et saisissez des valeurs de x comme 0.9, 0.99, 0.999 du côté gauche de x = 1 et 1.001, 1.01, 1.1 du côté droit. Quand les valeurs de y convergent vers la même valeur depuis les deux directions, vous avez une estimation digne de confiance — mais une estimation, pas une preuve, comme l’explique la section 4.',
        ],
      },
      {
        heading: 'Étape par étape : l’exemple classique (x^2 − 1)/(x − 1)',
        body: [
          'Tapez (x^2-1)/(x-1) comme expression cartésienne. Essayez de l’évaluer en x = 1 et la calculatrice refuse — la division par zéro est indéfinie là, donc la fonction a un trou en x = 1. Mais la limite demande ce que la fonction approche près de x = 1, pas ce qu’elle vaut en x = 1, et ce sont deux questions différentes.',
          'Ouvrez le tableau de valeurs et saisissez 0.9, 0.99, 0.999, puis 1.001, 1.01, 1.1. Les sorties sont 1.9, 1.99, 1.999, 2.001, 2.01, 2.1 — se rapprochant de 2 des deux côtés. L’algèbre le confirme : pour x ≠ 1 l’expression se simplifie en x + 1. Donc la limite quand x tend vers 1 est 2, même si la fonction elle-même y est indéfinie. C’est tout l’intérêt des limites : le comportement près d’un point, indépendamment du comportement au point.',
          'Un second classique à connaître : sin(x)/x quand x tend vers 0. La fonction est indéfinie en 0, mais le tableau en 0.1, 0.01, 0.001 donne 0.9983, 0.99998, 0.9999998 — se rapprochant de 1. Cette limite est célèbre parce qu’aucune algèbre ne la simplifie ; c’est par le tableau que la plupart des élèves la découvrent, et le graphe confirme le pic lisse en (0, 1).',
        ],
      },
      {
        heading: 'Pourquoi les deux côtés comptent',
        body: [
          'Une limite bilatérale n’existe que quand les approches de gauche et de droite sont d’accord. Tracez abs(x)/x et construisez un tableau autour de x = 0 : depuis la droite (0.1, 0.01, 0.001) chaque sortie est 1, et depuis la gauche (−0.1, −0.01, −0.001) chaque sortie est −1. Les deux côtés ne s’accordent pas, donc la limite quand x tend vers 0 n’existe pas.',
          'C’est l’étape que les débutants sautent : lire un seul côté et conclure trop vite. Échantillonnez toujours les deux. Dans notre calculatrice, le tableau vous permet de mélanger librement les valeurs de x, mettez donc des valeurs du côté gauche et du côté droit dans le même tableau et regardez si les sorties convergent vers un même nombre ou se séparent en deux groupes. Une division signifie qu’il n’y a pas de limite bilatérale — et c’est une vraie réponse, pas un échec de la méthode.',
          'Les limites unilatérales méritent le même soin. Parfois un problème demande spécifiquement la limite par la droite (écrite avec un petit exposant +) ou par la gauche — par exemple, la limite à droite de abs(x)/x en 0 est 1, tandis que la limite à gauche est −1. Dans le tableau, cela signifie simplement lire seulement les valeurs du côté demandé. Les limites bilatérales exigent que les deux limites unilatérales existent et soient d’accord ; quand un manuel demande une limite unilatérale, la moitié du tableau est toute la réponse.',
        ],
      },
      {
        heading: 'Ce qu’un tableau ne peut pas prouver',
        body: [
          'Une calculatrice évalue un nombre fini de points ; une limite est une affirmation sur une infinité de points. Pour 1/x près de x = 0, le tableau montre des sorties comme 10, 100, 1000 à droite et −10, −100, −1000 à gauche — la fonction explose dans des directions opposées, donc il n’y a pas de limite finie. Le tableau le suggère fortement, mais la conclusion qu’elle croît sans borne est votre jugement mathématique, pas quelque chose que le tableau a prouvé.',
          'Pire, les tableaux peuvent induire en erreur pour des fonctions oscillantes comme sin(1/x) près de 0, qui oscille entre −1 et 1 pour toujours — quelques points échantillonnés pourraient suggérer accidentellement un motif qui n’existe pas. Traitez le tableau comme un indice, associez-le au graphe, et réservez le mot prouver à l’algèbre : la calculatrice estime, et vous concluez.',
        ],
      },
      {
        heading: 'Associez le tableau au graphe',
        body: [
          'Le flux de travail le plus solide utilise les deux vues. Tracez (x^2-1)/(x-1) à côté de la droite horizontale y = 2 (essayez les expressions ci-dessous) : la courbe épouse la droite partout sauf le trou en x = 1, que le graphe révèle et que le tableau seul ne montre pas. De son côté, sin(x)/x montre un pic lisse de 1 en x = 0 dans les deux vues, ce qui confirme numériquement le tableau.',
          'Une habitude pratique : chaque fois qu’un tableau suggère une limite, zoomez sur le graphe autour de ce point et vérifiez que le graphe raconte la même chose — pas d’asymptote cachée, pas d’oscillation, pas de comportement en deux camps. Quand les deux vues racontent la même histoire, votre estimation est aussi solide que peut l’être une preuve numérique. Pour le côté asymptote de cette histoire, consultez l’article sur les asymptotes.',
          'Un conseil pratique : choisissez vos valeurs de x géométriquement, pas arithmétiquement. Des valeurs comme 0.9, 0.99, 0.999 s’approchent de la cible dix fois plus vite à chaque étape, donc trois entrées révèlent la tendance que dix valeurs régulièrement espacées ne feraient que masquer. Si les sorties se stabilisent aux décimales qui vous importent, arrêtez-vous — des chiffres en plus ne feraient que vous faire perdre du temps sans rien apporter. Et quand une limite implique l’infini lui-même, comme 1/x quand x devient grand, la même méthode fonctionne à l’envers : mettez x = 10, 100, 1000 dans le tableau et regardez les sorties 0.1, 0.01, 0.001 se stabiliser vers 0.',
        ],
      },
    ],
    tryExpressions: ['(x^2-1)/(x-1)', '2', 'sin(x)/x'],
    keyTakeaways: [
      'Une limite est estimée en évaluant la fonction à des valeurs de x qui s’approchent de la cible depuis la gauche et la droite.',
      'Pour (x^2-1)/(x-1), les valeurs du tableau 1.9, 1.99, 1.999, … et 2.001, 2.01, 2.1, … convergent vers 2 — la limite en x = 1.',
      'Une limite bilatérale n’existe que si les deux côtés sont d’accord ; abs(x)/x approche 1 par la droite et −1 par la gauche, donc sa limite en 0 n’existe pas.',
      'Les tableaux suggèrent mais ne prouvent jamais : 1/x explose près de 0 et sin(1/x) oscille pour toujours, des cas où l’échantillonnage seul peut induire en erreur.',
      'Vérifiez toujours le tableau par rapport au graphe — le tableau donne la précision, le graphe révèle les trous, les asymptotes et les oscillations.',
    ],
    images: [
      {
        src: '/images/learn/estimate-limits-with-table/graph-1.png',
        alt: 'Graphe de (x^2-1)/(x-1) avec la droite y = 2 et sin(x)/x, montrant les deux fonctions approchant leurs limites',
        caption:
          'Les expressions (x^2-1)/(x-1), y = 2, et sin(x)/x tracées ensemble. Remarquez la première courbe épousant y = 2 sauf le trou en x = 1, et sin(x)/x atteignant un pic en (0, 1).',
      },
      {
        src: '/images/learn/estimate-limits-with-table/graph-2.png',
        alt: 'Graphe de (x^2-1)/(x-1) seul, une courbe en forme de droite avec un trou en x = 1',
        caption:
          'La fonction (x^2-1)/(x-1) seule. La courbe suit y = x + 1 partout sauf le trou en (1, 2), que la méthode du tableau détecte numériquement.',
      },
    ],
    faqs: [
      {
        q: 'Une fonction peut-elle avoir une limite en un point où elle est indéfinie ?',
        a: 'Oui — la limite décrit le comportement près du point, pas au point. (x^2-1)/(x-1) est indéfini en x = 1, pourtant sa limite là est 2, parce que les valeurs voisines des deux côtés approchent toutes 2.',
      },
      {
        q: 'Combien de valeurs de tableau suffisent ?',
        a: 'Il n’y a pas de nombre magique. Utilisez-en plusieurs de chaque côté, chacune environ dix fois plus proche que la précédente (0.9, 0.99, 0.999, …), et arrêtez-vous quand les sorties se stabilisent à la précision dont vous avez besoin. Si elles ne se stabilisent jamais, c’est déjà une information.',
      },
      {
        q: 'Pourquoi ne pas simplement lire la limite sur le graphe ?',
        a: 'Vous pouvez, et vous devriez vérifier — mais les graphes ont une résolution en pixels limitée, tandis qu’un tableau donne des valeurs calculées exactes comme 1.999 contre 2.001. Le tableau est l’instrument le plus précis ; le graphe donne la meilleure vue d’ensemble.',
      },
    ],
    related: [
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/holes-in-rational-functions/',
      '/fr/learn/evaluate-functions-at-a-point/',
      '/fr/math-functions/reciprocal/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'line-of-best-fit',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver la droite de meilleur ajustement sur une calculatrice graphique',
    description: 'Pas de bouton de régression ici : tracez vos données comme des points, ajoutez y = m*x + b et glissez les curseurs jusqu’à l’ajustement.',
    sections: [
      {
        heading: 'La réponse directe — et une limitation honnête',
        body: [
          'Une droite de meilleur ajustement est la droite qui résume le mieux la tendance dans un nuage de points de données. Sur certaines calculatrices, vous la calculez avec une commande de régression (STAT, puis CALC, puis LinReg) ; notre calculatrice n’a pas de module de statistiques ou de régression, elle ne peut donc pas calculer cette droite pour vous. Ce qu’elle peut faire vaut mieux pour l’apprentissage : vous tracez vos données comme des points, ajoutez l’expression m*x + b, et glissez les curseurs m et b jusqu’à ce que la droite traverse le milieu des points à l’œil.',
          'Le résultat est une droite ajustée, pas la droite des moindres carrés — ajuster à l’œil est une estimation, et deux personnes peuvent aboutir à des droites légèrement différentes. Cette honnêteté est le but : vous voyez exactement ce que meilleur signifie (la droite qui équilibre les points au-dessus et en dessous d’elle) au lieu de faire confiance à un nombre sorti d’une boîte noire. Pour des données à peu près linéaires, la droite à l’œil et la vraie droite de régression finissent généralement proches.',
        ],
      },
      {
        heading: 'Ce que meilleur ajustement signifie vraiment',
        body: [
          'La définition formelle : la droite de meilleur ajustement, ou droite des moindres carrés, est la droite qui minimise la somme des distances verticales au carré — les résidus — entre la droite et les points de données. Élever au carré punit davantage les grands écarts que les petits, donc la droite suit la tendance générale plutôt que de courir après un seul point aberrant.',
          'Vous n’avez pas besoin de la formule pour utiliser l’idée. Un bon ajustement signifie que les points se dispersent uniformément au-dessus et en dessous de la droite sans qu’il reste de courbe évidente. Si les points forment une courbe, aucune droite ne s’ajuste bien — et c’est votre indice qu’un modèle linéaire est le mauvais modèle, quelque chose qu’un bouton de régression ne vous dirait jamais.',
          'Les deux nombres que vous lisez sur les curseurs ont des significations simples. La pente m est la variation prédite de y pour chaque augmentation d’une unité de x — dans l’exemple d’étude, environ 6.5 points de test par heure d’étude. L’ordonnée à l’origine b est le y prédit quand x = 0, ce qui n’a de sens que si x = 0 se trouve près de vos données ; prédire des scores pour zéro heure d’étude à partir de cette droite est une extrapolation, et l’extrapolation est là où les modèles linéaires se trompent le plus souvent.',
        ],
      },
      {
        heading: 'Le flux de travail qu’utilisent les autres calculatrices (connaissances de fond)',
        body: [
          'Sur une calculatrice de type TI, le flux de travail classique est : saisir vos données comme deux listes sous STAT EDIT, ouvrir STAT CALC, choisir LinReg(ax+b), et lire la pente a, l’ordonnée à l’origine b, et le coefficient de corrélation r. Il vaut la peine de savoir que cela existe, parce que les manuels et les examens le supposent souvent, et la comparaison vous aide à comprendre ce que notre flux de travail par curseurs remplace.',
          'Mais remarquez ce que le bouton cache : la machine choisit la droite, et les élèves copient les nombres sans se demander si une droite était appropriée. Notre flux de travail par curseurs vous laisse ce jugement — vous décidez que l’ajustement semble correct, vous lisez m et b sur les curseurs, et vous voyez immédiatement quand les données ne s’alignent pas.',
        ],
      },
      {
        heading: 'Ajuster à l’œil dans notre calculatrice, étape par étape',
        body: [
          'D’abord, saisissez vos données comme des expressions de points — une expression de point par couple (x, y). Prenez cinq élèves avec des heures d’étude et des scores de test : (1, 52), (2, 58), (3, 65), (4, 71), (5, 78). Les points apparaissent comme un nuage de points. Ajoutez ensuite l’expression cartésienne m*x + b : parce que m et b sont des identifiants libres, ils deviennent automatiquement des variables curseur que vous pouvez glisser.',
          'Glissez m pour régler la raideur et b pour régler la hauteur jusqu’à ce que la droite passe par le milieu du nuage, avec à peu près autant de points au-dessus qu’en dessous et sans courbe systématique apparente. Lisez les valeurs finales de m et b sur les curseurs — ce sont votre pente et votre ordonnée à l’origine ajustées. Pour les données d’heures d’étude ci-dessus, un ajustement soigneux à l’œil aboutit près de m = 6.5 et b = 45 : chaque heure d’étude supplémentaire prédit environ 6.5 points supplémentaires, à partir d’une base proche de 45.',
          'Deux conseils pratiques. D’abord, commencez avec les curseurs à m = 1 et b = 0, et ajustez m avant b : réglez l’inclinaison, puis montez ou descendez la droite. Ensuite, réglez la fenêtre pour qu’elle s’adapte à vos données avant d’ajuster — si les points sont serrés dans un coin, chaque droite semble identique. Une bonne fenêtre montre tout le nuage avec un peu de marge, ce qui rend le jugement à l’œil nettement plus facile.',
        ],
      },
      {
        heading: 'Juger l’ajustement avec les résidus',
        body: [
          'Après l’ajustement, ouvrez le tableau de valeurs de votre droite aux valeurs de x des données et comparez chaque y prédit avec le y mesuré. Les différences — mesuré moins prédit — sont les résidus. De bons résidus sont petits et ne montrent aucun motif : plus, moins, plus, moins, sans ordre particulier.',
          'Un contrôle concret des résidus sur les données d’étude : avec m = 6.5 et b = 45, les prédictions en x = 1, 2, 3, 4, 5 sont 51.5, 58, 64.5, 71, 77.5, contre des mesures de 52, 58, 65, 71, 78 — des résidus de 0.5, 0, 0.5, 0, 0.5. Ils sont minuscules et ne montrent aucun motif, c’est exactement à cela que ressemble un ajustement linéaire digne de confiance. Si vos résidus sont dix fois plus grands ou s’ils suivent une séquence claire, continuez à ajuster les curseurs.',
          'Si les résidus commencent négatifs, deviennent positifs, puis redeviennent négatifs, les données se courbent et une droite est le mauvais modèle — essayez plutôt une quadratique. Ce contrôle des résidus est le même diagnostic que les statisticiens professionnels utilisent, et il fonctionne tout aussi bien sur un ajustement à l’œil. Souvenez-vous de la limitation : votre droite est une estimation visuelle, signalez-la donc comme une approximation (environ 6.5 points par heure), pas comme une statistique calculée.',
        ],
      },
    ],
    tryExpressions: ['m*x + b', '2*x + 1'],
    keyTakeaways: [
      'Notre calculatrice n’a pas de commande de régression ; le flux de travail honnête est de tracer les points, d’ajouter y = m*x + b, et de glisser les curseurs m et b jusqu’à ce que la droite s’ajuste à l’œil.',
      'La droite de meilleur ajustement (moindres carrés) minimise la somme des distances verticales au carré — les résidus — entre la droite et les points.',
      'Un bon ajustement a des points dispersés uniformément au-dessus et en dessous de la droite ; m est la variation prédite de y par unité de x, et b est le y prédit quand x = 0.',
      'Vérifiez les résidus — mesuré moins prédit — dans le tableau de valeurs ; un motif dans les résidus signifie qu’une droite est le mauvais modèle.',
      'Les ajustements à l’œil sont des estimations : signalez-les comme des approximations, et utilisez un vrai logiciel de statistiques quand la précision compte.',
    ],
    images: [
      {
        src: '/images/learn/line-of-best-fit/graph-1.png',
        alt: 'Nuage de points de données avec une droite ajustée y = m*x + b traversant le milieu des points',
        caption:
          'Des points de données tracés avec la droite ajustée y = m*x + b. Glissez les curseurs m et b jusqu’à ce que la droite traverse le milieu du nuage, équilibrant les points au-dessus et en dessous.',
      },
      {
        src: '/images/learn/line-of-best-fit/graph-2.png',
        alt: 'La droite y = m*x + b montrée seule avec ses curseurs de pente et d’ordonnée à l’origine',
        caption:
          'La droite curseur y = m*x + b seule. Ajuster m change la raideur et b change la hauteur — les deux contrôles de tout ajustement linéaire.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi la calculatrice ne calcule-t-elle pas simplement la droite de régression ?',
        a: 'Notre calculatrice est un outil de traçage, pas un logiciel de statistiques — elle n’a pas de module LinReg ni de statistiques de listes. Le flux de travail par curseurs remplace le bouton par le jugement : vous ajustez la droite à l’œil, ce qui enseigne ce que meilleur ajustement signifie au lieu de le cacher.',
      },
      {
        q: 'Ajuster à l’œil est-il assez précis ?',
        a: 'Pour des données à peu près linéaires, un ajustement soigneux à l’œil aboutit généralement près de la droite des moindres carrés — assez près pour les estimations de devoirs et pour décider si un modèle linéaire a du sens. Pour une analyse publiée, utilisez un vrai logiciel de statistiques et signalez la méthode.',
      },
      {
        q: 'Et si les points forment une courbe ?',
        a: 'Alors aucune droite ne s’ajuste bien, et les résidus montreront un motif — par exemple, négatif, puis positif, puis négatif à nouveau. Ce motif vous dit d’essayer un modèle courbe comme une quadratique ; ne forcez pas une droite à travers des données courbes.',
      },
    ],
    related: [
      '/fr/learn/estimate-limits-with-table/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/evaluate-functions-at-a-point/',
      '/fr/learn/function-transformations/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'amplitude-period-phase-shift',
    reviewedOn: '2026-11-28',
    title: 'Amplitude, période et déphasage : tracer les transformations de sinus et cosinus',
    description: 'Tapez A*sin(B*(x − C)) + D et glissez quatre curseurs pour voir ce que l’amplitude, la période et le déphasage font aux ondes.',
    sections: [
      {
        heading: 'La réponse directe : une expression, quatre curseurs',
        body: [
          'Tapez A*sin(B*(x - C)) + D comme expression cartésienne. Parce que A, B, C, et D sont des identifiants libres, chacun devient automatiquement un curseur que vous pouvez glisser — et chaque curseur contrôle exactement une caractéristique de l’onde : A la hauteur, B la fréquence, C la position horizontale, D la position verticale. Glissez-en un à la fois et regardez ce qui change ; cette seule expérience enseigne plus que n’importe quelle définition.',
          'Les quatre nombres ont des noms standard : l’amplitude est |A| (la moitié de la hauteur totale de l’onde), la période est 2*π/|B| (la longueur d’un cycle complet), le déphasage est C (de combien l’onde glisse vers la gauche ou la droite), et D est le décalage vertical (la ligne médiane autour de laquelle l’onde oscille). Tout ce qui suit ne fait que développer ces quatre faits.',
        ],
      },
      {
        heading: 'Amplitude et décalage vertical : A et D',
        body: [
          'L’amplitude |A| mesure de combien l’onde s’écarte au-dessus et en dessous de sa ligne médiane. Avec D = 0, le graphe de 2*sin(x) atteint y = 2 et y = −2 — deux fois plus haut que sin(x). Un A négatif, comme −2*sin(x), retourne l’onde ; l’amplitude est toujours |−2| = 2, parce que l’amplitude est une distance et n’est jamais négative.',
          'D glisse toute l’onde vers le haut ou le bas : la ligne médiane passe de y = 0 à y = D, et l’onde oscille entre D − |A| et D + |A|. Donc 2*sin(x) + 1 oscille entre −1 et 3. Glissez le curseur D et remarquez que la forme ne change jamais — le décalage vertical est une pure translation, indépendante de tout le reste.',
          'Essayez de décoder celle-ci sans aide : pour y = 3*sin(x) − 2, l’amplitude est 3, la ligne médiane est y = −2, et l’onde oscille entre −5 et 1. Saisissez-la, puis glissez A de 3 à 1 et regardez la bande se rétrécir vers la ligne médiane — la ligne médiane elle-même ne bouge jamais, parce que A et D agissent indépendamment. C’est pour cette indépendance que la forme à quatre paramètres mérite d’être apprise : chaque curseur fait exactement un travail.',
        ],
      },
      {
        heading: 'Période : B comprime et étire',
        body: [
          'La période de sin(x) est 2π — une onde complète tous les 2π unités. Multiplier l’entrée par B comprime (|B| > 1) ou étire (|B| < 1) l’onde horizontalement, et la nouvelle période est 2*π/|B|. Pour 2*sin(3*x), la période est 2π/3, donc trois ondes complètes tiennent dans l’espace où une seule tenait avant.',
          'Regardez le curseur B : quand B grandit, de plus en plus d’ondes tiennent dans la même fenêtre tandis que la hauteur ne change jamais. Un B négatif, comme sin(−x), reflète l’onde de gauche à droite — ce qui pour le sinus égale −sin(x) — et la formule de la période utilise |B| parce qu’une période, comme une amplitude, est toujours positive.',
          'Une confusion fréquente : B n’est pas tout à fait le nombre d’ondes par 2π unités — pour être précis : exactement |B| cycles complets tiennent dans chaque fenêtre de 2π de large. Pour B = 3, trois ondes occupent 0 à 2π ; pour B = 0.5, une seule onde s’étend sur 0 à 4π. Si vous voulez une onde qui complète exactement 5 cycles entre 0 et 2π, réglez B = 5 — et la formule de période 2π/5 confirme que chaque cycle fait 2π/5 de large.',
        ],
      },
      {
        heading: 'Déphasage : C glisse l’onde latéralement',
        body: [
          'L’expression sin(B*(x − C)) décale l’onde horizontalement de C : un C positif la déplace vers la droite, un C négatif vers la gauche. C’est le même renversement à l’intérieur des parenthèses que pour les transformations générales de fonctions — ce qui ressemble à une soustraction déplace le graphe vers la droite. Dans 2*sin(3*(x − π/4)) + 1, le déphasage est de π/4 vers la droite.',
          'En réunissant tout cela sur cet exemple : amplitude 2, période 2π/3, déphasage π/4 vers la droite, ligne médiane y = 1, donc l’onde oscille entre −1 et 3. Lisez toute sinusoïde transformée de cette façon — A, B, C, D dans l’ordre — et vous pouvez l’esquisser sans toucher la calculatrice.',
          'Faites attention à la forme factorisée : le déphasage n’est C que quand l’expression est écrite sous la forme B*(x − C). Dans 2*sin(3*x − π/4), le décalage n’est pas π/4 — factorisez d’abord le 3 pour obtenir 2*sin(3*(x − π/12)), révélant un décalage vers la droite de π/12. C’est la faute d’algèbre la plus courante avec les déphasages, et la forme à curseurs A*sin(B*(x - C)) + D existe précisément pour vous maintenir dans cette forme factorisée, sans risque d’erreur.',
        ],
      },
      {
        heading: 'Le cosinus suit les mêmes règles',
        body: [
          'Tout ce qui précède s’applique au cosinus : A*cos(B*(x − C)) + D a une amplitude |A|, une période 2π/|B|, un déphasage C, et une ligne médiane y = D. La seule différence est la forme de départ — le cosinus commence à son maximum tandis que le sinus commence à sa ligne médiane en montant.',
          'En fait, un déphasage transforme l’un en l’autre : cos(x) = sin(x + π/2). Si vos données commencent à un pic, prenez le cosinus ; si elles commencent à mi-montée, prenez le sinus — puis réglez A, B, C, D exactement de la même façon. Comparez votre onde transformée avec le sinus parent sin(x) en utilisant les expressions ci-dessous pour voir l’effet de chaque paramètre isolément.',
          'Vous pouvez aussi travailler à rebours : étant donné une onde tracée, mesurez les paramètres. La ligne médiane D est à mi-chemin entre le maximum et le minimum ; l’amplitude A est la distance de la ligne médiane à l’un ou l’autre extrême ; la période est la distance horizontale entre deux pics adjacents, donnant B = 2π/période ; et le déphasage est le décalage du premier pic par rapport à l’endroit où sin(x) atteint le sien. Utilisez les marqueurs min et max du panneau d’analyse pour lire les extrêmes précisément, et vous pouvez reconstruire toute la formule à partir de l’image.',
        ],
      },
    ],
    tryExpressions: ['A*sin(B*(x - C)) + D', 'sin(x)'],
    keyTakeaways: [
      'y = A*sin(B*(x − C)) + D place chaque caractéristique de l’onde sur son propre curseur : A amplitude, B fréquence, C déphasage, D décalage vertical.',
      'Amplitude = |A|, la moitié de la hauteur entre le pic et le creux ; période = 2π/|B|, la longueur d’un cycle complet.',
      'Un C positif décale l’onde vers la droite et un C négatif vers la gauche ; D déplace la ligne médiane à y = D, donc l’onde s’étend de D − |A| à D + |A|.',
      'Le cosinus suit des règles identiques — cos(x) = sin(x + π/2), donc un déphasage convertit l’un en l’autre.',
      'Lisez toute sinusoïde transformée dans l’ordre A, B, C, D pour esquisser amplitude, période, décalage et ligne médiane sans la calculatrice.',
    ],
    images: [
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-1.png',
        alt: 'L’onde transformée A*sin(B*(x - C)) + D tracée avec la fonction parente sin(x) pour comparaison',
        caption:
          'A*sin(B*(x - C)) + D à côté de sin(x). Glissez les curseurs A, B, C, D un à la fois pour isoler l’effet de l’amplitude, de la période, du déphasage et du décalage vertical.',
      },
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-2.png',
        alt: 'L’expression A*sin(B*(x - C)) + D tracée seule comme une onde sinusoïdale transformée',
        caption:
          'A*sin(B*(x - C)) + D seule. L’amplitude |A| règle la hauteur, 2π/|B| règle la période, C règle le déphasage, et D règle la ligne médiane.',
      },
    ],
    faqs: [
      {
        q: 'Quelle est la différence entre le déphasage et la période ?',
        a: 'La période (2π/|B|) est la longueur d’un cycle — elle dit à quel point l’onde est comprimée. Le déphasage (C) est l’endroit où l’onde commence — de combien elle glisse vers la gauche ou la droite. Changer B ne déplace jamais l’onde latéralement ; changer C ne change jamais sa largeur.',
      },
      {
        q: 'L’amplitude peut-elle être négative ?',
        a: 'Non — l’amplitude est définie comme |A|, une distance, elle est donc toujours non négative. Un A négatif retourne l’onde verticalement (2*sin(x) contre −2*sin(x) sont des images miroirs), mais les deux ont une amplitude de 2.',
      },
      {
        q: 'Pourquoi (x − C) décale-t-il le graphe vers la droite au lieu de la gauche ?',
        a: 'Parce que le décalage cherche l’endroit où l’onde retrouve la valeur qu’elle avait en 0. Pour que sin(x − π/4) égale sin(0), il faut x = π/4 — un point vers la droite. À l’intérieur des parenthèses, la direction horizontale semble toujours inversée.',
      },
    ],
    related: [
      '/fr/learn/line-of-best-fit/',
      '/fr/learn/function-transformations/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/cosine/',
      '/fr/examples/trigonometric-interference/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-systems-of-equations',
    reviewedOn: '2026-11-28',
    title: 'Comment résoudre un système d’équations sur une calculatrice graphique',
    description: 'Convertissez en forme pente-ordonnée à l’origine, tracez les deux droites et laissez les marqueurs d’intersection résoudre le système.',
    sections: [
      {
        heading: 'La réponse directe : tracez les deux, lisez l’intersection',
        body: [
          'Un système d’équations demande le point ou les points qui satisfont chaque équation à la fois — et sur un graphe, c’est exactement là où les courbes se croisent. Saisissez chaque équation résolue pour y comme sa propre expression cartésienne, puis ouvrez le panneau d’analyse et utilisez les marqueurs d’intersection : chaque marqueur est une solution du système.',
          'Par exemple, saisissez 2*x + 1 et -x + 4. Les droites se croisent en (1, 3), et le marqueur d’intersection le lit : x = 1, y = 3 satisfait les deux équations, puisque 2*1 + 1 = 3 et −1 + 4 = 3. Tracer transforme la corvée algébrique de la résolution simultanée en une question visuelle : où les graphes se rencontrent.',
        ],
      },
      {
        heading: 'D’abord, convertissez en forme pente-ordonnée à l’origine',
        body: [
          'La calculatrice trace des expressions y = , donc une équation sous forme standard comme 3*x + 2*y = 12 doit d’abord être réarrangée : soustrayez 3*x des deux côtés pour obtenir 2*y = -3*x + 12, puis divisez par 2 pour obtenir y = -1.5*x + 6. Saisissez cela. L’ensemble des solutions est inchangé — vous n’avez réécrit la même droite que sous une forme traçable.',
          'La forme pente-ordonnée à l’origine a un avantage : elle expose immédiatement la pente, ce qui vous dit dans lequel des trois cas vous êtes avant même de tracer. Même pente avec une ordonnée à l’origine différente signifie des droites parallèles et aucune solution. Même pente avec la même ordonnée à l’origine signifie deux fois la même droite et une infinité de solutions. Des pentes différentes signifient exactement un croisement et exactement une solution.',
          'Les fractions sont l’obstacle habituel dans la conversion. Prenez 2*x + 3*y = 7 : soustrayez 2*x pour obtenir 3*y = -2*x + 7, puis divisez chaque terme par 3 — y compris la constante — pour obtenir y = (-2/3)*x + 7/3. Oublier de diviser le terme constant est l’erreur classique, et elle produit une droite parallèle avec la mauvaise ordonnée à l’origine, ce qui fausse la solution sans qu’on s’en aperçoive. Convertissez lentement, puis laissez le graphe confirmer que la droite se trouve où vous l’attendez.',
        ],
      },
      {
        heading: 'Étape par étape dans la calculatrice',
        body: [
          'Ajoutez une expression cartésienne par équation — pour le système y = 2*x + 1 et y = -x + 4, cela fait deux expressions. Ajustez la fenêtre pour que le croisement soit visible ; ici la vue par défaut fonctionne, puisque les droites se croisent en (1, 3). Ouvrez ensuite le panneau d’analyse et sélectionnez l’outil d’intersection, qui place un marqueur à chaque point où deux graphes se rencontrent.',
          'Lisez les coordonnées du marqueur — ce sont votre solution. Vérifiez par substitution : 3 égale-t-il 2*1 + 1 ? Oui. 3 égale-t-il −1 + 4 ? Oui. Pour une seconde vérification, ouvrez le tableau de valeurs en x = 1 et confirmez que les deux expressions donnent 3. Deux vérifications indépendantes, une réponse.',
          'La même méthode s’applique aux courbes, où l’algèbre devient pénible : pour le système y = x^2 et y = 2*x + 1, saisissez les deux expressions et placez des marqueurs d’intersection à chaque croisement. Les marqueurs trouvent chaque solution — y compris celles pour lesquelles la formule quadratique vous ferait travailler — parce que l’outil fonctionne aussi bien sur les courbes que sur les droites.',
        ],
      },
      {
        heading: 'Les deux cas spéciaux : aucune solution et une infinité',
        body: [
          'Tracez 2*x + 1 et 2*x - 3 ensemble (les deux sont dans les expressions ci-dessous). Les droites restent parallèles indéfiniment — même pente 2, ordonnées à l’origine différentes — donc l’outil d’intersection ne trouve rien, à juste titre : un système de droites parallèles n’a pas de solution, parce qu’aucun point ne se trouve sur les deux droites.',
          'Le cas opposé : le système y = 2*x + 1 et 2*y = 4*x + 2. Divisez la seconde équation par 2 et elle devient y = 2*x + 1 — la droite identique. Chaque point de la droite satisfait les deux équations, il y a donc une infinité de solutions. Règle de base : si simplifier rend une équation identique à l’autre, arrêtez-vous — le système est dépendant, et aucune résolution supplémentaire n’est nécessaire.',
          'Les systèmes dépendants se cachent souvent derrière des équations d’apparence différente. La paire 3*x + 2*y = 12 et 6*x + 4*y = 24 ressemble à deux contraintes, mais la seconde est juste la première doublée — une droite déguisée. L’indice : chaque coefficient et la constante sont multipliés par le même facteur. Quand vous repérez cela, vous savez immédiatement qu’il y a une infinité de solutions sans rien tracer.',
        ],
      },
      {
        heading: 'Vérifier votre réponse de façon soigneuse',
        body: [
          'Un marqueur sur un graphe est convaincant, mais prenez l’habitude de vérifier algébriquement. Substituez les coordonnées dans chaque équation d’origine — pas les versions réarrangées — et confirmez que les deux côtés correspondent. Pour (1, 3) dans le système ci-dessus, les deux équations se vérifient exactement.',
          'Le tableau de valeurs donne une seconde voie de vérification : saisissez la valeur de x de la solution et confirmez que chaque expression du système donne le même y. Si les sorties ne correspondent pas, vous avez mal lu le marqueur ou mal tapé une expression — le tableau détecte les deux erreurs. Quand les trois vues (graphe, substitution, tableau) sont d’accord, la solution est certaine.',
          'Une dernière note sur les problèmes concrets : les systèmes se présentent généralement déguisés, avec x et y représentant des quantités comme des billets vendus ou des litres mélangés. Définissez d’abord vos variables, écrivez une équation par phrase du problème, et commencez seulement ensuite à convertir et à tracer. La calculatrice résout le système que vous lui donnez — s’assurer que c’est le bon système est la partie humaine.',
        ],
      },
    ],
    tryExpressions: ['2*x + 1', '-x + 4', '2*x - 3'],
    keyTakeaways: [
      'Les solutions d’un système sont les points d’intersection des graphes — saisissez chaque équation comme y = une expression et utilisez les marqueurs d’intersection du panneau d’analyse.',
      'Convertissez d’abord la forme standard en forme pente-ordonnée à l’origine (3*x + 2*y = 12 devient y = -1.5*x + 6) ; la pente révèle alors dans quel cas vous êtes.',
      'y = 2*x + 1 et y = -x + 4 se croisent en (1, 3) — un croisement signifie exactement une solution.',
      'Même pente avec une ordonnée à l’origine différente signifie des droites parallèles et aucune solution ; des droites identiques signifient une infinité de solutions.',
      'Vérifiez toujours : substituez les coordonnées dans les deux équations d’origine, ou comparez les deux sorties dans le tableau de valeurs.',
    ],
    images: [
      {
        src: '/images/learn/solve-systems-of-equations/graph-1.png',
        alt: 'Les droites y = 2*x + 1 et y = -x + 4 se croisant en (1, 3), avec y = 2*x - 3 parallèle à la première',
        caption:
          '2*x + 1, -x + 4, et 2*x - 3 tracées ensemble. Les deux premières se croisent en (1, 3) — la solution — tandis que 2*x - 3 reste parallèle à 2*x + 1 pour toujours : aucune solution.',
      },
      {
        src: '/images/learn/solve-systems-of-equations/graph-2.png',
        alt: 'La droite y = 2*x + 1 tracée seule',
        caption:
          '2*x + 1 seule : pente 2, ordonnée à l’origine 1. Chaque équation d’un système devient une telle droite avant que l’outil d’intersection ne trouve où elles se rencontrent.',
      },
    ],
    faqs: [
      {
        q: 'En quoi cela diffère-t-il de l’article sur la recherche d’intersections ?',
        a: 'L’article sur les intersections concerne l’outil lui-même ; cet article concerne le flux de travail algébrique — convertir la forme standard en forme pente-ordonnée à l’origine, reconnaître les cas parallèles et confondus, et vérifier les solutions. Utilisez les deux ensemble.',
      },
      {
        q: 'Puis-je résoudre des systèmes de trois équations ?',
        a: 'Graphiquement, oui, pour deux inconnues : tracez les trois droites et cherchez un seul point commun. Mais trois droites dans un plan se rencontrent rarement en un point — généralement il n’y a pas de solution exacte, et le graphe vous montre pourquoi instantanément.',
      },
      {
        q: 'L’outil d’intersection n’a rien trouvé — ai-je fait quelque chose de mal ?',
        a: 'Probablement pas : aucun marqueur signifie généralement aucune solution. Vérifiez les pentes — si les deux droites partagent une pente mais ont des ordonnées à l’origine différentes, elles sont parallèles et ne se rencontrent jamais. Si les équations se simplifient en la même droite, chaque point est alors une solution.',
      },
    ],
    related: [
      '/fr/learn/find-intersection-of-two-graphs/',
      '/fr/learn/amplitude-period-phase-shift/',
      '/fr/learn/solve-quadratic-equations/',
      '/fr/learn/graphing-inequalities/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-logarithmic-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer des fonctions logarithmiques sur une calculatrice graphique',
    description:
      'Tapez log(x) pour le logarithme naturel, log10(x) pour la base 10, et log(x)/log(2) pour toute autre base — ' +
      'avec l’asymptote verticale en x = 0 expliquée.',
    sections: [
      {
        heading: 'La réponse directe : tapez log(x)',
        body: [
          'Pour tracer le logarithme naturel, saisissez log(x) comme expression cartésienne. D’abord, une précision sur le nom : sur cette calculatrice, log signifie le logarithme naturel (base e) — la fonction que beaucoup de manuels écrivent ln. Si vous tapez ln(x), cela fonctionne aussi, parce que ln est un alias de log. Il n’y a pas de bouton de logarithme naturel séparé à chercher.',
          'La courbe monte abruptement juste à droite de l’axe des y, passe par (1, 0) — parce que log(1) = 0 dans chaque base — puis s’aplatit en montant : log(e) = 1, log(e^2) = 2, chaque unité de hauteur supplémentaire demandant un x de plus en plus grand, multiplié à chaque fois. Cet aplatissement progressif est la forme caractéristique de chaque logarithme.',
        ],
      },
      {
        heading: 'log, log10, et ln — lequel est lequel',
        body: [
          'Trois noms, deux fonctions sur cette calculatrice : log(x) et ln(x) sont tous deux le logarithme naturel (base e, environ 2.718), tandis que log10(x) est le logarithme décimal (base 10). Donc log10(100) = 2 et log10(1000) = 3 — le logarithme décimal compte les chiffres, ce qui explique pourquoi les scientifiques l’utilisent pour le pH, les décibels et les magnitudes de séismes.',
          'Ce nommage diffère de certains manuels et calculatrices où log signifie base 10 — une source classique de mauvaises réponses. Sur notre calculatrice, si vous voulez la base 10, vous devez taper log10 explicitement. En cas de doute, testez : log(e) devrait égaler 1, et log10(10) devrait égaler 1. Les deux sont vrais ici.',
          'La confusion est historique : sur les calculatrices de poche, le bouton LOG signifiait traditionnellement base 10 tandis que LN signifiait base e, mais en mathématiques supérieures, log seul signifie presque toujours le logarithme naturel. Notre calculatrice suit la convention mathématique. Si vous travaillez à partir d’un manuel qui utilise log pour la base 10, traduisez chacun de ses exemples log(x) en log10(x) ici — un changement d’un mot qui évite toute une catégorie de mauvaises réponses.',
        ],
      },
      {
        heading: 'Toute autre base par changement de base',
        body: [
          'Il n’y a pas de bouton log2, et aucun n’est nécessaire : la formule de changement de base dit que log_b(x) = log(x)/log(b) pour toute base b. Pour tracer le log en base 2, saisissez log(x)/log(2). Pour tracer le log en base 5, saisissez log(x)/log(5). La formule fonctionne avec notre log parce que n’importe quel logarithme peut servir de base commune dans la fraction.',
          'Vérifiez-le : log(8)/log(2) = 3, puisque 2^3 = 8. Sur le graphe, log(x)/log(2) passe par (2, 1), (4, 2), et (8, 3) — chaque doublement de x ajoute exactement 1, ce qui est précisément ce que signifie la base 2. Essayez les trois expressions ci-dessous ensemble pour voir comment la base contrôle la raideur.',
          'Vérifiez la formule numériquement avant de lui faire confiance : ouvrez le tableau de valeurs de log(x)/log(2) en x = 2, 4, 8 et confirmez les sorties 1, 2, 3. Cette vérification de deux secondes détecte l’erreur classique d’écrire log(2)/log(x) — la fraction à l’envers — qui donnerait des inverses au lieu de logarithmes.',
        ],
      },
      {
        heading: 'Le domaine et l’asymptote en x = 0',
        body: [
          'Les logarithmes sont définis seulement pour x positif — aucune puissance de e ou de 10 ne peut produire zéro ou un nombre négatif, donc log(x) n’accepte aucun x ≤ 0. Quand x s’approche de 0 par la droite, log(x) plonge vers l’infini négatif : l’axe des y (x = 0) est une asymptote verticale, et la courbe s’en rapproche de plus en plus sans jamais la toucher.',
          'Cela fait des logarithmes le complément idéal de l’article sur les asymptotes : zoomez près de x = 0 et regardez le tableau de valeurs donner −2.3, −4.6, −6.9 en x = 0.1, 0.01, 0.001 — descendant par paliers égaux quand x diminue d’un facteur dix. Comparez avec 1/x, dont l’asymptote à droite monte vers l’infini positif ; log(x), lui, plonge vers l’infini négatif.',
          'Il y a une subtilité qui vaut la peine d’être remarquée : près de l’asymptote, le logarithme plonge lentement comparé à 1/x. En x = 0.001, 1/x a déjà atteint 1000 tandis que log(x) se trouve à seulement −6.9. Le logarithme diverge toujours, mais lentement — c’est la fonction non bornée à croissance la plus lente que vous rencontrerez, et c’est d’ailleurs pourquoi les échelles logarithmiques peuvent compresser d’énormes plages sur un seul axe lisible.',
        ],
      },
      {
        heading: 'Comparer les bases et rencontrer l’inverse',
        body: [
          'Tracez log(x), log10(x), et log(x)/log(2) ensemble : les trois passent par (1, 0) et partagent l’asymptote x = 0, mais plus la base est grande, plus la montée est plate — la base 10 monte le plus lentement parce que chaque unité de y exige un x décuplé. Pour une base entre 0 et 1, le graphe se retourne : log(x)/log(0.5) décroît, parce que log(0.5) est négatif.',
          'Ce cas décroissant mérite une image concrète : log(x)/log(0.5) passe par (1, 0) comme les autres, mais en x = 2 il donne −1 et en x = 4 il donne −2 — chaque doublement de x soustrait 1 au lieu d’ajouter. La courbe est l’image miroir de log(x)/log(2) par rapport à l’axe des x, ce qui est logique : log(0.5) = −log(2), donc diviser par lui retourne chaque signe. Les bases inférieures à 1 sont rares en pratique, mais reconnaître ce retournement aide à voir la formule de changement de base comme une seule idée cohérente.',
          'Enfin, notez que log et exp sont des fonctions inverses — exp(log(x)) = x pour x > 0 — et leurs graphes se reflètent l’un l’autre par rapport à la droite y = x. Les tracer ensemble est la façon la plus claire de voir ce qu’est vraiment une fonction inverse. Les logarithmes croissent plus lentement que n’importe quelle puissance de x, ce qui explique pourquoi les échelles logarithmiques permettent de représenter des quantités qui s’étendent sur de nombreux ordres de grandeur.',
        ],
      },
    ],
    tryExpressions: ['log(x)', 'log10(x)', 'log(x)/log(2)'],
    keyTakeaways: [
      'Sur cette calculatrice, log(x) est le logarithme naturel (ln(x) est un alias) ; log10(x) est la base 10 — ne supposez jamais que log signifie base 10.',
      'Toute base fonctionne par changement de base : log_b(x) = log(x)/log(b), donc le log en base 2 est log(x)/log(2).',
      'Chaque logarithme passe par (1, 0), est défini seulement pour x > 0, et a une asymptote verticale en x = 0.',
      'Les bases plus grandes montent plus lentement ; les bases entre 0 et 1 font décroître le graphe au lieu de croître.',
      'log et exp sont des fonctions inverses : exp(log(x)) = x, et leurs graphes se reflètent par rapport à la droite y = x.',
    ],
    images: [
      {
        src: '/images/learn/graph-logarithmic-functions/graph-1.png',
        alt: 'Les courbes log(x), log10(x), et log(x)/log(2) ensemble, passant toutes par (1, 0) avec une asymptote verticale en x = 0',
        caption:
          'log(x), log10(x), et log(x)/log(2) tracés ensemble. Les trois passent par (1, 0) et partagent l’asymptote x = 0 ; les bases plus grandes montent plus lentement.',
      },
      {
        src: '/images/learn/graph-logarithmic-functions/graph-2.png',
        alt: 'Le logarithme naturel log(x) tracé seul, montant abruptement près de x = 0 et s’aplatissant quand x grandit',
        caption:
          'log(x) seul — le logarithme naturel. Remarquez la montée abrupte juste à droite de l’axe des y, le point (1, 0), et l’aplatissement progressif quand x grandit.',
      },
    ],
    faqs: [
      {
        q: 'log(x) est-il le logarithme naturel ou la base 10 sur cette calculatrice ?',
        a: 'Le logarithme naturel (base e). Le nom ln(x) fonctionne comme un alias de la même fonction. Pour la base 10, tapez log10(x) explicitement — contrairement à certains manuels, notre log ne signifie jamais base 10.',
      },
      {
        q: 'Comment tracer le log en base 2 (ou toute autre base) ?',
        a: 'Utilisez la formule de changement de base : log_b(x) = log(x)/log(b). Pour la base 2, saisissez log(x)/log(2) ; il passe par (2, 1), (4, 2), et (8, 3), puisque chaque doublement de x ajoute exactement 1.',
      },
      {
        q: 'Pourquoi le graphe s’arrête-t-il à l’axe des y ?',
        a: 'Le logarithme est défini seulement pour x > 0 — aucune puissance de la base ne peut produire zéro ou un nombre négatif. L’axe des y est une asymptote verticale : la courbe plonge vers l’infini négatif quand x s’approche de 0 par la droite.',
      },
    ],
    related: [
      '/fr/learn/solve-systems-of-equations/',
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/graph-inverse-functions/',
      '/fr/math-functions/natural-logarithm/',
      '/fr/math-functions/exponential/',
      '/fr/examples/logistic-growth/',
      '/fr/graphing-calculator/',
    ],
  },
  {
    slug: 'reciprocal-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer sécante, cosécante et cotangente sur une calculatrice graphique',
    description:
      'Tracez sécante, cosécante et cotangente en tapant 1/cos(x), 1/sin(x) et cos(x)/sin(x) — avec asymptotes, ' +
      'intervalles et conseils de dépannage.',
    sections: [
      {
        heading: 'La réponse directe : tapez l’inverse',
        body: [
          'Il n’y a pas de boutons sec, csc, ou cot sur cette calculatrice — et vous n’en avez pas besoin. La sécante est l’inverse du cosinus, la cosécante l’inverse du sinus, et la cotangente l’inverse de la tangente. Tapez donc directement l’inverse dans une case y = : 1/cos(x) pour la sécante, 1/sin(x) pour la cosécante, et cos(x)/sin(x) pour la cotangente. La calculatrice accepte les trois telles quelles, et comme toutes les fonctions trigonométriques ici, elles prennent leur entrée en radians.',
          'Dès que vous appuyez sur entrée, vous verrez la forme caractéristique des fonctions trigonométriques inverses : des branches répétées en forme de U séparées par des écarts. Ces écarts ne sont pas un bogue — ce sont des asymptotes verticales aux points exacts où le dénominateur égale zéro, et c’est elles qui font toute l’histoire de ces graphes. Tout ce qui suit concerne leur lecture correcte.',
        ],
      },
      {
        heading: 'Là où le graphe se brise : asymptotes aux zéros',
        body: [
          'Un inverse explose partout où son dénominateur est nul. Pour y = 1/cos(x), c’est partout où cos(x) = 0, à savoir x = π/2 + kπ (…, −π/2, π/2, 3π/2, …). Pour y = 1/sin(x) et y = cos(x)/sin(x), c’est partout où sin(x) = 0, à savoir x = kπ (…, −π, 0, π, …). Mémorisez ces deux ensembles de zéros et vous pouvez prédire chaque rupture des trois graphes avant même de les tracer.',
          'Sur l’intervalle [0, 2π], c’est concret : la sécante se brise en π/2 et 3π/2, tandis que la cosécante et la cotangente se brisent en 0, π, et 2π. Réglez votre fenêtre pour couvrir −2π à 2π et vous verrez deux périodes complètes de sécante et de cosécante disposées avec leurs asymptotes régulièrement espacées — la meilleure vue d’ensemble pour apprendre ces formes.',
          'La cotangente a une caractéristique de plus : ses zéros. Puisque cot(x) = cos(x)/sin(x), elle égale zéro partout où cos(x) = 0 — en x = π/2 + kπ, exactement là où la sécante a ses asymptotes. Tracez tan(x) à côté de cos(x)/sin(x) et regardez comment leurs zéros s’entrelacent : tan(x) croise zéro en x = kπ, exactement là où la cotangente explose, tandis que la cotangente croise zéro en x = π/2 + kπ, exactement là où la tangente explose — les zéros de chaque fonction sont les asymptotes de l’autre.',
        ],
      },
      {
        heading: 'Lire les branches : intervalles et courbe parente',
        body: [
          'Comparez chaque inverse avec son parent et la forme s’explique d’elle-même. Là où cos(x) = ±1, sec(x) = ±1 ; là où cos(x) diminue vers zéro, |sec(x)| croît sans borne. Cela confine les branches de la sécante et de la cosécante hors de la bande entre −1 et 1 — leur intervalle est (−∞, −1] ∪ [1, ∞), vous ne verrez donc jamais une branche croiser l’axe des x. La cotangente n’a pas une telle restriction : elle passe par zéro à chaque x = π/2 + kπ et son intervalle est tous les réels.',
          'Le signe suit aussi le parent : la sécante est positive exactement là où le cosinus est positif, donc ses U ouverts vers le haut se trouvent au-dessus des bosses du cosinus et ses U tournés vers le bas s’ouvrent sous les creux du cosinus. Tracez sin(x) avec 1/sin(x) et regardez le mécanisme directement — chaque U de la cosécante épouse une bosse de l’onde sinusoïdale, la touchant exactement là où sin(x) = ±1 et s’envolant vers les asymptotes là où sin(x) = 0.',
          'Les périodes restent les mêmes : la sécante et la cosécante se répètent tous les 2π, la cotangente tous les π. Si une branche semble étirée ou comprimée, vérifiez que vous n’avez pas confondu la période plus courte de la cotangente avec les deux autres.',
        ],
      },
      {
        heading: 'Essayez : vérifiez avec le tableau de valeurs',
        body: [
          'Ne croyez pas l’image sur parole — vérifiez quelques points exacts. Ouvrez le tableau de valeurs pour y = 1/cos(x) : en x = 0 vous obtenez 1, et en x = π/3 vous obtenez exactement 2, puisque cos(π/3) = 1/2. Pour y = cos(x)/sin(x), échantillonnez près de x = π/2 et regardez les valeurs tendre vers zéro, confirmant le zéro que vous avez prédit à partir de l’algèbre.',
          'Le tableau est aussi le moyen le plus rapide de confirmer une asymptote. Échantillonnez y = 1/cos(x) juste à gauche et juste à droite de x = π/2 : les valeurs explosent dans des directions opposées, ce qui est exactement ce que signifie une asymptote verticale. Zoomez ensuite près de cette asymptote sur le graphe — de loin, on dirait que la courbe touche l’écart, mais de près, on voit qu’elle ne le fait jamais.',
        ],
      },
      {
        heading: 'Dépannage : quand le graphe semble faux',
        body: [
          'La surprise la plus courante est un segment presque vertical qui semble relier deux branches à travers une asymptote. Ce segment est un artefact de dessin : entre deux points échantillonnés de part et d’autre de l’asymptote, l’écran joint les points à travers l’écart. Cela ne signifie pas que la fonction y est définie — zoomez et la rupture devient visible. Si tout l’écran ressemble à un enchevêtrement de lignes raides, vous regardez simplement trop de périodes à la fois ; réduisez l’intervalle en x.',
          'Un graphe complètement vide signifie généralement une faute de frappe (cos sans le (x), par exemple) ou une fenêtre ne contenant aucune période de la fonction. Et souvenez-vous que la calculatrice fonctionne en radians : les asymptotes se trouvent à des multiples de π/2, pas à 90°, donc 1/cos(90) est un nombre fini parfaitement ordinaire, pas une explosion. Gardez la fenêtre en multiples de π et les asymptotes tomberont où vous les attendez.',
        ],
      },
    ],
    tryExpressions: ['1/cos(x)', '1/sin(x)', 'cos(x)/sin(x)'],
    keyTakeaways: [
      'Tapez 1/cos(x), 1/sin(x) et cos(x)/sin(x) — il n’y a pas de fonctions sec, csc ou cot intégrées.',
      'Chaque écart est une asymptote verticale à un zéro du dénominateur : x = π/2 + kπ pour la sécante, x = kπ pour la cosécante et la cotangente.',
      'La sécante et la cosécante n’entrent jamais dans (−1, 1) ; la cotangente croise zéro partout où cos(x) = 0 et couvre tous les réels.',
      'Les segments de liaison presque verticaux à travers un écart sont des artefacts d’échantillonnage — zoomez pour voir la vraie rupture.',
      'Les fonctions trigonométriques prennent des radians, donc les asymptotes tombent sur des multiples de π/2 ; une fenêtre de −2π à 2π montre deux périodes complètes.',
    ],
    images: [
      {
        src: '/images/learn/reciprocal-trig-functions/graph-1.png',
        alt: 'Graphes de y = 1/cos(x), y = 1/sin(x) et y = cos(x)/sin(x) tracés ensemble, avec des branches en forme de U séparées par des asymptotes verticales.',
        caption:
          'Sécante (1/cos(x)), cosécante (1/sin(x)) et cotangente (cos(x)/sin(x)) tracées ensemble. Chaque branche se brise à une asymptote verticale partout où le dénominateur égale zéro.',
      },
      {
        src: '/images/learn/reciprocal-trig-functions/graph-2.png',
        alt: 'Graphe de y = 1/cos(x) seul, montrant des branches de sécante répétées en forme de U avec des asymptotes verticales à des multiples de pi/2.',
        caption:
          'y = 1/cos(x) seul : la courbe sécante. Chaque branche en forme de U épouse l’onde cosinus là où |cos(x)| est proche de 1 et file vers les asymptotes là où cos(x) = 0.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi mon graphe de sécante a-t-il des écarts ?',
        a: 'Ces écarts sont normaux, ils font partie du graphe. La sécante est indéfinie partout où cos(x) = 0 — en x = π/2 + kπ — donc la calculatrice ne dessine rien là, et c’est normal. Les écarts sont des asymptotes verticales, pas des données manquantes.',
      },
      {
        q: 'Puis-je taper 1/tan(x) pour la cotangente au lieu de cos(x)/sin(x) ?',
        a: 'Oui. Les deux expressions sont égales partout où les deux sont définies, donc leurs graphes coïncident. Écrire cos(x)/sin(x) garde simplement tout en sinus et cosinus, ce qui rend les zéros et les asymptotes plus faciles à lire.',
      },
      {
        q: 'Mon graphe de cosécante montre des lignes raides joignant les branches — est-ce correct ?',
        a: 'Non — c’est un artefact d’échantillonnage. Entre deux points tracés de part et d’autre d’une asymptote, l’écran joint les points à travers l’écart. Zoomez sur l’asymptote et vous verrez que les branches se brisent vraiment.',
      },
    ],
    related: [
      '/fr/math-functions/cosine/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/tangent/',
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/amplitude-period-phase-shift/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/examples/trigonometric-interference/',
    ],
  },
  {
    slug: 'window-and-zoom-settings',
    reviewedOn: '2026-11-28',
    title: 'Fenêtre et réglages de zoom de la calculatrice graphique : guide pratique',
    description: 'Maîtrisez la fenêtre de la calculatrice graphique : zoomez sur les racines, dézoomez pour le comportement final et corrigez les artefacts.',
    sections: [
      {
        heading: 'La réponse directe : la fenêtre est un rectangle',
        body: [
          'Tout ce qui est à l’écran est un rectangle du plan x–y, défini par quatre nombres : le x minimum et maximum, et le y minimum et maximum. Si un graphe semble faux — vide, plat, ou coupé — la fenêtre est le premier suspect, pas l’expression. Ouvrez les réglages de fenêtre et pensez à ces quatre nombres comme au choix de la portion du plan infini que vous regardez.',
          'Deux habitudes couvrent la plupart des situations : dézoomez quand vous voulez la vue d’ensemble (comportement final, forme complète d’une courbe), et zoomez quand vous voulez des détails (une racine, un point de retournement, ce qui se passe près d’une asymptote). Une commande d’ajustement automatique — souvent appelée ZoomFit — redimensionne la fenêtre pour encadrer tout ce que vous avez tracé, et c’est le moyen le plus rapide de retrouver vos repères quand vous êtes perdu.',
          'Une illusion de fenêtre classique : tracez y = 0.001*x^2 dans la fenêtre par défaut et cela ressemble à l’axe des x lui-même — une ligne plate. L’expression n’a rien de faux ; la parabole est juste si peu profonde que sa courbe est invisible à cette échelle. Dézoomez et la vraie forme en U apparaît. Chaque fois qu’un graphe semble suspectement simple, suspectez la fenêtre avant de suspecter les mathématiques.',
        ],
      },
      {
        heading: 'Dézoomer : voir la vue d’ensemble',
        body: [
          'Prenez y = x^2. Dans la fenêtre par défaut, vous voyez un fond de bol peu profond avec les bras qui sortent par le haut de l’écran — ce qui est correct, puisque les deux extrémités montent vers l’infini, mais vous ne pouvez pas voir la forme. Dézoomez et le U complet émerge : symétrique, se raidissant quand |x| grandit, exactement le comportement final que l’algèbre prédit.',
          'Utilisez le même mouvement chaque fois qu’un graphe ressemble à un mur vertical droit — vous voyez probablement un morceau raide d’une courbe dont les parties intéressantes se trouvent loin hors du cadre. Dézoomez (ou ajustez automatiquement) d’abord, orientez-vous, puis zoomez de nouveau sur la région qui vous intéresse.',
          'Une mise en garde honnête sur l’ajustement automatique : il encadre tout ce qui est visible, donc une fonction avec des asymptotes verticales peut faire exploser l’intervalle en y jusqu’à des valeurs énormes et écraser le reste du graphe à plat. Si l’ajustement automatique aplatit tout, réduisez manuellement l’intervalle en y autour des caractéristiques que vous voulez vraiment étudier.',
        ],
      },
      {
        heading: 'Zoomer : inspecter les détails',
        body: [
          'Zoomer est la façon de répondre aux questions « où exactement ? ». Centrez la vue sur une racine suspectée et réduisez les intervalles : le croisement devient plus net, et vous pouvez lire le zéro bien plus précisément que depuis la vue par défaut. Il en va de même pour le sommet d’une parabole ou le comportement d’une courbe près d’une asymptote — les détails se lisent dans de petites fenêtres.',
          'Un flux de travail utile : zoomez jusqu’à ce que l’élément remplisse l’écran, placez un marqueur de racine ou d’extrémum depuis le panneau d’analyse, puis dézoomez pour confirmer que le marqueur se trouve bien là où la vue d’ensemble le place. Les deux vues se vérifient mutuellement, et le marqueur vous donne un nombre que l’image seule ne peut pas donner.',
        ],
      },
      {
        heading: 'Corriger la distorsion : pourquoi votre cercle ressemble à un ovale',
        body: [
          'Si un cercle ressort comme un ovale, rien n’est cassé — vos échelles en x et en y diffèrent simplement. Un cercle unité dessiné sur une fenêtre où l’axe des x couvre deux fois l’intervalle de l’axe des y s’étirera toujours horizontalement, parce qu’une unité en x et une unité en y occupent des nombres de pixels différents.',
          'La correction est un rapport d’aspect carré : choisissez des intervalles pour qu’une unité ait la même longueur sur les deux axes. Tracez un cercle — par exemple le cercle paramétrique x = cos(t), y = sin(t) — et ajustez la fenêtre jusqu’à ce qu’il semble rond. C’est votre vue carrée calibrée, et chaque angle et chaque pente que vous lirez ensuite seront fidèles.',
          'Cela compte au-delà des cercles : sur une fenêtre étirée, les droites perpendiculaires ne semblent pas perpendiculaires et une pente de 45° ne ressemble pas à 45°. Chaque fois qu’une question géométrique dépend de la forme — tangence, mesures d’angles, symétrie — vérifiez d’abord le rapport d’aspect.',
        ],
      },
      {
        heading: 'Quand le graphe ment : artefacts d’échantillonnage',
        body: [
          'La calculatrice dessine les courbes en évaluant l’expression à des points discrets et en joignant les points. Cela fonctionne magnifiquement jusqu’à ce que la fonction oscille plus vite que l’échantillonnage ne peut suivre. Essayez y = sin(100*x) : sa période est π/50, environ 0.063, donc une fenêtre couvrant −10 à 10 contient plus de 300 ondes complètes — bien plus que l’écran ne peut en dessiner une par une. Le résultat ressemble à du bruit dentelé ou à une bande solide, et ce n’est pas le vrai graphe.',
          'La correction est de réduire la fenêtre jusqu’à ce que quelques périodes remplissent l’écran — alors la vague sinusoïdale nette apparaît. Règle de base : si un graphe trigonométrique semble bruyant ou montre des bandes de type moiré, la fenêtre est trop large pour sa fréquence. En cas de doute, vérifiez le tableau de valeurs : les nombres exacts ne souffrent jamais d’artefacts d’échantillonnage, donc le tableau vous dit à quoi le graphe devrait ressembler.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(100*x)'],
    keyTakeaways: [
      'La fenêtre est quatre nombres — xMin, xMax, yMin, yMax — choisissant quel rectangle du plan vous voyez.',
      'Dézoomez pour le comportement final et la forme complète ; zoomez pour les racines, les sommets et le comportement près des asymptotes.',
      'Une commande d’ajustement automatique (de type ZoomFit) encadre chaque graphe à la fois — le moyen le plus rapide de retrouver vos repères quand vous êtes perdu.',
      'Les cercles qui ressemblent à des ovales signifient des échelles en x et en y inégales ; réglez un rapport d’aspect carré pour les corriger.',
      'Les graphes bruyants à haute fréquence sont des artefacts d’échantillonnage — réduisez la fenêtre et vérifiez avec le tableau de valeurs.',
    ],
    images: [
      {
        src: '/images/learn/window-and-zoom-settings/graph-1.png',
        alt: 'La parabole y = x^2 et la courbe y = sin(100*x) montrées dans la fenêtre par défaut de la calculatrice.',
        caption:
          'La parabole y = x^2 (avec y = sin(100*x) à côté) dans la fenêtre par défaut. La vue par défaut ne montre que le bas de la parabole — son comportement final se trouve hors du cadre.',
      },
      {
        src: '/images/learn/window-and-zoom-settings/graph-2.png',
        alt: 'Les mêmes graphes dézoomés, révélant la forme en U complète de la parabole y = x^2.',
        caption:
          'La même parabole dézoomée, révélant sa forme en U complète. Dézoomer expose le comportement final ; zoomer sert aux racines et aux points de retournement.',
      },
    ],
    faqs: [
      {
        q: 'Mon graphe est complètement vide. Que dois-je vérifier d’abord ?',
        a: 'La fenêtre. Dézoomez ou lancez l’ajustement automatique pour vous assurer que la partie intéressante du graphe ne se trouve pas hors du rectangle visible. Si c’est toujours vide, vérifiez l’expression pour les fautes de frappe et vérifiez le domaine — par exemple, asin(x) ne dessine rien au-delà de |x| > 1.',
      },
      {
        q: 'Comment faire en sorte qu’un cercle semble rond au lieu d’étiré ?',
        a: 'Donnez à x et y la même échelle — un rapport d’aspect carré. Quand une unité en x et une unité en y occupent le même nombre de pixels, les cercles se dessinent comme des cercles et les pentes se lisent fidèlement.',
      },
      {
        q: 'Pourquoi y = sin(100*x) ressemble-t-il à du bruit aléatoire ?',
        a: 'Sa période est π/50 ≈ 0.063, donc une fenêtre large entasse des centaines d’ondes sur l’écran et l’échantillonneur ne peut pas les résoudre. Réduisez l’intervalle en x jusqu’à ce que quelques périodes remplissent l’écran et la vraie onde sinusoïdale apparaît.',
      },
    ],
    related: [
      '/fr/learn/getting-started-graphing-calculator/',
      '/fr/learn/find-roots-and-zeros/',
      '/fr/learn/end-behavior-of-polynomial-graphs/',
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/learn/how-to-use-the-table-of-values/',
      '/fr/learn/holes-in-rational-functions/',
      '/fr/learn/reciprocal-trig-functions/',
    ],
  },
  {
    slug: 'find-vertex-of-parabola',
    reviewedOn: '2026-11-28',
    title: 'Comment trouver le sommet d’une parabole sur une calculatrice graphique',
    description: 'Trouvez le sommet d’une parabole : lisez-le à partir de la forme canonique, calculez x = -b/2a ou marquez-le avec l’outil d’extrémum.',
    sections: [
      {
        heading: 'La réponse directe : le sommet est le point de retournement',
        body: [
          'Tapez la parabole — disons x^2 - 4*x + 3 — dans une case y =, et cherchez le seul point où la courbe fait demi-tour. Ce point de retournement est le sommet : le point le plus bas si la parabole s’ouvre vers le haut, le plus haut si elle s’ouvre vers le bas. Pour x^2 − 4x + 3, il se trouve en (2, −1), et vous pouvez le lire directement sur le graphe.',
          'Le lire sur le graphe est rapide mais approximatif — l’image vous donne l’emplacement, pas des coordonnées exactes. Cet article vous donne deux méthodes exactes, la forme canonique et la formule −b/2a, plus une astuce de curseur qui fait bouger visiblement le sommet, pour ne jamais avoir à deviner.',
        ],
      },
      {
        heading: 'La forme canonique vous donne directement le sommet',
        body: [
          'Une parabole écrite sous la forme y = a(x − h)² + k a son sommet en (h, k) — aucun calcul nécessaire. Dans y = -(x - 1)^2 + 4, le sommet est (1, 4) : le terme au carré n’est jamais positif, donc toute l’expression est la plus grande exactement quand le carré est nul, en x = 1. Le signe de a vous dit de quel type de sommet il s’agit : a > 0 s’ouvre vers le haut (le sommet est un minimum), a < 0 s’ouvre vers le bas (un maximum).',
          'Vous pouvez convertir n’importe quelle quadratique sous forme standard en complétant le carré. Pour x^2 − 4x + 3 : prenez la moitié de −4, mettez-la au carré pour obtenir 4, et réécrivez comme (x² − 4x + 4) − 1 = (x − 2)² − 1. Voilà le sommet à nouveau en (2, −1). Les deux formes décrivent la même courbe — la forme canonique met simplement la réponse en évidence.',
        ],
      },
      {
        heading: 'À partir de la forme standard : x = −b/2a',
        body: [
          'Pour y = ax² + bx + c, l’abscisse du sommet est toujours x = −b/2a, et l’axe de symétrie est la droite verticale qui passe par lui. Prenez x^2 + 2*x - 3 : ici a = 1 et b = 2, donc x = −2/2 = −1. Substituez en retour — f(−1) = 1 − 2 − 3 = −4 — et le sommet est (−1, −4). Deux étapes, aucun traçage nécessaire.',
          'Confirmez-le dans la calculatrice avec l’évaluation en un point : évaluez votre expression en x = −b/2a et vérifiez que la valeur de y correspond à votre calcul à la main. C’est un contrôle de cohérence de dix secondes qui détecte les erreurs de signe dans la formule, qui sont l’erreur classique ici.',
          'L’axe de symétrie mérite aussi qu’on le visualise : la parabole est une image miroir par rapport à la droite verticale x = −b/2a, donc f(−b/2a + d) = f(−b/2a − d) pour tout d. Vous pouvez dessiner cet axe comme une expression paramétrique (par exemple x = −1, y = t) et le regarder diviser la courbe en moitiés miroirs.',
        ],
      },
      {
        heading: 'Regardez-le bouger : variables curseur',
        body: [
          'Tapez a*(x - h)^2 + k dans une case y =. Les lettres a, h et k sont des identifiants libres, donc la calculatrice transforme chacune en un curseur que vous pouvez glisser. Tirez h vers la gauche et la droite et le sommet glisse horizontalement ; tirez k et il glisse verticalement ; glissez a à travers zéro et regardez la parabole se retourner d’un minimum à un maximum — le sommet passant du bas de la courbe au haut quand a change de signe.',
          'C’est le moyen le plus rapide de développer l’intuition des transformations : le sommet de a(x − h)² + k est toujours (h, k), et les curseurs le prouvent en direct. À titre de vérification, réglez a = 1, h = 2, k = −1 et confirmez que la courbe devient x^2 − 4x + 3 — développer (x − 2)² − 1 donne exactement cela.',
        ],
      },
      {
        heading: 'Confirmez avec le marqueur d’extrémum',
        body: [
          'Le sommet d’une parabole est aussi son seul extrémum local — et son extrémum global, puisque les deux branches partent vers l’infini. Les marqueurs min/max locaux du panneau d’analyse trouvent donc directement le sommet : placez un marqueur de minimum sur x^2 - 4*x + 3 et il se place sur (2, −1). Pour les paraboles ouvertes vers le haut, utilisez le marqueur de minimum ; pour celles ouvertes vers le bas, le marqueur de maximum.',
          'Traitez le marqueur comme une confirmation numérique et les formules comme la réponse exacte : le marqueur calcule à partir du graphe échantillonné, tandis que −b/2a et la forme canonique sont de l’algèbre exacte. À noter : le flux de travail général min/max couvre les extrémums des courbes plus compliquées, mais pour les paraboles, les méthodes de sommet ci-dessus sont plus courtes et exactes.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4*x + 3', 'x^2 + 2*x - 3', '-(x - 1)^2 + 4'],
    keyTakeaways: [
      'Le sommet est le point de retournement de la parabole : un minimum si a > 0, un maximum si a < 0.',
      'Sous forme canonique a(x − h)² + k, le sommet est (h, k) — lisez-le directement.',
      'Sous forme standard ax² + bx + c, le sommet se trouve en x = −b/2a sur l’axe de symétrie.',
      'Tapez a*(x - h)^2 + k pour obtenir des curseurs déplaçables qui déplacent le sommet en direct.',
      'Le marqueur min/max du panneau d’analyse se place exactement sur le sommet — l’extrémum d’une parabole est global.',
    ],
    images: [
      {
        src: '/images/learn/find-vertex-of-parabola/graph-1.png',
        alt: 'Trois paraboles y = x^2 - 4x + 3, y = x^2 + 2x - 3 et y = -(x-1)^2 + 4 tracées ensemble, chacune avec son sommet visible.',
        caption:
          'Trois paraboles tracées ensemble. Les deux premières s’ouvrent vers le haut avec des sommets en bas — (2, −1) et (−1, −4) — tandis que la troisième s’ouvre vers le bas avec son sommet en haut, (1, 4).',
      },
      {
        src: '/images/learn/find-vertex-of-parabola/graph-2.png',
        alt: 'La parabole y = x^2 - 4x + 3 seule, s’ouvrant vers le haut avec son sommet en (2, -1).',
        caption:
          'y = x^2 − 4x + 3 seule. Le sommet (2, −1) est le point le plus bas de la courbe, situé sur l’axe de symétrie x = 2.',
      },
    ],
    faqs: [
      {
        q: 'Le sommet est-il la même chose que le minimum ou le maximum local ?',
        a: 'Pour une parabole, oui. Son seul point de retournement est le sommet, et parce que les deux branches partent vers l’infini, c’est aussi le minimum global (a > 0) ou le maximum global (a < 0). C’est pourquoi le marqueur d’extrémum le trouve.',
      },
      {
        q: 'Ma quadratique est sous forme factorisée, comme (x - 1)*(x - 5). Où est le sommet ?',
        a: 'Utilisez la symétrie : les racines sont 1 et 5, donc l’abscisse du sommet est leur point médian, 3. Puis f(3) = (2)*(−2) = −4, donnant le sommet (3, −4).',
      },
      {
        q: '−b/2a fonctionne-t-il pour chaque quadratique ?',
        a: 'Oui — pour tout y = ax² + bx + c avec a ≠ 0. Mais si l’équation est déjà sous forme canonique a(x − h)² + k, sautez la formule et lisez (h, k) directement.',
      },
    ],
    related: [
      '/fr/math-functions/quadratic/',
      '/fr/learn/solve-quadratic-equations/',
      '/fr/learn/find-local-minimum-and-maximum/',
      '/fr/learn/function-transformations/',
      '/fr/learn/evaluate-functions-at-a-point/',
      '/fr/learn/window-and-zoom-settings/',
      '/fr/examples/projectile-motion/',
    ],
  },
  {
    slug: 'graph-inverse-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer les fonctions trigonométriques inverses (arcsin, arccos, arctan)',
    description:
      'Tracez arcsin, arccos et arctan avec asin(x), acos(x) et atan(x) : intervalles principaux, radians contre ' +
      'degrés, et pièges de domaine.',
    sections: [
      {
        heading: 'La réponse directe : tapez asin, acos, atan',
        body: [
          'Tapez asin(x) pour l’arc sinus, acos(x) pour l’arc cosinus, et atan(x) pour l’arc tangente. Les noms plus longs arcsin, arccos et arctan fonctionnent aussi — ce sont des alias des mêmes fonctions. Ce que vous obtenez, ce sont trois courbes courtes et discrètes près de l’origine, et c’est correct : chaque fonction trigonométrique inverse renvoie exactement un angle par entrée, donc son graphe est une seule branche.',
          'Une chose à régler immédiatement : la calculatrice fonctionne en radians. Les sorties sont des angles mesurés en radians, donc asin(1) = π/2 ≈ 1.5708, pas 90. Si votre classe travaille en degrés, la conversion est une multiplication — couverte ci-dessous.',
        ],
      },
      {
        heading: 'Ce que vous verrez : trois courtes courbes',
        body: [
          'y = asin(x) est une courbe en S passant par l’origine, allant de (−1, −π/2) jusqu’à (1, π/2) — raide aux extrémités, douce au milieu. y = acos(x) est son pendant incliné vers le bas : elle descend de (−1, π) à (1, 0), croisant l’axe des y en (0, π/2). y = atan(x) est celle qui s’étend le plus loin des trois — un S passant par l’origine défini pour chaque x, s’aplatissant vers les asymptotes horizontales y = π/2 au-dessus et y = −π/2 en dessous sans jamais les toucher.',
          'Retenez-les grâce à des points exacts : asin(−1) = −π/2, asin(0) = 0, asin(1) = π/2 ; acos(0) = π/2 ; atan(1) = π/4. Chaque courbe est la réflexion de sa fonction trigonométrique parente — restreinte à un morceau monotone — par rapport à la droite y = x. C’est pourquoi asin annule sin : évaluez sin(asin(0.5)) et regardez l’aller-retour revenir à exactement 0.5.',
          'Choisissez la fenêtre selon la famille : x de −2 à 2 encadre confortablement tout asin et acos, tandis qu’atan mérite une vue plus large (disons −10 à 10) pour que ses longues queues qui s’aplatissent se voient clairement. Et les transformations se comportent comme prévu ici — tracez y = asin(2*x) et le domaine se rétrécit à [−1/2, 1/2], parce que la fonction exige |2x| ≤ 1. L’algèbre vous dit toujours où la courbe a le droit d’exister.',
        ],
      },
      {
        heading: 'Pourquoi les graphes s’arrêtent : domaines et valeurs principales',
        body: [
          'asin et acos acceptent seulement des entrées entre −1 et 1, parce qu’aucun angle n’a un sinus ou un cosinus hors de cet intervalle. Tapez asin(2) et vous n’obtenez rien — pas un dysfonctionnement de la calculatrice, juste un graphe vide, parce que la fonction n’a vraiment aucune valeur là. atan n’a pas une telle restriction : chaque entrée réelle produit un angle, ce qui explique pourquoi sa courbe traverse tout l’écran.',
          'L’idée de « valeur principale » explique pourquoi vous voyez une courbe au lieu d’une infinité. Une infinité d’angles partagent le même sinus, mais une fonction doit renvoyer exactement une sortie par entrée — donc asin renvoie l’angle dans [−π/2, π/2], acos celui dans [0, π], et atan celui dans (−π/2, π/2). C’est aussi pourquoi chaque parent est d’abord restreint à un intervalle où il passe le test de la droite horizontale : sin sur [−π/2, π/2] est bijectif, il a donc un vrai inverse là.',
        ],
      },
      {
        heading: 'Radians à l’entrée, radians à la sortie — convertir en degrés',
        body: [
          'Parce que les fonctions trigonométriques de la calculatrice prennent des radians, gardez vos entrées en radians quand vous composez : asin(sin(1)) a du sens avec 1 comme mesure en radians. L’entrée de asin elle-même est un rapport — côté opposé sur hypoténuse, par exemple — elle ne porte donc aucune unité ; la question des unités ne se pose donc qu’à la sortie.',
          'Pour lire une réponse en degrés, multipliez la sortie par 180/pi. Tapez asin(0.5)*180/pi et la calculatrice renvoie 30 — l’angle familier dont le sinus est 1/2. Et si un problème demande « l’angle dont le sinus est 0.5 » et attend 30°, le 0.5236 de la calculatrice est la même réponse, exprimée en radians.',
        ],
      },
      {
        heading: 'Vérifiez-vous : l’aller-retour',
        body: [
          'Le moyen le plus rapide de faire confiance à ces graphes est l’aller-retour : choisissez x = 0.5, évaluez asin(0.5) ≈ 0.5236, puis évaluez sin de ce résultat — vous obtenez 0.5 en retour. Faites de même avec acos et atan. Si la composition renvoie votre nombre de départ, la fonction et le graphe font leur travail.',
          'Une subtilité à connaître : l’aller-retour ne fonctionne que dans un seul ordre sur l’intervalle principal. asin(sin(x)) = x est vrai pour x dans [−π/2, π/2], mais hors de cet intervalle, vous obtenez l’angle équivalent à l’intérieur de l’intervalle à la place — la fonction renvoie toujours l’angle de sa branche principale. Pour une démonstration frappante, tracez y = asin(sin(x)) : la règle de la valeur principale plie l’onde sinusoïdale en une onde triangulaire parfaite. Ce n’est pas une bizarrerie de la calculatrice ; c’est la définition qui fait son travail.',
        ],
      },
    ],
    tryExpressions: ['asin(x)', 'acos(x)', 'atan(x)'],
    keyTakeaways: [
      'Tapez asin(x), acos(x), atan(x) — arcsin, arccos et arctan sont des alias des mêmes fonctions.',
      'Chaque graphe est une seule branche principale : asin → [−π/2, π/2], acos → [0, π], atan → (−π/2, π/2).',
      'asin et acos sont définis seulement pour |x| ≤ 1 ; atan est défini partout, avec des asymptotes horizontales y = ±π/2.',
      'Les sorties sont en radians — multipliez par 180/pi pour les degrés.',
      'Vérifiez avec l’aller-retour : sin(asin(0.5)) = 0.5.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-1.png',
        alt: 'Graphes de y = asin(x), y = acos(x) et y = atan(x) tracés ensemble près de l’origine.',
        caption:
          'Les trois fonctions trigonométriques inverses ensemble : asin monte à travers l’origine, acos descend de (−1, π) à (1, 0), et atan s’étend largement avec des asymptotes horizontales en y = ±π/2.',
      },
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-2.png',
        alt: 'Graphe de y = asin(x) seul, une courbe en S de (-1, -pi/2) à (1, pi/2) passant par l’origine.',
        caption:
          'y = asin(x) seul — la branche principale de l’arc sinus. Une entrée, un angle : la courbe va de (−1, −π/2) à (1, π/2) et s’arrête là où le domaine se termine.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi mon graphe d’arc sinus s’arrête-t-il en x = 1 ?',
        a: 'Parce que l’arc sinus est défini seulement pour des entrées de −1 à 1 — aucun angle n’a un sinus hors de cet intervalle. Le graphe se termine là où la fonction se termine ; rien ne manque.',
      },
      {
        q: 'Comment obtenir des réponses en degrés au lieu de radians ?',
        a: 'Multipliez la sortie par 180/pi. Par exemple, asin(0.5)*180/pi donne 30, la mesure en degrés de l’angle dont le sinus est 1/2.',
      },
      {
        q: 'Puis-je voir les autres branches de l’arc sinus, pas seulement la principale ?',
        a: 'Chaque branche est elle-même une fonction, vous pouvez donc les tracer séparément : asin(x) + 2*pi dessine la branche décalée d’un tour complet vers le haut. Elles vérifient toutes sin(y) = x — la calculatrice utilise simplement par défaut la branche principale, comme chaque asin standard.',
      },
    ],
    related: [
      '/fr/learn/graph-inverse-functions/',
      '/fr/math-functions/sine/',
      '/fr/math-functions/cosine/',
      '/fr/math-functions/tangent/',
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/function-transformations/',
      '/fr/learn/amplitude-period-phase-shift/',
    ],
  },
  {
    slug: 'graph-vertical-line',
    reviewedOn: '2026-11-28',
    title: 'Comment tracer une droite verticale (x = a) sur une calculatrice graphique',
    description:
      'Tracez la droite verticale x = a avec une expression paramétrique (x = 3, y = t) : pourquoi la case y = ' +
      'refuse, plus le contrôle de l’intervalle de t.',
    sections: [
      {
        heading: 'La réponse directe : passez en paramétrique',
        body: [
          'Tapez x = 3 dans une case y = et la calculatrice refuse — à juste titre. Ces cases attendent le membre de droite de y = f(x), et x = 3 n’en est pas un. La réponse est une expression paramétrique : ajoutez-en une, réglez x = 3 et y = t, et donnez à t un intervalle comme −5 à 5. Vous obtenez une droite verticale parfaite en x = 3.',
          'Pourquoi cela fonctionne-t-il ? Une expression paramétrique trace les points (x(t), y(t)) quand t varie. Avec x fixé à 3 et y = t balayant son intervalle, chaque point tracé a une abscisse de 3 — ce qui est exactement ce qu’est la droite verticale x = 3. Dans l’interface, cela signifie : choisissez le type paramétrique, tapez 3 dans le champ x(t), t dans le champ y(t), et réglez l’intervalle de t pour couvrir le segment que vous voulez.',
        ],
      },
      {
        heading: 'Pourquoi la case y = ne peut pas le faire : ce n’est pas une fonction',
        body: [
          'Une case y = trace des fonctions : des règles qui attribuent exactement une valeur de y à chaque valeur de x. La droite verticale x = 3 attribue une infinité de valeurs de y à la seule valeur de x 3, elle échoue donc au test de la droite verticale — c’est l’exemple même dont le test porte le nom. Aucune expression de la forme y = f(x) ne peut jamais la dessiner, sur aucune calculatrice.',
          'Ce sont des mathématiques, pas une fonctionnalité manquante. La solution est d’arrêter de penser « y en fonction de x » et de passer au point de vue paramétrique, où x et y sont tous deux décrits en fonction de t, sans que l’un dépende de l’autre.',
        ],
      },
      {
        heading: 'Contrôler la longueur avec l’intervalle de t',
        body: [
          'La longueur de votre droite verticale dépend du parcours de t. Avec y = t allant de t = −5 à t = 5, le segment s’étend de y = −5 à y = 5 — une droite de dix unités de haut centrée sur l’axe des x. Chaque expression paramétrique porte son propre intervalle de t (tMin et tMax), ajustez donc ces deux nombres pour encadrer exactement le segment que vous voulez.',
          'Deux notes pratiques : si la droite semble coupée, l’intervalle de t est plus étroit que votre fenêtre — élargissez-le (essayez −10 à 10) pour que la droite remplisse la vue. Et la droite est parfaitement droite quoi qu’il arrive, parce que x ne change jamais quand t varie ; il n’y a pas d’artefact d’échantillonnage à craindre ici. La direction de l’intervalle n’a pas d’importance non plus : y = t de 5 à −5 dessine exactement le même segment que −5 à 5, puisque l’ensemble des points tracés est identique. Et rien ne vous empêche d’en ajouter plusieurs : en étudiant tan(x) sur une large fenêtre, placez x = -pi/2 et x = pi/2 comme deux expressions paramétriques séparées et chaque asymptote devient un repère visible.',
          'Remarquez l’asymétrie avec les droites horizontales : y = 3 est une fonction parfaitement valable, elle se tape donc directement dans une case y =. Les droites verticales ont besoin de la porte paramétrique ; les droites horizontales entrent par la porte principale.',
        ],
      },
      {
        heading: 'Là où les droites verticales gagnent leur place',
        body: [
          'Les droites verticales sont les seconds rôles du traçage : asymptotes, frontières et axes de symétrie. Vous étudiez y = tan(x) ? Placez une paramétrique x = pi/2 à côté et l’asymptote devient un repère visible au lieu d’une idée invisible. Vous travaillez avec une parabole ? Son axe de symétrie x = −b/2a se dessine comme une droite paramétrique qui divise la courbe en moitiés miroirs.',
          'Elles marquent aussi les coupures de domaine quand vous tracez des fonctions définies par morceaux — une expression paramétrique par frontière, à la valeur de x où la règle change — et une inéquation comme x > 2 colorie le demi-plan délimité par une frontière verticale. Une droite verticale ne vole jamais la vedette, mais les graphes autour d’elle deviennent beaucoup plus faciles à lire.',
        ],
      },
      {
        heading: 'Lire les intersections avec une droite verticale',
        body: [
          'Tracez x = 3 à travers n’importe quelle courbe et l’outil d’intersection marquera exactement où elles se rencontrent — ce qui est simplement la valeur de la fonction en x = 3. C’est la version graphique de l’évaluation de f(3), et un moyen pratique de lire une valeur sur un graphe encombré sans suivre la courbe. Confirmez-la avec le tableau de valeurs en x = 3 si vous voulez ; les nombres seront d’accord.',
          'Associez cela à l’idée des fonctions inverses : refléter y = f(x) par rapport à la droite y = x échange les rôles des coordonnées, transformant les droites verticales en droites horizontales et vice versa. Une fois que vous êtes à l’aise pour dessiner x = a en paramétrique, toute la famille des graphes « pas une fonction de x » — relations inverses et leurs semblables — s’ouvre par la même porte paramétrique.',
        ],
      },
    ],
    tryExpressions: ['3', 't'],
    keyTakeaways: [
      'Une case y = ne peut pas tracer x = a — ce n’est pas une fonction de x (un x, une infinité de y).',
      'La réponse : une expression paramétrique avec x = 3 et y = t.',
      'L’intervalle de t (tMin à tMax) règle la longueur du segment — élargissez-le pour remplir la fenêtre.',
      'Utilisez les droites verticales pour les asymptotes, les axes de symétrie (x = −b/2a) et les frontières de domaine définies par morceaux.',
      'Croiser une courbe avec x = a lit la valeur de la fonction en x = a.',
    ],
    images: [
      {
        src: '/images/learn/graph-vertical-line/graph-1.png',
        alt: 'La droite verticale x = 3 dessinée comme une expression paramétrique avec x = 3 et y = t.',
        caption:
          'La droite verticale x = 3 dessinée comme une expression paramétrique (x = 3, y = t). Aucune case y = ne pourrait produire cela — le type paramétrique est ce qui rend les droites verticales possibles.',
      },
      {
        src: '/images/learn/graph-vertical-line/graph-2.png',
        alt: 'La droite verticale paramétrique x = 3 couvrant la fenêtre visible, avec y = t allant de -5 à 5.',
        caption:
          'La même droite verticale paramétrique x = 3, avec l’intervalle de t réglé de −5 à 5. Élargir tMin et tMax allonge le segment ; l’abscisse reste fixée à 3.',
      },
    ],
    faqs: [
      {
        q: 'Pourquoi la calculatrice n’accepte-t-elle pas x = 3 dans la case y = ?',
        a: 'La case attend le membre de droite de y = f(x) — un y par x. La droite x = 3 donne une infinité de valeurs de y pour x = 3, donc aucune expression de fonction ne peut la décrire. C’est pourquoi le type paramétrique existe.',
      },
      {
        q: 'Comment rendre la droite verticale plus longue ou plus courte ?',
        a: 'Changez l’intervalle de t de l’expression paramétrique. Avec y = t, la droite va de y = tMin à y = tMax — donc t de −10 à 10 donne une droite de vingt unités de haut.',
      },
      {
        q: 'Puis-je trouver où x = 3 rencontre ma courbe ?',
        a: 'Oui — tracez les deux, puis utilisez le marqueur d’intersection du panneau d’analyse. Le point de rencontre est (3, f(3)), la valeur de la fonction en x = 3.',
      },
    ],
    related: [
      '/fr/learn/parametric-vs-cartesian/',
      '/fr/learn/graph-inverse-functions/',
      '/fr/learn/what-is-a-function/',
      '/fr/learn/asymptotes-explained/',
      '/fr/learn/find-intersection-of-two-graphs/',
      '/fr/learn/find-vertex-of-parabola/',
      '/fr/learn/graph-piecewise-functions/',
    ],
  },
];
