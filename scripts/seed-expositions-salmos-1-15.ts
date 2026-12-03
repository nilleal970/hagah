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
    chapter: 1,
    section_order: 1,
    section_title: 'Os Dois Caminhos: A Árvore Junto às Águas e a Palha Dispersada pelo Vento',
    verse_range: '1-6',
    biblical_text: 'O poema inaugural contrasta a trajetória do justo com a do ímpio; o homem bem-aventurado não segue conselhos ímpios nem se detém com escarnecedores, mas tem seu prazer na Lei do Senhor meditando dia e noite; assemelha-se a uma árvore fértil e verdejante junto a correntes de águas; em contrapartida, os malfeitores são como a palha seca levada pelo vento, incapazes de subsistir no juízo solene.',
    exposition: 'O Salmo 1 atua como o portal sapiencial e canônico de todo o Saltério: a existência humana é definida pela escolha fundamental entre dois rumos éticos e espirituais. A árvore frondosa plantada deliberadamente junto a canais de irrigação perpétua simboliza a vida sustentada pela instrução divina diária, enquanto a metáfora da palha denuncia a esterilidade e instabilidade do caminho perverso.',
    life_application: 'Nutra a sua mente e coração diariamente com as Escrituras Sagradas. Não se deixe moldar por padrões desonestos ou conversas cínicas; lance raízes profundas na comunhão com Deus e viva de forma estável e frutífera.',
  },
  {
    book: 'Salmos',
    chapter: 2,
    section_order: 1,
    section_title: 'O Decreto Soberano no Monte Sião: O Rei Ungido e a Submissão das Nações',
    verse_range: '1-12',
    biblical_text: 'As nações conspiram e os governantes conspiram contra o Senhor e contra Seu Ungido tentando romper seus laços; o Criador nos céus ri com desprezo perante a presunção humana e proclama que estabeleceu Seu Rei sobre o Seu santo monte Sião; concede-Lhe os confins da terra como herança; o poema conclui exortando reis e magistrados a prestarem homenagem leal ao Filho sob pena de perecerem, declarando felizes todos os que nEle se refugiam.',
    exposition: 'O Salmo 2 é o grande portal messiânico do Saltério, estabelecendo que a história humana caminha sob a regência do Rei entronizado por Deus. O contraste entre o tumulto das rebeliões imperiais e a serenidade do Deus que reina revela a total futilidade de qualquer resistência armada ou ideológica contra o domínio redentor do Messias.',
    life_application: 'Renda homenagem reverente e sincera autoridade de Jesus Cristo em todas as áreas da sua vida. Reconheça que as pretensões de autonomia desprovidas de Deus fracassam, e encontre refúgio seguro sob o senhorio do Filho.',
  },
  {
    book: 'Salmos',
    chapter: 3,
    section_order: 1,
    section_title: 'A Confiança na Fuga de Absalão: O Escudo Protetor e o Sono da Paz',
    verse_range: '1-8',
    biblical_text: 'Davi clama perante a multiplicação dos adversários durante a rebelião de seu filho Absalão, confrontando as zombarias de que não há salvação para ele em Deus; declara com firmeza que o Senhor é o seu escudo, sua glória e o que exalta a sua cabeça; assegura que clama em alta voz e é ouvido do santo monte; deita-se, dorme em paz e acorda protegido pelo sustento de Deus, conclamando o Senhor a ferir seus inimigos e derramar bênção sobre o povo.',
    exposition: 'O Salmo 3 inaugura os salmos biográficos davídicos com um testemunho de serenidade em meio à crise familiar e política mais aguda. O ato de deitar e dormir tranquilamente enquanto milhares cercam o acampamento expressa o descanso da alma que transferiu a responsabilidade da vitória e da preservação para a fidelidade incondicional de Deus.',
    life_application: 'Não perca o sono nem se deixe paralisar pelo desespero quando adversidades ou traições se acumularem contra você. Entregue suas aflições ao Senhor, sabendo que Ele é o seu escudo presente e a fonte de repouso seguro para a sua alma.',
  },
  {
    book: 'Salmos',
    chapter: 4,
    section_order: 1,
    section_title: 'A Oração Vespertina: A Luz do Rosto de Deus e a Alegria que Supera o Trigo e o Vinho',
    verse_range: '1-8',
    biblical_text: 'Davi implora socorro ao Deus de sua justiça, que no aperto lhe deu largueza; adverte os poderosos contra amarem a vaidade e buscarem a mentira, lembrando que o Senhor separa o piedoso para Si; orienta a tremer sem pecar, consultando o coração no leito e silenciando; conclui afirmando que a alegria depositada por Deus em seu íntimo é maior do que a fartura de cereal e vinho novo, deitando-se em paz para dormir em segurança.',
    exposition: 'A liturgia da noite expressa o discernimento de que a verdadeira paz interior não brota do acúmulo material ou da ausência de tensões sociais. O chamado ao recolhimento silencioso na cama com sacrifícios de justiça ensina que a cura das angústias requer autoexame honesto perante a luz compassiva da face de Deus.',
    life_application: 'Cultive o hábito de acalmar sua mente e examinar suas atitudes no silêncio da noite antes de descansar. Valorize a paz espiritual concedida por Deus, que enche o coração de alegria autêntica muito além de qualquer ganho material transitório.',
  },
  {
    book: 'Salmos',
    chapter: 5,
    section_order: 1,
    section_title: 'A Súplica Matutina: A Repulsa à Impiedade e a Entrada no Santuário pela Abundância da Graça',
    verse_range: '1-12',
    biblical_text: 'Pela manhã Davi apresenta sua oração e vigia; declara que Deus não Se compraz na maldade nem acolhe arrogantes, detestando os que praticam fraude e mentira; afirma que só entra na Casa de Deus pela multidão da Sua misericórdia e ali adora com temor reverente; pede guia seguro por causa dos espiões, descrevendo a garganta dos ímpios como sepulcro aberto; celebra a proteção divina que cobre o justo como um escudo amplo.',
    exposition: 'O poema define a disciplina da devoção ao alvorecer como postura vigilante do guerreiro da fé. O contraste entre a hipocrisia lisonjeira dos perversos e a admissão do salmista no santuário \'pela multidão da tua misericórdia\' ressalta que o acesso à comunhão celestial é fruto exclusivo da graça benevolente, e não de mérito humano.',
    life_application: 'Comece o seu dia consagrando os primeiros pensamentos e decisões ao Senhor em oração vigilante. Aproxime-se de Deus com humildade e gratidão pela Sua graça, buscando a Sua proteção para afastar enganos e ciladas da sua rotina.',
  },
  {
    book: 'Salmos',
    chapter: 6,
    section_order: 1,
    section_title: 'O Primeiro Salmo Penitencial: As Lágrimas no Leito, a Alma Abalada e a Oração Atendida',
    verse_range: '1-10',
    biblical_text: 'Davi suplica que o Senhor não o repreenda em Sua ira nem o castigue em Seu furor; clama por piedade sentindo seus ossos abalados e sua alma perturbada até o limite; questiona até quando terá de esperar e argumenta que no túmulo não há memória de Deus; declara-se esgotado pelo gemido contínuo, banhando sua cama de lágrimas noite após noite; o pranto converte-se em triunfo repentino ao declarar que o Senhor ouviu a voz do seu choro e acolheu sua petição.',
    exposition: 'Primeiro dos sete salmos penitenciais tradicionais, o Salmo 6 mergulha na correlação profunda entre a angústia da culpa interior, a enfermidade psicossomática e o temor do afastamento de Deus. A súbita virada no versículo final atesta o poder da súplica quebrantada: as lágrimas atuam como linguagem expressiva acolhida pelo coração compassivo do Criador.',
    life_application: 'Quando falhar ou se sentir esmagado pelo peso da fraqueza, derrame suas lágrimas diante de Deus sem reservas. O arrependimento sincero abre caminho para o perdão restaurador do Senhor, renovando a esperança mesmo nas horas mais escuras.',
  },
  {
    book: 'Salmos',
    chapter: 7,
    section_order: 1,
    section_title: 'O Clamor da Consciência Limpa: O Justo Juiz e a Flecha que Retorna contra o Perverso',
    verse_range: '1-17',
    biblical_text: 'Davi busca refúgio contra perseguidores ferozes semelhantes a leões; faz imprecação condicional afirmando que, se cometeu iniquidade ou pagou o bem com o mal, que o adversário pise sua vida em terra; apela para o julgamento universal do Deus que sonda mentes e corações; descreve a dinâmica do malfeitor que concebe dor, gera malícia e cava uma cova na qual ele próprio cai; encerra rendendo graças ao Senhor conforme Sua justiça.',
    exposition: 'O poema é uma oração jurídica fundamentada na sinceridade da consciência perante calúnias levantadas por inimigos. A imagem da cova escavada ilustra o princípio da justiça cósmica de retribuição: o pecado traz em si o germe da sua própria autodestruição, fazendo com que a malícia planejada contra terceiros ricocheteie sobre o próprio artífice.',
    life_application: 'Guarde a sua conduta com retidão e integridade irrepreensíveis. Quando for alvo de fofocas ou acusações infundadas, entregue sua causa ao Justo Juiz e mantenha a serenidade, sabendo que a verdade prevalecerá no tempo certo.',
  },
  {
    book: 'Salmos',
    chapter: 8,
    section_order: 1,
    section_title: 'A Majestade nos Céus e a Dignidade Humana: A Coroa de Glória e o Louvor dos Pequeninos',
    verse_range: '1-9',
    biblical_text: 'Davi celebra a glória excelente do nome do Senhor em toda a terra, cuja majestade foi exposta acima dos céus; da boca dos pequeninos e lactentes o Criador suscita força para emudecer o inimigo; ao contemplar a imensidão dos céus, a lua e as estrelas estabelecidas pelos dedos divinos, o poeta indaga o que é o homem mortal para que Deus dele Se lembre; reconhece que foi coroado de honra e constituído para dominar sobre todas as obras da criação.',
    exposition: 'O Salmo 8 é um monumento lírico à antropologia bíblica e à majestade divina: a pequenez cósmica do ser humano não o relega à insignificância, mas serve de pano de fundo para a graça que o coroa com realeza e responsabilidade vicária sobre a terra. O texto assume dimensão messiânica plena no Novo Testamento com a glorificação definitiva de Cristo sobre todo o universo.',
    life_application: 'Contemple a grandeza e a harmonia do universo para manter o coração humilde diante de Deus. Reconheça a dignidade e a vocação nobre que o Criador lhe outorgou para cuidar do mundo e exercer influência benéfica ao seu redor.',
  },
  {
    book: 'Salmos',
    chapter: 9,
    section_order: 1,
    section_title: 'O Trono Estabelecido para o Juízo: A Memória dos Aflitos e o Refúgio no Oportuno da Tribulação',
    verse_range: '1-20',
    biblical_text: 'Davi louva de todo o coração narrando as maravilhas divinas e a retirada humilhada de seus adversários; afirma que o Senhor assenta-se eternamente em Seu trono julgando povos com perfeita equidade; o Senhor é baluarte alto para o oprimido e refúgio nas horas de aflição, não desamparando os que buscam o Seu nome; celebra que o clamor dos pobres não cai no esquecimento; pede que as nações gentílicas conheçam que não passam de meros seres mortais.',
    exposition: 'O Salmo 9 (que forma unidade alfabética acróstica com o Salmo 10 na tradição da Septuaginta) desenvolve a teologia do amparo incondicional aos fragilizados da história. A afirmação solene de que o necessitado não será esquecido para sempre desmascara a prepotência dos impérios terrenos, recordando que o poder militar e econômico não anula a autoridade moral do Juiz universal.',
    life_application: 'Nunca perca a esperança diante da aparente demora da justiça humana. Confie que Deus registra cada dor e necessidade dos humildes, agindo como refúgio fiel para aqueles que perseveram na fé.',
  },
  {
    book: 'Salmos',
    chapter: 10,
    section_order: 1,
    section_title: 'O Clamor contra o Opressor Arrogante: A Proteção do Órfão e a Fratura do Braço Perverso',
    verse_range: '1-18',
    biblical_text: 'O salmista questiona por que Deus permanece longe em tempos de angústia; descreve com precisão a arrogância do perverso que persegue o fraco, gaba-se de seus apetites e conclui em seu íntimo que Deus não vê nem requer contas; espreita nas aldeias para assaltar o desvalido como leão na cova; Davi clama para que o Senhor levante Sua mão em defesa do órfão; o poema encerra proclamando que o Senhor reina eternamente e fortalece o coração dos humildes.',
    exposition: 'O Salmo 10 diagnostica a raiz de toda a perversidade social: o ateísmo prático, isto é, a ilusão soberba de agir no mundo como se Deus não visse as injustiças cometidas. O salmista canaliza a indignação moral em oração corajosa, afirmando que a verdadeira realeza de Javé resplandece na defesa intransigente dos desamparados que não possuem voz terrena.',
    life_application: 'Não se deixe seduzir pela ilusão de impunidade deste mundo nem adote condutas egoístas. Permaneça atento à defesa e ao amparo dos necessitados, lembrando-se de que o Senhor julga com retidão todas as obras humanas.',
  },
  {
    book: 'Salmos',
    chapter: 11,
    section_order: 1,
    section_title: 'O Refúgio Inabalável no Senhor: O Olhar que Prova os Filhos dos Homens e os Alicerces Firmes',
    verse_range: '1-7',
    biblical_text: 'Davi confronta o conselho covarde que sugere fugir como pássaro para os montes porque os ímpios armam arcos nas trevas; responde à indagação angustiada sobre o que o justo pode fazer quando os alicerces são destruídos; proclama que o Senhor habita em Seu santo templo e tem Seu trono nos céus; Seus olhos examinam e Suas pálpebras provam a humanidade; choverá brasas de fogo e enxofre sobre os malfeitores, enquanto os retos contemplarão a Sua face radiante.',
    exposition: 'O Salmo 11 rejeita o escapismo e o derrotismo moral perante a desintegração das estruturas cívicas e sociais da terra. A resposta à ruína dos fundamentos visíveis é a fixação dos olhos no Templo celestial: quando as certezas terrenas colapsam, a soberania eterna de Deus permanece intacta, garantindo vindicação a quem ama a justiça.',
    life_application: 'Não ceda ao pânico nem abandone seus postos éticos quando as circunstâncias ao seu redor parecerem caóticas. Mantenha os olhos fitos na soberania de Deus e continue praticando o bem com serenidade e firmeza.',
  },
  {
    book: 'Salmos',
    chapter: 12,
    section_order: 1,
    section_title: 'O Clamor pela Lealdade Perdida: Os Lábios de Lisonja e a Palavra Refinada Sete Vezes',
    verse_range: '1-8',
    biblical_text: 'Davi clama por salvação constatando que os homens fiéis desaparecem da terra; as pessoas falam falsidades com lábios aduladores e coração dobre, dizendo que prevalecerão com suas línguas; o Senhor declara que Se levantará por causa da opressão dos pobres e do suspiro dos desamparados; o poeta contrasta a oratória mentirosa humana com a pureza das Escrituras: \'As palavras do Senhor são palavras puras, como prata refinada em fornalha de barro, purificada sete vezes\'; Deus guardará os Seus.',
    exposition: 'O Salmo 12 analisa a crise da comunicação e da verdade nas sociedades corrompidas, onde o cinismo e a lisonja tornam-se ferramentas de manipulação e poder. O antídoto infalível contra o discurso enganoso do mundo é a Palavra de Deus, celebrada por sua transparência imaculada e fidelidade comprovada em meio à degradação cultural.',
    life_application: 'Fale a verdade com transparência, sinceridade e amor, rejeitando falsidades e bajulações vazias. Ancore suas decisões e condutas na infalível Palavra do Senhor, que permanece imutável e pura em todas as eras.',
  },
  {
    book: 'Salmos',
    chapter: 13,
    section_order: 1,
    section_title: 'A Jornada da Angústia ao Júbilo: O Clamor até Quando e a Alegria na Salvação',
    verse_range: '1-6',
    biblical_text: 'Davi desabafa quatro vezes com a pungente pergunta: \'Até quando, Senhor?\'; questiona se será esquecido para sempre e até quando seu adversário se exaltará sobre ele; suplica que Deus atenda e ilumine seus olhos para não dormir o sono da morte e evitar a zombaria do inimigo; o poema experimenta rápida transição de fé: confia plenamente na benignidade divina, rejubila no coração pela salvação e entoa cânticos ao Senhor pelo bem abundante que lhe tem feito.',
    exposition: 'O Salmo 13 é o padrão clássico do lamento individual bíblico: inicia com a sensação angustiante de abandono, transita pela oração insistente e culmina no regozijo inabalável na graça. A memória do amor leal e imutável de Deus (hésed) opera o milagre de transformar o desespero existencial em cântico de gratidão antes mesmo da mudança externa dos fatos.',
    life_application: 'Mesmo em fases prolongadas de espera e aparente silêncio, não desista de orar com sinceridade. Descanse no amor compassivo e permanente do Pai, sabendo que a salvação do Senhor trará alegria renovada à sua vida.',
  },
  {
    book: 'Salmos',
    chapter: 14,
    section_order: 1,
    section_title: 'A Loucura da Corrupção Prática: O Vazio do Insensato e a Restauração de Sião',
    verse_range: '1-7',
    biblical_text: 'O néscio declara em seu coração que não há Deus; corrompem-se e praticam obras abomináveis sem que ninguém faça o bem; dos céus o Senhor contempla os homens para ver se há alguém com entendimento que busque a Deus, mas todos se extraviaram e se tornaram imundos; os obreiros da iniquidade devoram o povo como se comessem pão, mas são tomados de pavor porque Deus está com a geração dos justos; Davi encerra ansiando pela salvação que virá de Sião.',
    exposition: 'O Salmo 14 (paralelo ao Salmo 53) desmascara a insensatez moral: a negação de Deus não é primariamente uma tese filosófica abstrata, mas uma decisão prática de conduta para justificar a espoliação e o desamor aos vulneráveis. O diagnóstico universal da corrupção humana (citado por Paulo em Romanos 3) aponta para a necessidade premente da redenção messiânica.',
    life_application: 'Não viva com indiferença prática perante os mandamentos de Deus. Conduza sua vida diária na consciência constante da presença do Senhor, praticando a generosidade e ansiando pela restauração completa que Ele opera.',
  },
  {
    book: 'Salmos',
    chapter: 15,
    section_order: 1,
    section_title: 'A Liturgia do Hóspede Santo: Quem Habitará no Monte do Senhor e a Integridade Inabalável',
    verse_range: '1-5',
    biblical_text: 'O poema pergunta quem poderá peregrinar no tabernáculo de Deus e residir no Seu santo monte; a resposta estabelece as marcas éticas do verdadeiro adorador: aquele que anda com integridade, pratica a justiça, fala a verdade no íntimo do coração, não difama com a língua, não prejudica o próximo, não acolhe calúnias, honra os que temem ao Senhor, cumpre o que jurou mesmo com prejuízo próprio e não empresta dinheiro com usura nem aceita suborno; quem assim agir jamais será abalado.',
    exposition: 'O Salmo 15 é uma liturgia de ingresso ao santuário que redefine o culto bíblico em bases rigorosamente éticas: a entrada na presença de Deus não depende de ritos exteriores vazios, mas de uma vida de integridade concreta no trato social. A santidade bíblica manifesta-se no cumprimento de juramentos custosos e na recusa absoluta de lucrar sobre a fragilidade dos irmãos.',
    life_application: 'Viva com integridade inegociável nos seus negócios, conversas e compromissos cotidianos. Cumpra a sua palavra com honra, rejeite a maledicência e apoie a verdade; essa conduta ética constrói uma vida firme e inabalável diante de Deus.',
  },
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

console.log(`\n🎉 Seed de Salmos 1 a 15 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
