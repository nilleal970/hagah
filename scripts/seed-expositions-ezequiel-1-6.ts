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

const ezequiel1_6Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 1,
    section_order: 1,
    section_title: 'A Visão Inaugural da Glória no Rio Quebar: O Carro-Trono Celestial, os Quatro Seres e o Arco de Esplendor',
    verse_range: '1-28',
    biblical_text: 'No trigésimo ano, no quarto mês, aos cinco dias do mês, achando-se Ezequiel entre os exilados junto ao rio Quebar na Babilônia, os céus se abriram e ele contemplou visões de Deus; a mão do Senhor veio fortemente sobre o sacerdote; contempla um vento tempestuoso soprando do norte, uma grande nuvem envolta em fogo faiscante e um resplendor de âmbar ardente; do meio do fogo despontam quatro seres viventes com quatro faces (homem, leão, boi e águia) e quatro asas, cujos pés eram direitos e reluziam como bronze polido, movendo-se para onde o Espírito determinava sem se virarem; ao lado de cada ser havia uma roda gigante sobre a terra cuja estrutura parecia roda dentro de roda, com aros altos e aterrorizantes repletos de olhos ao redor; sobre as cabeças dos seres havia uma abóbada brilhante como cristal admirável; acima do firmamento erguia-se a semelhança de um trono com aparência de safira e sobre ele uma figura humana radiante com brilho de fogo e o aspecto do arco-íris em dia de chuva; ao ver a semelhança da glória do Senhor, Ezequiel cai prostrado com o rosto em terra e ouve uma voz que fala.',
    exposition: 'Ezequiel 1 apresenta a célebre teofania da Merkavah (o trono-carruagem divino móvel). Ao manifestar-se não no templo edificado em Jerusalém, mas nas planícies fluviais do cativeiro mesopotâmico, o texto estabelece a transcendência ubíqua e a soberania cósmica do Deus de Israel: a glória divina não é prisioneira da geografia de Sião, governando os rumos da história com olhos vigilantes que perscrutam toda a criação.',
    life_application: 'Reconheça a soberania majestosa de Deus para agir e revelar Sua presença nos momentos e locais mais improváveis de sua trajetória. Mantenha uma atitude de sincera reverência e humildade diante da grandeza do Criador, sabendo que Ele acompanha cada detalhe da sua caminhada com atenta vigilância.'
  },
  {
    book: 'Ezequiel',
    chapter: 2,
    section_order: 1,
    section_title: 'A Vocação do Filho do Homem e o Rolo de Lamentações: A Missão perante a Casa Rebelde e o Alimento da Palavra',
    verse_range: '1-10',
    biblical_text: 'A voz celestial ordena: \'Filho do homem, põe-te em pé, e falarei contigo\'; ao soar a palavra, o Espírito entra no profeta e o firma sobre os seus pés para ouvir Aquele que fala; o Senhor o envia aos filhos de Israel, qualificados como nação rebelde e obstinada de coração endurecido que transgrediu os mandamentos ancestrais; Deus esclarece que, quer ouçam quer deixem de ouvir, por ser casa rebelde, saberão ao menos que houve um profeta no meio deles; encoraja Ezequiel a não temer as ameaças nem as faces hostis, ainda que esteja cercado por sarças, espinhos e more com escorpiões; adverte-o a não ser rebelde como aquela comunidade, ordenando: \'Abre a tua boca e come o que te dou\'; o profeta contempla uma mão estendida para ele segurando o rolo de um livro, desenrolado perante seus olhos, escrito por dentro e por fora com lamentações, suspiros e ais de aflição.',
    exposition: 'O capítulo 2 fundamenta a antropologia da vocação profética mediante o título reiterado \'filho do homem\' (ben-adam), ressaltando a modesta mortalidade da criatura em contraste com a transcendência divina. O êxito ministerial do mensageiro é desvinculado dos índices de adesão popular ou aceitação institucional: o critério de fidelidade reside na proclamação destemida da verdade e na internalização sacrificial da mensagem divina.',
    life_application: 'Cumpra os seus deveres com firmeza e integridade moral, mesmo que enfrente oposição, incompreensão ou frieza por parte do ambiente social ao redor. Não baseie seu valor na aprovação dos outros, mas no compromisso sincero com a justiça e com a verdade.'
  },
  {
    book: 'Ezequiel',
    chapter: 3,
    section_order: 1,
    section_title: 'O Rolo Doce como Mel e a Responsabilidade do Atalaia: A Firmeza de Diamante e o Silêncio em Tel-Abibe',
    verse_range: '1-27',
    biblical_text: 'A voz celestial instrui Ezequiel a comer o rolo e encher com ele as suas entranhas, partindo em seguida para falar à casa de Israel; o profeta come o pergaminho e ele se torna em sua boca doce como o mel; o Senhor esclarece que ele não é enviado a povos de língua estranha e fala difícil que prontamente ouviriam, mas à casa de Israel de semblante duro e coração obstinado; Deus promete tornar o rosto do profeta tão duro quanto o deles e sua fronte mais resistente que a pederneira e mais dura que o diamante; o Espírito ergue o profeta e ele ouve atrás de si o estrondo ruidoso das asas dos seres e das rodas proclamando a bendita glória do Senhor em Seu lugar; amargurado e com o calor do seu espírito aceso sob a forte mão de Deus, Ezequiel senta-se atônito por sete dias entre os exilados em Tel-Abibe junto ao Quebar; ao fim dos sete dias, o Senhor o designa formalmente como atalaia para a casa de Israel: se não advertir o ímpio de seu caminho perverso, o ímpio morrerá na sua culpa, mas o seu sangue será cobrado da mão do profeta; se o advertir, o atalaia salva a própria vida; o Senhor impõe-lhe temporariamente o confinamento e o silêncio da mudez, abrindo-lhe a boca apenas quando houver oráculo expresso a proclamar.',
    exposition: 'Ezequiel 3 consolida a ética sacerdotal da responsabilidade moral individual por meio da metáfora jurídica da sentinela (tsopheh). A assimilação somática da Palavra (o rolo doce transformado em labor amargo no estômago) precede a investidura: o atalaia torna-se juridicamente responsável por comunicar a verdade advertência, demonstrando que o silêncio covarde diante da injustiça carrega cumplicidade moral imperdoável.',
    life_application: 'Assuma com seriedade e amor a responsabilidade de aconselhar, alertar e proteger as pessoas sob o seu cuidado. Não se cale por omissão ou conveniência perante caminhos perigosos ou prejudiciais, exercendo discernimento com coragem moral e respeito ao próximo.'
  },
  {
    book: 'Ezequiel',
    chapter: 4,
    section_order: 1,
    section_title: 'O Tijolo do Cerco e os Dias do Cativeiro: O Pão sobre o Esterco e a Balança da Escassez',
    verse_range: '1-17',
    biblical_text: 'Ordem a Ezequiel para tomar um tijolo de barro, assentá-lo diante de si e gravar nele o relevo da cidade de Jerusalém; deve erguer contra o tijolo trincheiras, rampas de cerco, arraiais inimigos e aríetes ao redor; ordena colocar uma assadeira de ferro como muro inexpugnável entre ele e a cidade desenhada, postando seu rosto contra ela como sinal profético para a casa de Israel; em seguida, o profeta deve deitar-se sobre o seu lado esquerdo por trezentos e noventa dias para levar sobre si a iniquidade dos anos de Israel, e ao concluir este prazo, deitar-se sobre o lado direito por quarenta dias para carregar os anos da culpa de Judá, com o braço despido profetizando contra a cidade sitiada; deve preparar pão misturado de trigo, cevada, favas, lentilhas, milho-miúdo e aveia, comendo apenas vinte siclos de peso por dia e bebendo a sexta parte de um him de água em medidas racionadas; a ordem original de assar o alimento sobre fezes humanas é moderada por concessão divina perante o apelo da pureza sacerdotal de Ezequiel, permitindo esterco de gado como combustível, simbolizando a extrema escassez e angústia alimentar que abaterá os habitantes de Jerusalém.',
    exposition: 'O capítulo 4 inaugura a complexa pedagogia das ações simbólicas dramáticas de Ezequiel. A materialização do cerco no tijolo e a prostração corporal durante 430 dias transformam a própria corporeidade do profeta em lousa viva de cálculo penitencial, enquanto a dieta racionada e contaminada prefigura a decomposição social e biológica sob o assédio militar babilônico.',
    life_application: 'Reconheça o valor das bênçãos cotidianas mais simples, como a alimentação sadia, o descanso e a tranquilidade no lar. Pratique a moderação, a gratidão e a solidariedade diária, lembrando-se de quem enfrenta privações e dificuldades materiais.'
  },
  {
    book: 'Ezequiel',
    chapter: 5,
    section_order: 1,
    section_title: 'A Espada Afiada como Navalha e os Cabelos Divididos: O Julgamento da Cidade Infiel e a Dispersão aos Ventos',
    verse_range: '1-17',
    biblical_text: 'O Senhor ordena a Ezequiel tomar uma espada afiada e us-la como navalha de barbeiro sobre a própria cabeça e barba; deve tomar uma balança de precisão e repartir os cabelos cortados em três partes iguais: uma terça parte queimará no meio da cidade desenhada quando se cumprirem os dias do cerco; outra terça parte ferirá com a espada ao redor do tijolo; e a última terça parte espalhará ao vento, desembainhando a espada atrás deles; deve recolher poucos fios dentre os cabelos cortados e atá-los na orla do seu manto, retirando ainda alguns destes para lançá-los ao fogo; o Senhor explica que essa é Jerusalém, colocada no centro das nações e cercada de terras povoadas, que se rebelou contra os mandamentos éticos praticando males maiores do que as próprias nações pagãs ao redor; proclama que Ele mesmo agirá contra a cidade diante dos olhos dos povos, de modo que pais comerão os próprios filhos e os filhos comerão seus pais pela fome atroz; o santuário foi profanado e Deus não terá compaixão, dividindo os habitantes entre a peste, a espada invasora e a dispersão pelos quatro ventos.',
    exposition: 'Ezequiel 5 desdobra o rito de desonra sacerdotal através da tonsura obrigatória e da divisão capilar balizada. Ao desconstruir o privilégio cosmopolita de Jerusalém (\'posta no centro das nações\'), o profeta sentencia que a maior proximidade com a revelação da aliança acarreta maior gravidade perante o tribunal ético, restando apenas os fios infinitesimais atados na orla como remanescente da misericórdia.',
    life_application: 'Compreenda que privilégios de conhecimento, formação e oportunidades implicam maior responsabilidade ética e compromisso prático com a retidão. Não presuma impunidade nem trate com descaso princípios morais sólidos, mantendo atitudes coerentes com o que você professa.'
  },
  {
    book: 'Ezequiel',
    chapter: 6,
    section_order: 1,
    section_title: 'A Sentença contra os Montes e os Altares Pagãos: A Desolação dos Ídolos e a Memória do Remanescente',
    verse_range: '1-14',
    biblical_text: 'A palavra do Senhor vem a Ezequiel ordenando-lhe voltar o rosto contra os montes de Israel e profetizar contra eles; deve convocar os montes, outeiros, ribeiros e vales a ouvirem o juízo: o Senhor trará a espada contra os locais altos pagãos, destruindo os seus altares, quebrando as imagens do sol e espalhando os cadáveres dos israelitas e os seus ossos diante dos seus próprios ídolos repugnantes; cidades habitadas serão desoladas e os santuários idólatras reduzidos a escombros, para que reconheçam: \'Saberão que eu sou o Senhor\'; contudo, Deus assegura que deixará um remanescente que escapará da espada entre as nações dispersas; esses fugitivos lembrar-se-ão do Senhor na terra do cativeiro, sentindo profunda repugnância de si mesmos pelas abominações e infidelidades que praticaram contra o Deus que com afeto os acolhera; a ordem profética manda bater as palmas das mãos, bater os pés e clamar com vigor por causa das infâmias do povo, consumidas pela peste, pela espada e pela fome até os limites do deserto de Dibla.',
    exposition: 'O capítulo 6 ataca a topografia cúltica apóstata de Canaã. A destruição minuciosa dos altares nas colinas evidencia a soberania ecológica do Criador sobre os relevos corrompidos pela idolatria; a fórmula oracular \'saberão que eu sou o Senhor\' (reconhecimento pela pedagogia da história) vincula-se ao renascimento ético do remanescente exilado, caracterizado pela aversão autocrítica sincera às abominações do passado.',
    life_application: 'Examine com honestidade a sua conduta e desfaça-se de apegos e hábitos que contaminam suas intenções e desviam você do caminho da integridade. Reconheça a autoridade de Deus nos desdobramentos da vida, cultivando uma postura humilde e consciente perante o Criador.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 1 a 6 de Ezequiel...');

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

  runTransaction(ezequiel1_6Data);
  console.log(`Concluído com sucesso! ${ezequiel1_6Data.length} seções inseridas.`);
}

seed();
