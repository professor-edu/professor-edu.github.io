// ============================================================================
// MÓDULO: FORMAS E SIMETRIAS (4.º ANO - APRENDIZAGENS ESSENCIAIS)
// ============================================================================

function svgParaDataUri(svgString) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgString.trim());
}

// ============================================================================
// ÍCONES SVG PARA OS BOTÕES DO MENU INICIAL
// ============================================================================

function criarSvgIconeMenu(tipo) {
    let desenho = "";

    if (tipo === "solidos") {
        desenho = `
            <polygon points="32,12 50,22 50,42 32,52 14,42 14,22" fill="#ffffff" fill-opacity="0.25" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
            <polyline points="14,22 32,32 50,22" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
            <line x1="32" y1="32" x2="32" y2="52" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        `;
    } else if (tipo === "poligonos") {
        desenho = `
            <polygon points="18,16 52,16 44,48 10,48" fill="#ffffff" fill-opacity="0.25" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/>
            <polyline points="16,48 16,40 24,40" fill="none" stroke="#fde047" stroke-width="2.5"/>
        `;
    } else if (tipo === "circulo") {
        desenho = `
            <circle cx="32" cy="32" r="20" fill="#ffffff" fill-opacity="0.2" stroke="#ffffff" stroke-width="3"/>
            <circle cx="32" cy="32" r="3" fill="#fde047"/>
            <line x1="32" y1="32" x2="52" y2="32" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>
        `;
    } else if (tipo === "simetrias") {
        desenho = `
            <polygon points="30,14 14,32 30,50" fill="#ffffff" fill-opacity="0.3" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>
            <polygon points="34,14 50,32 34,50" fill="#ffffff" fill-opacity="0.15" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>
            <line x1="32" y1="10" x2="32" y2="54" stroke="#fde047" stroke-width="2.8" stroke-dasharray="4 3" stroke-linecap="round"/>
        `;
    }

    const svg = `
        <svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
            ${desenho}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// GERADORES DE SVG - NÍVEL 1: SÓLIDOS E PLANIFICAÇÕES
// ============================================================================

function criarSvgSolido(tipo, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    let formaSvg = "";

    if (tipo === "cubo") {
        formaSvg = `
            <g transform="translate(175, 58)">
                <polygon points="0,35 75,35 75,110 0,110" fill="#ddd6fe" stroke="#5b21b6" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="0,35 35,8 110,8 75,35" fill="#ede9fe" stroke="#5b21b6" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="75,35 110,8 110,83 75,110" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5" stroke-linejoin="round"/>
                <line x1="35" y1="8" x2="35" y2="83" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="0" y1="110" x2="35" y2="83" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="35" y1="83" x2="110" y2="83" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 4"/>
            </g>
        `;
    } else if (tipo === "paralelepipedo") {
        formaSvg = `
            <g transform="translate(145, 68)">
                <polygon points="0,30 130,30 130,95 0,95" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="0,30 42,4 172,4 130,30" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="130,30 172,4 172,69 130,95" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>
                <line x1="42" y1="4" x2="42" y2="69" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="0" y1="95" x2="42" y2="69" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="42" y1="69" x2="172" y2="69" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 4"/>
            </g>
        `;
    } else if (tipo === "prisma_triangular") {
        formaSvg = `
            <g transform="translate(155, 62)">
                <line x1="45" y1="75" x2="155" y2="75" stroke="#047857" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="45" y1="75" x2="45" y2="12" stroke="#047857" stroke-width="1.8" stroke-dasharray="4 4"/>
                <polygon points="45,12 155,12 185,95 75,95" fill="#a7f3d0" stroke="#065f46" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="15,95 45,12 75,95" fill="#d1fae5" stroke="#065f46" stroke-width="2.5" stroke-linejoin="round"/>
                <line x1="15" y1="95" x2="45" y2="75" stroke="#047857" stroke-width="1.8" stroke-dasharray="4 4"/>
            </g>
        `;
    } else if (tipo === "prisma_pentagonal") {
        formaSvg = `
            <g transform="translate(160, 52)">
                <polygon points="80,8 135,28 115,62 45,62 25,28" fill="#fef08a" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
                <polygon points="25,28 45,62 45,122 25,88" fill="#fde047" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
                <polygon points="45,62 115,62 115,122 45,122" fill="#fef9c3" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
                <polygon points="115,62 135,28 135,88 115,122" fill="#facc15" stroke="#a16207" stroke-width="2.4" stroke-linejoin="round"/>
                <line x1="80" y1="8" x2="80" y2="68" stroke="#ca8a04" stroke-width="1.6" stroke-dasharray="4 4"/>
                <line x1="25" y1="88" x2="80" y2="68" stroke="#ca8a04" stroke-width="1.6" stroke-dasharray="4 4"/>
                <line x1="135" y1="88" x2="80" y2="68" stroke="#ca8a04" stroke-width="1.6" stroke-dasharray="4 4"/>
            </g>
        `;
    } else if (tipo === "piramide_quadrangular") {
        formaSvg = `
            <g transform="translate(170, 52)">
                <polygon points="10,115 95,115 130,85 45,85" fill="#fed7aa" stroke="#c2410c" stroke-width="2.2" stroke-linejoin="round"/>
                <line x1="10" y1="115" x2="45" y2="85" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="45" y1="85" x2="130" y2="85" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 4"/>
                <line x1="70" y1="10" x2="45" y2="85" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 4"/>
                <polygon points="70,10 10,115 95,115" fill="#ffedd5" fill-opacity="0.85" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="70,10 95,115 130,85" fill="#fdba74" fill-opacity="0.85" stroke="#c2410c" stroke-width="2.5" stroke-linejoin="round"/>
            </g>
        `;
    } else if (tipo === "piramide_triangular") {
        formaSvg = `
            <g transform="translate(175, 52)">
                <line x1="10" y1="110" x2="115" y2="92" stroke="#be123c" stroke-width="1.8" stroke-dasharray="4 4"/>
                <polygon points="65,10 10,110 75,122" fill="#ffe4e6" stroke="#9f1239" stroke-width="2.5" stroke-linejoin="round"/>
                <polygon points="65,10 75,122 115,92" fill="#fecdd3" stroke="#9f1239" stroke-width="2.5" stroke-linejoin="round"/>
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${formaSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgPlanificacao(tipo, titulo) {
    const largura = 480;
    const altura = 250;
    let desSvg = "";

    if (tipo === "cubo_cruz") {
        const q = (x, y, cor = "#ede9fe") => `<rect x="${x}" y="${y}" width="36" height="36" fill="${cor}" stroke="#5b21b6" stroke-width="2.2"/>`;
        desSvg = `
            <g transform="translate(168, 52)">
                ${q(36, 0)}
                ${q(0, 36)} ${q(36, 36, "#c4b5fd")} ${q(72, 36)} ${q(108, 36)}
                ${q(36, 72)}
            </g>
        `;
    } else if (tipo === "cubo_invalida_5") {
        const q = (x, y) => `<rect x="${x}" y="${y}" width="36" height="36" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.2"/>`;
        desSvg = `
            <g transform="translate(168, 58)">
                ${q(36, 0)}
                ${q(0, 36)} ${q(36, 36)} ${q(72, 36)} ${q(108, 36)}
            </g>
        `;
    } else if (tipo === "piramide_quadrangular") {
        desSvg = `
            <g transform="translate(175, 52)">
                <rect x="42" y="42" width="46" height="46" fill="#fdba74" stroke="#c2410c" stroke-width="2.2"/>
                <polygon points="42,42 88,42 65,4" fill="#ffedd5" stroke="#c2410c" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="42,88 88,88 65,126" fill="#ffedd5" stroke="#c2410c" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="42,42 42,88 4,65" fill="#ffedd5" stroke="#c2410c" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="88,42 88,88 126,65" fill="#ffedd5" stroke="#c2410c" stroke-width="2.2" stroke-linejoin="round"/>
            </g>
        `;
    } else if (tipo === "prisma_triangular") {
        desSvg = `
            <g transform="translate(165, 50)">
                <rect x="0" y="38" width="45" height="64" fill="#a7f3d0" stroke="#065f46" stroke-width="2.2"/>
                <rect x="45" y="38" width="45" height="64" fill="#6ee7b7" stroke="#065f46" stroke-width="2.2"/>
                <rect x="90" y="38" width="45" height="64" fill="#a7f3d0" stroke="#065f46" stroke-width="2.2"/>
                <polygon points="45,38 90,38 67.5,2" fill="#d1fae5" stroke="#065f46" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="45,102 90,102 67.5,138" fill="#d1fae5" stroke="#065f46" stroke-width="2.2" stroke-linejoin="round"/>
            </g>
        `;
    } else if (tipo === "paralelepipedo") {
        desSvg = `
            <g transform="translate(150, 50)">
                <rect x="55" y="0" width="70" height="28" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
                <rect x="0" y="28" width="55" height="36" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>
                <rect x="55" y="28" width="70" height="36" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.2"/>
                <rect x="125" y="28" width="55" height="36" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>
                <rect x="55" y="64" width="70" height="28" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
                <rect x="55" y="92" width="70" height="36" fill="#bae6fd" stroke="#0369a1" stroke-width="2.2"/>
            </g>
        `;
    } else if (tipo === "piramide_triangular") {
        desSvg = `
            <g transform="translate(175, 56)">
                <polygon points="65,36 32,92 98,92" fill="#fda4af" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="65,36 32,92 0,36" fill="#ffe4e6" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="65,36 98,92 130,36" fill="#ffe4e6" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
                <polygon points="32,92 98,92 65,146" fill="#ffe4e6" stroke="#9f1239" stroke-width="2.2" stroke-linejoin="round"/>
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${desSvg}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 1)
// ============================================================================
const SVG_SOLIDO_CUBO = criarSvgSolido("cubo", "Sólido Geométrico A", "Todas as faces são quadrados iguais");
const SVG_SOLIDO_PARALELEPIPEDO = criarSvgSolido("paralelepipedo", "Sólido Geométrico B", "Faces opostas iguais e paralelas");
const SVG_SOLIDO_PRISMA_TRI = criarSvgSolido("prisma_triangular", "Prisma Triangular", "Observa as duas bases e as faces laterais");
const SVG_SOLIDO_PRISMA_PENT = criarSvgSolido("prisma_pentagonal", "Prisma Pentagonal", "As bases são pentágonos");
const SVG_SOLIDO_PIRAMIDE_QUAD = criarSvgSolido("piramide_quadrangular", "Pirâmide Quadrangular", "Uma base quadrada e faces laterais triangulares");
const SVG_SOLIDO_PIRAMIDE_TRI = criarSvgSolido("piramide_triangular", "Pirâmide Triangular", "Todas as faces são triângulos");

const SVG_PLAN_CUBO = criarSvgPlanificacao("cubo_cruz", "Planificação de um Sólido");
const SVG_PLAN_CUBO_ERRADA = criarSvgPlanificacao("cubo_invalida_5", "Será esta uma planificação válida de um cubo?");
const SVG_PLAN_PIRAMIDE_QUAD = criarSvgPlanificacao("piramide_quadrangular", "Planificação de uma Pirâmide");
const SVG_PLAN_PRISMA_TRI = criarSvgPlanificacao("prisma_triangular", "Planificação de um Prisma");
const SVG_PLAN_PARALELEPIPEDO = criarSvgPlanificacao("paralelepipedo", "Planificação de um Sólido");
const SVG_PLAN_PIRAMIDE_TRI = criarSvgPlanificacao("piramide_triangular", "Planificação formada por 4 triângulos");



// ============================================================================
// GERADORES DE SVG - NÍVEL 2: POLÍGONOS E RETAS
// ============================================================================

function criarSvgQuadrilatero(tipo, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    let formaSvg = "";

    if (tipo === "quadrado") {
        formaSvg = `
            <g transform="translate(185, 62)">
                <rect x="0" y="0" width="110" height="110" fill="#dcfce7" stroke="#15803d" stroke-width="2.8"/>
                <!-- Ângulos retos -->
                <polyline points="0,16 16,16 16,0" fill="none" stroke="#15803d" stroke-width="2"/>
                <polyline points="94,0 94,16 110,16" fill="none" stroke="#15803d" stroke-width="2"/>
                <polyline points="0,94 16,94 16,110" fill="none" stroke="#15803d" stroke-width="2"/>
                <polyline points="94,110 94,94 110,94" fill="none" stroke="#15803d" stroke-width="2"/>
                <!-- Traços de igualdade nos 4 lados -->
                <line x1="55" y1="-6" x2="55" y2="6" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="55" y1="104" x2="55" y2="116" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="-6" y1="55" x2="6" y2="55" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="104" y1="55" x2="116" y2="55" stroke="#dc2626" stroke-width="2.4"/>
            </g>
        `;
    } else if (tipo === "retangulo") {
        formaSvg = `
            <g transform="translate(155, 72)">
                <rect x="0" y="0" width="170" height="90" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.8"/>
                <polyline points="0,15 15,15 15,0" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                <polyline points="155,0 155,15 170,15" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                <polyline points="0,75 15,75 15,90" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                <polyline points="155,90 155,75 170,75" fill="none" stroke="#1d4ed8" stroke-width="2"/>
                <!-- Traços lados opostos -->
                <line x1="85" y1="-6" x2="85" y2="6" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="85" y1="84" x2="85" y2="96" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="-6" y1="42" x2="6" y2="42" stroke="#d97706" stroke-width="2.2"/>
                <line x1="-6" y1="48" x2="6" y2="48" stroke="#d97706" stroke-width="2.2"/>
                <line x1="164" y1="42" x2="176" y2="42" stroke="#d97706" stroke-width="2.2"/>
                <line x1="164" y1="48" x2="176" y2="48" stroke="#d97706" stroke-width="2.2"/>
            </g>
        `;
    } else if (tipo === "losango") {
        formaSvg = `
            <g transform="translate(175, 52)">
                <polygon points="65,6 125,65 65,124 5,65" fill="#fef08a" stroke="#a16207" stroke-width="2.8" stroke-linejoin="round"/>
                <!-- Traços de igualdade nos 4 lados -->
                <line x1="31" y1="31" x2="39" y2="39" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="99" y1="31" x2="91" y2="39" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="31" y1="99" x2="39" y2="91" stroke="#dc2626" stroke-width="2.4"/>
                <line x1="99" y1="99" x2="91" y2="91" stroke="#dc2626" stroke-width="2.4"/>
            </g>
        `;
    } else if (tipo === "paralelogramo") {
        formaSvg = `
            <g transform="translate(145, 70)">
                <polygon points="35,0 185,0 150,92 0,92" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.8" stroke-linejoin="round"/>
                <!-- Setas de paralelismo -->
                <polyline points="105,-5 113,0 105,5" fill="none" stroke="#7e22ce" stroke-width="2.2"/>
                <polyline points="70,87 78,92 70,97" fill="none" stroke="#7e22ce" stroke-width="2.2"/>
            </g>
        `;
    } else if (tipo === "trapezio") {
        formaSvg = `
            <g transform="translate(150, 70)">
                <polygon points="45,0 135,0 180,92 0,92" fill="#ffedd5" stroke="#c2410c" stroke-width="2.8" stroke-linejoin="round"/>
                <polyline points="86,-5 94,0 86,5" fill="none" stroke="#c2410c" stroke-width="2.2"/>
                <polyline points="86,87 94,92 86,97" fill="none" stroke="#c2410c" stroke-width="2.2"/>
            </g>
        `;
    } else if (tipo === "conjunto_quadrilateros") {
        formaSvg = `
            <g transform="translate(48, 66)">
                <!-- A: Quadrado -->
                <rect x="0" y="10" width="68" height="68" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>
                <text x="34" y="102" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">Figura A</text>

                <!-- B: Retângulo -->
                <rect x="95" y="18" width="95" height="54" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>
                <text x="142" y="102" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">Figura B</text>

                <!-- C: Losango -->
                <polygon points="245,6 282,44 245,82 208,44" fill="#fef08a" stroke="#a16207" stroke-width="2.4"/>
                <text x="245" y="102" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">Figura C</text>

                <!-- D: Trapézio -->
                <polygon points="315,16 365,16 385,74 298,74" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>
                <text x="342" y="102" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">Figura D</text>
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${formaSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgRetas(tipo, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    let retasSvg = "";

    if (tipo === "paralelas") {
        retasSvg = `
            <g transform="translate(115, 68)">
                <line x1="10" y1="25" x2="240" y2="5" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
                <line x1="10" y1="75" x2="240" y2="55" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
                <text x="248" y="10" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#1d4ed8">r</text>
                <text x="248" y="60" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#1d4ed8">s</text>
            </g>
        `;
    } else if (tipo === "perpendiculares") {
        retasSvg = `
            <g transform="translate(130, 52)">
                <line x1="110" y1="8" x2="110" y2="132" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round"/>
                <line x1="20" y1="70" x2="200" y2="70" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round"/>
                <!-- Símbolo de ângulo reto -->
                <polyline points="110,54 126,54 126,70" fill="none" stroke="#dc2626" stroke-width="2.4"/>
                <text x="122" y="18" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#15803d">a</text>
                <text x="206" y="74" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#15803d">b</text>
            </g>
        `;
    } else if (tipo === "concorrentes_obliquas") {
        retasSvg = `
            <g transform="translate(130, 54)">
                <line x1="25" y1="20" x2="195" y2="115" stroke="#ea580c" stroke-width="3.2" stroke-linecap="round"/>
                <line x1="35" y1="115" x2="185" y2="15" stroke="#ea580c" stroke-width="3.2" stroke-linecap="round"/>
                <circle cx="110" cy="67" r="4.5" fill="#1e293b"/>
                <text x="200" y="120" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#c2410c">m</text>
                <text x="190" y="18" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#c2410c">n</text>
            </g>
        `;
    } else if (tipo === "mapa_ruas") {
        retasSvg = `
            <g transform="translate(95, 54)">
                <!-- Rua das Flores e Rua do Sol (Paralelas horizontais) -->
                <line x1="20" y1="35" x2="270" y2="35" stroke="#3b82f6" stroke-width="4"/>
                <text x="145" y="25" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#1d4ed8" text-anchor="middle">Rua das Flores</text>

                <line x1="20" y1="105" x2="270" y2="105" stroke="#3b82f6" stroke-width="4"/>
                <text x="145" y="124" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#1d4ed8" text-anchor="middle">Rua do Sol</text>

                <!-- Avenida Central (Perpendicular vertical) -->
                <line x1="80" y1="10" x2="80" y2="132" stroke="#16a34a" stroke-width="4"/>
                <polyline points="80,23 92,23 92,35" fill="none" stroke="#dc2626" stroke-width="2"/>
                <polyline points="80,93 92,93 92,105" fill="none" stroke="#dc2626" stroke-width="2"/>
                <text x="68" y="74" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#15803d" text-anchor="end">Av. Central</text>

                <!-- Travessa da Escola (Oblíqua) -->
                <line x1="175" y1="10" x2="245" y2="132" stroke="#f59e0b" stroke-width="4"/>
                <text x="225" y="72" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#b45309">Travessa</text>
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${retasSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 2)
// ============================================================================
const SVG_QUAD_QUADRADO = criarSvgQuadrilatero("quadrado", "Quadrilátero A", "4 lados iguais e 4 ângulos retos");
const SVG_QUAD_RETANGULO = criarSvgQuadrilatero("retangulo", "Quadrilátero B", "4 ângulos retos e lados opostos iguais");
const SVG_QUAD_LOSANGO = criarSvgQuadrilatero("losango", "Quadrilátero C", "4 lados iguais, sem ângulos retos");
const SVG_QUAD_PARALELOGRAMO = criarSvgQuadrilatero("paralelogramo", "Quadrilátero D", "Lados opostos paralelos e iguais");
const SVG_QUAD_TRAPEZIO = criarSvgQuadrilatero("trapezio", "Quadrilátero E", "Apenas um par de lados paralelos");
const SVG_QUAD_CONJUNTO = criarSvgQuadrilatero("conjunto_quadrilateros", "Família dos Quadriláteros", "Compara as propriedades de cada figura");

const SVG_RETAS_PARALELAS = criarSvgRetas("paralelas", "Posição Relativa das Retas r e s", "Mantêm sempre a mesma distância entre si");
const SVG_RETAS_PERPENDICULARES = criarSvgRetas("perpendiculares", "Posição Relativa das Retas a e b", "Cruzam-se formando 4 ângulos retos");
const SVG_RETAS_OBLIQUAS = criarSvgRetas("concorrentes_obliquas", "Posição Relativa das Retas m e n", "Cruzam-se num ponto sem formar ângulos retos");
const SVG_RETAS_MAPA = criarSvgRetas("mapa_ruas", "Planta do Bairro da Escola", "Observa os cruzamentos das ruas");



// ============================================================================
// GERADORES DE SVG - NÍVEL 3: CÍRCULO E CIRCUNFERÊNCIA
// ============================================================================

function criarSvgCirculo(tipo, titulo, subtitulo = "", valor = "") {
    const largura = 480;
    const altura = 250;
    let desenhoSvg = "";

    if (tipo === "circunferencia_vs_circulo") {
        desenhoSvg = `
            <g transform="translate(45, 52)">
                <!-- Circunferência (apenas linha) -->
                <circle cx="95" cy="58" r="48" fill="none" stroke="#2563eb" stroke-width="4"/>
                <circle cx="95" cy="58" r="3.5" fill="#1e293b"/>
                <text x="95" y="126" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1d4ed8" text-anchor="middle">Figura A</text>
                <text x="95" y="142" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="700" fill="#3b82f6" text-anchor="middle">(Apenas a linha curva)</text>

                <!-- Círculo (interior preenchido + circunferência) -->
                <circle cx="295" cy="58" r="48" fill="#fed7aa" stroke="#ea580c" stroke-width="4"/>
                <circle cx="295" cy="58" r="3.5" fill="#1e293b"/>
                <text x="295" y="126" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#c2410c" text-anchor="middle">Figura B</text>
                <text x="295" y="142" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="700" fill="#ea580c" text-anchor="middle">(Linha + região interior)</text>
            </g>
        `;
    } else if (tipo === "raio") {
        desenhoSvg = `
            <g transform="translate(165, 52)">
                <circle cx="75" cy="70" r="58" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.2"/>
                <line x1="75" y1="70" x2="133" y2="70" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="75" cy="70" r="4.5" fill="#1e293b"/>
                <circle cx="133" cy="70" r="4" fill="#dc2626"/>
                <text x="64" y="64" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b">O</text>
                ${valor ? `<rect x="82" y="44" width="46" height="20" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
                <text x="105" y="58" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#dc2626" text-anchor="middle">${valor}</text>` : `<text x="104" y="62" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#dc2626" text-anchor="middle">segmento</text>`}
            </g>
        `;
    } else if (tipo === "diametro") {
        desenhoSvg = `
            <g transform="translate(165, 52)">
                <circle cx="75" cy="70" r="58" fill="#dcfce7" stroke="#16a34a" stroke-width="3.2"/>
                <line x1="17" y1="70" x2="133" y2="70" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round"/>
                <circle cx="75" cy="70" r="4.5" fill="#1e293b"/>
                <circle cx="17" cy="70" r="4" fill="#7c3aed"/>
                <circle cx="133" cy="70" r="4" fill="#7c3aed"/>
                <text x="75" y="60" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">O</text>
                ${valor ? `<rect x="44" y="78" width="62" height="22" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
                <text x="75" y="93" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#7c3aed" text-anchor="middle">${valor}</text>` : `<text x="75" y="90" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#7c3aed" text-anchor="middle">passa pelo centro</text>`}
            </g>
        `;
    } else if (tipo === "elementos_todos") {
        desenhoSvg = `
            <g transform="translate(140, 48)">
                <circle cx="95" cy="74" r="62" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
                <!-- Diâmetro AB -->
                <line x1="33" y1="74" x2="157" y2="74" stroke="#2563eb" stroke-width="3"/>
                <text x="20" y="78" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1d4ed8">A</text>
                <text x="164" y="78" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1d4ed8">B</text>
                <!-- Raio OC -->
                <line x1="95" y1="74" x2="138" y2="30" stroke="#dc2626" stroke-width="3"/>
                <text x="144" y="28" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#dc2626">C</text>
                <!-- Corda DE (claramente afastada do centro O) -->
                <line x1="41" y1="105" x2="149" y2="105" stroke="#64748b" stroke-width="2.4" stroke-dasharray="4 3"/>
                <text x="26" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#475569">D</text>
                <text x="155" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#475569">E</text>
                <!-- Centro O -->
                <circle cx="95" cy="74" r="4.5" fill="#1e293b"/>
                <text x="90" y="65" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b">O</text>
            </g>
        `;
    } else if (tipo === "compasso") {
        desenhoSvg = `
            <g transform="translate(120, 50)">
                <!-- Régua graduada -->
                <rect x="20" y="96" width="200" height="28" rx="4" fill="#fef08a" stroke="#a16207" stroke-width="2"/>
                <line x1="40" y1="96" x2="40" y2="110" stroke="#713f12" stroke-width="2"/>
                <text x="40" y="120" font-family="'Roboto', sans-serif" font-size="10" font-weight="900" fill="#713f12" text-anchor="middle">0</text>
                <line x1="70" y1="96" x2="70" y2="106" stroke="#713f12" stroke-width="1.5"/>
                <line x1="100" y1="96" x2="100" y2="110" stroke="#713f12" stroke-width="2"/>
                <text x="100" y="120" font-family="'Roboto', sans-serif" font-size="10" font-weight="900" fill="#713f12" text-anchor="middle">2</text>
                <line x1="130" y1="96" x2="130" y2="106" stroke="#713f12" stroke-width="1.5"/>
                <line x1="160" y1="96" x2="160" y2="110" stroke="#713f12" stroke-width="2"/>
                <text x="160" y="120" font-family="'Roboto', sans-serif" font-size="10" font-weight="900" fill="#713f12" text-anchor="middle">4 cm</text>
                <line x1="190" y1="96" x2="190" y2="106" stroke="#713f12" stroke-width="1.5"/>

                <!-- Compasso aberto de 0 a 4 cm -->
                <circle cx="100" cy="18" r="8" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
                <line x1="100" y1="10" x2="100" y2="2" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
                <line x1="95" y1="24" x2="40" y2="94" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
                <line x1="105" y1="24" x2="160" y2="94" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
                <!-- Ponta grafite -->
                <polygon points="157,88 163,88 160,96" fill="#dc2626"/>
            </g>
        `;
    } else if (tipo === "roda_bicicleta") {
        desenhoSvg = `
            <g transform="translate(165, 50)">
                <circle cx="75" cy="72" r="58" fill="none" stroke="#1e293b" stroke-width="6"/>
                <circle cx="75" cy="72" r="52" fill="none" stroke="#94a3b8" stroke-width="2"/>
                <!-- Raios -->
                <line x1="75" y1="20" x2="75" y2="124" stroke="#64748b" stroke-width="2"/>
                <line x1="23" y1="72" x2="127" y2="72" stroke="#64748b" stroke-width="2"/>
                <line x1="38" y1="35" x2="112" y2="109" stroke="#64748b" stroke-width="2"/>
                <line x1="112" y1="35" x2="38" y2="109" stroke="#64748b" stroke-width="2"/>
                <!-- Destaque de um raio -->
                <line x1="75" y1="72" x2="127" y2="72" stroke="#ef4444" stroke-width="3.5"/>
                <circle cx="75" cy="72" r="6" fill="#2563eb"/>
                ${valor ? `<rect x="80" y="46" width="52" height="20" rx="6" fill="#ffffff" stroke="#ef4444" stroke-width="1.5"/>
                <text x="106" y="60" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#dc2626" text-anchor="middle">${valor}</text>` : ""}
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${desenhoSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 3)
// ============================================================================
const SVG_CIRC_DIFERENCA = criarSvgCirculo("circunferencia_vs_circulo", "Compara as duas figuras geométricas", "Observa a linha exterior e a região interior");
const SVG_CIRC_RAIO_SIMPLES = criarSvgCirculo("raio", "Elemento da Circunferência", "Liga o centro O a um ponto da circunferência");
const SVG_CIRC_RAIO_6CM = criarSvgCirculo("raio", "Circunferência de Centro O", "Calcula a medida do diâmetro", "r = 6 cm");
const SVG_CIRC_DIAMETRO_SIMPLES = criarSvgCirculo("diametro", "Segmento que passa pelo Centro O", "Une dois pontos da circunferência");
const SVG_CIRC_DIAMETRO_14CM = criarSvgCirculo("diametro", "Círculo de Centro O", "Calcula a medida do raio", "d = 14 cm");
const SVG_CIRC_ELEMENTOS = criarSvgCirculo("elementos_todos", "Observa os segmentos traçados", "O é o centro da circunferência");
const SVG_CIRC_COMPASSO = criarSvgCirculo("compasso", "Abertura do Compasso na Régua", "Traçar uma circunferência com esta abertura");
const SVG_CIRC_RODA = criarSvgCirculo("roda_bicicleta", "Roda de Bicicleta", "Cada raio vai do centro até ao aro", "30 cm");



// ============================================================================
// GERADORES DE SVG - NÍVEL 4: MUNDO DAS SIMETRIAS
// ============================================================================

function criarSvgSimetria(tipo, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    let desenhoSvg = "";

    if (tipo === "borboleta_reflexao") {
        desenhoSvg = `
            <g transform="translate(155, 48)">
                <!-- Asa esquerda -->
                <path d="M85,42 C45,10 12,25 22,62 C12,92 38,118 85,96 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2.5"/>
                <circle cx="48" cy="48" r="10" fill="#a78bfa"/>
                <circle cx="52" cy="84" r="7" fill="#a78bfa"/>
                <!-- Asa direita (espelhada) -->
                <path d="M85,42 C125,10 158,25 148,62 C158,92 132,118 85,96 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2.5"/>
                <circle cx="122" cy="48" r="10" fill="#a78bfa"/>
                <circle cx="118" cy="84" r="7" fill="#a78bfa"/>
                <!-- Corpo -->
                <rect x="81" y="30" width="8" height="76" rx="4" fill="#4c1d95"/>
                <!-- Eixo de simetria vertical -->
                <line x1="85" y1="8" x2="85" y2="128" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5 4"/>
            </g>
        `;
    } else if (tipo === "eixos_quadrado") {
        desenhoSvg = `
            <g transform="translate(175, 50)">
                <rect x="20" y="18" width="90" height="90" fill="#dcfce7" stroke="#15803d" stroke-width="2.8"/>
                <!-- 4 eixos de simetria -->
                <line x1="65" y1="4" x2="65" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="6" y1="63" x2="124" y2="63" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="8" y1="6" x2="122" y2="120" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="122" y1="6" x2="8" y2="120" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
            </g>
        `;
    } else if (tipo === "eixos_retangulo") {
        desenhoSvg = `
            <g transform="translate(155, 62)">
                <rect x="15" y="15" width="140" height="80" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.8"/>
                <!-- 2 eixos de simetria -->
                <line x1="85" y1="2" x2="85" y2="108" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
                <line x1="2" y1="55" x2="168" y2="55" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
            </g>
        `;
    } else if (tipo === "triangulo_equilatero") {
        desenhoSvg = `
            <g transform="translate(175, 48)">
                <polygon points="65,12 12,108 118,108" fill="#fef08a" stroke="#a16207" stroke-width="2.8" stroke-linejoin="round"/>
                <!-- 3 eixos -->
                <line x1="65" y1="2" x2="65" y2="118" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="6" y1="112" x2="98" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="124" y1="112" x2="32" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
            </g>
        `;
    } else if (tipo === "letras_alfabeto") {
        desenhoSvg = `
            <g transform="translate(55, 60)">
                <rect x="0" y="10" width="76" height="86" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
                <text x="38" y="68" font-family="'Roboto', sans-serif" font-size="48" font-weight="900" fill="#1d4ed8" text-anchor="middle">A</text>

                <rect x="98" y="10" width="76" height="86" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
                <text x="136" y="68" font-family="'Roboto', sans-serif" font-size="48" font-weight="900" fill="#15803d" text-anchor="middle">H</text>

                <rect x="196" y="10" width="76" height="86" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
                <text x="234" y="68" font-family="'Roboto', sans-serif" font-size="48" font-weight="900" fill="#c2410c" text-anchor="middle">F</text>

                <rect x="294" y="10" width="76" height="86" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
                <text x="332" y="68" font-family="'Roboto', sans-serif" font-size="48" font-weight="900" fill="#7e22ce" text-anchor="middle">M</text>
            </g>
        `;
    } else if (tipo === "rotacao_catavento_90") {
        desenhoSvg = `
            <g transform="translate(175, 48)">
                <!-- 4 pás simétricas (rotação 90 graus) -->
                <path d="M65,65 L65,12 L98,38 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
                <path d="M65,65 L118,65 L92,98 Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
                <path d="M65,65 L65,118 L32,92 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
                <path d="M65,65 L12,65 L38,32 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
                <circle cx="65" cy="65" r="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
                <!-- Seta curva de rotação -->
                <path d="M108,22 A52,52 0 0,1 122,52" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="118,50 126,50 122,57" fill="#64748b"/>
            </g>
        `;
    } else if (tipo === "rotacao_helice_180") {
        desenhoSvg = `
            <g transform="translate(160, 52)">
                <!-- Hélice de 2 pás opostas (rotação 180 graus / meia volta) -->
                <path d="M80,62 C45,35 15,48 22,68 C28,84 55,75 80,62 Z" fill="#a855f7" stroke="#581c87" stroke-width="2.4"/>
                <path d="M80,62 C115,89 145,76 138,56 C132,40 105,49 80,62 Z" fill="#a855f7" stroke="#581c87" stroke-width="2.4"/>
                <circle cx="80" cy="62" r="6" fill="#fde047" stroke="#1e293b" stroke-width="2.2"/>
                <!-- Arco de meia volta (180 graus) -->
                <path d="M35,28 A52,52 0 0,1 125,28" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 3"/>
                <polygon points="122,25 129,28 123,33" fill="#dc2626"/>
            </g>
        `;
    } else if (tipo === "quadriculado_reflexao") {
        desenhoSvg = `
            <g transform="translate(150, 48)">
                <!-- Grelha 6x4 -->
                <rect x="0" y="0" width="180" height="120" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
                <line x1="30" y1="0" x2="30" y2="120" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="60" y1="0" x2="60" y2="120" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="120" y1="0" x2="120" y2="120" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="150" y1="0" x2="150" y2="120" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="0" y1="30" x2="180" y2="30" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="0" y1="60" x2="180" y2="60" stroke="#e2e8f0" stroke-width="1.5"/>
                <line x1="0" y1="90" x2="180" y2="90" stroke="#e2e8f0" stroke-width="1.5"/>
                <!-- Figura à esquerda -->
                <polygon points="90,30 30,30 60,60 30,90 90,90" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round"/>
                <!-- Figura simétrica à direita -->
                <polygon points="90,30 150,30 120,60 150,90 90,90" fill="#bfdbfe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="4 2" stroke-linejoin="round"/>
                <!-- Eixo vertical central -->
                <line x1="90" y1="-6" x2="90" y2="126" stroke="#dc2626" stroke-width="3"/>
            </g>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${desenhoSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 4)
// ============================================================================
const SVG_SIM_BORBOLETA = criarSvgSimetria("borboleta_reflexao", "Simetria de Reflexão", "A linha vermelha divide a figura em duas metades espelhadas");
const SVG_SIM_EIXOS_QUADRADO = criarSvgSimetria("eixos_quadrado", "Eixos de Simetria do Quadrado", "Observa as linhas verticais, horizontais e diagonais");
const SVG_SIM_EIXOS_RETANGULO = criarSvgSimetria("eixos_retangulo", "Eixos de Simetria do Retângulo", "Dobrando ao longo das linhas vermelhas as metades coincidem");
const SVG_SIM_TRIANGULO_EQUI = criarSvgSimetria("triangulo_equilatero", "Triângulo Equilátero (3 lados iguais)", "Observa os seus eixos de simetria");
const SVG_SIM_LETRAS = criarSvgSimetria("letras_alfabeto", "Simetria nas Letras do Alfabeto", "Analisa cada letra com um espelho imaginário");
const SVG_SIM_CATAVENTO_90 = criarSvgSimetria("rotacao_catavento_90", "Cata-vento com 4 Pás Iguais", "Roda em torno do ponto central");
const SVG_SIM_HELICE_180 = criarSvgSimetria("rotacao_helice_180", "Hélice com 2 Pás Opostas", "Observa o movimento em torno do centro");
const SVG_SIM_QUADRICULADO = criarSvgSimetria("quadriculado_reflexao", "Reflexão em Papel Quadriculado", "A linha vermelha funciona como um espelho");



// ============================================================================
// CONFIGURAÇÃO DO JOGO E PERGUNTAS
// ============================================================================

const CONFIG_JOGO = {
    id: "matematica-4ano-formas-simetrias",
    titulo: "Formas e Simetrias",
    subtituloMenu: "Explora sólidos, polígonos, círculos e espelhos mágicos!",
    cooldownDica: 3,
    niveis: [
        {
            id: 1,
            titulo: "Sólidos e Planificações",
            subtitulo: "Prismas, pirâmides e as suas planificações",
            icone: criarSvgIconeMenu("solidos"),
            corClasse: "bg-vermelho",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Observa a planificação apresentada na imagem.\nQue <span class='destaque-fundo-azul'>sólido geométrico</span> se obtém ao dobrar pelos vincos?",
                    imagemPergunta: SVG_PLAN_CUBO,
                    proporcaoPergunta: "auto",
                    dica: "Conta o número de quadrados iguais: há 6 faces quadradas.",
                    opcoes: ["Cubo", "Pirâmide quadrangular", "Prisma triangular", "Cilindro"],
                    correta: "Cubo"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "Quantas faces, arestas e vértices tem o <span class='destaque-amarelo'>prisma triangular</span> da figura?",
                    imagemPergunta: SVG_SOLIDO_PRISMA_TRI,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 faces, 9 arestas e 6 vértices",
                        "6 faces, 12 arestas e 8 vértices",
                        "4 faces, 6 arestas e 4 vértices",
                        "5 faces, 8 arestas e 5 vértices"
                    ],
                    correta: "5 faces, 9 arestas e 6 vértices"
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Qual é a principal diferença entre as faces laterais\n de um <span class='destaque-texto-verde'>prisma</span> e as de uma <span class='destaque-texto-verde'>pirâmide</span>?",
                    imagemPergunta: SVG_SOLIDO_PIRAMIDE_QUAD,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Nos prismas são retângulos e nas pirâmides são triângulos",
                        "Nos prismas são triângulos e nas pirâmides são quadrados",
                        "Nos prismas são círculos e nas pirâmides são retângulos",
                        "Ambos têm sempre faces laterais quadradas"
                    ],
                    correta: "Nos prismas são retângulos e nas pirâmides são triângulos"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "A figura mostra uma tentativa de planificação de um cubo.\nPor que razão esta planificação <span class='destaque-amarelo'>NÃO</span> permite construir um cubo fechado?",
                    imagemPergunta: SVG_PLAN_CUBO_ERRADA,
                    proporcaoPergunta: "auto",
                    dica: "Conta quantos quadrados existem na imagem.",
                    opcoes: [
                        "Porque só tem 5 quadrados e um cubo precisa de 6 faces",
                        "Porque os quadrados têm tamanhos diferentes",
                        "Porque um cubo precisa de faces triangulares",
                        "Porque o cubo tem 8 faces quadradas"
                    ],
                    correta: "Porque só tem 5 quadrados e um cubo precisa de 6 faces"
                },
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Observa a planificação na imagem.\nA que <span class='destaque-fundo-azul'>sólido geométrico</span> corresponde?",
                    imagemPergunta: SVG_PLAN_PIRAMIDE_QUAD,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Pirâmide quadrangular",
                        "Prisma quadrangular",
                        "Pirâmide triangular",
                        "Cubo"
                    ],
                    correta: "Pirâmide quadrangular"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-fundo-azul'>prisma pentagonal</span> na imagem.\nQuantas faces tem ao todo este sólido?",
                    imagemPergunta: SVG_SOLIDO_PRISMA_PENT,
                    proporcaoPergunta: "auto",
                    dica: "Soma as 2 bases pentagonais com as 5 faces laterais.",
                    opcoes: ["7 faces", "5 faces", "6 faces", "10 faces"],
                    correta: "7 faces"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Na planificação do <span class='destaque-fundo-azul'>prisma triangular</span>, que figuras geométricas observas?",
                    imagemPergunta: SVG_PLAN_PRISMA_TRI,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "3 retângulos e 2 triângulos",
                        "2 retângulos e 3 triângulos",
                        "4 triângulos e 1 quadrado",
                        "5 retângulos iguais"
                    ],
                    correta: "3 retângulos e 2 triângulos"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Quantas arestas e quantos vértices tem a <span class='destaque-fundo-azul'>pirâmide quadrangular</span> da figura?",
                    imagemPergunta: SVG_SOLIDO_PIRAMIDE_QUAD,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "8 arestas e 5 vértices",
                        "6 arestas e 4 vértices",
                        "12 arestas e 8 vértices",
                        "8 arestas e 6 vértices"
                    ],
                    correta: "8 arestas e 5 vértices"
                },
                {
                    id: 109,
                    tipo: "padrao",
                    pergunta: "Observa esta planificação formada por 4 triângulos.\nQue <span class='destaque-fundo-azul'>sólido geométrico</span> se forma quando a dobramos?",
                    imagemPergunta: SVG_PLAN_PIRAMIDE_TRI,
                    proporcaoPergunta: "auto",
                    dica: "A base é um triângulo e tem 3 faces laterais triangulares.",
                    opcoes: [
                        "Pirâmide triangular",
                        "Prisma triangular",
                        "Pirâmide quadrangular",
                        "Cone"
                    ],
                    correta: "Pirâmide triangular"
                },
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Uma pirâmide tem 6 faces no total (1 base e 5 faces laterais).\nQual é o <span class='destaque-fundo-azul'>polígono</span> da sua base?",
                    dica: { tipo: "highlight" },
                    opcoes: ["Pentágono", "Quadrado", "Hexágono", "Triângulo"],
                    correta: "Pentágono"
                },
                {
                    id: 111,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-badge'>paralelepípedo retângulo</span> na imagem.\nQuantas <span class='destaque-fundo'>arestas</span> tem este sólido?",
                    imagemPergunta: SVG_SOLIDO_PARALELEPIPEDO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["12 arestas", "8 arestas", "6 arestas", "10 arestas"],
                    correta: "12 arestas"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Um <span class='destaque-fundo-azul'>prisma</span> tem 18 arestas no total.\nQuantos lados tem cada uma das suas duas bases?",
                    dica: "Num prisma, o número de arestas é sempre o triplo dos lados da base (18 ÷ 3).",
                    opcoes: ["6 lados (hexágono)", "5 lados (pentágono)", "4 lados (quadrado)", "9 lados (eneágono)"],
                    correta: "6 lados (hexágono)"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Observa a planificação na figura.\nQue <span class='destaque-fundo-azul'>sólido geométrico</span> representa?",
                    imagemPergunta: SVG_PLAN_PARALELEPIPEDO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Paralelepípedo retângulo",
                        "Cubo",
                        "Prisma triangular",
                        "Pirâmide quadrangular"
                    ],
                    correta: "Paralelepípedo retângulo"
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Qual destes sólidos geométricos tem exatamente 4 faces, 6 arestas e 4 vértices?",
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Pirâmide triangular",
                        "Prisma triangular",
                        "Pirâmide quadrangular",
                        "Cubo"
                    ],
                    correta: "Pirâmide triangular"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "Quantas <span class='destaque-fundo-azul'>bases</span> tem qualquer prisma?",
                    imagemPergunta: SVG_SOLIDO_PRISMA_PENT,
                    proporcaoPergunta: "auto",
                    dica: "As bases de um prisma são dois polígonos paralelos e geometricamente iguais.",
                    opcoes: [
                        "2 bases iguais e paralelas",
                        "1 única base",
                        "3 bases",
                        "Depende do número de lados"
                    ],
                    correta: "2 bases iguais e paralelas"
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "Para construir a planificação de um <span class='destaque-fundo-azul'>prisma hexagonal</span>,\nde quantos retângulos vais precisar para as faces laterais?",
                    dica: { tipo: "50-50" },
                    opcoes: ["6 retângulos", "2 retângulos", "8 retângulos", "12 retângulos"],
                    correta: "6 retângulos"
                },
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Observa o cubo da imagem.\nQual das afirmações sobre o cubo é <span class='destaque-texto-verde'>verdadeira</span>?",
                    imagemPergunta: SVG_SOLIDO_CUBO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "É um prisma em que todas as faces são quadrados iguais",
                        "É uma pirâmide com 6 faces quadradas",
                        "Tem 8 arestas e 12 vértices",
                        "Tem apenas 4 faces laterais e nenhuma base"
                    ],
                    correta: "É um prisma em que todas as faces são quadrados iguais"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    pergunta: "Uma pirâmide tem 7 vértices no total.\n Que <span class='destaque-fundo-azul'>polígono</span> forma a base desta pirâmide?",
                    dica: "Uma pirâmide tem os vértices da base mais 1 vértice principal no topo (7 - 1 = 6).",
                    opcoes: ["Hexágono", "Heptágono", "Pentágono", "Quadrado"],
                    correta: "Hexágono"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Se dobrarmos a planificação de um cubo, duas faces opostas nunca se tocam.\nQuantos pares de faces opostas tem um cubo?",
                    imagemPergunta: SVG_PLAN_CUBO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["3 pares", "6 pares", "2 pares", "4 pares"],
                    correta: "3 pares"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Qual destes sólidos <span class='destaque-amarelo'>NÃO</span> é um poliedro (ou seja, tem superfície curva)?",
                    dica: { tipo: "highlight" },
                    opcoes: ["Cilindro", "Prisma pentagonal", "Pirâmide triangular", "Cubo"],
                    correta: "Cilindro"
                }
            ]
        },
		
		
		
        {
            id: 2,
            titulo: "Polígonos e Retas",
            subtitulo: "Quadriláteros, retas paralelas e perpendiculares",
            icone: criarSvgIconeMenu("poligonos"),
            corClasse: "bg-rosa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "padrao",
                    pergunta: "Observa o quadrilátero da imagem.\nTem os 4 lados iguais, mas os seus ângulos <span class='destaque-amarelo'>NÃO</span> são retos. Como se chama?",
                    imagemPergunta: SVG_QUAD_LOSANGO,
                    proporcaoPergunta: "auto",
                    dica: "Parece um balão ou diamante com os 4 lados do mesmo comprimento.",
                    opcoes: ["Losango", "Retângulo", "Trapézio", "Quadrado"],
                    correta: "Losango"
                },
                {
                    id: 202,
                    tipo: "padrao",
                    pergunta: "Observa as retas <span class='destaque-fundo-azul'>r</span> e <span class='destaque-fundo-azul'>s</span> na figura.\nComo se classificam estas duas retas?",
                    imagemPergunta: SVG_RETAS_PARALELAS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Retas paralelas",
                        "Retas perpendiculares",
                        "Retas concorrentes oblíquas",
                        "Retas coincidentes"
                    ],
                    correta: "Retas paralelas"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Observa o quadrilátero da imagem.\nTem apenas <span class='destaque-fundo'>um par de lados paralelos</span>. Qual é o seu nome?",
                    imagemPergunta: SVG_QUAD_TRAPEZIO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Trapézio", "Paralelogramo", "Losango", "Retângulo"],
                    correta: "Trapézio"
                },
                {
                    id: 204,
                    tipo: "padrao",
                    pergunta: "Observa as retas <span class='destaque-texto-verde'>a</span> e <span class='destaque-texto-verde'>b</span> na figura.\nAo cruzarem-se formam quatro ângulos retos. Como se chamam?",
                    imagemPergunta: SVG_RETAS_PERPENDICULARES,
                    proporcaoPergunta: "auto",
                    dica: "O pequeno quadrado vermelho no cruzamento indica um ângulo de 90 graus.",
                    opcoes: [
                        "Retas perpendiculares",
                        "Retas paralelas",
                        "Retas oblíquas",
                        "Segmentos paralelos"
                    ],
                    correta: "Retas perpendiculares"
                },
                {
                    id: 205,
                    tipo: "padrao",
                    pergunta: "Observa as quatro figuras na imagem.\nQual delas <span class='destaque-amarelo'>NÃO</span> é um paralelogramo?",
                    imagemPergunta: SVG_QUAD_CONJUNTO,
                    proporcaoPergunta: "auto",
                    dica: "Um paralelogramo tem de ter dois pares de lados paralelos.",
                    opcoes: ["Figura D (Trapézio)", "Figura A (Quadrado)", "Figura B (Retângulo)", "Figura C (Losango)"],
                    correta: "Figura D (Trapézio)"
                },
                {
                    id: 206,
                    tipo: "padrao",
                    pergunta: "Qual é a afirmação verdadeira sobre o <span class='destaque-fundo-azul'>quadrado</span>?",
                    imagemPergunta: SVG_QUAD_QUADRADO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Todo o quadrado é também um retângulo e um losango",
                        "Um quadrado não tem lados paralelos",
                        "Um quadrado tem apenas dois ângulos retos",
                        "Um quadrado não é um quadrilátero"
                    ],
                    correta: "Todo o quadrado é também um retângulo e um losango"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Observa a planta do bairro na imagem.\nQual é a posição relativa entre a <span class='destaque-fundo-azul'>Rua das Flores</span> e a <span class='destaque-fundo-azul'>Rua do Sol</span>?",
                    imagemPergunta: SVG_RETAS_MAPA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "São paralelas",
                        "São perpendiculares",
                        "Cruzam-se num ponto",
                        "Formam um ângulo reto"
                    ],
                    correta: "São paralelas"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    pergunta: "Na planta do bairro, a <span class='destaque-texto-verde'>Avenida Central</span> cruza a <span class='destaque-texto-verde'>Rua das Flores</span>\n formando um ângulo reto.\nComo são essas duas ruas entre si?",
                    imagemPergunta: SVG_RETAS_MAPA,
                    proporcaoPergunta: "auto",
                    dica: "Sempre que duas retas se cruzam a 90 graus, dizem-se perpendiculares.",
                    opcoes: [
                        "Perpendiculares",
                        "Paralelas",
                        "Oblíquas",
                        "Curvas"
                    ],
                    correta: "Perpendiculares"
                },
                {
                    id: 209,
                    tipo: "padrao",
                    pergunta: "Observa o retângulo na figura.\nO que distingue um <span class='destaque-fundo-azul'>quadrado</span> de um retângulo qualquer?",
                    imagemPergunta: SVG_QUAD_RETANGULO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "O quadrado tem os 4 lados todos com o mesmo comprimento",
                        "O quadrado tem 4 ângulos retos e o retângulo não",
                        "O retângulo tem 5 lados e o quadrado tem 4",
                        "O quadrado não tem lados opostos paralelos"
                    ],
                    correta: "O quadrado tem os 4 lados todos com o mesmo comprimento"
                },
                {
                    id: 210,
                    tipo: "padrao",
                    pergunta: "Observa as retas <span class='destaque-amarelo'>m</span> e <span class='destaque-amarelo'>n</span> na imagem.\nElas cruzam-se num ponto, mas os ângulos formados não são retos. Como se chamam?",
                    imagemPergunta: SVG_RETAS_OBLIQUAS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Retas concorrentes oblíquas",
                        "Retas perpendiculares",
                        "Retas paralelas",
                        "Retas sem fim"
                    ],
                    correta: "Retas concorrentes oblíquas"
                },
                {
                    id: 211,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-fundo-azul'>paralelogramo</span> na imagem.\nQuantos pares de lados paralelos tem esta figura?",
                    imagemPergunta: SVG_QUAD_PARALELOGRAMO,
                    proporcaoPergunta: "auto",
                    dica: "Os lados de cima e de baixo são paralelos, e os da esquerda e direita também.",
                    opcoes: ["2 pares", "1 par", "4 pares", "Nenhum par"],
                    correta: "2 pares"
                },
                {
                    id: 212,
                    tipo: "padrao",
                    pergunta: "Que propriedade têm em comum o <span class='destaque-fundo-azul'>quadrado</span> e o <span class='destaque-fundo-azul'>losango</span>?",
                    imagemPergunta: SVG_QUAD_CONJUNTO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Ambos têm os 4 lados iguais",
                        "Ambos têm sempre 4 ângulos retos",
                        "Ambos têm apenas um par de lados paralelos",
                        "Ambos têm 3 lados"
                    ],
                    correta: "Ambos têm os 4 lados iguais"
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "Na planta do bairro, observa a <span class='destaque-amarelo'>Travessa</span> a cruzar a <span class='destaque-amarelo'>Rua das Flores</span>.\nElas cruzam-se sem formar ângulo reto, logo são retas...",
                    imagemPergunta: SVG_RETAS_MAPA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Concorrentes oblíquas",
                        "Paralelas",
                        "Perpendiculares",
                        "Horizontais"
                    ],
                    correta: "Concorrentes oblíquas"
                },
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "Quantos ângulos retos tem um <span class='destaque-fundo-azul'>retângulo</span>?",
                    imagemPergunta: SVG_QUAD_RETANGULO,
                    proporcaoPergunta: "auto",
                    dica: "Olha para os quatro cantos da figura na imagem.",
                    opcoes: ["4 ângulos retos", "2 ângulos retos", "1 ângulo reto", "Nenhum ângulo reto"],
                    correta: "4 ângulos retos"
                },
                {
                    id: 215,
                    tipo: "padrao",
                    pergunta: "Se duas retas num plano <span class='destaque-amarelo'>nunca se cruzam</span>,\n por mais que as prolongues, dizem-se...",
                    imagemPergunta: SVG_RETAS_PARALELAS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Retas paralelas",
                        "Retas perpendiculares",
                        "Retas concorrentes",
                        "Retas secantes"
                    ],
                    correta: "Retas paralelas"
                },
                {
                    id: 216,
                    tipo: "padrao",
                    pergunta: "Um polígono tem 4 lados iguais e 4 ângulos retos.\nQual é o nome mais específico deste quadrilátero?",
                    dica: { tipo: "50-50" },
                    opcoes: ["Quadrado", "Losango", "Trapézio", "Pentágono"],
                    correta: "Quadrado"
                },
                {
                    id: 217,
                    tipo: "padrao",
                    pergunta: "Observa as figuras A, B, C e D.\nQuais delas têm <span class='destaque-texto-verde'>todos os ângulos retos</span>?",
                    imagemPergunta: SVG_QUAD_CONJUNTO,
                    proporcaoPergunta: "auto",
                    dica: "Procura as figuras cujos cantos são iguais aos de uma folha de caderno.",
                    opcoes: [
                        "Figura A e Figura B",
                        "Figura A e Figura C",
                        "Figura C e Figura D",
                        "Apenas a Figura A"
                    ],
                    correta: "Figura A e Figura B"
                },
                {
                    id: 218,
                    tipo: "padrao",
                    pergunta: "Num retângulo, dois lados opostos medem 8 cm cada um,\n e os outros dois medem 5 cm cada um.\nQual é o <span class='destaque-fundo'>perímetro</span> deste retângulo?",
                    imagemPergunta: SVG_QUAD_RETANGULO,
                    proporcaoPergunta: "auto",
                    dica: "Soma o comprimento dos 4 lados: 8 + 5 + 8 + 5.",
                    opcoes: ["26 cm", "13 cm", "40 cm", "21 cm"],
                    correta: "26 cm"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Os carris de uma linha de comboio reta dão-nos a ideia de...",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Retas paralelas",
                        "Retas perpendiculares",
                        "Retas concorrentes",
                        "Um círculo"
                    ],
                    correta: "Retas paralelas"
                },
                {
                    id: 220,
                    tipo: "padrao",
                    pergunta: "Qual destas afirmações sobre os quadriláteros é <span class='destaque-amarelo'>FALSA</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Todos os trapézios têm 4 ângulos retos",
                        "Todos os quadriláteros têm 4 lados",
                        "Todo o quadrado é um retângulo",
                        "O losango tem 4 lados iguais"
                    ],
                    correta: "Todos os trapézios têm 4 ângulos retos"
                }
            ]
        },
        {
            id: 3,
            titulo: "Círculo e Circunferência",
            subtitulo: "Centro, raio, diâmetro e construções",
            icone: criarSvgIconeMenu("circulo"),
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "Observa as duas figuras na imagem.\nQual é a diferença entre uma <span class='destaque-fundo-azul'>circunferência</span> e um <span class='destaque-fundo-azul'>círculo</span>?",
                    imagemPergunta: SVG_CIRC_DIFERENCA,
                    proporcaoPergunta: "auto",
                    dica: "Um anel ou arco representa uma circunferência; uma moeda ou prato representa um círculo.",
                    opcoes: [
                        "A circunferência é apenas a linha curva; o círculo inclui a linha e o seu interior",
                        "O círculo é apenas a linha curva; a circunferência tem o interior pintado",
                        "São exatamente a mesma figura geométrica",
                        "A circunferência tem lados retos e o círculo não"
                    ],
                    correta: "A circunferência é apenas a linha curva; o círculo inclui a linha e o seu interior"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "Observa o segmento de reta a vermelho que une o <span class='destaque-texto-verde'>centro O</span>\n a um ponto da circunferência.\nComo se chama este segmento?",
                    imagemPergunta: SVG_CIRC_RAIO_SIMPLES,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["Raio", "Diâmetro", "Centro", "Perímetro"],
                    correta: "Raio"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Na figura, o raio da circunferência mede <span class='destaque-fundo'>6 cm</span>.\nQuanto mede o seu <span class='destaque-fundo-azul'>diâmetro</span>?",
                    imagemPergunta: SVG_CIRC_RAIO_6CM,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["12 cm", "3 cm", "6 cm", "18 cm"],
                    correta: "12 cm"
                },
                {
                    id: 304,
                    tipo: "padrao",
                    pergunta: "Observa o segmento de reta a roxo que une dois pontos da circunferência passando pelo <span class='destaque-texto-verde'>centro O</span>.\nComo se chama este segmento?",
                    imagemPergunta: SVG_CIRC_DIAMETRO_SIMPLES,
                    proporcaoPergunta: "auto",
                    dica: "É o maior segmento que cabe dentro de uma circunferência e equivale a dois raios.",
                    opcoes: ["Diâmetro", "Raio", "Corda", "Arco"],
                    correta: "Diâmetro"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "O diâmetro do círculo da imagem mede <span class='destaque-amarelo'>14 cm</span>.\nQual é a medida do seu <span class='destaque-fundo-azul'>raio</span>?",
                    imagemPergunta: SVG_CIRC_DIAMETRO_14CM,
                    proporcaoPergunta: "auto",
                    dica: "O raio é sempre metade do diâmetro (14 ÷ 2).",
                    opcoes: ["7 cm", "28 cm", "14 cm", "10 cm"],
                    correta: "7 cm"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Observa a imagem da circunferência de <span class='destaque-texto-verde'>centro O</span>.\nQual dos segmentos representados corresponde a um <span class='destaque-fundo-azul'>diâmetro</span>?",
                    imagemPergunta: SVG_CIRC_ELEMENTOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Segmento [AB]",
                        "Segmento [OC]",
                        "Segmento [DE]",
                        "Ponto O"
                    ],
                    correta: "Segmento [AB]"
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "A Rita abriu o compasso na régua como mostra a imagem e traçou uma circunferência.\nQual será o <span class='destaque-fundo-azul'>diâmetro</span> da circunferência desenhada?",
                    imagemPergunta: SVG_CIRC_COMPASSO,
                    proporcaoPergunta: "auto",
                    dica: "A abertura do compasso corresponde ao raio (4 cm). Multiplica por 2 para achar o diâmetro.",
                    opcoes: ["8 cm", "4 cm", "2 cm", "16 cm"],
                    correta: "8 cm"
                },
                {
                    id: 308,
                    tipo: "padrao",
                    pergunta: "Na roda de bicicleta da imagem, cada raio metálico mede <span class='destaque-fundo'>30 cm</span>.\nQual é o diâmetro total desta roda?",
                    imagemPergunta: SVG_CIRC_RODA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["60 cm", "15 cm", "30 cm", "90 cm"],
                    correta: "60 cm"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Se quiseres desenhar com o compasso uma circunferência com <span class='destaque-amarelo'>10 cm de diâmetro</span>,\nqual deve ser a abertura do teu compasso?",
                    dica: "A abertura do compasso é igual ao raio, que é metade do diâmetro.",
                    opcoes: ["5 cm", "10 cm", "20 cm", "2 cm"],
                    correta: "5 cm"
                },
                {
                    id: 310,
                    tipo: "padrao",
                    pergunta: "Observa a circunferência de <span class='destaque-texto-verde'>centro O</span>.\nQual destes segmentos representa um <span class='destaque-fundo-azul'>raio</span>?",
                    imagemPergunta: SVG_CIRC_ELEMENTOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Segmento [OC]",
                        "Segmento [DE]",
                        "Segmento [AB]",
                        "Nenhum deles"
                    ],
                    correta: "Segmento [OC]"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Todos os pontos de uma circunferência estão à mesma distância do seu...",
                    imagemPergunta: SVG_CIRC_RAIO_SIMPLES,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["Centro", "Diâmetro", "Vértice", "Lado"],
                    correta: "Centro"
                },
                {
                    id: 312,
                    tipo: "padrao",
                    pergunta: "Quantos raios diferentes é possível traçar numa mesma circunferência?",
                    dica: "Uma circunferência é formada por uma infinidade de pontos.",
                    opcoes: [
                        "Raios infinitos (todos com a mesma medida)",
                        "Apenas 2 raios",
                        "Apenas 4 raios",
                        "Apenas 1 raio"
                    ],
                    correta: "Raios infinitos (todos com a mesma medida)"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "Qual destes objetos do dia a dia dá melhor a ideia de uma\n <span class='destaque-fundo-azul'>circunferência</span> (e não de um círculo)?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Um arco de ginástica",
                        "Uma moeda de 1 euro",
                        "Uma pizza inteira",
                        "Um prato raso"
                    ],
                    correta: "Um arco de ginástica"
                },
                {
                    id: 314,
                    tipo: "padrao",
                    pergunta: "Um jardim circular tem <span class='destaque-fundo'>18 metros</span> de diâmetro.\nQual é a distância do centro do jardim até à vedação exterior?",
                    dica: "A distância do centro até à borda é o raio (metade de 18 metros).",
                    opcoes: ["9 metros", "36 metros", "18 metros", "6 metros"],
                    correta: "9 metros"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "Observa os segmentos [AB] e [DE] na imagem.\nPor que razão o segmento [DE] <span class='destaque-amarelo'>NÃO</span> é um diâmetro?",
                    imagemPergunta: SVG_CIRC_ELEMENTOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Porque não passa pelo centro O",
                        "Porque é uma linha curva",
                        "Porque sai fora da circunferência",
                        "Porque é maior do que o segmento [AB]"
                    ],
                    correta: "Porque não passa pelo centro O"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Uma moeda tem <span class='destaque-fundo'>2,5 cm</span> de diâmetro.\nSe colocares duas moedas iguais encostadas lado a lado em linha reta, qual será o comprimento total?",
                    dica: { tipo: "50-50" },
                    opcoes: ["5 cm", "2,5 cm", "1,25 cm", "7,5 cm"],
                    correta: "5 cm"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Numa circunferência de <span class='destaque-texto-verde'>centro O</span>, o segmento [OA] é um raio e mede <span class='destaque-texto-vermelho'>9 cm</span>.\nSe marcares outro ponto P na mesma circunferência, quanto medirá o segmento [OP]?",
                    dica: "Todos os raios da mesma circunferência têm exatamente o mesmo comprimento.",
                    opcoes: ["9 cm", "18 cm", "4,5 cm", "Não é possível saber"],
                    correta: "9 cm"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Qual é a relação matemática correta entre o\n <span class='destaque-fundo-azul'>diâmetro (d)</span> e o <span class='destaque-fundo-azul'>raio (r)</span> de um círculo?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "O diâmetro é o dobro do raio",
                        "O raio é o dobro do diâmetro",
                        "O diâmetro é o triplo do raio",
                        "O raio e o diâmetro são sempre iguais"
                    ],
                    correta: "O diâmetro é o dobro do raio"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "O Pedro espetou uma estaca no chão do recreio, prendeu-lhe uma corda esticada com <span class='destaque-fundo'>3 metros</span> e riscou o chão dando uma volta completa.\nQue figura desenhou no chão?",
                    dica: "A estaca é o centro e a corda esticada de 3 metros funciona como o raio.",
                    opcoes: [
                        "Uma circunferência com 3 metros de raio (6 metros de diâmetro)",
                        "Uma circunferência com 3 metros de diâmetro",
                        "Um quadrado com 3 metros de lado",
                        "Uma circunferência com 1,5 metros de raio"
                    ],
                    correta: "Uma circunferência com 3 metros de raio (6 metros de diâmetro)"
                },
                {
                    id: 320,
                    tipo: "padrao",
                    pergunta: "Qual das seguintes afirmações é <span class='destaque-amarelo'>FALSA</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Um círculo tem 4 eixos de simetria apenas",
                        "O centro de um círculo fica exatamente a meio de qualquer diâmetro",
                        "Todos os raios de um círculo têm a mesma medida",
                        "O diâmetro divide o círculo em dois semicírculos iguais"
                    ],
                    correta: "Um círculo tem 4 eixos de simetria apenas"
                }
            ]
        },
        {
            id: 4,
            titulo: "Mundo das Simetrias",
            subtitulo: "Simetria de reflexão e simetria de rotação",
            icone: criarSvgIconeMenu("simetrias"),
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "padrao",
                    pergunta: "Observa a borboleta e a linha a vermelho na imagem.\nComo se chama essa linha que divide a figura em duas partes exatamente iguais quando dobrada?",
                    imagemPergunta: SVG_SIM_BORBOLETA,
                    proporcaoPergunta: "auto",
                    dica: "Funciona como um espelho que reflete um lado no outro.",
                    opcoes: [
                        "Eixo de simetria",
                        "Diâmetro",
                        "Diagonal",
                        "Raio de rotação"
                    ],
                    correta: "Eixo de simetria"
                },
                {
                    id: 402,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-fundo-azul'>quadrado</span> na figura.\nQuantos eixos de simetria tem um quadrado?",
                    imagemPergunta: SVG_SIM_EIXOS_QUADRADO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["4 eixos", "2 eixos", "1 eixo", "8 eixos"],
                    correta: "4 eixos"
                },
                {
                    id: 403,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-texto-verde'>retângulo</span> na imagem.\nQuantos eixos de simetria tem este retângulo?",
                    imagemPergunta: SVG_SIM_EIXOS_RETANGULO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["2 eixos", "4 eixos", "1 eixo", "Nenhum eixo"],
                    correta: "2 eixos"
                },
                {
                    id: 404,
                    tipo: "padrao",
                    pergunta: "Observa as quatro letras na imagem: <span class='destaque-fundo'>A</span>, <span class='destaque-fundo'>H</span>, <span class='destaque-fundo'>F</span> e <span class='destaque-fundo'>M</span>.\nQual destas letras <span class='destaque-amarelo'>NÃO</span> tem simetria de reflexão?",
                    imagemPergunta: SVG_SIM_LETRAS,
                    proporcaoPergunta: "auto",
                    dica: "Se colocares um espelho na vertical ou na horizontal sobre a letra F, os dois lados não coincidem.",
                    opcoes: ["Letra F", "Letra A", "Letra H", "Letra M"],
                    correta: "Letra F"
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Observa o <span class='destaque-fundo'>triângulo equilátero</span> (3 lados iguais) na imagem.\nQuantos eixos de simetria possui esta figura?",
                    imagemPergunta: SVG_SIM_TRIANGULO_EQUI,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["3 eixos", "1 eixo", "6 eixos", "2 eixos"],
                    correta: "3 eixos"
                },
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "Se rodarmos o cata-vento da imagem um <span class='destaque-fundo-azul'>quarto de volta</span> em torno do centro, a forma mantém a mesma aparência.\nA quantos graus corresponde um quarto de volta?",
                    imagemPergunta: SVG_SIM_CATAVENTO_90,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["90 graus", "180 graus", "45 graus", "360 graus"],
                    correta: "90 graus"
                },
                {
                    id: 407,
                    tipo: "padrao",
                    pergunta: "Observa a hélice de duas pás na imagem.\nQue rotação mínima é necessária para que a hélice\n volte a ficar exatamente na mesma posição?",
                    imagemPergunta: SVG_SIM_HELICE_180,
                    proporcaoPergunta: "auto",
                    dica: "É preciso dar meia volta em torno do ponto amarelo central.",
                    opcoes: [
                        "Meia volta (180 graus)",
                        "Um quarto de volta (90 graus)",
                        "Um terço de volta (120 graus)",
                        "Não tem simetria de rotação"
                    ],
                    correta: "Meia volta (180 graus)"
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "Observa a figura desenhada em papel quadriculado.\nNa <span class='destaque-fundo-azul'>simetria de reflexão</span>, a distância de cada ponto ao eixo vermelho é...",
                    imagemPergunta: SVG_SIM_QUADRICULADO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Exatamente igual dos dois lados do eixo",
                        "Sempre maior do lado direito",
                        "Sempre o dobro do lado esquerdo",
                        "Diferente em cada quadrícula"
                    ],
                    correta: "Exatamente igual dos dois lados do eixo"
                },
                {
                    id: 409,
                    tipo: "padrao",
                    pergunta: "Observa as quatro letras na imagem.\nQual delas tem <span class='destaque-texto-verde'>dois eixos de simetria</span> (um vertical e um horizontal)\n e também simetria de rotação de meia volta?",
                    imagemPergunta: SVG_SIM_LETRAS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["Letra H", "Letra A", "Letra M", "Letra F"],
                    correta: "Letra H"
                },
                {
                    id: 410,
                    tipo: "padrao",
                    pergunta: "Qual a razão de as diagonais de um retângulo (que não seja quadrado) <span class='destaque-amarelo'>NÃO</span> serem eixos de simetria?",
                    imagemPergunta: SVG_SIM_EIXOS_RETANGULO,
                    proporcaoPergunta: "auto",
                    dica: "Experimenta imaginar uma folha retangular A4 dobrada de canto a canto: as pontas não ficam sobrepostas.",
                    opcoes: [
                        "Porque ao dobrar pela diagonal as duas metades não coincidem",
                        "Porque o retângulo não tem diagonais",
                        "Porque as diagonais são linhas curvas",
                        "Porque o retângulo só tem 1 eixo de simetria"
                    ],
                    correta: "Porque ao dobrar pela diagonal as duas metades não coincidem"
                },
                {
                    id: 411,
                    tipo: "padrao",
                    pergunta: "Uma <span class='destaque-fundo-azul'>meia volta</span> corresponde a uma rotação de quantos graus?",
                    imagemPergunta: SVG_SIM_HELICE_180,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["180 graus", "90 graus", "270 graus", "60 graus"],
                    correta: "180 graus"
                },
                {
                    id: 412,
                    tipo: "padrao",
                    pergunta: "Um losango (que não seja quadrado) tem os 4 lados iguais.\nQuantos eixos de simetria tem esse losango?",
                    dica: { tipo: "50-50" },
                    opcoes: ["2 eixos (as suas diagonais)", "4 eixos", "1 eixo", "Nenhum eixo"],
                    correta: "2 eixos (as suas diagonais)"
                },
                {
                    id: 413,
                    tipo: "padrao",
                    pergunta: "Qual destas letras do alfabeto tem <span class='destaque-fundo'>simetria de rotação</span> de meia volta (180 graus), mas <span class='destaque-amarelo'>NÃO</span> tem simetria de reflexão?",
                    dica: "Se virares esta letra de pernas para o ar, ela continua a ler-se exatamente igual.",
                    opcoes: ["Letra S", "Letra A", "Letra T", "Letra V"],
                    correta: "Letra S"
                },
                {
                    id: 414,
                    tipo: "padrao",
                    pergunta: "Quantos eixos de simetria tem um <span class='destaque-fundo-azul'>círculo</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Infinitos eixos (qualquer reta que passe pelo centro)",
                        "Apenas 4 eixos",
                        "Apenas 2 eixos",
                        "Nenhum eixo"
                    ],
                    correta: "Infinitos eixos (qualquer reta que passe pelo centro)"
                },
                {
                    id: 415,
                    tipo: "padrao",
                    pergunta: "Na figura quadriculada, um ponto está a <span class='destaque-fundo'>2 quadrículas</span>\n à esquerda do eixo de simetria.\nOnde ficará o seu <span class='destaque-texto-verde'>ponto simétrico</span>?",
                    imagemPergunta: SVG_SIM_QUADRICULADO,
                    proporcaoPergunta: "auto",
                    dica: "A distância ao eixo mantém-se igual, mas do lado oposto.",
                    opcoes: [
                        "A 2 quadrículas à direita do eixo, na mesma linha",
                        "A 4 quadrículas à direita do eixo",
                        "A 2 quadrículas acima do eixo",
                        "Em cima do próprio eixo"
                    ],
                    correta: "A 2 quadrículas à direita do eixo, na mesma linha"
                },
                {
                    id: 416,
                    tipo: "padrao",
                    pergunta: "Um pentágono regular tem 5 lados iguais e 5 ângulos iguais.\nQuantos eixos de simetria tem este polígono?",
                    dica: { tipo: "50-50" },
                    opcoes: ["5 eixos", "10 eixos", "2 eixos", "1 eixo"],
                    correta: "5 eixos"
                },
                {
                    id: 417,
                    tipo: "padrao",
                    pergunta: "Observa o cata-vento de 4 pás iguais.\nSe o rodares <span class='destaque-texto-verde'>dois quartos de volta</span> seguidos, que rotação fizeste no total?",
                    imagemPergunta: SVG_SIM_CATAVENTO_90,
                    proporcaoPergunta: "auto",
                    dica: "Soma 90 graus + 90 graus.",
                    opcoes: [
                        "Meia volta (180 graus)",
                        "Um quarto de volta (90 graus)",
                        "Uma volta completa (360 graus)",
                        "Três quartos de volta (270 graus)"
                    ],
                    correta: "Meia volta (180 graus)"
                },
                {
                    id: 418,
                    tipo: "padrao",
                    pergunta: "Qual destas figuras ou sinais tem tanto\n <span class='destaque-fundo-azul'>simetria de reflexão</span> como <span class='destaque-fundo-azul'>simetria de rotação</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Uma cruz grega com 4 braços iguais",
                        "Uma seta apontada apenas para a direita",
                        "Um triângulo com os três lados diferentes",
                        "A letra P"
                    ],
                    correta: "Uma cruz grega com 4 braços iguais"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Um <span class='destaque-fundo-azul'>paralelogramo obliquângulo</span> (lados opostos iguais, mas sem ângulos retos e com lados consecutivos diferentes) tem...",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Simetria de rotação de 180 graus, mas 0 eixos de reflexão",
                        "4 eixos de simetria de reflexão",
                        "2 eixos de simetria de reflexão",
                        "Simetria de rotação de 90 graus"
                    ],
                    correta: "Simetria de rotação de 180 graus, mas 0 eixos de reflexão"
                },
                {
                    id: 420,
                    tipo: "padrao",
                    pergunta: "Quando observas a tua imagem refletida num espelho plano, que transformação geométrica está a acontecer?",
                    imagemPergunta: SVG_SIM_BORBOLETA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Uma reflexão",
                        "Uma rotação de 90 graus",
                        "Uma ampliação",
                        "Uma divisão em partes desiguais"
                    ],
                    correta: "Uma reflexão"
                }
            ]
        }
    ]
};