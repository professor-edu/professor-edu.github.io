const CONFIG_JOGO = {
    id: "portugues-1-oficina-do-r",
    titulo: "Oficina do R",
    subtituloMenu: "Descobre os sons do R e completa as palavras com o amigo Castor!",
    cooldownDica: 3,
    niveis: [
        /* =========================================================
           NÍVEL 1: R INICIAL, R BRANDO E RR — LER E DESCOBRIR (25 QUESTÕES)
           Tipos: "opcoes-imagem" (9), "padrao" (8), "dupla-opcao" (8)
           ========================================================= */
        {
            id: 1,
            titulo: "R ou RR - Ler e Descobrir",
            subtitulo: "Lê a palavra e identifica a imagem certa",
            icone: "img/nivel1_ler.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                // --- TIPO 1: OPÇÕES-IMAGEM (9 questões) ---
                {
                    id: 101,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>RATO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/rato.png", alt: "rato", valor: "rato" },
                        { img: "./img/rede.png", alt: "rede", valor: "rede" },
                        { img: "./img/roda.png", alt: "roda", valor: "roda" }
                    ],
                    correta: "rato"
                },
                {
                    id: 102,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>REMO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/remo.png", alt: "remo", valor: "remo" },
                        { img: "./img/rio.png", alt: "rio", valor: "rio" },
                        { img: "./img/rei.png", alt: "rei", valor: "rei" }
                    ],
                    correta: "remo"
                },
                {
                    id: 103,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>RUA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/rua.png", alt: "rua", valor: "rua" },
                        { img: "./img/roda.png", alt: "roda", valor: "roda" },
                        { img: "./img/torre.png", alt: "torre", valor: "torre" }
                    ],
                    correta: "rua"
                },
                {
                    id: 104,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>AMORA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/amora.png", alt: "amora", valor: "amora" },
                        { img: "./img/pera.png", alt: "pera", valor: "pera" },
                        { img: "./img/torrada.png", alt: "torrada", valor: "torrada" }
                    ],
                    correta: "amora"
                },
                {
                    id: 105,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>ARARA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/arara.png", alt: "arara", valor: "arara" },
                        { img: "./img/touro.png", alt: "touro", valor: "touro" },
                        { img: "./img/rato.png", alt: "rato", valor: "rato" }
                    ],
                    correta: "arara"
                },
                {
                    id: 106,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TIARA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/tiara.png", alt: "tiara", valor: "tiara" },
                        { img: "./img/vara.png", alt: "vara", valor: "vara" },
                        { img: "./img/ouro.png", alt: "ouro", valor: "ouro" }
                    ],
                    correta: "tiara"
                },
                {
                    id: 107,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TOURO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/touro.png", alt: "touro", valor: "touro" },
                        { img: "./img/rato.png", alt: "rato", valor: "rato" },
                        { img: "./img/arara.png", alt: "arara", valor: "arara" }
                    ],
                    correta: "touro"
                },
                {
                    id: 108,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TORRE</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/torre.png", alt: "torre", valor: "torre" },
                        { img: "./img/muro.png", alt: "muro", valor: "muro" },
                        { img: "./img/terra.png", alt: "terra", valor: "terra" }
                    ],
                    correta: "torre"
                },
                {
                    id: 109,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>MARRETA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/marreta.png", alt: "marreta", valor: "marreta" },
                        { img: "./img/torrada.png", alt: "torrada", valor: "torrada" },
                        { img: "./img/vara.png", alt: "vara", valor: "vara" }
                    ],
                    correta: "marreta"
                },

                // --- TIPO 2: PADRÃO (8 questões) ---
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/rei.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["rei", "lei", "tei"],
                    correta: "rei"
                },
                {
                    id: 111,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/roda.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["roda", "loda", "rroda"],
                    correta: "roda"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/radio.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["rádio", "ládio", "tádio"],
                    correta: "rádio"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/muro.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["muro", "murro", "mulo"],
                    correta: "muro"
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/amarelo.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["amarelo", "amarrelo", "amalelo"],
                    correta: "amarelo"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/ouro.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ouro", "ourro", "oulo"],
                    correta: "ouro"
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/opera.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ópera", "óperra", "ópela"],
                    correta: "ópera"
                },
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/torrada.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["torrada", "torada", "tolada"],
                    correta: "torrada"
                },

                // --- TIPO 3: DUPLA-OPÇÃO (8 questões) ---
                {
                    id: 118,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>REDE</span>",
                    imagemPergunta: "./img/rede.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 119,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>RUA</span>",
                    imagemPergunta: "./img/rio.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 120,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>REI</span>",
                    imagemPergunta: "./img/ra.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 121,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PERA</span>",
                    imagemPergunta: "./img/pera.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 122,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PIRATA</span>",
                    imagemPergunta: "./img/pirata.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 123,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>REMO</span>",
                    imagemPergunta: "./img/vara.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 124,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>MARÉ</span>",
                    imagemPergunta: "./img/mare.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 125,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>TERRA</span>",
                    imagemPergunta: "./img/terra.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                }
            ]
        },

        /* =========================================================
           NÍVEL 2: R INICIAL, R BRANDO E RR — COMPLETA A PALAVRA (25 QUESTÕES)
           Tipo: "lacuna" (25)
           ========================================================= */
        {
            id: 2,
            titulo: "R ou RR - Completa a Palavra",
            subtitulo: "Completa com R ou RR na palavra",
            icone: "img/nivel2_completar.svg",
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ATO",
                    imagemPergunta: "./img/rato.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 202,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___EDE",
                    imagemPergunta: "./img/rede.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 203,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___EI",
                    imagemPergunta: "./img/rei.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 204,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___EMO",
                    imagemPergunta: "./img/remo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___IO",
                    imagemPergunta: "./img/rio.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 206,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ODA",
                    imagemPergunta: "./img/roda.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 207,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___UA",
                    imagemPergunta: "./img/rua.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 208,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___Ã",
                    imagemPergunta: "./img/ra.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 209,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ÁDIO",
                    imagemPergunta: "./img/radio.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 210,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n AMO___A",
                    imagemPergunta: "./img/amora.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 211,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PE___A",
                    imagemPergunta: "./img/pera.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 212,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MU___O",
                    imagemPergunta: "./img/muro.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 213,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ARA___A",
                    imagemPergunta: "./img/arara.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 214,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PI___ATA",
                    imagemPergunta: "./img/pirata.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n AMA___ELO",
                    imagemPergunta: "./img/amarelo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 216,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TIA___A",
                    imagemPergunta: "./img/tiara.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VA___A",
                    imagemPergunta: "./img/vara.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 218,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n OU___O",
                    imagemPergunta: "./img/ouro.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 219,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TOU___O",
                    imagemPergunta: "./img/touro.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 220,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MA___É",
                    imagemPergunta: "./img/mare.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 221,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ÓPE___A",
                    imagemPergunta: "./img/opera.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "R"
                },
                {
                    id: 222,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TO___E",
                    imagemPergunta: "./img/torre.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "RR"
                },
                {
                    id: 223,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TE___A",
                    imagemPergunta: "./img/terra.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "RR"
                },
                {
                    id: 224,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TO___ADA",
                    imagemPergunta: "./img/torrada.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "RR"
                },
                {
                    id: 225,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MA___ETA",
                    imagemPergunta: "./img/marreta.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["R", "RR"],
                    correta: "RR"
                }
            ]
        },

        /* =========================================================
           NÍVEL 3: AR, ER, IR, OR, UR — LER E DESCOBRIR (25 QUESTÕES)
           Tipos: "opcoes-imagem" (9), "padrao" (8), "dupla-opcao" (8)
           ========================================================= */
        {
            id: 3,
            titulo: "AR, ER, IR, OR, UR - Ler",
            subtitulo: "Lê a palavra e identifica a imagem certa",
            icone: "img/nivel3_ler.svg",
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: [
                // --- TIPO 1: OPÇÕES-IMAGEM (9 questões) ---
                {
                    id: 301,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>MAR</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/mar.png", alt: "mar", valor: "mar" },
                        { img: "./img/arvore.png", alt: "árvore", valor: "arvore" },
                        { img: "./img/urna.png", alt: "urna", valor: "urna" }
                    ],
                    correta: "mar"
                },
                {
                    id: 302,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PARDAL</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pardal.png", alt: "pardal", valor: "pardal" },
                        { img: "./img/verme.png", alt: "verme", valor: "verme" },
                        { img: "./img/erva.png", alt: "erva", valor: "erva" }
                    ],
                    correta: "pardal"
                },
                {
                    id: 303,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>LER</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/ler.png", alt: "ler", valor: "ler" },
                        { img: "./img/ver.png", alt: "ver", valor: "ver" },
                        { img: "./img/rir.png", alt: "rir", valor: "rir" }
                    ],
                    correta: "ler"
                },
                {
                    id: 304,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>VERDE</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/verde.png", alt: "verde", valor: "verde" },
                        { img: "./img/erva.png", alt: "erva", valor: "erva" },
                        { img: "./img/arvore.png", alt: "árvore", valor: "arvore" }
                    ],
                    correta: "verde"
                },
                {
                    id: 305,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>ERVA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/erva.png", alt: "erva", valor: "erva" },
                        { img: "./img/arvore.png", alt: "árvore", valor: "arvore" },
                        { img: "./img/verde.png", alt: "verde", valor: "verde" }
                    ],
                    correta: "erva"
                },
                {
                    id: 306,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>DORMIR</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/dormir.png", alt: "dormir", valor: "dormir" },
                        { img: "./img/rir.png", alt: "rir", valor: "rir" },
                        { img: "./img/nadar.png", alt: "nadar", valor: "nadar" }
                    ],
                    correta: "dormir"
                },
                {
                    id: 307,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>URNA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/urna.png", alt: "urna", valor: "urna" },
                        { img: "./img/turma.png", alt: "turma", valor: "turma" },
                        { img: "./img/amor.png", alt: "amor", valor: "amor" }
                    ],
                    correta: "urna"
                },
                {
                    id: 308,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>NADAR</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/nadar.png", alt: "nadar", valor: "nadar" },
                        { img: "./img/lavar.png", alt: "lavar", valor: "lavar" },
                        { img: "./img/dormir.png", alt: "dormir", valor: "dormir" }
                    ],
                    correta: "nadar"
                },
                {
                    id: 309,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>AMOR</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/amor.png", alt: "amor", valor: "amor" },
                        { img: "./img/irmao.png", alt: "irmão", valor: "irmao" },
                        { img: "./img/irma.png", alt: "irmã", valor: "irma" }
                    ],
                    correta: "amor"
                },

                // --- TIPO 2: PADRÃO (8 questões) ---
                {
                    id: 310,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/martelo.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["martelo", "matelo", "maltelo"],
                    correta: "martelo"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/lavar.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["lavar", "lava", "laval"],
                    correta: "lavar"
                },
                {
                    id: 312,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/perna.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["perna", "pena", "pelna"],
                    correta: "perna"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/verme.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["verme", "veme", "velme"],
                    correta: "verme"
                },
                {
                    id: 314,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/rir.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["rir", "rio", "ril"],
                    correta: "rir"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/motor.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["motor", "moto", "motol"],
                    correta: "motor"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/torneira.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["torneira", "toneira", "tolneira"],
                    correta: "torneira"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/irma.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["irmã", "imã", "ilmã"],
                    correta: "irmã"
                },

                // --- TIPO 3: DUPLA-OPÇÃO (8 questões) ---
                {
                    id: 318,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>ÁRVORE</span>",
                    imagemPergunta: "./img/arvore.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 319,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>TARDE</span>",
                    imagemPergunta: "./img/tarde.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 320,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>DORMIR</span>",
                    imagemPergunta: "./img/ver.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 321,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PERTO</span>",
                    imagemPergunta: "./img/perto.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 322,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VARRER</span>",
                    imagemPergunta: "./img/varrer.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 323,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PERTO</span>",
                    imagemPergunta: "./img/porta.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 324,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>URNA</span>",
                    imagemPergunta: "./img/turma.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 325,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>IRMÃO</span>",
                    imagemPergunta: "./img/irmao.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                }
            ]
        },

        /* =========================================================
           NÍVEL 4: AR, ER, IR, OR, UR - COMPLETA A PALAVRA (25 QUESTÕES)
           Tipo: "lacuna" (25)
           ========================================================= */
        {
            id: 4,
            titulo: "AR, ER, IR, OR, UR - Completar",
            subtitulo: "Completa com ar, er, ir, or ou ur",
            icone: "img/nivel4_completar.svg",
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n M___",
                    imagemPergunta: "./img/mar.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "OR", "UR"],
                    correta: "AR"
                },
                {
                    id: 402,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___VORE",
                    imagemPergunta: "./img/arvore.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ÁR", "ÉR", "ÓR"],
                    correta: "ÁR"
                },
                {
                    id: 403,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n M___TELO",
                    imagemPergunta: "./img/martelo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "ER", "OR"],
                    correta: "AR"
                },
                {
                    id: 404,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___DAL",
                    imagemPergunta: "./img/pardal.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "ER", "IR"],
                    correta: "AR"
                },
                {
                    id: 405,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n T___DE",
                    imagemPergunta: "./img/tarde.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "ER", "OR"],
                    correta: "AR"
                },
                {
                    id: 406,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LAV___",
                    imagemPergunta: "./img/lavar.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "ER", "IR"],
                    correta: "AR"
                },
                {
                    id: 407,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n L___",
                    imagemPergunta: "./img/ler.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "IR"],
                    correta: "ER"
                },
                {
                    id: 408,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n V___",
                    imagemPergunta: "./img/ver.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "OR"],
                    correta: "ER"
                },
                {
                    id: 409,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___NA",
                    imagemPergunta: "./img/perna.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "OR"],
                    correta: "ER"
                },
                {
                    id: 410,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n V___DE",
                    imagemPergunta: "./img/verde.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "UR"],
                    correta: "ER"
                },
                {
                    id: 411,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___TO",
                    imagemPergunta: "./img/perto.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "OR", "AR"],
                    correta: "ER"
                },
                {
                    id: 412,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n V___ME",
                    imagemPergunta: "./img/verme.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "IR", "OR"],
                    correta: "ER"
                },
                {
                    id: 413,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___VA",
                    imagemPergunta: "./img/erva.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "UR"],
                    correta: "ER"
                },
                {
                    id: 414,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VARR___",
                    imagemPergunta: "./img/varrer.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ER", "AR", "IR"],
                    correta: "ER"
                },
                {
                    id: 415,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n R___",
                    imagemPergunta: "./img/rir.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["IR", "ER", "AR"],
                    correta: "IR"
                },
                {
                    id: 416,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DORM___",
                    imagemPergunta: "./img/dormir.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["IR", "ER", "AR"],
                    correta: "IR"
                },
                {
                    id: 417,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___TA",
                    imagemPergunta: "./img/porta.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["OR", "AR", "ER"],
                    correta: "OR"
                },
                {
                    id: 418,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MOT___",
                    imagemPergunta: "./img/motor.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["OR", "AR", "ER"],
                    correta: "OR"
                },
                {
                    id: 419,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___NA",
                    imagemPergunta: "./img/urna.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["UR", "OR", "AR"],
                    correta: "UR"
                },
                {
                    id: 420,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n T___MA",
                    imagemPergunta: "./img/turma.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["UR", "OR", "AR"],
                    correta: "UR"
                },
                {
                    id: 421,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n T___NEIRA",
                    imagemPergunta: "./img/torneira.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["OR", "AR", "UR"],
                    correta: "OR"
                },
                {
                    id: 422,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NAD___",
                    imagemPergunta: "./img/nadar.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AR", "ER", "IR"],
                    correta: "AR"
                },
                {
                    id: 423,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___MÃO",
                    imagemPergunta: "./img/irmao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["IR", "ER", "AR"],
                    correta: "IR"
                },
                {
                    id: 424,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___MÃ",
                    imagemPergunta: "./img/irma.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["IR", "ER", "UR"],
                    correta: "IR"
                },
                {
                    id: 425,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n AM___",
                    imagemPergunta: "./img/amor.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["OR", "AR", "ER"],
                    correta: "OR"
                }
            ]
        }
    ]
};