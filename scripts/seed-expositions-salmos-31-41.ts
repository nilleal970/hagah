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
    chapter: 31,
    section_order: 1,
    section_title: 'O Espírito Entregue nas Mãos de Deus: O Refúgio no Pavilhão e a Fortaleza Inabalável',
    verse_range: '1-24',
    biblical_text: 'Davi busca refúgio no Criador para não ser envergonhado; confia o seu espírito nas mãos divinas do Deus da verdade; em meio ao cerco de calúnias, perseguições e fraqueza física que consome seus anos em gemidos, afirma que o seu tempo está nas mãos do Senhor; celebra a abundância da bondade divina reservada aos que O temem, escondendo-os no recôndito da Sua presença contra as contendas de línguas; exorta todos os santos a amarem ao Senhor e fortalecerem o coração.',
    exposition: 'O Salmo 31 é um monumento à confiança filial em face da conspiração mortal e do abandono social. A declaração de entrega do espírito expressa a rendição voluntária e pacífica que ecoaria na cruz de Cristo, fundamentando a certeza de que a vida e o tempo do crente repousam sob a proteção vigilante do tribunal celestial.',
    life_application: 'Entregue o controle do seu futuro, tempo e reputação nas mãos de Deus. Mesmo sob difamações ou crises prolongadas, descanse na certeza de que a bondade do Senhor guarda a sua vida em perfeita segurança.',
  },
  {
    book: 'Salmos',
    chapter: 32,
    section_order: 1,
    section_title: 'A Bem-Aventurança do Perdão: O Silêncio Enfermante e a Instrução no Caminho Reto',
    verse_range: '1-11',
    biblical_text: 'Davi declara bem-aventurado aquele cuja transgressão é perdoada e cujo pecado é coberto sem engano no espírito; confessa que, enquanto calou a falta, seus ossos envelheceram e seu vigor secou como no estio pela mão divina pesada sobre ele; ao confessar sem encobrir a culpa, recebe perdão imediato; celebra a Deus como esconderijo contra a angústia; ouve a promessa de instrução divina no caminho a seguir, alertando para não ser como cavalo ou mula sem entendimento guiados por freio e cabresto.',
    exposition: 'Segundo salmo penitencial tradicional, o Salmo 32 analisa a somatização da culpa sufocada e o poder libertador da confissão honesta. A passagem da agonia física para a alegria perdoada demonstra que a verdadeira paz de consciência é dom gracioso decorrente do arrependimento genuíno e da submissão maleável à direção de Deus.',
    life_application: 'Não oculte nem justifique seus erros com justificativas vazias. Aproxime-se de Deus com confissão transparente e receba o alívio do perdão, deixando-se conduzir pelo discernimento sábio da Palavra.',
  },
  {
    book: 'Salmos',
    chapter: 33,
    section_order: 1,
    section_title: 'O Hino da Criação e da Soberania: A Palavra Eficaz e os Desígnios Eternos de Javé',
    verse_range: '1-22',
    biblical_text: 'Os justos são convocados a exultar com harpas e alaúdes num cântico novo; a Palavra do Senhor é reta e Ele ama a justiça; pela palavra divina os céus foram feitos e pelo sopro da Sua boca todo o exército astral; o Senhor frustra os conselhos das nações e anula os planos dos povos, enquanto o Seu desígnio permanece firme de geração em geração; feliz a nação cujo Deus é o Senhor; nenhum rei se salva pelo tamanho do exército; a esperança do fiel repousa na misericórdia protetora.',
    exposition: 'O Salmo 33 é uma doxologia teocêntrica sem título nominal que celebra o poder criativo e governamental da palavra de Javé. O contraste entre a fragilidade dos aparatos bélicos humanos e a estabilidade soberana dos decretos de Deus estabelece que a verdadeira segurança geopolítica e individual depende unicamente da providência compassiva do Criador.',
    life_application: 'Louve a Deus com alegria renovada reconhecendo que a Sua Palavra sustenta todo o universo. Não deposite a sua confiança suprema em forças humanas passageiras; ancore a sua esperança no amor fiel e permanente do Pai.',
  },
  {
    book: 'Salmos',
    chapter: 34,
    section_order: 1,
    section_title: 'O Louvor no Refúgio: O Anjo que Acampa ao Redor e o Coração Quebrantado Amparado',
    verse_range: '1-22',
    biblical_text: 'Composto após Davi fingir loucura perante Abimeleque, o poema acróstico convoca os humildes a engrandecerem o Senhor; buscou a Deus e foi liberto de todos os temores, tornando o rosto radiante sem confusão; \'o anjo do Senhor acampa-se ao redor dos que o temem e os livra\'; convida a provar e ver a bondade de Deus; ensina o caminho da vida guardando a língua do mal e buscando a paz; assegura que o Senhor está perto dos quebrantados de coração e salva os de espírito contrito, resgatando a alma dos Seus servos.',
    exposition: 'O Salmo 34 une ação de graças individual à instrução didática comunitária: o testemunho do livramento pessoal transforma-se em escola de temor e pureza moral. A afirmação de que Deus Se aproxima intimamente dos quebrantados de coração revela a condescendência acolhedora do Criador perante a fragilidade humana sincera.',
    life_application: 'Bendiga ao Senhor em todo o tempo, inclusive nas estações mais difíceis e desafiadoras. Guarde as suas palavras da maldade, promova a paz e descanse na certeza de que Deus cuida de perto do coração contrito.',
  },
  {
    book: 'Salmos',
    chapter: 35,
    section_order: 1,
    section_title: 'A Oração do Justo Perseguido: O Escudo Divino contra a Ingratidão e a Traição Injusta',
    verse_range: '1-28',
    biblical_text: 'Davi suplica que o Senhor peleje contra os que o combatem, empunhando escudo e lança para salvar a sua alma; queixa-se de que lhe pagaram o mal pelo bem, pois jejuava e vestia pano de saco em intercessão quando seus acusadores estavam doentes; contudo, na sua própria queda, eles se alegraram e zombaram com escárnio; pede intervenção contra os que tramam enganos contra os pacíficos da terra; encerra prometendo louvar a justiça divina continuamente diante da assembleia.',
    exposition: 'O Salmo 35 expressa a dor moral aguda provocada pela ingratidão traiçoeira daqueles que foram anteriormente amparados pelo salmista. A apelação ao julgamento divino rejeita a vingança privada com as próprias mãos, confiando a vindicação da causa ao Supremo Juiz que defende o direito dos humildes.',
    life_application: 'Não devolva o mal com o mal nem permita que a ingratidão alheia endureça o seu coração. Entregue ofensas e perseguições injustas a Deus, mantendo a serenidade e a firmeza na prática do bem.',
  },
  {
    book: 'Salmos',
    chapter: 36,
    section_order: 1,
    section_title: 'O Abismo da Transgressão e a Fonte da Vida: A Misericórdia que Atinge os Céus',
    verse_range: '1-12',
    biblical_text: 'O oráculo diagnostica a transgressão do ímpio que não teme a Deus, lisonjeia-se nos próprios olhos e maquina o mal no seu leito sem rejeitar a iniquidade; em sublime antítese, exalta os atributos divinos: a misericórdia que se eleva aos céus, a fidelidade que alcança as nuvens, a justiça como as grandes montanhas e os juízos como o grande abismo; homens e animais são preservados sob a sombra das asas divinas, fartando-se da abundância da Sua casa: \'Pois em ti está o manancial da vida; na tua luz vemos a luz\'.',
    exposition: 'O Salmo 36 contrapõe a estreiteza autodestrutiva da depravação moral à amplitude cósmica da graça divina. A metáfora da luz que permite ver a luz estabelece a fonte epistemológica e espiritual da existência: somente a partir da revelação iluminadora de Deus o ser humano encontra discernimento pleno e saciedade duradoura.',
    life_application: 'Afaste-se de pensamentos egoístas e esquemas enganosos. Acolha diariamente a abundância da graça e do amor de Deus, permitindo que a luz da Sua presença ilumine as suas decisões e direcione os seus passos.',
  },
  {
    book: 'Salmos',
    chapter: 37,
    section_order: 1,
    section_title: 'A Sabedoria da Esperança Serena: A Herança dos Mansos e a Queda Repentina dos Perversos',
    verse_range: '1-40',
    biblical_text: 'O poema acróstico exorta a não se impacientar por causa dos malfeitores, pois murcharão como a relva; \'confia no Senhor e faze o bem... agrada-te do Senhor e ele concederá os desejos do teu coração\'; recomenda entregar o caminho a Deus e descansar em silêncio; afirma que os mansos herdarão a terra e se deleitarão na abundância de paz; o pouco do justo vale mais que as riquezas de muitos ímpios; o salmista testifica que foi moço e envelheceu sem jamais ver o justo desamparado nem a sua semente mendigar o pão; a salvação procede do Senhor.',
    exposition: 'O Salmo 37 é um dos ápices sapienciais do Saltério sobre a teodiceia e a paciência ética: responde à perplexidade diante do sucesso temporário dos perversos com um horizonte escatológico de serenidade. A posse definitiva da terra pertence aos mansos que perseveram na justiça sem invejar os atalhos da iniquidade.',
    life_application: 'Não se deixe perturbar nem perca o foco ético diante do sucesso passageiro de pessoas desonestas. Descanse no tempo de Deus, continue fazendo o bem com fidelidade e confie que o Senhor amparará a sua história.',
  },
  {
    book: 'Salmos',
    chapter: 38,
    section_order: 1,
    section_title: 'O Clamor na Dor da Enfermidade: As Feridas da Consciência e o Amparo no Senhor que Salva',
    verse_range: '1-22',
    biblical_text: 'Terceiro salmo penitencial onde Davi suplica que Deus não o repreenda em Seu furor; relata flechas cravadas e mão pesada que não deixam parte sã em sua carne; confessa que suas iniquidades sobrepassam a sua cabeça como carga insuportável e que suas chagas cheiram mal por causa da sua estultícia; amigos e parentes afastam-se de suas chagas enquanto inimigos armam laços; comporta-se como surdo que não ouve e mudo que não abre a boca, esperando unicamente no Senhor para não ser desamparado.',
    exposition: 'O Salmo 38 registra o impacto dilacerante da culpa moral refletida na solidão social e no definhamento psicossomático. O silêncio do salmista perante os adversários expressa a consciência humilde de quem reconhece suas falhas perante Deus e recusa autojustificações vazias, confiando inteiramente na salvação do Redentor.',
    life_application: 'Quando sentir o peso de erros ou a dor da solidão, não tente encobrir suas fraquezas com arrogância. Apresente suas feridas com sinceridade perante o Pai e clame pelo socorro restaurador da graça divina.',
  },
  {
    book: 'Salmos',
    chapter: 39,
    section_order: 1,
    section_title: 'A Meditação sobre a Finitude Humana: O Freio na Boca e o Homem como Mera Ilusão',
    verse_range: '1-13',
    biblical_text: 'Davi propõe guardar os seus caminhos e conter a boca com freio enquanto o ímpio estiver diante dele; o silêncio faz queimar o coração em angústia interior até desabafar pedindo que Deus lhe dê a conhecer a brevidade dos seus dias; reconhece que a vida é como um palmo e cada ser humano na sua melhor postura é pura vaidade transitória; amontoa riquezas sem saber quem as levará; \'e agora, Senhor, que espero eu? A minha esperança está em ti\'; pede alívio da aflição antes de partir e deixar de existir.',
    exposition: 'O Salmo 39 toca em temas fundamentais da literatura sapiencial e de Eclesiastes: a ilusão da permanência terrena e a vaidade da acumulação patrimonial perante a certeza inegociável da morte. A sabedoria nasce da compreensão lúcida da finitude biológica, que redireciona a esperança da alma das aparências terrenas para o Deus eterno.',
    life_application: 'Lembre-se da brevidade da vida presente para valorizar o que verdadeiramente tem relevância eterna. Não gaste suas forças com ambições vazias ou ansiedades desmedidas; coloque a sua esperança inteiramente em Deus.',
  },
  {
    book: 'Salmos',
    chapter: 40,
    section_order: 1,
    section_title: 'O Cântico Novo no Poço de Lama: A Lei no Íntimo e a Obediência que Supera Sacrifícios',
    verse_range: '1-17',
    biblical_text: 'Davi esperou com paciência pelo Senhor, que Se inclinou e ouviu o seu clamor, retirando-o de um poço de perdição e de um atoleiro de lama, firmando seus pés sobre a rocha e pondo um novo cântico de louvor em sua boca; proclama que sacrifícios e ofertas Deus não requer como essência, mas abriu-lhe os ouvidos dizendo: \'Eis aqui venho; no rolo do livro está escrito a meu respeito; deleito-me em fazer a tua vontade, ó Deus meu; sim, a tua lei está dentro do meu coração\'; encerra confessando-se pobre e necessitado, mas amparado pelo Senhor.',
    exposition: 'O Salmo 40 une a gratidão pelo resgate existencial à teologia profética da obediência de coração acima de rituais exteriores (aplicada ao sacrifício de Cristo em Hebreus 10). A interiorização da Lei no íntimo da vontade humana define a nova aliança, onde o culto autêntico é expresso na entrega filial à vontade amorosa do Criador.',
    life_application: 'Aprenda a esperar no Senhor com perseverança e paciência nas horas difíceis. Sirva a Deus com amor sincero e obediência interiorizada, expressando a sua gratidão por meio de ações que honrem o Seu propósito.',
  },
  {
    book: 'Salmos',
    chapter: 41,
    section_order: 1,
    section_title: 'A Bênção ao que Atende ao Desvalido: A Traição do Amigo Íntimo e a Doxologia Eterna',
    verse_range: '1-13',
    biblical_text: 'O poema declara bem-aventurado aquele que atende ao pobre e necessitado, a quem Deus livrará no dia do mal sustentando-o no leito de enfermidade; no leito de dor, Davi clama por misericórdia enquanto inimigos desejam a sua morte e espiam com malícia; relata a traição dolorosa do amigo íntimo: \'Até o meu próprio amigo íntimo, em quem eu confiava, que comia do meu pão, levantou contra mim o seu calcanhar\'; celebra que Deus o sustenta em sua integridade e o põe perante a Sua face para sempre; encerra o Livro I do Saltério com doxologia solene: \'Bendito seja o Senhor, Deus de Israel, de eternidade em eternidade! Amém e amém!\'.',
    exposition: 'O Salmo 41 encerra com maestria o Livro I dos Salmos: conecta o cuidado ético com os vulneráveis à experiência pessoal da traição por um íntimo (prenunciando o beijo da traição sofrido por Jesus na última ceia). A doxologia litúrgica final coroa os primeiros 41 salmos reafirmando a fidelidade eterna de Javé à dinastia da aliança através de todas as eras.',
    life_application: 'Seja compassivo e atencioso com as necessidades dos menos favorecidos e vulneráveis. Mesmo perante deslealdades humanas que ferem a alma, confie na sustentação soberana de Deus e bendiga o Seu nome de eternidade a eternidade.',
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

console.log(`\n🎉 Seed de Salmos 31 a 41 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
