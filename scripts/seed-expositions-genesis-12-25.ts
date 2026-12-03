import Database from 'better-sqlite3';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbPath = process.env.DB_PATH || path.join(__dirname, '../illumina.db');
const db = new Database(dbPath);

console.log(`📦 Conectado ao banco de dados SQLite em: ${dbPath}`);

// 1. Garantir existência da tabela book_expositions
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

interface SectionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const expositions12to25: SectionSeed[] = [
  // --- GÊNESIS 12 ---
  {
    book: 'Gênesis',
    chapter: 12,
    section_order: 1,
    section_title: 'O Chamado de Abrão: Renúncia, Fé e a Promessa da Bênção Universal',
    verse_range: '1-9',
    biblical_text: 'Ora, disse o Senhor a Abrão: Sai da tua terra, da tua parentela e da casa de teu pai e vai para a terra que te mostrarei...',
    exposition: 'A história da redenção entra em uma nova fase através da eleição da fé. Deus pede uma renúncia completa da segurança terrena (terra e parentela) em troca de uma promessa invisível. A bênção prometida a Abraão tem propósito missionário e universal: abençoar todas as famílias da terra.',
    life_application: 'Caminhar com Deus exige coragem para deixar para trás antigas seguranças e comodismos. A verdadeira bênção não é um privilégio egoísta, mas uma vocação para servir e edificar os outros.'
  },
  {
    book: 'Gênesis',
    chapter: 12,
    section_order: 2,
    section_title: 'A Fome na Terra e o Recurso Humano no Egito',
    verse_range: '10-20',
    biblical_text: 'Havia fome naquela terra; e desceu Abrão ao Egito, para ali peregrinar... e disse a Sarai: Dize, pois, que és minha irmã...',
    exposition: 'Mesmo sob promessa divina, Abraão enfrenta a escassez material. Em vez de consultar o Senhor, toma uma decisão pragmática baseada no medo, ocultando o casamento com Sarai. A fidelidade graciosa de Deus intervém para proteger o plano divino mesmo diante da fragilidade do patriarca.',
    life_application: 'Diante de crises e escassez, resista à tentação de usar atalhos morais ou meias-verdades. A fidelidade de Deus nos sustenta melhor do que qualquer artifício de conveniência.'
  },

  // --- GÊNESIS 13 ---
  {
    book: 'Gênesis',
    chapter: 13,
    section_order: 1,
    section_title: 'A Resolução de Conflitos e a Generosidade da Fé',
    verse_range: '1-18',
    biblical_text: 'Disse Abrão a Ló: Não haja contenda entre mim e ti... Se fores para a esquerda, irei para a direita... e Ló levantou os olhos e viu toda a campina do Jordão...',
    exposition: 'A prosperidade material gera tensão entre os pastores de Abraão e de Ló. Abraão, sendo o patriarca mais velho e portador da promessa, abre mão do direito de escolha e oferece a preferência ao sobrinho. Ló escolhe baseado no apelo visual imediato, enquanto Abraão confia no Deus invisível.',
    life_application: 'Quem confia na provisão divina não precisa brigar por espaço ou vantagens egoístas. A generosidade em ceder direitos é a maior demonstração de maturidade espiritual.'
  },

  // --- GÊNESIS 14 ---
  {
    book: 'Gênesis',
    chapter: 14,
    section_order: 1,
    section_title: 'O Resgate de Ló e a Coragem Pastoral',
    verse_range: '1-16',
    biblical_text: 'Ouvindo Abrão que seu irmão estava preso, fez sair os seus homens treinados... e reconduziu todas as fazendas, e também a Ló...',
    exposition: 'Ló sofre as consequências de viver próximo a Sodoma ao ser capturado em uma guerra regional. Abraão não adota postura de julgamento ou indiferença; ele reúne seus servos com prontidão e coragem militar para resgatar o sobrinho vulnerável.',
    life_application: 'Quando irmãos ou pessoas próximas caírem em armadilhas causadas por escolhas precipitadas, nosso papel é agir com prontidão para acolher e restaurar, sem palavras de condenação.'
  },
  {
    book: 'Gênesis',
    chapter: 14,
    section_order: 2,
    section_title: 'O Encontro com Melquisedeque e a Recusa dos Despojos de Sodoma',
    verse_range: '17-24',
    biblical_text: 'Melquisedeque, rei de Salém, trouxe pão e vinho; e era sacerdote do Deus Altíssimo... E Abrão disse ao rei de Sodoma: Levantei minha mão ao Senhor... para que não digas: Eu enriqueci a Abrão.',
    exposition: 'Melquisedeque, figura misteriosa que tipifica o sacerdócio eterno de Cristo, fortalece Abraão com pão, vinho e bênção. Sustentado espiritualmente, Abraão rejeita categoricamente enriquecer com os despojos do rei de Sodoma, preservando seu testemunho de inteira dependência do Altíssimo.',
    life_application: 'Não permita que favores escusos ou atalhos fáceis tirem de Deus a glória pelo seu sustento e crescimento. Consagre suas vitórias ao Senhor através da integridade.'
  },

  // --- GÊNESIS 15 ---
  {
    book: 'Gênesis',
    chapter: 15,
    section_order: 1,
    section_title: 'A Aliança Incondicional e a Justiça pela Fé',
    verse_range: '1-21',
    biblical_text: 'Ele creu no Senhor, e isso lhe foi imputado para justiça... e quando o sol se pôs e houve densas trevas, eis um fogareiro fumegante e uma tocha de fogo que passou entre aquelas metades.',
    exposition: 'Em um momento de vulnerabilidade emocional quanto à ausência de herdeiro, Deus convida Abraão a contar as estrelas. O patriarca crê, estabelecendo o fundamento bíblico da justificação pela fé. Na cerimônia do pacto, Deus passa sozinho entre os animais sacrificados, assumindo sobre Si a fidelidade absoluta do juramento.',
    life_application: 'Nossa segurança com Deus não repousa na nossa perfeita performance, mas na fidelidade inabalável da Sua aliança. A fé genuína descansa na promessa divina mesmo diante do silêncio das circunstâncias.'
  },

  // --- GÊNESIS 16 ---
  {
    book: 'Gênesis',
    chapter: 16,
    section_order: 1,
    section_title: 'O Atalho de Agar e o Encontro com o Deus que Vê',
    verse_range: '1-16',
    biblical_text: 'E ela chamou o nome do Senhor que lhe falava: Tu és Deus que vê; pois disse ela: Não olhei eu também para aquele que me vê?',
    exposition: 'Diante da demora da promessa, Sarai e Abrão tentam viabilizar o plano divino por meios culturais e carnais, gerando conflito, opressão e fuga de Agar. No deserto da humilhação, o Anjo do Senhor encontra a escrava fugitiva, revelando que Deus olha com amor e compaixão para os marginalizados.',
    life_application: 'Nunca tente apressar as promessas de Deus criando atalhos humanos que ferem outras pessoas. Mesmo quando você se sentir abandonado e invisível no deserto, lembre-se: Deus vê a sua aflição.'
  },

  // --- GÊNESIS 17 ---
  {
    book: 'Gênesis',
    chapter: 17,
    section_order: 1,
    section_title: 'El Shaddai: O Deus Todo-Suficiente e o Sinal da Circuncisão',
    verse_range: '1-27',
    biblical_text: 'Eu sou o Deus Todo-Poderoso; anda em minha presença e sê perfeito... e mudarei teu nome de Abrão para Abraão, pois te constituí pai de numerosas nações.',
    exposition: 'Aos noventa e nove anos de Abraão, Deus se revela como El Shaddai (o Todo-Suficiente), lembrando que o que é biologicamente impossível para o homem é natural para o Criador. A circuncisão é instituída como corte visível na carne, simbolizando a renúncia à força humana para depender da graça divina.',
    life_application: 'Deus não precisa das nossas forças naturais para cumprir o que prometeu. Andar na Sua presença significa viver com transparência e confiar que o Seu poder se aperfeiçoa na nossa fraqueza.'
  },

  // --- GÊNESIS 18 ---
  {
    book: 'Gênesis',
    chapter: 18,
    section_order: 1,
    section_title: 'A Hospitalidade em Manre e a Promessa do Riso',
    verse_range: '1-15',
    biblical_text: 'Haveria coisa alguma difícil ao Senhor? Ao tempo determinado, voltarei a ti por este tempo da vida, e Sara terá um filho.',
    exposition: 'Abraão recebe três viajantes com generosa hospitalidade sem saber que o próprio Senhor se manifestava ali. Diante do riso de dúvida de Sara, a pergunta divina ecoa para a eternidade: "Haveria coisa alguma difícil ao Senhor?". A promessa transforma a incredulidade em milagre.',
    life_application: 'Pratique a hospitalidade e o acolhimento generoso. Nenhuma situação da sua vida é difícil demais para o poder soberano do Deus que cumpre a Sua Palavra no tempo certo.'
  },
  {
    book: 'Gênesis',
    chapter: 18,
    section_order: 2,
    section_title: 'A Intercessão Compassiva por Sodoma',
    verse_range: '16-33',
    biblical_text: 'Chegou-se Abraão e disse: Destruirás também o justo com o ímpio? Se houver cinquenta justos... não perdoarás o lugar?',
    exposition: 'Tratado como amigo de Deus, Abraão é informado do juízo iminente sobre Sodoma. Sua resposta não é indiferença nem celebração do castigo, mas uma intercessão persistente, reverente e profundamente compassiva pela preservação da vida e pela justiça divina.',
    life_application: 'O verdadeiro líder e intercessor não festeja o juízo contra os ímpios, mas derrama o coração diante de Deus suplicando misericórdia pelas pessoas perdidas.'
  },

  // --- GÊNESIS 19 ---
  {
    book: 'Gênesis',
    chapter: 19,
    section_order: 1,
    section_title: 'O Resgate em Meio ao Juízo de Sodoma',
    verse_range: '1-29',
    biblical_text: 'Como ele se demorasse, os homens pegaram-no pela mão, a ele, a sua mulher e as duas filhas... e o Senhor fez chover enxofre e fogo...',
    exposition: 'A corrupção moral de Sodoma chega ao ápice. Ló, paralisado pelo apego emocional e material à cidade, precisa ser arrancado literalmente pela mão dos anjos misericordiosos. A esposa de Ló olha para trás com saudosismo do mundo corrompido e perece no caminho.',
    life_application: 'Quando Deus o convoca a sair de ambientes ou práticas tóxicas, não hesite nem olhe para trás com apego ao passado. Quem tenta preservar apegos mundanos perde a bênção da libertação.'
  },
  {
    book: 'Gênesis',
    chapter: 19,
    section_order: 2,
    section_title: 'A Herança Trágica e as Raízes da Amargura',
    verse_range: '30-38',
    biblical_text: 'Habitou Ló numa caverna, ele e as duas filhas... e assim as duas filhas de Ló conceberam de seu pai...',
    exposition: 'O capítulo encerra com a melancólica ruína moral da família de Ló, isolada pelo medo em uma caverna. O desespero humano e a falta de fé geram os povos de Moabe e Amom, que seriam historicamente espinhos para Israel.',
    life_application: 'O medo e o isolamento abrem portas para decisões desastrosas. Nunca tome atitudes motivadas pelo desespero; busque a direção de Deus e a comunhão saudável.'
  },

  // --- GÊNESIS 20 ---
  {
    book: 'Gênesis',
    chapter: 20,
    section_order: 1,
    section_title: 'A Recaída em Gerar e a Intervenção Protetora de Deus',
    verse_range: '1-18',
    biblical_text: 'Disse Abraão de Sara, sua mulher: É minha irmã... Porém Deus veio a Abimeleque em sonhos de noite e lhe disse: Vais ser morto por causa da mulher que tomaste...',
    exposition: 'Anos após a experiência no Egito, Abraão repete o mesmo pecado de omissão diante de Abimeleque, rei de Gerar. Deus intervém em sonhos para proteger a linhagem da promessa e instrui o rei pagão a pedir a intercessão do profeta Abraão, demonstrando que a eleição da graça não depende da perfeição humana.',
    life_application: 'Padrões antigos de medo e pecado podem ressurgir se não forem vigiados. Contudo, a graça de Deus permanece ativa para nos corrigir, proteger e restabelecer nosso propósito.'
  },

  // --- GÊNESIS 21 ---
  {
    book: 'Gênesis',
    chapter: 21,
    section_order: 1,
    section_title: 'O Cumprimento do Riso: Isaque e a Provisão no Deserto',
    verse_range: '1-21',
    biblical_text: 'Visitou o Senhor a Sara, como tinha dito; e fez o Senhor a Sara como havia prometido... e pôs Sara o nome de Isaque ao filho que lhe nascera.',
    exposition: 'Isaque ("ele ri") nasce exatamente no tempo determinado. A alegria do riso santo substitui a vergonha da esterilidade. Diante da tensão familiar que culmina na despedida de Ismael e Agar, Deus intervém no deserto abrindo os olhos da mãe para um poço de água, preservando o rapaz.',
    life_application: 'Deus nunca chega atrasado; Suas promessas amadurecem no tempo exato. E, nas horas de dor e escassez, Ele continua abrindo fontes de sustento onde nossos olhos só viam sequidão.'
  },
  {
    book: 'Gênesis',
    chapter: 21,
    section_order: 2,
    section_title: 'A Aliança em Berseba e o Culto ao Deus Eterno',
    verse_range: '22-34',
    biblical_text: 'Plantou Abraão um tamargueiro em Berseba e invocou ali o nome do Senhor, o Deus Eterno.',
    exposition: 'Reconhecido como homem abençoado pelos líderes locais, Abraão estabelece um pacto de paz e justiça com Abimeleque em Berseba. Ele planta uma árvore duradoura (tamargueiro) como marco de estabilidade e adora a Javé como o Deus Eterno (El Olam).',
    life_application: 'Seja um agente ativo de paz e justiça nas suas relações sociais e profissionais. Celebre a estabilidade que Deus concede investindo em legados duradouros de fé.'
  },

  // --- GÊNESIS 22 ---
  {
    book: 'Gênesis',
    chapter: 22,
    section_order: 1,
    section_title: 'A Prova do Moriá: O Amor Supremo e o Deus que Provê',
    verse_range: '1-19',
    biblical_text: 'Toma teu filho, teu único filho, Isaque, a quem amas... e oferece-o ali em holocausto... E pôs Abraão por nome àquele lugar O Senhor Proverá (Jeová Jiré).',
    exposition: 'A prova suprema da fé de Abraão não visa privá-lo do herdeiro, mas purificar seu coração para que o dom nunca ocupe o lugar do Doador. No monte Moriá, Abraão demonstra confiança incondicional até mesmo na ressurreição. O carneiro preso no mato tipifica o sacrifício substitutivo de Cristo no Calvário.',
    life_application: 'Deus nunca pede nada do Seu povo sem ter preparado uma provisão superior. Quando você entrega com fé o que mais ama ao Senhor, Ele devolve com a Sua bênção e suficiência eterna.'
  },
  {
    book: 'Gênesis',
    chapter: 22,
    section_order: 2,
    section_title: 'A Linhagem de Naor e a Preparação Silenciosa de Rebeca',
    verse_range: '20-24',
    biblical_text: 'Depois destas coisas, disseram a Abraão: Eis que Milca também deu à luz filhos a Naor... e Betuel gerou a Rebeca.',
    exposition: 'Uma genealogia aparentemente simples registra a providência silenciosa de Deus. Enquanto Abraão desce do Moriá, uma jovem chamada Rebeca já está nascendo em terras distantes para cumprir a promessa de continuidade da aliança com Isaque.',
    life_application: 'Enquanto você atravessa suas batalhas de fé, Deus já está trabalhando nos bastidores distantes para preparar as respostas e as conexões que você precisará no futuro.'
  },

  // --- GÊNESIS 23 ---
  {
    book: 'Gênesis',
    chapter: 23,
    section_order: 1,
    section_title: 'O Luto por Sara e a Aquisição da Sepultura da Esperança',
    verse_range: '1-20',
    biblical_text: 'Morreu Sara em Quiriate-Arba... e veio Abraão prantear a Sara e chorar por ela... e comprou o campo de Efrom e a caverna de Macpela...',
    exposition: 'Abraão chora e expressa honestamente seu luto pela partida da companheira de vida. Vivendo como peregrino, ele recusa receber a sepultura de graça e insiste em pagar o valor justo perante os filhos de Hete. A caverna de Macpela torna-se a primeira posse legal de terra em Canaã, um testemunho profético da posse futura da terra prometida.',
    life_application: 'O luto e a dor pela perda de pessoas queridas são legítimos e devem ser vividos com dignidade e esperança. Honre a memória dos justos mantendo firme a visão das promessas eternas.'
  },

  // --- GÊNESIS 24 ---
  {
    book: 'Gênesis',
    chapter: 24,
    section_order: 1,
    section_title: 'A Oração do Servo e o Encontro junto à Fonte',
    verse_range: '1-27',
    biblical_text: 'E disse o servo: Ó Senhor, Deus de meu senhor Abraão, rogo-te que me dês bom êxito hoje... E antes que ele acabasse de falar, eis que saía Rebeca...',
    exposition: 'Abraão encarrega seu servo mais velho (Eliezer) de buscar uma esposa da sua parentela para Isaque, rejeitando a assimilação pagã com os cananeus. A oração do servo junto ao poço demonstra sensibilidade espiritual: ele não pede sinais grandiosos, mas uma atitude prática de presteza, generosidade e humildade de espírito.',
    life_application: 'Busque a direção de Deus em oração para todas as grandes decisões da vida, especialmente no casamento e na família. O caráter cristão se revela nos gestos cotidianos de serviço e generosidade.'
  },
  {
    book: 'Gênesis',
    chapter: 24,
    section_order: 2,
    section_title: 'A Decisão de Rebeca e o Consolo de Isaque',
    verse_range: '28-67',
    biblical_text: 'Chamaram a Rebeca e lhe perguntaram: Irás tu com este homem? Ela respondeu: Irei... E Isaque a tomou, e ela foi sua mulher, e ele a amou; assim Isaque foi consolado depois da morte de sua mãe.',
    exposition: 'Rebeca demonstra coragem e determinação ao aceitar o chamado de imediato ("Irei"). O encontro ao entardecer no campo, enquanto Isaque meditava, coroa a providência divina com um casamento alicerçado no amor mútuo e no consolo divino após o luto familiar.',
    life_application: 'Quando a vontade soberana de Deus se manifesta claramente, responda com prontidão e fé. Deus restaura corações feridos e constrói novos começos repletos de paz e afeto.'
  },

  // --- GÊNESIS 25 ---
  {
    book: 'Gênesis',
    chapter: 25,
    section_order: 1,
    section_title: 'O Fim dos Dias de Abraão e o Sepultamento em União Fraterna',
    verse_range: '1-18',
    biblical_text: 'Estes são os dias dos anos da vida de Abraão: cento e setenta e cinco anos... E Isaque e Ismael, seus filhos, sepultaram-no na caverna de Macpela.',
    exposition: 'Abraão encerra sua jornada "velho e cheio de dias", expressão que sinaliza uma existência realizada e plena no propósito divino. Junto ao túmulo de Macpela, os irmãos Isaque e Ismael se unem pacificamente para sepultar o pai, selando um momento de respeito familiar.',
    life_application: 'Uma vida plena perante Deus não é medida pela ausência de crises, mas pela constância da fidelidade ao longo dos anos. Que nossa trajetória deixe frutos de reconciliação para as próximas gerações.'
  },
  {
    book: 'Gênesis',
    chapter: 25,
    section_order: 2,
    section_title: 'A Luta no Ventre, o Nascimento dos Gêmeos e a Venda da Primogenitura',
    verse_range: '19-34',
    biblical_text: 'Os meninos lutavam no ventre dela... e o Senhor lhe disse: Duas nações há no teu ventre... e vendeu Esaú o seu direito de primogenitura a Jacó por um prato de lentilhas.',
    exposition: 'Rebeca consulta a Deus diante da dor da gravidez e recebe a profecia sobre as duas nações. Esaú e Jacó representam duas posturas espirituais distintas: Esaú despreza o valor sagrado da primogenitura em troca da satisfação passageira de um apetite carnal imediato, revelando o perigo de trocar o eterno pelo efêmero.',
    life_application: 'Nunca negocie suas convicções espirituais ou o seu chamado eterno para satisfazer apetites imediatos e passageiros. Valorize a herança da fé acima de qualquer ganho momentâneo.'
  }
];

const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (@book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = @section_title, verse_range = @verse_range,
      biblical_text = @biblical_text, exposition = @exposition,
      life_application = @life_application
  WHERE id = @id
`);

const seedTx = db.transaction(() => {
  for (const item of expositions12to25) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run({ ...item, id: existing.id });
      console.log(`🔄 Seção atualizada: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(item);
      console.log(`✨ Nova seção inserida: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

seedTx();

const totalGenesis = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Gênesis') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Gênesis') as { chapter: number }[];

console.log(`\n🎉 Seed de Gênesis 12 a 25 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Gênesis: ${totalGenesis.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
