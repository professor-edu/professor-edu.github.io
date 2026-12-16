// ======================================================================
// CATÁLOGO CENTRAL DE JOGOS DO 4º ANO
// Sempre que criar um jogo novo, é necessário adicioná-lo a esta lista!
// O site vai atualizar as contagens e os sorteios automaticamente.
// ======================================================================

const todosOsJogos =[
    // ------------------------------------
    // PORTUGUÊS (cat: "pt")
    // ------------------------------------
	{ nome: "Fábrica dos Plurais", icone: "icones/fabrica_plurais.png", link: "pt/fabrica-plurais/", cat: "pt" },
	{ nome: "Fábrica dos Femininos", icone: "icones/fabrica_femininos.png", link: "pt/fabrica-femininos/", cat: "pt" },
	{ nome: "Graus dos Adjetivos", icone: "icones/graus_adjetivos.png", link: "pt/graus-adjetivos/", cat: "pt" },
	{ nome: "O Comboio do Passado", icone: "icones/comboio_passado.png", link: "pt/comboio-passado/", cat: "pt" },
	{ nome: "A Máquina do Tempo", icone: "icones/maquina_tempo.png", link: "pt/maquina-tempo/", cat: "pt" },
	{ nome: "O Mistério das Perguntas", icone: "icones/misterio_perguntas.png", link: "pt/misterio-perguntas/", cat: "pt" },
	{ nome: "O Mundo das Preposições", icone: "icones/preposicoes.png", link: "pt/preposicoes/", cat: "pt" },
	{ nome: "Truques de Escrita", icone: "icones/truques_escrita.png", link: "pt/truques-escrita/", cat: "pt" },
	{ nome: "Expressões Idiomáticas", icone: "icones/expressoes.png", link: "pt/expressoes/", cat: "pt" },
	{ nome: "Nomes Comuns Coletivos", icone: "icones/coletivos.png", link: "pt/coletivos/", cat: "pt" },
	{ nome: "O Comboio dos Pronomes", icone: "icones/pronomes.png", link: "pt/pronomes/", cat: "pt" },
	{ nome: "A Ponte dos Conectores", icone: "icones/conectores.png", link: "pt/conectores/", cat: "pt" },
	{ nome: "A Oficina dos Afixos", icone: "icones/afixos.png", link: "pt/afixos/", cat: "pt" },
	{ nome: "O Mapa dos Advérbios", icone: "icones/adverbios.png", link: "pt/adverbios/", cat: "pt" },
	{ nome: "O Polícia da Pontuação", icone: "icones/pontuacao.png", link: "pt/pontuacao/", cat: "pt" },
	{ nome: "A Montanha das Sílabas", icone: "icones/silaba_tonica.png", link: "pt/silaba-tonica/", cat: "pt" },
	{ nome: "O Detetive dos Textos", icone: "icones/detetive_textos.png", link: "pt/detetive-textos/", cat: "pt" },
	{ nome: "O Hospital das Palavras", icone: "icones/hospital_palavras.png", link: "pt/hospital-palavras/", cat: "pt" },
    
	
	
    // ------------------------------------
    // MATEMÁTICA (cat: "mat")
    // ------------------------------------
	{ nome: "Mestre do Ábaco", icone: "icones/mestre_abaco.png", link: "mat/mestre-abaco/", cat: "mat" },
	{ nome: "Detetive dos Números", icone: "icones/detetive_numeros.png", link: "mat/detetive-numeros/", cat: "mat" },
	{ nome: "Mestre das Tabuadas", icone: "icones/mestre_tabuadas.png", link: "mat/mestre-tabuadas/", cat: "mat" },
	{ nome: "Mestre dos Vizinhos", icone: "icones/mestre_vizinhos.png", link: "mat/mestre-vizinhos/", cat: "mat" },
	{ nome: "Missão Aterragem", icone: "icones/missao_aterragem.png", link: "mat/missao-aterragem/", cat: "mat" },
	{ nome: "Multiplicação X1", icone: "icones/multiplicacao_1.png", link: "mat/multiplicacao-1/", cat: "mat" },
	{ nome: "Multiplicação X2", icone: "icones/multiplicacao_2.png", link: "mat/multiplicacao-2/", cat: "mat" },
	{ nome: "Divisão", icone: "icones/divisao.png", link: "mat/divisao/", cat: "mat" },
	{ nome: "Mestre das Ordens", icone: "icones/mestre_ordens.png", link: "mat/mestre-ordens/", cat: "mat" },
	{ nome: "Explorador de Decimais", icone: "icones/explorador_decimais.png", link: "mat/explorador-decimais/", cat: "mat" },
	{ nome: "Super Mente Decimal", icone: "icones/mente_decimal.png", link: "mat/mente-decimal/", cat: "mat" },
	{ nome: "Regresso ao Início", icone: "icones/regresso_inicio.png", link: "mat/regresso-inicio/", cat: "mat" },
	{ nome: "Problemas no Caderno", icone: "icones/problemas_caderno.png", link: "mat/problemas-caderno/", cat: "mat" },
	{ nome: "Missão Limpeza", icone: "icones/missao_limpeza.png", link: "mat/missao-limpeza/", cat: "mat" },
	{ nome: "Sala de Fuga", icone: "icones/sala_fuga.png", link: "mat/sala-fuga/", cat: "mat" },
	{ nome: "Missão Dados", icone: "icones/missao_dados.png", link: "mat/missao-dados/", cat: "mat" },
	{ nome: "Formas e Simetrias", icone: "icones/formas_simetrias.png", link: "mat/formas-simetrias/", cat: "mat" },
	{ nome: "Mestre das Medidas", icone: "icones/mestre_medidas.png", link: "mat/mestre-medidas/", cat: "mat" },
	{ nome: "Gestor de Orçamentos", icone: "icones/gestor_orcamentos.png", link: "mat/gestor-orcamentos/", cat: "mat" },
	{ nome: "Mestre da Álgebra", icone: "icones/mestre_algebra.png", link: "mat/mestre-algebra/", cat: "mat" },
	{ nome: "Fábrica das Frações", icone: "icones/fabrica_fracoes.png", link: "mat/fabrica-fracoes/", cat: "mat" },
	{ nome: "Arredondamentos e Estimativas", icone: "icones/arredondamentos_estimativas.png", link: "mat/arredondamentos-estimativas/", cat: "mat" },
	{ nome: "Roleta Final", icone: "icones/roleta_final.png", link: "mat/roleta-final/", cat: "mat" },
	
    
    // ------------------------------------
    // ESTUDO DO MEIO (cat: "em")
    // ------------------------------------
	
	{ nome: "Sistemas do Corpo", icone: "icones/sistemas.png", link: "em/sistemas/", cat: "em" },
	{ nome: "Quiz dos Sistemas", icone: "icones/sistemas_quiz.png", link: "em/sistemas-quiz/", cat: "em" },
	{ nome: "Antes de Portugal", icone: "icones/antes_portugal.png", link: "em/antes-portugal/", cat: "em" },
	{ nome: "As Dinastias", icone: "icones/dinastias.png", link: "em/dinastias/", cat: "em" },
	{ nome: "Portugal: O Século XX", icone: "icones/portugal_seculo_xx.png", link: "em/portugal-seculo-xx/", cat: "em" },
	{ nome: "Reis de Portugal", icone: "icones/reis_portugal.png", link: "em/reis/", cat: "em" },
	{ nome: "Datas Históricas", icone: "icones/datas.png", link: "em/datas/", cat: "em" },
	{ nome: "Direitos Humanos", icone: "icones/direitos_humanos.png", link: "em/direitos-humanos/", cat: "em" },
	{ nome: "União Europeia", icone: "icones/uniao_europeia.png", link: "em/uniao-europeia/", cat: "em" },
	{ nome: "Missão: Espaço", icone: "icones/missao_espaco.png", link: "em/missao-espaco/", cat: "em" },
	{ nome: "Terra Viva", icone: "icones/terra_viva.png", link: "em/terra-viva/", cat: "em" },
	{ nome: "Sopa de Letras", icone: "icones/sopa_letras.png", link: "em/sopa-letras/", cat: "em" },
	{ nome: "Sopa de Letras", icone: "icones/sopa_letras_tec.png", link: "em/sopa-letras-tec/", cat: "em" }

];
