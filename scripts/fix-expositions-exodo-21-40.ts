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

// 2. Dados exegéticos e expositivos calibrados individualmente para Êxodo 21 a 40
const exodoSegundaMetade: ExpositionSection[] = [
  // Êxodo 21
  {
    book: 'Êxodo',
    chapter: 21,
    section_order: 1,
    section_title: 'O Código da Aliança: Dignidade dos Servos e Limites da Violência',
    verse_range: '1-36',
    biblical_text: 'Estatutos sobre a alforria do servo hebreu no sétimo ano e o servo que prefere ter a orelha furada por amor à família; severas penas contra o sequestro, homicídio premeditado e a lei da justa retribuição contra agressões corporais.',
    exposition: 'A legislação civil do Sinai transforma o ambiente do direito no Antigo Oriente Próximo ao introduzir salvaguardas humanitárias inéditas para servos e escravos. A agressão a qualquer ser humano fere a imagem do Criador, exigindo justiça comedida e rejeitando abusos de poder tirânico.',
    life_application: 'Trate todos os seus colaboradores, familiares e dependentes com profunda dignidade e respeito. Seja movido por amor voluntário e fidelidade aos compromissos assumidos diante de Deus.'
  },

  // Êxodo 22
  {
    book: 'Êxodo',
    chapter: 22,
    section_order: 1,
    section_title: 'A Reparação Patrimonial, a Pureza Social e a Proteção aos Vulneráveis',
    verse_range: '1-31',
    biblical_text: 'Leis de restituição com acréscimo por furtos e danos à propriedade; rejeição absoluta da feitiçaria e da perversão; proibição expressa de afligir viúvas, órfãos e estrangeiros, bem como de cobrar juros do pobre: \'Se ele clamar a mim, eu o ouvirei, porque sou misericordioso\'.',
    exposition: 'A ordem social do povo da aliança equilibra o direito de propriedade com a responsabilidade solidária. Deus Se apresenta pessoalmente como o advogado de defesa dos desamparados, advertindo que o clamor do oprimido ecoa diretamente no trono da justiça divina.',
    life_application: 'Viva com rigorosa integridade financeira e responsabilidade civil. Nunca explore a necessidade alheia; seja compassivo e ampare aqueles que enfrentam vulnerabilidade econômica.'
  },

  // Êxodo 23
  {
    book: 'Êxodo',
    chapter: 23,
    section_order: 1,
    section_title: 'A Justiça nos Tribunais, o Descanso da Terra e o Anjo da Aliança',
    verse_range: '1-33',
    biblical_text: 'Proibição de seguir a maioria para praticar o mal ou favorecer ricos em juízo; o ano sabático para repouso da terra e dos pobres; as três festas anuais e a promessa do Anjo do Senhor que vai adiante de Israel para introduzi-lo na terra prometida.',
    exposition: 'A integridade judiciária requer coragem moral para resistir à pressão da multidão corrupta. O repouso setenal da agricultura ensina que a produtividade terrena depende do sustento soberano do Criador, enquanto o Anjo da Aliança garante condução e proteção infalível.',
    life_application: 'Não se conforme aos padrões corruptos da maioria nem faça concessões éticas em nome da conveniência. Mantenha seus passos firmes na verdade e confie na proteção do Senhor que vai adiante de você.'
  },

  // Êxodo 24
  {
    book: 'Êxodo',
    chapter: 24,
    section_order: 1,
    section_title: 'A Ratificação da Aliança no Sangue e a Ceia da Glória no Monte',
    verse_range: '1-18',
    biblical_text: 'Moisés lê o Livro da Aliança e asperge metade do sangue sobre o altar e a outra metade sobre o povo dizendo: \'Eis o sangue da aliança\'; os setenta anciãos sobem o monte, contemplam a Deus sobre um pavimento de safira, comem e bebem; Moisés entra na nuvem por quarenta dias.',
    exposition: 'O pacto do Sinai é selado com sacrifício e aspersão de sangue, reconciliando o povo com o Deus santo. A visão mística e solene dos líderes comendo e bebendo na presença divina sem serem consumidos prenuncia a comunhão eterna da Ceia e a paz operada pelo sangue de Cristo.',
    life_application: 'A nossa comunhão com Deus foi comprada pelo sangue precioso de Cristo. Aproxime-se da presença do Pai com temor reverente, alegria no coração e compromisso renovado de obedecer à Sua Palavra.'
  },

  // Êxodo 25
  {
    book: 'Êxodo',
    chapter: 25,
    section_order: 1,
    section_title: 'As Ofertas Voluntárias, a Arca da Aliança, a Mesa dos Pães e o Candelabro',
    verse_range: '1-40',
    biblical_text: 'Deus pede ofertas voluntárias de coração disposto (\'para que me façam um santuário, e eu possa habitar no meio deles\'); instruções detalhadas para construir a Arca da Aliança coberta de ouro com o Propiciatório e os querubins, a Mesa dos Pães e o Menorá de ouro puro batido.',
    exposition: 'O Tabernáculo materializa o plano da redenção: o Deus invisível e transcendente desce para habitar intimamente no meio do Seu povo. Cada peça aponta para Cristo: a Arca e o Propiciatório revelam Sua expiação; a Mesa, Seu sustento vital; e o Menorá, Sua luz inextinguível.',
    life_application: 'Oferte a Deus com alegria e espontaneidade de coração, nunca por imposição ou tristeza. Deixe Cristo ser o centro de adoração, o sustento da sua alma e a luz que guia seus caminhos.'
  },

  // Êxodo 26
  {
    book: 'Êxodo',
    chapter: 26,
    section_order: 1,
    section_title: 'A Estrutura das Cortinas, as Tábuas de Acácia e o Véu Sagrado',
    verse_range: '1-37',
    biblical_text: 'Prescrições sobre as dez cortinas de linho fino retorcido com querubins bordados, a cobertura de pelos de cabra, peles de carneiro tintas de vermelho e peles de texugo; as armações de madeira de acácia sobre bases de prata; e o véu divisório entre o Lugar Santo e o Santo dos Santos.',
    exposition: 'A arquitetura do santuário revela beleza discreta: o exterior rústico e resistente ao clima do deserto contrastava com o esplendor de ouro e tapeçaria interior. O véu espesso guardava a santidade inacessível do Santo dos Santos, véu este que se rasgou de alto a baixo na cruz (Mt 27:51).',
    life_application: 'A verdadeira beleza e nobreza cristã residem no interior do coração transformado, não em ostentações visíveis. Agradeça a Cristo pelo véu rasgado que hoje nos concede livre acesso ao Pai.'
  },

  // Êxodo 27
  {
    book: 'Êxodo',
    chapter: 27,
    section_order: 1,
    section_title: 'O Altar de Bronze dos Holocaustos, o Átrio e o Azeite Puro para a Lâmpada',
    verse_range: '1-21',
    biblical_text: 'Instruções sobre o grande Altar de Bronze com suas pontas e utensílios; as dimensões do pátio exterior delimitado por colunas e cortinas de linho; e a ordenança para os filhos de Israel trazerem azeite puro de oliveira para manter o candelabro ardendo continuamente.',
    exposition: 'Nenhum pecador podia aproximar-se do santuário sem primeiro passar pelo Altar de Bronze do sacrifício, ensinando que a reconciliação com o Deus santo exige necessariamente expiação vicária. O azeite puro e ininterrupto simboliza a vigilância e a luz perpétua do testemunho da fé.',
    life_application: 'Não há acesso a Deus sem o sacrifício de Jesus Cristo na cruz. Mantenha a chama da oração e da devoção pessoal acesa continuamente, abastecida pelo Espírito Santo todos os dias.'
  },

  // Êxodo 28
  {
    book: 'Êxodo',
    chapter: 28,
    section_order: 1,
    section_title: 'As Vestes Sacerdotais de Glória e Formosura e o Peitoral do Juízo',
    verse_range: '1-43',
    biblical_text: 'A consagração das vestes sagradas de Arão: o éfode com pedras de ônix nos ombros gravadas com os nomes das doze tribos, o Peitoral com doze pedras preciosas sobre o peito contendo o Urim e o Tumim, a túnica azul com campainhas de ouro e a lâmina de ouro na mitra: \'Santidade ao Senhor\'.',
    exposition: 'As vestes sacerdotais personificam o ministério de representação e intercessão. Arão carregava os nomes dos filhos de Israel sobre os seus ombros (lugar de força) e sobre o seu peito (lugar de amor), prefigurando Cristo que carrega Seu povo com fidelidade e poder perpétuo perante o trono de Deus.',
    life_application: 'Carregue a sua família, amigos e irmãos sobre os ombros da responsabilidade e sobre o peito da oração intercessória. Cultive uma vida cuja marca indelével seja a \'Santidade ao Senhor\'.'
  },

  // Êxodo 29
  {
    book: 'Êxodo',
    chapter: 29,
    section_order: 1,
    section_title: 'O Ritual de Consagração dos Sacerdotes e o Sacrifício Contínuo',
    verse_range: '1-46',
    biblical_text: 'Sete dias de consagração sacerdotal com lavamento em água, unção com óleo sagrado e aplicação do sangue sacrifical na orelha, polegar e pé de Arão e seus filhos; o mandamento perpétuo de oferecer um cordeiro pela manhã e outro ao entardecer com oferta de manjares e libação de vinho.',
    exposition: 'A consagração exige purificação total dos sentidos e membros para o serviço do Senhor. O sacrifício matutino e vespertino diário cercava a vida de Israel em uma atmosfera constante de perdão, comunhão e adoração ininterrupta, lembrando a dependência contínua da graça.',
    life_application: 'Comece o seu dia e encerre as suas noites com o coração voltado em adoração e entrega a Deus. Renove diariamente a sua consagração ao serviço do Reino dos Céus.'
  },

  // Êxodo 30
  {
    book: 'Êxodo',
    chapter: 30,
    section_order: 1,
    section_title: 'O Altar do Incenso, o Resgate do Censo, a Pia de Bronze e o Óleo Sagrado',
    verse_range: '1-38',
    biblical_text: 'O altar de ouro para queima de incenso aromático perpétuo; o pagamento do meio siclo de prata por cada homem contado como resgate por sua vida (rico e pobre pagando o mesmo); a bacia de bronze para os sacerdotes lavarem mãos e pés; e a fórmula exclusiva do óleo de unção e incenso santo.',
    exposition: 'O incenso perpétuo representa as orações dos santos subindo continuamente como aroma suave perante o trono celestial. A taxa igual do resgate comprova que perante Deus todas as almas têm exatamente o mesmo valor inestimável, independentemente de posses terrenas.',
    life_application: 'A oração fervorosa é como incenso suave que sobe ao céu em favor da sua casa e ministério. Lave seus pés e mãos na Palavra de Deus diariamente, mantendo-se puro e disponível para o serviço.'
  },

  // Êxodo 31
  {
    book: 'Êxodo',
    chapter: 31,
    section_order: 1,
    section_title: 'A Unção Artística de Bezalel e Aoliabe e o Sinal Perpétuo do Sábado',
    verse_range: '1-18',
    biblical_text: 'Deus enche Bezalel do Espírito Santo em sabedoria, entendimento e perícia artística para lavrar em ouro, prata, pedras e madeira, auxiliado por Aoliabe; a reafirmação categórica da guarda do sábado como sinal perpétuo de santificação; Deus entrega as duas tábuas do testemunho escritas pelo Seu dedo.',
    exposition: 'Esta é a primeira menção bíblica de alguém sendo \'cheio do Espírito Santo\', e ocorre sobre artífices e construtores manuais. Deus valoriza a criatividade artística e o trabalho técnico como vocação sagrada. O descanso sabático lembra que somos santificados pela graça, não pela agitação utilitária incessante.',
    life_application: 'Coloque seus dons profissionais, talentos manuais e criatividade a serviço do Reino de Deus. Reserve tempo sagrado de descanso para contemplar a bondade de Deus e renovar suas forças.'
  },

  // Êxodo 32
  {
    book: 'Êxodo',
    chapter: 32,
    section_order: 1,
    section_title: 'O Bezerro de Ouro, as Tábuas Quebradas e a Oração Intercessória de Moisés',
    verse_range: '1-35',
    biblical_text: 'Diante da demora de Moisés, o povo pressiona Arão e funde um bezerro de ouro, celebrando festa idólatra; Moisés desce com as duas tábuas e as quebra ao ver a vergonha do arraial; queima o ídolo, confronta Arão, os levitas se consagram executando os rebeldes, e Moisés oferece a própria vida em expiação pelo povo.',
    exposition: 'A apostasia do bezerro é a \'queda\' do Sinai: a tentativa carnal de substituir a dependência invisível por um ídolo palpável e manipulável. A grandeza de Moisés brilha em sua sublime intercessão (\'se não perdoares o seu pecado, risca-me do Teu livro\'), prefigurando o amor sacrificial de Cristo.',
    life_application: 'Não crie atalhos carnais quando os tempos de Deus parecerem demorados. Fuja da idolatria de tentar moldar Deus aos seus caprichos, e interceda com compaixão e fervor por aqueles que caíram em transgressão.'
  },

  // Êxodo 33
  {
    book: 'Êxodo',
    chapter: 33,
    section_order: 1,
    section_title: 'A Tenda do Encontro, o Clamor pela Presença e a Glória na Fenda da Rocha',
    verse_range: '1-23',
    biblical_text: 'Deus manda Israel avançar mas diz que não irá no meio deles para não consumi-los; Moisés arma a tenda fora do acampamento e conversa face a face com o Senhor; clama: \'Se a tua presença não for conosco, não nos faças subir daqui\'; Deus oculta Moisés na fenda da rocha e faz passar toda a Sua bondade.',
    exposition: 'A prosperidade material da terra prometida era desprovida de valor para Moisés sem a presença real de Deus. A rocha que abriga o profeta enquanto a glória passa simboliza o único refúgio seguro para o pecador: abrigados na fenda de Cristo, podemos contemplar a maravilhosa graça de Deus sem sermos consumidos.',
    life_application: 'Nunca aceite conquistas, sucessos ou novos projetos se a presença e a bênção de Deus não forem com você. A prioridade máxima da sua vida deve ser a intimidade com o Senhor e a busca diária da Sua presença.'
  },

  // Êxodo 34
  {
    book: 'Êxodo',
    chapter: 34,
    section_order: 1,
    section_title: 'As Novas Tábuas, a Proclamação do Caráter Divino e o Rosto Resplandecente',
    verse_range: '1-35',
    biblical_text: 'Moisés lavra duas novas tábuas; Deus desce na nuvem e proclama Seu Nome: \'Senhor, Deus compassivo, clemente, longânimo e grande em misericórdia e fidelidade\'; renova a aliança e adverte contra altares pagãos; Moisés desce do monte com o rosto resplandecendo pela comunhão e precisa pôr um véu.',
    exposition: 'A confissão do caráter de Javé em Êxodo 34:6-7 é o credo teológico supremo do Antigo Testamento, onde a graça abundante convive com a santidade justa. O resplendor na face de Moisés demonstra o poder transformador da intimidade com Deus, antecipando a glória superior do Evangelho (2Co 3:18).',
    life_application: 'A verdadeira comunhão diária com Deus deixa marcas visíveis no nosso temperamento, olhar e conduta. Deixe a luz da graça e da paciência de Deus resplandecer no seu testemunho diário.'
  },

  // Êxodo 35
  {
    book: 'Êxodo',
    chapter: 35,
    section_order: 1,
    section_title: 'O Sábado Sagrado e a Generosidade Espontânea do Povo de Coração Movido',
    verse_range: '1-35',
    biblical_text: 'Moisés convoca a congregação reafirmando o sábado do Senhor; pede ofertas voluntárias; homens e mulheres cujo coração foi movido trazem joias, fios azuis, púrpura, linho e madeira; Bezalel e Aoliabe são nomeados instrutores cheios do Espírito para coordenar os trabalhos.',
    exposition: 'A reconstrução da comunhão após a crise do bezerro é marcada por extraordinária onda de generosidade espontânea. Ninguém foi constrangido ou extorquido; o motor de todas as ofertas e trabalhos técnicos foi o coração voluntário e comovido pela misericórdia de Deus.',
    life_application: 'Tudo o que fizermos para a obra do Senhor deve brotar de um coração grato e voluntário. Dedique suas finanças, dons manuais e habilidades intelectuais com espírito generoso e alegre.'
  },

  // Êxodo 36
  {
    book: 'Êxodo',
    chapter: 36,
    section_order: 1,
    section_title: 'A Abundância da Dádiva e a Confecção das Cortinas do Santuário',
    verse_range: '1-38',
    biblical_text: 'O povo traz ofertas com tamanha abundância que os artífices pedem a Moisés que ordene a suspensão das doações (\'o povo traz muito mais do que basta\'); confecção minuciosa das cortinas de linho e querubins, das coberturas de peles e das tábuas com travessas douradas.',
    exposition: 'Este é um momento glorioso e raro na história: a liderança é forçada a pedir que o povo pare de doar por haver sobra de recursos. A reverência e a paixão pela presença de Deus superaram o apego material, resultando em edificação fiel segundo o modelo revelado.',
    life_application: 'Quando a visão de Deus é abraçada com integridade pela comunidade, a generosidade transborda e nada falta. Pratique uma administração de recursos tão transparente e honrada que inspire confiança em todos.'
  },

  // Êxodo 37
  {
    book: 'Êxodo',
    chapter: 37,
    section_order: 1,
    section_title: 'A Construção da Arca da Aliança, da Mesa, do Candelabro e do Altar do Incenso',
    verse_range: '1-29',
    biblical_text: 'Bezalel constrói a Arca de madeira de acácia forrada de ouro puro por dentro e por fora, forja os querubins de ouro batido sobre o Propiciatório; constrói a Mesa dos Pães, o Menorá de seis braços com copos em forma de amêndoa, o Altar de Incenso e o azeite de unção puro.',
    exposition: 'O capítulo demonstra fidelidade absoluta entre a ordem recebida no monte e a execução concreta no vale. A excelência artística dos artesãos reflete o cuidado meticuloso com a santidade das mobílias sagradas onde Deus prometeu Se manifestar.',
    life_application: 'Execute as orientações da Palavra de Deus com dedicação e esmero nos mínimos detalhes. Não faça as coisas do Reino de forma relaxada; entregue o melhor da sua capacidade com integridade.'
  },

  // Êxodo 38
  {
    book: 'Êxodo',
    chapter: 38,
    section_order: 1,
    section_title: 'O Altar do Holocausto, a Pia dos Espelhos e a Contabilidade das Ofertas',
    verse_range: '1-31',
    biblical_text: 'Construção do Altar de Bronze e da bacia de bronze feita com os espelhos das mulheres que ministravam à porta da tenda; ereção das cortinas do átrio; e a prestação de contas pública e rigorosa de todo o ouro, prata e bronze empregados no santuário sob a supervisão de Itamar.',
    exposition: 'O gesto piedoso das mulheres de doar seus espelhos de bronze simboliza a renúncia da vaidade exterior em favor da purificação sacerdotal. A prestação de contas pública dos metais preciosos estabelece o padrão bíblico inegociável de transparência financeira no ministério.',
    life_application: 'Renuncie à vaidade egoísta e coloque suas paixões a serviço da santidade de Deus. Pratique absoluta transparência, honestidade e clareza na prestação de contas da sua vida e trabalho.'
  },

  // Êxodo 39
  {
    book: 'Êxodo',
    chapter: 39,
    section_order: 1,
    section_title: 'A Confecção das Vestes Sagradas e a Inspeção Final de Moisés',
    verse_range: '1-43',
    biblical_text: 'Confecção do éfode, peitoral com suas pedras, túnica com campainhas e a lâmina de ouro \'Santidade ao Senhor\'; a entrega de toda a obra concluída a Moisés; o texto repete o refrão: \'como o Senhor ordenara a Moisés\'; Moisés inspeciona toda a obra e abençoa os realizadores.',
    exposition: 'A repetição enfática de que tudo foi executado exatamente \'como o Senhor ordenara\' atesta a obediência perfeita da congregação. Moisés contempla a fidelidade dos artesãos e abençoa a comunidade, demonstrando a aprovação profética sobre o trabalho bem concluído.',
    life_application: 'A obediência detalhada à vontade de Deus atrai a Sua bênção e aprovação. Conclua com integridade aquilo que você começou, mantendo a fidelidade até o último detalhe.'
  },

  // Êxodo 40
  {
    book: 'Êxodo',
    chapter: 40,
    section_order: 1,
    section_title: 'A Ereção do Santuário e a Glória do Senhor que Enche o Tabernáculo',
    verse_range: '1-38',
    biblical_text: 'No primeiro dia do primeiro mês do segundo ano, o Tabernáculo é totalmente erguido, ungido e as peças colocadas em seus devidos lugares; a nuvem cobre a Tenda da Congregação e a glória do Senhor enche o tabernáculo de modo que Moisés não podia entrar; a nuvem passa a guiar Israel em todas as suas jornadas.',
    exposition: 'O livro de Êxodo, que começou nas trevas da escravidão com tijolos no Egito, culmina com a glória radiante de Deus descendo para habitar no meio do Seu povo libertado. O Tabernáculo não era obra vazia de arquitetura humana, mas o lar terreno da majestade santa e a bússola viva de Israel pelo deserto.',
    life_application: 'O propósito final da nossa salvação é a habitação íntima de Deus no nosso coração. Deixe a glória do Senhor encher a sua vida, direcionar cada decisão e guiar com segurança todas as jornadas da sua peregrinação terrena.'
  }
];

// 3. Atualizar em transação os capítulos 21 a 40 de Êxodo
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
  for (const item of exodoSegundaMetade) {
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

const totalExodo = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Êxodo') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Êxodo') as { chapter: number }[];

console.log('\n🎉 Calibração de Êxodo 21 a 40 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Êxodo: ${totalExodo.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Êxodo: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
