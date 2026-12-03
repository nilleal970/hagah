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

const jonasData: ExpositionSeed[] = [
  {
    book: 'Jonas',
    chapter: 1,
    section_order: 1,
    section_title: 'A Fuga para Társis e a Tempestade no Mar: O Sono no Porão e o Grande Peixe Providencial',
    verse_range: '1-17',
    biblical_text: 'Palavra do Senhor dirigida a Jonas, filho de Amitai, ordenando-lhe levantar-se e ir à grande cidade de Nínive para clamar contra ela, pois a sua malícia subiu perante Deus; contudo, Jonas levanta-se para fugir da presença do Senhor em direção a Társis; desce a Jope, encontra um navio que partia para Társis, paga a passagem e embarca para navegar com eles; o Senhor lança um grande vento sobre o mar, levantando tempestade tão violenta que a embarcação parecia prestes a despedaçar-se; os marinheiros atemorizam-se, clama cada um ao seu deus e lançam a carga ao mar para aliviar o peso; Jonas, entretanto, descera ao porão do navio, deitara-se e dormia em sono profundo; o capitão aproxima-se e o desperta indignado: \'Que fazes dormindo? Levanta-te, clama ao teu Deus; talvez se lembre de nós para que não pereçamos\'; os marinheiros deitam sortes para identificar por culpa de quem o mal os alcançara, e a sorte cai sobre Jonas; interrogado sobre sua ocupação, origem e povo, declara: \'Sou hebreu e temo ao Senhor, o Deus dos céus, que fez o mar e a terra seca\'; os homens enchem-se de pavor ao saberem que ele fugia da presença de Deus e perguntam o que fazer para o mar se acalmar; Jonas responde: \'Tomai-me e lançai-me ao mar, e o mar se aquietará, pois sei que por minha causa vos sobreveio esta tempestade\'; os homens tentam remar com vigor para alcançar a terra seca sem conseguir, pois o mar enfurecia-se ainda mais; clamam ao Senhor suplicando que não pereçam por causa da vida daquele homem nem lhes impute sangue inocente, e lançam Jonas às ondas revoltas; imediatamente a fúria do mar aquieta-se, e os marinheiros temem ao Senhor grandemente, oferecem sacrifício e fazem votos solenes; o Senhor designa um grande peixe para engolir Jonas, permanecendo o profeta no seu ventre três dias e três noites.',
    exposition: 'Jonas 1 inaugura a sátira profética desmascarando a ilusão de escapar da soberania universal do Criador. O contraste moral entre a nobreza e a piedade espontânea dos marinheiros pagãos e a fuga negligente e sonolenta do profeta expõe o perigo do nacionalismo espiritual; a tempestade e o grande peixe atuam não como instrumentos de vingança, mas como graça providencial que redireciona a vocação rebelde perante o Senhor do mar e da terra.',
    life_application: 'Não tente fugir de suas responsabilidades éticas, deveres de integridade ou chamados legítimos na vida. Reconheça que atitudes de isolamento e omissão afetam negativamente as pessoas ao seu redor, e busque acolher as correções providenciais para retomar o caminho do dever e da fidelidade.'
  },
  {
    book: 'Jonas',
    chapter: 2,
    section_order: 1,
    section_title: 'A Oração nas Profundezas do Seol e a Confissão de Salvação: As Algas na Cabeça e o Vômito em Terra Seca',
    verse_range: '1-10',
    biblical_text: 'Do ventre do peixe, Jonas ora ao Senhor seu Deus descrevendo sua angústia: clamou a Deus e foi atendido, das entranhas do Seol suplicou e o Senhor ouviu a sua voz; o Senhor o arremessara no abismo, no coração dos mares, com as correntes o envolvendo e todas as ondas e vagas passando por cima dele; pensou ter sido expulso de diante dos olhos divinos, mas declarou que tornaria a olhar para o Seu santo templo; as águas o cercaram até a alma, o abismo o rodeou e as algas marinhas enrolaram-se na sua cabeça; desceu até os fundamentos dos montes, e as trancas da terra fecharam-se sobre ele para sempre, contudo o Senhor tirou a sua vida da corrupção; quando a sua alma desfalecia dentro dele, lembrou-se do Senhor e a sua oração alcançou a santa habitação de Deus; formula uma profunda sentença teológica: \'Os que se apegam aos ídolos vãos abandonam a misericórdia que lhes é devida; mas eu te oferecerei sacrifício com a voz do agradecimento; o que votei pagarei; do Senhor vem a salvação\'; o Senhor ordena ao peixe, e este vomita a Jonas em terra seca.',
    exposition: 'O capítulo 2 estrutura um salmo litúrgico clássico de quebrantamento e libertação a partir do confinamento uterino do grande peixe. A descida imagética aos alicerces cósmicos do abismo (Sheol) expressa a morte ontológica do ego desobediente; a afirmação axiomática \'do Senhor vem a salvação\' (Yeshuatah l\'Yahweh) sela o reconhecimento de que a graça salvífica é iniciativa soberana e exclusiva de Deus, restaurando a dignidade profética daquele que aprendeu a dependência nas profundezas.',
    life_application: 'Aprenda a clamar com humildade sincera mesmo nas situações mais difíceis e angustiantes de sua história. Abandone apegos ilusórios e vaidades vazias, exercendo uma atitude constante de gratidão e compromisso com o bem, seguro de que a restauração procede do favor de Deus.'
  },
  {
    book: 'Jonas',
    chapter: 3,
    section_order: 1,
    section_title: 'A Segunda Vocação e a Sentença em Nínive: O Arrependimento Geral e a Revogação do Castigo',
    verse_range: '1-10',
    biblical_text: 'A palavra do Senhor vem a Jonas pela segunda vez com a ordem imperativa: \'Levanta-te, vai à grande cidade de Nínive e proclama contra ela a mensagem que eu te digo\'; Jonas levanta-se e vai a Nínive conforme a palavra divina; o texto ressalta que Nínive era uma cidade grandíssima diante de Deus, de três dias de caminhada para percorrê-la; Jonas começa a percorrer a cidade no trajeto de um primeiro dia pregando a mensagem lacônica: \'Ainda quarenta dias, e Nínive será subvertida!\'; os moradores de Nínive creem em Deus, proclamam jejum e vestem-se de pano de saco desde o maior até o menor; a notícia chega ao rei de Nínive, que se levanta do trono, despe-se do seu manto imperial, cobre-se de pano de saco e senta-se sobre cinzas; o monarca publica decreto real por toda a cidade ordenando que homens e animais, bois e ovelhas não provem comida nem bebam água, mas sejam cobertos de pano de saco e clamem fortemente a Deus, convertendo-se cada um do seu mau caminho e da violência de suas mãos; expressa a esperança humilde: \'Quem sabe se Deus se voltará e se arrependerá, e se desviará do ardor da sua ira para que não pereçamos?\'; Deus vê as suas obras e como se converteram do seu mau caminho, arrepende-Se do mal que havia anunciado contra eles e não o executa.',
    exposition: 'Jonas 3 demonstra a eficácia da pregação profética autêntica e a finalidade pedagógica das advertências divinas. A sentença de quarenta dias opera não como fatalismo determinista, mas como intimação salutar ao arrependimento; a reação da metrópole assíria — desmontando a violência estrutural e cobrindo o império com pano de saco — ilustra que a soberania de Deus responde à conversão moral real, revelando que o juízo sempre visa salvar e não destruir.',
    life_application: 'Esteja sempre aberto a ouvir repreensões sensatas e a corrigir rumos quando confrontado com erros ou equívocos de conduta. Demonstre arrependimento genuíno através de mudanças práticas de comportamento e abandono de atitudes agressivas ou injustas, valorizando a oportunidade de um novo começo.'
  },
  {
    book: 'Jonas',
    chapter: 4,
    section_order: 1,
    section_title: 'O Escândalo da Graça e a Lição da Mamoneira: O Desgosto do Profeta e a Compaixão pelas Almas de Nínive',
    verse_range: '1-11',
    biblical_text: 'O perdão concedido a Nínive desgosta grandemente a Jonas, enchendo-o de profunda ira; o profeta ora ao Senhor revelando o motivo original da sua fuga a Társis: \'Ah, Senhor! Não foi isso o que eu disse estando ainda na minha terra? Por isso me apressei a fugir para Társis, pois sabia que tu és Deus compassivo, misericordioso, tardio em irar-se, grande em amor leal e que se arrepende do mal\'; pede que o Senhor lhe tire a vida, pois considera melhor morrer do que viver; o Senhor indaga com serenidade pastoral: \'É razoável essa tua ira?\'; Jonas sai da cidade, constrói uma cabana ao oriente e senta-se à sombra dela para esperar o que sucederia à cidade; o Senhor Deus providencia uma planta (mamoneira) que cresce sobre a cabeça de Jonas para lhe fazer sombra e livrá-lo do calor, alegrando o profeta em extremo; contudo, ao amanhecer do dia seguinte, Deus envia um verme que ataca a raiz da planta fazendo-a secar; ao nascer do sol, Deus envia um vento calmoso e abrasador do oriente, e o sol queima a cabeça de Jonas até ele desfalecer, desejando a morte e dizendo ser melhor morrer do que viver; Deus pergunta novamente: \'É razoável a tua ira por causa da planta?\', e Jonas responde obstinado: \'É razoável a minha ira até a morte!\'; o Senhor encerra com a majestosa e comovente lição de encerramento: \'Tiveste compaixão da planta pela qual não trabalhaste nem a fizeste crescer, que numa noite nasceu e numa noite pereceu; e não hei de eu ter compaixão da grande cidade de Nínive, em que há mais de cento e vinte mil pessoas que não sabem discernir entre a sua mão direita e a sua mão esquerda, e também muitos animais?\'.',
    exposition: 'Jonas 4 encerra a narrativa com uma das mais lúcidas e desconcertantes parábolas da literatura sapiencial e profética. Ao inverter a confissão de Êxodo 34:6 para utilizá-la como acusação contra Deus, Jonas expõe a mesquinharia do fanatismo religioso que prefere a destruição do inimigo à sua redenção; a lição da mamoneira seca e a pergunta final aberta imortalizam o amor incondicional do Criador por toda a vida senciente, desarmando o preconceito humano perante a amplitude ilimitada da misericórdia divina.',
    life_application: 'Não permita que preconceitos, ressentimentos ou sentimentos de exclusivismo façam você se amargurar com o sucesso, a reabilitação ou a reconciliação de outras pessoas. Cultive um coração generoso e empático, aprendendo a valorizar a compaixão e o bem-estar de todos os seres vivos.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Jonas 1-4...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'jonas' OR 
      book = 'Jonas'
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

  runTransaction(jonasData);
  console.log(`Concluído com sucesso! ${jonasData.length} seções inseridas.`);
}

seed();
