const CONFIG_JOGO = {
    titulo: "Escape Room: Missão Matemática 4.º Ano",
    subtituloMenu: "Resolve os 5 enigmas de cada sala para descobrir o código secreto do cofre!",
    cooldownDica: 99, // Apenas 1 dica por sala (controlado pelo engine.js)
    niveis: [
        // =====================================================================
        // SALA 1: NÚMEROS E OPERAÇÕES (IDs 101 a 130)
        // =====================================================================
        {
            id: 1,
            titulo: "Sala 1: O Cofre dos Números",
            subtitulo: "Números até ao milhão, múltiplos e operações",
            icone: "img/sala1.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 101,
                    tipo: "input",
                    imagemPergunta: "img/q1_abaco.svg",
                    pergunta: "Observa o <span class='destaque-amarelo'>ábaco</span> e escreve o número representado (preenche as ordens vazias com zero).",
                    placeholder: "Ex: 123",
                    dica: { texto: "Conta as argolas de cada haste: CM=3, DM=0, UM=5, C=4, D=2, U=6." },
                    correta: "305426"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "No número <span class='destaque-badge'>684 320</span>, qual é o <span class='destaque-amarelo'>valor posicional</span> do algarismo <span class='destaque-fundo'>8</span>?",
                    dica: { texto: "O algarismo 8 ocupa a ordem das dezenas de milhar." },
                    opcoes: ["80 000", "8 000", "800 000", "800"],
                    correta: "80 000"
                },
                {
                    id: 103,
                    tipo: "input",
                    pergunta: "Calcula no teu caderno o produto de <span class='destaque-amarelo'>348 × 25</span> para destrancar esta fechadura.",
                    placeholder: "Resultado",
                    dica: { texto: "Multiplica primeiro 348 por 5, depois 348 por 20 e soma os resultados." },
                    correta: "8700"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Qual destes números é simultaneamente <span class='destaque-amarelo'>múltiplo de 3</span> e <span class='destaque-fundo'>múltiplo de 5</span>?",
                    dica: { texto: "Os múltiplos de 5 terminam em 0 ou 5, e nos múltiplos de 3 a soma dos algarismos divide por 3." },
                    opcoes: ["45", "35", "27", "50"],
                    correta: "45"
                },
                {
                    id: 105,
                    tipo: "lacuna",
                    imagemPergunta: "img/q1_balanca.svg",
                    pergunta: "Observa a balança em equilíbrio e completa a igualdade:\n <span class='destaque-badge'>250 × 4 = 650 + _______</span>",
                    dica: { texto: "Calcula primeiro quanto vale 250 × 4 no prato da esquerda (1 000)." },
                    opcoes: ["350", "450", "250", "1 650"],
                    correta: "350"
                },
                {
                    id: 106,
                    tipo: "input",
                    pergunta: "Numa <span class='destaque-fundo'>divisão inteira</span>, o divisor é <span class='destaque-amarelo'>14</span>, o quociente é <span class='destaque-amarelo'>23</span> e o resto é <span class='destaque-amarelo'>5</span>.\n Qual é o <span class='destaque-badge'>dividendo</span>?",
                    placeholder: "Dividendo",
                    dica: { texto: "Usa a fórmula: Dividendo = divisor × quociente + resto." },
                    correta: "327"
                },
                {
                    id: 107,
                    tipo: "ordenar",
                    pergunta: "Ordena os seguintes números por <span class='destaque-amarelo'>ordem decrescente</span>:",
                    dica: { texto: "Compara primeiro as centenas de milhar e depois as dezenas de milhar." },
                    itens: [
                        { texto: "509 800" },
                        { texto: "590 100" },
                        { texto: "589 999" }
                    ],
                    correta: "590 100|589 999|509 800"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Qual é o <span class='destaque-amarelo'>arredondamento</span> do número <span class='destaque-badge'>746 890</span> à <span class='destaque-fundo'>dezena de milhar</span> mais próxima?",
                    dica: { texto: "Observa o algarismo das unidades de milhar (6). Como é maior ou igual a 5, arredonda para cima." },
                    opcoes: ["750 000", "740 000", "747 000", "700 000"],
                    correta: "750 000"
                },
                {
                    id: 109,
                    tipo: "input",
                    pergunta: "Qual é o <span class='destaque-amarelo'>quociente</span> exato da divisão <span class='destaque-badge'>4 320 : 15</span>?",
                    placeholder: "Quociente",
                    dica: { texto: "43 dividido por 15 dá 2 (sobram 13). Baixa o 2 e continua!" },
                    correta: "288"
                },
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Que conjunto apresenta <span class='destaque-amarelo'>todos os divisores</span> do número <span class='destaque-badge'>18</span>?",
                    dica: { texto: "Procura todos os pares de números naturais cujo produto seja 18." },
                    opcoes: ["1, 2, 3, 6, 9, 18", "1, 2, 3, 6, 18", "1, 3, 6, 9, 18", "2, 3, 6, 9"],
                    correta: "1, 2, 3, 6, 9, 18"
                },
                {
                    id: 111,
                    tipo: "lacuna",
                    pergunta: "Descobre o fator em falta:\n <span class='destaque-badge'>_______ × 100 = 45 800</span>",
                    dica: { texto: "Para dividir por 100, retira dois zeros à direita do produto." },
                    opcoes: ["458", "4 580", "45", "45 800"],
                    correta: "458"
                },
                {
                    id: 112,
                    tipo: "input",
                    pergunta: "Qual é o <span class='destaque-amarelo'>maior número ímpar</span> de cinco algarismos diferentes\n que podes escrever com <span class='destaque-badge'>2, 5, 0, 8, 3</span>?",
                    placeholder: "Número",
                    dica: { texto: "Para ser ímpar tem de terminar em 3 ou 5. Para ser o maior, começa pelo 8 e termina no menor ímpar (3)." },
                    correta: "85203"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "A leitura correta por classes de <span class='destaque-badge'>305 040</span> é:",
                    dica: { texto: "A classe dos milhares tem 305 e a classe das unidades tem 040." },
                    opcoes: [
                        "Trezentos e cinco milhares e quarenta unidades",
                        "Trinta e cinco milhares e quatrocentas unidades",
                        "Trezentos e cinquenta milhares e quatro unidades",
                        "Trezentos e cinco milhares e quatrocentas unidades"
                    ],
                    correta: "Trezentos e cinco milhares e quarenta unidades"
                },
                {
                    id: 114,
                    tipo: "input",
                    imagemPergunta: "img/q1_maquina.svg",
                    pergunta: "Segue as operações da <span class='destaque-amarelo'>máquina de calcular</span> e descobre o número que sai no final.",
                    placeholder: "Saída (?)",
                    dica: { texto: "Multiplica primeiro 45 × 12 (= 540) e depois subtrai 90." },
                    correta: "450"
                },
                {
                    id: 115,
                    tipo: "ordenar",
                    pergunta: "Ordena estas expressões do <span class='destaque-amarelo'>menor resultado</span> para o <span class='destaque-fundo'>maior resultado</span>:",
                    dica: { texto: "Calcula o valor de cada expressão antes de ordenar: 120×3, 1000:4 e 195+145." },
                    itens: [
                        { texto: "1 000 : 4" },
                        { texto: "195 + 145" },
                        { texto: "120 × 3" }
                    ],
                    correta: "1 000 : 4|195 + 145|120 × 3"
                },
                {
                    id: 116,
                    tipo: "lacuna",
                    pergunta: "O número <span class='destaque-badge'>84</span> é múltiplo de <span class='destaque-amarelo'>7</span> porque <span class='destaque-badge'>7 × _______ = 84</span>.",
                    dica: { texto: "Divide 84 por 7 (7 × 10 = 70, faltam 14)." },
                    opcoes: ["12", "14", "11", "13"],
                    correta: "12"
                },
                {
                    id: 117,
                    tipo: "input",
                    pergunta: "Quantas <span class='destaque-amarelo'>centenas</span> existem no total no número <span class='destaque-badge'>42 600</span>?",
                    placeholder: "N.º de centenas",
                    dica: { texto: "Cada centena vale 100 unidades. Divide 42 600 por 100." },
                    correta: "426"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    imagemPergunta: "img/q1_romano.svg",
                    pergunta: "A que ano corresponde o número em <span class='destaque-amarelo'>numeração romana</span> gravado na placa?",
                    dica: { texto: "M = 1000, CD = 400, XC = 90, IV = 4." },
                    opcoes: ["1494", "1694", "1414", "1596"],
                    correta: "1494"
                },
                {
                    id: 119,
                    tipo: "input",
                    imagemPergunta: "img/q1_cadeiras.svg",
                    pergunta: "No auditório representado há <span class='destaque-amarelo'>18 filas</span> com <span class='destaque-amarelo'>24 cadeiras</span> cada uma.\n Quantas cadeiras há ao todo?",
                    placeholder: "Total cadeiras",
                    dica: { texto: "Multiplica 18 × 24 no teu caderno." },
                    correta: "432"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Se adicionares <span class='destaque-amarelo'>3 dezenas de milhar</span> ao número <span class='destaque-badge'>274 510</span>, que número obténs?",
                    dica: { texto: "3 dezenas de milhar correspondem a 30 000." },
                    opcoes: ["304 510", "277 510", "574 510", "307 510"],
                    correta: "304 510"
                },
				{
                    id: 121,
                    tipo: "padrao",
                    pergunta: "Um monumento histórico foi inaugurado no ano <span class='destaque-badge'>1984</span>.\n Como se escreve esse ano em <span class='destaque-amarelo'>numeração romana</span>?",
                    dica: { texto: "Decompõe o número: 1000 (M) + 900 (CM) + 80 (LXXX) + 4 (IV)." },
                    opcoes: ["MCMLXXXIV", "MDCCCCLXXXIV", "MCMLXXXVI", "MCMXCIV"],
                    correta: "MCMLXXXIV"
                },
                {
                    id: 122,
                    tipo: "input",
                    pergunta: "O código de um cofre antigo é o número <span class='destaque-badge'>2 469</span> escrito em <span class='destaque-amarelo'>numeração romana</span> (em maiúsculas).\n Qual é o código?",
                    placeholder: "Ex: MM...",
                    dica: { texto: "2000 = MM | 400 = CD | 60 = LX | 9 = IX." },
                    correta: "MMCDLXIX"
                },
                {
                    id: 123,
                    tipo: "input",
                    pergunta: "Uma biblioteca recebeu <span class='destaque-amarelo'>24 caixas</span> com <span class='destaque-amarelo'>35 livros</span> cada uma.\n Já foram arrumados <span class='destaque-fundo'>490 livros</span> nas estantes.\n Quantos livros faltam arrumar?",
                    placeholder: "Livros em falta",
                    dica: { texto: "Calcula primeiro o total de livros recebidos (24 × 35) e depois subtrai 490." },
                    correta: "350"
                },
                {
                    id: 124,
                    tipo: "padrao",
                    pergunta: "De acordo com o calendário, como classificas o acontecimento:\n <span class='destaque-badge'>«O mês de julho ter 40 dias.»</span>?",
                    dica: { texto: "Nenhum mês do ano tem mais de 31 dias, logo nunca pode acontecer." },
                    opcoes: ["Impossível", "Improvável", "Provável", "Certo"],
                    correta: "Impossível"
                },
                {
                    id: 125,
                    tipo: "input",
                    pergunta: "O Rui comprou <span class='destaque-amarelo'>3 camisolas</span> a <span class='destaque-amarelo'>18 €</span> cada e <span class='destaque-amarelo'>2 pares de calças</span> a <span class='destaque-amarelo'>27 €</span> cada.\n Pagou com uma nota de <span class='destaque-fundo'>200 €</span>. Quanto recebeu de troco?",
                    placeholder: "Troco (€)",
                    dica: { texto: "Soma o custo das camisolas (3 × 18) com o das calças (2 × 27) e subtrai esse total a 200." },
                    correta: "92"
                },
                {
                    id: 126,
                    tipo: "padrao",
                    pergunta: "Num saco opaco há <span class='destaque-amarelo'>18 berlindes azuis</span> e apenas <span class='destaque-fundo'>2 berlindes vermelhos</span>.\n Ao tirar um berlinde sem olhar, sair um <span class='destaque-badge'>berlinde vermelho</span> é um acontecimento:",
                    dica: { texto: "Há muito menos berlindes vermelhos do que azuis, mas ainda assim pode sair." },
                    opcoes: ["Improvável", "Provável", "Impossível", "Certo"],
                    correta: "Improvável"
                },
                {
                    id: 127,
                    tipo: "input",
                    pergunta: "Pensei num número de <span class='destaque-amarelo'>3 algarismos</span>. É o <span class='destaque-fundo'>menor múltiplo comum</span> de <span class='destaque-badge'>15</span> e de <span class='destaque-badge'>20</span> superior a 100.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Os múltiplos de 20 maiores que 100 são 120, 140, 160, 180... Vê qual é o primeiro que também divide por 15." },
                    correta: "120"
                },
                {
                    id: 128,
                    tipo: "input",
                    pergunta: "Uma fábrica produziu <span class='destaque-amarelo'>1 450 garrafas</span> de sumo e vai embalá-las em caixas de <span class='destaque-amarelo'>12 garrafas</span>.\n Quantas garrafas vão <span class='destaque-fundo'>sobrar</span> fora das caixas completas?",
                    placeholder: "Garrafas que sobram",
                    dica: { texto: "Faz a divisão inteira 1 450 : 12. A resposta é o resto dessa divisão!" },
                    correta: "10"
                },
                {
                    id: 129,
                    tipo: "ordenar",
                    pergunta: "Ordena os resultados destas situações do <span class='destaque-amarelo'>menor</span> para o <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Calcula cada expressão: o dobro de 145, a terça parte de 930 e a diferença entre 600 e 295." },
                    itens: [
                        { texto: "O dobro de 145" },
                        { texto: "A diferença entre 600 e 295" },
                        { texto: "A terça parte de 930" }
                    ],
                    correta: "O dobro de 145|A diferença entre 600 e 295|A terça parte de 930"
                },
                {
                    id: 130,
                    tipo: "input",
                    pergunta: "A soma das idades da Inês e do pai é <span class='destaque-amarelo'>48 anos</span>.\n Sabendo que o pai tem o <span class='destaque-fundo'>triplo</span> da idade da Inês, quantos anos tem a <span class='destaque-badge'>Inês</span>?",
                    placeholder: "Idade da Inês",
                    dica: { texto: "Se o pai tem 3 partes e a Inês tem 1 parte, ao todo são 4 partes iguais que somam 48 (48 : 4)." },
                    correta: "12"
                }
            ]
        },

        // =====================================================================
        // SALA 2: FRAÇÕES E NÚMEROS DECIMAIS (IDs 201 a 230)
        // =====================================================================
        {
            id: 2,
            titulo: "Sala 2: Laboratório das Frações",
            subtitulo: "Frações equivalentes, quantidades e decimais",
            icone: "img/sala2.svg",
            corClasse: "bg-laranja",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 201,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_fracao_grid.svg",
                    pergunta: "A parte pintada a laranja na grelha representa <span class='destaque-badge'>9/12</span>.\n Qual destas frações lhe é <span class='destaque-amarelo'>equivalente</span>?",
                    dica: { texto: "Divide o numerador e o denominador de 9/12 pelo mesmo número (por 3)." },
                    opcoes: ["3/4", "6/12", "9/16", "4/3"],
                    correta: "3/4"
                },
                {
                    id: 202,
                    tipo: "input",
                    pergunta: "Calcula <span class='destaque-amarelo'>2/5</span> de <span class='destaque-badge'>150</span>.",
                    placeholder: "Valor",
                    dica: { texto: "Divide 150 por 5 para achar 1/5, e depois multiplica o resultado por 2." },
                    correta: "60"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Como se escreve a fração decimal <span class='destaque-badge'>45/100</span> na forma de <span class='destaque-amarelo'>número decimal</span>?",
                    dica: { texto: "Centésimas ocupam duas casas decimais à direita da vírgula." },
                    opcoes: ["0,45", "4,5", "0,045", "45,1"],
                    correta: "0,45"
                },
                {
                    id: 204,
                    tipo: "ordenar",
                    pergunta: "Ordena estes números decimais por <span class='destaque-amarelo'>ordem crescente</span>:",
                    dica: { texto: "Iguala as casas decimais com zeros: 0,40; 0,04 e 0,45." },
                    itens: [
                        { texto: "0,04" },
                        { texto: "0,4" },
                        { texto: "0,45" }
                    ],
                    correta: "0,04|0,4|0,45"
                },
                {
                    id: 205,
                    tipo: "input",
                    imagemPergunta: "img/q2_reta_decimal.svg",
                    pergunta: "Observa a <span class='destaque-amarelo'>reta numérica</span> dividida em décimas e escreve o <span class='destaque-badge'>número decimal</span> apontado pela seta vermelha.",
                    placeholder: "Ex: 2,5",
                    dica: { texto: "Conta os traços pequenos (décimas) a partir do 2 até chegares à seta." },
                    correta: "2,7"
                },
                {
                    id: 206,
                    tipo: "lacuna",
                    imagemPergunta: "img/q2_pizza.svg",
                    pergunta: "Sobraram <span class='destaque-badge'>5/8</span> desta pizza.\n Completa a soma para formar a pizza inteira: <span class='destaque-badge'>5/8 + _______ = 1</span>",
                    dica: { texto: "Uma pizza inteira tem 8 fatias (8/8). Conta as fatias que faltam!" },
                    opcoes: ["3/8", "4/8", "5/16", "2/8"],
                    correta: "3/8"
                },
                {
                    id: 207,
                    tipo: "input",
                    imagemPergunta: "img/q2_berlindes.svg",
                    pergunta: "No saco há <span class='destaque-amarelo'>36 berlindes</span>.\n Sabendo que <span class='destaque-fundo'>3/4</span> são azuis, quantos berlindes azuis há no saco?",
                    placeholder: "Nº berlindes",
                    dica: { texto: "Divide 36 por 4 e multiplica o resultado por 3." },
                    correta: "27"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_garrafa.svg",
                    pergunta: "O jarro contém <span class='destaque-badge'>0,75 L</span> de água.\n Qual é a <span class='destaque-amarelo'>fração</span> equivalente a esta quantidade?",
                    dica: { texto: "0,75 corresponde a 75 centésimas (75/100). Simplifica dividindo por 25." },
                    opcoes: ["3/4", "1/2", "3/5", "7/5"],
                    correta: "3/4"
                },
                {
                    id: 209,
                    tipo: "input",
                    pergunta: "Calcula:\n <span class='destaque-badge'>4,75 + 2,6</span>",
                    placeholder: "Resultado",
                    dica: { texto: "Alinha as vírgulas na vertical: 4,75 + 2,60." },
                    correta: "7,35"
                },
                {
                    id: 210,
                    tipo: "padrao",
                    pergunta: "Qual destas frações representa um número <span class='destaque-amarelo'>maior do que 1</span> (fração imprópria)?",
                    dica: { texto: "Uma fração é maior que 1 quando o numerador é maior que o denominador." },
                    opcoes: ["7/5", "4/5", "6/6", "2/9"],
                    correta: "7/5"
                },
                {
                    id: 211,
                    tipo: "ordenar",
                    pergunta: "Ordena estas frações da <span class='destaque-amarelo'>menor</span> para a <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Com o mesmo numerador (1), quanto maior o denominador, menor é cada fatia!" },
                    itens: [
                        { texto: "1/8" },
                        { texto: "1/4" },
                        { texto: "1/2" }
                    ],
                    correta: "1/8|1/4|1/2"
                },
                {
                    id: 212,
                    tipo: "input",
                    pergunta: "Calcula a diferença:\n <span class='destaque-badge'>10 − 3,45</span>",
                    placeholder: "Resultado",
                    dica: { texto: "Escreve 10 como 10,00 para alinhar as casas decimais." },
                    correta: "6,55"
                },
                {
                    id: 213,
                    tipo: "lacuna",
                    pergunta: "Completa a equivalência:\n <span class='destaque-badge'>2/3 = _______ / 15</span>",
                    dica: { texto: "De 3 para 15 multiplicou-se por 5. Faz o mesmo ao numerador 2." },
                    opcoes: ["10", "6", "12", "5"],
                    correta: "10"
                },
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "No número decimal <span class='destaque-badge'>12,389</span>, qual é o algarismo das <span class='destaque-amarelo'>milésimas</span>?",
                    dica: { texto: "A ordem à direita da vírgula é: décimas (3), centésimas (8), milésimas (9)." },
                    opcoes: ["9", "8", "3", "2"],
                    correta: "9"
                },
                {
                    id: 215,
                    tipo: "input",
                    pergunta: "A Ana leu <span class='destaque-amarelo'>3/10</span> de um livro de <span class='destaque-badge'>200 páginas</span>.\n Quantas páginas ainda lhe <span class='destaque-fundo'>faltam ler</span>?",
                    placeholder: "Páginas em falta",
                    dica: { texto: "Ela leu 60 páginas (3/10 de 200). Subtrai esse valor ao total de 200 páginas." },
                    correta: "140"
                },
                {
                    id: 216,
                    tipo: "padrao",
                    pergunta: "Qual é o produto de <span class='destaque-badge'>4,25 × 10</span>?",
                    dica: { texto: "Multiplicar por 10 desloca a vírgula uma casa para a direita." },
                    opcoes: ["42,5", "425", "0,425", "4,250"],
                    correta: "42,5"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "A fração irredutível equivalente a <span class='destaque-badge'>12/18</span> é <span class='destaque-badge'>_______</span>.",
                    dica: { texto: "Divide o numerador e o denominador pelo maior divisor comum (6)." },
                    opcoes: ["2/3", "3/4", "4/6", "6/9"],
                    correta: "2/3"
                },
                {
                    id: 218,
                    tipo: "input",
                    pergunta: "Quantas <span class='destaque-amarelo'>décimas</span> existem no total no número <span class='destaque-badge'>6,4</span>?",
                    placeholder: "Nº de décimas",
                    dica: { texto: "Cada unidade tem 10 décimas. 6 unidades são 60 décimas, mais 4 décimas..." },
                    correta: "64"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Qual é o número decimal que corresponde a <span class='destaque-badge'>1/2 + 1/4</span>?",
                    dica: { texto: "1/2 = 0,50 e 1/4 = 0,25. Soma os dois valores." },
                    opcoes: ["0,75", "0,6", "0,26", "1,25"],
                    correta: "0,75"
                },
                {
                    id: 220,
                    tipo: "input",
                    pergunta: "Qual é o resultado de <span class='destaque-badge'>35,6 : 10</span>?",
                    placeholder: "Resultado",
                    dica: { texto: "Dividir por 10 desloca a vírgula uma casa para a esquerda." },
                    correta: "3,56"
                },
				{
                    id: 221,
                    tipo: "input",
                    imagemPergunta: "img/q2_chocolate.svg",
                    pergunta: "A tablete de chocolate tem <span class='destaque-amarelo'>24 quadrados</span>.\n O Tiago comeu <span class='destaque-badge'>1/3</span> e a Sofia comeu <span class='destaque-badge'>1/4</span> da tablete inteira.\n Quantos quadrados <span class='destaque-fundo'>sobraram</span>?",
                    placeholder: "Quadrados",
                    dica: { texto: "Calcula 1/3 de 24 (= 8) e 1/4 de 24 (= 6). Soma os dois e subtrai ao total de 24." },
                    correta: "10"
                },
                {
                    id: 222,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_corredores.svg",
                    pergunta: "Numa prova de atletismo, o Rui percorreu <span class='destaque-badge'>3/4</span> do percurso, a Sara percorreu <span class='destaque-badge'>0,8</span> e o Ivo percorreu <span class='destaque-badge'>70/100</span>.\n Quem está <span class='destaque-amarelo'>mais perto</span> da meta?",
                    dica: { texto: "Converte tudo para decimal: 3/4 = 0,75 | Sara = 0,80 | 70/100 = 0,70." },
                    opcoes: ["Sara (0,8)", "Rui (3/4)", "Ivo (70/100)", "Estão empatados"],
                    correta: "Sara (0,8)"
                },
                {
                    id: 223,
                    tipo: "input",
                    imagemPergunta: "img/q2_sumo.svg",
                    pergunta: "Um garrafão tem <span class='destaque-amarelo'>3,5 litros</span> de sumo. Encheram-se <span class='destaque-badge'>8 copos</span> com <span class='destaque-badge'>0,25 litros</span> cada um.\n Quantos litros de sumo <span class='destaque-fundo'>ficaram</span> no garrafão?",
                    placeholder: "Ex: 1,5",
                    dica: { texto: "8 copos de 0,25 L equivalem a 2 litros (8 × 0,25 = 2). Subtrai 2 a 3,5." },
                    correta: "1,5"
                },
                {
                    id: 224,
                    tipo: "ordenar",
                    pergunta: "Ordena estes valores do <span class='destaque-amarelo'>menor</span> para o <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Transforma as frações em decimais: 1/5 = 0,2 | 3/10 = 0,3 | 0,25 fica no meio." },
                    itens: [
                        { texto: "1/5" },
                        { texto: "0,25" },
                        { texto: "3/10" }
                    ],
                    correta: "1/5|0,25|3/10"
                },
                {
                    id: 225,
                    tipo: "input",
                    imagemPergunta: "img/q2_balanca_decimal.svg",
                    pergunta: "Para equilibrar a balança, quanto pesa a caixa <span class='destaque-amarelo'>X</span> em quilogramas?",
                    placeholder: "Ex: 1,35",
                    dica: { texto: "No prato direito tens 2,5 + 0,5 = 3,0 kg. Subtrai 1,65 kg para descobrir X." },
                    correta: "1,35"
                },
                {
                    id: 226,
                    tipo: "padrao",
                    pergunta: "A Marta gastou <span class='destaque-amarelo'>2/5</span> do seu dinheiro num livro e <span class='destaque-amarelo'>1/5</span> num caderno.\n Que <span class='destaque-fundo'>fração</span> do dinheiro ainda lhe sobrou?",
                    dica: { texto: "Ao todo gastou 2/5 + 1/5 = 3/5. A unidade inteira são 5/5." },
                    opcoes: ["2/5", "3/5", "3/10", "1/5"],
                    correta: "2/5"
                },
                {
                    id: 227,
                    tipo: "input",
                    pergunta: "Uma fita media <span class='destaque-badge'>4,2 metros</span>.\n Cortaram-se <span class='destaque-amarelo'>3 pedaços</span> iguais de <span class='destaque-amarelo'>0,85 metros</span> cada.\n Quantos metros de fita sobraram?",
                    placeholder: "Ex: 1,32",
                    dica: { texto: "Calcula primeiro 3 × 0,85 = 2,55 m e depois subtrai a 4,20 m." },
                    correta: "1,65"
                },
                {
                    id: 228,
                    tipo: "lacuna",
                    pergunta: "Completa a igualdade para obter uma unidade inteira:\n <span class='destaque-badge'>0,38 + _______ = 1</span>",
                    dica: { texto: "Pensa em 100 centésimas: quanto falta a 38 para chegar a 100?" },
                    opcoes: ["0,62", "0,72", "0,68", "0,52"],
                    correta: "0,62"
                },
                {
                    id: 229,
                    tipo: "input",
                    pergunta: "Num pomar há <span class='destaque-amarelo'>45 árvores</span>.\n Sabe-se que <span class='destaque-badge'>2/9</span> são macieiras, <span class='destaque-badge'>4/9</span> são pereiras e as restantes são <span class='destaque-fundo'>laranjeiras</span>.\n Quantas laranjeiras há no pomar?",
                    placeholder: "Nº laranjeiras",
                    dica: { texto: "Macieiras e pereiras juntas são 6/9, logo sobram 3/9 (ou 1/3) para as laranjeiras." },
                    correta: "15"
                },
                {
                    id: 230,
                    tipo: "padrao",
                    pergunta: "O Pedro deu <span class='destaque-amarelo'>4 saltos</span> seguidos de <span class='destaque-badge'>0,75 m</span> cada um.\n Que distância total percorreu?",
                    dica: { texto: "0,75 m é o mesmo que 3/4 de metro. Multiplica 0,75 × 4." },
                    opcoes: ["3 metros", "2,80 metros", "3,25 metros", "2,75 metros"],
                    correta: "3 metros"
                }
            ]
        },

        // =====================================================================
        // SALA 3: GEOMETRIA E MEDIDA (IDs 301 a 330)
        // =====================================================================
        {
            id: 3,
            titulo: "Sala 3: Câmara da Geometria",
            subtitulo: "Áreas, perímetros, ângulos e unidades de medida",
            icone: "img/sala3.svg",
            corClasse: "bg-roxo",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 301,
                    tipo: "input",
                    imagemPergunta: "img/q3_jardim.svg",
                    pergunta: "Observa a planta do jardim <span class='destaque-fundo'>retangular.\n Qual é o seu <span class='destaque-badge'>perímetro</span> em metros?",
                    placeholder: "Metros",
                    dica: { texto: "O perímetro é a soma dos 4 lados: 12 + 7 + 12 + 7." },
                    correta: "38"
                },
                {
                    id: 302,
                    tipo: "input",
                    imagemPergunta: "img/q3_quadrado.svg",
                    pergunta: "Qual é a <span class='destaque-badge'>área</span> em <span class='destaque-amarelo'>cm²</span> deste quadrado?",
                    placeholder: "cm²",
                    dica: { texto: "Área do quadrado = lado × lado." },
                    correta: "81"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Um <span class='destaque-amarelo'>ângulo obtuso</span> tem sempre uma amplitude:",
                    dica: { texto: "O ângulo reto mede 90° e o raso mede 180°. O obtuso fica entre os dois." },
                    opcoes: [
                        "Maior do que 90° e menor do que 180°",
                        "Menor do que 90°",
                        "Igual a 90°",
                        "Igual a 180°"
                    ],
                    correta: "Maior do que 90° e menor do que 180°"
                },
                {
                    id: 304,
                    tipo: "input",
                    pergunta: "Um quadrado tem <span class='destaque-amarelo'>36 cm de perímetro</span>.\n Quanto mede <span class='destaque-badge'>cada lado</span> desse quadrado (em cm)?",
                    placeholder: "cm",
                    dica: { texto: "Os 4 lados de um quadrado são iguais. Divide 36 por 4." },
                    correta: "9"
                },
                {
                    id: 305,
                    tipo: "ordenar",
                    pergunta: "Ordena estas medidas de comprimento da <span class='destaque-amarelo'>menor</span> para a <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Converte tudo para centímetros: 2 m = 200 cm; 18 dm = 180 cm." },
                    itens: [
                        { texto: "18 dm" },
                        { texto: "2 m" },
                        { texto: "215 cm" }
                    ],
                    correta: "18 dm|2 m|215 cm"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_cubo.svg",
                    pergunta: "Observa este <span class='destaque-badge'>cubo</span>.\n Quantas <span class='destaque-amarelo'>arestas</span> tem ao todo?",
                    dica: { texto: "Conta 4 arestas na base de cima, 4 na base de baixo e 4 verticais." },
                    opcoes: ["12", "8", "6", "10"],
                    correta: "12"
                },
                {
                    id: 307,
                    tipo: "input",
                    pergunta: "Uma sala <span class='destaque-fundo'>retangular</span> tem <span class='destaque-amarelo'>48 m² de área</span> e <span class='destaque-amarelo'>8 m de comprimento</span>.\n Qual é a sua <span class='destaque-badge'>largura</span> em metros?",
                    placeholder: "Largura (m)",
                    dica: { texto: "Área = comprimento × largura. Que número multiplicado por 8 dá 48?" },
                    correta: "6"
                },
                {
                    id: 308,
                    tipo: "lacuna",
                    pergunta: "Converte a unidade de capacidade:\n <span class='destaque-badge'>3,5 litros = _______ mililitros (ml)</span>",
                    dica: { texto: "1 litro tem 1 000 mililitros. Multiplica 3,5 por 1 000." },
                    opcoes: ["3 500", "350", "35 000", "35"],
                    correta: "3 500"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Duas retas num plano que <span class='destaque-amarelo'>nunca se intersetam</span> (mantendo sempre a mesma distância) chamam-se:",
                    dica: { texto: "Como os carris de um comboio." },
                    opcoes: ["Retas paralelas", "Retas perpendiculares", "Retas concorrentes", "Retas oblíquas"],
                    correta: "Retas paralelas"
                },
                {
                    id: 310,
                    tipo: "input",
                    pergunta: "Um filme começou às <span class='destaque-amarelo'>15:35</span> e durou <span class='destaque-amarelo'>1 hora e 45 minutos</span>.\n A que horas terminou? (Formato HH:MM)",
                    placeholder: "Ex: 16:40",
                    dica: { texto: "15:35 + 1 hora = 16:35. Agora soma 45 minutos (25 min para as 17:00 + 20 min)." },
                    correta: "17:20"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Como se chama um polígono com <span class='destaque-badge'>6 lados</span> e <span class='destaque-badge'>6 vértices</span>?",
                    dica: { texto: "Pentágono tem 5, heptágono tem 7 e octógono tem 8." },
                    opcoes: ["Hexágono", "Pentágono", "Heptágono", "Octógono"],
                    correta: "Hexágono"
                },
                {
                    id: 312,
                    tipo: "input",
                    pergunta: "Quantos <span class='destaque-amarelo'>gramas</span> correspondem a <span class='destaque-badge'>2,4 kg</span>?",
                    placeholder: "Gramas",
                    dica: { texto: "1 quilograma (kg) equivale a 1 000 gramas (g)." },
                    correta: "2400"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_relogio.svg",
                    pergunta: "Observa o relógio a marcar <span class='destaque-badge'>3 horas</span>.\n Qual é a amplitude do <span class='destaque-amarelo'>ângulo formado pelos ponteiros</span>?",
                    dica: { texto: "Os ponteiros formam um canto perfeito (um quarto de volta)." },
                    opcoes: ["90° (ângulo reto)", "180° (ângulo raso)", "45° (ângulo agudo)", "120° (ângulo obtuso)"],
                    correta: "90° (ângulo reto)"
                },
                {
                    id: 314,
                    tipo: "input",
                    pergunta: "Calcula a <span class='destaque-badge'>área</span> em <span class='destaque-amarelo'>m²</span> de um campo retangular\n com <span class='destaque-amarelo'>15 m de comprimento</span> e <span class='destaque-amarelo'>8 m de largura</span>.",
                    placeholder: "Área (m²)",
                    dica: { texto: "Multiplica o comprimento pela largura: 15 × 8." },
                    correta: "120"
                },
                {
                    id: 315,
                    tipo: "ordenar",
                    pergunta: "Ordena estes intervalos de tempo do <span class='destaque-amarelo'>mais curto</span> para o <span class='destaque-fundo'>mais longo</span>.",
                    dica: { texto: "1 hora = 60 minutos; 1 hora e meia = 90 minutos." },
                    itens: [
                        { texto: "55 minutos" },
                        { texto: "1 hora e 15 minutos" },
                        { texto: "90 minutos" }
                    ],
                    correta: "55 minutos|1 hora e 15 minutos|90 minutos"
                },
                {
                    id: 316,
                    tipo: "lacuna",
                    pergunta: "Converte a área:\n <span class='destaque-badge'>1 m² = _______ dm²</span>",
                    dica: { texto: "Nas unidades de área, cada degrau multiplica-se por 100." },
                    opcoes: ["100", "10", "1 000", "10 000"],
                    correta: "100"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Qual destes sólidos geométricos é um <span class='destaque-amarelo'>não poliedro</span> (tem superfície curva)?",
                    dica: { texto: "Os poliedros têm apenas faces planas." },
                    opcoes: ["Cilindro", "Prisma triangular", "Pirâmide quadrangular", "Cubo"],
                    correta: "Cilindro"
                },
                {
                    id: 318,
                    tipo: "input",
                    imagemPergunta: "img/q3_triangulo.svg",
                    pergunta: "Este triângulo <span class='destaque-fundo'>equilátero</span> tem <span class='destaque-amarelo'>45 cm de perímetro</span>.\n Quanto mede <span class='destaque-badge'>cada lado</span> (em cm)?",
                    placeholder: "cm",
                    dica: { texto: "Um triângulo equilátero tem os 3 lados com a mesma medida." },
                    correta: "15"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "Quantos <span class='destaque-amarelo'>vértices</span> tem uma <span class='destaque-badge'>pirâmide quadrangular</span>?",
                    dica: { texto: "Conta os 4 vértices da base quadrada mais o vértice do topo (ápice)." },
                    opcoes: ["5", "4", "6", "8"],
                    correta: "5"
                },
                {
                    id: 320,
                    tipo: "input",
                    pergunta: "Um atleta correu <span class='destaque-amarelo'>3 km</span> e depois mais <span class='destaque-amarelo'>450 m</span>.\n Quantos <span class='destaque-badge'>metros</span> correu ao todo?",
                    placeholder: "Metros",
                    dica: { texto: "3 km correspondem a 3 000 metros." },
                    correta: "3450"
                },
				{
                    id: 321,
                    tipo: "input",
                    imagemPergunta: "img/q3_figura_L.svg",
                    pergunta: "Calcula a <span class='destaque-badge'>área total</span> (em <span class='destaque-amarelo'>m²</span>) deste terraço em forma de L, usando as medidas indicadas na planta.",
                    placeholder: "Área (m²)",
                    dica: { texto: "Divide a figura em dois retângulos: um de 8 m × 3 m (= 24 m²) e outro de 4 m × 4 m (= 16 m²)." },
                    correta: "40"
                },
                {
                    id: 322,
                    tipo: "input",
                    imagemPergunta: "img/q3_vedacao.svg",
                    pergunta: "O Sr. Manuel quer dar <span class='destaque-amarelo'>3 voltas</span> de arame à volta deste terreno <span class='destaque-fundo'>retangular</span>.\n Quantos <span class='destaque-badge'>metros de arame</span> precisa de comprar?",
                    placeholder: "Metros de arame",
                    dica: { texto: "Calcula primeiro 1 volta (perímetro = 25 + 15 + 25 + 15 = 80 m) e depois multiplica por 3." },
                    correta: "240"
                },
                {
                    id: 323,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_prisma.svg",
                    pergunta: "Observa este <span class='destaque-badge'>prisma pentagonal</span>.\n Quantas <span class='destaque-amarelo'>faces</span> e quantos <span class='destaque-fundo'>vértices</span> tem ao todo?",
                    dica: { texto: "Tem 2 bases pentagonais + 5 faces laterais = 7 faces. E 5 vértices em cima + 5 em baixo = 10 vértices." },
                    opcoes: [
                        "7 faces e 10 vértices",
                        "5 faces e 10 vértices",
                        "7 faces e 15 vértices",
                        "6 faces e 10 vértices"
                    ],
                    correta: "7 faces e 10 vértices"
                },
                {
                    id: 324,
                    tipo: "input",
                    imagemPergunta: "img/q3_jarro_copos.svg",
                    pergunta: "Um jarro tem <span class='destaque-amarelo'>2,4 litros</span> de água e vai ser distribuído igualmente por <span class='destaque-amarelo'>8 copos</span>.\n Quantos <span class='destaque-badge'>mililitros (ml)</span> leva cada copo?",
                    placeholder: "ml por copo",
                    dica: { texto: "Converte 2,4 litros para mililitros (2 400 ml) e divide por 8." },
                    correta: "300"
                },
                {
                    id: 325,
                    tipo: "ordenar",
                    pergunta: "Ordena estas medidas de massa da <span class='destaque-amarelo'>mais leve</span> para a <span class='destaque-fundo'>mais pesada</span>:",
                    dica: { texto: "Converte tudo para gramas: 1,5 kg = 1 500 g | 1 kg e 250 g = 1 250 g | 1 800 g." },
                    itens: [
                        { texto: "1 kg e 250 g" },
                        { texto: "1,5 kg" },
                        { texto: "1 800 g" }
                    ],
                    correta: "1 kg e 250 g|1,5 kg|1 800 g"
                },
                {
                    id: 326,
                    tipo: "input",
                    pergunta: "Um retângulo e um quadrado têm o <span class='destaque-amarelo'>mesmo perímetro</span>.\n O retângulo mede <span class='destaque-badge'>14 cm</span> de comprimento e <span class='destaque-badge'>6 cm</span> de largura.\n Quanto mede <span class='destaque-fundo'>cada lado</span> do quadrado (em cm)?",
                    placeholder: "Lado (cm)",
                    dica: { texto: "O perímetro do retângulo é 14 + 6 + 14 + 6 = 40 cm. Divide 40 por 4 lados iguais do quadrado." },
                    correta: "10"
                },
                {
                    id: 327,
                    tipo: "padrao",
                    pergunta: "Um comboio partiu às <span class='destaque-amarelo'>09:45</span> e chegou ao destino às <span class='destaque-amarelo'>12:15</span>.\n Quanto tempo durou a viagem?",
                    dica: { texto: "Das 09:45 às 11:45 são 2 horas. De 11:45 às 12:15 são mais 30 minutos." },
                    opcoes: [
                        "2 horas e 30 minutos",
                        "3 horas e 30 minutos",
                        "2 horas e 15 minutos",
                        "1 hora e 30 minutos"
                    ],
                    correta: "2 horas e 30 minutos"
                },
                {
                    id: 328,
                    tipo: "input",
                    pergunta: "Uma caixa vazia pesa <span class='destaque-amarelo'>350 g</span>.\n Colocaram-se lá dentro <span class='destaque-amarelo'>4 pacotes</span> de açúcar de <span class='destaque-badge'>1 kg</span> cada.\n Qual é o peso total da caixa cheia em <span class='destaque-fundo'>gramas</span>?",
                    placeholder: "Gramas",
                    dica: { texto: "4 pacotes de 1 kg são 4 000 g. Soma o peso da caixa vazia (350 g)." },
                    correta: "4350"
                },
                {
                    id: 329,
                    tipo: "lacuna",
                    pergunta: "Num relógio analógico, quando os ponteiros marcam exatamente as <span class='destaque-badge'>6 horas</span>, formam entre si um <span class='destaque-amarelo'>ângulo _______</span> (180°).",
                    dica: { texto: "Os ponteiros ficam alinhados em linha reta (meia volta completa)." },
                    opcoes: ["raso", "reto", "agudo", "obtuso"],
                    correta: "raso"
                },
                {
                    id: 330,
                    tipo: "input",
                    pergunta: "O pavimento de uma cozinha retangular com <span class='destaque-amarelo'>6 m de comprimento</span> e <span class='destaque-amarelo'>4 m de largura</span> vai levar mosaicos quadrados com <span class='destaque-badge'>1 m² de área</span> cada.\n Se cada mosaico custa <span class='destaque-fundo'>12 €</span>, quanto custará todo o pavimento (em €)?",
                    placeholder: "Custo (€)",
                    dica: { texto: "A área da cozinha é 6 × 4 = 24 m², logo são precisos 24 mosaicos. Multiplica 24 × 12 €." },
                    correta: "288"
                }
            ]
        },

        // =====================================================================
        // SALA 4: PROBLEMAS, LÓGICA E DADOS (IDs 401 a 430)
        // =====================================================================
        {
            id: 4,
            titulo: "Sala 4: O Cofre Mestre",
            subtitulo: "Problemas de dois passos, euros, sequências e lógica",
            icone: "img/sala4.svg",
            corClasse: "bg-verde",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    imagemPergunta: "img/q4_livros.svg",
                    pergunta: "O Rui comprou <span class='destaque-amarelo'>3 livros a 8,50 €</span> cada um e pagou com uma nota de <span class='destaque-badge'>50 €</span>.\n Quanto recebeu de <span class='destaque-fundo'>troco</span> (em euros)?",
                    placeholder: "Ex: 12,50",
                    dica: { texto: "Calcula 3 × 8,50 = 25,50 € e depois subtrai esse valor a 50 €." },
                    correta: "24,50|24,5"
                },
                {
                    id: 402,
                    tipo: "lacuna",
                    pergunta: "Descobre o número que falta na sequência do cofre:\n <span class='destaque-badge'>125 → 250 → _______ → 1 000</span>",
                    dica: { texto: "Cada número é o dobro do anterior." },
                    opcoes: ["500", "375", "750", "450"],
                    correta: "500"
                },
                {
                    id: 403,
                    tipo: "input",
                    pergunta: "Numa escola há <span class='destaque-amarelo'>240 alunos</span>.\n <span class='destaque-fundo'>Metade</span> vai de autocarro e <span class='destaque-fundo'>1/4</span> vai a pé.\n Quantos alunos vão de <span class='destaque-badge'>carro</span>?",
                    placeholder: "Nº alunos",
                    dica: { texto: "Metade de 240 são 120. Um quarto de 240 são 60. Os restantes vão de carro!" },
                    correta: "60"
                },
                {
                    id: 404,
                    tipo: "padrao",
                    imagemPergunta: "img/q4_saco_bolas.svg",
                    pergunta: "Observa as bolas dentro do saco (<span class='destaque-amarelo'>6 vermelhas</span>, <span class='destaque-amarelo'>3 azuis</span> e <span class='destaque-amarelo'>1 amarela</span>).\n Tirando uma sem olhar, é <span class='destaque-badge'>mais provável</span> sair:",
                    dica: { texto: "Compara a quantidade de bolas de cada cor dentro do saco." },
                    opcoes: ["Bola vermelha", "Bola azul", "Bola amarela", "Bola verde"],
                    correta: "Bola vermelha"
                },
                {
                    id: 405,
                    tipo: "input",
                    pergunta: "Para uma visita de estudo vão <span class='destaque-amarelo'>138 alunos</span> e <span class='destaque-amarelo'>12 professores</span>.\n Cada autocarro leva no máximo <span class='destaque-badge'>50 pessoas</span>.\n Quantos autocarros são necessários?",
                    placeholder: "Autocarros",
                    dica: { texto: "Soma os alunos e os professores (150 pessoas) e divide por 50." },
                    correta: "3"
                },
                {
                    id: 406,
                    tipo: "input",
                    pergunta: "Pensei num número, <span class='destaque-amarelo'>multipliquei-o por 6</span>, <span class='destaque-amarelo'>somei 15</span> e obtive <span class='destaque-badge'>63</span>.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Faz o caminho inverso: começa em 63, subtrai 15 e divide o resultado por 6." },
                    correta: "8"
                },
                {
                    id: 407,
                    tipo: "padrao",
                    pergunta: "A <span class='destaque-amarelo'>moda</span> das idades de um grupo de amigos (<span class='destaque-badge'>9, 10, 9, 11, 10, 9, 8</span>) é:",
                    dica: { texto: "A moda é o valor que aparece mais vezes no conjunto de dados." },
                    opcoes: ["9", "10", "11", "8"],
                    correta: "9"
                },
                {
                    id: 408,
                    tipo: "input",
                    imagemPergunta: "img/q4_sumos.svg",
                    pergunta: "Esta embalagem com <span class='destaque-amarelo'>6 garrafas</span> de sumo custa <span class='destaque-badge'>7,20 €</span>.\n Quanto custa <span class='destaque-fundo'>cada garrafa</span> (em euros)?",
                    placeholder: "Ex: 1,50",
                    dica: { texto: "Divide 7,20 € por 6." },
                    correta: "1,20|1,2"
                },
                {
                    id: 409,
                    tipo: "lacuna",
                    pergunta: "Completa a regra da sequência:\n <span class='destaque-badge'>850 → 815 → 780 → _______</span>",
                    dica: { texto: "De um termo para o seguinte subtrai-se sempre 35." },
                    opcoes: ["745", "755", "735", "765"],
                    correta: "745"
                },
                {
                    id: 410,
                    tipo: "input",
                    pergunta: "Um pasteleiro fez <span class='destaque-amarelo'>145 pastéis</span> de manhã e <span class='destaque-amarelo'>115 à tarde</span>.\n Embalou-os todos em caixas de <span class='destaque-badge'>10 pastéis</span>.\n Quantas caixas encheu?",
                    placeholder: "Caixas",
                    dica: { texto: "Soma todos os pastéis (145 + 115) e divide por 10." },
                    correta: "26"
                },
                {
                    id: 411,
                    tipo: "padrao",
                    pergunta: "O Pedro tem o <span class='destaque-amarelo'>triplo</span> da idade da irmã.\n Se juntos têm <span class='destaque-badge'>16 anos</span>, qual é a idade do Pedro?",
                    dica: { texto: "1 parte da irmã + 3 partes do Pedro = 4 partes iguais (16 : 4 = 4 anos para a irmã)." },
                    opcoes: ["12 anos", "8 anos", "4 anos", "10 anos"],
                    correta: "12 anos"
                },
                {
                    id: 412,
                    tipo: "input",
                    imagemPergunta: "img/q4_bilhete.svg",
                    pergunta: "Observa o bilhete de comboio.\n Quantos <span class='destaque-badge'>minutos</span> durou a viagem?",
                    placeholder: "Minutos",
                    dica: { texto: "Das 09:40 às 10:40 são 60 minutos. Soma os minutos que faltam até às 11:15." },
                    correta: "95"
                },
                {
                    id: 413,
                    tipo: "ordenar",
                    pergunta: "Ordena estas quantias em dinheiro da <span class='destaque-amarelo'>menor</span> para a <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Calcula o valor total de cada conjunto de moedas/notas em euros." },
                    itens: [
                        { texto: "8 moedas de 50 cêntimos" },
                        { texto: "1 nota de 5 €" },
                        { texto: "3 moedas de 2 €" }
                    ],
                    correta: "8 moedas de 50 cêntimos|1 nota de 5 €|3 moedas de 2 €"
                },
                {
                    id: 414,
                    tipo: "input",
                    pergunta: "Num estacionamento há <span class='destaque-amarelo'>14 carros</span> e <span class='destaque-amarelo'>9 motas</span>.\n Quantas <span class='destaque-badge'>rodas</span> há ao todo no estacionamento?",
                    placeholder: "Total de rodas",
                    dica: { texto: "Cada carro tem 4 rodas e cada mota tem 2 rodas: (14 × 4) + (9 × 2)." },
                    correta: "74"
                },
                {
                    id: 415,
                    tipo: "padrao",
                    imagemPergunta: "img/q4_grafico.svg",
                    pergunta: "Observa o gráfico de barras sobre os animais preferidos.\n Qual é a <span class='destaque-amarelo'>amplitude</span> entre o mais votado (<span class='destaque-badge'>14</span>) e o menos votado (<span class='destaque-badge'>3</span>)?",
                    dica: { texto: "A amplitude é a diferença entre o valor máximo e o valor mínimo." },
                    opcoes: ["11", "17", "14", "3"],
                    correta: "11"
                },
                {
                    id: 416,
                    tipo: "input",
                    pergunta: "Uma piscina tinha <span class='destaque-amarelo'>4 500 litros</span> de água.\n Retiraram-se <span class='destaque-amarelo'>1 250 litros</span> e depois acrescentaram-se <span class='destaque-amarelo'>800 litros</span>.\n Com quantos litros ficou?",
                    placeholder: "Litros",
                    dica: { texto: "Calcula 4 500 − 1 250 + 800." },
                    correta: "4050"
                },
                {
                    id: 417,
                    tipo: "lacuna",
                    pergunta: "Descobre o algarismo em falta na adição:\n <span class='destaque-badge'>4_7 + 285 = 752</span>",
                    dica: { texto: "Nas unidades: 7 + 5 = 12 (vai 1). Nas dezenas: 1 + _ + 8 = 15." },
                    opcoes: ["6", "5", "7", "4"],
                    correta: "6"
                },
                {
                    id: 418,
                    tipo: "input",
                    pergunta: "A Joana poupou <span class='destaque-amarelo'>3,50 € por semana</span> durante <span class='destaque-amarelo'>6 semanas</span>.\n Quanto dinheiro poupou ao todo (em euros)?",
                    placeholder: "Euros",
                    dica: { texto: "Multiplica 3,50 × 6." },
                    correta: "21|21,00|21,0"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Qual é o <span class='destaque-amarelo'>5.º termo</span> da sequência em que o 1.º termo é <span class='destaque-badge'>4</span> e cada termo seguinte se obtém <span class='destaque-fundo'>multiplicando por 2 e somando 1</span>?",
                    dica: { texto: "1.º: 4 → 2.º: 9 → 3.º: 19 → calcula o 4.º e depois o 5.º!" },
                    opcoes: ["79", "39", "64", "81"],
                    correta: "79"
                },
                {
                    id: 420,
                    tipo: "input",
                    pergunta: "O código final desta porta é o resultado de:\n <span class='destaque-badge'>(45 + 15) × 4 − 95</span>",
                    placeholder: "Código",
                    dica: { texto: "Resolve primeiro o que está dentro de parênteses (45 + 15 = 60)." },
                    correta: "145"
                },
				{
                    id: 421,
                    tipo: "input",
                    pergunta: "Pensei num número, <span class='destaque-amarelo'>dividi-o por 4</span>, <span class='destaque-amarelo'>subtraí 9</span> e obtive <span class='destaque-badge'>16</span>.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Faz as operações inversas de trás para a frente: 16 + 9 = 25, e depois 25 × 4." },
                    correta: "100"
                },
                {
                    id: 422,
                    tipo: "padrao",
                    pergunta: "Qual é o <span class='destaque-amarelo'>6.º termo</span> da sequência em que o 1.º termo é <span class='destaque-badge'>3</span> e cada termo seguinte se obtém <span class='destaque-fundo'>multiplicando por 2 e subtraindo 1</span>?",
                    dica: { texto: "1.º: 3 → 2.º: 5 → 3.º: 9 → 4.º: 17 → continua até ao 6.º termo!" },
                    opcoes: ["65", "33", "63", "129"],
                    correta: "65"
                },
                {
                    id: 423,
                    tipo: "input",
                    imagemPergunta: "img/q4_ementa.svg",
                    pergunta: "Observa a tabela de preços da cantina.\n A Ana comprou <span class='destaque-amarelo'>2 sandes</span>, <span class='destaque-amarelo'>1 sumo</span> e <span class='destaque-amarelo'>3 peças de fruta</span>. Pagou com uma nota de <span class='destaque-badge'>20 €</span>.\n Quanto recebeu de <span class='destaque-fundo'>troco</span>?",
                    placeholder: "Ex: 9,50",
                    dica: { texto: "2 × 3,20 € = 6,40 € | 1 × 1,80 € = 1,80 € | 3 × 0,90 € = 2,70 €. Soma tudo e subtrai a 20 €." },
                    correta: "9,10|9,1"
                },
                {
                    id: 424,
                    tipo: "input",
                    imagemPergunta: "img/q4_pictograma.svg",
                    pergunta: "O pictograma mostra os livros lidos por turma (cada símbolo vale <span class='destaque-badge'>15 livros</span>).\n Quantos livros leram as <span class='destaque-amarelo'>quatro turmas ao todo</span>?",
                    placeholder: "Total de livros",
                    dica: { texto: "Conta o número total de livros desenhados nas 4 turmas (18 símbolos) e multiplica por 15." },
                    correta: "270"
                },
                {
                    id: 425,
                    tipo: "input",
                    imagemPergunta: "img/q4_moedas_cofre.svg",
                    pergunta: "Para abrir esta gaveta são precisos exatamente <span class='destaque-badge'>15,00 €</span>.\n Observa o dinheiro que já está na mesa. Quanto dinheiro <span class='destaque-amarelo'>falta</span> (em euros)?",
                    placeholder: "Ex: 4,20",
                    dica: { texto: "Soma a nota e as moedas na mesa: 5 € + 4 € (moedas de 2 €) + 1,50 € (moedas de 50 cênt.) + 0,40 € (moedas de 20 cênt.) = 10,90 €." },
                    correta: "4,10|4,1"
                },
                {
                    id: 426,
                    tipo: "padrao",
                    imagemPergunta: "img/q4_roleta.svg",
                    pergunta: "Ao girar esta roleta de <span class='destaque-badge'>8 fatias iguais</span>, qual é a probabilidade de a seta parar num <span class='destaque-amarelo'>número par</span>?",
                    dica: { texto: "Conta quantos números pares existem na roleta (2, 4, 6, 8) num total de 8 fatias." },
                    opcoes: ["4/8 (metade)", "3/8", "5/8", "2/8"],
                    correta: "4/8 (metade)"
                },
                {
                    id: 427,
                    tipo: "input",
                    pergunta: "Pensei num número, <span class='destaque-amarelo'>multipliquei-o por 5</span>, <span class='destaque-amarelo'>subtraí 18</span> e obtive <span class='destaque-badge'>57</span>.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Faz o caminho inverso: 57 + 18 = 75, e depois divide 75 por 5." },
                    correta: "15"
                },
                {
                    id: 428,
                    tipo: "ordenar",
                    pergunta: "Ordena o resultado de cada expressão numérica do <span class='destaque-amarelo'>menor</span> para o <span class='destaque-fundo'>maior</span>.",
                    dica: { texto: "Lembra-te que a multiplicação e a divisão fazem-se antes da adição e da subtração!" },
                    itens: [
                        { texto: "50 − 6 × 5" },
                        { texto: "12 + 36 : 4" },
                        { texto: "(12 + 36) : 2" }
                    ],
                    correta: "50 − 6 × 5|12 + 36 : 4|(12 + 36) : 2"
                },
                {
                    id: 429,
                    tipo: "lacuna",
                    pergunta: "Descobre o 4.º termo da sequência que começa em <span class='destaque-badge'>100</span> e cuja regra é <span class='destaque-fundo'>dividir por 2 e adicionar 10</span>:\n <span class='destaque-badge'>100 → 60 → 40 → _______</span>",
                    dica: { texto: "Pega no 3.º termo (40), divide por 2 (= 20) e soma 10." },
                    opcoes: ["30", "25", "20", "35"],
                    correta: "30"
                },
                {
                    id: 430,
                    tipo: "input",
                    pergunta: "Um grupo de <span class='destaque-amarelo'>4 amigos</span> ganhou um prémio de <span class='destaque-badge'>180 €</span>.\n Doaram <span class='destaque-amarelo'>1/3</span> do prémio a uma associação e dividiram o restante igualmente entre si.\n Quanto recebeu <span class='destaque-fundo'>cada amigo</span> (em euros)?",
                    placeholder: "Euros por amigo",
                    dica: { texto: "1/3 de 180 € são 60 € (doação). Sobram 120 € para dividir pelos 4 amigos." },
                    correta: "30"
                }
            ]
        }
    ]
};