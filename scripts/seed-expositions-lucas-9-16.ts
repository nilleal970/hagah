import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Lucas',
    chapter: 9,
    section_order: 1,
    section_title: 'O Envio Apostólico e o Rosto Rumo a Jerusalém: A Transfiguração, o Custo do Discipulado e a Firmeza da Missão',
    verse_range: '1-62',
    biblical_text: 'Investidura dos Doze com autoridade sobre enfermidades e espíritos imundos, enviados sem excesso de bagagem material a proclamar o Reino; sobressalto e perplexidade do tetrarca Herodes diante da fama crescente de Jesus; retiro para Betsaida seguido pela multidão faminta, culminando na multiplicação compassiva de cinco pães e dois peixes com doze cestos de sobras; interrogatório em oração solitária com a confissão de Pedro declarando-O como o Cristo de Deus; anúncio explícito do sofrimento, morte e ressurreição, seguido pela regra da negação do próprio ego para tomar a cruz a cada dia; teofania da Transfiguração no monte alto com Moisés e Elias falando sobre o Seu êxodo futuro, ofuscando a proposta imprudente de Pedro por tendas perante a voz paternal na nuvem; descida com a libertação de um jovem epilético ante a impotência dos companheiros; segundo anúncio da traição; disputa interna sobre grandeza desarmada pelo acolhimento de uma criança; tolerância perante quem atua em Seu nome sem pertencer ao grupo estreito; firme resolução de caminhar para Jerusalém, repreendendo o ímpeto vingativo de Tiago e João contra uma aldeia samaritana inóspita; e diálogos cortantes sobre o custo inadiável do seguimento para os que hesitam diante de apegos e despedidas mundanas.',
    exposition: 'Lucas 9 constitui o divisor de águas do Evangelho através da inflexão geográfica e teológica rumo à Paixão (Lucas 9:51). A Transfiguração reinterpreta a cruz como o novo êxodo libertador selado pela Lei e pelos Profetas; a recusa em retaliar a aldeia inóspita desmantela tentações de fanatismo religioso e confirma que a autoridade do Messias opera estritamente pelo amor perseverante e pela fidelidade despojada.',
    life_application: 'Assuma os seus deveres com determinação inabalável sem se deixar distrair por ressentimentos ou desculpas procrastinadoras. Aprenda a abrir mão de desejos de vingança quando sofrer rejeições, mantendo o coração focado na edificação da paz e no cumprimento dos seus compromissos éticos.'
  },
  {
    book: 'Lucas',
    chapter: 10,
    section_order: 1,
    section_title: 'A Missão dos Setenta e o Bom Samaritano: A Urgência da Colheita, o Amor ao Próximo e a Melhor Parte',
    verse_range: '1-42',
    biblical_text: 'Designação e envio de setenta e dois mensageiros aos pares como cordeiros entre lobos, ordenando desapego material e bênçãos de paz sobre os lares que os acolherem; advertência serena às cidades de Corazim, Betsaida e Cafarnaum por sua indiferença ante os sinais prodigiosos; regresso jubiloso dos enviados celebrando o recuo das forças opressoras, redirecionado para a alegria sublime de terem seus nomes inscritos nos céus; oração de júbilo messiânico louvando a sabedoria divina manifesta aos simples; questionamento insidioso de um jurista sobre a herança da vida eterna e a definição de quem é o próximo, elucidada pela parábola do Bom Samaritano que socorre com misericórdia ativa e recursos próprios um homem agredido à beira da estrada após o abandono pelo sacerdote e pelo levita; e acolhimento na residência de Betânia onde o serviço atarefado e ansioso de Marta é contrastado com a atenção atenta e serena de Maria aos pés do Mestre, consagrada como a melhor escolha que não lhe será retirada.',
    exposition: 'O capítulo 10 descentraliza a missão institucional ao investir setenta e dois leigos na proclamação do Reino e subverte o conceito étnico de proximidade através do Bom Samaritano. A ortopraxia compassiva de um estrangeiro marginalizado supera o culto ritual desprovido de caridade, enquanto o episódio doméstico em Betânia estabelece que o ativismo desordenado deve obrigatoriamente submeter-se à escuta atenta da Palavra.',
    life_application: 'Não limite a sua solidariedade a grupos fechados de afinidade ou crença; estenda socorro prático a quem se encontra fragilizado à sua volta. Saiba equilibrar a responsabilidade das suas tarefas rotineiras com momentos indispensáveis de serenidade e reflexão interior.'
  },
  {
    book: 'Lucas',
    chapter: 11,
    section_order: 1,
    section_title: 'A Pedagogia da Oração e a Lâmpada Interior: O Pai-Nosso, a Derrota do Maligno e a Condenação da Hipocrisia',
    verse_range: '1-54',
    biblical_text: 'Instrução orante motivada pela observação atenta dos discípulos instituindo a oração do Pai-Nosso, enfatizando a santificação do Nome, a vinda do Reino, o pão do sustento diário, a remissão de faltas e o amparo contra tentações; parábola do vizinho inoportuno na meia-noite fundamentando a perseverança nas súplicas, com a promessa de que o Pai celeste concede o Espírito Santo aos que pedem com confiança; refutação lógica à alegação preconceituosa de expulsar opressões pelo conluio com Belzebu, declarando o dedo de Deus atuante no meio do povo; exaltação aos que ouvem e praticam a mensagem divina acima do privilégio biológico de maternidade; advertência à geração curiosa que exige sinais sensacionais, oferecendo unicamente o sinal profético de Jonas e a sabedoria superior a Salomão; metáfora da candeia interior que ilumina o corpo pela inteireza dos olhos da consciência; e denúncia vigorosa durante refeição com líderes religiosos, condenando o rigor no dízimo de hortaliças enquanto desprezam a justiça e o amor paternal, fechando o acesso ao saber com imposição de fardos insuportáveis.',
    exposition: 'Lucas 11 estrutura a oração como o oxigênio essencial do discipulado e confere ao dom do Espírito Santo o ápice da benevolência divina. A contenda em torno dos exorcismos estabelece que a presença do Reino desmantela as tiranias do mal sem conluios espúrios, sentenciando que a preservação de aparências exteriores de erudição religiosa é inútil quando a luz da consciência moral se encontra corrompida pela rapina e pela hipocrisia.',
    life_application: 'Persevere em oração sincera sem ansiedade, confiando na providência atenta de Deus para a sua vida cotidiana. Faça um exame ético constante das suas motivações, zelando pela transparência interior e recusando posturas de arrogância ou julgamento implacável contra terceiros.'
  },
  {
    book: 'Lucas',
    chapter: 12,
    section_order: 1,
    section_title: 'O Rico Insensato e a Providência do Pai: O Fermento Denunciado, o Tesouro Celestial e a Prontidão dos Servos',
    verse_range: '1-59',
    biblical_text: 'Advertência urgente perante multidões imensas contra a hipocrisia dos dirigentes, lembrando que tudo o que jaz oculto será revelado sob a luz; exortação a não temer os que matam o corpo mas não ferem a alma, recordando o valor humano inestimável perante o Criador que conta até os cabelos da cabeça; recusa a atuar como juiz civil de partilhas patrimoniais, seguida pela parábola do Rico Insensato que planeia acumular celeiros para comodismo egoísta e tem a sua alma requerida naquela mesma noite, sendo indigente para com Deus; consolação sublime desfazendo a ansiedade por alimento e vestimentas através do desvelo paternal visível nos corvos e nos lírios ornados com beleza superior a Salomão; orientação a buscar prioritariamente o Reino celestial para que tudo o mais seja provido, acumulando tesouros inesgotáveis nos céus; exortação à vigilância de servos com cinturões ajustados e candeias acesas aguardando o senhor regressar das bodas; advertência sobre a severidade de prestação de contas do administrador com base no saber recebido; consciência das divisões dolorosas decorrentes da verdade radical; e o imperativo de discernir com lucidez os sinais dos tempos e de se reconciliar pacificamente com o adversário.',
    exposition: 'O capítulo 12 formula uma das mais lúcidas críticas bíblicas à idolatria do capital e ao consumismo que confunde posse material com segurança ontológica. A parábola dos celeiros desmascara a autoilusão do indivíduo que acumula para si ignorando a brevidade da vida e a solidariedade comunitária; a providência manifesta na natureza não patrocina o ócio, mas liberta a mente humana do pânico angustiante para a vigilância atenta.',
    life_application: 'Não permita que o acúmulo material de bens ou a busca desenfreada por status ditem as prioridades da sua existência. Confie no amparo da providência cumprindo as suas tarefas diárias com integridade, vivendo em paz com as pessoas e praticando a generosidade com desprendimento.'
  },
  {
    book: 'Lucas',
    chapter: 13,
    section_order: 1,
    section_title: 'O Chamado à Conversão e a Porta Estreita: A Figueira Paciente, a Mulher Curada e o Lamento sobre a Capital',
    verse_range: '1-35',
    biblical_text: 'Refutação à mentalidade simplista que interpretava tragédias históricas (os galileus assassinados por Pilatos e os mortos pela queda da torre de Siloé) como punição de pecados extraordinários, advertindo todos sobre a urgência de genuína conversão pessoal; parábola da figueira infrutífera no pomar onde o agricultor intercede com paciência por mais um ano de adubação e cuidados antes da sentença de corte; libertação e endireitamento imediato de uma mulher oprimida por enfermidade há dezoito anos na sinagoga em dia de sábado, desmascarando a indignação do chefe religioso ao resgatar uma filha de Abraão como prioridade sagrada; parábolas sobre o vigor germinativo do grão de mostarda e a capacidade transformadora do fermento na massa; advertência perante a indagação sobre o número de salvos, conclamando ao esforço firme para entrar pela porta estreita perante o risco de exclusão por presunção complacente; inclusão de povos de todas as latitudes celestes no banquete dos patriarcas; advertência corajosa a Herodes qualificado como raposa matreira; e o comovente lamento profético sobre Jerusalém que recusa ser acolhida como pintainhos sob as asas da ave materna.',
    exposition: 'Lucas 13 desmantela teologias moralistas de retribuição automática que usam calamidades alheias para legitimar arrogância espiritual. A paciência misericordiosa do vinhateiro concede o tempo de graça indispensável à frutificação ética; o desencarceramento da mulher encurvada no sábado reafirma que o culto autêntico celebra a libertação integral do ser humano, ao passo que a porta estreita sentencia que intimidade meramente formal com o Nome não substitui a prática efetiva da justiça.',
    life_application: 'Não faça julgamentos precipitados sobre a vida ou os infortúnios alheios, mas aproveite o momento presente para corrigir seus próprios erros e renovar seus compromissos morais. Seja um agente de restauração que ajuda a levantar quem está sobrecarregado pelas dificuldades da vida.'
  },
  {
    book: 'Lucas',
    chapter: 14,
    section_order: 1,
    section_title: 'A Hospitalidade Graciosa e o Banquete Celestial: O Hidrópico Curado, os Convidados Relutantes e o Cálculo da Torre',
    verse_range: '1-35',
    biblical_text: 'Banquete de sábado na residência de um líder fariseu sob observação severa, curando sem hesitação um homem acometido de hidropisia ao indagar sobre o socorro devido a um filho ou animal caído em poço; conselho pedagógico aos convidados para que escolham os últimos assentos nas celebrações a fim de evitarem a humilhação do rebaixamento, consagrando o princípio de que quem se humilha será exaltado; recomendação revolucionária ao anfitrião para que ofereça banquetes não a familiares ou amigos abastados visando retribuição recíproca, mas aos empobrecidos, aleijados, coxos e cegos que nada têm para compensar, prometendo recompensa na ressurreição dos justos; parábola da Grande Ceia onde os convidados de primeira hora recusam o chamado com pretextos banais de patrimônio, negócios e conveniências pessoais, ensejando a ordem do senhor para preencher a sala com os marginalizados das ruas e das estradas; e o solene discurso às multidões sobre o cálculo rigoroso das despesas da torre e a capacidade de guerra antes de assumir o discipulado, ilustrando a tragédia do sal que perde o seu sabor distintivo.',
    exposition: 'O capítulo 14 subverte a ordem social baseada na reciprocidade de favores entre classes favorecidas, propondo uma convivialidade inclusiva espelhada na generosidade de Deus. A parábola do grande banquete evidencia que a presunção e a ocupação desmedida com bens materiais alienam os primeiros convocados da graça divina; as analogias da construção e do exército exigem lucidez reflexiva antes da adesão ao Reino, afastando o discipulado inconsequente.',
    life_application: 'Pratique a solidariedade sem esperar retribuições materiais, elogios ou favores em troca, dedicando atenção especial a quem não tem como recompensar os seus gestos. Calcule com seriedade os compromissos éticos e profissionais que assume, cumprindo o seu papel com fidelidade para não perder a sua credibilidade moral.'
  },
  {
    book: 'Lucas',
    chapter: 15,
    section_order: 1,
    section_title: 'A Trilogia da Alegria e da Graça Paternal: A Ovelha Resgatada, a Moeda Achada e o Abraço ao Filho Pródigo',
    verse_range: '1-32',
    biblical_text: 'Murmuração hostil de fariseus e escribas diante do acolhimento afetuoso e das refeições compartilhadas por Jesus com cobradores de impostos e marginalizados; parábola do pastor que abandona noventa e nove ovelhas no descampado para percorrer os montes até encontrar a desgarrada, trazendo-a aos ombros em festa e celebrando com vizinhos o júbilo nos céus por um pecador arrependido; parábola da mulher que acende a candeia, varre diligentemente a casa inteira e busca com persistência a dracma perdida até encontrá-la, convocando a comunidade para partilhar de sua alegria; e a monumental parábola do Pai Misericordioso cujo filho mais moço exige antecipadamente a herança para dissipar tudo com devassidão em terra distante, provando fome e cuidando de porcos até cair em si e regressar contrito pedindo o lugar de um jornaleiro, sendo acolhido à distância pela corrida do pai amoroso com abraço, beijo, vestimenta de honra, anel, sandálias e banquete festivo; contrastado com o ressentimento ciumento e amargo do filho mais velho que recusa festejar a recuperação do irmão, convidado pelo pai à consciência fraterna de que tudo o que é do pai lhe pertence, mas era mister celebrar a vida daquele que estava morto e reviveu.',
    exposition: 'Lucas 15 é o coração soteriológico do terceiro Evangelho, desnudando a essência da natureza de Deus como amor incondicional que toma a iniciativa de resgatar o perdido. O clímax na figura do irmão mais velho expõe a perversidade da justiça própria meritocrática que obedece por obrigação mercantil sem jamais compreender o coração do Pai; a celebração da graça estabelece que a alegria restauradora supera qualquer cálculo legalista.',
    life_application: 'Elimine da sua mente o espírito de ressentimento, ciúme ou superioridade moral perante as quedas e recomeços de outras pessoas. Aprenda a perdoar de coração aberto e comemore genuinamente a recuperação, a maturidade e a volta por cima dos que se reergueram de caminhos errados.'
  },
  {
    book: 'Lucas',
    chapter: 16,
    section_order: 1,
    section_title: 'A Mordomia Responsável e o Abismo Escatológico: O Administrador Sagaz, o Senhorio de Mamon e o Rico com Lázaro',
    verse_range: '1-31',
    biblical_text: 'Parábola do feitor infiel acusado de dissipar patrimônio alheio, que perante a iminência de demissão atua com habilidade reduzindo as notas promissórias de azeite e trigo dos devedores para garantir acolhimento social, elogiado por sua sagacidade prática ao lidar com o futuro; exortação a canalizar recursos temporais para fins que edifiquem relações e bens perenes, estabelecendo o axioma de que a fidelidade no pouco determina a confiabilidade nas grandes responsabilidades e afirmando a impossibilidade absoluta de submissão simultânea a dois senhores: a Deus e a Mamon; zombaria dos fariseus avarentos desmascarada pela proclamação de que o elevado entre humanos pode ser abominação aos olhos divinos; validade irrevogável da Lei e dos Profetas unida à firmeza da fidelidade conjugal; e a história dramática do homem opulento vestido de púrpura e linho fino em festas diárias contrastado com Lázaro, mendigo coberto de chagas faminto junto ao portão lambido por cães; morte de ambos e inversão radical de destinos onde o pobre repousa no seio acolhedor de Abraão e o opulento padece tormentos sem direito a uma gota de água pelo abismo intransponível criado pelo egoísmo terreno, tendo seu pedido de envio de sinais a seus irmãos negado pela suficiência de Moisés e dos Profetas.',
    exposition: 'O capítulo 16 conecta a ética económica à destinação escatológica irrevogável do ser humano. A parábola do administrador elogia a perspicácia que antecipa o desfecho da existência; a cena do rico e Lázaro denuncia a cegueira indiferente que convive com a miséria extrema no próprio portão sem erguer um dedo, revelando que a recusa da compaixão solidária produz um abismo ontológico intransponível que nenhuma teologia tardia pode reparar.',
    life_application: 'Utilize os seus recursos financeiros, habilidades e influência para promover o alívio das necessidades humanas e a dignidade ao seu redor. Não viva indiferente ao sofrimento que se apresenta perto de você, sabendo que as oportunidades de praticar a solidariedade pertencem ao presente.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'lucas' OR book = 'Lucas') AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  for (const exp of expositions) {
    deleteStmt.run(exp.chapter);
    insertStmt.run(
      exp.book, exp.chapter, exp.section_order, exp.section_title, exp.verse_range,
      exp.biblical_text, exp.exposition, exp.life_application
    );
    console.log(`✓ Lucas ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 9 a 16 de Lucas...');
seed();
console.log('Segundo lote de Lucas concluído com êxito!');
