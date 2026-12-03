import Database from 'better-sqlite3';
import path from 'path';

// 1. Conexão com o banco de dados SQLite
const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

interface ExpositionSection {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

// 2. Dados exegéticos e expositivos calibrados individualmente para Êxodo 1 a 20
const exodoPrimeiraMetade: ExpositionSection[] = [
  // Êxodo 1
  {
    book: 'Êxodo',
    chapter: 1,
    section_order: 1,
    section_title: 'A Opressão no Egito e a Coragem Piedosa das Parteiras',
    verse_range: '1-22',
    biblical_text: 'Um novo faraó que não conhecia José escraviza Israel sob rigor com argamassa e tijolos; ordena a morte dos bebês masculinos, mas as parteiras Sifrá e Puá temem a Deus e preservam os meninos com vida.',
    exposition: 'A opressão tirânica do império tenta frustrar as promessas patriarcais de multiplicação. A desobediência civil santa das parteiras demonstra que o temor reverente ao Deus criador sobrepõe-se a decretos estatais desumanos, sendo honrado por Deus com famílias abençoadas.',
    life_application: 'Quando as pressões do mundo exigirem concessões morais ou ações injustas, tema a Deus acima de tudo. A coragem de defender a vida e a verdade sempre será honrada pelo Senhor.'
  },

  // Êxodo 2
  {
    book: 'Êxodo',
    chapter: 2,
    section_order: 1,
    section_title: 'O Cesto no Nilo, a Formação de Moisés e a Fuga para Midiã',
    verse_range: '1-25',
    biblical_text: 'Moisés é escondido em um cesto de juncos no Nilo pela fé materna, encontrado e adotado pela filha de Faraó; adulto, tenta libertar um hebreu pela força carnal matando um egípcio, foge para o deserto de Midiã e Deus ouve o gemido do Seu povo.',
    exposition: 'Deus usa ironicamente a própria casa do opressor para financiar e educar o futuro libertador. A tentativa precipitada de Moisés de agir pelas próprias mãos resulta em exílio de quarenta anos no deserto, forja essencial onde o orgulho é quebrado e o pastor paciente é moldado.',
    life_application: 'Não force os planos de Deus através da ansiedade carnal ou da força do próprio braço. Espere com paciência o tempo pedagógico de Deus lapidar o seu caráter para a missão.'
  },

  // Êxodo 3
  {
    book: 'Êxodo',
    chapter: 3,
    section_order: 1,
    section_title: 'A Sarça Ardente no Horebe e a Revelação do Nome \'EU SOU\'',
    verse_range: '1-22',
    biblical_text: 'Deus aparece a Moisés numa sarça que arde sem se consumir no monte Horebe; ordena tirar as sandálias dos pés; comissiona Moisés para libertar o povo e revela o Seu Nome eterno: \'EU SOU O QUE SOU\'.',
    exposition: 'A sarça em chamas simboliza o povo aflito e o próprio Deus: embora envolto em fogo de tribulação, não é destruído porque o Deus transcendente e imutável está no meio dele. O Tetragrama Sagrado (YHWH) revela a autoexistência soberana e a fidelidade pactual do Redentor.',
    life_application: 'Aproxime-se de Deus com reverência e temor santo. Nas maiores fornalhas da vida, Ele está com você; a chama da provação não o consumirá porque o Deus eterno sustenta os Seus passos.'
  },

  // Êxodo 4
  {
    book: 'Êxodo',
    chapter: 4,
    section_order: 1,
    section_title: 'Os Três Sinais, as Hesitações de Moisés e o Encontro com Arão',
    verse_range: '1-31',
    biblical_text: 'Moisés apresenta suas inseguranças de retórica; Deus lhe dá sinais da vara tornada em serpente e da mão leprosa, e indica Arão como porta-voz; a circuncisão no caminho por Zípora e o retorno ao Egito, onde os anciãos creem e se prostram em adoração.',
    exposition: 'A graça divina lida com paciência perante as hesitações humanas, mas confronta a desconfiança que mascara covardia sob falsa modéstia. O episódio da circuncisão no caminho adverte com rigor: quem é enviado para representar a aliança precisa estar em ordem moral com seus preceitos.',
    life_application: 'Não se esconda atrás de limitações de oratória ou sentimentos de incapacidade pessoal. Quando Deus chama, Ele capacita; cuide primeiro da fidelidade no seu lar e avance com ousadia.'
  },

  // Êxodo 5
  {
    book: 'Êxodo',
    chapter: 5,
    section_order: 1,
    section_title: 'O Confronto Inicial com Faraó e o Aumento da Carga',
    verse_range: '1-23',
    biblical_text: 'Moisés e Arão exigem a libertação do povo; Faraó responde com afronta: \'Quem é o Senhor para que eu ouça a sua voz?\'; retira a palha mantendo a mesma cota diária de tijolos; os capatazes hebreus culpam Moisés e este clama angustiado a Deus.',
    exposition: 'O primeiro confronto com o poder das trevas frequentemente provoca aparente piora nas circunstâncias. O aumento temporário da dor testa a resiliência e a maturidade da fé, lembrando ao líder que a libertação não será um desfecho diplomático suave, mas um ato manifesto do braço forte divino.',
    life_application: 'Não desanime se os problemas parecerem se agravar logo após você decidir obedecer a Deus. As maiores crises costumam preceder as mais extraordinárias intervenções divinas.'
  },

  // Êxodo 6
  {
    book: 'Êxodo',
    chapter: 6,
    section_order: 1,
    section_title: 'Os Sete \'Eu Farei\' da Aliança e a Genealogia dos Libertadores',
    verse_range: '1-30',
    biblical_text: 'Deus renova Suas promessas solenes a Moisés fundamentadas no Seu Nome YHWH, prometendo libertar, resgatar com braço estendido, adotar Israel como povo e conduzi-lo à terra jurada aos patriarcas; o povo não ouve por angústia de espírito.',
    exposition: 'Diante do desânimo avassalador da congregação escravizada, Deus responde com a certeza absoluta da Sua soberania pactual expressa em sete decretos irreversíveis (\'Eu tirarei, livrarei, resgatarei, tomarei por povo, serei Deus, levarei e darei\'). A salvação é iniciativa divina unilateral.',
    life_application: 'Quando o desespero e o cansaço sufocarem a sua voz de oração, descanse nas promessas imutáveis da aliança de Deus. Ele não falha e cumprirá integralmente aquilo que empenhou.'
  },

  // Êxodo 7
  {
    book: 'Êxodo',
    chapter: 7,
    section_order: 1,
    section_title: 'A Vara Transformada em Serpente e a Primeira Praga: Água em Sangue',
    verse_range: '1-25',
    biblical_text: 'Moisés é posto como deus perante Faraó e a vara de Arão devora as serpentes dos magos; a primeira praga fere o rio Nilo, convertendo as águas em sangue, matando os peixes e impedindo o abastecimento em todo o Egito.',
    exposition: 'As pragas do Egito são julgamentos teológicos diretos contra o panteão politeísta egípcio. Ao transformar o venerado deus-rio Nilo (fonte vital do império) em fonte de podridão e morte, Javé prova publicamente a total impotência dos deuses nilóticos perante o Criador.',
    life_application: 'Não coloque sua segurança em recursos materiais ou fontes terrenas de subsistência. O Senhor governa todos os elementos e expõe a nulidade de tudo aquilo que o ser humano tenta idolatrar.'
  },

  // Êxodo 8
  {
    book: 'Êxodo',
    chapter: 8,
    section_order: 1,
    section_title: 'As Rãs, os Piolhos e as Moscas: A Distinção da Terra de Gósen',
    verse_range: '1-32',
    biblical_text: 'Pragas de rãs invadindo alcovas e fornos, de piolhos provenientes do pó da terra — onde os magos confessam: \'Isto é o dedo de Deus\' —, e enxames de moscas que assolam os egípcios, enquanto a terra de Gósen é milagrosamente poupada.',
    exposition: 'A partir da quarta praga, Deus introduz uma linha divisória evidente: Seu juízo atinge a terra egípcia mas poupa completamente os hebreus em Gósen. Os feiticeiros da corte reconhecem seus limites, provando que a soberania divina não pode ser replicada por artes mágicas.',
    life_application: 'Deus estabelece distinção e guarda os Seus servos em meio às convulsões e juízos do mundo. Confie no cuidado providencial do Senhor que protege o Seu povo nos momentos de aflição.'
  },

  // Êxodo 9
  {
    book: 'Êxodo',
    chapter: 9,
    section_order: 1,
    section_title: 'A Peste nos Rebanhos, as Úlceras e a Chuva de Saraiva Devastadora',
    verse_range: '1-35',
    biblical_text: 'Morte do gado nos campos; cinzas do forno lançadas ao ar produzem úlceras incuráveis em homens e animais; a mais violenta tempestade de saraiva e fogo da história do Egito destrói plantações e homens que não buscaram abrigo na palavra divina.',
    exposition: 'O endurecimento obstinado de Faraó atrai juízos cada vez mais profundos sobre a economia e os corpos. A advertência prévia da saraiva demonstra a misericórdia de Deus estendida até mesmo a cidadãos egípcios: quem temeu a palavra do Senhor recolheu seus servos e animais em segurança.',
    life_application: 'Não endureça o coração perante as advertências amorosas da Palavra de Deus. Aquele que ouve e abriga sua vida sob os preceitos divinos é preservado das tempestades da destruição.'
  },

  // Êxodo 10
  {
    book: 'Êxodo',
    chapter: 10,
    section_order: 1,
    section_title: 'A Invasão dos Gafanhotos e as Trevas Espessas sobre o Império',
    verse_range: '1-29',
    biblical_text: 'Nuvens de gafanhotos devoram qualquer resto de vegetação remanescente; densas trevas palpáveis cobrem a terra do Egito por três dias paralisando os habitantes, enquanto havia luz nas habitações de Israel; Faraó expulsa Moisés da sua presença.',
    exposition: 'As trevas palpáveis desferem o golpe derradeiro contra Rá, o supremo deus-sol venerado no Egito. A paralisação absoluta do império em trevas contrasta com a luz sobrenatural que resplandecia nas casas de Israel, simbolizando a vida sob a bênção da aliança.',
    life_application: 'Enquanto o mundo se debate na escuridão do medo, da dúvida e da confusão moral, os filhos da aliança caminham na luz viva de Cristo. Seja farol de esperança em tempos sombrios.'
  },

  // Êxodo 11
  {
    book: 'Êxodo',
    chapter: 11,
    section_order: 1,
    section_title: 'O Anúncio do Último Juízo: A Morte dos Primogênitos',
    verse_range: '1-10',
    biblical_text: 'O Senhor revela a praga final da meia-noite sobre todo primogênito egípcio, desde o herdeiro de Faraó até o cativo do moinho; os hebreus recebem favor aos olhos dos egípcios recebendo vasos de prata e ouro; Moisés sai indignado da presença do monarca.',
    exposition: 'O clímax dos juízos atinge a própria continuidade dinástica de Faraó, que se julgava encarnação divina. A entrega voluntária de riquezas pelos vizinhos egípcios aos hebreus opera como justa reparação trabalhista concedida por Deus por séculos de trabalho escravo não remunerado.',
    life_application: 'A justiça de Deus pode parecer demorada aos olhos humanos, mas jamais falha. O Senhor cobra a fatura da opressão e restitui com honra aqueles que foram humilhados e explorados.'
  },

  // Êxodo 12
  {
    book: 'Êxodo',
    chapter: 12,
    section_order: 1,
    section_title: 'A Instituição da Páscoa: O Cordeiro Imaculado e a Meia-Noite do Resgate',
    verse_range: '1-51',
    biblical_text: 'O novo início de ano; a escolha de um cordeiro macho de um ano sem defeito; o sangue aspergido nas ombreiras e na verga das portas; a carne assada comida apressadamente com ervas amargas e pães asmos; o destruidor passa por cima das casas marcadas com sangue e Israel parte liberto.',
    exposition: 'A Páscoa é o berço da soteriologia bíblica: o sangue do cordeiro substitutivo nas portas interpõe-se entre a justiça santa de Deus e a condenação do pecador. Cristo é o nosso Cordeiro Pascal (1Co 5:7) cujo sangue nos livra definitivamente da morte e do poder das trevas.',
    life_application: 'Aproprie-se pela fé da cobertura redentora do sangue de Jesus Cristo. Não há condenação nem terror da morte para quem está abrigado na graça do Cordeiro de Deus.'
  },

  // Êxodo 13
  {
    book: 'Êxodo',
    chapter: 13,
    section_order: 1,
    section_title: 'A Consagração dos Primogênitos, a Festa dos Asmos e a Coluna de Fogo',
    verse_range: '1-22',
    biblical_text: 'A ordenança perpétua de consagrar todo primogênito e resgatar os filhos; a lembrança dos ossos de José levados por Moisés; Deus desvia a rota militar dos filisteus e guia o povo de dia com uma coluna de nuvem e de noite com uma coluna de fogo.',
    exposition: 'A redenção exige consagração de vida e memória pedagógica contínua no lar. O desvio estratégico da rota comercial mais curta pelo litoral evidencia a sensibilidade pedagógica de Deus, que não expõe Seu povo a combates além de sua maturidade espiritual momentânea.',
    life_application: 'Deus conhece os seus limites e guia seus passos com sabedoria, mesmo quando os caminhos parecem mais longos ou tortuosos. Descanse na coluna de fogo e na proteção do Senhor.'
  },

  // Êxodo 14
  {
    book: 'Êxodo',
    chapter: 14,
    section_order: 1,
    section_title: 'A Travessia do Mar Vermelho: O Senhor Pelejará por Vós',
    verse_range: '1-31',
    biblical_text: 'Israel acampa encurralado entre o Mar Vermelho e os carros velozes de Faraó; o povo clama em pânico; Moisés declara: \'O Senhor pelejará por vós, e vós vos calareis\'; a nuvem protege a retaguarda, o mar se abre ao sopro do vento oriental e o exército opressor perece nas águas.',
    exposition: 'O ápice do Êxodo é a vitória onde a ação humana é completamente nula. Encurralado sem saída natural, o povo aprende que a salvação é inteiramente obra do Senhor. O sepultamento dos perseguidores nas águas simboliza o batismo libertador da escravidão para uma nova vida.',
    life_application: 'Diante de encruzilhadas aparentemente sem saída, não se renda ao desespero nem tente recuar. Fique firme na fé, contemple o livramento do Senhor e avance sob o Seu comando.'
  },

  // Êxodo 15
  {
    book: 'Êxodo',
    chapter: 15,
    section_order: 1,
    section_title: 'O Cântico de Moisés no Mar e as Águas Amargas de Mara',
    verse_range: '1-27',
    biblical_text: 'Moisés e os filhos de Israel entoam o sublime cântico de triunfo (\'O Senhor é a minha força e o meu cântico\'); Miriã lidera os adufes e danças; três dias depois no deserto de Sur encontram águas amargas em Mara; Deus manda lançar uma árvore na água tornando-a doce e revela o Nome: \'Eu sou o Senhor que te sara\' (YHWH Rapha).',
    exposition: 'A distância entre o cântico exultante da vitória e a murmuração da sede no deserto foi de apenas três jornadas. O lenho lançado nas águas de Mara prenuncia a cruz de Cristo, que adocica as amarguras mais profundas da peregrinação humana e cura a alma aflita.',
    life_application: 'Não permita que os desafios amargos do cotidiano apaguem a canção de gratidão pelas grandes vitórias de Deus. Entregue suas dores aos pés da cruz e experimente a cura do Senhor.'
  },

  // Êxodo 16
  {
    book: 'Êxodo',
    chapter: 16,
    section_order: 1,
    section_title: 'O Maná Celeste no Deserto de Sim e a Disciplina do Sábado',
    verse_range: '1-36',
    biblical_text: 'Israel murmura com saudades das panelas de carne do Egito; Deus envia codornizes ao entardecer e o maná branco como semente de coentro pela manhã; a ordem de colher apenas a porção do dia e guardar porção dupla no sexto dia para honrar o sábado santo.',
    exposition: 'O pão dos céus ensinava dependência diária e desintoxicação da mentalidade escrava de escassez e acúmulo desmedido. O maná apodrecia se retido com ansiedade, treinando a comunidade a confiar na fidelidade renovada de Deus a cada aurora.',
    life_application: 'Aprenda a orar e viver pelo \'pão nosso de cada dia\'. Não se desgaste com a ansiedade mórbida pelo dia de amanhã; confie que Deus concederá graça e provisão nova a cada manhã.'
  },

  // Êxodo 17
  {
    book: 'Êxodo',
    chapter: 17,
    section_order: 1,
    section_title: 'A Água da Rocha em Refidim e a Intercessão com os Braços Ergidos contra Amaleque',
    verse_range: '1-16',
    biblical_text: 'Falta água em Refidim e o povo contende (Massá e Meribá); Deus manda Moisés ferir a rocha em Horebe perante os anciãos e sai água abundante; Amaleque ataca pela retaguarda; Josué combate no vale enquanto Arão e Hur sustentam as mãos erguidas de Moisés no monte até o pôr do sol, erguendo o altar \'O Senhor é Minha Bandeira\' (YHWH Nissi).',
    exposition: 'A rocha ferida por Moisés prefigura Cristo ferido e trespassado para derramar a água viva do Espírito (1Co 10:4). Na batalha contra Amaleque, a vitória no vale dependia da intercessão contínua no monte, demonstrando a necessidade da oração cooperativa e perseverante na comunidade.',
    life_application: 'Sustente em oração os braços dos seus líderes e irmãos em tempos de desgaste e combate espiritual. Em todas as lutas da fé, lembre-se de que o Senhor é a sua bandeira de vitória.'
  },

  // Êxodo 18
  {
    book: 'Êxodo',
    chapter: 18,
    section_order: 1,
    section_title: 'O Conselho Prático de Jetro e a Descentralização da Liderança',
    verse_range: '1-27',
    biblical_text: 'Jetro traz Zípora e os filhos de Moisés celebrando a libertação de Israel; observa Moisés atendendo ao povo sozinho da manhã à noite e adverte: \'O que fazes não é bom; desfalecerás certamente\'; propõe a escolha de líderes piedosos, capazes e inimigos da avareza para julgar causas menores.',
    exposition: 'A sabedoria administrativa e a saúde pastoral caminham juntas. O conselho de Jetro estabelece princípios atemporais de governança descentralizada e delegação de autoridade, alertando contra o centralismo exaustivo que sufoca líderes e frustra a congregação.',
    life_application: 'Não tente abraçar todas as tarefas e decisões sozinho. Aprenda a delegar com critério, compartilhe responsabilidades com pessoas íntegras e preserve a sua saúde física e espiritual.'
  },

  // Êxodo 19
  {
    book: 'Êxodo',
    chapter: 19,
    section_order: 1,
    section_title: 'A Teofania no Monte Sinai: Um Reino de Sacerdotes e Nação Santa',
    verse_range: '1-25',
    biblical_text: 'Israel acampa defronte do monte Sinai no terceiro mês; Deus propõe a aliança: \'Se ouvirdes a minha voz, sereis o meu tesouro peculiar... reino de sacerdotes e nação santa\'; o povo purifica suas vestes e o monte fumega em meio a trovões, relâmpagos e sonido de buzina estrondoso.',
    exposition: 'O Sinai é o cenário do noivado pactual entre Deus e Seu povo redimido. A impressionante manifestação em fogo e fumaça sublinha a transcendência e a santidade inegociável do Senhor, revelando que a intimidade da aliança exige preparação, reverência e consagração absoluta.',
    life_application: 'Deus chamou você para viver como sacerdote e embaixador da Sua santidade no mundo. Trate a sua vida de comunhão com Deus com profunda reverência, temor santo e inteireza de coração.'
  },

  // Êxodo 20
  {
    book: 'Êxodo',
    chapter: 20,
    section_order: 1,
    section_title: 'O Decálogo no Sinai: Os Dez Mandamentos da Aliança',
    verse_range: '1-26',
    biblical_text: 'Deus pronuncia todas as palavras da Lei: preceitos de amor exclusivo e reverência a Deus (não ter outros deuses, não fazer imagens de escultura, não tomar o Nome em vão e guardar o sábado) e preceitos de justiça e fraternidade ao próximo (honrar pai e mãe, não matar, não adulterar, não furtar, não mentir e não cobiçar); o povo teme e recua perante os relâmpagos.',
    exposition: 'Os Dez Mandamentos são o estatuto moral universal do Reino de Deus. O prólogo (\'Eu sou o Senhor teu Deus, que te tirei do Egito\') fundamenta a obediência não como meio para alcançar salvação, mas como resposta de gratidão e liberdade vivida por quem já foi resgatado pela graça.',
    life_application: 'Os mandamentos de Deus não são fardos opressores, mas cercas protetoras de vida, dignidade e liberdade verdadeira. Ame a Deus acima de todas as coisas e trate o seu próximo com respeito sagrado e integridade.'
  }
];

// 3. Atualizar em transação os capítulos 1 a 20 de Êxodo
const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
  WHERE id = ?
`);

const runUpdate = db.transaction(() => {
  for (const item of exodoPrimeiraMetade) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run(
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application,
        existing.id
      );
      console.log(`🔄 Atualizado: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(
        item.book,
        item.chapter,
        item.section_order,
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application
      );
      console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

runUpdate();

const totalExodo = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Êxodo') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Êxodo') as { chapter: number }[];

console.log('\n🎉 Calibração de Êxodo 1 a 20 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Êxodo: ${totalExodo.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Êxodo: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
