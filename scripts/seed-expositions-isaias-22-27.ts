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
    book: 'Isaías',
    chapter: 22,
    section_order: 1,
    section_title: 'O Vale da Visão e a Substituição de Sebna: A Folia Irresponsável e a Chave de Davi',
    verse_range: '1-25',
    biblical_text: 'Sentença contra o vale da visão; Jerusalém sobe aos telhados em euforia vazia enquanto seus chefes fogem e são capturados sem arco; o profeta chora amargamente pedindo para não ser consolado perante a destruição da filha do seu povo; os cidadãos reparam brechas, contam casas para fortificar muros e represam águas, mas não olham para o Criador que há muito planejou essas coisas; em vez de pranto e cinzas, há festa carnal com a máxima cínica: \'Comamos e bebamos, que amanhã morreremos\'; o Senhor destitui o presunçoso administrador Sebna, que talhava para si sepulcro no alto da rocha, e investe o servo Eliaquim com túnica, cinto e a chave da casa de Davi, tornando-se pai para os habitantes de Jerusalém como estaca firme em lugar seguro.',
    exposition: 'Isaías 22 denuncia a cegueira espiritual da própria liderança de Jerusalém, que recorre ao ativismo militar e ao escapismo hedonista em vez do arrependimento perante o soberano Criador. A destituição de Sebna e a promoção de Eliaquim prefiguram a crise da mordomia corrompida e a investidura de um mediador íntegro dotado de autoridade representativa plena.',
    life_application: 'Não substitua a humildade e a oração por autossuficiência técnica ou atitudes de fuga nos momentos de crise. Exerça as funções de liderança com retidão e desprendimento, sabendo que a verdadeira autoridade é concedida para servir e proteger o próximo.',
  },
  {
    book: 'Isaías',
    chapter: 23,
    section_order: 1,
    section_title: 'O Lamento sobre Tiro e os Navios de Társis: O Fim do Orgulho Mercantil e o Tesouro Consagrado',
    verse_range: '1-18',
    biblical_text: 'Sentença sobre Tiro; os navios de Társis uivam de desespero porque o grande porto e empório marítimo das nações foi devastado; os mercadores de Sidom que cruzavam os mares e lucravam com o grão do Nilo calam-se estarrecidos; o Senhor dos Exércitos decretou isso para manchar a soberba de toda a glória e humilhar os nobres da terra; a fortaleza do mar é arrasada pela mão de Deus estendida sobre as águas; após setenta anos esquecida, Tiro voltará ao seu comércio como meretriz com todos os reinos do mundo, mas no final o seu ganho e mercadoria não serão entesourados para si, mas consagrados como provisão farta e vestes duradouras para os que habitam perante o Senhor.',
    exposition: 'O capítulo 23 fecha o ciclo dos oráculos contra as potências estrangeiras expondo a fragilidade do império comercial fenício. O colapso da soberba plutocrática demonstra que o monopólio das riquezas mundiais é efêmero, culminando na surpreendente visão da redenção da atividade econômica quando colocada a serviço dos propósitos santos de Deus.',
    life_application: 'Não construa sua estabilidade ou valor pessoal exclusivamente em torno de lucros, patrimônio financeiro ou status profissional. Coloque seus talentos e recursos a serviço do bem comum e da justiça, reconhecendo a brevidade das grandezas materiais.',
  },
  {
    book: 'Isaías',
    chapter: 24,
    section_order: 1,
    section_title: 'A Devastação Cósmica da Terra e o Julgamento Universal: A Aliança Eterna Quebrada e a Glória em Sião',
    verse_range: '1-23',
    biblical_text: 'Início do Apocalipse de Isaías; o Senhor esvazia e transtorna a terra inteira, igualando o destino do sacerdote e do leigo, do servo e do senhor, do comprador e do vendedor, do credor e do devedor; a terra chora e murcha porque seus habitantes transgrediram as leis divinas e violaram a aliança eterna; cessa a alegria dos tamborins, o júbilo da harpa e o cântico do vinho torna-se amargo; os sobreviventes dispersos erguem a voz desde o mar e as ilhas glorificando a majestade do Senhor; a terra cambaleia como um ébrio sob o peso de suas iniquidades; os poderes celestes e os reis terrestres são encarcerados, até que o Senhor dos Exércitos reina com glória inefável no monte Sião perante os Seus anciãos.',
    exposition: 'Isaías 24 projeta o julgamento para a escala macrocósmica e universal, inaugurando a literatura protoapocalíptica do livro. A desolação ecológica e social é consequência direta da quebra da \'aliança eterna\' da ordem moral divina, revelando a total igualdade de todas as classes sociais sob a santidade do Juiz soberano que coroa a história reinando em Sião.',
    life_application: 'Mantenha a consciência da responsabilidade moral que você carrega perante a criação e as leis de Deus. Compreenda que nenhuma posição terrena isenta o homem do dever ético, buscando viver com fidelidade e retidão em todos os seus passos.',
  },
  {
    book: 'Isaías',
    chapter: 25,
    section_order: 1,
    section_title: 'O Banquete de Vinhos Finos e a Morte Devorada: O Cântico de Exaltação ao Refúgio dos Pobres',
    verse_range: '1-12',
    biblical_text: 'Hino de louvor ao Deus que opera maravilhas e planos traçados desde a antiguidade com perfeita fidelidade; o Senhor transformou a cidade fortificada em montão de ruínas, tornando-se refúgio seguro para o pobre, abrigo na tempestade e sombra acolhedora contra o calor abrasador dos tiranos; no monte Sião o Senhor dos Exércitos prepara para todos os povos um banquete farto de carnes gordurosas e vinhos refinados; destrói sobre esta montanha o véu de luto que cobria todas as nações e aniquila a morte para sempre; o Senhor enxuga as lágrimas de todos os rostos e remove a vergonha do Seu povo; a comunidade exulta confessando: \'Eis o nosso Deus, por quem esperávamos; regozijemo-nos na Sua salvação\'.',
    exposition: 'O capítulo 25 atinge um dos ápices teológicos e escatológicos mais sublimes do texto bíblico. A resposta definitiva de Deus ao caos cósmico não é o aniquilamento abstrato, mas um banquete inclusivo de reconciliação para todas as nações, coroado com a vitória metafísica máxima: a erradicação cabal e definitiva da morte e da dor humana.',
    life_application: 'Alimente no íntimo da alma a esperança viva da redenção e da paz final prometida por Deus. Confie no amparo do Senhor nos momentos de aflição, sabendo que as lágrimas do presente darão lugar ao consolo e à alegria plena.',
  },
  {
    book: 'Isaías',
    chapter: 26,
    section_order: 1,
    section_title: 'O Hino da Paz Perfeita e a Rocha dos Séculos: A Esperança da Ressurreição na Vereda Reta',
    verse_range: '1-21',
    biblical_text: 'Cântico entoado na terra de Judá celebrando a cidade forte cujas muralhas e baluartes são a própria salvação; abrem-se as portas para que entre a nação justa que preserva a fidelidade; Deus guardará em perfeita paz aquele cujo propósito é firme, porque confia nEle; convoca o povo a confiar no Senhor para sempre, pois o Senhor Deus é uma Rocha eterna; a vereda do justo é plana e o Senhor aplaina seu caminho; na noite a alma anseia pela presença divina e quando Seus juízos incidem na terra os habitantes aprendem a justiça; confessa a incapacidade dos esforços humanos comparados a dores de parto que geram apenas vento; proclama a promessa triunfante: \'Os teus mortos viverão, os seus corpos ressuscitarão; despertai e cantai, vós que habitais no pó, pois o teu orvalho é orvalho de luz\'.',
    exposition: 'Isaías 26 articula a clássica doutrina da paz interior absoluta (\'shalom shalom\') como fruto direto da confiança inabalável na \'Rocha dos Séculos\' (Tsur Olamim). A confissão da impotência histórica humana abre espaço para a revelação luminosa da ressurreição corpórea dos fiéis, afirmando a vitória da fidelidade divina sobre as sombras do sepulcro.',
    life_application: 'Guarde sua mente e pensamentos ancorados na verdade de Deus para desfrutar de perfeita paz, mesmo cercado por turbulências. Cultive a perseverança na retidão, mantendo viva a esperança inabalável na fidelidade eterna do Senhor.',
  },
  {
    book: 'Isaías',
    chapter: 27,
    section_order: 1,
    section_title: 'A Vitória sobre o Leviatã e a Canção da Vinha Protegida: O Soar da Grande Trombeta dos Exilados',
    verse_range: '1-13',
    biblical_text: 'Naquele dia o Senhor castigará com Sua espada dura, grande e forte o leviatã, serpente veloz e tortuosa, e matará o dragão que está no mar; entoa-se a alegre canção da vinha excelente: o Senhor é o Seu guarda cuidadoso, que a rega a cada instante e a vigia de dia e de noite para que ninguém lhe cause dano; Deus não retém furor, mas convida até mesmo espinhos a buscarem Sua paz e reconciliação; nos dias vindouros Jacó criará raízes, florescerá e encherá o mundo com seus frutos; o Senhor disciplina o Seu povo com moderação medida, expiando a iniquidade pela destruição das pedras idólatras dos altares; a grande trombeta soará, e os que estavam perdidos na terra da Assíria e dispersos no Egito virão adorar ao Senhor no monte santo em Jerusalém.',
    exposition: 'O capítulo 27 encerra o Pequeno Apocalipse de Isaías conectando a vitória divina sobre as forças míticas e cósmicas do caos (Leviatã) ao cuidado pastoral minucioso da comunidade da aliança. Em contraste com a vinha frustrada do capítulo 5, aqui a vinha restaurada é guardada sem cessar pela vigilância providencial de Deus, frutificando até acolher todos os dispersos pelo chamado universal da trombeta.',
    life_application: 'Descanse na vigilância atenta de Deus sobre a sua vida e sobre os seus projetos fundamentais. Abandone qualquer prática ou sentimento nocivo e acolha a paz do Senhor, permitindo que o seu testemunho gere frutos sadios e duradouros ao seu redor.',
  },
];

// 2. Criação da Tabela e Índices (caso não existam)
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
  WHERE (book = 'Isaías' OR book = 'Isaias') AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = 'Isaías' OR book = 'Isaias' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de Isaías 22 a 27 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Isaías: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em Isaías: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
