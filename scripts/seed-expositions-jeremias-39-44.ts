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

const jeremias39_44Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 39,
    section_order: 1,
    section_title: 'A Queda de Jerusalém e o Trágico Fim de Zedequias: A Graça a Ebede-Meleque e a Proteção a Jeremias',
    verse_range: '1-18',
    biblical_text: 'No nono ano de Zedequias, Nabucodonosor cerca Jerusalém; no décimo primeiro ano, no quarto mês, abre-se brecha nas muralhas e os príncipes babilônios assentam-se na porta do Meio; Zedequias e seus guerreiros fogem à noite pelo caminho do jardim do rei rumo à planície de Jericó, mas são alcançados pelos caldeus; o monarca é levado a Ribla, onde Nabucodonosor degola seus filhos diante de seus olhos, assassina os nobres de Judá, cega os olhos de Zedequias e prende-o com cadeias de bronze para levá-lo à Babilônia; o palácio e as casas do povo são incendiados e os muros derrubados, deportando a multidão e deixando apenas os mais pobres do campo com vinhas e lavouras; Nabucodonosor emite ordens explícitas a Nabuzaradã para cuidar de Jeremias sem causar-lhe dano; antes da tomada, o Senhor transmitira promessa consoladora ao etíope Ebede-Meleque, garantindo que não cairia pela espada e teria sua vida por despojo porque confiou no Senhor.',
    exposition: 'Jeremias 39 relata a consumação factual do julgamento profético anunciado por décadas. A tragédia pessoal de Zedequias (cujo último vislumbre visual foi o assassinato da própria prole antes da cegueira perpétua) contrasta com a vindicação soberana do servo fiel e a preservação graciosa de Ebede-Meleque, comprovando que a confiança genuína em Deus transcende a desolação militar e resguarda os justos.',
    life_application: 'Não confie na arrogância de posições elevadas nem espere que recursos humanos protejam você de consequências éticas desastrosas. Deposite sua confiança na fidelidade de Deus, sabendo que Ele reconhece e protege atitudes de compaixão e fé prática nos momentos de maior calamidade.'
  },
  {
    book: 'Jeremias',
    chapter: 40,
    section_order: 1,
    section_title: 'A Libertação em Ramá e o Governo de Gedalias: A Escolha de Ficar na Terra e a Conspiração de Mispá',
    verse_range: '1-16',
    biblical_text: 'A palavra do Senhor vem a Jeremias depois que Nabuzaradã, capitão da guarda, o solta em Ramá, onde o profeta se achava atado com correntes no meio dos cativos; Nabuzaradã reconhece que a calamidade sobreveio porque o povo pecou contra o Senhor, solta as amarras do profeta e concede-lhe total liberdade para ir à Babilônia sob sua proteção ou permanecer na terra onde desejar; Jeremias escolhe ficar com o remanescente pobre e dirige-se a Gedalias, filho de Aicão, nomeado governador babilônico em Mispá; os oficiais dos exércitos dispersos no campo, incluindo Joanã e Ismael, aproximam-se de Gedalias; o governador jura não temer servir aos caldeus e orienta-os a habitarem nas cidades, colhendo vinho, frutas de verão e azeite em abundância; Joanã adverte secretamente Gedalias sobre a conspiração tramada por Baalis, rei de Amom, que enviara Ismael para assassiná-lo, mas Gedalias recusa-se a crer considerando a advertência uma mentira.',
    exposition: 'O capítulo 40 documenta a oportunidade histórica de reconstrução comunitária em torno de Mispá sob liderança moderada. A confissão teológica do oficial pagão Nabuzaradã atesta a veracidade da mensagem profética perante a história profana, enquanto a ingênua benevolência de Gedalias em ignorar alertas de conspiração expõe a vulnerabilidade de líderes que subestimam o veneno da traição política.',
    life_application: 'Exercite prudência e discernimento em suas relações de trabalho e convivência, combinando bondade de coração com vigilância sensata. Saiba ouvir conselhos e alertas responsáveis para não ser surpreendido por intenções desleais ou ciladas evitáveis.'
  },
  {
    book: 'Jeremias',
    chapter: 41,
    section_order: 1,
    section_title: 'O Massacre Traiçoeiro de Ismael e a Cisterna Ensanguentada: A Violência em Mispá e o Resgate por Joanã',
    verse_range: '1-18',
    biblical_text: 'No sétimo mês, Ismael, filho de Netanias, de linhagem real, chega com dez homens a Mispá e mata à traição Gedalias e todos os judeus e soldados babilônios que estavam com ele enquanto comiam pão juntos; no dia seguinte, oitenta homens de Siquém, Siló e Samaria chegam com barbas raspadas, vestes rasgadas e incenso nas mãos para levar à casa do Senhor; Ismael sai ao encontro deles chorando fingidamente e atrai-os para o meio da cidade, onde os degola jogando os corpos dentro de uma cisterna profunda construída pelo rei Asa nos tempos de Baasa, poupando apenas dez que ofereceram provisões de trigo e azeite; aprisiona as filhas do rei e os sobreviventes e ruma para a terra de Amom; Joanã e seus capitães ouvem sobre a atrocidade, perseguem Ismael e alcançam-no junto às grandes águas de Gibeão; todo o povo aprisionado alegra-se e junta-se a Joanã, enquanto Ismael foge para Amom com oito homens; temendo a retaliação babilônica pelo assassinato do governador, Joanã lidera o remanescente até a estalagem de Quimã, perto de Belém, planejando fugir para o Egito.',
    exposition: 'Jeremias 41 expõe o mergulho trágico de Judá na anarquia fratricida após o colapso imperial. O assassinato sacrílego à mesa da hospitalidade e o massacre dos peregrinos religiosos dentro da antiga cisterna ilustram o estágio terminal da degradação social, onde a paranoia de vingança destrói qualquer perspectiva de pacificação agrária e semeia pânico desorientado.',
    life_application: 'Repudie terminantemente a violência, a deslealdade e atitudes traiçoeiras em qualquer circunstância. Não permita que o medo ou o desespero empurrem você para decisões precipitadas de fuga, procurando sempre a serenidade e a retidão para resolver momentos de crise.'
  },
  {
    book: 'Jeremias',
    chapter: 42,
    section_order: 1,
    section_title: 'A Consulta Hipócrita e a Proibição do Êxodo Invertido: O Juramento Solene e o Alerta contra o Egito',
    verse_range: '1-22',
    biblical_text: 'Todos os capitães dos exércitos, com Joanã e Jezanias, e todo o povo, do menor ao maior, aproximam-se de Jeremias com atitude humilde suplicando que ore ao Senhor por orientação clara sobre o caminho a seguir; juram solenemente pela vida e pela verdade de Deus obedecer integralmente à voz do Senhor, seja ela boa ou má, para que tudo lhes corra bem; após dez dias de intercessão, a palavra do Senhor vem a Jeremias; o profeta reúne toda a assembleia e transmite a resposta divina: se permanecerem nesta terra, Deus os edificará sem destruir e os plantará sem arrancar, pois tem compaixão e moverá o rei da Babilônia à misericórdia; contudo, adverte com severidade: se obstinadamente disserem que não habitarão ali e insistirem em entrar no Egito em busca de segurança sem guerra e sem fome, a espada que temem os alcançará lá, a fome que receiam os perseguirá e todos perecerão de peste e opróbrio; denuncia que agiram com engano contra as próprias almas ao pedirem a oração apenas para confirmarem suas decisões prévias.',
    exposition: 'O capítulo 42 registra um dos casos mais flagrantes de dissimulação religiosa nas narrativas proféticas. A consulta sacerdotal cerimoniosa esconde a determinação prévia de agir conforme os próprios medos; a resposta divina proíbe categoricamente o \'Êxodo invertido\', desmascarando a ilusão de buscar refúgio na terra da antiga escravidão e reafirmando que a verdadeira segurança provém da obediência à providência presente.',
    life_application: 'Aproxime-se de Deus em oração com o coração verdadeiramente sincero e aberto para ouvir a verdade, sem tentar manipular orientações divinas para legitimar decisões que você já tomou por teimosia. Confie na direção de Deus e enfrente os desafios com coragem, sem buscar atalhos enganosos.'
  },
  {
    book: 'Jeremias',
    chapter: 43,
    section_order: 1,
    section_title: 'A Insolência dos Capitães e a Fuga para Tafnes: As Pedras no Palácio de Faraó e a Invasão Caldeia',
    verse_range: '1-13',
    biblical_text: 'Assim que Jeremias termina de anunciar todas as palavras de Deus ao povo, Azarias, filho de Hosaías, Joanã e todos os homens arrogantes replicam com insolência: \'Tu dizes mentiras; o Senhor nosso Deus não te enviou para dizer que não entrássemos no Egito para peregrinar ali; é Baruque, filho de Nerias, que te incita contra nós para nos entregar nas mãos dos caldeus a fim de nos matarem e deportarem para a Babilônia\'; recusando a voz do Senhor, Joanã conduz todo o remanescente de Judá, os pobres, os príncipes, as filhas do rei e levam à força o profeta Jeremias e o escriba Baruque até a cidade egípcia de Tafnes; em Tafnes, a palavra do Senhor ordena a Jeremias tomar grandes pedras e enterrá-las no barro sob o pavimento de tijolos à entrada do palácio de Faraó, à vista dos homens de Judá; proclama que o Senhor enviará Nabucodonosor, Seu servo, que armará o seu trono real e estenderá o seu dossel sobre aquelas pedras, ferindo o Egito com mortandade, cativeiro e queimando as casas dos deuses com fogo, quebrando os obeliscos de Bete-Semes.',
    exposition: 'Jeremias 43 retrata o colapso final da liderança rebelde através da transferência de culpa para o escriba Baruque e do rapto do profeta idoso rumo ao Egito. A ação simbólica das pedras enterradas na soleira imperial de Tafnes demonstra a soberania universal de Javé: nem mesmo as fronteiras da antiga superpotência nilótica servem de esconderijo contra o braço de Nabucodonosor, que ali erguerá seu trono judicial sobre o refúgio dos fugitivos.',
    life_application: 'Não procure culpados externos para desculpar suas recusas em obedecer à verdade ou cumprir com o dever moral. Lembre-se de que fugir de responsabilidades essenciais apenas transporta os problemas para outros cenários, pois a integridade requer enfrentamento maduro das realidades da vida.'
  },
  {
    book: 'Jeremias',
    chapter: 44,
    section_order: 1,
    section_title: 'O Confronto em Migdol e a Rainha dos Céus: A Apostasia Impenitente no Egito e o Julgamento Final',
    verse_range: '1-30',
    biblical_text: 'Palavra dirigida a Jeremias a respeito de todos os judeus que habitavam na terra do Egito, em Migdol, Tafnes, Mênfis e na terra de Patros; o profeta lembra as ruínas fumegantes de Jerusalém causadas pela queima de incenso a deuses estranhos, questionando por que agora cometem mal ainda maior no exílio oferecendo culto a ídolos em solo estrangeiro; a assembleia dos homens que sabiam que suas mulheres queimavam incenso a outros deuses responde em rebelião aberta: \'Quanto à palavra que nos disseste em nome do Senhor, não te daremos ouvidos; pelo contrário, cumpriremos a promessa que saiu da nossa boca de queimar incenso à Rainha dos Céus e derramar-lhe libações, como nós, nossos pais, nossos reis e príncipes fizemos nas cidades de Judá, pois naquele tempo tínhamos fartura de pão, éramos prósperos e não vimos mal algum; desde que cessamos de queimar incenso a ela, temos sofrido falta de tudo e somos consumidos pela espada e pela fome\'; Jeremias refuta contundentemente essa teologia pragmática distorcida, explicando que a destruição sobreveio precisamente em razão dessas abominações ancestrais; o Senhor jura pelo Seu grande nome que este povo perecerá no Egito sem restar quase ninguém, dando como sinal o destino de Faraó Hofra, que será entregue aos seus inimigos mortais assim como Zedequias fora entregue a Nabucodonosor.',
    exposition: 'O capítulo 44 registra a última aparição oracular de Jeremias na história bíblica. O debate dramático com os refugiados expõe a sedução da teologia do sucesso material imediato, onde a prosperidade pregressa é associada à deusa astral pagã; a intransigência inabalável do profeta no limiar da velhice reafirma que o Senhor da aliança não negocia Sua fidelidade com conveniências idolátricas, selando o destino daquele remanescente teimoso.',
    life_application: 'Não confunda a tolerância e paciência de Deus com aprovação de condutas incorretas nem interprete benefícios materiais passageiros como sinal automático de retidão de vida. Permaneça leal aos valores eternos de integridade e adoração ao Deus único, rejeitando crenças supersticiosas e convenientes.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 39 a 44 de Jeremias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Jeremias' OR book = 'Jeremias') AND chapter = ?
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
      console.log(`✓ Inserido Jeremias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(jeremias39_44Data);
  console.log(`Concluído com sucesso! ${jeremias39_44Data.length} seções inseridas.`);
}

seed();
