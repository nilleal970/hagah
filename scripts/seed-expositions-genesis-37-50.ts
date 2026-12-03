import Database from 'better-sqlite3';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const dbPath = process.env.DB_PATH || path.join(__dirname, '../illumina.db');
const db = new Database(dbPath);

console.log(`📦 Conectado ao banco de dados SQLite em: ${dbPath}`);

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
    UNIQUE(book, chapter, section_order)
  );

  CREATE INDEX IF NOT EXISTS idx_book_expositions_lookup 
    ON book_expositions(book, chapter, section_order);
`);

interface SectionSeed {
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string;
  exposition: string;
  life_application: string;
}

const expositions37to50: SectionSeed[] = [
  // --- GÊNESIS 37 ---
  {
    book: 'Gênesis',
    chapter: 37,
    section_order: 1,
    section_title: 'A Túnica de Cores, os Sonhos e o Ciúme Fraterno',
    verse_range: '1-11',
    biblical_text: 'Israel amava mais a José do que a todos os seus filhos... e fez-lhe uma túnica talar de mangas compridas... e seus irmãos tiveram inveja dele...',
    exposition: 'O favoritismo paterno repete feridas geracionais na família patriarcal. A túnica especial concedida a José desperta ódio e ressentimento nos irmãos. Os sonhos proféticos de José, embora inspirados por Deus, são comunicados sem a maturidade e a prudência necessárias, intensificando a hostilidade doméstica.',
    life_application: 'Evite comparações e preferências no ambiente familiar. Quando Deus revelar promessas e propósitos grandiosos para o seu futuro, guarde-os com discernimento e humildade até o tempo oportuno.'
  },
  {
    book: 'Gênesis',
    chapter: 37,
    section_order: 2,
    section_title: 'A Conspiração em Dotã e a Venda para o Egito',
    verse_range: '12-36',
    biblical_text: 'Disseram uns aos outros: Vem lá o sonhador! Vinde, pois, agora, matemo-lo e lancemo-lo numa das covas... e venderam José aos ismaelitas por vinte moedas de prata...',
    exposition: 'A inveja atinge seu clímax destrutivo. Rúben e Judá tentam amenizar a tragédia, culminando na venda de José como escravo e no engano a Jacó com a túnica manchada de sangue. Deus, no entanto, permanece presente nos bastidores da aparente ruína.',
    life_application: 'A traição e a maldade alheia podem ferir os planos imediatos, mas jamais anulam o propósito soberano de Deus na vida de Seus servos fiéis.'
  },

  // --- GÊNESIS 38 ---
  {
    book: 'Gênesis',
    chapter: 38,
    section_order: 1,
    section_title: 'O Declínio Moral de Judá e a Justiça Inusitada de Tamar',
    verse_range: '1-30',
    biblical_text: 'Reconheceu-os Judá e disse: Mais justa é ela do que eu, porquanto não a dei a Selá, meu filho... e deu à luz gêmeos: Perez e Zerá.',
    exposition: 'Um parêntese proposital na narrativa mostra o perigo de assimilação moral de Israel com Canaã. Judá quebra a promessa da lei do levirato com a nora Tamar. Diante do confronto, Judá reconhece publicamente seu erro. Daquela linhagem nasce Perez, ancestral direto de Davi e do Messias.',
    life_application: 'A honestidade em admitir nossos próprios pecados e falhas é o início da restauração espiritual. A graça de Deus reescreve trajetórias desfeitas para cumprir Seus planos redentores.'
  },

  // --- GÊNESIS 39 ---
  {
    book: 'Gênesis',
    chapter: 39,
    section_order: 1,
    section_title: 'A Integridade diante da Tentação e a Presença de Deus no Cárcere',
    verse_range: '1-23',
    biblical_text: 'O Senhor estava com José, e ele era homem próspero... Como, pois, cometeria eu esta grande maldade e pecaria contra Deus?... E o Senhor estava com ele e derramou sobre ele a sua misericórdia...',
    exposition: 'No ambiente pagão e influente da casa de Potifar, José recusa o assédio repetido da esposa de seu senhor com firmeza moral: "como pecaria contra Deus?". Injustamente caluniado e aprisionado, o texto enfatiza o refrão: "O Senhor estava com José". O cárcere torna-se escola de gestão e liderança.',
    life_application: 'A integridade verdadeira não depende de quem está assistindo, mas do temor reverente ao Senhor. Estar com Deus vale mais do que o conforto passageiro do pecado.'
  },

  // --- GÊNESIS 40 ---
  {
    book: 'Gênesis',
    chapter: 40,
    section_order: 1,
    section_title: 'A Interpretação dos Sonhos no Cárcere e o Silêncio do Esquecimento',
    verse_range: '1-23',
    biblical_text: 'Não pertencem a Deus as interpretações? Contai-mas, peço-vos... O copeiro-chefe, todavia, não se lembrou de José; antes, se esqueceu dele.',
    exposition: 'José exerce compaixão e discernimento espiritual cuidando dos outros presos (copeiro e padeiro). Mesmo após interpretar os sonhos com precisão milimétrica, José passa mais dois anos esquecido na prisão humana, aprendendo a depender unicamente do relógio divino.',
    life_application: 'Não desanime quando pessoas a quem você serviu com amor esquecerem o seu favor. A memória dos homens falha, mas Deus nunca esquece a hora certa de exaltar os Seus filhos.'
  },

  // --- GÊNESIS 41 ---
  {
    book: 'Gênesis',
    chapter: 41,
    section_order: 1,
    section_title: 'Os Sonhos de Faraó e a Sabedoria Espiritual de José',
    verse_range: '1-36',
    biblical_text: 'Respondeu José a Faraó: Isso não está em mim; Deus dará resposta favorável a Faraó... Agora, pois, escolha Faraó um homem ajuizado e sábio e o ponha sobre a terra do Egito.',
    exposition: 'Faraó é perturbado por sonhos sobre vacas e espigas. Levado da masmorra ao trono, José não busca autoglorificação: declara que a interpretação pertence a Deus. Ele apresenta um plano governamental de logística e sustentabilidade com sabedoria concedida pelo Espírito.',
    life_application: 'Conceda sempre a Deus a glória pelos dons e habilidades que você possui. A maturidade espiritual une oração fervorosa à excelência prática e gestão sábia.'
  },
  {
    book: 'Gênesis',
    chapter: 41,
    section_order: 2,
    section_title: 'A Exaltação de José e os Anos de Fartura e Escassez',
    verse_range: '37-57',
    biblical_text: 'Disse Faraó a José: Tu administrarás a minha casa... e pôs o seu anel no dedo de José... e chamou José o nome do primogênito Manassés, e do segundo chamou Efraim.',
    exposition: 'Aos trinta anos de idade, José torna-se vizir do Egito. O nascimento de Manassés ("Deus me fez esquecer da minha dor") e Efraim ("Deus me fez prosperar na terra da aflição") reflete a cura interior do patriarca antes da grande crise de fome mundial.',
    life_application: 'Deus é poderoso para transformar lugares de sofrimento em solo de bênção e produtividade. Permita que Deus cure o rancor das feridas do passado.'
  },

  // --- GÊNESIS 42 ---
  {
    book: 'Gênesis',
    chapter: 42,
    section_order: 1,
    section_title: 'O Primeiro Encontro com os Irmãos e o Despertar da Consciência',
    verse_range: '1-38',
    biblical_text: 'Viram os irmãos de José que havia mantimento no Egito... e, vendo José a seus irmãos, reconheceu-os, mas fingiu-se estranho... E disseram uns aos outros: Na verdade, somos culpados no tocante a nosso irmão...',
    exposition: 'Vinte anos após o crime em Dotã, os irmãos de José curvam-se perante o governador egípcio sem o reconhecer. José os submete a testes para sondar se houve arrependimento genuíno e mudança de caráter em relação ao irmão mais novo, Benjamim.',
    life_application: 'O confronto da verdade é necessário para a cura da alma. O verdadeiro arrependimento reconhece a culpa com honestidade e assume as consequências do passado.'
  },

  // --- GÊNESIS 43 ---
  {
    book: 'Gênesis',
    chapter: 43,
    section_order: 1,
    section_title: 'A Segunda Viagem com Benjamim e o Banquete da Graça',
    verse_range: '1-34',
    biblical_text: 'Disse Judá a Israel: Envia o jovem comigo... eu serei fiador por ele... e assentaram-se diante dele por ordem de idade; de que os homens se maravilhavam entre si.',
    exposition: 'A fome força Jacó a ceder Benjamim sob a fiança pessoal de Judá. No palácio de José, o medo do castigo dá lugar a um banquete acolhedor com porções de honra. José chora em secreto comovido pelo amor fraternal.',
    life_application: 'O medo da punição muitas vezes nos cega para o banquete de graça e reconciliação que Deus preparou para nós.'
  },

  // --- GÊNESIS 44 ---
  {
    book: 'Gênesis',
    chapter: 44,
    section_order: 1,
    section_title: 'A Prova da Taça de Prata e a Intercessão Substitutiva de Judá',
    verse_range: '1-34',
    biblical_text: 'Então Judá se chegou a ele e disse: Rogo-te, meu senhor... fique o teu servo em lugar deste jovem por escravo de meu senhor, e suba o jovem com os seus irmãos.',
    exposition: 'O teste final coloca a vida e liberdade de Benjamim em risco. Em vez de abandonar o irmão favorito como fizeram com José no passado, Judá se oferece voluntariamente como escravo substituto para poupar o pai e o irmão. A transformação espiritual do líder da tribo messiânica está consumada.',
    life_application: 'O amor sacrificial está disposto a arcar com os custos alheios para poupar os outros da dor. Essa postura antecipa o amor do próprio Cristo na cruz.'
  },

  // --- GÊNESIS 45 ---
  {
    book: 'Gênesis',
    chapter: 45,
    section_order: 1,
    section_title: 'A Revelação de José e a Teologia da Providência Soberana',
    verse_range: '1-28',
    biblical_text: 'Bradou José: Eu sou José! Vive ainda meu pai?... Não vos entristeçais... porque, para preservação da vida, Deus me enviou adiante de vós.',
    exposition: 'Sem conseguir conter as lágrimas, José se dá a conhecer aos irmãos apavorados. Ele os acolhe com beijos e palavras de paz, desarmando o sentimento de vingança sob a ótica da providência divina: Deus usou o mal humano para produzir salvação coletiva.',
    life_application: 'O perdão genuíno não ignora a gravidade do pecado, mas enxerga a soberania de Deus trabalhando além da maldade humana para gerar vida e restauração.'
  },

  // --- GÊNESIS 46 ---
  {
    book: 'Gênesis',
    chapter: 46,
    section_order: 1,
    section_title: 'A Confirmação Divina em Berseba e o Reencontro em Gósen',
    verse_range: '1-34',
    biblical_text: 'Disse Deus a Israel em visões da noite: Não temas descer ao Egito, porque eu te farei ali uma grande nação... e José abraçou seu pai ao pescoço e chorou sobre o seu pescoço longo tempo.',
    exposition: 'Antes de descer ao Egito com setenta descendentes, Jacó oferece sacrifícios em Berseba e recebe garantia divina de que Deus descerá com ele. Em Gósen, pai e filho se abraçam em lágrimas, encerrando décadas de luto injusto.',
    life_application: 'Nunca tome decisões cruciais de mudança sem antes buscar a bênção e a aprovação do Senhor. Deus cuida dos nossos reencontros e sara feridas antigas.'
  },

  // --- GÊNESIS 47 ---
  {
    book: 'Gênesis',
    chapter: 47,
    section_order: 1,
    section_title: 'A Peregrinação Diante de Faraó e a Administração da Crise',
    verse_range: '1-31',
    biblical_text: 'Perguntou Faraó a Jacó: Quantos são os dias dos anos da tua vida? Respondeu Jacó: Os dias dos anos da minha peregrinação são cento e trinta anos... e Jacó abençoou a Faraó.',
    exposition: 'O patriarca idoso abençoa o monarca da maior potência da antiguidade, afirmando a primazia espiritual da linhagem da promessa. José administra os recursos do Egito com rigor e justiça social, alimentando tanto as nações quanto a sua própria família.',
    life_application: 'Mesmo em posições de simplicidade aparente perante o mundo, os filhos de Deus carregam autoridade espiritual para abençoar povos e governantes.'
  },

  // --- GÊNESIS 48 ---
  {
    book: 'Gênesis',
    chapter: 48,
    section_order: 1,
    section_title: 'A Bênção Cruzada sobre Efraim e Manassés',
    verse_range: '1-22',
    biblical_text: 'Mas Israel estendeu a sua mão direita e a pôs sobre a cabeça de Efraim, que era o menor, e a sua mão esquerda sobre a de Manassés... abençoando a José...',
    exposition: 'Jacó adota os dois filhos de José nascidos no Egito como herdeiros de pleno direito entre os patriarcas. Ao cruzar as mãos de forma intencional para colocar a destra sobre o mais novo, Jacó testemunha que a graça de Deus não é ditada pelos privilégios naturais humanos.',
    life_application: 'A graça divina é soberana e não depende de merecimento carnal ou méritos terrenos. Deus honra e capacita segundo a Sua eterna sabedoria.'
  },

  // --- GÊNESIS 49 ---
  {
    book: 'Gênesis',
    chapter: 49,
    section_order: 1,
    section_title: 'O Cetro de Judá e as Bênçãos Proféticas sobre as Doze Tribos',
    verse_range: '1-33',
    biblical_text: 'O cetro não se arredará de Judá, nem o bastão de entre seus pés, até que venha Siló; e a ele obedecerão os povos... Estas são todas as doze tribos de Israel...',
    exposition: 'Reunidos em torno do leito de morte do pai, os doze filhos recebem profecias que delineiam o futuro das tribos. Judá recebe a bênção régia e messiânica ("o cetro não se arredará de Judá até que venha Siló"), apontando diretamente para o reinado de Jesus Cristo.',
    life_application: 'As palavras e conselhos deixados aos filhos têm peso duradouro. Permaneça conectado à raiz da bênção messiânica que sustenta todas as gerações da fé.'
  },

  // --- GÊNESIS 50 ---
  {
    book: 'Gênesis',
    chapter: 50,
    section_order: 1,
    section_title: 'O Perdão Pleno, a Providência Divina e a Esperança do Retorno',
    verse_range: '1-26',
    biblical_text: 'Vós, na verdade, intentastes o mal contra mim; porém Deus o tornou em bem... E disse José a seus irmãos: Eu morro; mas Deus certamente vos visitará e vos fará subir desta terra... e fareis transportar os meus ossos daqui.',
    exposition: 'Após sepultar Jacó com honras na caverna de Macpela, os irmãos temem uma vingança tardia de José. José reitera com lágrimas o perdão pleno e imutável. Em seu leito de morte aos cento e dez anos, José profetiza a libertação futura do Êxodo e exige que seus ossos sejam levados para a Terra Prometida, demonstrando fé inabalável na aliança divina.',
    life_application: 'O perdão completo não guarda contas para o futuro; ele consola e renova. Viva de tal forma que a sua fé aponte para a eternidade e inspire as próximas gerações a crerem nas promessas de Deus.'
  }
];

const checkExposition = db.prepare('SELECT id FROM book_expositions WHERE book = ? AND chapter = ? AND section_order = ?');
const insertExposition = db.prepare(`
  INSERT INTO book_expositions (book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application)
  VALUES (@book, @chapter, @section_order, @section_title, @verse_range, @biblical_text, @exposition, @life_application)
`);
const updateExposition = db.prepare(`
  UPDATE book_expositions
  SET section_title = @section_title, verse_range = @verse_range,
      biblical_text = @biblical_text, exposition = @exposition,
      life_application = @life_application
  WHERE id = @id
`);

const seedTx = db.transaction(() => {
  for (const item of expositions37to50) {
    const existing = checkExposition.get(item.book, item.chapter, item.section_order) as { id: number } | undefined;
    if (existing) {
      updateExposition.run({ ...item, id: existing.id });
      console.log(`🔄 Seção atualizada: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    } else {
      insertExposition.run(item);
      console.log(`✨ Nova seção inserida: ${item.book} ${item.chapter} #${item.section_order} - ${item.section_title}`);
    }
  }
});

seedTx();

const totalGenesis = db.prepare('SELECT COUNT(*) as count FROM book_expositions WHERE book = ?').get('Gênesis') as { count: number };
const chapters = db.prepare('SELECT DISTINCT chapter FROM book_expositions WHERE book = ? ORDER BY chapter ASC').all('Gênesis') as { chapter: number }[];

console.log(`\n🎉 Seed de Gênesis 37 a 50 concluído com sucesso!`);
console.log(`📖 Total de Seções Expositivas de Gênesis: ${totalGenesis.count}`);
console.log(`📑 Total de Capítulos Disponíveis: ${chapters.length} (${chapters.map(c => c.chapter).join(', ')})`);
