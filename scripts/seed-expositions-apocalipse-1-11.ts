import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Apocalipse',
    chapter: 1,
    section_order: 1,
    section_title: 'A Revelação de Jesus Cristo, a Visão Inaugural e o Senhor dos Castiçais',
    verse_range: '1-20',
    biblical_text: 'Abertura profética da revelação concedida por Deus a Jesus Cristo para mostrar as coisas que em breve devem acontecer; bem-aventurança dos que leem, ouvem e guardam as palavras proféticas; saudação de João às sete igrejas da província da Ásia invocando a graça da Trindade; proclamação de Cristo como o soberano dos reis da terra e o Alfa e Ômega; a visão arrebatadora na ilha de Pátmos no dia do Senhor de Alguém semelhante a filho de homem entre sete candelabros de ouro com olhos como chama de fogo, pés de bronze reluzente e voz de muitas águas, tendo na mão direita sete estrelas; e a comissão de registrar as visões revelando o mistério das estrelas e candelabros.',
    exposition: 'Apocalipse 1 estabelece a soberania régia e cósmica do Cristo ressurreto perante as perseguições do império romano. O apóstolo desmistifica o poder cesarista ao revelar que o Senhor glorificado detém as chaves da morte e do hades, cuidando ativamente de Suas comunidades em meio às tribulações históricas.',
    life_application: 'Fundamente sua esperança na autoridade e fidelidade eternas de Deus, recusando render-se ao medo diante de circunstâncias adversas ou pressões externas. Viva com coragem e discernimento diário, ciente de que as rédeas da história repousam na justiça e no amor divino.'
  },
  {
    book: 'Apocalipse',
    chapter: 2,
    section_order: 1,
    section_title: 'As Cartas a Éfeso, Esmirna, Pérgamo e Tiatira: Fidelidade, Zelo e Rejeição ao Engano',
    verse_range: '1-29',
    biblical_text: 'Mensagens solenes dirigidas a quatro comunidades da Ásia Menor: exortação a Éfeso pela firmeza contra falsos apóstolos com apelo ao retorno do primeiro amor; encorajamento a Esmirna em meio à pobreza material e prisão sob a promessa da coroa da vida; advertência a Pérgamo contra a doutrina de Balaão e dos nicolaítas com a promessa do maná escondido e da pedrinha branca com novo nome; e repreensão a Tiatira por tolerar a falsa profetisa Jezabel, conclamando à vigilância e retendo o que têm com a promessa da estrela da manhã.',
    exposition: 'O segundo capítulo radiografa a integridade interna das comunidades perante pressões culturais e desvios morais. Cristo valoriza a perseverança e o labor, mas exige coerência moral intransigente e amor autêntico, demonstrando que ortodoxia teórica sem amor prático é insuficiente.',
    life_application: 'Examine a qualidade das suas motivações e prioridades diárias, evitando que a rotina ou o ativismo apaguem o afeto e a sensibilidade humana. Rejeite concessões éticas convenientes e mantenha firmeza em seus princípios, agindo com honestidade e dignidade.'
  },
  {
    book: 'Apocalipse',
    chapter: 3,
    section_order: 1,
    section_title: 'As Cartas a Sardes, Filadélfia e Laodiceia: O Despertar da Alma e o Fim da Indiferença',
    verse_range: '1-22',
    biblical_text: 'Advertência a Sardes pela reputação exterior de vida quando na verdade estava morta, instando a vigiar e consolidar o que restava; elogio à fidelidade e perseverança de Filadélfia com a porta aberta que ninguém pode fechar e a promessa de ser coluna no santuário; denúncia contundente à mornidão espiritual de Laodiceia desmascarando a ilusão de autossuficiência material perante a real penúria moral; e o célebre convite da comunhão: Eis que estou à porta e bato, prometendo assentar no trono com o Senhor ao que vencer.',
    exposition: 'Apocalipse 3 desmascara a autoilusão gerada pela respeitabilidade exterior e pela abastança financeira desprovida de substância moral. O apelo pastoral busca despertar consciências entorpecidas pelo conforto apático, restaurando a autenticidade e a comunhão restauradora da graça.',
    life_application: 'Não confunda estabilidade financeira ou aprovação social com maturidade moral e integridade pessoal. Mantenha o coração vigilante e aberto ao aprendizado, rejeitando a indiferença e buscando uma vida de propósito sincero, generosidade e compaixão.'
  },
  {
    book: 'Apocalipse',
    chapter: 4,
    section_order: 1,
    section_title: 'A Visão do Trono Celestial, os Vinte e Quatro Anciãos e a Glória da Criação',
    verse_range: '1-11',
    biblical_text: 'Abertura de uma porta no céu e o arrebatamento em espírito para contemplar o trono celestial reluzente como jaspe e cornalina circundado pelo arco-íris de esmeralda; a presença de vinte e quatro tronos com anciãos coroados de ouro vestidos de branco; relâmpagos, vozes e trovões procedentes do trono diante das sete lâmpadas acesas de fogo e do mar de vidro como cristal; a adoração incessante dos quatro seres viventes entoando Santo, Santo, Santo; e a liturgia dos anciãos depondo suas coroas perante o Criador digno de receber glória, honra e poder.',
    exposition: 'O quarto capítulo transporta o leitor para o epicentro ontológico do universo, onde a majestade divina governa todas as coisas. A liturgia celestial proclama a soberania do Criador contra as encenações pomposas dos palácios imperiais terrenos, lembrando que todo poder e autoridade humana são transitórios perante a santidade eterna.',
    life_application: 'Reconheça com reverência e gratidão a grandeza da criação e a fragilidade da vida humana. Deponha atitudes arrogantes de prepotência ou vaidade, vivendo com humildade e compreendendo que seus talentos e recursos existem para servir ao bem e à vida.'
  },
  {
    book: 'Apocalipse',
    chapter: 5,
    section_order: 1,
    section_title: 'O Livro Selado e a Triunfante Vitória do Cordeiro que foi Morto',
    verse_range: '1-14',
    biblical_text: 'Apresentação do livro selado com sete selos na mão direita dAquele que está assentado no trono e a angústia diante da ausência de quem fosse digno de abri-lo; o consolo dado a João apontando para o Leão da tribo de Judá que venceu; a visão de um Cordeiro em pé como que morto no centro do trono possuindo sete chifres e sete olhos; o momento em que o Cordeiro toma o livro recebendo adoração com taças de ouro repletas de incenso que são as orações dos santos; o cântico novo celebrando o resgate de povos de todas as tribos, línguas e nações; e o coro cósmico de miríades proclamando o louvor universal.',
    exposition: 'Apocalipse 5 redefine radicalmente o conceito de poder e conquista. O Leão triunfa não pela violência militar, mas assumindo a forma do Cordeiro imolado em sacrifício vicário, estabelecendo que o amor sacrificial e o resgate inclusivo de todos os povos constituem o único sentido legítimo da história.',
    life_application: 'Compreenda que a verdadeira força de um indivíduo se manifesta na capacidade de servir, suportar sacrifícios em favor dos outros e agir com generosidade e reconciliação. Não meça o valor das pessoas pelo poder de coerção, mas pela dedicação altruísta ao próximo.'
  },
  {
    book: 'Apocalipse',
    chapter: 6,
    section_order: 1,
    section_title: 'A Abertura dos Primeiros Seis Selos: As Dores da História e o Julgamento Retributivo',
    verse_range: '1-17',
    biblical_text: 'Abertura sequencial dos selos liberando os quatro cavaleiros: o cavalo branco da conquista, o vermelho que tira a paz da terra, o preto trazendo escassez e balança de racionamento, e o amarelo da peste e da morte; a abertura do quinto selo revelando debaixo do altar as almas dos mártires clamando por justiça divina e recebendo vestes brancas; e a abertura do sexto selo com terremoto convulsivo, o sol enegrecido, a lua em sangue e a fuga dos poderosos da terra ante a ira do Cordeiro.',
    exposition: 'O sexto capítulo retrata as forças destrutivas que acompanham as ambições bélicas e a exploração humana na história (guerra, carestia e opressão). O clamor dos inocentes perseguidos é acolhido perante o trono, demonstrando que o colapso dos impérios injustos é inevitável diante da justiça retributiva de Deus.',
    life_application: 'Mantenha a sensibilidade e a indignação moral diante de injustiças, opressões e misérias que afetam os mais vulneráveis. Confie que a retidão moral prevalece sobre a violência e aja como agente de solidariedade e justiça onde você estiver.'
  },
  {
    book: 'Apocalipse',
    chapter: 7,
    section_order: 1,
    section_title: 'A Selagem dos Cento e Quarenta e Quatro Mil e a Grande Multidão Incontável',
    verse_range: '1-17',
    biblical_text: 'A retenção dos ventos da terra por quatro anjos até que os servos de Deus fossem selados nas frontes; a contagem dos cento e quarenta e quatro mil selados das tribos dos filhos de Israel; a visão maravilhosa de uma imensa multidão de todas as nações, tribos, povos e línguas perante o trono vestidos de branco com palmas nas mãos; e a declaração de que são os que vieram da grande tribulação lavando suas vestes no sangue do Cordeiro, sem mais sofrer fome, sede ou calor, guiados pelo Cordeiro para fontes de águas vivas.',
    exposition: 'Apocalipse 7 oferece uma pausa lírica de segurança e consolo em meio às convulsões apocalípticas. A selagem garante a proteção espiritual do povo de Deus, enquanto a assembleia incontável de todas as etnias proclama a universalidade da redenção e a promessa do alívio pleno de todo sofrimento e pranto.',
    life_application: 'Encontre segurança na fidelidade de Deus em meio às turbulências e incertezas do mundo, sabendo que nenhuma dificuldade pode anular a dignidade daqueles que perseveram no bem. Cultive a esperança da restauração e seja fonte de acolhimento para os que sofrem ao seu redor.'
  },
  {
    book: 'Apocalipse',
    chapter: 8,
    section_order: 1,
    section_title: 'O Sétimo Selo, o Incenso das Orações e as Quatro Primeiras Trombetas',
    verse_range: '1-13',
    biblical_text: 'Abertura do sétimo selo produzindo silêncio no céu por cerca de meia hora; a distribuição de sete trombetas a sete anjos; o anjo com o incensário de ouro oferecendo o incenso com as orações de todos os santos sobre o altar de ouro, derramando fogo na terra provocando trovões e terremoto; o soar das quatro primeiras trombetas trazendo granizo e fogo sobre a vegetação, montanha em chamas no mar, a estrela Absinto amargando as águas potáveis e o escurecimento de parte do sol, da lua e das estrelas; e o clamor da águia em voo anunciando os três ais vindouros.',
    exposition: 'O oitavo capítulo demonstra o valor cósmico das orações dos santos perante o silêncio atento do céu, desencadeando a ação providencial purificadora. Os avisos das primeiras trombetas afetam frações da ordem natural para advertir a humanidade rebelde sobre os limites da criação e a urgência do arrependimento.',
    life_application: 'Reconheça a força da reflexão e da oração sincera em sua vida, compreendendo que a serenidade interior muitas vezes nasce do silêncio e da escuta. Atente para os sinais de desequilíbrio e crise à sua volta, preservando o respeito pela natureza e pelos semelhantes.'
  },
  {
    book: 'Apocalipse',
    chapter: 9,
    section_order: 1,
    section_title: 'A Quinta e a Sexta Trombetas: Os Flagelos do Abismo e a Dureza de Coração',
    verse_range: '1-21',
    biblical_text: 'O toque da quinta trombeta liberando a estrela caída que abre o poço do abismo surgindo fumaça densa e gafanhotos com poder de escorpiões para atormentar os homens não selados por cinco meses, liderados pelo anjo do abismo chamado Abadom ou Apoliom; o soar da sexta trombeta soltando os quatro anjos atados junto ao grande rio Eufrates à frente de um exército incontável de cavaleiros provocando mortandade com fogo, fumaça e enxofre; e o lamento profético de que o restante da humanidade não se arrependeu das obras de suas mãos persistindo na idolatria, homicídios, feitiçarias, imoralidades e furtos.',
    exposition: 'Apocalipse 9 retrata a autodestruição moral e existencial quando o ser humano se entrega ao domínio de paixões destrutivas e idolatrias perversas. A narrativa expõe a gravidade do endurecimento de coração, onde mesmo diante de colapsos severos persiste a relutância em abandonar práticas opressoras e injustas.',
    life_application: 'Esteja sempre atento aos seus próprios desvios e erros cotidianos, corrigindo-os prontamente antes que gerem hábitos nocivos ou insensibilidade moral. Fuja da teimosia arrogante e mantenha o coração aberto para aprender, mudar de atitude e reparar equívocos.'
  },
  {
    book: 'Apocalipse',
    chapter: 10,
    section_order: 1,
    section_title: 'O Anjo Forte, o Livrinho Aberto e a Missão Profética Renovada',
    verse_range: '1-11',
    biblical_text: 'A descida do anjo forte envolvido em nuvem com arco-íris sobre a cabeça, rosto como o sol e pernas como colunas de fogo pondo o pé direito no mar e o esquerdo na terra bradando com voz de leão ecoando os sete trovões selados por ordem celestial; o juramento solene pelo Eterno Criador afirmando que não haverá mais demora mas no soar da sétima trombeta cumprir-se-á o mistério de Deus anunciado aos profetas; e a ordem a João para tomar o livrinho da mão do anjo e comê-lo, doce como mel na boca mas amargo no ventre, recebendo o mandato de profetizar novamente a muitos povos, nações, línguas e reis.',
    exposition: 'O décimo capítulo reafirma a soberania divina universal sobre a terra e os mares, anunciando a consumação iminente do mistério histórico de Deus. A ingestão do livrinho reflete a experiência do profeta que absorve a doçura da verdade mas experimenta a amargura das consequências históricas ao denunciar a injustiça perante as nações.',
    life_application: 'Assuma o compromisso de defender a verdade e agir com retidão, mesmo sabendo que a coerência moral pode trazer incompreensões ou desafios amargos. Seja perseverante em suas responsabilidades, comunicando sabedoria e acolhimento em qualquer ambiente.'
  },
  {
    book: 'Apocalipse',
    chapter: 11,
    section_order: 1,
    section_title: 'Os Dois Testemunhas, o Toque da Sétima Trombeta e o Reino Estabelecido',
    verse_range: '1-19',
    biblical_text: 'A medição do santuário de Deus e do altar excluindo o átrio exterior entregue aos gentios por quarenta e dois meses; o ministério dos dois testemunhas vestidos de pano de saco atuando com poder de fechar os céus e converter águas em sangue; sua morte pela besta que sobe do abismo sendo contemplados pelos povos na praça da grande cidade espiritualmente chamada Sodoma e Egito; a ressurreição após três dias e meio subindo ao céu numa nuvem provocando grande temor e terremoto; o toque triunfal da sétima trombeta com vozes proclamando: Os reinos do mundo vieram a ser de nosso Senhor e do Seu Cristo e Ele reinará pelos séculos dos séculos; e a adoração dos anciãos celebrando a recompensa dos santos e a destruição dos destruidores da terra.',
    exposition: 'Apocalipse 11 celebra a fidelidade inegociável da Igreja profética em meio à hostilidade mundana. A aparente derrota dos testemunhas é revertida pelo poder da ressurreição que desmantela a tirania das opressões, culminando no toque da sétima trombeta que inaugura a posse definitiva da terra pelo Reino eterno de Cristo.',
    life_application: 'Permaneça firme e coerente com seus princípios mesmo quando parecer que o erro e a injustiça estão vencendo momentaneamente. Confie na vitória final do bem, da retidão e da verdade, sabendo que nenhuma dedicação honesta é vã aos olhos de Deus.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'apocalipse' OR book = 'Apocalipse') AND chapter = ?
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
    console.log(`✓ Apocalipse ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 11 de Apocalipse...');
seed();
console.log('Capítulos 1 a 11 de Apocalipse concluídos com sucesso!');
