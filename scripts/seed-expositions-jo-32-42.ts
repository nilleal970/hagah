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
    book: 'Jó',
    chapter: 32,
    section_order: 1,
    section_title: 'A Indignação do Jovem Eliú: O Silêncio Quebrado e a Sabedoria pelo Espírito',
    verse_range: '1-22',
    biblical_text: 'Cessado o debate dos três amigos com Jó por este manter-se justo aos próprios olhos, acende-se a ira de Eliú, filho de Baraquel, o buzita; indigna-se contra Jó por justificar-se a si mesmo mais do que a Deus, e contra os três anciãos por condenarem Jó sem encontrarem resposta; esperou por ser mais jovem, mas declara que a idade avançada nem sempre confere entendimento, pois é o Espírito de Deus no homem que concede sabedoria; afirma estar cheio de palavras como odre novo pronto para arrebentar.',
    exposition: 'Eliú entra como uma voz intermediária e de transição entre o impasse dos homens e a teofania de Javé. Ao quebrar a deferência cultural aos anciãos, ele estabelece que a verdadeira percepção teológica não é privilégio cronológico da idade, mas dom comunicável do Espírito Santo, denunciando a falha ética dos amigos que recorreram à condenação vazia por falta de argumentos consistentes.',
    life_application: 'Busque a sabedoria que procede do Espírito de Deus, e não apenas o acúmulo de tradições ou argumentos humanos vazios. Fale com respeito, coragem e zelo pela honra do Criador, rejeitando bajulações ou juízos precipitados.',
  },
  {
    book: 'Jó',
    chapter: 33,
    section_order: 1,
    section_title: 'A Pedagogia do Sofrimento: A Voz de Deus em Sonhos e o Resgate da Cova pelo Mediador',
    verse_range: '1-33',
    biblical_text: 'Eliú dirige-se nominalmente a Jó como ser humano de barro igual a ele, convidando-o ao debate sem ameaças; refuta a alegação de Jó de inocência absoluta contra um Deus hostil; expõe que Deus fala de muitas maneiras — por visões noturnas para desviar o homem do orgulho e por dores atrozes no leito que tiram o apetite; apresenta a figura sublime do Anjo Mediador, um entre mil, que intercede pelo homem dizendo: \'Livra-o para que não desça à cova; achei resgate!\'; a carne do homem rejuvenesce e ele canta perante o povo.',
    exposition: 'Eliú eleva o debate ao redefinir a dor: o sofrimento não é necessariamente punição retributiva por pecados passados, mas instrumento pedagógico e preventivo da graça para desarmar a soberba e preservar a vida do abismo. A menção ao \'Anjo Intérprete/Mediador\' com o preço do resgate prefigura a mediação redentora que liberta o pecador da morte e restaura a comunhão pacífica com Deus.',
    life_application: 'Enxergue os momentos de provação como oportunidades de crescimento interior e aperfeiçoamento da alma. Valorize o socorro do Mediador divino que intercede por você e transforma aflições em testemunhos vivos de restauração e louvor.',
  },
  {
    book: 'Jó',
    chapter: 34,
    section_order: 1,
    section_title: 'A Imparcialidade do Juiz Supremo: A Soberania Inabalável que não Comete Iniquidade',
    verse_range: '1-37',
    biblical_text: 'Eliú convoca os homens sábios a provarem as palavras como o paladar prova a comida; confronta a afirmação de Jó de que não há proveito em agradar a Deus; proclama solenemente: \'Longe de Deus esteja a iniquidade, e do Todo-Poderoso a perversidade!\'; afirma que Deus não perverte o direito, não Se deixa subornar por príncipes nem favorece o rico contra o pobre, pois todos são obras de Suas mãos; se Deus retirasse para Si o Seu espírito e o Seu fôlego, toda a carne pereceria juntamente e o homem voltaria ao pó.',
    exposition: 'O capítulo 34 defende a justiça essencial de Deus como fundamento da própria ordem da criação: um Criador que comete injustiça desintegraria o próprio cosmos. Eliú repreende Jó por usar palavras impetuosas que resvalam na rebeldia, lembrando que a sobrevivência contínua de todo ser vivente depende a cada segundo do alento misericordioso sustentado pelas mãos de Deus.',
    life_application: 'Descanse na absoluta retidão e justiça de Deus. Mesmo quando os acontecimentos parecerem confusos à sua mente finita, confie que o Senhor dos céus e da terra não comete falhas e governa tudo com perfeição.',
  },
  {
    book: 'Jó',
    chapter: 35,
    section_order: 1,
    section_title: 'O Alcance das Ações Humanas: O Cântico na Noite e a Esperança que Aguarda em Silêncio',
    verse_range: '1-16',
    biblical_text: 'Eliú rebate o questionamento se a retidão traz vantagens a Deus: convida Jó a olhar para as alturas e contemplar as nuvens mais altas que ele; explica que o pecado humano não fere a Deus, nem a justiça do homem enriquece o Criador; a iniquidade e a retidão afetam os seres humanos semelhantes; denuncia que muitos clamam sob opressão como animais feridos, mas ninguém pergunta: \'Onde está Deus, o meu Criador, que inspira cânticos de louvor na noite?\'; exorta Jó a esperar pelo juízo em silêncio reverente.',
    exposition: 'Eliú desmonta a falsa ideia de que o ser humano pode colocar Deus em dívida: as nossas virtudes éticas abençoam o próximo, mas a soberania divina permanece transcendente e incondicionada. A expressão comovente sobre o Deus \'que inspira cânticos na noite\' revela a fonte da verdadeira oração de fé: não o mero grito de alívio físico, mas a busca pelo Criador mesmo nas madrugadas mais escuras.',
    life_application: 'Não procure a Deus apenas para obter alívio rápido de problemas e dores. Busque a presença do Pai com o desejo autêntico de conhecê-lO e adorá-lO, permitindo que Ele coloque cânticos de esperança e paz nas suas noites mais difíceis.',
  },
  {
    book: 'Jó',
    chapter: 36,
    section_order: 1,
    section_title: 'A Majestade Pedagógica de Deus: A Disciplina nos Grilhões e o Trovão da Tempestade',
    verse_range: '1-33',
    biblical_text: 'Eliú pede paciência para falar mais em favor de Deus; afirma que Deus é grande em força e sabedoria, mas não despreza a ninguém; se os reis ou homens justos são presos em grilhões e laços de aflição, Deus o faz para lhes abrir os ouvidos à disciplina moral e afastá-los do erro; adverte Jó contra a ira que seduz ao escárnio e contra a preferência pela iniquidade em vez da submissão; contempla o céu onde Deus recolhe gotas de água em nuvens grossas e anuncia a tempestade com o estrondo do Seu pavilhão de relâmpagos.',
    exposition: 'O capítulo une teologia pastoral a uma sublime teologia da natureza. Eliú apresenta Deus como o Mestre supremo dos seres humanos, cuja aflição serve como escola formativa para aprofundar a visão moral. Os versículos finais funcionam como prelúdio cinematográfico: enquanto Eliú descreve nuvens carregadas e trovões ecoando no horizonte, a tempestade cósmica real aproxima-se do acampamento.',
    life_application: 'Aprenda as lições preciosas que Deus ensina em tempos de aperto e disciplina. Guarde seu coração contra o ressentimento e a amargura, contemplando a majestade do Criador que governa as tempestades da vida.',
  },
  {
    book: 'Jó',
    chapter: 37,
    section_order: 1,
    section_title: 'O Pavor da Trovoada Cósmica: O Gelo, o Vento do Sul e o Esplendor Terrível do Todo-Poderoso',
    verse_range: '1-24',
    biblical_text: 'O coração de Eliú estremece e salta do peito ao ouvir a voz de trovão de Deus sob os céus; descreve a neve que cai sobre a terra, a chuva torrencial que paralisa as mãos dos homens para que conheçam Suas obras, as feras recolhidas às cavernas, o sopro que congela as águas em gelo e o vento que limpa o firmamento; conclui atônito: \'O Todo-Poderoso, não o podemos alcançar; grande é em poder, mas a ninguém oprime em juízo e plenitude de justiça; temam-no, pois, os homens; Ele não olha para os que são sábios aos próprios olhos\'.',
    exposition: 'O último discurso de Eliú culmina no deslumbre diante do poder de Deus nas forças meteorológicas. A paralisia do trabalho humano perante a neve e a tempestade recorda os limites radicais do controle humano sobre o mundo natural. Com a frase \'o Todo-Poderoso, não o podemos alcançar\', os discursos humanos esgotam-se e o palco silencia-se por completo.',
    life_application: 'Reconheça a soberania de Deus que atua com poder incomparável em todo o universo. Renuncie à presunção de se achar sábio aos próprios olhos e curve-se com reverência e temor sincero perante a grandeza do Senhor.',
  },
  {
    book: 'Jó',
    chapter: 38,
    section_order: 1,
    section_title: 'O Senhor Responde do Redemoinho: Os Alicerces da Terra, o Cântico das Estrelas e o Mar Enfaixado',
    verse_range: '1-41',
    biblical_text: 'O Senhor quebra o longo silêncio e responde a Jó do meio de um redemoinho: \'Quem é este que obscurece o conselho com palavras sem conhecimento? Cinge agora os teus lombos como homem; perguntar-te-ei, e tu me ensinarás\'; questiona onde estava Jó quando foram lançados os fundamentos da terra, enquanto as estrelas da alva juntas cantavam e os filhos de Deus rejubilavam; interroga quem fechou o mar com portas e faixas de nuvens escuras dizendo \'até aqui virás e não além\', quem ordenou a alvorada, quem conhece os depósitos da neve e a influência das Plêiades e os laços do Órion.',
    exposition: 'A teofania de Javé é o clímax de toda a revelação sapiencial: Deus não desce com explicações jurídicas ou justificações morais perante o tribunal de Jó, mas expande a visão do homem para a magnitude assustadora da criação. O Criador que enfaixa o mar indômito como um recém-nascido e orquestra as constelações governa a realidade cósmica com uma sabedoria que transcende infinitamente a capacidade de julgamento da mente humana.',
    life_application: 'Não tente enquadrar Deus nas limitações das suas expectativas humanas ou exigir explicações para tudo o que acontece. Descanse no poder do Criador que governa as estrelas e sustenta o universo, sabendo que a sua vida está guardada em Suas mãos.',
  },
  {
    book: 'Jó',
    chapter: 39,
    section_order: 1,
    section_title: 'A Liberdade dos Animais Selvagens: As Cabras dos Penhascos, o Asno Solto e o Voo do Gavião',
    verse_range: '1-30',
    biblical_text: 'Deus continua o interrogatório através do reino animal: indaga se Jó sabe o tempo do parto das cabras montesas e das corças nos rochedos; quem soltou o jumento selvagem para viver livre nos desertos desprezando o clamor da cidade e os gritos do feitor; se o boi selvagem aceitará arar nos sulcos do campo; descreve as asas alegres do avestruz que esquece seus ovos no pó mas ri do cavalo e do cavaleiro; o cavalo de guerra que fareja a batalha e escarva o vale sem medo; e a águia que faz seu ninho no cume dos penhascos por Sua ordem.',
    exposition: 'A zoologia sagrada de Jó 39 revela um mundo que não gira em torno da utilidade utilitarista humana: Deus cuida com carinho e alegria de animais selvagens nos desertos e montanhas inóspitas, onde nenhum ser humano jamais habita. Se o Criador sustenta com perfeição e liberdade criaturas que não produzem nada para a economia do homem, Sua providência sobre a vida dos justos é infinitamente zelosa e sábia.',
    life_application: 'Abandone a ilusão de que tudo no mundo deve girar em torno das suas conveniências imediatas. Confie na providência de Deus, que cuida até das criaturas mais escondidas da natureza e jamais desampara os Seus filhos.',
  },
  {
    book: 'Jó',
    chapter: 40,
    section_order: 1,
    section_title: 'A Mão Posta sobre a Boca, o Desafio da Justiça Própria e a Força Colossal de Beemote',
    verse_range: '1-24',
    biblical_text: 'O Senhor interpela Jó: \'Aquele que contende com o Todo-Poderoso poderá repreendê-lo?\'; Jó responde com profundo quebrantamento: \'Eis que sou vil; que te responderia eu? Ponho a mão sobre a minha boca; falei uma vez e não responderei; sim, duas vezes, mas não prosseguirei\'; Deus responde novamente do redemoinho desafiando Jó a descer a sua própria justiça e humilhar os soberbos com os olhos se for capaz; em seguida apresenta Beemote, monstro criado com ele que come erva como o boi, cujos ossos são como tubos de bronze e cujos músculos das coxas são entretecidos.',
    exposition: 'A primeira resposta de Jó é o início da sua cura interior: ele emudece diante do vislumbre da santidade de Deus, colocando a mão sobre a boca. Deus o desafia a assumir o governo moral do universo se quiser condenar a providência divina para justificar a si mesmo. A introdução de Beemote ilustra o poder primal sob o controle soberano do Criador, mostrando que até as forças mais temíveis da natureza curvam-se ao Seu desígnio.',
    life_application: 'Saiba a hora de calar e guardar silêncio reverente diante da santidade e soberania de Deus. Não tente justificar a si mesmo culpando ao Senhor; curve-se com humildade e reconheça a grandeza do Pai.',
  },
  {
    book: 'Jó',
    chapter: 41,
    section_order: 1,
    section_title: 'O Terrível Leviatã: O Escudo Impenetrável, os Olhos como a Alva e a Soberania Absoluta de Deus',
    verse_range: '1-34',
    biblical_text: 'Deus desafia Jó a pescar Leviatã com anzol ou amarrar sua língua com corda; questiona se fará dele um animal doméstico de brinquedo para donzelas; descreve seu couraçado impenetrável de escamas coladas, os dentes aterrorizantes ao redor da boca, o hálito de carvões acesos, as faíscas que saem de suas narinas e seus olhos semelhantes às pálpebras da alvorada; ferro para ele é palha e bronze é pau podre; faz o abismo ferver como panela e olha com desprezo para tudo o que é alto, sendo rei sobre todos os filhos da soberba.',
    exposition: 'Leviatã representa a personificação suprema das forças aterradoras e caóticas que o ser humano é totalmente incapaz de domar ou subjugar. A mensagem teológica de Deus é contundente: se Jó não pode encarar Leviatã, como ousará contender com o Criador que o formou? Se Deus governa e brinca com o monstro marinho mais terrível, Ele também tem sob controle absoluto todo o caos, a dor e o mal que afligem o mundo.',
    life_application: 'Não se desespere diante de problemas, adversidades ou poderes que pareçam gigantescos e invencíveis para as suas forças. O Senhor reina com autoridade suprema sobre todas as coisas; coloque o seu temor unicamente nas mãos de Deus.',
  },
  {
    book: 'Jó',
    chapter: 42,
    section_order: 1,
    section_title: 'O Encontro Face a Face: Os Olhos que Veem a Deus, a Intercessão pelos Amigos e a Restituição em Dobro',
    verse_range: '1-17',
    biblical_text: 'Jó declara com sublime quebrantamento: \'Bem sei que tudo podes, e que nenhum dos teus planos pode ser frustrado... Eu te conhecia só de ouvir falar, mas agora os meus olhos te veem; pelo que me abomino e me arrependo no pó e na cinza\'; Deus repreende duramente Elifaz e os amigos por não falarem o que era reto como Seu servo Jó; ordena-lhes que levem sete novilhos e sete carneiros para que Jó ore por eles como sacerdote para não serem punidos; quando Jó ora pelos amigos, o Senhor vira o seu cativeiro e restitui em dobro tudo o que possuía; morre Jó velho e farto de dias.',
    exposition: 'O desfecho do livro de Jó é o ápice da teologia bíblica: o drama não termina com explicações conceituais sobre o sofrimento, mas com um encontro pessoal e transformador com o próprio Deus (\'agora os meus olhos te veem\'). A exigência de que Jó intercedesse em favor dos próprios acusadores para que fossem perdoados coroa o triunfo ético e sacerdotal do sofredor justo. A restauração em dobro sela a certeza de que a fidelidade a Deus nunca é vã.',
    life_application: 'Perdoe e interceda de coração por aqueles que o feriram, acusaram ou incompreenderam nas suas horas mais difíceis. Quando você liberta o perdão e ora pelo próximo, Deus remove o cativeiro da sua alma, cura suas feridas e abre portas para uma estação de paz, restauração e abundância espiritual.',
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
  WHERE book = 'Jó' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Jó'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Jó' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Jó 32 a 42 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Jó: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Jó: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
