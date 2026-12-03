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
    chapter: 16,
    section_order: 1,
    section_title: 'O Tributo de Selá e o Trono em Benignidade: A Dor pelo Orgulho Quebrado de Moabe',
    verse_range: '1-14',
    biblical_text: 'Moabe é aconselhado a enviar cordeiros como tributo desde Selá pelo deserto até o monte de Sião; as filhas moabitas vagueiam nos vaus do Arnom como pássaros expulsos do ninho, implorando abrigo e sombra protetora contra o assolador; proclama que o opressor terá fim e o trono será estabelecido em fidelidade na tenda de Davi com um juiz que julga com justiça e diligência; o profeta lamenta a soberba e a altivez de Moabe que o conduziram à ruína das vinhas de Sibma e dos campos de Hesbom, afirmando que em três anos a glória moabita será reduzida a um resquício fraco e insignificante.',
    exposition: 'Isaías 16 entrelaça o convite diplomático de submissão à dinastia davídica messiânica com a trágica derrocada gerada pela soberba ancestral de Moabe. O contraste entre o colapso dos orgulhosos e o trono estabelecido em benignidade fundamenta a autoridade de Sião não no poder bélico bruto, mas na justiça acolhedora oferecida aos refugiados da história.',
    life_application: 'Afaste a arrogância das suas atitudes e busque refúgio na fidelidade de Deus nos momentos de crise. Pratique a solidariedade e acolha com benignidade as pessoas que atravessam períodos de desamparo e vulnerabilidade.',
  },
  {
    book: 'Isaías',
    chapter: 17,
    section_order: 1,
    section_title: 'A Ruína de Damasco e a Colheita Murcha de Efraim: O Esquecimento da Rocha Protetora',
    verse_range: '1-14',
    biblical_text: 'Sentença contra Damasco, que deixará de ser cidade para tornar-se montão de ruínas; as cidades de Aroer são desamparadas e a fortaleza de Efraim e a soberania da Síria chegam ao fim, tornando-se a glória dos israelitas como a magreza de um corpo enfermo; compara a terra à colheita onde restam apenas poucos frutos nas pontas dos ramos mais altos; naquele dia o ser humano voltará os olhos para o seu Criador e não atentará para altares idólatras nem postes sagrados feitos pelas próprias mãos; denuncia o esquecimento do Deus da salvação que plantou mudas estranhas gerando apenas colheita murcha; ao anoitecer há pavor repentino, mas antes da manhã os espoliadores já não existem.',
    exposition: 'O capítulo 17 registra o colapso da coalizão siro-efraimita que pretendia desafiar o plano de Deus. A crise histórica atua como instrumento pedagógico que remove a confiança em artifícios humanos e ídolos vazios, forçando o olhar do ser humano a voltar-se em reverência para o Santo de Israel, a Rocha da salvação esquecida.',
    life_application: 'Não apoie sua segurança em alianças desonestas nem em recursos fabricados por mãos humanas. Faça de Deus a sua fortaleza constante e volte seus olhos para o Criador em todas as decisões da sua jornada.',
  },
  {
    book: 'Isaías',
    chapter: 18,
    section_order: 1,
    section_title: 'A Mensagem à Terra Além dos Rios da Etiópia: O Estandarte nos Montes e o Presente em Sião',
    verse_range: '1-7',
    biblical_text: 'Pronunciamento contra a terra que está além dos rios de Cuxe, que envia embaixadores por mar em embarcações de papiro sobre as águas; ordem para que mensageiros velozes vão a um povo alto e de pele bronzeada, nação temida e de língua estranha cuja terra os rios cortam; convoca todos os habitantes do mundo e moradores da terra a observarem quando o estandarte for erguido sobre os montes e a ouvirem quando a trombeta soar; o Senhor observa com calma serena desde a Sua morada celestial, como calor brilhante sob a luz do sol e nuvem de orvalho no calor da colheita; antes da vindima, quando a flor cair, os ramos serão podados e entregues às aves de rapina; naquele tempo aquele povo valoroso trará um presente de homenagem ao monte Sião, lugar do nome do Senhor dos Exércitos.',
    exposition: 'Isaías 18 aborda as tentativas da diplomacia etíope de forjar coalizões antiassírias. A resposta do profeta desmistifica o frenesi político ao retratar Deus em soberana serenidade contemplativa: o controle dos impérios está nas mãos de Deus, que no momento oportuno colhe as pretensões humanas e transforma nações distantes em adoradores do Seu nome em Sião.',
    life_application: 'Mantenha a tranquilidade interior diante de boatos, tensões e correria no ambiente ao seu redor. Confie na soberana direção de Deus sobre o tempo de cada acontecimento, sabendo que a paz autêntica decorre do descanso na Sua fidelidade.',
  },
  {
    book: 'Isaías',
    chapter: 19,
    section_order: 1,
    section_title: 'O Juízo sobre o Egito e a Tríplice Aliança de Adoração: O Nilo Seco e a Estrada da Paz',
    verse_range: '1-25',
    biblical_text: 'Sentença sobre o Egito; o Senhor cavalga veloz sobre uma nuvem ligeira, fazendo estremecer os ídolos egípcios e desfalecer o ânimo do povo; conflitos internos colocam egípcios contra egípcios até serem entregues nas mãos de governante implacável; o rio Nilo seca e suas correntes esgotam-se, paralisando os pescadores, tecelões e trabalhadores de linho fino; os conselheiros sábios de Faraó mostram-se insensatos e sem juízo; contudo, anuncia-se a redenção futura: haverá um altar ao Senhor no meio da terra do Egito e os egípcios clamarão e Deus lhes enviará um Salvador que os livrará; profetiza uma estrada ligando o Egito à Assíria, adorando juntos com Israel como uma tríplice bênção na terra: \'Bendito seja o Egito, meu povo, a Assíria, obra de minhas mãos, e Israel, minha herança\'.',
    exposition: 'Isaías 19 é um dos capítulos mais extraordinários da profecia universalista bíblica. O desmantelamento inicial da religião e da economia hidráulica do Nilo prepara o caminho para uma redenção histórica inaudita: os dois impérios que outrora escravizaram e dispersaram o povo de Deus (Egito e Assíria) são enxertados na aliança como filhos abençoados em igualdade com Israel.',
    life_application: 'Não limite o poder transformador da graça de Deus perante pessoas ou circunstâncias aparentemente irrecuperáveis. Promova pontes de reconciliação e acolhimento, crendo que a paz e a restauração podem florescer nos cenários mais improváveis.',
  },
  {
    book: 'Isaías',
    chapter: 20,
    section_order: 1,
    section_title: 'O Sinal do Profeta Descalço e a Queda de Asdode: A Ilusão das Alianças com a Etiópia e o Egito',
    verse_range: '1-6',
    biblical_text: 'No ano em que o comandante supremo enviado por Sargão, rei da Assíria, marchou contra Asdode e a tomou, o Senhor ordenou a Isaías desatar o pano de saco dos lombos e tirar os calçados dos pés; o profeta cumpriu a ordem, caminhando despido e descalço por três anos como sinal e advertência sobre o destino que recairá sobre o Egito e a Etiópia; o rei assírio conduzirá os prisioneiros egípcios e os cativos etíopes, jovens e velhos, descalços e envergonhados; os povos da costa marítima estremecerão de perplexidade constatando a impotência daqueles em quem haviam depositado sua confiança para livrá-los da Assíria, indagando como eles próprios conseguirão escapar.',
    exposition: 'Isaías 20 registra uma das mais drásticas ações proféticas simbólicas da literatura hebraica. A exposição física voluntária do profeta durante três anos desconstrói de forma visual a sedução da aliança com a dinastia cuchita-egípcia, demonstrando a futilidade trágica de buscar segurança em impérios que marcham em direção ao cativeiro.',
    life_application: 'Seja corajoso e coerente no testemunho de seus valores morais, mesmo quando isso exigir renúncias incômodas. Não confie em garantias puramente humanas nem troque a retidão por promessas vazias de proteção mundana.',
  },
  {
    book: 'Isaías',
    chapter: 21,
    section_order: 1,
    section_title: 'A Sentença do Deserto do Mar e o Silêncio de Duma: Caiu Babilônia e a Incerteza da Madrugada',
    verse_range: '1-17',
    biblical_text: 'Visão aterradora sobre o deserto do mar avançando como vendaval do deserto; o profeta é consumido por angústia e dores ao presenciar a traição e a destruição onde os medos e elamitas cercam a cidade; os banquetes festivos são interrompidos pela ordem urgente de ungir os escudos; o Senhor manda colocar uma sentinela que vigia com atenção máxima até avistar cavaleiros e declarar: \'Caiu, caiu Babilônia, e todas as imagens de escultura dos seus deuses foram despedaçadas no chão\'; acolhe o trigo debulhado da eira de Israel; o oráculo de Duma responde à pergunta angustiada sobre a noite: \'Vem a manhã, mas também a noite; se quereis perguntar, perguntai; voltai, vinde\'; o oráculo na Arábia ordena levar pão e água aos fugitivos cansados que escapam das espadas desembainhadas e dos arcos retesados, prevendo o fim da glória de Quedar dentro de um ano exato.',
    exposition: 'O capítulo 21 reúne três oráculos crepusculares marcados por tensão psicológica e rapidez dramática. A proclamação enfática da queda dos deuses babilônicos desmistifica o panteão pagão em favor do Deus soberano, enquanto a sentinela vigilante em Duma recorda a transitoriedade das eras históricas e a necessidade urgente de contínua atenção espiritual.',
    life_application: 'Mantenha uma postura de vigilância consciente em seus projetos e convicções morais, sem se deixar distrair por ilusões temporárias. Esteja pronto para estender a mão e prestar socorro àqueles que fogem de perseguições e adversidades da vida.',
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

console.log(`\n🎉 Seed de Isaías 16 a 21 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
