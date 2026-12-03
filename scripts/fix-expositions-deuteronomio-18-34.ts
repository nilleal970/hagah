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

// 2. Dados exegéticos e expositivos calibrados individualmente para Deuteronômio 18 a 34
const deuteronomioSegundaMetade: ExpositionSection[] = [
  // Deuteronômio 18
  {
    book: 'Deuteronômio',
    chapter: 18,
    section_order: 1,
    section_title: 'A Porção dos Levitas, a Rejeição ao Ocultismo e o Profeta como Moisés',
    verse_range: '1-22',
    biblical_text: 'O sustento sacerdotal; a abominação de adivinhações, feitiçarias e consulta aos mortos; a grande promessa messiânica: \'O Senhor teu Deus te suscitará um profeta do meio de ti, de teus irmãos, como eu; a ele ouvireis\'.',
    exposition: 'Deus proíbe qualquer tentativa de manipular o futuro através do ocultismo, apontando para a verdadeira revelação divina que culmina em Cristo, o Profeta supremo superior a Moisés cuja palavra traz vida e juízo.',
    life_application: 'Não busque orientação em fontes ocultas ou supersticiosas. Ouça a voz de Jesus Cristo revelada nas Escrituras e submeta o seu futuro à soberania de Deus.'
  },

  // Deuteronômio 19
  {
    book: 'Deuteronômio',
    chapter: 19,
    section_order: 1,
    section_title: 'As Cidades de Refúgio, os Limites da Propriedade e as Testemunhas no Tribunal',
    verse_range: '1-21',
    biblical_text: 'A instituição de cidades de refúgio com caminhos desimpedidos para o homicida involuntário; proibição de mudar marcos de terra do vizinho; e a exigência de duas ou três testemunhas para validar uma acusação contra falsos testemunhos.',
    exposition: 'A justiça bíblica protege a vida inocente contra a vingança descontrolada e salvaguarda a verdade jurídica nos tribunais. A punição exemplar contra falsas testemunhas impedia que o sistema judicial fosse usado como arma de difamação.',
    life_application: 'Zele pela justiça e pela verdade nas suas palavras. Nunca tome decisões baseadas em fofocas ou relatos unilaterais; busque evidências e defenda a integridade do próximo.'
  },

  // Deuteronômio 20
  {
    book: 'Deuteronômio',
    chapter: 20,
    section_order: 1,
    section_title: 'A Conduta Ética na Guerra e o Papel do Encorajamento Espiritual',
    verse_range: '1-20',
    biblical_text: 'O sacerdote exorta as tropas antes do combate: \'Não desmaie o vosso coração\'; dispensa dos que construíram casa nova, plantaram vinha ou estavam amedrontados; ofertas de paz antes do cerco e proibição de cortar árvores frutíferas.',
    exposition: 'A guerra em Israel não era movida por ferocidade cega, mas disciplinada por princípios éticos. A dispensa dos temerosos e a preservação ecológica das árvores demonstram moderação singular frente à barbárie dos impérios vizinhos.',
    life_application: 'Nas batalhas espirituais e desafios da vida, lembre-se de que a força da vitória provém do Senhor. Mantenha princípios éticos inegociáveis mesmo nos momentos de maior pressão e conflito.'
  },

  // Deuteronômio 21
  {
    book: 'Deuteronômio',
    chapter: 21,
    section_order: 1,
    section_title: 'A Expiação por Crime Oculto, a Proteção Familiar e o Suspenso no Madeiro',
    verse_range: '1-23',
    biblical_text: 'O rito dos anciãos lavando as mãos sobre uma bezerra por sangue inocente não solucionado; direitos do primogênito de mulher não amada; tratamento do filho contumaz; e a lei do criminoso exposto: \'o pendurado no madeiro é maldito de Deus\'.',
    exposition: 'Nenhum sangue inocente pode ser ignorado pela comunidade santa sem expiação. A declaração de que o homem suspenso no madeiro é maldito ganha seu significado cósmico em Gálatas 3:13, onde Cristo Se fez maldição em nosso lugar para nos resgatar da Lei.',
    life_application: 'Cristo assumiu a maldição do nosso pecado na cruz para nos conceder a bênção eterna da reconciliação. Viva com gratidão pelo resgate imerecido que você recebeu do Salvador.'
  },

  // Deuteronômio 22
  {
    book: 'Deuteronômio',
    chapter: 22,
    section_order: 1,
    section_title: 'A Solidariedade com o Próximo, a Ordem da Criação e a Dignidade Matrimonial',
    verse_range: '1-30',
    biblical_text: 'O dever de devolver o animal desgarrado do irmão; proteção a ninhos de aves; guarda-corpo no telhado para segurança civil; leis sobre integridade nos tecidos e proteção severa à reputação moral da mulher contra difamações infundadas.',
    exposition: 'A santidade manifesta-se nos cuidados práticos com a segurança física do próximo (o parapeito na casa) e na defesa da honra feminina contra acusações levianas. A fé bíblica permeia o respeito à vida, à propriedade alheia e à preservação da ordem criada.',
    life_application: 'Cuide da segurança e do bem-estar das pessoas ao seu redor. Pratique a solidariedade diária, seja atencioso com as necessidades do irmão e proteja a reputação da sua família.'
  },

  // Deuteronômio 23
  {
    book: 'Deuteronômio',
    chapter: 23,
    section_order: 1,
    section_title: 'A Pureza da Comunidade, o Acolhimento ao Escravo Fugitivo e a Palavra do Voto',
    verse_range: '1-25',
    biblical_text: 'Limites de admissão na congregação; santidade e higiene no arraial militar; ordem inédita no mundo antigo de não devolver o escravo fugitivo ao seu senhor; proibição de cobrar juros do irmão hebreu e o dever solene de cumprir votos pronunciados.',
    exposition: 'A proibição de extraditar escravos fugitivos contrastava frontalmente com as leis brutais do Código de Hamurabi, tornando Israel um solo de asilo e misericórdia. O rigor na pureza do acampamento lembrava que a presença do Deus santo exige vigilância moral e física.',
    life_application: 'Seja um canal de acolhimento e proteção para quem busca recomeço e socorro. Cumpra com integridade os votos e promessas que você empenhou diante de Deus e dos homens.'
  },

  // Deuteronômio 24
  {
    book: 'Deuteronômio',
    chapter: 24,
    section_order: 1,
    section_title: 'A Proteção aos Mais Fracos: Casamento, Salários Pontuais e as Sobras dos Campos',
    verse_range: '1-22',
    biblical_text: 'Limites à dissolução matrimonial; isenção de serviço militar por um ano para o recém-casado alegrar sua esposa; pagamento diário obrigatório ao diarista pobre antes do pôr do sol; e o mandamento de deixar espigas, azeitonas e uvas esquecidas para órfãos e viúvas.',
    exposition: 'O capítulo é um monumento à justiça social e compassiva. Reter o salário do trabalhador humilde ao anoitecer era considerado pecado grave contra Deus, e as sobras dos campos garantiam dignidade aos necessitados por meio do trabalho de respigar.',
    life_application: 'Honre pontualmente seus compromissos financeiros e pague com dignidade os seus colaboradores. Exercite generosidade voluntária, deixando margens em seus recursos para abençoar os vulneráveis.'
  },

  // Deuteronômio 25
  {
    book: 'Deuteronômio',
    chapter: 25,
    section_order: 1,
    section_title: 'A Moderação na Disciplina, o Casamento Levirato e os Pesos Justos',
    verse_range: '1-19',
    biblical_text: 'Limite de quarenta açoites para não aviltar o infrator; proibição de atar a boca do boi que debulha; a lei do levirato para preservar o nome da família falecida; e a exigência de pesos e medidas justos no comércio, condenando a perfídia traiçoeira de Amaleque.',
    exposition: 'A moderação nos castigos protegia a dignidade humana do transgressor perante a congregação. A exigência de pesos perfeitos no comércio comprova que a justiça de Deus reprova fraudes e desonestidades mercantis, unindo ética de mercado à adoração espiritual.',
    life_application: 'Pratique honestidade inegociável nos negócios, orçamentos e transações comerciais. Trate seus subordinados e até os animais de trabalho com consideração e moderação digna.'
  },

  // Deuteronômio 26
  {
    book: 'Deuteronômio',
    chapter: 26,
    section_order: 1,
    section_title: 'A Confissão das Primícias e a Declaração de Povo Especial',
    verse_range: '1-19',
    biblical_text: 'A entrega solene do cesto de primícias no santuário com a confissão litúrgica: \'Um arameu errante foi meu pai... e o Senhor nos tirou do Egito com mão poderosa\'; o dízimo da assistência social do terceiro ano e o pacto mútuo de pertencer exclusivamente ao Senhor.',
    exposition: 'A oferta de primícias conecta a adoração à memória da graça salvadora: o israelita lembrava que sua origem era de um nômade desamparado e escravo, e que toda a terra e fartura eram dádivas imerecidas. A generosidade é fruto inevitável da gratidão histórica.',
    life_application: 'Lembre-se sempre de onde Deus o tirou pela Sua misericórdia. Apresente as primícias das suas conquistas em ações de graças, reconhecendo que tudo o que você possui provém da graça do Pai.'
  },

  // Deuteronômio 27
  {
    book: 'Deuteronômio',
    chapter: 27,
    section_order: 1,
    section_title: 'As Pedras Encaliçadas no Monte Ebal e as Maldições contra Pecados Ocultos',
    verse_range: '1-26',
    biblical_text: 'A ordem de erigir grandes pedras caiadas com a Lei gravada e um altar de pedras brutas no monte Ebal; seis tribos no monte Gerizim para abençoar e seis no monte Ebal para pronunciar as doze maldições contra pecados cometidos em segredo, com todo o povo respondendo: \'Amém\'.',
    exposition: 'O altar de sacrifício erguido exatamente no monte Ebal (lugar da maldição) ensina que a reconciliação e a expiação do pecado operam exatamente onde o pecado condena. As maldições focam desvios ocultos (idolatria secreta, desonra aos pais e opressão do vulnerável), provando que Deus vê o que está em segredo.',
    life_application: 'Não viva com hipocrisia ou pecados ocultos no coração imaginando que ninguém vê. O Senhor sonda os pensamentos secretos; purifique sua vida na presença dEle e viva em integridade à luz do dia.'
  },

  // Deuteronômio 28
  {
    book: 'Deuteronômio',
    chapter: 28,
    section_order: 1,
    section_title: 'O Panorama das Bênçãos da Obediência e as Advertências do Cativeiro',
    verse_range: '1-68',
    biblical_text: 'Promessas exuberantes de bênçãos na cidade, no campo, na família e nas colheitas para a fidelidade atenta à aliança; advertências proféticas estarrecedoras de secas, pragas, cercos militares impiedosos e dispersão entre as nações para a apostasia obstinada.',
    exposition: 'Deuteronômio 28 é o mapa profético da história futura de Israel, prevendo com detalhes assustadores o cerco de Jerusalém e o exílio babilônico séculos antes de acontecerem. Deus não é pego de surpresa; Ele estabelece a solene seriedade das escolhas morais da comunidade.',
    life_application: 'A obediência aos princípios divinos produz frutos de paz, harmonia e segurança espiritual. Escolha o caminho da fidelidade e colha os benefícios de viver sob o favor e a aliança com Deus.'
  },

  // Deuteronômio 29
  {
    book: 'Deuteronômio',
    chapter: 29,
    section_order: 1,
    section_title: 'A Renovação da Aliança em Moabe e as Coisas Encobertas',
    verse_range: '1-29',
    biblical_text: 'Moisés renova o pacto perante todos — dos líderes aos rachadores de lenha e estrangeiros; adverte contra a raiz amarga que se vangloria na própria rebelião; e declara a regra de ouro: \'As coisas encobertas pertencem ao Senhor nosso Deus, mas as reveladas pertencem a nós e a nossos filhos para sempre\'.',
    exposition: 'A responsabilidade humana apoia-se na clareza da revelação divina. Não cabe ao homem especular sobre mistérios ocultos inacessíveis, mas obedecer com diligência à verdade moral e espiritual já revelada e colocada ao alcance de todos na Palavra.',
    life_application: 'Não perca tempo com especulações infrutíferas ou ansiedades sobre o que Deus não revelou. Concentre suas energias em praticar com lealdade os mandamentos e valores que já estão claramente declarados nas Escrituras.'
  },

  // Deuteronômio 30
  {
    book: 'Deuteronômio',
    chapter: 30,
    section_order: 1,
    section_title: 'A Circuncisão do Coração no Arrependimento e a Escolha entre a Vida e a Morte',
    verse_range: '1-20',
    biblical_text: 'A promessa de restauração após o exílio quando o povo se arrepender de coração; Deus circuncidará o coração de Israel; a proximidade da Palavra (\'está na tua boca e no teu coração\'); o apelo irrevogável: \'Pus diante de ti a vida e a morte, a bênção e a maldição; escolhe, pois, a vida, para que vivas\'.',
    exposition: 'O ápice do livro é o chamado à conversão pessoal e comunitária. A Palavra de Deus não é utopia inalcançável nos céus nem além do oceano; ela está acessível e próxima. O apóstolo Paulo cita este texto em Romanos 10 para fundamentar a mensagem da salvação pela fé em Cristo.',
    life_application: 'A decisão da fé é urgente e intransferível. Escolha a vida, escolha Cristo e rejeite a morte do pecado. Decida a cada manhã caminhar em amor, apego e obediência ao Senhor.'
  },

  // Deuteronômio 31
  {
    book: 'Deuteronômio',
    chapter: 31,
    section_order: 1,
    section_title: 'O Encorajamento a Josué, a Leitura Pública da Lei e a Advertência da Apostasia',
    verse_range: '1-30',
    biblical_text: 'Aos 120 anos, Moisés encoraja Josué diante de todo o povo: \'Sê forte e corajoso; o Senhor vai adiante de ti, não te deixará nem te desamparará\'; ordena a leitura da Lei a cada sete anos na Festa dos Tabernáculos e Deus prevê o desvio do povo após sua morte.',
    exposition: 'A transição de liderança é tratada com serenidade espiritual e investimento intencional na formação do sucessor. Moisés entrega a Lei escrita aos sacerdotes e deposita o rolo ao lado da Arca como testemunho perpétuo da fidelidade divina perante as gerações futuras.',
    life_application: 'Não desanime perante transições de liderança ou novas fases da vida. Deus não muda; Ele vai adiante dos Seus servos com a mesma fidelidade de sempre. Seja forte, corajoso e confie na promessa divina.'
  },

  // Deuteronômio 32
  {
    book: 'Deuteronômio',
    chapter: 32,
    section_order: 1,
    section_title: 'O Cântico de Moisés: A Rocha Perfeita e a Ingratidão do Povo',
    verse_range: '1-52',
    biblical_text: 'O sublime hino poético: \'Ele é a Rocha, cuja obra é perfeita, porque todos os seus caminhos são justiça\'; a acusação contra a ingratidão de Jesurum após engordar na fartura; o zelo ciumento de Deus e o chamado final de Moisés para subir ao monte Nebo para morrer.',
    exposition: 'O Cântico de Moisés funciona como processo judicial poético da aliança (Rib). Enquanto Deus é celebrado como \'A Rocha\' inabalável de justiça e cuidado paternal como a águia que vela pelo ninho, a apostasia do povo é denunciada. O hino encerra com a vindicação e reconciliação dos Seus servos.',
    life_application: 'Construa a sua vida e ministério sobre a Rocha imutável que é o Senhor. Não permita que o conforto e a prosperidade façam você esquecer do Deus que o sustentou nos dias mais áridos.'
  },

  // Deuteronômio 33
  {
    book: 'Deuteronômio',
    chapter: 33,
    section_order: 1,
    section_title: 'A Bênção Profética de Moisés sobre as Tribos de Israel',
    verse_range: '1-29',
    biblical_text: 'Moisés, o homem de Deus, abençoa individualmente cada uma das tribos antes da sua morte, celebrando a teofania do Sinai e concluindo com a magna confissão: \'O Deus eterno é a tua habitação, e por baixo de ti estão os braços eternos\'.',
    exposition: 'Antes de partir, Moisés despede-se com palavras de bênção e afeto pastoral sobre o rebanho que pastoreou por quarenta anos. A declaração dos \'braços eternos\' oferece a mais consoladora imagem bíblica do sustento soberano que ampara o crente em qualquer tribulação terrena.',
    life_application: 'Descanse seguro sabendo que, mesmo quando o chão desaparecer debaixo dos seus pés, os braços eternos do Deus Todo-Poderoso estão lá para sustentar e acolher a sua vida.'
  },

  // Deuteronômio 34
  {
    book: 'Deuteronômio',
    chapter: 34,
    section_order: 1,
    section_title: 'A Morte no Monte Nebo, o Sepultamento por Deus e o Legado Único de Moisés',
    verse_range: '1-12',
    biblical_text: 'Moisés sobe ao cume do Pisga no monte Nebo e Deus lhe mostra toda a terra prometida; morre aos 120 anos com visão intacta e vigor preservado; o próprio Deus o sepulta em vale secreto; o povo chora trinta dias e a Escritura conclui: \'Nunca mais se levantou profeta em Israel como Moisés, a quem o Senhor conhecera face a face\'.',
    exposition: 'O Pentateuco chega ao seu término solene e sublime. Moisés morre sem pisar na Canaã terrena, mas em perfeita comunhão e honra pelas mãos de Deus, apontando para a esperança da Canaã celestial. A liderança passa a Josué cheio do espírito de sabedoria, assegurando o cumprimento infalível dos propósitos da redenção.',
    life_application: 'Viva de tal maneira que a sua história termine em honra, integridade e fidelidade aos planos de Deus. Líderes e ministérios encerram seu ciclo, mas o propósito eterno de Deus segue triunfante por todas as gerações.'
  }
];

// 3. Atualizar em transação os capítulos 18 a 34 de Deuteronômio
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
  for (const item of deuteronomioSegundaMetade) {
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

console.log('\n🎉 Calibração de Deuteronômio 18 a 34 concluída com sucesso!');
console.log(`📖 Total de Seções Expositivas de Deuteronômio: ${totalDeuteronomio.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Deuteronômio: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})\n`);
