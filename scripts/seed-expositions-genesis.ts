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

// 1. Criar tabela book_expositions se não existir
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

console.log('✅ Tabela book_expositions verificada/criada com sucesso.');

// 2. Dados expositivos detalhados de Gênesis 1 a 3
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

const expositions: SectionSeed[] = [
  // --- GÊNESIS 1 ---
  {
    book: 'Gênesis',
    chapter: 1,
    section_order: 1,
    section_title: 'No Princípio: A Terra Sem Forma e o Espírito de Deus',
    verse_range: '1-2',
    biblical_text: 'No princípio, criou Deus os céus e a terra. A terra, porém, estava sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava por sobre as águas.',
    exposition: 'As primeiras palavras das Escrituras estabelecem o alicerce absoluto de toda a cosmovisão bíblica: o universo não é fruto de um acaso cego nem de forças impessoais, mas da vontade soberana de um Criador eterno e pessoal. A expressão hebraica "tohu va-bohu" (sem forma e vazia) retrata um estado primordial de desolação e potencialidade não lapidada. Em meio à escuridão e ao abismo, o Espírito de Deus (Ruach Elohim) já estava presente, movendo-se e pairando ativamente com cuidado amoroso sobre a matéria criada, preparando o cenário para o nascimento da ordem e da harmonia.',
    life_application: 'Mesmo quando sua vida parecer desordenada, escura ou sem direção definida, lembre-se de que o Espírito de Deus paira sobre as suas fraquezas. Onde o olhar humano enxerga apenas vazio e caos, Deus já está pronto para iniciar uma grandiosa obra de restauração e beleza.'
  },
  {
    book: 'Gênesis',
    chapter: 1,
    section_order: 2,
    section_title: 'Os Dias da Criação: A Palavra que Traz Ordem e Beleza',
    verse_range: '3-25',
    biblical_text: 'E disse Deus: Haja luz; e houve luz. E viu Deus que a luz era boa; e fez separação entre a luz e as trevas... E fez Deus os dois grandes luminares... e os animais da terra segundo a sua espécie... E viu Deus que isso era bom.',
    exposition: 'Ao longo dos dias criativos, o método divino se revela através do poder inabalável da Palavra falada: "E disse Deus... e assim se fez". Deus não precisa de instrumentos externos ou de esforço laborioso; a Sua Palavra carrega autoridade executiva imediata, separando a luz das trevas, congregando as águas, vestindo a terra de vegetação luxuriante e povoando os céus e os oceanos com abundância de vida. A constante afirmação divina — "e viu Deus que era bom" (Tov) — ressalta a bondade intrínseca, o propósito e a santidade de tudo o que brota das mãos do Criador.',
    life_application: 'A Palavra de Deus tem poder criador e ordenador também hoje. Quando você acolhe a verdade das Escrituras em sua mente e em seu coração, ela dissipa a confusão moral, afasta a escuridão do desespero e traz discernimento prático para guiar suas escolhas diárias com propósito.'
  },
  {
    book: 'Gênesis',
    chapter: 1,
    section_order: 3,
    section_title: 'A Criação do Ser Humano: Imagem, Semelhança e Propósito',
    verse_range: '26-31',
    biblical_text: 'Também disse Deus: Façamos o homem à nossa imagem, conforme a nossa semelhança; tenha ele domínio sobre os peixes do mar, sobre as aves dos céus... Criou Deus, pois, o homem à sua imagem, à imagem de Deus o criou; homem e mulher os criou... E viu Deus tudo quanto fizera, e eis que era muito bom.',
    exposition: 'A narrativa atinge o seu ápice solene na criação da humanidade. Diferente de todas as outras criaturas feitas "segundo a sua espécie", o ser humano é moldado segundo a "imagem e semelhança" (Imago Dei) do próprio Deus. Essa dignidade sublime confere a cada indivíduo valor intrínseco sagrado, capacidade relacional íntima com o Senhor e a nobre vocação de administrar com fidelidade a criação. A bênção divina sobre o homem e a mulher coroa o relato com o veredito celestial supremo: tudo agora era "muito bom".',
    life_application: 'Sua dignidade e identidade fundamental não derivam de status social, posses financeiras ou aprovação humana, mas do fato de ter sido criado à imagem do Deus altíssimo. Viva com a nobreza e a responsabilidade de quem foi comissionado para refletir a bondade, a justiça e o amor do Pai neste mundo.'
  },

  // --- GÊNESIS 2 ---
  {
    book: 'Gênesis',
    chapter: 2,
    section_order: 1,
    section_title: 'O Sétimo Dia: O Significado Sagrado do Descanso',
    verse_range: '1-3',
    biblical_text: 'Assim, pois, foram acabados os céus e a terra e todo o seu exército. E, havendo Deus terminado no dia sétimo a sua obra, descansou nesse dia de toda a sua obra que tinha feito. E abençoou Deus o dia sétimo e o santificou.',
    exposition: 'O Criador do universo não repousou por fadiga ou exaustão física, pois Ele é onipotente e incansável. O Seu descanso (Shabbat) representa a celebração da obra perfeitamente completada e o estabelecimento de um ritmo sagrado para a existência. Ao santificar e abençoar o sétimo dia, Deus ensina que a vida humana não é definida unicamente pela produtividade incessante ou pelo trabalho desmedido, mas também pela comunhão graciosa, contemplação grata e deleite na presença do Senhor.',
    life_application: 'Em uma sociedade marcada pelo esgotamento crônico e pela tirania da urgência, o descanso sabático é um ato de fé e submissão. Aprenda a desacelerar e a reservar momentos de pausa santa para renovar as forças físicas e realinhar as afeições do coração com Deus.'
  },
  {
    book: 'Gênesis',
    chapter: 2,
    section_order: 2,
    section_title: 'O Jardim do Éden: Vocação, Cuidado e Limites Saudáveis',
    verse_range: '4-17',
    biblical_text: 'Tomou, pois, o Senhor Deus ao homem e o colocou no jardim do Éden para o cultivar e o guardar. E o Senhor Deus lhe deu esta ordem: De toda árvore do jardim comerás livremente, mas da árvore do conhecimento do bem e do mal não comerás; porque, no dia em que dela comeres, certamente morrerás.',
    exposition: 'Gênesis 2 faz um zoom detalhado sobre a criação humana: o homem é formado do pó da terra e vivificado pelo sopro direto do Criador, sendo colocado em um ambiente de beleza exuberante — o Jardim do Éden. O trabalho de "cultivar e guardar" foi instituído antes de qualquer queda, provando que o labor produtivo e o serviço são dádivas dignificantes. Juntamente com a imensa generosidade de tantas árvores frutuosas, Deus estabelece um limite de proteção (a proibição de comer de uma árvore específica), ensinando que a verdadeira liberdade floresce dentro da confiança obediente à palavra do Criador.',
    life_application: 'Os mandamentos e limites estabelecidos por Deus não visam sufocar nossa alegria, mas proteger nossa integridade e bem-estar. Cultive seu trabalho com gratidão e abrace com maturidade os limites morais e espirituais que Deus estabeleceu para a sua preservação.'
  },
  {
    book: 'Gênesis',
    chapter: 2,
    section_order: 3,
    section_title: 'A Criação da Mulher: Companheirismo, Aliança e Família',
    verse_range: '18-25',
    biblical_text: 'Disse mais o Senhor Deus: Não é bom que o homem esteja só; far-lhe-ei uma ajudadora que lhe seja idônea... Então, o Senhor Deus fez cair pesado sono sobre o homem, e este adormeceu; tomou uma das suas costelas... Por isso, deixa o homem pai e mãe e se une à sua mulher, tornando-se os dois uma só carne.',
    exposition: 'Pela primeira vez na história da criação, o Senhor declara que algo "não é bom": a solidão do ser humano. Nenhum dos outros seres vivos podia preencher o anseio relacional e o companheirismo mútuo do homem. Deus então molda a mulher a partir do lado do próprio Adão — simbolizando igualdade de dignidade, proximidade de afeto e parceria indissolúvel. Nasce o casamento: uma aliança profunda de amor, transparência total e comunhão de vida, onde homem e mulher se unem harmoniosamente como "uma só carne".',
    life_application: 'Ninguém foi feito para caminhar isolado ou autossuficiente nesta terra. Valorize os relacionamentos saudáveis, promova o respeito mútuo em sua família e pratique a transparência genuína nas amizades de fé, cuidando daqueles que Deus confiou ao seu lado.'
  },

  // --- GÊNESIS 3 ---
  {
    book: 'Gênesis',
    chapter: 3,
    section_order: 1,
    section_title: 'A Tentação e a Desobediência: Como a Dúvida Gera Afastamento',
    verse_range: '1-7',
    biblical_text: 'Mas a serpente... disse à mulher: É assim que Deus disse: Não comereis de toda árvore do jardim?... Vendo a mulher que a árvore era boa para se comer, agradável aos olhos e árvore desejável para dar entendimento, tomou-lhe do fruto e comeu e deu também ao marido, e ele comeu. Abriram-se, então, os olhos de ambos; e, percebendo que estavam nus, coseram folhas de figueira e fizeram cintas para si.',
    exposition: 'O drama da queda inicia-se com uma insinuação sutil da serpente que visa minar a confiança na bondade e na fidelidade de Deus: "É assim que Deus disse?". O tentador planta a semente da suspeita, fazendo o mandamento protetor parecer uma restrição opressora. Ao cederem à atração dos olhos, ao apetite desordenado e ao desejo de autonomia moral para definir por si mesmos o que é bom e mau, Adão e Eva romperam a aliança com o Criador. O resultado imediato da quebra foi a invasão da vergonha, do constrangimento e a tentativa desesperada de encobrir a própria nudez com frágeis folhas de figueira.',
    life_application: 'A tentação raramente se apresenta como um mal escancarado; ela começa com pequenos questionamentos que colocam em dúvida o caráter de Deus e a autoridade da Sua Palavra. Mantenha-se vigilante diante das aparências sedutoras e rejeite a ilusão de que podemos encontrar verdadeira vida longe dos mandamentos de Deus.'
  },
  {
    book: 'Gênesis',
    chapter: 3,
    section_order: 2,
    section_title: 'O Confronto de Amor: Deus Procura o Ser Humano na Viração do Dia',
    verse_range: '8-13',
    biblical_text: 'Quando ouviram a voz do Senhor Deus, que andava no jardim pela viração do dia, esconderam-se da presença do Senhor Deus, o homem e sua mulher, por entre as árvores do jardim. E chamou o Senhor Deus ao homem e lhe perguntou: Onde estás?... O homem respondeu: A mulher que me deste por esposa, ela me deu da árvore, e eu comi.',
    exposition: 'Em vez de procurar o Criador em busca de socorro e restauração, o ser humano foge aterrorizado e se esconde entre a vegetação do jardim. A resposta divina, contudo, revela a essência pastoral do coração de Deus: Ele não envia raios de destruição imediata, mas desce na brisa serena da tarde e pergunta com misericórdia: "Onde estás?". Quando confrontado com a verdade de seus atos, Adão não se quebranta de imediato, mas transfere a culpa para a esposa e indiretamente para Deus ("a mulher que me deste"), enquanto Eva responsabiliza a serpente.',
    life_application: 'Quando você errar ou falhar espiritualmente, não corra para longe de Deus nem tente justificar suas faltas transferindo culpas para as circunstâncias ou para as pessoas ao redor. Corra para os braços do Pai com coração sincero e quebrantado; ser encontrado em fraqueza diante de Deus é sempre o primeiro passo da cura.'
  },
  {
    book: 'Gênesis',
    chapter: 3,
    section_order: 3,
    section_title: 'As Consequências do Pecado: A Dor e a Realidade da Fragilidade',
    verse_range: '14-19',
    biblical_text: 'Disse o Senhor Deus à serpente: Visto que isso fizeste, maldita és... E à mulher disse: Multiplicarei sobremodo os sofrimentos da tua gravidez... E a Adão disse... maldita é a terra por tua causa; em fadigas obterás dela o sustento durante os dias de tua vida... no suor do rosto comerás o teu pão, até que tornes à terra, pois dela foste formado; porque tu és pó e ao pó tornarás.',
    exposition: 'O pecado não é neutro; ele carrega consigo desdobramentos devastadores que afetam a relação com Deus, com o próximo e com toda a criação material. A ordem relacional sofre abalos com dor e conflito, o labor produtivo passa a ser acompanhado de árdua fadiga e espinhos, e a mortalidade biológica passa a lembrar o homem de sua fragilidade originária: "tu és pó e ao pó tornarás". Deus descreve a realidade de um mundo quebrantado pelo afastamento da fonte da vida.',
    life_application: 'Reconhecer que vivemos em um mundo corrompido pela queda nos livra de expectativas ilusórias de perfeição terrena e nos ajuda a lidar com o sofrimento e o cansaço sem perder a esperança. A dor presente desperta em nós o anseio sadio pela redenção final e pelo Reino de Deus que há de vir.'
  },
  {
    book: 'Gênesis',
    chapter: 3,
    section_order: 4,
    section_title: 'A Graça que Cobre: As Vestes de Peles e a Promessa do Redentor',
    verse_range: '20-24',
    biblical_text: 'E porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente. Este te ferirá a cabeça, e tu lhe ferirás o calcanhar... E fez o Senhor Deus vestimenta de peles para Adão e sua mulher e os vestiu... O Senhor Deus, por isso, o lançou fora do jardim do Éden...',
    exposition: 'Mesmo no capítulo mais sombrio da história humana, a graça resplandece com poder irresistível. No verso 15, Deus profere o Protoevangelho: a promessa de que a Semente da mulher feriria mortalmente a cabeça da serpente, prenunciando a vitória definitiva de Cristo Jesus na cruz. Em seguida, o próprio Senhor Deus providencia vestimentas de pele para Adão e Eva, substituindo os frágeis remendos de folhas humanas através de um sacrifício inocente. A expulsão do Éden, longe de ser mero castigo, foi também uma proteção para que o homem não comesse da árvore da vida e perpetuasse eternamente seu estado de condenação.',
    life_application: 'Nenhum esforço moral próprio ou tentativa de autojustificação é capaz de apagar nossos erros do passado; somente a graça redentora de Jesus Cristo nos oferece vestes de justiça e cobertura definitiva. Descanse no perdão concedido na cruz e caminhe na certeza de que a vitória contra o mal já foi garantida pelo nosso Redentor.'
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

const seedExpositionsTx = db.transaction(() => {
  for (const item of expositions) {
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

seedExpositionsTx();

const total = db.prepare('SELECT COUNT(*) as count FROM book_expositions').get() as { count: number };
console.log(`\n🎉 Seed de Estudos Expositivos por Seções concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas Cadastradas: ${total.count}`);
