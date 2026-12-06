const CONFIG_JOGO = {
    id: "portugues-1-oficina-primeiras-palavras",
    titulo: "Primeiras Palavras",
    subtituloMenu: "Lê e completa as tuas primeiras palavras com o Castor Construtor!",
    cooldownDica: 3,
    niveis: [
        /* =========================================================
           NÍVEL 1: LER E DESCOBRIR (82 QUESTÕES)
           Tipos: "opcoes-imagem" (28), "padrao" (27), "dupla-opcao" (27)
           ========================================================= */
        {
            id: 1,
            titulo: "Ler e Descobrir",
            subtitulo: "Lê a palavra e identifica a imagem certa",
            icone: "img/nivel1_ler.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                // --- TIPO 1: OPÇÕES-IMAGEM (28 questões) ---
                {
                    id: 101,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PÃO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pao.png", alt: "pão", valor: "pão" },
                        { img: "./img/pau.png", alt: "pau", valor: "pau" },
                        { img: "./img/pai.png", alt: "pai", valor: "pai" }
                    ],
                    correta: "pão"
                },
                {
                    id: 102,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PAU</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pau.png", alt: "pau", valor: "pau" },
                        { img: "./img/pa.png", alt: "pá", valor: "pá" },
                        { img: "./img/pe.png", alt: "pé", valor: "pé" }
                    ],
                    correta: "pau"
                },
                {
                    id: 103,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PAI</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pai.png", alt: "pai", valor: "pai" },
                        { img: "./img/mae.png", alt: "mãe", valor: "mãe" },
                        { img: "./img/avo_m.png", alt: "avô", valor: "avô" }
                    ],
                    correta: "pai"
                },
                {
                    id: 104,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PIU-PIU</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/piu-piu.png", alt: "piu-piu", valor: "piu-piu" },
                        { img: "./img/pato.png", alt: "pato", valor: "pato" },
                        { img: "./img/ave.png", alt: "ave", valor: "ave" }
                    ],
                    correta: "piu-piu"
                },
                {
                    id: 105,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PÁ</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pa.png", alt: "pá", valor: "pá" },
                        { img: "./img/pe.png", alt: "pé", valor: "pé" },
                        { img: "./img/pia.png", alt: "pia", valor: "pia" }
                    ],
                    correta: "pá"
                },
                {
                    id: 106,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PÉ</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pe.png", alt: "pé", valor: "pé" },
                        { img: "./img/dedo.png", alt: "dedo", valor: "dedo" },
                        { img: "./img/luva.png", alt: "luva", valor: "luva" }
                    ],
                    correta: "pé"
                },
                {
                    id: 107,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PIÃO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/piao.png", alt: "pião", valor: "pião" },
                        { img: "./img/pao.png", alt: "pão", valor: "pão" },
                        { img: "./img/pipa.png", alt: "pipa", valor: "pipa" }
                    ],
                    correta: "pião"
                },
                {
                    id: 108,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PAPAIA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/papaia.png", alt: "papaia", valor: "papaia" },
                        { img: "./img/melao.png", alt: "melão", valor: "melão" },
                        { img: "./img/limao.png", alt: "limão", valor: "limão" }
                    ],
                    correta: "papaia"
                },
                {
                    id: 109,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PIA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pia.png", alt: "pia", valor: "pia" },
                        { img: "./img/tia.png", alt: "tia", valor: "tia" },
                        { img: "./img/dia.png", alt: "dia", valor: "dia" }
                    ],
                    correta: "pia"
                },
                {
                    id: 110,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PIPA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pipa.png", alt: "pipa", valor: "pipa" },
                        { img: "./img/mapa.png", alt: "mapa", valor: "mapa" },
                        { img: "./img/lupa.png", alt: "lupa", valor: "lupa" }
                    ],
                    correta: "pipa"
                },
                {
                    id: 111,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>POPÓ</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/popo.png", alt: "popó", valor: "popó" },
                        { img: "./img/aviao.png", alt: "avião", valor: "avião" },
                        { img: "./img/navio.png", alt: "navio", valor: "navio" }
                    ],
                    correta: "popó"
                },
                {
                    id: 112,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>APITO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/apito.png", alt: "apito", valor: "apito" },
                        { img: "./img/palito.png", alt: "palito", valor: "palito" },
                        { img: "./img/piloto.png", alt: "piloto", valor: "piloto" }
                    ],
                    correta: "apito"
                },
                {
                    id: 113,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>OITO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/oito.png", alt: "oito", valor: "oito" },
                        { img: "./img/nove.png", alt: "nove", valor: "nove" },
                        { img: "./img/dado.png", alt: "dado", valor: "dado" }
                    ],
                    correta: "oito"
                },
                {
                    id: 114,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PATA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pata.png", alt: "pata", valor: "pata" },
                        { img: "./img/pato.png", alt: "pato", valor: "pato" },
                        { img: "./img/lata.png", alt: "lata", valor: "lata" }
                    ],
                    correta: "pata"
                },
                {
                    id: 115,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PATETA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pateta.png", alt: "pateta", valor: "pateta" },
                        { img: "./img/paleta.png", alt: "paleta", valor: "paleta" },
                        { img: "./img/tapete.png", alt: "tapete", valor: "tapete" }
                    ],
                    correta: "pateta"
                },
                {
                    id: 116,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PATO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pato.png", alt: "pato", valor: "pato" },
                        { img: "./img/tatu.png", alt: "tatu", valor: "tatu" },
                        { img: "./img/pavao.png", alt: "pavão", valor: "pavão" }
                    ],
                    correta: "pato"
                },
                {
                    id: 117,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>POTE</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/pote.png", alt: "pote", valor: "pote" },
                        { img: "./img/lata.png", alt: "lata", valor: "lata" },
                        { img: "./img/mola.png", alt: "mola", valor: "mola" }
                    ],
                    correta: "pote"
                },
                {
                    id: 118,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TAPETE</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/tapete.png", alt: "tapete", valor: "tapete" },
                        { img: "./img/teia.png", alt: "teia", valor: "teia" },
                        { img: "./img/vela.png", alt: "vela", valor: "vela" }
                    ],
                    correta: "tapete"
                },
                {
                    id: 119,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TATU</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/tatu.png", alt: "tatu", valor: "tatu" },
                        { img: "./img/veado.png", alt: "veado", valor: "veado" },
                        { img: "./img/leao.png", alt: "leão", valor: "leão" }
                    ],
                    correta: "tatu"
                },
                {
                    id: 120,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TEIA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/teia.png", alt: "teia", valor: "teia" },
                        { img: "./img/ideia.png", alt: "ideia", valor: "ideia" },
                        { img: "./img/veu.png", alt: "véu", valor: "véu" }
                    ],
                    correta: "teia"
                },
                {
                    id: 121,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>TIA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/tia.png", alt: "tia", valor: "tia" },
                        { img: "./img/avo_f.png", alt: "avó", valor: "avó" },
                        { img: "./img/mae.png", alt: "mãe", valor: "mãe" }
                    ],
                    correta: "tia"
                },
                {
                    id: 122,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>LEITÃO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/leitao.png", alt: "leitão", valor: "leitão" },
                        { img: "./img/leao.png", alt: "leão", valor: "leão" },
                        { img: "./img/vitelo.png", alt: "vitelo", valor: "vitelo" }
                    ],
                    correta: "leitão"
                },
                {
                    id: 123,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>LATA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/lata.png", alt: "lata", valor: "lata" },
                        { img: "./img/data.png", alt: "data", valor: "data" },
                        { img: "./img/nota.png", alt: "nota", valor: "nota" }
                    ],
                    correta: "lata"
                },
                {
                    id: 124,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>PAPOILA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/papoila.png", alt: "papoila", valor: "papoila" },
                        { img: "./img/tulipa.png", alt: "tulipa", valor: "tulipa" },
                        { img: "./img/tomate.png", alt: "tomate", valor: "tomate" }
                    ],
                    correta: "papoila"
                },
                {
                    id: 173,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>LIMÃO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/limao.png", alt: "limão", valor: "limão" },
                        { img: "./img/melao.png", alt: "melão", valor: "melão" },
                        { img: "./img/tomate.png", alt: "tomate", valor: "tomate" }
                    ],
                    correta: "limão"
                },
                {
                    id: 174,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>MAPA</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/mapa.png", alt: "mapa", valor: "mapa" },
                        { img: "./img/pipa.png", alt: "pipa", valor: "pipa" },
                        { img: "./img/vila.png", alt: "vila", valor: "vila" }
                    ],
                    correta: "mapa"
                },
                {
                    id: 175,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>MELÃO</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/melao.png", alt: "melão", valor: "melão" },
                        { img: "./img/limao.png", alt: "limão", valor: "limão" },
                        { img: "./img/papaia.png", alt: "papaia", valor: "papaia" }
                    ],
                    correta: "melão"
                },
                {
                    id: 176,
                    tipo: "opcoes-imagem",
                    mostrarLegenda: false,
                    pergunta: "Lê a palavra e toca na imagem correta.\n <span class='destaque-amarelo'>MÃE</span>",
                    audio: "audios/nivel_1_imagem.mp3",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "./img/mae.png", alt: "mãe", valor: "mãe" },
                        { img: "./img/pai.png", alt: "pai", valor: "pai" },
                        { img: "./img/avo_f.png", alt: "avó", valor: "avó" }
                    ],
                    correta: "mãe"
                },

                // --- TIPO 2: PADRÃO (27 questões) ---
                {
                    id: 125,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/leite.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["leite", "leitão", "noite"],
                    correta: "leite"
                },
                {
                    id: 126,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/palito.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["palito", "piloto", "paleta"],
                    correta: "palito"
                },
                {
                    id: 127,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/piloto.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["piloto", "palito", "apito"],
                    correta: "piloto"
                },
                {
                    id: 128,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/lula.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["lula", "lupa", "luva"],
                    correta: "lula"
                },
                {
                    id: 129,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/lupa.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["lupa", "lula", "luva"],
                    correta: "lupa"
                },
                {
                    id: 130,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/tulipa.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["tulipa", "papoila", "paleta"],
                    correta: "tulipa"
                },
                {
                    id: 131,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/paleta.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["paleta", "pateta", "muleta"],
                    correta: "paleta"
                },
                {
                    id: 132,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/leao.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["leão", "leoa", "limão"],
                    correta: "leão"
                },
                {
                    id: 133,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/leoa.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["leoa", "leão", "ave"],
                    correta: "leoa"
                },
                {
                    id: 134,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/dado.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["dado", "dedo", "data"],
                    correta: "dado"
                },
                {
                    id: 135,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/data.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["data", "lata", "pata"],
                    correta: "data"
                },
                {
                    id: 136,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/ditado.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ditado", "metade", "dedal"],
                    correta: "ditado"
                },
                {
                    id: 137,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/dedo.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["dedo", "dado", "dedal"],
                    correta: "dedo"
                },
                {
                    id: 138,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/dia.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["dia", "tia", "pia"],
                    correta: "dia"
                },
                {
                    id: 139,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/ideia.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ideia", "teia", "dia"],
                    correta: "ideia"
                },
                {
                    id: 140,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/dedal.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["dedal", "pedal", "dedo"],
                    correta: "dedal"
                },
                {
                    id: 141,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/pedal.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["pedal", "dedal", "pato"],
                    correta: "pedal"
                },
                {
                    id: 142,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/vela.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["vela", "vila", "mola"],
                    correta: "vela"
                },
                {
                    id: 143,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/viola.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["viola", "violino", "vela"],
                    correta: "viola"
                },
                {
                    id: 144,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/pavao.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["pavão", "avião", "melão"],
                    correta: "pavão"
                },
                {
                    id: 145,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/ave.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ave", "ovo", "uva"],
                    correta: "ave"
                },
                {
                    id: 146,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/ovo.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["ovo", "ave", "avô"],
                    correta: "ovo"
                },
                {
                    id: 147,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/luva.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["luva", "lupa", "lula"],
                    correta: "luva"
                },
                {
                    id: 148,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/veado.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["veado", "vitelo", "dado"],
                    correta: "veado"
                },
                {
                    id: 177,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/metade.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["metade", "ditado", "tomate"],
                    correta: "metade"
                },
                {
                    id: 178,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/mola.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["mola", "vela", "vila"],
                    correta: "mola"
                },
                {
                    id: 179,
                    tipo: "padrao",
                    pergunta: "Observa a imagem e escolhe a palavra escrita corretamente.",
                    imagemPergunta: "./img/muleta.png",
                    audio: "audios/nivel_1_padrao.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["muleta", "paleta", "pateta"],
                    correta: "muleta"
                },

                // --- TIPO 3: DUPLA-OPÇÃO (27 questões) ---
                {
                    id: 149,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VITELO</span>",
                    imagemPergunta: "./img/vitelo.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 150,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PAVÃO</span>",
                    imagemPergunta: "./img/aviao.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 151,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>AVÓ</span>",
                    imagemPergunta: "./img/avo_f.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 152,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>AVÔ</span>",
                    imagemPergunta: "./img/avo_m.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 153,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>OVO</span>",
                    imagemPergunta: "./img/uva.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 154,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VÉU</span>",
                    imagemPergunta: "./img/veu.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 155,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VOTO</span>",
                    imagemPergunta: "./img/voto.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 156,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VELA</span>",
                    imagemPergunta: "./img/vida.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 157,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NEVE</span>",
                    imagemPergunta: "./img/neve.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 158,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>OITO</span>",
                    imagemPergunta: "./img/nove.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 159,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>DOMINÓ</span>",
                    imagemPergunta: "./img/domino.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 160,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PIANO</span>",
                    imagemPergunta: "./img/piano.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 161,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>AVIÃO</span>",
                    imagemPergunta: "./img/navio.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 162,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NOTA</span>",
                    imagemPergunta: "./img/nota.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 163,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>DIA</span>",
                    imagemPergunta: "./img/noite.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 164,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NOIVA</span>",
                    imagemPergunta: "./img/noiva.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 165,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NETO</span>",
                    imagemPergunta: "./img/neto.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 166,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>MENINA</span>",
                    imagemPergunta: "./img/menino.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 167,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>VIOLINO</span>",
                    imagemPergunta: "./img/violino.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 168,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NÓ</span>",
                    imagemPergunta: "./img/no.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 169,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PENA</span>",
                    imagemPergunta: "./img/pena.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 170,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>PAPAIA</span>",
                    imagemPergunta: "./img/pepino.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 171,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>MENINA</span>",
                    imagemPergunta: "./img/menina.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 172,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>NOVELO</span>",
                    imagemPergunta: "./img/novelo.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 180,
                    tipo: "dupla-opcao",
                    pergunta: "A palavra escrita por baixo corresponde à imagem?\n <span class='destaque-amarelo'>POMADA</span>",
                    imagemPergunta: "./img/pomada.png",
                    audio: "audios/nivel_1_dupla.mp3",
                    dica: { tipo: "highlight" },
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                }
            ]
        },

        /* =========================================================
           NÍVEL 2: COMPLETA A PALAVRA (82 QUESTÕES — TIPO "lacuna")
           ========================================================= */
        {
            id: 2,
            titulo: "Completa a Palavra",
            subtitulo: "Escolhe as letras ou sílaba que faltam",
            icone: "img/nivel2_completar.svg",
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ÃO",
                    imagemPergunta: "./img/pao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["P", "M", "V"],
                    correta: "P"
                },
                {
                    id: 202,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___",
                    imagemPergunta: "./img/pau.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AU", "AI", "OI"],
                    correta: "AU"
                },
                {
                    id: 203,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n P___",
                    imagemPergunta: "./img/pai.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["AI", "AU", "ÃE"],
                    correta: "AI"
                },
                {
                    id: 204,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PIU-___",
                    imagemPergunta: "./img/piu-piu.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PIU", "PAU", "PAI"],
                    correta: "PIU"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___Á",
                    imagemPergunta: "./img/pa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["P", "T", "L"],
                    correta: "P"
                },
                {
                    id: 206,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___É",
                    imagemPergunta: "./img/pe.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["P", "D", "V"],
                    correta: "P"
                },
                {
                    id: 207,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ÃO",
                    imagemPergunta: "./img/piao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PI", "LE", "PA"],
                    correta: "PI"
                },
                {
                    id: 208,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___A",
                    imagemPergunta: "./img/papaia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PAI", "POU", "PIA"],
                    correta: "PAI"
                },
                {
                    id: 209,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___IA",
                    imagemPergunta: "./img/pia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["P", "T", "D"],
                    correta: "P"
                },
                {
                    id: 210,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PI___",
                    imagemPergunta: "./img/pipa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PA", "TA", "LA"],
                    correta: "PA"
                },
                {
                    id: 211,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PO___",
                    imagemPergunta: "./img/popo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PÓ", "TE", "VO"],
                    correta: "PÓ"
                },
                {
                    id: 212,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n A___TO",
                    imagemPergunta: "./img/apito.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PI", "LI", "LO"],
                    correta: "PI"
                },
                {
                    id: 213,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n OI___",
                    imagemPergunta: "./img/oito.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TO", "TA", "TE"],
                    correta: "TO"
                },
                {
                    id: 214,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___",
                    imagemPergunta: "./img/pata.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "TO", "LA"],
                    correta: "TA"
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___TA",
                    imagemPergunta: "./img/pateta.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TE", "LE", "LI"],
                    correta: "TE"
                },
                {
                    id: 216,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___",
                    imagemPergunta: "./img/pato.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TO", "TA", "NO"],
                    correta: "TO"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PO___",
                    imagemPergunta: "./img/pote.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TE", "TO", "PA"],
                    correta: "TE"
                },
                {
                    id: 218,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TA___TE",
                    imagemPergunta: "./img/tapete.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PE", "LE", "TE"],
                    correta: "PE"
                },
                {
                    id: 219,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TA___",
                    imagemPergunta: "./img/tatu.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TU", "TO", "TA"],
                    correta: "TU"
                },
                {
                    id: 220,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n T___A",
                    imagemPergunta: "./img/teia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["EI", "AI", "EU"],
                    correta: "EI"
                },
                {
                    id: 221,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___IA",
                    imagemPergunta: "./img/tia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["T", "P", "D"],
                    correta: "T"
                },
                {
                    id: 222,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LEI___",
                    imagemPergunta: "./img/leitao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TÃO", "TE", "ÃO"],
                    correta: "TÃO"
                },
                {
                    id: 223,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LA___",
                    imagemPergunta: "./img/lata.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "PA", "VA"],
                    correta: "TA"
                },
                {
                    id: 224,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___LA",
                    imagemPergunta: "./img/papoila.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["POI", "PA", "LE"],
                    correta: "POI"
                },
                {
                    id: 225,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LEI___",
                    imagemPergunta: "./img/leite.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TE", "TÃO", "TO"],
                    correta: "TE"
                },
                {
                    id: 226,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___TO",
                    imagemPergunta: "./img/palito.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LI", "LO", "LE"],
                    correta: "LI"
                },
                {
                    id: 227,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PI___TO",
                    imagemPergunta: "./img/piloto.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LO", "LI", "LA"],
                    correta: "LO"
                },
                {
                    id: 228,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LU___",
                    imagemPergunta: "./img/lula.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LA", "PA", "VA"],
                    correta: "LA"
                },
                {
                    id: 229,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LU___",
                    imagemPergunta: "./img/lupa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PA", "LA", "VA"],
                    correta: "PA"
                },
                {
                    id: 230,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TU___PA",
                    imagemPergunta: "./img/tulipa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LI", "LA", "LE"],
                    correta: "LI"
                },
                {
                    id: 231,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___TA",
                    imagemPergunta: "./img/paleta.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LE", "TE", "LI"],
                    correta: "LE"
                },
                {
                    id: 232,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ÃO",
                    imagemPergunta: "./img/leao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LE", "PI", "PA"],
                    correta: "LE"
                },
                {
                    id: 233,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LE___",
                    imagemPergunta: "./img/leoa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["OA", "ÃO", "ITE"],
                    correta: "OA"
                },
                {
                    id: 234,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DA___",
                    imagemPergunta: "./img/dado.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DO", "TA", "L"],
                    correta: "DO"
                },
                {
                    id: 235,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DA___",
                    imagemPergunta: "./img/data.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "DO", "LA"],
                    correta: "TA"
                },
                {
                    id: 236,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DI___DO",
                    imagemPergunta: "./img/ditado.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "DA", "TO"],
                    correta: "TA"
                },
                {
                    id: 237,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DE___",
                    imagemPergunta: "./img/dedo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DO", "DAL", "DA"],
                    correta: "DO"
                },
                {
                    id: 238,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___IA",
                    imagemPergunta: "./img/dia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["D", "T", "P"],
                    correta: "D"
                },
                {
                    id: 239,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n I___IA",
                    imagemPergunta: "./img/ideia.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DE", "TE", "PE"],
                    correta: "DE"
                },
                {
                    id: 240,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DE___",
                    imagemPergunta: "./img/dedal.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DAL", "DO", "TAL"],
                    correta: "DAL"
                },
                {
                    id: 241,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PE___",
                    imagemPergunta: "./img/pedal.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DAL", "NA", "DO"],
                    correta: "DAL"
                },
                {
                    id: 242,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VE___",
                    imagemPergunta: "./img/vela.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LA", "DA", "NA"],
                    correta: "LA"
                },
                {
                    id: 243,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VI___LA",
                    imagemPergunta: "./img/viola.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["O", "A", "E"],
                    correta: "O"
                },
                {
                    id: 244,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PA___",
                    imagemPergunta: "./img/pavao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VÃO", "TÃO", "ÃO"],
                    correta: "VÃO"
                },
                {
                    id: 245,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n A___",
                    imagemPergunta: "./img/ave.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VE", "VÓ", "VÔ"],
                    correta: "VE"
                },
                {
                    id: 246,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n O___",
                    imagemPergunta: "./img/ovo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VO", "VA", "VE"],
                    correta: "VO"
                },
                {
                    id: 247,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LU___",
                    imagemPergunta: "./img/luva.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VA", "PA", "LA"],
                    correta: "VA"
                },
                {
                    id: 248,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VE___DO",
                    imagemPergunta: "./img/veado.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["A", "I", "O"],
                    correta: "A"
                },
                {
                    id: 249,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VI___LO",
                    imagemPergunta: "./img/vitelo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TE", "VE", "LE"],
                    correta: "TE"
                },
                {
                    id: 250,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n A___ÃO",
                    imagemPergunta: "./img/aviao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VI", "PI", "LI"],
                    correta: "VI"
                },
                {
                    id: 251,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n A___",
                    imagemPergunta: "./img/avo_f.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VÓ", "VE", "VA"],
                    correta: "VÓ"
                },
                {
                    id: 252,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n A___",
                    imagemPergunta: "./img/avo_m.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VÔ", "VE", "VO"],
                    correta: "VÔ"
                },
                {
                    id: 253,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n U___",
                    imagemPergunta: "./img/uva.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VA", "VO", "VE"],
                    correta: "VA"
                },
                {
                    id: 254,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___ÉU",
                    imagemPergunta: "./img/veu.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["V", "P", "L"],
                    correta: "V"
                },
                {
                    id: 255,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VO___",
                    imagemPergunta: "./img/voto.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TO", "TA", "TE"],
                    correta: "TO"
                },
                {
                    id: 256,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VI___",
                    imagemPergunta: "./img/vida.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["DA", "LA", "NA"],
                    correta: "DA"
                },
                {
                    id: 257,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NE___",
                    imagemPergunta: "./img/neve.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VE", "TO", "LA"],
                    correta: "VE"
                },
                {
                    id: 258,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NO___",
                    imagemPergunta: "./img/nove.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VE", "TA", "VA"],
                    correta: "VE"
                },
                {
                    id: 259,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n DO___NÓ",
                    imagemPergunta: "./img/domino.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["MI", "NI", "PI"],
                    correta: "MI"
                },
                {
                    id: 260,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PI___NO",
                    imagemPergunta: "./img/piano.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["A", "E", "O"],
                    correta: "A"
                },
                {
                    id: 261,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NA___O",
                    imagemPergunta: "./img/navio.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VI", "PI", "LI"],
                    correta: "VI"
                },
                {
                    id: 262,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NO___",
                    imagemPergunta: "./img/nota.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "VA", "VE"],
                    correta: "TA"
                },
                {
                    id: 263,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NOI___",
                    imagemPergunta: "./img/noite.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TE", "VA", "VO"],
                    correta: "TE"
                },
                {
                    id: 264,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NOI___",
                    imagemPergunta: "./img/noiva.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VA", "TE", "TA"],
                    correta: "VA"
                },
                {
                    id: 265,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NE___",
                    imagemPergunta: "./img/neto.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TO", "VE", "LA"],
                    correta: "TO"
                },
                {
                    id: 266,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ME___NO",
                    imagemPergunta: "./img/menino.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["NI", "LI", "PI"],
                    correta: "NI"
                },
                {
                    id: 267,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n VIO___NO",
                    imagemPergunta: "./img/violino.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LI", "NI", "PI"],
                    correta: "LI"
                },
                {
                    id: 268,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ___Ó",
                    imagemPergunta: "./img/no.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["N", "P", "V"],
                    correta: "N"
                },
                {
                    id: 269,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PE___",
                    imagemPergunta: "./img/pena.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["NA", "DAL", "LA"],
                    correta: "NA"
                },
                {
                    id: 270,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PE___NO",
                    imagemPergunta: "./img/pepino.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PI", "LI", "NI"],
                    correta: "PI"
                },
                {
                    id: 271,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ME___NA",
                    imagemPergunta: "./img/menina.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["NI", "LI", "PI"],
                    correta: "NI"
                },
                {
                    id: 272,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n NO___LO",
                    imagemPergunta: "./img/novelo.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["VE", "TE", "LE"],
                    correta: "VE"
                },
                {
                    id: 273,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n LI___",
                    imagemPergunta: "./img/limao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["MÃO", "ÃO", "TÃO"],
                    correta: "MÃO"
                },
                {
                    id: 274,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MA___",
                    imagemPergunta: "./img/mapa.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["PA", "LA", "TA"],
                    correta: "PA"
                },
                {
                    id: 275,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ME___",
                    imagemPergunta: "./img/melao.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LÃO", "ÃO", "VÃO"],
                    correta: "LÃO"
                },
                {
                    id: 276,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n ME___DE",
                    imagemPergunta: "./img/metade.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["TA", "LA", "DA"],
                    correta: "TA"
                },
                {
                    id: 277,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MO___",
                    imagemPergunta: "./img/mola.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LA", "TA", "DA"],
                    correta: "LA"
                },
                {
                    id: 278,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n MU___TA",
                    imagemPergunta: "./img/muleta.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["LE", "TE", "PE"],
                    correta: "LE"
                },
                {
                    id: 279,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n PO___DA",
                    imagemPergunta: "./img/pomada.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["MA", "LA", "TA"],
                    correta: "MA"
                },
                {
                    id: 280,
                    tipo: "lacuna",
                    pergunta: "Completa o nome da imagem:\n TO___TE",
                    imagemPergunta: "./img/tomate.png",
                    audio: "audios/nivel_2.mp3",
                    dica: { tipo: "50-50" },
                    opcoes: ["MA", "LA", "PA"],
                    correta: "MA"
                }
            ]
        }
    ]
};