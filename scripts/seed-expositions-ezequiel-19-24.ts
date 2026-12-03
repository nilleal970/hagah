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

const ezequiel19_24Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 19,
    section_order: 1,
    section_title: 'O Lamento pelos Príncipes de Judá e a Leoa Cativa: A Videira Arrancada e o Fogo nos Ramos',
    verse_range: '1-14',
    biblical_text: 'Ordem para entoar uma elegia fúnebre pelos príncipes de Israel: a nação é personificada como uma leoa nobre deitada entre leões que educou seus filhotes; o primeiro filhote tornou-se leão jovem, aprendeu a despedaçar a presa e devorou homens, mas as nações armaram ciladas e prenderam-no em sua cova, levando-o com ganchos para a terra do Egito (Jeoacaz); vendo perdida a sua esperança, a leoa tomou outro de seus filhotes e fê-lo leão forte; ele percorreu as matas, devastou fortalezas e assolou cidades com seu rugido, mas os povos vizinhos estenderam sobre ele a sua rede e apanharam-no na cova, encerrando-o em jaula com cadeias e conduzindo-o ao rei da Babilônia (Joaquim/Zedequias); a elegia muda para a metáfora da videira plantada junto a muitas águas, outrora cheia de varas fortes para cetros de governantes; contudo, foi arrancada com furor, lançada por terra e desidratada pelo vento oriental, sendo transplantada para o deserto árido e sedento, onde o fogo saiu de suas próprias varas e consumiu os seus ramos, não restando nela cetro para governar.',
    exposition: 'Ezequiel 19 encerra o ciclo de elegias sob a métrica cadenciada do qinah hebraico. Ao desconstruir a mitologia régia da dinastia davídica através das fábulas do leão enjaulado e da videira transplantada para o deserto, o profeta atesta que a predação violenta contra a própria população e a obstinação internacional selaram o colapso autoinfligido da soberania monárquica de Sião.',
    life_application: 'Não confie em linhagens, prerrogativas passadas ou títulos herdados para justificar posturas arrogantes ou opressoras. Lembre-se de que dons, influência e autoridade devem ser exercidos com integridade, justiça e zelo pelo bem comum, sob risco de ruína pessoal.'
  },
  {
    book: 'Ezequiel',
    chapter: 20,
    section_order: 1,
    section_title: 'A Recapitulação das Rebeldias e o Zelo pelo Nome Divino: O Deserto dos Povos e a Oferta Acolhida',
    verse_range: '1-49',
    biblical_text: 'No sétimo ano, no quinto mês, aos dez dias do mês, alguns anciãos de Israel vêm consultar o Senhor e assentam-se diante de Ezequiel; a resposta divina é categórica: \'Tão certo como eu vivo, não me deixarei consultar por vós\'; o Senhor manda o profeta julgar e expor as abominações dos antepassados em quatro etapas históricas: a rebelião idolátrica no Egito onde recusaram lançar fora as imagens abomináveis; o primeiro deserto, onde rejeitaram os estatutos de vida e profanaram os sábados dados como sinal sagrado de santificação; o segundo deserto, onde a nova geração repetiu a obstinação paterna; e a entrada na terra prometida, onde multiplicaram sacrifícios sob cada colina e árvore frondosa; em todas essas fases Deus conteve a Sua mão e não os exterminou por amor do Seu Santo Nome, para que não fosse profanado entre os gentios; adverte que não reinarão conforme os planos de servirem à madeira e à pedra; o Senhor os conduzirá com mão forte ao deserto dos povos para entrar em juízo com eles face a face, fazendo-os passar sob a vara da aliança e purificando os rebeldes; encerra prometendo restaurar a adoração sincera no monte santo de Israel, onde acolherá as ofertas purificadas e todos reconhecerão que Ele é o Senhor.',
    exposition: 'Ezequiel 20 realiza uma revisão teológica radical da historiografia sagrada. Em vez de uma era de ouro pactual no passado, a narrativa expõe um histórico contínuo e crônico de infidelidade desde os dias do cativeiro no Egito; a preservação da comunidade é fundamentada unicamente na fidelidade ontológica de Deus ao Seu próprio Nome (zelo doxológico), culminando em um novo Êxodo no \'deserto dos povos\' para refinar a aliança.',
    life_application: 'Aprenda com os erros da história e não repita padrões familiares ou sociais prejudiciais do passado. Reconheça que o sustento, o perdão e os recomeços da sua vida são frutos da graça imerecida de Deus, vivendo com reverência e obediência diária aos princípios da verdade.'
  },
  {
    book: 'Ezequiel',
    chapter: 21,
    section_order: 1,
    section_title: 'O Cântico da Espada Afiada e a Encruzilhada de Nabucodonosor: A Tiara Deposta e o Dono do Julgamento',
    verse_range: '1-32',
    biblical_text: 'A palavra do Senhor ordena a Ezequiel voltar o rosto para o sul e profetizar contra a floresta do Neguebe, que será consumida por fogo incombustível; perante as queixas dos ouvintes que o acusavam de falar apenas por parábolas, o profeta proclama abertamente o oráculo da espada afiada: uma espada reluzente, polida e aguçada para o massacre, colocada na mão do executor; o profeta deve gemer com corações despedaçados e quebrar os lombos de dor diante de todos; em seguida, o profeta traça na terra uma encruzilhada de dois caminhos para a espada do rei da Babilônia: em uma das veredas ruma para Rabá dos filhos de Amom, na outra vai para Jerusalém fortificada; Nabucodonosor detém-se na bifurcação para consultar adivinhações: sacode as flechas na aljava, consulta os ídolos domésticos e examina o fígado de animais sacrificados; a resposta divina soberana faz a adivinhação indicar a marcha para a tomada de Jerusalém; o profeta dirige-se ao soberano pérfido de Judá com severidade: \'Remove o diadema e tira a coroa; o que é baixo será exaltado, e o que é alto será abatido; ruína, ruína, à ruína a porei, e ela não subsistirá até que venha aquele a quem pertence de direito, e a ele a darei\'; encerra profetizando a quebra da espada contra a insolência de Amom.',
    exposition: 'Ezequiel 21 materializa o juízo bélico através do célebre cântico da espada afiada. A cena de Nabucodonosor na encruzilhada examinando vísceras e arremessando flechas demonstra a soberania providencial de Javé, que subjuga até os métodos supersticiosos e ocultistas de um imperador pagão para executar o plano histórico da aliança; a deposição da tiara dinástica aponta para o esvaziamento monárquico até o advento do governante messiânico legítimo.',
    life_application: 'Não confie na permanência de estruturas de poder injustas nem se deixe iludir pela arrogância humana. Mantenha a humildade de coração, submetendo suas decisões aos parâmetros éticos da justiça e confiando no governo soberano do verdadeiro Rei e Justo Juiz.'
  },
  {
    book: 'Ezequiel',
    chapter: 22,
    section_order: 1,
    section_title: 'A Cidade Sanguinária, o Crisol da Escória e o Homem na Brecha: A Corrupção Total e a Ausência de Intercessor',
    verse_range: '1-31',
    biblical_text: 'O Senhor ordena a Ezequiel julgar a cidade sanguinária expondo suas múltiplas infâmias: em Jerusalém os pais são desprezados, o estrangeiro é oprimido, o órfão e a viúva são espoliados, as coisas sagradas são profanadas e os sábados violados; homens caluniadores provocam derramamento de sangue e famílias praticam imoralidades e extorsões de juros abusivos esquecendo-se de Deus; o Senhor bate as palmas com indignação e pronuncia a metáfora metalúrgica: a casa de Israel tornou-se escória inútil de bronze, estanho, ferro e chumbo dentro do forno; Deus ajuntará todos no meio de Jerusalém e assoprará sobre eles o fogo do Seu furor para derretê-los como se funde a prata; em seguida, o profeta formula a autópsia moral dos quatro pilares sociais: os príncipes devoram vidas como leões que rugem atrás da presa; os sacerdotes violam a lei, profanam coisas sagradas e não ensinam a diferença entre o santo e o profano; os profetas corporativos cobrem tudo com cal frágil anunciando mentiras e visões vãs; e o povo da terra pratica a extorsão, comete roubos e aflige os necessitados sem justiça; culmina na declaração mais dolorosa da profecia bíblica: \'Busquei entre eles um homem que tapasse o muro e se pusesse na brecha perante mim a favor desta terra, para que eu não a destruísse; mas a ninguém achei\', selando o derramamento da justa retribuição sobre as suas próprias cabeças.',
    exposition: 'O capítulo 22 apresenta uma radiografia forense detalhada da decomposição ética de Jerusalém. O processo de fusão da escória sintetiza a falência coletiva que atinge indistintamente as esferas política, sacerdotal, profética e popular; o trágico desfecho da busca por uma única sentinela capaz de se colocar na brecha (como outrora Moisés no Sinai) atesta a ausência completa de liderança ética altruísta, precipitando o inevitável colapso social.',
    life_application: 'Disponha-se a ser aquela pessoa que faz a diferença positiva e promove a reconciliação e o bem, posicionando-se na brecha contra a injustiça e a omissão. Pratique a retidão em sua esfera pessoal e profissional, tratando as pessoas com respeito, solidariedade e amor verdadeiro.'
  },
  {
    book: 'Ezequiel',
    chapter: 23,
    section_order: 1,
    section_title: 'A Alegoria das Duas Irmãs Oolá e Oolibá: A Obsessão por Alianças e a Retribuição pelas Mãos dos Amantes',
    verse_range: '1-49',
    biblical_text: 'Palavra do Senhor revelando a parábola de duas mulheres, filhas da mesma mãe, que se prostituíram no Egito desde a juventude: a mais velha chamava-se Oolá (representando Samaria) e a mais nova Oolibá (representando Jerusalém); ambas tornaram-se esposas de Deus e geraram filhos e filhas; contudo, Oolá apaixonou-se pelos assírios, oficiais nobres trajados de azul, cavaleiros montados em corcéis, contaminando-se com todos os seus ídolos; por isso o Senhor a entregou nas mãos dos próprios amantes assírios, que descobriram a sua vergonha, levaram seus filhos e a executaram pela espada; sua irmã Oolibá presenciou tudo, mas corrompeu-se ainda mais em suas paixões desregradas e idolatria desmedida; apaixonou-se pelas imagens de comandantes caldeus desenhadas na parede com tinta vermelha e faixas na cabeça, enviando mensageiros à Caldeia para atraí-los ao seu leito de amores; contaminada por eles, sua alma acabou alienando-se desgostosa; o Senhor declara que suscitará contra Oolibá todos os seus antigos amantes babilônios e assírios com carros, rodas e multidão de povos armados de escudos e capacetes para executarem o julgamento com fúria; seus tesouros serão despojados e seus adornos retirados; encerra afirmando que extirpará a lubricidade da terra para que todas as nações aprendam a não imitar a sua infidelidade.',
    exposition: 'Ezequiel 23 amplia o motivo profético das irmãs siamesas da infidelidade (Oolá = \'sua própria tenda\'; Oolibá = \'minha tenda está nela\'). A linguagem plástica e contundente desmascara a fascinação mórbida da diplomacia régia por imagens imperiais exóticas e confederações militares, demonstrando que a segurança nacional fundada em concessões éticas e sincretismo espiritual resulta na destruição imposta pelos próprios parceiros de conveniência.',
    life_application: 'Não se deixe deslumbrar pelo brilho de propostas escusas, aparências de poder mundano ou soluções que exijam concessões aos seus valores e princípios. Mantenha sua integridade e lealdade a Deus, lembrando que alianças fundadas na conveniência desonesta terminam em frustração e desilusão.'
  },
  {
    book: 'Ezequiel',
    chapter: 24,
    section_order: 1,
    section_title: 'A Panela Enferrujada no Fogo e o Sinal do Luto Silencioso: A Queda do Santuário e a Morte da Esposa do Profeta',
    verse_range: '1-27',
    biblical_text: 'No nono ano, no décimo mês, aos dez dias do mês, a palavra do Senhor ordena a Ezequiel registrar a data exata daquele mesmo dia, pois o rei da Babilônia iniciara o cerco contra Jerusalém; profetiza a parábola da panela fervente: ponha a panela ao fogo, deite-lhe água e junte nela pedaços nobres de carne (coxas e espáduas) e ossos selecionados, fervendo até que a ferrugem incrustada se desprenda; \'Ai da cidade sanguinária! Da panela cuja ferrugem está nela e a sua ferrugem não sai dela!\'; por não ter coberto o sangue derramado com terra, a panela será posta vazia sobre as brasas para que o bronze se aqueça e a imundícia e a ferrugem sejam totalmente consumidas pelo fogo; em seguida, o Senhor transmite uma advertência comovente a Ezequiel: tirará de repente, com um só golpe, o encanto e a delícia dos seus olhos (sua amada esposa); todavia, o profeta é expressamente proibido de prantear, chorar, derramar lágrimas, soltar o turbante ou comer o pão dos enlutados; à tarde sua esposa falece e pela manhã Ezequiel cumpre fielmente o mandado divino; o povo perplexo indaga o significado daquela atitude inusitada; o profeta revela que Deus profanará o Seu santuário, a glória da força de Israel e a delícia dos seus olhos; os filhos e filhas cairão pela espada e a população fará exatamente como Ezequiel fez: não farão luto exterior, mas definharão em suas iniquidades gemendo em silêncio uns para os outros; no dia da chegada de um fugitivo com a notícia da queda, a boca de Ezequiel se abrirá e ele não mais ficará mudo.',
    exposition: 'Ezequiel 24 encerra solenemente a primeira metade do livro combinando a precisão cronológica do cerco imperial com a mais dramática ação simbólica biográfica da literatura profética. A panela purificada pelo fogo sem água ilustra a esterilização judicial de Jerusalém, enquanto a morte trágica da esposa de Ezequiel sem os ritos sociais de luto expressa a magnitude inenarrável da catástrofe nacional: o choque do colapso do templo amado ultrapassará as possibilidades convencionais da lamentação fúnebre.',
    life_application: 'Reconheça que as maiores perdas e transições da vida demandam sobriedade, serenidade interior e firmeza moral para sustentar os que estão ao redor. Confie na soberania e no conforto de Deus mesmo nos dias de luto e provação profunda, sabendo que a dor não terá a última palavra sobre a sua caminhada.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 19 a 24 de Ezequiel...');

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

  runTransaction(ezequiel19_24Data);
  console.log(`Concluído com sucesso! ${ezequiel19_24Data.length} seções inseridas.`);
}

seed();
