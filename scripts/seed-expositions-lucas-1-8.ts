import Database from 'better-sqlite3';

const dbPath = process.env.DATABASE_PATH || '/var/www/hagah/illumina.db';
const db = new Database(dbPath);

const expositions = [
  {
    book: 'Lucas',
    chapter: 1,
    section_order: 1,
    section_title: 'O Prólogo Historiográfico e as Promessas da Aliança: O Magnificat e a Aurora da Salvação',
    verse_range: '1-80',
    biblical_text: 'Dedicatória a Teófilo fundamentando o compromisso investigativo diligente e ordenado com as fontes oculares; anúncio do anjo Gabriel a Zacarias no santuário sobre o nascimento extraordinário de João na velhice estéril de Isabel, seguido de mudez corretiva pela dúvida; envio de Gabriel a Nazaré comunicando a Maria a conceção messiânica pelo Espírito Santo e a submissão confiante da jovem serva; visita de Maria às montanhas de Judá com o salto de alegria no ventre de Isabel e a entoação do cântico do Magnificat exaltando a soberania que derruba potentados e ergue os humildes; nascimento e circuncisão do precursor com a recuperação da fala de Zacarias; e a proclamação do Benedictus celebrando a visita redentora de Deus que prepara caminhos retos em luz e paz.',
    exposition: 'Lucas 1 estabelece o alicerce teológico e literário do terceiro Evangelho ancorando a irrupção do Messias na história documental e na fidelidade pactual a Abraão. A poesia dos cânticos proféticos de Maria e Zacarias não apenas celebra a fertilidade miraculosa, mas enuncia o programa subversivo e gracioso do Reino, onde a justiça divina desaloja estruturas de soberba imperial para consolar os desamparados da terra.',
    life_application: 'Mantenha a confiança serena nas promessas da verdade mesmo diante de circunstâncias que pareçam estéreis ou improváveis. Cultive um coração humilde e grato que saiba enxergar nas pequenas intervenções diárias a grandeza da misericórdia que ampara os necessitados.'
  },
  {
    book: 'Lucas',
    chapter: 2,
    section_order: 1,
    section_title: 'O Nascimento em Belém e os Cânticos da Esperança: Os Pastores, Simeão e o Jovem no Templo',
    verse_range: '1-52',
    biblical_text: 'Decreto imperial de César Augusto ordenando o alistamento populacional conduzindo José e Maria grávida de Nazaré a Belém; nascimento humilde do primogénito envolto em faixas e deitado numa manjedoura por falta de aposento hospitaleiro; revelação da glória celestial no campo a pastores vigias com cânticos angelicais de paz na terra aos homens de boa vontade; ida apressada dos pastores ao estábulo e difusão do testemunho enquanto Maria guarda tudo no coração; circuncisão ao oitavo dia e apresentação solene no templo com a oferta dos pobres (duas rolas); acolhimento jubiloso pelo profeta idoso Simeão cantando o Nunc Dimittis como luz para as nações e espada de dor para a mãe; testemunho da anciã profetisa Ana; regresso a Nazaré em crescimento sábio; e a peregrinação aos doze anos em Jerusalém com o diálogo admirável entre os mestres da Lei, reafirmando o compromisso primordial com as coisas de Seu Pai antes do retorno obediente à rotina familiar.',
    exposition: 'O capítulo 2 contrapõe a aparente omnipotência dos decretos tributários de Roma à fragilidade silenciosa da manjedoura de Belém, onde a verdadeira soberania da paz se instala na margem social. O testemunho dos pastores marginalizados e dos anciãos piedosos Simeão e Ana consagra o caráter universal da redenção que transcende privilégios, enquanto o episódio aos doze anos prenuncia a consciência precoce da filiação e da prioridade vocacional do Messias.',
    life_application: 'Não avalie a relevância de causas ou propósitos nobres pelo fausto, pela riqueza exterior ou pela aprovação de poderes instituídos. Aprenda a valorizar o que é genuíno nas circunstâncias simples e guarde na memória reflexiva os ensinamentos que moldam o discernimento moral no cotidiano.'
  },
  {
    book: 'Lucas',
    chapter: 3,
    section_order: 1,
    section_title: 'A Voz no Deserto e o Batismo Solidário: A Ética do Arrependimento e a Linhagem Humana Universal',
    verse_range: '1-38',
    biblical_text: 'Contextualização cronológica nos reinados de Tibério César, Pôncio Pilatos, Herodes e sob os sumos sacerdotes Anás e Caifás; atuação de João Batista no deserto da Judeia proclamando o batismo de conversão para remissão de pecados conforme o oráculo de Isaías onde toda a carne verá a salvação divina; exigência de frutos práticos e advertência severa contra presunções de linhagem abraâmica desprovidas de justiça moral; diretrizes éticas concretas dadas a multidões (repartir túnicas e comida), cobradores fiscais (não exigir além do prescrito) e militares (não praticar extorsão nem falsas denúncias, contentando-se com o soldo); anúncio do batismo superior com o Espírito Santo e com fogo purificador; prisão de João pelo tetrarca Herodes repreendido por suas torpezas morais; batismo de Jesus em oração com a abertura dos céus, a descida corpórea do Espírito em forma de pomba e a proclamação amorosa da paternidade divina; e o registro genealógico retroativo subindo desde José até Adão, gerado de Deus.',
    exposition: 'Lucas 3 insere o ministério de João e o batismo messiânico no tabuleiro geopolítico do império romano, sublinhando que a ação divina se desdobra na concretude da história humana. As orientações éticas do Batista desmistificam o ascetismo isolado e exigem justiça económica e civil nas ocupações ordinárias; a genealogia retroativa até Adão universaliza o escopo redentor de Cristo para toda a família humana, sem restrições étnicas.',
    life_application: 'Traduza convicções morais e crenças espirituais em condutas práticas de honestidade no trabalho, equidade nas finanças e solidariedade ativa com quem passa necessidades. Evite privilégios corporativistas e busque atuar com inteireza de caráter e respeito às normas de justiça.'
  },
  {
    book: 'Lucas',
    chapter: 4,
    section_order: 1,
    section_title: 'A Provação no Deserto e o Jubileu em Nazaré: A Vitória sobre as Ilusões e a Mensagem aos Cativos',
    verse_range: '1-44',
    biblical_text: 'Condução de Jesus pelo Espírito Santo ao deserto sob quarenta dias de jejum e provação contra as insinuações do acusador envolvendo o apetite imediato do pão, a ambição idólatra pela hegemonia dos reinos cósmicos e a presunção temerária de proteção no pináculo do santuário, todas refutadas com autoridade pelas Escrituras sagradas; regresso ao território da Galileia no poder do Espírito ensinando nas sinagogas; leitura solene do rolo de Isaías 61 na sinagoga natal de Nazaré proclamando a unção do Espírito para ungir boas-novas aos pobres, liberdade aos cativos, visão aos cegos e o ano aceitável da graça do Senhor; conflito imediato ao evocar a assistência providencial pretérita a estrangeiros gentios (a viúva de Sarepta e Naamã o sírio), culminando em fúria homicida da congregação que O conduz ao despenhadeiro do monte, atravessando serenamente por entre a multidão; fixação de base em Cafarnaum libertando um homem possesso por espírito maligno na sinagoga; cura da febre da sogra de Simão Pedro; imposição de mãos compassiva sobre inúmeros enfermos ao entardecer; e recolhimento matinal em oração antes de expandir o itinerário missionário a outras localidades.',
    exposition: 'O capítulo 4 inaugura o ministério público de Jesus estabelecendo a sua carta programática: a libertação dos oprimidos e a decretação do jubileu escatológico da graça. O confronto em Nazaré evidencia que o preconceito comunitário e a familiaridade superficial frequentemente rejeitam a verdade profética que acolhe os marginalizados, reafirmando que o poder autêntico do Messias se manifesta no despojamento da violência e na primazia do socorro aos desvalidos.',
    life_application: 'Não permita que o medo ou a pressão do ambiente social o impeçam de defender a verdade, a justiça e o acolhimento aos esquecidos. Mantenha a clareza e o equilíbrio interior quando enfrentar incompreensões no seu próprio meio, perseverando com firmeza na prática do bem.'
  },
  {
    book: 'Lucas',
    chapter: 5,
    section_order: 1,
    section_title: 'A Pesca Espantosa e as Novas Estruturas: O Chamado de Pecadores, o Perdão ao Paralítico e os Odres Renovados',
    verse_range: '1-39',
    biblical_text: 'Instrução à margem do lago de Genesaré a partir do barco de Simão e a ordem para lançar redes em águas profundas após noite estéril de labuta; recolhimento de pesca tão copiosa que rompe redes e enche duas embarcações a ponto de submergirem; prostração reverente de Simão Pedro reconhecendo sua pequenez moral e a promessa consoladora de que dali em diante seria pescador de homens, seguida pelo abandono de tudo pelos companheiros para O seguirem; purificação de um leproso acamado que suplica de joelhos, tocado com compaixão e enviado aos sacerdotes com reserva; oração solitária nos desertos; cura e perdão das culpas de um paralítico descido pelo madeiramento do teto perante fariseus e doutores da lei atônitos; chamamento público do coletor de impostos Levi na alfândega e banquete subsequente com marginais da sociedade, respondendo que a missão visa curar os enfermos e chamar pecadores à conversão; e ensino parabólico sobre a incompatibilidade de coser pano novo em tecido gasto e acondicionar vinho fermentado em odres envelhecidos.',
    exposition: 'Lucas 5 demonstra a radicalidade da renovação proposta pelo Reino de Deus perante as convenções sociais e rituais da época. A pesca prodigiosa transforma o temor da indignidade pessoal em vocação libertadora; a absolvição do paralítico unifica a integridade física à dignidade espiritual, enquanto o acolhimento do publicano e a alegoria dos odres novos atestam que as antigas estruturas formalistas e legalistas são incapazes de conter o dinamismo restaurador da graça divina.',
    life_application: 'Esteja sempre disposto a lançar novamente as suas redes de trabalho, dedicação e esperança mesmo após momentos de frustração e aparente insucesso. Acolha com generosidade e sem julgamentos precipitados aqueles que buscam uma chance de recomeço ético e pessoal.'
  },
  {
    book: 'Lucas',
    chapter: 6,
    section_order: 1,
    section_title: 'O Sermão da Planície e o Amor Desarmado: As Bem-Aventuranças, a Regra Áurea e o Fundamento na Rocha',
    verse_range: '1-49',
    biblical_text: 'Controvérsia nos trigais no dia de sábado sobre o desfolhar espigas defendido pelo exemplo da subsistência de Davi, proclamando o Filho do Homem senhor do sábado; restituição da mão ressecada de um homem na sinagoga em confronto com a vigilância hostil dos legalistas; recolhimento de uma noite inteira em oração silenciosa no monte prévio à eleição formal dos doze apóstolos; descida para um descampado plano acolhendo multidões curando todas as aflições físicas; proclamação das Bem-aventuranças aos pobres, famintos, aos que choram e aos perseguidos por causa da fidelidade moral, entrelaçadas aos simétricos avisos de ais aos opulentos complacentes, fartos, aos que riem com leviandade e aos aclamados pela bajulação popular; imperativo de amar os próprios adversários, abençoar quem maldiz e ofertar a outra face sem revide violento; formulação da Regra de Ouro prescrevendo fazer ao próximo o que desejamos que nos façam; mandamento da misericórdia paternal imitando o Criador; proibição do julgamento condenatório alertando para a trave no próprio olho; a árvore reconhecida pelos frutos práticos de seu coração; e a parábola do homem prudente que cava fundo assentando os alicerces de sua casa na rocha maciça perante tempestades e enxurradas, contraposta à ruína total do que constrói sobre solo arenoso e movediço.',
    exposition: 'O Sermão da Planície sintetiza a ética social e comunitária de Lucas. Ao contrapor as bênçãos aos vulneráveis com as admoestações aos ricos acomodados, Jesus desmascara a falsa paz das elites e reivindica a solidariedade transformadora como evidência do Reino; o mandamento do amor incondicional aos adversários supera a reciprocidade natural do mundo pagão, enquanto a metáfora da edificação na rocha exige que o escutar a verdade se converta imediatamente em prática moral corajosa.',
    life_application: 'Avalie com rigor se a sua conduta ética resiste aos momentos de crise ou se apoia apenas em palavras bonitas sem compromisso prático. Trate os outros com a mesma medida de compreensão e gentileza que espera receber, evitando posturas vingativas e buscando a reconciliação em conflitos.'
  },
  {
    book: 'Lucas',
    chapter: 7,
    section_order: 1,
    section_title: 'A Fé Extraordinária e a Compaixão que Perdoa: O Centurião, o Pranto em Naim e o Banquete do Fariseu',
    verse_range: '1-50',
    biblical_text: 'Cura à distância do servo moribundo de um centurião romano em Cafarnaum que se julga indigno de receber Jesus sob o seu teto, demonstrando confiança sublime elogiada como superior à fé de Israel; chegada às portas da cidade de Naim comovendo-Se com o cortejo fúnebre do filho único de uma viúva desamparada, tocando o esquife e devolvendo o jovem vivo aos braços maternos com grande temor e glorificação a Deus na Judeia inteira; mensagem enviada por João Batista a partir da prisão indagando sobre a identidade messiânica, respondida com o catálogo profético de restauração aos cegos, coxos, leprosos, surdos, mortos e a proclamação das boas-novas aos pobres; exaltação da integridade de João e denúncia da geração infantil que rejeita tanto a austeridade do profeta quanto a convivência festiva do Filho do Homem; e o almoço na residência de Simão o fariseu onde uma mulher pecadora rompe convenções sociais banhando os pés de Jesus com lágrimas, secando-os com cabelos, beijando-os e ungindo-os com bálsamo perfumado, ilustrado pela parábola dos dois devedores para declarar que a quem muito se perdoa, muito ama, despedindo a mulher em paz com a salvação confirmada.',
    exposition: 'Lucas 7 apresenta três encontros marcados pela misericórdia soberana perante a exclusão militar e gentílica (o oficial romano), a vulnerabilidade social extrema (a viúva sem herdeiro) e o estigma da impureza moral (a mulher penitente). O confronto com o fariseu autocentrado diagnostica a cegueira da respeitabilidade convencional desprovida de afeto, ensinando que a consciência da própria dívida remida é a única nascente legítima do amor generoso e desinteressado.',
    life_application: 'Não permita que o orgulho moral ou o preconceito social endureçam a sua capacidade de acolher e respeitar quem demonstra arrependimento sincero e desejo de mudança. Exerça a compaixão ativa diante da dor do luto e da solidão, cultivando uma gratidão profunda pela tolerância e pelo bem recebidos na sua vida.'
  },
  {
    book: 'Lucas',
    chapter: 8,
    section_order: 1,
    section_title: 'O Ministério Compartilhado e o Triunfo sobre o Caos: As Mulheres Benfeitoras, o Mar Calmo e a Vida Restituída',
    verse_range: '1-56',
    biblical_text: 'Itinerário de proclamação pelas aldeias acompanhado pelos Doze e por mulheres curadas e restauradas que financiavam a missão com os seus próprios recursos (Maria Madalena, Joana esposa do procurador de Herodes, Suzana e muitas outras); parábola do semeador detalhando a perda da semente à beira do caminho, em solo rochoso e sufocada pelos espinhos das riquezas e preocupações mundanas, contraposta à frutificação paciente no solo nobre e reto; exortação da candeia posta no velador e a responsabilidade no modo de ouvir; redefinição da verdadeira família como aquela que ouve e pratica a palavra divina; confronto no lago com temporal violento apaziguado pela palavra de autoridade que impõe silêncio às ondas ante o pavor dos companheiros; travessia à região dos gerasenos com a libertação profunda de um homem atormentado habitando sepulcros despidos, restituído em plena sobriedade mental e comissionado a anunciar aos seus concidadãos a graça de Deus; acolhimento do pedido desesperado de Jairo pela filha agonizante e a cura sigilosa da mulher com hemorragia crônica que toca a orla de Suas vestes em meio à multidão; e a entrada na residência do chefe da sinagoga ressuscitando a jovem de doze anos com a palavra consoladora de levantar-se e a recomendação prática de lhe darem de comer.',
    exposition: 'O capítulo 8 destaca a presença protagonista e transformadora das mulheres no suporte material e na comunhão do discipulado itinerante, rompendo barreiras patriarcais estruturais da antiguidade. O conjunto de intervenções milagrosas atesta o domínio messiânico pleno sobre os elementos desordenados da natureza, o isolamento demoníaco desumanizador, a debilidade física incurável e a barreira intransponível da morte, estabelecendo que a fé autêntica se traduz na perseverança paciente que frutifica a verdade no cotidiano.',
    life_application: 'Reconheça e valorize a contribuição silenciosa, contínua e dedicada das pessoas que dão suporte material, moral e afetivo às causas comunitárias e nobres ao seu redor. Mantenha o equilíbrio e a coragem mesmo quando parecer que as forças do ambiente conspiram contra o seu bem-estar, confiando no socorro restaurador da retidão.'
  }
];

const deleteStmt = db.prepare(`
  DELETE FROM book_expositions 
  WHERE (LOWER(book) = 'lucas' OR book = 'Lucas') AND chapter = ?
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
    console.log(`✓ Lucas ${exp.chapter} registado com sucesso.`);
  }
});

console.log('A iniciar inserção dos capítulos 1 a 8 de Lucas...');
seed();
console.log('Primeiro lote de Lucas concluído com êxito!');
