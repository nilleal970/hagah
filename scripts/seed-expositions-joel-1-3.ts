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

const joel1_3Data: ExpositionSeed[] = [
  {
    book: 'Joel',
    chapter: 1,
    section_order: 1,
    section_title: 'A Devastação dos Gafanhotos e o Colapso da Oferta: A Convocação ao Jejum Sagrado e o Clamor na Seca',
    verse_range: '1-20',
    biblical_text: 'Palavra do Senhor dirigida a Joel, filho de Petuel; convoca anciãos e todos os moradores da terra a considerarem se acontecimento semelhante ocorrera nos seus dias ou nos dias de seus antepassados, ordenando que transmitam a memória de geração em geração; descreve a devastação agrária em quatro invasões sucessivas: o que a lagarta cortadora deixou foi consumido pelo gafanhoto migrador, o que restou deste foi devorado pelo gafanhoto saltador, e as sobras foram aniquiladas pelo gafanhoto destruidor; clama aos ébrios para que chorem pela perda do mosto doce tirado de suas bocas; uma nação poderosa e inumerável com dentes de leão invadiu a terra, assolando a videira e descascando os ramos da figueira até expor a brancura da madeira; a comunidade pranteia como noiva vestida de luto pela morte do esposo da mocidade; a oferta de cereais e a libação de vinho foram interrompidas no templo do Senhor, enlutando os ministros do altar; os campos estão desolados, o trigo destruído, o azeite escasso e os lavradores envergonhados perante árvores frutíferas secas, pois a alegria se dissipou entre o povo; os sacerdotes são chamados a vestir pano de saco, convocar jejum sagrado e reunir a liderança no templo para clamar a Deus diante da aproximação do Dia do Senhor; sementes apodrecem sob o solo árido, o gado geme desorientado sem pastagem e as labaredas consomem a vegetação, clamando até os animais selvagens pela intervenção do Criador.',
    exposition: 'Joel 1 articula a catástrofe ecológica da praga de gafanhotos como espelho forense e prelúdio do Dia do Senhor (Yom Yahweh). A supressão das oferendas litúrgicas diárias desmantela a autossuficiência do ritualismo formal, demonstrando que a vida do culto está organicamente entrelaçada com a fidelidade ética e a bênção da criação, convocando os líderes a um quebrantamento genuíno que transcende formalidades institucionais.',
    life_application: 'Aprenda a reconhecer nas crises, perdas e momentos de escassez um chamado salutar para reavaliar prioridades e atitudes. Una-se aos outros em humildade e reflexão sincera, lembrando que a vulnerabilidade humana é solo fértil para reencontrar valores essenciais e buscar a restauração interior.'
  },
  {
    book: 'Joel',
    chapter: 2,
    section_order: 1,
    section_title: 'O Alarme em Sião e o Rasgar do Coração: A Restauração da Terra e o Derramamento do Espírito',
    verse_range: '1-32',
    biblical_text: 'Ordem para tocar a trombeta em Sião e fazer soar o alarme no monte santo, pois o Dia do Senhor vem e está iminente: tempo de trevas densas, névoa espessa e escuridão; avança um exército disciplinado e implacável que consome a terra como fogo ardente, transformando paisagens verdejantes semelhantes ao Éden em desertos desolados; marcham com ímpeto veloz, escalam muralhas sem romper fileiras e penetram pelas janelas como ladrões, estremecendo a terra e escurecendo o sol e as estrelas diante da voz soberana do Senhor; contudo, Deus faz um apelo compassivo: \'Convertei-vos a mim de todo o vosso coração, com jejuns, choro e pranto; rasgai o vosso coração, e não as vossas vestes, e convertei-vos ao Senhor vosso Deus, porque ele é misericordioso, compassivo, tardio em irar-se e grande em benignidade\'; convoca assembleia sagrada reunindo crianças, anciãos e noivos para que os sacerdotes supliquem entre o pórtico e o altar pelo livramento do povo; o Senhor responde com zelo compassivo: promete fartura de cereal, vinho e azeite, afasta o exército opressor e restitui integralmente os anos consumidos pelas pragas de gafanhotos; em seguida, revela a célebre promessa escatológica: derramará o Seu Espírito sobre toda a humanidade, de modo que filhos, filhas, jovens, anciãos, servos e servas profetizarão e terão sonhos e visões espirituais, operando prodígios cósmicos no céu e na terra, assegurando a salvação a todo aquele que invocar o nome do Senhor.',
    exposition: 'O capítulo 2 une o terror marcial da invasão à revelação mais ampla da graça restauradora no cânon profético. O imperativo de rasgar o coração em vez das vestes estabelece o primado da autenticidade ontológica sobre a encenação religiosa externa; a promessa do derramamento universal do Ruach desconstrói privilégios de casta, gênero ou faixa etária, democratizando a comunhão direta com o Criador e inaugurando a dispensação da invocação salvífica universal.',
    life_application: 'Não confunda aparências religiosas ou gestos exteriores com arrependimento e transformação verdadeira de vida. Acolha com fé o perdão renovador de Deus, permitindo que a presença vivificadora do Espírito guie suas atitudes diárias com sensibilidade, justiça e generosidade.'
  },
  {
    book: 'Joel',
    chapter: 3,
    section_order: 1,
    section_title: 'O Vale de Josafá e a Foice da Colheita: A Vindicação dos Povos e a Morada Perpétua em Sião',
    verse_range: '1-21',
    biblical_text: 'O Senhor anuncia que, nos dias da restauração de Judá e Jerusalém, congregará todas as nações no vale de Josafá (O Senhor Julga) para julgá-las pelo tratamento dispensado ao Seu povo e à Sua herança, a quem dispersaram dividindo a terra sagrada; denuncia os povos costeiros de Tiro, Sidom e da Filístia por terem comercializado jovens israelitas, saqueado os tesouros do templo e vendido os filhos de Sião aos gregos para afastá-los de suas fronteiras; Deus garante retribuir essa iniquidade e desafia ironicamente os povos à batalha: \'Proclamai isto entre as nações: Preparai a guerra; forjai espadas das vossas relhas de arados e lanças das vossas foices; diga o fraco: Eu sou forte!\'; as nações reúnem-se no vale de Josafá onde o tribunal divino está assentado; a ordem celestial manda lançar a foice porque a colheita da maldade humana transbordou; multidões aglomeram-se no vale da Decisão com o firmamento escurecendo perante a voz do Senhor que ruge de Sião; todavia, o Senhor é refúgio seguro e fortaleza para o Seu povo; o oráculo conclui com o quadro idílico da paz eterna: os montes destilarão mosto, as colinas fluirão leite, os ribeiros secos encher-se-ão de águas puras e uma fonte perene brotará da Casa do Senhor para regar a terra outrora árida, habitando o Senhor perpetuamente em Sião com Seu povo reconciliado.',
    exposition: 'Joel 3 conclui a mensagem profética no anfiteatro judicial do vale de Josafá (vale da Decisão). A inversão provocativa das relhas transformadas em espadas denuncia a insensatez do militarismo imperialista que explora vidas humanas como mercadoria; a teofania culmina na restauração ecológica e pactual definitiva sob a morada perene de Deus em Sião, reafirmando que o veredito da história pertence à justiça divina.',
    life_application: 'Guarde a convicção serena de que atos de opressão, exploração e desonestidade não prevalecerão indefinidamente perante a justiça superior de Deus. Edifique sua trajetória pessoal e profissional em princípios de paz e integridade, descansando na segurança inabalável do amparo do Criador.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Joel 1-3...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'joel' OR 
      book = 'Joel'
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
      console.log(`✓ Inserido Joel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(joel1_3Data);
  console.log(`Concluído com sucesso! ${joel1_3Data.length} seções inseridas.`);
}

seed();
