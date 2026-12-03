import Database from 'better-sqlite3';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbPath = process.env.DB_PATH || path.join(__dirname, '../illumina.db');
const db = new Database(dbPath);

console.log(`📦 Conectado ao banco de dados SQLite em: ${dbPath}`);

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
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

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

const expositions26to36: SectionSeed[] = [
  // --- GÊNESIS 26 ---
  {
    book: 'Gênesis',
    chapter: 26,
    section_order: 1,
    section_title: 'A Confirmação da Aliança com Isaque e os Poços da Paz',
    verse_range: '1-22',
    biblical_text: 'Apareceu-lhe o Senhor e disse: Não desças ao Egito; habita na terra que eu te disser... e chamou o nome do poço Reobote, dizendo: Porque agora nos deu o Senhor lugar largo...',
    exposition: 'Diante de nova fome, Deus orienta Isaque a permanecer na terra em vez de fugir para o Egito, renovando com ele o pacto feito com Abraão. Isaque semeia na terra seca e colhe a cem por um. Em vez de guerrear com os filisteus pelos poços entulhados (Eseque e Sitna), ele recua com paciência até encontrar Reobote, demonstrando que a paz vale mais do que a disputa egoísta de território.',
    life_application: 'Não gaste energia brigando por poços de discórdia. Confie que Deus tem um lugar largo ("Reobote") preparado para você onde haverá fruto sem amargura.'
  },
  {
    book: 'Gênesis',
    chapter: 26,
    section_order: 2,
    section_title: 'O Altar em Berseba e o Alinhamento com os Vizinhos',
    verse_range: '23-35',
    biblical_text: 'Ali edificou um altar, invocou o nome do Senhor e armou a sua tenda; e os servos de Isaque cavaram ali um poço.',
    exposition: 'Em Berseba, o próprio rei dos filisteus reconhece que a bênção do Senhor repousa sobre Isaque. O patriarca sela a paz com um banquete fraternal e cava mais um poço de águas vivas.',
    life_application: 'A consistência de uma vida de oração e integridade acaba por desarmar a oposição dos adversários e abre portas para alianças saudáveis.'
  },

  // --- GÊNESIS 27 ---
  {
    book: 'Gênesis',
    chapter: 27,
    section_order: 1,
    section_title: 'O Engano da Bênção Paterna e as Rupturas Familiares',
    verse_range: '1-29',
    biblical_text: 'Chega-te, pois, para que eu te apalpe, meu filho... A voz é a voz de Jacó, mas as mãos são as mãos de Esaú.',
    exposition: 'Um ambiente doméstico adoecido pelo favoritismo (Isaque preferia Esaú; Rebeca preferia Jacó) descamba para a manipulação. Jacó se veste com as roupas do irmão para usurpar a bênção da primogenitura. Embora o plano profético de Deus envolvesse Jacó, o uso de mentiras e disfarces trouxe consequências amargas de desconfiança e ruptura que duraram décadas.',
    life_application: 'Nunca tente alcançar os propósitos de Deus por meios fraudulentos. A bênção divina não precisa de enganos humanos para se cumprir.'
  },
  {
    book: 'Gênesis',
    chapter: 27,
    section_order: 2,
    section_title: 'O Choro Tarde Demais de Esaú e o Exílio de Jacó',
    verse_range: '30-46',
    biblical_text: 'Bradou Esaú com grande e mui amargo brado... e disse no seu coração: Chegar-se-ão os dias de luto por meu pai; então matarei a Jacó, meu irmão.',
    exposition: 'Esaú chora com desespero a perda da bênção, colhendo o fruto de ter desprezado a primogenitura no passado. O ódio fraterno obriga Jacó a fugir imediatamente para Harã, iniciando um longo e duro exílio.',
    life_application: 'Decisões precipitadas e ressentimentos geram feridas profundas nas famílias. Fuja da violência e busque a conciliação antes que a ira se torne assassina.'
  },

  // --- GÊNESIS 28 ---
  {
    book: 'Gênesis',
    chapter: 28,
    section_order: 1,
    section_title: 'A Escada de Betel: A Presença Graciosa no Chão Duro do Deserto',
    verse_range: '1-22',
    biblical_text: 'Sonhou: e eis posta na terra uma escada cujo topo tocava nos céus; e os anjos de Deus subiam e desciam por ela... Acordando Jacó, disse: Na verdade o Senhor está neste lugar, e eu não o sabia.',
    exposition: 'Fugitivo, solitário e com uma pedra por travesseiro, Jacó é alcançado pela pura graça divina. A visão da escada que liga a terra aos céus antecipa a mediação viva de Cristo (Jo 1:51). Deus não abandona o patriarca imperfeito; Ele se revela como protetor fiel e renova a aliança.',
    life_application: 'Deus está presente mesmo nos momentos mais áridos e solitários da nossa vida. O lugar onde você deita a cabeça em lágrimas pode se transformar na porta dos céus se você reconhecer o cuidado do Altíssimo.'
  },

  // --- GÊNESIS 29 ---
  {
    book: 'Gênesis',
    chapter: 29,
    section_order: 1,
    section_title: 'O Encontro com Raquel e a Escola da Disciplina em Padã-Arã',
    verse_range: '1-30',
    biblical_text: 'Serviu Jacó sete anos por Raquel; e estes lhe pareceram como poucos dias, pelo muito que a amava... e pela manhã, eis que era Lia.',
    exposition: 'Jacó experimenta o amor sincero por Raquel e concorda em trabalhar sete anos por ela. Na noite de núpcias, o enganador é enganado pelo sogro Labão, que lhe entrega Lia. Deus usa o ambiente duro de Labão como escola de paciência e caráter para moldar Jacó.',
    life_application: 'Deus permite circunstâncias desafiadoras e até injustiças aparentes para tratar o nosso orgulho e purificar o nosso caráter ao longo dos anos.'
  },
  {
    book: 'Gênesis',
    chapter: 29,
    section_order: 2,
    section_title: 'A Dor de Lia e o Olhar Gracioso de Deus',
    verse_range: '31-35',
    biblical_text: 'Vendo, pois, o Senhor que Lia era desprezada, abriu-lhe a madre... e disse: Agora louvarei ao Senhor; por isso chamou o seu nome Judá.',
    exposition: 'Lia sofre a dor constante de não se sentir amada no casamento. Deus intervém concedendo-lhe filhos. Inicialmente, ela buscava nos filhos o afeto do marido; mas, ao dar à luz o quarto filho (Judá), seu foco muda da busca de aprovação humana para a pura adoração ao Senhor ("Agora louvarei ao Senhor").',
    life_application: 'Quando faltar o reconhecimento humano, encontre a sua identidade e valor no amor incondicional de Deus. É da linhagem da mulher desprezada (Judá) que viria o Salvador.'
  },

  // --- GÊNESIS 30 ---
  {
    book: 'Gênesis',
    chapter: 30,
    section_order: 1,
    section_title: 'A Rivalidade Doméstica e a Soberania na Formação das Tribos',
    verse_range: '1-24',
    biblical_text: 'Vendo Raquel que não dava filhos a Jacó, teve inveja de sua irmã e disse a Jacó: Dá-me filhos, senão morro... Lembrou-se Deus de Raquel, ouviu-a e a fez fecunda.',
    exposition: 'O ambiente familiar entra em espiral de disputa e ansiedade com concubinas e filhos. Mesmo em meio às imperfeições e ciúmes humanos, Deus opera soberanamente para dar origem aos patriarcas das doze tribos de Israel, culminando no nascimento de José.',
    life_application: 'A inveja e a comparação corroem a paz familiar. Deposite sua angústia aos pés do Senhor, pois Ele não se esquece daqueles que clamam com sinceridade.'
  },
  {
    book: 'Gênesis',
    chapter: 30,
    section_order: 2,
    section_title: 'A Astúcia no Campo e a Provisão Divina dos Rebanhos',
    verse_range: '25-43',
    biblical_text: 'Assim o homem se enriqueceu sobremodo, e teve muitos rebanhos, e servas, e servos, e camelos, e jumentos.',
    exposition: 'Labão tenta constantemente defraudar o salário de Jacó. Apesar das manobras pastorais de Jacó com varas descascadas, o próprio texto revelará mais adiante que foi a intervenção graciosa de Deus em sonho que multiplicou os rebanhos do patriarca.',
    life_application: 'Quem trabalha com diligência e debaixo da bênção de Deus não precisa temer a ganância alheia. A bênção do Senhor é o que verdadeiramente enriquece.'
  },

  // --- GÊNESIS 31 ---
  {
    book: 'Gênesis',
    chapter: 31,
    section_order: 1,
    section_title: 'A Ordem de Retornar e a Fuga de Harã',
    verse_range: '1-21',
    biblical_text: 'Disse o Senhor a Jacó: Torna à terra de teus pais e à tua parentela; e eu serei contigo.',
    exposition: 'Após vinte anos de serviço sob constante tensão, Deus ordena o retorno à terra prometida. Jacó consulta suas esposas, que concordam em partir em busca do cumprimento da promessa.',
    life_application: 'Saiba discernir o encerramento de ciclos. Quando Deus sinalizar a hora de avançar para um novo propósito, obedeça sem hesitar.'
  },
  {
    book: 'Gênesis',
    chapter: 31,
    section_order: 2,
    section_title: 'O Confronto com Labão e o Monumento de Testemunho em Mizpá',
    verse_range: '22-55',
    biblical_text: 'Disse Labão a Jacó: O Deus de vosso pai me falou ontem à noite... e levantou Jacó uma pedra por memorial... O Senhor vigie entre mim e ti, quando estivermos apartados um do outro.',
    exposition: 'Labão persegue Jacó com intenções hostis, mas é impedido por Deus em sonho. No acerto de contas, Jacó desabafa vinte anos de trabalho leal e opressão sofrida. Os dois erguem o monte de pedras em Mizpá como marco pacífico de separação definitiva.',
    life_application: 'Estabeleça limites saudáveis com pessoas abusivas ou tóxicas. Encerre conflitos antigos sob o testemunho da paz e da justiça de Deus.'
  },

  // --- GÊNESIS 32 ---
  {
    book: 'Gênesis',
    chapter: 32,
    section_order: 1,
    section_title: 'O Medo de Esaú e a Oração de Entrega',
    verse_range: '1-21',
    biblical_text: 'Temeu Jacó muito e angustiou-se... e orou: Ó Deus de meu pai Abraão... sou indigno de todas as misericórdias e de toda a fidelidade que tens usado para com teu servo...',
    exposition: 'A aproximação do reencontro com Esaú e seus quatrocentos homens desperta em Jacó um pavor esmagador. Pela primeira vez vemos uma oração de profunda humildade e confissão de indignidade, aliada a medidas práticas de apaziguamento.',
    life_application: 'O medo legítimo deve nos empurrar para o altar da oração. Confesse suas fraquezas diante de Deus e peça a intervenção pacífica do Alto nas suas crises relacionais.'
  },
  {
    book: 'Gênesis',
    chapter: 32,
    section_order: 2,
    section_title: 'A Luta no Vade de Jaboque: De Jacó a Israel',
    verse_range: '22-32',
    biblical_text: 'Ficou Jacó só; e lutava com ele um homem, até ao romper do dia... Não te chamarás mais Jacó, mas Israel, pois como príncipe lutaste com Deus e com os homens e prevaleceste.',
    exposition: 'Sozinho na escuridão do ribeiro de Jaboque, Jacó trava o combate decisivo da sua vida com o próprio Senhor. O toque na juntura da coxa quebra a força da autossuficiência do patriarca. Ele agora vence pela súplica e pelo choro ("não te deixarei ir se não me abençoares"). Ao mancar sob o sol nascente de Peniel, o usurpador morre e nasce Israel.',
    life_application: 'A verdadeira maturidade com Deus vem quando a nossa força carnal é quebrada. Ser marcado por Deus significa viver na dependência diária da Sua graça, e não na astúcia própria.'
  },

  // --- GÊNESIS 33 ---
  {
    book: 'Gênesis',
    chapter: 33,
    section_order: 1,
    section_title: 'O Abraço da Reconciliação e o Altar El-Elohe-Israel',
    verse_range: '1-20',
    biblical_text: 'Então Esaú correu-lhe ao encontro e abraçou-o; e lançou-se sobre o seu pescoço e beijou-o; e choraram... e edificou ali um altar e chamou-lhe: Deus, o Deus de Israel.',
    exposition: 'O terror da vingança é desarmado pela graça. Esaú acolhe o irmão com lágrimas e abraços sinceros. Jacó expressa a cura do relacionamento dizendo: "vi o teu rosto como se visse o rosto de Deus". O capítulo encerra com a aquisição de terra em Siquém e a consagração do altar a El-Elohe-Israel.',
    life_application: 'Deus é poderoso para desarmar anos de ressentimento e ódio familiar. Esteja disposto a pedir perdão e a promover a reconciliação com generosidade e reverência.'
  },

  // --- GÊNESIS 34 ---
  {
    book: 'Gênesis',
    chapter: 34,
    section_order: 1,
    section_title: 'A Tragédia de Diná e a Vingança Sangrenta em Siquém',
    verse_range: '1-31',
    biblical_text: 'Tomaram Simeão e Levi, irmãos de Diná, cada um a sua espada, e entraram na cidade atrevidamente e mataram todos os homens... E Jacó disse: Turbastes-me, fazendo-me odioso aos moradores da terra...',
    exposition: 'A aproximação descuidada com a cultura cananeia culmina no estupro de Diná. A reação desmedida de Simeão e Levi, usando a circuncisão sagrada como ardil de traição para massacrar a cidade, espalha terror e expõe a crueldade do coração humano.',
    life_application: 'A justiça feita com as próprias mãos e guiada pela ira cega sempre multiplica o pecado. Nunca use coisas sagradas como fachada para vinganças pessoais.'
  },

  // --- GÊNESIS 35 ---
  {
    book: 'Gênesis',
    chapter: 35,
    section_order: 1,
    section_title: 'A Purificação dos Ídolos e o Retorno a Betel',
    verse_range: '1-15',
    biblical_text: 'Disse Jacó à sua família: Lançai fora os deuses estranhos que há no meio de vós, purificai-vos e mudai as vossas vestes; e levantemo-nos e subamos a Betel...',
    exposition: 'Em momento de vulnerabilidade coletiva, Deus chama Jacó de volta ao ponto de partida espiritual: Betel. Jacó lidera uma faxina espiritual na casa, enterrando os ídolos sob o terebinto. Deus renova as promessas patriarcais e confirma seu novo nome: Israel.',
    life_application: 'Quando crises e desvios baterem à porta da família, lidere um retorno sincero aos princípios da fé. Livre-se de ídolos e apegos ocultos e volte ao primeiro amor com Deus.'
  },
  {
    book: 'Gênesis',
    chapter: 35,
    section_order: 2,
    section_title: 'As Dores do Caminho: A Morte de Raquel e o Sepultamento de Isaque',
    verse_range: '16-29',
    biblical_text: 'Morreu Raquel e foi sepultada no caminho de Efrata... e habitou Israel naquela terra... e expirou Isaque e morreu... e Esaú e Jacó, seus filhos, o sepultaram.',
    exposition: 'Mesmo em terra abençoada, a realidade do sofrimento e da morte se faz presente: Raquel falece ao dar à luz Benjamim, Rúben desonra a tenda do pai com Bila, e Isaque encerra seus dias aos 180 anos, sepultado em paz por seus dois filhos reconciliados.',
    life_application: 'A caminhada da fé não isenta o cristão das lágrimas e perdas deste mundo. O consolo está em saber que os propósitos eternos de Deus permanecem firmes através das gerações.'
  },

  // --- GÊNESIS 36 ---
  {
    book: 'Gênesis',
    chapter: 36,
    section_order: 1,
    section_title: 'A Descendência de Esaú (Edom) e a Fidelidade Histórica',
    verse_range: '1-43',
    biblical_text: 'Estas são as gerações de Esaú, que é Edom... porque os seus bens eram muitos para habitarem juntos...',
    exposition: 'O capítulo registra a descendência, clãs e reis de Edom. Embora Esaú tenha seguido um caminho à parte da aliança messiânica, Deus cumpre Sua promessa a Abraão e Isaque de abençoar materialmente também a sua linhagem.',
    life_application: 'Deus governa a história e cuida com fidelidade das Suas promessas, sustentando a dignidade humana até mesmo daqueles que não fazem parte do povo da aliança.'
  }
];

const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (@book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = @section_title, verse_range = @verse_range,
      biblical_text = @biblical_text, exposition = @exposition,
      life_application = @life_application
  WHERE id = @id
`);

const seedTx = db.transaction(() => {
  for (const item of expositions26to36) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run({ ...item, id: existing.id });
      console.log(`🔄 Seção atualizada: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(item);
      console.log(`✨ Nova seção inserida: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

seedTx();

const totalGenesis = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Gênesis') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Gênesis') as { chapter: number }[];

console.log(`\n🎉 Seed de Gênesis 26 a 36 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Gênesis: ${totalGenesis.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
