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
    chapter: 46,
    section_order: 1,
    section_title: 'O Peso dos Ídolos Tombados e o Deus que Carrega o Seu Povo: O Fardo Humano e o Cuidado desde o Ventre',
    verse_range: '1-13',
    biblical_text: 'Os deuses tutelares da Babilônia, Bel e Nebo, curvam-se e tombam; suas imagens são colocadas sobre animais de carga como fardo pesado que cansa as bestas fatigadas, incapazes de salvarem a carga e marchando eles próprios para o cativeiro; em contraste contundente, o Senhor dirige-se à casa de Jacó lembrando que Ele mesmo carregou o povo desde o ventre materno e promete continuar sustentando, carregando e livrando até a velhice e as cãs; desafia os ouvintes a compararem a majestade do Criador com quem gasta ouro da bolsa e contrata ourives para moldar uma divindade estática que precisa ser carregada nos ombros e não responde à aflição; conclama os rebeldes a lembrarem as coisas passadas, pois o Seu conselho subsistirá e a Sua justiça aproxima-se sem demora de Sião.',
    exposition: 'Isaías 46 expõe uma das mais profundas distinções teológicas da revelação profética: a diferença entre religiões centradas em divindades projetadas pelo homem (que se tornam fardos extenuantes a serem transportados) e a fé monoteísta viva, onde o próprio Criador toma a iniciativa graciosa de carregar e amparar o ser humano durante toda a sua existência terrena.',
    life_application: 'Não gaste suas energias sustentando ilusões, apegos ou preocupações que apenas sobrecarregam o seu coração. Confie no Deus verdadeiro, que conhece toda a sua história e tem o compromisso leal de cuidar da sua vida da juventude até a maturidade.',
  },
  {
    book: 'Isaías',
    chapter: 47,
    section_order: 1,
    section_title: 'A Destituição da Rainha Imperial e o Vazio das Feitiçarias: A Humilhação no Pó e o Resgate do Redentor',
    verse_range: '1-15',
    biblical_text: 'Convocação à virgem filha da Babilônia para descer e assentar-se no pó sem trono, pois não mais será chamada mimosa nem delicada; ordem para tomar a mó e moer farinha, despindo o manto luxuoso e atravessando rios com vergonha exposta perante o julgamento divino; o Senhor dos Exércitos é proclamado como Redentor e Santo de Israel; denuncia a arrogância imperial que dizia no coração ser senhora perpétua sem admitir a viuvez nem a perda de filhos, exercendo domínio cruel sobre os cativos sem compaixão dos idosos; adverte que a calamidade e a desolação repentina virão em um só dia sobre ela, e nem a multidão de seus encantamentos nem a consulta aos astrólogos e prognosticadores conseguirão livrá-la das chamas que a queimarão como palha sem deixar brasa para aquecer.',
    exposition: 'O capítulo 47 realiza a desmontagem poética e jurídica da húbris babilônica. A aparente invulnerabilidade da superpotência mundial é confrontada com a soberania ética do Deus de Sião: nem os recursos bélicos nem a vasta erudição mística e astrológica da corte mesopotâmica são capazes de conter o colapso decorrente da crueldade social e da autoexaltação blasfema.',
    life_application: 'Lembre-se de que nenhum status, poder ou conquista terrena torna alguém imune às exigências da justiça e da humildade. Trate o próximo com respeito e compaixão, rejeitando qualquer soberba que menospreze a fragilidade alheia.',
  },
  {
    book: 'Isaías',
    chapter: 48,
    section_order: 1,
    section_title: 'A Fornalha da Aflição e a Saída Triunfante do Cativeiro: O Testemunho da Graça e a Paz como um Rio',
    verse_range: '1-22',
    biblical_text: 'O Senhor confronta a casa de Jacó que jura pelo Seu nome e invoca a cidade santa, mas sem sinceridade de coração; recorda a obstinação ancestral cujo pescoço era tendão de ferro e a testa de bronze, razão pela qual Deus anunciou fatos com antecedência para que não atribuíssem as vitórias a imagens esculpidas; afirma que purificou o povo não como a prata, mas escolheu-o na fornalha da aflição, agindo por amor do Seu próprio nome para não permitir que Sua honra seja profanada perante os povos; reitera ser o Primeiro e o Último, cuja mão fundou a terra e estendeu os céus; conclama com júbilo: \'Saí da Babilônia, fugi dos caldeus; anunciai isto com voz de júbilo até os confins da terra\'; recorda que o Senhor fendeu a rocha no deserto fazendo brotar águas refrescantes para os Seus servos, mas conclui que para os obstinados e ímpios não há paz.',
    exposition: 'Isaías 48 encerra o ciclo de confrontação judicial contra a idolatria e a incredulidade pactual. O cativeiro e as aflições históricas são reinterpretados como crisol pedagógico de purificação moral, desembocando no solene mandado de libertação em que a saída do exílio é celebrada como um novo e triunfante Êxodo sustentado pela fidelidade graciosa de Deus.',
    life_application: 'Encare os momentos de adversidade como oportunidades para refinar o caráter, corrigir prioridades e amadurecer a paciência. Desvencilhe-se de hábitos prejudiciais e influências nocivas, buscando a verdadeira paz que brota de uma conduta sincera e obediente.',
  },
  {
    book: 'Isaías',
    chapter: 49,
    section_order: 1,
    section_title: 'O Segundo Cântico do Servo e a Luz das Nações: A Flecha Polida e a Sião Gravada nas Palmas Divinas',
    verse_range: '1-26',
    biblical_text: 'O Servo convoca as regiões costeiras e os povos longínquos a ouvirem; revela ter sido chamado e nomeado desde o ventre materno, com boca afiada como espada e guardado como flecha polida na aljava divina; perante o desânimo humano que supõe ter trabalhado em vão, o Servo afirma que seu direito e galardão repousam no Senhor; Deus declara ser tarefa pequena restaurar apenas as tribos remanescentes de Jacó, designando-o formalmente como Luz para as nações para que Sua salvação alcance as extremidades da terra; o Senhor promete acolhê-lO no tempo oportuno como aliança para o povo; perante a queixa angustiada de Sião de ter sido esquecida, Deus responde com ternura comovente: \'Acaso pode a mulher esquecer-se do filho que amamenta? Ainda que ela se esqueça, eu jamais me esquecerei de ti; eis que te tenho gravada nas palmas de minhas mãos\'; promete o retorno numeroso dos filhos exilados, que encherão as cidades reconstruídas.',
    exposition: 'Isaías 49 apresenta o Segundo Cântico do Servo ampliando exponencialmente o escopo da redenção cósmica: a missão salvífica ultrapassa fronteiras territoriais para abranger toda a comunidade gentílica. A comovente metáfora do afeto maternal divino supera qualquer fragilidade biológica, garantindo que Sião está perpetuamente gravada na presença acolhedora do Criador.',
    life_application: 'Não permita que momentos de aparente isolamento ou frustração façam você duvidar do cuidado de Deus. Compreenda que o propósito divino para sua vida tem alcance maior do que suas vistas alcançam e que você está permanentemente guardado na memória e no amor do Senhor.',
  },
  {
    book: 'Isaías',
    chapter: 50,
    section_order: 1,
    section_title: 'O Terceiro Cântico do Servo e a Resiliência do Discípulo: O Rosto como Pederneira e o Socorro na Escuridão',
    verse_range: '1-11',
    biblical_text: 'O Senhor indaga onde está a carta de divórcio da mãe deles ou a qual credor os vendeu, afirmando que foram entregues ao cativeiro por causa de suas próprias culpas e transgressões; desafia sobre a ausência de resposta quando chamou, lembrando que Seu braço não se encurtou para resgatar; o Servo toma a palavra relatando ter recebido a língua de instruídos para saber sustentar o cansado com palavras oportunas; o Senhor abre Seus ouvidos a cada manhã para ouvir como discípulo humilde; o Servo não recuou: entregou as costas aos que O feriam, as faces aos que Lhe arrancavam a barba e não escondeu o rosto das afrontas e cusparadas; afirma firme convicção: \'O Senhor Deus me ajuda; por isso não me sinto envergonhado e pus o meu rosto como uma pederneira, sabendo que não serei confundido\'; encerra conclamando quem anda em trevas sem claridade a confiar no nome do Senhor e apoiar-se no seu Deus, advertindo os que acendem fogueiras próprias que jazerão em tormento.',
    exposition: 'Isaías 50 traz o Terceiro Cântico do Servo concentrando-se na pedagogia da escuta madura e na resiliência inquebrável diante do sofrimento injusto. A determinação inabalável de apresentar a face como pederneira reflete a firmeza moral fundamentada na certeza absoluta da vindicação divina, oferecendo o verdadeiro paradigma para quem atravessa períodos de escuridão sem recorrer a subterfúgios humanos enganosos.',
    life_application: 'Desenvolva o hábito diário da escuta atenta e do aprendizado constante, usando suas palavras para erguer e confortar os que estão exaustos ao seu lado. Permaneça firme e sereno diante de críticas e injustiças, confiando plenamente que Deus é o seu defensor.',
  },
  {
    book: 'Isaías',
    chapter: 51,
    section_order: 1,
    section_title: 'A Memória da Rocha Ancestral e o Despertar de Sião: A Salvação Perpétua e o Fim do Cálice da Ira',
    verse_range: '1-23',
    biblical_text: 'Ordem aos que seguem a justiça e buscam ao Senhor para olharem para a rocha de onde foram cortados e para a cova de onde foram tirados: considerem Abraão e Sara, que eram apenas um quando foram chamados, mas multiplicados pela bênção divina; o Senhor consolará Sião, transformando seus desertos em Éden e suas terras secas em jardim do Senhor, onde haverá regozijo, ações de graças e voz de melodia; proclama que os céus se desfarão como fumaça e a terra envelhecerá como roupa gasta, mas a salvação e a justiça divinas permanecerão para todo o sempre; conclama o braço do Senhor a despertar como nos dias antigos que cortaram o monstro Raabe e secaram o mar profundo abrindo caminho aos remidos; convoca Sião adormecida e embriagada pelo cálice da ira divina a despertar, erguer-se e sacudir o pó, pois o Senhor retira de suas mãos a taça do atordoamento para entregá-la àqueles que a afligiram.',
    exposition: 'O capítulo 51 tece uma grandiosa liturgia de reanimação da esperança comunitária. A memória genealógica de Abraão e Sara demonstra a capacidade criativa de Deus de gerar abundância a partir do nada biológico, enquanto o tríplice clamor de despertar (ao braço divino e à própria Sião) marca o fim definitivo do período punitivo do exílio e a restauração gloriosa da dignidade do povo redimido.',
    life_application: 'Lembre-se da fidelidade com que Deus guiou seus antepassados e cuidou dos seus primeiros passos nos momentos de incerteza. Levante-se com ânimo novo e sacuda o desânimo, sabendo que as dificuldades presentes não têm a última palavra sobre o seu futuro.',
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

console.log(`\n🎉 Seed de Isaías 46 a 51 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
