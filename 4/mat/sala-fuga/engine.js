const STORAGE_KEY = "escape_mat4_estado";

function obterEstadoEscape() {
    let estado = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!estado) {
        estado = {
            codigo: [
                Math.floor(Math.random() * 10),
                Math.floor(Math.random() * 10),
                Math.floor(Math.random() * 10),
                Math.floor(Math.random() * 10)
            ],
            nivelDesbloqueado: 1,
            digitosDescobertos: [null, null, null, null]
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    }
    return estado;
}

function reiniciarProgressoEscape() {
    const existente = document.getElementById('modal-reset-escape');
    if (existente) existente.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-reset-escape';
    modal.className = 'modal-adivinhacao-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) fecharModalResetEscape();
    };

    modal.innerHTML = `
        <div class="modal-adivinhacao-card">
            <img src="img/lixo.svg" alt="Apagar" style="width:48px; height:48px;">
            <h3>Apagar Progresso?</h3>
            <p>Tens a certeza que queres apagar todo o progresso, bloquear novamente as salas e gerar um novo código secreto?</p>
            <div class="modal-acoes-row">
                <button type="button" class="btn-modal-cancelar" onclick="fecharModalResetEscape()">
                    Cancelar
                </button>
                <button type="button" class="btn-recomecar-sala" onclick="confirmarResetEscape()">
                    Sim, Apagar
                </button>
            </div>
        </div>
    `;

    const destino = document.fullscreenElement || document.getElementById('cartao-jogo') || document.body;
destino.appendChild(modal);
}

function fecharModalResetEscape() {
    const modal = document.getElementById('modal-reset-escape');
    if (modal) modal.remove();
}

function confirmarResetEscape() {
    fecharModalResetEscape();
    localStorage.removeItem(STORAGE_KEY);
    gerarMenuInicial();
    showToast("Progresso apagado! Novo código secreto gerado.", false);
}


/* ==========================================
   SVGs GLOBAIS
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

const SVG_ERRO = `<svg viewBox="0 0 14 14" width="0.8em" height="0.8em" style="margin-right:5px; vertical-align:middle;">
<path d="M2 2 L12 12 M12 2 L2 12" stroke="var(--cor-pt,#ff4757)" stroke-width="3" stroke-linecap="round"/>
</svg>`;

/* ==========================================
   ESTADO GLOBAL DO JOGO
   ========================================== */
let erradas = 0;
let desafioAtual = 0;
let totalDesafiosNivel = 5;
let nivelAtualId = 1;
let nivelAtualTitulo = "";
let rondasParaDica = 0;
let rondasSorteadas = [];
let timerImpaciencia = null;
let vozAtual = null;
let caminhoVozAtual = "";
let historicoPerguntas = {};
let dicaUsadaNoNivel = false;
let errosNaQuestao = 0;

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
	injetarEstilosEscape();
    aplicarTemaVisual();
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

function injetarEstilosEscape() {
    if (document.getElementById('estilos-escape-room')) return;
    const style = document.createElement('style');
    style.id = 'estilos-escape-room';
    style.textContent = `
        /* Esconder mascote e badge de erros */
        #mascote-feedback, .badge-erros, #val-erros, #icone-erro-svg {
            display: none !important;
        }
        /* Oculta o contentor pai do badge de erros na barra de estado */
        .status-bar-jogo > div:has(#icone-erro-svg) {
            display: none !important;
        }
		
		/* 1. Cadeados dentro dos 4 quadrados do Código do Cofre (.digito-badge) */
		.digito-badge {
			width: 44px !important;
			height: 44px !important;
			padding: 4px !important;
			overflow: hidden;
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}
		.digito-badge img {
			width: 30px !important;
			height: 30px !important;
			transform: scale(1.35);
			object-fit: contain;
		}

		/* 2. Ícones nos botões (Apagar Progresso, Abrir Cofre, etc.) */
		.btn-reset-escape img,
		.btn-abrir-cofre img,
		.escape-recompensa-box img,
		.cofre-final-box img {
			width: 24px !important;
			height: 24px !important;
			transform: scale(1.3);
			object-fit: contain;
			vertical-align: middle;
		}

		/* 3. Ícones grandes nos Modais (Cofre Final, Lixo, Aviso de 2 erros) */
		.modal-adivinhacao-card > img {
			width: 72px !important;
			height: 72px !important;
			transform: scale(1.25);
			object-fit: contain;
			margin-bottom: 6px;
		}

		/* 4. Ícones dos botões de seleção das Salas no Menu */
		.btn-nivel-novo .icon-btn-nivel {
			width: 64px !important;
			height: 64px !important;
			transform: scale(1.2);
			object-fit: contain;
		}

        /* Barra HUD no menu inicial (Pistas + Botão Apagar Progresso) */
        .escape-hud {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			align-items: center;
			gap: 14px 36px;
			background: #f8fafc;
			border: 2px solid #cbd5e1;
			border-radius: 16px;
			padding: 12px 10px;
			margin: 0 auto 18px auto;
			width: 100%;
			max-width: 620px;
		}
        .escape-pistas {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 10px;
			font-weight: 800;
			color: var(--azul-escuro, #1e293b);
			font-size: 1rem;
		}
        .digito-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 38px;
            border-radius: 8px;
            background: #e2e8f0;
            border: 2px solid #94a3b8;
            font-size: 1.15rem;
            font-weight: 900;
            color: #475569;
        }
        .digito-badge.descoberto {
            background: #dcfce7;
            border-color: #22c55e;
            color: #15803d;
        }
        .btn-reset-escape {
            background: #fee2e2;
            color: #b91c1c;
            border: 2px solid #fca5a5;
            border-radius: 10px;
            padding: 7px 14px;
            font-weight: 800;
            font-size: 0.85rem;
            cursor: pointer;
            transition: transform 0.15s ease, background 0.15s ease;
        }
        .btn-reset-escape:hover {
            background: #fecaca;
            transform: scale(1.03);
        }

        /* Níveis bloqueados no menu */
        .btn-nivel-novo.nivel-bloqueado {
            opacity: 0.55;
            filter: grayscale(85%);
            pointer-events: none;
            position: relative;
        }
        .btn-nivel-novo.nivel-bloqueado::after {
			content: "";
			position: absolute;
			right: 18px;
			top: 50%;
			transform: translateY(-50%);
			width: 28px;
			height: 28px;
			background: url('img/cadeado_fechado.svg') no-repeat center / contain;
		}

        /* Caixa de revelação do dígito e Cofre Final no ecrã de fim */
        .escape-recompensa-box {
            background: #f0fdf4;
            border: 3px solid #22c55e;
            border-radius: 18px;
            padding: 18px 24px;
            margin: 16px auto;
            max-width: 460px;
            text-align: center;
        }
        .escape-digito-gigante {
            display: inline-block;
            font-size: 2.8rem;
            font-weight: 900;
            color: #15803d;
            background: #ffffff;
            border: 3px solid #22c55e;
            border-radius: 14px;
            padding: 4px 22px;
            margin: 8px 0;
            box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);
        }
        .cofre-final-box {
            background: #eff6ff;
            border: 3px solid #3b82f6;
            border-radius: 18px;
            padding: 20px;
            margin: 16px auto;
            max-width: 460px;
            text-align: center;
        }
        .cofre-inputs-row {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin: 14px 0;
        }
        .cofre-input-digito {
            width: 52px;
            height: 62px;
            font-size: 1.9rem;
            font-weight: 900;
            text-align: center;
            border: 3px solid #3b82f6;
            border-radius: 12px;
            color: #1e293b;
            background: #ffffff;
        }
        .cofre-input-digito:focus {
            outline: none;
            border-color: #f59e0b;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.3);
        }
        .btn-abrir-cofre {
            background: #22c55e;
            color: #ffffff;
            border: none;
            border-radius: 12px;
            padding: 12px 24px;
            font-size: 1.1rem;
            font-weight: 900;
            cursor: pointer;
            box-shadow: 0 4px 0 #15803d;
        }
        .btn-abrir-cofre:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #15803d;
        }
		/* Tipo de Questão INPUT (Resposta Direta) */
        .input-escape-wrapper {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            gap: 12px;
            margin: 18px auto;
            width: 100%;
            max-width: 420px;
        }
        .input-escape-campo {
            width: 180px;
            height: 62px;
            font-size: 1rem;
            font-weight: 900;
            text-align: center;
            border: 3px solid var(--azul-escuro, #1e293b);
            border-radius: 14px;
            color: var(--azul-escuro, #1e293b);
            background: #ffffff;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
            transition: all 0.2s ease;
        }
        .input-escape-campo:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.25);
        }
        .input-escape-campo.erro-vibrante {
            animation: shakeError 0.4s ease;
            border-color: var(--cor-erro, #ef4444) !important;
            background-color: #ffefef !important;
        }
        .input-escape-campo.sucesso-vibrante {
            border-color: var(--cor-sucesso, #22c55e) !important;
            background-color: #dcfce7 !important;
            color: #15803d !important;
        }
        .btn-confirmar-input {
            height: 62px;
            padding: 0 26px;
            font-size: 1.15rem;
            font-weight: 900;
            color: #ffffff;
            background: var(--cor-sucesso, #22c55e);
            border: none;
            border-radius: 14px;
            cursor: pointer;
            box-shadow: 0 4px 0 var(--cor-sucesso-dark, #15803d);
            transition: transform 0.15s ease;
        }
        .btn-confirmar-input:hover:not(:disabled) {
            transform: translateY(-2px);
        }
        .btn-confirmar-input:active:not(:disabled) {
            transform: translateY(2px);
            box-shadow: 0 2px 0 var(--cor-sucesso-dark, #15803d);
        }

        /* Modal Anti-Adivinhação (2 Erros) */
        .modal-adivinhacao-overlay {
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.78);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999!important;
            padding: 16px;
            animation: fadeIn 0.2s ease;
        }
        .modal-adivinhacao-card {
            background: #ffffff;
            border: 4px solid #ef4444;
            border-radius: 22px;
            padding: 28px 24px;
            max-width: 420px;
            width: 100%;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
            animation: popLacuna 0.3s ease;
        }
        .modal-adivinhacao-card h3 {
            color: #b91c1c;
            font-size: 1.35rem;
            font-weight: 900;
            margin: 12px 0 8px 0;
        }
        .modal-adivinhacao-card p {
            color: #334155;
            font-size: 1rem;
            font-weight: 700;
            margin: 0 0 20px 0;
            line-height: 1.4;
        }
        .btn-recomecar-sala {
            background: #ef4444;
            color: #ffffff;
            border: none;
            border-radius: 12px;
            padding: 12px 26px;
            font-size: 1.05rem;
            font-weight: 900;
            cursor: pointer;
            box-shadow: 0 4px 0 #991b1b;
        }
        .btn-recomecar-sala:active {
            transform: translateY(2px);
            box-shadow: 0 2px 0 #991b1b;
        }
		
		.img-pergunta-frame {
			width: auto !important;
			max-width: 340px !important;
		}
		.img-pergunta-frame img {
			width: 100% !important;
			min-width: 240px;
			height: auto !important;
			max-height: 165px;
			display: block;
		}
		/* Botões do Modal de Confirmação (Apagar Progresso) */
		.modal-acoes-row {
			display: flex;
			justify-content: center;
			gap: 12px;
			flex-wrap: wrap;
		}
		.btn-modal-cancelar {
			background: #e2e8f0;
			color: #334155;
			border: none;
			border-radius: 12px;
			padding: 12px 22px;
			font-size: 1rem;
			font-weight: 800;
			cursor: pointer;
			box-shadow: 0 4px 0 #cbd5e1;
			transition: transform 0.15s ease;
		}
		.btn-modal-cancelar:hover {
			background: #cbd5e1;
		}
		.btn-modal-cancelar:active {
			transform: translateY(2px);
			box-shadow: 0 2px 0 #94a3b8;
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
    if (!grid || typeof CONFIG_JOGO === 'undefined' || !CONFIG_JOGO.niveis) return;

    const estado = obterEstadoEscape();

    // Cria ou atualiza a barra de pistas + botão apagar progresso acima da grelha
    let hud = document.getElementById('escape-hud');
    if (!hud) {
        hud = document.createElement('div');
        hud.id = 'escape-hud';
        hud.className = 'escape-hud';
        grid.parentNode.insertBefore(hud, grid);
    }

    const badgesHTML = estado.digitosDescobertos.map((d, idx) => {
        if (d !== null) {
            return `<span class="digito-badge descoberto" title="Dígito da Sala ${idx + 1}">${d}</span>`;
        }
        return `<span class="digito-badge" title="Sala ${idx + 1} bloqueada">
                    <img src="img/cadeado_fechado.svg" alt="Bloqueado" style="width:18px; height:18px;">
                </span>`;
    }).join('');

    const todosDescobertos = estado.digitosDescobertos.every(d => d !== null);
    const btnAbrirCofreMenu = todosDescobertos
        ? `<button type="button" class="btn-abrir-cofre" style="padding: 8px 16px; font-size: 0.9rem;" onclick="abrirModalCofreMenu()">
               <img src="img/cofre.svg" alt="" style="width:18px; height:18px; vertical-align:middle; margin-right:5px;">
               Abrir Cofre
           </button>`
        : '';

    hud.innerHTML = `
        <div class="escape-pistas">
            <span>Código do Cofre:</span>
            ${badgesHTML}
        </div>
        ${btnAbrirCofreMenu}
        <button type="button" class="btn-reset-escape" onclick="reiniciarProgressoEscape()">
            <img src="img/lixo.svg" alt="" style="width:16px; height:16px; vertical-align:middle; margin-right:4px;">
            Apagar Progresso
        </button>
    `;

    let htmlMenu = '';

    CONFIG_JOGO.niveis.forEach(nivel => {
        const bloqueado = nivel.id > estado.nivelDesbloqueado;
        const classeBloqueado = bloqueado ? ' nivel-bloqueado' : '';
        const acaoOnclick = bloqueado ? '' : `onclick="iniciarJogo(${nivel.id})"`;

        htmlMenu += `
            <button class="btn-nivel-novo ${nivel.corClasse}${classeBloqueado}" ${acaoOnclick}>
                <img src="${nivel.icone}" class="icon-btn-nivel" alt="" onerror="this.style.display='none'">
                <div class="btn-nivel-text-container">
                    <span class="btn-nivel-titulo">${nivel.titulo}</span>
                    <span class="btn-nivel-subtitulo">${bloqueado ? 'Conclui a sala anterior para desbloquear' : nivel.subtitulo}</span>
                </div>
            </button>
        `;
    });

    grid.innerHTML = htmlMenu;
}

function abrirModalCofreMenu() {
    const existente = document.getElementById('modal-cofre-menu');
    if (existente) existente.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-cofre-menu';
    modal.className = 'modal-adivinhacao-overlay';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };

    modal.innerHTML = `
        <div class="modal-adivinhacao-card" style="max-width: 440px;">
            <img src="img/cofre.svg" alt="Cofre" style="width:52px; height:52px;">
            <h3>Cofre Final</h3>
            <p>Introduz os 4 dígitos que recolheste nas quatro salas:</p>
            <div class="cofre-inputs-row">
                <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d0" oninput="avancarInputCofre(0)">
                <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d1" oninput="avancarInputCofre(1)">
                <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d2" oninput="avancarInputCofre(2)">
                <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d3" oninput="avancarInputCofre(3)">
            </div>
            <div class="modal-acoes-row">
                <button type="button" class="btn-modal-cancelar" onclick="document.getElementById('modal-cofre-menu').remove()">
                    Fechar
                </button>
                <button type="button" class="btn-abrir-cofre" onclick="validarCofreFinal()">
                    Abrir Cofre
                </button>
            </div>
        </div>
    `;

    const destino = document.fullscreenElement || document.getElementById('cartao-jogo') || document.body;
destino.appendChild(modal);
    setTimeout(() => document.getElementById('cofre-d0')?.focus(), 100);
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
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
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
   UTILITÁRIOS E FLUXO DO JOGO
   ========================================== */
function baralharArray(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function iniciarJogo(idNivel = 1) {
    if (typeof CONFIG_JOGO === 'undefined' || !CONFIG_JOGO.niveis) return;

    erradas = 0;
    desafioAtual = 0;
    rondasParaDica = 0;
	dicaUsadaNoNivel = false;

    const nivelDados = CONFIG_JOGO.niveis.find(n => n.id === idNivel) || CONFIG_JOGO.niveis[0];
    nivelAtualId = nivelDados.id;
    nivelAtualTitulo = nivelDados.titulo || "";
    const numQuestoes = nivelDados.numQuestoes || 5;

    let poolPerguntas = [];
    if (nivelDados.misturarModos) {
        CONFIG_JOGO.niveis.forEach(n => {
            if (n.perguntas && !n.misturarModos) {
                poolPerguntas.push(...n.perguntas);
            }
        });
    } else {
        poolPerguntas = nivelDados.perguntas || [];
    }

    totalDesafiosNivel = Math.min(numQuestoes, poolPerguntas.length);

    const subtitulo = document.getElementById('subtitulo-header');
    if (subtitulo && nivelAtualTitulo !== "") {
        subtitulo.textContent = nivelAtualTitulo;
    }

    // Histórico de perguntas inéditas por nível
    if (!historicoPerguntas[nivelAtualId]) {
        historicoPerguntas[nivelAtualId] = [];
    }

    let perguntasDisponiveis = poolPerguntas.filter(
        p => !historicoPerguntas[nivelAtualId].includes(p.id)
    );

    if (perguntasDisponiveis.length >= totalDesafiosNivel) {
        rondasSorteadas = baralharArray(perguntasDisponiveis).slice(0, totalDesafiosNivel);
    } else {
        const restantesIneditas = baralharArray(perguntasDisponiveis);
        historicoPerguntas[nivelAtualId] = [];

        const idsJaEscolhidos = new Set(restantesIneditas.map(p => p.id));
        const complemento = baralharArray(
            poolPerguntas.filter(p => !idsJaEscolhidos.has(p.id))
        ).slice(0, totalDesafiosNivel - restantesIneditas.length);

        rondasSorteadas = [...restantesIneditas, ...complemento];
    }

    historicoPerguntas[nivelAtualId].push(...rondasSorteadas.map(p => p.id));

    // Atualiza subtítulo do botão "Jogar de Novo"
    const subtituloJogarNovo = document.querySelector('.botoes-acao-container .btn-acao.primario .btn-subtitulo');
    if (subtituloJogarNovo) {
        const restantesParaProxima = poolPerguntas.length - historicoPerguntas[nivelAtualId].length;
        if (restantesParaProxima >= totalDesafiosNivel) {
            subtituloJogarNovo.textContent = "(questões diferentes)";
            subtituloJogarNovo.style.display = "";
        } else {
            subtituloJogarNovo.style.display = "none";
        }
    }

    limparConfetis();
    atualizarPlacar();
    atualizarBotaoDica();
    mostrarEcra('ecra-jogo');
    carregarRonda();
}

function carregarRonda() {
    pararVoz();
    resetTimerImpaciencia();
	errosNaQuestao = 0;

    const ronda = rondasSorteadas[desafioAtual];
    const gameArea = document.getElementById('game-area');
    if (!ronda || !gameArea) return;

    let html = '';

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

    // Imagem Central da Pergunta (16:9 por defeito; aceita proporcaoPergunta: "4:3" ou "auto")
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
            const placeholder = ronda.placeholder || "Escreve aqui...";
            html += `
                <div class="input-escape-wrapper">
                    <input type="text" inputmode="decimal" id="resposta-input-escape" class="input-escape-campo" placeholder="${placeholder}" autocomplete="off" onkeydown="if(event.key==='Enter') verificarInputEscape()">
                    <button type="button" id="btn-confirmar-input" class="btn-confirmar-input" onclick="verificarInputEscape()">Confirmar</button>
                </div>
            `;

            const ehComputador = window.matchMedia('(pointer: fine)').matches && !('ontouchstart' in window && window.innerWidth <= 1024);
            if (ehComputador) {
                setTimeout(() => {
                    const campoInput = document.getElementById('resposta-input-escape');
                    if (campoInput) campoInput.focus();
                }, 80);
            }
            break;
        }	
		case 'ordenar': {
            passoAtualOrdenar = 0;
            ordemEsperadaOrdenar = ronda.correta
                ? ronda.correta.split('|').map(s => s.trim())
                : ronda.itens.map(i => i.texto.trim());

            // Garante que os cartões não aparecem já na ordem certa
            let itensBaralhados = baralharArray(ronda.itens);
            if (itensBaralhados.length > 1 && itensBaralhados.every((it, idx) => it.texto.trim() === ordemEsperadaOrdenar[idx])) {
                itensBaralhados.reverse();
            }

            const classeRatioCard = ronda.proporcao === '4:3' ? ' ratio-4-3' : '';

            html += `<div class="ordenar-wrapper">`;

            // 1. Contentores de destino (1.º, 2.º, 3.º)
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

            // 2. Cartões baralhados para clicar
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
            // 16:9 por defeito; aceita proporcao: "4:3" ou "auto"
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
                    <button class="btn-opcao-imagem${classeExtra}" data-valor="${valorSeguro}" onclick="${fnClique}">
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

            const palavrasPositivas = ["certo", "certa", "correto", "correta", "seguro", "segura", "vantagem", "sim", "verdade", "verdadeiro", "verdadeira", "adequado", "adequada", "saudável"];
            const palavrasNegativas = ["errado", "errada", "incorreto", "incorreta", "inseguro", "insegura", "desvantagem", "não", "mentira", "falso", "falsa", "desadequado", "desadequada"];

            ronda.opcoes.forEach(opcao => {
                const texto = (typeof opcao === 'object') ? opcao.texto : opcao;
                const fnClique = (texto.trim().toLowerCase() === ronda.correta.trim().toLowerCase()) ? "simularAcerto(this)" : "simularErro(this)";

                const textoLower = texto.toLowerCase();
                const ePositivo = palavrasPositivas.some(p => textoLower.includes(p)) && !palavrasNegativas.some(n => textoLower.includes(n));
                const classeEstilo = ePositivo ? "btn-certo" : "btn-errado";
                const caminhoSVG = ePositivo ? "../../../SVG/thumbs_up.svg" : "../../../SVG/thumbs_down.svg";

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
                    <button class="btn-opcao ${classeCor}" data-opcao="${opcaoSegura}" onmouseenter="lerTextoOpcao(this)" onmouseleave="pararLeituraOpcao()" onclick="verificarLacuna(this, ${eCorreta})">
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

            html += `<div class="opcoes-container" id="opcoes-container">`;
            opcoesTexto.forEach((opcao, index) => {
                const fnClique = (opcao.trim().toLowerCase() === ronda.correta.trim().toLowerCase()) ? "simularAcerto(this)" : "simularErro(this)";
                const classeCor = coresSorteadas[index % coresSorteadas.length];
                html += `
                    <button class="btn-opcao ${classeCor}" onmouseenter="lerTextoOpcao(this)" onmouseleave="pararLeituraOpcao()" onclick="${fnClique}">
                        ${opcao}
                    </button>
                `;
            });
            html += `</div>`;
            break;
        }
    }
	const campoInput = document.getElementById('resposta-input-escape');
    if (campoInput) setTimeout(() => campoInput.focus(), 100);
	
    gameArea.innerHTML = html;
    atualizarPlacar();


}

/* Lógica de validação passo a passo da dinâmica ORDENAR */
function selecionarItemOrdenar(btn) {
    if (btn.classList.contains('btn-disabled')) return;

    const valorEscolhido = btn.dataset.valor.trim().toLowerCase();
    const valorEsperado = (ordemEsperadaOrdenar[passoAtualOrdenar] || "").trim().toLowerCase();

    if (valorEscolhido !== valorEsperado) {
        simularErro(btn);
        return;
    }

    // Remove eventual destaque de dica no cartão
    btn.classList.remove('dica-highlight-ativa');
    btn.classList.add('btn-disabled');
    btn.style.opacity = '0.3';
    btn.style.pointerEvents = 'none';

    // Preenche o slot atual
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
        // Todos os passos ordenados com sucesso!
        simularAcerto(slotAtual || btn);
    }
}

/* Auto-deteção de proporção (muda de 16:9 para 4:3 se a imagem for mais alta/quadrada) */
function ajustarProporcaoImagem(img) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const grid = img.closest('.opcoes-grid-imagens');
    if (grid && ratio < 1.55) {
        grid.classList.add('ratio-4-3');
    }
}

function ajustarProporcaoPergunta(img) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const frame = img.closest('.img-pergunta-frame');
    if (frame && ratio < 1.55) {
        frame.classList.add('ratio-4-3');
    }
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

function verificarInputEscape() {
    const campo = document.getElementById('resposta-input-escape');
    const btnConfirmar = document.getElementById('btn-confirmar-input');
    if (!campo || campo.disabled) return;

    const ronda = rondasSorteadas[desafioAtual];
    if (!ronda) return;

    // Normaliza espaços, pontos/vírgulas decimais e maiúsculas/minúsculas
    const normalizar = (str) => String(str)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '')
        .replace(/\./g, ',');

    const valorDigitado = normalizar(campo.value);
    if (valorDigitado === '') {
        showToast("Escreve uma resposta antes de confirmar!", true);
        campo.focus();
        return;
    }

    // Aceita uma resposta única ou várias equivalentes separadas por "|" (ex: "0,5|0,50")
    const respostasValidas = String(ronda.correta)
        .split('|')
        .map(r => normalizar(r));

    if (respostasValidas.includes(valorDigitado)) {
        campo.disabled = true;
        if (btnConfirmar) btnConfirmar.disabled = true;
        simularAcerto(campo);
    } else {
        simularErro(campo);
        if (errosNaQuestao < 2) {
            campo.value = '';
            campo.focus();
        }
    }
}

function prepararOpcoesPergunta(ronda) {
    if (ronda.opcoesImagem && ronda.opcoesImagem.length > 0) {
        return baralharArray(ronda.opcoesImagem);
    }

    if (typeof BANCO_RECURSOS === 'undefined') {
        console.error("ERRO: O ficheiro 'bancoRecursos.js' não foi carregado antes do engine.js!");
        return [];
    }

    const listaCategoria = BANCO_RECURSOS[ronda.categoriaDistratores];
    if (!listaCategoria) {
        console.error(`ERRO: A categoria "${ronda.categoriaDistratores}" não existe no BANCO_RECURSOS.`);
        return [];
    }

    const respostaCorretaLower = ronda.correta.trim().toLowerCase();

    const opcaoCorreta = listaCategoria.find(
        item => (item.valor || item.alt).trim().toLowerCase() === respostaCorretaLower
    );

    if (!opcaoCorreta) {
        console.error(`ERRO: A palavra correta "${ronda.correta}" não foi encontrada na categoria "${ronda.categoriaDistratores}" do BANCO_RECURSOS.`);
    }

    const possiveisDistratores = listaCategoria.filter(
        item => (item.valor || item.alt).trim().toLowerCase() !== respostaCorretaLower
    );

    const distratoresSorteados = baralharArray(possiveisDistratores).slice(0, 2);

    const opcoesFinais = opcaoCorreta
        ? [opcaoCorreta, ...distratoresSorteados]
        : distratoresSorteados;

    return baralharArray(opcoesFinais);
}

/* ==========================================
   VALIDAÇÃO DE RESPOSTAS E FIM DE JOGO
   ========================================== */
function simularAcerto(btn) {
    pararVoz();
    pararTimerImpaciencia();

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
            carregarRonda();
        } else {
            finalizarJogo();
        }
    }, 1000);
}

function simularErro(btn) {
    errosNaQuestao++;
    erradas++;
    tocarSom('erro');
    atualizarPlacar();

    if (btn) {
        btn.classList.add('erro-vibrante');
        // Bloqueia o botão apenas se NÃO for um item de ordenação (que precisará de ser clicado nos passos seguintes)
        if (btn.tagName === 'BUTTON' && !btn.classList.contains('btn-opcao-ordenar')) {
            btn.classList.add('btn-disabled');
            btn.style.pointerEvents = 'none';
        }
    }

    // Ao 2.º erro na mesma questão: bloqueia e reinicia a sala atual
    if (errosNaQuestao >= 2) {
        pararVoz();
        pararTimerImpaciencia();
        mostrarModalAdivinhacao();
        return;
    }

    showToast("Cuidado! Tens só mais 1 tentativa nesta pergunta.", true);
    if (btn) setTimeout(() => btn.classList.remove('erro-vibrante'), 400);
    resetTimerImpaciencia();
}

function mostrarModalAdivinhacao() {
    // Evita duplicar o modal se já existir
    const existente = document.getElementById('modal-adivinhacao');
    if (existente) existente.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-adivinhacao';
    modal.className = 'modal-adivinhacao-overlay';
    modal.innerHTML = `
        <div class="modal-adivinhacao-card">
            <img src="img/cadeado_fechado.svg" alt="Bloqueado" style="width:48px; height:48px;">
            <h3>Parece que estás a tentar adivinhar!</h3>
            <p>Falhaste duas vezes nesta fechadura. A sala vai recomeçar com novos desafios!</p>
            <button type="button" class="btn-recomecar-sala" onclick="fecharModalERecomecarSala()">
                Voltar ao Início da Sala
            </button>
        </div>
    `;
    const destino = document.fullscreenElement || document.getElementById('cartao-jogo') || document.body;
    destino.appendChild(modal);
}

function fecharModalERecomecarSala() {
    const modal = document.getElementById('modal-adivinhacao');
    if (modal) modal.remove();
    iniciarJogo(nivelAtualId);
}

function finalizarJogo() {
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) progressFill.style.width = '100%';

    const estado = obterEstadoEscape();
    const idx = nivelAtualId - 1;
    const digitoGanho = estado.codigo[idx];

    // Guarda o dígito descoberto e desbloqueia o nível seguinte
    if (idx >= 0 && idx < 4) {
        estado.digitosDescobertos[idx] = digitoGanho;
        if (nivelAtualId === estado.nivelDesbloqueado && estado.nivelDesbloqueado < 4) {
            estado.nivelDesbloqueado++;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    }

    setTimeout(() => {
        mostrarEcra('ecra-fim');
        tocarSom('vitoria');
        dispararConfetis();

        const ecraFim = document.getElementById('ecra-fim');
        if (!ecraFim) return;

        // Remove painéis anteriores se o aluno repetir o nível
        const antigoPainel = document.getElementById('painel-escape-fim');
        if (antigoPainel) antigoPainel.remove();

        const painel = document.createElement('div');
        painel.id = 'painel-escape-fim';

        if (nivelAtualId < 4) {
            painel.innerHTML = `
                <div class="escape-recompensa-box">
                    <p style="font-weight:800; font-size:1.1rem; color:#1e293b; margin:0;">
                        <img src="img/cadeado_aberto.svg" alt="" style="width:22px; height:22px; vertical-align:middle; margin-right:6px;">
                        Sala ${nivelAtualId} concluída! O ${nivelAtualId}.º dígito do cofre é:
                    </p>
                    <div class="escape-digito-gigante">${digitoGanho}</div>
                    <p style="font-size:0.95rem; color:#475569; margin:6px 0 0 0;">
                        A <strong>Sala ${nivelAtualId + 1}</strong> já está desbloqueada!
                    </p>
                </div>
            `;
        } else {
            painel.innerHTML = `
                <div class="escape-recompensa-box">
                    <p style="font-weight:800; font-size:1.05rem; color:#1e293b; margin:0;">
                        <img src="img/cadeado_aberto.svg" alt="" style="width:22px; height:22px; vertical-align:middle; margin-right:6px;">
                        Sala 4 concluída! O 4.º e último dígito é:
                    </p>
                    <div class="escape-digito-gigante">${digitoGanho}</div>
                </div>
                <div class="cofre-final-box" id="cofre-final-box">
                    <p style="font-weight:900; font-size:1.15rem; color:#1e3a8a; margin:0;">
                        <img src="img/cofre.svg" alt="" style="width:24px; height:24px; vertical-align:middle; margin-right:6px;">
                        Introduz os 4 dígitos para abrir o Cofre Final!
                    </p>
                    <div class="cofre-inputs-row">
                        <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d0" oninput="avancarInputCofre(0)">
                        <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d1" oninput="avancarInputCofre(1)">
                        <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d2" oninput="avancarInputCofre(2)">
                        <input type="text" maxlength="1" inputmode="numeric" class="cofre-input-digito" id="cofre-d3" oninput="avancarInputCofre(3)">
                    </div>
                    <button type="button" class="btn-abrir-cofre" onclick="validarCofreFinal()">
                        Abrir Cofre
                    </button>
					<button type="button" onclick="espreitarCodigoCofre(this)" style="background:none; border:none; color:#3b82f6; font-weight:700; font-size:0.85rem; text-decoration:underline; cursor:pointer; margin-top:10px;">
						Esqueceste-te de um dígito? Consulta o caderno de pistas.
					</button>
                </div>
            `;
        }

        // Insere o painel logo antes dos botões de ação do ecrã final
        const botoesAcao = ecraFim.querySelector('.botoes-acao-container');
        if (botoesAcao) {
            ecraFim.insertBefore(painel, botoesAcao);
        } else {
            ecraFim.appendChild(painel);
        }

        // Atualiza dinamicamente o título e o botão de avançar para a sala seguinte
        const btnProxima = document.getElementById('btn-proxima-sala');
        const txtProxima = document.getElementById('txt-proxima-sala');
        const tituloFim = document.getElementById('end-title-text');

        if (btnProxima && txtProxima) {
            const proximoNivel = CONFIG_JOGO.niveis.find(n => n.id === nivelAtualId + 1);
            if (proximoNivel) {
                if (tituloFim) {
                    tituloFim.innerHTML = `Sala ${nivelAtualId} Concluída! <img src="../../../SVG/taca.svg" class="taca-vitoria" alt="Taça">`;
                }
                btnProxima.style.display = 'inline-flex';
                txtProxima.innerHTML = `AVANÇAR PARA A SALA ${proximoNivel.id}<span class="btn-subtitulo">${proximoNivel.titulo.replace(/^Sala \d+:\s*/i, '')}</span>`;
                btnProxima.onclick = () => iniciarJogo(proximoNivel.id);
            } else {
                if (tituloFim) {
                    tituloFim.innerHTML = `Chegaste ao Cofre Final! <img src="../../../SVG/taca.svg" class="taca-vitoria" alt="Taça">`;
                }
                btnProxima.style.display = 'none';
            }
        }
    }, 500);
}

function espreitarCodigoCofre(btn) {
    const estado = obterEstadoEscape();
    const pistas = estado.digitosDescobertos.map((d, i) => `Sala ${i + 1}: ${d ?? '?'}`).join('  |  ');
    btn.outerHTML = `<div style="margin-top:10px; padding:6px 12px; background:#eff6ff; border-radius:8px; font-weight:800; color:#1e3a8a; font-size:0.9rem;">${pistas}</div>`;
}

function avancarInputCofre(idx) {
    const atual = document.getElementById(`cofre-d${idx}`);
    if (atual && atual.value.length === 1 && idx < 3) {
        const proximo = document.getElementById(`cofre-d${idx + 1}`);
        if (proximo) proximo.focus();
    }
}

function validarCofreFinal() {
    const estado = obterEstadoEscape();
    const tentativa = [0, 1, 2, 3]
        .map(i => (document.getElementById(`cofre-d${i}`)?.value || '').trim())
        .join('');

    if (tentativa === estado.codigo.join('')) {
        tocarSom('vitoria');
        dispararConfetis();

        const htmlVitoria = `
            <h2 style="color:#15803d; margin:0 0 8px 0;">
                <img src="img/festa.svg" alt="" style="width:26px; height:26px; vertical-align:middle; margin-right:6px;">
                PARABÉNS! ESCAPASTE!
                <img src="img/festa.svg" alt="" style="width:26px; height:26px; vertical-align:middle; margin-left:6px;">
            </h2>
            <p style="font-weight:700; color:#1e293b; margin:0;">
                Abriste o cofre com o código <strong>${estado.codigo.join(' - ')}</strong> e concluíste toda a missão de Matemática!
            </p>
        `;

        // 1. Se foi aberto através do modal no Menu Inicial
        const modalCard = document.querySelector('#modal-cofre-menu .modal-adivinhacao-card');
        if (modalCard) {
            modalCard.style.background = '#dcfce7';
            modalCard.style.border = '3px solid #16a34a';
            modalCard.innerHTML = `
                ${htmlVitoria}
                <div class="modal-acoes-row" style="margin-top: 18px;">
                    <button type="button" class="btn-abrir-cofre" onclick="document.getElementById('modal-cofre-menu').remove()">
                        Concluir
                    </button>
                </div>
            `;
            return;
        }

        // 2. Se foi aberto no Ecrã Final da Sala 4
        const box = document.getElementById('cofre-final-box');
        if (box) {
            box.style.background = '#dcfce7';
            box.style.borderColor = '#16a34a';
            box.innerHTML = htmlVitoria;
        }
    } else {
        tocarSom('erro');
        showToast("Código incorreto! Verifica os 4 dígitos das salas.", true);
    }
}

function reiniciarJogo() {
    iniciarJogo(nivelAtualId);
}

function voltarAoMenu() {
    pararVoz();
    pararTimerImpaciencia();


    const subtitulo = (typeof CONFIG_JOGO !== 'undefined')
        ? (CONFIG_JOGO.subtituloMenu || CONFIG_JOGO.subtitulo || "Escolhe um minijogo para começar!")
        : "Escolhe um minijogo para começar!";
    const headerSub = document.getElementById('subtitulo-header');
    if (headerSub) headerSub.textContent = subtitulo;

    limparConfetis();
	gerarMenuInicial();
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
        if (!dicaUsadaNoNivel && btnDica) {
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

    if (!dicaUsadaNoNivel) {
        btn.classList.remove('esgotada');
        btn.disabled = false;
        btn.innerHTML = SVG_BULB + ' Dica (1)';
    } else {
        btn.classList.add('esgotada');
        btn.disabled = true;
        btn.innerHTML = SVG_BULB + ' Usada';
    }
}

function usarDica() {
    if (dicaUsadaNoNivel) return;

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

    dicaUsadaNoNivel = true;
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

    // Deixa sempre 2 opções ativas no ecrã (com 4 botões remove 2; com 3 botões remove 1)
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

    if (tipo === 'flip') {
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
    pararLeituraOpcao();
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
            playPromise.catch(erro => {
                console.warn("O browser bloqueou o MP3. A criança precisa de clicar primeiro no ecrã.", erro);
                vozAtual = null;
                caminhoVozAtual = "";
            });
        }
    } catch (e) {
        console.error("Browser demasiado antigo para HTML5 Audio.", e);
    }
}

function pararVoz() {
    pararLeituraOpcao();
	if (vozAtual) {
        vozAtual.pause();
        vozAtual.currentTime = 0;
        vozAtual = null;
        caminhoVozAtual = "";
    }
}

let timerLeituraOpcao = null;

function lerTextoOpcao(btn) {
	return;
    if (!('speechSynthesis' in window)) return;
    if (btn && btn.classList.contains('btn-disabled')) return;

    // 1. Pára imediatamente qualquer áudio MP3 ou voz anterior
    pararVoz();
    window.speechSynthesis.cancel();
    clearTimeout(timerLeituraOpcao);

    // 2. Aguarda 150ms antes de falar (evita encravar a fila se a criança passar o rato depressa)
    timerLeituraOpcao = setTimeout(() => {
        if (btn.classList.contains('btn-disabled')) return;

        const texto = btn.textContent.trim();
        const fala = new SpeechSynthesisUtterance(texto);
        fala.lang = 'pt-PT';
        fala.rate = 0.92;

        const vozes = window.speechSynthesis.getVoices();
        const vozPT = vozes.find(v => v.lang === 'pt-PT' && v.name.includes('Natural'))
                   || vozes.find(v => v.lang === 'pt-PT')
                   || vozes.find(v => v.lang.startsWith('pt'));
        if (vozPT) fala.voice = vozPT;

        window.speechSynthesis.speak(fala);
    }, 150);
}

function pararLeituraOpcao() {
    clearTimeout(timerLeituraOpcao);
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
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