import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

interface ExpositionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const lamentacoes1_5Data: ExpositionSeed[] = [
  {
    book: 'Lamentações',
    chapter: 1,
    section_order: 1,
    section_title: 'A Cidade Solitária e a Princesa Feita Tributária: O Lamento Noturno de Sião e o Apelo aos Viajantes',
    verse_range: '1-22',
    biblical_text: 'Elegia poética sobre Jerusalém, a cidade antes populosa e ilustre entre as nações que agora jaz solitária como uma viúva desamparada, submetida a trabalhos forçados; chora amargamente pela noite afora com lágrimas constantes nas faces, sem encontrar consolador entre todos os seus antigos aliados que a traíram e se tornaram seus adversários; Judá foi levada ao cativeiro e habita entre as nações sem achar repouso; os caminhos de Sião pranteiam porque ninguém comparece às solenidades sagradas, suas portas estão desertas e seus sacerdotes gemem; a filha de Sião perdeu todo o seu esplendor e seus príncipes assemelham-se a corças famintas sem pasto perante os perseguidores; Jerusalém recorda no tempo de sua aflição todos os seus tesouros antigos enquanto os adversários zombam de sua queda; a personificação de Sião clama a todos os que passam pelo caminho: \'Atentai e vede se há dor como a minha dor, que me sobreveio e com a qual o Senhor me afligiu no dia do furor de sua ira\'; confessa com justiça que o Senhor é reto, pois ela mesma foi rebelde aos Seus mandamentos.',
    exposition: 'Lamentações 1 estabelece a forma lírica do qinah (cântico fúnebre) hebraico em estrutura acróstica alfabética. A personificação dramática da capital como mãe e viúva despojada recusa anestesiar a dor da derrota militar, transformando o luto público em confissão sincera de culpa e apelo moral à consciência dos povos diante do sofrimento imposto pelo julgamento divino.',
    life_application: 'Não esconda suas dores nem fuja da autorreflexão honesta nos momentos de sofrimento e crise. Tenha a humildade de reconhecer suas falhas perante Deus e busque o consolo genuíno que nasce do arrependimento e da verdade interior.'
  },
  {
    book: 'Lamentações',
    chapter: 2,
    section_order: 1,
    section_title: 'A Nuvem do Furor e a Ruína dos Muros de Sião: A Fome das Crianças e o Falso Conforto dos Videntes',
    verse_range: '1-22',
    biblical_text: 'O Senhor cobriu de nuvens a filha de Sião em Sua indignação, precipitando dos céus à terra a glória de Israel sem se lembrar do estrado dos Seus pés no dia da Sua ira; derrubou sem piedade as moradas de Jacó, quebrou a força defensiva e retirou a Sua destra protetora perante o avanço inimigo; o santuário e o tabernáculo foram tratados como choupanas de horta desmanchadas, fazendo cessar no templo as festas e os sábados; o Senhor determinou destruir a muralha da filha de Sião, estendendo a linha de medir e não retirando a mão antes de consumir os baluartes; portas afundaram na terra, os ferrolhos foram quebrados, o rei e os príncipes marcham entre gentios sem que haja instrução da lei, e nem os seus profetas encontram visão da parte de Deus; os anciãos assentam-se silenciosos no pó jogando terra sobre a cabeça; o poeta desfalece em lágrimas e comoção visceral contemplando crianças e lactentes desmaiando de sede e fome nos braços das mães pelas praças; denuncia os profetas da corte que anunciaram visões ilusórias e bajulações vãs em vez de exporem o pecado da cidade para evitar o cativeiro.',
    exposition: 'O capítulo 2 concentra-se no desmantelamento das instituições e defesas que Judá considerava invulneráveis. A destruição minuciosa do santuário e dos muros atesta que nenhum símbolo religioso tem autonomia perante o Deus soberano; a denúncia da cumplicidade pastoral dos falsos profetas desmascara a negligência de guias espirituais que anestesiaram a consciência coletiva com discursos fáceis.',
    life_application: 'Valorize a correção honesta e desconfie de discursos condescendentes que ignoram problemas reais e erros morais apenas para agradar ouvidos. Proteja e ampare os mais vulneráveis em tempos de dificuldade, agindo com responsabilidade e sensatez.'
  },
  {
    book: 'Lamentações',
    chapter: 3,
    section_order: 1,
    section_title: 'O Homem que Viu a Aflição e a Fidelidade do Criador: As Misericórdias Inesgotáveis e o Jugo na Juventude',
    verse_range: '1-66',
    biblical_text: 'Monólogo lírico do sofredor: \'Eu sou o homem que viu a aflição sob a vara do seu furor\'; relata ter sido conduzido em trevas, cercado por muros de pedras lavradas, com cadeias pesadas e oração sufocada; foi alvo de flechas e tornou-se escárnio de todo o povo, quebrando seus dentes com pedregulhos e cobrindo-o de cinzas; perdeu a paz e a expectativa terrena parecia findar; contudo, o texto dá uma guinada sublime de esperança: \'Quero trazer à memória o que me pode dar esperança: As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas compaixões não têm fim; renovam-se a cada manhã; grande é a tua fidelidade. O Senhor é a minha porção, diz a minha alma; portanto, esperarei nele\'; afirma que o Senhor é bom para quem espera nEle e para a alma que O busca; declara ser bom ao ser humano suportar o jugo na sua mocidade, calando-se em solitude e pondo a boca no pó com esperança; assegura que o Senhor não rejeita para sempre, pois embora cause dor, compadecer-se-á segundo a multidão de Suas misericórdias, não afligindo de bom grado os filhos dos homens; conclama ao exame criterioso dos caminhos para retorno ao Senhor, encerrando com o clamor das profundezas da cova onde Deus ouve e sussurra: \'Não temas\'.',
    exposition: 'Lamentações 3 é o centro teológico e literário axial do livro (acróstico triplo de 66 versos). O sofrimento existencial mais sombrio é confrontado e vencido pela teologia das misericórdias divinas (hesed): a certeza de que a fidelidade de Deus (emunah) transcende o colapso temporal e sustenta o ser humano na espera silenciosa e paciente, transformando o peso da disciplina em amadurecimento ético e espiritual.',
    life_application: 'Traga intencionalmente à memória aquilo que alimenta a sua esperança e confiança em Deus, sem se deixar sufocar pelas dores do presente. Lembre-se de que a misericórdia do Senhor se renova a cada amanhecer e que a paciência serena diante das provações forja um caráter maduro e inabalável.'
  },
  {
    book: 'Lamentações',
    chapter: 4,
    section_order: 1,
    section_title: 'O Ouro Escurecido e a Fome no Cerco: A Quebra do Fausto de Sião e o Copo Entregue a Edom',
    verse_range: '1-22',
    biblical_text: 'Lamento elegíaco sobre a desvalorização radical de Jerusalém: \'Como se escureceu o ouro! Como se mudou o ouro mais puro!\'; as pedras sagradas do santuário jazem espalhadas pelas esquinas de todas as ruas; os filhos nobres de Sião, antes avaliados a peso de ouro fino, são agora considerados como simples vasos de barro feitos pelo oleiro; as feras do deserto amamentam suas crias, mas o povo tornou-se cruel como os avestruzes no ermo; a língua do recém-nascido apega-se de sede ao céu da boca e crianças imploram por pão sem que ninguém lhes reparta; os que se banqueteavam com iguarias finas desfalecem nas ruas e os que se vestiam de púrpura abraçam montões de lixo; o castigo da iniquidade da filha do povo superou a súbita subversão de Sodoma; os nazireus, antes mais puros que a neve e mais alvos que o leite, têm agora rostos mais escuros que a fuligem, com a pele ressequida colada aos ossos como madeira; o texto expõe o horror do cerco extremo onde mãos de mães outrora compassivas cozinharam os próprios filhos para servirem de alimento; denuncia a culpa dos profetas e sacerdotes que derramaram sangue inocente na cidade; proclama que o cativeiro de Sião encerrou sua punição, profetizando que o cálice da ira divina passará agora para Edom, que se alegrava com a ruína de Judá.',
    exposition: 'O capítulo 4 retrata em cores contrastantes e cruas a desumanização biológica provocada pelo cerco babilônico. O desmoronamento estético da nobreza (o ouro que se embaça e a púrpura trocada pelo lixo) diagnostica o término da pretensão de invencibilidade aristocrática, concluindo com a lei moral da retribuição histórica: o opróbrio de Sião chega ao fim enquanto a soberba zombeteira de Edom é convocada a beber do mesmo cálice de juízo.',
    life_application: 'Compreenda a fragilidade das riquezas materiais, do status social e das aparências exteriores, que podem desfazer-se rapidamente em momentos de crise. Busque a verdadeira nobreza que procede do caráter íntegro e da compaixão solidária com quem sofre.'
  },
  {
    book: 'Lamentações',
    chapter: 5,
    section_order: 1,
    section_title: 'A Oração Comunitária dos Desamparados e a Coroa Caída: O Clamor da Conversão e o Reinado Eterno',
    verse_range: '1-22',
    biblical_text: 'Oração comunitária ardente: \'Lembra-te, Senhor, do que nos tem acontecido; atenta e olha para o nosso opróbrio\'; a herança da terra passou para mãos estranhas e as casas para forasteiros; a comunidade tornou-se órfã de pais e as mães viúvas desoladas; relata que pagam pela própria água que bebem e pela lenha que usam; enfrentam perseguição implacável no pescoço, trabalham até a exaustão sem repouso e estendem as mãos ao Egito e à Assíria em busca de simples sustento; confessam que seus pais pecaram e já não existem, mas os filhos carregam o fardo de suas iniquidades; escravos dominam sobre eles sem que haja quem os livre das suas mãos; obtêm o pão arriscando a própria vida diante da espada do deserto; a pele arde como forno sob o calor abrasador da fome; príncipes foram enforcados pelas mãos dos invasores e a face dos idosos não foi respeitada; jovens foram postos a girar a mó e rapazes tropeçam sob fardos pesados de lenha; os anciãos deixaram a praça e os jovens silenciaram suas músicas; declara com dor: \'Cessou o júbilo do nosso coração; converteu-se em lamento a nossa dança. Caiu a coroa da nossa cabeça; ai de nós, porque pecamos!\'; conclui confessando com reverência sublime: \'Tu, Senhor, permaneces para sempre; o teu trono subsiste de geração em geração; por que te esquecerias de nós para sempre? Converte-nos a ti, Senhor, e seremos convertidos; renova os nossos dias como dantes\'.',
    exposition: 'Lamentações 5 rompe a forma acróstica estrita para articular a oração comunitária final do livro em 22 versos de súplica coletiva. O reconhecimento lúcido da queda da coroa da dignidade humana conduz a comunidade para além da autoflagelação: diante da permanência perpétua do trono cósmico de Deus, os fiéis suplicam a iniciativa divina da conversão restauradora (\'hashivenu\'), afirmando que o renascimento histórico depende unicamente da soberana graça do Criador.',
    life_application: 'Apresente suas dificuldades e carências a Deus com honestidade, sem disfarces ou justificativas evasivas. Peça diariamente que o Senhor renove a sua vida, transforme seu coração e restabeleça a paz e a retidão em seus caminhos, confiando na fidelidade dEle que dura para sempre.'
  }
];

function seed() {
  console.log('Iniciando cadastro dos capítulos 1 a 5 de Lamentações...');

  const deleteStmt = db.prepare(`
    DELETE FROM book_expositions 
    WHERE (book = 'Lamentações' OR book = 'Lamentacoes' OR book LIKE '%Lamenta%') AND chapter = ?
  `);

  const insertStmt = db.prepare(`
    INSERT INTO book_expositions (
      book,
      chapter,
      section_order,
      section_title,
      verse_range,
      biblical_text,
      exposition,
      life_application
    ) VALUES (
      @book,
      @chapter,
      @section_order,
      @section_title,
      @verse_range,
      @biblical_text,
      @exposition,
      @life_application
    )
  `);

  const runTransaction = db.transaction((data: ExpositionSeed[]) => {
    const chapters = [...new Set(data.map(d => d.chapter))];
    for (const chap of chapters) {
      deleteStmt.run(chap);
    }

    for (const row of data) {
      insertStmt.run(row);
      console.log(`✓ Inserido Lamentações ${row.chapter} - Seção ${row.section_order}: ${row.section_title.substring(0, 50)}...`);
    }
  });

  runTransaction(lamentacoes1_5Data);
  console.log(`Concluído com sucesso! ${lamentacoes1_5Data.length} seções inseridas.`);
}

seed();
