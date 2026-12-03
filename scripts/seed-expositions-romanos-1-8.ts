import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Romanos',
    chapter: 1,
    section_order: 1,
    section_title: 'O Poder do Evangelho e a Queda da Humanidade: A Revelação da Justiça e o Diagnóstico da Idolatria',
    verse_range: '1-32',
    biblical_text: 'Saudação de Paulo declarando sua vocação como servo e apóstolo consagrado à mensagem messiânica anunciada previamente pelos profetas nas Escrituras sobre o Filho divino segundo a carne e ressurreto em poder pelo Espírito; manifestação de afeto e orações contínuas pelos cristãos de Roma expressando profundo desejo de visitá-los para edificação e partilha de consolo mútuo; confissão do dever irrecusável de proclamar as boas-novas a sábios e incultos sem envergonhar-se da mensagem que é a força divina de salvação a quem crê, primeiro ao judeu e depois ao grego, onde a justiça celestial é revelada de fé em fé; e a descrição severa da indignação divina contra a impiedade dos homens que sufocam a verdade em injustiça, ignorando o conhecimento natural do Criador impresso nas obras do universo para adorarem criaturas e representações corruptíveis, sendo entregues pelo endurecimento próprio a degradações éticas, desordens relacionais e injustiças que violam a consciência moral.',
    exposition: 'Romanos 1 formula o pórtico temático de toda a teologia paulina ao declarar o Evangelho como dynamis salvífica universal condicionada unicamente à fé. A revelação da justiça divina contrasta com o diagnóstico implacável da decadência civilizacional gentílica, demonstrando que a idolatria não é mero engano conceitual, mas a raiz existencial de onde brota a desumanização ética e social decorrente da supressão deliberada da verdade do Criador.',
    life_application: 'Avalie com rigor se você não tem substituído os valores perenes da integridade e da verdade por falsas certezas mundanas, vaidades materiais ou comodismos morais. Não se envergonhe de manter condutas éticas firmes e viva de modo coerente com a consciência limpa perante Deus e a sociedade.'
  },
  {
    book: 'Romanos',
    chapter: 2,
    section_order: 1,
    section_title: 'A Imparcialidade do Julgamento Divino: A Hipocrisia dos Censores e a Circuncisão do Coração',
    verse_range: '1-29',
    biblical_text: 'Admoestação incisiva contra o ser humano que julga e censura as faltas alheias praticando as mesmas transgressões em segredo, alertando que o juízo de Deus é segundo a verdade estrita e que a riqueza de Sua tolerância e paciência visa conduzir ao arrependimento e não à presunção complacente; retribuição equitativa anunciada a cada um conforme suas obras concretas: vida eterna e glória aos que perseveram na prática do bem, e angústia e juízo aos obstinados que resistem à retidão, sem acepção alguma de pessoas perante Deus; demonstração de que os gentios desprovidos de lei escrita atuam como lei para si mesmos quando praticam os preceitos éticos por natureza, testemunhando sua própria consciência interior; confronto frontal com o orgulho pedagógico judaico que se vangloria do conhecimento formal da Lei de Moisés e do ensino religioso mas comete furtos, perjúrios e adultérios, desonrando o nome sagrado perante as nações; e a declaração de que o verdadeiro valor religioso não reside na pertença exterior nem na circuncisão da carne, mas na integridade interior do coração operada pelo Espírito.',
    exposition: 'O segundo capítulo desmantela a ilusão do privilégio moralista e étnico corporativo perante o tribunal do Todo-Poderoso. Paulo demonstra que o conhecimento superior de códigos sagrados agrava a responsabilidade moral em vez de conceder imunidade jurídica ao hipócrita; a introdução do conceito da consciência gentílica universaliza a responsabilidade ética humana, estabelecendo que a pertença ao povo da aliança é determinada pela renovação interior do Espírito e não por marcas anatômicas exteriores.',
    life_application: 'Evite a hipocrisia de apontar e criticar severamente os defeitos dos outros enquanto tolera as suas próprias falhas e incoerências morais. Zele pela integridade interior da sua consciência, compreendendo que o que realmente edifica a sua vida perante a sociedade é a prática sincera do bem e não títulos formais ou aparências públicas.'
  },
  {
    book: 'Romanos',
    chapter: 3,
    section_order: 1,
    section_title: 'A Universalidade da Culpa e a Graça Justificadora: A Falência da Jactância e a Redenção pela Fé',
    verse_range: '1-31',
    biblical_text: 'Esclarecimento sobre a primazia histórica de Israel ao ter recebido a custódia dos oráculos sagrados de Deus, ressaltando que a incredulidade humana jamais anula a fidelidade inabalável do Criador perante falsas deduções de permissividade moral; arrazoado escriturístico encadeando textos dos Salmos e Isaías para provar a falência moral coletiva da humanidade onde não há um justo sequer, ninguém que busque a Deus com inteireza e todos se extraviaram com linguagens danosas e caminhos de desolação; afirmação de que a função precípua da Lei é desvelar o pecado e calar toda a boca tornando o mundo inteiro réu perante o tribunal divino; solene introdução da justiça de Deus manifesta independentemente da Lei com o testemunho da própria Lei e dos Profetas: a justiça concedida mediante a fé em Jesus a todos os que creem sem distinção; diagnóstico categórico de que todos pecaram e carecem da glória divina, sendo justificados gratuitamente por Sua graça mediante a redenção em Cristo apresentado como propiciação sacrificial pelo Seu sangue; demonstração da justiça de Deus tolerando erros pretéritos para Se revelar justo e justificador de quem tem fé; e anulação total de qualquer jactância humana, afirmando que a fé não destrói a Lei moral, mas a confirma em suas bases profundas.',
    exposition: 'Romanos 3 atinge o ápice da dialética jurídica e teológica paulina ao concluir o libelo acusatório universal contra judeus e gentios. A incapacidade da Lei em outorgar justificação forense prepara a proclamação da hilasterion messiânica, onde o amor do Pai e a justiça divina harmonizam-se na morte vicária de Jesus; a gratuidade absoluta da justificação desaloja qualquer mérito individual ou nacional, inaugurando uma comunidade reconciliada onde as divisões humanas são superadas pela fé comum.',
    life_application: 'Reconheça as suas próprias fraquezas e limitações sem orgulho, compreendendo que ninguém possui mérito absoluto para reivindicar superioridade diante dos outros. Viva com profunda gratidão pelo perdão imerecido e construa as suas relações sobre a base da humildade, da igualdade de valor e do respeito mútuo.'
  },
  {
    book: 'Romanos',
    chapter: 4,
    section_order: 1,
    section_title: 'O Exemplo de Abraão e a Certeza da Promessa: A Fé contra a Esperança e a Justiça sem Mérito',
    verse_range: '1-25',
    biblical_text: 'Investigação bíblica sobre as credenciais de Abraão, patriarca fundador de Israel, demonstrando pela citação de Gênesis que ele creu em Deus e isso lhe foi computado como justiça sem que houvesse obras meritórias a reivindicar como salário devido; contraste entre a remuneração laboral exigível e a graça concedida àquele que confia no Deus que justifica o pecador, citando a bem-aventurança davídica do homem a quem o Senhor não imputa iniquidade; prova cronológica indiscutível de que Abraão foi considerado justo antes mesmo de receber a circuncisão, tornando-se o selo da fé que já possuía e consagrando-o como pai espiritual tanto dos gentios crentes quanto dos judeus que trilham as mesmas pegadas de fé; demonstração de que a promessa de ser herdeiro do mundo não veio pela observância ritual da Lei mas pela justiça da fé, para que a herança seja pela graça e assegurada a toda a descendência; narrativa inspiradora de Abraão que contra toda a desesperança natural creu plenamente na promessa de ser pai de muitas nações, contemplando sem vacilar a senilidade do seu próprio corpo quase centenário e a esterilidade do ventre de Sara, dando glória a Deus plenamente convicto de que Ele era poderoso para cumprir o que havia prometido; e a aplicação definitiva dessa justiça a todos nós que cremos naquele que ressuscitou a Jesus nosso Senhor, entregue pelas nossas transgressões e ressuscitado para a nossa justificação.',
    exposition: 'O quarto capítulo articula a hermenêutica exegética de Paulo em torno do pacto abraâmico, resgatando a precedência histórica da promessa sobre o código mosaico e a circuncisão. Abraão é constituído o protótipo universal da fé vivificante que descansa na omnipotência de Deus capaz de criar do nada e vivificar o que está morto; a justificação imputada não é ficção jurídica, mas a acolhida benevolente da misericórdia que antecipa a vitória pascal da ressurreição.',
    life_application: 'Mantenha viva a confiança e a esperança em suas convicções morais mesmo diante de cenários desfavoráveis onde as circunstâncias materiais pareçam desanimadoras. Aprenda com o exemplo de Abraão a não vacilar diante das dificuldades temporais, sabendo que a integridade e a paciência frutificam no momento certo.'
  },
  {
    book: 'Romanos',
    chapter: 5,
    section_order: 1,
    section_title: 'Os Frutos da Paz e a Superabundância da Graça: A Esperança nas Provações e o Contraste entre Adão e Cristo',
    verse_range: '1-21',
    biblical_text: 'Proclamação dos frutos imediatos da justificação pela fé: a posse da paz real com Deus por meio de Jesus Cristo nosso Senhor e o acesso confiante a essa graça na qual permanecemos firmes gloriando-nos na esperança da glória divina; exaltação transformadora perante as próprias tribulações cotidianas conscientes de que a aflição gera paciência perseverante, a perseverança forja o caráter aprovado e a aprovação gera uma esperança viva que não decepciona, por estar o amor divino derramado nos corações pelo Espírito Santo concedido; recordação enternecedora de que quando ainda éramos débeis e transgressores Cristo morreu no tempo oportuno por pessoas iníquas, provando Deus o Seu imenso amor por nós ao entregar o Seu Filho quando ainda éramos inimigos; certeza solene da salvação futura da indignação e júbilo da reconciliação consumada; formulação da teologia comparativa dos dois chefes corporativos da humanidade onde por um só homem, Adão, o pecado ingressou no mundo e pelo pecado a morte se alastrou a todos os seres humanos; contraste sublime demonstrando que a dádiva graciosa supera infinitamente o dano da queda original: pois se pela ofensa de um só muitos morreram, muito mais a graça superabundou pela retidão de um só, Jesus Cristo, operando vida, justificação e reinado da graça sobre a tirania da morte.',
    exposition: 'Romanos 5 une a experiência subjetiva da paz interior à soteriologia cósmica da reconciliação. A cadeia pedagógica das tribulações ressignifica o sofrimento humano como esteio de amadurecimento ético sob a unção do Espírito; a tipologia antitética entre Adão e Cristo desvela a solidariedade corporativa da raça humana, estabelecendo que a eficácia vivificante da obediência sacrificial do segundo Adão sobrepuja em poder e extensão universal todos os efeitos da corrupção e da mortalidade históricas.',
    life_application: 'Encare as provações e os momentos de dificuldade como oportunidades de forjar a paciência, a resiliência e a maturidade do seu caráter, sem se render ao pessimismo. Desfrute da serenidade de viver em paz com a sua consciência e pratique a generosidade ativa, sabendo que a força do bem é imensamente superior às marcas do erro.'
  },
  {
    book: 'Romanos',
    chapter: 6,
    section_order: 1,
    section_title: 'A Morte para o Pecado e a Nova Vida em Cristo: O Batismo Sepulcral e a Servidão da Justiça',
    verse_range: '1-23',
    biblical_text: 'Refutação contundente à distorção moralista que cogita permanecer no erro para que a graça divina se multiplique, respondida pela pergunta categórica de como nós que já morremos para o pecado viveremos ainda sob o seu jugo; elucidação sobre o significado profundo do batismo como sepultamento místico na morte de Cristo a fim de que, assim como Ele ressuscitou dos mortos pela glória do Pai, também nós caminhemos em inteira novidade de vida; consciência de que o nosso velho homem foi crucificado conjuntamente para que o corpo sujeito ao pecado fosse desativado e deixássemos de ser escravizados por ele; certeza de que quem morreu está legalmente absolvido do pecado e viverá em comunhão com o Ressuscitado que jamais tornará a morrer por não mais ter a morte domínio sobre Ele; exortação a considerarmo-nos mortos para o pecado e plenamente vivos para Deus em Cristo Jesus; ordem para não permitir o reinado das concupiscências nos corpos mortais nem apresentar os membros como instrumentos de iniquidade, mas oferecer-se a Deus como ressurretos oferecendo os membros como instrumentos de justiça; garantia consoladora de que o pecado não terá senhorio sobre vós por não estardes sob a Lei mas sob a Graça; desmontagem do sofisma da licenciosidade provando que nos tornamos escravos daquele a quem obedecemos, seja do erro para a morte ou da obediência ética para a justiça; e a conclusão contrastando o salário do pecado que é a morte com a dádiva gratuita e inestimável de Deus que é a vida eterna em Jesus Cristo nosso Senhor.',
    exposition: 'O sexto capítulo responde à acusação de antinomismo e desenvolve a ética da santificação ontológica. O batismo é interpretado não como mero rito de passagem comunitário, mas como inserção existencial na morte e ressurreição pascais de Cristo que fratura a espinha dorsal do domínio da culpa; a libertação da tutela legalista não conduz à anarquia moral, mas inaugura uma nova e voluntária escravidão à justiça, onde a liberdade autêntica é definida como a capacidade recuperada de obedecer à vontade restauradora de Deus.',
    life_application: 'Não use a tolerância ou a compreensão que recebe de Deus e das pessoas como pretexto para continuar acomodado em hábitos nocivos ou comportamentos reprováveis. Assuma o compromisso diário de viver em novidade de vida, canalizando a sua energia, tempo e talentos para a promoção da justiça, da pureza e do bem comum.'
  },
  {
    book: 'Romanos',
    chapter: 7,
    section_order: 1,
    section_title: 'A Emancipação da Lei e o Conflito Interior: O Vínculo Rompido, a Santidade do Mandamento e o Grito de Resgate',
    verse_range: '1-25',
    biblical_text: 'Analogia jurídica com o casamento onde a mulher casada permanece ligada ao marido pela lei civil apenas enquanto ele viver, ficando livre para unir-se a outro sem estigma de adultério após o falecimento do cônjuge, aplicando o princípio aos cristãos que morreram para a tutela da Lei mediante o corpo de Cristo para pertencerem a Outro ressuscitado gerando frutos para Deus; diagnóstico de que no estado pretérito as paixões culposas despertadas pela Lei operavam nos membros gerando frutos de morte, libertados agora da letra rígida para servir em novidade de espírito; defesa intransigente da santidade da Lei declarando que ela não é pecado mas foi o espelho que deu a conhecer a cobiça através do mandamento; relato do drama existencial onde o pecado aproveitou a ocasião do mandamento para enganar e matar através do que fora concebido para a vida, reafirmando que a Lei é santa, justa e boa; denúncia do pecado como agente desmedidamente maligno que manipulou o bem para produzir condenação; análise minuciosa da batalha da consciência humana que reconhece a excelência da norma moral mas constata nos seus atos a fraqueza de não praticar o bem almejado e incorrer no mal detestado; constatação da presença de duas leis em conflito dentro do ser humano: a lei da mente que se compraz sinceramente no ideal divino e a força carnal que aprisiona os impulsos morais; clamor dilacerante de angústia: miserável homem que eu sou! quem me livrará deste corpo sujeito à morte?; e a resposta triunfante e pacificadora dando graças a Deus por Jesus Cristo nosso Senhor.',
    exposition: 'Romanos 7 explora a complexidade psicológica e teológica da condição humana confrontada com a santidade da Lei mosaica. Paulo desvincula a Lei de qualquer cumplicidade com o mal, situando a raiz do impasse na fragilidade ontológica da carne decaída que é incapaz de cumprir por suas próprias forças os ideais que a mente aprova; o retrato do conflito interior não é apologia da derrota espiritual contínua, mas a confissão honesta da impotência moral humana que prepara a alma para o clamor e a subsequente libertação pneumatológica.',
    life_application: 'Reconheça com sinceridade as suas contradições internas e a sua vulnerabilidade diária perante impulsos egoístas ou hábitos difíceis de erradicar. Não se desespere diante dos seus dilemas éticos pessoais, mas busque no amparo espiritual contínuo e na perseverança honesta a força para vencer fraquezas que você não consegue superar sozinho.'
  },
  {
    book: 'Romanos',
    chapter: 8,
    section_order: 1,
    section_title: 'A Vida no Espírito e a Inquebrantável Esperança: Os Filhos Adotivos, o Gemido da Criação e o Hino do Amor Eterno',
    verse_range: '1-39',
    biblical_text: 'Declaração monumental de que nenhuma condenação há para os que estão em Cristo Jesus, pois a lei do Espírito da vida libertou a humanidade do cativeiro do pecado e da morte quando Deus enviou Seu próprio Filho em carne semelhante à do pecado condenando a falta na carne; contraste entre a mente voltada para apetites terrenos que conduz à morte e à inimizade contra Deus e a mente guiada pelo Espírito que gera vida e paz profunda; certeza de que se o Espírito daquele que ressuscitou Jesus habita em vós, Ele igualmente vivificará os vossos corpos mortais; dever moral de viver não sob o domínio da carne mas mortificando as práticas nocivas pelo Espírito; privilégio da filiação divina daqueles que são conduzidos pelo Espírito de Deus sem receber espírito de servidão para recair em temor, mas o Espírito de adoção pelo qual clamamos com intimidade Abba, Pai, testificando com nosso próprio espírito que somos filhos e herdeiros com Cristo se com Ele padecemos para sermos glorificados; consideração de que os sofrimentos transitórios da presente era não têm comparação com a glória que em nós há de ser revelada; expectativa ardente da criação inteira aguardando a manifestação dos filhos de Deus para ser redimida do cativeiro da corrupção, gemendo conjuntamente em dores de parto enquanto nós mesmos aguardamos a plena redenção do corpo; socorro sublime do Espírito Santo em nossas fraquezas intercedendo por nós com gemidos inexprimíveis perante as orações imperfeitas; segurança inabalável de que todas as coisas cooperam juntamente para o bem daqueles que amam a Deus e são chamados segundo o Seu desígnio; cadeia áurea da salvação desde o conhecimento prévio, predestinação à semelhança do Filho, vocação, justificação até à glorificação celestial; e o poema triunfal interrogando se Deus é por nós quem será contra nós, proclamando a vitória esmagadora sobre tribulações, angústias, perseguições, fome ou espadas, selando a certeza inabalável de que nem a morte, nem a vida, nem anjos, principados, o presente, o porvir, poderes, alturas ou profundidades jamais poderão separar-nos do amor de Deus que reside em Cristo Jesus nosso Senhor.',
    exposition: 'O oitavo capítulo constitui a catedral teológica e lírica do Novo Testamento, resolvendo a tensão dilacerante do capítulo anterior através do ministério todo-poderoso do Espírito Santo. A filiação adotiva transforma a espiritualidade do medo servil na audácia filial de quem chama a Deus de Pai; a escatologia cósmica alarga o escopo da redenção para abraçar a integridade da natureza material criada, culminando no hino triunfal da teodiceia paulina onde a segurança ontológica do crente não repousa em sua firmeza própria, mas na fidelidade soberana do amor de Deus manifesta na cruz e na ressurreição.',
    life_application: 'Viva com a serenidade e a coragem inabalável de quem se sabe profundamente acolhido e amparado pelo amor de Deus, sem ceder ao pânico diante de adversidades, perdas ou sofrimentos terrenos. Enxergue além das dificuldades momentâneas e conserve a esperança firme, sabendo que as crises da presente jornada cooperam para o seu amadurecimento e para o triunfo final do bem.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'romanos' OR book = 'Romanos') AND chapter = ?
`);

const insertStmt = db.prepare(`
  INSERT INTO book_expositions (
    book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  for (const exp of expositions) {
    deleteStmt.run(exp.chapter);
    insertStmt.run(
      exp.book, exp.chapter, exp.section_order, exp.section_title, exp.verse_range,
      exp.biblical_text, exp.exposition, exp.life_application
    );
    console.log(`✓ Romanos ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 8 de Romanos...');
seed();
console.log('Primeiro lote de Romanos concluído com êxito!');
