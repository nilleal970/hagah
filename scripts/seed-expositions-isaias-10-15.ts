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
    chapter: 10,
    section_order: 1,
    section_title: 'A Vara da Ira e a Soberba Imperial: O Julgamento da Assíria e o Retorno do Remanescente',
    verse_range: '1-34',
    biblical_text: 'Advertência contra legisladores iníquos que aprovam decretos opressores privando viúvas e órfãos de direitos; a Assíria é identificada como a vara da ira divina contra uma nação rebelde, mas o imperador assírio enche-se de jactância acreditando ter vencido por sua própria força; Deus adverte que o machado não pode se vangloriar contra quem o maneja; anuncia o consumo repentino do exército invasor e profetiza que o remanescente de Jacó nunca mais se apoiará no opressor, mas confiará verdadeiramente no Senhor; descreve a marcha inimiga até Nob, onde o Senhor cortará os galhos altivos com machado afiado.',
    exposition: 'Isaías 10 articula a filosofia bíblica da história: os impérios mundiais operam como instrumentos providenciais temporários, mas são julgados por sua soberba moral e violência desmedida. A ilusão da autossuficiência política colapsa perante o governo divino, garantindo a preservação do remanescente fiel.',
    life_application: 'Não se deixe intimidar por cenários opressores ou aparentes demonstrações de força mundana. Conserve a humildade e confie na justiça e na direção suprema de Deus sobre a história e suas circunstâncias.',
  },
  {
    book: 'Isaías',
    chapter: 11,
    section_order: 1,
    section_title: 'O Renovo do Tronco de Jessé e o Espírito Quádruplo: A Paz Messiânica e a Reunião dos Dispersos',
    verse_range: '1-16',
    biblical_text: 'Um broto brota do tronco cortado de Jessé e um Renovo frutifica de suas raízes; sobre Ele repousa o Espírito do Senhor, espírito de sabedoria e entendimento, conselho e fortaleza, conhecimento e temor do Senhor; Seu julgamento não é por aparências nem boatos, mas com equidade em favor dos necessitados; profetiza a harmonia cósmica restaurada onde o lobo habita com o cordeiro, o leopardo com o cabrito e a criança brinca segura; o Renovo ergue-se como estandarte para os povos, estendendo a mão para reunir os dispersos de Judá e Israel dos quatro cantos da terra.',
    exposition: 'O capítulo 11 apresenta o Rei messiânico perfeito revestido pela plenitude do Espírito Santo. Em contraste com a floresta assíria derrubada no capítulo anterior, da humilde raiz davídica brota o reinado escatológico que reconcilia a humanidade, restaura a criação e reúne os exilados sob a bandeira da verdade.',
    life_application: 'Busque a sensibilidade do Espírito de Deus para analisar situações além das impressões visuais superficiais. Pratique a justiça e seja um instrumento ativo de pacificação e entendimento em suas relações diárias.',
  },
  {
    book: 'Isaías',
    chapter: 12,
    section_order: 1,
    section_title: 'O Hino de Gratidão nos Poços da Salvação: A Ira Desviada e o Louvor em Sião',
    verse_range: '1-6',
    biblical_text: 'Cântico de júbilo da comunidade remanescente celebrando o cessar da ira divina e o consolo restaurador recebido; o adorador proclama com convicção que Deus é a sua salvação, fortaleza inabalável que dissipa o medo; convite alegre para tirar água com regozijo dos mananciais da salvação; exortação para dar graças, proclamar o Seu nome e anunciar Suas grandes obras entre os povos; conclama os habitantes de Sião a exultarem, pois grande é o Santo de Israel no meio do Seu povo.',
    exposition: 'Isaías 12 conclui com tom doxológico a primeira seção do livro (capítulos 1 a 12). A metáfora das águas da salvação prenuncia a plenitude da graça divina saciando a sede interior da comunidade restaurada, apontando para o propósito final da pedagogia de Deus: a comunhão grata e alegre.',
    life_application: 'Adote a gratidão como postura constante, lembrando-se das libertações e do cuidado de Deus em sua trajetória. Compartilhe palavras de esperança com os outros e desfrute da paz permanente da presença do Senhor.',
  },
  {
    book: 'Isaías',
    chapter: 13,
    section_order: 1,
    section_title: 'A Sentença contra a Babilônia e o Dia do Senhor: O Estandarte no Monte e a Desolação Perpétua',
    verse_range: '1-22',
    biblical_text: 'Visão profética e solene contra a Babilônia; o Senhor convoca Seus guerreiros consagrados sobre o monte calvo para executarem Sua indignação; o Dia do Senhor aproxima-se como destruição do Todo-Poderoso, desfalecendo os corações humanos e escurecendo o brilho do sol, da lua e das constelações; Deus promete abater a soberba dos arrogantes e tornar o ser humano mais raro que o ouro refinado de Ofir; conclama os medos como instrumento contra o reino dourado; a glória babilônica será arrasada como Sodoma e Gomorra, tornando-se ruína desértica habitada apenas por feras do deserto.',
    exposition: 'Isaías 13 inaugura o bloco dos oráculos contra as nações (capítulos 13 a 23). Babilônia é tratada tanto como entidade histórica concreta quanto como arquétipo escatológico da rebelião humana autossuficiente; seu colapso sob o Dia do Senhor evidencia a vulnerabilidade absoluta dos impérios mais poderosos perante o governo cósmico de Deus.',
    life_application: 'Não coloque sua confiança na solidez ilusória de sistemas, poderes ou conquistas mundanas efêmeras. Firme sua vida em valores eternos, mantendo o coração afastado do orgulho e da prepotência.',
  },
  {
    book: 'Isaías',
    chapter: 14,
    section_order: 1,
    section_title: 'A Sátira contra o Tirano Caído e a Ruína dos Opressores: A Estrela da Alva e o Firme Propósito Divino',
    verse_range: '1-32',
    biblical_text: 'O Senhor demonstra compaixão por Jacó, escolhendo Israel novamente e concedendo descanso de suas dores; entoa-se uma sátira contra o rei da Babilônia cuja vara opressora foi quebrada; o mundo dos mortos estremece ao recebê-lo humilhado entre as sombras dos soberanos passados; expõe a arrogância do tirano que dizia no coração subir ao céu, exaltar seu trono acima das estrelas de Deus e ser semelhante ao Altíssimo, mas foi precipitado às profundezas do abismo; proclama a ruína de sua linhagem e a destruição do jugo assírio na terra santa, declarando que o propósito soberano do Senhor jamais poderá ser frustrado; profetiza o juízo sobre a Filístia e a segurança dos aflitos em Sião.',
    exposition: 'O capítulo 14 contém um dos mais extraordinários poemas satíricos da Antiguidade sobre a anatomia da húbris e sua queda inevitável. A pretensão do monarca de igualar-se a Deus (figura da \'Estrela da Alva\', Helal ben-Shachar) expressa a raiz última do pecado humano: a tentativa de autonomia usurpadora perante o Criador, destinada ao colapso vexatório perante a história.',
    life_application: 'Reconheça a soberania de Deus sobre a sua existência e fuja da armadilha do egoísmo e da autoexaltação. Valorize a humildade e a dependência do Criador, sabendo que os propósitos do Senhor para o Seu povo permanecem inabaláveis.',
  },
  {
    book: 'Isaías',
    chapter: 15,
    section_order: 1,
    section_title: 'O Lamento sobre a Desolação de Moabe: O Pranto nas Colinas e as Águas Ensanguentadas de Dimom',
    verse_range: '1-9',
    biblical_text: 'Sentença dramática sobre Moabe, cujas principais cidades fortificadas, Ar e Quir, são devastadas e silenciadas em uma só noite; o povo sobe aos altos e a Dibom para chorar com cabeças raspadas e barbas cortadas em sinal de luto profundo; nas ruas vestem panos de saco e pelas praças todos uivam em desespero; os clamores de Hesbom e Eleale são ouvidos até Jaza, e o próprio guerreiro de Moabe grita angustiado; o coração do profeta estremece de compaixão diante dos fugitivos que sobem a ladeira de Luíte e fogem pelo caminho de Horonaim; as águas de Ninrim secam e os ribeiros de Dimom enchem-se de sangue, restando juízo adicional sobre os sobreviventes moabitas.',
    exposition: 'Isaías 15 destaca-se pela profunda sensibilidade pastoral e comoção emocional do profeta diante do sofrimento de uma nação pagã vizinha. O texto revela que a teologia do juízo divino não se compraz no sadismo pela desgraça alheia: o coração de Isaías geme de tristeza perante a tragédia humanitária de Moabe, refletindo a dor cósmica do Criador sobre um mundo fraturado pelo pecado.',
    life_application: 'Desenvolva genuína empatia e compaixão pela dor e fragilidade do seu próximo, independentemente de diferenças de origem ou pensamento. Não comemore a adversidade alheia, mas seja presença que acolhe, ora e promove o bem.',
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

console.log(`\n🎉 Seed de Isaías 10 a 15 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
