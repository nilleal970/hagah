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
    book: 'Provérbios',
    chapter: 10,
    section_order: 1,
    section_title: 'O Contraste entre o Justo e o Perverso: A Diligência que Enriquece e a Boca que Edifica',
    verse_range: '1-32',
    biblical_text: 'Início dos provérbios de Salomão; o filho sábio alegra o pai, enquanto o tolo causa tristeza à mãe; tesouros da impiedade não trazem proveito real, mas a justiça livra da ruína; as mãos preguiçosas empobrecem, mas o trabalho diligente produz abundância; a memória do homem íntegro é abençoada, ao passo que o nome dos ímpios se desfaz; a boca do justo opera como manancial de vida, enquanto a conversa dos tolos encobre violência; a bênção do Senhor enriquece sem acrescentar dores amargas.',
    exposition: 'Provérbios 10 inaugura a grande antologia de provérbios antitéticos de Salomão. O texto contrapõe os destinos práticos da integridade e da perversidade na esfera socioeconômica: a riqueza legítima decorre da bênção providencial aliada ao esforço diligente, desmistificando o sucesso alcançado por vias escusas.',
    life_application: 'Trabalhe com dedicação e empenho em seus afazeres diários, mantendo palavras construtivas na convivência. Busque a bênção e a aprovação de Deus para as suas conquistas, sabendo que a verdadeira prosperidade preserva a paz interior.',
  },
  {
    book: 'Provérbios',
    chapter: 11,
    section_order: 1,
    section_title: 'A Balança Justa e a Integridade dos Retos: A Generosidade que Multiplica e o Povo que Celebra',
    verse_range: '1-31',
    biblical_text: 'A balança enganosa é abominação perante o Senhor, mas o peso exato é o Seu agrado; com o orgulho vem a desonra, mas a sabedoria acompanha os humildes; a integridade dos justos serve de guia seguro, enquanto a fraude dos infiéis os destrói; a cidade festeja com o progresso do homem reto e comemora a queda dos cruéis; quem espalha com generosidade recebe ainda mais, enquanto a mesquinhez leva à carência; a alma generosa prosperará e quem rega será regado; quem confia nas riquezas murchará, mas o justo florescerá como folhagem verde.',
    exposition: 'O capítulo 11 destaca a moralidade nas transações comerciais e o impacto social do caráter individual. A reprovação severa da fraude mercantil mostra que a espiritualidade bíblica permeia o ambiente de negócios, culminando na sabedoria da generosidade solidária que rompe a lógica do acúmulo egoísta.',
    life_application: 'Pratique honestidade rigorosa em todos os seus acordos, negociações e finanças. Seja generoso com quem precisa e fuja do orgulho, experimentando o crescimento saudável que brota de uma conduta íntegra.',
  },
  {
    book: 'Provérbios',
    chapter: 12,
    section_order: 1,
    section_title: 'O Amor pela Instrução e o Cuidado com as Palavras: O Trono da Verdade e a Saúde na Comunicação',
    verse_range: '1-28',
    biblical_text: 'Quem ama a instrução ama o conhecimento, mas quem odeia a repreensão é insensato; o homem compassivo cuida das necessidades até dos seus animais domésticos, enquanto a bondade do ímpio é disfarce cruel; o lavrador diligente farta-se de pão, ao passo que perseguidores de ilusões carecem de juízo; palavras impensadas ferem como golpes de espada, mas a língua dos sábios traz cura e alívio; lábios verdadeiros permanecem para sempre, mas a mentira dura apenas um instante; a ansiedade no coração abate o indivíduo, mas uma boa palavra traz renovação e ânimo.',
    exposition: 'Provérbios 12 concentra-se no discernimento prático na comunicação interpessoal e na receptividade ao aprendizado. A fala construtiva e verdadeira é retratada como instrumento terapêutico capaz de dissipar fardos emocionais, enquanto a futilidade e o engano colapsam sob o teste do tempo.',
    life_application: 'Acolha conselhos e correções com humildade para aprimorar seu caráter e habilidades. Escolha palavras de incentivo e verdade nas suas conversas cotidianas, aliviando a ansiedade e promovendo saúde nos seus relacionamentos.',
  },
  {
    book: 'Provérbios',
    chapter: 13,
    section_order: 1,
    section_title: 'A Sabedoria nas Amizades e a Gestão Patrimonial: A Luz dos Justos e o Progresso Firme',
    verse_range: '1-25',
    biblical_text: 'O filho prudente escuta o ensino paterno, mas o zombador rejeita admoestações; quem vigia a própria boca preserva a vida, mas quem escancara os lábios caminha para a ruína; a alma do preguiçoso deseja e nada alcança, mas o empenho do diligente é plenamente recompensado; bens adquiridos por fraude vão murchando, mas quem os junta pelo trabalho perseverante vê o patrimônio crescer; a esperança adiada adoece o coração, mas o desejo realizado é árvore de vida; quem anda com os sábios torna-se sábio, mas o companheiro de tolos acaba prejudicado.',
    exposition: 'O capítulo 13 aborda a dinâmica de longo prazo no desenvolvimento pessoal e financeiro. O texto desmantela a ilusão do enriquecimento instantâneo e enfatiza o poder formativo das companhias: a sabedoria é contagiosa e se desenvolve na convivência com pessoas maduras, prudentes e focadas no bem.',
    life_application: 'Escolha suas amizades e parcerias com critério, buscando a convivência com pessoas sábias e maduras. Construa seus projetos com disciplina e perseverança, fugindo de propostas de enriquecimento fácil ou atalhos desonestos.',
  },
  {
    book: 'Provérbios',
    chapter: 14,
    section_order: 1,
    section_title: 'A Construção Prudente do Lar e o Caminho Enganoso: A Mansidão que Salva e o Amparo ao Aflito',
    verse_range: '1-35',
    biblical_text: 'A mulher sábia edifica a sua casa, mas a insensata a derruba com as próprias mãos; onde não há bois o celeiro fica limpo, mas a força do boi traz abundância de colheitas; há caminhos que ao ser humano parecem retos, mas cujo fim desemboca em destruição; o ingênuo acredita em tudo o que ouve, enquanto o prudente examina com cuidado seus passos; quem tem paciência demonstra grande entendimento, mas o precipitado exibe a sua tolice; o coração sereno é a vida do corpo, enquanto a inveja corrompe os ossos; quem oprime o pobre insulta o seu Criador, mas quem se compadece do necessitado O honra.',
    exposition: 'Provérbios 14 analisa o discernimento crítico necessário para a preservação das instituições fundamentais: a família e a sociedade. A advertência sobre o caminho aparentemente correto alerta contra o autoengano moral, enquanto a relação com o pobre é apresentada como termômetro da reverência autêntica devida a Deus.',
    life_application: 'Edifique o seu lar e as suas relações com paciência, sabedoria e serenidade. Não tome decisões importantes levado por impressões superficiais; examine os fatos com prudência e exerça compaixão ativa para com os mais necessitados.',
  },
  {
    book: 'Provérbios',
    chapter: 15,
    section_order: 1,
    section_title: 'A Resposta Serena e o Olhar Divino em Todo Lugar: O Banquete de Amor e a Oração dos Retos',
    verse_range: '1-33',
    biblical_text: 'A resposta calma desvia a fúria, mas a palavra ríspida acende a indignação; os olhos do Senhor estão em todos os lugares, vigiando tanto os maus quanto os bons; a língua saudável é árvore de vida, mas a perversidade quebra o espírito; melhor é o pouco com o temor do Senhor do que grande riqueza acompanhada de intranquilidade; melhor é um prato de legumes onde há amor do que boi gordo com ressentimentos; planos falham pela ausência de conselho, mas firmam-se na multidão de conselheiros; a oração do homem justo agrada profundamente a Deus; o temor do Senhor é a instrução da sabedoria, e a humildade antecede a honra.',
    exposition: 'O capítulo 15 destaca o clima emocional das relações humanas e a onipresença avaliadora de Deus. A primazia dada à paz doméstica sobre o luxo material demonstra que o bem-estar psicológico e moral decorre da mansidão comunicativa, da busca por bons conselhos e de um coração reverente e humilde.',
    life_application: 'Responda com calma em momentos de atrito, desarmando tensões com serenidade e equilíbrio. Priorize a paz e a harmonia em seu ambiente acima do acúmulo material e busque a orientação de pessoas experientes antes de grandes projetos.',
  },
  {
    book: 'Provérbios',
    chapter: 16,
    section_order: 1,
    section_title: 'A Soberania Divina e o Governo dos Passos: A Queda do Orgulhoso e o Domínio Próprio',
    verse_range: '1-33',
    biblical_text: 'Ao ser humano pertence fazer planos no coração, mas a resposta da língua vem do Senhor; todos os caminhos do homem são puros aos seus próprios olhos, mas o Senhor pesa os motivos íntimos; confia ao Senhor as tuas obras e os teus pensamentos serão estabelecidos; o orgulho precede a destruição e a arrogância antecede a queda; melhor é ser humilde de espírito entre os mansos do que repartir despojos com os soberbos; o homem prudente no falar atrai entendimento e a doçura nos lábios aumenta o poder de instruir; melhor é quem controla o seu gênio do que o guerreiro que toma uma cidade fortificada; lança-se a sorte, mas a decisão final procede do Senhor.',
    exposition: 'Provérbios 16 é um dos pilares teológicos do livro, articulando a soberania providencial de Deus e a responsabilidade humana. O texto adverte severamente contra a cegueira da autossuficiência moral, ressaltando o autocontrole emocional e a doçura na comunicação como virtudes superiores à mera força militar ou política.',
    life_application: 'Consagre seus projetos a Deus e examine com sinceridade as motivações reais do seu coração. Fuja da arrogância, cultive o autocontrole em situações desafiadoras e conduza suas conversas com serenidade e clareza.',
  },
  {
    book: 'Provérbios',
    chapter: 17,
    section_order: 1,
    section_title: 'O Pedaço Seco de Pão em Paz e o Crisol dos Corações: O Amigo de Todo Tempo e a Sabedoria no Silêncio',
    verse_range: '1-28',
    biblical_text: 'Melhor é um pedaço seco de pão partilhado em paz do que casa cheia de banquetes com contendas; o crisol é para a prata e o forno para o ouro, mas o Senhor prova as intenções do coração; quem zomba do pobre escarnece do seu Criador e quem festeja a desgraça alheia não escapará de prestar contas; quem perdoa a ofensa cultiva a amizade, mas quem remói o assunto separa amigos íntimos; em todo o tempo ama o amigo autêntico, e na angústia nasce o irmão; iniciar uma briga é como abrir comportas de represa, logo deve-se encerrar a contenda antes que ela se espalhe; até o insensato se passa por sábio quando se cala e por prudente quando cerra os lábios.',
    exposition: 'O capítulo 17 concentra-se no valor da estabilidade relacional e na sabedoria da contenção verbal. A amizade sólida e o perdão consciente funcionam como antídotos contra a corrosão social, enquanto a prudência no calar é apresentada como discernimento protetivo fundamental para conter conflitos destrutivos.',
    life_application: 'Seja um amigo leal e prestativo tanto nos momentos bons quanto nas horas de dificuldade. Perdoe desacertos, evite alimentar discussões inúteis e exercite a prudência de ouvir mais e falar na medida certa.',
  },
  {
    book: 'Provérbios',
    chapter: 18,
    section_order: 1,
    section_title: 'O Perigo do Isolamento Egoísta e a Torre Forte do Nome Divino: O Poder da Língua para a Vida ou Morte',
    verse_range: '1-24',
    biblical_text: 'Quem se isola busca seus próprios interesses e opõe-se à verdadeira sabedoria; o insensato não tem prazer no discernimento, mas apenas em expor sua opinião superficial; o nome do Senhor é torre forte e inabalável para onde o justo corre e encontra refúgio seguro; a riqueza do homem abastado funciona em sua imaginação como muralha inexpugnável; antes da queda o coração se eleva, mas a humildade precede o reconhecimento; quem responde antes de ouvir comete tolice e passa vergonha; a morte e a vida residem no poder da língua e quem a ama colherá os seus frutos; quem encontra uma boa esposa acha algo excelente e alcança o favor divino; há amigo mais chegado do que um irmão.',
    exposition: 'Provérbios 18 diagnostica as patologias da arrogância comunicativa e do individualismo isolacionista. Em contrapartida à falsa segurança do patrimônio econômico, o nome de Deus é revelado como o refúgio autêntico e definitivo, advertindo sobre a responsabilidade solene da linguagem, que possui capacidade de edificar ou destruir destinos.',
    life_application: 'Não se feche em posturas individualistas nem tire conclusões precipitadas antes de ouvir todas as partes com atenção. Faça do Senhor o seu refúgio principal e use suas palavras com responsabilidade, semeando vida e esperança ao seu redor.',
  },
  {
    book: 'Provérbios',
    chapter: 19,
    section_order: 1,
    section_title: 'A Integridade na Pobreza e a Pressa Perigosa: O Propósito Permanente do Senhor e a Compaixão ao Indigente',
    verse_range: '1-29',
    biblical_text: 'Melhor é o pobre que anda em integridade do que o homem de lábios perversos e tolo; agir sem conhecimento não é bom e quem se apressa com os pés comete tropeços; a própria insensatez do homem desvia o seu caminho, mas o seu coração se queixa contra o Senhor; as posses atraem muitos colegas, mas o necessitado é abandonado até pelo amigo; quem se compadece do fraco empresta ao Senhor, que lhe pagará com generosidade; disciplina teu filho enquanto há esperança; muitos são os propósitos no coração do ser humano, mas o plano soberano de Deus permanecerá firme; o temor do Senhor conduz à vida plena e o homem descansa livre do mal.',
    exposition: 'O capítulo 19 conecta a integridade moral à soberania divina sobre as fragilidades e planos humanos. A advertência contra o impulso cego desmistifica a pressa inconsequente, enquanto o cuidado com o necessitado é elevado ao estatuto de ato de serviço prestado diretamente a Deus, assegurando a retribuição justa da providência.',
    life_application: 'Mantenha a honestidade mesmo em períodos de aperto financeiro e evite decisões precipitadas tomadas no calor do momento. Confie que a vontade de Deus prevalecerá e seja solidário com os mais vulneráveis, sabendo que o Senhor valoriza a sua generosidade.',
  },
  {
    book: 'Provérbios',
    chapter: 20,
    section_order: 1,
    section_title: 'O Engano das Bebidas e as Águas Profundas do Coração: A Fuga das Contendas e a Lâmpada da Consciência',
    verse_range: '1-30',
    biblical_text: 'O vinho é escarnecedor e a bebida forte turbulenta, e quem se deixa enganar por eles não é sábio; honroso é para o homem afastar-se de disputas, mas o tolo precipita-se em brigas; o preguiçoso não ara a terra por causa do frio e na época da colheita mendiga sem nada achar; os propósitos no coração humano são como águas profundas, mas o homem de discernimento sabe como extraí-los; o justo caminha na sua integridade e abençoados são seus filhos depois dele; dois tipos de pesos e medidas enganosas são detestados por Deus; até a criança dá-se a conhecer pelos seus atos; a lâmpada do Senhor sonda o espírito humano e esquadrinha o íntimo da alma.',
    exposition: 'Provérbios 20 aborda o autocontrole, a retidão nos costumes e o autoconhecimento sob o olhar de Deus. O texto analisa a profundidade das motivações psicológicas humanas e a dignidade do trabalho regular, estabelecendo a consciência moral como uma lâmpada divina que examina as intenções mais recônditas do caráter.',
    life_application: 'Foque na sobriedade de mente e fuja de discussões desnecessárias que apenas desgastam as relações. Trabalhe com diligência na estação certa e cuide da sua integridade, sabendo que Deus sonda os pensamentos e motivações mais íntimos do seu ser.',
  },
  {
    book: 'Provérbios',
    chapter: 21,
    section_order: 1,
    section_title: 'O Coração do Rei nas Mãos de Deus e o Valor da Justiça: O Plano Prudente e o Cavalo da Batalha',
    verse_range: '1-31',
    biblical_text: 'Como ribeiros de águas correntes, o coração do governante está nas mãos do Senhor, que o inclina para onde Lhe apraz; praticar a justiça e o juízo reto é mais aceitável a Deus do que sacrifícios rituais vazios; os planos do homem diligente conduzem certamente à abundância, mas a pressa desmedida resulta em carência; quem tapa os ouvidos ao clamor do pobre também clamará e não será atendido; o homem prudente acumula preciosos tesouros e reservas, mas o insensato devora tudo o que ganha; quem segue a justiça e a lealdade achará vida, retidão e honra; prepara-se o cavalo para o dia do combate, mas a vitória definitiva pertence unicamente ao Senhor.',
    exposition: 'O capítulo 21 contrasta a superficialidade do ritualismo formal com a exigência divina de justiça distributiva e misericórdia cotidiana. O equilíbrio prático manifesta-se na economia doméstica (poupança prudente contra consumo desenfreado) e na segurança pública: a preparação técnica dos meios humanos é dever legítimo, mas o sucesso e a vitória procedem exclusivamente da providência celestial.',
    life_application: 'Priorize atitudes justas e éticas em vez de aparências exteriores de religiosidade. Planeje suas finanças com prudência, poupando para o futuro, e prepare suas tarefas com esmero, confiando a vitória definitiva nas mãos de Deus.',
  },
  {
    book: 'Provérbios',
    chapter: 22,
    section_order: 1,
    section_title: 'O Bom Nome Acima das Riquezas e a Formação da Infância: A Visão do Perigo e as Trinta Sentenças Sábias',
    verse_range: '1-29',
    biblical_text: 'Mais vale o bom nome e a boa reputação do que grandes riquezas, e a estima sincera é melhor do que a prata e o ouro; o rico e o pobre encontram-se juntos, pois o Senhor é o Criador de ambos; o prudente enxerga o perigo de longe e protege-se, mas os inexperientes avançam e sofrem as consequências; o galardão da humildade e do temor do Senhor são riquezas, honra e vida; ensina a criança no caminho em que deve andar, e mesmo quando envelhecer não se desviará dele; o rico domina sobre o pobre e o que toma emprestado torna-se servo do credor; quem tem olhos benevolentes será abençoado, pois reparte do seu pão com o indigente; não removas os marcos limites antigos; vês um homem perito e diligente em sua profissão? Perante governantes ele estará e não diante de gente sem destaque.',
    exposition: 'Provérbios 22 encerra a primeira grande coleção salomônica e introduz \'os preceitos dos sábios\'. O texto reafirma a igualdade ontológica de todos os seres humanos perante o Criador, consagra o valor da educação inicial da infância e alerta sobre a servidão das dívidas financeiras, exaltando a competência profissional como caminho legítimo de honra e utilidade pública.',
    life_application: 'Zele pela sua reputação e por um nome limpo acima de ganhos financeiros rápidos. Eduque seus filhos e lidere sua equipe pelo exemplo correto, evite dívidas sufocantes e aprimore com excelência as suas habilidades profissionais.',
  },
];

// 2. Criação da Tabela e Índices (caso não existam)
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
  WHERE (book = 'Provérbios' OR book = 'Proverbios') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Provérbios' OR book = 'Proverbios'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Provérbios' OR book = 'Proverbios' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Provérbios 10 a 22 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Provérbios: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Provérbios: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
