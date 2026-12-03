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
    chapter: 99,
    section_order: 1,
    section_title: 'A Santidade do Rei Entronizado: O Estrado dos Pés e os Intercessores Fiéis',
    verse_range: '1-9',
    biblical_text: 'O Senhor reina e os povos tremem; está entronizado sobre os querubins e a terra se comove; o Senhor é grande em Sião e exaltado acima de todas as nações; louvem Seu nome grandioso e temível, pois Ele é santo; o Rei ama a justiça e estabelece a equidade; convoca a exaltação do Senhor e adoração diante do estrado de Seus pés; recorda Moisés, Arão e Samuel que invocavam Seu nome e recebiam resposta na coluna de nuvem, sendo perdoados embora disciplinados por seus atos; conclui reiterando a santidade exclusiva do Senhor.',
    exposition: 'O Salmo 99 conclui os salmos de entronização destacando a transcendência moral de Javé com o tríplice estribilho "Ele é santo". O governo cósmico combina justiça objetiva e acolhimento intercessório, demonstrando que a proximidade com o Criador exige reverência profunda e pureza de vida.',
    life_application: 'Aproxime-se de Deus com respeito reverente e consciência de Sua santidade. Cultive uma vida de oração e intercessão sincera, sabendo que o Senhor atende aos que O invocam em verdade.'
  },
  {
    book: 'Salmos',
    chapter: 100,
    section_order: 1,
    section_title: 'O Convite Jubiloso de Toda a Terra: A Gratidão nos Átrios e a Bondade Eterna',
    verse_range: '1-5',
    biblical_text: 'Toda a terra é conclamada a celebrar ao Senhor com júbilo, servindo com alegria e comparecendo à Sua presença com cânticos; declara que o Senhor é Deus soberano, Aquele que nos fez e dEle somos, Seu povo e ovelhas do Seu pasto; ordena entrar por Suas portas com ações de graças e em Seus átrios com louvor, rendendo graças e bendizendo Seu santo nome; encerra proclamando a razão eterna desse culto: "Porque o Senhor é bom, a sua misericórdia dura para sempre, e a sua fidelidade estende-se de geração em geração".',
    exposition: 'O Salmo 100 é uma das liturgias de gratidão mais conhecidas do Saltério (o Jubilate Deo). O fundamento da adoração alegre não é um entusiasmo emocional passageiro, mas certezas teológicas basilares: a soberania criadora de Deus, o cuidado pastoral contínuo e a eternidade incondicional de Seu amor leal e fidelidade.',
    life_application: 'Inicie suas tarefas diárias com atitude ativa de gratidão e louvor a Deus. Reconheça que a sua vida depende do sustento do Bom Pastor, descansando na certeza de que a Sua bondade nunca se esgota.'
  },
  {
    book: 'Salmos',
    chapter: 101,
    section_order: 1,
    section_title: 'O Voto de Integridade do Líder: O Coração Sincero no Lar e o Repúdio à Maledicência',
    verse_range: '1-8',
    biblical_text: 'Davi canta sobre a misericórdia e a justiça, propondo conduzir-se com prudência no caminho reto e indagando quando o Senhor virá a ele; jura viver com integridade de coração dentro da sua própria casa, recusando colocar coisas vis diante dos olhos e odiando condutas perversas; rejeita o coração tortuoso e cala quem difama o próximo em segredo; não tolera a arrogância nem acolhe em sua corte pessoas fraudulentas, mas busca a amizade dos fiéis da terra e expurga a falsidade para preservar a cidade santa.',
    exposition: 'O Salmo 101 funciona como manual ético de liderança e vida pública de um soberano piedoso. A integridade bíblica começa no espaço privado do lar ("dentro da minha casa") e irradia-se para a gestão das relações sociais e profissionais, demonstrando que a autoridade legítima exige intolerância com a calúnia, a lisonja e o compadrio corrupto.',
    life_application: 'Pratique a coerência moral em primeiro lugar dentro do seu lar e nos seus hábitos particulares. Cerque-se de pessoas verdadeiras e recuse atalhos desonestos ou fofocas que minam a integridade dos seus ambientes.'
  },
  {
    book: 'Salmos',
    chapter: 102,
    section_order: 1,
    section_title: 'A Oração do Aflito Extenuado: O Pássaro Solitário no Telhado e a Eternidade Imutável de Deus',
    verse_range: '1-28',
    biblical_text: 'O aflito desabafa pedindo que Deus incline os ouvidos no dia da angústia; seus dias consomem-se como fumo, os ossos queimam e o coração seca como a relva, esquecendo-se de comer; compara-se ao pelicano no deserto, à coruja nas ruínas e ao pássaro solitário no telhado, vigiando em meio à zombaria adversária; contudo, ergue o olhar e declara que o Senhor permanece entronizado para sempre e terá compaixão de Sião; ao passo que a terra e os céus envelhecerão como roupa e serão mudados, Deus permanece o mesmo e Seus anos jamais terão fim.',
    exposition: 'O Salmo 102 une o lamento individual pungente da finitude à esperança messiânica e cósmica da restauração de Sião. A aplicação neotestamentária em Hebreus 1 atribui a proclamação da eternidade transcendente diretamente a Cristo, atestando que a esperança contra o definhamento e a mortalidade repousa na constância imutável do Redentor.',
    life_application: 'Quando sentir fraqueza, cansaço ou solidão profunda, não guarde a angústia para si. Despeje suas dores perante o Senhor e apoie a sua alma na certeza de que Deus permanece imutável e soberano acima de qualquer desgaste passageiro.'
  },
  {
    book: 'Salmos',
    chapter: 103,
    section_order: 1,
    section_title: 'A Bênção pelas Misericórdias: O Perdão das Culpas, a Águia Renovada e o Amor Paternal',
    verse_range: '1-22',
    biblical_text: 'Davi ordena à sua alma que bendiga ao Senhor e a todo o seu ser que exalte Seu santo nome sem esquecer de nenhum dos Seus benefícios; celebra Aquele que perdoa todas as iniquidades, cura enfermidades, redime a vida da cova, coroa de graça e renova a juventude como a da águia; exalta a revelação dos caminhos divinos a Moisés, caracterizando o Senhor como misericordioso, compassivo e tardio em irar-se; afasta as transgressões para tão longe quanto o oriente está do ocidente; compara a ternura de Deus ao pai que se compadece dos filhos, lembrando que somos pó; convoca anjos e todas as obras da criação a bendizerem ao Senhor.',
    exposition: 'O Salmo 103 é o hino clássico do amor compassivo de Javé no Saltério. A memória ativa atua como disciplina espiritual contra a ingratidão, enquanto a metáfora da paternidade acolhedora revela a sensibilidade de Deus para com a vulnerabilidade física e temporal dos seres humanos, suplantando a condenação por meio de um perdão absoluto e regenerador.',
    life_application: 'Cultive o hábito de recordar com frequência os livramentos, a saúde e as bondades que Deus tem concedido à sua vida. Descanse no perdão e no carinho do Pai celestial, estendendo essa mesma compaixão às pessoas que convivem com você.'
  },
  {
    book: 'Salmos',
    chapter: 104,
    section_order: 1,
    section_title: 'O Hino da Criação e da Providência: As Vestes de Luz, as Fontes nos Vales e o Alento Renovador',
    verse_range: '1-35',
    biblical_text: 'O poema exalta a grandiosidade de Deus, vestido de luz como de um manto e estendendo os céus como cortina; põe nas águas as vigas dos Seus aposentos e faz dos ventos Seus mensageiros e do fogo labareda; delimitou os mares para não cobrirem a terra; envia nascentes aos vales para saciar a sede dos animais selvagens; sobre as margens as aves cantam; faz brotar a relva para o gado e plantas para o sustento humano, incluindo o vinho que alegra o coração, o óleo que faz o rosto brilhar e o pão que fortalece; determinou a lua para as estações e o sol conhece o seu ocaso; tudo espera de Deus o sustento a seu tempo, pois quando Ele sopra, renova a face da terra.',
    exposition: 'O Salmo 104 é a mais magistral celebração lírica da teologia da criação e do equilíbrio ecológico da Escritura (espelhando a narrativa de Gênesis 1). O salmista contempla a biosfera não como engrenagem mecânica autônoma, mas como ecossistema harmonioso mantido vivo instante a instante pela generosidade e pelo sopro contínuo do Espírito do Criador.',
    life_application: 'Contemple com reverência e gratidão a beleza e a ordem do mundo ao seu redor. Reconheça a mão generosa de Deus no sustento da sua vida diária e viva com responsabilidade e cuidado em relação a tudo o que foi confiado às suas mãos.'
  },
  {
    book: 'Salmos',
    chapter: 105,
    section_order: 1,
    section_title: 'A Aliança Inquebrável da História: O Pão dos Céus, a Água da Rocha e a Promessa Cumprida',
    verse_range: '1-45',
    biblical_text: 'A congregação é conclamada a render graças, proclamar os feitos divinos e lembrar-se das maravilhas operadas pelo Senhor; exalta a aliança celebrada com Abraão, confirmada a Isaque e estabelecida a Jacó como pacto perpétuo; relata a proteção aos patriarcas peregrinos, a missão providencial de José enviado antes ao Egito até o cumprimento da Sua palavra, a multiplicação do povo, as pragas executadas por Moisés e Arão desarmando os deuses egípcios, a libertação sob nuvem e fogo, a concessão de maná e codornizes e a rocha fendida que brotou torrentes no deserto; Deus entregou as terras gentílicas para que guardassem Seus preceitos; Aleluia.',
    exposition: 'O Salmo 105 inicia o díptico histórico do fechamento do Livro IV, narrando a história redentora sob a perspectiva exclusiva da fidelidade incondicional de Deus às promessas da aliança. O objetivo central é encorajar o povo em dificuldades a confiar na fidelidade do Senhor, que governa até privações e impérios para cumprir a promessa pactual de provisão e herança.',
    life_application: 'Confie na fidelidade e no cumprimento dos planos de Deus para a sua vida, mesmo quando enfrentar estações difíceis de espera ou incerteza. Guarde no coração a memória dos livramentos do Senhor e obedeça aos Seus ensinamentos com alegria.'
  },
  {
    book: 'Salmos',
    chapter: 106,
    section_order: 1,
    section_title: 'A Confissão Comunitária e a Graça Perseverante: As Rebeldias no Deserto e a Doxologia do Livro IV',
    verse_range: '1-48',
    biblical_text: 'O salmo inicia com louvor à misericórdia eterna de Deus e passa à confissão sincera: "Pecamos com nossos pais, praticamos a iniquidade e agimos impiamente"; recapitula a rebeldia do povo no Mar Vermelho, a cobiça impulsiva por alimentos no deserto, a inveja contra Moisés e Arão, a fabricação do bezerro de ouro no Horebe trocando a glória por imagem de novilho, a rejeição da terra aprazível em Cades, a apostasia com Baal-Peor contida pelo zelo de Finéias, e as murmurações nas águas de Meribá; contudo, diante do cativeiro, Deus atentou para a sua angústia ouvindo o seu clamor e lembrou-se da Sua aliança; encerra pedindo restauração e selando o Livro IV com a solene doxologia: "Bendito seja o Senhor, Deus de Israel, de eternidade em eternidade! E diga todo o povo: Amém. Aleluia!".',
    exposition: 'O Salmo 106 é o complemento penitencial do Salmo 105, contrastando a contínua rebeldia humana com a graça paciente e perdoadora de Javé. A recapitulação honesta das falhas históricas não visa ao desespero, mas fundamenta o clamor por reconciliação, culminando na grande doxologia que conclui o Livro IV do Saltério com a certeza de que a misericórdia de Deus supera todas as quedas da história.',
    life_application: 'Reconheça suas falhas com humildade e não hesite em pedir o perdão e a graça restauradora de Deus. Descanse na paciência e no amor do Senhor, bendizendo o Seu nome com uma vida de gratidão constante.'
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

console.log(`\n🎉 Seed de Salmos 99 a 106 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
