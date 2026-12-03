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

const ezequiel13_18Data: ExpositionSeed[] = [
  {
    book: 'Ezequiel',
    chapter: 13,
    section_order: 1,
    section_title: 'A Parede Rebocada com Cal Frágil e as Caçadoras de Almas: O Desmascaramento das Falsas Profecias',
    verse_range: '1-23',
    biblical_text: 'Palavra contra os profetas insensatos de Israel que profetizam do seu próprio coração seguindo o seu próprio espírito sem nada terem visto; comparados a raposas em ruínas desoladas, que não subiram às brechas nem repararam a muralha para o dia da batalha do Senhor; proclamam visões vãs de paz onde não há paz; acusam-nos de edificar uma parede delgada e cobri-la com argamassa frágil e cal solúvel; o Senhor enviará chuva de inundação, saraiva cortante e vento tempestuoso que derrubarão o muro caiado até os seus alicerces, consumindo seus artífices perante a cidade desenganada; condena com severidade as mulheres que profetizam costurando fitas e faixas mágicas nos punhos e véus de encantamento sobre as cabeças de qualquer estatura para caçar vidas e prender almas, profanando o nome sagrado por punhados de cevada e pedaços de pão, matando quem não devia morrer e mantendo com vida quem não merecia viver mediante mentiras ao povo; Deus promete rasgar as faixas e livrar o Seu povo do poder das adivinhadoras.',
    exposition: 'Ezequiel 13 desmonta tanto o oportunismo político dos profetas corporativos quanto as práticas de feitiçaria e amuleto operadas no âmbito doméstico. A metáfora da parede caiada com argamassa inconsistente desmascara a futilidade das construções ideológicas que ocultam rachaduras morais com discursos cosméticos, condenadas a ruir perante o rigor dos testes da realidade histórica.',
    life_application: 'Não confie em soluções superficiais nem aceite ilusões confortáveis que tentam maquiar falhas éticas ou problemas graves sem tratá-los na raiz. Edifique suas relações, projetos e decisões sobre a solidez da verdade, recusando práticas manipuladoras ou superstições vazias.'
  },
  {
    book: 'Ezequiel',
    chapter: 14,
    section_order: 1,
    section_title: 'Os Ídolos no Coração e a Intercessão de Noé, Daniel e Jó: O Julgamento Inevitável e a Responsabilidade Pessoal',
    verse_range: '1-23',
    biblical_text: 'Alguns anciãos de Israel aproximam-se de Ezequiel e assentam-se diante dele; o Senhor revela ao profeta que aqueles homens ergueram ídolos no próprio coração e puseram o tropeço da sua iniquidade diante da sua face, questionando se deveria ser consultado por eles; o profeta deve anunciar que qualquer israelita ou forasteiro que cultivar ídolos interiores e procurar o profeta será respondido pelo próprio Senhor com dureza, tornando-o exemplo de advertência e cortando-o do meio do povo para apanhar os corações alienados; em seguida, a palavra divina trata da gravidade do pecado corporativo de uma terra que peca traiçoeiramente: ainda que Noé, Daniel e Jó estivessem nela como intercessores piedosos, pela sua própria justiça livrariam apenas a si mesmos, sem poder salvar filhos nem filhas; confirma a determinação irrevogável do juízo mediante os quatro castigos severos (a espada, a fome, as feras nocivas e a peste); contudo, preservará um remanescente de sobreviventes levados ao exílio, cujos procedimentos confirmarão aos olhos dos cativos que a destruição de Jerusalém não ocorreu sem motivo justo.',
    exposition: 'O capítulo 14 articula o diagnóstico da idolatria como patologia afetiva interior (\'ídolos levantados no coração\'), inibindo a consulta piedosa hipócrita. A evocação dos três maiores paradigmas clássicos da justiça intercessória do mundo antigo (Noé, Daniel e Jó) estabelece a intransferibilidade absoluta do mérito moral, demonstrando que a salvação diante do juízo histórico exige engajamento ético pessoal irrevogável.',
    life_application: 'Purifique suas intenções e motivações mais profundas, removendo apegos e ambições ocultas que obscurecem a sensibilidade moral. Compreenda que a integridade e a fé de outras pessoas não substituem a sua responsabilidade pessoal de agir com retidão e sinceridade perante Deus.'
  },
  {
    book: 'Ezequiel',
    chapter: 15,
    section_order: 1,
    section_title: 'A Videira Inútil e os Extremos Chamuscados: A Fragilidade do Sarmento e o Destino do Fogo',
    verse_range: '1-8',
    biblical_text: 'A palavra do Senhor vem a Ezequiel em forma de parábola sapiencial sobre a videira: que mais é o sarmento da videira do que qualquer outro pedaço de madeira entre as árvores da floresta? Pode-se tirar dele madeira para confeccionar alguma obra útil? Pode-se fazer dele sequer uma cavilha ou estaca para pendurar qualquer vaso? Pelo contrário: é lançado ao fogo como combustível; o fogo consome as suas duas extremidades e o meio dele fica completamente chamuscado e crestado; se quando estava inteiro para nada servia de útil, quanto menos quando o fogo o devorou e ficou queimado servirá para qualquer trabalho digno; o Senhor Deus proclama que assim como a videira entre as árvores do bosque foi entregue como lenha ao fogo consumidor, assim entregou os habitantes de Jerusalém; o Senhor voltará a Sua face contra eles: sairão de um fogo, mas outro fogo os devorará, tornando a terra em assolação por terem agido com deslealdade contínua.',
    exposition: 'Ezequiel 15 desconstrói a consagrada metáfora da videira nobre de Israel (Isaías 5; Salmo 80). O profeta sublinha que a madeira de videira não possui qualquer valor silvícola ou utilitário artesanal: ela existe exclusivamente para produzir frutos; desprovida de frutos de justiça e já crestada pelas invasões anteriores, resta-lhe apenas a vocação residual de combustível no fogo do juízo histórico.',
    life_application: 'Reconheça que o verdadeiro propósito da sua existência manifesta-se nos frutos éticos, na bondade e na utilidade prática que você produz para o próximo. Evite a esterilidade moral e a presunção, dedicando sua vida a ações que gerem benefícios reais e edificação.'
  },
  {
    book: 'Ezequiel',
    chapter: 16,
    section_order: 1,
    section_title: 'A Órfã Abandonada no Campo e a Infidelidade de Sião: O Amor Paternal, a Prostituição e a Aliança Eterna',
    verse_range: '1-63',
    biblical_text: 'Ordem para fazer Jerusalém conhecer suas abominações históricas; sua origem remonta à terra de Canaã, de pai amorreu e mãe heteia; no dia em que nasceu, seu cordão umbilical não foi cortado, não foi lavada com água, nem esfregada com sal nem envolta em faixas; ninguém teve compaixão dela, sendo lançada desprezada a céu aberto no campo ensanguentado; o Senhor passou junto a ela, viu-a revolvendo-se no seu próprio sangue e ordenou: \'Vive!\'; fê-la crescer e florescer até atingir o tempo dos amores; o Senhor estendeu sobre ela a orla do Seu manto, cobriu sua nudez, firmou juramento pactual e tornou-a Sua; lavou-a com água, ungiu-a com óleo fino, vestiu-a com tecidos bordados, linho fino e seda nobre, ornando-a com braceletes, colares, joia na testa e coroa real na cabeça, de modo que sua formosura tornou-se perfeita; contudo, ela confiou na sua própria formosura e prostituiu-se com todos os transeuntes, transformando os adornos recebidos em altares de ídolos e sacrificando os próprios filhos a deuses estranhos; prostituiu-se com egípcios, assírios e caldeus, superando todas as meretrizes pois pagava os seus amantes em vez de receber salário; superou em corrupção suas irmãs Samaria e Sodoma; Deus convocará seus antigos amantes contra ela para despojá-la de seus ornatos e destruí-la; contudo, o capítulo conclui de maneira deslumbrante: o Senhor recordará a Sua aliança pactuada na sua juventude e estabelecerá com ela uma aliança eterna, perdoando-lhe todas as suas iniquidades para que guarde silêncio reverente e não mais se glorie.',
    exposition: 'Ezequiel 16 constitui a mais extensa e dramática alegoria profética do Antigo Testamento. A descrição crua da infância desprotegida e da adoção régia ressalta que a eleição de Israel procedeu de pura graça imerecida; a condenação implacável da infidelidade apóstata é coroada pelo triunfo transcendental do perdão divino, que reabilita a noiva culpada através de um pacto perpétuo e incondicional que desmantela todo orgulho humano.',
    life_application: 'Lembre-se sempre das origens humildes e do cuidado misericordioso que Deus concedeu à sua história, evitando a armadilha do orgulho ou da autossuficiência. Responda à generosidade divina com fidelidade sincera e gratidão humilde, valorizando o perdão que restaura o seu futuro.'
  },
  {
    book: 'Ezequiel',
    chapter: 17,
    section_order: 1,
    section_title: 'A Parábola das Duas Águias e a Quebra do Juramento: O Ramo do Cedro e a Plantação no Monte Alto',
    verse_range: '1-24',
    biblical_text: 'Enigma profético proposto à casa de Israel: uma grande águia com enormes asas, longas penas e plumagem variegada chega ao Líbano e corta a ponta do cedro mais alto; leva o broto mais alto à terra do comércio e deposita-o numa cidade de mercadores; em seguida, toma uma semente da terra e planta-a em solo fértil junto a muitas águas, brotando e tornando-se videira rasteira e frondosa cujos ramos se curvam em direção à águia; entretanto, surge outra grande águia de asas robustas e abundante plumagem; imediatamente, a videira curva as suas raízes e estende os seus ramos ávidos para esta segunda águia para ser por ela regada; o Senhor questiona: \'Prosperará ela? Acaso a primeira águia não lhe arrancará as raízes e cortará o seu fruto para secar?\'; decodifica a parábola política: a primeira águia é Nabucodonosor que levou o rei Joaquim para a Babilônia e estabeleceu Zedequias mediante juramento sagrado; mas Zedequias rebelou-se traiçoeiramente enviando emissários ao Egito (a segunda águia) em busca de cavalos e soldados; o Senhor jura por Sua própria vida que o rei infiel morrerá no meio da Babilônia por ter violado e desprezado o juramento feito perante Deus; ao final, o próprio Deus intervém: tomará um broto tenro da ponta do cedro mais alto e o plantará sobre um monte alto e sublime de Israel, onde se tornará cedro imponente, abrigando sob suas ramagens todas as aves e fazendo todas as árvores reconhecerem que o Senhor abate a árvore alta e exalta a árvore humilde.',
    exposition: 'Ezequiel 17 analisa a política externa da monarquia tardia de Judá sob o prisma da teologia do juramento pactual. O pacto de vassalagem firmado perante Deus com Nabucodonosor possuía validade religiosa sagrada; sua violação oportunista pela aliança ilusória com o Faraó é qualificada como sacrilégio moral, contrapondo os arranjos geopolíticos frágeis à ação messiânica de Deus, que transplantará o renovo davídico definitivo sobre o monte excelso de Sião.',
    life_application: 'Honre rigorosamente suas promessas, contratos e palavras empenhadas, mesmo quando circunstâncias mudarem ou surgirem tentações de vantagens desonestas. Confie que a verdadeira estabilidade de sua vida é edificada pela integridade de caráter e pela fidelidade aos compromissos assumidos.'
  },
  {
    book: 'Ezequiel',
    chapter: 18,
    section_order: 1,
    section_title: 'O Fim dos Provérbios Fatais e o Tratado da Justiça Individual: A Alma que Pecar Morrerá e o Convite à Vida',
    verse_range: '1-32',
    biblical_text: 'A palavra do Senhor ordena abolir para sempre o ditado popular em Israel que afirmava: \'Os pais comeram uvas verdes, e os dentes dos filhos se embotaram\'; Deus jura pela Sua vida que não mais se usará este provérbio, proclamando a carta magna da ética bíblica: \'Eis que todas as almas são minhas; tanto a alma do pai como a alma do filho é minha; a alma que pecar, essa morrerá\'; apresenta o estudo de três gerações: o homem justo que pratica o direito, não come nos altos idólatras, não desonra o próximo, não oprime o necessitado, devolve o penhor do devedor, reparte o pão com o faminto, cobre o despido e afasta a mão da injustiça certamente viverá; se este homem gerar um filho violento, ladrão e idólatra que pratica essas abominações, o filho morrerá por seus próprios crimes e seu sangue recairá sobre ele; mas se este filho perverso gerar um neto que, vendo todas as faltas do pai, teme e recusa imitá-las, praticando o direito e a justiça, este não morrerá pela iniquidade paterna, mas viverá; o Senhor assegura que se o ímpio se desviar dos seus pecados e guardar os estatutos retos, viverá e suas transgressões passadas não serão lembradas; e se o justo se desviar da retidão praticando a maldade, morrerá na sua prevaricação; proclama com compaixão sublime: \'Acaso tenho eu algum prazer na morte do perverso? diz o Senhor Deus; não desejo antes que se converta dos seus caminhos e viva?\'; encerra conclamando: \'Lançai de vós todas as vossas transgressões... e criai em vós um coração novo e um espírito novo; pois por que haveis de morrer, ó casa de Israel? Pois não tenho prazer na morte de ninguém; convertei-vos, pois, e vivei\'.',
    exposition: 'Ezequiel 18 é a clássica promulgação da teologia da responsabilidade moral individual na história da religião bíblica. Ao extinguir a desculpa fatalista da herança genética ou culpabilidade determinista ancestral, o profeta emancipa o indivíduo perante a história moral; a vocação divina é revelada em sua faceta mais compassiva: Deus não se compraz na punição judicial do perverso, mas oferece a cada ser humano a oportunidade soberana da conversão regeneradora e da vida plena.',
    life_application: 'Não se esconda atrás de justificativas familiares, desculpas de criação ou culpas herdadas do passado para contemporizar com atitudes erradas. Assuma a responsabilidade pessoal sobre suas próprias decisões no presente, acolhendo o convite de renovação moral que Deus concede para transformar sua história com retidão e esperança.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 13 a 18 de Ezequiel...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Ezequiel' OR book = 'Ezequiel') AND chapter = ?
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
      console.log(`✓ Inserido Ezequiel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(ezequiel13_18Data);
  console.log(`Concluído com sucesso! ${ezequiel13_18Data.length} seções inseridas.`);
}

seed();
