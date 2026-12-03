import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Colossenses',
    chapter: 1,
    section_order: 1,
    section_title: 'A Preeminência Cósmica de Cristo e a Reconciliação Universal',
    verse_range: '1-29',
    biblical_text: 'Abertura apostólica destacando as orações de gratidão pela fé e amor demonstrados pela comunidade; intercessão por sabedoria espiritual e fruto em toda boa obra; o hino cristológico declarando o Filho como imagem do Deus invisível, primogênito de toda a criação, por quem e para quem tudo foi criado nos céus e na terra; Sua liderança sobre o corpo da Igreja e a paz alcançada mediante o sangue da Sua cruz para reconciliar todas as coisas; e a apresentação do mistério da comunhão: Cristo em vós, esperança da glória.',
    exposition: 'Colossenses 1 combate correntes gnósticas e ascéticas incipientes ao colocar a pessoa e a obra de Jesus Cristo no centro da ordem cósmica e da redenção. Ele não é uma emanação divina intermediária, mas a manifestação plena da divindade pela qual tudo subsiste e em quem a humanidade é reconciliada com Deus.',
    life_application: 'Coloque Cristo no centro das suas decisões e valores, reconhecendo que a verdadeira sabedoria não decorre de fórmulas esotéricas ou privilégios aparentes, mas da transformação prática fundamentada no amor e na reconciliação diária.'
  },
  {
    book: 'Colossenses',
    chapter: 2,
    section_order: 1,
    section_title: 'A Plenitude em Cristo contra o Legalismo e as Filosofias Humanas',
    verse_range: '1-23',
    biblical_text: 'Advertência contra enganos decorrentes de tradições humanas e rudimentos do mundo; afirmação de que em Cristo habita corporalmente toda a plenitude da divindade; a circuncisão interior do coração e a anulação do escrito de dívida que era contra nós, cravado na cruz; triunfo manifesto sobre principados e potestades; e o descarte de julgamentos baseados em comida, bebida, luas novas, sábados ou mortificações corpóreas que carecem de valor espiritual real.',
    exposition: 'O segundo capítulo refuta a exigência de ritos exteriores e práticas ascéticas como condições para a comunhão plena com Deus. Paulo demonstra que o sacrifício na cruz cancelou a condenação legal e desarmou os poderes espirituais opressores, tornando obsoleta qualquer tentativa de autorredenção moralista.',
    life_application: 'Proteja sua mente de sistemas moralistas e pressões que impõem culpa ou exigem aparências externas vazias. Busque a maturidade na segurança daquilo que já foi conquistado, mantendo a integridade moral motivada pela gratidão e pela fé lúcida.'
  },
  {
    book: 'Colossenses',
    chapter: 3,
    section_order: 1,
    section_title: 'O Despojamento da Velha Natureza e o Revestimento das Virtudes',
    verse_range: '1-25',
    biblical_text: 'Orientação para buscar as coisas do alto onde Cristo está entronizado; ordem para amortecer impulsos autodestrutivos como imoralidade, cobiça e ira; mandato de despojar-se da mentira e revestir-se do novo homem renovado para o pleno conhecimento sem distinções étnicas ou sociais; chamado à compaixão, benignidade, humildade, mansidão, longanimidade e amor como vínculo da perfeição; a paz de Cristo como árbitro no coração; e diretrizes éticas para casais, famílias e relações de trabalho.',
    exposition: 'Colossenses 3 articula a transição da identidade teológica para a prática comunitária. O novo nascimento exige a renúncia a padrões egoístas e a incorporação ativa de virtudes que restauram relacionamentos humanos, estabelecendo que qualquer tarefa cotidiana deve ser desempenhada com dedicação e retidão.',
    life_application: 'Exerça diariamente o domínio próprio, a paciência e a empatia, resolvendo conflitos antes que se transformem em amargura. No lar e nas responsabilidades profissionais, trabalhe com honestidade e esmero, valorizando as pessoas com quem você convive.'
  },
  {
    book: 'Colossenses',
    chapter: 4,
    section_order: 1,
    section_title: 'A Vigilância na Oração, a Sabedoria no Testemunho e a Cooperação Fraterna',
    verse_range: '1-18',
    biblical_text: 'Prescrição de justiça e equidade aos senhores perante seus cooperadores; recomendação de perseverança na oração com ações de graças; súplica pela abertura de portas para a palavra; conselho para caminhar com prudência para com os de fora aproveitando as oportunidades com palavras agradáveis temperadas com sal; comissão de Tíquico e Onésimo; saudações de cooperadores como Aristarco, Marcos, Jesus chamado Justo, Epafras, Lucas o médico amado e Demas; instrução para ler a carta também em Laodiceia; e o encerramento com a bênção da graça.',
    exposition: 'O encerramento de Colossenses valoriza a liderança justa e o testemunho público equilibrado. Paulo destaca a cooperação coletiva no ministério, mostrando que o avanço da mensagem repousa no trabalho silencioso, na comunicação respeitosa com a sociedade e na comunhão entre irmãos de diversas origens.',
    life_application: 'Mantenha consistência entre o que você professa e suas atitudes no dia a dia, comunicando-se com clareza, bom senso e cordialidade. Cultive relacionamentos saudáveis e valorize os colegas de jornada, sabendo que projetos duradouros são construídos em equipe.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'colossenses' OR book = 'Colossenses') AND chapter = ?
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
    console.log(`✓ Colossenses ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 4 de Colossenses...');
seed();
console.log('Epístola aos Colossenses selada integralmente com sucesso!');
