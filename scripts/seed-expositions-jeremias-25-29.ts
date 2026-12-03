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

const jeremias25_29Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 25,
    section_order: 1,
    section_title: 'Os Setenta Anos de Cativeiro e o Cálice da Indignação: A Soberania sobre as Nações e o Rugido do Criador',
    verse_range: '1-38',
    biblical_text: 'No quarto ano do rei Jeoaquim, Jeremias lembra à população que há vinte e três anos vinha admoestando o povo com persistência matutina sem ser ouvido; o Senhor anuncia que convocará as famílias do norte com Nabucodonosor, Seu servo providencial, para assolar a terra inteira silenciando o som da mó e a luz das lâmpadas; fixa o tempo da desolação: \'Toda esta terra virá a ser uma ruína e um espanto; e estas nações servirão ao rei da Babilônia durante setenta anos\'; cumprido esse tempo, a própria Babilônia prestará contas de sua iniquidade; o Senhor entrega a Jeremias o cálice do vinho da ira para fazer beber Jerusalém, Faraó, os reis dos filisteus, de Edom, Moabe, Amom, Tiro, Sidom, Arábia, Elão e dos medos, culminando no rei de Sesaque (Babilônia); proclama o rugido solene do Criador desde o Seu santo monte e a tempestade que avança de nação em nação até os confins da terra.',
    exposition: 'Jeremias 25 constitui o eixo cronológico e temático central do livro. A fixação cabal dos setenta anos de exílio introduz uma teologia bíblica da temporalidade providencial, enquanto a taça da ira oferecida universalmente às potências mundiais demonstra que Nabucodonosor atua como instrumento ministerial temporário, sujeito ele próprio ao juízo ético soberano de Deus.',
    life_application: 'Compreenda que a história e os acontecimentos mundiais estão sob o governo soberano de Deus, que estabelece limites definidos para tempos de aflição. Confie na fidelidade do Senhor e mantenha a serenidade, sabendo que nenhuma injustiça escapa ao juízo reto do Criador.'
  },
  {
    book: 'Jeremias',
    chapter: 26,
    section_order: 1,
    section_title: 'O Tribunal no Templo e a Memória de Miqueias: O Apelo dos Anciãos e o Martírio de Urias',
    verse_range: '1-24',
    biblical_text: 'No início do reinado de Jeoaquim, o Senhor ordena a Jeremias pôr-se no átrio do templo e falar a todas as cidades de Judá sem omitir uma só palavra; adverte que se não ouvirem a instrução profética, Deus fará daquele templo uma ruína como Siló e da cidade motivo de maldição; sacerdotes, falsos profetas e o povo prendem Jeremias exigindo sua pena de morte; ouvindo o clamor, os príncipes de Judá sobem do palácio e instalam o tribunal à entrada da porta Nova; o profeta defende-se serenamente afirmando que o Senhor o enviou, conclamando a comunidade a emendar seus caminhos e colocando-se nas mãos deles para fazerem o que parecer justo, advertindo que o sangue inocente trará culpa irreparável; os príncipes e anciãos intervêm a seu favor citando o precedente do profeta Miqueias de Moresete nos dias de Ezequias que anunciou a aragem de Sião sem ser executado; o texto registra o contraste trágico do profeta Urias, extraditado do Egito e executado pela espada do tirano Jeoaquim, enquanto Aicão, filho de Safã, protege Jeremias da multidão.',
    exposition: 'O capítulo 26 contrapõe a intolerância da burocracia sacerdotal e dos falsos profetas à prudência jurídica dos magistrados civis. A memória jurisprudencial da profecia de Miqueias estabelece a legitimidade do discurso profético crítico, enquanto o assassinato covarde de Urias ilustra o alto custo existencial enfrentado por aqueles que proclamam a verdade perante cortes autoritárias.',
    life_application: 'Mantenha a coragem moral para sustentar convicções justas, mesmo quando for confrontado por pressões institucionais ou ameaças abertas. Valorize precedentes de sensatez e procure ser como aqueles que defendem e protegem os perseguidos injustamente.'
  },
  {
    book: 'Jeremias',
    chapter: 27,
    section_order: 1,
    section_title: 'Os Jugos de Madeira e a Servidão a Nabucodonosor: O Mandado aos Emissários e o Alerta contra Ilusões',
    verse_range: '1-22',
    biblical_text: 'No princípio do reinado de Zedequias, o Senhor manda Jeremias fazer para si correias e jugos de madeira e colocá-los sobre o próprio pescoço; ordena enviar mensagens aos reis de Edom, Moabe, Amom, Tiro e Sidom por meio dos embaixadores que vieram a Jerusalém, proclamando que o Criador, com Seu grande poder e braço estendido, deu a terra a quem Lhe pareceu conveniente, colocando todas aquelas nações sob o domínio de Nabucodonosor, servo de Deus, inclusive os animais do campo; adverte que a nação que não submeter seu pescoço ao jugo caldeu será punida com espada, fome e peste; exorta a não darem ouvidos a seus adivinhos, sonhadores e astrólogos que prometiam imunidade; dirige-se expressamente ao rei Zedequias e aos sacerdotes de Jerusalém, alertando para não crerem nos profetas que diziam que os vasos sagrados levados para a Babilônia retornariam depressa, declarando que até os utensílios remanescentes serão levados até o dia da visitação divina.',
    exposition: 'Jeremias 27 emprega o jugo sobre a cerviz do profeta como memorial dramático de submissão geopolítica providencial. O texto redefine o conceito de patriotismo: a resistência militar nacionalista cega contra o império babilônico é diagnosticada como insubordinação à pedagogia histórica de Deus, exigindo realismo e aceitação do jugo babilônico para preservar a existência física do povo.',
    life_application: 'Não confie em discursos ufanistas ou conselhos fáceis que incentivam atitudes imprudentes em momentos de crise severa. Tenha maturidade para reconhecer as consequências de erros históricos e adote medidas realistas e responsáveis para preservar a vida e o futuro.'
  },
  {
    book: 'Jeremias',
    chapter: 28,
    section_order: 1,
    section_title: 'O Confronto com Hananias e o Jugo de Ferro: O Otimismo Enganoso e a Morte do Falso Profeta',
    verse_range: '1-17',
    biblical_text: 'No mesmo ano, Hananias, filho de Azur, profeta de Gibeão, dirige-se publicamente a Jeremias no templo, perante os sacerdotes e o povo, declarando que o Senhor quebrara o jugo babilônico e que dentro de dois anos exatos traria de volta todos os vasos sagrados e o rei Jeconias com os cativos; Jeremias responde que oxalá assim fosse e que o Senhor confirmasse tais palavras, mas lembra que os profetas verdadeiros da antiguidade profetizaram contra muitas terras guerras, fomes e pestes, e apenas quando a palavra de paz se cumpre é que o profeta é reconhecido como enviado do Senhor; com violência dramática, Hananias arranca o jugo de madeira do pescoço de Jeremias e quebra-o diante de todos reafirmando sua promessa; Jeremias retira-se em silêncio, mas a palavra do Senhor volta a ele ordenando dizer a Hananias: \'Quebraste jugos de madeira, mas em seu lugar fizeste jugos de ferro\'; o Senhor revela que Hananias fez o povo confiar em mentira e profetiza sua morte dentro daquele mesmo ano por ter pregado rebelião contra Deus; dois meses depois, no sétimo mês, Hananias morre.',
    exposition: 'O capítulo 28 encena o choque paradigmático entre a profecia canônica e o populismo religioso patriótico. A quebra teatral do jugo de madeira por Hananias expõe a sedução da mentira que agrada multidões, enquanto a resposta divina do \'jugo de ferro\' e a execução do falso profeta atestam a severidade com que Deus julga a manipulação da esperança pública.',
    life_application: 'Desconfie de promessas simplistas que oferecem soluções mágicas ou alívios imediatos sem exigir mudança de comportamento ou responsabilidade moral. Busque a verdade sólida, sabendo que a integridade e a paciência prevalecem sobre ilusões passageiras.'
  },
  {
    book: 'Jeremias',
    chapter: 29,
    section_order: 1,
    section_title: 'A Carta aos Exilados e os Planos de Paz: O Estabelecimento na Terra Estranha e o Resgate com Esperança',
    verse_range: '1-32',
    biblical_text: 'Jeremias envia uma carta de Jerusalém ao restante dos anciãos, sacerdotes, profetas e todo o povo exilado na Babilônia pelas mãos de Elasa e Gemarias; a instrução divina subverte as expectativas: \'Edificai casas e habitai nelas; plantai pomares e comei o seu fruto; tomai mulheres e gerai filhos e filhas; multiplicai-vos ali e não diminuais; procurai a paz da cidade para onde vos fiz desterrar e orai por ela ao Senhor, porque na sua paz vós tereis paz\'; adverte contra os profetas enganadores no exílio que alimentavam sonhos falsos; estabelece a promessa solene: \'Logo que se cumprirem para a Babilônia setenta anos, atentar-se-á para vós e cumprirei a minha boa palavra trazendo-vos de volta; pois eu sei os planos que tenho para vós, diz o Senhor, planos de paz e não de mal, para vos dar um futuro e uma esperança\'; assegura que quando O buscarem de todo o coração serão encontrados e terão o cativeiro restaurado; profetiza a desolação dos que permaneceram em Jerusalém sob Zedequias e condena os conspiradores Acabe, Zedequias e Semaías de Neelão.',
    exposition: 'Jeremias 29 articula o documento fundacional da vida na diáspora. Ao orientar os judeus a se integrarem produtivamente e intercederem pelo bem-estar da metrópole imperial pagã, a fé é emancipada do solo sagrado territorial; a garantia dos planos divinos de paz (shalom) sustenta a comunidade cativa na expectativa paciente de um retorno assegurado pela fidelidade de Deus.',
    life_application: 'Floresça onde você estiver plantado, mesmo em circunstâncias que não correspondam ao seu ideal de conforto. Dedique-se com honestidade ao trabalho, edifique sua família e promova a paz no ambiente social ao seu redor, descansando na certeza de que Deus conduz o seu futuro com propósitos de paz e esperança.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 25 a 29 de Jeremias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Jeremias' OR book = 'Jeremias') AND chapter = ?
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
      console.log(`✓ Inserido Jeremias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(jeremias25_29Data);
  console.log(`Concluído com sucesso! ${jeremias25_29Data.length} seções inseridas.`);
}

seed();
