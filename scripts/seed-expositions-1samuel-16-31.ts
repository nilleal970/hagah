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

// 2. Dados exegéticos e expositivos calibrados individualmente para 1 Samuel 16 a 31
const primeiroSamuelSegundaMetade: ExpositionSection[] = [
  // 1 Samuel 16
  {
    book: '1 Samuel',
    chapter: 16,
    section_order: 1,
    section_title: 'A Unção Secreta de Davi em Belém e a Harpa Aliviadora no Palácio',
    verse_range: '1-23',
    biblical_text: 'Deus envia Samuel a Belém à casa de Jessé com o princípio áureo: \'O homem vê o que está diante dos olhos, porém o Senhor olha para o coração\'; Davi é ungido no meio dos irmãos e o Espírito Se apodera dele; Saul é atormentado por espírito maligno e chama Davi para tocar a harpa, encontrando alívio e refrigério.',
    exposition: 'A escolha divina subverte as medidas e estaturas exteriores que haviam fascinado Israel na escolha de Saul. Enquanto o trono oficial ainda estava ocupado pelo rei rejeitado, o verdadeiro ungido do Senhor aprendia nos pastos e servia nos bastidores com humildade, munido de adoração e habilidade musical.',
    life_application: 'Não se preocupe com o reconhecimento humano ou com aparências superficiais. Cultive um coração íntegro diante de Deus e sirva com fidelidade no anonimato, confiando no tempo de Deus para todas as coisas.'
  },

  // 1 Samuel 17
  {
    book: '1 Samuel',
    chapter: 17,
    section_order: 1,
    section_title: 'O Vale de Elá: A Fronteira da Afronta e a Vitória da Fé sobre Golias',
    verse_range: '1-58',
    biblical_text: 'Golias desafia o exército de Israel por quarenta dias paralisando os soldados de medo; Davi chega com mantimentos para os irmãos e indigna-se: \'Quem é este incircunciso para afrontar os exércitos do Deus vivo?\'; recusa as armaduras pesadas de Saul e derruba o gigante com uma funda e uma pedra em nome do Senhor dos Exércitos.',
    exposition: 'O confronto em Elá não era militar, mas teológico: o gigante confiava em escudos de bronze e lança como eixo de tecelão, enquanto Davi combatia pelo zelo da honra do Deus soberano. A vitória de Davi prefigura Cristo derrotando os poderes do pecado e da morte em favor de um povo acuado.',
    life_application: 'Não meça seus desafios pela estatura dos gigantes nem tente lutar com armaduras emprestadas do mundo. Enfrente suas batalhas em nome do Senhor, zelando pela Sua honra com fé inabalável.'
  },

  // 1 Samuel 18
  {
    book: '1 Samuel',
    chapter: 18,
    section_order: 1,
    section_title: 'A Aliança de Afeto com Jônatas e o Veneno da Inveja em Saul',
    verse_range: '1-30',
    biblical_text: 'A alma de Jônatas se liga à de Davi em amor leal, despindo sua capa real e armadura para vesti-lo; as mulheres cantam: \'Saul feriu os seus milhares, porém Davi os seus dez milhares\'; o ciúme cega Saul, que atira sua lança duas vezes contra Davi e trama sua morte exigindo cem prepúcios de filisteus pelo dote de Mical.',
    exposition: 'O capítulo contrapõe dois corações perante o ungido: Jônatas, herdeiro legítimo do trono, renuncia voluntariamente a suas insígnias reais em reconhecimento profético ao propósito de Deus em Davi; Saul, ao contrário, corrói-se em inveja paranoica perante a aclamação popular.',
    life_application: 'A inveja e a comparação envenenam a alma e destroem relacionamentos. Seja como Jônatas: celebre o sucesso e os dons do próximo com generosidade e sincera lealdade cristã.'
  },

  // 1 Samuel 19
  {
    book: '1 Samuel',
    chapter: 19,
    section_order: 1,
    section_title: 'O Escape pela Janela com Mical e o Refúgio Profético em Naiote',
    verse_range: '1-24',
    biblical_text: 'Jônatas intercede temporariamente por Davi; Saul volta a arremessar a lança; Mical desce Davi por uma janela e coloca um terafim na cama fingindo doença; Davi refugia-se com Samuel em Naiote de Ramá; os mensageiros de Saul e o próprio rei caem prostrados profetizando sob o Espírito.',
    exposition: 'A providência cerca o ungido de livramentos sucessivos através de instrumentos improváveis: o afeto de um príncipe, a astúcia de uma esposa e a presença protetora do Espírito de Deus no ambiente profético de Naiote, onde a hostilidade armada é totalmente desarmada.',
    life_application: 'Quando o Senhor guarda a sua vida, nenhuma conspiração ou lança inimiga prevalecerá contra o Seu propósito. Busque refúgio na presença de Deus e viva cercado pela paz do Espírito.'
  },

  // 1 Samuel 20
  {
    book: '1 Samuel',
    chapter: 20,
    section_order: 1,
    section_title: 'O Pacto Secreto no Campo, as Flechas de Jônatas e a Despedida em Lágrimas',
    verse_range: '1-42',
    biblical_text: 'Davi e Jônatas renovam sua aliança perpétua de fidelidade familiar; no banquete da lua nova, Saul atira a lança contra o próprio filho por defender Davi; Jônatas atira três flechas com sinal de fuga pelo moço; os dois amigos choram copiosamente e despedem-se em paz jurando amizade em nome do Senhor.',
    exposition: 'O desfecho da amizade entre Davi e Jônatas atinge o sublime patamar do amor sacrificial (Hesed): Jônatas arrisca a própria integridade perante o pai déspota para proteger o homem que o substituiria no trono, selando um compromisso de amparo aos descendentes futuros.',
    life_application: 'Cultive amizades verdadeiras alicerçadas no temor de Deus e na lealdade incondicional. Cumpra seus compromissos e seja refúgio seguro de confiança nos momentos de provação dos seus amigos.'
  },

  // 1 Samuel 21
  {
    book: '1 Samuel',
    chapter: 21,
    section_order: 1,
    section_title: 'Os Pães da Proposição em Nobe e a Loucura Simulada em Gate',
    verse_range: '1-15',
    biblical_text: 'Em fuga solitária, Davi pede alimento ao sacerdote Aimeleque em Nobe e recebe os pães sagrados da proposição e a espada de Golias sob os olhos de Doegue, o edomita; temendo Aquis, rei de Gate, Davi finge loucura arranhando os portões e deixando correr saliva pela barba para escapar.',
    exposition: 'O futuro rei conhece o desamparo extremo e a humilhação pública. O uso dos pães sagrados por homens necessitados é referendado pelo próprio Jesus (Mt 12) como princípio de que a misericórdia e a preservação da vida prevalecem sobre formalismos cerimoniais rígidos.',
    life_application: 'Mesmo nas horas de aperto e humilhação inesperada, Deus não desampara aqueles que O buscam. Apegue-se ao sustento do Senhor e creia que as estações de vergonha darão lugar à honra.'
  },

  // 1 Samuel 22
  {
    book: '1 Samuel',
    chapter: 22,
    section_order: 1,
    section_title: 'A Caverna de Adulão, o Refúgio dos Aflitos e o Massacre Sacerdotal em Nobe',
    verse_range: '1-23',
    biblical_text: 'Quatrocentos homens endividados, amargurados e oprimidos reúnem-se com Davi na caverna de Adulão; Saul enfurece-se e ordena a Doegue que massacre oitenta e cinco sacerdotes que usavam éfode de linho em Nobe; Abiatar escapa com o éfode e busca refúgio com Davi.',
    exposition: 'Davi não lidera um exército aristocrático, mas transforma marginalizados desesperados nos valorosos guerreiros da nação, antecipando Cristo que acolhe os cansados e sobrecarregados. O massacre sanguinário de Nobe consuma a loucura de Saul e transfere o sacerdócio legítimo para Davi.',
    life_application: 'Não menospreze pessoas feridas, endividadas ou marginalizadas pela sociedade. Deus acolhe os quebrantados e forja heróis valorosos a partir da graça transformadora do Reino.'
  },

  // 1 Samuel 23
  {
    book: '1 Samuel',
    chapter: 23,
    section_order: 1,
    section_title: 'O Resgate de Queila, a Consulta ao Éfode e o Encontro no Bosque de Zife',
    verse_range: '1-29',
    biblical_text: 'Davi consulta a Deus pelo éfode e liberta Queila dos filisteus; Deus revela que os cidadãos de Queila o entregariam a Saul e Davi foge; Jônatas vai ao encontro de Davi no bosque de Zife e \'fortaleceu a sua mão em Deus\', afirmando que ele reinaria; Saul cerca Davi no rochedo, mas é desviado por ataque filisteu.',
    exposition: 'A dependência contínua de orientação oracional através de Abiatar protege Davi de ciladas urbanas e da ingratidão humana. O último encontro registrado entre Davi e Jônatas é o ápice do ministério de encorajamento espiritual em meio à perseguição no deserto.',
    life_application: 'Consulte a Deus antes de tomar decisões estratégicas e não confie na gratidão circunstancial dos homens. Seja uma voz que fortalece as mãos do irmão em Deus nas horas de cansaço.'
  },

  // 1 Samuel 24
  {
    book: '1 Samuel',
    chapter: 24,
    section_order: 1,
    section_title: 'A Graça na Caverna de En-Gedi: A Recusa de Tocar no Ungido do Senhor',
    verse_range: '1-22',
    biblical_text: 'Saul entra para aliviar o ventre exatamente na caverna onde Davi e seus homens estavam ocultos; os soldados incitam Davi a matá-lo, mas ele apenas corta furtivamente a orla do manto; com o coração batendo de remorso, Davi confronta Saul de longe provando sua inocência e recusa tocar no ungido.',
    exposition: 'A maturidade espiritual de Davi brilha de maneira incomparável: ele teve a oportunidade perfeita de eliminar seu perseguidor e assumir o trono de imediato, mas recusou usar atalhos carnais ou vingança para forçar o cumprimento das promessas divinas. A justiça pertence exclusivamente ao Senhor.',
    life_application: 'Nunca pague o mal com o mal nem use expedientes duvidosos para apressar os planos de Deus na sua vida. Espere pacientemente a hora do Senhor e vença a perseguição com nobreza e misericórdia.'
  },

  // 1 Samuel 25
  {
    book: '1 Samuel',
    chapter: 25,
    section_order: 1,
    section_title: 'A Morte de Samuel, a Insensatez de Nabal e a Sabedoria Conciliadora de Abigail',
    verse_range: '1-44',
    biblical_text: 'Israel chora a morte de Samuel; o rico e rude Nabal insulta com desdém os homens de Davi na tosquia; Davi marcha irado para vingar a ofensa; Abigail monta provisões apressadamente, prostra-se perante Davi com sabedoria evitando o derramamento de sangue; Deus fere Nabal, que morre, e Davi toma Abigail por esposa.',
    exposition: 'Abigail atua como tipo supremo de sabedoria pacificadora e intercessão graciosa: com sensibilidade e discernimento profético, ela impede o ungido de cometer um erro moral terrível manchando sua consciência com vingança pessoal. Deus vinga a afronta sem que Davi suje suas mãos.',
    life_application: 'Seja um agente da paz e da sabedoria quando a ira cega ameaçar destruir relacionamentos. Ouça repreensões lúcidas e deixe que a justiça de Deus cuide das ofensas e afrontas da vida.'
  },

  // 1 Samuel 26
  {
    book: '1 Samuel',
    chapter: 26,
    section_order: 1,
    section_title: 'A Lança e a Bilha no Acampamento de Zife: Segunda Prova de Piedade',
    verse_range: '1-25',
    biblical_text: 'Os zifeus denunciam Davi novamente; Davi e Abisai entram silenciosamente no acampamento onde Saul e seus três mil soldados dormiam sob profundo sono do Senhor; Abisai pede para cravá-lo com a lança mas Davi veta; leva a lança e a bilha d\'água da cabeceira e confronta Abner de longe.',
    exposition: 'Pela segunda vez consecutiva, Davi prova cabalmente sua pureza de intenções perante a obsessão mortal de Saul. A lança (símbolo de autoridade real) e a bilha (símbolo de vida) são retiradas para demonstrar que o verdadeiro soberano é aquele que sabe exercer domínio próprio e reverência santa perante Deus.',
    life_application: 'A verdadeira integridade moral não é um ato isolado de boa vontade, mas uma postura consistente e perseverante. Mantenha o coração puro mesmo perante injustiças repetidas.'
  },

  // 1 Samuel 27
  {
    book: '1 Samuel',
    chapter: 27,
    section_order: 1,
    section_title: 'O Desgaste da Fé em Ziclague e o Refúgio Estratégico com os Filisteus',
    verse_range: '1-12',
    biblical_text: 'Diz Davi no seu coração em momento de esgotamento: \'Algum dia perecerei nas mãos de Saul; nada melhor há que fugir para a terra dos filisteus\'; refugia-se com o rei Aquis de Gate, recebe a cidade fronteiriça de Ziclague e ataca os inimigos nômades simulando lealdade aos pagãos.',
    exposition: 'O capítulo registra a fragilidade humana do ungido: o cansaço crônico da perseguição faz Davi falar ao próprio coração sem consultar o Senhor, buscando asilo na terra do antigo inimigo. Deus, contudo, sustenta Seus propósitos e preserva Seu servo mesmo em temporadas de desgaste interior.',
    life_application: 'Cuidado com conclusões pessimistas geradas pelo cansaço e pela exaustão emocional prolongada. Não tome decisões precipitadas em momentos de fadiga; renove suas forças no Senhor.'
  },

  // 1 Samuel 28
  {
    book: '1 Samuel',
    chapter: 28,
    section_order: 1,
    section_title: 'O Pânico de Saul, o Silêncio dos Céus e a Consulta à Médium de En-Dor',
    verse_range: '1-25',
    biblical_text: 'Os filisteus reúnem-se em Suném; tomado de terror, Saul consulta ao Senhor mas Ele não lhe responde por sonhos, nem por Urim, nem por profetas; disfarçado, Saul consulta a médium em En-Dor violando a própria lei; Samuel surge pronunciando a sentença irrevogável: \'Amanhã tu e teus filhos estareis comigo\'.',
    exposition: 'A apostasia de Saul chega ao seu fundo moral: o rei que outrora expulsara os adivinhos recorre ao submundo do ocultismo perante o silêncio de Deus. O juízo severo confirma que a rebelião obstinada corta a comunhão com o Altíssimo e conduz à ruína e ao desespero absolutos.',
    life_application: 'Nunca recorra a fontes espirituais contrárias à Palavra de Deus em busca de respostas fáceis. O silêncio do Senhor é convite ao arrependimento profundo, jamais justificativa para o ocultismo.'
  },

  // 1 Samuel 29
  {
    book: '1 Samuel',
    chapter: 29,
    section_order: 1,
    section_title: 'A Rejeição dos Príncipes Filisteus e a Providencial Exclusão da Batalha',
    verse_range: '1-11',
    biblical_text: 'Os príncipes filisteus desconfiam de Davi e de seus homens no arraial de Afeque lembrando os cânticos de outrora (\'Davi feriu seus dez milhares\') e exigem sua retirada imediata da frente de combate; Aquis despede Davi com elogios à sua conduta e ele retorna a Ziclague.',
    exposition: 'A providência graciosa de Deus atua através da desconfiança dos governadores pagãos para livrar Davi de um dilema moral insolúvel: combater contra seu próprio povo de Israel ou trair seu hospedeiro filisteu em pleno campo de batalha. Deus preserva a integridade da aliança.',
    life_application: 'Às vezes, uma porta fechada ou uma rejeição inesperada é o meio providencial que Deus usa para livrar você de armadilhas terríveis e de ciladas morais. Agradeça até pelos aparentes impedimentos.'
  },

  // 1 Samuel 30
  {
    book: '1 Samuel',
    chapter: 30,
    section_order: 1,
    section_title: 'O Resgate em Ziclague, a Autoanimação no Senhor e a Partilha com a Retaguarda',
    verse_range: '1-31',
    biblical_text: 'Os amalequitas queimam Ziclague e levam cativas mulheres e crianças; o povo fala em apedrejar Davi no choro da dor; \'Davi, porém, se fortaleceu no Senhor seu Deus\'; consulta ao éfode, persegue o bando guiado por um jovem egípcio abandonado, recupera tudo sem faltar nada e estipula a lei da equidade: a parte dos que vão à guerra é igual à dos que guardam a bagagem.',
    exposition: 'O ápice da liderança de Davi: enquanto o desespero paralisava as tropas, ele encontrou refúgio e vigor espiritual unicamente no Senhor. Sua justiça ao acolher o escravo faminto moribundo e sua magnanimidade ao partilhar o despojo com a retaguarda revelam o caráter do verdadeiro rei pastor.',
    life_application: 'Nas horas mais difíceis, reanime a sua alma no Senhor e busque a direção divina. Reconheça o valor dos que trabalham nos bastidores; valorize e honre aqueles que sustentam a bagagem.'
  },

  // 1 Samuel 31
  {
    book: '1 Samuel',
    chapter: 31,
    section_order: 1,
    section_title: 'A Tragédia no Monte Gilboa, a Morte de Saul e o Resgate Fiel dos Homens de Jabes',
    verse_range: '1-13',
    biblical_text: 'Os filisteus vencem no monte Gilboa matando Jônatas, Abinadabe e Malquisua; gravemente ferido pelos flecheiros, Saul lança-se sobre a sua própria espada; os filisteus fixam seu corpo desonrado no muro de Bete-Seã; os homens valentes de Jabes-Gileade marcham a noite toda, resgatam os corpos e os sepultam com jejum e honra sob o arvoredo.',
    exposition: 'O livro de 1 Samuel encerra com um quadro melancólico e solene da ruína do primeiro rei que escolheu a desobediência e a soberba. O gesto nobre dos habitantes de Jabes-Gileade ao arriscar a vida para honrar os ossos do monarca encerra a narrativa com fidelidade e gratidão histórica pelo socorro do capítulo 11.',
    life_application: 'A soberba e o afastamento deliberado de Deus cobram um preço doloroso e trágico. Seja grato, guarde sua lealdade à verdade e lembre-se com carinho e respeito daqueles que um dia lhe estenderam as mãos.'
  }
];

// 3. Atualizar em transação os capítulos 16 a 31 de 1 Samuel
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
  for (const item of primeiroSamuelSegundaMetade) {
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

const total1Samuel = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('1 Samuel') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('1 Samuel') as { chapter: number }[];

console.log('\n🎉 Seed de 1 Samuel 16 a 31 concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de 1 Samuel: ${total1Samuel.count}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Samuel: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
