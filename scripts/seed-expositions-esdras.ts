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

const sections: ExpositionSection[] = [
  {
    book: 'Esdras',
    chapter: 1,
    section_order: 1,
    section_title: 'O Edito Providencial de Ciro, o Despertar do Espírito e a Devolução dos Vasos Sagrados',
    verse_range: '1-11',
    biblical_text: 'No primeiro ano de Ciro, rei da Pérsia, cumpre-se a profecia de Jeremias com a proclamação oficial em todo o império autorizando os judeus a regressarem a Jerusalém para edificar a Casa do Senhor; o povo vizinho contribui com prata, ouro e ofertas voluntárias; Ciro restitui cinco mil e quatrocentos utensílios de ouro e prata confiscados por Nabucodonosor, entregando-os a Sesbazar, príncipe de Judá.',
    exposition: 'A história da salvação revela a soberania divina operando sobre as decisões de um monarca gentio. O despertar interior do coração de Ciro demonstra que os governantes da terra movem-se conforme a vontade de Deus para cumprir os Seus decretos pactuais, preservando e devolvendo com fidelidade milimétrica o que havia sido profanado no cativeiro.',
    life_application: 'Confie na soberania de Deus para abrir portas improváveis e mover circunstâncias a seu favor. O que parece ter sido perdido em estações difíceis pode ser restituído com integridade pela mão provedora do Senhor.',
  },
  {
    book: 'Esdras',
    chapter: 2,
    section_order: 1,
    section_title: 'O Censo dos Primeiros Repatriados: Famílias da Aliança e a Oferta Voluntária em Sião',
    verse_range: '1-70',
    biblical_text: 'O catálogo detalhado das quase cinquenta mil pessoas que regressaram da Babilônia sob a liderança de Zorobabel e Jesua: famílias laicas, sacerdotes, levitas, cantores, porteiros e servidores do Templo; os que não conseguiram comprovar sua genealogia sacerdotal foram temporariamente excluídos do sacerdócio até consultar o Urim e Tumim; ao chegarem aos escombros do Templo, os chefes ofertaram generosamente para a reconstrução.',
    exposition: 'A minuciosa lista genealógica não é mera burocracia documental, mas memorial da graça salvadora: cada família repatriada representa uma testemunha viva da preservação do remanescente da promessa messiânica. O rigor com a linhagem sacerdotal estabelece que a aproximação das coisas santas exige comprovação de legitimidade e pureza vocacional.',
    life_application: 'Valorize a sua identidade espiritual e o legado da fé na sua família. Dedique o melhor dos seus recursos e talentos com generosidade e desprendimento voluntário para edificar e restaurar aquilo que foi arruinado.',
  },
  {
    book: 'Esdras',
    chapter: 3,
    section_order: 1,
    section_title: 'O Altar Reerguido em Meio ao Temor, as Festas e o Misto de Choro e Júbilo nos Fundamentos',
    verse_range: '1-13',
    biblical_text: 'No sétimo mês, o povo une-se em Jerusalém como um só homem; Jesua e Zorobabel reconstroem primeiro o Altar de Holocausto sobre suas antigas bases, apesar do temor dos povos ao redor; celebram a Festa dos Tabernáculos com holocaustos contínuos; no segundo ano assentam os alicerces do Templo sob o louvor de trombetas e címbalos; os sacerdotes e anciãos que viram o primeiro Templo choram em alta voz, enquanto os mais jovens bradam de alegria, ouvindo-se o som de longe.',
    exposition: 'A ordem das prioridades no retorno pós-exílico é instrutiva: antes de levantar paredes ou muralhas de defesa militar, restabelece-se o altar da expiação diária. O choque emocional no assentamento dos fundamentos reflete a dor da memória diante de uma glória passada associada à gratidão sincera por um recomeço real concedido pela graça.',
    life_application: 'Priorize o altar da oração e comunhão com Deus antes de iniciar projetos externos ou buscar defesas humanas. Não despreze os começos modestos nem se prenda a comparações nostálgicas que sufocam a alegria do presente.',
  },
  {
    book: 'Esdras',
    chapter: 4,
    section_order: 1,
    section_title: 'A Recusa do Sincretismo, a Resistência Samaritana e a Paralisação Política das Obras',
    verse_range: '1-24',
    biblical_text: 'Os adversários de Judá propõem ajudar na edificação alegando buscar o mesmo Deus; Zorobabel e Jesua recusam a aliança sincrética declarando exclusividade na construção; os inimigos desanimam o povo, subornam conselheiros contra eles durante todo o reinado de Ciro até Dario e enviam cartas de difamação acusando os judeus de rebelião perante o rei Artaxerxes, conseguindo ordem judicial para paralisar a obra do Templo pela força das armas.',
    exposition: 'A firme recusa em acolher ajudas duvidosas preservou a pureza da fé contra o perigo letal da assimilação cultural. O capítulo expõe a estratégia adversária: tentar infiltração ecumênica frouxa e, diante da recusa ética, articular campanhas jurídicas e burocráticas de desinformação e intimidação para emperrar o avanço da obra de Deus.',
    life_application: 'Não negocie convicções de fé por conveniências diplomáticas ou parcerias precipitadas. Mantenha a serenidade diante de oposições e entraves burocráticos, sabendo que as pausas circunstanciais não anulam os propósitos finais do Senhor.',
  },
  {
    book: 'Esdras',
    chapter: 5,
    section_order: 1,
    section_title: 'A Voz Encorajadora de Ageu e Zacarias e a Carta Equilibrada do Governador Tatenai',
    verse_range: '1-17',
    biblical_text: 'Os profetas Ageu e Zacarias profetizam aos judeus e reanimam Zorobabel e Jesua, que recomeçam a construção com ousadia; Tatenai, governador além do Eufrates, questiona quem autorizou a reconstrução; os líderes respondem com serenidade afirmando serem servos do Deus dos céus e da terra e citando o decreto original de Ciro; Tatenai envia relatório objetivo e imparcial ao rei Dario pedindo busca nos arquivos reais da Babilônia.',
    exposition: 'O ministério profético é o dínamo espiritual que quebra a paralisia do medo e da inércia burocrática. A postura dos líderes perante as autoridades persas combina coragem confessional firme com respeito institucional polido, evidenciando que a convicção de fé desarma confrontos violentos e abre caminho para soluções fundamentadas na verdade.',
    life_application: 'Esteja atento às vozes proféticas que reacendem a fé e o ânimo na sua jornada. Preste contas das suas ações com transparência, serenidade e clareza, honrando a verdade em todas as instâncias civis e profissionais.',
  },
  {
    book: 'Esdras',
    chapter: 6,
    section_order: 1,
    section_title: 'O Decreto Confirmado nos Arquivos de Ecbátana, a Dedicação Festiva e a Páscoa Restaurada',
    verse_range: '1-22',
    biblical_text: 'O rolo do edito de Ciro é achado na fortaleza de Ecbátana; Dario expede decreto ordenando a Tatenai que não impeça a obra e financie os custos com as rendas reais da província sob pena de morte por empalação aos desobedientes; o Templo é concluído no sexto ano de Dario; os repatriados celebram a dedicação com abundantes sacrifícios e alegre Páscoa purificando-se de toda contaminação pagã.',
    exposition: 'A vitória teológica atinge o ápice: o tesouro do império persa é revertido para subsidiar o culto ao Deus vivo no Templo de Jerusalém. O autor sublinha que a alegria do povo decorreu da convicção de que foi o próprio Senhor quem moveu o coração do soberano estrangeiro para fortalecer as mãos dos trabalhadores na reedificação da Casa sagrada.',
    life_application: 'Deus é especialista em transformar acusações e obstáculos em plataformas de provisão abundante e livramento. Persevere no cumprimento do seu chamado e celebre cada conquista com pureza de coração e comunhão fraternal.',
  },
  {
    book: 'Esdras',
    chapter: 7,
    section_order: 1,
    section_title: 'A Chegada de Esdras: A Tríplice Vocação do Escriba e o Rescrito Generoso de Artaxerxes',
    verse_range: '1-28',
    biblical_text: 'Décadas depois, Esdras sobe de Babilônia com carta real de Artaxerxes; a linhagem sacerdotal de Esdras é atestada até Arão; o resumo de sua vida estabelece: \'Porque Esdras tinha preparado o seu coração para buscar a Lei do Senhor, para a cumprir e para ensinar os seus preceitos em Israel\'; a carta imperial outorga tesouros, isenção tributária para ministros sagrados e autoridade para instituir magistrados e ensinar a Lei.',
    exposition: 'Esdras encarna o modelo bíblico do mestre exemplar: sua autoridade didática não nasceu de prestígio acadêmico vazio, mas do tripé indissociável de buscar a Palavra, vivê-la na prática diária e ensiná-la com fidelidade. A concessão ampla de autoridade pela corte imperial evidencia o impacto de uma vida de integridade comprovada.',
    life_application: 'Busque a Palavra de Deus para aplicá-la em primeiro lugar à sua própria conduta, e somente depois ensine pelo exemplo. A coerência entre o discurso e a prática confere credibilidade transformadora a qualquer testemunho.',
  },
  {
    book: 'Esdras',
    chapter: 8,
    section_order: 1,
    section_title: 'O Retorno da Segunda Caravana, o Jejum junto ao Rio Aava e a Prestação de Contas dos Tesouros',
    verse_range: '1-36',
    biblical_text: 'A lista dos chefes que subiram com Esdras; a convocação de levitas para o santuário que faltavam na comitiva; Esdras proclama jejum coletivo junto ao rio Aava para pedir caminho seguro, envergonhando-se de pedir escolta armada de soldados ao rei persa após haver testemunhado que a mão de Deus protege quem O busca; pesagem rigorosa do ouro e prata entregues aos sacerdotes e prestação de contas integral em Jerusalém.',
    exposition: 'A decisão de não solicitar proteção militar armada ilustra a coerência entre o testemunho público e a dependência prática de Deus. O cuidado escrupuloso com a pesagem pública dos metais nobres antes da viagem e na entrega final consagra o padrão de integridade financeira indispensável para a liderança espiritual.',
    life_application: 'Alinhe suas atitudes diárias com as convicções de fé que você proclama publicamente. Gerencie recursos, doações e tarefas profissionais com máxima transparência e rigor administrativo, protegendo a sua credibilidade e a honra de Deus.',
  },
  {
    book: 'Esdras',
    chapter: 9,
    section_order: 1,
    section_title: 'A Dor pelos Casamentos Sincréticos, as Vestes Rasgadas e a Oração Humilde de Confissão',
    verse_range: '1-15',
    biblical_text: 'Líderes trazem a denúncia de que príncipes, magistrados e o povo misturaram a semente santa com povos cananeus pagãos; Esdras rasga o manto, arranca cabelos da cabeça e da barba e senta-se atônito até o sacrifício da tarde; ajoelha-se, estende as mãos ao Senhor e chora confessando as iniquidades da nação que sobrepassaram a cabeça, reconhecendo a misericórdia de Deus em poupar um pequeno remanescente.',
    exposition: 'O choque de Esdras não decorre de xenofobia racial, mas de zelo teológico contra o sincretismo idólatra que anteriormente provocara a catástrofe do cativeiro. A oração do escriba é intercessão pastoral vicária: embora pessoalmente inocente daquele pecado, ele assume a culpa coletiva (\'nossos pecados aumentaram\'), ensinando a solidariedade espiritual da liderança compassiva.',
    life_application: 'Não normalize o pecado nem encare com indiferença desvios éticos que afetam a saúde da comunidade. Assuma uma postura de intercessão e sensibilidade espiritual, clamando pela graça e misericórdia de Deus em favor do próximo.',
  },
  {
    book: 'Esdras',
    chapter: 10,
    section_order: 1,
    section_title: 'O Pranto Coletivo sob Chuva Forte, a Renovação Pactual e a Separação Purificadora',
    verse_range: '1-44',
    biblical_text: 'Enquanto Esdras chora prostrado diante da Casa de Deus, uma grande multidão reúne-se em lágrimas; Secanias propõe um pacto firme para repudiar as uniões ilícitas pagãs segundo a Lei; o povo é convocado a Jerusalém sob pena de confisco de bens e reúne-se na praça tremendo sob chuva intensa; uma comissão de anciãos e juízes examina caso a caso durante três meses, restaurando a pureza da comunidade da aliança.',
    exposition: 'O encerramento do livro de Esdras trata de cirurgia moral dolorosa para preservar a comunidade sobrevivente de nova apostasia. A comissão investigativa demonstra que a restauração ética bíblica rejeita linchamentos sumários ou atos impetuosos: cada família foi ouvida com respeito jurídico e tempo adequado, assegurando o restabelecimento da ordem santa.',
    life_application: 'Tenha coragem para tomar decisões difíceis e romper com práticas que comprometem a sua aliança com Deus. Conduza processos de restauração com sensibilidade pastoral, justiça e responsabilidade, buscando sempre a pureza e a paz.',
  },
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = 'Esdras' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Esdras'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Esdras' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Esdras 1 a 10 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Esdras: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Esdras: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
