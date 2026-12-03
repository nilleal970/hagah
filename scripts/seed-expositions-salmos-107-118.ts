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

const sections: ExpositionSection[] = [
  {
    book: 'Salmos',
    chapter: 107,
    section_order: 1,
    section_title: 'O Resgate dos Redimidos: O Clamor no Deserto, na Prisão, na Doença e no Mar',
    verse_range: '1-43',
    biblical_text: 'O salmo conclama os resgatados a renderem graças porque a misericórdia do Senhor dura para sempre; descreve quatro quadros de aflição humana: errantes no deserto saciados com pão, prisioneiros em cadeias de ferro libertos pelo envio da Palavra, enfermos à beira da morte curados pelo clamor, e marinheiros em terrível tempestade cujas ondas são aquietadas; conclui afirmando que o sábio meditará nas misericórdias do Senhor.',
    exposition: 'Abertura solene do Livro V do Saltério, funcionando como liturgia de redenção pós-exílica. A quádrupla repetição do refrão de socorro estabelece que nenhuma miséria humana — desorientação, culpa, fraqueza física ou caos exterior — é profunda demais para o alcance soberano da palavra libertadora de Deus.',
    life_application: 'Não importa a intensidade da tempestade ou crise em que você se encontre, clame a Deus com sinceridade. O Senhor tem poder para quebrar grilhões, sarar dores e restabelecer a paz em sua história.'
  },
  {
    book: 'Salmos',
    chapter: 108,
    section_order: 1,
    section_title: 'O Coração Firme e o Triunfo sobre os Inimigos: A Certeza de Fazer Proezas',
    verse_range: '1-13',
    biblical_text: 'Davi declara seu coração firme e disposto a cantar louvores desde a alvorada; exalta a misericórdia divina que ultrapassa as alturas celestes; roga que a glória de Deus se erga sobre toda a terra para libertar os Seus amados; relembra o oráculo divino de soberania sobre Siquém, Gileade, Efraim, Judá e as nações hostis; encerra afirmando que o socorro humano é vão, mas em Deus o povo fará proezas.',
    exposition: 'Composto a partir da fusão litúrgica de trechos dos Salmos 57 e 60, este hino matutino reafirma a fidelidade incondicional do rei perante novos desafios geopolíticos. A vitória sobre adversidades históricas decorre da convicção de que o braço secular humano é passageiro, enquanto o poder divino assegura triunfo moral e espiritual.',
    life_application: 'Mantenha o seu coração firme em Deus logo no início de cada jornada. Recuse o desespero e apoie suas lutas diárias na certeza de que o Senhor concede força para vencer os maiores obstáculos.'
  },
  {
    book: 'Salmos',
    chapter: 109,
    section_order: 1,
    section_title: 'A Oração do Justo Traído: O Clamor contra a Falsa Acusação e a Defesa do Necessitado',
    verse_range: '1-31',
    biblical_text: 'Davi pede que o Deus de seu louvor não se cale diante de línguas fraudulentas e ódios infundados que retribuem amor com inimizade; profere severas imprecações contra o acusador perverso que perseguiu o aflito sem compaixão; expõe sua fraqueza extrema com joelhos vacilantes pelo jejum e coração ferido; encerra confiando que o Senhor estará à destra do necessitado para salvá-lo dos que condenam sua alma.',
    exposition: 'O mais austero dos salmos imprecatórios davídicos (aplicado ao destino da traição de Judas em Atos 1). A linguagem drástica canaliza a indignação ética exclusivamente para o tribunal de Deus, rejeitando o revide pessoal e confiando que o Senhor defende o oprimido contra falsas acusações forenses.',
    life_application: 'Quando for vítima de ingratidão, traição ou calúnias cruéis, não busque vingança pelas próprias mãos. Entregue sua causa ao Justo Juiz e confie que Ele sustentará a sua integridade.'
  },
  {
    book: 'Salmos',
    chapter: 110,
    section_order: 1,
    section_title: 'O Sacerdote-Rei Segundo a Ordem de Melquisedeque: O Cetro em Sião e a Vitória Final',
    verse_range: '1-7',
    biblical_text: 'O oráculo declara: "Disse o Senhor ao meu Senhor: Assenta-te à minha direita, até que ponha os teus inimigos por estrado dos teus pés"; o Senhor enviará de Sião o cetro de poder para governar no meio dos adversários; proclama sob juramento divino irrevogável que o Ungido é sacerdote perpétuo segundo a ordem de Melquisedeque; o Senhor à Sua destra esmagará governantes no dia da ira e beberá do ribeiro no caminho com cabeça erguida.',
    exposition: 'O Salmo 110 é o texto do Antigo Testamento mais citado no Novo Testamento, alicerce da cristologia apostólica sobre a ascensão, senhorio e sacerdócio celestial de Jesus. A união inaudita entre realeza davídica e sacerdócio perpétuo (sem linhagem levítica) antecipa a consumação da redenção graciosa e vitoriosa.',
    life_application: 'Reconheça a autoridade suprema e o sacerdócio de Cristo sobre a sua vida. Submeta seus planos à liderança do Senhor, descansando na certeza de que a vitória final pertence ao Rei Eterno.'
  },
  {
    book: 'Salmos',
    chapter: 111,
    section_order: 1,
    section_title: 'O Hino Acróstico às Obras Divinas: O Sustento dos Justos e o Início da Sabedoria',
    verse_range: '1-10',
    biblical_text: 'Poema acróstico que louva a Deus de todo o coração na assembleia dos justos; exalta as grandes obras do Senhor estudadas por todos os que nelas se comprazem; recorda que Deus dá sustento aos que O temem, lembra-se eternamente da Sua aliança e outorgou ao povo a herança das nações; Seus preceitos são fiéis e imutáveis; encerra declarando: "O temor do Senhor é o princípio da sabedoria; bom entendimento têm todos os que cumprem os seus preceitos".',
    exposition: 'O Salmo 111 forma um díptico com o Salmo 112: enquanto este foca no caráter de Deus, o seguinte aborda o caráter do homem que O teme. O ápice sapiencial define o temor reverente como a raiz indispensável de toda a inteligência e retidão moral duradoura.',
    life_application: 'Busque a verdadeira sabedoria cultivando o temor e o respeito a Deus em suas decisões diárias. Estude com gratidão as obras do Senhor e mantenha a fidelidade aos Seus mandamentos.'
  },
  {
    book: 'Salmos',
    chapter: 112,
    section_order: 1,
    section_title: 'A Bem-Aventurança do Homem Íntegro: A Luz nas Trevas, a Generosidade e o Coração Firme',
    verse_range: '1-10',
    biblical_text: 'Poema acróstico que proclama feliz o homem que teme ao Senhor e se compraz em Seus mandamentos; sua descendência será poderosa e sua casa terá estabilidade; aos retos nasce luz nas trevas, sendo ele compassivo e justo; governa seus negócios com retidão e jamais será abalado; não teme más notícias porque seu coração está firme confiando no Senhor; distribui bens e socorre os necessitados, enquanto o ímpio range os dentes em vão.',
    exposition: 'Espelho ético do Salmo 111, retrata o reflexo da justiça de Deus na conduta prática do fiel. A estabilidade emocional perante notícias alarmantes ("não teme más notícias") nasce da generosidade sincera e da confiança inabalável na providência, contrastando com a esterilidade do invejoso.',
    life_application: 'Pratique a generosidade ativa e conduza seus compromissos com clareza e honestidade. Diante de incertezas ou rumores difíceis, mantenha a calma e firme o seu coração na fidelidade de Deus.'
  },
  {
    book: 'Salmos',
    chapter: 113,
    section_order: 1,
    section_title: 'O Hallel Egípcio Inaugural: O Deus Altíssimo que se Inclina para Erguer o Pobre do Pó',
    verse_range: '1-9',
    biblical_text: 'Conclama os servos a louvarem o nome do Senhor desde o nascente do sol até o poente; o Senhor é excelso acima de todas as nações e Sua glória ultrapassa os céus; indaga quem é semelhante ao Senhor, que habita nas alturas mas se inclina para contemplar os céus e a terra; exalta o Criador que ergue o desvalido do pó e tira o necessitado do monturo para faz-lo assentar com príncipes, e faz a mulher estéril habitar em família como alegre mãe de filhos.',
    exposition: 'Abertura do conjunto litúrgico do Hallel (Salmos 113 a 118), cantado na ceia pascal. O poema celebra o paradoxo supremo da graça bíblica: a transcendência divina não afasta Deus da criação, mas manifesta-se no ato condescendente de Se inclinar para resgatar os humilhados e conceder dignidade aos marginalizados.',
    life_application: 'Louve a Deus por Seu cuidado pessoal e compassivo. Nunca despreze os pequenos começos nem perca a esperança nos momentos de abatimento; o Senhor tem poder para transformar quadros de humilhação em honra e fecundidade.'
  },
  {
    book: 'Salmos',
    chapter: 114,
    section_order: 1,
    section_title: 'A Teofania da Libertação do Êxodo: O Mar em Fuga, o Jordão que Recua e a Rocha em Manancial',
    verse_range: '1-8',
    biblical_text: 'Narra a saída de Israel do Egito, quando Judá tornou-se o santuário divino e Israel Seu domínio; o mar viu e fugiu, o rio Jordão recuou, os montes saltaram como carneiros e as colinas como cordeiros; interroga a natureza pelo motivo de sua fuga e convoca a terra inteira a tremer na presença do Senhor de Jacó, Aquele que transformou o rochedo árido em lago de águas e a pedra dura em manancial copioso.',
    exposition: 'O Salmo 114 é a canção pascal por excelência, revivendo o Êxodo como libertação cósmica. O recuo das águas e o tremor das montanhas mostram que as forças mais formidáveis da natureza curvam-se perante a marcha redentora de Deus que sacia a sede de Seu povo no deserto.',
    life_application: 'Lembre-se de que nada é impossível para o poder soberano de Deus. As maiores barreiras e caminhos aparentemente bloqueados recuam diante da ação libertadora do Senhor em favor dos Seus filhos.'
  },
  {
    book: 'Salmos',
    chapter: 115,
    section_order: 1,
    section_title: 'A Glória Devida ao Nome Divino: O Vazio dos Ídolos e a Bênção aos que Temem ao Senhor',
    verse_range: '1-18',
    biblical_text: 'Inicia com a máxima litúrgica: "Não a nós, Senhor, não a nós, mas ao teu nome dá glória"; responde à pergunta gentílica sobre onde está o Deus do povo, afirmando que Ele está nos céus e faz tudo o que Lhe agrada; contrasta a soberania divina com a futilidade dos ídolos de ouro e prata, que têm boca mas não falam, olhos mas não veem e pés que não andam, tornando-se iguais a eles os que os fabricam; exorta Israel e a casa de Arão a confiarem no Senhor, Seu escudo e auxílio.',
    exposition: 'O Salmo 115 diagnostica o princípio espiritual fundamental da assimilação moral: o ser humano assemelha-se inevitavelmente ao objeto supremo de sua adoração. Os ídolos mortos produzem vidas inertes, enquanto a adoração ao Deus vivo gera proteção, bênção e fecundidade que atravessam gerações.',
    life_application: 'Dê a glória de todas as suas vitórias e conquistas unicamente a Deus. Guarde o seu coração contra apegos mundanos e confie plenamente no Senhor, que é o seu verdadeiro escudo e refúgio diário.'
  },
  {
    book: 'Salmos',
    chapter: 116,
    section_order: 1,
    section_title: 'A Ação de Graças pelo Livramento da Morte: O Cálice da Salvação e os Votos Cumpridos',
    verse_range: '1-19',
    biblical_text: 'O salmista ama ao Senhor porque Ele ouviu a sua voz e suas súplicas; cordéis de morte o cercaram, mas invocou o nome de Deus e foi salvo; exorta sua alma a voltar ao repouso, pois o Senhor foi generoso livrando seus olhos das lágrimas e seus pés da queda; pergunta o que dará ao Senhor por todos os Seus benefícios, respondendo que erguerá o cálice da salvação e cumprirá seus votos perante todo o povo; afirma que preciosa é aos olhos de Deus a morte dos Seus santos.',
    exposition: 'O Salmo 116 expressa a gratidão íntima da alma que escapou da sepultura. A única resposta legítima da criatura perante a graça transbordante não é um pagamento meritório impossível, mas o gesto humilde de "erguer o cálice da salvação" acolhendo o dom concedido e proclamando o testemunho comunitário.',
    life_application: 'Viva com o coração profundamente agradecido pelas intervenções e alívios concedidos por Deus. Cumpra com retidão os seus compromissos e compartilhe seu testemunho de gratidão com as pessoas ao seu redor.'
  },
  {
    book: 'Salmos',
    chapter: 117,
    section_order: 1,
    section_title: 'O Chamado Universal de Louvor: A Brevidade do Hino e a Grandeza da Fidelidade Divina',
    verse_range: '1-2',
    biblical_text: 'Conclama todas as nações gentílicas e todos os povos da terra a louvarem ao Senhor; proclama a razão inabalável dessa exaltação cósmica: a benignidade divina é grandiosa sobre nós e a fidelidade do Senhor permanece para sempre; encerra com a celebração final: Aleluia.',
    exposition: 'O capítulo mais curto de toda a Escritura (citado pelo apóstolo Paulo em Romanos 15) condensa o núcleo missionário de toda a revelação: a inclusão dos povos gentílicos no pacto da redenção com base na misericórdia leal (hésed) e na verdade eterna (emet) de Deus.',
    life_application: 'Louve a Deus com simplicidade e convicção. Lembre-se de que a misericórdia e a fidelidade do Senhor são eternas e alcançam pessoas de todos os lugares e realidades.'
  },
  {
    book: 'Salmos',
    chapter: 118,
    section_order: 1,
    section_title: 'A Pedra Angular Rejeitada: O Dia que o Senhor Fez e a Entrada pelas Portas da Justiça',
    verse_range: '1-29',
    biblical_text: 'Exorta a congregação a render graças porque o Senhor é bom e Sua misericórdia dura para sempre; declara que melhor é buscar refúgio no Senhor do que confiar no homem ou em príncipes; cercado por nações como abelhas, destruiu-as no nome divino; "o Senhor é a minha força e o meu cântico, e se fez a minha salvação"; clama pela abertura das portas da justiça; proclama o célebre oráculo: "A pedra que os edificadores rejeitaram tornou-se a cabeça da esquina; este é o dia que fez o Senhor; regozijemo-nos nele".',
    exposition: 'O Salmo 118 encerra o Hallel pascal e é a canção messiânica da aclamação da Páscoa e da entrada triunfal. A profecia sobre a pedra angular desprezada que se torna fundamento do edifício encontra cumprimento cabal na morte, ressurreição e exaltação de Cristo como sustentáculo eterno da Igreja.',
    life_application: 'Edifique as decisões e a caminhada da sua vida sobre Jesus Cristo, a rocha inabalável. Celebre cada novo dia com alegria e gratidão, acolhendo a salvação e a vitória que procedem das mãos do Senhor.'
  }
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = 'Salmos' AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Salmos'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Salmos' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Salmos 107 a 118 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
