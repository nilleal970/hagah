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
    chapter: 135,
    section_order: 1,
    section_title: 'O Hino da Soberania Cósmica: O Deus de Sião e a Futilidade dos Ídolos',
    verse_range: '1-21',
    biblical_text: 'Conclama os servos do Senhor nos Seus átrios a louvarem a Deus por Sua bondade; celebra a escolha de Jacó para tesouro particular; exalta o Criador que faz tudo o que Lhe agrada nos céus, na terra, nos mares e nos abismos; envia relâmpagos com chuva e tira o vento dos Seus depósitos; feriu os primogênitos do Egito e derrubou reis poderosos como Seom e Ogue, dando a terra em herança a Israel; contrasta o Deus vivo com os ídolos inertes das nações; conclama a casa de Israel, a casa de Arão e a casa de Levi a bendizerem ao Senhor desde Sião.',
    exposition: 'O Salmo 135 é uma antologia litúrgica que celebra a supremacia indiscutível de Javé sobre o panteão pagão. O contraste entre o Deus que comanda os ventos e os ídolos incapazes de respirar fundamenta a identidade pactual da comunidade, que é chamada a viver com fidelidade exclusiva ao Senhor.',
    life_application: 'Reconheça a soberania de Deus sobre a criação e a história. Afaste do seu coração apegos vazios a ilusões deste mundo e louve ao Senhor com gratidão sincera pela Sua provisão e fidelidade constante.'
  },
  {
    book: 'Salmos',
    chapter: 136,
    section_order: 1,
    section_title: 'A Grande Ladainha da Graça: O Refrão Eterno da Sua Benignidade',
    verse_range: '1-26',
    biblical_text: 'Liturgia responsiva que convoca a render graças ao Senhor, o Deus dos deuses e Senhor dos senhores, reiterando em cada um dos vinte e seis versículos o refrão: "Porque a sua benignidade dura para sempre"; celebra as grandes maravilhas da criação, a sabedoria que estendeu a terra sobre as águas e os luminares no céu; rememora a libertação com mão forte do Egito, o Mar Vermelho dividido em duas partes, a derrota de reis poderosos no deserto e a concessão da herança; exalta Aquele que lembrou do povo em seu abatimento e dá sustento a toda criatura.',
    exposition: 'Conhecido na tradição judaica como o "Grande Hallel", o Salmo 136 estrutura toda a história cósmica e da redenção sobre um único eixo teológico: o amor leal e imutável (hésed) de Javé. A repetição contínua do refrão inculca na memória comunitária que cada ato de poder divino é motivado e sustentado por Sua misericórdia inesgotável.',
    life_application: 'Faça da gratidão um hábito constante na sua caminhada. Olhe para trás e reconheça a fidelidade de Deus em cada livramento e sustento concedido, descansando na certeza de que o amor do Senhor por você dura para sempre.'
  },
  {
    book: 'Salmos',
    chapter: 137,
    section_order: 1,
    section_title: 'O Choro Junto aos Rios da Babilônia: As Harpas nos Salgueiros e a Memória Inegociável de Sião',
    verse_range: '1-9',
    biblical_text: 'Os exilados assentam-se e choram junto aos rios da Babilônia ao lembrarem-se de Sião; penduram suas harpas nos salgueiros recusando entoar cânticos sagrados para divertir os opressores; o salmista profere juramento de lealdade: "Se eu me esquecer de ti, ó Jerusalém, esqueça-se a minha destra da sua destreza; apegue-se-me a língua ao paladar se não me lembrar de ti, se não preferir Jerusalém à minha maior alegria"; clama para que Deus se lembre da traição de Edom no dia da ruína e pronuncia retribuição sobre a Babilônia devastadora.',
    exposition: 'O Salmo 137 é uma elegia da dor do exílio babilônico. A recusa em mercantilizar o louvor cúltico para entretenimento dos captores demonstra integridade espiritual inegociável, enquanto a imprecação final canaliza o trauma e a dor da violência sofrida para as mãos do Deus Justo, recusando a vingança privada com as próprias mãos.',
    life_application: 'Não negocie seus valores espirituais nem banalize a sua fé em troca de aprovação social. Guarde o coração firme nas promessas de Deus e confie que a justiça do Senhor amparará a sua causa nas horas mais difíceis.'
  },
  {
    book: 'Salmos',
    chapter: 138,
    section_order: 1,
    section_title: 'O Louvor perante os Poderosos: A Palavra Exaltada e a Perfeição do Propósito Divino',
    verse_range: '1-8',
    biblical_text: 'Davi rende graças de todo o coração e canta louvores perante governantes terrenos, inclinando-se para o santo templo; celebra a verdade e a misericórdia divinas: "Pois magnificaste a tua palavra acima de todo o teu nome"; no dia em que clamou, foi atendido com fortalecimento interior na alma; profetiza que todos os reis da terra entoarão os caminhos do Senhor ao ouvirem Suas palavras; afirma que o Senhor é excelso mas atenta para o humilde, conhecendo o soberbo de longe; conclui com a declaração de certeza: "O Senhor aperfeiçoará o que me concerne; a tua misericórdia, Senhor, dura para sempre".',
    exposition: 'O Salmo 138 abre o bloco dos oito últimos salmos atribuídos a Davi no Saltério. A exaltação da Palavra e o fortalecimento interior da alma revelam que a coragem diante dos poderes mundanos nasce da confiança na providência pessoal de Deus, que se compromete ativamente a completar o Seu plano na vida do crente.',
    life_application: 'Viva com a serenidade de quem sabe que a sua história está sob o cuidado soberano de Deus. Creia que o Senhor completará a boa obra que começou na sua vida, fortalecendo as suas forças a cada novo dia.'
  },
  {
    book: 'Salmos',
    chapter: 139,
    section_order: 1,
    section_title: 'A Onisciência e a Onipresença: O Conhecimento Íntimo, o Tear no Ventre e o Caminho Eterno',
    verse_range: '1-24',
    biblical_text: 'Davi declara que Deus o sonda e o conhece perfeitamente: conhece o assentar, o levantar e discerne pensamentos de longe; antes que a palavra esteja na língua, o Senhor já a conhece inteiramente; indaga para onde fugirá do Seu Espírito: se subir aos céus ou descer ao mais profundo abismo, Deus ali está; se tomar as asas da alvorada e habitar nos confins dos mares, Sua destra o guiará; exalta o Criador que teceu seus órgãos no ventre materno de forma assombrosa e maravilhosa; encerra com a célebre oração: "Sonda-me, ó Deus, e conhece o meu coração; prova-me, e conhece as minhas inquietações; e vê se há em mim algum caminho mau, e guia-me pelo caminho eterno".',
    exposition: 'O Salmo 139 é a obra-prima bíblica sobre os atributos divinos da onisciência, onipresença e soberania criadora. A vigilância de Deus não gera medo paralisante, mas consolo profundo e segurança existencial: o ser humano é fruto de um desígnio deliberado de amor e é convidado ao autoexame diário sob a luz acolhedora do Criador.',
    life_application: 'Viva com transparência e sinceridade diante de Deus, sabendo que Ele conhece todas as suas necessidades e pensamentos. Peça diariamente para que o Senhor examine o seu coração, corrigindo suas falhas e direcionando seus passos para o caminho eterno.'
  },
  {
    book: 'Salmos',
    chapter: 140,
    section_order: 1,
    section_title: 'A Proteção contra a Violência e a Calúnia: A Cabeça Resguardada no Dia da Batalha',
    verse_range: '1-13',
    biblical_text: 'Davi clama por livramento do homem mau e violento que maquina guerras no coração o dia todo; afiam a língua como serpente com veneno de áspide nos lábios; suplica para ser preservado das mãos dos ímpios que armam laços ocultos e tropeços junto ao caminho; declara ao Senhor: "Tu és o meu Deus; ouve a voz das minhas súplicas; ó Deus, a força da minha salvação, tu cobriste a minha cabeça no dia da batalha"; confia que o Senhor sustentará o direito do desvalido e a causa do necessitado, fazendo os retos habitarem em Sua presença.',
    exposition: 'O Salmo 140 diagnostica a periculosidade da intriga política e das redes armadas por indivíduos desprovidos de escrúpulos. A figura do capacete divino que resguarda a cabeça do guerreiro no calor do combate ilustra a blindagem protetora que Deus concede àqueles cuja causa repousa na integridade e na justiça pactual.',
    life_application: 'Não se deixe intimidar por atitudes hostis ou comentários maliciosos que tentem sabotar o seu trabalho e a sua paz. Confie na proteção de Deus, que cobre a sua cabeça e defende a causa dos que andam com honestidade.'
  },
  {
    book: 'Salmos',
    chapter: 141,
    section_order: 1,
    section_title: 'A Oração como Incenso e o Freio na Boca: A Guarda nos Lábios e a Recusa aos Manjares da Maldade',
    verse_range: '1-10',
    biblical_text: 'Davi roga pressa a Deus em seu socorro; pede que a sua oração suba como incenso perante o Senhor e o erguer de suas mãos seja como o sacrifício da tarde; faz uma petição de autodisciplina moral: "Põe, Senhor, uma guarda à minha boca; vigia a porta dos meus lábios; não inclines o meu coração para o mal, para praticar ações ímpias"; prefere a repreensão justa do homem reto (que é óleo sobre a cabeça) a comer manjares com os perversos; mantém os olhos fitos no Senhor, seu refúgio, para não cair nas armadilhas armadas pelos malfeitores.',
    exposition: 'O Salmo 141 aborda a disciplina espiritual da autovigilância ética e verbal. Mais do que temer a violência externa dos adversários, Davi teme ser seduzido pelo estilo de vida corrupto dos opressores; a preferência pela repreensão leal do amigo sábio desmascara a armadilha do mundanismo fácil e resguarda o coração no temor a Deus.',
    life_application: 'Peça sabedoria a Deus para vigiar suas palavras e conter reações precipitadas. Acolha com humildade orientações e repreensões construtivas, recusando qualquer envolvimento com práticas desonestas ou vantagens fáceis que comprometam seu caráter.'
  },
  {
    book: 'Salmos',
    chapter: 142,
    section_order: 1,
    section_title: 'O Clamor Solitário na Caverna: A Alma Tirada da Prisão para Celebrar a Graça',
    verse_range: '1-7',
    biblical_text: 'Oração de Davi quando estava escondido na caverna, clamando em alta voz e derramando perante Deus a sua queixa e angústia; quando o seu espírito desfalecia dentro dele, Deus conhecia a sua vereda; olha à sua direita e constata que ninguém o reconhece, sem refúgio terrenal e sem ninguém que cuide de sua alma; clama ao Senhor declarando: "Tu és o meu refúgio e a minha porção na terra dos viventes"; pede que sua alma seja tirada daquela prisão existencial para louvar o nome divino, rodeado pelos justos quando Deus o cumular de bens.',
    exposition: 'O Salmo 142 expressa o isolamento extremo da alma sem qualquer esteio humano visível. A caverna de Adulão ou En-Gedi torna-se a escola da dependência radical: a desolação social do fugitivo é superada pela descoberta de que Javé é a herança e o refúgio suficiente que transforma o confinamento em testemunho comunitário de libertação.',
    life_application: 'Quando você se sentir isolado, incompreendido ou sem apoio humano, derrame sua queixa sinceramente diante de Deus. Lembre-se de que o Senhor conhece detalhadamente o seu caminho e tem poder para tirá-lo de qualquer confinamento, renovando a sua esperança.'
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

console.log(`\n🎉 Seed de Salmos 135 a 142 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
