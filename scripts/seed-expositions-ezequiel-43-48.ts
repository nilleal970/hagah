import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const expositions: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 43,
    section_order: 1,
    section_title: 'O Retorno da Glória pela Porta Oriental e o Altar Restaurado: O Trono Perpétuo e a Lei da Santidade Suprema',
    verse_range: '1-27',
    biblical_text: "O mensageiro celestial conduz Ezequiel à porta que olha para o oriente; o profeta contempla a glória do Deus de Israel vindo pelo caminho do oriente com voz semelhante ao ruído de muitas águas e a terra resplandecendo com o Seu esplendor; a visão é idêntica à que presenciara junto ao rio Quebar; Ezequiel cai com o rosto em terra; a glória do Senhor entra no templo pela porta oriental e o Espírito o ergue, levando-o ao átrio interior, onde a glória enche a casa; o Senhor fala-lhe de dentro do edifício enquanto o homem de bronze permanece ao seu lado: 'Filho do homem, este é o lugar do meu trono e o lugar das plantas dos meus pés, onde habitarei no meio dos filhos de Israel para sempre'; declara que a casa de Israel jamais tornará a profanar o Seu Santo Nome com prostituições cúlticas ou túmulos reais erguidos junto ao Seu santuário; o profeta deve descrever a planta do templo para que a comunidade se envergonhe de seus erros; proclama a lei fundamental: toda a área sobre o cume do monte ao redor será santíssima; em seguida, mede o altar de holocaustos com suas bases, molduras e degraus voltados para o oriente, detalhando os sete dias de consagração e expiação com novilhos e bodes sem defeito antes do sacerdócio oferecer ofertas de paz aceitas por Deus.",
    exposition: "Ezequiel 43 realiza a reversão litúrgica mais esperada da profecia: a glória que abandonara o templo contaminado em Ezequiel 10–11 retorna solenemente pelo mesmo portal oriental para habitar perpetuamente no santuário purificado. A entronização de Javé estabelece a 'lei suprema do cume do monte' (santidade absoluta em todas as fronteiras), subordinando o culto restaurado à erradicação definitiva do sincretismo político-religioso.",
    life_application: 'Busque a presença renovadora de Deus em sua vida diária, desfazendo-se de atitudes, práticas ou apegos que contradizem os princípios da integridade moral. Lembre-se de que a verdadeira comunhão com o Criador exige santidade sincera, humildade de coração e obediência constante à verdade.'
  },
  {
    book: 'Ezequiel',
    chapter: 44,
    section_order: 1,
    section_title: 'A Porta Oriental Fechada e o Sacerdócio dos Filhos de Zadoque: As Vestes de Linho e a Distinção do Sagrado',
    verse_range: '1-31',
    biblical_text: "O mensageiro reconduz Ezequiel à porta exterior do santuário voltada para o oriente, e ela encontrava-se fechada; o Senhor declara: 'Esta porta estará fechada; não se abrirá e ninguém entrará por ela, porque o Senhor Deus de Israel entrou por ela; por isso permanecerá fechada'; apenas o príncipe terá o privilégio de se assentar ali para comer o pão perante o Senhor entrando pelo vestíbulo da porta; conduzido à entrada da porta norte, contempla a glória do Senhor enchendo a casa e prostra-se com o rosto em terra; Deus ordena-lhe atentar com diligência a todas as ordenanças cúlticas, proibindo a entrada de estrangeiros incircuncisos de coração e de carne para profanarem o santuário comendo da gordura e do sangue; os levitas que se desviaram atrás de ídolos servirão apenas nas tarefas auxiliares de guardas e sacrificadores, mas não se aproximarão do sacerdócio diante de Deus; em contraste honroso, o Senhor reserva o sacerdócio exclusivamente para os sacerdotes levíticos da linhagem de Zadoque, que permaneceram fiéis quando Israel se desviava: eles entrarão no santuário e se aproximarão da mesa sagrada trajando exclusivamente vestes de linho sem qualquer lã para não suarem em ministração; quando saírem para o átrio do povo, despirão as vestes santas depositando-as nas câmaras; ensinarão ao povo a discernir entre o santo e o profano, e a discernir entre o impuro e o puro; em causas contenciosas atuarão como juízes segundo as leis divinas; não terão herança de terras porque o Senhor é a sua possessão.",
    exposition: 'O capítulo 44 institucionaliza a separação inviolável do espaço sagrado. A porta oriental permanentemente selada atesta a irrepetibilidade da entrada divina, enquanto a distinção conferida aos filhos de Zadoque premia a lealdade histórica perante a apostasia geral; o mandamento de usar apenas linho para evitar o suor simboliza que o ministério sagrado não procede da agitação e esforço carnal humano, mas da pureza e equilíbrio espiritual dedicados ao ensino do discernimento ético.',
    life_application: 'Desenvolva discernimento moral para distinguir com clareza entre o que é correto, nobre e edificante daquilo que é impróprio e degradante. Sirva às pessoas e cumpra seus deveres com serenidade, pureza de intenções e lealdade inabalável aos princípios éticos, sem buscar reconhecimento humano vaidoso.'
  },
  {
    book: 'Ezequiel',
    chapter: 45,
    section_order: 1,
    section_title: 'A Porção Sagrada da Terra e as Balanças Justas: O Fim das Opressões do Príncipe e os Sacrifícios da Aliança',
    verse_range: '1-25',
    biblical_text: "Quando a terra for repartida em herança por sortes, deve-se reservar uma porção santa de vinte e cinco mil côvados de comprimento por dez mil de largura destinada ao santuário e aos sacerdotes servidores da casa de Deus; contígua a esta haverá porção idêntica para os levitas e uma área de cinco mil de largura por vinte e cinco mil de comprimento para a cidade, acessível a toda a casa de Israel; ao príncipe pertencerá a terra de um lado e de outro da porção sagrada e da possessão da cidade, para que os governantes não mais oprimam o povo de Deus, deixando o restante da terra para as tribos de Israel; o Senhor Deus adverte os governantes: 'Basta, ó príncipes de Israel! Afastai a violência e a assolação e praticai o direito e a justiça; tirai as vossas desapropriações e extorsões do meu povo'; exige honestidade comercial estrita: balanças justas, efa justo e bato justo, onde o efa e o bato terão a mesma medida (a décima parte de um ômer) e o siclo terá vinte geras; detalha a taxa de tributação fixa em trigo, cevada e azeite entregue ao príncipe para prover os holocaustos, ofertas de manjares e libações nas luas novas, sábados e festividades da Páscoa e dos Tabernáculos para fazer expiação pela casa de Israel.",
    exposition: 'Ezequiel 45 ancora a teologia da santidade na ordem socioeconômica e territorial concreta. A demarcação da área sagrada e a limitação expressa do patrimônio do governante impedem a espoliação fundiária que caracterizara a monarquia absolutista pré-exílica; a fixação de pesos e medidas justos demonstra que o culto verdadeiro exige equidade comercial e justiça distributiva em todas as relações humanas.',
    life_application: 'Pratique a justiça e a honestidade irrepreensível em todas as suas transações comerciais, profissionais e financeiras. Não se aproveite de posições de vantagem para explorar os outros, tratando o trabalho e os recursos materiais com equidade, transparência e generosidade.'
  },
  {
    book: 'Ezequiel',
    chapter: 46,
    section_order: 1,
    section_title: 'O Culto no Sábado e o Circuito das Portas: A Herança Inviolável do Povo e os Fogões das Cozinhas Sagradas',
    verse_range: '1-24',
    biblical_text: 'A porta do átrio interior que olha para o oriente ficará fechada durante os seis dias de trabalho, mas no dia de sábado e no dia da lua nova será aberta; o príncipe entrará pelo vestíbulo da porta e adorará junto à soleira enquanto os sacerdotes oferecem os holocaustos e ofertas de paz; o povo da terra adorará à entrada da mesma porta perante o Senhor nos sábados e luas novas; regulamenta o fluxo dos adoradores nas grandes solenidades: quem entrar pela porta norte sairá pela porta sul, e quem entrar pela porta sul sairá pela porta norte, não devendo retroceder pela porta por onde entrou para manter a ordem da marcha solene com o príncipe no meio deles; estabelece leis de proteção patrimonial familiar: se o príncipe presentear um dos seus filhos com parte de sua herança, pertencerá ao filho como posse perpétua; mas se der um presente a um dos seus servos de sua herança, pertencerá ao servo apenas até o ano do jubileu da liberdade, retornando ao príncipe, para que os governantes não espoliem a herança do povo arrancando homens de suas terras; em seguida, o guia celestial conduz Ezequiel aos quatro cantos do átrio exterior onde havia pequenos pátios cercados com fogões de alvenaria em volta, explicando que ali ficavam as cozinhas onde os levitas servidores coziam a carne das ofertas e sacrifícios do povo sem expô-las no átrio exterior.',
    exposition: 'O capítulo 46 detalha a dinâmica comunitária do culto igualitário perante Deus. O circuito contínuo de entrada e saída pelas portas opostas simboliza o progresso espiritual que recusa o retrocesso acomodado, enquanto a blindagem da propriedade familiar contra confiscos governamentais preserva a dignidade econômica básica do cidadão comum como mandamento inviolável da teocracia restaurada.',
    life_application: 'Mantenha a constância e o progresso em sua caminhada de crescimento moral e espiritual, sem retroceder perante dificuldades ou comodismos. Respeite os direitos, conquistas e patrimônio das pessoas com quem você convive, zelando por relações pautadas pela retidão e pelo respeito mútuo.'
  },
  {
    book: 'Ezequiel',
    chapter: 47,
    section_order: 1,
    section_title: 'O Rio de Águas Vivas do Limiar do Templo e a Cura do Mar Morto: As Árvores Medicinais e a Herança do Estrangeiro',
    verse_range: '1-23',
    biblical_text: "O mensageiro celestial reconduz Ezequiel à entrada do templo; o profeta contempla águas que saíam de debaixo do limiar da casa em direção ao oriente, correndo pelo lado sul do altar; o homem conduz Ezequiel para fora pela porta norte e leva-o ao redor até a porta oriental, onde as águas brotavam pelo lado sul; com o cordel de medir na mão, o homem mede mil côvados e faz o profeta atravessar as águas, que batiam nos tornozelos; mede outros mil côvados e fá-lo passar pelas águas, que batiam nos joelhos; mede mais mil e fá-lo atravessar com águas pelos lombos; mede outros mil côvados e era agora um rio caudaloso que não se podia atravessar a pé, mas águas profundas para nadar; o guia indaga: 'Viste isto, filho do homem?', e leva-o de volta à margem do rio; o profeta vê em ambas as margens árvores em grande quantidade; o mensageiro revela que essas águas correm para o oriente, descem para o vale do Arabá e desaguam no mar Salgado (Mar Morto), cujas águas tornam-se completamente saudáveis e purificadas; onde quer que o rio chegue haverá enxames de seres vivos e abundância de peixes como no grande mar Mediterrâneo, com pescadores estendendo redes desde En-Gedi até En-Eglaim; contudo, seus charcos e pântanos não serão curados, servindo de fonte de sal essencial; junto às duas margens brotarão árvores frutíferas cujas folhas não murcharão nem faltará fruto, produzindo novos frutos a cada mês porque suas águas manam do santuário: seus frutos servirão de alimento saudável e suas folhas de remédio e cura; encerra traçando os limites territoriais da terra e determinando solenemente que os estrangeiros que residirem e gerarem filhos no meio de Israel receberão herança de terras no meio da tribo em que peregrinarem, equiparados aos cidadãos naturais.",
    exposition: 'Ezequiel 47 atinge o cume da escatologia ecológica e reconciliadora das Escrituras. A torrente que brota do trono cósmico e se avoluma milagrosamente sem afluentes humanos cura o ecossistema salino mais estéril da terra (o Mar Morto), revivendo o Éden através da flora medicinal perpétua; a inclusão legal dos estrangeiros residentes como herdeiros legítimos de terras prefigura a universalização fraterna do Reino de Deus.',
    life_application: 'Seja um canal de restauração, alívio e vida saudável onde quer que você esteja, permitindo que palavras construtivas e ações nobres curem ambientes pesados ou desanimadores. Acolha e trate todas as pessoas com dignidade, justiça e respeito, sem preconceitos ou exclusões.'
  },
  {
    book: 'Ezequiel',
    chapter: 48,
    section_order: 1,
    section_title: 'A Divisão das Tribos, as Doze Portas da Cidade e o Nome Eterno: O Senhor Está Ali (Yahweh Shammah)',
    verse_range: '1-35',
    biblical_text: "Enumeração minuciosa da partilha territorial entre as doze tribos de Israel em faixas ordenadas de leste a oeste: ao norte situam-se Dã, Aser, Naftali, Manassés, Efraim, Rúben e Judá; no centro da terra situa-se a faixa sagrada de vinte e cinco mil côvados reservada aos sacerdotes zadoquitas com o santuário do Senhor no meio, ladeada pelas terras dos levitas, pelo patrimônio cívico da cidade de quatro mil e quinhentos côvados em quadrado com pastagens ao redor para sustento dos trabalhadores, e pelas possessões laterais do príncipe; ao sul da faixa sagrada situam-se as tribos de Benjamim, Simeão, Issacar, Zebulom e Gade até a fronteira de Meribá-Cades junto à torrente rumo ao mar Grande; em seguida, o texto descreve as saídas da cidade sagrada: medirá quatro mil e quinhentos côvados em cada um dos seus quatro lados; a cidade terá doze portas batizadas com os nomes das doze tribos de Israel: ao norte as portas de Rúben, Judá e Levi; ao oriente as portas de José, Benjamim e Dã; ao sul as portas de Simeão, Issacar e Zebulom; e ao ocidente as portas de Gade, Aser e Naftali; a circunferência total da cidade será de dezoito mil côvados; e o livro conclui de forma majestosa com a consagração do seu nome perpétuo: 'E o nome da cidade desde aquele dia será: O Senhor Está Ali (Yahweh Shammah)'.",
    exposition: 'Ezequiel 48 sela a totalidade da profecia com a perfeita harmonia geométrica da comunidade escatológica reconciliada. A redistribuição equitativa das tribos ao redor da presença de Javé elimina divisões históricas, enquanto as doze portas garantem o acolhimento perpétuo de todo o povo de Deus; a sentença culminante de toda a obra — Yahweh Shammah — encerra o livro proclamando a vitória definitiva da comunhão pactual: Deus habita para sempre e visivelmente com o Seu povo reconciliado.',
    life_application: 'Edifique sua vida de forma equilibrada, mantendo o Senhor no centro dos seus pensamentos, prioridades, trabalho e convivência familiar. Viva com a segurança e a serenidade diária de saber que Deus está sempre presente com você, guiando seus passos e sustentando sua história com paz inabalável.'
  }
];

const seedExpositions = () => {
  console.log(`Conectando ao banco SQLite: ${dbPath}`);

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Ezequiel' OR book = 'Ezequiel') 
      AND chapter = ?
  `);

  const insertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book,
      chapter,
      section_order,
      section_title,
      verse_range,
      biblical_text,
      exposition,
      life_application
    ) VALUES (
      @book,
      @chapter,
      @section_order,
      @section_title,
      @verse_range,
      @biblical_text,
      @exposition,
      @life_application
    )
  `);

  const runSeed = db.transaction(() => {
    const chapters = Array.from(new Set(expositions.map(e => e.chapter)));
    
    for (const chapter of chapters) {
      deleteStmt.run(chapter);
      console.log(`Capítulo anterior limpo para idempotência: Ezequiel ${chapter}`);
    }

    for (const item of expositions) {
      insertStmt.run(item);
      console.log(`Inserido com sucesso: ${item.book} ${item.chapter}:${item.verse_range} - "${item.section_title}"`);
    }
  });

  try {
    runSeed();
    console.log(`\nSeed de Ezequiel 43 a 48 finalizado com sucesso e atomicidade transacional.`);
  } catch (error) {
    console.error('Erro durante a execução do seed de Ezequiel 43-48:', error);
    throw error;
  }
};

seedExpositions();
