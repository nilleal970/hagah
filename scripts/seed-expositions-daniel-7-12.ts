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

const daniel7_12Data: ExpositionSeed[] = [
  {
    book: 'Daniel',
    chapter: 7,
    section_order: 1,
    section_title: 'As Quatro Feras do Grande Mar e o Ancião de Dias: O Filho do Homem e o Domínio Eterno dos Santos',
    verse_range: '1-28',
    biblical_text: 'No primeiro ano de Belsazar, Daniel tem sonhos e visões noturnas: os quatro ventos do céu agitam o grande mar e dele emergem quatro animais descomunais e distintos entre si; o primeiro parecia um leão com asas de águia que teve as asas arrancadas e foi posto em pé como homem; o segundo assemelhava-se a um urso erguido de um lado com três costelas entre os dentes intimado a devorar muita carne; o terceiro era como um leopardo com quatro asas de ave nas costas e quatro cabeças dotado de autoridade governamental; o quarto animal era espantoso, terrível e extremamente forte com grandes dentes de ferro, devorando, esmiuçando e pisando aos pés o remanescente, possuindo dez chifres; enquanto contemplava os chifres, desponta entre eles um chifre pequeno com olhos humanos e boca que falava com insolência desmedida; no mesmo instante são postos tronos e assenta-se o Ancião de Dias com vestes brancas como a neve, cabelos puros como a lã e trono de chamas com rodas de fogo ardente, de onde manava um rio de fogo diante de milhares de milhares; o tribunal celestial instala-se e os livros são abertos; a besta insolente é morta e seu corpo entregue ao fogo; nas visões noturnas, desponta com as nuvens do céu alguém semelhante a um Filho do Homem que avança até o Ancião de Dias, recebendo domínio, glória e um reino universal eterno sobre todos os povos e línguas, assegurando a posse perpétua do reino aos santos do Altíssimo.',
    exposition: 'Daniel 7 constitui a cúpula literária da apocalíptica canônica hebraico-aramaica. A metamorfose dos impérios terrenos predadores em feras marinhas desumanizadas contrasta com a majestade transcendente do julgamento do Ancião de Dias; a investidura do Filho do Homem introduz a categoria régia e escatológica definitiva do domínio ético messiânico, que desmantela toda opressão autoritária e estabelece o reino perpétuo da justiça divina.',
    life_application: 'Não se sinta intimidado pela agressividade, orgulho ou injustiça de sistemas e forças opressoras deste mundo. Confie no governo supremo do Ancião de Dias e no triunfo final da justiça, sabendo que a integridade, a verdade e o amor prevalecerão para sempre.'
  },
  {
    book: 'Daniel',
    chapter: 8,
    section_order: 1,
    section_title: 'O Carneiro de Dois Chifres e o Bode Veloz: A Crise do Chifre Opressor e a Restauração do Santuário',
    verse_range: '1-27',
    biblical_text: 'No terceiro ano de Belsazar, Daniel tem uma visão junto ao canal de Ulai em Susã: avista um carneiro com dois chifres altos, sendo o que brotou por último o mais alto, marrando com vigor para o ocidente, norte e sul sem que nenhum animal o contivesse; em seguida, surge do ocidente um bode avançando velozmente sobre a face de toda a terra sem tocar o solo, dotado de um chifre notável entre os olhos; o bode acomete furioso contra o carneiro de dois chifres, quebra-lhe as forças, derruba-o por terra e o pisoteia; quando o bode atinge o auge do seu poder militar, o seu grande chifre quebra-se, brotando em seu lugar quatro chifres notáveis voltados para os quatro ventos do céu; de um deles desponta um chifre pequeno que se expande para o sul, oriente e terra formosa, crescendo até o exército dos céus e deitando por terra estrelas para pisá-las; engrandece-se contra o Príncipe do exército, suprime o holocausto contínuo e profana o lugar do santuário; Daniel ouve dois seres santos conversando, indagando a duração da transgressão desoladora, sendo respondido: \'Até duas mil e trezentas tardes e manhãs; então o santuário será purificado\'; o anjo Gabriel é enviado para explicar a visão: o carneiro representa os reis da Média e da Pérsia; o bode peludo é o reino da Grécia, cujo grande chifre é o primeiro rei e os quatro sucessores são quatro reinos de sua nação; no final dos reinos surgirá um monarca de olhar feroz e astuto que causará destruição assombrosa, mas será quebrado sem intervenção de mãos humanas; Daniel desfalece e fica enfermo por alguns dias diante da profundidade da revelação.',
    exposition: 'O capítulo 8 desdobra o cenário geopolítico helenístico (a transição da hegemonia aquemênida para as conquistas relâmpago de Alexandre Magno e a fragmentação diádica posterior). A ascensão do chifre pequeno antecipa a tirania sacrílega de Antíoco IV Epifânio contra o culto judaico; o limite cronológico de 2.300 tardes e manhãs estabelece a soberania divina sobre a duração das crises históricas, garantindo a reivindicação e restauração final da santidade cúltica.',
    life_application: 'Lembre-se de que nenhum período de perseguição, escassez ou sofrimento tem prazo indeterminado perante Deus. Mantenha a firmeza nas convicções corretas durante tempos de provação, descansando na certeza de que o Senhor controla os tempos e preserva os justos.'
  },
  {
    book: 'Daniel',
    chapter: 9,
    section_order: 1,
    section_title: 'A Oração Penitencial e a Profecia das Setenta Semanas: A Intercessão pelos Setenta Anos e o Ungido Príncipe',
    verse_range: '1-27',
    biblical_text: 'No primeiro ano de Dario, filho de Assuero, Daniel examina nas Escrituras o número dos anos anunciados pelo profeta Jeremias para o término das desolações de Jerusalém (setenta anos); volta o rosto ao Senhor Deus em busca de oração, súplicas, jejum, pano de saco e cinza; confessa com quebrantamento a justiça e a fidelidade da aliança divina perante a rebeldia, iniquidade e infidelidade crônicas de reis, príncipes, pais e todo o povo de Judá, reconhecendo que a confusão de rosto cabe aos homens e a misericórdia e o perdão pertencem ao Senhor; suplica com paixão ardente pelo santuário assolado e pela cidade chamada pelo nome divino; enquanto ainda orava e confessava os pecados, o anjo Gabriel aproxima-se rapidamente na hora da oblação da tarde e instrui o profeta com discernimento: proclama o decreto das setenta semanas determinadas sobre o povo e a santa cidade para extinguir a transgressão, pôr fim aos pecados, expiar a iniquidade, trazer a justiça eterna, selar a visão e a profecia e ungir o Santo dos Santos; desde a saída da ordem para restaurar e edificar Jerusalém até o Messias, o Príncipe, haverá sete semanas e sessenta e duas semanas com praças e muros reedificados em tempos difíceis; após as sessenta e duas semanas, o Messias será cortado sem nada ter para si; um povo invasor destruirá a cidade e o santuário com inundações e desolações decretadas; firmará aliança com muitos por uma semana, fará cessar o sacrifício e a oferta na metade da semana e, sobre a asa das abominações, virá a desolação até que a destruição determinada se derrame sobre o assolador.',
    exposition: 'Daniel 9 une a mais comovente intercessão sacerdotal veterotestamentária à célebre cronologia escatológica das Setenta Semanas (shevuim). A reinterpretação apocalíptica dos setenta anos de Jeremias expande a libertação nacional para uma redenção ontológica e cósmica: o sacrifício messiânico encerra a expiação definitiva e introduz a justiça perene, desmistificando o templo físico que caminha para a desolação final.',
    life_application: 'Aproxime-se de Deus com humildade sincera e espírito contrito, assumindo responsabilidade por erros e buscando a reconciliação com o coração aberto. Confie no perdão completo e na justiça eterna assegurados pela graça divina, cultivando uma vida de oração diligente pelo próximo.'
  },
  {
    book: 'Daniel',
    chapter: 10,
    section_order: 1,
    section_title: 'A Teofania no Rio Tigre e o Conflito Espiritual Cósmico: O Homem de Linho e a Batalha dos Príncipes Celestiais',
    verse_range: '1-21',
    biblical_text: 'No terceiro ano de Ciro, rei da Pérsia, uma revelação é concedida a Daniel após três semanas de luto pessoal, abstinência de iguarias apetitosas, carnes, vinho e unguentos; achando-se junto à margem do grande rio Tigre (Hidequel), ergue os olhos e contempla um homem vestido de linho fino, cingido nos lombos com ouro puro de Ufaz: seu corpo parecia de berilo, seu rosto como o aspecto do relâmpago, seus olhos como tochas de fogo, seus braços e pés como bronze polido e o som das suas palavras como a voz de uma grande multidão; os homens que estavam com Daniel não veem a visão, mas fogem tomados de pavor; o profeta fica a sós, desfalecido e sem forças, caindo com o rosto em terra em profundo sono; uma mão toca-o e põe-no trêmulo de joelhos e sobre as palmas das mãos; o mensageiro celestial saúda-o como homem muito amado e explica que desde o primeiro dia em que aplicou o coração a compreender e a humilhar-se perante Deus suas palavras foram ouvidas, mas o príncipe espiritual do reino da Pérsia resistiu-lhe por vinte e um dias, até que Miguel, um dos primeiros príncipes, veio em seu socorro; o mensageiro fortalece Daniel com seu toque, dissipa seu pavor com palavras de paz e ânimo, e anuncia que deve retornar para combater o príncipe da Pérsia e que, ao sair, virá o príncipe da Grécia, revelando o que está consignado na Escritura da verdade.',
    exposition: 'O capítulo 10 descortina a dimensão supra-histórica e espiritual dos bastidores geopolíticos humanos. A teofania resplandecente no rio Tigre e a guerra nos céus entre arcanjos e potências cósmicas territoriais evidenciam que os acontecimentos das cortes imperiais refletem tensões espirituais profundas, sendo a oração humilde e perseverante do justo um fator determinante na ativação da intervenção celestial.',
    life_application: 'Persevere em suas orações e buscas sinceras pela verdade, mesmo quando as respostas parecerem demoradas ou os desafios ao redor se intensificarem. Reconheça que a serenidade e a força interior procedem da certeza de ser amado por Deus e protegido por Sua mão soberana.'
  },
  {
    book: 'Daniel',
    chapter: 11,
    section_order: 1,
    section_title: 'O Panorama Histórico dos Reis do Norte e do Sul: As Conspirações Geopolíticas e a Queda do Rei Soberbo',
    verse_range: '1-45',
    biblical_text: 'O mensageiro celestial detalha a sucessão política e militar: após três reis na Pérsia, levantará-se um quarto muito mais rico que incitará todos contra o reino da Grécia; surgirá um rei valente com grande domínio que fará o que quiser, mas seu reino será quebrado e repartido para os quatro ventos celestes sem passar à sua posteridade; o texto profético delineia com minúcia forense séculos de intrigas, tratados matrimoniais frustrados, reviravoltas bélicas e tensões diplomáticas entre os reis do Sul (o império ptolomaico no Egito) e os reis do Norte (o império selêucida na Síria); relata a ascensão de um homem vil e desprezível que não fora designado para a dignidade real, tomando o trono por intrigas e lisonjas astutas; este rei quebrará as alianças, marchará com hostilidades contra o sul e, ao retornar amargurado pelos navios de Quitim, voltará sua fúria contra a santa aliança; forças armadas sob suas ordens profanarão a fortaleza do santuário, abolirão o holocausto contínuo e erigirão a abominação da desolação; perverterá os ímpios com lisonjas, \'mas o povo que conhece o seu Deus se fortalecerá e fará proezas\'; sábios instruirão a muitos, embora caiam por algum tempo à espada, fogo, cativeiro e despojo para serem refinados e purificados; o rei soberbo exaltar-se-á e magnificar-se-á acima de todo deus, falando coisas inauditas contra o Deus dos deuses e honrando o deus das fortalezas com ouro, prata e pedras preciosas; no tempo do fim travará batalhas vitoriosas entrando na terra formosa, mas, ao armar suas tendas palacianas entre os mares e o monte santo e glorioso, chegará ao seu fim sem que haja quem o socorra.',
    exposition: 'Daniel 11 apresenta a mais extensa e detalhada profecia histórica de toda a literatura canônica bíblica. A descrição das lutas entre as dinastias ptolomaica e selêucida e a tirania idolátrica de Antíoco Epifânio serve de memorial apocalíptico sobre o caráter destrutivo da ambição imperial; a resistência heroica daqueles que conhecem o seu Deus proclama a vitória da integridade espiritual sobre a corrupção moral e a apostasia induzida por lisonjas.',
    life_application: 'Permaneça firme e corajoso ao lado dos seus princípios éticos, especialmente em momentos de crise institucional ou quando a mentira e a deslealdade parecerem prevalecer. Busque conhecer profundamente a Deus, pois a comunhão genuína com Ele gera resistência moral e capacidade para realizar atos de justiça e bravura.'
  },
  {
    book: 'Daniel',
    chapter: 12,
    section_order: 1,
    section_title: 'O Tempo de Angústia, a Ressurreição e o Livro Selado: O Brilho dos Sábios e o Descanso no Tempo do Fim',
    verse_range: '1-13',
    biblical_text: 'Naquele tempo levantar-se-á Miguel, o grande príncipe protetor dos filhos do povo de Deus; haverá um tempo de angústia sem precedentes desde que houve nação até aquele momento; mas naquele tempo o povo será liberto: todo aquele que for achado inscrito no livro divino; proclama o ápice da esperança escatológica corporal: \'Muitos dos que dormem no pó da terra ressuscitarão, uns para a vida eterna, e outros para vergonha e desprezo eterno; os sábios resplandecerão como o fulgor do firmamento, e os que a muitos conduzirem à justiça brilharão como as estrelas sempre e eternamente\'; o Senhor ordena a Daniel: \'Tu, porém, Daniel, encerra as palavras e sela o livro, até o tempo do fim; muitos correrão de uma parte para outra, e o conhecimento se multiplicará\'; Daniel contempla outros dois seres em pé, um de cada margem do rio, indagando ao homem vestido de linho sobre as águas quanto tempo restava para o fim dessas maravilhas; o homem ergue a mão direita e a esquerda aos céus e jura por Aquele que vive eternamente que será por um tempo, tempos e metade de um tempo, e que todas essas coisas se cumprirão quando findar o esfacelamento do poder do povo santo; Daniel ouve mas não compreende a totalidade e indaga sobre o desfecho final, sendo instruído a seguir seu caminho, pois as palavras estão cerradas e seladas até o tempo do fim; afirma que muitos serão purificados, embranquecidos e refinados, enquanto os perversos continuarão na perversidade sem discernimento, mas os sábios entenderão; menciona os períodos de mil duzentos e noventa dias e mil trezentos e trinta e cinco dias, declarando bem-aventurado aquele que perseverar; encerra com a solene e consoladora promessa individual: \'Tu, porém, vai até o fim; e repousarás, e estarás na tua porção, ao fim dos dias\'.',
    exposition: 'Daniel 12 encerra magistralmente o livro com a mais explícita e categórica formulação da ressurreição corporal individual do Antigo Testamento. O selamento do livro preserva a profecia para a comunidade histórica perseverante; o destino dos fiéis é retratado na nobreza estelar da sabedoria que educa para a justiça, culminando na certeza do repouso e da herança escatológica assegurada a cada servo que caminha em fidelidade até o fim.',
    life_application: 'Dedique sua vida a semear a justiça, a verdade e o discernimento entre as pessoas, iluminando o ambiente ao seu redor com atos de integridade. Encare o futuro com serenidade e esperança inabalável, sabendo que a perseverança moral e a fé encontram descanso e recompensa eterna perante o Criador.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 7 a 12 de Daniel...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Daniel' OR LOWER(book) = 'daniel') AND chapter = ?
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
      console.log(`✓ Inserido Daniel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(daniel7_12Data);
  console.log(`Concluído com sucesso! ${daniel7_12Data.length} seções inseridas.`);
}

seed();
