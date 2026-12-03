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
    chapter: 120,
    section_order: 1,
    section_title: 'O Clamor no Desterro: A Língua Fraudulenta e a Busca pela Paz entre Tendas Hostis',
    verse_range: '1-7',
    biblical_text: 'O peregrino clama ao Senhor em sua angústia e é atendido; suplica livramento de lábios mentirosos e da língua enganadora, a qual receberá flechas agudas de guerreiro com brasas vivas de zimbro; lamenta habitar como estrangeiro em Meseque e morar junto às tendas de Quedar; confessa o cansaço da alma por conviver com quem odeia a concórdia: "Eu sou pela paz; mas, quando eu falo, eles são pela guerra".',
    exposition: 'Abertura dos Cânticos de Romagem: a peregrinação espiritual começa na dor do exílio cultural e ético. O fiel inicia sua subida a Sião partindo do desconforto de conviver com o cinismo e a beligerância mundana, escolhendo deliberadamente a comunhão com o Deus da paz.',
    life_application: 'Promova a concórdia e a integridade mesmo quando cercado por ambientes hostis e conversas maliciosas. Recuse a mentira e comece cada novo dia direcionando seus passos para a paz que vem de Deus.'
  },
  {
    book: 'Salmos',
    chapter: 121,
    section_order: 1,
    section_title: 'O Guarda de Israel: O Socorro nos Montes e a Proteção que Não Dorme',
    verse_range: '1-8',
    biblical_text: 'O peregrino ergue os olhos para os montes indagando de onde virá o seu socorro, respondendo com firmeza que o seu auxílio vem do Senhor que fez os céus e a terra; Deus não permitirá que o pé vacile e Aquele que guarda não tosquenejará nem dormirá; o Senhor é a sombra protetora à destra, de modo que o sol não molestará de dia nem a lua de noite; o Senhor guardará a alma de todo o mal, protegendo a saída e a entrada desde agora e para sempre.',
    exposition: 'O Salmo 121 é a canção da segurança providencial na estrada da vida. Ao olhar os montes perigosos das rotas de caravana, o viajante rejeita os altares pagãos do relevo para apoiar sua fé no Criador soberano, cuja vigília contínua e incansável assegura proteção integral aos Seus filhos.',
    life_application: 'Não coloque a sua segurança em forças humanas ou circunstâncias visíveis. Confie no Senhor, que vigia constantemente a sua vida e guarda os seus passos em todas as saídas e chegadas.'
  },
  {
    book: 'Salmos',
    chapter: 122,
    section_order: 1,
    section_title: 'A Alegria da Comunhão em Sião: Os Tronos de Justiça e a Oração pela Paz de Jerusalém',
    verse_range: '1-9',
    biblical_text: 'Davi expressa júbilo sincero diante do convite: "Alegrei-me quando me disseram: Vamos à casa do Senhor"; os pés dos peregrinos firmam-se dentro das portas de Jerusalém, cidade edificada de forma compacta e harmoniosa; para ali sobem as tribos do Senhor para render graças ao Seu nome e onde estão os tronos de julgamento da casa de Davi; convoca a orar pela paz de Jerusalém: "Prosperem aqueles que te amam; haja paz dentro de teus muros e tranquilidade em teus palácios".',
    exposition: 'O Salmo 122 é a celebração da chegada à cidade santa: o culto comunitário une adoração reverente, justiça civil equitativa e laços fraternais compactos. O mandamento de orar pelo shalom da comunidade transforma a devoção pessoal em responsabilidade ativa pelo bem comum.',
    life_application: 'Valorize a comunhão fraternal e o convívio saudável com a família da fé. Ore e trabalhe ativamente pela paz, harmonia e integridade dos ambientes e da comunidade onde você está inserido.'
  },
  {
    book: 'Salmos',
    chapter: 123,
    section_order: 1,
    section_title: 'Os Olhos Fixos na Graça Soberana: A Súplica dos Servos contra o Desprezo dos Soberbos',
    verse_range: '1-4',
    biblical_text: 'O salmista ergue os olhos Àquele que habita nos céus; compara a atitude do povo à postura dos servos que mantêm os olhos fitos nas mãos de seus senhores e da donzela nas mãos de sua senhora, aguardando misericórdia; suplica repetidamente por graça, confessando que a alma está saturada do desprezo dos acomodados e do escárnio dos arrogantes que vivem em soberba.',
    exposition: 'O Salmo 123 condensa a postura litúrgica do olhar perseverante: a contemplação silenciosa das mãos do Criador expressa dependência absoluta, paciência e submissão. A oração cura o desgaste emocional gerado pelo deboche e pela zombaria dos setores prósperos e autossuficientes da sociedade.',
    life_application: 'Mantenha os olhos espirituais atentos à direção de Deus perante incompreensões ou atitudes desdenhosas. Espere com humildade e serenidade pela graça do Senhor, que acolhe e dignifica os sinceros.'
  },
  {
    book: 'Salmos',
    chapter: 124,
    section_order: 1,
    section_title: 'O Laço do Passarinheiro Rompido: O Socorro no Nome do Criador e o Escape das Águas Impetuosas',
    verse_range: '1-8',
    biblical_text: 'Davi conclama Israel a reconhecer que, se não fora o Senhor que esteve ao nosso lado quando homens se levantaram, teriam sido engolidos vivos pelo furor adverso; as torrentes de águas impetuosas teriam passado sobre a alma; bendiz ao Senhor que não entregou o povo como presa aos dentes dos inimigos; proclama a libertação alegre: "A nossa alma escapou, como um pássaro do laço dos passarinheiros; o laço quebrou-se, e nós escapamos; o nosso socorro está no nome do Senhor, que fez o céu e a terra".',
    exposition: 'O Salmo 124 articula a teologia retrospectiva do livramento iminente. A metáfora do pássaro liberto do laço desarmado ilustra a fragilidade humana resgatada pela intervenção oportuna da providência divina, atribuindo toda a glória exclusivamente ao Nome do Criador.',
    life_application: 'Reconheça e agradeça com frequência pelos perigos invisíveis e laços difíceis dos quais Deus já livrou você. Firme a sua confiança no poder dAquele que criou os céus e a terra e sustenta a sua caminhada.'
  },
  {
    book: 'Salmos',
    chapter: 125,
    section_order: 1,
    section_title: 'Os Montes ao Redor de Jerusalém: A Firmeza Inabalável e a Paz sobre Israel',
    verse_range: '1-5',
    biblical_text: 'O poema declara que os que confiam no Senhor são como o monte Sião, que não se abala, mas permanece para sempre; assim como as montanhas estão ao redor de Jerusalém, o Senhor está ao redor do Seu povo desde agora e para todo o sempre; o cetro da impiedade não permanecerá sobre a herança dos justos, para que estes não estendam as mãos à iniquidade; pede que o Senhor faça o bem aos retos de coração e aparte os que se desviam para veredas tortuosas, selando: "Paz sobre Israel".',
    exposition: 'O Salmo 125 utiliza a topografia natural da Judeia como parábola teológica da proteção da aliança: o anel de colinas em torno de Sião retrata a blindagem soberana que resguarda os fiéis contra o desânimo moral perante a pressão de sistemas corruptos transitórios.',
    life_application: 'Não se deixe abalar pelas instabilidades do tempo presente. Permaneça firme em seus valores e princípios, sabendo que a proteção de Deus cerca a sua vida e assegura a paz verdadeira para o seu coração.'
  },
  {
    book: 'Salmos',
    chapter: 126,
    section_order: 1,
    section_title: 'O Sonho do Retorno do Cativeiro: O Riso na Boca e a Colheita Festiva da Sementeira com Lágrimas',
    verse_range: '1-6',
    biblical_text: 'Quando o Senhor restaurou a sorte de Sião, os peregrinos ficaram como os que sonham; a boca encheu-se de riso e a língua de cânticos, fazendo as próprias nações gentílicas reconhecerem as grandes coisas feitas por Deus; suplica a continuidade da restauração como as torrentes no Neguebe árido; proclama o princípio perene da esperança: "Os que semeiam com lágrimas segarão com alegria; aquele que sai chorando, levando a preciosa semente, voltará com regozijo trazendo consigo os seus feixes".',
    exposition: 'O Salmo 126 une a memória jubilosa do fim do exílio babilônico ao labor persistente da reconstrução agrícola e comunitária. A sementeira regada por lágrimas atesta que o sofrimento enfrentado com fidelidade vocacional deságua inevitavelmente em colheitas abundantes de júbilo e restauração concedidas por Deus.',
    life_application: 'Não desista de semear o bem, o trabalho dedicado e o amor, mesmo em dias marcados por lágrimas e cansaço. Deus honrará a sua perseverança e transformará o esforço presente em motivos de profunda celebração.'
  },
  {
    book: 'Salmos',
    chapter: 127,
    section_order: 1,
    section_title: 'A Edificação sem Ansiedade: A Casa Construída por Deus e a Herança dos Filhos como Flechas',
    verse_range: '1-5',
    biblical_text: 'Salmo de Salomão proclamando que, se o Senhor não edificar a casa, em vão trabalham os construtores, e se o Senhor não guardar a cidade, em vão vigia a sentinela; denuncia a futilidade de levantar de madrugada, deitar tarde e comer o pão de dores com ansiedade, pois Deus supre os Seus amados durante o sono; exalta os filhos como herança preciosa do Senhor e fruto do ventre como galardão, semelhantes a flechas na mão do guerreiro; feliz o homem que enche deles a sua aljava, pois não será envergonhado perante adversários às portas da cidade.',
    exposition: 'O Salmo 127 desconstrói o ativismo ansioso e a obsessão pela autossuficiência humana. A produtividade legítima e a segurança das famílias não resultam do esgotamento obsessivo de horas de vigília, mas da bênção fundacional do Criador, que valoriza o lar e o cultivo amoroso das futuras gerações.',
    life_application: 'Entregue a construção dos seus projetos, família e trabalho nas mãos de Deus. Evite o desgaste da ansiedade contínua, aprenda a descansar em paz e cuide dos seus relacionamentos com carinho e sabedoria.'
  },
  {
    book: 'Salmos',
    chapter: 128,
    section_order: 1,
    section_title: 'A Bênção do Lar Fiel: A Videira Frutífera, os Ramos de Oliveira e a Paz de Sião',
    verse_range: '1-6',
    biblical_text: 'Declara bem-aventurado aquele que teme ao Senhor e anda em Seus caminhos; desfrutará do trabalho de suas mãos com felicidade e prosperidade; a esposa será como videira frutífera no recesso do lar e os filhos como brotos de oliveira ao redor da mesa; assim será abençoado o homem que teme ao Senhor; o poema encerra com a bênção procedente de Sião para que contemple o bem de Jerusalém todos os dias da vida, veja os filhos de seus filhos e celebre: "Paz sobre Israel".',
    exposition: 'O Salmo 128 é o retrato bucólico e sereno da bem-aventurança cotidiana ligada ao temor de Deus. A família alicerçada na reverência ao Criador floresce com fertilidade e renovação contínua (brotos de oliveira), ligando a estabilidade e paz do lar individual à prosperidade duradoura de toda a comunidade da aliança.',
    life_application: 'Cultive o temor a Deus no ambiente da sua casa e conduza suas atividades com honestidade e dedicação. Valorize sua família, seja grato pelo pão de cada dia e compartilhe bondade ao seu redor.'
  },
  {
    book: 'Salmos',
    chapter: 129,
    section_order: 1,
    section_title: 'A Superação da Opressão Histórica: As Costas Aradas e as Cordas Cortadas pelo Justo Juiz',
    verse_range: '1-8',
    biblical_text: 'Israel rememora que foi grandemente afligido desde a sua juventude, mas os adversários jamais prevaleceram contra ele; lavradores araram sobre suas costas e abriram longos sulcos de dor; contudo, o Senhor é justo e cortou as cordas dos ímpios; pede que sejam envergonhados e recuem todos os que odeiam a Sião, tornando-se como a relva dos telhados que seca antes de ser arrancada, sem encher as mãos do ceifeiro nem receber a bênção dos transeuntes.',
    exposition: 'O Salmo 129 sintetiza a resiliência histórica do povo sob perseguições imperiais cruéis. A imagem dolorosa do corpo açoitado como terra arada é contrastada com o corte das cordas da opressão pelo Deus justo, garantindo que a hostilidade contra a comunidade santa murchará com a esterilidade da palha seca.',
    life_application: 'Não desanime perante injustiças ou provações que tentem desgastar as suas forças. Deus permanece justo e fiel para quebrar amarras de opressão e restaurar o vigor e a dignidade da sua caminhada.'
  },
  {
    book: 'Salmos',
    chapter: 130,
    section_order: 1,
    section_title: 'Das Profundezas da Culpa ao Perdão Abundante: A Esperança Vigilante e a Plena Redenção',
    verse_range: '1-8',
    biblical_text: 'O salmista clama a Deus das maiores profundezas de sua alma, suplicando ouvidos atentos à voz das suas preces; reconhece com lucidez: "Se tu, Senhor, observares as iniquidades, Senhor, quem subsistirá? Mas contigo está o perdão, para que sejas temido"; aguarda pelo Senhor mais do que os guardas pelo romper da manhã; exorta Israel a esperar em Deus, pois com o Senhor há misericórdia compassiva e com Ele há copiosa redenção, resgatando o povo de todas as suas transgressões.',
    exposition: 'O célebre De Profundis é o sexto salmo penitencial tradicional e uma das cúpulas teológicas da justificação pela graça no Saltério. A afirmação revolucionária de que o perdão divino produz temor reverente ensina que o respeito autêntico a Deus não nasce do medo servil da punição, mas da gratidão deslumbrada diante do amor que redime e cancela a culpa.',
    life_application: 'Quando sentir o peso das suas falhas ou limitações, não se afaste de Deus. Busque o perdão abundante do Senhor com coração sincero e espere com paciência pela renovação da Sua misericórdia na sua vida.'
  },
  {
    book: 'Salmos',
    chapter: 131,
    section_order: 1,
    section_title: 'A Humildade da Alma Desmamada: A Renúncia à Soberba e o Descanso no Colo de Deus',
    verse_range: '1-3',
    biblical_text: 'Davi declara com simplicidade filial que o seu coração não é soberbo nem altivos os seus olhos, não se intrometendo em assuntos grandiosos ou maravilhas que ultrapassam a sua capacidade; pelo contrário, fez calar e sossegar a sua alma, comparando-se à criança desmamada que repousa tranquila nos braços de sua mãe; convoca Israel a esperar no Senhor desde agora e para todo o sempre.',
    exposition: 'O Salmo 131 é a miniatura poética do despojamento místico e da maturidade espiritual. A metáfora da criança desmamada (gamul) retrata a transição decisiva da fé utilitarista (que busca a Deus apenas para sugar favores imediatos) para o amor filial genuíno, que se aquieta contente simplesmente por repousar na presença amorosa do Criador.',
    life_application: 'Abandone a prepotência, as comparações vazias e a ansiedade de querer controlar tudo. Cultive a tranquilidade e a humildade de uma alma que descansa serena e confiante no colo do Pai celestial.'
  },
  {
    book: 'Salmos',
    chapter: 132,
    section_order: 1,
    section_title: 'A Aliança e o Repouso da Arca em Sião: O Juramento a Davi e a Lâmpada do Ungido',
    verse_range: '1-18',
    biblical_text: 'Pede que o Senhor se lembre de Davi e de todas as suas aflições, recordando o juramento de não entrar em sua casa nem subir ao leito antes de achar morada para o Deus de Jacó; celebra a arca encontrada nos campos de Jaar e convoca a congregação a adorar diante do estrado de Seus pés: "Levanta-te, Senhor, e entra no teu repouso, tu e a arca da tua força"; rememora a promessa irrevogável de que a descendência de Davi reinaria eternamente no trono; Deus escolheu Sião para Sua habitação perene, prometendo fartar os pobres de pão, vestir sacerdotes de salvação e preparar uma lâmpada duradoura para o Seu Ungido.',
    exposition: 'O Salmo 132 é o mais longo dos Cânticos de Romagem, unindo a trasladação histórica da Arca à teologia messiânica da aliança davídica. O repouso definitivo de Deus no monte santo anuncia o cumprimento profético onde o sacerdócio se reveste de integridade e a lâmpada do Messias brilha vitoriosa sobre toda oposição.',
    life_application: 'Dedique o melhor do seu coração e das suas prioridades ao serviço e à presença de Deus. Confie nas promessas do Senhor, sabendo que Ele sustenta os Seus planos e provê alimento, paz e salvação aos Seus servos.'
  },
  {
    book: 'Salmos',
    chapter: 133,
    section_order: 1,
    section_title: 'A Excelência da Unidade Fraternal: O Óleo Precioso sobre a Barba de Arão e o Orvalho do Hermom',
    verse_range: '1-3',
    biblical_text: 'Davi celebra com encanto: "Oh! quão bom e quão suave é que os irmãos vivam em união!"; compara a comunhão harmoniosa ao óleo precioso da unção que desce sobre a cabeça e escorre pela barba de Arão até a gola de suas vestes sacerdotais; compara-a também ao orvalho revigorante do monte Hermom descendo sobre as colinas de Sião; afirma que ali o Senhor ordena formalmente a bênção e a vida para sempre.',
    exposition: 'O Salmo 133 é o hino clássico da fraternidade sagrada. As imagens do óleo aromático e do orvalho da grande montanha do norte ensinam que a união entre os irmãos não é mera uniformidade social forçada, mas dom sobrenatural da graça que consagra, refrigera e atrai a bênção de vida eterna ordenada pelo Criador.',
    life_application: 'Zele ativamente pela união, pelo respeito e pela harmonia nas suas relações familiares, de trabalho e na igreja. A prática do amor fraternal sincero afasta discórdias e cria um ambiente agradável que atrai o favor de Deus.'
  },
  {
    book: 'Salmos',
    chapter: 134,
    section_order: 1,
    section_title: 'A Bênção Noturna no Santuário: As Mãos Levantadas e a Conclusão dos Cânticos de Romagem',
    verse_range: '1-3',
    biblical_text: 'O breve hino conclama: "Eis aqui, bendizei ao Senhor todos vós, servos do Senhor, que de noite assistis na casa do Senhor"; exorta os sacerdotes e levitas das vigílias noturnas a erguerem as mãos limpas para o santuário e bendizerem a Deus; encerra a peregrinação com a recíproca bênção sacerdotal que desce dos céus sobre os fiéis: "O Senhor, que fez o céu e a terra, te abençoe desde Sião".',
    exposition: 'O Salmo 134 fecha com beleza litúrgica a coleção dos Cânticos de Romagem: a vigília noturna no Templo celebra a continuidade ininterrupta do louvor enquanto a cidade dorme. O peregrino despede-se de Sião sob a bênção cósmica e pactual do Criador, coroando a jornada ascensional rumo à presença divina.',
    life_application: 'Mantenha uma postura contínua de louvor e gratidão a Deus, inclusive nos momentos de recolhimento e silêncio da noite. Descanse debaixo da bênção paternal dAquele que fez os céus e a terra e cuida de você em todo o tempo.'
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

console.log(`\n🎉 Seed de Salmos 120 a 134 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
