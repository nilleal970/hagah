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
    chapter: 82,
    section_order: 1,
    section_title: 'O Tribunal dos Juízes da Terra: A Defesa do Vulnerável e o Fim da Opressão',
    verse_range: '1-8',
    biblical_text: 'Deus toma assento na congregação divina e julga no meio dos governantes e magistrados; confronta até quando julgarão com injustiça favorecendo a causa de ímpios; ordena expressamente fazer justiça ao aflito e ao órfão, defendendo os direitos do necessitado e espoliado; denuncia que os líderes caminham em trevas sem discernimento enquanto vacilam os alicerces morais da terra; embora chamados autoridades delegadas, morrerão como homens e cairão como qualquer príncipe; o salmista clama para que Deus se levante e herde todas as nações.',
    exposition: 'O Salmo 82 é uma contundente acusação jurídica divina contra a corrupção do judiciário e governantes humanos. A advertência bíblica estabelece que o exercício da autoridade pública é um encargo sob delegação divina intransigente: quando juízes toleram a opressão dos vulneráveis, desestabilizam os alicerces éticos e cósmicos da sociedade, atraindo o veredito inexorável do Juiz Supremo.',
    life_application: 'Exerça liderança, autoridade ou responsabilidades profissionais com rigor ético e imparcialidade. Defenda com dedicação os direitos dos fragilizados e lembre-se de que toda autoridade terrena prestará contas perante o Criador.',
  },
  {
    book: 'Salmos',
    chapter: 83,
    section_order: 1,
    section_title: 'A Oração perante a Coalizão das Nações: O Tumulto Inimigo e a Soberania do Altíssimo',
    verse_range: '1-18',
    biblical_text: 'Asafe roga para que Deus não guarde silêncio nem permaneça inerte enquanto adversários se alvoroçam e tramam contra o povo protegido por Deus; cataloga a confederação hostil de dez povos limítrofes, incluindo Edom, ismaelitas, Moabe, amonitas, amalequitas, filisteus, habitantes de Tiro e a Assíria, tramando exterminar o nome de Israel; pede que sejam desbaratados como Sísera no ribeiro de Quisom e como Midiã perante Gideão, dissipando-se como palha no redemoinho e fogo na floresta, para que reconheçam que somente o Senhor é o Altíssimo sobre toda a terra.',
    exposition: 'O Salmo 83 é o último salmo da coleção de Asafe no Saltério, enfrentando uma ameaça confederada que pretende apagar a memória da aliança redentora. A imprecação histórica apoia-se em precedentes do livro de Juízes, tendo como objetivo pedagógico final não a aniquilação cega dos povos, mas o reconhecimento universal de que Javé reina com soberania exclusiva sobre a história.',
    life_application: 'Não se deixe intimidar quando pressões e oposições parecerem se multiplicar ao redor de sua vida. Coloque sua confiança na soberania de Deus, orando para que os momentos de desafio revelem a grandeza e o senhorio do Criador.',
  },
  {
    book: 'Salmos',
    chapter: 84,
    section_order: 1,
    section_title: 'A Doce Saudade dos Átrios de Sião: O Ninho do Pardal, o Vale de Baca e o Sol Protetor',
    verse_range: '1-12',
    biblical_text: 'Os filhos de Corá suspiram pela formosura dos tabernáculos do Senhor dos Exércitos, com coração e carne clamando pelo Deus vivo; invejam com doçura o pardal e a andorinha que acham casa e ninho para seus filhotes junto aos altares sagrados; bem-aventurados os que habitam na Sua casa e aqueles cuja força repousa em Deus, que ao passarem pelo árido vale de Baca o transformam em fonte sob chuvas de bênçãos, indo de força em força até Sião; proclama que um dia em Seus átrios vale mais que mil em outro lugar e que o Senhor é sol e escudo, não negando bem algum aos íntegros.',
    exposition: 'O Salmo 84 é a pérola lírica da espiritualidade dos peregrinos rumo a Jerusalém. A imagem dos pequenos pássaros aninhados nos altares retrata o repouso aconchegante da alma resguardada na presença divina, enquanto a travessia de "Baca" (vale árido de lágrimas) ilustra o poder da graça que converte o sofrimento em manancial de renovação e crescimento interior.',
    life_application: 'Valorize a comunhão íntima com Deus como o maior privilégio e descanso da sua alma. Permita que a presença do Senhor transforme suas estações difíceis em fontes de aprendizado, caminhando com vigor renovado a cada novo dia.',
  },
  {
    book: 'Salmos',
    chapter: 85,
    section_order: 1,
    section_title: 'A Oração pelo Reavivamento da Terra: O Beijo da Misericórdia e Justiça e a Paz do Povo',
    verse_range: '1-13',
    biblical_text: 'A congregação celebra a graça de Deus que restabeleceu a sorte da terra e perdoou as iniquidades do povo pós-exílico; contudo, suplica por um reavivamento contínuo para afastar o desânimo e a tristeza residual: "Não tornarás a vivificar-nos, para que o teu povo se alegre em ti?"; o salmista põe-se à escuta do que Deus falará, assegurando que Ele anunciará paz aos Seus santos para que não voltem à insensatez; contempla a gloriosa reconciliação onde a graça e a verdade se encontram, e a justiça e a paz se beijam, com a terra produzindo seu aumento.',
    exposition: 'O Salmo 85 articula a tensão pós-exílica entre o retorno geográfico e a necessidade imperiosa de restauração moral e espiritual integral. A alegoria sublime onde atributos celestiais aparentemente contrastantes — "justiça e paz" — se abraçam e se beijam aponta para a reconciliação plenamente consumada na cruz e ressurreição de Cristo.',
    life_application: 'Busque a renovação espiritual diária para o seu coração e relacionamentos, não se contentando com uma fé mecânica. Promova a harmonia entre a verdade inegociável e a compaixão acolhedora em todas as suas atitudes.',
  },
  {
    book: 'Salmos',
    chapter: 86,
    section_order: 1,
    section_title: 'A Súplica da Pobreza e Dependência: O Coração Indiviso e a Grandeza sem Igual',
    verse_range: '1-17',
    biblical_text: 'Davi inclina seus ouvidos em súplica confessando-se pobre e necessitado; apela para a bondade, perdão e abundância de misericórdia divina para com todos os que O invocam; afirma com reverência que não há deus semelhante ao Senhor entre as divindades nem obras como as Suas, profetizando que todas as nações virão adorar perante a Sua face; faz a memorável petição de santificação: "Ensina-me, Senhor, o teu caminho, e andarei na tua verdade; une o meu coração ao temor do teu nome"; pede um sinal de favor perante adversários para confirmar que Deus é o seu consolo.',
    exposition: 'O Salmo 86 é a única oração estritamente davídica inserida no Livro III dos Salmos, marcada pela confissão humilde da própria carência perante a soberania incomparável de Deus. A prece pedindo um "coração indiviso" (yahed levavi) toca no âmago da disciplina espiritual bíblica: a superação da duplicidade e das divisões internas da alma mediante o temor reverente ao Criador.',
    life_application: 'Apresente suas vulnerabilidades e cansaços a Deus com humildade e inteireza. Peça ao Senhor um coração focado e sem divisões para andar com fidelidade na Sua verdade, descansando na grandeza do amor do Pai.',
  },
  {
    book: 'Salmos',
    chapter: 87,
    section_order: 1,
    section_title: 'A Glória da Cidade de Deus: O Registro dos Povos e a Cidadania Espiritual em Sião',
    verse_range: '1-7',
    biblical_text: 'O hino celebra os alicerces estabelecidos nos montes santos, declarando que o Senhor ama as portas de Sião mais do que todas as habitações de Jacó; coisas gloriosas são proclamadas sobre a Cidade de Deus; o oráculo divino menciona potências e etnias estrangeiras tradicionais — Raabe (Egito), Babilônia, Filístia, Tiro e Etiópia — declarando solenemente sobre cada uma delas: "Este nasceu ali"; o Senhor registra no censo dos povos que todos tiveram Sião como mãe espiritual; conclui com cânticos e danças exclamando: "Todas as minhas fontes estão em ti".',
    exposition: 'O Salmo 87 é um dos textos mais profundamente universalistas e missionários de todo o Antigo Testamento. Sião é retratada não como um reduto de exclusivismo étnico, mas como a metrópole redentora onde nações gentílicas antes hostis recebem certidão de novo nascimento espiritual, antecipando a universalidade da Igreja de Cristo que congrega fiéis de todas as tribos e línguas.',
    life_application: 'Acolha a amplitude e a diversidade da graça de Deus, que alcança pessoas de todas as origens e realidades. Encontre na presença do Senhor a fonte inesgotável de comunhão, renovação e paz para a sua caminhada.',
  },
  {
    book: 'Salmos',
    chapter: 88,
    section_order: 1,
    section_title: 'O Clamor das Trevas mais Profundas: A Alma Saturada de Males e o Amigo que se Torna Escuridão',
    verse_range: '1-18',
    biblical_text: 'Hemã, o ezraíta, clama de dia e de noite perante o Deus da sua salvação; confessa que sua alma está saturada de desgraças e sua vida encostada à beira da sepultura, como quem jaz prostrado entre os mortos sem memória; sente sobre si a mão pesada da ira divina e o peso de todas as ondas; amigos e conhecidos foram afastados, tornando-se abominação para eles; indaga se haverá prodígios entre os mortos ou se a misericórdia será anunciada na perdição; seus olhos desfalecem de aflição; o salmo encerra na mais sóbria penumbra: "Afastaste de mim amigos e companheiros; a minha companhia são as trevas".',
    exposition: 'O Salmo 88 é a elegia mais crua e desconcertante de todo o Saltério: é o único salmo individual que não encerra com uma resolução luminosa visível ou louvor antecipado. Contudo, o fato de o sofredor dirigir seu pranto contínuo ao "Deus da minha salvação" logo no primeiro versículo comprova a tenacidade da fé genuína, que se recusa a abandonar a Deus mesmo quando a escuridão parece ser a única companhia exterior.',
    life_application: 'Quando atravessar temporadas prolongadas de sofrimento silencioso, luto ou solidão sem respostas aparentes imediatas, não se afaste da oração. Continue derramando sua dor na presença de Deus, sabendo que Ele acolhe a sinceridade de quem não desiste de clamar.',
  },
  {
    book: 'Salmos',
    chapter: 89,
    section_order: 1,
    section_title: 'A Aliança Inquebrável com Davi, o Trono sob a Disciplina e a Doxologia Final do Livro III',
    verse_range: '1-52',
    biblical_text: 'Etã, o ezraíta, celebra eternamente as misericórdias do Senhor anunciando Sua fidelidade a todas as gerações; exalta o pacto jurado a Davi de firmar sua descendência para sempre; descreve a majestade cósmica de Deus sobre os céus e sobre o mar bravio; relembra a unção do rei com o óleo santo, garantindo que inimigos não o esmagariam e que, se os filhos quebrassem a Lei, Deus os corrigiria com varas sem jamais retirar o Seu amor leal; contudo, a oração confronta a ruína presente onde a coroa foi profanada na terra e as muralhas rompidas; indaga até quando o Senhor se ocultará; conclui o Livro III do Saltério com doxologia litúrgica: "Bendito seja o Senhor para sempre! Amém e amém".',
    exposition: 'O Salmo 89 fecha com grandeza dramática o Livro III dos Salmos: a tensão teológica máxima entre as promessas incondicionais da aliança davídica e a realidade catastrófica do colapso da monarquia no exílio. A queixa respeitosa não anula a fidelidade divina, mas empurra a esperança messiânica para além do trono humano terreno, preparando o cenário para o Cristo eterno. A doxologia final reafirma o louvor a Javé através das ruínas da história.',
    life_application: 'Mesmo perante crises institucionais, promessas em aparente suspensão ou perdas terrenas dolorosas, permaneça firmado na fidelidade de Deus. Bendiga ao Senhor em qualquer tempo e confie que Seus propósitos eternos jamais falharão.',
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

console.log(`\n🎉 Seed de Salmos 82 a 89 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
