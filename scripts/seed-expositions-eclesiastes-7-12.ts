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
    book: 'Eclesiastes',
    chapter: 7,
    section_order: 1,
    section_title: 'A Reflexão na Casa do Luto e o Valor do Bom Nome: A Paciência de Espírito e a Busca pelo Equilíbrio',
    verse_range: '1-29',
    biblical_text: 'Melhor é a boa reputação do que o óleo precioso, e o dia da morte melhor do que o do nascimento; melhor é ir à casa do luto do que à casa do banquete, pois ali está o fim de todos os homens e o vivente aplica isso ao coração; a tristeza prudente é melhor do que o riso vão; melhor é o fim das coisas do que o seu começo e a paciência de espírito melhor que a arrogância; não te apresses a irar-te, pois a ira repousa no peito dos tolos; não digas que os tempos passados foram melhores, pois não há sabedoria em tal queixa; a sabedoria protege tanto quanto o dinheiro, mas com a vantagem de dar vida ao seu possuidor; Deus fez o homem reto, mas os homens buscaram muitas complicações.',
    exposition: 'Eclesiastes 7 foca no realismo existencial e na formação do caráter através das contingências da vida. A preferência pedagógica pela \'casa do luto\' desconstrói a alienação festiva superficial, recordando que a consciência da finitude é a maior mestra da sobriedade ética, prevenindo a arrogância e o desespero nostálgico.',
    life_application: 'Aprenda com as experiências difíceis e valorize momentos de reflexão sobre a brevidade dos seus dias. Exercite a paciência perante contratempos e conserve um bom nome, pautando suas decisões pelo bom senso e pela serenidade.',
  },
  {
    book: 'Eclesiastes',
    chapter: 8,
    section_order: 1,
    section_title: 'A Conduta Perante as Autoridades e os Mistérios da Providência: A Certeza do Bem aos que Temem a Deus',
    verse_range: '1-17',
    biblical_text: 'A sabedoria do homem faz resplandecer o seu rosto e suaviza a dureza das feições; aconselha a guardar a ordem do governante por causa do juramento diante de Deus; o coração sábio discerne o tempo e o modo oportuno de agir perante situações delicadas; nenhum homem tem poder sobre o vento para retê-lo, nem controle sobre o dia de sua partida; observa a anomalia social de homens perversos recebendo sepulturas honrosas na cidade santa e a lentidão da sentença que encoraja o coração humano a praticar o mal; contudo, declara com firme convicção: \'Sei com certeza que tudo irá bem aos que temem a Deus, aos que reverenciam a Sua face\'; o homem não pode esquadrinhar exaustivamente todas as obras sob o sol.',
    exposition: 'O capítulo 8 analisa a prudência cívica e os paradoxos morais da história. Mesmo diante do escândalo da aparente impunidade e de vereditos atrasados na sociedade, o autor afirma o axioma inegociável da fé veterotestamentária: a estabilidade definitiva e a paz pertencem unicamente àqueles que vivem no temor reverente ao Deus soberano.',
    life_application: 'Aja com diplomacia, respeito e discernimento em suas relações com superiores e autoridades. Não desanime ao presenciar injustiças ou aparentes vitórias do erro; mantenha a sua integridade e confie que Deus recompensará a fidelidade dos que O temem.',
  },
  {
    book: 'Eclesiastes',
    chapter: 9,
    section_order: 1,
    section_title: 'O Destino Comum e o Gozo Sóbrio da Existência: A Força da Sabedoria e o Herói Esquecido',
    verse_range: '1-18',
    biblical_text: 'O Pregador constata que tanto os justos quanto os sábios e suas obras estão sob as mãos de Deus; todos partilham o mesmo destino final da sepultura, onde cessam ódios e paixões deste mundo; conclama o homem a desfrutar do seu pão com júbilo e beber com coração alegre, usando vestes limpas e perfumadas, e gozando a vida com a mulher amada durante os dias efêmeros da sua existência; tudo o que a mão achar para fazer, faça com afinco; observa que a corrida não é dos velozes nem a vitória dos fortes, pois o tempo e a oportunidade afetam a todos; narra a parábola do homem sábio e pobre que com sua inteligência livrou uma pequena cidade sitiada, mas de cuja memória ninguém se lembrou, concluindo que a sabedoria é melhor que armas de guerra.',
    exposition: 'Eclesiastes 9 desmonta a presunção do mérito mecânico e da previsibilidade absoluta do sucesso humano. A iminência da finitude é usada não como pretexto para o cinismo, mas como incentivo apaixonado à consagração do trabalho presente, ao desfrute afetuoso do casamento e à valorização do discernimento humilde, ainda que este seja desprezado pelos centros de poder.',
    life_application: 'Execute suas tarefas cotidianas com dedicação máxima e coração grato, sem adiar realizações importantes. Valorize e cultive momentos felizes com sua família, mantendo a sabedoria e a prudência como suas principais ferramentas em tempos de crise.',
  },
  {
    book: 'Eclesiastes',
    chapter: 10,
    section_order: 1,
    section_title: 'A Pequena Tolice que Degrada a Honra: O Cuidado nos Ofícios e a Dignidade da Liderança Madura',
    verse_range: '1-20',
    biblical_text: 'Assim como a mosca morta faz cheirar mal o perfume do boticário, assim uma pequena insensatez pesa mais do que a sabedoria e a honra; o coração do sábio inclina-se para a direita, mas o do tolo para a esquerda; adverte contra abandonar o próprio posto quando a autoridade se irritar, pois a serenidade desfaz grandes ofensas; quem abre uma cova pode nela cair e quem arromba um muro pode ser picado por cobra; se o machado estiver embotado e não for afiado, exigirá mais esforço, logo a sabedoria é proveitosa para dar êxito; ai da terra cujo governante é imaturo e cujos príncipes banqueteiam logo pela manhã; feliz a terra cujo líder é nobre e seus magistrados comem na hora devida para restaurar forças e não para embriaguez; pela preguiça o teto desaba e pela negligência a casa goteja; não amaldiçoes a autoridade nem no pensamento íntimo.',
    exposition: 'O capítulo 10 funciona como manual de sobrevivência profissional e política com provérbios pontuais. O autor alerta sobre a vulnerabilidade da reputação ética (uma falha minúscula destrói anos de integridade acumulada), a necessidade de afiar o instrumental técnico antes do trabalho para poupar desgaste e a dignidade indispensável na governança pública focada no bem comum.',
    life_application: 'Zele rigorosamente pelos detalhes do seu comportamento e reputação, evitando atitudes impensadas que manchem seu histórico. Aprimore suas ferramentas e competências com planejamento, agindo com sobriedade em suas responsabilidades de liderança.',
  },
  {
    book: 'Eclesiastes',
    chapter: 11,
    section_order: 1,
    section_title: 'A Generosidade sem Medo do Vento: O Pão sobre as Águas e a Alegria Responsável na Juventude',
    verse_range: '1-10',
    biblical_text: 'Lança o teu pão sobre as águas, porque depois de muitos dias o acharás; reparte uma porção com sete e até com oito, pois não sabes que mal poderá sobrevir à terra; quem observa apenas o vento nunca semeará, e quem olha para as nuvens jamais colherá; assim como ignoras o caminho do vento e como se formam os ossos no ventre da mulher grávida, ignoras as obras de Deus que tudo opera; semeia a semente de manhã e não relaxes a mão à tarde, pois não sabes qual prosperará; a luz é doce e agradável aos olhos contemplar o sol; alegra-te, jovem, na tua juventude e ande o teu coração nos caminhos dos teus olhos, mas sabe com certeza que de todas estas coisas Deus te pedirá contas; afasta a tristeza do coração e o mal da carne.',
    exposition: 'Eclesiastes 11 incentiva o empreendimento generoso e a coragem frente às incertezas da providência. A paralisia pelo excesso de cautela climática é refutada com a ética do trabalho incansável de manhã à tarde; ao mesmo tempo, a juventude é conclamada a desfrutar da vitalidade com liberdade de espírito, iluminada pela consciência madura da responsabilidade moral perante o tribunal divino.',
    life_application: 'Não espere condições perfeitas para começar um bom projeto, ajudar alguém ou trabalhar com afinco. Invista com generosidade nos outros, desfrute da sua jornada com disposição e lembre-se de que a liberdade autêntica anda de mãos dadas com a responsabilidade.',
  },
  {
    book: 'Eclesiastes',
    chapter: 12,
    section_order: 1,
    section_title: 'O Criador Lembrado na Juventude e a Velhice Ilustrada: O Retorno do Fôlego e o Dever de Todo Homem',
    verse_range: '1-14',
    biblical_text: 'Lembra-te do teu Criador nos dias da tua mocidade, antes que venham os dias difíceis e cheguem os anos em que dirás não ter neles contentamento; descreve o declínio físico da velhice em comovente alegoria: o sol e a lua escurecem, tremem os guardas da casa, curvam-se os homens fortes, cessam os moedores por serem poucos, escurecem os que olham pelas janelas, fecha-se a porta da rua, teme-se o alto e há pavores no caminho; floresce a amendoeira, o gafanhoto arrasta-se e o desejo se esgota; rompe-se o cordão de prata, quebra-se a bacia de ouro, despedaça-se o cântaro junto à fonte; o pó volta à terra como era e o fôlego de vida retorna a Deus que o deu; conclui a obra inteira com a máxima definitiva: \'De tudo o que se tem ouvido, o fim é: Teme a Deus e guarda os seus mandamentos; porque este é o dever de todo homem. Porque Deus há de trazer a juízo toda obra e até tudo o que está encoberto, quer seja bom, quer seja mau\'.',
    exposition: 'Eclesiastes 12 coroa o livro com o mais profundo poema gerontológico da literatura universal, culminando na epifania sapiencial definitiva. Quando todas as buscas horizontais efêmeras colapsam na mortalidade biológica, o horizonte existencial resolve-se plenamente na esfera vertical: o temor filial a Deus, a obediência aos Seus mandamentos e a prestação final de contas perante o Juiz soberano que confere sentido, peso e dignidade a cada instante da vida.',
    life_application: 'Consagre a sua energia, tempo e talentos a Deus desde os anos de vigor, construindo uma história de relevância duradoura. Viva com reverência e obediência aos preceitos do Senhor, consciente de que nenhuma ação de retidão passa despercebida aos olhos de Deus.',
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
  WHERE (book = 'Eclesiastes' OR book = 'eclesiastes') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Eclesiastes'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Eclesiastes' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Eclesiastes 7 a 12 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Eclesiastes: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Eclesiastes: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
