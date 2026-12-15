// =============================================================================
// HELPERS PARA GERAR DATA URIs SVG LIMPOS E NÍTIDOS
// =============================================================================
function criarSvgDataUri(largura, altura, conteudoSvg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}">${conteudoSvg}</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function criarSvgIconeMenu(tipo) {
    const icones = {
        // 1. Reta numérica com salto de arredondamento para o marco mais próximo
        naturais: `
            <rect x="8" y="10" width="64" height="44" rx="12" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.5"/>
            <line x1="16" y1="40" x2="64" y2="40" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>
            <line x1="20" y1="35" x2="20" y2="45" stroke="#1E3A8A" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="40" y1="36" x2="40" y2="44" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
            <line x1="60" y1="34" x2="60" y2="46" stroke="#1E3A8A" stroke-width="3" stroke-linecap="round"/>
            <circle cx="47" cy="40" r="4.5" fill="#F43F5E" stroke="#881337" stroke-width="2"/>
            <circle cx="60" cy="40" r="5" fill="#FACC15" stroke="#854D0E" stroke-width="2"/>
            <path d="M 47 32 Q 53.5 21 59 31" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="56,31 61,33 61,27" fill="#10B981"/>
        `,
        // 2. Bloco inteiro e décimas com seta de arredondamento à unidade
        decimais: `
            <rect x="8" y="10" width="64" height="44" rx="12" fill="#ECFDF5" stroke="#064E3B" stroke-width="2.5"/>
            <!-- Barra partida (3,8) à esquerda -->
            <rect x="15" y="18" width="16" height="28" rx="4" fill="#34D399" stroke="#064E3B" stroke-width="2"/>
            <line x1="15" y1="25" x2="31" y2="25" stroke="#064E3B" stroke-width="1.5"/>
            <line x1="15" y1="32" x2="31" y2="32" stroke="#064E3B" stroke-width="1.5"/>
            <line x1="15" y1="39" x2="31" y2="39" stroke="#064E3B" stroke-width="1.5"/>
            <rect x="15" y="18" width="16" height="7" rx="2" fill="#FEF08A" stroke="#064E3B" stroke-width="1.5"/>
            <!-- Seta aproximação -->
            <path d="M 35 32 L 45 32" stroke="#059669" stroke-width="3" stroke-linecap="round"/>
            <polygon points="43,27 49,32 43,37" fill="#059669"/>
            <!-- Unidade completa à direita -->
            <rect x="52" y="18" width="14" height="28" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="2"/>
            <circle cx="59" cy="32" r="2.5" fill="#854D0E"/>
        `,
        // 3. Símbolo ≈ e sinais + / − bem proporcionados e centrados
        operacoes: `
            <circle cx="25" cy="32" r="16" fill="#F59E0B" stroke="#78350F" stroke-width="2.5"/>
            <path d="M 18 29 Q 21.5 25 25 29 T 32 29" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
            <path d="M 18 36 Q 21.5 32 25 36 T 32 36" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
            <rect x="44" y="14" width="28" height="36" rx="9" fill="#FEF3C7" stroke="#78350F" stroke-width="2.5"/>
            <line x1="58" y1="20" x2="58" y2="28" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
            <line x1="54" y1="24" x2="62" y2="24" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
            <line x1="51" y1="34" x2="65" y2="34" stroke="#FDE68A" stroke-width="1.5"/>
            <line x1="54" y1="41" x2="62" y2="41" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
        `,
        // 4. Etiqueta de preço com moeda de Euro e símbolo ≈
        compras: `
            <path d="M 12 22 L 24 14 L 66 14 C 69 14 71 16 71 19 L 71 45 C 71 48 69 50 66 50 L 24 50 L 12 42 Z" fill="#8B5CF6" stroke="#3B0764" stroke-width="2.5" stroke-linejoin="round"/>
            <circle cx="21" cy="32" r="3" fill="#FFFFFF" stroke="#3B0764" stroke-width="2"/>
            <circle cx="53" cy="32" r="12" fill="#FACC15" stroke="#854D0E" stroke-width="2.2"/>
            <text x="53" y="37.5" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#78350F" text-anchor="middle">€</text>
            <path d="M 29 29 Q 32 26 35 29 T 39 29" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M 29 35 Q 32 32 35 35 T 39 35" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        `
    };
    return criarSvgDataUri(80, 64, icones[tipo] || icones.naturais);
}

// Helper para desenhar uma reta numérica de arredondamento entre dois extremos (sem destacar o vencedor)
function desenharRetaArredondamento(esq, meio, dir, valorTexto, posPercentual, corFundo = "#EFF6FF", corBorda = "#BFDBFE") {
    const xEsq = 65;
    const xDir = 395;
    const xMeio = (xEsq + xDir) / 2;
    const xPonto = xEsq + (xDir - xEsq) * posPercentual;

    return criarSvgDataUri(460, 175, `
        <rect x="10" y="10" width="440" height="155" rx="18" fill="${corFundo}" stroke="${corBorda}" stroke-width="2"/>
        <!-- Linha principal -->
        <line x1="${xEsq}" y1="102" x2="${xDir}" y2="102" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Extremo esquerdo -->
        <line x1="${xEsq}" y1="86" x2="${xEsq}" y2="118" stroke="#1E293B" stroke-width="3"/>
        <text x="${xEsq}" y="142" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="middle">${esq}</text>
        <!-- Ponto médio -->
        <line x1="${xMeio}" y1="91" x2="${xMeio}" y2="113" stroke="#64748B" stroke-width="2.2" stroke-dasharray="3 2"/>
        <text x="${xMeio}" y="142" font-family="Roboto, sans-serif" font-size="12.5" font-weight="700" fill="#64748B" text-anchor="middle">${meio}</text>
        <!-- Extremo direito -->
        <line x1="${xDir}" y1="86" x2="${xDir}" y2="118" stroke="#1E293B" stroke-width="3"/>
        <text x="${xDir}" y="142" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="middle">${dir}</text>
        <!-- Balão do número a arredondar -->
        <rect x="${xPonto - 46}" y="28" width="92" height="32" rx="10" fill="#FFFFFF" stroke="#EC4899" stroke-width="2.5"/>
        <text x="${xPonto}" y="49" font-family="Roboto, sans-serif" font-size="15" font-weight="900" fill="#BE185D" text-anchor="middle">${valorTexto}</text>
        <line x1="${xPonto}" y1="60" x2="${xPonto}" y2="92" stroke="#EC4899" stroke-width="2.2" stroke-dasharray="3 2"/>
        <circle cx="${xPonto}" cy="102" r="9" fill="#EC4899" stroke="#FFFFFF" stroke-width="2.5"/>
    `);
}

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 1 (ARREDONDAR NÚMEROS NATURAIS)
// =============================================================================
const SVG_ARR_368_DEZENA = desenharRetaArredondamento("360", "365", "370", "368", 0.80, "#EFF6FF", "#BFDBFE");
const SVG_ARR_742_CENTENA = desenharRetaArredondamento("700", "750", "800", "742", 0.42, "#FFFBEB", "#FDE68A");
const SVG_ARR_4820_MILHAR = desenharRetaArredondamento("4 000", "4 500", "5 000", "4 820", 0.82, "#F0FDF4", "#BBF7D0");
const SVG_ARR_23400_DEZ_MILHAR = desenharRetaArredondamento("20 000", "25 000", "30 000", "23 400", 0.34, "#FDF2F8", "#FBCFE8");
const SVG_ARR_672000_CENT_MILHAR = desenharRetaArredondamento("600 000", "650 000", "700 000", "672 000", 0.72, "#F5F3FF", "#DDD6FE");
const SVG_ARR_8500_MILHAR = desenharRetaArredondamento("8 000", "8 500", "9 000", "8 500", 0.50, "#FFF7ED", "#FED7AA");

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 2 (ARREDONDAR DECIMAIS)
// =============================================================================
const SVG_DEC_3_8_UNIDADE = desenharRetaArredondamento("3", "3,5", "4", "3,8", 0.80, "#F0FDF4", "#BBF7D0");
const SVG_DEC_6_2_UNIDADE = desenharRetaArredondamento("6", "6,5", "7", "6,2", 0.20, "#EFF6FF", "#BFDBFE");
const SVG_DEC_4_76_DECIMA = desenharRetaArredondamento("4,7", "4,75", "4,8", "4,76", 0.60, "#FFFBEB", "#FDE68A");
const SVG_DEC_9_13_DECIMA = desenharRetaArredondamento("9,1", "9,15", "9,2", "9,13", 0.30, "#FDF2F8", "#FBCFE8");
const SVG_DEC_12_5_UNIDADE = desenharRetaArredondamento("12", "12,5", "13", "12,5", 0.50, "#F5F3FF", "#DDD6FE");
const SVG_DEC_0_48_DECIMA = desenharRetaArredondamento("0,4", "0,45", "0,5", "0,48", 0.80, "#FFF7ED", "#FED7AA");

// Helper para desenhar cartões de estimativa de somas e diferenças (sem mostrar o resultado)
function desenharCartaoEstimativa(parcela1, sinal, parcela2, instrucaoOrdem, corFundo = "#FFFBEB", corBorda = "#FDE68A") {
    return criarSvgDataUri(460, 165, `
        <rect x="10" y="10" width="440" height="145" rx="18" fill="${corFundo}" stroke="${corBorda}" stroke-width="2"/>
        <!-- Etiqueta superior -->
        <rect x="95" y="22" width="270" height="26" rx="13" fill="#1E3A8A"/>
        <text x="230" y="39" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#FDE047" text-anchor="middle">${instrucaoOrdem}</text>
        <!-- Cartão Parcela 1 -->
        <rect x="35" y="64" width="145" height="68" rx="14" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2.5"/>
        <text x="107.5" y="106" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#1E3A8A" text-anchor="middle">${parcela1}</text>
        <!-- Operador -->
        <circle cx="212" cy="98" r="18" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="212" y="106" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#FFFFFF" text-anchor="middle">${sinal}</text>
        <!-- Cartão Parcela 2 -->
        <rect x="244" y="64" width="145" height="68" rx="14" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2.5"/>
        <text x="316.5" y="106" font-family="Roboto, sans-serif" font-size="22" font-weight="900" fill="#1E3A8A" text-anchor="middle">${parcela2}</text>
        <!-- Símbolo ≈ ? -->
        <text x="418" y="105" font-family="Roboto, sans-serif" font-size="20" font-weight="900" fill="#BE185D" text-anchor="middle">≈ ?</text>
    `);
}

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 3 (ESTIMAR SOMAS E DIFERENÇAS)
// =============================================================================
const SVG_EST_398_204 = desenharCartaoEstimativa("398", "+", "204", "ARREDONDA À CENTENA", "#FFFBEB", "#FDE68A");
const SVG_EST_712_289 = desenharCartaoEstimativa("712", "−", "289", "ARREDONDA À CENTENA", "#EFF6FF", "#BFDBFE");
const SVG_EST_4890_3120 = desenharCartaoEstimativa("4 890", "+", "3 120", "ARREDONDA AO MILHAR", "#F0FDF4", "#BBF7D0");
const SVG_EST_8240_2910 = desenharCartaoEstimativa("8 240", "−", "2 910", "ARREDONDA AO MILHAR", "#FDF2F8", "#FBCFE8");
const SVG_EST_6_8_4_1 = desenharCartaoEstimativa("6,8", "+", "4,1", "ARREDONDA À UNIDADE", "#F5F3FF", "#DDD6FE");
const SVG_EST_15_2_5_9 = desenharCartaoEstimativa("15,2", "−", "5,9", "ARREDONDA À UNIDADE", "#FFF7ED", "#FED7AA");

// Helper para desenhar talões de compras / etiquetas de preços com orçamento (sem calcular o total)
function desenharCartaoCompras(itens, notaOrcamento = "", corFundo = "#F5F3FF", corBorda = "#DDD6FE") {
    const linhasItens = itens.map((item, i) => {
        const y = 52 + i * 32;
        return `
            <rect x="42" y="${y - 20}" width="376" height="26" rx="7" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
            <text x="56" y="${y - 3}" font-family="Roboto, sans-serif" font-size="13.5" font-weight="700" fill="#1E293B">${item.nome}</text>
            <text x="404" y="${y - 3}" font-family="Roboto, sans-serif" font-size="14" font-weight="900" fill="#4C1D95" text-anchor="end">${item.preco}</text>
        `;
    }).join("");

    const yRodape = 52 + itens.length * 32;
    const alturaTotal = notaOrcamento ? yRodape + 38 : yRodape + 14;

    const rodapeHtml = notaOrcamento ? `
        <rect x="90" y="${yRodape - 4}" width="280" height="28" rx="14" fill="#1E3A8A"/>
        <text x="230" y="${yRodape + 14}" font-family="Roboto, sans-serif" font-size="12.5" font-weight="800" fill="#FDE047" text-anchor="middle">${notaOrcamento}</text>
    ` : "";

    return criarSvgDataUri(460, alturaTotal, `
        <rect x="10" y="10" width="440" height="${alturaTotal - 20}" rx="18" fill="${corFundo}" stroke="${corBorda}" stroke-width="2"/>
        <text x="230" y="30" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#6D28D9" text-anchor="middle" letter-spacing="1">LISTA DE COMPRAS</text>
        ${linhasItens}
        ${rodapeHtml}
    `);
}

// =============================================================================
// ILUSTRAÇÕES SVG PREMIUM — NÍVEL 4 (ESTIMATIVAS NAS COMPRAS)
// =============================================================================
const SVG_COMP_CADERNO_MOCHILA = desenharCartaoCompras([
    { nome: "Caderno agrafado", preco: "2,95 €" },
    { nome: "Mochila escolar", preco: "19,80 €" }
], "ARREDONDA AO EURO MAIS PRÓXIMO", "#F5F3FF", "#DDD6FE");

const SVG_COMP_FRUTA_PADARIA = desenharCartaoCompras([
    { nome: "Saco de maçãs", preco: "3,15 €" },
    { nome: "Caixa de bolachas", preco: "1,90 €" },
    { nome: "Sumo natural", preco: "2,10 €" }
], "ORÇAMENTO: NOTA DE 10 €", "#FFFBEB", "#FDE68A");

const SVG_COMP_BRINQUEDOS = desenharCartaoCompras([
    { nome: "Jogo de tabuleiro", preco: "14,90 €" },
    { nome: "Puzzle 500 peças", preco: "8,85 €" }
], "ORÇAMENTO: 20 €", "#FDF2F8", "#FBCFE8");

const SVG_COMP_LIVRARIA = desenharCartaoCompras([
    { nome: "Livro de aventuras", preco: "11,85 €" },
    { nome: "Estojo de lápis", preco: "4,95 €" },
    { nome: "Borracha", preco: "0,90 €" }
], "PAGAMENTO COM NOTA DE 20 €", "#EFF6FF", "#BFDBFE");

const SVG_COMP_DESPORTO = desenharCartaoCompras([
    { nome: "Bola de futebol", preco: "12,10 €" },
    { nome: "Garrafa térmica", preco: "7,95 €" }
], "ARREDONDA AO EURO MAIS PRÓXIMO", "#F0FDF4", "#BBF7D0");

const SVG_COMP_LANCHE = desenharCartaoCompras([
    { nome: "Sandes mista", preco: "2,85 €" },
    { nome: "Iogurte líquido", preco: "1,15 €" },
    { nome: "Peça de fruta", preco: "0,95 €" }
], "ORÇAMENTO: 5 €", "#FFF7ED", "#FED7AA");



// =============================================================================
// BANNERS GENÉRICOS POR NÍVEL (APENAS PC LARGO QUANDO NÃO HÁ IMAGEM ESPECÍFICA)
// =============================================================================
const BANNER_NIVEL_1_NATURAIS = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#1E3A8A" text-anchor="middle" letter-spacing="0.5">REGRA DO ARREDONDAMENTO</text>
    <!-- Cartão Esquerda: 0, 1, 2, 3, 4 -->
    <rect x="26" y="42" width="188" height="66" rx="12" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2"/>
    <text x="120" y="67" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#2563EB" text-anchor="middle">0 • 1 • 2 • 3 • 4</text>
    <text x="120" y="92" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">⬅ Mantém (menor)</text>
    <!-- Cartão Direita: 5, 6, 7, 8, 9 -->
    <rect x="246" y="42" width="188" height="66" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
    <text x="340" y="67" font-family="Roboto, sans-serif" font-size="16" font-weight="900" fill="#059669" text-anchor="middle">5 • 6 • 7 • 8 • 9</text>
    <text x="340" y="92" font-family="Roboto, sans-serif" font-size="12" font-weight="800" fill="#065F46" text-anchor="middle">Sobe (+1) ➡</text>
`);

const BANNER_NIVEL_2_DECIMAIS = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#065F46" text-anchor="middle" letter-spacing="0.5">ESCALA DAS DÉCIMAS</text>
    <line x1="45" y1="74" x2="415" y2="74" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="74" r="6" fill="#3B82F6"/>
    <text x="45" y="98" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#1E3A8A" text-anchor="middle">,0</text>
    <line x1="230" y1="62" x2="230" y2="86" stroke="#F59E0B" stroke-width="3"/>
    <text x="230" y="102" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#B45309" text-anchor="middle">,5 (meio → sobe)</text>
    <circle cx="415" cy="74" r="6" fill="#10B981"/>
    <text x="415" y="98" font-family="Roboto, sans-serif" font-size="12" font-weight="900" fill="#065F46" text-anchor="middle">+1</text>
`);

const BANNER_NIVEL_3_OPERACOES = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#92400E" text-anchor="middle" letter-spacing="0.5">ESTRATÉGIA DE ESTIMATIVA</text>
    <rect x="34" y="45" width="115" height="58" rx="12" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
    <text x="91.5" y="71" font-family="Roboto, sans-serif" font-size="12.5" font-weight="900" fill="#1E3A8A" text-anchor="middle">1.º PASSO</text>
    <text x="91.5" y="90" font-family="Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#475569" text-anchor="middle">Arredondar</text>
    <text x="172" y="80" font-family="Roboto, sans-serif" font-size="20" font-weight="900" fill="#F59E0B" text-anchor="middle">➔</text>
    <rect x="195" y="45" width="115" height="58" rx="12" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2"/>
    <text x="252.5" y="71" font-family="Roboto, sans-serif" font-size="12.5" font-weight="900" fill="#1E3A8A" text-anchor="middle">2.º PASSO</text>
    <text x="252.5" y="90" font-family="Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#475569" text-anchor="middle">Calcular (+ / −)</text>
    <text x="333" y="80" font-family="Roboto, sans-serif" font-size="20" font-weight="900" fill="#F59E0B" text-anchor="middle">≈</text>
    <rect x="355" y="45" width="75" height="58" rx="12" fill="#1E3A8A"/>
    <text x="392.5" y="81" font-family="Roboto, sans-serif" font-size="18" font-weight="900" fill="#FDE047" text-anchor="middle">≈ ?</text>
`);

const BANNER_NIVEL_4_COMPRAS = criarSvgDataUri(460, 130, `
    <rect x="8" y="8" width="444" height="114" rx="18" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
    <text x="230" y="30" font-family="Roboto, sans-serif" font-size="11.5" font-weight="900" fill="#5B21B6" text-anchor="middle" letter-spacing="0.5">ESTIMATIVA AO EURO MAIS PRÓXIMO</text>
    <rect x="44" y="45" width="160" height="58" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
    <text x="124" y="71" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#4C1D95" text-anchor="middle">00 cênt. a 49 cênt.</text>
    <text x="124" y="90" font-family="Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#475569" text-anchor="middle">Mantém o euro</text>
    <rect x="256" y="45" width="160" height="58" rx="12" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="2"/>
    <text x="336" y="71" font-family="Roboto, sans-serif" font-size="13" font-weight="900" fill="#4C1D95" text-anchor="middle">50 cênt. a 99 cênt.</text>
    <text x="336" y="90" font-family="Roboto, sans-serif" font-size="11.5" font-weight="700" fill="#059669" text-anchor="middle">Sobe 1 euro (+1 €)</text>
`);




// =============================================================================
// CONFIGURAÇÃO DO JOGO: ARREDONDAMENTOS E ESTIMATIVAS
// =============================================================================
const CONFIG_JOGO = {
    id: "matematica-4ano-estimativas",
    titulo: "Arredondamentos e Estimativas",
    subtituloMenu: "Arredonda números grandes e decimais e estima resultados!",
    cooldownDica: 3,
    niveis: [
        // =====================================================================
        // NÍVEL 1: ARREDONDAR NÚMEROS GRANDES (ATÉ 1 000 000)
        // =====================================================================
        {
            id: 1,
            titulo: "Arredondar Números Grandes",
            subtitulo: "Arredondar à dezena, centena ou milhar mais próximo",
            icone: criarSvgIconeMenu("naturais"),
            corClasse: "bg-laranja",
            numQuestoes: 10,
			bannerGenerico: BANNER_NIVEL_1_NATURAIS,
            perguntas: [
                {
                    id: 101,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda o número <span class='destaque-badge'>368</span> à <span class='destaque-amarelo'>dezena</span> mais próxima.",
                    imagemPergunta: SVG_ARR_368_DEZENA,
                    proporcaoPergunta: "auto",
                    dica: "368 está entre 360 e 370. Como o algarismo das unidades é 8, fica mais perto de 370.",
                    placeholder: "Ex: 350",
                    unidade: "",
                    correta: ["370"]
                },
                {
                    id: 102,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda o número <span class='destaque-badge'>742</span> à <span class='destaque-amarelo'>centena</span> mais próxima.",
                    imagemPergunta: SVG_ARR_742_CENTENA,
                    proporcaoPergunta: "auto",
                    dica: "742 está antes do ponto médio (750), por isso está mais próximo de 700.",
                    placeholder: "Ex: 600",
                    unidade: "",
                    correta: ["700"]
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Qual é o arredondamento de <span class='destaque-badge'>4 820</span> à <span class='destaque-amarelo'>unidade de milhar</span> mais próxima?",
                    imagemPergunta: SVG_ARR_4820_MILHAR,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 000",
                        "4 000",
                        "4 800",
                        "6 000"
                    ],
                    correta: "5 000"
                },
                {
                    id: 104,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>524</span> à <span class='destaque-amarelo'>dezena</span> mais próxima.",
                    dica: "524 está entre 520 e 530. Olha para o algarismo das unidades (4).",
                    placeholder: "Ex: 500",
                    unidade: "",
                    correta: ["520"]
                },
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Um estádio recebeu <span class='destaque-badge'>23 400</span> espetadores.\n Arredondando à <span class='destaque-amarelo'>dezena de milhar</span> mais próxima, quantos espetadores estiveram no estádio?",
                    imagemPergunta: SVG_ARR_23400_DEZ_MILHAR,
                    proporcaoPergunta: "auto",
                    dica: "23 400 está entre 20 000 e 30 000, mais perto de 20 000.",
                    opcoes: [
                        "20 000",
                        "30 000",
                        "23 000",
                        "25 000"
                    ],
                    correta: "20 000"
                },
                {
                    id: 106,
                    tipo: "dupla-opcao",
                    pergunta: "A Mariana diz:\n <span class='fala-personagem'>«Quando um número está exatamente a meio (como 8 500 entre 8 000 e 9 000), arredondamos por convenção para cima (9 000).»</span>\n A Mariana tem razão?",
                    imagemPergunta: SVG_ARR_8500_MILHAR,
                    proporcaoPergunta: "auto",
                    dica: "Quando o algarismo seguinte é 5 (exatamente a meio), arredonda-se sempre para o valor maior.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 107,
                    tipo: "input",
                    pergunta: "Arredonda o número <span class='destaque-badge'>1 289</span> à <span class='destaque-amarelo'>centena</span> mais próxima.",
                    dica: "1 289 está entre 1 200 e 1 300. Como 89 é maior que 50, fica mais perto de 1 300.",
                    placeholder: "Ex: 1000",
                    unidade: "",
                    correta: ["1300", "1 300"]
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Uma cidade tem <span class='destaque-badge'>672 000</span> habitantes.\n Qual é o arredondamento à <span class='destaque-amarelo'>centena de milhar</span> mais próxima?",
                    imagemPergunta: SVG_ARR_672000_CENT_MILHAR,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "700 000",
                        "600 000",
                        "670 000",
                        "800 000"
                    ],
                    correta: "700 000"
                },
                {
                    id: 109,
                    tipo: "lacuna",
                    pergunta: "O número <span class='destaque-badge'>3 190</span> arredondado à <span class='destaque-fundo-azul'>unidade de milhar</span> mais próxima é _______.",
                    dica: "3 190 está entre 3 000 e 4 000, muito próximo de 3 000.",
                    opcoes: [
                        "3 000",
                        "4 000",
                        "3 200",
                        "2 000"
                    ],
                    correta: "3 000"
                },
                {
                    id: 110,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>95</span> à <span class='destaque-amarelo'>dezena</span> mais próxima.",
                    dica: "95 está exatamente a meio entre 90 e 100, por isso arredonda para cima.",
                    placeholder: "Ex: 80",
                    unidade: "",
                    correta: ["100"]
                },
                {
                    id: 111,
                    tipo: "padrao",
                    pergunta: "Qual destes números arredonda para <span class='destaque-amarelo'>400</span> quando arredondado à <span class='destaque-fundo-azul'>centena</span> mais próxima?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "378",
                        "329",
                        "465",
                        "295"
                    ],
                    correta: "378"
                },
                {
                    id: 112,
                    tipo: "dupla-opcao",
                    pergunta: "O Miguel diz:\n <span class='fala-personagem'>«Arredondar 45 200 à dezena de milhar mais próxima dá 50 000.»</span>\n O Miguel tem razão?",
                    dica: "45 200 está acima do ponto médio (45 000), por isso está mais perto de 50 000.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 113,
                    tipo: "input",
                    pergunta: "Uma montanha tem <span class='destaque-badge'>2 351 m</span> de altitude.\n Qual é a altitude arredondada à <span class='destaque-amarelo'>centena</span> mais próxima?",
                    dica: "2 351 está entre 2 300 e 2 400. Como 51 passa de 50, arredonda para 2 400.",
                    placeholder: "Ex: 2000",
                    unidade: "m",
                    correta: ["2400", "2 400"]
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Qual é o arredondamento de <span class='destaque-badge'>148 900</span> à <span class='destaque-amarelo'>centena de milhar</span> mais próxima?",
                    dica: "148 900 ainda não chegou a 150 000, por isso fica mais perto de 100 000.",
                    opcoes: [
                        "100 000",
                        "200 000",
                        "150 000",
                        "140 000"
                    ],
                    correta: "100 000"
                },
                {
                    id: 115,
                    tipo: "lacuna",
                    pergunta: "O número <span class='destaque-badge'>6 499</span> está mais próximo de _______ do que de 7 000.",
                    dica: "6 499 fica mesmo antes da metade (6 500).",
                    opcoes: [
                        "6 000",
                        "7 500",
                        "5 500",
                        "5 000"
                    ],
                    correta: "6 000"
                },
                {
                    id: 116,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>813</span> à <span class='destaque-amarelo'>dezena</span> mais próxima.",
                    dica: "813 está entre 810 e 820.",
                    placeholder: "Ex: 800",
                    unidade: "",
                    correta: ["810"]
                },
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Qual destes números <span class='destaque-texto-vermelho'>NÃO</span> arredonda para <span class='destaque-amarelo'>5 000</span> à unidade de milhar mais próxima?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 610",
                        "4 750",
                        "5 120",
                        "4 500"
                    ],
                    correta: "5 610"
                },
                {
                    id: 118,
                    tipo: "dupla-opcao",
                    pergunta: "A Laura afirmou:\n <span class='fala-personagem'>«39 800 arredondado à dezena de milhar mais próxima é 40 000.»</span>\n A Laura tem razão?",
                    dica: "39 800 está a apenas 200 unidades de 40 000.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 119,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>9 960</span> à <span class='destaque-amarelo'>centena</span> mais próxima.",
                    dica: "9 960 está entre 9 900 e 10 000.",
                    placeholder: "Ex: 9000",
                    unidade: "",
                    correta: ["10000", "10 000"]
                },
                {
                    id: 120,
                    tipo: "ordenar",
                    pergunta: "Ordena estes números (arredondados à <span class='destaque-fundo-azul'>centena</span> mais próxima) do <span class='destaque-texto-verde'>menor</span> para o <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Arredonda primeiro cada um: 280 → 300, 120 → 100 e 490 → 500.",
                    itens: [
                        { texto: "120 (≈ 100)" },
                        { texto: "280 (≈ 300)" },
                        { texto: "490 (≈ 500)" }
                    ],
                    correta: "120 (≈ 100) | 280 (≈ 300) | 490 (≈ 500)"
                }
            ]
        },
		
		// =====================================================================
        // NÍVEL 2: ARREDONDAR DECIMAIS (À UNIDADE E À DÉCIMA)
        // =====================================================================
        {
            id: 2,
            titulo: "Arredondar Decimais",
            subtitulo: "Arredondar à unidade ou à décima mais próxima",
            icone: criarSvgIconeMenu("decimais"),
            corClasse: "bg-azul",
            numQuestoes: 10,
			bannerGenerico: BANNER_NIVEL_2_DECIMAIS,
            perguntas: [
                {
                    id: 201,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda <span class='destaque-badge'>3,8</span> à <span class='destaque-amarelo'>unidade</span> mais próxima.",
                    imagemPergunta: SVG_DEC_3_8_UNIDADE,
                    proporcaoPergunta: "auto",
                    dica: "3,8 está entre 3 e 4. Como tem 8 décimas, fica muito mais perto de 4.",
                    placeholder: "Ex: 5",
                    unidade: "",
                    correta: ["4"]
                },
                {
                    id: 202,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda <span class='destaque-badge'>6,2</span> à <span class='destaque-amarelo'>unidade</span> mais próxima.",
                    imagemPergunta: SVG_DEC_6_2_UNIDADE,
                    proporcaoPergunta: "auto",
                    dica: "6,2 está antes da metade (6,5), por isso arredonda para 6.",
                    placeholder: "Ex: 8",
                    unidade: "",
                    correta: ["6"]
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Qual é o arredondamento de <span class='destaque-badge'>4,76</span> à <span class='destaque-amarelo'>décima</span> mais próxima?",
                    imagemPergunta: SVG_DEC_4_76_DECIMA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "4,8",
                        "4,7",
                        "5,0",
                        "4,6"
                    ],
                    correta: "4,8"
                },
                {
                    id: 204,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda <span class='destaque-badge'>9,13</span> à <span class='destaque-amarelo'>décima</span> mais próxima.",
                    imagemPergunta: SVG_DEC_9_13_DECIMA,
                    proporcaoPergunta: "auto",
                    dica: "9,13 está entre 9,1 e 9,2. Como o algarismo das centésimas é 3, fica mais perto de 9,1.",
                    placeholder: "Ex: 8,5",
                    unidade: "",
                    correta: ["9,1", "9.1"]
                },
                {
                    id: 205,
                    tipo: "dupla-opcao",
                    pergunta: "O Tiago diz:\n <span class='fala-personagem'>«12,5 está exatamente a meio entre 12 e 13, por isso arredondado à unidade dá 13.»</span>\n O Tiago tem razão?",
                    imagemPergunta: SVG_DEC_12_5_UNIDADE,
                    proporcaoPergunta: "auto",
                    dica: "Quando o algarismo das décimas é 5, arredonda-se por convenção para a unidade superior.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 206,
                    tipo: "input",
                    pergunta: "Observa a reta numérica.\n Arredonda <span class='destaque-badge'>0,48</span> à <span class='destaque-amarelo'>décima</span> mais próxima.",
                    imagemPergunta: SVG_DEC_0_48_DECIMA,
                    proporcaoPergunta: "auto",
                    dica: "0,48 está entre 0,4 e 0,5, muito próximo de 0,5.",
                    placeholder: "Ex: 0,2",
                    unidade: "",
                    correta: ["0,5", "0.5"]
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Uma melancia pesa <span class='destaque-badge'>5,34 kg</span>.\n Qual é a massa arredondada à <span class='destaque-amarelo'>unidade</span> mais próxima?",
                    dica: "5,34 está entre 5 e 6, mas abaixo de 5,5.",
                    opcoes: [
                        "5 kg",
                        "6 kg",
                        "5,5 kg",
                        "4 kg"
                    ],
                    correta: "5 kg"
                },
                {
                    id: 208,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>7,91</span> à <span class='destaque-amarelo'>unidade</span> mais próxima.",
                    dica: "7,91 está quase a chegar a 8.",
                    placeholder: "Ex: 6",
                    unidade: "",
                    correta: ["8"]
                },
                {
                    id: 209,
                    tipo: "lacuna",
                    pergunta: "O número decimal <span class='destaque-badge'>2,64</span> arredondado à <span class='destaque-amarelo'>décima</span> mais próxima é _______.",
                    dica: "2,64 fica entre 2,6 e 2,7. Olha para o algarismo 4 das centésimas.",
                    opcoes: [
                        "2,6",
                        "2,7",
                        "3,0",
                        "2,5"
                    ],
                    correta: "2,6"
                },
                {
                    id: 210,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>1,85</span> à <span class='destaque-amarelo'>décima</span> mais próxima.",
                    dica: "1,85 está exatamente a meio entre 1,8 e 1,9, por isso arredonda para 1,9.",
                    placeholder: "Ex: 1,4",
                    unidade: "",
                    correta: ["1,9", "1.9"]
                },
                {
                    id: 211,
                    tipo: "padrao",
                    pergunta: "Qual destes números arredonda para <span class='destaque-amarelo'>10</span> quando arredondado à <span class='destaque-fundo'>unidade</span> mais próxima?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "9,62",
                        "9,38",
                        "10,75",
                        "8,95"
                    ],
                    correta: "9,62"
                },
                {
                    id: 212,
                    tipo: "dupla-opcao",
                    pergunta: "A Beatriz afirmou:\n <span class='fala-personagem'>«3,09 arredondado à décima mais próxima é 3,1.»</span>\n A Beatriz tem razão?",
                    dica: "3,09 está entre 3,0 e 3,1, a apenas uma centésima de 3,1.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 213,
                    tipo: "input",
                    pergunta: "Numa prova de salto em comprimento, o Rui saltou <span class='destaque-badge'>4,28 m</span>.\n Arredonda essa marca à <span class='destaque-amarelo'>décima</span> mais próxima.",
                    dica: "4,28 está entre 4,2 e 4,3. Como 8 é maior que 5, arredonda para 4,3.",
                    placeholder: "Ex: 4,1",
                    unidade: "m",
                    correta: ["4,3", "4.3"]
                },
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "Qual é o arredondamento de <span class='destaque-badge'>0,72</span> à <span class='destaque-amarelo'>unidade</span> mais próxima?",
                    dica: "0,72 está entre 0 e 1, já passou da metade (0,5).",
                    opcoes: [
                        "1",
                        "0",
                        "0,7",
                        "2"
                    ],
                    correta: "1"
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "O número <span class='destaque-badge'>8,41</span> arredondado à <span class='destaque-amarelo'>unidade</span> mais próxima é _______.",
                    dica: "8,41 fica antes de 8,5, por isso está mais perto de 8.",
                    opcoes: [
                        "8",
                        "9",
                        "8,5",
                        "7"
                    ],
                    correta: "8"
                },
                {
                    id: 216,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>6,97</span> à <span class='destaque-amarelo'>décima</span> mais próxima.",
                    dica: "6,97 está entre 6,9 e 7,0 (ou 7).",
                    placeholder: "Ex: 6,5",
                    unidade: "",
                    correta: ["7", "7,0", "7.0"]
                },
                {
                    id: 217,
                    tipo: "padrao",
                    pergunta: "Qual destes números <span class='destaque-amarelo'>NÃO</span> arredonda para <span class='destaque-badge'>2,4</span> à <span class='destaque-fundo'>décima</span> mais próxima?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "2,48",
                        "2,37",
                        "2,42",
                        "2,35"
                    ],
                    correta: "2,48"
                },
                {
                    id: 218,
                    tipo: "dupla-opcao",
                    pergunta: "O Lucas disse:\n <span class='fala-personagem'>«Arredondar 15,19 à unidade mais próxima dá 16 porque tem um 9 no fim.»</span>\n O Lucas tem razão?",
                    dica: "Para arredondar à unidade olhamos apenas para as décimas (1), não para as centésimas. 15,19 está muito perto de 15.",
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 219,
                    tipo: "input",
                    pergunta: "Arredonda <span class='destaque-badge'>11,54</span> à <span class='destaque-amarelo'>unidade</span> mais próxima.",
                    dica: "11,54 já passou de 11,5, por isso arredonda para 12.",
                    placeholder: "Ex: 10",
                    unidade: "",
                    correta: ["12"]
                },
                {
                    id: 220,
                    tipo: "ordenar",
                    pergunta: "Ordena estes decimais pelo seu valor arredondado (à unidade mais próxima),\n do <span class='destaque-texto-verde'>menor</span> para o <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Arredonda cada um à unidade: 2,8 → 3; 0,9 → 1; 4,2 → 4.",
                    itens: [
                        { texto: "0,9 (≈ 1)" },
                        { texto: "2,8 (≈ 3)" },
                        { texto: "4,2 (≈ 4)" }
                    ],
                    correta: "0,9 (≈ 1) | 2,8 (≈ 3) | 4,2 (≈ 4)"
                }
            ]
        },
		
		// =====================================================================
        // NÍVEL 3: ESTIMAR SOMAS E DIFERENÇAS
        // =====================================================================
        {
            id: 3,
            titulo: "Estimar Somas e Diferenças",
            subtitulo: "Arredondar parcelas para calcular depressa",
            icone: criarSvgIconeMenu("operacoes"),
            corClasse: "bg-turquesa",
            numQuestoes: 10,
			bannerGenerico: BANNER_NIVEL_3_OPERACOES,
            perguntas: [
                {
                    id: 301,
                    tipo: "input",
                    pergunta: "Arredonda cada parcela à <span class='destaque-amarelo'>centena</span> mais próxima e estima a soma:",
                    imagemPergunta: SVG_EST_398_204,
                    proporcaoPergunta: "auto",
                    dica: "398 arredonda para 400 e 204 arredonda para 200. Agora soma 400 + 200.",
                    placeholder: "Ex: 500",
                    unidade: "",
                    correta: ["600"]
                },
                {
                    id: 302,
                    tipo: "input",
                    pergunta: "Arredonda cada número à <span class='destaque-amarelo'>centena</span> mais próxima e estima a diferença:",
                    imagemPergunta: SVG_EST_712_289,
                    proporcaoPergunta: "auto",
                    dica: "712 fica perto de 700 e 289 fica perto de 300. Calcula 700 − 300.",
                    placeholder: "Ex: 300",
                    unidade: "",
                    correta: ["400"]
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Arredondando à <span class='destaque-amarelo'>unidade de milhar</span> mais próxima,\n qual é a melhor estimativa para <span class='destaque-badge'>4 890 + 3 120</span>?",
                    imagemPergunta: SVG_EST_4890_3120,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "8 000",
                        "7 000",
                        "9 000",
                        "6 000"
                    ],
                    correta: "8 000"
                },
                {
                    id: 304,
                    tipo: "input",
                    pergunta: "Arredonda cada número à <span class='destaque-amarelo'>unidade de milhar</span> mais próxima e estima a diferença:",
                    imagemPergunta: SVG_EST_8240_2910,
                    proporcaoPergunta: "auto",
                    dica: "8 240 arredonda para 8 000 e 2 910 arredonda para 3 000.",
                    placeholder: "Ex: 4000",
                    unidade: "",
                    correta: ["5000", "5 000"]
                },
                {
                    id: 305,
                    tipo: "input",
                    pergunta: "Arredonda cada decimal à <span class='destaque-amarelo'>unidade</span> mais próxima e estima a soma:",
                    imagemPergunta: SVG_EST_6_8_4_1,
                    proporcaoPergunta: "auto",
                    dica: "6,8 arredonda para 7 e 4,1 arredonda para 4. Soma 7 + 4.",
                    placeholder: "Ex: 10",
                    unidade: "",
                    correta: ["11"]
                },
                {
                    id: 306,
                    tipo: "input",
                    pergunta: "Arredonda cada decimal à <span class='destaque-amarelo'>unidade</span> mais próxima e estima a diferença:",
                    imagemPergunta: SVG_EST_15_2_5_9,
                    proporcaoPergunta: "auto",
                    dica: "15,2 arredonda para 15 e 5,9 arredonda para 6. Calcula 15 − 6.",
                    placeholder: "Ex: 8",
                    unidade: "",
                    correta: ["9"]
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "Numa biblioteca há <span class='destaque-badge'>589 livros</span> de aventuras e <span class='destaque-badge'>314 livros</span> de ciência.\n Arredondando às centenas, quantos livros há aproximadamente no total?",
                    dica: "589 ≈ 600 e 314 ≈ 300.",
                    opcoes: [
                        "900 livros",
                        "800 livros",
                        "1 000 livros",
                        "700 livros"
                    ],
                    correta: "900 livros"
                },
                {
                    id: 308,
                    tipo: "dupla-opcao",
                    pergunta: "A Sofia estimou <span class='destaque-badge'>492 + 195</span> pensando:\n <span class='fala-personagem'>«500 + 200 = 700, por isso a soma exata tem de ser um pouco menor do que 700.»</span>\n A Sofia pensou bem?",
                    dica: "Como 492 é menor que 500 e 195 é menor que 200, os dois números foram arredondados para cima.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 309,
                    tipo: "input",
                    pergunta: "Arredonda à <span class='destaque-amarelo'>dezena</span> mais próxima e estima:\n <span class='destaque-badge'>68 + 41</span>",
                    dica: "68 ≈ 70 e 41 ≈ 40.",
                    placeholder: "Ex: 100",
                    unidade: "",
                    correta: ["110"]
                },
                {
                    id: 310,
                    tipo: "lacuna",
                    pergunta: "Para estimar <span class='destaque-badge'>915 − 498</span> às centenas, calculamos 900 − 500 = _______.",
                    dica: "915 está próximo de 900 e 498 está muito próximo de 500.",
                    opcoes: [
                        "400",
                        "500",
                        "300",
                        "600"
                    ],
                    correta: "400"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Sem fazer a conta exata, qual é o resultado mais próximo de <span class='destaque-badge'>2 980 + 1 990</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "4 970",
                        "3 970",
                        "5 970",
                        "3 500"
                    ],
                    correta: "4 970"
                },
                {
                    id: 312,
                    tipo: "input",
                    pergunta: "Num concerto entraram <span class='destaque-badge'>1 890 pessoas</span> à tarde e <span class='destaque-badge'>2 120 pessoas</span> à noite.\n Estima o total arredondando às <span class='destaque-amarelo'>unidades de milhar</span>.",
                    dica: "1 890 ≈ 2 000 e 2 120 ≈ 2 000.",
                    placeholder: "Ex: 3000",
                    unidade: "pessoas",
                    correta: ["4000", "4 000"]
                },
                {
                    id: 313,
                    tipo: "dupla-opcao",
                    pergunta: "O André diz:\n <span class='fala-personagem'>«7,9 + 2,8 dá aproximadamente 11, porque 8 + 3 = 11.»</span>\n O André tem razão?",
                    dica: "7,9 arredonda à unidade para 8 e 2,8 arredonda à unidade para 3.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 314,
                    tipo: "input",
                    pergunta: "Arredonda cada número à <span class='destaque-amarelo'>dezena</span> mais próxima e estima a diferença:\n <span class='destaque-badge'>92 − 39</span>",
                    dica: "92 ≈ 90 e 39 ≈ 40. Calcula 90 − 40.",
                    placeholder: "Ex: 60",
                    unidade: "",
                    correta: ["50"]
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "Uma escola recolheu <span class='destaque-badge'>6 120 garrafas</span> para reciclar\n e outra recolheu <span class='destaque-badge'>3 895 garrafas</span>.\n Qual é a <span class='destaque-texto-vermelho'>diferença</span> aproximada entre as duas escolas (arredondando aos milhares)?",
                    dica: "6 120 ≈ 6 000 e 3 895 ≈ 4 000.",
                    opcoes: [
                        "2 000 garrafas",
                        "3 000 garrafas",
                        "1 000 garrafas",
                        "10 000 garrafas"
                    ],
                    correta: "2 000 garrafas"
                },
                {
                    id: 316,
                    tipo: "input",
                    pergunta: "Arredonda à <span class='destaque-amarelo'>unidade</span> mais próxima e estima:\n <span class='destaque-badge'>9,7 + 8,2</span>",
                    dica: "9,7 ≈ 10 e 8,2 ≈ 8.",
                    placeholder: "Ex: 15",
                    unidade: "",
                    correta: ["18"]
                },
                {
                    id: 317,
                    tipo: "lacuna",
                    pergunta: "Ao arredondar à centena, <span class='destaque-badge'>248 + 351</span> estima-se como 200 + 400 = _______.",
                    dica: "248 fica antes de 250 (≈ 200) e 351 passa de 350 (≈ 400).",
                    opcoes: [
                        "600",
                        "500",
                        "700",
                        "800"
                    ],
                    correta: "600"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Qual destas somas tem uma estimativa próxima de <span class='destaque-amarelo'>1 000</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "612 + 394",
                        "410 + 380",
                        "795 + 412",
                        "290 + 495"
                    ],
                    correta: "612 + 394"
                },
                {
                    id: 319,
                    tipo: "input",
                    pergunta: "Um avião percorreu <span class='destaque-badge'>1 410 km</span> de manhã e <span class='destaque-badge'>2 585 km</span> à tarde.\n Arredondando às <span class='destaque-amarelo'>centenas</span>, quantos quilómetros percorreu aproximadamente?",
                    dica: "1 410 ≈ 1 400 e 2 585 ≈ 2 600. Soma 1 400 + 2 600.",
                    placeholder: "Ex: 3500",
                    unidade: "km",
                    correta: ["4000", "4 000"]
                },
                {
                    id: 320,
                    tipo: "ordenar",
                    pergunta: "Ordena estas somas pelo seu resultado estimado, do <span class='destaque-texto-verde'>menor</span> para o <span class='destaque-texto-vermelho'>maior</span>:",
                    dica: "Estima cada soma: 195 + 102 ≈ 300; 298 + 205 ≈ 500; 490 + 310 ≈ 800.",
                    itens: [
                        { texto: "195 + 102 (≈ 300)" },
                        { texto: "298 + 205 (≈ 500)" },
                        { texto: "490 + 310 (≈ 800)" }
                    ],
                    correta: "195 + 102 (≈ 300) | 298 + 205 (≈ 500) | 490 + 310 (≈ 800)"
                }
            ]
        },
		
		// =====================================================================
        // NÍVEL 4: ESTIMATIVAS NAS COMPRAS E DINHEIRO
        // =====================================================================
        {
            id: 4,
            titulo: "Estimativas nas Compras",
            subtitulo: "Estimar preços, trocos e orçamentos em euros",
            icone: criarSvgIconeMenu("compras"),
            corClasse: "bg-verde",
            numQuestoes: 10,
			bannerGenerico: BANNER_NIVEL_4_COMPRAS,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    pergunta: "Observa os preços.\n Arredonda cada artigo ao <span class='destaque-amarelo'>euro</span> mais próximo e estima quanto custam os dois juntos.",
                    imagemPergunta: SVG_COMP_CADERNO_MOCHILA,
                    proporcaoPergunta: "auto",
                    dica: "2,95 € fica muito perto de 3 € e 19,80 € fica perto de 20 €. Agora soma 3 + 20.",
                    placeholder: "Ex: 20",
                    unidade: "€",
                    correta: ["23"]
                },
                {
                    id: 402,
                    tipo: "dupla-opcao",
                    pergunta: "A Inês leva uma nota de <span class='destaque-badge'>10 €</span> para comprar estes três produtos.\n Fazendo uma estimativa, o dinheiro chega?",
                    imagemPergunta: SVG_COMP_FRUTA_PADARIA,
                    proporcaoPergunta: "auto",
                    dica: "Arredondando cada preço: 3 € + 2 € + 2 € = 7 €, que é menor que 10 €.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 403,
                    tipo: "dupla-opcao",
                    pergunta: "O Pedro tem <span class='destaque-badge'>20 €</span> para comprar o jogo e o puzzle.\n Estimando os preços ao euro mais próximo, o dinheiro chega?",
                    imagemPergunta: SVG_COMP_BRINQUEDOS,
                    proporcaoPergunta: "auto",
                    dica: "14,90 € ≈ 15 € e 8,85 € ≈ 9 €. Como 15 € + 9 € = 24 €, ultrapassa os 20 €.",
                    opcoes: ["Sim", "Não"],
                    correta: "Não"
                },
                {
                    id: 404,
                    tipo: "input",
                    pergunta: "A Clara pagou estas compras com uma nota de <span class='destaque-badge'>20 €</span>.\n Arredondando cada artigo ao <span class='destaque-amarelo'>euro</span> mais próximo, qual será o <span class='destaque-amarelo'>troco</span> aproximado?",
                    imagemPergunta: SVG_COMP_LIVRARIA,
                    proporcaoPergunta: "auto",
                    dica: "11,85 € ≈ 12 €, 4,95 € ≈ 5 € e 0,90 € ≈ 1 €. Total aproximado: 12 + 5 + 1 = 18 €. Agora calcula 20 − 18.",
                    placeholder: "Ex: 5",
                    unidade: "€",
                    correta: ["2"]
                },
                {
                    id: 405,
                    tipo: "input",
                    pergunta: "Estima o custo total da bola e da garrafa, arredondando cada preço ao <span class='destaque-amarelo'>euro</span> mais próximo.",
                    imagemPergunta: SVG_COMP_DESPORTO,
                    proporcaoPergunta: "auto",
                    dica: "12,10 € ≈ 12 € e 7,95 € ≈ 8 €. Soma 12 + 8.",
                    placeholder: "Ex: 15",
                    unidade: "€",
                    correta: ["20"]
                },
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "O Diogo quer comprar este lanche e tem <span class='destaque-badge'>5 €</span>.\n Qual é a melhor estimativa do total que vai gastar?",
                    imagemPergunta: SVG_COMP_LANCHE,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 € (3 € + 1 € + 1 €)",
                        "8 € (4 € + 2 € + 2 €)",
                        "3 € (1 € + 1 € + 1 €)",
                        "10 € (5 € + 3 € + 2 €)"
                    ],
                    correta: "5 € (3 € + 1 € + 1 €)"
                },
                {
                    id: 407,
                    tipo: "input",
                    pergunta: "Uma camisola custa <span class='destaque-badge'>16,90 €</span> e umas meias custam <span class='destaque-badge'>3,20 €</span>.\n Estima o preço total arredondando ao <span class='destaque-amarelo'>euro</span> mais próximo.",
                    dica: "16,90 € ≈ 17 € e 3,20 € ≈ 3 €.",
                    placeholder: "Ex: 18",
                    unidade: "€",
                    correta: ["20"]
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "Um livro custa <span class='destaque-badge'>9,85 €</span>.\n Quanto custam aproximadamente <span class='destaque-amarelo'>3 livros</span> iguais?",
                    dica: "9,85 € está muito perto de 10 €. Multiplica 3 × 10 €.",
                    opcoes: [
                        "30 €",
                        "20 €",
                        "27 €",
                        "40 €"
                    ],
                    correta: "30 €"
                },
                {
                    id: 409,
                    tipo: "input",
                    pergunta: "A mãe do João comprou fruta por <span class='destaque-badge'>6,80 €</span> e pagou com uma nota de <span class='destaque-badge'>10 €</span>.\n Estima o <span class='destaque-amarelo'>troco</span> arredondando o valor da compra ao euro mais próximo.",
                    dica: "6,80 € arredonda para 7 €. Calcula 10 − 7.",
                    placeholder: "Ex: 4",
                    unidade: "€",
                    correta: ["3"]
                },
                {
                    id: 410,
                    tipo: "lacuna",
                    pergunta: "Quatro cadernos a <span class='destaque-badge'>1,95 €</span> cada um custam aproximadamente _______ euros.",
                    dica: "Cada caderno custa quase 2 €. Calcula 4 × 2 €.",
                    opcoes: [
                        "8",
                        "4",
                        "6",
                        "12"
                    ],
                    correta: "8"
                },
                {
                    id: 411,
                    tipo: "dupla-opcao",
                    pergunta: "A Rita quer comprar <span class='destaque-amarelo'>2 bilhetes</span> de cinema a <span class='destaque-badge'>6,90 €</span> cada e tem <span class='destaque-badge'>15 €</span>.\n O dinheiro chega?",
                    dica: "Cada bilhete custa cerca de 7 €. Dois bilhetes custam cerca de 14 €, que é menos de 15 €.",
                    opcoes: ["Sim", "Não"],
                    correta: "Sim"
                },
                {
                    id: 412,
                    tipo: "input",
                    pergunta: "Uma bicicleta custa <span class='destaque-badge'>149 €</span> e um capacete custa <span class='destaque-badge'>21 €</span>.\n Arredondando cada preço à <span class='destaque-amarelo'>dezena de euros</span> mais próxima, qual é o custo total aproximado?",
                    dica: "149 € ≈ 150 € e 21 € ≈ 20 €. Soma 150 + 20.",
                    placeholder: "Ex: 160",
                    unidade: "€",
                    correta: ["170"]
                },
                {
                    id: 413,
                    tipo: "padrao",
                    pergunta: "No supermercado, o pai gastou <span class='destaque-badge'>38,90 €</span> em compras e <span class='destaque-badge'>11,20 €</span> na peixaria.\n Qual é a melhor estimativa do total gasto?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "50 €",
                        "40 €",
                        "60 €",
                        "45 €"
                    ],
                    correta: "50 €"
                },
                {
                    id: 414,
                    tipo: "input",
                    pergunta: "Um pacote de cromos custa <span class='destaque-badge'>0,95 €</span>.\n Estima quanto custam <span class='destaque-amarelo'>6 pacotes</span> iguais.",
                    dica: "0,95 € está muito próximo de 1 €. Calcula 6 × 1 €.",
                    placeholder: "Ex: 5",
                    unidade: "€",
                    correta: ["6"]
                },
                {
                    id: 415,
                    tipo: "dupla-opcao",
                    pergunta: "O Duarte disse:\n <span class='fala-personagem'>«Se eu comprar um jogo de 29,95 € e uns auscultadores de 19,90 €, vou gastar menos de 50 €.»</span>\n O Duarte tem razão?",
                    dica: "29,95 € é 5 cêntimos abaixo de 30 € e 19,90 € é 10 cêntimos abaixo de 20 €. Logo a soma é menor que 30 + 20 = 50 €.",
                    opcoes: ["Tem razão", "Não tem razão"],
                    correta: "Tem razão"
                },
                {
                    id: 416,
                    tipo: "input",
                    pergunta: "A avó tinha <span class='destaque-badge'>50 €</span> e comprou um presente por <span class='destaque-badge'>31,80 €</span>.\n Estima com quanto dinheiro ficou, arredondando o preço ao <span class='destaque-amarelo'>euro</span> mais próximo.",
                    dica: "31,80 € ≈ 32 €. Calcula 50 − 32.",
                    placeholder: "Ex: 20",
                    unidade: "€",
                    correta: ["18"]
                },
                {
                    id: 417,
                    tipo: "lacuna",
                    pergunta: "Uma caixa com 5 gelados custa <span class='destaque-badge'>4,90 €</span>.\n Cada gelado custa aproximadamente _______ euro.",
                    dica: "4,90 € é quase 5 €, e 5 € a dividir por 5 gelados dá 1 € por gelado.",
                    opcoes: [
                        "1",
                        "2",
                        "5",
                        "10"
                    ],
                    correta: "1"
                },
                {
                    id: 418,
                    tipo: "padrao",
                    pergunta: "Qual destas compras tem um valor estimado mais próximo de <span class='destaque-amarelo'>25 €</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "14,90 € + 9,95 €",
                        "10,10 € + 9,80 €",
                        "19,90 € + 11,20 €",
                        "8,95 € + 7,10 €"
                    ],
                    correta: "14,90 € + 9,95 €"
                },
                {
                    id: 419,
                    tipo: "input",
                    pergunta: "Numa feira do livro, três livros custam <span class='destaque-badge'>7,90 €</span>, <span class='destaque-badge'>5,15 €</span> e <span class='destaque-badge'>3,95 €</span>.\n Arredonda cada um ao <span class='destaque-amarelo'>euro</span> mais próximo e estima o total.",
                    dica: "7,90 € ≈ 8 €, 5,15 € ≈ 5 € e 3,95 € ≈ 4 €. Soma 8 + 5 + 4.",
                    placeholder: "Ex: 15",
                    unidade: "€",
                    correta: ["17"]
                },
                {
                    id: 420,
                    tipo: "ordenar",
                    pergunta: "Ordena estas compras do valor estimado <span class='destaque-texto-verde'>mais barato</span> para o <span class='destaque-texto-vermelho'>mais caro</span>:",
                    dica: "Estima cada compra: 4,90 € + 2,10 € ≈ 7 €; 9,80 € + 5,10 € ≈ 15 €; 18,90 € + 6,20 € ≈ 25 €.",
                    itens: [
                        { texto: "4,90 € + 2,10 € (≈ 7 €)" },
                        { texto: "9,80 € + 5,10 € (≈ 15 €)" },
                        { texto: "18,90 € + 6,20 € (≈ 25 €)" }
                    ],
                    correta: "4,90 € + 2,10 € (≈ 7 €) | 9,80 € + 5,10 € (≈ 15 €) | 18,90 € + 6,20 € (≈ 25 €)"
                }
            ]
        }		
    ]
};
