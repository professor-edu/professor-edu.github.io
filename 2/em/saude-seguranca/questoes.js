const CONFIG_JOGO = {
    id: "estudo-meio-2-saude-seguranca",
    titulo: "Guardiões da Saúde e Segurança",
    subtituloMenu: "Escolhe uma missão para cuidar de ti e dos outros!",
    cooldownDica: 3,
    niveis: [
        /* =========================================================
           NÍVEL 1: SAÚDE E MEDICAMENTOS (20 QUESTÕES)
           ========================================================= */
        {
            id: 1,
            titulo: "Saúde e Medicamentos",
            subtitulo: "Vacinação e uso correto dos medicamentos",
            icone: "img/nivel1_saude.svg",
            corClasse: "bg-azul",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 101,
                    tipo: "padrao",
                    pergunta: "Como se chama o documento onde ficam registadas <span class='destaque-amarelo'>todas as vacinas</span> que tomas ao longo da vida?",
                    imagemPergunta: "img/boletim_saude.jpg",
                    dica: "É um documento próprio da área da saúde onde os enfermeiros anotam cada vacina.",
                    opcoes: [
                        "Boletim individual de saúde",
                        "Cartão de cidadão",
                        "Bilhete de identidade escolar"
                    ],
                    correta: "Boletim individual de saúde"
                },
                {
                    id: 102,
                    tipo: "padrao",
                    pergunta: "Qual é a principal <span class='destaque-amarelo'>função das vacinas</span> no nosso organismo?",
                    imagemPergunta: "img/vacina.jpg",
                    dica: "As vacinas preparam o corpo antes de ficarmos doentes.",
                    opcoes: [
                        "Prevenir doenças graves e infeciosas, fortalecendo o organismo",
                        "Curar dores de cabeça e arranhões",
                        "Substituir uma alimentação saudável"
                    ],
                    correta: "Prevenir doenças graves e infeciosas, fortalecendo o organismo"
                },
                {
                    id: 103,
                    tipo: "padrao",
                    pergunta: "Para que servem os <span class='destaque-fundo'>antibióticos</span>?",
                    imagemPergunta: "img/antibiotico_xarope.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Combater infeções provocadas por bactérias",
                        "Prevenir constipações no inverno",
                        "Dar mais energia para fazer desporto"
                    ],
                    correta: "Combater infeções provocadas por bactérias"
                },
                {
                    id: 104,
                    tipo: "lacuna",
                    pergunta: "Para tomar uma vacina do plano nacional de vacinação, vou ao ________.",
                    imagemPergunta: "img/centro_saude.jpg",
                    dica: "É o local onde trabalham médicos e enfermeiros perto da tua casa.",
                    opcoes: ["centro de saúde", "quartel dos bombeiros", "supermercado"],
                    correta: "centro de saúde"
                },
                {
                    id: 105,
                    tipo: "lacuna",
                    pergunta: "Os antibióticos e outros medicamentos <span class='destaque-texto-verde'>só devem ser tomados</span> quando receitados por um ________.",
                    imagemPergunta: "img/medico_consulta.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["médico", "professor", "vizinho"],
                    correta: "médico"
                },
                {
                    id: 106,
                    tipo: "lacuna",
                    pergunta: "Compramos os antibióticos e os medicamentos na ________.",
                    imagemPergunta: "img/farmacia.jpg",
                    dica: "É o estabelecimento especializado onde o farmacêutico entrega os remédios.",
                    opcoes: ["farmácia", "padaria", "papelaria"],
                    correta: "farmácia"
                },
                {
                    id: 107,
                    tipo: "dupla-opcao",
                    pergunta: "Os <span class='destaque-badge'>medicamentos</span> são todos iguais e servem para curar qualquer doença.",
                    imagemPergunta: "img/medicamentos_varios.jpg",
                    dica: "Cada doença precisa de um tratamento específico indicado pelo médico.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 108,
                    tipo: "dupla-opcao",
                    pergunta: "As <span class='destaque-badge'>vacinas</span> protegem-nos das doenças infeciosas.",
                    imagemPergunta: "img/vacina.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 109,
                    tipo: "dupla-opcao",
                    pergunta: "Tomar <span class='destaque-badge'>antibióticos</span> ajuda a curar uma simples dor de cabeça.",
                    imagemPergunta: "img/antibiotico_xarope.jpg",
                    dica: "Os antibióticos combatem apenas infeções causadas por bactérias.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 110,
                    tipo: "dupla-opcao",
                    pergunta: "É <span class='destaque-fundo'>seguro</span> tomar um antibiótico quando é receitado pelo médico.",
                    imagemPergunta: "img/medico_consulta.jpg",
                    dica: "O médico avalia o problema de saúde e indica a dose certa.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 111,
                    tipo: "dupla-opcao",
                    pergunta: "Quando tomamos as <span class='destaque-amarelo'>vacinas</span> ao longo da vida,\n ajudamos a proteger a nossa saúde e a saúde de todos.",
                    imagemPergunta: "img/vacina.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 112,
                    tipo: "dupla-opcao",
                    pergunta: "Uma criança pode <span class='destaque-texto-vermelho'>mexer</span> sozinha na caixa dos medicamentos lá de casa se sentir dor de barriga.",
                    imagemPergunta: "img/medicamentos_varios.jpg",
                    dica: "Os medicamentos mal utilizados podem causar intoxicações graves.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 113,
                    tipo: "opcoes-imagem",
                    pergunta: "Onde devemos ir para comprar um medicamento receitado pelo médico?",
                    dica: "Procura a imagem do local onde se vendem medicamentos.",
                    opcoesImagem: [
                        { img: "img/farmacia.jpg", alt: "Farmácia", valor: "Na farmácia" },
                        { img: "img/frutaria.jpg", alt: "Frutaria", valor: "Na frutaria" },
                        { img: "img/escola.jpg", alt: "Escola", valor: "Na escola" }
                    ],
                    correta: "Na farmácia"
                },
                {
                    id: 114,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destas imagens mostra uma vacina que ajuda a prevenir doenças?",
                    dica: { tipo: "50-50" },
                    opcoesImagem: [
                        { img: "img/vacina.jpg", alt: "Vacina", valor: "Vacina" },
                        { img: "img/boletim_saude.jpg", alt: "Boletim de saúde", valor: "Boletim de saúde" },
                        { img: "img/lavar_maos.jpg", alt: "Lavar as mãos", valor: "Lavar as mãos" }
                    ],
                    correta: "Vacina"
                },
                {
                    id: 115,
                    tipo: "padrao",
                    pergunta: "O que garante que um tratamento com medicamentos seja eficaz e seguro?",
                    imagemPergunta: "img/medicamentos_varios.jpg",
                    dica: "Devemos respeitar sempre as horas e a quantidade indicadas.",
                    opcoes: [
                        "Tomar os medicamentos de acordo com as indicações do médico",
                        "Parar de tomar o remédio logo no primeiro dia",
                        "Tomar o dobro da dose para passar mais depressa"
                    ],
                    correta: "Tomar os medicamentos de acordo com as indicações do médico"
                },
                {
                    id: 116,
                    tipo: "ordenar",
                    pergunta: "Ordena os <span class='destaque-fundo'>passos corretos</span> quando ficas doente com uma infeção:",
                    dica: "Primeiro vamos à consulta, depois compramos o remédio e só depois o tomamos.",
                    itens: [
                        { texto: "Ir à consulta com o médico", img: "img/medico_consulta.jpg" },
                        { texto: "Comprar o medicamento na farmácia", img: "img/farmacia.jpg" },
                        { texto: "Tomar a dose indicada por um adulto", img: "img/antibiotico_xarope.jpg" }
                    ],
                    correta: "Ir à consulta com o médico | Comprar o medicamento na farmácia | Tomar a dose indicada por um adulto"
                },
                {
                    id: 117,
                    tipo: "dupla-opcao",
                    pergunta: "Os <span class='destaque-amarelo'>antibióticos</span> podem ser tomados sem receita médica sempre que nos apetecer.",
                    imagemPergunta: "img/antibiotico_xarope.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 118,
                    tipo: "lacuna",
                    pergunta: "Antes de tomar qualquer medicamento, um adulto deve verificar o prazo de ________ na embalagem.",
                    imagemPergunta: "img/medicamentos_varios.jpg",
                    dica: "Os medicamentos fora de prazo perdem eficácia e podem fazer mal.",
                    opcoes: ["validade", "cor", "tamanho"],
                    correta: "validade"
                },
                {
                    id: 119,
                    tipo: "padrao",
                    pergunta: "Onde devem ser guardados os medicamentos em casa?",
                    imagemPergunta: "img/medicamentos_varios.jpg",
                    dica: "Devem ficar fora do alcance das crianças.",
                    opcoes: [
                        "Num armário fechado e alto, longe das crianças",
                        "Em cima da mesa da cozinha",
                        "Dentro da mochila escolar"
                    ],
                    correta: "Num armário fechado e alto, longe das crianças"
                },
                {
                    id: 120,
                    tipo: "dupla-opcao",
                    pergunta: "As vacinas são a melhor forma de <span class='destaque-texto-verde'>prevenir</span> certas doenças graves ao longo da vida.",
                    imagemPergunta: "img/boletim_saude.jpg",
                    dica: "Por isso existe um plano de vacinação desde que nascemos.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                }
            ]
        },

        /* =========================================================
           NÍVEL 2: RISCOS E PROTEÇÃO (20 QUESTÕES)
           ========================================================= */
        {
            id: 2,
            titulo: "Riscos e Proteção",
            subtitulo: "Prevenir perigos e agir com segurança",
            icone: "img/nivel2_protecao.svg",
            corClasse: "bg-turquesa",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 201,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destas imagens mostra um <span class='destaque-texto-vermelho'>comportamento de risco</span> dentro de casa?",
                    dica: "Mexer em objetos cortantes sem supervisão é muito perigoso.",
                    opcoesImagem: [
                        { img: "img/risco_faca.jpg", alt: "Criança a mexer numa faca", valor: "Mexer numa faca sozinho" },
                        { img: "img/cinto_seguranca.jpg", alt: "Crianças com cinto de segurança", valor: "Usar cinto no carro" },
                        { img: "img/lavar_maos.jpg", alt: "Lavar as mãos", valor: "Lavar as mãos" }
                    ],
                    correta: "Mexer numa faca sozinho"
                },
                {
                    id: 202,
                    tipo: "padrao",
                    pergunta: "Se ocorrer um <span class='destaque-amarelo'>sismo</span> e estiveres dentro de um edifício,\n quais são os 3 gestos de proteção?",
                    imagemPergunta: "img/sismo_protecao.jpg",
                    dica: "Procura abrigo debaixo de uma mesa resistente ou junto a uma parede mestra.",
                    opcoes: [
                        "Baixar, proteger e aguardar",
                        "Correr, gritar e usar o elevador",
                        "Abrir as janelas e sair a correr"
                    ],
                    correta: "Baixar, proteger e aguardar"
                },
                {
                    id: 203,
                    tipo: "padrao",
                    pergunta: "Se estiveres na rua durante um <span class='destaque-amarelo'>sismo</span>,\n o que deves fazer?",
                    imagemPergunta: "img/sismo_rua.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Afastar-te de edifícios, muros, árvores e postes elétricos",
                        "Encostar-te a um muro alto ou a um poste de luz",
                        "Entrar rapidamente no prédio mais próximo"
                    ],
                    correta: "Afastar-te de edifícios, muros, árvores e postes elétricos"
                },
                {
                    id: 204,
                    tipo: "padrao",
                    pergunta: "Em caso de <span class='destaque-amarelo'>incêndio</span> num edifício,\n como deves sair para a rua?",
                    imagemPergunta: "img/incendio_escadas.jpg",
                    dica: "Em caso de incêndio, a eletricidade pode falhar e ficarás preso.",
                    opcoes: [
                        "Usar sempre as escadas e nunca o elevador",
                        "Usar o elevador para chegar mais depressa",
                        "Esconder-te debaixo da cama"
                    ],
                    correta: "Usar sempre as escadas e nunca o elevador"
                },
                {
                    id: 205,
                    tipo: "lacuna",
                    pergunta: "Num incêndio com muito fumo, deves proteger a boca e o nariz com um pano ________.",
                    imagemPergunta: "img/incendio_escadas.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["húmido", "seco", "de papel"],
                    correta: "húmido"
                },
                {
                    id: 206,
                    tipo: "padrao",
                    pergunta: "Em caso de cheias ou inundações dentro de casa,\n qual é a medida mais segura?",
                    imagemPergunta: "img/cheias_inundacao.jpg",
                    dica: "A água conduz eletricidade e pode subir rapidamente nos pisos baixos.",
                    opcoes: [
                        "Procurar um lugar alto e afastar-te de tomadas e eletrodomésticos",
                        "Brincar na água acumulada na rua",
                        "Ligar todos os aparelhos elétricos"
                    ],
                    correta: "Procurar um lugar alto e afastar-te de tomadas e eletrodomésticos"
                },
                {
                    id: 207,
                    tipo: "padrao",
                    pergunta: "Nos dias de temperaturas muito baixas (frio intenso),\n como te deves proteger?",
                    imagemPergunta: "img/frio_roupa.jpg",
                    dica: "Várias camadas ajudam a manter o calor do corpo.",
                    opcoes: [
                        "Vestir roupa adequada por camadas e beber bebidas quentes",
                        "Sair à rua de manga curta nas horas mais frias",
                        "Não beber líquidos durante todo o dia"
                    ],
                    correta: "Vestir roupa adequada por camadas e beber bebidas quentes"
                },
                {
                    id: 208,
                    tipo: "dupla-opcao",
                    pergunta: "Atravessar a passadeira a olhar para o telemóvel é um...",
                    imagemPergunta: "img/risco_telemovel_rua.jpg",
                    dica: "Na rua precisamos de toda a atenção para ver e ouvir os carros.",
                    opcoes: ["Comportamento seguro", "Comportamento de risco"],
                    correta: "Comportamento de risco"
                },
                {
                    id: 209,
                    tipo: "dupla-opcao",
                    pergunta: "Lavar bem as mãos e os alimentos crus antes das refeições é um...",
                    imagemPergunta: "img/lavar_maos.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Comportamento seguro", "Comportamento de risco"],
                    correta: "Comportamento seguro"
                },
                {
                    id: 210,
                    tipo: "dupla-opcao",
                    pergunta: "Comer um iogurte ou ovos fora do prazo de validade:",
                    imagemPergunta: "img/alimento_estragado.jpg",
                    dica: "Alimentos estragados podem causar uma intoxicação alimentar.",
                    opcoes: ["Comportamento seguro", "Comportamento de risco"],
                    correta: "Comportamento de risco"
                },
                {
                    id: 211,
                    tipo: "dupla-opcao",
                    pergunta: "Usar uma faca para partir fruta com a ajuda e vigilância de um adulto:",
                    imagemPergunta: "img/ajuda_adulto_cozinha.jpg",
                    dica: "Com a supervisão de um adulto aprendemos a usar os utensílios em segurança.",
                    opcoes: ["Comportamento seguro", "Comportamento de risco"],
                    correta: "Comportamento seguro"
                },
                {
                    id: 212,
                    tipo: "dupla-opcao",
                    pergunta: "Partilhar a escova de dentes ou o pente com os colegas:",
                    imagemPergunta: "img/higiene_pessoal.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["Comportamento seguro", "Comportamento de risco"],
                    correta: "Comportamento de risco"
                },
                {
                    id: 213,
                    tipo: "padrao",
                    pergunta: "O que significa encontrar um aviso de <span class='destaque-fundo'>Água não potável</span> junto a uma fonte?",
                    imagemPergunta: "img/agua_nao_potavel.jpg",
                    dica: "Água imprópria para consumo contém micróbios que fazem mal à saúde.",
                    opcoes: [
                        "Que essa água não pode ser bebida porque faz mal à saúde",
                        "Que a água está muito gelada",
                        "Que a água serve apenas para fazer sumo"
                    ],
                    correta: "Que essa água não pode ser bebida porque faz mal à saúde"
                },
                {
                    id: 214,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes alimentos <span class='destaque-texto-vermelho'>NÃO</span> deves comer para evitar ficar doente?",
                    dica: "Observa com atenção o aspeto dos alimentos.",
                    opcoesImagem: [
                        { img: "img/limao_bolor.jpg", alt: "Fruta com bolor", valor: "Fruta com bolor" },
                        { img: "img/bananas_frescas.jpg", alt: "Bananas frescas", valor: "Bananas frescas" },
                        { img: "img/pao_fresco.jpg", alt: "Pão fresco", valor: "Pão fresco" }
                    ],
                    correta: "Fruta com bolor"
                },
                {
                    id: 215,
                    tipo: "lacuna",
                    pergunta: "Antes de comprar um alimento no supermercado, devemos verificar sempre o prazo de ________.",
                    imagemPergunta: "img/prazo_validade.jpg",
                    dica: "Indica até que dia o alimento está em boas condições para ser consumido.",
                    opcoes: ["validade", "fabricação da loja", "entrega"],
                    correta: "validade"
                },
                {
                    id: 216,
                    tipo: "dupla-opcao",
                    pergunta: "Utilizar o telemóvel ou tablet durante muitas horas seguidas prejudica a visão, o sono e a saúde.",
                    imagemPergunta: "img/risco_telemovel_sofa.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 217,
                    tipo: "padrao",
                    pergunta: "Nos dias de calor muito intenso no verão, que cuidado deves ter?",
                    imagemPergunta: "img/calor_hidratacao.jpg",
                    dica: "O corpo perde muita água com o suor.",
                    opcoes: [
                        "Beber muita água e evitar o sol nas horas de maior calor",
                        "Vestir casacos grossos de lã",
                        "Correr ao sol ao meio-dia"
                    ],
                    correta: "Beber muita água e evitar o sol nas horas de maior calor"
                },
                {
                    id: 218,
                    tipo: "ordenar",
                    pergunta: "Ordena a sequência correta de atuação quando começa um sismo na sala de aula.",
                    dica: "Primeiro baixas-te, depois proteges a cabeça e por fim aguardas que passe.",
                    itens: [
                        { texto: "Baixar junto ao chão", img: "img/sismo_protecao.jpg" },
                        { texto: "Proteger a cabeça debaixo da mesa", img: "img/sismo_protecao.jpg" },
                        { texto: "Aguardar até o abalo terminar", img: "img/sismo_protecao.jpg" }
                    ],
                    correta: "Baixar junto ao chão | Proteger a cabeça debaixo da mesa | Aguardar até o abalo terminar"
                },
                {
                    id: 219,
                    tipo: "dupla-opcao",
                    pergunta: "Podemos mexer livremente em produtos de limpeza e fósforos porque têm cores bonitas.",
                    imagemPergunta: "img/produtos_limpeza.jpg",
                    dica: "Os produtos de limpeza são tóxicos e os fósforos podem provocar incêndios.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 220,
                    tipo: "lacuna",
                    pergunta: "Os objetos de higiene pessoal, como a escova de dentes ou o pente, são de uso ________ e não se partilham.",
                    imagemPergunta: "img/higiene_pessoal.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["individual", "coletivo", "público"],
                    correta: "individual"
                }
            ]
        },

        /* =========================================================
           NÍVEL 3: SÍMBOLOS INFORMATIVOS (20 QUESTÕES)
           ========================================================= */
        {
            id: 3,
            titulo: "Símbolos Informativos",
            subtitulo: "Ler etiquetas, embalagens e aparelhos",
            icone: "img/nivel3_simbolos.svg",
            corClasse: "bg-laranja",
            numQuestoes: 10,
            perguntas: [
                {
                    id: 301,
                    tipo: "padrao",
                    pergunta: "Para que servem os <span class='destaque-badge'>símbolos informativos</span> que aparecem nas embalagens e nas etiquetas?",
                    imagemPergunta: "img/caixa_simbolos.jpg",
                    dica: "Com um simples desenho percebemos logo como usar ou reciclar um produto.",
                    opcoes: [
                        "Dar informações rápidas sobre a utilização e segurança do produto",
                        "Servir apenas para decorar as caixas",
                        "Indicar o preço do produto na loja"
                    ],
                    correta: "Dar informações rápidas sobre a utilização e segurança do produto"
                },
                {
                    id: 302,
                    tipo: "padrao",
                    pergunta: "O que significa o símbolo com a cara de um bebé e <span class='destaque-badge'>0-3</span> riscado na caixa de um brinquedo?",
                    imagemPergunta: "img/simbolo_0_3.jpg",
                    dica: "Os brinquedos com peças muito pequenas podem ser engolidos pelos bebés.",
                    opcoes: [
                        "Não aconselhado a crianças menores de 3 anos",
                        "Brinquedo próprio apenas para bebés",
                        "Pode ser lavado na máquina a 3 graus"
                    ],
                    correta: "Não aconselhado a crianças menores de 3 anos"
                },
                {
                    id: 303,
                    tipo: "padrao",
                    pergunta: "O que indica o símbolo verde formado por três setas em triângulo?",
                    imagemPergunta: "img/simbolo_reciclar.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Que o material pode ser reciclado",
                        "Que o produto é venenoso",
                        "Que não se pode molhar"
                    ],
                    correta: "Que o material pode ser reciclado"
                },
                {
                    id: 304,
                    tipo: "padrao",
                    pergunta: "O que significa a marca <span class='destaque-badge'>CE</span> impressa na caixa de um brinquedo ou aparelho?",
                    imagemPergunta: "img/simbolo_ce.jpg",
                    dica: "As letras significam Conformidade Europeia.",
                    opcoes: [
                        "Que respeita as normas de segurança exigidas pela União Europeia",
                        "Que foi fabricado numa escola",
                        "Que funciona sem pilhas"
                    ],
                    correta: "Que respeita as normas de segurança exigidas pela União Europeia"
                },
                {
                    id: 305,
                    tipo: "padrao",
                    pergunta: "Nas etiquetas da roupa, o que significa o símbolo de um recipiente com água?",
                    imagemPergunta: "img/simbolo_lavar.jpg",
                    dica: "É uma tina com água que indica como limpar a peça de roupa.",
                    opcoes: [
                        "Pode ser lavado na máquina ou em água",
                        "Não se pode lavar",
                        "Deve ser passado a ferro muito quente"
                    ],
                    correta: "Pode ser lavado na máquina ou em água"
                },
                {
                    id: 306,
                    tipo: "padrao",
                    pergunta: "Nas etiquetas da roupa, o que significa o desenho de um ferro de engomar?",
                    imagemPergunta: "img/simbolo_ferro.jpg",
                    dica: { tipo: "highlight" },
                    opcoes: [
                        "Que a peça de roupa pode ser passada a ferro",
                        "Que a peça de roupa é à prova de fogo",
                        "Que deve ser guardada no congelador"
                    ],
                    correta: "Que a peça de roupa pode ser passada a ferro"
                },
                {
                    id: 307,
                    tipo: "padrao",
                    pergunta: "Quando vês o símbolo <span class='destaque-amarelo'>Ecoponto Amarelo</span> num pacote de leite ou garrafa de plástico,\n o que deves fazer?",
                    imagemPergunta: "img/simbolo_ecoponto_amarelo.jpg",
                    dica: "O ecoponto amarelo destina-se às embalagens de plástico e metal.",
                    opcoes: [
                        "Colocar a embalagem vazia no ecoponto amarelo",
                        "Deitar a embalagem no caixote do papel",
                        "Deixar a embalagem no chão do recreio"
                    ],
                    correta: "Colocar a embalagem vazia no ecoponto amarelo"
                },
                {
                    id: 308,
                    tipo: "padrao",
                    pergunta: "Nos alimentos, o que indica o símbolo verde com uma folha e a palavra\n <span class='destaque-fundo'>Biológico</span> ou <span class='destaque-fundo'>Orgânico</span>?",
                    imagemPergunta: "img/simbolo_organico.jpg",
                    dica: "Mostra que o alimento foi produzido respeitando a natureza.",
                    opcoes: [
                        "Produto de origem natural / agricultura biológica",
                        "Alimento que contém muito açúcar",
                        "Embalagem que não se pode abrir"
                    ],
                    correta: "Produto de origem natural / agricultura biológica"
                },
                {
                    id: 309,
                    tipo: "padrao",
                    pergunta: "Num comando ou aparelho eletrónico,\n para que serve o botão com um círculo aberto e um traço vertical no topo?",
                    imagemPergunta: "img/simbolo_ligar.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: [
                        "Ligar e desligar o aparelho",
                        "Aumentar o volume do som",
                        "Apagar todos os ficheiros"
                    ],
                    correta: "Ligar e desligar o aparelho"
                },
                {
                    id: 310,
                    tipo: "padrao",
                    pergunta: "Num leitor de música ou vídeo,\n o que significa o símbolo com duas barras verticais paralelas?",
                    imagemPergunta: "img/simbolo_pausa.jpg",
                    dica: "Serve para interromper temporariamente o vídeo ou a música.",
                    opcoes: [
                        "Colocar em pausa",
                        "Avançar para o fim",
                        "Desligar a tomada"
                    ],
                    correta: "Colocar em pausa"
                },
                {
                    id: 311,
                    tipo: "padrao",
                    pergunta: "O que indica o símbolo de um copo e um garfo nas embalagens ou recipientes de plástico?",
                    imagemPergunta: "img/simbolo_alimentar.jpg",
                    dica: "Aparece em caixas de lanche e garrafas reutilizáveis.",
                    opcoes: [
                        "Material próprio e seguro para estar em contacto com alimentos",
                        "Objeto que só pode ser usado em restaurantes",
                        "Material que se parte facilmente"
                    ],
                    correta: "Material próprio e seguro para estar em contacto com alimentos"
                },
                {
                    id: 312,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes símbolos encontras no comando da televisão para iniciar um vídeo?",
                    dica: "É o triângulo apontado para a direita (Play).",
                    opcoesImagem: [
                        { img: "img/simbolo_play.jpg", alt: "Símbolo Play", valor: "Triângulo de iniciar" },
                        { img: "img/simbolo_ferro.jpg", alt: "Ferro de engomar", valor: "Ferro de engomar" },
                        { img: "img/simbolo_0_3.jpg", alt: "Proibido menores de 3 anos", valor: "Proibido 0-3" }
                    ],
                    correta: "Triângulo de iniciar"
                },
                {
                    id: 313,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes símbolos encontras na etiqueta interior de uma camisola?",
                    dica: { tipo: "highlight" },
                    opcoesImagem: [
                        { img: "img/simbolo_ferro.jpg", alt: "Passar a ferro", valor: "Passar a ferro" },
                        { img: "img/simbolo_ligar.jpg", alt: "Ligar e desligar", valor: "Ligar e desligar" },
                        { img: "img/simbolo_ecoponto_amarelo.jpg", alt: "Ecoponto amarelo", valor: "Ecoponto amarelo" }
                    ],
                    correta: "Passar a ferro"
                },
                {
                    id: 314,
                    tipo: "opcoes-imagem",
                    pergunta: "Qual destes símbolos <span class='destaque-texto-vermelho'>alerta</span> que um brinquedo tem peças pequenas perigosas para bebés?",
                    dica: "Procura o círculo vermelho com um traço diagonal.",
                    opcoesImagem: [
                        { img: "img/simbolo_0_3.jpg", alt: "Não aconselhado 0-3 anos", valor: "Não aconselhado 0-3 anos" },
                        { img: "img/simbolo_reciclar.jpg", alt: "Reciclável", valor: "Reciclável" },
                        { img: "img/simbolo_alimentar.jpg", alt: "Uso alimentar", valor: "Uso alimentar" }
                    ],
                    correta: "Não aconselhado 0-3 anos"
                },
                {
                    id: 315,
                    tipo: "dupla-opcao",
                    pergunta: "Os <span class='destaque-badge'>símbolos informativos</span> ajudam-nos a utilizar e a cuidar dos produtos com segurança e responsabilidade.",
                    imagemPergunta: "img/caixa_simbolos.jpg",
                    dica: "Por isso aparecem em brinquedos, roupas, alimentos e aparelhos.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Verdadeiro"
                },
                {
                    id: 316,
                    tipo: "dupla-opcao",
                    pergunta: "Um brinquedo com o símbolo <span class='destaque-amarelo'>0-3</span> riscado é seguro para oferecer a um bebé de 1 ano.",
                    imagemPergunta: "img/simbolo_0_3.jpg",
                    dica: { tipo: "50-50" },
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 317,
                    tipo: "lacuna",
                    pergunta: "Para saber se uma camisola pode ir à máquina de lavar, devo consultar a ________ da roupa.",
                    imagemPergunta: "img/simbolo_lavar.jpg",
                    dica: "Costuma estar cosida na parte interior da peça.",
                    opcoes: ["etiqueta", "manga", "gola exterior"],
                    correta: "etiqueta"
                },
                {
                    id: 318,
                    tipo: "lacuna",
                    pergunta: "Quando termino de ver televisão, carrego no símbolo de ________ para desligar o aparelho.",
                    imagemPergunta: "img/simbolo_ligar.jpg",
                    dica: "Ajuda também a poupar energia elétrica.",
                    opcoes: ["ligar e desligar", "passar a ferro", "reciclar"],
                    correta: "ligar e desligar"
                },
                {
                    id: 319,
                    tipo: "dupla-opcao",
                    pergunta: "O símbolo do <span class='destaque-amarelo'>ecoponto amarelo</span> indica que\n a embalagem deve ser colocada no contentor do lixo comum.",
                    imagemPergunta: "img/simbolo_ecoponto_amarelo.jpg",
                    dica: "Deve ir para o contentor amarelo da reciclagem.",
                    opcoes: ["Verdadeiro", "Falso"],
                    correta: "Falso"
                },
                {
                    id: 320,
                    tipo: "padrao",
                    pergunta: "Onde podes encontrar o símbolo do copo e do garfo?",
                    imagemPergunta: "img/simbolo_alimentar.jpg",
                    dica: "Indica que o recipiente não liberta substâncias tóxicas na comida.",
                    opcoes: [
                        "Em lancheiras, garrafas de água e embalagens de alimentos",
                        "Nas etiquetas das sapatilhas",
                        "Nos comandos da televisão"
                    ],
                    correta: "Em lancheiras, garrafas de água e embalagens de alimentos"
                }
            ]
        },
		
/* =========================================================
           NÍVEL 4: DESAFIO GERAL (EQUILIBRADO PELOS 3 TEMAS)
           ========================================================= */
        {
            id: 4,
            titulo: "Desafio Guardião",
            subtitulo: "Missão mista de todos os temas",
            icone: "img/nivel4_desafio.svg",
            corClasse: "bg-vermelho",
            numQuestoes: 10, 
            perguntas: []
        }
    ]
};

// Cria 6 rondas equilibradas de 10 questões (60 no total = 20 de cada nível)
// Permite jogar 6 vezes seguidas com questões diferentes e equilíbrio temático!
(function prepararNivelEquilibrado() {
    const baralhar = (lista) => [...lista].sort(() => Math.random() - 0.5);

    const n1 = baralhar(CONFIG_JOGO.niveis[0].perguntas);
    const n2 = baralhar(CONFIG_JOGO.niveis[1].perguntas);
    const n3 = baralhar(CONFIG_JOGO.niveis[2].perguntas);

    // Distribuição por ronda: 2 rondas (4+3+3), 2 rondas (3+4+3) e 2 rondas (3+3+4) = 20 de cada nível
    const distribuicaoRondas = [
        [4, 3, 3],
        [3, 4, 3],
        [3, 3, 4],
        [4, 3, 3],
        [3, 4, 3],
        [3, 3, 4]
    ];

    let idx1 = 0, idx2 = 0, idx3 = 0;
    const poolEquilibrado = [];

    distribuicaoRondas.forEach(([q1, q2, q3]) => {
        poolEquilibrado.push(
            ...n1.slice(idx1, idx1 + q1),
            ...n2.slice(idx2, idx2 + q2),
            ...n3.slice(idx3, idx3 + q3)
        );
        idx1 += q1;
        idx2 += q2;
        idx3 += q3;
    });

    CONFIG_JOGO.niveis[3].perguntas = poolEquilibrado;
})();
