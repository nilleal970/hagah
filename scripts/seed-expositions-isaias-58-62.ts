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
    book: 'Isaías',
    chapter: 58,
    section_order: 1,
    section_title: 'O Jejum Verdadeiro e o Resgate da Justiça Social: A Quebra dos Jugos e o Reparador de Brechas',
    verse_range: '1-14',
    biblical_text: 'Ordem profética para clamar em alta voz como trombeta, denunciando a incoerência do povo que busca a Deus diariamente com rituais formais enquanto explora trabalhadores e promove contendas; o Criador esclarece a natureza do jejum que Ele escolhe: soltar as correntes da injustiça, desfazer os laços da opressão, repartir o pão com o faminto, recolher o desamparado e vestir o despido sem ignorar o próprio semelhante; quando isso ocorrer, a luz romperá como a aurora, a cura brotará depressa, a retidão irá adiante e a glória do Senhor será a retaguarda; a alma sedenta será saciada como jardim regado e o servo será chamado reparador de brechas e restaurador de caminhos habitáveis; exorta ao respeito ao repouso sagrado, encontrando deleite na comunhão com o Senhor e cavalgar sobre as alturas da terra.',
    exposition: 'Isaías 58 expõe a separação fatal entre piedade formalista e ética social prática. A abstinência de alimentos é desprovida de valor espiritual se coexistir com a exploração econômica e a indiferença ao vulnerável; o jejum aceito por Deus atua como força ativa de libertação comunitária, convertendo a religiosidade exterior em solidariedade tangível que cura as feridas sociais da cidade.',
    life_application: 'Não reduza a fé a práticas exteriores ou rituais vazios que não afetam a maneira como você trata as pessoas. Pratique a generosidade ativa, estenda a mão aos necessitados e seja um reconstrutor de pontes e entendimento na sua comunidade.',
  },
  {
    book: 'Isaías',
    chapter: 59,
    section_order: 1,
    section_title: 'A Barreira das Iniquidades e a Armadura do Redentor: A Confissão Comunitária e a Aliança do Espírito',
    verse_range: '1-21',
    biblical_text: 'Afirmação categórica de que a mão do Senhor não está encurtada para salvar nem o Seu ouvido agravado para ouvir, mas as transgressões e injustiças do povo criaram separação e ocultaram a face divina; denúncia da corrupção forense, onde a mentira gera ilusões e os planos malévolos chocam ovos de serpente; confissão comunitária reconhecendo que o direito retrocedeu, a justiça pôs-se ao largo e a verdade tropeçou nas praças públicas; o Senhor contempla a ausência de retidão e estupefaz-se por não haver intercessor algum; Ele mesmo reveste-se de justiça como couraça e coloca o capacete da salvação, avançando com zelo para retribuir segundo as obras; profetiza a vinda do Redentor a Sião para os que se desviam do erro em Jacó, estabelecendo o pacto de que o Seu Espírito e as Suas palavras não se apartarão de sua descendência para sempre.',
    exposition: 'O capítulo 59 articula uma análise forense precisa sobre como o colapso moral e a omissão dos justos degradam a esfera pública. Perante a inércia dos intercessores humanos, o próprio Deus assume a condição de Guerreiro da Aliança, intervindo pessoalmente na história para restabelecer a verdade, vindicar os oprimidos e firmar uma comunhão perene sustentada pelo Espírito.',
    life_application: 'Examine com sinceridade suas escolhas para não permitir que atitudes desonestas ou omissões criem barreiras em sua relação com Deus e com o próximo. Defenda a verdade e a retidão nas praças da vida cotidiana, mantendo o coração aberto ao perdão e à direção do Espírito.',
  },
  {
    book: 'Isaías',
    chapter: 60,
    section_order: 1,
    section_title: 'O Resplendor de Sião e a Afluência das Nações: A Luz Perpétua e o Fim dos Muros da Violência',
    verse_range: '1-22',
    biblical_text: 'Convocação jubilosa para Sião levantar-se e resplandecer, pois a sua luz despontou e a glória do Senhor nasceu sobre ela; enquanto densas trevas cobrem os povos da terra, sobre Jerusalém surge o brilho do Criador; povos e governantes caminham atraídos por esse fulgor, trazendo os filhos de Sião de longe e as filhas carregadas nos braços; multidões de camelos de Midiã e Efá trazem ouro e incenso de Sabá proclamando louvores; os rebanhos de Quedar e Nebaiote são acolhidos para ornar o santuário; os navios de Társis conduzem os dispersos com prata e ouro; as portas da cidade permanecem abertas continuamente para acolher as riquezas e a homenagem das nações; o Senhor transforma a carência em abundância, substituindo bronze por ouro e ferro por prata, tornando a paz o governo da cidade e o louvor as suas portas; o sol e a lua deixam de ser a luz necessária, pois o Senhor torna-se a luz eterna e inesgotável.',
    exposition: 'Isaías 60 celebra a teofania da nova Jerusalém como polo atrativo e acolhedor de todas as culturas e povos. A superação das trevas universais não ocorre por aniquilação militar, mas pela irradiação soberana da glória de Deus presente em Sião, desmantelando a violência terrena e inaugurando uma civilização cósmica guiada pela paz perpétua e pela justiça restaurada.',
    life_application: 'Viva de modo a refletir a luz, a bondade e a esperança de Deus em ambientes marcados pelo desânimo ou pela confusão. Mantenha portas e corações abertos para o acolhimento fraterno, confiando na providência do Senhor que supre necessidades e traz paz duradoura.',
  },
  {
    book: 'Isaías',
    chapter: 61,
    section_order: 1,
    section_title: 'O Espírito do Senhor e o Ano Aceitável: Boas-Novas aos Humildes e Carvalhos de Justiça',
    verse_range: '1-11',
    biblical_text: 'O mensageiro ungido proclama que o Espírito do Soberano Senhor está sobre Ele porque o ungiu para anunciar boas-novas aos quebrantados, curar os de coração ferido, proclamar libertação aos cativos e abertura de prisão aos encarcerados; comissionado para proclamar o ano aceitável do Senhor e o dia da vingança de nosso Deus, consolando os que choram em Sião; concede coroa em lugar de cinzas, óleo de alegria em vez de pranto e vestes de louvor no lugar de espírito abatido; os restaurados serão chamados carvalhos de justiça, plantação do Senhor para manifestação de Sua glória; reconstruirão ruínas antigas e restaurarão cidades desoladas há muitas gerações; o Senhor declara Seu amor pelo direito e Seu ódio à rapina e à iniqüidade, firmando aliança eterna com Sua semente; o ungido celebra com imenso regozijo por ter sido revestido com vestes de salvação e coberto com o manto da justiça, como noivo que se orna com diadema e noiva com suas joias, enquanto o solo faz brotar a retidão perante as nações.',
    exposition: 'Isaías 61 é um dos mais sublimes manifestos jubilares da teologia bíblica. A investidura pneumatológica do Ungido destina-se expressamente à emancipação dos humilhados, redefinindo o Ano da Graça não apenas como anistia jurídica abstrata, mas como regeneração social, psicológica e histórica completa onde cinzas de desolação são transformadas em árvores frondosas de justiça.',
    life_application: 'Disponha sua vida para ser um canal de consolo, cura e esperança para as pessoas feridas pelas dificuldades da jornada. Deixe que a alegria do Senhor substitua o abatimento interior, cooperando ativamente para restaurar relacionamentos e edificar o ambiente ao seu redor.',
  },
  {
    book: 'Isaías',
    chapter: 62,
    section_order: 1,
    section_title: 'O Novo Nome de Sião e as Sentinelas nos Muros: O Desposório da Terra e a Estrada dos Remidos',
    verse_range: '1-12',
    biblical_text: 'Declaração de zelo incondicional por amor de Sião que não descansará nem se calará até que a sua retidão resplandeça como a alvorada e a sua salvação como tocha ardente; os povos contemplarão a sua justiça e todos os reis a sua glória, sendo chamada por um nome novo que a própria boca do Senhor pronunciará; Sião será uma coroa formosa na mão do Criador e um diadema real no domínio do seu Deus; nunca mais será chamada Abandonada nem a sua terra Desolada, mas o seu nome será Hefzibá (O meu prazer nela está) e a sua terra Beulá (Casada), pois o Senhor compraz-se nela como o noivo se alegra com a noiva; o profeta estabelece sentinelas vigilantes sobre os muros de Jerusalém que não descansarão de dia nem de noite, convocando os intercessores a não darem trégua a Deus até que Ele restabeleça a cidade como motivo de louvor na terra; ordem para aterrar o caminho, limpar as pedras da estrada, erguer o estandarte aos povos e proclamar até aos confins do mundo que a salvação chegou acompanhada de Seu galardão.',
    exposition: 'O capítulo 62 articula a transformação da identidade comunitária mediante o poder da palavra divina criadora. A mudança dos nomes reflete a substituição do opróbrio histórico pela dignidade conferida pelo amor esponsal de Deus, sustentada por uma rede incessante de intercessores que mantêm a vigilância orante até a consumação pública da redenção.',
    life_application: 'Cultive a perseverança na oração e o zelo contínuo pelos seus propósitos e pela sua família, sem esmorecer diante do cansaço. Lembre-se de que o seu valor e dignidade procedem do amor de Deus, que renova a sua história e coloca novos horizontes em seus caminhos.',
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
  WHERE (book = 'Isaías' OR book = 'Isaias') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Isaías 58 a 62 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
