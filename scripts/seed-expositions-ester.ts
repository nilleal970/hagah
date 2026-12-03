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
    book: 'Ester',
    chapter: 1,
    section_order: 1,
    section_title: 'O Banquete de Assuero em Susã, a Recusa de Vasti e o Decreto de Deposição',
    verse_range: '1-22',
    biblical_text: 'O rei Assuero exibe as riquezas de seu império de cento e vinte e sete províncias em banquete de cento e oitenta dias; no banquete íntimo de sete dias, embriagado, ordena que a rainha Vasti se apresente com a coroa real para ostentar sua formosura; Vasti recusa a exibição humilhante; sob o conselho dos sábios temerosos de insubordinação doméstica no reino, o monarca expede decreto irrevogável destituindo Vasti da dignidade real.',
    exposition: 'O cenário de opulência e tirania pagã serve como palco da providência soberana: sem mencionar diretamente o nome de Deus, o autor bíblico tece os acontecimentos invisíveis que abrirão caminho para a preservação do povo escolhido. A deposição de Vasti demonstra a instabilidade dos caprichos mundanos e a soberania divina orquestrando a história nos bastidores.',
    life_application: 'Não se deixe intimidar pela aparente soberba e autossuficiência das estruturas de poder deste mundo. Deus move circunstâncias nos bastidores e usa até as decisões de reis terrenos para cumprir Seus desígnios eternos.',
  },
  {
    book: 'Ester',
    chapter: 2,
    section_order: 1,
    section_title: 'A Seleção das Virgens, a Tutela de Mardoqueu e Ester Coroada Rainha da Pérsia',
    verse_range: '1-23',
    biblical_text: 'Promove-se a busca de donzelas em todo o império para substituir Vasti; Mardoqueu, da tribo de Benjamim, cria sua prima órfã Hadassa (Ester) instruindo-a a guardar segredo sobre sua linhagem e povo; Ester ganha a simpatia do eunuco Hegai e do rei, sendo coroada rainha de Susã; Mardoqueu descobre no portão a conspiração dos eunucos Bigtã e Teres contra a vida do rei, que são executados e o feito registrado nas Crônicas Reais.',
    exposition: 'A providência atua na conjunção improvável de eventos: uma jovem judia órfã e exilada é alçada à posição suprema de rainha, enquanto a fidelidade cívica de Mardoqueu ao salvar a vida do imperador fica arquivada sem honra imediata. Deus posiciona estrategicamente Seus servos antes mesmo de o perigo manifestar-se.',
    life_application: 'Confie no tempo e nas estações da providência de Deus para a sua vida. Quando você age com lealdade sem buscar aplausos humanos imediatos, saiba que o céu registra com fidelidade cada gesto reto para o tempo oportuno.',
  },
  {
    book: 'Ester',
    chapter: 3,
    section_order: 1,
    section_title: 'A Soberba de Hamã, o Voto de Mardoqueu e o Edito Genocida Selado por Sortes',
    verse_range: '1-15',
    biblical_text: 'Assuero exalta o agagita Hamã acima de todos os príncipes ordenando que todos se prostrem; Mardoqueu recusa curvar-se por escrúpulo de consciência religiosa; cheio de furor ao saber da linhagem de Mardoqueu, Hamã desdenha matar apenas o indivíduo e lança a sorte (Pur) para exterminar todos os judeus do império; persuade o rei com dez mil talentos de prata e envia correios com ordem de massacre irrevogável para o dia 13 de Adar.',
    exposition: 'A colisão entre Mardoqueu e Hamã reacende o antagonismo ancestral entre Israel e os amalequitas (Agague). A fúria desproporcional do tirano revela a raiz demoníaca do antissemitismo, disposto a aniquilar uma raça inteira por vaidade ferida. A frieza com que a corte bebe vinho enquanto a cidade de Susã fica atônita expõe a crueldade do absolutismo desumano.',
    life_application: 'Mantenha sua integridade e convicções espirituais inegociáveis, mesmo quando a pressão social exigir que você se curve diante do orgulho alheio. O Senhor é o seu escudo perante os planos conspiratórios dos perversos.',
  },
  {
    book: 'Ester',
    chapter: 4,
    section_order: 1,
    section_title: 'O Pano de Saco nos Portões, o Jejum Coletivo e a Decisão de Fé: Se Perecer, Pereci',
    verse_range: '1-17',
    biblical_text: 'Mardoqueu rasga as vestes e clama em alta voz pelas ruas de Susã com cinzas; judeus jejuam e choram em todas as províncias; Ester envia vestes a Mardoqueu, que as recusa e envia cópia do edito ordenando que interceda perante o rei; diante do risco da pena de morte para quem entrar sem chamado, Mardoqueu exorta: \'Quem sabe se não foi para uma ocasião como esta que vieste ao reino?\'; Ester convoca jejum de três dias e declara: \'Entrarei a ver o rei... e, se perecer, pereci\'.',
    exposition: 'O ápice do discernimento de propósito bíblico: privilégios e títulos palacianos não são concedidos para proteção egocêntrica, mas como ferramenta vicária para resgate comunitário. A clássica declaração de Ester define a essência da coragem da fé: o abandono de garantias humanas em favor da obediência sacrificial ao chamado divino.',
    life_application: 'Discernir o seu momento de posicionamento é crucial. Não se cale diante da injustiça nem use as suas conquistas apenas em benefício próprio; coloque a sua influência, tempo e recursos a serviço do Reino com coragem santa.',
  },
  {
    book: 'Ester',
    chapter: 5,
    section_order: 1,
    section_title: 'O Cetro de Ouro Estendido, a Prudência nos Banquetes e a Forca de Cinquenta Côvados',
    verse_range: '1-14',
    biblical_text: 'Ao terceiro dia, Ester veste seus trajes reais e entra no pátio interior; o rei contempla sua beleza com benevolência e estende o cetro de ouro oferecendo até metade do reino; com extrema prudência, Ester convida o rei e Hamã para um banquete particular e depois para um segundo banquete no dia seguinte; Hamã sai orgulhoso, mas sua alegria azeda ao ver Mardoqueu imóvel no portão; sob o conselho de Zeres e amigos, manda erigir uma forca de cinquenta côvados para enforcar Mardoqueu.',
    exposition: 'A sabedoria de Ester manifesta-se no autocontrole e no timing: ela não faz a acusação de forma impetuosa ou desesperada, mas prepara o terreno com requinte psicológico. Enquanto o coração de Hamã se enche de vaidade autodestrutiva erguendo a própria forca, a providência celestial prepara a virada histórica.',
    life_application: 'Una fé corajosa à prudência e ao equilíbrio emocional. Não aja no calor da aflição; espere o tempo certo e use de discernimento sábio para expor a verdade e desarmar ciladas.',
  },
  {
    book: 'Ester',
    chapter: 6,
    section_order: 1,
    section_title: 'A Noite da Insônia do Rei, a Leitura das Crônicas e o Triunfo Humilhante sobre o Cavalo Real',
    verse_range: '1-14',
    biblical_text: 'Naquela mesma noite o rei perde o sono e pede para ler as crônicas do reino, ouvindo o relato sobre a lealdade de Mardoqueu e descobrindo que nada lhe fora feito em honra; Hamã entra de madrugada para pedir a cabeça de Mardoqueu na forca; o rei pergunta: \'Que se fará ao homem a quem o rei deseja honrar?\'; pensando em si mesmo, Hamã dita homenagens nababescas de cavalo, manto real e coroa; o rei ordena: \'Faze assim a Mardoqueu, o judeu\'; Hamã guia Mardoqueu pelas ruas em agonia e volta para casa de cabeça coberta.',
    exposition: 'O capítulo 6 é o ponto de inflexão e a mais brilhante ironia dramática das Escrituras: a insônia de um monarca pagão é o instrumento providencial que intercepta a conspiração homicida exatamente no minuto em que o carrasco entrava no palácio. A humilhação forçada de Hamã em proclamar a glória do seu maior inimigo anuncia a derrocada inevitável do perverso.',
    life_application: 'Deus não dorme e vigia o sono dos Seus servos. Descanse o coração diante de ameaças injustas, pois o Senhor tem o poder de converter em poucas horas armadilhas forjadas em plataformas de exaltação para os humildes.',
  },
  {
    book: 'Ester',
    chapter: 7,
    section_order: 1,
    section_title: 'O Segundo Banquete, o Dedo Acusador contra o Opressor e a Queda de Hamã na Própria Forca',
    verse_range: '1-10',
    biblical_text: 'No segundo banquete de vinho, o rei renova a promessa de outorgar o pedido de Ester; a rainha suplica por sua vida e a de seu povo revelando que foram vendidos para extermínio; enfurecido, Assuero pergunta quem ousou tramar tal coisa em seu coração; Ester aponta: \'O adversário e inimigo é este mau Hamã!\'; aterrorizado, Hamã prostra-se sobre o leito de Ester suplicando clemência; o eunuco Harbona avisa sobre a forca erigida em sua casa e o rei ordena: \'Enforcai-o nela\'; e a ira do rei aplacou-se.',
    exposition: 'A justiça retributiva manifesta-se de forma fulminante e incontestável: o homem que pretendia usar o aparato imperial para perpetrar um massacre genocida é julgado perante a mesma corte e executado exatamente no madeiro que mandara levantar para o justo. A verdade proclamada com pureza arranca a máscara dos manipuladores.',
    life_application: 'Confie na justiça de Deus. As tramas, calúnias e armadilhas construídas pelos mal-intencionados terminam por aprisionar os seus próprios idealizadores; permaneça firme na retidão.',
  },
  {
    book: 'Ester',
    chapter: 8,
    section_order: 1,
    section_title: 'A Herança de Hamã, o Anel Entregue a Mardoqueu e o Contra-Decreto em Cartas Seladas',
    verse_range: '1-17',
    biblical_text: 'Ester recebe a casa de Hamã e Mardoqueu assume o anel com o selo real; Ester chora aos pés do rei pedindo anulação das cartas de Hamã; como a lei persa não revoga decretos expedidos, o rei concede autorização para redigirem novo decreto em nome do rei: os judeus recebem o direito de se reunirem, armarem-se e destruírem qualquer força armada que tentasse atacá-los no dia 13 de Adar; mensageiros velozes em cavalos montados levam a notícia e Susã exulta em alegria e luz.',
    exposition: 'A teologia da redenção brilha na impossibilidade jurídica humana: o decreto da morte não pôde ser apagado, mas foi completamente sobrepujado por um contra-decreto régio mais forte de autorização para defesa e vida. Esse princípio antecipa o Evangelho da graça, onde a sentença condenatória da Lei é vencida pela justiça outorgada em Cristo.',
    life_application: 'Receba as boas-novas da vitória espiritual contra o jugo do medo. A autoridade e as promessas de Deus capacitam você a se posicionar com coragem, convertendo ambientes de luto e aflição em festa, luz e júbilo.',
  },
  {
    book: 'Ester',
    chapter: 9,
    section_order: 1,
    section_title: 'A Vitória dos Judeus no Dia Marcado, os Dez Filhos de Hamã e a Instituição do Purim',
    verse_range: '1-32',
    biblical_text: 'No dia 13 de Adar, quando os inimigos esperavam dominar sobre os judeus, o quadro inverte-se e o temor cai sobre as autoridades que apoiam Mardoqueu; os judeus vencem quinhentos homens em Susã, enforcam os dez filhos de Hamã e eliminam setenta e cinco mil adversários armados nas províncias sem tocar nos bens do despojo; Mardoqueu e Ester instituem formalmente os dias 14 e 15 de Adar como a Festa de Purim com banquetes, alegria, envio de presentes recíprocos e dádivas aos pobres.',
    exposition: 'A inversão histórica confirma a promessa abraâmica de defesa inabalável: o dia planejado pelo paganismo sob sortes astrológicas de morte tornou-se o dia eterno da celebração da libertação. O compromisso de não tocar no despojo material comprova que a luta não visava pilhagem econômica, mas a defesa legítima da vida, e o envio de porções aos pobres sela a gratidão comunitária.',
    life_application: 'Comemore as vitórias e livramentos concedidos pelo Senhor sem esquecer de praticar a solidariedade e o amparo aos mais necessitados. A gratidão autêntica expressa-se na generosidade compartilhada.',
  },
  {
    book: 'Ester',
    chapter: 10,
    section_order: 1,
    section_title: 'A Grandeza de Mardoqueu ao Lado de Assuero: Paz, Justiça e Prosperidade para o seu Povo',
    verse_range: '1-3',
    biblical_text: 'O rei Assuero impõe tributos sobre a terra e as ilhas do mar; o relato dos atos de poder de Mardoqueu, segundo depois do rei e grandemente estimado pela multidão de seus irmãos, trabalhando continuamente pelo bem de sua gente e falando paz a toda a sua descendência.',
    exposition: 'O desfecho do livro de Ester encerra o cânon dos Livros Históricos com um quadro de honra, restauração e paz messiânica. Mardoqueu personifica o estadista fiel: investido da mais alta autoridade imperial gentílica, utilizou o seu prestígio exclusivamente para promover o bem-estar e a paz de sua comunidade sobrevivente.',
    life_application: 'Use a posição, os dons e a influência que Deus lhe confiar para promover paz, justiça e bem-estar àqueles que o cercam. A nobreza de uma vida reside no serviço desinteressado e na busca incansável do bem comum.',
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
  WHERE book = 'Ester' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Ester'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Ester' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Ester 1 a 10 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Ester: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Ester: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
