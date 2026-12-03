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
    chapter: 21,
    section_order: 1,
    section_title: 'A Provocação de Satanás, o Censo da Autoconfiança e o Altar na Eira de Ornã',
    verse_range: '1-30',
    biblical_text: 'Satanás incita Davi a levantar o censo militar de Israel desconsiderando os protestos de Joabe; ferido de culpa moral, Davi escolhe cair nas mãos do Senhor perante a peste; vê o Anjo com a espada desembainhada estendida sobre Jerusalém; adquire a eira de Ornã, o jebuseu, por seiscentos siclos de ouro recusando ofertar sem custo; Deus responde com fogo do céu sobre o altar.',
    exposition: 'O cronista introduz a figura do acusador espiritual (Satanás) como agente da tentação à soberba militar. O ponto culminante do episódio é a identificação topográfica e teológica da eira de Ornã como o lugar sagrado onde o juízo cessou pela expiação, tornando-se o local perpétuo da edificação do Templo de Jerusalém.',
    life_application: 'Não coloque a sua confiança nos números das suas forças humanas ou recursos materiais. Quando falhar, corra imediatamente para os braços da misericórdia de Deus e pratique uma adoração que custe a entrega sincera do coração.',
  },
  {
    book: '1 Crônicas',
    chapter: 22,
    section_order: 1,
    section_title: 'A Preparação Abundante dos Materiais e o Encargo Pastoral a Salomão',
    verse_range: '1-19',
    biblical_text: "Davi declara: 'Aqui estará a Casa do Senhor Deus'; prepara ferro, bronze incalculável e madeira de cedro em abundância antes de sua morte dizendo: 'Salomão é moço e inexperiente, e a casa há de ser grandiosa'; encarrega Salomão de edificar o Templo lembrando que suas próprias mãos foram impedidas por terem derramado muito sangue em guerras, exortando-o à prudência e obediência à Lei.",
    exposition: 'A generosidade desinteressada de Davi atinge um dos momentos mais sublimes da história sagrada: ciente de que não teria o privilégio de ver a obra erguida em seu próprio nome, dedica os últimos anos de vida e finanças para acumular tesouros e preparar o terreno para que a próxima geração triunfasse com facilidade.',
    life_application: 'Trabalhe e prepare com dedicação e amor as bases para o sucesso da geração que virá depois de você. Seja um facilitador dos propósitos de Deus na vida dos seus filhos e discípulos, sem disputar protagonismo pessoal.',
  },
  {
    book: '1 Crônicas',
    chapter: 23,
    section_order: 1,
    section_title: 'O Censo e a Reorganização dos Trinta e Oito Mil Levitas',
    verse_range: '1-32',
    biblical_text: 'Davi, velho e farto de dias, proclama Salomão rei; organiza os trinta e oito mil levitas a partir de trinta anos: vinte e quatro mil para coordenar a obra do Templo, seis mil oficiais e juízes, quatro mil porteiros e quatro mil para louvar ao Senhor com instrumentos; redefine a função levítica: com a Arca repousando em Jerusalém, o ofício foca na guarda dos átrios, pureza das coisas santas e no louvor matutino e vespertino.',
    exposition: 'A transição do santuário móvel do deserto para o Templo fixo em Jerusalém exige atualização administrativa inspirada. Os levitas não precisavam mais carregar estacas e cortinas nos ombros, sendo comissionados para a educação jurídica do povo e para a liturgia permanente do louvor e das ações de graças.',
    life_application: 'Saiba adaptar métodos, rotinas e estruturas operacionais quando Deus introduzir novas estações na sua vida. Mantenha o coração pronto para servir com excelência nas funções que o tempo presente exige.',
  },
  {
    book: '1 Crônicas',
    chapter: 24,
    section_order: 1,
    section_title: 'As Vinte e Quatro Turmas Sacerdotais dos Filhos de Arão',
    verse_range: '1-31',
    biblical_text: 'Davi distribui os descendentes de Eleazar e Itamar por sortes na presença do rei e dos chefes dos pais, dividindo o sacerdócio em vinte e quatro turmas alternadas para servir continuamente no santuário; sorteio equitativo sem privilégios entre irmãos mais velhos e mais moços.',
    exposition: 'A ordem litúrgica bíblica rejeita a anarquia e o partidarismo humano. A divisão das vinte e quatro turmas sacerdotes por sortes perante o Senhor garantia imparcialidade e rotação harmoniosa do culto ao longo do ano sagrado, ordem que perdurou até os dias do Novo Testamento (da qual fazia parte Zacarias, pai de João Batista - Lc 1:5).',
    life_application: 'Estruture suas responsabilidades com ordem, justiça e equilíbrio de oportunidades para todos. A ordem e a transparência em qualquer projeto ou comunidade cooperam para a preservação da paz e da santidade.',
  },
  {
    book: '1 Crônicas',
    chapter: 25,
    section_order: 1,
    section_title: 'Os Cantores e Músicos do Templo: O Ministério da Profecia com Instrumentos',
    verse_range: '1-31',
    biblical_text: "Davi e os chefes do exército separam para o ministério os filhos de Asafe, Hemã e Jedutum para 'profetizarem com harpas, alaúdes e címbalos'; duzentos e oitenta e oito mestres instruídos no canto do Senhor; distribuição em vinte e quatro turmas por sortes, tanto o mestre quanto o discípulo.",
    exposition: 'O texto estabelece a mais profunda teologia bíblica da música sagrada: o louvor instrumental e coral é definido como ministério profético ordenado para proclamar a Palavra com beleza artística e unção espiritual. A inclusão de mestres e aprendizes lado a lado reflete a preocupação com a capacitação contínua de novas gerações.',
    life_application: 'Trate a adoração, a música e a arte cristã com rigor espiritual e esmero técnico. Use seus dons artísticos não para autopromoção vaidosa, mas como veículo profético da mensagem de esperança e verdade do Evangelho.',
  },
  {
    book: '1 Crônicas',
    chapter: 26,
    section_order: 1,
    section_title: 'A Guarda Fiel dos Porteiros, os Tesouros Sagrados e os Oficiais da Administração Civil',
    verse_range: '1-32',
    biblical_text: "As turmas de porteiros valorosos lideradas por Meselemias e Obede-Edom ('porque Deus o abençoara'); a distribuição das quatro portas cardeais e da câmara dos depósitos; a gestão dos tesouros da Casa de Deus e dos despojos consagrados em batalhas; os juízes e intendentes para os negócios exteriores do reino a oeste e leste do Jordão.",
    exposition: 'A santidade do Reino abrange desde os portões do Templo até a administração tributária e a justiça civil nas fronteiras. A bênção concedida a Obede-Edom frutificou em filhos capacitados e valorosos para a guarda do santuário, demonstrando que a hospitalidade sincera para com Deus gera bênçãos geracionais duradouras.',
    life_application: 'Zele com integridade pela segurança, gestão de recursos e administração honesta nas suas áreas de trabalho. Todas as esferas da vida, quando exercidas com fidelidade e integridade moral, servem à glória de Deus.',
  },
  {
    book: '1 Crônicas',
    chapter: 27,
    section_order: 1,
    section_title: 'A Estrutura Militar dos Doze Meses, os Chefes das Tribos e os Administradores do Patrimônio Real',
    verse_range: '1-34',
    biblical_text: 'As doze divisões militares de vinte e quatro mil homens servindo em sistema de revezamento de um mês ao ano sob o comando geral de Joabe; os príncipes governadores das doze tribos; os administradores patrimoniais zelando pelas searas, vinhas, olivais, gados e rebanhos; os conselheiros pessoais de Davi: Aitofel, Husai o amigo do rei, e Joiada com Abiatar.',
    exposition: 'O sistema militar e econômico de Davi evidencia gestão moderna e equilibrada: o serviço militar por revezamento mensal evitava a militarização permanente da sociedade e permitia que os homens cuidassem de suas famílias e lavouras. A diversidade de administradores e conselheiros garantiu sustentabilidade ao Estado.',
    life_application: 'Planeje e organize seus projetos com equilíbrio, respeitando o tempo de trabalho e o tempo de repouso familiar dos seus colaboradores. Busque conselheiros sábios e leais para orientar suas decisões com prudência.',
  },
  {
    book: '1 Crônicas',
    chapter: 28,
    section_order: 1,
    section_title: 'A Assembleia Solene de Jerusalém: A Planta do Templo pelo Espírito e a Coragem para Edificar',
    verse_range: '1-21',
    biblical_text: "Davi convoca todos os líderes de Israel; põe-se em pé e declara a escolha divina de Salomão e da linhagem de Judá; entrega publicamente a Salomão a planta detalhada do pórtico, edifícios, tesourarias e do carro dos querubins dada por escrito pelo Espírito Santo; exorta: 'Esforça-te, e tem bom ânimo, e faze a obra; não temas, nem te desanimes, porque o Senhor Deus está contigo'.",
    exposition: 'A planta do Templo não foi fruto do capricho arquitetônico humano de Davi, mas revelação transmitida pelo Espírito de Deus, exatamente como o modelo do Tabernáculo fora entregue a Moisés no Sinai. A exortação paternal de Davi ecoa o comissionamento de Josué, transmitindo autoridade e segurança espiritual ao jovem sucessor.',
    life_application: 'Não desanime perante a magnitude dos desafios que Deus colocou diante de você. Se a visão e os projetos procedem do Espírito Santo, avance com coragem e determinação, pois o Senhor sustentará cada etapa da obra.',
  },
  {
    book: '1 Crônicas',
    chapter: 29,
    section_order: 1,
    section_title: 'A Magnífica Oração de Gratidão, as Ofertas de Coração Íntegro e o Repouso Glorioso de Davi',
    verse_range: '1-30',
    biblical_text: "Davi doa ouro de Ofir e prata do seu tesouro particular para o Templo e desafia os líderes, que ofertam com alegria e coração voluntário; Davi pronuncia a imortal bênção litúrgica: 'Tua é, Senhor, a magnificência, o poder, a glória, a vitória e a majestade... porque tudo vem de ti, e do que é teu to damos'; Salomão é ungido pela segunda vez; morre Davi em boa velhice, farto de dias, riquezas e glória.",
    exposition: 'O encerramento de 1 Crônicas é uma das páginas mais sublimes de toda a Escritura: a doxologia de Davi estabelece que o ser humano não pode enriquecer a Deus, pois somos meros forasteiros e peregrinos devolvendo ao Criador o que já Lhe pertence por direito eterno. O reinado de Davi conclui em paz, glória e adoração irrestrita.',
    life_application: 'Reconheça que tudo o que você possui — finanças, talentos, saúde e conquistas — provém da soberania de Deus. Doe com alegria, viva com generosidade e encerre cada ciclo da sua história rendendo toda a glória e honra ao Senhor.',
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

console.log(`\n🎉 Seed de 1 Crônicas 21 a 29 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de 1 Crônicas: ${count.total}`);
console.log(`📑 Total de Capítulos Disponíveis em 1 Crônicas: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
