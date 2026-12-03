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

const zacarias1_7Data: ExpositionSeed[] = [
  {
    book: 'Zacarias',
    chapter: 1,
    section_order: 1,
    section_title: 'O Chamado à Conversão e as Primeiras Visões Noturnas: Os Cavalos nas Murteiras e os Quatro Ferreiros',
    verse_range: '1-21',
    biblical_text: 'No oitavo mês do segundo ano de Dario, a palavra do Senhor vem ao profeta Zacarias, filho de Baraquias, filho de Ido; o Senhor relembra a indignação contra os antepassados e intima a comunidade: \'Tornai-vos para mim, diz o Senhor dos Exércitos, e eu me tornarei para vós outros\'; adverte a não serem como seus pais, a quem os antigos profetas clamavam sem que dessem ouvidos, reconhecendo que tanto os pais quanto os profetas morreram, mas as palavras e estatutos divinos alcançaram os transgressores; no vigésimo quarto dia do décimo primeiro mês (Sebate), Zacarias contempla visões noturnas: um homem montado num cavalo vermelho parado entre as murteiras na ravina profunda, seguido por cavalos vermelhos, castanhos e brancos; o anjo explica que são aqueles que o Senhor enviou para patrulharem a terra; os cavaleiros relatam que toda a terra permanece tranquila e em paz, enquanto Jerusalém ainda jaz em desolação; o anjo intercede indagando até quando o Senhor tardará a ter compaixão de Jerusalém e das cidades de Judá sobre as quais esteve indignado por setenta anos; o Senhor responde com palavras boas e consoladoras, declarando ter grande zelo por Jerusalém e Sião e intensa cólera contra as nações complacentes que agravaram a aflição do Seu povo; promete que Sua Casa será reedificada e o cordel estendido sobre Jerusalém com cidades transbordando de bens; em seguida, contempla a segunda visão: quatro chifres que dispersaram Judá, Israel e Jerusalém, e quatro ferreiros ou artífices levantados pelo Senhor para aterrorizar e abater o poderio dos chifres das nações que oprimiram a terra.',
    exposition: 'Zacarias 1 inaugura o ciclo apocalíptico das visões noturnas fundamentando a restauração na imutabilidade da Palavra de Deus. A patrulha equestre entre as murteiras desmascara a falsa paz das nações gentílicas que prosperam indiferentes à humilhação do povo da aliança; a resposta consoladora de Javé assegura a centralidade de Sião na geografia sagrada, enquanto os quatro ferreiros simbolizam os instrumentos providenciais que desmantelam o poderio militar dos opressores históricos.',
    life_application: 'Não se iluda com a tranquilidade aparente de sistemas injustos nem desanime diante de períodos prolongados de espera e aparente estagnação. Confie no zelo constante e no cuidado de Deus por sua vida, sabendo que as Suas promessas de restauração permanecem firmes e ativas no tempo certo.'
  },
  {
    book: 'Zacarias',
    chapter: 2,
    section_order: 1,
    section_title: 'O Jovem com o Cordel de Medir e a Cidade sem Muros: O Muro de Fogo e a Menina dos Olhos de Deus',
    verse_range: '1-13',
    biblical_text: 'O profeta ergue os olhos e contempla a terceira visão: um homem segurando na mão um cordel de medir; indagado para onde ia, responde que vai medir Jerusalém para verificar a sua largura e comprimento; enquanto o anjo intérprete afastava-se, outro anjo sai-lhe ao encontro ordenando-lhe correr ao jovem agrimensor e declarar: \'Jerusalém será habitada como as aldeias abertas sem muros, por causa da multidão de homens e de animais que nela haverá; pois eu, diz o Senhor, serei para ela um muro de fogo ao redor, e serei a sua glória no meio dela\'; convoca com veemência os exilados: \'Ah, ah! Fugi da terra do norte, diz o Senhor, porque vos espalhei pelos quatro ventos do céu; livra-te, ó Sião, tu que habitas com a filha de Babilônia!\'; o Senhor dos Exércitos envia o Seu mensageiro contra as nações que despojaram o Seu povo, proferindo a célebre metáfora do afeto pactual: \'Pois aquele que tocar em vós toca na menina do seu olho\'; Deus agitará a mão contra os opressores e eles serão despojo dos seus próprios servos; conclamando à exultação: \'Canta e alegra-te, ó filha de Sião, porque venho e habitarei no meio de ti; muitas nações naquele dia se ajuntarão ao Senhor e serão o meu povo\'; o Senhor possuirá Judá como Sua porção na terra santa e tornará a escolher a Jerusalém; encerra intimando toda a humanidade à reverência silenciosa perante o Senhor que Se levantou da Sua santa morada.',
    exposition: 'O capítulo 2 desconstrói as limitações arquitetônicas e defensivas humanas através da visão da cidade sem muralhas. A expansão demográfica ilimitada é viabilizada pela transcendência da segurança ontológica: o próprio Javé é a muralha de fogo circundante e a glória imanente; a designação de Israel como a \'menina do olho\' de Deus expressa a máxima vulnerabilidade carinhosa do Criador perante os Seus filhos, antecipando a adesão escatológica dos povos gentios à fé monoteísta.',
    life_application: 'Não limite seus projetos e sua fé a estruturas rígidas ou defesas materiais humanas. Deposite a sua segurança na proteção vigilante de Deus, lembrando que você é alvo de um cuidado íntimo e protetor que supera qualquer obstáculo ou hostilidade ao seu redor.'
  },
  {
    book: 'Zacarias',
    chapter: 3,
    section_order: 1,
    section_title: 'A Acusação de Satanás e as Vestes Sujas de Josué: A Graça Justificadora e a Promessa do Renovo',
    verse_range: '1-10',
    biblical_text: 'Na quarta visão, o Senhor mostra a Zacarias o sumo sacerdote Josué em pé diante do anjo do Senhor, e Satanás em pé à sua direita para o acusar judicialmente; o Senhor repreende o adversário: \'O Senhor te repreenda, ó Satanás; sim, o Senhor, que escolheu Jerusalém, te repreenda; não é este um tição tirado do fogo?\'; Josué achava-se em pé diante do anjo vestido de vestes sujas e manchadas; o anjo dá ordem aos assistentes celestiais: \'Tirai-lhe estas vestes sujas\'; e diz a Josué: \'Eis que fiz passar de ti a tua iniquidade e te vestirei de vestes finas de gala\'; Zacarias intervém pedindo que ponham sobre a cabeça do sacerdote um turbante limpo; colocam o turbante puro sobre a cabeça dele e o vestem com roupas sagradas na presença do anjo do Senhor; o anjo protesta solenemente a Josué que, se ele andar nos caminhos de Deus e guardar os Seus preceitos, julgará a Casa do Senhor, guardará os Seus átrios e terá livre acesso entre os seres celestiais que ali assistem; conclui convocando Josué e seus companheiros como homens de presságio simbólico: \'Eis que farei vir o meu servo, o Renovo\'; Deus apresenta a pedra posta diante de Josué com sete olhos, na qual gravará inscrições, prometendo remover a iniquidade daquela terra num único dia; naquele dia cada um convidará o seu próximo debaixo da sua videira e debaixo da sua figueira.',
    exposition: 'Zacarias 3 constitui o ápice teológico forense da justificação pela graça no Antigo Testamento. A desqualificação sacerdotal provocada pelas vestes manchadas (símbolo da impureza acumulada no exílio babilônico) é anulada pela iniciativa soberana do tribunal celestial que silencia o promotor acusador; a investidura das vestes festivas e do diadema limpo restaura a função mediadora do sacerdócio, apontando profeticamente para o Messias escatológico (o Servo Renovo — Tsemach) que expiará o pecado nacional num único evento definitivo.',
    life_application: 'Não viva subjugado por sentimentos de culpa, acusações do passado ou desqualificações alheias. Acolha com fé o perdão e a graça restauradora de Deus que limpa os seus erros, renova a sua dignidade e capacita a sua caminhada para servir com integridade, generosidade e paz.'
  },
  {
    book: 'Zacarias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Candelabro de Ouro e as Duas Oliveiras: O Primado do Espírito Santo e a Vitória sobre o Grande Monte',
    verse_range: '1-14',
    biblical_text: 'O anjo intérprete desperta o profeta como a quem se acorda de um sono e pergunta o que vê; Zacarias contempla a quinta visão: um candelabro todo de ouro com um vaso de azeite no topo, sete lâmpadas com seus respectivos tubos de alimentação, e duas oliveiras ao lado dele, uma à direita e outra à esquerda do reservatório; interrogado pelo profeta sobre o significado daquilo, o anjo responde com a célebre sentença divina dirigida a Zorobabel: \'Não por força nem por poder, mas pelo meu Espírito, diz o Senhor dos Exércitos\'; proclama o triunfo sobre os obstáculos intransponíveis: \'Quem és tu, ó grande monte? Diante de Zorobabel serás uma planície; e ele trará a pedra de remate sob aclamações: Graça, graça a ela!\'; a palavra do Senhor assegura que as mãos de Zorobabel lançaram os fundamentos daquele templo e as suas próprias mãos o concluirão, para que saibam que o Senhor dos Exércitos enviou o profeta; adverte contra o desânimo: \'Pois quem despreza o dia dos começos humildes?\'; aqueles sete olhos do Senhor que percorrem toda a terra alegrar-se-ão ao verem o prumo na mão de Zorobabel; indagado sobre os dois ramos das oliveiras que vertem azeite dourado através dos tubos de ouro, o anjo decodifica: \'Estes são os dois ungidos (filhos do óleo), que assistem junto ao Senhor de toda a terra\'.',
    exposition: 'O capítulo 4 condensa a pneumatologia pós-exílica da reconstrução da comunidade. O candelabro de fluxo contínuo de azeite pelas oliveiras simboliza a suficiência da presença vivificadora de Javé operando sem auxílio de maquinário humano opressor; a demolição do \'grande monte\' em planície desfaz o pessimismo circunstancial, proclamando que a obra histórica é consumada exclusivamente sob a rubrica da graça, mediada pela harmonia ungida entre a liderança civil (Zorobabel) e a espiritual (Josué).',
    life_application: 'Não dependa unicamente de suas próprias forças, inteligência ou recursos para superar grandes desafios na vida. Reconheça a soberania do Espírito de Deus que aplaina montanhas de dificuldades, valorizando cada pequeno passo inicial e caminhando com humildade, oração e perseverança.'
  },
  {
    book: 'Zacarias',
    chapter: 5,
    section_order: 1,
    section_title: 'O Rolo Voador da Maldição e a Mulher no Efa: A Purificação do Furto e o Banimento da Maldade para Sinear',
    verse_range: '1-11',
    biblical_text: 'Zacarias ergue os olhos e contempla a sexta visão: um rolo voador no ar; o anjo informa que o rolo mede vinte côvados de comprimento por dez côvados de largura; o anjo decodifica que se trata da maldição que sai sobre a face de toda a terra: todo aquele que furta será desarraigado conforme o que está escrito de um lado, e todo aquele que jura falsamente pelo nome de Deus será expulso segundo o que está do outro lado; o Senhor dos Exércitos declara que faz sair a maldição para que entre na casa do ladrão e na casa do que jura falsamente pelo Seu nome, permanecendo no meio dela até consumi-la com a sua madeira e com as suas pedras; em seguida, o anjo manda olhar para a sétima visão que desponta: um efa (grande cesto de medida) que sai, representando a iniquidade de toda a terra; uma tampa redonda de chumbo é levantada, expondo uma mulher assentada dentro do cesto; o anjo sentencia: \'Esta é a Maldade\', empurrando-a para o fundo do efa e arremessando o peso maciço de chumbo sobre a boca do recipiente; Zacarias contempla surgirem duas mulheres com vento em suas asas de cegonha, que erguem o efa entre a terra e o céu; indagado para onde levavam o cesto, o anjo responde que vão edificar-lhe um templo na terra de Sinear (Babilônia), para que seja assentado ali sobre a sua própria base definitiva.',
    exposition: 'Zacarias 5 apresenta duas visões complementares de desinfecção moral e religiosa da comunidade pós-exílica. O rolo voador com dimensões exatas do pórtico do templo salomônico atua como raio forense que penetra na intimidade doméstica para erradicar o perjúrio e a violação dos direitos do próximo; a remoção personificada da Maldade confinada no efa sob chumbo de volta para a Babilônia (Sinear) simboliza o banimento definitivo da idolatria e do pecado para a sua terra de origem, preservando a santidade da terra prometida.',
    life_application: 'Zele pela transparência e honestidade em suas palavras, juramentos e transações materiais, rejeitando fraudes ou apropriações indevidas. Mantenha seu ambiente familiar e profissional limpo de fofocas, rancores e más intenções, cooperando ativamente para afastar tudo o que corrompe as relações humanas.'
  },
  {
    book: 'Zacarias',
    chapter: 6,
    section_order: 1,
    section_title: 'Os Quatro Carros entre Montes de Bronze e a Coroa de Josué: O Homem cujo Nome é Renovo como Rei e Sacerdote',
    verse_range: '1-15',
    biblical_text: 'Na oitava visão noturna, Zacarias ergue os olhos e vê quatro carros saindo do meio de dois montes de bronze; o primeiro carro era puxado por cavalos vermelhos, o segundo por cavalos pretos, o terceiro por cavalos brancos e o quarto por cavalos malhados e fortes; o anjo intérprete explica que são os quatro ventos ou espíritos dos céus que saem de onde assistiam perante o Senhor de toda a terra: o carro com cavalos pretos parte em direção à terra do norte, os brancos vão após eles, os malhados saem para a terra do sul e os fortes percorrem a terra; o Senhor clama a Zacarias anunciando que os que foram para o norte fizeram repousar o Seu Espírito na terra do norte; em seguida, no plano histórico, o Senhor ordena tomar prata e ouro trazidos pelos exilados Heldai, Tobias e Jedaías vindos de Babilônia e entrar na casa de Josias, filho de Sofonias; com os metais preciosos deve fazer coroas e colocá-las sobre a cabeça do sumo sacerdote Josué, proferindo o sublime oráculo messiânico: \'Assim diz o Senhor dos Exércitos: Eis aqui o homem cujo nome é Renovo; ele brotará do seu lugar e edificará o templo do Senhor; ele mesmo edificará o templo do Senhor, será revestido de majestade, assentar-se-á e reinará no seu trono; e será sacerdote no seu trono, e reinará perfeito conselho de paz entre ambos os ofícios\'; as coroas ficarão como memorial piedoso no templo do Senhor; e povos que estão longe virão e edificarão no templo do Senhor, sabendo que o Senhor dos Exércitos enviou o profeta se ouvirem diligentemente a voz do seu Deus.',
    exposition: 'Zacarias 6 encerra o ciclo das visões noturnas com a coroação simbólica de Josué como tipo profético do Messias. A pacificação geopolítica operada pelas quadrigas patrulhadoras pavimenta o caminho para a coroação sacerdotal que transcende a ordem constitucional veterotestamentária, amalgamando a dignidade régia e a mediação sacerdotal na pessoa única do Renovo (Tsemach), que funda a paz perene sobre a fundação do verdadeiro santuário cósmico de Deus.',
    life_application: 'Reconheça a paz e a harmonia que resultam da submissão a lideranças sábias e justas. Busque integrar a dignidade moral com atitudes práticas de serviço e intercessão pelo próximo, colaborando para a edificação de relacionamentos construtivos e pacíficos em sua comunidade.'
  },
  {
    book: 'Zacarias',
    chapter: 7,
    section_order: 1,
    section_title: 'A Delegação de Betel e a Hipocrisia dos Jejuns: O Chamado à Justiça Social e as Consequências do Coração Duro',
    verse_range: '1-14',
    biblical_text: 'No quarto ano do rei Dario, no quarto dia do nono mês (Quisleu), a palavra do Senhor veio a Zacarias; a cidade de Betel envia Sarezer e Regém-Meleque com seus homens para suplicarem o favor do Senhor e consultarem os sacerdotes da Casa de Deus e os profetas, indagando: \'Devo eu chorar no quinto mês, fazendo jejum e abstinência como fiz por tantos anos?\'; a palavra do Senhor dos Exércitos vem a Zacarias com uma contundente interrogação pastoral: \'Fala a todo o povo desta terra e aos sacerdotes: Quando jejuastes e pranteastes no quinto e no sétimo mês, durante estes setenta anos, acaso foi para mim que jejuastes, com efeito para mim? E quando comíeis e bebíeis, não era para vós mesmos que comíeis e bebíeis?\'; questiona se não eram essas as palavras que o Senhor proclamara pelos antigos profetas quando Jerusalém estava habitada e próspera; o Senhor reafirma os imperativos éticos permanentes da aliança: \'Julgai com justiça verdadeira, mostrai amor leal e misericórdia cada um a seu irmão; não oprimais a viúva, nem o órfão, nem o estrangeiro, nem o pobre, e nenhum de vós maquine o mal no seu coração contra o seu irmão\'; contudo, os antepassados recusaram atender, deram as costas com rebeldia e ensurdeceram os ouvidos para não ouvir; fizeram os seus corações duros como diamante para não obedecerem à lei e às palavras enviadas pelo Espírito do Senhor por meio dos profetas; por isso veio grande ira do Senhor dos Exércitos: assim como Ele clamou e não ouviram, eles clamaram e Deus não os ouviu, dispersando-os com turbilhão entre as nações e tornando a terra aprazível em desolação deserta.',
    exposition: 'O capítulo 7 aborda o conflito entre o ritualismo nostálgico e a exigência ontológica da justiça social profética. A resposta divina desmascara os jejuns do exílio como ritos autorreferentes de autopiedade desprovidos de arrependimento ético; o diagnóstico do coração petrificado como diamante (shamir) identifica a causa da catástrofe exílica na recusa deliberada da solidariedade aos quatro grupos vulneráveis fundamentais da teologia bíblica (viúva, órfão, peregrino e pobre).',
    life_application: 'Não confunda rituais religiosos, abstenções formais ou discursos piedosos com verdadeiro compromisso com o Criador. Pratique a justiça sincera, a misericórdia e o acolhimento aos necessitados e vulneráveis em seu cotidiano, cultivando um coração sensível e aberto à verdade.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Zacarias 1-7...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'zacarias' OR 
      book = 'Zacarias'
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

  runTransaction(zacarias1_7Data);
  console.log(`Concluído com sucesso! ${zacarias1_7Data.length} seções inseridas.`);
}

seed();
