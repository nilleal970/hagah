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

const oseias8_14Data: ExpositionSeed[] = [
  {
    book: 'Oseias',
    chapter: 8,
    section_order: 1,
    section_title: 'A Trombeta à Boca e o Vento Semeado: A Rejeição do Bezerro de Samaria e a Colheita do Redemoinho',
    verse_range: '1-14',
    biblical_text: 'O Senhor ordena pôr a trombeta à boca, pois o inimigo avança como águia sobre a casa do Senhor por terem transgredido a aliança e se rebelado contra a Sua lei; Israel clama dizendo conhecer a Deus, mas rejeitou o bem, sendo perseguido pelo adversário; constituíram reis e príncipes sem a aprovação divina e fabricaram ídolos com sua prata e ouro para sua própria destruição; o Senhor repudia o bezerro de Samaria afirmando que Ele não é Deus, mas obra de artífice que será despedaçado; proclama o célebre axioma moral: \'Eles semearam vento e colherão redemoinho\'; o trigo não tem espiga nem produz farinha, e se produzir, estrangeiros a devorarão; Israel foi devorado e jaz entre as nações como vaso sem valor; subiram à Assíria como asno selvagem solitário e alugaram amantes políticos; ainda que multipliquem altares para ofertas de pecado, esses altares tornaram-se em pecado; embora o Senhor tenha escrito para eles dez mil preceitos da Sua lei, foram considerados como coisa estranha; multiplicam palácios e cidades fortificadas esquecendo-se do seu Criador, mas o Senhor enviará fogo que consumirá suas fortalezas.',
    exposition: 'Oseias 8 articula o princípio da retribuição moral proporcional através da metáfora agrícola do redemoinho. A ruptura com a aliança manifesta-se tanto na anarquia política dos golpes dinásticos quanto na confecção artesanal dos ídolos de Betel e Samaria; ao ignorar a solenidade dos preceitos divinos escritos, a nação autodetermina seu próprio esvaziamento ontológico perante o império assírio.',
    life_application: 'Compreenda que as decisões tomadas hoje determinam as colheitas do amanhã. Não semeie desonestidade, superficialidade ou descompromisso ético esperando colher estabilidade e paz, mas alinhe suas ações aos valores permanentes da verdade e da justiça.'
  },
  {
    book: 'Oseias',
    chapter: 9,
    section_order: 1,
    section_title: 'A Cessação da Alegria da Eira e a Esterilidade de Efraim: A Memória de Baal-Peor e os Frutos Amargos de Gilgal',
    verse_range: '1-17',
    biblical_text: 'Advertência solene para Israel não se alegrar com júbilo como os povos gentios, pois se prostituiu afastando-se do seu Deus e amando o salário de meretriz em todas as eiras de trigo; nem a eira nem o lagar os sustentarão, e o vinho novo lhes faltará; não permanecerão na terra do Senhor: Efraim voltará ao Egito e comerá comida imunda na Assíria; não derramarão libações nem seus sacrifícios agradarão a Deus, sendo seu pão como pão de pranteadores que contamina a quem dele comer; o profeta questiona o que farão no dia das solenidades e das festas do Senhor perante a devastação; espinhos herdarão seus tesouros de prata e cardos crescerão em suas tendas; chegaram os dias do castigo e da retribuição, e Israel saberá disso; consideram o profeta insensato e o homem inspirado louco por causa da multidão de suas próprias culpas; o Senhor lembra a primeira experiência histórica: encontrou Israel como uvas no deserto e viu seus antepassados como a primeira figa na figueira nova; contudo, ao chegarem a Baal-Peor, consagraram-se àquela abominação e tornaram-se tão detestáveis quanto o que amavam; a glória de Efraim voará como ave: não haverá parto, nem gravidez nem concepção; por causa da perversidade de suas obras em Gilgal o Senhor os aborreceu, expulsando-os de Sua casa sem mais amá-los; Efraim foi ferido na raiz e secou, não gerando frutos, tornando-se errantes entre as nações.',
    exposition: 'O capítulo 9 desconstrói a euforia dos festivais agrícolas cananeus. A perda da fertilidade biológica e agrária contrapõe-se diretamente à mitologia de Baal (deus da fertilidade), revelando que o solo e o ventre pertencem unicamente a Javé; a lembrança traumática de Baal-Peor diagnostica que o amor idolátrico assimila espiritualmente o adorador à baixeza do objeto adorado.',
    life_application: 'Vigie as afeições do seu coração, lembrando-se de que nós nos tornamos semelhantes àquilo que valorizamos e buscamos com obsessão. Não apoie suas alegrias em satisfações materiais ilusórias, mas cultive um caráter limpo e firme em propósitos nobres.'
  },
  {
    book: 'Oseias',
    chapter: 10,
    section_order: 1,
    section_title: 'A Videira Frondosa e o Coração Dividido: O Gemido por Bete-Áven e o Chamado a Semear em Justiça',
    verse_range: '1-15',
    biblical_text: 'Israel é retratado como uma videira luxuriante e frondosa que dava frutos para si mesmo; quanto mais aumentava o seu fruto, tanto mais multiplicava seus altares idólatras; quanto mais próspera a terra, tanto mais embelezavam as colunas sagradas; o Senhor sentencia: \'O seu coração está dividido; agora serão considerados culpados; Ele mesmo demolirá os seus altares e destruirá as suas colunas\'; dirão que não têm rei porque não temeram o Senhor, mas proferem palavras vãs fazendo juramentos falsos ao firmarem alianças, de modo que o juízo brota como erva venenosa nos sulcos dos campos; os moradores de Samaria tremerão de pavor pelo bezerro idólatra de Bete-Áven (Bete-El corrompida), e o povo pranteará juntamente com seus sacerdotes pagãos porque a sua glória foi deportada para a Assíria como presente ao rei Jarebe; Samaria será destruída com o seu rei como pedaço de madeira à superfície da água; os altos de Áven serão assolados com espinhos e abrolhos crescendo sobre seus altares, clamando aos montes: \'Cobri-nos!\', e aos outeiros: \'Caí sobre nós!\'; pecam desde os dias de Gibeá; Deus conclama à regeneração ética prática: \'Semeai para vós outros em justiça, ceifai segundo a misericórdia; lavrai o campo de pousio; porque é tempo de buscar o Senhor, até que ele venha e chova a justiça sobre vós\'; contudo, lavraram a impiedade e colheram a injustiça comendo o fruto da mentira por confiarem em seus próprios carros e multidão de guerreiros, de modo que suas fortalezas serão desoladas em batalha.',
    exposition: 'Oseias 10 desmascara o paradoxo moral da prosperidade sem retidão: o enriquecimento material desprovido de integridade multiplica apenas a hipocrisia e os altares de fuga. A quebra do bezerro imperial expõe a impotência dos ídolos que não conseguem livrar nem a si mesmos do saque estrangeiro; a convocação a \'lavrar o campo de pousio\' exige a ruptura radical com a inércia do pecado para acolher a chuva purificadora da justiça divina.',
    life_application: 'Não permita que seu coração fique dividido entre princípios corretos e conveniências escusas. Rompa com velhos hábitos prejudiciais e abra sua mente para semear bondade, justiça e retidão em seus relacionamentos, preparando um solo fecundo para a paz.'
  },
  {
    book: 'Oseias',
    chapter: 11,
    section_order: 1,
    section_title: 'O Amor Paternal Divino e os Laços de Afeto: O Dilema de Efraim e a Compaixão que Não Destrói',
    verse_range: '1-12',
    biblical_text: 'O Senhor rememora com comoção infinita a infância de Israel: \'Quando Israel era menino, eu o amei; e do Egito chamei o meu filho\'; quanto mais os profetas os chamavam, tanto mais se afastavam deles, sacrificando aos baalins e queimando incenso a imagens esculpidas; Deus declara: \'Fui eu quem ensinou Efraim a andar, tomando-o pelos braços; mas não reconheceram que era eu quem os curava; atraí-os com laços humanos, com cordas de amor; fui para eles como quem alivia o jugo sobre as suas queixadas, e me inclinei para lhes dar alimento\'; por recusarem a conversão, a espada cairá sobre suas cidades consumindo seus ramos por causa dos seus próprios conselhos; o povo persiste em desviar-se; todavia, diante da catástrofe iminente, o amor divino explode em um comovente dilema interior: \'Como te deixaria, ó Efraim? Como te entregaria, ó Israel? Como te faria como a Admá? Como te poria como a Zeboim? O meu coração está comovido dentro de mim; todas as minhas compaixões se acendem! Não executarei o furor da minha ira; não tornarei a destruir Efraim, porque eu sou Deus e não homem, o Santo no meio de ti; e não entrarei na cidade em furor\'; andarão após o Senhor quando Ele rugir como leão; ao rugir, os filhos virão tremendo do ocidente, do Egito e da Assíria como aves e pombas velozes, e Deus os fará habitar em suas próprias casas; Efraim cerca Deus com mentiras e engano, mas Judá ainda mantém domínio com Deus e é fiel com o Santo.',
    exposition: 'Oseias 11 atinge o cume da teologia do afeto e da graça divina em todo o Antigo Testamento. A revelação do Criador não como imperador distante, mas como pai terno que ensina os primeiros passos da criança e cura suas quedas, fundamenta a salvação futura; o sublime solilóquio divino recusa o aniquilamento da comunidade com base na alteridade ontológica (\'Eu sou Deus e não homem\'), estabelecendo que a fidelidade pactual transcende a indignidade da criatura.',
    life_application: 'Reconheça a paciência, o afeto e a misericórdia com que Deus tem sustentado a sua história desde o princípio. Aprenda a exercer compaixão e tolerância generosa com os outros em suas falhas, buscando sempre caminhos de reconciliação e restauração em vez de vingança.'
  },
  {
    book: 'Oseias',
    chapter: 12,
    section_order: 1,
    section_title: 'A Balança Enganosa de Efraim e a Luta de Jacó em Peniel: O Memorial do Senhor e a Preservação pelo Profeta',
    verse_range: '1-14',
    biblical_text: 'Efraim apascenta o vento, segue o vento oriental e multiplica diariamente a mentira e a violência, firmando tratados com a Assíria e enviando azeite ao Egito; o Senhor também mantém litígio jurídico contra Judá e punirá Jacó segundo as suas obras; relembra a biografia do patriarca ancestral: no ventre materno segurou o calcanhar do seu irmão e na sua maturidade lutou com Deus; lutou com o anjo e prevaleceu; chorou e suplicou o Seu favor; encontrou-o em Betel e ali falou com Ele; o Senhor, o Deus dos Exércitos, o Senhor é o Seu memorial; exorta: \'Tu, pois, converte-te a teu Deus; guarda a misericórdia e o juízo, e no teu Deus espera sempre\'; em contraste com a fé quebrantada do patriarca, Efraim tornou-se mercador ganancioso: tem na mão balanças enganosas e ama oprimir; gaba-se dizendo que se enriqueceu e adquiriu grandes bens, afirmando que em todos os seus ganhos não acharão culpa ou pecado; o Senhor replica que é o Deus de Israel desde a terra do Egito e os fará habitar novamente em tendas como nos dias de festa solene; falou pelos profetas e multiplicou visões; lembra que por um profeta o Senhor tirou Israel do Egito e por um profeta foi preservado; Efraim provocou a Deus com amargura extrema, razão pela qual o Senhor deixará sobre ele a culpa do seu sangue.',
    exposition: 'O capítulo 12 constrói uma dialética entre a história patriarcal e a decadência mercantil do século VIII a.C. Ao contrapor a luta humilde e o pranto suplicante de Jacó em Peniel à autossuficiência corrupta do comerciante efraimita munido de pesos adulterados, Oseias demonstra que o retorno autêntico exige a mesma atitude de vulnerabilidade penitente que transformou Jacó em Israel perante o Deus vivo.',
    life_application: 'Rejeite qualquer forma de desonestidade, duplicidade ou engano na condução de suas finanças e negócios. Não atribua suas conquistas à esperteza desonesta, mas pratique a justiça diária com humildade, buscando a dependência sincera do favor de Deus.'
  },
  {
    book: 'Oseias',
    chapter: 13,
    section_order: 1,
    section_title: 'A Queda do Ídolo do Bezerro e a Névoa da Manhã: O Resgate do Seol e o Julgamento da Obstinação',
    verse_range: '1-16',
    biblical_text: 'Quando Efraim falava com autoridade tremia-se perante ele, mas exaltou-se em Israel e fez-se culpado no culto de Baal, caminhando para a morte; continuam pecando e fazem para si imagens fundidas de prata segundo o seu próprio entendimento, obra de artífices, dizendo deles: \'Os homens que oferecem sacrifícios beijem os bezerros!\'; por isso serão como a névoa da manhã, como o orvalho passageiro que cedo se dissipa, como a palha lançada da eira pela tempestade e como a fumaça que sai pelas janelas; o Senhor proclama Sua identidade exclusiva: \'Todavia, eu sou o Senhor teu Deus desde a terra do Egito; portanto não conhecerás outro deus além de mim, porque não há salvador senão eu\'; Deus os pastoreou e os saciou no deserto em terra sedenta, mas ao se fartarem o coração deles elevou-se e esqueceram-se do seu Criador; por isso o Senhor será para eles como leão e leopardo à espreita no caminho; declara: \'A tua destruição, ó Israel, vem de ti, mas o teu socorro vem de mim\'; onde está agora o seu rei para livrá-lo em todas as suas cidades, ou os juízes a quem pediram soberania? Deus deu reis na Sua indignação e tirou-os no Seu furor; as dores de parto alcançam Efraim, mas ele é filho insensato que recusa nascer a tempo; contudo, Deus profere a sublime promessa escatológica: \'Eu os remirei do poder do Seol e os resgatarei da morte; onde estão, ó morte, as tuas pragas? Onde está, ó Seol, a tua destruição?\'; o vento oriental do Senhor soprará do deserto secando suas fontes e saqueando os tesouros; Samaria levará sobre si a sua culpa porque se rebelou contra o seu Deus.',
    exposition: 'Oseias 13 atinge o desfecho trágico da história do Reino do Norte. A idolatria aos bezerros de metal culmina na pulverização ontológica da nação (a fumaça e a palha sem substância); a célebre interrogação soteriológica resgatada na apocalíptica paulina antecipa a vitória incondicional de Deus sobre a sepultura e a morte, contrastando a autodestruição humana (\'a tua destruição vem de ti\') com a exclusividade salvífica da graça divina (\'em mim está o teu socorro\').',
    life_application: 'Não coloque sua esperança ou adoração em conquistas materiais passageiras que desaparecem como fumaça ao vento. Confie no Deus único que resgata das circunstâncias mais difíceis e livra da morte, reconhecendo que a verdadeira vitória vem unicamente do favor divino.'
  },
  {
    book: 'Oseias',
    chapter: 14,
    section_order: 1,
    section_title: 'O Apelo à Conversão com Palavras e o Orvalho Restaurador: A Cura das Rebeldias e o Retorno à Sombra Fértil',
    verse_range: '1-9',
    biblical_text: 'Apelo profético final: \'Volta, ó Israel, para o Senhor teu Deus, porque pelos teus pecados tens caído; tomai convosco palavras e convertei-vos ao Senhor; dizei-lhe: Perdoa toda a iniquidade e recebe-nos com benevolência, e ofereceremos o sacrifício dos nossos lábios; a Assíria não nos salvará, não montaremos sobre cavalos de guerra e não mais diremos à obra das nossas mãos: Tu és o nosso Deus; pois em ti o órfão encontra misericórdia\'; a resposta de Deus transborda amor e regeneração completa: \'Curarei a sua rebelião, eu os amarei de minha própria vontade; porque a minha ira se desviou deles; serei para Israel como o orvalho; ele florescerá como o lírio e lançará as suas raízes como o Líbano; estender-se-ão os seus ramos, o seu esplendor será como o da oliveira e a sua fragrância como a do Líbano; os que habitarem sob a sua sombra voltarão; reviverão como o trigo e florescerão como a videira; a sua fama será como o vinho do Líbano; dirá Efraim: Que mais tenho eu a ver com os ídolos?\'; o Senhor afirma que o ouve e cuida dele como cipreste verde, de onde procede todo o seu fruto; o livro encerra com solene epílogo sapiencial: \'Quem é sábio para que entenda estas coisas? Quem é prudente para que as compreenda? Porque os caminhos do Senhor são retos, e os justos andarão neles, mas os transgressores neles tropeçarão\'.',
    exposition: 'Oseias 14 encerra toda a profecia com uma sinfonia pastoral de cura e florescimento ecológico. O arrependimento genuíno abandona as ilusões militares e litúrgicas para apresentar unicamente a oração quebrantada dos lábios (\'tomai convosco palavras\'); a resposta divina inaugura uma efusão restauradora sem condições humanas (\'amá-los-ei voluntariamente\'), encerrando a obra com o selo sapiencial que convida o leitor a caminhar nos caminhos retos da sabedoria eterna.',
    life_application: 'Aproxime-se de Deus com humildade e honestidade, levando em oração sincera os desejos de reconciliação e correção de vida. Confie na misericórdia renovadora que restaura o passado e faz a sua vida florescer com estabilidade, serenidade e bons frutos para com todos.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 8 a 14 de Oseias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Oseias' OR book = 'Oséias' OR LOWER(book) = 'oseias' OR LOWER(book) = 'oséias') AND chapter = ?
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
      console.log(`✓ Inserido Oseias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(oseias8_14Data);
  console.log(`Concluído com sucesso! ${oseias8_14Data.length} seções inseridas.`);
}

seed();
