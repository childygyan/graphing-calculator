/**
 * Artigos de aprendizado em português para o hub /learn/.
 *
 * Mesma estrutura e tipos de `src/data/seo/learn.ts` (inglês).
 * slugs, tryExpressions e reviewedOn são idênticos; apenas os campos de
 * texto (title, description, sections, keyTakeaways, faqs) foram traduzidos.
 * Caminhos `related` usam o prefixo /pt/.
 */

import type { LearnArticle } from '../types.js';

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'what-is-a-function',
    reviewedOn: '2026-11-28',
    title: 'O que é uma Função? Domínio, Imagem e Notação',
    description:
      'Aprenda o que uma função realmente é: entradas, saídas, domínio, imagem e notação f(x) — com exemplos concretos para graficar você mesmo.',
    sections: [
      {
        heading: 'Uma função é uma regra com uma promessa',
        body: [
          'Uma função é uma regra que toma cada valor de entrada e atribui a ele exatamente um valor de saída. Essa palavra “exatamente” faz todo o trabalho: uma função nunca pode entregar duas saídas diferentes para a mesma entrada. Se você fornece x = 2, a função devolve uma resposta, e se você fornecer 2 de novo amanhã, obtém a mesma resposta. Os matemáticos chamam esse requisito de “bem definido”, e é o que separa as funções de tipos mais frouxos de relações entre quantidades.',
          'Considere f(x) = x^2. A entrada 3 produz a saída 9, e a entrada −3 também produz 9. Isso está bem — duas entradas diferentes podem compartilhar uma saída. O que não estaria bem é se a regra atribuísse 9 e 10 à entrada 3. Então a regra não seria uma função.',
        ],
      },
      {
        heading: 'A notação f(x) e o que ela significa',
        body: [
          'A expressão f(x) se lê “f de x” e nomeia a saída da função f quando a entrada é x. A letra f é apenas um nome; você poderia igualmente usar g, h ou custoDe. Escrever f(x) = 2*x + 1 diz: a função f calcula sua saída dobrando sua entrada e somando um. Então f(4) = 9, f(−1) = −1, e assim por diante.',
          'Essa notação se torna poderosa quando você compara funções. Se g(x) = x^2, então f(g(2)) = f(4) = 9 — você alimentou a saída de g em f. Encadear funções assim se chama composição, e a notação facilita acompanhar exatamente qual regra é aplicada a qual valor. Ela também permite falar sobre a função inteira de uma vez (“f é crescente”) em vez de apenas sobre valores individuais.',
        ],
      },
      {
        heading: 'Domínio: o conjunto de entradas permitidas',
        body: [
          'Toda função tem um domínio: o conjunto de valores de entrada que ela aceita. Para f(x) = x^2, qualquer número real é permitido, então o domínio é todos os números reais. Mas g(x) = sqrt(x) recusa entradas negativas — não há número real cujo quadrado seja negativo — então seu domínio é x ≥ 0.',
          'Às vezes o domínio é restrito pela própria regra, e às vezes pela situação que a função modela. A função h(x) = 1/x exclui x = 0, porque divisão por zero é indefinida. E se uma função modela o preço de n maçãs, seu domínio natural pode ser os números de contagem 1, 2, 3, …, mesmo que a fórmula 2.5*n aceite tranquilamente entradas fracionárias. Ao trabalhar com uma função, saiba sempre quais entradas ela pode realmente receber.',
        ],
      },
      {
        heading: 'Imagem: o conjunto de saídas produzidas',
        body: [
          'A imagem é o conjunto de valores de saída que a função realmente produz à medida que a entrada percorre o domínio. Para f(x) = x^2, elevar ao quadrado nunca dá um número negativo, e todo número não negativo aparece como algum quadrado (o quadrado de sua raiz quadrada). Assim, a imagem é todos os números y ≥ 0.',
          'Domínio e imagem respondem a perguntas diferentes: o domínio pergunta “o que posso colocar?” e a imagem pergunta “o que pode sair?” Para f(x) = 2*x + 1, ambos são todos os números reais, porque dobrar e deslocar pode alcançar qualquer valor real. Para f(x) = sin(x), o domínio é todos os números reais, mas a imagem é apenas [−1, 1], já que a onda senoidal oscila entre −1 e 1 para sempre. Notar a imagem ajuda a ler um gráfico: é exatamente a extensão vertical da curva.',
        ],
      },
      {
        heading: 'Lendo tudo isso a partir de um gráfico',
        body: [
          'Um gráfico mostra uma função diretamente: cada ponto (x, y) na curva diz f(x) = y. O domínio é a sombra da curva no eixo x — a extensão horizontal dos pontos que realmente aparecem. A imagem é a sombra no eixo y. Se a curva quebra ou para, essas quebras aparecem como lacunas no domínio.',
          'Há também um teste rápido: o teste da reta vertical. Se toda reta vertical que você desenhar cruzar a curva no máximo uma vez, a curva representa uma função — porque cada x tem no máximo um y. Um círculo falha neste teste (uma reta vertical pelo seu centro o encontra duas vezes), e é por isso que um círculo completo não é o gráfico de uma única função. Tente digitar as expressões abaixo na calculadora gráfica, ajuste a janela de visualização e leia o domínio e a imagem de cada uma você mesmo.',
        ],
      },
      {
        heading: 'Exemplo resolvido: domínio e imagem de f(x) = sqrt(x − 2)',
        body: [
          'Considere f(x) = sqrt(x − 2) e digite sqrt(x - 2) na calculadora. A raiz quadrada recusa entradas negativas, então a expressão dentro dela precisa satisfazer x − 2 ≥ 0, o que significa x ≥ 2. O domínio é [2, ∞) — e o gráfico confirma: a curva começa em x = 2 e segue para a direita, sem nada desenhado à esquerda.',
          'Agora leia a imagem a partir dos valores. f(2) = sqrt(0) = 0, f(3) = sqrt(1) = 1, f(6) = sqrt(4) = 2, f(11) = sqrt(9) = 3. As saídas começam em 0 e sobem sem fim, então a imagem é y ≥ 0. Confira no gráfico: a curva começa no ponto (2, 0) e sobe para sempre, sem nunca descer abaixo do eixo x.',
          'Tente você mesmo: troque o 2 por 5 digitando sqrt(x - 5). A curva inteira desliza 3 unidades para a direita, o domínio passa a ser x ≥ 5 e o ponto inicial vai para (5, 0) — enquanto a imagem continua y ≥ 0. Um número mudou, e o domínio o acompanhou exatamente.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sqrt(x)', '1/x', 'sin(x)'],
    keyTakeaways: [
      'Uma função atribui exatamente uma saída a cada entrada — essa promessa de saída única é a propriedade definidora.',
      'f(x) é “f de x”: a saída de f na entrada x. A composição f(g(x)) encadeia duas regras.',
      'O domínio é o conjunto de entradas permitidas; divisão por zero e raízes quadradas de negativos são as restrições de domínio clássicas.',
      'A imagem é o conjunto de saídas que a função realmente produz — a extensão vertical do seu gráfico.',
      'O teste da reta vertical decide se uma curva é uma função: qualquer reta vertical pode cruzá-la no máximo uma vez.',
    ],
    faqs: [
      {
        q: 'Um círculo é uma função?',
        a: 'Não — um círculo completo não é o gráfico de uma função, porque algumas retas verticais o cruzam duas vezes (falhando no teste da reta vertical). No entanto, a metade superior de um círculo é: y = sqrt(r^2 − x^2) atribui a cada x exatamente um y, e o mesmo vale para a metade inferior y = −sqrt(r^2 − x^2).',
      },
      {
        q: 'Qual é a diferença entre domínio e imagem?',
        a: 'O domínio é o conjunto de entradas que uma função aceita; a imagem é o conjunto de saídas que ela realmente produz. Para sin(x), o domínio é todos os números reais, enquanto a imagem é [−1, 1].',
      },
      {
        q: 'Duas entradas diferentes podem dar a mesma saída?',
        a: 'Sim. Uma função deve dar a cada entrada exatamente uma saída, mas entradas diferentes podem compartilhar uma saída — por exemplo, f(x) = x^2 dá f(3) = f(−3) = 9.',
      },
      {
        q: 'Qual é o domínio de f(x) = sqrt(x − 2)?',
        a: 'x ≥ 2. A raiz quadrada precisa de uma entrada não negativa, então x − 2 deve ser pelo menos 0. No gráfico, a curva começa em (2, 0) e segue para a direita, sem nada à esquerda de x = 2.',
      },
      {
        q: 'Como leio a imagem a partir de um gráfico?',
        a: 'Observe a extensão vertical da curva — sua sombra no eixo y. Para f(x) = sqrt(x − 2), a curva começa em y = 0 e sobe para sempre, então a imagem é y ≥ 0.',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/square-root/',
      '/pt/math-functions/reciprocal/',
      '/pt/examples/logistic-growth/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-derivatives',
    reviewedOn: '2026-11-28',
    title: 'Derivadas: Entendendo Taxa de Variação e Inclinação',
    description:
      'O que uma derivada mede, como ela dá a inclinação de uma curva e como ler crescimento, decrescimento e pontos extremos a partir dela.',
    sections: [
      {
        heading: 'A derivada mede a rapidez com que as coisas mudam',
        body: [
          'A derivada de uma função é uma nova função que informa, em cada ponto, quão rápido a função original está mudando. Se f(x) descreve uma quantidade — posição, preço, população — então f′(x), a derivada em x, é a taxa à qual essa quantidade está mudando quando a entrada é x. Uma derivada positiva significa que a quantidade está crescendo; uma negativa significa que está diminuindo; zero significa que está momentaneamente plana.',
          'Concretamente, f′(x) é a inclinação da reta tangente à curva em x. Aproxime o zoom o suficiente em quase qualquer curva suave e ela parecerá uma reta — a reta tangente — e sua inclinação é a derivada. É por isso que a derivada tem um significado geométrico e um significado físico ao mesmo tempo: inclinação no gráfico, taxa de variação no mundo.',
        ],
      },
      {
        heading: 'Taxa de variação média vs. instantânea',
        body: [
          'Em um intervalo, a taxa de variação média de f de x = a até x = b é (f(b) − f(a)) / (b − a) — subida sobre deslocamento da reta secante entre os dois pontos. É exatamente assim que você calcula a velocidade média: distância percorrida dividida pelo tempo decorrido. Mas isso nada diz sobre o que aconteceu entre a e b.',
          'A taxa de variação instantânea é o que você obtém quando o intervalo encolhe até nada: o limite de (f(a+h) − f(a)) / h quando h se aproxima de zero. Esse limite, quando existe, é f′(a). Na prática, a calculadora calcula derivadas numericamente a partir dessa ideia, e você pode ver a reta secante se inclinar até virar a reta tangente à medida que o intervalo encolhe. A taxa instantânea é o que o velocímetro mostra; a taxa média é o que o computador de bordo mostra.',
        ],
      },
      {
        heading: 'Lendo o comportamento de crescimento e decrescimento',
        body: [
          'O sinal da derivada diz o comportamento da função. Onde f′(x) > 0, a função é crescente — o gráfico sobe da esquerda para a direita. Onde f′(x) < 0, é decrescente. Onde f′(x) = 0, a tangente é horizontal, e a função está momentaneamente nem subindo nem descendo.',
          'Tome f(x) = x^2. Sua derivada é f′(x) = 2*x, que é negativa para x < 0 e positiva para x > 0. De fato, a parábola desce em direção à origem vindo da esquerda e sobe afastando-se dela à direita. Para f(x) = sin(x), a derivada é cos(x): a onda senoidal sobe onde o cosseno é positivo e desce onde é negativo, com picos planos exatamente onde cos(x) = 0.',
        ],
      },
      {
        heading: 'Pontos críticos e extremos locais',
        body: [
          'Pontos onde f′(x) = 0 ou onde a derivada não existe são chamados de pontos críticos, e são os candidatos a máximos e mínimos locais — os picos e vales da curva. Em x = 0, f(x) = x^2 tem derivada 2*x = 0, e de fato (0, 0) é o fundo da parábola: a função cai, se achata e depois sobe.',
          'Mas uma derivada zero não garante um pico ou vale. Para f(x) = x^3, a derivada é 3*x^2, que é zero em x = 0 — mas a função passa direto, achatando-se por um instante em um ponto de inflexão e continuando a subir. Para classificar um ponto crítico, verifique se a derivada muda de sinal ao seu redor: de negativo para positivo é um mínimo local, de positivo para negativo é um máximo local, sem mudança significa nenhum dos dois.',
        ],
      },
      {
        heading: 'A segunda derivada e a concavidade',
        body: [
          'Diferenciar duas vezes dá f′′(x), a segunda derivada — a taxa de variação da taxa de variação. Geometricamente, ela descreve a concavidade: onde f′′(x) > 0, a curva se dobra para cima como uma xícara (côncava para cima), e onde f′′(x) < 0, ela se dobra para baixo como uma careta (côncava para baixo).',
          'Para f(x) = x^3, a segunda derivada é f′′(x) = 6*x: negativa à esquerda da origem, positiva à direita. A cúbica se dobra para baixo à esquerda, para cima à direita, e troca de concavidade em x = 0 — essa troca é um ponto de inflexão. A concavidade completa o retrato da forma de uma curva depois que a primeira derivada já disse onde ela sobe e desce.',
        ],
      },
      {
        heading: 'Exemplo resolvido: a derivada de f(x) = x² em x = 3',
        body: [
          'Digite x^2 na calculadora e abra a ferramenta de reta tangente do painel de análise. Arraste o ponto de tangência até x = 3 e leia a inclinação: é 6. Esse número é a derivada f′(3) — a taxa de variação instantânea de x² em x = 3.',
          'Confira à mão com a regra da potência: a derivada de x² é 2x, e 2 × 3 = 6, exatamente o que a ferramenta mostra. Tente x = 1 em seguida: a ferramenta deve mostrar 2, e 2 × 1 = 2. Em x = 0, a tangente fica horizontal com inclinação 0 — o fundo da parábola, onde a função para de cair e começa a subir.',
          'Agora tente uma curva com dois pontos de virada: digite x^3 - 3*x e arraste a tangente ao longo dela. A inclinação é 0 em x = −1 e x = 1 — o pico e o vale — e é negativa entre eles, onde a curva desce. Esses dois pontos de inclinação zero são exatamente onde a função muda de direção.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'sin(x)', 'exp(x)', 'x^2 * sin(x)'],
    keyTakeaways: [
      'A derivada f′(x) é a taxa de variação instantânea de f em x — a inclinação da reta tangente.',
      'Derivada positiva significa crescente, negativa significa decrescente, zero significa momentaneamente plana.',
      'Pontos críticos (onde f′ = 0 ou é indefinida) são os candidatos a máximos e mínimos locais; a mudança de sinal de f′ os classifica.',
      'Uma derivada zero nem sempre marca um extremo — x^3 tem f′(0) = 0, mas continua subindo através de um ponto de inflexão.',
      'A segunda derivada f′′ descreve a concavidade: xícara para cima onde positiva, careta para baixo onde negativa.',
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre taxa de variação média e instantânea?',
        a: 'A taxa média em [a, b] é (f(b) − f(a)) / (b − a), a inclinação da reta secante entre os pontos extremos. A taxa instantânea em a é o limite desse quociente quando o intervalo encolhe até zero — a inclinação da reta tangente, ou seja, f′(a).',
      },
      {
        q: 'Se a derivada é zero em um ponto, é sempre um máximo ou mínimo?',
        a: 'Não. Uma derivada zero apenas torna o ponto um ponto crítico. Para f(x) = x^3, f′(0) = 0, mas a função continua crescendo através de x = 0 (um ponto de inflexão). Verifique se f′ muda de sinal de cada lado para classificar o ponto.',
      },
      {
        q: 'O que a segunda derivada diz?',
        a: 'Ela descreve a concavidade: onde f′′(x) > 0, a curva se dobra para cima (côncava para cima), e onde f′′(x) < 0, ela se dobra para baixo (côncava para baixo). Pontos onde a concavidade troca são pontos de inflexão.',
      },
      {
        q: 'Qual é a derivada de x² em x = 3?',
        a: '6. A derivada de x² é 2x, e 2 × 3 = 6. A ferramenta de tangente da calculadora em x = 3 mostra a mesma inclinação.',
      },
      {
        q: 'Como descubro onde uma função está crescendo?',
        a: 'Procure onde a derivada é positiva. No gráfico, é onde a curva sobe da esquerda para a direita; com a ferramenta de tangente, é onde a inclinação mostrada é maior que zero.',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/learn/understanding-integrals/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/cubic/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/exponential/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'understanding-integrals',
    reviewedOn: '2026-11-28',
    title: 'Integrais e a Área sob a Curva',
    description:
      'Aprenda o que integrais definidas significam como área com sinal sob a curva, como o Teorema Fundamental liga integrais a derivadas e quando usá-las.',
    sections: [
      {
        heading: 'Uma integral mede quantidade acumulada',
        body: [
          'A integral definida ∫ₐᵇ f(x) dx mede a acumulação total de f entre a e b. Se f(x) é uma taxa — velocidade, chuva por hora, reais por item — então a integral dessa taxa em um intervalo é o total: distância total, chuva total, custo total. A integração soma infinitas partes infinitesimais, dx, cada uma ponderada por f(x).',
          'A imagem mais direta é geométrica: quando f(x) é positiva em [a, b], a integral é igual à área delimitada pela curva, pelo eixo x e pelas retas verticais x = a e x = b. Toda aplicação de integrais é alguma versão dessa ideia — área primeiro, acumulação em geral.',
        ],
      },
      {
        heading: 'Área com sinal: por que a área pode ser negativa',
        body: [
          'Quando a curva mergulha abaixo do eixo x, a integral conta essa região como área negativa. A integral é área com sinal: regiões acima do eixo somam, regiões abaixo subtraem. Assim, ∫₀^{2π} sin(x) dx = 0, porque a corcova positiva de 0 a π e o vale negativo de π a 2π têm áreas exatamente iguais e se cancelam.',
          'Esse cancelamento é um recurso, não um defeito: reflete física genuína. Se a velocidade é positiva na primeira metade de uma viagem e negativa na segunda, a integral dá o deslocamento (variação líquida da posição), que pode ser zero mesmo que o odômetro tenha acumulado distância. Se você quer a área total independentemente do sinal, integre |f(x)| ou integre as partes positiva e negativa separadamente.',
        ],
      },
      {
        heading: 'O Teorema Fundamental do Cálculo',
        body: [
          'O Teorema Fundamental do Cálculo liga integrais e derivadas como inversas. Se F é uma primitiva de f — ou seja, F′(x) = f(x) — então ∫ₐᵇ f(x) dx = F(b) − F(a). Em vez de aproximar uma área com milhares de retângulos, você avalia uma única função em dois pontos e subtrai.',
          'É por isso que as integrais são calculadas simbolicamente onde possível: a primitiva de 2*x é x^2, então ∫₀³ 2*x dx = 3² − 0² = 9, e você pode verificar que isso é igual à área de um triângulo com base 3 e altura 6. O teorema transforma o problema difícil (somar infinitas fatias) no problema fácil (avaliar uma função duas vezes).',
        ],
      },
      {
        heading: 'Área entre duas curvas',
        body: [
          'As integrais também medem a área presa entre duas curvas. Se g(x) ≤ h(x) em [a, b], a região entre elas tem área ∫ₐᵇ (h(x) − g(x)) dx. Você subtrai a curva inferior da superior, transformando a lacuna em um problema comum de área sob a curva.',
          'Por exemplo, entre x = 0 e x = 1, a reta y = x fica acima da curva y = x². A área entre elas é ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6. Um erro comum é esquecer que as curvas podem se cruzar: onde elas trocam de papéis, divida a integral nos pontos de cruzamento e integre |h(x) − g(x)|, ou você deixará a área com sinal cancelar regiões que deveriam somar.',
        ],
      },
      {
        heading: 'Testando integrais na calculadora',
        body: [
          'Escolha qualquer expressão abaixo e use as ferramentas de integral da calculadora para sombrear a área sob a curva entre dois limites. Observe como a região sombreada troca de sinal quando a curva cruza o eixo — a ferramenta informa a área com sinal, de modo que uma onda simétrica como sin(x) em um período completo resulta em zero.',
          'Depois experimente a relação com a primitiva: plote f(x) e sua acumulação derivada da integral juntas. Onde f é positiva, a curva acumulada sobe; onde f é negativa, ela desce; onde f é zero, ela se nivela. Essa conexão — a derivada da acumulação é a função original — é o Teorema Fundamental em forma visível.',
        ],
      },
      {
        heading: 'Exemplo resolvido: a área sob y = x² de 0 a 2',
        body: [
          'Digite x^2 na calculadora e sombreie a área sob a curva entre x = 0 e x = 2. A região sombreada é a integral definida ∫₀² x² dx — e você pode calculá-la à mão com o Teorema Fundamental: uma primitiva de x² é x³/3, então a integral é 2³/3 − 0³/3 = 8/3, cerca de 2,667.',
          'Confira a figura com o número. A região é um triângulo curvo sob uma parábola que sobe de 0 a 4 ao longo do intervalo, então uma área um pouco abaixo de 3 é plausível — e 8/3 ≈ 2,667 cabe. Se a ferramenta mostrasse 20, você saberia que algo está errado antes de fazer qualquer álgebra.',
          'Tente a mesma integral em x^3 - 3*x de 0 a 1: sua primitiva é x⁴/4 − (3/2)x², então a integral é 1/4 − 3/2 = −5/4. O sinal negativo está correto — a curva mergulha abaixo do eixo x nesse intervalo, então a área com sinal é negativa. Sombreie-a e veja a região ficar abaixo do eixo.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'abs(x - 2)', 'exp(-x^2)'],
    keyTakeaways: [
      'A integral definida ∫ₐᵇ f(x) dx mede quantidade acumulada — geometricamente, a área sob a curva quando f é positiva.',
      'As integrais calculam área com sinal: regiões abaixo do eixo x contam como negativas e podem cancelar regiões acima.',
      'O Teorema Fundamental do Cálculo: ∫ₐᵇ f(x) dx = F(b) − F(a), onde F′ = f — diferenciação e integração se desfazem.',
      'A área entre duas curvas é ∫ₐᵇ (superior − inferior) dx; divida a integral onde quer que as curvas se cruzem.',
      'Deslocamento vs. distância: a integral da velocidade dá a variação líquida; integrar o valor absoluto dá a distância total percorrida.',
    ],
    faqs: [
      {
        q: 'Uma integral definida pode ser negativa?',
        a: 'Sim. A integral mede área com sinal, de modo que porções da curva abaixo do eixo x contribuem com área negativa. Por exemplo, ∫₀^{2π} sin(x) dx = 0 porque as corcovas positiva e negativa se cancelam exatamente.',
      },
      {
        q: 'O que é o Teorema Fundamental do Cálculo?',
        a: 'Ele afirma que, se F′(x) = f(x), então ∫ₐᵇ f(x) dx = F(b) − F(a). Em palavras: para integrar f, encontre uma função cuja derivada seja f, avalie-a nos extremos e subtraia.',
      },
      {
        q: 'Como encontro a área entre duas curvas?',
        a: 'Integre a diferença superior − inferior no intervalo: ∫ₐᵇ (h(x) − g(x)) dx, onde h é a curva superior. Se as curvas se cruzam dentro de [a, b], divida a integral em cada cruzamento para que nada se cancele incorretamente.',
      },
      {
        q: 'Qual é a integral de x² de 0 a 2?',
        a: '8/3, cerca de 2,667. Uma primitiva de x² é x³/3, então, pelo Teorema Fundamental, a integral é 2³/3 − 0 = 8/3.',
      },
      {
        q: 'Qual é a diferença entre uma integral definida e uma indefinida?',
        a: 'Uma integral definida ∫ₐᵇ f(x) dx é um número — a área com sinal entre a e b. Uma integral indefinida é uma família de funções, F(x) + C, todas cujas derivadas são f(x).',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/learn/what-is-a-function/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/absolute-value/',
      '/pt/examples/damped-oscillation/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'asymptotes-explained',
    reviewedOn: '2026-11-28',
    title: 'Assíntotas: Verticais, Horizontais e Oblíquas',
    description:
      'Entenda as assíntotas — retas das quais um gráfico se aproxima sem tocar. Verticais, horizontais e oblíquas com exemplos claros.',
    sections: [
      {
        heading: 'O que uma assíntota realmente é',
        body: [
          'Uma assíntota é uma reta da qual uma curva se aproxima arbitrariamente à medida que a entrada vai para algum extremo — para o infinito, ou para um ponto onde a função explode — sem nunca tocar a reta (no sentido do limite). A ideia-chave é aproximação, não contato: a curva pode chegar tão perto da reta quanto você quiser, desde que você vá longe o suficiente.',
          'As assíntotas vêm em três sabores. Assíntotas verticais são retas verticais x = a onde a função cresce sem limite perto de a. Assíntotas horizontais são retas horizontais y = L para as quais a função se acomoda quando x → ±∞. Assíntotas oblíquas (inclinadas) são retas diagonais que a função acompanha quando cresce aproximadamente de forma linear no infinito. Cada tipo é diagnosticado de forma diferente, e cada um diz algo sobre o comportamento de longo prazo ou próximo a singularidades da função.',
        ],
      },
      {
        heading: 'Assíntotas verticais: onde a função explode',
        body: [
          'Uma assíntota vertical x = a ocorre onde os valores da função disparam em direção a +∞ ou −∞ à medida que x se aproxima de a. O exemplo clássico é f(x) = 1/x em x = 0: coloque 0,1 e obtenha 10, coloque 0,001 e obtenha 1000, e não há valor finito em exatamente 0 porque divisão por zero é indefinida.',
          'Para encontrá-las em uma função racional, fatore o denominador: cada fator (x − a) que não se cancela com o numerador normalmente dá uma assíntota vertical em x = a. Mas o cancelamento importa — em g(x) = (x^2 − 1)/(x − 1), o fator (x − 1) se cancela, então x = 1 é um buraco (uma descontinuidade removível), não uma assíntota. Quando você grafica f(x) = 1/x e dá zoom em direção a x = 0, os dois ramos se separam verticalmente, e a amostragem adaptativa da calculadora precisa evitar desenhar um traço enganoso através da lacuna.',
        ],
      },
      {
        heading: 'Assíntotas horizontais: o comportamento final',
        body: [
          'Uma assíntota horizontal descreve para onde a função tende à medida que x cresce em qualquer direção. Se f(x) se aproxima de um valor finito L quando x → ∞ (ou x → −∞), então y = L é uma assíntota horizontal. Para f(x) = 1/x, os valores encolhem em direção a 0 à medida que x cresce — então y = 0 é a assíntota horizontal.',
          'Para uma função racional p(x)/q(x), compare os graus: se o grau do denominador for maior, a assíntota horizontal é y = 0; se os graus forem iguais, é y = (coeficiente líder de p) / (coeficiente líder de q); se o grau do numerador for maior, não há assíntota horizontal — a função cresce sem limite, e possivelmente segue uma oblíqua. Note que uma curva pode cruzar sua assíntota horizontal para x moderado; a assíntota só restringe as extremidades distantes.',
        ],
      },
      {
        heading: 'Assíntotas oblíquas: acompanhando uma reta diagonal',
        body: [
          'Quando o numerador de uma função racional é exatamente um grau maior que o denominador, a função cresce aproximadamente como uma reta no infinito, e essa reta é a assíntota oblíqua (inclinada). Tome f(x) = (x^2 + 1)/x: a divisão polinomial dá x + 1/x, e quando x → ±∞, o termo 1/x desaparece, restando y = x como a assíntota que a curva abraça.',
          'Você pode verificar isso visualmente plotando a função e a reta y = x juntas e afastando bastante o zoom: a lacuna entre elas encolhe até nada. Assíntotas oblíquas são mais raras na prática que os outros dois tipos, mas aparecem sempre que um quociente cresce linearmente — por exemplo, em certos modelos econômicos com custo por unidade mais um custo fixo dividido pela quantidade.',
        ],
      },
      {
        heading: 'Por que as assíntotas importam ao graficar',
        body: [
          'As assíntotas são o esqueleto de um gráfico: elas dizem para onde a curva precisa ir perto de seus pontos problemáticos e nos extremos, antes de você calcular um único ponto intermediário. Esboçar as assíntotas primeiro — retas verticais nos pontos de explosão, o guia horizontal ou oblíquo no infinito — deixa você preencher segmentos bem comportados entre elas.',
          'Elas também alertam sobre restrições de domínio (assíntotas verticais marcam entradas excluídas) e sobre renderizações enganosas. Um plotador ingênuo pode desenhar uma reta quase vertical através de uma assíntota vertical, conectando os dois ramos como se a função passasse pela lacuna. Digite 1/x na calculadora, dê zoom em x = 0 e confirme que você vê dois ramos separados com uma lacuna genuína — essa lacuna é a assíntota tornada visível.',
        ],
      },
      {
        heading: 'Exemplo resolvido: as assíntotas de f(x) = (2x² + 3)/(x² − 1)',
        body: [
          'Digite (2*x^2 + 3)/(x^2 - 1) na calculadora. Comece pelas assíntotas verticais: o denominador é zero quando x² = 1, ou seja, x = 1 e x = −1. Nenhum dos fatores se cancela com o numerador, então ambas são assíntotas verticais genuínas — o gráfico dispara em direção ao infinito perto de cada uma.',
          'Teste a explosão numericamente. Em x = 1,01, o valor é cerca de 250,7; em x = 0,99, é cerca de −249,2. O sinal inverte porque o denominador troca de sinal ao cruzar x = 1 enquanto o numerador permanece positivo. Aproxime o zoom em x = 1 e veja os dois ramos se afastarem em direções opostas.',
          'Agora a assíntota horizontal: numerador e denominador têm o mesmo grau, então a assíntota é y = (coeficiente líder do numerador)/(coeficiente líder do denominador) = 2/1 = 2. Confira bem longe: em x = 10, o valor é 203/99 ≈ 2,05, já próximo de 2, e continua se aproximando à medida que x cresce.',
        ],
      },
    ],
    tryExpressions: ['1/x', '(x^2 + 1)/x', '(2*x^2 + 3)/(x^2 - 1)', 'tan(x)'],
    keyTakeaways: [
      'Uma assíntota é uma reta da qual uma curva se aproxima arbitrariamente — vertical (x = a), horizontal (y = L) ou oblíqua (diagonal).',
      'Assíntotas verticais ocorrem onde a função explode para ±∞; em funções racionais, procure zeros não cancelados do denominador.',
      'Assíntotas horizontais descrevem o comportamento final: compare os graus do numerador e do denominador em funções racionais.',
      'Quando o numerador é um grau maior que o denominador, o gráfico acompanha uma assíntota oblíqua como y = x.',
      'Uma curva pode cruzar uma assíntota horizontal em valores moderados de x — a assíntota só governa as extremidades distantes.',
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre uma assíntota vertical e um buraco?',
        a: 'Uma assíntota vertical x = a é onde a função cresce sem limite perto de a (por exemplo, 1/x em x = 0). Um buraco (descontinuidade removível) é onde um fator cancelado tornou a função indefinida em um único ponto, mas os valores próximos permanecem finitos — por exemplo, (x^2 − 1)/(x − 1) se simplifica para x + 1 com um buraco em x = 1.',
      },
      {
        q: 'Um gráfico pode cruzar sua assíntota?',
        a: 'Pode cruzar uma assíntota horizontal para x finito — por exemplo, f(x) = sin(x)/x cruza y = 0 repetidamente, mas y = 0 continua sendo sua assíntota horizontal, já que f(x) → 0 quando x → ±∞. Assíntotas verticais, no sentido de cruzamento, não são cruzadas no próprio ponto de explosão, já que a função é indefinida ali.',
      },
      {
        q: 'Como encontro a assíntota horizontal de uma função racional?',
        a: 'Compare os graus: se o grau do denominador for maior, a assíntota é y = 0; se os graus forem iguais, é y = (coeficiente líder do numerador)/(coeficiente líder do denominador); se o grau do numerador for exatamente um maior, há uma assíntota oblíqua (encontrada por divisão polinomial).',
      },
      {
        q: 'Quais são as assíntotas de (2x² + 3)/(x² − 1)?',
        a: 'Assíntotas verticais em x = 1 e x = −1, onde o denominador é zero, e uma assíntota horizontal em y = 2, a razão dos coeficientes líderes (os dois graus são iguais).',
      },
      {
        q: 'Como distingo uma assíntota vertical de um buraco?',
        a: 'Fatore a função racional. Um fator do denominador que se cancela com o numerador deixa um buraco naquele valor de x; um fator que não se cancela deixa uma assíntota vertical ali. A tabela de valores confirma: vizinhos finitos significam um buraco, vizinhos explodindo significam uma assíntota.',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/math-functions/reciprocal/',
      '/pt/math-functions/tangent/',
      '/pt/math-functions/natural-logarithm/',
      '/pt/examples/logistic-growth/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'graphing-inequalities',
    reviewedOn: '2026-11-28',
    title: 'Graficando Inequações em Duas Variáveis',
    description:
      'Como graficar inequações como y > x^2: curvas de fronteira, linhas tracejadas vs. contínuas, sombreamento e pontos de teste — passo a passo.',
    sections: [
      {
        heading: 'De equações para inequações',
        body: [
          'A equação y = x^2 desenha uma única curva: a parábola. A inequação y > x^2 pede algo maior — todo ponto (x, y) cuja coordenada y está acima da parábola. Em vez de uma curva, a solução é uma região inteira: a área infinita varrida acima da curva. Graficar uma inequação significa desenhar a fronteira e sombrear o lado que a satisfaz.',
          'Essa mudança de curva para região é todo o passo conceitual. Uma equação em duas variáveis normalmente descreve uma curva unidimensional; uma inequação descreve uma região bidimensional cuja borda é essa curva. Cada ponto que você testa ou pertence à região ou não, e a curva de fronteira é onde a igualdade vale.',
        ],
      },
      {
        heading: 'Curvas de fronteira: tracejadas vs. contínuas',
        body: [
          'O primeiro passo é graficar a fronteira — a equação que você obtém ao trocar o sinal de inequação por =. Para y ≥ x^2, a fronteira é a parábola y = x^2, e ela é desenhada contínua porque seus pontos satisfazem a inequação: a fronteira está incluída na solução.',
          'Para inequações estritas (< ou >), a fronteira é desenhada tracejada, porque pontos na própria curva não satisfazem a inequação. y > x^2 e y ≥ x^2 diferem apenas na própria parábola, mas essa diferença de um ponto de espessura importa em problemas de otimização, onde um ótimo situado exatamente em uma fronteira estrita é inatingível. A calculadora segue essa convenção: tracejada para estrita, contínua para não estrita.',
        ],
      },
      {
        heading: 'Sombreamento e o método do ponto de teste',
        body: [
          'Uma vez desenhada a fronteira, ela divide o plano em regiões (geralmente duas). Escolha qualquer ponto fora da fronteira — um ponto de teste — coloque-o na inequação e veja se a afirmação é verdadeira. Se for, sombreie toda a região desse ponto; se não, sombreie o outro lado.',
          'Para y > x^2, a origem (0, 0) é um ponto de teste conveniente — espera, ela está na fronteira. Escolha (0, 1): 1 > 0 é verdadeiro, então sombreie a região acima da parábola contendo (0, 1). Um hábito seguro: sempre verifique se seu ponto de teste não está na fronteira antes de confiar no resultado, e confira com um segundo ponto na região sombreada se a inequação for complicada.',
        ],
      },
      {
        heading: 'Sistemas de inequações e regiões viáveis',
        body: [
          'Problemas reais geralmente envolvem várias inequações de uma vez — um sistema. A solução é o conjunto de pontos que satisfazem todas elas simultaneamente: a interseção das regiões sombreadas individuais. Cada nova inequação só pode encolher a solução, nunca aumentá-la, porque os pontos agora precisam passar em mais um teste.',
          'Este é o coração geométrico da programação linear: restrições como x ≥ 0, y ≥ 0 e 2*x + 3*y ≤ 12 esculpem uma região viável poligonal, e o ótimo de um objetivo linear sempre fica em um de seus cantos. Sombreie cada inequação por vez, mantenha apenas a sobreposição, e a região viável que resta é onde todas as restrições valem ao mesmo tempo. Tente y ≤ x^2 e y ≥ −x juntas para ver uma interseção em forma de lente delimitada por duas curvas.',
        ],
      },
      {
        heading: 'Lendo um gráfico sombreado',
        body: [
          'Um gráfico de inequação pronto comunica três coisas: a fronteira (com seu significado tracejado/contínuo), a região sombreada da solução e, implicitamente, tudo fora do sombreamento que falha. Ao ler tal gráfico, primeiro identifique a curva de fronteira e sua estritude, depois confirme que o sombreamento corresponde a um rápido ponto de teste mental.',
          'Leituras erradas comuns: esquecer que o lado não sombreado está excluído (não “desconhecido”), confundir uma fronteira tracejada com uma incluída e, em sistemas, sombrear cada inequação sem nunca tomar a interseção. Digite as expressões abaixo, alterne entre formas estritas e não estritas e observe como o sombreamento e o estilo da fronteira mudam enquanto o significado da região muda exatamente na curva de fronteira.',
        ],
      },
      {
        heading: 'Exemplo resolvido: grafique y > 2x − 1',
        body: [
          'Digite a inequação y > 2*x - 1 (ou digite 2*x - 1 como expressão de fronteira e sombreie acima dela). A fronteira é a reta y = 2x − 1, desenhada tracejada porque a inequação é estrita — os pontos sobre a própria reta não satisfazem y > 2x − 1.',
          'Escolha um ponto de teste fora da reta: a origem (0, 0) é o mais fácil. Substituindo, obtemos 0 > −1, o que é verdade, então sombreie o lado que contém a origem — tudo acima da reta. Confirme com um segundo ponto: (0, −2) dá −2 > −1, falso, então a região abaixo da reta fica sem sombrear.',
          'Agora inverta o sinal e digite y ≤ 2*x - 1. Duas coisas mudam: a fronteira fica sólida, porque os pontos sobre a reta agora satisfazem a inequação, e o sombreamento passa para a região abaixo da reta. A única diferença entre os dois gráficos é a própria fronteira — uma reta de pontos, incluída ou não.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2 - x', 'abs(x)', 'sin(x)'],
    keyTakeaways: [
      'Uma inequação em duas variáveis descreve uma região do plano; sua borda é a curva de fronteira onde a igualdade vale.',
      'Desenhe a fronteira tracejada para inequações estritas (<, >) e contínua quando a fronteira está incluída (≤, ≥).',
      'Use um ponto de teste fora da fronteira para decidir qual lado sombrear; confira com um segundo ponto em casos complexos.',
      'A solução de um sistema de inequações é a interseção das regiões individuais — cada restrição só pode encolhê-la.',
      'Na programação linear, os pontos de canto da região viável são onde o ótimo de um objetivo linear precisa ocorrer.',
    ],
    faqs: [
      {
        q: 'Quando uso uma linha tracejada em vez de uma contínua?',
        a: 'Use uma fronteira tracejada para inequações estritas (< ou >), porque pontos na fronteira não satisfazem a inequação. Use uma fronteira contínua para ≤ ou ≥, onde os pontos da fronteira estão incluídos na solução.',
      },
      {
        q: 'Como sei qual lado da fronteira sombrear?',
        a: 'Escolha um ponto de teste que não esteja na fronteira, substitua-o na inequação e sombreie a região que contém o ponto se a afirmação for verdadeira — caso contrário, sombreie a outra região.',
      },
      {
        q: 'O que é a região viável em um sistema de inequações?',
        a: 'É a interseção de todas as regiões de solução individuais: o conjunto de pontos que satisfazem cada inequação ao mesmo tempo. Na programação linear, o ótimo de um objetivo linear sobre uma região viável poligonal sempre ocorre em um canto (vértice) dessa região.',
      },
      {
        q: 'Como é o gráfico de y > 2x − 1?',
        a: 'Uma reta tracejada y = 2x − 1 com a região acima dela sombreada. A fronteira é tracejada porque a inequação é estrita, e a origem (0, 0) passa no teste (0 > −1), então o lado sombreado é o que contém a origem.',
      },
      {
        q: 'Como grafico y ≤ 3?',
        a: 'Desenhe a reta horizontal y = 3 sólida — a fronteira está incluída — e sombreie tudo abaixo dela. Todo ponto com coordenada y igual a 3 ou menor satisfaz a inequação.',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/absolute-value/',
      '/pt/math-functions/square-root/',
      '/pt/examples/projectile-motion/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'parametric-vs-cartesian',
    reviewedOn: '2026-11-28',
    title: 'Equações Paramétricas vs. Cartesianas',
    description:
      'Equações cartesianas y = f(x) vs. paramétricas x(t), y(t): o que cada uma expressa, quando usar cada uma e como converter entre elas.',
    sections: [
      {
        heading: 'Forma cartesiana: y como função de x',
        body: [
          'A forma cartesiana y = f(x) é a familiar: para cada x, a equação entrega o y. É a linguagem natural das funções — toda reta vertical encontra o gráfico no máximo uma vez, de modo que a curva nunca se dobra sobre si mesma verticalmente. O pensamento entrada-saída, domínio e imagem, e o teste da reta vertical pertencem a esta forma.',
          'Mas a forma tem um limite rígido: não consegue descrever curvas que fazem laços, se auto-intersectam ou viajam verticalmente. Um círculo precisa de duas equações cartesianas (metades superior e inferior); uma curva traçada duas vezes, ou traçada para trás, é inexprimível. Sempre que posição, forma ou movimento é mais rico que “um y por x”, a forma cartesiana fica sem espaço.',
        ],
      },
      {
        heading: 'Forma paramétrica: ambas as coordenadas seguem um parâmetro',
        body: [
          'As equações paramétricas introduzem uma terceira variável, o parâmetro t, e definem x e y separadamente: x = x(t), y = y(t). À medida que t percorre seu intervalo, o ponto (x(t), y(t)) traça a curva. O círculo unitário vira x = cos(t), y = sin(t) para t em [0, 2π) — um par limpo de equações, sem dividir em metades, sem ambiguidade de ±.',
          'O parâmetro frequentemente carrega significado: pode ser o tempo. Então x = t, y = t^2 traça a parábola y = x^2 da esquerda para a direita à medida que t aumenta, enquanto x = −t, y = t^2 traça a mesma parábola da direita para a esquerda. Mesma forma, jornadas opostas — uma distinção que a forma cartesiana sequer consegue enunciar. A forma paramétrica separa como a curva se parece de como ela é percorrida.',
        ],
      },
      {
        heading: 'Convertendo entre as duas formas',
        body: [
          'Ir da paramétrica para a cartesiana significa eliminar o parâmetro. Se x = t e y = t^2, a substituição dá y = x^2 diretamente. Para x = cos(t), y = sin(t), elevar ao quadrado e somar usa cos²t + sin²t = 1 para recuperar x² + y² = 1. A eliminação é geralmente álgebra mais uma identidade bem escolhida.',
          'A direção reversa — parametrizar uma curva cartesiana — sempre tem pelo menos uma resposta trivial: faça x = t, y = f(t). As parametrizações interessantes são as não triviais, como a do círculo acima ou x = t^2, y = t^4 − 3*t^2 para uma curva que revisita pontos. Note que a conversão pode perder informação: eliminar t de x = t, y = t^2 descarta a direção do percurso, que só a forma paramétrica registrava.',
        ],
      },
      {
        heading: 'Quando cada forma é a ferramenta certa',
        body: [
          'Use a forma cartesiana quando a relação for genuinamente funcional — uma saída por entrada — e quando você quiser ferramentas de cálculo (derivadas, integrais, busca de raízes) em seu cenário mais simples. A maioria das fórmulas na ciência e na economia chega assim.',
          'Use a forma paramétrica para curvas fechadas, curvas auto-intersectantes e qualquer coisa envolvendo movimento ou traçado — trajetórias de projéteis com o tempo como parâmetro, figuras de Lissajous, epiciclos como engrenagens. Recorra a ela também quando uma equação cartesiana for desajeitada: a curva x = y^2 é uma parábola deitada perfeitamente boa, mas não é uma função de x, enquanto x = t^2, y = t a parametriza sem esforço. Se a curva faz laços ou a jornada importa, vá de paramétrica.',
        ],
      },
      {
        heading: 'Vendo a diferença na calculadora',
        body: [
          'Plote y = sin(x) na forma cartesiana e depois plote x = t, y = sin(t) parametricamente sobre a mesma janela: curvas idênticas, porque a segunda é apenas uma reparametrização da primeira. Agora tente x = sin(t), y = sin(2*t) — uma figura de Lissajous — e pergunte que equação cartesiana única y = f(x) poderia produzi-la. Nenhuma pode: a curva se cruza e atribui múltiplos valores de y a um x.',
          'Ajuste o intervalo de t e observe o traçado: com t de 0 a π, você obtém metade da figura; com 0 a 2π, a figura inteira. Esse controle sobre quanto da curva é desenhado, e em que ordem, é a vantagem característica da forma paramétrica — e a razão pela qual o movimento, de projéteis a órbitas planetárias, é modelado parametricamente.',
        ],
      },
      {
        heading: 'Exemplo resolvido: trace o círculo e a parábola parametricamente',
        body: [
          'Digite o par paramétrico x = cos(t), y = sin(t) com o intervalo de t de 0 a 2*pi. Enquanto t varre de 0 a 2π, o ponto traça o círculo unitário uma vez, começando em (1, 0) e voltando para lá — uma curva que nenhuma equação cartesiana única y = f(x) consegue desenhar.',
          'Confira o traçado com a tabela: em t = 0, o ponto é (1, 0); em t = π/2, é (0, 1); em t = π, é (−1, 0). Agora reduza o intervalo de t para 0 a pi e veja o círculo virar um semicírculo — só a metade superior é desenhada, porque o parâmetro parou no meio de sua jornada.',
          'Depois trace uma curva que você já conhece: x = t, y = t^2 com t de −3 a 3. O resultado é a parábola y = x², e a tabela confirma — em t = 2, o ponto é (2, 4); em t = −2, é (−2, 4). A mesma forma, duas descrições: a cartesiana diz o que y é para cada x; a paramétrica diz como o ponto viaja.',
        ],
      },
    ],
    tryExpressions: ['sin(x)', 'x^2', 'cos(x)', 'sqrt(4 - x^2)'],
    keyTakeaways: [
      'A forma cartesiana y = f(x) dá um y por x — não consegue descrever laços, segmentos verticais ou auto-interseções.',
      'A forma paramétrica x = x(t), y = y(t) traça uma curva à medida que t varia; t frequentemente representa o tempo, codificando a direção do percurso.',
      'O círculo unitário precisa de duas equações cartesianas, mas de um par paramétrico: x = cos(t), y = sin(t).',
      'Eliminar o parâmetro converte paramétrica em cartesiana, mas a informação da direção do percurso se perde.',
      'Use a forma paramétrica quando a curva faz laços, se auto-intersecta ou quando a jornada ao longo dela importa; use a cartesiana para relações funcionais.',
    ],
    faqs: [
      {
        q: 'Toda curva paramétrica pode ser escrita como y = f(x)?',
        a: 'Não. Apenas curvas que passam no teste da reta vertical podem. Um círculo, uma figura de Lissajous ou qualquer curva que atribua dois valores de y a um x não tem uma única equação cartesiana y = f(x) — embora pedaços dela possam ser escritos assim separadamente.',
      },
      {
        q: 'O que o parâmetro t geralmente representa?',
        a: 'Frequentemente o tempo: x = x(t), y = y(t) descreve então uma posição evoluindo ao longo do tempo. Mas t é apenas uma variável de traçado — qualquer intervalo serve, e a mesma curva geométrica pode ser traçada por muitas parametrizações diferentes, para frente ou para trás, rápida ou devagar.',
      },
      {
        q: 'Como converto equações paramétricas para a forma cartesiana?',
        a: 'Elimine o parâmetro: resolva uma equação para t (ou use uma identidade) e substitua na outra. Para x = cos(t), y = sin(t), elevar ao quadrado e somar dá x² + y² = 1 via cos²t + sin²t = 1.',
      },
      {
        q: 'Como grafico um círculo parametricamente?',
        a: 'Digite x = cos(t), y = sin(t) como expressão paramétrica com o intervalo de t de 0 a 2*pi. Enquanto t completa uma volta, o ponto traça o círculo unitário uma vez.',
      },
      {
        q: 'O que acontece se eu mudar o intervalo de t?',
        a: 'Só parte da curva é desenhada. Com t de 0 a pi, o círculo x = cos(t), y = sin(t) vira um semicírculo — o parâmetro controla quanto da curva é traçada.',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/learn/graphing-inequalities/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/cosine/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/square-root/',
      '/pt/examples/lissajous-curve/',
      '/pt/examples/projectile-motion/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-piecewise-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções por Partes em uma Calculadora Gráfica',
    description:
      'Grafique funções por partes na nossa calculadora gráfica: cada parte como expressão paramétrica com seu intervalo de t. Guia passo a passo.',
    sections: [
      {
        heading: 'A resposta direta',
        body: [
          'Uma função por partes é uma função cuja regra muda dependendo de onde você está no eixo x — uma fórmula para x negativo, outra para x maior que 2, e assim por diante. Nossa calculadora não tem entrada nativa para funções por partes nem expressões de comparação ou indicadoras, então o fluxo honesto é este: insira cada parte como sua própria expressão paramétrica. Escolha o tipo paramétrico, defina x = t e y = a fórmula da parte, depois defina o intervalo de t (tMin e tMax) como o intervalo de domínio daquela parte. Repita para cada parte, e o gráfico mostra cada fórmula apenas onde sua regra se aplica.',
          'Tome o exemplo clássico f(x) = x² para x < 0 e f(x) = 2x + 1 para x ≥ 0. Você insere duas expressões paramétricas: a primeira é x = t, y = t² com o intervalo de t de −5 a 0; a segunda é x = t, y = 2t + 1 com o intervalo de t de 0 a 5. Como t faz o papel de x aqui, cada parte é desenhada exatamente sobre seu intervalo. Experimente as duas expressões abaixo para ver esse par em uma tela — o ramo esquerdo é a parte da parábola, terminando em (0, 0), e o ramo direito é a parte da reta, começando em (0, 1). Há um salto de 1 em x = 0, então as duas partes não se encontram.',
          'Duas observações honestas antes de começar. Primeiro, as extremidades são desenhadas como pontos contínuos comuns — a calculadora não marca círculos abertos versus fechados, então leia a quem pertence cada fronteira a partir da sua definição, não da imagem. Segundo, onde duas partes compartilham uma fronteira, entregue-a à parte que a possui e verifique com a tabela de valores.',
        ],
      },
      {
        heading: 'Passo a passo: seu primeiro gráfico por partes',
        body: [
          'Comece com uma área de trabalho limpa e clique em Adicionar expressão, depois escolha o tipo paramétrico. Você recebe um campo x(t) e um campo y(t). Digite t em x(t) — isso faz a coordenada horizontal acompanhar o parâmetro diretamente, então t se comporta exatamente como x. Em y(t), digite a fórmula da primeira parte, por exemplo t^2. Abra as configurações da expressão e encontre os controles de intervalo de t: defina tMin = −5 e tMax = 0 para uma parte definida quando x < 0.',
          'Adicione uma segunda expressão paramétrica para a próxima parte: x(t) = t, y(t) = 2*t + 1, com tMin = 0 e tMax = 5. Afaste o zoom até que ambos os ramos fiquem visíveis. Você deve ver a parábola à esquerda, terminando em (0, 0), e a reta à direita, começando em (0, 1) — o valor que a parte da reta dá na fronteira. As duas partes não se encontram: há um salto de 1 em x = 0, porque a definição troca de regra ali. Se precisar de uma terceira parte, adicione outra expressão paramétrica da mesma forma; não há limite para quantas partes você pode empilhar. Se um ramo não aparecer, verifique se o intervalo de t realmente cobre seu intervalo e se o tipo da expressão é paramétrico, não cartesiano.',
        ],
      },
      {
        heading: 'Definindo o domínio de cada parte com o intervalo de t',
        body: [
          'O intervalo de t é o motor de todo este método, então vale a pena entendê-lo com precisão. Como x = t, o intervalo em que você permite que t varie é exatamente o intervalo sobre o qual aquela parte é desenhada. Uma parte definida para x < 2 recebe tMax = 2; uma parte definida para x ≥ −3 recebe tMin = −3. Para uma parte sem limite de um lado — as partes externas da maioria das definições — use um intervalo generoso como −10 a 10, e deixe a janela do gráfico decidir o que é visível.',
          'Traduza a desigualdade com cuidado. A parte x > 1 começa logo acima de 1, então seu tMin é 1. A parte x ≤ 4 vai até 4 inclusive, então seu tMax é 4. Na notação de intervalo, a parte em [−2, 3) recebe tMin = −2 e tMax = 3. Escreva o intervalo de cada parte ao lado de sua fórmula antes de digitar qualquer coisa — é nessa tradução que a maioria dos erros acontece.',
          'Quando dois intervalos compartilham um ponto de fronteira, apenas uma parte pode possuí-lo. Para f(x) = x² quando x ≤ 0 e f(x) = x quando x > 0, a primeira parte possui a fronteira: dê a ela tMax = 0 e dê à segunda parte tMin = 0. Sua definição é a fonte da verdade sobre a posse — a calculadora não desenha nenhum marcador distintivo.',
        ],
      },
      {
        heading: 'Extremidades: o que o gráfico mostra (e o que não mostra)',
        body: [
          'A única coisa que este método não consegue fazer é desenhar círculos abertos e fechados. No papel, você marcaria um ponto com um ponto preenchido quando a parte o inclui e com um círculo aberto quando não o inclui; a calculadora desenha cada extremidade da mesma forma, como parte da curva contínua. A forma, a inclinação e a posição de cada parte estão todas corretas — apenas a convenção aberto-versus-fechado está ausente, e você carrega essa informação a partir da sua definição escrita.',
          'Por isso, sempre verifique os valores de fronteira numericamente: abra a tabela de valores de cada expressão e observe a linha do valor do parâmetro de fronteira. No exemplo de salto f(x) = 1 para x < 0 e f(x) = 2 para x ≥ 0, a tabela da primeira parte em t = 0 mostra y = 1 e a da segunda mostra y = 2 — o salto é real, e a tabela o prova mesmo que ambas as extremidades sejam renderizadas como pontos comuns. Se os valores discordarem da sua definição, ajuste qual parte possui a fronteira.',
          'Esse hábito de verificação também detecta erros de domínio: uma parte desenhada a partir do início errado significa que seu tMin está errado, e uma que termina cedo significa que seu tMax está errado. Compare a tabela na fronteira com a sua definição, e o erro se revela.',
        ],
      },
      {
        heading: 'Exemplo resolvido: a função valor absoluto',
        body: [
          'A função valor absoluto é o exercício clássico de funções por partes: |x| é igual a −x quando x < 0 e a x quando x ≥ 0. Insira duas expressões paramétricas: x(t) = t, y(t) = -t com o intervalo de t de −5 a 0, e x(t) = t, y(t) = t com o intervalo de t de 0 a 5. O resultado é a forma familiar em V com seu canto exatamente na origem. Você pode conferir seu trabalho comparando-o com a expressão de valor absoluto integrada abs(x) inserida como gráfico cartesiano — as duas devem ficar exatamente uma sobre a outra.',
          'O canto na origem é um bom lembrete de um erro comum: as duas partes devem concordar em uma fronteira compartilhada se a função for contínua ali. Em t = 0, tanto −t quanto t valem 0, então o V é contínuo. Se a sua definição faz as partes discordarem em uma fronteira — por exemplo, f(x) = 1 para x < 0 e f(x) = 2 para x ≥ 0 — o gráfico mostra corretamente um salto, e você lê esse salto na tabela, não em marcadores especiais.',
          'Um exemplo de salto que vale a pena experimentar: f(x) = 1 para x < 0 e f(x) = 2 para x ≥ 0. Duas entradas paramétricas — x = t, y = 1 com t de −5 a 0, e x = t, y = 2 com t de 0 a 5 — produzem dois raios horizontais com um salto visível em x = 0. Em uma TI-84, você inseriria as partes pelo menu Y= com lógica de comparação; aqui a abordagem paramétrica substitui essa lógica por uma expressão por parte, um intervalo de t por intervalo, e a tabela como sua fonte da verdade em cada fronteira.',
        ],
      },
    ],
    tryExpressions: ['t^2', '2*t + 1'],
    keyTakeaways: [
      'Grafique cada parte como uma expressão paramétrica x = t, y = parte(t), com o intervalo de t definido como o intervalo de domínio daquela parte.',
      'Como x = t, t se comporta como x — então tMin e tMax são simplesmente os extremos do intervalo da parte.',
      'As extremidades são desenhadas como pontos comuns: a calculadora não marca círculos abertos versus fechados, então leia a posse a partir da sua definição.',
      'Verifique cada valor de fronteira com a tabela de valores; ela mostra o número exato onde as partes se encontram ou saltam.',
      'As partes devem concordar nas fronteiras compartilhadas para haver continuidade — a tabela no parâmetro de fronteira expõe qualquer divergência.',
    ],
    images: [
      {
        src: '/images/learn/graph-piecewise-functions/graph-1.png',
        alt: 'Gráfico paramétrico de duas partes: a parábola y = t ao quadrado para t negativo e a reta y = 2 t mais 1 para t não negativo, com um salto de 1 em x = 0 — a parábola termina em (0, 0) e a reta começa em (0, 1).',
        caption: 'Ambas as expressões de teste plotadas juntas como partes paramétricas: y = t² para t de −5 a 0 e y = 2t + 1 para t de 0 a 5. Observe o salto em x = 0: a parte da parábola termina em (0, 0) e a parte da reta começa em (0, 1).',
      },
      {
        src: '/images/learn/graph-piecewise-functions/graph-2.png',
        alt: 'Gráfico paramétrico da única expressão y = t ao quadrado com x = t, mostrando o ramo esquerdo da função por partes.',
        caption: 'A primeira expressão de teste sozinha: x = t, y = t² é a parte da parábola que forma o ramo esquerdo (x < 0) da função por partes.',
      },
    ],
    faqs: [
      {
        q: 'Posso digitar uma função por partes diretamente com chaves ou lógica se/então?',
        a: 'Não — a calculadora não tem entrada nativa para funções por partes nem expressões de comparação ou indicadoras. O fluxo suportado é uma expressão paramétrica por parte: x = t, y = a fórmula da parte, com um intervalo de t correspondente ao intervalo de domínio da parte.',
      },
      {
        q: 'Por que minhas extremidades parecem preenchidas mesmo quando a definição exclui o ponto?',
        a: 'As extremidades são sempre desenhadas como parte da curva contínua; círculos abertos versus fechados não são renderizados. Use a tabela de valores no parâmetro de fronteira para ver o valor exato e confirmar qual parte possui o ponto.',
      },
      {
        q: 'Posso graficar uma função escada assim, com uma constante diferente em cada intervalo?',
        a: 'Sim — cada degrau constante é sua própria parte: x = t, y = a constante do degrau, com o intervalo de t cobrindo o intervalo daquele degrau. Empilhe quantos degraus precisar e confirme cada salto com a tabela de valores.',
      },
    ],
    related: [
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/graphing-calculator/',
      '/pt/learn/graphing-inequalities/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/absolute-value/',
      '/pt/learn/what-is-a-function/',
    ],
  },
  {
    slug: 'find-roots-and-zeros',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar Raízes e Zeros em uma Calculadora Gráfica',
    description:
      'Encontre interceptos x na nossa calculadora gráfica: insira y = f(x), abra o painel de análise e adicione marcadores de raiz. Guia prático.',
    sections: [
      {
        heading: 'A resposta direta',
        body: [
          'As raízes (zeros) de uma função são os valores de x onde seu gráfico cruza ou toca o eixo x — as soluções de f(x) = 0. Na nossa calculadora, o caminho direto é: digite o lado direito de y = f(x) como uma expressão cartesiana, depois abra o painel de análise e escolha a ferramenta de raiz/zero. A calculadora marca cada intercepto x no gráfico e informa suas coordenadas. Para y = x² − 4, você obtém marcadores em (−2, 0) e (2, 0) — os dois valores que satisfazem x² − 4 = 0.',
          'Esta é a mesma operação que você talvez conheça de uma TI-84, onde você pressiona 2nd → TRACE → 2:zero e depois escolhe os limites esquerdo e direito; aqui não há etapa de escolha de limites porque o painel de análise varre o gráfico visível e marca as raízes que consegue ver. O resultado é idêntico: valores de x onde a curva encontra o eixo.',
          'Um requisito: a raiz precisa estar visível na sua janela atual. Se o gráfico não mostrar interceptos x, afaste o zoom ou desloque a vista antes de usar a ferramenta — ela marca o que consegue ver, não o que a função esconde fora do enquadramento.',
        ],
      },
      {
        heading: 'Passo a passo: encontrando os zeros de y = x² − 4',
        body: [
          'Insira x^2 - 4 como uma expressão cartesiana. Ajuste o zoom para uma janela padrão de modo que ambos os interceptos fiquem visíveis — a parábola cruza o eixo em x = −2 e x = 2. Abra o painel de análise e selecione Raízes. A calculadora coloca marcadores em cada intercepto e lista suas coordenadas.',
          'Leia as coordenadas: cada marcador fica em y = 0 por construção, então a coordenada x é a raiz. Confirme verificando a álgebra: (−2)² − 4 = 0 e 2² − 4 = 0. A ferramenta é um localizador, não uma prova — uma substituição rápida como esta é uma boa prática.',
          'Use a tabela de valores como segunda verificação: role a tabela até que y mude de sinal entre linhas consecutivas, ou atinja exatamente 0. Para x^2 - 4, a tabela mostra y = 0 em x = −2 e x = 2 diretamente, o que confirma ambos os marcadores.',
        ],
      },
      {
        heading: 'Raízes múltiplas, raízes tangentes e raízes que a ferramenta perde',
        body: [
          'Polinômios podem ter várias raízes, e a ferramenta marca todas as que vê na janela — para x³ − 3x, os marcadores caem em x = −√3, x = 0 e x = √3 (aproximadamente −1,732, 0 e 1,732). Se você espera mais raízes do que vê, amplie a janela; raízes fora do enquadramento visível não são informadas.',
          'Raízes tangentes exigem cuidado: o gráfico de y = (x − 1)² toca o eixo em x = 1 sem cruzar, porque o valor é zero em exatamente um ponto. A ferramenta ainda o marca, pois detecta zeros da função, não apenas mudanças de sinal. Verifique por substituição: (1 − 1)² = 0.',
          'Uma raiz que a ferramenta não consegue alcançar é aquela escondida pela janela ou pela resolução — uma depressão muito estreita que mal cruza o eixo pode escapar. Aproxime o zoom em regiões suspeitas e execute a ferramenta novamente; a tabela, varrida com passos finos, é o recurso confiável.',
        ],
      },
      {
        heading: 'Verificando uma raiz numericamente',
        body: [
          'Os marcadores informam aproximações decimais, então verifique-as. A substituição é o método mais rápido para expressões simples: coloque o x informado de volta na fórmula e confirme que o resultado é 0 (ou está dentro do arredondamento de 0). Para x³ − 3x em x ≈ 1,732: 1,732³ − 3 × 1,732 ≈ 5,196 − 5,196 ≈ 0.',
          'A tabela de valores oferece uma verificação sistemática. Insira a expressão, abra sua tabela e procure uma linha em que y = 0 ou em que y mude de sinal entre linhas adjacentes — uma mudança de sinal delimita uma raiz entre esses dois valores de x. Reduza o passo da tabela para localizá-la com mais precisão.',
          'Para verificações repetidas em muitas expressões, mantenha um hábito: grafique, marque e depois substitua. O gráfico encontra candidatos, o marcador informa as coordenadas e a substituição prova a resposta. Cada etapa leva segundos e, juntas, eliminam leituras erradas.',
        ],
      },
      {
        heading: 'Quando não há raízes',
        body: [
          'Algumas funções nunca tocam o eixo x, e a resposta honesta é que não há raízes reais. y = x² + 1 é sempre pelo menos 1, então seu gráfico flutua acima do eixo e a ferramenta não informa nada. O mesmo vale para y = exp(x), que se aproxima do eixo, mas nunca o alcança.',
          'Distinga “sem raízes” de “raízes fora da janela”: antes de concluir, afaste bastante o zoom. Se uma janela ampla ainda não mostrar interceptos, a função provavelmente não tem nenhum. Uma verificação final é a ferramenta de mínimo/máximo local — se o ponto mais baixo de y = x² + 1 está em (0, 1), o gráfico comprovadamente permanece acima do eixo.',
          'Lembre-se de que esta ferramenta encontra apenas raízes reais. Uma quadrática com discriminante negativo, como x² + 1 = 0, não tem soluções reais, então não há nada a marcar em um gráfico de valores reais. Isso não é uma falha da ferramenta; é a resposta correta na reta dos números reais.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^3 - 3*x'],
    keyTakeaways: [
      'Raízes são os valores de x em que f(x) = 0 — os interceptos x do gráfico.',
      'Digite o lado direito como uma expressão cartesiana, abra o painel de análise e escolha Raízes para marcar cada intercepto x visível.',
      'A ferramenta só marca raízes dentro da janela atual — afaste o zoom se esperar raízes que não consegue ver.',
      'Confirme cada raiz por substituição ou com a tabela de valores, especialmente onde o gráfico apenas toca o eixo.',
      'Um gráfico que nunca encontra o eixo não tem raízes reais; o resultado correto é uma lista vazia de marcadores.',
    ],
    images: [
      {
        src: '/images/learn/find-roots-and-zeros/graph-1.png',
        alt: 'Gráfico de y = x ao quadrado menos 4 e y = x ao cubo menos 3 x com marcadores de raiz em cada intercepto x.',
        caption: 'Ambas as expressões de teste plotadas juntas: y = x² − 4 mostra raízes em x = −2 e x = 2, enquanto y = x³ − 3x mostra três raízes próximas de x = −1,732, 0 e 1,732. Observe como cada marcador fica exatamente onde sua curva cruza o eixo.',
      },
      {
        src: '/images/learn/find-roots-and-zeros/graph-2.png',
        alt: 'Gráfico da única parábola y = x ao quadrado menos 4 com marcadores de raiz em seus dois interceptos x.',
        caption: 'A primeira expressão de teste sozinha: y = x² − 4 cruza o eixo x em x = −2 e x = 2, as duas soluções de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre uma raiz e um zero?',
        a: 'São a mesma coisa: um zero de f é um valor de x com f(x) = 0, e uma raiz da equação f(x) = 0 é esse mesmo valor de x. Nosso painel de análise chama a ferramenta de Raízes; ambas as palavras significam os interceptos x.',
      },
      {
        q: 'Por que a ferramenta informa uma raiz com um valor de y minúsculo e diferente de zero?',
        a: 'As coordenadas do marcador são aproximações numéricas, então o arredondamento pode deixar um y microscópico diferente de zero. Leia-o como zero — e confirme substituindo o valor de x de volta na sua expressão.',
      },
      {
        q: 'Posso encontrar onde dois gráficos se intersectam?',
        a: 'Sim — use os marcadores de interseção do painel de análise com ambos os gráficos visíveis; ele marca os pontos que as duas curvas compartilham. Interseções de y = f(x) com a reta y = 0 são exatamente as raízes de f.',
      },
    ],
    related: [
      '/pt/learn/graph-piecewise-functions/',
      '/pt/examples/projectile-motion/',
      '/pt/graphing-calculator/',
      '/pt/scientific-calculator/',
      '/pt/math-functions/quadratic/',
      '/pt/learn/understanding-derivatives/',
    ],
  },
  {
    slug: 'graph-polar-equations',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Equações Polares em uma Calculadora Gráfica',
    description:
      'Grafique r = f(θ) na nossa calculadora: mude o tipo da expressão para polar, digite o lado direito em theta e varra θ de 0 a 2π.',
    sections: [
      {
        heading: 'A resposta direta',
        body: [
          'Uma equação polar descreve uma curva com r = f(θ): a distância r a partir da origem no ângulo θ. Para graficar uma na nossa calculadora, adicione uma expressão e mude seu tipo de cartesiano para polar, depois digite o lado direito usando theta como variável — por exemplo, 2*sin(3*theta) dá r = 2 sin(3θ). O gráfico é desenhado varrendo θ ao longo de seu intervalo, então uma imagem completa geralmente precisa de θ indo de 0 a 2π.',
          'Experimente as três expressões abaixo no modo polar: 2*sin(3*theta) desenha uma rosa de três pétalas, 1 + cos(theta) desenha uma cardioide (uma curva em forma de coração), e a constante 3 desenha um círculo de raio 3 centrado na origem. Ver as três juntas mostra como fórmulas r(θ) diferentes produzem formas completamente diferentes a partir do mesmo mecanismo.',
          'Lembre-se de que theta é uma variável reservada nesta calculadora — como x e t, ela não pode virar um controle deslizante. É exatamente o que você quer aqui: θ é o parâmetro de varredura, não um valor que você arrasta. Se precisar de um parâmetro ajustável dentro de uma fórmula polar, use um identificador livre como a, e o controle deslizante aparece automaticamente.',
        ],
      },
      {
        heading: 'Passo a passo: graficando uma rosa polar',
        body: [
          'Clique em Adicionar expressão e mude o tipo da expressão para polar — isso substitui o campo y = por um campo r =. Digite 2*sin(3*theta) no campo r, usando multiplicação explícita entre 2 e sin. Se você digitar 2sin(3theta) sem o asterisco, o analisador não entenderá, então mantenha o * em cada produto.',
          'Defina o intervalo de θ como uma varredura completa: θ de 0 a 2*pi. Um intervalo parcial desenha uma rosa parcial — útil depois para estudar como a curva é traçada, mas para a flor completa você quer os 2π inteiros. Ajuste o zoom para que a janela abranja aproximadamente −3 a 3 em ambos os eixos, já que esta rosa se estende 2 unidades a partir da origem em todas as direções.',
          'Leia o resultado: o gráfico traça três pétalas idênticas. O “3” em 3θ é o que faz três pétalas — em geral, r = a sin(nθ) com n ímpar produz n pétalas, e com n par produz 2n pétalas. Mude o 3 para 2 e observe a rosa ser redesenhada com quatro pétalas; esta é a maneira mais rápida de internalizar a regra.',
        ],
      },
      {
        heading: 'Formas polares clássicas que você deve conhecer',
        body: [
          'Uma pequena biblioteca de formas cobre a maior parte do que você encontrará. Círculos centrados na origem são constantes: r = 3 é um círculo de raio 3. Círculos que passam pela origem vêm de r = a cos(θ) ou r = a sin(θ), que dão círculos de diâmetro |a| situados ao longo do eixo x e do eixo y, respectivamente.',
          'Cardioides e limaçons vivem na família r = a ± b cos(θ) (ou sin). Quando a = b, como em 1 + cos(theta), você obtém a cardioide — uma forma de coração com sua cúspide na origem. Quando a > b, você obtém um limaçon com covinha ou convexo, sem laço interno; quando a < b, a curva desenvolve um laço interno.',
          'Rosas são r = a sin(nθ) ou r = a cos(nθ). A amplitude a define o comprimento da pétala; a frequência n define a contagem de pétalas (n pétalas para n ímpar, 2n para n par). Espirais como r = theta precisam de um intervalo de θ maior — experimente θ de 0 a 6*pi para ver a espiral se enrolar para fora.',
        ],
      },
      {
        heading: 'Dicas de janela e intervalo de θ',
        body: [
          'Gráficos polares punem janelas ruins mais do que os cartesianos, porque a curva se enrola ao redor da origem. Se sua rosa parecer cortada, afaste o zoom simetricamente até que toda a forma caiba; a janela padrão aproximadamente quadrada geralmente é a certa uma vez dimensionada. Como r pode ser negativo, a curva pode se estender no sentido oposto ao apontado por θ — isso é comportamento polar normal, não um erro.',
          'O intervalo de θ controla quanto da curva é desenhado. Uma varredura completa de 0 a 2π completa cada forma padrão; intervalos mais curtos desenham arcos parciais, o que é útil para ver como a curva é traçada. Se uma forma parecer inacabada, o intervalo é a primeira coisa a verificar.',
          'Para espirais e outras curvas que continuam crescendo com θ, estenda o intervalo em múltiplos de 2π e afaste o zoom entre as extensões. Cada volta adicionada de θ acrescenta outra volta da espiral, e você pode observar o padrão de crescimento diretamente.',
        ],
      },
      {
        heading: 'Erros comuns',
        body: [
          'O erro mais comum é digitar uma fórmula polar em uma expressão cartesiana: inserir 2*sin(3*theta) como y = 2 sin(3θ) desenha uma onda senoidal, não uma rosa, porque theta não é o eixo horizontal ali. Sempre verifique se o selo do tipo da expressão diz polar antes de julgar o resultado.',
          'O segundo é esquecer a multiplicação explícita. O motor precisa de 2*sin(3*theta), não de 2sin(3theta); precisa de cos(theta), e precisa de theta escrito por extenso — o símbolo θ digitado no teclado não é aceito. Se uma expressão mostrar um erro, os sinais de * ausentes são o primeiro suspeito.',
          'O terceiro é um intervalo de θ truncado deixando uma forma meio desenhada, o que pode parecer uma curva completamente diferente. Uma rosa de três pétalas desenhada apenas de 0 a π parece uma mancha estranha; restaure o intervalo completo de 0 a 2π e as pétalas aparecem. Quando um gráfico polar parecer errado, verifique o tipo, depois o *, depois o intervalo — nessa ordem.',
        ],
      },
    ],
    tryExpressions: ['2*sin(3*theta)', '1 + cos(theta)', '3'],
    keyTakeaways: [
      'Mude o tipo da expressão para polar e digite r como uma função de theta, por exemplo 2*sin(3*theta).',
      'Use * explícito para cada multiplicação e escreva theta por extenso — theta é reservado e não pode virar um controle deslizante.',
      'Varra θ por uma volta completa de 0 a 2π para formas padrão completas; estenda o intervalo para espirais.',
      'r = a sin(nθ) forma rosas (n pétalas para n ímpar, 2n para n par); r = a ± b cos(θ) forma cardioides e limaçons.',
      'Se um gráfico polar parecer errado, verifique primeiro o tipo da expressão, depois os sinais de * ausentes e então o intervalo de θ.',
    ],
    images: [
      {
        src: '/images/learn/graph-polar-equations/graph-1.png',
        alt: 'Gráfico polar mostrando uma rosa de três pétalas r = 2 sin(3 θ), uma cardioide r = 1 + cos θ e um círculo r = 3, todos centrados na origem.',
        caption: 'Todas as três expressões de teste no modo polar: a rosa r = 2 sin(3θ) tem três pétalas, r = 1 + cos θ traça uma cardioide, e r = 3 é um círculo de raio 3. Observe como cada fórmula produz uma forma completamente diferente a partir do mesmo mecanismo r(θ).',
      },
      {
        src: '/images/learn/graph-polar-equations/graph-2.png',
        alt: 'Gráfico polar da única expressão r = 2 sin(3 θ), uma rosa simétrica de três pétalas centrada na origem.',
        caption: 'A primeira expressão de teste sozinha: r = 2 sin(3θ) varre θ de 0 a 2π para traçar três pétalas idênticas, cada uma com 2 unidades de comprimento.',
      },
    ],
    faqs: [
      {
        q: 'Por que minha rosa tem um número de pétalas diferente do esperado?',
        a: 'Para r = a sin(nθ) ou a cos(nθ), n ímpar dá n pétalas e n par dá 2n pétalas — então n = 3 dá três pétalas, mas n = 2 dá quatro. Verifique também se θ varre uma volta completa de 0 a 2π, já que um intervalo truncado desenha uma flor parcial.',
      },
      {
        q: 'O que significa quando r é negativo?',
        a: 'Um r negativo plota o ponto na direção oposta à do ângulo θ — no ângulo θ + π em vez de θ. Este é o comportamento polar padrão e é por isso que rosas e limaçons ganham suas formas simétricas; não é um erro.',
      },
      {
        q: 'Posso animar um gráfico polar?',
        a: 'Sim — coloque um identificador livre como a dentro da fórmula (por exemplo, a*sin(3*theta)) e arraste o controle deslizante que aparece. As pétalas crescem e encolhem ao vivo, o que é uma excelente maneira de ver o que a amplitude controla.',
      },
    ],
    related: [
      '/pt/learn/graph-piecewise-functions/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/examples/polar-rose/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/cosine/',
      '/pt/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'tangent-line-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar uma Reta Tangente a uma Curva em um Ponto',
    description:
      'Desenhe a reta tangente em qualquer ponto na nossa calculadora gráfica: grafique y = f(x), abra o painel de análise e leia a inclinação.',
    sections: [
      {
        heading: 'A resposta direta',
        body: [
          'A reta tangente em um ponto de uma curva é a reta que apenas toca a curva ali e segue sua direção — sua inclinação é igual à derivada naquele ponto. Na nossa calculadora, o fluxo é: grafique y = f(x) como uma expressão cartesiana, abra o painel de análise e escolha a ferramenta de reta tangente. Clique em um ponto da curva (ou arraste o ponto ao longo dela), e a calculadora desenha a reta tangente e informa sua inclinação.',
          'Para y = x² em x = 1, a reta tangente é y = 2x − 1 com inclinação 2 — exatamente a derivada 2x avaliada em x = 1. Você não precisa calcular nada sozinho: a ferramenta mede a inclinação numericamente e a exibe. Não há fórmula nDeriv() para digitar nesta calculadora; o painel de análise é o fluxo de derivada em um ponto.',
          'Experimente as duas expressões abaixo, y = x² e y = sin(x), e execute a ferramenta de tangente em cada uma. Na parábola, a inclinação aumenta à medida que você se afasta do vértice; na onda senoidal, a inclinação oscila entre 1 e −1, ficando plana em cada pico e vale.',
        ],
      },
      {
        heading: 'Passo a passo: a tangente a y = x² em x = 1',
        body: [
          'Insira x^2 como uma expressão cartesiana e ajuste o zoom para que o ponto (1, 1) fique confortavelmente visível. Abra o painel de análise e selecione a ferramenta de reta tangente. Um ponto arrastável aparece na curva — arraste-o até que sua coordenada x indique 1.',
          'Leia o resultado: o painel mostra a reta tangente e sua inclinação no ponto. Para y = x² em x = 1, você deve ver inclinação 2 e a reta y = 2x − 1. Verifique com cálculo se souber: a derivada de x² é 2x, e 2(1) = 2. A ferramenta e a teoria concordam.',
          'Arraste o ponto ao longo da curva e observe a inclinação se atualizar ao vivo. Em x = 0, a inclinação indica 0 e a tangente é horizontal; em x = −1, a inclinação é −2. Esse arrastar ao vivo é a maneira mais rápida de construir intuição sobre como a derivada muda ao longo de uma curva.',
        ],
      },
      {
        heading: 'O que a inclinação está dizendo',
        body: [
          'O número de inclinação que a ferramenta informa é a taxa de variação instantânea da função naquele ponto — o valor da derivada f′(x) ali. Uma inclinação de 2 em x = 1 significa que a função está subindo 2 unidades de y por unidade de x naquele instante; uma inclinação de −0,5 significaria que ela está caindo suavemente.',
          'Onde a inclinação indica 0, a tangente é horizontal e você encontrou um ponto estacionário — um mínimo local, máximo local ou patamar. Em y = x², a inclinação zero fica no vértice (0, 0), o mínimo global. Confira com os marcadores de mínimo/máximo locais do painel de análise: os marcadores de extremo e os pontos de inclinação zero devem coincidir.',
          'Para y = sin(x), arraste o ponto da tangente por um período completo e observe a inclinação traçar a forma de cos(x): 1 em x = 0, 0 no pico π/2, −1 em x = π, 0 no vale 3π/2. Você está observando a função derivada sendo amostrada ponto a ponto — esta é a ideia por trás do gráfico de derivada numérica que o painel de análise também pode desenhar.',
        ],
      },
      {
        heading: 'Retas tangentes em outras curvas',
        body: [
          'A ferramenta funciona em qualquer curva suave que você consiga graficar. Em y = sin(x), as tangentes nos picos e vales são horizontais, com inclinação 0, e nos cruzamentos com zero a inclinação é ±1 — os pontos mais íngremes da onda. Em uma cúbica como y = x³ − 3x, você pode encontrar os dois pontos estacionários onde a tangente fica plana.',
          'Inclinações íngremes merecem uma verificação com o zoom afastado: uma inclinação informada de 50 parece quase vertical em uma janela padrão, o que está correto — a reta realmente é muito íngreme. Se a reta desenhada parecer errada, ajuste o zoom para enquadrar a vizinhança do ponto e ela se resolverá.',
          'Retas tangentes também são como você lineariza: perto do ponto de tangência, a reta é uma boa aproximação da curva. Aproxime bastante o zoom no ponto e a curva e sua tangente se tornam visualmente indistinguíveis — essa “linearidade local” é toda a razão pela qual as retas tangentes importam no cálculo.',
        ],
      },
      {
        heading: 'Onde as tangentes falham',
        body: [
          'A ferramenta precisa de um ponto suave. Em um canto agudo — o vértice de y = abs(x) em x = 0, ou qualquer canto de um gráfico por partes — não há uma única reta tangente, porque a curva chega com uma inclinação e sai com outra. A resposta honesta ali é que a derivada não existe, e nenhuma tangente desenhada é a correta.',
          'O mesmo vale em descontinuidades: um salto no gráfico não tem tangente no ponto do salto. E em um trecho quase vertical da curva, a tangente seria vertical, com inclinação indefinida — esses casos são melhor estudados com a forma paramétrica.',
          'Quando a ferramenta se comporta de forma inesperada — o ponto salta, ou a inclinação oscila — aproxime o zoom nessa vizinhança primeiro. Geralmente a curva tem um canto, uma cúspide ou um trecho quase vertical ali, e a aproximação revela exatamente por que uma única tangente não pode existir.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)'],
    keyTakeaways: [
      'Grafique y = f(x), abra o painel de análise e escolha a ferramenta de reta tangente; clique ou arraste um ponto na curva.',
      'A inclinação informada é a derivada naquele ponto — nenhuma fórmula nDeriv() é necessária.',
      'Uma inclinação de 0 significa uma tangente horizontal: um mínimo local, máximo ou patamar — confira com os marcadores de mínimo/máximo.',
      'Arrastar o ponto ao longo da curva mostra como a derivada muda; em sin(x), ela traça a forma de cos(x).',
      'Cantos, cúspides e saltos não têm uma única reta tangente — a derivada não existe ali.',
    ],
    images: [
      {
        src: '/images/learn/tangent-line-at-a-point/graph-1.png',
        alt: 'Gráficos de y = x ao quadrado e y = sin x nos mesmos eixos, com uma reta tangente desenhada em cada curva.',
        caption: 'Ambas as expressões de teste plotadas juntas: a parábola y = x² e a onda y = sin(x). Use a ferramenta de tangente em qualquer uma das curvas — observe que as tangentes da parábola ficam mais íngremes longe do vértice, enquanto as tangentes da onda senoidal se achatam em cada pico e vale.',
      },
      {
        src: '/images/learn/tangent-line-at-a-point/graph-2.png',
        alt: 'Gráfico da única parábola y = x ao quadrado com uma reta tangente desenhada no ponto (1, 1).',
        caption: 'A primeira expressão de teste sozinha: y = x² com sua tangente em x = 1. A tangente tem inclinação 2, igual à derivada 2x avaliada em x = 1.',
      },
    ],
    faqs: [
      {
        q: 'Como a inclinação da tangente se relaciona com a derivada?',
        a: 'São o mesmo número: a inclinação da reta tangente em x = a é a derivada f′(a). A ferramenta mede essa inclinação numericamente, então você obtém o valor da derivada no ponto sem derivar à mão.',
      },
      {
        q: 'Posso obter a equação da reta tangente, não apenas a inclinação?',
        a: 'Sim — o painel de análise informa a própria reta tangente, a partir da qual você pode ler a equação na forma inclinação-intercepto. Para y = x² em x = 1, ela é y = 2x − 1.',
      },
      {
        q: 'Por que a tangente parece errada em um canto agudo?',
        a: 'Um canto tem duas inclinações laterais diferentes, então nenhuma reta única é tangente ali — a derivada não existe naquele ponto. Aproxime o zoom e você verá a curva chegando e saindo em ângulos diferentes.',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/graph-piecewise-functions/',
      '/pt/math-functions/cubic/',
      '/pt/scientific-calculator/',
      '/pt/math-functions/quadratic/',
    ],
  },
  {
    slug: 'function-transformations',
    reviewedOn: '2026-11-28',
    title: 'Como Transformar Funções: Deslocamentos, Estiramentos e Reflexões em uma Calculadora Gráfica',
    description:
      'Desloque, estire e reflita funções na nossa calculadora: grafique a base, adicione controles h, k e a e veja y = a·f(x − h) + k mudar ao arrastar.',
    sections: [
      {
        heading: 'A resposta direta',
        body: [
          'Transformar uma função significa mudar seu gráfico de uma forma previsível: deslocá-lo para a esquerda, direita, cima ou baixo; esticá-lo ou comprimi-lo; ou refleti-lo. A fórmula mestra é y = a · f(b(x − h)) + k aplicada a qualquer função base f. Na nossa calculadora, a maneira mais rápida de aprender isso é com controles deslizantes: digite a função base, depois digite a versão transformada usando identificadores livres como h, k e a — eles se tornam automaticamente controles deslizantes arrastáveis, e o gráfico se transforma ao vivo enquanto você arrasta.',
          'Comece com a base y = x² das expressões abaixo. Adicione y = (x - 2)^2 e observe a parábola deslizar 2 unidades para a direita; adicione y = x^2 + 3 e ela desliza 3 unidades para cima; adicione y = 2*x^2 e ela se estreita; adicione y = -x^2 e ela vira de cabeça para baixo. Cada mudança isola uma transformação, que é exatamente como você deve estudá-las — uma de cada vez.',
          'A versão com controle deslizante é ainda melhor para a intuição: digite (x - h)^2 com h como identificador livre, arraste h de −5 a 5, e a parábola desliza horizontalmente. A direção às vezes surpreende as pessoas — (x − 2)² desloca para a direita, não para a esquerda — e vê-la se mover ao vivo fixa a regra muito melhor do que memorizá-la.',
        ],
      },
      {
        heading: 'Deslocamentos: movendo o gráfico com h e k',
        body: [
          'Deslocamentos horizontais vêm de dentro da função: y = f(x − h) move o gráfico h unidades para a direita, e y = f(x + h) o move h unidades para a esquerda. A parte contraintuitiva é o sinal — (x − 2)² é a parábola deslocada 2 para a direita, porque o valor que antes ocorria em x = 0 agora ocorre em x = 2. Arraste o controle deslizante de h em (x - h)^2 e confirme: h positivo move para a direita.',
          'Deslocamentos verticais vêm de fora: y = f(x) + k move o gráfico k unidades para cima, y = f(x) − k o move para baixo. Estes se comportam exatamente como você espera — x^2 + 3 eleva o vértice de (0, 0) para (0, 3). Combine ambos para y = (x - h)^2 + k e arraste h e k independentemente: o vértice cai em (h, k), que é a maneira mais rápida de ler qualquer parábola deslocada.',
          'Um erro comum é colocar o deslocamento no lugar errado: (x − 2)² não é x² − 2, e x² − 4 desloca a parábola 4 para baixo em vez de para a esquerda ou para a direita. Grafique x^2 - 4 e (x - 2)^2 juntas para ver a diferença — uma se move verticalmente, a outra horizontalmente, e a distinção é inconfundível.',
        ],
      },
      {
        heading: 'Estiramentos e compressões: o multiplicador a',
        body: [
          'Estiramento e compressão verticais vêm da multiplicação de toda a função: y = a · f(x). Quando |a| > 1, o gráfico se estica verticalmente para longe do eixo x — 2*x^2 é mais estreita e mais íngreme que x². Quando 0 < |a| < 1, ele se comprime em direção ao eixo — 0.5*x^2 é mais larga e mais plana. Os interceptos x não se movem; apenas os valores de y são escalados.',
          'Estiramento e compressão horizontais vêm da multiplicação interna: y = f(bx). Aqui o efeito é invertido em relação à intuição: y = (2*x)^2 comprime a parábola horizontalmente (simplifica para 4x², um estiramento vertical por 4), enquanto y = (0.5*x)^2 a estica horizontalmente. A regra é que substituir x por bx escala as distâncias horizontais por 1/b.',
          'Use um controle deslizante para a em a*x^2 e arraste de 0,2 a 3 para sentir o escalonamento vertical continuamente. Observe que o vértice nunca se move — o escalonamento vertical gira em torno dos interceptos x. Depois experimente a*(x - h)^2 + k com os três controles deslizantes: você agora controla a posição e a forma da parábola completamente, que é a habilidade geral por trás da leitura de qualquer quadrática transformada.',
        ],
      },
      {
        heading: 'Reflexões: virando o gráfico',
        body: [
          'Uma reflexão em torno do eixo x vem da negação de toda a função: y = −f(x) inverte cada valor de y, então -x^2 é a parábola de cabeça para baixo, com seu máximo na origem. Uma reflexão em torno do eixo y vem da negação interna: y = f(−x) inverte esquerda e direita — para x² isso parece idêntico porque a parábola é simétrica, então teste em uma base assimétrica como x³, onde (-x)^3 espelha visivelmente.',
          'Reflexões se combinam com as outras transformações sem interferência: y = -(x - 2)^2 + 1 é a parábola deslocada 2 para a direita, virada de cabeça para baixo e elevada 1 — vértice em (2, 1), abrindo para baixo. Construa-a uma transformação de cada vez com controles deslizantes para ver cada etapa acontecer.',
          'Erros de sinal são a armadilha clássica: −x² (negar depois de elevar ao quadrado) é a reflexão, enquanto (−x)² é igual a x² e não faz nada. A calculadora segue a ordem padrão das operações, então -x^2 significa −(x²). Se sua “reflexão” parecer inalterada, verifique os parênteses.',
        ],
      },
      {
        heading: 'A ordem importa: lendo y = a·f(b(x − h)) + k',
        body: [
          'Quando várias transformações se combinam, leia-as de dentro para fora. Em y = 2*(x - 3)^2 + 1: o (x − 3) desloca 3 para a direita, o 2 estica verticalmente por 2, e o +1 desloca 1 para cima. Trabalhe a partir do x para fora: mudanças horizontais primeiro (deslocamentos, depois escala horizontal), depois mudanças verticais (escala vertical, depois deslocamento vertical).',
          'A forma fatorada importa para transformações horizontais. y = (2*x - 6)^2 deve ser lida como (2*(x - 3))^2 — uma compressão horizontal por 2 e um deslocamento de 3 para a direita — não um deslocamento de 6. Sempre fatore o multiplicador interno antes de ler o deslocamento; graficar as formas fatorada e não fatorada juntas confirma que são idênticas.',
          'Como exercício final, tome qualquer base das expressões de teste e preveja o gráfico de uma versão transformada antes de digitá-la: escolha o deslocamento, o estiramento e a reflexão, esboce mentalmente, depois insira e confira. Quando sua previsão coincidir com a tela três vezes seguidas, você realmente aprendeu transformações — não as memorizou.',
        ],
      },
    ],
    tryExpressions: ['x^2', '(x - 2)^2', '2*x^2', '-x^2'],
    keyTakeaways: [
      'y = f(x − h) + k desloca o gráfico: h o move para a direita (contraintuitivamente), k o move para cima — o vértice de (x − h)² + k fica em (h, k).',
      'y = a·f(x) escala verticalmente (|a| > 1 estica, |a| < 1 comprime); y = f(bx) escala as distâncias horizontais por 1/b.',
      'y = −f(x) reflete em torno do eixo x; y = f(−x) reflete em torno do eixo y.',
      'Identificadores livres como h, k e a se tornam controles deslizantes arrastáveis — arraste-os para observar cada transformação ao vivo.',
      'Leia transformações combinadas de dentro para fora, e fatore os multiplicadores horizontais antes de ler o deslocamento.',
    ],
    images: [
      {
        src: '/images/learn/function-transformations/graph-1.png',
        alt: 'Quatro parábolas: y = x ao quadrado, y = (x − 2) ao quadrado deslocada para a direita, y = 2 x ao quadrado estreitada, y = −x ao quadrado invertida.',
        caption: 'Todas as quatro expressões de teste plotadas juntas: a parábola base y = x² junto com suas versões deslocada para a direita, esticada verticalmente e refletida. Observe como cada transformação muda a forma ou a posição mantendo o caráter parabólico.',
      },
      {
        src: '/images/learn/function-transformations/graph-2.png',
        alt: 'Gráfico da única parábola base y = x ao quadrado com seu vértice na origem.',
        caption: 'A primeira expressão de teste sozinha: a função base y = x², o ponto de partida de cada transformação deste artigo.',
      },
    ],
    faqs: [
      {
        q: 'Por que (x − 2)² desloca para a direita em vez de para a esquerda?',
        a: 'Porque o gráfico se move de modo que cada valor de y ocorra onde a expressão interna é igual ao que costumava ser: (x − 2)² é zero em x = 2, onde x² era zero em x = 0 — toda a forma se moveu 2 para a direita. Arrastar o controle deslizante de h em (x - h)^2 mostra isso ao vivo.',
      },
      {
        q: 'Qual é a diferença entre 2x² e (2x)²?',
        a: '2x² multiplica a saída por 2 (um estiramento vertical), enquanto (2x)² eleva 2x ao quadrado para dar 4x² — equivalente a um estiramento vertical por 4, ou uma compressão horizontal por 2. Os parênteses decidem se o 2 escala a entrada ou a saída.',
      },
      {
        q: 'As transformações mudam o domínio e a imagem?',
        a: 'Deslocamentos e estiramentos podem mudar a imagem: x² tem imagem y ≥ 0, mas −x² + 3 tem imagem y ≤ 3. Transformações horizontais nunca mudam a imagem, e deslocamentos verticais nunca mudam quais valores de x são permitidos — o domínio de um polinômio permanece todos os números reais.',
      },
    ],
    related: [
      '/pt/learn/graph-piecewise-functions/',
      '/pt/learn/tangent-line-at-a-point/',
      '/pt/math-functions/cubic/',
      '/pt/math-functions/quadratic/',
      '/pt/scientific-calculator/',
      '/pt/learn/parametric-vs-cartesian/',
    ],
  },
  {
    slug: 'find-local-minimum-and-maximum',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar Valores de Mínimo e Máximo Local em uma Calculadora Gráfica',
    description:
      'Plote sua função na calculadora gráfica, use a ferramenta de extremos do painel de análise e leia as coordenadas exatas de mínimo e máximo local.',
    sections: [
      {
        heading: 'A resposta direta: plote, abra o painel de análise, escolha a ferramenta de extremos',
        body: [
          'Um máximo local é o ponto mais alto de um gráfico em sua vizinhança imediata — um pico. Um mínimo local é o ponto mais baixo em sua vizinhança — um vale. Nesta calculadora gráfica, a maneira mais rápida de encontrá-los é a ferramenta de extremos do painel de análise: digite sua função (por exemplo, x^3 - 3*x), abra o painel de análise, escolha o marcador de mínimo/máximo local e clique perto do pico ou vale. Um marcador cai sobre o ponto exato e informa suas coordenadas — para x^3 - 3*x, você verá um máximo local em (-1, 2) e um mínimo local em (1, -2).',
          'Este é o equivalente integrado dos recursos de mínimo e máximo de uma calculadora portátil: em uma TI-84, você pressionaria 2nd → TRACE → 3:minimum ou 4:maximum e seguiria em direção a cada ponto; aqui você simplesmente abre o painel de análise, escolhe a ferramenta de extremos, e o marcador encontra o extremo para você depois que você clica nas proximidades. O restante deste artigo percorre todo o fluxo, como ler o resultado corretamente e como verificá-lo com a derivada.',
        ],
      },
      {
        heading: 'Passo a passo nesta calculadora',
        body: [
          '1. Insira a função. Digite o lado direito em uma nova expressão cartesiana — para este passo a passo, use x^3 - 3*x. Use ^ para potências e * explícito para multiplicação. O gráfico é desenhado imediatamente. 2. Enquadre o ponto. Se o pico ou vale estiver fora da tela, ajuste a janela (afaste o zoom ou desloque a vista) até conseguir vê-lo. O marcador precisa de um extremo visível para se fixar. 3. Abra o painel de análise e escolha a ferramenta de mínimo/máximo local (extremos). Clique no gráfico perto do pico desejado. O marcador se fixa no ponto mais alto próximo e exibe suas coordenadas x e y. 4. Repita para o vale. Para x^3 - 3*x, você deve ler um máximo local de y = 2 em x = -1 e um mínimo local de y = -2 em x = 1.',
          'Por que clicar nas proximidades importa: a ferramenta procura para fora a partir de onde você clica e se fixa no primeiro extremo que encontra. Se um gráfico tiver vários picos, aproxime um pouco o zoom e clique perto daquele que você quer, ou o marcador pode se fixar em um pico vizinho.',
        ],
      },
      {
        heading: 'Local vs. global: leia o marcador corretamente',
        body: [
          'Um máximo local é o ponto mais alto perto dele — não necessariamente o ponto mais alto de todo o gráfico. A ferramenta de extremos informa extremos locais, então leia cada marcador com isso em mente. Por exemplo, x^4 - 4*x^2 tem um máximo local de 0 em x = 0, mas seus mínimos locais são -4 em x ≈ ±1,414, e o gráfico desce até -4. O mínimo global aqui é -4, encontrado nos dois mínimos locais — e um marcador apenas no pico jamais diria isso a você.',
          'Se você só se importa com um intervalo fechado, digamos [-2, 2], lembre-se de que a ferramenta não sinalizará as extremidades: o máximo global em um intervalo fechado pode estar em uma extremidade, onde não há pico para o marcador encontrar. Abra a tabela de valores, leia os valores de y nas extremidades e compare-os com os extremos marcados antes de declarar um vencedor global.',
        ],
      },
      {
        heading: 'A verificação com a derivada: tangentes horizontais e mudanças de sinal',
        body: [
          'Todo extremo local interior fica onde a reta tangente se torna plana. Abra a ferramenta de reta tangente do painel de análise, coloque uma tangente no ponto marcado, e você verá uma reta horizontal — a derivada é zero ali. Para x^3 - 3*x, a tangente em x = -1 e em x = 1 é perfeitamente plana, confirmando ambos os marcadores.',
          'Você também pode plotar a própria derivada. Insira 3*x^2 - 3 (a derivada de x^3 - 3*x) como uma segunda expressão: ela é negativa entre x = -1 e x = 1 e positiva fora, cruzando zero exatamente nos extremos marcados. Essa mudança de sinal — de crescente para decrescente em um máximo, de decrescente para crescente em um mínimo — é a assinatura matemática de um extremo local, e ver a derivada cruzar zero exatamente onde seu marcador está é a confirmação mais forte disponível.',
        ],
      },
      {
        heading: 'Quando o marcador erra (e como corrigir)',
        body: [
          'Três situações confundem a ferramenta. Primeiro, um canto agudo ou cúspide — pense em abs(x) em x = 0 — é um mínimo local genuíno, mas o marcador pode não se fixar nele porque a ferramenta procura um pico suave; a tabela de valores resolve isso. Segundo, um trecho plano: um segmento constante não tem um único ponto mais alto, então não espere marcador ali. Terceiro, um problema de janela: se o extremo estiver fora da janela visível, a ferramenta não tem nada a encontrar — afaste o zoom ou desloque a vista até que o pico ou vale esteja na tela, depois clique perto dele.',
          'Se dois extremos estiverem próximos um do outro, aproxime o zoom antes de clicar para que o marcador se fixe no pretendido. E se um marcador cair em um lugar inesperado, verifique os valores de y na tabela de valores em valores de x próximos; uma verificação numérica rápida leva segundos e detecta cliques errados.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^4 - 4*x^2'],
    keyTakeaways: [
      'Um máximo local é um pico e um mínimo local é um vale em sua vizinhança; a ferramenta de extremos do painel de análise os encontra.',
      'Clique perto do pico ou vale — o marcador se fixa e informa as coordenadas x e y exatas.',
      'Os marcadores informam extremos locais; em um intervalo fechado, compare com os valores das extremidades para uma resposta global.',
      'Uma tangente horizontal e uma mudança de sinal da derivada confirmam cada extremo genuíno.',
      'Ajuste o zoom para que o ponto fique visível, e use a tabela de valores para cantos, cúspides e trechos planos.',
    ],
    images: [
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-1.png',
        alt: 'Gráficos de x^3 - 3x e x^4 - 4x^2 em um plano cartesiano, cada um com picos e vales visíveis',
        caption:
          'As funções x^3 - 3x e x^4 - 4x^2 plotadas juntas. Observe os picos e vales de cada curva — estes são os extremos locais que a ferramenta de marcadores do painel de análise localiza.',
      },
      {
        src: '/images/learn/find-local-minimum-and-maximum/graph-2.png',
        alt: 'Gráfico de x^3 - 3x mostrando um máximo local em (-1, 2) e um mínimo local em (1, -2)',
        caption:
          'x^3 - 3x sozinho. O máximo local fica em (-1, 2) e o mínimo local em (1, -2) — clique perto de qualquer um dos pontos com a ferramenta de extremos para marcá-lo.',
      },
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre um máximo local e um máximo global?',
        a: 'Um máximo local é o ponto mais alto em sua vizinhança; um máximo global é o ponto mais alto em qualquer lugar do domínio ou intervalo que importa para você. A ferramenta de extremos encontra extremos locais. Para uma resposta global em um intervalo fechado, verifique também os valores de y nas extremidades com a tabela de valores.',
      },
      {
        q: 'A ferramenta diz que não há mínimo, mas consigo ver um vale. Por quê?',
        a: 'Muito provavelmente o vale está fora da janela visível — afaste o zoom ou desloque a vista até que ele esteja na tela, depois clique perto dele. Se o vale for um canto agudo (como o vértice de abs(x)), o marcador pode não se fixar nele; use a tabela de valores.',
      },
      {
        q: 'Uma função pode ter um máximo local e um mínimo local no mesmo valor de x?',
        a: 'Não — um único ponto não pode ser ao mesmo tempo um pico e um vale. Mas valores diferentes de x podem compartilhar o mesmo valor de y, como os dois mínimos de x^4 - 4*x^2, ambos em y = -4.',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/tangent-line-at-a-point/',
      '/pt/learn/graphing-inequalities/',
      '/pt/math-functions/cubic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-inverse-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções Inversas em uma Calculadora Gráfica',
    description:
      'Grafique uma função, sua inversa e a reta y = x para ver a simetria de reflexão. Aprenda o método de trocar e resolver e o teste da reta horizontal.',
    sections: [
      {
        heading: 'A resposta direta: reflita o gráfico sobre a reta y = x',
        body: [
          'A inversa de uma função desfaz o que ela fez: se uma função transforma 2 em 8, sua inversa transforma 8 de volta em 2. Graficamente, a inversa é a imagem espelhada do gráfico original sobre a reta diagonal y = x. Então, para graficar uma inversa nesta calculadora, digite a função (por exemplo, x^3), digite x como uma segunda expressão para desenhar a reta espelho e digite a fórmula da inversa — aqui, cbrt(x) — como uma terceira expressão. Você verá duas curvas que são reflexos perfeitos uma da outra sobre a diagonal.',
          'Para obter a fórmula da inversa, troque x por y e resolva para y. Para y = x^3, a troca dá x = y^3, então y = cbrt(x) — digite cbrt(x). Para y = 2*x + 1, a troca dá x = 2*y + 1, então y = (x - 1)/2 — digite (x - 1)/2. A calculadora faz o gráfico; você faz a única linha de álgebra.',
        ],
      },
      {
        heading: 'Passo a passo nesta calculadora',
        body: [
          '1. Digite a função original como uma expressão cartesiana, por exemplo, x^3. 2. Digite x em um novo campo de expressão. Isso desenha a reta y = x — o espelho de que seu olho precisa para julgar a reflexão. 3. Digite a fórmula da inversa: cbrt(x). Observe as duas curvas: escolha qualquer ponto em x^3, como (2, 8), e verifique que (8, 2) está em cbrt(x). Essa troca de coordenadas — (a, b) vira (b, a) — é exatamente o que a reflexão sobre y = x faz.',
          'Para um exemplo linear, digite 2*x + 1, depois x e depois (x - 1)/2. As duas retas se cruzam na diagonal y = x e espelham uma à outra sobre ela. Se elas não parecerem simétricas, confira novamente sua álgebra da troca — a maioria dos erros ao graficar inversas são erros de álgebra, não erros da calculadora.',
        ],
      },
      {
        heading: 'Quando uma função não tem inversa: o teste da reta horizontal',
        body: [
          'Uma função só tem inversa se nunca repetir um valor de y: toda reta horizontal deve cruzar seu gráfico no máximo uma vez. Digite x^2 e depois digite 4 como outra expressão para desenhar a reta horizontal y = 4 — ela cruza a parábola duas vezes, em x = -2 e x = 2. Não existe inversa para toda a função x^2, porque desfazer 4 teria de dar duas respostas ao mesmo tempo.',
          'A solução é uma restrição de domínio: fique só com metade da parábola e ela se torna invertível. Digite a metade restrita como uma expressão paramétrica — x = t, y = t^2 — com o intervalo de t definido como [0, 10], o que desenha apenas a metade direita. Depois digite sqrt(x) como uma expressão cartesiana. A meia parábola e sqrt(x) espelham uma à outra de forma limpa sobre y = x.',
        ],
      },
      {
        heading: 'Conferindo seu trabalho com a tabela de valores',
        body: [
          'Abra a tabela de valores das duas expressões e compare as colunas. Para x^3 e cbrt(x), a tabela mostra x^3 transformando 2 em 8, enquanto cbrt(x) transforma 8 em 2 — cada tabela é a outra com as colunas trocadas. Se suas duas tabelas não mostrarem essa troca, a fórmula que você digitou não é a inversa.',
          'Uma segunda verificação é a composição. Digite (cbrt(x))^3 como uma expressão de teste — ela é igual a x, então seu gráfico deve ficar exatamente sobre a reta y = x que você já desenhou. Se ficar, sua inversa está correta.',
        ],
      },
      {
        heading: 'Armadilhas: domínios, valores principais e a troca esquecida',
        body: [
          'Três erros aparecem sem parar. Primeiro, esquecer de trocar: digitar a fórmula original uma segunda vez em vez da versão resolvida para y dá duas cópias da mesma curva, não uma reflexão. Segundo, o domínio: sqrt(x) e log(x) são indefinidas para x não positivo nesta calculadora, então seus gráficos simplesmente param ali — a metade que falta é o comportamento correto, não um erro. Terceiro, a trigonometria inversa: asin, acos e atan retornam apenas valores principais — asin(0.5) é π/6, e não todos os ângulos cujo seno é 0.5 — então a inversa que você grafica cobre um único ramo.',
          'Combine a visualização da reflexão com a tabela de valores sempre que o domínio ou a imagem de uma função for restrito, e o gráfico sempre dirá a verdade.',
        ],
      },
    ],
    tryExpressions: ['x^3', 'cbrt(x)', 'x'],
    keyTakeaways: [
      'O gráfico de uma inversa é a imagem espelhada do original sobre a reta y = x.',
      'Troque x por y, resolva para y e digite essa fórmula — x^3 vira cbrt(x).',
      'Digite x como uma expressão própria para desenhar a reta espelho e julgar a simetria.',
      'Uma função que falha no teste da reta horizontal, como x^2, não tem inversa completa — restrinja o domínio primeiro.',
      'Verifique com a tabela de valores: as colunas de entrada e saída devem estar trocadas.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-functions/graph-1.png',
        alt: 'Gráficos de x^3, sua inversa cbrt(x) e a reta diagonal y = x, simétricos sobre a diagonal',
        caption:
          'x^3, cbrt(x) e a reta y = x plotados juntos. Note como as duas curvas espelham uma à outra sobre a diagonal — a aparência característica de uma função e sua inversa.',
      },
      {
        src: '/images/learn/graph-inverse-functions/graph-2.png',
        alt: 'Gráfico de x^3, uma curva cúbica estritamente crescente que passa pela origem',
        caption:
          'x^3 sozinho. Como ele passa no teste da reta horizontal, tem uma inversa completa — a reflexão que você vê quando cbrt(x) é adicionado.',
      },
    ],
    faqs: [
      {
        q: 'Preciso graficar a reta y = x também?',
        a: 'Não necessariamente — a inversa grafica bem sem ela. Mas a diagonal torna a reflexão visível à primeira vista e ajuda você a perceber erros de álgebra na fórmula trocada.',
      },
      {
        q: 'Por que meu gráfico da inversa parece só metade de uma curva?',
        a: 'Restrições de domínio. sqrt(x) e log(x) são indefinidas para x não positivo, então seus gráficos param no eixo y. Essa metade que falta é o gráfico correto, não um erro.',
      },
      {
        q: 'Posso graficar a inversa de x^2?',
        a: 'Não toda ela — x^2 falha no teste da reta horizontal, então não existe uma única inversa. Restrinja o domínio primeiro: digite a metade direita como a expressão paramétrica x = t, y = t^2 com intervalo de t [0, 10], e grafique sua inversa sqrt(x).',
      },
    ],
    related: [
      '/pt/learn/function-transformations/',
      '/pt/learn/what-is-a-function/',
      '/pt/learn/graphing-inequalities/',
      '/pt/learn/graph-piecewise-functions/',
      '/pt/math-functions/cubic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'find-intersection-of-two-graphs',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar a Interseção de Dois Gráficos em uma Calculadora Gráfica',
    description:
      'Resolva equações graficamente: plote os dois lados de f(x) = g(x), use os marcadores de interseção no painel de análise e leia as soluções no gráfico.',
    sections: [
      {
        heading: 'A resposta direta: pontos de interseção são soluções gráficas',
        body: [
          'Onde dois gráficos se cruzam, as duas funções compartilham o mesmo x e o mesmo y — então cada ponto de interseção é uma solução da equação f(x) = g(x). Nesta calculadora: digite as duas funções como expressões separadas (por exemplo, x^2 e -x + 3), abra o painel de análise, escolha a ferramenta de interseção e clique perto do cruzamento. Um marcador informa as coordenadas. Aqui você encontrará duas interseções: aproximadamente (1.303, 1.697) e (-2.303, 5.303).',
          'Cada ponto marcado é uma solução completa: substitua x ≈ 1.303 em qualquer uma das fórmulas e você obtém y ≈ 1.697. Se você só precisa dos valores de x — o objetivo usual ao resolver uma equação — leia a coordenada x do marcador e ignore o y.',
        ],
      },
      {
        heading: 'Passo a passo nesta calculadora',
        body: [
          '1. Digite cada lado como sua própria expressão: x^2 em um campo, -x + 3 no seguinte. Os dois gráficos são desenhados em cores diferentes. 2. Enquadre os dois cruzamentos. Desloque ou amplie a vista até que cada interseção esteja visível; o marcador só pode se fixar no que está na tela. 3. Abra o painel de análise e escolha a ferramenta de interseção. Clique perto do primeiro cruzamento — o marcador se fixa e mostra as coordenadas. Repita perto do segundo. 4. Anote os resultados: (≈1.303, 1.697) e (≈-2.303, 5.303).',
          'Se os gráficos se cruzarem mais de duas vezes, trabalhe neles um de cada vez, clicando perto de cada um. Amplie regiões cheias para que o marcador pegue o cruzamento que você quer, e não o vizinho.',
        ],
      },
      {
        heading: 'Resolvendo equações do jeito gráfico',
        body: [
          'Qualquer equação em uma variável pode ser resolvida assim: coloque o lado esquerdo em um campo de expressão e o lado direito em outro, depois faça a interseção entre eles. Para resolver 2*x + 1 = 8, digite 2*x + 1 e digite 8 (uma expressão constante desenha uma reta horizontal). A única interseção fica em (3.5, 8) — e x = 3.5 é a solução, pois 2(3.5) + 1 = 8.',
          'Esta é a forma honesta de usar uma calculadora gráfica como resolvedora de equações: você não está digitando a equação em uma caixa de resolução, está encontrando onde dois gráficos se encontram. Confirme com a tabela de valores: em x = 3.5, as duas expressões valem 8.',
        ],
      },
      {
        heading: 'Lendo casos complicados: toques, desencontros e gráficos extras',
        body: [
          'Nem todo par de gráficos se comporta de forma organizada. Gráficos tangentes se tocam em um ponto sem se cruzar — a ferramenta de interseção ainda o marca, e ele continua contando como uma solução (uma raiz repetida, como x^2 encontrando y = 0 na origem). Retas paralelas nunca se encontram: nenhum marcador aparece, o que informa corretamente que não há solução. E se dois gráficos coincidem em toda parte, todo ponto é uma interseção — infinitas soluções.',
          'Com três ou mais gráficos na tela, a ferramenta faz a interseção de pares: clique perto do cruzamento das duas curvas que você quer. Se o marcador ficar pegando o par errado, oculte as expressões extras temporariamente e trabalhe só com as duas de que você precisa.',
        ],
      },
      {
        heading: 'Obtendo coordenadas precisas todas as vezes',
        body: [
          'O marcador é um método numérico, então dê a ele boas condições. Primeiro, amplie a vista: um marcador colocado em uma janela ampla é aproximado, enquanto ampliar bem perto do cruzamento antes de clicar afina as coordenadas informadas. Segundo, confira com a álgebra ou com a tabela de valores quando a precisão importar — as interseções exatas de x^2 e -x + 3 vêm de resolver x^2 + x - 3 = 0, o que dá x = (-1 ± √13)/2, ou seja, x ≈ 1.303 e x ≈ -2.303.',
          'Terceiro, observe a janela: interseções fora da janela visível nunca são encontradas, então um resultado de “sem interseção” em uma vista ampliada pode significar apenas que o cruzamento está fora da tela. Afaste o zoom, desloque a vista e tente de novo antes de concluir que os gráficos nunca se encontram.',
        ],
      },
    ],
    tryExpressions: ['x^2', '-x + 3', '8'],
    keyTakeaways: [
      'Um ponto de interseção satisfaz as duas funções ao mesmo tempo — é uma solução gráfica de f(x) = g(x).',
      'Digite os dois lados separadamente, abra o painel de análise, escolha a ferramenta de interseção e clique perto do cruzamento.',
      'Para resolver uma equação em uma variável, grafique cada lado e faça a interseção; a coordenada x é a solução.',
      'Um toque ainda conta como solução (raiz repetida); nenhum marcador significa nenhuma solução.',
      'Amplie a vista para ganhar precisão e verifique com a tabela de valores ou com a álgebra quando a precisão importar.',
    ],
    images: [
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-1.png',
        alt: 'Gráficos de x^2, -x + 3 e da reta horizontal y = 8 em um plano cartesiano',
        caption:
          'x^2, -x + 3 e a reta y = 8 plotados juntos. A parábola e a reta inclinada se cruzam duas vezes — cada cruzamento é uma solução de x^2 = -x + 3.',
      },
      {
        src: '/images/learn/find-intersection-of-two-graphs/graph-2.png',
        alt: 'Gráfico da parábola x^2 abrindo para cima, com vértice na origem',
        caption:
          'x^2 sozinho. Adicionar uma segunda expressão, como -x + 3, transforma a imagem em um resolvedor gráfico de equações.',
      },
    ],
    faqs: [
      {
        q: 'E se os gráficos se intersectarem mais de uma vez?',
        a: 'Marque-os um de cada vez: clique perto de cada cruzamento separadamente e anote as coordenadas de cada marcador. Amplie regiões cheias para que o marcador se fixe no cruzamento pretendido.',
      },
      {
        q: 'A ferramenta não encontrou nada, mas os gráficos claramente se cruzam. Por quê?',
        a: 'O cruzamento provavelmente está fora da janela visível. Afaste o zoom ou desloque a vista até que a interseção esteja na tela e clique perto dela.',
      },
      {
        q: 'O valor de y da interseção é útil alguma vez, ou só o x?',
        a: 'Para resolver equações puramente, a coordenada x é a solução. O valor de y importa quando as duas coordenadas têm significado — por exemplo, o ponto de equilíbrio onde um gráfico de custo encontra um gráfico de receita.',
      },
    ],
    related: [
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/graphing-inequalities/',
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/math-functions/quadratic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'increasing-and-decreasing-intervals',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar Intervalos Crescentes e Decrescentes em uma Calculadora Gráfica',
    description:
      'Descubra onde uma função sobe e desce: use o gráfico da derivada e os marcadores de extremos para dividir o domínio em intervalos.',
    sections: [
      {
        heading: 'A resposta direta: encontre os extremos e leia entre eles',
        body: [
          'Uma função é crescente em um intervalo quando seu gráfico sobe da esquerda para a direita, e decrescente quando ele desce. A maneira mais rápida de encontrar esses intervalos nesta calculadora: marque os extremos locais (picos e vales) com a ferramenta de extremos do painel de análise — eles são os pontos de fronteira onde a subida vira descida e vice-versa. Para x^3 - 3*x, os marcadores caem em x = -1 (máximo) e x = 1 (mínimo), o que divide a reta numérica em três partes: crescente em (-∞, -1), decrescente em (-1, 1) e crescente em (1, ∞).',
          'Esse é todo o método em uma frase: os extremos são as cercas, e os intervalos entre eles são os campos. Leia se o gráfico sobe ou desce dentro de cada campo, e você tem sua resposta.',
        ],
      },
      {
        heading: 'Passo a passo nesta calculadora',
        body: [
          '1. Digite a função, por exemplo, x^3 - 3*x. 2. Abra o painel de análise, escolha a ferramenta de extremos e marque todo máximo e mínimo local à vista. Anote suas coordenadas x: -1 e 1. 3. Liste as coordenadas x em ordem e leia o gráfico entre coordenadas consecutivas. Entre -1 e 1, a curva desce, então a função é decrescente em (-1, 1); fora delas, ela sobe, então é crescente em (-∞, -1) e (1, ∞).',
          'Escreva os intervalos com extremos abertos nos extremos — (-1, 1), e não [-1, 1] — porque, no pico ou no vale exato, a função não está momentaneamente nem crescendo nem decrescendo. Essa convenção de intervalos abertos é o que livros e provas esperam.',
        ],
      },
      {
        heading: 'Confirmando com o gráfico da derivada',
        body: [
          'Um gráfico que sobe tem inclinação positiva e um gráfico que desce tem inclinação negativa, então o sinal da derivada é uma segunda testemunha independente. Digite 3*x^2 - 3 — a derivada de x^3 - 3*x — como uma segunda expressão. Onde essa curva fica acima do eixo x, a função original é crescente; onde fica abaixo, a original é decrescente. Você verá que ela é positiva fora de [-1, 1] e negativa dentro, exatamente como os intervalos encontrados a partir dos extremos.',
          'Como alternativa, use o gráfico numérico da derivada do painel de análise, que desenha a derivada sem você digitar a fórmula. De qualquer forma, a derivada cruza o zero precisamente nos extremos marcados — de subida para descida em um máximo, de descida para subida em um mínimo — ligando as duas visões.',
        ],
      },
      {
        heading: 'Uma verificação numérica com a tabela de valores',
        body: [
          'Abra a tabela de valores e leia a coluna de y de cima para baixo. Escolha dois valores de x dentro de (-1, 1), digamos 0 e 0.5: y vai de 0 a -1.375, descendo — decrescente, confirmado. Escolha 2 e 3, ambos à direita de 1: y vai de 2 a 18, subindo — crescente, confirmado.',
          'A tabela também é seu apoio quando o gráfico é ambíguo: para uma função que oscila muitas vezes, os marcadores de extremos dão as fronteiras e a tabela confirma a direção dentro de cada uma. Dois valores de x por intervalo bastam para uma verificação.',
        ],
      },
      {
        heading: 'Casos extremos: trechos planos, cantos e funções monótonas',
        body: [
          'Trechos constantes não são nem crescentes nem decrescentes — o gráfico da derivada fica sobre o zero ali, e a ferramenta de extremos não encontra nenhum marcador, o que é a resposta correta. Um canto agudo, como o vértice de abs(x), ainda pode separar um intervalo decrescente de um crescente, mesmo que não exista um pico suave; a tabela de valores resolve a direção de cada lado.',
          'Algumas funções nunca mudam de direção. x^3 é crescente em toda parte — em (-∞, ∞) — e -x^3 é decrescente em toda parte. Se a ferramenta de extremos não encontrar nada em todo o gráfico visível, verifique a derivada: uma derivada que nunca muda de sinal significa um único intervalo cobrindo todo o domínio.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', '3*x^2 - 3'],
    keyTakeaways: [
      'Os extremos são os pontos de fronteira: os intervalos crescentes e decrescentes ficam entre eles.',
      'Marque todos os extremos locais, ordene suas coordenadas x e leia a direção do gráfico em cada lacuna.',
      'Uma derivada positiva significa crescente, uma derivada negativa significa decrescente — plote a derivada para confirmar.',
      'Escreva os intervalos com extremos abertos nos extremos: (-1, 1), e não [-1, 1].',
      'Trechos planos não são nem crescentes nem decrescentes; pontos de canto ainda podem dividir intervalos — verifique com a tabela de valores.',
    ],
    images: [
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-1.png',
        alt: 'Gráficos de x^3 - 3x e de sua derivada 3x^2 - 3 em um plano cartesiano',
        caption:
          'x^3 - 3x com sua derivada 3x^2 - 3 plotadas juntas. Note que a derivada fica acima do eixo x exatamente onde a cúbica sobe, e abaixo dele onde a cúbica desce.',
      },
      {
        src: '/images/learn/increasing-and-decreasing-intervals/graph-2.png',
        alt: 'Gráfico de x^3 - 3x subindo, descendo entre x = -1 e x = 1 e depois subindo novamente',
        caption:
          'x^3 - 3x sozinho. O pico em x = -1 e o vale em x = 1 dividem o gráfico em intervalos crescentes e decrescentes.',
      },
    ],
    faqs: [
      {
        q: 'Os extremos do intervalo devem ser abertos ou fechados nos extremos?',
        a: 'Abertos. No pico ou no vale exato, a função não está momentaneamente nem crescendo nem decrescendo, então a convenção padrão escreve (-1, 1) em vez de [-1, 1].',
      },
      {
        q: 'E se a derivada for zero em todo um intervalo?',
        a: 'Então a função é constante ali — nem crescente nem decrescente. O gráfico da derivada ficará sobre o eixo x ao longo desse trecho.',
      },
      {
        q: 'Posso encontrar esses intervalos sem cálculo?',
        a: 'Sim. Os marcadores de extremos mais a tabela de valores bastam: os marcadores dão os valores de x de fronteira e a tabela confirma se os valores de y sobem ou descem entre eles. O gráfico da derivada é uma confirmação, não um requisito.',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/learn/find-local-minimum-and-maximum/',
      '/pt/learn/tangent-line-at-a-point/',
      '/pt/learn/graphing-inequalities/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'end-behavior-of-polynomial-graphs',
    reviewedOn: '2026-11-28',
    title: 'Comportamento Final de Gráficos Polinomiais: Como Determiná-lo em uma Calculadora Gráfica',
    description:
      'Preveja para onde vão as extremidades de um polinômio com o teste do coeficiente líder e confirme com uma vista afastada do gráfico.',
    sections: [
      {
        heading: 'A resposta direta: o termo líder decide as duas extremidades',
        body: [
          'O comportamento final é para onde vão as duas extremidades de um gráfico quando x → -∞ e x → +∞. Para um polinômio, só duas coisas importam: se o grau é ímpar ou par, e se o coeficiente líder é positivo ou negativo. As quatro combinações cobrem tudo: grau ímpar com coeficiente líder positivo desce à esquerda e sobe à direita; ímpar com coeficiente negativo faz o contrário; grau par com coeficiente positivo sobe nas duas extremidades; par com coeficiente negativo desce nas duas extremidades.',
          'Então, para x^3 - 2*x (grau ímpar, coeficiente líder positivo), a resposta é: desce à esquerda, sobe à direita — antes mesmo de você tocar na calculadora. O trabalho da calculadora é confirmar a previsão, não substituí-la.',
        ],
      },
      {
        heading: 'Passo a passo nesta calculadora',
        body: [
          '1. Digite o polinômio, por exemplo, x^3 - 2*x — grau ímpar, coeficiente líder positivo. 2. Afaste o zoom: amplie a janela nos dois eixos até que as oscilações do meio encolham e as extremidades dominem a imagem. Você verá a extremidade esquerda mergulhando para baixo e a direita subindo — desce à esquerda, sobe à direita, exatamente como o teste prevê. 3. Agora digite -x^4 + 3*x^2 — grau par, coeficiente líder negativo. Com o zoom afastado, as duas extremidades despencam para baixo. 4. Preveja antes de olhar: diga as duas direções em voz alta e depois afaste o zoom para confirmar. Esse hábito transforma a calculadora de gabarito em professora.',
          'Use as configurações de janela e zoom com intenção aqui: uma janela padrão é dimensionada para o meio do gráfico, não para as extremidades, e julgar o comportamento final sem afastar o zoom é o erro mais comum.',
        ],
      },
      {
        heading: 'Por que só o termo de maior grau importa',
        body: [
          'Longe da origem, o termo de maior grau ofusca todo o resto. Tome x^3 - 2*x em x = 100: x^3 é igual a 1.000.000, enquanto -2*x é só -200 — os -200 mal mexem no total. Em x = -100, x^3 é igual a -1.000.000 e novamente domina. Então, para |x| grande, o gráfico se comporta como seu termo líder sozinho: x^3 mergulha à esquerda e sobe à direita, e -x^4 mergulha dos dois lados.',
          'É também por isso que os termos do meio podem ser ignorados nas extremidades, mas não no meio: -x^4 + 3*x^2 oscila perto da origem por causa do termo 3*x^2, mas as duas extremidades ainda caem, porque -x^4 vence o cabo de guerra em grande escala.',
        ],
      },
      {
        heading: 'Confirmando o comportamento final com a tabela de valores',
        body: [
          'A tabela de valores dá uma confirmação numérica com a qual nenhuma imagem pode discutir. Abra-a para x^3 - 2*x e observe |x| grande: em x = 100, y ≈ 999.800; em x = -100, y ≈ -999.800 — desce à esquerda, sobe à direita. Para -x^4 + 3*x^2: em x = 100 e em x = -100, y ≈ -99.970.000 dos dois lados — desce, desce.',
          'Verifique também um segundo par maior de valores de x: se os valores de y continuarem crescendo na mesma direção, as extremidades estão definidas. A tabela é especialmente útil quando o gráfico é íngreme demais para ser lido com conforto em zoom afastado.',
        ],
      },
      {
        heading: 'Erros a evitar',
        body: [
          'Primeiro, a janela pequena demais: em uma janela padrão, as extremidades de um polinômio podem parecer planas ou ser cortadas, e x^3 - 2*x pode até parecer que se nivela. Sempre afaste o zoom antes de julgar as extremidades. Segundo, o termo “líder” errado: o termo líder é o de maior grau, não o primeiro escrito — em -x^4 + 3*x^2, ele é -x^4, e em x^2 - 3*x^5, ele é -3*x^5, que é grau ímpar com coeficiente negativo, então sobe à esquerda e desce à direita.',
          'Terceiro, não confunda extremidades com interceptos: o teste do coeficiente líder nada diz sobre onde o gráfico cruza os eixos. Zeros e interceptos são outra pergunta, para outra ferramenta — os marcadores de raiz no painel de análise.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 2*x', '-x^4 + 3*x^2'],
    keyTakeaways: [
      'O comportamento final é para onde o gráfico vai quando x → ±∞; a paridade do grau mais o sinal do coeficiente líder o decide.',
      'Ímpar/positivo: desce à esquerda, sobe à direita. Ímpar/negativo: sobe à esquerda, desce à direita. Par/positivo: sobe, sobe. Par/negativo: desce, desce.',
      'Afaste o zoom até que as extremidades dominem antes de julgar — uma janela padrão engana.',
      'O termo de maior grau domina quando |x| é grande; os termos do meio só moldam o meio do gráfico.',
      'Confirme numericamente com a tabela de valores em valores grandes de x, positivos e negativos.',
    ],
    images: [
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-1.png',
        alt: 'Gráficos afastados de x^3 - 2x e -x^4 + 3x^2 mostrando seus comportamentos finais opostos',
        caption:
          'x^3 - 2x e -x^4 + 3x^2 plotados juntos, com o zoom afastado. Note que a cúbica mergulha à esquerda e sobe à direita, enquanto a quártica cai nas duas extremidades — o teste do coeficiente líder em ação.',
      },
      {
        src: '/images/learn/end-behavior-of-polynomial-graphs/graph-2.png',
        alt: 'Gráfico afastado de x^3 - 2x, com a extremidade esquerda caindo e a direita subindo',
        caption:
          'x^3 - 2x sozinho, com o zoom afastado. As oscilações do meio encolhem e as extremidades assumem: desce à esquerda, sobe à direita.',
      },
    ],
    faqs: [
      {
        q: 'O comportamento final me diz o intercepto em y ou os zeros?',
        a: 'Não — o comportamento final descreve apenas a extrema esquerda e a extrema direita do gráfico. Use os marcadores de raiz do painel de análise para encontrar zeros e interceptos.',
      },
      {
        q: 'Por que as extremidades do meu polinômio parecem planas na tela?',
        a: 'A janela é pequena demais. Amplie a janela nos dois eixos (afaste o zoom) até que as extremidades dominem a imagem; uma janela padrão é dimensionada para o meio do gráfico, não para suas extremidades.',
      },
      {
        q: 'Qual é o coeficiente líder de x^2 - 3*x^5?',
        a: '-3. O termo líder é o termo de maior grau, -3*x^5, e não o primeiro termo escrito. Ele é de grau ímpar com coeficiente negativo, então o gráfico sobe à esquerda e desce à direita.',
      },
    ],
    related: [
      '/pt/learn/find-local-minimum-and-maximum/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/math-functions/quadratic/',
      '/pt/math-functions/cubic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-3d-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções 3D em uma Calculadora Gráfica Online',
    description:
      'Grafique funções 3D online: digite z = f(x, y), gire a vista e explore superfícies como paraboloides e selas direto no navegador.',
    sections: [
      {
        heading: 'A resposta curta: abra o graficador 3D e digite z',
        body: [
          'Para graficar uma função 3D, abra o graficador 3D em /pt/3d/, clique no campo de expressão e digite uma expressão em z, como (x^2 + y^2)/10. A superfície aparece imediatamente: para (x^2 + y^2)/10, você obtém um paraboloide em forma de tigela abrindo para cima. (Eu o reduzi por 10 porque o plotador desenha melhor superfícies íngremes quando elas ficam perto do meio de seu intervalo de z; a forma é o mesmo paraboloide.) Depois arraste a superfície para girar a vista e role ou pinçe para ampliar e reduzir.',
          'Esse é todo o fluxo de trabalho. Todo o resto desta página é sobre ler o que você vê: girar a vista para entender a forma, ampliar para inspecionar uma região e conectar a superfície de volta aos gráficos 2D que você já conhece. Se você sabe digitar x^2 na calculadora 2D, já conhece a sintaxe da 3D.',
        ],
      },
      {
        heading: 'Digitando uma expressão 3D: a mesma sintaxe, mais y',
        body: [
          'Uma expressão 3D é uma fórmula para z em termos de x e y, escrita exatamente como você escreveria uma expressão 2D, só que com y adicionado. Use ^ para potências e escreva sempre a multiplicação explicitamente: digite (x^2 + y^2)/10, 2*x*y ou sin(x)*cos(y), nunca 2xy ou x2. A mesma biblioteca de funções se aplica: sin, cos, tan, exp, log, sqrt, abs e as constantes pi e e funcionam dentro de uma expressão em z.',
          'Observe o domínio, porque partes de uma superfície podem legitimamente faltar. A expressão sqrt(9 - x^2 - y^2) descreve a metade superior de uma esfera de raio 3, mas é indefinida onde quer que x^2 + y^2 seja maior que 9, então essas partes da superfície simplesmente não são desenhadas. Uma área em branco em uma superfície geralmente é um problema de domínio, não um erro: a calculadora se recusa a plotar pontos onde a fórmula não tem valor.',
        ],
      },
      {
        heading: 'Girando e lendo a superfície',
        body: [
          'Uma superfície pode parecer confusa no ângulo padrão, então gire-a. Arraste a vista para o lado e olhe direto para o paraboloide z = (x^2 + y^2)/10: de lado, ele se parece com a parábola familiar z = x^2/10. Isso não é coincidência. Cortar uma superfície com um plano vertical (aqui, fixando y = 0) deixa uma curva 2D, e essa curva é exatamente o tipo de gráfico que você já sabe ler. Girar é como você procura essas seções transversais.',
          'Agora grafique z = x^2 - y^2 e gire-a. Ao longo do eixo x, a superfície se curva para cima como uma parábola, mas ao longo do eixo y ela se curva para baixo como uma parábola de cabeça para baixo. O ponto na origem é um ponto de sela: um mínimo em uma direção e um máximo em outra. Nenhuma vista 2D dessa superfície mostra a história completa, e é por isso que o graficador 3D vale a pena: a rotação revela uma estrutura que um único ângulo fixo esconde.',
        ],
      },
      {
        heading: 'Explorando parâmetros com controles deslizantes',
        body: [
          'Identificadores livres como a, b, h e k se tornam automaticamente variáveis de controle deslizante que você pode arrastar. Na página 3D, essa é uma maneira poderosa de explorar famílias de superfícies. Digite z = a*x^2 + b*y^2 e arraste os controles: com a e b ambos positivos, você vê um paraboloide, e no momento em que um deles fica negativo, a superfície se transforma em uma sela. Você está vendo a álgebra virar geometria em tempo real.',
          'Os controles também lidam com deslocamentos. A expressão z = (x - h)^2 + y^2 é o paraboloide com seu ponto mais baixo movido para x = h, e arrastar h desliza a tigela inteira para a esquerda e para a direita. Essa é a mesma ideia de deslocamento que você talvez conheça das parábolas 2D, agora agindo sobre uma superfície. Mude um parâmetro de cada vez, gire a vista e diga em voz alta o que mudou: esse hábito constrói a conexão entre fórmulas e formas.',
        ],
      },
      {
        heading: 'Três exercícios para desenvolver a intuição 3D',
        body: [
          'Primeiro, grafique z = (x^2 + y^2)/10, gire para uma vista lateral e confirme que a silhueta é a parábola z = x^2/10, o análogo 2D listado abaixo como uma expressão para experimentar. Depois olhe direto de cima: a superfície é perfeitamente circular, simétrica em todas as direções. Segundo, grafique z = x^2 - y^2 e encontre a sela na origem girando até conseguir ver a curva para cima em um sentido e a curva para baixo no outro.',
          'Terceiro, grafique z = sin(x)*cos(y) e afaste o zoom. Você verá um padrão repetido de colinas e vales, a versão 3D da onda senoidal que você conhece do 2D. Note como cada um desses exercícios se move entre uma curva 2D e sua contraparte 3D: paraboloide para parábola, sela para duas parábolas opostas, superfície ondulada para onda senoidal. Essa conexão 2D-para-3D é a verdadeira habilidade que o graficador 3D ensina.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(x)', 'x^2 - 2*x'],
    keyTakeaways: [
      'O graficador 3D plota superfícies z = f(x, y): digite a expressão, arraste para girar, role para ampliar.',
      'Use ^ para potências e escreva a multiplicação explicitamente, por exemplo, 2*x*y; a biblioteca de funções 2D funciona em 3D também.',
      'Áreas em branco em uma superfície significam que a expressão é indefinida ali, por exemplo, a raiz quadrada de um número negativo.',
      'Identificadores livres como a, b e h se tornam controles deslizantes arrastáveis, então você pode transformar um paraboloide em uma sela.',
      'Gire para uma vista lateral para ler uma superfície como suas seções transversais 2D, que você já sabe interpretar.',
    ],
    images: [
      {
        src: '/images/learn/graph-3d-functions/graph-1.png',
        alt: 'Superfície 3D de z = (x^2 + y^2)/10, um paraboloide abrindo para cima, visto em ângulo',
        caption:
          'A superfície z = (x^2 + y^2)/10: um paraboloide abrindo para cima, reduzido para caber no intervalo de z do plotador. Arraste para girar a vista e role para ampliar o ponto mais baixo.',
      },
      {
        src: '/images/learn/graph-3d-functions/graph-2.png',
        alt: 'Superfície 3D de z = x^2 - y^2, uma sela que se curva para cima ao longo de x e para baixo ao longo de y',
        caption:
          'A superfície z = x^2 - y^2: uma sela. Ela se curva para cima ao longo do eixo x e para baixo ao longo do eixo y, com um ponto de sela na origem.',
      },
    ],
    faqs: [
      {
        q: 'Por que minha superfície 3D tem áreas faltando?',
        a: 'A expressão é indefinida nessas regiões, então nada é desenhado ali. Por exemplo, sqrt(9 - x^2 - y^2) não tem valores onde x^2 + y^2 passa de 9, o que deixa a superfície como uma meia-esfera. Gire a vista para verificar se a área que falta corresponde ao domínio que você espera.',
      },
      {
        q: 'O graficador 3D consegue encontrar mínimos, máximos ou integrais?',
        a: 'Não. O graficador 3D cobre digitar uma expressão em z, girar a vista e ampliar. As ferramentas de análise (raízes, extremos, retas tangentes, sombreamento de integral) pertencem à calculadora 2D. Para 3D, leia as formas visualmente: gire para uma vista lateral e interprete a seção transversal.',
      },
      {
        q: 'Como uma superfície 3D se relaciona com os gráficos 2D que eu já conheço?',
        a: 'Fixar uma variável transforma uma superfície em uma curva 2D. Definir y = 0 em z = (x^2 + y^2)/10 deixa z = x^2/10, uma parábola comum, e é por isso que girar um paraboloide para uma vista lateral mostra uma silhueta de parábola.',
      },
    ],
    related: [
      '/pt/3d/',
      '/pt/graphing-calculator/',
      '/pt/learn/function-transformations/',
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/learn/graph-polar-equations/',
      '/pt/examples/lissajous-curve/',
      '/pt/math-functions/quadratic/',
    ],
  },
  {
    slug: 'holes-in-rational-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar Buracos em Funções Racionais (Calculadora Gráfica)',
    description:
      'Encontre buracos em funções racionais com uma calculadora gráfica: fatore, simplifique e deixe a tabela de valores revelar o ponto indefinido.',
    sections: [
      {
        heading: 'A resposta curta: o gráfico mente, a tabela diz a verdade',
        body: [
          'Um buraco em uma função racional é um único ponto que falta onde um fator se cancelou no numerador e no denominador. Digite (x^2 - 1)/(x - 1) na calculadora e ela desenha o que parece uma reta perfeitamente sólida. Mas abra a tabela de valores e vá até x = 1: essa linha é indefinida. O gráfico parece contínuo, mas a função tem um buraco no ponto (1, 2).',
          'Essa é a lição principal deste artigo. O gráfico sozinho não mostrará um buraco com segurança, porque uma lacuna de um ponto geralmente é invisível em zoom normal. O fluxo de trabalho confiável na calculadora é: fatore a expressão, simplifique-a e confirme o buraco na tabela de valores, onde aparece a linha indefinida.',
        ],
      },
      {
        heading: 'A álgebra por trás de um buraco',
        body: [
          'Fatore o numerador de (x^2 - 1)/(x - 1) e você obtém (x - 1)*(x + 1). O fator (x - 1) aparece tanto no numerador quanto no denominador, então ele se cancela, deixando a forma simplificada x + 1. Mas o cancelamento só é válido quando o fator cancelado é diferente de zero: em x = 1, a expressão original divide por zero, então x = 1 é excluído do domínio, mesmo que a forma simplificada x + 1 seja definida ali.',
          'A regra se generaliza: sempre que o mesmo fator se cancela em cima e embaixo, a função original tem um buraco no valor de x que zera esse fator, e o buraco fica sobre o gráfico da função simplificada. Aqui a função simplificada é y = x + 1, então o buraco é o ponto (1, 2), porque 1 + 1 = 2. Para encontrar qualquer buraco: fatore completamente, cancele os fatores comuns e substitua o valor de x cancelado na expressão simplificada para obter a coordenada y.',
        ],
      },
      {
        heading: 'O fluxo de trabalho na calculadora, passo a passo',
        body: [
          'Primeiro, digite (x^2 - 1)/(x - 1) como uma expressão cartesiana. Segundo, digite x + 1 como uma segunda expressão. Os dois gráficos ficam exatamente um sobre o outro em toda parte, exceto em x = 1. Ver a sobreposição confirma sua fatoração: a função racional se comporta como a reta simplificada em todo x onde ela é definida, que é exatamente o que uma descontinuidade removível significa.',
          'Terceiro, abra a tabela de valores no painel de análise e encontre a linha para x = 1. Ela mostra indefinido, enquanto as linhas dos dois lados mostram valores se aproximando de 2. Quarto, amplie a vista em torno de x = 1 para se convencer de que nada dramático acontece por perto: nenhum salto, nenhuma assíntota, só uma reta suave com um ponto faltando. Se você consegue ver a sobreposição, a linha indefinida e a vizinhança calma, encontrou o buraco de três maneiras independentes.',
        ],
      },
      {
        heading: 'Buraco versus assíntota vertical: não confunda os dois',
        body: [
          'Um buraco e uma assíntota vertical vêm ambos da divisão por zero, mas são coisas diferentes. Um buraco aparece quando o fator zero se cancela no numerador e no denominador. Uma assíntota vertical aparece quando um fator permanece no denominador depois de simplificar, como em (x + 1)/(x - 1): em x = 1, o denominador é zero e nada se cancela, então o gráfico dispara em direção ao infinito positivo e negativo em vez de passar calmamente.',
          'A tabela de valores os distingue com clareza. Perto de um buraco, as linhas vizinhas se aproximam de um número finito (aqui, valores próximos de 2). Perto de uma assíntota vertical, as linhas vizinhas crescem enormemente em magnitude. Se os vizinhos ficam calmos, é um buraco; se explodem, é uma assíntota. Mantenha as duas ideias em caixas separadas e veja o artigo dedicado às assíntotas para o tratamento completo do segundo caso.',
        ],
      },
      {
        heading: 'Três buracos para praticar',
        body: [
          'Tente (x^2 - 4)/(x - 2). A fatoração dá (x - 2)*(x + 2) sobre (x - 2), o que simplifica para x + 2 com x diferente de 2, então o buraco está em (2, 4). Depois tente (x^2 + 2*x)/x: o numerador se fatora como x*(x + 2), o x se cancela e o buraco está em (0, 2). Em cada caso, sobreponha a expressão simplificada e verifique na tabela a linha indefinida.',
          'Depois tente um cuja resposta não lhe foi dita: ((x - 3)*(x + 3))/(x - 3). Descubra o fator cancelado e o buraco você mesmo e depois verifique com a sobreposição e a tabela. O hábito a construir é o ceticismo diante de gráficos racionais de aparência suave: sempre que você vir uma função racional que grafica como uma reta ou curva limpa, verifique a tabela antes de declará-la livre de buracos.',
        ],
      },
    ],
    tryExpressions: ['(x^2 - 1)/(x - 1)', 'x + 1'],
    keyTakeaways: [
      'Um buraco aparece onde um fator se cancela no numerador e no denominador; o valor de x é excluído do domínio.',
      'O gráfico de uma função racional com um buraco parece contínuo, então o gráfico sozinho não é um teste confiável.',
      'A tabela de valores revela o buraco como uma linha indefinida, com as linhas vizinhas se aproximando de um valor finito.',
      'O buraco fica sobre a função simplificada: substitua o valor de x cancelado na expressão simplificada para obter a coordenada y.',
      'Um buraco não é uma assíntota vertical: perto de uma assíntota, os valores vizinhos explodem em vez de ficarem calmos.',
    ],
    images: [
      {
        src: '/images/learn/holes-in-rational-functions/graph-1.png',
        alt: 'Gráficos de (x^2 - 1)/(x - 1) e y = x + 1 sobrepostos, com um buraco em (1, 2)',
        caption:
          'As expressões (x^2 - 1)/(x - 1) e x + 1 plotadas juntas. Elas coincidem em toda parte, exceto em x = 1, onde a função racional tem um buraco em (1, 2).',
      },
      {
        src: '/images/learn/holes-in-rational-functions/graph-2.png',
        alt: 'Gráfico de (x^2 - 1)/(x - 1), uma reta com um único ponto faltando em (1, 2)',
        caption:
          'A expressão (x^2 - 1)/(x - 1) sozinha. Ela se parece exatamente com a reta y = x + 1, mas o ponto (1, 2) está faltando.',
      },
    ],
    faqs: [
      {
        q: 'A calculadora gráfica mostrará o buraco como uma lacuna visível?',
        a: 'Geralmente não. Um buraco é um único ponto que falta, e em zoom normal a reta parece sólida. É por isso que o fluxo de trabalho deste artigo depende da tabela de valores, onde o buraco aparece como uma linha indefinida, em vez de tentar enxergar uma lacuna visualmente.',
      },
      {
        q: 'Qual é a diferença entre um buraco e uma assíntota vertical?',
        a: 'Um buraco é um ponto que falta onde um fator se cancelou no numerador e no denominador; o gráfico passa calmamente pela vizinhança. Uma assíntota vertical vem de um fator do denominador que não se cancela, e o gráfico dispara em direção ao infinito dos dois lados. A tabela os diferencia: vizinhos finitos significam um buraco, vizinhos que explodem significam uma assíntota.',
      },
      {
        q: 'Uma função racional pode ter um buraco se nada se cancelar?',
        a: 'Não. Se nenhum fator se cancelar entre o numerador e o denominador, não há descontinuidade removível e, portanto, nenhum buraco. Nesse caso, procure assíntotas verticais nos zeros do denominador.',
      },
    ],
    related: [
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/graph-piecewise-functions/',
      '/pt/scientific-calculator/',
      '/pt/graphing-calculator/',
      '/pt/learn/graph-3d-functions/',
      '/pt/math-functions/reciprocal/',
    ],
  },
  {
    slug: 'even-and-odd-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Saber se uma Função é Par ou Ímpar (Algebricamente e pelo Gráfico)',
    description:
      'Verifique funções pares e ímpares de duas maneiras: o teste algébrico f(−x) e uma sobreposição na calculadora gráfica que torna a simetria visível.',
    sections: [
      {
        heading: 'A resposta curta: sobreponha três curvas e veja-as coincidir',
        body: [
          'Uma função é par se f(-x) for igual a f(x) para todo x, o que significa que seu gráfico é uma imagem espelhada em relação ao eixo y. Ela é ímpar se f(-x) for igual a -f(x) para todo x, o que significa que seu gráfico tem simetria rotacional de 180 graus em torno da origem. Se nenhuma das igualdades valer, a função não é nem par nem ímpar.',
          'A calculadora transforma isso em um teste visual. Digite f(x) = x^3 - x, depois digite f(-x) como (-x)^3 - (-x), e -f(x) como -(x^3 - x). Duas das três curvas ficarão exatamente uma sobre a outra: aqui a curva de f(-x) e a curva de -f(x) coincidem, o que prova que a função é ímpar. Se as duas primeiras coincidissem, a função seria par.',
        ],
      },
      {
        heading: 'O teste algébrico, passo a passo',
        body: [
          'Tome f(x) = x^2 + 3. Substituir x por -x dá f(-x) = (-x)^2 + 3 = x^2 + 3, porque elevar ao quadrado remove o sinal negativo. Como f(-x) é igual a f(x), a função é par. Agora tome g(x) = x^3 - x. Então g(-x) = (-x)^3 - (-x) = -x^3 + x, que é igual a -(x^3 - x), então g(-x) é igual a -g(x) e a função é ímpar.',
          'Por fim, h(x) = x^3 + x^2 dá h(-x) = -x^3 + x^2. Isso não é igual nem a h(x) nem a -h(x), então h não é nem par nem ímpar. Note o padrão: termos com apenas potências pares tendem a ser pares, termos com apenas potências ímpares tendem a ser ímpares, e misturar os dois geralmente destrói ambas as simetrias.',
        ],
      },
      {
        heading: 'O método da sobreposição, passo a passo',
        body: [
          'Digite sua função como a primeira expressão, por exemplo x^3 - x. Depois digite a segunda expressão com cada x substituído por (-x), incluindo os parênteses: (-x)^3 - (-x). Os parênteses importam, porque -x^3 significa -(x^3), enquanto (-x)^3 significa a quantidade negativa elevada ao cubo, e confundi-los dará um veredito errado. Digite a terceira expressão como o negativo de toda a função: -(x^3 - x).',
          'Agora leia a sobreposição. Se as curvas 1 e 2 coincidirem, a função é par. Se as curvas 2 e 3 coincidirem, ela é ímpar. Se nada coincidir, ela não é nem uma nem outra. Experimente o trio em x^2: as duas primeiras curvas se sobrepõem, confirmando que é par. Experimente em x^2 + x: nenhuma sobreposição em lugar algum, confirmando que não é nem par nem ímpar. A sobreposição transforma uma identidade algébrica em algo que você pode ver, e vê-la uma vez faz as definições ficarem.',
        ],
      },
      {
        heading: 'Como a simetria aparece no gráfico',
        body: [
          'Uma função par é simétrica em relação ao eixo y: dobre o gráfico ao longo do eixo vertical e as duas metades coincidem. O cosseno e x^2 são os exemplos clássicos. Uma função ímpar tem simetria rotacional em torno da origem: gire o gráfico 180 graus e ele cai sobre si mesmo, o que significa que cada ponto (a, b) no gráfico é acompanhado por (-a, -b). O seno e x^3 são os exemplos clássicos.',
          'Uma consequência que vale conhecer: uma função ímpar definida em x = 0 precisa passar pela origem, porque a imparidade força f(0) a ser igual a -f(0), e só o zero satisfaz isso. Então, se você grafica uma função ímpar e ela não cruza (0, 0), algo está errado com a função ou com a classificação. Funções pares não têm essa exigência; x^2 + 3 nunca toca o eixo x.',
        ],
      },
      {
        heading: 'Experimente: cinco funções para classificar',
        body: [
          'Execute o teste de sobreposição em x^4 - 2*x^2 (par: apenas potências pares), x^5 (ímpar: uma única potência ímpar) e x^2 + x (nem par nem ímpar: potências misturadas). Depois experimente o par trigonométrico: sin(x) é ímpar, porque sin(-x) = -sin(x), enquanto cos(x) é par, porque cos(-x) = cos(x). Sobreponha sin(x) com sin(-x) como segunda curva e -sin(x) como terceira: a segunda e a terceira coincidem, confirmando que sin(x) é ímpar. Faça o mesmo com cos(x): as duas primeiras curvas coincidem, confirmando que é par.',
          'Depois do veredito, conecte-o à imagem. Para cada resultado par, dobre o gráfico mentalmente ao longo do eixo y; para cada resultado ímpar, verifique o pareamento de (a, b) com (-a, -b) em dois pontos de sua escolha. O teste algébrico dá a resposta e o gráfico dá a compreensão, e a calculadora permite fazer os dois lado a lado.',
        ],
      },
    ],
    tryExpressions: ['x^3 - x', '(-x)^3 - (-x)', '-(x^3 - x)'],
    keyTakeaways: [
      'Par significa f(-x) = f(x): simetria espelhada em relação ao eixo y. Ímpar significa f(-x) = -f(x): simetria rotacional de 180 graus em torno da origem.',
      'O teste de sobreposição: grafique f(x), f(-x) e -f(x); o par que coincidir diz a classificação.',
      'Escreva f(-x) com parênteses, como (-x)^3 - (-x): -x^3 significa outra coisa e inverterá seu veredito.',
      'Apenas potências pares geralmente dão funções pares, apenas potências ímpares dão funções ímpares, e misturá-las geralmente não dá nem uma nem outra.',
      'Uma função ímpar definida em x = 0 sempre passa pela origem; a função zero é a única função que é par e ímpar ao mesmo tempo.',
    ],
    images: [
      {
        src: '/images/learn/even-and-odd-functions/graph-1.png',
        alt: 'Curvas x^3 - x, (-x)^3 - (-x) e -(x^3 - x); a segunda e a terceira se sobrepõem exatamente, provando que a função é ímpar',
        caption:
          'f(x) = x^3 - x com f(-x) e -f(x) sobrepostos. As curvas de f(-x) e -f(x) coincidem exatamente, o que prova que a função é ímpar.',
      },
      {
        src: '/images/learn/even-and-odd-functions/graph-2.png',
        alt: 'Gráfico de y = x^3 - x, uma curva em forma de S com simetria rotacional em torno da origem',
        caption:
          'f(x) = x^3 - x sozinha. Note a simetria rotacional em torno da origem: cada ponto (a, b) é acompanhado por (-a, -b).',
      },
    ],
    faqs: [
      {
        q: 'Uma função pode ser par e ímpar ao mesmo tempo?',
        a: 'Apenas uma: a função zero, f(x) = 0. Ela satisfaz f(-x) = f(x) e f(-x) = -f(x) ao mesmo tempo, porque 0 é igual a -0. Qualquer outra função é par, ímpar ou nem uma nem outra, mas não as duas.',
      },
      {
        q: 'Preciso mesmo das três expressões para o teste de sobreposição?',
        a: 'Duas bastam em princípio: comparar f(x) com f(-x) diz se ela é par, e comparar f(-x) com -f(x) diz se ela é ímpar. A versão de três curvas apenas torna o veredito instantâneo, porque você o lê a partir do par que se sobrepõe.',
      },
      {
        q: 'Uma função par é o mesmo que uma função crescente ou simétrica em relação a uma reta?',
        a: 'Não. Par e ímpar descrevem simetrias específicas: simetria espelhada em relação ao eixo y para par, simetria rotacional em torno da origem para ímpar. Uma função pode ser simétrica em relação a alguma outra reta vertical, como uma parábola deslocada, sem ser par.',
      },
    ],
    related: [
      '/pt/learn/function-transformations/',
      '/pt/learn/graph-inverse-functions/',
      '/pt/learn/find-local-minimum-and-maximum/',
      '/pt/learn/holes-in-rational-functions/',
      '/pt/scientific-calculator/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/cosine/',
    ],
  },
  {
    slug: 'graph-ellipses-and-hyperbolas',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Elipses e Hipérboles em uma Calculadora Gráfica',
    description:
      'Grafique elipses e hipérboles em uma calculadora gráfica: isole y, digite as duas metades com mais/menos e mantenha a visualização quadrada.',
    sections: [
      {
        heading: 'A resposta curta: isole y e digite as duas metades',
        body: [
          'A calculadora desenha funções da forma y = f(x), mas uma elipse ou hipérbole não é uma função: a maioria dos valores de x se combina com dois valores de y. A solução é isolar y na equação, o que dá um par com mais/menos, e digitar cada metade como sua própria expressão. Para o círculo x^2 + y^2 = 9, isolar dá y = ±sqrt(9 - x^2), então você digita sqrt(9 - x^2) para a metade superior e -sqrt(9 - x^2) para a metade inferior. Juntas, elas desenham o círculo completo.',
          'Esse único truque, digitar as duas metades, resolve todas as elipses e hipérboles deste artigo. Cada seção abaixo o aplica a uma nova forma, acrescenta os passos da calculadora para ler pontos-chave e termina com o ajuste de visualização que mantém suas formas honestas.',
        ],
      },
      {
        heading: 'Graficando uma elipse',
        body: [
          'Tome a elipse x^2/25 + y^2/9 = 1. Isolar y dá y = ±(3/5)*sqrt(25 - x^2), então digite 0.6*sqrt(25 - x^2) e -0.6*sqrt(25 - x^2). As duas metades se encontram nas extremidades do domínio, x = -5 e x = 5, e juntas traçam a elipse completa, mais larga do que alta.',
          'Agora leia os pontos-chave. Os marcadores de raiz no painel de análise marcam onde cada metade cruza o eixo x: (-5, 0) e (5, 0), os vértices. Para os pontos superior e inferior, avalie qualquer uma das metades em x = 0: a tabela de valores dá ±3, então os co-vértices são (0, 3) e (0, -3). Vértices, co-vértices e o centro na origem descrevem completamente esta elipse, e todos eles vieram das duas expressões das metades.',
        ],
      },
      {
        heading: 'Graficando uma hipérbole',
        body: [
          'O mesmo truque funciona para hipérboles, com uma diferença que você deve esperar: as metades se dividem em ramos separados. Para x^2 - y^2 = 1, isolar dá y = ±sqrt(x^2 - 1), então digite sqrt(x^2 - 1) e -sqrt(x^2 - 1). O domínio é |x| ≥ 1, porque a expressão dentro da raiz é negativa entre -1 e 1, então a calculadora desenha dois ramos que se abrem para a esquerda e para a direita, com uma lacuna no meio. Essa lacuna é matemática de verdade, não um problema de renderização.',
          'Os ramos se aproximam das retas y = x e y = -x como guias. Digite x e -x como mais duas expressões para ver essas assíntotas: os braços da hipérbole ficam cada vez mais próximos das retas sem nunca tocá-las. Os vértices, onde cada ramo faz a volta, estão em (1, 0) e (-1, 0); os marcadores de raiz os confirmam. Note o contraste com a elipse: as metades da elipse se juntaram em uma única curva fechada, enquanto as metades da hipérbole permanecem separadas para sempre.',
        ],
      },
      {
        heading: 'Mantenha a visualização quadrada, ou os círculos viram ovais',
        body: [
          'Se o seu círculo parece uma oval, a matemática está certa e a janela de visualização não. Quando o eixo x e o eixo y usam escalas diferentes, um círculo verdadeiro é renderizado como uma elipse e uma elipse verdadeira é renderizada com as proporções erradas. Abra as configurações de janela e zoom e escolha uma proporção quadrada ou 1:1, para que uma unidade pareça ter o mesmo comprimento nos dois eixos.',
          'Faça disso um hábito para toda cônica: depois de digitar as duas metades, ajuste a visualização para quadrada antes de julgar a forma. É a razão mais comum pela qual uma entrada correta de elipse parece errada, e leva cinco segundos para corrigir. Aproxime ou afaste o zoom depois, conforme necessário, mas mantenha os eixos igualmente escalados enquanto faz isso.',
        ],
      },
      {
        heading: 'Atalhos: forma paramétrica e controles deslizantes de deslocamento',
        body: [
          'Se você prefere uma única expressão, o tipo paramétrico desenha uma elipse completa em uma entrada: x = 5*cos(t), y = 3*sin(t), com o intervalo de t de 0 a 2*pi, traça a elipse x^2/25 + y^2/9 = 1 por completo, sem mais/menos. Cada tipo na calculadora tem seus próprios campos de intervalo de t, então ajuste-os quando adicionar a expressão paramétrica.',
          'Para cônicas deslocadas, identificadores livres viram controles deslizantes que você pode arrastar. Digite sqrt(9 - (x - h)^2) e -sqrt(9 - (x - h)^2): a letra h vira um controle deslizante, e arrastá-lo desliza o círculo inteiro para a esquerda e para a direita, desenhando a família (x - h)^2 + y^2 = 9. A mesma ideia desloca uma hipérbole ou estica uma elipse, e é a maneira mais rápida de construir intuição sobre como os parâmetros de centro e tamanho nas equações da forma padrão controlam a imagem.',
        ],
      },
    ],
    tryExpressions: ['sqrt(9 - x^2)', '-sqrt(9 - x^2)', 'sqrt(x^2 - 1)', '-sqrt(x^2 - 1)'],
    keyTakeaways: [
      'A calculadora desenha y = f(x), então isole y na cônica e digite as metades + e − como duas expressões.',
      'A elipse x^2/25 + y^2/9 = 1 vira 0.6*sqrt(25 - x^2) e -0.6*sqrt(25 - x^2); as metades se juntam em uma única curva fechada.',
      'A hipérbole x^2 - y^2 = 1 vira sqrt(x^2 - 1) e -sqrt(x^2 - 1), com dois ramos separados e assíntotas y = ±x.',
      'Ajuste a janela de visualização para quadrada (proporção 1:1) antes de julgar qualquer cônica, ou os círculos serão renderizados como ovais.',
      'Uma expressão paramétrica como x = 5*cos(t), y = 3*sin(t) desenha uma elipse completa em uma entrada; controles deslizantes como h deslocam cônicas.',
    ],
    images: [
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-1.png',
        alt: 'Círculo x^2 + y^2 = 9 e hipérbole x^2 - y^2 = 1 desenhados a partir de quatro metades de raiz quadrada',
        caption:
          'As quatro metades juntas: sqrt(9 - x^2) e -sqrt(9 - x^2) formam o círculo, enquanto sqrt(x^2 - 1) e -sqrt(x^2 - 1) formam a hipérbole.',
      },
      {
        src: '/images/learn/graph-ellipses-and-hyperbolas/graph-2.png',
        alt: 'Metade superior do círculo x^2 + y^2 = 9: um semicírculo de raio 3',
        caption:
          'sqrt(9 - x^2) sozinho: a metade superior do círculo. Digite -sqrt(9 - x^2) como uma segunda expressão para completar a forma.',
      },
    ],
    faqs: [
      {
        q: 'Por que só metade da minha elipse está aparecendo?',
        a: 'Você digitou apenas uma das duas metades. Uma raiz quadrada dá a metade superior (y positivo) ou a metade inferior (y negativo); a cônica completa precisa das duas. Adicione a expressão negativa correspondente e as metades se juntam na forma completa.',
      },
      {
        q: 'Por que meu círculo parece uma oval?',
        a: 'Seus eixos x e y estão escalados de forma diferente. Abra as configurações de janela e zoom e mude para uma visualização quadrada, 1:1, para que uma unidade meça o mesmo nos dois eixos, e a oval voltará a ser um círculo.',
      },
      {
        q: 'Posso digitar x^2/9 + y^2/4 = 1 diretamente na calculadora?',
        a: 'Não. A entrada de expressões aceita o lado direito de y = ..., então equações em x e y precisam ser isoladas para y primeiro. Reorganize para a forma y = ±sqrt e digite cada metade, ou use o tipo paramétrico como alternativa de uma expressão.',
      },
    ],
    related: [
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/even-and-odd-functions/',
      '/pt/graphing-calculator/',
      '/pt/learn/graph-polar-equations/',
      '/pt/learn/function-transformations/',
      '/pt/math-functions/square-root/',
    ],
  },
  {
    slug: 'how-to-use-the-table-of-values',
    reviewedOn: '2026-11-28',
    title: 'Como Usar a Tabela de Valores em uma Calculadora Gráfica',
    description:
      'Como usar a tabela de valores em uma calculadora gráfica: avalie funções, identifique buracos e estime limites com exemplos passo a passo.',
    sections: [
      {
        heading: 'A resposta curta: pares x/y exatos para cada expressão',
        body: [
          'A tabela de valores, encontrada no painel de análise, lista valores de x ao lado do valor de y de cada expressão graficada naquele x. Ela responde à pergunta que o gráfico só aproxima: quanto vale exatamente f(3)? Para x^2 - 4, a tabela mostra a linha x = 3, y = 5, sem necessidade de estimativa. Cada expressão que você digitou ganha sua própria coluna, então você pode comparar várias funções nos mesmos valores de x lado a lado.',
          'Este artigo cobre os quatro trabalhos que a tabela faz melhor: avaliar uma função em um ponto, encontrar zeros entre mudanças de sinal, expor buracos e lacunas de domínio, e estimar limites. Se você aprender apenas uma ferramenta de análise além do próprio gráfico, que seja esta.',
        ],
      },
      {
        heading: 'Lendo e navegando na tabela',
        body: [
          'Abra a tabela e escolha um x inicial e um tamanho de passo. Com início -10 e passo 1, você obtém valores inteiros de x a partir de -10; role para percorrê-los. Para x^2 - 4, examine a coluna até a mudança de sinal: y é -3 em x = 1 e 0 em x = 2, e exatamente 0 em x = 2 na própria linha. Uma mudança de sinal entre linhas consecutivas significa que há um zero entre elas, que você pode então fixar com os marcadores de raiz.',
          'Diminua o passo para obter detalhes mais finos. Com passo 0.5, os valores de x caem nas metades, e com passo 0.1, nos décimos. O tamanho certo do passo depende da pergunta: inteiros para uma visão geral rápida, passos pequenos quando você está caçando um zero, um buraco ou um limite. Não há um único ajuste correto, então ajuste-o ao trabalho.',
        ],
      },
      {
        heading: 'Avaliando uma função em um ponto específico',
        body: [
          'O uso mais comum é o mais simples: encontrar f(a) para um a específico. Role a tabela até a linha do seu valor de x, ou ajuste o passo para que a tabela caia nele, e leia na horizontal. Para x^2 - 4, a linha x = 2 lê y = 0 e a linha x = 3 lê y = 5. Para sin(x), a linha x = 0 lê y = 0 e a linha perto de x = 1.57 lê y perto de 1, já que o seno atinge seu máximo em pi/2.',
          'Isso é melhor do que ler valores no gráfico, onde você está sempre adivinhando entre as linhas da grade. Sempre que uma questão de lição de casa pedir um valor exato de função, a tabela é a ferramenta honesta: o gráfico mostra a forma, a tabela dá os números. Use-os juntos em vez de tratar o gráfico como a resposta completa.',
        ],
      },
      {
        heading: 'Identificando buracos e estimando limites',
        body: [
          'A tabela brilha onde o gráfico fica em silêncio. Para (x^2 - 1)/(x - 1), a linha em x = 1 mostra indefinido, enquanto as linhas vizinhas leem valores que se aproximam de 2, o que expõe o buraco em (1, 2) que o gráfico renderiza como uma reta sólida. Uma linha indefinida com vizinhos calmos e finitos é a assinatura de uma descontinuidade removível; uma linha indefinida com vizinhos explodindo em magnitude aponta para uma assíntota vertical.',
          'A mesma técnica estima limites. Para sin(x)/x, que é indefinido em x = 0, ajuste um passo pequeno em torno de zero: em x = 0.1 o valor é cerca de 0.9983, em x = 0.01 cerca de 0.99998, então os valores estão claramente se aproximando de 1, e o limite quando x se aproxima de 0 é 1. A tabela sugere o limite; ela não o prova. Trate a estimativa como uma conjectura a confirmar com álgebra ou com um gráfico, não como uma prova acabada.',
        ],
      },
      {
        heading: 'O que a tabela não consegue fazer',
        body: [
          'Uma tabela pode enganar se o tamanho do passo pular por cima do comportamento interessante. Uma função que dispara entre os valores de x amostrados parecerá mansa na tabela, então uma tabela grosseira nunca é evidência de que nada acontece entre as linhas. Quando a tabela e o gráfico discordarem, aproxime o zoom no gráfico e diminua o passo antes de confiar em qualquer um dos dois.',
          'Lembre-se também de que indefinido na tabela significa que a expressão não tem valor naquele x, não que a calculadora cometeu um erro. Ela está informando sobre o domínio: buracos, assíntotas e raízes quadradas de números negativos aparecem todos como linhas indefinidas. Leia essas linhas como informação, combine a tabela com o gráfico e a álgebra, e você terá um quadro completo que nenhuma visão isolada dá por si só.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'sin(x)', '(x^2 - 1)/(x - 1)'],
    keyTakeaways: [
      'A tabela de valores lista valores exatos de y para cada expressão em valores escolhidos de x; abra-a a partir do painel de análise.',
      'Escolha o início e o passo de acordo com a pergunta: inteiros para uma visão geral, passos pequenos para zeros, buracos e limites.',
      'Uma mudança de sinal entre linhas localiza um zero; confirme-o com os marcadores de raiz.',
      'Uma linha indefinida com vizinhos finitos expõe um buraco; vizinhos explodindo apontam para uma assíntota vertical.',
      'A tabela sugere limites, mas nunca os prova: diminua o passo, confira o gráfico e confirme com álgebra.',
    ],
    images: [
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-1.png',
        alt: 'Três gráficos: a parábola y = x^2 - 4, uma onda senoidal e o gráfico em forma de reta de (x^2 - 1)/(x - 1)',
        caption:
          'As três expressões x^2 - 4, sin(x) e (x^2 - 1)/(x - 1) plotadas juntas. A tabela de valores compara pontos exatos nas três ao mesmo tempo.',
      },
      {
        src: '/images/learn/how-to-use-the-table-of-values/graph-2.png',
        alt: 'Parábola y = x^2 - 4 com vértice em (0, -4) e interseções com o eixo x em (-2, 0) e (2, 0)',
        caption:
          'x^2 - 4 sozinha. Sua tabela lê valores exatos como f(3) = 5 e f(2) = 0, com uma mudança de sinal marcando cada zero.',
      },
    ],
    faqs: [
      {
        q: 'Como faço para a tabela mostrar um valor específico de x, como 2.5?',
        a: 'Ajuste o tamanho do passo para que a tabela caia nele: com início 0 e passo 0.5, as linhas incluem 2.5. Em geral, escolha um passo que divida a distância do seu valor inicial até o valor de x que você quer.',
      },
      {
        q: 'Por que uma linha da tabela mostra indefinido?',
        a: 'A expressão não tem valor naquele x. Isso acontece em buracos de funções racionais, em assíntotas verticais e sempre que uma raiz quadrada ou um logaritmo recebe uma entrada fora de seu domínio. Confira as linhas vizinhas: vizinhos finitos sugerem um buraco, vizinhos explodindo sugerem uma assíntota.',
      },
      {
        q: 'A tabela prova quanto vale um limite?',
        a: 'Não. Uma tabela pode sugerir fortemente um limite, como mostram as linhas de sin(x)/x se aproximando de 1, mas um número finito de amostras nunca constitui uma prova. Use a tabela para formar a conjectura e depois confirme-a com álgebra ou com um gráfico ampliado.',
      },
    ],
    related: [
      '/pt/learn/holes-in-rational-functions/',
      '/pt/learn/understanding-derivatives/',
      '/pt/scientific-calculator/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/graph-ellipses-and-hyperbolas/',
      '/pt/learn/graph-3d-functions/',
      '/pt/learn/increasing-and-decreasing-intervals/',
    ],
  },
  {
    slug: 'getting-started-graphing-calculator',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar em uma Calculadora Gráfica: Guia para Iniciantes',
    description:
      'Novo em calculadoras gráficas? Digite sua primeira função, ajuste a visualização e adicione mais expressões neste guia para iniciantes.',
    sections: [
      {
        heading: 'A resposta curta',
        body: [
          'Para graficar uma função em nossa calculadora gráfica, digite apenas o lado direito da equação em uma linha de expressão. Para y = x², digite x^2 e o gráfico aparece imediatamente — sem necessidade do sinal de igual.',
          'Use ^ para potências e * para multiplicação, então y = 2x + 1 vira 2*x + 1. Toda função suportada — sin, cos, log, sqrt e mais — funciona da mesma forma: basta digitar a expressão e ver a curva aparecer.',
          'A linha de expressão também oferece as teclas matemáticas padrão. Para y = √x, digite sqrt(x); para y = sin x, digite sin(x). Constantes também funcionam: pi e e são reconhecidos, então sin(pi/2) plota corretamente e e^x pode ser digitado como e^x ou exp(x). Se você consegue digitar em uma calculadora científica, consegue digitar aqui — a sintaxe é deliberadamente a mesma.',
        ],
      },
      {
        heading: 'Digitando sua primeira função',
        body: [
          'Clique na primeira linha de expressão e digite x^2. A calculadora lê isso como uma expressão cartesiana, y = x², e desenha a conhecida parábola voltada para cima. As teclas de parênteses são suas melhores amigas: para algo como y = (x + 1)^2, os parênteses dizem à calculadora exatamente a que a potência se aplica.',
          'Se você digitar algo que a calculadora não consegue entender, ela dirá isso em vez de adivinhar — verifique se cada parêntese de abertura tem um parceiro e se a multiplicação usa *. Você pode editar qualquer expressão clicando nela; o gráfico é atualizado ao vivo enquanto você digita.',
          'Dois erros causam a maioria dos erros do primeiro dia. Um é o sinal de multiplicação que falta: 2(x + 1) parece certo no papel, mas a calculadora precisa de 2*(x + 1). O outro é parênteses desequilibrados — conte seus colchetes de abertura e fechamento antes de procurar problemas maiores. Quando uma expressão mostra um erro, a correção é quase sempre um desses dois.',
        ],
      },
      {
        heading: 'Ajustando a visualização: deslocar e zoom',
        body: [
          'A parte do gráfico que você vê se chama janela. Arraste o gráfico com o mouse (ou com o dedo em telas de toque) para deslocar para a esquerda, direita, cima ou baixo, e use os controles de zoom — ou a rolagem — para ampliar um detalhe ou afastar para ver o quadro geral.',
          'Um bom hábito quando algo parece errado: afaste o zoom. Um gráfico que parece ser uma reta pode ser uma curva ampliada, e um gráfico "desaparecido" muitas vezes está apenas fora da janela atual. O zoom é como você ajusta a visualização à pergunta que está fazendo.',
          'Pense na janela como uma câmera. Para y = sin(x), uma janela de x = −10 a x = 10 mostra cerca de três ondas completas — o suficiente para ver o padrão repetido — enquanto ampliar a origem mostra uma única crista em detalhe. Não há uma única janela correta; a certa é a que responde à sua pergunta, então desloque e amplie livremente até que o recurso de que você precisa fique claro.',
        ],
      },
      {
        heading: 'Adicionando uma segunda (e terceira) expressão',
        body: [
          'Cada linha de expressão guarda um gráfico, então adicione uma nova linha para cada nova função. Experimente digitar sin(x) abaixo da sua linha x^2 — agora as duas curvas compartilham os eixos, o que facilita ver de relance comparações como "onde a onda senoidal cruza a parábola?"',
          'Além da forma cartesiana padrão, a calculadora também suporta expressões paramétricas, equações polares, inequações, pontos e tabelas de valores. Você não precisa disso no primeiro dia, mas saber que existem ajuda a reconhecer a ferramenta certa mais tarde.',
          'Você também pode misturar tipos em uma tela. Plote a inequação y > x^2 junto com a própria parábola x^2 para ver exatamente qual região fica sombreada, ou adicione um ponto em (2, 4) para marcar um local na curva. Camadas de tipos assim transformam a calculadora de uma ferramenta de gráficos em um espaço de trabalho completo para explorar um problema.',
        ],
      },
      {
        heading: 'Para onde ir agora',
        body: [
          'Depois que você consegue digitar, deslocar e ampliar, as próximas habilidades naturais são ler recursos-chave de um gráfico: encontrar raízes e zeros, marcar mínimos e máximos locais e encontrar onde dois gráficos se intersectam. Tudo isso está coberto neste centro de aprendizado.',
          'Se a sua turma está trabalhando com uma família específica de funções, o centro também tem guias para quadráticas, equações polares, funções por partes e a tabela de valores — escolha o que corresponde à lição de casa desta noite.',
          'A maneira mais rápida de se sentir à vontade é dez minutos de brincadeira: grafique x^2, depois mude para x^3, depois para (x - 2)^2 + 1, observando como cada edição move a curva. Você construirá uma intuição para a sintaxe e a janela que nenhum manual pode dar — e todos os guias posteriores deste centro pressupõem exatamente esse nível de conforto.',
        ],
      },
    ],
    tryExpressions: ['x^2', '2*x + 1', 'sin(x)'],
    keyTakeaways: [
      'Digite apenas o lado direito da equação — sem necessidade do sinal de igual.',
      'Use ^ para potências e * para multiplicação, por exemplo, 2*x + 1.',
      'Arraste para deslocar e role para ampliar, para que a janela corresponda à sua pergunta.',
      'Cada nova linha de expressão adiciona outro gráfico nos mesmos eixos.',
      'Cartesiana é o padrão; formas paramétrica, polar e de inequação também existem.',
    ],
    images: [
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-1.png',
        alt: 'Gráfico limpo na janela padrão mostrando x^2 como uma parábola, 2*x + 1 como uma reta e sin(x) como uma onda, todos em um mesmo conjunto de eixos',
        caption:
          'Três expressões — x^2, 2*x + 1 e sin(x) — plotadas juntas na visualização padrão. Note como cada nova linha de expressão adiciona outro gráfico nos mesmos eixos, para que as curvas possam ser comparadas diretamente.',
      },
      {
        src: '/images/learn/getting-started-graphing-calculator/graph-2.png',
        alt: 'Gráfico limpo na janela padrão da única parábola y = x^2 centrada na origem',
        caption:
          'Seu primeiro gráfico: digitar x^2 sozinho produz a conhecida parábola voltada para cima. Esta visualização na janela padrão é o ponto de partida para todo gráfico — desloque e amplie a partir daqui para explorar.',
      },
    ],
    faqs: [
      {
        q: 'Preciso digitar o sinal de igual ao entrar com uma função?',
        a: 'Não. Digite apenas o lado direito da equação. Para y = x², digite x^2 — a calculadora já sabe que cada linha de expressão é uma equação y = ....',
      },
      {
        q: 'Por que meu gráfico não está aparecendo?',
        a: 'A razão mais comum é que o gráfico está fora da janela atual. Afaste o zoom para ampliar a visualização e arraste para deslocar. Verifique também erros de digitação, como um parêntese que falta ou um * esquecido para a multiplicação.',
      },
      {
        q: 'Como escrevo 2x para a calculadora entender?',
        a: 'Digite 2*x com um sinal de multiplicação explícito. A calculadora não aceita multiplicação implícita como 2x ou 3(x + 1) — escreva sempre 2*x e 3*(x + 1).',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/graph-piecewise-functions/',
      '/pt/learn/graph-polar-equations/',
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-quadratic-equations',
    reviewedOn: '2026-11-28',
    title: 'Como Resolver Equações Quadráticas em uma Calculadora Gráfica',
    description:
      'Resolva equações quadráticas na calculadora gráfica: grafique a quadrática, marque as interseções com o eixo x e confira o discriminante.',
    sections: [
      {
        heading: 'A resposta curta',
        body: [
          'Para resolver uma equação quadrática em nossa calculadora gráfica, passe tudo para um lado, de modo que fique ax² + bx + c = 0, e depois digite o lado direito — por exemplo x^2 - 4 — em uma linha de expressão. As soluções são os valores de x onde a parábola cruza o eixo x.',
          'Use os marcadores de raiz/zero do painel de análise para fixar cada interseção com precisão. Onde a parábola cruza o eixo x é onde y = 0, que é exatamente o que "resolver a equação" significa.',
          'Isso funciona porque cada ponto no gráfico é um par (x, y) que satisfaz y = ax² + bx + c. Em uma interseção com o eixo x, y = 0, então o valor de x satisfaz ax² + bx + c = 0 — a própria equação que pediram para resolver. O gráfico não é apenas uma imagem da resposta; os cruzamentos são a resposta.',
        ],
      },
      {
        heading: 'Coloque na forma padrão primeiro',
        body: [
          'Uma equação quadrática pode chegar em muitas roupas: x² + 5 = 6x, (x + 1)² = 9 ou x² = 4. Passe todos os termos para um lado antes de graficar, para que cada equação fique algo = 0. Os três exemplos acima viram x^2 - 6*x + 5, x^2 + 2*x - 8 e x^2 - 4.',
          'Este passo não é opcional: as interseções com o eixo x do gráfico são as soluções apenas quando você grafica toda a expressão igualada a zero. Se você graficar x² em uma linha e 4 em outra, use a ferramenta de interseção nos dois gráficos — as coordenadas x dos pontos de interseção são as mesmas soluções.',
          'A forma de vértice precisa do mesmo tratamento. Para (x + 1)² = 9, passe os termos para obter x^2 + 2*x - 8 = 0 antes de graficar. Se expandir à mão parecer propenso a erros, grafique os dois lados separadamente — (x+1)^2 em uma linha e 9 na próxima — e leia as interseções. Os dois caminhos terminam nos mesmos valores de x; escolha aquele em que você tem menos chance de errar.',
        ],
      },
      {
        heading: 'Encontre os zeros com as ferramentas de análise',
        body: [
          'Com a quadrática graficada, abra o painel de análise e escolha o marcador de raiz/zero. Coloque-o perto de uma interseção com o eixo x e ele se encaixa no zero exato. Para x^2 - 4, você obterá x = 2 e x = −2; confira ambos substituindo de volta: 2² − 4 = 0 e (−2)² − 4 = 0.',
          'Amplie o zoom em uma interseção primeiro se o marcador cair em um lugar inesperado. Perto de uma raiz, a parábola cruza o eixo em um ângulo raso, e uma visão mais próxima ajuda a ferramenta a travar no ponto certo.',
          'Confira com a tabela de valores: encontre as linhas onde y muda de sinal, e o zero está entre elas. Para x^2 - 4, a tabela mostra y = −3 em x = 1 e y = 0 em x = 2 — a mudança de sinal delimita a raiz. Quando o marcador e a tabela concordam, você pode confiar na resposta.',
        ],
      },
      {
        heading: 'Leia o discriminante a olho',
        body: [
          'Antes mesmo de marcar as raízes, o gráfico diz quantas soluções reais existem. Uma parábola que cruza o eixo x duas vezes significa duas soluções reais (discriminante positivo). Uma que apenas toca o eixo em seu vértice — como x^2 + 2*x + 1, que toca em x = −1 — significa exatamente uma solução repetida (discriminante zero).',
          'Uma parábola que nunca toca o eixo x, como x^2 + 1, significa que não há soluções reais (discriminante negativo). Esta é a verificação de sanidade mais rápida da álgebra: a equação x² = −1 não tem solução real, e o gráfico mostra a curva flutuando inteiramente acima do eixo.',
          'O gráfico também mostra onde a quadrática é positiva ou negativa — os trechos acima do eixo versus abaixo dele. Para x^2 - 4, a parábola mergulha abaixo do eixo entre x = −2 e x = 2, então a inequação x² − 4 < 0 vale exatamente ali. Resolver equações e inequações é a mesma imagem lida de duas maneiras.',
        ],
      },
      {
        heading: 'Conecte o gráfico à fatoração',
        body: [
          'As interseções são a forma fatorada tornada visível. A parábola x^2 - 3*x + 2 cruza em x = 1 e x = 2, e de fato a quadrática se fatora como (x − 1)(x − 2). Cada interseção é a raiz de um fator: o gráfico cruza o eixo exatamente onde um fator é igual a zero.',
          'Use isso como um hábito de verificação: fatore a quadrática no papel e depois grafique para confirmar que as interseções correspondem aos seus fatores. Quando discordarem, o gráfico geralmente revela qual passo deu errado.',
          'Você também pode prever a contagem de raízes antes de graficar com o discriminante b² − 4ac. Para x^2 - 3*x + 2, isso é 9 − 8 = 1, positivo, então espere duas raízes distintas — e o gráfico confirma cruzamentos em x = 1 e x = 2. Previsão no papel, confirmação na tela: esse ciclo transforma a calculadora em uma ferramenta de verificação em vez de uma muleta.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4', 'x^2 - 3*x + 2', 'x^2 + 2*x + 1', 'x^2 + 1'],
    keyTakeaways: [
      'Reescreva a equação como ax² + bx + c = 0 e depois grafique o lado esquerdo.',
      'As soluções são as interseções com o eixo x — marque-as com a ferramenta de raiz/zero.',
      'Dois cruzamentos = duas soluções reais; um toque = uma solução repetida; nenhum = nenhuma solução real.',
      'Cada interseção com o eixo x corresponde a um fator (x − interseção) na forma fatorada.',
      'Amplie o zoom perto de uma interseção antes de colocar um marcador, para obter a melhor precisão.',
    ],
    images: [
      {
        src: '/images/learn/solve-quadratic-equations/graph-1.png',
        alt: 'Quatro parábolas: duas cruzando o eixo x duas vezes, uma tocando em x = -1 e uma flutuando acima do eixo',
        caption:
          'As quatro expressões de teste plotadas juntas. Da esquerda para a direita, você pode ler os três casos do discriminante: dois cruzamentos (duas soluções reais), um único toque em x = −1 (uma solução repetida) e nenhum contato com o eixo (nenhuma solução real).',
      },
      {
        src: '/images/learn/solve-quadratic-equations/graph-2.png',
        alt: 'A parábola y = x^2 - 4 sozinha, um formato de U simétrico cruzando o eixo x em x = -2 e x = 2',
        caption:
          'A parábola y = x^2 − 4 plotada sozinha. Ela cruza o eixo x em x = −2 e x = 2 — exatamente as duas soluções de x² − 4 = 0.',
      },
    ],
    faqs: [
      {
        q: 'E se a parábola nunca cruzar o eixo x?',
        a: 'Então a equação não tem soluções reais — o discriminante é negativo. Por exemplo, x² + 1 = 0 não tem solução real, e seu gráfico flutua inteiramente acima do eixo x. As soluções são números complexos, que o gráfico sozinho não consegue mostrar.',
      },
      {
        q: 'Grafico y = x² e y = 4 separadamente, ou y = x² − 4?',
        a: 'Os dois funcionam. Graficar x^2 - 4 e ler seus zeros é o caminho mais direto. Graficar x^2 e 4 como duas expressões e encontrar seus pontos de interseção dá as mesmas respostas — as coordenadas x das interseções são as soluções.',
      },
      {
        q: 'O que significa quando a parábola apenas toca o eixo?',
        a: 'Isso é uma raiz repetida (dupla): o discriminante é igual a zero. A quadrática x^2 + 2*x + 1 toca o eixo em x = −1, então a solução é x = −1 duas vezes, e a forma fatorada é (x + 1)².',
      },
    ],
    related: [
      '/pt/learn/getting-started-graphing-calculator/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/examples/projectile-motion/',
      '/pt/learn/function-transformations/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/math-functions/quadratic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'derivative-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar a Derivada em um Ponto em uma Calculadora Gráfica',
    description:
      'Encontre a derivada em um ponto com a ferramenta de reta tangente: coloque-a no seu valor de x e leia a inclinação. Exemplos resolvidos.',
    sections: [
      {
        heading: 'A resposta curta',
        body: [
          'Para encontrar a derivada de uma função em um ponto em nossa calculadora gráfica, grafique a função e abra a ferramenta de reta tangente do painel de análise. Coloque a tangente no valor de x que lhe interessa — a inclinação dessa reta tangente é a derivada naquele ponto.',
          'Por exemplo, grafique x^3 - 3*x, coloque a tangente em x = 2 e leia a inclinação: ela é 9, correspondendo à regra de cálculo f′(x) = 3x² − 3 avaliada em x = 2. Nenhuma fórmula para digitar — a ferramenta mede a inclinação da curva para você.',
          'A ideia por trás da ferramenta é a mesma definição que você encontra na aula: a derivada é o limite das inclinações das retas secantes à medida que os dois pontos se fundem. A ferramenta de tangente pula o limite e mede a inclinação final diretamente. É por isso que seu número concorda com as regras de diferenciação — ela calcula a mesma quantidade, apenas numericamente em vez de simbolicamente. Ajuda pensar na derivada como uma leitura de velocímetro. Em um gráfico de distância versus tempo, a inclinação da tangente em um instante é a velocidade naquele instante; em uma curva de lucro, é o lucro marginal de mais uma unidade. A ferramenta de tangente transforma qualquer pergunta do tipo "quão rápido agora" em um número que você pode ler na tela.',
        ],
      },
      {
        heading: 'Passo a passo com a ferramenta de tangente',
        body: [
          'Primeiro, digite a função em uma linha de expressão — use x^3 - 3*x como sua curva de prática. Em seguida, abra o painel de análise e selecione a ferramenta de reta tangente, depois escolha (ou digite) o valor de x onde você quer a derivada. Uma reta aparece encostada na curva naquele ponto, rotulada com sua inclinação.',
          'O rótulo da inclinação é a sua resposta: é f′(a), a taxa de variação instantânea em x = a. Mova a tangente ao longo da curva e observe a inclinação mudar — onde a curva é íngreme, a inclinação é grande; onde ela se achata, a inclinação encolhe até zero.',
          'Se o seu valor de x não for um número redondo, digite-o exatamente em vez de arrastar o ponto. Para a derivada de sin(x) em x = pi/2, digite pi/2 como o ponto — a tangente fica plana e a inclinação lê 0, confirmando que a onda senoidal atinge o pico ali. Digitar o ponto evita a oscilação de arrastar e dá a leitura mais limpa. Certifique-se de que a tangente está ligada à expressão certa quando várias estão graficadas. Com x^3 - 3*x, x^2 e sin(x) todos na tela, selecione a curva primeiro e depois o ponto — caso contrário, a inclinação que você ler pode pertencer à função errada. Na dúvida, oculte as outras expressões temporariamente para que apenas a sua curva-alvo fique visível.',
        ],
      },
      {
        heading: 'Veja a derivada inteira com o gráfico da derivada',
        body: [
          'Se, em vez de um ponto, você quiser a derivada em toda parte, use o gráfico da derivada numérica no painel de análise. Ele desenha uma nova curva mostrando f′(x) em toda a janela visível — a própria função inclinação.',
          'Leia o gráfico da mesma forma que leria qualquer gráfico: sua altura em x = a é a derivada em a. Para a curva de prática x^3 - 3*x, o gráfico da derivada é a parábola voltada para cima 3x² − 3, mergulhando abaixo do eixo entre x = −1 e x = 1, onde a curva original inclina para baixo. Passar o cursor sobre o gráfico da derivada em qualquer x dá a derivada daquele ponto numericamente.',
          'O gráfico da derivada também é a maneira mais rápida de ver onde uma função cresce ou decresce: onde quer que a curva da derivada fique acima do eixo, a original está subindo; onde quer que fique abaixo, a original está descendo. Os zeros do gráfico da derivada são os pontos de virada da original — uma imagem responde a três perguntas. O gráfico também resolve uma confusão comum: a derivada não é a própria reta tangente, mas a inclinação dessa reta. O gráfico desenha cada inclinação como uma altura, convertendo "inclinação" em um valor y comum que você pode ler, comparar e até analisar mais. Essa reformulação é toda a ideia do cálculo em uma imagem.',
        ],
      },
      {
        heading: 'Um exemplo resolvido para testar sua compreensão',
        body: [
          'Tome f(x) = x². Sua derivada é f′(x) = 2x, então em x = 3 a derivada deve ser 6. Grafique x^2, coloque a tangente em x = 3 e confirme que a ferramenta informa uma inclinação de 6. Essa verificação cria confiança: sempre que o número da ferramenta corresponder à regra da potência que você aprendeu na aula, você sabe que está usando-a corretamente.',
          'Agora tente um ponto onde a resposta é zero. No mesmo gráfico, mova a tangente para x = 0 — o fundo da parábola. A tangente fica plana, inclinação 0, que é exatamente onde fica o mínimo da função. Derivada zero marca os pontos de virada de uma curva suave.',
          'Experimente a mesma verificação em uma função trigonométrica. A derivada de sin(x) é cos(x), então em x = 0 a derivada deve ser cos(0) = 1. Grafique sin(x), coloque a tangente em x = 0 e confirme que a inclinação lê 1 — a onda cruza a origem a 45 graus. Um exemplo confirmado por família de funções cria o hábito de verificar antes de confiar. Mantenha uma pequena biblioteca de exemplos verificados: x^2 em x = 3 dá 6, sin(x) em x = 0 dá 1, e e^x em x = 0 dá 1, já que a derivada de e^x é ela mesma. Sempre que uma nova resposta parecer suspeita, execute novamente uma dessas verificações — se a ferramenta concordar com o valor conhecido, o método é sólido e a surpresa está na sua álgebra, não na ferramenta.',
        ],
      },
      {
        heading: 'Onde a derivada não existe',
        body: [
          'A ferramenta de tangente também expõe onde o cálculo falha. Grafique abs(x) — a função valor absoluto em forma de V — e coloque a tangente em x = 0. A ferramenta não consegue se decidir por uma única inclinação, porque a curva tem um canto agudo ali; a inclinação vindo da esquerda é −1 e da direita é +1.',
          'Isso é matemática honesta, não uma falha da ferramenta: a derivada em um canto ou cúspide genuinamente não existe. Se a leitura da inclinação pular ou se recusar a se estabilizar enquanto você move o ponto, olhe para o gráfico — você provavelmente encontrou um ponto agudo.',
          'O mesmo aviso vale para tangentes verticais. Perto de uma, a leitura da inclinação cresce sem limite à medida que você se aproxima do ponto — o gráfico fica quase vertical, e nenhum número finito é a resposta certa. Sempre que a leitura se comportar de forma descontrolada, pare e olhe para a forma: a geometria sempre explica o número.',
        ],
      },
    ],
    tryExpressions: ['x^3 - 3*x', 'x^2', 'sin(x)'],
    keyTakeaways: [
      'A derivada em um ponto é igual à inclinação da reta tangente ali.',
      'Use a ferramenta de reta tangente do painel de análise — coloque-a no seu valor de x e leia a inclinação.',
      'O gráfico da derivada numérica desenha toda a função inclinação f′(x) de uma vez.',
      'Confira com a regra da potência em uma função conhecida (x² em x = 3 → inclinação 6).',
      'Cantos agudos como abs(x) em x = 0 não têm derivada — a ferramenta não consegue se decidir por uma inclinação.',
    ],
    images: [
      {
        src: '/images/learn/derivative-at-a-point/graph-1.png',
        alt: 'Três curvas: x^3 - 3*x com formato de onda, a parábola x^2 e a onda sin(x), plotadas juntas em um mesmo conjunto de eixos',
        caption:
          'As três curvas de prática — x^3 − 3x, x^2 e sin(x) — plotadas juntas. Coloque a ferramenta de tangente em qualquer uma delas e a leitura da inclinação dá a derivada naquele ponto.',
      },
      {
        src: '/images/learn/derivative-at-a-point/graph-2.png',
        alt: 'A curva y = x^3 - 3*x sozinha, mergulhando até um mínimo local perto de x = 1 e subindo até um máximo local perto de x = -1',
        caption:
          'A curva y = x³ − 3x plotada sozinha. A derivada é zero nos dois pontos de virada (x = −1 e x = 1), positiva onde a curva sobe e negativa onde ela desce — a ferramenta de tangente torna isso visível ponto a ponto.',
      },
    ],
    faqs: [
      {
        q: 'Posso simplesmente digitar uma fórmula de derivada como nDeriv?',
        a: 'Nossa calculadora não tem uma função nDeriv() para digitar. Em vez disso, use o painel de análise: a ferramenta de reta tangente dá a derivada em um único ponto, e o gráfico da derivada numérica desenha f′(x) em toda a janela. Os resultados são os mesmos — só o método difere.',
      },
      {
        q: 'Qual é a precisão da inclinação que a ferramenta informa?',
        a: 'É uma estimativa numérica da derivada verdadeira, precisa até várias casas decimais para funções suaves. Para lição de casa e para conferir seu trabalho, é efetivamente exata; se você precisa da resposta simbólica, diferencie no papel e use a ferramenta para verificar.',
      },
      {
        q: 'Por que a ferramenta de tangente se comporta de forma estranha em um canto?',
        a: 'Porque a derivada não existe ali. No canto de abs(x) em x = 0, a inclinação pela esquerda é −1 e pela direita é +1, então nenhuma inclinação única de tangente está correta. A recusa da ferramenta em se decidir é a resposta certa.',
      },
    ],
    related: [
      '/pt/learn/understanding-derivatives/',
      '/pt/learn/tangent-line-at-a-point/',
      '/pt/learn/getting-started-graphing-calculator/',
      '/pt/learn/solve-quadratic-equations/',
      '/pt/learn/find-local-minimum-and-maximum/',
      '/pt/learn/increasing-and-decreasing-intervals/',
      '/pt/math-functions/cubic/',
    ],
  },
  {
    slug: 'graph-step-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções Degrau e a Função Maior Inteiro',
    description:
      'Grafique funções degrau na calculadora gráfica com floor(x): a função maior inteiro desenha uma escada. Sintaxe, deslocamentos e tabelas explicados.',
    sections: [
      {
        heading: 'A resposta curta',
        body: [
          'Para graficar a função maior inteiro na nossa calculadora gráfica, digite floor(x) em uma linha de expressão. A função piso arredonda cada x para baixo até o inteiro mais próximo, e o gráfico sai como uma escada: degraus planos que saltam 1 a cada inteiro.',
          'O que você verá é uma série de segmentos horizontais — floor(2.7) = 2, floor(3) = 3, floor(3.2) = 3 — com um salto de descontinuidade em cada número inteiro. Essa forma de escada é a assinatura de toda função degrau.',
          'As funções degrau aparecem onde quer que uma quantidade salte em limiares: tarifas postais por peso, faixas de imposto por renda, notas de corte por pontuação. A calculadora as trata como qualquer outra função — digite floor(x) e você obtém a escada — o que facilita modelar essas situações e ler valores nos degraus.',
        ],
      },
      {
        heading: 'O que a função maior inteiro faz',
        body: [
          'A função maior inteiro, escrita ⌊x⌋ e também chamada de função piso, devolve o maior inteiro menor ou igual a x. Assim, floor(4.9) = 4, floor(4) = 4, e — o caso complicado — floor(−1.2) = −2, porque −2 é o maior inteiro que ainda é menor ou igual a −1.2.',
          'Cada valor de saída vale em um intervalo inteiro: floor(x) = 2 para todo x de 2 até (mas sem incluir) 3. É por isso que o gráfico é plano entre os inteiros e salta nos próprios inteiros — a função é constante em cada intervalo [n, n + 1).',
          'O lado negativo é onde os alunos se surpreendem, então teste na tabela: floor(−0.3) = −1, não 0. Arredondar para baixo significa em direção ao infinito negativo, não em direção a zero. A escada mantém sua forma, mas os rótulos mudam: o degrau na altura −1 abrange [−1, 0), assim como o degrau na altura 2 abrange [2, 3).',
        ],
      },
      {
        heading: 'Lendo a escada no gráfico',
        body: [
          'Observe com atenção o que a calculadora desenha em um salto, digamos em x = 2. O segmento que vem da esquerda fica na altura 1, e o segmento que começa em x = 2 fica na altura 2. Há uma lacuna genuína entre eles — uma descontinuidade de salto — que a calculadora mostra como uma quebra na escada, não como um conector inclinado.',
          'No inteiro exato, a função assume o valor maior: floor(2) = 2, já que o intervalo [2, 3) inclui seu extremo esquerdo. Cada degrau, portanto, inclui seu extremo esquerdo e exclui seu extremo direito, um detalhe que você pode confirmar na tabela de valores abaixo.',
          'Compare com ceil(x), a função teto, para afiar o quadro. Onde o piso salta para cima no inteiro, o teto já saltou: ceil(2) = 2, mas ceil(1.9) = 2 também, então seus degraus ficam uma unidade acima em cada intervalo aberto. Graficar floor(x) e ceil(x) juntos mostra duas escadas deslocadas por exatamente um — a diferença visual entre arredondar para baixo e arredondar para cima.',
        ],
      },
      {
        heading: 'Deslocando e escalando os degraus',
        body: [
          'As mesmas transformações que movem gráficos suaves também movem escadas. Digitar floor(x) + 2 eleva cada degrau em 2, e floor(x - 3) desloca toda a escada 3 unidades para a direita. Para deixar os degraus mais estreitos ou mais largos, escale por dentro: floor(2*x) coloca dois saltos por unidade, enquanto floor(x/2) estica cada degrau até a largura 2.',
          'Você também pode mudar a altura do degrau. floor(2*x)/2 produz degraus de altura 0.5 em vez de 1 — os saltos ainda caem em múltiplos de 0.5, só que com metade da altura. Experimente combinar deslocamentos e escalas até conseguir prever a escada antes de a calculadora desenhá-la.',
          'Os controles deslizantes tornam essa exploração rápida. Digite floor(x - h) + k e a calculadora transforma h e k em controles deslizantes arrastáveis — arraste h e a escada desliza para a esquerda e para a direita; arraste k e ela sobe ou desce. Ver os saltos se moverem enquanto você arrasta conecta a álgebra das transformações à imagem instantaneamente.',
        ],
      },
      {
        heading: 'Verificando valores com a tabela',
        body: [
          'Em um salto, só o gráfico não consegue dizer qual valor de extremo a função realmente assume — então abra a tabela de valores. Uma tabela para floor(x) mostra 1.99 → 1, 2 → 2, 2.01 → 2, confirmando que o salto em x = 2 cai no valor maior.',
          'A tabela também é como você lê o comportamento unilateral perto de um degrau: os valores logo à esquerda do inteiro se aproximam do degrau inferior, enquanto o próprio inteiro e tudo logo à sua direita ficam no degrau superior. Para perguntas no estilo por partes sobre "quanto vale f(2)?" versus "para onde f se aproxima perto de 2?", o gráfico mais a tabela dão a resposta completa.',
          'Um cuidado: nunca leia um limite em um salto só pelo gráfico. Quando x se aproxima de 2 pela esquerda, floor(x) se aproxima de 1; pela direita, se aproxima de 2 — então o limite bilateral não existe. A tabela mostra isso claramente com linhas em 1.99 e 2.01, enquanto o gráfico mostra a lacuna. As funções degrau são o exemplo clássico de por que o comportamento unilateral importa.',
        ],
      },
    ],
    tryExpressions: ['floor(x)', 'floor(2*x)/2', 'ceil(x)'],
    keyTakeaways: [
      'floor(x) é a função maior inteiro — digite diretamente; o gráfico é uma escada.',
      'Cada degrau abrange [n, n + 1): inclui o extremo esquerdo, exclui o direito.',
      'Os saltos nos inteiros são descontinuidades — a calculadora desenha quebras, não conectores.',
      'floor(x) + 2 desloca para cima, floor(x - 3) desloca para a direita, floor(2*x) estreita os degraus.',
      'Use a tabela de valores para confirmar qual valor a função assume exatamente em um salto.',
    ],
    images: [
      {
        src: '/images/learn/graph-step-functions/graph-1.png',
        alt: 'Três gráficos de escada: floor(x) com degraus unitários, floor(2*x)/2 com degraus de meia altura e ceil(x) com degraus deslocados para a direita',
        caption:
          'As três expressões de teste juntas. floor(x) dá a escada unitária clássica, floor(2*x)/2 dá degraus com metade da altura, e ceil(x) — a função teto — mostra a escada espelhada que arredonda para cima em vez de para baixo.',
      },
      {
        src: '/images/learn/graph-step-functions/graph-2.png',
        alt: 'O gráfico de escada de y = floor(x) sozinho, degraus planos subindo 1 a cada inteiro com quebras visíveis nos saltos',
        caption:
          'A função maior inteiro y = floor(x) plotada sozinha. Cada degrau horizontal abrange uma unidade e a função salta 1 a cada inteiro — a forma definidora de uma função degrau.',
      },
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre floor(x) e ceil(x)?',
        a: 'floor(x) arredonda para baixo até o inteiro mais próximo (floor(2.7) = 2), enquanto ceil(x) arredonda para cima (ceil(2.1) = 3). No gráfico, a escada do teto é a imagem espelhada: seus degraus ficam uma unidade acima, já que ceil(x) é igual a floor(x) + 1 para todo x não inteiro.',
      },
      {
        q: 'Por que há lacunas no gráfico em vez de retas verticais ligando os degraus?',
        a: 'Porque a função genuinamente não tem valores entre os degraus no salto — o gráfico vai da altura 1 logo à esquerda de x = 2 até a altura 2 em x = 2, sem nada no meio. Desenhar a quebra honestamente mostra a descontinuidade de salto; uma reta de ligação implicaria valores que não existem.',
      },
      {
        q: 'Posso graficar uma função degrau personalizada, como uma tabela de custos de envio?',
        a: 'Sim, usando a solução paramétrica para funções por partes: grafique uma expressão paramétrica por trecho plano (x = t, y = <preço>, com o intervalo de t ajustado ao intervalo daquele trecho). Cada trecho desenha seu próprio segmento horizontal, construindo a tabela degrau por degrau.',
      },
    ],
    related: [
      '/pt/learn/graph-piecewise-functions/',
      '/pt/learn/what-is-a-function/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/graphing-inequalities/',
      '/pt/learn/getting-started-graphing-calculator/',
      '/pt/math-functions/absolute-value/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'evaluate-functions-at-a-point',
    reviewedOn: '2026-11-28',
    title: 'Como Avaliar uma Função em um Ponto na Calculadora Gráfica',
    description:
      'Avalie uma função em um ponto na calculadora gráfica: use a tabela de valores ou trace o gráfico para responder f(3) = ?. Fluxo rápido explicado.',
    sections: [
      {
        heading: 'A resposta curta',
        body: [
          'Para avaliar uma função em um ponto — para responder "f(3) = ?" — digite a função em uma linha de expressão e abra a tabela de valores. Encontre a linha do seu valor de x e leia o y correspondente: esse número é o valor da função naquele ponto.',
          'Para f(x) = x² + 1, a linha da tabela para x = 3 mostra 10, então f(3) = 10. A tabela faz a substituição por você, exatamente e instantaneamente, sem erros de cálculo.',
          'Substituição é tudo o que a calculadora está fazendo — ela troca x por 3 em x² + 1 e calcula 9 + 1 = 10. Saber disso mantém você no comando: a tabela está fazendo substituição rápida, não mágica. Para funções simples, tente primeiro o cálculo mental e use a tabela para confirmar; para as complicadas, como 2.7*sin(1.3) + sqrt(5), deixe a tabela fazer o trabalho.',
        ],
      },
      {
        heading: 'Usando a tabela de valores',
        body: [
          'A tabela de valores lista x de um lado e o f(x) calculado do outro. Digite x^2 + 1 em uma linha de expressão, abra a tabela e role ou salte até x = 3 — a tabela mostra 10. Muitas tabelas permitem digitar um x específico diretamente, que é o caminho mais rápido quando você só precisa de um valor.',
          'A tabela brilha quando você precisa de vários valores de uma vez: f(−2), f(−1), f(0), f(1), f(2) aparecem como cinco linhas organizadas. São exatamente os dados de que você precisa para esboçar um gráfico à mão ou preencher uma tabela de lição de casa, calculados sem tocar em um único passo aritmético.',
          'A maioria das tabelas permite ajustar o tamanho do passo — a lacuna entre linhas consecutivas de x. Um passo de 1 dá a malha dos inteiros; um passo de 0.5 preenche as metades. Ao procurar onde uma função cruza o zero, encolha o passo ao redor da troca de sinal: linhas em 1.9, 2.0, 2.1 fixam o cruzamento muito melhor que linhas em 1, 2, 3. O tamanho do passo é um controle de zoom para a tabela.',
        ],
      },
      {
        heading: 'Traçando o ponto no gráfico',
        body: [
          'Se você quer ver o valor na própria curva, passe o mouse ou trace ao longo do gráfico. Ao se mover ao longo de x^2 + 1, um marcador acompanha a curva e exibe as coordenadas (x, y) ao vivo — pare em x = 3 e a leitura confirma (3, 10).',
          'O traçado é especialmente útil para pontos entre os inteiros agradáveis, onde a tabela pode não ter uma linha. Deslize o marcador até x = 2.5 em x^2 + 1 e leia y = 7.25 diretamente: o gráfico dá valores que a tabela pulou.',
          'O traçado tem mais um truque: o marcador gruda na curva, então você não pode ler acidentalmente um ponto fora do gráfico. Em esboços no papel, os alunos frequentemente leem alturas erradas; a leitura do traçado (2.5, 7.25) garante que o ponto está exatamente na função. Use-o sempre que uma pergunta pedir um valor "a partir do gráfico".',
        ],
      },
      {
        heading: 'Valores exatos e entradas especiais',
        body: [
          'Algumas entradas merecem respostas exatas em vez de decimais. Digite sin(x), abra a tabela e olhe para x = pi/2: o valor é 1, exatamente o que o círculo unitário prevê. A calculadora entende pi como uma constante, então sin(pi/2) usa a entrada exata e chega à resposta limpa.',
          'Observe as restrições de domínio da mesma forma. Grafique sqrt(x) e confira a tabela em x = −4: não há valor real, porque a raiz quadrada de um número negativo não é real. A entrada em branco ou de erro da tabela é a calculadora dizendo que −4 está fora do domínio da função — um fato que vale a pena notar antes de supor que todo x tem uma resposta.',
          'Frações também funcionam como entradas. Avalie sin(x) em x = pi/6 na tabela e você obtém 0.5 — o valor exato do círculo unitário, sem poeira decimal. Como pi é armazenado como uma constante verdadeira em vez de 3.14159, as avaliações em ângulos especiais saem limpas. Isso faz da tabela uma ferramenta legítima para conferir lições de trigonometria, não apenas aproximações decimais.',
        ],
      },
      {
        heading: 'Por que isso importa: notação de função',
        body: [
          'Toda pergunta "f(3) = ?" é a mesma ideia vestindo notação de função: o 3 entra na regra, a saída sai. Avaliar na calculadora reforça isso — a linha de expressão guarda a regra f, e a tabela ou o traçado alimenta entradas nela.',
          'Esta é a habilidade por trás de tópicos maiores: verificar se um ponto está em um gráfico (a tabela dá y = 10 em x = 3?), testar soluções candidatas de equações e construir os pares ordenados (3, 10) que viram pontos em um esboço desenhado à mão. Domine a avaliação e o resto do trabalho com funções fica mais fácil.',
          'A avaliação também é o motor dentro da resolução de equações. Para verificar se x = 2 resolve x² − 3x + 2 = 0, avalie x^2 - 3*x + 2 em x = 2: a tabela mostra 0, então 2 está confirmado como solução. Cada passo de "substituir de volta" que seu professor pede é uma avaliação — e agora você tem uma forma rápida e confiável de fazê-la.',
        ],
      },
    ],
    tryExpressions: ['x^2 + 1', 'sin(x)', 'sqrt(x)'],
    keyTakeaways: [
      'Digite a função, abra a tabela de valores e leia f(x) no seu x.',
      'Digite um x específico diretamente na tabela para a consulta mais rápida de um único valor.',
      'Trace ou passe o mouse ao longo do gráfico para ler valores entre as linhas da tabela.',
      'Constantes como pi funcionam na tabela — sin(pi/2) é avaliado como exatamente 1.',
      'Uma entrada em branco ou de erro na tabela significa que o x está fora do domínio da função.',
    ],
    images: [
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-1.png',
        alt: 'Três curvas plotadas juntas: a parábola x^2 + 1, a onda sin(x) e a curva da raiz quadrada sqrt(x) começando na origem',
        caption:
          'As três expressões de teste plotadas juntas: a parábola x² + 1, a onda senoidal sin(x) e a meia-curva de sqrt(x) começando na origem. Abra a tabela com qualquer uma delas graficada para avaliá-la em qualquer x.',
      },
      {
        src: '/images/learn/evaluate-functions-at-a-point/graph-2.png',
        alt: 'A parábola y = x^2 + 1 sozinha, uma forma de U com seu ponto mais baixo em (0, 1)',
        caption:
          'A parábola y = x² + 1 plotada sozinha. Sua tabela mostra f(3) = 10 — encontre a linha x = 3 e a coluna y dá o valor avaliado diretamente.',
      },
    ],
    faqs: [
      {
        q: 'Como avalio f(3) se minha função usa notação de função?',
        a: 'A calculadora não precisa da parte f(x) = — digite apenas a regra, x^2 + 1, em uma linha de expressão. Depois, a tabela de valores ou a leitura do traçado dá f(3) em x = 3.',
      },
      {
        q: 'E se o valor de x de que preciso não estiver na tabela?',
        a: 'Digite-o diretamente se sua tabela permitir valores de x personalizados, ou trace ao longo do gráfico: passe o marcador até o seu x e leia a leitura ao vivo de (x, y). O traçado funciona para qualquer x na janela visível, incluindo decimais que a tabela pulou.',
      },
      {
        q: 'A calculadora pode mostrar respostas exatas como √2 em vez de 1.414?',
        a: 'A tabela e o traçado dão valores decimais. Para formas exatas como sin(pi/2) = 1, a entrada usa a constante exata pi e o resultado é o valor limpo; para saídas irracionais como sqrt(2), você obtém a aproximação decimal.',
      },
    ],
    related: [
      '/pt/learn/what-is-a-function/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/getting-started-graphing-calculator/',
      '/pt/learn/solve-quadratic-equations/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/math-functions/cubic/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'estimate-limits-with-table',
    reviewedOn: '2026-11-28',
    title: 'Como Estimar Limites com uma Calculadora Gráfica (Método da Tabela)',
    description:
      'Estime limites com a tabela de valores: experimente valores de x dos dois lados, veja três exemplos clássicos e o que a tabela pode provar.',
    sections: [
      {
        heading: 'A resposta direta: monte uma tabela dos dois lados',
        body: [
          'Um limite pergunta para qual valor uma função se aproxima quando x se aproxima de algum número — e uma calculadora gráfica o estima avaliando a função em valores de x que ficam cada vez mais próximos daquele número, tanto pela esquerda quanto pela direita. Se as saídas se acomodarem no mesmo número dos dois lados, esse número é sua estimativa do limite.',
          'A ferramenta para isso é a tabela de valores: em vez de adivinhar pelo gráfico, você lê números reais calculados. Abra o painel de análise, escolha a tabela de valores e digite valores de x como 0.9, 0.99, 0.999 no lado esquerdo de x = 1 e 1.001, 1.01, 1.1 no lado direito. Quando os valores de y convergirem para o mesmo valor nas duas direções, você tem uma estimativa confiável — mas uma estimativa, não uma prova, como explica a seção 4.',
        ],
      },
      {
        heading: 'Passo a passo: o exemplo clássico de (x^2 − 1)/(x − 1)',
        body: [
          'Digite (x^2-1)/(x-1) como uma expressão cartesiana. Tente avaliá-la em x = 1 e a calculadora recusa — divisão por zero é indefinida ali, então a função tem um buraco em x = 1. Mas o limite pergunta para onde a função se aproxima perto de x = 1, não quanto ela vale em x = 1, e essas são duas perguntas diferentes.',
          'Abra a tabela de valores e digite 0.9, 0.99, 0.999, depois 1.001, 1.01, 1.1. As saídas mostram 1.9, 1.99, 1.999, 2.001, 2.01, 2.1 — se fechando em 2 dos dois lados. A álgebra confirma: para x ≠ 1, a expressão se simplifica para x + 1. Então o limite quando x se aproxima de 1 é 2, embora a própria função seja indefinida ali. Este é todo o sentido dos limites: comportamento perto de um ponto, independente do comportamento no ponto.',
          'Um segundo clássico pertence ao seu kit de ferramentas: sin(x)/x quando x se aproxima de 0. A função é indefinida em 0, mas a tabela em 0.1, 0.01, 0.001 mostra 0.9983, 0.99998, 0.9999998 — se aproximando de 1. Este limite é famoso porque nenhuma álgebra o simplifica; a tabela é genuinamente como a maioria dos alunos o encontra pela primeira vez, e o gráfico confirma o pico suave em (0, 1).',
        ],
      },
      {
        heading: 'Por que os dois lados importam',
        body: [
          'Um limite bilateral existe apenas quando as aproximações pela esquerda e pela direita concordam. Grafique abs(x)/x e monte uma tabela ao redor de x = 0: pela direita (0.1, 0.01, 0.001), toda saída é 1, e pela esquerda (−0.1, −0.01, −0.001), toda saída é −1. Os dois lados se recusam a concordar, então o limite quando x se aproxima de 0 não existe.',
          'Este é o passo que os iniciantes pulam: ler um lado e declarar vitória. Sempre experimente os dois. Na nossa calculadora, a tabela permite misturar valores de x livremente, então coloque valores do lado esquerdo e do lado direito na mesma tabela e observe se as saídas marcham em direção a um único número compartilhado ou se dividem em dois campos. Uma divisão significa que não há limite bilateral — e isso é uma resposta real, não uma falha do método.',
          'Os limites unilaterais merecem o mesmo cuidado. Às vezes um problema pede especificamente o limite pela direita (escrito com um pequeno sobrescrito +) ou pela esquerda — por exemplo, o limite pela direita de abs(x)/x em 0 é 1, enquanto o limite pela esquerda é −1. Na tabela, isso significa apenas ler os valores do lado solicitado. Os limites bilaterais exigem que ambos os limites unilaterais existam e concordem; quando um livro pede um limite unilateral, metade da tabela é a resposta inteira.',
        ],
      },
      {
        heading: 'O que uma tabela não pode provar',
        body: [
          'Uma calculadora avalia um número finito de pontos; um limite é uma afirmação sobre infinitos pontos. Para 1/x perto de x = 0, a tabela mostra saídas como 10, 100, 1000 à direita e −10, −100, −1000 à esquerda — a função explode em direções opostas, então não há limite finito. A tabela sugere isso fortemente, mas a conclusão de que ela cresce sem limite é seu julgamento matemático, não algo que a tabela provou.',
          'Pior, as tabelas podem enganar com funções oscilantes como sin(1/x) perto de 0, que balança entre −1 e 1 para sempre — alguns pontos amostrados podem sugerir acidentalmente um padrão que não existe. Trate a tabela como evidência, combine-a com o gráfico e reserve a palavra provar para a álgebra: a calculadora estima, e você conclui.',
        ],
      },
      {
        heading: 'Combine a tabela com o gráfico',
        body: [
          'O fluxo mais forte usa as duas visões. Grafique (x^2-1)/(x-1) junto com a reta horizontal y = 2 (experimente as expressões abaixo): a curva abraça a reta em toda parte, exceto o buraco em x = 1, que o gráfico revela e a tabela sozinha esconde. Enquanto isso, sin(x)/x mostra um pico suave de 1 em x = 0 nas duas visões, confirmando a tabela numericamente.',
          'Um hábito prático: sempre que uma tabela sugerir um limite, dê zoom no gráfico ao redor daquele ponto e confira se a imagem concorda — nenhuma assíntota escondida, nenhuma oscilação, nenhum comportamento dividido. Quando as duas visões contam a mesma história, sua estimativa é tão sólida quanto a evidência numérica permite. Para o lado das assíntotas dessa história, veja o artigo sobre assíntotas.',
          'Uma dica prática: escolha seus valores de x geometricamente, não aritmeticamente. Valores como 0.9, 0.99, 0.999 se aproximam do alvo dez vezes mais rápido a cada passo, então três entradas revelam a tendência que dez valores espaçados uniformemente borrariam. Se as saídas se estabilizarem nas casas decimais que importam para você, pare — mais dígitos custam tempo sem acrescentar insight. E quando um limite envolve o próprio infinito, como 1/x quando x cresce muito, o mesmo método funciona ao contrário: monte uma tabela com x = 10, 100, 1000 e observe as saídas 0.1, 0.01, 0.001 se acomodarem em direção a 0.',
        ],
      },
    ],
    tryExpressions: ['(x^2-1)/(x-1)', '2', 'sin(x)/x'],
    keyTakeaways: [
      'Um limite é estimado avaliando a função em valores de x que se aproximam do alvo tanto pela esquerda quanto pela direita.',
      'Para (x^2-1)/(x-1), os valores da tabela 1.9, 1.99, 1.999, … e 2.001, 2.01, 2.1, … convergem para 2 — o limite em x = 1.',
      'Um limite bilateral existe apenas se os dois lados concordarem; abs(x)/x se aproxima de 1 pela direita e de −1 pela esquerda, então seu limite em 0 não existe.',
      'As tabelas sugerem, mas nunca provam: 1/x explode perto de 0 e sin(1/x) oscila para sempre, casos em que só a amostragem pode enganar.',
      'Sempre confira a tabela com o gráfico — a tabela dá precisão, o gráfico revela buracos, assíntotas e oscilação.',
    ],
    images: [
      {
        src: '/images/learn/estimate-limits-with-table/graph-1.png',
        alt: 'Gráfico de (x^2-1)/(x-1) com a reta y = 2 e sin(x)/x, mostrando as duas funções se aproximando de seus limites',
        caption:
          'As expressões (x^2-1)/(x-1), y = 2 e sin(x)/x plotadas juntas. Note a primeira curva abraçando y = 2, exceto pelo buraco em x = 1, e sin(x)/x atingindo o pico em (0, 1).',
      },
      {
        src: '/images/learn/estimate-limits-with-table/graph-2.png',
        alt: 'Gráfico de (x^2-1)/(x-1) sozinho, uma curva parecida com uma reta com um buraco em x = 1',
        caption:
          'A função (x^2-1)/(x-1) sozinha. A curva segue y = x + 1 em toda parte, exceto o buraco em (1, 2), que o método da tabela detecta numericamente.',
      },
    ],
    faqs: [
      {
        q: 'Uma função pode ter um limite em um ponto onde ela é indefinida?',
        a: 'Sim — o limite descreve o comportamento perto do ponto, não nele. (x^2-1)/(x-1) é indefinida em x = 1, mas seu limite ali é 2, porque os valores próximos dos dois lados todos se aproximam de 2.',
      },
      {
        q: 'Quantos valores de tabela são suficientes?',
        a: 'Não há número mágico. Use vários de cada lado, cada um cerca de dez vezes mais próximo que o anterior (0.9, 0.99, 0.999, …), e pare quando as saídas se estabilizarem na precisão de que você precisa. Se elas nunca se estabilizarem, isso por si só já é informação.',
      },
      {
        q: 'Por que não ler o limite direto do gráfico?',
        a: 'Você pode, e deve conferir — mas os gráficos têm resolução de pixel limitada, enquanto uma tabela dá valores exatos calculados como 1.999 versus 2.001. A tabela é o instrumento mais preciso; o gráfico é a melhor visão geral.',
      },
    ],
    related: [
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/holes-in-rational-functions/',
      '/pt/learn/evaluate-functions-at-a-point/',
      '/pt/math-functions/reciprocal/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'line-of-best-fit',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar a Reta de Melhor Ajuste na Calculadora Gráfica',
    description:
      'Sem botão de regressão aqui — plote seus dados como pontos na calculadora, adicione y = m*x + b e arraste os controles até a reta se ajustar.',
    sections: [
      {
        heading: 'A resposta direta — e uma limitação honesta',
        body: [
          'Uma reta de melhor ajuste é a reta que melhor resume a tendência em uma nuvem de pontos de dados. Em algumas calculadoras, você a calcula com um comando de regressão (STAT, depois CALC, depois LinReg); nossa calculadora não tem módulo de estatística ou regressão, então não pode calcular essa reta para você. O que ela pode fazer é melhor para aprender: você plota seus dados como pontos, adiciona a expressão m*x + b e arrasta os controles deslizantes de m e b até a reta passar pelo meio dos pontos a olho.',
          'O resultado é uma reta ajustada, não a reta de mínimos quadrados — ajustar a olho é uma estimativa, e duas pessoas podem chegar a retas levemente diferentes. Essa honestidade é o ponto: você vê exatamente o que melhor significa (a reta que equilibra os pontos acima e abaixo dela) em vez de confiar em um número de caixa-preta. Para dados aproximadamente lineares, a reta a olho e a reta de regressão verdadeira geralmente acabam próximas.',
        ],
      },
      {
        heading: 'O que melhor ajuste realmente significa',
        body: [
          'A definição formal: a reta de melhor ajuste, ou reta de mínimos quadrados, é a reta que minimiza a soma das distâncias verticais ao quadrado — os resíduos — entre a reta e os pontos de dados. Elevar ao quadrado pune erros grandes mais que erros pequenos, então a reta segue a tendência geral em vez de perseguir qualquer outlier isolado.',
          'Você não precisa da fórmula para usar a ideia. Um bom ajuste significa que os pontos se espalham uniformemente acima e abaixo da reta, sem nenhuma curva óbvia sobrando. Se os pontos formam uma curva, nenhuma reta se ajusta bem — e esse é seu sinal de que um modelo linear é o modelo errado, algo que um botão de regressão jamais diria.',
          'Os dois números que você lê nos controles deslizantes têm significados simples. A inclinação m é a mudança prevista em y para cada aumento de uma unidade em x — no exemplo de estudo, cerca de 6.5 pontos de teste por hora de estudo. O intercepto b é o y previsto quando x = 0, o que só faz sentido se x = 0 estiver perto dos seus dados; prever notas para zero horas de estudo a partir desta reta é extrapolação, e a extrapolação é onde os modelos lineares mais frequentemente erram.',
        ],
      },
      {
        heading: 'O fluxo que outras calculadoras usam (conhecimento de fundo)',
        body: [
          'Em uma calculadora estilo TI, o fluxo clássico é: digite seus dados como duas listas em STAT EDIT, abra STAT CALC, escolha LinReg(ax+b) e leia a inclinação a, o intercepto b e o coeficiente de correlação r. Vale a pena saber que isso existe, porque livros e provas frequentemente presumem isso, e a comparação ajuda a entender o que nosso fluxo com controles deslizantes substitui.',
          'Mas note o que o botão esconde: a máquina escolhe a reta, e os alunos copiam os números sem perguntar se uma reta era apropriada. Nosso fluxo com controles deslizantes mantém esse julgamento com você — você decide se o ajuste parece certo, lê m e b nos controles deslizantes e pode ver imediatamente quando os dados se recusam a ser retos.',
        ],
      },
      {
        heading: 'Ajustando a olho na nossa calculadora, passo a passo',
        body: [
          'Primeiro, digite seus dados como expressões de ponto — uma expressão de ponto por par (x, y). Tome cinco alunos com horas de estudo e notas de teste: (1, 52), (2, 58), (3, 65), (4, 71), (5, 78). Os pontos aparecem como um gráfico de dispersão. Depois adicione a expressão cartesiana m*x + b: como m e b são identificadores livres, eles se tornam automaticamente variáveis de controle deslizante que você pode arrastar.',
          'Arraste m para ajustar a inclinação e b para ajustar a altura até a reta passar pelo meio da nuvem, com aproximadamente tantos pontos acima quanto abaixo e nenhuma curva sistemática restante. Leia os valores finais de m e b nos controles deslizantes — esses são sua inclinação e seu intercepto ajustados. Para os dados de horas de estudo acima, um ajuste cuidadoso a olho chega perto de m = 6.5 e b = 45: cada hora extra de estudo prevê cerca de 6.5 pontos extras, partindo de uma base perto de 45.',
          'Duas dicas práticas. Primeiro, comece com os controles deslizantes em m = 1 e b = 0, e ajuste m antes de b: acerte a inclinação, depois levante ou abaixe a reta até o lugar. Segundo, ajuste a janela aos seus dados antes de ajustar — se os pontos estiverem espremidos em um canto, toda reta parece igual. Uma boa janela mostra a nuvem inteira com um pouco de margem, o que torna o julgamento a olho dramaticamente mais fácil.',
        ],
      },
      {
        heading: 'Julgando o ajuste com resíduos',
        body: [
          'Depois de ajustar, abra a tabela de valores da sua reta nos valores de x dos dados e compare cada y previsto com o y medido. As diferenças — medido menos previsto — são os resíduos. Bons resíduos são pequenos e não mostram padrão: mais, menos, mais, menos, sem nenhuma ordem em particular.',
          'Uma verificação concreta de resíduos nos dados de estudo: com m = 6.5 e b = 45, as previsões em x = 1, 2, 3, 4, 5 são 51.5, 58, 64.5, 71, 77.5, contra os medidos 52, 58, 65, 71, 78 — resíduos 0.5, 0, 0.5, 0, 0.5. Eles são minúsculos e não mostram padrão, que é exatamente como parece um ajuste linear confiável. Se seus resíduos forem dez vezes maiores ou marcharem em uma sequência clara, continue ajustando os controles deslizantes.',
          'Se os resíduos começarem negativos, virarem positivos e depois voltarem a negativos, os dados curvam e uma reta é o modelo errado — tente uma quadrática. Essa verificação de resíduos é o mesmo diagnóstico que estatísticos profissionais usam, e funciona igualmente bem em um ajuste a olho. Lembre-se da limitação: sua reta é uma estimativa visual, então apresente-a como uma aproximação (cerca de 6.5 pontos por hora), não como uma estatística calculada.',
        ],
      },
    ],
    tryExpressions: ['m*x + b', '2*x + 1'],
    keyTakeaways: [
      'Nossa calculadora não tem comando de regressão; o fluxo honesto é plotar os pontos, adicionar y = m*x + b e arrastar os controles deslizantes de m e b até a reta se ajustar a olho.',
      'A reta de melhor ajuste (mínimos quadrados) minimiza a soma das distâncias verticais ao quadrado — os resíduos — entre a reta e os pontos.',
      'Um bom ajuste tem pontos espalhados uniformemente acima e abaixo da reta; m é a mudança prevista em y por unidade de x, e b é o y previsto quando x = 0.',
      'Confira os resíduos — medido menos previsto — na tabela de valores; um padrão nos resíduos significa que uma reta é o modelo errado.',
      'Ajustes a olho são estimativas: apresente-os como aproximações e use software estatístico adequado quando a precisão importar.',
    ],
    images: [
      {
        src: '/images/learn/line-of-best-fit/graph-1.png',
        alt: 'Gráfico de dispersão de pontos de dados com uma reta ajustada y = m*x + b passando pelo meio dos pontos',
        caption:
          'Pontos de dados plotados com a reta ajustada y = m*x + b. Arraste os controles deslizantes de m e b até a reta passar pelo meio da nuvem, equilibrando pontos acima e abaixo.',
      },
      {
        src: '/images/learn/line-of-best-fit/graph-2.png',
        alt: 'A reta y = m*x + b mostrada sozinha com seus controles deslizantes de inclinação e intercepto',
        caption:
          'A reta de controles deslizantes y = m*x + b sozinha. Ajustar m muda a inclinação e b muda a altura — os dois controles de qualquer ajuste linear.',
      },
    ],
    faqs: [
      {
        q: 'Por que a calculadora não calcula simplesmente a reta de regressão?',
        a: 'Nossa calculadora é uma ferramenta de gráficos, não um pacote de estatística — ela não tem módulo LinReg nem de estatística de listas. O fluxo com controles deslizantes substitui o botão pelo julgamento: você ajusta a reta a olho, o que ensina o que melhor ajuste significa em vez de escondê-lo.',
      },
      {
        q: 'Ajustar a olho é preciso o suficiente?',
        a: 'Para dados aproximadamente lineares, um ajuste cuidadoso a olho geralmente chega perto da reta de mínimos quadrados — perto o suficiente para estimativas de lição de casa e para decidir se um modelo linear faz sentido. Para análise publicada, use software estatístico adequado e informe o método.',
      },
      {
        q: 'E se os pontos formarem uma curva?',
        a: 'Então nenhuma reta se ajusta bem, e os resíduos mostrarão um padrão — por exemplo, negativo, depois positivo, depois negativo novamente. Esse padrão está dizendo para tentar um modelo curvo como uma quadrática; não force uma reta através de dados curvos.',
      },
    ],
    related: [
      '/pt/learn/estimate-limits-with-table/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/evaluate-functions-at-a-point/',
      '/pt/learn/function-transformations/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'amplitude-period-phase-shift',
    reviewedOn: '2026-11-28',
    title: 'Amplitude, Período e Deslocamento de Fase: Graficando Transformações de Seno e Cosseno',
    description:
      'Digite A*sin(B*(x − C)) + D e arraste quatro controles para ver o que amplitude, período e deslocamentos fazem com as ondas de seno e cosseno.',
    sections: [
      {
        heading: 'A resposta direta: uma expressão, quatro controles deslizantes',
        body: [
          'Digite A*sin(B*(x - C)) + D como uma expressão cartesiana. Como A, B, C e D são identificadores livres, cada um se torna automaticamente um controle deslizante que você pode arrastar — e cada controle deslizante controla exatamente uma característica da onda: A a altura, B a frequência, C a posição horizontal, D a posição vertical. Arraste um de cada vez e observe o que muda; esse único experimento ensina mais que qualquer definição.',
          'Os quatro números têm nomes padrão: a amplitude é |A| (metade da altura total da onda), o período é 2*π/|B| (o comprimento de um ciclo completo), o deslocamento de fase é C (o quanto a onda desliza para a esquerda ou para a direita) e D é o deslocamento vertical (a linha média ao redor da qual a onda oscila). Tudo abaixo é apenas desdobrar esses quatro fatos.',
        ],
      },
      {
        heading: 'Amplitude e deslocamento vertical: A e D',
        body: [
          'A amplitude |A| mede o quanto a onda balança acima e abaixo de sua linha média. Com D = 0, o gráfico de 2*sin(x) alcança y = 2 e y = −2 — duas vezes mais alto que sin(x). Um A negativo, como −2*sin(x), vira a onda de cabeça para baixo; a amplitude continua sendo |−2| = 2, porque amplitude é uma distância e nunca é negativa.',
          'D desliza toda a onda para cima ou para baixo: a linha média se move de y = 0 para y = D, e a onda oscila entre D − |A| e D + |A|. Assim, 2*sin(x) + 1 balança entre −1 e 3. Arraste o controle deslizante de D e note que a forma nunca muda — o deslocamento vertical é pura translação, independente de todo o resto.',
          'Tente ler uma sem ajuda: para y = 3*sin(x) − 2, a amplitude é 3, a linha média é y = −2 e a onda balança entre −5 e 1. Digite-a, depois arraste A de 3 até 1 e observe a faixa encolher em direção à linha média — a própria linha média nunca se move, porque A e D são controles independentes. Essa independência é toda a razão pela qual a forma de quatro parâmetros vale a pena aprender: cada controle deslizante faz exatamente um trabalho.',
        ],
      },
      {
        heading: 'Período: B aperta e estica',
        body: [
          'O período de sin(x) é 2π — uma onda completa a cada 2π unidades. Multiplicar a entrada por B aperta (|B| > 1) ou estica (|B| < 1) a onda horizontalmente, e o novo período é 2*π/|B|. Para 2*sin(3*x), o período é 2π/3, então três ondas completas cabem no espaço onde antes cabia uma.',
          'Observe o controle deslizante de B: conforme B cresce, mais ondas se aglomeram na mesma janela enquanto a altura nunca muda. Um B negativo, como sin(−x), espelha a onda da esquerda para a direita — o que, para o seno, é igual a −sin(x) — e a fórmula do período usa |B| porque um período, como uma amplitude, é sempre positivo.',
          'Uma confusão frequente: B não é exatamente o número de ondas por 2π unidades — a afirmação precisa é que exatamente |B| ciclos completos cabem em cada janela de 2π de largura. Para B = 3, três ondas ocupam 0 a 2π; para B = 0.5, uma única onda se estende de 0 a 4π. Se você quer uma onda que complete exatamente 5 ciclos entre 0 e 2π, ajuste B = 5 — e a fórmula do período 2π/5 confirma que cada ciclo tem 2π/5 de largura.',
        ],
      },
      {
        heading: 'Deslocamento de fase: C desliza a onda para os lados',
        body: [
          'A expressão sin(B*(x − C)) desloca a onda horizontalmente em C: um C positivo a move para a direita, um C negativo a move para a esquerda. Esta é a mesma inversão dentro dos parênteses das transformações gerais de funções — o que parece subtração move o gráfico para a direita. Em 2*sin(3*(x − π/4)) + 1, o deslocamento de fase é π/4 para a direita.',
          'Juntando tudo nesse exemplo: amplitude 2, período 2π/3, deslocamento de fase π/4 para a direita, linha média y = 1, então a onda oscila entre −1 e 3. Leia qualquer seno transformado assim — A, B, C, D em ordem — e você pode esboçá-lo sem tocar na calculadora.',
          'Cuidado com a forma fatorada: o deslocamento de fase só é C quando a expressão está escrita como B*(x − C). Em 2*sin(3*x − π/4), o deslocamento não é π/4 — fatore o 3 primeiro para obter 2*sin(3*(x − π/12)), revelando um deslocamento para a direita de π/12. Este é o erro de álgebra mais comum com deslocamentos de fase, e a forma com controles deslizantes A*sin(B*(x - C)) + D existe justamente para mantê-lo na forma fatorada segura.',
        ],
      },
      {
        heading: 'O cosseno segue as mesmas regras',
        body: [
          'Tudo acima se aplica ao cosseno: A*cos(B*(x − C)) + D tem amplitude |A|, período 2π/|B|, deslocamento de fase C e linha média y = D. A única diferença é a forma inicial — o cosseno começa em seu máximo, enquanto o seno começa em sua linha média subindo.',
          'Na verdade, um deslocamento de fase transforma um no outro: cos(x) = sin(x + π/2). Se seus dados começam em um pico, use o cosseno; se começam no meio da subida, use o seno — depois ajuste A, B, C, D exatamente da mesma forma. Compare sua onda transformada com a função original sin(x) usando as expressões abaixo para ver o efeito de cada parâmetro isoladamente.',
          'Você também pode trabalhar ao contrário: dada uma onda graficada, meça os parâmetros. A linha média D fica no meio entre o máximo e o mínimo; a amplitude A é a distância da linha média até qualquer extremo; o período é a distância horizontal entre dois picos adjacentes, dando B = 2π/período; e o deslocamento de fase é o quanto o primeiro pico está distante de onde sin(x) atinge o pico. Use os marcadores de mínimo e máximo do painel de análise para ler os extremos com precisão, e você pode reconstruir toda a fórmula a partir da imagem.',
        ],
      },
    ],
    tryExpressions: ['A*sin(B*(x - C)) + D', 'sin(x)'],
    keyTakeaways: [
      'y = A*sin(B*(x − C)) + D coloca cada característica da onda em seu próprio controle deslizante: A amplitude, B frequência, C deslocamento de fase, D deslocamento vertical.',
      'Amplitude = |A|, metade da altura de pico a vale; período = 2π/|B|, o comprimento de um ciclo completo.',
      'C positivo desloca a onda para a direita e C negativo desloca para a esquerda; D move a linha média para y = D, então a onda abrange de D − |A| a D + |A|.',
      'O cosseno segue regras idênticas — cos(x) = sin(x + π/2), então um deslocamento de fase converte um no outro.',
      'Leia qualquer seno transformado na ordem A, B, C, D para esboçar amplitude, período, deslocamento e linha média sem a calculadora.',
    ],
    images: [
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-1.png',
        alt: 'A onda transformada A*sin(B*(x - C)) + D plotada com a função original sin(x) para comparação',
        caption:
          'A*sin(B*(x - C)) + D junto com sin(x). Arraste os controles deslizantes de A, B, C, D um de cada vez para isolar o efeito de amplitude, período, deslocamento de fase e deslocamento vertical.',
      },
      {
        src: '/images/learn/amplitude-period-phase-shift/graph-2.png',
        alt: 'A expressão A*sin(B*(x - C)) + D graficada sozinha como uma onda senoidal transformada',
        caption:
          'A*sin(B*(x - C)) + D sozinha. A amplitude |A| define a altura, 2π/|B| define o período, C define o deslocamento de fase e D define a linha média.',
      },
    ],
    faqs: [
      {
        q: 'Qual é a diferença entre deslocamento de fase e período?',
        a: 'O período (2π/|B|) é o comprimento de um ciclo da onda — o quanto a onda está apertada. O deslocamento de fase (C) é onde a onda começa — o quanto ela desliza para a esquerda ou para a direita. Mudar B nunca move a onda para os lados; mudar C nunca muda sua largura.',
      },
      {
        q: 'A amplitude pode ser negativa?',
        a: 'Não — a amplitude é definida como |A|, uma distância, então é sempre não negativa. Um A negativo vira a onda verticalmente (2*sin(x) versus −2*sin(x) são imagens espelhadas), mas ambas têm amplitude 2.',
      },
      {
        q: 'Por que (x − C) desloca o gráfico para a direita em vez de para a esquerda?',
        a: 'Porque o deslocamento pergunta onde a onda alcança o valor que costumava alcançar em 0. Para sin(x − π/4) ser igual a sin(0), você precisa de x = π/4 — um ponto à direita. Dentro dos parênteses, a direção horizontal sempre parece invertida.',
      },
    ],
    related: [
      '/pt/learn/line-of-best-fit/',
      '/pt/learn/function-transformations/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/cosine/',
      '/pt/examples/trigonometric-interference/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'solve-systems-of-equations',
    reviewedOn: '2026-11-28',
    title: 'Como Resolver um Sistema de Equações na Calculadora Gráfica',
    description:
      'Converta para a forma inclinação-intercepto, grafique as duas retas na calculadora gráfica e deixe os marcadores de interseção resolverem o sistema.',
    sections: [
      {
        heading: 'A resposta direta: grafique as duas, leia a interseção',
        body: [
          'Um sistema de equações pede o ponto ou os pontos que satisfazem todas as equações ao mesmo tempo — e em um gráfico, isso é exatamente onde as curvas se cruzam. Digite cada equação resolvida para y como sua própria expressão cartesiana, depois abra o painel de análise e use os marcadores de interseção: cada marcador é uma solução do sistema.',
          'Por exemplo, digite 2*x + 1 e -x + 4. As retas se cruzam em (1, 3), e o marcador de interseção mostra isso: x = 1, y = 3 satisfazem as duas equações, já que 2*1 + 1 = 3 e −1 + 4 = 3. Graficar transforma a tarefa algébrica de resolver simultaneamente na pergunta visual de onde os gráficos se encontram.',
        ],
      },
      {
        heading: 'Primeiro converta para a forma inclinação-intercepto',
        body: [
          'A calculadora grafica expressões de y, então uma equação na forma padrão como 3*x + 2*y = 12 precisa de um rearranjo primeiro: subtraia 3*x dos dois lados para obter 2*y = -3*x + 12, depois divida por 2 para obter y = -1.5*x + 6. Digite isso. O conjunto solução não muda — você apenas reescreveu a mesma reta em uma forma graficável.',
          'A forma inclinação-intercepto tem um bônus: ela expõe a inclinação imediatamente, o que diz em qual dos três casos você está antes mesmo de graficar. Mesma inclinação com intercepto diferente significa retas paralelas e nenhuma solução. Mesma inclinação com o mesmo intercepto significa a mesma reta duas vezes e infinitas soluções. Inclinações diferentes significam exatamente um cruzamento e exatamente uma solução.',
          'As frações são o tropeço usual na conversão. Tome 2*x + 3*y = 7: subtraia 2*x para obter 3*y = -2*x + 7, depois divida cada termo por 3 — incluindo a constante — para obter y = (-2/3)*x + 7/3. Esquecer de dividir o termo constante é o erro clássico, e produz uma reta paralela com o intercepto errado, o que muda a solução silenciosamente. Converta devagar, depois deixe o gráfico confirmar que a reta está onde você espera.',
        ],
      },
      {
        heading: 'Passo a passo na calculadora',
        body: [
          'Adicione uma expressão cartesiana por equação — para o sistema y = 2*x + 1 e y = -x + 4, são duas expressões. Ajuste a janela para que o cruzamento fique visível; aqui a visão padrão funciona, já que as retas se cruzam em (1, 3). Depois abra o painel de análise e selecione a ferramenta de interseção, que coloca um marcador em cada ponto onde dois gráficos se encontram.',
          'Leia as coordenadas do marcador — essas são sua solução. Verifique por substituição: 3 é igual a 2*1 + 1? Sim. 3 é igual a −1 + 4? Sim. Para uma segunda verificação, abra a tabela de valores em x = 1 e confirme que as duas expressões produzem 3. Duas verificações independentes, uma resposta.',
          'O mesmo método lida com curvas, onde a álgebra fica dolorosa: para o sistema y = x^2 e y = 2*x + 1, digite as duas expressões e coloque marcadores de interseção em cada cruzamento. Os marcadores encontram todas as soluções — incluindo aquelas para as quais a fórmula quadrática faria você trabalhar — porque a ferramenta não se importa se os gráficos são retos.',
        ],
      },
      {
        heading: 'Os dois casos especiais: nenhuma solução e infinitas soluções',
        body: [
          'Grafique 2*x + 1 e 2*x - 3 juntos (ambas estão nas expressões abaixo). As retas correm lado a lado para sempre — mesma inclinação 2, interceptos diferentes — então a ferramenta de interseção não encontra nada, corretamente: um sistema de retas paralelas não tem solução, porque nenhum ponto está nas duas retas.',
          'O caso oposto: o sistema y = 2*x + 1 e 2*y = 4*x + 2. Divida a segunda equação por 2 e ela se torna y = 2*x + 1 — a reta idêntica. Cada ponto da reta satisfaz as duas equações, então há infinitas soluções. Regra prática: se simplificar faz uma equação ficar idêntica à outra, pare — o sistema é dependente, e não é preciso resolver mais nada.',
          'Os sistemas dependentes frequentemente se escondem atrás de equações com aparência diferente. O par 3*x + 2*y = 12 e 6*x + 4*y = 24 parece duas restrições, mas a segunda é apenas a primeira dobrada — uma reta vestindo um disfarce. O sinal: cada coeficiente e a constante escalam pelo mesmo fator. Quando você percebe isso, sabe imediatamente que há infinitas soluções sem graficar nada.',
        ],
      },
      {
        heading: 'Verificando sua resposta da forma cuidadosa',
        body: [
          'Um marcador em um gráfico é convincente, mas crie o hábito de verificar algebricamente. Substitua as coordenadas de volta em cada equação original — não nas versões rearranjadas — e confirme que os dois lados coincidem. Para (1, 3) no sistema acima, as duas equações conferem exatamente.',
          'A tabela de valores dá um segundo caminho de verificação: digite o valor de x da solução e confirme que cada expressão do sistema produz o mesmo y. Se as saídas discordarem, você leu o marcador errado ou digitou uma expressão errada — a tabela pega os dois erros. Quando as três visões (gráfico, substituição, tabela) concordam, a solução é certa.',
          'Uma nota final sobre problemas de palavras: os sistemas geralmente chegam disfarçados, com x e y representando quantidades como ingressos vendidos ou litros misturados. Defina suas variáveis primeiro, escreva uma equação por frase do problema e só então comece a converter e graficar. A calculadora resolve o sistema que você lhe dá — garantir que é o sistema certo é a parte humana.',
        ],
      },
    ],
    tryExpressions: ['2*x + 1', '-x + 4', '2*x - 3'],
    keyTakeaways: [
      'As soluções de um sistema são os pontos de interseção dos gráficos — digite cada equação como y = uma expressão e use os marcadores de interseção do painel de análise.',
      'Converta a forma padrão para inclinação-intercepto primeiro (3*x + 2*y = 12 vira y = -1.5*x + 6); a inclinação então revela em qual caso você está.',
      'y = 2*x + 1 e y = -x + 4 se cruzam em (1, 3) — um cruzamento significa exatamente uma solução.',
      'Mesma inclinação com intercepto diferente significa retas paralelas e nenhuma solução; retas idênticas significam infinitas soluções.',
      'Sempre verifique: substitua as coordenadas nas duas equações originais, ou compare as duas saídas na tabela de valores.',
    ],
    images: [
      {
        src: '/images/learn/solve-systems-of-equations/graph-1.png',
        alt: 'As retas y = 2*x + 1 e y = -x + 4 se cruzando em (1, 3), com y = 2*x - 3 correndo paralela à primeira',
        caption:
          '2*x + 1, -x + 4 e 2*x - 3 plotadas juntas. As duas primeiras se cruzam em (1, 3) — a solução — enquanto 2*x - 3 permanece paralela a 2*x + 1 para sempre: nenhuma solução.',
      },
      {
        src: '/images/learn/solve-systems-of-equations/graph-2.png',
        alt: 'A reta y = 2*x + 1 graficada sozinha',
        caption:
          '2*x + 1 sozinha: inclinação 2, intercepto y 1. Cada equação de um sistema vira uma reta dessas antes de a ferramenta de interseção encontrar onde elas se encontram.',
      },
    ],
    faqs: [
      {
        q: 'Como isso difere do artigo sobre interseções?',
        a: 'O artigo sobre interseções trata da ferramenta em si; este artigo trata do fluxo algébrico — converter a forma padrão para inclinação-intercepto, reconhecer os casos paralelo e coincidente e verificar soluções. Use os dois juntos.',
      },
      {
        q: 'Posso resolver sistemas com três equações?',
        a: 'Graficamente, sim, para duas incógnitas: grafique as três retas e procure um único ponto comum. Mas três retas em um plano raramente se encontram em um ponto — geralmente não há solução exata, e o gráfico mostra por quê instantaneamente.',
      },
      {
        q: 'A ferramenta de interseção não encontrou nada — fiz algo errado?',
        a: 'Provavelmente não: nenhum marcador geralmente significa nenhuma solução. Confira as inclinações — se as duas retas compartilham uma inclinação, mas têm interceptos diferentes, elas são paralelas e nunca se encontram. Se as equações se simplificam para a mesma reta, cada ponto é uma solução.',
      },
    ],
    related: [
      '/pt/learn/find-intersection-of-two-graphs/',
      '/pt/learn/amplitude-period-phase-shift/',
      '/pt/learn/solve-quadratic-equations/',
      '/pt/learn/graphing-inequalities/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'graph-logarithmic-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções Logarítmicas em uma Calculadora Gráfica',
    description:
      'Digite log(x) para o logaritmo natural, log10(x) para a base 10 e log(x)/log(2) para qualquer outra base — com a assíntota vertical em x = 0 explicada.',
    sections: [
      {
        heading: 'A resposta direta: digite log(x)',
        body: [
          'Para graficar o logaritmo natural, digite log(x) como uma expressão cartesiana. Uma honestidade de nomes logo de início: nesta calculadora, log significa o logaritmo natural (base e) — a função que muitos livros escrevem como ln. Se você digitar ln(x), também funciona, porque ln é um apelido de log. Não há um botão separado de logaritmo natural para procurar.',
          'A curva sobe íngreme logo à direita do eixo y, passa por (1, 0) — porque log(1) = 0 em qualquer base — e depois achata enquanto sobe: log(e) = 1, log(e^2) = 2, cada unidade extra de altura exigindo um x multiplicativamente maior. Esse achatamento implacável é a forma característica de todo logaritmo.',
        ],
      },
      {
        heading: 'log, log10 e ln — qual é qual',
        body: [
          'Três nomes, duas funções nesta calculadora: log(x) e ln(x) são ambos o logaritmo natural (base e, cerca de 2,718), enquanto log10(x) é o logaritmo comum (base 10). Assim, log10(100) = 2 e log10(1000) = 3 — o logaritmo comum conta dígitos, e é por isso que os cientistas o usam para pH, decibéis e magnitudes de terremotos.',
          'Essa nomenclatura difere de alguns livros e calculadoras, onde log significa base 10 — uma fonte clássica de respostas erradas. Na nossa calculadora, se você quer base 10, precisa digitar log10 explicitamente. Em caso de dúvida, teste: log(e) deve ser igual a 1, e log10(10) deve ser igual a 1. Ambas são verdadeiras aqui.',
          'A confusão é histórica: nas calculadoras de mão, o botão LOG tradicionalmente significava base 10, enquanto LN significava base e, mas na matemática superior log sozinho quase sempre significa o logaritmo natural. Nossa calculadora segue a convenção matemática. Se você está trabalhando com um livro que usa log para base 10, traduza cada um dos seus exemplos de log(x) para log10(x) aqui — uma mudança de uma palavra que evita uma categoria inteira de respostas erradas.',
        ],
      },
      {
        heading: 'Qualquer outra base pela mudança de base',
        body: [
          'Não há botão de log2, e nenhum é necessário: a fórmula de mudança de base diz que log_b(x) = log(x)/log(b) para qualquer base b. Para graficar o log de base 2, digite log(x)/log(2). Para graficar o log de base 5, digite log(x)/log(5). A fórmula funciona com o nosso log porque qualquer base de logaritmo pode desempenhar o papel da base comum na fração.',
          'Confira: log(8)/log(2) = 3, já que 2^3 = 8. No gráfico, log(x)/log(2) passa por (2, 1), (4, 2) e (8, 3) — cada duplicação de x soma exatamente 1, que é precisamente o que base 2 significa. Experimente as três expressões abaixo juntas para ver como a base controla a inclinação.',
          'Verifique a fórmula numericamente antes de confiar nela: abra a tabela de valores de log(x)/log(2) em x = 2, 4, 8 e confirme as saídas 1, 2, 3. Essa verificação de dois segundos pega o erro clássico de escrever log(2)/log(x) — a fração de cabeça para baixo — que daria recíprocos em vez de logaritmos.',
        ],
      },
      {
        heading: 'O domínio e a assíntota em x = 0',
        body: [
          'Os logaritmos são definidos apenas para x positivo — nenhuma potência de e ou de 10 pode produzir zero ou um número negativo, então log(x) recusa todo x ≤ 0. À medida que x se aproxima de 0 pela direita, log(x) mergulha em direção ao infinito negativo: o eixo y (x = 0) é uma assíntota vertical, e a curva se aproxima dele cada vez mais sem nunca tocá-lo.',
          'Isso faz dos logaritmos o companheiro perfeito do artigo sobre assíntotas: dê zoom perto de x = 0 e observe a tabela de valores mostrar −2,3, −4,6, −6,9 em x = 0,1, 0,01, 0,001 — caindo em passos iguais à medida que x encolhe dez vezes. Compare com 1/x, cuja assíntota à direita sobe até o infinito positivo; log(x) mergulha até o infinito negativo.',
          'Há uma sutileza que vale a pena notar: perto da assíntota, o logaritmo mergulha devagar em comparação com 1/x. Em x = 0,001, 1/x já chegou a 1000, enquanto log(x) está apenas em −6,9. O logaritmo ainda explode, mas preguiçosamente — é a função ilimitada de crescimento mais lento que você vai encontrar, e é exatamente por isso que as escalas logarítmicas conseguem comprimir intervalos enormes em um único eixo legível.',
        ],
      },
      {
        heading: 'Comparando bases e encontrando a inversa',
        body: [
          'Grafique log(x), log10(x) e log(x)/log(2) juntas: as três passam por (1, 0) e compartilham a assíntota x = 0, mas quanto maior a base, mais plano o crescimento — a base 10 sobe mais devagar porque cada unidade de y exige um x dez vezes maior. Para uma base entre 0 e 1, o gráfico inverte: log(x)/log(0,5) decresce, porque log(0,5) é negativo.',
          'Esse caso decrescente merece um retrato concreto: log(x)/log(0,5) passa por (1, 0) como as outras, mas em x = 2 marca −1 e em x = 4 marca −2 — cada duplicação de x subtrai 1 em vez de somar. A curva é a imagem espelhada de log(x)/log(2) em relação ao eixo x, o que faz sentido: log(0,5) = −log(2), então dividir por ele inverte todos os sinais. Bases abaixo de 1 são raras na prática, mas reconhecer a inversão mantém a fórmula de mudança de base parecendo uma ideia coerente.',
          'Por fim, note a parceria: log e exp são funções inversas — exp(log(x)) = x para x > 0 — e seus gráficos se espelham na reta y = x. Graficá-las juntas é a maneira mais clara de ver o que uma função inversa realmente é. Os logaritmos crescem mais devagar do que qualquer potência de x, e é por isso que as escalas logarítmicas domam quantidades que abrangem muitas ordens de magnitude.',
        ],
      },
    ],
    tryExpressions: ['log(x)', 'log10(x)', 'log(x)/log(2)'],
    keyTakeaways: [
      'Nesta calculadora, log(x) é o logaritmo natural (ln(x) é um apelido); log10(x) é a base 10 — nunca suponha que log significa base 10.',
      'Qualquer base funciona pela mudança de base: log_b(x) = log(x)/log(b), então o log de base 2 é log(x)/log(2).',
      'Todo logaritmo passa por (1, 0), é definido apenas para x > 0 e tem uma assíntota vertical em x = 0.',
      'Bases maiores sobem mais devagar; bases entre 0 e 1 fazem o gráfico decrescer em vez de crescer.',
      'log e exp são funções inversas: exp(log(x)) = x, e seus gráficos se espelham na reta y = x.',
    ],
    images: [
      {
        src: '/images/learn/graph-logarithmic-functions/graph-1.png',
        alt: 'As curvas log(x), log10(x) e log(x)/log(2) juntas, todas passando por (1, 0) com uma assíntota vertical em x = 0',
        caption:
          'log(x), log10(x) e log(x)/log(2) plotadas juntas. As três passam por (1, 0) e compartilham a assíntota x = 0; bases maiores sobem mais devagar.',
      },
      {
        src: '/images/learn/graph-logarithmic-functions/graph-2.png',
        alt: 'O logaritmo natural log(x) graficado sozinho, subindo íngreme perto de x = 0 e achatando à medida que x cresce',
        caption:
          'log(x) sozinho — o logaritmo natural. Note a subida íngreme logo à direita do eixo y, o ponto (1, 0) e o achatamento implacável à medida que x cresce.',
      },
    ],
    faqs: [
      {
        q: 'log(x) é o logaritmo natural ou a base 10 nesta calculadora?',
        a: 'O logaritmo natural (base e). O nome ln(x) funciona como um apelido para a mesma função. Para a base 10, digite log10(x) explicitamente — ao contrário de alguns livros, o nosso log nunca significa base 10.',
      },
      {
        q: 'Como grafico o log de base 2 (ou qualquer outra base)?',
        a: 'Use a fórmula de mudança de base: log_b(x) = log(x)/log(b). Para a base 2, digite log(x)/log(2); ela passa por (2, 1), (4, 2) e (8, 3), já que cada duplicação de x soma exatamente 1.',
      },
      {
        q: 'Por que o gráfico para no eixo y?',
        a: 'O logaritmo é definido apenas para x > 0 — nenhuma potência da base pode produzir zero ou um número negativo. O eixo y é uma assíntota vertical: a curva mergulha em direção ao infinito negativo à medida que x se aproxima de 0 pela direita.',
      },
    ],
    related: [
      '/pt/learn/solve-systems-of-equations/',
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/graph-inverse-functions/',
      '/pt/math-functions/natural-logarithm/',
      '/pt/math-functions/exponential/',
      '/pt/examples/logistic-growth/',
      '/pt/graphing-calculator/',
    ],
  },
  {
    slug: 'reciprocal-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Secante, Cossecante e Cotangente em uma Calculadora Gráfica',
    description:
      'Grafique secante, cossecante e cotangente digitando 1/cos(x), 1/sin(x) e cos(x)/sin(x) — com assíntotas, imagens e dicas de solução de problemas.',
    sections: [
      {
        heading: 'A resposta direta: digite o recíproco',
        body: [
          'Não há botões de sec, csc ou cot nesta calculadora — e você não precisa deles. A secante é o recíproco do cosseno, a cossecante o recíproco do seno e a cotangente o recíproco da tangente. Então digite o recíproco diretamente em uma caixa y =: 1/cos(x) para a secante, 1/sin(x) para a cossecante e cos(x)/sin(x) para a cotangente. O analisador aceita as três exatamente como escritas e, como toda a trigonometria aqui, elas recebem a entrada em radianos.',
          'No momento em que você pressionar Enter, verá o visual característico da trigonometria recíproca: ramos repetidos em forma de U separados por lacunas. Essas lacunas não são um erro — são assíntotas verticais nos pontos exatos onde o denominador é igual a zero, e são toda a história desses gráficos. Tudo abaixo é sobre lê-las corretamente.',
        ],
      },
      {
        heading: 'Onde o gráfico se rompe: assíntotas nos zeros',
        body: [
          'Um recíproco explode onde quer que seu denominador seja zero. Para y = 1/cos(x), isso é onde quer que cos(x) = 0, ou seja, x = π/2 + kπ (…, −π/2, π/2, 3π/2, …). Para y = 1/sin(x) e y = cos(x)/sin(x), é onde quer que sin(x) = 0, ou seja, x = kπ (…, −π, 0, π, …). Memorize esses dois conjuntos de zeros e você poderá prever cada quebra nos três gráficos antes mesmo de plotá-los.',
          'No intervalo [0, 2π] isso é concreto: a secante se rompe em π/2 e 3π/2, enquanto a cossecante e a cotangente se rompem em 0, π e 2π. Ajuste sua janela para abranger de −2π a 2π e você verá dois períodos completos de secante e cossecante dispostos com suas assíntotas espaçadas uniformemente — a melhor vista única para aprender essas formas.',
          'A cotangente ganha um recurso extra: seus zeros. Como cot(x) = cos(x)/sin(x), ela é igual a zero onde quer que cos(x) = 0 — em x = π/2 + kπ, exatamente onde a secante tem suas assíntotas. Plote tan(x) junto com cos(x)/sin(x) e observe como os zeros delas se entrelaçam: tan(x) cruza zero em x = kπ, exatamente onde a cotangente dispara, enquanto a cotangente cruza zero em x = π/2 + kπ, exatamente onde a tangente dispara — os zeros de cada função são as assíntotas da outra.',
        ],
      },
      {
        heading: 'Lendo os ramos: imagens e a curva original',
        body: [
          'Compare cada recíproco com sua função original e a forma se explica sozinha. Onde cos(x) = ±1, sec(x) = ±1; onde cos(x) encolhe em direção a zero, |sec(x)| cresce sem limite. Isso força os ramos da secante e da cossecante a viverem inteiramente fora da faixa entre −1 e 1 — sua imagem é (−∞, −1] ∪ [1, ∞), então você nunca verá um ramo cruzar o eixo x. A cotangente não tem essa restrição: ela passa por zero em cada x = π/2 + kπ e sua imagem é todos os números reais.',
          'O sinal segue a função original também: a secante é positiva exatamente onde o cosseno é positivo, então seus U voltados para cima ficam sobre as corcovas do cosseno e seus U voltados para baixo pendem abaixo dos vales do cosseno. Plote sin(x) junto com 1/sin(x) e observe o mecanismo diretamente — cada U da curva da cossecante embala uma corcova da onda senoidal, tocando-a exatamente onde sin(x) = ±1 e voando em direção às assíntotas onde sin(x) = 0.',
          'Os períodos se mantêm inalterados: secante e cossecante se repetem a cada 2π, cotangente a cada π. Se um ramo parecer esticado ou comprimido, verifique se você não confundiu o período mais curto da cotangente com o das outras duas.',
        ],
      },
      {
        heading: 'Experimente: verifique com a tabela de valores',
        body: [
          'Não aceite a figura por fé — confira alguns pontos exatos. Abra a tabela de valores de y = 1/cos(x): em x = 0 você obtém 1, e em x = π/3 você obtém exatamente 2, já que cos(π/3) = 1/2. Para y = cos(x)/sin(x), tome amostras perto de x = π/2 e observe os valores caírem em direção a zero, confirmando o zero que você previu pela álgebra.',
          'A tabela também é a maneira mais rápida de confirmar uma assíntota. Tome amostras de y = 1/cos(x) logo à esquerda e logo à direita de x = π/2: os valores explodem em direções opostas, que é exatamente o que uma assíntota vertical significa. Depois dê zoom bem perto dessa assíntota no gráfico — de longe a curva parece que pode tocar a lacuna, mas de perto você vê que ela nunca toca.',
        ],
      },
      {
        heading: 'Solução de problemas: quando o gráfico parece errado',
        body: [
          'A surpresa mais comum é um segmento quase vertical que parece conectar dois ramos através de uma assíntota. Esse segmento é um artefato de desenho: entre dois pontos amostrados em lados opostos da assíntota, a tela une os pontos através da lacuna. Isso não significa que a função está definida ali — dê zoom e a quebra fica visível. Se a tela inteira parecer um emaranhado de linhas íngremes, você está simplesmente vendo muitos períodos de uma vez; estreite o intervalo de x.',
          'Um gráfico completamente em branco geralmente significa um erro de digitação (cos sem o (x), por exemplo) ou uma janela que não contém nenhum período da função. E lembre-se de que a calculadora trabalha em radianos: as assíntotas ficam em múltiplos de π/2, não em 90°, então 1/cos(90) é um número finito perfeitamente comum, não uma explosão. Mantenha a janela em múltiplos de π e as assíntotas cairão onde você espera.',
        ],
      },
    ],
    tryExpressions: ['1/cos(x)', '1/sin(x)', 'cos(x)/sin(x)'],
    keyTakeaways: [
      'Digite 1/cos(x), 1/sin(x) e cos(x)/sin(x) — não há funções sec, csc ou cot integradas.',
      'Cada lacuna é uma assíntota vertical em um zero do denominador: x = π/2 + kπ para a secante, x = kπ para a cossecante e a cotangente.',
      'Secante e cossecante nunca entram em (−1, 1); a cotangente cruza zero onde quer que cos(x) = 0 e abrange todos os reais.',
      'Segmentos conectores quase verticais através de uma lacuna são artefatos de amostragem — dê zoom para ver a verdadeira quebra.',
      'As funções trigonométricas recebem radianos, então as assíntotas caem em múltiplos de π/2; uma janela de −2π a 2π mostra dois períodos completos.',
    ],
    images: [
      {
        src: '/images/learn/reciprocal-trig-functions/graph-1.png',
        alt: 'Gráficos de y = 1/cos(x), y = 1/sin(x) e y = cos(x)/sin(x) plotados juntos, com ramos em forma de U separados por assíntotas verticais.',
        caption:
          'Secante (1/cos(x)), cossecante (1/sin(x)) e cotangente (cos(x)/sin(x)) plotadas juntas. Cada ramo se rompe em uma assíntota vertical onde quer que o denominador seja igual a zero.',
      },
      {
        src: '/images/learn/reciprocal-trig-functions/graph-2.png',
        alt: 'Gráfico de y = 1/cos(x) sozinho, mostrando ramos repetidos de secante em forma de U com assíntotas verticais em múltiplos de pi/2.',
        caption:
          'y = 1/cos(x) sozinha: a curva da secante. Cada ramo em forma de U abraça a onda cossenoidal onde |cos(x)| está perto de 1 e dispara em direção às assíntotas onde cos(x) = 0.',
      },
    ],
    faqs: [
      {
        q: 'Por que meu gráfico de secante tem lacunas?',
        a: 'Essas lacunas são o ponto. A secante é indefinida onde quer que cos(x) = 0 — em x = π/2 + kπ — então a calculadora corretamente não desenha nada ali. As lacunas são assíntotas verticais, não dados faltando.',
      },
      {
        q: 'Posso digitar 1/tan(x) para a cotangente em vez de cos(x)/sin(x)?',
        a: 'Sim. As duas expressões são iguais onde quer que ambas estejam definidas, então seus gráficos coincidem. Escrever cos(x)/sin(x) apenas mantém tudo em senos e cossenos, o que torna os zeros e as assíntotas mais fáceis de ler.',
      },
      {
        q: 'Meu gráfico de cossecante mostra linhas íngremes unindo os ramos — isso está certo?',
        a: 'Não — isso é um artefato de amostragem. Entre dois pontos plotados em lados opostos de uma assíntota, a tela une os pontos através da lacuna. Dê zoom na assíntota e você verá os ramos se romperem de verdade.',
      },
    ],
    related: [
      '/pt/math-functions/cosine/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/tangent/',
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/amplitude-period-phase-shift/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/examples/trigonometric-interference/',
    ],
  },
  {
    slug: 'window-and-zoom-settings',
    reviewedOn: '2026-11-28',
    title: 'Janela e Zoom da Calculadora Gráfica: Um Guia Prático',
    description:
      'Domine a janela da calculadora gráfica: dê zoom para ver raízes, afaste para ver o comportamento final e corrija círculos esticados.',
    sections: [
      {
        heading: 'A resposta direta: a janela é um retângulo',
        body: [
          'Tudo na tela é um retângulo do plano x–y, definido por quatro números: o x mínimo e máximo, e o y mínimo e máximo. Se um gráfico parecer errado — em branco, plano ou cortado — a janela é a primeira suspeita, não a expressão. Abra as configurações da janela e pense nesses quatro números como a escolha de qual fatia do plano infinito você está olhando.',
          'Dois hábitos cobrem a maioria das situações: afaste o zoom quando quiser o panorama geral (comportamento final, a forma completa de uma curva) e aproxime o zoom quando quiser detalhes (uma raiz, um ponto de virada, o que acontece perto de uma assíntota). Um comando de ajuste automático — frequentemente chamado de ZoomFit — redimensiona a janela para enquadrar tudo o que você graficou, e é a recuperação mais rápida quando você está perdido.',
          'Uma ilusão clássica de janela: grafique y = 0.001*x^2 na janela padrão e ela parecerá o próprio eixo x — uma reta plana. Nada está errado com a expressão; a parábola é apenas tão rasa que sua curva é invisível nessa escala. Afaste o zoom e a verdadeira forma em U aparece. Sempre que um gráfico parecer suspeitamente simples, suspeite da janela antes de suspeitar da matemática.',
        ],
      },
      {
        heading: 'Afastando o zoom: veja o panorama geral',
        body: [
          'Tome y = x^2. Na janela padrão você vê um fundo de tigela raso com os braços disparando para fora do topo da tela — o que está correto, já que ambas as extremidades sobem em direção ao infinito, mas você não consegue ver a forma. Afaste o zoom e o U completo emerge: simétrico, inclinando-se à medida que |x| cresce, exatamente o comportamento final que a álgebra prevê.',
          'Use o mesmo movimento sempre que um gráfico parecer uma parede vertical reta — você provavelmente está vendo um pedaço íngreme de uma curva cujos recursos interessantes vivem longe fora do quadro. Afaste o zoom (ou use o ajuste automático) primeiro, oriente-se e depois aproxime o zoom de volta na região que lhe interessa.',
          'Uma ressalva honesta sobre o ajuste automático: ele enquadra tudo o que está visível, então uma função com assíntotas verticais pode inflar o intervalo de y até valores enormes e achatar o resto do gráfico. Se o ajuste automático produzir uma panqueca, estreite o intervalo de y manualmente em torno dos recursos que você realmente quer estudar.',
        ],
      },
      {
        heading: 'Aproximando o zoom: inspecione os detalhes',
        body: [
          'Aproximar o zoom é como você responde perguntas do tipo “onde exatamente?”. Centralize a vista em uma raiz suspeita e encolha os intervalos: o cruzamento fica nítido, e você pode ler o zero com muito mais precisão do que na vista padrão. O mesmo vale para o vértice de uma parábola ou o comportamento de uma curva perto de uma assíntota — os detalhes vivem em janelas pequenas.',
          'Um fluxo de trabalho útil: aproxime o zoom até o recurso preencher a tela, coloque um marcador de raiz ou extremo a partir do painel de análise e depois afaste o zoom para confirmar que o marcador está onde o panorama geral diz que deveria estar. As duas vistas se verificam mutuamente, e o marcador lhe dá um número que a figura sozinha não pode dar.',
        ],
      },
      {
        heading: 'Corrigindo a distorção: por que seu círculo parece uma oval',
        body: [
          'Se um círculo sai parecendo uma oval, nada está quebrado — suas escalas de x e y apenas diferem. Um círculo unitário desenhado em uma janela onde o eixo x abrange o dobro do intervalo do eixo y sempre se esticará horizontalmente, porque uma unidade de x e uma unidade de y ocupam números diferentes de pixels.',
          'A correção é uma proporção quadrada: escolha intervalos de modo que uma unidade tenha o mesmo comprimento nos dois eixos. Grafique um círculo — por exemplo, o círculo paramétrico x = cos(t), y = sin(t) — e ajuste a janela até ele parecer redondo. Essa é sua vista quadrada calibrada, e cada ângulo e inclinação que você ler depois será honesto.',
          'Isso importa além dos círculos: em uma janela esticada, retas perpendiculares não parecem perpendiculares e uma inclinação de 45° não parece 45°. Sempre que uma questão geométrica depender da forma — tangência, medidas de ângulos, simetria — verifique primeiro a proporção.',
        ],
      },
      {
        heading: 'Quando o gráfico mente: artefatos de amostragem',
        body: [
          'A calculadora desenha curvas avaliando a expressão em pontos discretos e unindo os pontos. Isso funciona lindamente até a função oscilar mais rápido do que a amostragem consegue acompanhar. Experimente y = sin(100*x): seu período é π/50, cerca de 0,063, então uma janela que vai de −10 a 10 contém mais de 300 ondas completas — muito mais do que a tela consegue desenhar uma por uma. O resultado parece ruído irregular ou uma faixa sólida, e não é o gráfico verdadeiro.',
          'A correção é estreitar a janela até alguns períodos preencherem a tela — então a onda senoidal limpa aparece. Regra prática: se um gráfico trigonométrico parecer ruidoso ou mostrar faixas parecidas com moiré, a janela está larga demais para sua frequência. Em caso de dúvida, confira a tabela de valores: números exatos nunca sofrem com artefatos de amostragem, então a tabela diz como o gráfico deveria ser.',
        ],
      },
    ],
    tryExpressions: ['x^2', 'sin(100*x)'],
    keyTakeaways: [
      'A janela são quatro números — xMin, xMax, yMin, yMax — que escolhem qual retângulo do plano você vê.',
      'Afaste o zoom para o comportamento final e a forma completa; aproxime o zoom para raízes, vértices e comportamento perto de assíntotas.',
      'Um comando de ajuste automático (estilo ZoomFit) enquadra todos os gráficos de uma vez — a recuperação mais rápida quando você está perdido.',
      'Círculos com aparência de oval significam escalas desiguais de x e y; ajuste uma proporção quadrada para corrigi-los.',
      'Gráficos ruidosos de alta frequência são artefatos de amostragem — estreite a janela e verifique com a tabela de valores.',
    ],
    images: [
      {
        src: '/images/learn/window-and-zoom-settings/graph-1.png',
        alt: 'A parábola y = x^2 e a curva y = sin(100*x) mostradas na janela padrão da calculadora.',
        caption:
          'A parábola y = x^2 (com y = sin(100*x) ao lado) na janela padrão. A vista padrão mostra apenas o fundo da parábola — seu comportamento final fica fora do quadro.',
      },
      {
        src: '/images/learn/window-and-zoom-settings/graph-2.png',
        alt: 'Os mesmos gráficos com o zoom afastado, revelando a forma completa em U da parábola y = x^2.',
        caption:
          'A mesma parábola com o zoom afastado, revelando sua forma completa em U. Afastar o zoom expõe o comportamento final; aproximar o zoom serve para raízes e pontos de virada.',
      },
    ],
    faqs: [
      {
        q: 'Meu gráfico está completamente em branco. O que devo verificar primeiro?',
        a: 'A janela. Afaste o zoom ou execute o ajuste automático para garantir que a parte interessante do gráfico não esteja fora do retângulo visível. Se continuar em branco, verifique se há erros de digitação na expressão e verifique o domínio — por exemplo, asin(x) não desenha nada além de |x| > 1.',
      },
      {
        q: 'Como faço um círculo parecer redondo em vez de esticado?',
        a: 'Dê a x e y a mesma escala — uma proporção quadrada. Quando uma unidade de x e uma unidade de y ocupam o mesmo número de pixels, os círculos são desenhados como círculos e as inclinações são lidas com honestidade.',
      },
      {
        q: 'Por que y = sin(100*x) parece estática aleatória?',
        a: 'Seu período é π/50 ≈ 0,063, então uma janela larga comprime centenas de ondas na tela e o amostrador não consegue resolvê-las. Estreite o intervalo de x até alguns períodos preencherem a tela e a verdadeira onda senoidal aparece.',
      },
    ],
    related: [
      '/pt/learn/getting-started-graphing-calculator/',
      '/pt/learn/find-roots-and-zeros/',
      '/pt/learn/end-behavior-of-polynomial-graphs/',
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/learn/how-to-use-the-table-of-values/',
      '/pt/learn/holes-in-rational-functions/',
      '/pt/learn/reciprocal-trig-functions/',
    ],
  },
  {
    slug: 'find-vertex-of-parabola',
    reviewedOn: '2026-11-28',
    title: 'Como Encontrar o Vértice de uma Parábola em uma Calculadora Gráfica',
    description:
      'Encontre o vértice de uma parábola em uma calculadora gráfica: leia-o da forma canônica, calcule x = −b/2a ou marque-o com a ferramenta de extremo.',
    sections: [
      {
        heading: 'A resposta direta: o vértice é o ponto de virada',
        body: [
          'Digite a parábola — digamos x^2 - 4*x + 3 — em uma caixa y = e procure o ponto único onde a curva muda de direção. Esse ponto de virada é o vértice: o ponto mais baixo se a parábola abre para cima, o mais alto se abre para baixo. Para x^2 − 4x + 3, ele fica em (2, −1), e você pode lê-lo diretamente no gráfico.',
          'Lê-lo no gráfico é rápido, mas aproximado — a figura lhe dá a localização, não as coordenadas exatas. Este artigo lhe dá dois métodos exatos, a forma canônica e a fórmula −b/2a, além de um truque com controles deslizantes que faz o vértice se mover visivelmente, para você nunca precisar adivinhar.',
        ],
      },
      {
        heading: 'A forma canônica entrega o vértice diretamente',
        body: [
          'Uma parábola escrita como y = a(x − h)² + k tem seu vértice em (h, k) — sem nenhum cálculo. Em y = -(x - 1)^2 + 4, o vértice é (1, 4): o termo ao quadrado nunca é positivo, então toda a expressão é maior exatamente quando o quadrado é zero, em x = 1. O sinal de a diz que tipo de vértice é: a > 0 abre para cima (o vértice é um mínimo), a < 0 abre para baixo (um máximo).',
          'Você pode converter qualquer quadrática na forma padrão completando o quadrado. Para x^2 − 4x + 3: tome a metade de −4, eleve ao quadrado para obter 4 e reescreva como (x² − 4x + 4) − 1 = (x − 2)² − 1. Lá está o vértice novamente em (2, −1). As duas formas descrevem a mesma curva — a forma canônica apenas deixa a resposta à mostra.',
        ],
      },
      {
        heading: 'A partir da forma padrão: x = −b/2a',
        body: [
          'Para y = ax² + bx + c, a coordenada x do vértice é sempre x = −b/2a, e o eixo de simetria é a reta vertical que passa por ele. Tome x^2 + 2*x - 3: aqui a = 1 e b = 2, então x = −2/2 = −1. Substitua de volta — f(−1) = 1 − 2 − 3 = −4 — e o vértice é (−1, −4). Dois passos, sem necessidade de graficar.',
          'Confirme na calculadora avaliando em um ponto: avalie sua expressão em x = −b/2a e verifique se o valor de y corresponde ao seu cálculo manual. É uma verificação de sanidade de dez segundos que pega erros de sinal na fórmula, que são o erro clássico aqui.',
          'O eixo de simetria também vale a pena visualizar: a parábola é uma imagem espelhada através da reta vertical x = −b/2a, então f(−b/2a + d) = f(−b/2a − d) para qualquer d. Você pode desenhar esse eixo como uma expressão paramétrica (por exemplo, x = −1, y = t) e vê-lo dividir a curva em metades espelhadas.',
        ],
      },
      {
        heading: 'Veja-o se mover: variáveis deslizantes',
        body: [
          'Digite a*(x - h)^2 + k em uma caixa y =. As letras a, h e k são identificadores livres, então a calculadora transforma cada uma em um controle deslizante que você pode arrastar. Puxe h para a esquerda e para a direita e o vértice desliza horizontalmente; puxe k e ele desliza verticalmente; arraste a através de zero e observe a parábola virar de um mínimo para um máximo — o vértice saltando do fundo da curva para o topo à medida que a muda de sinal.',
          'Esta é a maneira mais rápida de construir intuição para transformações: o vértice de a(x − h)² + k é sempre (h, k), e os controles deslizantes provam isso ao vivo. Como verificação, ajuste a = 1, h = 2, k = −1 e confirme que a curva se torna x^2 − 4x + 3 — expandir (x − 2)² − 1 dá exatamente isso.',
        ],
      },
      {
        heading: 'Confirme com o marcador de extremo',
        body: [
          'O vértice de uma parábola também é seu único extremo local — e seu extremo global, já que os braços correm até o infinito. Então os marcadores de mínimo/máximo locais do painel de análise encontram o vértice diretamente: coloque um marcador de mínimo em x^2 - 4*x + 3 e ele cai em (2, −1). Para parábolas que abrem para cima, use o marcador de mínimo; para as que abrem para baixo, o marcador de máximo.',
          'Trate o marcador como uma confirmação numérica e as fórmulas como a resposta exata: o marcador calcula a partir do gráfico amostrado, enquanto −b/2a e a forma canônica são álgebra exata. Note a divisão de trabalho com o fluxo geral de mínimo/máximo — ele cobre extremos de curvas mais complicadas, mas para parábolas os métodos de vértice acima são mais curtos e exatos.',
        ],
      },
    ],
    tryExpressions: ['x^2 - 4*x + 3', 'x^2 + 2*x - 3', '-(x - 1)^2 + 4'],
    keyTakeaways: [
      'O vértice é o ponto de virada da parábola: um mínimo se a > 0, um máximo se a < 0.',
      'Na forma canônica a(x − h)² + k, o vértice é (h, k) — leia-o diretamente.',
      'Na forma padrão ax² + bx + c, o vértice fica em x = −b/2a, sobre o eixo de simetria.',
      'Digite a*(x - h)^2 + k para obter controles deslizantes arrastáveis que movem o vértice ao vivo.',
      'O marcador de mínimo/máximo do painel de análise cai exatamente sobre o vértice — o extremo de uma parábola é global.',
    ],
    images: [
      {
        src: '/images/learn/find-vertex-of-parabola/graph-1.png',
        alt: 'Três parábolas y = x^2 - 4x + 3, y = x^2 + 2x - 3 e y = -(x-1)^2 + 4 plotadas juntas, cada uma com seu vértice visível.',
        caption:
          'Três parábolas plotadas juntas. As duas primeiras abrem para cima com vértices embaixo — (2, −1) e (−1, −4) — enquanto a terceira abre para baixo com seu vértice em cima, (1, 4).',
      },
      {
        src: '/images/learn/find-vertex-of-parabola/graph-2.png',
        alt: 'A parábola y = x^2 - 4x + 3 sozinha, abrindo para cima com seu vértice em (2, -1).',
        caption:
          'y = x^2 − 4x + 3 sozinha. O vértice (2, −1) é o ponto mais baixo da curva, situado sobre o eixo de simetria x = 2.',
      },
    ],
    faqs: [
      {
        q: 'O vértice é a mesma coisa que o mínimo ou máximo local?',
        a: 'Para uma parábola, sim. Seu único ponto de virada é o vértice e, como os braços correm até o infinito, ele também é o mínimo global (a > 0) ou o máximo global (a < 0). É por isso que o marcador de extremo o encontra.',
      },
      {
        q: 'Minha quadrática está na forma fatorada, como (x - 1)*(x - 5). Onde está o vértice?',
        a: 'Use a simetria: as raízes são 1 e 5, então a coordenada x do vértice é o ponto médio delas, 3. Então f(3) = (2)*(−2) = −4, dando o vértice (3, −4).',
      },
      {
        q: '−b/2a funciona para toda quadrática?',
        a: 'Sim — para qualquer y = ax² + bx + c com a ≠ 0. Mas se a equação já estiver na forma canônica a(x − h)² + k, pule a fórmula e leia (h, k) diretamente.',
      },
    ],
    related: [
      '/pt/math-functions/quadratic/',
      '/pt/learn/solve-quadratic-equations/',
      '/pt/learn/find-local-minimum-and-maximum/',
      '/pt/learn/function-transformations/',
      '/pt/learn/evaluate-functions-at-a-point/',
      '/pt/learn/window-and-zoom-settings/',
      '/pt/examples/projectile-motion/',
    ],
  },
  {
    slug: 'graph-inverse-trig-functions',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar Funções Trigonométricas Inversas (arcsen, arccos, arctan)',
    description:
      'Grafique arcsen, arccos e arctan com asin(x), acos(x) e atan(x): intervalos principais, radianos vs. graus e armadilhas de domínio.',
    sections: [
      {
        heading: 'A resposta direta: digite asin, acos, atan',
        body: [
          'Digite asin(x) para o arco seno, acos(x) para o arco cosseno e atan(x) para o arco tangente. Os nomes mais longos arcsin, arccos e arctan também funcionam — são apelidos para as mesmas funções. O que você obtém são três curvas curtas e modestas perto da origem, e isso está correto: cada função trigonométrica inversa devolve exatamente um ângulo por entrada, então seu gráfico é um único ramo.',
          'Uma coisa a resolver imediatamente: a calculadora trabalha em radianos. As saídas são ângulos medidos em radianos, então asin(1) = π/2 ≈ 1,5708, não 90. Se sua turma trabalha em graus, a conversão é uma multiplicação — explicada abaixo.',
        ],
      },
      {
        heading: 'O que você verá: três curvas curtas',
        body: [
          'y = asin(x) é uma curva em forma de S através da origem, indo de (−1, −π/2) até (1, π/2) — íngreme nas extremidades, suave no meio. y = acos(x) é sua contraparte inclinada para baixo: ela cai de (−1, π) até (1, 0), cruzando o eixo y em (0, π/2). y = atan(x) é a mais esticada das três — um S através da origem definido para todo x, achatando-se em direção às assíntotas horizontais y = π/2 acima e y = −π/2 abaixo sem nunca tocá-las.',
          'Fixe-as com pontos exatos: asin(−1) = −π/2, asin(0) = 0, asin(1) = π/2; acos(0) = π/2; atan(1) = π/4. Cada curva é o reflexo de sua função trigonométrica original — restrita a um pedaço monotônico — na reta y = x. É por isso que asin desfaz sin: avalie sin(asin(0.5)) em um ponto e observe a viagem de ida e volta resultar em exatamente 0.5.',
          'Escolha a janela adequada à família: x de −2 a 2 enquadra asin e acos confortavelmente, enquanto atan merece uma vista mais larga (digamos, de −10 a 10) para que suas longas caudas achatadas sejam lidas com clareza. E as transformações se comportam com honestidade aqui — grafique y = asin(2*x) e o domínio encolhe para [−1/2, 1/2], porque |2x| ≤ 1 é o que a função exige. A álgebra sempre diz onde a curva pode viver.',
        ],
      },
      {
        heading: 'Por que os gráficos param: domínios e valores principais',
        body: [
          'asin e acos aceitam apenas entradas entre −1 e 1, porque nenhum ângulo tem seno ou cosseno fora desse intervalo. Digite asin(2) e você não obtém nada — não é um mau funcionamento da calculadora, apenas um gráfico vazio, porque a função genuinamente não tem valor ali. atan não tem essa restrição: cada entrada real produz um ângulo, e é por isso que sua curva percorre toda a largura da tela.',
          'A ideia de “valor principal” é a razão pela qual você vê uma curva em vez de infinitas. Infinitos ângulos compartilham o mesmo seno, mas uma função precisa devolver exatamente uma saída por entrada — então asin devolve o ângulo em [−π/2, π/2], acos o ângulo em [0, π] e atan o ângulo em (−π/2, π/2). É também por isso que cada função original é primeiro restrita a um intervalo onde passa no teste da reta horizontal: sin em [−π/2, π/2] é injetora, então tem uma inversa verdadeira ali.',
        ],
      },
      {
        heading: 'Radianos entram, radianos saem — convertendo para graus',
        body: [
          'Como as funções trigonométricas da calculadora recebem radianos, mantenha suas entradas em radianos ao compor: asin(sin(1)) faz sentido com 1 como medida em radianos. A entrada do próprio asin é uma razão — cateto oposto sobre hipotenusa, por exemplo — então ela não carrega unidade alguma; a questão das unidades só aparece na saída.',
          'Para ler uma resposta em graus, multiplique a saída por 180/pi. Digite asin(0.5)*180/pi e a calculadora devolve 30 — o ângulo familiar cujo seno é 1/2. E se um problema pede “o ângulo cujo seno é 0.5” e espera 30°, o 0,5236 da calculadora é a mesma resposta vestindo unidades de radianos.',
        ],
      },
      {
        heading: 'Confira você mesmo: a viagem de ida e volta',
        body: [
          'A maneira mais rápida de confiar nesses gráficos é a viagem de ida e volta: escolha x = 0.5, avalie asin(0.5) ≈ 0,5236 e depois avalie o seno desse resultado — você obtém 0.5 de volta. Faça o mesmo com acos e atan. Se a composição devolver seu número inicial, tanto a função quanto o gráfico estão fazendo seu trabalho.',
          'Uma sutileza que vale a pena conhecer: a viagem de ida e volta só coopera em uma ordem no intervalo principal. asin(sin(x)) = x vale para x em [−π/2, π/2], mas fora desse intervalo você obtém o ângulo equivalente dentro do intervalo — a função sempre cai em seu ramo principal. Para uma demonstração marcante, grafique y = asin(sin(x)): a regra do valor principal dobra a onda senoidal em uma onda triangular perfeita. Isso não é uma peculiaridade da calculadora; é a definição fazendo seu trabalho.',
        ],
      },
    ],
    tryExpressions: ['asin(x)', 'acos(x)', 'atan(x)'],
    keyTakeaways: [
      'Digite asin(x), acos(x), atan(x) — arcsin, arccos e arctan são apelidos para as mesmas funções.',
      'Cada gráfico é um único ramo principal: asin → [−π/2, π/2], acos → [0, π], atan → (−π/2, π/2).',
      'asin e acos são definidos apenas para |x| ≤ 1; atan é definido em toda parte, com assíntotas horizontais y = ±π/2.',
      'As saídas estão em radianos — multiplique por 180/pi para obter graus.',
      'Verifique com a viagem de ida e volta: sin(asin(0.5)) = 0.5.',
    ],
    images: [
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-1.png',
        alt: 'Gráficos de y = asin(x), y = acos(x) e y = atan(x) plotados juntos perto da origem.',
        caption:
          'As três funções trigonométricas inversas juntas: asin sobe através da origem, acos cai de (−1, π) até (1, 0) e atan se estende amplamente com assíntotas horizontais em y = ±π/2.',
      },
      {
        src: '/images/learn/graph-inverse-trig-functions/graph-2.png',
        alt: 'Gráfico de y = asin(x) sozinho, uma curva em forma de S de (-1, -pi/2) até (1, pi/2) através da origem.',
        caption:
          'y = asin(x) sozinho — o ramo principal do arco seno. Uma entrada, um ângulo: a curva vai de (−1, −π/2) até (1, π/2) e para onde o domínio termina.',
      },
    ],
    faqs: [
      {
        q: 'Por que meu gráfico de arco seno para em x = 1?',
        a: 'Porque o arco seno só é definido para entradas de −1 a 1 — nenhum ângulo tem seno fora desse intervalo. O gráfico termina onde a função termina; nada está faltando.',
      },
      {
        q: 'Como obtenho respostas em graus em vez de radianos?',
        a: 'Multiplique a saída por 180/pi. Por exemplo, asin(0.5)*180/pi dá 30, a medida em graus do ângulo cujo seno é 1/2.',
      },
      {
        q: 'Posso ver os outros ramos do arco seno, não apenas o principal?',
        a: 'Cada ramo é em si uma função, então você pode plotá-los separadamente: asin(x) + 2*pi desenha o ramo deslocado para cima em uma volta completa. Todos satisfazem sin(y) = x — a calculadora simplesmente usa o ramo principal por padrão, como todo asin padrão.',
      },
    ],
    related: [
      '/pt/learn/graph-inverse-functions/',
      '/pt/math-functions/sine/',
      '/pt/math-functions/cosine/',
      '/pt/math-functions/tangent/',
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/function-transformations/',
      '/pt/learn/amplitude-period-phase-shift/',
    ],
  },
  {
    slug: 'graph-vertical-line',
    reviewedOn: '2026-11-28',
    title: 'Como Graficar uma Reta Vertical (x = a) em uma Calculadora Gráfica',
    description:
      'Grafique a reta vertical x = a com uma expressão paramétrica (x = 3, y = t): por que a caixa y = se recusa, além do controle do intervalo de t.',
    sections: [
      {
        heading: 'A resposta direta: use o modo paramétrico',
        body: [
          'Digite x = 3 em uma caixa y = e a calculadora se recusa — corretamente. Essas caixas esperam o lado direito de y = f(x), e x = 3 não é um. A resposta é uma expressão paramétrica: adicione uma, ajuste x = 3 e y = t e dê a t um intervalo como de −5 a 5. Surge uma reta vertical perfeita em x = 3.',
          'Por que isso funciona? Uma expressão paramétrica plota os pontos (x(t), y(t)) à medida que t varia. Com x fixo em 3 e y = t percorrendo seu intervalo, cada ponto plotado tem coordenada x igual a 3 — que é exatamente o que a reta vertical x = 3 é. Na interface, isso significa: escolha o tipo paramétrico, digite 3 no campo x(t), t no campo y(t) e ajuste o intervalo de t para cobrir o segmento que você quer.',
        ],
      },
      {
        heading: 'Por que a caixa y = não consegue: não é uma função',
        body: [
          'Uma caixa y = grafica funções: regras que atribuem exatamente um valor de y a cada valor de x. A reta vertical x = 3 atribui infinitos valores de y ao único valor de x igual a 3, então ela falha no teste da reta vertical de forma espetacular — é o próprio exemplo que dá nome ao teste. Nenhuma expressão da forma y = f(x) pode jamais desenhá-la, em nenhuma calculadora.',
          'Isso é matemática, não um recurso faltando. A correção é parar de pensar “y em termos de x” e mudar para o ponto de vista paramétrico, onde x e y são ambos descritos em termos de t e nenhum dos dois fica refém do outro.',
        ],
      },
      {
        heading: 'Controlando o comprimento com o intervalo de t',
        body: [
          'Sua reta vertical só é tão longa quanto a jornada de t. Com y = t indo de t = −5 a t = 5, o segmento abrange y = −5 até y = 5 — uma reta de dez unidades de altura centrada no eixo x. Cada expressão paramétrica carrega seu próprio intervalo de t (tMin e tMax), então ajuste esses dois números para enquadrar exatamente o segmento que você quer.',
          'Duas notas práticas: se a reta parecer cortada, o intervalo de t é mais estreito que sua janela — alargue-o (experimente de −10 a 10) para que a reta preencha a vista. E a reta é perfeitamente reta não importa o que aconteça, porque x nunca muda à medida que t varia; não há artefato de amostragem com que se preocupar aqui. A direção do intervalo também não importa: y = t de 5 até −5 desenha exatamente o mesmo segmento que de −5 a 5, já que o conjunto de pontos plotados é idêntico. E nada impede você de adicionar várias: estudando tan(x) em uma janela larga, insira x = -pi/2 e x = pi/2 como duas expressões paramétricas separadas e cada assíntota ganha seu marco.',
          'Note a assimetria com as retas horizontais: y = 3 é uma função perfeitamente boa, então ela é digitada direto em uma caixa y =. As retas verticais precisam da porta paramétrica; as horizontais entram pela porta da frente.',
        ],
      },
      {
        heading: 'Onde as retas verticais ganham seu lugar',
        body: [
          'As retas verticais são o elenco de apoio da graficagem: assíntotas, fronteiras e eixos de simetria. Estudando y = tan(x)? Coloque uma paramétrica x = pi/2 ao lado dela e a assíntota se torna um marco visível em vez de uma ideia invisível. Trabalhando com uma parábola? Seu eixo de simetria x = −b/2a é desenhado como uma reta paramétrica que divide a curva em metades espelhadas.',
          'Elas também marcam cortes de domínio ao graficar funções por partes — uma expressão paramétrica por fronteira, no valor de x onde a regra muda — e uma inequação como x > 2 sombreia o semiplano que uma fronteira vertical cria. Uma reta vertical nunca rouba a cena, mas os gráficos ao seu redor ficam muito mais fáceis de ler.',
        ],
      },
      {
        heading: 'Lendo interseções com uma reta vertical',
        body: [
          'Desenhe x = 3 sobre qualquer curva e a ferramenta de interseção marcará exatamente onde elas se encontram — que é simplesmente o valor da função em x = 3. É a versão gráfica de avaliar f(3), e uma maneira prática de ler um valor em um gráfico lotado sem traçar ao longo da curva. Confirme com a tabela de valores em x = 3 se quiser; os números concordarão.',
          'Combine isso com a ideia de funções inversas: refletir y = f(x) na reta y = x troca os papéis das coordenadas, transformando retas verticais em horizontais e vice-versa. Uma vez que você se sinta à vontade desenhando x = a parametricamente, toda a família de gráficos “não é uma função de x” — relações inversas e suas parentes — se abre pela mesma porta paramétrica.',
        ],
      },
    ],
    tryExpressions: ['3', 't'],
    keyTakeaways: [
      'Uma caixa y = não consegue graficar x = a — não é uma função de x (um x, infinitos y).',
      'A resposta: uma expressão paramétrica com x = 3 e y = t.',
      'O intervalo de t (tMin a tMax) define o comprimento do segmento — alargue-o para preencher a janela.',
      'Use retas verticais para assíntotas, eixos de simetria (x = −b/2a) e fronteiras de domínio de funções por partes.',
      'A interseção de uma curva com x = a lê o valor da função em x = a.',
    ],
    images: [
      {
        src: '/images/learn/graph-vertical-line/graph-1.png',
        alt: 'A reta vertical x = 3 desenhada como uma expressão paramétrica com x = 3 e y = t.',
        caption:
          'A reta vertical x = 3 desenhada como uma expressão paramétrica (x = 3, y = t). Nenhuma caixa y = poderia produzir isso — o tipo paramétrico é o que torna as retas verticais possíveis.',
      },
      {
        src: '/images/learn/graph-vertical-line/graph-2.png',
        alt: 'A reta vertical paramétrica x = 3 abrangendo a janela visível, com y = t indo de -5 a 5.',
        caption:
          'A mesma reta vertical paramétrica x = 3, com o intervalo de t ajustado de −5 a 5. Alargar tMin e tMax alonga o segmento; a coordenada x permanece fixa em 3.',
      },
    ],
    faqs: [
      {
        q: 'Por que a calculadora não aceita x = 3 na caixa y =?',
        a: 'A caixa espera o lado direito de y = f(x) — um y por x. A reta x = 3 dá infinitos valores de y para x = 3, então nenhuma expressão de função pode descrevê-la. É por isso que o tipo paramétrico existe.',
      },
      {
        q: 'Como deixo a reta vertical mais longa ou mais curta?',
        a: 'Mude o intervalo de t da expressão paramétrica. Com y = t, a reta vai de y = tMin até y = tMax — então t de −10 a 10 dá uma reta de vinte unidades de altura.',
      },
      {
        q: 'Posso encontrar onde x = 3 encontra minha curva?',
        a: 'Sim — grafique ambas e use o marcador de interseção do painel de análise. O ponto de encontro é (3, f(3)), o valor da função em x = 3.',
      },
    ],
    related: [
      '/pt/learn/parametric-vs-cartesian/',
      '/pt/learn/graph-inverse-functions/',
      '/pt/learn/what-is-a-function/',
      '/pt/learn/asymptotes-explained/',
      '/pt/learn/find-intersection-of-two-graphs/',
      '/pt/learn/find-vertex-of-parabola/',
      '/pt/learn/graph-piecewise-functions/',
    ],
  },
];
