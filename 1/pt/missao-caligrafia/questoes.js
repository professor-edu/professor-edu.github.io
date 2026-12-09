// ============================================================================
// BASE DE DADOS: PALAVRAS (Consoantes P, T, L, D, M, V, N) - 100 Palavras
// ============================================================================
const BD_PALAVRAS = [
    // Grupo P
    { palavra: "pão",     audio: "audio/pao.mp3" },
    { palavra: "pau",     audio: "audio/pau.mp3" },
    { palavra: "pai",     audio: "audio/pai.mp3" },
    { palavra: "piu-piu", audio: "audio/piu-piu.mp3" },
    { palavra: "pá",      audio: "audio/pa.mp3" },
    { palavra: "pé",      audio: "audio/pe.mp3" },
    { palavra: "pião",    audio: "audio/piao.mp3" },
    { palavra: "papaia",  audio: "audio/papaia.mp3" },
    { palavra: "pia",     audio: "audio/pia.mp3" },
    { palavra: "pipa",    audio: "audio/pipa.mp3" },
    { palavra: "popó",    audio: "audio/popo.mp3" },

    // Grupo T
    { palavra: "apito",   audio: "audio/apito.mp3" },
    { palavra: "oito",    audio: "audio/oito.mp3" },
    { palavra: "pata",    audio: "audio/pata.mp3" },
    { palavra: "pato",    audio: "audio/pato.mp3" },
    { palavra: "pote",    audio: "audio/pote.mp3" },
    { palavra: "tapete",  audio: "audio/tapete.mp3" },
    { palavra: "tatu",    audio: "audio/tatu.mp3" },
    { palavra: "teia",    audio: "audio/teia.mp3" },
    { palavra: "tia",     audio: "audio/tia.mp3" },

    // Grupo L
    { palavra: "lua",     audio: "audio/lua.mp3" },
    { palavra: "leitão",  audio: "audio/leitao.mp3" },
    { palavra: "lata",    audio: "audio/lata.mp3" },
    { palavra: "papoila", audio: "audio/papoila.mp3" },
    { palavra: "leite",   audio: "audio/leite.mp3" },
    { palavra: "palito",  audio: "audio/palito.mp3" },
    { palavra: "piloto",  audio: "audio/piloto.mp3" },
    { palavra: "lula",    audio: "audio/lula.mp3" },
    { palavra: "lupa",    audio: "audio/lupa.mp3" },
    { palavra: "tulipa",  audio: "audio/tulipa.mp3" },
    { palavra: "paleta",  audio: "audio/paleta.mp3" },
    { palavra: "leão",    audio: "audio/leao.mp3" },
    { palavra: "leoa",    audio: "audio/leoa.mp3" },

    // Grupo D
    { palavra: "dado",    audio: "audio/dado.mp3" },
    { palavra: "data",    audio: "audio/data.mp3" },
    { palavra: "ditado",  audio: "audio/ditado.mp3" },
    { palavra: "dedo",    audio: "audio/dedo.mp3" },
    { palavra: "dália",   audio: "audio/dalia.mp3" },
    { palavra: "dia",     audio: "audio/dia.mp3" },
    { palavra: "ideia",   audio: "audio/ideia.mp3" },
    { palavra: "dedal",   audio: "audio/dedal.mp3" },
    { palavra: "Dalila",  audio: "audio/dalila.mp3" },
    { palavra: "pedal",   audio: "audio/pedal.mp3" },

    // Grupo M
    { palavra: "limão",   audio: "audio/limao.mp3" },
    { palavra: "lume",    audio: "audio/lume.mp3" },
    { palavra: "mãe",     audio: "audio/mae.mp3" },
    { palavra: "mala",    audio: "audio/mala.mp3" },
    { palavra: "mão",     audio: "audio/mao.mp3" },
    { palavra: "mapa",    audio: "audio/mapa.mp3" },
    { palavra: "meia",    audio: "audio/meia.mp3" },
    { palavra: "mel",     audio: "audio/mel.mp3" },
    { palavra: "melão",   audio: "audio/melao.mp3" },
    { palavra: "meta",    audio: "audio/meta.mp3" },
    { palavra: "metade",  audio: "audio/metade.mp3" },
    { palavra: "moeda",   audio: "audio/moeda.mp3" },
    { palavra: "mola",    audio: "audio/mola.mp3" },
    { palavra: "mota",    audio: "audio/mota.mp3" },
    { palavra: "muleta",  audio: "audio/muleta.mp3" },
    { palavra: "múmia",   audio: "audio/mumia.mp3" },
    { palavra: "pomada",  audio: "audio/pomada.mp3" },
    { palavra: "tomate",  audio: "audio/tomate.mp3" },
    { palavra: "medo",    audio: "audio/medo.mp3" },
    { palavra: "mula",    audio: "audio/mula.mp3" },

    // Grupo V
    { palavra: "vela",    audio: "audio/vela.mp3" },
    { palavra: "viola",   audio: "audio/viola.mp3" },
    { palavra: "pavão",   audio: "audio/pavao.mp3" },
    { palavra: "ave",     audio: "audio/ave.mp3" },
    { palavra: "ovo",     audio: "audio/ovo.mp3" },
    { palavra: "luva",    audio: "audio/luva.mp3" },
    { palavra: "veado",   audio: "audio/veado.mp3" },
    { palavra: "vitelo",  audio: "audio/vitelo.mp3" },
    { palavra: "avião",   audio: "audio/aviao.mp3" },
    { palavra: "avó",     audio: "audio/avo_f.mp3" },
    { palavra: "avô",     audio: "audio/avo_m.mp3" },
    { palavra: "uva",     audio: "audio/uva.mp3" },
    { palavra: "véu",     audio: "audio/veu.mp3" },
    { palavra: "voto",    audio: "audio/voto.mp3" },
    { palavra: "Vilela",  audio: "audio/vilela.mp3" },
    { palavra: "Ivete",   audio: "audio/ivete.mp3" },
    { palavra: "vida",    audio: "audio/vida.mp3" },

    // Grupo N
    { palavra: "neve",    audio: "audio/neve.mp3" },
    { palavra: "nove",    audio: "audio/nove.mp3" },
    { palavra: "dominó",  audio: "audio/domino.mp3" },
    { palavra: "piano",   audio: "audio/piano.mp3" },
    { palavra: "navio",   audio: "audio/navio.mp3" },
    { palavra: "nota",    audio: "audio/nota.mp3" },
    { palavra: "noite",   audio: "audio/noite.mp3" },
    { palavra: "noiva",   audio: "audio/noiva.mp3" },
    { palavra: "neto",    audio: "audio/neto.mp3" },
    { palavra: "menino",  audio: "audio/menino.mp3" },
    { palavra: "violino", audio: "audio/violino.mp3" },
    { palavra: "nó",      audio: "audio/no.mp3" },
    { palavra: "pena",    audio: "audio/pena.mp3" },
    { palavra: "pepino",  audio: "audio/pepino.mp3" },
    { palavra: "menina",  audio: "audio/menina.mp3" },
    { palavra: "novelo",  audio: "audio/novelo.mp3" },
    { palavra: "Nuno",    audio: "audio/nuno.mp3" },
    { palavra: "Diana",   audio: "audio/diana.mp3" },
    { palavra: "pano",    audio: "audio/pano.mp3" },
    { palavra: "panela",  audio: "audio/panela.mp3" }
];

// ============================================================================
// BASE DE DADOS: PEQUENAS FRASES (Apenas consoantes P, T, L, D, M, V, N)
// ============================================================================
const BD_FRASES = [
    { frase: "O pai vê a lua.",           audio: "audio/frase_01.mp3" },
    { frase: "A mãe dá o pão.",           audio: "audio/frase_02.mp3" },
    { frase: "O patito nada na pia.",       audio: "audio/frase_03.mp3" },
    { frase: "A Dalila vê o pavão.",      audio: "audio/frase_04.mp3" },
    { frase: "O piano é do Nuno.",        audio: "audio/frase_05.mp3" },
    { frase: "A Diana vê a dália.",       audio: "audio/frase_06.mp3" },
    { frase: "O menino vê o avião.",      audio: "audio/frase_07.mp3" },
    { frase: "A menina ama a avó.",       audio: "audio/frase_08.mp3" },
    { frase: "O avô dá o pião.",          audio: "audio/frase_09.mp3" },
    { frase: "A Ivete leva a mala.",      audio: "audio/frase_10.mp3" },
    { frase: "O leão vê a leoa.",         audio: "audio/frase_11.mp3" },
    { frase: "A pata papa o pão.",       audio: "audio/frase_12.mp3" },
    { frase: "O dado é do Nuno.",         audio: "audio/frase_13.mp3" },
    { frase: "A vela ilumina a noite.",   audio: "audio/frase_14.mp3" },
    { frase: "O navio vai na onda.",      audio: "audio/frase_15.mp3" },
    { frase: "A mula leva o melão.",      audio: "audio/frase_16.mp3" },
    { frase: "O Vilela ouve o violino.",    audio: "audio/frase_17.mp3" },
    { frase: "A tia dá o tomate ao menino.",        audio: "audio/frase_18.mp3" },
    { frase: "O neto vê o veado.",        audio: "audio/frase_19.mp3" },
    { frase: "A noiva leva o véu.",       audio: "audio/frase_20.mp3" },
    { frase: "O tatu vai na mata.",       audio: "audio/frase_21.mp3" },
    { frase: "A luva é da Diana.",        audio: "audio/frase_22.mp3" },
    { frase: "O piloto vê o mapa.",       audio: "audio/frase_23.mp3" },
    { frase: "A lupa é do pai.",          audio: "audio/frase_24.mp3" },
    { frase: "O limão vai na panela.",    audio: "audio/frase_25.mp3" },
    { frase: "A tulipa é da Dalila.",     audio: "audio/frase_26.mp3" },
    { frase: "O leitão papa a papaia.",   audio: "audio/frase_27.mp3" },
    { frase: "A moeda é da Ivete.",       audio: "audio/frase_28.mp3" },
    { frase: "O dedo dói muito.",         audio: "audio/frase_29.mp3" },
    { frase: "A mota é do avô.",          audio: "audio/frase_30.mp3" },
	{ frase: "É o menino e a menina.",           audio: "audio/frase_31.mp3" },
    { frase: "A meia é do menino.",         audio: "audio/frase_32.mp3" },
    { frase: "É o apito e o pai.",         audio: "audio/frase_33.mp3" },
    { frase: "A Dalila dá a mão à mãe.",  audio: "audio/frase_34.mp3" },
    { frase: "O pepino vai na panela.",   audio: "audio/frase_35.mp3" },
    { frase: "A ave voa de noite.",       audio: "audio/frase_36.mp3" },
    { frase: "O tapete é da tia.",        audio: "audio/frase_37.mp3" },
    { frase: "A Diana lê o ditado.",      audio: "audio/frase_38.mp3" },
    { frase: "O dominó é do neto.",       audio: "audio/frase_39.mp3" },
    { frase: "A Ivete põe a luva.",       audio: "audio/frase_40.mp3" },
    { frase: "O vitelo é do tio Manuel.",     audio: "audio/frase_41.mp3" },
    { frase: "É a paleta e a menina.",     audio: "audio/frase_42.mp3" },
    { frase: "O novelo é da avó.",        audio: "audio/frase_43.mp3" },
    { frase: "A mola é do pedal.",        audio: "audio/frase_44.mp3" },
    { frase: "O Vilela leva o pão.",      audio: "audio/frase_45.mp3" },
    { frase: "A papoila é da Dalila.",    audio: "audio/frase_46.mp3" },
    { frase: "O ovo vai na panela.",      audio: "audio/frase_47.mp3" },
    { frase: "A múmia dá medo ao Paulo.",  audio: "audio/frase_48.mp3" },
    { frase: "O dedal é da tia Ivete.",   audio: "audio/frase_49.mp3" },
    { frase: "A lua ilumina a noite.",     audio: "audio/frase_50.mp3" },
	{ frase: "É o pato e o patito.",     audio: "audio/frase_51.mp3" },
	{ frase: "É a tia, o tio e a mãe.",     audio: "audio/frase_52.mp3" },
	{ frase: "É a menina e a mãe.",     audio: "audio/frase_53.mp3" },
	{ frase: "É a neta, a avó e o avô.",     audio: "audio/frase_54.mp3" },
	{ frase: "É o menino, a mãe e o pai.",     audio: "audio/frase_55.mp3" },
	{ frase: "É a noite e a lua.",     audio: "audio/frase_56.mp3" },
	{ frase: "É o pião do Paulo.",     audio: "audio/frase_57.mp3" },
	{ frase: "É a menina, a dália e a papaia.",     audio: "audio/frase_58.mp3" },
	{ frase: "É a avó e o avô.",     audio: "audio/frase_59.mp3" },
	{ frase: "É o pai Paulo e a mãe Ivete.",     audio: "audio/frase_60.mp3" }
];

function baralharLista(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function gerarRondasNivel(nivel, total = 10) {
    if (nivel === 1) {
        return baralharLista(BD_PALAVRAS).slice(0, total).map(item => ({
            tipo: "input",
            subtipo: "palavra",
            textoManuscrito: item.palavra,
            correta: item.palavra,
            audio: item.audio
        }));
    } else {
        return baralharLista(BD_FRASES).slice(0, total).map(item => ({
            tipo: "input",
            subtipo: "frase",
            textoManuscrito: item.frase,
            correta: item.frase,
            audio: item.audio
        }));
    }
}

// ============================================================================
// CONFIGURAÇÃO GLOBAL DO JOGO (Injeta os menus no engine.js)
// ============================================================================
const CONFIG_JOGO = {
    titulo: "Missão caligrafia",
    subtitulo: "1.º Ano • Letra Manuscrita e de Imprensa",
    audioInstrucao: "audio/instrucao_menu.mp3",
    totalRondas: 10,
    niveis: [
        {
            id: 1,
            titulo: "Nível 1: Palavras",
            subtitulo: "Lê a palavra manuscrita e escreve-a no teclado",
            icone: "img/nivel1.svg",
            corClasse: "bg-azul",
            gerarRondas: () => gerarRondasNivel(1, 10)
        },
        {
            id: 2,
            titulo: "Nível 2: Pequenas Frases",
            subtitulo: "Escreve frases com maiúsculas e ponto final",
            icone: "img/nivel2.svg",
            corClasse: "bg-verde",
            gerarRondas: () => gerarRondasNivel(2, 10)
        }
    ]
};