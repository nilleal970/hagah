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

// 2. Dados exegéticos e expositivos calibrados individualmente para 2 Samuel 1 a 12
const segundoSamuelCapitulos: ExpositionSection[] = [
  // 2 Samuel 1
  {
    book: '2 Samuel',
    chapter: 1,
    section_order: 1,
    section_title: 'O Lamento do Arco: A Nobreza na Dor por Saul e Jônatas',
    verse_range: '1-27',
    biblical_text: 'Um amalequita traz a coroa de Saul alegando tê-lo matado por misericórdia e é executado pela própria confissão; Davi rasga as vestes, jejua com seus homens e compõe a elegia \'O Arco\' honrando Saul e declarando: \'Como caíram os valorosos!\'.',
    exposition: 'A nobreza moral de Davi atinge o ápice ao recusar qualquer celebração pela morte do seu mais implacável perseguidor. Sua dor autêntica e seu cântico elegíaco exaltam a dignidade do primeiro rei e o amor leal de Jônatas, demonstrando desprendimento total de ressentimentos.',
    life_application: 'Nunca se alegre com a queda ou ruína daqueles que o perseguiram ou ofenderam. Cultive um coração generoso, livre de vinganças e capaz de honrar o que houve de digno na história do próximo.'
  },

  // 2 Samuel 2
  {
    book: '2 Samuel',
    chapter: 2,
    section_order: 1,
    section_title: 'A Unção em Hebrom e a Guerra de Atrito contra Isbosete',
    verse_range: '1-32',
    biblical_text: 'Davi consulta a Deus e sobe a Hebrom, sendo ungido rei sobre a casa de Judá; elogia os homens de Jabes-Gileade; Abner constitui Isbosete, filho de Saul, rei sobre as demais tribos; confronto violento entre os jovens guerreiros no tanque de Gibeão; Asael é morto por Abner.',
    exposition: 'Davi avança com paciência teocrática: ele não força a posse de todo o reino pela violência, mas espera o reconhecimento gradual das tribos enquanto governa Judá por sete anos e meio. A guerra civil inicial expõe o custo doloroso de dinastias mantidas por ambição humana.',
    life_application: 'Não precipite as etapas de maturação dos seus projetos. Saiba governar com fidelidade o território que Deus já lhe confiou no presente, esperando o tempo certo para a expansão.'
  },

  // 2 Samuel 3
  {
    book: '2 Samuel',
    chapter: 3,
    section_order: 1,
    section_title: 'A Ruptura de Abner, a Negociação com Davi e o Assassinato Covarde por Joabe',
    verse_range: '1-39',
    biblical_text: 'A casa de Davi se fortalece enquanto a de Saul enfraquece; Abner rompe com Isbosete e propõe aliança nacional a Davi; Davi exige a restituição de Mical; Joabe mata Abner à traição na porta de Hebrom para vingar Asael; Davi chora publicamente no funeral de Abner repudiando o crime dos filhos de Zeruia.',
    exposition: 'Davi separa publicamente a sua liderança das intrigas sanguinárias e vingativas dos seus generais. Seu choro sincero diante da sepultura de Abner convence toda a nação de sua inocência, demonstrando que a legitimidade do poder espiritual não se constrói sobre assassinatos políticos.',
    life_application: 'Afaste-se de métodos sujos, traições ou fofocas para conquistar posições ou vitórias. A integridade nas relações e a rejeição à deslealdade estabelecem autoridade moral diante de todos.'
  },

  // 2 Samuel 4
  {
    book: '2 Samuel',
    chapter: 4,
    section_order: 1,
    section_title: 'A Morte de Isbosete e a Repulsa aos Traidores de Sangue',
    verse_range: '1-12',
    biblical_text: 'Baaná e Recabe assassinam Isbosete enquanto dormia em seu leito e levam sua cabeça decapitada a Hebrom esperando recompensa; Davi condena a covardia dos assassinos de um homem justo e os executa, sepultando a cabeça com honra na cova de Abner.',
    exposition: 'Pela segunda vez, Davi rejeita a lógica utilitarista de oportunistas que tentavam obter favores reais através de traição. O monarca de Deus recusa receber o trono das mãos do homicídio, esperando que o próprio Deus conduza os corações das tribos ao reconhecimento legítimo.',
    life_application: 'Não recompense nem apoie atitudes desleais, mesmo que elas pareçam favorecer os seus interesses imediatos. A justiça de Deus exige padrões éticos limpos tanto nos fins quanto nos meios.'
  },

  // 2 Samuel 5
  {
    book: '2 Samuel',
    chapter: 5,
    section_order: 1,
    section_title: 'A Unificação em Jerusalém: A Conquista de Sião e as Vitórias sobre os Filisteus',
    verse_range: '1-25',
    biblical_text: 'Todas as tribos consagram Davi como rei em Hebrom declarando: \'Tu pastorearás o meu povo\'; Davi conquista a fortaleza de Jebus tornando-a Jerusalém (Cidade de Davi); Hirão envia cedros; os filisteus sobem e são derrotados em Baal-Perazim e ao som da marcha no topo das amoreiras.',
    exposition: 'A coroação nacional cumpre as promessas iniciadas na unção em Belém. A escolha de Jerusalém (cidade neutra entre o norte e o sul) é genialidade geopolítica e espiritual. A vitória nas amoreiras lembra que a iniciativa da vitória provém do som do avanço do próprio exército celestial.',
    life_application: 'A verdadeira liderança é pastoral: cuidar e guiar as pessoas com coração de servo. Espere o mover de Deus nas suas decisões; avance somente quando discernir o sopro da graça adiante de você.'
  },

  // 2 Samuel 6
  {
    book: '2 Samuel',
    chapter: 6,
    section_order: 1,
    section_title: 'O Resgate da Arca: A Morte de Uzá e a Dança Jubilosa de Davi',
    verse_range: '1-23',
    biblical_text: 'Davi tenta trazer a Arca em um carro novo puxado por bois; Uzá toca na Arca ao tropeçarem os bois e morre; a Arca repousa na casa de Obede-Edom por três meses trazendo grande bênção; Davi transporta a Arca aos ombros dos levitas com júbilo, sacrifícios e danças vestindo éfode de linho; Mical o despreza e permanece estéril.',
    exposition: 'A lição do carro de bois é severa: boas intenções não anulam mandamentos divinos. Deus não pode ser transportado segundo as conveniências pagãs dos filisteus, mas nos ombros consagrados dos sacerdotes. A dança despojada de Davi reflete a alegria sublime de um adorador que se faz vil perante a glória do Rei eterno.',
    life_application: 'Não confunda a liberdade da adoração com o desleixo quanto aos princípios de Deus. Adore ao Senhor com entrega apaixonada e espontânea, sem se preocupar com o desprezo daqueles que têm o coração frio.'
  },

  // 2 Samuel 7
  {
    book: '2 Samuel',
    chapter: 7,
    section_order: 1,
    section_title: 'A Aliança Davídica: O Templo Desejado e a Casa Eterna Prometida',
    verse_range: '1-29',
    biblical_text: 'Davi propõe ao profeta Natã construir uma casa de cedro para a Arca; Deus responde à noite que Ele não pediu templo, mas promete edificar uma casa perpétua para Davi: \'O teu trono será estabelecido para sempre\'; Davi senta-se perante o Senhor em comovente oração de louvor e gratidão.',
    exposition: 'O capítulo 7 é o divisor de águas teológico do Antigo Testamento. A Aliança Davídica estabelece o fundamento da esperança messiânica: o Filho de Davi prometido não apenas construirá o templo, mas reinará eternamente sobre todas as nações, cumprindo-se cabalmente em Jesus Cristo.',
    life_application: 'Quando você deseja fazer algo grandioso para Deus, Ele frequentemente surpreende revelando o que Ele quer fazer na sua história e na sua descendência. Submeta seus planos à grandeza da graça eterna.'
  },

  // 2 Samuel 8
  {
    book: '2 Samuel',
    chapter: 8,
    section_order: 1,
    section_title: 'A Consolidação do Império: Justiça nas Conquistas e Integridade no Governo',
    verse_range: '1-18',
    biblical_text: 'Vitórias decisivas sobre filisteus, moabitas, sírios de Zobá e edomitas; Davi consagra toda a prata e o ouro dos despojos ao Senhor; o resumo de seu reinado brilha: \'Reinava Davi sobre todo o Israel e julgava com retidão e justiça a todo o seu povo\'.',
    exposition: 'O reino davídico alcança a sua maior extensão geográfica e estabilidade política. O texto destaca que todas as riquezas conquistadas eram consagradas a Deus para o futuro santuário, e que a força militar do império era canalizada para aplicar direito e equidade judiciária a todos os cidadãos.',
    life_application: 'Consagre o fruto do seu trabalho, conquistas e prosperidade ao Senhor. Exerça qualquer posição de autoridade com imparcialidade, retidão ética e compromisso com a justiça.'
  },

  // 2 Samuel 9
  {
    book: '2 Samuel',
    chapter: 9,
    section_order: 1,
    section_title: 'A Graça em Ló-Debar: A Mesa Real Estendida a Mefibosete',
    verse_range: '1-13',
    biblical_text: 'Davi pergunta: \'Há ainda alguém da casa de Saul para que eu use de bondade por amor de Jônatas?\'; manda buscar Mefibosete, coxo de ambos os pés, que habitava em Ló-Debar na miséria; restitui todas as terras de Saul e determina que ele coma continuamente à mesa do rei como um dos seus filhos.',
    exposition: 'A acolhida a Mefibosete é o mais perfeito ícone da graça imerecida (Hesed) no Antigo Testamento: o herdeiro de uma dinastia rival derrotada, incapacitado e escondido em terra árida, é chamado por amor pactual para sentar-se honrado à mesa da realeza, prefigurando a acolhida que recebemos em Cristo.',
    life_application: 'Estenda compaixão, honra e generosidade aos esquecidos e feridos da vida. Lembre-se de que nós também éramos espiritualmente mancos e desamparados quando Cristo nos chamou para a Sua mesa.'
  },

  // 2 Samuel 10
  {
    book: '2 Samuel',
    chapter: 10,
    section_order: 1,
    section_title: 'A Afronta dos Amonitas aos Embaixadores e a Vitória em Dupla Frente',
    verse_range: '1-19',
    biblical_text: 'Davi envia embaixadores para consolar Hanum pela morte de seu pai; os príncipes de Amom desconfiam e rapam metade da barba dos servos e cortam suas vestes pela metade das nádegas; Davi os acolhe em Jericó até a barba crescer; Joabe e Abisai enfrentam os sírios e amonitas em dupla frente com o brado: \'Esforça-te pelo nosso povo\'.',
    exposition: 'A ofensa diplomática deliberada contra os embaixadores atinge a autoridade do próprio rei. A liderança militar de Joabe no campo de batalha manifesta discernimento teológico nobre ao combinar estratégia corajosa com confiança na soberania (\'Faça o Senhor o que bem Lhe parecer\').',
    life_application: 'Proteja a dignidade de quem foi humilhado injustamente. Nas horas em que você se encontrar cercado de lutas por todos os lados, esforce-se com coragem e deixe o desfecho nas mãos de Deus.'
  },

  // 2 Samuel 11
  {
    book: '2 Samuel',
    chapter: 11,
    section_order: 1,
    section_title: 'A Queda Moral em Jerusalém: O Adultério com Bate-Seba e a Morte de Urias',
    verse_range: '1-27',
    biblical_text: 'Na primavera, tempo em que os reis saem à guerra, Davi permanece no palácio; do terraço vê Bate-Seba banhando-se, manda buscá-la e adultera; ao saber da gravidez, tenta encobrir chamando Urias; diante da nobreza de Urias que recusa dormir em casa, Davi ordena sua morte na vanguarda da batalha; o capítulo conclui: \'Isto que Davi fez foi mau aos olhos do Senhor\'.',
    exposition: 'A anatomia da queda moral começa na omissão do dever e no ócio descuidado. O pecado do adultério evoluiu rapidamente para manipulação, embriaguez forçada e homicídio encomendado. O contraste entre a deslealdade do monarca e a fidelidade heroica do soldado hitita é avassalador.',
    life_application: 'Nunca se sinta imune ao erro por causa de conquistas ou títulos espirituais passados. Vigie os seus olhos, fuja do ócio perigoso e não tente encobrir faltas com mentiras que multiplicam a dor.'
  },

  // 2 Samuel 12
  {
    book: '2 Samuel',
    chapter: 12,
    section_order: 1,
    section_title: 'A Parábola da Cordeirinha, o Quebrantamento de Davi e o Perdão da Aliança',
    verse_range: '1-31',
    biblical_text: 'Natã confronta Davi com a história do rico avarento que tomou a única cordeirinha do pobre; Davi se enfurece e Natã declara: \'Tu és este homem!\'; Davi quebranta-se: \'Pequei contra o Senhor\'; Natã anuncia o perdão divino, mas confirma a espada na sua casa; morre o primeiro filho e nasce Salomão (Jedidias, \'amado do Senhor\').',
    exposition: 'A coragem profética de Natã desmascara a autoilusão do soberano. Diferente de Saul que tentou justificar seus erros, Davi confessa sua culpa sem desculpas (gerando o Salmo 51). Deus perdoa a condenação espiritual da alma, mas as leis morais da semeadura deixam marcas severas no lar do rei.',
    life_application: 'Esteja aberto a correções e repreensões bíblicas sinceras. Quando confrontado com a verdade do seu erro, confesse com choro e arrependimento honesto, descansando no perdão restaurador do Senhor.'
  }
];

// 3. Atualizar ou inserir em transação os capítulos 1 a 12 de 2 Samuel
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
  for (const item of segundoSamuelCapitulos) {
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

const total2Samuel = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('2 Samuel') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('2 Samuel') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de 2 Samuel 1 a 12 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de 2 Samuel: ${total2Samuel.count}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Samuel: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Livros na base (${allBooks.length}): ${allBooks.map(b => b.book).join(', ')}\n`);
