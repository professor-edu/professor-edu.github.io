// Chave única para guardar o histórico de perguntas já jogadas no browser
const STORAGE_KEY_HISTORICO = 'historico_instituicoes_servicos_2ano';

document.addEventListener("DOMContentLoaded", () => {
    // 1. Aplica o tema visual (Cores)
    aplicarTemaVisual();

    // 2. Gera os botões do menu com base no questoes.js
    gerarMenuInicial();

    // 3. Inicializa os ícones SVG globais do cabeçalho
    document.getElementById('btn-home-svg').innerHTML = SVG_HOME;
    document.getElementById('badge-ronda-svg').innerHTML = SVG_STAR;
    document.getElementById('btn-dica').innerHTML = SVG_BULB + ' Dica';
    document.getElementById('icone-erro-svg').innerHTML = SVG_ERRO;
});

/* Aplica as variáveis de cor dinamicamente no CSS */
function aplicarTemaVisual() {
    if (!CONFIG_JOGO || !CONFIG_JOGO.tema) return;

    const root = document.documentElement;
    root.style.setProperty('--cor-em', CONFIG_JOGO.tema.corPrimaria);
    root.style.setProperty('--cor-em-dark', CONFIG_JOGO.tema.corSecundaria);
    
    const titulo = document.getElementById('subtitulo-header');
    if (titulo) titulo.textContent = CONFIG_JOGO.subtituloMenu;
}

/* Constrói o Menu Principal consoante o número de níveis no questoes.js */
function gerarMenuInicial() {
    const grid = document.querySelector('.grid-niveis');
    if (!grid || !CONFIG_JOGO.niveis) return;

    let htmlMenu = '';

    CONFIG_JOGO.niveis.forEach(nivel => {
        htmlMenu += `
            <button class="btn-nivel-novo ${nivel.corClasse}" onclick="iniciarJogo(${nivel.numQuestoes}, '${nivel.titulo}', ${nivel.id})">
                <img src="${nivel.icone}" class="icon-btn-nivel" alt="" onerror="this.style.display='none'">
                <div class="btn-nivel-text-container">
                    <span class="btn-nivel-titulo">${nivel.titulo}</span>
                    <span class="btn-nivel-subtitulo">${nivel.subtitulo}</span>
                </div>
            </button>
        `;
    });

    grid.innerHTML = htmlMenu;
}

/* Funções auxiliares para gerir o histórico sem repetição */
function obterHistoricoNivel(idNivel) {
    try {
        const dados = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORICO)) || {};
        return dados[idNivel] || [];
    } catch (e) {
        return [];
    }
}

function guardarHistoricoNivel(idNivel, listaPerguntasUsadas) {
    try {
        const dados = JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORICO)) || {};
        dados[idNivel] = listaPerguntasUsadas;
        localStorage.setItem(STORAGE_KEY_HISTORICO, JSON.stringify(dados));
    } catch (e) {
        console.warn("Não foi possível guardar o histórico no localStorage.", e);
    }
}

// (Universal para qualquer jogo)
function iniciarJogo(numQuestoes = 10, tituloNivel = "", idNivel = 1) {
    erradas = 0;
    desafioAtual = 0;
    rondasParaDica = 0;

    nivelAtualId = idNivel;
    nivelAtualTitulo = tituloNivel;

    const nivelDados = CONFIG_JOGO.niveis.find(n => n.id === idNivel) || CONFIG_JOGO.niveis[0];
    let poolPerguntas = [];

    // Se o nível tiver a flag 'misturarModos: true', junta automaticamente as perguntas de todos os outros níveis
    if (nivelDados.misturarModos) {
        CONFIG_JOGO.niveis.forEach(n => {
            if (n.perguntas && !n.misturarModos) {
                poolPerguntas.push(...n.perguntas);
            }
        });
    } else {
        poolPerguntas = nivelDados ? (nivelDados.perguntas || []) : [];
    }
    
    totalDesafiosNivel = Math.min(numQuestoes, poolPerguntas.length);

    const subtitulo = document.getElementById('subtitulo-header');
    if (subtitulo && tituloNivel !== "") {
        subtitulo.textContent = tituloNivel;
    }

    // --- LÓGICA ANTI-REPETIÇÃO ENTRE LOTES ---
    let perguntasJaUsadas = obterHistoricoNivel(idNivel);
    
    // Filtra apenas as perguntas que ainda não saíram neste nível
    let perguntasDisponiveis = poolPerguntas.filter(p => !perguntasJaUsadas.includes(p.pergunta));

    // Se as perguntas que sobram não chegarem para completar um lote (ex: já saíram as 20), reinicia o histórico
    if (perguntasDisponiveis.length < totalDesafiosNivel) {
        perguntasJaUsadas = [];
        perguntasDisponiveis = [...poolPerguntas];
    }

    // Baralha apenas as disponíveis e retira o lote necessário
    rondasSorteadas = baralharArray(perguntasDisponiveis).slice(0, totalDesafiosNivel);

    // Regista as perguntas sorteadas neste lote para não se repetirem no próximo
    rondasSorteadas.forEach(p => {
        if (!perguntasJaUsadas.includes(p.pergunta)) {
            perguntasJaUsadas.push(p.pergunta);
        }
    });
    guardarHistoricoNivel(idNivel, perguntasJaUsadas);
    // -----------------------------------------

    limparConfetis();
    atualizarPlacar();
    atualizarBotaoDica();
    mostrarEcra('ecra-jogo');

    carregarRonda();
}

// (Universal para qualquer jogo)
function carregarRonda() {
    pararVoz();
    resetTimerImpaciencia();
    
    const ronda = rondasSorteadas[desafioAtual];
    const gameArea = document.getElementById('game-area');
    if (!ronda || !gameArea) return;

    let html = '';

    // Áudio + Texto da Pergunta
    let btnAudioHTML = ronda.audio ? `
        <button type="button" class="btn-ouvir-pergunta" onclick="tocarVoz('${ronda.audio}')" title="Ouvir Pergunta">
            <img src="../../../SVG/audio.svg" alt="Ouvir" class="icon-audio">
        </button>` : '';

    html += `
        <div class="pergunta-container">
            ${btnAudioHTML}
            <div class="pergunta-texto">${ronda.pergunta}</div>
        </div>
    `;

    // Imagem Central (se existir)
    if (ronda.imagemPergunta) {
        html += `
            <div class="img-pergunta-frame">
                <img src="${ronda.imagemPergunta}" alt="Ilustração" onclick="abrirImagemModal(this.src)" onerror="this.onerror=null; this.src='img/brincar_aprender.jpg';">
            </div>
        `;
    }

    // RENDERIZAÇÃO DE ACORDO COM O TIPO DE UI
    switch (ronda.tipo) {
        
        case 'opcoes-imagem':
        case 'situacao':
            html += `<div class="opcoes-grid-imagens">`;
            baralharArray([...ronda.opcoesImagem]).forEach(item => {
                const fnClique = (item.valor === ronda.correta) ? "simularAcerto(this)" : "simularErro(this)";
                const textoLegenda = item.valor || item.alt; // Usa a propriedade 'valor' ou 'alt' do objeto

                html += `
                    <button class="btn-opcao-imagem" onclick="${fnClique}">
                        <img src="${item.img}" alt="${item.alt}" class="frame-4-3" onerror="this.src='img/brincar_aprender.jpg';">
                        <span class="pilula-legenda">${textoLegenda}</span>
                    </button>
                `;
            });
            html += `</div>`;
            break;

        case 'dupla-opcao':
        case 'cidadania':
            html += `<div class="opcoes-certo-errado">`;
            
            // SEM BARALHAR: Mantém exatamente a ordem definida no questoes.js (Certo 1.º, Errado 2.º)
            ronda.opcoes.forEach(opcao => {
                const texto = (typeof opcao === 'object') ? opcao.texto : opcao;
                const fnClique = (texto === ronda.correta) ? "simularAcerto(this)" : "simularErro(this)";
                
                const eCerto = texto.toLowerCase().includes("certo");
                const classeEstilo = eCerto ? "btn-certo" : "btn-errado";
                const caminhoSVG = eCerto ? "../../../SVG/thumbs_up.svg" : "../../../SVG/thumbs_down.svg";
                
                html += `
                    <button class="btn-opcao ${classeEstilo}" onclick="${fnClique}">
                        <span>${texto}</span>
                        <img src="${caminhoSVG}" alt="" class="icon-resposta-svg">
                    </button>
                `;
            });
            html += `</div>`;
            break;

        case 'opcoes-texto':
        case 'padrao':
        case 'categoria':
        default:
            const paletaCores = ['cor-azul', 'cor-amarelo', 'cor-roxo', 'cor-rosa'];
            const coresSorteadas = baralharArray([...paletaCores]);
            
            html += `<div class="opcoes-container" id="opcoes-container">`;
            baralharArray([...ronda.opcoes]).forEach((opcao, index) => {
                const fnClique = (opcao === ronda.correta) ? "simularAcerto(this)" : "simularErro(this)";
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

    gameArea.innerHTML = html;
    atualizarPlacar();
    mostrarMascote(true);
    animarMascote('normal');
}