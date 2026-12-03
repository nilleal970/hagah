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

const jeremias13_18Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 13,
    section_order: 1,
    section_title: 'O Cinto de Linho no Eufrates e a Soberba Apodrecida: Os Odres Embriagados e a Pele do Leopardo',
    verse_range: '1-27',
    biblical_text: 'Ordem divina a Jeremias para comprar um cinto de linho e cingi-lo aos lombos sem colocá-lo na água; em seguida, recebe o mandado de viajar ao Eufrates e esconder o cinto na fenda de uma rocha; passados muitos dias, retorna ao local e desenterra o cinto, constatando que havia apodrecido e para nada mais prestava; o Senhor explica que assim apodrecerá a soberba de Judá e o grande orgulho de Jerusalém, povo que recusa ouvir Suas palavras e segue ídolos mudos; assim como o cinto se apega aos lombos do homem para honra e louvor, assim Deus apegara a Si a casa de Israel, mas eles não quiseram obedecer; adverte através da parábola dos odres que se encherão de vinho para embriaguez mútua; exorta o povo a dar glória a Deus antes que venham as trevas sobre as colinas, indagando com ironia: \'Pode o etíope mudar a sua pele ou o leopardo as suas manchas? Assim também vós não podeis fazer o bem, acostumados que estais ao mal\'.',
    exposition: 'Jeremias 13 emprega uma poderosa ação simbólica em duas etapas para ilustrar o propósito da eleição: o cinto de linho sacerdotal reflete a vocação de intimidade e louvor da comunidade da aliança, cuja obstinação idólatra a torna inútil e corrompida. O provérbio do leopardo e suas manchas denuncia o determinismo ético adquirido pelo vício moral arraigado, desmascarando a incapacidade de regeneração autônoma sem arrependimento profundo.',
    life_application: 'Não permita que hábitos prejudiciais ou atitudes soberbas apodreçam os propósitos nobres para os quais você foi chamado. Permaneça apegado à humildade e à retidão, buscando renovação interior contínua antes que o erro se torne uma segunda natureza.'
  },
  {
    book: 'Jeremias',
    chapter: 14,
    section_order: 1,
    section_title: 'O Clamor da Grande Seca e os Falsos Profetas de Paz: A Terra Rachada e a Intercessão Recusada',
    verse_range: '1-22',
    biblical_text: 'A palavra do Senhor a respeito da grande seca que atinge Judá: as portas choram, a terra está desolada e os nobres enviam servos em busca de água, que voltam com vasilhas vazias cobertos de vergonha; os lavradores cobrem a cabeça diante do solo fendido pela falta de chuva e até as corças abandonam suas crias no campo por falta de pasto; o profeta confessa as iniquidades da comunidade e suplica ao Senhor, Esperança de Israel e Salvador na hora da tribulação, para não agir como forasteiro que passa a noite na terra; o Senhor declara que o povo amou o desvio e não aceita seus jejuns nem holocaustos; Jeremias expõe que os profetas oficiais asseguram que não haverá espada nem fome, ao que Deus replica que tais profetas profetizam mentiras do próprio coração e perecerão pela mesma espada e fome que negaram; o profeta derrama lágrimas incessantes pela ferida mortal do povo, encerrando com comovente oração que apela para a aliança e reconhece que nenhum ídolo gentílico pode produzir chuva.',
    exposition: 'O capítulo 14 retrata a crise ecológica da seca como manifestação jurídica das advertências pactuais do Deuteronômio. O confronto entre a intercessão angustiada de Jeremias e as mensagens alienantes dos profetas que vendiam ilusões de tranquilidade expõe a responsabilidade pastoral de anunciar a verdade sem concessões, ainda que isso contrarie as expectativas populares.',
    life_application: 'Encare crises e momentos de escassez com autorreflexão honesta e oração sincera, em vez de buscar consolo em falsas garantias ou palavras de bajulação. Reconheça que a verdadeira provisão e o refrigério para os dias difíceis emanam unicamente da fidelidade de Deus.'
  },
  {
    book: 'Jeremias',
    chapter: 15,
    section_order: 1,
    section_title: 'A Sentença Irrevogável e o Crisol do Intercessor: O Livro Devorado e a Promessa de Libertação',
    verse_range: '1-21',
    biblical_text: 'O Senhor declara que ainda que Moisés e Samuel se postassem diante dEle com súplicas, o Seu coração não se inclinaria para aquele povo obstinado, destinando-os à peste, espada, fome e cativeiro por causa dos crimes do rei Manassés; Jeremias lamenta com profunda dor existencial o dia de seu nascimento, considerando-se homem de contenda para toda a terra sem jamais ter emprestado a usura nem tomado emprestado; o Senhor assegura que cuidará dele no tempo da adversidade; o profeta derrama sua segunda grande confissão: \'Achadas as tuas palavras, logo as comi; a tua palavra foi para mim o gozo e a alegria do meu coração, pois pelo teu nome sou chamado\'; queixa-se de viver solitário por causa do peso profético e indaga se Deus será para ele como ribeiro inconstante de águas ilusórias; o Senhor responde com firmeza restauradora: \'Se tu voltares, eu te restaurarei e estarás diante de mim; se separares o precioso do vil, serás como a minha boca; eles se voltarão para ti, mas tu não te voltarás para eles\', prometendo torná-lo muro fortificado de bronze imune aos opressores.',
    exposition: 'Jeremias 15 apresenta o ponto de maior tensão psicológica e vocacional do profeta. A evocação dos dois maiores intercessores de Israel (Moisés e Samuel) sublinha o esgotamento do tempo de tolerância histórica, enquanto a restauração pessoal de Jeremias (\'separar o precioso do vil\') revela a pedagogia de Deus que purifica o próprio mensageiro de qualquer amargura ou desespero antes de reafirmá-lo como porta-voz inexpugnável da aliança.',
    life_application: 'Alimente sua alma diariamente com os valores e ensinamentos da verdade, mesmo quando as circunstâncias ao redor forem desafiadoras. Filtre suas reações emocionais e separe o que é digno e construtivo do que é amargo e ressentido, mantendo-se firme sem ceder a pressões mundanas.'
  },
  {
    book: 'Jeremias',
    chapter: 16,
    section_order: 1,
    section_title: 'As Renúncias Proféticas e o Pescador de Homens: A Solidão Simbólica e o Retorno Maior que o Êxodo',
    verse_range: '1-21',
    biblical_text: 'A palavra do Senhor proíbe categoricamente Jeremias de tomar esposa, gerar filhos ou constituir família naquele lugar, pois os pais e filhos perecerão de enfermidades mortais sem luto nem sepultura; proíbe-o igualmente de entrar em casa de luto para chorar ou consolar, porque a paz, a benignidade e as misericórdias foram retiradas daquele povo; veda também sua entrada em casa de banquetes para comer e beber com alegria, anunciando o silenciamento das vozes de júbilo e das festas de núpcias; quando o povo indagar a razão de tanta calamidade, o profeta deverá proclamar que abandonaram a Deus para seguir ídolos e agiram pior que seus antepassados; anuncia a expulsão para terra estranha, mas insere uma promessa luminosa: virão dias em que não mais se dirá \'Vive o Senhor que tirou os filhos de Israel do Egito\', mas \'Vive o Senhor que resgatou os filhos de Israel da terra do norte e de todas as terras para onde os havia dispersado\'; o Senhor enviará pescadores e caçadores para recolhê-los das fendas das rochas, concluindo com as nações gentílicas vindo dos confins da terra para confessar que seus pais herdaram apenas mentiras e vaidades.',
    exposition: 'Jeremias 16 transforma a própria biografia do profeta em teatro vivo do julgamento: a abstinência conjugal, a ausência no luto e o afastamento das celebrações sociais dramatizam o isolamento e o fim das ordenanças normais da vida sob o colapso iminente. Essa noite histórica é rasgada pela antecipação de um resgate escatológico que superará em magnitude o próprio Êxodo mosaico.',
    life_application: 'Esteja disposto a fazer escolhas e renúncias corajosas quando seus princípios éticos e espirituais forem postos à prova. Lembre-se de que mesmo nos momentos de maior solidão ou desamparo, Deus tem planos de preservação e recomeço que superam as crises do presente.'
  },
  {
    book: 'Jeremias',
    chapter: 17,
    section_order: 1,
    section_title: 'O Ponteiro de Ferro no Coração e a Árvore junto às Águas: A Sonda Interior e a Consagração do Sábado',
    verse_range: '1-27',
    biblical_text: 'O pecado de Judá está gravado com ponteiro de ferro e com ponta de diamante na tábua do seu coração e nas pontas dos seus altares; pronuncia a antítese clássica da sabedoria: maldito o homem que confia no homem e faz da carne mortal o seu braço, tornando-se como o arbusto solitário no deserto que não vê quando vem o bem; em contraste luminoso, bendito o homem que confia no Senhor e cuja esperança é o Senhor: será como a árvore plantada junto às águas que estende as raízes para o ribeiro, não teme quando vem o calor, suas folhas permanecem verdes e no ano da seca não se perturba nem deixa de produzir fruto; declara que enganoso é o coração do homem mais do que todas as coisas e incorrigível, indagando quem o pode conhecer, ao que o Criador responde: \'Eu, o Senhor, sondo o coração e provo os pensamentos para dar a cada um segundo o seu procedimento\'; o profeta clama por cura e socorro à Rocha de Israel; encerra com solene exortação às portas da cidade sobre a santificação do dia de descanso como teste de fidelidade pactual e preservação dos palácios de Jerusalém.',
    exposition: 'O capítulo 17 reúne as mais refinadas sentenças sapienciais de Jeremias. A anatomia psicológica do coração enganoso desconstrói qualquer autojustificação antropológica, contrastando a aridez espiritual de quem apoia a existência em poderes humanos frágeis com a fertilidade perene do crente enraizado na torrente da graça, arrematado pela observância do sábado como sinal tangível de soberania e confiança no sustento divino.',
    life_application: 'Não coloque sua esperança última na força, aprovação ou promessas de seres humanos vulneráveis. Enraíze sua confiança na presença de Deus, cultivando honestidade interior diante do Criador e reservando tempo sagrado de descanso, gratidão e reflexão.'
  },
  {
    book: 'Jeremias',
    chapter: 18,
    section_order: 1,
    section_title: 'A Descida à Casa do Oleiro e o Vaso Refeito: A Soberania Condicional e a Trama contra o Profeta',
    verse_range: '1-23',
    biblical_text: 'A palavra do Senhor ordena a Jeremias descer à casa do oleiro para ouvir Sua mensagem; o profeta observa o artífice trabalhando sobre as duas rodas; o vaso de barro que ele moldava quebrou-se na sua mão, e o oleiro tornou a fazer dele outro vaso conforme pareceu bem aos seus olhos; o Senhor indaga: \'Não poderei eu fazer de vós como fez este oleiro, ó casa de Israel? Eis que, como o barro na mão do oleiro, assim sois vós na minha mão\'; esclarece a soberania dinâmica da aliança: se uma nação ameaçada se arrepender, Deus desiste do mal planejado, mas se uma nação abençoada fizer o que é mau, Ele revoga o bem prometido; a comunidade responde com cinismo fatalista decidindo seguir os próprios desígnios teimosos; os adversários conspiram abertamente contra Jeremias dizendo: \'Vinde, tramemos projetos contra Jeremias, pois não há de faltar a lei ao sacerdote, nem o conselho ao sábio, nem a palavra ao profeta; vinde, firamo-lo com a língua e não atendamos a nenhuma de suas palavras\'; Jeremias suplica ao Senhor que atente para a voz dos que pleiteiam contra ele, entregando o complô ao julgamento reto.',
    exposition: 'Jeremias 18 articula a célebre metáfora do oleiro ilustrando não um fatalismo mecânico e estático, mas a soberania responsiva de Deus que dialoga com as escolhas morais da história. A rejeição cínica da comunidade desemboca no complô da elite institucional religiosa (sacerdotes, sábios e profetas de corte) contra a voz incômoda de Jeremias, demonstrando a obstinação de um sistema que tenta calar o mensageiro para preservar seus privilégios.',
    life_application: 'Permita que Deus molde o seu caráter com paciência, mesmo quando falhas e desvios passados tiverem quebrado planos anteriores. Esteja pronto para se arrepender e recomeçar, mantendo-se fiel à verdade mesmo quando confrontado pela oposição daqueles que preferem a conveniência ao dever moral.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 13 a 18 de Jeremias...');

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

  runTransaction(jeremias13_18Data);
  console.log(`Concluído com sucesso! ${jeremias13_18Data.length} seções inseridas.`);
}

seed();
