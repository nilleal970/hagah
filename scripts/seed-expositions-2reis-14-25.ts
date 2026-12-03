import Database from 'better-sqlite3';
import path from 'path';

// 1. Conexão com o banco de dados SQLite
const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
const db = new Database(DB_PATH);

console.log(`📦 Conectado ao banco de dados SQLite em: ${DB_PATH}`);

interface ExpositionSection {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const sections: ExpositionSection[] = [
  {
    book: '2 Reis',
    chapter: 14,
    section_order: 1,
    section_title: 'A Soberba do Espinheiro de Amazias e a Prosperidade Material sob Jeroboão II',
    verse_range: '1-29',
    biblical_text: 'Amazias vence Edom e desafia Jeoás de Israel, que responde com a parábola do cardo pisoteado pelo cedro; Judá é derrotado e os muros de Jerusalém sofrem brecha; no Norte, Jeroboão II restaura fronteiras territoriais conforme a profecia de Jonas sob a compaixão graciosa de Deus perante a amarga aflição da nação.',
    exposition: 'A insensatez do orgulho conduz o monarca a guerras desnecessárias e humilhação institucional. A expansão geográfica e o enriquecimento sob Jeroboão II comprovam que a prosperidade econômica nem sempre reflete aprovação moral: foi ato de pura misericórdia providencial para não apagar o nome de Israel da terra.',
    life_application: 'Não permita que conquistas passadas inflamem seu coração com arrogância ou espírito de provocação. Lembre-se de que o sucesso material ou profissional é dádiva imerecida da misericórdia de Deus.',
  },
  {
    book: '2 Reis',
    chapter: 15,
    section_order: 1,
    section_title: 'A Lepra de Azarias e a Espiral de Golpes Sangrentos que Antecedem a Queda do Norte',
    verse_range: '1-38',
    biblical_text: 'Azarias (Uzias) reina cinquenta e dois anos em Judá e termina leproso numa casa isolada, enquanto Jotão governa; no Norte sucedem-se golpes brutais: Zacarias é morto por Salum (que dura um mês), Menaém abre o ventre de mulheres grávidas em Tifsa e paga tributo a Pul da Assíria; Pecaías e Peca tomam o trono até Tiglate-Pileser iniciar as primeiras deportações.',
    exposition: 'O contraste entre o Sul dinasticamente estável e o colapso anárquico do Norte atinge o clímax: reis efêmeros assassinados sucessivamente revelam o desmoronamento moral e institucional prévio à invasão estrangeira. A Assíria surge no horizonte como instrumento do juízo histórico anunciado pelos profetas.',
    life_application: 'Quando uma sociedade abandona princípios éticos e espirituais sólidos, o resultado inevitável é a instabilidade civil e a violência desmedida. Permaneça ancorado na justiça e na paz do Senhor.',
  },
  {
    book: '2 Reis',
    chapter: 16,
    section_order: 1,
    section_title: 'A Apostasia Extrema de Acaz: O Altar Pagão de Damasco e o Desprezo pelo Templo',
    verse_range: '1-20',
    biblical_text: 'Acaz queima o próprio filho em sacrifício idólatra; cercado pela coalizão de Rezim e Peca, despoja os tesouros do Templo para comprar a aliança de Tiglate-Pileser da Assíria; viaja a Damasco, encanta-se com um altar pagão assírio e ordena ao sacerdote Urias que construa cópia idêntica substituindo o Altar de Bronze em Jerusalém.',
    exposition: 'Acaz personifica o sincretismo teológico rasteiro: em vez de clamar ao Senhor (conforme Isaías 7 lhe propusera), preferiu o suborno geopolítico e a importação de modelos cúlticos estrangeiros. Ao rebaixar o Altar de Bronze a instrumento secundário de adivinhação, profanou a própria essência do culto bíblico.',
    life_application: 'Não adote modelos e práticas corruptas deste mundo na ilusão de obter proteção ou relevância. Mantenha seu culto e sua devoção puros, alicerçados unicamente na santidade da Palavra.',
  },
  {
    book: '2 Reis',
    chapter: 17,
    section_order: 1,
    section_title: 'A Queda Definitiva de Samaria, o Cativeiro Assírio e o Sincretismo Religioso',
    verse_range: '1-41',
    biblical_text: "Oseias conspira com o Egito; Salmaneser e Sargão II da Assíria cercam Samaria por três anos e deportam as dez tribos em 722 a.C.; o texto sagrado apresenta o longo manifesto teológico das causas da queda: rejeição da Lei e dos profetas; povos estrangeiros são assentados em Samaria criando um culto sincrético ('temiam o Senhor e serviam aos seus próprios deuses').",
    exposition: 'O capítulo 17 é a certidão teológica de óbito do Reino do Norte. A deportação para além do Eufrates não foi fatalidade geopolítica, mas a consumação dos avisos repetidos da aliança. A fórmula trágica dos colonos importados define o sincretismo: manter aparência religiosa enquanto o coração serve aos ídolos culturais.',
    life_application: 'Não viva uma fé de fachada ou dividida com ídolos modernos. Deus requer adoração integral e exclusiva; meias verdades e alianças secretas com o erro corroem a comunhão espiritual.',
  },
  {
    book: '2 Reis',
    chapter: 18,
    section_order: 1,
    section_title: 'A Fé Heroica de Ezequias, a Serpente de Bronze Despedaçada e a Afronta de Rabsaqué',
    verse_range: '1-37',
    biblical_text: "Ezequias purifica o culto destruindo os altos e despedaçando a serpente de bronze que o povo idolatrava chamando-a de Neustã ('pedaço de bronze'); Senaqueribe invade Judá e cerca Jerusalém; Rabsaqué discursa em hebraico nos muros zombando da confiança em Deus ('Nenhum dos deuses das nações livrou a sua terra'); o povo ouve em silêncio fúnebre.",
    exposition: 'A maturidade da reforma de Ezequias manifesta-se na coragem de destruir até mesmo uma relíquia histórica sagrada quando esta virou tropeço de idolatria. A zombaria arrogante de Rabsaqué colocou a peleja em seu patamar real: não um conflito entre Judá e a Assíria, mas uma afronta pessoal contra o Deus Altíssimo.',
    life_application: 'Tenha coragem para remover da sua vida qualquer apego que substitua a dependência sincera do Senhor. Diante das provocações e intimidações do adversário, guarde o silêncio da fé e espere o livramento divino.',
  },
  {
    book: '2 Reis',
    chapter: 19,
    section_order: 1,
    section_title: 'A Carta Estendida no Templo, a Profecia de Isaías e o Anjo que Abate o Exército Assírio',
    verse_range: '1-37',
    biblical_text: 'Ezequias veste-se de saco, envia anciãos ao profeta Isaías e estende as cartas blasfemas diante do Senhor no Templo orando com sublime elevação teológica; Deus responde por Isaías garantindo a vitória sem flecha disparada na cidade; naquela mesma noite, o Anjo do Senhor fere 185 mil soldados no arraial assírio; Senaqueribe retira-se e é assassinado por seus próprios filhos em Nínive.',
    exposition: 'A oração de Ezequias é exemplo clássico de intercessão alicerçada no zelo pela glória de Deus perante o mundo. A aniquilação miraculosa do império invasor atesta que a segurança do povo da aliança não se apoia em muralhas de pedra, mas no braço soberano do Criador que defende Sua própria honra.',
    life_application: 'Estenda suas aflições, cartas intimidadoras e diagnósticos difíceis perante a presença de Deus em oração. O Senhor dos Exércitos tem poder para reverter circunstâncias impossíveis e trazer livramento glorioso.',
  },
  {
    book: '2 Reis',
    chapter: 20,
    section_order: 1,
    section_title: 'A Súplica no Leito de Enfermidade, os Quinze Anos Concedidos e a Soberba perante a Babilônia',
    verse_range: '1-21',
    biblical_text: 'Ezequias adoece de morte; Isaías profetiza o fim; o rei vira o rosto para a parede e chora intensamente; Deus ouve suas lágrimas e acrescenta quinze anos de vida com o sinal da sombra recuando dez graus no relógio de sol de Acaz; embaixadores da Babilônia chegam e Ezequias exibe vaidosamente todos os tesouros do palácio; Isaías adverte que tudo seria levado cativo para a Babilônia.',
    exposition: 'Deus atenta compassivamente para o choro sincero do leito de dor, curando a enfermidade física. Contudo, a segunda metade do capítulo ilustra a vulnerabilidade sutil do pós-livramento: o rei que venceu exércitos em oração sucumbiu à vaidade pessoal perante visitantes diplomáticos, abrindo as portas para a ruína futura.',
    life_application: 'Vigie seu coração especialmente após grandes livramentos e bênçãos recebidas. Não use as graças concedidas por Deus para alimentar vaidade pessoal; preserve a sobriedade e a modéstia em todas as estações.',
  },
  {
    book: '2 Reis',
    chapter: 21,
    section_order: 1,
    section_title: 'O Reinado Sombrio de Manassés: Feitiçaria, Sangue Inocente e a Sentença Selada',
    verse_range: '1-26',
    biblical_text: 'Manassés reina cinquenta e cinco anos reconstruindo os altos pagãos, erguendo altares a todo o exército dos céus dentro dos átrios do Templo, queimando o filho no fogo, praticando adivinhações e derramando muitíssimo sangue inocente até encher Jerusalém; Deus sela o decreto irrevogável do cativeiro; seu filho Amom anda nos mesmos erros e é assassinado.',
    exposition: 'O reinado de Manassés representou o ápice da corrupção moral no Sul, superando até a iniquidade dos antigos amorreus. A profanação direta dos recintos sagrados selou moralmente o destino da nação: embora o arrependimento pessoal posterior atenuasse sua culpa individual (2Cr 33), a sociedade assimilou feridas espirituais incuráveis.',
    life_application: 'As escolhas pecaminosas e os maus testemunhos deixam cicatrizes profundas na cultura e nas próximas gerações. Zele pela integridade do seu legado, plantando sementes de verdade, vida e temor a Deus.',
  },
  {
    book: '2 Reis',
    chapter: 22,
    section_order: 1,
    section_title: 'O Achado do Livro da Lei no Templo e o Coração Quebrantado do Jovem Josias',
    verse_range: '1-20',
    biblical_text: 'Aos vinte e seis anos, o rei Josias manda restaurar as brechas do Templo; o sumo sacerdote Hilquias encontra o Livro da Lei; Safã o lê perante o rei, que rasga suas vestes em desespero perante a ira divina anunciada; consulta a profetisa Hulda, que confirma o juízo sobre Jerusalém, mas promete paz para os dias de Josias por causa de seu coração compassivo e humilde.',
    exposition: 'O fato de o rolo da Lei estar perdido sob entulhos dentro da própria casa de Deus evidencia a amnésia espiritual que cegava Judá. O choro e o quebrantamento de Josias ao confrontar a realidade bíblica marcam o início do mais profundo e sincero avivamento da história monárquica.',
    life_application: 'Tenha um coração sensível que treme com respeito e reverência diante da Palavra de Deus. Quando as Escrituras confrontarem suas atitudes, responda com quebrantamento genuíno e busca por restauração.',
  },
  {
    book: '2 Reis',
    chapter: 23,
    section_order: 1,
    section_title: 'A Maior Reforma Religiosa de Judá, a Páscoa Restaurada e a Morte de Josias em Megido',
    verse_range: '1-37',
    biblical_text: 'Josias lê a Lei perante todo o povo e renova a aliança; expurga utensílios de Baal, derruba casas de prostituição cúltica, profana Tofete para cessar sacrifícios a Moloque e queima os ossos dos sacerdotes idólatras sobre o altar de Betel cumprindo a profecia de 1 Reis 13; celebra uma Páscoa sem igual desde os dias dos Juízes; morre tragicamente confrontando o faraó Neco em Megido; Jeoacaz e Jeoiaquim iniciam a vassalagem estrangeira.',
    exposition: 'A reforma de Josias foi a mais minuciosa e radical erradicação da idolatria realizada por um monarca. O autor sagrado o celebra como soberano inigualável que se converteu de todo o coração, alma e forças. Sua morte em Megido marca o declínio melancólico dos últimos anos de soberania livre de Judá.',
    life_application: 'Purifique a sua vida de forma radical e sem meias medidas. Ame ao Senhor com toda a força do seu coração e promova a verdade bíblica em todas as suas áreas de influência.',
  },
  {
    book: '2 Reis',
    chapter: 24,
    section_order: 1,
    section_title: 'As Primeiras Deportações da Babilônia, a Queda de Joaquim e a Cegueira de Zedequias',
    verse_range: '1-20',
    biblical_text: 'Nabucodonosor da Babilônia cerca Jerusalém; o jovem rei Joaquim rende-se e é deportado em 597 a.C. com os tesouros do Templo, os nobres, ferreiros e artífices (incluindo Ezequiel), restando apenas a camada mais pobre da terra; Nabucodonosor constitui Matanias rei mudando seu nome para Zedequias; Zedequias rebela-se contra a Babilônia com teimosia imprudente.',
    exposition: 'O cerco babilônico cumpre os decretos proféticos pronunciados por Jeremias e profetas anteriores. A deportação seletiva dos líderes, artesãos e da elite intelectual visava esvaziar a força de reação da cidade. A rebelião precipitada de Zedequias revela a cegueira de estadistas que preferiram ilusões nacionalistas à submissão aos conselhos proféticos.',
    life_application: 'Não resista aos tratos pedagógicos e disciplinas de Deus tentando alimentar teimosias carnais. Reconheça a soberania do Senhor nos momentos de correção e curve-se diante da Sua vontade.',
  },
  {
    book: '2 Reis',
    chapter: 25,
    section_order: 1,
    section_title: 'O Cerco Final, o Templo Reduzido a Cinzas, a Fome Extrema e o Lampejo de Esperança para Joaquim',
    verse_range: '1-30',
    biblical_text: 'A fome devora Jerusalém; as muralhas são rompidas em 586 a.C.; Zedequias foge, seus filhos são executados diante dele e seus olhos furados; Nebuzaradã incendeia o Templo de Salomão, o palácio e todas as grandes casas, derribando os muros e levando as colunas de bronze Jaquim e Boaz; Gedalias governa os remanescentes e é assassinado; anos depois na Babilônia, Evil-Merodaque solta Joaquim da prisão, mudando suas vestes de cárcere e dando-lhe pensão diária vitalícia à mesa real.',
    exposition: 'O livro dos Reis conclui em escombros e cinzas do Templo sagrado, silenciando o esplendor de quatro séculos de monarquia davídica. Contudo, o parágrafo final traz um lampejo profético da graça: a sobrevivência e exaltação de Joaquim na Babilônia prova que a linhagem de Davi não se extinguiu, garantindo que a promessa messiânica perpétua de 2 Samuel 7 continuava viva.',
    life_application: 'Mesmo em meio às cinzas e escombros das perdas terrenas mais dolorosas, a fidelidade de Deus e a promessa de redenção permanecem de pé. Confie que o Senhor preserva a semente da esperança e prepara um recomeço honrado para os Seus filhos.',
  },
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = '2 Reis' AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (
    @book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application
  )
`);

const runSeed = db.transaction(() => {
  for (const s of sections) {
    deleteStmt.run(s.chapter);
    insertStmt.run(s);
    console.log(`✨ Inserido: ${s.book} ${s.chapter} #${s.section_order} - ${s.section_title}`);
  }
});

runSeed();

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '2 Reis'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '2 Reis' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 2 Reis 14 a 25 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 2 Reis: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Reis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
