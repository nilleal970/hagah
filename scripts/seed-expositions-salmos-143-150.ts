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
    book: 'Salmos',
    chapter: 143,
    section_order: 1,
    section_title: 'O Último Salmo Penitencial: A Súplica pela Graça Matutina e o Bom Espírito em Terra Plana',
    verse_range: '1-12',
    biblical_text: 'Davi implora que Deus escute sua oração e não entre em juízo com o Seu servo, pois à vista divina nenhum vivente é justo; o adversário esmaga sua vida na terra fazendo-o habitar nas trevas; com o coração desolado, rememora os dias antigos e estende as mãos sedento como terra seca; pede resposta célere: "Faze-me ouvir a tua misericórdia pela manhã, pois em ti confio; faze-me saber o caminho que devo seguir"; roga para que o Teu bom Espírito o guie por terra plana, tirando sua alma da angústia.',
    exposition: 'O Salmo 143 encerra a série dos sete salmos penitenciais tradicionais com o reconhecimento lúcido da falibilidade universal humana perante a santidade de Deus. A petição para ser conduzido pelo "bom Espírito" através de "terra plana" expressa a maturidade do crente que busca direção moral constante e refúgio na justiça graciosa do Senhor.',
    life_application: 'Comece seus dias consagrando os pensamentos à misericórdia de Deus em oração. Peça ao Senhor discernimento para tomar decisões corretas e deixe que o Seu Espírito o conduza por caminhos retos e seguros.'
  },
  {
    book: 'Salmos',
    chapter: 144,
    section_order: 1,
    section_title: 'O Treinamento para o Combate e a Prosperidade do Lar: O Povo Cujo Deus é o Senhor',
    verse_range: '1-15',
    biblical_text: 'Davi bendiz ao Senhor, seu rochedo, que adestra as suas mãos para a batalha e os seus dedos para a guerra; indaga comovido o que é o homem para que Deus dele tome conhecimento, sendo a vida como um sopro e sombra passageira; pede a intervenção celestial com relâmpagos para dispersar adversários fraudulentos; compõe um cântico novo celebrando a visão de uma sociedade restaurada: filhos vigorosos como plantas na juventude, filhas esculpidas como colunas de palácio, celeiros cheios de todo tipo de provisão e rebanhos aos milhares; conclui: "Feliz o povo cujo Deus é o Senhor".',
    exposition: 'O Salmo 144 conjuga gratidão pela capacitação para as batalhas reais da vida com uma comovente visão de bem-estar integral e harmonia cívica. A segurança de uma comunidade e a frutificação de seus lares não resultam de força política autônoma, mas do favor do Criador sobre um povo que O reconhece como soberano.',
    life_application: 'Reconheça a mão de Deus que o capacita com sabedoria e resiliência nas lutas diárias. Construa sua família e seus projetos sobre valores retos, desfrutando da estabilidade e paz que emanam do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 145,
    section_order: 1,
    section_title: 'O Cântico Acróstico da Grandeza Real: A Memória da Bondade e a Provisão a Toda Criatura',
    verse_range: '1-21',
    biblical_text: 'Último salmo com título davídico no Saltério, composto em estrutura alfabética acróstica exaltando o Rei e Deus eterno; proclama que uma geração louvará as obras divinas à outra; exalta o Senhor como misericordioso, compassivo, tardio em irar-se e de grande benignidade para com todos; Seu reino é eterno e Seu domínio subsiste por todas as gerações; o Senhor sustenta os que caem, levanta os abatidos e abre a mão saciando o desejo de todos os seres viventes; está perto de todos os que O invocam em verdade.',
    exposition: 'O Salmo 145 é o ápice do louvor pessoal de Davi, celebrando a realeza universal de Deus através de Sua generosidade diária para com toda a criação. A proximidade do Senhor para com quem clama em sinceridade desfaz o distanciamento filosófico dos ídolos, revelando um soberano acolhedor e provedor infalível.',
    life_application: 'Louve a grandeza e o caráter generoso de Deus todos os dias. Seja atento para acolher os mais fracos e estender a mão aos necessitados, refletindo na prática a bondade inesgotável do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 146,
    section_order: 1,
    section_title: 'O Louvor Exclusivo ao Deus de Jacó: A Futilidade dos Príncipes e o Amparo aos Vulneráveis',
    verse_range: '1-10',
    biblical_text: 'Abre com "Aleluia" conclamando a alma a louvar ao Senhor durante toda a existência; adverte severamente contra confiar em príncipes e filhos de homens nos quais não há salvação, cujos projetos perecem no mesmo dia em que voltam ao pó; proclama bem-aventurado aquele que tem o Deus de Jacó por seu auxílio; exalta o Criador do céu, da terra e do mar que mantém fidelidade para sempre, faz justiça aos oprimidos, dá pão aos famintos, liberta os encarcerados, abre os olhos aos cegos, sustenta o órfão e a viúva e transtorna o caminho dos ímpios; o Senhor reinará para sempre.',
    exposition: 'Inaugurando o conjunto dos cinco salmos finais do Grande Halel (Salmos 146 a 150), o Salmo 146 desmonta a idolatria política terrena perante a transitoriedade biológica dos governantes humanos. O Reino eterno de Javé caracteriza-se essencialmente pela restauração dos vulneráveis e oprimidos da história.',
    life_application: 'Não apoie a sua esperança fundamental em promessas humanas transitórias ou influências mundanas. Coloque a sua confiança em Deus, dedicando-se a promover a justiça, a solidariedade e o amparo aos que precisam.'
  },
  {
    book: 'Salmos',
    chapter: 147,
    section_order: 1,
    section_title: 'A Reconstrução de Sião e o Cuidado Cósmico: O Médico dos Corações e o Chamado das Estrelas pelo Nome',
    verse_range: '1-20',
    biblical_text: 'Celebra quão agradável é louvar a Deus, Aquele que edifica Jerusalém e congrega os dispersos de Israel; sara os quebrantados de coração e cura as suas feridas; conta o número das estrelas e chama a todas pelos seus próprios nomes; grande é o Senhor e Seu entendimento não tem limites; cobre os céus de nuvens, prepara chuva para a terra e alimenta os filhotes de corvo que clamam; não Se compraz na força do cavalo nem nas pernas do homem valente, mas nos que O temem e esperam na Sua benignidade; envia Sua palavra e derrete o gelo, revelando Suas leis a Israel como a nenhum outro povo.',
    exposition: 'O Salmo 147 articula de forma surpreendente a astronomia cósmica e a ternura pastoral da aliança: o mesmo Deus que nomeia individualmente bilhões de estrelas nas galáxias é o Médico compassivo que enfaixa pessoalmente as feridas do coração abatido. A verdadeira força humana aos olhos divinos não é a potência atlética ou militar, mas a confiança reverente na graça.',
    life_application: 'Confie no cuidado pessoal e minucioso de Deus para com a sua vida e suas dores íntimas. Saiba que Aquele que sustenta todo o cosmos conhece a sua história e tem poder para curar as suas feridas e renovar as suas forças.'
  },
  {
    book: 'Salmos',
    chapter: 148,
    section_order: 1,
    section_title: 'A Convocação Cósmica do Louvor: Dos Céus dos Céus às Profundezas dos Mares e Todos os Povos',
    verse_range: '1-14',
    biblical_text: 'Conclama ao louvor universal a partir das alturas celestes: anjos, exércitos astrais, sol, lua, estrelas brilhantes e os céus dos céus, criados pelo mandamento divino que estabeleceu leis irrevogáveis; conclama o louvor desde a terra: monstros marinhos, todos os abismos, fogo, saraiva, neve, vapores e o vento tempestuoso que cumpre a Sua palavra; montes, colinas, árvores frutíferas, cedros, animais selvagens, rebanhos, répteis e aves; reis da terra, príncipes, juízes, jovens, donzelas, velhos e crianças; louvem todos o nome do Senhor, o único exaltado.',
    exposition: 'O Salmo 148 é a grande sinfonia de toda a ordem criada, distribuída em dois coros harmônicos: o coro celestial e o coro terrestre. Do inanimado ao biológico, da criança aos magistrados, todo o universo converge para o louvor a Javé, pois todas as entidades partilham a condição de criaturas dependentes da mesma palavra de poder.',
    life_application: 'Reconheça o seu papel dentro do concerto da criação para honrar a Deus. Viva com propósito e alegria, integrando suas atividades, talentos e rotinas diárias na celebração da grandeza do Senhor.'
  },
  {
    book: 'Salmos',
    chapter: 149,
    section_order: 1,
    section_title: 'O Cântico Novo na Assembleia dos Santos: A Dança no Leito e a Espada de Dois Gumes',
    verse_range: '1-9',
    biblical_text: 'Convoca a assembleia dos fiéis a cantar um cântico novo, alegrando-se em seu Criador e exultando no seu Rei com adufes, harpas e danças; o Senhor Se compraz no Seu povo e coroa os humildes com salvação; os santos exultam de glória e cantam jubilantes em seus leitos; tenham nos seus lábios os altos louvores de Deus e nas mãos espada de dois gumes para executar o juízo escrito contra povos rebeldes e amarrar governantes opressores com grilhões de ferro: "Esta honra é reservada a todos os seus santos; Aleluia".',
    exposition: 'O Salmo 149 celebra a transição do sofrimento humilhado para a dignidade restaurada do povo de Deus. A união entre louvores nos lábios e a "espada de dois gumes" é reinterpretada teologicamente no cânon bíblico e no Novo Testamento (Hebreus 4 e Apocalipse 19) como a autoridade espiritual da Palavra revelada que desmonta fortalezas de engano e estabelece a justiça.',
    life_application: 'Celebre com alegria as vitórias e livramentos que Deus opera em sua vida. Empunhe as armas espirituais da oração, da integridade e da Palavra da Verdade para resistir ao desânimo e vencer os desafios morais do cotidiano.'
  },
  {
    book: 'Salmos',
    chapter: 150,
    section_order: 1,
    section_title: 'A Grande Doxologia do Saltério: Todos os Instrumentos no Santuário e Tudo o que Tem Fôlego',
    verse_range: '1-6',
    biblical_text: 'A apoteose final convoca ao louvor com treze repetições da exortação sagrada: louvai a Deus no Seu santuário e no firmamento do Seu poder; louvai-O pelos Seus atos poderosos e conforme a excelência da Sua grandeza; louvai-O ao som de trombetas, com saltério e com harpa; louvai-O com adufes e danças, com instrumentos de cordas e flautas; louvai-O com címbalos sonoros e címbalos ressonantes; conclui todo o Livro de Salmos com a monumental sentença: "Tudo o que tem fôlego louve ao Senhor; Aleluia!".',
    exposition: 'O Salmo 150 coroa os cinco livros do Saltério com uma apoteose litúrgica que rompe qualquer limitação geográfica ou litúrgica. Todos os instrumentos da orquestra hebraica (sopro, cordas e percussão) são integrados no santuário celestial e terreno, culminando na convocação de tudo o que respira na terra para tributar louvor perpétuo ao Criador.',
    life_application: 'Consagre toda a sua existência, respiração, talentos e fôlego de vida ao louvor sincero e à honra de Deus. Viva com gratidão constante, celebrando as maravilhas do Senhor em cada respiração concedida.'
  }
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
  WHERE book = 'Salmos' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Salmos'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Salmos' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Salmos 143 a 150 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
