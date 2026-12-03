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

const mateusData: ExpositionSeed[] = [
  {
    book: 'Mateus',
    chapter: 15,
    section_order: 1,
    section_title: 'A Pureza Interior e a Fé da Mulher Cananeia: O Coração como Fonte das Ações e a Segunda Multiplicação',
    verse_range: '1-39',
    biblical_text: 'Debate contundente com escribas e fariseus de Jerusalém que questionavam a quebra de rituais tradicionais de ablução antes das refeições, repreendidos pela hipocrisia de anular mandamentos paternais sagrados em nome de votos casuísticos; esclarecimento público e aos discípulos estabelecendo que a contaminação moral procede do interior do coração humano onde se originam maus pensamentos e condutas danosas, e não de alimentos exteriores; retiro geográfico para as regiões gentílicas de Tiro e Sidom onde uma mulher cananeia suplica cura para sua filha em agonia, demonstrando humildade e fé persistente perante a aparente recusa inicial, sendo grandemente elogiada e atendida; retorno às imediações do mar da Galileia curando multidões de enfermos, culminando na compaixão pastoral perante a fome do povo após três dias de permanência, realizando a segunda multiplicação a partir de sete pães e poucos peixes, abastecendo quatro mil homens além de mulheres e crianças com sobras abundantes.',
    exposition: 'Mateus 15 desconstrói a pureza ritual superficial em prol da retidão ética ontológica. A desmistificação dos tabus alimentares transfere a responsabilidade moral para as intenções recônditas da mente; a fé perseverante da cananeia quebra barreiras preconceituosas de gênero e etnia, enquanto a multiplicação dos pães em território misto antecipa o banquete da providência estendido a todos os povos sob a graça do Criador.',
    life_application: 'Examine a integridade das suas intenções e motivações íntimas em vez de se preocupar apenas com aparências ou rituais formais. Cultive uma perseverança humilde perante os desafios da vida, tratando todas as pessoas com acolhimento, compaixão e sem discriminações.'
  },
  {
    book: 'Mateus',
    chapter: 16,
    section_order: 1,
    section_title: 'A Confissão de Cesareia e o Fermento dos Hipócritas: A Revelação Messiânica e a Cruz do Discipulado',
    verse_range: '1-28',
    biblical_text: 'Tentativa de provocação por parte de fariseus e saduceus solicitando sinais espetaculares nos céus, advertidos sobre sua miopia para discernir os sinais dos tempos da mesma forma que interpretam o clima atmosférico; advertência aos discípulos sobre o perigo do fermento doutrinário da hipocrisia dos líderes religiosos; viagem à região de Cesareia de Filipe e a interpelação de Jesus sobre a opinião pública acerca do Filho do Homem, sucedida pela pergunta direta aos apóstolos; confissão categórica de Simão Pedro declarando-O como o Cristo, o Filho do Deus vivo; declaração da bem-aventurança de Pedro pela revelação concedida pelo Pai celeste e a solene promessa sobre a edificação inabalável da comunidade da fé contra a qual as forças da morte não prevalecerão, investindo-o das chaves espirituais; primeiro anúncio explícito do sofrimento, morte e ressurreição em Jerusalém, com a repreensão a Pedro que tentava dissuadi-l\'O da missão com pensamentos puramente humanos; e a proclamação das condições do discipulado autêntico exigindo a renúncia do egoísmo, a tomada diária da cruz e a consciência do valor inestimável da alma humana perante todo o cosmos.',
    exposition: 'O capítulo 16 marca o divisor de águas teológico da narrativa mateana. A revelação da filiação divina transcende a especulação humana e funda a identidade da ecclesia sobre a rocha da confissão cristológica; a imediata conexão entre a dignidade messiânica e a necessidade da cruz desmantela visões triunfalistas de poder, ensinando que a verdadeira preservação da vida passa pela entrega sacrificial e pelo desprendimento ético.',
    life_application: 'Não viva em busca de popularidade ou do aplauso mundano em detrimento da sua integridade e valores mais profundos. Tenha coragem para assumir compromissos nobres que exijam desprendimento e sacrifício, sabendo que as maiores conquistas da existência são de ordem moral e espiritual.'
  },
  {
    book: 'Mateus',
    chapter: 17,
    section_order: 1,
    section_title: 'A Transfiguração no Monte e a Força da Fé Singela: A Glória Revelada e o Pagamento do Tributo',
    verse_range: '1-27',
    biblical_text: 'Subida a uma alta montanha com Pedro, Tiago e João, onde Jesus transfigura-Se com o rosto resplandecente como o sol e as vestes brilhantes como a luz, dialogando com Moisés e Elias; sugestão impulsiva de Pedro para edificar abrigos memoriais interrompida por uma nuvem luminosa e a voz solene do Pai proclamando o Seu Filho amado a quem todos devem ouvir; encorajamento aos discípulos prostrados de temor para que se levantem sem receio; descida do monte com ordem de sigilo até à ressurreição e esclarecimento sobre o ministério restaurador cumprido em João Batista; cura de um jovem com crises graves de convulsões trazido por seu pai angustiado após a frustração dos discípulos em auxiliá-lo, advertindo sobre a necessidade de superar a incredulidade e destacando a potência transformadora de uma fé autêntica do tamanho de um grão de mostarda; segundo anúncio da traição e morte vindoura gerando tristeza nos apóstolos; e chegada a Cafarnaum onde, para evitar tropeço desnecessário na cobrança do tributo do templo, orienta Pedro a pescar um peixe em cuja boca encontra uma moeda exata para a quitação fiscal de ambos.',
    exposition: 'Mateus 17 une a teofania excelsa da majestade messiânica à práxis do socorro imediato na planície do sofrimento cotidiano. A presença e submissão da Lei (Moisés) e dos Profetas (Elias) confirmam Jesus como o centro definitivo da revelação divina; o episódio da moeda do tributo articula a liberdade interior da filiação celeste com a prudência cívica responsável, evitando escândalos infrutíferos com os poderes locais.',
    life_application: 'Transforme momentos de clareza, inspiração ou reflexão elevada em força prática para ajudar pessoas que sofrem nas realidades comuns do dia a dia. Atue com prudência e cidadania responsável nos seus compromissos comunitários, evitando atritos desnecessários sem abrir mão da sua consciência ética.'
  },
  {
    book: 'Mateus',
    chapter: 18,
    section_order: 1,
    section_title: 'A Grandeza na Humildade e a Liturgia do Perdão: O Cuidado com os Frágeis e o Credor Incompassivo',
    verse_range: '1-35',
    biblical_text: 'Discurso comunitário inaugurado pela pergunta sobre quem seria o maior no Reino, respondida com o posicionamento de uma criança no centro como padrão essencial de despretensão e humildade; advertência severa contra quem faz tropeçar os pequeninos e vulneráveis, recomendando despojamento radical de condutas nocivas; parábola do pastor que deixa noventa e nove ovelhas no monte para resgatar a única desgarrada, atestando que o Pai recusa a perda de qualquer frágil; protocolo pedagógico para a reconciliação fraternal em três etapas (diálogo discreto a sós, testemunho de mediadores prudentes e acolhimento comunitário), investindo a assembleia do poder de atar e desatar mediante oração concertada em Seu nome; resposta à indagação de Pedro sobre o limite da tolerância prescrevendo o perdão ilimitado até setenta vezes sete; e a parábola do devedor incompassivo, que perdoado de uma dívida astronômica impagável por seu soberano, recusa estender misericórdia a um companheiro por quantia irrisória, sendo entregue à justiça pelo endurecimento de seu coração.',
    exposition: 'O capítulo 18 formula a carta magna das relações fraternas e da mediação restaurativa na comunidade do Reino. A primazia da simplicidade infantil desaloja disputas hierárquicas de poder; a pedagogia do perdão incondicional ancora-se na consciência da dívida infinita outrora perdoada pela graça divina, estabelecendo a misericórdia mútua como condição ontológica e irrevogável para a permanência na comunhão do Pai.',
    life_application: 'Seja humilde nas suas relações e ágil em buscar a reconciliação discreta e pacífica diante de ofensas ou desentendimentos. Lembre-se do quanto você já foi tolerado e acolhido em suas próprias falhas, exercendo a generosidade de perdoar sem guardar rancores amargos.'
  },
  {
    book: 'Mateus',
    chapter: 19,
    section_order: 1,
    section_title: 'A Dignidade do Matrimônio e o Desafio do Desapego: As Crianças Acolhidas e a Ilusão das Riquezas',
    verse_range: '1-30',
    biblical_text: 'Transição para o território da Judeia além do Jordão ensinando e curando; debate capcioso com fariseus sobre a permissividade do divórcio sob qualquer pretexto, rechaçado pelo resgate do desígnio criacional de Gênesis onde homem e mulher formam uma só carne indivisível, afirmando que concessões históricas decorreram da dureza dos corações humanos; reflexão sobre a vocação do celibato como dom voluntário para o serviço do Reino; repreensão aos discípulos que barravam a aproximação de crianças, impondo as mãos sobre elas com bênçãos e declarando que a tais pertence o Reino dos Céus; encontro com um jovem influente e abastado que indaga sobre como obter a vida eterna, desafiado a transcender o mero cumprimento formal dos mandamentos mediante a doação dos seus bens aos pobres para acumular tesouros celestiais, retirando-se tomado de profunda tristeza por suas muitas posses; advertência sobre a extrema dificuldade de quem confia em riquezas entrar no Reino, contrastada com a certeza de que o impossível aos homens é perfeitamente operável por Deus; e promessa consoladora a Pedro de restauração abundante e participação gloriosa em tronos de renovação para quem deixar bens ou vínculos terrenos por amor ao Nome sagrado.',
    exposition: 'Mateus 19 aborda a estabilidade das alianças humanas e a reorientação da escala de valores materiais. Ao blindar o matrimônio contra o descarte utilitarista e acolher os pequeninos excluídos, Jesus eleva os laços de fidelidade e fragilidade; o diálogo com o jovem aristocrata diagnostica que a verdadeira barreira para a plenitude da vida reside na idolatria do patrimônio, ensinando que a segurança existencial só é alcançada quando o apego cede lugar à generosidade radical.',
    life_application: 'Zele com respeito e fidelidade pelas alianças e laços assumidos no casamento e na vida pessoal, valorizando a estabilidade mútua. Não permita que o apego ao dinheiro, a bens materiais ou ao prestígio social o impeça de viver com generosidade ativa e de estender as mãos aos mais vulneráveis.'
  },
  {
    book: 'Mateus',
    chapter: 20,
    section_order: 1,
    section_title: 'Os Trabalhadores da Vinha e a Grandeza no Servir: A Soberania da Graça e a Visão dos Cegos de Jericó',
    verse_range: '1-34',
    biblical_text: 'Parábola dos lavradores contratados por um proprietário em múltiplos horários do dia (ao amanhecer, à terceira, sexta, nona e décima primeira hora) para laborar em sua vinha; pagamento idêntico de um denário concedido a todos ao final da jornada iniciando pelos últimos, provocando murmuração invejosa dos primeiros contratados e a firme refutação do senhor em defesa da justiça contratual e da sua soberania benigna em agir com bondade graciosa, afirmando que os últimos serão primeiros e os primeiros últimos; terceiro anúncio pormenorizado do caminho para Jerusalém com a prisão, condenação, escárnio e crucificação pelas autoridades e gentios, sucedida pela ressurreição ao terceiro dia; intervenção ambiciosa da mãe dos filhos de Zebedeu pedindo lugares de honra régia para seus filhos, respondida com o questionamento sobre a capacidade de beber o cálice do sofrimento e a indignação dos demais companheiros; lição definitiva sobre a liderança genuína que recusa o modelo opressor dos potentados das nações, consagrando que o maior deve ser quem serve e o primeiro o escravo de todos, espelhado no Filho do Homem que veio para servir e doar a Sua vida em resgate de muitos; e cura compassiva de dois cegos à saída de Jericó que clamavam por socorro ao Filho de Davi, recuperando a visão e seguindo-O pela estrada.',
    exposition: 'O capítulo 20 desmantela qualquer mentalidade meritocrática de barganha com a generosidade de Deus através da parábola da vinha. A igualdade da remuneração revela que a recompensa da aliança decorre da gratuidade do amor paternal e não de cálculos humanos de antiguidade; a inversão da lógica do poder imperial em serviço sacrificial culmina na cura em Jericó, abrindo os olhos da comunidade para discernir o caminho do Servo humilde em direção à crucificação.',
    life_application: 'Alegre-se sinceramente com a prosperidade, o reconhecimento e as oportunidades concedidas às outras pessoas, abandonando a inveja e o espírito de comparação. Exerça qualquer posição de responsabilidade com humildade e espírito de serviço, buscando apoiar os seus semelhantes em vez de impor domínio egoísta.'
  },
  {
    book: 'Mateus',
    chapter: 21,
    section_order: 1,
    section_title: 'A Entrada Solene em Jerusalém e a Purificação do Templo: A Autoridade Questionada e os Lavradores Infiéis',
    verse_range: '1-46',
    biblical_text: 'Aproximação de Jerusalém por Betfagé e o envio de discípulos para recolherem uma jumenta e seu jumentinho segundo a profecia de Zacarias; entrada solene do Rei humilde aclamado por multidões que forram o caminho com mantos e ramos cantando Hosanas ao Filho de Davi, estremecendo a capital; ingresso direto no templo expulsando mercadores e cambistas de moedas, derrubando mesas e restaurando a Casa como morada de oração e acolhimento para curar cegos e coxos, acolhendo os louvores infantis perante a fúria dos sacerdotes; retiro noturno para Betânia e maldição da figueira desprovida de frutos na manhã seguinte, aproveitada para instruir sobre o vigor e a firmeza da oração convicta; confronto na área sagrada com chefes sacerdotais e anciãos sobre a origem da Sua autoridade, neutralizado com a indagação embaraçosa sobre a autenticidade do batismo de João; parábola dos dois filhos onde o que inicialmente recusa mas depois se arrepende e faz a vontade paterna supera o que promete e não cumpre; e a contundente parábola dos lavradores da vinha que espancam mensageiros sucessivos e assassinam o próprio filho herdeiro, sentenciando a transferência da herança pactual a povos que manifestem frutos verdadeiros, gerando fúria nos dirigentes que se percebem desmascarados mas temem a reação popular.',
    exposition: 'Mateus 21 marca a irrupção do conflito definitivo no epicentro teopolítico de Israel. A encenação profética da montaria pacífica desconstrói o triunfalismo guerreiro nacionalista, enquanto a intervenção purificadora no templo condena o mercantilismo que desvirtuou o propósito universal do santuário; as parábolas dos filhos e da vinha sentenciam a esterilidade de lideranças corporativistas que usurpam os bens da aliança, consagrando a pedra rejeitada pelos arquitetos humanos como o fundamento perpétuo da justiça divina.',
    life_application: 'Não se contente com discursos formais de obediência ou compromissos aparentes que não se traduzem em ações práticas e benéficas. Cuide da honestidade em seus ambientes de atuação e viva com a convicção de que o verdadeiro valor de uma vida se comprova pelos frutos de retidão, respeito e serviço honesto.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Mateus 15-21...`);
  console.log(`Banco de dados: ${dbPath}`);

  // Normalização e verificação de diacríticos para DELETE prévio
  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (
      LOWER(book) = 'mateus' OR 
      book = 'Mateus'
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

  runTransaction(mateusData);
  console.log(`Concluído com sucesso! ${mateusData.length} seções inseridas.`);
}

seed();
