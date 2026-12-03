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
    chapter: 40,
    section_order: 1,
    section_title: 'O Anúncio do Consolo e a Majestade Criadora: A Palavra Inabalável e o Vigor Renovado',
    verse_range: '1-31',
    biblical_text: 'Proclamação do tempo de restauração e encerramento do período de aflição da comunidade; conclama a preparação de uma vereda plana no ermo para a revelação da glória do Criador perante toda a humanidade; ressalta o contraste entre a transitoriedade biológica humana comparada à erva e o vigor imutável da instrução divina que permanece para sempre; o Senhor aproxima-se com autoridade soberana e ao mesmo tempo com o zelo afetuoso de um pastor que carrega os cordeiros no colo; exalta a grandeza incomensurável do Deus que mediu as águas na concha da mão e espalhou os céus, perante quem as potências globais parecem gotas em um balde; assegura que o Deus eterno não se cansa e concede forças inesgotáveis àqueles que nEle depositam sua expectativa, permitindo-lhes subir com asas como águias.',
    exposition: 'Isaías 40 marca a virada estrutural do livro, inaugurando a mensagem de libertação do cativeiro. A teologia da criação é mobilizada contra o abatimento do exílio: a fragilidade humana e a insignificância dos impérios opressores dissolvem-se perante o Deus transcendente que governa o cosmos e sustenta ativamente os fiéis exaustos com energia renovada.',
    life_application: 'Não meça o cuidado de Deus pelas suas limitações ou pelas crises temporárias da vida. Descanse na promessa perene do Senhor, aguardando com paciência a renovação das suas forças para perseverar e superar as dificuldades.',
  },
  {
    book: 'Isaías',
    chapter: 41,
    section_order: 1,
    section_title: 'O Tribunal das Ilhas e o Amparo ao Servo: O Despertar do Conquistador e a Vacuidade dos Ídolos',
    verse_range: '1-29',
    biblical_text: 'O Criador convoca as nações e regiões costeiras para um debate judicial sereno sobre quem mobilizou o líder militar do oriente para triunfar sobre governantes; enquanto os povos pagãos tremem e tentam firmar seus ídolos com soldas e pregos para não balançarem, o Senhor acolhe a comunidade de Israel como serva amada e descendente de Abraão, garantindo segurá-la pela mão direita com a palavra de que não deve temer; promete transformar montes em pó e saciar a sede dos aflitos abrindo rios nas colinas áridas e plantando árvores nobres no ermo; desafia as divindades pagãs a apresentarem suas provas, anunciarem o futuro ou declararem as origens das eras para provarem sua realidade, concluindo que todas elas são vento e completa ilusão.',
    exposition: 'O capítulo 41 articula o monoteísmo estrito na arena forense da história. A impotência ridícula dos simulacros artesanais construídos por mãos humanas é confrontada com o Senhor vivo da providência, que move governantes internacionais e ao mesmo tempo preserva o Seu povo eleito com proteção paternal contínua.',
    life_application: 'Mantenha a tranquilidade interior diante de instabilidades sociais ou incertezas materiais. Firme sua segurança em Deus, sabendo que Ele sustenta a sua trajetória com amor leal e cuida de cada detalhe do seu sustento.',
  },
  {
    book: 'Isaías',
    chapter: 42,
    section_order: 1,
    section_title: 'O Primeiro Cântico do Servo e a Luz dos Povos: A Não Violência Redentora e a Cura da Surdez Espiritual',
    verse_range: '1-25',
    biblical_text: 'Apresentação solene do Servo escolhido pelo Criador, sobre quem repousa o Espírito divino para levar discernimento e justiça às nações; Seu método é manso: não grita nas praças nem apaga a mecha que fumega nem quebra o caniço rachado, mas instaura o direito com persistência serena até alcançar os confins do mundo; o Senhor comissiona-o como aliança do povo e luz para os gentios, abrindo olhos cegos e libertando prisioneiros dos cárceres escuros; entoa-se um cântico novo pelos quatro cantos da terra enquanto o Criador avança como guerreiro para proteger Seu propósito; confronta a surdez e a desatenção da comunidade histórica de Israel, que embora testemunhasse muitos prodígios, não aplicou o coração aos ensinamentos da aliança.',
    exposition: 'Isaías 42 introduz a primeira das célebres composições do \'Servo do Senhor\' (Ebed Yahweh). A teologia da missão é redefinida pela mansidão restauradora em contraste com os métodos predatórios dos impérios babilônico e persa, revelando que a redenção integral dos povos opera mediante compaixão curadora e restauração dos mais desamparados.',
    life_application: 'Pratique a brandura, o cuidado e a justiça nas suas relações pessoais e profissionais, sem impor suas opiniões pela força ou desdém. Tenha compaixão com as fraquezas alheias, atuando como alguém que acolhe e apoia os que precisam se reerguer.',
  },
  {
    book: 'Isaías',
    chapter: 43,
    section_order: 1,
    section_title: 'A Redenção pelas Águas e pelo Fogo: O Resgate do Povo Eleito e a Obra Nova no Deserto',
    verse_range: '1-28',
    biblical_text: 'Declaração de amor e proteção do Criador que resgatou Jacó chamando-o pelo próprio nome; garante que ao atravessar águas profundas os rios não submergirão e ao passar pelo meio do fogo as chamas não queimarão, pois Ele é o Salvador que deu nações ricas como resgate em troca de Sua comunidade preciosa; reúne os filhos dispersos desde os confins da terra; convoca a corte de testemunhas onde o Senhor afirma ser o único Deus antes de quem nenhum se formou nem haverá depois; conclama o povo a não recordar com obsessão apenas os fatos antigos do Êxodo, pois uma intervenção inédita desponta abrindo estradas transitáveis no deserto e canais de água pura no ermo; repreende o cansaço religioso e a negligência no culto, afirmando que perdoa as faltas por amor de Si mesmo.',
    exposition: 'O capítulo 43 aprofunda a ontologia do amor pactual incondicional. A certeza da redenção baseia-se na singularidade salvífica do Deus único e na novidade radical da Sua graça: a libertação do exílio não é mera repetição nostálgica do passado, mas uma nova criação que supera os antigos marcos do deserto para inaugurar um recomeço restaurador.',
    life_application: 'Não viva aprisionado a mágoas, erros ou lembranças difíceis do passado. Abra seu coração para as novas oportunidades que Deus está construindo no presente, caminhando com a certeza da proteção dEle nas horas de prova.',
  },
  {
    book: 'Isaías',
    chapter: 44,
    section_order: 1,
    section_title: 'A Efusão do Espírito e a Sátira da Idolatria: A Madeira Aquecida e o Chamado de Ciro',
    verse_range: '1-28',
    biblical_text: 'Promessa de derramamento de água sobre o solo sedento e efusão do Espírito celestial sobre os descendentes, florescendo como salgueiros junto às correntes de águas; o Senhor reafirma ser o Primeiro e o Último, fora de quem não há divindade protetora; desenvolve extensa e contundente análise sobre o carpinteiro que planta árvores, corta madeiras, queima uma parte para se aquecer e assar seu pão, e da sobra restante esculpe uma figura estática diante da qual se prostra pedindo salvação, sem perceber que se alimenta de cinzas e tem uma mentira na mão direita; convoca Jacó a lembrar-se de que seus pecados foram dissipados como a névoa matutina; encerra o oráculo designando o governante Ciro como pastor encarregado de reconstruir Jerusalém e os alicerces do templo.',
    exposition: 'Isaías 44 apresenta uma das mais brilhantes e cáusticas desconstruções literárias da idolatria na história das religiões. Ao evidenciar o absurdo lógico do artesão que adora o mesmo material orgânico que usou para lenha doméstica, o texto ressalta o contraste monumental entre os ídolos inertes e o Senhor do cosmos, que antecipa por nome o libertador persa que autorizará a reconstrução de Sião.',
    life_application: 'Avalie com sinceridade as prioridades do seu coração e livre-se de qualquer apego cego a coisas materiais fabricadas pelo ser humano. Dedique sua lealdade ao Deus vivo, valorizando o perdão gracioso e o propósito edificante que Ele oferece para sua história.',
  },
  {
    book: 'Isaías',
    chapter: 45,
    section_order: 1,
    section_title: 'A Unção do Conquistador Persa e o Criador do Cosmos: Portas Abertas e o Convite Universal de Salvação',
    verse_range: '1-25',
    biblical_text: 'Palavra do Senhor a Ciro, cujo braço direito foi sustentado para subjugar nações, quebrar ferrolhos de bronze e abrir portas duplas para revelar tesouros escondidos em segredo, para que reconheça a soberania do Deus de Israel; recorda que o Senhor o capacitou sem que ele previamente O conhecesse; afirma a autoria cósmica do Deus que forma a luz, cria a escuridão, produz a harmonia e opera todas as coisas; adverte o barro a não contender com o oleiro nem a vasilha questionar as mãos de quem a moldou; convoca as nações pagãs a refletirem sobre a ausência de socorro nos ídolos esculpidos; encerra com um conclamação solene e irrestrita: \'Olhai para mim e sereis salvos, vós, todos os confins da terra; porque eu sou Deus, e não há outro; diante de mim se dobrará todo joelho e jurará toda língua\'.',
    exposition: 'O capítulo 45 atinge o ponto mais elevado da teologia da soberania providencial universal. Ao investir um governante estrangeiro como instrumento político ungido para a libertação dos cativos, a Escritura subverte o nacionalismo estreito e culmina no grande convite salvífico cósmico, onde a graça monoteísta transcende fronteiras étnicas e alcança toda a humanidade.',
    life_application: 'Reconheça a soberania de Deus para agir nos cenários e circunstâncias mais inesperados do cotidiano. Mantenha seu coração humilde perante os planos do Senhor, buscando a salvação e a orientação que emanam unicamente dEle para todos os povos.',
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

console.log(`\n🎉 Seed de Isaías 40 a 45 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
