import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

// Migração segura de colunas opcionais em thematic_modules e criação de user_study_notes
const existingCols = (
  db.prepare('PRAGMA table_info(thematic_modules)').all() as Array<{ name: string }>
).map((c) => c.name);

if (!existingCols.includes('deep_content')) {
  db.exec('ALTER TABLE thematic_modules ADD COLUMN deep_content TEXT');
}
if (!existingCols.includes('glossary_json')) {
  db.exec('ALTER TABLE thematic_modules ADD COLUMN glossary_json TEXT');
}
if (!existingCols.includes('day_label')) {
  db.exec('ALTER TABLE thematic_modules ADD COLUMN day_label TEXT');
}
if (!existingCols.includes('estimated_days')) {
  db.exec('ALTER TABLE thematic_modules ADD COLUMN estimated_days TEXT');
}

db.exec(`
  CREATE TABLE IF NOT EXISTS user_study_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_identifier TEXT NOT NULL DEFAULT 'guest',
    module_id INTEGER NOT NULL,
    notes TEXT DEFAULT '',
    completed INTEGER DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_identifier, module_id)
  );
  CREATE UNIQUE INDEX IF NOT EXISTS idx_user_study_notes_user_module
    ON user_study_notes(user_identifier, module_id);
`);

const SLUG = 'daniel-soberania-reino-eterno';

const studyData = {
  slug: SLUG,
  title: 'Daniel: A Soberania de Deus e o Reino Eterno',
  subtitle: 'Fidelidade no império, visões proféticas e o triunfo do Reino dos Céus',
  category: 'Profecia e Escatologia',
  era: 'Exílio Babilônico & Escatologia',
  description:
    'Uma jornada completa em 8 lições no estilo de Escola Bíblica Dominical para compreender todo o livro de Daniel e suas conexões com Jeremias, Ezequiel, Evangelhos e Apocalipse. Descubra como permanecer fiel a Deus em uma cultura contrária à fé e como descansar na certeza de que o Reino de Cristo vencerá para sempre.',
  cover_badge: 'Revista EBD • 8 Lições Completas',
  estimated_time: '8 Lições • ~10 min/dia',
  key_books: JSON.stringify([
    'Daniel',
    'Jeremias',
    'Ezequiel',
    'Mateus',
    '2 Tessalonicenses',
    'Apocalipse',
  ]),
  is_featured: 0,
};

const modulesData = [
  // =========================================================================
  // LIÇÃO 1 — DANIEL 1
  // =========================================================================
  {
    module_order: 1,
    day_label: 'Lição 1',
    estimated_days: 'Dia 1 de 8',
    title: 'Fidelidade em Terra Estranha',
    subtitle: 'Decisão no coração, identidade cristã e a sabedoria que vem do Alto',
    biblical_references: JSON.stringify([
      'Daniel 1:1-21',
      'Jeremias 29:4-11',
      'Romanos 12:1-2',
    ]),
    exegetical_content:
      'Daniel e seus três amigos foram levados ainda jovens de Jerusalém para a Babilônia. Mesmo cercados por uma cultura pagã que tentou mudar seus nomes e costumes, Daniel decidiu em seu coração não se contaminar, e Deus os honrou com saúde e sabedoria extraordinárias.',
    deep_content: `> **Texto Áureo:** "E Daniel assentou no seu coração não se contaminar com a porção do manjar do rei, nem com o vinho que ele bebia." (Daniel 1:8)

> **Verdade Prática:** Quem decide ser fiel a Deus nas pequenas escolhas do dia a dia recebe graça e sabedoria do Senhor para vencer as grandes pressões do mundo.

> **Leitura Bíblica Base:** Daniel 1:1-21; Jeremias 29:4-7

## Introdução
Começamos nossa jornada pelo livro de Daniel em um momento muito doloroso para o povo de Israel. Por volta do ano 605 a.C., o exército de Nabucodonosor cercou 📍 Jerusalém e levou cativos os objetos do Templo e vários jovens da nobreza para 📍 Babilônia. Entre esses rapazes estavam Daniel, Hananias, Misael e Azarias. Longe dos pais, da igreja e da sua terra, eles precisavam responder a uma pergunta que também bate à nossa porta hoje: *como continuar amando e obedecendo a Deus quando tudo ao nosso redor nos empurra para longe dEle?*

## I. Deus Continua no Controle, Mesmo na Crise
### 1. A derrota aparente e a mão soberana do Senhor
Para os povos antigos, quando um império vencia outro, achava-se que o deus vencedor era mais forte. Mas a Bíblia logo esclarece a verdade no versículo 2: *"E o Senhor entregou nas suas mãos a Jeoiaquim, rei de Judá"*. A Babilônia não era mais forte do que Deus; o cativeiro foi uma disciplina justa que Deus já havia anunciado por meio do profeta Jeremias (Jr 25:11).

### 2. A estratégia da Babilônia para mudar a mente dos jovens
Nabucodonosor mandou escolher jovens saudáveis e inteligentes para estudar durante três anos a língua e a cultura dos caldeus (o povo dominante da Babilônia). O objetivo era claro: fazer com que esquecessem sua fé e passassem a pensar e viver como babilônios.

### 3. A mudança dos nomes e a preservação da identidade
Os nomes originais daqueles jovens carregavam o nome do Deus verdadeiro — *Daniel* significa "Deus é o meu Juiz". O palácio trocou os nomes deles para homenagear ídolos pagãos (*Beltessazar*, *Sadraque*, *Mesaque* e *Abede-Nego*). O mundo pode até tentar colocar rótulos em nós, mas ninguém consegue apagar a nossa identidade de filhos de Deus quando o nosso coração pertence ao Senhor.

## II. Uma Decisão Firme no Coração
### 1. O propósito antes da tentação
Daniel não esperou ficar enfraquecido para decidir o que fazer. O texto diz que ele *"assentou no seu coração"* (tomou uma decisão firme por dentro) não se contaminar com o *pat-bag* — palavra de origem persa que indica a comida fina e o vinho da mesa do rei, geralmente consagrados antes aos ídolos da Babilônia.

### 2. Firmeza sem grosseria
Um detalhe precioso na atitude de Daniel é o respeito. Ele não fez escândalo nem desrespeitou o chefe dos oficiais. Com educação e sabedoria, pediu um teste de dez dias com legumes e água. Ser fiel a Deus não exige falta de educação; pelo contrário, a mansidão abre portas onde a arrogância fecha.

### 3. A graça de Deus abrindo caminhos
A Bíblia registra que *"Deus deu a Daniel graça e misericórdia diante do chefe dos eunucos"* (Dn 1:9). Quando honramos o Senhor, Ele próprio trabalha nos bastidores e inclina corações para nos favorecer.

## III. A Recompensa da Fidelidade
### 1. Saúde e vigor concedidos por Deus
Ao final dos dez dias, o semblante de Daniel e de seus três amigos estava mais saudável e disposto do que o de todos os outros jovens. Deus abençoou a obediência deles de maneira visível.

### 2. Excelência no trabalho e nos estudos
Deus concedeu aos quatro jovens conhecimento e inteligência em toda cultura e sabedoria. Quando o rei os entrevistou, achou-os *"dez vezes mais sábios"* do que todos os conselheiros do império (Dn 1:20). O cristão fiel deve buscar excelência no que faz, servindo a Deus no estudo e no trabalho, como ensinou Jeremias aos exilados (Jr 29:7).

### 3. Uma vida de constância
O versículo 21 resume a longa caminhada do profeta: *"E Daniel esteve até ao primeiro ano do rei Ciro"*. Ele atravessou décadas, viu reis subirem e caírem, mas permaneceu firme até a velhice porque começou sua jornada com o coração firmado em Deus.

## Conclusão
Daniel 1 nos ensina que não precisamos fugir do mundo para sermos santos, mas precisamos recusar os valores que ofendem a Deus. Quem decide honrar o Senhor no segredo do coração verá o cuidado e a sabedoria divina acompanhando cada passo da sua história.

## Aplicação Prática
- **Na família e nos estudos:** Estabeleça limites saudáveis naquilo que você consome (conteúdos, hábitos e influências), preservando a pureza do seu coração.
- **No trabalho:** Seja respeitoso, honesto e excelente em suas tarefas, mostrando o caráter de Cristo mesmo em ambientes difíceis.
- **Na vida espiritual:** Tome decisões firmes em oração antes que as tentações apareçam.

## Questionário de Revisão & Reflexão
1. Por que o texto de Daniel 1:2 destaca que foi *o Senhor* quem entregou Judá nas mãos de Nabucodonosor?
2. De que maneiras a cultura atual tenta mudar a nossa identidade cristã, de forma parecida com o que a Babilônia fez com Daniel e seus amigos?
3. O que aprendemos com a postura respeitosa e firme de Daniel ao conversar com o chefe dos oficiais (Dn 1:8-14)?
4. Qual decisão prática de fidelidade você sente que Deus está pedindo ao seu coração hoje?`,
    glossary_json: JSON.stringify([
      {
        term: 'Caldeus',
        original: 'כַּשְׂדִּים (Kasdim)',
        strong: 'H3778',
        definition:
          'Nome dado ao povo governante da Babilônia e também à classe de sábios, astrólogos e estudiosos que aconselhavam o rei.',
      },
      {
        term: 'Manjar do Rei (Pat-bag)',
        original: 'פַּת־בַּג (Pat-bag)',
        strong: 'H6598',
        definition:
          'Comida fina e porção especial vinda da mesa real. Daniel recusou porque incluía alimentos proibidos pela Lei de Deus e frequentemente oferecidos a ídolos.',
      },
      {
        term: 'Contaminar-se (Ga’al)',
        original: 'גָּאַל (Ga’al)',
        strong: 'H1351',
        definition:
          'Manchar-se ou perder a pureza diante de Deus, misturando a fé verdadeira com práticas contrárias à Palavra do Senhor.',
      },
      {
        term: 'Daniel',
        original: 'דָּנִיֵּאל (Daniyyel)',
        strong: 'H1840',
        definition:
          'Nome hebraico que significa "Deus é o meu Juiz" — um lembrete diário de que a última palavra sobre a nossa vida pertence ao Senhor.',
      },
    ]),
    theological_synthesis:
      'A fidelidade do cristão nasce de uma decisão interior antes da crise. Como Jeremias 29:7 orientou os exilados a buscarem a paz da cidade sem perder a aliança, Daniel mostra que é possível servir com excelência no mundo sem negociar a santidade.',
    practical_application:
      'Decida hoje no seu coração honrar a Deus nas pequenas escolhas diárias, unindo firmeza espiritual, respeito pelas pessoas e excelência no trabalho.',
    atlas_points: JSON.stringify([
      {
        name: 'Jerusalém',
        ancient_name: 'Capital de Judá',
        lat: 31.7767,
        lng: 35.2345,
        era: 'Exílio Babilônico',
        description:
          'Cidade de onde Daniel e seus três amigos foram levados cativos para a Babilônia em 605 a.C.',
        key_verses: ['Dn 1:1', 'Jr 29:4'],
      },
      {
        name: 'Babilônia',
        ancient_name: 'Capital do Império Neobabilônico',
        lat: 32.5422,
        lng: 44.421,
        era: 'Exílio Babilônico',
        description:
          'Grande metrópole às margens do rio Eufrates onde Daniel serviu com fidelidade por cerca de setenta anos.',
        key_verses: ['Dn 1:2', 'Dn 1:21'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 2 — DANIEL 2
  // =========================================================================
  {
    module_order: 2,
    day_label: 'Lição 2',
    estimated_days: 'Dia 2 de 8',
    title: 'O Sonho da Estátua e a Pedra do Céu',
    subtitle: 'Os reinos deste mundo passam, mas o Reino de Cristo permanece para sempre',
    biblical_references: JSON.stringify([
      'Daniel 2:1-49',
      'Salmos 118:22',
      '1 Pedro 2:6-7',
    ]),
    exegetical_content:
      'Nabucodonosor teve um sonho perturbador sobre uma grande estátua feita de diferentes metais que foi despedaçada por uma pedra vinda sem auxílio de mãos humanas. Em oração com seus amigos, Daniel recebeu de Deus a revelação do sonho, anunciando a sucessão dos impérios e o triunfo do Reino Eterno.',
    deep_content: `> **Texto Áureo:** "Mas há um Deus nos céus, o qual revela os segredos; ele, pois, fez saber ao rei Nabucodonosor o que há de ser no fim dos dias." (Daniel 2:28)

> **Verdade Prática:** Os poderes e reinos humanos são passageiros, mas o Reino de Deus é firme, eterno e jamais será destruído.

> **Leitura Bíblica Base:** Daniel 2:19-23, 31-45

## Introdução
Em uma noite tranquila no palácio de 📍 Babilônia, o homem mais poderoso da terra perdeu o sono. Nabucodonosor teve um sonho tão marcante que chamou todos os seus sábios e exigiu algo impossível para qualquer ser humano: eles teriam de contar tanto o sonho quanto a sua interpretação, sob pena de morte. É nesse cenário de desespero que brilha a fé de Daniel e de seus três amigos, mostrando que a sabedoria verdadeira vem do céu em resposta à oração.

## I. A Oração que Move o Céu
### 1. O limite da sabedoria humana
Os astrólogos e encantadores da Babilônia admitiram sua incapacidade: *"Nenhum homem há sobre a terra que possa declarar a palavra ao rei"* (Dn 2:10). Diante das grandes perguntas da vida e do futuro, o orgulho humano sempre encontra o seu limite.

### 2. A força da oração em unidade
Ao saber do decreto de morte, Daniel pediu um prazo ao rei, foi para casa e convocou Hananias, Misael e Azarias para orarem juntos, pedindo misericórdia ao Deus dos céus (Dn 2:17-18). Nas horas de aperto, a primeira atitude do crente não deve ser o pânico, mas dobrar os joelhos em comunhão com os irmãos.

### 3. Gratidão e humildade após a resposta
Deus revelou o mistério (*raz*, em aramaico, um segredo divino que só Deus pode mostrar) a Daniel em uma visão noturna. Antes mesmo de correr ao palácio, Daniel parou para adorar: *"Ele muda os tempos e as horas; ele remove os reis e estabelece os reis"* (Dn 2:21). Diante do rei, Daniel não buscou fama para si, mas deu toda a glória ao Deus dos céus (Dn 2:28).

## II. A Estátua e a Sucessão dos Impérios
### 1. A cabeça de ouro e o peito de prata
No sonho, o rei viu uma estátua imensa e brilhante, porém assustadora. Daniel explicou cada parte com clareza:
- **Cabeça de ouro:** Representa a própria 📍 Babilônia, o rico e glorioso império de Nabucodonosor.
- **Peito e braços de prata:** Representam o Império Medo-Persa, que conquistaria a Babilônia anos depois, unindo medos e persas.

### 2. O ventre de bronze e as pernas de ferro
- **Ventre e coxas de bronze:** Apontam para o Império Grego (liderado por Alexandre, o Grande), que dominaria rapidamente vastas terras do 📍 Grande Mar (Mediterrâneo) até o Oriente.
- **Pernas de ferro:** Representam o poderoso Império Romano (📍 Roma), forte como o ferro, que esmagou reinos e dominou o mundo na época do nascimento de Jesus.

### 3. Os pés de ferro misturado com barro
Os pés e os dez dedos mostram a fragilidade final dos governos humanos divididos. Por mais impressionante que pareça a estátua de cima para baixo, ela se apoia sobre pés frágeis. Toda glória humana sem Deus carrega dentro de si o seu próprio fim.

## III. A Pedra Cortada sem Mãos e o Reino Eterno
### 1. Uma intervenção que vem de Deus
No ponto alto do sonho, uma pedra foi cortada *"sem mão"* (sem ajuda humana), feriu a estátua nos pés, reduziu tudo a pó levado pelo vento e cresceu até se tornar uma grande montanha que encheu toda a terra (Dn 2:34-35).

### 2. Cristo, a Pedra Angular
No Novo Testamento, Jesus é apresentado como a Pedra Viva e a Pedra Angular (Mt 21:42-44; 1 Pe 2:6-7). O Reino de Deus não avança pela força das armas humanas, mas pelo poder do Espírito Santo e do Evangelho. Ele começou nos dias do Império Romano com a vinda de Cristo e será plenamente estabelecido na Sua volta gloriosa.

### 3. Um Reino que nunca terá fim
Enquanto Babilônia, Pérsia, Grécia e Roma ficaram nos livros de história, a promessa de Daniel 2:44 permanece viva: *"O Deus do céu levantará um reino que não será jamais destruído... mas esmiuçará e consumirá todos esses reinos, e será estabelecido para sempre"*.

## Conclusão
O sonho da estátua nos lembra que a história não está fora de controle. Governantes passam, crises vêm e vão, mas Deus já determinou a vitória final do Reino de Seu Filho Jesus Cristo.

## Aplicação Prática
- **Diante das dificuldades:** Reúna sua família ou irmãos na fé para orar antes de tomar decisões importantes, assim como Daniel fez com seus amigos.
- **Na humildade:** Quando Deus o abençoar e lhe der sabedoria, devolva sempre a glória ao Senhor.
- **Na esperança:** Não coloque sua segurança final na política ou na economia deste mundo, mas no Reino inabalável de Jesus.

## Questionário de Revisão & Reflexão
1. O que Daniel fez imediatamente ao saber da sentença de morte decretada por Nabucodonosor (Dn 2:17-18)?
2. Quais são os quatro impérios representados pelos metais da estátua e o que simboliza o fato de os pés serem de ferro misturado com barro?
3. Quem é representado pela "Pedra cortada sem auxílio de mãos" (Dn 2:34, 44-45) e por que esse detalhe é tão importante para a nossa fé?
4. Como a certeza de que Deus *"remove reis e estabelece reis"* traz descanso para o seu coração hoje?`,
    glossary_json: JSON.stringify([
      {
        term: 'Mistério / Segredo (Raz)',
        original: 'רָז (Raz)',
        strong: 'H7328',
        definition:
          'Palavra aramaica que indica um plano oculto de Deus que nenhuma mente humana descobre sozinha, mas que o Senhor revela aos Seus servos.',
      },
      {
        term: 'Aramaico',
        original: 'אֲרָמִית (Aramit)',
        strong: 'H762',
        definition:
          'Idioma internacional usado pelos impérios da época. A partir de Daniel 2:4 até o fim do capítulo 7, o livro foi escrito em aramaico para falar a todas as nações.',
      },
      {
        term: 'Pedra sem Mãos',
        original: 'אֶבֶן דִּי־לָא בִידַיִן',
        strong: 'H69 / H3028',
        definition:
          'Expressão que significa algo de origem totalmente divina, sem esforço ou poder humano — apontando para o Reino de Cristo.',
      },
    ]),
    theological_synthesis:
      'Daniel 2 revela a soberania de Deus sobre toda a história humana. O Reino de Cristo, a Pedra Angular (Mt 21:42; 1 Pe 2:6), irrompe no tempo do quarto império e cresce até encher toda a terra.',
    practical_application:
      'Enfrente crises com oração unida, devolva toda a glória a Deus nas vitórias e deposite sua confiança no Reino eterno de Cristo.',
    atlas_points: JSON.stringify([
      {
        name: 'Babilônia',
        ancient_name: 'Cabeça de Ouro',
        lat: 32.5422,
        lng: 44.421,
        era: 'Exílio Babilônico',
        description:
          'Sede do império de Nabucodonosor, representado pela cabeça de ouro da estátua.',
        key_verses: ['Dn 2:38'],
      },
      {
        name: 'Grande Mar (Mediterrâneo)',
        ancient_name: 'Rota dos Impérios (Pérsia, Grécia e Roma)',
        lat: 34.5,
        lng: 28.0,
        era: 'Impérios Mundiais',
        description:
          'Região por onde se expandiram os impérios sucessores anunciados no sonho da estátua.',
        key_verses: ['Dn 2:39-40'],
      },
      {
        name: 'Roma',
        ancient_name: 'Pernas de Ferro',
        lat: 41.8902,
        lng: 12.4922,
        era: 'Impérios Mundiais',
        description:
          'Capital do quarto império mundial, período histórico em que Jesus nasceu e anunciou o Reino de Deus.',
        key_verses: ['Dn 2:40', 'Dn 2:44'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 3 — DANIEL 3
  // =========================================================================
  {
    module_order: 3,
    day_label: 'Lição 3',
    estimated_days: 'Dia 3 de 8',
    title: 'Fé Inabalável na Fornalha de Fogo',
    subtitle: 'Adoração exclusiva a Deus e a presença do Quarto Homem nas provações',
    biblical_references: JSON.stringify([
      'Daniel 3:1-30',
      'Isaías 43:2',
      'Hebreus 11:34',
    ]),
    exegetical_content:
      'Na Planície de Dura, Nabucodonosor ergueu uma estátua de ouro e ordenou que todos se prostrassem diante dela. Sadraque, Mesaque e Abede-Nego recusaram a idolatria com coragem, foram lançados na fornalha ardente e caminharam ilesos na companhia do Quarto Homem.',
    deep_content: `> **Texto Áureo:** "Eis que o nosso Deus, a quem nós servimos, é que nos pode livrar; ele nos livrará do forno de fogo ardente, e da tua mão, ó rei. E, se não, fica sabendo, ó rei, que não serviremos a teus deuses, nem adoraremos a estátua de ouro que levantaste." (Daniel 3:17-18)

> **Verdade Prática:** A fé verdadeira não depende das circunstâncias: mesmo quando atravessamos a fornalha das provações, Jesus caminha conosco dentro do fogo.

> **Leitura Bíblica Base:** Daniel 3:13-28; Isaías 43:2

## Introdução
Embora Nabucodonosor tenha se impressionado com o Deus de Daniel no capítulo 2, seu coração ainda era cheio de orgulho. Em vez de aceitar que seu reino era apenas a cabeça de ouro e que passaria um dia, ele mandou construir uma estátua inteira de ouro na 📍 Planície de Dura, com cerca de 27 metros de altura, e convocou todas as autoridades do império para adorá-la. Era o grande teste de fidelidade para Sadraque, Mesaque e Abede-Nego.

## I. A Pressão para se Curvar diante dos Ídolos
### 1. O convite sedutor e a ameaça de morte
A cerimônia na 📍 Planície de Dura foi cercada de música grandiosa, multidão e autoridade política. Quem não se curvasse seria jogado imediatamente na fornalha de fogo ardente. Assim também o mundo age hoje: mistura sedução, pressão de grupo e medo para tentar fazer o cristão dobrar os joelhos ao pecado.

### 2. A coragem de ficar de pé quando todos se ajoelham
Quando a música tocou, toda a multidão caiu de joelhos — mas três jovens permaneceram de pé. Ser discípulo de Jesus às vezes significa destoar da maioria. A fidelidade chama atenção e pode despertar inveja, como aconteceu com os acusadores que correram para denunciá-los ao rei (Dn 3:8-12).

### 3. A verdadeira adoração pertence somente a Deus
Os três amigos eram funcionários leais e honestos no governo da Babilônia, mas sabiam onde terminava a obediência ao rei e onde começava a obediência a Deus. Só o Senhor merece a nossa adoração (Mt 4:10).

## II. A Fé do "E, Se Não..."
### 1. Confiança plena no poder de Deus
Diante do rei furioso, os jovens não pediram desculpas nem tentaram disfarçar. Declararam com calma: *"O nosso Deus, a quem nós servimos, é que nos pode livrar"*. Eles conheciam o poder do Todo-Poderoso.

### 2. Amor a Deus acima do milagre
Logo em seguida, pronunciaram uma das frases mais maduras de toda a Bíblia: ***"E, se não..."*** (em aramaico, *hen la*). Isso significa: *"Mesmo que Deus escolha não nos livrar do fogo, continuaremos fiéis a Ele!"*. Uma fé madura não negocia com Deus em troca de facilidades; ela ama o Senhor pelo que Ele é.

### 3. A fúria do inimigo não impede o propósito divino
Tomado de ira, Nabucodonosor mandou aquecer a fornalha sete vezes mais. As chamas eram tão fortes que mataram os próprios soldados que lançaram os jovens lá dentro. Aos olhos humanos, não havia mais saída.

## III. O Quarto Homem Dentro do Fogo
### 1. Livramento no meio da provação
Muitas vezes pedimos a Deus que nos livre *de entrar* na fornalha, mas o Senhor escolhe nos encontrar *dentro* dela. O rei olhou espantado e exclamou: *"Eu vejo quatro homens soltos, que andam passeando dentro do fogo, sem nenhum dano; e o aspecto do quarto é semelhante ao filho dos deuses"* (Dn 3:25). A tradição cristã reconhece nessa visitação gloriosa uma manifestação do próprio Cristo antes de Sua encarnação (chamada de *cristofania*, ou seja, uma aparição de Cristo no Antigo Testamento).

### 2. O fogo só queimou as amarras
Quando Sadraque, Mesaque e Abede-Nego saíram da fornalha, o fogo não havia queimado um único fio de cabelo nem deixado cheiro de fumaça em suas roupas. A única coisa que o fogo destruiu foram as cordas que os prendiam! Nas mãos de Deus, as provações servem para nos libertar e fortalecer a nossa fé.

### 3. O testemunho que glorifica o Senhor
A coragem dos três jovens levou o próprio imperador a reconhecer: *"Não há outro deus que possa livrar como este"* (Dn 3:29). Quando permanecemos firmes nas lutas, nossa vida se torna uma pregação viva para os que estão à nossa volta, cumprindo a promessa de Isaías 43:2: *"Quando passares pelo fogo, não te queimarás"*.

## Conclusão
Nem sempre a caminhada cristã será livre de fornalhas, mas nunca estaremos sozinhos nelas. Aquele que caminhou com os três jovens na Babilônia é o mesmo Jesus que prometeu estar conosco todos os dias até a consumação dos séculos (Mt 28:20).

## Aplicação Prática
- **Na fé diária:** Sirva a Deus por amor e gratidão, e não apenas quando tudo vai bem.
- **Nas pressões morais:** Tenha coragem de dizer "não" àquilo que fere a sua consciência cristã, mesmo que você fique em minoria.
- **Nas lutas:** Creia que o fogo da prova, sob o cuidado de Deus, não veio para destruir você, mas para queimar as amarras e revelar a presença de Cristo.

## Questionário de Revisão & Reflexão
1. Por que Sadraque, Mesaque e Abede-Nego se recusaram a se curvar diante da estátua, mesmo correndo risco de morte?
2. O que significa ter uma fé do tipo *"E, se não..."* (Dn 3:18) nos momentos de oração e provação?
3. O que foi a única coisa que o fogo da fornalha conseguiu queimar nos três jovens (Dn 3:24-27)?
4. Em qual "fornalha" atual você precisa lembrar da promessa de que Jesus está caminhando ao seu lado?`,
    glossary_json: JSON.stringify([
      {
        term: 'Planície de Dura',
        original: 'בִּקְעַת דּוּרָא (Biqat Dura)',
        strong: 'H1757',
        definition:
          'Grande área aberta na província da Babilônia escolhida pelo rei para que a estátua de ouro pudesse ser vista de longe por toda a multidão.',
      },
      {
        term: 'Semelhante ao Filho dos Deuses',
        original: 'דָּמֵה לְבַר־אֱלָהִין (Dameh le-bar-elahin)',
        strong: 'H1247 / H426',
        definition:
          'Forma como o rei Nabucodonosor descreveu o Quarto Homem glorioso que apareceu na fornalha para proteger os três jovens fiéis.',
      },
      {
        term: 'Cristofania',
        original: 'Termo teológico',
        strong: '—',
        definition:
          'Palavra usada na Bíblia de estudo para indicar uma aparição visível do Filho de Deus (Cristo) já no Antigo Testamento, antes do Seu nascimento em Belém.',
      },
    ]),
    theological_synthesis:
      'Daniel 3 cumpre literalmente Isaías 43:2 e é lembrado em Hebreus 11:34. A fé verdadeira adora somente a Deus e experimenta a presença salvadora de Cristo no centro da provação.',
    practical_application:
      'Permaneça de pé diante das pressões do mundo e confie que Jesus caminha com você dentro de qualquer fornalha.',
    atlas_points: JSON.stringify([
      {
        name: 'Planície de Dura',
        ancient_name: 'Província da Babilônia',
        lat: 32.45,
        lng: 44.52,
        era: 'Exílio Babilônico',
        description:
          'Local onde Nabucodonosor ergueu a estátua de ouro e onde Deus livrou Sadraque, Mesaque e Abede-Nego na fornalha ardente.',
        key_verses: ['Dn 3:1', 'Dn 3:25'],
      },
      {
        name: 'Babilônia',
        ancient_name: 'Capital Imperial',
        lat: 32.5422,
        lng: 44.421,
        era: 'Exílio Babilônico',
        description:
          'Sede do governo onde os três jovens foram promovidos após o livramento miraculoso.',
        key_verses: ['Dn 3:30'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 4 — DANIEL 4 E 5
  // =========================================================================
  {
    module_order: 4,
    day_label: 'Lição 4',
    estimated_days: 'Dia 4 de 8',
    title: 'O Orgulho Abatido e a Queda da Babilônia',
    subtitle: 'Deus resiste aos soberbos, mas dá graça aos humildes',
    biblical_references: JSON.stringify([
      'Daniel 4:1-37',
      'Daniel 5:1-31',
      'Ezequiel 14:14',
      'Isaías 45:1-3',
    ]),
    exegetical_content:
      'Nos capítulos 4 e 5 vemos o contraste entre dois reis da Babilônia: Nabucodonosor foi humilhado por sua soberba, mas se arrependeu e reconheceu o Deus Altíssimo; já Belsazar desprezou as coisas santas em seu banquete e viu a mão divina escrever na parede o fim do seu império.',
    deep_content: `> **Texto Áureo:** "Agora, pois, eu, Nabucodonosor, louvo, exalço e glorifico ao Rei dos céus; porque todas as suas obras são verdade, e os seus caminhos, juízo, e pode humilhar aos que andam na soberba." (Daniel 4:37)

> **Verdade Prática:** O orgulho cega o coração humano e conduz à queda, mas quem se humilha diante de Deus encontra perdão e restauração.

> **Leitura Bíblica Base:** Daniel 4:28-37; Daniel 5:18-31

## Introdução
Os capítulos 4 e 5 formam uma lição dupla e muito clara sobre um pecado perigoso: a soberba. Em 📍 Babilônia, dois governantes receberam avisos claros do céu. O primeiro, Nabucodonosor, aprendeu pela dor a reconhecer que o Altíssimo governa sobre os homens. O segundo, Belsazar, conhecia essa história, mas escolheu ignorar a Deus e zombar do que era sagrado. Veja como a Bíblia nos ensina a guardar o coração em humildade!

## I. A Árvore Cortada e a Humilhação de Nabucodonosor (Daniel 4)
### 1. O aviso amoroso antes do juízo
Nabucodonosor sonhou com uma árvore gigantesca que alcançava o céu, mas um mensageiro divino ordenou que ela fosse cortada, deixando apenas o toco com raízes na terra. Daniel interpretou o sonho com coragem e compaixão, aconselhando o rei a abandonar seus pecados e praticar a justiça e a misericórdia com os pobres (Dn 4:27). Deus sempre adverte antes de disciplinar.

### 2. O perigo do "eu fiz"
Deus esperou pacientemente doze meses. Mas um dia, passeando sobre o terraço do palácio real, Nabucodonosor olhou para os muros e jardins suspensos e se gabou: *"Não é esta a grande Babilônia que eu edifiquei... com a força do meu poder?"* (Dn 4:30). Na mesma hora, perdeu a razão e passou sete tempos vivendo como animal no campo, até aprender que toda autoridade vem de Deus.

### 3. O caminho da restauração
A mudança começou quando o rei levantou os olhos ao céu (Dn 4:34). Seu entendimento voltou, seu reino foi restaurado e ele mesmo escreveu um testemunho público louvando ao *Deus Altíssimo* (*Elah Illaya*, em aramaico, o Deus acima de todos os poderes). Enquanto isso, o profeta Ezequiel, que também estava no exílio, já citava Daniel ao lado de Noé e Jó como exemplo de homem justo e sábio (Ez 14:14; 28:3).

## II. O Banquete de Belsazar e a Escrita na Parede (Daniel 5)
### 1. A falsa segurança diante do perigo
Anos depois, em 539 a.C., os exércitos medo-persas já cercavam 📍 Babilônia. Confiando nas muralhas grossas da cidade, o príncipe regente Belsazar deu um grande banquete para mil nobres. Em vez de buscar a Deus, entregou-se à bebedeira e à arrogância.

### 2. O desrespeito às coisas santas
Belsazar mandou trazer os vasos de ouro e prata que haviam sido tirados do Templo de 📍 Jerusalém e bebeu vinho neles enquanto louvava ídolos de ouro, ferro, madeira e pedra (Dn 5:2-4). Zombar daquilo que pertence a Deus é ultrapassar o limite da paciência divina.

### 3. MENE, MENE, TEQUEL e PARSIM
De repente, dedos de mão humana apareceram e escreveram na parede iluminada pelo candelabro. Os joelhos do rei tremeram. Chamado às pressas, o já idoso Daniel recusou presentes e leu a sentença escrita em aramaico:
- **Mene ("Contado"):** Deus contou os dias do teu reino e lhe pôs fim.
- **Tequel ("Pesado"):** Pesado foste na balança e foste achado em falta.
- **Parsim / Ufarsim ("Dividido"):** O teu reino foi dividido e entregue aos medos e persas.

## III. O Cumprimento Fiel da Palavra de Deus
### 1. O pecado de ignorar os exemplos do passado
Daniel disse claramente a Belsazar: *"E tu, Belsazar, que és seu filho, não humilhaste o teu coração, ainda que soubeste de tudo isto"* (Dn 5:22). Conhecer a verdade de Deus e escolher não obedecê-la torna a nossa responsabilidade ainda maior.

### 2. A queda da Babilônia em uma única noite
Naquela mesma noite, o rei Belsazar foi morto e a cidade caiu nas mãos dos medo-persas (Dn 5:30-31). Mais de um século antes, o profeta Isaías já havia anunciado até o nome de Ciro e a queda das portas da Babilônia (Is 45:1-3), confirmando que nenhuma palavra de Deus cai por terra.

### 3. A balança de Deus e a graça de Cristo
Sem a graça de Jesus, qualquer ser humano que subir na balança perfeita de Deus será achado em falta (Rm 3:23). Mas em Cristo somos perdoados, justificados e revestidos da Sua justiça!

## Conclusão
Nabucodonosor e Belsazar nos deixam um contraste inesquecível: um olhou para o céu e foi restaurado; o outro endureceu o coração e perdeu tudo em uma noite. Que o nosso coração permaneça sempre humilde, grato e reverente diante do Senhor.

## Aplicação Prática
- **Na gratidão:** Reconheça todos os dias que saúde, família, trabalho e conquistas vêm da bondade de Deus, e não apenas da sua própria força.
- **Na reverência:** Trate com respeito e temor tudo o que pertence a Deus — Sua Palavra, Sua Igreja e a comunhão com Ele.
- **No arrependimento:** Quando o Espírito Santo tocar sua consciência apontando um erro, não adie; humilhe-se logo diante do Senhor e receba graça.

## Questionário de Revisão & Reflexão
1. O que motivou a queda de Nabucodonosor em Daniel 4:30 e qual foi o primeiro passo para a sua restauração (Dn 4:34)?
2. Qual foi o grave erro espiritual de Belsazar no capítulo 5, mesmo conhecendo o que havia acontecido com seu avô Nabucodonosor?
3. O que significavam as palavras escritas na parede (*Mene, Tequel, Parsim*) e como elas se cumpriram naquela mesma noite?
4. Em que área da sua vida você deseja cultivar mais humildade e dependência de Deus esta semana?`,
    glossary_json: JSON.stringify([
      {
        term: 'Deus Altíssimo (Elah Illaya)',
        original: 'אֱלָהּ עִלָּאָה (Elah Illaya)',
        strong: 'H5943',
        definition:
          'Título em aramaico muito usado em Daniel para afirmar que o Deus de Israel está acima de todos os reis, governos e forças deste mundo.',
      },
      {
        term: 'Mene',
        original: 'מְנֵא (Mene)',
        strong: 'H4484',
        definition:
          'Palavra aramaica que significa "contado" — indicando que Deus determinou o prazo final do império babilônico.',
      },
      {
        term: 'Tequel',
        original: 'תְּקֵל (Teqel)',
        strong: 'H8625',
        definition:
          'Palavra aramaica que significa "pesado" — mostrando que o caráter e os atos do rei foram avaliados na balança justa de Deus e reprovados.',
      },
      {
        term: 'Parsim / Peres',
        original: 'פְּרֵס (Peres)',
        strong: 'H6537',
        definition:
          'Palavra aramaica com duplo sentido: significa "dividido" e também lembra o nome dos "persas", povo que tomou a Babilônia naquela noite.',
      },
    ]),
    theological_synthesis:
      'Daniel 4 e 5 ilustram Provérbios 16:18 e Tiago 4:6: Deus resiste aos soberbos, mas dá graça aos humildes. A queda da Babilônia cumpre também as profecias de Isaías 45:1-3 e Jeremias 51.',
    practical_application:
      'Guarde o coração contra o orgulho, reconheça que tudo vem de Deus e responda com humildade imediata à voz do Espírito Santo.',
    atlas_points: JSON.stringify([
      {
        name: 'Babilônia',
        ancient_name: 'Palácio Real e Muralhas do Eufrates',
        lat: 32.5422,
        lng: 44.421,
        era: 'Exílio Babilônico',
        description:
          'Cenário da humilhação e restauração de Nabucodonosor e do banquete de Belsazar na noite da conquista medo-persa em 539 a.C.',
        key_verses: ['Dn 4:30', 'Dn 5:30'],
      },
      {
        name: 'Jerusalém',
        ancient_name: 'Cidade do Templo',
        lat: 31.7767,
        lng: 35.2345,
        era: 'Exílio Babilônico',
        description:
          'De onde vieram os vasos sagrados do Templo profanados no banquete de Belsazar.',
        key_verses: ['Dn 5:2'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 5 — DANIEL 6
  // =========================================================================
  {
    module_order: 5,
    day_label: 'Lição 5',
    estimated_days: 'Dia 5 de 8',
    title: 'A Cova dos Leões e o Hábito da Oração',
    subtitle: 'Integridade no trabalho, constância na oração e livramento do Senhor',
    biblical_references: JSON.stringify([
      'Daniel 6:1-28',
      '1 Reis 8:48',
      '1 Tessalonicenses 5:17',
    ]),
    exegetical_content:
      'Mesmo já idoso sob o novo império medo-persa, Daniel destacou-se por seu espírito excelente e honestidade impecável. Alvo de uma armadilha legal que proibia orar a Deus, manteve as janelas abertas para Jerusalém, foi lançado na cova dos leões e saiu sem um único arranhão.',
    deep_content: `> **Texto Áureo:** "Daniel, pois, quando soube que a escritura estava assinada, entrou em sua casa (ora, havia no seu quarto janelas abertas da banda de Jerusalém), e três vezes no dia se punha de joelhos, e orava, e dava graças diante do seu Deus, como também antes costumava fazer." (Daniel 6:10)

> **Verdade Prática:** Uma vida constante de oração e integridade nos prepara para permanecer firmes quando chegam as perseguições e as injustiças.

> **Leitura Bíblica Base:** Daniel 6:4-23

## Introdução
O império mudou — agora os medos e persas governam em 📍 Babilônia sob o rei Dario —, mas o caráter de Daniel continuava o mesmo. Já passando dos oitenta anos de idade, Daniel se destacava tanto por sua competência e honestidade que o rei planejava colocá-lo sobre todo o reino. Essa integridade incomodou homens invejosos, que prepararam uma armadilha usando a própria fé de Daniel contra ele.

## I. Um Testemunho Irrepreensível no Trabalho
### 1. Um espírito excelente
A Bíblia diz que *"havia nele um espírito excelente"* (Dn 6:3). Quem anda com Deus não faz o trabalho de qualquer jeito; serve com zelo, pontualidade e verdade, honrando o nome do Senhor.

### 2. Investigado e aprovado
Os inimigos de Daniel investigaram toda a sua vida pública tentando achar corrupção, erro ou preguiça, mas não encontraram nada (Dn 6:4). A conclusão deles é um dos maiores elogios que um cristão pode receber: *"Nunca acharemos ocasião alguma contra este Daniel, se não a acharmos contra ele na lei do seu Deus"* (Dn 6:5).

### 3. A armadilha da lei injusta
Sabendo da devoção de Daniel, os invejosos convenceram o rei Dario a assinar uma lei proibindo, por trinta dias, qualquer pedido a qualquer deus ou homem além do rei, sob pena de ser jogado na cova dos leões.

## II. As Janelas Abertas da Oração
### 1. O segredo estava no hábito ("como antes costumava fazer")
Daniel não começou a orar só porque o decreto saiu. Ele já tinha o costume firme de se ajoelhar três vezes ao dia, dando graças a Deus. A força espiritual para vencer dias difíceis é construída nos dias comuns de oração constante.

### 2. Oração com o coração voltado para as promessas
Orar com as janelas abertas na direção de 📍 Jerusalém não era superstição, mas obediência à oração de Salomão na dedicação do Templo (1 Rs 8:48), crendo na promessa de que Deus ouviria o Seu povo mesmo no exílio.

### 3. Gratidão mesmo em meio à ameaça
Note que o versículo 10 diz que Daniel *"orava e dava graças"*. Mesmo diante da ameaça de morte, ele não perdeu a gratidão. Um coração grato vence o medo!

## III. O Anjo do Senhor na Cova dos Leões
### 1. Fidelidade que custa um preço
Quando os acusadores flagraram Daniel orando, o rei Dario ficou muito triste, mas não pôde voltar atrás na lei. Ao entregá-lo à cova, disse: *"O teu Deus, a quem tu continuamente serves, ele te livrará"* (Dn 6:16). Até um rei pagão via a constância da fé de Daniel!

### 2. O livramento sobrenatural
A boca da cova foi fechada com uma pedra selada. O rei passou a noite em claro, sem comer e sem música. Ao amanhecer, correu até a cova e ouviu a voz serena de Daniel: *"O meu Deus enviou o seu anjo e fechou a boca dos leões, para que não me fizessem dano"* (Dn 6:22). Nenhum ferimento foi encontrado nele, *"porque crera no seu Deus"* (Dn 6:23).

### 3. Um retrato da vitória de Cristo
Assim como a cova de Daniel foi selada com uma pedra e ele saiu vivo ao raiar do dia, séculos depois o túmulo de Jesus também foi selado por soldados romanos, mas na manhã da ressurreição o Senhor saiu vitorioso sobre a morte para nos dar vida eterna!

## Conclusão
Daniel 6 nos desafia a viver uma fé sem máscaras: honesta diante dos homens e constante diante de Deus. Quando fechamos a boca para a reclamação e abrimos as janelas da oração, o Senhor fecha a boca dos leões que tentam nos destruir.

## Aplicação Prática
- **Na rotina espiritual:** Reserve horários fixos no seu dia para orar e agradecer a Deus, sem deixar a correria apagar esse hábito precioso.
- **Na ética pessoal:** Seja tão honesto nas finanças, nas palavras e no trabalho que ninguém possa acusar o seu testemunho cristão.
- **Nas injustiças:** Confie sua causa ao Senhor; Ele é o Justo Juiz que sabe livrar os Seus servos no tempo certo.

## Questionário de Revisão & Reflexão
1. Por que os inimigos de Daniel não conseguiram encontrar nenhuma falha no trabalho dele (Dn 6:4-5)?
2. O que mais chama a sua atenção na forma como Daniel reagiu ao saber do decreto que proibia orar (Dn 6:10)?
3. Qual foi o motivo bíblico explicado em Daniel 6:23 para o fato de Daniel sair sem nenhum dano da cova dos leões?
4. Como você pode fortalecer hoje o seu hábito diário de oração e gratidão a Deus?`,
    glossary_json: JSON.stringify([
      {
        term: 'Sátrapas / Presidentes',
        original: 'אֲחַשְׁדַּרְפְּנַיָּא (Achashdarpenayya)',
        strong: 'H324',
        definition:
          'Governadores das províncias do Império Medo-Persa. Daniel era um dos três supervisores gerais colocados acima de todos eles.',
      },
      {
        term: 'Lei dos Medos e Persas',
        original: 'דָּת מָדַי וּפָרַס',
        strong: 'H1882',
        definition:
          'Regra real do império persa que, depois de assinada e selada pelo rei, não podia ser cancelada nem mesmo pelo próprio monarca.',
      },
      {
        term: 'Continuamente (Bitedira)',
        original: 'בִּתְדִירָא (Bitedira)',
        strong: 'H8411',
        definition:
          'Palavra aramaica que significa "sem parar, com firme constância". Descreve o serviço fiel de Daniel a Deus todos os dias.',
      },
    ]),
    theological_synthesis:
      'A constância na oração e a integridade pública caminham juntas. O livramento de Daniel na cova selada ao amanhecer aponta para o triunfo de Cristo sobre a morte e encoraja a Igreja a perseverar (Hb 11:33).',
    practical_application:
      'Mantenha horários firmes de oração e gratidão todos os dias e viva com integridade irrepreensível no seu trabalho e na sua família.',
    atlas_points: JSON.stringify([
      {
        name: 'Babilônia',
        ancient_name: 'Sede Administrativa Medo-Persa',
        lat: 32.5422,
        lng: 44.421,
        era: 'Período Medo-Persa',
        description:
          'Local onde Daniel serviu sob Dario, manteve sua rotina diária de oração e foi livrado na cova dos leões.',
        key_verses: ['Dn 6:10', 'Dn 6:22'],
      },
      {
        name: 'Jerusalém',
        ancient_name: 'Cidade Santa',
        lat: 31.7767,
        lng: 35.2345,
        era: 'Exílio & Esperança',
        description:
          'Direção para a qual Daniel voltava o rosto em oração, confiando nas promessas de Deus feitas a Salomão (1 Rs 8:48).',
        key_verses: ['Dn 6:10', '1 Rs 8:48'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 6 — DANIEL 7 E 8
  // =========================================================================
  {
    module_order: 6,
    day_label: 'Lição 6',
    estimated_days: 'Dia 6 de 8',
    title: 'As Quatro Feras e a Glória do Filho do Homem',
    subtitle: 'O juízo no trono celestial e o Reino entregue a Jesus Cristo',
    biblical_references: JSON.stringify([
      'Daniel 7:1-28',
      'Daniel 8:1-27',
      'Mateus 26:64',
      'Apocalipse 13:1-8',
      'Apocalipse 20:11-15',
    ]),
    exegetical_content:
      'A partir do capítulo 7, Daniel relata as visões proféticas que recebeu diretamente de Deus. Os impérios humanos, antes vistos como uma bela estátua, agora aparecem como feras ferozes — até que o Ancião de Dias se assenta no trono e entrega o Reino eterno ao Filho do Homem.',
    deep_content: `> **Texto Áureo:** "Eu estava olhando nas minhas visões da noite, e eis que vinha nas nuvens do céu um como o filho do homem; e dirigiu-se ao ancião de dias, e o fizeram chegar até ele. E foi-lhe dado o domínio, e a honra, e o reino, para que todos os povos, nações e línguas o servissem." (Daniel 7:13-14)

> **Verdade Prática:** Por mais ferozes que pareçam os poderes contrários a Deus neste mundo, o trono está no céu e a vitória final pertence a Jesus Cristo, o Filho do Homem.

> **Leitura Bíblica Base:** Daniel 7:1-14; Mateus 26:63-64; Apocalipse 13:1-2

## Introdução
A partir do capítulo 7, entramos na segunda metade do livro de Daniel, marcada por visões proféticas sobre o futuro dos impérios e o fim dos tempos. Enquanto Nabucodonosor viu os reinos humanos como uma estátua brilhante (capítulo 2), Deus mostra a Daniel como esses mesmos poderes realmente são quando se afastam da justiça: quatro animais ferozes que saem do mar agitado. Mas a cena não termina em medo — ela nos leva até o trono glorioso de Deus nos céus!

## I. As Quatro Feras e a Visão do Carneiro e do Bode
### 1. O mar agitado e os quatro impérios (Daniel 7:1-8)
Daniel viu quatro ventos agitando o 📍 Grande Mar (Mediterrâneo) — imagem bíblica das nações em tumulto —, de onde subiram quatro feras:
- **Leão com asas de águia:** A Babilônia, rápida e majestosa, mas depois humilhada.
- **Urso levantado de um lado:** O Império Medo-Persa, forte e dominador.
- **Leopardo com quatro asas e quatro cabeças:** A Grécia de Alexandre, o Grande, que conquistou o mundo com velocidade espantosa e depois se dividiu em quatro reinos.
- **Quarto animal terrível com dentes de ferro e dez chifres:** O Império Romano (📍 Roma) e os poderes finais que se levantarão contra os santos, incluindo o *"chifre pequeno"* que fala palavras arrogantes contra o Altíssimo — uma figura profética do Anticristo.

### 2. A confirmação da história em Susã (Daniel 8)
Na visão do capítulo 8, junto ao rio Ulai em 📍 Susã, Deus detalha o segundo e o terceiro impérios por meio de um **carneiro de dois chifres** (os reis da Média e da Pérsia) vencido por um **bode veloz** (o rei da Grécia — Dn 8:20-21). Essa visão também alerta sobre um perseguidor cruel (cumprido historicamente em Antíoco Epifânio, que profanou o Templo em 167 a.C., servindo de alerta para o Anticristo no fim dos tempos).

### 3. A conexão direta com o Apocalipse
Quando lemos Apocalipse 13:1-8, vemos o apóstolo João descrevendo a besta que sobe do mar reunindo as mesmas marcas de Daniel 7: corpo de leopardo, pés de urso, boca de leão e dez chifres. Daniel e Apocalipse se completam perfeitamente, mostrando que Deus já avisou a Sua Igreja para que ela vigie sem desespero.

## II. O Tribunal do Ancião de Dias
### 1. Os tronos são postos no céu
No meio do barulho das feras terrenas, o olhar de Daniel é elevado para o céu (Dn 7:9-10). Ali está sentado o **Ancião de Dias** — o Deus Eterno, com vestes brancas como a neve (símbolo de pureza absoluta) e cabelos como a lã pura (símbolo de sabedoria eterna).

### 2. Os livros são abertos
Milhares de milhares O serviam, e os livros foram abertos para julgamento. Nada do que acontece na terra passa despercebido aos olhos de Deus. Em Apocalipse 20:11-15, reencontramos essa mesma cena solene do Juízo Final, quando toda injustiça humana será julgada com retidão.

### 3. O limite imposto ao mal
A quarta fera e o chifre arrogante só agem até o momento permitido por Deus. Quando o tribunal celestial pronuncia a sentença, o domínio do mal é tirado de uma vez por todas (Dn 7:26).

## III. O Triunfo do Filho do Homem e dos Santos
### 1. O título predileto de Jesus
Nas nuvens do céu vem *"um como o Filho do Homem"* (em aramaico, *Bar Enash*). Nos Evangelhos, Jesus escolheu exatamente esse título para falar de Si mesmo. Na noite em que foi julgado, Jesus declarou com autoridade ao sumo sacerdote: *"Vereis o Filho do Homem assentado à direita do Todo-Poderoso e vindo sobre as nuvens do céu"* (Mt 26:64), afirmando ser o Messias divino anunciado em Daniel 7!

### 2. Adoração e domínio eterno
Ao Filho do Homem é dado domínio, honra e um Reino que jamais passará, para que todos os povos O sirvam e O adorem (*pelach*, palavra usada em Daniel somente para o culto devido a Deus).

### 3. Os santos herdam o Reino
A visão termina com uma promessa consoladora para a Igreja: *"E o reino, e o domínio... serão dados ao povo dos santos do Altíssimo"* (Dn 7:27). Quem sofre por amor a Cristo hoje reinará com Ele para sempre!

## Conclusão
As profecias de Daniel 7 e 8 não foram escritas para assustar os filhos de Deus, mas para encher o nosso coração de coragem. As feras deste mundo rugem por um pouco de tempo, mas o Ancião de Dias está no trono e Jesus Cristo já tem a vitória garantida.

## Aplicação Prática
- **Na vigilância:** Leia as profecias bíblicas buscando santidade e preparo espiritual, e não curiosidade vazia ou medo.
- **Na adoração:** Reconheça Jesus como o Filho do Homem glorioso, digno de toda honra, louvor e obediência.
- **Na perseverança:** Mesmo quando a fé enfrentar oposição, lembre-se de que o Reino eterno pertence aos santos do Altíssimo.

## Questionário de Revisão & Reflexão
1. Por que os mesmos impérios que apareceram como uma estátua brilhante em Daniel 2 aparecem como quatro feras ferozes em Daniel 7?
2. Como Jesus usou a profecia de Daniel 7:13-14 para revelar quem Ele era em Mateus 26:64?
3. Que semelhanças existem entre as visões de Daniel 7 e o livro de Apocalipse (Ap 13:1-8 e 20:11-15)?
4. De que modo a visão do Ancião de Dias assentado no trono traz paz para você em dias de notícias difíceis?`,
    glossary_json: JSON.stringify([
      {
        term: 'Ancião de Dias (Attiq Yomin)',
        original: 'עַתִּיק יוֹמִין (Attiq Yomin)',
        strong: 'H6268 / H3118',
        definition:
          'Título majestoso que descreve o Deus Eterno como Juiz sábio, puro e imutável acima do tempo e da história.',
      },
      {
        term: 'Filho do Homem (Bar Enash)',
        original: 'בַּר אֱנָשׁ (Bar Enash)',
        strong: 'H1247 / H606',
        definition:
          'Figura celestial em forma humana que vem nas nuvens do céu e recebe o Reino eterno. É o título messiânico que Jesus aplicou a Si mesmo nos Evangelhos.',
      },
      {
        term: 'Chifre (na profecia)',
        original: 'קֶרֶן (Qeren)',
        strong: 'H7162',
        definition:
          'Símbolo bíblico muito comum para representar força, autoridade, rei ou governo poderoso.',
      },
      {
        term: 'Servir / Adorar (Pelach)',
        original: 'פְּלַח (Pelach)',
        strong: 'H6399',
        definition:
          'Verbo aramaico que indica adoração religiosa devida somente a Deus — em Daniel 7:14, todos os povos prestam esse culto ao Filho do Homem.',
      },
    ]),
    theological_synthesis:
      'Daniel 7 é uma das pontes mais importantes entre o Antigo e o Novo Testamento: fundamenta o título "Filho do Homem" nos Evangelhos (Mt 26:64) e a simbologia das bestas e do Juízo Final em Apocalipse 13 e 20.',
    practical_application:
      'Troque o medo pela esperança: Jesus, o Filho do Homem, reina sobre a história e voltará em glória nas nuvens do céu.',
    atlas_points: JSON.stringify([
      {
        name: 'Grande Mar (Mediterrâneo)',
        ancient_name: 'Mar Ocidental',
        lat: 34.5,
        lng: 28.0,
        era: 'Profecia & Impérios',
        description:
          'Cenário da visão de Daniel 7 onde os quatro ventos agitam o mar e surgem os quatro impérios mundiais.',
        key_verses: ['Dn 7:2', 'Ap 13:1'],
      },
      {
        name: 'Susã',
        ancient_name: 'Fortaleza Real de Susã (Elão)',
        lat: 32.1892,
        lng: 48.2578,
        era: 'Período Medo-Persa',
        description:
          'Cidade imperial junto ao rio Ulai onde Daniel recebeu a visão do carneiro e do bode no capítulo 8.',
        key_verses: ['Dn 8:2'],
      },
      {
        name: 'Roma',
        ancient_name: 'Quarto Império',
        lat: 41.8902,
        lng: 12.4922,
        era: 'Impérios Mundiais',
        description:
          'Império correspondente à quarta fera de dentes de ferro na visão profética de Daniel 7.',
        key_verses: ['Dn 7:7'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 7 — DANIEL 9
  // =========================================================================
  {
    module_order: 7,
    day_label: 'Lição 7',
    estimated_days: 'Dia 7 de 8',
    title: 'A Oração de Intercessão e as Setenta Semanas',
    subtitle: 'O estudo da Bíblia que desperta a oração e anuncia a vinda do Messias',
    biblical_references: JSON.stringify([
      'Daniel 9:1-27',
      'Jeremias 25:11',
      'Jeremias 29:10',
      'Mateus 24:15',
      '2 Tessalonicenses 2:3-4',
    ]),
    exegetical_content:
      'Lendo as profecias de Jeremias, Daniel percebeu que os setenta anos do cativeiro estavam chegando ao fim e buscou a Deus com jejum, confissão e súplica. Em resposta, o anjo Gabriel revelou a profecia das Setenta Semanas, apontando para o sacrifício redentor do Messias.',
    deep_content: `> **Texto Áureo:** "Inclina, ó Deus meu, os teus ouvidos e ouve; abre os teus olhos e olha para a nossa desolação e para a cidade que é chamada pelo teu nome, porque não lançamos as nossas súplicas perante a tua face fiados em nossas justiças, mas em tuas muitas misericórdias." (Daniel 9:18)

> **Verdade Prática:** O conhecimento das promessas de Deus na Bíblia nunca deve nos deixar acomodados, mas nos levar a orar com humildade e confiança na misericórdia do Senhor.

> **Leitura Bíblica Base:** Daniel 9:1-6, 17-27; Jeremias 29:10-14

## Introdução
Como devemos reagir quando lemos uma promessa de Deus na Bíblia? Daniel 9 nos dá uma resposta maravilhosa. No primeiro ano de Dario, estando em 📍 Babilônia, o profeta estava estudando os rolos das Escrituras e leu a profecia de Jeremias (Jr 25:11; 29:10), entendendo que os setenta anos de cativeiro de 📍 Jerusalém estavam perto de terminar. Em vez de cruzar os braços esperando acontecer, Daniel voltou o rosto para Deus em oração, jejum e arrependimento profundo.

## I. A Leitura da Bíblia como Combustível da Oração
### 1. Um homem de Deus que estudava as Escrituras
Mesmo sendo um profeta que recebia visões diretas do céu, Daniel estudava cuidadosamente os escritos de outros profetas, como Jeremias. A vida espiritual saudável sempre une a leitura atenta da Bíblia com a oração sincera.

### 2. Confissão humilde e solidária
Embora Daniel fosse um homem íntegro, ele não orou apontando o dedo para os outros (*"eles pecaram"*). Ele se colocou junto com o seu povo e orou: *"Pecamos, e cometemos iniquidades, e procedemos impiamente"* (Dn 9:5). O verdadeiro intercessor chora pelos pecados da sua família, da sua igreja e da sua nação.

### 3. Confiança na misericórdia, não nos méritos próprios
Daniel reconheceu que Deus foi justo ao disciplinar Israel, e fundamentou o seu pedido unicamente na bondade e no amor fiel (*hesed*) do Senhor: *"Não lançamos as nossas súplicas... fiados em nossas justiças, mas em tuas muitas misericórdias"* (Dn 9:18).

## II. A Resposta Rápida do Céu
### 1. O anjo Gabriel na hora do sacrifício da tarde
Enquanto Daniel ainda falava em oração, o anjo Gabriel chegou voando rapidamente na hora da oferta da tarde (cerca de três horas da tarde). Mesmo com o Templo em ruínas há décadas, o coração de Daniel continuava ligado ao altar de Deus — exatamente a mesma hora em que, séculos depois, Jesus entregaria a Sua vida na cruz por nós!

### 2. "Tu és mui amado"
Gabriel trouxe uma palavra de imenso carinho do céu: *"No princípio das tuas súplicas, saiu a ordem, e eu vim para to declarar, porque és mui amado"* (Dn 9:23). Deus valoriza profundamente aqueles que O buscam com coração sincero.

### 3. Uma resposta maior do que o pedido
Daniel orava pela restauração dos muros e da cidade de Jerusalém. Deus respondeu mostrando algo muito maior: o plano completo para libertar o povo não apenas do cativeiro na Babilônia, mas do cativeiro eterno do pecado!

## III. A Profecia das Setenta Semanas e o Messias
### 1. Os seis grandes propósitos de Deus (Dn 9:24)
Gabriel anunciou *"setenta semanas"* (em hebraico, *shavuim*, literalmente "setenta períodos de sete", entendidos profeticamente como semanas de anos = 490 anos) determinadas para:
1. Extinguir a transgressão e dar fim aos pecados;
2. Fazer expiação (*kapper*, cobrir e perdoar mediante sacrifício) pela iniquidade;
3. Trazer a justiça eterna, selar a visão e ungir o Santo dos Santos.

### 2. A vinda e a morte do Messias, o Príncipe (Dn 9:25-26)
A contagem começa com a ordem para restaurar e edificar 📍 Jerusalém e avança em 7 + 62 semanas (69 semanas = 483 anos) até a manifestação do **Ungido, o Príncipe** (*Mashiach Nagid*). O versículo 26 profetiza com impressionante precisão que depois disso *"será tirado o Messias e não será mais"* (ou *"não para si mesmo"*), anunciando a morte substitutiva de Jesus na cruz pelos nossos pecados!

### 3. A última semana e o alerta de Jesus e Paulo
O versículo 27 fala de uma última semana marcada por uma falsa aliança e pela profanação do lugar santo (*"abominação desoladora"*). No Sermão Profético no 📍 Monte das Oliveiras, Jesus citou diretamente esse versículo: *"Quando, pois, virdes que a abominação da desolação, de que falou o profeta Daniel, está no lugar santo; quem lê, entenda"* (Mt 24:15). O apóstolo Paulo também retoma esse aviso em 2 Tessalonicenses 2:3-4, falando do adversário do fim dos tempos que tentará ocupar o lugar de Deus antes da volta gloriosa de Cristo.

## Conclusão
Daniel 9 une o joelho dobrado à cruz do Calvário. A mesma fidelidade de Deus que cumpriu os 70 anos prometidos por Jeremias cumpriu a vinda e o sacrifício do Messias e cumprirá todas as promessas da volta de Jesus.

## Aplicação Prática
- **Na vida devocional:** Transforme as promessas que você lê na Bíblia em motivos concretos de oração diária.
- **Na intercessão:** Ore pela sua família, pela Igreja e pelo Brasil com humildade e amor, apelando sempre para a misericórdia de Deus.
- **Na gratidão pela cruz:** Celebre a obra completa de Jesus, o Messias que fez expiação pelos nossos pecados e nos trouxe justiça eterna.

## Questionário de Revisão & Reflexão
1. O que motivou Daniel a iniciar a oração de jejum e confissão no capítulo 9 (Dn 9:2; Jr 29:10)?
2. Por que Daniel orou dizendo *"nós pecamos"*, mesmo sendo um homem fiel a Deus?
3. De que forma os seis propósitos de Daniel 9:24 se cumpriram na obra redentora de Jesus Cristo?
4. Como Jesus (Mt 24:15) e Paulo (2 Ts 2:3-4) conectam a profecia de Daniel 9:27 aos eventos que antecedem a volta do Senhor?`,
    glossary_json: JSON.stringify([
      {
        term: 'Setenta Semanas (Shavuim)',
        original: 'שָׁבֻעִים (Shavuim)',
        strong: 'H7620',
        definition:
          'Literalmente "setenta grupos de sete". Na profecia de Daniel 9, indica 70 semanas de anos (490 anos) ligando a reconstrução de Jerusalém ao sacrifício do Messias e aos eventos finais.',
      },
      {
        term: 'Fazer Expiação (Kapper)',
        original: 'כַּפֵּר (Kapper)',
        strong: 'H3722',
        definition:
          'Cobrir, perdoar e remover a culpa do pecado por meio de um sacrifício — obra realizada de forma perfeita e definitiva por Jesus na cruz.',
      },
      {
        term: 'Ungido / Messias (Mashiach)',
        original: 'מָשִׁיחַ (Mashiach)',
        strong: 'H4899',
        definition:
          'Significa "Ungido" (no grego do Novo Testamento, "Christos" — Cristo). Em Daniel 9:25-26 refere-se claramente a Jesus, o Salvador prometido.',
      },
      {
        term: 'Misericórdia / Amor Leal (Hesed)',
        original: 'חֶסֶד (Hesed)',
        strong: 'H2617',
        definition:
          'O amor fiel, constante e misericordioso de Deus que cumpre Suas alianças mesmo quando o ser humano falha.',
      },
    ]),
    theological_synthesis:
      'Daniel 9 demonstra a unidade das Escrituras: nasce da leitura de Jeremias (Jr 25:11; 29:10), aponta para a expiação de Cristo na cruz e fundamenta os alertas escatológicos de Mateus 24:15 e 2 Tessalonicenses 2:3-4.',
    practical_application:
      'Use a leitura bíblica como guia para suas orações de intercessão e descanse na misericórdia de Deus revelada na cruz do Messias.',
    atlas_points: JSON.stringify([
      {
        name: 'Jerusalém',
        ancient_name: 'Cidade Santa e Monte do Templo',
        lat: 31.7767,
        lng: 35.2345,
        era: 'Restauração & Messias',
        description:
          'Cidade pela qual Daniel intercedeu e centro da profecia das 70 Semanas até a obra redentora de Cristo.',
        key_verses: ['Dn 9:2', 'Dn 9:24-25'],
      },
      {
        name: 'Monte das Oliveiras',
        ancient_name: 'Monte defronte de Jerusalém',
        lat: 31.778,
        lng: 35.245,
        era: 'Ministério de Jesus',
        description:
          'Local onde Jesus proferiu o Sermão Profético (Mateus 24), citando diretamente a profecia de Daniel 9:27.',
        key_verses: ['Mt 24:3', 'Mt 24:15'],
      },
      {
        name: 'Babilônia',
        ancient_name: 'Residência de Daniel no 1º ano de Dario',
        lat: 32.5422,
        lng: 44.421,
        era: 'Período Medo-Persa',
        description:
          'Onde Daniel leu os rolos de Jeremias e recebeu a visita do anjo Gabriel na hora do sacrifício da tarde.',
        key_verses: ['Dn 9:1-2', 'Dn 9:21'],
      },
    ]),
  },

  // =========================================================================
  // LIÇÃO 8 — DANIEL 10, 11 E 12
  // =========================================================================
  {
    module_order: 8,
    day_label: 'Lição 8',
    estimated_days: 'Dia 8 de 8',
    title: 'Batalha Espiritual e a Esperança da Ressurreição',
    subtitle: 'As lutas invisíveis, a perseverança na oração e a promessa da vida eterna',
    biblical_references: JSON.stringify([
      'Daniel 10:1-21',
      'Daniel 12:1-13',
      'Efésios 6:12',
      'Apocalipse 1:13-16',
      'Apocalipse 20:11-15',
    ]),
    exegetical_content:
      'Na última visão do livro, às margens do rio Tigre, Deus abre a cortina do mundo espiritual para mostrar a Daniel que suas orações foram ouvidas desde o primeiro dia. O livro se encerra com a mais clara promessa da ressurreição para a vida eterna no Antigo Testamento.',
    deep_content: `> **Texto Áureo:** "Os que forem sábios, pois, resplandecerão como o fulgor do firmamento; e os que a muitos ensinam a justiça refulgirão como as estrelas, sempre e eternamente." (Daniel 12:3)

> **Verdade Prática:** Nossas orações são ouvidas por Deus desde o primeiro dia, e a esperança certa da ressurreição nos dá forças para perseverar até o fim.

> **Leitura Bíblica Base:** Daniel 10:10-14; Daniel 12:1-4, 13

## Introdução
Chegamos à lição final da nossa jornada pelo livro de Daniel! Estamos no terceiro ano de Ciro, rei da Pérsia (536 a.C.). Alguns judeus já haviam voltado para reconstruir o Templo em 📍 Jerusalém, mas enfrentavam forte oposição (Esdras 4:1-5). Já bem idoso, junto às margens do grande 📍 Rio Tigre (Hidequel), próximo à região de 📍 Susã, Daniel passou três semanas jejuando e orando pelo futuro do seu povo. A resposta que veio do céu revela segredos preciosos sobre a batalha espiritual e sobre a nossa esperança eterna.

## I. A Visão Gloriosa e os Bastidores da Oração (Daniel 10)
### 1. O Homem vestido de linho
Diante de Daniel apareceu um ser glorioso, vestido de linho fino, com cinto de ouro puro, rosto brilhante como relâmpago, olhos como tochas de fogo e voz como o som de uma grande multidão (Dn 10:5-6). Essa descrição impressionante é quase idêntica à visão que o apóstolo João teve do Jesus glorificado na ilha de Patmos (Ap 1:13-16).

### 2. "Desde o primeiro dia as tuas palavras foram ouvidas"
Daniel ficou vinte e um dias orando sem ver resposta. Mas o mensageiro celestial o consolou: *"Não temas, Daniel, porque, desde o primeiro dia em que aplicaste o teu coração a compreender e a humilhar-te perante o teu Deus, são ouvidas as tuas palavras"* (Dn 10:12). Demora na resposta nunca significa que Deus esqueceu você!

### 3. A realidade da batalha espiritual
O mensageiro explicou que houve uma oposição espiritual durante vinte e um dias (*"o príncipe do reino da Pérsia"*), até que o arcanjo Miguel veio ajudar (Dn 10:13). Por trás das lutas visíveis deste mundo existe uma batalha espiritual real — exatamente o que Paulo ensinou à Igreja em Efésios 6:12: *"Não temos que lutar contra carne e sangue, mas... contra as hostes espirituais da maldade"*.

## II. Conflitos Históricos e a Fidelidade dos que Conhecem a Deus (Daniel 11)
### 1. A precisão da soberania divina
O capítulo 11 descreve com detalhes impressionantes as guerras entre reinos sucessores da Grécia (o "Rei do Norte" e o "Rei do Sul") que afetariam a Terra Santa, até avançar para o perfil do governante soberbo do fim dos tempos que se exalta acima de tudo (Dn 11:36 — ecoando 2 Ts 2:4).

### 2. A marca do povo vencedor
No meio de tempos difíceis e perseguições, Daniel 11:32 registra uma promessa extraordinária para todos os crentes: ***"Mas o povo que conhece ao seu Deus se tornará forte e fará proezas"***. Conhecer a Deus de verdade — na intimidade da Palavra e da oração — é o segredo da coragem espiritual.

### 3. Perseverança sem comprometer a fé
Mesmo quando alguns vacilam diante de bajulações ou ameaças, Deus preserva um remanescente fiel que ensina a verdade a muitos e permanece firme na esperança.

## III. A Ressurreição dos Justos e o Descanso Final (Daniel 12)
### 1. A promessa mais clara da ressurreição no Antigo Testamento
O capítulo 12 eleva nossos olhos para o fim da história. No tempo de grande angústia final, todo aquele cujo nome estiver escrito no Livro será salvo, e *"muitos dos que dormem no pó da terra ressuscitarão, uns para a vida eterna e outros para vergonha e desprezo eterno"* (Dn 12:2). Essa é a única passagem do Antigo Testamento que usa exatamente a expressão **"vida eterna"** (*chayyei olam*), tão repetida depois por Jesus no Evangelho de João!

### 2. O brilho eterno de quem ganha almas
Aos *sábios* (*maskilim*, aqueles que compreendem a Palavra e conduzem pessoas à justiça de Cristo) é feita uma promessa luminosa: eles brilharão para sempre como as estrelas do céu (Dn 12:3). Nenhum esforço feito para anunciar o Evangelho e amar o próximo será em vão (1 Co 15:58).

### 3. A despedida cheia de paz: "Vai até ao fim"
Daniel ainda tinha curiosidade sobre quando tudo aconteceria, mas Deus lhe deu algo melhor do que datas: a certeza do cuidado eterno. *"Tu, porém, vai até ao fim; porque descansarás e estarás na tua sorte, no fim dos dias"* (Dn 12:13). O fiel servo que começou jovem decidindo não se contaminar encerra a vida descansando na promessa da ressurreição!

## Conclusão
Ao concluirmos o estudo do livro de Daniel, guardamos duas certezas inabaláveis: Deus é soberano sobre todos os impérios da terra, e vale a pena ser fiel a Ele do começo ao fim. Nossas orações chegam ao trono, nossa luta não é em vão e a nossa herança na eternidade está segura em Jesus Cristo.

## Aplicação Prática
- **Na perseverança da oração:** Não desista de orar por sua família ou por uma causa quando a resposta parecer demorar; Deus ouve desde o primeiro dia.
- **No evangelismo e discipulado:** Viva como alguém que conduz outros à justiça de Cristo — por meio do seu testemunho, da sua bondade e da pregação do Evangelho.
- **Na esperança eterna:** Diante das dores e despedidas desta vida, console o seu coração na promessa certa da ressurreição e da vida eterna com Jesus.

## Questionário de Revisão & Reflexão
1. O que Daniel 10:12-13 nos ensina sobre o que acontece no mundo espiritual quando oramos com perseverança?
2. Segundo Daniel 11:32, qual é o segredo para o povo de Deus permanecer forte e fazer proezas em tempos difíceis?
3. Qual grande promessa sobre o futuro dos servos de Deus aparece em Daniel 12:2-3 e como ela se conecta com o Novo Testamento?
4. Ao terminar esta jornada de 8 lições em Daniel, qual ensinamento marcou mais a sua caminhada com Deus?`,
    glossary_json: JSON.stringify([
      {
        term: 'Rio Hidequel',
        original: 'חִדֶּקֶל (Chiddeqel)',
        strong: 'H2313',
        definition:
          'Nome bíblico hebraico do grande rio Tigre, na Mesopotâmia, onde Daniel recebeu sua última grande visão profética.',
      },
      {
        term: 'Os Sábios (Maskilim)',
        original: 'מַשְׂכִּילִים (Maskilim)',
        strong: 'H7919',
        definition:
          'Pessoas que têm entendimento espiritual pela Palavra de Deus, permanecem fiéis nas lutas e ensinam muitos a andar no caminho certo.',
      },
      {
        term: 'Vida Eterna (Chayyei Olam)',
        original: 'חַיֵּי עוֹלָם (Chayyei Olam)',
        strong: 'H2416 / H5769',
        definition:
          'Vida sem fim na presença de Deus após a ressurreição. Aparece literalmente pela primeira vez na Bíblia em Daniel 12:2.',
      },
      {
        term: 'A Tua Sorte / Herança (Goral)',
        original: 'גּוֹרָל (Goral)',
        strong: 'H1486',
        definition:
          'Porção da herança prometida por Deus ao Seu servo fiel no Reino eterno (Dn 12:13).',
      },
    ]),
    theological_synthesis:
      'Daniel 10–12 fecha o livro com chave de ouro: revela a batalha espiritual (Ef 6:12), a visão do Cristo glorioso (Ap 1:13-16), o Livro da Vida (Ap 20:12) e a esperança da ressurreição corporal para a vida eterna.',
    practical_application:
      'Persevere em oração crendo que Deus ouve desde o primeiro dia, leve outros a conhecer a Cristo e caminhe firme até o fim na certeza da vida eterna.',
    atlas_points: JSON.stringify([
      {
        name: 'Rio Tigre (Hidequel)',
        ancient_name: 'Grande Rio Hidequel',
        lat: 33.1,
        lng: 44.5,
        era: 'Período Medo-Persa',
        description:
          'Margens do grande rio onde Daniel jejuou por 21 dias e recebeu a revelação final sobre a batalha espiritual e a ressurreição.',
        key_verses: ['Dn 10:4', 'Dn 12:5-7'],
      },
      {
        name: 'Susã',
        ancient_name: 'Cidadela Persa de Elão',
        lat: 32.1892,
        lng: 48.2578,
        era: 'Período Medo-Persa',
        description:
          'Um dos principais centros administrativos do Império Persa na época final do ministério de Daniel.',
        key_verses: ['Dn 8:2', 'Ne 1:1'],
      },
      {
        name: 'Jerusalém',
        ancient_name: 'Terra Gloriosa / Cidade Santa',
        lat: 31.7767,
        lng: 35.2345,
        era: 'Escatologia & Reino Eterno',
        description:
          'Alvo das orações de Daniel durante a reconstrução do Templo e centro da esperança escatológica de Daniel 12.',
        key_verses: ['Dn 11:41', 'Dn 12:1-3'],
      },
    ]),
  },
];

const runSeed = db.transaction(() => {
  const existing = db
    .prepare('SELECT id FROM thematic_studies WHERE slug = ? OR title = ?')
    .get(studyData.slug, studyData.title) as { id: number } | undefined;

  let studyId: number;

  if (existing) {
    studyId = existing.id;
    db.prepare(`
      UPDATE thematic_studies
      SET slug = @slug,
          title = @title,
          subtitle = @subtitle,
          category = @category,
          era = @era,
          description = @description,
          cover_badge = @cover_badge,
          estimated_time = @estimated_time,
          key_books = @key_books,
          is_featured = @is_featured
      WHERE id = ${studyId}
    `).run(studyData);
    console.log(`🔄 Estudo temático atualizado (id=${studyId}): ${studyData.title}`);
  } else {
    const info = db
      .prepare(`
        INSERT INTO thematic_studies (
          slug, title, subtitle, category, era, description, cover_badge, estimated_time, key_books, is_featured
        ) VALUES (
          @slug, @title, @subtitle, @category, @era, @description, @cover_badge, @estimated_time, @key_books, @is_featured
        )
      `)
      .run(studyData);

    studyId = Number(info.lastInsertRowid);
    console.log(`✨ Novo estudo temático inserido (id=${studyId}): ${studyData.title}`);
  }

  const findMod = db.prepare(
    'SELECT id FROM thematic_modules WHERE study_id = ? AND module_order = ?'
  );

  const insertModule = db.prepare(`
    INSERT INTO thematic_modules (
      study_id, module_order, day_label, estimated_days, title, subtitle, biblical_references,
      exegetical_content, deep_content, glossary_json, theological_synthesis, practical_application, atlas_points
    ) VALUES (
      @study_id, @module_order, @day_label, @estimated_days, @title, @subtitle, @biblical_references,
      @exegetical_content, @deep_content, @glossary_json, @theological_synthesis, @practical_application, @atlas_points
    )
  `);

  const updateModule = db.prepare(`
    UPDATE thematic_modules
    SET day_label = @day_label,
        estimated_days = @estimated_days,
        title = @title,
        subtitle = @subtitle,
        biblical_references = @biblical_references,
        exegetical_content = @exegetical_content,
        deep_content = @deep_content,
        glossary_json = @glossary_json,
        theological_synthesis = @theological_synthesis,
        practical_application = @practical_application,
        atlas_points = @atlas_points
    WHERE id = @id
  `);

  for (const mod of modulesData) {
    const existingMod = findMod.get(studyId, mod.module_order) as { id: number } | undefined;
    if (existingMod) {
      updateModule.run({
        id: existingMod.id,
        ...mod,
      });
      console.log(`   🔄 ${mod.day_label} atualizada (id=${existingMod.id}): ${mod.title}`);
    } else {
      insertModule.run({
        study_id: studyId,
        ...mod,
      });
      console.log(`   📘 ${mod.day_label} inserida: ${mod.title}`);
    }
  }

  // Remover eventuais módulos excedentes se houvesse mais que 8
  db.prepare('DELETE FROM thematic_modules WHERE study_id = ? AND module_order > ?').run(
    studyId,
    modulesData.length
  );
});

runSeed();

const totalStudies = db
  .prepare('SELECT COUNT(*) as total FROM thematic_studies')
  .get() as { total: number };
console.log(
  `\n🎉 Revista EBD de Daniel (8 lições padrão CPAD) concluída com sucesso! Total de estudos temáticos: ${totalStudies.total}`
);
