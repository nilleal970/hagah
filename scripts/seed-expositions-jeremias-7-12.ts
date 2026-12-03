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

const jeremias7_12Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 7,
    section_order: 1,
    section_title: 'O Sermão do Templo e a Ilusão do Santuário: A Memória de Siló e a Abominação de Tofete',
    verse_range: '1-34',
    biblical_text: 'O profeta põe-se à porta da casa do Senhor convocando os adoradores de Judá a emendarem seus caminhos; denuncia a confiança enganosa em slogans repetitivos que proclamam \'Templo do Senhor, Templo do Senhor\', enquanto roubam, matam, adulteram e oprimem o estrangeiro, a viúva e o órfão, transformando a casa divina em covil de salteadores; desafia a comunidade a visitar o santuário arruinado de Siló para testemunhar o que Deus fez ao local de Seu primeiro tabernáculo pela iniquidade do povo; adverte que nem mesmo a intercessão do profeta será ouvida, pois famílias inteiras fabricam bolos para a rainha dos céus; condena os altares de Tofete no vale de Ben-Hinom, onde queimavam filhos e filhas, anunciando que aquele vale será chamado Vale da Matança, tornando-se cemitério a céu aberto desprovido de sepulturas.',
    exposition: 'Jeremias 7 desmantela o dogma da inviolabilidade de Sião. A idolatria e a injustiça social não podem ser acobertadas por rituais sacrif Commons ou pela sacralidade espacial de uma edificação; a memória pedagógica da destruição de Siló fundamenta a verdade inegociável de que Deus jamais será refém de estruturas religiosas quando a ética da aliança for violada.',
    life_application: 'Não use práticas ou ambientes religiosos como escudo para justificar atitudes incorretas no cotidiano. Lembre-se de que a integridade prática, a justiça com o próximo e a sincera obediência a Deus possuem valor infinitamente superior a aparências formais.'
  },
  {
    book: 'Jeremias',
    chapter: 8,
    section_order: 1,
    section_title: 'A Sabedoria das Aves e a Cegueira dos Escribas: O Falso Ensino e a Ausência de Bálsamo em Gileade',
    verse_range: '1-22',
    biblical_text: 'Retrato solene da violação dos sepulcros dos monarcas e sacerdotes de Judá, cujos ossos serão espalhados sob o sol e a lua a quem adoraram; contrasta a irracionalidade do povo com a ordem biológica instintiva da cegonha, da rola, da andorinha e do grou, que conhecem com exatidão o tempo de sua migração; desmascara a arrogância dos que se proclamam sábios enquanto a pena fraudulenta dos escribas transforma a lei em falsidade; líderes e sacerdotes mostram-se gananciosos e curam as feridas do povo superficialmente declarando paz onde reina destruição; a colheita murcha sem uvas nem figos perante o avanço dos cavalos invasores vindos de Dã; o profeta desfaz-se em lamentos pelo sofrimento da filha do seu povo, indagando angustiado: \'Porventura não há bálsamo em Gileade? Não há ali médico? Por que não se realizou a cura da filha do meu povo?\'.',
    exposition: 'Jeremias 8 desenvolve uma contundente crítica hermenêutica contra a manipulação textual praticada por burocratas religiosos (\'a pena falsa dos escribas\'). A incapacidade do povo de retornar após tropeçar é contrastada com o instinto de preservação da fauna migratória, culminando na dor existencial do profeta diante de uma enfermidade espiritual autoimposta que recusa os remédios da graça.',
    life_application: 'Tenha zelo com a verdade e não manipule ensinamentos ou princípios éticos em benefício de conveniências pessoais. Procure a cura honesta para suas falhas espirituais e emocionais, acolhendo o socorro genuíno que vem de Deus sem recorrer a maquiagens superficiais.'
  },
  {
    book: 'Jeremias',
    chapter: 9,
    section_order: 1,
    section_title: 'A Fonte de Lágrimas e o Saber que Verdadeiramente Importa: A Deslealdade entre Irmãos e o Conhecer a Deus',
    verse_range: '1-26',
    biblical_text: 'O profeta anseia que sua cabeça fosse uma fonte caudalosa de águas e seus olhos mananciais inesgotáveis de lágrimas para chorar dia e noite os mortos do seu povo; expressa o desejo de um abrigo solitário no deserto para se afastar da comunidade de traidores cuja língua é arco retesado para a mentira; adverte que cada irmão arma ciladas e cada amigo anda caluniando, ensinando a própria língua a mentir e recusando conhecer ao Senhor; o Deus providente refina a nação no crisol do juízo; convoca as pranteadeiras profissionais para entoarem lamentos sobre as ruínas de Sião; pronuncia o solene princípio ético da revelação: \'Não se glorie o sábio na sua sabedoria, nem o forte na sua força, nem o rico nas suas riquezas; mas o que se gloriar, glorie-se nisto: em me conhecer e entender, que eu sou o Senhor que pratico a benignidade, o juízo e a justiça na terra; porque destas coisas me agrado\'.',
    exposition: 'O capítulo 9 expõe a corrosão dos tecidos relacionais mais básicos provocada pela mentira generalizada. No centro do caos social e emocional, ergue-se a definição máxima da glória humana: o desarmamento do orgulho intelectual, militar e econômico em favor do conhecimento experiencial do caráter de Deus, fundado em lealdade (hesed), retidão (mishpat) e justiça (tsedaqah).',
    life_application: 'Não baseie sua autoimagem ou valor próprio no intelecto, na força física ou em recursos financeiros acumulados. Faça da intimidade sincera com Deus e da prática da justiça e da bondade o principal propósito e orgulho da sua vida.'
  },
  {
    book: 'Jeremias',
    chapter: 10,
    section_order: 1,
    section_title: 'O Espantalho no Pepinal e o Rei Eterno: A Fragilidade dos Troncos Dourados e a Oração do Caminho Humano',
    verse_range: '1-25',
    biblical_text: 'Advertência solene à casa de Israel para não aprender o costume das nações nem se aterrorizar com os sinais astrológicos dos céus; desmistifica os ídolos pagãos como troncos cortados na floresta pelo carpinteiro, enfeitados com prata de Társis e ouro de Ufaz, fixados com martelo e pregos para não balançarem; declara que são como um espantalho no pepinal que não pode falar nem andar, tendo de ser carregado sem poder praticar nem o mal nem o bem; proclama em sublime contraste: \'Ninguém há semelhante a ti, ó Senhor; grande és e grandioso o teu nome em poder; quem não te temeria, ó Rei das nações?\'; o Senhor é o Deus verdadeiro, o Deus vivo e o Rei eterno perante cujo furor a terra treme; conclui com a reflexiva confissão de Jeremias: \'Eu sei, ó Senhor, que não é do ser humano o seu caminho, nem cabe ao homem que caminha o dirigir os seus próprios passos\', suplicando disciplina moderada sem indignação aniquiladora.',
    exposition: 'Jeremias 10 articula uma das maiores sátiras polêmicas contra os simulacros de madeira na tradição bíblica (incluindo uma cláusula aramaica contra as deidades imperiais). A impotência cômica do ídolo comparado ao espantalho hortícola evidencia a soberania absoluta do Criador, inspirando a clássica oração sobre a dependência antropológica radical diante da Providência divina.',
    life_application: 'Reconheça com serenidade que você não tem o controle absoluto de todas as variáveis do seu destino ou futuro. Coloque seus planos diários nas mãos do Criador e peça que Ele corrija e guie os seus passos com sabedoria e discernimento.'
  },
  {
    book: 'Jeremias',
    chapter: 11,
    section_order: 1,
    section_title: 'A Aliança Violada e a Conspiração de Anatote: O Cordeiro sem Malícia e a Vindicada Inocência',
    verse_range: '1-23',
    biblical_text: 'O Senhor ordena a Jeremias proclamar as cláusulas do pacto em Judá e nas ruas de Jerusalém, recordando a libertação da fornalha de ferro do Egito sob o mandamento de obedecer à Sua voz para ser Seu povo; denuncia a conspiração aberta em que os cidadãos retornaram aos pecados dos pais, quebrando a aliança e multiplicando ídolos na mesma proporção de suas cidades e ruas; declara que a oferenda de rituais e o sacrifício de gordura não removerão o mal nem o livramento virá no dia da calamidade; o Senhor revela ao profeta uma conspiração mortal planejada contra sua vida pelos homens de sua própria cidade natal, Anatote, que diziam secretamente: \'Destruamos a árvore com o seu fruto, cortemo-lo da terra dos viventes para que o seu nome não seja mais lembrado\'; Jeremias confessa sua inocência prévia, assemelhando-se a um cordeiro manso conduzido sem saber ao matadouro, e entrega sua causa ao Justo Juiz que sonda as entranhas e o coração.',
    exposition: 'O capítulo 11 introduz a primeira das célebres \'Confissões de Jeremias\'. A quebra do pacto corporativo ganha contornos dramáticos e pessoais na traição doméstica orquestrada pelos próprios concidadãos e familiares sacerdotais de Anatote, retratando o profeta como figura tipológica do inocente perseguido por causa de sua lealdade intransigente à verdade revelada.',
    life_application: 'Permaneça fiel aos seus princípios de retidão moral mesmo quando enfrentar incompreensões, oposição ou rejeição por parte de pessoas próximas. Entregue sua causa a Deus em oração, confiando que Ele é quem sonda os corações e defende os inocentes.'
  },
  {
    book: 'Jeremias',
    chapter: 12,
    section_order: 1,
    section_title: 'A Queixa da Prosperidade dos Ímpios e a Corrida contra Cavalos: A Herança Abandonada e a Graça aos Vizinhos',
    verse_range: '1-17',
    biblical_text: 'Jeremias entra em litígio reverente com o Senhor, indagando: \'Justo és, ó Senhor, ainda que eu pleiteie contigo; contudo, falarei contigo sobre a tua justiça: Por que prospera o caminho dos ímpios, e vivem em paz todos os que procedem traiçoeiramente?\'; aponta que Deus está perto de seus lábios, mas longe de seus corações; a resposta divina desafia o profeta a amadurecer sua resistência: \'Se corres com homens a pé e eles te cansam, como poderás competir com cavalos? Se confias numa terra de paz, que farás na mata densa do Jordão?\'; adverte que até seus próprios irmãos e casa paterna agem com deslealdade gritando após ele; o Senhor lamenta ter abandonado Sua casa e entregue a amada de Sua alma nas mãos dos inimigos porque ela rugiu contra Ele como leão na selva; contudo, promete ter compaixão e restabelecer a herança de Israel, assegurando que se as nações vizinhas aprenderem os caminhos da aliança, serão igualmente edificadas no meio do povo de Deus.',
    exposition: 'Jeremias 12 é o ponto de partida do debate teológico do profeta com o mistério da retribuição moral. A resposta pedagógica do Criador desvia a atenção da queixa individual para o fortalecimento da têmpera do mensageiro, alertando que desafios maiores virão, enquanto desfecha uma perspectiva de redenção inclusiva aberta até para as nações vizinhas que abandonarem a impiedade.',
    life_application: 'Não desanime nem murmure ao ver a prosperidade aparente de pessoas desonestas. Desenvolva resiliência moral perante as dificuldades cotidianas, preparando-se para desafios maiores com paciência, constância e confiança na justiça de Deus a seu tempo.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 7 a 12 de Jeremias...');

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

  runTransaction(jeremias7_12Data);
  console.log(`Concluído com sucesso! ${jeremias7_12Data.length} seções inseridas.`);
}

seed();
