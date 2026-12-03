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

const amos1_5Data: ExpositionSeed[] = [
  {
    book: 'Amós',
    chapter: 1,
    section_order: 1,
    section_title: 'O Rugido de Sião e o Juízo das Sete Nações: A Crueldade dos Impérios e o Fogo nas Fortalezas',
    verse_range: '1-15',
    biblical_text: 'Palavras de Amós, criador de ovelhas em Tecoa, em visões recebidas acerca de Israel nos reinados de Uzias em Judá e Jeroboão II em Israel, dois anos antes do grande terremoto; o profeta anuncia que o Senhor ruge com veemência desde Sião e faz trovejar a Sua voz a partir de Jerusalém, secando os pastos dos pastores e murchando o cume do monte Carmelo; inaugura a fórmula forense \'Por três transgressões e por quatro não sustarei o castigo\': contra Damasco, por ter trilhado Gileade com trilhos de ferro cortante, enviando fogo à casa de Hazael e quebrando os ferrolhos da Síria; contra Gaza e os filisteus, por levarem comunidades cativas para entregá-las a Edom, consumindo seus muros e príncipes em Ascalom, Asdode e Ecrom; contra Tiro, por ter violado a aliança fraterna entregando cativos a Edom sem piedade; contra Edom, por perseguir o irmão à espada reprimindo qualquer compaixão e mantendo rancor perpétuo, enviando fogo a Temã e Bozra; e contra os amonitas, por terem aberto com crueldade as mulheres grávidas de Gileade para alargar suas fronteiras, sentenciando suas fortalezas a ruírem com brados em dia de batalha e tempestade, indo seu rei e príncipes para o cativeiro.',
    exposition: 'Amós 1 introduz a teologia do julgamento cósmico universal desfazendo qualquer isolacionismo cúltico. A fórmula estilística \'por três transgressões e por quatro\' articula a saturação moral da paciência divina perante atrocidades contra os direitos humanos e crimes de guerra cometidos por nações pagãs, demonstrando que o Senhor soberano julga a crueldade internacional independentemente de fronteiras confessionais.',
    life_application: 'Repudie categoricamente qualquer atitude de ódio, violência ou ressentimento prolongado contra outras pessoas. Lembre-se de que a verdadeira maturidade moral e espiritual exige respeito à dignidade humana, sensibilidade perante os vulneráveis e recusa a métodos desumanos de convivência.'
  },
  {
    book: 'Amós',
    chapter: 2,
    section_order: 1,
    section_title: 'O Juízo contra Moabe, Judá e a Opressão em Israel: A Venda do Justo e o Silenciamento dos Profetas',
    verse_range: '1-16',
    biblical_text: 'O oráculo forense avança: contra Moabe, por ter queimado os ossos do rei de Edom até reduzi-los a cal em profanação fúnebre, sentenciando Queriote a perecer em tumulto ao som de trombetas militares e cortando o seu governante; em seguida a sentença recai sobre Judá, por ter rejeitado a lei do Senhor e não guardar os Seus estatutos, deixando-se desviar pelas mentiras que seus antepassados seguiram, enviando fogo que devorará os palácios de Jerusalém; finalmente, atinge o clímax contra o próprio Israel: venderam o homem justo por prata e o necessitado por um par de sandálias; esmagam a cabeça dos pobres no pó da terra e pervertem o caminho dos mansos; pai e filho frequentam a mesma jovem profanando o Santo Nome; deitam-se sobre vestes tomadas em penhor ao lado de qualquer altar e bebem o vinho dos multados na casa do seu deus; o Senhor lembra como destruiu diante deles os amorreus altos como cedros e fortes como carvalhos, e como os tirou do Egito guiando-os quarenta anos no deserto; levantou profetas entre seus filhos e nazireus entre seus jovens, mas o povo deu vinho aos nazireus e ordenou aos profetas que não profetizassem; por isso Deus declara que os esmagará como carro carregado de feixes esmaga o solo: nem o mais veloz escapará, nem o forte reterá a sua força, nem o herói armado salvará a própria vida, fugindo despido no dia do acerto de contas.',
    exposition: 'O capítulo 2 opera a armadilha retórica profética: após condenar as nações vizinhas e Judá, o foco judicial desaba sobre Israel. A infração da aliança é desmascarada na mercantilização da pessoa humana (vender o justo por um par de sapatos) e na exploração do vulnerável combinada com liturgia idólatra presunçosa, revelando que a opressão social é a mais grave profanação do Nome de Deus.',
    life_application: 'Examine com honestidade a sua conduta ética no trato com pessoas simples, colaboradores e necessitados. Rejeite o consumismo que instrumentaliza o próximo e recuse qualquer duplicidade que tente conciliar religiosidade formal com desconsideração pelos direitos dos outros.'
  },
  {
    book: 'Amós',
    chapter: 3,
    section_order: 1,
    section_title: 'A Responsabilidade da Família Escolhida e o Rugido Profético: A Causa e o Efeito no Julgamento de Samaria',
    verse_range: '1-15',
    biblical_text: 'O Senhor dirige a Sua palavra a toda a família que resgatou da terra do Egito com uma premissa fundamental: \'De todas as famílias da terra, somente a vós escolhi; portanto, eu vos punirei por todas as vossas iniquidades\'; formula uma série de enigmas sobre o nexo inexorável de causa e efeito: \'Andarão dois juntos, se não houver acordo entre eles? Ruge o leão no bosque, sem ter presa? Toca-se a trombeta na cidade, sem que o povo se assuste? Sucederá algum mal na cidade, sem que o Senhor o tenha feito?\'; assegura que o Senhor Deus nada faz sem antes revelar o Seu segredo aos Seus servos, os profetas: rugiu o leão, quem não temerá? Falou o Senhor Deus, quem não profetizará?; o profeta convoca os palácios de Asdode e do Egito a se reunirem sobre os montes de Samaria para testemunharem as grandes desordens e opressões no meio da capital, cujos líderes não sabem agir com retidão e acumulam violência e rapina em seus palácios; um adversário cercará a terra, derrubará suas fortalezas e saqueará suas riquezas; o livramento será comparado ao pastor que arranca da boca do leão duas pernas ou pedaço de orelha: assim serão salvos os filhos de Israel que se reclinam em Samaria no canto de leitos luxuosos e em damasco de sofás; no dia da punição Deus destruirá os altares de Betel, quebrando as pontas do altar, e derribará tanto as casas de inverno quanto as casas de verão, perecendo os palácios de marfim.',
    exposition: 'Amós 3 formula a doutrina da responsabilidade proporcional da eleição divina. A proximidade da aliança não confere impunidade mágica, mas exige prestação de contas rigorosa; a concatenação dos eventos naturais e o dever profético inelutável desmascaram o luxo ostentatório dos palácios de Samaria, sentenciando as estruturas arquitetônicas de opressão à ruína irreparável.',
    life_application: 'Reconheça que quanto maior o acesso a privilégios, conhecimento e oportunidades, maior é a sua responsabilidade ética perante Deus e a sociedade. Não se acomode no conforto material nem ignore as injustiças que ocorrem ao seu redor, agindo com consciência, retidão e integridade.'
  },
  {
    book: 'Amós',
    chapter: 4,
    section_order: 1,
    section_title: 'As Vacas de Basã e a Pedagogia das Disciplinas Frustradas: As Cinco Advertências e o Encontro com Deus',
    verse_range: '1-13',
    biblical_text: 'Confronto contundente contra as mulheres da aristocracia opressora: \'Ouvi esta palavra, vós, vacas de Basã, que estais no monte de Samaria, que oprimis os pobres e esmagais os necessitados, dizendo a vossos maridos: Trazei aqui para que bebamos!\'; o Senhor jurou pela Sua santidade que dias virão em que serão levadas com anzóis e as últimas com fisgas de pesca, saindo pelas brechas das muralhas arruinadas e lançadas em direção a Harmom; satiriza com ironia a devoção ritualista apóstata: \'Ide a Betel, e transgredi; a Gilgal, e multiplicai as transgressões; trazei os vossos sacrifícios cada manhã e os vossos dízimos de três em três dias; queimai ofertas de louvor do levedado e proclamai ofertas voluntárias, pois disso gostais, ó filhos de Israel!\'; em seguida, Deus recapitula as sucessivas advertências pedagógicas enviadas para provocar o retorno: dentes limpos e falta de pão em todas as cidades, mas \'não vos convertestes a mim\'; retenção de chuva a três meses da colheita e escassez de água, mas \'não vos convertestes a mim\'; ferrugem, mofo e gafanhotos devorando hortas e vinhas, mas \'não vos convertestes a mim\'; peste à maneira do Egito e espada matando jovens com cavalos capturados, mas \'não vos convertestes a mim\'; e subversões de cidades como Sodoma e Gomorra resgatando sobreviventes como tição tirado do fogo, mas \'não vos convertestes a mim\'; conclui com a solene intimação cósmica: \'Portanto, assim te farei, ó Israel! E porque isso te farei, prepara-te, ó Israel, para te encontrares com o teu Deus; pois eis o que forma os montes, cria o vento, declara ao homem o seu pensamento, faz da manhã trevas e pisa os altos da terra: o Senhor, o Deus dos Exércitos, é o Seu nome\'.',
    exposition: 'O capítulo 4 combina a sátira social à teologia do refrão pedagógico frustrado (\'contudo, não vos convertestes a mim\'). A denúncia da elite feminina que financiava seu luxo predatório à custa do esmagamento dos vulneráveis expõe a esterilidade de um culto extravagante desprovido de justiça; a incapacidade de interpretar os sinais de advertência histórica culmina na intimação inescapável ao tribunal do Criador soberano dos elementos da natureza.',
    life_application: 'Esteja atento aos alertas e correções que surgem no decorrer de sua caminhada pessoal e profissional. Não endureça o coração perante a disciplina nem tente compensar atitudes impróprias com formalidades exteriores, mantendo uma vida humilde e disposta à mudança sincera.'
  },
  {
    book: 'Amós',
    chapter: 5,
    section_order: 1,
    section_title: 'A Elegia pela Virgem Caída e o Primado da Justiça: O Ribeiro Perene e o Falso Desejo pelo Dia do Senhor',
    verse_range: '1-27',
    biblical_text: 'Lamento fúnebre entoado sobre a nação: \'Caiu a virgem de Israel, e não mais tornará a levantar-se; jaz estendida na sua terra, e não há quem a levante\'; a cidade que saía com mil homens restará com cem, e a que saía com cem restará com dez; apelo do Senhor: \'Buscai-me e vivei; mas não busqueis a Betel, nem entreis em Gilgal, nem passeis a Berseba, porque Gilgal certamente irá ao cativeiro, e Betel será reduzida a nada\'; exorta a buscar o Criador que fez as Plêiades e o Órion, que torna a escuridão em manhã e derrama as águas do mar sobre a terra; condena aqueles que odeiam na porta cívica quem repreende com retidão e abominam quem fala a verdade, pisando o pobre e exigindo tributos de trigo: \'Edificastes casas de pedra lavrada, mas nelas não habitareis; plantastes vinhas desejáveis, mas não bebereis do seu vinho\'; proclama: \'Buscai o bem e não o mal, para que vivais; aborrecei o mal e amai o bem, e estabelecei a justiça na porta; talvez o Senhor Deus dos Exércitos tenha misericórdia do remanescente de José\'; censura os que desejam presunçosamente o Dia do Senhor, advertindo que ele será de trevas e não de luz, semelhante ao homem que foge de um leão e encontra um urso, ou encosta a mão na parede e é mordido por uma cobra; profere a recusa divina mais categórica da Bíblia contra a hipocrisia litúrgica: \'Odeio, desprezo as vossas festas e não sinto prazer nas vossas assembleias solenes; ainda que me ofereçais holocaustos e ofertas de manjares, não me agradarei deles... Afasta de mim o estrépito dos teus cânticos, porque não ouvirei a melodia das tuas liras; antes, corra a justiça como as águas, e a retidão como ribeiro perene\'; lembra que no deserto não ofereceram sacrifícios vazios, mas agora carregaram seus ídolos estelares Sicute e Quium, decretando o cativeiro para além de Damasco.',
    exposition: 'Amós 5 constitui o manifesto ético definitivo da literatura profética do Antigo Testamento. Ao repudiar com repugnância as solenidades, holocaustos e músicas cúlticas desacompanhadas de justiça social, Amós estabelece que a adoração a Deus é inseparável do direito dos oprimidos (\'Mishpat e Tzedakah\'); a famosa exortação do ribeiro perene proclama que a justiça não é uma gota ocasional de caridade, mas uma torrente contínua que irriga e sustenta a vida de toda a comunidade humana.',
    life_application: 'Pratique a justiça, a solidariedade e a retidão de forma constante no seu dia a dia, e não apenas em momentos pontuais. Entenda que a verdadeira consideração a Deus manifesta-se no modo honesto, respeitoso e amoroso com que você trata o seu próximo, sem máscaras ou hipocrisias.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Amós 1-5...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'amos' OR 
      LOWER(book) = 'amós' OR 
      book = 'Amós' OR 
      book = 'Amos'
    ) AND chapter = ?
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
      console.log(`✓ Inserido ${row.book} ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(amos1_5Data);
  console.log(`Concluído com sucesso! ${amos1_5Data.length} seções inseridas.`);
}

seed();
