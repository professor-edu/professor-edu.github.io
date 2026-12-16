/* ==========================================================================
   CONFIGURAÇÃO GERAL E BASE DE DADOS VISUAL — ROLETA DAS AE (4.º ANO)
   ========================================================================== */

const CONFIG_JOGO = {
    titulo: "Roleta Matemática: Desafio Final",
    subtituloMenu: "Gira a roleta, domina os 5 temas e torna-te Lenda da Matemática!",
    rondasPorPartida: 10,
    cooldownDica: 3
};

function svgDataUri(svgString) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgString.trim());
}

/* ==========================================================================
   FÁBRICA DE ILUSTRAÇÕES SVG PREMIUM (DESIGN VETORIAL LIMPO E SEM SOBREPOSIÇÕES)
   ========================================================================== */

// 1. Ábaco Vertical de 6 Ordens com Sombras e Relevo
function criarSvgAbaco(cm, dm, um, c, d, u) {
    const vals = [cm, dm, um, c, d, u];
    const labels = ["CM", "DM", "UM", "C", "D", "U"];
    const cores = [
        { topo: "#60A5FA", base: "#1E3A8A" },
        { topo: "#3B82F6", base: "#1D4ED8" },
        { topo: "#38BDF8", base: "#0369A1" },
        { topo: "#34D399", base: "#047857" },
        { topo: "#FBBF24", base: "#B45309" },
        { topo: "#F87171", base: "#B91C1C" }
    ];

    let defs = `<defs>
        <filter id="sombraAbaco" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.14"/>
        </filter>`;
    cores.forEach((cor, i) => {
        defs += `
        <linearGradient id="gradConta${i}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="${cor.topo}"/>
            <stop offset="100%" stop-color="${cor.base}"/>
        </linearGradient>`;
    });
    defs += `</defs>`;

    let hastes = "";
    vals.forEach((v, idx) => {
        const x = 52 + idx * 59;
        hastes += `
            <rect x="${x - 3}" y="20" width="6" height="104" rx="3" fill="#94A3B8"/>
            <rect x="${x - 16}" y="132" width="32" height="22" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="${x}" y="147" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#1E293B" text-anchor="middle">${labels[idx]}</text>
        `;
        for (let b = 0; b < v; b++) {
            const cy = 115 - b * 10.2;
            hastes += `<rect x="${x - 17}" y="${(cy - 4.5).toFixed(1)}" width="34" height="9" rx="4.5" fill="url(#gradConta${idx})" stroke="#FFFFFF" stroke-width="1.2"/>`;
        }
    });

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 166" width="400" height="166">
            ${defs}
            <rect x="4" y="4" width="392" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <g filter="url(#sombraAbaco)">
                <rect x="24" y="121" width="352" height="9" rx="4.5" fill="#334155"/>
                ${hastes}
            </g>
        </svg>
    `);
}

// 2. Cartão de Expressão / Conceito com Pílula e Tipografia 100% Adaptativas
function criarSvgCartaoCalculo(etiqueta, expressao, tema = "azul") {
    const paletas = {
        azul: { fundo: "#EFF6FF", borda: "#2563EB", badge: "#1E40AF", texto: "#0F172A" },
        roxo: { fundo: "#F5F3FF", borda: "#7C3AED", badge: "#5B21B6", texto: "#1E1B4B" },
        verde: { fundo: "#ECFDF5", borda: "#059669", badge: "#065F46", texto: "#022C22" },
        rosa: { fundo: "#FDF2F8", borda: "#DB2777", badge: "#9D174D", texto: "#500724" }
    };
    const p = paletas[tema] || paletas.azul;

    // Escala dinâmica do tamanho de letra consoante o comprimento do texto
    let fontSize = 26;
    if (expressao.length > 34) fontSize = 15;
    else if (expressao.length > 26) fontSize = 17.5;
    else if (expressao.length > 18) fontSize = 21;

    // Largura adaptativa da pílula superior
    const badgeW = Math.min(340, Math.max(150, etiqueta.length * 8.2 + 34));
    const badgeX = (400 - badgeW) / 2;

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 132" width="400" height="132">
            <rect x="4" y="4" width="392" height="124" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <rect x="16" y="14" width="368" height="104" rx="12" fill="${p.fundo}" stroke="${p.borda}" stroke-width="2.5"/>
            <rect x="${badgeX.toFixed(1)}" y="22" width="${badgeW.toFixed(1)}" height="24" rx="12" fill="${p.badge}"/>
            <text x="200" y="38" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="0.6">${etiqueta}</text>
            <text x="200" y="87" font-family="Roboto, sans-serif" font-size="${fontSize}" font-weight="900" fill="${p.texto}" text-anchor="middle">${expressao}</text>
        </svg>
    `);
}

// 3. Barra de Fração com Brilho e Divisões Bem Definidas
function criarSvgBarraFracao(totalPartes, pintadas, corTop = "#A78BFA", corBot = "#6D28D9") {
    const wTotal = 380, hTotal = 96, margem = 26, wUtil = wTotal - margem * 2;
    const wParte = wUtil / totalPartes;

    let blocos = "";
    for (let i = 0; i < totalPartes; i++) {
        const x = margem + i * wParte;
        const fill = i < pintadas ? "url(#gradBarraFrac)" : "#F8FAFC";
        blocos += `<rect x="${x.toFixed(2)}" y="24" width="${wParte.toFixed(2)}" height="48" fill="${fill}" stroke="#4C1D95" stroke-width="2.4"/>`;
    }

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wTotal} ${hTotal}" width="${wTotal}" height="${hTotal}">
            <defs>
                <linearGradient id="gradBarraFrac" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="${corTop}"/>
                    <stop offset="100%" stop-color="${corBot}"/>
                </linearGradient>
            </defs>
            <rect x="4" y="4" width="${wTotal - 8}" height="${hTotal - 8}" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            ${blocos}
        </svg>
    `);
}

// 4. Círculo de Fração (Setores Circulares Limpos)
function criarSvgCirculoFracao(totalFatias, pintadas, cor = "#7C3AED") {
    const cx = 160, cy = 84, r = 62;
    let fatias = "";
    for (let i = 0; i < totalFatias; i++) {
        const a1 = (-90 + i * (360 / totalFatias)) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * (360 / totalFatias)) * Math.PI / 180;
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2);
        const y2 = cy + r * Math.sin(a2);
        const fill = i < pintadas ? cor : "#F3E8FF";
        fatias += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5"/>`;
    }

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 168" width="320" height="168">
            <rect x="4" y="4" width="312" height="160" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="${r + 3}" fill="none" stroke="#4C1D95" stroke-width="3"/>
            ${fatias}
        </svg>
    `);
}

// 5. Grelha 10x10 (Centésimas / Percentagem)
function criarSvgGrelha100(pintadas, cor = "#7C3AED") {
    let celulas = "";
    let count = 0;
    for (let col = 0; col < 10; col++) {
        for (let row = 0; row < 10; row++) {
            const x = 100 + col * 12;
            const y = 22 + row * 12;
            const fill = count < pintadas ? cor : "#F8FAFC";
            celulas += `<rect x="${x}" y="${y}" width="12" height="12" fill="${fill}" stroke="#94A3B8" stroke-width="0.9"/>`;
            count++;
        }
    }
    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 164" width="320" height="164">
            <rect x="4" y="4" width="312" height="156" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            ${celulas}
            <rect x="100" y="22" width="120" height="120" fill="none" stroke="#4C1D95" stroke-width="2.5"/>
        </svg>
    `);
}

// 6. Reta Numérica de Alta Legibilidade (Zero Sobreposições)
function criarSvgRetaDecimal(inicio, fim, passos, marcadorIdx, cor = "#7C3AED") {
    const w = 400, h = 112, x0 = 44, x1 = 356, y = 58;
    const stepPx = (x1 - x0) / passos;
    let tracos = "";
    for (let i = 0; i <= passos; i++) {
        const x = x0 + i * stepPx;
        const alto = (i === 0 || i === passos) ? 15 : (i === passos / 2 ? 12 : 8);
        const espessura = (i === 0 || i === passos) ? 3 : 2;
        tracos += `<line x1="${x.toFixed(1)}" y1="${y - alto}" x2="${x.toFixed(1)}" y2="${y + alto}" stroke="#334155" stroke-width="${espessura}"/>`;
    }
    const mx = x0 + marcadorIdx * stepPx;

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
            <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
            ${tracos}
            <rect x="${x0 - 28}" y="80" width="56" height="22" rx="6" fill="#F1F5F9"/>
            <text x="${x0}" y="95" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#0F172A" text-anchor="middle">${inicio}</text>
            <rect x="${x1 - 28}" y="80" width="56" height="22" rx="6" fill="#F1F5F9"/>
            <text x="${x1}" y="95" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#0F172A" text-anchor="middle">${fim}</text>
            <polygon points="${mx.toFixed(1)},42 ${(mx - 8).toFixed(1)},24 ${(mx + 8).toFixed(1)},24" fill="${cor}"/>
            <circle cx="${mx.toFixed(1)}" cy="${y}" r="7.5" fill="${cor}" stroke="#FFFFFF" stroke-width="2.5"/>
        </svg>
    `);
}

// 7. Relógio Analógico com Números Principais e Ponteiros Claros
function criarSvgRelogio(horas, minutos) {
    const cx = 160, cy = 86, r = 64;
    let marcas = "";
    for (let i = 0; i < 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        const rIn = (i % 3 === 0) ? r - 10 : r - 6;
        const x1 = cx + rIn * Math.cos(a);
        const y1 = cy + rIn * Math.sin(a);
        const x2 = cx + (r - 2) * Math.cos(a);
        const y2 = cy + (r - 2) * Math.sin(a);
        marcas += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#064E3B" stroke-width="${i % 3 === 0 ? 3 : 1.8}" stroke-linecap="round"/>`;
    }
    const angMin = (minutos * 6 - 90) * Math.PI / 180;
    const angHora = (((horas % 12) + minutos / 60) * 30 - 90) * Math.PI / 180;
    const hx = cx + 34 * Math.cos(angHora);
    const hy = cy + 34 * Math.sin(angHora);
    const mx = cx + 48 * Math.cos(angMin);
    const my = cy + 48 * Math.sin(angMin);

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 172" width="320" height="172">
            <rect x="4" y="4" width="312" height="164" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#059669"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ECFDF5"/>
            ${marcas}
            <text x="${cx}" y="${cy - 41}" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#064E3B" text-anchor="middle">12</text>
            <text x="${cx + 44}" y="${cy + 4}" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#064E3B" text-anchor="middle">3</text>
            <text x="${cx}" y="${cy + 49}" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#064E3B" text-anchor="middle">6</text>
            <text x="${cx - 44}" y="${cy + 4}" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#064E3B" text-anchor="middle">9</text>
            <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#064E3B" stroke-width="5" stroke-linecap="round"/>
            <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="${cx}" cy="${cy}" r="5" fill="#064E3B" stroke="#FFFFFF" stroke-width="1.5"/>
        </svg>
    `);
}

// 8. Copo Medidor Graduado com Pílula Adaptativa e Líquido Alinhado às Paredes
function criarSvgCopoMedidor(litrosTexto, nivelPercent) {
    const alturaAgua = Math.round(88 * (nivelPercent / 100));
    const yAgua = 120 - alturaAgua;

    // Largura dinâmica da caixa de texto inferior para nunca haver cortes
    const pillW = Math.min(280, Math.max(110, litrosTexto.length * 8.2 + 28));
    const pillX = (320 - pillW) / 2;

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 166" width="320" height="166">
            <defs>
                <clipPath id="clipCopo">
                    <polygon points="112,32 208,32 202,120 118,120"/>
                </clipPath>
            </defs>
            <rect x="4" y="4" width="312" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <g clip-path="url(#clipCopo)">
                <rect x="108" y="${yAgua}" width="104" height="${alturaAgua + 4}" fill="#34D399" opacity="0.8"/>
            </g>
            <path d="M110 30 L116 122 H204 L210 30" fill="none" stroke="#064E3B" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
            <line x1="115" y1="52" x2="132" y2="52" stroke="#064E3B" stroke-width="2"/>
            <line x1="116" y1="75" x2="138" y2="75" stroke="#064E3B" stroke-width="2.2"/>
            <line x1="117" y1="98" x2="132" y2="98" stroke="#064E3B" stroke-width="2"/>
            <rect x="${pillX.toFixed(1)}" y="131" width="${pillW.toFixed(1)}" height="24" rx="8" fill="#D1FAE5" stroke="#059669" stroke-width="1.5"/>
            <text x="160" y="147" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">${litrosTexto}</text>
        </svg>
    `);
}

// 9. Gráfico de Barras Profissional com Grelha Horizontal e Espaçamento Amplo
function criarSvgGraficoBarras(dados, corBarra = "#EA580C") {
    const maxVal = Math.max(...dados.map(d => d.valor));
    const w = 400, h = 190, baseY = 148, topY = 30, maxH = baseY - topY;
    const zonaX = 310;
    const slotW = zonaX / dados.length;

    let grelha = "";
    [0.25, 0.5, 0.75, 1].forEach(f => {
        const gy = baseY - f * maxH;
        grelha += `<line x1="48" y1="${gy.toFixed(1)}" x2="365" y2="${gy.toFixed(1)}" stroke="#E2E8F0" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    });

    let barras = "";
    dados.forEach((d, i) => {
        const barH = Math.max(8, Math.round((d.valor / maxVal) * maxH));
        const barW = Math.min(44, slotW - 18);
        const cx = 54 + i * slotW + slotW / 2;
        const bx = cx - barW / 2;
        const by = baseY - barH;
        barras += `
            <rect x="${bx.toFixed(1)}" y="${by}" width="${barW.toFixed(1)}" height="${barH}" rx="5" fill="${corBarra}" opacity="${i % 2 === 0 ? 1 : 0.82}"/>
            <text x="${cx.toFixed(1)}" y="${by - 7}" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#7C2D12" text-anchor="middle">${d.valor}</text>
            <text x="${cx.toFixed(1)}" y="168" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">${d.label}</text>
        `;
    });

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
            <rect x="4" y="4" width="${w - 8}" height="${h - 8}" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            ${grelha}
            <line x1="48" y1="${baseY}" x2="368" y2="${baseY}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="48" y1="22" x2="48" y2="${baseY}" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
            ${barras}
        </svg>
    `);
}

// 10. Roleta de Probabilidades com Aro Exterior e Ponteiro Desimpedido
function criarSvgRoletaProb(fatiasCores) {
    const cx = 160, cy = 88, r = 60;
    const n = fatiasCores.length;
    let paths = "";
    fatiasCores.forEach((cor, i) => {
        const a1 = (-90 + i * (360 / n)) * Math.PI / 180;
        const a2 = (-90 + (i + 1) * (360 / n)) * Math.PI / 180;
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2);
        const y2 = cy + r * Math.sin(a2);
        paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${cor}" stroke="#FFFFFF" stroke-width="2.2"/>`;
    });

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 172" width="320" height="172">
            <rect x="4" y="4" width="312" height="164" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#1E293B"/>
            ${paths}
            <circle cx="${cx}" cy="${cy}" r="9" fill="#FACC15" stroke="#1E293B" stroke-width="2.2"/>
            <polygon points="${cx},26 ${cx - 8},11 ${cx + 8},11" fill="#F59E0B" stroke="#78350F" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
    `);
}

// 11. Balança de Equilíbrio com Pratos Espaçosos (Zero Sobreposições)
function criarSvgBalanca(ladoEsq, ladoDir) {
    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 162" width="400" height="162">
            <rect x="4" y="4" width="392" height="154" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <polygon points="200,72 178,138 222,138" fill="#DB2777"/>
            <rect x="145" y="136" width="110" height="12" rx="6" fill="#831843"/>
            <line x1="80" y1="72" x2="320" y2="72" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="200" cy="72" r="7" fill="#FACC15" stroke="#831843" stroke-width="2"/>
            <line x1="80" y1="72" x2="80" y2="96" stroke="#64748B" stroke-width="3"/>
            <line x1="320" y1="72" x2="320" y2="96" stroke="#64748B" stroke-width="3"/>
            <rect x="24" y="96" width="112" height="10" rx="5" fill="#475569"/>
            <rect x="264" y="96" width="112" height="10" rx="5" fill="#475569"/>
            <rect x="28" y="54" width="104" height="38" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.2"/>
            <text x="80" y="78" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#831843" text-anchor="middle">${ladoEsq}</text>
            <rect x="268" y="54" width="104" height="38" rx="10" fill="#FDF2F8" stroke="#DB2777" stroke-width="2.2"/>
            <text x="320" y="78" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#831843" text-anchor="middle">${ladoDir}</text>
        </svg>
    `);
}

const BANCO_QUESTOES_AE = {

    /* ======================================================================
       TEMA 1: NÚMEROS E OPERAÇÕES (30 QUESTÕES — IDs 101 a 130)
       ====================================================================== */
    numeros: [
        {
            id: 101,
            tipo: "opcoes-texto",
            pergunta: "Que número está representado neste <span class=\"destaque-badge\">ábaco</span> de seis ordens?",
            imagemPergunta: criarSvgAbaco(4, 2, 0, 5, 1, 3),
            opcoes: ["420 513", "425 130", "402 513", "315 024"],
            correta: "420 513",
            dica: "Conta as argolas de cada haste da esquerda (CM) para a direita (U)."
        },
        {
            id: 102,
            tipo: "input",
            pergunta: "Escreve em <span class=\"destaque-badge\">algarismos</span> o número apresentado no cartão.",
            imagemPergunta: criarSvgCartaoCalculo("LEITURA POR EXTENSO", "Setecentos e oito mil e quarenta e dois", "azul"),
            correta: ["708042", "708 042"],
            placeholder: "Ex: 123456",
            dica: "Na classe dos milhares tens 708 e na classe das unidades tens 042."
        },
        {
            id: 103,
            tipo: "opcoes-texto",
            pergunta: "No número <span class=\"destaque-badge\">836 491</span>, qual é o <span class=\"destaque-fundo-azul\">valor posicional</span> do algarismo <span class=\"destaque-amarelo\">3</span>?",
            imagemPergunta: criarSvgCartaoCalculo("VALOR POSICIONAL", "8  [ 3 ]  6   4  9  1", "azul"),
            opcoes: ["30 000", "3 000", "300 000", "300"],
            correta: "30 000",
            dica: "O algarismo 3 ocupa a ordem das dezenas de milhar."
        },
        {
            id: 104,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-fundo-azul\">centenas de milhar</span> tem o número representado no ábaco?",
            imagemPergunta: criarSvgAbaco(7, 4, 2, 5, 1, 0),
            opcoes: ["7", "74", "4", "742"],
            correta: "7",
            dica: "Observa apenas a haste das Centenas de Milhar (CM), a primeira à esquerda."
        },
        {
            id: 105,
            tipo: "lacuna",
            pergunta: "A <span class=\"destaque-fundo-azul\">decomposição</span> apresentada corresponde ao número ________.",
            imagemPergunta: criarSvgCartaoCalculo("DECOMPOSIÇÃO", "600 000 + 40 000 + 500 + 9", "azul"),
            opcoes: ["640 509", "645 009", "604 509", "640 590"],
            correta: "640 509",
            dica: "Repara que não há unidades de milhar nem dezenas, por isso essas ordens levam 0."
        },
        {
            id: 106,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-fundo\">arredondamento</span> de <span class=\"destaque-badge\">38 740</span> à <span class=\"destaque-amarelo\">unidade de milhar</span> mais próxima?",
            imagemPergunta: criarSvgRetaDecimal("38 000", "39 000", 10, 7, "#2563EB"),
            opcoes: ["39 000", "38 000", "40 000", "38 700"],
            correta: "39 000",
            dica: "Olha para o algarismo das centenas (7). Como é 5 ou superior, arredonda para cima."
        },
        {
            id: 107,
            tipo: "opcoes-texto",
            pergunta: "Arredonda o número <span class=\"destaque-badge\">542 380</span> à <span class=\"destaque-amarelo\">dezena de milhar</span> mais próxima.",
            opcoes: ["540 000", "550 000", "500 000", "542 000"],
            correta: "540 000",
            dica: "O algarismo das unidades de milhar é 2 (menor que 5), por isso mantém-se o 4 nas dezenas de milhar."
        },
        {
            id: 108,
            tipo: "input",
            pergunta: "Qual é o número <span class=\"destaque-amarelo\">imediatamente anterior</span> a <span class=\"destaque-badge\">1 000 000</span>?",
            imagemPergunta: criarSvgCartaoCalculo("ANTECESSOR", "1 000 000 − 1 = ?", "azul"),
            correta: ["999999", "999 999"],
            placeholder: "0",
            dica: "Subtrai 1 unidade a um milhão."
        },
        {
            id: 109,
            tipo: "opcoes-texto",
            pergunta: "Qual dos seguintes números é <span class=\"destaque-fundo-azul\">múltiplo de 6</span>?",
            opcoes: ["42", "32", "28", "52"],
            correta: "42",
            dica: "Procura na tabuada do 6: 6 × 7 = ?"
        },
        {
            id: 110,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números é simultaneamente <span class=\"destaque-fundo-azul\">múltiplo de 2</span> e <span class=\"destaque-fundo\">múltiplo de 5</span>?",
            opcoes: ["70", "45", "38", "25"],
            correta: "70",
            dica: "Os múltiplos de 2 e de 5 terminam sempre no algarismo 0."
        },
        {
            id: 111,
            tipo: "opcoes-texto",
            pergunta: "Quais são <span class=\"destaque-amarelo\">todos os divisores</span> do número <span class=\"destaque-badge\">12</span>?",
            opcoes: [
                "1, 2, 3, 4, 6 e 12",
                "1, 2, 4, 6 e 12",
                "2, 3, 4 e 6",
                "1, 3, 6 e 12"
            ],
            correta: "1, 2, 3, 4, 6 e 12",
            dica: "Testa todos os números de 1 a 12 que dividem o 12 com resto zero."
        },
        {
            id: 112,
            tipo: "dupla-opcao",
            pergunta: "A Rita afirma que o número <span class=\"destaque-badge\">15</span> é <span class=\"destaque-fundo-azul\">divisor de 45</span>.\n Ela tem razão?",
            opcoes: ["Tem razão", "Não tem razão"],
            correta: "Tem razão",
            dica: "Calcula 15 × 3 para ver se dá exatamente 45."
        },
        {
            id: 113,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-badge\">produto</span> apresentado no cartão:",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "48 × 100 = ?", "azul"),
            correta: "4800",
            placeholder: "0",
            dica: "Para multiplicar um número inteiro por 100, acrescenta dois zeros à direita."
        },
        {
            id: 114,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-badge\">quociente</span> apresentado:",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "3 500 : 10 = ?", "azul"),
            correta: "350",
            placeholder: "0",
            dica: "Dividir por 10 um número terminado em zero retira-lhe um zero."
        },
        {
            id: 115,
            tipo: "opcoes-texto",
            pergunta: "Qual é o resultado de <span class=\"destaque-fundo\">25 × 12</span>?",
            imagemPergunta: criarSvgCartaoCalculo("ESTRATÉGIA DE CÁLCULO", "25 × (10 + 2)", "azul"),
            opcoes: ["300", "250", "275", "325"],
            correta: "300",
            dica: "Faz 25 × 10 = 250 e soma 25 × 2 = 50."
        },
        {
            id: 116,
            tipo: "input",
            pergunta: "Numa <span class=\"destaque-badge\">divisão inteira</span>, o divisor é <span class=\"destaque-fundo\">8</span>, o quociente é <span class=\"destaque-fundo\">15</span> e o resto é <span class=\"destaque-fundo\">3</span>.\n Qual é o <span class=\"destaque-amarelo\">dividendo</span>?",
            imagemPergunta: criarSvgCartaoCalculo("PROVA REAL DA DIVISÃO", "Divisor: 8  |  Quociente: 15  |  Resto: 3", "azul"),
            correta: "123",
            placeholder: "0",
            dica: "Lembra-te da regra: Dividendo = Divisor × Quociente + Resto."
        },
        {
            id: 117,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-badge\">resto</span> da divisão inteira de <span class=\"destaque-fundo\">85</span> por <span class=\"destaque-fundo\">9</span>?",
            opcoes: ["4", "5", "3", "1"],
            correta: "4",
            dica: "O maior múltiplo de 9 menor que 85 é 81 (9 × 9 = 81). Quanto falta para 85?"
        },
        {
            id: 118,
            tipo: "lacuna",
            pergunta: "A <span class=\"destaque-badge\">metade</span> do <span class=\"destaque-badge\">quádruplo</span> de <span class=\"destaque-fundo\">30</span> é ________.",
            opcoes: ["60", "120", "15", "30"],
            correta: "60",
            dica: "Primeiro calcula o quádruplo de 30 (30 × 4) e depois divide por 2."
        },
        {
            id: 119,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-badge\">produto</span> de <span class=\"destaque-fundo\">104</span> por <span class=\"destaque-fundo\">6</span>?",
            opcoes: ["624", "604", "642", "524"],
            correta: "624",
            dica: "Multiplica 100 × 6 e soma 4 × 6."
        },
        {
            id: 120,
            tipo: "input",
            pergunta: "Quanto falta a <span class=\"destaque-fundo\">6 450</span> para chegar a <span class=\"destaque-fundo\">10 000</span>?",
            imagemPergunta: criarSvgRetaDecimal("6 000", "10 000", 8, 1, "#2563EB"),
            correta: "3550",
            placeholder: "0",
            dica: "De 6 450 até 7 000 faltam 550. Depois soma mais 3 000."
        },
        {
            id: 121,
            tipo: "opcoes-texto",
            pergunta: "Qual número está escrito em <span class=\"destaque-badge\">numeração romana</span> no cartão?",
            imagemPergunta: criarSvgCartaoCalculo("NUMERAÇÃO ROMANA", "C D X L", "azul"),
            opcoes: ["440", "640", "460", "540"],
            correta: "440",
            dica: "CD vale 400 (500 − 100) e XL vale 40 (50 − 10)."
        },
        {
            id: 122,
            tipo: "opcoes-texto",
            pergunta: "Como se escreve o ano <span class=\"destaque-badge\">2026</span> em <span class=\"destaque-fundo-azul\">numeração romana</span>?",
            opcoes: ["MMXXVI", "MMXXIV", "MCMXXVI", "MMXXXVI"],
            correta: "MMXXVI",
            dica: "MM = 2000, XX = 20 e VI = 6."
        },
        {
            id: 123,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">maior número ímpar</span> de 5 algarismos diferentes que podes formar com <span class=\"destaque-fundo\">2, 5, 8, 1 e 4</span>?",
            opcoes: ["85 421", "85 412", "85 241", "84 521"],
            correta: "85 421",
            dica: "Ordena os algarismos do maior para o menor e garante que o último é ímpar (1)."
        },
        {
            id: 124,
            tipo: "input",
            pergunta: "Num pomar colheram-se <span class=\"destaque-fundo\">1 250 maçãs</span> e guardaram-se em caixas de <span class=\"destaque-fundo\">10 maçãs</span> cada. Quantas <span class=\"destaque-fundo-azul\">caixas</span> ficaram cheias?",
            correta: "125",
            placeholder: "0",
            dica: "Divide 1 250 por 10."
        },
        {
            id: 125,
            tipo: "dupla-opcao",
            pergunta: "A soma de <span class=\"destaque-amarelo\">dois números ímpares</span> dá sempre um <span class=\"destaque-amarelo\">número par</span>.\n Esta afirmação é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Verdadeira",
            dica: "Experimenta somar dois números ímpares quaisquer, como 3 + 5 ou 7 + 9."
        },
        {
            id: 126,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da expressão <span class=\"destaque-fundo\">450 + 380 − 150</span>?",
            opcoes: ["680", "780", "580", "830"],
            correta: "680",
            dica: "Podes fazer primeiro 450 − 150 = 300 e depois somar 380!"
        },
        {
            id: 127,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-badge\">terça parte</span> de <span class=\"destaque-fundo\">369</span>?",
            opcoes: ["123", "132", "113", "126"],
            correta: "123",
            dica: "Divide cada algarismo de 369 por 3."
        },
        {
            id: 128,
            tipo: "input",
            pergunta: "Um camião transporta <span class=\"destaque-fundo\">24 paletes</span> com <span class=\"destaque-fundo\">50 garrafas</span> de água cada.\n Quantas <span class=\"destaque-fundo-azul\">garrafas</span> transporta ao todo?",
            correta: "1200",
            placeholder: "0",
            dica: "Multiplica 24 por 100 e divide o resultado por 2."
        },
        {
            id: 129,
            tipo: "lacuna",
            pergunta: "Respeitando a <span class=\"destaque-badge\">prioridade das operações</span>, o resultado correto é ________.",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "50 − 4 × 7 = ?", "azul"),
            opcoes: ["22", "322", "28", "18"],
            correta: "22",
            dica: "Faz primeiro a multiplicação (4 × 7 = 28) e só depois a subtração."
        },
        {
            id: 130,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números tem exatamente <span class=\"destaque-fundo\">840 centenas</span>?",
            opcoes: ["84 000", "8 400", "840 000", "840"],
            correta: "84 000",
            dica: "Uma centena vale 100. Multiplica 840 por 100."
        },
		,{
            id: 131,
            tipo: "opcoes-texto",
            pergunta: "Qual é o número representado no <span class=\"destaque-fundo-azul\">ábaco</span> seguinte?",
            imagemPergunta: criarSvgAbaco(8, 0, 5, 3, 4, 2),
            opcoes: ["805 342", "850 342", "805 432", "853 420"],
            correta: "805 342",
            dica: "A haste das dezenas de milhar (DM) está vazia, por isso vale 0."
        },
        {
            id: 132,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-fundo\">produto</span> apresentado no cartão:",
            imagemPergunta: criarSvgCartaoCalculo("MULTIPLICAÇÃO POR 1 000", "74 × 1 000 = ?", "azul"),
            correta: ["74000", "74 000"],
            placeholder: "0",
            dica: "Acrescenta três zeros à direita do número 74."
        },
        {
            id: 133,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números é <span class=\"destaque-fundo\">múltiplo de 9</span>?",
            opcoes: ["63", "56", "48", "74"],
            correta: "63",
            dica: "A soma dos algarismos de um múltiplo de 9 dá sempre 9 (6 + 3 = 9)."
        },
        {
            id: 134,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">maior divisor comum</span> entre <span class=\"destaque-fundo\">12</span> e <span class=\"destaque-fundo\">18</span>?",
            opcoes: ["6", "3", "2", "9"],
            correta: "6",
            dica: "Divisores de 12: 1, 2, 3, 4, 6, 12. Divisores de 18: 1, 2, 3, 6, 9, 18."
        },
        {
            id: 135,
            tipo: "input",
            pergunta: "Num teatro há <span class=\"destaque-fundo\">28 filas</span> com <span class=\"destaque-fundo\">20 lugares</span> cada. Qual é a <span class=\"destaque-fundo-azul\">lotação total</span> do teatro?",
            correta: "560",
            placeholder: "0",
            dica: "Calcula o dobro de 28 (56) e acrescenta um zero."
        },
        {
            id: 136,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-fundo-azul\">arredondamento</span> de <span class=\"destaque-badge\">749 200</span> à <span class=\"destaque-amarelo\">centena de milhar</span> mais próxima?",
            opcoes: ["700 000", "800 000", "750 000", "740 000"],
            correta: "700 000",
            dica: "Como o algarismo das dezenas de milhar é 4 (menor que 5), arredonda para 700 000."
        },
        {
            id: 137,
            tipo: "lacuna",
            pergunta: "O número romano <span class=\"destaque-fundo\">DCCCXX</span> corresponde a ________.",
            imagemPergunta: criarSvgCartaoCalculo("NUMERAÇÃO ROMANA", "D C C C X X", "azul"),
            opcoes: ["820", "320", "720", "620"],
            correta: "820",
            dica: "D = 500, CCC = 300 e XX = 20."
        },
        {
            id: 138,
            tipo: "opcoes-texto",
            pergunta: "Numa subtração, o aditivo é <span class=\"destaque-fundo\">900</span> e a diferença é <span class=\"destaque-fundo\">345</span>.\n Qual é o <span class=\"destaque-amarelo\">subtrativo</span>?",
            opcoes: ["555", "655", "545", "645"],
            correta: "555",
            dica: "Calcula 900 − 345."
        },
        {
            id: 139,
            tipo: "dupla-opcao",
            pergunta: "O produto de qualquer número inteiro por <span class=\"destaque-fundo\">zero</span> é sempre igual a <span class=\"destaque-fundo-azul\">zero</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Verdadeira",
            dica: "O zero é o elemento absorvente da multiplicação."
        },
        {
            id: 140,
            tipo: "input",
            pergunta: "Quantas <span class=\"destaque-amarelo\">dezenas</span> existem ao todo no número <span class=\"destaque-badge\">4 520</span>?",
            correta: "452",
            placeholder: "0",
            dica: "Divide 4 520 por 10."
        }
    ],

    /* ======================================================================
       TEMA 2: FRAÇÕES E DECIMAIS (30 QUESTÕES — IDs 201 a 230)
       ====================================================================== */
    fracoes: [
        {
            id: 201,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo\">fração</span> da barra está <span class=\"destaque-amarelo\">pintada</span> a roxo?",
            imagemPergunta: criarSvgBarraFracao(8, 3),
            opcoes: ["3/8", "5/8", "3/5", "8/3"],
            correta: "3/8",
            dica: "Conta quantas partes estão pintadas (numerador) e o total de partes iguais (denominador)."
        },
        {
            id: 202,
            tipo: "opcoes-texto",
            pergunta: "Observa o círculo dividido em <span class=\"destaque-fundo\">8 fatias</span>.\n Que fração está pintada?",
            imagemPergunta: criarSvgCirculoFracao(8, 4),
            opcoes: ["4/8 (ou 1/2)", "3/8", "4/4", "2/8"],
            correta: "4/8 (ou 1/2)",
            dica: "Estão pintadas 4 fatias num total de 8, o que corresponde a metade do círculo."
        },
        {
            id: 203,
            tipo: "opcoes-texto",
            pergunta: "Qual destas frações representa um número <span class=\"destaque-amarelo\">maior do que 1 unidade</span>?",
            opcoes: ["7/5", "4/5", "5/5", "3/4"],
            correta: "7/5",
            dica: "Uma fração é maior que 1 quando o numerador é maior do que o denominador."
        },
        {
            id: 204,
            tipo: "input",
            pergunta: "Calcula <span class=\"destaque-fundo\">2/5</span> de <span class=\"destaque-fundo\">40 berlindes</span>.",
            imagemPergunta: criarSvgBarraFracao(5, 2),
            correta: "16",
            placeholder: "0",
            dica: "Divide 40 por 5 para descobrir 1/5 (dá 8) e depois multiplica por 2."
        },
        {
            id: 205,
            tipo: "opcoes-texto",
            pergunta: "A Sofia comeu <span class=\"destaque-badge\">3/10</span> de um bolo e o irmão comeu <span class=\"destaque-badge\">4/10</span>.\n Que fração comeram os dois juntos?",
            imagemPergunta: criarSvgBarraFracao(10, 7),
            opcoes: ["7/10", "7/20", "1/10", "12/10"],
            correta: "7/10",
            dica: "Quando os denominadores são iguais, somam-se os numeradores e mantém-se o denominador."
        },
        {
            id: 206,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">24 alunos</span>, <span class=\"destaque-fundo\">3/4</span> praticam natação.\n Quantos alunos praticam natação?",
            imagemPergunta: criarSvgCirculoFracao(4, 3),
            opcoes: ["18", "16", "12", "6"],
            correta: "18",
            dica: "Calcula primeiro 1/4 de 24 (24 : 4 = 6) e multiplica por 3."
        },
        {
            id: 207,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo-azul\">número decimal</span> está assinalado pelo marcador na reta numérica?",
            imagemPergunta: criarSvgRetaDecimal("0", "1", 10, 7),
            opcoes: ["0,7", "0,07", "7,0", "0,6"],
            correta: "0,7",
            dica: "A unidade entre 0 e 1 está dividida em 10 décimas. Conta quantos espaços avançou."
        },
        {
            id: 208,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo-azul\">número decimal</span> corresponde à parte pintada nesta grelha de 100?",
            imagemPergunta: criarSvgGrelha100(35),
            opcoes: ["0,35", "3,5", "0,035", "35,1"],
            correta: "0,35",
            dica: "Estão pintadas 35 centésimas (3 colunas de 10 + 5 quadrículas)."
        },
        {
            id: 209,
            tipo: "lacuna",
            pergunta: "A fração decimal <span class=\"destaque-badge\">9/10</span> corresponde ao número ________.",
            opcoes: ["0,9", "0,09", "9,1", "1,9"],
            correta: "0,9",
            dica: "Nove décimas escrevem-se com um algarismo depois da vírgula."
        },
        {
            id: 210,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">maior</span> destes números decimais?",
            opcoes: ["4,6", "4,58", "4,09", "4,49"],
            correta: "4,6",
            dica: "Compara primeiro o algarismo das décimas: 4,6 é o mesmo que 4,60."
        },
        {
            id: 211,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-fundo\">soma</span> dos dois números decimais apresentados?",
            imagemPergunta: criarSvgCartaoCalculo("ADIÇÃO DE DECIMAIS", "2,4 + 1,35 = ?", "roxo"),
            opcoes: ["3,75", "3,39", "1,59", "3,85"],
            correta: "3,75",
            dica: "Alinha as vírgulas: 2,40 + 1,35."
        },
        {
            id: 212,
            tipo: "input",
            pergunta: "Calcula a <span class=\"destaque-fundo\">diferença</span> apresentada no cartão:",
            imagemPergunta: criarSvgCartaoCalculo("SUBTRAÇÃO DE DECIMAIS", "5 − 1,8 = ?", "roxo"),
            correta: ["3,2", "3.2"],
            placeholder: "0,0",
            dica: "Pensa em dinheiro: 5,00 € menos 1,80 €."
        },
        {
            id: 213,
            tipo: "dupla-opcao",
            pergunta: "O Tiago diz que <span class=\"destaque-fundo\">0,5</span> é igual a <span class=\"destaque-fundo\">1/2</span>.\n Esta igualdade está correta?",
            opcoes: ["Correta", "Incorreta"],
            correta: "Correta",
            dica: "0,5 são 5 décimas (5/10), que é exatamente metade de uma unidade."
        },
        {
            id: 214,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-fundo-azul\">centésimas</span> formam <span class=\"destaque-fundo\">1 unidade inteira</span>?",
            imagemPergunta: criarSvgGrelha100(100, "#8B5CF6"),
            opcoes: ["100", "10", "1 000", "1"],
            correta: "100",
            dica: "Conta o total de quadrículas da grelha completa."
        },
        {
            id: 215,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-badge\">fração irredutível</span> corresponde à parte pintada da grelha (<span class=\"destaque-fundo\">25 centésimas</span>)?",
            imagemPergunta: criarSvgGrelha100(25),
            opcoes: ["1/4", "1/2", "1/5", "2/5"],
            correta: "1/4",
            dica: "25 cabe 4 vezes dentro de 100 (25/100 = 1/4)."
        },
        {
            id: 216,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">0,4 × 10</span>?",
            opcoes: ["4", "0,04", "40", "0,40"],
            correta: "4",
            dica: "Multiplicar por 10 desloca a vírgula uma casa para a direita."
        },
        {
            id: 217,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">62 : 100</span>?",
            opcoes: ["0,62", "6,2", "0,062", "620"],
            correta: "0,62",
            dica: "Dividir por 100 desloca a vírgula duas casas para a esquerda."
        },
        {
            id: 218,
            tipo: "opcoes-texto",
            pergunta: "A barra tem <span class=\"destaque-fundo\">6 partes iguais</span>.\n Que fração <span class=\"destaque-amarelo\">falta pintar</span> para completar a unidade?",
            imagemPergunta: criarSvgBarraFracao(6, 4, "#A78BFA", "#7C3AED"),
            opcoes: ["2/6", "4/6", "2/4", "6/2"],
            correta: "2/6",
            dica: "Conta apenas os retângulos que ficaram por pintar."
        },
        {
            id: 219,
            tipo: "lacuna",
            pergunta: "Na leitura do número <span class=\"destaque-fundo\">12,48</span>, o algarismo <span class=\"destaque-amarelo\">8</span> representa 8 ________.",
            opcoes: ["centésimas", "décimas", "unidades", "dezenas"],
            correta: "centésimas",
            dica: "A primeira casa decimal são as décimas e a segunda casa decimal são as centésimas."
        },
        {
            id: 220,
            tipo: "opcoes-texto",
            pergunta: "Qual destas frações representa uma quantidade <span class=\"destaque-amarelo\">maior</span>: <span class=\"destaque-fundo\">1/3</span> ou <span class=\"destaque-fundo\">1/5</span>?",
            opcoes: ["1/3", "1/5", "São iguais", "Nenhuma"],
            correta: "1/3",
            dica: "Se dividires uma piza por 3 amigos, cada fatia é maior do que se dividires por 5."
        },
        {
            id: 221,
            tipo: "input",
            pergunta: "Quanto falta a <span class=\"destaque-fundo\">0,65</span> para completar <span class=\"destaque-fundo\">1 unidade</span>?",
            imagemPergunta: criarSvgGrelha100(65),
            correta: ["0,35", "0.35"],
            placeholder: "0,00",
            dica: "Conta as quadrículas que ficaram claras (100 − 65 centésimas)."
        },
        {
            id: 222,
            tipo: "opcoes-texto",
            pergunta: "A <span class=\"destaque-amarelo\">fração imprópria</span> <span class=\"destaque-fundo\">9/4</span> é igual a que <span class=\"destaque-fundo-azul\">numeral misto</span>?",
            opcoes: ["2 e 1/4", "1 e 5/4", "2 e 3/4", "3 e 1/4"],
            correta: "2 e 1/4",
            dica: "4/4 + 4/4 = 8/4 (2 unidades inteiras) e ainda sobra 1/4."
        },
        {
            id: 223,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-badge\">número decimal</span> está assinalado entre <span class=\"destaque-fundo\">2</span> e <span class=\"destaque-fundo\">3</span> na reta numérica?",
            imagemPergunta: criarSvgRetaDecimal("2", "3", 10, 4, "#6D28D9"),
            opcoes: ["2,4", "2,04", "3,4", "2,5"],
            correta: "2,4",
            dica: "Partindo do 2, conta 4 décimas para a direita."
        },
        {
            id: 224,
            tipo: "opcoes-texto",
            pergunta: "Observa o círculo dividido em <span class=\"destaque-fundo\">8 fatias</span>.\n Que fração está pintada?",
            imagemPergunta: criarSvgCirculoFracao(8, 5),
            opcoes: ["5/8", "2/8", "3/7", "7/8"],
            correta: "5/8",
            dica: "Conta as 5 fatias que permanecem pintadas no círculo."
        },
        {
            id: 225,
            tipo: "input",
            pergunta: "Numa caixa há <span class=\"destaque-fundo\">30 bombons</span>. O Rui comeu <span class=\"destaque-fundo-azul\">1/3</span> dos bombons.\n Quantos bombons comeu?",
            imagemPergunta: criarSvgCirculoFracao(3, 1),
            correta: "10",
            placeholder: "0",
            dica: "Para achar 1/3 de 30, divide 30 por 3."
        },
        {
            id: 226,
            tipo: "dupla-opcao",
            pergunta: "Os números <span class=\"destaque-fundo\">3,7</span> e <span class=\"destaque-fundo\">3,70</span> representam exatamente a mesma quantidade.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Acrescentar um zero à direita da parte decimal não altera o valor do número."
        },
        {
            id: 227,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-fundo\">dobro</span> de <span class=\"destaque-badge\">1,45</span>?",
            opcoes: ["2,9", "2,85", "2,95", "1,9"],
            correta: "2,9",
            dica: "Soma 1,45 + 1,45 = 2,90 (que é igual a 2,9)."
        },
        {
            id: 228,
            tipo: "opcoes-texto",
            pergunta: "Qual é o arredondamento de <span class=\"destaque-badge\">6,8</span> à <span class=\"destaque-amarelo\">unidade</span> mais próxima?",
            imagemPergunta: criarSvgRetaDecimal("6", "7", 10, 8, "#7C3AED"),
            opcoes: ["7", "6", "6,8", "8"],
            correta: "7",
            dica: "Olha para a posição do marcador: está muito mais perto do 7 do que do 6."
        },
        {
            id: 229,
            tipo: "lacuna",
            pergunta: "<span class=\"destaque-fundo\">Três unidades e quatro centésimas</span> escreve-se ________.",
            opcoes: ["3,04", "3,4", "3,40", "30,4"],
            correta: "3,04",
            dica: "Como não há décimas, coloca um 0 logo a seguir à vírgula."
        },
        {
            id: 230,
            tipo: "opcoes-texto",
            pergunta: "Qual destas frações é <span class=\"destaque-fundo-azul\">equivalente</span> a <span class=\"destaque-badge\">2/3</span>?",
            imagemPergunta: criarSvgCirculoFracao(6, 4),
            opcoes: ["6/9", "4/9", "3/6", "5/6"],
            correta: "6/9",
            dica: "Multiplica o numerador e o denominador de 2/3 pelo mesmo número (× 3)."
        },
		,{
            id: 231,
            tipo: "opcoes-texto",
            pergunta: "Observa o círculo dividido em <span class=\"destaque-fundo\">6 fatias</span>.\n Que <span class=\"destaque-badge\">fração irredutível</span> está pintada?",
            imagemPergunta: criarSvgCirculoFracao(6, 2),
            opcoes: ["1/3", "2/3", "1/6", "2/4"],
            correta: "1/3",
            dica: "2/6 simplifica-se dividindo numerador e denominador por 2."
        },
        {
            id: 232,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-badge\">número decimal</span> está assinalado pelo marcador na reta numérica?",
            imagemPergunta: criarSvgRetaDecimal("4", "5", 10, 9),
            opcoes: ["4,9", "4,09", "5,9", "4,8"],
            correta: "4,9",
            dica: "Está apenas 1 décima antes do 5."
        },
        {
            id: 233,
            tipo: "input",
            pergunta: "Observa a grelha de <span class=\"destaque-fundo\">100 quadrículas</span>.\n Escreve na forma de <span class=\"destaque-badge\">número decimal</span> a parte pintada.",
            imagemPergunta: criarSvgGrelha100(8),
            correta: ["0,08", "0.08"],
            placeholder: "0,00",
            dica: "São 8 centésimas (8/100 = 0,08)."
        },
        {
            id: 234,
            tipo: "opcoes-texto",
            pergunta: "Qual é o resultado da <span class=\"destaque-badge\">multiplicação</span> apresentada no cartão?",
            imagemPergunta: criarSvgCartaoCalculo("DECIMAIS × 100", "3,45 × 100 = ?", "roxo"),
            opcoes: ["345", "34,5", "0,345", "3 450"],
            correta: "345",
            dica: "Desloca a vírgula duas casas para a direita."
        },
        {
            id: 235,
            tipo: "opcoes-texto",
            pergunta: "A Beatriz gastou <span class=\"destaque-fundo\">2,75 €</span> num caderno e <span class=\"destaque-fundo\">1,25 €</span> numa caneta.\n Quanto pagou no total?",
            opcoes: ["4 €", "3,90 €", "4,10 €", "3,85 €"],
            correta: "4 €",
            dica: "0,75 € + 0,25 € = 1,00 €. Soma com 2 € + 1 €."
        },
        {
            id: 236,
            tipo: "opcoes-texto",
            pergunta: "Qual destas <span class=\"destaque-fundo-azul\">frações</span> representa <span class=\"destaque-fundo\">75%</span> da grelha de 100 quadrículas?",
            imagemPergunta: criarSvgGrelha100(75),
            opcoes: ["3/4", "2/4", "1/4", "3/5"],
            correta: "3/4",
            dica: "75/100 equivale a três quartos (3/4)."
        },
        {
            id: 237,
            tipo: "input",
            pergunta: "Calcula <span class=\"destaque-fundo\">3/5</span> de <span class=\"destaque-fundo\">50 euros</span>.",
            imagemPergunta: criarSvgBarraFracao(5, 3),
            correta: "30",
            unidade: "€",
            placeholder: "0",
            dica: "1/5 de 50 € são 10 €. Multiplica 10 € por 3."
        },
        {
            id: 238,
            tipo: "lacuna",
            pergunta: "O número decimal <span class=\"destaque-fundo\">0,2</span> lê-se duas ________.",
            opcoes: ["décimas", "centésimas", "milésimas", "unidades"],
            correta: "décimas",
            dica: "O primeiro algarismo a seguir à vírgula ocupa a ordem das décimas."
        },
        {
            id: 239,
            tipo: "dupla-opcao",
            pergunta: "A fração <span class=\"destaque-fundo\">8/8</span> representa exatamente <span class=\"destaque-badge\">1 unidade inteira</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Quando o numerador é igual ao denominador (diferente de zero), a fração vale 1."
        },
        {
            id: 240,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-fundo\">metade</span> de <span class=\"destaque-badge\">6,8</span>?",
            opcoes: ["3,4", "3,2", "3,8", "2,4"],
            correta: "3,4",
            dica: "Divide 6 por 2 (dá 3) e 8 décimas por 2 (dá 4 décimas)."
        }
    ],
	
	
	/* ======================================================================
       TEMA 3: GEOMETRIA E MEDIDA (30 QUESTÕES — IDs 301 a 330)
       ====================================================================== */
    geometria: [
        {
            id: 301,
            tipo: "input",
            pergunta: "Calcula o <span class=\"destaque-fundo\">perímetro</span> deste <span class=\"destaque-fundo-azul\">quadrado</span> cujo lado mede <span class=\"destaque-badge\">9 cm</span>.",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 176" width="320" height="176">
                    <rect x="4" y="4" width="312" height="168" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="112" y="26" width="96" height="96" fill="#D1FAE5" stroke="#059669" stroke-width="3.2"/>
                    <line x1="156" y1="22" x2="164" y2="30" stroke="#047857" stroke-width="2.5"/>
                    <line x1="156" y1="118" x2="164" y2="126" stroke="#047857" stroke-width="2.5"/>
                    <line x1="108" y1="70" x2="116" y2="78" stroke="#047857" stroke-width="2.5"/>
                    <line x1="204" y1="70" x2="212" y2="78" stroke="#047857" stroke-width="2.5"/>
                    <rect x="132" y="134" width="56" height="24" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="160" y="150" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">9 cm</text>
                    <rect x="220" y="62" width="56" height="24" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="248" y="78" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">9 cm</text>
                </svg>
            `),
            correta: "36",
            unidade: "cm",
            placeholder: "0",
            dica: "Um quadrado tem 4 lados iguais. Multiplica 9 cm por 4."
        },
        {
            id: 302,
            tipo: "input",
            pergunta: "Calcula a <span class=\"destaque-fundo\">área</span> deste <span class=\"destaque-fundo-azul\">retângulo</span> com <span class=\"destaque-badge\">8 m</span> de comprimento e <span class=\"destaque-badge\">5 m</span> de largura.",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 176" width="340" height="176">
                    <rect x="4" y="4" width="332" height="168" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="75" y="28" width="160" height="90" fill="#A7F3D0" stroke="#047857" stroke-width="3.2"/>
                    <rect x="127" y="130" width="56" height="24" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="155" y="146" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">8 m</text>
                    <rect x="248" y="61" width="56" height="24" rx="8" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/>
                    <text x="276" y="77" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">5 m</text>
                </svg>
            `),
            correta: "40",
            unidade: "m²",
            placeholder: "0",
            dica: "A área do retângulo calcula-se multiplicando o comprimento pela largura (8 × 5)."
        },
        {
            id: 303,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-fundo\">perímetro</span> deste retângulo com <span class=\"destaque-badge\">12 cm</span> de comprimento e <span class=\"destaque-badge\">4 cm</span> de largura?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 166" width="340" height="166">
                    <rect x="4" y="4" width="332" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="65" y="28" width="180" height="76" fill="#ECFDF5" stroke="#059669" stroke-width="3.2"/>
                    <rect x="123" y="118" width="64" height="24" rx="8" fill="#D1FAE5" stroke="#059669" stroke-width="1.5"/>
                    <text x="155" y="134" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">12 cm</text>
                    <rect x="258" y="54" width="58" height="24" rx="8" fill="#D1FAE5" stroke="#059669" stroke-width="1.5"/>
                    <text x="287" y="70" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B" text-anchor="middle">4 cm</text>
                </svg>
            `),
            opcoes: ["32 cm", "48 cm", "16 cm", "28 cm"],
            correta: "32 cm",
            dica: "Soma todos os quatro lados: 12 + 4 + 12 + 4."
        },
        {
            id: 304,
            tipo: "opcoes-texto",
            pergunta: "Um <span class=\"destaque-fundo-azul\">quadrado</span> tem <span class=\"destaque-badge\">25 cm²</span> de <span class=\"destaque-fundo\">área</span>.\n Quanto mede cada um dos seus lados?",
            opcoes: ["5 cm", "6,25 cm", "10 cm", "25 cm"],
            correta: "5 cm",
            dica: "Procura um número que multiplicado por si próprio dê 25 (? × ? = 25)."
        },
        {
            id: 305,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-amarelo\">metros</span> equivalem a <span class=\"destaque-badge\">3,5 km</span>?",
            imagemPergunta: criarSvgCartaoCalculo("UNIDADES DE COMPRIMENTO", "3,5 km  →  ? m", "verde"),
            opcoes: ["3 500 m", "350 m", "35 000 m", "35 m"],
            correta: "3 500 m",
            dica: "1 km corresponde a 1 000 m. Multiplica 3,5 por 1 000."
        },
        {
            id: 306,
            tipo: "input",
            pergunta: "Converte <span class=\"destaque-badge\">450 centímetros</span> em <span class=\"destaque-amarelo\">metros</span> (usa vírgula).",
            correta: ["4,5", "4.5"],
            unidade: "m",
            placeholder: "0,0",
            dica: "1 metro tem 100 centímetros. Divide 450 por 100."
        },
        {
            id: 307,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-fundo\">gramas</span> tem <span class=\"destaque-badge\">2,5 kg</span> de farinha?",
            imagemPergunta: criarSvgCartaoCalculo("UNIDADES DE MASSA", "2,5 kg  →  ? g", "verde"),
            opcoes: ["2 500 g", "250 g", "25 000 g", "205 g"],
            correta: "2 500 g",
            dica: "1 quilograma (kg) equivale a 1 000 gramas (g)."
        },
        {
            id: 308,
            tipo: "opcoes-texto",
            pergunta: "Observa o jarro medidor com <span class=\"destaque-badge\">1,5 litros</span> de sumo.\n A quantos <span class=\"destaque-fundo-azul\">mililitros</span> corresponde?",
            imagemPergunta: criarSvgCopoMedidor("1,5 litros (1,5 l)", 75),
            opcoes: ["1 500 ml", "150 ml", "15 ml", "15 000 ml"],
            correta: "1 500 ml",
            dica: "1 litro tem 1 000 mililitros. Multiplica 1,5 por 1 000."
        },
        {
            id: 309,
            tipo: "opcoes-texto",
            pergunta: "Um filme começou às <span class=\"destaque-badge\">16:45</span> e terminou às <span class=\"destaque-badge\">18:15</span>.\n Quanto tempo durou o filme?",
            imagemPergunta: criarSvgRelogio(4, 45),
            opcoes: ["1 hora e 30 minutos", "2 horas e 30 minutos", "1 hora e 15 minutos", "1 hora e 45 minutos"],
            correta: "1 hora e 30 minutos",
            dica: "Das 16:45 às 17:45 passa 1 hora. De 17:45 às 18:15 passam mais 30 minutos."
        },
        {
            id: 310,
            tipo: "input",
            pergunta: "Quantos <span class=\"destaque-fundo-azul\">minutos</span> são <span class=\"destaque-fundo\">2 horas e 20 minutos</span>?",
            imagemPergunta: criarSvgRelogio(2, 20),
            correta: "140",
            unidade: "min",
            placeholder: "0",
            dica: "Cada hora tem 60 minutos. Faz 2 × 60 + 20."
        },
        {
            id: 311,
            tipo: "opcoes-texto",
            pergunta: "Como se classifica um <span class=\"destaque-fundo\">ângulo</span> que mede exatamente <span class=\"destaque-badge\">90°</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="95" y="102" width="24" height="24" fill="#A7F3D0" stroke="#047857" stroke-width="2"/>
                    <polyline points="95,32 95,126 205,126" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="95" cy="126" r="4.5" fill="#064E3B"/>
                    <text x="148" y="92" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#064E3B">90°</text>
                </svg>
            `),
            opcoes: ["Ângulo reto", "Ângulo agudo", "Ângulo obtuso", "Ângulo raso"],
            correta: "Ângulo reto",
            dica: "É o ângulo que forma o canto perfeito de um quadrado ou de um esquadro."
        },
        {
            id: 312,
            tipo: "opcoes-texto",
            pergunta: "Como se classifica o <span class=\"destaque-badge\">ângulo</span> representado na figura (<span class=\"destaque-amarelo\">menor do que 90°</span>)?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <path d="M 122 124 A 34 34 0 0 0 112 98" fill="none" stroke="#047857" stroke-width="2.5"/>
                    <polyline points="175,52 88,124 212,124" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="88" cy="124" r="4.5" fill="#064E3B"/>
                </svg>
            `),
            opcoes: ["Ângulo agudo", "Ângulo obtuso", "Ângulo raso", "Ângulo reto"],
            correta: "Ângulo agudo",
            dica: "É um ângulo mais 'fechado' do que o ângulo reto (mede entre 0° e 90°)."
        },
        {
            id: 313,
            tipo: "opcoes-texto",
            pergunta: "Como se chama este <span class=\"destaque-badge\">polígono</span> regular com exatamente <span class=\"destaque-fundo\">6 lados</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="150,24 202,54 202,112 150,142 98,112 98,54" fill="#D1FAE5" stroke="#059669" stroke-width="3.5" stroke-linejoin="round"/>
                </svg>
            `),
            opcoes: ["Hexágono", "Pentágono", "Octógono", "Heptágono"],
            correta: "Hexágono",
            dica: "Hexa significa seis (como os favos das abelhas)."
        },
        {
            id: 314,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-badge\">arestas</span> tem o <span class=\"destaque-fundo-azul\">cubo</span> representado na figura?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="105,58 175,58 175,128 105,128" fill="#A7F3D0" fill-opacity="0.7" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
                    <polygon points="135,34 205,34 175,58 105,58" fill="#6EE7B7" fill-opacity="0.8" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
                    <polygon points="175,58 205,34 205,104 175,128" fill="#34D399" fill-opacity="0.8" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
                    <line x1="135" y1="34" x2="135" y2="104" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                    <line x1="135" y1="104" x2="205" y2="104" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                    <line x1="135" y1="104" x2="105" y2="128" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                </svg>
            `),
            opcoes: ["12", "8", "6", "10"],
            correta: "12",
            dica: "O cubo tem 4 arestas em cima, 4 em baixo e 4 verticais nos lados."
        },
        {
            id: 315,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-badge\">vértices</span> tem uma <span class=\"destaque-fundo-azul\">pirâmide quadrangular</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="150,26 95,124 175,136" fill="#A7F3D0" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
                    <polygon points="150,26 175,136 212,110" fill="#34D399" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
                    <line x1="95" y1="124" x2="132" y2="98" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                    <line x1="132" y1="98" x2="212" y2="110" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                    <line x1="150" y1="26" x2="132" y2="98" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
                </svg>
            `),
            opcoes: ["5", "4", "8", "6"],
            correta: "5",
            dica: "Conta os 4 cantos da base quadrada mais 1 vértice principal no topo."
        },
        {
            id: 316,
            tipo: "dupla-opcao",
            pergunta: "Um <span class=\"destaque-fundo-azul\">cilindro</span> é um <span class=\"destaque-badge\">poliedro</span> (tem apenas superfícies planas).\n Esta afirmação é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Falsa",
            dica: "O cilindro tem uma superfície lateral curva, por isso é um não poliedro."
        },
        {
            id: 317,
            tipo: "opcoes-texto",
            pergunta: "Duas retas num plano que <span class=\"destaque-amarelo\">nunca se cruzam</span>, mantendo sempre a mesma distância, são...",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 140" width="320" height="140">
                    <rect x="4" y="4" width="312" height="132" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <line x1="55" y1="52" x2="265" y2="52" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
                    <line x1="55" y1="88" x2="265" y2="88" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
                    <text x="276" y="56" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B">r</text>
                    <text x="276" y="92" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#064E3B">s</text>
                </svg>
            `),
            opcoes: ["Retas paralelas", "Retas perpendiculares", "Retas concorrentes", "Retas oblíquas"],
            correta: "Retas paralelas",
            dica: "Pensa nos carris de um comboio: mantêm sempre a mesma distância entre si."
        },
        {
            id: 318,
            tipo: "opcoes-texto",
            pergunta: "Se o <span class=\"destaque-fundo\">raio</span> de um círculo mede <span class=\"destaque-badge\">6 cm</span>, quanto mede o seu <span class=\"destaque-amarelo\">diâmetro</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <circle cx="150" cy="83" r="56" fill="#ECFDF5" stroke="#059669" stroke-width="3.2"/>
                    <line x1="150" y1="83" x2="206" y2="83" stroke="#DC2626" stroke-width="3.2"/>
                    <circle cx="150" cy="83" r="4.5" fill="#064E3B"/>
                    <text x="178" y="74" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#B91C1C" text-anchor="middle">6 cm</text>
                </svg>
            `),
            opcoes: ["12 cm", "3 cm", "6 cm", "18 cm"],
            correta: "12 cm",
            dica: "O diâmetro atravessa o círculo de ponta a ponta passando pelo centro: é o dobro do raio."
        },
        {
            id: 319,
            tipo: "input",
            pergunta: "Um terreno <span class=\"destaque-badge\">triangular equilátero</span> tem 3 lados iguais de <span class=\"destaque-fundo\">14 m</span> cada.\n Qual é o seu <span class=\"destaque-amarelo\">perímetro</span>?",
            correta: "42",
            unidade: "m",
            placeholder: "0",
            dica: "Multiplica 14 metros por 3 lados."
        },
        {
            id: 320,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-badge\">decímetros (dm)</span> cabem em <span class=\"destaque-fundo\">2 metros</span>?",
            opcoes: ["20 dm", "200 dm", "2 dm", "2 000 dm"],
            correta: "20 dm",
            dica: "1 metro divide-se em 10 decímetros."
        },
        {
            id: 321,
            tipo: "opcoes-texto",
            pergunta: "A Maria comprou <span class=\"destaque-fundo\">500 g</span> de queijo e <span class=\"destaque-fundo\">1,5 kg</span> de maçãs. Qual é a <span class=\"destaque-amarelo\">massa total</span>?",
            opcoes: ["2 kg", "1,55 kg", "501,5 g", "2,5 kg"],
            correta: "2 kg",
            dica: "500 g é meio quilograma (0,5 kg). Soma 0,5 kg + 1,5 kg."
        },
        {
            id: 322,
            tipo: "lacuna",
            pergunta: "Um <span class=\"destaque-badge\">ano bissexto</span> tem ________ dias.",
            opcoes: ["366", "365", "360", "364"],
            correta: "366",
            dica: "Nos anos bissextos, o mês de fevereiro ganha um dia extra (29 de fevereiro)."
        },
        {
            id: 323,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-badge\">séculos</span> completam <span class=\"destaque-fundo\">400 anos</span>?",
            opcoes: ["4 séculos", "40 séculos", "400 séculos", "2 séculos"],
            correta: "4 séculos",
            dica: "Cada século tem 100 anos."
        },
        {
            id: 324,
            tipo: "input",
            pergunta: "Uma piscina retangular tem <span class=\"destaque-badge\">10 m</span> de comprimento e <span class=\"destaque-badge\">6 m</span> de largura.\n Qual é a sua <span class=\"destaque-amarelo\">área</span>?",
            correta: "60",
            unidade: "m²",
            placeholder: "0",
            dica: "Multiplica 10 × 6."
        },
        {
            id: 325,
            tipo: "opcoes-texto",
            pergunta: "Qual destes <span class=\"destaque-badge\">sólidos geométricos</span> tem 2 bases circulares e uma superfície lateral curva?",
            opcoes: ["Cilindro", "Cone", "Esfera", "Prisma triangular"],
            correta: "Cilindro",
            dica: "Pensa numa lata de conserva ou num rolo de papel."
        },
        {
            id: 326,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-badge\">eixos de simetria</span> tem o <span class=\"destaque-fundo-azul\">quadrado</span> representado?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="106" y="39" width="88" height="88" fill="#D1FAE5" stroke="#059669" stroke-width="3"/>
                    <line x1="150" y1="22" x2="150" y2="144" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4"/>
                    <line x1="88" y1="83" x2="212" y2="83" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4"/>
                    <line x1="94" y1="27" x2="206" y2="139" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4"/>
                    <line x1="206" y1="27" x2="94" y2="139" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4"/>
                </svg>
            `),
            opcoes: ["4", "2", "1", "8"],
            correta: "4",
            dica: "Conta as linhas tracejadas vermelhas que dividem o quadrado em duas metades idênticas."
        },
        {
            id: 327,
            tipo: "opcoes-texto",
            pergunta: "Um jarro contém <span class=\"destaque-fundo\">2 litros</span> de água.\n Quantos copos de <span class=\"destaque-fundo\">250 ml</span> se conseguem encher?",
            imagemPergunta: criarSvgCopoMedidor("2,0 litros (2 000 ml)", 95),
            opcoes: ["8 copos", "4 copos", "6 copos", "10 copos"],
            correta: "8 copos",
            dica: "Em 1 litro (1 000 ml) cabem 4 copos de 250 ml. Em 2 litros cabem o dobro."
        },
        {
            id: 328,
            tipo: "dupla-opcao",
            pergunta: "Todo o <span class=\"destaque-badge\">quadrado</span> é também um <span class=\"destaque-badge\">retângulo</span> especial (com os 4 lados iguais).\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "O quadrado tem os 4 ângulos retos e os lados opostos paralelos e iguais, tal como o retângulo."
        },
        {
            id: 329,
            tipo: "input",
            pergunta: "Se um retângulo tem <span class=\"destaque-badge\">30 cm</span> de <span class=\"destaque-fundo\">perímetro</span> e o comprimento mede <span class=\"destaque-badge\">10 cm</span>, quanto mede a <span class=\"destaque-amarelo\">largura</span>?",
            correta: "5",
            unidade: "cm",
            placeholder: "0",
            dica: "Os dois comprimentos juntos medem 20 cm (10 + 10). Sobram 10 cm para dividir pelas duas larguras."
        },
        {
            id: 330,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-badge\">unidade principal</span> de medida de <span class=\"destaque-fundo-azul\">área</span> no Sistema Internacional?",
            opcoes: ["Metro quadrado (m²)", "Metro cúbico (m³)", "Metro (m)", "Quilograma (kg)"],
            correta: "Metro quadrado (m²)",
            dica: "As superfícies medem-se em unidades quadradas."
        },
		,{
            id: 331,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-badge\">horas</span> marca este <span class=\"destaque-fundo-azul\">relógio analógico</span> (período da manhã)?",
            imagemPergunta: criarSvgRelogio(9, 15),
            opcoes: ["09:15", "03:45", "09:03", "08:15"],
            correta: "09:15",
            dica: "O ponteiro pequeno (horas) aponta para o 9 e o grande (minutos) aponta para o 3 (15 minutos)."
        },
        {
            id: 332,
            tipo: "opcoes-texto",
            pergunta: "Como se classifica um <span class=\"destaque-fundo-azul\">ângulo</span> que mede <span class=\"destaque-badge\">130°</span> (<span class=\"destaque-amarelo\">maior que 90° e menor que 180°</span>)?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <path d="M 176 124 A 32 32 0 0 0 120 104" fill="none" stroke="#047857" stroke-width="2.5"/>
                    <polyline points="84,66 144,124 228,124" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="144" cy="124" r="4.5" fill="#064E3B"/>
                </svg>
            `),
            opcoes: ["Ângulo obtuso", "Ângulo agudo", "Ângulo reto", "Ângulo giro"],
            correta: "Ângulo obtuso",
            dica: "É um ângulo mais 'aberto' do que o ângulo reto."
        },
        {
            id: 333,
            tipo: "input",
            pergunta: "Um campo retangular tem <span class=\"destaque-badge\">25 m</span> de comprimento e <span class=\"destaque-badge\">10 m</span> de largura.\n Qual é a sua <span class=\"destaque-amarelo\">área</span>?",
            correta: "250",
            unidade: "m²",
            placeholder: "0",
            dica: "Multiplica o comprimento pela largura (25 × 10)."
        },
        {
            id: 334,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-fundo-azul\">milímetros (mm)</span> tem <span class=\"destaque-badge\">8,5 cm</span>?",
            opcoes: ["85 mm", "850 mm", "8,5 mm", "0,85 mm"],
            correta: "85 mm",
            dica: "Cada centímetro tem 10 milímetros (8,5 × 10)."
        },
        {
            id: 335,
            tipo: "opcoes-texto",
            pergunta: "Como se chama um <span class=\"destaque-fundo-azul\">polígono</span> com <span class=\"destaque-fundo\">5 lados</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="150,24 208,66 186,134 114,134 92,66" fill="#D1FAE5" stroke="#059669" stroke-width="3.5" stroke-linejoin="round"/>
                </svg>
            `),
            opcoes: ["Pentágono", "Hexágono", "Quadrilátero", "Octógono"],
            correta: "Pentágono",
            dica: "Penta significa cinco."
        },
        {
            id: 336,
            tipo: "input",
            pergunta: "Observa o copo medidor com <span class=\"destaque-fundo\">0,75 litros</span>. Quantos <span class=\"destaque-fundo-azul\">mililitros</span> faltam para completar <span class=\"destaque-fundo\">1 litro</span>?",
            imagemPergunta: criarSvgCopoMedidor("0,75 litros (750 ml)", 75),
            correta: "250",
            unidade: "ml",
            placeholder: "0",
            dica: "1 litro = 1 000 ml. Subtrai 750 ml a 1 000 ml."
        },
        {
            id: 337,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-badge\">faces</span> tem um <span class=\"destaque-fundo-azul\">paralelepípedo retângulo</span> (como uma caixa de sapatos)?",
            opcoes: ["6 faces", "8 faces", "12 faces", "4 faces"],
            correta: "6 faces",
            dica: "Tem base inferior, base superior e 4 faces laterais."
        },
        {
            id: 338,
            tipo: "lacuna",
            pergunta: "Um <span class=\"destaque-badge\">ângulo raso</span> mede exatamente ________ graus.",
            opcoes: ["180", "90", "360", "45"],
            correta: "180",
            dica: "Corresponde a meia volta completa (o dobro de um ângulo reto)."
        },
        {
            id: 339,
            tipo: "dupla-opcao",
            pergunta: "Duas <span class=\"destaque-badge\">retas perpendiculares</span> cruzam-se formando quatro <span class=\"destaque-amarelo\">ângulos retos (90°)</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Formam uma cruz perfeita com cantos de 90°."
        },
        {
            id: 340,
            tipo: "input",
            pergunta: "Um treino de atletismo começou às <span class=\"destaque-fundo\">10:10</span> e durou <span class=\"destaque-fundo\">45 minutos</span>.\n A que minutos da hora <span class=\"destaque-fundo\">10:__</span> terminou?",
            correta: "55",
            unidade: "min",
            placeholder: "00",
            dica: "Soma 10 minutos + 45 minutos."
        }
    ],

    /* ======================================================================
       TEMA 4: DADOS E PROBABILIDADES (30 QUESTÕES — IDs 401 a 430)
       ====================================================================== */
    dados: [
        {
            id: 401,
            tipo: "opcoes-texto",
            pergunta: "Observa o <span class=\"destaque-fundo-azul\">gráfico de barras</span> dos frutos preferidos da turma. Qual é a <span class=\"destaque-badge\">moda</span>?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Maçã", valor: 7 },
                { label: "Banana", valor: 11 },
                { label: "Pera", valor: 5 },
                { label: "Uva", valor: 6 }
            ]),
            opcoes: ["Banana", "Maçã", "Uva", "Pera"],
            correta: "Banana",
            dica: "A moda é a categoria com maior frequência absoluta (a barra mais alta do gráfico)."
        },
        {
            id: 402,
            tipo: "input",
            pergunta: "Com base nestes dados (Maçã: <span class=\"destaque-fundo\">7</span>, Banana: <span class=\"destaque-fundo\">11</span>, Pera: <span class=\"destaque-fundo\">5</span>, Uva: <span class=\"destaque-fundo\">6</span>), quantos <span class=\"destaque-fundo-azul\">alunos</span> responderam ao inquérito?",
            correta: "29",
            placeholder: "0",
            dica: "Soma as frequências de todos os frutos: 7 + 11 + 5 + 6."
        },
        {
            id: 403,
            tipo: "opcoes-texto",
            pergunta: "Num inquérito, qual é a <span class=\"destaque-amarelo\">diferença de votos</span> entre o fruto mais escolhido (<span class=\"destaque-fundo\">11</span>) e o menos escolhido (<span class=\"destaque-fundo\">5</span>)?",
            opcoes: ["6 votos", "5 votos", "16 votos", "4 votos"],
            correta: "6 votos",
            dica: "Subtrai o menor valor ao maior valor: 11 − 5."
        },
        {
            id: 404,
            tipo: "opcoes-texto",
            pergunta: "Num <span class=\"destaque-badge\">pictograma</span>, cada símbolo vale <span class=\"destaque-fundo\">4 livros</span>.\n Se a Ana tem <span class=\"destaque-fundo\">5 símbolos</span>, quantos livros leu?",
            opcoes: ["20 livros", "9 livros", "16 livros", "25 livros"],
            correta: "20 livros",
            dica: "Multiplica o número de símbolos (5) pelo valor de cada símbolo (4)."
        },
        {
            id: 405,
            tipo: "input",
            pergunta: "Num pictograma onde cada estrela vale <span class=\"destaque-fundo\">5 pontos</span>, quantas <span class=\"destaque-fundo-azul\">estrelas</span> representam <span class=\"destaque-fundo\">35 pontos</span>?",
            correta: "7",
            placeholder: "0",
            dica: "Divide 35 pontos por 5."
        },
        {
            id: 406,
            tipo: "opcoes-texto",
            pergunta: "Num saco há apenas <span class=\"destaque-fundo\">8 bolas vermelhas</span>. Tirar uma <span class=\"destaque-fundo-azul\">bola azul</span> sem olhar é um acontecimento...",
            opcoes: ["Impossível", "Certo", "Provável", "Pouco provável"],
            correta: "Impossível",
            dica: "Não existe nenhuma bola azul dentro do saco."
        },
        {
            id: 407,
            tipo: "opcoes-texto",
            pergunta: "Num saco há <span class=\"destaque-fundo-azul\">10 rebuçados de morango</span> e <span class=\"destaque-fundo\">0 de limão</span>.\n Tirar um de morango é um acontecimento...",
            opcoes: ["Certo", "Impossível", "Improvável", "Incerto"],
            correta: "Certo",
            dica: "Como todos os rebuçados são de morango, vai sair de certeza um de morango."
        },
        {
            id: 408,
            tipo: "opcoes-texto",
            pergunta: "Nesta <span class=\"destaque-fundo-azul\">roleta de probabilidades</span> (3 setores laranja e 1 azul), sair <span class=\"destaque-amarelo\">laranja</span> é...",
            imagemPergunta: criarSvgRoletaProb(["#EA580C", "#EA580C", "#2563EB", "#EA580C"]),
            opcoes: ["Mais provável do que sair azul", "Menos provável do que sair azul", "Impossível", "Igualmente provável"],
            correta: "Mais provável do que sair azul",
            dica: "Há 3 setores laranja contra apenas 1 setor azul."
        },
        {
            id: 409,
            tipo: "opcoes-texto",
            pergunta: "Ao lançar uma moeda de euro equilibrada ao ar, qual é a <span class=\"destaque-badge\">probabilidade</span> de sair <span class=\"destaque-fundo\">Cara</span>?",
            opcoes: ["1 em 2 (50%)", "1 em 4 (25%)", "Certa (100%)", "Impossível (0%)"],
            correta: "1 em 2 (50%)",
            dica: "A moeda tem 2 faces iguais: Cara e Coroa."
        },
        {
            id: 410,
            tipo: "opcoes-texto",
            pergunta: "No lançamento de um <span class=\"destaque-fundo-azul\">dado cúbico</span> numerado de 1 a 6, qual destes acontecimentos é <span class=\"destaque-amarelo\">impossível</span>?",
            opcoes: ["Sair o número 7", "Sair um número par", "Sair o número 6", "Sair um número menor que 3"],
            correta: "Sair o número 7",
            dica: "As faces do dado vão apenas do 1 ao 6."
        },
        {
            id: 411,
            tipo: "opcoes-texto",
            pergunta: "As idades de 5 amigos são:\n <span class=\"destaque-fundo\">9, 10, 9, 11 e 9 anos</span>.\n Qual é a <span class=\"destaque-badge\">moda</span> destas idades?",
            opcoes: ["9 anos", "10 anos", "11 anos", "48 anos"],
            correta: "9 anos",
            dica: "Conta qual é a idade que se repete mais vezes."
        },
        {
            id: 412,
            tipo: "opcoes-texto",
            pergunta: "Num conjunto de dados, o <span class=\"destaque-fundo\">máximo é 28</span> e o <span class=\"destaque-fundo\">mínimo é 12</span>.\n Qual é a <span class=\"destaque-badge\">amplitude</span>?",
            opcoes: ["16", "40", "14", "20"],
            correta: "16",
            dica: "A amplitude é a diferença entre o valor máximo e o valor mínimo (28 − 12)."
        },
        {
            id: 413,
            tipo: "input",
            pergunta: "Observa as pontuações do Pedro:\n <span class=\"destaque-fundo\">14, 18, 12 e 20</span>.\n Qual é a <span class=\"destaque-badge\">amplitude</span>?",
            correta: "8",
            placeholder: "0",
            dica: "Identifica a pontuação mais alta (20) e a mais baixa (12) e subtrai."
        },
        {
            id: 414,
            tipo: "dupla-opcao",
            pergunta: "Numa <span class=\"destaque-badge\">tabela de frequências</span>, a soma das frequências absolutas é igual ao total de dados observados.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Se somares todas as respostas dadas numa tabela, obténs o total de participantes."
        },
        {
            id: 415,
            tipo: "opcoes-texto",
            pergunta: "Observa o <span class=\"destaque-fundo-azul\">gráfico de pontos</span> sobre animais de estimação.\n Quantos alunos têm <span class=\"destaque-fundo\">2 animais</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 176" width="360" height="176">
                    <rect x="4" y="4" width="352" height="168" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <line x1="45" y1="136" x2="315" y2="136" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                    <text x="90" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">0</text>
                    <text x="150" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">1</text>
                    <text x="210" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">2</text>
                    <text x="270" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">3</text>
                    <circle cx="90" cy="118" r="8" fill="#EA580C"/><circle cx="90" cy="96" r="8" fill="#EA580C"/><circle cx="90" cy="74" r="8" fill="#EA580C"/>
                    <circle cx="150" cy="118" r="8" fill="#EA580C"/><circle cx="150" cy="96" r="8" fill="#EA580C"/><circle cx="150" cy="74" r="8" fill="#EA580C"/><circle cx="150" cy="52" r="8" fill="#EA580C"/><circle cx="150" cy="30" r="8" fill="#EA580C"/>
                    <circle cx="210" cy="118" r="8" fill="#EA580C"/><circle cx="210" cy="96" r="8" fill="#EA580C"/><circle cx="210" cy="74" r="8" fill="#EA580C"/><circle cx="210" cy="52" r="8" fill="#EA580C"/>
                    <circle cx="270" cy="118" r="8" fill="#EA580C"/><circle cx="270" cy="96" r="8" fill="#EA580C"/>
                </svg>
            `),
            opcoes: ["4 alunos", "2 alunos", "5 alunos", "3 alunos"],
            correta: "4 alunos",
            dica: "Conta quantos pontos laranja estão empilhados por cima do número 2."
        },
        {
            id: 416,
            tipo: "opcoes-texto",
            pergunta: "Neste gráfico sobre animais de estimação, quantos alunos têm <span class=\"destaque-amarelo\">pelo menos 2 animais</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 176" width="360" height="176">
                    <rect x="4" y="4" width="352" height="168" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <line x1="45" y1="136" x2="315" y2="136" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
                    <text x="90" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">0</text>
                    <text x="150" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">1</text>
                    <text x="210" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">2</text>
                    <text x="270" y="156" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">3</text>
                    <circle cx="90" cy="118" r="8" fill="#EA580C"/><circle cx="90" cy="96" r="8" fill="#EA580C"/><circle cx="90" cy="74" r="8" fill="#EA580C"/>
                    <circle cx="150" cy="118" r="8" fill="#EA580C"/><circle cx="150" cy="96" r="8" fill="#EA580C"/><circle cx="150" cy="74" r="8" fill="#EA580C"/><circle cx="150" cy="52" r="8" fill="#EA580C"/><circle cx="150" cy="30" r="8" fill="#EA580C"/>
                    <circle cx="210" cy="118" r="8" fill="#EA580C"/><circle cx="210" cy="96" r="8" fill="#EA580C"/><circle cx="210" cy="74" r="8" fill="#EA580C"/><circle cx="210" cy="52" r="8" fill="#EA580C"/>
                    <circle cx="270" cy="118" r="8" fill="#EA580C"/><circle cx="270" cy="96" r="8" fill="#EA580C"/>
                </svg>
            `),
			opcoes: ["6 alunos", "4 alunos", "2 alunos", "11 alunos"],
            correta: "6 alunos",
            dica: "'Pelo menos 2' significa 2 ou mais animais (soma os que têm 2 com os que têm 3)."
        },
        {
            id: 417,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">roleta</span> dividida em 4 partes iguais. Qual é a <span class=\"destaque-badge\">probabilidade</span> de sair Azul?",
            imagemPergunta: criarSvgRoletaProb(["#2563EB", "#10B981", "#F59E0B", "#EF4444"]),
            opcoes: ["1/4", "1/2", "3/4", "4/1"],
            correta: "1/4",
            dica: "Há 1 setor azul num total de 4 setores iguais."
        },
        {
            id: 418,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">20 alunos</span>, metade prefere futebol.\n Como se escreve essa <span class=\"destaque-badge\">frequência relativa</span> em percentagem?",
            opcoes: ["50%", "20%", "10%", "25%"],
            correta: "50%",
            dica: "Metade de qualquer grupo corresponde sempre a 50%."
        },
        {
            id: 419,
            tipo: "lacuna",
            pergunta: "Num <span class=\"destaque-badge\">diagrama de caule-e-folhas</span>, o registo <span class=\"destaque-fundo\">3 | 8</span> representa o número ________.",
            opcoes: ["38", "83", "11", "308"],
            correta: "38",
            dica: "O caule (3) indica as dezenas e a folha (8) indica as unidades."
        },
        {
            id: 420,
            tipo: "opcoes-texto",
            pergunta: "Nesta <span class=\"destaque-fundo-azul\">roleta</span> (3 setores verdes e 3 laranja), sair verde ou laranja são acontecimentos...",
            imagemPergunta: criarSvgRoletaProb(["#10B981", "#EA580C", "#10B981", "#EA580C", "#10B981", "#EA580C"]),
            opcoes: ["Igualmente prováveis", "Impossíveis", "Certos", "Incomparáveis"],
            correta: "Igualmente prováveis",
            dica: "Existe exatamente a mesma quantidade de setores de cada cor (3 e 3)."
        },
        {
            id: 421,
            tipo: "input",
            pergunta: "Numa tabela de contagem, cada grupo fechado vale <span class=\"destaque-fundo\">5</span>.\n Quanto valem <span class=\"destaque-fundo-azul\">3 grupos</span> desses mais <span class=\"destaque-fundo\">2 traços</span>?",
            correta: "17",
            placeholder: "0",
            dica: "Calcula 3 × 5 + 2."
        },
        {
            id: 422,
            tipo: "opcoes-texto",
            pergunta: "Ao lançar um <span class=\"destaque-fundo-azul\">dado de 1 a 6</span>, qual destes acontecimentos é <span class=\"destaque-amarelo\">mais provável</span>?",
            opcoes: ["Sair um número maior que 2", "Sair o número 6", "Sair um número menor que 2", "Sair o número 1"],
            correta: "Sair um número maior que 2",
            dica: "Os números maiores que 2 são 3, 4, 5 e 6 (4 hipóteses em 6!)."
        },
        {
            id: 423,
            tipo: "opcoes-texto",
            pergunta: "Observa as temperaturas máximas registadas.\n Qual foi a <span class=\"destaque-badge\">amplitude térmica</span> entre o dia mais quente e o mais frio?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Seg", valor: 18 },
                { label: "Ter", valor: 24 },
                { label: "Qua", valor: 15 },
                { label: "Qui", valor: 21 }
            ], "#F97316"),
            opcoes: ["9 °C", "39 °C", "11 °C", "8 °C"],
            correta: "9 °C",
            dica: "Subtrai a barra mais baixa (15 °C) à barra mais alta (24 °C)."
        },
        {
            id: 424,
            tipo: "dupla-opcao",
            pergunta: "Num <span class=\"destaque-badge\">gráfico de barras</span>, todas as barras devem ter a <span class=\"destaque-amarelo\">mesma largura</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Para não enganar quem lê o gráfico, só a altura (ou comprimento) da barra muda."
        },
        {
            id: 425,
            tipo: "opcoes-texto",
            pergunta: "Numa caixa há <span class=\"destaque-fundo\">12 lápis</span>: 6 azuis, 4 vermelhos e 2 verdes. Que <span class=\"destaque-badge\">fração</span> dos lápis são azuis?",
            opcoes: ["1/2", "1/3", "1/4", "2/3"],
            correta: "1/2",
            dica: "6 lápis em 12 é exatamente metade (6/12 = 1/2)."
        },
        {
            id: 426,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-badge\">frequência relativa</span> correspondente a <span class=\"destaque-fundo\">1/4</span> dos alunos de uma escola?",
            opcoes: ["25%", "50%", "75%", "40%"],
            correta: "25%",
            dica: "Divide 100% por 4."
        },
        {
            id: 427,
            tipo: "input",
            pergunta: "Observa o gráfico de desportos. Quantos alunos escolheram <span class=\"destaque-fundo-azul\">Futebol ou Ténis</span>?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Futebol", valor: 12 },
                { label: "Basket", valor: 8 },
                { label: "Ténis", valor: 5 }
            ]),
            correta: "17",
            placeholder: "0",
            dica: "Soma a barra de Futebol (12) com a barra de Ténis (5)."
        },
        {
            id: 428,
            tipo: "opcoes-texto",
            pergunta: "Se hoje é <span class=\"destaque-fundo\">quarta-feira</span>, dizer que amanhã será <span class=\"destaque-fundo\">quinta-feira</span> é um acontecimento...",
            opcoes: ["Certo", "Impossível", "Pouco provável", "Incerto"],
            correta: "Certo",
            dica: "Depois de quarta-feira vem sempre quinta-feira."
        },
        {
            id: 429,
            tipo: "opcoes-texto",
            pergunta: "Num saco há <span class=\"destaque-fundo\">5 fichas</span> numeradas de 1 a 5. Qual é a <span class=\"destaque-badge\">probabilidade</span> de tirar um <span class=\"destaque-amarelo\">número ímpar</span>?",
            opcoes: ["3/5", "2/5", "1/5", "4/5"],
            correta: "3/5",
            dica: "Os números ímpares de 1 a 5 são 1, 3 e 5 (3 fichas em 5)."
        },
        {
            id: 430,
            tipo: "opcoes-texto",
            pergunta: "Para mostrar a evolução da temperatura ao longo das horas do dia, qual é o <span class=\"destaque-badge\">gráfico</span> mais adequado?",
            opcoes: ["Gráfico de linhas", "Pictograma de frutos", "Diagrama de Venn", "Tabela de tabuadas"],
            correta: "Gráfico de linhas",
            dica: "Os gráficos de linhas mostram muito bem como uma grandeza sobe ou desce ao longo do tempo."
        },
		,{
            id: 431,
            tipo: "opcoes-texto",
            pergunta: "Observa o <span class=\"destaque-fundo-azul\">gráfico de barras</span> dos livros lidos no 1.º período.\n Quem leu <span class=\"destaque-amarelo\">exatamente o dobro</span> dos livros do Rui?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Rui", valor: 4 },
                { label: "Inês", valor: 8 },
                { label: "Tiago", valor: 6 },
                { label: "Clara", valor: 10 }
            ], "#EA580C"),
            opcoes: ["Inês", "Clara", "Tiago", "Rui"],
            correta: "Inês",
            dica: "O dobro de 4 é 8. Procura a barra com valor 8."
        },
        {
            id: 432,
            tipo: "input",
            pergunta: "Com base no gráfico dos livros lidos no 1.º período, quantos livros leram os quatro alunos <span class=\"destaque-amarelo\">ao todo</span>?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Rui", valor: 4 },
                { label: "Inês", valor: 8 },
                { label: "Tiago", valor: 6 },
                { label: "Clara", valor: 10 }
            ], "#EA580C"),
			correta: "28",
            placeholder: "0",
            dica: "Soma as quatro barras: 4 + 8 + 6 + 10."
        },
        {
            id: 433,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">roleta</span> dividida em 5 partes iguais (2 azuis, 2 verdes e 1 amarela).\n Qual é a <span class=\"destaque-badge\">probabilidade</span> de sair <span class=\"destaque-amarelo\">Amarelo</span>?",
            imagemPergunta: criarSvgRoletaProb(["#2563EB", "#10B981", "#F59E0B", "#2563EB", "#10B981"]),
            opcoes: ["1/5", "2/5", "1/3", "3/5"],
            correta: "1/5",
            dica: "Existe apenas 1 setor amarelo num total de 5 setores iguais."
        },
        {
            id: 434,
            tipo: "opcoes-texto",
            pergunta: "Num <span class=\"destaque-badge\">diagrama de caule-e-folhas</span>, a linha <span class=\"destaque-fundo\">4 | 2, 5, 9</span> representa quantos números?",
            opcoes: ["3 números (42, 45 e 49)", "4 números (4, 2, 5 e 9)", "2 números (42 e 59)", "1 número (4259)"],
            correta: "3 números (42, 45 e 49)",
            dica: "Cada folha à direita da barra vertical forma um número com o caule 4."
        },
        {
            id: 435,
            tipo: "input",
            pergunta: "Numa tabela de frequências absolutas, <span class=\"destaque-fundo\">14 alunos</span> preferem verão, <span class=\"destaque-fundo\">9</span> primavera, <span class=\"destaque-fundo\">4</span> outono e <span class=\"destaque-fundo\">3</span> inverno.\n Qual é a <span class=\"destaque-badge\">amplitude</span> destes dados?",
            correta: "11",
            placeholder: "0",
            dica: "Subtrai a frequência menor (3) à frequência maior (14)."
        },
        {
            id: 436,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">25 alunos</span>, todos praticam um desporto.\n Quantos alunos <span class=\"destaque-amarelo\">não</span> praticam desporto?",
            opcoes: ["0 alunos", "25 alunos", "10 alunos", "5 alunos"],
            correta: "0 alunos",
            dica: "100% representa a totalidade do grupo."
        },
        {
            id: 437,
            tipo: "lacuna",
            pergunta: "Num conjunto de dados, o valor que ocorre com <span class=\"destaque-amarelo\">maior frequência absoluta</span> chama-se ________.",
            opcoes: ["moda", "amplitude", "mínimo", "extremo"],
            correta: "moda",
            dica: "É o valor 'mais na moda' (o que aparece mais vezes)."
        },
        {
            id: 438,
            tipo: "dupla-opcao",
            pergunta: "Ao lançar um dado cúbico numerado de 1 a 6, sair um <span class=\"destaque-badge\">número par</span> ou sair um <span class=\"destaque-badge\">número ímpar</span> são acontecimentos <span class=\"destaque-amarelo\">igualmente prováveis</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Há 3 números pares (2, 4, 6) e 3 números ímpares (1, 3, 5)."
        },
        {
            id: 439,
            tipo: "opcoes-texto",
            pergunta: "Num pictograma, cada ícone de bicicleta representa <span class=\"destaque-fundo\">6 alunos</span>.\n Se a turma tem <span class=\"destaque-fundo\">30 alunos</span> que vêm de bicicleta, quantos ícones aparecem?",
            opcoes: ["5 ícones", "6 ícones", "24 ícones", "36 ícones"],
            correta: "5 ícones",
            dica: "Divide 30 alunos por 6 (30 : 6 = 5)."
        },
        {
            id: 440,
            tipo: "opcoes-texto",
            pergunta: "Numa caixa com <span class=\"destaque-fundo\">10 bolas</span> numeradas de 1 a 10, qual é a <span class=\"destaque-badge\">probabilidade</span> de tirar um <span class=\"destaque-amarelo\">múltiplo de 5</span>?",
            opcoes: ["2/10 (ou 1/5)", "5/10 (ou 1/2)", "1/10", "3/10"],
            correta: "2/10 (ou 1/5)",
            dica: "Os múltiplos de 5 entre 1 e 10 são apenas o 5 e o 10 (2 bolas em 10)."
        }
    ],
	
	
	/* ======================================================================
       TEMA 5: ÁLGEBRA E RACIOCÍNIO (30 QUESTÕES — IDs 501 a 530)
       ====================================================================== */
    algebra: [
        {
            id: 501,
            tipo: "input",
            pergunta: "Descobre o <span class=\"destaque-amarelo\">termo seguinte</span> na <span class=\"destaque-badge\">sequência numérica</span> apresentada:",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA CRESCENTE", "4 ,   9 ,   14 ,   19 ,   24 ,   ?", "rosa"),
            correta: "29",
            placeholder: "0",
            dica: "Observa quanto aumenta de um número para o outro (+ 5)."
        },
        {
            id: 502,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">próximo termo</span> da sequência: <span class=\"destaque-fundo\">3, 6, 12, 24, 48, ...</span>?",
            opcoes: ["96", "72", "60", "84"],
            correta: "96",
            dica: "Cada número é o dobro do anterior (multiplica por 2)."
        },
        {
            id: 503,
            tipo: "input",
            pergunta: "Completa a <span class=\"destaque-badge\">sequência decrescente</span> apresentada:",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DECRESCENTE", "100 ,   88 ,   76 ,   64 ,   ?", "rosa"),
            correta: "52",
            placeholder: "0",
            dica: "A sequência diminui sempre 12 unidades de cada vez."
        },
        {
            id: 504,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-badge\">sequência de figuras</span> feitas com quadrados. Quantos quadrados terá a <span class=\"destaque-fundo-azul\">Figura 4</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 156" width="400" height="156">
                    <rect x="4" y="4" width="392" height="148" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <!-- Fig 1: 2 quadrados -->
                    <rect x="42" y="82" width="20" height="20" fill="#F472B6" stroke="#831843" stroke-width="2"/>
                    <rect x="62" y="82" width="20" height="20" fill="#F472B6" stroke="#831843" stroke-width="2"/>
                    <text x="62" y="128" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#831843" text-anchor="middle">Fig. 1 (2)</text>
                    <!-- Fig 2: 4 quadrados -->
                    <rect x="132" y="62" width="20" height="20" fill="#EC4899" stroke="#831843" stroke-width="2"/>
                    <rect x="152" y="62" width="20" height="20" fill="#EC4899" stroke="#831843" stroke-width="2"/>
                    <rect x="132" y="82" width="20" height="20" fill="#EC4899" stroke="#831843" stroke-width="2"/>
                    <rect x="152" y="82" width="20" height="20" fill="#EC4899" stroke="#831843" stroke-width="2"/>
                    <text x="152" y="128" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#831843" text-anchor="middle">Fig. 2 (4)</text>
                    <!-- Fig 3: 6 quadrados -->
                    <rect x="228" y="42" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <rect x="248" y="42" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <rect x="228" y="62" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <rect x="248" y="62" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <rect x="228" y="82" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <rect x="248" y="82" width="20" height="20" fill="#DB2777" stroke="#831843" stroke-width="2"/>
                    <text x="248" y="128" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#831843" text-anchor="middle">Fig. 3 (6)</text>
                    <!-- Fig 4: ? -->
                    <rect x="316" y="46" width="52" height="56" rx="12" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5" stroke-dasharray="5 3"/>
                    <text x="342" y="82" font-family="Roboto, sans-serif" font-size="26" font-weight="900" fill="#DB2777" text-anchor="middle">?</text>
                    <text x="342" y="128" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#831843" text-anchor="middle">Fig. 4</text>
                </svg>
            `),
            opcoes: ["8 quadrados", "7 quadrados", "10 quadrados", "9 quadrados"],
            correta: "8 quadrados",
            dica: "Cada figura acrescenta 1 linha de 2 quadrados (2, 4, 6, ...)."
        },
        {
            id: 505,
            tipo: "opcoes-texto",
            pergunta: "Observa este <span class=\"destaque-badge\">padrão repetitivo</span> de 4 formas. Qual será a <span class=\"destaque-amarelo\">10.ª figura</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 120" width="400" height="120">
                    <rect x="4" y="4" width="392" height="112" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <!-- 1: Triângulo -->
                    <polygon points="56,36 36,74 76,74" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
                    <text x="56" y="96" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#475569" text-anchor="middle">1.ª</text>
                    <!-- 2: Círculo -->
                    <circle cx="116" cy="56" r="18" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>
                    <text x="116" y="96" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#475569" text-anchor="middle">2.ª</text>
                    <!-- 3: Quadrado -->
                    <rect x="158" y="38" width="36" height="36" rx="4" fill="#10B981" stroke="#065F46" stroke-width="2"/>
                    <text x="176" y="96" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#475569" text-anchor="middle">3.ª</text>
                    <!-- 4: Losango -->
                    <polygon points="236,34 256,56 236,78 216,56" fill="#EC4899" stroke="#831843" stroke-width="2"/>
                    <text x="236" y="96" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#475569" text-anchor="middle">4.ª</text>
                    <!-- 5: Triângulo -->
                    <polygon points="296,36 276,74 316,74" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
                    <text x="296" y="96" font-family="Roboto, sans-serif" font-size="11" font-weight="900" fill="#475569" text-anchor="middle">5.ª</text>
                    <!-- ... -->
                    <text x="352" y="62" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#64748B" text-anchor="middle">...</text>
                </svg>
            `),
            opcoes: ["Círculo", "Triângulo", "Quadrado", "Losango"],
            correta: "Círculo",
            dica: "O bloco repete-se de 4 em 4: 4.ª é Losango, 8.ª é Losango, 9.ª é Triângulo, 10.ª é..."
        },
        {
            id: 506,
            tipo: "input",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">valor desconhecido</span> (<span class=\"destaque-fundo\">□</span>) na <span class=\"destaque-badge\">igualdade</span> apresentada?",
            imagemPergunta: criarSvgCartaoCalculo("TERMO EM FALTA", "35 + □ = 82", "rosa"),
            correta: "47",
            placeholder: "0",
            dica: "Para descobrir a parcela em falta, faz a operação inversa: 82 − 35."
        },
        {
            id: 507,
            tipo: "input",
            pergunta: "Descobre o valor de <span class=\"destaque-fundo\">Δ</span> na <span class=\"destaque-badge\">igualdade</span>: <span class=\"destaque-fundo\">6 × Δ = 54</span>.",
            correta: "9",
            placeholder: "0",
            dica: "Divide 54 por 6."
        },
        {
            id: 508,
            tipo: "opcoes-texto",
            pergunta: "Se <span class=\"destaque-fundo\">18 + 27 = 45</span>, qual número completa corretamente: <span class=\"destaque-fundo\">19 + □ = 45</span>?",
            opcoes: ["26", "28", "27", "25"],
            correta: "26",
            dica: "Como a primeira parcela aumentou 1 (de 18 para 19), a segunda tem de diminuir 1."
        },
        {
            id: 509,
            tipo: "opcoes-texto",
            pergunta: "Calcula o valor da <span class=\"destaque-badge\">expressão numérica</span> com parênteses:",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "(15 + 5) × 3 = ?", "rosa"),
            opcoes: ["60", "30", "45", "23"],
            correta: "60",
            dica: "Resolve primeiro o que está dentro dos parênteses: 15 + 5 = 20."
        },
        {
            id: 510,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da expressão <span class=\"destaque-fundo\">40 − (12 + 8)</span>?",
            opcoes: ["20", "36", "28", "12"],
            correta: "20",
            dica: "Calcula primeiro 12 + 8 = 20 e depois faz 40 − 20."
        },
        {
            id: 511,
            tipo: "dupla-opcao",
            pergunta: "A igualdade <span class=\"destaque-fundo\">4 × (10 + 5) = 4 × 10 + 4 × 5</span> aplica corretamente a <span class=\"destaque-badge\">propriedade distributiva</span>?",
            opcoes: ["Sim, está correta", "Não, está incorreta"],
            correta: "Sim, está correta",
            dica: "4 × 15 = 60, e 40 + 20 também dá 60."
        },
        {
            id: 512,
            tipo: "input",
            pergunta: "Pensei num número, <span class=\"destaque-fundo\">multipliquei-o por 4</span>, <span class=\"destaque-fundo\">somei 6</span> e obtive <span class=\"destaque-fundo\">30</span>. Em que número pensei?",
            correta: "6",
            placeholder: "0",
            dica: "Faz o caminho ao contrário: tira 6 a 30 (dá 24) e divide por 4."
        },
        {
            id: 513,
            tipo: "input",
            pergunta: "O <span class=\"destaque-fundo-azul\">Diogo</span> tem <span class=\"destaque-fundo\">15 cromos</span>. A <span class=\"destaque-fundo-azul\">Inês</span> tem o <span class=\"destaque-badge\">triplo</span> dos cromos do Diogo. Quantos cromos têm os dois <span class=\"destaque-amarelo\">juntos</span>?",
            correta: "60",
            placeholder: "0",
            dica: "A Inês tem 15 × 3 = 45 cromos. Agora soma os 15 do Diogo com os 45 da Inês."
        },
        {
            id: 514,
            tipo: "opcoes-texto",
            pergunta: "Num autocarro seguiam <span class=\"destaque-fundo\">38 passageiros</span>. Saíram <span class=\"destaque-fundo\">14</span> e entraram <span class=\"destaque-fundo\">9</span>. Quantos passageiros ficaram?",
            opcoes: ["33", "43", "24", "35"],
            correta: "33",
            dica: "Faz 38 − 14 = 24 e depois soma os 9 que entraram."
        },
        {
            id: 515,
            tipo: "input",
            pergunta: "Uma caixa com <span class=\"destaque-fundo\">6 cadernos</span> iguais custa <span class=\"destaque-fundo\">18 €</span>. Quanto custarão <span class=\"destaque-fundo\">10 cadernos</span> iguais?",
            correta: "30",
            unidade: "€",
            placeholder: "0",
            dica: "Descobre primeiro o preço de 1 caderno (18 : 6 = 3 €) e multiplica por 10."
        },
        {
            id: 516,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">balança em equilíbrio</span>: <span class=\"destaque-fundo\">2 pacotes iguais</span> equilibram um peso de <span class=\"destaque-fundo\">1 kg</span>. Quanto pesa cada pacote?",
            imagemPergunta: criarSvgBalanca("2 pacotes", "1 kg (1 000 g)"),
            opcoes: ["500 g", "250 g", "1 000 g", "200 g"],
            correta: "500 g",
            dica: "1 kg são 1 000 g divididos igualmente pelos 2 pacotes."
        },
        {
            id: 517,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">máquina de funções</span>. Qual é a <span class=\"destaque-badge\">regra</span> que transforma a entrada na saída?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" width="400" height="150">
                    <rect x="4" y="4" width="392" height="142" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="135" y="24" width="130" height="102" rx="14" fill="#DB2777" stroke="#831843" stroke-width="2.5"/>
                    <text x="200" y="68" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">MÁQUINA</text>
                    <text x="200" y="92" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#FDE047" text-anchor="middle">REGRA ?</text>
                    <!-- Entradas -->
                    <text x="72" y="48" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">5  →</text>
                    <text x="72" y="80" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">8  →</text>
                    <text x="72" y="112" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#1E293B" text-anchor="middle">10  →</text>
                    <!-- Saídas -->
                    <text x="328" y="48" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#831843" text-anchor="middle">→  16</text>
                    <text x="328" y="80" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#831843" text-anchor="middle">→  25</text>
                    <text x="328" y="112" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#831843" text-anchor="middle">→  31</text>
                </svg>
            `),
            opcoes: ["Multiplicar por 3 e somar 1", "Multiplicar por 2 e somar 6", "Somar 11", "Multiplicar por 4 e subtrair 4"],
            correta: "Multiplicar por 3 e somar 1",
            dica: "Testa no 5 e no 10: 10 × 3 + 1 = 31."
        },
        {
            id: 518,
            tipo: "input",
            pergunta: "A soma das idades de <span class=\"destaque-fundo-azul\">dois irmãos gémeos</span> com a irmã mais nova de <span class=\"destaque-fundo\">4 anos</span> é <span class=\"destaque-fundo\">22 anos</span>. Que idade tem cada gémeo?",
            correta: "9",
            unidade: "anos",
            placeholder: "0",
            dica: "Tira os 4 anos da irmã mais nova (22 − 4 = 18) e divide por 2."
        },
        {
            id: 519,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">10.º número par</span> positivo (começando em <span class=\"destaque-fundo\">2, 4, 6, ...</span>)?",
            opcoes: ["20", "18", "22", "10"],
            correta: "20",
            dica: "O n-ésimo número par positivo obtém-se multiplicando a posição por 2 (10 × 2)."
        },
        {
            id: 520,
            tipo: "opcoes-texto",
            pergunta: "Um livro tem <span class=\"destaque-fundo\">120 páginas</span>. A <span class=\"destaque-fundo-azul\">Leonor</span> leu <span class=\"destaque-fundo\">1/4</span> ontem e <span class=\"destaque-fundo\">35 páginas</span> hoje. Quantas páginas lhe <span class=\"destaque-amarelo\">faltam ler</span>?",
            opcoes: ["55 páginas", "65 páginas", "85 páginas", "30 páginas"],
            correta: "55 páginas",
            dica: "Ontem leu 120 : 4 = 30 páginas. Hoje leu 35 (total 65). Faltam 120 − 65."
        },
        {
            id: 521,
            tipo: "lacuna",
            pergunta: "Na sequência dos <span class=\"destaque-badge\">números quadrados</span> <span class=\"destaque-fundo\">1, 4, 9, 16, 25</span>, o termo seguinte é ________.",
            opcoes: ["36", "30", "32", "49"],
            correta: "36",
            dica: "1×1=1, 2×2=4, 3×3=9, 4×4=16, 5×5=25, 6×6=?"
        },
        {
            id: 522,
            tipo: "opcoes-texto",
            pergunta: "Num parque há <span class=\"destaque-fundo\">5 carros</span> (4 rodas) e <span class=\"destaque-fundo\">4 motas</span> (2 rodas). Quantas <span class=\"destaque-fundo-azul\">rodas</span> há ao todo?",
            opcoes: ["28 rodas", "24 rodas", "30 rodas", "18 rodas"],
            correta: "28 rodas",
            dica: "Calcula 5 × 4 + 4 × 2."
        },
        {
            id: 523,
            tipo: "input",
            pergunta: "Tenho <span class=\"destaque-fundo\">3 notas de 5 €</span> e <span class=\"destaque-fundo\">4 moedas de 50 cêntimos</span>. Quantos <span class=\"destaque-badge\">euros</span> tenho no total?",
            correta: "17",
            unidade: "€",
            placeholder: "0",
            dica: "3 notas de 5 € dão 15 €. 4 moedas de 50 cêntimos dão 2 €."
        },
        {
            id: 524,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">balança em equilíbrio</span>: <span class=\"destaque-fundo\">★ + ★ + 6 = 16</span>. Quanto vale cada <span class=\"destaque-amarelo\">★</span>?",
            imagemPergunta: criarSvgBalanca("★ + ★ + 6", "16"),
            opcoes: ["5", "10", "8", "6"],
            correta: "5",
            dica: "Tira 6 aos dois pratos: as duas estrelas juntas valem 16 − 6 = 10."
        },
        {
            id: 525,
            tipo: "dupla-opcao",
            pergunta: "Numa adição, trocar a ordem das parcelas não altera a soma (<span class=\"destaque-badge\">propriedade comutativa</span>). Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Por exemplo, 25 + 13 dá o mesmo resultado que 13 + 25."
        },
        {
            id: 526,
            tipo: "opcoes-texto",
            pergunta: "Uma escada tem <span class=\"destaque-fundo\">15 degraus</span>. O <span class=\"destaque-fundo-azul\">Martim</span> está exatamente no <span class=\"destaque-amarelo\">degrau do meio</span>. Em que degrau está?",
            opcoes: ["8.º degrau", "7.º degrau", "9.º degrau", "5.º degrau"],
            correta: "8.º degrau",
            dica: "Há 7 degraus abaixo dele e 7 degraus acima dele (7 + 1 + 7 = 15)."
        },
        {
            id: 527,
            tipo: "input",
            pergunta: "Numa corrida de estafetas, <span class=\"destaque-fundo\">4 atletas</span> correram <span class=\"destaque-fundo\">250 m</span> cada um. Quantos <span class=\"destaque-badge\">quilómetros</span> correram ao todo?",
            correta: "1",
            unidade: "km",
            placeholder: "0",
            dica: "4 × 250 m = 1 000 m, que equivale a 1 quilómetro."
        },
        {
            id: 528,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">menor número de 3 algarismos</span> que é simultaneamente <span class=\"destaque-badge\">múltiplo de 5</span> e <span class=\"destaque-badge\">múltiplo de 3</span>?",
            opcoes: ["105", "100", "115", "120"],
            correta: "105",
            dica: "Tem de terminar em 0 ou 5 e a soma dos seus algarismos tem de dar um múltiplo de 3 (1 + 0 + 5 = 6)."
        },
        {
            id: 529,
            tipo: "opcoes-texto",
            pergunta: "Para fazer <span class=\"destaque-fundo\">3 bolos</span> iguais são precisos <span class=\"destaque-fundo\">12 ovos</span>. Quantos ovos são precisos para <span class=\"destaque-fundo\">5 bolos</span> iguais?",
            opcoes: ["20 ovos", "15 ovos", "24 ovos", "18 ovos"],
            correta: "20 ovos",
            dica: "Cada bolo leva 12 : 3 = 4 ovos. Multiplica 4 ovos por 5 bolos."
        },
        {
            id: 530,
            tipo: "input",
            pergunta: "Descobre o número que falta na <span class=\"destaque-badge\">sequência de Fibonacci</span>:",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DE FIBONACCI", "1 ,  1 ,  2 ,  3 ,  5 ,  8 ,  13 ,  ?", "rosa"),
            correta: "21",
            placeholder: "0",
            dica: "Cada número é a soma dos dois anteriores: 8 + 13 = ?"
        },
		,{
            id: 531,
            tipo: "input",
            pergunta: "Descobre o <span class=\"destaque-amarelo\">termo seguinte</span> na <span class=\"destaque-badge\">sequência numérica</span> apresentada:",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DE MÚLTIPLOS", "7 ,   14 ,   21 ,   28 ,   35 ,   ?", "rosa"),
            correta: "42",
            placeholder: "0",
            dica: "A sequência avança de 7 em 7 (tabuada do 7)."
        },
        {
            id: 532,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">balança em equilíbrio</span>: <span class=\"destaque-fundo\">3 caixas iguais</span> equilibram <span class=\"destaque-fundo\">900 g</span>. Quanto pesa cada caixa?",
            imagemPergunta: criarSvgBalanca("3 caixas iguais", "900 g"),
            opcoes: ["300 g", "270 g", "450 g", "200 g"],
            correta: "300 g",
            dica: "Divide 900 g igualmente pelas 3 caixas (900 : 3)."
        },
        {
            id: 533,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da <span class=\"destaque-badge\">expressão numérica</span> apresentada no cartão?",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "100 − 5 × (6 + 4) = ?", "rosa"),
            opcoes: ["50", "950", "70", "40"],
            correta: "50",
            dica: "Primeiro os parênteses (6 + 4 = 10), depois a multiplicação (5 × 10 = 50), e por fim 100 − 50."
        },
        {
            id: 534,
            tipo: "input",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">□</span> na igualdade: <span class=\"destaque-fundo\">□ : 4 = 12</span>?",
            correta: "48",
            placeholder: "0",
            dica: "Usa a operação inversa da divisão: 12 × 4."
        },
        {
            id: 535,
            tipo: "opcoes-texto",
            pergunta: "O <span class=\"destaque-fundo-azul\">Gonçalo</span> tem <span class=\"destaque-fundo\">24 anos</span> e a sua irmã tem <span class=\"destaque-badge\">metade</span> da sua idade. Daqui a <span class=\"destaque-fundo\">5 anos</span>, quantos anos terá a irmã?",
            opcoes: ["17 anos", "12 anos", "29 anos", "19 anos"],
            correta: "17 anos",
            dica: "Agora a irmã tem 24 : 2 = 12 anos. Daqui a 5 anos terá 12 + 5."
        },
        {
            id: 536,
            tipo: "opcoes-texto",
            pergunta: "Numa sequência de figuras, a Fig. 1 tem <span class=\"destaque-fundo\">3 fósforos</span>, a Fig. 2 tem <span class=\"destaque-fundo\">6</span>, a Fig. 3 tem <span class=\"destaque-fundo\">9</span>. Quantos fósforos terá a <span class=\"destaque-fundo-azul\">Fig. 7</span>?",
            opcoes: ["21 fósforos", "18 fósforos", "24 fósforos", "15 fósforos"],
            correta: "21 fósforos",
            dica: "O número de fósforos é sempre o triplo do número da figura (7 × 3)."
        },
        {
            id: 537,
            tipo: "input",
            pergunta: "Se <span class=\"destaque-fundo\">● + ● + ● = 27</span> e <span class=\"destaque-fundo\">● + ▲ = 15</span>, quanto vale <span class=\"destaque-amarelo\">▲</span>?",
            correta: "6",
            placeholder: "0",
            dica: "Se 3 círculos valem 27, cada ● vale 9. Depois calcula 15 − 9."
        },
        {
            id: 538,
            tipo: "dupla-opcao",
            pergunta: "A igualdade <span class=\"destaque-fundo\">35 + 15 = 60 − 10</span> é <span class=\"destaque-amarelo\">verdadeira</span>?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Verdadeira",
            dica: "35 + 15 = 50 e 60 − 10 também é igual a 50."
        },
        {
            id: 539,
            tipo: "lacuna",
            pergunta: "Na sequência <span class=\"destaque-fundo\">2, 5, 11, 23, 47</span>, a regra é multiplicar o termo anterior por 2 e somar ________.",
            opcoes: ["1", "2", "3", "0"],
            correta: "1",
            dica: "Testa: 2 × 2 + 1 = 5; 5 × 2 + 1 = 11; 11 × 2 + 1 = 23."
        },
        {
            id: 540,
            tipo: "opcoes-texto",
            pergunta: "Numa fila, a <span class=\"destaque-fundo-azul\">Mafalda</span> é a <span class=\"destaque-fundo\">6.ª</span> a contar do início e a <span class=\"destaque-fundo\">6.ª</span> a contar do fim. Quantas pessoas estão na fila?",
            opcoes: ["11 pessoas", "12 pessoas", "10 pessoas", "13 pessoas"],
            correta: "11 pessoas",
            dica: "Há 5 pessoas à frente dela, ela própria (1) e 5 pessoas atrás dela (5 + 1 + 5)."
        }
    ]

};