/* ==========================================================================
   QUESTOES.JS — CÁLCULO MENTAL (2.º ANO)
   Compatível com CONFIG_JOGO do template oficial + Gerador Automático
   ========================================================================== */

function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function escolherAleatoria(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

function baralharLista(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

/* --------------------------------------------------------------------------
   GERADORES POR NÍVEL
   -------------------------------------------------------------------------- */

// Nível 1: Adição e subtração até 100 SEM transporte
function gerarContaNivel1() {
    if (Math.random() < 0.5) {
        const d1 = randInt(1, 7), d2 = randInt(1, 9 - d1);
        const u1 = randInt(0, 8), u2 = randInt(1, 9 - u1);
        const a = d1 * 10 + u1;
        const b = d2 * 10 + u2;
        return {
            operacao: `${a} + ${b}`,
            resultado: a + b,
            dica: `Junta (soma) primeiro as dezenas (${d1 * 10} + ${d2 * 10}) e depois as unidades (${u1} + ${u2}).`
        };
    } else {
        const d1 = randInt(3, 9), d2 = randInt(1, d1 - 1);
        const u1 = randInt(2, 9), u2 = randInt(1, u1);
        const a = d1 * 10 + u1;
        const b = d2 * 10 + u2;
        return {
            operacao: `${a} − ${b}`,
            resultado: a - b,
            dica: `Tira (subtrai) primeiro as dezenas (${d1 * 10} − ${d2 * 10}) e depois as unidades (${u1} − ${u2}).`
        };
    }
}

// Nível 2: Adição e subtração até 100 COM transporte / empréstimo
function gerarContaNivel2() {
    if (Math.random() < 0.5) {
        const u1 = randInt(3, 9);
        const u2 = randInt(11 - u1, 9);
        const d1 = randInt(1, 6);
        const d2 = randInt(1, 8 - d1);
        const a = d1 * 10 + u1;
        const b = d2 * 10 + u2;
        return {
            operacao: `${a} + ${b}`,
            resultado: a + b,
            dica: `Junta (soma) as unidades (${u1} + ${u2} = ${u1 + u2}) e depois junta às dezenas (${d1 * 10 + d2 * 10}).`
        };
    } else {
        const u1 = randInt(0, 7);
        const u2 = randInt(u1 + 1, 9);
        const d1 = randInt(4, 9);
        const d2 = randInt(1, d1 - 2);
        const a = d1 * 10 + u1;
        const b = d2 * 10 + u2;
        return {
            operacao: `${a} − ${b}`,
            resultado: a - b,
            dica: `Tira (subtrai) primeiro ${d2 * 10} a ${a} (fica ${a - d2 * 10}) e depois tira ${u2}.`
        };
    }
}

// Nível 3: Centenas e dezenas redondas (até 3 parcelas na soma; subtração simples)
function gerarContaNivel3() {
    const tipo = randInt(1, 3);
    if (tipo === 1) {
        const c1 = randInt(1, 4) * 100;
        const c2 = randInt(1, 4) * 100;
        const d3 = randInt(1, 9) * 10;
        return {
            operacao: `${c1} + ${c2} + ${d3}`,
            resultado: c1 + c2 + d3,
            dica: `Junta primeiro as centenas (${c1} + ${c2} = ${c1 + c2}) e soma ${d3}.`
        };
    } else if (tipo === 2) {
        const a = randInt(2, 7) * 100 + escolherAleatoria([0, 50]);
        const b = randInt(1, 2) * 100 + escolherAleatoria([0, 50]);
        return {
            operacao: `${a} + ${b}`,
            resultado: a + b,
            dica: `Soma primeiro as centenas e depois junta as dezenas.`
        };
    } else {
        const a = randInt(4, 9) * 100;
        const b = randInt(1, 3) * 100 + escolherAleatoria([0, 50]);
        return {
            operacao: `${a} − ${b}`,
            resultado: a - b,
            dica: `Subtrai primeiro as centenas a ${a} e depois as dezenas.`
        };
    }
}

// Nível 4: Mistura dos 3 níveis
function gerarContaNivel4() {
    const r = randInt(1, 3);
    if (r === 1) return gerarContaNivel1();
    if (r === 2) return gerarContaNivel2();
    return gerarContaNivel3();
}

/* --------------------------------------------------------------------------
   GERADOR DAS 10 RONDAS (5 INPUT + 5 PADRÃO)
   -------------------------------------------------------------------------- */
function gerarRondasNivel(nivelId, total = 10) {
    const mapa = {
        1: gerarContaNivel1,
        2: gerarContaNivel2,
        3: gerarContaNivel3,
        4: gerarContaNivel4
    };
    const gerarBase = mapa[nivelId] || gerarContaNivel1;
    const rondas = [];
    const usadas = new Set();

    // 5 Questões INPUT (Cartão SVG colorido + Dica em Modal Pop-up)
    while (rondas.length < Math.ceil(total / 2)) {
        const c = gerarBase();
        if (!usadas.has(c.operacao)) {
            usadas.add(c.operacao);
            rondas.push({
                tipo: "input",
                operacao: c.operacao,
                correta: String(c.resultado),
                dica: { texto: c.dica } // Abre o modal pop-up
            });
        }
    }

    // 5 Questões PADRÃO (Número na span + 4 opções + Dica sempre 50-50)
    while (rondas.length < total) {
        const alvo = gerarBase();
        if (usadas.has(alvo.operacao)) continue;
        usadas.add(alvo.operacao);

        const opcoes = [alvo.operacao];
        const resultadosUsados = new Set([alvo.resultado]);
        let tentativas = 0;

        while (opcoes.length < 4 && tentativas < 60) {
            tentativas++;
            const dist = gerarBase();
            if (!resultadosUsados.has(dist.resultado) && !opcoes.includes(dist.operacao)) {
                resultadosUsados.add(dist.resultado);
                opcoes.push(dist.operacao);
            }
        }

        rondas.push({
            tipo: "padrao",
            pergunta: `
                <div class="enunciado-padrao-box">
                    <span class="enunciado-padrao-label">Descobre a operação que dá:</span>
                    <span class="numero-alvo-destaque">${alvo.resultado}</span>
                </div>
            `,
            opcoes: baralharLista(opcoes),
            correta: alvo.operacao,
            dica: { tipo: "50-50" }
        });
    }

    return baralharLista(rondas);
}

/* --------------------------------------------------------------------------
   CONFIGURAÇÃO PRINCIPAL DO TEMPLATE
   -------------------------------------------------------------------------- */
const CONFIG_JOGO = {
    subtituloMenu: "Escolhe um nível de Cálculo Mental!",
    cooldownDica: 3,
    niveis: [
        {
            id: 1,
            titulo: "Nível 1: Sem Transporte",
            subtitulo: "Adições e subtrações rápidas até 100",
            icone: "img/nivel1.svg",
            corClasse: "bg-azul",
            numQuestoes: 10
        },
        {
            id: 2,
            titulo: "Nível 2: Com Transporte",
            subtitulo: "Cálculo mental com dezenas e unidades",
            icone: "img/nivel2.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 10
        },
        {
            id: 3,
            titulo: "Nível 3: Dezenas e Centenas",
            subtitulo: "Números redondos e somas de 3 parcelas",
            icone: "img/nivel3.svg",
            corClasse: "bg-laranja",
            numQuestoes: 10
        },
        {
            id: 4,
            titulo: "Nível 4: Super Desafio",
            subtitulo: "Mistura divertida de todo o cálculo mental",
            icone: "img/nivel4.svg",
            corClasse: "bg-verde",
            numQuestoes: 10
        }
    ]
};