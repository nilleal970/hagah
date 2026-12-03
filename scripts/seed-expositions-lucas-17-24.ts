import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Lucas',
    chapter: 17,
    section_order: 1,
    section_title: 'O Perdão Incessante e a Gratidão que Cura: Os Dez Leprosos, o Dever do Servo e a Presença Interior do Reino',
    verse_range: '1-37',
    biblical_text: 'Admoestação severa sobre tropeços causados aos pequeninos, recomendando pedra de moinho atada ao pescoço no fundo do mar; dever inegociável do perdão restaurador até sete vezes no mesmo dia mediante arrependimento; resposta ao anseio apostólico de aumento da fé através da analogia da amoreira transplantada ao mar pela fé do tamanho de um grão de mostarda; parábola do servo que cumpre seus afazeres rurais sem reivindicar honrarias antecipadas, reconhecendo-se como cumpridor do dever; passagem pela fronteira entre Samaria e Galileia curando dez leprosos a caminho dos sacerdotes, onde apenas um estrangeiro samaritano retorna glorificando a Deus em voz alta para se prostrar em gratidão aos pés de Jesus, acolhido com o elogio de sua fé salvadora; resposta aos fariseus esclarecendo que o Reino de Deus não irrompe com ostentações exteriores visíveis, pois opera no íntimo das relações; e advertência sobre a manifestação fulgurante do Filho do Homem comparada aos dias de Noé e Ló, alertando para a lembrança da mulher de Ló e a urgência de não retroceder aos apegos materiais.',
    exposition: 'Lucas 17 articula a disciplina moral comunitária à essência da espiritualidade autêntica. A cura dos dez leprosos ressalta a assimetria entre o benefício físico recebido e a gratidão genuína que somente o marginalizado samaritano demonstra, confirmando a abertura da aliança aos excluídos; a elucidação sobre o Reino interior desmistifica cálculos apocalípticos sensacionalistas e situa a soberania divina na transformação silenciosa do coração humano.',
    life_application: 'Não permita que a convivência rotineira apague o hábito de agradecer com sinceridade pelo bem recebido de Deus e dos seus semelhantes. Perdoe com prontidão a quem falha ao seu lado e cumpra as suas obrigações diárias com modéstia, sem exigir aplausos pelo que é apenas seu dever moral.'
  },
  {
    book: 'Lucas',
    chapter: 18,
    section_order: 1,
    section_title: 'A Perseverança na Oração e o Olhar Contrito: A Viúva Insistente, o Publicano Justificado e o Cego de Jericó',
    verse_range: '1-43',
    biblical_text: 'Parábola da viúva persistente que interpela sem desfalecer um juiz iníquo destituído de temor a Deus ou respeito humano, obtendo direito por sua insistência, fundamentando a certeza de que Deus fará justiça célere aos Seus eleitos que clamam dia e noite; parábola do fariseu que ora de pé elogiando a sua própria justiça legalista e do cobrador de impostos que, à distância e sem ousar erguer os olhos, bate no peito suplicando misericórdia por ser pecador, saindo este último justificado para casa; acolhimento das crianças impedidas pelos discípulos, consagrando-as como padrão de recepção do Reino; encontro com um magistrado rico questionando sobre a vida eterna, desafiado a desapegar-se de suas posses em benefício dos pobres, retirando-se tomado de tristeza; reflexão sobre o camelo passando pelo fundo de uma agulha perante o apego das riquezas, assegurando que o impossível aos homens é viável a Deus e prometendo recompensa aos que deixarem tudo pelo Reino; terceiro anúncio minucioso da traição, flagelo e ressurreição em Jerusalém; e a cura do mendigo cego à entrada de Jericó, que clama perseverante pelo Filho de Davi superando as repreensões da turba, recobrando a visão e seguindo Jesus com louvores partilhados por todo o povo.',
    exposition: 'O capítulo 18 contrapõe a autojustificação arrogante à fragilidade dependente que confia unicamente na graça divina. A viúva vulnerável e o publicano contrito desmascaram o mérito religioso pretensioso, revelando que a oração genuína brota da consciência humilde da própria indigência; a cura em Jericó abre os olhos do mendigo despojado em contraste flagrante com a cegueira espiritual do magistrado abastado que prefere conservar o seu patrimônio.',
    life_application: 'Persevere em oração diária pelas causas nobres e justas sem desanimar perante aparentes demoras ou indiferenças do ambiente. Aproxime-se de Deus com humildade e honestidade sobre as suas limitações, recusando qualquer sensação de superioridade moral diante dos outros.'
  },
  {
    book: 'Lucas',
    chapter: 19,
    section_order: 1,
    section_title: 'A Reparação de Zaqueu e as Lágrimas sobre Jerusalém: As Dez Minas, o Rei Humilde e o Templo Restaurado',
    verse_range: '1-48',
    biblical_text: 'Entrada em Jericó e o acolhimento na casa de Zaqueu, chefe dos publicanos e rico, que sobe a um sicômoro para enxergar o Mestre, culminando em conversão concreta com a doação de metade dos bens aos pobres e restituição quadruplicada de qualquer extorsão, acolhido como verdadeiro filho de Abraão que o Filho do Homem veio buscar e salvar; parábola das dez minas confiadas a servos por um nobre em viagem régia, premiando a fidelidade multiplicadora dos primeiros e punindo a inércia temerosa do servo negligente que ocultou o recurso em lenço; subida a Jerusalém enviando discípulos para buscarem um jumentinho de montaria; aclamação festiva com mantos no chão e louvores pelo poder manifesto descendo o Monte das Oliveiras, repreendendo líderes fariseus ao declarar que se o povo se calasse as próprias pedras clamariam; pranto comovente de Jesus ao avistar Jerusalém, profetizando o cerco de trincheiras e a destruição total por não reconhecer o tempo da visitação pacífica; e o ingresso resoluto no templo expulsando mercadores que transformavam a casa de oração em covil de salteadores, ensinando diariamente sob a proteção atenta do povo.',
    exposition: 'Lucas 19 une a salvação individual à denúncia histórica das instituições corrompidas. A transformação de Zaqueu comprova a eficácia da graça através da justiça restaurativa econômica; a entrada messiânica no jumentinho desfaz ilusões militaristas triunfais, enquanto o pranto sobre a capital lamenta a recusa nacional do caminho da paz, culminando na purificação que restaura a primazia do ensino e da oração no santuário.',
    life_application: 'Demonstre a autenticidade dos seus princípios através de ações práticas de integridade e reparação honesta de eventuais prejuízos causados a terceiros. Não negligencie as oportunidades de reconciliação e paz no seu cotidiano, administrando com seriedade os dons e recursos sob sua custódia.'
  },
  {
    book: 'Lucas',
    chapter: 20,
    section_order: 1,
    section_title: 'As Investidas Dialéticas e a Pedra Angular: A Autoridade do Mestre, o Tributo a César e o Deus dos Vivos',
    verse_range: '1-47',
    biblical_text: 'Confronto matinal no templo com sacerdotes, escribas e anciãos inquirindo sobre a origem de Sua autoridade, desarmados pela pergunta sobre o batismo de João ser do céu ou dos homens; parábola dos lavradores da vinha que espancam mensageiros sucessivos e assassinam o filho herdeiro amado para reterem a herança, sentenciando a destruição dos arrendatários homicidas e a transferência da vinha a outrem, evocando a pedra que os arquitetos rejeitaram tornada angular; envio de espias fingindo piedade com a indagação capciosa sobre pagar tributo a César, resolvida com a observação da efígie imperial na moeda e o imperativo de dar a César o que é de César e a Deus o que pertence a Deus; refutação à hipótese insidiosa dos saduceus sobre a mulher dos sete irmãos na ressurreição, proclamando que na vida celestial os ressuscitados são iguais aos anjos e filhos de Deus, provando pelo arbusto em chamas de Moisés que o Criador é Deus de vivos e não de mortos; questionamento aos letrados sobre a primazia de Cristo como Senhor de Davi; e a solene advertência ao povo para guardar-se dos escribas que ostentam vestimentas solenes, saudações prazerosas e devoram casas de viúvas sob o véu de longas orações.',
    exposition: 'O capítulo 20 retrata o embate argumentativo final contra a coalizão de dirigentes religiosos e políticos no templo. A parábola da vinha diagnostica a usurpação corporativista dos privilégios da aliança e profetiza o juízo inevitável; a distinção entre as esferas de César e de Deus estabelece a autonomia da fé perante as tiranias do Estado imperial, e a resposta aos saduceus reafirma a soberania do amor divino que não abandona o ser humano à finitude do túmulo.',
    life_application: 'Não se deixe enganar por discursos retóricos ou pessoas que utilizam a moralidade e a religiosidade para explorar o próximo ou obter autopromoção social. Fundamente a sua fé no Deus da vida e viva com integridade nos seus deveres cívicos, sem abdicar da fidelidade da sua consciência.'
  },
  {
    book: 'Lucas',
    chapter: 21,
    section_order: 1,
    section_title: 'A Oferta da Viúva Pobre e o Sermão Profético: O Templo Predito, a Redenção Próxima e a Vigilância Sobriedade',
    verse_range: '1-38',
    biblical_text: 'Observação junto ao tesouro do templo exaltando a doação ínfima de duas pequenas moedas por uma viúva pobre como superior a todas as quantias suntuosas dos opulentos, por doar toda a sua subsistência em confiança plena; refutação aos comentários sobre a beleza monumental das pedras e ofertas do santuário com a predição solene de que dias virão em que não ficará pedra sobre pedra; alerta contra embustes de impostores reivindicando messianismo, rumores de guerras e revoltas civis como princípio inevitável; profecia de perseguições ante monarcas e magistrados transformadas em testemunho sem necessidade de discursos premeditados pela concessão de boca e sabedoria incontestáveis; promessa de que nem um fio de cabelo perecerá sem o amparo paternal, exigindo perseverança para salvar a alma; previsão pormenorizada de Jerusalém cercada de hostes bélicas, a grande angústia da Judeia e o tempo dos gentios; sinais solenes no sol, na lua, estrelas e angústia das nações com o bramido do mar, conclamando a erguer a cabeça pela proximidade da redenção; lição da figueira cujos rebentos atestam a chegada do verão; afirmação perpétua das palavras messiânicas que jamais passarão; exortação urgente à sobriedade para que o coração não se sobrecarregue com devassidão, embriaguez ou ansiedades da subsistência; e vigília constante com oração matinal ensinando no templo a multidões ansiosas.',
    exposition: 'Lucas 21 contrapõe a suntuosidade passageira do templo à fidelidade silenciosa da viúva indigente, estabelecendo a generosidade como medida da verdadeira espiritualidade. A escatologia lucana articula a catástrofe histórica da queda de Jerusalém em 70 d.C. ao horizonte definitivo da consumação cósmica, recusando o pavor apocalíptico e convidando a comunidade à postura serena de quem vigia sem se deixar seduzir pelas distrações do mundo.',
    life_application: 'Avalie as suas atitudes não pelo volume ou aparência exterior de seus atos, mas pela sinceridade com que você os realiza. Cultive a sobriedade interior nos períodos de incerteza social, sem permitir que a ansiedade pelas coisas temporais abafe a firmeza dos seus valores éticos.'
  },
  {
    book: 'Lucas',
    chapter: 22,
    section_order: 1,
    section_title: 'A Nova Aliança, a Agonia no Horto e a Prisão Noturna: A Ceia Pascal, as Lágrimas de Pedro e a Dignidade no Pretório',
    verse_range: '1-71',
    biblical_text: 'Aproximação da Páscoa com o pacto traiçoeiro de Judas Iscariotes vendido aos chefes sacerdotais por dinheiro; preparativos da ceia pascal por Pedro e João seguindo o sinal do homem com o cântaro de água; instituição solene da Ceia messiânica repartindo o pão como Seu corpo sacrificado e o cálice como a nova aliança selada no Seu sangue derramado; advertência sobre o traidor à mesa e contenda dos discípulos sobre grandeza repreendida pelo exemplo de quem serve; promessa do Reino aos que perseveraram nas Suas provações; oração intercessora por Simão Pedro para que a sua fé não desfaleça após a peneira da provação, alertando sobre a iminência da tríplice negação antes do canto do galo; recolhimento dilacerante no Monte das Oliveiras suplicando ao Pai o afastamento do cálice sob submissão filial incondicional, confortado por anjo enquanto o suor cai como gotas de sangue na terra; retorno e confronto com o sono pesado dos discípulos; beijo pérfido de Judas e reprovação ao uso de espadas curando a orelha decepada do servo Malco; prisão noturna sob a hora das trevas; condução ao palácio do sumo sacerdote com Pedro acompanhando de longe, sucumbindo à covardia perante criadas e guardas com três negações sucessivas, desmoronando em choro amargo quando o Senhor Se vira e olha diretamente nos seus olhos; escárnios e pancadas cruéis com venda nos olhos; e interrogatório matutino perante o Sinédrio confirmando Sua identidade como Filho de Deus.',
    exposition: 'O capítulo 22 descortina a transição histórica e cósmica da Páscoa mosaica para a Nova Aliança fundada no sacrifício vicário. A insistência no serviço como único critério de nobreza e a cura do servo agredido no ato da prisão confirmam a recusa absoluta de métodos de coerção bélica; o olhar silencioso de Jesus que restaura Pedro do seu colapso expõe a pedagogia da graça divina que reconstrói a fraqueza humana mediante a misericórdia que perdoa.',
    life_application: 'Aprenda a entregar os seus medos e dilemas a Deus em oração profunda, submetendo a sua vontade aos caminhos da retidão. Quando sofrer quedas morais ou desapontar seus próprios princípios, não se tranque na culpa destrutiva, mas permita que a dor do erro o conduza à restauração e ao amadurecimento ético.'
  },
  {
    book: 'Lucas',
    chapter: 23,
    section_order: 1,
    section_title: 'O Tribunal Civil, o Sacrifício no Calvário e o Sepulcro de Honra: O Inocente Condenado, o Paraíso Prometido e a Entrega do Espírito',
    verse_range: '1-56',
    biblical_text: 'Acusação infundada perante o procurador romano Pôncio Pilatos imputando subversão fiscal e pretensão régia; envio ao tetrarca Herodes Antipas em Jerusalém que esperava presenciar sinais espetaculares, desdenhado com o silêncio sereno do Mestre e devolvido com vestimenta faustosa em reconciliação diplomática entre os governantes; concessão judicial covarde de Pilatos proclamando a inocência de Jesus por três vezes mas cedendo aos clamores violentos da multidão e dos chefes para soltar o sedicioso homicida Barrabás; marcha ao Calvário com a imposição da trave a Simão de Cirene e a admoestação compassiva às filhas de Jerusalém sobre o pranto futuro por seus descendentes; crucificação no monte entre dois criminosos sob a intercessão comovente suplicando perdão aos Seus executores por não saberem o que faziam; repartição das vestimentas e zombarias cruéis com a inscrição do Rei dos judeus; acolhimento salvífico do malfeitor arrependido que repreende o companheiro blasfemo e suplica memória no Reino, agraciado com a certeza imediata da presença no Paraíso naquele mesmo dia; trevas sobre a terra do meio-dia às três da tarde com o rasgar do véu sagrado do santuário; último clamor filial entregando o espírito nas mãos do Pai e exalando o último suspiro; testemunho atônito do centurião romano declarando a justiça evidente daquele homem e a commeção dos presentes batendo no peito; observação atenta das mulheres galileias à distância; e a coragem civil de José de Arimateia, membro íntegro do Sinédrio, reclamando o corpo e sepultando-o em sepulcro novo esculpido na rocha, seguido do recolhimento das discípulas no sábado.',
    exposition: 'Lucas 23 culmina o julgamento terreno do Justo destacando Sua inocência judicial e moral proclamada repetidamente por romanos e malfeitores. A oração intercessora que perdoa os carrascos e o diálogo redentor com o criminoso agonizante encarnam a missão da reconciliação universal até ao último fôlego; o véu do templo rompido proclama a derrocada definitiva das barreiras que apartavam a humanidade da santa intimidade do Pai.',
    life_application: 'Mantenha a nobreza de espírito e a serenidade da sua conduta mesmo diante de incompreensões, julgamentos iníquos ou situações de profunda adversidade. Não guarde rancor contra quem o feriu e conserve sempre viva a disposição de perdoar e de acolher quem busca um recomeço sincero.'
  },
  {
    book: 'Lucas',
    chapter: 24,
    section_order: 1,
    section_title: 'A Ressurreição Gloriosa e a Estrada de Emaús: O Sepulcro Vazio, o Partir do Pão e a Promessa do Espírito',
    verse_range: '1-53',
    biblical_text: 'Visita matinal de Maria Madalena, Joana, Maria mãe de Tiago e outras ao túmulo ao clarear do primeiro dia da semana encontrando a pedra removida; encontro com dois mensageiros celestiais em trajes resplandecentes proclamando a ressurreição e indagando a razão de buscar entre os mortos Aquele que vive, recordando Suas próprias predições na Galileia; relato desacreditado inicialmente pelos apóstolos como desvario, impulsionando a corrida atenta de Pedro até à sepultura constatando apenas os lençóis de linho; caminhada de dois discípulos desanimados rumo à aldeia de Emaús conversando sobre os fatos trágicos, abordados pelo próprio Jesus ressurreto cujo reconhecimento é temporariamente velado; exposição paciente de todo o Antigo Testamento desde Moisés e todos os profetas demonstrando a necessidade do sofrimento do Cristo antes de entrar na Sua glória; hospedagem acolhedora ao entardecer com o reconhecimento imediato no ato de tomar o pão, abençoar, partir e entregar, desaparecendo em seguida enquanto constatam o coração arder com a explicação das Escrituras; regresso urgente a Jerusalém na mesma noite encontrando os Onze reunidos celebrando que o Senhor ressuscitara e aparecera a Simão; aparição no meio da congregação concedendo a paz, confirmando Sua corporalidade ao exibir mãos e pés cravados e comendo peixe assado diante de todos; abertura do entendimento de todos para compreenderem a mensagem universal do arrependimento e remissão de pecados a todas as nações a começar por Jerusalém; promessa do revestimento de poder com o envio do Espírito Santo outorgado pelo Pai; condução até Betânia abençoando a comunidade de mãos erguidas enquanto Se eleva gloriosamente aos céus; e o retorno jubiloso dos discípulos à capital louvando e bendizendo a Deus continuamente no templo.',
    exposition: 'Lucas 24 coroa o Evangelho com uma teologia da ressurreição alicerçada na continuidade hermenêutica das Escrituras e na comunhão eucarística da mesa compartilhada. A rota de Emaús transforma a desilusão existencial em ardor missionário pela Palavra explicada e pelo pão partilhado; a Grande Comissão lucana universaliza o testemunho da reconciliação a todas as etnias a partir de Jerusalém, concluindo a narrativa onde começou (no templo), mas agora transfigurada pelo júbilo da esperança pascal.',
    life_application: 'Permita que a reflexão atenta sobre os ensinamentos da verdade renove o vigor e o entusiasmo do seu coração nas horas de frustração e aparente escuridão. Viva com esperança contagiosa, compartilhe bondade com os seus semelhantes e seja testemunha diária de restauração e paz nos seus ambientes de convivência.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'lucas' OR book = 'Lucas') AND chapter = ?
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
    console.log(`✓ Lucas ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 17 a 24 de Lucas...');
seed();
console.log('Evangelho de Lucas concluído com êxito!');
