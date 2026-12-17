// ======================================================================
// BATERIA DE PERGUNTAS - MATEMÁTICA 1º ANO (192 QUESTÕES)
// Versão Premium: ZERO emojis, SVGs inline automatizados e áudios genéricos
// ======================================================================

// 1. Dicionário de Figuras SVG Inline
const SVG_ICONS = {
    maca: `<svg viewBox="0 0 64 64"><path d="M32 16c0-6 4-10 8-10" fill="none" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/><path d="M34 14c6-6 14-4 14 2-6 4-12 2-14-2z" fill="#43a047"/><path d="M32 20c-8-6-20 0-20 16 0 14 10 22 20 22s20-8 20-22c0-16-12-22-20-16z" fill="#e53935"/><ellipse cx="22" cy="30" rx="4" ry="8" fill="#ffffff" opacity="0.35" transform="rotate(-18 22 30)"/></svg>`,
    estrela: `<svg viewBox="0 0 64 64"><polygon points="32,6 39,24 58,25 43,37 48,56 32,46 16,56 21,37 6,25 25,24" fill="#ffca28" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/></svg>`,
    balao: `<svg viewBox="0 0 64 64"><path d="M32 42v16" fill="none" stroke="#78909c" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="24" rx="16" ry="19" fill="#42a5f5"/><polygon points="28,42 36,42 32,46" fill="#1e88e5"/><ellipse cx="25" cy="17" rx="4" ry="7" fill="#ffffff" opacity="0.4" transform="rotate(-20 25 17)"/></svg>`,
    cao: `<svg viewBox="0 0 64 64"><ellipse cx="15" cy="30" rx="7" ry="14" fill="#8d6e63" transform="rotate(15 15 30)"/><ellipse cx="49" cy="30" rx="7" ry="14" fill="#8d6e63" transform="rotate(-15 49 30)"/><circle cx="32" cy="32" r="18" fill="#bcaaa4"/><circle cx="25" cy="29" r="3" fill="#263238"/><circle cx="39" cy="29" r="3" fill="#263238"/><ellipse cx="32" cy="37" rx="5" ry="4" fill="#3e2723"/><path d="M27 42q5 5 10 0" fill="none" stroke="#3e2723" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    peixe: `<svg viewBox="0 0 64 64"><polygon points="46,32 58,20 58,44" fill="#fb8c00"/><ellipse cx="30" cy="32" rx="20" ry="13" fill="#ff9800"/><circle cx="20" cy="28" r="3" fill="#263238"/><path d="M32 22q6 10 0 20" fill="none" stroke="#ffe0b2" stroke-width="3" stroke-linecap="round"/></svg>`,
    morango: `<svg viewBox="0 0 64 64"><path d="M32 18C18 18 14 28 18 40c4 10 10 18 14 18s10-8 14-18c4-12 0-22-14-22z" fill="#e53935"/><path d="M20 18c4-6 12-4 12 2 0-6 8-8 12-2-4 4-8 6-12 4-4 2-8 0-12-4z" fill="#43a047"/><circle cx="26" cy="30" r="2" fill="#ffe082"/><circle cx="38" cy="30" r="2" fill="#ffe082"/><circle cx="32" cy="38" r="2" fill="#ffe082"/><circle cx="26" cy="44" r="2" fill="#ffe082"/><circle cx="38" cy="44" r="2" fill="#ffe082"/></svg>`,
    foguetao: `<svg viewBox="0 0 64 64"><polygon points="32,48 25,60 32,56 39,60" fill="#ff9800"/><polygon points="20,38 12,48 22,46" fill="#e53935"/><polygon points="44,38 52,48 42,46" fill="#e53935"/><path d="M32 6c-10 10-12 24-12 38h24c0-14-2-28-12-38z" fill="#eceff1" stroke="#607d8b" stroke-width="2"/><circle cx="32" cy="28" r="6" fill="#42a5f5" stroke="#1e88e5" stroke-width="2"/></svg>`,
    pizza: `<svg viewBox="0 0 64 64"><polygon points="32,8 54,52 10,52" fill="#ffd54f" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/><path d="M10 52q22 8 44 0" fill="none" stroke="#c27803" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="28" r="4" fill="#e53935"/><circle cx="24" cy="42" r="4" fill="#e53935"/><circle cx="40" cy="42" r="4" fill="#e53935"/></svg>`,
    flor: `<svg viewBox="0 0 64 64"><circle cx="32" cy="18" r="9" fill="#fdd835"/><circle cx="45" cy="28" r="9" fill="#fdd835"/><circle cx="40" cy="44" r="9" fill="#fdd835"/><circle cx="24" cy="44" r="9" fill="#fdd835"/><circle cx="19" cy="28" r="9" fill="#fdd835"/><circle cx="32" cy="32" r="10" fill="#6d4c41"/></svg>`,
    bola: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#ffffff" stroke="#263238" stroke-width="3"/><polygon points="32,20 42,27 38,39 26,39 22,27" fill="#263238"/></svg>`,
    carro: `<svg viewBox="0 0 64 64"><path d="M12 36l6-14h28l6 14v10H12z" fill="#ef5350" stroke="#c62828" stroke-width="2" stroke-linejoin="round"/><rect x="20" y="25" width="24" height="9" rx="2" fill="#b3e5fc"/><circle cx="20" cy="46" r="7" fill="#37474f"/><circle cx="20" cy="46" r="3" fill="#cfd8dc"/><circle cx="44" cy="46" r="7" fill="#37474f"/><circle cx="44" cy="46" r="3" fill="#cfd8dc"/></svg>`,
    urso: `<svg viewBox="0 0 64 64"><circle cx="18" cy="18" r="8" fill="#8d6e63"/><circle cx="46" cy="18" r="8" fill="#8d6e63"/><circle cx="32" cy="34" r="18" fill="#a1887f"/><ellipse cx="32" cy="40" rx="8" ry="6" fill="#d7ccc8"/><circle cx="25" cy="30" r="2.8" fill="#263238"/><circle cx="39" cy="30" r="2.8" fill="#263238"/><ellipse cx="32" cy="38" rx="3.5" ry="2.5" fill="#3e2723"/></svg>`,
    borboleta: `<svg viewBox="0 0 64 64"><ellipse cx="20" cy="24" rx="13" ry="11" fill="#ab47bc"/><ellipse cx="44" cy="24" rx="13" ry="11" fill="#ab47bc"/><ellipse cx="22" cy="42" rx="10" ry="9" fill="#ce93d8"/><ellipse cx="42" cy="42" rx="10" ry="9" fill="#ce93d8"/><rect x="29" y="16" width="6" height="32" rx="3" fill="#37474f"/></svg>`,
    doce: `<svg viewBox="0 0 64 64"><polygon points="8,22 20,32 8,42" fill="#ec407a"/><polygon points="56,22 44,32 56,42" fill="#ec407a"/><rect x="18" y="20" width="28" height="24" rx="12" fill="#f06292"/><path d="M26 24v16M38 24v16" stroke="#ffffff" stroke-width="3" opacity="0.6"/></svg>`
};

// 2. Funções Auxiliares Automáticas
const INTERROGACAO = `<span class="interrogacao">?</span>`;

function itemSVG(tipo, riscado = false) {
    return `<span class="svg-item${riscado ? ' riscado' : ''}">${SVG_ICONS[tipo] || ''}</span>`;
}

function repetir(tipo, quantidade, porLinha = 5) {
    let html = '<div class="svg-grupo">';
    for (let i = 0; i < quantidade; i += porLinha) {
        const qtdLinha = Math.min(porLinha, quantidade - i);
        html += '<div class="svg-linha">';
        for (let j = 0; j < qtdLinha; j++) {
            html += itemSVG(tipo);
        }
        html += '</div>';
    }
    html += '</div>';
    return html;
}

function somaVisual(tipo, a, b) {
    let html = '<div class="svg-linha">';
    for (let i = 0; i < a; i++) html += itemSVG(tipo);
    html += '<span class="svg-op">+</span>';
    for (let i = 0; i < b; i++) html += itemSVG(tipo);
    html += '<span class="svg-op">= ?</span></div>';
    return html;
}

function subVisual(tipo, total, riscados) {
    const ficam = total - riscados;
    let html = '<div class="svg-linha">';
    for (let i = 0; i < ficam; i++) html += itemSVG(tipo, false);
    for (let i = 0; i < riscados; i++) html += itemSVG(tipo, true);
    html += '</div>';
    return html;
}

function materialDourado(dezenas, unidades) {
    let html = '<div class="md-wrap">';
    if (dezenas > 0) {
        html += '<div class="md-dezenas">';
        for (let d = 0; d < dezenas; d++) {
            html += '<div class="md-barra">' + '<span class="md-cubo-d"></span>'.repeat(10) + '</div>';
        }
        html += '</div>';
    }
    if (unidades > 0) {
        html += '<div class="md-unidades">';
        for (let u = 0; u < unidades; u++) {
            html += '<span class="md-cubo-u"></span>';
        }
        html += '</div>';
    }
    html += '</div>';
    return html;
}

function extenso(texto) {
    return `<span class="extenso-destaque">${texto}</span>`;
}

// ======================================================================
// 3. BANCO DE PERGUNTAS
// ======================================================================
const bancoPerguntas = [
    {
        // ==========================================
        // NÍVEL 0: A Planície (Até 10) - 50 Questões
        // ==========================================
        nome: "A Planície (Até 10)",
        icone: `<img src="tenda.svg" class="icon-svg-gigante" alt="">`, // ⛺
        classeCSS: "tema-0",
        perguntasPool: [
            // Contagem Visual
            { q: "Quantas maçãs estão aqui?", v: repetir('maca', 5), audio: "conta_objetos.mp3", opts: ["4", "5", "6"], ans: "5" },
            { q: "Conta as estrelas:", v: repetir('estrela', 8, 5), audio: "conta_objetos.mp3", opts: ["7", "8", "9"], ans: "8" },
            { q: "Quantos balões vês?", v: repetir('balao', 4), audio: "conta_objetos.mp3", opts: ["3", "4", "5"], ans: "4" },
            { q: "Conta os cães:", v: repetir('cao', 7, 5), audio: "conta_objetos.mp3", opts: ["6", "7", "8"], ans: "7" },
            { q: "Quantos peixes estão a nadar?", v: repetir('peixe', 6, 3), audio: "conta_objetos.mp3", opts: ["5", "6", "7"], ans: "6" },
            { q: "Conta os morangos:", v: repetir('morango', 9, 5), audio: "conta_objetos.mp3", opts: ["8", "9", "10"], ans: "9" },
            { q: "Quantos foguetões vês?", v: repetir('foguetao', 2), audio: "conta_objetos.mp3", opts: ["1", "2", "3"], ans: "2" },
            { q: "Conta as fatias de pizza:", v: repetir('pizza', 6, 3), audio: "conta_objetos.mp3", opts: ["6", "5", "7"], ans: "6" },
            { q: "Quantas flores temos?", v: repetir('flor', 10, 5), audio: "conta_objetos.mp3", opts: ["9", "10", "11"], ans: "10" },
            { q: "Quantas bolas de futebol?", v: repetir('bola', 1), audio: "conta_objetos.mp3", opts: ["1", "2", "0"], ans: "1" },
            // Somas Visuais
            { q: "Soma os carros:", v: somaVisual('carro', 2, 2), audio: "soma_figuras.mp3", opts: ["3", "4", "5"], ans: "4" },
            { q: "Junta os ursos:", v: somaVisual('urso', 3, 1), audio: "soma_figuras.mp3", opts: ["4", "5", "3"], ans: "4" },
            { q: "Resolve a conta:", v: somaVisual('cao', 2, 3), audio: "soma_figuras.mp3", opts: ["4", "5", "6"], ans: "5" },
            { q: "Quantas maçãs no total?", v: somaVisual('maca', 4, 2), audio: "soma_figuras.mp3", opts: ["5", "6", "7"], ans: "6" },
            { q: "Junta as estrelas:", v: somaVisual('estrela', 4, 4), audio: "soma_figuras.mp3", opts: ["8", "9", "7"], ans: "8" },
            { q: "Soma as borboletas:", v: somaVisual('borboleta', 2, 1), audio: "soma_figuras.mp3", opts: ["2", "3", "4"], ans: "3" },
            { q: "Junta os balões:", v: somaVisual('balao', 5, 2), audio: "soma_figuras.mp3", opts: ["6", "7", "8"], ans: "7" },
            { q: "Soma as fatias:", v: somaVisual('pizza', 1, 1), audio: "soma_figuras.mp3", opts: ["2", "3", "1"], ans: "2" },
            { q: "Quantas flores?", v: somaVisual('flor', 3, 2), audio: "soma_figuras.mp3", opts: ["4", "5", "6"], ans: "5" },
            { q: "Junta os peixes:", v: somaVisual('peixe', 3, 3), audio: "soma_figuras.mp3", opts: ["5", "6", "7"], ans: "6" },
            // Subtrações Visuais
            { q: "Rebentou um balão! Quantos sobraram?", v: subVisual('balao', 5, 1), audio: "tira_figuras.mp3", opts: ["3", "4", "5"], ans: "4" },
            { q: "Comi uma maçã. Sobram:", v: subVisual('maca', 4, 1), audio: "tira_figuras.mp3", opts: ["2", "3", "4"], ans: "3" },
            { q: "Tinha 5 doces, perdi 2. Fico com:", v: subVisual('doce', 5, 2), audio: "tira_figuras.mp3", opts: ["2", "3", "4"], ans: "3" },
            { q: "Havia 6 cães. Dois fugiram. Quantos ficaram?", v: subVisual('cao', 6, 2), audio: "tira_figuras.mp3", opts: ["3", "4", "5"], ans: "4" },
            { q: "Tinha 8 bolas, perdi 3. Fico com:", v: subVisual('bola', 8, 3), audio: "tira_figuras.mp3", opts: ["4", "5", "6"], ans: "5" },
            // Somas e Subtrações Numéricas
            { q: "Qual é o resultado?", v: "2 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["4", "5", "6"], ans: "5" },
            { q: "Faz a conta:", v: "4 + 4 = ?", audio: "faz_a_conta.mp3", opts: ["7", "8", "9"], ans: "8" },
            { q: "Soma:", v: "5 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["9", "10", "11"], ans: "10" },
            { q: "Junta os números:", v: "6 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["8", "9", "10"], ans: "9" },
            { q: "Faz a conta:", v: "7 + 1 = ?", audio: "faz_a_conta.mp3", opts: ["7", "8", "9"], ans: "8" },
            { q: "Soma:", v: "0 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["0", "5", "6"], ans: "5" },
            { q: "Qual é o resultado?", v: "9 + 1 = ?", audio: "faz_a_conta.mp3", opts: ["9", "10", "8"], ans: "10" },
            { q: "Faz a conta:", v: "3 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["5", "6", "7"], ans: "6" },
            { q: "Resolve:", v: "10 - 2 = ?", audio: "faz_a_conta.mp3", opts: ["7", "8", "9"], ans: "8" },
            { q: "Subtrai:", v: "6 - 3 = ?", audio: "faz_a_conta.mp3", opts: ["2", "3", "4"], ans: "3" },
            { q: "Faz a conta:", v: "8 - 4 = ?", audio: "faz_a_conta.mp3", opts: ["3", "4", "5"], ans: "4" },
            { q: "Resolve:", v: "5 - 5 = ?", audio: "faz_a_conta.mp3", opts: ["0", "1", "5"], ans: "0" },
            { q: "Subtrai:", v: "7 - 2 = ?", audio: "faz_a_conta.mp3", opts: ["4", "5", "6"], ans: "5" },
            // Lógica, Sequências e Comparações
            { q: "O número 5 é MAIOR (>) que o número...", v: "", audio: "numero_5.mp3", opts: ["6", "4", "8"], ans: "4" },
            { q: "O número 8 é [ ? ] que o 10.", v: "8 ___ 10", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Menor (<)" },
            { q: "Onde há MAIS peixes?", v: `<div class="svg-linha">${itemSVG('peixe')}${itemSVG('peixe')}<span class="svg-op">|</span>${itemSVG('peixe')}${itemSVG('peixe')}${itemSVG('peixe')}</div>`, audio: "peixes.mp3", opts: ["Esquerda", "Direita", "Iguais"], ans: "Direita" },
            { q: "Qual é o número escondido?", v: `1, 2, 3, ${INTERROGACAO}, 5`, audio: "sequencia.mp3", opts: ["4", "6", "0"], ans: "4" },
            { q: "O que vem a seguir?", v: `7, 8, 9, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["6", "10", "11"], ans: "10" },
            { q: "Que número vem ANTES do 3?", v: `${INTERROGACAO}, 3, 4`, audio: "sequencia.mp3", opts: ["1", "2", "5"], ans: "2" },
            { q: "Escolhe o número:", v: extenso("NOVE"), audio: "leitura_num.mp3", opts: ["8", "9", "6"], ans: "9" },
            { q: "Escolhe o número:", v: extenso("SETE"), audio: "leitura_num.mp3", opts: ["6", "7", "8"], ans: "7" },
            { q: "Quantos dedos temos numa mão?", v: "", audio: "prob_dedos.mp3", opts: ["4", "5", "10"], ans: "5" },
            { q: "Se eu tiver 2 doces e me derem 0, fico com:", v: "", audio: "prob_doces_zero.mp3", opts: ["0", "2", "4"], ans: "2" },
            { q: "O dobro de 3 é:", v: "3 + 3 = ?", audio: "dobro.mp3", opts: ["5", "6", "7"], ans: "6" },
            { q: "Quantos lápis faltam para ter 10?", v: "Eu tenho 9 lápis.", audio: "prob_lapis_10.mp3", opts: ["1", "2", "3"], ans: "1" }
        ]
    },
    {
        // ==========================================
        // NÍVEL 1: A Floresta (Até 20) - 53 Questões
        // ==========================================
        nome: "A Floresta (Até 20)",
        icone: `<img src="floresta.svg" class="icon-svg-gigante" alt="">`, // 🌲
        classeCSS: "tema-1",
        perguntasPool: [
            // Base 10 e Leitura
            { q: "1 Dezena e 2 Unidades forma o número:", v: materialDourado(1, 2), audio: "dezenas_unidades.mp3", opts: ["12", "21", "3"], ans: "12" },
            { q: "1 Dezena e 5 Unidades é o número:", v: materialDourado(1, 5), audio: "dezenas_unidades.mp3", opts: ["15", "51", "6"], ans: "15" },
            { q: "1 Dezena e 8 Unidades é o número:", v: materialDourado(1, 8), audio: "dezenas_unidades.mp3", opts: ["81", "18", "8"], ans: "18" },
            { q: "1 Dezena e 0 Unidades forma o:", v: materialDourado(1, 0), audio: "dezenas_unidades.mp3", opts: ["1", "10", "0"], ans: "10" },
            { q: "Quantas dezenas tem o número 20?", v: materialDourado(2, 0), audio: "dezenas_unidades.mp3", opts: ["1", "2", "20"], ans: "2" },
            { q: "Escolhe o número:", v: extenso("QUINZE"), audio: "leitura_num.mp3", opts: ["15", "50", "5"], ans: "15" },
            { q: "Escolhe o número:", v: extenso("DOZE"), audio: "leitura_num.mp3", opts: ["2", "12", "21"], ans: "12" },
            { q: "Escolhe o número:", v: extenso("DEZANOVE"), audio: "leitura_num.mp3", opts: ["19", "9", "29"], ans: "19" },
            // Somas fáceis (10 + X)
            { q: "Junta os números:", v: "10 + 4 = ?", audio: "faz_a_conta.mp3", opts: ["14", "41", "104"], ans: "14" },
            { q: "Faz a conta:", v: "10 + 7 = ?", audio: "faz_a_conta.mp3", opts: ["17", "71", "8"], ans: "17" },
            { q: "Soma:", v: "10 + 9 = ?", audio: "faz_a_conta.mp3", opts: ["19", "91", "109"], ans: "19" },
            { q: "Junta:", v: "10 + 1 = ?", audio: "faz_a_conta.mp3", opts: ["101", "11", "2"], ans: "11" },
            { q: "Resolve:", v: "10 + 10 = ?", audio: "faz_a_conta.mp3", opts: ["1010", "20", "0"], ans: "20" },
            { q: "Resolve:", v: "10 + 0 = ?", audio: "faz_a_conta.mp3", opts: ["1010", "20", "10"], ans: "10" },
            // Somas com transição/avançadas
            { q: "Faz a conta:", v: "8 + 4 = ?", audio: "faz_a_conta.mp3", opts: ["11", "12", "13"], ans: "12" },
            { q: "Soma:", v: "9 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["12", "13", "11"], ans: "12" },
            { q: "Soma:", v: "7 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["12", "11", "13"], ans: "12" },
            { q: "Soma:", v: "9 + 9 = ?", audio: "faz_a_conta.mp3", opts: ["17", "18", "19"], ans: "18" },
            { q: "Soma:", v: "6 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["10", "11", "12"], ans: "11" },
            { q: "Soma:", v: "8 + 6 = ?", audio: "faz_a_conta.mp3", opts: ["13", "14", "15"], ans: "14" },
            { q: "Soma:", v: "8 + 2 + 1 = ?", audio: "faz_a_conta.mp3", opts: ["13", "11", "15"], ans: "11" },
            { q: "Junta:", v: "11 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["13", "14", "15"], ans: "14" },
            { q: "Cálculo:", v: "12 + 4 = ?", audio: "faz_a_conta.mp3", opts: ["16", "15", "17"], ans: "16" },
            { q: "Faz a conta:", v: "15 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["19", "20", "10"], ans: "20" },
            { q: "Soma:", v: "14 + 2 = ?", audio: "faz_a_conta.mp3", opts: ["16", "17", "15"], ans: "16" },
            { q: "Soma:", v: "5 + 5 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["16", "17", "15"], ans: "15" },
            // Subtrações
            { q: "Resolve a subtração:", v: "15 - 3 = ?", audio: "faz_a_conta.mp3", opts: ["12", "13", "11"], ans: "12" },
            { q: "Subtrai:", v: "16 - 4 = ?", audio: "faz_a_conta.mp3", opts: ["12", "10", "14"], ans: "12" },
            { q: "Faz a conta:", v: "18 - 2 = ?", audio: "faz_a_conta.mp3", opts: ["15", "16", "17"], ans: "16" },
            { q: "Tira:", v: "14 - 4 = ?", audio: "faz_a_conta.mp3", opts: ["10", "8", "11"], ans: "10" },
            { q: "Qual o resultado?", v: "20 - 10 = ?", audio: "faz_a_conta.mp3", opts: ["10", "5", "30"], ans: "10" },
            { q: "Subtrai:", v: "19 - 1 = ?", audio: "faz_a_conta.mp3", opts: ["17", "18", "20"], ans: "18" },
            { q: "Tinha 12 doces, comi 2. Fiquei com...", v: "", audio: "prob_12_doces.mp3", opts: ["14", "10", "8"], ans: "10" },
            { q: "Faz a conta:", v: "17 - 5 = ?", audio: "faz_a_conta.mp3", opts: ["11", "12", "13"], ans: "12" },
            { q: "Subtração:", v: "13 - 3 = ?", audio: "faz_a_conta.mp3", opts: ["10", "11", "9"], ans: "10" },
            { q: "Resolve:", v: "20 - 5 = ?", audio: "faz_a_conta.mp3", opts: ["10", "15", "25"], ans: "15" },
            // Pares, Ímpares, Dobros e Metades
            { q: "Qual destes números é PAR?", v: "", audio: "par.mp3", opts: ["13", "14", "15"], ans: "14" },
            { q: "Qual destes números é ÍMPAR?", v: "", audio: "impar.mp3", opts: ["12", "15", "18"], ans: "15" },
            { q: "Qual é o dobro de 5?", v: "5 + 5 = ?", audio: "dobro.mp3", opts: ["15", "10", "55"], ans: "10" },
            { q: "O dobro de 10 é:", v: "10 + 10 = ?", audio: "dobro.mp3", opts: ["100", "20", "0"], ans: "20" },
            { q: "Qual é a metade de 10?", v: "10 repartido por 2 grupos iguais", audio: "metade.mp3", opts: ["5", "20", "2"], ans: "5" },
            { q: "A metade de 20 é:", v: "20 repartido por 2 grupos iguais", audio: "metade.mp3", opts: ["5", "10", "15"], ans: "10" },
            // Sequências e Lógica
            { q: "Descobre a sequência:", v: `14, 15, ${INTERROGACAO}, 17`, audio: "sequencia.mp3", opts: ["16", "18", "13"], ans: "16" },
            { q: "O número escondido é:", v: `17, 18, ${INTERROGACAO}, 20`, audio: "sequencia.mp3", opts: ["16", "21", "19"], ans: "19" },
            { q: "Qual é o número que vem ANTES do 20?", v: `${INTERROGACAO}, 20`, audio: "sequencia.mp3", opts: ["18", "19", "21"], ans: "19" },
            { q: "O que vem DEPOIS do 11?", v: `10, 11, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["12", "13", "9"], ans: "12" },
            { q: "Conta de 2 em 2:", v: `12, 14, 16, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["17", "18", "20"], ans: "18" },
            { q: "Conta de 2 em 2:", v: `2, 4, 6, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["7", "8", "9"], ans: "8" },
            { q: "Conta de 3 em 3:", v: `10, 13, 16, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["17", "18", "19"], ans: "19" },
            { q: "O número 18 é [ ? ] que o 14.", v: "18 ___ 14", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Maior (>)" },
            { q: "O número 11 é [ ? ] que o 15.", v: "11 ___ 15", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Menor (<)" },
            { q: "Compara as duas contas:", v: "10 + 4 [ ? ] 4 + 10", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Igual (=)" },
            { q: "Qual é MAIOR (>)?", v: "13 ou 16?", audio: "qual_maior.mp3", opts: ["13", "16", "Iguais"], ans: "16" }
        ]
    },
    {
        // ==========================================
        // NÍVEL 2: As Nuvens (Até 50) - 43 Questões
        // ==========================================
        nome: "As Nuvens (Até 50)",
        icone: `<img src="nuvem.svg" class="icon-svg-gigante" alt="">`, // ☁️
        classeCSS: "tema-2",
        perguntasPool: [
            // Dezenas e Unidades
            { q: "3 Dezenas e 5 Unidades é...", v: "", audio: "dezenas_unidades.mp3", opts: ["53", "35", "8"], ans: "35" },
            { q: "4 Dezenas e 9 Unidades forma o:", v: "", audio: "dezenas_unidades.mp3", opts: ["94", "409", "49"], ans: "49" },
            { q: "2 Dezenas e 0 Unidades é...", v: materialDourado(2, 0), audio: "dezenas_unidades.mp3", opts: ["2", "20", "200"], ans: "20" },
            { q: "Quantas dezenas tem o número 40?", v: materialDourado(4, 0), audio: "dezenas_unidades.mp3", opts: ["4", "0", "40"], ans: "4" },
            { q: "O número 50 tem quantas dezenas?", v: "", audio: "dezenas_unidades.mp3", opts: ["50", "0", "5"], ans: "5" },
            { q: "Escolhe o número:", v: extenso("VINTE E NOVE"), audio: "leitura_num.mp3", opts: ["29", "92", "39"], ans: "29" },
            { q: "Escolhe o número:", v: extenso("QUARENTA E DOIS"), audio: "leitura_num.mp3", opts: ["24", "42", "402"], ans: "42" },
            { q: "Escolhe o número:", v: extenso("TRINTA E UM"), audio: "leitura_num.mp3", opts: ["13", "301", "31"], ans: "31" },
            // Somas de Dezenas e Mistas
            { q: "Soma as dezenas:", v: "20 + 10 = ?", audio: "faz_a_conta.mp3", opts: ["30", "40", "21"], ans: "30" },
            { q: "Soma:", v: "30 + 10 = ?", audio: "faz_a_conta.mp3", opts: ["20", "40", "50"], ans: "40" },
            { q: "Soma de dezenas:", v: "10 + 10 + 10 = ?", audio: "faz_a_conta.mp3", opts: ["20", "30", "40"], ans: "30" },
            { q: "Junta:", v: "20 + 20 = ?", audio: "faz_a_conta.mp3", opts: ["30", "40", "50"], ans: "40" },
            { q: "Faz a conta:", v: "40 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["45", "54", "405"], ans: "45" },
            { q: "Soma:", v: "30 + 8 = ?", audio: "faz_a_conta.mp3", opts: ["38", "83", "11"], ans: "38" },
            { q: "Cálculo Rápido:", v: "25 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["30", "35", "20"], ans: "30" },
            { q: "Faz a conta:", v: "35 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["40", "45", "50"], ans: "40" },
            { q: "Soma:", v: "21 + 2 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["26", "24", "25"], ans: "26" },
            { q: "Cálculo:", v: "45 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["47", "48", "49"], ans: "48" },
            // Subtrações
            { q: "Tira 10:", v: "40 - 10 = ?", audio: "faz_a_conta.mp3", opts: ["30", "50", "20"], ans: "30" },
            { q: "Subtrai:", v: "30 - 10 = ?", audio: "faz_a_conta.mp3", opts: ["10", "20", "40"], ans: "20" },
            { q: "Faz a conta:", v: "50 - 20 = ?", audio: "faz_a_conta.mp3", opts: ["20", "30", "40"], ans: "30" },
            { q: "Subtração simples:", v: "25 - 5 = ?", audio: "faz_a_conta.mp3", opts: ["15", "20", "30"], ans: "20" },
            { q: "Subtrai:", v: "38 - 8 = ?", audio: "faz_a_conta.mp3", opts: ["30", "8", "20"], ans: "30" },
            { q: "Cálculo:", v: "42 - 2 = ?", audio: "faz_a_conta.mp3", opts: ["40", "20", "30"], ans: "40" },
            { q: "O Rui tinha 20 cartas e perdeu 5. Ficou com:", v: "", audio: "prob_rui_cartas.mp3", opts: ["10", "15", "25"], ans: "15" },
            // Sequências e Contagens
            { q: "Continua a contar:", v: `40, 41, 42, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["43", "44", "39"], ans: "43" },
            { q: "O que vem na sequência:", v: `47, 48, 49, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["40", "50", "51"], ans: "50" },
            { q: "O número a seguir ao 39 é o...", v: `39 , ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["38", "40", "41"], ans: "40" },
            { q: "Qual é o número antes do 30?", v: `${INTERROGACAO} 30`, audio: "sequencia.mp3", opts: ["31", "29", "28"], ans: "29" },
            { q: "Que número vem antes do 50?", v: `${INTERROGACAO} 50`, audio: "sequencia.mp3", opts: ["48", "49", "51"], ans: "49" },
            { q: "Conta de 2 em 2:", v: `20, 22, 24, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["25", "26", "28"], ans: "26" },
            { q: "Conta de 2 em 2:", v: `40, 42, 44, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["46", "48", "45"], ans: "46" },
            { q: "Conta de 5 em 5:", v: `10, 15, 20, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["25", "30", "21"], ans: "25" },
            { q: "Conta de 5 em 5:", v: `30, 35, 40, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["45", "50", "41"], ans: "45" },
            { q: "Conta de 10 em 10:", v: `10, 20, 30, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["35", "40", "50"], ans: "40" },
            // Maior e Menor
            { q: "O número 45 é [ ? ] que o 32.", v: "45 ___ 32", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Maior (>)" },
            { q: "O número 28 é [ ? ] que o 41.", v: "28 ___ 41", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Menor (<)" },
            { q: "Qual é MAIOR (>)?", v: "38 ou 41?", audio: "qual_maior.mp3", opts: ["38", "41", "Iguais (=)"], ans: "41" },
            { q: "Qual é MENOR (<)?", v: "49 ou 29?", audio: "maior_menor.mp3", opts: ["49", "29", "Iguais (=)"], ans: "29" },
            { q: "Qual é MAIOR (>)?", v: "23 ou 32?", audio: "qual_maior.mp3", opts: ["23", "32", "Iguais (=)"], ans: "32" },
            // Lógica de Metades e Dobros
            { q: "O dobro de 20 é:", v: "", audio: "dobro.mp3", opts: ["30", "40", "50"], ans: "40" },
            { q: "A metade de 40 é:", v: "", audio: "metade.mp3", opts: ["20", "30", "10"], ans: "20" },
            { q: "A metade de 30 é:", v: "", audio: "metade.mp3", opts: ["10", "15", "20"], ans: "15" }
        ]
    },
    {
        // ==========================================
        // NÍVEL 3: Topo da Montanha (Até 100) - 46 Questões
        // ==========================================
        nome: "O Topo da Montanha (Até 100)",
        icone: `<img src="montanha.svg" class="icon-svg-gigante" alt="">`, // 🏔️
        classeCSS: "tema-3",
        perguntasPool: [
            // Leitura e Decomposição
            { q: "8 Dezenas e 0 Unidades é o número:", v: "", audio: "dezenas_unidades.mp3", opts: ["8", "80", "800"], ans: "80" },
            { q: "Qual é o algarismo das dezenas no número 75?", v: "", audio: "prob_alg_dezenas_75.mp3", opts: ["7", "5", "75"], ans: "7" },
            { q: "Qual é o algarismo das unidades no número 92?", v: "", audio: "prob_alg_unidades_92.mp3", opts: ["9", "2", "92"], ans: "2" },
            { q: "Escolhe o número:", v: extenso("NOVENTA E NOVE"), audio: "leitura_num.mp3", opts: ["66", "99", "109"], ans: "99" },
            { q: "Escolhe o número:", v: extenso("OITENTA E OITO"), audio: "leitura_num.mp3", opts: ["80", "18", "88"], ans: "88" },
            { q: "Escolhe o número:", v: extenso("SESSENTA E TRÊS"), audio: "leitura_num.mp3", opts: ["63", "36", "603"], ans: "63" },
            { q: "Escolhe o número:", v: extenso("CEM"), audio: "leitura_num.mp3", opts: ["10", "100", "1000"], ans: "100" },
            { q: "Decomposição:", v: "60 + 5 + 2 = ?", audio: "faz_a_conta.mp3", opts: ["67", "72", "65"], ans: "67" },
            { q: "Decomposição:", v: "90 + 3 = ?", audio: "faz_a_conta.mp3", opts: ["39", "93", "903"], ans: "93" },
            { q: "Forma o número:", v: "80 + 7 = ?", audio: "faz_a_conta.mp3", opts: ["87", "78", "807"], ans: "87" },
            { q: "Soma as partes:", v: "50 + 4 = ?", audio: "faz_a_conta.mp3", opts: ["54", "45", "9"], ans: "54" },
            { q: "Junta tudo:", v: "70 + 10 + 5 = ?", audio: "faz_a_conta.mp3", opts: ["85", "75", "95"], ans: "85" },
            // Somas de Dezenas
            { q: "Cálculo Mental:", v: "50 + 20 = ?", audio: "faz_a_conta.mp3", opts: ["60", "70", "80"], ans: "70" },
            { q: "Soma rápida:", v: "40 + 40 = ?", audio: "faz_a_conta.mp3", opts: ["60", "70", "80"], ans: "80" },
            { q: "Soma rápida:", v: "50 + 50 = ?", audio: "faz_a_conta.mp3", opts: ["50", "0", "100"], ans: "100" },
            { q: "Faz a conta:", v: "60 + 30 = ?", audio: "faz_a_conta.mp3", opts: ["80", "90", "100"], ans: "90" },
            { q: "Junta:", v: "70 + 20 = ?", audio: "faz_a_conta.mp3", opts: ["80", "90", "100"], ans: "90" },
            { q: "Soma rápida:", v: "80 + 10 = ?", audio: "faz_a_conta.mp3", opts: ["70", "90", "100"], ans: "90" },
            // Subtrações de Dezenas
            { q: "Subtração rápida:", v: "100 - 10 = ?", audio: "faz_a_conta.mp3", opts: ["90", "80", "10"], ans: "90" },
            { q: "Subtrai:", v: "80 - 20 = ?", audio: "faz_a_conta.mp3", opts: ["60", "50", "70"], ans: "60" },
            { q: "Tira 50:", v: "100 - 50 = ?", audio: "faz_a_conta.mp3", opts: ["40", "50", "60"], ans: "50" },
            { q: "Cálculo mental:", v: "90 - 30 = ?", audio: "faz_a_conta.mp3", opts: ["50", "60", "70"], ans: "60" },
            { q: "Faz a conta:", v: "70 - 10 = ?", audio: "faz_a_conta.mp3", opts: ["50", "60", "80"], ans: "60" },
            // Problemas Simples e Lógica de 100
            { q: "Faltam 20 para 100. Sou o número:", v: "100 - 20 = ?", audio: "faz_a_conta.mp3", opts: ["80", "70", "90"], ans: "80" },
            { q: "Faltam 5 páginas para acabar um livro de 100 páginas. Em que página estou?", v: "", audio: "prob_livro_100.mp3", opts: ["90", "95", "105"], ans: "95" },
            { q: "Se eu tenho 90 cêntimos, quanto falta para 100 (um euro)?", v: "", audio: "prob_90_centimos.mp3", opts: ["5", "10", "20"], ans: "10" },
            { q: "Tinha 100 balões, voaram 10. Fico com:", v: "", audio: "prob_100_baloes.mp3", opts: ["90", "80", "110"], ans: "90" },
            // Sequências
            { q: "Conta de 10 em 10:", v: `50, 60, 70, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["80", "75", "90"], ans: "80" },
            { q: "Conta de 10 em 10:", v: `70, 80, 90, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["100", "95", "99"], ans: "100" },
            { q: "O número 99 está quase a chegar ao...", v: `98, 99, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["90", "100", "80"], ans: "100" },
            { q: "Conta de 5 em 5:", v: `85, 90, 95, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["100", "96", "99"], ans: "100" },
            { q: "Conta de 5 em 5:", v: `60, 65, 70, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["75", "80", "71"], ans: "75" },
            { q: "Qual vem depois do 89?", v: `88, 89, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["80", "90", "91"], ans: "90" },
            { q: "O que vem antes do 100?", v: `${INTERROGACAO} 100`, audio: "sequencia.mp3", opts: ["90", "99", "101"], ans: "99" },
            { q: "Qual vem antes do 70?", v: `${INTERROGACAO} 70`, audio: "sequencia.mp3", opts: ["60", "69", "71"], ans: "69" },
            { q: "Continua:", v: `58, 59, ${INTERROGACAO}`, audio: "sequencia.mp3", opts: ["60", "50", "61"], ans: "60" },
            // Maior / Menor
            { q: "Qual é o número MAIOR (>)?", v: "79 ou 97?", audio: "qual_numero_maior.mp3", opts: ["79", "97", "89"], ans: "97" },
            { q: "Qual é MENOR (<)?", v: "64 ou 46?", audio: "qual_menor.mp3", opts: ["64", "46", "Iguais"], ans: "46" },
            { q: "Qual é MAIOR (>)?", v: "85 ou 58?", audio: "qual_maior.mp3", opts: ["85", "58", "Iguais"], ans: "85" },
            { q: "O número 90 é [ ? ] que o 89.", v: "90 ___ 89", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Maior (>)" },
            { q: "O número 55 é [ ? ] que o 60.", v: "55 ___ 60", audio: "maior_menor.mp3", opts: ["Maior (>)", "Menor (<)", "Igual (=)"], ans: "Menor (<)" },
            // Dobros e Metades Finais
            { q: "Qual é a metade de 100?", v: "", audio: "metade.mp3", opts: ["50", "40", "60"], ans: "50" },
            { q: "Qual é o dobro de 50?", v: "", audio: "dobro.mp3", opts: ["25", "100", "75"], ans: "100" },
            { q: "O dobro de 40 é:", v: "40 + 40 = ?", audio: "dobro.mp3", opts: ["80", "60", "100"], ans: "80" },
            { q: "A metade de 80 é:", v: "", audio: "metade.mp3", opts: ["40", "30", "50"], ans: "40" },
            { q: "A metade de 60 é:", v: "", audio: "metade.mp3", opts: ["30", "20", "40"], ans: "30" }
        ]
    }
];