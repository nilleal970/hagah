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
    chapter: 1,
    section_order: 1,
    section_title: 'A Integridade em Uz, o Conselho Celeste e a Resignação Santa diante das Perdas',
    verse_range: '1-22',
    biblical_text: 'Jó é apresentado como homem íntegro, reto, temente a Deus e que se desviava do mal na terra de Uz, oferecendo holocaustos contínuos por seus filhos; nos céus, o Adversário insinua que a piedade de Jó decorre apenas da cerca de bênçãos materiais; com permissão divina, quatro mensageiros trazem notícias de perdas imediatas: bois, jumentas, ovelhas, camelos, servos e a morte trágica de todos os filhos num vendaval; Jó rasga o manto, raspa a cabeça, prostra-se em terra e adora: \'O Senhor o deu e o Senhor o tomou; bendito seja o nome do Senhor\'.',
    exposition: 'O prólogo estabelece o cenário do drama sapiencial: o sofrimento do justo não é necessariamente castigo por transgressões pessoais. A adoração de Jó no pó em meio à dor dilacerante desmascara a tese utilitarista do Adversário, provando que a fé autêntica ama e reverencia a Deus por Quem Ele é, e não meramente pelos favores que Ele concede.',
    life_application: 'Não condicione o seu amor e fidelidade a Deus à estabilidade das suas finanças ou circunstâncias favoráveis. Mesmo quando perdas inexplicáveis atingirem a sua caminhada, adore ao Senhor com reverência e confiança na Sua soberania.',
  },
  {
    book: 'Jó',
    chapter: 2,
    section_order: 1,
    section_title: 'A Ferida Maligna da Cabeça aos Pés, a Prova da Esposa e o Silêncio Compassivo dos Amigos',
    verse_range: '1-13',
    biblical_text: 'O Adversário desafia novamente alegando que o homem dá tudo pela sua vida; Deus permite ferir a saúde de Jó poupando-lhe a vida; Jó é acometido de tumores malignos da planta dos pés ao alto da cabeça, sentando-se na cinza e raspando-se com um caco; a esposa sugere: \'Amaldiçoa a Deus e morre\', e Jó repreende: \'Receberemos o bem de Deus e não receberemos também o mal?\'; Elifaz, Bildade e Zofar chegam, rasgam mantos, choram e sentam-se com ele no chão por sete dias e sete noites sem dizer palavra ao verem a imensidão da sua dor.',
    exposition: 'A fidelidade de Jó atinge o teste mais doloroso quando a aflição invade a própria carne e atinge o ambiente conjugal. O silêncio compartilhado dos três amigos nos primeiros sete dias personifica o momento mais nobre da pastoral da dor: diante do sofrimento devastador, a presença silenciosa e solidária é infinitamente superior a teses teológicas precipitadas.',
    life_application: 'Aprenda a exercer empatia respeitosa perante as pessoas que atravessam crises profundas. Saiba acolher com presença e silêncio amigo, em vez de disparar discursos vazios ou cobranças insensíveis a quem está com a alma ferida.',
  },
  {
    book: 'Jó',
    chapter: 3,
    section_order: 1,
    section_title: 'O Lamento da Alma: A Maldição do Dia do Nascimento e o Anseio pelo Repouso do Túmulo',
    verse_range: '1-26',
    biblical_text: 'Após os sete dias de silêncio, Jó abre a boca e amaldiçoa o dia em que nasceu e a noite em que foi concebido; questiona por que não morreu logo ao sair da madre, invejando a quietude dos mortos onde os cansados descansam e os presos repousam sem ouvir a voz do feitor; expressa a agonia de quem anseia pela morte como por tesouros ocultos: \'Porque aquilo que temia me sobreveio, e o que receava me aconteceu\'.',
    exposition: 'O capítulo 3 é a transição abrupta da resignação do prólogo para o clamor visceral da poesia hebraica. Jó não blasfema contra Deus, mas dá voz ao desespero humano legítimo diante da dor paralisante; a linguagem crua e transparente legitima o luto e a honestidade emocional na presença do Criador.',
    life_application: 'Não sufoque nem mascare a sua dor com falsa espiritualidade. Deus acolhe a sinceridade das suas lágrimas e os desabafos da sua fragilidade; expresse seus sentimentos perante o Pai com reverência e transparência.',
  },
  {
    book: 'Jó',
    chapter: 4,
    section_order: 1,
    section_title: 'A Teologia da Retribuição de Elifaz e a Visão Noturna da Fragilidade Humana',
    verse_range: '1-21',
    biblical_text: 'Elifaz de Temã inicia o debate com polidez professoral: lembra que Jó encorajou muitos no passado, mas desfalece ao ser atingido; introduz o axioma dogmático: \'Quem jamais pereceu sendo inocente? Onde foram os retos destruídos?\'; relata uma visão noturna assustadora com arrepio na carne e voz sussurrada afirmando que nenhum mortal pode ser mais justo que o Criador, pois Deus vê falhas até em Seus anjos.',
    exposition: 'Elifaz articula a teologia mecânica da retribuição moral estrita: se Jó sofre tanto, necessariamente cometeu pecados ocultos graves. Embora suas afirmações sobre a transcendência de Deus sejam teologicamente corretas em tese, sua aplicação ao caso concreto de Jó é cruelmente equivocada, confundindo a soberania dos tratos divinos com mero castigo punitivo.',
    life_application: 'Cuidado ao rotular as aflições alheias com diagnósticos simplistas e desprovidos de misericórdia. O sofrimento humano nem sempre é consequência direta de erro pessoal; trate as pessoas com graça e acolhimento.',
  },
  {
    book: 'Jó',
    chapter: 5,
    section_order: 1,
    section_title: 'O Chamado à Submissão, a Chibata da Correção e a Promessa de Restauração Terrena',
    verse_range: '1-27',
    biblical_text: 'Elifaz aconselha Jó a submeter sua causa a Deus; descreve os prodígios divinos que frustram os ardis dos astutos e exaltam os abatidos; profere a clássica reflexão sapiencial: \'Bem-aventurado é o homem a quem Deus disciplina; não desprezes, pois, a correção do Todo-Poderoso\'; promete que Deus ferirá mas sarará, livrando de seis angústias e preservando a tenda em paz, com descendência abundante até a sepultura em boa velhice.',
    exposition: 'A exortação de Elifaz contém verdades poéticas sublimes sobre o caráter formativo e pedagógico da disciplina divina (ecoada em Provérbios 3 e Hebreus 12). Todavia, ao pressupor que a tragédia de Jó é simples disciplina pedagógica por pecados velados, falha em confortar o homem que clama por justiça e compreensão existencial.',
    life_application: 'Reconheça o valor dos aprendizados e da disciplina de Deus para o seu crescimento interior. Contudo, em meio às crises, não se precipite a dar respostas fáceis; mantenha o coração aberto para a ação imprevisível da graça.',
  },
  {
    book: 'Jó',
    chapter: 6,
    section_order: 1,
    section_title: 'A Balança das Aflições, as Flechas do Todo-Poderoso e a Desilusão com os Amigos',
    verse_range: '1-30',
    biblical_text: 'Jó responde pedindo que suas aflições fossem pesadas contra a areia dos mares para justificar seu clamor impetuoso; declara que as flechas do Todo-Poderoso penetraram seu íntimo e que o terror de Deus o assedia; compara a desilusão com os amigos a ribeiros temporários do deserto que secam com o calor exatamente quando as caravanas de Temá e Sabá morrem de sede: \'Vós olhastes para a minha calamidade e temestes\'.',
    exposition: 'Jó confronta a frieza teológica dos amigos com a realidade física insuportável de suas dores. A comovente metáfora do uádi que seca sob o sol denuncia o amigo que se esquiva e censura quando a tragédia exige suporte real, mostrando como o medo da vulnerabilidade alheia frequentemente mascara a falta de amor fraternal genuíno.',
    life_application: 'Seja um amigo confiável que permanece presente nas horas de tempestade e sequidão da vida das pessoas. Não fuja de quem está em crise nem mascare a sua omissão com críticas ou indiferença.',
  },
  {
    book: 'Jó',
    chapter: 7,
    section_order: 1,
    section_title: 'A Vida como Serviço Militar Obrigatório, as Noites de Delírio e a Oração Direta a Deus',
    verse_range: '1-21',
    biblical_text: 'Jó descreve a existência humana como trabalho forçado de diarista que anseia pela sombra; noites de pesadelos angustiantes onde sua carne se cobre de vermes e crostas e seus dias passam mais velozes que a lançadeira do tecelão; vira-se dos amigos diretamente para o Criador: \'Sou eu porventura o mar, ou um monstro marinho, para me pores uma guarda?\'; clama por alívio: \'Por que não perdoas a minha transgressão antes que eu durma no pó?\'.',
    exposition: 'Jó encerra seu primeiro ciclo com uma oração visceral e dramática: o homem ferido recusa debater teorias vazias com os pares humanos e interpela diretamente o Tribunal divino. A ousadia das perguntas (\'Que é o homem para que tanto o engrandeças e sobre ele ponhas o teu coração?\') expressa a fé tenaz que não desiste de dialogar com Deus, mesmo em meio à perplexidade.',
    life_application: 'Dirija as suas angústias, dúvidas e cansaços existenciais diretamente ao Senhor em oração. Deus não Se ofende com a sua honestidade ferida; Ele acolhe o clamor sincero da alma que não desiste de buscar a Sua presença.',
  },
  {
    book: 'Jó',
    chapter: 8,
    section_order: 1,
    section_title: 'O Dogmatismo de Bildade: A Tradição dos Antigos, o Junco sem Água e a Teologia Severa',
    verse_range: '1-22',
    biblical_text: 'Bildade de Suá intervém com agressividade: pergunta até quando Jó falará palavras como vento impetuoso; afirma axiomaticamente que Deus não perverte o direito e que os filhos de Jó morreram porque pecaram contra o Todo-Poderoso; apela para a sabedoria das gerações passadas: pergunta se o junco pode crescer sem lodo ou o papiro sem água; conclui que a esperança do ímpio é como teia de aranha, mas que Deus não rejeita o reto.',
    exposition: 'Bildade personifica a ortodoxia tradicionalista fria e sem compaixão: seu método apoia-se cegamente nas lições dos antepassados (\'pergunta à geração anterior\'). Ao afirmar com crueldade clínica que a morte trágica dos dez filhos de Jó foi punição direta por seus erros, Bildade atenta contra o coração enlutado em nome de uma coerência teológica inflexível.',
    life_application: 'Não utilize a tradição religiosa ou o conhecimento bíblico como espada para ferir e condenar pessoas que já estão quebradas por tragédias. A verdade bíblica deve ser proclamada com amor, sensibilidade e misericórdia profunda.',
  },
  {
    book: 'Jó',
    chapter: 9,
    section_order: 1,
    section_title: 'A Soberba Inacessível, a Falta de um Árbitro e o Clamor por um Juiz Imparcial',
    verse_range: '1-35',
    biblical_text: 'Jó reconhece em tese: \'Como pode o homem ser justo para com Deus?\'; descreve a grandeza assustadora do Criador que remove montes sem que o saibam, estende os céus, faz a Ursa, o Órion e as Plêiades; queixa-se de que não pode responder a um Deus invisível e onipotente que o quebranta com feridas sem causa; solta o grande grito messiânico da alma: \'Não há entre nós um árbitro que ponha a sua mão sobre nós ambos e tire de sobre mim a sua vara\'.',
    exposition: 'O capítulo 9 é o ponto nevrálgico da teologia do livro de Jó: o ser humano finito depara-se com o abismo intransponível entre sua fragilidade terrena e a transcendência cósmica inalcançável de Deus. O clamor por um \'árbitro\' (Mokiaj) que coloque a mão sobre ambos é a mais sublime antecipação profética da necessidade do Mediador encarnado — Jesus Cristo.',
    life_application: 'Agradeça a Deus pelo privilégio incomparável de ter em Jesus Cristo o Mediador perfeito entre Deus e a humanidade. Em momentos de desamparo, você tem acesso livre ao trono da graça por meio dAquele que Se compadece das nossas fraquezas.',
  },
  {
    book: 'Jó',
    chapter: 10,
    section_order: 1,
    section_title: 'A Alma Cansada da Vida: As Mãos que Tecem e o Mistério da Fragilidade Humana',
    verse_range: '1-22',
    biblical_text: 'Jó dá livre curso à sua queixa: suplica a Deus que não o condene sem antes revelar o motivo da contenda; pergunta se agrada ao Criador oprimir a obra de Suas próprias mãos enquanto favorece os ímpios; rememora com lirismo como foi formado: \'Tu me teceste de ossos e tendões, me vestiste de pele e carne, me concedeste vida e misericórdia\'; interroga por que um Deus tão amoroso na gestação agora o caça como a um leão; pede apenas uma breve trégua antes de ir para a terra das trevas.',
    exposition: 'Jó contrapõe a beleza da graça criadora ao mistério da provação presente: o mesmo Deus que moldou o corpo humano com esmero compassivo parece agora observar sua destruição. A força do capítulo reside no recurso à memória da bondade original de Deus como único refúgio seguro em meio ao paradoxo insondável da dor.',
    life_application: 'Apegue-se à certeza de que você é obra amada das mãos de Deus, planejado com cuidado e propósito pelo Pai. Mesmo quando as circunstâncias atuais parecerem contraditórias ou sombrias, lembre-se do amor criador que deu origem à sua existência.',
  },
  {
    book: 'Jó',
    chapter: 11,
    section_order: 1,
    section_title: 'A Acusação Áspera de Zofar: A Multiplicidade da Sabedoria e o Apelo à Retratação',
    verse_range: '1-20',
    biblical_text: 'Zofar de Naamate ataca com exasperação: chama os discursos de Jó de tagarelice cheia de zombaria; deseja que Deus abrisse a boca contra Jó para revelar os segredos da sabedoria, afirmando que Deus exige de Jó menos do que a sua culpa merece; questiona se o homem pode sondar as profundezas do Todo-Poderoso mais altas que os céus e mais profundas que o abismo; exorta Jó a lançar a iniquidade para longe e purificar as mãos para que seu rosto brilhe seguro.',
    exposition: 'Zofar encarna o zelo dogmático mais agressivo e impaciente: chega ao extremo de insinuar que Jó merecia sofrimentos ainda piores por causa de sua soberba. Sua repreensão perde qualquer capacidade curativa porque foi movida pela irritação arrogante e pela presunção de desvendar a mente insondável de Deus para esmagar um irmão vulnerável.',
    life_application: 'Guarde o seu espírito contra a arrogância religiosa que julga e condena as pessoas com impaciência e agressividade. Fale a verdade com mansidão, humildade e respeito, construindo pontes em vez de erguer muralhas.',
  },
  {
    book: 'Jó',
    chapter: 12,
    section_order: 1,
    section_title: 'A Ironia contra os Sábios: O Justo como Tocha Desprezada e a Soberania Absoluta sobre a Natureza',
    verse_range: '1-25',
    biblical_text: 'Jó rebate com fina ironia: \'Na verdade vós sois o povo, e convosco morrerá a sabedoria; mas eu também tenho entendimento como vós\'; queixa-se de que o homem justo e reto tornou-se motivo de riso para o vizinho e tocha desprezada pelos prósperos acomodados; apela para o testemunho da criação: os animais, as aves, a terra e os peixes ensinam que a mão do Senhor governa a vida de tudo o que respira; descreve o poder cósmico que derruba conselheiros, desata cinturões de reis e transtorna nações.',
    exposition: 'Jó desmascara a pretensa superioridade intelectual dos debatedores: os prósperos tendem a desprezar os caídos com arrogância complacente. O apelo à sabedoria natural da criação atesta que a soberania de Deus não cabe nos silogismos simplórios dos amigos, pois o Criador governa tanto a ordem luminosa quanto o caos histórico segundo desígnios inalcançáveis.',
    life_application: 'Não permita que o sucesso circunstancial cegue a sua sensibilidade para com quem atravessa crises e perdas. Reconheça que a soberania e o entendimento pertencem a Deus, e não às fórmulas simplistas criadas pela mente humana.',
  },
  {
    book: 'Jó',
    chapter: 13,
    section_order: 1,
    section_title: 'Os Médicos que não Valem Nada, a Decisão Heróica de Comparecer perante Deus e a Defesa da Verdade',
    verse_range: '1-28',
    biblical_text: 'Jó denuncia os três amigos como \'forjadores de mentiras e médicos que não valem nada\', exortando-os a calarem a boca para parecerem sábios; adverte que Deus os repreenderá se usarem de adulação e argumentos falsos para defendê-lO; proclama sua audaciosa convicção de integridade: \'Ainda que Ele me mate, nEle esperarei; contudo defenderei os meus caminhos diante dEle; também isso será a minha salvação, porque o ímpio não virá perante Ele\'; suplica que Deus afaste a Sua mão para que possam pleitear.',
    exposition: 'A coragem confessional de Jó atinge uma altitude ética incomparável: ele rejeita a bajulação religiosa dos amigos que mentiam a favor de Deus com medo de juízo, ensinando que o Senhor abomina defesas hipócritas. A memorável declaração \'ainda que Ele me mate, nEle esperarei\' é o triunfo supremo da fidelidade que prefere morrer diante da face de Deus a viver em falsidade moral.',
    life_application: 'Mantenha a sua integridade e sinceridade diante de Deus a todo custo. Não viva de máscaras ou bajulações religiosas vazias; deposite a sua esperança no Senhor com autenticidade radical, sabendo que a sinceridade do justo é honrada pelo céu.',
  },
  {
    book: 'Jó',
    chapter: 14,
    section_order: 1,
    section_title: 'O Homem Nascido de Mulher, a Esperança para a Árvore Cortada e o Anseio pela Renovação',
    verse_range: '1-22',
    biblical_text: 'Jó reflete sobre a brevidade e aflição da existência humana: \'O homem nascido de mulher é de poucos dias e farto de inquietação; sai como a flor e murcha; foge como a sombra e não permanece\'; compara o destino humano à árvore: mesmo que seja cortada e sua raiz envelheça no pó, ao cheiro das águas brotará novamente, enquanto o homem morre e para onde vai?; solta a inquietante pergunta que ecoará pelos séculos: \'Morrendo o homem, porventura tornará a viver?\'; encerra ansiando pelo dia em que Deus chamará e terá saudade da obra de Suas mãos.',
    exposition: 'O encerramento do primeiro ciclo de discursos confronta o mistério da mortalidade. A antítese poética entre a árvore renovada pela seiva e o ser humano sepultado dá voz à maior pergunta da história humana (\'tornará a viver?\'), apontando para o anseio universal por ressurreição que seria plenamente respondido na vitória de Cristo sobre a sepultura.',
    life_application: 'Reconheça a brevidade da vida presente e coloque a sua esperança eterna nas mãos do Redentor. Mesmo diante da aparente finitude da morte, confie que Deus guarda a memória dos Seus filhos e que a esperança da ressurreição em Cristo jamais se apagará.',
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

console.log(`\n🎉 Seed de Jó 1 a 14 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Jó: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Jó: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
