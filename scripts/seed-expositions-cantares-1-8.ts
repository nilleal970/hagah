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
    book: 'Cantares',
    chapter: 1,
    section_order: 1,
    section_title: 'O Anseio pelo Afeto Verdadeiro: A Beleza Singela nas Vinhas e o Encontro junto às Tendas Pastorais',
    verse_range: '1-17',
    biblical_text: 'O poema introduz o anseio da noiva pela intimidade do amado, exaltando o seu afeto acima das iguarias e celebrações mundanas; reconhece a sua aparência marcada pelo sol por ter sido encarregada de cuidar das vinhas alheias sem poder zelar da sua própria; indaga ao amado onde ele apascenta o rebanho ao meio-dia para que ela não vagueie sem rumo pelas tendas de estranhos; o amado responde convidando-a a seguir as pegadas dos rebanhos, elogiando a sua graça e adornando-a com ornamentos preciosos; celebram o aroma do nardo e o frescor das ramagens onde descansam em comunhão.',
    exposition: 'Cantares 1 abre o poema nupcial estabelecendo a dignidade do amor romântico genuíno, imune à superficialidade dos palácios reais. A noiva campestre, marcada pela labuta sob o sol, encontra no olhar do amado o reconhecimento de sua formosura única, ensinando que a consideração mútua e a segurança relacional operam como alicerces da comunhão verdadeira.',
    life_application: 'Valorize a sinceridade, o afeto e a dedicação nas suas relações fundamentais. Cultive momentos de diálogo e presença verdadeira com a pessoa amada, construindo uma convivência alicerçada no respeito mútuo e na admiração sincera.',
  },
  {
    book: 'Cantares',
    chapter: 2,
    section_order: 1,
    section_title: 'A Rosa de Sarom e a Primavera que Desperta: O Estandarte do Amor e a Fuga das Raposinhas',
    verse_range: '1-17',
    biblical_text: 'A noiva compara-se à singela flor dos vales e o amado exalta-a como lírio entre os espinhos; ela recorda o repouso sob a sombra agradável de sua presença, sendo conduzida à sala do banquete onde o estandarte sobre ela é o amor; ouve-se a voz do amado saltando sobre os montes como corça veloz; ele anuncia o fim do inverno rigoroso, o cessar das chuvas e o florescimento das vinhas e figueiras com o canto da rola na terra; adverte com prudência para apanhar as pequenas raposas que devastam os vinhedos floridos; a noiva proclama o pacto de mútua pertença até que sopre o vento do dia e fujam as sombras.',
    exposition: 'O capítulo 2 é uma das mais ricas peças líricas sobre o despertar dos afetos e a vigilância no relacionamento. O célebre refrão do estandarte evidencia a proteção e a honra que o compromisso proporciona, enquanto o alerta sobre as pequenas raposas enfatiza a necessidade de corrigir precocemente detalhes, atritos e negligências que ameaçam minar a vitalidade do vínculo amoroso.',
    life_application: 'Esteja atento aos pequenos hábitos, mal-entendidos ou indiferenças cotidianas que possam prejudicar seus relacionamentos mais preciosos. Cuide ativamente do afeto do seu lar, celebrando as estações de renovação e crescimento mútuo com paciência.',
  },
  {
    book: 'Cantares',
    chapter: 3,
    section_order: 1,
    section_title: 'A Busca Noturna pela Cidade e o Cortejo Nupcial: O Encontro do Amado e o Carro de Salomão',
    verse_range: '1-11',
    biblical_text: 'Em seu leito à noite a jovem anseia pelo amado de sua alma e sai a procurá-lo pelas praças e ruas da cidade; indaga às sentinelas da guarda se viram aquele a quem seu coração estima; pouco depois de passar por elas, encontra-o e o abraça com firmeza, conduzindo-o ao ambiente seguro da casa de sua mãe; repete a solene conjuração às filhas de Jerusalém para não despertarem o amor antes do tempo propício; a cena transforma-se contemplando o cortejo real que sobe do deserto entre colunas de fumo perfumadas com mirra e incenso, cercado por guerreiros peritos armados para resguardar a paz do leito nupcial de Salomão.',
    exposition: 'Cantares 3 contrasta a angústia da ausência temporária com a determinação da busca afetuosa, coroada pelo reencontro que valoriza o compromisso público e familiar. A advertência sobre aguardar o tempo certo do amor reforça o valor da moderação e da maturidade emocional, culminando no fausto da procissão solene que sela a solenidade da união matrimonial.',
    life_application: 'Não precipite etapas nem force sentimentos antes da maturidade e do momento adequado. Construa seus relacionamentos e projetos com paciência e responsabilidade, honrando compromissos com firmeza e fidelidade.',
  },
  {
    book: 'Cantares',
    chapter: 4,
    section_order: 1,
    section_title: 'O Cântico da Beleza Imaculada: O Jardim Fechado, a Fonte Selada e o Vento Aromático',
    verse_range: '1-16',
    biblical_text: 'O esposo expressa sua admiração detalhada pela graça de sua amada, elogiando sua ternura, postura e formosura, declarando que nela não há defeito; convida-a a descer dos cumes dos montes para desfrutar da aliança segura; afirma que um só de seus olhares cativou seu coração; compara a esposa a um jardim fechado, manancial reservado e fonte selada, repleta de frutos excelentes, romãs, especiarias exóticas, nardo, açafrão, canela e incenso; a esposa convoca os ventos do norte e do sul a soprarem sobre o seu jardim para que os aromas se espalhem e o amado entre para desfrutar de seus frutos.',
    exposition: 'O capítulo 4 atinge o clímax da celebração da santidade e exclusividade conjugal. A metáfora do \'jardim fechado e manancial selado\' consagra o princípio bíblico da fidelidade e intimidade protegida, onde o afeto não é profanado pelo consumo público, mas cultivado como dádiva sagrada de recíproca entrega generosa.',
    life_application: 'Resguarde a privacidade, a integridade e o respeito dentro do seu casamento e da sua família. Trate as pessoas com quem convive com nobreza e consideração, fazendo do seu lar um ambiente seguro, acolhedor e marcado pela paz.',
  },
  {
    book: 'Cantares',
    chapter: 5,
    section_order: 1,
    section_title: 'A Hesitação Diante da Porta e a Descrição do Mais Distinto: O Louvor do Amado entre Dez Mil',
    verse_range: '1-16',
    biblical_text: 'O esposo entra no seu jardim acolhendo o banquete com os amigos; em cena noturna, a jovem relata que dormia, mas seu coração vigiava quando ouviu o chamado do amado à porta; hesitante por comodismo e receio de descalçar os pés, tarda em responder; quando finalmente abre, o amado já havia se retirado, deixando mirra aromática na tranca; ela sai em sua busca pela cidade, sendo ferida pelas sentinelas dos muros; apela às filhas de Jerusalém pedindo notícias; interrogada sobre o que o amado tem a mais que outros, passa a elogiá-lo com riqueza poética, exaltando sua firmeza, olhar sereno, integridade e dignidade régia, concluindo: \'Tal é o meu amado, e tal é o meu amigo\'.',
    exposition: 'Cantares 5 analisa com realismo a fragilidade das relações expostas à indolência, hesitação e comodismo egoísta. A superação da crise relacional nasce da recordação voluntária das qualidades morais e da nobreza de caráter do companheiro, redefinindo o vínculo não apenas como paixão efêmera, mas como amizade leal e duradoura (\'meu amado e meu amigo\').',
    life_application: 'Evite adiar atitudes de reconciliação, carinho e diálogo por mero comodismo ou orgulho. Lembre-se com frequência das virtudes e do valor daqueles que caminham ao seu lado, cultivando amizades verdadeiras que superam momentos de desentendimento.',
  },
  {
    book: 'Cantares',
    chapter: 6,
    section_order: 1,
    section_title: 'O Reencontro nas Vinhas e a Formosura sem Igual: A Única da Mãe e o Carro de Aminadabe',
    verse_range: '1-13',
    biblical_text: 'As companheiras indagam para onde foi o amado para ajudarem a procurá-lo; a noiva responde com tranquilidade que ele desceu ao seu jardim, junto aos canteiros de bálsamo, para apascentar e colher lírios, renovando o pacto: \'Eu sou do meu amado, e o meu amado é meu\'; o esposo retorna louvando a beleza singular de sua companheira, formosa como Tirza e aprazível como Jerusalém, formidável como um exército com bandeiras desfraldadas; afirma que entre rainhas e princesas ela é a única e predileta de quem a gerou, elogiada por todas as testemunhas; descreve o passeio pelos nogueirais para ver os brotos das videiras e o transporte alegre da alma como em carros nobres.',
    exposition: 'O capítulo 6 consolida a reconciliação e a restauração da confiança plena. A afirmação serena da pertença mútua dissipa qualquer insegurança exterior, enquanto o elogio da noiva como \'única\' desmantela a lógica da comparação e da poligamia imperial, ressaltando o valor insubstituível do amor monogâmico leal.',
    life_application: 'Fortaleça a cumplicidade e a segurança com as pessoas fundamentais da sua vida. Não permita que comparações externas diminuam a apreciação de quem está ao seu lado; reafirme o compromisso de lealdade e caminhe em harmonia.',
  },
  {
    book: 'Cantares',
    chapter: 7,
    section_order: 1,
    section_title: 'A Harmonia dos Passos e o Convite ao Campo: A Palmeira Altiva e os Frutos Reservados',
    verse_range: '1-13',
    biblical_text: 'O poema exalta a elegância dos passos da donzela nobre em suas sandálias, admirando a proporção de suas formas, a nobreza de sua postura e o encanto de seus traços, comparando sua estatura à palmeira e sua presença ao aroma das melhores frutas; o afeto flui com suavidade como vinho nobre que desliza nos lábios dos que dormem; a noiva declara convicta: \'Eu sou do meu amado, e o seu desejo é para mim\'; convida o amado a saírem juntos para o campo e pernoitarem nas aldeias, levantando-se cedo para verificar se as videiras já brotam e as romãs abrem flor, onde partilharão afeto cercados de frutos novos e antigos guardados com zelo.',
    exposition: 'Cantares 7 retrata a maturidade alegre da relação conjugal estabelecida. A iniciativa da noiva ao convidar o esposo para o refúgio da natureza expressa autonomia, equilíbrio e liberdade afetiva, celebrando a intimidade como um espaço de renovação contínua onde o passado e o presente se harmonizam em fidelidade.',
    life_application: 'Dedique tempo intencional para descansar e cultivar momentos especiais longe do ritmo acelerado das obrigações cotidianas. Planeje ocasiões de descanso e partilha com quem você ama, valorizando o presente e construindo memórias saudáveis.',
  },
  {
    book: 'Cantares',
    chapter: 8,
    section_order: 1,
    section_title: 'A Chama Inextinguível do Amor: A Força como a Morte, as Muitas Águas e a Paz de Sião',
    verse_range: '1-14',
    biblical_text: 'A jovem expressa o desejo de viver o afeto sem o constrangimento ou reprovação social; renova a conjuração para não forçar o despertar do amor antes do momento devido; o casal sobe do deserto apoiado um no outro; o poema pronuncia a máxima teológica central da obra: \'Põe-me como selo sobre o teu coração, como selo sobre o teu braço, porque o amor é forte como a morte, e o zelo duro como a sepultura; as suas brasas são brasas de fogo, labaredas do Senhor; as muitas águas não poderiam apagar este amor, nem os rios afogá-lo; se alguém desse todos os bens de sua casa pelo amor, seria de todo desprezado\'; recorda a formação moral da jovem como muralha firme e não porta frágil; conclui em paz nas vinhas chamando pelo amado veloz como corça sobre os montes aromáticos.',
    exposition: 'Cantares 8 coroa a obra com o manifesto definitivo sobre a essência do amor bíblico genuíno. Descrito como \'labareda do Senhor\' (*shalhevetyah*), o afeto verdadeiro transcende as forças mais implacáveis do cosmos (a morte) e resiste a qualquer tempestade torrencial, sendo simultaneamente impagável por fortunas materiais e preservado pela integridade de quem se guardou como muralha firme e encontrou plena paz.',
    life_application: 'Firme seus relacionamentos e convicções sobre o fundamento de um amor sólido, íntegro e verdadeiro. Compreenda que o afeto autêntico não pode ser comprado por bens materiais nem destruído por adversidades, servindo como refúgio de paz em meio aos desafios da vida.',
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
  WHERE (
    book = 'Cantares' OR 
    book = 'Cantares de Salomão' OR 
    book = 'Cantares de Salomao' OR 
    book = 'Cânticos' OR 
    book = 'Canticos'
  ) AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book IN ('Cantares', 'Cantares de Salomão', 'Cânticos')").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book IN ('Cantares', 'Cantares de Salomão', 'Cânticos') ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Cantares 1 a 8 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Cantares: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Cantares: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
