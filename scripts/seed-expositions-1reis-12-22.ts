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
    book: '1 Reis',
    chapter: 12,
    section_order: 1,
    section_title: 'A Ruptura em Siquém, a Arrogância de Roboão e o Pecado dos Bezerros de Jeroboão',
    verse_range: '1-33',
    biblical_text: "Roboão rejeita o conselho prudente dos anciãos e segue os jovens inexperientes aumentando a opressão tributária; dez tribos se rebelam com o brado: 'Que parte temos nós com Davi?'; Jeroboão reina sobre o Norte e, temendo perder o povo para Jerusalém, funde dois bezerros de ouro em Dã e Betel instituindo sacerdócio ilegítimo.",
    exposition: "A insensatez política aliada ao orgulho soberbo fragmenta a nação teocrática. Por conveniência e insegurança política, Jeroboão cria uma religião sincrética sob medida, estabelecendo o 'pecado de Jeroboão' que marcaria como estigma espiritual a ruína de todas as dinastias do Reino do Norte.",
    life_application: 'Não governe sua vida ou relacionamentos com arrogância e desprezo pelo conselho sábio dos mais experientes. Nunca molde preceitos divinos às suas conveniências de poder ou conforto pessoal.',
  },
  {
    book: '1 Reis',
    chapter: 13,
    section_order: 1,
    section_title: 'O Homem de Deus de Judá, o Altar Rachado e a Queda pela Desobediência',
    verse_range: '1-34',
    biblical_text: 'Um profeta anônimo de Judá clama contra o altar de Betel profetizando o futuro rei Josias; a mão de Jeroboão seca e é restaurada pela oração do profeta; no retorno, o profeta de Judá é enganado por um velho profeta mentiroso que alegava nova revelação angelical, desobedece a ordem de jejum e é morto por um leão na estrada.',
    exposition: 'O capítulo ensina a gravidade inegociável da obediência estrita à Palavra revelada. Nenhuma suposta visão extraordinária, autoridade humana de anciãos ou aparente conselho espiritual pode anular o mandamento claro que Deus já determinou; o leão que não devora o cadáver atesta a intervenção divina.',
    life_application: 'Não se desvie das instruções claras da Palavra de Deus para dar ouvidos a discursos religiosos convenientes ou supostas revelações alheias. Permaneça firme na verdade bíblica até o fim da caminhada.',
  },
  {
    book: '1 Reis',
    chapter: 14,
    section_order: 1,
    section_title: 'O Disfarce da Mulher de Jeroboão perante Aías e a Invasão de Sisaque',
    verse_range: '1-31',
    biblical_text: 'A esposa de Jeroboão disfarça-se para consultar o profeta cego Aías sobre o filho doente; o Espírito revela a farsa e Aías anuncia o corte total da dinastia de Jeroboão; morre a criança; no Sul, Judá corrompe-se com postes sagrados e sodomitas, e Sisaque, rei do Egito, saqueia os tesouros de ouro do Templo, substituídos por escudos de bronze por Roboão.',
    exposition: 'O contraste entre os escudos de ouro originais de Salomão e as imitações de bronze de Roboão simboliza o rápido declínio da glória teocrática após a quebra da fidelidade. Diante dos olhos do Deus onisciente, nenhum disfarce humano consegue encobrir a realidade espiritual do coração corrompido.',
    life_application: 'Não viva de aparências ou de cópias baratas de uma espiritualidade que perdeu o brilho e o ouro da sinceridade. Apresente-se desarmado perante Deus, pois Ele enxerga além de qualquer máscara.',
  },
  {
    book: '1 Reis',
    chapter: 15,
    section_order: 1,
    section_title: 'Abias, as Reformas Corajosas de Asa e as Instabilidades Dinásticas no Norte',
    verse_range: '1-34',
    biblical_text: 'Abias reina em Judá andando nos pecados paternos; seu filho Asa opera reformas piedosas extirpando sodomitas e depondo a rainha-mãe Maaca por sua abominação a Astarote; comete o deslize de subornar a Síria com tesouros sagrados; no Norte sucedem-se golpes violentos: Nadabe, Baasa massacrando a linhagem de Jeroboão.',
    exposition: 'A fidelidade de Asa destaca a coragem moral que rompe com laços de condescendência familiar idólatra para honrar a santidade de Deus. O texto introduz a dinâmica de contraste: a estabilidade dinástica em Jerusalém preservada pela promessa davídica versus o caos sanguinário e efêmero das dinastias do Norte.',
    life_application: 'Tenha coragem para cortar laços com práticas pecaminosas e referências nocivas, mesmo que envolvam pessoas queridas ou tradições antigas. Coloque a honra e o temor de Deus acima de conveniências afetivas.',
  },
  {
    book: '1 Reis',
    chapter: 16,
    section_order: 1,
    section_title: 'A Espiral Sangrenta no Norte: Elá, Zinri, Onri e o Surgimento de Acabe e Jezabel',
    verse_range: '1-34',
    biblical_text: 'Jeú profetiza contra Baasa; Elá é assassinado embriagado por Zinri; Zinri reina sete dias e incendeia o palácio sobre si; Onri vence a guerra civil, funda Samaria e supera os anteriores em maldade; seu filho Acabe casa-se com a fenícia Jezabel, ergue templo a Baal em Samaria e desafia a maldição de Jericó reconstruída por Hiel.',
    exposition: 'O Reino do Norte afunda no precipício moral e religioso: a introdução oficial do culto tiriano a Baal e Aserá sob o patrocínio de Jezabel ameaça erradicar a própria fé yavística em Israel. O desprezo aberto pela profecia de Josué ao reconstruir Jericó marca a audácia da incredulidade nacional.',
    life_application: 'Vigie para não normalizar o declínio moral e o desrespeito à Palavra ao seu redor. A tolerância progressiva com o erro prepara o terreno para apostasias profundas e perigosas.',
  },
  {
    book: '1 Reis',
    chapter: 17,
    section_order: 1,
    section_title: 'O Aparecimento de Elias: A Seca, os Corvos no Querite e a Farinha da Viúva de Sarepta',
    verse_range: '1-24',
    biblical_text: 'Elias, o tisbita, surge diante de Acabe decretando seca total sob sua palavra; Deus o esconde junto ao ribeiro de Querite sustentado por corvos com pão e carne; o ribeiro seca e Deus o envia a uma viúva pobre em Sarepta de Sidom; a botija de azeite e a panela de farinha multiplicam-se; o filho da viúva adoece, morre e ressuscita pela oração e sopro de Elias.',
    exposition: 'Elias confronta a adoração a Baal (falso deus das tempestades e fertilidade) demonstrando que quem governa os céus, as nuvens e a vida é unicamente Javé. O envio do profeta à gentílica Sarepta comprova a amplitude da graça divina sobre os humildes famintos, prefigurando o ministério universal de Cristo (Lc 4:25-26).',
    life_application: 'Mesmo quando os ribeiros dos recursos naturais secarem, não entre em pânico: Deus possui mananciais sobrenaturais para sustentar você. Pratique generosidade e fé nas pequenas coisas, pois o Senhor multiplica o pouco entregue com amor.',
  },
  {
    book: '1 Reis',
    chapter: 18,
    section_order: 1,
    section_title: 'O Duelo no Monte Carmelo: O Fogo que Desce e o Som de Abundante Chuva',
    verse_range: '1-46',
    biblical_text: "Elias encontra Obadias, servo temente a Deus na corte de Acabe; confronta o rei e convoca 450 profetas de Baal e 400 de Aserá no monte Carmelo; propõe o desafio do Deus que responde por fogo; os baalistas clamam e se retalham em vão; Elias repara o altar quebrado de doze pedras, ensopa de água e ora com serenidade; fogo cai consumindo holocausto e pedras; os idólatras são executados no Quisom e Elias ora intensamente até descer grande chuva.",
    exposition: "O confronto do Carmelo é a mais dramática demonstração do poder teocrático na Bíblia: a histeria dos profetas pagãos contrasta com a majestosa calma da oração de Elias centrada na restauração da aliança. O fogo consome o sacrifício e o altar encharcado, arrancando da nação a confissão irrevogável: 'O Senhor é Deus!'.",
    life_application: 'Não hesite entre dois pensamentos nem divida sua lealdade entre Deus e os valores vazios do mundo. Repare o altar da sua oração e comunhão diária, crendo que o Senhor responde com poder ao coração que confia nEle.',
  },
  {
    book: '1 Reis',
    chapter: 19,
    section_order: 1,
    section_title: 'A Ameaça de Jezabel, a Fuga no Deserto e o Cicio Tranquilo e Suave no Horebe',
    verse_range: '1-21',
    biblical_text: 'Jezabel jura vingança; Elias foge desanimado para Berseba, deita-se sob um zimbro pedindo a morte e adormece; o anjo do Senhor o toca duas vezes alimentando-o com pão cozido e água; caminha quarenta dias até o monte Horebe; Deus Se manifesta não no vento impetuoso, nem no terremoto, nem no fogo, mas num cicio suave; encarrega-o de ungir Hazael, Jeú e Eliseu, consolando que preservou sete mil que não dobraram os joelhos a Baal.',
    exposition: 'O capítulo trata com extraordinária compaixão e realismo psicológico a exaustão emocional e a crise de burnout do líder. Deus não repreende Elias com sermões duros no momento da depressão, mas cuida primeiro do corpo com sono e nutrição física, para então restaurar o ânimo espiritual com Sua voz serena e direcionamento renovado.',
    life_application: 'Quando o esgotamento físico e o desânimo espiritual atingirem as suas forças, não tome decisões radicais de desistência. Descanse, alimente-se, silencie a mente e ouça o sussurro consolador e direcionador do Espírito Santo.',
  },
  {
    book: '1 Reis',
    chapter: 20,
    section_order: 1,
    section_title: 'A Soberba de Ben-Hadade, a Vitória nas Colinas e nas Planícies e a Aliança Ilícita',
    verse_range: '1-43',
    biblical_text: "Ben-Hadade da Síria cerca Samaria com trinta e dois reis exigindo humilhação total; Deus intervém através de um profeta garantindo vitória a Acabe pelos moços dos príncipes; os sírios reorganizam o ataque alegando que os deuses de Israel eram apenas deuses dos montes; Deus concede segunda vitória na planície para provar Sua soberania universal; Acabe poupa Ben-Hadade por diplomacia frouxa e é repreendido por um profeta disfarçado.",
    exposition: "A graça soberana concede vitórias ao Reino do Norte para vindicar Seu Nome contra a blasfêmia pagã de que Javé seria divindade territorial confinada a colinas. A clemência inconsequente de Acabe ao tratar um opressor condenado como 'meu irmão' demonstra ausência crônica de temor e discernimento teocrático.",
    life_application: 'Deus é soberano em todas as áreas e estações da sua jornada: Ele é o Deus dos montes e das planícies, das horas altas e dos vales profundos. Não faça alianças condescendentes com aquilo que compromete a sua fidelidade.',
  },
  {
    book: '1 Reis',
    chapter: 21,
    section_order: 1,
    section_title: 'A Vinha de Nabote em Jezreel: O Complô Sangrento e o Juízo sobre Acabe e Jezabel',
    verse_range: '1-29',
    biblical_text: "Acabe cobiça a vinha de Nabote, que recusa vender a herança de seus pais; Jezabel orquestra um julgamento forjado com falsas testemunhas acusando Nabote de blasfêmia e ele é apedrejado; Acabe desce para tomar posse; Elias o intercepta no campo: 'Achaste-me, inimigo meu?'; profetiza a morte sanguinária de Acabe e Jezabel; Acabe humilha-se com vestes de pano de saco e Deus adia o mal para os dias de seu filho.",
    exposition: 'O assassinato de Nabote expõe a colisão entre a monarquia pagã absolutista (onde o capricho do tirano se sobrepõe a tudo) e o direito divino de Israel (onde a terra é herança sagrada inalienável sob a Lei). Elias atua como a voz da justiça profética em defesa do cidadão vulnerável massacrado pelo poder corrompido.',
    life_application: 'Não cobiça o que não lhe pertence nem use artifícios desonestos para obter vantagens pessoais. Deus é o vingador do inocente e confronta toda injustiça; mesmo diante de juízos severos, Ele atenta para o quebrantamento genuíno.',
  },
  {
    book: '1 Reis',
    chapter: 22,
    section_order: 1,
    section_title: 'Os Falsos Profetas, a Coragem Solitária de Micaías e a Queda de Acabe em Ramote-Gileade',
    verse_range: '1-53',
    biblical_text: 'Josafá, rei de Judá, faz aliança matrimonial com Acabe para retomar Ramote-Gileade; quatrocentos profetas da corte profetizam vitória lisonjeira com chifres de ferro; Micaías profetiza a verdade em solidão revelando o espírito de mentira que enganaria os profetas do rei; Acabe entra disfarçado no combate, mas uma flecha atirada ao acaso penetra a junta de sua couraça matando-o; os cães lambem seu sangue no tanque de Samaria; o reinado piedoso de Josafá em Judá.',
    exposition: "O livro de 1 Reis encerra com o dramático contraste entre a demagogia populista dos profetas de bajulação e a coragem incorruptível de Micaías, que preferiu a prisão a mentir em nome de Deus. A 'flecha atirada a esmo' comprova que não existem acasos na história: a justiça de Deus atinge o alvo com precisão absoluta.",
    life_application: 'Tenha coragem para proclamar e viver a verdade, mesmo quando ela for impopular e contrariar o consenso da maioria. Descanse na soberania de Deus, sabendo que os decretos do Senhor cumprem-se de forma infalível.',
  },
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = '1 Reis' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '1 Reis'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '1 Reis' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 1 Reis 12 a 22 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 1 Reis: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Reis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
