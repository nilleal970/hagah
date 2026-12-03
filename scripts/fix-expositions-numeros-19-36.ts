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

// 2. Dados exegéticos e expositivos calibrados individualmente para Números 19 a 36
const numerosSegundaMetade: ExpositionSection[] = [
  // Números 19
  {
    book: 'Números',
    chapter: 19,
    section_order: 1,
    section_title: 'A Novilha Vermelha e a Água da Purificação para a Contaminação da Morte',
    verse_range: '1-22',
    biblical_text: 'O sacrifício fora do arraial da novilha ruiva perfeita, cujas cinzas misturadas com água corrente servem de água lustral para purificar quem teve contato com a morte humana.',
    exposition: 'No contexto da geração condenada a morrer no deserto, a contaminação por contato com cadáveres era diária. As cinzas da novilha vermelha apontam profeticamente para o sangue de Cristo que, oferecido pelo Espírito Eterno, purifica a nossa consciência das obras mortas para servirmos ao Deus vivo (Hb 9:13-14).',
    life_application: 'Não viva prostrado pelo impacto e pela contaminação do luto ou de experiências de morte espiritual ao seu redor. A graça purificadora de Cristo restaura o vigor da sua comunhão diária com Deus.'
  },

  // Números 20
  {
    book: 'Números',
    chapter: 20,
    section_order: 1,
    section_title: 'A Morte de Miriã, as Águas de Meribá e a Falha Trágica de Moisés',
    verse_range: '1-29',
    biblical_text: 'Miriã morre em Cades; o povo protesta por sede; Deus manda falar à rocha, mas Moisés bate nela duas vezes em ira e é impedido de entrar na terra prometida; Arão morre no monte Hor.',
    exposition: 'A ira impulsiva e o descontrole emocional custaram caro a Moisés. Ao golpear a rocha com arrogância verbal diante do povo (\'ouvireis vós agora, rebeldes?\'), Moisés falhou em santificar a Deus perante a congregação, ensinando que a santidade de Deus deve ser honrada mesmo sob provocação extrema.',
    life_application: 'Vigie as suas emoções e palavras nas horas de esgotamento e pressão. Nunca desconte suas frustrações naqueles que Deus chamou você para pastorear e edificar.'
  },

  // Números 21
  {
    book: 'Números',
    chapter: 21,
    section_order: 1,
    section_title: 'A Vitória em Hormá, a Serpente de Bronze e os Cantos no Deserto',
    verse_range: '1-35',
    biblical_text: 'Israel derrota os cananeus em Arade; nova murmuração atrai serpentes abrasadoras; Moisés ergue a serpente de bronze sobre uma haste para curar os que olhassem com fé; vitória sobre Seom e Ogue.',
    exposition: 'A serpente de bronze é o tipo messiânico clássico explicitado por Jesus em João 3:14: assim como Moisés levantou a serpente, o Filho do Homem foi levantado na cruz para conceder vida eterna. A cura não residia no metal, mas no ato de fé obediente ao contemplar o meio de salvação provido por Deus.',
    life_application: 'Quando ferido pelo veneno da culpa, da acusação ou do desânimo, desvie os olhos das próprias feridas e olhe com fé para a cruz de Cristo, onde reside a salvação completa.'
  },

  // Números 22
  {
    book: 'Números',
    chapter: 22,
    section_order: 1,
    section_title: 'Balaque Contrata Balaão e o Alerta da Jumenta que Fala',
    verse_range: '1-41',
    biblical_text: 'Balaque, rei de Moabe, envia presentes a Balaão para amaldiçoar Israel; Deus o adverte; a jumenta enxerga o Anjo do Senhor com a espada desembainhada, desvia o passo e fala confrontando a cegueira do adivinho.',
    exposition: 'O amor ao lucro obscurece o discernimento moral. A ironia divina é magistral: um animal irracional vê a realidade espiritual do juízo divino enquanto o profeta famoso, cego pela cobiça, é incapaz de enxergar o perigo iminente perante a sua vida.',
    life_application: 'Não permita que ambições materiais ou recompensas financeiras ceguem os seus olhos espirituais. Mantenha o discernimento sensível e submisso à vontade de Deus.'
  },

  // Números 23
  {
    book: 'Números',
    chapter: 23,
    section_order: 1,
    section_title: 'Os Primeiros Oráculos de Balaão: Deus Não é Homem para que Minta',
    verse_range: '1-30',
    biblical_text: 'Balaão ergue altares em Quiriat-Huzote; Deus põe Sua palavra em sua boca proclamando que Israel habita a sós e não pode ser amaldiçoado: \'Deus não é homem para que minta, nem filho do homem para que se arrependa\'.',
    exposition: 'A soberania de Deus frustra todo intento oculto ou conspiração pagã. Israel nem sequer sabia do ataque espiritual nos altos de Moabe, enquanto Deus intervinha nos bastidores transformando cada tentativa de maldição em bênção irrevogável.',
    life_application: 'Quem está guardado na aliança do Deus vivo não precisa temer feitiçarias, invejas ou palavras de maldição. Descanse na promessa de que Deus cuida de você mesmo quando você não vê.'
  },

  // Números 24
  {
    book: 'Números',
    chapter: 24,
    section_order: 1,
    section_title: 'A Estrela de Jacó e a Visão do Cetro Triunfante',
    verse_range: '1-25',
    biblical_text: 'Balaão desiste dos encantamentos, contempla os arraiais de Israel sob o Espírito de Deus e profetiza: \'Uma estrela sairá de Jacó, e um cetro se levantará de Israel\', anunciando a ruína dos inimigos de Deus.',
    exposition: 'O ápice dos oráculos de Balaão traz uma das mais sublimes profecias messiânicas do Pentateuco. A estrela e o cetro apontam para o Rei davídico e, ultimamente, para Cristo, que reina com autoridade suprema sobre todas as nações da terra.',
    life_application: 'Jesus Cristo é a resplandecente Estrela da Manhã que dissipa as trevas do medo e da desesperança. Submeta todos os seus projetos ao cetro de justiça do Seu Reino.'
  },

  // Números 25
  {
    book: 'Números',
    chapter: 25,
    section_order: 1,
    section_title: 'A Apostasia em Baal-Peor e a Aliança de Paz de Fineias',
    verse_range: '1-18',
    biblical_text: 'Israel se prostitui com as filhas de Moabe e se curva aos ídolos em Sitim; a praga ceifa vinte e quatro mil pessoas; Fineias trespassa os transgressores descarados e Deus lhe concede a aliança de sacerdócio perpétuo.',
    exposition: 'O que Balaque não conseguiu por confronto espiritual exterior obteve por sedução moral e licenciosidade carnal interna. O zelo santo de Fineias contra a blasfêmia aberta cessou a ira de Deus e protegeu o remanescente da nação.',
    life_application: 'Proteja as fronteiras do seu coração contra a sedução do relativismo moral. Tenha coragem e santo zelo para se posicionar firmemente ao lado da verdade e da justiça.'
  },

  // Números 26
  {
    book: 'Números',
    chapter: 26,
    section_order: 1,
    section_title: 'O Segundo Censo nas Campinas de Moabe: A Nova Geração Pronta para a Herança',
    verse_range: '1-65',
    biblical_text: 'Contagem dos homens de vinte anos para cima após a praga, totalizando 601.730 guerreiros; nenhum homem do primeiro censo restava vivo, exceto Josué e Calebe, confirmando a palavra de Deus.',
    exposition: 'O segundo censo marca a renovação da esperança à beira da travessia. A antiga geração incrédula pereceu no deserto, mas Deus não desiste de Seu plano: Ele ergueu uma nova geração purificada e pronta para assumir a herança da promessa.',
    life_application: 'Deus renova a esperança e abre caminhos mesmo após temporadas de perdas e falhas do passado. Esteja pronto para viver o novo tempo que o Senhor está abrindo para a sua vida.'
  },

  // Números 27
  {
    book: 'Números',
    chapter: 27,
    section_order: 1,
    section_title: 'A Causa das Filhas de Salfaade e a Investidura Pública de Josué',
    verse_range: '1-23',
    biblical_text: 'Maca, Noa, Hogla, Milca e Tirza reivindicam o direito de herança das terras de seu falecido pai e Deus confirma o direito da mulher israelita; Moisés impõe as mãos sobre Josué, transmitindo-lhe autoridade perante o sacerdote Eleazar.',
    exposition: 'A causa das filhas de Salfaade é um marco pioneiro de equidade jurídica e dignidade nas Escrituras. A transição de Moisés para Josué demonstra a preocupação do líder com a continuidade da obra: o povo não pode ficar \'como ovelhas que não têm pastor\'.',
    life_application: 'Defenda a justiça e o direito legítimo daqueles que não têm voz no sistema. Invista com generosidade na formação de novos líderes para que o legado de fé continue avançando.'
  },

  // Números 28
  {
    book: 'Números',
    chapter: 28,
    section_order: 1,
    section_title: 'O Calendário das Ofertas Contínuas: O Ritmo da Devoção Diária',
    verse_range: '1-31',
    biblical_text: 'Prescrições detalhadas das ofertas de manjares, azeite e holocaustos diários pela manhã e à tarde, os sacrifícios adicionais do sábado, o início de cada mês e as festas dos Pães Asmos e Primícias.',
    exposition: 'O culto a Deus exige constância rítmica diária. A ordem dos sacrifícios ininterruptos mantinha viva a consciência de que a vida, o trabalho e o sustento de cada dia são sustentados pela graça e merecem adoração permanente.',
    life_application: 'Não limite sua devoção a encontros ocasionais ou cultos de fim de semana. Cultive um ritmo diário de comunhão, oração matutina e gratidão vespertina diante do Senhor.'
  },

  // Números 29
  {
    book: 'Números',
    chapter: 29,
    section_order: 1,
    section_title: 'As Solenidades do Sétimo Mês: Trombetas, Yom Kippur e os Tabernáculos',
    verse_range: '1-40',
    biblical_text: 'O calendário especial do sétimo mês: a Festa das Trombetas com toques de júbilo, o Dia da Expiação com aflição de alma, e os oito dias de celebração da Festa das Cabanas com abundantes ofertas voluntárias.',
    exposition: 'O sétimo mês concentrava o ápice espiritual do ano litúrgico de Israel: o despertar da atenção pelas trombetas, a reconciliação e perdão solene no Yom Kippur e a celebração jubilosa da providência nos Tabernáculos.',
    life_application: 'Saiba discernir as estações da sua jornada espiritual: há momentos de quebrantamento e oração profunda, e tempos de celebrar com festa as colheitas e livramentos do Senhor.'
  },

  // Números 30
  {
    book: 'Números',
    chapter: 30,
    section_order: 1,
    section_title: 'A Seriedade da Palavra Empenhada e as Leis sobre os Votos',
    verse_range: '1-16',
    biblical_text: 'A obrigação inegociável do homem de cumprir o voto que pronunciou perante Deus (\'não violará a sua palavra\') e a regulamentação sobre votos e juramentos de dependência familiar no lar.',
    exposition: 'A integridade da fala reflete o temor a Deus. Na ética bíblica, juramentos e votos voluntários não podem ser tratados com leviano esquecimento ou desdém; a palavra empenhada diante do Altíssimo deve ser honrada com firmeza de caráter.',
    life_application: 'Seja fiel aos compromissos e promessas que você assumiu perante Deus e as pessoas. Que o seu falar seja \'sim, sim; não, não\', refletindo integridade e confiabilidade em tudo o que faz.'
  },

  // Números 31
  {
    book: 'Números',
    chapter: 31,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, o Fim de Balaão e a Pureza dos Despojos',
    verse_range: '1-54',
    biblical_text: 'Doze mil guerreiros selecionados derrotam os príncipes midianitas que seduziram Israel em Peor; Balaão é morto ao fio da espada; os despojos são purificados pelo fogo e pela água, e os capitães trazem ofertas de gratidão sem faltar nenhum soldado.',
    exposition: 'A justiça divina confronta os arquitetos da corrupção moral que quase destruiu a aliança. A preservação milagrosa de cada um dos soldados no combate desperta espontânea oferta voluntária de ouro para o santuário como memorial perene.',
    life_application: 'Deus é o Seu escudo nas batalhas espirituais e preserva a sua integridade perante as investidas do inimigo. Celebre cada vitória consagrando ao Senhor o fruto dos seus livramentos.'
  },

  // Números 32
  {
    book: 'Números',
    chapter: 32,
    section_order: 1,
    section_title: 'A Opção de Rúben e Gade: Conquista Compartilhada da Promessa',
    verse_range: '1-42',
    biblical_text: 'As tribos pastoris de Rúben e Gade pedem terras a leste do Jordão; Moisés os adverte contra o desânimo dos irmãos; eles se comprometem sob juramento a lutar armados na vanguarda até que todas as tribos herdem Canaã.',
    exposition: 'O perigo do comodismo individualista é desarmado pela solidariedade de aliança. Nenhuma tribo podia desfrutar de repouso confortável enquanto os demais irmãos estivessem combatendo na frente de batalha pela posse da promessa.',
    life_application: 'Não busque descanso e prosperidade pessoal ignorando as lutas e necessidades da sua comunidade de fé. Caminhe ombro a ombro, cooperando para que todos alcancem as promessas de Deus.'
  },

  // Números 33
  {
    book: 'Números',
    chapter: 33,
    section_order: 1,
    section_title: 'O Memorial das Quarenta Jornadas: Da Escravidão do Nilo às Campinas de Moabe',
    verse_range: '1-56',
    biblical_text: 'Moisés registra por escrito cada uma das quarenta e duas estações da peregrinação desde o Egito e o deserto até as campinas de Moabe, recebendo a ordem solene de expulsar todos os ídolos e habitantes de Canaã.',
    exposition: 'O capítulo é o diário oficial de bordo da fidelidade divina. Cada parada no mapa — mesmo os locais de rebelião e sede — servia como marco pedagógico de que Deus esteve presente, sustentando milagrosamente cada passo da travessia.',
    life_application: 'Mantenha um diário espiritual dos caminhos por onde Deus tem conduzido você. Recordar as dificuldades superadas fortalece a esperança para os novos passos da caminhada.'
  },

  // Números 34
  {
    book: 'Números',
    chapter: 34,
    section_order: 1,
    section_title: 'As Fronteiras de Canaã e os Líderes da Partilha Territorial',
    verse_range: '1-29',
    biblical_text: 'O Senhor demarca as fronteiras exatas da terra prometida a ocidente, oriente, norte e sul; Eleazar e Josué são encarregados, junto com um príncipe de cada tribo, de coordenar a partilha da herança.',
    exposition: 'Deus estabelece limites saudáveis e seguros para o Seu povo. A herança prometida não era uma aspiração vaga, mas um território concreto, geograficamente delimitado, destinado a abrigar uma sociedade justa e santa sob o reinado divino.',
    life_application: 'Deus tem porções e limites definidos para o seu crescimento. Respeite os limites éticos e espirituais estabelecidos pela Palavra e cuide com diligência da porção que o Senhor lhe confiou.'
  },

  // Números 35
  {
    book: 'Números',
    chapter: 35,
    section_order: 1,
    section_title: 'As Cidades dos Levitas e as Seis Cidades de Refúgio',
    verse_range: '1-34',
    biblical_text: 'Quarenta e oito cidades com seus campos circundantes são designadas aos levitas; seis cidades de refúgio são reservadas para acolher e proteger o autor de homicídio involuntário contra a vingança de sangue até o julgamento justo.',
    exposition: 'A lei das cidades de refúgio revela a soberana preocupação de Deus com a presunção de inocência e a moderação judicial. A permanência do fugitivo sob refúgio até a morte do sumo sacerdote prenuncia o abrigo salvífico que encontramos em Cristo, nosso Sumo Sacerdote eterno.',
    life_application: 'Seja um instrumento de acolhimento, refúgio e pacificação em tempos de conflito. Em Jesus Cristo encontramos o refúgio seguro onde a condenação do pecado não tem mais poder sobre nós.'
  },

  // Números 36
  {
    book: 'Números',
    chapter: 36,
    section_order: 1,
    section_title: 'A Preservação da Herança das Filhas e a Conclusão do Livro',
    verse_range: '1-13',
    biblical_text: 'Os líderes de Gileade levantam a questão da preservação patrimonial; Deus determina que as filhas que herdarem terras devem casar-se dentro da própria tribo para não transferir patrimônio territorial; o livro encerra perante o Jordão, em Jericó.',
    exposition: 'O encerramento de Números equilibra a justiça individual concedida às mulheres com a preservação do equilíbrio social e econômico de toda a comunidade. O livro que começou com um exército saindo do Sinai termina com um povo maduro e organizado, acampado junto ao Jordão, pronto para dar o salto da posse da promessa.',
    life_application: 'Deus harmoniza o cuidado individualizado com a saúde e a unidade do corpo comunitário. Guarde com fidelidade a sua herança espiritual e prepare-se com determinação para tomar posse das promessas eternas.'
  }
];

// 3. Atualizar em transação os capítulos 19 a 36 de Números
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
  for (const item of numerosSegundaMetade) {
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

const totalNumeros = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Números') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Números') as { chapter: number }[];

console.log('\n🎉 Calibração de Números 19 a 36 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Números: ${totalNumeros.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Números: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
