import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Marcos',
    chapter: 1,
    section_order: 1,
    section_title: 'O Início do Evangelho e a Autoridade em Cafarnaum: O Batismo, as Tentações e os Primeiros Sinais',
    verse_range: '1-45',
    biblical_text: 'Abertura rápida com o testemunho de Isaías e a voz de João Batista no deserto clamando por conversão e batismo; Jesus vem de Nazaré e é imerso nas águas do Jordão, descendo o Espírito como pomba e ouvindo a confirmação paternal dos céus; retiro imediato para o deserto impelido pelo Espírito sob quarenta dias de provações; proclamação do Reino de Deus na Galileia e convocação decisiva de Simão, André, Tiago e João junto às redes de pesca; ensino dotado de autoridade inédita na sinagoga de Cafarnaum e libertação de um homem oprimido por espírito imundo; cura da febre da sogra de Pedro e alívio de incontáveis enfermos ao pôr do sol; oração solitária na alvorada e percurso itinerante com a cura compassiva de um homem leproso, enviado aos sacerdotes.',
    exposition: 'Marcos inaugura o Evangelho com um ritmo ágil e urgente, apresentando Jesus como o Servo resoluto e poderoso em ação. A autoridade demonstrada desfaz a mera especulação formal dos escribas e opera diretamente sobre enfermidades, possessões e marginalizações sanitárias, revelando que o Reino de Deus irrompe na história como força restauradora ativa que liberta o ser humano integralmente.',
    life_application: 'Responda prontamente aos chamados de renovação na sua caminhada sem adiar decisões essenciais de integridade. Busque momentos de retiro e reflexão silenciosa antes de assumir grandes tarefas, tratando as pessoas vulneráveis ao seu redor com compaixão autêntica e pronta disposição para servir.'
  },
  {
    book: 'Marcos',
    chapter: 2,
    section_order: 1,
    section_title: 'O Perdão dos Pecados e as Novas Realidades: A Fé sobre o Teto, a Vocação de Levi e o Senhor do Sábado',
    verse_range: '1-28',
    biblical_text: 'Regresso a Cafarnaum com casa repleta e a descida audaciosa de um paralítico pelo teto desmanchado por quatro companheiros, culminando no perdão das suas culpas e no imediato restabelecimento físico perante o escândalo dos mestres da lei; passagem pela coletoria e chamamento de Levi, sentando-se em banquete com cobradores e marginalizados sob o lema de que os sãos não necessitam de médico mas sim os enfermos; debate sobre o jejum comparado à presença do noivo, ao remendo em veste velha e ao vinho novo em odres novos; e o caminhar pelos campos de trigo no sábado com a defesa dos discípulos famintos que colhiam espigas, declarando que o sábado foi feito por causa do homem e não o homem por causa do sábado.',
    exposition: 'O capítulo 2 articula a autoridade redentora de Jesus frente às tradições fossilizadas do judaísmo rabínico. O perdão outorgado ao paralítico reivindica prerrogativas divinas irrevogáveis, enquanto a metáfora dos odres novos e a releitura da ética sabática desconstroem o formalismo excludente, estabelecendo que as estruturas institucionais devem obrigatoriamente servir à dignidade e preservação da vida humana.',
    life_application: 'Não permita que rotinas inflexíveis ou julgamentos preconceituosos o afastem da sensibilidade para com quem precisa de apoio e recomeço. Seja criativo e solidário na cooperação com amigos em dificuldades e pratique uma fé que acolhe e liberta em vez de condenar.'
  },
  {
    book: 'Marcos',
    chapter: 3,
    section_order: 1,
    section_title: 'A Cura da Mão Ressequida e a Escolha dos Doze: A Casa Firme e a Verdadeira Família Espiritual',
    verse_range: '1-35',
    biblical_text: 'Entrada na sinagoga perante olhares acusadores e a cura de um homem com a mão atrofiada no sábado, gerando aliança conspiratória entre fariseus e herodianos; retiro para o mar atraindo multidões da Galileia, Judeia, Jerusalém e regiões vizinhas; subida a uma colina e nomeação oficial dos doze apóstolos para estarem com Ele, proclamarem a mensagem e terem autoridade de libertação; acusação caluniosa de escribas de Jerusalém afirmando que operava por conluio com Belzebu, refutada pela contradição irreconciliável de uma casa ou reino dividido contra si mesmo; advertência grave sobre o fechamento da consciência contra o Espírito restaurador; e chegada de sua mãe e irmãos ao exterior do recinto, redefinindo os vínculos familiares a partir da prática sincera da vontade divina.',
    exposition: 'Marcos 3 estrutura a nova comunidade messiânica contrastando-a com a oposição obstinada dos poderes estabelecidos. A instituição dos Doze reconstitui simbolicamente as doze tribos do novo povo da aliança sob bases espirituais; a refutação aos escribas expõe a perversidade de rotular o bem límpido como malícia diabólica, definindo a afinidade com Cristo não pelo laço de consanguinidade, mas pela obediência ativa à justiça do Reino.',
    life_application: 'Zele pela coerência moral do seu discernimento, recusando a tendência de depreciar ou acusar levianamente boas obras alheias movido por ressentimento ou inveja. Construa alianças saudáveis fundadas em propósitos nobres e na prática sincera de atitudes éticas perante a sociedade.'
  },
  {
    book: 'Marcos',
    chapter: 4,
    section_order: 1,
    section_title: 'As Parábolas da Semente e o Domínio do Mar: A Germinação Silenciosa e a Pacificação das Águas',
    verse_range: '1-41',
    biblical_text: 'Instrução à margem do lago a partir de um barco narrando a parábola do semeador e os quatro destinos das sementes, alertando sobre a prontidão da escuta; diálogo reservado com os companheiros sobre a chave hermenêutica da parábola aplicada às disposições da mente humana; analogia da luz que deve ser colocada no candelabro para clarear e a regra da atenção no ouvir; parábola singular da semente que brota e cresce espontaneamente sem que o agricultor compreenda o mistério até à foice da colheita; parábola do pequeno grão de mostarda que se torna abrigo frondoso para as aves; e travessia noturna sob tempestade feroz com o barco a inundar enquanto Jesus dorme sobre uma almofada, acordado pelo clamor desesperado dos discípulos e repreendendo os ventos com o imperativo de silêncio e calma, interrogando-os sobre a ausência de fé.',
    exposition: 'O capítulo 4 revela a dinâmica misteriosa e paciente do Reino de Deus em oposição a expectativas de revolução violenta ou imediata. A parábola da terra que produz por si mesma enfatiza a soberania invisível da verdade que frutifica sem dependência do controle humano; o milagre marítimo projeta a divindade criadora de Jesus sobre as forças caóticas da natureza, exigindo dos discípulos a transição do medo paralisante para a confiança convicta.',
    life_application: 'Faça o seu papel semeando boas ações, palavras honestas e trabalho dedicado, tendo a paciência necessária para aguardar a frutificação no momento oportuno. Mantenha a serenidade interior perante momentos de crise e turbulência, confiando que a paz da mente supera as intempéries passageiras.'
  },
  {
    book: 'Marcos',
    chapter: 5,
    section_order: 1,
    section_title: 'O Resgate de Vidas Oprimidas e a Superação da Morte: O Geraseno, a Mulher Restaurada e a Filha de Jairo',
    verse_range: '1-43',
    biblical_text: 'Desembarque na região dos gerasenos com a libertação profunda de um homem acorrentado entre sepulcros em agonia autodestrutiva, recuperado em plena sanidade mental e instruído a testemunhar a misericórdia recebida aos seus familiares em Decápolis; retorno de barco à outra margem acolhendo o apelo humilde de Jairo, líder da sinagoga, cuja filha se encontrava à beira da morte; no trajeto através da multidão compacta, cura instantânea de uma mulher que sofria de hemorragia crónica havia doze anos ao tocar com fé tímida na orla do Seu manto, despedida em paz de sua aflição; chegada da notícia fatídica da morte da jovem respondida com o encorajamento de não temer e apenas crer; e entrada na residência fúnebre com a ressurreição carinhosa da menina mediante a ordem de levantar-se, acompanhada da recomendação de alimentá-la.',
    exposition: 'Marcos 5 entrelaça três narrativas que manifestam a soberania total de Cristo sobre a exclusão demoníaca marginal, a impureza ritual sanitária e a inevitabilidade da morte física. Ao acolher tanto o líder socialmente respeitado quanto a mulher empobrecida e o homem desterrado entre sepulturas, o Evangelho demonstra a amplitude inclusiva da redenção que devolve cada pessoa à dignidade e à convivência comunitária.',
    life_application: 'Aproxime-se dos desafios existenciais e das pessoas feridas com esperança inabalável, sem ceder ao pessimismo derrotista que dá causas nobres por perdidas. Cultive a sensibilidade para apoiar quem sofre em silêncio e exerça o cuidado atento que restaura vidas no ambiente onde atua.'
  },
  {
    book: 'Marcos',
    chapter: 6,
    section_order: 1,
    section_title: 'A Incredulidade em Nazaré e o Banquete no Deserto: O Envio dos Doze, o Martírio de João e o Andar sobre as Ondas',
    verse_range: '1-56',
    biblical_text: 'Ensino na sinagoga de Nazaré defrontando-se com o preconceito da população local ligado às Suas origens modestas de carpinteiro e laços consanguíneos, espantando-Se com a falta de confiança e curando apenas poucos enfermos; envio dos doze apóstolos aos pares com autoridade espiritual e austeridade de provisões materiais; narrativa retrospectiva do banquete corrupto de Herodes com a dança da filha de Herodias culminando na decapitação cruel de João Batista na masmorra; regresso dos apóstolos relatando a missão e retirada para repouso no deserto, tomada de compaixão perante a multidão desamparada como ovelhas sem pastor; multiplicação miraculosa de cinco pães e dois peixes saciando fartamente cinco mil famílias; e a travessia noturna sob ventos adversos com Jesus caminhando sobre as águas acalmando o sobressalto do grupo, seguida de inúmeras restaurações em Genesaré.',
    exposition: 'O capítulo 6 confronta os banquetes da morte e da vida: a orgia cortesã de Herodes marcada por intriga homicida opõe-se à refeição solidária no descampado onde a partilha humilde gera abundância comunitária. A incapacidade de Nazaré acolher a graça revela como o hábito desatento bloqueia o bem, ao passo que a missão partilhada dos apóstolos consolida a pedagogia da dependência e do serviço despojado.',
    life_application: 'Não permita que o convívio rotineiro ou a proximidade familiar o façam subestimar o valor e o potencial das pessoas ao seu redor. Pratique a generosidade ativa e a partilha dos seus recursos com quem tem carência, confiando que pequenos gestos colocados em benefício comum geram fartura e esperança.'
  },
  {
    book: 'Marcos',
    chapter: 7,
    section_order: 1,
    section_title: 'As Tradições Humanas e a Purificação do Interior: A Fé da Siro-Fenícia e a Abertura dos Sentidos em Decápolis',
    verse_range: '1-37',
    biblical_text: 'Inquirição de escribas e fariseus sobre os discípulos ingerirem alimentos com mãos cerimonialmente impuras, desmascarada pela hipocrisia de honrar com lábios enquanto o coração permanece apartado dos mandamentos vitais; denúncia da anulação do dever filial de sustento por meio de subterfúgios religiosos; proclamação aberta de que nada vindo do exterior contamina o ser moral, mas sim os maus intentos que brotam de dentro; retiro aos confins de Tiro onde uma mulher grega siro-fenícia clama pela cura de sua filha e replica com inteligência e humildade de fé, obtendo a libertação imediata da jovem; e trânsito pela região de Decápolis onde um homem com deficiência auditiva e de fala é conduzido à parte, restaurado pelo toque atento e suspiro profundo, gerando aclamação pública de que tudo foi feito com excelência.',
    exposition: 'Marcos 7 desmantela o sistema de casuística ritual que substitui a justiça moral por escrúpulos exteriores de etiqueta sacra. Ao purificar simbolicamente todos os alimentos e atender a mãe estrangeira fora das fronteiras de Israel, Jesus derruba fronteiras discriminatórias ancestrais, ilustrando na cura do homem em Decápolis a restauração integral da capacidade humana de ouvir a verdade e expressar retidão.',
    life_application: 'Vigie as intenções mais íntimas da sua mente, guardando o coração contra rancores, avareza e preconceitos que contaminam as atitudes no cotidiano. Trate a todos com respeito universal independente de etnia, posição social ou origem cultural, exercendo o diálogo construtivo que liberta e pacifica.'
  },
  {
    book: 'Marcos',
    chapter: 8,
    section_order: 1,
    section_title: 'A Nova Multiplicação e o Olhar Restaurado: O Fermento Denunciado, a Confissão de Pedro e o Caminho da Cruz',
    verse_range: '1-38',
    biblical_text: 'Segunda multiplicação em território misto partindo de sete pães e poucos peixes para alimentar quatro mil homens após três dias de convivência; recusa a apresentar sinais espetaculares solicitados com segundas intenções por fariseus; alerta no barco sobre o fermento hipócrita dos líderes e a incapacidade dos discípulos de compreenderem a providência contínua; cura paulatina de um cego em Betsaida que num primeiro toque avista vultos indistintos e no segundo contempla tudo com clareza; trajeto pelas aldeias de Cesareia de Filipe com a pergunta sobre a Sua identidade e a célebre confissão de Pedro declarando-O como o Cristo; primeiro anúncio explícito do destino de rejeição, morte e ressurreição, seguido pela repreensão a Pedro por priorizar ambições humanas; e convocação da multidão estabelecendo o critério do discipulado: negar-se a si mesmo, tomar a sua cruz e preservar a alma em fidelidade ética perante o mundo.',
    exposition: 'O capítulo 8 marca o centro teológico de Marcos com uma guinada pedagógica decisiva. A cura em dois estágios do cego de Betsaida serve de espelho para a visão espiritual fragmentada dos apóstolos, que reconhecem o Messias pela confissão de Pedro mas tropeçam na necessidade do sofrimento vicário; a tomada da cruz é apresentada não como pessimismo trágico, mas como o caminho autêntico que resguarda o valor absoluto da existência humana.',
    life_application: 'Examine com sinceridade as motivações que guiam as suas escolhas, evitando a busca precipitada por sucesso superficial sem sacrifício ou compromisso real com o próximo. Esteja disposto a assumir a responsabilidade pelas causas justas mesmo quando exigirem renúncias pessoais.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'marcos' OR book = 'Marcos') AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  for (const exp of expositions) {
    deleteStmt.run(exp.chapter);
    insertStmt.run(
      exp.book, exp.chapter, exp.section_order, exp.section_title, exp.verse_range,
      exp.biblical_text, exp.exposition, exp.life_application
    );
    console.log(`✓ Marcos ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 8 de Marcos...');
seed();
console.log('Concluído com êxito!');
