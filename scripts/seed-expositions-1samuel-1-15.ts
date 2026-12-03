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

// 2. Dados exegéticos e expositivos calibrados individualmente para 1 Samuel 1 a 15
const primeiroSamuelCapitulos: ExpositionSection[] = [
  // 1 Samuel 1
  {
    book: '1 Samuel',
    chapter: 1,
    section_order: 1,
    section_title: 'A Oração Angustiada de Ana em Siló e o Voto de Consagração',
    verse_range: '1-28',
    biblical_text: 'Ana chora sua esterilidade diante das provocações de Penina no santuário de Siló; ora em silêncio movendo apenas os lábios e faz voto de entregar o filho ao Senhor por todos os dias da sua vida; Eli a abençoa, ela concebe Samuel e, após desmamá-lo, o apresenta no templo.',
    exposition: 'A renovação teocrática de Israel tem origem no clamor secreto de uma mulher humilhada que derrama sua alma perante o Senhor. O desprendimento de Ana ao consagrar o filho tão esperado demonstra que as maiores dádivas de Deus devem ser devolvidas para o serviço do Seu Reino.',
    life_application: 'Transforme a dor da sua aflição em oração sincera e perseverante. Deus ouve os gemidos do coração contrito e é poderoso para gerar vida e propósitos eternos a partir de situações estéreis.'
  },

  // 1 Samuel 2
  {
    book: '1 Samuel',
    chapter: 2,
    section_order: 1,
    section_title: 'O Cântico de Exaltação de Ana e a Corrupção dos Filhos de Eli',
    verse_range: '1-36',
    biblical_text: 'O sublime cântico profético de Ana celebrando que o Senhor humilha e exalta, empobrece e enriquece; o contraste com Hofni e Fineias, que tratavam com desprezo as ofertas do santuário e cometiam imoralidades; a sentença divina contra a linhagem sacerdotal de Eli.',
    exposition: 'O Cântico de Ana é a introdução teológica dos livros de Samuel, antecipando o Magnificat de Maria (Lc 1): Deus abate a soberba dos poderosos e exalta os humildes. A tolerância de Eli perante a corrupção de seus filhos atrai juízo severo sobre o sacerdócio de Siló.',
    life_application: 'Não trate as coisas sagradas de Deus com leviandade ou indiferença. Honre ao Senhor no testemunho familiar e ministre repreensão amorosa quando seus liderados desviarem-se da verdade.'
  },

  // 1 Samuel 3
  {
    book: '1 Samuel',
    chapter: 3,
    section_order: 1,
    section_title: 'A Voz do Senhor na Noite: \'Fala, Senhor, porque o Teu Servo Ouve\'',
    verse_range: '1-21',
    biblical_text: 'A palavra do Senhor era rara e as visões não eram frequentes; Deus chama o jovem Samuel três vezes durante a noite enquanto repousava no santuário; Eli discerne a voz divina e o orienta; Samuel recebe a revelação do juízo e nenhuma de suas palavras cai por terra.',
    exposition: 'Em uma época de escassez da revelação divina causada pela apostasia sacerdotal, Deus encontra um coração jovem, sensível e disponível para ouvir Sua voz. A prontidão de Samuel em escutar e obedecer restaura o ofício profético em toda a terra de Dã a Berseba.',
    life_application: 'Mantenha o seu coração silencioso, atento e pronto para discernir a voz do Espírito Santo na rotina diária. Responda prontamente aos chamados e direcionamentos do Senhor.'
  },

  // 1 Samuel 4
  {
    book: '1 Samuel',
    chapter: 4,
    section_order: 1,
    section_title: 'A Captura da Arca da Aliança e a Tragédia de Icabode em Siló',
    verse_range: '1-22',
    biblical_text: 'Israel é derrotado pelos filisteus e traz a Arca de Siló como amuleto militar; nova derrota com trinta mil baixas; a Arca é capturada, Hofni e Fineias morrem; Eli cai da cadeira quebrando o pescoço ao ouvir a notícia e a mulher de Fineias dá à luz Icabode (\'Foi-se a glória de Israel\').',
    exposition: 'Deus não Se deixa manipular por ritos supersticiosos ou pelo uso mágico do sagrado. Israel tentou utilizar a Arca como garantia automática de vitória militar sem arrependimento moral do coração, resultando no abandono do santuário de Siló e na perda da glória visível.',
    life_application: 'Não confunda símbolos exteriores ou tradições religiosas com a presença real de Deus. A vitória espiritual requer quebrantamento genuíno, temor santo e aliança leal com o Criador.'
  },

  // 1 Samuel 5
  {
    book: '1 Samuel',
    chapter: 5,
    section_order: 1,
    section_title: 'A Arca na Terra dos Filisteus e a Humilhação do Ídolo Dagom',
    verse_range: '1-12',
    biblical_text: 'Os filisteus colocam a Arca no templo de Dagom em Asdode; na manhã seguinte, o ídolo jaz prostrado com a face em terra; no outro dia, a cabeça e as mãos de Dagom estão cortadas no limiar; Deus fere as cidades filisteias (Asdode, Gate e Ecrom) com praga severa de tumores.',
    exposition: 'Embora Seu povo tenha falhado, Deus defende soberanamente a honra do Seu próprio Nome em território inimigo. Dagom, o deus-peixe cananeu, não apenas se curva em submissão forçada, mas tem suas mãos (símbolo de força) decepadas perante a presença do Todo-Poderoso.',
    life_application: 'Deus não divide a Sua glória com ídolos terrenos, poderes humanos ou filosofias deste mundo. Confie na soberania do Senhor, que desmascara a impotência de qualquer força que tente se exaltar contra Ele.'
  },

  // 1 Samuel 6
  {
    book: '1 Samuel',
    chapter: 6,
    section_order: 1,
    section_title: 'O Retorno da Arca em Carro Novo e a Falta de Reverência em Bete-Semes',
    verse_range: '1-21',
    biblical_text: 'Os sacerdotes e adivinhos filisteus devolvem a Arca com ofertas de culpa em ouro sobre um carro novo puxado por vacas com crias que seguem direto a Bete-Semes sem desviar; os homens de Bete-Semes olham para dentro da Arca e sofrem juízo severo por desrespeito à santidade divina.',
    exposition: 'Até os sacerdotes pagãos discerniram a mão pesada de Deus e a necessidade de reparação reverente. O julgamento doloroso em Bete-Semes recorda que os filhos da aliança não podiam tratar o sagrado com curiosidade vulgar ou desrespeito aos protocolos da Lei.',
    life_application: 'Aproxime-se das coisas de Deus com santo temor e profundo respeito. Nunca trate a graça divina ou a Palavra com curiosidade irreverente ou familiaridade leviana.'
  },

  // 1 Samuel 7
  {
    book: '1 Samuel',
    chapter: 7,
    section_order: 1,
    section_title: 'O Avivamento em Mispá, o Clamor de Samuel e a Pedra de Ebenézer',
    verse_range: '1-17',
    biblical_text: 'A Arca repousa em Quiriate-Jearim por vinte anos; Samuel convoca a nação ao arrependimento lançando fora os baalins e asterotes; reúnem-se em Mispá com jejum e oração; Deus troveja contra os filisteus desbaratando-os; Samuel ergue a pedra Ebenézer: \'Até aqui nos ajudou o Senhor\'.',
    exposition: 'A vitória verdadeira é precedida por reformas morais práticas e choro de arrependimento. Samuel atua como juiz, profeta e intercessor exemplar: o trovão divino responde ao sacrifício do cordeiro e à oração de intercessão, inaugurando um tempo de paz e restituição territorial.',
    life_application: 'Erga marcos de gratidão na sua vida reconhecendo as vitórias que procedem do auxílio divino. Lembre-se: \'Até aqui nos ajudou o Senhor\', e Ele continuará sustentando os seus passos.'
  },

  // 1 Samuel 8
  {
    book: '1 Samuel',
    chapter: 8,
    section_order: 1,
    section_title: 'A Rejeição à Teocracia e a Advertência sobre os Direitos do Rei',
    verse_range: '1-22',
    biblical_text: 'Os filhos de Samuel corrompem o juízo por avareza; os anciãos pedem um rei para governar \'como todas as outras nações\'; Samuel ora triste e Deus esclarece: \'Não te rejeitaram a ti, mas a mim rejeitaram\'; Samuel adverte minuciosamente sobre o confisco de terras, servos e tributos que o rei imporia, mas o povo insiste.',
    exposition: 'O anseio de imitar os modelos políticos pagãos e a busca por um líder militar visível representavam a recusa explícita da soberania invisível de Deus. O Senhor concede a petição como juízo pedagógico, alertando que a centralização humana sempre cobra um alto preço em tributação e liberdade.',
    life_application: 'Cuidado ao insistir em projetos pessoais nascidos da comparação com os padrões deste mundo. Submeta suas escolhas à soberania de Deus antes que os seus desejos carnais se tornem o seu próprio laço.'
  },

  // 1 Samuel 9
  {
    book: '1 Samuel',
    chapter: 9,
    section_order: 1,
    section_title: 'A Busca das Jumentas Perdidas e o Encontro Providencial com o Vidente',
    verse_range: '1-27',
    biblical_text: 'Saul, jovem benjamita de nobre estatura, procura as jumentas desgarradas de Quis; por conselho do moço, busca o vidente de Deus na cidade pagando uma moeda de prata; Deus revela previamente a Samuel a chegada daquele que seria o príncipe ungido sobre o Seu povo.',
    exposition: 'A providência divina articula os incidentes mais triviais do cotidiano — animais perdidos e caminhos cansativos — para conduzir os passos dos homens ao cumprimento de Seus desígnios eternos. Samuel acolhe o jovem com honra espiritual, preparando-o para o chamado de Deus.',
    life_application: 'Não despreze os imprevistos ou as tarefas rotineiras do dia a dia. Deus governa até as circunstâncias aparentemente banais da sua história para abrir portas aos Seus propósitos.'
  },

  // 1 Samuel 10
  {
    book: '1 Samuel',
    chapter: 10,
    section_order: 1,
    section_title: 'A Unção Secreta de Saul, os Três Sinais e a Escolha Pública em Mispá',
    verse_range: '1-27',
    biblical_text: 'Samuel unge a cabeça de Saul com óleo sagrado e prediz três sinais exatos no caminho; o Espírito de Deus desce sobre ele e Deus lhe muda o coração; em Mispá, as sortes confirmam a escolha de Saul entre as tribos; ele é encontrado oculto entre a bagagem e aclamado pelo povo.',
    exposition: 'Saul é capacitado pelo Espírito Santo e confirmado por sinais providenciais claros que demonstram o favor divino. Sua hesitação inicial ao esconder-se entre as bagagens revela um temperamento inseguro que contrastaria futuramente com a responsabilidade pública exigida do trono.',
    life_application: 'Quando Deus capacita você com dons e graça para exercer uma liderança, não fuja nem se esconda na insegurança. Aja com responsabilidade, dependendo da força do Espírito Santo.'
  },

  // 1 Samuel 11
  {
    book: '1 Samuel',
    chapter: 11,
    section_order: 1,
    section_title: 'O Resgate Corajoso de Jabes-Gileade e a Confirmação do Reino em Gilgal',
    verse_range: '1-15',
    biblical_text: 'Naás, o amonita, sitia Jabes-Gileade exigindo arrancar o olho direito de todos; o Espírito de Deus se apossa de Saul com santa indignação; ele despedaça uma junta de bois convocando Israel; 330 mil guerreiros marcham e derrotam Amom ao amanhecer; o reino é renovado em Gilgal com paz e sacrifícios.',
    exposition: 'O momento mais nobre da trajetória de Saul: movido pelo zelo do Espírito de Deus, ele age com coragem militar e generosidade política, recusando matar os dissidentes que outrora o desprezaram (\'Hoje ninguém morrerá, pois o Senhor operou salvação em Israel\').',
    life_application: 'Deixe o Espírito Santo direcionar sua indignação contra as injustiças deste mundo para gerar ações práticas de socorro. Pratique o perdão e celebre as vitórias com magnanimidade e reconciliação.'
  },

  // 1 Samuel 12
  {
    book: '1 Samuel',
    chapter: 12,
    section_order: 1,
    section_title: 'A Prestação de Contas de Samuel, o Trovão no Trigo e a Exortação à Fidelidade',
    verse_range: '1-25',
    biblical_text: 'Samuel desafia a nação quanto à sua integridade financeira e administrativa e todos atestam sua conduta irrepreensível; clama a Deus e um trovão assombroso com chuva cai na época da cega do trigo como sinal de temor; o povo teme e Samuel promete: \'Longe de mim esteja pecar contra o Senhor deixando de orar por vós\'.',
    exposition: 'Samuel encerra seu ofício de liderança nacional com autoridade moral impecável: ninguém pôde apontar um único suborno ou fraude em toda a sua vida pública. O compromisso inabalável de intercessão perpétua define o verdadeiro coração pastoral, que ora mesmo quando o povo falha.',
    life_application: 'Viva com tamanha transparência e honra no trabalho e na liderança que ninguém possa manchar o seu testemunho ético. Nunca deixe de orar e interceder pelas pessoas, mesmo nos momentos de ingratidão.'
  },

  // 1 Samuel 13
  {
    book: '1 Samuel',
    chapter: 13,
    section_order: 1,
    section_title: 'O Pânico em Micmás e a Precipitação Sacrificial de Saul',
    verse_range: '1-23',
    biblical_text: 'Os filisteus reúnem multidão de carros em Micmás; o exército de Israel se dispersa com medo escondendo-se em covas; diante da demora dos sete dias prescritos, Saul usurpa o ofício sacerdotal e queima o holocausto; Samuel chega e pronuncia: \'Procedeste nesciamente; o teu reino não subsistirá; o Senhor buscou um homem segundo o Seu coração\'.',
    exposition: 'A ansiedade circunstancial desmascara a falta de maturidade espiritual de Saul: sob a pressão do abandono das tropas, ele justificou a quebra da ordem divina com pretextos religiosos utilitários. Deus rejeita a liderança que coloca a conveniência política acima da submissão aos Seus mandamentos.',
    life_application: 'Não quebre princípios éticos nem adote atalhos sob o pretexto de emergência ou desespero. A obediência nos momentos de maior pressão prova se o nosso coração confia verdadeiramente na soberania de Deus.'
  },

  // 1 Samuel 14
  {
    book: '1 Samuel',
    chapter: 14,
    section_order: 1,
    section_title: 'A Fé Heroica de Jônatas no Desfiladeiro e o Voto Insensato de Saul',
    verse_range: '1-52',
    biblical_text: 'Jônatas escala o penhasco com seu escudeiro crendo que \'para o Senhor não há impedimento de livrar com muitos ou com poucos\' e abate a guarnição filisteia provocando grande terremoto; Saul impõe jejum imprudente às tropas, quase matando o próprio Jônatas por comer um favo de mel, sendo o jovem salvo pelo clamor do exército.',
    exposition: 'O contraste entre pai e filho é gritante: enquanto Jônatas opera com fé autêntica e discernimento da graça divina, Saul formula juramentos carnais de autoflagelação que esgotam as forças das tropas e geram pecado comunitário na alimentação precipitada.',
    life_application: 'Tenha ousadia para agir em fé sabendo que Deus não depende de maiorias para operar vitórias. Evite regras tolas e atitudes legalistas impensadas que sufocam as forças daqueles que estão ao seu lado.'
  },

  // 1 Samuel 15
  {
    book: '1 Samuel',
    chapter: 15,
    section_order: 1,
    section_title: 'A Desobediência Parcial em Amaleque: O Obedecer é Melhor que o Sacrificar',
    verse_range: '1-35',
    biblical_text: 'Saul é enviado para destruir Amaleque pelo anátema mas poupa o rei Agague e o melhor do gado; confrontado por Samuel com o balido das ovelhas, transfere a culpa para o povo alegando propósito de sacrifício; Samuel profere a sentença histórica: \'Tem o Senhor tanto prazer em holocaustos como em que se obedeça à Sua voz? O obedecer é melhor do que o sacrificar\'; o reino é irrevogavelmente rasgado.',
    exposition: 'A obediência parcial é desobediência frontal disfarçada de religiosidade. Saul valorizou o prestígio público perante os anciãos mais do que a aprovação do Deus Altíssimo. A ruptura trágica entre Samuel e Saul marca o encerramento do favor divino sobre o primeiro monarca.',
    life_application: 'Deus não aceita ofertas, ritos ou sacrifícios que tentem encobrir corações rebeldes e desobedientes. Pratique a integridade total da obediência à Palavra de Deus em todas as áreas da sua vida.'
  }
];

// 3. Atualizar em transação os capítulos 1 a 15 de 1 Samuel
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
  for (const item of primeiroSamuelCapitulos) {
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

const total1Samuel = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('1 Samuel') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('1 Samuel') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de 1 Samuel 1 a 15 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de 1 Samuel: ${total1Samuel.count}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Samuel: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Livros na base (${allBooks.length}): ${allBooks.map(b => b.book).join(', ')}\n`);
