import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Atos',
    chapter: 1,
    section_order: 1,
    section_title: 'A Promessa do Espírito e a Ascensão no Cenáculo: A Esperança da Missão e a Escolha de Matias',
    verse_range: '1-26',
    biblical_text: 'Dedicatória do segundo tratado a Teófilo recapitulando o ministério terreno de Jesus e Suas aparições probatórias ao longo de quarenta dias ensinando sobre o Reino; ordem expressa para que os discípulos não abandonem Jerusalém mas aguardem a promessa paternal do batismo no Espírito Santo; desmistificação de anseios cronológicos e geopolíticos restauracionistas com a solene outorga da comissão: sereis minhas testemunhas em Jerusalém, Judeia, Samaria e confins da terra; ascensão corpórea visível numa nuvem celestial diante de Seus olhos e o oráculo angélico garantindo o Seu regresso de modo semelhante; regresso do Monte das Oliveiras para o cenáculo em oração perseverante reunindo os onze apóstolos, as santas mulheres, Maria mãe de Jesus e Seus irmãos consanguíneos; discurso de Simão Pedro interpretando as profecias dos Salmos diante do destino trágico do campo de sangue comprado pelo traidor Judas Iscariotes; e o estabelecimento de requisitos orantes para a escolha de testemunha da ressurreição desde o batismo de João até à ascensão, culminando na designação de Matias após o recurso à sorte em oração confiante.',
    exposition: 'Atos 1 estabelece a ponte eclesiológica fundamental entre o ministério histórico de Jesus e a era da expansão pneumatológica da igreja no império. Ao corrigir a ansiedade triunfalista por uma restauração política imediata de Israel, Cristo redefine o poder não como dominação armada, mas como revestimento espiritual voltado para o testemunho desarmado; a reorganização do colégio apostólico no cenáculo restaura as bases proféticas dos Doze para inaugurar o novo povo da aliança sob a égide da oração.',
    life_application: 'Não permita que anseios por controle, posições de poder ou especulações sobre o amanhã paralisem as suas tarefas no presente. Pratique a paciência diligente em momentos de espera, buscando clareza na oração comunitária e na comunhão humilde com as pessoas que compartilham dos mesmos valores de integridade.'
  },
  {
    book: 'Atos',
    chapter: 2,
    section_order: 1,
    section_title: 'O Pentecostes e o Nascimento da Igreja: O Fogo Divino, o Querigma de Pedro e a Comunhão Fraternal',
    verse_range: '1-47',
    biblical_text: 'Reunião unânime dos discípulos no dia de Pentecostes surpreendida por estrondo do céu semelhante a vento impetuoso enchendo a casa inteira e a descida de línguas repartidas como que de fogo pousando sobre cada um deles, ficando cheios do Espírito Santo e falando em outras línguas; comoção de judeus devotos peregrinos residentes de todas as nações sob os céus que ouvem as grandezas divinas em seus próprios dialetos nativos, desfazendo zombarias sobre suposta embriaguez matutina; solene sermão de Pedro articulando a profecia de Joel sobre o derramamento universal do Espírito sobre toda a carne sem distinção de idade ou gênero; proclamação querigmática do Cristo crucificado pelos homens mas ressurreto por Deus em cumprimento das promessas davídicas da incorrupção da alma; exaltação do Senhor à destra celestial como Messias soberano; profundo quebrantamento de coração da multidão indagando o que fazer, respondido com a exigência de arrependimento, batismo e promessa do dom do Espírito; acolhimento de cerca de três mil pessoas naquela data; e o retrato inspirador da vida comunitária perseverando no ensino dos apóstolos, na comunhão mútua, no partir do pão e nas orações, com temor reverente, desapego patrimonial, partilha solidária e grande simpatia de todo o povo.',
    exposition: 'O segundo capítulo descortina a subversão da Torre de Babel através da comunicação universal de Pentecostes, onde o Espírito Santo unifica a diversidade dos povos sem apagar as identidades culturais. A pregação querigmática de Pedro localiza na ressurreição a chave hermenêutica da história humana; o estilo de vida da comunidade primitiva traduz o dom espiritual em justiça socioeconômica concreta através da koinonia e da partilha voluntária, atestando que a verdadeira espiritualidade gera equidade e fraternidade.',
    life_application: 'Traduza as suas convicções de fé em atitudes práticas de generosidade, partilha e acolhimento solidário no convívio comunitário. Esteja sempre aberto ao diálogo respeitoso com pessoas de diferentes origens e culturas, mantendo a coerência entre o que aprende e aquilo que pratica diariamente.'
  },
  {
    book: 'Atos',
    chapter: 3,
    section_order: 1,
    section_title: 'A Cura na Porta Formosa e o Querigma no Pórtico: O Nome Soberano e a Restauração de Todas as Coisas',
    verse_range: '1-26',
    biblical_text: 'Subida vespertina de Pedro e João ao templo de Jerusalém na nona hora de oração deparando-se na Porta Formosa com um homem manco desde o ventre materno pedindo esmolas; fixação de olhar de Pedro e o repto histórico: não possuo prata nem ouro, mas o que tenho te dou, erguendo o homem pela mão direita no nome de Jesus Cristo o Nazareno, firmando-se pés e artelhos com saltos de louvor em plena marcha pelo recinto sagrado; assombro absoluto de todo o povo que corre ao Pórtico de Salomão contemplando o homem curado abraçado aos apóstolos; discurso corajoso de Pedro recusando qualquer mérito pessoal ou piedade própria no prodígio, atribuindo a restauração ao glorificado Servo Jesus a quem as lideranças negaram perante Pilatos preferindo um homicida; proclamação de que o Autor da vida foi morto mas Deus O ressuscitou, testificado por eles; apelo ao arrependimento sincero e conversão moral para que os pecados sejam cancelados e venham tempos de refrigério na presença do Senhor; evocação das profecias veterotestamentárias desde Moisés sobre o Profeta vindouro e a aliança abraâmica destinada a abençoar todas as famílias da terra no afastamento das iniquidades.',
    exposition: 'Atos 3 articula a continuidade messiânica com o culto e a aliança de Israel ao mesmo tempo em que desloca o eixo de cura do ritual do templo para o poder restaurador do Nome de Jesus. A recusa dos apóstolos em reivindicar honrarias individuais desmistifica cultos de personalidade e devolve a primazia ao Autor da Vida; o querigma conecta a cura física pontual ao programa cósmico da restauração de todas as coisas profetizada pelos patriarcas.',
    life_application: 'Não avalie a sua capacidade de ajudar os outros apenas por recursos financeiros que você possui ou deixa de ter; entregue a sua atenção, empatia e apoio moral sincero a quem se encontra desamparado. Rejeite a vaidade de querer levar o crédito pelas coisas boas que acontecem através do seu esforço, atribuindo a gratidão ao bem maior.'
  },
  {
    book: 'Atos',
    chapter: 4,
    section_order: 1,
    section_title: 'A Prisão pelo Sinédrio e a Intrepidez Apostólica: A Pedra Rejeitada, a Oração Fervorosa e a Partilha de Bens',
    verse_range: '1-37',
    biblical_text: 'Interrupção súbita da pregação pelos sacerdotes, capitão do templo e saduceus contrariados com o ensino da ressurreição, detendo Pedro e João na prisão noturna enquanto o número de homens crentes atinge cinco mil; julgamento matutino no tribunal supremo com Anás, Caifás e magistrados inquirindo sobre a autoridade por trás do sinal; Pedro cheio do Espírito Santo replica com serenidade corajosa proclamando que o enfermo foi salvo pelo nome de Jesus Nazareno crucificado por eles e ressurreto por Deus, consagrado como a pedra angular rejeitada pelos edificadores; afirmação categórica de que em nenhum outro há salvação pois não existe outro nome sob o céu dado aos homens para salvação; perplexidade das autoridades ao reconhecerem a audácia de homens iletrados e simples que tinham estado com Jesus; constrangimento legal ante a presença evidente do homem curado de quarenta anos impedindo condenação física; proibição formal com ameaças de jamais falarem nesse nome, refutada pelo princípio inegociável de que importa obedecer antes a Deus do que a homens; soltura dos discípulos que regressam à comunidade prorrompendo em unânime oração invocando o Soberano Criador perante as fúrias do Salmo 2, suplicando coragem para pregar sem recuar; tremor físico do local com renovação pneumatológica; e a demonstração sublime de comunhão onde a multidão dos crentes possuía um só coração e uma só alma, pondo bens em comum aos pés dos apóstolos para erradicar a carência, destacando-se a generosidade de José Barnabé que vende um campo e deposita o valor integral.',
    exposition: 'O quarto capítulo registra o primeiro conflito frontal entre a ecclesia nascente e o poder corporativo teocrático-saduceu de Jerusalém. A defesa de Pedro estabelece a superioridade ética da consciência iluminada por Deus frente a ordens civis ilegítimas; a oração comunitária não solicita vingança ou alívio de provações, mas ousadia missionária contínua, enquanto a economia da solidariedade elimina a indigência e concretiza o ideal deuteronômico de justiça social.',
    life_application: 'Tenha a bravura moral de defender os princípios da justiça e da verdade com serenidade, mesmo quando confrontado com a intimidação ou desaprovação de figuras influentes. Una esforços com seus pares para apoiar quem passa por momentos de aperto financeiro ou vulnerabilidade material.'
  },
  {
    book: 'Atos',
    chapter: 5,
    section_order: 1,
    section_title: 'A Santidade Comunitária e o Conselho de Gamaliel: A Mentira de Ananias, a Fuga da Prisão e a Voz da Sabedoria',
    verse_range: '1-42',
    biblical_text: 'Farsa dissimulada de Ananias e sua mulher Safira que vendem uma propriedade e retêm fraudulentamente parte do preço para ostentarem generosidade total, confrontados por Pedro sobre a mentira ao Espírito Santo que culmina na morte súbita de ambos com grande pavor comunitário; realização de incontáveis milagres pelas mãos apostólicas no Pórtico de Salomão, trazendo enfermos em leitos nas praças para que ao menos a sombra de Pedro os cobrisse com cura plena; indignação ciumenta do sumo sacerdote encarcerando os apóstolos em prisão pública; abertura miraculosa das portas na calada da noite por um anjo do Senhor com a ordem imperativa de permanecerem no templo ensinando todas as palavras desta Vida; perplexidade do tribunal matutino que encontra as celas guardadas e intactas mas vazias e os réus ensinando na praça; nova condução sem violência por medo do povo e novo interrogatório sobre a desobediência civil; resposta magistral de Pedro afirmando que importa antes obedecer a Deus do que aos homens e que o Espírito testifica da exaltação régia do Cristo; fúria homicida dos juízes contida pela intervenção lúcida do sábio fariseu Gamaliel, que evoca os fracassos pretéritos de Teudas e Judas o galileu e aconselha a não perseguirem os crentes, asseverando que se a obra for de homens perecerá por si mesma, mas se provier de Deus ninguém a poderá destruir para não combaterem contra o Criador; e açoite dos apóstolos que saem jubilosos por terem sido achados dignos de sofrer afronta pelo Nome, ensinando diariamente sem cessar de casa em casa.',
    exposition: 'Atos 5 contrapõe a corrupção interior hipócrita à perseguição exterior institucional. A disciplina sobre Ananias e Safira salvaguarda a integridade ontológica da koinonia contra a mercantilização vaidosa da piedade; a apologia de Pedro reafirma a desobediência profética como dever sagrado perante decretos injustos, enquanto o discernimento de Gamaliel articula um princípio jurídico atemporal sobre a soberania providencial que guia a história.',
    life_application: 'Zele pela transparência e pela honestidade integral em suas intenções e declarações, evitando qualquer tipo de encenação moral destinada a impressionar os outros. Cultive a paciência sábia de Gamaliel perante novas ideias ou movimentos sociais, sabendo que aquilo que é sustentado pela verdade prevalece naturalmente com o tempo.'
  },
  {
    book: 'Atos',
    chapter: 6,
    section_order: 1,
    section_title: 'A Instituição dos Sete Diáconos e a Elevação de Estêvão: A Justiça Administrativa e o Rosto Resplandecente',
    verse_range: '1-15',
    biblical_text: 'Crescimento vertiginoso do número de discípulos gerando murmuração comunitária dos judeus helenistas contra os hebreus, alegando discriminação e negligência no atendimento diário das viúvas desamparadas; convocação de assembleia geral pelos Doze que recusam abandonar a oração e o ministério da palavra para gerir mesas, propondo a eleição democrática de sete varões de boa reputação, cheios do Espírito e de sabedoria para a gestão do socorro; aprovação do parecer e eleição de Estêvão, homem cheio de fé e do Espírito Santo, acompanhado de Filipe, Prócoro, Nicanor, Timão, Pármenas e Nicolau prosélito de Antioquia; consagração com oração e imposição de mãos pelos apóstolos; multiplicação da palavra com adesão expressiva inclusive de grande contingente de sacerdotes; proeminência de Estêvão que opera grandes prodígios e sinais em favor do povo; debate hostil com membros da sinagoga dos Libertos, cireneus, alexandrinos e asiáticos incapazes de resistir à sabedoria e ao Espírito com que falava; suborno de falsos testemunhos alegando blasfêmia contra Moisés, o santuário sagrado e os costumes da Lei; e o arrasto tumultuoso do réu ao Sinédrio onde todos os magistrados fixando nele os olhos contemplam o seu semblante resplandecente como o rosto sereno de um anjo.',
    exposition: 'O sexto capítulo registra o amadurecimento institucional e estrutural da igreja diante de tensões éticas internas entre facções culturais. A resposta apostólica recusa o centralismo burocrático e delega a administração assistencial a líderes helenistas, preservando a igualdade distributiva e a prioridade da palavra; a figura profética de Estêvão inaugura a superação da centralidade do templo, prenunciando a expansão transcultural definitiva do Evangelho.',
    life_application: 'Enfrente conflitos e queixas em sua equipe ou comunidade com transparência, justiça e disposição imediata para o diálogo equilibrado, sem ignorar as minorias. Não hesite em delegar tarefas para que cada pessoa atue conforme seus dons, mantendo a serenidade e a integridade de caráter mesmo sob acusações infundadas.'
  },
  {
    book: 'Atos',
    chapter: 7,
    section_order: 1,
    section_title: 'O Discurso Monumental e o Martírio de Estêvão: A História da Graça, a Crítica ao Templo e o Perdão aos Algozes',
    verse_range: '1-60',
    biblical_text: 'Interpelação do sumo sacerdote permitindo a defesa de Estêvão, que inicia monumental síntese teológica da história sagrada evocando a chamada graciosa de Abraão na Mesopotâmia antes de possuir qualquer terra ou herança; narrativa da opressão de José no Egito resgatado e elevado por Deus em favor de sua família; ascensão de Moisés rejeitado inicialmente por seus irmãos hebreus ao apartar contendas e reconfirmado no arbusto ardente do Sinai como libertador e profeta do Redentor vindouro; idolatria israelita no deserto com o bezerro áureo e deuses astrais apesar do Tabernáculo do testemunho erigido conforme o modelo celestial; construção do templo de pedras por Salomão contextualizada pela verdade de que o Altíssimo não habita em templos manufaturados por mãos humanas conforme Isaías; denúncia corajosa aos juízes qualificando-os de duros de cerviz e incircuncisos de coração que resistem continuamente ao Espírito Santo e assassinaram o Justo traindo a Lei que receberam; furor ensandecido dos magistrados que rangem os dentes contra ele; visão extasiada de Estêvão cheio do Espírito contemplando o céu aberto e o Filho do Homem em pé à destra de Deus; clamor ensurdecedor da turba que tampa os ouvidos e o arrasta para fora das muralhas da cidade apedrejando-o com violência; testemunhas depositando suas vestes aos pés de um jovem chamado Saulo; e as preces finais do mártir invocando o Senhor Jesus para acolher o seu espírito e clamando em alta voz de joelhos para que aquela culpa não lhes fosse imputada, adormecendo em paz.',
    exposition: 'Atos 7 atinge o ápice apologético do judaísmo helenista cristão desmascarando a idolatria do solo sagrado e do edifício do templo. Estêvão demonstra que o Deus da glória é itinerante e peregrina com o Seu povo fora de fronteiras geográficas, revelando a constante rejeição histórica dos profetas por parte das lideranças corporativas; a visão de Jesus em pé à destra do Pai atesta a solidariedade divina com o mártir, cuja oração de perdão pelos carrascos replica fielmente a Paixão e sela a fecundidade espiritual do Evangelho na consciência do jovem perseguidor Saulo.',
    life_application: 'Não fundamente as suas convicções morais e espirituais em estruturas materiais exteriores, edifícios ou formalismos que aprisionam a consciência. Mantenha a coragem para dizer a verdade mesmo perante hostilidades extremas e responda às agressões com a nobreza do perdão genuíno e da paz interior.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'atos' OR book = 'Atos') AND chapter = ?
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
    console.log(`✓ Atos ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 7 de Atos...');
seed();
console.log('Primeiro lote de Atos concluído com êxito!');
