/* ==========================================
   SVGs GLOBAIS (ZERO EMOJIS)
   ========================================== */
const SVG_HOME = `<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" style="margin-right:4px; vertical-align:middle;">
<path d="M3 9.5L12 3l9 6.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z" fill="#fff" stroke="#d35400" stroke-width="2"/>
<rect x="10" y="12" width="4" height="10" fill="#e74c3c" stroke="#c0392b" stroke-width="2"/>
</svg> Menu`;

const SVG_STAR = `<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="#f1c40f" stroke="#f39c12" stroke-width="1" style="margin-right:5px; vertical-align:middle;">
<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
</svg>`;

const SVG_BULB = `<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:4px; vertical-align:middle;">
<path d="M9 18h6"></path><path d="M10 22h4"></path>
<path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5"></path>
</svg>`;

const SVG_AMPULHETA = `<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; vertical-align:middle;">
<path d="M5 22h14"></path><path d="M5 2h14"></path>
<path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path>
<path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path>
</svg>`;

const SVG_ERRO = `<svg viewBox="0 0 14 14" width="0.8em" height="0.8em" style="margin-right:5px; vertical-align:middle;">
<path d="M2 2 L12 12 M12 2 L2 12" stroke="var(--cor-pt,#ff4757)" stroke-width="3" stroke-linecap="round"/>
</svg>`;

const SVG_ESCUDO_ATIVO = `<svg viewBox="0 0 24 24" width="18" height="18" style="vertical-align:middle; flex-shrink:0;">
<path d="M12 2 L20 5.5 V11.5 C20 16.8 16.6 20.6 12 22 C7.4 20.6 4 16.8 4 11.5 V5.5 Z" fill="#FDE047" stroke="#78350F" stroke-width="2" stroke-linejoin="round"/>
<path d="M9 12 L11.2 14.2 L15.5 9.5" fill="none" stroke="#92400E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

/* ==========================================
   DEFINIÇÃO DOS 5 TEMAS DAS AE (4.º ANO)
   ========================================== */
const TEMAS_ROLETA = [
    {
        id: 'numeros',
        nome: 'Números e Operações',
        nomeCurto: 'Números',
        cor: '#2563EB',
        corClara: '#60A5FA',
        corEscura: '#1E3A8A'
    },
    {
        id: 'fracoes',
        nome: 'Frações e Decimais',
        nomeCurto: 'Frações',
        cor: '#7C3AED',
        corClara: '#A78BFA',
        corEscura: '#4C1D95'
    },
    {
        id: 'geometria',
        nome: 'Geometria e Medida',
        nomeCurto: 'Geometria',
        cor: '#059669',
        corClara: '#34D399',
        corEscura: '#064E3B'
    },
    {
        id: 'dados',
        nome: 'Dados e Probabilidades',
        nomeCurto: 'Dados',
        cor: '#EA580C',
        corClara: '#FB923C',
        corEscura: '#7C2D12'
    },
    {
        id: 'algebra',
        nome: 'Álgebra e Raciocínio',
        nomeCurto: 'Álgebra',
        cor: '#DB2777',
        corClara: '#F472B6',
        corEscura: '#831843'
    }
];

function criarSvgIconeTema(idTema) {
    switch (idTema) {
        case 'numeros':
            return `<g transform="translate(-14, -14)">
                <rect x="2" y="2" width="24" height="24" rx="6" fill="#FFFFFF" opacity="0.96"/>
                <text x="14" y="13" font-family="Roboto, sans-serif" font-size="10" font-weight="900" fill="#1E3A8A" text-anchor="middle">+ −</text>
                <text x="14" y="23" font-family="Roboto, sans-serif" font-size="10" font-weight="900" fill="#2563EB" text-anchor="middle">× ÷</text>
            </g>`;
        case 'fracoes':
            return `<g transform="translate(-14, -14)">
                <circle cx="14" cy="14" r="12" fill="#FFFFFF" opacity="0.96"/>
                <path d="M14 14 L14 2 A12 12 0 0 1 26 14 Z" fill="#7C3AED"/>
                <line x1="2" y1="14" x2="26" y2="14" stroke="#4C1D95" stroke-width="1.5"/>
                <line x1="14" y1="2" x2="14" y2="26" stroke="#4C1D95" stroke-width="1.5"/>
            </g>`;
        case 'geometria':
            return `<g transform="translate(-14, -14)">
                <polygon points="4,24 24,24 4,4" fill="#FFFFFF" opacity="0.96" stroke="#064E3B" stroke-width="1.8" stroke-linejoin="round"/>
                <polygon points="8,20 15,20 8,13" fill="#059669"/>
            </g>`;
        case 'dados':
            return `<g transform="translate(-14, -14)">
                <rect x="2" y="2" width="24" height="24" rx="5" fill="#FFFFFF" opacity="0.96"/>
                <rect x="5" y="14" width="4" height="8" rx="1" fill="#EA580C"/>
                <rect x="12" y="8" width="4" height="14" rx="1" fill="#F59E0B"/>
                <rect x="19" y="11" width="4" height="11" rx="1" fill="#10B981"/>
            </g>`;
        case 'algebra':
        default:
            return `<g transform="translate(-14, -14)">
                <circle cx="14" cy="14" r="12" fill="#FFFFFF" opacity="0.96"/>
                <path d="M9 17 L13 11 L17 15 L21 9" fill="none" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="21" cy="9" r="2.2" fill="#831843"/>
            </g>`;
    }
}

/* ==========================================
   LOCALSTORAGE E SISTEMA DE MESTRIA
   ========================================== */
const STORAGE_KEY_ACERTADAS = 'roleta_ae_4ano_acertadas_v1';
const STORAGE_KEY_ESTRELAS = 'roleta_ae_4ano_estrelas_v1';

function obterQuestoesAcertadas() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY_ACERTADAS);
        const lista = raw ? JSON.parse(raw) : [];
        return Array.isArray(lista) ? lista : [];
    } catch (e) {
        return [];
    }
}

function registarQuestaoAcertada(idQuestao) {
    if (idQuestao === undefined || idQuestao === null) return;
    try {
        const atuais = new Set(obterQuestoesAcertadas());
        atuais.add(idQuestao);
        localStorage.setItem(STORAGE_KEY_ACERTADAS, JSON.stringify([...atuais]));
    } catch (e) {
        console.warn("Não foi possível guardar no localStorage:", e);
    }
}

function obterEstrelasDouradas() {
    try {
        return parseInt(localStorage.getItem(STORAGE_KEY_ESTRELAS) || '0', 10) || 0;
    } catch (e) {
        return 0;
    }
}

function adicionarEstrelasDouradas(qtd) {
    try {
        const total = obterEstrelasDouradas() + qtd;
        localStorage.setItem(STORAGE_KEY_ESTRELAS, String(total));
    } catch (e) {
        console.warn("Não foi possível atualizar estrelas:", e);
    }
}

function obterTodasQuestoesBanco() {
    const todas = [];
    if (typeof BANCO_QUESTOES_AE !== 'undefined' && BANCO_QUESTOES_AE) {
        TEMAS_ROLETA.forEach(t => {
            const lista = BANCO_QUESTOES_AE[t.id];
            if (Array.isArray(lista)) {
                lista.forEach(q => {
                    todas.push({ ...q, temaId: t.id });
                });
            }
        });
    } else if (typeof CONFIG_JOGO !== 'undefined' && Array.isArray(CONFIG_JOGO.niveis)) {
        CONFIG_JOGO.niveis.forEach(n => {
            if (Array.isArray(n.perguntas)) {
                n.perguntas.forEach((q, idx) => {
                    const temaFallback = TEMAS_ROLETA[idx % TEMAS_ROLETA.length].id;
                    todas.push({ ...q, temaId: q.temaId || temaFallback });
                });
            }
        });
    }
    return todas;
}

function abrirModalInfo() {
    tocarSom('flip');
    const modal = document.getElementById('modal-info-overlay');
    if (modal) modal.style.display = 'flex';
}

function fecharModalInfo() {
    const modal = document.getElementById('modal-info-overlay');
    if (modal) modal.style.display = 'none';
}


function obterPatenteAtual(percentagem) {
    if (percentagem >= 100) {
        return {
            titulo: 'Lenda da Matemática',
            corBorda: '#F59E0B',
            svg: `<svg viewBox="0 0 28 24" width="24" height="20" aria-hidden="true">
                <path d="M3 18 L5 6 L10.5 11 L14 4 L17.5 11 L23 6 L25 18 Z" fill="#FACC15" stroke="#78350F" stroke-width="1.8" stroke-linejoin="round"/>
                <rect x="3" y="18" width="22" height="3.5" rx="1.5" fill="#F59E0B" stroke="#78350F" stroke-width="1.5"/>
            </svg>`
        };
    }
    if (percentagem >= 80) {
        return {
            titulo: 'Mestre da Matemática',
            corBorda: '#2563EB',
            svg: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M6 4 H18 V10 C18 13.5 15.5 16 12 16 C8.5 16 6 13.5 6 10 Z" fill="#60A5FA" stroke="#1E3A8A" stroke-width="2"/>
                <path d="M6 6 H3.5 C3.5 9.5 4.5 11 6 11 M18 6 H20.5 C20.5 9.5 19.5 11 18 11" fill="none" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round"/>
                <rect x="9" y="16" width="6" height="4" fill="#93C5FD" stroke="#1E3A8A" stroke-width="1.8"/>
                <rect x="7" y="20" width="10" height="2.5" rx="1" fill="#1E3A8A"/>
            </svg>`
        };
    }
    if (percentagem >= 45) {
        return {
            titulo: 'Ás da Matemática',
            corBorda: '#D97706',
            svg: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="12" cy="14" r="7" fill="#FACC15" stroke="#854D0E" stroke-width="2"/>
                <path d="M8 2 L10.5 8 H13.5 L16 2" fill="#EF4444" stroke="#7F1D1D" stroke-width="1.6" stroke-linejoin="round"/>
                <polygon points="12,10 13.1,12.5 15.8,12.8 13.8,14.6 14.3,17.2 12,15.8 9.7,17.2 10.2,14.6 8.2,12.8 10.9,12.5" fill="#FEF9C3"/>
            </svg>`
        };
    }
    if (percentagem >= 20) {
        return {
            titulo: 'Explorador Matemático',
            corBorda: '#64748B',
            svg: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="12" cy="14" r="7" fill="#E2E8F0" stroke="#334155" stroke-width="2"/>
                <path d="M8 2 L10.5 8 H13.5 L16 2" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.6" stroke-linejoin="round"/>
                <circle cx="12" cy="14" r="3" fill="#94A3B8"/>
            </svg>`
        };
    }
    return {
        titulo: 'Aprendiz Matemático',
        corBorda: '#B45309',
        svg: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="12" cy="14" r="7" fill="#FDBA74" stroke="#7C2D12" stroke-width="2"/>
            <path d="M8 2 L10.5 8 H13.5 L16 2" fill="#10B981" stroke="#064E3B" stroke-width="1.6" stroke-linejoin="round"/>
            <circle cx="12" cy="14" r="3" fill="#EA580C"/>
        </svg>`
    };
}

function renderizarPainelMestria() {
    const painel = document.getElementById('painel-mestria');
    if (!painel) return;

    const todas = obterTodasQuestoesBanco();
    const acertadasSet = new Set(obterQuestoesAcertadas());
    const totalQuestoes = todas.length;
    const totalDominadas = todas.filter(q => acertadasSet.has(q.id)).length;
    const percentagem = totalQuestoes > 0 ? Math.round((totalDominadas / totalQuestoes) * 100) : 0;
    const estrelas = obterEstrelasDouradas();
    const patente = obterPatenteAtual(percentagem);

    let miniCardsHTML = '';
    TEMAS_ROLETA.forEach(tema => {
        const doTema = todas.filter(q => q.temaId === tema.id);
        const totTema = doTema.length;
        const domTema = doTema.filter(q => acertadasSet.has(q.id)).length;
        const pctTema = totTema > 0 ? Math.round((domTema / totTema) * 100) : 0;

        miniCardsHTML += `
            <div class="tema-mini-card" style="border-color: ${tema.corClara};">
                <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
                    <circle cx="14" cy="14" r="13" fill="${tema.cor}"/>
                    <g transform="translate(14, 14) scale(0.75)">
                        ${criarSvgIconeTema(tema.id)}
                    </g>
                </svg>
                <span class="tema-mini-nome">${tema.nomeCurto}</span>
                <span class="tema-mini-contagem" style="color: ${tema.corEscura};">${domTema}/${totTema}</span>
                <div class="tema-mini-bar">
                    <div class="tema-mini-bar-fill" style="width: ${pctTema}%; background: ${tema.cor};"></div>
                </div>
            </div>
        `;
    });

    painel.innerHTML = `
        <div class="mestria-topo">
            <div class="patente-badge" style="border-color: ${patente.corBorda};">
                ${patente.svg}
                <span>Nível: ${patente.titulo}</span>
            </div>
            <div class="estrelas-douradas-pill">
                ${SVG_STAR}
                <span>${estrelas} Estrelas Douradas</span>
            </div>
        </div>

        <div class="progresso-global-box">
            <div class="progresso-global-labels">
                <span>Progresso Geral das Aprendizagens</span>
                <span>${totalDominadas} / ${totalQuestoes} (${percentagem}%)</span>
            </div>
            <div class="progresso-global-track">
                <div class="progresso-global-fill" style="width: ${percentagem}%;"></div>
            </div>
        </div>

        <div class="temas-mini-grid">
            ${miniCardsHTML}
        </div>
    `;
}

let timerConfirmacaoReset = null;
function solicitarResetProgresso() {
    const btn = document.getElementById('btn-reset-progresso');
    const txt = document.getElementById('txt-reset-progresso');
    if (!btn || !txt) return;

    if (!btn.classList.contains('confirmar-reset')) {
        btn.classList.add('confirmar-reset');
        txt.textContent = 'Clica novamente para confirmar e apagar tudo';
        clearTimeout(timerConfirmacaoReset);
        timerConfirmacaoReset = setTimeout(() => {
            btn.classList.remove('confirmar-reset');
            txt.textContent = 'Reiniciar progresso guardado';
        }, 4000);
    } else {
        clearTimeout(timerConfirmacaoReset);
        localStorage.removeItem(STORAGE_KEY_ACERTADAS);
        localStorage.removeItem(STORAGE_KEY_ESTRELAS);
        btn.classList.remove('confirmar-reset');
        txt.textContent = 'Reiniciar progresso guardado';
        renderizarPainelMestria();
        gerarMenuInicial();
        tocarSom('flip');
        showToast('Progresso reiniciado com sucesso!');
    }
}

/* ==========================================
   ESTADO GLOBAL DO JOGO E ROLETA
   ========================================== */
let erradas = 0;
let desafioAtual = 0;
let totalDesafiosNivel = 10;
let rondasParaDica = 0;
let rondasSorteadas = [];
let rondasDouradasSet = new Set();
let escudoDouradoAtivo = false;
let estrelasGanhasNaSessao = 0;

let roletaAGirar = false;
let roletaProntaParaGirar = false;
let anguloAtualRoleta = 0;

let timerImpaciencia = null;
let vozAtual = null;
let caminhoVozAtual = "";

/* Estado específico da dinâmica ORDENAR */
let ordemEsperadaOrdenar = [];
let passoAtualOrdenar = 0;

function getCooldownDica() {
    if (typeof CONFIG_JOGO !== 'undefined' && typeof CONFIG_JOGO.cooldownDica === 'number') {
        return CONFIG_JOGO.cooldownDica;
    }
    return 3;
}

/* ==========================================
   ARRANQUE E CONFIGURAÇÃO VISUAL
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
    const ano = document.getElementById('ano-atual');
    if (ano) ano.textContent = new Date().getFullYear();

    injetarEstilosOrdenar();
    aplicarTemaVisual();
    renderizarPainelMestria();
    gerarMenuInicial();

    const btnHome = document.getElementById('btn-home-svg');
    const badgeRonda = document.getElementById('badge-ronda-svg');
    const btnDica = document.getElementById('btn-dica');
    const iconeErro = document.getElementById('icone-erro-svg');

    if (btnHome) btnHome.innerHTML = SVG_HOME;
    if (badgeRonda) badgeRonda.innerHTML = SVG_STAR;
    if (btnDica) btnDica.innerHTML = SVG_BULB + ' Dica';
    if (iconeErro) iconeErro.innerHTML = SVG_ERRO;
});

function injetarEstilosOrdenar() {
    if (document.getElementById('estilos-dinamica-ordenar')) return;
    const style = document.createElement('style');
    style.id = 'estilos-dinamica-ordenar';
    style.textContent = `
        .ordenar-wrapper {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 14px;
            width: 100%;
            max-width: 840px;
            margin: 0 auto;
        }
        .ordenar-slots-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            width: 100%;
        }
        .ordenar-slot {
            position: relative;
            min-height: 92px;
            background: #f8fafc;
            border: 3px dashed #cbd5e1;
            border-radius: 16px;
            padding: 14px 10px 10px 10px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 6px;
            transition: all 0.25s ease;
        }
        .ordenar-slot.slot-ativo {
            background: #fffde7;
            border-color: var(--cor-btn-amarelo);
            box-shadow: 0 0 0 3px rgba(251, 197, 49, 0.25);
        }
        .ordenar-slot.slot-preenchido {
            background: #f0fdf4;
            border: 3px solid var(--cor-sucesso);
            box-shadow: 0 4px 10px rgba(46, 213, 115, 0.18);
            animation: popLacuna 0.3s ease;
        }
        .ordenar-slot.sucesso-vibrante {
            background-color: var(--cor-sucesso) !important;
            border-color: var(--cor-sucesso-dark) !important;
            color: #ffffff !important;
        }
        .ordenar-slot.sucesso-vibrante .ordenar-slot-texto {
            color: #ffffff !important;
        }
        .ordenar-numero-badge {
            position: absolute;
            top: -12px;
            left: 12px;
            background: var(--azul-escuro);
            color: #ffffff;
            font-size: 0.8rem;
            font-weight: 900;
            padding: 2px 10px;
            border-radius: 12px;
            border: 2px solid #ffffff;
            box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        }
        .ordenar-slot.slot-ativo .ordenar-numero-badge {
            background: var(--cor-btn-amarelo-sombra);
        }
        .ordenar-slot.slot-preenchido .ordenar-numero-badge {
            background: var(--cor-sucesso-dark);
        }
        .ordenar-slot-placeholder {
            font-size: 0.85rem;
            font-weight: 700;
            color: #94a3b8;
        }
        .ordenar-slot.slot-ativo .ordenar-slot-placeholder {
            color: #b45309;
        }
        .ordenar-slot img {
            width: 100%;
            max-height: clamp(58px, 10vh, 85px);
            aspect-ratio: 16 / 9;
            object-fit: cover;
            border-radius: 8px;
        }
        .ordenar-slot-texto {
            font-size: 0.85rem;
            font-weight: 800;
            color: var(--azul-escuro);
            line-height: 1.2;
        }
        .ordenar-opcoes-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            width: 100%;
        }
        .btn-opcao-ordenar {
            position: relative;
            background: #ffffff;
            border: 3px solid #e0e0e0;
            border-radius: 14px;
            padding: 6px 6px 10px 6px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 6px;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
            transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, opacity 0.25s ease;
            width: 100%;
        }
        .btn-opcao-ordenar img {
            width: 100%;
            max-height: clamp(72px, 13vh, 110px);
            aspect-ratio: 16 / 9;
            object-fit: cover;
            border-radius: 10px;
            display: block;
        }
        .btn-opcao-ordenar.ratio-4-3 img {
            aspect-ratio: 4 / 3;
        }
        .ordenar-card-texto {
            font-size: 0.85rem;
            font-weight: 800;
            color: var(--azul-escuro);
            line-height: 1.2;
            padding: 0 4px;
        }
        @media (hover: hover) {
            .btn-opcao-ordenar:hover:not(.btn-disabled) {
                transform: translateY(-3px) scale(1.02);
                border-color: var(--cor-tema-dark);
                box-shadow: 0 8px 18px rgba(0, 0, 0, 0.1);
            }
        }
        .btn-opcao-ordenar.erro-vibrante {
            animation: shakeError 0.4s ease;
            border-color: var(--cor-erro) !important;
            background-color: #ffefef !important;
        }
        .btn-opcao-ordenar.dica-highlight-ativa {
            border-color: var(--cor-sucesso) !important;
            z-index: 5;
            animation: pulsoDicaHighlight 1.3s infinite ease-in-out;
        }
        @media (max-width: 600px) and (orientation: portrait) {
            .ordenar-slots-container,
            .ordenar-opcoes-grid {
                grid-template-columns: 1fr;
                max-width: 290px;
                margin: 0 auto;
            }
            .btn-opcao-ordenar img {
                max-height: none;
            }
        }
    `;
    document.head.appendChild(style);
}

function aplicarTemaVisual() {
    if (typeof CONFIG_JOGO === 'undefined') return;
    const subtitulo = document.getElementById('subtitulo-header');
    if (subtitulo && CONFIG_JOGO.subtituloMenu) {
        subtitulo.textContent = CONFIG_JOGO.subtituloMenu;
    }
}

function gerarMenuInicial() {
    const grid = document.querySelector('.grid-niveis');
    if (!grid) return;

    const todas = obterTodasQuestoesBanco();
    const acertadasSet = new Set(obterQuestoesAcertadas());
    const porConquistar = todas.filter(q => !acertadasSet.has(q.id)).length;
    const rondasPorPartida = (typeof CONFIG_JOGO !== 'undefined' && CONFIG_JOGO.rondasPorPartida) ? CONFIG_JOGO.rondasPorPartida : 10;

    const subtituloBtn = porConquistar > 0
        ? `Desafio de ${rondasPorPartida} rondas (${porConquistar} questões por responder)`
        : `Caderneta completa! Modo Revisão Livre (${rondasPorPartida} rondas)`;

    const svgIconeBotao = `
        <svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true" class="icon-btn-nivel">
            <circle cx="32" cy="32" r="28" fill="#1E293B" stroke="#FDE047" stroke-width="3"/>
            <path d="M32 32 L32 6 A26 26 0 0 1 56.7 24 Z" fill="#3B82F6"/>
            <path d="M32 32 L56.7 24 A26 26 0 0 1 47.3 53 Z" fill="#8B5CF6"/>
            <path d="M32 32 L47.3 53 A26 26 0 0 1 16.7 53 Z" fill="#10B981"/>
            <path d="M32 32 L16.7 53 A26 26 0 0 1 7.3 24 Z" fill="#F97316"/>
            <path d="M32 32 L7.3 24 A26 26 0 0 1 32 6 Z" fill="#EC4899"/>
            <circle cx="32" cy="32" r="9" fill="#FACC15" stroke="#78350F" stroke-width="2.5"/>
            <polygon points="32,2 27,11 37,11" fill="#FDE047" stroke="#78350F" stroke-width="1.5"/>
        </svg>
    `;

    grid.innerHTML = `
        <button class="btn-nivel-novo btn-jogar-roleta-principal" onclick="iniciarJogo()">
            ${svgIconeBotao}
            <div class="btn-nivel-text-container">
                <span class="btn-nivel-titulo">GIRAR ROLETA E JOGAR</span>
                <span class="btn-nivel-subtitulo">${subtituloBtn}</span>
            </div>
        </button>
    `;
}

/* ==========================================
   NAVEGAÇÃO, MODAIS E FULLSCREEN
   ========================================== */
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (sidebar) sidebar.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');
}

function mostrarEcra(id) {
    document.querySelectorAll('.ecra').forEach(e => e.style.display = 'none');
    const alvo = document.getElementById(id);
    if (alvo) alvo.style.display = 'flex';
}

function showToast(msg, isError = false) {
    const toast = document.getElementById('toast-msg');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.borderColor = isError ? "var(--cor-erro)" : "#fbc531";
    toast.style.color = isError ? "var(--cor-erro)" : "#b18500";
    toast.style.backgroundColor = isError ? "#ffefef" : "#fff9c4";
    toast.classList.add('active');
    setTimeout(() => toast.classList.remove('active'), 3000);
}

function abrirImagemModal(src) {
    const modal = document.getElementById('modal-imagem');
    const imgModal = document.getElementById('img-modal-expandida');
    if (modal && imgModal) {
        imgModal.src = src;
        modal.classList.add('active');
    }
}

function fecharImagemModal() {
    const modal = document.getElementById('modal-imagem');
    if (modal) modal.classList.remove('active');
}

function toggleFullscreen() {
    const elem = document.getElementById('cartao-jogo');
    if (!elem) return;

    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (elem.requestFullscreen) elem.requestFullscreen();
        else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
    } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
}

function atualizarIconesFullscreen() {
    const emFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    const iconEnter = document.getElementById('icon-fs-enter');
    const iconExit = document.getElementById('icon-fs-exit');
    if (iconEnter) iconEnter.style.display = emFullscreen ? 'none' : 'block';
    if (iconExit) iconExit.style.display = emFullscreen ? 'block' : 'none';
}

document.addEventListener('fullscreenchange', atualizarIconesFullscreen);
document.addEventListener('webkitfullscreenchange', atualizarIconesFullscreen);

/* ==========================================
   SORTEIO EQUILIBRADO E INÍCIO DE PARTIDA
   ========================================== */
function baralharArray(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function selecionarBaralhoSessao(qtdRondas) {
    const todas = obterTodasQuestoesBanco();
    if (todas.length === 0) return [];

    const acertadasSet = new Set(obterQuestoesAcertadas());
    const naoAcertadas = todas.filter(q => !acertadasSet.has(q.id));

    // Se ainda houver questões não dominadas, dá prioridade absoluta a elas
    const poolPrincipal = naoAcertadas.length > 0 ? naoAcertadas : todas;

    // Agrupa por tema para tentar equilibrar (ex: 2 de cada um dos 5 temas)
    const porTema = {};
    TEMAS_ROLETA.forEach(t => {
        porTema[t.id] = baralharArray(poolPrincipal.filter(q => q.temaId === t.id));
    });

    const selecionadas = [];
    const idsUsados = new Set();
    let idxTema = Math.floor(Math.random() * TEMAS_ROLETA.length);
    let tentativasSemSucesso = 0;

    while (selecionadas.length < qtdRondas && tentativasSemSucesso < TEMAS_ROLETA.length) {
        const temaAtual = TEMAS_ROLETA[idxTema % TEMAS_ROLETA.length];
        if (porTema[temaAtual.id].length > 0) {
            const q = porTema[temaAtual.id].pop();
            selecionadas.push(q);
            idsUsados.add(q.id);
            tentativasSemSucesso = 0;
        } else {
            tentativasSemSucesso++;
        }
        idxTema++;
    }

    // Se o pool de não-acertadas tinha menos que qtdRondas, completa com outras do banco geral
    if (selecionadas.length < qtdRondas) {
        const complemento = baralharArray(todas.filter(q => !idsUsados.has(q.id)))
            .slice(0, qtdRondas - selecionadas.length);
        selecionadas.push(...complemento);
    }

    return baralharArray(selecionadas);
}

function iniciarJogo() {
    const todas = obterTodasQuestoesBanco();
    if (todas.length === 0) {
        showToast('Base de dados de questões ainda não carregada.', true);
        return;
    }

    erradas = 0;
    desafioAtual = 0;
    rondasParaDica = 0;
    estrelasGanhasNaSessao = 0;

    const rondasConfig = (typeof CONFIG_JOGO !== 'undefined' && CONFIG_JOGO.rondasPorPartida) ? CONFIG_JOGO.rondasPorPartida : 10;
    totalDesafiosNivel = Math.min(rondasConfig, todas.length);
    rondasSorteadas = selecionarBaralhoSessao(totalDesafiosNivel);

    // Sorteia 2 rondas para serem Rondas Douradas (preferencialmente entre a ronda 3 e a última)
    rondasDouradasSet = new Set();
    if (totalDesafiosNivel >= 5) {
        const candidatas = [];
        for (let i = 2; i < totalDesafiosNivel; i++) candidatas.push(i);
        baralharArray(candidatas).slice(0, 2).forEach(idx => rondasDouradasSet.add(idx));
    }

    const subtitulo = document.getElementById('subtitulo-header');
    if (subtitulo) {
        subtitulo.textContent = 'Revisão Global das Aprendizagens';
    }

    limparConfetis();
    atualizarPlacar();
    atualizarBotaoDica();
    mostrarEcra('ecra-jogo');
    prepararRoletaParaRonda();
}

/* ==========================================
   MECÂNICA VISUAL E FÍSICA DA ROLETA
   ========================================== */
function renderizarSvgRoleta(eRondaDourada = false) {
    const container = document.getElementById('roleta-roda-container');
    if (!container) return;

    const cx = 210, cy = 210, rExterior = 198, rFatia = 180;
    const total = TEMAS_ROLETA.length;
    const anguloFatia = 360 / total;

    let defs = `<defs>
        <radialGradient id="grad-aro-roleta" cx="50%" cy="50%" r="50%">
            <stop offset="85%" stop-color="${eRondaDourada ? '#F59E0B' : '#1E293B'}"/>
            <stop offset="95%" stop-color="${eRondaDourada ? '#FEF08A' : '#475569'}"/>
            <stop offset="100%" stop-color="${eRondaDourada ? '#B45309' : '#0F172A'}"/>
        </radialGradient>`;

    TEMAS_ROLETA.forEach(t => {
        defs += `
        <radialGradient id="grad-fatia-${t.id}" cx="50%" cy="50%" r="55%">
            <stop offset="20%" stop-color="${t.corClara}"/>
            <stop offset="100%" stop-color="${t.cor}"/>
        </radialGradient>`;
    });
    defs += `</defs>`;

    let fatiasSVG = '';
    let pinosSVG = '';

    TEMAS_ROLETA.forEach((tema, i) => {
        const angInicio = -90 - (anguloFatia / 2) + (i * anguloFatia);
        const angFim = angInicio + anguloFatia;
        const angMeio = angInicio + (anguloFatia / 2);

        const rad1 = (angInicio * Math.PI) / 180;
        const rad2 = (angFim * Math.PI) / 180;
        const radMeio = (angMeio * Math.PI) / 180;

        const x1 = cx + rFatia * Math.cos(rad1);
        const y1 = cy + rFatia * Math.sin(rad1);
        const x2 = cx + rFatia * Math.cos(rad2);
        const y2 = cy + rFatia * Math.sin(rad2);

        const dFatia = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rFatia} ${rFatia} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;

        // Texto maior na parte exterior (mais larga) da fatia (76% do raio)
        const rTexto = rFatia * 0.76;
        const tx = cx + rTexto * Math.cos(radMeio);
        const ty = cy + rTexto * Math.sin(radMeio);
        const rotTexto = angMeio + 90;

        // Ícone maior no interior da fatia (46% do raio, com escala 1.38)
        const rIcone = rFatia * 0.46;
        const ix = cx + rIcone * Math.cos(radMeio);
        const iy = cy + rIcone * Math.sin(radMeio);

        fatiasSVG += `
            <path d="${dFatia}" fill="url(#grad-fatia-${tema.id})" stroke="#FFFFFF" stroke-width="3.5"/>
            <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}"
                  transform="rotate(${rotTexto.toFixed(1)}, ${tx.toFixed(1)}, ${ty.toFixed(1)})"
                  font-family="Roboto, sans-serif" font-size="20" font-weight="900"
                  fill="#FFFFFF" stroke="${tema.corEscura}" stroke-width="3" paint-order="stroke"
                  text-anchor="middle" dominant-baseline="middle" letter-spacing="0.4">
                ${tema.nomeCurto}
            </text>
            <g transform="translate(${ix.toFixed(1)}, ${iy.toFixed(1)}) rotate(${rotTexto.toFixed(1)}) scale(1.38)">
                ${criarSvgIconeTema(tema.id)}
            </g>
        `;

        const px = cx + (rFatia - 4) * Math.cos(rad1);
        const py = cy + (rFatia - 4) * Math.sin(rad1);
        pinosSVG += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#F8FAFC" stroke="#334155" stroke-width="1.5"/>`;
    });

    let lampadasSVG = '';
    const numLampadas = 15;
    for (let k = 0; k < numLampadas; k++) {
        const angL = (k * (360 / numLampadas) * Math.PI) / 180;
        const lx = cx + 189 * Math.cos(angL);
        const ly = cy + 189 * Math.sin(angL);
        const classeLamp = k % 2 === 0 ? 'lampada-par' : 'lampada-impar';
        lampadasSVG += `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4" class="${classeLamp}" fill="#FEF08A" stroke="#78350F" stroke-width="1"/>`;
    }

    container.innerHTML = `
        <svg id="svg-roleta-giratoria" viewBox="0 0 420 420" style="transform: rotate(${anguloAtualRoleta}deg);">
            ${defs}
            <circle cx="${cx}" cy="${cy}" r="${rExterior}" fill="url(#grad-aro-roleta)" stroke="#0F172A" stroke-width="3"/>
            ${lampadasSVG}
            ${fatiasSVG}
            ${pinosSVG}
        </svg>
    `;
}

function prepararRoletaParaRonda() {
    pararVoz();
    pararTimerImpaciencia();
    mostrarMascote(false);

    const ronda = rondasSorteadas[desafioAtual];
    if (!ronda) return;

    const eDourada = rondasDouradasSet.has(desafioAtual);
    escudoDouradoAtivo = eDourada;
    roletaAGirar = false;
    roletaProntaParaGirar = true;

    const overlay = document.getElementById('overlay-roleta');
    const bannerDourado = document.getElementById('banner-ronda-dourada');
    const btnGirar = document.getElementById('btn-girar-roleta');
    const resBanner = document.getElementById('roleta-resultado-banner');

    if (overlay) {
        overlay.classList.remove('a-girar');
        overlay.style.display = 'flex';
    }
    if (bannerDourado) {
        bannerDourado.style.display = eDourada ? 'inline-flex' : 'none';
    }
    if (btnGirar) {
        btnGirar.disabled = false;
        btnGirar.textContent = 'GIRAR';
    }
    if (resBanner) {
        resBanner.classList.remove('revelado');
        resBanner.style.background = '#ffffff';
        resBanner.style.borderColor = eDourada ? '#F59E0B' : 'var(--azul-vibrante)';
        resBanner.style.color = 'var(--azul-escuro)';
        resBanner.innerHTML = `
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="flex-shrink:0;">
                <circle cx="12" cy="12" r="9" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
                <path d="M12 7 A5 5 0 1 1 7.5 14" fill="none" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="7.5,11 4.5,14.5 9.5,15" fill="#1D4ED8"/>
            </svg>
            <span>Toca na roleta para sortear o tema!</span>
        `;
    }

    renderizarSvgRoleta(eDourada);
    atualizarPlacar();
	atualizarBotaoDica();
}

function girarRoleta() {
    if (!roletaProntaParaGirar || roletaAGirar) return;

    const ronda = rondasSorteadas[desafioAtual];
    if (!ronda) return;

    roletaAGirar = true;
    roletaProntaParaGirar = false;

    const overlay = document.getElementById('overlay-roleta');
    const btnGirar = document.getElementById('btn-girar-roleta');
    const svgRoda = document.getElementById('svg-roleta-giratoria');
    const ponteiro = document.getElementById('roleta-ponteiro');
    const resBanner = document.getElementById('roleta-resultado-banner');

    if (overlay) overlay.classList.add('a-girar');
    if (btnGirar) btnGirar.disabled = true;

    const idxTemaAlvo = Math.max(0, TEMAS_ROLETA.findIndex(t => t.id === ronda.temaId));
    const temaObj = TEMAS_ROLETA[idxTemaAlvo];

    // Cada fatia tem 72°. A fatia i está centrada no topo quando o ângulo mod 360 == (360 - i * 72) % 360
    const anguloAlvoNormalizado = (360 - (idxTemaAlvo * 72)) % 360;
    // Pequeno desvio aleatório dentro da fatia (-20° a +20°) para parecer natural sem nunca tocar na borda
    const desvioNatural = Math.floor(Math.random() * 41) - 20;
    const anguloFinalDesejado = (anguloAlvoNormalizado + desvioNatural + 360) % 360;

    const atualMod = ((anguloAtualRoleta % 360) + 360) % 360;
    let delta = anguloFinalDesejado - atualMod;
    if (delta < 0) delta += 360;

    const voltasCompletas = 5 * 360;
    const novoAnguloTotal = anguloAtualRoleta + voltasCompletas + delta;
    const duracaoMs = 2600;

    // Animação suave via Web Animations / CSS transition + ticks sonoros sincronizados
    if (svgRoda) {
        svgRoda.style.transition = `transform ${duracaoMs}ms cubic-bezier(0.15, 0.85, 0.25, 1)`;
        // Força reflow para garantir arranque da transição
        void svgRoda.offsetWidth;
        svgRoda.style.transform = `rotate(${novoAnguloTotal}deg)`;
    }

    // Emite ticks sonoros e anima o ponteiro enquanto desacelera
    const temposTicks = [80, 180, 290, 410, 540, 680, 840, 1020, 1220, 1450, 1720, 2040, 2380];
    temposTicks.forEach(ms => {
        setTimeout(() => {
            if (!roletaAGirar) return;
            tocarSom('tick');
            if (ponteiro) {
                ponteiro.classList.remove('tick');
                void ponteiro.offsetWidth;
                ponteiro.classList.add('tick');
            }
        }, ms);
    });

    setTimeout(() => {
        anguloAtualRoleta = novoAnguloTotal;
        roletaAGirar = false;
        if (overlay) overlay.classList.remove('a-girar');

        tocarSom('acerto');

        if (resBanner && temaObj) {
            resBanner.classList.add('revelado');
            resBanner.style.background = temaObj.cor;
            resBanner.style.borderColor = '#FFFFFF';
            resBanner.style.color = '#FFFFFF';
			resBanner.innerHTML = `
                <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" style="flex-shrink:0;">
                    <g transform="translate(14, 14) scale(0.95)">
                        ${criarSvgIconeTema(temaObj.id)}
                    </g>
                </svg>
                <span>${temaObj.nome.toUpperCase()}</span>
            `;
        }

        // Aguarda 2s para o aluno ler o tema sorteado e abre a questão
        setTimeout(() => {
            if (overlay) overlay.style.display = 'none';
            carregarRonda();
        }, 2000);

    }, duracaoMs + 60);
}

/* ==========================================
   CARREGAMENTO E RENDERIZAÇÃO DA PERGUNTA
   ========================================== */
function carregarRonda() {
    pararVoz();
    resetTimerImpaciencia();

    const ronda = rondasSorteadas[desafioAtual];
    const gameArea = document.getElementById('game-area');
    if (!ronda || !gameArea) return;

    const temaObj = TEMAS_ROLETA.find(t => t.id === ronda.temaId) || TEMAS_ROLETA[0];
    const eDourada = rondasDouradasSet.has(desafioAtual);

    let html = '';

    // Distintivo (Badge) do Tema Sorteado no topo da pergunta
    const textoEscudo = (eDourada && escudoDouradoAtivo) ? ` • Escudo Ativo` : '';
    const iconeEscudoHTML = (eDourada && escudoDouradoAtivo) ? SVG_ESCUDO_ATIVO : '';

    html += `
        <div class="badge-tema-ronda${eDourada ? ' dourada' : ''}" style="background: ${temaObj.cor};">
            <svg viewBox="0 0 28 28" width="20" height="20" aria-hidden="true" style="flex-shrink:0;">
                <g transform="translate(14, 14) scale(0.9)">
                    ${criarSvgIconeTema(temaObj.id)}
                </g>
            </svg>
            <span>${temaObj.nome}${textoEscudo}</span>
            ${iconeEscudoHTML}
        </div>
    `;

    // Botão de Áudio + Texto da Pergunta
    const btnAudioHTML = ronda.audio ? `
        <button type="button" class="btn-ouvir-pergunta" onclick="tocarVoz('${ronda.audio}')" title="Ouvir Pergunta">
            <img src="../../../SVG/audio.svg" alt="Ouvir" class="icon-audio">
        </button>` : '';

    const textoPerguntaFormatado = (ronda.tipo === 'texto' || ronda.tipo === 'lacuna')
        ? ronda.pergunta.replace(/_{3,}/g, '<span class="lacuna-slot" id="lacuna-slot">________</span>')
        : ronda.pergunta;

    html += `
        <div class="pergunta-container">
            ${btnAudioHTML}
            <div class="pergunta-texto">${textoPerguntaFormatado}</div>
        </div>
    `;

    // Imagem Central da Pergunta
    if (ronda.imagemPergunta) {
        const classeFramePergunta = ronda.proporcaoPergunta === '4:3' ? ' ratio-4-3' : '';
        const autoDetectPergunta = ronda.proporcaoPergunta === 'auto' ? ` onload="ajustarProporcaoPergunta(this)"` : '';

        html += `
            <div class="img-pergunta-frame${classeFramePergunta}">
                <img src="${ronda.imagemPergunta}" alt="Ilustração"${autoDetectPergunta} onclick="abrirImagemModal(this.src)" onerror="this.onerror=null; this.src='img/brincar_aprender.jpg';">
            </div>
        `;
    }

    // Renderização consoante o tipo de pergunta
    switch (ronda.tipo) {
        case 'input': {
            const unidade = ronda.unidade ? `<span class="input-unidade">${ronda.unidade}</span>` : '';
            const placeholder = ronda.placeholder || '0';

            html += `
                <div class="input-resposta-wrapper" id="input-resposta-wrapper">
                    <div class="input-campo-grupo">
                        <input type="text"
                               id="input-resposta-aluno"
                               class="input-resposta-campo"
                               inputmode="decimal"
                               autocomplete="off"
                               placeholder="${placeholder}"
                               onkeydown="if(event.key === 'Enter') verificarRespostaInput()">
                        ${unidade}
                    </div>
                    <button type="button" class="btn-confirmar-input" id="btn-confirmar-input" onclick="verificarRespostaInput()">
                        Confirmar
                    </button>
                </div>
            `;
            setTimeout(() => {
                const campo = document.getElementById('input-resposta-aluno');
                if (campo) campo.focus();
            }, 80);
            break;
        }

        case 'ordenar': {
            passoAtualOrdenar = 0;
            ordemEsperadaOrdenar = ronda.correta
                ? ronda.correta.split('|').map(s => s.trim())
                : ronda.itens.map(i => i.texto.trim());

            let itensBaralhados = baralharArray(ronda.itens);
            if (itensBaralhados.length > 1 && itensBaralhados.every((it, idx) => it.texto.trim() === ordemEsperadaOrdenar[idx])) {
                itensBaralhados.reverse();
            }

            const classeRatioCard = ronda.proporcao === '4:3' ? ' ratio-4-3' : '';

            html += `<div class="ordenar-wrapper">`;
            html += `<div class="ordenar-slots-container">`;
            ordemEsperadaOrdenar.forEach((_, idx) => {
                const classeAtivo = idx === 0 ? ' slot-ativo' : '';
                html += `
                    <div class="ordenar-slot${classeAtivo}" data-slot="${idx}">
                        <span class="ordenar-numero-badge">${idx + 1}.º</span>
                        <span class="ordenar-slot-placeholder">Toca no ${idx + 1}.º passo</span>
                    </div>
                `;
            });
            html += `</div>`;

            html += `<div class="ordenar-opcoes-grid">`;
            itensBaralhados.forEach(item => {
                const valorSeguro = item.texto.replace(/"/g, '&quot;');
                const imgSegura = item.img ? item.img.replace(/"/g, '&quot;') : '';
                const imgHTML = item.img
                    ? `<img src="${item.img}" alt="${valorSeguro}" onerror="this.src='img/brincar_aprender.jpg';">`
                    : '';

                html += `
                    <button type="button" class="btn-opcao-ordenar${classeRatioCard}" data-valor="${valorSeguro}" data-img="${imgSegura}" onclick="selecionarItemOrdenar(this)">
                        ${imgHTML}
                        <span class="ordenar-card-texto">${item.texto}</span>
                    </button>
                `;
            });
            html += `</div></div>`;
            break;
        }

        case 'opcoes-imagem':
        case 'situacao': {
            const classeRatioOpcoes = ronda.proporcao === '4:3' ? ' ratio-4-3' : '';
            html += `<div class="opcoes-grid-imagens${classeRatioOpcoes}">`;
            const opcoesGeradas = prepararOpcoesPergunta(ronda);
            const mostrarLegenda = ronda.mostrarLegenda !== false;

            opcoesGeradas.forEach(item => {
                const textoLegenda = item.valor || item.alt;
                const eCorreta = textoLegenda.trim().toLowerCase() === ronda.correta.trim().toLowerCase();
                const fnClique = eCorreta ? "simularAcerto(this)" : "simularErro(this)";
                const classeExtra = mostrarLegenda ? "" : " sem-legenda";
                const htmlLegenda = mostrarLegenda ? `<span class="pilula-legenda">${textoLegenda}</span>` : "";
                const valorSeguro = textoLegenda.replace(/"/g, '&quot;');
                const autoDetectOpcao = ronda.proporcao === 'auto' ? ` onload="ajustarProporcaoImagem(this)"` : '';

                html += `
                    <button type="button" class="btn-opcao-imagem${classeExtra}" data-valor="${valorSeguro}" onclick="${fnClique}">
                        <img src="${item.img}" alt="${item.alt}"${autoDetectOpcao} onerror="this.src='img/brincar_aprender.jpg';">
                        ${htmlLegenda}
                    </button>
                `;
            });
            html += `</div>`;
            break;
        }

        case 'dupla-opcao':
        case 'cidadania': {
            html += `<div class="opcoes-certo-errado">`;

            const palavrasNegativas = [
                "não tem razão", "errado", "errada", "incorreto", "incorreta",
                "inseguro", "insegura", "desvantagem", "não", "mentira",
                "falso", "falsa", "desadequado", "desadequada", "despesa",
                "menor", "diferentes", "diferente", "impossível"
            ];
            const palavrasPositivas = [
                "tem razão", "certo", "certa", "correto", "correta",
                "seguro", "segura", "vantagem", "sim", "verdade",
                "verdadeiro", "verdadeira", "adequado", "adequada",
                "saudável", "receita", "maior", "iguais", "igual"
            ];

            ronda.opcoes.forEach(opcao => {
                const texto = (typeof opcao === 'object') ? opcao.texto : opcao;
                const fnClique = (texto.trim().toLowerCase() === ronda.correta.trim().toLowerCase()) ? "simularAcerto(this)" : "simularErro(this)";

                const textoLower = texto.toLowerCase();
                const temNegativa = palavrasNegativas.some(n => textoLower.includes(n));
                const temPositiva = !temNegativa && palavrasPositivas.some(p => textoLower.includes(p));

                const classeEstilo = temPositiva ? "btn-certo" : "btn-errado";
                const caminhoSVG = temPositiva ? "../../../SVG/thumbs_up.svg" : "../../../SVG/thumbs_down.svg";

                html += `
                    <button class="btn-opcao ${classeEstilo}" onclick="${fnClique}">
                        <span>${texto}</span>
                        <img src="${caminhoSVG}" alt="" class="icon-resposta-svg">
                    </button>
                `;
            });
            html += `</div>`;
            break;
        }

        case 'texto':
        case 'lacuna': {
            const paletaCores = ['cor-azul', 'cor-amarelo', 'cor-roxo', 'cor-rosa'];
            const coresSorteadas = baralharArray(paletaCores);
            const opcoesLacuna = ronda.ordemFixa ? [...ronda.opcoes] : baralharArray(ronda.opcoes);

            html += `<div class="opcoes-container opcoes-lacuna" id="opcoes-container">`;
            opcoesLacuna.forEach((opcao, index) => {
                const eCorreta = opcao.trim().toLowerCase() === ronda.correta.trim().toLowerCase();
                const classeCor = coresSorteadas[index % coresSorteadas.length];
                const opcaoSegura = opcao.replace(/"/g, '&quot;');

                html += `
                    <button class="btn-opcao ${classeCor}" data-opcao="${opcaoSegura}" onclick="verificarLacuna(this, ${eCorreta})">
                        ${opcao}
                    </button>
                `;
            });
            html += `</div>`;
            break;
        }

        case 'opcoes-texto':
        case 'padrao':
        case 'categoria':
        default: {
            const paletaCores = ['cor-azul', 'cor-amarelo', 'cor-roxo', 'cor-rosa'];
            const coresSorteadas = baralharArray(paletaCores);
            const opcoesTexto = ronda.ordemFixa ? [...ronda.opcoes] : baralharArray(ronda.opcoes);

            // Ativa grelha 2x2 em mobile sempre que as 4 opções forem curtas (<= 14 caracteres)
            const todasOpcoesCurtas = Array.isArray(opcoesTexto) &&
                opcoesTexto.length === 4 &&
                opcoesTexto.every(op => String(op).trim().length <= 14);
            const classeGrelha = todasOpcoesCurtas ? ' opcoes-duas-colunas' : '';

            html += `<div class="opcoes-container${classeGrelha}" id="opcoes-container">`;
            opcoesTexto.forEach((opcao, index) => {
                const fnClique = (opcao.trim().toLowerCase() === ronda.correta.trim().toLowerCase()) ? "simularAcerto(this)" : "simularErro(this)";
                const classeCor = coresSorteadas[index % coresSorteadas.length];
                html += `
                    <button class="btn-opcao ${classeCor}" onclick="${fnClique}">
                        ${opcao}
                    </button>
                `;
            });
            html += `</div>`;
            break;
        }
    }

    gameArea.innerHTML = html;
    atualizarPlacar();
    atualizarBotaoDica();
	mostrarMascote(true);
    animarMascote('normal');
}

/* ==========================================
   VALIDAÇÃO DE INPUT, ORDENAR E LACUNAS
   ========================================== */
function verificarRespostaInput() {
    const ronda = rondasSorteadas[desafioAtual];
    const campo = document.getElementById('input-resposta-aluno');
    const btn = document.getElementById('btn-confirmar-input');
    if (!ronda || !campo || campo.disabled) return;

    const valorBruto = campo.value.trim();
    if (valorBruto === '') {
        campo.focus();
        return;
    }

    const normalizar = (str) => str.toString().trim().toLowerCase()
        .replace(/€/g, '')
        .replace(/\s+/g, '')
        .replace(/\./g, ',');

    const respostaAluno = normalizar(valorBruto);
    const listaCorretas = Array.isArray(ronda.correta)
        ? ronda.correta.map(normalizar)
        : [normalizar(ronda.correta)];

    const numAluno = parseFloat(respostaAluno.replace(',', '.'));
    const acertou = listaCorretas.some(c => {
        if (c === respostaAluno) return true;
        const numC = parseFloat(c.replace(',', '.'));
        return !isNaN(numAluno) && !isNaN(numC) && Math.abs(numAluno - numC) < 0.001;
    });

    if (acertou) {
        campo.disabled = true;
        if (btn) btn.disabled = true;
        campo.classList.remove('input-errado');
        campo.classList.add('input-correto');
        simularAcerto(btn || campo);
    } else {
        campo.classList.add('input-errado');
        campo.disabled = true;
        if (btn) btn.disabled = true;

        simularErro(btn || campo);

        setTimeout(() => {
            const campoAtual = document.getElementById('input-resposta-aluno');
            const btnAtual = document.getElementById('btn-confirmar-input');
            if (campoAtual && rondasSorteadas[desafioAtual] === ronda) {
                campoAtual.disabled = false;
                campoAtual.value = '';
                campoAtual.classList.remove('input-errado');
                if (btnAtual) btnAtual.disabled = false;
                campoAtual.focus();
            }
        }, 900);
    }
}

function selecionarItemOrdenar(btn) {
    if (btn.classList.contains('btn-disabled')) return;

    const valorEscolhido = btn.dataset.valor.trim().toLowerCase();
    const valorEsperado = (ordemEsperadaOrdenar[passoAtualOrdenar] || "").trim().toLowerCase();

    if (valorEscolhido !== valorEsperado) {
        simularErro(btn);
        return;
    }

    btn.classList.remove('dica-highlight-ativa');
    btn.classList.add('btn-disabled');
    btn.style.opacity = '0.3';
    btn.style.pointerEvents = 'none';

    const slotAtual = document.querySelector(`.ordenar-slot[data-slot="${passoAtualOrdenar}"]`);
    if (slotAtual) {
        slotAtual.classList.remove('slot-ativo');
        slotAtual.classList.add('slot-preenchido');
        const imgHTML = btn.dataset.img
            ? `<img src="${btn.dataset.img}" alt="" onerror="this.src='img/brincar_aprender.jpg';">`
            : '';
        slotAtual.innerHTML = `
            <span class="ordenar-numero-badge">${passoAtualOrdenar + 1}.º</span>
            ${imgHTML}
            <span class="ordenar-slot-texto">${btn.dataset.valor}</span>
        `;
    }

    passoAtualOrdenar++;

    if (passoAtualOrdenar < ordemEsperadaOrdenar.length) {
        tocarSom('flip');
        const proximoSlot = document.querySelector(`.ordenar-slot[data-slot="${passoAtualOrdenar}"]`);
        if (proximoSlot) proximoSlot.classList.add('slot-ativo');
        resetTimerImpaciencia();
    } else {
        simularAcerto(slotAtual || btn);
    }
}

function ajustarProporcaoImagem(img) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const grid = img.closest('.opcoes-grid-imagens');
    if (grid && ratio < 1.55) grid.classList.add('ratio-4-3');
}

function ajustarProporcaoPergunta(img) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const frame = img.closest('.img-pergunta-frame');
    if (frame && ratio < 1.55) frame.classList.add('ratio-4-3');
}

function verificarLacuna(botao, eCorreta) {
    const slot = document.getElementById('lacuna-slot');
    if (slot) {
        slot.textContent = botao.dataset.opcao;
        slot.classList.remove('lacuna-correta', 'lacuna-errada');
        slot.classList.add(eCorreta ? 'lacuna-correta' : 'lacuna-errada');
    }

    if (eCorreta) {
        simularAcerto(botao);
    } else {
        simularErro(botao);
    }
}

function prepararOpcoesPergunta(ronda) {
    if (ronda.opcoesImagem && ronda.opcoesImagem.length > 0) {
        return baralharArray(ronda.opcoesImagem);
    }
    return [];
}

/* ==========================================
   VALIDAÇÃO DE RESPOSTAS, ESCUDO DOURADO E FIM
   ========================================== */
function simularAcerto(btn) {
    pararVoz();
    animarMascote('acerto');
    pararTimerImpaciencia();

    const ronda = rondasSorteadas[desafioAtual];
    if (ronda) {
        // Grava esta questão como dominada no localStorage!
        registarQuestaoAcertada(ronda.id);

        // Se for Ronda Dourada, atribui 2 Estrelas Douradas
        if (rondasDouradasSet.has(desafioAtual)) {
            adicionarEstrelasDouradas(2);
            estrelasGanhasNaSessao += 2;
            showToast('Ronda Dourada conquistada! +2 Estrelas Douradas!');
        }
    }

    document.querySelectorAll('.btn-opcao, .btn-opcao-imagem, .btn-opcao-ordenar, .bloco-arrastar').forEach(b => {
        b.classList.add('btn-disabled');
        b.style.pointerEvents = 'none';
    });

    btn.classList.add('sucesso-vibrante');
    tocarSom('acerto');

    setTimeout(() => {
        btn.classList.remove('sucesso-vibrante');

        document.querySelectorAll('.btn-opcao, .btn-opcao-imagem, .btn-opcao-ordenar, .bloco-arrastar').forEach(b => {
            b.classList.remove('btn-disabled');
            b.style.pointerEvents = 'auto';
        });

        desafioAtual++;
        if (rondasParaDica > 0) rondasParaDica--;

        atualizarPlacar();
        atualizarBotaoDica();

        if (desafioAtual < totalDesafiosNivel) {
            prepararRoletaParaRonda();
        } else {
            finalizarJogo();
        }
    }, 1000);
}

function simularErro(btn) {
    const ronda = rondasSorteadas[desafioAtual];
    const eDourada = rondasDouradasSet.has(desafioAtual);

    // Se o Escudo Dourado estiver ativo, protege do 1.º erro e dá segunda oportunidade!
    if (eDourada && escudoDouradoAtivo) {
        escudoDouradoAtivo = false;
        animarMascote('erro');
        tocarSom('flip');
        btn.classList.add('erro-vibrante');

        if (btn.classList.contains('btn-opcao') || btn.classList.contains('btn-opcao-imagem') || btn.classList.contains('btn-opcao-ordenar')) {
            btn.classList.add('btn-disabled');
            btn.style.opacity = '0.28';
            btn.style.pointerEvents = 'none';
        }

        const badgeTema = document.querySelector('.badge-tema-ronda');
        if (badgeTema) {
            const temaObj = TEMAS_ROLETA.find(t => t.id === ronda.temaId) || TEMAS_ROLETA[0];
            badgeTema.innerHTML = `
                <svg viewBox="0 0 28 28" width="20" height="20" aria-hidden="true" style="flex-shrink:0;">
                    <g transform="translate(14, 14) scale(0.9)">
                        ${criarSvgIconeTema(temaObj.id)}
                    </g>
                </svg>
                <span>${temaObj.nome} • 2.ª Oportunidade</span>
            `;
        }

        showToast('O Escudo Dourado protegeu-te! Tens uma 2.ª tentativa!');
        setTimeout(() => btn.classList.remove('erro-vibrante'), 450);
        resetTimerImpaciencia();
        return;
    }

    // Erro normal (acumula erro, não marca a questão como dominada no localStorage)
    animarMascote('erro');
    btn.classList.add('erro-vibrante');
    tocarSom('erro');
    erradas++;
    atualizarPlacar();
    setTimeout(() => btn.classList.remove('erro-vibrante'), 400);
    resetTimerImpaciencia();
}

function finalizarJogo() {
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) progressFill.style.width = '100%';

    setTimeout(() => {
        mostrarEcra('ecra-fim');
        const finalErros = document.getElementById('final-erros');
        if (finalErros) finalErros.textContent = erradas;

        const todas = obterTodasQuestoesBanco();
        const dominadas = obterQuestoesAcertadas().length;

        // Atualiza o estatuto no ecrã final com o progresso acumulado
        const endStats = document.querySelector('#ecra-fim .end-stats');
        if (endStats) {
            const textoErros = erradas === 1 ? 'erro' : 'erros';
            const bonusTexto = estrelasGanhasNaSessao > 0
                ? `<br>Conquistaste <strong>+${estrelasGanhasNaSessao} Estrelas Douradas</strong> nesta partida!`
                : '';

            endStats.innerHTML = `
                Completaste as ${totalDesafiosNivel} rondas da roleta!<br><br>
                Tiveste <strong id="final-erros" style="color:var(--cor-erro); font-size:2rem;">${erradas}</strong> ${textoErros}.${bonusTexto}<br>
                <span style="display:inline-block; margin-top:8px; font-size:0.95rem; color:var(--azul-escuro); font-weight:800;">
                    Caderneta: Já tens ${dominadas} questões certas de ${todas.length}!
                </span>
            `;
        }

        // Atualiza o subtítulo do botão "JOGAR DE NOVO"
		const subtituloJogarNovo = document.querySelector('#ecra-fim .botoes-acao-container .btn-acao.primario .btn-subtitulo');
		if (subtituloJogarNovo) {
			const restantesParaProxima = todas.length - dominadas;

			if (restantesParaProxima >= totalDesafiosNivel) {
				// Ainda há pelo menos 10 questões por descobrir
				subtituloJogarNovo.textContent = "(questões diferentes)";
				subtituloJogarNovo.style.display = "";
			} else if (restantesParaProxima > 0) {
				// Faltam entre 1 e 9 questões para completar as 200
				const textoQuestoes = restantesParaProxima === 1 ? "questão" : "questões";
				subtituloJogarNovo.textContent = `(já só falta${restantesParaProxima === 1 ? '' : 'm'} ${restantesParaProxima} ${textoQuestoes}!)`;
				subtituloJogarNovo.style.display = "";
			} else {
				// 200/200 concluídas: esconde o subtítulo
				subtituloJogarNovo.style.display = "none";
			}
		}

        tocarSom('vitoria');
        dispararConfetis();
    }, 500);
}

function reiniciarJogo() {
    iniciarJogo();
}

function voltarAoMenu() {
    pararVoz();
    pararTimerImpaciencia();
    mostrarMascote(false);

    const overlay = document.getElementById('overlay-roleta');
    if (overlay) overlay.style.display = 'none';

    const subtitulo = (typeof CONFIG_JOGO !== 'undefined')
        ? (CONFIG_JOGO.subtituloMenu || CONFIG_JOGO.subtitulo || "Gira a roleta e domina as Aprendizagens Matemáticas!")
        : "Gira a roleta e domina as Aprendizagens Matemáticas!";
    const headerSub = document.getElementById('subtitulo-header');
    if (headerSub) headerSub.textContent = subtitulo;

    // Atualiza o painel de mestria e o botão principal com o novo progresso guardado
    renderizarPainelMestria();
    gerarMenuInicial();

    limparConfetis();
    mostrarEcra('ecra-selecao');
}

function atualizarPlacar() {
    const perguntaAtual = Math.min(desafioAtual + 1, totalDesafiosNivel);
    const valErros = document.getElementById('val-erros');
    const valProgresso = document.getElementById('val-progresso');
    const valTotal = document.getElementById('val-total');
    const progressFill = document.getElementById('progress-fill');

    if (valErros) valErros.textContent = erradas;
    if (valProgresso) valProgresso.textContent = perguntaAtual;
    if (valTotal) valTotal.textContent = totalDesafiosNivel;

    if (progressFill && totalDesafiosNivel > 0) {
        const percentagem = (perguntaAtual / totalDesafiosNivel) * 100;
        progressFill.style.width = percentagem + '%';
    }
}

/* ==========================================
   SISTEMA DE DICAS
   ========================================== */
function resetTimerImpaciencia() {
    clearTimeout(timerImpaciencia);
    const btnDica = document.getElementById('btn-dica');
    if (btnDica) btnDica.classList.remove('dica-impaciente');

    timerImpaciencia = setTimeout(() => {
        if (rondasParaDica <= 0 && btnDica) {
            btnDica.classList.add('dica-impaciente');
        }
    }, 15000);
}

function pararTimerImpaciencia() {
    clearTimeout(timerImpaciencia);
    const btnDica = document.getElementById('btn-dica');
    if (btnDica) btnDica.classList.remove('dica-impaciente');
}

function atualizarBotaoDica() {
    const btn = document.getElementById('btn-dica');
    if (!btn) return;

    // Bloqueia o botão Dica enquanto a roleta estiver visível no ecrã
    if (roletaProntaParaGirar || roletaAGirar) {
        btn.disabled = true;
        btn.style.opacity = '0.45';
        btn.style.pointerEvents = 'none';
        if (rondasParaDica <= 0) {
            btn.classList.remove('esgotada');
            btn.innerHTML = SVG_BULB + ' Dica';
        } else {
            btn.classList.add('esgotada');
            btn.innerHTML = `${SVG_AMPULHETA}${rondasParaDica}`;
        }
        return;
    }

    // Restaura a interatividade quando a pergunta está visível
    btn.style.opacity = '';
    btn.style.pointerEvents = '';

    if (rondasParaDica <= 0) {
        btn.classList.remove('esgotada');
        btn.disabled = false;
        btn.innerHTML = SVG_BULB + ' Dica';
    } else {
        btn.classList.add('esgotada');
        btn.disabled = true;
        btn.innerHTML = `${SVG_AMPULHETA}${rondasParaDica}`;
    }
}

function usarDica() {
    // Impede qualquer clique enquanto a roleta estiver ativa ou em recarga
    if (roletaProntaParaGirar || roletaAGirar || rondasParaDica > 0) return;

    const ronda = rondasSorteadas[desafioAtual];
    if (!ronda || !ronda.dica) return;

    pararTimerImpaciencia();
    tocarSom('flip');

    let htmlDica = '';
    const textoDica = typeof ronda.dica === 'string'
        ? ronda.dica
        : (ronda.dica.texto || ronda.dica.mensagem || '');

    if (textoDica) {
        htmlDica += `<p>${textoDica}</p>`;
    }

    if (ronda.dica.imagem) {
        htmlDica += `
            <img
                src="${ronda.dica.imagem}"
                alt="Ilustração da dica"
                style="max-width:150px; margin-top:15px; border-radius:10px;"
            >
        `;
    }

    if (ronda.dica.tipo === 'highlight') {
        aplicarHighlightRespostaCorreta(ronda);
    } else if (ronda.dica.tipo === '50-50') {
        aplicarDica5050(ronda);
    } else if (htmlDica.trim() !== '') {
        abrirModalDica(htmlDica);
    }

    rondasParaDica = getCooldownDica();
    atualizarBotaoDica();
}

function aplicarDica5050(ronda) {
    const botoes = Array.from(document.querySelectorAll('.btn-opcao, .btn-opcao-imagem, .btn-opcao-ordenar:not(.btn-disabled)'));
    const respostaCorreta = ronda.tipo === 'ordenar'
        ? (ordemEsperadaOrdenar[passoAtualOrdenar] || "").trim().toLowerCase()
        : ronda.correta.trim().toLowerCase();

    const botoesErrados = botoes.filter(btn => {
        const textoBtn = btn.textContent.trim().toLowerCase();
        const img = btn.querySelector('img');
        const altImg = img ? img.alt.trim().toLowerCase() : '';
        const dataValor = btn.dataset.valor ? btn.dataset.valor.trim().toLowerCase() : '';

        const isCorrect = (textoBtn === respostaCorreta) ||
            (altImg === respostaCorreta) ||
            (dataValor === respostaCorreta);

        return !isCorrect;
    });

    const qtdEliminar = ronda.tipo === 'ordenar' ? 1 : Math.max(1, botoes.length - 2);

    baralharArray(botoesErrados).slice(0, qtdEliminar).forEach(btn => {
        btn.style.opacity = '0.25';
        btn.style.pointerEvents = 'none';
        btn.classList.add('btn-disabled');
    });
}

function aplicarHighlightRespostaCorreta(ronda) {
    const botoes = Array.from(document.querySelectorAll('.btn-opcao, .btn-opcao-imagem, .btn-opcao-ordenar:not(.btn-disabled)'));
    const respostaCorreta = ronda.tipo === 'ordenar'
        ? (ordemEsperadaOrdenar[passoAtualOrdenar] || "").trim().toLowerCase()
        : ronda.correta.trim().toLowerCase();

    const correspondenciaExata = botoes.filter(btn => {
        const textoBtn = btn.textContent.trim().toLowerCase();
        const img = btn.querySelector('img');
        const altImg = img ? img.alt.trim().toLowerCase() : '';
        const dataValor = btn.dataset.valor ? btn.dataset.valor.trim().toLowerCase() : '';

        return textoBtn === respostaCorreta || altImg === respostaCorreta || dataValor === respostaCorreta;
    });

    const alvos = correspondenciaExata.length > 0
        ? correspondenciaExata
        : botoes.filter(btn => btn.textContent.trim().toLowerCase().includes(respostaCorreta));

    alvos.forEach(btn => btn.classList.add('dica-highlight-ativa'));
}

function abrirModalDica(conteudoHTML) {
    const modal = document.getElementById('modal-ajuda');
    const conteudo = document.getElementById('modal-dica-conteudo');

    if (conteudo) conteudo.innerHTML = conteudoHTML;
    if (modal) modal.classList.add('active');
}

function fecharModalDica() {
    const modal = document.getElementById('modal-ajuda');
    if (modal) modal.classList.remove('active');
}

/* ==========================================
   MASCOTE
   ========================================== */
function animarMascote(estado) {
    const container = document.getElementById('mascote-feedback');
    if (!container) return;
    const imgNode = container.querySelector('img');

    container.classList.remove('mascote-normal', 'mascote-erro', 'mascote-sucesso');
    void container.offsetWidth;

    if (estado === 'normal') {
        if (imgNode) imgNode.src = "img/mascote_normal.png";
        container.classList.add('mascote-normal');
    } else if (estado === 'erro') {
        if (imgNode) imgNode.src = "img/mascote_erro.png";
        container.classList.add('mascote-erro');
        setTimeout(() => animarMascote('normal'), 700);
    } else if (estado === 'acerto' || estado === 'sucesso') {
        if (imgNode) imgNode.src = "img/mascote_acerto.png";
        container.classList.add('mascote-sucesso');

        setTimeout(() => {
            if (container.classList.contains('mascote-sucesso')) {
                container.classList.remove('mascote-sucesso');
                container.classList.add('mascote-normal');
            }
        }, 800);
    }
}

function mostrarMascote(visivel) {
    const container = document.getElementById('mascote-feedback');
    if (container) {
        container.style.display = visivel ? 'flex' : 'none';
    }
}

/* ==========================================
   SISTEMA DE SOM E VOZ
   ========================================== */
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function initAudio() {
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

document.addEventListener('click', initAudio, { once: true });
document.addEventListener('touchstart', initAudio, { once: true });

function tocarSom(tipo) {
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const agora = audioCtx.currentTime;

    if (tipo === 'tick') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, agora);
        osc.frequency.exponentialRampToValueAtTime(420, agora + 0.045);
        gain.gain.setValueAtTime(0.06, agora);
        gain.gain.exponentialRampToValueAtTime(0.001, agora + 0.05);
        osc.start(agora);
        osc.stop(agora + 0.05);
    } else if (tipo === 'flip') {
        osc.frequency.setValueAtTime(400, agora);
        osc.frequency.exponentialRampToValueAtTime(600, agora + 0.1);
        gain.gain.setValueAtTime(0.05, agora);
        osc.start(agora);
        osc.stop(agora + 0.1);
    } else if (tipo === 'acerto') {
        const notas = [783.99, 1046.50];

        notas.forEach((freq, i) => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.connect(g);
            g.connect(audioCtx.destination);

            o.type = 'sine';
            o.frequency.value = freq;

            g.gain.setValueAtTime(0, agora + i * 0.12);
            g.gain.linearRampToValueAtTime(0.1, agora + i * 0.12 + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, agora + i * 0.12 + 0.3);

            o.start(agora + i * 0.12);
            o.stop(agora + i * 0.12 + 0.3);
        });
    } else if (tipo === 'erro') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(250, agora);
        osc.frequency.exponentialRampToValueAtTime(100, agora + 0.3);
        gain.gain.setValueAtTime(0.1, agora);
        osc.start(agora);
        osc.stop(agora + 0.4);
    } else if (tipo === 'vitoria') {
        const melodia = [
            { freq: 523.25, tempo: 0.00, duracao: 0.15 },
            { freq: 659.25, tempo: 0.15, duracao: 0.15 },
            { freq: 783.99, tempo: 0.30, duracao: 0.20 },
            { freq: 659.25, tempo: 0.50, duracao: 0.15 },
            { freq: 1046.50, tempo: 0.65, duracao: 0.80 }
        ];

        melodia.forEach(nota => {
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.connect(g);
            g.connect(audioCtx.destination);

            o.type = 'triangle';
            o.frequency.value = nota.freq;

            g.gain.setValueAtTime(0, agora + nota.tempo);
            g.gain.linearRampToValueAtTime(0.1, agora + nota.tempo + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, agora + nota.tempo + nota.duracao);

            o.start(agora + nota.tempo);
            o.stop(agora + nota.tempo + nota.duracao);
        });
    }
}

function tocarVoz(caminhoMp3) {
    try {
        if (vozAtual) {
            const estavaATocarOMesmo = (caminhoVozAtual === caminhoMp3) && !vozAtual.paused;
            vozAtual.pause();
            vozAtual.currentTime = 0;
            vozAtual = null;
            caminhoVozAtual = "";
            if (estavaATocarOMesmo) return;
        }

        vozAtual = new Audio(caminhoMp3);
        caminhoVozAtual = caminhoMp3;

        vozAtual.onended = () => {
            vozAtual = null;
            caminhoVozAtual = "";
        };

        const playPromise = vozAtual.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                vozAtual = null;
                caminhoVozAtual = "";
            });
        }
    } catch (e) {
        console.error("Erro no áudio:", e);
    }
}

function pararVoz() {
    if (vozAtual) {
        vozAtual.pause();
        vozAtual.currentTime = 0;
        vozAtual = null;
        caminhoVozAtual = "";
    }
}

/* ==========================================
   CONFETIS
   ========================================== */
function dispararConfetis() {
    const c = document.getElementById('confetti-container');
    if (!c) return;
    const cores = ['#ff4757', '#2ed573', '#0091ff', '#ffa502', '#9b59b6'];

    for (let i = 0; i < 150; i++) {
        const d = document.createElement('div');
        d.className = 'confetti';
        d.style.left = Math.random() * 100 + '%';
        d.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        const escala = Math.random() * 0.8 + 0.4;
        const duracao = Math.random() * 2 + 2.5;
        const atraso = Math.random() * 1.5;

        d.style.animationDuration = duracao + 's';
        d.style.animationDelay = atraso + 's';
        d.style.transform = `scale(${escala})`;

        c.appendChild(d);
        setTimeout(() => d.remove(), (duracao + atraso) * 1000);
    }
}

function limparConfetis() {
    const container = document.getElementById('confetti-container');
    if (container) container.innerHTML = '';
}