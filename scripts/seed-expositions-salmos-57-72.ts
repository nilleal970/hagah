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
    chapter: 57,
    section_order: 1,
    section_title: 'O Refúgio na Caverna: A Sombra das Asas e o Despertar da Alva com Louvor',
    verse_range: '1-11',
    biblical_text: 'Davi busca abrigo em Deus enquanto foge de Saul na caverna, refugiando-se sob a sombra das asas divinas até que passem as calamidades; clama ao Deus Altíssimo que cumpre o Seu propósito por ele; os adversários armaram redes e cavaram covas, mas nela própria caíram; com coração firme e sereno, desperta saltério e harpa para antecipar a alva com cânticos, exaltando a misericórdia que atinge os céus e a fidelidade que toca as nuvens.',
    exposition: 'O Salmo 57 articula a conversão da caverna de fuga em santuário litúrgico. A decisão de "despertar a própria aurora" com instrumentos musicais ilustra a antecipação ativa da fé: o salmista não aguarda o término físico da crise para cantar, mas saúda a vitória de Deus ainda na escuridão da noite.',
    life_application: 'Aprenda a louvar a Deus e firmar o seu coração mesmo quando estiver encurralado por dificuldades. Sob a proteção compassiva do Senhor, enfrente as incertezas antecipando com fé a luz do livramento.',
  },
  {
    book: 'Salmos',
    chapter: 58,
    section_order: 1,
    section_title: 'A Reprovação dos Juízes Injustos: A Surdez da Serpente e a Certeza do Galardão do Justo',
    verse_range: '1-11',
    biblical_text: 'Davi confronta magistrados e governantes terrenos perguntando se realmente julgam com justiça e retidão os filhos dos homens; denuncia corações que maquinam violência e mãos que pesam opressão na terra; compara os ímpios obstinados a serpentes venenosas e áspides surdas que fecham os ouvidos ao encantador sábio; pede que Deus quebre os dentes da opressão e dissipe sua força como água escorrida; encerra afirmando que a humanidade reconhecerá que há recompensa para o justo e que há um Deus que julga na terra.',
    exposition: 'O Salmo 58 é um oráculo profético contra o cinismo dos tribunais humanos corrompidos. A metáfora da serpente surda diagnostica a obstinação ética daqueles que recusam conscientemente qualquer advertência da verdade, garantindo que o Juiz supremo não permitirá que a iniquidade triunfe sem retribuição justa.',
    life_application: 'Não se desanime diante de decisões injustas ou abusos cometidos por estruturas humanas corrompidas. Conserve a sua retidão e confie que o Senhor dos céus e da terra recompensará a integridade e estabelecerá a justiça final.',
  },
  {
    book: 'Salmos',
    chapter: 59,
    section_order: 1,
    section_title: 'A Vigília contra os Conspiradores: Os Cães que Rondam e o Cântico Matutino à Fortaleza',
    verse_range: '1-17',
    biblical_text: 'Davi suplica socorro quando emissários de Saul cercam sua casa para matá-lo; afirma inocência quanto a rebeliões ou culpas que justifiquem a emboscada; compara os adversários a cães vorazes que uivam e rondam a cidade ao anoitecer proferindo espadas pelos lábios; confia que o Senhor nos céus rirá de suas conspirações; enquanto os inimigos vagueiam buscando alimento, Davi canta pela manhã a força e o alto refúgio de Deus no dia da angústia.',
    exposition: 'O Salmo 59 contrasta o desespero frenético dos assassinos que rondam como cães com a tranquilidade vigilante do crente resguardado por Javé. A oração pela manhã marca o término do cerco noturno, celebrando que a fortaleza do servo não reside em armas defensivas, mas no amor fiel de Deus que Se antecipa com misericórdia.',
    life_application: 'Quando sentir que planos mal-intencionados rondam a sua vida ou tentam intimidá-lo, guarde a serenidade. Comece o seu dia agradecendo ao Senhor pela proteção soberana, sabendo que Ele é o seu refúgio inexpugnável.',
  },
  {
    book: 'Salmos',
    chapter: 60,
    section_order: 1,
    section_title: 'A Oração na Derrota Militar: O Estandarte da Verdade e a Certeza de Fazer Proezas em Deus',
    verse_range: '1-12',
    biblical_text: 'Composto após campanhas árduas contra a Síria e Edom, o salmo reflete sobre a terra fendida e o vinho de atordoamento bebido pelo povo sob a ira divina; contudo, Deus deu um estandarte aos que O temem para ser alçado pela causa da verdade; o Senhor proclama de Seu santuário a posse soberana sobre Siquém, Sucote, Gileade, Manassés, Efraim, Judá, Moabe e Edom; Davi indaga quem o conduzirá à cidade fortificada; encerra declarando que o socorro do homem é vão, mas "em Deus faremos proezas".',
    exposition: 'O Salmo 60 aborda o choque da derrota temporária e o reposicionamento sob a revelação divina. A voz oracular de Deus reivindicando o domínio sobre territórios hostis restabelece a visão pactual da nação, estabelecendo que a vitória militar e a superação de crises profundas nascem exclusivamente da intervenção celestial, e não do auxílio humano frágil.',
    life_application: 'Não confie em soluções puramente humanas para resolver dilemas que exigem discernimento e força espiritual. Firme-se nas promessas do Senhor e confie que, pela graça de Deus, você realizará proezas e superará grandes desafios.',
  },
  {
    book: 'Salmos',
    chapter: 61,
    section_order: 1,
    section_title: 'O Clamor dos Confins da Terra: A Rocha mais Alta que Eu e a Tenda sob Asas Protetoras',
    verse_range: '1-8',
    biblical_text: 'Davi clama dos confins da terra quando o seu coração desmaia em fraqueza, implorando para ser conduzido à rocha que é mais alta do que ele; lembra que o Senhor tem sido o seu refúgio e torre forte contra o inimigo; expressa o anseio de habitar no tabernáculo divino para sempre e abrigar-se no esconderijo das Suas asas; celebra que Deus ouviu os seus votos e lhe concedeu a herança dos que temem o Seu nome; pede preservação dos dias do rei para louvar continuamente.',
    exposition: 'O Salmo 61 expressa a espiritualidade do desterro e da vulnerabilidade emocional superada pela elevação cósmica da rocha divina. A petição para ser erguido à rocha mais alta do que a própria estatura humana ensina que a segurança não decorre da capacidade do crente de manter-se em pé, mas do refúgio superior que Deus provê por pura graça.',
    life_application: 'Quando suas forças físicas ou emocionais parecerem esgotadas, clame ao Senhor pedindo que Ele o conduza ao refúgio seguro da Sua presença. Descanse sob as asas do Pai e viva em gratidão diária pelas orações atendidas.',
  },
  {
    book: 'Salmos',
    chapter: 62,
    section_order: 1,
    section_title: 'O Silêncio da Alma em Deus: A Rocha Inabalável e a Advertência contra Confiar na Extorsão e Riquezas',
    verse_range: '1-12',
    biblical_text: 'Davi declara com firmeza que somente em Deus a sua alma descansa em silêncio, pois dEle vem a salvação; Ele é a sua rocha e salvação de modo que jamais será gravemente abalado; reprova os adversários que conspiram para derrubar um homem da sua dignidade como se fosse muro vergado; exorta o povo a derramar o coração perante Deus e a não confiar na extorsão nem se ensoberbecer quando as riquezas se multiplicarem; encerra com a certeza de que o poder e o amor leal pertencem ao Senhor, que retribui a cada um segundo suas obras.',
    exposition: 'O Salmo 62 é o salmo da confiança pura e despojada, reiterando a palavra "somente" (\'ak) para repelir todo tipo de esteio falso. O autor desmonta o poder ilusório da opressão econômica e adverte contra o coração apegado à abundância material, ensinando que o verdadeiro repouso da alma brota da quietude interior que espera unicamente no Senhor.',
    life_application: 'Acalme o seu coração e silencie a ansiedade na presença de Deus. Não coloque a sua segurança em dinheiro, bens materiais ou posições humanas; faça do Senhor o seu alicerce inabalável e derrame seus anseios perante Ele.',
  },
  {
    book: 'Salmos',
    chapter: 63,
    section_order: 1,
    section_title: 'A Sede de Deus no Deserto de Judá: O Amor Melhor que a Vida e os Cânticos nas Vigílias da Noite',
    verse_range: '1-11',
    biblical_text: 'No árido deserto de Judá, Davi busca a Deus com intensidade, sentindo sua alma sedenta e sua carne desfalecida como em terra seca sem água; anseia contemplar o poder e a glória divina como outrora viu no santuário; proclama que a graça amorosa de Deus é melhor do que a própria vida terrena; sacia-se como de tutano e gordura ao lembrar-se do Senhor em seu leito e meditar nEle nas vigílias da noite; sua alma apega-se a Deus cuja destra o sustenta, enquanto os traidores descem às profundezas da terra.',
    exposition: 'O Salmo 63 é uma das obras-primas mais luminosas do amor místico e devocional do Saltério. A afirmação revolucionária de que o amor leal (hésed) de Deus é superior à própria sobrevivência biológica eleva a fé a um patamar onde a privação física do deserto é completamente ofuscada pela plenitude da comunhão nas vigílias da noite.',
    life_application: 'Aprenda a valorizar o amor e a comunhão com Deus acima de qualquer comodidade ou vantagem material. Busque a presença do Pai no início de cada jornada e deixe que a Sua graça amorosa sacie os anseios mais profundos do seu ser.',
  },
  {
    book: 'Salmos',
    chapter: 64,
    section_order: 1,
    section_title: 'A Proteção contra a Trama Oculta: As Flechas Secretas e o Juízo Repentino da Própria Língua',
    verse_range: '1-10',
    biblical_text: 'Davi suplica que Deus preserve a sua vida do terror do inimigo e o oculte do conselho secreto dos malfeitores; descreve os adversários que afiam a língua como espada e armam flechas de palavras amargas para atirar em segredo contra o homem íntegro sem qualquer temor; incentivam-se em más tramas e escondem laços dizendo que ninguém os verá; contudo, Deus atirará contra eles uma flecha repentina e serão feridos, caindo por causa da própria língua; os homens temerão, proclamarão as obras divinas e o justo se alegrará no Senhor.',
    exposition: 'O Salmo 64 analisa a dinâmica perversa da conspiração subterrânea e da calúnia orquestrada. O contraste poético brilha na ironia da retribuição divina: enquanto os malfeitores atiram flechas de palavras pelas costas, Deus dispara a flecha inescapável da verdade que faz a língua venenosa dos acusadores voltar-se contra suas próprias cabeças.',
    life_application: 'Não tema boatos maliciosos ou armadilhas forjadas nas sombras contra a sua integridade. Confie na justiça de Deus, que desmascara enganos e protege o coração daqueles que andam em sinceridade.',
  },
  {
    book: 'Salmos',
    chapter: 65,
    section_order: 1,
    section_title: 'O Louvor que Aguarda em Sião: O Perdão das Iniquidades e a Fartura dos Vales que Cantam',
    verse_range: '1-13',
    biblical_text: 'A Sião pertence o louvor que aguarda a Deus a Quem todos comparecerão; as iniquidades prevalecem, mas o Senhor perdoa as transgressões do Seu povo; feliz aquele que é escolhido e acolhido para habitar em Seus átrios; o Criador responde com feitos tremendos em justiça, firmando montes com Sua força e aquietando o bramido dos mares e das nações; visita a terra com chuvas fartas e regatos cheios, coroa o ano com a Sua bondade e faz os outeiros se vestirem de júbilo, com campos cobertos de trigo cantando de alegria.',
    exposition: 'O Salmo 65 é uma comovente liturgia que une expiação espiritual à ação de graças pela abundância cósmica e agrícola da colheita. A visão de vales e colinas que "se vestem de trigo e cantam" expressa a harmonia da criação redimida que responde com júbilo à visitação generosa do Criador que perdoa o Seu povo.',
    life_application: 'Agradeça a Deus pelo perdão gracioso das suas faltas e pela provisão diária que sustenta a sua família. Reconheça a bondade generosa do Senhor em cada detalhe da natureza e celebre as bênçãos recebidas com um coração generoso.',
  },
  {
    book: 'Salmos',
    chapter: 66,
    section_order: 1,
    section_title: 'O Convite à Ação de Graças Universal: O Mar Aberto a Pé Enxuto e os Votos Cumpridos pelo Aflito',
    verse_range: '1-20',
    biblical_text: 'Toda a terra é conclamada a aclamar a Deus com júbilo e cantar a glória do Seu nome; convida todos os povos a contemplarem as obras tremendas do Senhor, que transformou o mar em terra seca para o povo atravessar o rio a pé enxuto com alegria; testifica que Deus provou a congregação como se refina a prata, trazendo-os pelo fogo e pela água até um lugar de fartura; o salmista entra no santuário com holocaustos cumprindo votos que seus lábios proferiram na angústia; bendiz a Deus que não rejeitou a sua oração nem retirou a Sua misericórdia.',
    exposition: 'O Salmo 66 faz a transição entre a memória histórica dos grandes livramentos nacionais (a travessia do Mar Vermelho e do Jordão) e a experiência cúltica individual do cumprimento de votos. O refinamento pela prata no crisol ilustra a função purificadora da provação coletiva, culminando no testemunho pessoal de que a oração sincera sempre encontra acolhimento no tribunal da graça.',
    life_application: 'Cumpra com honra e fidelidade as promessas e votos que você fez a Deus nas horas de aflição e incerteza. Testemunhe perante os outros as misericórdias e intervenções que o Senhor operou na sua história.',
  },
  {
    book: 'Salmos',
    chapter: 67,
    section_order: 1,
    section_title: 'A Bênção Sacerdotal para Todas as Nações: O Rosto Radiante e o Louvor dos Povos da Terra',
    verse_range: '1-7',
    biblical_text: 'O poema expande a bênção sacerdotal aarônica de Números: suplica que Deus tenha misericórdia e faça resplandecer o Seu rosto sobre o povo para que se conheça na terra o Seu caminho e em todas as nações a Sua salvação; conclama repetidamente que todos os povos e nações louvem a Deus com exultação, pois Ele julga a humanidade com perfeita equidade e governa as etnias; a terra produziu o seu fruto e Deus derramará bênçãos para que todos os confins da terra O temam reverentes.',
    exposition: 'O Salmo 67 é o grande manifesto missionário e universalista do Saltério: a bênção invocada sobre a comunidade da aliança não tem fim em si mesma, mas serve como instrumento evangelístico para que todas as nações gentílicas conheçam os caminhos da salvação. O refrão responsivo atesta que a meta última da história é o louvor congregado de todas as etnias ao Deus vivo.',
    life_application: 'Compreenda que as bênçãos e privilégios que Deus derrama sobre a sua vida têm o propósito de abençoar o próximo e espalhar a luz da verdade. Seja um instrumento ativo de bondade, justiça e testemunho no meio em que vive.',
  },
  {
    book: 'Salmos',
    chapter: 68,
    section_order: 1,
    section_title: 'A Marcha Triunfal do Deus do Sinai: O Pai de Órfãos, a Chuva Restauradora e os Cativos Libertos',
    verse_range: '1-35',
    biblical_text: 'Ergue-se Deus e dissipam-se os Seus inimigos como fumo e cera no fogo, enquanto os justos exultam na presença divina; exalta Aquele que cavalga sobre as nuvens como Pai de órfãos e Defensor de viúvas em Sua santa morada, que faz o solitário habitar em família e solta os presos; rememora a teofania do Sinai com tremores e chuvas abundantes que restauraram a herança esgotada; celebra a vitória sobre reis soberbos, a carruagem divina em Sião e a recepção de dons entre os homens; o Deus de Israel dá força e poder ao Seu povo.',
    exposition: 'O Salmo 68 é um monumental épico teofânico e militar que celebra o triunfo de Javé desde a saída do Egito até a Sua entronização no cume de Sião. A aplicação apostólica no Novo Testamento (Efésios 4) conecta a ascensão divina e a distribuição de dons à vitória cósmica de Cristo ressurreto, que despojou poderes opressores e capacitou a congregação redimida.',
    life_application: 'Louve a Deus pela Sua grandeza majestosa e, ao mesmo tempo, pelo Seu cuidado compassivo para com os solitários, necessitados e fragilizados. Encontre nEle a fonte da verdadeira força diária para vencer suas batalhas espirituais.',
  },
  {
    book: 'Salmos',
    chapter: 69,
    section_order: 1,
    section_title: 'O Clamor nas Águas Profundas: O Zelo que Consome a Alma, o Fel com Vinagre e o Louvor Vitorioso',
    verse_range: '1-36',
    biblical_text: 'Davi clama por salvação enquanto as águas ameaçam sua vida e atola-se em lama profunda sem apoio; seus perseguidores gratuitos superam os cabelos da cabeça; confessa que o zelo pela Casa de Deus o consumiu e as afrontas contra o Senhor recaíram sobre ele; chora em jejum e veste pano de saco tornando-se canção dos bebedores nas portas; suplica resposta no tempo aceitável; relata que na sua sede lhe deram vinagre e fel por comida; encerra transformando a dor em louvor que agrada mais do que sacrifícios de bois, profetizando a salvação de Sião e a restauração de Judá.',
    exposition: 'O Salmo 69 é um dos textos de sofrimento mais extensivamente citados no Novo Testamento para ilustrar a Paixão messiânica de Jesus: o ódio sem causa, o zelo consumidor do templo e a oferta amarga de vinagre na cruz ecoam com precisão profética. O desfecho comprova que a queixa sincera que não cede à vingança pessoal desemboca na glorificação do nome divino e na restauração da comunidade.',
    life_application: 'Quando enfrentar zombaria, isolamento ou oposição por causa da sua fidelidade a Deus e aos princípios do Evangelho, não esmoreça. Entregue sua causa ao Pai e confie que a sua perseverança resultará em testemunho de vitória e louvor duradouro.',
  },
  {
    book: 'Salmos',
    chapter: 70,
    section_order: 1,
    section_title: 'O Clamor Urgente por Socorro: A Pressa da Graça para o Pobre e Necessitado',
    verse_range: '1-5',
    biblical_text: 'Davi implora pressa para que Deus o livre e o Senhor venha em seu auxílio imediato; pede que fiquem envergonhados e recuem confusos os que buscam tirar-lhe a vida e zombam dizendo "Ah! Ah!"; em contrapartida, suplica que todos os que buscam a Deus se regozijem e proclamem continuamente que o Senhor seja engrandecido; encerra com humilde declaração existencial: "Eu, porém, sou pobre e necessitado; apressa-te por mim, ó Deus; tu és o meu amparo e o meu libertador; Senhor, não te detenhas!".',
    exposition: 'O Salmo 70 (extraído como antífona litúrgica autônoma da seção final do Salmo 40) condensa o clamor existencial urgente da alma perante perigo agudo. A oração rejeita toda máscara de autossuficiência moral, ensinando que a verdadeira força do fiel reside na confissão transparente da própria pobreza e na invocação confiante da pressa compassiva de Javé.',
    life_application: 'Não tenha receio de clamar a Deus com urgência nas horas de aperto e fragilidade extrema. Reconheça a sua dependência total do Senhor e confie que Ele é o seu socorro pontual e libertador infalível.',
  },
  {
    book: 'Salmos',
    chapter: 71,
    section_order: 1,
    section_title: 'A Oração na Madureza da Vida: A Rocha Perpétua, os Cabelos Brancos e o Testemunho às Novas Gerações',
    verse_range: '1-24',
    biblical_text: 'O salmista idoso busca refúgio no Senhor para jamais ser confundido; Deus tem sido o seu esteio desde o ventre materno e a sua esperança desde a mocidade; clama para não ser rejeitado no tempo da velhice nem desamparado quando se esgotarem as suas forças e os adversários pensarem que Deus o abandonou; pede preservação para poder anunciar o poder e a justiça divina a esta geração e aos vindouros; conclui louvando com saltério e harpa a santidade de Israel, pois a sua língua falará da justiça de Deus o dia todo.',
    exposition: 'O Salmo 71 é o monumento poético do crente na terceira idade: a memória retrospectiva de uma vida inteira conduzida pela graça serve como base inabalável para suplantar o temor do declínio biológico. A motivação para continuar vivendo ultrapassa o apego à longevidade: o salmista anseia por forças para cumprir sua vocação pedagógica de transmitir a glória de Deus aos mais jovens.',
    life_application: 'Construa um legado consistente de fé, integridade e gratidão ao longo de todas as fases da sua vida. Na maturidade, não olhe para trás com desânimo; dedique suas experiências para inspirar, orientar e abençoar as novas gerações.',
  },
  {
    book: 'Salmos',
    chapter: 72,
    section_order: 1,
    section_title: 'A Oração pelo Rei de Justiça e Paz: O Domínio dos Mares até os Confins e a Doxologia Final do Livro II',
    verse_range: '1-20',
    biblical_text: 'O salmo salomônico suplica que Deus outorgue Seus juízos ao Rei e Sua justiça ao Filho do Rei para governar com equidade os aflitos; que os montes tragam paz e Seu domínio dure enquanto o sol e a lua existirem; descerá como chuva sobre a relva ceifada e chuveiro que rega a terra; terá domínio de mar a mar e dos rios aos confins da terra; reis de Társis, Sabá e Seba trarão tributos e prostrar-se-ão diante dEle, pois Ele livrará o necessitado que clama e poupará a alma dos desamparados; encerra o Livro II com doxologia: "Bendito seja o Senhor Deus, o Deus de Israel, que só ele opera prodígios! Bendito para sempre o seu glorioso nome; e encha-se toda a terra da sua glória! Amém e amém. Findam as orações de Davi, filho de Jessé".',
    exposition: 'O Salmo 72 conclui magnificamente o Livro II dos Salmos com a visão profética suprema da realeza messiânica. O reinado ideal não se caracteriza pelo terror imperial opressor, mas pela defesa intransigente dos pobres, pela fertilidade cósmica e pelo florescimento ininterrupto da paz (shalom). A doxologia litúrgica e a nota editorial de rodapé selam as orações régias de Davi na esperança viva do Reino eterno de Cristo.',
    life_application: 'Ore e trabalhe pela promoção da justiça, da verdade e da compaixão no mundo. Curve-se perante o senhorio glorioso do Rei Jesus e confie na promessa inabalável de que a glória do Senhor encherá toda a terra.',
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

console.log(`\n🎉 Seed de Salmos 57 a 72 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
