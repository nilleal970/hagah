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

const daniel1_6Data: ExpositionSeed[] = [
  {
    book: 'Daniel',
    chapter: 1,
    section_order: 1,
    section_title: 'A Firmeza de Propósito e os Legumes em Babilônia: A Pureza Ética e a Excelência da Sabedoria',
    verse_range: '1-21',
    biblical_text: 'Narrativa histórica do início do exílio babilônico sob Nabucodonosor; jovens nobres de Judá, entre eles Daniel, Hananias, Misael e Azarias, são selecionados para formação de três anos na corte imperial para servir ao rei; Daniel propõe em seu íntimo não se contaminar com as iguarias e com o vinho da mesa real, solicitando ao chefe dos eunucos que lhes dê legumes e água durante dez dias de teste; ao término do período, os jovens apresentam aspecto físico mais saudável e nutrido do que os demais servidos pelas iguarias do palácio; Deus concede a eles entendimento em literatura, letras e sabedoria, e a Daniel o dom de compreender visões e sonhos; ao serem apresentados diante do monarca, revelam-se dez vezes superiores a todos os magos e astrólogos do império, permanecendo Daniel ativo até o reinado de Ciro.',
    exposition: 'Daniel 1 introduz a teologia da fidelidade ética na diáspora. A renúncia consciente aos alimentos consagrados da mesa imperial desmistifica a imposição assimilacionista babilônica, evidenciando que a dignidade humana e o verdadeiro discernimento intelectual não provêm de privilégios ou concessões de cortes terrenas, mas da consagração sincera a Deus em solo estranho.',
    life_application: 'Mantenha firmeza de propósito e coerência ética em qualquer ambiente, mesmo diante de fortes pressões sociais para se conformar com padrões impróprios. Valorize a integridade moral acima de facilidades passageiras, confiando que a retidão atrai sabedoria e honra duradouras.'
  },
  {
    book: 'Daniel',
    chapter: 2,
    section_order: 1,
    section_title: 'O Sonho da Grande Estátua e a Pedra sem Mãos: A Sucessão dos Impérios e o Reino Inabalável',
    verse_range: '1-49',
    biblical_text: 'No segundo ano de reinado, Nabucodonosor tem sonhos perturbadores que lhe tiram o sono; exige que os sábios caldeus revelem tanto o conteúdo do sonho esquecido quanto a sua interpretação, ameaçando-os de morte; perante a impossibilidade humana declarada pelos adivinhos, Daniel pede tempo e reúne seus companheiros em oração buscando a misericórdia do Deus dos céus; a visão secreta é revelada a Daniel em visão noturna, gerando um cântico de exaltação ao Deus que muda tempos e estações, remove e estabelece reis; perante o monarca, Daniel recusa méritos pessoais e descreve a colossal estátua humana de aspecto fulgurante: cabeça de ouro puro, peito e braços de prata, ventre e coxas de bronze, pernas de ferro e pés em parte de ferro e em parte de barro; uma pedra cortada sem o auxílio de mãos humanas atinge os pés da estátua, esmiuçando-a inteira como palha de eira de verão levada pelo vento, enquanto a pedra torna-se um grande monte que enche toda a terra; Daniel decodifica a sequência dos impérios terrenos sucessivos, culminando no estabelecimento do reino eterno levantado pelo Deus dos céus que jamais será destruído; comovido, o imperador prostra-se, confessa que o Deus de Daniel é Senhor dos reis e o nomeia governador da província.',
    exposition: 'O capítulo 2 articula a teologia bíblica da filosofia da história e a apocalíptica política. O contraste entre a fragilidade composta dos reinos militares humanos (que degeneram até a instabilidade do ferro misturado ao barro) e a solidez cósmica da \'pedra sem mãos\' atesta que todos os impérios temporais são efêmeros perante a emergência soberana do Reino de Deus.',
    life_application: 'Não se deslumbre nem se amedronte diante do poder aparente de sistemas ou governos deste mundo, sabendo que todas as estruturas humanas são temporais e limitadas. Firme suas esperanças e convicções no Reino inabalável de Deus, que governa a história e traz verdadeira segurança.'
  },
  {
    book: 'Daniel',
    chapter: 3,
    section_order: 1,
    section_title: 'A Imagem de Ouro em Dura e a Fornalha Ardente: A Recusa da Idolatria e o Quarto Homem no Fogo',
    verse_range: '1-30',
    biblical_text: 'Nabucodonosor ergue uma estátua colossal de ouro de sessenta côvados de altura na planície de Dura, convocando todas as autoridades imperiais para a consagração sob decreto de que, ao soar de todos os instrumentos musicais, todos deveriam prostrar-se sob pena de lançamento imediato na fornalha de fogo ardente; certos caldeus denunciam que os jovens judeus Sadraque, Mesaque e Abednego recusaram render culto à imagem; enfurecido, o imperador os intima diretamente oferecendo nova chance; com serenidade inquebrável, eles respondem que não precisam se defender perante aquela exigência, afirmando que o Deus a quem servem pode livrá-los da fornalha ardente, mas que mesmo se Ele não o fizer, jamais servirão aos deuses pagãos nem adorarão a estátua de ouro; o rei manda aquecer o fogo sete vezes mais e lança os jovens atados com suas vestes; atônito, Nabucodonosor levanta-se depressa contemplando quatro homens soltos passeando ilesos no meio das chamas, sendo o aspecto do quarto semelhante a um filho dos deuses; chama-os para fora, comprova que nem seus cabelos estavam chamuscados nem tinham cheiro de fumaça, exalta o Deus altíssimo que livrou Seus servos e promulga decreto punindo qualquer ultraje contra Ele.',
    exposition: 'Daniel 3 constitui o ápice da coragem confessional e da desobediência civil piedosa perante o absolutismo estatal. A célebre declaração \'ainda que Ele não nos livre\' emancipa a fé teológica de qualquer barganha utilitarista, demonstrando que a lealdade ao Criador independe do desfecho terreno e que a presença consoladora do Senhor acompanha os fiéis no interior do sofrimento.',
    life_application: 'Sustente suas convicções morais e sua fidelidade a Deus mesmo diante de ameaças, pressões corporativas ou isolamento social. Ame a retidão pelo seu próprio valor intrínseco, descansando na certeza de que você nunca está sozinho nas horas de maior provação.'
  },
  {
    book: 'Daniel',
    chapter: 4,
    section_order: 1,
    section_title: 'A Árvore Frondosa Cortada e a Loucura de Nabucodonosor: O Abatimento da Soberba e o Reconhecimento Soberano',
    verse_range: '1-37',
    biblical_text: 'Proclamação do rei Nabucodonosor em forma de decreto universal relatando os sinais e maravilhas do Deus Altíssimo; o monarca narra um sonho inquietante com uma árvore majestosa no meio da terra cuja altura alcançava o céu e sob cuja sombra se abrigavam todos os animais; um vigia santo celestial desce dos céus ordenando derrubar a árvore, cortar seus ramos e deixar o tronco com as raízes na terra preso com grilhões de ferro e bronze entre a relva, sendo-lhe tirado o coração de homem e dado coração de animal até que passassem sete tempos sobre ele; Daniel interpreta a visão com aflição e respeito: a árvore é o próprio rei cuja grandeza cresceu; o decreto divino ordena que o imperador seja expulso da convivência humana, habitando com os animais do campo e comendo capim como os bois sob o orvalho do céu até reconhecer que o Altíssimo tem domínio sobre os reinos humanos e os dá a quem quer; Daniel aconselha o rei a redimir seus pecados praticando a justiça e mostrando compaixão aos pobres para que sua prosperidade se prolongue; doze meses depois, passeando pelo palácio e gabando-se de ter construído a grande Babilônia por seu próprio poder, uma voz do céu sentencia o cumprimento imediato da visão; o rei cai em estado de licantropia até que, ao cabo do tempo determinado, ergue os olhos aos céus, recupera o entendimento e glorifica o Rei dos céus cujas obras são verdade e cujos caminhos são justiça, pois Ele é poderoso para humilhar os que andam na soberba.',
    exposition: 'O capítulo 4 registra a conversão autobiográfica do governante mais poderoso da época mediante a pedagogia da humilhação existencial. A destituição temporária da lucidez humana desmascara a ilusão da autossuficiência tirânica, demonstrando que o poder terreno só encontra legitimidade quando exercido com justiça social perante o necessitado e submissão reverente ao Criador do cosmos.',
    life_application: 'Não permita que conquistas materiais, realizações profissionais ou posições de liderança inflamem seu coração com arrogância ou autorreferência. Reconheça que dons, saúde e recursos procedem de Deus, usando sua influência para praticar a caridade, a compaixão e o bem comum.'
  },
  {
    book: 'Daniel',
    chapter: 5,
    section_order: 1,
    section_title: 'O Banquete Profano de Belsazar e a Escrita na Parede: O Veredito de Tequel e a Queda Repentina da Babilônia',
    verse_range: '1-31',
    biblical_text: 'O rei Belsazar oferece um suntuoso banquete a mil dos seus grandes nobres, bebendo vinho na presença deles; sob o efeito da bebida, manda trazer os vasos de ouro e prata retirados do templo de Jerusalém por Nabucodonosor para que deles bebessem o monarca, seus príncipes e esposas, entoando louvores aos deuses de ouro, prata, bronze, ferro, madeira e pedra; no mesmo instante surgem os dedos de uma mão humana escrevendo defronte do candelabro na caiadura da parede do palácio real; o semblante do rei empalidece de terror e seus joelhos batem um contra o outro; nenhum dos sábios e astrólogos da corte consegue ler a escrita nem dar-lhe a interpretação; por recomendação da rainha-mãe, Daniel é convocado e recusa as honrarias e presentes prometidos; lembra a Belsazar a soberba e posterior humilhação de seu antecessor e o censura abertamente por não ter humilhado o coração, exaltando-se contra o Senhor dos céus ao profanar os vasos sagrados e não glorificar o Deus em cujas mãos está a sua própria vida e todos os seus caminhos; decodifica as palavras \'Mene, Mene, Tequel, Parsim\': Mene (contou Deus o teu reino e pôs fim a ele), Tequel (pesado foste na balança e achado em falta), Peres (dividido foi o teu reino e entregue aos medos e persas); naquela mesma noite Belsazar é morto e Dario, o medo, apodera-se do reino.',
    exposition: 'Daniel 5 marca o término dramático do império neobabilônico mediante a violação sacrílega dos símbolos cúlticos da aliança. O tribunal forense celestial sintetizado no veredito \'Tequel\' (pesado na balança moral e achado em falta) atesta que governantes desprovidos de reverência e sobriedade ética são submetidos a juízo histórico irrecorrível, precipitando a transferência geopolítica do poder às mãos dos povos persas.',
    life_application: 'Trate as coisas sagradas, os princípios nobres e as pessoas com profundo respeito, recusando condutas levianas ou arrogantes. Lembre-se de que a integridade da sua vida é pesada diariamente na balança da justiça e da verdade, exigindo maturidade e consideração permanente.'
  },
  {
    book: 'Daniel',
    chapter: 6,
    section_order: 1,
    section_title: 'O Complô dos Sátrapas e a Cova dos Leões: A Oração no Quarto Aberto e a Vitória da Inocência',
    verse_range: '1-28',
    biblical_text: 'Dario estabelece cento e vinte sátrapas sobre o reino e três supervisores sobre eles, destacando-se Daniel entre todos por ter espírito excelente, planejando o imperador colocá-lo sobre todo o reino; movidos por ciúme e inveja, os governantes procuram motivos para acusar Daniel na administração pública, mas não encontram qualquer erro, culpa ou corrupção por ser ele íntegro e fiel; concluem que só encontrarão acusação no tocante à lei do seu Deus; induzem astutamente o rei a assinar um decreto irrevogável segundo as leis dos medos e persas que proíbe qualquer petição a qualquer deus ou homem durante trinta dias, salvo ao próprio rei, sob pena de lançamento na cova dos leões; ciente do documento assinado, Daniel entra em sua casa com as janelas do quarto abertas em direção a Jerusalém e, três vezes ao dia, põe-se de joelhos orando e dando graças diante do seu Deus como costumava fazer; os conspiradores surpreendem-no orando e exigem do rei a execução da sentença; angustiado e lutando até o pôr do sol para livrá-lo sem êxito diante da rigidez legal persa, o rei manda lançar Daniel na cova dos leões, dizendo com esperança: \'O teu Deus, a quem tu continuamente serves, ele te livrará\'; uma pedra é posta sobre a entrada da cova selada com o sinete real; após noite de jejum e insônia, o imperador corre de madrugada à cova e clama com voz aflita; Daniel responde da cova anunciando que o seu Deus enviou o Seu anjo e fechou a boca dos leões para que não lhe fizessem dano, por ter sido achada nele inocência perante Deus e retidão perante o rei; retirado ileso sem um só ferimento por ter confiado no Senhor, seus acusadores são lançados na cova e o rei promulga decreto solene de reverência universal perante o Deus vivo de Daniel.',
    exposition: 'O capítulo 6 encerra a seção das narrativas cortesãs combinando a excelência administrativa pública com a fidelidade devocional imutável. A disciplina da oração perante as janelas abertas para Sião evidencia a primazia do dever ético sobre os decretos arbitrários do Estado, enquanto o livramento milagroso na cova das feras sela a vindicação da inocência perante o tribunal do Deus que reina eternamente.',
    life_application: 'Exerça sua profissão e seus deveres com tamanha transparência, integridade e competência que nenhuma má conduta possa ser apontada contra você. Mantenha uma vida constante de oração, serenidade e confiança em Deus, sem abrir mão de seus valores diante de pressões contrárias.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 1 a 6 de Daniel...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Daniel' OR LOWER(book) = 'daniel') AND chapter = ?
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
      console.log(`✓ Inserido Daniel ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(daniel1_6Data);
  console.log(`Concluído com sucesso! ${daniel1_6Data.length} seções inseridas.`);
}

seed();
