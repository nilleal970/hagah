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
    chapter: 1,
    section_order: 1,
    section_title: 'O Fogo do Céu sobre os Capitães e o Juízo contra Acazias por Consultar Baal-Zebube',
    verse_range: '1-18',
    biblical_text: "Acazias cai das grades do quarto alto e envia mensageiros para consultar Baal-Zebube, deus de Ecrom; Elias o intercepta: 'Porventura não há Deus em Israel?'; dois capitães de cinquenta tentam prendê-lo com arrogância e são consumidos por fogo dos céus; o terceiro capitão suplica de joelhos por sua vida; morre Acazias sem herdeiro.",
    exposition: 'A apostasia do monarca é confrontada com firmeza profética irredutível: recorrer ao ocultismo pagão de Ecrom é negar publicamente a existência e soberania do Deus vivo. A misericórdia estendida ao terceiro capitão ensina que a humildade reverente desvia o juízo, enquanto a presunção atrai destruição consumidora.',
    life_application: 'Não busque orientação, alívio ou soluções em fontes contrárias à Palavra de Deus nas horas de enfermidade ou crise. Aproxime-se do Senhor com reverência humilde e confie exclusivamente na Sua soberana graça.',
  },
  {
    book: '2 Reis',
    chapter: 2,
    section_order: 1,
    section_title: 'O Arrebatamento de Elias no Redemoinho, a Porção Dobrada e as Águas de Jericó',
    verse_range: '1-25',
    biblical_text: "Elias e Eliseu caminham de Gilgal a Betel, Jericó e ao Jordão; Eliseu recusa afastar-se ('Não te deixarei'); Elias fere as águas com a capa e o rio se divide; carros e cavalos de fogo separam os dois e Elias sobe ao céu num redemoinho; Eliseu recolhe a capa, pede porção dobrada do espírito e parte as águas; sara as águas mortíferas de Jericó com sal.",
    exposition: 'O arrebatamento de Elias atesta a vitória da esperança celestial sobre a morte biológica. O pedido de \'porção dobrada\' de Eliseu refere-se ao direito do filho primogênito espiritual: herdar a autoridade ministerial necessária para pastorear uma nação à beira do abismo. A cura das fontes de Jericó inaugura um ministério focado em restaurar vida e fertilidade.',
    life_application: 'Persevere ao lado dos seus mentores espirituais com lealdade inabalável e sede de crescimento. Busque a capacitação do Espírito Santo para ser um canal de cura e restauração onde houver esterilidade e amargura.',
  },
  {
    book: '2 Reis',
    chapter: 3,
    section_order: 1,
    section_title: 'A Campanha contra Moabe, os Valados Cheios de Água e o Sacrifício Abominável de Mesa',
    verse_range: '1-27',
    biblical_text: 'Jorão de Israel e Josafá de Judá marcham sete dias pelo deserto de Edom e falta água para o exército; Josafá pede um profeta do Senhor; Eliseu atende unicamente por respeito a Josafá e, sob o toque de um tangedor de harpa, profetiza valados cheios de água sem vento nem chuva; Moabe é derrotado, mas o rei Mesa sacrifica seu primogênito no muro provocando grande comoção.',
    exposition: 'Deus opera provisão milagrosa mesmo em desertos áridos, exigindo cooperação humana de obediência prática (cavar os valados na terra seca). A presença de um líder piedoso (Josafá) serviu de escudo que abriu as portas da intervenção divina para salvar tropas que pereceriam pela imprudência dos reis do Norte.',
    life_application: 'Cave os valados da fé através da oração e da preparação diligente, mesmo quando os olhos humanos não enxergarem nuvens de chuva. Deus preenche os vasos daqueles que se preparam para a Sua provisão.',
  },
  {
    book: '2 Reis',
    chapter: 4,
    section_order: 1,
    section_title: 'O Azeite da Viúva, a Hospitalidade da Sunamita e a Purificação da Panela',
    verse_range: '1-44',
    biblical_text: 'A viúva do discípulo dos profetas está prestes a perder os dois filhos para os credores; Eliseu multiplica o azeite em todas as vasilhas emprestadas até cessarem os vasos; a sunamita constrói um quarto para o profeta, tem um filho prometido que morre de insolação e é ressuscitado pela intercessão de Eliseu; purificação da panela com ervas venenosas e a multiplicação de vinte pães para cem homens.',
    exposition: 'O capítulo 4 é um mosaico da providência compassiva de Deus voltada para indivíduos vulneráveis e esquecidos: a viúva endividada, a mulher estéril enlutada e os jovens profetas famintos. Eliseu atua como precursor dos milagres de compaixão de Jesus, multiplicando alimento e vencendo o poder da morte.',
    life_application: 'Entregue nas mãos de Deus aquilo que você tem, por mais escasso que pareça. O Senhor atenta para as dores do seu cotidiano, multiplica o azeite da Sua graça e transforma ambientes de morte em testemunhos de ressurreição.',
  },
  {
    book: '2 Reis',
    chapter: 5,
    section_order: 1,
    section_title: 'A Menina Cativa, os Sete Mergulhos no Jordão e a Lepra da Cobiça de Geazi',
    verse_range: '1-27',
    biblical_text: 'Naamã, ilustre comandante do exército sírio, é leproso; uma jovem israelita cativa testemunha sobre o profeta em Samaria; Naamã vai com cartas e ouro, mas é orientado a mergulhar sete vezes no rio Jordão; humilha o orgulho, obedece e sua carne é restaurada como a de uma criança; recusa presentes; Geazi mente e persegue Naamã por prata e vestes, sendo ferido com a lepra do general.',
    exposition: 'A salvação e a cura que procedem de Deus não podem ser compradas por diplomas, riquezas ou patentes militares; exigem despojamento do orgulho e obediência simples à Palavra. A infidelidade mercenária de Geazi adverte severamente contra a corrupção ministerial que tenta mercantilizar os dons gratuitos da graça divina.',
    life_application: 'Desça do pedestal da autossuficiência e obedeça aos princípios simples da Palavra de Deus para experimentar a purificação da sua alma. Guarde seu coração contra a avareza e sirva ao Senhor com mãos limpas e motivações puras.',
  },
  {
    book: '2 Reis',
    chapter: 6,
    section_order: 1,
    section_title: 'O Machado Flutuante, os Olhos Abertos em Dotã e a Fome Devastadora em Samaria',
    verse_range: '1-33',
    biblical_text: "O ferro do machado emprestado cai no Jordão e flutua ao contato com o lenho; o rei da Síria cerca Dotã para prender Eliseu; o moço teme e o profeta ora: 'Senhor, abre-lhe os olhos para que veja'; os montes estão cheios de cavalos e carros de fogo ao redor; os sírios são cegados e guiados a Samaria sendo recebidos com banquete; cerco brutal e canibalismo por fome extrema em Samaria.",
    exposition: "O mundo espiritual invisível governa a realidade terrena visível: os recursos celestiais de proteção são infinitamente superiores aos exércitos que cercam o crente ('mais são os que estão conosco do que os que estão com eles'). A hospitalidade generosa aos prisioneiros desarmou a guerra de forma mais profunda que a vingança das armas.",
    life_application: 'Peça a Deus para abrir os seus olhos espirituais nos momentos de perigo e aperto. Não se deixe paralisar pelo que os olhos carnais enxergam; os anjos do Senhor cercam e livram aqueles que O temem.',
  },
  {
    book: '2 Reis',
    chapter: 7,
    section_order: 1,
    section_title: 'A Profecia da Fartura em Vinte e Quatro Horas e as Boas Novas dos Quatro Leprosos',
    verse_range: '1-20',
    biblical_text: "Eliseu profetiza abundante trigo e cevada à porta de Samaria no dia seguinte; o capitão zomba da profecia; quatro leprosos à porta decidem ir ao arraial sírio e encontram o acampamento vazio após Deus fazer os inimigos ouvirem ruído de grande exército; os leprosos fartam-se e declaram: 'Este dia é dia de boas-novas, e nós nos calamos'; o povo saqueia o arraial e o capitão incrédulo é atropelado à porta.",
    exposition: "A velocidade da intervenção libertadora de Deus ultrapassa toda a lógica econômica humana. O princípio missionário dos leprosos ('não fazemos bem; este dia é dia de boas-novas') expressa a responsabilidade moral inalienável de compartilhar a fartura da graça com a comunidade faminta, enquanto a incredulidade arrogante ceifa a vida do oficial céptico.",
    life_application: 'Quando você experimentar a salvação, o perdão e o sustento de Deus, não guarde essas bênçãos em segredo. Compartilhe as boas-novas da graça com aqueles que estão perecendo na fome espiritual ao seu redor.',
  },
  {
    book: '2 Reis',
    chapter: 8,
    section_order: 1,
    section_title: 'A Restituição das Terras da Sunamita e as Lágrimas Proféticas sobre a Síria',
    verse_range: '1-29',
    biblical_text: 'A sunamita volta após sete anos de fome na terra dos filisteus e clama ao rei por suas terras no exato instante em que Geazi relatava seus milagres ao monarca, tendo tudo restituído com os frutos do campo; Eliseu vai a Damasco e chora perante Hazael profetizando as atrocidades que ele cometeria contra Israel ao usurpar o trono sírio; reinados ímpios de Jeorão e Acazias em Judá sob a influência da linhagem de Acabe.',
    exposition: 'A sincronia providencial de Deus atua nos mínimos detalhes jurídicos e burocráticos para garantir a devolução integral do patrimônio dos Seus servos fiéis. O pranto de Eliseu diante de Hazael revela o coração partido do profeta que contempla o juízo inevitável que a obstinada apostasia nacional atrairia sobre si.',
    life_application: 'Deus cuida do seu patrimônio e dos seus direitos legítimos mesmo após longas estações de ausência ou espera. Confie no timing perfeito do Senhor que move autoridades e circunstâncias em seu favor.',
  },
  {
    book: '2 Reis',
    chapter: 9,
    section_order: 1,
    section_title: 'A Unção Secreta de Jeú, o Golpe Militar Rápido e o Fim Trágico de Jezabel',
    verse_range: '1-37',
    biblical_text: 'Um jovem discípulo unge Jeú reservadamente em Ramote-Gileade para exterminar a casa de Acabe; Jeú cavalga furiosamente rumo a Jezreel; abate Jorão com uma flecha pelas costas lançando o corpo na herdade de Nabote; fere Acazias de Judá; Jezabel pinta os olhos e olha da janela, sendo atirada ao chão por eunucos e devorada por cães conforme a profecia de Elias.',
    exposition: 'A justiça divina contra a tirania sanguinária e a corrupção espiritual pode demorar anos, mas é implacável e milimétrica em sua execução. A execução de Jorão exatamente no campo usurpado de Nabote comprova que nenhum sangue inocente derramado cai no esquecimento perante o Tribunal celestial.',
    life_application: 'Não se iluda com o triunfo passageiro dos soberbos ou com a aparente impunidade dos opressores. O Senhor é justo juiz; mantenha-se íntegro e confie que a justiça de Deus prevalecerá sobre toda maldade.',
  },
  {
    book: '2 Reis',
    chapter: 10,
    section_order: 1,
    section_title: 'O Massacre dos Setenta Príncipes, a Extirpação dos Baalistas e a Falha de Jeú nos Bezerros',
    verse_range: '1-36',
    biblical_text: 'Jeú decapita os setenta filhos de Acabe em Samaria por cartas enviadas aos nobres; une-se ao piedoso Jonadabe, filho de Recabe; convoca todos os profetas e sacerdotes de Baal com falso zelo executando-os e transformando o templo idólatra em latrina; Deus promete quatro gerações no trono, mas Jeú não se aparta dos bezerros de ouro de Jeroboão em Dã e Betel.',
    exposition: 'O capítulo revela a tragédia do zelo religioso parcial e contaminado por interesses políticos egoístas. Jeú teve coragem para erradicar o culto importado a Baal que ameaçava a sua dinastia, mas faltou-lhe integridade moral para extirpar a idolatria conveniente dos bezerros de Jeroboão, demonstrando obediência incompleta.',
    life_application: 'Cuidado com o perigo de ter zelo santo contra os pecados alheios enquanto tolera e preserva as próprias conveniências erradas. Busque a obediência integral e purifique todas as áreas do seu coração diante de Deus.',
  },
  {
    book: '2 Reis',
    chapter: 11,
    section_order: 1,
    section_title: 'A Usurpação Assassina de Atalia, o Resgate Secreto de Joás e a Aliança do Sacerdote Joiada',
    verse_range: '1-21',
    biblical_text: "Atalia tenta exterminar toda a semente real de Judá para reinar sozinha; a tia Joseba esconde o bebê Joás no templo por seis anos; no sétimo ano, o sacerdote Joiada arma os capitães com os escudos de Davi, coroa Joás sob aplausos e brados de 'Viva o rei!'; Atalia grita 'Traição!' e é executada; Joiada celebra aliança solene entre Deus, o rei e o povo destruindo o templo de Baal.",
    exposition: 'A promessa davídica do Messias esteve por um fio de linho humano: toda a descendência real foi caçada por uma usurpadora pagã, restando apenas uma criança oculta nas dependências do santuário. A coragem piedosa de uma mulher e o discernimento corajoso do sacerdote Joiada preservaram a linhagem da aliança redentora.',
    life_application: 'Mesmo nas noites mais escuras onde a perversidade parece reinar com tirania, Deus preserva um remanescente fiel e guarda Suas promessas de pé. Posicione-se ao lado da verdade e defenda com ousadia as causas do Reino.',
  },
  {
    book: '2 Reis',
    chapter: 12,
    section_order: 1,
    section_title: 'As Reformas do Templo sob a Tutela de Joiada e o Compromisso com a Transparência Financeira',
    verse_range: '1-21',
    biblical_text: 'Joás reina quarenta anos fazendo o que era reto enquanto Joiada o instruía; diante do desleixo dos sacerdotes em reparar a Casa, cria um cofre com abertura na tampa colocado junto ao altar; todo o dinheiro recolhido é pago diretamente aos carpinteiros e mestres de obras com total confiança e sem prestação de contas por sua integridade; no fim da vida, entrega tesouros a Hazael e é assassinado por seus servos.',
    exposition: 'A inovação administrativa do cofre de Joiada marca um precedente bíblico vital na gestão de dízimos e ofertas: canalizar os recursos diretamente para os executores do reparo, estabelecendo uma ética de confiança fundamentada na retidão comprovada dos trabalhadores da obra sagrada.',
    life_application: 'Gerencie recursos financeiros e projetos comunitários com transparência exemplar e foco prático nas reais prioridades da obra de Deus. Lembre-se de que a maturidade cristã precisa perseverar mesmo quando mentores e referências espirituais partirem.',
  },
  {
    book: '2 Reis',
    chapter: 13,
    section_order: 1,
    section_title: 'As Flechas da Vitória Bateram Pouco: A Morte de Eliseu e o Homem Ressuscitado na Cova',
    verse_range: '1-25',
    biblical_text: "Jeoacaz anda nos pecados de Jeroboão e clama a Deus sob o jugo sírio, sendo atendido por compaixão pactual; Eliseu adoece da enfermidade de que morreria; o jovem rei Jeoás chora sobre o profeta: 'Meu pai, meu pai, carros de Israel e seus cavaleiros!'; Eliseu manda atirar a flecha da vitória pela janela e golpear o chão; o rei bate apenas três vezes atraindo repreensão profética; um cadáver jogado às pressas na cova de Eliseu ressuscita ao tocar seus ossos.",
    exposition: 'A repreensão a Jeoás condena a falta de intensidade, fervor e convicção na busca das promessas divinas: bater apenas três vezes no chão representou mediocridade espiritual que limitou as vitórias nacionais. O milagre póstumo dos ossos de Eliseu atesta que a unção e o poder da Palavra proclamada permanecem vivos mesmo após a partida do mensageiro.',
    life_application: 'Não se acomode com vitórias parciais ou orações mornas e desprovidas de fervor. Busque a plenitude dos propósitos de Deus com toda a determinação da sua alma e persevere até alcançar a vitória completa.',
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

console.log(`\n🎉 Seed de 2 Reis 1 a 13 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 2 Reis: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 2 Reis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
