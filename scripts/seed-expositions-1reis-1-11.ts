import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

interface SectionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const sections: SectionSeed[] = [
  {
    book: '1 Reis',
    chapter: 1,
    section_order: 1,
    section_title: 'A Conspiração de Adonias, a Intervenção de Natã e a Unção de Salomão',
    verse_range: '1-53',
    biblical_text: 'Davi envelhece; Adonias autoproclama-se rei em En-Rogel com o apoio de Joabe e Abiatar; o profeta Natã e Bate-Seba alertam Davi sobre a promessa divina; Salomão é montado na mula real, levado a Giom e ungido rei sob o toque de trombetas; a conspiração de Adonias desmorona e ele agarra as pontas do altar buscando clemência.',
    exposition: 'A ambição política humana tenta usurpar o trono, mas a providência soberana de Deus cumpre Sua aliança através da coragem profética de Natã e da lealdade vigilante de Bate-Seba. A unção de Salomão em Giom confirma que a liderança legítima nasce da promessa do Senhor e não de golpes partidários.',
    life_application: 'Não force portas nem use conspirações para alcançar posições de liderança ou reconhecimento. Aquilo que Deus prometeu e estabeleceu se cumprirá com paz e autoridade no tempo oportuno.',
  },
  {
    book: '1 Reis',
    chapter: 2,
    section_order: 1,
    section_title: 'O Testamento Pastoral de Davi e a Purificação Inicial do Trono',
    verse_range: '1-46',
    biblical_text: 'Davi instrui Salomão no leito de morte: \'Sê forte e sê homem; guarda os preceitos do Senhor teu Deus\'; Salomão executa a justiça punindo a traição de Adonias, destitui Abiatar do sacerdócio cumprindo a profecia sobre a casa de Eli, e pune Joabe e Simei: \'E o reino foi confirmado nas mãos de Salomão\'.',
    exposition: 'O encargo derradeiro de Davi não prioriza manobras militares, mas a fidelidade inegociável à Lei mosaica como base da bênção dinástica. A purificação da corte por Salomão removeu conspiradores sanguinários, estabelecendo o governo sob ordem e justiça civil limpa.',
    life_application: 'Lidere a sua vida com firmeza de caráter e lealdade irrestrita à Palavra de Deus. Afaste influências tóxicas e desleais que tentam contaminar a pureza e a paz da sua caminhada espiritual.',
  },
  {
    book: '1 Reis',
    chapter: 3,
    section_order: 1,
    section_title: 'O Sonho em Gibeão, a Petição por Sabedoria e o Julgamento das Duas Mães',
    verse_range: '1-28',
    biblical_text: 'Salomão sacrifica em Gibeão; Deus lhe aparece em sonho dizendo: \'Pede o que queres que eu te dê\'; Salomão confessa-se como uma criança e pede um coração sábio para julgar o povo; Deus lhe concede sabedoria sem igual, além de riquezas e glória; o discernimento sublime na causa das duas meretrizes e o bebê vivo.',
    exposition: 'A oração de Salomão revela nobreza: ele não pede riquezas, vida longa ou a cabeça de inimigos, mas discernimento moral (Shema Lev - coração ouvinte) para servir ao povo. O teste das meretrizes comprova que a verdadeira sabedoria divina manifesta-se em favor dos mais humildes e marginalizados.',
    life_application: 'Peça a Deus sabedoria e discernimento espiritual acima de bens materiais ou prestígio passageiro. Quando você prioriza o entendimento do Reino, o Senhor acrescenta graciosamente tudo o que é necessário.',
  },
  {
    book: '1 Reis',
    chapter: 4,
    section_order: 1,
    section_title: 'A Organização do Reino, a Paz Territorial e a Fama Universal do Sábio',
    verse_range: '1-34',
    biblical_text: 'A estrutura dos doze intendentes regionais para abastecer a corte; Judá e Israel vivem em paz \'cada um debaixo da sua videira e da sua figueira\'; a sabedoria enciclopédica de Salomão compondo três mil provérbios e mil e cinco cânticos sobre botânica, zoologia e vida moral, atraindo reis de toda a terra.',
    exposition: 'O ápice do Reino Unido reflete o ideal do Shalom teocrático: fartura econômica, segurança fronteiriça e justiça acessível. A expressão \'debaixo da sua videira\' antecipa a paz messiânica profética, onde a criação e a sociedade florescem harmoniosamente sob a bênção divina.',
    life_application: 'Administre seus recursos, tempo e talentos com ordem, generosidade e excelência. Busque viver em paz com todos, promovendo um ambiente de bem-estar, prosperidade e edificação mútua.',
  },
  {
    book: '1 Reis',
    chapter: 5,
    section_order: 1,
    section_title: 'A Aliança com Hirão de Tiro e os Preparativos com os Cedros do Líbano',
    verse_range: '1-18',
    biblical_text: 'Salomão envia mensagem a Hirão, rei de Tiro, propondo aliança para fornecer cedros e ciprestes do Líbano em troca de trigo e azeite puro batido; organização de trinta mil trabalhadores israelitas e dezenas de milhares de carregadores e canteiros cortando grandes pedras de valor.',
    exposition: 'A construção do templo mobiliza diplomacia internacional pacífica e cooperação comercial honrada. Nações gentílicas fornecem materiais e artífices experientes para a casa do Senhor, prenunciando a inclusão de todos os povos na adoração ao único Deus verdadeiro.',
    life_application: 'Estabeleça relações comerciais e de trabalho pautadas na honra, justiça e respeito mútuo. Dedique materiais e competências profissionais de alto valor para edificar aquilo que glorifica a Deus.',
  },
  {
    book: '1 Reis',
    chapter: 6,
    section_order: 1,
    section_title: 'A Arquitetura do Templo: 480 Anos Após o Êxodo e a Promessa Condicional',
    verse_range: '1-38',
    biblical_text: 'No quarto ano do reinado de Salomão, exatamente 480 anos após a saída do Egito, inicia-se a edificação do Templo com pedras já talhadas na pedreira para não se ouvir martelo na obra; detalhes do ouro puro, querubins de madeira de oliveira e o Santo dos Santos; Deus reafirma a promessa se Salomão guardar os mandamentos.',
    exposition: 'A edificação do Templo é o marco cronológico central da história sagrada veterotestamentária. O silêncio solene no canteiro de obras expressava temor reverente perante o sagrado. A palavra divina no meio da construção adverte: a aliança se apoia na obediência interior, não nas paredes de pedra.',
    life_application: 'Mais do que edificar templos visíveis ou erguer projetos grandiosos, Deus deseja habitar em corações obedientes. Consagre sua vida em reverência santa, pois o seu corpo é templo vivo do Espírito Santo.',
  },
  {
    book: '1 Reis',
    chapter: 7,
    section_order: 1,
    section_title: 'Os Palácios Reais, as Colunas Jaquim e Boaz e as Obras em Bronze de Hurão',
    verse_range: '1-51',
    biblical_text: 'A construção do palácio real e do Pórtico do Juízo; as obras de bronze forjadas pelo mestre artesão Hurão de Tiro: as colunas monumentais Jaquim (\'Ele estabelece\') e Boaz (\'Nele há força\'), o Mar de Bronze sobre doze bois e os dez lavatórios ornamentados.',
    exposition: 'A arte e a excelência técnica atingem o ápice a serviço da liturgia do santuário. As duas grandes colunas na entrada do pórtico eram testemunhas visuais perpétuas para todo adorador que entrava: a segurança de Israel depende exclusivamente do poder e da fidelidade soberana do Criador.',
    life_application: 'Firme a sua vida nas colunas da força e do estabelecimento que procedem unicamente de Deus. Coloque seus talentos técnicos e habilidades artísticas a serviço da glória do Reino.',
  },
  {
    book: '1 Reis',
    chapter: 8,
    section_order: 1,
    section_title: 'A Nuvem da Glória que Enche o Templo e a Oração Dedicatória de Salomão',
    verse_range: '1-66',
    biblical_text: 'A Arca é introduzida solenemente no Santo dos Santos pelos sacerdotes; a nuvem da glória enche a Casa de tal modo que os ministros não podiam ter-se em pé; Salomão prostra-se de joelhos com as mãos erguidas aos céus em grandiosa oração intercessória por perdão em tempos de pecado, seca, peste e exílio; abençoa o povo e oferece abundantes sacrifícios.',
    exposition: 'O clímax do livro de Reis: a descida da Shekinah divina sela a habitação do Senhor na casa terrena. A sublime oração de Salomão manifesta teologia profunda de intercessão, reconhecendo que os céus dos céus não podem conter a Deus e abrindo as portas do Templo para a oração do estrangeiro gentio.',
    life_application: 'Aproxime-se do Senhor com ousadia intercessória e humildade de coração. Clame por perdão e restauração, confiando que os ouvidos do Pai celestial estão sempre abertos ao clamor do pecador arrependido.',
  },
  {
    book: '1 Reis',
    chapter: 9,
    section_order: 1,
    section_title: 'A Segunda Aparição de Deus a Salomão e a Advertência sobre a Desolação',
    verse_range: '1-28',
    biblical_text: 'Deus aparece a Salomão pela segunda vez em sonho: consagra o templo e promete firmar o trono se houver fidelidade; adverte com severidade que se Israel se desviar para a idolatria, o Templo se tornaria escombros e objeto de espanto perante os que passassem; as cidades dadas a Hirão e a frota naval em Eziom-Geber.',
    exposition: 'Deus renova a aliança, mas estabelece a seriedade incondicional da responsabilidade moral. Nenhum edifício sagrado, por mais esplêndido e coberto de ouro que seja, substitui a integridade pactual. A profecia da ruína do templo antecipa o julgamento babilônico com séculos de antecedência.',
    life_application: 'Não confie em rituais religiosos ou tradições familiares para encobrir relaxamento moral. Permaneça leal e obediente a Deus, guardando o coração contra a sedução da frieza espiritual.',
  },
  {
    book: '1 Reis',
    chapter: 10,
    section_order: 1,
    section_title: 'A Visita da Rainha de Sabá, o Trono de Marfim e a Fartura de Ouro',
    verse_range: '1-29',
    biblical_text: 'A rainha de Sabá visita Jerusalém com especiarias e ouro para provar Salomão com perguntas difíceis; fica sem fôlego diante da sabedoria, da ordem da mesa e do culto, confessando: \'Não me contaram a metade\'; o trono monumental de marfim revestido de ouro com doze leões; prata era tratada como pedras em Jerusalém.',
    exposition: 'A visita da rainha do sul confirma a vocação de Israel de ser luz para as nações gentílicas. O assombro da monarca ao contemplar a sabedoria e a ordem do reino prenuncia o testemunho de Jesus em Mateus 12:42: \'Eis aqui quem é maior do que Salomão\'.',
    life_application: 'Que a ordem, a integridade e a sabedoria da sua vida despertem naqueles que o cercam o desejo de conhecer o Deus verdadeiro. Reflita a nobreza e a generosidade do Reino de Cristo no seu testemunho.',
  },
  {
    book: '1 Reis',
    chapter: 11,
    section_order: 1,
    section_title: 'A Queda Trágica de Salomão: Mulheres Estrangeiras, Corações Desviados e o Reino Rasgado',
    verse_range: '1-43',
    biblical_text: 'Na velhice, Salomão apega-se a setecentas princesas e trezentas concubinas estrangeiras que lhe pervertem o coração para seguir Astarote, Moloque e Quemos; Deus se ira e decreta que rasgará dez tribos do reino; levantam-se adversários (Hadade e Rezom); o profeta Aías rasga sua capa em doze pedaços entregando dez a Jeroboão; morre Salomão após quarenta anos de reinado.',
    exposition: 'O capítulo mais melancólico do Reino Unido: o homem a quem Deus concedeu sabedoria incomparável e que apareceu duas vezes em sonhos termina em apostasia sincrética tolerando a crueldade de deuses pagãos. A fraqueza moral e a quebra das advertências de Deuteronômio 17 despedaçam a unidade nacional.',
    life_application: 'A sabedoria do passado não garante fidelidade no presente. Vigie suas inclinações e relacionamentos íntimos, guardando o coração leal a Deus até o fim dos seus dias sem fazer concessões ao pecado.',
  },
];

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = '1 Reis' AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '1 Reis'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '1 Reis' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 1 Reis 1 a 11 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 1 Reis: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Reis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
