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

const malaquiasData: ExpositionSeed[] = [
  {
    book: 'Malaquias',
    chapter: 1,
    section_order: 1,
    section_title: 'O Amor Soberano e o Repúdio às Ofertas Maculadas: O Desprezo ao Altar e o Nome Reverenciado entre as Nações',
    verse_range: '1-14',
    biblical_text: 'Sentença da palavra do Senhor dirigida a Israel por intermédio de Malaquias; Deus abre o diálogo afirmando Seu amor imutável pelo povo, que questiona de forma cética como esse afeto se manifestou; o Senhor lembra a eleição de Jacó perante Esaú e o abatimento das montanhas de Edom perante sua presunção; em seguida, confronta diretamente a classe sacerdotal: se Ele é pai e senhor, onde estão a honra e o temor devidos? Os líderes indagam como desprezaram o Seu nome, sendo expostos por oferecerem pão imundo e animais cegos, coxos e enfermos sobre o altar de sacrifícios; o profeta desafia a apresentarem tais dádivas degradadas ao governador civil persa para testar se ele as aceitaria com agrado; lamenta que não haja quem feche as portas do templo para cessar o fogo inútil; contudo, proclama a universalidade do culto autêntico: do nascente ao poente o nome divino será reverenciado entre os povos gentílicos com incenso puro, enquanto a liderança de Jerusalém profana a mesa chamando o serviço sagrado de fardo cansativo; sela a condenação contra o trapaceiro que possui animal saudável no rebanho, mas dedica ao Altíssimo algo defeituoso, afirmando o Senhor ser um Grande Rei cujo nome é temível entre as nações.',
    exposition: 'Malaquias 1 estrutura o método disputativo pós-exílico confrontando a rotinização degradada do culto religioso. Ao expor a mesquinharia que reservava ofertas maculadas para o altar sagrado — algo que seria inaceitável nas cortes seculares —, o profeta desmascara a hipocrisia de um sacerdócio profissionalizado e indiferente; o contraste com a adoração universal dos gentios afirma que a honra de Javé independe do monopólio cúltico de Jerusalém, reivindicando consagração com integridade moral e substancial.',
    life_application: 'Dedique o melhor de sua vida, talentos e energias em tudo o que realizar para Deus e para o bem do próximo, sem oferecer sobras ou atitudes desleixadas. Cuide para que a rotina diária não enfraqueça o seu zelo ético, tratando compromissos e deveres nobres com a reverência e o respeito que eles merecem.'
  },
  {
    book: 'Malaquias',
    chapter: 2,
    section_order: 1,
    section_title: 'A Aliança Rompida de Levi e as Fraudes Familiares: O Respeito à Esposa da Juventude e a Rejeição da Falsidade',
    verse_range: '1-17',
    biblical_text: 'O Senhor dirige uma severa advertência judicial aos sacerdotes: se não ouvirem nem decidirem no íntimo dar honra ao Seu nome, enviará maldição transformando suas bênçãos em opróbrio por descumprirem a vocação; relembra a memória da aliança com a tribo sacerdotal de Levi como um pacto sagrado de vida e paz, marcado pelo respeito santo e pelo ensino da verdade nos lábios sem perversidade; o sacerdote deveria ser o mensageiro do Senhor instruindo com sabedoria, mas desviaram-se do caminho fazendo muitos tropeçarem na instrução e quebrando o pacto de Levi; em seguida, repreende a deslealdade civil e familiar: Judá quebrou a aliança profanando o santuário ao casar-se com pessoas ligadas a cultos idolátricos; choram e cobrem o altar de lágrimas lamentando que suas ofertas não sejam acolhidas com favor divino, perguntando a causa; o profeta revela com clareza: o Senhor foi testemunha solene entre o homem e a esposa da sua mocidade com quem agiu com deslealdade, embora ela fosse sua companheira e mulher de aliança; afirma que o Criador os fez um só em busca de descendência nobre; ordena que guardem seus espíritos e não cometam traição, repudiando categoricamente a dissolução desleal dos laços nupciais e a violência camuflada em vestes exteriores; encerra repreendendo aqueles que cansam o Senhor com discursos céticos dizendo que os perversos agradam a Deus ou perguntando com ironia onde reside o Deus da justiça.',
    exposition: 'O capítulo 2 entrelaça a fidelidade litúrgica à retidão ética no âmbito doméstico e comunitário. A lembrança do sacerdócio levítico original estabelece o padrão da liderança fundamentada na retidão moral e na instrução verdadeira; a denúncia da quebra desleal dos pactos conjugais fundamenta a dignidade do matrimônio na aliança sagrada diante do Criador, proclamando que a injustiça relacional praticada dentro do lar invalida categoricamente qualquer manifestação litúrgica nos altares públicos.',
    life_application: 'Honre a palavra empenhada, mantendo lealdade, cuidado e respeito sincero em seus compromissos e nos relacionamentos familiares íntimos. Não permita que a quebra de confiança ou o desgaste da rotina justifiquem a frieza e a desonestidade, lembrando que a integridade perante Deus começa na fidelidade com o próximo dentro do próprio lar.'
  },
  {
    book: 'Malaquias',
    chapter: 3,
    section_order: 1,
    section_title: 'O Fogo do Ourives e as Janelas dos Céus Abertas: O Acerto das Ofertas e o Livro de Memórias dos Justos',
    verse_range: '1-18',
    biblical_text: 'O Senhor anuncia que enviará o Seu mensageiro para preparar o caminho diante d\'Ele; de repente virá ao Seu templo o Senhor a quem buscam e o Mensageiro da aliança a quem desejam; contudo, quem poderá suportar o dia da Sua chegada e quem subsistirá quando Ele Se manifestar? Ele será como o fogo purificador de quem refina metais e como a lixívia forte de lavandeiros; assentar-Se-á refinando e purificando os filhos de Levi para que tragam ofertas de justiça aceitáveis perante o Senhor como nos tempos antigos; aproximar-Se-á para julgar com prontidão feiticeiros, adúlteros, juradores falsos e aqueles que defraudam o salário do trabalhador e oprimem a viúva, o órfão e o forasteiro sem O temer; assegura a estabilidade da aliança: \'Eu sou o Senhor e não mudo; por isso vós, ó filhos de Jacó, não sois consumidos\'; convoca o povo ao retorno e confronta a fraude comunitária: interrogado em que roubaram a Deus, responde claramente: nos dízimos e nas ofertas alçadas; convoca a trazerem todos os recursos aos celeiros para que haja sustento na Sua Casa, desafiando a colocá-l\'O à prova para verem se não abrirá as janelas dos céus e derramará bênçãos sem medida, repreendendo a praga consumidora da terra e tornando a nação aprazível diante dos povos; confronta as palavras insolentes que chamavam o serviço divino de inútil diante do sucesso dos soberbos; em contrapartida, os que temiam ao Senhor conversaram entre si com reverência, e Deus prestou atenção escrevendo perante Si um livro de memórias para os que guardam e estimam o Seu nome; e Deus assegura com afeto que eles serão o Seu tesouro particular no dia em que agir, discernindo-se claramente entre o justo e o ímpio, entre quem serve a Deus e quem não O serve.',
    exposition: 'Malaquias 3 une o advento purificador do mensageiro divino à exigência da justiça distributiva e financeira no seio da teocracia. A retenção das contribuições é classificada juridicamente como apropriação indevida dos recursos sagrados que mantinham os ministros e os vulneráveis do templo; o desafio da prova da bênção desfaz a mesquinharia humana sob a abundância soberana da providência, enquanto o memorial celestial preserva a identidade imperecível do remanescente ético no meio da descrença generalizada.',
    life_application: 'Pratique a generosidade consciente e a honestidade material, devolvendo e partilhando recursos com gratidão e responsabilidade social. Não se deixe contagiar pelo cinismo dos que julgam que a retidão é em vão, guardando a convicção de que sua perseverança e lealdade a Deus estão devidamente registradas e amparadas sob o cuidado do Criador.'
  },
  {
    book: 'Malaquias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Sol da Justiça com Cura em Suas Asas e a Memória de Horebe: A Fornalha dos Soberbos e o Ministério Restaurador de Elias',
    verse_range: '1-6',
    biblical_text: 'O capítulo proclama solenemente a chegada do dia de julgamento ardendo intensamente como uma fornalha, no qual todos os soberbos e os que praticam a impiedade serão consumidos como restolho seco, sem que lhes reste raiz nem ramo algum; em contrapartida radiante, ergue-se a promessa messiânica fundamental: \'Para vós outros, porém, que temeis o meu nome, nascerá o Sol da Justiça, trazendo cura sob as suas asas\'; e os justos sairão e saltarão de alegria como bezerros soltos da estrebaria, pisando os despojos dos ímpios que se tornarão pó sob seus pés no dia que o Senhor preparar; ordena firmemente que se lembrem da Lei de Moisés, Seu servo, com os mandamentos e estatutos promulgados em Horebe para a instrução de todo o Israel; e encerra todo o cânon profético veterotestamentário com o majestoso anúncio do precursor: \'Eis que eu vos enviarei o profeta Elias, antes que venha o grande e temível Dia do Senhor; ele converterá o coração dos pais aos filhos e o coração dos filhos aos seus pais, para que eu não venha e fira a terra com maldição total\'.',
    exposition: 'Malaquias 4 encerra magistralmente o ciclo profético dos Doze e de todo o Antigo Testamento. A metáfora radiante do \'Sol da Justiça\' une a luminosidade curadora da graça à erradicação final da arrogância predatória; ao conectar a rememoração da Torá mosaica de Horebe ao envio escatológico de Elias, o texto tece a ponte canônica indelével entre a aliança da Lei e a esperança messiânica de regeneração afetiva e familiar, fechando a revelação profética com o apelo imperativo à reconciliação intergeracional como antídoto contra a maldição da terra.',
    life_application: 'Viva com o coração atento e ancorado na esperança de um futuro transformado pela justiça e pelo amor de Deus. Seja um agente ativo de reconciliação e restauração de pontes entre as gerações na sua própria família e meio social, permitindo que a luz da verdade traga cura, afeto genuíno e harmonia em todas as suas relações.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Malaquias 1-4...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'malaquias' OR 
      book = 'Malaquias'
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

  runTransaction(malaquiasData);
  console.log(`Concluído com sucesso! ${malaquiasData.length} seções inseridas.`);
}

seed();
