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
    book: '1 Crônicas',
    chapter: 11,
    section_order: 1,
    section_title: 'A Unção de Davi em Hebrom, a Conquista de Sião e o Catálogo dos Três Primeiros Valentes',
    verse_range: '1-47',
    biblical_text: 'Todo o Israel reúne-se em Hebrom para ungir Davi rei; conquista a fortaleza de Jebus (Sião), renomeando-a Cidade de Davi sob a liderança militar de Joabe; registro das façanhas heroicas dos principais capitães: Jasobeão contra trezentos, Eleazar no campo de cevada e os três heróis que arriscam a vida para trazer água do poço de Belém, recusada por Davi como libação ao Senhor.',
    exposition: 'O cronista omite a longa guerra civil entre as casas de Saul e Davi para concentrar a narrativa no desígnio teocrático da união nacional em torno do ungido. O episódio comovente da água de Belém define o caráter do verdadeiro rei: homem que recusa banquetear-se com o risco de sangue dos seus servos e consagra tudo como sacrifício a Deus.',
    life_application: 'Lidere pelo exemplo de desprendimento pessoal, integridade e gratidão aos liderados. Reconheça e valorize o sacrifício daqueles que trabalham com você, consagrando os frutos da vitória a Deus.',
  },
  {
    book: '1 Crônicas',
    chapter: 12,
    section_order: 1,
    section_title: 'Os Guerreiros que Vinham a Ziclague e o Grande Exército como de Deus em Hebrom',
    verse_range: '1-40',
    biblical_text: "O catálogo dos guerreiros que desertaram para Davi enquanto fugia em Ziclague: arqueiros ambidestros de Benjamim, guerreiros de Gade com rostos de leões e rápidos como gazelas; o testemunho de Amasai cheio do Espírito; a multidão incontável de todas as tribos marchando a Hebrom 'com um só coração para fazer Davi rei', celebrando banquete de três dias com alegria em Israel.",
    exposition: 'A transição de lealdade em favor de Davi é descrita como movimento impulsionado pelo próprio Espírito de Deus. A nobreza dos guerreiros que uniram suas forças com mente indivisa e coração sincero prefigura o reino de Cristo, onde povos de todas as origens convergem em adoração pacífica e jubilosa.',
    life_application: 'Una forças com propósito sincero e mente indivisa na obra do Senhor. Onde há comunhão verdadeira, alegria e dedicação sem rivalidades mesquinhas, a bênção de Deus se manifesta com poder.',
  },
  {
    book: '1 Crônicas',
    chapter: 13,
    section_order: 1,
    section_title: 'A Tentativa do Carro Novo, a Morte Trágica de Uzá e a Bênção na Casa de Obede-Edom',
    verse_range: '1-14',
    biblical_text: 'Davi consulta os capitães e convoca todo o Israel para trazer a Arca de Quiriate-Jearim; colocam-na num carro de bois novo conduzido por Uzá e Aiô ao som de harpas e címbalos; os bois tropeçam na eira de Quidom, Uzá estende a mão para segurar a Arca e Deus o fere mortalmente; Davi teme e desvia a Arca para a casa de Obede-Edom, o geteu, que é grandemente abençoado.',
    exposition: 'A primeira iniciativa litúrgica de Davi confronta a soberania de Deus: entusiasmo e sinceridade piedosa não anulam a necessidade de conformidade aos mandamentos da Lei. O Senhor não pode ser conduzido por conveniências de carros novos copiados de pagãos filisteus, mas nos ombros dos consagrados.',
    life_application: 'Não confunda zelo sincero com liberdade para desrespeitar os princípios revelados na Palavra de Deus. Aproxime-se do Senhor com profundo temor reverente, obedecendo às Suas orientações sagradas.',
  },
  {
    book: '1 Crônicas',
    chapter: 14,
    section_order: 1,
    section_title: 'A Aliança com Hirão, a Prosperidade em Jerusalém e as Vitórias em Baal-Perazim',
    verse_range: '1-17',
    biblical_text: "Hirão envia mensageiros, madeira de cedro, pedreiros e carpinteiros para edificar a casa de Davi; Davi reconhece que o Senhor confirmou seu reino por amor ao Seu povo; os filisteus sobem e Davi consulta a Deus, vencendo em Baal-Perazim ('como rompimento de águas'); na segunda batalha, Deus ordena marchar após ouvir o ruído de marcha no topo das amoreiras.",
    exposition: 'A prosperidade palaciana e a fama do rei são compreendidas teologicamente não como mérito pessoal, mas como expressão do amor eterno de Javé por Seu povo. A vitória militar nas amoreiras lembra que o combate decisivo contra as forças adversárias é vencido pelo avanço do exército invisível dos céus.',
    life_application: 'Reconheça que todo o crescimento, prestígio e portas abertas na sua jornada têm um propósito maior: abençoar as pessoas e honrar a Deus. Avance nos seus desafios somente quando discernir a direção do Senhor.',
  },
  {
    book: '1 Crônicas',
    chapter: 15,
    section_order: 1,
    section_title: 'A Ordem Levítica Restaurada: A Arca Conduzida aos Ombros com Solenidade e Júbilo',
    verse_range: '1-29',
    biblical_text: "Davi prepara lugar e arma tenda para a Arca confessando: 'Ninguém deve levar a Arca de Deus senão os levitas, pois no primeiro transporte não o buscamos segundo a devida ordem'; os sacerdotes santificam-se e levam a Arca pelas varas aos ombros; Davi nomeia cantores com instrumentos de música com Asafe, Hemã e Etã, e dança jubiloso vestindo éfode de linho fino sob o desprezo de Mical.",
    exposition: "A maturidade do rei revela-se na capacidade de aprender com a disciplina de Deus e retificar os métodos litúrgicos segundo a Torá ('conforme a devida ordem'). O transporte correto da Arca transforma a tragédia anterior de Perez-Uzá em uma festa de santidade, aspersão de sangue, cânticos e regozijo público de toda a congregação.",
    life_application: 'Seja humilde para reconhecer falhas e realinhar suas práticas de vida aos mandamentos da Palavra de Deus. Faça a obra do Senhor com a atitude correta e com os métodos prescritos por Ele.',
  },
  {
    book: '1 Crônicas',
    chapter: 16,
    section_order: 1,
    section_title: 'O Salmo de Gratidão perante a Tenda: Louvai ao Senhor, Invocai o Seu Nome',
    verse_range: '1-43',
    biblical_text: "A Arca é colocada no meio da tenda, com sacrifícios pacíficos e distribuição generosa de pão, carne e passas ao povo; Davi entrega a Asafe o magnífico Salmo de Ações de Graças celebrando a aliança eterna com Abraão, a glória entre as nações ('Tremei diante dEle, todas as terras'), o regozijo da criação e o refrão: 'Rendei graças ao Senhor, porque Ele é bom, e a sua misericórdia dura para sempre'.",
    exposition: 'O Salmo composto por Davi (mosaico litúrgico unindo os Salmos 105, 96 e 106) marca o nascimento oficial da adoração comunitária contínua diante da Arca. O cronista ensina que a gratidão pelo favor histórico de Deus e o louvor alegre à Sua santidade sustentam a identidade do povo restaurado.',
    life_application: 'Cultive uma vida ininterrupta de adoração e ações de graças. Lembre-se diariamente dos livramentos e das misericórdias eternas de Deus, proclamando a Sua glória perante aqueles que estão ao seu redor.',
  },
  {
    book: '1 Crônicas',
    chapter: 17,
    section_order: 1,
    section_title: 'O Pacto Davídico: A Promessa Eterna do Trono e a Oração Humilde de Gratidão',
    verse_range: '1-27',
    biblical_text: "Davi expressa o desejo de edificar templo de cedro para Deus; à noite, o Senhor instrui Natã a declarar que não foi Davi quem Lhe edificaria casa, mas Deus quem edificaria para Davi uma dinastia perpétua: 'Confirmarei o seu trono para sempre'; Davi prostra-se perante o Senhor em reverente oração de louvor: 'Quem sou eu, Senhor Deus, e qual é a minha casa?'.",
    exposition: 'O capítulo 17 é a viga mestra da teologia messiânica de Crônicas: a promessa incondicional de que um descendente de Davi regerá o Reino eterno de Deus. O cronista sutiliza as referências ao pecado dinástico para enfatizar a garantia eterna da Aliança, que aponta de forma cabal para o reinado definitivo de Jesus Cristo.',
    life_application: 'Curve-se com humildade e gratidão diante das promessas soberanas e imerecidas de Deus. Não tente negociar com Deus ou fazer exigências; receba com temor o favor eterno que Ele derrama sobre a sua história.',
  },
  {
    book: '1 Crônicas',
    chapter: 18,
    section_order: 1,
    section_title: 'A Consolidação Militar das Fronteiras e a Consagração dos Metais do Despojo',
    verse_range: '1-17',
    biblical_text: "Davi vence e submete os filisteus, toma Gate, derrota Moabe impondo tributo; desbarata Hadadezer rei de Zobá e os sírios de Damasco; guarnições em Edom; Davi consagra ao Senhor todo o ouro, prata e bronze tomados de todas as nações gentílicas; o autor registra: 'O Senhor dava vitórias a Davi por onde quer que ia'.",
    exposition: "A expansão militar davídica não visava enriquecimento pessoal ou ostentação imperialista, mas a dedicação de recursos para a edificação futura do Templo do Senhor. O refrão bíblico 'o Senhor dava vitórias' desmascara qualquer jactância bélica, atribuindo todo o triunfo à providência soberana.",
    life_application: 'Consagre ao Senhor as conquistas materiais e profissionais que Ele lhe concede ao longo da jornada. Mantenha no coração a convicção clara de que é Deus quem concede capacidade para vencer as batalhas diárias.',
  },
  {
    book: '1 Crônicas',
    chapter: 19,
    section_order: 1,
    section_title: 'A Afronta dos Amonitas, a Humilhação dos Embaixadores e a Vitória em Frente Dupla',
    verse_range: '1-19',
    biblical_text: "Davi envia servos para consolar Hanum de Amom; os príncipes desconfiam e rapam suas barbas e cortam suas vestes pelas metades; Joabe e Abisai dividem o exército enfrentando simultaneamente os sírios e amonitas com a exortação: 'Sê forte pelo nosso povo e pelas cidades de nosso Deus; e faça o Senhor o que bem Lhe parecer'; vitória esmagadora de Israel e a submissão dos reis vassalos.",
    exposition: 'A quebra das leis diplomáticas antigas pelos amonitas precipitou uma guerra que ameaçava encurralar Israel. A liderança militar de Joabe e Abisai combina habilidade estratégica impecável com submissão à soberana vontade divina, ensinando a postura de quem luta com valentia sem presumir os desfechos.',
    life_application: 'Enfrente os desafios e pressões simultâneas com coragem, união e determinação. Faça o seu melhor no cumprimento do dever com afinco e deixe os resultados soberanos nas mãos de Deus.',
  },
  {
    book: '1 Crônicas',
    chapter: 20,
    section_order: 1,
    section_title: 'A Queda de Rabá de Amom e a Derrota dos Gigantes Filisteus de Gezer e Gate',
    verse_range: '1-8',
    biblical_text: 'Na primavera, Joabe cerca e destrói Rabá dos amonitas e Davi toma a preciosa coroa de ouro de seu rei; o texto registra batalhas sucessivas contra os gigantes filisteus remanescentes: Sibecai mata Sippai, Elanã mata o irmão de Golias de Gate, e Jônatas filho de Simeia mata um guerreiro gigante de vinte e quatro dedos que desafiava a Israel.',
    exposition: 'O cronista intencionalmente omite o episódio sombrio do pecado de Davi com Bate-Seba para focar a atenção do leitor na vitória final do reino davídico sobre os poderes opressores vizinhos. A queda sucessiva dos gigantes confirma que a fé e a valentia do rei multiplicaram-se nos corações dos soldados anônimos da nação.',
    life_application: 'Inspire fé, ousadia e coragem naqueles que caminham ao seu lado. Quando você persevera leal nos princípios de Deus, ajuda a formar pessoas valorosas capazes de derrubar gigantes em qualquer arena da vida.',
  },
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE book = '1 Crônicas' AND chapter = ?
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

const count = db.prepare("SELECT COUNT(*) as total FROM book_expositions WHERE book = '1 Crônicas'").get() as { total: number };
const chapters = db.prepare("SELECT DISTINCT chapter FROM book_expositions WHERE book = '1 Crônicas' ORDER BY chapter ASC").all() as { chapter: number }[];

console.log(`\n🎉 Seed de 1 Crônicas 11 a 20 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 1 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
