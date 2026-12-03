import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'illumina.db');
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

const ezequiel7_12Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 7,
    section_order: 1,
    section_title: 'O Fim sobre os Quatro Cantos da Terra: A Prata Lançada nas Ruas e a Falência das Instituições',
    verse_range: '1-27',
    biblical_text: 'A palavra do Senhor vem a Ezequiel proclamando: \'O fim! Vem o fim sobre os quatro cantos da terra!\'; a ira divina é derramada sem compaixão segundo as abominações da comunidade; a desolação avança: a vara floresceu, brotou a soberba e a violência ergueu-se como bordão de impiedade; quem compra não deve alegrar-se e quem vende não deve entristecer-se, pois o decreto atinge toda a multidão; tocam a trombeta e tudo preparam, mas ninguém avança para a batalha por causa do terror interior; a espada assola fora e a peste e a fome devoram dentro; os fugitivos nas montanhas gemem como pombas nos vales com joelhos vacilantes; a prata e o ouro que usaram para moldar ídolos detestáveis serão arremessados pelas ruas como imundícia inútil, incapazes de saciar a fome ou livrar no dia da indignação do Senhor; o santuário sagrado é profanado por saqueadores e as classes dirigentes entram em colapso total: buscarão visão do profeta, mas a lei perecerá do sacerdote e o conselho dos anciãos, enquanto o rei e os príncipes vestem-se de horror e espanto.',
    exposition: 'Ezequiel 7 anuncia a catástrofe com uma cadência rítmica implacável, marcando o esgotamento total da tolerância da aliança. O descarte do ouro e da prata nas ruas como lixo expõe a esterilidade dos bens materiais acumulados perante o tribunal ético da história, enquanto a falência simultânea do sacerdócio, do profetismo de corte e da liderança civil atesta a implosão de todas as salvaguardas institucionais de Judá.',
    life_application: 'Não coloque sua esperança ou segurança em bens materiais, finanças ou estabilidade aparente. Cultive valores éticos permanentes e integridade com Deus, sabendo que recursos financeiros são impotentes para proteger a alma perante crises existenciais profundas.'
  },
  {
    book: 'Ezequiel',
    chapter: 8,
    section_order: 1,
    section_title: 'As Abominações Secretas nos Átrios do Templo: O Ídolo dos Ciúmes, o Pranto por Tamuz e o Culto Solar',
    verse_range: '1-18',
    biblical_text: 'No sexto ano, no sexto mês, aos cinco dias do mês, achando-se Ezequiel sentado em sua casa com os anciãos de Judá diante de si, a mão do Senhor cai sobre ele; contempla uma figura com aspecto de fogo que estende uma forma de mão e o toma por uma mecha de cabelo, elevando-o em visões divinas entre a terra e o céu até a entrada da porta norte do pátio interno do templo de Jerusalém, onde estava o ídolo dos ciúmes que provoca indignação; ali resplandecia a glória do Deus de Israel semelhante à visão do rio Quebar; o Senhor manda o profeta cavar na parede e entrar por uma porta oculta; no interior das câmaras secretas, contempla setenta anciãos da casa de Israel com incensórios nas mãos queimando perfume perante imagens de animais rastejantes e ídolos esculpidos na parede, dizendo: \'O Senhor não nos vê; o Senhor abandonou a terra\'; em seguida, é conduzido à entrada da porta norte da casa do Senhor, onde vê mulheres assentadas chorando pelo deus pagão Tamuz; levado finalmente ao átrio interior, entre o pórtico e o altar, vê vinte e cinco homens de costas para o templo e de rosto voltado para o oriente, adorando o sol nascente; o Senhor declara que não terá compaixão perante tão ultrajantes afrontas.',
    exposition: 'Ezequiel 8 realiza uma dissecação forense e visionária da apostasia enraizada no próprio coração do templo. A degradação cúltica é apresentada em quatro círculos concêntricos de crescente gravidade: a idolatria aristocrática oculta dos anciãos, o culto de fertilidade fúnebre babilônico entre as mulheres e a adoração solar sacerdotal que vira deliberadamente as costas para o Santo dos Santos, demonstrando a corrupção absoluta da liturgia oficial de Sião.',
    life_application: 'Vigie as intenções e pensamentos mais íntimos do seu coração, evitando duplicidades de caráter ou hipocrisia moral. Lembre-se de que nada permanece oculto diante de Deus e que a verdadeira fé exige coerência sincera tanto no âmbito público quanto na vida privada.'
  },
  {
    book: 'Ezequiel',
    chapter: 9,
    section_order: 1,
    section_title: 'A Marca na Testa dos que Suspiram e o Julgamento no Santuário: O Tinteiro de Escrivão e a Espada Exterminadora',
    verse_range: '1-11',
    biblical_text: 'A voz celestial clama em alta voz convocando os executores da cidade, cada um com sua arma destruidora na mão; seis homens descem do caminho da porta superior voltada para o norte, e no meio deles estava um homem vestido de linho com um tinteiro de escrivão à cintura; colocam-se junto ao altar de bronze; a glória do Deus de Israel eleva-se de sobre o querubim até a entrada da casa; o Senhor ordena ao homem vestido de linho: \'Passa pelo meio da cidade, pelo meio de Jerusalém, e põe uma marca na testa dos homens que suspiram e gemem por causa de todas as abominações que se cometem no meio dela\'; aos outros executores ordena passar atrás ferindo sem compaixão velhos, jovens, donzelas, crianças e mulheres, mas adverte solenemente: \'Não vos aproximeis de ninguém sobre quem estiver a marca; e começai pelo meu santuário\'; os executores iniciam pelos anciãos postados diante do templo e espalham cadáveres pelos átrios; Ezequiel cai prostrado com o rosto em terra e clama em intercessão pelo remanescente, mas o Senhor responde que a terra está cheia de sangue e a perversidade transbordou; o homem vestido de linho retorna prestando contas: \'Fiz como me ordenaste\'.',
    exposition: 'O capítulo 9 expõe a teologia sacerdotal da imunidade pactual do remanescente ético. A marca do escriba celeste (a letra Tau, sinal da cruz arcaica que demarcava fidelidade) separa os cúmplices morais daqueles que sofrem ativamente com a degradação espiritual da cidade; a execução que começa pelo próprio santuário estabelece que a responsabilidade ética é proporcional à proximidade do sagrado.',
    life_application: 'Mantenha a sensibilidade moral desperta diante das injustiças e degradações da sociedade, sem se conformar com práticas incorretas. Confie que Deus reconhece e protege aqueles que permanecem íntegros, sinceros e inconformados com a mentira.'
  },
  {
    book: 'Ezequiel',
    chapter: 10,
    section_order: 1,
    section_title: 'As Brasas Espalhadas sobre a Cidade e as Asas dos Querubins: Os Olhos nas Rodas e o Êxodo da Glória',
    verse_range: '1-22',
    biblical_text: 'Ezequiel contempla sobre o firmamento acima da cabeça dos querubins uma pedra de safira com semelhança de trono; o Senhor ordena ao homem vestido de linho entrar entre as rodas giratórias debaixo do querubim, encher as mãos de brasas acesas de entre os seres e espalhá-las sobre a cidade; quando o homem entra, uma nuvem enche o átrio interior e a glória do Senhor ergue-se do querubim para a entrada do templo, enchendo o recinto com a nuvem e o átrio com o resplendor luminoso; o som das asas dos querubins ouve-se até no átrio exterior como a voz do Todo-Poderoso; um querubim estende a mão e coloca as brasas nas mãos do homem de linho; descreve a magnificência dos seres: quatro faces (querubim, homem, leão e águia), quatro asas com mãos humanas debaixo delas e corpos, costas, mãos e aros repletos de olhos ao redor; os querubins erguem-se do solo acompanhados em perfeita sincronia pelas rodas velozes, parando à entrada da porta oriental da casa do Senhor, com a glória do Deus de Israel pairando majestosamente sobre eles.',
    exposition: 'Ezequiel 10 retoma e conecta a visão inaugural do Quebar com a realidade topográfica de Jerusalém. As brasas litúrgicas recolhidas do carro divino transformam o incenso protetor em fogo purificador sobre a cidade; o deslocamento paulatino da glória divina do Santo dos Santos para a porta oriental inaugura a dolorosa tragédia de Icabode: a presença santa de Deus abandona o templo profanado por não compactuar com a hipocrisia cúltica.',
    life_application: 'Zele pela pureza e reverência em sua vida pessoal e familiar, lembrando que a comunhão com Deus não coexiste com a tolerância persistente ao erro. Busque manter sua consciência limpa e sensível à direção do Espírito, acolhendo a correção da verdade.'
  },
  {
    book: 'Ezequiel',
    chapter: 11,
    section_order: 1,
    section_title: 'A Panela e a Carne, o Coração de Carne e a Partida para o Monte: O Espírito Novo e o Clamor pelo Remanescente',
    verse_range: '1-25',
    biblical_text: 'O Espírito ergue Ezequiel e o conduz à porta oriental da casa do Senhor, onde vê vinte e cinco homens, entre eles Jazanias e Pelatias, príncipes do povo que tramavam iniquidade e davam maus conselhos na cidade, dizendo com zombaria: \'Não está perto o tempo de edificar casas; esta cidade é a panela, e nós somos a carne\'; o Espírito ordena profetizar contra eles desmascarando a ilusão de segurança e declarando que os cadáveres que multiplicaram nas ruas são a verdadeira carne, enquanto eles próprios serão tirados do meio da panela e entregues nas mãos de estrangeiros nos limites de Israel; enquanto Ezequiel profetizava, Pelatias morre repentinamente; o profeta cai prostrado clamando com lágrimas: \'Ah! Senhor Deus! Vais dar fim ao remanescente de Israel?\'; o Senhor responde dirigindo-se com graça consoladora aos cativos: embora os tenha dispersado, Ele mesmo lhes servirá de santuário por breve tempo; promete recolhê-los de entre os povos e entregar-lhes a terra de Israel; proclama a maravilhosa restauração: \'Dar-lhes-ei um só coração e porei dentro deles um espírito novo; tirarei o coração de pedra da sua carne e lhes darei um coração de carne para que andem nos meus estatutos\'; em seguida, os querubins erguem as asas com as rodas ao lado, e a glória do Senhor sobe do meio da cidade e repousa sobre o monte situado ao oriente da cidade (Monte das Oliveiras); o profeta é reconduzido em visão pelo Espírito à Caldeia, relatando aos exilados todas as coisas contempladas.',
    exposition: 'O capítulo 11 desmantela o cinismo dos governantes de Sião e sela a partida da glória divina, que após sair do templo pousa sobre o monte oriental antes de ascender, deixando a cidade desprotegida. No centro deste colapso, brota a promessa da regeneração moral: Deus torna-Se o santuário vivo dos exilados e antecipa a transmutação antropológica do \'coração de pedra\' em \'coração de carne\' sensível e obediente.',
    life_application: 'Não endureça sua sensibilidade perante os apelos da consciência nem adote atitudes cínicas em relação à vida. Peça a Deus um coração dócil, solidário e compreensivo, permitindo que o Seu Espírito renove suas emoções e guie suas decisões diárias com brandura e sabedoria.'
  },
  {
    book: 'Ezequiel',
    chapter: 12,
    section_order: 1,
    section_title: 'A Bagagem do Exílio e a Fuga às Escuras: O Príncipe Cego de Jerusalém e o Provérbio dos Dias Dilatados',
    verse_range: '1-28',
    biblical_text: 'A palavra do Senhor ordena a Ezequiel encenar mais uma ação profética diante da casa rebelde; de dia e à vista de todos deve aprontar a bagagem de um desterrado, cavando a parede da sua casa ao entardecer para sair por ela com a carga nos ombros; ao anoitecer, deve cobrir o rosto para não ver a terra, tornando-se sinal visível para Israel; Ezequiel executa tudo rigorosamente; na manhã seguinte, Deus explica a ação ao povo perplexo: esse oráculo refere-se ao príncipe em Jerusalém (rei Zedequias) e a toda a casa de Israel; como fez o profeta, assim lhes sucederá: irão para o desterro; o príncipe porá a bagagem sobre os ombros na escuridão, cavará o muro para sair e cobrirá o rosto para não enxergar a terra com seus próprios olhos; o Senhor estenderá Sua rede sobre ele apanhando-o em Seu laço, conduzindo-o à Babilônia onde morrerá sem jamais ver a terra; o profeta deve comer o pão com tremor e beber água com ansiedade como sinal da desolação da terra; em seguida, o Senhor desmantela dois ditados populares cínicos: o provérbio que dizia \'Passam os dias e perde-se toda a visão\', afirmando que os dias se aproximam e o efeito de cada visão cumprir-se-á sem demora, e o provérbio dos que diziam que a profecia era para tempos distantes, declarando categoricamente que nenhuma palavra do Senhor será adiada.',
    exposition: 'Ezequiel 12 une a pantomima do refugiado noturno à precisão factual da história monárquica tardia. A encenação da cegueira profética antecipa com exatidão forense o destino trágico de Zedequias (cujos olhos foram vazados em Ribla antes da viagem ao cativeiro, cumprindo a profecia de morrer na Babilônia sem contemplá-la); o confronto com o ceticismo popular reafirma a urgência iminente da Palavra divina que não sofre postergação.',
    life_application: 'Não empurre para um futuro distante as decisões e mudanças de conduta necessárias para hoje. Rejeite o ceticismo e a procrastinação ética, agindo com diligência, integridade e prontidão enquanto há tempo oportuno para acertar a sua caminhada.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 7 a 12 de Ezequiel...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Ezequiel' OR book = 'Ezequiel') AND chapter = ?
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

  const runTransaction = db.transaction((data: ExpositionSeed[]) => {
    const chapters = [...new Set(data.map(d => d.chapter))];
    for (const chap of chapters) {
      deleteStmt.run(chap);
    }

    for (const row of data) {
      insertStmt.run(row);
      console.log(`✓ Inserido Ezequiel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(ezequiel7_12Data);
  console.log(`Concluído com sucesso! ${ezequiel7_12Data.length} seções inseridas.`);
}

seed();
