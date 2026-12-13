// ============================================================================
// ÍCONES SVG DO MENU INICIAL (INTEGRADOS NO QUESTOES.JS)
// ============================================================================
function criarSvgIconeMenu(tipo) {
    let conteudo = "";

    if (tipo === "areas") {
        // Nível 1: Grelha de área (cm² / m²)
        conteudo = `
            <rect x="18" y="18" width="44" height="44" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="32.6" y1="18" x2="32.6" y2="62" stroke="#2563eb" stroke-width="2"/>
            <line x1="47.3" y1="18" x2="47.3" y2="62" stroke="#2563eb" stroke-width="2"/>
            <line x1="18" y1="32.6" x2="62" y2="32.6" stroke="#2563eb" stroke-width="2"/>
            <line x1="18" y1="47.3" x2="62" y2="47.3" stroke="#2563eb" stroke-width="2"/>
            <rect x="18" y="18" width="14.6" height="14.6" fill="#3b82f6"/>
        `;
    } else if (tipo === "perimetro_area") {
        // Nível 2: Contorno destacado (Perímetro) + interior (Área)
        conteudo = `
            <rect x="15" y="24" width="50" height="32" rx="4" fill="#dcfce7" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 3"/>
            <line x1="31.6" y1="24" x2="31.6" y2="56" stroke="#16a34a" stroke-width="1.5"/>
            <line x1="48.3" y1="24" x2="48.3" y2="56" stroke="#16a34a" stroke-width="1.5"/>
            <line x1="15" y1="40" x2="65" y2="40" stroke="#16a34a" stroke-width="1.5"/>
        `;
    } else if (tipo === "capacidades") {
        // Nível 3: Jarro medidor com líquido
        conteudo = `
            <path d="M24,18 L52,18 L52,60 C52,63 49,65 46,65 L30,65 C27,65 24,63 24,60 Z" fill="#ffedd5" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>
            <path d="M25.5,38 L50.5,38 L50.5,60 C50.5,62 48.5,63.5 46,63.5 L30,63.5 C27.5,63.5 25.5,62 25.5,60 Z" fill="#38bdf8"/>
            <path d="M52,25 L60,25 C63,25 63,46 60,46 L52,46" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>
            <line x1="32" y1="28" x2="42" y2="28" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="32" y1="38" x2="45" y2="38" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="32" y1="48" x2="42" y2="48" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
        `;
    } else if (tipo === "estimativas") {
        // Nível 4: Garrafa + quadrado de medida (comparação e estimativa)
        conteudo = `
            <rect x="22" y="30" width="20" height="34" rx="4" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.8"/>
            <rect x="27" y="18" width="10" height="12" rx="2" fill="#d8b4fe" stroke="#7e22ce" stroke-width="2.5"/>
            <rect x="26" y="14" width="12" height="4" rx="1.5" fill="#581c87"/>
            <rect x="46" y="42" width="18" height="18" rx="3" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>
            <text x="55" y="55" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#854d0e" text-anchor="middle">?</text>
        `;
    }

    const svg = `
        <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
            ${conteudo}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// MÓDULO: MESTRE DAS MEDIDAS - ÁREAS E CAPACIDADES (4.º ANO - AE)
// ============================================================================

function svgParaDataUri(svgString) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svgString.trim());
}

// ============================================================================
// ÍCONES SVG DO MENU INICIAL (INTEGRADOS NO QUESTOES.JS)
// ============================================================================
function criarSvgIconeMenu(tipo) {
    let conteudo = "";

    if (tipo === "areas") {
        conteudo = `
            <rect x="18" y="18" width="44" height="44" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="32.6" y1="18" x2="32.6" y2="62" stroke="#2563eb" stroke-width="2"/>
            <line x1="47.3" y1="18" x2="47.3" y2="62" stroke="#2563eb" stroke-width="2"/>
            <line x1="18" y1="32.6" x2="62" y2="32.6" stroke="#2563eb" stroke-width="2"/>
            <line x1="18" y1="47.3" x2="62" y2="47.3" stroke="#2563eb" stroke-width="2"/>
            <rect x="18" y="18" width="14.6" height="14.6" fill="#3b82f6"/>
        `;
    } else if (tipo === "perimetro_area") {
        conteudo = `
            <rect x="15" y="24" width="50" height="32" rx="4" fill="#dcfce7" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="6 3"/>
            <line x1="31.6" y1="24" x2="31.6" y2="56" stroke="#16a34a" stroke-width="1.5"/>
            <line x1="48.3" y1="24" x2="48.3" y2="56" stroke="#16a34a" stroke-width="1.5"/>
            <line x1="15" y1="40" x2="65" y2="40" stroke="#16a34a" stroke-width="1.5"/>
        `;
    } else if (tipo === "capacidades") {
        conteudo = `
            <path d="M24,18 L52,18 L52,60 C52,63 49,65 46,65 L30,65 C27,65 24,63 24,60 Z" fill="#ffedd5" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>
            <path d="M25.5,38 L50.5,38 L50.5,60 C50.5,62 48.5,63.5 46,63.5 L30,63.5 C27.5,63.5 25.5,62 25.5,60 Z" fill="#38bdf8"/>
            <path d="M52,25 L60,25 C63,25 63,46 60,46 L52,46" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>
            <line x1="32" y1="28" x2="42" y2="28" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="32" y1="38" x2="45" y2="38" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="32" y1="48" x2="42" y2="48" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>
        `;
    } else if (tipo === "estimativas") {
        conteudo = `
            <rect x="22" y="30" width="20" height="34" rx="4" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.8"/>
            <rect x="27" y="18" width="10" height="12" rx="2" fill="#d8b4fe" stroke="#7e22ce" stroke-width="2.5"/>
            <rect x="26" y="14" width="12" height="4" rx="1.5" fill="#581c87"/>
            <rect x="46" y="42" width="18" height="18" rx="3" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>
            <text x="55" y="55" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#854d0e" text-anchor="middle">?</text>
        `;
    }

    const svg = `
        <svg viewBox="0 0 80 80" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
            ${conteudo}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// GERADORES DE SVG - NÍVEL 1: CALCULADOR DE ÁREAS (cm² e m²)
// ============================================================================

function criarSvgGrelhaArea(colunas, linhas, tamanhoCelula, corPreenchimento, corBorda, titulo, subtitulo = "", mostrarCotas = false, unidade = "cm") {
    const largura = 480;
    const altura = 250;
    const larguraFigura = colunas * tamanhoCelula;
    const alturaFigura = linhas * tamanhoCelula;
    const inicioX = Math.round((largura - larguraFigura) / 2);
    const inicioY = Math.round((altura - alturaFigura) / 2) + 4;

    let celulas = "";
    for (let l = 0; l < linhas; l++) {
        for (let c = 0; c < colunas; c++) {
            const x = inicioX + c * tamanhoCelula;
            const y = inicioY + l * tamanhoCelula;
            celulas += `<rect x="${x}" y="${y}" width="${tamanhoCelula}" height="${tamanhoCelula}" fill="${corPreenchimento}" stroke="${corBorda}" stroke-width="1.8"/>`;
        }
    }

    let cotasSvg = "";
    if (mostrarCotas) {
        cotasSvg = `
            <text x="${inicioX + larguraFigura / 2}" y="${inicioY - 8}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="middle">${colunas} ${unidade}</text>
            <text x="${inicioX - 10}" y="${inicioY + alturaFigura / 2 + 4}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="end">${linhas} ${unidade}</text>
        `;
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${celulas}
            <rect x="${inicioX}" y="${inicioY}" width="${larguraFigura}" height="${alturaFigura}" fill="none" stroke="${corBorda}" stroke-width="2.8"/>
            ${cotasSvg}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgRetanguloCotado(compText, largText, corPreenchimento, corBorda, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    const rectW = 190;
    const rectH = 100;
    const x = Math.round((largura - rectW) / 2);
    const y = 74;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            <rect x="${x}" y="${y}" width="${rectW}" height="${rectH}" fill="${corPreenchimento}" stroke="${corBorda}" stroke-width="3"/>
            <text x="${x + rectW / 2}" y="${y - 10}" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#1e293b" text-anchor="middle">${compText}</text>
            <text x="${x - 12}" y="${y + rectH / 2 + 5}" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#1e293b" text-anchor="end">${largText}</text>
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgQuadradoCotado(ladoText, corPreenchimento, corBorda, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    const lado = 112;
    const x = Math.round((largura - lado) / 2);
    const y = 68;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            <rect x="${x}" y="${y}" width="${lado}" height="${lado}" fill="${corPreenchimento}" stroke="${corBorda}" stroke-width="3"/>
            <!-- Traços de igualdade -->
            <line x1="${x + lado / 2}" y1="${y - 5}" x2="${x + lado / 2}" y2="${y + 5}" stroke="#dc2626" stroke-width="2.4"/>
            <line x1="${x + lado / 2}" y1="${y + lado - 5}" x2="${x + lado / 2}" y2="${y + lado + 5}" stroke="#dc2626" stroke-width="2.4"/>
            <line x1="${x - 5}" y1="${y + lado / 2}" x2="${x + 5}" y2="${y + lado / 2}" stroke="#dc2626" stroke-width="2.4"/>
            <line x1="${x + lado - 5}" y1="${y + lado / 2}" x2="${x + lado + 5}" y2="${y + lado / 2}" stroke="#dc2626" stroke-width="2.4"/>
            <text x="${x - 14}" y="${y + lado / 2 + 5}" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#1e293b" text-anchor="end">${ladoText}</text>
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgUnidadeCm2() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Quadrado Unitário de Referência</text>
            <rect x="195" y="76" width="90" height="90" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
            <text x="240" y="66" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#0369a1" text-anchor="middle">1 cm</text>
            <text x="183" y="126" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#0369a1" text-anchor="end">1 cm</text>
            <text x="240" y="129" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#0c4a6e" text-anchor="middle">?</text>
            <text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Quadrado com 1 cm de lado</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 1)
// ============================================================================
const SVG_AREA_UNIDADE_CM2 = criarSvgUnidadeCm2();
const SVG_AREA_GRELHA_5X3 = criarSvgGrelhaArea(5, 3, 34, "#dbeafe", "#1d4ed8", "Retângulo em Malha Quadriculada", "Cada quadrícula mede 1 cm²", false);
const SVG_AREA_GRELHA_4X4 = criarSvgGrelhaArea(4, 4, 30, "#dcfce7", "#15803d", "Quadrado em Malha Quadriculada", "Cada quadrícula mede 1 cm²", true, "cm");
const SVG_AREA_GRELHA_6X4 = criarSvgGrelhaArea(6, 4, 28, "#fef08a", "#a16207", "Retângulo Quadriculado", "Cada quadrícula representa 1 cm²", true, "cm");
const SVG_AREA_RET_9X4_CM = criarSvgRetanguloCotado("9 cm", "4 cm", "#e0f2fe", "#0284c7", "Retângulo A", "Medidas em centímetros (cm)");
const SVG_AREA_QUAD_7_CM = criarSvgQuadradoCotado("7 cm", "#dcfce7", "#16a34a", "Quadrado B", "Todos os lados têm 7 cm");
const SVG_AREA_SALA_8X5_M = criarSvgRetanguloCotado("8 m", "5 m", "#ffedd5", "#c2410c", "Planta da Sala de Aula", "Medidas em metros (m)");
const SVG_AREA_HORTA_6_M = criarSvgQuadradoCotado("6 m", "#f3e8ff", "#7e22ce", "Horta Quadrada da Escola", "Lado com 6 metros");
const SVG_AREA_CAMPO_12X10_M = criarSvgRetanguloCotado("12 m", "10 m", "#d1fae5", "#047857", "Recinto de Jogos", "Medidas em metros (m)");
const SVG_AREA_DESCONHECIDA_24 = criarSvgRetanguloCotado("6 cm", "? cm", "#fee2e2", "#b91c1c", "Área total = 24 cm²", "Descobre a medida do lado desconhecido");


// ============================================================================
// GERADORES DE SVG - NÍVEL 2: PERÍMETRO VS. ÁREA
// ============================================================================

function criarSvgComparacaoRetangulos(configA, configB, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    const tam = 22;

    const desenharGrelha = (cfg, centroX, centroY) => {
        const w = cfg.cols * tam;
        const h = cfg.rows * tam;
        const x0 = Math.round(centroX - w / 2);
        const y0 = Math.round(centroY - h / 2);
        let celulas = "";
        for (let r = 0; r < cfg.rows; r++) {
            for (let c = 0; c < cfg.cols; c++) {
                celulas += `<rect x="${x0 + c * tam}" y="${y0 + r * tam}" width="${tam}" height="${tam}" fill="${cfg.corFill}" stroke="${cfg.corStroke}" stroke-width="1.4"/>`;
            }
        }
        return `
            ${celulas}
            <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${cfg.corStroke}" stroke-width="2.6"/>
            <text x="${centroX}" y="${y0 - 8}" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#1e293b" text-anchor="middle">${cfg.cotaTop}</text>
            <text x="${x0 - 8}" y="${centroY + 4}" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#1e293b" text-anchor="end">${cfg.cotaLeft}</text>
            <text x="${centroX}" y="${y0 + h + 18}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="${cfg.corLabel}" text-anchor="middle">${cfg.label}</text>
        `;
    };

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${desenharGrelha(configA, 130, 122)}
            ${desenharGrelha(configB, 350, 122)}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgTresRetangulosP16() {
    const largura = 480;
    const altura = 250;
    const tam = 17;

    const bloco = (cols, rows, cx, cy, fill, stroke, nome, dim) => {
        const w = cols * tam;
        const h = rows * tam;
        const x0 = Math.round(cx - w / 2);
        const y0 = Math.round(cy - h / 2);
        let cel = "";
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                cel += `<rect x="${x0 + c * tam}" y="${y0 + r * tam}" width="${tam}" height="${tam}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
            }
        }
        return `
            ${cel}
            <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${stroke}" stroke-width="2.3"/>
            <text x="${cx}" y="${y0 - 7}" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1e293b" text-anchor="middle">${dim}</text>
            <text x="${cx}" y="198" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="${stroke}" text-anchor="middle">${nome}</text>
        `;
    };

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Três Retângulos com Perímetro = 16 cm</text>
            ${bloco(6, 2, 95, 118, "#dbeafe", "#1d4ed8", "Figura A", "6 cm × 2 cm")}
            ${bloco(5, 3, 240, 118, "#fef08a", "#a16207", "Figura B", "5 cm × 3 cm")}
            ${bloco(4, 4, 385, 118, "#dcfce7", "#15803d", "Figura C", "4 cm × 4 cm")}
            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Todos têm 16 cm de perímetro, mas áreas diferentes</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgFiguraCompostaL() {
    const largura = 480;
    const altura = 250;
    const tam = 28;
    const x0 = 170;
    const y0 = 56;
    // Figura em L formada por 5 colunas na base (2 linhas) + 2 colunas em cima (2 linhas) = 10 + 4 = 14 quadrículas
    const coords = [
        [0, 0], [1, 0],
        [0, 1], [1, 1],
        [0, 2], [1, 2], [2, 2], [3, 2], [4, 2],
        [0, 3], [1, 3], [2, 3], [3, 3], [4, 3]
    ];

    let celulas = "";
    coords.forEach(([c, r]) => {
        celulas += `<rect x="${x0 + c * tam}" y="${y0 + r * tam}" width="${tam}" height="${tam}" fill="#e0e7ff" stroke="#4338ca" stroke-width="1.8"/>`;
    });

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Figura Irregular em Malha Quadriculada</text>
            ${celulas}
            <polygon points="${x0},${y0} ${x0 + 2 * tam},${y0} ${x0 + 2 * tam},${y0 + 2 * tam} ${x0 + 5 * tam},${y0 + 2 * tam} ${x0 + 5 * tam},${y0 + 4 * tam} ${x0},${y0 + 4 * tam}" fill="none" stroke="#312e81" stroke-width="3" stroke-linejoin="round"/>
            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Cada quadrícula tem 1 cm de lado (área = 1 cm²)</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgFiguraDecomposicao() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Terreno Dividido em Duas Partes</text>
            <!-- Parte esquerda: Retângulo 6m x 4m -->
            <rect x="130" y="66" width="120" height="80" fill="#bbf7d0" stroke="#15803d" stroke-width="2.8"/>
            <text x="190" y="58" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#15803d" text-anchor="middle">6 m</text>
            <text x="120" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#15803d" text-anchor="end">4 m</text>
            <text x="190" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#14532d" text-anchor="middle">Parte 1</text>

            <!-- Parte direita: Quadrado 4m x 4m -->
            <rect x="250" y="66" width="80" height="80" fill="#fef08a" stroke="#a16207" stroke-width="2.8"/>
            <text x="290" y="58" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#a16207" text-anchor="middle">4 m</text>
            <text x="340" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#a16207" text-anchor="start">4 m</text>
            <text x="290" y="110" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#713f12" text-anchor="middle">Parte 2</text>

            <text x="${largura / 2}" y="${altura - 16}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Soma as áreas das duas partes para obter a área total</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 2)
// ============================================================================
const SVG_PA_COMP_1 = criarSvgComparacaoRetangulos(
    { cols: 5, rows: 1, corFill: "#dbeafe", corStroke: "#1d4ed8", corLabel: "#1d4ed8", cotaTop: "5 cm", cotaLeft: "1 cm", label: "Retângulo A" },
    { cols: 3, rows: 3, corFill: "#dcfce7", corStroke: "#15803d", corLabel: "#15803d", cotaTop: "3 cm", cotaLeft: "3 cm", label: "Quadrado B" },
    "Compara o Perímetro e a Área",
    "Cada quadrícula mede 1 cm de lado (1 cm²)"
);

const SVG_PA_MESMA_AREA_12 = criarSvgComparacaoRetangulos(
    { cols: 6, rows: 2, corFill: "#ffedd5", corStroke: "#c2410c", corLabel: "#c2410c", cotaTop: "6 cm", cotaLeft: "2 cm", label: "Retângulo X" },
    { cols: 4, rows: 3, corFill: "#f3e8ff", corStroke: "#7e22ce", corLabel: "#7e22ce", cotaTop: "4 cm", cotaLeft: "3 cm", label: "Retângulo Y" },
    "Figuras com a Mesma Área (12 cm²)",
    "Compara os perímetros de cada retângulo"
);

const SVG_PA_TRES_P16 = criarSvgTresRetangulosP16();
const SVG_PA_FIGURA_L = criarSvgFiguraCompostaL();
const SVG_PA_DECOMPOSICAO = criarSvgFiguraDecomposicao();


// ============================================================================
// GERADORES DE SVG - NÍVEL 3: ENCHE O JARRO (l, cl e ml)
// ============================================================================

function criarSvgJarroGraduado(capacidadeMaxText, nivelLiquidoPercent, leituraText, corLiquido, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    const jarroX = 190;
    const jarroY = 56;
    const jarroW = 92;
    const jarroH = 128;

    const alturaAgua = Math.round((jarroH - 8) * (nivelLiquidoPercent / 100));
    const aguaY = jarroY + jarroH - alturaAgua - 2;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Líquido -->
            ${alturaAgua > 0 ? `<rect x="${jarroX + 3}" y="${aguaY}" width="${jarroW - 6}" height="${alturaAgua}" rx="4" fill="${corLiquido}" fill-opacity="0.85"/>` : ""}

            <!-- Corpo do jarro -->
            <path d="M${jarroX - 8},${jarroY} L${jarroX + jarroW},${jarroY} L${jarroX + jarroW},${jarroY + jarroH - 8} C${jarroX + jarroW},${jarroY + jarroH} ${jarroX + jarroW - 8},${jarroY + jarroH} ${jarroX + jarroW - 12},${jarroY + jarroH} L${jarroX + 12},${jarroY + jarroH} C${jarroX + 4},${jarroY + jarroH} ${jarroX},${jarroY + jarroH - 8} ${jarroX},${jarroY + jarroH - 12} L${jarroX},${jarroY + 12} Z" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>

            <!-- Asa do jarro -->
            <path d="M${jarroX + jarroW},${jarroY + 18} L${jarroX + jarroW + 22},${jarroY + 18} C${jarroX + jarroW + 30},${jarroY + 18} ${jarroX + jarroW + 30},${jarroY + 86} ${jarroX + jarroW + 22},${jarroY + 86} L${jarroX + jarroW},${jarroY + 86}" fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>

            <!-- Marcas de graduação -->
            <line x1="${jarroX + 12}" y1="${jarroY + 14}" x2="${jarroX + 36}" y2="${jarroY + 14}" stroke="#475569" stroke-width="2"/>
            <text x="${jarroX + 42}" y="${jarroY + 18}" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#1e293b">${capacidadeMaxText}</text>

            <line x1="${jarroX + 12}" y1="${jarroY + 70}" x2="${jarroX + 30}" y2="${jarroY + 70}" stroke="#475569" stroke-width="1.8"/>
            <line x1="${jarroX + 12}" y1="${jarroY + 98}" x2="${jarroX + 26}" y2="${jarroY + 98}" stroke="#475569" stroke-width="1.8"/>

            ${leituraText ? `
                <rect x="${jarroX - 115}" y="${aguaY - 12}" width="96" height="24" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
                <text x="${jarroX - 67}" y="${aguaY + 4}" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#0369a1" text-anchor="middle">${leituraText}</text>
                <line x1="${jarroX - 19}" y1="${aguaY}" x2="${jarroX + 4}" y2="${aguaY}" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 2"/>
            ` : ""}

            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgRecipientesReferencia() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Valores de Referência de Capacidade</text>

            <!-- 1. Pacote de Leite 1 l -->
            <g transform="translate(52, 62)">
                <rect x="10" y="14" width="44" height="92" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>
                <polygon points="10,14 32,2 54,14" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>
                <text x="32" y="64" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e3a8a" text-anchor="middle">1 l</text>
                <text x="32" y="126" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#475569" text-anchor="middle">Pacote</text>
            </g>

            <!-- 2. Garrafa 50 cl -->
            <g transform="translate(155, 62)">
                <rect x="16" y="28" width="32" height="78" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>
                <rect x="24" y="14" width="16" height="14" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
                <rect x="22" y="9" width="20" height="5" rx="2" fill="#166534"/>
                <text x="32" y="72" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#14532d" text-anchor="middle">50 cl</text>
                <text x="32" y="126" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#475569" text-anchor="middle">Garrafa</text>
            </g>

            <!-- 3. Lata 33 cl -->
            <g transform="translate(258, 62)">
                <rect x="15" y="42" width="34" height="64" rx="5" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>
                <line x1="15" y1="50" x2="49" y2="50" stroke="#c2410c" stroke-width="1.8"/>
                <line x1="15" y1="98" x2="49" y2="98" stroke="#c2410c" stroke-width="1.8"/>
                <text x="32" y="78" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#7c2d12" text-anchor="middle">33 cl</text>
                <text x="32" y="126" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#475569" text-anchor="middle">Lata</text>
            </g>

            <!-- 4. Copo / Pacote sumo 200 ml -->
            <g transform="translate(360, 62)">
                <polygon points="16,52 48,52 44,106 20,106" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.4" stroke-linejoin="round"/>
                <polygon points="18,68 46,68 44,106 20,106" fill="#d8b4fe"/>
                <text x="32" y="92" font-family="'Roboto', sans-serif" font-size="11" font-weight="900" fill="#581c87" text-anchor="middle">200 ml</text>
                <text x="32" y="126" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#475569" text-anchor="middle">Copo</text>
            </g>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Compara as diferentes unidades de capacidade (l, cl e ml)</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgEncherJarro(garrafasTexto, capacidadeJarro, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Recipiente pequeno à esquerda -->
            <g transform="translate(95, 72)">
                <rect x="14" y="20" width="44" height="78" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2.6"/>
                <rect x="24" y="6" width="24" height="14" rx="2" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.2"/>
                <text x="36" y="65" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#0c4a6e" text-anchor="middle">${garrafasTexto}</text>
                <text x="36" y="116" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">Recipiente</text>
            </g>

            <!-- Seta com multiplicação -->
            <text x="232" y="110" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#ea580c" text-anchor="middle">× ?</text>
            <line x1="185" y1="122" x2="275" y2="122" stroke="#ea580c" stroke-width="3" stroke-dasharray="5 3"/>
            <polygon points="273,116 285,122 273,128" fill="#ea580c"/>

            <!-- Jarro grande à direita -->
            <g transform="translate(305, 58)">
                <path d="M0,10 L76,10 L76,108 C76,114 70,118 64,118 L18,118 C12,118 8,114 8,108 L8,20 Z" fill="#ffedd5" stroke="#c2410c" stroke-width="2.8" stroke-linejoin="round"/>
                <path d="M76,26 L92,26 C98,26 98,78 92,78 L76,78" fill="none" stroke="#c2410c" stroke-width="2.8" stroke-linecap="round"/>
                <text x="42" y="72" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#9a3412" text-anchor="middle">${capacidadeJarro}</text>
                <text x="42" y="135" font-family="'Roboto', sans-serif" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">Jarro Vazio</text>
            </g>

            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 3)
// ============================================================================
const SVG_CAP_REFERENCIAS = criarSvgRecipientesReferencia();
const SVG_CAP_JARRO_1L_50CL = criarSvgJarroGraduado("1 litro", 50, "50 cl", "#38bdf8", "Jarro Graduado até 1 Litro", "Observa o nível do líquido azul");
const SVG_CAP_JARRO_1L_750ML = criarSvgJarroGraduado("1000 ml", 75, "750 ml", "#34d399", "Jarro Medidor de Cozinha", "Quanto falta para completar 1 litro?");
const SVG_CAP_JARRO_2L_150CL = criarSvgJarroGraduado("2 litros", 75, "150 cl", "#fb923c", "Jarro com Sumo de Laranja", "Capacidade máxima de 2 litros");
const SVG_CAP_ENCHER_200ML_1L = criarSvgEncherJarro("200 ml", "1 l", "Encher o Jarro de 1 Litro", "Quantos copos de 200 ml são necessários?");
const SVG_CAP_ENCHER_50CL_15L = criarSvgEncherJarro("50 cl", "1,5 l", "Encher a Garrafa de 1,5 Litros", "Quantas garrafas de 50 cl são precisas?");
const SVG_CAP_ENCHER_25CL_2L = criarSvgEncherJarro("25 cl", "2 l", "Encher o Jarro de 2 Litros", "Quantos pacotes de 25 cl cabem no jarro?");



// ============================================================================
// GERADORES DE SVG - NÍVEL 4: ESTIMATIVAS DE MEDIDA E PROBLEMAS
// ============================================================================

function criarSvgEstimativaAreaIrregular() {
    const largura = 480;
    const altura = 250;
    const tam = 22;
    const x0 = 152;
    const y0 = 56;
    const cols = 8;
    const rows = 5;

    let grelha = "";
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            grelha += `<rect x="${x0 + c * tam}" y="${y0 + r * tam}" width="${tam}" height="${tam}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>`;
        }
    }

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Estimar a Área de uma Figura Irregular</text>
            ${grelha}
            <rect x="${x0}" y="${y0}" width="${cols * tam}" height="${rows * tam}" fill="none" stroke="#64748b" stroke-width="2.2"/>
            <!-- Forma irregular (mancha/lago) que ocupa aproximadamente metade da grelha de 40 cm² -->
            <path d="M${x0 + 28},${y0 + 24} C${x0 + 68},${y0 + 8} ${x0 + 132},${y0 + 12} ${x0 + 154},${y0 + 42} C${x0 + 168},${y0 + 66} ${x0 + 148},${y0 + 96} ${x0 + 104},${y0 + 98} C${x0 + 62},${y0 + 100} ${x0 + 16},${y0 + 84} ${x0 + 18},${y0 + 54} C${x0 + 19},${y0 + 38} ${x0 + 20},${y0 + 28} ${x0 + 28},${y0 + 24} Z" fill="#a78bfa" fill-opacity="0.65" stroke="#6d28d9" stroke-width="2.8"/>
            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Grelha total: 8 cm × 5 cm = 40 cm² (cada quadrícula = 1 cm²)</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgRecipientesEstimativa() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Recipientes do Dia a Dia</text>

            <!-- Colher de sopa -->
            <g transform="translate(46, 70)">
                <ellipse cx="32" cy="30" rx="16" ry="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>
                <line x1="32" y1="40" x2="32" y2="92" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
                <text x="32" y="114" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Colher</text>
            </g>

            <!-- Chávena de chá -->
            <g transform="translate(145, 70)">
                <path d="M14,44 L48,44 L44,78 C44,84 38,88 31,88 C24,88 18,84 18,78 Z" fill="#fef08a" stroke="#a16207" stroke-width="2.4"/>
                <path d="M48,50 L56,50 C60,50 60,68 56,68 L46,68" fill="none" stroke="#a16207" stroke-width="2.4"/>
                <text x="32" y="114" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Chávena</text>
            </g>

            <!-- Balde de limpeza -->
            <g transform="translate(248, 62)">
                <polygon points="12,30 56,30 50,94 18,94" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M12,30 C12,12 56,12 56,30" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <text x="34" y="122" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Balde</text>
            </g>

            <!-- Banheira -->
            <g transform="translate(345, 68)">
                <path d="M8,46 L84,46 L78,78 C76,84 70,88 62,88 L30,88 C22,88 16,84 14,78 Z" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2.5" stroke-linejoin="round"/>
                <line x1="22" y1="88" x2="18" y2="96" stroke="#6d28d9" stroke-width="3" stroke-linecap="round"/>
                <line x1="70" y1="88" x2="74" y2="96" stroke="#6d28d9" stroke-width="3" stroke-linecap="round"/>
                <text x="46" y="116" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Banheira</text>
            </g>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Associa cada recipiente à sua capacidade aproximada</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgObjetosAreaEstimativa() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Estimar Superfícies em cm² e m²</text>

            <!-- Selo postal -->
            <g transform="translate(55, 68)">
                <rect x="14" y="26" width="36" height="44" rx="2" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2"/>
                <text x="32" y="102" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Selo Postal</text>
            </g>

            <!-- Folha A4 -->
            <g transform="translate(155, 62)">
                <rect x="12" y="14" width="46" height="64" rx="2" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>
                <text x="35" y="108" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Folha A4</text>
            </g>

            <!-- Tampo de mesa -->
            <g transform="translate(255, 68)">
                <rect x="6" y="24" width="68" height="38" rx="3" fill="#dcfce7" stroke="#15803d" stroke-width="2.4"/>
                <line x1="14" y1="62" x2="14" y2="82" stroke="#15803d" stroke-width="3"/>
                <line x1="66" y1="62" x2="66" y2="82" stroke="#15803d" stroke-width="3"/>
                <text x="40" y="102" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Mesa</text>
            </g>

            <!-- Campo de futebol -->
            <g transform="translate(358, 66)">
                <rect x="4" y="18" width="76" height="48" rx="3" fill="#bbf7d0" stroke="#047857" stroke-width="2.4"/>
                <line x1="42" y1="18" x2="42" y2="66" stroke="#ffffff" stroke-width="1.8"/>
                <circle cx="42" cy="42" r="8" fill="none" stroke="#ffffff" stroke-width="1.8"/>
                <text x="42" y="104" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">Campo</text>
            </g>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Escolhe a unidade e o valor mais razoável para cada superfície</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgProblemaRelvaPiscina() {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Jardim Relvado com Piscina</text>

            <!-- Jardim exterior: 10 m x 6 m -->
            <rect x="130" y="62" width="220" height="132" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="2.8"/>
            <text x="240" y="54" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#15803d" text-anchor="middle">10 m</text>
            <text x="120" y="132" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#15803d" text-anchor="end">6 m</text>

            <!-- Piscina interior: 4 m x 3 m -->
            <rect x="200" y="96" width="88" height="66" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>
            <text x="244" y="126" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">Piscina</text>
            <text x="244" y="142" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#f0f9ff" text-anchor="middle">4 m × 3 m</text>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Calcula apenas a área ocupada pela relva verde</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 4)
// ============================================================================
const SVG_EST_IRREGULAR = criarSvgEstimativaAreaIrregular();
const SVG_EST_RECIPIENTES = criarSvgRecipientesEstimativa();
const SVG_EST_OBJETOS_AREA = criarSvgObjetosAreaEstimativa();
const SVG_EST_RELVA_PISCINA = criarSvgProblemaRelvaPiscina();



// ============================================================================
// CONFIGURAÇÃO DO JOGO E PERGUNTAS
// ============================================================================

const CONFIG_JOGO = {
    id: "matematica-4ano-medidas",
    titulo: "Mestre das Medidas",
    subtituloMenu: "Calcula áreas em cm² e m² e domina as capacidades em l, cl e ml!",
    cooldownDica: 3,
    niveis: [
        {
            id: 1,
            titulo: "Calculador de Áreas",
            subtitulo: "Unidades cm² e m², área do quadrado e do retângulo",
            icone: criarSvgIconeMenu("areas"),
            corClasse: "bg-azul",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Observa o quadrado de referência na imagem.\nQual é a área de um quadrado que tem <span class='destaque-badge'>1 cm</span> de lado?",
                    imagemPergunta: SVG_AREA_UNIDADE_CM2,
                    proporcaoPergunta: "auto",
                    dica: "Um quadrado com 1 cm de lado representa a unidade convencional 1 centímetro quadrado.",
                    opcoes: ["1 cm²", "4 cm²", "2 cm²", "1 m²"],
                    correta: "1 cm²"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "Observa o retângulo desenhado na malha quadriculada (cada quadrícula vale <span class='destaque-badge'>1 cm²</span>).\nQual é a <span class='destaque-fundo-azul'>área total</span> deste retângulo?",
                    imagemPergunta: SVG_AREA_GRELHA_5X3,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["15 cm²", "8 cm²", "16 cm²", "12 cm²"],
                    correta: "15 cm²"
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Observa o quadrado da figura, onde cada quadrícula mede <span class='destaque-badge'>1 cm²</span>.\nQual é a área deste quadrado?",
                    imagemPergunta: SVG_AREA_GRELHA_4X4,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["16 cm²", "8 cm²", "12 cm²", "20 cm²"],
                    correta: "16 cm²"
                },
                {
                    id: 104,
                    tipo: "padrao",
                    pergunta: "Qual é a expressão matemática que permite calcular a <span class='destaque-fundo-azul'>área de qualquer retângulo</span>?",
                    dica: "Multiplica o número de quadrículas de uma fila (comprimento) pelo número de filas (largura).",
                    opcoes: [
                        "Comprimento × largura",
                        "Comprimento + largura",
                        "4 × comprimento",
                        "Comprimento + largura + comprimento + largura"
                    ],
                    correta: "Comprimento × largura"
                },
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Observa o retângulo quadriculado com <span class='destaque-badge'>6 cm</span> de comprimento e <span class='destaque-badge'>4 cm</span> de largura.\nQual é a sua área?",
                    imagemPergunta: SVG_AREA_GRELHA_6X4,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["24 cm²", "10 cm²", "20 cm²", "28 cm²"],
                    correta: "24 cm²"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Observa o Retângulo A na imagem,\n que mede <span class='destaque-badge'>9 cm</span> de comprimento e <span class='destaque-badge'>4 cm</span> de largura.\nQual é a área do Retângulo A?",
                    imagemPergunta: SVG_AREA_RET_9X4_CM,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["36 cm²", "13 cm²", "26 cm²", "32 cm²"],
                    correta: "36 cm²"
                },
                {
                    id: 107,
                    tipo: "padrao",
                    pergunta: "Observa o Quadrado B na imagem, cujo lado mede <span class='destaque-badge'>7 cm</span>.\nQual é a área deste quadrado?",
                    imagemPergunta: SVG_AREA_QUAD_7_CM,
                    proporcaoPergunta: "auto",
                    dica: "Num quadrado, o comprimento e a largura são iguais: multiplica 7 cm × 7 cm.",
                    opcoes: ["49 cm²", "28 cm²", "14 cm²", "42 cm²"],
                    correta: "49 cm²"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Observa a planta da sala de aula na imagem,\n com <span class='destaque-badge'>8 m</span> de comprimento e <span class='destaque-badge'>5 m</span> de largura.\nQual é a área do chão desta sala?",
                    imagemPergunta: SVG_AREA_SALA_8X5_M,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["40 m²", "13 m²", "26 m²", "45 m²"],
                    correta: "40 m²"
                },
                {
                    id: 109,
                    tipo: "padrao",
                    pergunta: "A horta da escola tem a forma de um quadrado com <span class='destaque-badge'>6 m</span> de lado.\nQuantos metros quadrados (<span class='destaque-fundo-azul'>m²</span>) tem a horta?",
                    imagemPergunta: SVG_AREA_HORTA_6_M,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["36 m²", "24 m²", "12 m²", "30 m²"],
                    correta: "36 m²"
                },
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Um quadrado tem <span class='destaque-badge'>1 m</span> de lado (ou seja, <span class='destaque-badge'>100 cm</span> de lado).\nA quantos <span class='destaque-fundo-azul'>cm²</span> corresponde <span class='destaque-amarelo'>1 m²</span>?",
                    dica: "Multiplica 100 cm × 100 cm para saber quantos quadradinhos de 1 cm² cabem dentro de 1 m².",
                    opcoes: ["10 000 cm²", "100 cm²", "1000 cm²", "400 cm²"],
                    correta: "10 000 cm²"
                },
                {
                    id: 111,
                    tipo: "padrao",
                    pergunta: "Observa o recinto de jogos na imagem, com <span class='destaque-badge'>12 m</span> de comprimento e <span class='destaque-badge'>10 m</span> de largura.\nQual é a sua área?",
                    imagemPergunta: SVG_AREA_CAMPO_12X10_M,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["120 m²", "22 m²", "44 m²", "100 m²"],
                    correta: "120 m²"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Um retângulo tem <span class='destaque-badge'>24 cm²</span> de área e <span class='destaque-badge'>6 cm</span> de comprimento.\nQuanto mede a sua <span class='destaque-texto-verde'>largura</span>?",
                    imagemPergunta: SVG_AREA_DESCONHECIDA_24,
                    proporcaoPergunta: "auto",
                    dica: "Pensa: que número multiplicado por 6 dá 24? (24 ÷ 6).",
                    opcoes: ["4 cm", "18 cm", "6 cm", "12 cm"],
                    correta: "4 cm"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Um quadrado tem <span class='destaque-badge'>81 cm²</span> de área.\nQual é o comprimento de cada um dos seus lados?",
                    dica: { tipo: "50-50" },
                    opcoes: ["9 cm", "8 cm", "20 cm", "40,5 cm"],
                    correta: "9 cm"
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "A capa de um caderno escolar retangular mede\n <span class='destaque-badge'>20 cm</span> de comprimento por <span class='destaque-badge'>15 cm</span> de largura.\nQual é a área da capa?",
                    dica: "Calcula 20 × 15 (podes fazer 2 × 15 = 30 e acrescentar um zero).",
                    opcoes: ["300 cm²", "35 cm²", "70 cm²", "250 cm²"],
                    correta: "300 cm²"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "Um tapete quadrado tem <span class='destaque-badge'>3 m</span> de lado.\nQual é a área do chão que este tapete cobre?",
                    dica: { tipo: "highlight" },
                    opcoes: ["9 m²", "12 m²", "6 m²", "3 m²"],
                    correta: "9 m²"
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "Se um tapete retangular tem <span class='destaque-badge'>2 m²</span> de área,\n a quantos centímetros quadrados (<span class='destaque-fundo-azul'>cm²</span>) equivale essa área?",
                    dica: { tipo: "50-50" },
                    opcoes: ["20 000 cm²", "200 cm²", "2000 cm²", "20 cm²"],
                    correta: "20 000 cm²"
                },
                {
                    id: 117,
                    tipo: "padrao",
                    pergunta: "Um postal retangular tem <span class='destaque-badge'>15 cm</span> de comprimento e <span class='destaque-badge'>10 cm</span> de largura.\nQual é a área do postal?",
                    dica: "Para multiplicar por 10, basta acrescentar um zero à direita do número.",
                    opcoes: ["150 cm²", "25 cm²", "50 cm²", "105 cm²"],
                    correta: "150 cm²"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    pergunta: "O quarto do Tiago tem <span class='destaque-badge'>4 m</span> de comprimento e <span class='destaque-badge'>3 m</span> de largura.\nQuantas placas quadradas de alcatifa com <span class='destaque-badge'>1 m²</span> cada são precisas para cobrir todo o chão?",
                    dica: { tipo: "highlight" },
                    opcoes: ["12 placas", "7 placas", "14 placas", "10 placas"],
                    correta: "12 placas"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Um retângulo tem <span class='destaque-badge'>10 cm</span> de comprimento e <span class='destaque-badge'>3 cm</span> de largura.\nSe <span class='destaque-amarelo'>duplicares</span> a largura para <span class='destaque-badge'>6 cm</span> (mantendo os 10 cm de comprimento), o que acontece à área?",
                    dica: "Compara a área inicial (10 × 3 = 30 cm²) com a nova área (10 × 6 = 60 cm²).",
                    opcoes: [
                        "A área também duplica (passa de 30 cm² para 60 cm²)",
                        "A área mantém-se igual (30 cm²)",
                        "A área aumenta apenas 3 cm²",
                        "A área passa para o quádruplo (120 cm²)"
                    ],
                    correta: "A área também duplica (passa de 30 cm² para 60 cm²)"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Qual destas unidades é a mais adequada para expressar a <span class='destaque-fundo-azul'>área do pavimento de um pavilhão gimnodesportivo</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Metro quadrado (m²)",
                        "Centímetro quadrado (cm²)",
                        "Litro (l)",
                        "Centímetro (cm)"
                    ],
                    correta: "Metro quadrado (m²)"
                }
            ]
        },
        {
            id: 2,
            titulo: "Perímetro vs. Área",
            subtitulo: "Figuras com o mesmo perímetro e áreas diferentes",
            icone: criarSvgIconeMenu("perimetro_area"),
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "padrao",
                    pergunta: "Observa o Retângulo A <span class='destaque-badge'>5 cm × 1 cm</span> e o Quadrado B <span class='destaque-badge'>3 cm × 3 cm</span>.\nO que têm estas duas figuras em comum?",
                    imagemPergunta: SVG_PA_COMP_1,
                    proporcaoPergunta: "auto",
                    dica: "Soma o comprimento dos 4 lados de cada figura para calcular o perímetro.",
                    opcoes: [
                        "Têm o mesmo perímetro (12 cm), mas áreas diferentes",
                        "Têm a mesma área (9 cm²), mas perímetros diferentes",
                        "Têm exatamente a mesma área e o mesmo perímetro",
                        "Nenhuma das figuras tem ângulos retos"
                    ],
                    correta: "Têm o mesmo perímetro (12 cm), mas áreas diferentes"
                },
                {
                    id: 202,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-amarelo'>diferença</span> entre a área do Quadrado B e a área do Retângulo A?",
                    imagemPergunta: SVG_PA_COMP_1,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["4 cm² (9 cm² - 5 cm²)", "0 cm² (são iguais)", "2 cm² (7 cm² - 5 cm²)", "6 cm² (12 cm² - 6 cm²)"],
                    correta: "4 cm² (9 cm² - 5 cm²)"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Todos os três têm <span class='destaque-badge'>16 cm</span> de perímetro.\nQual deles tem a <span class='destaque-texto-verde'>maior área</span>?",
                    imagemPergunta: SVG_PA_TRES_P16,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Figura C (quadrado 4 cm × 4 cm, com 16 cm²)",
                        "Figura A (retângulo 6 cm × 2 cm, com 12 cm²)",
                        "Figura B (retângulo 5 cm × 3 cm, com 15 cm²)",
                        "Todas têm exatamente a mesma área"
                    ],
                    correta: "Figura C (quadrado 4 cm × 4 cm, com 16 cm²)"
                },
                {
                    id: 204,
                    tipo: "padrao",
                    pergunta: "Observa o Retângulo X <span class='destaque-badge'>6 cm × 2 cm</span> e o Retângulo Y <span class='destaque-badge'>4 cm × 3 cm</span>.\nAmbos têm <span class='destaque-fundo-azul'>12 cm²</span> de área. Qual tem <span class='destaque-amarelo'>maior perímetro</span>?",
                    imagemPergunta: SVG_PA_MESMA_AREA_12,
                    proporcaoPergunta: "auto",
                    dica: "Calcula o perímetro de X (6+2+6+2) e o perímetro de Y (4+3+4+3).",
                    opcoes: [
                        "Retângulo X (perímetro de 16 cm)",
                        "Retângulo Y (perímetro de 14 cm)",
                        "Têm ambos o mesmo perímetro (12 cm)",
                        "Retângulo Y (perímetro de 16 cm)"
                    ],
                    correta: "Retângulo X (perímetro de 16 cm)"
                },
                {
                    id: 205,
                    tipo: "padrao",
                    pergunta: "Observa a figura irregular desenhada na malha quadriculada.\nQual é a <span class='destaque-fundo-azul'>área</span> e qual é o <span class='destaque-fundo'>perímetro</span> desta figura?",
                    imagemPergunta: SVG_PA_FIGURA_L,
                    proporcaoPergunta: "auto",
                    dica: "Conta todas as quadrículas interiores para a área (14) e os tracinhos do contorno exterior para o perímetro (18).",
                    opcoes: [
                        "Área = 14 cm² e Perímetro = 18 cm",
                        "Área = 18 cm² e Perímetro = 14 cm",
                        "Área = 14 cm² e Perímetro = 14 cm",
                        "Área = 12 cm² e Perímetro = 16 cm"
                    ],
                    correta: "Área = 14 cm² e Perímetro = 18 cm"
                },
                {
                    id: 206,
                    tipo: "padrao",
                    pergunta: "Observa o terreno dividido em duas partes retangulares na imagem.\nQual é a <span class='destaque-fundo-azul'>área total</span> do terreno?",
                    imagemPergunta: SVG_PA_DECOMPOSICAO,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["40 m² (24 m² + 16 m²)", "24 m²", "16 m²", "28 m²"],
                    correta: "40 m² (24 m² + 16 m²)"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Um agricultor tem <span class='destaque-badge'>20 m</span> de rede para vedar uma horta retangular.\nQuais devem ser as medidas dos lados para que a horta tenha a <span class='destaque-texto-verde'>maior área possível</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "5 m de comprimento e 5 m de largura (25 m²)",
                        "8 m de comprimento e 2 m de largura (16 m²)",
                        "9 m de comprimento e 1 m de largura (9 m²)",
                        "6 m de comprimento e 4 m de largura (24 m²)"
                    ],
                    correta: "5 m de comprimento e 5 m de largura (25 m²)"
                },
                {
                    id: 208,
                    tipo: "padrao",
                    pergunta: "Um quadrado tem <span class='destaque-badge'>36 cm²</span> de área.\nQual é o <span class='destaque-fundo'>perímetro</span> desse quadrado?",
                    dica: "Primeiro descobre o lado do quadrado (6 cm × 6 cm = 36 cm²), depois multiplica o lado por 4.",
                    opcoes: ["24 cm", "36 cm", "12 cm", "18 cm"],
                    correta: "24 cm"
                },
                {
                    id: 209,
                    tipo: "padrao",
                    pergunta: "Um quadrado tem <span class='destaque-badge'>28 m</span> de perímetro.\nQual é a <span class='destaque-fundo-azul'>área</span> desse quadrado?",
                    dica: { tipo: "highlight" },
                    opcoes: ["49 m²", "28 m²", "14 m²", "64 m²"],
                    correta: "49 m²"
                },
                {
                    id: 210,
                    tipo: "padrao",
                    pergunta: "Qual é a diferença fundamental entre <span class='destaque-fundo'>perímetro</span> e <span class='destaque-fundo-azul'>área</span> de uma figura plana?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "O perímetro mede o comprimento da linha de contorno; a área mede a superfície interior",
                        "O perímetro mede-se em cm² e a área mede-se em cm",
                        "O perímetro é sempre maior do que a área em todas as figuras",
                        "A área é a soma dos lados e o perímetro é a multiplicação dos lados"
                    ],
                    correta: "O perímetro mede o comprimento da linha de contorno; a área mede a superfície interior"
                },
                {
                    id: 211,
                    tipo: "padrao",
                    pergunta: "A Rita desenhou dois retângulos diferentes, ambos com <span class='destaque-badge'>18 cm²</span> de área.\nQuais podem ser as dimensões desses dois retângulos?",
                    dica: "Procura dois pares de números inteiros cujo produto seja 18.",
                    opcoes: [
                        "6 cm × 3 cm e 9 cm × 2 cm",
                        "6 cm × 3 cm e 5 cm × 4 cm",
                        "9 cm × 9 cm e 10 cm × 8 cm",
                        "4 cm × 4 cm e 6 cm × 2 cm"
                    ],
                    correta: "6 cm × 3 cm e 9 cm × 2 cm"
                },
                {
                    id: 212,
                    tipo: "padrao",
                    pergunta: "Entre um retângulo <span class='destaque-badge'>6 cm × 3 cm</span> e um retângulo <span class='destaque-badge'>9 cm × 2 cm</span>\n (ambos com 18 cm² de área), qual tem <span class='destaque-amarelo'>menor perímetro</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "O retângulo 6 cm × 3 cm (perímetro = 18 cm)",
                        "O retângulo 9 cm × 2 cm (perímetro = 22 cm)",
                        "Têm ambos o mesmo perímetro",
                        "O retângulo 9 cm × 2 cm (perímetro = 18 cm)"
                    ],
                    correta: "O retângulo 6 cm × 3 cm (perímetro = 18 cm)"
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "Se encostares dois quadrados iguais de <span class='destaque-badge'>3 cm</span> de lado formando um retângulo <span class='destaque-badge'>6 cm × 3 cm</span>, o que acontece à área total?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "A área total é a soma das áreas dos dois quadrados (9 cm² + 9 cm² = 18 cm²)",
                        "A área total mantém-se igual a 9 cm²",
                        "A área total passa para 36 cm²",
                        "A área total diminui porque dois lados ficaram colados"
                    ],
                    correta: "A área total é a soma das áreas dos dois quadrados (9 cm² + 9 cm² = 18 cm²)"
                },
                {
                    id: 214,
                    tipo: "padrao",
                    pergunta: "Se encostares dois quadrados iguais de <span class='destaque-badge'>3 cm</span> de lado colados formando um retângulo <span class='destaque-badge'>6 cm × 3 cm</span>), o que acontece ao <span class='destaque-fundo'>perímetro</span>?",
                    dica: "Dois quadrados separados têm 12 cm + 12 cm = 24 cm de perímetro, mas ao colá-los escondem-se dois lados de 3 cm no interior.",
                    opcoes: [
                        "O perímetro do retângulo é 18 cm (menor do que a soma dos dois perímetros separados)",
                        "O perímetro é 24 cm (12 cm + 12 cm)",
                        "O perímetro é 12 cm",
                        "O perímetro é 36 cm"
                    ],
                    correta: "O perímetro do retângulo é 18 cm (menor do que a soma dos dois perímetros separados)"
                },
                {
                    id: 215,
                    tipo: "padrao",
                    pergunta: "Um retângulo tem <span class='destaque-badge'>14 cm</span> de perímetro e <span class='destaque-badge'>5 cm</span> de comprimento.\nQual é a sua <span class='destaque-fundo-azul'>área</span>?",
                    dica: "Se o perímetro é 14 cm, comprimento + largura = 7 cm. Logo a largura é 2 cm.",
                    opcoes: ["10 cm²", "70 cm²", "20 cm²", "14 cm²"],
                    correta: "10 cm²"
                },
                {
                    id: 216,
                    tipo: "padrao",
                    pergunta: "Qual destas afirmações é <span class='destaque-texto-verde'>VERDADEIRA</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Duas figuras podem ter o mesmo perímetro e áreas diferentes",
                        "Se duas figuras têm a mesma área, têm obrigatoriamente o mesmo perímetro",
                        "Se duas figuras têm o mesmo perímetro, têm obrigatoriamente a mesma área",
                        "Um retângulo nunca pode ter o mesmo perímetro que um quadrado"
                    ],
                    correta: "Duas figuras podem ter o mesmo perímetro e áreas diferentes"
                },
                {
                    id: 217,
                    tipo: "padrao",
                    pergunta: "Entre todos os retângulos com <span class='destaque-badge'>24 cm</span> de perímetro,\n qual é o que apresenta a <span class='destaque-fundo-azul'>maior área</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "O quadrado com 6 cm de lado",
                        "O retângulo de 10 cm × 2 cm",
                        "O retângulo de 8 cm × 4 cm",
                        "O retângulo de 11 cm × 1 cm"
                    ],
                    correta: "O quadrado com 6 cm de lado"
                },
                {
                    id: 218,
                    tipo: "padrao",
                    pergunta: "O chão de uma cozinha retangular tem <span class='destaque-badge'>20 m²</span> de área e <span class='destaque-badge'>18 m</span> de perímetro.\nQuais são as dimensões da cozinha?",
                    dica: "Procura dois números que multiplicados dêem 20 e somados dêem 9 (metade do perímetro).",
                    opcoes: [
                        "5 m de comprimento e 4 m de largura",
                        "10 m de comprimento e 2 m de largura",
                        "20 m de comprimento e 1 m de largura",
                        "6 m de comprimento e 3 m de largura"
                    ],
                    correta: "5 m de comprimento e 4 m de largura"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Se retirares uma quadrícula de <span class='destaque-badge'>1 cm²</span> de um dos cantos de um quadrado <span class='destaque-badge'>4 cm × 4 cm</span>, o que acontece ao <span class='destaque-fundo'>perímetro</span> da figura?",
                    dica: "Ao tirar 1 quadrícula num canto, desaparecem 2 lados de 1 cm mas surgem 2 novos lados de 1 cm para dentro.",
                    opcoes: [
                        "O perímetro mantém-se exatamente igual (16 cm), mas a área diminui para 15 cm²",
                        "O perímetro diminui para 14 cm e a área para 15 cm²",
                        "O perímetro aumenta para 18 cm e a área mantém-se em 16 cm²",
                        "Tanto o perímetro como a área diminuem 2 unidades"
                    ],
                    correta: "O perímetro mantém-se exatamente igual (16 cm), mas a área diminui para 15 cm²"
                },
                {
                    id: 220,
                    tipo: "padrao",
                    pergunta: "Para colocar rodapé à volta de uma sala e comprar alcatifa para cobrir o chão,\n de que medidas precisas respetivamente?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Perímetro para o rodapé (em m) e área para a alcatifa (em m²)",
                        "Área para o rodapé (em m²) e perímetro para a alcatifa (em m)",
                        "Área para ambos (em m²)",
                        "Perímetro para ambos (em m)"
                    ],
                    correta: "Perímetro para o rodapé (em m) e área para a alcatifa (em m²)"
                }
            ]
        },
        {
            id: 3,
            titulo: "Enche o Jarro",
            subtitulo: "Litro (l), centilitro (cl) e mililitro (ml)",
            icone: criarSvgIconeMenu("capacidades"),
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "Observa os quatro recipientes de referência na imagem.\nQual deles tem a <span class='destaque-fundo-azul'>maior capacidade</span>?",
                    imagemPergunta: SVG_CAP_REFERENCIAS,
                    proporcaoPergunta: "auto",
                    dica: "1 litro equivale a 100 centilitros ou 1000 mililitros.",
                    opcoes: [
                        "O pacote de 1 l",
                        "A garrafa de 50 cl",
                        "A lata de 33 cl",
                        "O copo de 200 ml"
                    ],
                    correta: "O pacote de 1 l"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "Observa o jarro graduado na imagem, que tem <span class='destaque-badge'>50 cl</span> de água.\nA que fração de <span class='destaque-badge'>1 litro</span> corresponde esta quantidade?",
                    imagemPergunta: SVG_CAP_JARRO_1L_50CL,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Meio litro (0,5 l)",
                        "Um quarto de litro (0,25 l)",
                        "Um litro inteiro (1 l)",
                        "Dois litros (2 l)"
                    ],
                    correta: "Meio litro (0,5 l)"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "Observa os valores de referência na imagem.\nOrdena os recipientes da <span class='destaque-texto-verde'>menor</span> para a <span class='destaque-texto-verde'>maior</span> capacidade.",
                    imagemPergunta: SVG_CAP_REFERENCIAS,
                    proporcaoPergunta: "auto",
                    dica: "Converte tudo para centilitros: 200 ml = 20 cl; 33 cl; 50 cl; 1 l = 100 cl.",
                    opcoes: [
                        "200 ml  <  33 cl  <  50 cl  <  1 l",
                        "33 cl  <  50 cl  <  1 l  <  200 ml",
                        "1 l  <  50 cl  <  33 cl  <  200 ml",
                        "200 ml  <  50 cl  <  33 cl  <  1 l"
                    ],
                    correta: "200 ml  <  33 cl  <  50 cl  <  1 l"
                },
                {
                    id: 304,
                    tipo: "padrao",
                    pergunta: "Quantos <span class='destaque-fundo-azul'>centilitros (cl)</span> e quantos <span class='destaque-fundo-azul'>mililitros (ml)</span> tem <span class='destaque-badge'>1 litro</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "100 cl e 1000 ml",
                        "10 cl e 100 ml",
                        "1000 cl e 100 ml",
                        "50 cl e 500 ml"
                    ],
                    correta: "100 cl e 1000 ml"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Queremos encher um jarro vazio de <span class='destaque-badge'>1 litro</span> usando copos de <span class='destaque-badge'>200 ml</span>.\nDe quantos copos cheios vamos precisar?",
                    imagemPergunta: SVG_CAP_ENCHER_200ML_1L,
                    proporcaoPergunta: "auto",
                    dica: "1 litro = 1000 ml. Divide 1000 ml por 200 ml (ou vai somando de 200 em 200 até 1000).",
                    opcoes: ["5 copos", "4 copos", "2 copos", "10 copos"],
                    correta: "5 copos"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Observa o jarro medidor na imagem, que contém <span class='destaque-badge'>750 ml</span> de líquido.\nQuanto falta adicionar para completar exatamente <span class='destaque-badge'>1 litro (1000 ml)</span>?",
                    imagemPergunta: SVG_CAP_JARRO_1L_750ML,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["250 ml (ou 25 cl)", "150 ml (ou 15 cl)", "350 ml (ou 35 cl)", "500 ml (ou 50 cl)"],
                    correta: "250 ml (ou 25 cl)"
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "Quantas garrafas de água de <span class='destaque-badge'>50 cl</span> são necessárias\n para encher uma garrafa grande de <span class='destaque-badge'>1,5 litros</span>?",
                    imagemPergunta: SVG_CAP_ENCHER_50CL_15L,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["3 garrafas", "2 garrafas", "4 garrafas", "5 garrafas"],
                    correta: "3 garrafas"
                },
                {
                    id: 308,
                    tipo: "padrao",
                    pergunta: "Uma lata de sumo tem <span class='destaque-badge'>33 cl</span> de capacidade.\nA quantos <span class='destaque-fundo-azul'>mililitros (ml)</span> corresponde o sumo desta lata?",
                    dica: "Cada centilitro vale 10 mililitros, logo basta multiplicar 33 por 10.",
                    opcoes: ["330 ml", "3300 ml", "3,3 ml", "303 ml"],
                    correta: "330 ml"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Observa o jarro da imagem com <span class='destaque-badge'>150 cl</span> de sumo de laranja.\nComo se escreve esta quantidade em <span class='destaque-fundo-azul'>litros</span>?",
                    imagemPergunta: SVG_CAP_JARRO_2L_150CL,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["1,5 litros", "15 litros", "0,15 litros", "2 litros"],
                    correta: "1,5 litros"
                },
                {
                    id: 310,
                    tipo: "padrao",
                    pergunta: "Quantos pacotes de sumo de <span class='destaque-badge'>25 cl</span> são precisos para encher completamente um jarro de <span class='destaque-badge'>2 litros</span>?",
                    imagemPergunta: SVG_CAP_ENCHER_25CL_2L,
                    proporcaoPergunta: "auto",
                    dica: "Para 1 litro (100 cl) precisas de 4 pacotes de 25 cl. Para 2 litros precisas do dobro.",
                    opcoes: ["8 pacotes", "4 pacotes", "6 pacotes", "10 pacotes"],
                    correta: "8 pacotes"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "Se despejares o conteúdo de <span class='destaque-badge'>3 latas de 33 cl</span> num jarro de <span class='destaque-badge'>1 litro</span>, o que acontece?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Ficam 99 cl no jarro e falta apenas 1 cl para encher 1 litro",
                        "O jarro transborda porque 3 × 33 cl é maior que 1 litro",
                        "O jarro fica exatamente cheio até aos 100 cl",
                        "O jarro fica apenas com meio litro"
                    ],
                    correta: "Ficam 99 cl no jarro e falta apenas 1 cl para encher 1 litro"
                },
                {
                    id: 312,
                    tipo: "padrao",
                    pergunta: "A mãe do Rui comprou um garrafão de água com <span class='destaque-badge'>5 litros</span>.\nQuantos copos de <span class='destaque-badge'>250 ml</span> consegue encher com toda a água do garrafão?",
                    dica: "Em cada litro (1000 ml) cabem 4 copos de 250 ml. Multiplica 5 litros × 4 copos.",
                    opcoes: ["20 copos", "10 copos", "15 copos", "25 copos"],
                    correta: "20 copos"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "A qual das seguintes medidas corresponde <span class='destaque-amarelo'>um quarto de litro (0,25 l)</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "25 cl ou 250 ml",
                        "50 cl ou 500 ml",
                        "20 cl ou 200 ml",
                        "75 cl ou 750 ml"
                    ],
                    correta: "25 cl ou 250 ml"
                },
                {
                    id: 314,
                    tipo: "padrao",
                    pergunta: "Numa receita de bolo são necessários <span class='destaque-badge'>40 cl</span> de leite.\nSe usares um copo medidor graduado em <span class='destaque-fundo-azul'>mililitros (ml)</span>, até que marca deves encher?",
                    dica: "Multiplica 40 cl por 10 para converter em mililitros.",
                    opcoes: ["400 ml", "40 ml", "4000 ml", "4 ml"],
                    correta: "400 ml"
                },
                {
                    id: 315,
                    tipo: "padrao",
                    pergunta: "O Pedro bebeu uma garrafa de água de <span class='destaque-badge'>50 cl</span> de manhã\n e um pacote de leite de <span class='destaque-badge'>200 ml</span> ao lanche.\nQue quantidade total de líquidos bebeu o Pedro?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "70 cl (ou 700 ml)",
                        "250 cl (ou 2500 ml)",
                        "52 cl (ou 520 ml)",
                        "1 litro (1000 ml)"
                    ],
                    correta: "70 cl (ou 700 ml)"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "A qual das seguintes medidas corresponde <span class='destaque-fundo'>três quartos de litro (0,75 l)</span>?",
                    dica: "Soma meio litro (50 cl) com um quarto de litro (25 cl).",
                    opcoes: [
                        "75 cl ou 750 ml",
                        "25 cl ou 250 ml",
                        "34 cl ou 340 ml",
                        "7,5 cl ou 75 ml"
                    ],
                    correta: "75 cl ou 750 ml"
                },
                {
                    id: 317,
                    tipo: "padrao",
                    pergunta: "Numa festa de aniversário há <span class='destaque-badge'>4 garrafas de sumo de 1,5 l</span> cada uma.\nQuantos litros de sumo há no total?",
                    dica: { tipo: "highlight" },
                    opcoes: ["6 litros", "4,5 litros", "5 litros", "7,5 litros"],
                    correta: "6 litros"
                },
                {
                    id: 318,
                    tipo: "padrao",
                    pergunta: "Uma seringa de xarope tem <span class='destaque-badge'>5 ml</span> de capacidade.\nQuantas seringas cheias são necessárias para medir <span class='destaque-badge'>2 cl</span> de xarope?",
                    dica: "Lembra-te que 2 cl são iguais a 20 ml. Divide 20 ml por 5 ml.",
                    opcoes: ["4 seringas", "2 seringas", "5 seringas", "10 seringas"],
                    correta: "4 seringas"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "Qual destas igualdades de capacidade está <span class='destaque-amarelo'>INCORRETA</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "500 ml = 5 litros",
                        "1 litro = 100 cl",
                        "200 ml = 20 cl",
                        "1,5 litros = 150 cl"
                    ],
                    correta: "500 ml = 5 litros"
                },
                {
                    id: 320,
                    tipo: "padrao",
                    pergunta: "Se passares <span class='destaque-badge'>1 litro</span> de água de uma garrafa alta e estreita para uma taça larga e baixa, o que acontece à quantidade de água?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Mantém-se exatamente igual (continua a ser 1 litro)",
                        "Diminui porque a água fica mais baixa na taça",
                        "Aumenta porque a taça é mais larga",
                        "Passa para meio litro"
                    ],
                    correta: "Mantém-se exatamente igual (continua a ser 1 litro)"
                }
            ]
        },
        {
            id: 4,
            titulo: "Estimativas de Medida",
            subtitulo: "Estimar áreas e capacidades e resolver problemas",
            icone: criarSvgIconeMenu("estimativas"),
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "padrao",
                    pergunta: "Observa a mancha roxa desenhada sobre a malha quadriculada de <span class='destaque-badge'>40 cm²</span>.\nQual é a <span class='destaque-fundo-azul'>melhor estimativa</span> para a área da mancha roxa?",
                    imagemPergunta: SVG_EST_IRREGULAR,
                    proporcaoPergunta: "auto",
                    dica: "Observa que a mancha ocupa cerca de metade do retângulo total de 40 quadrículas.",
                    opcoes: [
                        "Cerca de 22 cm²",
                        "Cerca de 40 cm²",
                        "Cerca de 5 cm²",
                        "Cerca de 80 cm²"
                    ],
                    correta: "Cerca de 22 cm²"
                },
                {
                    id: 402,
                    tipo: "padrao",
                    pergunta: "Observa os recipientes do dia a dia na imagem.\nQual é a <span class='destaque-fundo-azul'>melhor estimativa</span> para a capacidade de uma <span class='destaque-fundo'>chávena de chá</span> cheia?",
                    imagemPergunta: SVG_EST_RECIPIENTES,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["200 ml (ou 20 cl)", "2 litros", "15 ml", "10 litros"],
                    correta: "200 ml (ou 20 cl)"
                },
                {
                    id: 403,
                    tipo: "padrao",
                    pergunta: "Observa os quatro elementos na imagem.\nQual é a <span class='destaque-texto-verde'>melhor estimativa</span> para a área de um <span class='destaque-fundo'>selo postal</span> comum?",
                    imagemPergunta: SVG_EST_OBJETOS_AREA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["6 cm²", "6 m²", "600 cm²", "1 m²"],
                    correta: "6 cm²"
                },
                {
                    id: 404,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-fundo-azul'>melhor estimativa</span> para a capacidade de uma <span class='destaque-fundo'>colher de sopa</span> cheia de xarope ou água?",
                    imagemPergunta: SVG_EST_RECIPIENTES,
                    proporcaoPergunta: "auto",
                    dica: "É muito menos do que um copo de 200 ml (equivale a cerca de 1,5 cl).",
                    opcoes: ["15 ml", "15 cl", "1,5 litros", "500 ml"],
                    correta: "15 ml"
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Observa a planta do jardim relvado <span class='destaque-badge'>10 m × 6 m</span> com uma piscina retangular <span class='destaque-badge'>4 m × 3 m</span> no interior.\nQual é a área ocupada apenas pela <span class='destaque-texto-verde'>relva verde</span>?",
                    imagemPergunta: SVG_EST_RELVA_PISCINA,
                    proporcaoPergunta: "auto",
                    dica: "Calcula a área total do terreno (10 × 6 = 60 m²) e subtrai a área da piscina (4 × 3 = 12 m²).",
                    opcoes: ["48 m²", "60 m²", "12 m²", "72 m²"],
                    correta: "48 m²"
                },
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "Observa o balde na imagem.\nQual destas medidas representa uma <span class='destaque-fundo-azul'>estimativa razoável</span> para a capacidade de um balde de limpeza doméstico?",
                    imagemPergunta: SVG_EST_RECIPIENTES,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["10 litros", "10 cl", "100 ml", "500 litros"],
                    correta: "10 litros"
                },
                {
                    id: 407,
                    tipo: "padrao",
                    pergunta: "Observa a folha de papel A4 na imagem.\nQual é a <span class='destaque-amarelo'>estimativa mais próxima</span> da área de uma folha A4?",
                    imagemPergunta: SVG_EST_OBJETOS_AREA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: ["600 cm²", "6 m²", "10 cm²", "50 m²"],
                    correta: "600 cm²"
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-fundo-azul'>melhor estimativa</span> para a capacidade de uma <span class='destaque-fundo'>banheira</span> cheia até meio?",
                    imagemPergunta: SVG_EST_RECIPIENTES,
                    proporcaoPergunta: "auto",
                    dica: "Uma banheira leva dezenas de garrafões de água.",
                    opcoes: ["120 litros", "12 litros", "120 cl", "1200 ml"],
                    correta: "120 litros"
                },
                {
                    id: 409,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-texto-verde'>melhor estimativa</span> para a área do tampo de uma <span class='destaque-fundo'>secretária escolar</span> para dois alunos?",
                    imagemPergunta: SVG_EST_OBJETOS_AREA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: ["1 m²", "1 cm²", "100 m²", "20 cm²"],
                    correta: "1 m²"
                },
                {
                    id: 410,
                    tipo: "padrao",
                    pergunta: "A turma do 4.º ano vai fazer um piquenique.\n Cada um dos <span class='destaque-badge'>20 alunos</span> vai beber um pacote de sumo de <span class='destaque-badge'>200 ml</span>.\nQuantos <span class='destaque-fundo-azul'>litros</span> de sumo vão beber no total?",
                    dica: "Multiplica 20 × 200 ml = 4000 ml. Depois divide por 1000 para passar a litros.",
                    opcoes: ["4 litros", "40 litros", "2 litros", "20 litros"],
                    correta: "4 litros"
                },
                {
                    id: 411,
                    tipo: "padrao",
                    pergunta: "Um frasco de perfume tem uma capacidade muito pequena.\nQual destas estimativas é a mais adequada para um frasco de perfume?",
                    dica: { tipo: "50-50" },
                    opcoes: ["50 ml (ou 5 cl)", "50 cl", "5 litros", "500 cl"],
                    correta: "50 ml (ou 5 cl)"
                },
                {
                    id: 412,
                    tipo: "padrao",
                    pergunta: "O pai do Diogo vai pintar uma parede retangular com\n <span class='destaque-badge'>4 m</span> de comprimento e <span class='destaque-badge'>3 m</span> de altura.\nSe cada lata de tinta dá para pintar <span class='destaque-fundo-azul'>6 m²</span>, de quantas latas vai precisar?",
                    dica: "Calcula primeiro a área da parede (4 m × 3 m = 12 m²) e divide por 6 m².",
                    opcoes: ["2 latas", "3 latas", "6 latas", "12 latas"],
                    correta: "2 latas"
                },
                {
                    id: 413,
                    tipo: "padrao",
                    pergunta: "Qual é a <span class='destaque-fundo-azul'>melhor estimativa</span> para a área de uma <span class='destaque-fundo'>moeda de 1 euro</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: ["4 cm²", "40 cm²", "1 m²", "100 cm²"],
                    correta: "4 cm²"
                },
                {
                    id: 414,
                    tipo: "padrao",
                    pergunta: "Uma torneira mal fechada pinga e desperdiça <span class='destaque-badge'>25 cl</span> de água por hora.\nQuantos <span class='destaque-fundo-azul'>litros</span> de água se desperdiçam ao fim de <span class='destaque-badge'>8 horas</span>?",
                    dica: "Em 4 horas desperdiça 100 cl = 1 litro. Em 8 horas desperdiça o dobro.",
                    opcoes: ["2 litros", "4 litros", "1,5 litros", "20 litros"],
                    correta: "2 litros"
                },
                {
                    id: 415,
                    tipo: "padrao",
                    pergunta: "Um aquário retangular tem capacidade para <span class='destaque-badge'>30 litros</span> de água,\n mas neste momento só tem <span class='destaque-badge'>18 litros</span>.\nSe juntares um balde com <span class='destaque-badge'>500 cl</span> de água, quantos litros ficam no aquário?",
                    dica: "Converte 500 cl em litros (500 ÷ 100 = 5 litros) e soma aos 18 litros.",
                    opcoes: ["23 litros", "28 litros", "13 litros", "68 litros"],
                    correta: "23 litros"
                },
                {
                    id: 416,
                    tipo: "padrao",
                    pergunta: "Para pavimentar o corredor da escola com <span class='destaque-badge'>18 m²</span> de área,\n vão usar-se mosaicos quadrados de <span class='destaque-badge'>1 m</span> de lado.\nQuantos mosaicos são necessários?",
                    dica: { tipo: "50-50" },
                    opcoes: ["18 mosaicos", "9 mosaicos", "36 mosaicos", "180 mosaicos"],
                    correta: "18 mosaicos"
                },
                {
                    id: 417,
                    tipo: "padrao",
                    pergunta: "A Sofia estimou que a sua garrafa de água reutilizável leva <span class='destaque-badge'>500 ml</span>.\nQual destas afirmações confirma a estimativa da Sofia?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Enche-se exatamente com meio litro de água (50 cl)",
                        "Enche-se com 5 pacotes de leite de 1 litro",
                        "Tem a mesma capacidade que um garrafão de 5 litros",
                        "Leva exatamente o mesmo que uma colher de sopa"
                    ],
                    correta: "Enche-se exatamente com meio litro de água (50 cl)"
                },
                {
                    id: 418,
                    tipo: "padrao",
                    pergunta: "Um retângulo tem <span class='destaque-badge'>32 cm²</span> de área.\n Se o dividires ao meio com um corte reto, qual será a área de cada uma das duas metades?",
                    dica: "Divide 32 cm² por 2.",
                    opcoes: ["16 cm²", "8 cm²", "64 cm²", "30 cm²"],
                    correta: "16 cm²"
                },
                {
                    id: 419,
                    tipo: "padrao",
                    pergunta: "Num supermercado, uma embalagem grande de detergente tem <span class='destaque-badge'>3 litros</span> e custa o mesmo que <span class='destaque-badge'>4 embalagens pequenas de 75 cl</span>.\nQual das opções traz <span class='destaque-amarelo'>mais quantidade</span> de detergente?",
                    dica: "Calcula 4 × 75 cl = 300 cl, que é igual a 3 litros.",
                    opcoes: [
                        "Trazem exatamente a mesma quantidade (3 litros = 300 cl)",
                        "A embalagem grande de 3 litros traz mais",
                        "As 4 embalagens pequenas de 75 cl trazem mais",
                        "A embalagem grande traz o dobro"
                    ],
                    correta: "Trazem exatamente a mesma quantidade (3 litros = 300 cl)"
                },
                {
                    id: 420,
                    tipo: "padrao",
                    pergunta: "Qual destes pares de unidades serve para medir, respetivamente, a <span class='destaque-fundo-azul'>área de um quarto</span> e a <span class='destaque-fundo'>capacidade de uma lata de sumo</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Metro quadrado (m²) e centilitro (cl)",
                        "Centímetro quadrado (cm²) e litro (l)",
                        "Metro (m) e mililitro (ml)",
                        "Litro (l) e metro quadrado (m²)"
                    ],
                    correta: "Metro quadrado (m²) e centilitro (cl)"
                }
            ]
        }
    ]
};