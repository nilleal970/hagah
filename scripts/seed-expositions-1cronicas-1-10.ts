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
    book: '1 Crônicas',
    chapter: 1,
    section_order: 1,
    section_title: 'De Adão aos Patriarcas: A Memória da Aliança desde as Origens da Humanidade',
    verse_range: '1-54',
    biblical_text: 'A linhagem primordial de Adão a Noé e seus filhos Sem, Cam e Jafé; a tabela das nações; a descendência de Sem até Abraão; a posteridade de Ismael e Quetura; e os reis e príncipes que reinaram na terra de Edom antes que houvesse rei em Israel.',
    exposition: 'O cronista inicia a história sagrada a partir do primeiro ser humano (Adão) para lembrar aos repatriados do exílio que Israel não é um acidente histórico, mas o elo central do plano universal de Deus. O Senhor que governa as nações preserva Sua promessa pactual através de todas as gerações humanas.',
    life_application: 'Lembre-se de que a sua história está inserida no plano eterno e soberano de Deus. Olhe para trás com gratidão, reconhecendo que a fidelidade do Senhor atravessa séculos e sustenta os Seus propósitos.',
  },
  {
    book: '1 Crônicas',
    chapter: 2,
    section_order: 1,
    section_title: 'A Tribo Real de Judá: Das Falhas Humanas à Linhagem do Rei Davi',
    verse_range: '1-55',
    biblical_text: 'Os doze filhos de Israel; a descendência de Judá através de Tamar, com o registro de Perez e Zera; a árvore genealógica de Hesrom e Boaz até Jessé; os irmãos de Davi e os filhos de Zeruia (Joabe, Abisai e Asael).',
    exposition: 'A centralidade de Judá no início das listas tribais reflete o foco messiânico da teologia das Crônicas: a esperança viva do Reino repousa na dinastia davídica. O texto bíblico não oculta pecados e imperfeições ancestrais, evidenciando que a graça divina opera redenção através da fragilidade humana.',
    life_application: 'Deus não depende da perfeição das nossas origens para realizar propósitos grandiosos. Confie na soberana graça do Senhor, que transforma linhagens imperfeitas em instrumentos de bênção e honra.',
  },
  {
    book: '1 Crônicas',
    chapter: 3,
    section_order: 1,
    section_title: 'Os Filhos de Davi em Hebrom e Jerusalém e a Linha Real Pós-Exílica',
    verse_range: '1-24',
    biblical_text: 'Os seis filhos nascidos a Davi em Hebrom e os treze em Jerusalém, com destaque para Salomão filho de Bate-Seba; a dinastia dos reis de Judá até o cativeiro de Josias, Jeoiaquim e Zedequias; a descendência pós-exílica através de Jeconias (Joaquim), Zorobabel e seus descendentes.',
    exposition: 'Este capítulo é a certidão de garantia da promessa messiânica: a linhagem real de Davi sobreviveu ao colapso político, ao incêndio do Templo e às correntes do cativeiro babilônico. Ao estender a lista até Zorobabel e além, o autor assegura que o herdeiro legítimo do trono eterno continua preservado.',
    life_application: 'Nenhuma circunstância adversa ou crise temporal é capaz de anular aquilo que Deus prometeu de forma irrevogável. A promessa divina sobre a sua vida permanece viva mesmo quando tudo parecer destruído.',
  },
  {
    book: '1 Crônicas',
    chapter: 4,
    section_order: 1,
    section_title: 'A Oração Fervorosa de Jabez e a Herança Territorial de Simeão',
    verse_range: '1-43',
    biblical_text: 'Outras linhagens de Judá; o destaque comovente para Jabez, mais ilustre que seus irmãos, cuja mãe deu à luz com dores; a oração de Jabez pedindo bênção, dilatação de fronteiras, a mão divina e preservação do mal, sendo plenamente atendido por Deus; os termos e a expansão de Simeão até o monte Seir.',
    exposition: 'Em meio a extensas listas de nomes, a biografia de Jabez brilha como um farol de fé e superação espiritual. Ele não permitiu que o estigma de dor associado ao seu nascimento definisse o seu destino; clamou com ousadia e o Senhor reverteu o sofrimento em nobreza de vida e expansão ministerial.',
    life_application: 'Não aceite rótulos de dor, limitações ou derrotas do passado para definir o seu futuro. Clame a Deus com fé sincera pedindo que a Sua boa mão esteja com você, dilatando suas fronteiras e guardando seus passos.',
  },
  {
    book: '1 Crônicas',
    chapter: 5,
    section_order: 1,
    section_title: 'As Tribos Transjordanianas: A Perda da Primogenitura de Rúben e o Clamor na Batalha',
    verse_range: '1-26',
    biblical_text: "A primogenitura perdida por Rúben por profanar o leito paterno passa aos filhos de José, embora o cetro pertença a Judá; Rúben, Gade e meia tribo de Manassés clamam a Deus em combate contra os hagarenos e são socorridos 'porque confiaram nEle'; a posterior idolatria e o cativeiro nas mãos dos reis assírios Pul e Tiglate-Pileser.",
    exposition: 'O capítulo contrapõe vitória pela fé e tragédia pela apostasia: os guerreiros transjordanianos venceram grandes batalhas quando clamaram a Deus em meio à peleja, mas caíram sob cativeiro assírio quando prostituíram seus corações aos deuses da terra, ensinando a necessidade de perseverança contínua.',
    life_application: 'A vitória espiritual alcançada no passado não garante imunidade presente se você relaxar a sua vigilância. Mantenha seu coração dependente do Senhor e clame a Ele em cada batalha cotidiana.',
  },
  {
    book: '1 Crônicas',
    chapter: 6,
    section_order: 1,
    section_title: 'A Linhagem Sacerdotal de Levi: O Ministério da Música e as Cidades de Refúgio',
    verse_range: '1-81',
    biblical_text: 'A genealogia dos sumos sacerdotes a partir de Arão até o cativeiro sob Jozadaque; os músicos estabelecidos por Davi diante da casa do Senhor: Hemã, Asafe e Etã; os serviços dos levitas e a designação minuciosa de suas cidades e arrabaldes em Israel.',
    exposition: 'O cronista dedica o capítulo central das genealogias à tribo de Levi, enfatizando a adoração litúrgica e a ordem sacerdotal. A música não era entretenimento secundário, mas ministério profético ordenado para proclamar a glória do Senhor diante da Arca de forma ininterrupta.',
    life_application: 'Dedique o melhor dos seus dons, tempo e talentos para ministrar e adorar a Deus com excelência e santidade. O serviço desinteressado no altar da presença do Pai é a mais nobre vocação humana.',
  },
  {
    book: '1 Crônicas',
    chapter: 7,
    section_order: 1,
    section_title: 'As Tribos de Issacar, Benjamim, Naftali, Manassés, Efraim e Aser: Força e Restauração',
    verse_range: '1-40',
    biblical_text: 'O registro dos homens valentes de Issacar; a multiplicação vigorosa de Benjamim após a quase extinção em Juízes; Naftali e Manassés; o luto de Efraim pelos filhos mortos em Gate e o consolo com o nascimento de Berias, de cuja linhagem descendeu Josué; as linhagens seletas de Aser.',
    exposition: 'O catálogo celebra o vigor militar e a capacidade comunitária de reconstrução. O comovente episódio do choro de Efraim por seus filhos e a restauração que gerou Josué demonstra que Deus cura as estações de luto e renova a liderança a partir de cinzas de perdas dolorosas.',
    life_application: 'Não desanime perante perdas ou fases de desgosto familiar. Deus consola a alma ferida, restaura as forças e é poderoso para suscitar novos frutos de vitória onde houve choro.',
  },
  {
    book: '1 Crônicas',
    chapter: 8,
    section_order: 1,
    section_title: 'A Genealogia Detalhada de Benjamim e a Linhagem Familiar de Saul',
    verse_range: '1-40',
    biblical_text: 'A ampliação detalhada dos chefes de famílias de Benjamim habitando em Jerusalém e Gibeom; a linhagem direta de Quis, pai de Saul; a descendência de Saul incluindo Jônatas, Meribe-Baal (Mefibosete) e arqueiros valorosos capazes de atirar com ambas as mãos.',
    exposition: 'A ênfase renovada em Benjamim prepara a entrada narrativa de Saul e Davi. O cronista homenageia os remanescentes de Benjamim que permaneceram leais à dinastia davídica após a cisão monárquica, destacando homens de habilidade técnica e bravura militar notável.',
    life_application: 'Valorize a fidelidade nas relações e o desenvolvimento dos seus dons profissionais. O aperfeiçoamento diligente das habilidades individuais coopera para o fortalecimento da comunidade da fé.',
  },
  {
    book: '1 Crônicas',
    chapter: 9,
    section_order: 1,
    section_title: 'Os Primeiros Repatriados em Jerusalém: Sacerdotes, Porteiros e Guardiões do Templo',
    verse_range: '1-44',
    biblical_text: 'O retorno do cativeiro e o reassentamento em Jerusalém de israelitas, sacerdotes e levitas; o ofício vital dos porteiros chefiados por Salum, responsáveis pelas entradas, utensílios sagrados e pães da proposição; a repetição da árvore genealógica de Saul.',
    exposition: 'O capítulo faz a ponte direta entre a genealogia ancestral e a realidade concreta dos leitores pós-exílicos que haviam voltado de Babilônia. Os porteiros e padeiros do santuário recebem destaque sagrado: na comunidade restaurada, a vigilância diligente e o serviço zeloso nos bastidores são essenciais para manter a santidade.',
    life_application: 'Não encare tarefas ministeriais ou responsabilidades de apoio como funções menores. A fidelidade na guarda dos detalhes, a pontualidade e o serviço silencioso nos bastidores sustentam a ordem e a bênção de Deus.',
  },
  {
    book: '1 Crônicas',
    chapter: 10,
    section_order: 1,
    section_title: 'A Batalha de Gilboa e o Veredito Teológico sobre a Queda de Saul',
    verse_range: '1-14',
    biblical_text: "A derrota no monte Gilboa e a morte de Saul e seus filhos; o despojo filisteu e o resgate valoroso dos homens de Jabes-Gileade; a síntese teológica explicativa: 'Assim morreu Saul por causa da sua infidelidade... e porque consultou uma médium e não buscou ao Senhor; pelo que o Senhor o entregou à morte e transferiu o reino a Davi'.",
    exposition: 'Ao contrário dos livros de Samuel que detalham toda a vida de Saul, o cronista resume todo o reinado do primeiro rei em um único capítulo que expõe sua morte e a causa de sua ruína espiritual. A transgressão da Lei e a consulta ao ocultismo selaram sua desqualificação moral, abrindo caminho para o reino de Davi.',
    life_application: 'A verdadeira causa das derrotas espirituais repousa na infidelidade interior e na busca de soluções fora da presença de Deus. Busque ao Senhor com coração íntegro e fuja de qualquer atalho moral.',
  },
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = '1 Crônicas' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '1 Crônicas'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '1 Crônicas' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 1 Crônicas 1 a 10 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 1 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
