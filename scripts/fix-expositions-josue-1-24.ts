import Database from 'better-sqlite3';
import path from 'path';

// 1. Conexão com o banco de dados SQLite
const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

interface ExpositionSection {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

// 2. Dados exegéticos e expositivos calibrados individualmente para Josué 1 a 24
const josueCapitulos: ExpositionSection[] = [
  // Josué 1
  {
    book: 'Josué',
    chapter: 1,
    section_order: 1,
    section_title: 'O Chamado à Coragem e a Centralidade da Lei na Transição',
    verse_range: '1-18',
    biblical_text: 'Deus comissiona Josué após a morte de Moisés com a promessa: \'Ninguém te poderá resistir todos os dias da tua vida... sê forte e corajoso\'; o mandamento de meditar no livro da Lei dia e noite; as duas tribos e meia reafirmam lealdade militar.',
    exposition: 'A sucessão espiritual não se apoia em carisma humano isolado, mas na fidelidade contínua à Palavra revelada. O sucesso da liderança bíblica é condicionado à imersão diária nas Escrituras (Hagah), que forja a coragem necessária para enfrentar o desconhecido.',
    life_application: 'Não tema as transições ou o peso das responsabilidades que Deus colocou nas suas mãos. Medite na Palavra do Senhor continuamente e avance com convicção e coragem.'
  },

  // Josué 2
  {
    book: 'Josué',
    chapter: 2,
    section_order: 1,
    section_title: 'A Fé Redentora de Raabe e o Sinal do Cordão Escarlate',
    verse_range: '1-24',
    biblical_text: 'Josué envia dois espias a Jericó; a prostituta Raabe os acolhe e esconde sob talos de linho no telhado, confessando: \'O Senhor vosso Deus é Deus em cima nos céus e embaixo na terra\'; os espias juram proteção sob o sinal da corda de fio de escarlata à janela.',
    exposition: 'A graça redentora rompe todas as barreiras sociais e étnicas. Antes de Jericó cair militarmente, Deus resgata uma mulher cananeia de passado marginalizado que reconheceu o Senhor supremo, inserindo-a na genealogia do Rei Davi e do próprio Messias (Mt 1:5).',
    life_application: 'O passado ou as origens de ninguém anulam o alcance da graça de Deus. Todo aquele que se abriga sob a aliança do sangue redentor encontra salvação, acolhimento e recomeço.'
  },

  // Josué 3
  {
    book: 'Josué',
    chapter: 3,
    section_order: 1,
    section_title: 'A Travessia Sobrenatural do Jordão sob a Liderança da Arca',
    verse_range: '1-17',
    biblical_text: 'Israel acampa junto ao Jordão na época da cheia; Josué ordena: \'Santificai-vos, porque amanhã o Senhor fará maravilhas no meio de vós\'; assim que os sacerdotes que levavam a Arca tocam as águas, o rio se detém em represa junto à cidade de Adã e o povo atravessa em terra seca.',
    exposition: 'A entrada na terra prometida começa com um milagre onde a Arca da Aliança vai na vanguarda, ensinando que a presença do Deus vivo é quem abre os caminhos intransponíveis. O passo de fé dos sacerdotes em pisar na correnteza precede a manifestação do poder soberano.',
    life_application: 'Dê o primeiro passo de obediência mesmo perante águas revoltas e situações aparentemente bloqueadas. Quando a presença de Deus vai adiante, os obstáculos se abrem em terra firme.'
  },

  // Josué 4
  {
    book: 'Josué',
    chapter: 4,
    section_order: 1,
    section_title: 'Os Doze Memoriais de Pedra em Gilgal: A Pedagogia da Memória',
    verse_range: '1-24',
    biblical_text: 'Doze homens retiram doze pedras do meio do Jordão onde pousaram os sacerdotes e as erigem como memorial em Gilgal; quando os filhos perguntarem no futuro \'Que significam estas pedras?\', os pais devem contar o livramento do Jordão seco como o Mar Vermelho.',
    exposition: 'Memoriais físicos sustentam a transmissão geracional da fé. As pedras tiradas do fundo do leito do rio funcionavam como marcos pedagógicos visíveis para que os filhos compreendessem que o Deus que operou livramentos no passado é o mesmo que cuida do presente.',
    life_application: 'Construa memoriais de gratidão no seu lar. Conte aos seus filhos e àqueles ao seu redor as maravilhas, livramentos e intervenções que Deus operou na história da sua vida.'
  },

  // Josué 5
  {
    book: 'Josué',
    chapter: 5,
    section_order: 1,
    section_title: 'A Circuncisão em Gilgal, o Fim do Maná e a Espada do Príncipe Celeste',
    verse_range: '1-15',
    biblical_text: 'A nova geração nascida no deserto é circuncidada removendo o opróbrio do Egito; celebram a Páscoa; o maná cessa ao comerem dos frutos da terra; Josué encontra o Príncipe do Exército do Senhor com a espada desembainhada e prostra-se com sandálias descalçadas.',
    exposition: 'A preparação espiritual precede qualquer investida bélica. Antes do confronto de Jericó, Israel precisava de consagração pactual e identidade restaurada. O Comandante celestial revela que Deus não veio para tomar partido humano, mas para assumir o comando soberano da peleja.',
    life_application: 'Não inicie grandes projetos sem antes consagrar seu coração e suas motivações ao Senhor. Descalce os pés da soberba e submeta-se à liderança soberana de Cristo em todas as suas batalhas.'
  },

  // Josué 6
  {
    book: 'Josué',
    chapter: 6,
    section_order: 1,
    section_title: 'A Queda dos Muros de Jericó e a Salvação da Casa de Raabe',
    verse_range: '1-27',
    biblical_text: 'A marcha silenciosa de seis dias ao redor da cidade; no sétimo dia, sete voltas, o toque dos sacerdotes com buzinas de chifre de carneiro e o grande clamor; as muralhas desmoronam por terra; Jericó é consagrada ao anátema e a casa de Raabe é salva com integridade.',
    exposition: 'A conquista de Jericó desafia a lógica da engenharia militar humana para evidenciar que a vitória é dom exclusivo da fé obediente (Hb 11:30). A fidelidade dos espias em cumprir o juramento a Raabe em meio ao colapso da cidade demonstra o valor inegociável da integridade de aliança.',
    life_application: 'Muralhas que parecem invencíveis desmoronam quando marchamos em obediência e louvor à Palavra de Deus. Permaneça fiel aos seus compromissos e confie no agir miraculoso do Senhor.'
  },

  // Josué 7
  {
    book: 'Josué',
    chapter: 7,
    section_order: 1,
    section_title: 'A Derrota em Ai, o Pecado Secreto de Acã e a Lição do Vale de Acor',
    verse_range: '1-26',
    biblical_text: 'Israel menospreza Ai e é derrotado na fuga; Josué rasga suas vestes prostrado em oração; Deus revela: \'Israel pecou e violou a aliança\'; Acã confessa ter cobiçado e ocultado capa babilônica, prata e ouro sob sua tenda; o anátema é extirpado no vale de Acor.',
    exposition: 'A soberba da autoconfiança após Jericó e o pecado secreto individual contaminaram a saúde espiritual de toda a congregação. O desfecho trágico ensina que a desobediência oculta debilita o corpo comunitário e que a oração não substitui a necessidade urgente de purificação moral.',
    life_application: 'Não brinque com concessões secretas e cobiças disfarçadas. Trate o pecado com seriedade, confesse suas faltas abertamente e purifique o seu coração para recuperar a comunhão e a vitória.'
  },

  // Josué 8
  {
    book: 'Josué',
    chapter: 8,
    section_order: 1,
    section_title: 'A Tomada Estratégica de Ai e a Leitura da Lei nos Montes Ebal e Gerizim',
    verse_range: '1-35',
    biblical_text: 'Deus encoraja Josué com estratégia de emboscada militar; Ai é conquistada e incendiada; imediatamente após a vitória, Josué edifica o altar de pedras toscas no monte Ebal, grava a Lei e lê todas as bênçãos e maldições perante toda a congregação, mulheres, crianças e estrangeiros.',
    exposition: 'A restauração pós-fracasso é marcada por obediência renovada e instrução espiritual prioritária. Josué suspende o avanço militar para levar a nação inteira a renovar a aliança nos montes Ebal e Gerizim, cumprindo à risca a ordem que Moisés prescrevera em Deuteronômio.',
    life_application: 'Após superar crises e recuperar a comunhão com Deus, reafirme seus valores fundamentais na Palavra. Não deixe que a pressa das tarefas diárias atropele o tempo prioritário de ouvir a Deus.'
  },

  // Josué 9
  {
    book: 'Josué',
    chapter: 9,
    section_order: 1,
    section_title: 'A Astúcia dos Gibeonitas e o Perigo de Não Consultar o Senhor',
    verse_range: '1-27',
    biblical_text: 'Os embaixadores de Gibeão fingem vir de terra distante com pães bolorentos, odres rotos e calçados velhos; os príncipes de Israel provam das suas provisões mas \'não consultaram o conselho do Senhor\', firmando aliança de paz sob juramento.',
    exposition: 'O discernimento espiritual não pode ser substituído pela evidência sensorial humana. Os líderes foram ludibriados porque confiaram na aparência exterior e negligenciaram a oração; contudo, a honra da palavra jurada em nome do Senhor é mantida, tornando os gibeonitas servos do altar.',
    life_application: 'Nunca tome decisões cruciais, firme alianças ou assine compromissos baseado unicamente nas aparências superficiais. Consulte a Deus em oração antes de dar qualquer passo decisivo.'
  },

  // Josué 10
  {
    book: 'Josué',
    chapter: 10,
    section_order: 1,
    section_title: 'O Sol Parado sobre Gibeão e a Vitória sobre a Confederação do Sul',
    verse_range: '1-43',
    biblical_text: 'Cinco reis amorreus atacam Gibeão; Josué marcha a noite toda em socorro; Deus lança grandes pedras de saraiva dos céus matando mais que as espadas; Josué ora com ousadia e o sol e a lua se detêm sobre o vale de Aijalom; os reis são derrotados nas covas de Maquedá.',
    exposition: 'A audaciosa oração de Josué para que os astros celestes se detivessem evidencia fé extraordinária na intervenção cósmica do Criador em favor dos Seus propósitos. Deus honra a lealdade militar de Israel ao socorrer os gibeonitas, assumindo a liderança do combate com a saraiva celestial.',
    life_application: 'Ore com ousadia e fé inabalável. Quando você caminha em retidão e cumpre seus compromissos éticos, o Senhor mobiliza circunstâncias aparentemente impossíveis para conceder livramento.'
  },

  // Josué 11
  {
    book: 'Josué',
    chapter: 11,
    section_order: 1,
    section_title: 'A Coalizão do Norte nas Águas de Merom e a Pacificação da Terra',
    verse_range: '1-23',
    biblical_text: 'Jabim de Hazor reúne vasta confederação com incontáveis carros de guerra junto às águas de Merom; Deus diz a Josué: \'Não temas diante deles\'; Josué os desbarata, queima os carros, incendeia Hazor e apodera-se de todo o território: \'e a terra repousou da guerra\'.',
    exposition: 'Mesmo diante de tecnologia militar avassaladora (carros de ferro e multidões sem número), o povo aprende que a superioridade bélica não subsiste perante a soberania divina. Josué não titubeou e executou integralmente tudo o que Moisés prescrevera sem omitir palavra alguma.',
    life_application: 'Não se sinta inferiorizado diante da dimensão dos problemas ou da força dos opositores. Permaneça obediente à instrução de Deus e descanse na certeza de que a paz duradoura procede do Senhor.'
  },

  // Josué 12
  {
    book: 'Josué',
    chapter: 12,
    section_order: 1,
    section_title: 'O Catálogo dos Trinta e Um Reis Derrotados: O Documento da Fidelidade',
    verse_range: '1-24',
    biblical_text: 'Registro detalhado das conquistas a leste do Jordão sob Moisés (Seom e Ogue) e a oeste sob Josué, catalogando trinta e um reis cananeus desde Jericó, Jerusalém e Hebrom até Hazor e Tirza.',
    exposition: 'A lista de reis derrotados é a certidão histórica irrefutável do cumprimento das promessas divinas. O autor bíblico documenta cada vitória como atestado para as gerações futuras de que nenhuma das boas palavras do Senhor falhou perante a obstinada resistência pagã.',
    life_application: 'Mantenha o registro da fidelidade de Deus na sua história. Olhar para a lista de lutas vencidas no passado alimenta a certeza de que o Senhor continuará sustentando o seu futuro.'
  },

  // Josué 13
  {
    book: 'Josué',
    chapter: 13,
    section_order: 1,
    section_title: 'A Terra Remanescente e a Herança Territorial das Tribos do Oriente',
    verse_range: '1-33',
    biblical_text: 'Josué já está velho e avançado em anos e Deus diz: \'Ainda resta muitíssima terra para se possuir\'; instrui a partilhar a terra por sortes; confirmação da herança de Rúben, Gade e meia tribo de Manassés no oriente, lembrando que os sacrifícios e o próprio Deus são a herança de Levi.',
    exposition: 'A missão de Deus transcende a longevidade biológica de um único líder. Embora Josué envelhecesse, o projeto da posse continuava através da partilha institucional entre as tribos. A ausência de quinhão de terra para os levitas exaltava o privilégio superior de ter o próprio Deus como porção.',
    life_application: 'Entenda o tempo e as estações da sua vida. Saiba estruturar processos e delegar legados para que os propósitos de Deus continuem avançando mesmo quando as suas forças diminuírem.'
  },

  // Josué 14
  {
    book: 'Josué',
    chapter: 14,
    section_order: 1,
    section_title: 'A Fé Intacta de Calebe aos 85 Anos e a Conquista do Monte Hebrom',
    verse_range: '1-15',
    biblical_text: 'A partilha por sortes em Siló; Calebe lembra a promessa feita em Cades-Barneia há quarenta e cinco anos: \'Eis que hoje estou com oitenta e cinco anos; ainda hoje estou tão forte como no dia em que Moisés me enviou... dá-me este monte\'; Josué o abençoa e concede Hebrom.',
    exposition: 'O testemunho de Calebe é um dos mais revigorantes das Escrituras: sua integridade e vigor espiritual permaneceram intactos ao longo de décadas de deserto. Ele não pede uma planície fácil e tranquila de repouso, mas o monte fortificado onde habitavam os gigantes anaquins, confiando plenamente no Senhor.',
    life_application: 'Não deixe a passagem dos anos apagar a chama, a ousadia e o vigor da sua fé. Persevere focado nas promessas divinas e conquiste com dignidade e coragem os desafios da maturidade.'
  },

  // Josué 15
  {
    book: 'Josué',
    chapter: 15,
    section_order: 1,
    section_title: 'O Território de Judá, a Conquista de Quiriate-Sefer e a Petição de Acsa',
    verse_range: '1-63',
    biblical_text: 'A demarcação das fronteiras e cidades da tribo de Judá; Otniel conquista Quiriate-Sefer recebendo Acsa por esposa; Acsa pede e recebe fontes superiores e inferiores de água de seu pai Calebe; os jebuseus permanecem habitando em Jerusalém.',
    exposition: 'A concessão territorial de Judá destaca a liderança primordial da tribo real. O pedido ousado de Acsa por fontes de água doce demonstra intencionalidade de fertilizar a herança recebida, ensinando que a terra prometida devia ser cuidada com sabedoria prática e recursos vitais.',
    life_application: 'Peça a Deus recursos espirituais e fontes de renovação para regar a sua vocação e família. Não se acomode com terrenos secos; busque fontes vivas de graça para frutificar em plenitude.'
  },

  // Josué 16
  {
    book: 'Josué',
    chapter: 16,
    section_order: 1,
    section_title: 'A Herança dos Filhos de José: As Fronteiras da Tribo de Efraim',
    verse_range: '1-10',
    biblical_text: 'A sorte dos descendentes de José desde o Jordão até o mar; a descrição das fronteiras de Efraim e suas cidades encravadas; o registro de que não expulsaram os cananeus de Gezer, que ficaram sujeitos a trabalhos forçados.',
    exposition: 'Efraim recebe posição geográfica central e prestigiosa no coração da terra. Contudo, a convivência tolerada com os cananeus em troca de tributos econômicos em Gezer semeia o primeiro sinal de concessão perigosa que cobraria preço amargo no período dos Juízes.',
    life_application: 'Não tolere concessões parciais com o pecado por conveniência ou ganhos imediatos. O que parece dominado hoje pode se tornar um laço espiritual destrutivo no futuro.'
  },

  // Josué 17
  {
    book: 'Josué',
    chapter: 17,
    section_order: 1,
    section_title: 'A Herança de Manassés Ocidental, as Filhas de Zelofeade e a Resposta de Josué',
    verse_range: '1-18',
    biblical_text: 'A partilha para a meia tribo de Manassés; as filhas de Zelofeade recebem herança conforme a ordem dada a Moisés; os filhos de José reclamam de terem apenas um quinhão sendo povo numeroso; Josué responde: \'Se sois povo numeroso, subi ao bosque e desbravai-o para vós\'.',
    exposition: 'A reivindicação bem-sucedida das filhas de Zelofeade confirma a equidade jurídica perante a assembleia. Diante da reclamação comodista dos filhos de José, Josué não concede privilégios fáceis, desafiando-os a converter a mata virgem e os montes em terra habitável pelo trabalho árduo.',
    life_application: 'Não reclame de limitações nem espere que outros resolvam seus desafios por privilégios fáceis. Levante-se com fé, trabalhe com diligência e desbrave os terrenos difíceis com o auxílio do Senhor.'
  },

  // Josué 18
  {
    book: 'Josué',
    chapter: 18,
    section_order: 1,
    section_title: 'A Tenda da Congregação em Siló e o Mapeamento da Terra para as Sete Tribos',
    verse_range: '1-28',
    biblical_text: 'Toda a congregação se reúne e arma o Tabernáculo em Siló; Josué adverte as sete tribos reticentes: \'Até quando sereis remissos em entrar para possuir a terra?\'; envia três homens de cada tribo para mapear e descrever a terra em livro; a sorte de Benjamim entre Judá e José.',
    exposition: 'O estabelecimento do Tabernáculo em Siló transforma o local no centro espiritual de adoração e julgamento de Israel. A repreensão de Josué contra a passividade das sete tribos confronta a inércia espiritual de quem adia a posse das bênçãos já outorgadas por Deus.',
    life_application: 'Vença a procrastinação espiritual e a inércia na sua jornada de fé. Deus já liberou promessas e recursos; levante-se com atitude para tomar posse daquilo que o Senhor reservou para você.'
  },

  // Josué 19
  {
    book: 'Josué',
    chapter: 19,
    section_order: 1,
    section_title: 'A Partilha Final das Seis Tribos e a Porção Pessoal de Josué em Timnate-Sera',
    verse_range: '1-51',
    biblical_text: 'Distribuição das terras por sortes para Simeão, Zebulom, Issacar, Aser, Naftali e Dã perante o Senhor em Siló; concluída a divisão, os filhos de Israel dão a Josué a cidade que pediu, Timnate-Sera no monte de Efraim, a qual ele reedifica.',
    exposition: 'O desfecho da partilha evidencia a humildade sublime da liderança de Josué: ele foi o último homem de toda a nação a receber sua herança territorial. Em vez de enriquecer-se às custas do povo, serviu a todos primeiro, recebendo uma cidade modesta nas montanhas que precisava ser reconstruída.',
    life_application: 'A verdadeira grandeza na liderança bíblica mede-se pela disposição em servir e colocar as necessidades dos outros à frente das próprias. Cultive um coração desinteressado e generoso.'
  },

  // Josué 20
  {
    book: 'Josué',
    chapter: 20,
    section_order: 1,
    section_title: 'A Instituição das Seis Cidades de Refúgio: O Asilo da Justiça Divina',
    verse_range: '1-9',
    biblical_text: 'Deus ordena a Josué designar as cidades de refúgio conforme instruído por Moisés: Quedes, Siquém e Hebrom a oeste do Jordão; Bezer, Ramote e Golã a leste; abrigo seguro para quem matar alguém involuntariamente até o julgamento perante a congregação.',
    exposition: 'A geografia das cidades de refúgio garantia acessibilidade rápida em todo o território nacional, assegurando que o vingador do sangue não cometesse injustiça cega contra o inocente. A permanência do refugiado até a morte do sumo sacerdote prenuncia o abrigo definitivo que encontramos em Cristo Jesus.',
    life_application: 'Seja refúgio e voz de moderação justa em tempos de conflitos, acusações e julgamentos precipitados. Lembre-se de que em Cristo temos o abrigo eterno que cancela qualquer acusação de morte.'
  },

  // Josué 21
  {
    book: 'Josué',
    chapter: 21,
    section_order: 1,
    section_title: 'As Quarenta e Oito Cidades Levíticas e a Fidelidade Total de Deus',
    verse_range: '1-45',
    biblical_text: 'Os levitas reivindicam cidades com seus pastos conforme a palavra do Senhor e recebem quarenta e oito cidades espalhadas entre todas as tribos; o capítulo encerra com o veredito áureo: \'De todas as boas promessas que o Senhor fizera à casa de Israel, nenhuma falhou; tudo se cumpriu\'.',
    exposition: 'A dispersão intencional dos levitas por todas as tribos assegurava que a instrução da Lei, o testemunho do culto e o ministério pastoral estivessem ao alcance diário de cada cidadão. O encerramento com o atestado da infalibilidade divina celebra a vitória cabal da aliança.',
    life_application: 'Deus é absolutamente fiel e não deixa nenhuma de Suas promessas cair por terra. Mesmo que o cumprimento pareça levar anos ou atravessar desertos, confie: tudo o que Ele prometeu se cumprirá.'
  },

  // Josué 22
  {
    book: 'Josué',
    chapter: 22,
    section_order: 1,
    section_title: 'O Retorno das Tribos Orientais e o Altar do Testemunho no Jordão',
    verse_range: '1-34',
    biblical_text: 'Josué despede com honra e bênção as tribos de Rúben, Gade e Manassés após anos de fidelidade militar na vanguarda; ao atravessarem o Jordão, constroem um altar imponente; Israel se prepara para guerrear temendo apostasia, mas Fineias investiga e descobre que o altar é memorial de unidade fraterna (\'Ede\').',
    exposition: 'O episódio revela maturidade admirável na resolução de conflitos: o zelo santo pela pureza do culto é acompanhado de apuração prudente antes de qualquer ação armada. O diálogo franco desarma mal-entendidos e celebra a unidade indissolúvel do povo de Deus.',
    life_application: 'Não tome atitudes agressivas com base em boatos ou impressões precipitadas. Converse com amor, busque esclarecer os fatos e preserve com sabedoria a unidade e a paz com seus irmãos.'
  },

  // Josué 23
  {
    book: 'Josué',
    chapter: 23,
    section_order: 1,
    section_title: 'O Discurso de Despedida aos Líderes: O Chamado ao Amor Fiel a Deus',
    verse_range: '1-16',
    biblical_text: 'Passados muitos dias, já idoso, Josué convoca todos os anciãos, juízes e oficiais de Israel; lembra que o próprio Senhor lutou por eles e exorta: \'Apegai-vos ao Senhor vosso Deus... guardai com diligência as vossas almas para amardes ao Senhor vosso Deus\', alertando contra alianças com os cananeus restantes.',
    exposition: 'O testamento espiritual de Josué aos líderes enfatiza a primazia do amor a Deus sobre qualquer sucesso militar ou prosperidade material. A perseverança na fé é uma vigília diária da alma contra as ciladas sutis do mundanismo e da acomodação.',
    life_application: 'Cuide com vigilância e afeto da sua comunhão íntima com o Senhor. Não permita que o orgulho das conquistas ou influências externas esfriem o seu amor e zelo pela presença de Deus.'
  },

  // Josué 24
  {
    book: 'Josué',
    chapter: 24,
    section_order: 1,
    section_title: 'O Pacto Solene em Siquém: \'Eu e a Minha Casa Serviremos ao Senhor\'',
    verse_range: '1-33',
    biblical_text: 'Josué reúne todas as tribos em Siquém recapitulando a graça soberana desde Abraão; convoca à decisão sem ambiguidades: \'Escolhei hoje a quem sirvais... porém eu e a minha casa serviremos ao Senhor\'; o povo jura lealdade; Josué erige uma pedra testemunha sob o carvalho do santuário; morte e sepultamento de Josué e Eleazar, e os ossos de José são sepultados em paz.',
    exposition: 'O livro encerra no mesmo local sagrado onde Deus apareceu pela primeira vez a Abraão em Canaã. Josué rejeita a religiosidade neutra ou dividida, exigindo decisão voluntária e definitiva de aliança. A sepultura dos ossos de José em Siquém fecha solenemente a epopeia iniciada no Egito séculos antes.',
    life_application: 'Defina a identidade espiritual e moral da sua família com convicção pública e corajosa. Escolha servir a Cristo com fidelidade integral em todos os dias da sua vida.'
  }
];

// 3. Atualizar em transação os capítulos 1 a 24 de Josué
const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
  WHERE id = ?
`);

const runUpdate = db.transaction(() => {
  for (const item of josueCapitulos) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run(
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application,
        existing.id
      );
      console.log(`🔄 Atualizado: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(
        item.book,
        item.chapter,
        item.section_order,
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application
      );
      console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

runUpdate();

const totalJosue = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Josué') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Josué') as { chapter: number }[];

console.log('\n🎉 Calibração de Josué 1 a 24 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Josué: ${totalJosue.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Josué: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
