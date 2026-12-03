import Database from 'better-sqlite3';
import path from 'path';

// Conectar ao SQLite da aplicação
const dbPath = path.resolve(process.cwd(), 'illumina.db');
const db = new Database(dbPath);

console.log('📦 Conectado ao banco de dados SQLite em:', dbPath);

// 1. Garantir existência da tabela book_expositions
db.exec(`
  CREATE TABLE IF NOT EXISTS book_expositions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book TEXT NOT NULL,
    chapter INTEGER NOT NULL,
    section_order INTEGER NOT NULL,
    section_title TEXT NOT NULL,
    verse_range TEXT NOT NULL,
    biblical_text TEXT,
    exposition TEXT NOT NULL,
    life_application TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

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

// Números possui 36 capítulos
// Mapeamento dos 10 blocos canónicos com versículos de cada capítulo
const numerosExpositions: ExpositionSeed[] = [
  // --- Bloco 1: Números 1 a 4 ---
  // "O Primeiro Censo e a Disposição Sagrada do Acampamento"
  {
    book: 'Números',
    chapter: 1,
    section_order: 1,
    section_title: 'O Primeiro Censo e a Disposição Sagrada do Acampamento',
    verse_range: '1-54',
    biblical_text: 'O Senhor ordena a contagem de todos os homens de guerra com vinte anos ou mais. As doze tribos acampam em formação ordenada nos quatro pontos cardeais em volta da Tenda da Congregação, guardadas pelos levitas.',
    exposition: 'Números revela um Deus de ordem, propósito e simetria. O Tabernáculo localizado rigorosamente no centro físico do arraial lembra Israel de que o culto, a presença e a direção de Deus devem ser o eixo de toda a sua vida coletiva e social.',
    life_application: 'Coloque Deus no centro de todas as áreas da sua vida. A desordem e a confusão espiritual são superadas quando alinhamos prioridades sob o comando do Senhor.'
  },
  {
    book: 'Números',
    chapter: 2,
    section_order: 1,
    section_title: 'O Primeiro Censo e a Disposição Sagrada do Acampamento',
    verse_range: '1-34',
    biblical_text: 'O Senhor ordena a contagem de todos os homens de guerra com vinte anos ou mais. As doze tribos acampam em formação ordenada nos quatro pontos cardeais em volta da Tenda da Congregação, guardadas pelos levitas.',
    exposition: 'Números revela um Deus de ordem, propósito e simetria. O Tabernáculo localizado rigorosamente no centro físico do arraial lembra Israel de que o culto, a presença e a direção de Deus devem ser o eixo de toda a sua vida coletiva e social.',
    life_application: 'Coloque Deus no centro de todas as áreas da sua vida. A desordem e a confusão espiritual são superadas quando alinhamos prioridades sob o comando do Senhor.'
  },
  {
    book: 'Números',
    chapter: 3,
    section_order: 1,
    section_title: 'O Primeiro Censo e a Disposição Sagrada do Acampamento',
    verse_range: '1-51',
    biblical_text: 'O Senhor ordena a contagem de todos os homens de guerra com vinte anos ou mais. As doze tribos acampam em formação ordenada nos quatro pontos cardeais em volta da Tenda da Congregação, guardadas pelos levitas.',
    exposition: 'Números revela um Deus de ordem, propósito e simetria. O Tabernáculo localizado rigorosamente no centro físico do arraial lembra Israel de que o culto, a presença e a direção de Deus devem ser o eixo de toda a sua vida coletiva e social.',
    life_application: 'Coloque Deus no centro de todas as áreas da sua vida. A desordem e a confusão espiritual são superadas quando alinhamos prioridades sob o comando do Senhor.'
  },
  {
    book: 'Números',
    chapter: 4,
    section_order: 1,
    section_title: 'O Primeiro Censo e a Disposição Sagrada do Acampamento',
    verse_range: '1-49',
    biblical_text: 'O Senhor ordena a contagem de todos os homens de guerra com vinte anos ou mais. As doze tribos acampam em formação ordenada nos quatro pontos cardeais em volta da Tenda da Congregação, guardadas pelos levitas.',
    exposition: 'Números revela um Deus de ordem, propósito e simetria. O Tabernáculo localizado rigorosamente no centro físico do arraial lembra Israel de que o culto, a presença e a direção de Deus devem ser o eixo de toda a sua vida coletiva e social.',
    life_application: 'Coloque Deus no centro de todas as áreas da sua vida. A desordem e a confusão espiritual são superadas quando alinhamos prioridades sob o comando do Senhor.'
  },

  // --- Bloco 2: Números 5 a 6 ---
  // "A Purificação do Arraial e a Bênção Sacerdotal Araônica"
  {
    book: 'Números',
    chapter: 5,
    section_order: 1,
    section_title: 'A Purificação do Arraial e a Bênção Sacerdotal Araônica',
    verse_range: '1-31',
    biblical_text: 'Prescrições sobre integridade e restituição por faltas, o voto de nazireu (consagração pessoal) e a declaração profética: \'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti...\'',
    exposition: 'A presença santa de Deus exige pureza comunitária. Em contrapartida à seriedade da disciplina, o capítulo 6 encerra com a Bênção Araônica: o pronunciamento sacerdotal da paz divina (Shalom), da proteção e da graça graciosa sobre cada filho da aliança.',
    life_application: 'A bênção e o favor de Deus não são recompensas de méritos humanos, mas expressões da graça de um Pai que nos guarda e nos concede paz verdadeira.'
  },
  {
    book: 'Números',
    chapter: 6,
    section_order: 1,
    section_title: 'A Purificação do Arraial e a Bênção Sacerdotal Araônica',
    verse_range: '1-27',
    biblical_text: 'Prescrições sobre integridade e restituição por faltas, o voto de nazireu (consagração pessoal) e a declaração profética: \'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti...\'',
    exposition: 'A presença santa de Deus exige pureza comunitária. Em contrapartida à seriedade da disciplina, o capítulo 6 encerra com a Bênção Araônica: o pronunciamento sacerdotal da paz divina (Shalom), da proteção e da graça graciosa sobre cada filho da aliança.',
    life_application: 'A bênção e o favor de Deus não são recompensas de méritos humanos, mas expressões da graça de um Pai que nos guarda e nos concede paz verdadeira.'
  },

  // --- Bloco 3: Números 7 a 10 ---
  // "As Ofertas dos Líderes, a Consagração Levítica e a Marcha Guiada pela Nuvem"
  {
    book: 'Números',
    chapter: 7,
    section_order: 1,
    section_title: 'As Ofertas dos Líderes, a Consagração Levítica e a Marcha Guiada pela Nuvem',
    verse_range: '1-89',
    biblical_text: 'Os príncipes trazem ofertas para o altar; os levitas são consagrados; a segunda Páscoa é celebrada; e, ao se mover a nuvem de dia e a coluna de fogo à noite com o toque das trombetas de prata, Israel parte em marcha.',
    exposition: 'O povo aprende a avançar ou parar estritamente ao comando divino sinalizado pela nuvem e pelo som das trombetas. O início da jornada é marcado por perfeita harmonia e submissão à liderança espiritual.',
    life_application: 'Não dê passos guiados por impulsos pessoais ou ansiedade. Aprenda a esperar a direção clara e o tempo de Deus para iniciar ou concluir cada projeto.'
  },
  {
    book: 'Números',
    chapter: 8,
    section_order: 1,
    section_title: 'As Ofertas dos Líderes, a Consagração Levítica e a Marcha Guiada pela Nuvem',
    verse_range: '1-26',
    biblical_text: 'Os príncipes trazem ofertas para o altar; os levitas são consagrados; a segunda Páscoa é celebrada; e, ao se mover a nuvem de dia e a coluna de fogo à noite com o toque das trombetas de prata, Israel parte em marcha.',
    exposition: 'O povo aprende a avançar ou parar estritamente ao comando divino sinalizado pela nuvem e pelo som das trombetas. O início da jornada é marcado por perfeita harmonia e submissão à liderança espiritual.',
    life_application: 'Não dê passos guiados por impulsos pessoais ou ansiedade. Aprenda a esperar a direção clara e o tempo de Deus para iniciar ou concluir cada projeto.'
  },
  {
    book: 'Números',
    chapter: 9,
    section_order: 1,
    section_title: 'As Ofertas dos Líderes, a Consagração Levítica e a Marcha Guiada pela Nuvem',
    verse_range: '1-23',
    biblical_text: 'Os príncipes trazem ofertas para o altar; os levitas são consagrados; a segunda Páscoa é celebrada; e, ao se mover a nuvem de dia e a coluna de fogo à noite com o toque das trombetas de prata, Israel parte em marcha.',
    exposition: 'O povo aprende a avançar ou parar estritamente ao comando divino sinalizado pela nuvem e pelo som das trombetas. O início da jornada é marcado por perfeita harmonia e submissão à liderança espiritual.',
    life_application: 'Não dê passos guiados por impulsos pessoais ou ansiedade. Aprenda a esperar a direção clara e o tempo de Deus para iniciar ou concluir cada projeto.'
  },
  {
    book: 'Números',
    chapter: 10,
    section_order: 1,
    section_title: 'As Ofertas dos Líderes, a Consagração Levítica e a Marcha Guiada pela Nuvem',
    verse_range: '1-36',
    biblical_text: 'Os príncipes trazem ofertas para o altar; os levitas são consagrados; a segunda Páscoa é celebrada; e, ao se mover a nuvem de dia e a coluna de fogo à noite com o toque das trombetas de prata, Israel parte em marcha.',
    exposition: 'O povo aprende a avançar ou parar estritamente ao comando divino sinalizado pela nuvem e pelo som das trombetas. O início da jornada é marcado por perfeita harmonia e submissão à liderança espiritual.',
    life_application: 'Não dê passos guiados por impulsos pessoais ou ansiedade. Aprenda a esperar a direção clara e o tempo de Deus para iniciar ou concluir cada projeto.'
  },

  // --- Bloco 4: Números 11 a 12 ---
  // "O Fogo da Queixa, as Codornizes e a Humildade Provada de Moisés"
  {
    book: 'Números',
    chapter: 11,
    section_order: 1,
    section_title: 'O Fogo da Queixa, as Codornizes e a Humildade Provada de Moisés',
    verse_range: '1-35',
    biblical_text: 'O povo murmura contra o maná pedindo carne e é ferido em Quibrote-Hataavá; Miriã e Arão criticam a autoridade de Moisés, mas a Escritura registra que Moisés era o homem mais manso da terra.',
    exposition: 'O descontentamento ingrato gera juízo. A liderança de Moisés sofre oposição até mesmo no círculo familiar mais próximo, mas o profeta não recorre à autopromoção ou vingança, deixando a sua defesa aos cuidados soberanos de Deus.',
    life_application: 'A ingratidão cega os olhos para as bênçãos cotidianas. Diante de críticas e incompreensões, responda com a mansidão de quem confia na justiça e na vindicação do Alto.'
  },
  {
    book: 'Números',
    chapter: 12,
    section_order: 1,
    section_title: 'O Fogo da Queixa, as Codornizes e a Humildade Provada de Moisés',
    verse_range: '1-16',
    biblical_text: 'O povo murmura contra o maná pedindo carne e é ferido em Quibrote-Hataavá; Miriã e Arão criticam a autoridade de Moisés, mas a Escritura registra que Moisés era o homem mais manso da terra.',
    exposition: 'O descontentamento ingrato gera juízo. A liderança de Moisés sofre oposição até mesmo no círculo familiar mais próximo, mas o profeta não recorre à autopromoção ou vingança, deixando a sua defesa aos cuidados soberanos de Deus.',
    life_application: 'A ingratidão cega os olhos para as bênçãos cotidianas. Diante de críticas e incompreensões, responda com a mansidão de quem confia na justiça e na vindicação do Alto.'
  },

  // --- Bloco 5: Números 13 a 14 ---
  // "A Crise de Cades-Barneia: O Relato dos Espias e a Paralisia do Medo"
  {
    book: 'Números',
    chapter: 13,
    section_order: 1,
    section_title: 'A Crise de Cades-Barneia: O Relato dos Espias e a Paralisia do Medo',
    verse_range: '1-33',
    biblical_text: 'Doze espias exploram Canaã; dez trazem relatório derrotista focado em gigantes e muralhas, enquanto Calebe e Josué declaram: \'Se o Senhor se agradar de nós, nos fará entrar\'. O povo se rebela e é sentenciado a peregrinar quarenta anos até perecer a geração incrédula.',
    exposition: 'O problema nunca foi o tamanho dos obstáculos em Canaã, mas a pequenez da visão espiritual do povo. A incredulidade paralisante dos dez espias contaminou a nação inteira, transformando uma jornada que levaria semanas em um exílio de quatro décadas no deserto.',
    life_application: 'Não meça seus desafios pelas suas próprias limitações, mas pela grandeza do Deus que prometeu a vitória. O medo nos aprisiona no deserto; a fé perseverante nos faz herdar as promessas.'
  },
  {
    book: 'Números',
    chapter: 14,
    section_order: 1,
    section_title: 'A Crise de Cades-Barneia: O Relato dos Espias e a Paralisia do Medo',
    verse_range: '1-45',
    biblical_text: 'Doze espias exploram Canaã; dez trazem relatório derrotista focado em gigantes e muralhas, enquanto Calebe e Josué declaram: \'Se o Senhor se agradar de nós, nos fará entrar\'. O povo se rebela e é sentenciado a peregrinar quarenta anos até perecer a geração incrédula.',
    exposition: 'O problema nunca foi o tamanho dos obstáculos em Canaã, mas a pequenez da visão espiritual do povo. A incredulidade paralisante dos dez espias contaminou a nação inteira, transformando uma jornada que levaria semanas em um exílio de quatro décadas no deserto.',
    life_application: 'Não meça seus desafios pelas suas próprias limitações, mas pela grandeza do Deus que prometeu a vitória. O medo nos aprisiona no deserto; a fé perseverante nos faz herdar as promessas.'
  },

  // --- Bloco 6: Números 15 a 19 ---
  // "A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação"
  {
    book: 'Números',
    chapter: 15,
    section_order: 1,
    section_title: 'A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação',
    verse_range: '1-41',
    biblical_text: 'Corá, Datã e Abirão conspiram contra Moisés e Arão, questionando o sacerdócio, e são engolidos pela terra; a vara de Arão floresce e produz amêndoas como sinal de escolha divina; e é instituído o sacrifício da novilha vermelha.',
    exposition: 'A rebelião arrogante contra a ordem divinamente estabelecida traz ruína imediata. A vara morta de Arão florescendo com amêndoas demonstra que a autoridade espiritual legítima não se impõe pela força política, mas pela vida e poder de ressurreição concedidos por Deus.',
    life_application: 'Rejeite o espírito de inveja e disputa de poder na comunidade. A verdadeira autoridade concedida por Deus floresce em frutos de vida e serviço pacífico.'
  },
  {
    book: 'Números',
    chapter: 16,
    section_order: 1,
    section_title: 'A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação',
    verse_range: '1-50',
    biblical_text: 'Corá, Datã e Abirão conspiram contra Moisés e Arão, questionando o sacerdócio, e são engolidos pela terra; a vara de Arão floresce e produz amêndoas como sinal de escolha divina; e é instituído o sacrifício da novilha vermelha.',
    exposition: 'A rebelião arrogante contra a ordem divinamente estabelecida traz ruína imediata. A vara morta de Arão florescendo com amêndoas demonstra que a autoridade espiritual legítima não se impõe pela força política, mas pela vida e poder de ressurreição concedidos por Deus.',
    life_application: 'Rejeite o espírito de inveja e disputa de poder na comunidade. A verdadeira autoridade concedida por Deus floresce em frutos de vida e serviço pacífico.'
  },
  {
    book: 'Números',
    chapter: 17,
    section_order: 1,
    section_title: 'A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação',
    verse_range: '1-13',
    biblical_text: 'Corá, Datã e Abirão conspiram contra Moisés e Arão, questionando o sacerdócio, e são engolidos pela terra; a vara de Arão floresce e produz amêndoas como sinal de escolha divina; e é instituído o sacrifício da novilha vermelha.',
    exposition: 'A rebelião arrogante contra a ordem divinamente estabelecida traz ruína imediata. A vara morta de Arão florescendo com amêndoas demonstra que a autoridade espiritual legítima não se impõe pela força política, mas pela vida e poder de ressurreição concedidos por Deus.',
    life_application: 'Rejeite o espírito de inveja e disputa de poder na comunidade. A verdadeira autoridade concedida por Deus floresce em frutos de vida e serviço pacífico.'
  },
  {
    book: 'Números',
    chapter: 18,
    section_order: 1,
    section_title: 'A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação',
    verse_range: '1-32',
    biblical_text: 'Corá, Datã e Abirão conspiram contra Moisés e Arão, questionando o sacerdócio, e são engolidos pela terra; a vara de Arão floresce e produz amêndoas como sinal de escolha divina; e é instituído o sacrifício da novilha vermelha.',
    exposition: 'A rebelião arrogante contra a ordem divinamente estabelecida traz ruína imediata. A vara morta de Arão florescendo com amêndoas demonstra que a autoridade espiritual legítima não se impõe pela força política, mas pela vida e poder de ressurreição concedidos por Deus.',
    life_application: 'Rejeite o espírito de inveja e disputa de poder na comunidade. A verdadeira autoridade concedida por Deus floresce em frutos de vida e serviço pacífico.'
  },
  {
    book: 'Números',
    chapter: 19,
    section_order: 1,
    section_title: 'A Rebelião de Corá, a Vara de Arão que Floresce e a Água da Purificação',
    verse_range: '1-22',
    biblical_text: 'Corá, Datã e Abirão conspiram contra Moisés e Arão, questionando o sacerdócio, e são engolidos pela terra; a vara de Arão floresce e produz amêndoas como sinal de escolha divina; e é instituído o sacrifício da novilha vermelha.',
    exposition: 'A rebelião arrogante contra a ordem divinamente estabelecida traz ruína imediata. A vara morta de Arão florescendo com amêndoas demonstra que a autoridade espiritual legítima não se impõe pela força política, mas pela vida e poder de ressurreição concedidos por Deus.',
    life_application: 'Rejeite o espírito de inveja e disputa de poder na comunidade. A verdadeira autoridade concedida por Deus floresce em frutos de vida e serviço pacífico.'
  },

  // --- Bloco 7: Números 20 a 21 ---
  // "A Rocha em Cades, a Morte de Miriã e Arão e a Serpente de Bronze"
  {
    book: 'Números',
    chapter: 20,
    section_order: 1,
    section_title: 'A Rocha em Cades, a Morte de Miriã e Arão e a Serpente de Bronze',
    verse_range: '1-29',
    biblical_text: 'Moisés fere a rocha em ira em Meribá em vez de lhe falar e fica impedido de entrar na terra prometida; diante de nova queixa, serpentes ardentes ferem o povo, e Moisés ergue uma serpente de bronze sobre uma haste para que todo o que olhasse com fé vivesse.',
    exposition: 'Mesmo um gigante da fé como Moisés arca com as consequências do descontrole e da desobediência pontual. Na invasão das serpentes abrasadoras, Deus providencia a serpente de bronze — o tipo profético de Cristo pregado na cruz (Jo 3:14), cuja contemplação pela fé concede vida eterna ao pecador.',
    life_application: 'Vigie as suas emoções mesmo nos momentos de cansaço extremo. E em todas as horas de ferida e condenação espiritual, olhe para a cruz de Cristo e receba cura imediata.'
  },
  {
    book: 'Números',
    chapter: 21,
    section_order: 1,
    section_title: 'A Rocha em Cades, a Morte de Miriã e Arão e a Serpente de Bronze',
    verse_range: '1-35',
    biblical_text: 'Moisés fere a rocha em ira em Meribá em vez de lhe falar e fica impedido de entrar na terra prometida; diante de nova queixa, serpentes ardentes ferem o povo, e Moisés ergue uma serpente de bronze sobre uma haste para que todo o que olhasse com fé vivesse.',
    exposition: 'Mesmo um gigante da fé como Moisés arca com as consequências do descontrole e da desobediência pontual. Na invasão das serpentes abrasadoras, Deus providencia a serpente de bronze — o tipo profético de Cristo pregado na cruz (Jo 3:14), cuja contemplação pela fé concede vida eterna ao pecador.',
    life_application: 'Vigie as suas emoções mesmo nos momentos de cansaço extremo. E em todas as horas de ferida e condenação espiritual, olhe para a cruz de Cristo e receba cura imediata.'
  },

  // --- Bloco 8: Números 22 a 25 ---
  // "Balaque, os Oráculos de Balaão e a Armadilha em Sitim"
  {
    book: 'Números',
    chapter: 22,
    section_order: 1,
    section_title: 'Balaque, os Oráculos de Balaão e a Armadilha em Sitim',
    verse_range: '1-41',
    biblical_text: 'O rei Balaque contrata o adivinho Balaão para amaldiçoar Israel; Deus o adverte através da jumenta e transforma todas as tentativas de maldição em sublimes bênçãos proféticas (\'uma estrela sairá de Jacó\'); contudo, os homens de Israel caem na imoralidade com as mulheres moabitas em Baal-Peor.',
    exposition: 'Nenhum poder oculto, feitiçaria ou maldição humana tem eficácia contra o povo abençoado pelo Altíssimo. Contudo, o que o inimigo não conseguiu vencer por confrontação exterior, quase destruiu por meio da sedução moral e do pecado interior consentido.',
    life_application: 'Quem está seguro sob a aliança de Deus não precisa temer ameaças de fora. Guarde com zelo o seu coração contra a contaminação moral e as concessões do mundo.'
  },
  {
    book: 'Números',
    chapter: 23,
    section_order: 1,
    section_title: 'Balaque, os Oráculos de Balaão e a Armadilha em Sitim',
    verse_range: '1-30',
    biblical_text: 'O rei Balaque contrata o adivinho Balaão para amaldiçoar Israel; Deus o adverte através da jumenta e transforma todas as tentativas de maldição em sublimes bênçãos proféticas (\'uma estrela sairá de Jacó\'); contudo, os homens de Israel caem na imoralidade com as mulheres moabitas em Baal-Peor.',
    exposition: 'Nenhum poder oculto, feitiçaria ou maldição humana tem eficácia contra o povo abençoado pelo Altíssimo. Contudo, o que o inimigo não conseguiu vencer por confrontação exterior, quase destruiu por meio da sedução moral e do pecado interior consentido.',
    life_application: 'Quem está seguro sob a aliança de Deus não precisa temer ameaças de fora. Guarde com zelo o seu coração contra a contaminação moral e as concessões do mundo.'
  },
  {
    book: 'Números',
    chapter: 24,
    section_order: 1,
    section_title: 'Balaque, os Oráculos de Balaão e a Armadilha em Sitim',
    verse_range: '1-25',
    biblical_text: 'O rei Balaque contrata o adivinho Balaão para amaldiçoar Israel; Deus o adverte através da jumenta e transforma todas as tentativas de maldição em sublimes bênçãos proféticas (\'uma estrela sairá de Jacó\'); contudo, os homens de Israel caem na imoralidade com as mulheres moabitas em Baal-Peor.',
    exposition: 'Nenhum poder oculto, feitiçaria ou maldição humana tem eficácia contra o povo abençoado pelo Altíssimo. Contudo, o que o inimigo não conseguiu vencer por confrontação exterior, quase destruiu por meio da sedução moral e do pecado interior consentido.',
    life_application: 'Quem está seguro sob a aliança de Deus não precisa temer ameaças de fora. Guarde com zelo o seu coração contra a contaminação moral e as concessões do mundo.'
  },
  {
    book: 'Números',
    chapter: 25,
    section_order: 1,
    section_title: 'Balaque, os Oráculos de Balaão e a Armadilha em Sitim',
    verse_range: '1-18',
    biblical_text: 'O rei Balaque contrata o adivinho Balaão para amaldiçoar Israel; Deus o adverte através da jumenta e transforma todas as tentativas de maldição em sublimes bênçãos proféticas (\'uma estrela sairá de Jacó\'); contudo, os homens de Israel caem na imoralidade com as mulheres moabitas em Baal-Peor.',
    exposition: 'Nenhum poder oculto, feitiçaria ou maldição humana tem eficácia contra o povo abençoado pelo Altíssimo. Contudo, o que o inimigo não conseguiu vencer por confrontação exterior, quase destruiu por meio da sedução moral e do pecado interior consentido.',
    life_application: 'Quem está seguro sob a aliança de Deus não precisa temer ameaças de fora. Guarde com zelo o seu coração contra a contaminação moral e as concessões do mundo.'
  },

  // --- Bloco 9: Números 26 a 30 ---
  // "O Segundo Censo, o Legado de Salfaade e a Investidura de Josué"
  {
    book: 'Números',
    chapter: 26,
    section_order: 1,
    section_title: 'O Segundo Censo, o Legado de Salfaade e a Investidura de Josué',
    verse_range: '1-65',
    biblical_text: 'Um novo censo é realizado nas campinas de Moabe; as filhas de Salfaade reivindicam e recebem herança justa de terra; Josué é publicamente investido perante o sacerdote Eleazar como sucessor de Moisés; e são regulamentados os votos comunitários.',
    exposition: 'A fidelidade de Deus preserva uma nova geração pura e pronta para conquistar Canaã. A causa das filhas de Salfaade é um exemplo pioneiro de justiça patrimonial e valorização feminina nas Escrituras. A transição de liderança para Josué assegura a continuidade serena do propósito da redenção.',
    life_application: 'Deus renova Suas promessas a cada geração. Invista na formação de novos líderes e assegure que os princípios da justiça e da fé sejam transmitidos aos que virão depois.'
  },
  {
    book: 'Números',
    chapter: 27,
    section_order: 1,
    section_title: 'O Segundo Censo, o Legado de Salfaade e a Investidura de Josué',
    verse_range: '1-23',
    biblical_text: 'Um novo censo é realizado nas campinas de Moabe; as filhas de Salfaade reivindicam e recebem herança justa de terra; Josué é publicamente investido perante o sacerdote Eleazar como sucessor de Moisés; e são regulamentados os votos comunitários.',
    exposition: 'A fidelidade de Deus preserva uma nova geração pura e pronta para conquistar Canaã. A causa das filhas de Salfaade é um exemplo pioneiro de justiça patrimonial e valorização feminina nas Escrituras. A transição de liderança para Josué assegura a continuidade serena do propósito da redenção.',
    life_application: 'Deus renova Suas promessas a cada geração. Invista na formação de novos líderes e assegure que os princípios da justiça e da fé sejam transmitidos aos que virão depois.'
  },
  {
    book: 'Números',
    chapter: 28,
    section_order: 1,
    section_title: 'O Segundo Censo, o Legado de Salfaade e a Investidura de Josué',
    verse_range: '1-31',
    biblical_text: 'Um novo censo é realizado nas campinas de Moabe; as filhas de Salfaade reivindicam e recebem herança justa de terra; Josué é publicamente investido perante o sacerdote Eleazar como sucessor de Moisés; e são regulamentados os votos comunitários.',
    exposition: 'A fidelidade de Deus preserva uma nova geração pura e pronta para conquistar Canaã. A causa das filhas de Salfaade é um exemplo pioneiro de justiça patrimonial e valorização feminina nas Escrituras. A transição de liderança para Josué assegura a continuidade serena do propósito da redenção.',
    life_application: 'Deus renova Suas promessas a cada geração. Invista na formação de novos líderes e assegure que os princípios da justiça e da fé sejam transmitidos aos que virão depois.'
  },
  {
    book: 'Números',
    chapter: 29,
    section_order: 1,
    section_title: 'O Segundo Censo, o Legado de Salfaade e a Investidura de Josué',
    verse_range: '1-40',
    biblical_text: 'Um novo censo é realizado nas campinas de Moabe; as filhas de Salfaade reivindicam e recebem herança justa de terra; Josué é publicamente investido perante o sacerdote Eleazar como sucessor de Moisés; e são regulamentados os votos comunitários.',
    exposition: 'A fidelidade de Deus preserva uma nova geração pura e pronta para conquistar Canaã. A causa das filhas de Salfaade é um exemplo pioneiro de justiça patrimonial e valorização feminina nas Escrituras. A transição de liderança para Josué assegura a continuidade serena do propósito da redenção.',
    life_application: 'Deus renova Suas promessas a cada geração. Invista na formação de novos líderes e assegure que os princípios da justiça e da fé sejam transmitidos aos que virão depois.'
  },
  {
    book: 'Números',
    chapter: 30,
    section_order: 1,
    section_title: 'O Segundo Censo, o Legado de Salfaade e a Investidura de Josué',
    verse_range: '1-16',
    biblical_text: 'Um novo censo é realizado nas campinas de Moabe; as filhas de Salfaade reivindicam e recebem herança justa de terra; Josué é publicamente investido perante o sacerdote Eleazar como sucessor de Moisés; e são regulamentados os votos comunitários.',
    exposition: 'A fidelidade de Deus preserva uma nova geração pura e pronta para conquistar Canaã. A causa das filhas de Salfaade é um exemplo pioneiro de justiça patrimonial e valorização feminina nas Escrituras. A transição de liderança para Josué assegura a continuidade serena do propósito da redenção.',
    life_application: 'Deus renova Suas promessas a cada geração. Invista na formação de novos líderes e assegure que os princípios da justiça e da fé sejam transmitidos aos que virão depois.'
  },

  // --- Bloco 10: Números 31 a 36 ---
  // "A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio"
  {
    book: 'Números',
    chapter: 31,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-54',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  },
  {
    book: 'Números',
    chapter: 32,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-42',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  },
  {
    book: 'Números',
    chapter: 33,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-56',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  },
  {
    book: 'Números',
    chapter: 34,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-29',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  },
  {
    book: 'Números',
    chapter: 35,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-34',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  },
  {
    book: 'Números',
    chapter: 36,
    section_order: 1,
    section_title: 'A Vitória sobre Midiã, a Opção das Tribos Orientais e as Cidades de Refúgio',
    verse_range: '1-13',
    biblical_text: 'Israel derrota os midianitas; as tribos de Rúben, Gade e meia de Manassés pedem terras a leste do Jordão comprometendo-se a lutar na frente; são delimitadas as fronteiras e instituídas seis cidades de refúgio para proteção contra vinganças de sangue.',
    exposition: 'As cidades de refúgio expressam a preocupação de Deus com a moderação da justiça e a proteção contra mortes injustas ou passionais. O livro encerra à beira do Jordão, com um povo estruturado, redimido e preparado para dar o passo definitivo da posse da promessa.',
    life_application: 'Seja um agente de refúgio, amparo e reconciliação para os aflitos. Mantenha os olhos fixos na promessa eterna e avance com determinação para tomar posse daquilo que o Senhor preparou para você.'
  }
];

// Inserção ou atualização no banco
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

const insertMany = db.transaction((items: ExpositionSeed[]) => {
  for (const item of items) {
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
      console.log(`🔄 Seção atualizada: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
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
      console.log(`✨ Nova seção inserida: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

insertMany(numerosExpositions);

const totalNumeros = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Números') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Números') as { chapter: number }[];
const allBooks = db.prepare('SELECT DISTINCT book FROM book_expositions ORDER BY id ASC').all() as { book: string }[];

console.log('\n🎉 Seed de Números concluído com sucesso!');
console.log(`📖 Total de Seções Expositivas de Números: ${totalNumeros.count}`);
console.log(`📑 Total de Capítulos Disponíveis em Números: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
console.log(`📚 Livros na base: ${allBooks.map(b => b.book).join(', ')}\n`);
