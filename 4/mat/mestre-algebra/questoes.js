// =========================================================================
// MESTRE DA ÁLGEBRA — 4.º ANO (MATEMÁTICA - APRENDIZAGENS ESSENCIAIS)
// Aritméticas, Comparação Sem Fazer Contas e Divisão por 10, 100 e 1000.
// =========================================================================

function svgParaDataUri(svgString) {
    const svgSeguro = svgString.replace(
        />([^<]*)</g,
        (match, conteudo) => ">" + conteudo.replace(/</g, "&lt;").replace(/>/g, "&gt;") + "<"
    );
    const limpo = svgSeguro.replace(/\s+/g, " ").trim();
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(limpo);
}

// =========================================================================
// 1. ÍCONES DOS 4 NÍVEIS NO MENU PRINCIPAL
// =========================================================================
function criarSvgIconeMenu(tipo) {
    let conteudo = "";

    if (tipo === "sequencias") {
        conteudo = `
            <defs>
                <linearGradient id="icSeq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#34d399"/>
                    <stop offset="100%" stop-color="#059669"/>
                </linearGradient>
            </defs>
            <rect x="14" y="42" width="10" height="12" rx="3" fill="url(#icSeq)" stroke="#064e3b" stroke-width="2"/>
            <rect x="27" y="31" width="10" height="23" rx="3" fill="url(#icSeq)" stroke="#064e3b" stroke-width="2"/>
            <rect x="40" y="18" width="10" height="36" rx="3" fill="url(#icSeq)" stroke="#064e3b" stroke-width="2"/>
            <path d="M 16 28 Q 28 16 37 14" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
            <polygon points="36,9 44,13 37,19" fill="#f59e0b"/>
        `;
    } else if (tipo === "igualdades") {
        conteudo = `
            <rect x="29" y="24" width="6" height="28" rx="3" fill="#475569"/>
            <rect x="18" y="48" width="28" height="6" rx="3" fill="#334155"/>
            <rect x="12" y="22" width="40" height="5" rx="2.5" fill="#6366f1"/>
            <circle cx="32" cy="24.5" r="8" fill="#4f46e5" stroke="#ffffff" stroke-width="2"/>
            <text x="32" y="28.5" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">=</text>
            <rect x="10" y="10" width="14" height="10" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
            <rect x="40" y="10" width="14" height="10" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
        `;
    } else if (tipo === "sem_contas") {
        conteudo = `
            <rect x="10" y="16" width="18" height="32" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
            <text x="19" y="36" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1d4ed8" text-anchor="middle">A</text>
            <rect x="36" y="16" width="18" height="32" rx="4" fill="#faf5ff" stroke="#7e22ce" stroke-width="2.2"/>
            <text x="45" y="36" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#6b21a8" text-anchor="middle">B</text>
            <circle cx="32" cy="32" r="9" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
            <text x="32" y="36" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">&lt;</text>
        `;
    } else if (tipo === "divisao_potencias") {
        conteudo = `
            <!-- Cartão de trás (1000) -->
            <rect x="18" y="8" width="38" height="26" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="41" y="21" font-family="'Roboto', sans-serif" font-size="9.5" font-weight="900" fill="#b45309" text-anchor="middle">1000</text>

            <!-- Cartão do meio (100) -->
            <rect x="13" y="18" width="38" height="26" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="34" y="31" font-family="'Roboto', sans-serif" font-size="10.5" font-weight="900" fill="#0369a1" text-anchor="middle">100</text>

            <!-- Cartão da frente (÷ 10) -->
            <rect x="8" y="28" width="38" height="26" rx="7" fill="#ecfdf5" stroke="#0d9488" stroke-width="2.4"/>
            <text x="27" y="45" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#0f766e" text-anchor="middle">÷ 10</text>
        `;
    }

    const svg = `<svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">${conteudo}</svg>`;
    return svgParaDataUri(svg);
}

// =========================================================================
// 2. GERADORES DE SVGs PREMIUM (NÍVEIS 1, 2, 3 E 4)
// =========================================================================

// A) Sequência Pictórica de Crescimento em Estrela/T (1 centro + 3 braços de n)
function criarSvgSeqEstrela(titulo, rotuloUnidade) {
    const largura = 500;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="bgSeqA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f1f5f9"/>
                </linearGradient>
                <linearGradient id="blocoAzul" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#3b82f6"/>
                    <stop offset="100%" stop-color="#1d4ed8"/>
                </linearGradient>
                <pattern id="gridSeq" width="16" height="16" patternUnits="userSpaceOnUse">
                    <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#e2e8f0" stroke-width="0.8"/>
                </pattern>
            </defs>

            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="url(#bgSeqA)" stroke="#cbd5e1" stroke-width="2.5"/>
            <rect x="16" y="42" width="${largura - 32}" height="152" rx="14" fill="url(#gridSeq)" stroke="#e2e8f0" stroke-width="1.5"/>
            <text x="${largura / 2}" y="29" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>

            <!-- Fig. 1 (4) -->
            <g transform="translate(36, 52)">
                <rect x="0" y="0" width="102" height="132" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <rect x="27" y="8" width="48" height="20" rx="10" fill="#dbeafe"/>
                <text x="51" y="22" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">Fig. 1</text>
                <rect x="43" y="58" width="16" height="16" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
                <rect x="43" y="40" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="25" y="58" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="61" y="58" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <text x="51" y="118" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">4 ${rotuloUnidade}</text>
            </g>

            <path d="M 144 118 L 160 118" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="159,113 167,118 159,123" fill="#94a3b8"/>

            <!-- Fig. 2 (7) -->
            <g transform="translate(172, 52)">
                <rect x="0" y="0" width="122" height="132" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <rect x="37" y="8" width="48" height="20" rx="10" fill="#dbeafe"/>
                <text x="61" y="22" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">Fig. 2</text>
                <rect x="53" y="72" width="16" height="16" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
                <rect x="53" y="54" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="53" y="36" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="35" y="72" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="17" y="72" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="71" y="72" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <rect x="89" y="72" width="16" height="16" rx="3" fill="url(#blocoAzul)"/>
                <text x="61" y="118" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">7 ${rotuloUnidade}</text>
            </g>

            <path d="M 300 118 L 316 118" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="315,113 323,118 315,123" fill="#94a3b8"/>

            <!-- Fig. 3 (10) -->
            <g transform="translate(328, 52)">
                <rect x="0" y="0" width="136" height="132" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <rect x="44" y="8" width="48" height="20" rx="10" fill="#dbeafe"/>
                <text x="68" y="22" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">Fig. 3</text>
                <rect x="61" y="78" width="14" height="14" rx="2.5" fill="#f59e0b" stroke="#b45309" stroke-width="1.4"/>
                <rect x="61" y="62" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="61" y="46" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="61" y="30" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="45" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="29" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="13" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="77" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="93" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <rect x="109" y="78" width="14" height="14" rx="2.5" fill="url(#blocoAzul)"/>
                <text x="68" y="118" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">10 ${rotuloUnidade}</text>
            </g>

            <rect x="36" y="204" width="428" height="32" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="${largura / 2}" y="224" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">Observa como cada figura cresce de uma etapa para a seguinte</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// B) Sequência de Cubos Unidos em Linha em 3D Isométrico
function criarSvgSeqCubosLinha() {
    const largura = 500;
    const altura = 248;

    // Função auxiliar para desenhar 1 cubo 3D isométrico (frente + topo + lateral direita opcional)
    function desenharCubo3D(x, y, s, dx, dy, mostrarPontaDireita, mostrarSetaEsquerda) {
        let html = `
            <!-- Face da frente -->
            <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#99f6e4" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="${x + s / 2}" cy="${y + s / 2}" r="4.2" fill="#0f766e"/>
            <!-- Face de cima -->
            <polygon points="${x},${y} ${x + dx},${y - dy} ${x + s + dx},${y - dy} ${x + s},${y}" fill="#ccfbf1" stroke="#0f766e" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="${x + s / 2 + dx / 2}" cy="${y - dy / 2}" r="3.2" fill="#0f766e"/>
        `;
        if (mostrarPontaDireita) {
            html += `
                <!-- Face da ponta direita (destaque laranja) -->
                <polygon points="${x + s},${y} ${x + s + dx},${y - dy} ${x + s + dx},${y + s - dy} ${x + s},${y + s}" fill="#fde68a" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="${x + s + dx / 2}" cy="${y + s / 2 - dy / 2}" r="3.2" fill="#b45309"/>
            `;
        }
        if (mostrarSetaEsquerda) {
            html += `
                <!-- Indicador da ponta esquerda oculta -->
                <path d="M ${x - 12} ${y + s / 2} L ${x - 2} ${y + s / 2}" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="${x - 3},${y + s / 2 - 4} ${x + 3},${y + s / 2} ${x - 3},${y + s / 2 + 4}" fill="#b45309"/>
            `;
        }
        return html;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="bgCubos" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#f1f5f9"/>
                </linearGradient>
            </defs>

            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="url(#bgCubos)" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="30" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">Construções Lineares com Cubos (3D)</text>

            <!-- 1 Cubo: 6 faces -->
            <g transform="translate(26, 48)">
                <rect x="0" y="0" width="114" height="140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="57" y="22" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#0d9488" text-anchor="middle">1 Cubo</text>
                ${desenharCubo3D(37, 54, 30, 12, 10, true, true)}
                <text x="57" y="110" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">6 faces visíveis</text>
                <text x="57" y="126" font-family="'Roboto', sans-serif" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">(4 × 1 + 2)</text>
            </g>

            <!-- 2 Cubos: 10 faces -->
            <g transform="translate(154, 48)">
                <rect x="0" y="0" width="142" height="140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="71" y="22" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#0d9488" text-anchor="middle">2 Cubos</text>
                ${desenharCubo3D(36, 54, 30, 12, 10, false, true)}
                ${desenharCubo3D(66, 54, 30, 12, 10, true, false)}
                <text x="71" y="110" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">10 faces visíveis</text>
                <text x="71" y="126" font-family="'Roboto', sans-serif" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">(4 × 2 + 2)</text>
            </g>

            <!-- 3 Cubos: 14 faces -->
            <g transform="translate(310, 48)">
                <rect x="0" y="0" width="164" height="140" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="82" y="22" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#0d9488" text-anchor="middle">3 Cubos</text>
                ${desenharCubo3D(32, 54, 30, 12, 10, false, true)}
                ${desenharCubo3D(62, 54, 30, 12, 10, false, false)}
                ${desenharCubo3D(92, 54, 30, 12, 10, true, false)}
                <text x="82" y="110" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">14 faces visíveis</text>
                <text x="82" y="126" font-family="'Roboto', sans-serif" font-size="11" font-weight="700" fill="#64748b" text-anchor="middle">(4 × 3 + 2)</text>
            </g>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">Cada cubo tem 4 faces à volta + 2 faces nas pontas (4 × C + 2)</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// C) Tabela de Função de Sequência (Ordem n -> Termo)
function criarSvgTabelaSequencia(titulo, linhas, rodape) {
    const largura = 480;
    const altura = 245;
    let linhasHtml = "";
    linhas.forEach((l, i) => {
        const y = 78 + i * 31;
        const bg = i % 2 === 0 ? "#ffffff" : "#f8fafc";
        const corDestaque = l[2] ? "#fef3c7" : bg;
        const corTexto = l[2] ? "#b45309" : "#1e293b";
        linhasHtml += `
            <rect x="44" y="${y}" width="392" height="29" fill="${corDestaque}" stroke="#e2e8f0" stroke-width="1"/>
            <text x="120" y="${y + 19}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#2563eb" text-anchor="middle">${l[0]}</text>
            <line x1="200" y1="${y}" x2="200" y2="${y + 29}" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="318" y="${y + 19}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="${corTexto}" text-anchor="middle">${l[1]}</text>
        `;
    });

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="30" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#0f172a" text-anchor="middle">${titulo}</text>

            <rect x="44" y="46" width="392" height="32" rx="8" fill="#1e3a8a"/>
            <text x="120" y="67" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">Ordem (Figura)</text>
            <text x="318" y="67" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">Número de Elementos</text>

            ${linhasHtml}

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">${rodape}</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// D) Balança Algébrica de Igualdades (Nível 2)
function criarSvgBalancaIgualdade(ladoEsq, ladoDir, dicaVisual) {
    const largura = 500;
    const altura = 240;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="bgBal2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#ffffff"/>
                    <stop offset="100%" stop-color="#eef2ff"/>
                </linearGradient>
            </defs>
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="url(#bgBal2)" stroke="#c7d2fe" stroke-width="2.5"/>
            <text x="${largura / 2}" y="30" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#1e1b4b" text-anchor="middle">Balança de Igualdades Aritméticas</text>

            <!-- Base da balança -->
            <rect x="243" y="126" width="14" height="62" rx="4" fill="#475569"/>
            <rect x="195" y="184" width="110" height="14" rx="7" fill="#334155"/>
            <rect x="92" y="130" width="316" height="8" rx="4" fill="#64748b"/>

            <!-- Prato Esquerdo -->
            <line x1="124" y1="130" x2="124" y2="112" stroke="#64748b" stroke-width="3"/>
            <rect x="24" y="52" width="200" height="60" rx="14" fill="#ffffff" stroke="#2563eb" stroke-width="2.8"/>
            <text x="124" y="88" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1d4ed8" text-anchor="middle">${ladoEsq}</text>

            <!-- Sinal de Igual -->
            <circle cx="250" cy="134" r="21" fill="#4f46e5" stroke="#ffffff" stroke-width="3"/>
            <text x="250" y="142" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#ffffff" text-anchor="middle">=</text>

            <!-- Prato Direito -->
            <line x1="376" y1="130" x2="376" y2="112" stroke="#64748b" stroke-width="3"/>
            <rect x="276" y="52" width="200" height="60" rx="14" fill="#ffffff" stroke="#7c3aed" stroke-width="2.8"/>
            <text x="376" y="88" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#6d28d9" text-anchor="middle">${ladoDir}</text>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">${dicaVisual}</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// E) Duelo Sem Fazer Contas: Carta A vs. Carta B (Nível 3)
function criarSvgComparacaoExpressoes(exprA, exprB, instrucao) {
    const largura = 500;
    const altura = 240;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <rect x="135" y="14" width="230" height="26" rx="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="${largura / 2}" y="31" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#b45309" text-anchor="middle">DESAFIO: SEM FAZER A CONTA!</text>

            <!-- Expressão A -->
            <rect x="28" y="56" width="184" height="122" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="2.8"/>
            <rect x="74" y="66" width="92" height="22" rx="11" fill="#2563eb"/>
            <text x="120" y="81" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#ffffff" text-anchor="middle">Expressão A</text>
            <text x="120" y="132" font-family="'Roboto', sans-serif" font-size="20" font-weight="900" fill="#1e3a8a" text-anchor="middle">${exprA}</text>

            <!-- Círculo Central ? -->
            <circle cx="250" cy="117" r="24" fill="#ffffff" stroke="#f59e0b" stroke-width="3.2"/>
            <text x="250" y="125" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#d97706" text-anchor="middle">?</text>

            <!-- Expressão B -->
            <rect x="288" y="56" width="184" height="122" rx="16" fill="#faf5ff" stroke="#8b5cf6" stroke-width="2.8"/>
            <rect x="334" y="66" width="92" height="22" rx="11" fill="#7c3aed"/>
            <text x="380" y="81" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#ffffff" text-anchor="middle">Expressão B</text>
            <text x="380" y="132" font-family="'Roboto', sans-serif" font-size="20" font-weight="900" fill="#4c1d95" text-anchor="middle">${exprB}</text>

            <text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">${instrucao}</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// F) Máquina de Divisão Mental ÷10, ÷100, ÷1000 (Nível 4)
function criarSvgMaquinaDivisao(entrada, operacao, saida, explicacao) {
    const largura = 500;
    const altura = 240;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="20" fill="#f0fdfa" stroke="#99f6e4" stroke-width="2.5"/>
            <text x="${largura / 2}" y="30" font-family="'Roboto', sans-serif" font-size="15.5" font-weight="900" fill="#134e4a" text-anchor="middle">Máquina de Divisão Decimal</text>

            <!-- Entrada -->
            <rect x="26" y="68" width="126" height="90" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="2.6"/>
            <text x="89" y="92" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#0369a1" text-anchor="middle">NÚMERO INICIAL</text>
            <text x="89" y="132" font-family="'Roboto', sans-serif" font-size="21" font-weight="900" fill="#0f172a" text-anchor="middle">${entrada}</text>

            <!-- Seta 1 -->
            <path d="M 156 113 L 176 113" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/>
            <polygon points="175,107 185,113 175,119" fill="#0d9488"/>

            <!-- Motor Central -->
            <rect x="188" y="60" width="124" height="106" rx="18" fill="#0f766e" stroke="#5eead4" stroke-width="2.6"/>
            <text x="250" y="90" font-family="'Roboto', sans-serif" font-size="11" font-weight="800" fill="#ccfbf1" text-anchor="middle">DIVIDIR POR</text>
            <text x="250" y="128" font-family="'Roboto', sans-serif" font-size="23" font-weight="900" fill="#ffffff" text-anchor="middle">${operacao}</text>

            <!-- Seta 2 -->
            <path d="M 316 113 L 336 113" stroke="#0d9488" stroke-width="3" stroke-linecap="round"/>
            <polygon points="335,107 345,113 335,119" fill="#0d9488"/>

            <!-- Saída -->
            <rect x="348" y="68" width="126" height="90" rx="14" fill="#ffffff" stroke="#16a34a" stroke-width="2.6"/>
            <text x="411" y="92" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#15803d" text-anchor="middle">QUOCIENTE</text>
            <text x="411" y="132" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#14532d" text-anchor="middle">${saida}</text>

            <text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#115e59" text-anchor="middle">${explicacao}</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// =========================================================================
// 3. INSTÂNCIAS DE IMAGENS SVG POR NÍVEL
// =========================================================================

// Nível 1: Sequências
const SVG_SEQ_ESTRELA_BLOCOS = criarSvgSeqEstrela("Sequência de Blocos em Estrela", "blocos");
const SVG_SEQ_CUBOS_LINHA = criarSvgSeqCubosLinha();
const SVG_TAB_SEQ_3N_MAIS_1 = criarSvgTabelaSequencia(
    "Registo da Sequência em Tabela",
    [
        ["Figura 1", "4  (1 × 3 + 1)", false],
        ["Figura 2", "7  (2 × 3 + 1)", false],
        ["Figura 3", "10  (3 × 3 + 1)", false],
        ["Figura 10", "?", true]
    ],
    "Multiplica o n.º da figura por 3 e soma 1"
);
const SVG_TAB_SEQ_DOBRO_MAIS_2 = criarSvgTabelaSequencia(
    "Sequência de Mesas e Cadeiras",
    [
        ["1 mesa", "4 cadeiras", false],
        ["2 mesas", "6 cadeiras", false],
        ["3 mesas", "8 cadeiras", false],
        ["15 mesas", "?", true]
    ],
    "Cada mesa nova acrescenta 2 cadeiras (2 × mesas + 2)"
);
const SVG_TAB_SEQ_QUADRADOS = criarSvgTabelaSequencia(
    "Sequência dos Números Quadrados",
    [
        ["Figura 1", "1  (1 × 1)", false],
        ["Figura 2", "4  (2 × 2 = 1 + 3)", false],
        ["Figura 3", "9  (3 × 3 = 1 + 3 + 5)", false],
        ["Figura 6", "?", true]
    ],
    "A soma dos números ímpares consecutivos forma quadrados!"
);

const SVG_TAB_SEQ_QUADRADOS_FIG4 = criarSvgTabelaSequencia(
    "Sequência dos Números Quadrados (Figura 4)",
    [
        ["Figura 1", "1  (1 × 1)", false],
        ["Figura 2", "4  (2 × 2 = 1 + 3)", false],
        ["Figura 3", "9  (3 × 3 = 1 + 3 + 5)", false],
        ["Figura 4", "1 + 3 + 5 + 7 = ?", true]
    ],
    "Observa a relação entre o n.º da figura e a soma dos ímpares!"
);

// Nível 2: Balanças de Igualdade
const SVG_BAL_DISTRIB_1 = criarSvgBalancaIgualdade("(5 × 13) + (9 × 13)", "▲ × 13", "Observa quantos grupos de 13 há no prato esquerdo");
const SVG_BAL_DISTRIB_2 = criarSvgBalancaIgualdade("(83 × 56) − (83 × 6)", "83 × ◆", "Retirámos 6 grupos de 83 aos 56 grupos de 83");
const SVG_BAL_DISTRIB_3 = criarSvgBalancaIgualdade("32 × 11", "(32 × 10) + ★", "Decompõe 11 em 10 + 1 sem fazer a conta grande");
const SVG_BAL_DISTRIB_4 = criarSvgBalancaIgualdade("23 × 17", "23 × (10 + ❖)", "Decompõe o número 17 em dezena + unidades");
const SVG_BAL_DIV_1 = criarSvgBalancaIgualdade("132 : 2", "(120 : 2) + (■ : 2)", "Decompõe o dividendo 132 em 120 + 12");
const SVG_BAL_COMPENSACAO = criarSvgBalancaIgualdade("45 × 19", "(45 × 20) − ●", "Multiplicar por 19 é multiplicar por 20 e tirar 1 vez 45");

// Nível 3: Sem Fazer Contas
const SVG_COMP_125_250 = criarSvgComparacaoExpressoes("125 : 5", "250 : 5", "O divisor é igual (5), mas o dividendo duplicou");
const SVG_COMP_DIVISOR = criarSvgComparacaoExpressoes("240 : 6", "240 : 12", "O dividendo é igual (240), mas o divisor mudou");
const SVG_COMP_MULT_1 = criarSvgComparacaoExpressoes("36 × 15", "36 × 18", "Ambos multiplicam o mesmo fator 36");
const SVG_COMP_DOBRO_METADE = criarSvgComparacaoExpressoes("18 × 50", "9 × 100", "Um fator passou a metade e o outro passou ao dobro");
const SVG_COMP_SOMA_IGUAL = criarSvgComparacaoExpressoes("480 + 325", "485 + 320", "Compara as parcelas sem somar até ao fim");
const SVG_COMP_SUB_IGUAL = criarSvgComparacaoExpressoes("750 − 290", "760 − 300", "Adicionámos 10 a ambos os termos da subtração");

// Nível 4: Divisão por 10, 100 e 1000
const SVG_DIV_5000_100 = criarSvgMaquinaDivisao("5000", "÷ 100", "?", "5000 : 100 = 5000 : 10 : 10");
const SVG_DIV_84000_1000 = criarSvgMaquinaDivisao("84 000", "÷ 1000", "?", "Dividir por 1000 é dividir três vezes por 10");
const SVG_DIV_350_100 = criarSvgMaquinaDivisao("350", "÷ 100", "?", "A vírgula recua 2 casas decimais para a esquerda");
const SVG_DIV_45_1000 = criarSvgMaquinaDivisao("45", "÷ 1000", "?", "45 milésimas = 0,045");
const SVG_DIV_MISTERIO = criarSvgMaquinaDivisao("6400", "÷ ?", "64", "Descobre por quanto foi dividido o número inicial");
const SVG_DIV_7_10 = criarSvgMaquinaDivisao("7", "÷ 10", "?", "7 unidades divididas por 10 = 7 décimas");

// =========================================================================
// 4. CONFIGURAÇÃO PRINCIPAL E PERGUNTAS DOS 4 NÍVEIS
// =========================================================================
const CONFIG_JOGO = {
    id: "matematica-4ano-algebra",
    titulo: "Mestre da Álgebra",
    subtituloMenu: "Descobre padrões em sequências, equilibra igualdades e calcula mentalmente!",
    cooldownDica: 3,
    niveis: [
        // =====================================================================
        // NÍVEL 1: SEQUÊNCIAS DE CRESCIMENTO
        // =====================================================================
        {
            id: 1,
            titulo: "Sequências de Crescimento",
            subtitulo: "Descobrir a regra e prever termos distantes",
            icone: criarSvgIconeMenu("sequencias"),
            corClasse: "bg-rosa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "input",
                    pergunta: "Observa a sequência de blocos em estrela na imagem.\nQuantos blocos terá a <span class='destaque-badge'>Figura 4</span>?",
                    imagemPergunta: SVG_SEQ_ESTRELA_BLOCOS,
                    proporcaoPergunta: "auto",
                    dica: "Cada figura tem 1 bloco central mais 3 braços com 4 blocos cada: 1 + 3 × 4.",
                    placeholder: "Ex: 123",
                    unidade: "blocos",
                    correta: ["13"]
                },
                {
                    id: 102,
                    tipo: "input",
                    pergunta: "Na mesma sequência em estrela (1 bloco central + 3 braços iguais ao n.º da figura), quantos blocos tem a <span class='destaque-badge'>Figura 10</span>?",
                    imagemPergunta: SVG_TAB_SEQ_3N_MAIS_1,
                    proporcaoPergunta: "auto",
                    dica: "Usa a regra da tabela: multiplica o número da figura (10) por 3 e soma 1.",
                    placeholder: "Ex: 123",
                    unidade: "blocos",
                    correta: ["31"]
                },
                {
                    id: 103,
                    tipo: "input",
                    pergunta: "Seguindo a regra <span class='destaque-badge'>n.º da figura × 3 + 1</span>\n quantos blocos são precisos para construir a <span class='destaque-amarelo'>Figura 100</span>?",
                    imagemPergunta: SVG_SEQ_ESTRELA_BLOCOS,
                    proporcaoPergunta: "auto",
                    dica: "Calcula 100 × 3 e depois adiciona o bloco central (+ 1).",
                    placeholder: "Ex: 123",
                    unidade: "blocos",
                    correta: ["301"]
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Qual expressão traduz corretamente o número de blocos\n da sequência em estrela para qualquer figura <span class='destaque-badge'>F</span>?",
                    imagemPergunta: SVG_SEQ_ESTRELA_BLOCOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "3 × F + 1",
                        "4 × F",
                        "F + 3",
                        "3 × F − 1"
                    ],
                    correta: "3 × F + 1"
                },
                {
                    id: 105,
                    tipo: "input",
                    pergunta: "Numa sequência que cresce segundo a regra <span class='destaque-amarelo'>3 × F + 1</span>,\n uma figura foi construída com exatamente <span class='destaque-badge'>25 blocos</span>.\nQual é o <span class='destaque-texto-verde'>número</span> dessa figura?",
                    dica: "Tira o bloco central (25 − 1 = 24) e divide os restantes pelos 3 braços iguais (24 : 3).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["8"]
                },
                {
                    id: 106,
                    tipo: "input",
                    pergunta: "Observa as construções lineares com cubos unidos por uma face.\nQuantos autocolantes são precisos para cobrir todas as faces visíveis de <span class='destaque-badge'>5 cubos</span>?",
                    imagemPergunta: SVG_SEQ_CUBOS_LINHA,
                    proporcaoPergunta: "auto",
                    dica: "Usa a regra 4 × C + 2, substituindo C por 5 cubos.",
                    placeholder: "Ex: 123",
                    unidade: "autocolantes",
                    correta: ["22"]
                },
                {
                    id: 107,
                    tipo: "input",
                    pergunta: "Na construção linear com cubos <span class='destaque-amarelo'>4 × C + 2</span> faces visíveis,\n quantos autocolantes são necessários para <span class='destaque-badge'>10 cubos</span> unidos em linha?",
                    imagemPergunta: SVG_SEQ_CUBOS_LINHA,
                    proporcaoPergunta: "auto",
                    dica: "4 faces à volta de cada um dos 10 cubos (4 × 10) mais 2 faces nas pontas.",
                    placeholder: "Ex: 123",
                    unidade: "autocolantes",
                    correta: ["42"]
                },
                {
                    id: 108,
                    tipo: "dupla-opcao",
                    pergunta: "O Tiago disse:\n <span class='fala-personagem'>Para saber o número de faces visíveis de 20 cubos unidos em linha, basta multiplicar 20 por 6.</span>\nA afirmação do Tiago está <span class='destaque-texto-verde'>certa</span> ou <span class='destaque-texto-vermelho'>errada</span>?",
                    imagemPergunta: SVG_SEQ_CUBOS_LINHA,
                    proporcaoPergunta: "auto",
                    dica: "Quando os cubos se unem, as faces encostadas deixam de estar visíveis! A regra é 4 × C + 2, não 6 × C.",
                    opcoes: ["Está certa", "Está errada"],
                    correta: "Está errada"
                },
                {
                    id: 109,
                    tipo: "input",
                    pergunta: "Observa a tabela de mesas e cadeiras.\nQuantas cadeiras cabem à volta de <span class='destaque-badge'>15 mesas</span> juntas em fila?",
                    imagemPergunta: SVG_TAB_SEQ_DOBRO_MAIS_2,
                    proporcaoPergunta: "auto",
                    dica: "Cada mesa leva 2 cadeiras (uma à frente e outra atrás) mais 2 cadeiras nas pontas: 2 × 15 + 2.",
                    placeholder: "Ex: 123",
                    unidade: "cadeiras",
                    correta: ["32"]
                },
                {
                    id: 110,
                    tipo: "input",
                    pergunta: "Observa a sequência dos números quadrados na tabela.\nQual é o valor da <span class='destaque-badge'>Figura 6</span>?",
                    imagemPergunta: SVG_TAB_SEQ_QUADRADOS,
                    proporcaoPergunta: "auto",
                    dica: "Na Figura 6, o quadrado tem 6 unidades de lado: 6 × 6.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["36"]
                },
                {
					id: 111,
					tipo: "padrao",
					pergunta: "Qual é a soma dos primeiros <span class='destaque-fundo-azul'>4 números ímpares</span> (<span class='destaque-badge'>1 + 3 + 5 + 7</span>), que corresponde à Figura 4 dos números quadrados?",
					imagemPergunta: SVG_TAB_SEQ_QUADRADOS_FIG4,
					proporcaoPergunta: "auto",
					dica: { tipo: "highlight" },
					opcoes: [
						"16 (que é igual a 4 × 4)",
						"15 (que é igual a 3 × 5)",
						"12 (que é igual a 3 × 4)",
						"20 (que é igual a 4 × 5)"
					],
					correta: "16 (que é igual a 4 × 4)"
				},
                {
                    id: 112,
                    tipo: "input",
                    pergunta: "Observa a sequência numérica: <span class='destaque-badge'>5 , 9 , 13 , 17 , 21 , ...</span>\nQual é o <span class='destaque-texto-verde'>7.º termo</span> desta sequência?",
                    dica: "A sequência aumenta sempre +4 de um termo para o seguinte. O 5.º é 21, o 6.º é 25...",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["29"]
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Na sequência <span class='destaque-badge'>5 , 9 , 13 , 17 , 21 , ...</span>,\n qual é a regra de formação que permite passar de um termo para o seguinte?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Adicionar 4 ao termo anterior",
                        "Multiplicar o termo anterior por 2",
                        "Adicionar 5 ao termo anterior",
                        "Multiplicar o número de ordem por 5"
                    ],
                    correta: "Adicionar 4 ao termo anterior"
                },
                {
                    id: 114,
                    tipo: "input",
                    pergunta: "Uma sequência começa no número <span class='destaque-badge'>3</span> e cada termo seguinte obtém-se <span class='destaque-amarelo'>multiplicando o anterior por 2</span>.\nQual é o <span class='destaque-texto-verde'>5.º termo</span>?",
                    dica: "1.º = 3 | 2.º = 6 | 3.º = 12 | 4.º = 24 | 5.º = ?",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["48"]
                },
                {
                    id: 115,
                    tipo: "input",
                    pergunta: "Numa fila de bandeiras coloridas, a sequência repete-se sempre pela ordem:\n<span class='destaque-badge'>Azul, Verde, Amarela, Vermelha</span>.\nQue cor tem a <span class='destaque-amarelo'>18.ª bandeira</span>?",
                    dica: "O ciclo tem 4 bandeiras: as posições 4, 8, 12 e 16 são Vermelhas. Conta mais 2!",
                    placeholder: "Ex: Azul",
                    unidade: "",
                    correta: ["verde"]
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "Na sequência de triângulos com fósforos: o 1.º triângulo usa <span class='destaque-badge'>3 fósforos</span>, 2 triângulos unidos usam <span class='destaque-badge'>5 fósforos</span> e 3 triângulos unidos usam <span class='destaque-badge'>7 fósforos</span>.\nQuantos fósforos são precisos para <span class='destaque-badge'>10 triângulos</span> unidos?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "21 fósforos (2 × 10 + 1)",
                        "30 fósforos (3 × 10)",
                        "20 fósforos (2 × 10)",
                        "19 fósforos (2 × 10 − 1)"
                    ],
                    correta: "21 fósforos (2 × 10 + 1)"
                },
                {
                    id: 117,
                    tipo: "dupla-opcao",
                    pergunta: "A Inês afirma:\n <span class='fala-personagem'>Na sequência 2, 4, 6, 8, 10..., o 50.º termo é um número ímpar.</span>\nEsta afirmação é <span class='destaque-texto-verde'>verdadeira</span> ou <span class='destaque-texto-vermelho'>falsa</span>?",
                    dica: "Todos os termos desta sequência são múltiplos de 2, logo são todos números pares.",
                    opcoes: ["É verdadeira", "É falsa"],
                    correta: "É falsa"
                },
                {
                    id: 118,
                    tipo: "input",
                    pergunta: "Num jardim, cada canteiro quadrado tem um perímetro de <span class='destaque-fundo-azul'>4 × L</span> metros.\nQual é o perímetro de um canteiro com <span class='destaque-badge'>12 metros</span> de lado?",
                    dica: "Substitui L por 12 na expressão 4 × L.",
                    placeholder: "Ex: 123",
                    unidade: "m",
                    correta: ["48"]
                },
                {
                    id: 119,
                    tipo: "input",
                    pergunta: "Observa a sequência decrescente:\n <span class='destaque-badge'>100 , 92 , 84 , 76 , ...</span>\nQual é o <span class='destaque-texto-verde'>6.º termo</span> desta sequência?",
                    dica: "A sequência diminui sempre 8 unidades de cada vez. O 4.º é 76, o 5.º é 68...",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["60"]
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Para calcular a área de um retângulo usa-se a expressão <span class='destaque-fundo-azul'>C × L</span> (Comprimento × Largura).\nSe <span class='destaque-badge'>C = 9 cm</span> e <span class='destaque-badge'>L = 4 cm</span>, o que representa o valor <span class='destaque-badge'>36</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "A área do retângulo em centímetros quadrados (36 cm²)",
                        "O perímetro do retângulo em centímetros (36 cm)",
                        "A soma do comprimento com a largura",
                        "O número de lados do retângulo"
                    ],
                    correta: "A área do retângulo em centímetros quadrados (36 cm²)"
                }
            ]
        },

        // =====================================================================
        // NÍVEL 2: EQUILIBRA A IGUALDADE
        // =====================================================================
        {
            id: 2,
            titulo: "Equilibra a Igualdade",
            subtitulo: "Descobrir símbolos desconhecidos e propriedades",
            icone: criarSvgIconeMenu("igualdades"),
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "input",
                    pergunta: "Observa a balança em equilíbrio:\n<span class='destaque-badge'>(5 × 13) + (9 × 13) = ▲ × 13</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>▲</span>?",
                    imagemPergunta: SVG_BAL_DISTRIB_1,
                    proporcaoPergunta: "auto",
                    dica: "Não precisas de multiplicar por 13! Soma apenas 5 grupos + 9 grupos.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["14"]
                },
                {
                    id: 202,
                    tipo: "input",
                    pergunta: "Observa a igualdade na balança:\n<span class='destaque-badge'>(83 × 56) − (83 × 6) = 83 × ◆</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>◆</span>?",
                    imagemPergunta: SVG_BAL_DISTRIB_2,
                    proporcaoPergunta: "auto",
                    dica: "Calcula apenas a diferença entre 56 e 6 (56 − 6).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["50"]
                },
                {
                    id: 203,
                    tipo: "input",
                    pergunta: "Observa a balança:\n<span class='destaque-badge'>32 × 11 = (32 × 10) + ★</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>★</span>?",
                    imagemPergunta: SVG_BAL_DISTRIB_3,
                    proporcaoPergunta: "auto",
                    dica: "32 × 11 é igual a 32 × 10 mais 1 vez 32.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["32"]
                },
                {
                    id: 204,
                    tipo: "input",
                    pergunta: "Completa a igualdade observando a balança:\n<span class='destaque-badge'>23 × 17 = 23 × (10 + ❖)</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>❖</span>?",
                    imagemPergunta: SVG_BAL_DISTRIB_4,
                    proporcaoPergunta: "auto",
                    dica: "Para obter 17 dentro dos parênteses, quanto falta somar a 10?",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["7"]
                },
                {
                    id: 205,
                    tipo: "input",
                    pergunta: "Observa a decomposição da divisão na balança:\n<span class='destaque-badge'>132 : 2 = (120 : 2) + (■ : 2)</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>■</span>?",
                    imagemPergunta: SVG_BAL_DIV_1,
                    proporcaoPergunta: "auto",
                    dica: "O dividendo 132 foi partido em 120 + ■. Quanto é 132 − 120?",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["12"]
                },
                {
                    id: 206,
                    tipo: "input",
                    pergunta: "Observa a estratégia de compensação na balança:\n<span class='destaque-badge'>45 × 19 = (45 × 20) − ●</span>\nQual é o valor do símbolo <span class='destaque-amarelo'>●</span>?",
                    imagemPergunta: SVG_BAL_COMPENSACAO,
                    proporcaoPergunta: "auto",
                    dica: "20 vezes 45 tem 1 grupo de 45 a mais do que 19 vezes 45.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["45"]
                },
                {
                    id: 207,
                    tipo: "dupla-opcao",
                    pergunta: "Analisa a igualdade:\n<span class='destaque-badge'>24 × 15 = (24 × 10) + (24 × 5)</span>\nEsta igualdade é <span class='destaque-texto-verde'>verdadeira</span> ou <span class='destaque-texto-vermelho'>falsa</span>?",
                    dica: "15 decompõe-se em 10 + 5, e o 24 multiplica ambas as parcelas (propriedade distributiva).",
                    opcoes: ["É verdadeira", "É falsa"],
                    correta: "É verdadeira"
                },
                {
                    id: 208,
                    tipo: "dupla-opcao",
                    pergunta: "O Pedro escreveu no caderno:\n<span class='destaque-badge'>18 × 12 = (18 × 10) + 2</span>\nA igualdade do Pedro é <span class='destaque-texto-verde'>verdadeira</span> ou <span class='destaque-texto-vermelho'>falsa</span>?",
                    dica: "Faltou multiplicar o 18 também pelo 2! Seria (18 × 10) + (18 × 2).",
                    opcoes: ["É verdadeira", "É falsa"],
                    correta: "É falsa"
                },
                {
                    id: 209,
                    tipo: "input",
                    pergunta: "Descobre o número desconhecido representado por <span class='destaque-badge'>N</span>:\n<span class='destaque-badge'>150 + N = 400 − 50</span>",
                    dica: "Primeiro calcula o lado direito (400 − 50 = 350). Depois descobre quanto falta de 150 para 350.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["200"]
                },
                {
                    id: 210,
                    tipo: "input",
                    pergunta: "Descobre o valor do símbolo <span class='destaque-amarelo'>♥</span> na igualdade:\n<span class='destaque-badge'>360 : 6 = (300 : 6) + (♥ : 6)</span>",
                    dica: "O número 360 foi decomposto em 300 + ♥.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["60"]
                },
                {
                    id: 211,
                    tipo: "padrao",
                    pergunta: "Qual das expressões seguintes é <span class='destaque-texto-verde'>equivalente</span> a <span class='destaque-badge'>240 : 8</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "(240 : 2) : 4",
                        "240 : 4 + 240 : 4",
                        "(200 : 8) + 40",
                        "240 × 8"
                    ],
                    correta: "(240 : 2) : 4"
                },
                {
                    id: 212,
                    tipo: "input",
                    pergunta: "Se <span class='destaque-badge'>★ + ★ + ★ = 27</span> e <span class='destaque-badge'>★ + ● = 15</span>, qual é o valor de <span class='destaque-amarelo'>●</span>?",
                    dica: "Primeiro descobre quanto vale uma estrela (27 : 3 = 9). Depois substitui na segunda igualdade!",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["6"]
                },
                {
                    id: 213,
                    tipo: "input",
                    pergunta: "Completa a igualdade de multiplicação:\n<span class='destaque-badge'>16 × 25 = 8 × ▲</span>\nQual é o valor de <span class='destaque-amarelo'>▲</span>?",
                    dica: "O 16 passou a metade (8), por isso o 25 tem de passar ao dobro!",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["50"]
                },
                {
                    id: 214,
                    tipo: "input",
                    pergunta: "Completa a igualdade da divisão:\n<span class='destaque-badge'>480 : 12 = 240 : ◆</span>\nQual é o valor de <span class='destaque-amarelo'>◆</span>?",
                    dica: "Se o dividendo passou a metade (de 480 para 240), o divisor também passa a metade (de 12 para...).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["6"]
                },
                {
                    id: 215,
                    tipo: "dupla-opcao",
                    pergunta: "Verifica se a igualdade com decimais está equilibrada:\n<span class='destaque-badge'>4,5 + 2,5 = 10 − 3</span>\nEsta igualdade é <span class='destaque-texto-verde'>verdadeira</span> ou <span class='destaque-texto-vermelho'>falsa</span>?",
                    dica: "4,5 + 2,5 = 7,0 e 10 − 3 = 7. Ambos os lados valem 7!",
                    opcoes: ["É verdadeira", "É falsa"],
                    correta: "É verdadeira"
                },
                {
                    id: 216,
                    tipo: "input",
                    pergunta: "Descobre o valor de <span class='destaque-badge'>X</span> na igualdade:\n<span class='destaque-badge'>(7 × 12) + (3 × 12) = X × 12</span>",
                    dica: "7 grupos de 12 mais 3 grupos de 12 dão quantos grupos de 12?",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["10"]
                },
                {
                    id: 217,
                    tipo: "padrao",
                    pergunta: "Que propriedade das operações garante que <span class='destaque-badge'>4 × (15 × 25) = (4 × 25) × 15</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Propriedades comutativa e associativa da multiplicação",
                        "Propriedade distributiva da divisão",
                        "Elemento neutro da adição",
                        "A igualdade está incorreta"
                    ],
                    correta: "Propriedades comutativa e associativa da multiplicação"
                },
                {
                    id: 218,
                    tipo: "input",
                    pergunta: "Calcula mentalmente o valor de <span class='destaque-amarelo'>★</span>:\n<span class='destaque-badge'>99 × 7 = (100 × 7) − ★</span>",
                    dica: "100 grupos de 7 menos 1 grupo de 7.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["7"]
                },
                {
                    id: 219,
                    tipo: "input",
                    pergunta: "Se <span class='destaque-badge'>2 × A + 4 = 20</span>, qual é o número representado pela letra <span class='destaque-badge'>A</span>?",
                    dica: "Se 2 × A + 4 = 20, então 2 × A = 16. Qual é a metade de 16?",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["8"]
                },
                {
                    id: 220,
                    tipo: "dupla-opcao",
                    pergunta: "Analisa a igualdade:\n<span class='destaque-badge'>84 : 4 = (80 : 4) + (4 : 4)</span>\nEsta igualdade é <span class='destaque-texto-verde'>verdadeira</span> ou <span class='destaque-texto-vermelho'>falsa</span>?",
                    dica: "80 : 4 = 20 e 4 : 4 = 1; somando dá 21, que é exatamente 84 : 4.",
                    opcoes: ["É verdadeira", "É falsa"],
                    correta: "É verdadeira"
                }
            ]
        },

		// =====================================================================
        // NÍVEL 3: SEM FAZER CONTAS (COMPARAÇÃO ESTRUTURAL
        // =====================================================================
        {
            id: 3,
            titulo: "Sem Fazer Contas",
            subtitulo: "Comparar expressões usando os sinais <, > ou =",
            icone: criarSvgIconeMenu("sem_contas"),
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "<span class='destaque-badge'>125 : 5</span>  <span class='destaque-badge'>250 : 5</span>\nQue sinal completa corretamente <span class='destaque-badge'>125 : 5</span>  <span class='destaque-amarelo'>?</span>  <span class='destaque-badge'>250 : 5</span>?",
                    imagemPergunta: SVG_COMP_125_250,
                    proporcaoPergunta: "auto",
                    dica: "Quando dividimos pelo mesmo número (5), quanto maior for o dividendo, maior é o resultado.",
                    opcoes: [
                        "<  (125 : 5 é menor que 250 : 5)",
                        ">  (125 : 5 é maior que 250 : 5)",
                        "=  (têm exatamente o mesmo valor)",
                        "Não é possível comparar sem dividir"
                    ],
                    correta: "<  (125 : 5 é menor que 250 : 5)"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "<span class='destaque-badge'>240 : 6</span>  <span class='destaque-badge'>240 : 12</span>\nQual é a relação correta entre as duas expressões?",
                    imagemPergunta: SVG_COMP_DIVISOR,
                    proporcaoPergunta: "auto",
                    dica: "Se dividires 240 por menos pessoas (6), cada parte fica maior do que se dividires por 12!",
                    opcoes: [
                        "240 : 6 > 240 : 12",
                        "240 : 6 < 240 : 12",
                        "240 : 6 = 240 : 12",
                        "240 : 12 é o dobro de 240 : 6"
                    ],
                    correta: "240 : 6 > 240 : 12"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Sem calcular o produto, compara:\n<span class='destaque-badge'>36 × 15</span> e <span class='destaque-badge'>36 × 18</span>",
                    imagemPergunta: SVG_COMP_MULT_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "36 × 15 < 36 × 18",
                        "36 × 15 > 36 × 18",
                        "36 × 15 = 36 × 18",
                        "36 × 15 é maior por 3 unidades"
                    ],
                    correta: "36 × 15 < 36 × 18"
                },
                {
                    id: 304,
                    tipo: "padrao",
                    pergunta: "Observa as expressões na imagem.\nQual é a relação entre elas?",
                    imagemPergunta: SVG_COMP_DOBRO_METADE,
                    proporcaoPergunta: "auto",
                    dica: "18 passou para metade (9) e 50 passou para o dobro (100), logo o produto mantém-se igual!",
                    opcoes: [
                        "18 × 50 = 9 × 100",
                        "18 × 50 > 9 × 100",
                        "18 × 50 < 9 × 100",
                        "9 × 100 é o dobro de 18 × 50"
                    ],
                    correta: "18 × 50 = 9 × 100"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Compara sem efetuar a adição:\n<span class='destaque-badge'>480 + 325</span> e <span class='destaque-badge'>485 + 320</span>",
                    imagemPergunta: SVG_COMP_SOMA_IGUAL,
                    proporcaoPergunta: "auto",
                    dica: "A primeira parcela aumentou 5 (480 para 485), mas a segunda diminuiu 5 (325 para 320).",
                    opcoes: [
                        "480 + 325 = 485 + 320",
                        "480 + 325 > 485 + 320",
                        "480 + 325 < 485 + 320",
                        "485 + 320 é maior em 5 unidades"
                    ],
                    correta: "480 + 325 = 485 + 320"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Compara estas duas subtrações sem calcular:\n<span class='destaque-badge'>750 − 290</span>  <span class='destaque-badge'>760 − 300</span>",
                    imagemPergunta: SVG_COMP_SUB_IGUAL,
                    proporcaoPergunta: "auto",
                    dica: "Na subtração, se somares 10 a ambos os números, a diferença entre eles não se altera!",
                    opcoes: [
                        "750 − 290 = 760 − 300",
                        "750 − 290 > 760 − 300",
                        "750 − 290 < 760 − 300",
                        "760 − 300 é maior em 10 unidades"
                    ],
                    correta: "750 − 290 = 760 − 300"
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "Como ficam ordenadas por <span class='destaque-texto-verde'>ordem crescente</span> as expressões?\n<span class='destaque-badge'>125 : 5</span>  <span class='destaque-badge'>125 : 10</span>  <span class='destaque-badge'>250 : 10</span>  <span class='destaque-badge'>250 : 5</span>",
                    dica: "A menor é dividir o número pequeno (125) por 10; a maior é dividir o número grande (250) por 5.",
                    opcoes: [
                        "125 : 10  <  125 : 5  =  250 : 10  <  250 : 5",
                        "125 : 5  <  125 : 10  <  250 : 5  <  250 : 10",
                        "250 : 5  <  250 : 10  <  125 : 5  <  125 : 10",
                        "125 : 10  <  250 : 10  <  125 : 5  <  250 : 5"
                    ],
                    correta: "125 : 10  <  125 : 5  =  250 : 10  <  250 : 5"
                },
                {
                    id: 308,
                    tipo: "dupla-opcao",
                    pergunta: "Sem calcular o resultado exato:\nA expressão <span class='destaque-badge'>132 : 2</span> tem um valor <span class='destaque-texto-verde'>maior</span> ou <span class='destaque-texto-vermelho'>menor</span> do que <span class='destaque-badge'>126 : 2</span>?",
                    dica: "Como 132 = 120 + 12 e 126 = 120 + 6, basta comparar 12 : 2 com 6 : 2 .",
                    opcoes: ["É maior (>)", "É menor (<)"],
                    correta: "É maior (>)"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Qual das expressões seguintes tem <span class='destaque-texto-verde'>exatamente o mesmo valor</span> que <span class='destaque-badge'>48 × 25</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "24 × 50",
                        "48 × 20 + 5",
                        "40 × 25 + 8",
                        "48 × 100"
                    ],
                    correta: "24 × 50"
                },
                {
                    id: 310,
                    tipo: "dupla-opcao",
                    pergunta: "Compara sem fazer contas:\n<span class='destaque-badge'>600 − 185</span> e <span class='destaque-badge'>600 − 215</span>\nQual das duas expressões dá um resultado <span class='destaque-texto-verde'>maior</span>?",
                    dica: "Partindo do mesmo número (600), quanto menos tirares (185), mais sobra!",
                    opcoes: ["600 − 185 é maior", "600 − 215 é maior"],
                    correta: "600 − 185 é maior"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Que sinal deve ser colocado entre as duas expressões?\n<span class='destaque-badge'>(15 × 8) + (15 × 2)  ?  15 × 10</span>",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "=  (são equivalentes)",
                        ">  (a da esquerda é maior)",
                        "<  (a da esquerda é menor)",
                        "≠  (são diferentes)"
                    ],
                    correta: "=  (são equivalentes)"
                },
                {
                    id: 312,
                    tipo: "padrao",
                    pergunta: "Sem efetuar o cálculo, qual destas expressões tem o <span class='destaque-amarelo'>maior resultado</span>?",
                    dica: "Procura o maior dividendo dividido pelo menor divisor.",
                    opcoes: [
                        "800 : 4",
                        "800 : 8",
                        "400 : 4",
                        "400 : 8"
                    ],
                    correta: "800 : 4"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "Sem efetuar o cálculo, qual destas expressões tem o <span class='destaque-texto-vermelho'>menor resultado</span>?",
                    dica: "Procura o menor dividendo dividido pelo maior divisor.",
                    opcoes: [
                        "360 : 9",
                        "360 : 3",
                        "720 : 9",
                        "720 : 3"
                    ],
                    correta: "360 : 9"
                },
                {
                    id: 314,
                    tipo: "dupla-opcao",
                    pergunta: "Compara com números decimais sem calcular:\n<span class='destaque-badge'>12,5 × 4</span> e <span class='destaque-badge'>25 × 2</span>\nEstas duas expressões são <span class='destaque-texto-verde'>iguais</span> ou <span class='destaque-texto-vermelho'>diferentes</span>?",
                    dica: "O dobro de 12,5 é 25 e a metade de 4 é 2, por isso os produtos são iguais!",
                    opcoes: ["São iguais (=)", "São diferentes (≠)"],
                    correta: "São iguais (=)"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "Observa as duas expressões:\n<span class='destaque-badge'>35 × 12</span>  <span class='destaque-badge'>35 × 10 + 35 × 2</span>\nSem fazer contas, podemos afirmar que são iguais porque...",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "12 foi decomposto em 10 + 2 aplicando a propriedade distributiva",
                        "qualquer multiplicação dá sempre o mesmo que uma adição",
                        "35 + 12 é igual a 35 + 10 + 2",
                        "a ordem dos fatores altera o produto"
                    ],
                    correta: "12 foi decomposto em 10 + 2 aplicando a propriedade distributiva"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Compara sem fazer contas:\n<span class='destaque-badge'>1000 − 450</span> e <span class='destaque-badge'>950 − 450</span>",
                    dica: "Em ambas retiramos 450, mas a primeira começa num número maior (1000).",
                    opcoes: [
                        "1000 − 450 > 950 − 450",
                        "1000 − 450 < 950 − 450",
                        "1000 − 450 = 950 − 450",
                        "950 − 450 é maior por 50 unidades"
                    ],
                    correta: "1000 − 450 > 950 − 450"
                },
                {
                    id: 317,
                    tipo: "dupla-opcao",
                    pergunta: "Sem calcular:\n<span class='destaque-badge'>42 × 0,5</span> é <span class='destaque-texto-verde'>igual</span> ou <span class='destaque-texto-vermelho'>diferente</span> de <span class='destaque-badge'>42 : 2</span>?",
                    dica: "Multiplicar por 0,5 (meia unidade) é exatamente o mesmo que dividir por 2.",
                    opcoes: ["É igual (=)", "É diferente (≠)"],
                    correta: "É igual (=)"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Qual expressão tem o <span class='destaque-texto-verde'>mesmo valor</span> que <span class='destaque-badge'>64 × 0,25</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "64 : 4",
                        "64 : 2",
                        "64 × 4",
                        "64 − 25"
                    ],
                    correta: "64 : 4"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "Que sinal torna a comparação verdadeira?\n<span class='destaque-badge'>29 × 11  ?  30 × 11</span>",
                    dica: "29 grupos de 11 são menos do que 30 grupos de 11.",
                    opcoes: [
                        "<",
                        ">",
                        "=",
                        "≥"
                    ],
                    correta: "<"
                },
                {
                    id: 320,
                    tipo: "dupla-opcao",
                    pergunta: "A Sofia disse:\n <span class='fala-personagem'>Sem fazer contas, sei que «500 : 25» dá o mesmo resultado que «1000 : 50».</span>\nA Sofia tem <span class='destaque-texto-verde'>razão</span> ou <span class='destaque-texto-vermelho'>não tem razão</span>?",
                    dica: "Duplicámos tanto o dividendo (500 → 1000) como o divisor (25 → 50), mantendo o quociente!",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                }
            ]
        },

        // =====================================================================
        // NÍVEL 4: DIVISÃO MENTAL POR 10, 100 E 1000
        // =====================================================================
        {
            id: 4,
            titulo: "Divisão por 10, 100 e 1000",
            subtitulo: "Cálculo mental com naturais e decimais",
            icone: criarSvgIconeMenu("divisao_potencias"),
            corClasse: "bg-roxo",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    pergunta: "Observa a máquina de divisão:\nQuanto é <span class='destaque-badge'>5000 : 100</span>?",
                    imagemPergunta: SVG_DIV_5000_100,
                    proporcaoPergunta: "auto",
                    dica: "Dividir por 100 é dividir duas vezes por 10 (5000 : 10 = 500; 500 : 10 = ?).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["50"]
                },
                {
                    id: 402,
                    tipo: "input",
                    pergunta: "Calcula mentalmente o quociente:\n<span class='destaque-badge'>84 000 : 1000</span> = ?",
                    imagemPergunta: SVG_DIV_84000_1000,
                    proporcaoPergunta: "auto",
                    dica: "Dividir por 1000 equivale a dividir três vezes por 10 (retira três zeros).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["84"]
                },
                {
                    id: 403,
                    tipo: "input",
                    pergunta: "Agora com resultado decimal! Observa a máquina:\nQuanto é <span class='destaque-badge'>350 : 100</span>?",
                    imagemPergunta: SVG_DIV_350_100,
                    proporcaoPergunta: "auto",
                    dica: "A vírgula recua duas ordens para a esquerda: de 350,0 passa para 3,50 (ou 3,5).",
                    placeholder: "Ex: 2,3",
                    unidade: "",
                    correta: ["3,5", "3,50"]
                },
                {
                    id: 404,
                    tipo: "input",
                    pergunta: "Associa às milésimas:\nQuanto é <span class='destaque-badge'>45 : 1000</span>?",
                    imagemPergunta: SVG_DIV_45_1000,
                    proporcaoPergunta: "auto",
                    dica: "45 dividido por 1000 corresponde a 45 milésimas: 0,045.",
                    placeholder: "Ex: 0,123",
                    unidade: "",
                    correta: ["0,045"]
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Observa a máquina mistério: o número <span class='destaque-badge'>6400</span> entrou na máquina e saiu <span class='destaque-badge'>64</span>.\nPor quanto foi dividido?",
                    imagemPergunta: SVG_DIV_MISTERIO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "÷ 100",
                        "÷ 10",
                        "÷ 1000",
                        "÷ 10 000"
                    ],
                    correta: "÷ 100"
                },
                {
                    id: 406,
                    tipo: "input",
                    pergunta: "Associa às décimas:\nQuanto é <span class='destaque-badge'>7 : 10</span>?",
                    imagemPergunta: SVG_DIV_7_10,
                    proporcaoPergunta: "auto",
                    dica: "7 unidades divididas por 10 são 7 décimas (0,7).",
                    placeholder: "Ex: 0,1",
                    unidade: "",
                    correta: ["0,7"]
                },
                {
                    id: 407,
                    tipo: "input",
                    pergunta: "Calcula mentalmente:\n<span class='destaque-badge'>920 : 10</span> = ?",
                    dica: "Dividir por 10 desloca os algarismos uma ordem para a direita.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["92"]
                },
                {
                    id: 408,
                    tipo: "input",
                    pergunta: "Calcula mentalmente:\n<span class='destaque-badge'>12 500 : 100</span> = ?",
                    dica: "Divide 12 500 por 10 e depois volta a dividir por 10.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["125"]
                },
                {
                    id: 409,
                    tipo: "input",
                    pergunta: "Calcula o quociente decimal:\n<span class='destaque-badge'>48 : 10</span> = ?",
                    dica: "48 décimas equivalem a 4 unidades e 8 décimas (4,8).",
                    placeholder: "Ex: 1,8",
                    unidade: "",
                    correta: ["4,8"]
                },
                {
                    id: 410,
                    tipo: "input",
                    pergunta: "Calcula o quociente decimal:\n<span class='destaque-badge'>9 : 100</span> = ?",
                    dica: "9 dividido por 100 são 9 centésimas: 0,09.",
                    placeholder: "Ex: 0,01",
                    unidade: "",
                    correta: ["0,09"]
                },
                {
                    id: 411,
                    tipo: "dupla-opcao",
                    pergunta: "O Lucas disse:\n <span class='fala-personagem'>Dividir um número por «1000» é exatamente o mesmo que dividi-lo três vezes seguidas por «10».</span>\nO Lucas está <span class='destaque-texto-verde'>certo</span> ou <span class='destaque-texto-vermelho'>errado</span>?",
                    dica: "Como 10 × 10 × 10 = 1000, dividir por 10 : 10 : 10 equivale a dividir por 1000.",
                    opcoes: ["Está certo", "Está errado"],
                    correta: "Está certo"
                },
                {
                    id: 412,
                    tipo: "input",
                    pergunta: "Descobre o divisor desconhecido:\n<span class='destaque-badge'>45 000 : ▲ = 45</span>\nQual é o valor de <span class='destaque-amarelo'>▲</span>?",
                    dica: "O número 45 000 perdeu três zeros para se tornar 45.",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["1000"]
                },
                {
                    id: 413,
                    tipo: "input",
                    pergunta: "Descobre o número inicial (dividendo):\n<span class='destaque-badge'>■ : 100 = 36</span>\nQual é o valor de <span class='destaque-amarelo'>■</span>?",
                    dica: "A operação inversa de dividir por 100 é multiplicar por 100 (36 × 100).",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["3600"]
                },
                {
                    id: 414,
                    tipo: "input",
                    pergunta: "Uma fábrica produziu <span class='destaque-badge'>2400</span> lápis e embalou-os em caixas de <span class='destaque-badge'>100 lápis</span> cada.\nQuantas caixas foram enchidas?",
                    dica: "Divide 2400 por 100.",
                    placeholder: "Ex: 123",
                    unidade: "caixas",
                    correta: ["24"]
                },
                {
                    id: 415,
                    tipo: "input",
                    pergunta: "Um pacote com <span class='destaque-badge'>1000 folhas</span> de papel custa <span class='destaque-badge'>12 €</span>.\nQuanto custam <span class='destaque-badge'>100 folhas</span> (a décima parte do pacote)?",
                    dica: "Divide 12 € por 10 (12 : 10).",
                    placeholder: "Ex: 1,23",
                    unidade: "€",
                    correta: ["1,2", "1,20"]
                },
                {
                    id: 416,
                    tipo: "padrao",
                    pergunta: "Qual das frações seguintes representa o mesmo valor que <span class='destaque-badge'>1 : 100</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "0,01 (uma centésima)",
                        "0,1 (uma décima)",
                        "0,001 (uma milésima)",
                        "1,00 (uma unidade)"
                    ],
                    correta: "0,01 (uma centésima)"
                },
                {
                    id: 417,
                    tipo: "input",
                    pergunta: "Converte de centímetros para metros dividindo por 100 (<span class='destaque-badge'>1 cm = 0,01 m</span>):\nQuanto é <span class='destaque-badge'>250 cm</span> em metros?",
                    dica: "Calcula 250 : 100.",
                    placeholder: "Ex: 3,4",
                    unidade: "m",
                    correta: ["2,5", "2,50"]
                },
                {
                    id: 418,
                    tipo: "input",
                    pergunta: "Converte de milímetros para metros dividindo por 1000 (<span class='destaque-badge'>1 mm = 0,001 m</span>):\nQuanto é <span class='destaque-badge'>750 mm</span> em metros?",
                    dica: "Calcula 750 : 1000.",
                    placeholder: "Ex: 1,23",
                    unidade: "m",
                    correta: ["0,75", "0,750"]
                },
                {
                    id: 419,
                    tipo: "dupla-opcao",
                    pergunta: "Compara os dois resultados:\n<span class='destaque-badge'>800 : 100</span> e <span class='destaque-badge'>80 : 10</span>\nEstes dois quocientes são <span class='destaque-texto-verde'>iguais</span> ou <span class='destaque-texto-vermelho'>diferentes</span>?",
                    dica: "800 : 100 = 8 e 80 : 10 = 8.",
                    opcoes: ["São iguais (=)", "São diferentes (≠)"],
                    correta: "São iguais (=)"
                },
                {
                    id: 420,
                    tipo: "input",
                    pergunta: "Desafio final de cálculo mental:\n<span class='destaque-badge'>(5000 : 100) + (3000 : 1000)</span> = ?",
                    dica: "Calcula cada divisão separadamente: 5000 : 100 = 50 e 3000 : 1000 = 3. Depois soma!",
                    placeholder: "Ex: 123",
                    unidade: "",
                    correta: ["53"]
                }
            ]
        }
    ]
};		