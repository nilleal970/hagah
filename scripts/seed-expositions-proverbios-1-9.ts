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
    book: 'Provérbios',
    chapter: 1,
    section_order: 1,
    section_title: 'O Propósito da Sabedoria e o Princípio do Saber: O Apelo Público contra o Convite da Violência',
    verse_range: '1-33',
    biblical_text: 'O livro apresenta seus objetivos didáticos: ensinar discernimento, retidão e prudência aos inexperientes; proclama que o temor do Senhor é o alicerce fundamental do conhecimento, enquanto os insensatos desprezam o ensino; adverte contra a sedução de comparsas que propõem emboscadas por lucro rápido e violento; a personificação da Sabedoria clama nas praças e portas da cidade, alertando sobre as consequências da rejeição à sua repreensão e prometendo segurança e tranquilidade a quem a acolher.',
    exposition: 'Provérbios 1 estabelece o axioma basilar de toda a literatura sapiencial bíblica: o conhecimento autêntico é inseparável da postura moral e reverente diante do Criador. A primeira lição contrapõe a ilusão do enriquecimento predatório ao clamor público da Sabedoria, evidenciando que a retidão não é um segredo hermético, mas uma escolha consciente e aberta ao discernimento ético.',
    life_application: 'Firme todas as suas decisões no respeito e na reverência aos mandamentos de Deus. Rejeite propostas de ganhos fáceis que comprometam a integridade moral e esteja sempre atento aos conselhos prudentes que trazem paz duradoura.',
  },
  {
    book: 'Provérbios',
    chapter: 2,
    section_order: 1,
    section_title: 'A Busca pela Sabedoria como Tesouro Oculto: O Escudo Divino contra Veredas Sombrias',
    verse_range: '1-22',
    biblical_text: 'O pai orienta o filho a buscar a instrução como quem procura prata e tesouros escondidos, prometendo que essa dedicação resultará na compreensão do temor divino; o Senhor concede discernimento e guarda o caminho dos retos com escudo de proteção; a sabedoria preservará a mente contra o homem fraudulento que se compraz no mal e contra a sedução da conduta lisonjeira que esquece a aliança sagrada; os justos herdarão a terra e permanecerão firmes.',
    exposition: 'O capítulo 2 descreve a disciplina intelectual e espiritual como empreendimento ativo que demanda esforço, pesquisa e oração sincera. A sabedoria divina opera como filtro moral preventivo, livrando o discípulo de armadilhas relacionais e ideológicas antes mesmo que causem danos irreversíveis à sua vocação.',
    life_application: 'Dedique tempo e esforço ao estudo cuidadoso dos princípios de Deus para a sua vida cotidiana. Deixe que a instrução bíblica atue como proteção preventiva contra influências desonestas e desvios de caráter.',
  },
  {
    book: 'Provérbios',
    chapter: 3,
    section_order: 1,
    section_title: 'A Confiança de Todo o Coração: O Manancial de Saúde, as Primícias e o Galho de Vida',
    verse_range: '1-35',
    biblical_text: 'Instrui o discípulo a gravar o amor e a fidelidade no íntimo da alma; pronuncia a máxima de não se apoiar no próprio entendimento, mas reconhecer a Deus em todos os caminhos para ter as veredas endireitadas; exorta a honrar o Senhor com as primícias das colheitas e a aceitar com humildade a disciplina paterna do Criador; exalta a posse da sabedoria como bem mais precioso que joias e rubis, trazendo longevidade, honra e segurança aos passos cotidianos.',
    exposition: 'Provérbios 3 conecta a piedade interiorizada à prosperidade integral e à saúde emocional. Ao contrastar a autossuficiência racionalista com a confiança filial no governo providencial de Deus, o texto mostra que o desprendimento material na honra das primícias é expressão tangível de uma mente alinhada à soberania da aliança.',
    life_application: 'Não confie exclusivamente na sua própria capacidade ou estratégias humanas. Entregue os seus planos a Deus, honre ao Senhor com a gestão honesta dos seus recursos e receba as correções da vida com maturidade e paz.',
  },
  {
    book: 'Provérbios',
    chapter: 4,
    section_order: 1,
    section_title: 'A Herança dos Pais e a Guarda do Coração: A Vereda da Aurora e os Olhos Focados',
    verse_range: '1-27',
    biblical_text: 'O instrutor compartilha as lições que ele próprio aprendeu na juventude com seus pais, incentivando a aquisição da sabedoria como prioridade absoluta que coroa a existência; contrasta a vereda sombria dos perversos com o caminho dos justos, semelhante à luz da aurora que brilha mais e mais até ser dia perfeito; ensina a guardar o coração com diligência suprema, pois dele procedem as fontes da vida; orienta a afastar a falsidade dos lábios e manter os passos alinhados sem desvio para a direita ou esquerda.',
    exposition: 'O capítulo 4 enfatiza a transmissão pedagógica intergeracional e a centralidade dos afetos íntimos. A famosa ordem de zelar pelo \'coração\' aponta para o centro volitivo e moral da personalidade humana: as palavras, atitudes e trajetórias exteriores são desdobramentos diretos daquilo que é alimentado no foro íntimo da consciência.',
    life_application: 'Guarde as suas intenções e pensamentos de qualquer contaminação maliciosa. Avalie os seus passos com calma e mantenha os olhos fixos na verdade, avançando em maturidade e clareza como a luz matutina que se expande.',
  },
  {
    book: 'Provérbios',
    chapter: 5,
    section_order: 1,
    section_title: 'A Prudência Relacional e a Fidelidade Conjugal: O Veneno da Trapaça e o Manancial do Lar',
    verse_range: '1-23',
    biblical_text: 'Alerta severamente contra a lisonja sedutora e a deslealdade afetiva, cujos lábios destilam doçura superficial mas cujo término é amargo como o absinto e cortante como espada; adverte sobre a perda de honra, saúde física e patrimônio nas mãos de estranhos; incentiva a alegria exclusiva e fiel no casamento legítimo, bebendo água da própria cisterna e alegrando-se com a companheira da juventude; lembra que os caminhos do homem estão sob os olhos vigilantes de Deus e que o ímpio é preso pelas cordas de seus próprios erros.',
    exposition: 'Provérbios 5 conjuga conselho preventivo contra aventuras destrutivas com uma celebração positiva da monogamia e da lealdade matrimonial. A fidelidade não é retratada como fardo austero, mas como fonte de realização e equilíbrio, enquanto o adultério e a devassidão revelam-se armadilhas financeiras, físicas e espirituais autodestrutivas.',
    life_application: 'Cultive a fidelidade, o respeito e a valorização contínua do seu matrimônio e dos seus relacionamentos íntimos. Afaste-se de flertes ou propostas que comprometam sua integridade, sabendo que os caminhos do ser humano são plenamente conhecidos por Deus.',
  },
  {
    book: 'Provérbios',
    chapter: 6,
    section_order: 1,
    section_title: 'As Armadilhas da Preguiça e da Falsidade: A Lição da Formiga e os Sete Desvios Abomináveis',
    verse_range: '1-35',
    biblical_text: 'Instrui sobre o risco de fiador incauto e a necessidade de livrar-se de dívidas irrefletidas com urgência; convoca o preguiçoso a observar a diligência da formiga, que sem chefe prepara seu mantimento no verão e previne a miséria repentina; descreve o indivíduo perverso que pisca os olhos e trama contendas em segredo; cataloga sete atitudes que Deus detesta: olhos altivos, língua mentirosa, mãos que derramam sangue inocente, coração que arquiteta planos perversos, pés que correm para o mal, testemunha falsa e semeadura de intrigas entre irmãos; retoma o alerta contra a insensatez adúltera.',
    exposition: 'O capítulo 6 examina a sabedoria prática em diversas esferas da convivência social: responsabilidade financeira, ética de trabalho disciplinada e discernimento comunitário. A lista numérica dos sete comportamentos detestados pelo Senhor condena a hipocrisia dissimulada, apontando a semeadura de intrigas como a mais tóxica ameaça à comunhão humana.',
    life_application: 'Trabalhe com iniciativa e diligência diária, evitando procrastinações e promessas financeiras arriscadas. Rejeite qualquer envolvimento com mentiras, boatos ou fofocas, dedicando-se a promover a união e a verdade.',
  },
  {
    book: 'Provérbios',
    chapter: 7,
    section_order: 1,
    section_title: 'A Narrativa da Ilusão Noturna: A Fragilidade do Inexperiente e o Boi Conduzido ao Matadouro',
    verse_range: '1-27',
    biblical_text: 'Exorta a guardar os mandamentos como a menina dos olhos e atá-los aos dedos da mão; constrói um relato vívido observado da janela: um jovem ingênuo e sem juízo caminha no crepúsculo rumo à esquina da sedutora astuta de coração; ela o aborda com lisonjas persuasivas, perfumes exóticos e garantias ilusórias de impunidade, atraindo-o sem resistência como boi levado ao matadouro ou pássaro que se apressa para a armadilha sem saber que isso lhe custará a vida; encerra com apelo sério aos filhos para não se desviarem para tais atalhos mortais.',
    exposition: 'Provérbios 7 é um drama pedagógico sobre a mecânica psicológica da tentação e da racionalização do erro. O inexperiente expõe-se ao perigo ao circular em horários e locais vulneráveis, cedendo à retórica que mascara o abismo da destruição sob a capa da facilidade e do segredo, ensinando que o combate ao desvio moral exige vigilância geográfica e mental proativa.',
    life_application: 'Esteja atento aos ambientes, conversas e circunstâncias que possam fragilizar a sua firmeza moral. Evite a curiosidade ingênua e proteja a sua mente de ilusões que prometem satisfação imediata mas resultam em ruína pessoal.',
  },
  {
    book: 'Provérbios',
    chapter: 8,
    section_order: 1,
    section_title: 'A Voz Majestosa da Sabedoria Cósmica: O Chamado nas Alturas e o Júbilo da Criação',
    verse_range: '1-36',
    biblical_text: 'A Sabedoria personificada clama nas encruzilhadas e portões, declarando que suas palavras contêm retidão e que seu valor ultrapassa ouro refinado e pedras preciosas; por ela os reis governam e os magistrados decretam a justiça; revela sua dignidade pré-temporal gerada antes de todas as obras antigas do Criador, presente quando se firmavam os céus, se traçava o horizonte sobre as águas profundas e se fixavam os alicerces da terra; alegrava-se cotidianamente diante de Deus e regozijava-se com os seres humanos; conclui que quem a encontra acha a vida e alcança o favor do Senhor.',
    exposition: 'Provérbios 8 atinge o cume teológico da literatura sapiencial do Antigo Testamento. A Sabedoria transcendente que assiste na fundação do universo fundamenta a dignidade da criação e prenuncia a revelação do Verbo eterno no Evangelho de João. Seguir os preceitos sábios não é mera convenção cultural, mas sintonizar a vida com a própria estrutura inteligível da realidade divina.',
    life_application: 'Busque a sabedoria com zelo e disposição contínua em suas rotinas. Alinhe suas palavras, liderança e decisões com a verdade e o temor de Deus, experimentando o favor e a bênção de uma conduta fundamentada na justiça.',
  },
  {
    book: 'Provérbios',
    chapter: 9,
    section_order: 1,
    section_title: 'Os Dois Banquetes Concorrentes: A Casa dos Sete Pilares e o Convite Vazio da Insensatez',
    verse_range: '1-18',
    biblical_text: 'A Sabedoria edifica a sua casa sobre sete pilares sólidos, prepara a sua mesa farta e envia donzelas pelas partes altas da cidade convidando os simples a deixarem a ignorância e viverem com discernimento; ensina que instruir o sábio o torna ainda mais sábio, reiterando que o temor do Senhor é o princípio do saber; em contrapartida, a Insensatez, turbulenta e vazia, senta-se à porta de sua morada oferecendo águas furtadas e pão em segredo, enquanto os desavisados ignoram que os seus convidados descem às sombras do sepulcro.',
    exposition: 'O capítulo 9 conclui a introdução geral de Provérbios estruturando a vida moral como uma encruzilhada definitiva entre dois banquetes. A mesa nobre e luminosa da Sabedoria exige abandono da arrogância e receptividade ao ensino humilde, enquanto o banquete furtivo da Tolice promete prazeres clandestinos que cobram como preço a degradação e a morte existencial.',
    life_application: 'Escolha conscientemente onde e com quem você alimentará sua mente e seus projetos. Aceite conselhos construtivos, cultive a modéstia no aprendizado e prefira a solidez de valores verdadeiros aos atalhos vazios que desviam da paz.',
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
  WHERE (book = 'Provérbios' OR book = 'Proverbios') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Provérbios' OR book = 'Proverbios'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Provérbios' OR book = 'Proverbios' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Provérbios 1 a 9 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Provérbios: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Provérbios: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
