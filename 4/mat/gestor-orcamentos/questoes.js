// ============================================================================
// MÓDULO: GESTOR DE ORÇAMENTOS - EDUCAÇÃO FINANCEIRA (4.º ANO - AE)
// ============================================================================

function svgParaDataUri(svgString) {
    // Escapa <, > e & isolados apenas dentro do conteúdo das tags <text> e <tspan>
    const svgSeguro = svgString.trim().replace(
        /(<(?:text|tspan)\b[^>]*>)([\s\S]*?)(<\/(?:text|tspan)>)/gi,
        (match, abertura, conteudo, fecho) => {
            const textoEscapado = conteudo
                .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[a-fA-F0-9]+);)/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");
            return abertura + textoEscapado + fecho;
        }
    );

    return "data:image/svg+xml;utf8," + encodeURIComponent(svgSeguro);
}

// ============================================================================
// ÍCONES SVG DO MENU INICIAL (INTEGRADOS NO QUESTOES.JS)
// ============================================================================
function criarSvgIconeMenu(tipo) {
    let conteudo = "";

    if (tipo === "receitas_despesas") {
        // Nível 1: Mealheiro / Moeda + Setas de entrada (Receita) e saída (Despesa)
        conteudo = `
            <circle cx="40" cy="40" r="24" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>
            <text x="40" y="47" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#15803d" text-anchor="middle">€</text>
            <path d="M14,26 L22,26 M18,22 L18,30" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
            <path d="M58,54 L66,54" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
        `;
    } else if (tipo === "calcula_saldo") {
        // Nível 2: Tabela de orçamento com saldo final
        conteudo = `
            <rect x="18" y="14" width="44" height="52" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>
            <line x1="25" y1="26" x2="55" y2="26" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="25" y1="36" x2="55" y2="36" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="24" y1="45" x2="56" y2="45" stroke="#1d4ed8" stroke-width="2"/>
            <rect x="25" y="50" width="30" height="9" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
        `;
    } else if (tipo === "visita_estudo") {
        // Nível 3: Autocarro escolar / bilhete de museu
        conteudo = `
            <rect x="14" y="22" width="52" height="32" rx="7" fill="#ffedd5" stroke="#c2410c" stroke-width="3"/>
            <rect x="20" y="28" width="12" height="10" rx="2" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
            <rect x="36" y="28" width="12" height="10" rx="2" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
            <rect x="52" y="28" width="8" height="10" rx="2" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
            <circle cx="25" cy="55" r="5.5" fill="#334155"/>
            <circle cx="55" cy="55" r="5.5" fill="#334155"/>
        `;
    } else if (tipo === "caca_promocoes") {
        // Nível 4: Etiqueta de promoção / desconto com lupa
        conteudo = `
            <path d="M18,22 L42,22 L58,38 L38,58 L18,38 Z" fill="#f3e8ff" stroke="#7e22ce" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="27" cy="31" r="3.5" fill="#7e22ce"/>
            <text x="39" y="45" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#6b21a8" text-anchor="middle">%</text>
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
// GERADORES DE SVG - NÍVEL 1: RECEITAS E DESPESAS
// ============================================================================

function criarSvgMovimentoFinanceiro(tipoSinal, tituloItem, valorTexto, descricao, corFundo, corBorda, corTexto) {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Registo no Orçamento</text>

            <rect x="90" y="58" width="300" height="130" rx="16" fill="${corFundo}" stroke="${corBorda}" stroke-width="3"/>
            <circle cx="145" cy="123" r="28" fill="#ffffff" stroke="${corBorda}" stroke-width="2.5"/>
            <text x="145" y="132" font-family="'Roboto', sans-serif" font-size="26" font-weight="900" fill="${corTexto}" text-anchor="middle">${tipoSinal}</text>

            <text x="275" y="104" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${tituloItem}</text>
            <text x="275" y="138" font-family="'Roboto', sans-serif" font-size="24" font-weight="900" fill="${corTexto}" text-anchor="middle">${valorTexto}</text>
            <text x="275" y="164" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#475569" text-anchor="middle">${descricao}</text>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Analisa se o dinheiro entra ou sai do orçamento</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgTabelaOrcamentoSimples(receitasLista, despesasLista, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;

    let linhasRec = "";
    receitasLista.forEach((item, idx) => {
        const y = 96 + idx * 26;
        linhasRec += `
            <text x="46" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">${item.nome}</text>
            <text x="224" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#15803d" text-anchor="end">${item.valor}</text>
        `;
    });

    let linhasDesp = "";
    despesasLista.forEach((item, idx) => {
        const y = 96 + idx * 26;
        linhasDesp += `
            <text x="256" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">${item.nome}</text>
            <text x="434" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#b91c1c" text-anchor="end">${item.valor}</text>
        `;
    });

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Coluna Receitas -->
            <rect x="34" y="48" width="200" height="156" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
            <rect x="34" y="48" width="200" height="28" rx="10" fill="#16a34a"/>
            <text x="134" y="67" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">RECEITAS (+)</text>
            ${linhasRec}

            <!-- Coluna Despesas -->
            <rect x="246" y="48" width="200" height="156" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
            <rect x="246" y="48" width="200" height="28" rx="10" fill="#dc2626"/>
            <text x="346" y="67" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">DESPESAS (-)</text>
            ${linhasDesp}

            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgBalancaSaldo(receitaText, despesaText, estadoLabel, corEstado, titulo) {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="34" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Caixa Receitas -->
            <rect x="44" y="68" width="150" height="74" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.6"/>
            <text x="119" y="94" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#15803d" text-anchor="middle">RECEITAS</text>
            <text x="119" y="124" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#14532d" text-anchor="middle">${receitaText}</text>

            <!-- Sinal de comparação -->
            <circle cx="240" cy="105" r="22" fill="#ffffff" stroke="#64748b" stroke-width="2.4"/>
            <text x="240" y="113" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#334155" text-anchor="middle">vs</text>

            <!-- Caixa Despesas -->
            <rect x="286" y="68" width="150" height="74" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.6"/>
            <text x="361" y="94" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#b91c1c" text-anchor="middle">DESPESAS</text>
            <text x="361" y="124" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#7f1d1d" text-anchor="middle">${despesaText}</text>

            <!-- Barra de resultado alargada -->
            <rect x="44" y="164" width="392" height="38" rx="12" fill="#ffffff" stroke="${corEstado}" stroke-width="2.6"/>
            <text x="240" y="188" font-family="'Roboto', sans-serif" font-size="13.5" font-weight="900" fill="${corEstado}" text-anchor="middle">${estadoLabel}</text>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Saldo = Total de Receitas − Total de Despesas</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 1)
// ============================================================================
const SVG_ORC_MOV_MESADA = criarSvgMovimentoFinanceiro("+", "Mesada Semanal", "10 €", "Dinheiro recebido dos pais", "#dcfce7", "#16a34a", "#15803d");
const SVG_ORC_MOV_BILHETE = criarSvgMovimentoFinanceiro("-", "Bilhete de Cinema", "7 €", "Dinheiro gasto na bilheteira", "#fee2e2", "#dc2626", "#b91c1c");
const SVG_ORC_MOV_FEIRA = criarSvgMovimentoFinanceiro("+", "Venda de Bolos", "45 €", "Angariação da turma para o passeio", "#dcfce7", "#16a34a", "#15803d");
const SVG_ORC_TAB_TURMA = criarSvgTabelaOrcamentoSimples(
    [{ nome: "Venda de rifas", valor: "60 €" }, { nome: "Subsídio escola", valor: "40 €" }],
    [{ nome: "Autocarro", valor: "75 €" }, { nome: "Lanches", valor: "25 €" }],
    "Orçamento do Passeio Escolar",
    "Compara o total das receitas com o total das despesas"
);
const SVG_ORC_BAL_INSUFICIENTE = criarSvgBalancaSaldo("80 €", "95 €", "Receitas menores que Despesas (Faltam 15 €)", "#dc2626", "Análise de Viabilidade do Orçamento");
const SVG_ORC_BAL_POSITIVO = criarSvgBalancaSaldo("120 €", "95 €", "Receitas maiores que Despesas (Sobram 25 €)", "#16a34a", "Orçamento da Festa de Final de Ano");


// ============================================================================
// GERADORES DE SVG - NÍVEL 2: CALCULA O SALDO
// ============================================================================

function criarSvgExtratoOrcamental(linhas, saldoTexto, corSaldo, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;

    let linhasSvg = "";
    linhas.forEach((item, idx) => {
        const y = 78 + idx * 28;
        const isRec = item.tipo === "receita";
        const corValor = isRec ? "#15803d" : "#b91c1c";
        const fundoLinha = idx % 2 === 0 ? "#ffffff" : "#f1f5f9";
        linhasSvg += `
            <rect x="44" y="${y - 17}" width="392" height="24" rx="6" fill="${fundoLinha}"/>
            <text x="58" y="${y}" font-family="'Roboto', sans-serif" font-size="13" font-weight="700" fill="#1e293b">${item.descricao}</text>
            <text x="422" y="${y}" font-family="'Roboto', sans-serif" font-size="13.5" font-weight="900" fill="${corValor}" text-anchor="end">${item.valor}</text>
        `;
    });

    const ySaldo = 78 + linhas.length * 28 + 8;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <rect x="34" y="46" width="412" height="166" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
            ${linhasSvg}

            <line x1="44" y1="${ySaldo - 18}" x2="436" y2="${ySaldo - 18}" stroke="#cbd5e1" stroke-width="2"/>
            <text x="58" y="${ySaldo + 2}" font-family="'Roboto', sans-serif" font-size="14" font-weight="900" fill="#0f172a">SALDO FINAL</text>
            <text x="422" y="${ySaldo + 2}" font-family="'Roboto', sans-serif" font-size="15" font-weight="900" fill="${corSaldo}" text-anchor="end">${saldoTexto}</text>

            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgTalaoCompras(itens, notaEntregue, titulo) {
    const largura = 480;
    const altura = 250;

    let itensSvg = "";
    itens.forEach((it, idx) => {
        const y = 84 + idx * 25;
        itensSvg += `
            <text x="76" y="${y}" font-family="'Roboto', sans-serif" font-size="13" font-weight="700" fill="#334155">${it.nome}</text>
            <text x="274" y="${y}" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#1e293b" text-anchor="end">${it.preco}</text>
        `;
    });

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Talão de caixa -->
            <rect x="58" y="48" width="234" height="162" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
            <text x="175" y="66" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#64748b" text-anchor="middle">PAPELARIA ESCOLAR</text>
            ${itensSvg}
            <line x1="72" y1="168" x2="278" y2="168" stroke="#cbd5e1" stroke-width="1.8"/>
            <text x="76" y="190" font-family="'Roboto', sans-serif" font-size="13.5" font-weight="900" fill="#0f172a">TROCO</text>
            <text x="274" y="190" font-family="'Roboto', sans-serif" font-size="15" font-weight="900" fill="#2563eb" text-anchor="end">? €</text>

            <!-- Nota entregue -->
            <rect x="314" y="84" width="112" height="68" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.6"/>
            <text x="370" y="108" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1e40af" text-anchor="middle">PAGAMENTO</text>
            <text x="370" y="136" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="#1d4ed8" text-anchor="middle">${notaEntregue}</text>

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Soma as despesas e subtrai ao valor entregue</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 2)
// ============================================================================
const SVG_SALDO_EXTRATO_1 = criarSvgExtratoOrcamental(
    [
        { tipo: "receita", descricao: "Mealheiro inicial", valor: "+ 35 €" },
        { tipo: "receita", descricao: "Prenda dos avós", valor: "+ 25 €" },
        { tipo: "despesa", descricao: "Compra de livro", valor: "- 18 €" }
    ],
    "? €",
    "#2563eb",
    "Extrato do Mealheiro do Tomás",
    "Soma as receitas e subtrai a despesa"
);

const SVG_SALDO_EXTRATO_2 = criarSvgExtratoOrcamental(
    [
        { tipo: "receita", descricao: "Venda de bolos", valor: "+ 48,50 €" },
        { tipo: "despesa", descricao: "Ingredientes", valor: "- 16,50 €" },
        { tipo: "despesa", descricao: "Embalagens", valor: "- 7,00 €" }
    ],
    "? €",
    "#2563eb",
    "Banca de Bolos da Turma",
    "Calcula o lucro (saldo positivo) da venda"
);

const SVG_SALDO_DESPESA_OCULTA = criarSvgExtratoOrcamental(
    [
        { tipo: "receita", descricao: "Subsídio da escola", valor: "+ 150 €" },
        { tipo: "despesa", descricao: "Aluguer de som", valor: "- 65 €" },
        { tipo: "despesa", descricao: "Decoração (?)", valor: "- ? €" }
    ],
    "35 €",
    "#16a34a",
    "Orçamento da Festa de Natal",
    "Descobre quanto custou a decoração"
);

const SVG_SALDO_RECEITA_OCULTA = criarSvgExtratoOrcamental(
    [
        { tipo: "receita", descricao: "Fundo de turma", valor: "+ 90 €" },
        { tipo: "receita", descricao: "Rifas vendidas (?)", valor: "+ ? €" },
        { tipo: "despesa", descricao: "Material desportivo", valor: "- 130 €" }
    ],
    "20 €",
    "#16a34a",
    "Equipamento de Educação Física",
    "Descobre o valor angariado nas rifas"
);

const SVG_SALDO_TALAO_1 = criarSvgTalaoCompras(
    [
        { nome: "Caderno quadriculado", preco: "2,40 €" },
        { nome: "Caixa de lápis", preco: "4,10 €" },
        { nome: "Borracha", preco: "1,50 €" }
    ],
    "10 €",
    "Compras na Papelaria"
);


// ============================================================================
// GERADORES DE SVG - NÍVEL 3: ORGANIZA A VISITA DE ESTUDO
// ============================================================================

function criarSvgOrcamentoVisitaMuseu(despesas, subsidioText, numAlunosText, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;

    let despSvg = "";
    despesas.forEach((d, idx) => {
        const y = 86 + idx * 24;
        despSvg += `
            <text x="52" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">${d.nome}</text>
            <text x="242" y="${y}" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#b91c1c" text-anchor="end">${d.valor}</text>
        `;
    });

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>

            <!-- Cartão de Despesas à esquerda -->
            <rect x="38" y="48" width="218" height="156" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
            <rect x="38" y="48" width="218" height="26" rx="10" fill="#dc2626"/>
            <text x="147" y="66" font-family="'Roboto', sans-serif" font-size="12.5" font-weight="900" fill="#ffffff" text-anchor="middle">DESPESAS PREVISTAS</text>
            ${despSvg}

            <!-- Cartão de Receitas / Alunos à direita -->
            <rect x="268" y="48" width="174" height="74" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
            <text x="355" y="72" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#15803d" text-anchor="middle">SUBSÍDIO CAMARÁRIO</text>
            <text x="355" y="102" font-family="'Roboto', sans-serif" font-size="20" font-weight="900" fill="#14532d" text-anchor="middle">${subsidioText}</text>

            <rect x="268" y="130" width="174" height="74" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
            <text x="355" y="154" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="900" fill="#1d4ed8" text-anchor="middle">PARTICIPANTES</text>
            <text x="355" y="184" font-family="'Roboto', sans-serif" font-size="19" font-weight="900" fill="#1e3a8a" text-anchor="middle">${numAlunosText}</text>

            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgComparacaoPropostasVisita() {
    const largura = 480;
    const altura = 250;

    const card = (x, titulo, transp, bilhete, almoco, corFill, corStroke) => `
        <rect x="${x}" y="50" width="128" height="154" rx="12" fill="${corFill}" stroke="${corStroke}" stroke-width="2.4"/>
        <rect x="${x}" y="50" width="128" height="26" rx="10" fill="${corStroke}"/>
        <text x="${x + 64}" y="68" font-family="'Roboto', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">${titulo}</text>
        <text x="${x + 64}" y="98" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">Autocarro:</text>
        <text x="${x + 64}" y="114" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">${transp}</text>
        <text x="${x + 64}" y="136" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">Museu:</text>
        <text x="${x + 64}" y="152" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">${bilhete}</text>
        <text x="${x + 64}" y="174" font-family="'Roboto', sans-serif" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle">Almoço:</text>
        <text x="${x + 64}" y="190" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">${almoco}</text>
    `;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Propostas dos Grupos para a Visita de Estudo</text>
            ${card(34, "Grupo A", "180 €", "60 €", "110 €", "#eff6ff", "#2563eb")}
            ${card(176, "Grupo B", "140 €", "60 €", "90 €", "#f0fdf4", "#16a34a")}
            ${card(318, "Grupo C", "210 €", "60 €", "120 €", "#fff7ed", "#ea580c")}
            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Compara o custo total das três propostas apresentadas</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 3)
// ============================================================================
const SVG_VISITA_MUSEU_1 = criarSvgOrcamentoVisitaMuseu(
    [
        { nome: "Autocarro", valor: "180 €" },
        { nome: "Entradas museu", valor: "70 €" },
        { nome: "Almoço", valor: "100 €" }
    ],
    "150 €",
    "20 alunos",
    "Visita ao Museu de Ciência",
    "Objetivo: calcular quanto paga cada aluno para saldo nulo (0 €)"
);

const SVG_VISITA_ZOO_2 = criarSvgOrcamentoVisitaMuseu(
    [
        { nome: "Transporte", valor: "220 €" },
        { nome: "Bilhetes Zoo", valor: "130 €" },
        { nome: "Seguro", valor: "30 €" }
    ],
    "130 €",
    "25 alunos",
    "Visita ao Jardim Zoológico",
    "Calcula o valor a pagar por cada aluno"
);

const SVG_VISITA_PROPOSTAS = criarSvgComparacaoPropostasVisita();


// ============================================================================
// GERADORES DE SVG - NÍVEL 4: CAÇA-PROMOÇÕES (ANÁLISE CRÍTICA DE ANÚNCIOS)
// ============================================================================

function criarSvgCartazPromocao(tituloAnuncio, destaquePrincipal, detalheSecundario, letraPequena, corFundo, corBorda) {
    const largura = 480;
    const altura = 250;
    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">Anúncio Publicitário</text>

            <!-- Cartaz da Loja -->
            <rect x="38" y="48" width="404" height="162" rx="14" fill="${corFundo}" stroke="${corBorda}" stroke-width="3"/>
            <rect x="38" y="48" width="404" height="30" rx="11" fill="${corBorda}"/>
            <text x="240" y="68" font-family="'Roboto', sans-serif" font-size="13.5" font-weight="900" fill="#ffffff" text-anchor="middle">${tituloAnuncio}</text>

            <text x="240" y="112" font-family="'Roboto', sans-serif" font-size="16.5" font-weight="900" fill="#0f172a" text-anchor="middle">${destaquePrincipal}</text>
            <text x="240" y="142" font-family="'Roboto', sans-serif" font-size="13.5" font-weight="800" fill="#334155" text-anchor="middle">${detalheSecundario}</text>

            ${letraPequena ? `
                <rect x="56" y="164" width="368" height="32" rx="8" fill="#ffffff" fill-opacity="0.85" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 2"/>
                <text x="240" y="184" font-family="'Roboto', sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">${letraPequena}</text>
            ` : ""}

            <text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">Lê toda a informação do anúncio com sentido crítico</text>
        </svg>
    `;
    return svgParaDataUri(svg);
}

function criarSvgComparacaoOfertas(opcaoA, opcaoB, titulo, subtitulo = "") {
    const largura = 480;
    const altura = 250;

    const bloco = (x, opt, fill, stroke) => `
        <rect x="${x}" y="52" width="186" height="150" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>
        <rect x="${x}" y="52" width="186" height="28" rx="11" fill="${stroke}"/>
        <text x="${x + 93}" y="71" font-family="'Roboto', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">${opt.titulo}</text>
        <text x="${x + 93}" y="112" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${opt.linha1}</text>
        <text x="${x + 93}" y="144" font-family="'Roboto', sans-serif" font-size="22" font-weight="900" fill="${stroke}" text-anchor="middle">${opt.preco}</text>
        <text x="${x + 93}" y="176" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#475569" text-anchor="middle">${opt.nota}</text>
    `;

    const svg = `
        <svg viewBox="0 0 ${largura} ${altura}" width="${largura}" height="${altura}" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="6" width="${largura - 12}" height="${altura - 12}" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
            <text x="${largura / 2}" y="32" font-family="'Roboto', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">${titulo}</text>
            ${bloco(42, opcaoA, "#eff6ff", "#2563eb")}
            ${bloco(252, opcaoB, "#f0fdf4", "#16a34a")}
            ${subtitulo ? `<text x="${largura / 2}" y="${altura - 14}" font-family="'Roboto', sans-serif" font-size="12" font-weight="700" fill="#64748b" text-anchor="middle">${subtitulo}</text>` : ""}
        </svg>
    `;
    return svgParaDataUri(svg);
}

// ============================================================================
// INSTÂNCIAS SVG PRÉ-GERADAS (NÍVEL 4)
// ============================================================================
const SVG_PROMO_LEVE3_PAGUE2 = criarSvgCartazPromocao(
    "SUPER PROMOÇÃO DE CADERNOS",
    "LEVE 3, PAGUE 2!",
    "Preço normal de cada caderno: 2,50 €",
    "Promoção válida na compra de 3 cadernos iguais",
    "#f3e8ff",
    "#7e22ce"
);

const SVG_PROMO_LETRA_PEQUENA = criarSvgCartazPromocao(
    "MOCHILA ESCOLAR - SUPER DESCONTO",
    "AGORA POR APENAS 15 €*",
    "Antes custava 25 €",
    "*Preço válido apenas na compra conjunta com o estojo de 12 €",
    "#fef3c7",
    "#d97706"
);

const SVG_PROMO_FALSA_POUPANCA = criarSvgCartazPromocao(
    "OPORTUNIDADE ÚNICA - SUMOS",
    "PACK DE 4 SUMOS: 5,00 €",
    "Preço à unidade fora do pack: 1,10 € cada",
    "Compara o preço do pack com 4 unidades avulso",
    "#fee2e2",
    "#dc2626"
);

const SVG_PROMO_METADE_PRECO = criarSvgCartazPromocao(
    "SALDOS DE INVERNO - LIVRARIA",
    "50% DE DESCONTO",
    "Livro de Aventuras - Preço etiqueta: 14,00 €",
    "Desconto aplicado diretamente na caixa",
    "#dcfce7",
    "#16a34a"
);

const SVG_PROMO_COMP_LAPIS = criarSvgComparacaoOfertas(
    { titulo: "Papelaria Alfa", linha1: "Caixa de 12 lápis", preco: "6,00 €", nota: "12 lápis incluídos" },
    { titulo: "Papelaria Beta", linha1: "Caixa de 6 lápis", preco: "2,50 €", nota: "Promoção: 2 caixas por 5,00 €" },
    "Onde Fica Mais Barato Comprar 12 Lápis?",
    "Compara o preço total para a mesma quantidade (12 lápis)"
);

const SVG_PROMO_COMP_SUMOS = criarSvgComparacaoOfertas(
    { titulo: "Garrafa Grande", linha1: "1,5 litros", preco: "1,80 €", nota: "Igual a 150 cl" },
    { titulo: "3 Garrafas Pequenas", linha1: "50 cl cada (1,5 l)", preco: "2,40 €", nota: "0,80 € cada garrafa" },
    "Compara o Preço para 1,5 Litros de Água",
    "Ambas as opções têm exatamente 1,5 litros no total"
);

// ============================================================================
// CONFIGURAÇÃO DO JOGO E PERGUNTAS
// ============================================================================

const CONFIG_JOGO = {
    id: "matematica-4ano-orcamentos",
    titulo: "Gestor de Orçamentos",
    subtituloMenu: "Identifica receitas e despesas, calcula saldos e analisa promoções!",
    cooldownDica: 3,
    niveis: [
        {
            id: 1,
            titulo: "Receitas e Despesas",
            subtitulo: "Identificar entradas, gastos e tipos de saldo",
            icone: criarSvgIconeMenu("receitas_despesas"),
            corClasse: "bg-rosa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Num orçamento pessoal ou familiar, o que é uma <span class='destaque-texto-verde'>receita</span>?",
                    dica: "Pensa no dinheiro que entra na carteira, no mealheiro ou na conta.",
                    opcoes: [
                        "Todo o dinheiro que entra ou se recebe (como mesada ou salário)",
                        "Todo o dinheiro que se gasta em compras ou serviços",
                        "O dinheiro que falta pagar no final do mês",
                        "O preço de um produto em promoção"
                    ],
                    correta: "Todo o dinheiro que entra ou se recebe (como mesada ou salário)"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "O que significa uma <span class='destaque-amarelo'>despesa</span> num orçamento?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Um gasto ou saída de dinheiro para pagar bens ou serviços",
                        "O dinheiro guardado no mealheiro ao fim do ano",
                        "Um prémio monetário ganho num concurso",
                        "O troco que recebemos numa loja"
                    ],
                    correta: "Um gasto ou saída de dinheiro para pagar bens ou serviços"
                },
                {
                    id: 103,
                    tipo: "dupla-opcao",
                    pergunta: "Observa o registo na imagem: a Beatriz recebeu <span class='destaque-badge'>10 €</span> de mesada.\nEste movimento é uma <span class='destaque-texto-verde'>receita</span> ou uma <span class='destaque-texto-vermelho'>despesa</span>?",
                    imagemPergunta: SVG_ORC_MOV_MESADA,
                    proporcaoPergunta: "auto",
                    dica: "Como o dinheiro entrou no mealheiro da Beatriz, trata-se de uma receita.",
                    opcoes: ["É uma receita", "É uma despesa"],
                    correta: "É uma receita"
                },
                {
                    id: 104,
                    tipo: "dupla-opcao",
                    pergunta: "Observa o registo na imagem: o Lucas gastou <span class='destaque-badge'>7 €</span> num bilhete de cinema.\nEste movimento é uma <span class='destaque-texto-verde'>receita</span> ou uma <span class='destaque-texto-vermelho'>despesa</span>?",
                    imagemPergunta: SVG_ORC_MOV_BILHETE,
                    proporcaoPergunta: "auto",
                    dica: "O dinheiro saiu da carteira do Lucas para pagar o bilhete.",
                    opcoes: ["É uma receita", "É uma despesa"],
                    correta: "É uma despesa"
                },
                {
                    id: 105,
                    tipo: "padrao",
                    pergunta: "Como se define o <span class='destaque-fundo-azul'>saldo</span> de um orçamento?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "É a diferença entre o total das receitas e o total das despesas",
                        "É a soma de todas as despesas feitas numa semana",
                        "É apenas o dinheiro que estava guardado antes de fazer compras",
                        "É o valor mais caro de uma lista de compras"
                    ],
                    correta: "É a diferença entre o total das receitas e o total das despesas"
                },
                {
                    id: 106,
                    tipo: "padrao",
                    pergunta: "Observa o orçamento do passeio escolar na imagem.\nSe o total das receitas é <span class='destaque-badge'>100 €</span> e o total das despesas é <span class='destaque-badge'>100 €</span>, como é o saldo?",
                    imagemPergunta: SVG_ORC_TAB_TURMA,
                    proporcaoPergunta: "auto",
                    dica: "Quando as receitas são exatamente iguais às despesas (100 € - 100 € = 0 €), o saldo é nulo.",
                    opcoes: [
                        "Saldo nulo (0 €): o dinheiro chega à conta, sem sobrar nem faltar",
                        "Saldo positivo de 200 €",
                        "Saldo insuficiente: faltam 25 €",
                        "Saldo positivo de 100 €"
                    ],
                    correta: "Saldo nulo (0 €): o dinheiro chega à conta, sem sobrar nem faltar"
                },
                {
                    id: 107,
                    tipo: "dupla-opcao",
                    pergunta: "Observa a análise da imagem: a turma tem <span class='destaque-badge'>80 €</span> de receitas, mas as despesas previstas somam <span class='destaque-badge'>95 €</span>.\nO orçamento tem saldo suficiente para realizar todas as despesas?",
                    imagemPergunta: SVG_ORC_BAL_INSUFICIENTE,
                    proporcaoPergunta: "auto",
                    dica: "Como 80 € é menor do que 95 €, faltam 15 €.",
                    opcoes: [
                        "Sim, o saldo é suficiente",
                        "Não, o saldo é insuficiente"
                    ],
                    correta: "Não, o saldo é insuficiente"
                },
                {
                    id: 108,
                    tipo: "padrao",
                    pergunta: "Quando num orçamento as <span class='destaque-amarelo'>despesas previstas são maiores do que as receitas disponíveis</span>, que decisões responsáveis podemos tomar?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Reduzir ou desistir de algumas despesas, ou arranjar forma de aumentar as receitas",
                        "Gastar o dinheiro mesmo sem o ter",
                        "Ignorar as despesas mais pequenas na tabela",
                        "Somar as despesas às receitas para o número parecer maior"
                    ],
                    correta: "Reduzir ou desistir de algumas despesas, ou arranjar forma de aumentar as receitas"
                },
                {
                    id: 109,
                    tipo: "padrao",
                    pergunta: "A turma vendeu bolos na escola e arrecadou <span class='destaque-badge'>45 €</span> para a visita de estudo.\nNa tabela do orçamento, onde deve ser registado este valor?",
                    imagemPergunta: SVG_ORC_MOV_FEIRA,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Na coluna das Receitas (+ 45 €)",
                        "Na coluna das Despesas (- 45 €)",
                        "Não deve ser registado no orçamento",
                        "Como saldo insuficiente"
                    ],
                    correta: "Na coluna das Receitas (+ 45 €)"
                },
                {
                    id: 110,
                    tipo: "padrao",
                    pergunta: "Observa o orçamento da festa na imagem: receitas de <span class='destaque-badge'>120 €</span> e despesas de <span class='destaque-badge'>95 €</span>.\nComo se classifica este saldo?",
                    imagemPergunta: SVG_ORC_BAL_POSITIVO,
                    proporcaoPergunta: "auto",
                    dica: "Como as receitas (120 €) superam as despesas (95 €), sobram 25 €.",
                    opcoes: [
                        "Saldo positivo de 25 € (sobra dinheiro)",
                        "Saldo nulo (0 €)",
                        "Saldo insuficiente de 25 €",
                        "Saldo positivo de 215 €"
                    ],
                    correta: "Saldo positivo de 25 € (sobra dinheiro)"
                },
                {
                    id: 111,
                    tipo: "lacuna",
                    pergunta: "Completa a regra fundamental de qualquer orçamento:\nSaldo = Total de Receitas − Total de ________.",
                    dica: "Para saber quanto dinheiro sobra, subtraímos ao dinheiro que entrou o dinheiro que saiu.",
                    opcoes: ["Despesas", "Poupanças", "Trocos", "Descontos"],
                    correta: "Despesas"
                },
                {
                    id: 112,
                    tipo: "padrao",
                    pergunta: "Qual das seguintes situações familiares representa uma <span class='destaque-texto-verde'>receita</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Receber o salário no final do mês",
                        "Pagar a fatura da eletricidade",
                        "Comprar frutas e legumes no mercado",
                        "Pagar o passe mensal do autocarro"
                    ],
                    correta: "Receber o salário no final do mês"
                },
                {
                    id: 113,
                    tipo: "padrao",
                    pergunta: "Qual das seguintes despesas mensais de uma família é uma <span class='destaque-fundo-azul'>despesa essencial (necessidade básica)</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Alimentação e água",
                        "Comprar cromos colecionáveis",
                        "Ir a um parque de diversões",
                        "Comprar um videojogo novo"
                    ],
                    correta: "Alimentação e água"
                },
                {
                    id: 114,
                    tipo: "padrao",
                    pergunta: "Se o Rui tem <span class='destaque-badge'>30 €</span> de receita e gasta <span class='destaque-badge'>18 €</span> num livro e <span class='destaque-badge'>12 €</span> num lanche,\n com que <span class='destaque-fundo'>saldo</span> fica?",
                    dica: "Soma primeiro as despesas (18 € + 12 € = 30 €) e depois subtrai às receitas (30 € - 30 €).",
                    opcoes: [
                        "0 € (saldo nulo)",
                        "12 € (saldo positivo)",
                        "18 € (saldo positivo)",
                        "60 € (saldo positivo)"
                    ],
                    correta: "0 € (saldo nulo)"
                },
                {
                    id: 115,
                    tipo: "dupla-opcao",
                    pergunta: "A Inês quer comprar uns patins que custam <span class='destaque-badge'>45 €</span>, mas só tem <span class='destaque-badge'>32 €</span> no seu mealheiro.\nA Inês tem dinheiro suficiente para comprar os patins hoje?",
                    dica: "Compara o dinheiro disponível (32 €) com o preço dos patins (45 €).",
                    opcoes: [
                        "Sim, tem saldo suficiente",
                        "Não, faltam-lhe 13 €"
                    ],
                    correta: "Não, faltam-lhe 13 €"
                },
                {
                    id: 116,
                    tipo: "padrao",
                    pergunta: "O que significa <span class='destaque-texto-verde'>poupar</span> parte das receitas num orçamento?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Guardar uma parte do dinheiro recebido para usar no futuro ou numa emergência",
                        "Gastar todo o dinheiro disponível no primeiro dia",
                        "Pedir dinheiro emprestado aos amigos",
                        "Comprar apenas artigos em saldo mesmo sem precisar deles"
                    ],
                    correta: "Guardar uma parte do dinheiro recebido para usar no futuro ou numa emergência"
                },
                {
                    id: 117,
                    tipo: "lacuna",
                    pergunta: "Se num orçamento o saldo é <span class='destaque-badge'>positivo</span>, isso significa que o total das receitas é ________ do que o total das despesas.",
                    dica: "Só sobra dinheiro quando entra mais do que sai.",
                    opcoes: ["maior", "menor", "igual", "metade"],
                    correta: "maior"
                },
                {
                    id: 118,
                    tipo: "padrao",
                    pergunta: "A Joana tinha <span class='destaque-badge'>25 €</span> no mealheiro.\n No aniversário recebeu <span class='destaque-badge'>20 €</span> da avó e gastou <span class='destaque-badge'>15 €</span> numa mochila.\nQual é o <span class='destaque-fundo-azul'>total das receitas</span> da Joana?",
                    dica: "Atenção: a pergunta pede apenas o total das receitas (25 € + 20 €), sem subtrair a despesa!",
                    opcoes: ["45 €", "30 €", "60 €", "15 €"],
                    correta: "45 €"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Receitas = <span class='destaque-badge'>45 €</span> Despesas = <span class='destaque-badge'>15 €</span>\n Qual é o <span class='destaque-texto-verde'>saldo final</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: ["30 €", "45 €", "60 €", "15 €"],
                    correta: "30 €"
                },
                {
                    id: 120,
                    tipo: "padrao",
                    pergunta: "Para que serve elaborar um <span class='destaque-fundo-azul'>orçamento</span> antes de organizar uma festa ou viagem?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Para planear receitas e despesas antecipadamente e evitar gastar mais dinheiro do que temos",
                        "Para obrigar toda a gente a gastar o máximo de dinheiro possível",
                        "Para substituir as operações de adição e subtração",
                        "Para saber apenas o preço do transporte"
                    ],
                    correta: "Para planear receitas e despesas antecipadamente e evitar gastar mais dinheiro do que temos"
                }
            ]
        },
        {
            id: 2,
            titulo: "Calcula o Saldo",
            subtitulo: "Extratos orçamentais, trocos e valores em falta",
            icone: criarSvgIconeMenu("calcula_saldo"),
            corClasse: "bg-azul",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Observa o extrato do mealheiro do Tomás na imagem.\nQual é o <span class='destaque-fundo-azul'>saldo final</span> do Tomás (em euros)?",
                    imagemPergunta: SVG_SALDO_EXTRATO_1,
                    proporcaoPergunta: "auto",
                    dica: "Soma primeiro as receitas (35 € + 25 € = 60 €) e depois subtrai a despesa (60 € - 18 €).",
                    correta: "42"
                },
                {
                    id: 202,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Observa o orçamento da banca de bolos da turma.\nQual foi o <span class='destaque-texto-verde'>saldo final</span> obtido pela turma?",
                    imagemPergunta: SVG_SALDO_EXTRATO_2,
                    proporcaoPergunta: "auto",
                    dica: "Soma as duas despesas (16,50 € + 7,00 € = 23,50 €) e subtrai esse total aos 48,50 € de receita.",
                    correta: "25"
                },
                {
                    id: 203,
                    tipo: "lacuna",
                    pergunta: "Observa o orçamento da Festa de Natal na imagem.\nPara que o saldo final seja <span class='destaque-badge'>35 €</span>, a despesa da decoração tem de ser ________.",
                    imagemPergunta: SVG_SALDO_DESPESA_OCULTA,
                    proporcaoPergunta: "auto",
                    dica: "Se entraram 150 € e sobraram 35 €, gastaram-se 115 € no total (115 € - 65 € = 50 €).",
                    opcoes: ["50 €", "85 €", "30 €", "65 €"],
                    correta: "50 €"
                },
                {
                    id: 204,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Observa o talão de compras na papelaria: foram comprados um caderno (<span class='destaque-badge'>2,40 €</span>), uma caixa de lápis (<span class='destaque-badge'>4,10 €</span>) e uma borracha (<span class='destaque-badge'>1,50 €</span>).\nSe pagares com uma nota de <span class='destaque-badge'>10 €</span>, quanto recebes de <span class='destaque-fundo-azul'>troco</span>?",
                    imagemPergunta: SVG_SALDO_TALAO_1,
                    proporcaoPergunta: "auto",
                    dica: "A soma das três despesas é 8,00 € (2,40 + 4,10 + 1,50). Subtrai 8 € aos 10 €.",
                    correta: "2"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Observa o extrato do equipamento de Educação Física.\nPara pagar os <span class='destaque-badge'>130 €</span> de material e ainda ficar com <span class='destaque-badge'>20 €</span> de saldo, as rifas renderam ________.",
                    imagemPergunta: SVG_SALDO_RECEITA_OCULTA,
                    proporcaoPergunta: "auto",
                    dica: "O total de receitas tem de ser 130 € + 20 € = 150 €. Como já havia 90 €, faltam 60 €.",
                    opcoes: ["60 €", "40 €", "20 €", "110 €"],
                    correta: "60 €"
                },
                {
                    id: 206,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "A Clara recebe <span class='destaque-badge'>8 €</span> de mesada por semana.\n Ao fim de <span class='destaque-badge'>4 semanas</span>, gastou <span class='destaque-badge'>19 €</span> num jogo.\nQual é o <span class='destaque-texto-verde'>saldo</span> da Clara?",
                    dica: "Calcula o total das receitas em 4 semanas (4 × 8 € = 32 €) e subtrai os 19 € gastos.",
                    correta: "13"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Um clube escolar tinha <span class='destaque-badge'>75 €</span> de receitas, mas as despesas previstas somam <span class='destaque-badge'>92 €</span>.\nQuanto dinheiro <span class='destaque-amarelo'>falta</span> para que o saldo deixe de ser insuficiente?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Faltam 17 € (92 € - 75 €)",
                        "Sobram 17 €",
                        "Faltam 27 €",
                        "Faltam 167 €"
                    ],
                    correta: "Faltam 17 € (92 € - 75 €)"
                },
                {
                    id: 208,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "O André tinha <span class='destaque-badge'>15,50 €</span>. Gastou <span class='destaque-badge'>4,20 €</span> num lanche e <span class='destaque-badge'>3,30 €</span> numa revista.\nCom quanto dinheiro ficou o André?",
                    dica: "As despesas somam 7,50 € (4,20 € + 3,30 €). Subtrai 7,50 € a 15,50 €.",
                    correta: "8"
                },
                {
                    id: 209,
                    tipo: "padrao",
                    pergunta: "Num orçamento mensal, as receitas foram <span class='destaque-badge'>240 €</span> e o saldo final foi <span class='destaque-badge'>0 €</span> (saldo nulo).\nQual foi o valor total das <span class='destaque-fundo'>despesas</span>?",
                    dica: { tipo: "50-50" },
                    opcoes: ["240 €", "0 €", "120 €", "480 €"],
                    correta: "240 €"
                },
                {
                    id: 210,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Para comprar uma bicicleta de <span class='destaque-badge'>145 €</span>, o Gonçalo já juntou <span class='destaque-badge'>88 €</span>.\nQuantos euros ainda precisa de poupar?",
                    dica: "Calcula a diferença entre o preço da bicicleta e o dinheiro que ele já tem (145 - 88).",
                    correta: "57"
                },
                {
                    id: 211,
                    tipo: "lacuna",
                    pergunta: "Se um orçamento tem <span class='destaque-badge'>65,50 €</span> de receitas e <span class='destaque-badge'>50,00 €</span> de despesas, o saldo final é ________.",
                    dica: "Subtrai 50,00 € a 65,50 €.",
                    opcoes: ["15,50 €", "115,50 €", "25,50 €", "5,50 €"],
                    correta: "15,50 €"
                },
                {
                    id: 212,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "A Leonor comprou 3 bilhetes de autocarro a <span class='destaque-badge'>1,50 €</span> cada um e pagou com uma nota de <span class='destaque-badge'>10 €</span>.\nQual foi o <span class='destaque-fundo-azul'>troco</span> recebido?",
                    dica: "3 bilhetes × 1,50 € = 4,50 €. Depois faz 10,00 € - 4,50 €.",
                    correta: "5,50"
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "A turma do 4.º B começou o mês com <span class='destaque-badge'>40 €</span> em caixa, gastou <span class='destaque-badge'>28 €</span> em cartolinas e tintas, e depois recebeu <span class='destaque-badge'>15 €</span> de uma doação.\nQual é o saldo atual da turma?",
                    dica: { tipo: "highlight" },
                    opcoes: ["27 €", "13 €", "53 €", "83 €"],
                    correta: "27 €"
                },
                {
                    id: 214,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Uma família previu gastar <span class='destaque-badge'>320 €</span> em alimentação num mês, mas conseguiu poupar e gastou apenas <span class='destaque-badge'>275 €</span>.\nQuantos euros <span class='destaque-texto-verde'>sobrou</span> desse orçamento?",
                    dica: "Subtrai a despesa real (275 €) ao valor previsto (320 €).",
                    correta: "45"
                },
                {
                    id: 215,
                    tipo: "padrao",
                    pergunta: "O Tiago quer comprar dois jogos que custam <span class='destaque-badge'>14,50 €</span> e <span class='destaque-badge'>12,50 €</span>.\nSe ele tem <span class='destaque-badge'>25 €</span>, qual é a situação do seu orçamento?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Saldo insuficiente: os jogos custam 27 € e faltam-lhe 2 €",
                        "Saldo positivo: sobram-lhe 2 €",
                        "Saldo nulo: tem exatamente o dinheiro certo (25 €)",
                        "Saldo positivo: sobram-lhe 12,50 €"
                    ],
                    correta: "Saldo insuficiente: os jogos custam 27 € e faltam-lhe 2 €"
                },
                {
                    id: 216,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Numa feira do livro escolar, venderam-se <span class='destaque-badge'>12 livros</span> a <span class='destaque-badge'>3,50 €</span> cada um. Se a organização gastou <span class='destaque-badge'>12 €</span> na montagem da banca, qual foi o <span class='destaque-fundo-azul'>saldo líquido</span>?",
                    dica: "12 × 3,50 € = 42,00 € de receitas. Subtrai os 12 € de despesa.",
                    correta: "30"
                },
                {
                    id: 217,
                    tipo: "lacuna",
                    pergunta: "Num orçamento com despesas totais de <span class='destaque-badge'>85 €</span> e um saldo positivo de <span class='destaque-badge'>15 €</span>, o total das receitas foi ________.",
                    dica: "Para encontrar as receitas, soma as despesas ao saldo positivo (85 € + 15 €).",
                    opcoes: ["100 €", "70 €", "85 €", "15 €"],
                    correta: "100 €"
                },
                {
                    id: 218,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "A Rita pagou uma conta de <span class='destaque-badge'>13,75 €</span> com uma nota de <span class='destaque-badge'>20 €</span>.\nQuanto recebeu de <span class='destaque-fundo-azul'>troco</span>?",
                    dica: "De 13,75 € até 14,00 € vão 0,25 €. De 14,00 € até 20,00 € vão 6,00 €.",
                    correta: "6,25"
                },
                {
                    id: 219,
                    tipo: "padrao",
                    pergunta: "Se uma pessoa ganha <span class='destaque-badge'>50 €</span> por semana e poupa <span class='destaque-badge'>15 €</span> todas as semanas, quanto gasta em despesas por semana?",
                    dica: { tipo: "highlight" },
                    opcoes: ["35 €", "65 €", "15 €", "25 €"],
                    correta: "35 €"
                },
                {
                    id: 220,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "A associação de estudantes recebeu <span class='destaque-badge'>200 €</span> para o torneio desportivo. Gastou <span class='destaque-badge'>85 €</span> em medalhas, <span class='destaque-badge'>45 €</span> em bolas e <span class='destaque-badge'>30 €</span> em águas.\nQual é o <span class='destaque-texto-verde'>saldo final</span>?",
                    dica: "Soma todas as despesas (85 + 45 + 30 = 160 €) e subtrai aos 200 €.",
                    correta: "40"
                }
            ]
        },
        {
            id: 3,
            titulo: "A Visita de Estudo",
            subtitulo: "Comparar orçamentos e calcular quotas por aluno",
            icone: criarSvgIconeMenu("visita_estudo"),
            corClasse: "bg-amarelo",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "ordenar",
                    pergunta: "Ordena, do <span class='destaque-texto-verde'>1.º ao 3.º passo</span>, a sequência lógica para elaborar o orçamento de uma visita de estudo:",
                    dica: "Primeiro somam-se os gastos, depois verifica-se o dinheiro já disponível e só no fim se calcula quanto falta pagar.",
                    itens: [
                        { texto: "Somar todas as despesas previstas" },
                        { texto: "Subtrair os subsídios disponíveis" },
                        { texto: "Dividir o valor em falta pelos alunos" }
                    ],
                    correta: "Somar todas as despesas previstas | Subtrair os subsídios disponíveis | Dividir o valor em falta pelos alunos"
                },
                {
                    id: 302,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Observa o orçamento da visita ao Museu de Ciência: autocarro <span class='destaque-badge'>180 €</span>, entradas <span class='destaque-badge'>70 €</span> e almoço <span class='destaque-badge'>100 €</span>.\nQual é o <span class='destaque-fundo'>total das despesas</span>?",
                    imagemPergunta: SVG_VISITA_MUSEU_1,
                    proporcaoPergunta: "auto",
                    dica: "Soma os três valores da coluna vermelha: 180 € + 70 € + 100 €.",
                    correta: "350"
                },
                {
                    id: 303,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Na visita ao Museu de Ciência (despesas totais = <span class='destaque-badge'>350 €</span>), a Câmara Municipal deu um subsídio de <span class='destaque-badge'>150 €</span>.\nQuanto falta pagar pelos <span class='destaque-badge'>20 alunos</span> no total?",
                    imagemPergunta: SVG_VISITA_MUSEU_1,
                    proporcaoPergunta: "auto",
                    dica: "Subtrai o subsídio camarário ao total das despesas (350 € - 150 €).",
                    correta: "200"
                },
                {
                    id: 304,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Para cobrir os <span class='destaque-badge'>200 €</span> que faltam na visita ao Museu de Ciência, quanto precisa de pagar <span class='destaque-fundo-azul'>cada um dos 20 alunos</span> para que o saldo final seja nulo (<span class='destaque-badge'>0 €</span>)?",
                    imagemPergunta: SVG_VISITA_MUSEU_1,
                    proporcaoPergunta: "auto",
                    dica: "Divide o valor em falta (200 €) pelos 20 alunos.",
                    correta: "10"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Numa visita de estudo organizada pela turma, por que é que o objetivo habitual é que o <span class='destaque-fundo-azul'>saldo final seja nulo (0 €)</span>?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Para que cada aluno pague apenas o valor exato necessário para cobrir as despesas, sem sobrar nem faltar dinheiro",
                        "Porque as visitas de estudo nunca têm despesas",
                        "Para que a escola tenha prejuízo",
                        "Porque não se pode usar dinheiro em visitas de estudo"
                    ],
                    correta: "Para que cada aluno pague apenas o valor exato necessário para cobrir as despesas, sem sobrar nem faltar dinheiro"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Observa as três propostas apresentadas pelos grupos da turma para a visita de estudo.\nQual dos grupos apresentou o <span class='destaque-texto-verde'>orçamento mais económico</span>?",
                    imagemPergunta: SVG_VISITA_PROPOSTAS,
                    proporcaoPergunta: "auto",
                    dica: "Compara os preços do autocarro e do almoço entre o Grupo A, o Grupo B e o Grupo C.",
                    opcoes: [
                        "Grupo B (total de 290 €)",
                        "Grupo A (total de 350 €)",
                        "Grupo C (total de 390 €)",
                        "Todos os grupos apresentaram o mesmo valor"
                    ],
                    correta: "Grupo B (total de 290 €)"
                },
                {
                    id: 307,
                    tipo: "ordenar",
                    pergunta: "Observa as propostas dos três grupos na imagem.\nOrdena os grupos do <span class='destaque-texto-verde'>mais barato</span> para o <span class='destaque-amarelo'>mais caro</span>:",
                    imagemPergunta: SVG_VISITA_PROPOSTAS,
                    proporcaoPergunta: "auto",
                    dica: "Grupo B = 290 €; Grupo A = 350 €; Grupo C = 390 €.",
                    itens: [
                        { texto: "Grupo B" },
                        { texto: "Grupo A" },
                        { texto: "Grupo C" }
                    ],
                    correta: "Grupo B | Grupo A | Grupo C"
                },
                {
                    id: 308,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Observa o orçamento da visita ao Jardim Zoológico: transporte <span class='destaque-badge'>220 €</span>, bilhetes <span class='destaque-badge'>130 €</span> e seguro <span class='destaque-badge'>30 €</span>. Há um subsídio de <span class='destaque-badge'>130 €</span> e vão <span class='destaque-amarelo'>25 alunos</span>.\nQuanto paga <span class='destaque-fundo-azul'>cada aluno</span> para o saldo ser nulo?",
                    imagemPergunta: SVG_VISITA_ZOO_2,
                    proporcaoPergunta: "auto",
                    dica: "Despesas totais = 380 €. Retirando o subsídio de 130 €, faltam 250 € para dividir por 25 alunos.",
                    correta: "10"
                },
                {
                    id: 309,
                    tipo: "lacuna",
                    pergunta: "Para uma ida ao teatro, o autocarro custa <span class='destaque-badge'>120 €</span> e os bilhetes custam <span class='destaque-badge'>4 €</span> por aluno. Se forem <span class='destaque-badge'>20 alunos</span>, o custo total da visita é ________.",
                    dica: "Calcula o custo dos 20 bilhetes (20 × 4 € = 80 €) e soma o aluguer do autocarro (120 €).",
                    opcoes: ["200 €", "124 €", "160 €", "240 €"],
                    correta: "200 €"
                },
                {
                    id: 310,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Um autocarro de <span class='destaque-badge'>30 lugares</span> custa <span class='destaque-badge'>150 €</span> no total.\n Se os 30 lugares forem todos ocupados, quanto custa o transporte <span class='destaque-fundo-azul'>por pessoa</span>?",
                    dica: "Divide o custo total do autocarro (150 €) pelos 30 passageiros.",
                    correta: "5"
                },
               {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "O aluguer de um autocarro de <span class='destaque-badge'>30 lugares</span> custa <span class='destaque-badge'>150 €</span> no total.\n Se <span class='destaque-badge'>5 alunos</span> desistirem e forem apenas <span class='destaque-badge'>25 alunos</span>, o que acontece ao valor que cada aluno paga pelo transporte?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Cada aluno paga mais (passa de 5 € para 6 €)",
                        "Cada aluno paga menos (passa para 4 €)",
                        "Cada aluno continua a pagar exatamente 5 €",
                        "O preço do autocarro baixa automaticamente"
                    ],
                    correta: "Cada aluno paga mais (passa de 5 € para 6 €)"
                },
                {
                    id: 312,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "A turma tem <span class='destaque-badge'>95 €</span> no fundo de turma e quer fazer uma visita que custa <span class='destaque-badge'>215 €</span>.\nQuanto dinheiro ainda precisa de angariar para realizar a visita?",
                    dica: "Calcula a diferença entre o custo da visita (215 €) e o dinheiro já disponível (95 €).",
                    correta: "120"
                },
                {
                    id: 313,
                    tipo: "padrao",
                    pergunta: "Para o lanche de uma visita de estudo, o <span class='destaque-fundo'>Menu 1</span> custa <span class='destaque-badge'>4,50 €</span> por aluno e o <span class='destaque-fundo'>Menu 2</span> custa <span class='destaque-badge'>3,20 €</span> por aluno.\nQuanto poupa uma turma de <span class='destaque-badge'>10 alunos</span> se escolher o Menu 2?",
                    dica: { tipo: "highlight" },
                    opcoes: ["13 €", "1,30 €", "32 €", "45 €"],
                    correta: "13 €"
                },
                {
                    id: 314,
                    tipo: "lacuna",
                    pergunta: "Numa visita ao Oceanário, o bilhete de criança custa <span class='destaque-badge'>8 €</span> e os professores têm entrada gratuita. Para uma turma com <span class='destaque-badge'>22 alunos</span> e 2 professores, os bilhetes custam ________.",
                    dica: "Apenas os 22 alunos pagam bilhete: multiplica 22 × 8 €.",
                    opcoes: ["176 €", "192 €", "160 €", "30 €"],
                    correta: "176 €"
                },
                {
                    id: 315,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Cada aluno pagou <span class='destaque-badge'>12 €</span> para uma visita de estudo, perfazendo <span class='destaque-badge'>240 €</span> no total.\n No final da visita, sobraram <span class='destaque-badge'>40 €</span>.\nQuanto dinheiro deve ser devolvido a <span class='destaque-texto-verde'>cada um dos 20 alunos</span>?",
                    dica: "Divide o saldo que sobrou (40 €) pelos 20 alunos.",
                    correta: "2"
                },
                {
                    id: 316,
                    tipo: "padrao",
                    pergunta: "Uma turma precisa de <span class='destaque-badge'>180 €</span> para ir a um parque ambiental,\n mas só conseguiu reunir <span class='destaque-badge'>140 €</span>.\nQual destas soluções permite resolver o problema sem pedir mais dinheiro aos pais?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Levar lanche de casa em vez de comprar almoço lá, reduzindo a despesa em 40 €",
                        "Ignorar a falta dos 40 € e entrar sem pagar",
                        "Aumentar a despesa do transporte",
                        "Gastar os 140 € em gelados antes da viagem"
                    ],
                    correta: "Levar lanche de casa em vez de comprar almoço lá, reduzindo a despesa em 40 €"
                },
                {
                    id: 317,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0",
                    pergunta: "Para financiar a viagem de finalistas, <span class='destaque-badge'>18 alunos</span> venderam rifas e cada um conseguiu <span class='destaque-badge'>15 €</span>.\nQual foi a <span class='destaque-texto-verde'>receita total</span> angariada pela turma?",
                    dica: "Multiplica 18 alunos × 15 € (podes fazer 18 × 10 = 180 e somar metade, 90).",
                    correta: "270"
                },
                {
                    id: 318,
                    tipo: "ordenar",
                    pergunta: "Ordena estes três meios de transporte para uma visita de estudo de <span class='destaque-badge'>20 pessoas</span>, do <span class='destaque-texto-verde'>custo total mais baixo</span> para o <span class='destaque-amarelo'>mais elevado</span>:",
                    dica: "Calcula o total para 20 pessoas: Comboio (20 × 3 € = 60 €); Autocarro (110 €); Táxis (5 × 25 € = 125 €).",
                    itens: [
                        { texto: "Comboio (3 € por pessoa)" },
                        { texto: "Autocarro alugado (110 € total)" },
                        { texto: "5 táxis (25 € por táxi)" }
                    ],
                    correta: "Comboio (3 € por pessoa) | Autocarro alugado (110 € total) | 5 táxis (25 € por táxi)"
                },
                {
                    id: 319,
                    tipo: "padrao",
                    pergunta: "Se uma visita de estudo tem <span class='destaque-badge'>300 €</span> de despesas e a associação de pais paga <span class='destaque-badge'>metade</span>, quanto fica a cargo dos alunos?",
                    dica: { tipo: "highlight" },
                    opcoes: ["150 €", "300 €", "100 €", "600 €"],
                    correta: "150 €"
                },
                {
                    id: 320,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Na visita de estudo, o Pedro levou <span class='destaque-badge'>10 €</span> para recordações.\n Comprou um íman por <span class='destaque-badge'>3,50 €</span> e um postal por <span class='destaque-badge'>1,25 €</span>.\nCom quanto dinheiro regressou a casa?",
                    dica: "Gastou 4,75 € (3,50 € + 1,25 €). Subtrai 4,75 € aos 10,00 €.",
                    correta: "5,25"
                }
            ]
        },
        {
            id: 4,
            titulo: "Caça-Promoções",
            subtitulo: "Analisar anúncios e escolher a melhor compra",
            icone: criarSvgIconeMenu("caca_promocoes"),
            corClasse: "bg-verde",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 401,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Observa o cartaz da promoção: <span class='destaque-badge'>Leve 3, Pague 2</span>!\n Cada caderno custa normalmente <span class='destaque-badge'>2,50 €</span>.\nQuanto vais pagar pelos <span class='destaque-fundo-azul'>3 cadernos</span>?",
                    imagemPergunta: SVG_PROMO_LEVE3_PAGUE2,
                    proporcaoPergunta: "auto",
                    dica: "Como pagas apenas 2 cadernos, multiplica 2 × 2,50 €.",
                    correta: "5"
                },
                {
                    id: 402,
                    tipo: "dupla-opcao",
                    pergunta: "Observa com atenção o cartaz da mochila escolar na imagem, incluindo a linha em letra pequena no fundo.\nA informação principal (<span class='destaque-badge'>Agora por apenas 15 €</span>) é totalmente transparente para quem só quer comprar a mochila?",
                    imagemPergunta: SVG_PROMO_LETRA_PEQUENA,
                    proporcaoPergunta: "auto",
                    dica: "Lê o asterisco (*): para pagar 15 € pela mochila, o cliente é obrigado a comprar também um estojo de 12 € (total = 27 €).",
                    opcoes: [
                        "Sim, é totalmente transparente",
                        "Não, esconde uma compra obrigatória"
                    ],
                    correta: "Não, esconde uma compra obrigatória"
                },
                {
                    id: 403,
                    tipo: "dupla-opcao",
                    pergunta: "Observa o anúncio dos sumos: o pack de <span class='destaque-badge'>4 sumos custa 5,00 €</span>, mas cada sumo avulso custa <span class='destaque-badge'>1,10 €</span>.\nComprar o pack de 4 sumos é realmente uma promoção vantajosa?",
                    imagemPergunta: SVG_PROMO_FALSA_POUPANCA,
                    proporcaoPergunta: "auto",
                    dica: "Calcula quanto custam 4 sumos comprados à unidade: 4 × 1,10 € = 4,40 € (mais barato do que o pack de 5,00 €!).",
                    opcoes: [
                        "Sim, poupa-se dinheiro no pack",
                        "Não, fica mais caro do que comprar avulso"
                    ],
                    correta: "Não, fica mais caro do que comprar avulso"
                },
                {
                    id: 404,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Observa o cartaz da livraria: um livro de <span class='destaque-badge'>14,00 €</span> está com <span class='destaque-badge'>50%</span> de desconto (metade do preço).\nQuanto vais pagar pelo livro na caixa?",
                    imagemPergunta: SVG_PROMO_METADE_PRECO,
                    proporcaoPergunta: "auto",
                    dica: "50% corresponde a metade (0,50). Divide 14,00 € por 2.",
                    correta: "7"
                },
                {
                    id: 405,
                    tipo: "padrao",
                    pergunta: "Observa os preços da <span class='destaque-fundo-azul'>Papelaria Alfa</span> e da <span class='destaque-fundo-azul'>Papelaria Beta</span> para comprar <span class='destaque-badge'>12 lápis</span>.\nEm qual das papelarias fica mais barato comprar os 12 lápis e quanto se poupa?",
                    imagemPergunta: SVG_PROMO_COMP_LAPIS,
                    proporcaoPergunta: "auto",
                    dica: "Na Papelaria Alfa custam 6,00 € e na Papelaria Beta (2 caixas de 6) custam 5,00 €.",
                    opcoes: [
                        "Na Papelaria Beta, poupando 1,00 €",
                        "Na Papelaria Alfa, poupando 3,50 €",
                        "Custam exatamente o mesmo nas duas papelarias",
                        "Na Papelaria Beta, poupando 2,50 €"
                    ],
                    correta: "Na Papelaria Beta, poupando 1,00 €"
                },
                {
                    id: 406,
                    tipo: "padrao",
                    pergunta: "Observa as duas opções para comprar <span class='destaque-badge'>1,5 litros</span> de água.\nQual é a escolha mais económica para levar a mesma quantidade de água?",
                    imagemPergunta: SVG_PROMO_COMP_SUMOS,
                    proporcaoPergunta: "auto",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "A garrafa grande de 1,5 l por 1,80 € (poupa-se 0,60 €)",
                        "As 3 garrafas pequenas por 2,40 €",
                        "Ambas têm o mesmo custo por litro",
                        "As 3 garrafas pequenas porque trazem mais água"
                    ],
                    correta: "A garrafa grande de 1,5 l por 1,80 € (poupa-se 0,60 €)"
                },
                {
                    id: 407,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Num supermercado, um pacote de bolachas custa <span class='destaque-badge'>1,50 €</span>. Hoje há uma promoção: <span class='destaque-badge'>Na compra de 2 pacotes, o 2.º fica a metade do preço</span>.\nQuanto custam os 2 pacotes no total?",
                    dica: "O 1.º pacote custa 1,50 € e o 2.º custa metade (0,75 €). Soma 1,50 € + 0,75 €.",
                    correta: "2,25"
                },
                {
                    id: 408,
                    tipo: "padrao",
                    pergunta: "Um anúncio de brinquedos diz em letras gigantes: <span class='destaque-amarelo'>«TODOS OS JOGOS COM DESCONTO!»</span>, mas em letras minúsculas diz: <span class='destaque-fundo'>«Exceto jogos eletrónicos, de tabuleiro e construções»</span>.\nPor que devemos criticar este anúncio?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Porque a mensagem principal engana o consumidor ao dizer «todos» quando quase nenhum jogo está incluído",
                        "Porque os jogos eletrónicos nunca têm preços",
                        "Porque as letras minúsculas não fazem parte do anúncio",
                        "Porque é proibido fazer descontos em lojas"
                    ],
                    correta: "Porque a mensagem principal engana o consumidor ao dizer «todos» quando quase nenhum jogo está incluído"
                },
                {
                    id: 409,
                    tipo: "lacuna",
                    pergunta: "Umas sapatilhas custavam <span class='destaque-badge'>40 €</span> e têm um desconto de <span class='destaque-badge'>25%</span> (um quarto do preço).\n Como um quarto de 40 € é 10 €, o novo preço é ________.",
                    dica: "Calcula 40 € - 10 €.",
                    opcoes: ["30 €", "10 €", "20 €", "35 €"],
                    correta: "30 €"
                },
                {
                    id: 410,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Uma caixa com <span class='destaque-badge'>10 marcadores</span> custa <span class='destaque-badge'>8,00 €</span>.\n Noutra loja, cada marcador avulso custa <span class='destaque-badge'>0,95 €</span>.\nQuanto poupas se comprares a caixa de 10 marcadores em vez de 10 avulso?",
                    dica: "10 marcadores avulso custam 10 × 0,95 € = 9,50 €. Subtrai 8,00 € a 9,50 €.",
                    correta: "1,50"
                },
                {
                    id: 411,
                    tipo: "dupla-opcao",
                    pergunta: "O Diogo viu uma bola de futebol em promoção por <span class='destaque-badge'>12 €</span>. Ele já tem duas bolas boas em casa e está a poupar dinheiro para comprar uma bicicleta.\nComprar esta bola só porque está em promoção é uma decisão de consumo responsável?",
                    dica: "Um consumidor responsável distingue entre aquilo de que realmente precisa e comprar por impulso.",
                    opcoes: [
                        "Sim, deve comprar sempre que há desconto",
                        "Não, é uma compra desnecessária que prejudica a poupança"
                    ],
                    correta: "Não, é uma compra desnecessária que prejudica a poupança"
                },
                {
                    id: 412,
                    tipo: "padrao",
                    pergunta: "Na loja <span class='destaque-fundo'>A</span>, 4 iogurtes custam <span class='destaque-badge'>2,00 €</span>. Na loja <span class='destaque-fundo'>B</span>, 6 iogurtes iguais custam <span class='destaque-badge'>3,00 €</span>.\nQual é o preço de <span class='destaque-fundo-azul'>1 iogurte</span> em cada loja?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "0,50 € em ambas as lojas (têm exatamente o mesmo preço unitário)",
                        "0,50 € na loja A e 0,30 € na loja B",
                        "2,00 € na loja A e 3,00 € na loja B",
                        "0,25 € na loja A e 0,50 € na loja B"
                    ],
                    correta: "0,50 € em ambas as lojas (têm exatamente o mesmo preço unitário)"
                },
                {
                    id: 413,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Numa papelaria, <span class='destaque-badge'>3 borrachas</span> custam <span class='destaque-badge'>1,80 €</span>.\nQuanto custa cada borracha individualmente?",
                    dica: "Divide 1,80 € por 3 (pensa em 180 cêntimos divididos por 3).",
                    correta: "0,60"
                },
                {
                    id: 414,
                    tipo: "padrao",
                    pergunta: "Um cartaz anuncia: <span class='destaque-badge'>«Compre 1 camisola por 12 € ou 2 camisolas por 25 €!»</span>.\nO que notas de estranho neste anúncio?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Comprar 2 camisolas separadas (12 € + 12 € = 24 €) sai mais barato do que a suposta oferta de 25 €",
                        "Comprar 2 camisolas por 25 € dá um desconto de 10 €",
                        "Cada camisola passa a custar 10 €",
                        "O anúncio não indica nenhum preço"
                    ],
                    correta: "Comprar 2 camisolas separadas (12 € + 12 € = 24 €) sai mais barato do que a suposta oferta de 25 €"
                },
                {
                    id: 415,
                    tipo: "lacuna",
                    pergunta: "Para comparar duas embalagens de cereais com tamanhos diferentes, devemos verificar no rótulo o preço por ________.",
                    dica: "Os supermercados indicam o preço por quilograma (kg) ou por litro (l) para permitir comparar embalagens de tamanhos diferentes.",
                    opcoes: ["quilograma (kg)", "cor da caixa", "número de letras", "largura da prateleira"],
                    correta: "quilograma (kg)"
                },
                {
                    id: 416,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Um bilhete de cinema custa <span class='destaque-badge'>6,50 €</span>,\n mas às quartas-feiras tem um desconto de <span class='destaque-badge'>1,50 €</span>.\nQuanto pagam <span class='destaque-badge'>2 amigos</span> se forem ao cinema numa quarta-feira?",
                    dica: "À quarta-feira cada bilhete custa 5,00 € (6,50 € - 1,50 €). Multiplica por 2 amigos.",
                    correta: "10"
                },
                {
                    id: 417,
                    tipo: "padrao",
                    pergunta: "Uma loja subiu o preço de uma mochila de <span class='destaque-badge'>20 €</span> para <span class='destaque-badge'>25 €</span> na semana passada, e hoje colocou uma etiqueta a dizer: <span class='destaque-amarelo'>«PROMOÇÃO: De 25 € por 20 €!»</span>.\nO que aconteceu na realidade?",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Não houve desconto real: o preço voltou apenas ao valor normal de 20 €",
                        "O cliente poupou 25 € na compra",
                        "A mochila ficou a metade do preço",
                        "A mochila passou a custar 5 €"
                    ],
                    correta: "Não houve desconto real: o preço voltou apenas ao valor normal de 20 €"
                },
                {
                    id: 418,
                    tipo: "input",
                    unidade: "€",
                    placeholder: "0,00",
                    pergunta: "Na cantina, o menu completo (sopa + prato + fruta) custa <span class='destaque-badge'>3,50 €</span>. Se comprares em separado, a sopa custa <span class='destaque-badge'>1,00 €</span>, o prato <span class='destaque-badge'>2,30 €</span> e a fruta <span class='destaque-badge'>0,70 €</span>.\nQuanto poupas ao escolher o menu completo?",
                    dica: "Em separado custa 4,00 € (1,00 + 2,30 + 0,70). Subtrai 3,50 € a 4,00 €.",
                    correta: "0,50"
                },
                {
                    id: 419,
                    tipo: "dupla-opcao",
                    pergunta: "Antes de comprar um material escolar caro, a Sofia comparou os preços em três lojas diferentes e verificou se o dinheiro cabia no seu orçamento.\nA atitude da Sofia revela literacia financeira e consumo consciente?",
                    dica: "Comparar preços e verificar o orçamento antes de decidir evita gastos desnecessários.",
                    opcoes: [
                        "Sim, é uma atitude consciente e informada",
                        "Não, deveria ter comprado logo na primeira loja"
                    ],
                    correta: "Sim, é uma atitude consciente e informada"
                },
                {
                    id: 420,
                    tipo: "padrao",
                    pergunta: "Quando analisamos um anúncio publicitário que envolve dinheiro,\n qual deve ser sempre a nossa postura?",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Ler toda a informação (incluindo condições e letras pequenas) e fazer contas antes de decidir comprar",
                        "Acreditar sempre nas palavras «grátis» ou «promoção» sem verificar os preços",
                        "Comprar tudo o que aparece na televisão ou na internet",
                        "Escolher sempre o produto com a embalagem mais colorida"
                    ],
                    correta: "Ler toda a informação (incluindo condições e letras pequenas) e fazer contas antes de decidir comprar"
                }
            ]
        }
    ]
};