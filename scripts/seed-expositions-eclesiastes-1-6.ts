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
    book: 'Eclesiastes',
    chapter: 1,
    section_order: 1,
    section_title: 'A Transitoriedade Debaixo do Sol: Os Ciclos da Natureza e o Limite do Esforço Humano',
    verse_range: '1-18',
    biblical_text: 'Palavras do Pregador, filho de Davi, rei em Jerusalém; proclama a transitoriedade de todas as coisas e indaga que proveito tem o homem de todo o seu trabalho com que se afadiga debaixo do sol; descreve as gerações que passam enquanto a terra permanece, o sol que se levanta e se põe, o vento que sopra em círculos e os rios que correm para o mar sem nunca enchê-lo; afirma que nada há de novo debaixo do sol e que a memória das gerações anteriores se desfaz; aplica o coração a investigar com sabedoria tudo o que se faz sob o céu, constatando que o muito saber traz inquietação e que quem acrescenta conhecimento também amplia o sofrimento.',
    exposition: 'Eclesiastes 1 inaugura o livro estabelecendo a tensão existencial central: o homem confinado à perspectiva horizontal e puramente terrena (\'debaixo do sol\') depara-se com a finitude intransponível dos ciclos cósmicos e das buscas intelectuais. O termo \'vaidade\' (hebel) não denota niilismo desesperado, mas a fugacidade vaporosa da vida temporal que não encontra propósito autônomo em si mesma.',
    life_application: 'Não coloque sua identidade ou expectativa definitiva em realizações passageiras deste mundo. Reconheça a brevidade dos ciclos da vida e busque fundamentar seus dias no propósito que transcende o tempo presente.',
  },
  {
    book: 'Eclesiastes',
    chapter: 2,
    section_order: 1,
    section_title: 'A Investigação dos Prazeres e Grandes Obras: O Vazio do Acúmulo e o Dom da Gratidão Diária',
    verse_range: '1-26',
    biblical_text: 'O Pregador experimenta a alegria e os prazeres, construindo grandes obras, palácios, vinhas, pomares, acumulando prata, ouro e tesouros de monarcas, superando todos os predecessores em grandeza; contudo, ao examinar tudo o que suas mãos realizaram, constatou que tudo era ilusão passageira e aflição de espírito; reflete sobre o sábio e o insensato, reconhecendo que a morte atinge igualmente a ambos e que o fruto de seu labor poderá ficar para quem nunca trabalhou por ele; conclui que a melhor atitude para o homem é comer, beber e desfrutar do bem de seu trabalho, reconhecendo que isso provém da mão generosa de Deus.',
    exposition: 'O capítulo 2 desconstrói as ilusões do hedonismo e do ativismo edificador desvinculados do Criador. A frustração diante da inevitabilidade da morte e da perda do controle sucessório direciona a alma para o desfrute modesto e grato do cotidiano: o trabalho honesto e o descanso simples são dons graciosos concedidos por Deus, e não conquistas autossuficientes.',
    life_application: 'Aprecie com equilíbrio e gratidão o fruto do seu trabalho e a convivência saudável do dia a dia. Evite a obsessão exaustiva por posses materiais e reconheça que a satisfação legítima é uma dádiva que emana das mãos de Deus.',
  },
  {
    book: 'Eclesiastes',
    chapter: 3,
    section_order: 1,
    section_title: 'O Tempo Determinado para Cada Propósito: A Eternidade no Coração e o Julgamento da Opressão',
    verse_range: '1-22',
    biblical_text: 'Proclama que tudo tem a sua ocasião própria e há tempo para todo propósito debaixo do céu: tempo de nascer e morrer, plantar e colher, matar e curar, derrubar e edificar, chorar e rir, abraçar e afastar-se, calar e falar, amar e odiar, tempo de guerra e tempo de paz; afirma que Deus fez tudo formoso em seu devido tempo e pôs a eternidade no coração do ser humano, sem que este possa esquadrinhar a obra divina do princípio ao fim; observa nos tribunais humanos a opressão no lugar da justiça, confortando-se na certeza de que Deus julgará tanto o justo quanto o perverso a seu tempo.',
    exposition: 'Eclesiastes 3 apresenta um dos mais célebres poemas ontológicos da Bíblia sobre o governo providencial do tempo. A simultaneidade entre a limitação temporal humana e a sede inata de eternidade (*\'olam*) instalada na consciência aponta para o Criador soberano, enquanto a garantia do julgamento escatológico restabelece a esperança perante a injustiça dos tribunais terrenos.',
    life_application: 'Aceite as diferentes estações da vida com paciência e serenidade, sabendo que cada fase tem seu aprendizado próprio. Mantenha os olhos na esperança eterna e não se desespere diante de injustiças, confiando no juízo soberano de Deus.',
  },
  {
    book: 'Eclesiastes',
    chapter: 4,
    section_order: 1,
    section_title: 'A Dor da Injustiça e o Valor da Cooperação: A Solidão do Mesquinho e o Cordão de Três Dobras',
    verse_range: '1-16',
    biblical_text: 'O Pregador contempla as lágrimas dos oprimidos que não encontram consolador diante da violência dos poderosos; reflete que grande parte da fadiga e perícia no trabalho decorre da inveja e da rivalidade entre as pessoas; censura o avarento solitário que não tem filhos nem irmãos e, mesmo assim, não cessa de trabalhar nem seus olhos se fartam de riquezas, sem jamais perguntar por quem se priva do descanso; exalta a excelência da parceria solidária: \'Melhor é serem dois do que um, porque têm melhor paga pelo seu trabalho; se um cair, o outro levanta o seu companheiro; e o cordão de três dobras não se quebra facilmente\'.',
    exposition: 'O capítulo 4 diagnostica a toxicidade da solidão competitiva e da alienação gerada pelo consumismo compulsivo. A clássica imagem do \'cordão de três dobras\' celebra a força inquebrável da solidariedade e da aliança mútua como antídoto contra as violências e o isolamento frio da sociedade de consumo.',
    life_application: 'Fuja da rivalidade desgastante e não permita que o foco no trabalho afaste você dos seus vínculos de amizade e família. Cultive relações de companheirismo e cooperação mútua, fortalecendo a rede de apoio que sustenta os passos nas horas difíceis.',
  },
  {
    book: 'Eclesiastes',
    chapter: 5,
    section_order: 1,
    section_title: 'A Reverência perante Deus e a Futilidade da Cobiça: O Falar Moderado e o Sono Tranquilo do Trabalhador',
    verse_range: '1-20',
    biblical_text: 'Adverte a guardar o pé quando entrar na casa de Deus, sendo mais pronto a ouvir do que a oferecer sacrifícios de tolos; que as palavras sejam poucas, pois Deus está nos céus e o homem na terra; exorta a cumprir sem demora os votos feitos ao Senhor, evitando que a boca conduza ao erro; observa que a opressão dos pobres na província é vigiada por instâncias superiores, mas Deus é mais alto que todos; denuncia que quem ama o dinheiro jamais se fartará de riquezas; doce é o sono do trabalhador, coma ele pouco ou muito, enquanto a fartura do rico não o deixa dormir; o homem veio nu do ventre de sua mãe e nu retornará.',
    exposition: 'Eclesiastes 5 aborda a pureza litúrgica no culto e os paradoxos da ganância material. A moderação verbal perante a majestade de Deus reflete sobriedade e respeito, ao passo que a inquietação noturna do acumulador avarento é contrastada com o sono reparador do trabalhador íntegro, que compreende a nulidade ontológica do apego à matéria diante da morte.',
    life_application: 'Aproxime-se de Deus com respeito, escutando com sinceridade e honrando os seus compromissos. Não viva escravizado pelo desejo incessante de acumular bens; valorize a consciência limpa, o descanso em paz e a simplicidade de uma vida transparente.',
  },
  {
    book: 'Eclesiastes',
    chapter: 6,
    section_order: 1,
    section_title: 'O Mal da Abundância sem Capacidade de Desfrute: A Insaciabilidade da Alma e o Destino Comum',
    verse_range: '1-12',
    biblical_text: 'O Pregador descreve uma amarga anomalia comum na sociedade: um homem a quem Deus deu riquezas, bens e honra, de modo que nada lhe falta do que a sua alma deseja, mas Deus não lhe concede o poder de desfrutar deles, sendo consumidos por um estranho; reflete que, ainda que alguém gerasse cem filhos e vivesse milhares de anos sem gozar do bem e sem sepultura honrada, melhor sorte teria um aborto; todo trabalho do homem é para a sua boca, e contudo o seu apetite nunca se satisfaz; indaga quem pode saber o que é bom para o homem durante os dias de sua existência efêmera que passa como sombra.',
    exposition: 'O capítulo 6 examina a distinção teológica e psicológica crucial entre \'possuir bens\' e \'ter a capacidade de desfrutá-los\'. A ausência da faculdade de deleite pacífico transforma o acúmulo material em tormento psicológico, ensinando que a satisfação interior é concessão soberana da graça divina, inalcançável pelo mero poder econômico humano.',
    life_application: 'Peça a Deus sabedoria e serenidade para desfrutar com moderação das bênçãos que você já possui. Não gaste suas forças correndo atrás de desejos insaciáveis; encontre contentamento no sustento presente e viva com generosidade e paz.',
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
  WHERE (book = 'Eclesiastes' OR book = 'eclesiastes') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Eclesiastes'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Eclesiastes' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Eclesiastes 1 a 6 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Eclesiastes: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Eclesiastes: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
