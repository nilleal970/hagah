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
    chapter: 52,
    section_order: 1,
    section_title: 'O Despertar de Sião em Vestes de Formosura: Os Pés do Mensageiro da Paz e o Servo que Espargirá as Nações',
    verse_range: '1-15',
    biblical_text: 'Convocação urgente para Sião despertar, revestir-se de fortaleza e trajar suas roupas de formosura, pois os incircuncisos e imundos não mais entrarão em seus portais; ordem para sacudir o pó, erguer-se do chão e soltar as correntes que atavam o pescoço da filha cativa; proclama que o povo foi vendido por nada e será resgatado sem pagamento de prata; celebra a formosura sobre os montes dos pés daquele que traz boas-novas, proclamando paz, salvação e o reinado de Deus; as sentinelas de Sião cantam em uníssono ao verem diante dos próprios olhos o retorno do Senhor; as ruínas de Jerusalém rompem em alegria pelo consolo e redenção divina manifesta perante todas as nações; introduz o Servo que prosperará e será exaltado soberanamente, cujo aspecto outrora desfigurado causará espanto a povos e silenciará monarcas quando contemplarem o que nunca lhes havia sido anunciado.',
    exposition: 'Isaías 52 articula a transição dramática da escravidão para a liberdade celebrada pela liturgia dos portais de Sião. A teologia do anúncio salvífico (\'o teu Deus reina\') culmina no prelúdio da exaltação do Servo do Senhor, cuja dignidade emerge não de triunfos militares convencionais, mas da superação gloriosa do sofrimento que estarrece as cortes imperiais.',
    life_application: 'Desperte sua esperança, sacuda o desânimo e revista-se da dignidade que a fé em Deus proporciona. Seja um portador ativo de mensagens construtivas e pacificadoras, compartilhando consolo e retidão com aqueles que atravessam momentos de abatimento.',
  },
  {
    book: 'Isaías',
    chapter: 53,
    section_order: 1,
    section_title: 'O Quarto Cântico do Servo Sofredor: A Expiação Vicária, o Silêncio Manso e a Vitória com os Grandes',
    verse_range: '1-12',
    biblical_text: 'Indagação sobre quem creu na mensagem proclamada e a quem foi revelada a força salvífica do Criador; o Servo brota como renovo modesto e como raiz em solo árido, sem atrativo físico extraordinário que chamasse a atenção humana; homem de dores experimentado nos padecimentos mais profundos, desprezado e rejeitado pelos homens, de quem se escondia o rosto; a comunidade confessa seu erro histórico reconhecendo que Ele carregou pessoalmente as enfermidades alheias e levou sobre Si os pesares humanos, sendo ferido e traspassado por nossas transgressões e esmagado por nossas iniquidades; o castigo que nos traz a paz recaiu sobre Ele e por Suas feridas fomos curados; todos andavam errantes como ovelhas desgarradas, mas o Senhor fez convergir sobre Ele a iniquidade de todos; oprimido e aflito, não abriu a Sua boca, conduzido silencioso como cordeiro ao matadouro e ovelha muda perante Seus tosquiadores; cortado da terra dos viventes e sepultado com os ímpios e com o rico em Sua morte, embora nunca houvesse praticado violência nem mentira; agradou ao plano do Senhor conduzi-lO à dor como oferta pelo pecado para ver Sua semente, prolongar Seus dias e justificar a muitos pela satisfação de Sua alma, sendo coroado com a herança dos fortes por ter intercedido pelos transgressores.',
    exposition: 'Isaías 53 constitui o coração teológico supremo da profecia hebraica e a culminação dos Cânticos do Servo (Ebed Yahweh). A doutrina da expiação substitutiva e vicária é exposta com clareza incomparável: a dívida moral da comunidade é absorvida pela obediência sacrificial e silenciosa do Justo, desarmando o ciclo da culpa humana e inaugurando a justificação imputada e a exaltação cósmica do Mediador.',
    life_application: 'Reconheça com profunda gratidão o valor infinito do sacrifício redentor e do perdão imerecido que Deus concedeu à sua vida. Responda a essa graça vivendo com humildade, integridade e espírito de mansidão, intercedendo e praticando o amor restaurador em favor do seu próximo.',
  },
  {
    book: 'Isaías',
    chapter: 54,
    section_order: 1,
    section_title: 'O Cântico da Estéril e a Tenda Alargada: A Aliança Perpétua de Paz e as Muralhas de Safira',
    verse_range: '1-17',
    biblical_text: 'Convocação àquela que não dava à luz para romper em brados de alegria, pois os filhos da abandonada serão mais numerosos que os da casada; ordem para alargar o espaço da tenda, estender as cortinas, alongar as cordas e firmar bem as estacas, pois ela se espalhará à direita e à esquerda e sua descendência herdará nações e povoará cidades desertas; afirma que a vergonha da juventude e o opróbrio da viuvez serão esquecidos, pois o Criador é o seu Marido e o Santo de Israel o seu Redentor; o Senhor acolhe Sião como mulher aflita de espírito, declarando: \'Por um breve momento te abandonei, mas com grande compaixão te acolherei; com amor eterno me compadecerei de ti\'; evoca a aliança dos dias de Noé afirmando que os montes podem recuar e as colinas tremer, mas a Sua benignidade e a Sua aliança de paz jamais serão abaladas; promete reconstruir a cidade aflita com safiras, ágatas e carbúnculos, onde todos os filhos serão instruídos pelo Senhor desfrutando de grande paz; conclui que nenhuma arma forjada contra ela prevalecerá e toda língua acusadora será refutada, pois esta é a herança dos servos do Senhor.',
    exposition: 'Isaías 54 é a resposta direta e imediata à obra redentora do Servo no capítulo anterior. A fecundidade espiritual inexplicável e a estabilidade da nova Jerusalém assentam-se sobre a aliança inquebrável de benignidade paternal (hesed), superando as memórias de luto e cativeiro para edificar uma comunidade fundada em justiça inexpugnável.',
    life_application: 'Não meça suas perspectivas de futuro pelas limitações materiais ou cicatrizes do passado. Amplie sua visão de fé e generosidade, descansando na aliança de proteção e fidelidade eterna que Deus sustenta sobre a sua caminhada.',
  },
  {
    book: 'Isaías',
    chapter: 55,
    section_order: 1,
    section_title: 'O Convite às Águas da Graça e a Aliança com Davi: Os Pensamentos Mais Altos e a Palavra Frutífera',
    verse_range: '1-13',
    biblical_text: 'Convite irrestrito a todos os sedentos para irem às fontes e a quem não tem recursos para comprar alimento, vinho e leite sem dinheiro e sem custo algum; questiona por que se gasta dinheiro naquilo que não é pão e o fruto do trabalho no que não satisfaz; promete firmar uma aliança perpétua assegurando as firmes e fiéis misericórdias prometidas a Davi, constituído como testemunha e líder dos povos; exorta a buscar ao Senhor enquanto se pode achar e invocá-lO enquanto está próximo; conclama o perverso a abandonar seu caminho e o injusto seus maus pensamentos, voltando-se para o Senhor que é generoso em perdoar; revela que os pensamentos e caminhos de Deus superam os caminhos humanos assim como os céus são mais altos que a terra; assim como a chuva e a neve descem do céu regando a terra e dando semente ao semeador e pão ao que come, assim a palavra divina não voltará vazia, mas cumprirá todo o Seu propósito; encerra proclamando a saída com alegria e a substituição dos espinheiros pelo cipreste e da sarça pela murta, servindo de testemunho eterno ao Senhor.',
    exposition: 'O capítulo 55 expressa a universalidade da graça salvífica através de um dos mais comoventes convites literários da profecia bíblica. A gratuidade da redenção desconstrói os esforços humanos autônomos e mercantilistas, ancorando o futuro histórico da comunidade na infalibilidade operante da palavra revelada que frutifica sem retrocesso.',
    life_application: 'Busque aquilo que preenche verdadeiramente o espírito em vez de desperdiçar tempo e energia em buscas vazias que não saciam a alma. Aproxime-se de Deus em oração, acolhendo o Seu perdão misericordioso e descansando na certeza de que os planos dEle são mais elevados e perfeitos.',
  },
  {
    book: 'Isaías',
    chapter: 56,
    section_order: 1,
    section_title: 'A Casa de Oração para Todos os Povos e o Amparo ao Estrangeiro: A Justiça Prática e a Repreensão aos Guias Cegos',
    verse_range: '1-12',
    biblical_text: 'O Senhor ordena guardar o direito e praticar a justiça, pois a Sua salvação está prestes a chegar e a Sua retidão a manifestar-se; pronuncia bênção sobre o indivíduo que observa o descanso solene e resguarda sua mão de praticar o mal; acolhe com carinho o estrangeiro e o eunuco, instruindo-os a não dizerem que estão excluídos do povo divino; aos eunucos e estrangeiros que guardam as ordenanças e se apegam à Sua aliança, o Senhor promete conceder memorial e nome duradouro dentro dos Seus muros, melhor do que filhos e filhas; promete conduzi-los ao Seu santo monte e aceitar com alegria seus holocaustos e sacrifícios sobre o Seu altar, proclamando: \'A minha casa será chamada casa de oração para todos os povos\'; em contraponto severo, o texto repreende os líderes e sentinelas negligentes do povo, comparados a cães mudos que não ladram, pastores adormecidos e gananciosos que buscam unicamente seu próprio proveito e banquetes desregrados.',
    exposition: 'Isaías 56 inaugura a última grande divisão canônica do livro (Trito-Isaías, capítulos 56 a 66). O capítulo rompe de forma profética com preconceitos sociorreligiosos ao acolher plenamente categorias historicamente marginalizadas (estrangeiros e eunucos) na comunhão do templo, estabelecendo a universalidade da casa de oração e confrontando a corrupção de lideranças autocentradas.',
    life_application: 'Pratique a inclusão acolhedora, a equidade e o respeito sem qualquer tipo de preconceito no seu círculo social e de fé. Exerça responsabilidade moral com as funções de zelo e liderança que lhe forem confiadas, fugindo do comodismo e do egoísmo.',
  },
  {
    book: 'Isaías',
    chapter: 57,
    section_order: 1,
    section_title: 'O Descanso do Justo e a Habitação com o Contrito: A Denúncia da Idolatria e a Paz para os de Longe e de Perto',
    verse_range: '1-21',
    biblical_text: 'Constatação de que o homem justo e piedoso perece sem que ninguém aplique isso ao coração, sem compreender que o reto é recolhido da presença do mal e entra na paz, descansando em seu leito; confronto contundente contra os filhos da infidelidade que zombam dos justos e praticam rituais degradantes sob os carvalhos e nas fendas das rochas, enviando tributos aos vales e buscando alianças supersticiosas que nada aproveitam; o Senhor afirma que os ídolos serão levados pelo vento e dissipados como um sopro, enquanto quem nEle confia herdará a terra e possuirá o Seu santo monte; ordem solene para desimpedir o caminho e remover qualquer tropeço da vereda do povo; o Alto e Sublime que habita na eternidade e cujo nome é Santo declara Sua morada tanto nas alturas celestes quanto ao lado do espírito contrito e humilhado para vivificar o ânimo dos abatidos; afirma que não contenderá para sempre, mas curará as feridas daquele que se quebranta, proclamando: \'Paz, paz para o que está longe e para o que está perto\', reafirmando que para os ímpios obstinados não há paz, pois são como mar agitado que arroja lama.',
    exposition: 'O capítulo 57 une a transcendência absoluta da divindade (\'o Alto e Sublime que habita a eternidade\') à Sua iminência compassiva mais terna: Deus habita pessoalmente com o coração contrito e humilde. A denúncia da apostasia idólatra desemboca no consolo restaurador onde o Criador remove os tropeços e proclama a reconciliação universal a todos os seres humanos, próximos e distantes.',
    life_application: 'Cultive a contrição de espírito e a humildade sincera, lembrando-se de que a grandeza de Deus se manifesta ao lado daqueles que reconhecem suas carências. Busque a paz genuína com as pessoas e apoie os que precisam de consolo e encorajamento no dia a dia.',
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

console.log(`\n🎉 Seed de Isaías 52 a 57 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
