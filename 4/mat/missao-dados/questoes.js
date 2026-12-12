/* ==========================================================================
   GERADOR DE ÍCONES VETORIAIS (SVG) PARA OS 4 BOTÕES DO MENU INICIAL
   ========================================================================== */
function criarSvgIconeMenu(tipo) {
    let conteudo = '';

    switch (tipo) {
        case 'caule':
            // Diagrama de Caule-e-Folhas estilizado com folhas verdes
            conteudo = `
                <rect width="120" height="120" rx="26" fill="#eff6ff" />
                <rect x="24" y="22" width="72" height="76" rx="12" fill="#ffffff" stroke="#3b82f6" stroke-width="4" />
                <line x1="54" y1="22" x2="54" y2="98" stroke="#3b82f6" stroke-width="4" />
                <line x1="24" y1="44" x2="96" y2="44" stroke="#93c5fd" stroke-width="2.5" />
                <!-- Números do Caule -->
                <text x="40" y="65" font-family="sans-serif" font-size="16" font-weight="900" fill="#1e3a8a" text-anchor="middle">1</text>
                <text x="40" y="88" font-family="sans-serif" font-size="16" font-weight="900" fill="#1e3a8a" text-anchor="middle">2</text>
                <!-- Folhas (números + ícone de folha) -->
                <text x="74" y="65" font-family="sans-serif" font-size="15" font-weight="800" fill="#16a34a" text-anchor="middle">2 5</text>
                <text x="74" y="88" font-family="sans-serif" font-size="15" font-weight="800" fill="#16a34a" text-anchor="middle">0 4 8</text>
                <path d="M84,18 C98,14 106,24 98,34 C90,42 78,34 84,18 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
            `;
            break;

        case 'barras':
            // Gráfico de Barras Justapostas (duplas) colorido
            conteudo = `
                <rect width="120" height="120" rx="26" fill="#f0fdf4" />
                <rect x="20" y="22" width="80" height="76" rx="12" fill="#ffffff" stroke="#22c55e" stroke-width="4" />
                <!-- Eixos -->
                <line x1="32" y1="84" x2="90" y2="84" stroke="#64748b" stroke-width="3" stroke-linecap="round" />
                <!-- Par de Barras 1 -->
                <rect x="37" y="54" width="10" height="30" rx="2.5" fill="#3b82f6" />
                <rect x="49" y="42" width="10" height="42" rx="2.5" fill="#f59e0b" />
                <!-- Par de Barras 2 -->
                <rect x="65" y="36" width="10" height="48" rx="2.5" fill="#3b82f6" />
                <rect x="77" y="48" width="10" height="36" rx="2.5" fill="#f59e0b" />
            `;
            break;

        case 'detetive':
            // Lupa de Detetive a analisar uma tabela/gráfico de dados
            conteudo = `
                <rect width="120" height="120" rx="26" fill="#fff7ed" />
                <rect x="22" y="22" width="66" height="72" rx="12" fill="#ffffff" stroke="#f97316" stroke-width="4" />
                <line x1="34" y1="42" x2="74" y2="42" stroke="#fdba74" stroke-width="4" stroke-linecap="round" />
                <line x1="34" y1="56" x2="64" y2="56" stroke="#fdba74" stroke-width="4" stroke-linecap="round" />
                <line x1="34" y1="70" x2="54" y2="70" stroke="#ef4444" stroke-width="4" stroke-linecap="round" />
                <!-- Lupa -->
                <circle cx="72" cy="68" r="18" fill="#e0f2fe" fill-opacity="0.85" stroke="#0284c7" stroke-width="4.5" />
                <line x1="85" y1="81" x2="100" y2="96" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
            `;
            break;

        case 'acaso':
            // Roleta da sorte colorida + Dado
            conteudo = `
                <rect width="120" height="120" rx="26" fill="#faf5ff" />
                <!-- Roleta 4 setores -->
                <circle cx="56" cy="62" r="34" fill="#ffffff" stroke="#1e293b" stroke-width="3.5" />
                <path d="M56,62 L56,28 A34,34 0 0,1 90,62 Z" fill="#facc15" stroke="#1e293b" stroke-width="2" />
                <path d="M56,62 L90,62 A34,34 0 0,1 56,96 Z" fill="#3b82f6" stroke="#1e293b" stroke-width="2" />
                <path d="M56,62 L56,96 A34,34 0 0,1 22,62 Z" fill="#22c55e" stroke="#1e293b" stroke-width="2" />
                <path d="M56,62 L22,62 A34,34 0 0,1 56,28 Z" fill="#ef4444" stroke="#1e293b" stroke-width="2" />
                <circle cx="56" cy="62" r="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.5" />
                <!-- Ponteiro -->
                <polygon points="50,20 62,20 56,31" fill="#1e293b" />
                <!-- Mini Dado no canto inferior direito -->
                <rect x="74" y="70" width="28" height="28" rx="6" fill="#ffffff" stroke="#7e22ce" stroke-width="3" />
                <circle cx="82" cy="78" r="2.5" fill="#7e22ce" />
                <circle cx="88" cy="84" r="2.5" fill="#7e22ce" />
                <circle cx="94" cy="90" r="2.5" fill="#7e22ce" />
            `;
            break;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">${conteudo}</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}



function criarSvgCauleSimples({ titulo, legenda, fonte, linhas }) {
    const largura = 460;
    const alturaLinha = 32;
    const altura = 115 + linhas.length * alturaLinha;
    const eixoX = 135;

    let conteudoLinhas = '';
    linhas.forEach((linha, i) => {
        const y = 92 + i * alturaLinha;
        const folhasTexto = linha.folhas.length > 0 ? linha.folhas.join('   ') : '';
        conteudoLinhas += `
            <line x1="40" y1="${y + 8}" x2="${largura - 40}" y2="${y + 8}" stroke="#f1f5f9" stroke-width="1.5" />
            <text x="${eixoX - 22}" y="${y}" font-family="'Roboto', sans-serif" font-size="18" font-weight="900" fill="#1e3a8a" text-anchor="end">${linha.caule}</text>
            <text x="${eixoX + 22}" y="${y}" font-family="'Roboto', sans-serif" font-size="18" font-weight="700" fill="#0f172a" text-anchor="start">${folhasTexto}</text>
        `;
    });

    const topoTabela = 62;
    const baseTabela = 72 + linhas.length * alturaLinha;

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            <!-- Cabeçalhos -->
            <text x="${eixoX - 22}" y="54" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#3b82f6" text-anchor="end">Caule</text>
            <text x="${eixoX + 22}" y="54" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#3b82f6" text-anchor="start">Folhas</text>
            <line x1="40" y1="${topoTabela}" x2="${largura - 40}" y2="${topoTabela}" stroke="#3b82f6" stroke-width="2.5" />
            <line x1="${eixoX}" y1="42" x2="${eixoX}" y2="${baseTabela}" stroke="#3b82f6" stroke-width="2.5" />

            ${conteudoLinhas}

            <!-- Legenda e Fonte -->
            <rect x="36" y="${altura - 36}" width="${largura - 72}" height="24" rx="6" fill="#f8fafc" />
            <text x="46" y="${altura - 20}" font-family="'Roboto', sans-serif" font-size="11" font-weight="700" fill="#475569">Legenda: ${legenda}</text>
            <text x="${largura - 46}" y="${altura - 20}" font-family="'Roboto', sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">Fonte: ${fonte}</text>
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgCauleDuplo({
    titulo,
    grupoEsq,
    grupoDir,
    linhas,
    legenda,
    fonte,
    corEsq = '#2563eb',
    corFolhasEsq = '#1d4ed8',
    corDir = '#d97706',
    corFolhasDir = '#b45309'
}) {
    const largura = 540;
    const alturaTopo = 78;
    const alturaLinha = 34;
    const alturaRodape = 44;
    const alturaTotal = alturaTopo + linhas.length * alturaLinha + alturaRodape;

    let linhasSVG = '';
    linhas.forEach((linha, idx) => {
        const yBase = alturaTopo + idx * alturaLinha;
        const yTexto = yBase + 23;
        const fundoLinha = idx % 2 === 1 ? '#f8fafc' : '#ffffff';

        // Aceita tanto string ("6 7 9") como array ([6, 7, 9])
        const textoEsq = Array.isArray(linha.esq) ? linha.esq.join(' ') : linha.esq;
        const textoDir = Array.isArray(linha.dir) ? linha.dir.join(' ') : linha.dir;

        linhasSVG += `
            <rect x="24" y="${yBase}" width="492" height="${alturaLinha}" fill="${fundoLinha}" />
            <line x1="24" y1="${yBase + alturaLinha}" x2="516" y2="${yBase + alturaLinha}" stroke="#e2e8f0" stroke-width="1" />
            <text x="234" y="${yTexto}" font-family="sans-serif" font-size="16" font-weight="800" fill="${corFolhasEsq}" text-anchor="end">${textoEsq}</text>
            <text x="270" y="${yTexto}" font-family="sans-serif" font-size="17" font-weight="900" fill="#0f172a" text-anchor="middle">${linha.caule}</text>
            <text x="306" y="${yTexto}" font-family="sans-serif" font-size="16" font-weight="800" fill="${corFolhasDir}" text-anchor="start">${textoDir}</text>
        `;
    });

    const yRodape = alturaTopo + linhas.length * alturaLinha + 8;

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${alturaTotal}" width="${largura}" height="${alturaTotal}">
            <rect x="4" y="4" width="${largura - 8}" height="${alturaTotal - 8}" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="32" font-family="sans-serif" font-size="17" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            <text x="234" y="62" font-family="sans-serif" font-size="14" font-weight="900" fill="${corEsq}" text-anchor="end">${grupoEsq}</text>
            <text x="306" y="62" font-family="sans-serif" font-size="14" font-weight="900" fill="${corDir}" text-anchor="start">${grupoDir}</text>
            <line x1="24" y1="72" x2="516" y2="72" stroke="#475569" stroke-width="2" />

            ${linhasSVG}

            <!-- Coluna central do Caule -->
            <rect x="250" y="46" width="40" height="${alturaTopo - 46 + linhas.length * alturaLinha}" fill="#f1f5f9" fill-opacity="0.65" />
            <line x1="250" y1="46" x2="250" y2="${alturaTopo + linhas.length * alturaLinha}" stroke="${corEsq}" stroke-width="2.5" />
            <line x1="290" y1="46" x2="290" y2="${alturaTopo + linhas.length * alturaLinha}" stroke="${corDir}" stroke-width="2.5" />

            <!-- Rodapé -->
            <rect x="24" y="${yRodape}" width="492" height="26" rx="6" fill="#f8fafc" />
            <text x="34" y="${yRodape + 17}" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#334155">${legenda}</text>
            <text x="506" y="${yRodape + 17}" font-family="sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">${fonte}</text>
        </svg>
    `;

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg.trim());
}

/* ==========================================================================
   DIAGRAMAS PRÉ-GERADOS PARA AS QUESTÕES DO NÍVEL 1
   ========================================================================== */

// Diagrama 1: Simples — Idades dos membros de um clube de leitura
const SVG_CAULE_S1 = criarSvgCauleSimples({
    titulo: "Idades dos Sócios do Clube de Leitura",
    legenda: "1 | 2 = 12 anos",
    fonte: "Biblioteca Escolar",
    linhas: [
        { caule: "0", folhas: [8, 9, 9] },
        { caule: "1", folhas: [0, 1, 2, 2, 2, 5] },
        { caule: "2", folhas: [4, 8] },
        { caule: "3", folhas: [5] }
    ]
});

// Diagrama 2: Simples — Minutos diários de treino de saltos à corda
const SVG_CAULE_S2 = criarSvgCauleSimples({
    titulo: "Minutos de Treino de Saltos à Corda",
    legenda: "2 | 5 = 25 minutos",
    fonte: "Turma do 4.º B",
    linhas: [
        { caule: "1", folhas: [5, 8] },
        { caule: "2", folhas: [0, 0, 5, 5, 5, 9] },
        { caule: "3", folhas: [0, 2, 5] },
        { caule: "4", folhas: [0] }
    ]
});

// Diagrama 3: Duplo — Pontos num torneio de basquetebol (Rapazes vs. Raparigas)
const SVG_CAULE_D1 = criarSvgCauleDuplo({
    titulo: "Pontos no Torneio de Basquetebol",
    grupoEsq: "Rapazes",
    grupoDir: "Raparigas",
    legenda: "Legenda: 4 | 1 | 2 = 14 pts (Rapazes) e 12 pts (Raparigas)",
    fonte: "Fonte: Educação Física - 4.º Ano",
    linhas: [
        { caule: "1", esq: [8, 4, 2],    dir: [2, 5, 9] },
        { caule: "2", esq: [7, 3, 3, 0], dir: [1, 4, 4, 4, 8] },
        { caule: "3", esq: [5, 1],       dir: [0, 6] }
    ]
});

// Diagrama 4: Duplo — Páginas lidas por dia (4.º A vs. 4.º B)
const SVG_CAULE_D2 = criarSvgCauleDuplo({
    titulo: "Páginas Lidas por Dia",
    grupoEsq: "4.º A",
    grupoDir: "4.º B",
    legenda: "Legenda: 5 | 2 | 0 = 25 págs. (4.º A) e 20 págs. (4.º B)",
    fonte: "Fonte: Plano Nacional de Leitura",
    linhas: [
        { caule: "1", esq: [8, 8, 5, 0], dir: [2, 4, 6] },
        { caule: "2", esq: [5, 2, 0],    dir: [0, 0, 5, 8] },
        { caule: "3", esq: [4, 0],       dir: [1, 5, 9] }
    ]
});

// Diagrama 5: Duplo — Tempo (em segundos) numa corrida de obstáculos
const SVG_CAULE_D3 = criarSvgCauleDuplo({
    titulo: "Tempo na Corrida de Obstáculos (segundos)",
    grupoEsq: "Equipa Azul",
    grupoDir: "Equipa Verde",
    corEsq: "#2563eb",
    corFolhasEsq: "#1d4ed8",
    corDir: "#16a34a",
    corFolhasDir: "#15803d",
    linhas: [
        { caule: "3", esq: [9, 8],       dir: [6, 7, 9] },
        { caule: "4", esq: [5, 2, 2, 1], dir: [0, 3, 5, 8] },
        { caule: "5", esq: [4, 0],       dir: [2] }
    ],
    legenda: "Legenda: 8 | 3 | 6 = 38 s (Azul) e 36 s (Verde)",
    fonte: "Fonte: Clube Desportivo"
});

// Opções visuais para questões de escolha de diagrama (tipo: "situacao")
const OP_CAULE_109_CERTA = criarSvgCauleSimples({
    titulo: "Conjunto A", legenda: "1 | 2 = 12", fonte: "4.º Ano",
    linhas: [{ caule: "1", folhas: [2, 5, 5] }, { caule: "2", folhas: [0, 3] }]
});
const OP_CAULE_109_ERR1 = criarSvgCauleSimples({
    titulo: "Conjunto B", legenda: "1 | 2 = 12", fonte: "4.º Ano",
    linhas: [{ caule: "1", folhas: [2, 5] }, { caule: "2", folhas: [0, 3] }]
});
const OP_CAULE_109_ERR2 = criarSvgCauleSimples({
    titulo: "Conjunto C", legenda: "1 | 2 = 12", fonte: "4.º Ano",
    linhas: [{ caule: "1", folhas: [5, 2, 5] }, { caule: "2", folhas: [3, 0] }]
});
const OP_CAULE_109_ERR3 = criarSvgCauleSimples({
    titulo: "Conjunto D", legenda: "1 | 2 = 12", fonte: "4.º Ano",
    linhas: [{ caule: "1", folhas: [2, 0] }, { caule: "2", folhas: [5, 3] }]
});

const OP_CAULE_120_CERTA = criarSvgCauleSimples({
    titulo: "Diagrama 1", legenda: "2 | 4 = 24", fonte: "4.º Ano",
    linhas: [{ caule: "2", folhas: [4, 7, 9] }, { caule: "3", folhas: [1, 1, 8] }]
});
const OP_CAULE_120_ERR1 = criarSvgCauleSimples({
    titulo: "Diagrama 2", legenda: "2 | 4 = 24", fonte: "4.º Ano",
    linhas: [{ caule: "2", folhas: [9, 7, 4] }, { caule: "3", folhas: [8, 1, 1] }]
});
const OP_CAULE_120_ERR2 = criarSvgCauleSimples({
    titulo: "Diagrama 3", legenda: "2 | 4 = 24", fonte: "4.º Ano",
    linhas: [{ caule: "2", folhas: [4, 7, 9] }, { caule: "3", folhas: [1, 8] }]
});
const OP_CAULE_120_ERR3 = criarSvgCauleSimples({
    titulo: "Diagrama 4", legenda: "2 | 4 = 24", fonte: "4.º Ano",
    linhas: [{ caule: "2", folhas: [1, 1, 8] }, { caule: "3", folhas: [4, 7, 9] }]
});


/* ==========================================================================
   GERADOR DE SVG: GRÁFICOS DE BARRAS DUPLOS (JUSTAPOSTAS)
   ========================================================================== */
function criarSvgBarrasJustapostas({ titulo, legendaA, legendaB, fonte, dados, maxY = 25, passo = 5 }) {
    const largura = 540;
    const altura = 310;
    const margemEsq = 55;
    const margemBase = 235;
    const alturaUtil = 155;
    const larguraGrupo = (largura - margemEsq - 25) / dados.length;

    let linhasGrelha = '';
    for (let v = 0; v <= maxY; v += passo) {
        const y = margemBase - (v / maxY) * alturaUtil;
        linhasGrelha += `
            <line x1="${margemEsq}" y1="${y}" x2="${largura - 20}" y2="${y}" stroke="#e2e8f0" stroke-width="1.5" />
            <text x="${margemEsq - 10}" y="${y + 4}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end">${v}</text>
        `;
    }

    let barrasSvg = '';
    dados.forEach((item, i) => {
        const centroX = margemEsq + i * larguraGrupo + larguraGrupo / 2;
        const altA = (item.a / maxY) * alturaUtil;
        const altB = (item.b / maxY) * alturaUtil;
        const largBarra = Math.min(28, (larguraGrupo - 18) / 2);

        barrasSvg += `
            <!-- Barra A (Azul) -->
            <rect x="${centroX - largBarra - 2}" y="${margemBase - altA}" width="${largBarra}" height="${altA}" rx="4" fill="#3b82f6" />
            <text x="${centroX - largBarra / 2 - 2}" y="${margemBase - altA - 5}" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#1e3a8a" text-anchor="middle">${item.a}</text>

            <!-- Barra B (Laranja) -->
            <rect x="${centroX + 2}" y="${margemBase - altB}" width="${largBarra}" height="${altB}" rx="4" fill="#f59e0b" />
            <text x="${centroX + largBarra / 2 + 2}" y="${margemBase - altB - 5}" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#92400e" text-anchor="middle">${item.b}</text>

            <!-- Categoria no eixo X -->
            <text x="${centroX}" y="${margemBase + 20}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="800" fill="#1e293b" text-anchor="middle">${item.categoria}</text>
        `;
    });

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            <!-- Legenda -->
            <rect x="85" y="42" width="14" height="14" rx="3" fill="#3b82f6" />
            <text x="105" y="54" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#334155">${legendaA}</text>
            <rect x="295" y="42" width="14" height="14" rx="3" fill="#f59e0b" />
            <text x="315" y="54" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#334155">${legendaB}</text>

            <!-- Eixo Y e Grelha -->
            ${linhasGrelha}
            <line x1="${margemEsq}" y1="75" x2="${margemEsq}" y2="${margemBase}" stroke="#64748b" stroke-width="2" />
            <line x1="${margemEsq}" y1="${margemBase}" x2="${largura - 20}" y2="${margemBase}" stroke="#64748b" stroke-width="2" />
            
            ${barrasSvg}

            <!-- Fonte -->
            <rect x="28" y="${altura - 34}" width="${largura - 56}" height="22" rx="6" fill="#f8fafc" />
            <text x="${largura - 38}" y="${altura - 19}" font-family="'Roboto', sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">Fonte: ${fonte}</text>
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ==========================================================================
   GRÁFICOS PRÉ-GERADOS PARA AS QUESTÕES DO NÍVEL 2
   ========================================================================== */

// Gráfico 1: Preferências pela Visita de Estudo (inspirado nas AE do 4.º Ano)
const SVG_BARRAS_1 = criarSvgBarrasJustapostas({
    titulo: "Preferências pela Visita de Estudo",
    legendaA: "Jardim Zoológico",
    legendaB: "Pavilhão do Conhecimento",
    fonte: "Escola da Professora Manuela",
    maxY: 25,
    passo: 5,
    dados: [
        { categoria: "1.º ano", a: 20, b: 8 },
        { categoria: "2.º ano", a: 15, b: 12 },
        { categoria: "3.º ano", a: 10, b: 18 },
        { categoria: "4.º ano", a: 9,  b: 22 }
    ]
});

// Gráfico 2: Desportos Favoritos por Género
const SVG_BARRAS_2 = criarSvgBarrasJustapostas({
    titulo: "Desporto Favorito no 4.º Ano",
    legendaA: "Rapazes",
    legendaB: "Raparigas",
    fonte: "Clube Desportivo Escolar",
    maxY: 20,
    passo: 4,
    dados: [
        { categoria: "Futebol",    a: 18, b: 6 },
        { categoria: "Natação",    a: 10, b: 14 },
        { categoria: "Basquetebol",   a: 12, b: 12 },
        { categoria: "Atletismo",  a: 8,  b: 16 }
    ]
});

// Gráfico 3: Recolha de Embalagens para Reciclagem (1.º vs 2.º Período)
const SVG_BARRAS_3 = criarSvgBarrasJustapostas({
    titulo: "Embalagens Recolhidas para Reciclagem",
    legendaA: "1.º Período",
    legendaB: "2.º Período",
    fonte: "Projeto Eco-Escolas",
    maxY: 50,
    passo: 10,
    dados: [
        { categoria: "4.º A", a: 30, b: 45 },
        { categoria: "4.º B", a: 40, b: 35 },
        { categoria: "4.º C", a: 25, b: 50 },
        { categoria: "4.º D", a: 35, b: 40 }
    ]
});

// Gráfico 4: Meio de Transporte para a Escola (Dias de Sol vs. Dias de Chuva)
const SVG_BARRAS_4 = criarSvgBarrasJustapostas({
    titulo: "Transporte Usado para Ir à Escola",
    legendaA: "Dias de Sol",
    legendaB: "Dias de Chuva",
    fonte: "Inquérito às Famílias - 4.º Ano",
    maxY: 30,
    passo: 5,
    dados: [
        { categoria: "A pé",        a: 24, b: 6 },
        { categoria: "Carro",       a: 14, b: 28 },
        { categoria: "Autocarro",   a: 12, b: 16 },
        { categoria: "Bicicleta",   a: 10, b: 0 }
    ]
});

// Mini-gráficos para questões de seleção visual (tipo: "situacao")
const OP_BARRAS_209_CERTA = criarSvgBarrasJustapostas({
    titulo: "Gráfico A", legendaA: "4.º A", legendaB: "4.º B", fonte: "Biblioteca", maxY: 15, passo: 5,
    dados: [{ categoria: "Aventura", a: 12, b: 8 }, { categoria: "Banda Desenhada", a: 6, b: 14 }]
});
const OP_BARRAS_209_ERR1 = criarSvgBarrasJustapostas({
    titulo: "Gráfico B", legendaA: "4.º A", legendaB: "4.º B", fonte: "Biblioteca", maxY: 15, passo: 5,
    dados: [{ categoria: "Aventura", a: 8, b: 12 }, { categoria: "Banda Desenhada", a: 14, b: 6 }]
});
const OP_BARRAS_209_ERR2 = criarSvgBarrasJustapostas({
    titulo: "Gráfico C", legendaA: "4.º A", legendaB: "4.º B", fonte: "Biblioteca", maxY: 15, passo: 5,
    dados: [{ categoria: "Aventura", a: 12, b: 14 }, { categoria: "Banda Desenhada", a: 6, b: 8 }]
});
const OP_BARRAS_209_ERR3 = criarSvgBarrasJustapostas({
    titulo: "Gráfico D", legendaA: "4.º A", legendaB: "4.º B", fonte: "Biblioteca", maxY: 15, passo: 5,
    dados: [{ categoria: "Aventura", a: 10, b: 8 }, { categoria: "Banda Desenhada", a: 6, b: 10 }]
});

const OP_BARRAS_220_CERTA = criarSvgBarrasJustapostas({
    titulo: "Opção 1", legendaA: "Manhã", legendaB: "Tarde", fonte: "Cantina", maxY: 20, passo: 5,
    dados: [{ categoria: "Maçã", a: 15, b: 10 }, { categoria: "Banana", a: 5, b: 18 }]
});
const OP_BARRAS_220_ERR1 = criarSvgBarrasJustapostas({
    titulo: "Opção 2", legendaA: "Manhã", legendaB: "Tarde", fonte: "Cantina", maxY: 20, passo: 5,
    dados: [{ categoria: "Maçã", a: 10, b: 15 }, { categoria: "Banana", a: 18, b: 5 }]
});
const OP_BARRAS_220_ERR2 = criarSvgBarrasJustapostas({
    titulo: "Opção 3", legendaA: "Manhã", legendaB: "Tarde", fonte: "Cantina", maxY: 20, passo: 5,
    dados: [{ categoria: "Maçã", a: 15, b: 18 }, { categoria: "Banana", a: 5, b: 10 }]
});
const OP_BARRAS_220_ERR3 = criarSvgBarrasJustapostas({
    titulo: "Opção 4", legendaA: "Manhã", legendaB: "Tarde", fonte: "Cantina", maxY: 20, passo: 5,
    dados: [{ categoria: "Maçã", a: 15, b: 5 }, { categoria: "Banana", a: 10, b: 18 }]
});

/* ==========================================================================
   GERADORES DE SVG: TABELAS DE REGISTO E INFOGRÁFICOS (NÍVEL 3)
   ========================================================================== */

function criarSvgTabelaDados({ titulo, colunas, linhas, fonte }) {
    const largura = 520;
    const alturaLinha = 30;
    const altura = 108 + linhas.length * alturaLinha;
    const largCol = (largura - 56) / colunas.length;

    let cabecalhoSvg = '';
    colunas.forEach((col, i) => {
        const x = 28 + i * largCol + largCol / 2;
        cabecalhoSvg += `
            <text x="${x}" y="62" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">${col}</text>
        `;
    });

    let linhasSvg = '';
    linhas.forEach((linha, r) => {
        const yTopo = 74 + r * alturaLinha;
        const fundo = r % 2 === 0 ? '#ffffff' : '#f8fafc';
        linhasSvg += `<rect x="28" y="${yTopo}" width="${largura - 56}" height="${alturaLinha}" fill="${fundo}" />`;
        linha.forEach((celula, c) => {
            const x = 28 + c * largCol + largCol / 2;
            const isDestaque = typeof celula === 'object' && celula.destaque;
            const texto = typeof celula === 'object' ? celula.texto : celula;
            const corTexto = isDestaque ? '#dc2626' : '#1e293b';
            const peso = isDestaque ? '900' : '700';

            // Se for coluna de contagem por risquinhos (apenas '|' e espaços), desenha grupos de 5 reais
            if (/^[|\s]+$/.test(texto) && texto.includes('|')) {
                const grupos = texto.trim().split(/\s+/);
                const larguraGrupo = 22;
                const espacoGrupos = 10;
                const larguraTotal = grupos.length * larguraGrupo + (grupos.length - 1) * espacoGrupos;
                let xAtual = x - larguraTotal / 2;

                grupos.forEach(grupo => {
                    const qtd = grupo.length;
                    const tracosVisiveis = qtd === 5 ? 4 : qtd;
                    for (let t = 0; t < tracosVisiveis; t++) {
                        const tx = xAtual + t * 5;
                        linhasSvg += `<line x1="${tx}" y1="${yTopo + 8}" x2="${tx}" y2="${yTopo + 22}" stroke="#1e293b" stroke-width="2" stroke-linecap="round" />`;
                    }
                    // Se o grupo tiver 5, desenha o 5.º traço a cortar na diagonal!
                    if (qtd === 5) {
                        linhasSvg += `<line x1="${xAtual - 3}" y1="${yTopo + 20}" x2="${xAtual + 18}" y2="${yTopo + 10}" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" />`;
                    }
                    xAtual += tracosVisiveis * 5 + espacoGrupos;
                });
            } else {
                linhasSvg += `
                    <text x="${x}" y="${yTopo + 20}" font-family="'Roboto', sans-serif" font-size="13" font-weight="${peso}" fill="${corTexto}" text-anchor="middle">${texto}</text>
                `;
            }
        });
    });

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            <!-- Cabeçalho da Tabela -->
            <rect x="28" y="42" width="${largura - 56}" height="32" rx="6" fill="#d97706" />
            ${cabecalhoSvg}

            <!-- Linhas -->
            ${linhasSvg}
            <rect x="28" y="42" width="${largura - 56}" height="${32 + linhas.length * alturaLinha}" rx="6" fill="none" stroke="#d97706" stroke-width="2" />

            <!-- Fonte -->
            <text x="${largura - 32}" y="${altura - 12}" font-family="'Roboto', sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">Fonte: ${fonte}</text>
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgInfograficoAgua() {
    const largura = 540;
    const altura = 270;
    const itens = [
        { nome: "1 kg de Carne de Vaca", litros: "15 400 L", larguraBarra: 265, cor: "#ef4444" },
        { nome: "1 kg de Queijo",        litros: "5 000 L",  larguraBarra: 115, cor: "#f59e0b" },
        { nome: "1 kg de Frango",        litros: "4 300 L",  larguraBarra: 98,  cor: "#3b82f6" },
        { nome: "1 Litro de Leite",      litros: "1 000 L",  larguraBarra: 35,  cor: "#10b981" }
    ];

    let barrasSvg = '';
    itens.forEach((item, i) => {
        const y = 76 + i * 40;
        barrasSvg += `
            <text x="32" y="${y + 16}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="800" fill="#1e293b">${item.nome}</text>
            <rect x="195" y="${y}" width="${item.larguraBarra}" height="24" rx="6" fill="${item.cor}" />
            <text x="${195 + item.larguraBarra + 8}" y="${y + 16}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="${item.cor}">${item.litros}</text>
        `;
    });

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#0369a1" text-anchor="middle">A Água Invisível nos Alimentos</text>
            <text x="${largura / 2}" y="48" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#475569" text-anchor="middle">Litros de água necessários para produzir cada alimento</text>
            ${barrasSvg}
            <text x="${largura - 28}" y="${altura - 12}" font-family="'Roboto', sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">Fonte: Pegada Hídrica (Adaptado AE 4.º Ano)</text>
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgGraficoEnganador() {
    // Gráfico cujo eixo Y começa em 90 em vez de 0 para exagerar uma diferença pequena
    const largura = 500;
    const altura = 260;
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#fca5a5" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#991b1b" text-anchor="middle">Vendas de Sumos na Cantina (Unidades)</text>
            
            <!-- Eixo Y cortado (começa em 90!) -->
            <line x1="80" y1="60" x2="80" y2="205" stroke="#64748b" stroke-width="2" />
            <line x1="80" y1="205" x2="440" y2="205" stroke="#64748b" stroke-width="2" />
            
            <text x="70" y="209" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#dc2626" text-anchor="end">90</text>
            <text x="70" y="138" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end">95</text>
            <text x="70" y="68"  font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="end">100</text>

            <!-- Barra Sumo A (92 unidades -> altura minúscula visualmente) -->
            <rect x="145" y="177" width="65" height="28" rx="4" fill="#94a3b8" />
            <text x="177" y="170" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#334155" text-anchor="middle">92</text>
            <text x="177" y="225" font-family="'Roboto', sans-serif" font-size="13" font-weight="800" fill="#1e293b" text-anchor="middle">Sumo Laranja</text>

            <!-- Barra Sumo B (98 unidades -> parece 4 vezes maior!) -->
            <rect x="305" y="92" width="65" height="113" rx="4" fill="#f59e0b" />
            <text x="337" y="85" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#b45309" text-anchor="middle">98</text>
            <text x="337" y="225" font-family="'Roboto', sans-serif" font-size="13" font-weight="800" fill="#1e293b" text-anchor="middle">Sumo Maçã</text>

            <text x="${largura - 24}" y="${altura - 10}" font-family="'Roboto', sans-serif" font-size="11" font-style="italic" fill="#64748b" text-anchor="end">Fonte: Registo Semanal</text>
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ==========================================================================
   VISUAIS PRÉ-GERADOS PARA O NÍVEL 3
   ========================================================================== */

// Tabela 1: Horas de sono por noite (contém gralha / valor atípico: 28 horas!)
const SVG_TABELA_SONO = criarSvgTabelaDados({
    titulo: "Horas de Sono por Noite (Registo Bruto)",
    colunas: ["Aluno", "Horas de Sono", "Aluno", "Horas de Sono"],
    fonte: "Turma do 4.º A",
    linhas: [
        ["Ana",    "9 horas",  "João",   "10 horas"],
        ["Beatriz","10 horas", "Lucas",  "28 horas"],
        ["Carlos", "9 horas",  "Marta",  "9 horas"],
        ["Diogo",  "8 horas",  "Nuno",   "9 horas"]
    ]
});

// Tabela 2: Altura dos alunos em centímetros (contém gralha de digitação: 14 cm!)
const SVG_TABELA_ALTURA = criarSvgTabelaDados({
    titulo: "Altura dos Alunos da Equipa de Ginástica",
    colunas: ["Atleta", "Altura (cm)", "Atleta", "Altura (cm)"],
    fonte: "Ficha Médica Escolar",
    linhas: [
        ["Inês",   "138 cm", "Rui",    "142 cm"],
        ["Pedro",  "140 cm", "Sofia",  "14 cm"],
        ["Tiago",  "138 cm", "Vera",   "141 cm"]
    ]
});

// Tabela 3: Número de irmãos (Frequências absolutas para cálculo da moda e total)
const SVG_TABELA_IRMAOS = criarSvgTabelaDados({
    titulo: "Número de Irmãos dos Alunos do 4.º C",
    colunas: ["N.º de Irmãos", "Contagem", "Frequência Absoluta"],
    fonte: "Inquérito da Turma - 4.º C",
    linhas: [
        ["0 irmãos", "||||",           "4"],
        ["1 irmão",  "||||| ||||| ||", "12"],
        ["2 irmãos", "||||| |",        "6"],
        ["3 irmãos", "||",             "2"]
    ]
});

// Tabela 4: Temperatura máxima registada numa semana (com valor atípico)
const SVG_TABELA_TEMP = criarSvgTabelaDados({
    titulo: "Temperatura Máxima na Semana (°C)",
    colunas: ["Dia", "Temp. (°C)", "Dia", "Temp. (°C)"],
    fonte: "Estação Meteorológica da Escola",
    linhas: [
        ["Segunda", "21 °C", "Quinta",  "22 °C"],
        ["Terça",   "22 °C", "Sexta",   "8 °C"],
        ["Quarta",  "20 °C", "Sábado",  "22 °C"]
    ]
});

const SVG_INFO_AGUA = criarSvgInfograficoAgua();
const SVG_GRAFICO_ENGANADOR = criarSvgGraficoEnganador();


/* ==========================================================================
   GERADORES DE SVG: SACOS DE BERLINDES E ROLETAS (NÍVEL 4 - PROBABILIDADES)
   ========================================================================== */

function criarSvgSacoBerlindes({ titulo, bolas, mostrarLegenda = true }) {
    // bolas: array de { cor: '#ef4444', nome: 'Vermelhas', qtd: 3 }
    const largura = 480;
    const altura = 260;

    // Expandir lista individual de berlindes
    const listaBolas = [];
    bolas.forEach(grupo => {
        for (let i = 0; i < grupo.qtd; i++) {
            listaBolas.push(grupo.cor);
        }
    });

    // Posições fixas bem distribuídas no interior do saco (até 12 berlindes)
    const posicoes = [
        [135, 195], [170, 195], [205, 195], [240, 195],
        [125, 162], [160, 162], [195, 162], [230, 162],
        [142, 130], [178, 130], [214, 130], [178, 98]
    ];

    let bolasSvg = '';
    listaBolas.forEach((cor, idx) => {
        if (idx < posicoes.length) {
            const [cx, cy] = posicoes[idx];
            bolasSvg += `
                <circle cx="${cx}" cy="${cy}" r="14" fill="${cor}" stroke="#1e293b" stroke-width="2" />
                <circle cx="${cx - 4}" cy="${cy - 4}" r="3.5" fill="#ffffff" fill-opacity="0.55" />
            `;
        }
    });

    let legendaSvg = '';
    if (mostrarLegenda) {
        bolas.forEach((grupo, i) => {
            const y = 92 + i * 34;
            legendaSvg += `
                <rect x="295" y="${y - 14}" width="155" height="26" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" />
                <circle cx="312" cy="${y - 1}" r="8" fill="${grupo.cor}" stroke="#1e293b" stroke-width="1.5" />
                <text x="328" y="${y + 4}" font-family="'Roboto', sans-serif" font-size="13" font-weight="800" fill="#1e293b">${grupo.nome}: ${grupo.qtd}</text>
            `;
        });
    }

    const centroSacoX = mostrarLegenda ? 185 : 240;
    const deslocamentoX = mostrarLegenda ? 0 : 55;

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            <g transform="translate(${deslocamentoX}, 0)">
                <!-- Corpo do Saco -->
                <path d="M148,66 L222,66 L205,82 C255,95 270,155 262,202 C258,218 242,224 185,224 C128,224 112,218 108,202 C100,155 115,95 165,82 Z" 
                      fill="#fef3c7" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round" />
                <!-- Cordão do Saco -->
                <line x1="158" y1="81" x2="212" y2="81" stroke="#dc2626" stroke-width="4" stroke-linecap="round" />
                ${bolasSvg}
            </g>

            ${legendaSvg}
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgRoleta({ titulo, setores }) {
    // setores: array de cores para fatias iguais (ex.: 4, 6 ou 8 setores)
    const largura = 460;
    const altura = 250;
    const cx = 230;
    const cy = 138;
    const r = 82;
    const total = setores.length;

    let fatiasSvg = '';
    for (let i = 0; i < total; i++) {
        const angIni = (i * 2 * Math.PI) / total - Math.PI / 2;
        const angFim = ((i + 1) * 2 * Math.PI) / total - Math.PI / 2;
        const x1 = cx + r * Math.cos(angIni);
        const y1 = cy + r * Math.sin(angIni);
        const x2 = cx + r * Math.cos(angFim);
        const y2 = cy + r * Math.sin(angFim);
        const largeArc = total === 1 ? 1 : 0;

        fatiasSvg += `
            <path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z"
                  fill="${setores[i]}" stroke="#1e293b" stroke-width="2.5" />
        `;
    }

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">
            <rect width="100%" height="100%" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="3" />
            <text x="${largura / 2}" y="28" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>
            
            ${fatiasSvg}
            <circle cx="${cx}" cy="${cy}" r="11" fill="#ffffff" stroke="#1e293b" stroke-width="3" />
            <!-- Ponteiro superior -->
            <polygon points="${cx - 10},44 ${cx + 10},44 ${cx},64" fill="#ef4444" stroke="#1e293b" stroke-width="2" />
        </svg>
    `.trim();

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ==========================================================================
   VISUAIS PRÉ-GERADOS PARA AS QUESTÕES DO NÍVEL 4
   ========================================================================== */

// Saco 1: 8 Azuis, 2 Vermelhas, 0 Verdes (10 bolas)
const SVG_SACO_1 = criarSvgSacoBerlindes({
    titulo: "Saco de Berlindes da Turma",
    bolas: [
        { cor: "#3b82f6", nome: "Azuis",     qtd: 8 },
        { cor: "#ef4444", nome: "Vermelhas", qtd: 2 },
        { cor: "#22c55e", nome: "Verdes",    qtd: 0 }
    ]
});

// Saco 2: 5 Amarelas e 5 Roxas (Igualmente provável)
const SVG_SACO_2 = criarSvgSacoBerlindes({
    titulo: "Saco de Fichas Coloridas",
    bolas: [
        { cor: "#facc15", nome: "Amarelas", qtd: 5 },
        { cor: "#a855f7", nome: "Roxas",    qtd: 5 }
    ]
});

// Saco 3: Só 10 bolas laranjas (Acontecimento certo)
const SVG_SACO_3 = criarSvgSacoBerlindes({
    titulo: "Saco Surpresa da Festa",
    bolas: [
        { cor: "#f97316", nome: "Laranjas", qtd: 10 },
        { cor: "#3b82f6", nome: "Azuis",    qtd: 0 }
    ]
});

// Roleta 1: 8 setores iguais (6 verdes, 1 azul, 1 amarela)
const SVG_ROLETA_1 = criarSvgRoleta({
    titulo: "Roleta da Feira da Matemática (8 setores iguais)",
    setores: ["#22c55e", "#22c55e", "#3b82f6", "#22c55e", "#22c55e", "#facc15", "#22c55e", "#22c55e"]
});

// Roleta 2: 6 setores iguais (3 vermelhos e 3 azuis -> igualmente provável)
const SVG_ROLETA_2 = criarSvgRoleta({
    titulo: "Roleta Bicolor (6 setores iguais)",
    setores: ["#ef4444", "#3b82f6", "#ef4444", "#3b82f6", "#ef4444", "#3b82f6"]
});

// Opções visuais para questões de seleção de saco (tipo: "situacao")
const OP_SACO_405_A = criarSvgSacoBerlindes({
    titulo: "Saco A", mostrarLegenda: false,
    bolas: [{ cor: "#ef4444", nome: "V", qtd: 1 }, { cor: "#3b82f6", nome: "A", qtd: 9 }]
});
const OP_SACO_405_B = criarSvgSacoBerlindes({
    titulo: "Saco B", mostrarLegenda: false,
    bolas: [{ cor: "#ef4444", nome: "V", qtd: 5 }, { cor: "#3b82f6", nome: "A", qtd: 5 }]
});
const OP_SACO_405_C = criarSvgSacoBerlindes({
    titulo: "Saco C", mostrarLegenda: false,
    bolas: [{ cor: "#ef4444", nome: "V", qtd: 0 }, { cor: "#3b82f6", nome: "A", qtd: 10 }]
});
const OP_SACO_405_D = criarSvgSacoBerlindes({
    titulo: "Saco D", mostrarLegenda: false,
    bolas: [{ cor: "#ef4444", nome: "V", qtd: 10 }]
});

const OP_ROLETA_415_A = criarSvgRoleta({
    titulo: "Roleta 1",
    setores: ["#facc15", "#facc15", "#facc15", "#3b82f6"] // 3/4 amarelo (Provável)
});
const OP_ROLETA_415_B = criarSvgRoleta({
    titulo: "Roleta 2",
    setores: ["#facc15", "#3b82f6", "#3b82f6", "#3b82f6"] // 1/4 amarelo (Improvável)
});
const OP_ROLETA_415_C = criarSvgRoleta({
    titulo: "Roleta 3",
    setores: ["#3b82f6", "#3b82f6", "#3b82f6", "#3b82f6"] // 0/4 amarelo (Impossível)
});
const OP_ROLETA_415_D = criarSvgRoleta({
    titulo: "Roleta 4",
    setores: ["#facc15", "#facc15", "#3b82f6", "#3b82f6"] // 2/4 amarelo (Igualmente provável)
});


/* ==========================================================================
   CONFIGURAÇÃO DO JOGO — NÍVEL 1 (CAULE-E-FOLHAS) — 20 QUESTÕES
   ========================================================================== */
const CONFIG_JOGO = {
    id: "matematica-4ano-dados",
    titulo: "Missão Dados",
    subtituloMenu: "Analisa gráficos e tabelas, descobre pistas e domina os dados!",
    cooldownDica: 3,
    niveis: [
        {
            id: 1,
            titulo: "Caule-e-Folhas",
            subtitulo: "Ler e comparar conjuntos de dados",
            icone: criarSvgIconeMenu('caule'),
            corClasse: "bg-azul",
            numQuestoes: 10,
            perguntas: [
                // --- BLOCO 1: Diagrama Simples S1 (Idades Clube de Leitura) ---
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Observa o diagrama sobre as idades dos sócios do Clube de Leitura.\n Quantos sócios têm exatamente 12 anos?",
                    imagemPergunta: SVG_CAULE_S1,
                    proporcaoPergunta: "auto",
                    dica: "Procura o caule 1 (dezena 10) e conta quantas vezes aparece a folha 2.",
                    opcoes: ["3 sócios", "2 sócios", "1 sócio", "6 sócios"],
                    correta: "3 sócios"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "No Clube de Leitura, qual é a idade do sócio mais novo e do sócio mais velho?",
                    imagemPergunta: SVG_CAULE_S1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["8 anos e 35 anos", "9 anos e 35 anos", "8 anos e 28 anos", "10 anos e 35 anos"],
                    correta: "8 anos e 35 anos"
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Quantos sócios tem, ao todo, o Clube de Leitura?",
                    imagemPergunta: SVG_CAULE_S1,
                    proporcaoPergunta: "auto",
                    dica: "Cada folha representa um sócio. Conta todas as folhas do diagrama (3 + 6 + 2 + 1).",
                    opcoes: ["12 sócios", "16 sócios", "4 sócios", "10 sócios"],
                    correta: "12 sócios"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-amarelo'>moda</span> das idades dos sócios do Clube de Leitura?",
                    imagemPergunta: SVG_CAULE_S1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["12 anos", "9 anos", "22 anos", "35 anos"],
                    correta: "12 anos"
                },

                // --- BLOCO 2: Diagrama Simples S2 (Treino Saltos à Corda) ---
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Observa os minutos de treino de saltos à corda no 4.º B.\n Quantos alunos treinaram 25 minutos ou mais?",
                    imagemPergunta: SVG_CAULE_S2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["8 alunos", "4 alunos", "6 alunos", "12 alunos"],
                    correta: "8 alunos"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-amarelo'>diferença</span> de minutos entre o aluno que treinou mais tempo e o que treinou menos tempo?",
                    imagemPergunta: SVG_CAULE_S2,
                    proporcaoPergunta: "auto",
                    dica: "Calcula a amplitude: maior valor (40 minutos) menos o menor valor (15 minutos).",
                    opcoes: ["25 minutos", "35 minutos", "15 minutos", "30 minutos"],
                    correta: "25 minutos"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-badge'>moda</span> do tempo de treino na turma do 4.º B?",
                    imagemPergunta: SVG_CAULE_S2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["25 minutos", "20 minutos", "30 minutos", "15 minutos"],
                    correta: "25 minutos"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Quantos alunos participaram neste registo de treino do 4.º B?",
                    imagemPergunta: SVG_CAULE_S2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["12 alunos", "10 alunos", "14 alunos", "4 alunos"],
                    correta: "12 alunos"
                },

                // --- BLOCO 3: Construção / Identificação Visual (tipo: "situacao") ---
                {
					id: 109,
					tipo: "situacao",
					proporcao: "auto",
					mostrarLegenda: false,
					pergunta: "Qual destes diagramas representa corretamente as idades?\n <span class='destaque-badge'>15, 23, 12, 20 e 15</span>",
					dica: { tipo: "50-50" },
					opcoesImagem: [
						{ img: OP_CAULE_109_CERTA, alt: "Caule 1: 2, 5, 5 | Caule 2: 0, 3", valor: "Conjunto A" },
						{ img: OP_CAULE_109_ERR1,  alt: "Caule 1: 2, 5 | Caule 2: 0, 3",    valor: "Conjunto B" },
						{ img: OP_CAULE_109_ERR2,  alt: "Caule 1: 5, 2, 5 | Caule 2: 3, 0", valor: "Conjunto C" },
						{ img: OP_CAULE_109_ERR3,  alt: "Caule 1: 2, 0 | Caule 2: 5, 3",    valor: "Conjunto D" }
					],
					correta: "Conjunto A"
				},

                // --- BLOCO 4: Diagrama Duplo D1 (Torneio de Basquetebol) ---
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-amarelo'>diagrama de caule-e-folhas duplo</span> sobre o Torneio de Basquetebol.\n Qual foi a pontuação máxima obtida pelas raparigas?",
                    imagemPergunta: SVG_CAULE_D1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["36 pontos", "35 pontos", "63 pontos", "28 pontos"],
                    correta: "36 pontos"
                },
                {
                    id: 111,
                    tipo: "padrao",
                    pergunta: "No Torneio de Basquetebol, como se lê o valor mais à <span class='destaque-texto-verde'>esquerda</span> na linha do caule 1 (lado dos Rapazes)?",
                    imagemPergunta: SVG_CAULE_D1,
                    proporcaoPergunta: "auto",
                    dica: "No lado esquerdo, o caule continua a ser o algarismo das dezenas (1) e a folha é o das unidades (8).",
                    opcoes: ["18 pontos", "81 pontos", "12 pontos", "14 pontos"],
                    correta: "18 pontos"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "No grupo das Raparigas, qual é a <span class='destaque-amarelo'>moda</span> das pontuações?",
                    imagemPergunta: SVG_CAULE_D1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["24 pontos", "23 pontos", "14 pontos", "4 pontos"],
                    correta: "24 pontos"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Quantos participantes jogaram ao todo no Torneio de Basquetebol (Rapazes e Raparigas)?",
                    imagemPergunta: SVG_CAULE_D1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["19 participantes", "9 participantes", "10 participantes", "22 participantes"],
                    correta: "19 participantes"
                },

                // --- BLOCO 5: Diagrama Duplo D2 (Páginas Lidas por Dia) ---
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Compara os alunos do 4.º A e do 4.º B.\n Quantos alunos do 4.º B leram mais de 30 páginas num dia?",
                    imagemPergunta: SVG_CAULE_D2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["3 alunos", "2 alunos", "5 alunos", "1 aluno"],
                    correta: "3 alunos"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-texto-vermelho'>diferença</span> entre o maior número de páginas lidas no 4.º B e o maior número de páginas lidas no 4.º A?",
                    imagemPergunta: SVG_CAULE_D2,
                    proporcaoPergunta: "auto",
                    dica: "Compara o valor máximo do 4.º B (39 páginas) com o valor máximo do 4.º A (34 páginas).",
                    opcoes: ["5 páginas", "9 páginas", "4 páginas", "15 páginas"],
                    correta: "5 páginas"
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "No <span class='destaque-fundo-azul'>4.º A</span>, quantos alunos leram menos de 20 páginas por dia?",
                    imagemPergunta: SVG_CAULE_D2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["4 alunos", "3 alunos", "7 alunos", "2 alunos"],
                    correta: "4 alunos"
                },

                // --- BLOCO 6: Diagrama Duplo D3 (Corrida de Obstáculos) ---
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Na corrida de obstáculos (onde ganha quem demorar menos tempo), qual foi o melhor tempo da <span class='destaque-fundo'>Equipa Verde</span>?",
                    imagemPergunta: SVG_CAULE_D3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["36 segundos", "38 segundos", "52 segundos", "54 segundos"],
                    correta: "36 segundos"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    pergunta: "Quantos atletas da <span class='destaque-fundo-azul'>Equipa Azul</span> demoraram exatamente 42 segundos?",
                    imagemPergunta: SVG_CAULE_D3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["2 atletas", "1 atleta", "4 atletas", "0 atletas"],
                    correta: "2 atletas"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Quantos atletas participaram na corrida pela <span class='destaque-fundo-azul'>Equipa Azul</span>?",
                    imagemPergunta: SVG_CAULE_D3,
                    proporcaoPergunta: "auto",
                    dica: "Conta apenas as folhas do lado esquerdo (Equipa Azul): 2 + 4 + 2.",
                    opcoes: ["8 atletas", "16 atletas", "10 atletas", "6 atletas"],
                    correta: "8 atletas"
                },

                // --- BLOCO 7: Construção / Identificação Visual 2 (tipo: "situacao") ---
                {
					id: 120,
					tipo: "situacao",
					proporcao: "auto",
					mostrarLegenda: false,
					pergunta: "Clica no diagrama que organiza corretamente os números:\n <span class='destaque-badge'>31, 27, 38, 24, 31 e 29</span>",
					dica: { tipo: "highlight" },
					opcoesImagem: [
						{ img: OP_CAULE_120_CERTA, alt: "Caule 2: 4, 7, 9 | Caule 3: 1, 1, 8", valor: "Diagrama 1" },
						{ img: OP_CAULE_120_ERR1,  alt: "Caule 2: 9, 7, 4 | Caule 3: 8, 1, 1", valor: "Diagrama 2" },
						{ img: OP_CAULE_120_ERR2,  alt: "Caule 2: 4, 7, 9 | Caule 3: 1, 8",    valor: "Diagrama 3" },
						{ img: OP_CAULE_120_ERR3,  alt: "Caule 2: 1, 1, 8 | Caule 3: 4, 7, 9", valor: "Diagrama 4" }
					],
					correta: "Diagrama 1"
				}
            ]
        },
		
		{
            id: 2,
            titulo: "Barras Justapostas",
            subtitulo: "Comparar gráficos duplos e decidir",
            icone: criarSvgIconeMenu('barras'),
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                // --- BLOCO 1: Preferências pela Visita de Estudo (SVG_BARRAS_1) ---
                {
                    id: 201,
                    tipo: "padrao",
                    pergunta: "Observa o gráfico das preferências pela visita de estudo.\n Quantos alunos do 4.º ano escolheram o Pavilhão do Conhecimento?",
                    imagemPergunta: SVG_BARRAS_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["22 alunos", "9 alunos", "18 alunos", "20 alunos"],
                    correta: "22 alunos"
                },
                {
                    id: 202,
                    tipo: "padrao",
                    pergunta: "Em que ano de escolaridade houve <span class='destaque-fundo'>maior diferença</span> de votos entre os dois locais da visita de estudo?",
                    imagemPergunta: SVG_BARRAS_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["4.º ano", "1.º ano", "3.º ano", "2.º ano"],
                    correta: "4.º ano"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Quantos alunos participaram na votação no 3.º ano?",
                    imagemPergunta: SVG_BARRAS_1,
                    proporcaoPergunta: "auto",
                    dica: "Soma os votos das duas opções no 3.º ano: 10 (Jardim Zoológico) + 18 (Pavilhão do Conhecimento).",
                    opcoes: ["28 alunos", "18 alunos", "10 alunos", "8 alunos"],
                    correta: "28 alunos"
                },
                {
                    id: 204,
                    tipo: "padrao",
                    pergunta: "Se a escola escolher apenas um local para todos os anos juntos,\n qual teve mais votos no total?",
                    imagemPergunta: SVG_BARRAS_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Pavilhão do Conhecimento (60 votos)",
                        "Jardim Zoológico (60 votos)",
                        "Pavilhão do Conhecimento (54 votos)",
                        "Empataram com 55 votos cada"
                    ],
                    correta: "Pavilhão do Conhecimento (60 votos)"
                },
                {
                    id: 205,
                    tipo: "padrao",
                    pergunta: "O que acontece às preferências pelo <span class='destaque-fundo-azul'>Jardim Zoológico</span> à medida que os alunos avançam do 1.º para o 4.º ano?",
                    imagemPergunta: SVG_BARRAS_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Diminuem todos os anos",
                        "Aumentam todos os anos",
                        "Mantêm-se sempre iguais",
                        "Aumentam apenas no 4.º ano"
                    ],
                    correta: "Diminuem todos os anos"
                },

                // --- BLOCO 2: Desporto Favorito no 4.º Ano (SVG_BARRAS_2) ---
                {
                    id: 206,
                    tipo: "padrao",
                    pergunta: "Observa o gráfico sobre o desporto favorito no 4.º ano.\n Em que desporto existe um <span class='destaque-texto-verde'>empate</span> entre rapazes e raparigas?",
                    imagemPergunta: SVG_BARRAS_2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Basquetebol", "Natação", "Futebol", "Atletismo"],
                    correta: "Basquetebol"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Qual é o desporto preferido das raparigas no 4.º ano?",
                    imagemPergunta: SVG_BARRAS_2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["Atletismo", "Natação", "Basquetebol", "Futebol"],
                    correta: "Atletismo"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    pergunta: "Quantos alunos do 4.º ano (rapazes e raparigas) escolheram Natação?",
                    imagemPergunta: SVG_BARRAS_2,
                    proporcaoPergunta: "auto",
                    dica: "Soma o valor dos rapazes (10) e das raparigas (14) na coluna da Natação.",
                    opcoes: ["24 alunos", "14 alunos", "10 alunos", "4 alunos"],
                    correta: "24 alunos"
                },

                // --- BLOCO 3: Identificação Visual de Gráfico (tipo: "situacao") ---
                {
					id: 209,
					tipo: "situacao",
					proporcao: "auto",
					mostrarLegenda: false,
					pergunta: "No 4.º A, 12 preferem Aventura e 6 Banda Desenhada.\n No 4.º B, 8 preferem Aventura e 14 Banda Desenhada.\n Clica no gráfico correto.",
					dica: { tipo: "50-50" },
					opcoesImagem: [
						{ img: OP_BARRAS_209_CERTA, alt: "Aventura: 12 e 8 | BD: 6 e 14",  valor: "Gráfico A" },
						{ img: OP_BARRAS_209_ERR1,  alt: "Aventura: 8 e 12 | BD: 14 e 6",  valor: "Gráfico B" },
						{ img: OP_BARRAS_209_ERR2,  alt: "Aventura: 12 e 14 | BD: 6 e 8",  valor: "Gráfico C" },
						{ img: OP_BARRAS_209_ERR3,  alt: "Aventura: 10 e 8 | BD: 6 e 10",  valor: "Gráfico D" }
					],
					correta: "Gráfico A"
				},

                // --- BLOCO 4: Embalagens Recolhidas para Reciclagem (SVG_BARRAS_3) ---
                {
                    id: 210,
                    tipo: "padrao",
                    pergunta: "Qual foi a única turma que recolheu menos embalagens no 2.º Período do que no 1.º Período?",
                    imagemPergunta: SVG_BARRAS_3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["4.º B", "4.º A", "4.º C", "4.º D"],
                    correta: "4.º B"
                },
                {
                    id: 211,
                    tipo: "padrao",
                    pergunta: "Qual foi a turma que teve o maior aumento na recolha de embalagens do 1.º para o 2.º Período?",
                    imagemPergunta: SVG_BARRAS_3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["4.º C", "4.º A", "4.º D", "4.º B"],
                    correta: "4.º C"
                },
                {
                    id: 212,
                    tipo: "padrao",
                    pergunta: "Quantas embalagens recolheu a turma do 4.º A nos dois períodos juntos?",
                    imagemPergunta: SVG_BARRAS_3,
                    proporcaoPergunta: "auto",
                    dica: "Soma as embalagens do 1.º Período (30) e do 2.º Período (45) na coluna do 4.º A.",
                    opcoes: ["75 embalagens", "45 embalagens", "30 embalagens", "85 embalagens"],
                    correta: "75 embalagens"
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "Juntando as quatro turmas, quantas embalagens foram recolhidas no 1.º Período?",
                    imagemPergunta: SVG_BARRAS_3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["130 embalagens", "170 embalagens", "120 embalagens", "300 embalagens"],
                    correta: "130 embalagens"
                },

                // --- BLOCO 5: Transporte Usado para Ir à Escola (SVG_BARRAS_4) ---
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "Observa o gráfico sobre o transporte usado para ir à escola.\n Quantos alunos vão de bicicleta nos dias de chuva?",
                    imagemPergunta: SVG_BARRAS_4,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["0 alunos", "10 alunos", "6 alunos", "5 alunos"],
                    correta: "0 alunos"
                },
                {
                    id: 215,
                    tipo: "padrao",
                    pergunta: "Qual é o meio de transporte mais usado pelos alunos nos dias de sol?",
                    imagemPergunta: SVG_BARRAS_4,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["A pé", "Carro", "Autocarro", "Bicicleta"],
                    correta: "A pé"
                },
                {
                    id: 216,
                    tipo: "padrao",
                    pergunta: "Nos dias de chuva, quantos alunos a mais vão de carro em comparação com os dias de sol?",
                    imagemPergunta: SVG_BARRAS_4,
                    proporcaoPergunta: "auto",
                    dica: "Na coluna Carro, subtrai o valor dos dias de sol (14) ao valor dos dias de chuva (28).",
                    opcoes: ["14 alunos", "28 alunos", "42 alunos", "12 alunos"],
                    correta: "14 alunos"
                },
                {
					id: 217,
					tipo: "padrao",
					pergunta: "Quantos alunos responderam ao inquérito sobre o transporte usado nos dias de sol?",
					imagemPergunta: SVG_BARRAS_4,
					proporcaoPergunta: "auto",
					dica: { tipo: "50-50" },
					opcoes: ["60 alunos", "50 alunos", "120 alunos", "28 alunos"],
					correta: "60 alunos"
				},
                {
                    id: 218,
                    tipo: "padrao",
                    pergunta: "Com base nos dados do gráfico, que conclusão faz mais sentido tirar?",
                    imagemPergunta: SVG_BARRAS_4,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Quando chove, aumenta muito o uso do carro e diminui ir a pé",
                        "Nos dias de chuva há mais alunos a ir de bicicleta do que de autocarro",
                        "O autocarro é o transporte favorito nos dias de sol",
                        "A chuva não altera o transporte escolhido pelas famílias"
                    ],
                    correta: "Quando chove, aumenta muito o uso do carro e diminui ir a pé"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Na categoria <span class='destaque-fundo-azul'>Autocarro</span>, qual é a diferença entre os dias de chuva e os dias de sol?",
                    imagemPergunta: SVG_BARRAS_4,
                    proporcaoPergunta: "auto",
                    dica: "Subtrai o valor da barra azul (12) ao valor da barra laranja (16) na coluna Autocarro.",
                    opcoes: ["4 alunos", "16 alunos", "12 alunos", "28 alunos"],
                    correta: "4 alunos"
                },

                // --- BLOCO 6: Identificação Visual de Gráfico 2 (tipo: "situacao") ---
                {
					id: 220,
					tipo: "situacao",
					proporcao: "auto",
					mostrarLegenda: false,
					pergunta: "De manhã comeram-se 15 maçãs e 5 bananas; à tarde comeram-se 10 maçãs e 18 bananas.\n Clica no gráfico correto.",
					dica: { tipo: "highlight" },
					opcoesImagem: [
						{ img: OP_BARRAS_220_CERTA, alt: "Maçã: 15 e 10 | Banana: 5 e 18", valor: "Opção 1" },
						{ img: OP_BARRAS_220_ERR1,  alt: "Maçã: 10 e 15 | Banana: 18 e 5", valor: "Opção 2" },
						{ img: OP_BARRAS_220_ERR2,  alt: "Maçã: 15 e 18 | Banana: 5 e 10", valor: "Opção 3" },
						{ img: OP_BARRAS_220_ERR3,  alt: "Maçã: 15 e 5 | Banana: 10 e 18", valor: "Opção 4" }
					],
					correta: "Opção 1"
				}
            ]
        },
		
		{
            id: 3,
            titulo: "Detetive de Dados",
            subtitulo: "Moda, recolha e análise crítica",
            icone: criarSvgIconeMenu('detetive'),
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                // --- BLOCO 1: Recolha de Dados, Fontes e Tipos de Variáveis ---
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "Queremos conhecer o estilo de música favorito das famílias dos alunos da escola.\n Qual é o método de recolha mais adequado?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Inquirir alunos e encarregados de educação de várias turmas",
                        "Perguntar apenas aos avós à porta da escola",
                        "Perguntar apenas aos professores de Música",
                        "Escolher apenas 5 alunos do 1.º ano"
                    ],
                    correta: "Inquirir alunos e encarregados de educação de várias turmas"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "O 4.º ano precisa de saber quantos habitantes tem o seu concelho.\n Que tipo de fonte deve consultar?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Uma fonte secundária credível (como o Pordata Kids ou INE)",
                        "Uma fonte primária, contando todas as pessoas na rua",
                        "Inventar um número aproximado em grupo",
                        "Perguntar apenas aos colegas da turma"
                    ],
                    correta: "Uma fonte secundária credível (como o Pordata Kids ou INE)"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Num inquérito sobre a alimentação na escola,\n qual destas perguntas recolhe <span class='destaque-fundo-azul'>dados quantitativos</span> discretos (números)?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Quantas peças de fruta comes por dia?",
                        "Qual é a tua fruta favorita?",
                        "De que cor é a tua lancheira?",
                        "Qual é a tua bebida preferida ao almoço?"
                    ],
                    correta: "Quantas peças de fruta comes por dia?"
                },
                {
                    id: 304,
                    tipo: "padrao",
                    pergunta: "A turma quer saber qual é o programa de televisão\n que os colegas veem às escondidas sem terem vergonha de responder.\n Como deve ser feita a recolha?",
                    dica: "Quando uma pergunta pode causar vergonha ou influência dos colegas, o voto secreto garante respostas mais honestas.",
                    opcoes: [
                        "Por questionário anónimo (secreto) em papel",
                        "De braço no ar à frente de toda a turma",
                        "Em voz alta, um aluno de cada vez",
                        "Perguntando apenas ao delegado de turma"
                    ],
                    correta: "Por questionário anónimo (secreto) em papel"
                },

                // --- BLOCO 2: Limpeza de Gralhas e Valores Atípicos ---
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Observa a tabela sobre as horas de sono por noite dos alunos do 4.º A.\n Que <span class='destaque-texto-vermelho'>gralha</span> de registo encontras nos dados?",
                    imagemPergunta: SVG_TABELA_SONO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "O registo do Lucas (28 horas), pois um dia só tem 24 horas",
                        "O registo do Diogo (8 horas), porque é menor que 9",
                        "O registo do João (10 horas), porque é o maior número",
                        "Não existe nenhuma gralha nesta tabela"
                    ],
                    correta: "O registo do Lucas (28 horas), pois um dia só tem 24 horas"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Eliminando a <span class='destaque-texto-vermelho'>gralha</span> do Lucas na tabela das horas de sono,\n qual é a moda das horas de sono dos restantes alunos?",
                    imagemPergunta: SVG_TABELA_SONO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["9 horas", "10 horas", "8 horas", "28 horas"],
                    correta: "9 horas"
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "Na ficha médica da equipa de ginástica, detetou-se uma <span class='destaque-texto-vermelho'>gralha</span> de digitação na altura da Sofia (14 cm).\n Qual seria provavelmente a sua altura real?",
                    imagemPergunta: SVG_TABELA_ALTURA,
                    proporcaoPergunta: "auto",
                    dica: "Todos os colegas do 4.º ano medem cerca de 138 cm a 142 cm. Faltou escrever o último algarismo!",
                    opcoes: ["140 cm (ou entre 138 cm e 145 cm)", "14 metros", "41 cm", "1400 cm"],
                    correta: "140 cm (ou entre 138 cm e 145 cm)"
                },
                {
                    id: 308,
                    tipo: "padrao",
                    pergunta: "Observa as temperaturas máximas registadas durante uma semana.\n Qual foi o valor <span class='destaque-texto-vernelho'>atípico</span> que fugiu ao padrão dos restantes dias?",
                    imagemPergunta: SVG_TABELA_TEMP,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["8 °C (Sexta-feira)", "20 °C (Quarta-feira)", "22 °C (Terça-feira)", "21 °C (Segunda-feira)"],
                    correta: "8 °C (Sexta-feira)"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Na mesma tabela das temperaturas máximas da semana, qual é a <span class='destaque-badge'>moda</span> das temperaturas registadas?",
                    imagemPergunta: SVG_TABELA_TEMP,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["22 °C", "21 °C", "20 °C", "8 °C"],
                    correta: "22 °C"
                },

                // --- BLOCO 3: Tabela de Frequências e Moda (SVG_TABELA_IRMAOS) ---
                {
                    id: 310,
                    tipo: "padrao",
                    pergunta: "Observa a tabela sobre o número de irmãos dos alunos do 4.º C.\n Qual é a <span class='destaque-badge'>moda</span> deste conjunto de dados?",
                    imagemPergunta: SVG_TABELA_IRMAOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["1 irmão", "12 irmãos", "0 irmãos", "2 irmãos"],
                    correta: "1 irmão"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Quantos alunos da turma do 4.º C responderam ao inquérito sobre o número de irmãos?",
                    imagemPergunta: SVG_TABELA_IRMAOS,
                    proporcaoPergunta: "auto",
                    dica: "Soma todas as frequências absolutas da última coluna: 4 + 12 + 6 + 2.",
                    opcoes: ["24 alunos", "12 alunos", "6 alunos", "30 alunos"],
                    correta: "24 alunos"
                },
                {
                    id: 312,
                    tipo: "padrao",
                    pergunta: "Quantos alunos do 4.º C têm 2 ou mais irmãos?",
                    imagemPergunta: SVG_TABELA_IRMAOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["8 alunos", "6 alunos", "2 alunos", "18 alunos"],
                    correta: "8 alunos"
                },

                // --- BLOCO 4: Análise Crítica de Infográficos (SVG_INFO_AGUA) ---
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "Observa o infográfico sobre a água necessária para produzir alimentos.\n Quantos litros de água são precisos para produzir 1 kg de carne de vaca?",
                    imagemPergunta: SVG_INFO_AGUA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["15 400 litros", "5 000 litros", "4 300 litros", "1 000 litros"],
                    correta: "15 400 litros"
                },
                {
                    id: 314,
                    tipo: "padrao",
                    pergunta: "Segundo o infográfico da água invisível,\n qual destas atitudes ajuda mais a poupar água no planeta?",
                    imagemPergunta: SVG_INFO_AGUA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Reduzir o desperdício de carne de vaca e variar as refeições",
                        "Substituir 1 litro de leite por 1 kg de queijo",
                        "Comer apenas carne de vaca todos os dias",
                        "O infográfico mostra que os alimentos não gastam água"
                    ],
                    correta: "Reduzir o desperdício de carne de vaca e variar as refeições"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "Compara 1 kg de queijo com 1 litro de leite no infográfico.\n Quantos litros de água a mais são necessários para produzir o queijo?",
                    imagemPergunta: SVG_INFO_AGUA,
                    proporcaoPergunta: "auto",
                    dica: "Subtrai a água do leite (1 000 L) à água do queijo (5 000 L).",
                    opcoes: ["4 000 litros", "5 000 litros", "6 000 litros", "3 300 litros"],
                    correta: "4 000 litros"
                },

                // --- BLOCO 5: Literacia Estatística e Gráficos Enganadores (SVG_GRAFICO_ENGANADOR) ---
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Observa este gráfico das vendas de sumos.\n Por que é que o desenho parece enganador ao mostrar que o <span class='destaque-fundo'>Sumo de Maçã</span> vendeu muito mais?",
                    imagemPergunta: SVG_GRAFICO_ENGANADOR,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Porque o eixo vertical começa em 90 em vez de 0, exagerando uma diferença de apenas 6 sumos",
                        "Porque 98 é quatro vezes maior do que 92",
                        "Porque o Sumo de Laranja teve zero vendas",
                        "Porque o gráfico não tem título"
                    ],
                    correta: "Porque o eixo vertical começa em 90 em vez de 0, exagerando uma diferença de apenas 6 sumos"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-amarelo'>diferença real</span> entre o número de unidades vendidas de Sumo de Maçã e de Sumo de Laranja?",
                    imagemPergunta: SVG_GRAFICO_ENGANADOR,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["6 unidades", "70 unidades", "98 unidades", "190 unidades"],
                    correta: "6 unidades"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Que representação gráfica é mais indicada para comparar rapidamente as alturas (em cm) de 25 rapazes e 25 raparigas do 4.º ano?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Um diagrama de caule-e-folhas duplo",
                        "Um pictograma com 50 bonecos",
                        "Uma lista de texto sem ordenação",
                        "Um gráfico sem escala numérica"
                    ],
                    correta: "Um diagrama de caule-e-folhas duplo"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "Ao construir qualquer gráfico estatístico para apresentar à escola,\n que três elementos obrigatórios nunca podem faltar?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Título, legenda e fonte dos dados",
                        "Apenas barras coloridas e uma moldura",
                        "O nome de todos os alunos e a data de nascimento",
                        "Apenas números grandes sem texto"
                    ],
                    correta: "Título, legenda e fonte dos dados"
                },
                {
                    id: 320,
                    tipo: "padrao",
                    pergunta: "Num conjunto de 10 pontuações de um jogo <span class='destaque-badge'>12, 14, 15, 14, 13, 14, 15, 98, 13, 14</span>.\n O que representa o número 98?",
                    dica: "Todos os jogadores fizeram entre 12 e 15 pontos, exceto um valor muito afastado dos restantes.",
                    opcoes: [
                        "Um valor atípico (ou provável erro de registo)",
                        "A moda do conjunto de dados",
                        "O valor mínimo do jogo",
                        "A frequência absoluta"
                    ],
                    correta: "Um valor atípico (ou provável erro de registo)"
                }
            ]
        },
		
		{
            id: 4,
            titulo: "Escala do Acaso",
            subtitulo: "Prever acontecimentos e probabilidades",
            icone: criarSvgIconeMenu('acaso'),
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: [
                // --- BLOCO 1: Saco de Berlindes 1 (8 Azuis, 2 Vermelhas, 0 Verdes) ---
                {
                    id: 401,
                    tipo: "padrao",
                    pergunta: "Observa o saco de berlindes. Sem olhar, como classificas o acontecimento?\n <span class='destaque-fundo'>Tirar um berlinde verde</span>",
                    imagemPergunta: SVG_SACO_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Impossível", "Improvável", "Provável", "Certo"],
                    correta: "Impossível"
                },
                {
                    id: 402,
                    tipo: "padrao",
                    pergunta: "Neste saco (8 azuis e 2 vermelhas), como classificas o acontecimento?\n <span class='destaque-fundo-azul'>Tirar um berlinde azul</span>",
                    imagemPergunta: SVG_SACO_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Provável", "Certo", "Igualmente provável", "Improvável"],
                    correta: "Provável"
                },
                {
                    id: 403,
                    tipo: "padrao",
                    pergunta: "Neste saco (8 azuis e 2 vermelhas), como classificas o acontecimento?\n <span class='destaque-texto-vermelho'>Tirar um berlinde vermelho</span>",
                    imagemPergunta: SVG_SACO_1,
                    proporcaoPergunta: "auto",
                    dica: "Existem apenas 2 berlindes vermelhos contra 8 azuis: pode sair, mas é difícil.",
                    opcoes: ["Improvável", "Impossível", "Igualmente provável", "Provável"],
                    correta: "Improvável"
                },
                {
                    id: 404,
                    tipo: "padrao",
                    pergunta: "Se tirares um berlinde deste saco sem olhar, como classificas o acontecimento?\n <span class='destaque-badge'>Sair um berlinde azul ou vermelho</span>",
                    imagemPergunta: SVG_SACO_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["Certo", "Provável", "Igualmente provável", "Improvável"],
                    correta: "Certo"
                },

                // --- BLOCO 2: Seleção Visual de Saco (tipo: "situacao") ---
                {
                    id: 405,
                    tipo: "situacao",
                    proporcao: "auto",
                    pergunta: "Em qual destes sacos é <span class='destaque-fundo-azul'>IMPROVÁVEL</span> tirar um berlinde vermelho sem olhar?",
                    mostrarPilulas: false,
					dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: OP_SACO_405_A, alt: "Saco A: 1 vermelho e 9 azuis",  valor: "Saco A" },
                        { img: OP_SACO_405_B, alt: "Saco B: 5 vermelhos e 5 azuis", valor: "Saco B" },
                        { img: OP_SACO_405_C, alt: "Saco C: 0 vermelhos e 10 azuis", valor: "Saco C" },
                        { img: OP_SACO_405_D, alt: "Saco D: 10 vermelhos",           valor: "Saco D" }
                    ],
                    correta: "Saco A"
                },

                // --- BLOCO 3: Saco de Fichas 2 e 3 ---
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "Neste saco há 5 fichas amarelas e 5 fichas roxas.\n Ao tirar uma ficha sem olhar, qual é a convicção correta?",
                    imagemPergunta: SVG_SACO_2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "É igualmente provável sair amarela ou roxa",
                        "É mais provável sair amarela do que roxa",
                        "É certo sair ficha roxa",
                        "É impossível sair ficha amarela"
                    ],
                    correta: "É igualmente provável sair amarela ou roxa"
                },
                {
                    id: 407,
                    tipo: "padrao",
                    pergunta: "Para tornar <span class='destaque-fundo-azul'>PROVÁVEL</span> tirar uma ficha roxa do saco das 5 amarelas e 5 roxas, o que devemos fazer?",
                    imagemPergunta: SVG_SACO_2,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Adicionar mais 3 fichas roxas ao saco",
                        "Adicionar mais 3 fichas amarelas ao saco",
                        "Tirar todas as fichas roxas do saco",
                        "Não alterar nada no saco"
                    ],
                    correta: "Adicionar mais 3 fichas roxas ao saco"
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "Observa o Saco Surpresa da Festa (10 bolas laranjas).\n Como classificas o acontecimento <span class='destaque-fundo-azul'>Tirar uma bola laranja</span>?",
                    imagemPergunta: SVG_SACO_3,
                    proporcaoPergunta: "auto",
                    dica: "Como todas as bolas dentro do saco são laranjas, não há outro resultado possível.",
                    opcoes: ["Certo", "Provável", "Igualmente provável", "Improvável"],
                    correta: "Certo"
                },

                // --- BLOCO 4: Roletas da Sorte (SVG_ROLETA_1 e SVG_ROLETA_2) ---
                {
                    id: 409,
                    tipo: "padrao",
                    pergunta: "Observa a roleta dividida em 8 setores iguais.\n Se girares o ponteiro, em que cor é <span class='destaque-fundo-azul'>PROVÁVEL</span> que pare?",
                    imagemPergunta: SVG_ROLETA_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Verde", "Azul", "Amarelo", "Vermelho"],
                    correta: "Verde"
                },
                {
                    id: 410,
                    tipo: "padrao",
                    pergunta: "Nesta roleta de 8 setores iguais (6 verdes, 1 azul, 1 amarelo), como classificas o acontecimento?\n <span class='destaque-fundo-azul'>O ponteiro parar no setor azul</span>",
                    imagemPergunta: SVG_ROLETA_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Improvável", "Impossível", "Igualmente provável", "Certo"],
                    correta: "Improvável"
                },
                {
                    id: 411,
                    tipo: "padrao",
                    pergunta: "Observa a Roleta Bicolor (3 setores vermelhos e 3 setores azuis iguais).\n Se apostares numa cor para ganhar, qual deves escolher?",
                    imagemPergunta: SVG_ROLETA_2,
                    proporcaoPergunta: "auto",
                    dica: "Ambas as cores ocupam metade da roleta (3 setores cada).",
                    opcoes: [
                        "Qualquer uma, pois ambas são igualmente prováveis",
                        "O vermelho, porque tem mais setores",
                        "O azul, porque está no topo",
                        "Nenhuma, pois é impossível parar nas duas cores"
                    ],
                    correta: "Qualquer uma, pois ambas são igualmente prováveis"
                },

                // --- BLOCO 5: Dado Cúbico e Moeda ao Ar ---
                {
                    id: 412,
                    tipo: "padrao",
                    pergunta: "Ao lançar um dado cúbico equilibrado numerado de 1 a 6, como classificas o acontecimento?\n <span class='destaque-fundo-azul'>Sair o número 7</span>",
                    dica: { tipo: "50-50" },
                    opcoes: ["Impossível", "Improvável", "Provável", "Certo"],
                    correta: "Impossível"
                },
                {
                    id: 413,
                    tipo: "padrao",
                    pergunta: "Ao lançar um dado cúbico numerado de 1 a 6, como classificas o acontecimento?\n <span class='destaque-fundo-azul'>Sair um número par ou um número ímpar</span>",
                    dica: { tipo: "highlight" },
                    opcoes: ["Certo", "Igualmente provável", "Improvável", "Impossível"],
                    correta: "Certo"
                },
                {
                    id: 414,
                    tipo: "padrao",
                    pergunta: "Ao lançar um dado cúbico numerado de 1 a 6,\n compara <span class='destaque-badge'>sair número par</span> com <span class='destaque-badge'>sair número ímpar</span>.",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "São acontecimentos igualmente prováveis",
                        "Sair número par é mais provável",
                        "Sair número ímpar é certo",
                        "Sair número par é improvável"
                    ],
                    correta: "São acontecimentos igualmente prováveis"
                },

                // --- BLOCO 6: Seleção Visual de Roleta (tipo: "situacao") ---
                {
                    id: 415,
                    tipo: "situacao",
                    proporcao: "auto",
                    pergunta: "Clica na roleta onde é <span class='destaque-amarelo'>PROVÁVEL</span> (mas não certo) o ponteiro parar na cor amarela.",
                    mostrarPilulas: false,
					dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: OP_ROLETA_415_A, alt: "Roleta 1: 3 setores amarelos e 1 azul", valor: "Roleta 1" },
                        { img: OP_ROLETA_415_B, alt: "Roleta 2: 1 setor amarelo e 3 azuis",  valor: "Roleta 2" },
                        { img: OP_ROLETA_415_C, alt: "Roleta 3: 4 setores azuis",            valor: "Roleta 3" },
                        { img: OP_ROLETA_415_D, alt: "Roleta 4: 2 setores amarelos e 2 azuis", valor: "Roleta 4" }
                    ],
                    correta: "Roleta 1"
                },

                // --- BLOCO 7: Raciocínio Probabilístico e Tomada de Decisão (AE 4.º Ano) ---
                {
                    id: 416,
                    tipo: "padrao",
                    pergunta: "Ao lançar uma moeda de 1 euro ao ar, como classificas o acontecimento?\n <span class='destaque-fundo-azul'>Sair coroa</span>",
                    dica: { tipo: "50-50" },
                    opcoes: ["Igualmente provável", "Certo", "Impossível", "Improvável"],
                    correta: "Igualmente provável"
                },
                {
                    id: 417,
                    tipo: "padrao",
                    pergunta: "Ao lançar um dado cúbico de 1 a 6, como classificas o acontecimento?\n <span class='destaque-fundo-azul'>Sair um número maior do que 1</span>",
                    dica: { tipo: "highlight" },
                    opcoes: ["Provável", "Certo", "Improvável", "Igualmente provável"],
                    correta: "Provável"
                },
                {
                    id: 418,
                    tipo: "padrao",
                    pergunta: "Numa caixa há 20 rebuçados de morango e 1 rebuçado de limão.\n Se tirares um sem olhar, qual é a frase verdadeira?",
                    dica: "Quase todos os rebuçados são de morango, mas existe 1 de limão.",
                    opcoes: [
                        "É muito provável tirar morango, mas não é certo",
                        "É certo tirar morango",
                        "É impossível tirar limão",
                        "É igualmente provável tirar morango ou limão"
                    ],
                    correta: "É muito provável tirar morango, mas não é certo"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Num quadro famoso do pintor Mondrian há muitos retângulos vermelhos, azuis e amarelos, mas nenhum retângulo cor-de-rosa.\n Se apontares de olhos fechados para uma cor do quadro, como classificas «apontar para cor-de-rosa»?",
                    dica: { tipo: "50-50" },
                    opcoes: ["Impossível", "Improvável", "Igualmente provável", "Provável"],
                    correta: "Impossível"
                },
                {
                    id: 420,
                    tipo: "padrao",
                    pergunta: "Um grupo de escuteiros quer acampar num local onde seja <span class='destaque-amarelo'>IMPOSSÍVEL</span> encontrar lobos. Sabendo que em Montesinho são frequentes, no Alvão são raros e na Serra da Arrábida não existem desde 1901, qual devem escolher?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Parque Natural da Serra da Arrábida",
                        "Parque Natural do Alvão",
                        "Parque Natural de Montesinho",
                        "Qualquer um dos três parques naturais"
                    ],
                    correta: "Parque Natural da Serra da Arrábida"
                }
            ]
        }
		
    ]
};