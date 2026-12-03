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

// 1. Garantir que a tabela book_expositions existe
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

const expositions4to11: SectionSeed[] = [
  // --- GÊNESIS 4 ---
  {
    book: 'Gênesis',
    chapter: 4,
    section_order: 1,
    section_title: 'Caim e Abel: A Oferta do Coração e o Perigo da Inveja',
    verse_range: '1-8',
    biblical_text: 'Aconteceu que Caim trouxe do fruto da terra uma oferta ao Senhor. Abel, por sua vez, trouxe das primícias do seu rebanho...',
    exposition: 'O cerne da narrativa não está na natureza dos bens oferecidos (frutos da terra versus rebanho), mas na postura interior dos adoradores. Abel ofereceu com fé e reverência o seu melhor; Caim trouxe uma oferta desprovida de devoção genuína. O ressentimento diante da aprovação do irmão revelou um coração já distante de Deus.',
    life_application: 'A verdadeira adoração nasce da sinceridade interior, e não de meros rituais externos. Quando o sucesso alheio provocar desconforto, examine seu coração antes que a comparação se transforme em amargura.'
  },
  {
    book: 'Gênesis',
    chapter: 4,
    section_order: 2,
    section_title: 'O Confronto e a Fuga: Onde Está Teu Irmão?',
    verse_range: '9-16',
    biblical_text: 'Perguntou o Senhor a Caim: Onde está Abel, teu irmão? Ele respondeu: Não sei; sou eu o guarda do meu irmão?...',
    exposition: 'Assim como perguntou a Adão "Onde estás?", Deus confronta Caim com uma pergunta relacional: "Onde está teu irmão?". O pecado não apenas quebra a comunhão com o Criador, mas destrói a responsabilidade mútua entre os seres humanos.',
    life_application: 'Somos guardiões e cuidadores uns dos outros. A indiferença diante da dor ou necessidade do próximo é um sinal de distanciamento espiritual.'
  },
  {
    book: 'Gênesis',
    chapter: 4,
    section_order: 3,
    section_title: 'A Linhagem de Caim e o Recomeço com Sete',
    verse_range: '17-26',
    biblical_text: 'A Lameque nasceram dois filhos... e a Sete também nasceu um filho, ao qual deu o nome de Enos; daí se começou a invocar o nome do Senhor.',
    exposition: 'Enquanto a linhagem de Caim progride em conquistas materiais e tecnologia, mas se afunda na vingança e na arrogância (expressa no cântico de Lameque), o nascimento de Sete inaugura uma nova geração que reconhece sua dependência de Deus e passa a invocar o Seu nome.',
    life_application: 'O progresso material desprovido de integridade moral gera violência. O verdadeiro legado espiritual é edificado por aqueles que buscam a presença do Senhor e cultivam uma vida de oração.'
  },

  // --- GÊNESIS 5 ---
  {
    book: 'Gênesis',
    chapter: 5,
    section_order: 1,
    section_title: 'A Memória das Gerações e o Andar de Enoque com Deus',
    verse_range: '1-24',
    biblical_text: 'Andou Enoque com Deus; e já não foi encontrado, porque Deus o tomou para si.',
    exposition: 'Em meio a uma genealogia marcada pelo refrão inexorável "e morreu", a vida de Enoque brilha como um testemunho singular. Ele não realizou grandes conquistas políticas nem construiu cidades; sua biografia é resumida em uma frase de eterno valor: ele andou em íntima comunhão diária com o Altíssimo.',
    life_application: 'Em um mundo apressado e efêmero, o maior êxito da vida cristã é a constância da comunhão diária com o Criador. Viver perto de Deus vence o medo da morte e dá sentido a cada dia.'
  },
  {
    book: 'Gênesis',
    chapter: 5,
    section_order: 2,
    section_title: 'Metusalém e o Nascimento de Noé: A Esperança de Consolo',
    verse_range: '25-32',
    biblical_text: 'Lameque gerou um filho e pôs-lhe o nome de Noé, dizendo: Este nos consolará dos nossos trabalhos...',
    exposition: 'Metusalém viveu 969 anos, tornando-se símbolo da imensa paciência e longanimidade divina antes do juízo. Noé nasce carregando o anseio coletivo por alívio diante da dureza do trabalho sobre a terra amaldiçoada.',
    life_application: 'A paciência de Deus tem o propósito de conduzir os seres humanos ao arrependimento. Mesmo em épocas de cansaço generalizado, Deus prepara instrumentos de consolo e renovação.'
  },

  // --- GÊNESIS 6 ---
  {
    book: 'Gênesis',
    chapter: 6,
    section_order: 1,
    section_title: 'A Degradação Humana e a Graça Encontrada por Noé',
    verse_range: '1-8',
    biblical_text: 'Viu o Senhor que a maldade do homem se havia multiplicado na terra... Porém Noé achou graça aos olhos do Senhor.',
    exposition: 'A corrupção do coração humano atinge níveis alarmantes quando os pensamentos se voltam continuamente para o mal. Mas, diante de um cenário de total degeneração ética, a graça divina se manifesta: Noé não se destacou por autossuficiência moral, mas por acolher a graça e caminhar em integridade.',
    life_application: 'É possível manter-se íntegro mesmo quando a sociedade ao redor caminha no sentido oposto. A graça de Deus capacita o crente a nadar contra a correnteza cultural.'
  },
  {
    book: 'Gênesis',
    chapter: 6,
    section_order: 2,
    section_title: 'As Instruções da Arca e a Obediência Fiel',
    verse_range: '9-22',
    biblical_text: 'Assim fez Noé; consoante a tudo o que Deus lhe ordenara, assim o fez.',
    exposition: 'Deus revela Seu plano de salvação e fornece medidas e instruções precisas para a arca. A resposta de Noé é a marca de um servo: obediência completa e paciente durante décadas de trabalho árduo, mesmo sem qualquer sinal visível de chuva.',
    life_application: 'A fé bíblica não é passiva; ela se expressa em obediência prática e perseverante às instruções divinas, mesmo quando a direção de Deus parecer incompreensível aos olhos humanos.'
  },

  // --- GÊNESIS 7 ---
  {
    book: 'Gênesis',
    chapter: 7,
    section_order: 1,
    section_title: 'A Entrada na Arca e as Águas do Julgamento',
    verse_range: '1-24',
    biblical_text: 'O Senhor fechou a porta por fora... e as águas prevaleceram excessivamente sobre a terra.',
    exposition: 'O detalhe de que "o Senhor fechou a porta" destaca a soberania e a segurança do refúgio divino. A mesma porta que foi fechada para garantir a segurança dos que estavam dentro representou o encerramento do tempo da oportunidade para os que rejeitaram o aviso.',
    life_application: 'As oportunidades de reconciliação com Deus têm um tempo determinado. Quem se abriga sob a Sua proteção desfruta de segurança absoluta mesmo em meio às maiores tempestades da história.'
  },

  // --- GÊNESIS 8 ---
  {
    book: 'Gênesis',
    chapter: 8,
    section_order: 1,
    section_title: 'Deus se Lembra de Noé: O Recuo das Águas',
    verse_range: '1-14',
    biblical_text: 'Lembrou-se Deus de Noé e de todos os animais... e fez soprar um vento sobre a terra, e as águas começaram a baixar.',
    exposition: 'A expressão "lembrou-se Deus" não indica que Ele havia esquecido, mas assinala a intervenção ativa da fidelidade de Deus em favor do Seu servo. O processo de secagem das águas exigiu paciência adicional de Noé até o momento ordenado de sair.',
    life_application: 'Deus jamais se esquece daqueles que esperam n\'Ele. Mesmo quando os dias dentro da provação parecerem longos e silenciosos, a mão invisível da providência continua agindo nos bastidores.'
  },
  {
    book: 'Gênesis',
    chapter: 8,
    section_order: 2,
    section_title: 'O Primeiro Altar e a Promessa da Sustentação da Vida',
    verse_range: '15-22',
    biblical_text: 'Edificou Noé um altar ao Senhor... e aspirou o Senhor o suave aroma e disse em seu coração: Não mais amaldiçoarei a terra por causa do homem.',
    exposition: 'A primeira atitude de Noé ao pisar a terra seca não foi edificar uma moradia para si, mas erguer um altar de gratidão e louvor. Em resposta a essa adoração sincera, Deus estabelece o ciclo inabalável das estações do ano e da fertilidade.',
    life_application: 'Coloque a gratidão e a adoração no início de cada novo ciclo da sua vida. Antes de cuidar dos próprios interesses, consagre seus recomeços ao Senhor.'
  },

  // --- GÊNESIS 9 ---
  {
    book: 'Gênesis',
    chapter: 9,
    section_order: 1,
    section_title: 'A Nova Aliança e o Sinal do Arco-Íris',
    verse_range: '1-17',
    biblical_text: 'Porei nas nuvens o meu arco; será por sinal da aliança entre mim e a terra.',
    exposition: 'Deus renova com a humanidade o mandato cultural e estabelece a santidade inegociável da vida humana. O arco nas nuvens representa o arco de guerra que é guardado e apontado para cima: um sinal visível e eterno da paz e da fidelidade graciosa de Deus para com toda a criação.',
    life_application: 'Quando as nuvens densas da vida surgirem, lembre-se do arco da aliança: a fidelidade de Deus é imutável e Seus pactos de paz jamais serão quebrados.'
  },
  {
    book: 'Gênesis',
    chapter: 9,
    section_order: 2,
    section_title: 'A Fragilidade de Noé e o Desrespeito de Cam',
    verse_range: '18-29',
    biblical_text: 'Bebeu do vinho e embriagou-se; e ficou desnudado dentro de sua tenda. E viu Cam, pai de Canaã, a nudez de seu pai...',
    exposition: 'O relato bíblico não esconde as fraquezas dos seus heróis da fé. Noé cai na vulnerabilidade do excesso, e Cam expõe a vergonha de seu pai com escárnio, enquanto Sem e Jafé cobrem a dignidade paterna com reverência e discrição.',
    life_application: 'Proteja a dignidade daqueles que falham em vez de espalhar e expor suas fraquezas. O amor e o respeito operam cobrindo com sobriedade as falhas alheias.'
  },

  // --- GÊNESIS 10 ---
  {
    book: 'Gênesis',
    chapter: 10,
    section_order: 1,
    section_title: 'A Tabela das Nações e o Plano Global de Deus',
    verse_range: '1-32',
    biblical_text: 'Estas são as famílias dos filhos de Noé, segundo as suas gerações, nas suas nações; e por estas foram povoadas as nações na terra depois do dilúvio.',
    exposition: 'Gênesis 10 é um monumento histórico singular da literatura antiga, mostrando a origem comum de toda a família humana a partir dos filhos de Noé (Sem, Cam e Jafé). O texto prepara o leitor para compreender o plano redentor de Deus, que alcançará todas as etnias e povos da terra.',
    life_application: 'Todas as etnias e nações possuem igual dignidade perante o Criador. O propósito do Reino de Deus é universal e abraça todos os povos e culturas.'
  },

  // --- GÊNESIS 11 ---
  {
    book: 'Gênesis',
    chapter: 11,
    section_order: 1,
    section_title: 'A Torre de Babel: O Orgulho da Autossuficiência e a Confusão das Línguas',
    verse_range: '1-9',
    biblical_text: 'Disseram: Vinde, edifiquemos para nós uma cidade e uma torre cujo topo chegue até aos céus e tornemos célebre o nosso nome...',
    exposition: 'Em Babel, o projeto da humanidade rebelde não era honrar a Deus, mas buscar autopromoção ("tornemos célebre o nosso nome") e falsa segurança. A intervenção divina confundindo a linguagem e dispersando os povos protegeu a humanidade de concentrar o poder na autossuficiência tirânica.',
    life_application: 'Projetos construídos para a glória do ego humano estão fadados à ruína e à confusão. Busque a grandeza servindo ao propósito eterno de Deus, e não construindo monumentos para si mesmo.'
  },
  {
    book: 'Gênesis',
    chapter: 11,
    section_order: 2,
    section_title: 'A Linhagem de Sem até Terá: A Preparação para Abraão',
    verse_range: '10-32',
    biblical_text: 'Terá gerou a Abrão, a Naor e a Harã... e saíram com eles de Ur dos caldeus, para ir à terra de Canaã.',
    exposition: 'Após o colapso e a dispersão em Babel, o foco da narrativa bíblica afunila para uma única família. Deus começa a desenhar na história o instrumento de redenção global: a convocação de uma família comum que se tornará a fonte de bênção para todas as famílias da terra.',
    life_application: 'Mesmo em tempos de dispersão e confusão cultural, Deus continua trabalhando pacientemente em famílias e indivíduos comuns para cumprir Seus propósitos eternos.'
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
  for (const item of expositions4to11) {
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

console.log(`\n🎉 Seed de Gênesis 4 a 11 concluído com sucesso!`);
console.log(`📖 Total de Seções de Gênesis: ${totalGenesis.count}`);
console.log(`📑 Capítulos disponíveis: ${chapters.map(c => c.chapter).join(', ')}`);
