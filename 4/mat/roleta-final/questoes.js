/* ==========================================================================
   CONFIGURAÇÃO GERAL E BASE DE DADOS VISUAL — ROLETA DAS AE (4.º ANO)
   ========================================================================== */

const CONFIG_JOGO = {
    titulo: "Roleta Matemática: Desafio Final",
    subtituloMenu: "Gira a roleta e torna-te uma Lenda da Matemática!",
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

// 11. Balança de Equilíbrio com Pratos Largos e Tipografia Adaptativa (Zero Sobreposições)
function criarSvgBalanca(ladoEsq, ladoDir) {
    const fsEsq = ladoEsq.length > 12 ? 12 : 14;
    const fsDir = ladoDir.length > 12 ? 12 : 14;

    return svgDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 162" width="400" height="162">
            <rect x="4" y="4" width="392" height="154" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <polygon points="200,72 178,138 222,138" fill="#DB2777"/>
            <rect x="145" y="136" width="110" height="12" rx="6" fill="#831843"/>
            <line x1="82" y1="72" x2="318" y2="72" stroke="#334155" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="200" cy="72" r="7" fill="#FACC15" stroke="#831843" stroke-width="2"/>
            <line x1="82" y1="72" x2="82" y2="96" stroke="#64748B" stroke-width="3"/>
            <line x1="318" y1="72" x2="318" y2="96" stroke="#64748B" stroke-width="3"/>
            <rect x="14" y="96" width="136" height="10" rx="5" fill="#475569"/>
            <rect x="250" y="96" width="136" height="10" rx="5" fill="#475569"/>
            <rect x="16" y="54" width="132" height="38" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.2"/>
            <text x="82" y="77" font-family="Roboto, sans-serif" font-size="${fsEsq}" font-weight="900" fill="#831843" text-anchor="middle">${ladoEsq}</text>
            <rect x="252" y="54" width="132" height="38" rx="10" fill="#FDF2F8" stroke="#DB2777" stroke-width="2.2"/>
            <text x="318" y="77" font-family="Roboto, sans-serif" font-size="${fsDir}" font-weight="900" fill="#831843" text-anchor="middle">${ladoDir}</text>
        </svg>
    `);
}

const BANCO_QUESTOES_AE = {

	   /* ======================================================================
       TEMA 1: NÚMEROS E OPERAÇÕES (40 QUESTÕES — IDs 101 a 140)
       ====================================================================== */
    numeros: [
        {
            id: 101,
            tipo: "opcoes-texto",
            pergunta: "Qual é o número que fica <span class=\"destaque-amarelo\">10 000 unidades acima</span> do representado no <span class=\"destaque-badge\">ábaco</span>?",
            imagemPergunta: criarSvgAbaco(4, 2, 0, 5, 1, 3),
            opcoes: ["430 513", "421 513", "520 513", "410 513"],
            correta: "430 513",
            dica: "O ábaco mostra 420 513. Aumenta 1 unidade na ordem das dezenas de milhar (DM)."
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
            pergunta: "Qual é a <span class=\"destaque-fundo-azul\">diferença</span> entre o valor do <span class=\"destaque-amarelo\">8</span> e do <span class=\"destaque-amarelo\">3</span>?",
            imagemPergunta: criarSvgCartaoCalculo("VALOR POSICIONAL", "8  [ 3 ]  6   4  9  1", "azul"),
            opcoes: ["770 000", "77 000", "500 000", "700 000"],
            correta: "770 000",
            dica: "O 8 vale 800 000 e o 3 vale 30 000. Subtrai os dois valores."
        },
        {
            id: 104,
            tipo: "opcoes-texto",
            pergunta: "Arredonda à <span class=\"destaque-amarelo\">centena de milhar</span> mais próxima o número do ábaco:",
            imagemPergunta: criarSvgAbaco(7, 4, 2, 5, 1, 0),
            opcoes: ["700 000", "800 000", "740 000", "750 000"],
            correta: "700 000",
            dica: "O número é 742 510. Como o algarismo das DM é 4 (menor que 5), arredonda para baixo."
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
            pergunta: "Qual destes números arredondado à <span class=\"destaque-amarelo\">dezena de milhar</span> mais próxima dá <span class=\"destaque-badge\">540 000</span>?",
            opcoes: ["544 980", "545 100", "534 990", "548 000"],
            correta: "544 980",
            dica: "Para ficar em 540 000, o número tem de estar entre 535 000 e 544 999."
        },
        {
            id: 108,
            tipo: "input",
            pergunta: "Qual é o número <span class=\"destaque-amarelo\">100 unidades anterior</span> a <span class=\"destaque-badge\">1 000 000</span>?",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "1 000 000 − 100 = ?", "azul"),
            correta: ["999900", "999 900"],
            placeholder: "0",
            dica: "Tira 1 centena a um milhão."
        },
        {
            id: 109,
            tipo: "opcoes-texto",
            pergunta: "Qual dos seguintes números é <span class=\"destaque-fundo-azul\">múltiplo de 6</span> e <span class=\"destaque-fundo\">maior que 50</span>?",
            opcoes: ["72", "64", "58", "68"],
            correta: "72",
            dica: "Um múltiplo de 6 tem de ser par e divisível por 3 (6 × 12 = ?)."
        },
        {
            id: 110,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números é simultaneamente <span class=\"destaque-fundo-azul\">múltiplo de 3</span> e <span class=\"destaque-fundo\">múltiplo de 5</span>?",
            opcoes: ["75", "65", "50", "81"],
            correta: "75",
            dica: "Termina em 0 ou 5 e a soma dos seus algarismos é múltiplo de 3."
        },
        {
            id: 111,
            tipo: "opcoes-texto",
            pergunta: "Quais são <span class=\"destaque-amarelo\">todos os divisores</span> do número <span class=\"destaque-badge\">18</span>?",
            opcoes: [
                "1, 2, 3, 6, 9 e 18",
                "1, 2, 3, 4, 6 e 18",
                "2, 3, 6 e 9",
                "1, 3, 6, 9 e 18"
            ],
            correta: "1, 2, 3, 6, 9 e 18",
            dica: "Procura os pares de números cujo produto é 18 (1×18, 2×9, 3×6)."
        },
        {
            id: 112,
            tipo: "dupla-opcao",
            pergunta: "A Rita afirma que o número <span class=\"destaque-badge\">15</span> é <span class=\"destaque-fundo-azul\">divisor de 75</span>.\n Ela tem razão?",
            opcoes: ["Tem razão", "Não tem razão"],
            correta: "Tem razão",
            dica: "Calcula 15 × 5 para verificar se dá exatamente 75."
        },
        {
            id: 113,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-badge\">resultado</span> apresentado no cartão:",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "48 × 100 : 10 = ?", "azul"),
            correta: "480",
            placeholder: "0",
            dica: "Multiplicar por 100 e dividir por 10 é o mesmo que multiplicar por 10."
        },
        {
            id: 114,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-badge\">quociente</span> apresentado:",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "35 000 : 100 = ?", "azul"),
            correta: "350",
            placeholder: "0",
            dica: "Dividir por 100 é o mesmo que dividir duas vezes por 10 (retira dois zeros)."
        },
        {
            id: 115,
            tipo: "opcoes-texto",
            pergunta: "Qual é o resultado desta <span class=\"destaque-fundo-azul\">estratégia</span>?",
            imagemPergunta: criarSvgCartaoCalculo("DISTRIBUTIVA", "34 × 25 = (30 × 25) + (4 × 25)", "azul"),
            opcoes: ["850", "750", "825", "950"],
            correta: "850",
            dica: "Faz 30 × 25 = 750 e soma 4 × 25 = 100."
        },
        {
            id: 116,
            tipo: "input",
            pergunta: "Numa <span class=\"destaque-badge\">divisão inteira</span>, o divisor é <span class=\"destaque-fundo\">10</span>, o quociente é <span class=\"destaque-fundo\">25</span> e o resto é <span class=\"destaque-fundo\">4</span>.\n Qual é o <span class=\"destaque-amarelo\">dividendo</span>?",
            imagemPergunta: criarSvgCartaoCalculo("PROVA REAL DA DIVISÃO", "Divisor: 10  |  Quociente: 25  |  Resto: 4", "azul"),
            correta: "254",
            placeholder: "0",
            dica: "Usa a regra: Dividendo = Divisor × Quociente + Resto (10 × 25 + 4)."
        },
        {
            id: 117,
            tipo: "opcoes-texto",
            pergunta: "Se dividires <span class=\"destaque-fundo\">128 berlindes</span> em grupos de <span class=\"destaque-fundo\">12</span>, quantos berlindes <span class=\"destaque-amarelo\">sobram</span>?",
            opcoes: ["8", "4", "6", "10"],
            correta: "8",
            dica: "12 × 10 = 120. Quanto falta de 120 para 128?"
        },
        {
            id: 118,
            tipo: "lacuna",
            pergunta: "A <span class=\"destaque-badge\">terça parte</span> do <span class=\"destaque-badge\">quádruplo</span> de <span class=\"destaque-fundo\">45</span> é ________.",
            opcoes: ["60", "180", "15", "90"],
            correta: "60",
            dica: "Calcula 45 × 4 = 180 e depois divide por 3."
        },
        {
            id: 119,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-badge\">produto</span> de <span class=\"destaque-fundo\">120</span> por <span class=\"destaque-fundo\">15</span>?",
            opcoes: ["1 800", "1 500", "1 600", "2 000"],
            correta: "1 800",
            dica: "Calcula 120 × 10 = 1 200 e soma metade disso (120 × 5 = 600)."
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
            imagemPergunta: criarSvgCartaoCalculo("NUMERAÇÃO ROMANA", "C D X L I X", "azul"),
            opcoes: ["449", "649", "469", "441"],
            correta: "449",
            dica: "CD = 400, XL = 40 e IX = 9."
        },
        {
            id: 122,
            tipo: "opcoes-texto",
            pergunta: "Como se escreve o ano <span class=\"destaque-badge\">1994</span> em <span class=\"destaque-fundo-azul\">numeração romana</span>?",
            opcoes: ["MCMXCIV", "MDCCCCIV", "MCMXLIV", "MMXCIV"],
            correta: "MCMXCIV",
            dica: "M = 1000, CM = 900, XC = 90 e IV = 4."
        },
        {
            id: 123,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-amarelo\">diferença</span> entre o maior e o menor número de 3 algarismos diferentes formados com <span class=\"destaque-fundo\">2, 5 e 0</span>?",
            opcoes: ["315", "300", "320", "495"],
            correta: "315",
            dica: "O maior é 520 e o menor é 205 (o 0 não pode ficar à esquerda). Faz 520 − 205."
        },
        {
            id: 124,
            tipo: "input",
            pergunta: "Num pomar colheram-se <span class=\"destaque-fundo\">125 maçãs</span> e vão guardar-se em caixas de <span class=\"destaque-fundo\">10 maçãs</span>.\n Quantas <span class=\"destaque-fundo-azul\">caixas</span> são precisas para guardar <span class=\"destaque-amarelo\">todas</span> as maçãs?",
            correta: "13",
            placeholder: "0",
            dica: "125 ÷ 10 dá 12 caixas cheias e sobram 5 maçãs. Precisas de mais 1 caixa para essas 5!"
        },
        {
            id: 125,
            tipo: "dupla-opcao",
            pergunta: "O <span class=\"destaque-amarelo\">produto</span> de dois números ímpares é sempre um <span class=\"destaque-amarelo\">número par</span>.\n Esta afirmação é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Falsa",
            dica: "Testa um contraexemplo: 3 × 5 = 15 (que é ímpar)."
        },
        {
            id: 126,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da expressão <span class=\"destaque-fundo\">1 250 − (380 + 270)</span>?",
            opcoes: ["600", "1 140", "650", "500"],
            correta: "600",
            dica: "Calcula primeiro dentro dos parênteses: 380 + 270 = 650."
        },
        {
            id: 127,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-badge\">quarta parte</span> de <span class=\"destaque-fundo\">1 280</span>?",
            opcoes: ["320", "340", "420", "310"],
            correta: "320",
            dica: "Divide 1 200 por 4 (300) e soma 80 ÷ 4 (20)."
        },
        {
            id: 128,
            tipo: "input",
            pergunta: "Um camião transporta <span class=\"destaque-fundo\">24 paletes</span> com <span class=\"destaque-fundo\">50 garrafas</span> cada. Se descarregar <span class=\"destaque-fundo\">350 garrafas</span>, quantas <span class=\"destaque-fundo-azul\">sobram</span>?",
            correta: "850",
            placeholder: "0",
            dica: "Primeiro calcula o total (24 × 50 = 1 200) e depois subtrai 350."
        },
        {
            id: 129,
            tipo: "lacuna",
            pergunta: "Respeitando a <span class=\"destaque-badge\">prioridade das operações</span>, o resultado correto é ________.",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "60 − 4 × (7 + 2) = ?", "azul"),
            opcoes: ["24", "504", "34", "30"],
            correta: "24",
            dica: "Primeiro os parênteses (7 + 2 = 9), depois a multiplicação (4 × 9 = 36), por fim a subtração."
        },
        {
            id: 130,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números tem exatamente <span class=\"destaque-fundo\">840 centenas</span> e <span class=\"destaque-fundo\">5 dezenas</span>?",
            opcoes: ["84 050", "8 450", "840 050", "84 500"],
            correta: "84 050",
            dica: "840 × 100 = 84 000. Soma 5 dezenas (50)."
        },
        {
            id: 131,
            tipo: "opcoes-texto",
            pergunta: "Que número falta ao <span class=\"destaque-fundo-azul\">ábaco</span> para chegar a <span class=\"destaque-amarelo\">1 000 000</span>?",
            imagemPergunta: criarSvgAbaco(8, 5, 0, 0, 0, 0),
            opcoes: ["150 000", "250 000", "105 000", "50 000"],
            correta: "150 000",
            dica: "O ábaco representa 850 000. De 850 mil para 1 milhão faltam 150 mil."
        },
        {
            id: 132,
            tipo: "input",
            pergunta: "Calcula mentalmente o <span class=\"destaque-fundo\">quociente</span> apresentado no cartão.",
            imagemPergunta: criarSvgCartaoCalculo("DIVISÃO POR 1 000", "74 000 : 1 000 = ?", "azul"),
            correta: "74",
            placeholder: "0",
            dica: "Dividir por 1 000 retira três zeros ao número."
        },
        {
            id: 133,
            tipo: "opcoes-texto",
            pergunta: "Qual destes números é <span class=\"destaque-fundo\">múltiplo de 9</span> e também <span class=\"destaque-fundo\">múltiplo de 4</span>?",
            opcoes: ["72", "54", "64", "81"],
            correta: "72",
            dica: "Procura um múltiplo de 9 (soma dos algarismos = 9) que dê divisão exata por 4."
        },
        {
            id: 134,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">maior divisor comum</span> entre <span class=\"destaque-fundo\">18</span> e <span class=\"destaque-fundo\">24</span>?",
            opcoes: ["6", "3", "4", "12"],
            correta: "6",
            dica: "Divisores de 18: 1, 2, 3, 6, 9, 18. Divisores de 24: 1, 2, 3, 4, 6, 8, 12, 24."
        },
        {
            id: 135,
            tipo: "input",
            pergunta: "Num teatro há <span class=\"destaque-fundo\">28 filas</span> com <span class=\"destaque-fundo\">20 lugares</span> cada. Se <span class=\"destaque-fundo\">145 lugares</span> estiverem vazios, quantas pessoas estão na sala?",
            correta: "415",
            placeholder: "0",
            dica: "Lotação total: 28 × 20 = 560. Agora subtrai os 145 lugares vazios."
        },
        {
            id: 136,
            tipo: "opcoes-texto",
            pergunta: "Numa vila há <span class=\"destaque-badge\">3 480</span> habitantes e noutra <span class=\"destaque-badge\">5 890</span>. Qual é a melhor <span class=\"destaque-amarelo\">estimativa</span> do total?",
            opcoes: ["9 400", "8 000", "10 500", "8 900"],
            correta: "9 400",
            dica: "Arredonda à centena mais próxima: 3 500 + 5 900 = ?"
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
            pergunta: "Numa subtração, o aditivo é <span class=\"destaque-fundo\">1 200</span> e a diferença é <span class=\"destaque-fundo\">465</span>.\n Qual é o <span class=\"destaque-amarelo\">subtrativo</span>?",
            opcoes: ["735", "835", "745", "1 665"],
            correta: "735",
            dica: "Para encontrar o subtrativo, calcula: Aditivo − Diferença (1 200 − 465)."
        },
        {
            id: 139,
            tipo: "dupla-opcao",
            pergunta: "Na <span class=\"destaque-fundo\">divisão inteira</span>, o resto pode ser <span class=\"destaque-amarelo\">igual ou maior</span> do que o divisor.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Falso",
            dica: "O resto de uma divisão tem de ser sempre menor do que o divisor."
        },
        {
            id: 140,
            tipo: "input",
            pergunta: "Quantas <span class=\"destaque-amarelo\">centenas</span> existem ao todo no número <span class=\"destaque-badge\">45 200</span>?",
            correta: "452",
            placeholder: "0",
            dica: "Divide 45 200 por 100."
        }
    ],

/* ======================================================================
       TEMA 2: FRAÇÕES E DECIMAIS (40 QUESTÕES — IDs 201 a 240)
       ====================================================================== */
    fracoes: [
        {
            id: 201,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo\">fração</span> da barra <span class=\"destaque-amarelo\">falta pintar</span> para completar a unidade?",
            imagemPergunta: criarSvgBarraFracao(8, 3),
            opcoes: ["5/8", "3/8", "5/3", "3/5"],
            correta: "5/8",
            dica: "Estão pintadas 3 partes num total de 8. Conta apenas as partes em branco."
        },
        {
            id: 202,
            tipo: "opcoes-texto",
            pergunta: "Observa o <span class=\"destaque-fundo\">círculo</span>.\n Que <span class=\"destaque-amarelo\">percentagem</span> está pintada?",
            imagemPergunta: criarSvgCirculoFracao(8, 4),
            opcoes: ["50%", "25%", "40%", "75%"],
            correta: "50%",
            dica: "Estão pintadas 4 de 8 fatias, ou seja, metade (1/2 = 0,5 = 50%)."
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
            pergunta: "A Sofia comeu <span class=\"destaque-badge\">3/10</span> de um bolo e o irmão comeu <span class=\"destaque-badge\">4/10</span>.\n Que fração <span class=\"destaque-amarelo\">sobrou</span>?",
            imagemPergunta: criarSvgBarraFracao(10, 7),
            opcoes: ["3/10", "7/10", "1/10", "7/20"],
            correta: "3/10",
            dica: "Juntos comeram 7/10. Quanto falta de 7/10 para 10/10 (bolo inteiro)?"
        },
        {
            id: 206,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">24 alunos</span>, <span class=\"destaque-fundo\">3/4</span> praticam natação.\n Quantos <span class=\"destaque-amarelo\">NÃO</span> praticam?",
            imagemPergunta: criarSvgCirculoFracao(4, 3),
            opcoes: ["6", "18", "12", "8"],
            correta: "6",
            dica: "Se 3/4 praticam, então 1/4 não pratica. Divide 24 por 4."
        },
        {
            id: 207,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo-azul\">percentagem</span> representa o marcador nesta reta de 0 a 1?",
            imagemPergunta: criarSvgRetaDecimal("0", "1", 10, 7),
            opcoes: ["70%", "7%", "0,7%", "75%"],
            correta: "70%",
            dica: "O marcador está em 0,7 (7 décimas = 70 centésimas = 70%)."
        },
        {
            id: 208,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-fundo-azul\">número decimal</span> falta pintar nesta grelha de 100?",
            imagemPergunta: criarSvgGrelha100(35),
            opcoes: ["0,65", "0,35", "0,75", "6,5"],
            correta: "0,65",
            dica: "Estão pintadas 35 centésimas. Calcula 100 − 35 centésimas."
        },
        {
            id: 209,
            tipo: "lacuna",
            pergunta: "A soma das frações <span class=\"destaque-badge\">9/10 + 1/100</span> corresponde a ________.",
            opcoes: ["0,91", "0,19", "1,0", "0,901"],
            correta: "0,91",
            dica: "9 décimas (0,90) mais 1 centésima (0,01) dá 0,91."
        },
        {
            id: 210,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-amarelo\">ordem crescente</span> correta destes números?",
            opcoes: [
                "4,09 < 4,49 < 4,58 < 4,6",
                "4,6 < 4,09 < 4,49 < 4,58",
                "4,09 < 4,58 < 4,49 < 4,6",
                "4,49 < 4,09 < 4,6 < 4,58"
            ],
            correta: "4,09 < 4,49 < 4,58 < 4,6",
            dica: "Lembra-te que 4,6 é o mesmo que 4,60."
        },
        {
            id: 211,
            tipo: "opcoes-texto",
            pergunta: "Calcula usando <span class=\"destaque-fundo\">compensação</span>:",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "15,8 + 1,9 = ?", "roxo"),
            opcoes: ["17,7", "17,9", "16,7", "17,8"],
            correta: "17,7",
            dica: "Soma 2 em vez de 1,9 (dá 17,8) e depois tira 0,1."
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
            pergunta: "O Tiago diz que <span class=\"destaque-fundo\">0,25</span> é igual a <span class=\"destaque-fundo\">25%</span> e a <span class=\"destaque-fundo\">1/4</span>.\n Ele tem razão?",
            opcoes: ["Tem razão", "Não tem razão"],
            correta: "Tem razão",
            dica: "25 centésimas (0,25) equivalem a um quarto (1/4) e a 25%."
        },
        {
            id: 214,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-fundo-azul\">centésimas</span> existem em <span class=\"destaque-fundo\">3 décimas</span>?",
            imagemPergunta: criarSvgGrelha100(30, "#8B5CF6"),
            opcoes: ["30", "3", "300", "0,3"],
            correta: "30",
            dica: "Cada coluna da grelha é 1 décima e tem 10 centésimas."
        },
        {
            id: 215,
            tipo: "opcoes-texto",
            pergunta: "Que <span class=\"destaque-badge\">fração irredutível</span> corresponde à parte pintada da grelha (<span class=\"destaque-fundo\">25%</span>)?",
            imagemPergunta: criarSvgGrelha100(25),
            opcoes: ["1/4", "1/2", "1/5", "2/5"],
            correta: "1/4",
            dica: "25 cabe 4 vezes dentro de 100 (25/100 = 1/4)."
        },
        {
            id: 216,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">24 × 0,5</span>?",
            opcoes: ["12", "48", "2,4", "120"],
            correta: "12",
            dica: "Multiplicar por 0,5 é exatamente o mesmo que dividir por 2."
        },
        {
            id: 217,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">620 : 1 000</span>?",
            opcoes: ["0,62", "6,2", "0,062", "62"],
            correta: "0,62",
            dica: "Dividir por 1 000 desloca a vírgula três casas para a esquerda."
        },
        {
            id: 218,
            tipo: "opcoes-texto",
            pergunta: "Se cada parte valer <span class=\"destaque-fundo\">10 €</span>, quanto vale a parte <span class=\"destaque-amarelo\">por pintar</span>?",
            imagemPergunta: criarSvgBarraFracao(6, 4, "#A78BFA", "#7C3AED"),
            opcoes: ["20 €", "40 €", "60 €", "30 €"],
            correta: "20 €",
            dica: "Ficam 2 partes por pintar: 2 × 10 € = 20 €."
        },
        {
            id: 219,
            tipo: "lacuna",
            pergunta: "Na leitura de <span class=\"destaque-fundo\">12,485</span>, o algarismo <span class=\"destaque-amarelo\">5</span> representa 5 ________.",
            opcoes: ["milésimas", "centésimas", "décimas", "unidades"],
            correta: "milésimas",
            dica: "1.ª casa: décimas; 2.ª casa: centésimas; 3.ª casa: milésimas."
        },
        {
            id: 220,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-amarelo\">maior</span> destas frações com o mesmo numerador: <span class=\"destaque-fundo\">2/3</span>, <span class=\"destaque-fundo\">2/5</span> ou <span class=\"destaque-fundo\">2/9</span>?",
            opcoes: ["2/3", "2/5", "2/9", "São iguais"],
            correta: "2/3",
            dica: "Com o mesmo numerador, é maior a fração que tem o menor denominador."
        },
        {
            id: 221,
            tipo: "input",
            pergunta: "Quanto falta a <span class=\"destaque-fundo\">0,65</span> para completar <span class=\"destaque-fundo\">1 unidade</span>?",
            imagemPergunta: criarSvgGrelha100(65),
            correta: ["0,35", "0.35"],
            placeholder: "0,00",
            dica: "Conta as quadrículas em branco (100 − 65 centésimas)."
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
            pergunta: "Quanto falta ao <span class=\"destaque-badge\">número assinalado</span> para chegar a <span class=\"destaque-fundo\">3</span>?",
            imagemPergunta: criarSvgRetaDecimal("2", "3", 10, 4, "#6D28D9"),
            opcoes: ["0,6", "0,4", "1,6", "0,5"],
            correta: "0,6",
            dica: "O marcador está no 2,4. De 2,4 para 3 faltam 6 décimas (0,6)."
        },
        {
            id: 224,
            tipo: "opcoes-texto",
            pergunta: "Observa o círculo. Se valer <span class=\"destaque-fundo\">40 pontos</span>, quanto vale a parte pintada?",
            imagemPergunta: criarSvgCirculoFracao(8, 5),
            opcoes: ["25", "15", "20", "30"],
            correta: "25",
            dica: "Cada fatia vale 40 ÷ 8 = 5 pontos. Como há 5 pintadas, 5 × 5 = 25."
        },
        {
            id: 225,
            tipo: "input",
            pergunta: "Numa caixa há <span class=\"destaque-fundo\">30 bombons</span>. O Rui comeu <span class=\"destaque-fundo-azul\">1/3</span>.\n Quantos bombons <span class=\"destaque-amarelo\">sobraram</span>?",
            imagemPergunta: criarSvgCirculoFracao(3, 1),
            correta: "20",
            placeholder: "0",
            dica: "1/3 de 30 são 10 bombons. Se comeu 10, sobraram 30 − 10 = 20."
        },
        {
            id: 226,
            tipo: "dupla-opcao",
            pergunta: "O número <span class=\"destaque-fundo\">3,07</span> é maior do que <span class=\"destaque-fundo\">3,7</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Falso",
            dica: "3,7 é o mesmo que 3,70, que é muito maior do que 3,07."
        },
        {
            id: 227,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-fundo\">dobro</span> de <span class=\"destaque-badge\">2,45</span>?",
            opcoes: ["4,9", "4,85", "4,95", "4,8"],
            correta: "4,9",
            dica: "2 + 2 = 4 e 0,45 + 0,45 = 0,90."
        },
        {
            id: 228,
            tipo: "opcoes-texto",
            pergunta: "Qual é o arredondamento de <span class=\"destaque-badge\">6,8</span> à <span class=\"destaque-amarelo\">unidade</span> mais próxima?",
            imagemPergunta: criarSvgRetaDecimal("6", "7", 10, 8, "#7C3AED"),
            opcoes: ["7", "6", "6,8", "8"],
            correta: "7",
            dica: "O marcador está muito mais perto do 7 do que do 6."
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
        {
            id: 231,
            tipo: "opcoes-texto",
            pergunta: "Observa o círculo.\n Que <span class=\"destaque-badge\">fração irredutível</span> está <span class=\"destaque-amarelo\">por pintar</span>?",
            imagemPergunta: criarSvgCirculoFracao(6, 2),
            opcoes: ["2/3", "1/3", "4/3", "2/6"],
            correta: "2/3",
            dica: "Faltam pintar 4 fatias de 6 (4/6). Simplifica dividindo ambos por 2."
        },
        {
            id: 232,
            tipo: "opcoes-texto",
            pergunta: "Qual é a <span class=\"destaque-badge\">fração decimal</span> que corresponde ao marcador na reta?",
            imagemPergunta: criarSvgRetaDecimal("0", "1", 10, 9),
            opcoes: ["9/10", "1/10", "9/100", "10/9"],
            correta: "9/10",
            dica: "Está na 9.ª marca entre 0 e 1 (nove décimas = 9/10)."
        },
        {
            id: 233,
            tipo: "input",
            pergunta: "Escreve em <span class=\"destaque-badge\">número decimal</span> a parte pintada da grelha de 100.",
            imagemPergunta: criarSvgGrelha100(8),
            correta: ["0,08", "0.08"],
            placeholder: "0,00",
            dica: "São 8 centésimas (8/100 = 0,08)."
        },
        {
            id: 234,
            tipo: "opcoes-texto",
            pergunta: "Qual é o resultado do <span class=\"destaque-badge\">cálculo</span> apresentado no cartão?",
            imagemPergunta: criarSvgCartaoCalculo("CÁLCULO MENTAL", "40 × 0,25 = ?", "roxo"),
            opcoes: ["10", "20", "100", "4"],
            correta: "10",
            dica: "Multiplicar por 0,25 é o mesmo que dividir por 4 (40 ÷ 4 = 10)."
        },
        {
            id: 235,
            tipo: "opcoes-texto",
            pergunta: "A Beatriz gastou <span class=\"destaque-fundo\">2,75 €</span> num caderno e <span class=\"destaque-fundo\">1,25 €</span> numa caneta. Se pagou com <span class=\"destaque-fundo\">10 €</span>, quanto recebeu de <span class=\"destaque-amarelo\">troco</span>?",
            opcoes: ["6 €", "4 €", "5,50 €", "6,50 €"],
            correta: "6 €",
            dica: "Total gasto: 2,75 € + 1,25 € = 4 €. De 4 € para 10 € faltam 6 €."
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
            pergunta: "A <span class=\"destaque-fundo\">décima parte</span> de <span class=\"destaque-fundo\">1 metro</span> é ________.",
            opcoes: ["0,1 m", "0,01 m", "0,001 m", "10 m"],
            correta: "0,1 m",
            dica: "1/10 m = 0,1 m (que corresponde a 1 decímetro)."
        },
        {
            id: 239,
            tipo: "dupla-opcao",
            pergunta: "A fração <span class=\"destaque-fundo\">10/100</span> equivale a <span class=\"destaque-badge\">0,1</span> e a <span class=\"destaque-badge\">10%</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "10 centésimas é o mesmo que 1 décima (0,1) e 10%."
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
       TEMA 3: GEOMETRIA E MEDIDA (40 QUESTÕES — IDs 301 a 340)
       ====================================================================== */
    geometria: [
        {
            id: 301,
            tipo: "input",
            pergunta: "Qual é a <span class=\"destaque-fundo\">área</span> deste <span class=\"destaque-fundo-azul\">quadrado</span>?",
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
            correta: "81",
            unidade: "cm²",
            placeholder: "0",
            dica: "A área do quadrado é lado × lado (9 × 9)."
        },
        {
            id: 302,
            tipo: "input",
            pergunta: "Se o <span class=\"destaque-fundo\">comprimento</span> duplicar, qual será a nova <span class=\"destaque-fundo-azul\">área</span>?",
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
            correta: "80",
            unidade: "m²",
            placeholder: "0",
            dica: "O novo comprimento passa a ser 16 m. Multiplica 16 × 5 (ou duplica a área atual: 40 × 2)."
        },
        {
            id: 303,
            tipo: "opcoes-texto",
            pergunta: "Um <span class=\"destaque-fundo-azul\">quadrado</span> com o mesmo <span class=\"destaque-fundo\">perímetro</span> deste <span class=\"destaque-fundo-azul\">retângulo</span> terá o lado igual a...",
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
            opcoes: ["8 cm", "16 cm", "6 cm", "10 cm"],
            correta: "8 cm",
            dica: "O perímetro do retângulo é 12 + 4 + 12 + 4 = 32 cm. Divide 32 por 4 lados iguais."
        },
        {
            id: 304,
            tipo: "opcoes-texto",
            pergunta: "Um <span class=\"destaque-fundo-azul\">quadrado</span> tem <span class=\"destaque-badge\">25 cm²</span> de <span class=\"destaque-fundo\">área</span>.\n Qual é o seu <span class=\"destaque-amarelo\">perímetro</span>?",
            opcoes: ["20 cm", "5 cm", "25 cm", "10 cm"],
            correta: "20 cm",
            dica: "Se a área é 25 cm², cada lado mede 5 cm (5 × 5). O perímetro é 4 × 5."
        },
        {
            id: 305,
            tipo: "opcoes-texto",
            pergunta: "Faz a <span class=\"destaque-amarelo\">soma</span> em metros.",
            imagemPergunta: criarSvgCartaoCalculo("UNIDADES DE COMPRIMENTO", "2,5 km + 500 m = ? m", "verde"),
            opcoes: ["3 000 m", "2 550 m", "750 m", "3 500 m"],
            correta: "3 000 m",
            dica: "2,5 km = 2 500 m. Soma 2 500 + 500."
        },
        {
            id: 306,
            tipo: "input",
            pergunta: "Uma fita tem <span class=\"destaque-badge\">2 m</span>. Se cortares <span class=\"destaque-badge\">45 cm</span>, quantos <span class=\"destaque-amarelo\">centímetros</span> sobram?",
            correta: "155",
            unidade: "cm",
            placeholder: "0",
            dica: "2 m = 200 cm. Faz 200 − 45."
        },
        {
            id: 307,
            tipo: "opcoes-texto",
            pergunta: "Quanto falta para <span class=\"destaque-fundo\">3 kg</span>?",
            imagemPergunta: criarSvgCartaoCalculo("UNIDADES DE MASSA", "2,5 kg + ? g = 3 kg", "verde"),
            opcoes: ["500 g", "250 g", "50 g", "1 000 g"],
            correta: "500 g",
            dica: "De 2,5 kg para 3 kg falta meio quilograma (0,5 kg = 500 g)."
        },
        {
            id: 308,
            tipo: "opcoes-texto",
            pergunta: "A quantos <span class=\"destaque-fundo-azul\">centilitros (cl)</span> corresponde o sumo do jarro?",
            imagemPergunta: criarSvgCopoMedidor("1,5 litros (1,5 l)", 75),
            opcoes: ["150 cl", "15 cl", "1 500 cl", "50 cl"],
            correta: "150 cl",
            dica: "1 litro = 100 cl. Logo 1,5 l = 150 cl."
        },
        {
            id: 309,
            tipo: "opcoes-texto",
            pergunta: "Um filme começou à hora do relógio e durou <span class=\"destaque-badge\">1h 45min</span>.\n A que horas terminou?",
            imagemPergunta: criarSvgRelogio(4, 45),
            opcoes: ["18:30", "18:15", "17:30", "18:45"],
            correta: "18:30",
            dica: "De 16:45 + 1h = 17:45. Soma 45 minutos: 17:45 + 15min = 18:00, mais 30min = 18:30."
        },
        {
            id: 310,
            tipo: "input",
            pergunta: "Quantos <span class=\"destaque-fundo-azul\">minutos</span> faltam do relógio para as <span class=\"destaque-fundo\">04:00</span>?",
            imagemPergunta: criarSvgRelogio(2, 20),
            correta: "100",
            unidade: "min",
            placeholder: "0",
            dica: "De 2:20 até 3:00 faltam 40 min. De 3:00 até 4:00 faltam 60 min (40 + 60 = 100)."
        },
        {
            id: 311,
            tipo: "opcoes-texto",
            pergunta: "Uma rotação de <span class=\"destaque-badge\">90°</span> corresponde a que fração de uma volta completa?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <rect x="95" y="102" width="24" height="24" fill="#A7F3D0" stroke="#047857" stroke-width="2"/>
                    <polyline points="95,32 95,126 205,126" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="95" cy="126" r="4.5" fill="#064E3B"/>
                    <text x="148" y="92" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#064E3B">90°</text>
                </svg>
            `),
            opcoes: ["Um quarto de volta", "Meia volta", "Uma volta inteira", "Três quartos de volta"],
            correta: "Um quarto de volta",
            dica: "Uma volta completa tem 360°. 360° ÷ 4 = 90°."
        },
        {
            id: 312,
            tipo: "opcoes-texto",
            pergunta: "Como se classifica um ângulo <span class=\"destaque-badge\">menor do que o reto</span>?",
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
            dica: "Um ângulo agudo mede mais de 0° e menos de 90°."
        },
        {
            id: 313,
            tipo: "opcoes-texto",
            pergunta: "Se cada lado medir <span class=\"destaque-badge\">5 cm</span>, qual é o <span class=\"destaque-fundo\">perímetro</span> deste polígono?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="150,24 202,54 202,112 150,142 98,112 98,54" fill="#D1FAE5" stroke="#059669" stroke-width="3.5" stroke-linejoin="round"/>
                </svg>
            `),
            opcoes: ["30 cm", "25 cm", "35 cm", "20 cm"],
            correta: "30 cm",
            dica: "O hexágono tem 6 lados iguais. Multiplica 6 × 5 cm."
        },
        {
            id: 314,
            tipo: "opcoes-texto",
            pergunta: "Qual é a soma de <span class=\"destaque-badge\">faces + vértices</span> deste cubo?",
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
            opcoes: ["14", "12", "18", "16"],
            correta: "14",
            dica: "O cubo tem 6 faces e 8 vértices (6 + 8 = 14)."
        },
        {
            id: 315,
            tipo: "opcoes-texto",
            pergunta: "Quantas <span class=\"destaque-badge\">arestas</span> tem esta <span class=\"destaque-fundo-azul\">pirâmide quadrangular</span>?",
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
            opcoes: ["8", "5", "6", "10"],
            correta: "8",
            dica: "4 arestas na base quadrada mais 4 arestas que sobem para o vértice do topo."
        },
        {
            id: 316,
            tipo: "dupla-opcao",
            pergunta: "Uma <span class=\"destaque-fundo-azul\">esfera</span> e um <span class=\"destaque-badge\">cilindro</span> são ambos <span class=\"destaque-amarelo\">não poliedros</span>.\n Esta afirmação é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Verdadeira",
            dica: "Ambos têm superfícies curvas, pelo que não são poliedros."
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
            pergunta: "Quanto mede o <span class=\"destaque-fundo-azul\">diâmetro</span> desta circunferência?",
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
            dica: "O diâmetro é o dobro do raio (2 × 6 cm = 12 cm)."
        },
        {
            id: 319,
            tipo: "input",
            pergunta: "Um terreno <span class=\"destaque-badge\">triangular equilátero</span> tem <span class=\"destaque-fundo\">60 m</span> de perímetro.\n Quanto mede <span class=\"destaque-amarelo\">cada lado</span>?",
            correta: "20",
            unidade: "m",
            placeholder: "0",
            dica: "Num triângulo equilátero os 3 lados são iguais: 60 ÷ 3."
        },
        {
            id: 320,
            tipo: "opcoes-texto",
            pergunta: "Quantos <span class=\"destaque-badge\">centímetros</span> cabem em <span class=\"destaque-fundo\">2,5 metros</span>?",
            opcoes: ["250 cm", "25 cm", "2 500 cm", "205 cm"],
            correta: "250 cm",
            dica: "1 metro = 100 cm. Multiplica 2,5 × 100."
        },
        {
            id: 321,
            tipo: "opcoes-texto",
            pergunta: "A Maria comprou <span class=\"destaque-fundo\">2 latas de 33 cl</span> de sumo.\n Quanto comprou no total?",
            opcoes: ["66 cl", "330 ml", "660 cl", "1 litro"],
            correta: "66 cl",
            dica: "33 cl + 33 cl = 66 cl (ou 660 ml)."
        },
        {
            id: 322,
            tipo: "lacuna",
            pergunta: "Um <span class=\"destaque-badge\">ano bissexto</span> tem ________ dias.",
            opcoes: ["366", "365", "360", "364"],
            correta: "366",
            dica: "Nos anos bissextos, o mês de fevereiro tem 29 dias."
        },
        {
            id: 323,
            tipo: "opcoes-texto",
            pergunta: "Se estamos no ano <span class=\"destaque-fundo\">2026</span>, em que <span class=\"destaque-badge\">século</span> vivemos?",
            opcoes: ["Século XXI", "Século XX", "Século XIX", "Século XXII"],
            correta: "Século XXI",
            dica: "O século XXI começou em 2001 e vai até 2100."
        },
        {
            id: 324,
            tipo: "input",
            pergunta: "Uma sala retangular tem <span class=\"destaque-badge\">10 m</span> de comprimento e <span class=\"destaque-badge\">6 m</span> de largura.\n Qual é o seu <span class=\"destaque-amarelo\">perímetro</span>?",
            correta: "32",
            unidade: "m",
            placeholder: "0",
            dica: "Soma os 4 lados: 10 + 6 + 10 + 6."
        },
        {
            id: 325,
            tipo: "opcoes-texto",
            pergunta: "Qual é a diferença entre a planificação de um <span class=\"destaque-badge\">prisma</span> e de uma <span class=\"destaque-fundo-azul\">pirâmide</span>?",
            opcoes: [
                "O prisma tem 2 bases; a pirâmide tem 1",
                "A pirâmide tem 2 bases; o prisma tem 1",
                "O prisma tem faces laterais triangulares",
                "Nenhuma, têm as mesmas faces"
            ],
            correta: "O prisma tem 2 bases; a pirâmide tem 1",
            dica: "Os prismas têm 2 bases paralelas e faces laterais retangulares."
        },
        {
            id: 326,
            tipo: "opcoes-texto",
            pergunta: "Além dos 4 eixos de simetria, o quadrado tem <span class=\"destaque-badge\">simetria de rotação</span> de...",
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
            opcoes: ["90° e 180°", "Apenas 45°", "Apenas 60°", "Não tem"],
            correta: "90° e 180°",
            dica: "Ao rodar um quarto de volta (90°) ou meia volta (180°), o quadrado fica igual."
        },
        {
            id: 327,
            tipo: "opcoes-texto",
            pergunta: "Com <span class=\"destaque-fundo\">2 litros</span> de água, quantas garrafas de <span class=\"destaque-fundo\">50 cl</span> se enchem?",
            imagemPergunta: criarSvgCopoMedidor("2,0 litros (200 cl)", 95),
            opcoes: ["4 garrafas", "2 garrafas", "8 garrafas", "5 garrafas"],
            correta: "4 garrafas",
            dica: "50 cl é meio litro. Em 2 litros cabem 4 meios litros."
        },
        {
            id: 328,
            tipo: "dupla-opcao",
            pergunta: "Todo o <span class=\"destaque-badge\">quadrado</span> é também um <span class=\"destaque-badge\">losango</span> (pois tem 4 lados iguais).\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Um losango tem 4 lados iguais. O quadrado é um losango com 4 ângulos retos."
        },
        {
            id: 329,
            tipo: "input",
            pergunta: "Se um retângulo tem <span class=\"destaque-badge\">30 cm</span> de <span class=\"destaque-fundo\">perímetro</span> e comprimento de <span class=\"destaque-badge\">10 cm</span>, qual é a sua <span class=\"destaque-amarelo\">área</span>?",
            correta: "50",
            unidade: "cm²",
            placeholder: "0",
            dica: "A largura é 5 cm (10+10+5+5 = 30). Agora faz área = 10 × 5."
        },
        {
            id: 330,
            tipo: "opcoes-texto",
            pergunta: "Para medir a <span class=\"destaque-badge\">área</span> da sala de aula, qual é a unidade mais adequada?",
            opcoes: ["m²", "cm²", "km", "ml"],
            correta: "m²",
            dica: "O metro quadrado (m²) é a unidade ideal para superfícies grandes como salas ou campos."
        },
        {
            id: 331,
            tipo: "opcoes-texto",
            pergunta: "Que horas serão <span class=\"destaque-badge\">2h 30min</span> <span class=\"destaque-texto-verde\">depois</span> das marcadas no relógio?",
            imagemPergunta: criarSvgRelogio(9, 15),
            opcoes: ["11:45", "11:30", "10:45", "12:15"],
            correta: "11:45",
            dica: "O relógio marca 09:15. Soma 2 horas (11:15) e depois 30 minutos (11:45)."
        },
        {
            id: 332,
            tipo: "opcoes-texto",
            pergunta: "Quantos graus faltam a <span class=\"destaque-badge\">130°</span> para formar um <span class=\"destaque-fundo-azul\">ângulo raso</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <path d="M 176 124 A 32 32 0 0 0 120 104" fill="none" stroke="#047857" stroke-width="2.5"/>
                    <polyline points="84,66 144,124 228,124" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="144" cy="124" r="4.5" fill="#064E3B"/>
                </svg>
            `),
            opcoes: ["50°", "40°", "60°", "30°"],
            correta: "50°",
            dica: "Calcula 180° − 130° = 50°."
        },
        {
            id: 333,
            tipo: "input",
            pergunta: "Um campo retangular tem <span class=\"destaque-badge\">200 m²</span> de área e <span class=\"destaque-badge\">20 m</span> de comprimento.\n Qual é a <span class=\"destaque-amarelo\">largura</span>?",
            correta: "10",
            unidade: "m",
            placeholder: "0",
            dica: "Divide a área pelo comprimento: 200 ÷ 20."
        },
        {
            id: 334,
            tipo: "opcoes-texto",
            pergunta: "Uma régua tem <span class=\"destaque-badge\">30 cm</span>.\n Quantos <span class=\"destaque-fundo-azul\">milímetros (mm)</span> mede no total?",
            opcoes: ["300 mm", "3 000 mm", "3 mm", "30 mm"],
            correta: "300 mm",
            dica: "Cada centímetro tem 10 milímetros (30 × 10)."
        },
        {
            id: 335,
            tipo: "opcoes-texto",
            pergunta: "Se cada lado medir <span class=\"destaque-fundo\">6 cm</span>, qual é o perímetro deste <span class=\"destaque-fundo-azul\">pentágono</span>?",
            imagemPergunta: svgDataUri(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 166" width="300" height="166">
                    <rect x="4" y="4" width="292" height="158" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
                    <polygon points="150,24 208,66 186,134 114,134 92,66" fill="#D1FAE5" stroke="#059669" stroke-width="3.5" stroke-linejoin="round"/>
                </svg>
            `),
            opcoes: ["30 cm", "24 cm", "36 cm", "25 cm"],
            correta: "30 cm",
            dica: "O pentágono tem 5 lados iguais: 5 × 6 cm."
        },
        {
            id: 336,
            tipo: "input",
            pergunta: "Quantos <span class=\"destaque-fundo-azul\">mililitros</span> faltam para completar <span class=\"destaque-fundo\">1 litro</span>?",
            imagemPergunta: criarSvgCopoMedidor("0,75 litros (750 ml)", 75),
            correta: "250",
            unidade: "ml",
            placeholder: "0",
            dica: "1 litro = 1 000 ml. Subtrai 750 ml a 1 000 ml."
        },
        {
            id: 337,
            tipo: "opcoes-texto",
            pergunta: "Qual é o total de <span class=\"destaque-badge\">arestas</span> de um <span class=\"destaque-fundo-azul\">paralelepípedo retângulo</span>?",
            opcoes: ["12 arestas", "8 arestas", "6 arestas", "10 arestas"],
            correta: "12 arestas",
            dica: "Tem 4 arestas em cima, 4 em baixo e 4 nos lados verticais."
        },
        {
            id: 338,
            tipo: "lacuna",
            pergunta: "Para a visita de estudo há <span class=\"destaque-badge\">100 €</span> de receita e <span class=\"destaque-badge\">120 €</span> de despesas.\n O <span class=\"destaque-amarelo\">saldo</span> é ________.",
            opcoes: ["insuficiente (faltam 20 €)", "positivo (+20 €)", "nulo (0 €)", "suficiente (+100 €)"],
            correta: "insuficiente (faltam 20 €)",
            dica: "Como as despesas são maiores do que a receita, faltam 20 €."
        },
        {
            id: 339,
            tipo: "dupla-opcao",
            pergunta: "Uma <span class=\"destaque-badge\">circunferência</span> é a linha curva que contorna o <span class=\"destaque-amarelo\">círculo</span>.\n Esta afirmação é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falsa"],
            correta: "Verdadeira",
            dica: "O círculo inclui o interior e a fronteira; a circunferência é apenas a linha de contorno."
        },
        {
            id: 340,
            tipo: "input",
            pergunta: "Um treino começou às <span class=\"destaque-fundo\">10:40</span> e durou <span class=\"destaque-fundo\">35 minutos</span>.\n A que minutos da hora terminou? <span class=\"destaque-fundo-azul\">11:__</span>",
            correta: "15",
            unidade: "min",
            placeholder: "00",
            dica: "De 10:40 às 11:00 passam 20 minutos. Ainda sobram 15 minutos."
        }
    ],

/* ======================================================================
       TEMA 4: DADOS E PROBABILIDADES (40 QUESTÕES — IDs 401 a 440)
       ====================================================================== */
    dados: [
        {
            id: 401,
            tipo: "opcoes-texto",
            pergunta: "No gráfico, quantos votos faltam à <span class=\"destaque-fundo-azul\">Pera</span> para igualar a <span class=\"destaque-badge\">moda</span>?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Maçã", valor: 7 },
                { label: "Banana", valor: 11 },
                { label: "Pera", valor: 5 },
                { label: "Uva", valor: 6 }
            ]),
            opcoes: ["6 votos", "5 votos", "4 votos", "7 votos"],
            correta: "6 votos",
            dica: "A moda é a Banana (11 votos). Subtrai os votos da Pera (5) a 11."
        },
        {
            id: 402,
            tipo: "input",
            pergunta: "Num inquérito (Maçã: <span class=\"destaque-fundo\">7</span>, Banana: <span class=\"destaque-fundo\">11</span>, Pera: <span class=\"destaque-fundo\">5</span>, Uva: <span class=\"destaque-fundo\">6</span>), quantos <span class=\"destaque-fundo-azul\">alunos</span> responderam no total?",
            correta: "29",
            placeholder: "0",
            dica: "Soma as quatro frequências absolutas: 7 + 11 + 5 + 6."
        },
        {
            id: 403,
            tipo: "opcoes-texto",
            pergunta: "Num inquérito votaram <span class=\"destaque-fundo\">30 alunos</span>. Se <span class=\"destaque-fundo-azul\">1/3</span> escolheu Banana, quantos alunos <span class=\"destaque-amarelo\">não</span> escolheram Banana?",
            opcoes: ["20 alunos", "10 alunos", "15 alunos", "25 alunos"],
            correta: "20 alunos",
            dica: "1/3 de 30 são 10 alunos. Subtrai 10 a 30."
        },
        {
            id: 404,
            tipo: "opcoes-texto",
            pergunta: "Num <span class=\"destaque-badge\">pictograma</span>, cada símbolo vale <span class=\"destaque-fundo\">4 livros</span>.\n Se a Ana tem <span class=\"destaque-fundo\">5 símbolos</span> e meio, quantos livros leu?",
            opcoes: ["22 livros", "20 livros", "24 livros", "18 livros"],
            correta: "22 livros",
            dica: "5 símbolos valem 20 livros (5 × 4) e meio símbolo vale 2 livros."
        },
        {
            id: 405,
            tipo: "input",
            pergunta: "Num pictograma cada estrela vale <span class=\"destaque-fundo\">5 pontos</span>. Quantas <span class=\"destaque-fundo-azul\">estrelas</span> representam <span class=\"destaque-fundo\">35 pontos</span>?",
            correta: "7",
            placeholder: "0",
            dica: "Divide 35 pontos por 5."
        },
        {
            id: 406,
            tipo: "opcoes-texto",
            pergunta: "Num saco há <span class=\"destaque-fundo\">9 bolas vermelhas</span> e <span class=\"destaque-fundo\">1 bola azul</span>. Tirar uma <span class=\"destaque-fundo-azul\">bola azul</span> sem olhar é um acontecimento...",
            opcoes: ["Improvável", "Impossível", "Igualmente provável", "Certo"],
            correta: "Improvável",
            dica: "É possível sair azul, mas há muito pouca hipótese (1 em 10)."
        },
        {
            id: 407,
            tipo: "opcoes-texto",
            pergunta: "Num saco há <span class=\"destaque-fundo-azul\">10 rebuçados de morango</span> e <span class=\"destaque-fundo\">1 de limão</span>.\n Tirar um de morango é um acontecimento...",
            opcoes: ["Provável", "Certo", "Improvável", "Impossível"],
            correta: "Provável",
            dica: "Não é certo porque existe 1 de limão, mas é quase de certeza (muito provável)."
        },
        {
            id: 408,
            tipo: "opcoes-texto",
            pergunta: "Nesta <span class=\"destaque-fundo-azul\">roleta</span>, qual é a <span class=\"destaque-amarelo\">probabilidade</span> de sair <span class=\"destaque-badge\">laranja</span>?",
            imagemPergunta: criarSvgRoletaProb(["#EA580C", "#EA580C", "#2563EB", "#EA580C"]),
            opcoes: ["75% (3/4)", "25% (1/4)", "50% (1/2)", "100%"],
            correta: "75% (3/4)",
            dica: "Há 3 setores laranja num total de 4 (3/4 = 0,75 = 75%)."
        },
        {
            id: 409,
            tipo: "opcoes-texto",
            pergunta: "Ao lançar uma moeda equilibrada, sair <span class=\"destaque-fundo\">Cara</span> ou sair <span class=\"destaque-fundo\">Coroa</span> são acontecimentos...",
            opcoes: ["Igualmente prováveis", "Impossíveis", "Certos", "Improváveis"],
            correta: "Igualmente prováveis",
            dica: "Ambas as faces têm a mesma hipótese de sair (1 em 2 = 50%)."
        },
        {
            id: 410,
            tipo: "opcoes-texto",
            pergunta: "No lançamento de um <span class=\"destaque-fundo-azul\">dado</span> de 1 a 6, qual destes acontecimentos é <span class=\"destaque-amarelo\">certo</span>?",
            opcoes: ["Sair um número menor que 7", "Sair um número par", "Sair o número 6", "Sair um número maior que 1"],
            correta: "Sair um número menor que 7",
            dica: "Todas as faces do dado (1, 2, 3, 4, 5 e 6) são menores do que 7."
        },
        {
            id: 411,
            tipo: "opcoes-texto",
            pergunta: "As idades de 5 amigos são: <span class=\"destaque-fundo\">9, 10, 9, 11 e 9 anos</span>.\n Qual é a <span class=\"destaque-badge\">diferença</span> entre o mais velho e a <span class=\"destaque-amarelo\">moda</span>?",
            opcoes: ["2 anos", "1 ano", "9 anos", "11 anos"],
            correta: "2 anos",
            dica: "O mais velho tem 11 anos e a moda é 9 anos (11 − 9 = 2)."
        },
        {
            id: 412,
            tipo: "opcoes-texto",
            pergunta: "Num conjunto de dados, o <span class=\"destaque-fundo\">máximo é 28</span> e o <span class=\"destaque-fundo\">mínimo é 12</span>.\n Qual é a <span class=\"destaque-badge\">amplitude</span>?",
            opcoes: ["16", "40", "14", "20"],
            correta: "16",
            dica: "A amplitude é a diferença entre o máximo e o mínimo (28 − 12)."
        },
        {
            id: 413,
            tipo: "input",
            pergunta: "Observa as pontuações do Pedro:\n <span class=\"destaque-fundo\">14, 18, 12 e 20</span>.\n Qual é a <span class=\"destaque-badge\">amplitude</span>?",
            correta: "8",
            placeholder: "0",
            dica: "Subtrai a pontuação mais baixa (12) à mais alta (20)."
        },
        {
            id: 414,
            tipo: "dupla-opcao",
            pergunta: "Numa <span class=\"destaque-badge\">tabela de frequências</span>, um <span class=\"destaque-amarelo\">valor atípico</span> é um dado muito afastado de todos os outros.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Por exemplo, se todos os alunos têm entre 9 e 10 anos e um tem 45 anos, 45 é um valor atípico."
        },
        {
            id: 415,
            tipo: "opcoes-texto",
            pergunta: "Quantos alunos responderam a este <span class=\"destaque-fundo-azul\">gráfico de pontos</span> no total?",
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
            opcoes: ["14 alunos", "12 alunos", "15 alunos", "10 alunos"],
            correta: "14 alunos",
            dica: "Soma os pontos de todas as colunas: 3 + 5 + 4 + 2."
        },
        {
            id: 416,
            tipo: "opcoes-texto",
            pergunta: "Neste gráfico de animais, quantos alunos têm <span class=\"destaque-amarelo\">pelo menos 2 animais</span>?",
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
            dica: "'Pelo menos 2' significa 2 ou mais (4 + 2 = 6)."
        },
        {
            id: 417,
            tipo: "opcoes-texto",
            pergunta: "Nesta <span class=\"destaque-fundo-azul\">roleta</span>, qual é a <span class=\"destaque-badge\">probabilidade</span> de <span class=\"destaque-amarelo\">NÃO</span> sair Azul?",
            imagemPergunta: criarSvgRoletaProb(["#2563EB", "#10B981", "#F59E0B", "#EF4444"]),
            opcoes: ["3/4 (75%)", "1/4 (25%)", "1/2 (50%)", "4/4 (100%)"],
            correta: "3/4 (75%)",
            dica: "Existem 3 cores que não são azul num total de 4 partes iguais."
        },
        {
            id: 418,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">20 alunos</span>, <span class=\"destaque-fundo\">5 alunos</span> preferem natação.\n Como se escreve isso em <span class=\"destaque-badge\">percentagem</span>?",
            opcoes: ["25%", "50%", "20%", "5%"],
            correta: "25%",
            dica: "5 em 20 equivale a 1/4 (um quarto = 25%)."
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
            pergunta: "Nesta <span class=\"destaque-fundo-azul\">roleta</span>, sair verde ou laranja são acontecimentos...",
            imagemPergunta: criarSvgRoletaProb(["#10B981", "#EA580C", "#10B981", "#EA580C", "#10B981", "#EA580C"]),
            opcoes: ["Igualmente prováveis", "Impossíveis", "Certos", "Incomparáveis"],
            correta: "Igualmente prováveis",
            dica: "Há exatamente 3 setores verdes e 3 setores laranja."
        },
        {
            id: 421,
            tipo: "input",
            pergunta: "Numa tabela de contagem, cada grupo fechado vale <span class=\"destaque-fundo\">5</span>.\n Quanto valem <span class=\"destaque-fundo-azul\">4 grupos</span> desses mais <span class=\"destaque-fundo\">3 traços</span>?",
            correta: "23",
            placeholder: "0",
            dica: "Calcula 4 × 5 + 3."
        },
        {
            id: 422,
            tipo: "opcoes-texto",
            pergunta: "Ao lançar um <span class=\"destaque-fundo-azul\">dado de 1 a 6</span>, qual destes acontecimentos é <span class=\"destaque-amarelo\">menos provável</span>?",
            opcoes: ["Sair o número 6", "Sair um número par", "Sair um número maior que 2", "Sair um número menor que 5"],
            correta: "Sair o número 6",
            dica: "Sair o 6 tem apenas 1 hipótese em 6; todos os outros têm 3 ou 4 hipóteses."
        },
        {
            id: 423,
            tipo: "opcoes-texto",
            pergunta: "Observa as temperaturas máximas.\n Qual é a <span class=\"destaque-badge\">amplitude térmica</span> da semana?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Seg", valor: 18 },
                { label: "Ter", valor: 24 },
                { label: "Qua", valor: 15 },
                { label: "Qui", valor: 21 }
            ], "#F97316"),
            opcoes: ["9 °C", "39 °C", "11 °C", "8 °C"],
            correta: "9 °C",
            dica: "Subtrai a temperatura mais baixa (15 °C) à mais alta (24 °C)."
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
            pergunta: "Numa caixa há <span class=\"destaque-fundo\">12 lápis</span>: 6 azuis, 4 vermelhos e 2 verdes.\n Que <span class=\"destaque-badge\">fração irredutível</span> são <span class=\"destaque-amarelo\">vermelhos</span>?",
            opcoes: ["1/3", "1/2", "1/4", "2/3"],
            correta: "1/3",
            dica: "4 em 12 simplifica-se dividindo numerador e denominador por 4 (4/12 = 1/3)."
        },
        {
            id: 426,
            tipo: "opcoes-texto",
            pergunta: "Se <span class=\"destaque-fundo\">1/4</span> de uma escola de <span class=\"destaque-fundo\">100 alunos</span> gosta de música, quantos <span class=\"destaque-amarelo\">NÃO</span> escolheram música?",
            opcoes: ["75 alunos", "25 alunos", "50 alunos", "40 alunos"],
            correta: "75 alunos",
            dica: "1/4 = 25%. Faltam 3/4 = 75% (75 alunos)."
        },
        {
            id: 427,
            tipo: "input",
            pergunta: "No gráfico, quantos alunos escolheram <span class=\"destaque-fundo-azul\">Futebol ou Ténis</span>?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Futebol", valor: 12 },
                { label: "Basquetebol", valor: 8 },
                { label: "Ténis", valor: 5 }
            ]),
            correta: "17",
            placeholder: "0",
            dica: "Soma a barra de Futebol (12) com a barra de Ténis (5)."
        },
        {
            id: 428,
            tipo: "opcoes-texto",
            pergunta: "Para saber os jogos preferidos das <span class=\"destaque-fundo\">famílias da turma</span>, que método é mais justo?",
            opcoes: [
                "Inquirir todas as famílias",
                "Perguntar só aos irmãos",
                "Perguntar só aos avós",
                "Escolher apenas os 2 melhores amigos"
            ],
            correta: "Inquirir todas as famílias",
            dica: "Uma boa recolha de dados deve incluir quem faz parte do estudo, sem excluir grupos."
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
            pergunta: "Para comparar as preferências de <span class=\"destaque-badge\">rapazes e raparigas</span> no mesmo gráfico, que tipo é ideal?",
            opcoes: ["Gráfico de barras duplos", "Pictograma simples", "Diagrama de Venn", "Tabela de tabuadas"],
            correta: "Gráfico de barras duplos",
            dica: "As barras justapostas (duplas) permitem comparar dois grupos lado a lado."
        },
        {
            id: 431,
            tipo: "opcoes-texto",
            pergunta: "Neste gráfico, quem leu <span class=\"destaque-amarelo\">o dobro</span> dos livros do Rui?",
            imagemPergunta: criarSvgGraficoBarras([
                { label: "Rui", valor: 4 },
                { label: "Inês", valor: 8 },
                { label: "Tiago", valor: 6 },
                { label: "Clara", valor: 10 }
            ], "#EA580C"),
            opcoes: ["Inês", "Clara", "Tiago", "Rui"],
            correta: "Inês",
            dica: "O Rui leu 4 livros. O dobro de 4 é 8 (Inês)."
        },
        {
            id: 432,
            tipo: "input",
            pergunta: "Quantos livros leram os quatro alunos <span class=\"destaque-amarelo\">ao todo</span>?",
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
            pergunta: "Qual é a <span class=\"destaque-badge\">probabilidade</span> de sair <span class=\"destaque-amarelo\">Laranja</span> nesta roleta?",
            imagemPergunta: criarSvgRoletaProb(["#2563EB", "#10B981", "#F59E0B", "#2563EB", "#10B981"]),
            opcoes: ["1/5 (20%)", "2/5 (40%)", "1/3", "3/5 (60%)"],
            correta: "1/5 (20%)",
            dica: "Existe apenas 1 setor laranja num total de 5 setores iguais."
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
            pergunta: "Numa tabela de frequências, <span class=\"destaque-fundo\">14 alunos</span> preferem verão, <span class=\"destaque-fundo\">9</span> primavera, <span class=\"destaque-fundo\">4</span> outono e <span class=\"destaque-fundo\">3</span> inverno.\n Qual é a <span class=\"destaque-badge\">amplitude</span> destes dados?",
            correta: "11",
            placeholder: "0",
            dica: "Subtrai a frequência menor (3) à frequência maior (14)."
        },
        {
            id: 436,
            tipo: "opcoes-texto",
            pergunta: "Numa turma de <span class=\"destaque-fundo\">20 alunos</span>, <span class=\"destaque-fundo\">75%</span> praticam um desporto.\n Quantos alunos <span class=\"destaque-amarelo\">não</span> praticam?",
            opcoes: ["5 alunos", "15 alunos", "10 alunos", "0 alunos"],
            correta: "5 alunos",
            dica: "Faltam 25% (1/4). Divide 20 por 4."
        },
        {
            id: 437,
            tipo: "lacuna",
            pergunta: "Num conjunto de dados, o valor que ocorre com <span class=\"destaque-amarelo\">maior frequência absoluta</span> chama-se ________.",
            opcoes: ["moda", "amplitude", "mínimo", "extremo"],
            correta: "moda",
            dica: "É o valor que aparece mais vezes."
        },
        {
            id: 438,
            tipo: "dupla-opcao",
            pergunta: "Ao lançar um dado de 1 a 6, sair <span class=\"destaque-badge\">número par</span> ou sair <span class=\"destaque-badge\">número ímpar</span> são acontecimentos <span class=\"destaque-amarelo\">igualmente prováveis</span>.\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Verdadeiro",
            dica: "Há 3 números pares (2, 4, 6) e 3 números ímpares (1, 3, 5)."
        },
        {
            id: 439,
            tipo: "opcoes-texto",
            pergunta: "Num pictograma, cada ícone de bicicleta vale <span class=\"destaque-fundo\">6 alunos</span>.\n Se houver <span class=\"destaque-fundo\">4 ícones e meio</span>, quantos alunos vêm de bicicleta?",
            opcoes: ["27 alunos", "24 alunos", "30 alunos", "25 alunos"],
            correta: "27 alunos",
            dica: "4 × 6 = 24 alunos, mais metade de 6 (3 alunos) = 27."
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
       TEMA 5: ÁLGEBRA E RACIOCÍNIO (40 QUESTÕES — IDs 501 a 540)
       ====================================================================== */
    algebra: [
        {
            id: 501,
            tipo: "input",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">8.º termo</span> desta <span class=\"destaque-badge\">sequência numérica</span>?",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA CRESCENTE", "4 ,   9 ,   14 ,   19 ,   24 ,   ...", "rosa"),
            correta: "39",
            placeholder: "0",
            dica: "Aumenta de 5 em 5. O 5.º é 24; soma mais 3 saltos de 5 (24 + 15)."
        },
        {
            id: 502,
            tipo: "opcoes-texto",
            pergunta: "Qual é a diferença entre o <span class=\"destaque-amarelo\">6.º termo</span> e o <span class=\"destaque-amarelo\">4.º termo</span> de <span class=\"destaque-fundo\">3, 6, 12, 24, ...</span>?",
            opcoes: ["72", "48", "96", "36"],
            correta: "72",
            dica: "O 4.º é 24, o 5.º é 48 e o 6.º é 96. Faz 96 − 24."
        },
        {
            id: 503,
            tipo: "input",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">6.º termo</span> desta <span class=\"destaque-badge\">sequência decrescente</span>?",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DECRESCENTE", "100 ,   88 ,   76 ,   64 ,   ...", "rosa"),
            correta: "40",
            placeholder: "0",
            dica: "Diminui 12 de cada vez: 64 − 12 = 52 (5.º termo) e 52 − 12 = 40 (6.º termo)."
        },
        {
            id: 504,
            tipo: "opcoes-texto",
            pergunta: "Nesta <span class=\"destaque-badge\">sequência</span>, quantos quadrados terá a <span class=\"destaque-fundo-azul\">Figura 10</span>?",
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
                    <!-- Fig 10: ? -->
                    <rect x="316" y="46" width="52" height="56" rx="12" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5" stroke-dasharray="5 3"/>
                    <text x="342" y="82" font-family="Roboto, sans-serif" font-size="26" font-weight="900" fill="#DB2777" text-anchor="middle">?</text>
                    <text x="342" y="128" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#831843" text-anchor="middle">Fig. 10</text>
                </svg>
            `),
            opcoes: ["20 quadrados", "12 quadrados", "18 quadrados", "22 quadrados"],
            correta: "20 quadrados",
            dica: "Cada figura tem sempre o dobro da sua ordem (10 × 2 = 20)."
        },
        {
            id: 505,
            tipo: "opcoes-texto",
            pergunta: "Neste <span class=\"destaque-badge\">padrão de 4 formas</span>, qual será a <span class=\"destaque-amarelo\">22.ª figura</span>?",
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
            dica: "O bloco repete-se de 4 em 4: 20.ª é Losango, 21.ª é Triângulo e 22.ª é Círculo."
        },
        {
            id: 506,
            tipo: "input",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">valor de □</span> sem fazer todas as contas?",
            imagemPergunta: criarSvgCartaoCalculo("IGUALDADE ARITMÉTICA", "32 × 11 = (32 × 10) + □", "rosa"),
            correta: "32",
            placeholder: "0",
            dica: "11 vezes 32 é o mesmo que 10 vezes 32 mais 1 vez 32."
        },
        {
            id: 507,
            tipo: "input",
            pergunta: "Descobre o valor de <span class=\"destaque-fundo\">Δ</span> na <span class=\"destaque-badge\">igualdade</span>:\n <span class=\"destaque-fundo\">(5 × 12) + (4 × 12) = Δ × 12</span>.",
            correta: "9",
            placeholder: "0",
            dica: "5 grupos de 12 mais 4 grupos de 12 são quantos grupos de 12? (5 + 4)."
        },
        {
            id: 508,
            tipo: "opcoes-texto",
            pergunta: "Sem efetuar os cálculos, qual destas <span class=\"destaque-badge\">expressões</span> tem o <span class=\"destaque-amarelo\">maior valor</span>?",
            opcoes: ["250 : 5", "250 : 10", "125 : 5", "125 : 10"],
            correta: "250 : 5",
            dica: "Com o maior dividendo (250) e o menor divisor (5) obtém-se o maior quociente."
        },
        {
            id: 509,
            tipo: "opcoes-texto",
            pergunta: "Calcula o resultado desta <span class=\"destaque-badge\">expressão numérica</span>.",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "100 − (15 + 5) × 3 = ?", "rosa"),
            opcoes: ["40", "240", "80", "55"],
            correta: "40",
            dica: "1.º parênteses: 15 + 5 = 20. 2.º multiplicação: 20 × 3 = 60. 3.º subtração: 100 − 60."
        },
        {
            id: 510,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da expressão <span class=\"destaque-fundo\">100 − (40 + 20) + 15</span>?",
            opcoes: ["55", "75", "45", "65"],
            correta: "55",
            dica: "Resolve primeiro 40 + 20 = 60. Depois faz 100 − 60 = 40 e soma 15."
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
            pergunta: "Pensei num número, <span class=\"destaque-fundo\">multipliquei-o por 4</span>, <span class=\"destaque-fundo\">somei 6</span> e obtive <span class=\"destaque-fundo\">30</span>.\n Em que número pensei?",
            correta: "6",
            placeholder: "0",
            dica: "Faz o caminho ao contrário: tira 6 a 30 (dá 24) e divide por 4."
        },
        {
            id: 513,
            tipo: "input",
            pergunta: "O Diogo tem <span class=\"destaque-badge\">15 cromos</span>. A Inês tem o <span class=\"destaque-fundo\">triplo</span> dos cromos do Diogo.\n Quantos cromos têm os dois <span class=\"destaque-amarelo\">juntos</span>?",
            correta: "60",
            placeholder: "0",
            dica: "A Inês tem 15 × 3 = 45 cromos. Agora soma os 15 do Diogo com os 45 da Inês."
        },
        {
            id: 514,
            tipo: "opcoes-texto",
            pergunta: "Um autocarro chegou ao fim com <span class=\"destaque-fundo\">20 passageiros</span>. Na viagem entraram <span class=\"destaque-fundo\">8</span> e saíram <span class=\"destaque-fundo\">5</span>.\n Quantos <span class=\"destaque-amarelo\">partiram</span> no início?",
            opcoes: ["17", "23", "27", "15"],
            correta: "17",
            dica: "Começa do fim para o princípio: 20 + 5 = 25, depois 25 − 8 = 17."
        },
        {
            id: 515,
            tipo: "input",
            pergunta: "Uma caixa com <span class=\"destaque-fundo-azul\">6 cadernos</span> iguais custa <span class=\"destaque-fundo\">18 €</span>.\n Quanto custarão <span class=\"destaque-fundo\">10 cadernos</span> iguais?",
            correta: "30",
            unidade: "€",
            placeholder: "0",
            dica: "1 caderno custa 18 : 6 = 3 €. Multiplica por 10."
        },
        {
            id: 516,
            tipo: "opcoes-texto",
            pergunta: "Se <span class=\"destaque-fundo\">2 pacotes + 200 g</span> equilibram <span class=\"destaque-fundo\">1 kg</span>, quanto pesa cada pacote?",
            imagemPergunta: criarSvgBalanca("2 pacotes + 200 g", "1 kg (1 000 g)"),
            opcoes: ["400 g", "500 g", "600 g", "300 g"],
            correta: "400 g",
            dica: "Tira 200 g a ambos os lados: 2 pacotes = 800 g. Cada pacote pesa 400 g."
        },
        {
            id: 517,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">máquina</span>. Se entrar <span class=\"destaque-badge\">20</span>, qual será a <span class=\"destaque-amarelo\">saída</span>?",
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
            opcoes: ["61", "60", "51", "41"],
            correta: "61",
            dica: "A regra é (× 3) + 1. Logo: 20 × 3 + 1 = 61."
        },
        {
            id: 518,
            tipo: "input",
            pergunta: "A soma das idades de <span class=\"destaque-fundo-azul\">dois irmãos gémeos</span> com a irmã mais nova de <span class=\"destaque-fundo\">4 anos</span> é <span class=\"destaque-fundo\">22 anos</span>.\n Que idade tem cada gémeo?",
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
            pergunta: "Um livro tem <span class=\"destaque-badge\">120 páginas</span>. A Leonor leu <span class=\"destaque-fundo\">1/4</span> ontem e <span class=\"destaque-fundo\">35 páginas</span> hoje.\n Quantas páginas lhe <span class=\"destaque-amarelo\">faltam ler</span>?",
            opcoes: ["55 páginas", "65 páginas", "85 páginas", "30 páginas"],
            correta: "55 páginas",
            dica: "Ontem leu 120 : 4 = 30 páginas. Hoje leu 35 (total 65). Faltam 120 − 65."
        },
        {
            id: 521,
            tipo: "lacuna",
            pergunta: "Na sequência dos <span class=\"destaque-badge\">números quadrados</span> <span class=\"destaque-fundo\">1, 4, 9, 16, 25, 36</span>, o termo seguinte é ________.",
            opcoes: ["49", "42", "45", "64"],
            correta: "49",
            dica: "6 × 6 = 36, logo o termo seguinte é 7 × 7."
        },
        {
            id: 522,
            tipo: "opcoes-texto",
            pergunta: "Num parque há <span class=\"destaque-fundo\">5 carros</span> e <span class=\"destaque-fundo\">4 motas</span>.\n Quantas <span class=\"destaque-fundo-azul\">rodas</span> há ao todo?",
            opcoes: ["28 rodas", "24 rodas", "30 rodas", "18 rodas"],
            correta: "28 rodas",
            dica: "Calcula 5 × 4 + 4 × 2."
        },
        {
            id: 523,
            tipo: "input",
            pergunta: "Tenho <span class=\"destaque-fundo\">3 notas de 5 €</span> e <span class=\"destaque-fundo\">6 moedas de 50 cêntimos</span>.\n Se comprar um jogo de <span class=\"destaque-fundo\">12 €</span>, quanto me <span class=\"destaque-badge\">sobra</span>?",
            correta: "6",
            unidade: "€",
            placeholder: "0",
            dica: "15 € + 3 € = 18 €. Agora faz 18 € − 12 €."
        },
        {
            id: 524,
            tipo: "opcoes-texto",
            pergunta: "Observa a <span class=\"destaque-fundo-azul\">balança</span>: <span class=\"destaque-fundo\">★ + ★ + 6 = 20</span>.\n Quanto vale cada <span class=\"destaque-amarelo\">★</span>?",
            imagemPergunta: criarSvgBalanca("★ + ★ + 6", "20"),
            opcoes: ["7", "14", "10", "6"],
            correta: "7",
            dica: "Tira 6 aos dois pratos: as duas estrelas valem 20 − 6 = 14."
        },
        {
            id: 525,
            tipo: "dupla-opcao",
            pergunta: "A <span class=\"destaque-badge\">propriedade comutativa</span> também funciona na <span class=\"destaque-amarelo\">subtração</span> (ex.: 20 − 5 = 5 − 20).\n Verdadeiro ou falso?",
            opcoes: ["Verdadeiro", "Falso"],
            correta: "Falso",
            dica: "Na subtração e na divisão, trocar a ordem altera o resultado."
        },
        {
            id: 526,
            tipo: "opcoes-texto",
            pergunta: "Uma escada tem <span class=\"destaque-fundo\">15 degraus</span>. O Martim está exatamente no <span class=\"destaque-amarelo\">degrau do meio</span>.\n Em que degrau está?",
            opcoes: ["8.º degrau", "7.º degrau", "9.º degrau", "5.º degrau"],
            correta: "8.º degrau",
            dica: "Há 7 degraus abaixo dele e 7 acima (7 + 1 + 7 = 15)."
        },
        {
            id: 527,
            tipo: "input",
            pergunta: "Numa corrida de estafetas, <span class=\"destaque-fundo\">4 atletas</span> correram <span class=\"destaque-fundo\">250 m</span> cada um.\n Quantos <span class=\"destaque-badge\">quilómetros</span> correram ao todo?",
            correta: "1",
            unidade: "km",
            placeholder: "0",
            dica: "4 × 250 m = 1 000 m = 1 km."
        },
        {
            id: 528,
            tipo: "opcoes-texto",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">menor número de 3 algarismos</span> que é simultaneamente <span class=\"destaque-badge\">múltiplo de 5</span> e <span class=\"destaque-badge\">múltiplo de 3</span>?",
            opcoes: ["105", "100", "115", "120"],
            correta: "105",
            dica: "Termina em 0 ou 5 e a soma dos algarismos é múltiplo de 3 (1 + 0 + 5 = 6)."
        },
        {
            id: 529,
            tipo: "opcoes-texto",
            pergunta: "Para fazer <span class=\"destaque-fundo\">3 bolos</span> iguais são precisos <span class=\"destaque-fundo\">12 ovos</span>.\n Quantos ovos são precisos para <span class=\"destaque-fundo\">5 bolos</span> iguais?",
            opcoes: ["20 ovos", "15 ovos", "24 ovos", "18 ovos"],
            correta: "20 ovos",
            dica: "Cada bolo leva 12 : 3 = 4 ovos. Multiplica 4 por 5."
        },
        {
            id: 530,
            tipo: "input",
            pergunta: "Descobre o número que falta na <span class=\"destaque-badge\">sequência de Fibonacci</span> (cada termo é a soma dos dois anteriores):",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DE FIBONACCI", "1 ,  1 ,  2 ,  3 ,  5 ,  8 ,  13 ,  ?", "rosa"),
            correta: "21",
            placeholder: "0",
            dica: "Cada número é a soma dos dois anteriores: 8 + 13 = ?"
        },
        {
            id: 531,
            tipo: "input",
            pergunta: "Qual é o <span class=\"destaque-amarelo\">10.º termo</span> desta <span class=\"destaque-badge\">sequência</span>?",
            imagemPergunta: criarSvgCartaoCalculo("SEQUÊNCIA DE MÚLTIPLOS", "7 ,   14 ,   21 ,   28 ,   35 ,   ...", "rosa"),
            correta: "70",
            placeholder: "0",
            dica: "São os múltiplos de 7. O 10.º termo é 7 × 10."
        },
        {
            id: 532,
            tipo: "opcoes-texto",
            pergunta: "Se <span class=\"destaque-fundo\">3 caixas iguais</span> equilibram <span class=\"destaque-fundo\">900 g</span>, quanto pesam <span class=\"destaque-amarelo\">2 caixas</span>?",
            imagemPergunta: criarSvgBalanca("3 caixas iguais", "900 g"),
            opcoes: ["600 g", "300 g", "450 g", "500 g"],
            correta: "600 g",
            dica: "Cada caixa pesa 900 ÷ 3 = 300 g. Logo 2 caixas pesam 600 g."
        },
        {
            id: 533,
            tipo: "opcoes-texto",
            pergunta: "Qual é o valor da <span class=\"destaque-badge\">expressão numérica</span> apresentada no cartão?",
            imagemPergunta: criarSvgCartaoCalculo("EXPRESSÃO NUMÉRICA", "100 − 5 × (6 + 4) = ?", "rosa"),
            opcoes: ["50", "950", "70", "40"],
            correta: "50",
            dica: "1.º parênteses (6 + 4 = 10); 2.º multiplicação (5 × 10 = 50); 3.º 100 − 50."
        },
        {
            id: 534,
            tipo: "input",
            pergunta: "Qual é o valor de <span class=\"destaque-fundo\">□</span> na igualdade:\n <span class=\"destaque-fundo\">□ : 4 = 12</span>?",
            correta: "48",
            placeholder: "0",
            dica: "Usa a operação inversa da divisão: 12 × 4."
        },
        {
            id: 535,
            tipo: "opcoes-texto",
            pergunta: "O Gonçalo tem <span class=\"destaque-fundo\">24 anos</span> e a sua irmã tem <span class=\"destaque-badge\">metade</span> da sua idade.\n Daqui a <span class=\"destaque-fundo\">5 anos</span>, quantos anos terá a irmã?",
            opcoes: ["17 anos", "12 anos", "29 anos", "19 anos"],
            correta: "17 anos",
            dica: "Agora a irmã tem 24 : 2 = 12 anos. Daqui a 5 anos terá 12 + 5."
        },
        {
            id: 536,
            tipo: "opcoes-texto",
            pergunta: "Numa construção linear com <span class=\"destaque-fundo\">C cubos</span>, colam-se <span class=\"destaque-fundo\">4 × C + 2</span> autocolantes.\n Quantos autocolantes levam <span class=\"destaque-fundo-azul\">10 cubos</span>?",
            opcoes: ["42", "40", "24", "60"],
            correta: "42",
            dica: "Substitui C por 10: 4 × 10 + 2 = 42."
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
            pergunta: "A igualdade <span class=\"destaque-fundo\">120 : 2 = 100 : 2 + 20 : 2</span> é verdadeira ou falsa?",
            opcoes: ["Verdadeira", "Falso"],
            correta: "Verdadeira",
            dica: "60 = 50 + 10. É a decomposição do dividendo."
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
            pergunta: "Numa fila, a Mafalda é a <span class=\"destaque-fundo\">6.ª</span> a contar do início e a <span class=\"destaque-fundo\">6.ª</span> a contar do fim.\n Quantas pessoas estão na fila?",
            opcoes: ["11 pessoas", "12 pessoas", "10 pessoas", "13 pessoas"],
            correta: "11 pessoas",
            dica: "Há 5 pessoas à frente dela, ela própria (1) e 5 atrás (5 + 1 + 5)."
        }
    ]

};