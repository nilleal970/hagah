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
    book: 'Salmos',
    chapter: 42,
    section_order: 1,
    section_title: 'A Sede da Alma pela Presença: A Corsa que Brama e o Cântico nas Noites de Aflição',
    verse_range: '1-11',
    biblical_text: 'O poeta expressa anseio ardente por Deus comparando sua alma à corsa sedenta que suspira pelas correntes de água; chora dia e noite sob as provocações daqueles que questionam onde está o seu Deus; recorda com nostalgia os tempos em que guiava multidões em festa ao santuário; em meio ao abismo de ondas que passam sobre sua cabeça, dialoga consigo mesmo repreendendo o desânimo e conclamando sua alma a esperar no Deus que é o auxílio da sua face.',
    exposition: 'O Salmo 42 inaugura a coleção dos filhos de Corá e o Livro II do Saltério com o diagnóstico tocante da sede existencial por Deus. O refrão que interroga a própria alma (\'Por que estás abatida, ó minha alma?\') demonstra a disciplina da autorreflexão bíblica, onde o crente prega a verdade divina a si mesmo para superar o desânimo emocional gerado pela saudade do culto.',
    life_application: 'Quando sentir a alma cansada ou passar por períodos de aridez espiritual, não se isole no lamento. Pregue a si mesmo as promessas de Deus e renove a sua esperança, sabendo que o Senhor continua sendo o refúgio fiel da sua vida.',
  },
  {
    book: 'Salmos',
    chapter: 43,
    section_order: 1,
    section_title: 'O Envio da Luz e da Verdade: O Resgate do Homem Fraudulento e o Altar da Alegria',
    verse_range: '1-5',
    biblical_text: 'O salmista suplica que Deus julgue a sua causa e o livre de gente ímpar e enganadora; questiona por que caminha em luto sob a opressão adversária; roga com fervor pelo envio da luz e da verdade divinas para que o guiem e o conduzam de volta ao monte santo e aos tabernáculos sagrados; promete aproximar-se do altar de Deus para louvá-lo com harpa com exultante alegria; renova a exortação para que sua alma espere com serenidade no Senhor.',
    exposition: 'Complemento poético direto do Salmo 42, o Salmo 43 sintetiza os dois grandes emissários celestes da libertação: \'a luz\' que dissipa trevas de confusão e \'a verdade\' que desmonta mentiras e acusações fraudulentas. A meta suprema da oração não é mero escape de perigos, mas o reencontro jubilante com o altar da adoração.',
    life_application: 'Peça diariamente a luz e a verdade de Deus para orientar suas decisões e afastar falsidades. Busque na presença do Senhor a fonte principal da sua alegria e renove a sua confiança mesmo em dias de oposição.',
  },
  {
    book: 'Salmos',
    chapter: 44,
    section_order: 1,
    section_title: 'A Memória das Vitórias do Passado e a Perplexidade da Derrota Presente do Povo',
    verse_range: '1-26',
    biblical_text: 'A congregação rememora como Deus expulsou povos pagãos e plantou os antepassados na terra pela força de Sua destra, e não por espadas humanas; contrasta essa glória passada com a humilhação do momento presente, onde o exército foi desbaratado e espalhado entre nações; alega fidelidade ao pacto sem desvio idolátrico e questiona por que sofrem como ovelhas para o matadouro; encerra clamando para que o Senhor desperte e os resgate por amor da Sua misericórdia.',
    exposition: 'O Salmo 44 é o mais contundente lamento comunitário de inocência coletiva do Saltério: o povo sofre derrotas não por apostasia disciplinar, mas por fidelidade vocacional ao pacto (ecoado por Paulo em Romanos 8). O clamor ousado para que Deus \'desperte\' expressa a coragem reverente de quem se apoia exclusivamente no amor leal de Javé perante a dor do mistério histórico.',
    life_application: 'Não encare todas as adversidades ou incompreensões como castigo por erros pessoais. Permaneça fiel aos princípios de Deus mesmo sob ventos contrários, descansando na misericórdia inabalável do Pai que sustenta a sua vida.',
  },
  {
    book: 'Salmos',
    chapter: 45,
    section_order: 1,
    section_title: 'O Epitalâmio Real: A Beleza do Monarca Ungido, o Cetro de Equidade e a Noiva com Trajes de Ofir',
    verse_range: '1-17',
    biblical_text: 'O coração do poeta transborda em nobre poesia dedicada ao Rei; exalta o soberano mais formoso que os filhos dos homens, em cujos lábios há graça e cuja espada cavalga pela causa da verdade e da justiça; celebra seu trono eterno firmado na retidão e o óleo de alegria derramado sobre Ele; descreve a corte com a noiva vestida de ouro fino de Ofir em vestes recamadas, exortando-a a esquecer a casa paterna para reverenciar o Rei, celebrando descendência perpétua.',
    exposition: 'O Salmo 45 é um cântico nupcial régio que a tradição bíblica e o Novo Testamento (Hebreus 1) consagram como profecia da realeza eterna do Messias e de Sua comunhão íntima com o povo redimido. O governo retratado distingue-se pela união indissolúvel entre beleza moral, defesa corajosa da verdade e justiça distributiva equitativa.',
    life_application: 'Honre a Cristo com afeição sincera e dedicação total. Deixe para trás apegos que prejudicam a sua caminhada espiritual e viva com dignidade e alegria sob o senhorio do Rei de amor e paz.',
  },
  {
    book: 'Salmos',
    chapter: 46,
    section_order: 1,
    section_title: 'O Refúgio e a Fortaleza Presente: A Cidade que Não se Abala e a Cessação das Guerras',
    verse_range: '1-11',
    biblical_text: 'O hino proclama que Deus é nosso refúgio, fortaleza e socorro bem presente na tribulação, de modo que não temeremos mesmo que a terra se transtorne e os montes despenhem no coração dos mares; fala do rio cujas correntes alegram a cidade de Deus, o santuário inviolável onde Deus habita desde a aurora; as nações enfurecem-se, mas o Criador levanta a Sua voz e a terra se derrete; convida a contemplar as obras do Senhor que quebra arcos, despedaça lanças e queima carros no fogo, ordenando: \'Aquietai-vos e sabei que eu sou Deus\'.',
    exposition: 'O Salmo 46 fundamenta a teologia da segurança cósmica na soberania inabalável de Javé (inspirando a composição de \'Castelo Forte\'). A ordem \'aquietai-vos\' (harpu) não é mero silêncio passivo, mas um comando de rendição bélica para que a humanidade cesse suas agitações arrogantes e reconheça a supremacia salvífica de Deus sobre o mundo.',
    life_application: 'Aquiete a ansiedade e descanse a sua mente nas horas de crise ou instabilidade. Confie no poder soberano de Deus, que desmonta forças opressoras e estabelece a verdadeira paz para os Seus filhos.',
  },
  {
    book: 'Salmos',
    chapter: 47,
    section_order: 1,
    section_title: 'O Cântico da Vitória Universal: O Aplauso dos Povos e a Subida do Rei com Brado de Júbilo',
    verse_range: '1-9',
    biblical_text: 'Todos os povos são conclamados a bater palmas e aclamar a Deus com vozes de júbilo festivo; o Senhor Altíssimo é temível e Rei soberano sobre toda a extensão da terra, que subjuga nações sob Seus pés e escolhe a herança de Jacó; Deus sobe entre aclamações e trombetas festivas; o salmista convida a congregação a cantar louvores com inteligência e arte, proclamando que o Senhor reina sobre os tronos sagrados e congrega príncipes estrangeiros como Seu próprio povo.',
    exposition: 'O Salmo 47 celebra a entronização cósmica de Deus sobre todas as nações da terra. A convocação para cantar louvores \'com inteligência\' (maskil) ensina que a verdadeira adoração bíblica conjuga emoção vibrante e reverente reflexão teológica sobre a vitória definitiva do Reino divino sobre as forças gentílicas.',
    life_application: 'Exalte a Deus com gratidão, inteligência e alegria vibrante. Reconheça que a soberania do Senhor ultrapassa barreiras culturais e governa a história humana com propósito e justiça.',
  },
  {
    book: 'Salmos',
    chapter: 48,
    section_order: 1,
    section_title: 'A Beleza do Monte Sião: O Pavor dos Reis Terrenos e o Guia até a Morte',
    verse_range: '1-14',
    biblical_text: 'Grande é o Senhor e mui digno de louvor na cidade do nosso Deus, no Seu santo monte; o monte Sião é exaltado pela sua formosura e alegria de toda a terra; reis da terra reuniram-se contra ela, mas ao contemplarem sua glória foram tomados de pavor, tremores e dores como de parto, fugindo como naus de Társis desfeitas pelo vento leste; os fiéis meditam na misericórdia de Deus dentro do santuário, inspecionando suas torres e baluartes para contar às gerações futuras que este Deus será nosso guia até a morte.',
    exposition: 'O poema é o ápice dos Cânticos de Sião, destacando que a grandeza de Jerusalém não repousava na invulnerabilidade arquitetônica de suas muralhas, mas na presença habita do Deus vivo em suas fortalezas. A contemplação das defesas santas serve como catequese pública para educar a próxima geração na fidelidade divina contínua.',
    life_application: 'Transmita às futuras gerações o testemunho das vitórias e da proteção de Deus na sua história. Confie que o Senhor guiará com sabedoria e fidelidade cada etapa da sua jornada terrena.',
  },
  {
    book: 'Salmos',
    chapter: 49,
    section_order: 1,
    section_title: 'A Vaidade do Acúmulo de Riquezas: O Resgate da Alma e o Fim Comum perante o Túmulo',
    verse_range: '1-20',
    biblical_text: 'O poema sapiencial convoca ricos e pobres de todos os povos a ouvirem parábolas com harpa; adverte contra o temor perante a opressão dos que confiam em suas abundâncias, lembrando que nenhum homem pode de forma alguma resgatar o irmão ou pagar a Deus o preço da sua redenção corporal para viver perpetuamente; sábios e tolos morrem igualmente, deixando seus bens a outrem mesmo que deem seus próprios nomes a terras; o homem em honra sem entendimento assemelha-se aos animais que perecem, mas Deus resgatará a alma do salmista do poder da cova.',
    exposition: 'O Salmo 49 trata do enigma sapiencial do poder econômico e da mortalidade universal: o dinheiro humano revela sua impotência ontológica diante do abismo da morte. A afirmação graciosa \'Deus remirá a minha alma do poder da sepultura\' antecipa a redenção espiritual e eterna, contrastando a ilusão patrimonial dos soberbos com a esperança sólida do justo.',
    life_application: 'Não coloque a sua esperança nem meça o seu valor pelas posses materiais acumuladas. Busque a verdadeira riqueza espiritual diante de Deus e viva com entendimento ético, cuidando do destino eterno da sua alma.',
  },
  {
    book: 'Salmos',
    chapter: 50,
    section_order: 1,
    section_title: 'O Tribunal de Asafe no Sinai: O Deus que Não se Cala e o Sacrifício de Gratidão',
    verse_range: '1-23',
    biblical_text: 'O Deus poderoso, o Senhor, fala e convoca a terra desde o nascente até o poente; resplandece desde Sião e vem acompanhado de fogo devorador e tempestade para julgar o Seu próprio povo da aliança; declara que não necessita de novilhos ou bodes dos currais, pois dEle são todas as feras da floresta e o gado sobre milhares de outeiros; reprova o hipócrita que recita leis mas compactua com ladrões e adúlteros difamando o próprio irmão; encerra ensinando que o verdadeiro sacrifício honroso é a gratidão sincera e o ordenar reto dos caminhos.',
    exposition: 'Primeiro salmo atribuído a Asafe, o Salmo 50 é uma liturgia profética de julgamento da hipocrisia litúrgica formalista. Deus desconstrói o erro pagão de supor que o Criador depende de oferendas materiais para sobreviver, estabelecendo que a verdadeira adoração apoia-se em ações de graças sinceras e conduta ética irrepreensível.',
    life_application: 'Não ofereça a Deus uma espiritualidade de aparências enquanto tolera práticas desonestas em segredo. Ofereça sacrifícios sinceros de gratidão, viva com retidão e honre a Palavra em todas as suas relações cotidianas.',
  },
  {
    book: 'Salmos',
    chapter: 51,
    section_order: 1,
    section_title: 'O Clamor Penitencial de Davi: As Lágrimas de Natã, o Coração Puro e o Espírito Inabalável',
    verse_range: '1-19',
    biblical_text: 'Davi clama por misericórdia perante a multidão das ternas compaixões divinas após a confrontação profética de Natã sobre o adultério com Bate-Seba e a morte de Urias; pede lavagem integral da iniquidade e purificação com hissopo para ficar mais alvo que a neve; reconhece que pecou prioritariamente contra Deus; suplica que o Senhor não retire dele o Seu Espírito Santo nem o lance fora da Sua presença; pede a criação de um coração puro e a renovação de um espírito inabalável, prometendo ensinar caminhos aos transgressores; encerra declarando que o sacrifício aceitável é o coração quebrantado e contrito.',
    exposition: 'O Salmo 51 é o ápice teológico de todos os salmos penitenciais da Escritura. O vocábulo utilizado para a criação do coração puro (bara\') é o mesmo de Gênesis 1, ensinando que a restauração de uma consciência manchada pelo pecado não requer mero polimento moral humano, mas um ato de recriação sobrenatural soberana operada pela graça de Deus.',
    life_application: 'Quando falhar moralmente, corra para a presença de Deus em vez de fugir dEle. Confesse seus erros com honestidade e quebrantamento sincero, pedindo ao Senhor um coração puro e um espírito restaurado para recomeçar em novidade de vida.',
  },
  {
    book: 'Salmos',
    chapter: 52,
    section_order: 1,
    section_title: 'O Escárnio de Doegue, o Edomita: A Língua Afiada como Navalha e a Oliveira Verdejante',
    verse_range: '1-9',
    biblical_text: 'Davi confronta o homem prepotente que se gaba da maldade enquanto a bondade de Deus dura para sempre; denuncia a língua do traidor que trama destruição como navalha afiada, amando a mentira mais do que falar a retidão; afirma que Deus o destruirá para sempre, arrancando-o da sua tenda e extirpando-o da terra dos viventes; o justo verá com temor e rirá daquele que colocou sua fortaleza na riqueza em vez de Deus; encerra afirmando ser como oliveira verdejante na Casa de Deus, confiando na misericórdia eterna.',
    exposition: 'Composto após a delação cruel de Doegue que provocou o massacre dos sacerdotes em Nobe, o Salmo 52 contrapõe o cinismo sanguinário do alcagüete à solidez do justo abrigado na presença de Javé. A metáfora da \'oliveira verdejante\' expressa longevidade produtiva e frescor perene enraizado na confiança incondicional no favor de Deus.',
    life_application: 'Não se sinta seduzido a usar de maledicência ou puxar o tapete alheio para alcançar vantagens temporárias. Cultive uma conduta frutífera e pacífica como a oliveira, ancorando sua segurança unicamente na fidelidade permanente do Senhor.',
  },
  {
    book: 'Salmos',
    chapter: 53,
    section_order: 1,
    section_title: 'O Diagnóstico da Corrupção Prática: O Pavor dos Perversos e a Esperança de Sião',
    verse_range: '1-6',
    biblical_text: 'O néscio declara em seu íntimo que não há Deus; corrompem-se e praticam iniquidades abomináveis sem que ninguém faça o bem; dos céus Deus contempla os filhos dos homens para ver se há algum com entendimento que busque ao Criador, mas todos se extraviaram e se tornaram corrompidos; os obreiros do mal devoram o povo como pão e não invocam a Deus, sendo tomados de grande pavor onde não havia temor exterior; os ossos dos acampados contra o justo são dispersos; o salmista anseia pela libertação jubilosa de Israel.',
    exposition: 'Variação eloísta do Salmo 14, o Salmo 53 intensifica a nota do terror psicológico repentino que invade o coração dos opressores quando a presença santa de Deus confronta o ateísmo prático. O esfarelamento das certezas humanas perversas reafirma a soberania do Juiz que preserva o Seu povo remanescente.',
    life_application: 'Mantenha a sua vida sob a consciência de que os olhos de Deus sondam todos os pensamentos e motivações. Viva de maneira que agrade ao Pai em público e em particular, fugindo da insensatez do egoísmo.',
  },
  {
    book: 'Salmos',
    chapter: 54,
    section_order: 1,
    section_title: 'A Traição dos Zifeus: O Socorro no Nome Divino e a Oferta Voluntária de Gratidão',
    verse_range: '1-7',
    biblical_text: 'Davi roga salvação pelo nome do Senhor e reivindicação pelo Seu poder, quando homens de Zife o delataram a Saul nas colinas; relata que estrangeiros violentos se levantaram contra a sua vida sem colocarem Deus diante dos olhos; confessa com fé que Deus é o seu auxílio presente e quem sustenta a sua alma; o mal recairá sobre os inimigos pela fidelidade divina; encerra prometendo oferecer sacrifícios voluntários e louvar o bom nome do Senhor que o livrou de todas as angústias.',
    exposition: 'O Salmo 54 nasce do drama da delação vizinha: compatriotas de Judá entregaram o esconderijo do fugitivo. A oração apoia-se no valor absoluto do \'Nome\' como expressão da autoridade e integridade do caráter de Javé, demonstrando que a oferta voluntária (nedavah) brota da gratidão antecipada da fé que já contempla o livramento realizado.',
    life_application: 'Apresente suas aflições a Deus quando se sentir traído ou desamparado por pessoas próximas. Invoque o auxílio divino com serenidade e dedique sua vida em gratidão voluntária pelo cuidado e proteção contínuos do Senhor.',
  },
  {
    book: 'Salmos',
    chapter: 55,
    section_order: 1,
    section_title: 'O Amargo Veneno da Traição do Amigo Íntimo: O Anseio pelas Asas de Pomba e a Carga Entregue a Deus',
    verse_range: '1-23',
    biblical_text: 'Davi desabafa sob perturbação e terrores de morte diante da opressão adversária; suspira ansiando por asas de pomba para voar para longe e repousar seguro no deserto; denuncia a violência e contenda dentro da cidade, onde iniquidade e fraude não se apartam das praças; relata a traição dolorosa do companheiro íntimo com quem andava em doce comunhão na Casa de Deus: \'As suas palavras eram mais macias que a manteiga, mas no coração havia guerra\'; clama pela manhã, meio-dia e tarde; conclui com o grande oráculo de alívio: \'Lança o teu fardo sobre o Senhor, e ele te susterá; nunca permitirá que o justo seja abalado\'.',
    exposition: 'O Salmo 55 disseca a angústia psicológica do golpe desferido pela perfídia de um confidente (historicamente associado à traição de Aitofel na revolta de Absalão). A tentação do escapismo (\'asas de pomba\') é vencida pela perseverança do ritmo triplo de oração diária e pelo mandamento consolador de descarregar fardos pesados sobre a fidelidade sustentadora de Deus.',
    life_application: 'Não se deixe destruir pela amargura diante de decepções ou deslealdades humanas que partiram de onde você menos esperava. Lance todas as suas cargas, mágoas e ansiedades sobre o Senhor, descansando na certeza de que Ele o sustentará com firmeza.',
  },
  {
    book: 'Salmos',
    chapter: 56,
    section_order: 1,
    section_title: 'A Confiança em Meio aos Filisteus em Gate: As Lágrimas no Odre e a Vitória sobre o Medo',
    verse_range: '1-13',
    biblical_text: 'Davi clama por misericórdia enquanto inimigos o assediam o dia todo e torcem suas palavras em conspirações secretas; proclama a memorável sentença de fé: \'No dia em que eu temer, hei de confiar em ti; em Deus, cuja palavra eu louvo, em Deus ponho a minha confiança e não temerei; que me pode fazer o homem mortal?\'; afirma com ternura que Deus conta as suas peregrinações e recolhe cada uma de suas lágrimas no Seu odre, registrando-as no Seu livro; sabe com certeza que os inimigos recuarão no dia em que clamar; cumpre votos de louvor por ter sua vida liberta da morte para andar na luz dos viventes.',
    exposition: 'Composto quando os filisteus prenderam Davi na cidade hostil de Gate, o Salmo 56 é o hino da superação do pavor pela confiança racional na Palavra revelada. A metáfora comovente das lágrimas recolhidas no \'odre\' (nod) divino revela o carinho individual e a memória minuciosa com que o Criador registra o sofrimento íntimo de Seus santos na terra.',
    life_application: 'Nos momentos em que o medo tentar dominar seus pensamentos, decida confiar ativamente no poder e na Palavra de Deus. Lembre-se de que o Senhor conhece cada uma das suas dores e lágrimas, guardando a sua vida para andar na luz da paz e da esperança.',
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
  WHERE book = 'Salmos' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Salmos'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Salmos' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Salmos 42 a 56 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Salmos: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Salmos: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
