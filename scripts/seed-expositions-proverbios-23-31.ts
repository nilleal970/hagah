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
    chapter: 23,
    section_order: 1,
    section_title: 'A Sobriedade perante os Poderosos e o Apego à Verdade: A Moderação dos Desejos e o Laço da Embriaguez',
    verse_range: '1-35',
    biblical_text: 'Instrui sobre a moderação e autocontrole ao assentar-se à mesa de governantes, não cobiçando iguarias enganosas; adverte contra o desgaste obsessivo pelo enriquecimento, pois as riquezas criam asas e voam como águia rumo ao céu; exorta a comprar a verdade, a sabedoria e o discernimento sem jamais vendê-los; pede a entrega filial do coração: \'Dá-me, filho meu, o teu coração, e olhem os teus olhos para os meus caminhos\'; traça o retrato dramático do alcoólatra escravizado pelo vício, que sofre dores e feridas sem causa, advertindo contra o fascínio inicial do vinho que morde como serpente.',
    exposition: 'Provérbios 23 combina conselhos de etiqueta ética em ambientes de poder com severas advertências contra desregramentos físicos e patrimoniais. A recomendação de adquirir a verdade a qualquer custo e nunca negociá-la estabelece a primazia dos valores eternos sobre apetites efêmeros e ilusões de status.',
    life_application: 'Exercite moderação e sobriedade em seus hábitos e ambições materiais. Proteja sua saúde física e emocional, dedicando o coração aos princípios duradouros da Palavra e fugindo de qualquer vício que degrade a sua lucidez.',
  },
  {
    book: 'Provérbios',
    chapter: 24,
    section_order: 1,
    section_title: 'A Casa Edificada com Prudência e o Socorro aos Fracos: O Campo do Preguiçoso e a Queda do Justo',
    verse_range: '1-34',
    biblical_text: 'Com a sabedoria edifica-se a casa e com o discernimento ela se consolida, enchendo-se seus cômodos de tesouros preciosos; o sábio tem mais poder que o homem forte e as conquistas firmam-se na multidão de conselheiros; se te mostrares frouxo no dia da angústia, pequena será a tua força; ordena resgatar os que estão sendo levados para a morte sem alegar desconhecimento perante Aquele que pesa os corações; o justo pode cair sete vezes, mas se levantará, enquanto o ímpio tropeça na calamidade; não festeje a queda do seu adversário; descreve o campo do homem preguiçoso tomado por urtigas e muros quebrados pela falta de diligência.',
    exposition: 'O capítulo 24 fecha a série dos preceitos dos sábios enfatizando a responsabilidade social e a perseverança moral. A recusa expressa de alegar ignorância diante do sofrimento de inocentes transforma a ética bíblica em compromisso ativo de justiça, enquanto a resiliência do justo que se levanta de sucessivas quedas atesta a força sustentadora da graça.',
    life_application: 'Não se omita perante necessidades reais de pessoas ao seu redor nem justifique inação com desculpas confortáveis. Mantenha a disciplina no trabalho diário e, mesmo diante de eventuais tropeços ou crises, levante-se com fé para seguir em frente.',
  },
  {
    book: 'Provérbios',
    chapter: 25,
    section_order: 1,
    section_title: 'A Sabedoria Transcrita pelos Homens de Ezequias: A Modéstia perante o Rei e as Maçãs de Ouro',
    verse_range: '1-28',
    biblical_text: 'Início dos provérbios de Salomão copilados pelos escribas do rei Ezequias; glória de Deus é encobrir as coisas, mas a honra dos governantes é esquadrinhá-las com rigor; afasta a escória da prata e sairá vaso útil ao refinador; adverte contra a autopromoção diante de autoridades, preferindo ser convidado a subir a ser humilhado perante nobres; como maçãs de ouro em salvas de prata é a palavra dita a seu tempo; quem visita com excesso a casa do vizinho gera enfado; quem não sabe controlar o próprio gênio é como cidade arrombada e sem muralhas de proteção.',
    exposition: 'Provérbios 25 inaugura a coleção preservada durante o renascimento cultural e espiritual sob Ezequias. O texto enfatiza a modéstia protocolar e a contenção social: a comunicação oportuna é comparada a obras de arte preciosas, enquanto o indivíduo sem domínio próprio é desmascarado como um território vulnerável e desprotegido.',
    life_application: 'Aja com humildade genuína, deixando que outros reconheçam seu valor em vez de buscar autopromoção. Escolha o momento certo para falar, respeite os limites do espaço alheio e exercite o domínio próprio para resguardar a sua estabilidade.',
  },
  {
    book: 'Provérbios',
    chapter: 26,
    section_order: 1,
    section_title: 'O Retrato do Tolo, do Preguiçoso e do Mexeriqueiro: A Brasa que Acende a Contenda e a Falsidade Desfeita',
    verse_range: '1-28',
    biblical_text: 'Como neve no verão e chuva na colheita, assim a honra não convém ao tolo; a maldição sem motivo legítimo não encontra pouso; ensina o duplo cuidado ao lidar com a insensatez para não se igualar a ela nem permitir que ela se considere sábia; o preguiçoso diz haver um leão no caminho para não sair de casa e vira-se na cama como a porta em seus gonzos, sendo em sua imaginação mais sábio que sete conselheiros prudentes; quem se intromete em briga alheia é como quem agarra cão pelas orelhas; sem lenha o fogo se apaga, e sem difamador cessa a contenda; quem cava uma cova nela mesma cairá.',
    exposition: 'O capítulo 26 traça perfis comportamentais perspicazes com ironia pedagógica. A inércia cômica do preguiçoso e a toxicidade do mexeriqueiro demonstram que as crises interpessoais alimentam-se da comunicação dissimulada: quando o combustível da intriga é cortado, a paz comunitária é prontamente restaurada.',
    life_application: 'Evite intrometer-se em discussões que não lhe dizem respeito e recuse alimentar conversas tóxicas ou boatos. Rompa a espiral de fofocas na sua convivência, agindo com iniciativa e bom senso prático.',
  },
  {
    book: 'Provérbios',
    chapter: 27,
    section_order: 1,
    section_title: 'A Incerteza do Amanhã e a Riqueza do Afeto Sincero: O Ferro que Afia o Ferro e o Cuidado com o Rebanho',
    verse_range: '1-27',
    biblical_text: 'Não te glories do dia de amanhã, pois ignoras o que ele trará; seja outro a louvar-te e não a tua própria boca; leais e proveitosas são as feridas feitas pelo amigo sincero, mas enganosos são os beijos do inimigo; o homem farto despreza o mel, mas ao faminto todo amargo é doce; como o ferro afia o ferro, assim o homem aprimora o convívio com o seu próximo; como a água reflete o rosto, assim o coração reflete o ser humano; exorta a conhecer bem o estado das próprias ovelhas e cuidar com zelo dos rebanhos, pois riquezas não duram para sempre e a terra bem cuidada assegura vestimenta e alimento ao lar.',
    exposition: 'Provérbios 27 examina a autenticidade dos vínculos humanos e a sabedoria da administração patrimonial previdente. A clássica imagem do atrito mútuo entre lâminas de ferro ilustra o valor insubstituível da amizade franca e desafiadora, enquanto a parábola agropastoril recorda que a sustentabilidade da família exige atenção contínua e zelo diligente.',
    life_application: 'Valorize amigos verdadeiros que têm a coragem de corrigi-lo com respeito e amor. Cuide atentamente do seu trabalho, das suas ferramentas e das finanças sob sua responsabilidade, garantindo sustento e estabilidade duradoura.',
  },
  {
    book: 'Provérbios',
    chapter: 28,
    section_order: 1,
    section_title: 'A Audácia do Justo e a Confissão das Faltas: A Ganância que Arruína e o Andar em Segurança',
    verse_range: '1-28',
    biblical_text: 'O perverso foge sem que ninguém o persiga, mas o justo é corajoso e destemido como o leão; por causa da transgressão de uma terra multiplicam-se os seus chefes, mas pela liderança sensata ela se consolida; quem desvia os ouvidos para não ouvir a lei, até a sua oração torna-se detestável; quem encobre as suas transgressões jamais prosperará, mas o que as confessa e abandona alcançará misericórdia; quem confia em si mesmo é insensato, mas quem caminha com sabedoria escapa do perigo; o homem apressado em enriquecer não ficará impune e traz desolação sobre si; quem dá aos pobres não terá falta, mas quem fecha os olhos acumulará maldições.',
    exposition: 'O capítulo 28 analisa o impacto das escolhas éticas na estabilidade política e no bem-estar pessoal. A célebre sentença sobre a confissão e abandono do erro define a dinâmica bíblica da restauração moral: a prosperidade autêntica exige transparência diante de Deus, contrapondo a coragem serena da integridade à paranoia crônica da culpa encoberta.',
    life_application: 'Pratique a honestidade e a transparência em suas atitudes, reconhecendo prontamente seus erros e buscando repará-los. Confie na sabedoria de Deus para guiar seus passos e seja generoso no cuidado com os menos favorecidos.',
  },
  {
    book: 'Provérbios',
    chapter: 29,
    section_order: 1,
    section_title: 'O Povo sob o Governo Justo e o Perigo do Laço Humano: A Visão da Lei e a Humildade que Honra',
    verse_range: '1-27',
    biblical_text: 'O homem que endurece a cerviz perante frequentes repreensões será quebrantado de repente sem remédio; quando os justos governam o povo se alegra, mas quando o ímpio domina o povo geme; o governante que dá ouvidos a palavras mentirosas terá servos perversos; se não há visão e ensino da lei o povo se corrompe, mas feliz é quem obedece aos mandamentos; vês um homem precipitado em suas palavras? Mais esperança há para o tolo do que para ele; o orgulho do indivíduo o abaterá, mas o humilde de espírito obterá honra; o temor dos homens arma laços perigosos, mas quem confia no Senhor estará seguro.',
    exposition: 'Provérbios 29 encerra os provérbios salomônicos compilados sob Ezequias articulando justiça política e estabilidade social. A afirmação de que a nação perece sem direção moral fundamenta a necessidade da instrução divina na vida cívica, enquanto a denúncia do medo da opinião humana ressalta a independência corajosa daqueles que ancoram sua confiança exclusivamente em Deus.',
    life_application: 'Não se curve diante do medo da reprovação de terceiros nem comprometa seus princípios para agradar pessoas. Lidere com empatia e integridade no seu raio de atuação, mantendo fidelidade aos preceitos corretos.',
  },
  {
    book: 'Provérbios',
    chapter: 30,
    section_order: 1,
    section_title: 'As Sentenças e Enigmas de Agur: A Oração do Equilíbrio e as Maravilhas da Criação',
    verse_range: '1-33',
    biblical_text: 'Palavras de Agur, filho de Jaque; confessa com modéstia extrema sua pequenez humana diante do Deus transcendente que segura os ventos nos punhos e amarra as águas na capa; toda palavra de Deus é pura e Ele é escudo para quem nEle se refugia; pede duas dádivas antes de morrer: afastar a falsidade e não receber nem pobreza extrema nem riqueza excessiva, mas o pão necessário para não renegar a Deus na fartura nem furtar na indigência; cataloga sentenças numéricas: gerações corrompidas, insaciáveis da terra, maravilhas inexplicáveis (o caminho da águia no ar, da cobra na rocha, do navio no mar e do homem com a mulher), os seres diminutos mas sábios (formigas, lebres, gafanhotos e lagartixas) e os de porte majestoso.',
    exposition: 'Provérbios 30 introduz a coleção singular de Agur com uma profunda teologia da humildade epistêmica. A clássica \'Oração de Agur\' é um monumento bíblico ao equilíbrio econômico sustentável: a busca consciente pela mediania previne tanto a apostasia do orgulho materialista quanto a desesperança induzida pela miséria degradante.',
    life_application: 'Busque a sobriedade e o contentamento em suas finanças diárias, agradecendo pelo sustento e evitando extremos nocivos. Observe com humildade as lições de prudência presentes na criação de Deus para conduzir seus projetos com maturidade.',
  },
  {
    book: 'Provérbios',
    chapter: 31,
    section_order: 1,
    section_title: 'Os Conselhos ao Rei Lemuel e o Elogio da Mulher Virtuosa: A Voz dos Mudos e a Coroa da Sabedoria',
    verse_range: '1-31',
    biblical_text: 'Palavras de Lemuel, rei de Massá, ensinadas por sua mãe; instrui o governante a não gastar sua força na devassidão nem cometer excessos com bebidas fortes para não esquecer os direitos dos aflitos; ordena: \'Abre a tua boca a favor do mudo, pela causa de todos os desamparados; julga com equidade e defende os direitos do pobre e necessitado\'; segue-se o monumental poema acróstico sobre a mulher de valor e integridade: seu valor excede ao de joias preciosas, o coração do marido confia plenamente nela, trabalha de bom grado com as mãos, negocia propriedades, cuida de sua casa, estende as mãos ao necessitado, reveste-se de força e dignidade e sorri perante o futuro; fala com sabedoria e instrução de bondade; seus filhos se levantam e a chamam bem-aventurada e seu marido a louva; \'enganosa é a graça e vã a formosura, mas a mulher que teme ao Senhor será elogiada\'.',
    exposition: 'Provérbios 31 encerra o livro com perfeição literária e teológica em dois quadros complementares: a vocação régia em defesa dos destituídos de voz e o poema acróstico (22 letras do alfabeto hebraico) da mulher valorosa. Esta figura estelar não é mera administradora doméstica, mas modelo supremo da Sabedoria aplicada à economia, à liderança, à filantropia e à vida familiar alicerçada no temor do Senhor.',
    life_application: 'Use sua voz, posição e recursos para defender e amparar aqueles que não podem se proteger sozinhos. Valorize o caráter, a diligência prática e o temor a Deus acima de aparências superficiais, construindo um legado de integridade que abençoe as futuras gerações.',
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

console.log(`\n🎉 Seed de Provérbios 23 a 31 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Provérbios: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Provérbios: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
