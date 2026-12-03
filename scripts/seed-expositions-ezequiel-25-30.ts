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

const ezequiel25_30Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 25,
    section_order: 1,
    section_title: 'Os Oráculos contra os Vizinhos Zombadores: A Queda de Amom, Moabe, Edom e a Filístia',
    verse_range: '1-17',
    biblical_text: 'A palavra do Senhor vem contra as nações circunvizinhas de Judá: contra os amonitas, por terem batido palmas, sapateado e zombado com desdém interior quando o santuário de Jerusalém foi profanado e o povo exilado; o Senhor os entregará como possessão aos povos do oriente, transformando Rabá em curral de camelos para que saibam que Ele é o Senhor; contra Moabe e Seir, por terem dito com desprezo que a casa de Judá é igual a qualquer povo pagão, abrindo as encostas de suas cidades mais nobres à invasão oriental; contra Edom, por ter exercido vingança rancorosa e cruel contra Judá acumulando culpa moral, desolando seus territórios desde Temã até Dedã pelas mãos de Israel; e contra os filisteus, que agiram por vingança com profundo desdém para destruir com inimizade secular perpétua, sobre os quais Deus executará grandes castigos com furor retribuidor para que reconheçam Sua soberania suprema.',
    exposition: 'Ezequiel 25 inaugura a seção internacional do livro desmascarando a cumplicidade sádica dos povos vizinhos diante da tragédia de Judá. O cinismo dos amonitas e moabitas que celebraram a profanação do templo é julgado sob a ética da aliança abraâmica: a zombaria contra os caídos atrai o juízo pedagógico divino sobre os próprios zombadores, nivelando todas as fronteiras tribais perante o Justo Juiz.',
    life_application: 'Jamais se alegre com o tropeço, a desgraça ou o sofrimento alheio, nem alimente rancores ou desejos de vingança. Pratique a generosidade e a compaixão em momentos de crise alheia, sabendo que a soberba diante da dor do próximo traz peso à própria consciência.'
  },
  {
    book: 'Ezequiel',
    chapter: 26,
    section_order: 1,
    section_title: 'A Sentença contra a Empáfia de Tiro e a Rocha Despida: O Enxame das Nações e o Pranto dos Príncipes do Mar',
    verse_range: '1-21',
    biblical_text: 'No décimo primeiro ano, no primeiro dia do mês, a palavra do Senhor vem contra a metrópole portuária de Tiro, que zombou de Jerusalém dizendo: \'Ah! Quebrou-se a porta dos povos; abriu-se para mim; eu me encherei agora que ela jaz em ruínas\'; o Senhor Deus declara ser contra Tiro e afirma que suscitará contra ela muitas nações como o mar faz levantar as suas ondas; demolirão as muralhas e torres de Tiro e o Senhor varrerá dela o próprio pó, tornando-a uma rocha nua e deserta onde pescadores estenderão suas redes no meio do mar; os povoados costeiros de terra firme serão mortos pela espada; Nabucodonosor avançará com cavalos, carros, cavaleiros e numerosa multidão erguendo trincheiras, quebrando muros com aríetes e pisando praças com poeira densa; as riquezas e mercadorias serão saqueadas e suas pedras nobres e madeiras jogadas nas profundezas das águas; o Senhor fará cessar o som de suas canções e o tanger de suas harpas; os príncipes do mar descerão de seus tronos, despirão seus mantos de gala e cobrir-se-ão de terror, entoando lamentação fúnebre pelo desaparecimento da célebre cidade das águas que desce à cova do esquecimento perpétuo.',
    exposition: 'O capítulo 26 analisa o triunfalismo comercial de Tiro, que enxergou na derrocada de Jerusalém a oportunidade oportunista de monopólio das rotas mercantis do Levante. A transformação da orgulhosa fortaleza insular em secadouro estéril de redes pesqueiras ilustra a precariedade de qualquer superpotência econômica fundada na ganância amoral e na exploração do colapso dos povos irmãos.',
    life_application: 'Não construa seu sucesso financeiro ou profissional sobre o prejuízo, a ruína ou a fragilidade de terceiros. Trabalhe com honestidade e solidariedade, lembrando que a estabilidade duradoura brota da retidão moral e não do oportunismo econômico.'
  },
  {
    book: 'Ezequiel',
    chapter: 27,
    section_order: 1,
    section_title: 'A Elegia do Navio Mercante de Tiro e o Naufrágio no Coração dos Mares: A Riqueza Global e o Vento Oriental',
    verse_range: '1-36',
    biblical_text: 'Ezequiel recebe a ordem de entoar um lamento poético sobre Tiro, assentada às entradas do mar, mercadora dos povos em muitas terras costeiras; a cidade dizia presunçosamente: \'Eu sou de perfeita formosura\'; seus construtores fizeram suas pranchas de ciprestes de Senir, seu mastro de cedro do Líbano, seus remos de carvalhos de Basã e seus bancos de marfim das ilhas de Quitim; suas velas eram de linho fino bordado do Egito e seu toldo de estofo azul e púrpura das ilhas de Elisá; pilotos de Sídon e Arvade conduziam o navio e anciãos de Gebal calafetavam suas frestas; guerreiros da Pérsia, Lude e Pute penduravam nela seus escudos e capacetes dando-lhe resplendor; o profeta enumera a impressionante rede de intercâmbio global: Társis trazia prata, ferro, estanho e chumbo; Javã e Tubal forneciam escravos e vasos de bronze; Arã negociava esmeraldas, corais e ágatas; Judá fornecia trigo de Minite, figos secos, mel, azeite e bálsamo; Damasco vinho de Helbom e lã alva; Dedã mantas de montaria; Arábia e Quedar cordeiros e bodes; Sabá especiarias finas e ouro; contudo, a nave imensa ruma para águas profundas: \'Os teus remadores conduziram-te a muitas águas; o vento oriental despedaçou-te no coração dos mares\'; toda a riqueza, marinheiros, artífices e soldados afundam nas profundezas oceânicas; os portos vizinhos tremem com os gritos de socorro dos pilotos e mercadores da terra assobiam de pavor diante do seu desaparecimento irreversível.',
    exposition: 'Ezequiel 27 constrói uma das obras-primas da poesia épico-econômica da Antiguidade. A personificação de Tiro como uma nau capitânia de perfeição estética e interconexão comercial cosmopolita reflete a exuberância da globalização fenícia; sua implosão inevitável pelo \'vento oriental\' providencial atesta a impotência absoluta do luxo material e do comércio desenfreado quando confrontados pela soberania ética do Senhor do cosmos.',
    life_application: 'Reconheça que conexões influentes, recursos materiais abundantes e capacitação técnica não garantem imunidade contra crises éticas e existenciais. Mantenha a sobriedade diante do consumo e da prosperidade passageira, ancorando sua vida naquilo que verdadeiramente tem valor eterno.'
  },
  {
    book: 'Ezequiel',
    chapter: 28,
    section_order: 1,
    section_title: 'A Queda do Príncipe de Tiro e o Querubim no Éden: O Tráfico Corrompido, a Queda de Sidom e o Repouso de Israel',
    verse_range: '1-26',
    biblical_text: 'Palavra contra o governante de Tiro por sua arrogância blasfema: \'Porque o teu coração se elevou e disseste: Eu sou um deus, no trono de Deus me assento no coração dos mares; contudo, tu és homem e não Deus, ainda que estimes o teu coração como o coração de Deus\'; zomba de sua pretensa sabedoria maior que a de Daniel com a qual acumulou ouro e prata pelo comércio hábil, anunciando que Deus trará povos cruéis que desnudará a sua formosura e o precipitarão na cova dos mortos; em seguida, o Senhor ordena um lamento fúnebre pelo rei de Tiro: \'Tu eras o sinete da perfeição, cheio de sabedoria e perfeito em formosura; estiveste no Éden, jardim de Deus; de todas as pedras preciosas te cobrias (sárdio, topázio, diamante, berilo, jaspe, safira, carbúnculo e ouro); tu eras querubim da guarda ungido e estabelecido no monte santo de Deus, andando entre pedras afogueadas; perfeito eras nos teus caminhos desde o dia em que foste criado até que se achou iniquidade em ti; pela abundância do teu comércio encheu-se o teu interior de violência e pecaste; por isso te lancei profanado fora do monte de Deus e o teu coração elevou-se por causa da tua formosura; corrompeste a tua sabedoria por causa do teu esplendor; lancei-te por terra e fiz sair do meio de ti um fogo que te consumiu até te reduzir a cinzas diante dos que te contemplavam\'; conclui com o oráculo de juízo sobre a vizinha Sidom para purificar os espinhos que feriam a casa de Israel, prometendo recolher o povo disperso para habitar com segurança e paz na terra prometida.',
    exposition: 'Ezequiel 28 transita da análise geopolítica à teologia arquetípica da soberba. A desmistificação do governante de Tiro culmina no lamento pelo \'querubim ungido no Éden\', cuja exaltação cósmica original foi desfigurada pela corrupção ética da avareza mercantil e pela autoapoteose desmedida, servindo de paradigma universal para o destino ruinoso de qualquer inteligência que se rebela contra o Criador.',
    life_application: 'Zele para que dons, talentos, beleza ou sucessos profissionais não inflamem o seu coração de vaidade e orgulho. Reconheça com modéstia que toda sabedoria e recurso procedem de Deus, usando suas capacidades para servir ao bem com integridade e temor reverente.'
  },
  {
    book: 'Ezequiel',
    chapter: 29,
    section_order: 1,
    section_title: 'O Grande Crocodilo nos Canais do Nilo e o Pagamento de Tiro: A Queda do Egito e a Humildade dos Reinos',
    verse_range: '1-21',
    biblical_text: 'No décimo ano, no décimo mês, aos doze dias do mês, a palavra profética volta-se contra Faraó, rei do Egito; retrata o monarca nilótico como o grande crocodilo monstruoso deitado no meio dos seus rios que diz com petulância: \'O meu rio é meu, e eu o fiz para mim\'; o Senhor declara que porá anzóis nas suas queixadas, fará os peixes dos canais grudarem-se nas suas escamas e puxará a fera do leito aquático, arremessando-o ao deserto aberto para servir de alimento aos animais da terra e às aves do céu; o Egito foi um bordão de cana frágil para a casa de Israel, quebrando-se nos ombros e rasgando a carne de quem nele se apoiava; a terra do Nilo será desolada desde Migdol até Sevene e até as fronteiras da Etiópia por quarenta anos; cumprido esse tempo, Deus reunirá os egípcios dispersos, mas eles retornarão como um reino humilde e rebaixado, para nunca mais se exaltar sobre as nações nem servir de falsa confiança para Israel; anos depois, no vigésimo sétimo ano, o Senhor revela que Nabucodonosor submeteu seu exército a serviço árduo contra Tiro até que toda cabeça ficou calva e todo ombro esfolado sem obter despojo; por isso, Deus entrega o Egito a Nabucodonosor como recompensa de trabalho pelo esforço despendido sob os propósitos da providência; naquele dia brotará um renovo à casa de Israel.',
    exposition: 'Ezequiel 29 abre o ciclo de sete oráculos contra o Egito confrontando a húbris hidrológica faraônica que usurpava a autoria criadora do rio Nilo. O esvaziamento histórico do império egípcio como \'reino humilde\' encerra a tentação secular de Judá de apoiar sua sobrevivência militar na cana quebrada nilótica, concedendo a terra dos faraós como salário providencial à máquina de guerra babilônica.',
    life_application: 'Não reivindique para si o mérito exclusivo de conquistas que dependem de circunstâncias e dons concedidos por Deus. Rejeite o orgulho da autossuficiência e evite depositar sua confiança em apoios frágeis e ilusórios que se quebram nas horas de maior necessidade.'
  },
  {
    book: 'Ezequiel',
    chapter: 30,
    section_order: 1,
    section_title: 'O Dia do Senhor sobre o Nilo e os Braços Quebrados de Faraó: A Desolação das Cidades e a Espada da Babilônia',
    verse_range: '1-26',
    biblical_text: 'Ordem para clamar em lamento: \'Ai daquele dia! Pois está perto o dia, o Dia do Senhor; dia de nuvens e de juízo para as nações!\'; a espada invadirá o Egito com angústia sobre a Etiópia e os povos confederados de Pute, Lude e da Arábia; os suportes do Egito cairão e os orgulhosos das suas forças descerão da soberba; o Senhor ateará fogo no Egito e mensageiros em navios navegarão velozes para assustar a confiante Etiópia; o Senhor fará cessar a multidão opulenta do Egito pelas mãos de Nabucodonosor e dos povos mais cruéis entre as nações, que desembainharão a espada e encherão a terra de mortos; os canais fluviais secarão e a terra será vendida nas mãos de perversos; os ídolos de Mênfis serão destruídos e não haverá mais príncipe nativo na terra do Egito; desolação atingirá Patros, fogo consumirá Zoã, juízo cairá sobre Tebas (No) e os jovens de Om e Pi-Besete tombarão à espada; em Tafnes o dia escurecerá quando o jugo do Egito for quebrado; o Senhor relata que já quebrou um braço de Faraó sem que tenha sido atado com ataduras ou remédios para sarar, e promete quebrar-lhe também o segundo braço (o bom), espalhando os egípcios entre as nações e fortalecendo os braços do rei da Babilônia com a espada do Senhor em suas mãos para que todos saibam que Ele é Deus.',
    exposition: 'O capítulo 30 tece a liturgia cósmica do \'Dia do Senhor\' aplicada ao declínio irreversível da teocracia faraônica. A fratura biomecânica dos braços reais de Faraó simboliza a incapacidade militar permanente do Egito de erguer a espada no cenário internacional, demonstrando que o poder geopolítico dos impérios terrenos é medido e redistribuído unicamente pela soberana balança ética do Criador.',
    life_application: 'Compreenda que a arrogância e a força bruta não são capazes de sustentar impérios, governos ou carreiras fundamentadas na desonestidade. Confie na justiça soberana de Deus, mantendo uma conduta humilde, pacificadora e coerente com a verdade.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 25 a 30 de Ezequiel...');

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

  runTransaction(ezequiel25_30Data);
  console.log(`Concluído com sucesso! ${ezequiel25_30Data.length} seções inseridas.`);
}

seed();
