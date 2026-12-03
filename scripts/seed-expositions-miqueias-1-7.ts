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

const miqueiasData: ExpositionSeed[] = [
  {
    book: 'Miqueias',
    chapter: 1,
    section_order: 1,
    section_title: 'A Teofania Judicial e a Ruína de Samaria: O Lamento Despido e a Calamidade nas Portas de Judá',
    verse_range: '1-16',
    biblical_text: 'Palavra do Senhor dirigida a Miqueias de Morassete nos reinados de Jotão, Acaz e Ezequias em Judá, contendo visões sobre Samaria e Jerusalém; convoca todos os povos e a terra com tudo o que nela há a ouvirem o testemunho do Senhor Deus a partir do Seu santo templo; o Senhor sai do Seu lugar, desce e pisa os altos da terra, derretendo montanhas como cera diante do fogo e fendendo vales como águas que se precipitam em despenhadeiro; a causa cósmica é a transgressão de Jacó e os pecados da casa de Israel: a idolatria de Samaria e os altos de Jerusalém; Deus sentenciará Samaria a tornar-se montão de pedras em campo aberto e terra de plantio de vinhas, rolando suas pedras para o vale e descobrindo seus alicerces; todas as suas imagens esculpidas serão despedaçadas e seus ganhos de prostituição cúltica queimados no fogo; por isso o profeta pranteia, geme e anda despojado e despido, soltando uivos como chacais e lamentos como avestruzes, porque a chaga de Samaria é incurável e o golpe alcançou Judá, chegando à porta do Seu povo em Jerusalém; enumera em trocadilhos geográficos a dor das cidades da Sefelá (Bete-Leafra, Safir, Zaanã, Marote, Laquis e Maressa), exortando o povo a rapar a cabeça em luto porque seus filhos queridos caminham para o cativeiro.',
    exposition: 'Miqueias 1 inaugura a denúncia profética fundindo a linguagem teofânica cósmica com o lamento geopolítico concreto. A derrocada de Samaria não é tratada como triunfo ufanista para Judá, mas como advertência forense irrevogável de que o mesmo contágio moral e idolátrico já bate às portas de Jerusalém; o pranto despido do profeta encarna a solidariedade e a agonia do atalaia diante da catástrofe iminente.',
    life_application: 'Não encare os tropeços, crises ou erros alheios com arrogância ou indiferença, sabendo que ninguém está imune às consequências de escolhas negligentes. Desenvolva empatia, sensibilidade humana e discernimento moral para corrigir suas próprias práticas antes que as crises atinjam a sua casa.'
  },
  {
    book: 'Miqueias',
    chapter: 2,
    section_order: 1,
    section_title: 'A Ganância dos Latifundiários e o Silenciamento da Verdade: O Julgamento da Opressão e o Rompedor à Frente',
    verse_range: '1-13',
    biblical_text: 'Pronunciamento de ais contra os que maquinam a iniquidade e planejam o mal em seus leitos, executando-o ao raiar da manhã porque têm o poder em suas mãos; cobiçam campos e os tomam por violência, cobiçam casas e as arrebatam, defraudando o homem e a sua casa, o indivíduo e a sua herança; por isso o Senhor planeja contra essa família um mal do qual não poderão retirar o pescoço nem andar com altivez, pois será tempo calamitoso; naquele dia entoarão lamento sarcástico contra eles sobre a perda definitiva de seus campos redistribuídos aos rebeldes sem que haja quem lance o cordel de medição na assembleia do Senhor; os falsos guias exigem com arrogância que não profetizem tais coisas para não atraírem vergonha; Miqueias rebate questionando se o Espírito do Senhor se encurtou ou se tais desgraças são do Seu agrado, lembrando que as Suas palavras fazem bem a quem anda com retidão; contudo, o povo levanta-se como inimigo arrancando capas de quem passa em paz e expulsando mulheres dos seus lares agradáveis tirando a dignidade de seus filhos; Deus ordena que se levantem e partam porque a terra contaminada não oferece repouso; se surgir um homem de espírito mentiroso pregando ilusões de vinho e bebida forte, esse é aceito como profeta; o capítulo conclui prometendo reunir o remanescente de Jacó como ovelhas no aprisco de Bozra com grande ruído de multidão: \'O que abre o caminho subirá diante deles; romperão, entrarão pela porta e sairão por ela; o seu rei passará adiante deles, e o Senhor à sua frente\'.',
    exposition: 'O capítulo 2 disseca a violência estrutural da expropriação imobiliária e fundiária na Judeia do século VIII a.C. A mercantilização predatória que anula a herança comunitária da aliança é legitimada por profetas domesticados que censuram a crítica profética autêntica; a promessa culminante do \'Rompedor\' (Ha-Poretz) retrata a libertação do remanescente oprimido rompendo as barreiras do aprisco sob a liderança régia e soberana de Deus.',
    life_application: 'Rejeite qualquer prática que explore a fraqueza, a simplicidade ou os direitos do próximo para obter vantagens financeiras ou materiais indevidas. Valorize a verdade mesmo quando ela confrontar seus interesses, confiando na intervenção libertadora de Deus para abrir caminhos e restaurar a dignidade dos humildes.'
  },
  {
    book: 'Miqueias',
    chapter: 3,
    section_order: 1,
    section_title: 'O Canibalismo Social dos Juízes e a Corrupção do Templo: O Espírito de Coragem Profética e a Ruína de Sião',
    verse_range: '1-12',
    biblical_text: 'O profeta intima formalmente os chefes de Jacó e os príncipes da casa de Israel: \'Não vos pertence a vós saber o direito?\'; denuncia com severidade extrema aqueles que odeiam o bem e amam o mal, arrancando a pele do povo e a carne dos seus ossos, retratando o canibalismo social dos líderes que devoram a carne do povo de Deus, esfolam-nos, quebram-lhes os ossos e os despedaçam como para a panela e carne para o caldeirão; no dia da calamidade clamarão ao Senhor, mas Ele não lhes responderá, escondendo a face pelas suas más obras; em seguida, confronta os profetas que desencaminham o povo: quando mordem com os dentes proclamam paz, mas preparam guerra santa contra quem nada lhes põe na boca; por isso terão noite sem visões e trevas sem adivinhação, pondo-se o sol sobre tais profetas envergonhados que taparão o bigode sem resposta de Deus; em contraste categórico, Miqueias declara: \'Eu, porém, estou cheio da força do Espírito do Senhor, de juízo e de coragem, para declarar a Jacó a sua transgressão e a Israel o seu pecado\'; intima os juízes que abominam a justiça e pervertem a retidão edificando Sião com sangue e Jerusalém com iniquidade: seus chefes julgam por suborno, seus sacerdotes ensinam por pagamento e seus profetas adivinham por dinheiro, apoiando-se hipocritamente no Senhor dizendo que nenhum mal lhes sobrevirá; sela com a profecia mais impactante da época: \'Portanto, por vossa causa, Sião será lavrada como um campo, e Jerusalém se tornará em montões de ruínas, e o monte do templo em altos cobertos de bosque\'.',
    exposition: 'Miqueias 3 constitui a denúncia mais visceral contra a oligarquia política, judicial e religiosa de todo o corpus profético. A metáfora cortante do caldeirão canibal desmascara a violência corporativa das classes dirigentes; a investidura de Miqueias repleto de poder, justiça e coragem pelo Espírito de Deus desafia a teologia cortesã da inviolabilidade de Sião, sentenciando o santuário à demolição agrária em decorrência da corrupção dos seus ministros.',
    life_application: 'Nunca utilize autoridade, influência ou cargos de confiança para extorquir, oprimir ou buscar ganhos pessoais desonestos. Busque agir com retidão, coragem ética e responsabilidade social no cumprimento de seus deveres, sabendo que a integridade perante Deus vale mais do que qualquer prestígio corporativo.'
  },
  {
    book: 'Miqueias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Monte da Casa do Senhor e as Espadas em Relhas de Arados: A Paz Universal e o Resgate da Filha de Sião',
    verse_range: '1-13',
    biblical_text: 'Profecia escatológica sobre os últimos dias: o monte da Casa do Senhor será estabelecido no cume dos montes e elevado acima das colinas, e para ele afluirão povos e nações dizendo: \'Vinde, e subamos ao monte do Senhor e à Casa do Deus de Jacó, para que nos ensine os seus caminhos e andemos nas suas veredas; porque de Sião sairá a lei, e de Jerusalém a palavra do Senhor\'; Deus julgará entre muitos povos e arbitrará sobre nações poderosas e distantes: forjarão espadas em relhas de arados e lanças em foices; nenhuma nação levantará espada contra nação, nem aprenderão mais a guerra; assentar-se-á cada um debaixo da sua videira e da sua figueira sem que ninguém os atemorize, pois a boca do Senhor o falou; enquanto os povos andam cada um no nome de seus deuses, \'nós andaremos no nome do Senhor nosso Deus para todo o sempre\'; naquele dia o Senhor reunirá a ovelha coxa, congregará a desgarrada e a que fora afligida, tornando o remanescente em nação poderosa reinando sobre eles em Sião desde agora e para sempre; interpela a filha de Sião em suas dores de parto: por que gritas como mulher em trabalho de parto se o teu Rei está em ti? Terá de sair da cidade, habitar no campo e caminhar até a Babilônia, mas ali o Senhor a resgatará da mão dos inimigos; muitas nações congreitam-se zombando de Sião sem conhecerem os pensamentos do Senhor nem o Seu desígnio, que as ajuntou como feixes na eira para que a filha de Sião com chifre de ferro e cascos de bronze debulhe muitos povos consagrando seus despojos ao Senhor de toda a terra.',
    exposition: 'O capítulo 4 oferece a contrapartida gloriosa à destruição anunciada no capítulo 3. O monte do templo restabelecido atua como polo centrípeto de atração universal para a instrução na Torá e a pacificação cósmica das relações internacionais através do desarmamento produtivo; a aflição da comunidade no exílio babilônico é ressignificada como dores de parto que antecedem a redenção messiânica da comunidade remanescente.',
    life_application: 'Promova a paz, a conciliação e o entendimento fraterno em seus relacionamentos, desarmando palavras duras e atitudes agressivas em favor do diálogo construtivo. Encare os momentos difíceis e as dores da vida com a esperança de que crises podem gerar amadurecimento e novas oportunidades sob a bênção divina.'
  },
  {
    book: 'Miqueias',
    chapter: 5,
    section_order: 1,
    section_title: 'O Governante de Belém-Efrata e a Paz do Rebanho: O Pastor Messiânico e a Purificação dos Cavalos e Feitiços',
    verse_range: '1-15',
    biblical_text: 'Convocação das tropas perante o cerco que fere com vara o queixo do juiz de Israel; contudo, desponta a sublime promessa messiânica: \'E tu, Belém-Efrata, posto que pequena entre os milhares de Judá, de ti me sairá aquele que há de ser governador em Israel, e cujas origens são desde os tempos antigos, desde os dias da eternidade\'; Deus entregará o povo até o tempo em que a que está de parto der à luz, quando o restante dos seus irmãos retornará aos filhos de Israel; Ele se levantará e apascentará o rebanho na força do Senhor, na majestade do nome do Senhor Seu Deus; habitarão em segurança porque Ele será engrandecido até os confins da terra; proclama solenemente: \'E este será a nossa paz\'; quando o invasor assírio entrar na terra pisando os palácios, levantar-se-ão contra ele sete pastores e oito príncipes que destruirão a terra da Assíria e a terra de Ninrode à espada; o remanescente de Jacó estará no meio de muitos povos como orvalho do Senhor e chuvisco sobre a relva que não espera pelo homem, e simultaneamente como leão entre os animais da floresta desfazendo os adversários; o Senhor anuncia que naquele dia exterminará os cavalos de guerra, destruirá os carros bélicos, demolirá as fortalezas e as cidades fortificadas, arrancará as feitiçarias e imagens de escultura e destruirá os postes sagrados e as cidades idólatras, exercendo vingança com furor sobre as nações desobedientes.',
    exposition: 'Miqueias 5 articula a mais célebre profecia toponímica do advento messiânico da Bíblia Hebraica. O contraste proposital entre a obscuridade modesta de Belém-Efrata e a magnitude eterna da pré-existência do Pastor Davídico desmantela o fausto da realeza dinástica corrompida; o governo messiânico assegura a paz existencial ontológica e purifica a comunidade extirpando tanto os esteios militaristas quanto as muletas ocultistas da idolatria humana.',
    life_application: 'Não menospreze começos modestos, pessoas simples ou circunstâncias aparentemente pequenas, pois Deus frequentemente opera Suas maiores realizações através da humildade e da simplicidade. Deposite sua confiança na paz e no sustento do Senhor em vez de apoiar sua vida em defesas artificiais ou seguranças passageiras.'
  },
  {
    book: 'Miqueias',
    chapter: 6,
    section_order: 1,
    section_title: 'O Litígio Forense nos Montes e o Primado da Justiça: O Amor à Misericórdia e o Andar Humildemente com Deus',
    verse_range: '1-16',
    biblical_text: 'O Senhor convoca a uma audiência cósmica: \'Levanta-te, pleiteia perante os montes, e ouçam as colinas a tua voz\'; os fundamentos da terra são chamados como juízes imparciais na controvérsia jurídica (riv) de Deus contra o Seu povo; o Criador apela com comoção paternal: \'Povo meu, que te fiz eu? E em que te cansei? Testifica contra mim!\'; lembra os atos de justiça da aliança: tirou-os da terra do Egito, resgatou-os da casa da servidão, enviou à sua frente Moisés, Arão e Miriã, e frustrou as maquinações de Balaque e Balaão de Sitim a Gilgal para que conhecessem a fidelidade de Deus; o adorador angustiado questiona como se apresentará diante do Altíssimo: com holocaustos e bezerros de um ano? Alegrar-se-ia o Senhor com milhares de carneiros ou dez mil ribeiros de azeite? Deveria dar o seu filho primogênito pela sua transgressão, o fruto do seu corpo pelo pecado da sua alma?; a resposta profética atinge o ápice ético de toda a Escritura: \'Ele te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a misericórdia, e andes humildemente com o teu Deus?\'; em seguida, a voz do Senhor clama à cidade denunciando os tesouros da impiedade, o efa minguado e abominável, as balanças desonestas e o saco de pesos enganosos nas mãos dos ricos violentos e mentirosos; sentencia que comerão sem se saciarem, semearão sem colher e pisarão azeite e mosto sem beber do vinho, porque guardaram os estatutos ímpios de Onri e as práticas da casa de Acabe.',
    exposition: 'Miqueias 6 condensa a essência da teologia moral dos profetas do século VIII a.C. No anfiteatro da criação, o litígio divino desconstrói a barganha ritualística que culmina no sacrifício humano infantil, postulando a clássica tríade da piedade autêntica (mishpat, hesed e andar humilde com Elohim); a religião genuína é indissociável da justiça prática nas transações comerciais e da solidariedade relacional cotidiana.',
    life_application: 'Não tente substituir o dever moral da justiça e do amor ao próximo por ritos formais ou discursos vazios. Pratique a integridade honesta no trabalho, exercite compaixão sincera com os necessitados e cultive um espírito manso e humilde em sua comunhão com Deus todos os dias.'
  },
  {
    book: 'Miqueias',
    chapter: 7,
    section_order: 1,
    section_title: 'O Lamento na Vinha Rebuscada e o Triunfo da Graça: A Luz nas Trevas e os Pecados Lançados no Fundo do Mar',
    verse_range: '1-20',
    biblical_text: 'O profeta geme pela profunda solidão ética de sua época, comparando-se a quem busca frutos na vinha após a vindima e não encontra cacho de uvas nem figo temporão que sua alma deseja; pereceu da terra o homem piedoso e não há quem seja reto entre os homens: todos armam emboscadas para sangue caçando o irmão com redes; suas mãos são destras para o mal: o príncipe exige, o juiz aceita suborno e o poderoso fala segundo a cobiça de sua alma tramando o mal; o melhor deles é como espinheiro e o mais reto pior do que sebe de espinhos; chegou o dia dos seus vigias e da sua punição; ninguém confie no amigo nem se fie no guia íntimo, guardando até as portas da boca perante a companheira de cama, pois o filho despreza o pai, a filha insurge-se contra a mãe e os inimigos do homem são os da sua própria casa; contudo, o profeta formula a clássica confissão de fé: \'Eu, porém, olharei para o Senhor; esperarei no Deus da minha salvação; o meu Deus me ouvirá; não te alegres a meu respeito, ó inimiga minha; caindo eu, levantar-me-ei; quando me assentar nas trevas, o Senhor será a minha luz\'; suportará a indignação do Senhor até que Ele pleiteie a sua causa e execute o seu direito, trazendo-o para a luz para contemplar a Sua justiça; intercede para que o Senhor apascente o rebanho da Sua herança com o cajado pastoral nas matas do Carmelo, em Basã e Gileade como nos dias antigos; as nações verão estarrecidas e porão a mão sobre a boca lambendo o pó como a serpente; o livro conclui com a sublime doxologia: \'Quem é Deus semelhante a ti, que perdoas a iniquidade e passas por cima da transgressão do remanescente da tua herança? Ele não retém a sua ira para sempre, porque tem prazer na misericórdia; tornará a ter compaixão de nós, pisará aos pés as nossas iniquidades e lançará todos os nossos pecados nas profundezas do mar; concederás a Jacó a fidelidade e a Abraão a misericórdia jurada aos nossos pais desde os dias antigos\'.',
    exposition: 'Miqueias 7 encerra o livro conduzindo a comunidade do lamento mais angustiante pela desintegração dos laços humanos ao vértice radiante do perdão soberano de Deus. A certeza de que o Senhor é luz no meio das trevas prepara o terreno para a doxologia final sobre o significado do nome de Miqueias (\'Quem é semelhante a ti?\'): a glória suprema do Deus de Israel reside na Sua capacidade graciosa de aniquilar a culpa ontológica, sepultando os pecados no abismo dos mares em cumprimento irrevogável da aliança abraâmica.',
    life_application: 'Mesmo em tempos de desilusão com relacionamentos, crises familiares ou solidão moral, não perca a confiança no cuidado e na salvação de Deus. Acolha com gratidão o perdão regenerador que apaga seus erros do passado, vivendo com esperança renovada e praticando a compaixão com todos ao seu redor.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Miqueias 1-7...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'miqueias' OR 
      LOWER(book) = 'miquéias' OR 
      book = 'Miqueias' OR 
      book = 'Miquéias'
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

  runTransaction(miqueiasData);
  console.log(`Concluído com sucesso! ${miqueiasData.length} seções inseridas.`);
}

seed();
