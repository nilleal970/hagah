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
    chapter: 8,
    section_order: 1,
    section_title: 'Os Sinais de Autoridade e a Pacificação da Tempestade: A Fé do Centurião e o Domínio sobre a Natureza',
    verse_range: '1-34',
    biblical_text: 'Narrativa dos atos de compaixão e poder após a descida do monte; purificação imediata de um homem leproso mediante o toque compassivo e o envio ao sacerdote segundo a norma legal; acolhimento do pedido de um oficial romano gentio em Cafarnaum que confia na palavra de autoridade à distância para a cura do seu servo paralisado, sendo a sua convicção elogiada como superior à observada em Israel; restabelecimento da sogra de Pedro e alívio de numerosos enfermos ao entardecer em cumprimento das Escrituras; exigências radicais de desprendimento colocadas a escribas e seguidores sobre o custo do discipulado; travessia marítima sob tempestade violenta onde o sono sereno de Jesus contrasta com o desespero dos discípulos, culminando na ordem imperativa que aquieta ventos e ondas; desembarque na região dos gadarenos com a libertação de dois homens subjugados por forças opressoras, com o subsequente pedido da população local para que Ele se retirasse dos seus termos.',
    exposition: 'Mateus 8 agrupa milagres que demonstram a autoridade do Messias sobre a exclusão sanitária, as barreiras étnicas, a enfermidade física, as forças naturais e as opressões espirituais. O acolhimento exemplar da confiança do centurião gentio antecipa a expansão universal do Reino, enquanto o domínio absoluto sobre a tempestade reafirma prerrogativas divinas criadoras operando na história humana.',
    life_application: 'Cultive uma confiança genuína que descansa na palavra da verdade em vez de depender apenas de evidências visíveis. Encare as tempestades e incertezas da vida mantendo a serenidade e a convicção no amparo protetor que traz paz ao coração.'
  },
  {
    book: 'Mateus',
    chapter: 9,
    section_order: 1,
    section_title: 'A Cura do Paralítico e o Chamamento do Publicano: A Misericórdia acima do Rigor e a Restauração Integral',
    verse_range: '1-38',
    biblical_text: 'Retorno a Cafarnaum com o perdão e restabelecimento imediato de um homem paralisado, atestando a prerrogativa moral de remir culpas perante as críticas dos escribas; convocação direta de Mateus no seu posto fiscal e a consequente refeição com cobradores de impostos e marginalizados, defendendo que os doentes é que necessitam de médico e que o Criador prioriza a misericórdia em vez de ritos exteriores; elucidação sobre a prática do jejum através das metáforas do noivo, do remendo novo em tecido velho e do vinho novo em odres novos; restauração à vida da filha de um líder comunitário e cura simultânea de uma mulher que sofria de hemorragia crónica através do toque na orla do manto; concessão de visão a dois homens cegos e libertação de um indivíduo mudo perante o espanto do povo e a incompreensão dos opositores; percurso atento por vilas e cidades ensinando, proclamando e restabelecendo vidas, com profunda compaixão pelas multidões desamparadas como ovelhas sem pastor, convocando à súplica por novos trabalhadores para a colheita.',
    exposition: 'O capítulo 9 sublinha a dimensão reconciliadora do ministério messiânico ao quebrar convenções de segregação social e religiosa. A metáfora médica explicita o propósito da missão salvífica focada nos fragilizados, enquanto a imagem dos odres novos declara a incapacidade das antigas estruturas formalistas acolherem o dinamismo libertador e renovador da graça.',
    life_application: 'Pratique o acolhimento sincero e sem preconceitos perante as pessoas necessitadas de recomeço e dignidade. Não permita que rotinas formais engessem a sua capacidade de exercer bondade ativa e solidariedade no meio comunitário.'
  },
  {
    book: 'Mateus',
    chapter: 10,
    section_order: 1,
    section_title: 'A Comissão dos Doze e o Discurso Missionário: O Custo do Testemunho e a Proteção Paternal',
    verse_range: '1-42',
    biblical_text: 'Convocação solene e investidura dos doze colaboradores com autoridade para curar e aliviar sofrimentos; orientações práticas para a missão prioritária junto das comunidades dispersas, instruindo a partilha generosa das boas-novas sem acumulação gananciosa de provisões; exortação à prudência prudente das serpentes unida à simplicidade desarmada das pombas perante tribunais e hostilidades civis; garantia do amparo comunicativo pelo Espírito do Pai nos momentos de interpelação pública; consciência das tensões relacionais provocadas pela coerência moral da fé; convite à ausência de medo, pois o valor de cada indivíduo supera largamente o dos pequenos pássaros, estando todos os cabelos contados pelo Pai celestial; primazia da fidelidade aos princípios acima de aprovações mundanas e a promessa de recompensa duradoura a quem oferecer até um simples copo de água fresca a um pequenino.',
    exposition: 'Mateus 10 articula o manual formativo do envio apostólico e as exigências do discipulado no espaço público. O equilíbrio entre lucidez crítica e pureza moral prepara os mensageiros para o confronto com sistemas hostis, fundamentando a perseverança na certeza do desvelo providencial e intransferível de Deus por cada um dos Seus representantes.',
    life_application: 'Mantenha a coerência dos seus princípios éticos mesmo quando enfrentar pressões de grupo ou incompreensões no ambiente social e profissional. Atue com prudência, honestidade e gentileza, lembrando que pequenos gestos de apoio têm valor imensurável.'
  },
  {
    book: 'Mateus',
    chapter: 11,
    section_order: 1,
    section_title: 'O Testemunho sobre João Batista e o Convite ao Descanso: A Sabedoria Justificada e o Jugo Suave',
    verse_range: '1-30',
    biblical_text: 'Continuidade do ensino itinerante após o envio dos discípulos; mensagem enviada por João Batista a partir da prisão indagando sobre a identidade messiânica, respondida com o relatório dos factos visíveis de recuperação dos cegos, coxos, leprosos e anúncio de esperança aos pobres; elogio público da integridade de João, contrastado com canas agitadas pelo vento ou nobres em trajes luxuosos; advertência sobre a insatisfação imatura daquela geração, comparada a crianças que recusam tanto a dança festiva como o pranto de luto; pronunciamento de juízo sereno sobre cidades beneficiadas por grandes sinais que não responderam com renovação ética; oração jubilosa de louvor ao Pai por revelar realidades profundas aos corações simples enquanto permanecem ocultas aos pretensos sábios auto-suficientes; e o clássico apelo consolador aos que vergam sob cansaço e cargas pesadas, oferecendo alívio, mansidão e repouso interior através de um compromisso suave e libertador.',
    exposition: 'O capítulo 11 desmistifica expectativas nacionalistas e triunfalistas acerca da ação messiânica, reafirmando que o Reino se manifesta na regeneração concreta dos fragilizados. A reprovação das cidades complacentes desfaz a ilusão do privilégio geográfico desprovido de responsabilidade moral, culminando no oferecimento do descanso existencial fundamentado na comunhão humilde e mansa com o Redentor.',
    life_application: 'Procure descanso para as suas angústias interiores aproximando-se da sabedoria que brota da humildade e da modéstia de espírito. Abandone fardos desnecessários de vaidade ou perfeccionismo excessivo, vivendo com serenidade e foco no essencial.'
  },
  {
    book: 'Mateus',
    chapter: 12,
    section_order: 1,
    section_title: 'O Senhor do Sábado e o Veredito da Casa Dividida: A Cura Necessária e o Sinal do Profeta Jonas',
    verse_range: '1-50',
    biblical_text: 'Confronto dialético nos campos de cereal acerca do colher espigas para saciar a fome no dia de descanso, redefinindo o propósito da instituição sabática a favor da vida e do ser humano; restabelecimento da mão paralisada de um homem na sinagoga, reafirmando a legitimidade incontestável de fazer o bem em qualquer dia; conspiração dos opositores e retirada discreta curando a todos sem alarde nem contenda, cumprindo o perfil profético da cana trilhada que não se quebra e do pavio fumegante que não se apaga; libertação de um indivíduo cego e mudo seguida da acusação preconceituosa de pacto com forças das trevas, refutada logicamente pela impossibilidade de um reino subsistir dividido contra si próprio; seriedade solene de palavras proferidas que brotam da abundância do coração; recusa a fornecer sinais espetaculares à curiosidade incrédula, apontando unicamente para o sinal de Jonas como prefiguração da morte e ressurreição; e a redefinição da verdadeira família como aquela unida pela prática dos princípios e da vontade do Pai celestial.',
    exposition: 'Mateus 12 estabelece o primado da vida e da misericórdia sobre a rigidez de tradições ritualistas esterilizantes. A identidade do Servo humilde que protege os vulneráveis contrapõe-se à dureza dos críticos de bancada, estabelecendo que a integridade moral da linguagem revela o estado interior da consciência e definindo os laços espirituais como prioritários na comunidade da fé.',
    life_application: 'Avalie com atenção a qualidade das palavras e intenções que expressa no dia a dia, zelando para que edifiquem e promovam a paz. Coloque sempre a compaixão e o auxílio prático às pessoas acima de formalidades inflexíveis que ignoram o sofrimento alheio.'
  },
  {
    book: 'Mateus',
    chapter: 13,
    section_order: 1,
    section_title: 'As Parábolas dos Mistérios do Reino: Da Sementeira no Campo à Escolha do Tesouro Precioso',
    verse_range: '1-58',
    biblical_text: 'Ensinamento ministrado junto ao mar a partir de uma embarcação perante vasta congregação; apresentação da parábola do semeador cujas sementes encontram diferentes tipos de solo (à beira do caminho, terreno rochoso, entre espinhos e em solo fértil), tipificando a receptividade da mente humana à verdade com colheitas variadas; explicação aos discípulos sobre o método pedagógico parabólico que desafia a reflexão genuína; parábola do joio semeado pelo adversário no meio do trigo, aconselhando a aguardar a colheita para não arrancar o bom cultivo; parábolas da semente de mostarda diminuta que se transforma em grande abrigo e do fermento que leveda a massa inteira; elucidação confidencial da parábola do joio detalhando o discernimento ético final; breves quadros do homem que vende tudo com alegria ao descobrir um tesouro escondido no campo e do mercador que adquire a pérola de valor supremo; parábola da rede que congrega elementos de toda espécie antes da seleção atenta; comparação do instrutor sábio ao chefe de família que extrai do seu acervo tesouros antigos e novos; e visita à localidade natal de Nazaré onde a incredulidade familiar e regional impõe barreiras ao agir extraordinário.',
    exposition: 'O capítulo 13 compõe o grande núcleo alegórico e sapiencial de Mateus sobre o desenvolvimento e os valores do Reino de Deus. O contraste entre começos pequenos e desfechos grandiosos dissipa o desânimo perante a oposição inicial; a paciência perante o convívio provisório com o erro adia o juízo definitivo para o encerramento da história, enquanto as figuras da pérola e do tesouro afirmam o valor insuperável da consagração aos propósitos eternos.',
    life_application: 'Trabalhe continuamente o seu interior para ser um solo receptivo à verdade, à generosidade e ao autodesenvolvimento moral. Saiba reconhecer o que possui valor duradouro na existência, abrindo mão de vaidades e futilidades passageiras em prol de realizações perenes.'
  },
  {
    book: 'Mateus',
    chapter: 14,
    section_order: 1,
    section_title: 'O Martírio do Precursor e a Multiplicação no Deserto: O Pão Repartido e os Passos sobre as Águas',
    verse_range: '1-36',
    biblical_text: 'Angústia de consciência do tetrarca Herodes ao associar a fama crescente de Jesus ao reaparecimento de João Batista; narrativa retrospectiva da prisão e execução do precursor em virtude da sua repreensão corajosa à união ilegítima do governante com Herodias, consumada sob juramento leviano perante a corte; recolhimento dos despojos mortais pelos discípulos e aviso comunicado a Jesus; retirada solidária para um local deserto onde a comoção pastoral com a multidão culmina em curas de enfermos; o entardecer num sítio desprovido de comércio com o desafio aos discípulos para suprirem a fome do povo com apenas cinco pães e dois peixes; ação de graças, partilha e fartura suficiente para saciar milhares de famílias com sobras abundantes recolhidas em cestos; ordem para a travessia de barco enquanto permanece em oração na montanha até à madrugada; o barco açoitado pelas ondas contrárias no meio do lago e a aproximação serena de Jesus caminhando sobre a água; o sobressalto inicial tomado por visão fantasmagórica acalmado pela Sua voz identificadora; o pedido de Pedro para ir ao Seu encontro sobre as ondas, o seu avanço corajoso seguido de afundamento ao reparar na intensidade dos ventos, o socorro imediato pela mão estendida e a repreensão à fraqueza na fé; acalmia imediata ao subirem a bordo e a adoração unânime dos presentes; e a chegada a Genesaré com intensa procura por restauração física mediante o toque na orla das Suas vestes.',
    exposition: 'Mateus 14 reúne episódios de elevada densidade profética e existencial. A barbárie da corte régia que assassina o homem íntegro contrasta vivamente com o banquete no deserto onde o pão é multiplicado graciosamente para os necessitados; a caminhada sobre as águas agitadas e o resgate da fragilidade de Pedro personificam a soberania divina sobre as perturbações do mundo, convidando a comunidade a fixar o olhar na confiança em vez de se deixar submergir pelas ameaças do ambiente.',
    life_application: 'Não desvie o seu foco nem se deixe abater quando as adversidades e os ventos contrários parecerem insuportáveis na sua caminhada. Mantenha a coragem moral e a disposição de estender a mão aos necessitados, confiando que o amparo necessário chega no momento exato das suas maiores carências.'
  }
];

function seed() {
  console.log(`Iniciando o seed de exposições de Mateus 8-14...`);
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
