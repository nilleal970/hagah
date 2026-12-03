import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const habacuqueData: ExpositionSeed[] = [
  {
    book: 'Habacuque',
    chapter: 1,
    section_order: 1,
    section_title: 'O Clamor da Teodiceia e a Ascensão dos Caldeus: O Dilema da Violência e os Olhos Puros de Deus',
    verse_range: '1-17',
    biblical_text: 'Sentença profética contemplada por Habacuque; o profeta inicia com doloroso questionamento existencial indagando até quando clamará por socorro sem que Deus ouça, protestando contra a violência, iniquidade, litígios e contendas que proliferam ao redor; denuncia que a lei perdeu a sua força e a justiça não se manifesta com integridade, pois os perversos cercam o justo e o direito é torcido; o Senhor responde com um oráculo estarrecedor convidando a olhar para as nações e maravilhar-se, pois realizará uma obra assombrosa em seus dias: suscita os caldeus (babilônios), nação cruel, impetuosa e temível, cujos cavalos são mais velozes que leopardos e mais ferozes que lobos ao anoitecer; avançam de longe voando como águias para devorar, marcham com o rosto decidido como o vento oriental e ajuntam prisioneiros como areia, escarnecendo de reis e zombando de fortalezas muradas ao construírem aterros de terra para tomá-las; contudo, ultrapassam os limites atribuindo o seu poder militar aos seus próprios deuses; diante disso, Habacuque volta-se em oração desconcertada ao Deus eterno e santo: reconhece que o Senhor estabeleceu os babilônios para juízo, mas interroga a contradição moral: sendo Deus de olhos tão puros que não pode contemplar o mal nem tolerar a injustiça, por que se cala enquanto os traidores devoram homens mais justos do que eles, tratando os seres humanos como peixes do mar recolhidos em redes de pesca para sacrifício idolátrico à sua própria força armada?',
    exposition: 'Habacuque 1 funda a oração de protesto profético como genuína teologia da perplexidade. O profeta recusa o conformismo diante da corrupção institucional interna de Judá, mas recua estarrecido perante a pedagogia providencial de Deus ao utilizar um império imperialista desumano como vara de correção; o confronto honesto da fé perante a aparente inação cósmica expressa a angústia ética que busca compreender a soberania divina em meio às tragédias históricas.',
    life_application: 'Apresente suas dúvidas, dores e questionamentos a Deus com sinceridade e reverência, sem mascarar suas angústias existenciais. Não se desespere diante de aparentes contradições ou crises da história, confiando que o Criador enxerga a totalidade e conduz a justiça soberana no tempo oportuno.'
  },
  {
    book: 'Habacuque',
    chapter: 2,
    section_order: 1,
    section_title: 'A Sentinela na Torre e os Cinco Ais contra a Tirania: O Justo pela Fé e o Silêncio no Santo Templo',
    verse_range: '1-20',
    biblical_text: 'O profeta toma uma atitude de guarda vigilante: põe-se em pé na sua torre de vigília e permanece sobre a fortaleza, observando com expectativa para ver o que Deus lhe falará e que resposta dará à sua queixa; o Senhor responde ordenando-lhe escrever claramente a visão em tábuas de modo que quem passe correndo possa lê-la com facilidade; assegura que a visão é ainda para um tempo determinado, mas apressa-se para o fim e não mentirá: ainda que demore, deve ser esperada com perseverança porque certamente virá e não tardará; formula a máxima antítese ontológica da Escritura: a alma do soberbo é inflada e não é reta dentro dele, \'mas o justo viverá pela sua fidelidade\'; em seguida, pronuncia cinco sentenças proféticas de \'ais\' desmascarando a fragilidade dos tiranos: ai do que acumula o que não é seu mediante usura e penhores pesados, pois de repente se levantarão seus credores para espoliá-lo; ai do que constrói a sua casa com ganhos desonestos para pôr o seu ninho no alto e escapar do mal, pois as próprias pedras da parede clamarão e as vigas de madeira responderão contra ele; ai do que edifica cidades com sangue e estabelece municípios sobre a iniquidade, fazendo os povos trabalharem para o fogo em vão; assegura que a terra se encherá do conhecimento da glória do Senhor como as águas cobrem o mar; ai do que dá bebida ao seu próximo adicionando veneno para contemplar a sua nudez humilhante, pois o cálice da mão direita do Senhor virá sobre ele em vergonha; e ai do que confia em imagens esculpidas e ídolos mudos dizendo à madeira para acordar e à pedra inerte para ensinar, sendo obra de engano sem fôlego de vida; o capítulo conclui de maneira deslumbrante com o silêncio reverente da criação: \'O Senhor, porém, está no seu santo templo; cale-se diante dele toda a terra\'.',
    exposition: 'O capítulo 2 estabelece a pedra angular da epistemologia e da soteriologia bíblica. O célebre aforismo \'o justo viverá pela sua fé\' (Tzaddik be\'emunato yikhyeh) contrapõe a autossuficiência predatória do império inflado à estabilidade perseverante da confiança moral no Senhor; a série dos cinco oráculos de desgraça demonstra a autodestruição orgânica de sistemas erigidos sobre a exploração humana e a mentira idólatra, desembocando na majestade cósmica de Javé entronizado em Seu santuário.',
    life_application: 'Mantenha a constância e a integridade em suas decisões cotidianas, mesmo quando os resultados parecerem lentos ou a soberba ao redor parecer triunfar. Confie que o estilo de vida fundamentado na fidelidade e na honestidade tem valor permanente, encontrando serenidade na presença soberana de Deus.'
  },
  {
    book: 'Habacuque',
    chapter: 3,
    section_order: 1,
    section_title: 'A Teofania Cósmica de Temã e o Triunfo Incondicional da Fé: O Cântico na Provação e os Pés como os da Corça',
    verse_range: '1-19',
    biblical_text: 'Oração litúrgica do profeta Habacuque sob a forma de cântico solene; o profeta declara seu temor ao ouvir as manifestações do Senhor e roga para que Ele avive a Sua obra no meio dos anos e na ira se lembre da misericórdia; descreve uma majestosa teofania cósmica: Deus vem de Temã e o Santo do monte Parã, Sua glória cobre os céus e a terra enche-se do Seu louvor; Seu resplendor brilha como o sol com raios reluzentes brotando de Suas mãos onde reside o Seu poder oculto; adiante d\'Ele vai a peste e chamas ardentes seguem Seus passos; para e mede a terra, olha e faz tremer as nações, fendendo montanhas perpétuas e abatendo colinas antigas enquanto Seus caminhos permanecem eternos; tendas de Cusã gemem em aflição e cortinas de Midiã estremecem; o Senhor cavalga com Seus cavalos e carros de vitória sobre rios e mares, empunhando o Seu arco e fendendo a terra com correntes de águas; o abismo clama erguendo as mãos aos céus, e o sol e a lua detêm-se em suas moradas perante o brilho das flechas divinas; Deus marcha pela terra com indignação para salvar o Seu povo e salvar o Seu ungido, esmagando a cabeça dos ímpios; perante essa visão sublime, as entranhas do profeta estremecem, seus lábios tremem e seus passos vacilam de assombro enquanto aguarda o dia da angústia; contudo, o livro encerra com a mais comovente e triunfal confissão de fé da Bíblia: \'Ainda que a figueira não floresça, nem haja fruto na videira; o produto da oliveira minta, e os campos não produzam mantimento; as ovelhas sejam arrebatadas do aprisco, e nos currais não haja gado; todavia, eu me alegrarei no Senhor, exultarei no Deus da minha salvação; o Senhor Deus é a minha fortaleza, e fará os meus pés como os das corças, e me fará andar sobre as minhas alturas\'.',
    exposition: 'Habacuque 3 coroa a transição espiritual do protesto à adoração extasiada. A evocação do poder teofânico que outrora libertou Israel no Êxodo reanima a convicção do profeta perante a iminente destruição material provocada pela invasão; o poema culminante emancipa a alegria espiritual de qualquer dependência de prosperidade circunstancial agrária, celebrando o próprio Deus como fonte suprema e suficiente de força, capaz de conceder passos firmes de corça sobre os despenhadeiros da aflição.',
    life_application: 'Aprenda a fundamentar sua alegria e estabilidade interior no próprio Criador, e não na abundância ou escassez de recursos materiais temporais. Conserve a gratidão e a serenidade em meio a momentos difíceis, confiando que o Senhor renovará suas forças para superar terrenos íngremes com segurança e paz.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Habacuque 1-3...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'habacuque' OR 
      book = 'Habacuque'
    ) AND chapter = ?
  `);

  const insertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book,
      chapter,
      section_order,
      section_title,
      verse_range,
      biblical_text,
      exposition,
      life_application
    ) VALUES (
      @book,
      @chapter,
      @section_order,
      @section_title,
      @verse_range,
      @biblical_text,
      @exposition,
      @life_application
    )
  `);

  const runTransaction = db.transaction((data: ExpositionSeed[]) => {
    const chapters = [...new Set(data.map(d => d.chapter))];
    for (const chap of chapters) {
      deleteStmt.run(chap);
    }

    for (const row of data) {
      insertStmt.run(row);
      console.log(`✓ Inserido ${row.book} ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(habacuqueData);
  console.log(`Concluído com sucesso! ${habacuqueData.length} seções inseridas.`);
}

seed();
