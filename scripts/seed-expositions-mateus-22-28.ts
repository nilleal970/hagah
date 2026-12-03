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

const mateusData: ExpositionSeed[] = [
  {
    book: 'Mateus',
    chapter: 22,
    section_order: 1,
    section_title: 'O Banquete das Bodas e as Armadilhas Dialéticas: O Tributo a César, a Ressurreição e o Maior Mandamento',
    verse_range: '1-46',
    biblical_text: 'Parábola das bodas régias onde convidados ilustres rejeitam com desdém o chamado e assassinam os emissários, provocando a cólera do rei que destrói os homicidas e convoca indiscriminadamente todos nas encruzilhadas, bons e maus, expulsando o homem sem veste nupcial; armadilha capciosa de fariseus e herodianos sobre a licitude do tributo a César, refutada com a exibição do denário e a máxima definitiva de dar a César o que é de César e a Deus o que é de Deus; refutação aos saduceus sobre a ressurreição mediante o caso hipotético dos sete irmãos e uma esposa, afirmando o poder de Deus e a Escritura onde Ele é Deus de vivos como Abraão, Isaque e Jacó; questionamento de um intérprete da Lei sobre o mandamento supremo, sintetizado no amor integral a Deus e no amor ao próximo como a si mesmo, sustentando toda a Lei e os Profetas; e interpelação final aos fariseus sobre a ascendência do Messias no Salmo 110, silenciando completamente os opositores.',
    exposition: 'Mateus 22 articula a soberania incondicional da graça e a exigência de dignidade ética no acesso ao Reino. As tentativas de enredamento político e teológico são desarmadas com maestria ontológica, culminando na unificação indissolúvel do amor a Deus e do amor ao próximo como o ápice hermenêutico de toda a revelação bíblica.',
    life_application: 'Responda com gratidão ao convite da graça cultivando uma vida digna e coerente. Pratique a cidadania justa e responsável sem jamais comprometer a sua devoção e lealdade suprema a Deus, unindo fé sincera ao amor ativo pelo próximo.'
  },
  {
    book: 'Mateus',
    chapter: 23,
    section_order: 1,
    section_title: 'Os Sete Ais contra os Hipócritas e o Lamento sobre Jerusalém: A Denúncia da Religiosidade Opressora',
    verse_range: '1-39',
    biblical_text: 'Discurso público e aos discípulos expondo a conduta dos escribas e fariseus que ocupam a cátedra de Moisés mas não praticam o que ensinam, atando fardos pesados nos ombros alheios e buscando honrarias e títulos pretensiosos; proclamação de que o maior entre os seguidores deve ser servo e quem a si mesmo se exaltar será humilhado; sequência contundente dos sete ais condenando o fechamento do Reino aos homens, o proselitismo corruptor, os juramentos casuísticos evasivos, a minúcia com o dízimo de ervas miúdas em detrimento da justiça, misericórdia e fé, a limpeza exterior de copos com interior de rapina, a semelhança com sepulcros caiados e a construção cínica de túmulos para profetas que seus antepassados martirizaram; e encerramento com o comovente lamento sobre Jerusalém que apedreja os mensageiros divinos, declarando a desolação da sua casa até que acolham com fé Aquele que vem em nome do Senhor.',
    exposition: 'O capítulo 23 constitui o libelo profético definitivo contra a instrumentalização da religião como mecanismo de controle e ostentação. A denúncia dos sepulcros caiados expõe o abismo entre a estética litúrgica e a podridão moral, enquanto as lágrimas sobre a cidade revelam a dor do amor paternal rejeitado perante a iminência do juízo histórico.',
    life_application: 'Fuja de toda hipocrisia, aparências vazias ou pretensão de superioridade espiritual. Priorize sempre os valores centrais da justiça, da compaixão e da lealdade nas suas atitudes cotidianas, mantendo o coração sensível à voz da verdade.'
  },
  {
    book: 'Mateus',
    chapter: 24,
    section_order: 1,
    section_title: 'O Sermão Escatológico e os Sinais dos Tempos: A Ruína do Templo e a Vigilância no Advento do Filho do Homem',
    verse_range: '1-51',
    biblical_text: 'Saída do templo com o prenúncio cabal de que nenhuma pedra ficaria sobre pedra; no monte das Oliveiras os discípulos indagam sobre o tempo do cumprimento e os sinais do fim da era; advertência solene contra falsos messias, rumores de guerras, fomes, terremotos e perseguições como o início das dores de parto; prenúncio da apostasia, traições e esfriamento do amor pela multiplicação da iniquidade, assegurando a salvação ao que perseverar até ao fim e a proclamação universal do Evangelho do Reino; advertência sobre o abominável da desolação profetizado por Daniel e a urgência da fuga para os montes; descrição da vinda pública e reluzente do Filho do Homem sobre as nuvens com poder e glória celestial após a grande tribulação cósmica, recolhendo os eleitos com grande trombeta; lição da figueira cujos ramos tenros indicam o verão; garantia da imutabilidade das Suas palavras perante a transitoriedade do céu e da terra; desconhecimento humano do dia e da hora comparado aos dias de Noé; e apelo à vigilância ininterrupta através das figuras do pai de família contra o ladrão e do servo fiel que cumpre o seu encargo distribuindo o sustento a tempo.',
    exposition: 'Mateus 24 conecta o juízo histórico sobre as estruturas corruptas do templo à consumação escatológica final do cosmos. A ênfase primordial não visa especulações cronológicas desmedidas, mas a perseverança ética inabalável e a prontidão vigilante de uma comunidade que não permite que o descalabro do mundo apague o fervor do amor fraternal.',
    life_application: 'Não permita que as crises, instabilidades e o esfriamento moral ao redor façam você desanimar ou endurecer o coração. Mantenha-se vigilante, perseverante e fiel aos seus deveres diários com integridade e amor.'
  },
  {
    book: 'Mateus',
    chapter: 25,
    section_order: 1,
    section_title: 'As Dez Virgens, os Talentos e o Juízo das Nações: A Prudência Pessoal, a Mordomia Fiel e a Solidariedade com os Pequeninos',
    verse_range: '1-46',
    biblical_text: 'Parábola das dez virgens que saem ao encontro do esposo, contrastando as cinco prudentes que levam azeite de reserva em vasilhas com as cinco insensatas desprovidas de óleo; o sono geral pelo atraso do noivo, o brado da meia-noite e a recusa justificada da partilha de óleo, culminando no fechamento definitivo da porta para as despreparadas com a exortação a vigiar; parábola dos talentos distribuídos a três servos segundo a capacidade individual (cinco, dois e um); aprovação festiva dos dois primeiros que multiplicaram diligentemente os recursos recebidos, e a condenação severa do servo preguiçoso que enterrou o talento alegando temor infundado e severidade do senhor, sendo despojado e banido para as trevas exteriores; e a grandiosa visão do Juízo Final onde o Filho do Homem separa as nações como o pastor aparta as ovelhas dos bodes, acolhendo na bênção eterna os que alimentaram o faminto, deram água ao sedento, hospedaram o forasteiro, vestiram o nu e visitaram o enfermo e o prisioneiro, sentenciando: \'Sempre que o fizestes a um destes meus pequeninos irmãos, a mim o fizestes\', e destinando à punição eterna os que foram indiferentes ao sofrimento humano.',
    exposition: 'O capítulo 25 apresenta o tríptico magno da responsabilidade cristã perante o advento do Rei. A prontidão interior intransferível (as virgens), a produtividade diligente dos dons recebidos (os talentos) e o critério ético supremo da solidariedade concreta para com os marginalizados (as ovelhas e os bodes) estabelecem que o teste definitivo da fé autêntica é o amor prático prestado a Cristo na pessoa dos mais vulneráveis.',
    life_application: 'Administre com diligência e sabedoria os dons, talentos e oportunidades que lhe foram confiados, sem se deixar paralisar pelo medo ou acomodação. Veja na pessoa do necessitado uma oportunidade sagrada de exercer solidariedade e amor verdadeiro.'
  },
  {
    book: 'Mateus',
    chapter: 26,
    section_order: 1,
    section_title: 'A Conspiração, a Última Ceia e a Agonia no Getsêmani: O Cálice Aceito, a Prisão e o Julgamento no Sinédrio',
    verse_range: '1-75',
    biblical_text: 'Conspiração das autoridades sacerdotais para prender Jesus com astúcia na casa de Caifás; unção profética de alto valor com perfume derramado sobre Sua cabeça por uma mulher em Betânia na casa de Simão, o leproso, acolhida como antecipação da Sua sepultura perante a indignação utilitarista dos discípulos; acordo de traição de Judas Iscariotes com os chefes dos sacerdotes por trinta moedas de prata; celebração da Páscoa onde o Mestre expõe o traidor e institui a Ceia, repartindo o pão como o Seu corpo e o cálice como o sangue da nova aliança derramado para remissão de pecados; prenúncio do tropeço de todos e da jactância de Pedro, advertido de que o negará três vezes antes do cantar do galo; recolhimento aflitivo no Getsêmani com Pedro, Tiago e João em angústia mortal, orando prostrado em submissão filial: \'Meu Pai, se é possível, passe de mim este cálice; todavia, não seja como eu quero, mas como tu queres\'; confronto com os discípulos adormecidos; chegada de Judas com grande multidão armada identificando o Senhor com um beijo; repreensão à espada impetuosa de Pedro declarando que quem vive pela espada pela espada perecerá; condução ao palácio de Caifás sob falsas testemunhas contraditórias; conjuração do sumo sacerdote sobre a Sua identidade messiânica e a solene afirmação de Jesus como o Filho do Homem assentado à direita do Todo-Poderoso; acusação de blasfêmia, cusparadas e ultrajes físicos; e negação sucessiva de Pedro no pátio exterior, culminando no pranto amargo ao cantar do galo ao recordar as palavras do Mestre.',
    exposition: 'Mateus 26 mergulha no mistério do sofrimento vicário e da entrega voluntária do Servo do Senhor. A dignidade serena da ceia pactual e a vitória da obediência filial na agonia do Getsêmani contrapõem-se frontalmente à vileza da traição remunerada, ao perjúrio do tribunal religioso e à fraqueza humilhante do apego humano, mostrando que Jesus avança livremente para consumar a redenção da humanidade.',
    life_application: 'Aprenda a submeter a sua própria vontade à direção e sabedoria de Deus em momentos de angústia e provação extrema. Reconheça as suas fraquezas sem soberba, buscando restaurar o seu caminho com humildade e arrependimento sincero como Pedro fez.'
  },
  {
    book: 'Mateus',
    chapter: 27,
    section_order: 1,
    section_title: 'O Tribunal de Pilatos, o Gólgota e o Sepultamento: O Sacrifício Redentor e o Véu Rasgado',
    verse_range: '1-66',
    biblical_text: 'Entrega de Jesus nas mãos do governador romano Pôncio Pilatos pela liderança sacerdotal; remorso desesperado de Judas que devolve as trinta moedas no templo, declara ter traído sangue inocente e enforca-se, sendo o dinheiro aplicado no Campo do Oleiro para cumprimento de Jeremias; interrogatório de Pilatos sobre a realeza messiânica acolhido com silêncio majestoso; costume pascal de libertar um prisioneiro onde a multidão insuflada exige a soltura do criminoso Barrabás e a crucifixão implacável de Jesus; Pilatos lava as mãos publicamente declarando-se inocente enquanto o povo assume a culpa; flagelação impiedosa, escarnecimento no pretório com manto escarlate, coroa de espinhos e cana em adoração zombeteira; condução ao Calvário com Simão de Cirene constrangido a carregar a cruz; crucificação no Gólgota repartindo Suas vestes e fixando o título: \'Este é Jesus, o Rei dos Judeus\'; insultos dos transeuntes e líderes desafiando-O a descer da cruz; trevas densas cobrindo a terra da hora sexta até à nona; o grande clamor: \'Eli, Eli, lamá sabactâni?\'; entrega voluntária do espírito após novo brado; o véu do templo rasgado de alto a baixo, a terra treme, pedras se fendem e sepulcros abrem-se; declaração atônita do centurião e dos soldados: \'Verdadeiramente este era Filho de Deus\'; presença fiel das mulheres da Galileia; recolhimento respeitoso do corpo por José de Arimateia depositando-O num sepulcro novo esculpido na rocha com grande pedra à entrada; e lacração da tumba com destacamento de guarda armada a pedido dos sacerdotes temerosos de boatos de ressurreição.',
    exposition: 'O capítulo 27 retrata o clímax da paixão redentora de Cristo. O silêncio perante os algozes, a recusa em descer da cruz para salvar-Se a Si mesmo e o sacrifício consumado manifestam o triunfo do amor de Deus sobre a tirania do pecado; o rasgar do véu de alto a baixo sela o livre acesso de toda a humanidade à presença celestial, inaugurando a reconciliação definitiva e universal.',
    life_application: 'Reconheça a magnitude do sacrifício realizado por Jesus na cruz como o maior ato de amor e redenção por você. Não lave as mãos perante injustiças ou deveres morais, mas assuma uma postura corajosa de verdade e fidelidade perante a vida.'
  },
  {
    book: 'Mateus',
    chapter: 28,
    section_order: 1,
    section_title: 'A Ressurreição Gloriosa e a Grande Comissão: O Túmulo Vazio e a Presença Perpétua até o Fim dos Tempos',
    verse_range: '1-20',
    biblical_text: 'No findar do sábado, ao despontar do primeiro dia da semana, Maria Madalena e a outra Maria vão contemplar o sepulcro; sobrevem um grande terremoto quando um anjo do Senhor desce do céu, remove a pedra da entrada e senta-se sobre ela, com aspecto luminoso de relâmpago e vestes alvas como a neve; os soldados da guarda tremem de pavor e ficam como mortos; o anjo acalma as mulheres declarando que Jesus ressuscitou como havia predito, convidando-as a ver o lugar deserto e instruindo-as a correr e anunciar aos discípulos que Ele os precede na Galileia; partida apressada com temor e grande alegria, quando o próprio Jesus ressurreto lhes sai ao encontro dizendo: \'Alegrai-vos!\'; elas prostram-se abraçando Seus pés em adoração, recebendo a ordem de mandar Seus irmãos para a Galileia onde O verão; conspiração dos sacerdotes subornando os guardas com muito dinheiro para espalharem a mentira de que os discípulos furtaram o corpo durante a noite enquanto dormiam, rumor propagado amplamente entre os judeus; os onze discípulos dirigem-se ao monte designado na Galileia e, ao contemplá-l\'O, prostram-se em adoração embora alguns ainda duvidassem; e Jesus aproxima-Se proclamando solenemente a Grande Comissão: \'Toda a autoridade me foi concedida no céu e na terra. Ide, portanto, fazei discípulos de todas as nações, batizando-os em nome do Pai, e do Filho, e do Espírito Santo; ensinando-os a guardar todas as coisas que vos tenho ordenado. E eis que estou convosco todos os dias, até à consumação dos séculos. Amém!\'.',
    exposition: 'Mateus 28 sela o triunfo cósmico do Messias sobre a morte e coroa a revelação neotestamentária do Evangelho. A mentira forjada pelo poder clerical sucumbe perante a realidade viva do Senhor ressurreto; a investidura de toda a autoridade nos céus e na terra confere mandato universal e irrestrito à Igreja, unindo o batismo trinitário e a pedagogia da obediência à promessa indelével da Sua presença viva e operante ao lado dos Seus seguidores até o encerramento da história humana.',
    life_application: 'Viva na alegria radiante e na esperança invencível fundamentadas na ressurreição de Cristo. Assuma a sua missão no mundo compartilhando a verdade com atitudes e palavras, com a certeza fortalecedora de que a presença consoladora do Senhor acompanha os seus passos em todos os momentos de sua jornada.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Mateus 22-28...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'mateus' OR 
      book = 'Mateus'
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

  runTransaction(mateusData);
  console.log(`Concluído com sucesso! ${mateusData.length} seções inseridas.`);
}

seed();
