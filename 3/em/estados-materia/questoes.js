const CONFIG_JOGO = {
    id: "estudo-meio-3-estados-materia",
    titulo: "Estados da Matéria",
    subtituloMenu: "Escolhe um desafio para explorar a matéria!",
    cooldownDica: 3,
    niveis: [
        /* =========================================================
           NÍVEL 1: SÓLIDO, LÍQUIDO OU GASOSO? (20 QUESTÕES)
           ========================================================= */
        {
            id: 1,
            titulo: "Sólido, Líquido ou Gasoso?",
            subtitulo: "Identificar os estados da matéria",
            icone: "img/nivel1_estados.svg",
            corClasse: "bg-azul",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destas imagens mostra a água no <span class='destaque-amarelo'>estado sólido</span>?",
                    dica: "Procura a imagem onde a água está congelada.",
                    opcoesImagem: [
                        { img: "img/gelo_glaciar.jpg", alt: "Gelo", valor: "Gelo" },
                        { img: "img/chuva.jpg", alt: "Chuva", valor: "Chuva" },
                        { img: "img/roupa_secar.jpg", alt: "Vapor de água", valor: "Vapor de água" }
                    ],
                    correta: "Gelo"
                },
                {
                    id: 102,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destas imagens mostra água no <span class='destaque-amarelo'>estado líquido</span>?",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "img/chuva.jpg", alt: "Chuva", valor: "Chuva" },
                        { img: "img/gelo_glaciar.jpg", alt: "Icebergue", valor: "Icebergue" },
                        { img: "img/vapor_chaleira.jpg", alt: "Vapor", valor: "Vapor" }
                    ],
                    correta: "Chuva"
                },
                {
                    id: 103,
                    tipo: "opcoes-imagem",
                    pergunta: "Em qual destas situações observas água a passar para o <span class='destaque-amarelo'>estado gasoso</span>?",
                    dica: "Quando a roupa molhada seca ao sol, a água passa para o ar.",
                    opcoesImagem: [
                        { img: "img/roupa_secar.jpg", alt: "Roupa a secar", valor: "Roupa a secar" },
                        { img: "img/cubo_gelo.jpg", alt: "Cubo de gelo", valor: "Cubo de gelo" },
                        { img: "img/copo_agua.jpg", alt: "Copo com água", valor: "Copo com água" }
                    ],
                    correta: "Roupa a secar"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Na Terra, em que <span class='destaque-fundo'>estado físico</span> se encontram as rochas das montanhas?",
                    imagemPergunta: "img/terra_rochas.jpg",
                    dica: "As rochas são duras e mantêm a sua forma.",
                    opcoes: ["Estado sólido", "Estado líquido", "Estado gasoso"],
                    correta: "Estado sólido"
                },
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Em que <span class='destaque-fundo'>estado físico</span> se encontra a água dos oceanos e dos rios?",
                    imagemPergunta: "img/terra_oceanos.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Estado líquido", "Estado sólido", "Estado gasoso"],
                    correta: "Estado líquido"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Em que <span class='destaque-fundo'>estado físico</span> se encontra o ar da atmosfera que rodeia o planeta Terra?",
                    imagemPergunta: "img/terra_atmosfera.jpg",
                    dica: "O ar é formado por gases invisíveis que envolvem o planeta.",
                    opcoes: ["Estado gasoso", "Estado sólido", "Estado líquido"],
                    correta: "Estado gasoso"
                },
                {
                    id: 107,
                    tipo: "lacuna",
                    pergunta: "O ar quente dentro de um balão de ar quente está no estado ________.",
                    imagemPergunta: "img/balao_ar_quente.jpg",
                    dica: "O ar é uma mistura de gases.",
                    opcoes: ["gasoso", "sólido", "líquido"],
                    correta: "gasoso"
                },
                {
                    id: 108,
                    tipo: "lacuna",
                    pergunta: "O cesto onde viajam os passageiros do balão está no estado ________.",
                    imagemPergunta: "img/balao_ar_quente.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["sólido", "líquido", "gasoso"],
                    correta: "sólido"
                },
                {
                    id: 109,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes materiais do dia a dia está no <span class='destaque-badge'>estado sólido</span>?",
                    dica: "Podes agarrá-lo com a mão e ele não se entorna.",
                    opcoesImagem: [
                        { img: "img/maca_cubo.jpg", alt: "Maçã e Cubo", valor: "Maçã e Cubo" },
                        { img: "img/copo_leite.jpg", alt: "Leite", valor: "Leite" },
                        { img: "img/ar_pneu.jpg", alt: "Ar do pneu", valor: "Ar do pneu" }
                    ],
                    correta: "Maçã e Cubo"
                },
                {
                    id: 110,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes materiais do dia a dia está no <span class='destaque-badge'>estado líquido</span>?",
                    dica: { tipo: "highlight" },
                    opcoesImagem: [
                        { img: "img/azeite.jpg", alt: "Azeite", valor: "Azeite" },
                        { img: "img/pedra.jpg", alt: "Pedra", valor: "Pedra" },
                        { img: "img/botija_gas.jpg", alt: "Gás", valor: "Gás" }
                    ],
                    correta: "Azeite"
                },
                {
                    id: 111,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes elementos contém matéria no <span class='destaque-amarelo'>estado gasoso</span>?",
                    dica: "É o que enche os pneus dos carros e das bicicletas.",
                    opcoesImagem: [
                        { img: "img/ar_pneu.jpg", alt: "Ar dentro do pneu", valor: "Ar dentro do pneu" },
                        { img: "img/maca_cubo.jpg", alt: "Cubo mágico", valor: "Cubo mágico" },
                        { img: "img/copo_leite.jpg", alt: "Copo de leite", valor: "Copo de leite" }
                    ],
                    correta: "Ar dentro do pneu"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Numa festa de aniversário, o <span class='destaque-fundo'>sumo</span> dentro dos copos está no estado...",
                    imagemPergunta: "img/festa_aniversario.jpg",
                    dica: "O sumo molha e toma a forma do copo.",
                    opcoes: ["líquido", "sólido", "gasoso"],
                    correta: "líquido"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Numa festa de aniversário, o <span class='destaque-fundo'>gás</span> que enche os balões está no estado...",
                    imagemPergunta: "img/festa_aniversario.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["gasoso", "sólido", "líquido"],
                    correta: "gasoso"
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Numa festa de aniversário, o bolo e os pratos estão no estado...",
                    imagemPergunta: "img/festa_aniversario.jpg",
                    dica: "Têm forma própria e podem ser agarrados.",
                    opcoes: ["sólido", "líquido", "gasoso"],
                    correta: "sólido"
                },
                {
                    id: 115,
                    tipo: "ordenar",
                    pergunta: "Ordena a água do estado mais frio para o estado mais quente:",
                    dica: "Começa pelo gelo (sólido) e termina no vapor (gasoso).",
                    itens: [
                        { texto: "Gelo (sólido)", img: "img/cubo_gelo.jpg" },
                        { texto: "Água (líquido)", img: "img/copo_agua.jpg" },
                        { texto: "Vapor (gasoso)", img: "img/vapor_chaleira.jpg" }
                    ],
                    correta: "Gelo (sólido) | Água (líquido) | Vapor (gasoso)"
                },
                {
                    id: 116,
                    tipo: "dupla-opcao",
                    pergunta: "As nuvens são formadas por minúsculas gotículas de água no estado líquido (ou sólido, se estiver muito frio).",
                    imagemPergunta: "img/nuvens.jpg",
					dica: "Quando o vapor de água arrefece no céu, condensa-se em pequenas gotas de água líquida ou cristais de gelo.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 117,
                    tipo: "dupla-opcao",
                    pergunta: "O granizo e a neve que caem nas montanhas são água no estado gasoso.",
                    imagemPergunta: "img/generica_n1.jpg",
					dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 118,
                    tipo: "lacuna",
                    pergunta: "Tudo o que está ao nosso redor e ocupa espaço chama-se ________.",
                    imagemPergunta: "img/generica_n1.jpg",
					dica: "Pode apresentar-se nos estados sólido, líquido ou gasoso.",
                    opcoes: ["matéria", "energia", "temperatura"],
                    correta: "matéria"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Qual destes conjuntos contém <span class='destaque-texto'>APENAS</span> materiais no estado sólido?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Lápis, borracha e caderno",
                        "Água, leite e sumo",
                        "Ar, vapor e oxigénio"
                    ],
                    correta: "Lápis, borracha e caderno"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Qual destes conjuntos contém <span class='destaque-texto'>APENAS</span> materiais no estado líquido?",
                    dica: "Procura os três materiais que se podem entornar.",
                    opcoes: [
                        "Água, azeite e leite",
                        "Pedra, madeira e vidro",
                        "Ar, fumo e gelo"
                    ],
                    correta: "Água, azeite e leite"
                }
            ]
        },

        /* =========================================================
           NÍVEL 2: PROPRIEDADES DA MATÉRIA (20 QUESTÕES)
           ========================================================= */
        {
            id: 2,
            titulo: "Forma e Volume",
            subtitulo: "As propriedades de cada estado",
            icone: "img/nivel2_propriedades.svg",
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "padrao",
                    pergunta: "Os materiais que se encontram no estado líquido...",
                    imagemPergunta: "img/verter_agua.jpg",
                    dica: "Quando vertes água da garrafa para o copo, a quantidade não muda, mas a forma adapta-se ao copo.",
                    opcoes: [
                        "têm volume constante e forma variável.",
                        "têm volume e forma constante.",
                        "têm volume variável e forma constante.",
                        "têm forma própria e ocupam todo o espaço."
                    ],
                    correta: "têm volume constante e forma variável."
                },
                {
                    id: 202,
                    tipo: "padrao",
                    pergunta: "Os materiais que se encontram no estado sólido...",
                    imagemPergunta: "img/pedra.jpg",
                    dica: "Uma pedra não muda de tamanho nem de formato sozinha.",
                    opcoes: [
                        "têm volume constante e forma constante.",
                        "têm volume variável e forma variável.",
                        "têm volume constante e forma variável.",
                        "adaptam-se à forma do recipiente."
                    ],
                    correta: "têm volume constante e forma constante."
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Os materiais que se encontram no estado gasoso...",
                    imagemPergunta: "img/bola_praia.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "têm volume variável e forma variável.",
                        "têm volume constante e forma constante.",
                        "têm volume constante e forma variável.",
                        "são sempre duros e visíveis."
                    ],
                    correta: "têm volume variável e forma variável."
                },
                {
                    id: 204,
                    tipo: "lacuna",
                    pergunta: "Um sólido tem forma ________, porque mantém o seu formato mesmo quando muda de sítio.",
                    dica: "O contrário de variável é constante.",
                    opcoes: ["constante", "variável", "invisível"],
                    correta: "constante"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Um líquido tem forma ________, pois adapta-se ao recipiente onde é colocado.",
                    imagemPergunta: "img/verter_agua.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["variável", "constante", "dura"],
                    correta: "variável"
                },
                {
                    id: 206,
                    tipo: "lacuna",
                    pergunta: "Os <span class='destaque-texto'>gases</span> preenchem todo o espaço onde se encontram, por isso o seu volume é ________.",
                    imagemPergunta: "img/bola_praia.jpg",
                    dica: "Se apertares um balão cheio de ar, o ar muda de forma e de volume.",
                    opcoes: ["variável", "constante", "sólido"],
                    correta: "variável"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Qual destas características pertence aos materiais no estado <span class='destaque-fundo'>SÓLIDO</span>?",
                    dica: "Pensa numa pedra ou num lápis de madeira.",
                    opcoes: [
                        "Pode agarrar-se e é duro",
                        "Entorna-se e forma gotas",
                        "Normalmente não é visível"
                    ],
                    correta: "Pode agarrar-se e é duro"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    pergunta: "Qual destas características pertence aos materiais no estado <span class='destaque-fundo'>LÍQUIDO</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Pode entornar-se, molha e forma gotas",
                        "Não se pode agarrar e é invisível",
                        "Mantém sempre a mesma forma"
                    ],
                    correta: "Pode entornar-se, molha e forma gotas"
                },
                {
                    id: 209,
                    tipo: "padrao",
                    pergunta: "Qual destas características pertence aos materiais no estado <span class='destaque-fundo'>GASOSO</span>?",
                    dica: "Pensa no ar que respiras à tua volta.",
                    opcoes: [
                        "Normalmente não é visível e preenche o espaço",
                        "Molha e forma gotas nas superfícies",
                        "Tem forma própria e é duro"
                    ],
                    correta: "Normalmente não é visível e preenche o espaço"
                },
                {
                    id: 210,
                    tipo: "dupla-opcao",
                    pergunta: "Se passarmos 1 litro de água de uma garrafa para um jarro largo, o volume da água continua a ser 1 litro.",
                    imagemPergunta: "img/verter_agua.jpg",
                    dica: "Os líquidos mudam de forma, mas o seu volume é constante!",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 211,
                    tipo: "dupla-opcao",
                    pergunta: "Se colocarmos um berlinde dentro de um copo, o berlinde muda de forma para ficar igual ao copo.",
                    dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 212,
                    tipo: "dupla-opcao",
                    pergunta: "O ar dentro de uma bola de praia ocupa todo o espaço interior da bola.",
                    imagemPergunta: "img/bola_praia.jpg",
                    dica: "Os gases espalham-se e preenchem todo o recipiente.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 213,
                    tipo: "lacuna",
                    pergunta: "Quando chove na janela, vemos a água no estado líquido porque ela forma ________.",
                    dica: "Pequenas bolinhas de água que escorrem no vidro.",
                    opcoes: ["gotas", "cristais", "gases"],
                    correta: "gotas"
                },
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "Por que razão conseguimos agarrar facilmente uma maçã mas não conseguimos agarrar água com os dedos abertos?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Porque a maçã é sólida (forma constante) e a água é líquida (escorre)",
                        "Porque a maçã é gasosa e a água é sólida",
                        "Porque a água tem forma constante e a maçã tem forma variável"
                    ],
                    correta: "Porque a maçã é sólida (forma constante) e a água é líquida (escorre)"
                },
                {
                    id: 215,
                    tipo: "padrao",
                    pergunta: "O que acontece quando abrimos um frasco de perfume num quarto fechado?",
                    dica: "O perfume liberta gases que se espalham pelo ar.",
                    opcoes: [
                        "O gás espalha-se e preenche todo o espaço do quarto",
                        "O gás fica parado apenas no fundo do frasco",
                        "O gás transforma-se numa pedra sólida"
                    ],
                    correta: "O gás espalha-se e preenche todo o espaço do quarto"
                },
                {
                    id: 216,
                    tipo: "ordenar",
                    pergunta: "Ordena os estados da matéria começando pelo que tem forma e volume constantes até ao que tem ambos variáveis:",
                    dica: "1.º Sólido (tudo constante) ➔ 2.º Líquido (só volume constante) ➔ 3.º Gasoso (tudo variável).",
                    itens: [
                        { texto: "Sólido", img: "img/pedra.jpg" },
                        { texto: "Líquido", img: "img/copo_agua.jpg" },
                        { texto: "Gasoso", img: "img/bola_praia.jpg" }
                    ],
                    correta: "Sólido | Líquido | Gasoso"
                },
                {
                    id: 217,
                    tipo: "dupla-opcao",
                    pergunta: "Os materiais no <span class='destaque-fundo'>estado gasoso</span> são quase sempre invisíveis, mas sabemos que existem porque ocupam espaço.",
                    dica: "Quando enches um balão com ar, ele cresce porque o ar ocupa espaço.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 218,
                    tipo: "lacuna",
                    pergunta: "A água de um copo adaptou-se ao formato do copo porque os líquidos têm forma ________.",
                    dica: { tipo: "highlight" },
                    opcoes: ["variável", "constante", "rígida"],
                    correta: "variável"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Que propriedade têm em comum os sólidos e os líquidos?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Ambos têm volume constante",
                        "Ambos têm forma constante",
                        "Ambos são invisíveis"
                    ],
                    correta: "Ambos têm volume constante"
                },
                {
                    id: 220,
                    tipo: "padrao",
                    pergunta: "Que propriedade têm em comum os líquidos e os gases?",
                    dica: "Nenhum dos dois tem forma própria.",
                    opcoes: [
                        "Ambos têm forma variável",
                        "Ambos têm volume constante",
                        "Ambos são duros"
                    ],
                    correta: "Ambos têm forma variável"
                }
            ]
        },

        /* =========================================================
           NÍVEL 3: REVERSÍVEL OU IRREVERSÍVEL? (20 QUESTÕES)
           ========================================================= */
        {
            id: 3,
            titulo: "Reversível ou Irreversível?",
            subtitulo: "Transformações dos materiais",
            icone: "img/nivel3_transformacoes.svg",
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "dupla-opcao",
                    pergunta: "Derreter um cubo de gelo ao sol (e depois voltar a congelá-lo):",
                    imagemPergunta: "img/gelo_agua.jpg",
                    dica: "Se colocarmos a água líquida no congelador, ela volta a ser gelo!",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 302,
                    tipo: "dupla-opcao",
                    pergunta: "Espremer laranjas frescas para fazer sumo de laranja:",
                    imagemPergunta: "img/laranjas_sumo.jpg",
                    dica: "Não conseguimos transformar o sumo outra vez em laranjas inteiras.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 303,
                    tipo: "dupla-opcao",
                    pergunta: "Estrelar um ovo cru numa frigideira quente:",
                    imagemPergunta: "img/ovo_estrelado.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 304,
                    tipo: "dupla-opcao",
                    pergunta: "Congelar sumo líquido numa forma para fazer um gelado de pauzinho:",
                    imagemPergunta: "img/sumo_gelado.jpg",
                    dica: "Se o gelado derreter, volta a ser sumo líquido.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 305,
                    tipo: "dupla-opcao",
                    pergunta: "Misturar sal na água e depois deixar a água evaporar nas salinas:",
                    imagemPergunta: "img/mar_salinas.jpg",
                    dica: "O sal dissolve-se na água e volta a cristalizar quando a água evapora.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 306,
                    tipo: "dupla-opcao",
                    pergunta: "Queimar uma folha de papel ou madeira até virar cinza:",
                    imagemPergunta: "img/madeira_cinza.jpg",
                    dica: "A cinza nunca mais volta a ser madeira ou papel.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 307,
                    tipo: "dupla-opcao",
                    pergunta: "Derreter uma tablete de chocolate em banho-maria:",
                    imagemPergunta: "img/chocolate_derretido.jpg",
                    dica: "Quando arrefece, o chocolate volta a ficar sólido.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 308,
                    tipo: "dupla-opcao",
                    pergunta: "Cozer massa de bolo no forno:",
                    imagemPergunta: "img/bolo_cozido.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 309,
                    tipo: "dupla-opcao",
                    pergunta: "Derreter a cera de uma vela acesa:",
                    imagemPergunta: "img/vela_cera.jpg",
                    dica: "Quando a chama se apaga, a cera líquida arrefece e volta a ficar sólida.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 310,
                    tipo: "dupla-opcao",
                    pergunta: "Cortar uma folha de papel em bocadinhos pequeninos:",
                    dica: "Os bocados de papel não voltam a unir-se numa folha inteira.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 311,
                    tipo: "dupla-opcao",
                    pergunta: "Amassar um pedaço de plasticina para fazer uma bola e depois um cubo:",
                    dica: "Podes voltar a dar-lhe a forma que tinha antes!",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 312,
                    tipo: "dupla-opcao",
                    pergunta: "Deixar um prego de ferro ao ar húmido até ganhar ferrugem:",
                    dica: "A ferrugem transforma o ferro e não volta ao estado inicial.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 313,
                    tipo: "lacuna",
                    pergunta: "Uma transformação em que o material\n volta ao estado anterior chama-se ________.",
                    dica: "Por exemplo, o gelo que derrete e volta a congelar.",
                    opcoes: ["reversível", "irreversível", "definitiva"],
                    correta: "reversível"
                },
                {
                    id: 314,
                    tipo: "lacuna",
                    pergunta: "Uma transformação em que o material <span class='destaque-amarelo'>NÃO</span> volta ao estado anterior chama-se ________.",
                    dica: { tipo: "50-50" },
                    opcoes: ["irreversível", "reversível", "passageira"],
                    correta: "irreversível"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "O que acontece ao sal dissolvido na água do mar\n quando a água evapora ao sol nas salinas?",
                    imagemPergunta: "img/mar_salinas.jpg",
                    dica: "É assim que se recolhe o sal marinho em Portugal!",
                    opcoes: [
                        "O sal cristaliza e deposita-se no fundo",
                        "O sal desaparece para sempre",
                        "O sal transforma-se em gelo"
                    ],
                    correta: "O sal cristaliza e deposita-se no fundo"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Qual destas transformações é <span class='destaque-badge'>REVERSÍVEL</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Derreter manteiga na frigideira e deixá-la arrefecer",
                        "Torrar uma fatia de pão na torradeira",
                        "Fritar batatas em óleo quente"
                    ],
                    correta: "Derreter manteiga na frigideira e deixá-la arrefecer"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Qual destas transformações é <span class='destaque-badge'>IRREVERSÍVEL</span>?",
                    dica: "Procura a ação que não pode ser desfeita.",
                    opcoes: [
                        "Cozer um ovo em água a ferver",
                        "Congelar água numa cuvete de gelo",
                        "Dissolver açúcar num copo de água"
                    ],
                    correta: "Cozer um ovo em água a ferver"
                },
                {
                    id: 318,
                    tipo: "dupla-opcao",
                    pergunta: "Esticar um elástico e depois largá-lo para voltar ao tamanho normal:",
                    dica: "O elástico recupera exatamente a sua forma anterior.",
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Reversível"
                },
                {
                    id: 319,
                    tipo: "dupla-opcao",
                    pergunta: "Deixar uma maçã cortada escurecer e apodrecer ao longo dos dias:",
                    dica: { tipo: "highlight" },
                    opcoes: ["Reversível", "Irreversível"],
                    correta: "Irreversível"
                },
                {
                    id: 320,
                    tipo: "dupla-opcao",
                    pergunta: "Todas as mudanças de estado físico da água\n (fusão, solidificação, evaporação e condensação) são transformações reversíveis.",
                    dica: "A água pode passar de sólido para líquido, para gasoso e voltar atrás.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                }
            ]
        },

        /* =========================================================
           NÍVEL 4: MUDANÇAS DE ESTADO E CICLO DA ÁGUA (20 QUESTÕES)
           ========================================================= */
        {
            id: 4,
            titulo: "Mudanças de Estado",
            subtitulo: "Fusão, solidificação, evaporação e condensação",
            icone: "img/nivel4_ciclo.svg",
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "transformacao-estado",
                    pergunta: "Como se chama a passagem do estado sólido para o estado líquido?",
                    de: "Sólido",
                    para: "Líquido",
                    acao: "aquecimento",
                    dica: "Acontece quando o gelo funde (derrete) com o calor.",
                    opcoes: ["Fusão", "Solidificação", "Evaporação", "Condensação"],
                    correta: "Fusão"
                },
                {
                    id: 402,
                    tipo: "transformacao-estado",
                    pergunta: "Como se chama a passagem do estado líquido para o estado gasoso?",
                    de: "Líquido",
                    para: "Gasoso",
                    acao: "aquecimento",
                    dica: { tipo: "50-50" },
                    opcoes: ["Evaporação", "Condensação", "Fusão", "Solidificação"],
                    correta: "Evaporação"
                },
                {
                    id: 403,
                    tipo: "transformacao-estado",
                    pergunta: "Como se chama a passagem do estado gasoso para o estado líquido?",
                    de: "Gasoso",
                    para: "Líquido",
                    acao: "arrefecimento",
                    dica: "É o que acontece quando o vapor de água arrefece e forma as nuvens.",
                    opcoes: ["Condensação", "Evaporação", "Fusão", "Solidificação"],
                    correta: "Condensação"
                },
                {
                    id: 404,
                    tipo: "transformacao-estado",
                    pergunta: "Como se chama a passagem do estado líquido para o estado sólido?",
                    de: "Líquido",
                    para: "Sólido",
                    acao: "arrefecimento",
                    dica: { tipo: "highlight" },
                    opcoes: ["Solidificação", "Fusão", "Condensação", "Evaporação"],
                    correta: "Solidificação"
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Quando um cubo de gelo funde (derrete), a água passa do estado...",
                    imagemPergunta: "img/cubo_gelo.jpg",
                    dica: "O cubo de gelo é duro (sólido) e transforma-se em água que escorre (líquido).",
                    opcoes: [
                        "sólido para o estado líquido.",
                        "gasoso para o estado líquido.",
                        "sólido para o estado gasoso.",
                        "líquido para o sólido."
                    ],
                    correta: "sólido para o estado líquido."
                },
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "No ciclo da água, quando o Sol aquece a água dos rios e oceanos, ocorre a...",
                    imagemPergunta: "img/ciclo_agua.jpg",
                    dica: "A água líquida sobe para a atmosfera sob a forma de vapor.",
                    opcoes: ["Evaporação", "Solidificação", "Fusão", "Condensação"],
                    correta: "Evaporação"
                },
                {
                    id: 407,
                    tipo: "padrao",
                    pergunta: "No ciclo da água, quando o vapor de água arrefece na atmosfera e forma as nuvens, ocorre a...",
                    imagemPergunta: "img/ciclo_agua.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["Condensação", "Evaporação", "Fusão", "Solidificação"],
                    correta: "Condensação"
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "No alto das montanhas muito frias, quando as gotículas de água congelam e caem em forma de neve, ocorre a...",
                    imagemPergunta: "img/ciclo_agua.jpg",
                    dica: "A água passa do estado líquido para o estado sólido.",
                    opcoes: ["Solidificação", "Fusão", "Evaporação", "Condensação"],
                    correta: "Solidificação"
                },
                {
                    id: 409,
                    tipo: "padrao",
                    pergunta: "Quando a neve das montanhas derrete com o calor do Sol e alimenta os rios, ocorre a...",
                    imagemPergunta: "img/ciclo_agua.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Fusão", "Solidificação", "Condensação", "Evaporação"],
                    correta: "Fusão"
                },
                {
                    id: 410,
                    tipo: "lacuna",
                    pergunta: "A fusão e a evaporação acontecem quando há ________ de temperatura.",
                    dica: "Para derreter gelo ou ferver água precisamos de calor.",
                    opcoes: ["aumento", "diminuição", "paragem"],
                    correta: "aumento"
                },
                {
                    id: 411,
                    tipo: "lacuna",
                    pergunta: "A solidificação e a condensação acontecem quando há ________ de temperatura.",
                    dica: { tipo: "50-50" },
                    opcoes: ["diminuição", "aumento", "aquecimento"],
                    correta: "diminuição"
                },
                {
                    id: 412,
                    tipo: "ordenar",
                    pergunta: "Ordena as etapas do ciclo da água desde o mar até à chuva:",
                    dica: "1.º Evaporação do mar ➔ 2.º Condensação nas nuvens ➔ 3.º Precipitação (chuva).",
                    itens: [
                        { texto: "Evaporação da água do mar", img: "img/terra_oceanos.jpg" },
                        { texto: "Condensação e formação de nuvens", img: "img/nuvens.jpg" },
                        { texto: "Queda de chuva (precipitação)", img: "img/chuva.jpg" }
                    ],
                    correta: "Evaporação da água do mar | Condensação e formação de nuvens | Queda de chuva (precipitação)"
                },
                {
                    id: 413,
                    tipo: "dupla-opcao",
                    pergunta: "Quando tomamos banho com água quente, o espelho fica embaciado\n porque o vapor de água sofreu condensação ao tocar no vidro frio.",
                    dica: "O vapor (gasoso) passou a pequenas gotas de água (líquido) no espelho!",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 414,
                    tipo: "dupla-opcao",
                    pergunta: "Quando colocamos uma garrafa com água no congelador, ocorre a fusão da água.",
                    dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 415,
                    tipo: "transformacao-estado",
                    pergunta: "Um gelado começou a derreter ao sol.\n Que transformação está a acontecer?",
                    de: "Sólido",
                    para: "Líquido",
                    acao: "aquecimento",
                    dica: "O gelado sólido está a passar para líquido com o calor.",
                    opcoes: ["Fusão", "Solidificação", "Condensação", "Evaporação"],
                    correta: "Fusão"
                },
                {
                    id: 416,
                    tipo: "transformacao-estado",
                    pergunta: "Uma poça de água desapareceu no pátio depois de uma tarde de sol.\n Que transformação aconteceu?",
                    de: "Líquido",
                    para: "Gasoso",
                    acao: "aquecimento",
                    dica: { tipo: "50-50" },
                    opcoes: ["Evaporação", "Solidificação", "Fusão", "Condensação"],
                    correta: "Evaporação"
                },
                {
                    id: 417,
                    tipo: "transformacao-estado",
                    pergunta: "De manhã cedo, a relva do jardim está coberta de gotas de orvalho formadas pelo ar frio da noite.\n Que transformação ocorreu?",
                    de: "Gasoso",
                    para: "Líquido",
                    acao: "arrefecimento",
                    dica: "O vapor de água do ar arrefeceu e passou a gotas líquidas.",
                    opcoes: ["Condensação", "Evaporação", "Fusão", "Solidificação"],
                    correta: "Condensação"
                },
                {
                    id: 418,
                    tipo: "transformacao-estado",
                    pergunta: "No inverno, a água de um pequeno lago congelou durante a noite gelada.\n Que transformação aconteceu?",
                    de: "Líquido",
                    para: "Sólido",
                    acao: "arrefecimento",
                    dica: "A água líquida arrefeceu muito e ficou sólida.",
                    opcoes: ["Solidificação", "Fusão", "Evaporação", "Condensação"],
                    correta: "Solidificação"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Quais são as duas transformações provocadas pelo <span class='destaque-fundo'>AQUECIMENTO</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Fusão e evaporação",
                        "Solidificação e condensação",
                        "Fusão e solidificação",
                        "Evaporação e condensação"
                    ],
                    correta: "Fusão e evaporação"
                },
                {
                    id: 420,
                    tipo: "padrao",
                    pergunta: "Quais são as duas transformações provocadas pelo <span class='destaque-fundo'>ARREFECIMENTO</span>?",
                    dica: "São as transformações que formam o gelo e as nuvens.",
                    opcoes: [
                        "Solidificação e condensação",
                        "Fusão e evaporação",
                        "Fusão e condensação",
                        "Solidificação e evaporação"
                    ],
                    correta: "Solidificação e condensação"
                }
            ]
        }
    ]
};