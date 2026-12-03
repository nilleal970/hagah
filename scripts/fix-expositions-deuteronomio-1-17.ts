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

// 2. Dados exegéticos e expositivos calibrados individualmente para Deuteronômio 1 a 17
const deuteronomioPrimeiraMetade: ExpositionSection[] = [
  // Deuteronômio 1
  {
    book: 'Deuteronômio',
    chapter: 1,
    section_order: 1,
    section_title: 'A Partida do Horebe e a Memória da Falha em Cades',
    verse_range: '1-46',
    biblical_text: 'Moisés recapitula a jornada desde o monte Horebe até as campinas de Moabe, lembrando a escolha dos juízes auxiliares e o pânico dos dez espias em Cades-Barneia, que custou quarenta anos no deserto.',
    exposition: 'A memória histórica é ferramenta vital de vigilância espiritual. Moisés recorda à nova geração que o fracasso passado não se deu por falta de poder divino, mas por desobediência e incredulidade paralisante perante os gigantes.',
    life_application: 'Aprenda com os erros do passado para não repetir atitudes de incredulidade. Encare as novas estações com fé renovada na fidelidade de Deus.'
  },

  // Deuteronômio 2
  {
    book: 'Deuteronômio',
    chapter: 2,
    section_order: 1,
    section_title: 'O Respeito às Nações Irmãs e a Vitória sobre Seom',
    verse_range: '1-37',
    biblical_text: 'Israel contorna o monte Seir poupando os edomitas, moabitas e amonitas por determinação divina, mas derrota completamente o rei Seom de Hesbom quando este recusa passagem pacífica.',
    exposition: 'Deus governa a história e a geopolítica de todos os povos. O Senhor impõe limites estritos às ambições expansionistas de Israel, exigindo respeito pelas terras dos descendentes de Esaú e Ló, agindo com juízo apenas contra os soberbos.',
    life_application: 'Respeite os limites e porções alheias. Não cobiça o que Deus destinou a outros; lute unicamente as batalhas que o Senhor ordenar para o seu crescimento.'
  },

  // Deuteronômio 3
  {
    book: 'Deuteronômio',
    chapter: 3,
    section_order: 1,
    section_title: 'A Derrota de Ogue em Basã e a Oração Recusada de Moisés',
    verse_range: '1-29',
    biblical_text: 'A vitória esmagadora sobre o gigante Ogue de Basã; a partilha de Gileade para as duas tribos e meia; e a oração comovente de Moisés pedindo para atravessar o Jordão, à qual Deus responde: \'Basta; não me fales mais nisto\'.',
    exposition: 'A fé bíblica lida com vitórias grandiosas e limites pessoais dolorosos. Mesmo o maior líder do Antigo Testamento teve que aceitar a soberana recusa de Deus à sua petição pessoal, investindo suas forças remanescentes em encorajar seu sucessor Josué.',
    life_application: 'Saiba aceitar com serenidade e submissão quando Deus disser \'não\' a um desejo pessoal. Transforme suas limitações em oportunidade para abençoar a geração que dará continuidade à obra.'
  },

  // Deuteronômio 4
  {
    book: 'Deuteronômio',
    chapter: 4,
    section_order: 1,
    section_title: 'A Singularidade de Javé e a Rejeição a Qualquer Ídolo',
    verse_range: '1-49',
    biblical_text: 'Moisés adverte severamente contra acrescentar ou diminuir preceitos da Lei, lembra que no Sinai ouviram a voz mas não viram figura alguma, e proclama: \'Só o Senhor é Deus; nenhum outro há\'.',
    exposition: 'A proibição de imagens visíveis protege a transcendência e a espiritualidade pura de Deus. A sabedoria e a relevância de Israel perante os impérios vizinhos dependiam exclusivamente da retidão moral das leis e da proximidade viva do Criador.',
    life_application: 'Guarde o seu coração contra ídolos modernos e ideologias que tentam domesticar o sagrado. Apegue-se com reverência à verdade inegociável da Palavra de Deus.'
  },

  // Deuteronômio 5
  {
    book: 'Deuteronômio',
    chapter: 5,
    section_order: 1,
    section_title: 'A Renovação dos Dez Mandamentos: A Aliança Viva com o Coração',
    verse_range: '1-33',
    biblical_text: 'Moisés repete o Decálogo no Horebe, sublinhando que a aliança é celebrada com os vivos do dia presente: \'Não foi com nossos pais que o Senhor fez esta aliança, mas conosco\'.',
    exposition: 'A fé não pode ser herdada mecanicamente como tradição de antepassados mortos; cada nova geração precisa assumir pessoalmente o compromisso com o Deus vivo. O Decálogo resume a ordem do amor: adoração exclusiva a Deus e respeito sagrado à dignidade do próximo.',
    life_application: 'A sua aliança com Deus precisa ser pessoal, viva e atual. Não viva da fé de pais ou antepassados; assuma hoje a sua própria responsabilidade diante do Senhor.'
  },

  // Deuteronômio 6
  {
    book: 'Deuteronômio',
    chapter: 6,
    section_order: 1,
    section_title: 'O Shemá de Israel: Amarás o Senhor com Todo o Teu Coração',
    verse_range: '1-25',
    biblical_text: 'A proclamação central da fé: \'Ouve, Israel, o Senhor nosso Deus é o único Senhor. Amarás, pois, o Senhor teu Deus de todo o teu coração... e ensinarás estas palavras diligentemente a teus filhos\'.',
    exposition: 'O Shemá é o coração palpitante da teologia bíblica. O monoteísmo não é fria tese filosófica, mas paixão totalizante que deve permear a educação dos filhos, o ambiente do lar, as conversas de caminho e a rotina de trabalho.',
    life_application: 'A maior prioridade da sua vida deve ser amar a Deus de forma integral e transmitir esses valores no cotidiano do lar. Ensine pelo testemunho diário e pelo amor prático.'
  },

  // Deuteronômio 7
  {
    book: 'Deuteronômio',
    chapter: 7,
    section_order: 1,
    section_title: 'A Eleição Soberana pela Graça e o Perigo do Sincretismo',
    verse_range: '1-26',
    biblical_text: 'A ordem de extirpar a idolatria de Canaã; Deus declara que escolheu Israel não por ser numeroso, mas por puro amor e fidelidade ao juramento feito aos patriarcas.',
    exposition: 'A doutrina da eleição desfaz toda presunção de mérito ou superioridade racial. Israel é povo santo unicamente por iniciativa soberana da graça, sendo alertado de que concessões morais e casamentos sincréticos atrairiam o mesmo laço destrutivo dos cananeus.',
    life_application: 'Você não foi salvo por méritos pessoais ou boas obras, mas pelo amor imerecido de Cristo. Viva com humildade e guarde sua devoção livre de acordos perigosos com o pecado.'
  },

  // Deuteronômio 8
  {
    book: 'Deuteronômio',
    chapter: 8,
    section_order: 1,
    section_title: 'A Pedagogia do Maná e a Advertência contra o Orgulho na Fartura',
    verse_range: '1-20',
    biblical_text: 'Deus humilhou e sustentou Israel com o maná para ensinar que nem só de pão viverá o homem; advertência solene para não esquecer do Senhor quando tiverem casas boas, rebanhos multiplicados e ouro.',
    exposition: 'A prosperidade é prova espiritual mais perigosa que a escassez do deserto. Moisés adverte contra a soberba do coração que diz: \'A minha força e a grandeza do meu braço adquiriram esta riqueza\', esquecendo que é o Senhor quem concede forças para produzir bens.',
    life_application: 'Na fartura e no sucesso, guarde seu coração contra a vaidade e a autossuficiência. Lembre-se sempre de que cada conquista e habilidade profissional procede da bondade do Pai.'
  },

  // Deuteronômio 9
  {
    book: 'Deuteronômio',
    chapter: 9,
    section_order: 1,
    section_title: 'O Lembrete do Bezerro de Ouro: Desfazendo a Ilusão de Autossuficiência',
    verse_range: '1-29',
    biblical_text: 'Moisés enfatiza: \'Não é por causa da tua justiça que entras para possuir a terra\'; relembra o escândalo da confecção do bezerro de ouro no Sinai e sua intensa oração de intercessão de quarenta dias prostrado perante Deus.',
    exposition: 'Deus demole qualquer ilusão de autorretidão: Israel é povo obstinado e de dura cerviz que merecia a destruição consumidora. A existência continuada da nação é fruto exclusivo da intercessão sacerdotal e da misericórdia pactual do Senhor.',
    life_application: 'A soberba moral é cega e autodestrutiva. Reconheça que a sua vida espiritual se sustenta exclusivamente pela graça redentora e pela intercessão perpétua de Jesus Cristo.'
  },

  // Deuteronômio 10
  {
    book: 'Deuteronômio',
    chapter: 10,
    section_order: 1,
    section_title: 'As Novas Tábuas da Lei e o Clamor pela Circuncisão do Coração',
    verse_range: '1-22',
    biblical_text: 'As segundas tábuas da Lei depositadas na Arca da Aliança; a pergunta magna: \'Que requer de ti o Senhor, senão que temas, andes em Seus caminhos e O ames?\'; a ordem: \'Circuncidai o prepúcio do vosso coração\'.',
    exposition: 'A renovação da Lei em pedra simboliza a aliança restaurada após a crise da apostasia. A verdadeira exigência de Deus ultrapassa marcas exteriores ou formalismos cerimoniais: requer um coração desarmado de dureza, pronto a amar o órfão, a viúva e o estrangeiro.',
    life_application: 'Não se contente com religiosidade exterior de aparência. Deixe o Espírito Santo transformar a sensibilidade do seu coração para refletir amor, acolhimento e justiça compassiva.'
  },

  // Deuteronômio 11
  {
    book: 'Deuteronômio',
    chapter: 11,
    section_order: 1,
    section_title: 'A Terra Regada pelas Chuvas do Céu e o Desafio entre Bênção e Maldição',
    verse_range: '1-32',
    biblical_text: 'Contraste entre o Egito (regado com o pé) e Canaã (terra de montes e vales regada pela chuva do céu); a promessa da chuva temporã e serôdia; a proposição solene: \'Eis que ponho diante de vós a bênção e a maldição\'.',
    exposition: 'Enquanto a agricultura egípcia dependia de irrigação mecânica árdua pelo Nilo, Canaã exigia constante dependência do favor dos céus. A bênção sobre a terra estava vinculada à lealdade interior da comunidade em cumprir os mandamentos divinos.',
    life_application: 'A verdadeira prosperidade depende do orvalho e da bênção dos céus, não apenas de esforço humano desgastante. Mantenha comunhão leal com Deus e confie na Sua provisão oportuna.'
  },

  // Deuteronômio 12
  {
    book: 'Deuteronômio',
    chapter: 12,
    section_order: 1,
    section_title: 'A Centralização do Culto: Adoração Pura no Lugar Escolhido',
    verse_range: '1-32',
    biblical_text: 'A ordem de destruir altares pagãos nos montes e bosques; determinação de trazer sacrifícios, dízimos e ofertas voluntárias unicamente ao lugar que o Senhor escolher para habitação do Seu Nome.',
    exposition: 'A centralização do santuário visava erradicar o culto fragmentado e caótico que abria portas para o sincretismo cananeu. Deus estabelece os padrões e o meio pelo qual Ele quer ser adorado, repudiando a ideia de que o homem possa inventar seu próprio culto.',
    life_application: 'Adore a Deus segundo a verdade revelada na Sua Palavra, e não de acordo com modismos culturais passageiros. Mantenha a reverência e a santidade no centro da sua vida espiritual.'
  },

  // Deuteronômio 13
  {
    book: 'Deuteronômio',
    chapter: 13,
    section_order: 1,
    section_title: 'O Teste da Lealdade: Falsos Profetas e Conspirações Íntimas',
    verse_range: '1-18',
    biblical_text: 'Instruções severas contra o profeta que opera sinais miraculosos mas prega apostasia, advertindo contra parentes achegados que tentam seduzir em segredo para seguir outros deuses.',
    exposition: 'Nem todo sinal sobrenatural procede de Deus: milagres aparentes podem ser testes soberanos de lealdade para provar se a comunidade ama ao Senhor de todo o coração. A fidelidade à verdade revelada sobrepõe-se a laços de afeto familiar corrompido.',
    life_application: 'Não se deixe deslumbrar por carismas aparentes, discursos eloquentes ou pressões de pessoas queridas contrárias à verdade bíblica. Julgue tudo à luz do caráter e da Palavra de Cristo.'
  },

  // Deuteronômio 14
  {
    book: 'Deuteronômio',
    chapter: 14,
    section_order: 1,
    section_title: 'Filhos do Deus Santo e o Dízimo Trienal da Solidariedade',
    verse_range: '1-29',
    biblical_text: 'A identidade de Israel como filhos do Deus vivo e povo de propriedade exclusiva; leis alimentares de distinção; a obrigação do dízimo das colheitas e o dízimo do terceiro ano reservado aos levitas, órfãos, viúvas e estrangeiros.',
    exposition: 'A dignidade da filiação divina reflete-se na sobriedade do luto e no consumo sadio. O dízimo não servia unicamente para sustentar o culto litúrgico, mas configurava um avançado sistema de previdência social e generosidade com os marginalizados.',
    life_application: 'Lembre-se da sua dignidade de filho de Deus em todas as esferas. Use os recursos financeiros com sabedoria, dedicando parte da sua prosperidade para amparar os mais vulneráveis.'
  },

  // Deuteronômio 15
  {
    book: 'Deuteronômio',
    chapter: 15,
    section_order: 1,
    section_title: 'O Ano do Perdão das Dívidas e a Libertação dos Servos Hebreus',
    verse_range: '1-23',
    biblical_text: 'A remissão das dívidas a cada sete anos (\'ano do perdão do Senhor\'); a ordem contra o coração mesquinho diante do pobre; a alforria do servo hebreu com presentes generosos de rebanho e eira.',
    exposition: 'O ano sabático impedia que a pobreza temporária se transformasse em servidão hereditária desesperançada. O credor era convocado a perdoar dívidas e o senhor a equipar com abundância o escravo liberto, lembrando que Israel já fora escravo resgatado no Egito.',
    life_application: 'Não endureça as mãos nem o coração contra quem está em apuros financeiros. Pratique o perdão generoso, lembrando do imenso perdão que você recebeu gratuitamente da cruz.'
  },

  // Deuteronômio 16
  {
    book: 'Deuteronômio',
    chapter: 16,
    section_order: 1,
    section_title: 'As Três Grandes Peregrinações e a Imparcialidade dos Juízes',
    verse_range: '1-22',
    biblical_text: 'Celebração das festas de Páscoa, Pentecostes e Tabernáculos perante o Senhor sem comparecer de mãos vazias; ordem para constituir juízes íntegros: \'A justiça, somente a justiça seguirás; não torcerás o juízo nem aceitarás suborno\'.',
    exposition: 'O capítulo harmoniza celebração alegre da fé com rigor ético na esfera cívica e judicial. Uma sociedade verdadeiramente piedosa combina adoração litúrgica vibrante com tribunais imparciais que rejeitam corrupção, suborno e privilégios injustos.',
    life_application: 'A sua adoração a Deus precisa andar de mãos dadas com a retidão ética no trabalho e nos negócios. Rejeite subornos, injustiças e favorecimentos escusos; pratique a verdade inegociável.'
  },

  // Deuteronômio 17
  {
    book: 'Deuteronômio',
    chapter: 17,
    section_order: 1,
    section_title: 'O Julgamento Rigoroso e a Lei do Rei Submisso à Palavra',
    verse_range: '1-20',
    biblical_text: 'Procedimentos do tribunal de apelação sacerdotal; leis para o futuro rei de Israel: não multiplicar cavalos, não acumular ouro, não multiplicar esposas e escrever de próprio punho uma cópia da Lei para ler todos os dias.',
    exposition: 'O modelo de realeza bíblica é radicalmente diferente da monarquia autocrática do Oriente Antigo. O rei não estava acima da Lei, mas devia ser seu mais diligente estudante e servo obediente, governando sem empinar o coração acima dos seus irmãos.',
    life_application: 'Quanto maior a autoridade ou liderança que você exerce, maior deve ser a sua submissão diária às Escrituras e a sua humildade perante o próximo. Lidere pelo exemplo do serviço.'
  }
];

// 3. Atualizar em transação os capítulos 1 a 17 de Deuteronômio
const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
  WHERE id = ?
`);

const runUpdate = db.transaction(() => {
  for (const item of deuteronomioPrimeiraMetade) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run(
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application,
        existing.id
      );
      console.log(`🔄 Atualizado: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(
        item.book,
        item.chapter,
        item.section_order,
        item.section_title,
        item.verse_range,
        item.biblical_text,
        item.exposition,
        item.life_application
      );
      console.log(`✨ Inserido: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

runUpdate();

const totalDeuteronomio = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Deuteronômio') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Deuteronômio') as { chapter: number }[];

console.log('\n🎉 Calibração de Deuteronômio 1 a 17 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Deuteronômio: ${totalDeuteronomio.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Deuteronômio: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
