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

const amos6_9Data: ExpositionSeed[] = [
  {
    book: 'Amós',
    chapter: 6,
    section_order: 1,
    section_title: 'A Falsa Segurança nos Leitos de Marfim e o Colapso da Complacência: O Banquete da Indiferença e o Juízo sobre a Soberba',
    verse_range: '1-14',
    biblical_text: 'Sentença de ais contra os que vivem despreocupados em Sião e seguros no monte de Samaria, homens notáveis da principal das nações a quem a casa de Israel recorre; o profeta desafia a visitarem Calné, Hamate e Gate dos filisteus para verificar se aqueles reinos eram melhores ou mais extensos que os seus territórios; condena os que afastam o dia mau e aproximam o trono da violência, deitando-se em leitos de marfim e espreguiçando-se sobre sofás suntuosos, comendo cordeiros do rebanho e bezerros engordados no cevadouro; improvisam canções ao som da lira e inventam para si instrumentos músicos como Davi; bebem vinho em grandes taças e ungem-se com os óleos mais finos, mas não se afligem com a ruína de José; por isso o Senhor sentencia que irão para o cativeiro à frente dos desterrados e cessará o banquete dos ociosos; o Senhor Deus jurou por Sua própria vida que abomina a soberba de Jacó e odeia os seus palácios, entregando a cidade e tudo o que nela há; se restarem dez homens numa casa, todos morrerão, e quem retirar os cadáveres ordenará silêncio para não mencionar o nome do Senhor; o Senhor manda ferir a casa grande com fendas e a casa pequena com brechas, questionando a insensatez de correr cavalos nas rochas ou lavrá-las com bois, enquanto o povo converteu o direito em veneno e o fruto da justiça em absinto, gabando-se de conquistas ilusórias; suscitará uma nação inimiga que oprimirá a terra desde a entrada de Hamate até a torrente do Arabá.',
    exposition: 'Amós 6 desmonta a psicologia da complacência aristocrática que anestesia a sensibilidade moral perante o sofrimento social. O consumo ostentatório em leitos de marfim associado ao entretenimento superficial e à apatia perante o desastre coletivo (\'a ruína de José\') ilustra a falência existencial das elites; o contraste com a invasão iminente sentencia que o luxo edificado sobre a exploração é a antessala da deportação histórica.',
    life_application: 'Não permita que a estabilidade material, o conforto ou o entretenimento tornem você insensível às necessidades, dores e injustiças que afetam as pessoas ao seu redor. Pratique a solidariedade ativa e mantenha a sobriedade ética, usando seus recursos com generosidade e responsabilidade comunitária.'
  },
  {
    book: 'Amós',
    chapter: 7,
    section_order: 1,
    section_title: 'As Três Visões de Julgamento e o Prumo da Verdade: A Intercessão do Profeta e a Oposição de Amazias em Betel',
    verse_range: '1-17',
    biblical_text: 'O Senhor Deus revela a Amós três visões sucessivas: primeiro, forma uma nuvem de gafanhotos no início da segunda colheita após o corte dos tributos do rei; quando devoravam a relva da terra, o profeta intercede suplicando perdão para Jacó por ser pequeno, e o Senhor arrepende-Se cancelando o castigo; em seguida, o Senhor convoca o fogo cósmico que devora o grande abismo e começa a consumir a terra arada, mas Amós intercede novamente comovido com a fraqueza de Jacó, e o Senhor arrepende-Se mais uma vez; na terceira visão, o Senhor está em pé sobre um muro aprumado segurando um prumo na mão e pergunta a Amós o que vê; o profeta responde que vê um prumo, e o Senhor declara: \'Eis que porei o prumo no meio do meu povo Israel; nunca mais passarei por ele\'; os altos idólatras de Isaque serão desolados, os santuários de Israel destruídos e Deus se levantará com a espada contra a dinastia de Jeroboão; Amazias, sacerdote da corte de Betel, envia mensagem de conspiração a Jeroboão acusando Amós de traição no meio da terra e intimando o profeta a fugir para a terra de Judá para ali profetizar e ganhar o seu pão, proibindo-o de pregar em Betel por ser santuário do rei e templo do reino; Amós responde com firmeza e dignidade afirmando não ser profeta de ofício nem filho de profeta, mas vaqueiro e cultivador de sicômoros, tendo sido tirado de trás do rebanho pelo próprio Senhor que lhe ordenou profetizar a Israel; conclui pronunciando o juízo divino sobre Amazias: sua esposa será desonrada na cidade, seus filhos cairão à espada, sua terra será repartida a cordel e ele morrerá em terra impura, indo Israel certamente cativo para fora do seu solo.',
    exposition: 'O capítulo 7 desenvolve a tensão entre a pastoral intercessória e a firmeza da justiça divina. As duas primeiras visões atestam a eficácia da oração do justo que contém a destruição iminente, enquanto o prumo de prumo estabelece o limite objetivo da tolerância perante uma estrutura moral torta e irremediável; o confronto biográfico em Betel desmascara o sacerdócio cortesão domesticado pelo poder político, contrastando-o com a autoridade genuína da vocação profética independente.',
    life_application: 'Posicione-se com integridade e coragem ao lado da verdade, mesmo quando contrariar interesses corporativos ou enfrentar a oposição de autoridades acomodadas. Interceda com compaixão pelos que sofrem, mas não abra mão dos padrões retos de justiça e integridade em suas decisões.'
  },
  {
    book: 'Amós',
    chapter: 8,
    section_order: 1,
    section_title: 'O Cesto de Frutos de Verão e as Balanças Adulteradas: O Fim da Paciência e a Fome da Palavra de Deus',
    verse_range: '1-14',
    biblical_text: 'O Senhor Deus faz Amós contemplar a quarta visão: um cesto de frutos de verão maduros (Qayits); o Senhor decodifica o trocadilho hebraico revelando que chegou o fim (Qets) para o povo de Israel, prometendo nunca mais passar por ele; naquele dia os cânticos do palácio transformar-se-ão em uivos fúnebres com multidão de cadáveres lançados em silêncio por toda parte; intima com indignação os gananciosos: \'Ouvi isto, vós que engolis o necessitado e destruís os pobres da terra, dizendo: Quando passará a lua nova para vendermos o trigo, e o sábado para abrirmos os celeiros, diminuindo o efa, aumentando o siclo e adulterando as balanças para enganar, a fim de comprarmos os pobres por dinheiro e o necessitado por um par de sandálias, e vendermos o refugo do cereal?\'; o Senhor jurou pela glória de Jacó que jamais esquecerá qualquer das suas obras; a terra tremerá e levantar-se-á como o rio Nilo; naquele dia Deus fará o sol se pôr ao meio-dia e escurecerá a terra em dia claro, convertendo festas em pranto e cânticos em lamento, pondo pano de saco sobre todos os lombos como no luto por um filho único; em seguida, profere a mais severa advertência existencial: dias virão em que Deus enviará fome sobre a terra, \'não fome de pão, nem sede de água, mas de ouvir as palavras do Senhor\'; os homens vagarão de mar a mar e do norte ao oriente, correndo por toda parte em busca da palavra do Senhor e não a acharão; naquele dia até jovens formosas e rapazes valentes desmaiarão de sede, e os que juram pela culpa de Samaria cairão para nunca mais se levantarem.',
    exposition: 'Amós 8 articula o colapso temporal da nação mediante o cesto de frutas maduras que indica decomposição iminente. A radiografia da voracidade comercial que corrompe o sábado litúrgico para fraudar pesos e misuretas desnuda a baixeza da exploração financeira; a advertência culmina no \'silêncio de Deus\' — a fome ontológica da Palavra divina —, punição máxima que priva a comunidade insensível de qualquer bússola ética e transcendente na história.',
    life_application: 'Zele pela honestidade absoluta em todas as suas relações comerciais, contratos e atividades profissionais, recusando lucros obtidos mediante fraudes ou prejuízos ao próximo. Valorize a instrução e a sabedoria que procedem da Palavra da verdade, buscando orientação constante para não cair em vazio existencial e desorientação ética.'
  },
  {
    book: 'Amós',
    chapter: 9,
    section_order: 1,
    section_title: 'O Altar Despedaçado e a Peneira das Nações: A Reconstrução da Tenda Caída de Davi e o Retorno Perpétuo',
    verse_range: '1-15',
    biblical_text: 'Na quinta visão, o profeta contempla o Senhor em pé junto ao altar ordenando: \'Fere os capitéis para que estremeçam os umbrais, e quebra-os sobre a cabeça de todos eles; o que sobrar matarei à espada; nenhum deles conseguirá fugir nem escapar\'; ainda que cavem até o Seol mais profundo, dali a mão de Deus os tirará; se subirem aos céus mais altos, de lá os fará descer; se se esconderem no cume do Carmelo, ali os buscará e apanhará; se se ocultarem no fundo do mar, ali ordenará à serpente que os morda; e se forem para o cativeiro diante dos inimigos, ali dará ordem à espada que os execute, voltando Seus olhos contra eles para mal e não para bem; o Senhor Deus dos Exércitos é Aquele que toca a terra e ela se derrete, pranteando todos os seus habitantes, subindo como o Nilo do Egito; Ele edifica Suas câmaras no céu e funda Sua abóbada sobre a terra, convocando as águas do mar para derramá-las sobre o solo; pergunta a Israel se eles não são para Ele como os etíopes, lembrando que assim como tirou Israel do Egito, conduziu os filisteus de Caftor e os sírios de Quir; os olhos do Senhor estão sobre o reino pecador para destruí-lo da face da terra, mas sem destruir totalmente a casa de Jacó; o Senhor dará ordem para sacudir a casa de Israel entre todas as nações como se sacode o grão na peneira sem que caia um só grão bom por terra, enquanto os pecadores que diziam presunçosamente que o mal não os alcançaria morrerão à espada; conclui com o esplendor messiânico da restauração final: \'Naquele dia levantarei a tenda caída de Davi, repararei as suas brechas, levantarei as suas ruínas e a reedificarei como nos dias antigos\', para que possuam o restante de Edom e todas as nações chamadas pelo nome divino; dias virão em que o que lavra alcançará o que ceifa e o que pisa as uvas ao que lança a semente, destilando os montes mosto doce e derretendo-se as colinas; Deus restaurará os cativos do Seu povo Israel: reconstruirão as cidades assoladas e nelas habitarão, plantarão vinhas e beberão do seu vinho, farão pomares e comerão do seu fruto; \'Eu os plantarei na sua terra, e não serão mais arrancados da terra que lhes dei, diz o Senhor teu Deus\'.',
    exposition: 'Amós 9 encerra o livro unindo o juízo inescapável sobre o santuário corrupto à promessa messiânica da redenção cósmica. A destruição do altar idólatra ratifica a soberania universal de Javé que desfaz a pretensão de excepcionalismo chauvinista da eleição; a peneira providencial preserva o remanescente ético, culminando no restabelecimento escatológico da \'tenda caída de Davi\', que inaugura a fecundidade paradisíaca e a reconciliação universal de todas as nações sob a aliança inabalável de Deus.',
    life_application: 'Conserve a esperança ativa mesmo em cenários de colapso, transição dolorosa ou crise generalizada. Confie na fidelidade de Deus para restaurar ruínas e cumprir propósitos nobres em sua vida, trabalhando com retidão e semeando paz para colher frutos de estabilidade e alegria duradoura.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Amós 6-9...`);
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

  runTransaction(amos6_9Data);
  console.log(`Concluído com sucesso! ${amos6_9Data.length} seções inseridas.`);
}

seed();
