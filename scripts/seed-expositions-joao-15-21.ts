import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'João',
    chapter: 15,
    section_order: 1,
    section_title: 'A Videira Verdadeira e a Comunhão Fraternal: A Seiva da Permanência, a Amizade com o Mestre e a Rejeição do Mundo',
    verse_range: '1-27',
    biblical_text: 'Apresentação metafórica de Jesus como a Videira Verdadeira e Seu Pai como o cuidadoso Agricultor que poda e limpa os ramos férteis para que deem mais fruto, extirpando os secos; imperativo da permanência vital no tronco afirmando que o ramo é incapaz de frutificar por si mesmo e que sem Ele nada é possível realizar; promessa de orações atendidas na condição da permanência viva das Suas palavras na consciência dos discípulos, glorificando o Pai pela abundância de frutos éticos; exortação a permanecer no Seu amor mediante a guarda fiel dos mandamentos da mesma forma como Ele preservou os decretos paternais, visando a plenitude da alegria interior; consagração do mandamento do amor mútuo espelhado na entrega do Mestre, declarando que não há maior demonstração de amor do que doar a própria vida pelos amigos; elevação dos discípulos da condição de servos passivos para a dignidade de amigos pela partilha integral dos desígnios do Pai; reafirmação da escolha soberana originária para irem e gerarem frutos permanentes; advertência lúcida sobre a hostilidade e o ódio do mundo decorrentes da recusa da luz moral; e a garantia do testemunho conjunto operado pelo Parácleto vindo do Pai e pela comunidade apostólica ocular.',
    exposition: 'João 15 substitui o antigo Israel como vinha histórica pela pessoa corporativa do próprio Cristo como a Videira autêntica da nova aliança. O discurso estabelece a imanência mútua como condição ontológica indispensável para a fecundidade ética e relacional do discípulo; a elevação da comunidade à condição de amigos de Deus desmantela paradigmas de submissão servil e funda a identidade da ecclesia no amor despojado que enfrenta a incompreensão do mundo sem ressentimentos.',
    life_application: 'Mantenha a sua vida interior intimamente conectada aos valores da retidão, do amor e da verdade, sabendo que nenhuma realização duradoura subsiste sem consistência de caráter. Trate as pessoas com lealdade sincera e exerça a tolerância e a paz, sem se abalar quando o seu bem não for imediatamente compreendido.'
  },
  {
    book: 'João',
    chapter: 16,
    section_order: 1,
    section_title: 'O Ministério do Espírito e a Vitória sobre o Mundo: A Obra do Parácleto, as Dores do Parto e a Paz Inabalável',
    verse_range: '1-33',
    biblical_text: 'Advertência preventiva contra perseguições e exclusões de sinagogas motivadas por fanatismo religioso daqueles que pensam prestar culto a Deus ao agredirem a verdade; elucidação sobre a conveniência de Sua partida corporal para que o Parácleto seja enviado à humanidade; definição do ministério judicial do Consolador convencendo o mundo do pecado pela incredulidade, da justiça pela Sua exaltação junto ao Pai e do juízo pela condenação prévia do príncipe deste mundo; promessa de que o Espírito da Verdade guiará a comunidade a toda a verdade desvelando as coisas futuras e glorificando o Filho; enigma do breve tempo de ausência e retorno despertando inquietação entre os apóstolos; consolo pascal através da analogia da mulher que sofre dores lancinantes de parto mas esquece a aflição pelo júbilo incomparável do nascimento da nova vida; garantia de que a tristeza passageira se converterá em alegria perene que ninguém poderá arrebatar; instrução sobre orar diretamente ao Pai em Seu nome com resposta transbordante; esclarecimento sobre a superação de figuras enigmáticas em revelação direta; profecia da dispersão solitária dos discípulos deixando-O só, mas amparado pela presença constante do Pai; e a conclusão comovente legando a paz perante tribulações históricas inevitáveis, coroada pelo brado soberano de encorajamento: "No mundo tereis aflições, mas tende bom ânimo; eu venci o mundo".',
    exposition: 'O capítulo 16 culmina a teologia pneumatológica do quarto Evangelho estabelecendo a transição do Cristo histórico para a era do Espírito orientador. A atuação do Parácleto desmascara as estruturas de mentira do poder mundano e sustenta a comunidade contra o desespero escatológico; o anúncio da vitória sobre o cosmos não promete isenção de sofrimentos, mas assegura a estabilidade de uma paz interior que precede a ressurreição e desarma as ameaças da finitude.',
    life_application: 'Encare as crises e contratempos da vida com serenidade e ânimo inabalável, sem se deixar paralisar pelo desânimo passageiro. Confie na orientação da verdade no seu íntimo e cultive a paz que brota da fidelidade aos seus princípios éticos, mesmo quando o ambiente exterior parecer hostil.'
  },
  {
    book: 'João',
    chapter: 17,
    section_order: 1,
    section_title: 'A Oração Sacerdotal e a Súplica pela Unidade: A Glória Revelada, a Proteção da Verdade e a Comunhão Perfeita',
    verse_range: '1-26',
    biblical_text: 'Elevação dos olhos ao céu inaugurando a solene Oração Sacerdotal pedindo a glorificação mútua do Pai e do Filho por ter chegado a Hora suprema; definição da vida eterna como o conhecimento íntimo do único Deus verdadeiro e de Jesus Cristo a quem enviou; prestação de contas da missão terrena inteiramente cumprida na manifestação do Nome divino aos discípulos escolhidos; intercessão prioritária pelos que permanecem na história, suplicando ao Pai santo que os guarde no Seu nome para que sejam um como Eles são um; testemunho de que nenhum deles se perdeu exceto o filho da perdição em cumprimento escriturístico; pedido não para que sejam retirados fisicamente do mundo, mas para que sejam preservados do maligno; súplica pela santificação dos discípulos na verdade imutável da palavra divina no ato de os enviar ao mundo; extensão profética da oração a todas as gerações futuras que hão de crer pelo testemunho apostólico; petição sublime pela unidade perfeita de todos os discípulos espelhada na comunhão do Pai com o Filho a fim de que o mundo creia na missão redentora; e a aspiração amorosa de que os Seus contemplem a Sua glória preexistente e permaneçam habitados pelo mesmo amor celestial.',
    exposition: 'João 17 constitui o ápice teológico do Cenáculo, onde Jesus exerce a Sua mediação sacerdotal definitiva diante do trono do Criador. A santificação na verdade emancipa a comunidade do isolamento do mundo sem permitir que ela se contamine pelos seus padrões perversos; a oração pela unidade ontológica dos que creem estabelece a solidariedade fraterna como o critério apologético supremo pelo qual a humanidade pode discernir a realidade salvífica da encarnação.',
    life_application: 'Zele ativamente pela cooperação, paz e concórdia em suas relações familiares, profissionais e comunitárias, evitando atritos fúteis e divisionismos desnecessários. Busque a maturidade moral e viva com a convicção de que a maior força de um grupo ético reside na unidade de propósito em favor do bem comum.'
  },
  {
    book: 'João',
    chapter: 18,
    section_order: 1,
    section_title: 'O Horto da Prisão e o Pretório Romano: O Brado do Eu Sou, as Negações no Pátio e o Diálogo com Pilatos',
    verse_range: '1-40',
    biblical_text: 'Travessia do ribeiro de Cedrom para um olival conhecido de Judas Iscariotes, abordado por destacamento militar armado com tochas e lanças; iniciativa soberana de Jesus indo ao encontro da turba e indagando a quem procuravam, provocando o recuo e a queda prostrada de todos por terra ante a majestosa declaração de "Eu Sou"; proteção dos companheiros impedindo a prisão deles e intervenção firme censurando a espada de Simão Pedro que decepara a orelha do servo Malco, ordenando embainhar a arma para beber o cálice paternal; condução preso primeiro perante Anás, sogro do sumo sacerdote Caifás que outrora profetizara a morte vicária; acompanhamento à distância por Pedro e pelo outro discípulo conhecido do pontífice, adentrando o pátio; primeira negação covarde de Pedro à criada da portaria junto à fogueira dos guardas; interrogatório de Anás sobre discípulos e doutrina respondido com a clareza de ter ensinado sempre em praça pública e sinagogas, sofrendo bofetada insolente de um servo censurada com serenidade ética; segunda e terceira negações categóricas de Pedro na fogueira, seguidas pelo cantar imediato do galo; transferência matutina para o pretório de Pôncio Pilatos sob escrúpulos rituais dos acusadores que recusam ingressar para não se contaminarem na Páscoa; audiência reservada com Pilatos inquirindo sobre a realeza messiânica; declaração categórica de Jesus afirmando que o Seu Reino não é deste mundo nem se defende por violência bélica, pois veio ao mundo para dar testemunho da verdade; pergunta cética de Pilatos sobre o que é a verdade; e o regresso exterior do procurador declarando inocência de qualquer crime mas oferecendo o costume da Páscoa, rechaçado pela escolha popular soltando o salteador Barrabás.',
    exposition: 'O capítulo 18 expõe a ironia judiciária joanina onde o Acusado é o único soberano e juiz moral da cena histórica. A queda prostrada da coorte militar romana e do templo evidencia que a captura não resulta de impotência, mas de entrega voluntária; a realeza de Jesus transcende as categorias políticas coercitivas dos impérios terrenos e circunscreve a verdade não como abstração filosófica vazia como supunha Pilatos, mas como fidelidade encarnada na obediência até à morte.',
    life_application: 'Mantenha a nobreza e a coerência ética quando enfrentar hostilidades, acusações injustas ou pressões indevidas no seu cotidiano. Recuse o uso da violência, do engano ou da covardia para defender suas convicções, sustentando com serenidade o testemunho da verdade em todas as circunstâncias.'
  },
  {
    book: 'João',
    chapter: 19,
    section_order: 1,
    section_title: 'O Tribunal Iníquo e o Sacrifício Consumado: A Coroa de Espinhos, o Gólgota e a Entrega do Espírito',
    verse_range: '1-42',
    biblical_text: 'Açoite penal imposto por Pilatos com os soldados tecendo coroa de espinhos, vestindo-O com manto de púrpura, desferindo bofetadas e zombando do Rei dos judeus; apresentação pública do réu dilacerado com o brado de "Eis o homem", respondido pelos gritos furiosos dos chefes sacerdotais exigindo a crucifixão; temor renovado do magistrado ao ouvir a alegação de filiação divina, interrogando em vão a origem do Mestre que lhe recorda que nenhuma autoridade teria se do alto não lhe fosse concedida; chantagem política contra Pilatos evocando deslealdade a César culminando na sentença de condenação; marcha pessoal carregando a própria trave até ao monte do Calvário denominado Gólgota; crucifixão entre dois malfeitores com o título régio fixado no madeiro redigido em hebraico, latim e grego inalterado pelo governador; repartição das roupas pelos quatro soldados e sorteio da túnica inconsútil tecida de alto a baixo; entrega comovente de Sua mãe ao discípulo amado consagrando-o como seu filho protetor e a acolhida dela em sua residência; exclamação de sede saciada com vinagre em esponja no hissopo; brado monumental selando a redenção: "Está consumado", inclinando a cabeça e entregando serenamente o espírito; quebra das pernas dos outros executados a pedido das autoridades e verificação da morte de Jesus sem fratura óssea, perfurando-Lhe o lado com uma lança de onde jorra sangue e água confirmados por testemunho ocular fidedigno; e intervenção conjunta de José de Arimateia e de Nicodemos trazendo cem libras de mirra e aloés, envolvendo o corpo em lençóis com aromas e depositando-O num sepulcro novo esculpido num jardim contíguo.',
    exposition: 'João 19 retrata a Paixão como a solene entronização régia de Cristo na história humana. A túnica indivisível simboliza a integridade perene do povo de Deus, enquanto a maternidade conferida a Maria junto à cruz institui a nova família dos crentes centrada na comunhão do discipulado; o brado final Tetelestai proclama a liquidação total da dívida ontológica e a perfeita consumação da reconciliação, da qual brotam a água e o sangue como fontes sacramentais da vida eterna.',
    life_application: 'Enxergue no sacrifício da cruz o valor incalculável que a dignidade humana possui perante o amor do Criador, vivendo com profundo senso de gratidão e compromisso com o próximo. Zele com fidelidade pelos vínculos afetivos e familiares que dependem do seu amparo, cumprindo as tarefas nobres da sua vida com determinação até ao fim.'
  },
  {
    book: 'João',
    chapter: 20,
    section_order: 1,
    section_title: 'A Ressurreição Pascal e a Fé Vencedora: O Jardim do Encontro, o Envio da Paz e a Confissão de Tomé',
    verse_range: '1-31',
    biblical_text: 'Ida de Maria Madalena ao sepulcro ainda na escuridão da alvorada do primeiro dia da semana, constatando a pedra revolvida e correndo a avisar Simão Pedro e o discípulo amado; corrida de ambos ao jardim onde o discípulo amado chega primeiro mas permite a entrada de Pedro que observa lençóis de linho caídos e o lenço da cabeça enrolado em local à parte, crendo o companheiro ao ingressar; permanência em pranto solitário de Maria Madalena junto à câmara fúnebre avistando dois anjos em vestes brancas e sendo interpelada pelo próprio Jesus ressurreto confundido inicialmente com o jardineiro; reconhecimento instantâneo ao ser chamada por seu próprio nome "Maria", respondendo com júbilo "Rabôni", incumbida de anunciar aos apóstolos Sua ascensão ao Pai comum; aparição vespertina na mesma data aos discípulos reunidos sob portas trancadas por receio das autoridades, apresentando-Se no meio com a saudação de paz e exibindo mãos e lado traspassados; insuflação do Espírito Santo sobre eles concedendo autoridade para perdoar e reter faltas no envio messiânico; incredulidade inicial de Tomé ausente no evento que exige tocar as chagas para crer; retorno do Ressuscitado oito dias depois convidando Tomé a colocar o dedo nas Suas mãos e no Seu lado, provocando a confissão sublime: "Senhor meu e Deus meu"; proclamação da bem-aventurança dos que não viram e creram; e o colofão afirmando que muitos outros sinais foram operados, registrados para que se creia na filiação divina de Jesus e para que se tenha vida em Seu nome.',
    exposition: 'O vigésimo capítulo desenvolve a teologia pascal joanina na nova criação inaugurada na alvorada do domingo. O encontro no jardim evoca a restauração do Éden outrora perdido, transformando a dor de Madalena na primeira apóstola da ressurreição; o sopro do Espírito sobre os discípulos replica o ato criador de Gênesis dotando a igreja de vida nova e missão perdoadora, culminando na confissão de Tomé que atinge o ápice cristológico de todo o Evangelho ao proclamar o Crucificado como Senhor e Deus.',
    life_application: 'Não permita que dúvidas, desilusões pretéritas ou momentos de incerteza roubem a sua capacidade de crer na renovação e no triunfo da vida. Acolha a paz que brota da reconciliação com a consciência e exerça o perdão diário em seus ambientes, vivendo com a esperança convicta de quem olha para o futuro com fé ativa.'
  },
  {
    book: 'João',
    chapter: 21,
    section_order: 1,
    section_title: 'O Encontro no Mar de Tiberíades e a Restauração de Pedro: Os Cento e Cinquenta e Três Peixes, o Apascentar e o Colofão do Testemunho',
    verse_range: '1-25',
    biblical_text: 'Aparição aos discípulos junto ao mar de Tiberíades após noite inteira de pesca estéril liderada por Pedro acompanhado de Tomé, Natanael, os filhos de Zebedeu e dois outros; instrução dada na alvorada por Jesus da praia ordenando lançar a rede à direita do barco, recolhendo quantidade colossal de peixes; reconhecimento imediato do Mestre pelo discípulo amado comunicando a Pedro que se cinge com a capa e se lança às águas em direção à margem; arrasto da rede com cento e cinquenta e três grandes peixes sem que a malha se rompesse; refeição compartilhada sobre brasas com peixe e pão preparados pelo Senhor sem que ninguém ousasse perguntar Sua identidade por saberem que era o Senhor; diálogo restaurador com Simão Pedro após o desjejum interrogando-o por três vezes sucessivas se O amava mais do que os demais, correspondendo às três negações anteriores, recebendo em cada resposta a incumbência de pastorear e apascentar Suas ovelhas e cordeiros; predição do martírio de Pedro na velhice estendendo as mãos para ser conduzido onde não desejaria, renovando o chamado categórico de segui-l\'O; esclarecimento desfazendo o rumor comunitário de que o discípulo amado não morreria perante a soberania do Mestre; e o encerramento monumental atestando a autenticidade e veracidade do testemunho ocular, concluindo que se todas as obras operadas fossem descritas individualmente o mundo inteiro não conteria os livros que seriam redigidos.',
    exposition: 'O epílogo joanino reabilita e integra o ministério de liderança pastoral de Pedro na comunidade da fé através da tríplice confissão de amor ágape e fileo, cancelando a culpa da tríplice negação no pretório. O simbolismo da rede intacta que abriga a plenitude das nações une-se ao testemunho do discípulo amado, consolidando a igreja como comunhão de servos que perseveram na missão do Ressuscitado até à consumação de todas as coisas.',
    life_application: 'Lembre-se de que nenhum tropeço ou erro passado é definitivo quando há disposição sincera para recomeçar alicerçado no amor e na humildade. Assuma com responsabilidade o cuidado, o carinho e o apoio àqueles que estão sob sua influência e desempenhe o seu papel no mundo com integridade e perseverança inabalável.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'joao' OR book = 'João') AND chapter = ?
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
    console.log(`✓ João ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 15 a 21 de João...');
seed();
console.log('Evangelho de João concluído com êxito!');
