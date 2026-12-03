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

const oseias1_7Data: ExpositionSeed[] = [
  {
    book: 'Oseias',
    chapter: 1,
    section_order: 1,
    section_title: 'O Casamento Profético com Gomer e os Três Filhos: A Tragédia da Ruptura e a Reversão Escatológica',
    verse_range: '1-11',
    biblical_text: 'Palavra do Senhor dirigida a Oseias, filho de Beeri, nos reinados de Uzias, Jotão, Acaz e Ezequias em Judá e de Jeroboão II em Israel; o Senhor ordena ao profeta tomar uma mulher de prostituições e gerar filhos de infidelidade, porque a terra cometeu adultério espiritual afastando-se do Senhor; Oseias casa-se com Gomer, filha de Diblaim; ela concebe e dá à luz um filho a quem Deus manda chamar Jezreel, prenunciando a punição do sangue da casa de Jeú e o fim do reino de Israel no vale de Jezreel; em seguida dá à luz uma filha chamada Lo-Ruama (Não-Compadecida), indicando a cessação da compaixão sobre o Reino do Norte, enquanto sobre a casa de Judá haverá misericórdia sem armas humanas; após desmamar a menina, concebe outro filho chamado Lo-Ami (Não-Meu-Povo), selando o rompimento pactual da aliança; contudo, o capítulo conclui de maneira deslumbrante com a reversão escatológica: o número dos filhos de Israel será incalculável como a areia do mar, e onde se dizia \'Vós não sois meu povo\', ser-lhes-á dito: \'Vós sois filhos do Deus vivo\', unificando Judá e Israel sob uma única liderança no grande dia de Jezreel.',
    exposition: 'Oseias 1 funda a teologia da encarnação biográfica da profecia. Ao transformar a intimidade conjugal e familiar do profeta em lousa viva de denúncia pública, o texto desmistifica a prosperidade econômica efêmera de Jeroboão II, expondo o colapso dos laços da aliança através da onomástica dos três filhos, antes de anunciar a recriação milagrosa do povo sob a graça incondicional.',
    life_application: 'Reconheça a seriedade da lealdade aos seus compromissos e princípios éticos fundamentais. Confie na capacidade graciosa de Deus para transformar trajetórias marcadas por desvios e erros em histórias de reconciliação, esperança e novo começo.'
  },
  {
    book: 'Oseias',
    chapter: 2,
    section_order: 1,
    section_title: 'O Processo da Esposa Infiel e o Vale de Acor: O Deserto Restaurador e os Esponsais Eternos em Justiça',
    verse_range: '1-23',
    biblical_text: 'O Senhor instrui os filhos a pleitearem juridicamente contra a própria mãe por sua prostituição idolátrica, despojando-a de suas vaidades; a esposa infiel correu atrás de seus amantes dizendo que eles lhe davam o pão, a água, a lã, o linho, o azeite e as bebidas, sem reconhecer que fora o Senhor quem lhe multiplicara o trigo, o vinho novo e a prata que usaram para Baal; por isso o Senhor cercará o seu caminho com espinhos, construirá um muro para que não ache suas veredas e retirará Suas dádivas nas colheitas, fazendo cessar suas festas de luas novas e sábados; contudo, Deus planeja a redenção compassiva: \'Eis que eu a atrairei, e a levarei para o deserto, e lhe falarei ao coração\'; transformará o trágico vale de Acor em porta de esperança, e ela responderá como nos dias da sua juventude quando saiu do Egito; não mais o chamará de \'Meu Baal\' (senhor tirânico), mas de \'Meu Marido\' (Ishi); Deus fará aliança de paz com a natureza desfazendo a espada e o arco; proclama o sublime poema dos esponsais: \'Desposar-te-ei comigo para sempre; desposar-te-ei comigo em justiça, em juízo, em amor leal e em misericórdia; desposar-te-ei comigo em fidelidade, e conhecerás o Senhor\'; semeando a terra e dizendo a Lo-Ami: \'Tu és o meu povo\', e ele responderá: \'Tu és o meu Deus\'.',
    exposition: 'O capítulo 2 articula a teologia nupcial veterotestamentária em seu ápice lírico e dialético. A privação pedagógica no deserto atua como desintoxicação cultural do sincretismo cananeu, onde o vale de Acor (símbolo histórico de maldição e pecado de Acã) é transmutado em portal de esperança, culminando na fórmula quíntupla dos esponsais eternos fundamentados na fidelidade e na justiça ontológica de Javé.',
    life_application: 'Não confunda os frutos da generosidade divina com méritos pessoais ou concessões de fontes ilusórias deste mundo. Valorize os momentos de recolhimento e reflexão, permitindo que a disciplina restaure a clareza de suas prioridades e aprofunde sua lealdade à verdade e ao amor sincero.'
  },
  {
    book: 'Oseias',
    chapter: 3,
    section_order: 1,
    section_title: 'O Resgate de Gomer com Prata e Cevada: O Amor Incondicional e a Espera Solitária no Exílio',
    verse_range: '1-5',
    biblical_text: 'O Senhor dirige-se novamente a Oseias ordenando: \'Vai outra vez, ama uma mulher amada de seu amigo e adúltera, como o amor do Senhor para com os filhos de Israel, embora eles olhem para outros deuses e amem os bolos de passas de uva\'; o profeta cumpre a dolorosa ordem e compra a sua esposa de volta por quinze peças de prata e um ômer e meio de cevada; diz-lhe com carinho e firmeza: \'Por muitos dias tu permanecerás comigo; não te prostituirás nem pertencerás a outro homem; e eu também me comportarei da mesma maneira para contigo\'; decodifica o significado profético da disciplina conjugal: por muitos dias os filhos de Israel permanecerão sem rei e sem príncipe, sem sacrifício e sem coluna sagrada, sem estola sacerdotal e sem ídolos domésticos; mas depois disso os israelitas voltarão, buscarão o Senhor seu Deus e Davi, seu rei, e aproximar-se-ão com tremor do Senhor e da Sua bondade no final dos dias.',
    exposition: 'Oseias 3 condensa em cinco versículos uma das mais tocantes parábolas reais da graça redentora. O pagamento pecuniário pelo resgate da própria consorte decaída ilustra o alto custo do perdão divino; a abstinência mútua durante a espera simboliza o tempo de purificação do exílio, desprovido tanto dos suportes da soberania política quanto das adulterações idolátricas, preparando o coração nacional para o retorno messiânico escatológico.',
    life_application: 'Aprenda a perdoar e a acolher com generosidade e paciência aqueles que falharam, demonstrando um amor maduro e perseverante que não desiste de resgatar vidas. Compreenda o valor dos períodos de espera e silêncio como fases necessárias para o amadurecimento e a restauração de relações saudáveis.'
  },
  {
    book: 'Oseias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Litígio Judicial contra a Terra e a Falência dos Guias: A Destruição por Falta de Conhecimento e o Vinho que Tira o Juízo',
    verse_range: '1-19',
    biblical_text: 'O profeta convoca os filhos de Israel a ouvirem a palavra do Senhor, pois Ele mantém uma controvérsia jurídica formal contra os habitantes da terra; não há verdade, não há amor leal (hesed) nem conhecimento de Deus na terra; pelo contrário, proliferam o perjúrio, a mentira, o assassinato, o roubo e o adultério de maneira desenfreada, sucedendo sangue a sangue; por isso a terra pranteia e todos os seus habitantes desfalecem juntamente com os animais do campo, as aves dos céus e até os peixes do mar; ninguém acuse nem repreenda o povo antes de confrontar a liderança: \'O meu povo está sendo destruído porque lhe falta o conhecimento; porque tu, sacerdote, rejeitaste o conhecimento, também eu te rejeitarei para que não sejas sacerdote diante de mim; esqueceste a lei do teu Deus, também eu me esquecerei de teus filhos\'; quanto mais os sacerdotes se multiplicaram, tanto mais pecaram contra Deus, alimentando-se do pecado do povo e cobrando ofertas culposas; por isso será: qual o povo, tal o sacerdote; a prostituição, o vinho e o mosto tiram o entendimento do povo, que consulta pedaços de madeira e recebe oráculos de bordões sob carvalhos e terebintos; adverte Judá para que não imite a obstinação de Israel nem suba a Bete-Áven, pois Efraim está apegado a ídolos e o vento o levará preso em suas asas com vergonha de seus sacrifícios.',
    exposition: 'O capítulo 4 inaugura a seção forense oracular mediante o formato do riv bíblico (processo judicial divino contra a violação da aliança). O colapso ético e ecológico é diretamente atribuído à traição epistemológica da classe sacerdotal, que instrumentalizou o culto para enriquecimento pessoal e extinguiu o \'conhecimento de Deus\' (da\'at Elohim — comunhão relacional ética ativa), nivelando a liderança ao comportamento vulgar do povo.',
    life_application: 'Dedique-se a buscar o conhecimento genuíno da verdade e a discernir valores sólidos em vez de aceitar crenças superficiais ou alienações passageiras. Assuma a responsabilidade de liderar pelo exemplo de integridade, sabendo que a falta de discernimento ético destrói famílias, instituições e projetos de vida.'
  },
  {
    book: 'Oseias',
    chapter: 5,
    section_order: 1,
    section_title: 'O Laço em Mispá e as Feridas Incuráveis de Efraim: A Ilusão das Alianças com a Assíria e a Ausência do Senhor',
    verse_range: '1-15',
    biblical_text: 'Sentença convocando sacerdotes, a casa de Israel e a casa do rei a ouvirem, pois o juízo pertence a eles: tornaram-se um laço enganoso em Mispá e uma rede estendida sobre o monte Tabor; os rebeldes afundaram-se em corrupção extrema; Deus conhece Efraim e Israel não se acha oculto aos Seus olhos: o espírito de prostituição está no meio deles e não conhecem o Senhor; a soberba de Israel testemunha contra si mesmo em sua face; irão com seus rebanhos e manadas em busca de sacrifícios para consultar a Deus, mas não O encontrarão, pois Ele retirou-se do meio deles por terem agido com deslealdade gerando filhos ilegítimos; tocam-se a trombeta em Gibeá e a buzina em Ramá advertindo contra o avanço inimigo atrás de Benjamim; os príncipes de Judá tornaram-se semelhantes aos que removem marcos divisórios de terra, sobre os quais Deus derramará o Seu furor como água; o Senhor declara que será como traça para Efraim e como podridão para a casa de Judá; vendo a sua enfermidade e a sua chaga purulenta, Efraim correu em busca de auxílio à Assíria e enviou mensageiros ao rei Jarebe; contudo, o monarca estrangeiro não pode sarar a enfermidade nem curar a ferida; Deus será como leão feroz que despedaça e vai embora levando a presa sem que ninguém a livre, concluindo com palavra pedagógica: \'Irei e voltarei para o meu lugar, até que se reconheçam culpados e busquem a minha face; na sua angústia me buscarão com fervor\'.',
    exposition: 'Oseias 5 desmascara a futilidade da política externa idólatra do Reino do Norte. A metáfora biológica da doença interna (a traça e a podridão) que corrói as defesas morais expõe o absurdo de recorrer ao próprio império predatório assírio (o \'rei beligerante\') para estancar as feridas causadas pela infidelidade espiritual; a retirada aparente da presença divina tem objetivo terapêutico: provocar a angústia salutar do arrependimento verdadeiro.',
    life_application: 'Não procure resolver crises de consciência ou problemas de conduta com paliativos superficiais, acordos escusos ou apoios externos que apenas mascaram os sintomas. Enfrente as causas reais com humildade e honestidade diante de Deus, buscando a cura verdadeira na reconciliação sincera.'
  },
  {
    book: 'Oseias',
    chapter: 6,
    section_order: 1,
    section_title: 'A Piedade Efêmera como a Névoa da Manhã e o Primado da Misericórdia: O Apelo à Cura e a Infidelidade de Adão',
    verse_range: '1-11',
    biblical_text: 'O povo entoa um apelo arrependido mas presunçoso: \'Vinde, e tornemos ao Senhor; porque ele nos despedaçou, e nos sarará; feriu-nos, e atará a nossa ferida; depois de dois dias nos ressuscitará, e ao terceiro dia nos levantará, e viveremos diante dele; conheçamos e prossigamos em conhecer ao Senhor: a sua saída é certa como a alvorada; e ele descerá sobre nós como a chuva, como a chuva serôdia que rega a terra\'; o Senhor responde com dolorosa lucidez pastoral: \'Que te farei, ó Efraim? Que te farei, ó Judá? Porque o vosso amor leal é como a névoa da manhã e como o orvalho da madrugada que cedo se dissipa\'; por isso o Senhor os lavrou por meio dos profetas e os feriu pelas palavras da Sua boca; proclama o grande pilar da ética bíblica: \'Pois misericórdia quero, e não sacrifício; e o conhecimento de Deus, mais do que holocaustos\'; acusa-os de terem transgredido o pacto como Adão, quebrando a fidelidade na terra prometida; Gileade é cidade de malfeitores manchada de sangue; bandos de sacerdotes armam emboscadas no caminho de Siquém assassinando e praticando infâmias deliberadas; coisas horrendas são vistas na casa de Israel, onde Efraim se contamina com impurezas e para Judá uma colheita de juízo está preparada.',
    exposition: 'Oseias 6 contrasta a presunção litúrgica ritualística com as exigências da piedade substancial. A resposta divina desmonta o otimismo superficial que trata o perdão divino como lei física previsível e automática (como a chuva da primavera); a clássica sentença \'misericórdia quero, e não sacrifício\' (hesed velo-zevach) estabelece para sempre na tradição bíblica a primazia absoluta da compaixão e da justiça relacional sobre o formalismo litúrgico exterior.',
    life_application: 'Não confunda rituais, palavras bonitas ou aparências exteriores com verdadeira devoção e retidão de vida. Pratique a compaixão, a solidariedade e o amor sincero em suas atitudes diárias com o próximo, lembrando que a autenticidade ética vale infinitamente mais do que solenidades vazias.'
  },
  {
    book: 'Oseias',
    chapter: 7,
    section_order: 1,
    section_title: 'O Forno Aquecido dos Conspiradores e o Bolo que Não Foi Virado: A Embriaguez Política e a Pomba Ingênua',
    verse_range: '1-16',
    biblical_text: 'Quando o Senhor se dispõe a curar Israel, desnudam-se as iniquidades de Efraim e a malícia de Samaria: praticam a falsidade, o ladrão entra nas casas e assaltantes roubam pelas ruas sem considerarem no coração que Deus se lembra de todas as suas maldades; alegram o rei com sua impiedade e os príncipes com suas mentiras; o texto traça a célebre metáfora do forno: todos são adúlteros como forno aceso pelo padeiro que cessa de atiçar o fogo enquanto a massa leveda; no dia da festa do rei, os nobres adoecem com o ardor do vinho e o monarca dá a mão a escarnecedores; seus corações ardem como forno em suas conspirações secretas: a noite toda dorme a sua ira, mas pela manhã arde como chama de fogo abrasador devorando seus próprios juízes e fazendo cair todos os seus reis sem que ninguém clame a Deus; Efraim mistura-se com os povos gentios: \'Efraim tornou-se um bolo que não foi virado\'; estrangeiros devoram suas forças sem que ele perceba e suas cãs espalham-se sem que note a decadência; a arrogância de Israel testemunha contra si e ainda assim não retornam ao Senhor; assemelham-se a uma pomba ingênua, simplória e sem discernimento que clama ao Egito e corre para a Assíria; Deus estenderá Sua rede sobre eles como aves dos céus; lamenta que, embora os tenha redimido, falaram mentiras contra Ele e rebelam-se deitados em suas camas como um arco enganoso cujas flechas erram o alvo.',
    exposition: 'O capítulo 7 desenvolve uma das mais ricas galerias de metáforas sociopolíticas da profecia bíblica. O \'forno aceso\' denuncia o ciclo fratricida de regicídios que marcou o ocaso do Reino do Norte; o \'bolo que não foi virado\' (queimado de um lado e cru do outro) ilustra a assimetria espiritual e o desequilíbrio cultural decorrente do mimetismo pagão; e a \'pomba sem discernimento\' retrata o desespero diplomático vacilante que sela a desintegração nacional.',
    life_application: 'Busque equilíbrio, bom senso e maturidade em suas ações, evitando atitudes extremadas ou oscilações impulsivas provocadas por influências externas. Mantenha os olhos abertos para discernir sinais de decadência ética em suas práticas diárias, buscando sustentação na integridade e na sabedoria verdadeira.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 1 a 7 de Oseias...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Oseias' OR book = 'Oséias' OR LOWER(book) = 'oseias' OR LOWER(book) = 'oséias') AND chapter = ?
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
      console.log(`✓ Inserido Oseias ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(oseias1_7Data);
  console.log(`Concluído com sucesso! ${oseias1_7Data.length} seções inseridas.`);
}

seed();
