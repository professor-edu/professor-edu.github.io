const CONFIG_JOGO = {
    id: "portugues-1-fabrica-palavras",
    titulo: "Fábrica das Palavras",
    subtituloMenu: "Constrói palavras e frases para pôr a fábrica a funcionar!",
    cooldownDica: 3,
    niveis: [
        /* =========================================================
           NÍVEL 1: LER E DESCOBRIR (20 QUESTÕES)
           ========================================================= */
        {
            id: 1,
            titulo: "Ler e Descobrir",
            subtitulo: "Lê a palavra e encontra a imagem certa",
            icone: "img/nivel1_ler.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>PATO</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
                    dica: "Começa por PA e acaba em TO. É uma ave que nada no lago.",
                    opcoesImagem: [
                        { img: "img/pato.jpg", alt: "Pato", valor: "Pato" },
                        { img: "img/gato.jpg", alt: "Gato", valor: "Gato" },
                        { img: "img/rato.jpg", alt: "Rato", valor: "Rato" }
                    ],
                    correta: "Pato"
                },
                {
                    id: 102,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>BOTA</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "img/bota.jpg", alt: "Bota", valor: "Bota" },
                        { img: "img/bola.jpg", alt: "Bola", valor: "Bola" },
                        { img: "img/mota.jpg", alt: "Mota", valor: "Mota" }
                    ],
                    correta: "Bota"
                },
                {
                    id: 103,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>MALA</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: "Usa-se para guardar a roupa quando vamos viajar.",
                    opcoesImagem: [
                        { img: "img/mala.jpg", alt: "Mala", valor: "Mala" },
                        { img: "img/mola.jpg", alt: "Mola", valor: "Mola" },
                        { img: "img/pala.jpg", alt: "Bone", valor: "Boné" }
                    ],
                    correta: "Mala"
                },
                {
                    id: 104,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>VELA</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: "Tem um pavio que se acende para dar luz.",
                    opcoesImagem: [
                        { img: "img/vela.jpg", alt: "Vela", valor: "Vela" },
                        { img: "img/mesa.jpg", alt: "Mesa", valor: "Mesa" },
                        { img: "img/casa.jpg", alt: "Casa", valor: "Casa" }
                    ],
                    correta: "Vela"
                },
                {
                    id: 105,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>SAPO</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: { tipo: "highlight" },
                    opcoesImagem: [
                        { img: "img/sapo.jpg", alt: "Sapo", valor: "Sapo" },
                        { img: "img/copo.jpg", alt: "Copo", valor: "Copo" },
                        { img: "img/lobo.jpg", alt: "Lobo", valor: "Lobo" }
                    ],
                    correta: "Sapo"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    audio: "audios/106.mp3",
					imagemPergunta: "img/casa.jpg",
                    dica: "A letra S entre duas vogais lê-se como Z.",
                    opcoes: ["casa", "caza", "cassa"],
                    correta: "casa"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe o nome do animal.",
                    audio: "audios/107.mp3",
					imagemPergunta: "img/gato.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["gato", "pato", "galo"],
                    correta: "gato"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra correta.",
                    audio: "audios/108.mp3",
					imagemPergunta: "img/foca.jpg",
                    dica: "Começa pela sílaba FO.",
                    opcoes: ["foca", "faca", "vaca"],
                    correta: "foca"
                },
                {
                    id: 109,
                    tipo: "padrao",
                    pergunta: "Qual é a palavra que corresponde a esta imagem?",
                    audio: "audios/109.mp3",
					imagemPergunta: "img/chave.jpg",
                    dica: "O grupo CH tem o som de X.",
                    opcoes: ["chave", "nave", "ave"],
                    correta: "chave"
                },
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    audio: "audios/110.mp3",
					imagemPergunta: "img/carro.jpg",
                    dica: "Para ter som forte entre vogais, escrevemos RR.",
                    opcoes: ["carro", "caro", "jarro"],
                    correta: "carro"
                },
                {
                    id: 111,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>COELHO</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: "Tem orelhas compridas e gosta de cenouras.",
                    opcoesImagem: [
                        { img: "img/coelho.jpg", alt: "Coelho", valor: "Coelho" },
                        { img: "img/ovelha.jpg", alt: "Ovelha", valor: "Ovelha" },
                        { img: "img/abelha.jpg", alt: "Abelha", valor: "Abelha" }
                    ],
                    correta: "Coelho"
                },
                {
                    id: 112,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>GALINHA</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "img/galinha.jpg", alt: "Galinha", valor: "Galinha" },
                        { img: "img/joaninha.jpg", alt: "Joaninha", valor: "Joaninha" },
                        { img: "img/ninho.jpg", alt: "Ninho", valor: "Ninho" }
                    ],
                    correta: "Galinha"
                },
                {
                    id: 113,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>CHAPÉU</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: "Coloca-se na cabeça para proteger do sol.",
                    opcoesImagem: [
                        { img: "img/chapeu.jpg", alt: "Chapéu", valor: "Chapéu" },
                        { img: "img/chave.jpg", alt: "Chave", valor: "Chave" },
                        { img: "img/chuva.jpg", alt: "Chuva", valor: "Chuva" }
                    ],
                    correta: "Chapéu"
                },
                {
                    id: 114,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-badge'>BOLA</span>",
                    audio: "audios/114.mp3",
					imagemPergunta: "img/bola.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 115,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-badge'>LUA</span>",
                    audio: "audios/114.mp3",
					imagemPergunta: "img/sol.jpg",
                    dica: "Observa bem se na imagem está o Sol ou a Lua.",
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 116,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-badge'>PEIXE</span>",
                    audio: "audios/114.mp3",
					imagemPergunta: "img/peixe.jpg",
                    dica: "Lê sílaba a sílaba: PEI - XE.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra correta.",
                    audio: "audios/108.mp3",
					imagemPergunta: "img/passaro.jpg",
                    dica: "Escreve-se com SS para manter o som de S.",
                    opcoes: ["pássaro", "pásaro", "pêssego"],
                    correta: "pássaro"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    pergunta: "Qual é o nome do fruto da imagem?",
                    audio: "audios/118.mp3",
					imagemPergunta: "img/maca.jpg",
                    dica: "Usa o Ç antes do A.",
                    opcoes: ["maçã", "masa", "mata"],
                    correta: "maçã"
                },
                {
                    id: 119,
                    tipo: "opcoes-imagem",
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-badge'>GIRASSOL</span>",
                    mostrarLegenda: false,
					audio: "audios/n1_ler_palavra.mp3",
					dica: "É uma flor amarela muito grande que procura o Sol.",
                    opcoesImagem: [
                        { img: "img/girassol.jpg", alt: "Girassol", valor: "Girassol" },
                        { img: "img/sol.jpg", alt: "Sol", valor: "Sol" },
                        { img: "img/arvore.jpg", alt: "Árvore", valor: "Árvore" }
                    ],
                    correta: "Girassol"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra correta.",
                    audio: "audios/108.mp3",
					imagemPergunta: "img/livro.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["livro", "litro", "livre"],
                    correta: "livro"
                }
            ]
        },

        /* =========================================================
           NÍVEL 2: COMPLETA A PALAVRA (20 QUESTÕES)
           ========================================================= */
        {
            id: 2,
            titulo: "Completa a Palavra",
            subtitulo: "Escolhe a sílaba que falta na máquina",
            icone: "img/nivel2_completar.svg",
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n BO____",
                    imagemPergunta: "img/bola.jpg",
                    audio: "audios/nivel_2.mp3",
                    dica: "A palavra tem duas sílabas: BO - LA.",
                    opcoes: ["LA", "TA", "CA"],
                    correta: "LA"
                },
                {
                    id: 202,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____TO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/gato.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["GA", "PA", "RA"],
                    correta: "GA"
                },
                {
                    id: 203,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ME____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/mesa.jpg",
                    dica: "A última sílaba escreve-se com S mas lê-se como Z.",
                    opcoes: ["SA", "LA", "TA"],
                    correta: "SA"
                },
                {
                    id: 204,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____CA",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/vaca.jpg",
                    dica: "Começa pela sílaba VA.",
                    opcoes: ["VA", "FO", "FA"],
                    correta: "VA"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n CO____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/copo.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["PO", "BO", "LO"],
                    correta: "PO"
                },
                {
                    id: 206,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____PO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/sapo.jpg",
                    dica: "Começa com a letra S.",
                    opcoes: ["SA", "PA", "LA"],
                    correta: "SA"
                },
                {
                    id: 207,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MO____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/mota.jpg",
                    dica: "Tem duas rodas e motor: MO - TA.",
                    opcoes: ["TA", "LA", "DA"],
                    correta: "TA"
                },
                {
                    id: 208,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____BO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/lobo.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["LO", "BO", "CO"],
                    correta: "LO"
                },
                {
                    id: 209,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n FA____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/fada.jpg",
                    dica: "Tem asas e uma varinha mágica: FA - DA.",
                    opcoes: ["DA", "CA", "LA"],
                    correta: "DA"
                },
                {
                    id: 210,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____VO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/ovo.jpg",
                    dica: "Começa pela vogal O.",
                    opcoes: ["O", "U", "A"],
                    correta: "O"
                },
                {
                    id: 211,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n COE____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/coelho.jpg",
                    dica: "Usa o dígrafo LH: COE - LHO.",
                    opcoes: ["LHO", "NHO", "CHO"],
                    correta: "LHO"
                },
                {
                    id: 212,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n GALI____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/galinha.jpg",
                    dica: "Usa o dígrafo NH: GA - LI - NHA.",
                    opcoes: ["NHA", "LHA", "CHA"],
                    correta: "NHA"
                },
                {
                    id: 213,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____VA",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/chuva.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["CHU", "JU", "SU"],
                    correta: "CHU"
                },
                {
                    id: 214,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n CA____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/carro.jpg",
                    dica: "Para ter som forte precisa de dois R.",
                    opcoes: ["RRO", "RO", "LO"],
                    correta: "RRO"
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PÁ____RO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/passaro.jpg",
                    dica: "Escreve-se com SS no meio.",
                    opcoes: ["SSA", "SA", "ZA"],
                    correta: "SSA"
                },
                {
                    id: 216,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ABE____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/abelha.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["LHA", "NHA", "LA"],
                    correta: "LHA"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____NHO",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/ninho.jpg",
                    dica: "É a casa dos passarinhos: NI - NHO.",
                    opcoes: ["NI", "LI", "MI"],
                    correta: "NI"
                },
                {
                    id: 218,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PEI____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/peixe.jpg",
                    dica: "Escreve-se com a letra X: PEI - XE.",
                    opcoes: ["XE", "CHE", "SE"],
                    correta: "XE"
                },
                {
                    id: 219,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ÁRVO____",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/arvore.jpg",
                    dica: "Termina na sílaba RE.",
                    opcoes: ["RE", "RRE", "LE"],
                    correta: "RE"
                },
                {
                    id: 220,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ____LHA",
                    audio: "audios/nivel_2.mp3",
					imagemPergunta: "img/ovelha.jpg",
                    dica: "Começa pela vogal O: O - VE - LHA.",
                    opcoes: ["OVE", "ABE", "UVA"],
                    correta: "OVE"
                }
            ]
        },

        /* =========================================================
           NÍVEL 3: ORDENAR SÍLABAS E FRASES (20 QUESTÕES)
           ========================================================= */
        {
            id: 3,
            titulo: "Ordenar Sílabas e Frases",
            subtitulo: "Junta as peças pela ordem certa",
            icone: "img/nivel3_ordenar.svg",
            corClasse: "bg-amarelo",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
                    dica: "Começa por BA e termina em NA.",
                    itens: [
                        { texto: "BA", img: "img/banana.jpg" },
                        { texto: "NA", img: "img/banana.jpg" },
                        { texto: "NA", img: "img/banana.jpg" }
                    ],
                    correta: "BA | NA | NA"
                },
                {
                    id: 302,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Diz em voz alta: MA - CA - CO.",
                    itens: [
                        { texto: "MA", img: "img/macaco.jpg" },
                        { texto: "CA", img: "img/macaco.jpg" },
                        { texto: "CO", img: "img/macaco.jpg" }
                    ],
                    correta: "MA | CA | CO"
                },
                {
                    id: 303,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: { tipo: "50-50" },
                    itens: [
                        { texto: "SA", img: "img/sapato.jpg" },
                        { texto: "PA", img: "img/sapato.jpg" },
                        { texto: "TO", img: "img/sapato.jpg" }
                    ],
                    correta: "SA | PA | TO"
                },
                {
                    id: 304,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Começa por TO e acaba em TE.",
                    itens: [
                        { texto: "TO", img: "img/tomate.jpg" },
                        { texto: "MA", img: "img/tomate.jpg" },
                        { texto: "TE", img: "img/tomate.jpg" }
                    ],
                    correta: "TO | MA | TE"
                },
                {
                    id: 305,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Serve para abrir portas: CHA - VE.",
                    itens: [
                        { texto: "CHA", img: "img/chave.jpg" },
                        { texto: "VE", img: "img/chave.jpg" }
                    ],
                    correta: "CHA | VE"
                },
                {
                    id: 306,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: { tipo: "50-50" },
                    itens: [
                        { texto: "O", img: "img/ovelha.jpg" },
                        { texto: "VE", img: "img/ovelha.jpg" },
                        { texto: "LHA", img: "img/ovelha.jpg" }
                    ],
                    correta: "O | VE | LHA"
                },
                {
                    id: 307,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Tem orelhas grandes: CO - E - LHO.",
                    itens: [
                        { texto: "CO", img: "img/coelho.jpg" },
                        { texto: "E", img: "img/coelho.jpg" },
                        { texto: "LHO", img: "img/coelho.jpg" }
                    ],
                    correta: "CO | E | LHO"
                },
                {
                    id: 308,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: { tipo: "50-50" },
                    itens: [
                        { texto: "GA", img: "img/galinha.jpg" },
                        { texto: "LI", img: "img/galinha.jpg" },
                        { texto: "NHA", img: "img/galinha.jpg" }
                    ],
                    correta: "GA | LI | NHA"
                },
                {
                    id: 309,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Guardamos lá os lápis e livros: MO - CHI - LA.",
                    itens: [
                        { texto: "MO", img: "img/mochila.jpg" },
                        { texto: "CHI", img: "img/mochila.jpg" },
                        { texto: "LA", img: "img/mochila.jpg" }
                    ],
                    correta: "MO | CHI | LA"
                },
                {
                    id: 310,
                    tipo: "ordenar",
                    pergunta: "Ordena as sílabas para formar o nome da imagem.",
                    audio: "audios/nivel_3_palavra.mp3",
					dica: "Brilha no céu durante o dia: SOL.",
                    itens: [
                        { texto: "A", img: "img/abelha.jpg" },
                        { texto: "BE", img: "img/abelha.jpg" },
                        { texto: "LHA", img: "img/abelha.jpg" }
                    ],
                    correta: "A | BE | LHA"
                },
                {
                    id: 311,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "A frase começa por letra maiúscula e acaba com ponto final.",
                    itens: [
                        { texto: "O gato", img: "img/gato.jpg" },
                        { texto: "bebe", img: "img/gato.jpg" },
                        { texto: "leite.", img: "img/gato.jpg" }
                    ],
                    correta: "O gato | bebe | leite."
                },
                {
                    id: 312,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "Procura a palavra com letra maiúscula para começar.",
                    itens: [
                        { texto: "O pato", img: "img/pato.jpg" },
                        { texto: "nada", img: "img/pato.jpg" },
                        { texto: "no lago.", img: "img/pato.jpg" }
                    ],
                    correta: "O pato | nada | no lago."
                },
                {
                    id: 313,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: { tipo: "50-50" },
                    itens: [
                        { texto: "A menina", img: "img/livro.jpg" },
                        { texto: "lê", img: "img/livro.jpg" },
                        { texto: "o livro.", img: "img/livro.jpg" }
                    ],
                    correta: "A menina | lê | o livro."
                },
                {
                    id: 314,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "O ponto final fica sempre na última palavra.",
                    itens: [
                        { texto: "O sol", img: "img/sol.jpg" },
                        { texto: "brilha", img: "img/sol.jpg" },
                        { texto: "no céu.", img: "img/sol.jpg" }
                    ],
                    correta: "O sol | brilha | no céu."
                },
                {
                    id: 315,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "Começa por «O coelho».",
                    itens: [
                        { texto: "O coelho", img: "img/coelho.jpg" },
                        { texto: "come", img: "img/coelho.jpg" },
                        { texto: "cenoura.", img: "img/coelho.jpg" }
                    ],
                    correta: "O coelho | come | cenoura."
                },
                {
                    id: 316,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "Começa pela palavra com letra maiúscula.",
                    itens: [
                        { texto: "O peixe", img: "img/peixe.jpg" },
                        { texto: "vive", img: "img/peixe.jpg" },
                        { texto: "no mar.", img: "img/peixe.jpg" }
                    ],
                    correta: "O peixe | vive | no mar."
                },
                {
                    id: 317,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: { tipo: "50-50" },
                    itens: [
                        { texto: "A abelha", img: "img/abelha.jpg" },
                        { texto: "faz", img: "img/abelha.jpg" },
                        { texto: "mel.", img: "img/abelha.jpg" }
                    ],
                    correta: "A abelha | faz | mel."
                },
                {
                    id: 318,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "O ponto final indica o fim da frase.",
                    itens: [
                        { texto: "O carro", img: "img/carro.jpg" },
                        { texto: "anda", img: "img/carro.jpg" },
                        { texto: "na estrada.", img: "img/carro.jpg" }
                    ],
                    correta: "O carro | anda | na estrada."
                },
                {
                    id: 319,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "Começa por «O pássaro».",
                    itens: [
                        { texto: "O pássaro", img: "img/passaro.jpg" },
                        { texto: "voa", img: "img/passaro.jpg" },
                        { texto: "alto.", img: "img/passaro.jpg" }
                    ],
                    correta: "O pássaro | voa | alto."
                },
                {
                    id: 320,
                    tipo: "ordenar",
                    pergunta: "Ordena as palavras para formar uma frase correta.",
                    audio: "audios/nivel_3_frase.mp3",
					dica: "A frase começa por «A vaca».",
                    itens: [
                        { texto: "A vaca", img: "img/vaca.jpg" },
                        { texto: "dá", img: "img/vaca.jpg" },
                        { texto: "leite.", img: "img/vaca.jpg" }
                    ],
                    correta: "A vaca | dá | leite."
                }
            ]
        },

        /* =========================================================
           NÍVEL 4: DESAFIO DA FÁBRICA (EQUILIBRADO PELOS 3 TEMAS)
           ========================================================= */
        {
            id: 4,
            titulo: "Desafio da Fábrica",
            subtitulo: "Missão mista de leitura e escrita",
            icone: "img/nivel4_desafio.svg",
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: []
        }
    ]
};

// Cria 6 rondas equilibradas de 10 questões (60 no total = 20 de cada nível)
// Permite jogar 6 vezes seguidas com questões diferentes e equilíbrio temático!
(function prepararNivelEquilibrado() {
    const baralhar = (lista) => [...lista].sort(() => Math.random() - 0.5);

    const n1 = baralhar(CONFIG_JOGO.niveis[0].perguntas);
    const n2 = baralhar(CONFIG_JOGO.niveis[1].perguntas);
    const n3 = baralhar(CONFIG_JOGO.niveis[2].perguntas);

    // Distribuição por ronda: 2 rondas (4+3+3), 2 rondas (3+4+3) e 2 rondas (3+3+4) = 20 de cada nível
    const distribuicaoRondas = [
        [4, 3, 3],
        [3, 4, 3],
        [3, 3, 4],
        [4, 3, 3],
        [3, 4, 3],
        [3, 3, 4]
    ];

    let idx1 = 0, idx2 = 0, idx3 = 0;
    const poolEquilibrado = [];

    distribuicaoRondas.forEach(([q1, q2, q3]) => {
        poolEquilibrado.push(
            ...n1.slice(idx1, idx1 + q1),
            ...n2.slice(idx2, idx2 + q2),
            ...n3.slice(idx3, idx3 + q3)
        );
        idx1 += q1;
        idx2 += q2;
        idx3 += q3;
    });

    CONFIG_JOGO.niveis[3].perguntas = poolEquilibrado;
})();