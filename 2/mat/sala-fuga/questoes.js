const CONFIG_JOGO = {
    titulo: "Escape Room: Missão Matemática 2.º Ano",
    subtituloMenu: "Resolve os 5 enigmas de cada sala para descobrir o código secreto do cofre!",
    cooldownDica: 99, // Apenas 1 dica por sala (controlado pelo engine.js)
    niveis: [
        // =====================================================================
        // SALA 1: NÚMEROS E OPERAÇÕES (IDs 101 a 120)
        // =====================================================================
        {
            id: 1,
            titulo: "Sala 1: O Cofre dos Números",
            subtitulo: "Números até 1 000, cálculo mental e tabuadas",
            icone: "img/sala1.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 101,
                    tipo: "input",
                    imagemPergunta: "img/q1_abaco.svg",
                    pergunta: "Observa o ábaco.\n Que <span class='destaque-badge'>número</span> está representado?",
                    placeholder: "Número",
                    dica: { texto: "Conta as argolas em cada pino: centenas (C), dezenas (D) e unidades (U)." },
                    correta: "342"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "Qual é o número com <span class='destaque-amarelo'>6 centenas</span>, <span class='destaque-amarelo'>0 dezenas</span> e <span class='destaque-amarelo'>9 unidades</span>?",
                    dica: { texto: "Escreve o 6 nas centenas, o 0 nas dezenas e o 9 nas unidades." },
                    opcoes: ["609", "690", "906", "69"],
                    correta: "609"
                },
                {
                    id: 103,
                    tipo: "ordenar",
                    pergunta: "Ordena estes números do <span class='destaque-amarelo'>menor</span> para o <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Compara primeiro o algarismo das centenas de cada número." },
                    itens: [
                        { texto: "289" },
                        { texto: "514" },
                        { texto: "803" }
                    ],
                    correta: "289|514|803"
                },
                {
                    id: 104,
                    tipo: "input",
                    imagemPergunta: "img/q1_mab.svg",
                    pergunta: "Observa o material multibásico.\n Que <span class='destaque-badge'>número</span> está representado?",
                    placeholder: "Número",
                    dica: { texto: "Cada placa vale 100, cada barra vale 10 e cada cubinho vale 1." },
                    correta: "235"
                },
                {
                    id: 105,
                    tipo: "lacuna",
                    pergunta: "Completa a operação:\n <span class='destaque-badge'>4 × _______ = 24</span>",
                    dica: { texto: "Conta de 4 em 4 até chegares a 24." },
                    opcoes: ["6", "5", "7", "8"],
                    correta: "6"
                },
                {
                    id: 106,
                    tipo: "input",
                    audio: "audio/q106.mp3",
                    pergunta: "A Maria tem <span class='destaque-amarelo'>18 cromos</span> e o irmão tem o <span class='destaque-badge'>dobro</span>.\n Quantos cromos tem o irmão?",
                    placeholder: "Cromos",
                    dica: { texto: "O dobro é multiplicar por 2 (18 + 18)." },
                    correta: "36"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Qual destes números é <span class='destaque-badge'>ímpar</span>?",
                    dica: { texto: "Os números ímpares terminam em 1, 3, 5, 7 ou 9." },
                    opcoes: ["437", "240", "618", "952"],
                    correta: "437"
                },
                {
                    id: 108,
                    tipo: "input",
                    imagemPergunta: "img/q1_caixas_lapis.svg",
                    pergunta: "Cada caixa tem <span class='destaque-amarelo'>5 lápis</span>.\n Quantos lápis há ao todo nestas <span class='destaque-badge'>6 caixas</span>?",
                    placeholder: "Total de lápis",
                    dica: { texto: "Multiplica 6 × 5 (ou conta de 5 em 5 seis vezes)." },
                    correta: "30"
                },
                {
                    id: 109,
                    tipo: "input",
                    audio: "audio/q109.mp3",
                    pergunta: "Numa caixa há <span class='destaque-amarelo'>24 bombons</span>.\n A Inês comeu <span class='destaque-badge'>metade</span>.\n Quantos bombons comeu?",
                    placeholder: "Bombons",
                    dica: { texto: "Metade é dividir por 2." },
                    correta: "12"
                },
                {
                    id: 110,
                    tipo: "lacuna",
                    pergunta: "Descobre o número que falta na soma:\n <span class='destaque-badge'>450 + _______ = 500</span>",
                    dica: { texto: "Quanto falta a 50 para chegar a 100?" },
                    opcoes: ["50", "40", "150", "60"],
                    correta: "50"
                },
                {
                    id: 111,
                    tipo: "padrao",
                    imagemPergunta: "img/q1_reta_numerica.svg",
                    pergunta: "Observa a reta numérica.\n Que número está escondido atrás da <span class='destaque-badge'>estrela</span>?",
                    dica: { texto: "A reta avança de 10 em 10 a partir do 350." },
                    opcoes: ["380", "370", "390", "365"],
                    correta: "380"
                },
                {
                    id: 112,
                    tipo: "input",
                    pergunta: "Calcula mentalmente:\n <span class='destaque-badge'>340 + 230</span>",
                    placeholder: "Resultado",
                    dica: { texto: "Soma as centenas (300 + 200) e depois as dezenas (40 + 30)." },
                    correta: "570"
                },
                {
                    id: 113,
                    tipo: "ordenar",
                    pergunta: "Ordena estas expressões do <span class='destaque-amarelo'>menor</span> para o <span class='destaque-fundo'>maior</span> resultado:",
                    dica: { texto: "Calcula primeiro o resultado de cada multiplicação." },
                    itens: [
                        { texto: "3 × 4" },
                        { texto: "2 × 8" },
                        { texto: "5 × 4" }
                    ],
                    correta: "3 × 4|2 × 8|5 × 4"
                },
                {
                    id: 114,
                    tipo: "input",
                    audio: "audio/q114.mp3",
                    pergunta: "O Rui tinha <span class='destaque-amarelo'>85 berlindes</span> e perdeu <span class='destaque-amarelo'>23</span> no recreio.\n Com quantos berlindes ficou?",
                    placeholder: "Berlindes",
                    dica: { texto: "Subtrai 85 − 23." },
                    correta: "62"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "Qual é o <span class='destaque-badge'>triplo</span> de <span class='destaque-amarelo'>9</span>?",
                    dica: { texto: "O triplo é multiplicar por 3 (3 × 9)." },
                    opcoes: ["27", "18", "12", "36"],
                    correta: "27"
                },
                {
                    id: 116,
                    tipo: "input",
                    pergunta: "Escreve o número que vem <span class='destaque-amarelo'>imediatamente antes</span> de <span class='destaque-badge'>700</span>:",
                    placeholder: "Número",
                    dica: { texto: "Calcula 700 − 1." },
                    correta: "699"
                },
                {
                    id: 117,
                    tipo: "lacuna",
                    pergunta: "Completa com o sinal correto:\n <span class='destaque-badge'>492 _______ 429</span>",
                    dica: { texto: "Compara os algarismos das dezenas: 9 dezenas é maior ou menor que 2 dezenas?" },
                    opcoes: [">", "<", "="],
                    correta: ">"
                },
                {
                    id: 118,
                    tipo: "input",
                    imagemPergunta: "img/q1_baloes.svg",
                    pergunta: "Há <span class='destaque-amarelo'>3 grupos</span> com <span class='destaque-amarelo'>7 balões</span> cada um.\n Quantos balões há no total?",
                    placeholder: "Total de balões",
                    dica: { texto: "Calcula 3 × 7." },
                    correta: "21"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    audio: "audio/q119.mp3",
                    pergunta: "Qual é a decomposição correta do número <span class='destaque-badge'>845</span>?",
                    dica: { texto: "8 centenas = 800, 4 dezenas = 40 e 5 unidades = 5." },
                    opcoes: ["800 + 40 + 5", "80 + 40 + 5", "800 + 4 + 50", "8 + 4 + 5"],
                    correta: "800 + 40 + 5"
                },
                {
                    id: 120,
                    tipo: "input",
                    audio: "audio/q120.mp3",
                    pergunta: "Se somares <span class='destaque-badge'>cem</span> ao número <span class='destaque-fundo'>quatrocentos e oitenta e seis</span>,\n que número obténs?",
                    placeholder: "Código",
                    dica: { texto: "Aumenta apenas 1 algarismo na casa das centenas." },
                    correta: "586"
                }
            ]
        },
        {
            id: 2,
            titulo: "Sala 2: Laboratório das Frações e Dinheiro",
            subtitulo: "Metades, terças, quartas partes, euros e cêntimos",
            icone: "img/sala2.svg",
            corClasse: "bg-laranja",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 201,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_pizza_quarto.svg",
                    pergunta: "Observa a piza cortada em fatias iguais.\n Que <span class='destaque-badge'>fração</span> representa a fatia retirada?",
                    dica: { texto: "Conta em quantas fatias iguais a piza foi dividida ao todo." },
                    opcoes: ["1/4", "1/2", "1/3", "1/5"],
                    correta: "1/4"
                },
                {
                    id: 202,
                    tipo: "input",
                    imagemPergunta: "img/q2_moedas_1.svg",
                    pergunta: "Conta as moedas na imagem.\n Quantos <span class='destaque-badge'>euros</span> há ao todo?",
                    placeholder: "Euros",
                    dica: { texto: "Junta primeiro as moedas de 1 € e de 2 €, e depois soma duas moedas de 50 cêntimos para fazer mais 1 €." },
                    correta: "6"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_barra_terco.svg",
                    pergunta: "Observa a barra dividida em partes iguais.\n Que <span class='destaque-badge'>fração</span> está pintada a verde?",
                    dica: { texto: "A barra tem 3 partes iguais e apenas 1 está pintada." },
                    opcoes: ["1/3", "1/2", "1/4", "2/3"],
                    correta: "1/3"
                },
                {
                    id: 204,
                    tipo: "input",
                    audio: "audio/q204.mp3",
                    imagemPergunta: "img/q2_caderno_troco.svg",
                    pergunta: "O Tiago comprou este caderno de <span class='destaque-amarelo'>3 €</span> e pagou com uma nota de <span class='destaque-badge'>10 €</span>.\n Quanto recebeu de <span class='destaque-fundo'>troco</span>?",
                    placeholder: "Euros",
                    dica: { texto: "Calcula 10 − 3." },
                    correta: "7"
                },
                {
                    id: 205,
                    tipo: "input",
                    audio: "audio/q205.mp3",
                    pergunta: "A avó repartiu <span class='destaque-amarelo'>15 morangos</span> igualmente pelos seus <span class='destaque-amarelo'>3 netos</span>.\n Quantos morangos recebeu cada neto?",
                    placeholder: "Morangos",
                    dica: { texto: "A terça parte de 15 é 15 : 3." },
                    correta: "5"
                },
                {
                    id: 206,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_circulo_metade.svg",
                    pergunta: "Que <span class='destaque-badge'>fração</span> do círculo está pintada a laranja?",
                    dica: { texto: "Metade do círculo está pintada." },
                    opcoes: ["1/2", "1/4", "1/3", "1/10"],
                    correta: "1/2"
                },
                {
                    id: 207,
                    tipo: "input",
                    imagemPergunta: "img/q2_centimos.svg",
                    pergunta: "Observa estas moedas.\n Quantos <span class='destaque-badge'>cêntimos</span> há ao todo?",
                    placeholder: "Cêntimos",
                    dica: { texto: "Soma os valores das moedas: 50 + 20 + 10 + 5." },
                    correta: "85"
                },
                {
                    id: 208,
                    tipo: "ordenar",
                    pergunta: "Ordena estas frações da <span class='destaque-amarelo'>menor</span> para a <span class='destaque-fundo'>maior</span>:",
                    dica: { texto: "Quanto mais partes iguais dividires um bolo, mais pequena fica cada fatia!" },
                    itens: [
                        { texto: "1/10" },
                        { texto: "1/4" },
                        { texto: "1/2" }
                    ],
                    correta: "1/10|1/4|1/2"
                },
                {
                    id: 209,
                    tipo: "input",
                    audio: "audio/q209.mp3",
                    imagemPergunta: "img/q2_notas_mealheiro.svg",
                    pergunta: "A Clara abriu o mealheiro e encontrou este dinheiro.\n Quantos <span class='destaque-fundo'>euros</span> tem a Clara?",
                    placeholder: "Euros",
                    dica: { texto: "Soma a nota de 20 €, a nota de 5 € e as duas moedas de 2 €." },
                    correta: "29"
                },
                {
                    id: 210,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_tablete_quinto.svg",
                    pergunta: "Observa a tablete de chocolate.\n Que <span class='destaque-badge'>fração</span> corresponde a um quadrado pintado?",
                    dica: { texto: "Conta quantos quadrados iguais tem a tablete inteira." },
                    opcoes: ["1/5", "1/4", "1/6", "1/3"],
                    correta: "1/5"
                },
                {
                    id: 211,
                    tipo: "input",
                    audio: "audio/q211.mp3",
                    pergunta: "Num cesto há <span class='destaque-amarelo'>20 maçãs</span>.\n A mãe usou <span class='destaque-badge'>1/4</span> das maçãs para fazer uma tarte.\n Quantas maçãs usou?",
                    placeholder: "Maçãs",
                    dica: { texto: "Para achar a quarta parte (1/4), divide 20 por 4." },
                    correta: "5"
                },
                {
                    id: 212,
                    tipo: "lacuna",
                    pergunta: "Quantas moedas de <span class='destaque-amarelo'>50 cêntimos</span> são precisas para fazer <span class='destaque-badge'>2 €</span>?",
                    dica: { texto: "Duas moedas de 50 cêntimos fazem 1 €." },
                    opcoes: ["4 moedas", "2 moedas", "3 moedas", "5 moedas"],
                    correta: "4 moedas"
                },
                {
                    id: 213,
                    tipo: "input",
                    audio: "audio/q213.mp3",
                    imagemPergunta: "img/q2_brinquedos.svg",
                    pergunta: "Observa o preço dos brinquedos.\n Quanto custa comprar <span class='destaque-amarelo'> dois carros</span> e <span class='destaque-amarelo'>uma bola</span>?",
                    placeholder: "Euros",
                    dica: { texto: "Soma o preço do carro (12 €) mais outro carro (12 €) com o preço da bola (6 €)." },
                    correta: "30"
                },
                {
                    id: 214,
                    tipo: "padrao",
                    imagemPergunta: "img/q2_regua_decimo.svg",
                    pergunta: "A barra está dividida em <span class='destaque-amarelo'>10 partes iguais</span>.\n Que <span class='destaque-badge'>fração</span> está pintada a azul?",
                    dica: { texto: "Apenas 1 de 10 partes iguais está pintada." },
                    opcoes: ["1/10", "1/5", "1/2", "1/8"],
                    correta: "1/10"
                },
                {
                    id: 215,
                    tipo: "ordenar",
                    pergunta: "Ordena estas quantias da <span class='destaque-amarelo'>mais barata</span> para a <span class='destaque-fundo'>mais cara</span>:",
                    dica: { texto: "Lembra-te que 100 cêntimos valem 1 €." },
                    itens: [
                        { texto: "80 cêntimos" },
                        { texto: "2 €" },
                        { texto: "1 nota de 5 €" }
                    ],
                    correta: "80 cêntimos|2 €|1 nota de 5 €"
                },
                {
                    id: 216,
                    tipo: "input",
                    audio: "audio/q216.mp3",
                    pergunta: "O Pedro tem <span class='destaque-amarelo'>30 berlindes</span> e deu <span class='destaque-badge'>1/3</span> ao seu amigo.\n Quantos berlindes deu ao amigo?",
                    placeholder: "Berlindes",
                    dica: { texto: "Divide 30 por 3 para encontrar a terça parte." },
                    correta: "10"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "Completa com o nome da fração <span class='destaque-badge'>1/4</span>:",
                    dica: { texto: "Quando dividimos uma unidade em 4 partes iguais, cada parte chama-se..." },
                    opcoes: ["Uma quarta parte", "Uma metade", "Uma terça parte", "Uma décima parte"],
                    correta: "Uma quarta parte"
                },
                {
                    id: 218,
                    tipo: "input",
                    audio: "audio/q218.mp3",
                    pergunta: "O Lucas quer comprar um livro que custa <span class='destaque-amarelo'>14 €</span>, mas só tem <span class='destaque-badge'>9 €</span>.\n Quantos euros lhe <span class='destaque-fundo'>faltam</span>?",
                    placeholder: "Euros",
                    dica: { texto: "Calcula quanto falta de 9 € até chegar a 14 € (14 − 9)." },
                    correta: "5"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    audio: "audio/q219.mp3",
                    pergunta: "A Sofia comeu <span class='destaque-amarelo'>metade</span> de uma barra de chocolate e o Rui comeu <span class='destaque-amarelo'>1/4</span>.\n Quem comeu <span class='destaque-badge'>mais</span> chocolate?",
                    dica: { texto: "Metade (1/2) é maior do que uma quarta parte (1/4)." },
                    opcoes: ["A Sofia", "O Rui", "Comeram o mesmo"],
                    correta: "A Sofia"
                },
                {
                    id: 220,
                    tipo: "input",
                    audio: "audio/q220.mp3",
                    pergunta: "Para resolver este desafio, calcula:\n Qual é a <span class='destaque-amarelo'>quinta parte (1/5)</span> de <span class='destaque-badge'>40</span>?",
                    placeholder: "Código",
                    dica: { texto: "Divide 40 por 5 (pensa na tabuada do 5: 5 × ? = 40)." },
                    correta: "8"
                }
            ]
        },
		
		{
            id: 3,
            titulo: "Sala 3: Câmara das Formas e Medidas",
            subtitulo: "Figuras, sólidos, comprimentos, massa e tempo",
            icone: "img/sala3.svg",
            corClasse: "bg-roxo",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_relogio_meia.svg",
                    pergunta: "Observa o relógio.\n Que <span class='destaque-badge'>horas</span> está a marcar?",
                    dica: { texto: "O ponteiro pequeno (das horas) passou o 4 e o ponteiro grande está no 6 (30 minutos)." },
                    opcoes: ["4 horas e meia", "6 horas e 20 minutos", "5 horas e meia", "4 horas"],
                    correta: "4 horas e meia"
                },
                {
                    id: 302,
                    tipo: "input",
                    imagemPergunta: "img/q3_regua_lapis.svg",
                    pergunta: "Observa o lápis encostado à régua.\n Quantos <span class='destaque-badge'>centímetros</span> mede o lápis?",
                    placeholder: "Centímetros",
                    dica: { texto: "O lápis começa no 0 cm. Vê até que número da régua chega a ponta!" },
                    correta: "11"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_pentagono.svg",
                    pergunta: "Observa este polígono.\n Como se chama esta figura geométrica com <span class='destaque-badge'>5 lados</span>?",
                    dica: { texto: "Conta os 5 lados e os 5 vértices da figura." },
                    opcoes: ["Pentágono", "Hexágono", "Quadrado", "Triângulo"],
                    correta: "Pentágono"
                },
                {
                    id: 304,
                    tipo: "input",
                    imagemPergunta: "img/q3_cubo.svg",
                    pergunta: "Observa o cubo.\n Quantas <span class='destaque-badge'>faces</span> quadradas tem um cubo?",
                    placeholder: "Nº de faces",
                    dica: { texto: "Pensa num dado de jogar: tem os números de 1 até..." },
                    correta: "6"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_nao_poligono.svg",
                    pergunta: "Qual destas figuras <span class='destaque-badge'>não é um polígono</span>?",
                    dica: { texto: "Os polígonos são figuras planas formadas apenas por linhas retas." },
                    opcoes: ["Figura C (círculo)", "Figura A (triângulo)", "Figura B (retângulo)", "Figura D (hexágono)"],
                    correta: "Figura C (círculo)"
                },
                {
                    id: 306,
                    tipo: "input",
                    audio: "audio/q306.mp3",
                    imagemPergunta: "img/q3_garrafas_litro.svg",
                    pergunta: "Cada garrafa pequena leva <span class='destaque-amarelo'>meio litro</span> de água.\n Quantos <span class='destaque-badge'>litros</span> há ao todo nestas 6 garrafas?",
                    placeholder: "Litros",
                    dica: { texto: "Duas garrafas de meio litro fazem 1 litro inteiro." },
                    correta: "3"
                },
                {
                    id: 307,
                    tipo: "ordenar",
                    pergunta: "Ordena estes meses do ano do <span class='destaque-amarelo'>mais cedo</span> para o <span class='destaque-fundo'>mais tarde</span>:",
                    dica: { texto: "Lembra-te da ordem dos meses no calendário." },
                    itens: [
                        { texto: "Fevereiro" },
                        { texto: "Maio" },
                        { texto: "Outubro" }
                    ],
                    correta: "Fevereiro|Maio|Outubro"
                },
                {
                    id: 308,
                    tipo: "input",
                    imagemPergunta: "img/q3_balanca.svg",
                    pergunta: "Observa a balança em equilíbrio.\n Quanto pesa a <span class='destaque-badge'>melancia</span> (em quilogramas)?",
                    placeholder: "Quilogramas",
                    dica: { texto: "Soma os pesos que estão no prato da direita (2 kg + 1 kg + 1 kg)." },
                    correta: "4"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_solidos_rolam.svg",
                    pergunta: "Observa estes sólidos geométricos.\n Qual deles <span class='destaque-badge'>não rola</span>?",
                    dica: { texto: "Os sólidos com superfícies curvas rolam; os poliedros têm apenas faces planas." },
                    opcoes: ["Paralelepípedo", "Esfera", "Cilindro", "Cone"],
                    correta: "Paralelepípedo"
                },
                {
                    id: 310,
                    tipo: "input",
                    audio: "audio/q310.mp3",
                    imagemPergunta: "img/q3_grelha_caminho.svg",
                    pergunta: "Ajuda o cão a chegar ao osso seguindo as setas na grelha.\n Quantas <span class='destaque-badge'>quadrículas</span> andou ao todo?",
                    placeholder: "Quadrículas",
                    dica: { texto: "Conta os passos para a direita (4) e soma os passos para cima (3)." },
                    correta: "7"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    imagemPergunta: "img/q3_relogio_nove.svg",
                    pergunta: "Que <span class='destaque-badge'>horas</span> marca este relógio?",
                    dica: { texto: "O ponteiro pequeno aponta para o 9 e o grande aponta para o 12." },
                    opcoes: ["9 horas", "12 horas", "9 horas e meia", "8 horas e meia"],
                    correta: "9 horas"
                },
                {
                    id: 312,
                    tipo: "input",
                    audio: "audio/q312.mp3",
                    pergunta: "Uma semana tem <span class='destaque-amarelo'>7 dias</span>.\n Quantos dias têm <span class='destaque-badge'>3 semanas</span>?",
                    placeholder: "Dias",
                    dica: { texto: "Calcula 3 × 7." },
                    correta: "21"
                },
                {
                    id: 313,
                    tipo: "input",
                    imagemPergunta: "img/q3_hexagono.svg",
                    pergunta: "Observa este hexágono.\n Quantos <span class='destaque-badge'>vértices</span> (cantos) tem esta figura?",
                    placeholder: "Vértices",
                    dica: { texto: "Conta os pontos onde os lados se encontram." },
                    correta: "6"
                },
                {
                    id: 314,
                    tipo: "ordenar",
                    pergunta: "Ordena estes comprimentos do <span class='destaque-amarelo'>mais curto</span> para o <span class='destaque-fundo'>mais comprido</span>:",
                    dica: { texto: "Lembra-te que 1 metro é igual a 100 centímetros." },
                    itens: [
                        { texto: "45 centímetros" },
                        { texto: "1 metro" },
                        { texto: "2 metros" }
                    ],
                    correta: "45 centímetros|1 metro|2 metros"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    audio: "audio/q315.mp3",
                    pergunta: "O recreio começa às <span class='destaque-amarelo'>10 horas</span> e dura <span class='destaque-amarelo'>meia hora</span>.\n A que horas termina o recreio?",
                    dica: { texto: "Meia hora são 30 minutos depois das 10 horas." },
                    opcoes: ["10 horas e meia", "11 horas", "9 horas e meia", "11 horas e meia"],
                    correta: "10 horas e meia"
                },
                {
                    id: 316,
                    tipo: "input",
                    audio: "audio/q316.mp3",
                    pergunta: "Uma fita tinha <span class='destaque-amarelo'>90 centímetros</span> de comprimento.\n A Rita cortou <span class='destaque-amarelo'>35 centímetros</span> para embrulhar um presente.\n Quantos centímetros de fita sobraram?",
                    placeholder: "Centímetros",
                    dica: { texto: "Subtrai 90 − 35." },
                    correta: "55"
                },
                {
                    id: 317,
                    tipo: "lacuna",
                    pergunta: "Um ano completo tem <span class='destaque-badge'>_______ meses</span>.",
                    dica: { texto: "Conta os meses de janeiro até dezembro." },
                    opcoes: ["12", "10", "7", "24"],
                    correta: "12"
                },
                {
                    id: 318,
                    tipo: "input",
                    imagemPergunta: "img/q3_perimetro_quadrado.svg",
                    pergunta: "Cada lado deste quadrado mede <span class='destaque-amarelo'>5 cm</span>.\n Qual é a soma de todos os seus lados (<span class='destaque-badge'>perímetro</span>)?",
                    placeholder: "Centímetros",
                    dica: { texto: "Um quadrado tem 4 lados iguais: 5 + 5 + 5 + 5." },
                    correta: "20"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    audio: "audio/q319.mp3",
                    pergunta: "Hoje é <span class='destaque-amarelo'>quarta-feira</span>.\n Que dia da semana será daqui a <span class='destaque-badge'>3 dias</span>?",
                    dica: { texto: "Conta 3 dias para a frente: quinta-feira, sexta-feira..." },
                    opcoes: ["Sábado", "Sexta-feira", "Domingo", "Segunda-feira"],
                    correta: "Sábado"
                },
                {
                    id: 320,
                    tipo: "input",
                    audio: "audio/q320.mp3",
                    pergunta: "Calcula:\n Um triângulo tem <span class='destaque-amarelo'>3 lados</span>.\n Quantos lados têm <span class='destaque-badge'>8 triângulos</span> juntos?",
                    placeholder: "Código",
                    dica: { texto: "Multiplica 8 × 3." },
                    correta: "24"
                }
            ]
        },
		{
            id: 4,
            titulo: "Sala 4: O Cofre Mestre",
            subtitulo: "Sequências, gráficos, lógica e problemas de dois passos",
            icone: "img/sala4.svg",
            corClasse: "bg-verde",
            numQuestoes: 5,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    audio: "audio/q401.mp3",
                    imagemPergunta: "img/q4_pictograma_frutas.svg",
                    pergunta: "O pictograma mostra a fruta preferida da turma (cada círculo vale <span class='destaque-badge'>2 alunos</span>).\n Quantos alunos preferem <span class='destaque-amarelo'>maçã</span>?",
                    placeholder: "Nº de alunos",
                    dica: { texto: "Conta quantas estrelas tem a fila da maçã (6) e multiplica por 2." },
                    correta: "12"
                },
                {
                    id: 402,
                    tipo: "lacuna",
                    pergunta: "Descobre o número que falta na sequência:\n <span class='destaque-badge'>150 → 200 → 250 → _______ → 350</span>",
                    dica: { texto: "A sequência avança sempre de 50 em 50." },
                    opcoes: ["300", "260", "275", "400"],
                    correta: "300"
                },
                {
                    id: 403,
                    tipo: "input",
                    audio: "audio/q403.mp3",
                    pergunta: "Num autocarro iam <span class='destaque-amarelo'>25 passageiros</span>.\n Na paragem saíram <span class='destaque-amarelo'>8</span> e entraram <span class='destaque-amarelo'>6</span>.\n Com quantos passageiros ficou o autocarro?",
                    placeholder: "Passageiros",
                    dica: { texto: "Primeiro subtrai os que saíram (25 − 8 = 17) e depois soma os que entraram (17 + 6)." },
                    correta: "23"
                },
                {
                    id: 404,
                    tipo: "padrao",
                    imagemPergunta: "img/q4_sequencia_formas.svg",
                    pergunta: "Observa a sequência de figuras.\n Qual é a <span class='destaque-badge'>próxima figura</span>?",
                    dica: { texto: "Repara na repetição: círculo, triângulo, quadrado, círculo, triângulo..." },
                    opcoes: ["Quadrado amarelo", "Círculo azul", "Triângulo verde", "Estrela roxa"],
                    correta: "Quadrado amarelo"
                },
                {
                    id: 405,
                    tipo: "input",
                    audio: "audio/q405.mp3",
                    pergunta: "Pensei num número, <span class='destaque-amarelo'>somei 10</span> e obtive <span class='destaque-badge'>35</span>.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Faz o contrário de somar 10: calcula 35 − 10." },
                    correta: "25"
                },
                {
                    id: 406,
                    tipo: "padrao",
                    audio: "audio/q406.mp3",
                    imagemPergunta: "img/q4_grafico_animais.svg",
                    pergunta: "Observa o gráfico de barras sobre os animais de estimação.\n Qual é o animal <span class='destaque-badge'>menos votado</span>?",
                    dica: { texto: "Procura a barra mais baixa no gráfico." },
                    opcoes: ["Tartaruga", "Cão", "Gato", "Peixe"],
                    correta: "Tartaruga"
                },
                {
                    id: 407,
                    tipo: "input",
                    audio: "audio/q407.mp3",
                    imagemPergunta: "img/q4_compra_padaria.svg",
                    pergunta: "A mãe comprou <span class='destaque-amarelo'>2 bolos a 2 €</span> cada um e <span class='destaque-amarelo'>1 pão por 1 €</span>.\n Quanto gastou ao todo?",
                    placeholder: "Euros",
                    dica: { texto: "Dois bolos a 2 € custam 4 €. Soma mais 1 € do pão." },
                    correta: "5"
                },
                {
                    id: 408,
                    tipo: "ordenar",
                    pergunta: "Ordena os termos desta sequência do <span class='destaque-amarelo'>1.º</span> para o <span class='destaque-fundo'>3.º</span> (regra: somar 10):",
                    dica: { texto: "Começa no 42 e vai somando 10 de cada vez." },
                    itens: [
                        { texto: "42" },
                        { texto: "52" },
                        { texto: "62" }
                    ],
                    correta: "42|52|62"
                },
                {
                    id: 409,
                    tipo: "padrao",
                    audio: "audio/q409.mp3",
                    imagemPergunta: "img/q4_diagrama_venn.svg",
                    pergunta: "Observa o diagrama sobre os desportos favoritos.\n Quantos alunos gostam de <span class='destaque-badge'>futebol E natação</span> ao mesmo tempo?",
                    dica: { texto: "Olha para o número que está na zona onde os dois círculos se cruzam ao meio." },
                    opcoes: ["4 alunos", "7 alunos", "5 alunos", "16 alunos"],
                    correta: "4 alunos"
                },
                {
                    id: 410,
                    tipo: "input",
                    audio: "audio/q410.mp3",
                    pergunta: "O Tomás tem <span class='destaque-amarelo'>14 cromos</span> e a Eva tem <span class='destaque-amarelo'>6 cromos a mais</span> do que o Tomás.\n Quantos cromos têm os <span class='destaque-badge'>dois juntos</span>?",
                    placeholder: "Total de cromos",
                    dica: { texto: "A Eva tem 14 + 6 = 20 cromos. Agora soma os 14 do Tomás com os 20 da Eva." },
                    correta: "34"
                },
                {
                    id: 411,
                    tipo: "lacuna",
                    imagemPergunta: "img/q4_maquina_numeros.svg",
                    pergunta: "Observa a máquina de calcular: entra um número e sai o seu <span class='destaque-amarelo'>dobro</span>.\n Se entrar o <span class='destaque-badge'>15</span>, que número sai?",
                    dica: { texto: "O dobro de 15 é 15 + 15." },
                    opcoes: ["30", "20", "25", "17"],
                    correta: "30"
                },
                {
                    id: 412,
                    tipo: "input",
                    audio: "audio/q412.mp3",
                    pergunta: "Numa quinta há <span class='destaque-amarelo'>4 galinhas</span> e <span class='destaque-amarelo'>3 cães</span>.\n Quantas <span class='destaque-badge'>patas</span> há ao todo?",
                    placeholder: "Total de patas",
                    dica: { texto: "Cada galinha tem 2 patas (4 × 2 = 8) e cada cão tem 4 patas (3 × 4 = 12)." },
                    correta: "20"
                },
                {
                    id: 413,
                    tipo: "padrao",
                    imagemPergunta: "img/q4_saco_bolas_2ano.svg",
                    pergunta: "Dentro do saco há <span class='destaque-amarelo'>5 bolas vermelhas</span> e <span class='destaque-amarelo'>1 bola azul</span>.\n Tirando uma sem olhar, é <span class='destaque-badge'>mais provável</span> sair:",
                    dica: { texto: "Há muito mais bolas vermelhas do que azuis dentro do saco." },
                    opcoes: ["Bola vermelha", "Bola azul", "Bola amarela"],
                    correta: "Bola vermelha"
                },
                {
                    id: 414,
                    tipo: "input",
                    audio: "audio/q414.mp3",
                    pergunta: "Pensei num número, <span class='destaque-amarelo'>multipliquei-o por 2</span> e obtive <span class='destaque-badge'>18</span>.\n Em que número pensei?",
                    placeholder: "Número",
                    dica: { texto: "Qual é a metade de 18?" },
                    correta: "9"
                },
                {
                    id: 415,
                    tipo: "lacuna",
                    pergunta: "Completa a sequência que desce de <span class='destaque-amarelo'>5 em 5</span>:\n <span class='destaque-badge'>80 → 75 → 70 → _______</span>",
                    dica: { texto: "Subtrai 5 a 70." },
                    opcoes: ["65", "60", "75", "55"],
                    correta: "65"
                },
                {
                    id: 416,
                    tipo: "input",
                    audio: "audio/q416.mp3",
                    imagemPergunta: "img/q4_torre_blocos.svg",
                    pergunta: "O Dinis construiu <span class='destaque-amarelo'>3 torres</span> iguais com <span class='destaque-amarelo'>6 cubos</span> cada uma e ainda lhe sobraram <span class='destaque-amarelo'>4 cubos</span>.\n Quantos cubos tinha o Dinis ao todo?",
                    placeholder: "Total de cubos",
                    dica: { texto: "Calcula 3 × 6 = 18 cubos nas torres e soma os 4 que sobraram." },
                    correta: "22"
                },
                {
                    id: 417,
                    tipo: "padrao",
                    audio: "audio/q417.mp3",
                    pergunta: "A Ana é mais alta do que o Rui. O Pedro é mais alto do que a Ana.\n Quem é o <span class='destaque-badge'>mais alto</span> dos três?",
                    dica: { texto: "Ordena do mais baixo para o mais alto: Rui → Ana → ..." },
                    opcoes: ["O Pedro", "A Ana", "O Rui"],
                    correta: "O Pedro"
                },
                {
                    id: 418,
                    tipo: "input",
                    audio: "audio/q418.mp3",
                    pergunta: "Uma caixa leva <span class='destaque-amarelo'>10 ovos</span>.\n Quantas caixas são precisas para guardar <span class='destaque-badge'>50 ovos</span>?",
                    placeholder: "Caixas",
                    dica: { texto: "Conta de 10 em 10 até chegar a 50." },
                    correta: "5"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Qual é o <span class='destaque-amarelo'>4.º número</span> da sequência que começa em <span class='destaque-badge'>5</span> e em que cada número é o <span class='destaque-fundo'>dobro do anterior</span>?",
                    dica: { texto: "1.º: 5 → 2.º: 10 → 3.º: 20 → qual é o dobro de 20?" },
                    opcoes: ["40", "25", "30", "80"],
                    correta: "40"
                },
                {
                    id: 420,
                    tipo: "input",
                    pergunta: "Resolve:\n <span class='destaque-badge'>(10 + 15) × 2</span>",
                    placeholder: "Código",
                    dica: { texto: "Soma primeiro 10 + 15 = 25 e depois calcula o dobro de 25." },
                    correta: "50"
                }
            ]
        }
    ]
};
