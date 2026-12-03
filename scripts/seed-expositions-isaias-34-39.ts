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
    chapter: 34,
    section_order: 1,
    section_title: 'O Julgamento Cósmico das Nações e a Desolação de Edom: A Espada Encharcada e o Livro do Senhor',
    verse_range: '1-17',
    biblical_text: 'Convocação solene de todas as nações e povos da terra para ouvirem o juízo; a indignação do Senhor derrama-se sobre todos os exércitos, dissolvendo as hostes celestes e enrolando os céus como um pergaminho; a espada de Deus desce sobre Edom em Bozra realizando um grande sacrifício; a terra transforma-se em pez ardente e enxofre em razão do ano de retribuições pela causa de Sião; ruínas desoladas tornam-se morada de corvos, chacais, animais do deserto e corujas; o texto convida a buscar no Livro do Senhor para comprovar que nenhuma dessas criaturas faltará, pois a Sua boca ordenou e o Seu Espírito as reuniu por sorteio de herança perpétua.',
    exposition: 'Isaías 34 emprega linguagem protoapocalíptica dramática para contrapor a opressão histórica de Edom à justiça vindicadora divina em favor do povo da aliança. A exortação para consultar o \'Livro do Senhor\' ressalta a inerrante precisão histórica e teológica das promessas proféticas, onde o orgulho imperial transforma-se em deserto habitado pelo esquecimento.',
    life_application: 'Confie na perfeita justiça e fidelidade das promessas divinas, sabendo que nenhuma palavra de Deus falha. Afaste do coração o rancor, a crueldade e o ressentimento, mantendo a firmeza moral sob o governo soberano do Senhor.',
  },
  {
    book: 'Isaías',
    chapter: 35,
    section_order: 1,
    section_title: 'O Florescimento do Deserto e a Estrada da Santidade: O Fortalecimento dos Fracos e a Alegria Eterna',
    verse_range: '1-10',
    biblical_text: 'O deserto e a terra ressequida regozijam-se e florescem abundantemente como o narciso com a glória do Líbano e o esplendor do Carmelo e de Sarom; ordem para fortalecer as mãos cansadas, firmar os joelhos vacilantes e dizer aos desanimados: \'Sede fortes, não temais; o vosso Deus virá com salvação\'; abrem-se os olhos dos cegos, destapam-se os ouvidos dos surdos, o coxo salta como o cervo e a língua do mudo canta jubilosa enquanto águas brotam no ermo; abre-se ali uma estrada chamada Caminho da Santidade, por onde não transitará nenhum imundo nem fera perigosa; os resgatados do Senhor voltarão e entrarão em Sião com cânticos de júbilo e eterna alegria sobre suas cabeças, fugindo a tristeza e o gemido.',
    exposition: 'O capítulo 35 atua como o glorioso contraponto escatológico ao deserto de juízo do capítulo anterior, encerrando a primeira grande divisão temática de Isaías (1 a 35). A transformação ecológica e física simboliza a redenção integral da criação e da dignidade humana, inaugurando a via sagrada que conduz os redimidos à comunhão alegre e perpétua com Deus.',
    life_application: 'Encoraje ativamente as pessoas ao seu redor que estejam abatidas, cansadas ou temerosas. Mantenha seus passos firmes no caminho da retidão e da integridade, vivendo com a alegre certeza de que o Senhor renova as forças e restaura os corações feridos.',
  },
  {
    book: 'Isaías',
    chapter: 36,
    section_order: 1,
    section_title: 'O Cerco de Senaqueribe e a Insolência do Rabsaqué: O Desafio aos Muros e o Silêncio Respeitoso',
    verse_range: '1-22',
    biblical_text: 'No décimo quarto ano do rei Ezequias, Senaqueribe, rei da Assíria, invade e conquista todas as cidades fortificadas de Judá; o comandante Rabsaqué é enviado com grande exército diante dos muros de Jerusalém junto ao aqueduto do tanque superior; confronta os ministros de Judá (Eliaquim, Sebna e Joá) zombando da confiança em alianças com o Egito, comparado a caniço quebrado que fura a mão, e questionando a confiança no Senhor cujos altares supunha terem sido removidos; fala deliberadamente em hebraico para aterrorizar os defensores sobre as muralhas, incitando o povo a render-se sob promessas de figos, videiras e cisternas; por ordem expressa do rei Ezequias, o povo mantém rigoroso e solene silêncio, sem responder uma só palavra ao insolente invasor.',
    exposition: 'Isaías 36 inicia a seção histórica central demonstrando a guerra psicológica empregada pelo totalitarismo assírio para quebrar a convicção religiosa e política de Judá. A atitude disciplinada do povo em calar-se diante da provocação pública reflete prudência, obediência à liderança legítima e entrega silenciosa da causa ao julgamento divino.',
    life_application: 'Não entre em disputas inflamadas nem responda a ofensas e agressões verbais no calor das emoções. Cultive o domínio próprio e o silêncio prudente perante provocações injustas, preservando sua integridade e serenidade interior.',
  },
  {
    book: 'Isaías',
    chapter: 37,
    section_order: 1,
    section_title: 'A Oração de Ezequias e o Livramento Soberano: A Resposta Profética e o Golpe do Anjo do Senhor',
    verse_range: '1-38',
    biblical_text: 'O rei Ezequias rasga suas vestes, cobre-se de pano de saco e entra na casa do Senhor, enviando mensageiros a Isaías declarando ser dia de angústia e parto sem forças; Isaías transmite a palavra divina encorajando a não temer as blasfêmias assírias; recebendo carta afrontosa de Senaqueribe zombando da impotência dos deuses das nações diante da Assíria, Ezequias sobe ao templo e estende a carta perante o Senhor, orando fervorosamente ao Deus único que governa todos os reinos para que livre Jerusalém e manifeste Sua soberania; o Senhor responde por meio de Isaías com um oráculo desmascarando o orgulho de Senaqueribe como mero machado em Suas mãos e pondo-lhe um anzol no nariz; o anjo do Senhor fere cento e oitenta e cinco mil homens no arraial assírio em uma só noite; Senaqueribe retira-se para Nínive e é assassinado por seus próprios filhos enquanto adorava no templo de seu ídolo Nisroque.',
    exposition: 'O capítulo 37 narra o ponto de inflexão militar e teológico da história monárquica de Judá. A oração teocêntrica de Ezequias transforma uma tragédia iminente em demonstração pública da supremacia de Javé sobre o maior poder bélico do mundo antigo, revelando a futilidade absoluta das potências humanas perante a autoridade do Senhor da história.',
    life_application: 'Apresente suas preocupações, cartas de cobrança e ameaças da vida diretamente diante de Deus em oração sincera. Confie que o Senhor é o verdadeiro defensor dos que O buscam, capaz de desatar nós e reverter cenários humanamente irreversíveis.',
  },
  {
    book: 'Isaías',
    chapter: 38,
    section_order: 1,
    section_title: 'A Enfermidade Mortal de Ezequias e o Retrocesso da Sombra: O Cântico de Restauração e os Quinze Anos',
    verse_range: '1-22',
    biblical_text: 'Ezequias adoece mortalmente e Isaías lhe transmite a ordem divina para ordenar sua casa, pois morrerá; o monarca volta o rosto para a parede e ora com lágrimas abundantes lembrando sua conduta íntegra e coração sincero perante Deus; antes que Isaías saia do pátio, o Senhor manda-o voltar e anunciar a concessão de mais quinze anos de vida e o livramento da cidade; concede como confirmação um sinal cósmico: o retrocesso de dez graus da sombra no relógio de sol de Acaz; Ezequias escreve um comovente cântico de agradecimento recordando a angústia da morte como tecelão que corta a trama, celebrando a salvação de sua alma da cova da corrupção pelo perdão de suas culpas; ordena aplicar pasta de figos sobre a úlcera inflamada para restabelecer a saúde e subir à casa de Deus.',
    exposition: 'Isaías 38 explora a fragilidade biológica e a dramaticidade existencial de um rei salvo de impérios militares, mas vulnerável à enfermidade física. A súplica sincera e a resposta graciosa de Deus articulam a eficácia da oração humilde associada ao uso dos recursos terapêuticos naturais (a pasta de figos), celebrando a vida como espaço pedagógico de louvor consciente e gratidão.',
    life_application: 'Busque a Deus em oração fervorosa nos momentos de debilidade e doença, valorizando também os cuidados práticos e médicos disponíveis. Agradeça diariamente pelo dom da vida e pela renovação das oportunidades, dedicando seus dias ao serviço e ao louvor sincero.',
  },
  {
    book: 'Isaías',
    chapter: 39,
    section_order: 1,
    section_title: 'A Visita dos Emissários da Babilônia e a Vaidade dos Tesouros: A Profecia do Exílio e a Palavra do Senhor',
    verse_range: '1-8',
    biblical_text: 'Merodaque-Baladã, rei da Babilônia, envia cartas e presentes a Ezequias ao saber de sua recuperação e do prodígio cósmico; Ezequias alegra-se com a embaixada e exibe imprudentemente aos diplomatas babilônicos todos os seus tesouros, prata, ouro, especiarias, unguentos e arsenais, nada restando em seu palácio ou domínio que não lhes mostrasse; o profeta Isaías comparece e indaga o que aqueles homens viram e de onde vieram; ouvindo a resposta complacente de Ezequias, Isaías profetiza com gravidade: \'Eis que virão dias em que tudo o que há em tua casa e que teus antepassados entesouraram até hoje será levado para a Babilônia; nada ficará, e alguns de teus próprios filhos serão feitos eunucos no palácio do rei babilônico\'; Ezequias responde submisso: \'Boa é a palavra do Senhor que disseste\', consolando-se por haver paz e segurança durante os seus próprios dias.',
    exposition: 'O capítulo 39 encerra a seção histórica e prepara a transição para a segunda parte de Isaías (capítulos 40 a 66). A ingenuidade de Ezequias ao vangloriar-se de seus tesouros perante a Babilônia ilustra o perigo sutil da vaidade que se segue a grandes livramentos, sinalizando que a futura ameaça existencial de Judá não viria mais da Assíria militarista, mas da Babilônia imperialista.',
    life_application: 'Vigie seu coração após momentos de grande vitória e sucesso para não cair na armadilha da vaidade ou da exibição fútil de bens e conquistas. Cultive a prudência com o que você expõe ao mundo e mantenha a responsabilidade ética em relação ao legado das futuras gerações.',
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

console.log(`\n🎉 Seed de Isaías 34 a 39 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
