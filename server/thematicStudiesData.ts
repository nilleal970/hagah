import db from './db/index.js';

export interface AtlasPointSeed {
  name: string;
  ancient_name?: string;
  lat: number;
  lng: number;
  era: string;
  description: string;
  key_verses: string[];
}

interface ModuleSeed {
  module_order: number;
  title: string;
  subtitle: string;
  biblical_references: string[];
  exegetical_content: string;
  theological_synthesis: string;
  practical_application: string;
  atlas_points: AtlasPointSeed[];
}

interface StudySeed {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  era: string;
  description: string;
  cover_badge: string;
  estimated_time: string;
  key_books: string[];
  is_featured: number;
  modules: ModuleSeed[];
}

const THEMATIC_STUDIES_SEED: StudySeed[] = [
  // =========================================================================
  // 0. ESTUDO INAUGURAL: A TRAVESSIA DO DESERTO
  // =========================================================================
  {
    slug: 'a-travessia-do-deserto',
    title: 'A Travessia do Deserto',
    subtitle: 'Do Egito às Planícies de Moabe: Redenção, Provisão, Aliança e Fé no Pentateuco',
    category: 'História da Redenção & Geografia Bíblica',
    era: 'Êxodo & Peregrinação',
    description:
      'Um estudo exegético, teológico e geográfico profundo sobre a jornada de Israel desde a libertação em Ramessés até a renovação da aliança nas campinas de Moabe. Explore cada estação do deserto com conexões diretas ao Atlas Bíblico.',
    cover_badge: 'Estudo Inaugural em Destaque',
    estimated_time: '4 Módulos • ~35 min',
    key_books: ['Êxodo', 'Números', 'Deuteronômio', 'Salmos', '1 Coríntios'],
    is_featured: 1,
    modules: [
      {
        module_order: 1,
        title: 'A Saída do Egito e o Mar Vermelho (Ramessés, Sucote, Pi-Hairote)',
        subtitle: 'O braço estendido do Senhor, a Páscoa e o batismo redentor nas águas',
        biblical_references: [
          'Êxodo 12:37-42',
          'Êxodo 13:17-22',
          'Êxodo 14:1-31',
          'Salmos 77:16-20',
        ],
        exegetical_content: `A jornada da redenção de Israel tem início no coração do Delta Oriental do Nilo, a partir da cidade-armazém de 📍 Ramessés (Pi-Ramessés), onde o clamor de séculos de servidão subiu diante do trono de Deus. Na noite da Páscoa, sob a proteção do sangue do cordeiro nos umbrais das portas, o Senhor executou juízo contra as divindades do Egito e conduziu o Seu povo para fora "com mão forte e braço estendido" (Êx 12:37-42).

O primeiro acampamento registrado ocorre em 📍 Sucote (cujo significado hebraico remete a "cabanas" ou "tendas"), marcando a transição imediata da casa da servidão para a condição de peregrinos conduzidos pela nuvem de dia e pela coluna de fogo à noite. Deus, em Sua sabedoria pedagógica e pastoral, não conduziu Israel pelo "caminho da terra dos filisteus" — a rota costeira militarizada da Via Maris, embora mais curta — para que o povo não desanimasse diante da guerra iminente (Êx 13:17).

Em vez disso, o Senhor ordenou um movimento aparentemente vulnerável até 📍 Pi-Hairote, entre Migdol e o 📍 Mar Vermelho (Yam Suph), defronte de Baal-Zefom. Quando os carros de elite de Faraó encurralaram Israel contra as águas, a ordem divina a Moisés ecoou na história: "Não temais; estai quietos e vede o livramento do Senhor" (Êx 14:13). A abertura do mar pelo vento oriental durante toda aquela noite selou a libertação definitiva de Israel: as mesmas águas que serviram de muralha de salvação para o povo da aliança tornaram-se o sepulcro do império opressor.`,
        theological_synthesis:
          'Na teologia bíblica, a travessia do Mar Vermelho constitui o paradigma supremo da salvação pela graça soberana de Deus. Como o apóstolo Paulo explicita em 1 Coríntios 10:1-2, nossos pais "todos foram batizados em Moisés, na nuvem e no mar", prefigurando a morte para a antiga escravidão do pecado e o nascimento de uma nova comunidade redimida por Cristo, nosso Cordeiro Pascal.',
        practical_application:
          'Quando os caminhos de Deus parecem nos conduzir a becos sem saída como Pi-Hairote, somos chamados a substituir o pânico pela memória da fidelidade divina. Aquilo que aos olhos humanos parece um obstáculo intransponível é frequentemente o palco onde o Senhor manifesta a Sua glória redentora.',
        atlas_points: [
          {
            name: 'Ramessés',
            ancient_name: 'Pi-Ramessés (Delta do Nilo)',
            lat: 30.788,
            lng: 31.821,
            era: 'Êxodo',
            description:
              'Ponto de partida do Êxodo no Delta Oriental do Egito, onde Israel se reuniu após a noite da Páscoa.',
            key_verses: ['Ex 12:37', 'Nm 33:3'],
          },
          {
            name: 'Sucote',
            ancient_name: 'Tell el-Maskhuta',
            lat: 30.553,
            lng: 32.098,
            era: 'Êxodo',
            description:
              'Primeira estação de acampamento de Israel após partir de Ramessés rumo ao deserto.',
            key_verses: ['Ex 12:37', 'Ex 13:20'],
          },
          {
            name: 'Pi-Hairote',
            ancient_name: 'Costa do Mar Vermelho (Yam Suph)',
            lat: 29.966,
            lng: 32.549,
            era: 'Êxodo',
            description:
              'Local estratégico junto ao Mar Vermelho onde o Senhor abriu caminho entre as águas para Israel.',
            key_verses: ['Ex 14:2', 'Ex 14:21'],
          },
        ],
      },
      {
        module_order: 2,
        title: 'A Provisão no Deserto: Mara, Elim e Refidim (Água da Rocha e Maná)',
        subtitle:
          'A pedagogia da dependência diária: das águas amargas ao pão do céu e à Rocha ferida',
        biblical_references: [
          'Êxodo 15:22-27',
          'Êxodo 16:1-35',
          'Êxodo 17:1-16',
          '1 Coríntios 10:1-4',
        ],
        exegetical_content: `Após o cântico triunfal de vitória nas margens do Mar Vermelho, Israel adentrou o Deserto de Sur e caminhou três dias sem encontrar água até chegar a 📍 Mara. O contraste entre a euforia do milagre e a realidade árida da caminhada expôs a fragilidade do coração humano: as águas eram amargas. Ao clamar Moisés, o Senhor lhe mostrou um lenho que, lançado às águas, tornou-as doces, revelando ali um dos Seus nomes redentores: "Eu sou o Senhor que te sara" (Yahweh Rapha — Êx 15:26).

Logo após a prova de Mara, a providência divina conduziu o povo ao oásis de 📍 Elim, onde havia doze fontes de água e setenta palmeiras — um retrato luminoso de que o Deus que permite as estações de prova também prepara lugares de refrigério e restauração na jornada. Prosseguindo pelo Deserto de Sim, diante da escassez de alimento, o Senhor instituiu a provisão diária do Maná ("o pão do céu"), ensinando Israel a confiar no cuidado quotidiano de Deus e a descansar no sétimo dia.

Em 📍 Refidim, na aproximação do maciço granítico do Sinai, o povo enfrentou novamente a sede severa e a tentação de questionar: "Está o Senhor no meio de nós, ou não?" (Êx 17:7). Em resposta de graça inefável, Deus colocou-Se sobre a rocha em Horebe e ordenou que Moisés a ferisse com a vara do juízo; da rocha ferida jorraram águas vivas para saciar toda a congregação, e ali mesmo Josué liderou a vitória contra Amaleque enquanto as mãos de Moisés permaneciam erguidas em intercessão.`,
        theological_synthesis:
          'O Novo Testamento revela a plenitude cristológica dessas três provisões: o lenho de Mara aponta para a cruz que cura a amargura do pecado; o Maná prefigura Jesus como o verdadeiro Pão Vivo que desceu do céu (João 6:31-35); e a Rocha ferida em Horebe é explicitamente identificada por Paulo: "bebiam da pedra espiritual que os seguia; e a pedra era Cristo" (1 Coríntios 10:4).',
        practical_application:
          'O deserto é a escola onde Deus desarma a nossa autossuficiência. A provisão do Maná apenas para cada dia nos ensina que a graça de hoje basta para as necessidades de hoje, livres da avareza e da ansiedade pelo amanhã.',
        atlas_points: [
          {
            name: 'Mara',
            ancient_name: 'Deserto de Sur',
            lat: 29.35,
            lng: 32.933,
            era: 'Êxodo',
            description:
              'Estação do deserto onde as águas amargas foram tornadas doces pelo Senhor (Yahweh Rapha).',
            key_verses: ['Ex 15:23', 'Nm 33:8'],
          },
          {
            name: 'Elim',
            ancient_name: 'Wadi Gharandel',
            lat: 29.267,
            lng: 32.983,
            era: 'Êxodo',
            description:
              'Oásis com doze fontes de água e setenta palmeiras onde Israel acampou após Mara.',
            key_verses: ['Ex 15:27', 'Nm 33:9'],
          },
          {
            name: 'Refidim',
            ancient_name: 'Wadi Feiran (Região de Horebe)',
            lat: 28.698,
            lng: 33.649,
            era: 'Êxodo',
            description:
              'Local onde brotou água da rocha ferida e onde Israel venceu Amaleque mediante a intercessão no monte.',
            key_verses: ['Ex 17:1', 'Ex 17:8'],
          },
        ],
      },
      {
        module_order: 3,
        title: 'A Aliança no Monte Sinai (A Lei e a Presença Divina)',
        subtitle:
          'Reino de sacerdotes, nação santa e a glória do Deus que habita no meio do Seu povo',
        biblical_references: [
          'Êxodo 19:1-6',
          'Êxodo 20:1-21',
          'Êxodo 24:1-18',
          'Êxodo 33:12-23',
          'Hebreus 12:18-24',
        ],
        exegetical_content: `No terceiro mês após a saída do Egito, Israel chegou ao 📍 Deserto do Sinai e acampou diante do imponente 📍 Monte Sinai (Horebe). Aqui, o propósito último do Êxodo se revela: Israel não foi liberto apenas para deixar de ser escravo de Faraó, mas para tornar-se propriedade peculiar de Deus, "reino sacerdotal e nação santa" (Êx 19:5-6). Antes de entregar qualquer mandamento da Lei, o Senhor recorda a graça precedente: "Vós tendes visto o que fiz aos egípcios, como vos levei sobre asas de águias e vos trouxe a mim" (Êx 19:4).

Em meio a trovões, relâmpagos, som de trombeta e fogo consumidor no cume do 📍 Monte Sinai, Deus proclamou as Dez Palavras (o Decálogo). A Lei no Sinai não foi promulgada como um meio de conquistar a salvação, mas como a carta constitucional de um povo já redimido pela graça, chamado a refletir o caráter santo, justo e compassivo do seu Libertador diante de todas as nações.

Mais surpreendente ainda do que a teofania no monte é a instrução para a construção do Tabernáculo (Êx 25–40): o Deus transcendente do Sinai decide armar a Sua tenda no centro do acampamento de Israel. Mesmo após a queda trágica no episódio do bezerro de ouro, a intercessão mediadora de Moisés ("Se a tua presença não for conosco, não nos faças subir daqui" — Êx 33:15) culminou na revelação suprema do caráter divino: "Senhor, Senhor Deus misericordioso e piedoso, tardio em iras e grande em beneficência e verdade" (Êx 34:6).`,
        theological_synthesis:
          'O Sinai estabelece a arquitetura da Aliança: Graça que liberta, Lei que instrui na santidade e Presença que habita mediante o sangue expiatório. No Novo Testamento, o Tabernáculo do Sinai encontra seu cumprimento em Cristo — o Verbo que "habitou (tabernaculou) entre nós, cheio de graça e de verdade" (João 1:14) — e na Nova Aliança escrita pelo Espírito Santo nos corações.',
        practical_application:
          'Nossa obediência a Deus jamais é moeda de troca para obter o Seu favor, mas a resposta grata de quem foi carregado "sobre asas de águias". Acima de qualquer bênção material, nosso clamor diário deve ser o de Moisés: não dar um único passo sem a Presença manifesta do Senhor.',
        atlas_points: [
          {
            name: 'Monte Sinai',
            ancient_name: 'Monte Horebe (Jebel Musa)',
            lat: 28.539,
            lng: 33.975,
            era: 'Êxodo',
            description:
              'O Monte de Deus onde Moisés viu a sarça ardente e onde o Senhor estabeleceu a Aliança e entregou os Dez Mandamentos.',
            key_verses: ['Ex 19:2', 'Ex 20:1', 'Ex 24:16'],
          },
          {
            name: 'Deserto do Sinai',
            ancient_name: 'Planície de Er-Raha',
            lat: 28.565,
            lng: 33.952,
            era: 'Êxodo',
            description:
              'Ampla planície ao pé do Monte Sinai onde Israel permaneceu acampado por quase um ano e ergueu o Tabernáculo.',
            key_verses: ['Ex 19:1', 'Nm 1:1'],
          },
        ],
      },
      {
        module_order: 4,
        title: 'Da Incredulidade em Cades-Barneia às Planícies de Moabe',
        subtitle:
          'O custo da incredulidade, a disciplina paterna de quarenta anos e a fidelidade da promessa',
        biblical_references: [
          'Números 13:1-33',
          'Números 14:1-24',
          'Números 21:4-9',
          'Deuteronômio 8:1-10',
          'Deuteronômio 34:1-12',
        ],
        exegetical_content: `Partindo do Sinai em direção à fronteira meridional de Canaã, Israel acampou no grande oásis de 📍 Cades-Barneia, no Deserto de Parã. Ali, no limiar da Terra Prometida, doze espias foram enviados para reconhecer a terra. Embora todos confirmassem que a terra manava leite e mel, dez deles deixaram-se paralisar pelo temor dos gigantes anaquins, contagiando a congregação com murmuração e incredulidade. Apenas Josué e Calebe mantiveram firme a visão da fé: "O Senhor é conosco; não os temais" (Nm 14:9).

A crise de 📍 Cades-Barneia transformou uma jornada de poucos dias em quarenta anos de peregrinação disciplinar pelo deserto. Contudo, mesmo sob juízo pedagógico, a fidelidade de Deus jamais abandonou o Seu povo: as vestes não envelheceram, os pés não se incharam (Dt 8:4) e, quando as serpentes abrasadoras afligiram o acampamento na rota de Edom, o Senhor proveu a serpente de bronze erguida na haste — para que todo aquele que olhasse com fé vivesse (Nm 21:8-9).

Ao término dos quarenta anos, uma nova geração forjada na dependência de Deus chegou às 📍 Planícies de Moabe, junto ao Jordão, defronte de Jericó. Ali Moisés proferiu os discursos de Deuteronômio, renovando a aliança e exortando Israel a amar o Senhor de todo o coração, antes de subir ao 📍 Monte Nebo para contemplar a herança prometida que Josué conduziria o povo a conquistar.`,
        theological_synthesis:
          'Cades-Barneia permanece nas Escrituras (Salmo 95 e Hebreus 3–4) como o solene alerta contra a dureza de coração que impede a entrada no descanso de Deus. Ao mesmo tempo, a serpente de bronze erguida no deserto foi tomada pelo próprio Senhor Jesus em João 3:14-15 como tipo direto da Sua crucificação redentora para conceder vida eterna a todo o que crê.',
        practical_application:
          'A fé bíblica não nega o tamanho dos desafios, mas recusa-se a medir as promessas de Deus pela estatura dos gigantes. Como Calebe e Josué, somos chamados a perseverar com espírito íntegro até as Planícies de Moabe, certos de que nenhuma palavra das promessas do Senhor falhará.',
        atlas_points: [
          {
            name: 'Cades-Barneia',
            ancient_name: 'Ein el-Qudeirat (Deserto de Parã/Zim)',
            lat: 30.646,
            lng: 34.422,
            era: 'Êxodo',
            description:
              'Oásis estratégico na fronteira sul de Canaã de onde partiram os doze espias e onde Israel acampou por longo período.',
            key_verses: ['Nm 13:26', 'Nm 14:9', 'Dt 1:19'],
          },
          {
            name: 'Planícies de Moabe',
            ancient_name: 'Campinas de Moabe / Monte Nebo',
            lat: 31.767,
            lng: 35.725,
            era: 'Êxodo',
            description:
              'Região a leste do Rio Jordão, em frente a Jericó, onde Moisés proferiu o livro de Deuteronômio e contemplou a Terra Prometida do Monte Nebo.',
            key_verses: ['Nm 22:1', 'Dt 34:1'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 1. ESTUDO: AS VIAGENS MISSIONÁRIAS DE PAULO (`paulo-viagens`)
  // =========================================================================
  {
    slug: 'paulo-viagens',
    title: 'As Viagens Missionárias de Paulo',
    subtitle: 'A expansão do Evangelho até aos confins da Terra',
    category: 'Novo Testamento & Missões',
    era: 'Igreja Primitiva',
    description:
      'Acompanhe o movimento missionário do apóstolo Paulo desde o envio pela igreja de Antioquia da Síria, atravessando a Ásia Menor, a Grécia e o Mar Mediterrâneo até ao coração do Império em Roma.',
    cover_badge: 'Missões & Atos dos Apóstolos',
    estimated_time: '4 Módulos • ~40 min',
    key_books: ['Atos', 'Gálatas', 'Filipenses', '1 Tessalonicenses', 'Efésios', 'Romanos'],
    is_featured: 0,
    modules: [
      {
        module_order: 1,
        title: 'A 1ª Viagem Missionária: De Antioquia à Galácia (Antioquia da Síria, Salamina, Pafos, Perge, Antioquia da Pisídia, Icónio, Listra, Derbe)',
        subtitle: 'O envio pelo Espírito Santo e a abertura da porta da fé aos gentios na Ásia Menor',
        biblical_references: ['Atos 13:1-52', 'Atos 14:1-28', 'Gálatas 4:13-15'],
        exegetical_content: `O movimento missionário gentílico nasce em meio ao jejum, adoração e oração na cosmopolita igreja de 📍 Antioquia da Síria, quando o Espírito Santo ordenou: "Apartai-me a Barnabé e a Saulo para a obra a que os tenho chamado" (At 13:2). Navegando a partir de Selêucia até à ilha de Chipre, os missionários proclamaram a Palavra inicialmente nas sinagogas de 📍 Salamina e atravessaram toda a ilha até 📍 Pafos, a capital provincial romana, onde o procônsul Sérgio Paulo creu diante do poder do Evangelho que desmascarou o encantador Elimas.

De Chipre, a comitiva navegou para a região da Panfília, desembarcando em 📍 Perge, e subiu a íngreme cordilheira dos Montes Tauro rumo ao planalto central da Anatólia até alcançar a colônia romana de 📍 Antioquia da Pisídia. Ali, o grande sermão inaugural de Paulo na sinagoga demonstrou que Jesus de Nazaré é o cumprimento das promessas feitas a Davi, justificando todo o que crê de tudo o que a Lei de Moisés não podia justificar (At 13:38-39).

Diante da oposição, a chama do Evangelho avançou para 📍 Icónio, 📍 Listra — onde Paulo foi apedrejado mas levantou-se com coragem inabalável — e finalmente 📍 Derbe. Em vez de seguirem pelo caminho mais curto de volta à Síria, Paulo e Barnabé refizeram todo o percurso inverso pelas mesmas cidades, confirmando o ânimo dos discípulos, exortando-os a permanecer na fé e constituindo presbíteros em cada igreja com oração e jejuns (At 14:22-23).`,
        theological_synthesis:
          'A Primeira Viagem estabelece o padrão apostólico da missão: a iniciativa soberana é do Espírito Santo, a mensagem central é a justificação pela fé em Cristo morto e ressurreto, e o fruto da missão não são apenas decisões isoladas, mas igrejas locais estruturadas e preparadas para suportar tribulações.',
        practical_application:
          'O zelo missionário autêntico une proclamação corajosa e cuidado pastoral perseverante. Assim como Paulo retornou às cidades onde havia sofrido perseguição para fortalecer os novos convertidos, somos chamados a edificar e discipular com paciência aqueles que chegam à fé.',
        atlas_points: [
          {
            name: 'Antioquia da Síria',
            ancient_name: 'Antakya (Orontes)',
            lat: 36.202,
            lng: 36.16,
            era: 'Igreja Primitiva',
            description:
              'Terceira maior metrópole do Império Romano, onde os discípulos foram chamados cristãos pela primeira vez e base de envio das viagens de Paulo.',
            key_verses: ['At 11:26', 'At 13:1'],
          },
          {
            name: 'Salamina',
            ancient_name: 'Costa Oriental de Chipre',
            lat: 35.185,
            lng: 33.902,
            era: 'Igreja Primitiva',
            description:
              'Porto comercial na costa leste de Chipre onde Barnabé e Saulo iniciaram a pregação nas sinagogas judaicas.',
            key_verses: ['At 13:5'],
          },
          {
            name: 'Pafos',
            ancient_name: 'Nea Paphos (Chipre Ocidental)',
            lat: 34.756,
            lng: 32.407,
            era: 'Igreja Primitiva',
            description:
              'Sede do governo romano em Chipre onde o procônsul Sérgio Paulo converteu-se à fé em Cristo.',
            key_verses: ['At 13:6', 'At 13:12'],
          },
          {
            name: 'Perge',
            ancient_name: 'Perge da Panfília',
            lat: 36.961,
            lng: 30.853,
            era: 'Igreja Primitiva',
            description:
              'Cidade da Panfília na costa sul da Ásia Menor por onde Paulo e Barnabé ingressaram rumo ao interior da Anatólia.',
            key_verses: ['At 13:13', 'At 14:25'],
          },
          {
            name: 'Antioquia da Pisídia',
            ancient_name: 'Yalvaç (Galácia Meridional)',
            lat: 38.305,
            lng: 31.189,
            era: 'Igreja Primitiva',
            description:
              'Colônia romana estratégica onde Paulo proferiu seu primeiro discurso registrado e anunciou a salvação aos gentios.',
            key_verses: ['At 13:14', 'At 13:46'],
          },
          {
            name: 'Icónio',
            ancient_name: 'Konya',
            lat: 37.871,
            lng: 32.484,
            era: 'Igreja Primitiva',
            description:
              'Importante cidade na fronteira da Frígia e Licaônia onde uma grande multidão de judeus e gregos creu.',
            key_verses: ['At 14:1', 'At 14:21'],
          },
          {
            name: 'Listra',
            ancient_name: 'Khatyn Serai (Licaônia)',
            lat: 37.578,
            lng: 32.253,
            era: 'Igreja Primitiva',
            description:
              'Cidade natal de Timóteo na Licaônia onde Paulo curou um coxo de nascença e sobreviveu ao apedrejamento.',
            key_verses: ['At 14:6', 'At 16:1'],
          },
          {
            name: 'Derbe',
            ancient_name: 'Kerti Hüyük (Sudeste da Licaônia)',
            lat: 37.349,
            lng: 33.361,
            era: 'Igreja Primitiva',
            description:
              'Ponto extremo oriental da 1ª viagem missionária onde Paulo e Barnabé fizeram numerosos discípulos.',
            key_verses: ['At 14:20', 'At 14:21'],
          },
        ],
      },
      {
        module_order: 2,
        title: 'A 2ª Viagem & O Chamado Europeu (Trôade, Filipos, Tessalónica, Beréia, Atenas, Corinto)',
        subtitle: 'A visão do varão macedônio e o Evangelho confrontando a filosofia e o império na Grécia',
        biblical_references: ['Atos 16:6-40', 'Atos 17:1-34', 'Atos 18:1-18', '1 Tessalonicenses 1:1-10'],
        exegetical_content: `Após o Concílio de Jerusalém (At 15), Paulo partiu com Silas (e, a partir de Listra, o jovem Timóteo) revisitando as igrejas da Ásia Menor. Impedidos pelo Espírito de pregar na Ásia e na Bitínia, desceram até ao porto marítimo de 📍 Trôade, no Mar Egeu. Ali, durante a noite, Paulo recebeu a visão decisiva do varão macedônio: "Passa à Macedônia e ajuda-nos!" (At 16:9). Imediatamente a equipe — agora acrescida do médico Lucas — cruzou o mar rumo ao continente europeu.

A primeira igreja em solo europeu nasceu em 📍 Filipos, colônia militar romana: à beira do rio, o Senhor abriu o coração de Lídia e, após os louvores à meia-noite no cárcere abalado por terremoto, o carcereiro e toda a sua casa foram batizados. Seguindo pela Via Egnatia, anunciaram Cristo como Rei em 📍 Tessalónica, capital da Macedônia, e encontraram em 📍 Beréia ouvintes de coração nobre que "examinavam cada dia nas Escrituras se estas coisas eram assim" (At 17:11).

Conduzido ao sul até 📍 Atenas, o centro intelectual do mundo clássico, Paulo debateu na Ágora e discursou no Areópago, proclamando o Deus Criador — não feito por mãos humanas — que ressuscitou Jesus dentre os mortos. Finalmente, em 📍 Corinto, movimentado entreposto comercial entre dois mares, o Senhor encorajou Paulo em visão ("Não temas, mas fala e não te cales... porque tenho muito povo nesta cidade" — At 18:9-10), sustentando um frutífero ministério de um ano e meio.`,
        theological_synthesis:
          'A Segunda Viagem revela a soberania de Cristo na condução da missão ("o Espírito de Jesus não lho permitiu" — At 16:7) e a universalidade do Evangelho, capaz de redimir desde a comerciante Lídia e o carcereiro romano em Filipos até o areopagita Dionísio em Atenas e o chefe da sinagoga Crispo em Corinto.',
        practical_application:
          'Portas fechadas pela providência divina não são fracassos, mas redirecionamentos para a nossa Trôade. Além disso, o exemplo dos cristãos de Beréia nos convoca a unir fervor espiritual com exame diligente e diário das Sagradas Escrituras.',
        atlas_points: [
          {
            name: 'Trôade',
            ancient_name: 'Alexandria Trôade (Noroeste da Anatólia)',
            lat: 39.754,
            lng: 26.159,
            era: 'Igreja Primitiva',
            description:
              'Porto no Mar Egeu onde Paulo teve a visão do varão macedônio chamando o Evangelho para a Europa.',
            key_verses: ['At 16:8', 'At 20:6'],
          },
          {
            name: 'Filipos',
            ancient_name: 'Krenides (Macedônia Oriental)',
            lat: 41.013,
            lng: 24.284,
            era: 'Igreja Primitiva',
            description:
              'Primeira cidade europeia a receber o Evangelho, berço da conversão de Lídia e do carcereiro filipense.',
            key_verses: ['At 16:12', 'Fp 1:1'],
          },
          {
            name: 'Tessalónica',
            ancient_name: 'Salonica (Capital da Macedônia)',
            lat: 40.64,
            lng: 22.944,
            era: 'Igreja Primitiva',
            description:
              'Grande porto na Via Egnatia onde nasceu uma igreja modelo de fé, amor e esperança na vinda de Cristo.',
            key_verses: ['At 17:1', '1Ts 1:8'],
          },
          {
            name: 'Beréia',
            ancient_name: 'Veria (Macedônia)',
            lat: 40.524,
            lng: 22.202,
            era: 'Igreja Primitiva',
            description:
              'Cidade macedônia célebre pela nobreza dos seus habitantes ao examinarem diariamente as Escrituras.',
            key_verses: ['At 17:10', 'At 17:11'],
          },
          {
            name: 'Atenas',
            ancient_name: 'Atenas Clássica (Ática)',
            lat: 37.971,
            lng: 23.725,
            era: 'Igreja Primitiva',
            description:
              'Berço da filosofia grega onde Paulo pregou no Areópago sobre o Deus Desconhecido e a ressurreição de Jesus.',
            key_verses: ['At 17:15', 'At 17:22'],
          },
          {
            name: 'Corinto',
            ancient_name: 'Corinto (Istmo do Peloponeso)',
            lat: 37.906,
            lng: 22.878,
            era: 'Igreja Primitiva',
            description:
              'Metrópole comercial da Acaia onde Paulo permaneceu 18 meses ensinando a Palavra de Deus e trabalhando com Áquila e Priscila.',
            key_verses: ['At 18:1', 'At 18:11'],
          },
        ],
      },
      {
        module_order: 3,
        title: 'A 3ª Viagem & O Ministério em Éfeso (Galácia, Frígia, Éfeso, Mileto, Cesareia, Jerusalém)',
        subtitle: 'O ensino diário na escola de Tirano, o avivamento na Ásia e a despedida pastoral em Mileto',
        biblical_references: ['Atos 18:23', 'Atos 19:1-41', 'Atos 20:17-38', 'Atos 21:1-17'],
        exegetical_content: `Iniciando a terceira jornada, Paulo percorreu ordenadamente toda a região da 📍 Galácia e da 📍 Frígia, "confirmando todos os discípulos" (At 18:23), até estabelecer a sua base estratégica em 📍 Éfeso, a capital da província romana da Ásia. Durante mais de dois anos, ensinando diariamente na escola de Tirano, a Palavra do Senhor cresceu tão poderosamente que "todos os que habitavam na Ásia, tanto judeus como gregos, ouviram a palavra do Senhor Jesus" (At 19:10). O impacto espiritual abalou a magia pagã e o comércio de ídolos do grande templo de Ártemis.

Após revisitar a Macedônia e a Grécia recolhendo a oferta fraternal para os santos pobres da Judeia, Paulo navegou de volta costeando a Ásia e convocou os presbíteros de Éfeso ao porto de 📍 Mileto. Ali proferiu o seu mais comovente discurso pastoral: declarou não ter-se esquivado de anunciar "todo o conselho de Deus" (At 20:27) e exortou os líderes a apascentarem a Igreja de Deus, "que ele resgatou com o seu próprio sangue" (At 20:28).

Mesmo advertido pelo profeta Ágabo em 📍 Cesareia sobre as cadeias que o aguardavam, Paulo respondeu com desprendimento heroico: "Eu estou pronto não só a ser ligado, mas ainda a morrer em 📍 Jerusalém pelo nome do Senhor Jesus" (At 21:13), subindo à Cidade Santa para testemunhar da graça de Deus.`,
        theological_synthesis:
          'O ministério em Éfeso e o discurso em Mileto sintetizam a maturidade eclesiológica paulina: o centro da transformação cultural é a exposição fiel e contínua da Palavra, e a proteção da Igreja contra falsos mestres depende de pastores que cuidam do rebanho comprado pelo sangue precioso de Cristo.',
        practical_application:
          'Paulo não media o valor da sua vida pela preservação do conforto pessoal, mas pelo cumprimento da carreira e do ministério recebido do Senhor Jesus (At 20:24). Que nossa fidelidade ao Evangelho jamais recue diante do custo do discipulado.',
        atlas_points: [
          {
            name: 'Galácia',
            ancient_name: 'Planalto Central da Anatólia',
            lat: 39.2,
            lng: 32.5,
            era: 'Igreja Primitiva',
            description:
              'Região central da Ásia Menor cujas igrejas Paulo visitou e fortaleceu no início da 3ª viagem missionária.',
            key_verses: ['At 18:23', 'Gl 1:2'],
          },
          {
            name: 'Frígia',
            ancient_name: 'Interior Ocidental da Anatólia',
            lat: 38.5,
            lng: 30.5,
            era: 'Igreja Primitiva',
            description:
              'Território histórico entre a Galácia e a província da Ásia percorrido por Paulo para confirmar os discípulos.',
            key_verses: ['At 16:6', 'At 18:23'],
          },
          {
            name: 'Éfeso',
            ancient_name: 'Selçuk (Capital da Província da Ásia)',
            lat: 37.941,
            lng: 27.341,
            era: 'Igreja Primitiva',
            description:
              'Metrópole da Ásia Menor onde Paulo ministrou por três anos na escola de Tirano, irradiando o Evangelho por toda a província.',
            key_verses: ['At 19:1', 'At 19:10', 'Ef 1:1'],
          },
          {
            name: 'Mileto',
            ancient_name: 'Foz do Rio Meandro (Jônia)',
            lat: 37.53,
            lng: 27.278,
            era: 'Igreja Primitiva',
            description:
              'Antigo porto marítimo ao sul de Éfeso onde Paulo se despediu dos presbíteros efésios com oração e lágrimas.',
            key_verses: ['At 20:17', 'At 20:36'],
          },
          {
            name: 'Cesareia',
            ancient_name: 'Cesareia Marítima (Costa de Israel)',
            lat: 32.5,
            lng: 34.892,
            era: 'Igreja Primitiva',
            description:
              'Porto monumental construído por Herodes e capital administrativa romana da Judeia, onde Paulo se hospedou na casa de Filipe, o evangelista.',
            key_verses: ['At 21:8', 'At 23:23'],
          },
          {
            name: 'Jerusalém',
            ancient_name: 'Yerushalayim (Cidade Santa)',
            lat: 31.778,
            lng: 35.235,
            era: 'Igreja Primitiva',
            description:
              'Centro histórico da redenção onde Paulo entregou a coleta às igrejas da Judeia e foi preso no Templo para dar testemunho perante reis e governadores.',
            key_verses: ['At 21:17', 'At 23:11'],
          },
        ],
      },
      {
        module_order: 4,
        title: 'A Viagem a Roma: O Prisioneiro de Cristo (Sidom, Creta, Ilha de Malta, Siracusa, Putéoli, Roma)',
        subtitle: 'A soberania de Deus sobre a tempestade Euroaquilão e a Palavra livre na capital do Império',
        biblical_references: ['Atos 23:11', 'Atos 27:1-44', 'Atos 28:1-31', 'Filipenses 1:12-14'],
        exegetical_content: `Após dois anos de prisão em Cesareia e a apelação a César, cumpriu-se a promessa que o Senhor ressurreto fizera a Paulo: "Importa que também em Roma dê testemunho" (At 23:11). Sob a escolta do centurião Júlio, o navio fez escala em 📍 Sidom e costeou até aos Bons Portos, na ilha de 📍 Creta. Ignorando o conselho prudente de Paulo, os navegadores lançaram-se ao mar aberto no outono e foram colhidos pelo furioso tufão Euroaquilão, derivando catorze dias sem sol nem estrelas.

Em meio ao desespero de 276 tripulantes e passageiros, o prisioneiro Paulo ergueu-se como o verdadeiro capitão espiritual do navio, anunciando a mensagem do anjo de Deus: "Nenhuma vida se perderá de entre vós" (At 27:22). O naufrágio ocorreu na costa da 📍 Ilha de Malta, onde todos se salvaram em terra, a víbora não causou dano a Paulo e o pai de Públio, principal da ilha, foi miraculosamente curado juntamente com muitos outros enfermos.

Passado o inverno, um navio alexandrino levou-os a 📍 Siracusa (na Sicília), depois ao porto italiano de 📍 Putéoli — onde já havia irmãos cristãos — e finalmente pela Via Ápia até 📍 Roma. Mesmo acorrentado a um soldado pretoriano em sua casa alugada por dois anos inteiros, Paulo recebeu a todos livremente, "pregando o Reino de Deus e ensinando com toda a liberdade as coisas pertencentes ao Senhor Jesus Cristo, sem impedimento algum" (At 28:31).`,
        theological_synthesis:
          'O encerramento do livro de Atos em Roma proclama que as cadeias humanas não podem prender a Palavra de Deus (2 Timóteo 2:9). O Evangelho que começou num cenáculo em Jerusalém chega triunfante ao centro político do mundo antigo, demonstrando que Jesus Cristo é o verdadeiro Senhor sobre césares, mares e tempestades.',
        practical_application:
          'Quem pertence a Deus e conhece a Sua vocação mantém a paz mesmo em meio ao furacão Euroaquilão. Quando sabemos a Quem pertencemos e a Quem servimos (At 27:23), tornamo-nos instrumentos de consolo e esperança para todos os que navegam conosco.',
        atlas_points: [
          {
            name: 'Sidom',
            ancient_name: 'Saida (Costa Fenícia)',
            lat: 33.561,
            lng: 35.371,
            era: 'Igreja Primitiva',
            description:
              'Primeira escala marítima da viagem a Roma, onde o centurião Júlio permitiu que Paulo visitasse os amigos cristãos.',
            key_verses: ['At 27:3'],
          },
          {
            name: 'Creta',
            ancient_name: 'Bons Portos (Sul de Creta)',
            lat: 34.928,
            lng: 24.806,
            era: 'Igreja Primitiva',
            description:
              'Grande ilha mediterrânea onde o navio buscou abrigo em Bons Portos antes de ser atingido pelo vento tempestuoso Euroaquilão.',
            key_verses: ['At 27:7', 'At 27:8', 'Tt 1:5'],
          },
          {
            name: 'Ilha de Malta',
            ancient_name: 'Melita (Baía de São Paulo)',
            lat: 35.948,
            lng: 14.402,
            era: 'Igreja Primitiva',
            description:
              'Ilha no Mediterrâneo Central onde o navio naufragou sem perda de nenhuma das 276 vidas e onde Deus operou sinais extraordinários pelas mãos de Paulo.',
            key_verses: ['At 28:1', 'At 28:8'],
          },
          {
            name: 'Siracusa',
            ancient_name: 'Costa Oriental da Sicília',
            lat: 37.06,
            lng: 15.293,
            era: 'Igreja Primitiva',
            description:
              'Histórica cidade portuária da Sicília onde o navio "Castor e Pólux" permaneceu três dias rumo à Itália.',
            key_verses: ['At 28:12'],
          },
          {
            name: 'Putéoli',
            ancient_name: 'Pozzuoli (Baía de Nápoles)',
            lat: 40.823,
            lng: 14.122,
            era: 'Igreja Primitiva',
            description:
              'Principal porto cerealífero da Itália onde Paulo desembarcou e foi acolhido por irmãos cristãos durante sete dias.',
            key_verses: ['At 28:13', 'At 28:14'],
          },
          {
            name: 'Roma',
            ancient_name: 'Capital do Império Romano',
            lat: 41.89,
            lng: 12.492,
            era: 'Igreja Primitiva',
            description:
              'Capital imperial onde Paulo pregou o Reino de Deus por dois anos em prisão domiciliar, convertendo inclusive membros da guarda pretoriana e da casa de César.',
            key_verses: ['At 28:16', 'At 28:30', 'Fp 1:13'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. ESTUDO: A GEOGRAFIA DOS EVANGELHOS: OS PASSOS DE JESUS (`passos-de-jesus`)
  // =========================================================================
  {
    slug: 'passos-de-jesus',
    title: 'A Geografia dos Evangelhos: Os Passos de Jesus',
    subtitle: 'O ministério itinerante do Messias na Terra Santa',
    category: 'Vida de Cristo',
    era: 'Evangelhos',
    description:
      'Percorra os cenários históricos e geográficos da encarnação, ministério público, milagres, discursos e paixão redentora de nosso Senhor Jesus Cristo, desde a manjedoura em Belém até ao Gólgota e ao Monte das Oliveiras em Jerusalém.',
    cover_badge: 'Cristologia & Terra Santa',
    estimated_time: '4 Módulos • ~35 min',
    key_books: ['Mateus', 'Marcos', 'Lucas', 'João'],
    is_featured: 0,
    modules: [
      {
        module_order: 1,
        title: 'O Advento e os Primeiros Anos (Belém, Nazaré, Rio Jordão, Deserto da Judeia)',
        subtitle: 'A encarnação do Verbo, os anos silenciosos na Galileia e a inauguração messiânica nas águas e no deserto',
        biblical_references: ['Mateus 2:1-6', 'Lucas 2:1-52', 'Mateus 3:13-17', 'Mateus 4:1-11'],
        exegetical_content: `Em cumprimento à profecia de Miqueias 5:2, o Filho eterno de Deus entrou na história humana na pequena vila real de 📍 Belém da Judeia, a cidade de Davi. O Criador dos céus escolheu nascer em humildade profunda, anunciado por coros angélicos aos pastores nos campos circunvizinhos e adorado pelos magos do Oriente. Após o refúgio temporário no Egito, a sagrada família estabeleceu-se na modesta aldeia montanhosa de 📍 Nazaré, na Baixa Galileia, onde Jesus cresceu "em sabedoria, e em estatura, e em graça para com Deus e os homens" (Lc 2:52).

Ao atingir cerca de trinta anos, Jesus deixou a carpintaria de 📍 Nazaré e desceu ao vale do 📍 Rio Jordão para ser batizado por João Batista. Embora sem pecado, o Messias identificou-Se plenamente com os pecadores que viera resgatar ("convém que assim cumpramos toda a justiça" — Mt 3:15), recebendo a unção visível do Espírito Santo e a declaração audível do Pai: "Este é o meu Filho amado, em quem me comprazo" (Mt 3:17).

Imediatamente após o batismo, Jesus foi conduzido pelo Espírito às escarpas áridas do 📍 Deserto da Judeia para ser tentado por quarenta dias. Onde o primeiro Adão sucumbira num jardim fértil e onde Israel murmurara no deserto por quarenta anos, o Segundo Adão e verdadeiro Filho de Deus triunfou no deserto empunhando a espada do Espírito — "Está escrito!" — inaugurando a derrota do reino das trevas.`,
        theological_synthesis:
          'A geografia do Advento revela o movimento da condescendência divina: de Belém ("Casa do Pão") vem o Pão da Vida; da obscura Nazaré surge o Renovo messiânico (Isaías 11:1); e no Jordão e no Deserto da Judeia, Cristo assume o nosso lugar como Representante perfeito da Nova Aliança.',
        practical_application:
          'Deus frequentemente prepara Seus maiores propósitos no silêncio de Nazaré antes da manifestação pública no Jordão. E quando formos conduzidos ao deserto da provação, venceremos permanecendo firmes na suficiência da Palavra escrita de Deus.',
        atlas_points: [
          {
            name: 'Belém',
            ancient_name: 'Beit Lechem (Efrata da Judeia)',
            lat: 31.705,
            lng: 35.202,
            era: 'Evangelhos',
            description:
              'Cidade natal do rei Davi, 9 km ao sul de Jerusalém, onde nasceu Jesus Cristo segundo as profecias messiânicas.',
            key_verses: ['Mq 5:2', 'Mt 2:1', 'Lc 2:4'],
          },
          {
            name: 'Nazaré',
            ancient_name: 'Natzrat (Colinas da Baixa Galileia)',
            lat: 32.702,
            lng: 35.297,
            era: 'Evangelhos',
            description:
              'Vila agrícola nas colinas da Galileia onde o anjo Gabriel anunciou a Maria e onde Jesus viveu sua infância e juventude.',
            key_verses: ['Lc 1:26', 'Lc 2:51', 'Mt 2:23'],
          },
          {
            name: 'Rio Jordão',
            ancient_name: 'Betânia além do Jordão (Qasr el-Yahud)',
            lat: 31.837,
            lng: 35.546,
            era: 'Evangelhos',
            description:
              'Local do batismo de Jesus por João Batista, marcado pela descida do Espírito Santo e pela voz do Pai celestial.',
            key_verses: ['Mt 3:13', 'Jo 1:28'],
          },
          {
            name: 'Deserto da Judeia',
            ancient_name: 'Yeshimon (Escarpas a Oeste do Mar Morto)',
            lat: 31.84,
            lng: 35.38,
            era: 'Evangelhos',
            description:
              'Região montanhosa e árida entre Jerusalém e o Vale do Jordão onde Jesus jejuou quarenta dias e venceu as tentações do inimigo.',
            key_verses: ['Mt 4:1', 'Mc 1:12'],
          },
        ],
      },
      {
        module_order: 2,
        title: 'A Grande Revelação na Galileia (Cafarnaum, Mar da Galileia, Betsaida, Caná, Monte das Bem-Aventuranças)',
        subtitle: 'A luz que resplandeceu sobre a Galileia dos gentios: sinais, parábolas e a constituição do Reino',
        biblical_references: ['João 2:1-11', 'Mateus 4:12-25', 'Mateus 5:1-16', 'Marcos 4:35-41', 'Lucas 9:10-17'],
        exegetical_content: `O primeiro sinal público de Jesus ocorreu nas bodas de 📍 Caná da Galileia, onde a transformação da água das talhas de purificação no melhor vinho anunciou a chegada da alegria messiânica da Nova Aliança (Jo 2:11). Pouco depois, Jesus transferiu Sua base ministerial para a vibrante cidade pesqueira e alfandegária de 📍 Cafarnaum, cumprindo a profecia de Isaías 9:1-2 de que o povo que assentava em trevas na região marítima da Galileia viu uma grande luz.

As águas e margens do 📍 Mar da Galileia (Lago de Genesaré) tornaram-se o auditório natural do Mestre: dali Ele chamou Pedro, André, Tiago e João para serem pescadores de homens, ensinou as multidões a partir do barco por meio de parábolas e manifestou Sua autoridade divina ao repreender os ventos furiosos e caminhar sobre as ondas ("Quem é este, que até o vento e o mar lhe obedecem?" — Mc 4:41).

Nas encostas suaves ao norte do lago, no 📍 Monte das Bem-Aventuranças, Jesus proclamou o Sermão do Monte (Mt 5–7), revelando a ética do Reino dos Céus que transforma o interior do coração. E nas campinas desertas próximas a 📍 Betsaida, movido de íntima compaixão pelas multidões exaustas como ovelhas sem pastor, multiplicou cinco pães e dois peixes para saciar mais de cinco mil homens, revelando-Se como o verdadeiro Pastor e Pão da Vida.`,
        theological_synthesis:
          'O ministério galileu une Palavra e Poder (ensino com autoridade e sinais messiânicos). Cada milagre no Mar da Galileia, em Cafarnaum e em Betsaida não é mero prodígio, mas um "sinal" (semeion) visível da irrupção do Reino de Deus que restaura a criação e redime o ser humano por inteiro.',
        practical_application:
          'Quando Jesus está no barco da nossa vida, as tempestades do Mar da Galileia não têm a última palavra. Somos convidados a sentar aos Seus pés no Monte das Bem-Aventuranças e entregar em Suas mãos os nossos poucos pães e peixes para que Ele multiplique a Sua graça.',
        atlas_points: [
          {
            name: 'Cafarnaum',
            ancient_name: 'Kfar Nahum (Margem Norte do Mar da Galileia)',
            lat: 32.88,
            lng: 35.575,
            era: 'Evangelhos',
            description:
              'Conhecida como "a Sua própria cidade" (Mt 9:1), centro das operações de Jesus na Galileia, lar de Pedro e local do discurso do Pão da Vida.',
            key_verses: ['Mt 4:13', 'Mc 2:1', 'Jo 6:59'],
          },
          {
            name: 'Mar da Galileia',
            ancient_name: 'Lago de Quinerete / Tiberíades',
            lat: 32.82,
            lng: 35.583,
            era: 'Evangelhos',
            description:
              'Lago de água doce a 210 metros abaixo do nível do mar, palco do chamado dos primeiros discípulos e do apaziguamento da tempestade.',
            key_verses: ['Mt 4:18', 'Mc 4:39', 'Jo 21:1'],
          },
          {
            name: 'Betsaida',
            ancient_name: 'Bethsaida Julias (Nordeste do Lago)',
            lat: 32.91,
            lng: 35.63,
            era: 'Evangelhos',
            description:
              'Cidade natal de Filipe, André e Pedro, em cujas proximidades Jesus multiplicou os pães para cinco mil e curou um cego.',
            key_verses: ['Jo 1:44', 'Lc 9:10', 'Mc 8:22'],
          },
          {
            name: 'Caná',
            ancient_name: 'Khirbet Qana (Baixa Galileia)',
            lat: 32.747,
            lng: 35.338,
            era: 'Evangelhos',
            description:
              'Vila galileia onde Jesus realizou o Seu primeiro sinal transformando água em vinho e de onde curou à distância o filho do oficial do rei.',
            key_verses: ['Jo 2:1', 'Jo 2:11', 'Jo 4:46'],
          },
          {
            name: 'Monte das Bem-Aventuranças',
            ancient_name: 'Colina de Eremos (Entre Tabgha e Cafarnaum)',
            lat: 32.881,
            lng: 35.555,
            era: 'Evangelhos',
            description:
              'Anfiteatro natural voltado para o Mar da Galileia onde Jesus proferiu o Sermão do Monte (Mateus 5–7).',
            key_verses: ['Mt 5:1', 'Mt 7:28'],
          },
        ],
      },
      {
        module_order: 3,
        title: 'Quebrando Barreiras Étnicas e Religiosas (Samaria / Sicar, Tiro e Sidom, Cesareia de Filipe, Monte Hermom)',
        subtitle: 'A água viva junto ao poço de Jacó, as migalhas da graça aos gentios e a grande confissão sobre a Rocha',
        biblical_references: ['João 4:1-42', 'Mateus 15:21-28', 'Mateus 16:13-20', 'Mateus 17:1-9'],
        exegetical_content: `Enquanto os judeus piedosos da época costumavam contornar a Samaria pela Pereia, o Evangelho de João registra que a Jesus "era-lhe necessário passar por 📍 Samaria" (Jo 4:4). Junto ao poço de Jacó, na cidade de 📍 Sicar, ao meio-dia, Jesus rompeu séculos de hostilidade étnica, religiosa e social ao pedir água a uma mulher samaritana e oferecer-lhe a Água Viva que salta para a vida eterna. Ali Ele revelou que a verdadeira adoração não está presa ao monte Gerizim nem ao templo físico, mas é prestada ao Pai "em espírito e em verdade" (Jo 4:24).

Mais tarde, Jesus retirou-Se além das fronteiras de Israel para as terras fenícias de 📍 Tiro e Sidom, onde atendeu ao clamor humilde e perseverante da mulher siro-fenícia (cananeia), elogiando-lhe a grande fé e libertando sua filha — uma antecipação luminosa do alcance universal da graça.

Subindo ao extremo norte, às fontes do Jordão em 📍 Cesareia de Filipe — uma cidade repleta de santuários pagãos a Pã e ao culto imperial de César — Jesus perguntou aos discípulos: "Quem dizeis vós que eu sou?". Diante da confissão inspirada de Pedro ("Tu és o Cristo, o Filho do Deus vivo"), Jesus declarou que sobre esta verdade edificaria a Sua Igreja e as portas do inferno não prevaleceriam contra ela (Mt 16:16-18). Seis dias depois, nas alturas majestosas do 📍 Monte Hermom, o véu da Sua humanidade abriu-se na Transfiguração diante de Moisés e Elias, confirmando que a Lei e os Profetas convergem na glória do Filho Amado.`,
        theological_synthesis:
          'Estes deslocamentos geográficos para fora do eixo tradicional judaico (Sicar, Tiro e Sidom, Cesareia de Filipe) demonstram que Jesus é o Salvador do mundo (João 4:42) e que a Sua Igreja nasce da revelação da Sua identidade divina como o Cristo e Filho do Deus vivo, triunfante sobre todos os poderes espirituais.',
        practical_application:
          'Não há coração tão distante ou ferido como o da mulher em Sicar que o encontro pessoal com Jesus ao pé do poço não possa transformar num proclamador da graça. Que a nossa confissão em Cesareia de Filipe seja seguida pela disposição de tomar a cruz e segui-Lo.',
        atlas_points: [
          {
            name: 'Samaria / Sicar',
            ancient_name: 'Poço de Jacó (Ao pé do Monte Ebal e Gerizim)',
            lat: 32.209,
            lng: 35.285,
            era: 'Evangelhos',
            description:
              'Local do diálogo redentor de Jesus com a mulher samaritana junto ao poço de Jacó, resultando no despertar espiritual de toda a cidade de Sicar.',
            key_verses: ['Jo 4:5', 'Jo 4:14', 'Jo 4:42'],
          },
          {
            name: 'Tiro e Sidom',
            ancient_name: 'Costa da Fenícia (Sul do Líbano)',
            lat: 33.27,
            lng: 35.196,
            era: 'Evangelhos',
            description:
              'Região costeira gentílica ao norte da Galileia para onde Jesus Se retirou e onde honrou a grande fé da mulher cananeia.',
            key_verses: ['Mt 15:21', 'Mc 7:24'],
          },
          {
            name: 'Cesareia de Filipe',
            ancient_name: 'Banias (Nascentes do Jordão ao pé do Hermom)',
            lat: 33.248,
            lng: 35.694,
            era: 'Evangelhos',
            description:
              'Cenário da confissão de Pedro ("Tu és o Cristo, o Filho do Deus vivo") e do primeiro anúncio explícito da morte e ressurreição de Jesus.',
            key_verses: ['Mt 16:13', 'Mc 8:27'],
          },
          {
            name: 'Monte Hermom',
            ancient_name: 'Jabal el-Sheikh (Cordilheira do Antilíbano)',
            lat: 33.416,
            lng: 35.857,
            era: 'Evangelhos',
            description:
              'Montanha mais alta da região (2.814m), tradicionalmente associada ao "alto monte" onde Jesus foi transfigurado perante Pedro, Tiago e João.',
            key_verses: ['Mt 17:1', 'Mc 9:2', '2Pe 1:18'],
          },
        ],
      },
      {
        module_order: 4,
        title: 'A Semana da Paixão e Redenção (Betânia, Monte das Oliveiras, Getsêmani, Monte Calvário / Gólgota, Jerusalém)',
        subtitle: 'Do pranto sobre a cidade à agonia no jardim, o sacrifício na cruz e o túmulo vazio',
        biblical_references: ['João 11:1-44', 'Lucas 19:28-44', 'Mateus 26:36-46', 'João 19:16-30', 'Lucas 24:1-53'],
        exegetical_content: `Nos dias finais do Seu ministério terreno, Jesus fixou pousada na acolhedora aldeia de 📍 Betânia, na encosta oriental das colinas de Judá, lar de Marta, Maria e Lázaro — a quem Ele ressuscitara dentre os mortos proclamando: "Eu sou a ressurreição e a vida" (Jo 11:25), e onde Maria O ungiu com nardo puro para a Sua sepultura.

No Domingo de Ramos, descendo pelo 📍 Monte das Oliveiras em direção a 📍 Jerusalém montado num jumentinho conforme Zacarias 9:9, o Rei manso contemplou a cidade e chorou sobre ela por não ter reconhecido o tempo da sua visitação (Lc 19:41-44). Após instituir a Ceia da Nova Aliança no Cenáculo na noite de quinta-feira, Jesus atravessou o ribeiro de Cedrom até ao jardim do 📍 Getsêmani ("prensa de azeite"), onde, sob o peso esmagador da taça da ira divina pelos pecados do mundo, suou gotas de sangue e entregou-Se à vontade do Pai: "Todavia, não seja como eu quero, mas como tu queres" (Mt 26:39).

Condenado injustamente, o Cordeiro de Deus carregou a Sua cruz para fora dos muros até ao 📍 Monte Calvário / Gólgota ("Lugar da Caveira"). Ali, entre a hora sexta e a hora nona, consumou a redenção eterna ("Está consumado!" — Jo 19:30), rasgando o véu do Templo de alto a baixo. Ao terceiro dia, o túmulo no jardim abriu-se vazio: o Cristo Ressurreto apareceu aos discípulos e, quarenta dias depois, do mesmo 📍 Monte das Oliveiras, ascendeu em glória à destra do Pai.`,
        theological_synthesis:
          'A topografia da Semana da Paixão em Jerusalém une o cumprimento de todas as Escrituras: no Getsêmani, Cristo vence a batalha da submissão filial que fora perdida no jardim do Éden; no Gólgota, oferece o sacrifício único e perfeito que expia o pecado; e no túmulo vazio e no Monte das Oliveiras, inaugura a nova criação e a esperança segura do Seu retorno.',
        practical_application:
          'Contemplar os passos de Jesus de Betânia ao Gólgota enche o nosso coração de gratidão reverente e certeza de perdão. Porque Ele bradou "Está consumado!" na cruz e ressuscitou em vitória, nada nos pode separar do amor de Deus em Cristo Jesus.',
        atlas_points: [
          {
            name: 'Betânia',
            ancient_name: 'El-Eizariya (Encosta Leste do Monte das Oliveiras)',
            lat: 31.771,
            lng: 35.261,
            era: 'Evangelhos',
            description:
              'Vila a cerca de 3 km de Jerusalém, lar de Lázaro, Marta e Maria, onde Jesus ressuscitou Lázaro e foi ungido antes da Paixão.',
            key_verses: ['Jo 11:1', 'Jo 12:1', 'Lc 24:50'],
          },
          {
            name: 'Monte das Oliveiras',
            ancient_name: 'Har HaZeitim (A Leste de Jerusalém)',
            lat: 31.778,
            lng: 35.245,
            era: 'Evangelhos',
            description:
              'Elevação defronte ao Monte do Templo de onde Jesus entrou triunfalmente em Jerusalém, proferiu o Sermão Profético e ascendeu ao céu.',
            key_verses: ['Lc 19:37', 'Mt 24:3', 'At 1:12'],
          },
          {
            name: 'Getsêmani',
            ancient_name: 'Gath-Shemanim (Vale do Cedrom)',
            lat: 31.779,
            lng: 35.24,
            era: 'Evangelhos',
            description:
              'Jardim de oliveiras ao pé do Monte das Oliveiras onde Jesus orou em profunda agonia na noite em que foi traído e preso.',
            key_verses: ['Mt 26:36', 'Mc 14:32', 'Lc 22:44'],
          },
          {
            name: 'Monte Calvário / Gólgota',
            ancient_name: 'Golgotha (Fora da Porta de Jerusalém)',
            lat: 31.778,
            lng: 35.229,
            era: 'Evangelhos',
            description:
              'Local da crucificação e nas proximidades do qual situava-se o sepulcro novo no jardim onde Jesus ressuscitou ao terceiro dia.',
            key_verses: ['Jo 19:17', 'Jo 19:41', 'Hb 13:12'],
          },
          {
            name: 'Jerusalém',
            ancient_name: 'Cidade de Davi / Monte Sião',
            lat: 31.776,
            lng: 35.234,
            era: 'Evangelhos',
            description:
              'Coração espiritual de Israel onde Jesus ensinou no Templo, celebrou a Última Ceia, consumou a redenção e derramou o Espírito Santo em Pentecostes.',
            key_verses: ['Lc 19:41', 'Jo 20:19', 'Lc 24:47'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. ESTUDO: AS SETE IGREJAS DO APOCALIPSE (`sete-igrejas-apocalipse`)
  // =========================================================================
  {
    slug: 'sete-igrejas-apocalipse',
    title: 'As Sete Igrejas do Apocalipse',
    subtitle: 'As cartas às comunidades da Ásia Menor e o triunfo do Cordeiro',
    category: 'Profecia & Contexto Histórico',
    era: 'Igreja Primitiva',
    description:
      'Percorra a rota postal romana da província da Ásia visitando Patmos e cada uma das sete cidades às quais o Cristo glorificado dirigiu Suas cartas pastorais e proféticas em Apocalipse 1–3.',
    cover_badge: 'Apocalipse & Arqueologia Bíblica',
    estimated_time: '4 Módulos • ~35 min',
    key_books: ['Apocalipse', 'Efésios', 'Colossenses', '1 João'],
    is_featured: 0,
    modules: [
      {
        module_order: 1,
        title: 'A Ilha de Patmos e a Visão do Cristo Glorificado (Ilha de Patmos, Mar Egeu)',
        subtitle: 'O Alfa e o Ômega que anda no meio dos sete castiçais de ouro e sustenta as estrelas na destra',
        biblical_references: ['Apocalipse 1:1-20', 'Daniel 7:9-14'],
        exegetical_content: `No final do primeiro século, sob a crescente pressão do culto imperial romano durante o reinado de Domiciano, o apóstolo João encontrava-se exilado na rochosa e vulcânica 📍 Ilha de Patmos, banhada pelas águas do 📍 Mar Egeu, "por causa da palavra de Deus e pelo testemunho de Jesus Cristo" (Ap 1:9). Longe de ser um silenciamento da voz apostólica, o desterro em Patmos tornou-se a sala do trono da revelação escatológica.

"No dia do Senhor" (o domingo da ressurreição), João foi arrebatado em espírito e ouviu detrás de si uma grande voz como de trombeta, ordenando-lhe que escrevesse o que via em um livro e o enviasse às sete igrejas da Ásia, dispostas ao longo da grande estrada circular postal romana que ligava o litoral do 📍 Mar Egeu ao interior da Anatólia.

Ao voltar-se, João contemplou o Filho do Homem glorificado caminhando no meio dos sete castiçais de ouro (as igrejas) e segurando na Sua mão direita as sete estrelas: Seus olhos eram como chama de fogo que tudo sonda, Seus pés como latão reluzente, Sua voz como o som de muitas águas e da Sua boca saía uma aguda espada de dois fios. Tocando João com Sua destra, o Senhor dissipou todo o temor das comunidades perseguidas: "Não temas; eu sou o Primeiro e o Último e o que vive; fui morto, mas eis aqui estou vivo para todo o sempre! Amém! E tenho as chaves da morte e do inferno" (Ap 1:17-18).`,
        theological_synthesis:
          'Antes de diagnosticar a condição espiritual de cada igreja em Apocalipse 2–3, Cristo revela quem Ele é em Apocalipse 1. Cada carta subsequente retoma um atributo desta visão inaugural em Patmos, lembrando que o Senhor soberano da História não está ausente do sofrimento da Sua Igreja, mas caminha pessoalmente no meio dos castiçais.',
        practical_application:
          'Quando nos sentirmos ilhados pelas circunstâncias adversas como João em Patmos, precisamos levantar os olhos para contemplar a majestade do Cristo ressurreto. Aquele que detém as chaves da morte e do inferno governa soberanamente sobre todos os impérios deste mundo.',
        atlas_points: [
          {
            name: 'Ilha de Patmos',
            ancient_name: 'Patmos (Arquipélago do Dodecaneso)',
            lat: 37.325,
            lng: 26.542,
            era: 'Igreja Primitiva',
            description:
              'Ilha rochosa no Mar Egeu para onde o apóstolo João foi desterrado por testemunhar de Cristo e onde recebeu a visão do livro do Apocalipse.',
            key_verses: ['Ap 1:9', 'Ap 1:10'],
          },
          {
            name: 'Mar Egeu',
            ancient_name: 'Mare Aegaeum (Entre a Grécia e a Ásia Menor)',
            lat: 37.8,
            lng: 26.2,
            era: 'Igreja Primitiva',
            description:
              'Mar que banha a costa ocidental da Ásia Menor e a Ilha de Patmos, conectando as rotas marítimas das primeiras comunidades cristãs.',
            key_verses: ['Ap 1:9', 'Ap 1:11'],
          },
        ],
      },
      {
        module_order: 2,
        title: 'As Igrejas da Costa Ocidental: Éfeso e Esmirna (Éfeso, Esmirna)',
        subtitle: 'O zelo doutrinário que precisa recuperar o primeiro amor e a igreja sofredora que é espiritualmente rica',
        biblical_references: ['Apocalipse 2:1-11', 'Atos 20:28-31'],
        exegetical_content: `A primeira carta é endereçada a 📍 Éfeso, o grande porto de entrada da província da Ásia, célebre pela sua biblioteca monumental, pela ágora comercial e pelo gigantesco templo de Ártemis. Cristo elogia a igreja efésia pelo seu trabalho árduo, paciência, intolerância para com os falsos apóstolos e rejeição às obras dos nicolaítas. Contudo, Aquele que sonda os rins e os corações faz uma advertência solene: "Tenho, porém, contra ti que deixaste a tua primeira caridade (o teu primeiro amor)" (Ap 2:4). A ortodoxia doutrinária sem o ardor devocional por Cristo corria o risco de ter o seu castiçal removido, sendo chamada ao triplo remédio espiritual: lembra-te, arrepende-te e pratica as primeiras obras.

Subindo cerca de 55 km ao norte pela costa do Egeu, a rota chegava à formosa e orgulhosa cidade portuária de 📍 Esmirna (atual Izmir), pioneira na construção de templos dedicados a Roma e ao imperador. Para os cristãos de 📍 Esmirna, recusar queimar incenso declarando "César é o Senhor" significava exclusão econômica das corporações de ofício, pobreza severa, calúnia e prisão iminente.

Para esta igreja atribulada, Cristo não dirige nenhuma palavra de repreensão, mas apenas ternura e encorajamento real: "Eu sei as tuas obras, e a tua tribulação, e a tua pobreza (mas tu és rico)" (Ap 2:9). Como "o Primeiro e o Último, que foi morto e reviveu", Ele os exorta: "Sê fiel até à morte, e dar-te-ei a coroa da vida" (Ap 2:10) — promessa que ecoou décadas depois no martírio luminoso de Policarpo, bispo de Esmirna.`,
        theological_synthesis:
          'Éfeso e Esmirna revelam duas faces da caminhada da Igreja: em Éfeso aprendemos que o zelo pela sã doutrina jamais pode substituir a afeição viva por Cristo; em Esmirna aprendemos que a riqueza espiritual de uma igreja não se mede pelo seu prestígio terreno, mas pela sua fidelidade inegociável ao Cordeiro em meio à fornalha da provação.',
        practical_application:
          'Examinemos o nosso coração diante de Deus: servimos ao Senhor apenas por dever mecânico ou movidos pela chama do primeiro amor? E nas horas de tribulação como em Esmirna, lembremo-nos de que o sofrimento fiel por Cristo é breve ("dez dias"), mas a coroa da vida é eterna.',
        atlas_points: [
          {
            name: 'Éfeso',
            ancient_name: 'Ephesus (Costa da Jônia)',
            lat: 37.941,
            lng: 27.341,
            era: 'Igreja Primitiva',
            description:
              'Primeira das sete igrejas do Apocalipse, elogiada pela firmeza doutrinária e exortada a retornar à prática do primeiro amor.',
            key_verses: ['Ap 2:1', 'Ap 2:4', 'Ap 2:7'],
          },
          {
            name: 'Esmirna',
            ancient_name: 'Smyrna / Izmir',
            lat: 38.419,
            lng: 27.129,
            era: 'Igreja Primitiva',
            description:
              'Próspero porto no Golfo de Esmirna cuja igreja enfrentou pobreza e perseguição com fidelidade inabalável, recebendo a promessa da coroa da vida.',
            key_verses: ['Ap 2:8', 'Ap 2:9', 'Ap 2:10'],
          },
        ],
      },
      {
        module_order: 3,
        title: 'As Igrejas do Interior: Pérgamo, Tiatira e Sardes (Pérgamo, Tiatira, Sardes)',
        subtitle: 'O alerta contra o sincretismo mundano e o despertar de uma igreja que tinha nome de que vivia',
        biblical_references: ['Apocalipse 2:12-29', 'Apocalipse 3:1-6'],
        exegetical_content: `Adentrando pelo vale do rio Caico até à imponente acrópole de 📍 Pérgamo, antiga capital do reino de Átalo, os cristãos viviam onde estava "o trono de Satanás" (Ap 2:13) — referência ao colossal altar de Zeus, ao santuário de Asclépio e aos templos imperiais. Embora a igreja de 📍 Pérgamo tivesse retido o nome de Cristo mesmo quando a fiel testemunha Antipas foi martirizada, alguns toleravam a doutrina de Balaão e dos nicolaítas, cedendo à acomodação com as festas idolátricas pagãs. Aquele que tem a espada aguda de dois fios os convoca ao arrependimento, prometendo o maná escondido e uma pedra branca com um novo nome.

Curvando para o sudeste, a estrada passava pela cidade comercial e industrial de 📍 Tiatira, famosa pelas suas guildas de tinturaria de púrpura (terra natal de Lídia) e metalurgia. Apesar do crescimento em amor, fé, serviço e perseverança da igreja em 📍 Tiatira, Cristo reprova a tolerância para com a falsa profetisa "Jezabel", que seduzia os servos a participarem nos banquetes imorais das corporações pagãs sob o pretexto de conhecerem "as profundezas". Ao remanescente fiel, o Filho de Deus promete autoridade sobre as nações e a Estrela da Manhã.

Mais ao sul, erguia-se a lendária 📍 Sardes, outrora capital do riquíssimo rei Creso da Lídia, construída sobre um penhasco considerado inexpugnável — mas que na história fora conquistada duas vezes de surpresa por falta de vigilância das suas sentinelas. Usando a própria história da cidade, Cristo profere um diagnóstico penetrante sobre a igreja em 📍 Sardes: "Eu sei as tuas obras, que tens nome de que vives, e estás morto. Sê vigilante e confirma os restantes, que estavam para morrer" (Ap 3:1-2). Ainda assim, havia em Sardes "umas poucas pessoas que não contaminaram as suas vestes", que andariam de branco com o Senhor.`,
        theological_synthesis:
          'Pérgamo, Tiatira e Sardes mostram que o maior perigo para a Igreja nem sempre é a perseguição externa (como em Esmirna), mas a sedução interna do sincretismo moral (Pérgamo e Tiatira) e a acomodação numa reputação passada sem vida espiritual presente (Sardes).',
        practical_application:
          'Não basta ter fama de vitalidade espiritual diante dos homens ("nome de que vives") se o coração estiver adormecido diante de Deus. O Senhor nos chama a vigiar como sentinelas despertas, guardando as nossas vestes incontaminadas no mundo.',
        atlas_points: [
          {
            name: 'Pérgamo',
            ancient_name: 'Pergamum / Bergama (Mísia)',
            lat: 39.132,
            lng: 27.184,
            era: 'Igreja Primitiva',
            description:
              'Cidade real com acrópole monumental, biblioteca de 200 mil pergaminhos e templos imperiais, cuja igreja foi exortada a rejeitar o sincretismo de Balaão.',
            key_verses: ['Ap 2:12', 'Ap 2:13', 'Ap 2:17'],
          },
          {
            name: 'Tiatira',
            ancient_name: 'Akhisar (Lídia Setentrional)',
            lat: 38.918,
            lng: 27.841,
            era: 'Igreja Primitiva',
            description:
              'Centro de corporações comerciais e tinturaria na Ásia Menor que recebeu a mais longa das sete cartas, advertindo contra a sedução de Jezabel.',
            key_verses: ['Ap 2:18', 'Ap 2:19', 'Ap 2:28'],
          },
          {
            name: 'Sardes',
            ancient_name: 'Sart (Antiga Capital da Lídia)',
            lat: 38.488,
            lng: 28.04,
            era: 'Igreja Primitiva',
            description:
              'Histórica fortaleza da Lídia cuja igreja possuía reputação de viva mas precisava despertar espiritualmente e vigiar.',
            key_verses: ['Ap 3:1', 'Ap 3:2', 'Ap 3:5'],
          },
        ],
      },
      {
        module_order: 4,
        title: 'Fidelidade e Juízo: Filadélfia e Laodiceia (Filadélfia, Laodiceia, Hierápolis)',
        subtitle: 'A porta aberta que ninguém pode fechar e o convite gracioso de Cristo à porta de Laodiceia',
        biblical_references: ['Apocalipse 3:7-22', 'Colossenses 4:13-16'],
        exegetical_content: `Prosseguindo para o sudeste, a rota chegava a 📍 Filadélfia ("amor fraternal"), cidade situada numa região vulcânica fértil, porém sujeita a frequentes terremotos que obrigavam os seus moradores a fugirem para fora dos muros. À pequena comunidade de 📍 Filadélfia, que tinha "pouca força" mas guardara a Palavra de Cristo e não negara o Seu nome, o Santo e Verdadeiro que tem a chave de Davi anuncia: "Eis que diante de ti pus uma porta aberta, e ninguém a pode fechar" (Ap 3:8). Em contraste com as colunas instáveis da cidade abalada por sismos, Cristo promete fazer do vencedor "uma coluna no templo do meu Deus, e dele nunca sairá" (Ap 3:12).

A última estação da rota circular era a riquíssima cidade bancária, têxtil e médica de 📍 Laodiceia, no vale do rio Lico, vizinha de Colossos e de 📍 Hierápolis. Enquanto 📍 Hierápolis era famosa pelas suas fontes termais quentes e medicinais e Colossos pelas suas águas frescas e frias da montanha, a água canalizada por aquedutos até 📍 Laodiceia chegava morna e calcária, provocando náusea a quem a bebia. Além disso, orgulhosa da sua fortuna financeira, da sua lã negra lustrosa e do seu famoso colírio frígio, a igreja laodicense dizia: "Rico sou, e estou enriquecido, e de nada tenho falta" (Ap 3:17).

A Testemunha Fiel e Verdadeira desmascara essa cegueira da autossuficiência e aconselha-os a comprarem d'Ele ouro provado no fogo, vestes brancas e colírio espiritual para verem. E encerra as sete cartas com um dos convites mais sublimes de toda a Escritura: "Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e com ele cearei, e ele, comigo" (Ap 3:20).`,
        theological_synthesis:
          'Filadélfia e Laodiceia encerram o ciclo das sete igrejas com um contraste eterno: a igreja consciente da sua "pouca força" que depende inteiramente de Cristo encontra uma porta aberta e estabilidade inabalável; a igreja que confia na sua própria riqueza deixa Cristo do lado de fora da porta, mas ainda assim é alvo da repreensão amorosa do Senhor ("Eu repreendo e castigo a todos quantos amo" — Ap 3:19).',
        practical_application:
          'Que jamais substituamos o fervor pelas águas mornas da indiferença espiritual e da autossuficiência. Hoje mesmo, ouçamos a voz do Senhor que bate à porta e restauremos a comunhão íntima da mesa com Ele.',
        atlas_points: [
          {
            name: 'Filadélfia',
            ancient_name: 'Alaşehir (Lídia Oriental)',
            lat: 38.351,
            lng: 28.517,
            era: 'Igreja Primitiva',
            description:
              'Igreja fiel de "pouca força" elogiada sem repreensão por Cristo, diante da qual o Senhor colocou uma porta aberta que ninguém pode fechar.',
            key_verses: ['Ap 3:7', 'Ap 3:8', 'Ap 3:12'],
          },
          {
            name: 'Laodiceia',
            ancient_name: 'Laodicea ad Lycum (Vale do Rio Lico)',
            lat: 37.836,
            lng: 29.108,
            era: 'Igreja Primitiva',
            description:
              'Próspero centro bancário e têxtil da Frígia cuja igreja foi advertida contra a mornidão espiritual e convidada a abrir a porta para cear com Cristo.',
            key_verses: ['Ap 3:14', 'Ap 3:17', 'Ap 3:20'],
          },
          {
            name: 'Hierápolis',
            ancient_name: 'Pamukkale (Vale do Lico, defronte a Laodiceia)',
            lat: 37.925,
            lng: 29.126,
            era: 'Igreja Primitiva',
            description:
              'Cidade vizinha de Laodiceia e Colossos, célebre pelas suas fontes termais quentes que ilustram o contraste da carta à igreja de Laodiceia.',
            key_verses: ['Cl 4:13', 'Ap 3:15'],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. ESTUDO: A JORNADA DA FÉ: DE ABRAÃO À TERRA PROMETIDA (`jornada-abraao`)
  // =========================================================================
  {
    slug: 'jornada-abraao',
    title: 'A Jornada da Fé: De Abraão à Terra Prometida',
    subtitle: 'O pacto da promessa e a caminhada patriarcal',
    category: 'História da Redenção',
    era: 'Patriarcas',
    description:
      'Refaça o arco do Crescente Fértil acompanhando os passos de Abraão desde Ur dos Caldeus e Harã até aos altares de Siquém, Betel, Hebrom, Berseba e ao cume profético do Monte Moriá.',
    cover_badge: 'Pentateuco & Aliança Patriarcal',
    estimated_time: '4 Módulos • ~35 min',
    key_books: ['Gênesis', 'Romanos', 'Gálatas', 'Hebreus'],
    is_featured: 0,
    modules: [
      {
        module_order: 1,
        title: 'O Chamado Soberano: De Ur a Harã (Ur dos Caldeus, Harã)',
        subtitle: 'O Deus da glória que chama da Mesopotâmia para fundar uma família de bênção para todas as nações',
        biblical_references: ['Gênesis 11:27-32', 'Gênesis 12:1-5', 'Atos 7:2-4', 'Hebreus 11:8-10'],
        exegetical_content: `Após a dispersão das nações em Babel (Gn 11:1-9), a história da redenção concentra-se no chamado soberano da graça dirigido a um homem na baixa Mesopotâmia: Abrão, habitante da avançada e idolátrica metrópole suméria de 📍 Ur dos Caldeus, junto ao rio Eufrates. Como Estêvão esclarece no seu discurso inspirado: "O Deus da glória apareceu a nosso pai Abraão, estando na Mesopotâmia, antes de habitar em Harã, e disse-lhe: Sai da tua terra e da tua parentela, e dirige-te à terra que eu te mostrar" (At 7:2-3).

Partindo de 📍 Ur dos Caldeus com seu pai Terá, sua esposa Sarai e seu sobrinho Ló, a caravana subiu o arco do Crescente Fértil acompanhando o curso do Eufrates por quase mil quilômetros até estabelecer-se em 📍 Harã, importante entroncamento comercial no norte da Mesopotâmia (Padã-Arã).

Ali, após a morte de Terá, a Palavra do Senhor ecoou com a promessa fundacional de toda a Escritura (Gn 12:1-3): Deus faria de Abrão uma grande nação, engrandeceria o seu nome e estabeleceria que "em ti serão benditas todas as famílias da terra". Aos setenta e cinco anos, "pela fé, Abraão, sendo chamado, obedeceu, saindo para um lugar que havia de receber por herança; e saiu, sem saber para onde ia" (Hb 11:8), deixando 📍 Harã e cruzando o Eufrates rumo à terra de Canaã.`,
        theological_synthesis:
          'O chamado de Abrão em Ur e Harã é o antídoto divino para Babel: enquanto em Babel a humanidade buscou construir um nome para si pela soberba e terminou dispersa sob maldição, em Gênesis 12 Deus promete engrandecer o nome de Abraão pela graça para abençoar todas as famílias da terra por meio do seu Descendente, Jesus Cristo (Gálatas 3:8, 16).',
        practical_application:
          'A caminhada da fé começa quando ouvimos a voz do Deus da glória e estamos dispostos a deixar as seguranças ilusórias da nossa "Ur" e as paradas intermediárias de "Harã", confiando inteiramente na fidelidade da promessa divina mesmo quando ainda não vemos o mapa completo.',
        atlas_points: [
          {
            name: 'Ur dos Caldeus',
            ancient_name: 'Tell el-Muqayyar (Baixa Mesopotâmia)',
            lat: 30.962,
            lng: 46.103,
            era: 'Patriarcas',
            description:
              'Antiga metrópole suméria próxima ao Golfo Pérsico e ao rio Eufrates, de onde Deus chamou originalmente Abrão para sair rumo à Terra da Promessa.',
            key_verses: ['Gn 11:31', 'Gn 15:7', 'At 7:2'],
          },
          {
            name: 'Harã',
            ancient_name: 'Harran (Alta Mesopotâmia / Padã-Arã)',
            lat: 36.865,
            lng: 39.031,
            era: 'Patriarcas',
            description:
              'Centro comercial estratégico no norte da Mesopotâmia onde Terá faleceu e de onde Abrão partiu aos 75 anos em obediência à promessa de Gênesis 12:1-3.',
            key_verses: ['Gn 11:31', 'Gn 12:4', 'Gn 12:5'],
          },
        ],
      },
      {
        module_order: 2,
        title: 'A Entrada em Canaã e os Primeiros Altares (Siquém, Betel, Ai)',
        subtitle: 'Tendas de peregrino e altares de adoração no coração da Terra Prometida',
        biblical_references: ['Gênesis 12:6-9', 'Gênesis 13:1-18', 'Hebreus 11:9-10'],
        exegetical_content: `Adentrando a terra de Canaã pelo norte, a primeira parada de Abrão foi no vale central entre os montes Ebal e Gerizim, no lugar de 📍 Siquém, até ao carvalho de Moré (Gn 12:6). Embora "estavam, então, os cananeus na terra", o Senhor apareceu a Abrão e confirmou: "À tua semente darei esta terra". Em resposta imediata à teofania, Abrão edificou em 📍 Siquém o seu primeiro altar ao Senhor, consagrando simbolicamente o coração da terra ao Deus vivo.

Prosseguindo pela espinha dorsal montanhosa rumo ao sul, Abrão armou a sua tenda na região elevada entre 📍 Betel (ao ocidente) e 📍 Ai (ao oriente). Ali edificou um segundo altar e "invocou o nome do Senhor" (Gn 12:8). Duas marcas passaram a definir a presença do patriarca em Canaã: a tenda (símbolo da sua condição de peregrino e forasteiro que aguardava a cidade com fundamentos eternos) e o altar (testemunho público de adoração e comunhão com o Senhor).

Após o período de prova na descida ao Egito por causa da fome, Abrão subiu novamente do Neguebe "até 📍 Betel, até ao lugar onde, ao princípio, estivera a sua tenda, entre 📍 Betel e 📍 Ai, até ao lugar do altar que dantes ali tinha feito; e Abrão invocou ali o nome do Senhor" (Gn 13:3-4). Foi naquelas colinas de Betel que Abrão, com nobreza pacífica e desprendimento pela fé, cedeu a escolha a Ló e recebeu de Deus a renovação solene da promessa para o norte, sul, oriente e ocidente.`,
        theological_synthesis:
          'A geografia dos primeiros altares de Abrão em Siquém e Betel ensina que a posse da promessa começa pela adoração. E quando o crente se desvia temporariamente para o "Egito" em momentos de temor, o caminho da restauração espiritual passa por retornar a Betel — ao lugar do primeiro altar e da invocação do nome do Senhor.',
        practical_application:
          'Como estamos marcando a nossa passagem por este mundo: com monumentos ao nosso próprio ego ou com tendas de desapego e altares de adoração ao Senhor? Quem tem os olhos na promessa eterna de Deus, como Abrão em Betel, não precisa disputar com avareza os melhores valzes passageiros deste mundo.',
        atlas_points: [
          {
            name: 'Siquém',
            ancient_name: 'Tell Balata (Entre os Montes Ebal e Gerizim)',
            lat: 32.214,
            lng: 35.282,
            era: 'Patriarcas',
            description:
              'Primeira estação de Abrão dentro da terra de Canaã, onde o Senhor lhe apareceu junto ao carvalho de Moré e onde foi erguido o primeiro altar.',
            key_verses: ['Gn 12:6', 'Gn 12:7'],
          },
          {
            name: 'Betel',
            ancient_name: 'Luz / Beitin (Montanhas de Efraim/Benjamim)',
            lat: 31.931,
            lng: 35.221,
            era: 'Patriarcas',
            description:
              'Local elevado ao norte de Jerusalém onde Abrão armou sua tenda, edificou um altar para invocar o nome do Senhor e para onde retornou após sair do Egito.',
            key_verses: ['Gn 12:8', 'Gn 13:3', 'Gn 28:19'],
          },
          {
            name: 'Ai',
            ancient_name: 'Khirbet el-Maqatir / Et-Tell (A Leste de Betel)',
            lat: 31.918,
            lng: 35.261,
            era: 'Patriarcas',
            description:
              'Antiga cidade cananeia situada a oriente de Betel, servindo de marco geográfico oriental para o acampamento e o altar de Abrão.',
            key_verses: ['Gn 12:8', 'Gn 13:3'],
          },
        ],
      },
      {
        module_order: 3,
        title: 'A Aliança Confirmada: Hebrom e Berseba (Hebrom / Carvalhal de Manre, Berseba)',
        subtitle: 'As estrelas do céu, a justiça pela fé, a intercessão sob os carvalhos e o Deus Eterno em Berseba',
        biblical_references: ['Gênesis 13:18', 'Gênesis 15:1-21', 'Gênesis 18:1-33', 'Gênesis 21:22-34'],
        exegetical_content: `Após a separação de Ló, Abrão moveu as suas tendas e veio habitar junto ao 📍 Hebrom / Carvalhal de Manre, nas montanhas meridionais de Judá, onde edificou mais um altar ao Senhor (Gn 13:18). Foi durante os longos anos em 📍 Hebrom que se desenrolaram os capítulos mais profundos da Aliança: em Gênesis 15, o Senhor levou Abrão para fora da tenda sob o céu estrelado e prometeu que assim seria a sua descendência; e declara a Escritura: "Ele creu no Senhor, e foi-lhe imputado isto por justiça" (Gn 15:6). Naquela mesma noite, o próprio Deus passou sob a forma de tocha de fogo entre as metades dos animais sacrificados, assumindo unilateralmente o juramento do pacto.

Em Gênesis 17 e 18, ainda no 📍 Carvalhal de Manre em 📍 Hebrom, Deus mudou o nome de Abrão para Abraão ("pai de uma multidão de nações"), instituiu o sinal da aliança e visitou a sua tenda para anunciar o nascimento de Isaque no tempo determinado ("Haveria coisa alguma difícil ao Senhor?" — Gn 18:14), enquanto Abraão permanecia em pé diante do Senhor em intercessão compassiva.

Posteriormente, deslocando-se para a fronteira sul do Neguebe, em 📍 Berseba ("Poço do Juramento" ou "Poço dos Sete"), Abraão celebrou aliança de paz junto ao poço que cavara, plantou ali uma tamargueira e "invocou ali o nome do Senhor, Deus Eterno (El Olam)" (Gn 21:33), habitando como peregrino abençoado pelo Altíssimo.`,
        theological_synthesis:
          'Hebrom é o berço de Gênesis 15:6 — o texto áureo citado por Paulo em Romanos 4 e Gálatas 3 para demonstrar que a salvação sempre foi pela graça mediante a fé, muito antes da promulgação da Lei. E em Berseba, a revelação de Deus como El Olam (Deus Eterno) assegura que Aquele que promete transcende as gerações e cumpre infalivelmente a Sua palavra.',
        practical_application:
          'Quando o cumprimento da promessa parecer demorar, o Senhor nos chama a sair da tenda estreita das nossas dúvidas e olhar para o céu estrelado de Hebrom. Aquele que é El Olam (o Deus Eterno de Berseba) nunca chega atrasado nos Seus propósitos.',
        atlas_points: [
          {
            name: 'Hebrom / Carvalhal de Manre',
            ancient_name: 'Quiriate-Arba / Mamre (Montanhas de Judá)',
            lat: 31.533,
            lng: 35.105,
            era: 'Patriarcas',
            description:
              'Residência principal de Abraão em Canaã (a 930m de altitude), palco da aliança de Gênesis 15, da visita celestial em Gênesis 18 e do sepultamento dos patriarcas na caverna de Macpela.',
            key_verses: ['Gn 13:18', 'Gn 15:6', 'Gn 18:1'],
          },
          {
            name: 'Berseba',
            ancient_name: 'Tel Be’er Sheva (Norte do Neguebe)',
            lat: 31.245,
            lng: 34.841,
            era: 'Patriarcas',
            description:
              'Oásis e poço do juramento no Neguebe onde Abraão plantou uma tamargueira e invocou o nome do Senhor, o Deus Eterno (El Olam).',
            key_verses: ['Gn 21:31', 'Gn 21:33', 'Gn 22:19'],
          },
        ],
      },
      {
        module_order: 4,
        title: 'A Provação Suprema no Monte Moriá (Terra de Moriá / Monte Moriá)',
        subtitle: 'O Senhor Proverá (Yahweh Jireh): o cordeiro substituto e a profecia viva do Calvário',
        biblical_references: ['Gênesis 22:1-19', '2 Crônicas 3:1', 'Romanos 8:32', 'Hebreus 11:17-19'],
        exegetical_content: `O ápice da caminhada de fé de Abraão ocorre em Gênesis 22, quando Deus o pôs à prova: "Toma agora o teu filho, o teu único, Isaque, a quem amas, e vai-te à 📍 Terra de Moriá, e oferece-o ali em holocausto sobre uma das montanhas, que eu te direi" (Gn 22:2). Partindo de Berseba de madrugada, Abraão caminhou três dias até avistar de longe o 📍 Monte Moriá — a mesma elevação onde séculos mais tarde Salomão edificaria o Templo em Jerusalém (2 Cr 3:1) e em cuja cordilheira o próprio Filho de Deus seria crucificado.

Deixando os servos na base do monte, Abraão afirmou com convicção profética: "Eu e o moço iremos até lá e, havendo adorado, tornaremos a vós" (Gn 22:5) — pois, como explica Hebreus 11:19, "considerou que Deus era poderoso para até dentre os mortos o ressuscitar". Enquanto subiam juntos o 📍 Monte Moriá, Isaque levava a lenha sobre os ombros e perguntou onde estava o cordeiro para o holocausto, ao que Abraão respondeu com a frase que atravessou os milênios: "Deus proverá para si o cordeiro para o holocausto, meu filho" (Gn 22:8).

No instante supremo da obediência sobre o altar, o Anjo do Senhor bradou do céu detendo a mão de Abraão e apontou para um carneiro preso pelos chifres no mato, que foi oferecido "em lugar de seu filho" (Gn 22:13). Abraão chamou àquele lugar "O Senhor Proverá" (Yahweh Jireh), e ali ouviu a confirmação sob juramento divino de que na sua Semente seriam benditas todas as nações da terra.`,
        theological_synthesis:
          'O Monte Moriá é um dos pontos mais luminosos da revelação tipológica: o pai amoroso, o filho único e amado subindo o monte com a lenha às costas ao terceiro dia e o sacrifício substitutivo ("em lugar de seu filho") apontam diretamente para o amor insondável do Pai celestial que "nem mesmo a seu próprio Filho poupou, antes, o entregou por todos nós" (Romanos 8:32).',
        practical_application:
          'No altar de Moriá aprendemos que Deus nunca nos pede a entrega de algo para nos empobrecer, mas para que nossas mãos não transformem a dádiva num ídolo acima do Doador. No monte da obediência e da entrega total é onde contemplamos a provisão de Yahweh Jireh.',
        atlas_points: [
          {
            name: 'Terra de Moriá / Monte Moriá',
            ancient_name: 'Har HaMoriyah (Monte do Templo / Jerusalém)',
            lat: 31.778,
            lng: 35.235,
            era: 'Patriarcas',
            description:
              'Montanha sagrada para onde Abraão subiu com Isaque após três dias de caminhada desde Berseba, local onde Deus proveu o sacrifício substituto (Yahweh Jireh) e onde mais tarde foi erguido o Templo em Jerusalém.',
            key_verses: ['Gn 22:2', 'Gn 22:14', '2Cr 3:1'],
          },
        ],
      },
    ],
  },
];

export function initAndSeedThematicStudies(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS thematic_studies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      category TEXT NOT NULL,
      era TEXT NOT NULL,
      description TEXT NOT NULL,
      cover_badge TEXT,
      estimated_time TEXT,
      key_books TEXT,
      is_featured INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS thematic_modules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      study_id INTEGER NOT NULL,
      module_order INTEGER NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT,
      biblical_references TEXT NOT NULL,
      exegetical_content TEXT NOT NULL,
      theological_synthesis TEXT,
      practical_application TEXT,
      atlas_points TEXT NOT NULL,
      deep_content TEXT,
      glossary_json TEXT,
      day_label TEXT,
      estimated_days TEXT,
      FOREIGN KEY (study_id) REFERENCES thematic_studies(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_study_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_identifier TEXT NOT NULL DEFAULT 'guest',
      module_id INTEGER NOT NULL,
      notes TEXT DEFAULT '',
      completed INTEGER DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_identifier, module_id)
    );
  `);

  // Migração segura de colunas opcionais em thematic_modules caso já exista a tabela antiga
  const existingCols = (
    db.prepare('PRAGMA table_info(thematic_modules)').all() as Array<{ name: string }>
  ).map((c) => c.name);

  if (!existingCols.includes('deep_content')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN deep_content TEXT');
  }
  if (!existingCols.includes('glossary_json')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN glossary_json TEXT');
  }
  if (!existingCols.includes('day_label')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN day_label TEXT');
  }
  if (!existingCols.includes('estimated_days')) {
    db.exec('ALTER TABLE thematic_modules ADD COLUMN estimated_days TEXT');
  }

  // Migração segura de user_study_notes caso exista sem user_identifier
  const noteCols = (
    db.prepare('PRAGMA table_info(user_study_notes)').all() as Array<{ name: string }>
  ).map((c) => c.name);
  if (!noteCols.includes('user_identifier')) {
    db.exec("ALTER TABLE user_study_notes ADD COLUMN user_identifier TEXT NOT NULL DEFAULT 'guest'");
  }
  db.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_user_study_notes_user_module
      ON user_study_notes(user_identifier, module_id);
  `);

  const findStudyBySlug = db.prepare('SELECT id FROM thematic_studies WHERE slug = ?');
  const insertStudy = db.prepare(`
    INSERT INTO thematic_studies (
      slug, title, subtitle, category, era, description, cover_badge, estimated_time, key_books, is_featured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateStudy = db.prepare(`
    UPDATE thematic_studies
    SET title = ?, subtitle = ?, category = ?, era = ?, description = ?, cover_badge = ?, estimated_time = ?, key_books = ?, is_featured = ?
    WHERE id = ?
  `);

  const findModuleByStudyAndOrder = db.prepare(
    'SELECT id FROM thematic_modules WHERE study_id = ? AND module_order = ?'
  );
  const insertModule = db.prepare(`
    INSERT INTO thematic_modules (
      study_id, module_order, title, subtitle, biblical_references,
      exegetical_content, theological_synthesis, practical_application, atlas_points
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateBaseModule = db.prepare(`
    UPDATE thematic_modules
    SET title = ?, subtitle = ?, biblical_references = ?,
        exegetical_content = ?, theological_synthesis = ?, practical_application = ?, atlas_points = ?
    WHERE id = ?
  `);

  const checkLocation = db.prepare(
    'SELECT id FROM biblical_locations WHERE LOWER(name) = LOWER(?)'
  );
  const insertLocation = db.prepare(`
    INSERT INTO biblical_locations (name, ancient_name, latitude, longitude, era, description, key_verses)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const seedTx = db.transaction(() => {
    for (const study of THEMATIC_STUDIES_SEED) {
      const existing = findStudyBySlug.get(study.slug) as { id: number } | undefined;
      let studyId: number;

      if (!existing) {
        const info = insertStudy.run(
          study.slug,
          study.title,
          study.subtitle,
          study.category,
          study.era,
          study.description,
          study.cover_badge,
          study.estimated_time,
          JSON.stringify(study.key_books),
          study.is_featured
        );
        studyId = Number(info.lastInsertRowid);
      } else {
        studyId = existing.id;
        // Se o estudo já foi expandido para o padrão aprofundado EBD (deep_content preenchido),
        // não sobrescrever metadados nem módulos na inicialização do servidor.
        const hasDeepModules = db
          .prepare(
            "SELECT COUNT(*) as cnt FROM thematic_modules WHERE study_id = ? AND deep_content IS NOT NULL AND TRIM(deep_content) != ''"
          )
          .get(studyId) as { cnt: number };
        if (hasDeepModules.cnt > 0) {
          continue;
        }
        updateStudy.run(
          study.title,
          study.subtitle,
          study.category,
          study.era,
          study.description,
          study.cover_badge,
          study.estimated_time,
          JSON.stringify(study.key_books),
          study.is_featured,
          studyId
        );
      }

      // Atualizar ou inserir módulos preservando IDs (para não invalidar user_study_notes nem apagar deep_content/glossary_json)
      for (const mod of study.modules) {
        const existingMod = findModuleByStudyAndOrder.get(studyId, mod.module_order) as
          | { id: number }
          | undefined;

        if (!existingMod) {
          insertModule.run(
            studyId,
            mod.module_order,
            mod.title,
            mod.subtitle,
            JSON.stringify(mod.biblical_references),
            mod.exegetical_content,
            mod.theological_synthesis,
            mod.practical_application,
            JSON.stringify(mod.atlas_points)
          );
        } else {
          updateBaseModule.run(
            mod.title,
            mod.subtitle,
            JSON.stringify(mod.biblical_references),
            mod.exegetical_content,
            mod.theological_synthesis,
            mod.practical_application,
            JSON.stringify(mod.atlas_points),
            existingMod.id
          );
        }

        // Sincronizar pontos geográficos na tabela `biblical_locations` para o AtlasModal
        for (const pt of mod.atlas_points) {
          try {
            const existsLoc = checkLocation.get(pt.name);
            if (!existsLoc) {
              insertLocation.run(
                pt.name,
                pt.ancient_name || null,
                pt.lat,
                pt.lng,
                pt.era || study.era,
                pt.description,
                JSON.stringify(pt.key_verses || [])
              );
            }
          } catch {}
        }
      }
    }
  });

  seedTx();
}
