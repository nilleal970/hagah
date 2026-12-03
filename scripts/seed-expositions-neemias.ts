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
    book: 'Neemias',
    chapter: 1,
    section_order: 1,
    section_title: 'A Dor pelos Muros Derribados em Susã, o Luto Pastoral e a Oração de Arrependimento',
    verse_range: '1-11',
    biblical_text: 'Em Susã, Neemias é informado por Hanani sobre o grande opróbrio, a miséria e as brechas nos muros de Jerusalém; chora, jejua e ora por dias ao Deus dos céus confessando os pecados próprios e da nação, lembrando a promessa pactual de restauração feita a Moisés e pedindo graça aos olhos do rei persa na condição de copeiro real.',
    exposition: 'A verdadeira liderança nasce da compaixão e da oração de quebrantamento: Neemias não busca culpados nem se acomoda com os privilégios do palácio imperial, mas absorve a vergonha do seu povo como sua própria dor. Sua oração apoia-se estritamente nas promessas da Lei e estabelece a oração como pré-requisito de toda ação transformadora.',
    life_application: 'Não fique indiferente perante as ruínas, feridas ou vulnerabilidades ao seu redor. Transforme a sua dor e indignação moral em oração fervorosa de intercessão antes de articular qualquer plano prático.',
  },
  {
    book: 'Neemias',
    chapter: 2,
    section_order: 1,
    section_title: 'A Tristeza diante de Artaxerxes, as Cartas Oficiais e a Inspeção Noturna dos Escombros',
    verse_range: '1-20',
    biblical_text: 'O rei nota a tristeza de Neemias ao servir vinho; Neemias ora brevemente em silêncio e solicita autorização e salvo-condutos com cartas aos governadores e para o guarda da floresta para obter madeira; chega a Jerusalém e inspeciona secretamente os muros à noite montado numa cavalgadura; convoca os líderes: \'Vinde, reedifiquemos o muro e não sejamos mais em opróbrio\'; Sambalate e Tobias zombam, e Neemias responde: \'O Deus dos céus nos fará prosperar\'.',
    exposition: 'O capítulo demonstra o equilíbrio entre espiritualidade fervorosa e planejamento estratégico: a oração relâmpago de dependência interior é combinada com requisições administrativas precisas. A vistoria noturna secreta revela a prudência do líder que avalia a extensão real das perdas antes de discursar ou mobilizar a comunidade.',
    life_application: 'Una oração contínua com planejamento diligente, competência e discrição. Conheça detalhadamente as demandas e dificuldades antes de expor projetos ou responder às críticas alheias.',
  },
  {
    book: 'Neemias',
    chapter: 3,
    section_order: 1,
    section_title: 'O Mutirão da Restauração: Portas, Famílias Lado a Lado e a Falha dos Tecotas Nobres',
    verse_range: '1-32',
    biblical_text: 'O sumo sacerdote Eliasibe e seus irmãos reconstroem a Porta das Ovelhas; ourives, perfumistas, boticários, magistrados, mulheres e sacerdotes assumem setores contíguos de restauração em frente às suas próprias casas; os nobres tecotas recusam submeter-se ao trabalho de seus senhores; o catálogo detalha a reconstrução de todas as portas e trincos ao redor de Jerusalém.',
    exposition: 'Neemias 3 é o maior monumento bíblico ao trabalho comunitário e à descentralização de esforços: homens e mulheres de diversas classes sociais trabalham lado a lado. Ao colocar famílias para reconstruir os muros em frente às suas próprias residências, Neemias uniu a responsabilidade comunitária à proteção dos lares.',
    life_application: 'Engaje-se de coração na edificação da sua comunidade, cuidando prioritariamente da integridade do seu próprio lar. Não adote posturas soberbas de omissão diante de serviços que exigem humildade e cooperação mútua.',
  },
  {
    book: 'Neemias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Escárnio de Sambalate, a Oração com Vigilância e a Espada numa Mão e a Trolha na Outra',
    verse_range: '1-23',
    biblical_text: 'Sambalate e Tobias zombam dizendo que até uma raposa derrubaria o muro; Neemias clama a Deus e o povo trabalha com ânimo fechando a metade do muro; diante da ameaça de ataque armado iminente, Neemias posiciona guardas armados por famílias, encorajando: \'Lembrai-vos do Senhor, grande e temível, e pelejai por vossos irmãos e casas\'; os obreiros trabalham segurando a ferramenta numa mão e a espada na outra, ao som da trombeta.',
    exposition: 'A oposição eleva o tom: parte do escárnio psicológico para a conspiração armada violenta. A resposta de Neemias sintetiza a doutrina da vigilância integral: a oração de fé não exclui a prontidão militar armada (\'oramos e pusemos guardas\'). A imagem do obreiro com a trolha e a arma expressa a vigilância espiritual contra os ardis adversários.',
    life_application: 'Edifique e vigie ao mesmo tempo. Não relaxe a sua guarda espiritual enquanto trabalha nos seus projetos e responsabilidades diárias; proteja a sua família e confie que Deus pelejará as suas batalhas.',
  },
  {
    book: 'Neemias',
    chapter: 5,
    section_order: 1,
    section_title: 'A Crise da Usura Interna, o Protesto contra a Opressão e a Sacudidela das Vestes',
    verse_range: '1-19',
    biblical_text: 'O povo pobre clama contra os nobres e magistrados por causa de dívidas de trigo, hipotecas de terras e venda de filhos como escravos por causa dos tributos reais; Neemias indigna-se grandemente, repreende a nobreza exigindo a restituição imediata dos campos e a anulação de juros; sacode a dobra de suas vestes como imprecação contra os desobedientes; abre mão da pensão tributária de governador por doze anos por temor de Deus.',
    exposition: 'A ameaça mais corrosiva à reconstrução não provinha dos inimigos externos, mas da exploração econômica interna praticada pelos próprios irmãos de fé. A autoridade moral de Neemias para cessar a usura apoia-se em seu desprendimento pessoal exemplar: ele recusou enriquecer ou cobrar regalias do cargo para não onerar o povo empobrecido.',
    life_application: 'Pratique justiça, generosidade e empatia para com quem enfrenta fragilidade financeira ou vulnerabilidade social. Lidere pelo exemplo da integridade, renunciando a privilégios e lucros indevidos por temor a Deus.',
  },
  {
    book: 'Neemias',
    chapter: 6,
    section_order: 1,
    section_title: 'A Carta Aberta de Ono, a Conspiração do Falso Profeta e o Muro Erguido em Cinquenta e Dois Dias',
    verse_range: '1-19',
    biblical_text: 'Sambalate convoca Neemias para encontros em Ono, mas o governador recusa: \'Estou fazendo grande obra, de modo que não poderei descer\'; enviam carta aberta difamatória acusando-o de proclamar-se rei; Semaías tenta induzi-lo por medo a trancar-se no santuário, sendo desmascarado como falso profeta comprado; o muro é concluído no dia 25 de Elul, em cinquenta e dois dias; os adversários temem e reconhecem a mão de Deus.',
    exposition: 'O capítulo disseca as armadilhas finais contra o líder: distração pelo diálogo infrutífero, chantagem pública com difamações vazias e manipulação religiosa para fazê-lo violar a Lei e manchar a sua reputação moral. A conclusão do muro em tempo recorde atesta a eficácia da firmeza e do foco inabalável.',
    life_application: 'Não interrompa os projetos e chamados nobres de Deus na sua vida para dar ouvidos a provocações vazias ou falsos alarmes de medo. Mantenha o foco até o fim, pois os frutos da sua perseverança desarmarão toda oposição.',
  },
  {
    book: 'Neemias',
    chapter: 7,
    section_order: 1,
    section_title: 'A Guarda das Portas de Jerusalém e o Censo Genealógico dos Retornados',
    verse_range: '1-73',
    biblical_text: 'Com os muros e portas assentados, Neemias nomeia porteiros, cantores e levitas, confiando a guarda de Jerusalém a seu irmão Hanani e a Hananias, maioral da fortaleza, \'homem fiel e temente a Deus mais do que muitos\'; estabelece regras rígidas de segurança para abrir as portas apenas sob sol alto; resgata o livro do censo genealógico dos primeiros repatriados de Zorobabel, registrando ofertas generosas.',
    exposition: 'Muralhas físicas são inúteis sem sentinelas fiéis e guardiões honestos. O critério de escolha dos oficiais de Neemias não se apoiou em carisma passageiro, mas no caráter ético (\'fiel e temente a Deus\'). A revalidação das genealogias reafirma a importância da ordem e da identidade espiritual da comunidade que habita a cidade restaurada.',
    life_application: 'Confie tarefas importantes e responsabilidades a pessoas comprovadamente fiéis, íntegras e tementes a Deus. Valorize o caráter maduro e o compromisso ético acima de aparências superficiais.',
  },
  {
    book: 'Neemias',
    chapter: 8,
    section_order: 1,
    section_title: 'O Púlpito de Madeira na Praça das Águas, o Esclarecimento da Lei e a Alegria do Senhor',
    verse_range: '1-18',
    biblical_text: 'O povo reúne-se como um só homem na praça diante da Porta das Águas; o escriba Esdras sobe a um estrado de madeira e lê a Lei desde o amanhecer até o meio-dia perante homens, mulheres e crianças com entendimento; os levitas explicam o texto fazendo o povo compreender o sentido; o povo chora ao ouvir a Palavra, mas Neemias e Esdras consolam: \'Não choreis... porque a alegria do Senhor é a vossa força\'; celebram a Festa dos Tabernáculos com cabanas e grande alegria.',
    exposition: 'O capítulo marca o coração da reforma espiritual pós-exílica: a reconstrução civil culmina na reconstrução bíblica do povo. A metodologia dos levitas (\'lendo claramente e dando o sentido\') fundamenta o princípio da exposição bíblica lúcida, enquanto a declaração da \'alegria do Senhor como força\' ensina que a reconciliação e o perdão geram júbilo sustentável.',
    life_application: 'Aproxime-se da Palavra de Deus com reverência e desejo sincero de compreender o seu sentido para a sua vida prática. Deixe que a alegria do perdão e da graça do Senhor seja o motor de ânimo e força nos seus dias.',
  },
  {
    book: 'Neemias',
    chapter: 9,
    section_order: 1,
    section_title: 'O Grande Jejum de Vestes de Saco e a Sublime Oração da Fidelidade de Javé',
    verse_range: '1-38',
    biblical_text: 'Reunidos em jejum, terra sobre a cabeça e vestidos de pano de saco, os israelitas confessam seus pecados e leem a Lei; os levitas lideram a mais extensa oração doxológica da Escritura, rememorando desde a criação dos céus, a escolha de Abraão, os prodígios no Mar Vermelho, a provisão do maná e água da rocha, a condescendência divina perante as apostasias de Israel no deserto e na terra, concluindo com a confissão de que Deus é justo em tudo o que lhes sobreveio.',
    exposition: 'A oração de Neemias 9 é um compêndio teológico da aliança: o contraste entre a fidelidade paciente, graciosa e compassiva de Javé e a contínua rebeldia humana. A história é compreendida como palco pedagógico de misericórdia divina, preparando a comunidade para selar um compromisso irrevogável de obediência.',
    life_application: 'Recorde com frequência as misericórdias, os livramentos e a paciência com que Deus tem conduzido a sua história. Reconheça com humildade as suas falhas, descansando no caráter justo e perdoador do Criador.',
  },
  {
    book: 'Neemias',
    chapter: 10,
    section_order: 1,
    section_title: 'O Pacto Selado sob Juramento: Santificação do Sábado, da Família e o Sustento do Templo',
    verse_range: '1-39',
    biblical_text: 'Neemias, sacerdotes, levitas e os chefes do povo assinam e selam a aliança sob juramento; comprometem-se formalmente a não entregar filhos em casamentos com povos pagãos da terra, a santificar o dia de sábado recusando comércio com estrangeiros, a respeitar o ano sabático perdoando dívidas, e a tributar-se voluntariamente com dízimos, primícias e lenha para o altar: \'Não desampararemos a Casa do nosso Deus\'.',
    exposition: 'A fé bíblica traduz-se em compromissos práticos, mensuráveis e institucionais. O documento selado não ficou no terreno das boas intenções emocionais: regulou a economia doméstica, a preservação do descanso semanal, a santidade do matrimônio e a manutenção financeira digna do culto comunitário.',
    life_application: 'Firme compromissos concretos e disciplinados com os valores bíblicos e éticos no seu cotidiano. Guarde o descanso santo, zele pela sua vida conjugal e não negligencie a fidelidade no sustento da obra de Deus.',
  },
  {
    book: 'Neemias',
    chapter: 11,
    section_order: 1,
    section_title: 'O Reassentamento Corajoso em Jerusalém por Sortes e a Bênção aos Voluntários',
    verse_range: '1-36',
    biblical_text: 'Os líderes já residiam em Jerusalém, mas a cidade era ampla e com poucas casas; lança-se sortes para que um de cada dez habitantes do campo vá morar na Cidade Santa; o povo abençoa com gratidão todos os homens que se ofereceram voluntariamente para residir em Jerusalém; o registro dos chefes civis de Judá e Benjamim, dos sacerdotes, levitas e porteiros que assumiram os postos urbanos.',
    exposition: 'Morar em Jerusalém naquela estação envolvia sacrifício pessoal: a cidade era o alvo principal dos ataques inimigos e exigia reconstrução de moradias. Os voluntários que renunciaram à comodidade das suas herdades no campo para repovoar a capital recebem a bênção pública da congregação como heróis do serviço comunitário.',
    life_application: 'Esteja disposto a abrir mão de comodidades e posições confortáveis quando o serviço a causas maiores exigir a sua presença e esforço. A disponibilidade voluntária para edificar onde há escassez atrai a honra e a bênção de Deus.',
  },
  {
    book: 'Neemias',
    chapter: 12,
    section_order: 1,
    section_title: 'A Genealogia Sacerdotal, as Duas Grandes Companhias de Louvor e a Dedicação Festiva dos Muros',
    verse_range: '1-47',
    biblical_text: 'A lista dos sacerdotes e levitas desde os dias de Zorobabel até Eliasibe; para a solene dedicação dos muros, Neemias convoca levitas e cantores de todas as aldeias com címbalos, alaúdes e harpas; organiza duas grandes companhias de louvor que caminham em direções opostas sobre o alto dos muros, com Esdras à frente de uma e Neemias atrás da outra, encontrando-se na Casa de Deus com sacrifícios e júbilo estrondoso ouvido de muito longe.',
    exposition: 'A marcha litúrgica sobre o alto dos muros é a consagração triunfal da obra: o que fora objeto de escárnio dos inimigos (\'até uma raposa derrubaria\') agora sustenta coros de levitas louvando com júbilo incontido. O agradecimento público encerra a obra civil transformando as muralhas em território de adoração e proteção santa.',
    life_application: 'Celebre cada vitória e etapa concluída na sua vida com profunda gratidão e louvor a Deus. Consagre ao Senhor os frutos do seu trabalho, reconhecendo que foi a mão dEle que tornou possível a conclusão da jornada.',
  },
  {
    book: 'Neemias',
    chapter: 13,
    section_order: 1,
    section_title: 'A Luta contra a Corrupção Tardia: A Câmara de Tobias Despejada, o Sábado Protegido e o Clamor por Lembrança',
    verse_range: '1-31',
    biblical_text: 'Após retornar de Susã, Neemias depara-se com desvios morais graves: o sacerdote Eliasibe cedera um grande aposento do Templo ao arqui-inimigo Tobias; Neemias atira fora todos os móveis de Tobias e purifica a câmara; repreende a omissão nos dízimos que fez os levitas fugirem para os campos; fecha as portas de Jerusalém antes do pôr do sol de sexta-feira contra mercadores no sábado; confronta casamentos mistos cujos filhos não sabiam falar hebraico; encerra com o clamor: \'Lembra-te de mim, Deus meu, para o meu bem\'.',
    exposition: 'O encerramento de Neemias é um alerta realista: reformas estruturais exigem vigilância perene contra a complacência e o relaxamento progressivo. Neemias não hesita em tomar medidas duras para erradicar o compadrio corrupto no santuário e resgatar o descanso do sábado e a herança espiritual das novas gerações.',
    life_application: 'Não relaxe na vigilância ética e espiritual mesmo após grandes vitórias alcançadas. Mantenha-se firme contra concessões sutis que possam contaminar a sua comunhão com Deus, servindo com integridade até o fim.',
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
  WHERE book = 'Neemias' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Neemias'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Neemias' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Neemias 1 a 13 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Neemias: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Neemias: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
