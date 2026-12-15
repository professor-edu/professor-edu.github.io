// =============================================================================
// HELPERS PARA GERAR DATA URIs SVG LIMPOS E NÍTIDOS
// =============================================================================
function criarSvgDataUri(largura, altura, conteudoSvg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">${conteudoSvg}</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgIconeMenu(tipo) {
    const icones = {
        improprias: `
            <rect x="8" y="14" width="36" height="36" rx="8" fill="#10B981" stroke="#064E3B" stroke-width="2.5"/>
            <line x1="26" y1="14" x2="26" y2="50" stroke="#064E3B" stroke-width="2"/>
            <line x1="8" y1="32" x2="44" y2="32" stroke="#064E3B" stroke-width="2"/>
            <rect x="48" y="14" width="18" height="18" rx="4" fill="#F59E0B" stroke="#064E3B" stroke-width="2.5"/>
            <rect x="48" y="32" width="18" height="18" rx="4" fill="#FFFFFF" stroke="#064E3B" stroke-width="2" stroke-dasharray="3 2"/>
        `,
        equivalentes: `
            <rect x="8" y="16" width="24" height="32" rx="6" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2.5"/>
            <line x1="8" y1="32" x2="32" y2="32" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="38" y="37" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#1E3A8A">=</text>
            <rect x="48" y="16" width="24" height="32" rx="6" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
            <line x1="48" y1="24" x2="72" y2="24" stroke="#FFFFFF" stroke-width="2"/>
            <line x1="48" y1="32" x2="72" y2="32" stroke="#FFFFFF" stroke-width="2"/>
            <line x1="48" y1="40" x2="72" y2="40" stroke="#FFFFFF" stroke-width="2"/>
        `,
        comparar: `
            <circle cx="22" cy="32" r="14" fill="#EC4899" stroke="#831843" stroke-width="2.5"/>
            <circle cx="40" cy="32" r="11" fill="#FDE047" stroke="#854D0E" stroke-width="2.5"/>
            <text x="40" y="37" font-family="Roboto, sans-serif" font-size="15" font-weight="900" fill="#854D0E" text-anchor="middle">&gt;</text>
            <circle cx="58" cy="32" r="14" fill="#93C5FD" stroke="#1E3A8A" stroke-width="2.5"/>
        `,
        quantidade: `
            <rect x="10" y="12" width="60" height="40" rx="10" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.5"/>
            <circle cx="25" cy="25" r="5" fill="#FDE047"/>
            <circle cx="40" cy="25" r="5" fill="#FDE047"/>
            <circle cx="55" cy="25" r="5" fill="#FFFFFF" opacity="0.45"/>
            <circle cx="25" cy="39" r="5" fill="#FFFFFF" opacity="0.45"/>
            <circle cx="40" cy="39" r="5" fill="#FFFFFF" opacity="0.45"/>
            <circle cx="55" cy="39" r="5" fill="#FFFFFF" opacity="0.45"/>
        `
    };
    return criarSvgDataUri(80, 64, icones[tipo] || icones.improprias);
}

// Helper para desenhar uma barra horizontal dividida em N partes com P pintadas
function desenharBarraFracao(x, y, largura, altura, totalPartes, partesPintadas, corPintada = "#3B82F6", corVazia = "#F1F5F9") {
    const larguraParte = largura / totalPartes;
    let svg = "";
    for (let i = 0; i < totalPartes; i++) {
        const cor = i < partesPintadas ? corPintada : corVazia;
        svg += `<rect x="${x + i * larguraParte}" y="${y}" width="${larguraParte}" height="${altura}" fill="${cor}" stroke="#1E293B" stroke-width="2"/>`;
    }
    return svg;
}

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 1 (FRAÇÕES MAIORES QUE A UNIDADE)
// =============================================================================

// 101: Duas barras divididas em 4 partes: 1 inteira (4/4) + 1/4 da segunda = 5/4
const SVG_FRAC_BARRAS_5_QUARTOS = criarSvgDataUri(440, 170, `
    <rect x="10" y="10" width="420" height="150" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <text x="115" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#1E3A8A" text-anchor="middle">Unidade 1</text>
    ${desenharBarraFracao(35, 50, 160, 44, 4, 4, "#10B981")}
    <text x="325" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#1E3A8A" text-anchor="middle">Unidade 2</text>
    ${desenharBarraFracao(245, 50, 160, 44, 4, 1, "#10B981")}
    <text x="220" y="132" font-family="Roboto, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle">Cada unidade está dividida em 4 partes iguais</text>
`);

// 102: Três círculos divididos em meios: 2 inteiros + 1 meio = 5/2
const SVG_FRAC_PIZZAS_5_MEIOS = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    <!-- Pizza 1 (2/2) -->
    <circle cx="95" cy="82" r="44" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
    <line x1="95" y1="38" x2="95" y2="126" stroke="#78350F" stroke-width="2.5"/>
    <!-- Pizza 2 (2/2) -->
    <circle cx="220" cy="82" r="44" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
    <line x1="220" y1="38" x2="220" y2="126" stroke="#78350F" stroke-width="2.5"/>
    <!-- Pizza 3 (1/2) -->
    <circle cx="345" cy="82" r="44" fill="#FFFFFF" stroke="#78350F" stroke-width="2.5"/>
    <path d="M345 38 A44 44 0 0 0 345 126 Z" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
    <line x1="345" y1="38" x2="345" y2="126" stroke="#78350F" stroke-width="2.5"/>
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="13" font-weight="700" fill="#92400E" text-anchor="middle">Cada pizza está cortada ao meio (2 fatias iguais)</text>
`);

// 103: Duas barras divididas em terços: 1 inteira (3/3) + 2/3 da segunda = 5/3
const SVG_FRAC_BARRAS_5_TERCOS = criarSvgDataUri(440, 170, `
    <rect x="10" y="10" width="420" height="150" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="115" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#1E40AF" text-anchor="middle">Barra 1</text>
    ${desenharBarraFracao(35, 50, 160, 44, 3, 3, "#3B82F6")}
    <text x="325" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#1E40AF" text-anchor="middle">Barra 2</text>
    ${desenharBarraFracao(245, 50, 160, 44, 3, 2, "#3B82F6")}
    <text x="220" y="132" font-family="Roboto, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A" text-anchor="middle">Cada barra está dividida em 3 partes iguais</text>
`);

// 104: Reta numérica de 0 a 2 dividida em quartos com ponto em 7/4
const SVG_RETA_7_QUARTOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <line x1="45" y1="85" x2="415" y2="85" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    <!-- Marcas de 0 a 2 em quartos (8 intervalos de 42px) -->
    ${[0,1,2,3,4,5,6,7,8].map(i => {
        const x = 52 + i * 44;
        const principal = (i % 4 === 0);
        const y1 = principal ? 71 : 77;
        const y2 = principal ? 99 : 93;
        const label = i === 0 ? "0" : (i === 4 ? "1" : (i === 8 ? "2" : ""));
        return `
            <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1E293B" stroke-width="${principal ? 3 : 2}"/>
            ${label ? `<text x="${x}" y="122" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#0F172A" text-anchor="middle">${label}</text>` : ""}
        `;
    }).join("")}
    <!-- Ponto mistério na posição 7/4 -->
    <circle cx="${52 + 7 * 44}" cy="85" r="10" fill="#EC4899" stroke="#FFFFFF" stroke-width="2.5"/>
    <rect x="${52 + 7 * 44 - 16}" y="30" width="32" height="28" rx="8" fill="#FCE7F3" stroke="#EC4899" stroke-width="2"/>
    <text x="${52 + 7 * 44}" y="49" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#BE185D" text-anchor="middle">?</text>
`);

// 105: Duas barras divididas em quintos: 1 inteira + 3/5 = 8/5
const SVG_FRAC_BARRAS_8_QUINTOS = criarSvgDataUri(440, 170, `
    <rect x="10" y="10" width="420" height="150" rx="18" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
    <text x="115" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#9D174D" text-anchor="middle">Chocolate 1</text>
    ${desenharBarraFracao(30, 50, 170, 44, 5, 5, "#EC4899")}
    <text x="325" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="800" fill="#9D174D" text-anchor="middle">Chocolate 2</text>
    ${desenharBarraFracao(240, 50, 170, 44, 5, 3, "#EC4899")}
    <text x="220" y="132" font-family="Roboto, sans-serif" font-size="13" font-weight="700" fill="#831843" text-anchor="middle">Cada chocolate tem 5 quadradinhos iguais</text>
`);

// 106: Balão de fala com afirmação sobre 6/4 vs 1 unidade
const SVG_COMPARAR_6_QUARTOS = criarSvgDataUri(440, 160, `
    <rect x="10" y="10" width="420" height="140" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    ${desenharBarraFracao(40, 48, 160, 42, 4, 4, "#22C55E")}
    ${desenharBarraFracao(240, 48, 160, 42, 4, 2, "#22C55E")}
    <text x="220" y="124" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#166534" text-anchor="middle">6 quartos pintados no total</text>
`);

// 107: Reta numérica de 0 a 3 dividida em meios, ponto em 5/2
const SVG_RETA_5_MEIOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    <line x1="45" y1="85" x2="415" y2="85" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    ${[0,1,2,3,4,5,6].map(i => {
        const x = 55 + i * 58;
        const principal = (i % 2 === 0);
        const y1 = principal ? 71 : 77;
        const y2 = principal ? 99 : 93;
        const label = principal ? String(i / 2) : "";
        return `
            <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1E293B" stroke-width="${principal ? 3 : 2}"/>
            ${label !== "" ? `<text x="${x}" y="122" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#0F172A" text-anchor="middle">${label}</text>` : ""}
        `;
    }).join("")}
    <circle cx="${55 + 5 * 58}" cy="85" r="10" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>
    <rect x="${55 + 5 * 58 - 16}" y="30" width="32" height="28" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
    <text x="${55 + 5 * 58}" y="49" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#B45309" text-anchor="middle">?</text>
`);

// 108: Três barras divididas em terços: 2 inteiras + 1/3 = 7/3
const SVG_FRAC_BARRAS_7_TERCOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    ${desenharBarraFracao(28, 48, 120, 42, 3, 3, "#8B5CF6")}
    ${desenharBarraFracao(170, 48, 120, 42, 3, 3, "#8B5CF6")}
    ${desenharBarraFracao(312, 48, 120, 42, 3, 1, "#8B5CF6")}
    <text x="230" y="124" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#5B21B6" text-anchor="middle">2 unidades completas + 1 terço da terceira unidade</text>
`);

// Helper para desenhar círculos (pizzas/tartes) divididos em N fatias com P pintadas
function desenharCirculoFracao(cx, cy, r, totalFatias, fatiasPintadas, corPintada = "#F59E0B", corVazia = "#FFFFFF") {
    let svg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${corVazia}" stroke="#1E293B" stroke-width="2.2"/>`;
    if (fatiasPintadas >= totalFatias) {
        svg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${corPintada}" stroke="#1E293B" stroke-width="2.2"/>`;
    } else if (fatiasPintadas > 0) {
        for (let i = 0; i < fatiasPintadas; i++) {
            const ang1 = (i * 2 * Math.PI) / totalFatias - Math.PI / 2;
            const ang2 = ((i + 1) * 2 * Math.PI) / totalFatias - Math.PI / 2;
            const x1 = cx + r * Math.cos(ang1);
            const y1 = cy + r * Math.sin(ang1);
            const x2 = cx + r * Math.cos(ang2);
            const y2 = cy + r * Math.sin(ang2);
            svg += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${corPintada}"/>`;
        }
    }
    for (let i = 0; i < totalFatias; i++) {
        const ang = (i * 2 * Math.PI) / totalFatias - Math.PI / 2;
        const x = cx + r * Math.cos(ang);
        const y = cy + r * Math.sin(ang);
        svg += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}" stroke="#1E293B" stroke-width="2"/>`;
    }
    svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1E293B" stroke-width="2.2"/>`;
    return svg;
}

// 111: Duas pizzas divididas em 6 fatias: 1 inteira (6/6) + 5/6 = 11/6
const SVG_FRAC_PIZZAS_11_SEXTOS = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FFF7ED" stroke="#FED7AA" stroke-width="2"/>
    ${desenharCirculoFracao(140, 82, 46, 6, 6, "#F97316")}
    ${desenharCirculoFracao(300, 82, 46, 6, 5, "#F97316")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#9A3412" text-anchor="middle">Cada tarte está dividida em 6 fatias iguais</text>
`);

// 112: Reta numérica de 0 a 3 dividida em terços, ponto em 8/3
const SVG_RETA_8_TERCOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <line x1="40" y1="85" x2="420" y2="85" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    ${[0,1,2,3,4,5,6,7,8,9].map(i => {
        const x = 48 + i * 40;
        const principal = (i % 3 === 0);
        const y1 = principal ? 71 : 77;
        const y2 = principal ? 99 : 93;
        const label = principal ? String(i / 3) : "";
        return `
            <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#1E293B" stroke-width="${principal ? 3 : 2}"/>
            ${label !== "" ? `<text x="${x}" y="122" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#0F172A" text-anchor="middle">${label}</text>` : ""}
        `;
    }).join("")}
    <circle cx="${48 + 8 * 40}" cy="85" r="10" fill="#2563EB" stroke="#FFFFFF" stroke-width="2.5"/>
    <rect x="${48 + 8 * 40 - 16}" y="30" width="32" height="28" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
    <text x="${48 + 8 * 40}" y="49" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#1D4ED8" text-anchor="middle">?</text>
`);

// 114: Três barras divididas em meios: 2 inteiras + 1/2 = 2 + 1/2
const SVG_FRAC_BARRAS_2_E_MEIO = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    ${desenharBarraFracao(28, 48, 120, 42, 2, 2, "#10B981")}
    ${desenharBarraFracao(170, 48, 120, 42, 2, 2, "#10B981")}
    ${desenharBarraFracao(312, 48, 120, 42, 2, 1, "#10B981")}
    <text x="230" y="124" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#065F46" text-anchor="middle">Cada barra está dividida em 2 metades iguais</text>
`);

// 116: Três círculos divididos em quartos: 2 inteiros + 3/4 = 11/4
const SVG_FRAC_CIRCULOS_11_QUARTOS = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
    ${desenharCirculoFracao(95, 82, 44, 4, 4, "#EC4899")}
    ${desenharCirculoFracao(220, 82, 44, 4, 4, "#EC4899")}
    ${desenharCirculoFracao(345, 82, 44, 4, 3, "#EC4899")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#9D174D" text-anchor="middle">Cada círculo está dividido em 4 quartos</text>
`);

// 118: Duas barras divididas em décimos: 1 inteira (10/10) + 4/10 = 14/10
const SVG_FRAC_BARRAS_14_DECIMOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    ${desenharBarraFracao(25, 50, 190, 42, 10, 10, "#0EA5E9")}
    ${desenharBarraFracao(245, 50, 190, 42, 10, 4, "#0EA5E9")}
    <text x="230" y="126" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#0369A1" text-anchor="middle">Cada barra está dividida em 10 décimas iguais</text>
`);


// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 2 (FRAÇÕES EQUIVALENTES)
// =============================================================================

// 201: 1/2 comparado com barra dividida em 4 partes (2/4)
const SVG_EQ_1_2_E_2_4 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="end">1/2</text>
    ${desenharBarraFracao(100, 32, 260, 38, 2, 1, "#3B82F6")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#B45309" text-anchor="end">?/4</text>
    ${desenharBarraFracao(100, 90, 260, 38, 4, 2, "#F59E0B")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#475569" text-anchor="middle">Ambas as barras ocupam exatamente o mesmo comprimento</text>
`);

// 202: 1/3 comparado com barra dividida em 6 partes (2/6)
const SVG_EQ_1_3_E_2_6 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#065F46" text-anchor="end">1/3</text>
    ${desenharBarraFracao(100, 32, 260, 38, 3, 1, "#10B981")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#047857" text-anchor="end">?/6</text>
    ${desenharBarraFracao(100, 90, 260, 38, 6, 2, "#34D399")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">Observa quantos sextos correspondem a um terço</text>
`);

// 203: Círculos 3/4 e 6/8
const SVG_EQ_3_4_E_6_8 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
    ${desenharCirculoFracao(140, 78, 46, 4, 3, "#EC4899")}
    <text x="140" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#9D174D" text-anchor="middle">3/4</text>
    <text x="220" y="85" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#1E293B" text-anchor="middle">=</text>
    ${desenharCirculoFracao(300, 78, 46, 8, 6, "#EC4899")}
    <text x="300" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#9D174D" text-anchor="middle">8 fatias</text>
`);

// 205: Barra 2/5 e barra dividida em 10 partes (4/10)
const SVG_EQ_2_5_E_4_10 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#5B21B6" text-anchor="end">2/5</text>
    ${desenharBarraFracao(100, 32, 260, 38, 5, 2, "#8B5CF6")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#6D28D9" text-anchor="end">?/10</text>
    ${desenharBarraFracao(100, 90, 260, 38, 10, 4, "#A78BFA")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#4C1D95" text-anchor="middle">Cada quinto ficou dividido em 2 partes iguais</text>
`);

// 208: 1/2 comparado com 3/6 e 5/10 (muro de frações)
const SVG_MURO_EQUIVALENTES_MEIO = criarSvgDataUri(440, 185, `
    <rect x="10" y="10" width="420" height="165" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    ${desenharBarraFracao(70, 26, 300, 34, 2, 1, "#3B82F6")}
    ${desenharBarraFracao(70, 68, 300, 34, 6, 3, "#10B981")}
    ${desenharBarraFracao(70, 110, 300, 34, 10, 5, "#F59E0B")}
    <text x="220" y="164" font-family="Roboto, sans-serif" font-size="12.5" font-weight="800" fill="#92400E" text-anchor="middle">Todas representam exatamente metade da barra</text>
`);

// 212: 2/3 comparado com 6/9
const SVG_EQ_2_3_E_6_9 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="end">2/3</text>
    ${desenharBarraFracao(100, 32, 270, 38, 3, 2, "#2563EB")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1D4ED8" text-anchor="end">?/9</text>
    ${desenharBarraFracao(100, 90, 270, 38, 9, 6, "#60A5FA")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#1E40AF" text-anchor="middle">Cada terço foi dividido em 3 partes iguais</text>
`);

// 216: Círculos 1/4 e 2/8
const SVG_EQ_1_4_E_2_8 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    ${desenharCirculoFracao(140, 78, 46, 4, 1, "#10B981")}
    <text x="140" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#065F46" text-anchor="middle">1/4</text>
    <text x="220" y="85" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#1E293B" text-anchor="middle">=</text>
    ${desenharCirculoFracao(300, 78, 46, 8, 2, "#10B981")}
    <text x="300" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#065F46" text-anchor="middle">8 fatias</text>
`);



// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 3 (COMPARAR FRAÇÕES)
// =============================================================================

// 301: Mesmo denominador (2/5 vs 4/5)
const SVG_COMP_2_5_E_4_5 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#9D174D" text-anchor="end">2/5</text>
    ${desenharBarraFracao(100, 32, 260, 38, 5, 2, "#EC4899")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="end">4/5</text>
    ${desenharBarraFracao(100, 90, 260, 38, 5, 4, "#3B82F6")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#831843" text-anchor="middle">Ambas as barras estão divididas em quintos</text>
`);

// 302: Mesmo numerador (1/3 vs 1/6)
const SVG_COMP_1_3_E_1_6 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#065F46" text-anchor="end">1/3</text>
    ${desenharBarraFracao(100, 32, 260, 38, 3, 1, "#10B981")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#B45309" text-anchor="end">1/6</text>
    ${desenharBarraFracao(100, 90, 260, 38, 6, 1, "#F59E0B")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#1E3A8A" text-anchor="middle">Quanto mais partes dividires a unidade, mais pequeno é cada pedaço</text>
`);

// 304: Pizzas com mesmo numerador (2/4 vs 2/8)
const SVG_COMP_PIZZAS_2_4_E_2_8 = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    ${desenharCirculoFracao(135, 76, 46, 4, 2, "#F59E0B")}
    <text x="135" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#92400E" text-anchor="middle">2/4</text>
    <circle cx="220" cy="76" r="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
    <text x="220" y="82" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#64748B" text-anchor="middle">?</text>
    ${desenharCirculoFracao(305, 76, 46, 8, 2, "#3B82F6")}
    <text x="305" y="146" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="middle">2/8</text>
`);

// 307: Comparar 3/8 com a metade (1/2)
const SVG_COMP_3_8_E_METADE = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    <text x="85" y="56" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="end">1/2</text>
    ${desenharBarraFracao(100, 32, 260, 38, 2, 1, "#3B82F6")}
    <text x="85" y="114" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#9D174D" text-anchor="end">3/8</text>
    ${desenharBarraFracao(100, 90, 260, 38, 8, 3, "#EC4899")}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#166534" text-anchor="middle">Metade de 8 oitavos são 4 oitavos</text>
`);

// 311: Reta numérica de 0 a 1 com 1/4, 1/2 e 3/4
const SVG_RETA_COMPARAR_QUARTOS = criarSvgDataUri(460, 165, `
    <rect x="10" y="10" width="440" height="145" rx="18" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
    <line x1="50" y1="88" x2="410" y2="88" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    ${[0,1,2,3,4].map(i => {
        const x = 60 + i * 85;
        const principal = (i === 0 || i === 4);
        return `
            <line x1="${x}" y1="${principal ? 72 : 78}" x2="${x}" y2="${principal ? 104 : 98}" stroke="#1E293B" stroke-width="${principal ? 3 : 2.2}"/>
            ${principal ? `<text x="${x}" y="128" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#0F172A" text-anchor="middle">${i === 0 ? "0" : "1"}</text>` : ""}
        `;
    }).join("")}
    <circle cx="145" cy="88" r="8" fill="#10B981"/>
    <text x="145" y="60" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#065F46" text-anchor="middle">A</text>
    <circle cx="230" cy="88" r="8" fill="#F59E0B"/>
    <text x="230" y="60" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#B45309" text-anchor="middle">1/2</text>
    <circle cx="315" cy="88" r="8" fill="#EC4899"/>
    <text x="315" y="60" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#9D174D" text-anchor="middle">B</text>
`);

// 315: Comparar 5/6 com 1 unidade
const SVG_COMP_5_6_E_1 = criarSvgDataUri(440, 165, `
    <rect x="10" y="10" width="420" height="145" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    ${desenharBarraFracao(70, 48, 300, 44, 6, 5, "#8B5CF6")}
    <text x="220" y="126" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#5B21B6" text-anchor="middle">5 sextos pintados numa barra de 6 sextos</text>
`);



// Helper para desenhar uma grelha de objetos (bolinhas/fichas) organizados em linhas e colunas
function desenharGrelhaObjetos(xInicio, yInicio, colunas, linhas, espacoX, espacoY, r, totalDestacados = 0, corDestaque = "#F59E0B", corNormal = "#CBD5E1", linhasDivisoriasVerticais = true) {
    let svg = "";
    let contador = 0;
    for (let c = 0; c < colunas; c++) {
        if (linhasDivisoriasVerticais && c > 0) {
            const xDiv = xInicio + c * espacoX - espacoX / 2;
            svg += `<line x1="${xDiv}" y1="${yInicio - r - 6}" x2="${xDiv}" y2="${yInicio + (linhas - 1) * espacoY + r + 6}" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3"/>`;
        }
        for (let l = 0; l < linhas; l++) {
            const cx = xInicio + c * espacoX;
            const cy = yInicio + l * espacoY;
            const cor = contador < totalDestacados ? corDestaque : corNormal;
            svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cor}" stroke="#1E293B" stroke-width="1.8"/>`;
            contador++;
        }
    }
    return svg;
}

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 4 (FRAÇÃO DE UMA QUANTIDADE)
// =============================================================================

// 401: 12 berlindes divididos em 4 grupos iguais (colunas de 3) -> 1/4 de 12
const SVG_QTD_12_EM_QUARTOS = criarSvgDataUri(440, 175, `
    <rect x="10" y="10" width="420" height="155" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    ${desenharGrelhaObjetos(115, 45, 4, 3, 70, 32, 11, 0, "#3B82F6", "#60A5FA", true)}
    <text x="220" y="150" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#1E3A8A" text-anchor="middle">12 berlindes repartidos em 4 grupos iguais</text>
`);

// 402: 15 estrelas divididas em 3 grupos iguais (colunas de 5) -> 1/3 de 15
const SVG_QTD_15_EM_TERCOS = criarSvgDataUri(440, 185, `
    <rect x="10" y="10" width="420" height="165" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    ${desenharGrelhaObjetos(130, 34, 3, 5, 90, 24, 9, 0, "#F59E0B", "#FBBF24", true)}
    <text x="220" y="162" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#92400E" text-anchor="middle">15 fichas repartidas em 3 conjuntos iguais</text>
`);

// 404: 20 bombons numa caixa (4 colunas × 5 linhas) -> 3/4 de 20
const SVG_QTD_20_BOMBONS = criarSvgDataUri(440, 185, `
    <rect x="10" y="10" width="420" height="165" rx="18" fill="#FDF2F8" stroke="#FBCFE8" stroke-width="2"/>
    <rect x="95" y="20" width="250" height="122" rx="14" fill="#FFFFFF" stroke="#F472B6" stroke-width="2"/>
    ${desenharGrelhaObjetos(130, 36, 4, 5, 60, 22, 8.5, 0, "#EC4899", "#F472B6", true)}
    <text x="220" y="162" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#9D174D" text-anchor="middle">Caixa com 20 bombons organizados em 4 colunas iguais</text>
`);

// 407: 10 lápis divididos em 5 grupos de 2 -> 2/5 de 10
const SVG_QTD_10_EM_QUINTOS = criarSvgDataUri(440, 165, `
    <rect x="10" y="10" width="420" height="145" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    ${desenharGrelhaObjetos(90, 56, 5, 2, 65, 36, 11, 0, "#10B981", "#34D399", true)}
    <text x="220" y="136" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#065F46" text-anchor="middle">10 peças divididas em 5 grupos iguais</text>
`);

// 411: Barra de 1 hora = 60 minutos dividida em 4 quartos
const SVG_QTD_HORA_60_MIN = criarSvgDataUri(440, 165, `
    <rect x="10" y="10" width="420" height="145" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    <text x="220" y="38" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#5B21B6" text-anchor="middle">1 hora = 60 minutos</text>
    ${desenharBarraFracao(50, 52, 340, 44, 4, 1, "#8B5CF6", "#EDE9FE")}
    <text x="220" y="128" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#4C1D95" text-anchor="middle">Uma hora dividida em 4 quartos iguais</text>
`);

// 415: 18 cromos divididos em 3 grupos de 6 -> 2/3 de 18
const SVG_QTD_18_EM_TERCOS = criarSvgDataUri(440, 185, `
    <rect x="10" y="10" width="420" height="165" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    ${desenharGrelhaObjetos(115, 34, 3, 6, 105, 20, 7.5, 0, "#2563EB", "#93C5FD", true)}
    <text x="220" y="164" font-family="Roboto, sans-serif" font-size="13" font-weight="800" fill="#1E40AF" text-anchor="middle">18 cromos repartidos em 3 conjuntos iguais</text>
`);


// =============================================================================
// BANNERS GENÉRICOS POR NÍVEL (APENAS PC LARGO QUANDO NÃO HÁ IMAGEM ESPECÍFICA)
// =============================================================================
const BANNER_FRAC_NIVEL_1 = criarSvgDataUri(520, 142, `
    <rect x="8" y="8" width="504" height="126" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    <text x="260" y="28" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#5B21B6" text-anchor="middle" letter-spacing="0.5">FRAÇÕES E A UNIDADE</text>
    
    <!-- Esquerda: < 1 -->
    <rect x="20" y="38" width="152" height="86" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
    <text x="96" y="55" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#6D28D9" text-anchor="middle">Numerador &lt;</text>
    <text x="96" y="70" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#6D28D9" text-anchor="middle">Denominador</text>
    <line x1="42" y1="78" x2="150" y2="78" stroke="#EDE9FE" stroke-width="1.5"/>
    <text x="96" y="96" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">Menor que 1</text>
    <text x="96" y="112" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#7C3AED" text-anchor="middle">(Fração própria)</text>

    <!-- Centro: = 1 -->
    <rect x="184" y="38" width="152" height="86" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
    <text x="260" y="55" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#059669" text-anchor="middle">Numerador =</text>
    <text x="260" y="70" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#059669" text-anchor="middle">Denominador</text>
    <line x1="206" y1="78" x2="314" y2="78" stroke="#D1FAE5" stroke-width="1.5"/>
    <text x="260" y="96" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#065F46" text-anchor="middle">Igual a 1 unidade</text>
    <text x="260" y="112" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#059669" text-anchor="middle">(Unidade completa)</text>

    <!-- Direita: > 1 -->
    <rect x="348" y="38" width="152" height="86" rx="12" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
    <text x="424" y="55" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#D97706" text-anchor="middle">Numerador &gt;</text>
    <text x="424" y="70" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#D97706" text-anchor="middle">Denominador</text>
    <line x1="370" y1="78" x2="478" y2="78" stroke="#FEF3C7" stroke-width="1.5"/>
    <text x="424" y="96" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#92400E" text-anchor="middle">Maior que 1</text>
    <text x="424" y="112" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#D97706" text-anchor="middle">(Fração imprópria)</text>
`);

const BANNER_FRAC_NIVEL_2 = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#1E3A8A" text-anchor="middle" letter-spacing="0.5">TRUQUE DAS FRAÇÕES EQUIVALENTES</text>
    <!-- Cartão Multiplicar -->
    <rect x="24" y="44" width="194" height="64" rx="12" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2"/>
    <text x="121" y="69" font-family="Roboto, sans-serif" font-size="13.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">Multiplicar (×)</text>
    <text x="121" y="91" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Cima e baixo pelo mesmo n.º</text>
    <!-- Cartão Dividir -->
    <rect x="242" y="44" width="194" height="64" rx="12" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2"/>
    <text x="339" y="69" font-family="Roboto, sans-serif" font-size="13.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">Dividir (÷)</text>
    <text x="339" y="91" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Cima e baixo pelo mesmo n.º</text>
`);

const BANNER_FRAC_NIVEL_3 = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#115E59" text-anchor="middle" letter-spacing="0.5">COMO COMPARAR FRAÇÕES</text>
    <!-- Mesmo Denominador -->
    <rect x="24" y="44" width="194" height="64" rx="12" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
    <text x="121" y="69" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#0F766E" text-anchor="middle">Mesmo Denominador</text>
    <text x="121" y="91" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Maior numerador = maior fração</text>
    <!-- Mesmo Numerador -->
    <rect x="242" y="44" width="194" height="64" rx="12" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
    <text x="339" y="69" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#0F766E" text-anchor="middle">Mesmo Numerador</text>
    <text x="339" y="91" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Menor denominador = fatias maiores</text>
`);

const BANNER_FRAC_NIVEL_4 = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#065F46" text-anchor="middle" letter-spacing="0.5">FRAÇÃO DE UMA QUANTIDADE</text>
    <rect x="24" y="45" width="126" height="58" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
    <text x="87" y="71" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#059669" text-anchor="middle">1.º DIVIDIR (÷)</text>
    <text x="87" y="90" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Pelo denominador</text>
    <text x="170" y="80" font-family="Roboto, sans-serif" font-size="19" font-weight="900" fill="#10B981" text-anchor="middle">➔</text>
    <rect x="190" y="45" width="154" height="58" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
    <text x="267" y="71" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#059669" text-anchor="middle">2.º MULTIPLICAR (×)</text>
    <text x="267" y="90" font-family="Roboto, sans-serif" font-size="10.5" font-weight="700" fill="#475569" text-anchor="middle">Pelo numerador</text>
    <text x="364" y="80" font-family="Roboto, sans-serif" font-size="19" font-weight="900" fill="#10B981" text-anchor="middle">=</text>
    <rect x="384" y="45" width="52" height="58" rx="12" fill="#065F46"/>
    <text x="410" y="81" font-family="Roboto, sans-serif" font-size="18" font-weight="900" fill="#FDE047" text-anchor="middle">?</text>
`);



// =============================================================================
// CONFIGURAÇÃO DO JOGO: FÁBRICA DAS FRAÇÕES
// =============================================================================
const CONFIG_JOGO = {
    id: "matematica-4ano-fracoes",
    titulo: "Fábrica das Frações",
    subtituloMenu: "Constrói, compara, descobre equivalências e calcula frações!",
    cooldownDica: 3,
    niveis: [
        // =====================================================================
        // NÍVEL 1: FRAÇÕES MAIORES QUE 1 (IMPRÓPRIAS E MISTAS)
        // =====================================================================
        {
            id: 1,
            titulo: "Frações Maiores que 1",
            subtitulo: "Representar unidades completas e partes restantes",
            icone: criarSvgIconeMenu("improprias"),
            corClasse: "bg-roxo",
            numQuestoes: 10,
			bannerGenerico: BANNER_FRAC_NIVEL_1,
            perguntas: [
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Observa as duas barras pintadas de <span class='destaque-texto-verde'>verde</span>.\n Que fração representa o total pintado?",
                    imagemPergunta: SVG_FRAC_BARRAS_5_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5/4",
                        "5/8",
                        "4/5",
                        "1/4"
                    ],
                    correta: "5/4"
                },
                {
                    id: 102,
                    tipo: "input",
                    pergunta: "Nas pizzas da imagem, quantos <span class='destaque-badge'>meios</span> estão pintados no total?",
                    imagemPergunta: SVG_FRAC_PIZZAS_5_MEIOS,
                    proporcaoPergunta: "auto",
                    dica: "Conta todas as metades pintadas nas três pizzas: 2 + 2 + 1.",
                    placeholder: "Ex: 3",
                    unidade: "meios",
                    correta: ["5"]
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Qual das expressões corresponde à parte pintada de <span class='destaque-fundo-azul'>azul</span> nas duas barras?",
                    imagemPergunta: SVG_FRAC_BARRAS_5_TERCOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "1 + 2/3",
                        "2 + 1/3",
                        "1 + 2/6",
                        "3 + 2/3"
                    ],
                    correta: "1 + 2/3"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Observa a reta numérica dividida em quartos.\n Que fração corresponde ao ponto marcado com <span class='destaque-amarelo'>?</span>?",
                    imagemPergunta: SVG_RETA_7_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: "O número 1 corresponde a 4/4. Conta mais três marcas para a direita.",
                    opcoes: [
                        "7/4",
                        "3/4",
                        "7/8",
                        "4/7"
                    ],
                    correta: "7/4"
                },
                {
                    id: 105,
                    tipo: "input",
                    pergunta: "Na imagem tens <span class='destaque-badge'>8/5</span> de chocolate.\n Quantos quintos faltam para completar <span class='destaque-amarelo'>2 chocolates inteiros</span>?",
                    imagemPergunta: SVG_FRAC_BARRAS_8_QUINTOS,
                    proporcaoPergunta: "auto",
                    dica: "Dois chocolates inteiros têm 10/5. Olha para os quadradinhos brancos do Chocolate 2.",
                    placeholder: "Ex: 4",
                    unidade: "quintos",
                    correta: ["2"]
                },
                {
                    id: 106,
                    tipo: "dupla-opcao",
                    pergunta: "O Rui diz:\n <span class='fala-personagem'>A fração 6/4 é maior do que 1 unidade inteira.</span>\n O Rui tem razão?",
                    imagemPergunta: SVG_COMPARAR_6_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: "Uma unidade inteira tem 4/4. Como 6/4 tem mais 2 quartos, ultrapassa 1 unidade.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Na reta numérica dividida em meios, qual é a fração assinalada pelo ponto <span class='destaque-amarelo'>?</span>?",
                    imagemPergunta: SVG_RETA_5_MEIOS,
                    proporcaoPergunta: "auto",
                    dica: "Cada unidade tem 2 meios: no 1 estão 2/2, no 2 estão 4/2 e a seguir vem...",
                    opcoes: [
                        "5/2",
                        "5/6",
                        "2/5",
                        "3/2"
                    ],
                    correta: "5/2"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Observa as três barras divididas em terços.\n Qual é a <span class='destaque-fundo'>fração imprópria</span> que representa o total pintado de roxo?",
                    imagemPergunta: SVG_FRAC_BARRAS_7_TERCOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "7/3",
                        "7/9",
                        "3/7",
                        "6/3"
                    ],
                    correta: "7/3"
                },
                {
                    id: 109,
                    tipo: "input",
                    pergunta: "Quantos <span class='destaque-badge'>quartos</span> existem em <span class='destaque-amarelo'>3 unidades inteiras</span>?",
                    dica: "Cada unidade tem 4 quartos. Multiplica 3 × 4.",
                    placeholder: "Ex: 8",
                    unidade: "quartos",
                    correta: ["12"]
                },
                {
                    id: 110,
                    tipo: "lacuna",
                    pergunta: "A fração <span class='destaque-badge'>9/4</span> é igual a 2 unidades inteiras mais _______.",
                    dica: "2 unidades inteiras correspondem a 8/4. Quanto falta de 8/4 para 9/4?",
                    opcoes: [
                        "1/4",
                        "2/4",
                        "1/2",
                        "3/4"
                    ],
                    correta: "1/4"
                },
				{
                    id: 111,
                    tipo: "padrao",
                    pergunta: "Observa as duas tartes cortadas em <span class='destaque-fundo'>sextos</span>.\n Que fração representa o total de fatias pintadas de laranja?",
                    imagemPergunta: SVG_FRAC_PIZZAS_11_SEXTOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "11/6",
                        "11/12",
                        "6/11",
                        "5/6"
                    ],
                    correta: "11/6"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Na reta numérica dividida em <span class='destaque-fundo-azul'>terços</span>,\n que fração corresponde ao ponto <span class='destaque-amarelo'>?</span>?",
                    imagemPergunta: SVG_RETA_8_TERCOS,
                    proporcaoPergunta: "auto",
                    dica: "O número 2 corresponde a 6/3. Conta mais duas marcas para a direita.",
                    opcoes: [
                        "8/3",
                        "8/9",
                        "2/3",
                        "7/3"
                    ],
                    correta: "8/3"
                },
                {
                    id: 113,
                    tipo: "input",
                    pergunta: "Quantos <span class='destaque-badge'>terços</span> existem ao todo em <span class='destaque-amarelo'>4 unidades inteiras</span>?",
                    dica: "Cada unidade tem 3 terços. Multiplica 4 × 3.",
                    placeholder: "Ex: 9",
                    unidade: "terços",
                    correta: ["12"]
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Qual das expressões representa a parte pintada de <span class='destaque-texto-verde'>verde</span> nas três barras?",
                    imagemPergunta: SVG_FRAC_BARRAS_2_E_MEIO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "2 + 1/2",
                        "3 + 1/2",
                        "2 + 1/6",
                        "5 + 1/2"
                    ],
                    correta: "2 + 1/2"
                },
                {
                    id: 115,
                    tipo: "dupla-opcao",
                    pergunta: "A Inês diz:\n<span class='fala-personagem'>A fração 8/8 é exatamente igual a 1 unidade inteira.</span>\n A Inês tem razão?",
                    dica: "Quando o numerador e o denominador são iguais, temos todas as partes da unidade.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 116,
                    tipo: "input",
                    pergunta: "Observa os três círculos divididos em quartos.\n Quantos <span class='destaque-badge'>quartos</span> estão pintados de rosa no total?",
                    imagemPergunta: SVG_FRAC_CIRCULOS_11_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: "Soma os quartos pintados nos três círculos: 4 + 4 + 3.",
                    placeholder: "Ex: 6",
                    unidade: "quartos",
                    correta: ["11"]
                },
                {
                    id: 117,
                    tipo: "lacuna",
                    pergunta: "A fração <span class='destaque-badge'>10/3</span> corresponde a _______ unidades inteiras mais 1/3.",
                    dica: "3 unidades inteiras correspondem a 9/3.",
                    opcoes: [
                        "3",
                        "2",
                        "4",
                        "1"
                    ],
                    correta: "3"
                },
                {
                    id: 118,
                    tipo: "input",
                    pergunta: "Na imagem tens <span class='destaque-badge'>14/10</span>.\n Quantas décimas faltam na segunda barra para completar <span class='destaque-amarelo'>2 unidades inteiras</span>?",
                    imagemPergunta: SVG_FRAC_BARRAS_14_DECIMOS,
                    proporcaoPergunta: "auto",
                    dica: "Conta os quadradinhos brancos na barra da direita (20/10 − 14/10).",
                    placeholder: "Ex: 3",
                    unidade: "décimas",
                    correta: ["6"]
                },
                {
                    id: 119,
                    tipo: "dupla-opcao",
                    pergunta: "O Tiago afirma:\n <span class='fala-personagem'>A fração 9/5 é menor do que 2 unidades inteiras.</span>\n O Tiago tem razão?",
                    dica: "2 unidades inteiras são 10/5. Como 9/5 tem menos de 10 quintos, é menor que 2.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 120,
                    tipo: "ordenar",
                    pergunta: "Ordena estas expressões da <span class='destaque-texto-vermelho'>menor</span> para a <span class='destaque-texto-verde'>maior</span>:",
                    dica: "Compara quantas unidades inteiras tem cada valor: 3/4 é menor que 1, 5/4 é 1 + 1/4 e 9/4 é 2 + 1/4.",
                    itens: [
                        { texto: "3/4" },
                        { texto: "5/4" },
                        { texto: "9/4" }
                    ],
                    correta: "3/4 | 5/4 | 9/4"
                }
            ]
        },
		
		// =====================================================================
        // NÍVEL 2: FRAÇÕES EQUIVALENTES
        // =====================================================================
        {
            id: 2,
            titulo: "Frações Equivalentes",
            subtitulo: "Descobrir frações diferentes que valem o mesmo",
            icone: criarSvgIconeMenu("equivalentes"),
            corClasse: "bg-azul",
            numQuestoes: 10,
			bannerGenerico: BANNER_FRAC_NIVEL_2,
            perguntas: [
                {
                    id: 201,
                    tipo: "input",
                    pergunta: "Observa as duas barras.\nQuantos <span class='destaque-badge'>quartos</span> equivalem a <span class='destaque-amarelo'>1/2</span>?",
                    imagemPergunta: SVG_EQ_1_2_E_2_4,
                    proporcaoPergunta: "auto",
                    dica: "Conta as partes amarelas na barra de baixo.",
                    placeholder: "Ex: 3",
                    unidade: "quartos",
                    correta: ["2"]
                },
                {
                    id: 202,
                    tipo: "input",
                    pergunta: "Observa as barras verdes.\n Quantos <span class='destaque-badge'>sextos</span> são equivalentes a <span class='destaque-amarelo'>1/3</span>?",
                    imagemPergunta: SVG_EQ_1_3_E_2_6,
                    proporcaoPergunta: "auto",
                    dica: "Multiplica o numerador e o denominador de 1/3 por 2.",
                    placeholder: "Ex: 4",
                    unidade: "sextos",
                    correta: ["2"]
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Nas duas pizzas da imagem, está representada a <span class='destaque-texto-verde'>mesma quantidade</span>.\n Que fração corresponde à pizza da direita?",
                    imagemPergunta: SVG_EQ_3_4_E_6_8,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "6/8",
                        "3/8",
                        "4/8",
                        "6/4"
                    ],
                    correta: "6/8"
                },
                {
                    id: 204,
                    tipo: "lacuna",
                    pergunta: "Completa a igualdade de frações equivalentes:\n <span class='destaque-badge'>1/2</span> = _______",
                    dica: "O numerador tem de ser exatamente metade do denominador.",
                    opcoes: [
                        "5/10",
                        "3/10",
                        "2/5",
                        "4/6"
                    ],
                    correta: "5/10"
                },
                {
                    id: 205,
                    tipo: "input",
                    pergunta: "Observa a barra roxa.\n Para obter uma fração equivalente a <span class='destaque-badge'>2/5</span> com denominador 10, qual é o numerador?",
                    imagemPergunta: SVG_EQ_2_5_E_4_10,
                    proporcaoPergunta: "auto",
                    dica: "De 5 para 10 multiplicámos por 2. Multiplica também o 2 por 2.",
                    placeholder: "Ex: 6",
                    unidade: "décimos",
                    correta: ["4"]
                },
                {
                    id: 206,
                    tipo: "dupla-opcao",
                    pergunta: "A Sofia diz:\n <span class='fala-personagem'>As frações 2/4 e 3/6 são equivalentes porque ambas representam metade.</span>\n A Sofia tem razão?",
                    dica: "2 é metade de 4, e 3 é metade de 6. Ambas valem 1/2.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Qual destas frações <span class='destaque-texto-vermelho'>NÃO</span> é equivalente a <span class='destaque-badge'>1/2</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "3/5",
                        "4/8",
                        "6/12",
                        "50/100"
                    ],
                    correta: "3/5"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    pergunta: "Observa o muro de <span class='destaque-fundo-azul'>frações equivalentes a metade</span>.\n Que grupo de frações está representado de cima para baixo?",
                    imagemPergunta: SVG_MURO_EQUIVALENTES_MEIO,
                    proporcaoPergunta: "auto",
                    dica: "Conta o total de divisões de cada barra: 2, 6 e 10.",
                    opcoes: [
                        "1/2, 3/6 e 5/10",
                        "1/2, 2/6 e 4/10",
                        "1/2, 3/4 e 5/8",
                        "2/2, 3/6 e 5/10"
                    ],
                    correta: "1/2, 3/6 e 5/10"
                },
                {
                    id: 209,
                    tipo: "input",
                    pergunta: "Descobre o número em falta para que as frações sejam equivalentes:\n <span class='destaque-badge'>3/4</span> = <span class='destaque-badge'>?/12</span>",
                    dica: "De 4 para 12 multiplicámos por 3 (4 × 3 = 12). Multiplica 3 × 3.",
                    placeholder: "Ex: 6",
                    unidade: "",
                    correta: ["9"]
                },
                {
                    id: 210,
                    tipo: "lacuna",
                    pergunta: "Se multiplicarmos o numerador e o denominador de <span class='destaque-badge'>2/3</span> por 4, obtemos _______.",
                    dica: "Calcula 2 × 4 para o numerador e 3 × 4 para o denominador.",
                    opcoes: [
                        "8/12",
                        "6/12",
                        "8/7",
                        "6/7"
                    ],
                    correta: "8/12"
                },
                {
                    id: 211,
                    tipo: "dupla-opcao",
                    pergunta: "O Gonçalo comeu <span class='destaque-badge'>2/6</span> de um bolo e a Marta comeu <span class='destaque-badge'>1/3</span> do mesmo bolo.\n Comeram a mesma quantidade?",
                    dica: "Se dividires cada terço ao meio, 1/3 transforma-se em 2/6.",
                    opcoes: ["Sim, comeram igual", "Não, comeram diferente"],
                    correta: "Sim, comeram igual"
                },
                {
                    id: 212,
                    tipo: "input",
                    pergunta: "Observa as duas barras azuis.\n Quantos <span class='destaque-badge'>nonos</span> são equivalentes a <span class='destaque-amarelo'>2/3</span>?",
                    imagemPergunta: SVG_EQ_2_3_E_6_9,
                    proporcaoPergunta: "auto",
                    dica: "Conta as partes azul-claras na barra inferior ou calcula 2 × 3.",
                    placeholder: "Ex: 4",
                    unidade: "nonos",
                    correta: ["6"]
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-texto-verde'>fração simplificada</span> (equivalente com números mais pequenos) de <span class='destaque-badge'>4/8</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "1/2",
                        "1/4",
                        "2/3",
                        "1/8"
                    ],
                    correta: "1/2"
                },
                {
                    id: 214,
                    tipo: "input",
                    pergunta: "Completa o <span class='destaque-texto-verde'>denominador</span> em falta:\n <span class='destaque-badge'>1/5 = 3/?</span>",
                    dica: "O numerador passou de 1 para 3 (× 3). Multiplica o denominador 5 por 3.",
                    placeholder: "Ex: 10",
                    unidade: "",
                    correta: ["15"]
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "A fração decimal <span class='destaque-badge'>50/100</span> é equivalente a _______.",
                    dica: "50 é metade de 100.",
                    opcoes: [
                        "1/2",
                        "1/5",
                        "1/50",
                        "5/100"
                    ],
                    correta: "1/2"
                },
                {
                    id: 216,
                    tipo: "padrao",
                    pergunta: "Observa os dois círculos.\n Que fração equivale a <span class='destaque-badge'>1/4</span> na figura da direita?",
                    imagemPergunta: SVG_EQ_1_4_E_2_8,
                    proporcaoPergunta: "auto",
                    dica: "Cada quarto foi cortado ao meio, formando oitavos.",
                    opcoes: [
                        "2/8",
                        "1/8",
                        "4/8",
                        "2/4"
                    ],
                    correta: "2/8"
                },
                {
                    id: 217,
                    tipo: "dupla-opcao",
                    pergunta: "A Beatriz diz:\n <span class='fala-personagem'>Para obter uma fração equivalente a 3/5, basta somar 2 ao numerador e ao denominador (5/7).</span>\n A Beatriz tem razão?",
                    dica: "Para criar frações equivalentes multiplicamos ou dividimos ambos os termos pelo mesmo número — nunca somamos!",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Não tem razão"
                },
                {
                    id: 218,
                    tipo: "input",
                    pergunta: "Descobre o <span class='destaque-texto-verde'>numerador</span> em falta:\n <span class='destaque-badge'>4/5</span> = <span class='destaque-badge'>?/10</span>",
                    dica: "Multiplica 4 × 2.",
                    placeholder: "Ex: 5",
                    unidade: "",
                    correta: ["8"]
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Qual destas frações é equivalente a <span class='destaque-badge'>3/10</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "30/100",
                        "3/100",
                        "10/3",
                        "13/20"
                    ],
                    correta: "30/100"
                },
                {
                    id: 220,
                    tipo: "lacuna",
                    pergunta: "Uma unidade inteira pode ser escrita como <span class='destaque-fundo-azul'>4/4</span>, <span class='destaque-fundo-azul'>6/6</span> ou _______.",
                    dica: "Quando uma fração vale 1 inteiro, o numerador e o denominador são iguais.",
                    opcoes: [
                        "10/10",
                        "1/10",
                        "10/1",
                        "5/10"
                    ],
                    correta: "10/10"
                }
            ]
        },
		
		
		// =====================================================================
        // NÍVEL 3: COMPARAR FRAÇÕES
        // =====================================================================
        {
            id: 3,
            titulo: "Comparar Frações",
            subtitulo: "Descobrir qual é a maior, a menor ou ordenar frações",
            icone: criarSvgIconeMenu("comparar"),
            corClasse: "bg-turquesa",
            numQuestoes: 10,
			bannerGenerico: BANNER_FRAC_NIVEL_3,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "Observa as duas barras divididas em quintos.\n Qual é a fração <span class='destaque-texto-vermelho'>maior</span>?",
                    imagemPergunta: SVG_COMP_2_5_E_4_5,
                    proporcaoPergunta: "auto",
                    dica: "Quando o denominador é igual, a fração maior é a que tem o maior numerador.",
                    opcoes: [
                        "4/5",
                        "2/5",
                        "São iguais",
                        "5/5"
                    ],
                    correta: "4/5"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "Observa a parte pintada em cada barra.\n Qual destas duas frações é <span class='destaque-texto-vermelho'>maior</span>?",
                    imagemPergunta: SVG_COMP_1_3_E_1_6,
                    proporcaoPergunta: "auto",
                    dica: "Um terço (1/3) ocupa o dobro do espaço de um sexto (1/6).",
                    opcoes: [
                        "1/3",
                        "1/6",
                        "São iguais",
                        "1/9"
                    ],
                    correta: "1/3"
                },
                {
                    id: 303,
                    tipo: "lacuna",
                    pergunta: "Completa com o sinal adequado:\n <span class='destaque-badge'>3/7</span> _______ <span class='destaque-badge'>5/7</span>",
                    ordemFixa: true,
                    dica: "3 sétimos são menos partes do que 5 sétimos.",
                    opcoes: [
                        "< (menor que)",
                        "> (maior que)",
                        "= (igual a)"
                    ],
                    correta: "< (menor que)"
                },
                {
                    id: 304,
                    tipo: "lacuna",
                    pergunta: "Observa as duas pizzas e completa:\n <span class='destaque-badge'>2/4</span> _______ <span class='destaque-badge'>2/8</span>",
                    imagemPergunta: SVG_COMP_PIZZAS_2_4_E_2_8,
                    proporcaoPergunta: "auto",
                    ordemFixa: true,
                    dica: "Duas fatias grandes (quartos) são maiores do que duas fatias pequenas (oitavos).",
                    opcoes: [
                        "> (maior que)",
                        "< (menor que)",
                        "= (igual a)"
                    ],
                    correta: "> (maior que)"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Qual destas frações é a <span class='destaque-texto-verde'>mais pequena</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "1/10",
                        "1/2",
                        "1/4",
                        "1/5"
                    ],
                    correta: "1/10"
                },
                {
                    id: 306,
                    tipo: "dupla-opcao",
                    pergunta: "O Diogo diz:\n <span class='fala-personagem'>1/5 é maior do que 1/3 porque o número 5 é maior do que o 3.</span>\n O Diogo tem razão?",
                    dica: "Se dividires um bolo por 5 amigos, cada fatia é mais pequena do que se dividires por 3!",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Não tem razão"
                },
                {
                    id: 307,
                    tipo: "dupla-opcao",
                    pergunta: "Observa as duas barras.\n A fração <span class='destaque-badge'>3/8</span> é maior ou menor do que metade (<span class='destaque-amarelo'>1/2</span>)?",
                    imagemPergunta: SVG_COMP_3_8_E_METADE,
                    proporcaoPergunta: "auto",
                    dica: "Metade de 8 é 4 (4/8). Como 3/8 tem apenas 3 partes, fica antes da metade.",
                    opcoes: ["Maior que 1/2", "Menor que 1/2"],
                    correta: "Menor que 1/2"
                },
                {
                    id: 308,
                    tipo: "padrao",
                    pergunta: "Qual destas frações é <span class='destaque-texto-vermelho'>maior do que 1/2</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "4/6",
                        "2/6",
                        "3/6",
                        "1/6"
                    ],
                    correta: "4/6"
                },
                {
                    id: 309,
                    tipo: "ordenar",
                    pergunta: "Ordena estas frações da <span class='destaque-texto-verde'>menor</span> para a <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Todas têm denominador 8. Ordena pelo numerador do mais pequeno para o maior.",
                    itens: [
                        { texto: "2/8" },
                        { texto: "5/8" },
                        { texto: "7/8" }
                    ],
                    correta: "2/8 | 5/8 | 7/8"
                },
                {
                    id: 310,
                    tipo: "ordenar",
                    pergunta: "Ordena estas frações da <span class='destaque-texto-verde'>menor</span> para a <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Quanto maior for o denominador, mais pequeno é cada pedaço.",
                    itens: [
                        { texto: "1/8" },
                        { texto: "1/4" },
                        { texto: "1/2" }
                    ],
                    correta: "1/8 | 1/4 | 1/2"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Na reta numérica de 0 a 1, que fração corresponde ao ponto <span class='destaque-texto-vermelho'>B</span>?",
                    imagemPergunta: SVG_RETA_COMPARAR_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: "A reta está dividida em 4 partes iguais: A = 1/4, 1/2 = 2/4 e B está logo a seguir.",
                    opcoes: [
                        "3/4",
                        "1/4",
                        "2/3",
                        "4/3"
                    ],
                    correta: "3/4"
                },
                {
                    id: 312,
                    tipo: "lacuna",
                    pergunta: "Compara usando o sinal certo:\n <span class='destaque-badge'>3/4</span> _______ <span class='destaque-badge'>3/10</span>",
                    ordemFixa: true,
                    dica: "3 quartos é quase uma unidade inteira, enquanto 3 décimos é menos de metade.",
                    opcoes: [
                        "> (maior que)",
                        "< (menor que)",
                        "= (igual a)"
                    ],
                    correta: "> (maior que)"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "A Clara bebeu <span class='destaque-badge'>3/4</span> de litro de água e o Tomás bebeu <span class='destaque-badge'>1/2</span> de litro.\n Quem bebeu mais água?",
                    dica: "1/2 litro é igual a 2/4 de litro.",
                    opcoes: [
                        "A Clara",
                        "O Tomás",
                        "Beberam o mesmo",
                        "Faltam dados"
                    ],
                    correta: "A Clara"
                },
                {
                    id: 314,
                    tipo: "dupla-opcao",
                    pergunta: "A Matilde diz:\n <span class='fala-personagem'>As frações 4/8 e 5/10 são iguais porque ambas valem metade.</span>\n A Matilde tem razão?",
                    dica: "4 é metade de 8 e 5 é metade de 10.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 315,
                    tipo: "lacuna",
                    pergunta: "Observa a barra roxa e completa:\n <span class='destaque-badge'>5/6</span> _______ <span class='destaque-badge'>1</span>",
                    imagemPergunta: SVG_COMP_5_6_E_1,
                    proporcaoPergunta: "auto",
                    ordemFixa: true,
                    dica: "Uma unidade inteira seria 6/6. Como falta 1 sexto, 5/6 é menor do que 1.",
                    opcoes: [
                        "< (menor que)",
                        "> (maior que)",
                        "= (igual a)"
                    ],
                    correta: "< (menor que)"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Qual destas frações está mais próxima de <span class='destaque-amarelo'>1 unidade inteira</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "9/10",
                        "5/10",
                        "2/10",
                        "7/10"
                    ],
                    correta: "9/10"
                },
                {
                    id: 317,
                    tipo: "ordenar",
                    pergunta: "Ordena estes números do <span class='destaque-texto-verde'>menor</span> para o <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Compara cada fração com 1/2 (metade) e com 1 (inteiro).",
                    itens: [
                        { texto: "1/4" },
                        { texto: "1/2" },
                        { texto: "1" }
                    ],
                    correta: "1/4 | 1/2 | 1"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Numa corrida, o Pedro já percorreu <span class='destaque-badge'>2/3</span> do percurso\n e o Luís percorreu <span class='destaque-badge'>2/5</span>.\n Quem vai à frente?",
                    dica: "Os numeradores são iguais (2). Ganha quem tiver fatias maiores (denominador menor).",
                    opcoes: [
                        "O Pedro",
                        "O Luís",
                        "Vão empatados",
                        "Não se pode saber"
                    ],
                    correta: "O Pedro"
                },
                {
                    id: 319,
                    tipo: "dupla-opcao",
                    pergunta: "A fração <span class='destaque-badge'>7/5</span> é maior ou menor do que <span class='destaque-amarelo'>1</span>?",
                    dica: "Como o numerador (7) é maior do que o denominador (5), ultrapassa 1 unidade.",
                    opcoes: ["Maior que 1", "Menor que 1"],
                    correta: "Maior que 1"
                },
                {
                    id: 320,
                    tipo: "ordenar",
                    pergunta: "Ordena estas frações da <span class='destaque-texto-vermelho'>maior</span> para a <span class='destaque-texto-verde'>menor</span>:",
                    dica: "Começa pela fração maior que 1 (4/3), depois a metade (1/2) e por fim 1/5.",
                    itens: [
                        { texto: "4/3" },
                        { texto: "1/2" },
                        { texto: "1/5" }
                    ],
                    correta: "4/3 | 1/2 | 1/5"
                }
            ]
        },
		
		
		
		// =====================================================================
        // NÍVEL 4: FRAÇÃO DE UMA QUANTIDADE
        // =====================================================================
        {
            id: 4,
            titulo: "Fração de uma Quantidade",
            subtitulo: "Calcular partes de conjuntos, medidas e quantidades",
            icone: criarSvgIconeMenu("quantidade"),
            corClasse: "bg-verde",
            numQuestoes: 10,
			bannerGenerico: BANNER_FRAC_NIVEL_4,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    pergunta: "Observa os <span class='destaque-badge'>12 berlindes</span> divididos em 4 grupos iguais.\n Quantos berlindes correspondem a <span class='destaque-amarelo'>1/4</span> do total?",
                    imagemPergunta: SVG_QTD_12_EM_QUARTOS,
                    proporcaoPergunta: "auto",
                    dica: "Divide 12 por 4 (ou conta quantos berlindes há num único grupo).",
                    placeholder: "Ex: 5",
                    unidade: "berlindes",
                    correta: ["3"]
                },
                {
                    id: 402,
                    tipo: "input",
                    pergunta: "Na imagem estão <span class='destaque-badge'>15 fichas</span> repartidas em 3 conjuntos iguais.\n Quantas fichas são <span class='destaque-amarelo'>1/3</span> de 15?",
                    imagemPergunta: SVG_QTD_15_EM_TERCOS,
                    proporcaoPergunta: "auto",
                    dica: "Calcula 15 ÷ 3.",
                    placeholder: "Ex: 4",
                    unidade: "fichas",
                    correta: ["5"]
                },
                {
                    id: 403,
                    tipo: "input",
                    pergunta: "Quanto é <span class='destaque-badge'>1/2</span> de <span class='destaque-amarelo'>24</span>?",
                    dica: "Calcular 1/2 é o mesmo que dividir por 2.",
                    placeholder: "Ex: 10",
                    unidade: "",
                    correta: ["12"]
                },
                {
                    id: 404,
                    tipo: "input",
                    pergunta: "A caixa tem <span class='destaque-badge'>20 bombons</span> organizados em 4 colunas iguais.\n Se comeres <span class='destaque-amarelo'>3/4</span> dos bombons, quantos bombons comes?",
                    imagemPergunta: SVG_QTD_20_BOMBONS,
                    proporcaoPergunta: "auto",
                    dica: "Primeiro descobre 1/4 de 20 (20 ÷ 4 = 5). Depois multiplica esse valor por 3.",
                    placeholder: "Ex: 10",
                    unidade: "bombons",
                    correta: ["15"]
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Numa turma de <span class='destaque-badge'>25 alunos</span>,\n <span class='destaque-amarelo'>1/5</span> vai à biblioteca.\n Quantos alunos vão à biblioteca?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 alunos",
                        "4 alunos",
                        "10 alunos",
                        "20 alunos"
                    ],
                    correta: "5 alunos"
                },
                {
                    id: 406,
                    tipo: "dupla-opcao",
                    pergunta: "O Afonso diz:\n <span class='fala-personagem'>1/4 de 16 euros são 4 euros.</span>\n O Afonso tem razão?",
                    dica: "Divide 16 por 4: 4 × 4 = 16.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 407,
                    tipo: "input",
                    pergunta: "Observa as <span class='destaque-badge'>10 peças</span> divididas em 5 grupos iguais.\n Quantas peças correspondem a <span class='destaque-amarelo'>2/5</span> do total?",
                    imagemPergunta: SVG_QTD_10_EM_QUINTOS,
                    proporcaoPergunta: "auto",
                    dica: "Cada quinto tem 2 peças (10 ÷ 5 = 2). Junta 2 grupos iguais.",
                    placeholder: "Ex: 6",
                    unidade: "peças",
                    correta: ["4"]
                },
                {
                    id: 408,
                    tipo: "input",
                    pergunta: "Quanto é <span class='destaque-badge'>1/10</span> de <span class='destaque-amarelo'>70</span>?",
                    dica: "Para calcular 1/10 de um número, basta dividi-lo por 10.",
                    placeholder: "Ex: 10",
                    unidade: "",
                    correta: ["7"]
                },
                {
                    id: 409,
                    tipo: "padrao",
                    pergunta: "A Leonor tinha <span class='destaque-badge'>30 €</span> e gastou <span class='destaque-amarelo'>1/3</span> num livro.\n Quanto custou o livro?",
                    dica: "Divide 30 por 3.",
                    opcoes: [
                        "10 €",
                        "3 €",
                        "15 €",
                        "20 €"
                    ],
                    correta: "10 €"
                },
                {
                    id: 410,
                    tipo: "lacuna",
                    pergunta: "Para calcular <span class='destaque-badge'>3/5</span> de 20,\n primeiro dividimos 20 por 5\n e depois multiplicamos o resultado por _______.",
                    dica: "O denominador (5) indica em quantas partes dividimos; o numerador indica quantas partes tomamos.",
                    opcoes: [
                        "3",
                        "5",
                        "2",
                        "4"
                    ],
                    correta: "3"
                },
                {
                    id: 411,
                    tipo: "input",
                    pergunta: "Sabendo que 1 hora tem <span class='destaque-badge'>60 minutos</span>, quantos minutos tem <span class='destaque-fundo-azul'>1/4 de hora</span>?",
                    imagemPergunta: SVG_QTD_HORA_60_MIN,
                    proporcaoPergunta: "auto",
                    dica: "Divide 60 minutos em 4 partes iguais (60 ÷ 4).",
                    placeholder: "Ex: 20",
                    unidade: "minutos",
                    correta: ["15"]
                },
                {
                    id: 412,
                    tipo: "input",
                    pergunta: "Um saco tem <span class='destaque-badge'>40 rebuçados</span>.\n Quantos rebuçados são <span class='destaque-fundo'>3/10</span> do saco?",
                    dica: "Primeiro calcula 1/10 de 40 (40 ÷ 10 = 4). Depois multiplica por 3.",
                    placeholder: "Ex: 10",
                    unidade: "rebuçados",
                    correta: ["12"]
                },
                {
                    id: 413,
                    tipo: "dupla-opcao",
                    pergunta: "A Alice tem <span class='destaque-badge'>18 lápis</span> e deu <span class='destaque-amarelo'>1/2</span> ao irmão.\n O Vasco tem <span class='destaque-badge'>20 lápis</span> e deu <span class='destaque-amarelo'>1/4</span> à irmã.\n Deram a mesma quantidade de lápis?",
                    dica: "1/2 de 18 são 9 lápis. 1/4 de 20 são 5 lápis.",
                    opcoes: ["Sim, deram igual", "Não, deram diferente"],
                    correta: "Não, deram diferente"
                },
                {
                    id: 414,
                    tipo: "padrao",
                    pergunta: "Uma garrafa leva <span class='destaque-badge'>1000 ml</span> (1 litro) de sumo.\n Quantos mililitros correspondem a <span class='destaque-fundo'>3/4</span> da garrafa?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "750 ml",
                        "250 ml",
                        "500 ml",
                        "300 ml"
                    ],
                    correta: "750 ml"
                },
                {
                    id: 415,
                    tipo: "input",
                    pergunta: "Observa os <span class='destaque-badge'>18 cromos</span> divididos em 3 grupos iguais.\n Quantos cromos são <span class='destaque-amarelo'>2/3</span> do total?",
                    imagemPergunta: SVG_QTD_18_EM_TERCOS,
                    proporcaoPergunta: "auto",
                    dica: "Cada grupo tem 6 cromos (18 ÷ 3 = 6). Junta 2 grupos iguais.",
                    placeholder: "Ex: 9",
                    unidade: "cromos",
                    correta: ["12"]
                },
                {
                    id: 416,
                    tipo: "input",
                    pergunta: "Num jardim há <span class='destaque-badge'>32 flores</span> e <span class='destaque-badge'>1/8</span> são margaridas.\n Quantas margaridas há no jardim?",
                    dica: "Divide 32 por 8 (8 × 4 = 32).",
                    placeholder: "Ex: 6",
                    unidade: "margaridas",
                    correta: ["4"]
                },
                {
                    id: 417,
                    tipo: "padrao",
                    pergunta: "Se <span class='destaque-badge'>1/3</span> de uma caixa tem <span class='destaque-fundo-azul'>7 bolachas</span>,\n quantas bolachas tem a caixa inteira?",
                    dica: "A caixa inteira tem 3 terços iguais: 3 × 7.",
                    opcoes: [
                        "21 bolachas",
                        "14 bolachas",
                        "10 bolachas",
                        "28 bolachas"
                    ],
                    correta: "21 bolachas"
                },
                {
                    id: 418,
                    tipo: "input",
                    pergunta: "Quanto é <span class='destaque-badge'>2/4</span> de <span class='destaque-amarelo'>36</span>?",
                    dica: "2/4 é equivalente a metade (1/2). Calcula metade de 36.",
                    placeholder: "Ex: 12",
                    unidade: "",
                    correta: ["18"]
                },
                {
                    id: 419,
                    tipo: "lacuna",
                    pergunta: "Se <span class='destaque-badge'>1/5</span> de um percurso são <span class='destaque-fundo-azul'>6 km</span>,\n o percurso completo tem _______ km.",
                    dica: "O percurso completo corresponde a 5 quintos: 5 × 6.",
                    opcoes: [
                        "30",
                        "25",
                        "11",
                        "35"
                    ],
                    correta: "30"
                },
                {
                    id: 420,
                    tipo: "ordenar",
                    pergunta: "Ordena estas quantidades da <span class='destaque-texto-verde'>menor</span> para a <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Calcula cada uma: 1/4 de 20 = 5, 1/2 de 16 = 8 e 2/3 de 15 = 10.",
                    itens: [
                        { texto: "1/4 de 20" },
                        { texto: "1/2 de 16" },
                        { texto: "2/3 de 15" }
                    ],
                    correta: "1/4 de 20 | 1/2 de 16 | 2/3 de 15"
                }
            ]
        }		
    ]
};