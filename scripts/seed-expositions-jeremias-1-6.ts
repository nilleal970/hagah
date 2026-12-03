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

const jeremias1_6Data: ExpositionSeed[] = [
  {
    book: 'Jeremias',
    chapter: 1,
    section_order: 1,
    section_title: 'A Vocação Pré-Natal e o Toque nos Lábios: A Vara de Amendoeira e a Panela Fervente do Norte',
    verse_range: '1-19',
    biblical_text: 'Palavras de Jeremias, filho de Hilquias, sacerdote de Anatote; o Senhor revela tê-lo conhecido e consagrado antes de sua formação no ventre materno, constituindo-o profeta para as nações; perante a hesitação do jovem alegando ser apenas uma criança sem eloquência, Deus ordena não temer e toca sua boca colocando nela as Suas palavras, comissionando-o para arrancar, derrubar, destruir, arruinar, edificar e plantar; apresenta duas visões inaugurais: o ramo de uma amendoeira indicando a vigilância atenta de Deus para cumprir Sua palavra, e uma panela fervente cuja borda inclina-se do norte prenunciando a invasão calamitosa contra Jerusalém; o Senhor promete torná-lo cidade fortificada, coluna de ferro e muro de bronze diante de governantes e sacerdotes.',
    exposition: 'Jeremias 1 estabelece o fundamento soberano e pré-natal da vocação profética. A capacitação divina desconsidera a inexperiência humana para investir o mensageiro de autoridade desconstrutiva e reconstrutiva simultânea, alicerçada na vigilância inquebrável de Deus para executar Seus propósitos históricos em meio a oposições institucionais severas.',
    life_application: 'Não subestime seu chamado nem se paralise diante de sentimentos de incapacidade ou inexperiência. Confie que Deus capacita aqueles a quem convoca, concedendo coragem, firmeza e amparo para perseverar na defesa da verdade.'
  },
  {
    book: 'Jeremias',
    chapter: 2,
    section_order: 1,
    section_title: 'A Memória do Primeiro Amor e as Cisternas Rachadas: O Abandono da Fonte Viva e a Inutilidade das Alianças',
    verse_range: '1-37',
    biblical_text: 'O Senhor evoca com afeto a fidelidade da juventude de Israel e o amor dos tempos de desposório quando o povo O seguia por terras não semeadas; questiona qual injustiça os antepassados encontraram nEle para se afastarem e buscarem a nulidade; convoca os céus a se espantarem com o duplo erro praticado pela comunidade: abandonaram o Senhor, manancial de águas vivas, e cavaram para si cisternas rachadas que não retêm água; denuncia a dependência fútil de beber das águas do Nilo ou do Eufrates mediante pactos mundanos; expõe a insensibilidade de um povo que corre após ídolos sob cada árvore frondosa como animal inquieto, mas clama por socorro divino apenas quando a aflição aperta; declara que a própria maldade do povo servirá de corretivo.',
    exposition: 'O capítulo 2 introduz o litígio pactual denunciando a apostasia como irracionalidade ontológica. A troca da fonte inesgotável de água pura por reservatórios artificiais perfurados ilustra a falência de buscar segurança existencial e geopolítica fora da aliança viva com o Criador, culminando no desmascaramento das falsas fidelidades idólatras.',
    life_application: 'Avalie onde você tem buscado refúgio, saciedade e descanso para as suas inquietações mais profundas. Não substitua a comunhão com Deus por soluções imediatistas, recursos passageiros ou ilusões que não sustentam a alma nas horas difíceis.'
  },
  {
    book: 'Jeremias',
    chapter: 3,
    section_order: 1,
    section_title: 'A Infiel Israel, a Traiçoeira Judá e o Convite ao Retorno: O Fim da Arca e os Pastores Segundo o Coração de Deus',
    verse_range: '1-25',
    biblical_text: 'Argumentação jurídica e conjugal sobre a impossibilidade legal de reatar laços com uma esposa repudiada que se uniu a outros, contrastando com o convite gracioso de Deus para Judá retornar mesmo após múltiplos desvios; compara o reino do norte (Israel), que cometeu infidelidade pública e recebeu carta de divórcio no cativeiro, com o reino do sul (Judá), que não aprendeu com o exemplo e praticou traição ainda mais pérfida com fingimento; conclama os filhos rebeldes a voltarem porque o Senhor é o seu esposo; promete pastores segundo o Seu coração que os apascentarão com conhecimento e discernimento; profetiza a descontinuidade da arca da aliança, que não mais será lembrada nem reconstruída, pois a própria Jerusalém será chamada o trono do Senhor; a comunidade responde com sincera confissão de que somente no Senhor reside a salvação.',
    exposition: 'Jeremias 3 reelabora a metáfora matrimonial profética expondo a gravidade da hipocrisia de Judá, cujo pecado foi agravado pela dissimulação. A superação simbólica da arca da aliança prenuncia a interiorização da nova ordem pactual, onde o arrependimento honesto restaura a comunhão sob a tutela de pastores verdadeiramente alinhados à mente divina.',
    life_application: 'Busque a autenticidade e a transparência em suas atitudes, abandonando qualquer aparência superficial de virtude ou religiosidade. Acolha com humildade a oportunidade do perdão e da restauração que Deus continuamente oferece a quem se arrepende com integridade.'
  },
  {
    book: 'Jeremias',
    chapter: 4,
    section_order: 1,
    section_title: 'O Clamor pela Circuncisão do Coração e o Vento Abrasador: O Caos Primordial e a Dor Materna de Sião',
    verse_range: '1-31',
    biblical_text: 'Conclamação urgente a Israel para voltar de todo o coração e lavrar o solo não semeado entre espinhos, circuncidando o próprio íntimo para evitar que a indignação divina arda sem remédio; ordem para tocar a trombeta em Judá e buscar abrigo em cidades muradas perante o avanço do leão que sai do bosque e do destruidor de nações; um vento abrasador sopra do deserto não para joeirar, mas para juízo; o profeta geme de dor profunda nas entranhas ao ouvir o som estrondoso da trombeta e o estrago das tendas; contempla uma visão cósmica desoladora onde a terra torna-se sem forma e vazia, os céus perdem a luz, os montes tremem, as aves fogem e o pomar fértil transforma-se em deserto perante a presença do Senhor; a filha de Sião desfalecente estende as mãos como mulher em dores de parto lamentando-se perante os assassinos.',
    exposition: 'O capítulo 4 articula a exigência de uma transformação ética interior (a circuncisão do coração) e emprega a terminologia da criação invertida (tohu va-bohu) para retratar o impacto demolidor do juízo. A comoção visceral de Jeremias revela a dor emocional do intercessor que absorve a tragédia comunitária e recusa o distanciamento frio diante do desastre iminente.',
    life_application: 'Cultive uma sensibilidade moral atenta, evitando que o coração se endureça por meio de hábitos egoístas ou complacência com o erro. Mantenha empatia com as dores ao seu redor, agindo com diligência para prevenir crises e proteger as pessoas queridas.'
  },
  {
    book: 'Jeremias',
    chapter: 5,
    section_order: 1,
    section_title: 'A Busca Infrutífera pelo Homem Justo e a Aliança dos Corruptos: O Freio das Areias do Mar e a Fraude dos Balanços',
    verse_range: '1-31',
    biblical_text: 'Ordem para percorrer as ruas de Jerusalém, investigar as praças e procurar se há um único homem que pratique a justiça e busque a verdade para que a cidade seja perdoada; o profeta constata que os humildes erram por desconhecerem o caminho da lei, mas ao procurar os nobres e líderes constata que estes quebraram deliberadamente o jugo e romperam todas as amarras éticas; denuncia a insensibilidade perante o Deus soberano que colocou a areia como limite perpétuo que as ondas do mar não conseguem ultrapassar; o povo revela coração rebelde que não teme Àquele que envia chuvas a seu tempo; homens ímpios põem armadilhas para caçar pessoas e enchem suas casas de bens mediante enganos, engordando e ultrapassando os limites da maldade sem defender o direito dos órfãos nem a causa dos pobres; denuncia o espanto moral da nação: \'Os profetas profetizam falsamente, os sacerdotes dominam sob sua orientação, e o meu povo gosta disso\'.',
    exposition: 'Jeremias 5 ecoa a dramática busca forense de Sodoma e Gomorra, diagnosticando a falência moral absoluta de todas as camadas sociais de Jerusalém. A ruptura com as fronteiras éticas contrasta com a obediência das forças naturais às leis do Criador, culminando no terrível diagnóstico da cumplicidade entre lideranças fraudulentas e uma população conformada com a mentira confortável.',
    life_application: 'Não se conforme com práticas desonestas ou acordos vantajosos que prejudiquem o direito do próximo, ainda que sejam socialmente aceitos. Seja a pessoa íntegra e justa que faz a diferença positiva onde estiver, sustentando a verdade mesmo sob pressão.'
  },
  {
    book: 'Jeremias',
    chapter: 6,
    section_order: 1,
    section_title: 'O Cerco a Sião, a Recusa das Veredas Antigas e o Curativo Superficial: A Prata de Refugo e o Crisol Profético',
    verse_range: '1-30',
    biblical_text: 'Convocação aos filhos de Benjamim para fugirem do meio de Jerusalém, tocarem a trombeta em Tecoa e erguerem sinal em Bete-Haquerém, pois uma grande calamidade aproxima-se do norte; pastores inimigos armam suas tendas ao redor da formosa e delicada Sião e preparam a batalha; o profeta lamenta a surdez generalizada de um povo perante o qual a palavra do Senhor tornou-se motivo de escárnio; do menor ao maior todos se entregam à avareza, e do sacerdote ao profeta todos praticam o engano; curam a ferida do povo superficialmente proclamando: \'Paz, paz\', quando não há paz alguma; recusam-se a envergonhar-se de suas abominações; o Senhor aconselha: \'Parai nos caminhos e olhai; perguntai pelas veredas antigas, onde está o bom caminho, e andai por ele; e achareis descanso para a vossa alma\', mas eles respondem com rebeldia: \'Não andaremos\'; o texto conclui com Jeremias atuando como ensaiador e refinador, atestando que a escória não se separa do metal, sendo o povo chamado prata rejeitada pelo Senhor.',
    exposition: 'O capítulo 6 encerra a primeira grande seção dos discursos de Jeremias desmascarando o otimismo teológico corporativo que ignorava as exigências da aliança. O diagnóstico profético condena as terapias pastorais cosméticas que proclamavam paz sem arrependimento estrutural, apelando para o resgate das \'veredas antigas\' de justiça e comprovando a rejeição do mineral que não se purificou no crisol da prova.',
    life_application: 'Não busque alívios paliativos ou ilusões passageiras para resolver questões essenciais da vida e do caráter. Retorne aos princípios sólidos e permanentes da integridade e da retidão, encontrando neles o verdadeiro descanso e a estabilidade para a sua caminhada.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 1 a 6 de Jeremias...');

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

  runTransaction(jeremias1_6Data);
  console.log(`Concluído com sucesso! ${jeremias1_6Data.length} seções inseridas.`);
}

seed();
