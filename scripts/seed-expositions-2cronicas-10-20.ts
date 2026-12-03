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
    book: '2 Crônicas',
    chapter: 10,
    section_order: 1,
    section_title: 'A Soberba em Siquém: A Rejeição dos Anciãos e a Fratura das Dez Tribos',
    verse_range: '1-19',
    biblical_text: 'Roboão vai a Siquém para ser aclamado rei; Jeroboão e a assembleia pedem alívio da pesada carga tributária herdada; Roboão abandona o parecer ponderado dos anciãos que aconselhavam servir ao povo e adota a postura arrogante dos jovens cortesãos, ameaçando açoitar com escorpiões; as tribos do Norte rompem os laços com a casa de Davi.',
    exposition: 'A incapacidade de escutar a dor da comunidade e a opção pela truculência geram rupturas irreparáveis. O cronista ressalta que o endurecimento de Roboão fazia parte do desígnio profético anunciado anteriormente, demonstrando que o autoritarismo presunçoso antecipa a derrocada política e a perda de comunhão fraterna.',
    life_application: 'Lidere com escuta sensível, respeito e empatia. Quem governa ou orienta com dureza e soberba semeia revolta e afasta aqueles a quem foi chamado para edificar e proteger.',
  },
  {
    book: '2 Crônicas',
    chapter: 11,
    section_order: 1,
    section_title: 'A Obediência ao Profeta Semaías, a Migração Levítica e a Força de Judá',
    verse_range: '1-23',
    biblical_text: 'Roboão mobiliza cento e oitenta mil homens para atacar o Norte, mas recua imediatamente ao ouvir a ordem de Deus pela boca do profeta Semaías; fortifica cidades-fortalezas e depósitos; os sacerdotes e levitas de todo o Norte abandonam seus pastos e bens migrando para Jerusalém porque Jeroboão os expulsara do serviço sacerdotal, fortalecendo a fé no reino do Sul por três anos.',
    exposition: 'O recuo militar de Roboão diante da advertência divina evidencia que a submissão à Palavra é mais nobre do que vitórias bélicas impetuosas. A fuga em massa dos líderes espirituais do Norte para Jerusalém comprova que a verdadeira unidade do povo da aliança repousa na lealdade ao culto sagrado, e não em fronteiras geográficas.',
    life_application: 'Priorize a sua integridade espiritual acima de conveniências materiais, patrimônios ou comodismos. Esteja disposto a reposicionar a sua vida onde os valores eternos e a verdade da Palavra de Deus forem verdadeiramente honrados.',
  },
  {
    book: '2 Crônicas',
    chapter: 12,
    section_order: 1,
    section_title: 'O Ataque de Sisaque, o Arrependimento Oportuno e os Escudos de Bronze',
    verse_range: '1-16',
    biblical_text: 'Ao firmar-se no poder, Roboão afasta-se da Lei; Sisaque, rei do Egito, invade Judá com doze mil carros; o profeta Semaías confronta a corte declarando que o abandono a Deus atraiu o desamparo político; os príncipes e o monarca humilham-se perante o Senhor, que poupa a cidade da aniquilação completa mas permite o saque dos tesouros e dos escudos de ouro, substituídos por peças de bronze.',
    exposition: 'O capítulo elucida o princípio fundamental da teologia de retribuição em Crônicas: a humilhação sincera diante de Deus tem o poder de atenuar decretos severos e estancar a destruição. Contudo, a troca humilhante do ouro de Salomão pelo bronze de Roboão ilustra o empobrecimento concreto que o desvio espiritual causa na vida da comunidade.',
    life_application: 'Não espere a dor ou as perdas materiais e emocionais se agravarem para reconhecer seus erros. Humilhe-se perante o Senhor assim que discernir desvios na conduta, buscando a restauração da graça divina.',
  },
  {
    book: '2 Crônicas',
    chapter: 13,
    section_order: 1,
    section_title: 'O Discurso no Monte Zemaraim e a Vitória de Abias pela Aliança de Sal',
    verse_range: '1-22',
    biblical_text: 'Abias enfrenta Jeroboão com forças inferiores; põe-se em pé no monte Zemaraim e lembra a \'aliança de sal\' perpétua com a linhagem de Davi, reprovando os bezerros de ouro e o sacerdócio ilegítimo do Norte; encurralado por emboscada diante e por trás, Judá clama ao Senhor enquanto os sacerdotes tocam as trombetas sagradas; Deus desbarata as tropas de Jeroboão.',
    exposition: 'O sermão teológico de Abias articula a primazia da legitimidade do culto sobre o pragmatismo militar. Diante do cerco tático duplo, a oração e o som litúrgico das trombetas sagradas atestam que a vitória definitiva não dependeu do contingente dos guerreiros, mas da intervenção soberana em favor dos que preservam a aliança.',
    life_application: 'Mesmo que você se sinta cercado por dificuldades e pressões em várias direções, clame ao Senhor e apoie-se nas Suas promessas perpétuas. Deus peleja e abre caminhos para quem confia inteiramente na Sua fidelidade.',
  },
  {
    book: '2 Crônicas',
    chapter: 14,
    section_order: 1,
    section_title: 'As Reformas Religiosas de Asa e o Clamor na Batalha contra os Etíopes',
    verse_range: '1-15',
    biblical_text: 'Asa assume o trono e destrói altares pagãos, obeliscos e postes sagrados, ordenando a Judá que busque ao Senhor; aproveita dez anos de paz para fortificar cidades; perante a invasão de Zerá, o etíope, com um exército de um milhão de guerreiros no vale de Zefatá, Asa clama confessando que para Deus não há distinção entre ajudar o forte ou o destituído de força; o Senhor derrota os invasores.',
    exposition: 'A liderança piedosa de Asa compreende que a estabilidade nacional exige primeiro a purificação moral do ambiente. A memorável oração de dependência no vale de Zefatá é o modelo bíblico da fé corajosa, que não se abate perante números avassaladores quando compreende que o poder infinito de Deus age através da fraqueza humana.',
    life_application: 'Apresente suas lutas mais desproporcionais e aparentemente invencíveis diante do Senhor. Descanse na certeza de que a força soberana de Deus se aperfeiçoa na sua fraqueza quando a sua esperança está nEle.',
  },
  {
    book: '2 Crônicas',
    chapter: 15,
    section_order: 1,
    section_title: 'A Profecia de Azarias, a Renovação do Pacto e a Deposição de Maaca',
    verse_range: '1-19',
    biblical_text: 'O Espírito vem sobre Azarias, que exorta o rei afirmando que o Senhor está com quem com Ele estiver; encorajado pela profecia, Asa remove abominações de toda a terra, restaura o altar diante do pórtico e convoca o povo para renovar a aliança sob juramento e júbilo; depõe a própria mãe Maaca da dignidade de rainha por haver erigido um ídolo infame, despedaçando e queimando a imagem no ribeiro de Cedrom.',
    exposition: 'A reforma de Asa atinge seu ponto mais nobre na intransigência moral contra o privilégio familiar desregrado: o rei não hesitou em afastar a rainha-mãe para purificar a liderança da corte. O pacto renovado sob júbilo e juramento de fidelidade atraiu paz e repouso nas fronteiras durante longos anos.',
    life_application: 'Não tolere práticas desonrosas ou desvios éticos por mero compadrio ou apego afetivo. A honra a Deus deve estar sempre acima de conveniências humanas; decida com coragem o caminho da retidão.',
  },
  {
    book: '2 Crônicas',
    chapter: 16,
    section_order: 1,
    section_title: 'O Erro de Confiar na Síria, a Repreensão de Hanani e a Enfermidade Final de Asa',
    verse_range: '1-14',
    biblical_text: 'Baasa fortifica Ramá para bloquear Judá; Asa utiliza tesouros sagrados para subornar Ben-Hadade da Síria a romper alianças com o Norte; o vidente Hanani repreende duramente o monarca lembrando a vitória sobre os etíopes: \'Os olhos do Senhor passam por toda a terra para mostrar-se forte para com aqueles cujo coração é totalmente dEle\'; enfurecido, Asa prende o profeta e, ao adoecer dos pés na velhice, busca apenas os médicos e não a Deus.',
    exposition: 'A trajetória de Asa termina com uma solene advertência pedagógica: a fidelidade do passado não imuniza o crente contra tropeços tardios de autossuficiência política e soberba. Ao rejeitar a exortação profética com ira e encarcerar o mensageiro, o rei ilustra a decadência espiritual de quem outrora confiava em Deus com todo o coração.',
    life_application: 'Mantenha o coração vigilante e humilde em todas as fases da sua vida, especialmente nas horas de maturidade e experiência acumulada. Nunca substitua a dependência contínua de Deus por atalhos carnais ou soluções egoístas.',
  },
  {
    book: '2 Crônicas',
    chapter: 17,
    section_order: 1,
    section_title: 'A Piedade de Josafá, o Ensino Itinerante da Lei e a Paz com os Reinos Vizinhos',
    verse_range: '1-19',
    biblical_text: 'Josafá fortifica as fronteiras e busca ao Senhor sem seguir o culto aos baalins; seu coração eleva-se nos caminhos de Deus removendo postes de idolatria; envia príncipes, sacerdotes e levitas em missão pedagógica itinerante por todas as cidades de Judá ensinando o Livro da Lei ao povo; o temor do Senhor sobrevém aos reinos ao redor, que não guerreiam contra Judá e trazem tributos generosos.',
    exposition: 'Josafá inaugura um dos projetos de reforma mais luminosos do Antigo Testamento: o investimento massivo na alfabetização bíblica e instrução popular da Lei. O cronista sublinha que o respeito e a segurança geopolítica diante dos povos estrangeiros decorreram da sólida elevação ética e espiritual promovida pelo conhecimento da Palavra.',
    life_application: 'Invista na formação espiritual e no conhecimento prático das Escrituras para a sua família e comunidade. A instrução sólida nos princípios de Deus constrói alicerces inabaláveis de sabedoria, paz e respeito social.',
  },
  {
    book: '2 Crônicas',
    chapter: 18,
    section_order: 1,
    section_title: 'A Aliança Imprudente com Acabe e o Julgamento da Flecha em Ramote-Gileade',
    verse_range: '1-34',
    biblical_text: 'Josafá une-se por afinidade matrimonial com Acabe e aceita guerrear por Ramote-Gileade; exige consultar a Deus perante quatrocentos profetas complacentes; o profeta Micaías revela a verdade desmascarando o espírito de engano da corte e é encarcerado; Acabe tenta ludibriar o combate disfarçando-se enquanto Josafá usa vestes reais; Josafá clama na hora do perigo e Deus o livra, enquanto uma flecha disparada ao acaso fere mortalmente o rei de Israel.',
    exposition: 'O capítulo adverte severamente contra alianças ecumênicas complacentes com lideranças ímpias. A integridade solitária de Micaías contrapõe o perigo da demagogia dos consensos fáceis. O livramento de Josafá em meio à batalha demonstra a providência compassiva que atende ao clamor sincero do piedoso em perigo iminente.',
    life_application: 'Tenha cautela com sociedades, associações e parcerias com propósitos desalinhados dos valores do Reino. Quando estiver em aperto decorrente de más escolhas, clame a Deus com sinceridade, pois Ele é poderoso para livrar e orientar o recomeço.',
  },
  {
    book: '2 Crônicas',
    chapter: 19,
    section_order: 1,
    section_title: 'A Repreensão de Jeú e a Estruturação da Justiça nos Tribunais de Judá',
    verse_range: '1-11',
    biblical_text: 'No retorno seguro a Jerusalém, o profeta Jeú confronta Josafá: \'Ajudarias ao perverso e amarias aqueles que odeiam ao Senhor?\'; Josafá aceita a disciplina sem amargura e viaja pessoalmente pelo país reconduzindo o povo ao Senhor; estabelece juízes em todas as cidades fortificadas exortando-os a julgar com temor reverente, retidão e sem suborno, lembrando que julgam em nome do próprio Deus.',
    exposition: 'Ao contrário de Asa, que encarcerou o profeta que o repreendeu, Josafá acolhe o confronto com humildade e responde transformando a disciplina em reforma estrutural do judiciário nacional. A instrução aos magistrados delineia a ética bíblica do direito: integridade absoluta, imparcialidade e consciência de que a justiça humana atua como delegação sagrada do Criador.',
    life_application: 'Receba correções e repreensões com humildade construtiva, permitindo que a advertência refine o seu caráter. Em qualquer área de liderança ou julgamento moral, atue com retidão, equidade e profundo temor a Deus.',
  },
  {
    book: '2 Crônicas',
    chapter: 20,
    section_order: 1,
    section_title: 'A Invasão das Nações, a Adoração Triunfante e o Louvor no Vale de Beraca',
    verse_range: '1-37',
    biblical_text: 'Uma vasta coalizão de moabitas, amonitas e do monte Seir avança contra Judá; Josafá teme, proclama jejum nacional e lidera uma sublime oração no Templo declarando: \'Não temos força perante esta grande multidão, nem sabemos o que fazer, mas os nossos olhos estão postos em ti\'; o Espírito vem sobre Jaaziel anunciando que a peleja é de Deus; levitas cantores marcham à frente do exército louvando a bondade perpétua do Senhor; os inimigos destroem-se mutuamente e Judá recolhe despojos por três dias no vale de Beraca.',
    exposition: 'O capítulo 20 de 2 Crônicas é uma das narrativas mais impactantes sobre a guerra espiritual da adoração no cânon bíblico. A vulnerabilidade confessada diante de Deus (\'não sabemos o que fazer\') converte o pavor em dependência absoluta. Colocar os músicos louvando antes do embate simbolizou que a fé genuína celebra a intervenção de Deus antes mesmo de ver o desfecho visível.',
    life_application: 'Nos dias de perplexidade e angústia diante de problemas gigantescos, fixe seus olhos no Senhor e erga um cântico sincero de adoração e confiança. A vitória em muitas das batalhas mais difíceis da vida nasce do louvor humilde que reconhece que a peleja pertence a Deus.',
  },
];

// Garante que a tabela e índices existam
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT NOT NULL,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (book = '2 Crônicas' OR book = '2 Crónicas') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '2 Crônicas'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '2 Crônicas' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 2 Crônicas 10 a 20 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 2 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
