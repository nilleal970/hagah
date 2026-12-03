import Database from 'better-sqlite3';
import path from 'path';

// Conectar ao SQLite da aplicação
const dbPath = path.resolve(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

console.log('📦 Conectado ao banco de dados SQLite em:', dbPath);

// 1. Garantir existência da tabela book_expositions
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

// 2. Conteúdo 100% individualizado para Levítico capítulos 11 a 27
const leviticoSegundaMetade: ExpositionSeed[] = [
  // Levítico 11
  {
    book: 'Levítico',
    chapter: 11,
    section_order: 1,
    section_title: 'Animais Limpos e Imundos: A Santidade na Mesa e no Cotidiano',
    verse_range: '1-47',
    biblical_text: 'Instruções dietéticas distinguindo animais puros e impuros na terra, na água e no ar, concluindo com o chamado soberano: \'Sede santos, porque eu sou santo\'.',
    exposition: 'A santidade começa nas práticas mais básicas da vida diária, como a alimentação e a higiene. Ao estabelecer distinções estritas entre o limpo e o imundo, Deus ensinava Israel a cultivar vigilância constante e discernimento moral perante os costumes pagãos vizinhos.',
    life_application: 'A santidade do cristão permeia todas as escolhas cotidianas, desde o cuidado com a saúde física até os hábitos diários. Glorifique a Deus no seu corpo e nas decisões ordinárias da vida.'
  },

  // Levítico 12
  {
    book: 'Levítico',
    chapter: 12,
    section_order: 1,
    section_title: 'A Purificação Pós-Parto: O Mistério da Vida e a Fragilidade Humana',
    verse_range: '1-8',
    biblical_text: 'Prescrições rituais após o nascimento de filhos, estipulando período de recolhimento, purificação com holocausto e oferta pelo pecado com provisão de pombinhos para famílias pobres.',
    exposition: 'O rito de purificação não implicava culpa moral pelo nascimento de uma criança — que é bênção divina —, mas reconhecia a transmissão da natureza humana decaída e a vulnerabilidade da mãe. A oferta acessível aos pobres foi a mesma trazida por Maria e José na apresentação de Jesus (Lc 2:24).',
    life_application: 'Reconheça a dignidade e a sacralidade da vida humana como dádiva divina. A graça do Senhor acolhe com ternura a fragilidade humana e provê redenção sem acepção de posses.'
  },

  // Levítico 13
  {
    book: 'Levítico',
    chapter: 13,
    section_order: 1,
    section_title: 'O Diagnóstico das Doenças de Pele: Saúde Pública e Discernimento Pastoral',
    verse_range: '1-59',
    biblical_text: 'Regras detalhadas para os sacerdotes inspecionarem manchas, feridas e afecções semelhantes à lepra na pele, cabelos, barba e vestimentas, determinando isolamento ou declaração de pureza.',
    exposition: 'O sacerdote atuava como guardião da saúde física e espiritual da congregação. A lepra ilustra o poder destrutivo e contagioso do pecado: começa sutilmente, aprofunda-se na carne, entorpece a sensibilidade e isola o indivíduo da comunhão santa.',
    life_application: 'Não negligencie sintomas de declínio espiritual ou feridas relacionais no seu início. Busque discernimento e tratamento sincero antes que a amargura contamine a comunidade.'
  },

  // Levítico 14
  {
    book: 'Levítico',
    chapter: 14,
    section_order: 1,
    section_title: 'A Purificação do Leproso e a Casa Limpa: Restauração da Esperança',
    verse_range: '1-57',
    biblical_text: 'O ritual solene para reintegrar o leproso curado com duas aves vivas, cedro, escarlata e hissopo; a unção com sangue e azeite na orelha, polegar e pé; e o tratamento de mofo em construções.',
    exposition: 'Uma das duas aves era sacrificada sobre águas correntes e a outra era solta no campo aberto, simbolizando a liberdade conquistada pela redenção. A unção do sarado com azeite sobre o sangue restaurava-o plenamente ao culto e à vida social.',
    life_application: 'Deus não apenas cura as feridas da alma, mas restaura a nossa dignidade e lugar na comunidade. Em Cristo, os rejeitados encontram acolhimento, reintegração e liberdade plena.'
  },

  // Levítico 15
  {
    book: 'Levítico',
    chapter: 15,
    section_order: 1,
    section_title: 'A Pureza Corporal e a Dignidade das Secreções Físicas',
    verse_range: '1-33',
    biblical_text: 'Legislação sanitária e espiritual sobre fluxos genitais masculinos e femininos crônicos ou naturais, prescrevendo banhos, lavagem de vestimentas e ofertas sacrificiais de expiação.',
    exposition: 'O capítulo trata com reverência e sobriedade a sexualidade e as funções corporais. A perda de fluidos vitais apontava para a mortalidade e a fragilidade herdadas da Queda, exigindo rituais de purificação para manter a reverência perante o Deus vivo.',
    life_application: 'Trate a intimidade, o casamento e o próprio corpo com honra e pureza diante de Deus. Mantenha a sensibilidade espiritual acesa em todos os aspectos da vida afetiva.'
  },

  // Levítico 16
  {
    book: 'Levítico',
    chapter: 16,
    section_order: 1,
    section_title: 'Yom Kippur: O Dia da Expiação e o Bode Emissário',
    verse_range: '1-34',
    biblical_text: 'O sumo sacerdote entra no Santo dos Santos uma vez ao ano com sangue expiatório pelo propiciatório. Sobre o bode emissário são confessadas as transgressões de Israel antes de ser enviado ao deserto.',
    exposition: 'O Yom Kippur é o ápice teológico de Levítico. O rito duplo prefigura a obra perfeita de Cristo: a propiciação da justiça divina pelo sacrifício de sangue e a remoção definitiva da culpa e da vergonha para longe da congregação dos santos.',
    life_application: 'Em Jesus Cristo temos perdão completo e definitivo. Não viva mais sob a condenação de culpas passadas; aproprie-se pela fé da liberdade concedida pelo sangue da cruz.'
  },

  // Levítico 17
  {
    book: 'Levítico',
    chapter: 17,
    section_order: 1,
    section_title: 'A Santidade do Sangue: A Vida que Expia no Altar',
    verse_range: '1-16',
    biblical_text: 'A proibição do abate de animais fora do tabernáculo e a interdição absoluta do consumo de sangue: \'A alma da carne está no sangue; eu vo-lo dei sobre o altar para fazer expiação\'.',
    exposition: 'O sangue é sagrado porque representa o princípio da vida biológica dada pelo Criador. Sua função exclusiva no plano divino é a expiação substitutiva no altar, impedindo o povo de trivializar o mistério da vida e a solenidade do sacrifício.',
    life_application: 'Valorize a sacralidade da vida e reverencie o sacrifício supremo de Cristo. A vida de Jesus derramada na cruz é a base inegociável da nossa justificação perante Deus.'
  },

  // Levítico 18
  {
    book: 'Levítico',
    chapter: 18,
    section_order: 1,
    section_title: 'A Ordem da Sexualidade e a Rejeição aos Abusos Pagãos',
    verse_range: '1-30',
    biblical_text: 'Severas proibições contra práticas incestuosas, adultério, sacrifício infantil a Moloque e condutas sexuais pagãs praticadas no Egito e em Canaã: \'Não fareis segundo as obras da terra\'.',
    exposition: 'A moralidade sexual bíblica protege a integridade da família e a inocência dos filhos contra o caos e a violência moral do paganismo. A terra não pode ser contaminada por licenciosidade que destrói os laços de respeito e afeto comunitário.',
    life_application: 'Proteja o seu lar e a sua integridade moral contra a banalização dos relacionamentos. Firme seus valores na santidade e no respeito mútuo revelados nas Escrituras.'
  },

  // Levítico 19
  {
    book: 'Levítico',
    chapter: 19,
    section_order: 1,
    section_title: 'O Código de Santidade Social: Amarás o Teu Próximo como a Ti Mesmo',
    verse_range: '1-37',
    biblical_text: 'Mandamentos éticos abrangentes: honrar os pais, deixar as sobras das colheitas para os pobres e estrangeiros, não caluniar, usar balanças justas e o preceito áureo: \'Amarás o teu próximo como a ti mesmo\'.',
    exposition: 'Levítico 19 demonstra que a santidade é eminentemente prática e relacional. O amor ao próximo concretiza-se na honestidade comercial, no pagamento pontual de salários e no amparo compassivo aos vulneráveis e desamparados.',
    life_application: 'A verdadeira espiritualidade se prova nas relações de trabalho e convivência social. Pratique a justiça, o amor ao semelhante e a integridade nos pequenos detalhes do dia a dia.'
  },

  // Levítico 20
  {
    book: 'Levítico',
    chapter: 20,
    section_order: 1,
    section_title: 'As Sanções Morais: A Ruptura Radical com as Abominações Ocultas',
    verse_range: '1-27',
    biblical_text: 'Penalidades rigorosas contra o culto a Moloque, a consulta a necromantes e médiuns, e transgressões sexuais graves: \'Santificai-vos e sede santos; porque Eu sou o Senhor vosso Deus\'.',
    exposition: 'A gravidade dos juízos reflete o perigo mortal de contaminação espiritual que ameaçava destruir a aliança. Deus exige lealdade exclusiva, rejeitando terminantemente o recurso a poderes ocultos ou práticas que degradem a alma humana.',
    life_application: 'Não busque orientação em fontes espirituais contrárias à Palavra de Deus. Encontre direção, paz e segurança unicamente na soberania e nas promessas do Senhor.'
  },

  // Levítico 21
  {
    book: 'Levítico',
    chapter: 21,
    section_order: 1,
    section_title: 'A Conduta Irrepreensível dos Sacerdotes: Integridade de Liderança',
    verse_range: '1-24',
    biblical_text: 'Normas de consagração e luto para os sacerdotes comuns e para o sumo sacerdote, que não pode rasgar suas vestes nem se profanar com corpos mortos para manter a dignidade do óleo da unção.',
    exposition: 'Aqueles que lideram o povo de Deus no altar devem refletir a ordem, a vida e a inteireza da glória divina. O sacerdócio exige autodomínio emocional e moderação ética, lembrando que a influência pastoral requer santidade exemplar.',
    life_application: 'Quem exerce liderança deve zelar pelo testemunho público e pela saúde espiritual do ministério. Cultive integridade de conduta que edifique e proteja a comunidade.'
  },

  // Levítico 22
  {
    book: 'Levítico',
    chapter: 22,
    section_order: 1,
    section_title: 'A Dignidade das Coisas Sagradas e as Ofertas Impecáveis',
    verse_range: '1-33',
    biblical_text: 'Prescrições sobre quem pode comer das coisas santas e a recusa categórica de animais cegos, quebrados ou doentes como sacrifício: \'Nenhuma coisa em que houver defeito oferecereis, porque não seria aceita a vosso favor\'.',
    exposition: 'Oferecer a Deus animais defeituosos revela menosprezo interior pelo valor do Criador. Deus merece o melhor da nossa colheita e das nossas vidas, repudiando a mediocridade de cultos feitos com sobras materiais e desdém.',
    life_application: 'Não ofereça ao Senhor aquilo que não lhe custa nada ou as sobras do seu tempo e recursos. Dedique o melhor das suas forças, talentos e dons para honrar o Reino dos Céus.'
  },

  // Levítico 23
  {
    book: 'Levítico',
    chapter: 23,
    section_order: 1,
    section_title: 'As Festas Solenes do Senhor: O Calendário Profético da Redenção',
    verse_range: '1-44',
    biblical_text: 'O ciclo das sete festas sagradas: Páscoa, Pães Asmos, Primícias, Pentecostes, Trombetas, Dia da Expiação e Tabernáculos, marcadas por santas convocações e repouso sabático.',
    exposition: 'O calendário agrícola e histórico de Israel aponta para o cronograma profético da salvação em Cristo: Sua morte pascal, Sua ressurreição como primícias, o derramamento do Espírito Santo no Pentecostes e a esperança da habitação eterna simbolizada nos Tabernáculos.',
    life_application: 'Organize o seu tempo e o ritmo da sua rotina ao redor da presença e das celebrações da graça de Deus. Descanse e festeje com alegria as grandes obras da redenção divina.'
  },

  // Levítico 24
  {
    book: 'Levítico',
    chapter: 24,
    section_order: 1,
    section_title: 'O Azeite Puro, os Pães da Proposição e a Justiça contra a Blasfêmia',
    verse_range: '1-23',
    biblical_text: 'A manutenção perpétua da lâmpada de azeite puro e os doze pães com incenso perante o Senhor; o julgamento do filho da mulher israelita que blasfemou o Nome Sagrado; e a lei da justa retribuição (Lex Talionis).',
    exposition: 'A luz contínua do candelabro e os pães semanais testemunham a presença e o sustento perpétuo de Deus sobre as doze tribos. A pena severa para o blasfemador protege a honra inegociável do Nome do Senhor perante a comunidade.',
    life_application: 'Trate o nome e a reputação de Deus com reverência inegociável. Seja uma lâmpada acesa de testemunho contínuo da fidelidade e do sustento divino em tempos de escuridão.'
  },

  // Levítico 25
  {
    book: 'Levítico',
    chapter: 25,
    section_order: 1,
    section_title: 'O Ano Sabático e o Grande Jubileu: A Redenção Econômica e a Liberdade',
    verse_range: '1-55',
    biblical_text: 'A terra descansa no sétimo ano; a cada cinquenta anos proclama-se o Jubileu com toque de trombeta: as propriedades retornam aos donos originais e os servos hebreus são postos em liberdade: \'A terra não se venderá perpetuamente, porque a terra é minha\'.',
    exposition: 'O Jubileu é o manifesto socioeconômico da graça divina, que impedia a perpetuação da miséria e o acúmulo ilimitado de terras. Como a terra e as pessoas pertencem exclusivamente a Deus, nenhuma dívida ou opressão humana poderia ser definitiva.',
    life_application: 'Entenda que seus bens e propriedades pertencem a Deus, sendo você apenas um mordomo fiel. Pratique generosidade e promova alívio e recomeço para os que enfrentam endividamento e aflição.'
  },

  // Levítico 26
  {
    book: 'Levítico',
    chapter: 26,
    section_order: 1,
    section_title: 'Os Dois Caminhos: Bênçãos da Aliança, Advertências Severas e a Graça do Arrependimento',
    verse_range: '1-46',
    biblical_text: 'Promessas de chuva, paz, segurança e comunhão íntima para a fidelidade; advertências progressivas de escassez, exílio e desolação para a rebelião; e a promessa inabalável de que Deus se lembrará da aliança patriarcal se o povo confessar suas iniquidades.',
    exposition: 'O capítulo recapitula a lógica pactual de Levítico. O juízo sobre a apostasia nunca é vingança cega, mas disciplina pedagógica redentora destinada a quebrar o orgulho e restaurar a comunhão com o Deus fiel que jamais anula as Suas promessas.',
    life_application: 'A obediência aos mandamentos de Deus traz paz e segurança interior duradouras. E, nas horas de queda, confie que o coração contrito e arrependido sempre encontra acolhimento e perdão no Senhor.'
  },

  // Levítico 27
  {
    book: 'Levítico',
    chapter: 27,
    section_order: 1,
    section_title: 'A Avaliação dos Votos e os Dízimos Santos: O Valor da Devoção Sincera',
    verse_range: '1-34',
    biblical_text: 'Tabelas de estimativa e resgate de pessoas, casas, campos e animais dedicados voluntariamente ao Senhor por voto; a consagração irrevogável das coisas anatematizadas e a santidade dos dízimos da terra e do rebanho.',
    exposition: 'O livro de Levítico encerra ensinando seriedade e discernimento na formulação de votos a Deus. Tudo o que é consagrado ao Senhor deve ser tratado com lealdade inabalável, honrando compromissos assumidos perante o santuário com integridade financeira e pessoal.',
    life_application: 'Cumpra os votos e compromissos que você assumiu com Deus e com o próximo. Seja fiel na administração dos seus recursos materiais, reconhecendo que a primazia de tudo pertence ao Senhor.'
  }
];

// 3. Atualizar em transação os capítulos 11 a 27 de Levítico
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
  for (const item of leviticoSegundaMetade) {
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

const totalLevitico = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Levítico') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Levítico') as { chapter: number }[];

console.log('\n🎉 Atualização de Levítico 11 a 27 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Levítico: ${totalLevitico.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Levítico: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
