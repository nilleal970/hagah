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

// 2. Dados exegéticos e expositivos calibrados individualmente para Juízes (1-21) e Rute (1-4)
const juizesERuteCapitulos: ExpositionSection[] = [
  // --- LIVRO DE JUÍZES (Capítulos 1 a 21) ---

  // Juízes 1
  {
    book: 'Juízes',
    chapter: 1,
    section_order: 1,
    section_title: 'A Conquista Incompleta e as Raízes da Concessão Territorial',
    verse_range: '1-36',
    biblical_text: 'Judá e Simeão avançam contra Adoni-Bezeque e tomam Jerusalém; Calebe concede Acsa a Otniel por tomar Quiriate-Sefer; as tribos de Manassés, Efraim, Zebulom, Aser e Naftali toleram os cananeus sob tributo.',
    exposition: 'A transição pós-Josué revela fraqueza espiritual precoce: a vitória inicial de Judá é ofuscada pela hesitação das demais tribos em cumprir a ordem divina de expulsão total, preferindo o lucro cômodo do tributo à obediência santa.',
    life_application: 'Não faça acordos de conveniência com aquilo que Deus ordenou afastar da sua vida. Concessões pequenas no presente geram laços de tropeço e amargura no futuro.'
  },

  // Juízes 2
  {
    book: 'Juízes',
    chapter: 2,
    section_order: 1,
    section_title: 'O Anjo em Boquim e a Roda Espiral dos Ciclos de Juízes',
    verse_range: '1-23',
    biblical_text: 'O Anjo do Senhor sobe de Gilgal a Boquim denunciando a quebra da aliança e o povo chora; morre a geração de Josué e surge outra que não conhecia ao Senhor; instala-se o ciclo recorrente de apostasia, opressão inimiga, clamor e envio de juízes libertadores.',
    exposition: 'O capítulo 2 estabelece a chave teológica de todo o livro: a quebra na transmissão familiar da fé gerou amnésia espiritual coletiva. A misericórdia de Deus é revelada no levantamento dos juízes, embora a apostasia se agravasse a cada ciclo.',
    life_application: 'A fé bíblica precisa ser cultivada e transmitida ativamente no lar. Não permita que a rotina apague a memória das obras de Deus no coração das novas gerações.'
  },

  // Juízes 3
  {
    book: 'Juízes',
    chapter: 3,
    section_order: 1,
    section_title: 'Otniel, a Audácia Canhota de Eúde e a Aguilhada de Sangar',
    verse_range: '1-31',
    biblical_text: 'Israel serve a Cusã-Risataim e é liberto por Otniel cheio do Espírito; sob a opressão moabita, Eúde usa um punhal secreto com a mão esquerda e abate o rei Eglom; Sangar liberta Israel matando seiscentos filisteus com uma aguilhada de bois.',
    exposition: 'Deus usa instrumentos variados e métodos imprevisíveis: da nobreza de Otniel à audácia tática de um homem canhoto (Eúde) e à ferramenta rústica de trabalho de Sangar. A libertação provém do poder divino e não da sofisticação dos meios humanos.',
    life_application: 'Deus pode usar os seus talentos particulares e os recursos mais simples que estão nas suas mãos para trazer vitória e restauração. Coloque suas habilidades à disposição do Reino.'
  },

  // Juízes 4
  {
    book: 'Juízes',
    chapter: 4,
    section_order: 1,
    section_title: 'O Ministério Profético de Débora, Baraque e a Tenda de Jael',
    verse_range: '1-24',
    biblical_text: 'Débora julga Israel sob a palmeira e convoca Baraque para enfrentar o general Sísera e seus novecentos carros de ferro; Baraque vacila sem a presença dela; Deus entrega Sísera nas mãos de Jael, que o executa com uma estaca de tenda.',
    exposition: 'A liderança lúcida, profética e corajosa de Débora destaca-se em uma era de paralisia e covardia moral. O cumprimento da profecia através da bravura de Jael subverte as honras militares convencionais e humilha o orgulho dos carros de Sísera.',
    life_application: 'Não hesite em assumir posições de coragem quando Deus chamar você para se levantar. Seja uma voz de ânimo, discernimento espiritual e justiça em tempos de desânimo coletivo.'
  },

  // Juízes 5
  {
    book: 'Juízes',
    chapter: 5,
    section_order: 1,
    section_title: 'O Cântico Triunfal de Débora: As Estrelas que Pelejam do Céu',
    verse_range: '1-31',
    biblical_text: 'O grande hino poético de Débora e Baraque celebrando a intervenção da natureza e do Senhor; exaltação das tribos valorosas que se apresentaram e repreensão a Rúben, Gileade, Dã e Aser que permaneceram apáticos junto aos seus rebanhos e portos.',
    exposition: 'O Cântico de Débora é uma das obras-primas da lírica poética arcaica hebraica. Ele confronta a omissão covarde das tribos que colocaram o comércio e os negócios acima da causa comunitária, celebrando que os céus e as estrelas lutam a favor de quem teme ao Senhor.',
    life_application: 'Não se omita nas horas em que a sua comunidade e a causa de Deus necessitam de posicionamento firme. Envolva-se de coração e participe ativamente da batalha pela justiça.'
  },

  // Juízes 6
  {
    book: 'Juízes',
    chapter: 6,
    section_order: 1,
    section_title: 'A Vocação de Gideão no Lagar, o Altar Quebrado e os Sinais do Velo',
    verse_range: '1-40',
    biblical_text: 'Midiã devora as colheitas; Gideão malha trigo no lagar e o Anjo do Senhor o saúda: \'O Senhor é contigo, homem valoroso\'; Gideão derruba o altar de Baal de seu pai à noite; pede confirmação divina através do velo molhado no orvalho e seco na terra.',
    exposition: 'Deus enxerga a identidade forjada pela graça, não a insegurança do momento presente. Antes de combater os inimigos externos no campo militar, Gideão precisa romper com a idolatria familiar dentro do próprio quintal de sua casa.',
    life_application: 'A verdadeira coragem começa com a purificação da nossa própria vida e casa. Derrube os ídolos do comodismo e confie que o Senhor fortalece aquele que Ele envia.'
  },

  // Juízes 7
  {
    book: 'Juízes',
    chapter: 7,
    section_order: 1,
    section_title: 'A Seleção dos Trezentos, os Cântaros Quebrados e o Pânico em Midiã',
    verse_range: '1-25',
    biblical_text: 'Deus reduz o exército de 32 mil para 300 homens na prova das águas para que Israel não se vanglorie (\'A minha mão me livrou\'); os trezentos cercam o arraial à noite com trombetas, tochas ocultas em cântaros e o brado: \'Pelo Senhor e por Gideão!\';',
    exposition: 'A soberania divina opera na escassez deliberada de recursos humanos para destruir toda presunção de autossuficiência. Ao quebrar os cântaros de barro, a luz das tochas resplandece e causa confusão no arraial inimigo, tipo da luz do Evangelho em vasos de barro (2Co 4:7).',
    life_application: 'Não se apoie em grandes números ou aparências de força humana. Quando você se reconhece pequeno e dependente de Deus, o poder soberano do Senhor opera os maiores livramentos.'
  },

  // Juízes 8
  {
    book: 'Juízes',
    chapter: 8,
    section_order: 1,
    section_title: 'A Moderação com Efraim, a Vingança em Sucote e a Armadilha do Éfode de Ouro',
    verse_range: '1-35',
    biblical_text: 'Gideão acalma a ira dos homens de Efraim com palavras brandas; persegue Zeba e Zalmuna castigando os anciãos de Sucote com espinhos; recusa o título de rei (\'O Senhor reinará sobre vós\'), mas confecciona um éfode de ouro com as arrecadas dos despojos que se torna laço idólatra.',
    exposition: 'O capítulo demonstra o perigo sutil do declínio no fim de um ministério bem-sucedido. Embora Gideão rejeitasse verbalmente o título monárquico, comportou-se como soberano ao acumular esposas, nomear um filho de Abimeleque (\'Meu pai é rei\') e erguer um objeto cúltico não ordenado.',
    life_application: 'Vigie as atitudes do seu coração após grandes vitórias espirituais. Termine a sua jornada com a mesma pureza e desprendimento com que você a começou, sem buscar honras sutis para si.'
  },

  // Juízes 9
  {
    book: 'Juízes',
    chapter: 9,
    section_order: 1,
    section_title: 'A Usurpação Sangrenta de Abimeleque e a Fábula das Árvores de Jotão',
    verse_range: '1-57',
    biblical_text: 'Abimeleque massacra setenta irmãos sobre uma mesma pedra em Siquém e se proclama rei; Jotão escapa e profere a fábula das árvores e do espinheiro; guerra civil entre Abimeleque e Siquém culmina em sua morte por um pedaço de mó lançado por uma mulher em Tebes.',
    exposition: 'A ambição política desprovida do temor de Deus gera autodestruição violenta. A parábola de Jotão denuncia que homens de valor (oliveira, figueira e videira) preferem frutificar a ostentar poder estéril, enquanto o espinheiro tirânico atrai fogo destruidor sobre todos.',
    life_application: 'Fuja da busca desmedida por poder, status e autopromoção. Seja como a oliveira e a videira: concentre sua vida em gerar frutos doces e honrados de serviço a Deus e ao próximo.'
  },

  // Juízes 10
  {
    book: 'Juízes',
    chapter: 10,
    section_order: 1,
    section_title: 'Os Ministérios de Tola e Jair e a Recusa Divina à Penitência Superficial',
    verse_range: '1-18',
    biblical_text: 'Os governos moderados de Tola e Jair; nova apostasia desenfreada servindo a sete divindades pagãs; Deus entrega Israel aos filisteus e amonitas por dezoito anos e recusa o clamor hipócrita (\'Ide e clamai aos deuses que escolhestes\'); o povo lança fora os ídolos e a alma de Deus se compadece.',
    exposition: 'Deus rejeita a oração utilitária que O busca unicamente como pronto-socorro contra a dor sem abandonar o pecado. Apenas quando a confissão verbal é acompanhada pela extirpação prática dos ídolos do arraial, o coração paternal de Deus Se comove com a aflição do Seu povo.',
    life_application: 'Não busque a Deus apenas para se livrar das consequências do erro enquanto mantém o afeto pelo pecado. Pratique um arrependimento genuíno que abandona as práticas erradas e busca a santidade.'
  },

  // Juízes 11
  {
    book: 'Juízes',
    chapter: 11,
    section_order: 1,
    section_title: 'A Ascensão do Rejeitado Jefté e a Dor do Voto Precipitado',
    verse_range: '1-40',
    biblical_text: 'Jefté, filho de meretriz expulso por seus irmãos, é chamado pelos anciãos de Gileade para liderar a defesa contra Amom; dialoga com sobriedade histórica; sob o Espírito de Deus faz um voto impensado de sacrificar o primeiro que sair ao seu encontro, sendo recebido por sua única filha com adufes.',
    exposition: 'Deus usa os rejeitados pela sociedade para envergonhar a soberba humana. Contudo, a história trágica de Jefté adverte com gravidade contra o perigo do zelo religioso desprovido de conhecimento da Lei: Deus nunca ordenou sacrifícios humanos, e a ansiedade carnal por vitória produziu luto irreparável.',
    life_application: 'Seja prudente no falar e não faça promessas precipitadas nas horas de aflição. Confie na graça imerecida de Deus sem tentar negociar o favor divino através de barganhas imprudentes.'
  },

  // Juízes 12
  {
    book: 'Juízes',
    chapter: 12,
    section_order: 1,
    section_title: 'O Conflito Fratricida com Efraim, o Teste do Xibolete e os Juízes Menores',
    verse_range: '1-15',
    biblical_text: 'Os homens de Efraim insultam Jefté por não terem sido convocados para o combate; deflagra-se guerra civil onde 42 mil efraimitas são mortos nos vaus do Jordão ao não conseguirem pronunciar a senha \'Xibolete\'; os governos sucessivos de Ibsã, Elom e Abdom.',
    exposition: 'O ciúme institucional e o orgulho tribal de Efraim, antes apaziguados pela diplomacia humilde de Gideão, encontram em Jefté uma resposta implacável de massacre fratricida. O episódio retrata o esgarçamento da fraternidade nacional e a degradação espiritual interna de Israel.',
    life_application: 'Cuidado com o orgulho ferido e a disputa por protagonismo nas obras da fé. Busque a brandura pacificadora e evite que contendas internas destruam a comunhão entre irmãos.'
  },

  // Juízes 13
  {
    book: 'Juízes',
    chapter: 13,
    section_order: 1,
    section_title: 'O Anúncio Maravilhoso a Manoá e o Nascimento Consagrado de Sansão',
    verse_range: '1-25',
    biblical_text: 'Sob nova opressão filisteia de quarenta anos sem que o povo sequer clame por libertação, o Anjo do Senhor aparece à mulher estéril de Manoá anunciando o nascimento de um filho nazireu desde o ventre; o Anjo revela Seu nome como \'Maravilhoso\' e sobe na chama do altar; nasce Sansão e o Espírito do Senhor começa a movê-lo.',
    exposition: 'A graça soberana de Deus intervém por iniciativa pura quando o próprio povo já havia se acomodado à escravidão pagã sem nem orar por livramento. A consagração de Sansão deveria ser vitalícia e integral, prefigurando a separação e santidade exigidas do libertador.',
    life_application: 'Mesmo quando você se sentir estéril de forças e a sociedade estiver anestesiada pelo comodismo moral, Deus é capaz de gerar novos começos milagrosos. Viva uma vida separada e dedicada ao propósito divino.'
  },

  // Juízes 14
  {
    book: 'Juízes',
    chapter: 14,
    section_order: 1,
    section_title: 'O Enigma do Leão em Timnate e as Primeiras Concessões de Sansão',
    verse_range: '1-20',
    biblical_text: 'Sansão insiste em desposar uma filisteia de Timnate guiado pelos olhos (\'Toma-ma, porque agrada aos meus olhos\'); mata um leão novo sem armas; depois viola o voto nazireu tocando o cadáver para colher mel; propõe o enigma dos trinta lençóis aos filisteus que o decifram chantageando sua noiva.',
    exposition: 'O início da vida pública de Sansão manifesta o padrão de sua tragédia interior: dotado de força física monumental pelo Espírito, mas vulnerável às paixões dos olhos e à quebra velada de seus votos de consagração. Deus, contudo, opera misteriosamente através das circunstâncias para confrontar os opressores.',
    life_application: 'Não conduza suas decisões de vida guiado unicamente pelas aparências ou impulsos imediatistas dos olhos. Cultive o domínio próprio e respeite a integridade dos compromissos que você firmou com o Senhor.'
  },

  // Juízes 15
  {
    book: 'Juízes',
    chapter: 15,
    section_order: 1,
    section_title: 'As Raposas com Fachos, a Queixada de Asno e a Fonte de En-Hacore',
    verse_range: '1-20',
    biblical_text: 'Sansão incendeia os trigais filisteus amarrando trezentas raposas com archotes acesos; os homens de Judá atam Sansão com cordas novas para entregá-lo aos opressores; o Espírito desce sobre ele, as cordas se desfazem como linho queimado e abate mil filisteus com uma queixada de jumento fresca; Deus abre uma fenda na terra brotando água para saciar a sede mortal do libertador.',
    exposition: 'O ponto mais humilhante da narrativa é a covardia dos homens da tribo real de Judá, que preferem atar seu próprio libertador a enfrentar o império dominante. A provisão miraculosa de água em En-Hacore lembra que até os mais fortes caem em esgotamento e dependem da graça vivificadora de Deus.',
    life_application: 'Não confie na força dos seus próprios braços para se sustentar. Quando o esgotamento físico e mental atingir você após duras batalhas, clame ao Senhor e beba da água restauradora da Sua presença.'
  },

  // Juízes 16
  {
    book: 'Juízes',
    chapter: 16,
    section_order: 1,
    section_title: 'A Sedução de Dalila, os Olhos Furados e a Oração Final entre as Colunas',
    verse_range: '1-31',
    biblical_text: 'Sansão escapa de Gaza carregando os portões nos ombros até Hebrom; apaixona-se por Dalila no vale de Soreque e, após repetidas advertências, entrega o segredo do seu voto; é tosquiado, o Senhor Se retira dele sem ele o perceber e os filisteus furam seus olhos; cego no moinho, seu cabelo começa a crescer; ora a Deus no templo de Dagom e derruba as colunas principais matando mais inimigos em sua morte que em sua vida.',
    exposition: 'A advertência mais cortante da Bíblia ecoa em Juízes 16:20: \'E ele não sabia que já o Senhor se tinha retirado dele\'. Sansão brincou com a graça até perder o discernimento e a unção. O arrependimento quebrado entre as colunas do templo pagão restaura sua dignidade de fé, sendo incluído na galeria dos heróis da fé em Hebreus 11.',
    life_application: 'Não brinque com o pecado nem imagine que a unção e a misericórdia de Deus são licenças para a presunção moral. Vigie a sua mente e preserve a sua intimidade com o Senhor com temor e tremor.'
  },

  // Juízes 17
  {
    book: 'Juízes',
    chapter: 17,
    section_order: 1,
    section_title: 'A Prata Roubada da Mãe, o Ídolo Privado de Mica e o Levita de Aluguel',
    verse_range: '1-13',
    biblical_text: 'Mica confessa ter roubado prata de sua mãe, que a consagra para fazer uma imagem de escultura em sua casa nas montanhas de Efraim; Mica consagra um jovem levita errante de Belém como seu sacerdote particular sob salário, vestes e comida, dizendo: \'Agora sei que o Senhor me fará bem\'.',
    exposition: 'Os capítulos finais de Juízes formam um apêndice estarrecedor do declínio espiritual e ético no período sem autoridade. O caso de Mica expõe uma religiosidade grotesca e sincrética: roubo perdoado por idolatria doméstica e um ministro sagrado mercantilizado e alugado para legitimar o pecado familiar.',
    life_application: 'Cuidado com o perigo de tentar manipular Deus com práticas religiosas egoístas e supersticiosas. A verdadeira fé não tenta colocar Deus a serviço dos interesses próprios, mas submete toda a vida à vontade do Senhor.'
  },

  // Juízes 18
  {
    book: 'Juízes',
    chapter: 18,
    section_order: 1,
    section_title: 'A Migração Violenta de Dã, o Roubo do Santuário e a Idolatria Institucional',
    verse_range: '1-31',
    biblical_text: 'Seiscentos guerreiros da tribo de Dã buscando herança passam pela casa de Mica, roubam as imagens e o éfode e contratam o levita com proposta corporativa; atacam e queimam Laís, uma cidade pacífica e desprotegida; edificam a cidade de Dã instituindo culto idólatra até o dia do cativeiro.',
    exposition: 'A apostasia que começou no segredo do lar de Mica institucionaliza-se publicamente em toda uma tribo. O levita mercenário (revelado como Jônatas, neto do próprio Moisés) troca de amo sem remorso por prestígio institucional, provando que a corrupção ministerial pode atingir linhagens históricas ilustres.',
    life_application: 'Não negocie convicções bíblicas em troca de status profissional, remuneração financeira ou aprovação institucional. Mantenha fidelidade inegociável à verdade divina em qualquer circunstância.'
  },

  // Juízes 19
  {
    book: 'Juízes',
    chapter: 19,
    section_order: 1,
    section_title: 'A Tragédia Hedionda em Gibeá de Benjamim: A Degradação Moral de Sodoma',
    verse_range: '1-30',
    biblical_text: 'Um levita resgata sua concubina infiel em Belém e hospeda-se em Gibeá de Benjamim; homens perversos da cidade cercam a casa exigindo abusar do hóspede; a mulher é violentada até a morte ao amanhecer; seu corpo é esquartejado em doze partes e enviado a todas as tribos de Israel clamando por justiça.',
    exposition: 'O capítulo 19 marca o fundo do poço da decadência moral de Israel: a mesma devassidão que outrora destruiu a pagã Sodoma instalara-se agora no coração de uma tribo do povo escolhido. A hospitalidade sagrada é profanada por violência brutal e covardia, expondo o horror da anarquia espiritual.',
    life_application: 'Quando uma sociedade rejeita a lei de Deus e banaliza a dignidade humana, a depravação e a violência descontrolada tornam-se inevitáveis. Seja sal e luz, resistindo ativamente à degradação moral do mundo.'
  },

  // Juízes 20
  {
    book: 'Juízes',
    chapter: 20,
    section_order: 1,
    section_title: 'A Guerra Civil Fratricida e o Quase Extermínio da Tribo de Benjamim',
    verse_range: '1-48',
    biblical_text: 'Quatrocentos mil homens de Israel reúnem-se em Mispá exigindo a entrega dos criminosos de Gibeá; os benjamitas recusam e defendem seus perversos; Israel sofre duas derrotas dolorosas e busca a Deus com jejum, choro e sacrifícios em Betel; no terceiro dia, Benjamim é quase extinto, restando apenas seiscentos homens na penha de Rimom.',
    exposition: 'Benjamim cometeu o erro fatal de usar sua força militar para blindar e acobertar o crime hediondo de seus concidadãos em nome do corporativismo cego. As derrotas iniciais de Israel ensinam que combater a injustiça requer humilhação e purificação do próprio coração antes de executar a disciplina coletiva.',
    life_application: 'Nunca seja conivente com o erro ou a imoralidade por apego corporativo ou laços de amizade. Humilhe-se na presença de Deus e busque o discernimento divino antes de agir em momentos de crise e confronto.'
  },

  // Juízes 21
  {
    book: 'Juízes',
    chapter: 21,
    section_order: 1,
    section_title: 'O Pesar pela Tribo Perdida e o Refrão Trágico: Cada um Fazia o que Lhe Parecia Reto',
    verse_range: '1-25',
    biblical_text: 'Israel chora em Betel pela quase extinção de uma tribo inteira; criam saídas desesperadas para encontrar esposas para os seiscentos sobreviventes sem violar o voto impensado de Mispá; o livro conclui com a solene sentença: \'Naqueles dias não havia rei em Israel; cada um fazia o que parecia direito aos seus olhos\'.',
    exposition: 'O livro de Juízes encerra com um quadro melancólico de boas intenções desastradas tentando consertar votos impensados do passado. A frase de conclusão resume a causa raiz de todas as catástrofes do período: o relativismo moral absoluto nascido da rejeição à autoridade do Rei soberano de Israel.',
    life_application: 'Quando cada indivíduo decide estabelecer seus próprios padrões éticos segundo as suas conveniências, o resultado é o caos e o sofrimento comunitário. Submeta seus pensamentos e escolhas à autoridade imutável da Palavra de Deus.'
  },

  // --- LIVRO DE RUTE (Capítulos 1 a 4) ---

  // Rute 1
  {
    book: 'Rute',
    chapter: 1,
    section_order: 1,
    section_title: 'A Amargura em Moabe e a Decisão Inegociável da Aliança de Rute',
    verse_range: '1-22',
    biblical_text: 'Elimeleque e sua família migram para Moabe por causa da fome; morrem o pai e os dois filhos; Noemi decide retornar a Belém desolada chamando-se Mara (\'amarga\'); Rute recusa voltar e faz a magna declaração: \'Aonde quer que fores, irei eu... o teu povo é o meu povo, o teu Deus é o meu Deus\'; chegam a Belém no início da sega da cevada.',
    exposition: 'O contraste com a escuridão caótica de Juízes é imediato: no mesmo período histórico, a providência brilha na fidelidade silenciosa de uma jovem viúva moabita. O amor pactual leal de Rute (Hesed) supera os laços de sangue e a conveniência cultural ao abraçar o Deus invisível de Israel.',
    life_application: 'Não permita que as perdas e dores da vida definam a sua identidade com amargura. Seja fiel, caminhe ao lado de quem precisa de apoio e creia que Deus prepara um novo começo no tempo da colheita.'
  },

  // Rute 2
  {
    book: 'Rute',
    chapter: 2,
    section_order: 1,
    section_title: 'A Providência nos Campos de Cevada e a Graça Protetora de Boaz',
    verse_range: '1-23',
    biblical_text: 'Rute sai para respigar espigas atrás dos ceifeiros e a providência guia seus passos ao campo de Boaz, parente rico de Elimeleque; Boaz elogia o caráter de Rute, estende proteção especial, manda deixar espigas caídas de propósito e a convida para comer com seus servos.',
    exposition: 'A teologia da providência divina opera através dos passos cotidianos e comuns da vida. O encontro entre Rute e Boaz não é obra do acaso cego, mas da mão invisível de Deus orquestrando a redenção e recompensando o trabalho humilde e honrado da estrangeira sob as asas protetoras do Senhor.',
    life_application: 'Deus atua nos bastidores das suas rotinas ordinárias e do seu trabalho diligente. Mantenha a integridade, trabalhe com dedicação e confie que o Senhor abre portas providenciais onde você menos espera.'
  },

  // Rute 3
  {
    book: 'Rute',
    chapter: 3,
    section_order: 1,
    section_title: 'A Sabedoria Pastoral na Eira e o Pedido da Capa do Resgatador',
    verse_range: '1-18',
    biblical_text: 'Noemi instrui Rute a lavar-se, ungir-se e ir à eira onde Boaz joeirava cevada; à meia-noite, Rute deita-se aos seus pés e pede com nobreza: \'Estende a tua capa sobre a tua serva, porque tu és o remidor\'; Boaz louva a virtude moral de Rute por não ter ido atrás de jovens pobres ou ricos e promete cumprir o resgate legal.',
    exposition: 'O gesto de Rute na eira é revestido de solenidade cultural e moral irrepreensível, evocando a figura profética da aliança matrimonial onde Deus estende Sua aba protetora sobre Seu povo (Ez 16:8). Boaz reconhece a virtude pública da jovem e assume a responsabilidade de agir como agente da redenção.',
    life_application: 'Cultive uma reputação de nobreza moral e lealdade em tudo o que faz. Seja como Boaz: alguém disposto a estender cobertura, proteção e dignidade para aqueles que se encontram vulneráveis e desamparados.'
  },

  // Rute 4
  {
    book: 'Rute',
    chapter: 4,
    section_order: 1,
    section_title: 'O Resgate Solene na Porta da Cidade e a Linhagem Eterna do Messias',
    verse_range: '1-22',
    biblical_text: 'Boaz reúne dez anciãos na porta de Belém e desafia o parente mais próximo a resgatar a terra e casar-se com Rute; diante da recusa deste por medo de prejudicar sua herança, Boaz assume o resgate tirando a sandália como testemunho público; Rute concebe e dá à luz Obede, que gera Jessé, pai de Davi.',
    exposition: 'Boaz personifica perfeitamente o Goel bíblico (o Parente Remidor que assume a dívida e restaura a esperança), prenunciando a obra redentora de Jesus Cristo na cruz. A genealogia final conecta uma viúva estrangeira pagã à monarquia davídica e, ultimamente, à vinda do Redentor de todo o cosmos.',
    life_application: 'Cristo é o nosso supremo Resgatador que não hesitou em pagar a nossa dívida para nos incluir na família de Deus. Descanse na perfeita redenção do Senhor e celebre o plano glorioso que Deus constrói através da sua história.'
  }
];

// 3. Atualizar em transação os capítulos de Juízes e Rute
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
  for (const item of juizesERuteCapitulos) {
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

const totalJuizes = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Juízes') as { count: number };
const totalRute = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Rute') as { count: number };
const chaptersJuizes = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Juízes') as { chapter: number }[];
const chaptersRute = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Rute') as { chapter: number }[];

console.log('\n🎉 Calibração de Juízes e Rute concluída com sucesso!');
console.log(`📖 Total de Seções de Juízes: ${totalJuizes.count} (Capítulos: ${chaptersJuizes.map(c => c.chapter).join(', ')})`);
console.log(`📖 Total de Seções de Rute: ${totalRute.count} (Capítulos: ${chaptersRute.map(c => c.chapter).join(', ')})\n`);
