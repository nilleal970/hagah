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
    book: 'Isaías',
    chapter: 1,
    section_order: 1,
    section_title: 'O Tribunal da Aliança e a Oferta da Graça: A Denúncia da Hipocrisia Religiosa e a Purificação de Sião',
    verse_range: '1-31',
    biblical_text: 'Convocação cósmica dos céus e da terra para testemunharem contra a rebeldia do povo; denúncia severa de cerimônias religiosas e sacrifícios desprovidos de justiça social e compaixão; convite divino à reconciliação moral e ao perdão completo, contrastando a obediência que desfruta o melhor da terra com a resistência obstinada que atrai destruição; anúncio da restauração de Sião mediante o fogo depurador do juízo.',
    exposition: 'Abertura do corpus profético com um litígio pactual formal (rib). O profeta desmascara o divórcio entre ritual cúltico e ética social: Deus recusa solenidades vazias enquanto houver opressão de órfãos e viúvas, demonstrando que a santidade autêntica exige justiça prática e arrependimento transparente.',
    life_application: 'Não confie em práticas religiosas formais que não se traduzam em integridade e justiça no trato com as pessoas. Busque a purificação sincera de suas atitudes e viva de forma coerente com os valores que professa.',
  },
  {
    book: 'Isaías',
    chapter: 2,
    section_order: 1,
    section_title: 'A Montanha da Casa do Senhor e o Orgulho Humano Humilhado: As Armas em Foices e a Futilidade dos Ídolos',
    verse_range: '1-22',
    biblical_text: 'Visão dos últimos dias em que o monte do templo é elevado acima de todas as colinas, atraindo as nações para aprenderem os caminhos da lei divina; transformação profética de espadas em arados e lanças em foices, cessando o aprendizado da guerra; exortação à casa de Jacó para andar na luz divina; denúncia da idolatria, riqueza material e alianças pagãs; proclamação do abatimento da soberba humana quando somente o Senhor for exaltado.',
    exposition: 'O capítulo 2 contrasta a glória escatológica da paz universal procedente da instrução de Javé com a degradação espiritual e militarista contemporânea de Judá. O colapso da altivez humana diante da majestade de Deus fundamenta o desmantelamento definitivo de qualquer pretensão idólatra.',
    life_application: 'Deposite a sua segurança exclusivamente em Deus e não em aparências, poder terreno ou recursos passageiros. Cultive um coração humilde e promova a reconciliação e a paz no seu raio de atuação.',
  },
  {
    book: 'Isaías',
    chapter: 3,
    section_order: 1,
    section_title: 'O Colapso da Liderança Corrupta e o Julgamento da Ostentação: O Julgamento dos Anciãos e a Nudez de Sião',
    verse_range: '1-26',
    biblical_text: 'O Senhor remove de Jerusalém e Judá todo esteio e mantimento: governantes experientes, guerreiros, juízes e conselheiros; instauração de líderes imaturos gerando colapso social e opressão mútua onde o desespero busca governança a troco de uma capa; o tribunal divino confronta os anciãos e príncipes por terem devorado a vinha e moído o rosto dos pobres; denúncia da ostentação fútil das mulheres aristocráticas de Sião, cujos ornamentos luxuosos serão trocados por desolação e cativeiro.',
    exposition: 'Isaías 3 realiza uma autópsia sociopolítica da ruína comunitária gerada pelo vácuo ético na liderança. O juízo de Deus atua permitindo a anarquia e a inexperiência governamental como consequência direta do roubo aos necessitados e do consumo ostentatório insensível à dor do vulnerável.',
    life_application: 'Exerça liderança com responsabilidade moral, integridade e espírito de serviço. Evite a ostentação superficial e lembre-se de que a verdadeira maturidade social reside na proteção aos fracos e no compromisso com o bem coletivo.',
  },
  {
    book: 'Isaías',
    chapter: 4,
    section_order: 1,
    section_title: 'O Renovo do Senhor e a Nuvem de Glória: A Sobrevivência do Remanescente Purificado em Sião',
    verse_range: '1-6',
    biblical_text: 'Retrato do impacto demográfico severo da guerra, onde o desespero busca amparo formal; promessa do surgimento do Renovo do Senhor em beleza e honra, tornando-se o fruto da terra orgulho para os sobreviventes; os que restarem em Jerusalém serão chamados santos após a lavagem moral da impureza pelo espírito de julgamento e queimação; criação de uma nuvem com fumo de dia e clarão de fogo de noite sobre todo o monte Sião, funcionando como dossel protetor e abrigo contra a tempestade.',
    exposition: 'O capítulo 4 introduz a doutrina messiânica do \'Renovo\' e o tema crucial do Remanescente fiel purificado pelo juízo. A memória dos elementos teofânicos do deserto (nuvem e coluna de fogo) reafirma a proteção divina pessoal sobre a comunidade que atravessa as crises históricas preservando a santidade.',
    life_application: 'Mantenha a fé e a firmeza de caráter mesmo quando o cenário ao redor parecer desanimador. Confie na proteção de Deus, que renova as forças dos que permanecem íntegros e oferece refúgio seguro em meio às tempestades.',
  },
  {
    book: 'Isaías',
    chapter: 5,
    section_order: 1,
    section_title: 'A Canção da Vinha Infrutífera e a Série de Seis \'Ais\': O Fruto Bravo e o Julgamento Moral Invertido',
    verse_range: '1-30',
    biblical_text: 'O poema lírico da vinha bem cuidada plantada em encosta fértil, protegida, limpa de pedras e provida de lagar, que frustrou a expectativa do agricultor produzindo uvas bravas em vez de uvas doces; o julgamento decreta a derrubada de sua cerca para ser pisoteada; pronúncia de seis advertências severas (\'ais\') contra a ganância fundiária que monopoliza terras, a embriaguez desenfreada, o cinismo que zomba do juízo divino, a inversão moral que chama o mal de bem e a treva de luz, a arrogância dos sábios aos próprios olhos e a corrupção forense que aceita suborno para condenar o justo; anúncio da invasão estrangeira implacável.',
    exposition: 'A Parábola da Vinha é a mais pungente acusação literária e ética contra a apostasia moral de Judá. O jogo de palavras em hebraico entre retidão (mishpat) e derramamento de sangue (mishpach), e entre justiça (tsedaqah) e clamor de opressão (tse\'aqah), diagnostica com precisão a degeneração de uma comunidade que inverteu os parâmetros fundamentais do bem e da verdade.',
    life_application: 'Retribua com integridade e dedicação as oportunidades e graças que Deus tem colocado à sua disposição. Não relativize padrões éticos nem chame erros conscientes de acertos para justificar conveniências temporárias.',
  },
  {
    book: 'Isaías',
    chapter: 6,
    section_order: 1,
    section_title: 'A Visão no Templo e a Vocação do Profeta: A Tríplice Santidade, a Brasa do Altar e o Santo Remanescente',
    verse_range: '1-13',
    biblical_text: 'No ano da morte do rei Uzias, Isaías contempla o Senhor assentado em um alto e sublime trono, com as abas de Suas vestes enchendo o templo; serafins cobrem seus rostos e pés enquanto proclamam: \'Santo, Santo, Santo é o Senhor dos Exércitos; toda a terra está cheia da sua glória\'; os umbrais tremem e a casa enche-se de fumaça; o profeta confessa sua perdição por ser homem de lábios impuros no meio de um povo de impura linguagem; um serafim toca seus lábios com uma brasa viva tirada do altar, expiando a sua iniquidade; ao ouvir a voz que indaga \'Quem enviarei?\', responde: \'Eis-me aqui, envia-me a mim\'; recebe a solene e austera missão profética perante a cegueira espiritual do povo, concluindo com a promessa de que a semente santa permanecerá no toco da árvore cortada.',
    exposition: 'Isaías 6 constitui o centro gravitacional teológico de todo o livro e o protótipo da vocação profética bíblica. A confrontação existencial com a santidade transcendente de Deus expõe a falência do orgulho humano, demonstrando que a missão autêntica não procede da autoconfiança pessoal, mas da consciência da impureza purificada pelo sacrifício da graça no altar divino.',
    life_application: 'Reconheça com humildade as suas limitações diante da grandeza e da santidade de Deus. Acolha o perdão divino, renove o seu coração e disponha-se com coragem e generosidade para servir com excelência onde for chamado.',
  },
];

// 2. Criação da Tabela e Índices (caso não existam)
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
  WHERE (book = 'Isaías' OR book = 'Isaias') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Isaías 1 a 6 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
