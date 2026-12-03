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

const sections: ExpositionSection[] = [
  {
    book: 'Jó',
    chapter: 15,
    section_order: 1,
    section_title: 'A Acusação de Vento Oriental: Elifaz Endurece o Juízo contra a Audácia de Jó',
    verse_range: '1-35',
    biblical_text: 'Elifaz abre o segundo ciclo acusando Jó de encher o ventre com o vento oriental e destruir a piedade; afirma que a própria boca de Jó o condena por colocar-se em pé de igualdade com a sabedoria cósmica; pinta um quadro aterrorizante do ímpio que vive em sobressaltos e pavor contínuo porque estendeu a mão contra Deus, profetizando que sua tenda será devorada pelo fogo da desolação.',
    exposition: 'O segundo ciclo de debates marca o endurecimento psicológico dos interlocutores: a polidez inicial de Elifaz dá lugar à hostilidade aberta. Ao descrever a agonia e ruína do perverso, Elifaz projeta sobre Jó cada traço de castigo moral, demonstrando como dogmas fechados tornam teólogos incapazes de consolar a dor humana genuína.',
    life_application: 'Não endureça suas palavras nem trate com aspereza quem clama em meio a dores profundas. Vigie sua língua para que seus conselhos transmitam graça e amparo, em vez de julgamento implacável.',
  },
  {
    book: 'Jó',
    chapter: 16,
    section_order: 1,
    section_title: 'Consoladores Molestos: O Rosto Intumescido de Choro e a Testemunha nas Alturas',
    verse_range: '1-22',
    biblical_text: 'Jó repele os argumentos: \'Miseráveis consoladores sois todos vós\'; lamenta que se estivesse no lugar deles poderia abalar a cabeça com discursos ocos, mas preferiria confortar com palavras brandas; descreve a violência de sua provação: Deus o despedaça, homens arreganham os dentes e o alvo de flechas é transpassado sem piedade; apega-se à esperança celeste: \'Eis que agora mesmo a minha testemunha está no céu, e nas alturas o meu fiador\'.',
    exposition: 'A genialidade poética de Jó atinge aqui a essência do paradoxo existencial: o mesmo Deus que parece atacá-lo como um guerreiro implacável na terra é Aquele em quem Jó busca refúgio e apela como sua \'Testemunha\' e \'Fiador\' nas alturas celestes. A fé genuína recorre a Deus contra a própria aparência exterior das circunstâncias terrenas.',
    life_application: 'Quando todos os apoios terrenos falharem e até os amigos mais íntimos se tornarem acusadores, firme sua confiança no céu. Você tem em Deus uma testemunha fiel e um fiador eterno que conhece a verdade do seu coração.',
  },
  {
    book: 'Jó',
    chapter: 17,
    section_order: 1,
    section_title: 'O Alento que se Apaga: A Sepultura como Lar e a Esperança que Desce ao Pó',
    verse_range: '1-16',
    biblical_text: 'Jó sente seu espírito esgotado e seus dias extintos; clama a Deus por uma garantia perante Ele mesmo; queixa-se de ter sido posto como provérbio dos povos e homem em cujo rosto se cospe; apesar do escândalo que seu sofrimento causa aos retos, afirma que o inocente de mãos limpas se fortalecerá mais e mais; encerra contemplando a sepultura como sua casa e a podridão como mãe e irmã.',
    exposition: 'O capítulo une realismo doloroso à firmeza moral inabalável: Jó encara a proximidade física da morte sem máscaras ilusórias, mas rejeita ceder à hipocrisia. A convicção de que \'o homem de mãos puras se fortalece mais e mais\' atesta que a retidão moral é um valor intrínseco, que permanece digno mesmo quando o desfecho imediato for a cova.',
    life_application: 'Permaneça firme no caminho da integridade e da retidão, independentemente das perdas visíveis ou da falta de reconhecimento imediato. A pureza de caráter perante Deus é a sua maior força nas noites mais escuras.',
  },
  {
    book: 'Jó',
    chapter: 18,
    section_order: 1,
    section_title: 'A Retórica Agressiva de Bildade: Os Laços Ocultos e a Memória Extinta do Ímpio',
    verse_range: '1-21',
    biblical_text: 'Bildade irrita-se com a postura de Jó e pergunta por que são tratados como animais estúpidos; descreve o destino inevitável do perverso cujos passos são embaraçados por laços, armadilhas e redes armadas no caminho; afirma que terrores o assombrarão por todos os lados, sua força será devorada pela fome, a enfermidade roerá seus membros e seu nome será varrido da face da terra sem filhos ou memória.',
    exposition: 'Bildade constrói uma das mais severas litanias poéticas sobre a aniquilação do ímpio, com clara alusão direta à situação pessoal de Jó (perda de filhos, tumores no corpo, isolamento social). Seu dogmatismo insensível transforma a teologia em arma punitiva, ignorando que Deus governa a história por caminhos que transcendem fórmulas simplórias de causa e efeito.',
    life_application: 'Evite conclusões precipitadas sobre o caráter das pessoas com base em adversidades materiais ou enfermidades corporais. Deixe o juízo definitivo para Deus e pratique o acolhimento compassivo.',
  },
  {
    book: 'Jó',
    chapter: 19,
    section_order: 1,
    section_title: 'O Ponto Culminante da Fé: A Solidão Extrema e a Certeza do Redentor que Vive',
    verse_range: '1-29',
    biblical_text: 'Jó lamenta a crueldade dos amigos que o humilham sem cessar; chora o abandono total de irmãos, conhecidos, servos, da própria esposa e até de crianças na praça; os ossos apegam-se à sua pele; suplica compaixão aos amigos; de repente, o desespero dissolve-se na mais sublime confissão profética: \'Porque eu sei que o meu Redentor vive, e por fim se levantará sobre a terra; e depois de consumida a minha pele, ainda em minha carne verei a Deus\'.',
    exposition: 'Jó 19 é o vértice espiritual e cristológico do livro: das profundezas da rejeição social mais humilhante brota a proclamação imortal do Goel (Redentor/Vingador da aliança). Jó não apenas antecipa a ressurreição corpórea escatológica, mas afirma com convicção inabalável que Deus vindicará pessoalmente a sua causa e que seus próprios olhos O contemplarão em triunfo.',
    life_application: 'Ancore sua alma na certeza inabalável de que o seu Redentor vive e tem a última palavra sobre a sua vida. Nenhuma perda, humilhação ou dor terrena pode apagar a esperança da vitória final e eterna que você tem em Deus.',
  },
  {
    book: 'Jó',
    chapter: 20,
    section_order: 1,
    section_title: 'A Fúria de Zofar: A Alegria Efêmera do Perverso e o Veneno do Áspide nas Entranhas',
    verse_range: '1-29',
    biblical_text: 'Zofar intervém movido por ressentimento interior: declara com veemência que o júbilo do ímpio é breve e a alegria do hipócrita dura apenas um momento; ainda que sua soberba suba até os céus, perecerá como o próprio esterco; a riqueza roubada que engoliu com deleite transformar-se-á em veneno de áspide em suas entranhas, obrigando-o a vomitá-la; os céus revelarão sua iniquidade e a terra se levantará contra ele.',
    exposition: 'Zofar reflete a indignação dogmática ferida pela esperança brilhante proclamada por Jó no capítulo anterior. Sua teologia reduz a justiça divina a uma vingança biológica e patrimonial acelerada: a pressa de Zofar em declarar que o malfeitor é sempre punido de imediato contradiz a realidade cotidiana e desrespeita a paciência pedagógica e soberana de Deus.',
    life_application: 'Não se deixe perturbar pelas aparências de satisfação ou poder ostentados por aqueles que agem com maldade. A verdade e a justiça prevalecerão no tempo de Deus; mantenha suas mãos limpas e sua consciência em paz.',
  },
  {
    book: 'Jó',
    chapter: 21,
    section_order: 1,
    section_title: 'O Escândalo da Prosperidade dos Ímpios: A Crítica Lúcida de Jó às Fórmulas Tradicionais',
    verse_range: '1-34',
    biblical_text: 'Jó pede silêncio e desafia os amigos a encararem a realidade dos fatos: por que vivem os ímpios, envelhecem e se tornam poderosos em forças?; suas casas estão em paz, seus rebanhos se multiplicam, seus filhos dançam ao som de harpas e tambores e descem à cova em tranquilidade, apesar de dizerem a Deus: \'Retira-te de nós, não desejamos conhecer os teus caminhos\'; pergunta com ironia: \'Como podeis consolar-me com palavras vãs, quando nas vossas respostas só resta engano?\'.',
    exposition: 'Jó desmonta com precisão empírica e coragem intelectual os clichês teológicos dos amigos. Ao demonstrar que muitos homens perversos vivem confortavelmente e morrem em paz exterior, Jó quebra a teoria da retribuição matemática e obriga a teologia a encarar o mistério da providência que permite o bem aos maus no tempo presente.',
    life_application: 'Não meça a aprovação ou presença de Deus meramente pela abundância de bens materiais. Fuja de teologias superficiais que associam prosperidade externa imediata à santidade interior.',
  },
  {
    book: 'Jó',
    chapter: 22,
    section_order: 1,
    section_title: 'O Terceiro Ciclo: A Acusação Caluniosa de Elifaz e o Apelo à Reconciliação',
    verse_range: '1-30',
    biblical_text: 'Elifaz abre o terceiro ciclo argumentando que o homem, mesmo sábio, nada pode acrescentar a Deus; desesperado para defender sua tese, inventa acusações falsas contra Jó: afirma que ele reteve penhores sem causa, negou água ao cansado, tirou o pão do faminto e despediu viúvas de mãos vazias; aconselha Jó com famosa exortação devocional: \'Reconcilia-te, pois, com Deus, e tem paz, e assim te sobrevirá o bem... se te voltares ao Todo-Poderoso, serás edificado\'.',
    exposition: 'O debate atinge seu patamar ético mais lamentável: para manter intacto seu sistema lógico, Elifaz apela para a mentira e a difamação caluniosa, acusando Jó de crimes de avareza e opressão social que ele jamais cometera. Paradoxalmente, suas palavras finais trazem um dos mais belos apelos à reconciliação de toda a Escritura, manchado apenas pela falsidade do diagnóstico prévio.',
    life_application: 'Jamais levante acusações falsas ou calúnias contra o próximo para validar seus próprios argumentos ou defender posições pessoais. Una o rigor da verdade com a pureza e a honestidade em todas as suas conversas.',
  },
  {
    book: 'Jó',
    chapter: 23,
    section_order: 1,
    section_title: 'O Tribunal Invisível: A Busca pelo Criador no Oriente e Ocidente e o Ouro no Fogo',
    verse_range: '1-17',
    biblical_text: 'Jó suspira pelo acesso ao tribunal de Deus: \'Ah! se eu soubesse onde o poderia achar!\'; anseia por apresentar seus argumentos e ouvir as razões do Todo-Poderoso, convicto de que Ele não usaria Sua onipotência para esmagá-lo, mas lhe daria ouvidos; busca a Deus à frente, atrás, à esquerda e à direita, mas não O vê; confia plenamente em Sua onisciência: \'Mas Ele sabe o caminho que tomo; provando-me Ele, sairei como o ouro\'.',
    exposition: 'O capítulo expressa o paradoxo do \'silêncio de Deus\': a ausência de percepção sensível não abala a certeza da soberania divina. A metáfora do ouro refinado no crisol revela a intuição espiritual de Jó: ele compreende que a aflição atua como processo de purificação e vindicação moral, do qual sua integridade emergirá brilhante e incontestável.',
    life_application: 'Mesmo nas estações em que Deus parecer silencioso ou oculto aos seus olhos, confie que Ele conhece milimetricamente cada passo da sua jornada. A prova presente refinará a sua fé e fará resplandecer a glória de Deus na sua vida.',
  },
  {
    book: 'Jó',
    chapter: 24,
    section_order: 1,
    section_title: 'A Injustiça Social na Terra: A Opressão dos Pobres e o Juízo que Aguarda os Perversos',
    verse_range: '1-25',
    biblical_text: 'Jó pergunta por que o Todo-Poderoso não reserva dias fixos de julgamento para que os retos vejam o castigo dos perversos; traça um comovente painel da injustiça social no mundo: homens que removem marcos de propriedades, roubam o jumento do órfão, tomam o boi da viúva e deixam os pobres desnudos no frio, recolhendo restos das vinhas alheias; assassinos, adúlteros e ladrões operam nas trevas; declara que, embora Deus pareça tolerar a soberba deles por um tempo, serão ceifados como pontas de espigas.',
    exposition: 'Jó volta seus olhos da tragédia particular para a dor universal dos vulneráveis da sociedade: sua sensibilidade ética solidariza-se com os espoliados da terra. Ele confronta a providência divina com a pergunta perturbadora sobre o silêncio temporal de Deus perante as desigualdades gritantes, concluindo que o juízo final e inevitável aguarda todo opressor.',
    life_application: 'Tenha um coração sensível e comprometido com a justiça social e a defesa dos vulneráveis. Não seja conivente com a exploração e a opressão; confie que o justo Juiz não deixará a iniquidade impune.',
  },
  {
    book: 'Jó',
    chapter: 25,
    section_order: 1,
    section_title: 'A Brevidade e o Esgotamento de Bildade: O Homem como Verme diante da Pureza Divina',
    verse_range: '1-6',
    biblical_text: 'Bildade intervém com brevidade extrema de seis versículos: exalta o domínio e o temor de Deus que estabelece a paz nas alturas celestes e sobre cujo exército não há número; indaga retoricamente: \'Como pode o homem ser justo para com Deus, ou como pode ser puro o nascido de mulher?\'; declara que até a lua não brilha e as estrelas não são limpas aos olhos de Deus, quanto menos o mortal, que é um verme, e o filho do homem, que é um bicho.',
    exposition: 'O terceiro discurso de Bildade revela o esgotamento intelectual e teológico dos debatedores: sem respostas aos fatos apresentados por Jó, resta-lhe apenas reiterar lugares-comuns sobre a insignificância humana. A redução do ser humano à categoria de \'verme\' distorce a dignidade da criatura feita à imagem de Deus para defender um formalismo religioso falido.',
    life_application: 'Não diminua a dignidade humana nem use a pequenez do homem como desculpa para se afastar da santidade e da graça. Você foi criado com valor incomparável aos olhos de Deus e é chamado a andar em comunhão viva com o Pai.',
  },
  {
    book: 'Jó',
    chapter: 26,
    section_order: 1,
    section_title: 'A Ironia de Jó e o Hino à Majestade Cósmica: O Sussurro e a Força do Trovão de Deus',
    verse_range: '1-14',
    biblical_text: 'Jó responde a Bildade com cortante ironia: \'Como tens ajudado o que não tem força, e salvado o braço que não tem vigor!\'; passa a entoar uma magnífica descrição da majestade cósmica de Deus: o Criador suspende a terra sobre o nada, prende as águas nas nuvens grossas sem que se rasguem, cerca a face das águas até aos confins da luz e das trevas, e com Seu Espírito ornou os céus; conclui em reverência: \'Eis que estas coisas são apenas as orlas dos seus caminhos; e quão pequeno é o sussurro que ouvimos dele! Mas o trovão do seu poder, quem o poderá compreender?\'.',
    exposition: 'Jó demonstra que compreende a grandeza de Deus com muito mais elevação poética do que seus amigos inquisidores. A declaração de que Deus \'suspende a terra sobre o nada\' antecipa a perspectiva cósmica com rara intuição lírica, enquanto a distinção entre as \'orlas\' e o \'trovão\' estabelece que a mente humana capta apenas um sussurro da infinita glória do Criador.',
    life_application: 'Contemple a criação e curve-se em reverência perante o imenso poder e sabedoria de Deus. Reconheça com humildade os limites do seu entendimento diante dos mistérios grandiosos do universo e da soberania divina.',
  },
  {
    book: 'Jó',
    chapter: 27,
    section_order: 1,
    section_title: 'O Juramento de Integridade: A Recusa em Mentir e o Vazio da Esperança do Hipócrita',
    verse_range: '1-23',
    biblical_text: 'Jó reassume seu discurso sob juramento: \'Tão certo como vive Deus, que me tirou o direito... enquanto houver em mim alento, não falarão os meus lábios injustiça, nem a minha língua pronunciará engano; longe de mim que eu vos justifique; até que eu morra, nunca apartarei de mim a minha integridade\'; reafirma que sua justiça é mantida sem que seu coração o censure; encerra descrevendo que, no final, o hipócrita não terá paz, pois quando Deus lhe arrancar a alma, a tempestade o arrebatará.',
    exposition: 'Zofar silencia no terceiro ciclo e Jó domina o debate. O juramento solene de Jó é o ápice da fidelidade à verdade: ele prefere morrer sob o estigma de sofredor a aceitar falsas culpas impostas pelos amigos para salvar aparências. A consciência limpa torna-se seu refúgio inabalável perante a acusação humana e a aparente severidade das circunstâncias.',
    life_application: 'Nunca negocie a sua integridade nem confesse culpas inexistentes por conveniência social ou alívio de pressões externas. Conserve a sua consciência limpa diante de Deus, pois a verdade é a âncora inquebrável da sua vida.',
  },
  {
    book: 'Jó',
    chapter: 28,
    section_order: 1,
    section_title: 'O Hino à Sabedoria: O Ouro das Minas Profundas e o Tesouro que só se Acha no Temor a Deus',
    verse_range: '1-28',
    biblical_text: 'O poema magistral sobre a engenharia humana: homens cavam poços nas trevas, suspendem-se em abismos, penetram as rochas com picaretas e desviam rios para extrair prata, ouro, ferro, safiras e pedras preciosas da terra; o texto ergue a pergunta crucial: \'Mas onde se achará a sabedoria? E onde está o lugar do entendimento?\'; nem o abismo, nem o ouro fino de Ofir, nem o cristal podem comprá-la; conclui com o oráculo solene: \'Eis que o temor do Senhor é a sabedoria, e o apartar-se do mal é o entendimento\'.',
    exposition: 'Jó 28 é considerado uma das obras-primas da literatura universal: a exploração mineral ilustra o limite da inteligência tecnológica humana. O homem é capaz de perfurar as entranhas da terra em busca de pedras raras, mas é totalmente incapaz de fabricar ou comprar a verdadeira sabedoria. O capítulo fecha redefinindo a sabedoria como atitude espiritual e moral: reverenciar a Deus e rejeitar o mal.',
    life_application: 'Busque a sabedoria divina acima de qualquer conquista técnica, científica ou financeira. O verdadeiro discernimento para viver com nobreza e paz não se adquire com riquezas, mas cultivando o temor reverente a Deus e o amor à retidão.',
  },
  {
    book: 'Jó',
    chapter: 29,
    section_order: 1,
    section_title: 'A Saudade dos Dias de Glória: A Lâmpada de Deus sobre a Tenda e a Honra Pública aos Pés de Jó',
    verse_range: '1-25',
    biblical_text: 'Jó suspira pelos meses passados quando a lâmpada de Deus brilhava sobre sua cabeça e o Todo-Poderoso ainda estava com ele; lembra com lirismo a honra social: quando saía à praça, jovens recuavam com reverência, anciãos levantavam-se, príncipes continham suas palavras e a boca dos nobres emudecia; a razão de tanto prestígio era seu compromisso ético: \'Porque eu livrava o pobre que clamava, o órfão que não tinha quem o ajudasse, fazia cantar de júbilo o coração da viúva e era olhos para o cego e pés para o coxo\'.',
    exposition: 'A elegia de Jó reconstrói o modelo bíblico do líder comunitário ideal: seu prestígio na sociedade patriarcal não provinha do medo ou da tirania econômica, mas de uma compaixão ativa que transformava a justiça em vestimenta diária. O relato refuta em definitivo as calúnias tecidas por Elifaz no capítulo 22 sobre omissão diante dos desvalidos.',
    life_application: 'Use sua influência, força e recursos para amparar os necessitados e ser voz para os que não têm vez. O serviço desinteressado aos que sofrem é a mais alta expressão de nobreza moral e atrai o favor do Senhor.',
  },
  {
    book: 'Jó',
    chapter: 30,
    section_order: 1,
    section_title: 'A Humilhação Presente: O Escárnio dos Marginais, o Clamor sem Resposta e a Harpa de Pranto',
    verse_range: '1-31',
    biblical_text: 'Jó contrapõe o passado luminoso à crueldade do presente: homens vis e insolentes, cujos pais ele não admitiria entre os cães do seu rebanho, agora zombam dele e cospem no seu caminho sem receio; dores atrozes e terrores o perseguem como o vento; clama a Deus e recebe aparente silêncio: \'Clamo a ti, e não me respondes; estou em pé, mas apenas olhas para mim; tornaste-te cruel para comigo\'; sua pele escurece e queima de febre, e encerra: \'A minha harpa tornou-se em luto, e o meu órgão em voz dos que choram\'.',
    exposition: 'A antítese entre os capítulos 29 e 30 expressa o choque existencial do justo desonrado. A dor física dos tumores é agravada pelo escárnio dos setores mais degradados da sociedade, que se vingam do antigo juiz honrado. A honestidade lancinante com que Jó descreve a aparente crueldade do silêncio de Deus expressa o clímax da solidão do sofredor antes da intervenção final.',
    life_application: 'Não se desespere quando enfrentar temporadas de desprezo injusto, ingratidão ou aparente abandono. Deus continua presente mesmo no silêncio e nas lágrimas; preserve a integridade da sua fé enquanto a tempestade não passa.',
  },
  {
    book: 'Jó',
    chapter: 31,
    section_order: 1,
    section_title: 'A Apologia Final da Inocência: A Aliança com os Olhos e o Juramento Ético da Vida',
    verse_range: '1-40',
    biblical_text: 'Jó encerra sua defesa pessoal com o mais elevado código ético da Antiguidade: jura que fez aliança com os seus olhos para não cobiçar donzelas; afirma que jamais andou com falsidade; invoca maldição sobre si mesmo caso tenha desprezado o direito de seus servos, retido o pão dos órfãos, colocado sua confiança no ouro de Ofir, adorado o sol e a lua em segredo, ou se alegrado com a ruína de seus inimigos; assina sua defesa desafiando o Todo-Poderoso a responder: \'Terminaram as palavras de Jó\'.',
    exposition: 'Jó 31 é a certidão de integridade que fecha a boca dos acusadores: a ética de Jó antecipa o Sermão do Monte ao situar a pureza moral não apenas nas ações externas, mas na intenção secreta dos olhos e do coração. A renúncia à cobiça sexual, à idolatria do dinheiro e à malícia contra adversários comprova que sua integridade era autêntica, deixando o palco pronto para o juízo divino.',
    life_application: 'Guarde os seus olhos e o seu coração com rigor ético contínuo. Pratique a pureza moral nos pensamentos íntimos, a justiça com seus colaboradores e o amor sincero até pelos que se opõem à sua caminhada.',
  },
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = 'Jó' AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Jó'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Jó' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Jó 15 a 31 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Jó: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Jó: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
