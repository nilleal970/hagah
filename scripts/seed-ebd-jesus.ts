import { upsertEbdStudy } from './ebd-seed-helper.js';

upsertEbdStudy({
  slug: 'passos-de-jesus',
  title: 'A Geografia dos Evangelhos: Os Passos de Jesus',
  subtitle: 'O ministério itinerante do Messias na Terra Santa: de Belém ao Túmulo Vazio',
  category: 'Vida de Cristo',
  era: 'Evangelhos',
  description:
    'Uma jornada emocionante em 7 lições no padrão de Escola Bíblica Dominical percorrendo os lugares onde Jesus nasceu, ensinou, curou, morreu e ressuscitou. Conheça a Terra Santa e aprofunde o seu relacionamento com o Salvador.',
  cover_badge: 'Revista EBD • 7 Lições Completas',
  estimated_time: '7 Lições • ~10 min/dia',
  key_books: ['Mateus', 'Marcos', 'Lucas', 'João'],
  is_featured: 0,
  modules: [
    {
      module_order: 1,
      day_label: 'Lição 1',
      estimated_days: 'Dia 1 de 7',
      title: 'Belém, Nazaré e o Batismo no Rio Jordão',
      subtitle: 'A humildade do nascimento do Rei e o início do ministério ungido pelo Espírito',
      biblical_references: ['Lucas 2:1-20', 'Lucas 2:51-52', 'Mateus 3:13-17', 'Mateus 4:1-11'],
      exegetical_content:
        'Jesus nasceu humildemente em Belém conforme as profecias, cresceu em sabedoria e graça em Nazaré, foi batizado no Rio Jordão com a aprovação do Pai e venceu as tentações no deserto.',
      deep_content: `> **Texto Áureo:** "E eis que uma voz dos céus dizia: Este é o meu Filho amado, em quem me comprazo." (Mateus 3:17)

> **Verdade Prática:** Jesus entrou na nossa história com humildade, cresceu em obediência e venceu a tentação pela Palavra de Deus para ser o nosso Salvador perfeito.

> **Leitura Bíblica Base:** Lucas 2:4-14; Mateus 3:13-17

## Introdução

Os Evangelhos não contam uma lenda distante, mas a história real do Filho de Deus que pisou no pó das estradas de Israel! Nesta jornada de 7 lições, vamos caminhar pelos passos de Jesus na Terra Santa. Começamos na pequena vila de 📍 Belém, passamos pela oficina de carpintaria em 📍 Nazaré e descemos até as águas do 📍 Rio Jordão.

## I. Belém: A Humildade do Rei Prometido

### 1. O cumprimento fiel das profecias

Séculos antes, o profeta Miqueias já havia anunciado que o Messias nasceria na pequena 📍 Belém de Judá (Mq 5:2), cidade do rei Davi. Até um recenseamento do imperador romano serviu nas mãos de Deus para conduzir José e Maria até lá no momento exato!

### 2. A manjedoura e o anúncio aos pastores

O Rei do universo não nasceu em um palácio de mármore, mas foi deitado em uma manjedoura (cocho de animais). E a primeira grande notícia do Seu nascimento foi dada pelos anjos a humildes pastores no campo (Lc 2:8-14). Jesus veio para alcançar a todos — especialmente os humildes de coração.

## II. Nazaré: Crescendo em Sabedoria e Graça

### 1. Os anos silenciosos de preparo

Jesus passou cerca de trinta anos na simples cidade de 📍 Nazaré, na Galileia, trabalhando como carpinteiro e vivendo em obediência a José e Maria. A Bíblia resume esse tempo de forma admirável: *"E crescia Jesus em sabedoria, e em estatura, e em graça para com Deus e os homens"* (Lc 2:52).

### 2. Deus valoriza a fidelidade no cotidiano

Antes dos grandes milagres em público, Jesus foi fiel nas tarefas simples do lar e do trabalho. Deus sempre prepara em segredo aqueles a quem vai usar em público.

## III. O Rio Jordão e a Vitória no Deserto

### 1. O batismo e a aprovação do Pai

Aos trinta anos, Jesus desceu ao 📍 Rio Jordão para ser batizado por João Batista — não porque tivesse pecado, mas para Se identificar conosco e cumprir toda a justiça (Mt 3:15). Os céus se abriram, o Espírito Santo desceu como pomba e a voz do Pai declarou: *"Este é o meu Filho amado, em quem me comprazo"* (Mt 3:17).

### 2. Vencendo o tentador com "Está escrito"

Logo depois, Jesus foi conduzido ao deserto da Judeia, onde venceu as três tentações de Satanás usando sempre a mesma arma poderosa: **"Está escrito!"** (Mt 4:4, 7, 10). O conhecimento fiel da Bíblia é o escudo que nos guarda nas horas de provação.

## Conclusão

De Belém ao Jordão, Jesus nos mostra o caminho da verdadeira grandeza: humildade, obediência no dia a dia, dependência do Espírito Santo e fidelidade absoluta à Palavra de Deus.

## Aplicação Prática

- **No cotidiano:** Honre a Deus no seu trabalho e na sua família, crescendo em sabedoria e graça como Jesus em Nazaré.
- **Na identidade:** Lembre-se de que, em Cristo, você também é filho amado de Deus.
- **Nas tentações:** Memorize e aplique versículos bíblicos para responder *"Está escrito"* quando o inimigo tentar enganar você.

## Questionário de Revisão & Reflexão

1. Por que o nascimento de Jesus em Belém e o anúncio aos pastores revelam o coração humilde e acessível de Deus (Lc 2:7-14)?
2. O que os anos silenciosos de Jesus em Nazaré (Lc 2:51-52) nos ensinam sobre fidelidade no trabalho e na família?
3. Que manifestação gloriosa da Trindade aconteceu no batismo de Jesus no Rio Jordão (Mt 3:16-17)?
4. Qual foi a arma espiritual que Jesus usou todas as vezes para vencer o tentador no deserto (Mt 4:1-11)?`,
      glossary: [
        {
          term: 'Belém (Beit Lechem)',
          original: 'בֵּית לֶחֶם (Beit Lechem)',
          strong: 'H1035',
          definition:
            'Significa "Casa do Pão" — cidade onde nasceu Jesus, o verdadeiro Pão da Vida.',
        },
        {
          term: 'Batismo (Baptizo)',
          original: 'βαπτίζω (Baptizō)',
          strong: 'G907',
          definition:
            'Palavra grega que significa "mergulhar" ou "imergir", simbolizando arrependimento, nova vida e consagração a Deus.',
        },
        {
          term: 'Messias / Cristo',
          original: 'Χριστός (Christos)',
          strong: 'G5547',
          definition:
            'Significa "O Ungido" — o Rei e Salvador prometido em todo o Antigo Testamento.',
        },
      ],
      theological_synthesis:
        'De Belém ao Jordão, os Evangelhos apresentam Jesus como o Filho amado do Pai, ungido pelo Espírito Santo e vitorioso onde Adão e Israel falharam.',
      practical_application:
        'Viva com humildade no cotidiano, dependa do Espírito Santo e use a Palavra de Deus para vencer as tentações.',
      atlas_points: [
        {
          name: 'Belém',
          ancient_name: 'Cidade de Davi (Judeia)',
          lat: 31.705,
          lng: 35.202,
          era: 'Evangelhos',
          description: 'Local do nascimento de Jesus, cumprindo a profecia de Miqueias 5:2.',
          key_verses: ['Lc 2:4-7', 'Mq 5:2'],
        },
        {
          name: 'Nazaré',
          ancient_name: 'Aldeia da Galileia',
          lat: 32.702,
          lng: 35.303,
          era: 'Evangelhos',
          description: 'Cidade onde Jesus cresceu em sabedoria, estatura e graça junto à família.',
          key_verses: ['Lc 2:51-52'],
        },
        {
          name: 'Rio Jordão',
          ancient_name: 'Betânia Além-Jordão',
          lat: 31.836,
          lng: 35.547,
          era: 'Evangelhos',
          description: 'Local onde Jesus foi batizado por João Batista e ungido pelo Espírito Santo.',
          key_verses: ['Mt 3:13-17'],
        },
      ],
    },
    {
      module_order: 2,
      day_label: 'Lição 2',
      estimated_days: 'Dia 2 de 7',
      title: 'Cafarnaum e o Mar da Galileia: Chamado e Milagres',
      subtitle: 'Jesus chama pescadores comuns e demonstra autoridade sobre doenças e tempestades',
      biblical_references: ['Mateus 4:18-25', 'Marcos 1:21-34', 'Marcos 4:35-41'],
      exegetical_content:
        'Estabelecendo Sua base ministerial em Cafarnaum, às margens do Mar da Galileia, Jesus chamou os primeiros discípulos, curou multidões e acalmou a tempestade com uma única palavra.',
      deep_content: `> **Texto Áureo:** "E disse-lhes: Vinde após mim, e eu vos farei pescadores de homens." (Mateus 4:19)

> **Verdade Prática:** Jesus chama pessoas comuns para segui-Lo e tem toda autoridade para curar nossas dores e acalmar as tempestades da nossa vida.

> **Leitura Bíblica Base:** Mateus 4:18-23; Marcos 4:35-41

## Introdução

A região mais marcante do ministério público de Jesus foi a bela e movimentada margem do 📍 Mar da Galileia, tendo como base principal a cidade pesqueira de 📍 Cafarnaum (chamada de *"a sua cidade"* em Mateus 9:1). Foi ali, entre redes de pesca, barcos e multidões sedentas de esperança, que Jesus chamou Seus primeiros discípulos e revelou Seu poder compassivo.

## I. O Chamado às Margens do Mar da Galileia

### 1. Gente comum chamada para uma missão eterna

Caminhando junto ao 📍 Mar da Galileia, Jesus não foi primeiro às grandes academias de Roma ou Atenas; Ele chamou pescadores trabalhadores — Pedro, André, Tiago e João — dizendo: **"Vinde após mim, e eu vos farei pescadores de homens"** (Mt 4:19).

### 2. Primeiro "Vinde após mim", depois "eu vos farei"

Note a ordem sábia de Jesus: Ele não exige que estejamos prontos antes de segui-Lo. Nossa parte é segui-Lo de perto; a parte dEle é nos transformar e capacitar para alcançar outras vidas!

## II. Autoridade e Compaixão em Cafarnaum

### 1. Um ensino com autoridade divina

Na sinagoga de 📍 Cafarnaum, o povo se admirava porque Jesus ensinava com autoridade real, libertando oprimidos e restaurando vidas (Mc 1:21-27).

### 2. Cura dentro de casa e na porta da cidade

Na casa de Pedro, Jesus tomou a sogra dele pela mão e a febre desapareceu na hora (Mc 1:30-31). Ao pôr do sol, toda a cidade se reuniu à porta, e Jesus curou enfermos de diversas doenças. Ele se importa tanto com as grandes multidões quanto com a dor silenciosa dentro de um lar.

### 3. O segredo da força: oração de madrugada

Mesmo após um dia exaustivo de trabalho, Jesus levantou-se bem de madrugada, foi para um lugar deserto e ali orava (Mc 1:35). Quem serve muito precisa orar muito!

## III. O Senhor da Tempestade no Barco

### 1. Tempestades acontecem mesmo na obediência

Os discípulos entraram no barco obedecendo a uma ordem direta de Jesus para cruzar o 📍 Mar da Galileia (Mc 4:35). Mesmo dentro da vontade de Deus, podem surgir ventos contrários repentinos!

### 2. Jesus no barco garante a travessia

Com o barco enchendo de água, os discípulos acordaram Jesus desesperados. Ele se levantou, repreendeu o vento e disse ao mar: **"Cala-te, aquieta-te!"** — e houve grande bonança (Mc 4:39). Se Jesus está no barco da sua vida, a tempestade não tem a última palavra!

## Conclusão

Cafarnaum e o Mar da Galileia mostram um Salvador próximo, acessível e todo-poderoso. Ele entra na nossa rotina, chama-nos para segui-Lo e acalma o mar revolto com Sua palavra de paz.

## Aplicação Prática

- **No discipulado:** Responda todos os dias ao convite *"Vinde após mim"*, permitindo que Jesus molde o seu caráter.
- **Na rotina:** Reserve um tempo tranquilo pela manhã para orar antes das correrias do dia, seguindo o exemplo de Jesus em Marcos 1:35.
- **Nas crises:** Lembre-se de que o barco onde Jesus está jamais afunda; entregue o controle da tempestade a Ele.

## Questionário de Revisão & Reflexão

1. O que significa a promessa de Jesus *"eu vos farei pescadores de homens"* (Mt 4:19)?
2. Por que Jesus se retirava de madrugada para orar mesmo tendo dias tão cheios em Cafarnaum (Mc 1:35)?
3. O que a tempestade no Mar da Galileia (Mc 4:35-41) ensina sobre o medo e a presença de Jesus no barco?
4. Em qual área da sua vida você precisa ouvir hoje a voz de Jesus dizendo: *"Cala-te, aquieta-te"*?`,
      glossary: [
        {
          term: 'Cafarnaum (Kefar Nachum)',
          original: 'כְּפַר נַחוּם (Kefar Nachum)',
          strong: 'G2584',
          definition:
            'Significa "Aldeia da Consolação". Cidade às margens do Mar da Galileia que serviu como quartel-general do ministério de Jesus.',
        },
        {
          term: 'Discípulo (Mathetes)',
          original: 'μαθητής (Mathētēs)',
          strong: 'G3101',
          definition:
            'Significa "aprendiz" ou "seguidor" — alguém que caminha perto de Jesus para aprender dEle e imitá-Lo.',
        },
        {
          term: 'Bonança (Galene)',
          original: 'γαλήνη (Galēnē)',
          strong: 'G1055',
          definition:
            'Calmaria completa e paz profunda no mar após a ordem de Jesus.',
        },
      ],
      theological_synthesis:
        'Na Galileia, Jesus inaugura o discipulado cristão e manifesta Sua divindade como Senhor da criação, das enfermidades e das forças espirituais.',
      practical_application:
        'Siga Jesus de perto, cultive a oração matinal e descanse na autoridade dEle sobre qualquer tempestade.',
      atlas_points: [
        {
          name: 'Cafarnaum',
          ancient_name: 'Margem Norte do Mar da Galileia',
          lat: 32.881,
          lng: 35.575,
          era: 'Evangelhos',
          description: 'Base ministerial de Jesus na Galileia, onde morava Pedro e ocorreram muitos milagres.',
          key_verses: ['Mt 4:13', 'Mc 1:21-34'],
        },
        {
          name: 'Mar da Galileia',
          ancient_name: 'Lago de Genesaré / Tiberíades',
          lat: 32.823,
          lng: 35.583,
          era: 'Evangelhos',
          description: 'Lago de água doce onde Jesus chamou pescadores, andou sobre as águas e acalmou a tempestade.',
          key_verses: ['Mt 4:18', 'Mc 4:39'],
        },
      ],
    },
    {
      module_order: 3,
      day_label: 'Lição 3',
      estimated_days: 'Dia 3 de 7',
      title: 'O Sermão do Monte e a Ética do Reino',
      subtitle: 'As Bem-Aventuranças, sal e luz, e a casa edificada sobre a Rocha',
      biblical_references: ['Mateus 5:1-16', 'Mateus 6:25-34', 'Mateus 7:24-27'],
      exegetical_content:
        'Nas colinas verdes junto ao Mar da Galileia, Jesus apresentou a constituição do Reino dos Céus: um estilo de vida marcado por humildade, perdão, confiança sem ansiedade e obediência prática à Sua Palavra.',
      deep_content: `> **Texto Áureo:** "Mas buscai primeiro o Reino de Deus, e a sua justiça, e todas essas coisas vos serão acrescentadas." (Mateus 6:33)

> **Verdade Prática:** O verdadeiro discípulo de Jesus não apenas ouve belas palavras, mas constrói a sua vida sobre a Rocha praticando diariamente os ensinos do Mestre.

> **Leitura Bíblica Base:** Mateus 5:1-16; Mateus 6:31-34; Mateus 7:24-27

## Introdução

Subindo uma das colinas suaves que cercam o norte do 📍 Mar da Galileia — lugar conhecido hoje como 📍 Monte das Bem-Aventuranças —, Jesus sentou-Se com Seus discípulos e proferiu o sermão mais famoso da história humana: o **Sermão do Monte** (Mateus 5 a 7). Ali Ele nos ensinou como vive, pensa, ora e ama quem faz parte do Reino de Deus.

## I. As Bem-Aventuranças: A Verdadeira Felicidade

### 1. Valores opostos aos do mundo

O mundo diz que feliz é quem manda, acumula e nunca chora. Jesus vira essa lógica de cabeça para baixo declarando *"bem-aventurados"* (profundamente felizes e abençoados por Deus) os humildes de espírito, os que choram, os mansos, os que têm fome de justiça, os misericordiosos, os limpos de coração e os pacificadores (Mt 5:3-9).

### 2. Sal da terra e luz do mundo

Jesus não nos chamou para nos escondermos em cavernas, mas para influenciar o mundo para o bem: **sal** que conserva e dá sabor, e **luz** que ilumina as trevas através de boas obras que glorificam ao Pai celestial (Mt 5:13-16).

## II. Uma Espiritualidade Verdadeira e Livre da Ansiedade

### 1. O coração importa mais do que a aparência

No capítulo 6, Jesus ensina que oração, jejum e ofertas não devem ser feitos para aparecer diante dos homens, mas em secreto, diante do Pai que vê o coração (Mt 6:1-6). E nos presenteia com a Oração do Pai Nosso como modelo de comunhão íntima e simples.

### 2. Vencendo a ansiedade olhando para o Pai

Observando as aves do céu e os lírios dos campos ali mesmo nas colinas da Galileia, Jesus acalma o coração ansioso: o Pai celestial sabe exatamente do que precisamos! Nossa prioridade deve ser simples: **"Buscai primeiro o Reino de Deus e a sua justiça"** (Mt 6:33).

## III. A Casa Edificada Sobre a Rocha

### 1. Ouvir e praticar

Jesus encerra o Sermão do Monte com uma parábola inesquecível (Mt 7:24-27): dois homens construíram casas parecidas, e sobre ambas vieram chuvas, rios transbordando e ventos fortes. A diferença estava no que ninguém via por fora — o **alicerce**!

### 2. O alicerce que resiste às tempestades

Quem ouve as palavras de Jesus e as pratica é semelhante ao homem prudente que edificou sua casa sobre a Rocha. Quando chegam as tempestades da vida, sua casa permanece firme!

## Conclusão

O Sermão do Monte não é um ideal impossível; é o retrato do próprio caráter de Jesus sendo formado em nós pelo Espírito Santo. Quando vivemos Sua Palavra, nossa casa resiste às chuvas e nossa luz aponta o caminho para o Pai.

## Aplicação Prática

- **Nos relacionamentos:** Seja um pacificador e pratique o perdão e a misericórdia onde você convive.
- **Contra a ansiedade:** Entregue suas preocupações de hoje ao Pai celestial e coloque o Reino de Deus em primeiro lugar.
- **Na prática da Palavra:** Escolha um ensinamento concreto de Mateus 5–7 para colocar em prática nesta semana.

## Questionário de Revisão & Reflexão

1. Por que as Bem-Aventuranças de Jesus (Mt 5:3-10) contrastam tanto com a ideia de felicidade do mundo atual?
2. O que significa ser *"sal da terra"* e *"luz do mundo"* na sua família e no seu trabalho (Mt 5:13-16)?
3. Qual remédio Jesus oferece contra a ansiedade em Mateus 6:25-34?
4. Na parábola das duas casas (Mt 7:24-27), o que diferencia o construtor prudente do insensato?`,
      glossary: [
        {
          term: 'Bem-Aventurado (Makarios)',
          original: 'μακάριος (Makarios)',
          strong: 'G3107',
          definition:
            'Profundamente feliz, abençoado e pleno por desfrutar do favor e da presença de Deus, acima das circunstâncias.',
        },
        {
          term: 'Mansidão (Prautes)',
          original: 'πραΰτης (Prautēs)',
          strong: 'G4240',
          definition:
            'Não significa fraqueza, mas força sob controle — gentileza, domínio próprio e confiança tranquila em Deus.',
        },
        {
          term: 'Prudente (Phronimos)',
          original: 'φρόνιμος (Phronimos)',
          strong: 'G5429',
          definition:
            'Sábio na prática: pessoa que não apenas conhece a verdade, mas toma decisões certas com base nela.',
        },
      ],
      theological_synthesis:
        'O Sermão do Monte revela a justiça superior do Reino de Deus, que transforma o interior do coração e fundamenta a vida sobre Cristo, a Rocha.',
      practical_application:
        'Coloque o Reino de Deus em primeiro lugar, viva como sal e luz e edifique sua casa praticando as palavras de Jesus.',
      atlas_points: [
        {
          name: 'Monte das Bem-Aventuranças',
          ancient_name: 'Colina sobre o Mar da Galileia',
          lat: 32.881,
          lng: 35.556,
          era: 'Evangelhos',
          description: 'Colina próxima a Cafarnaum onde Jesus proferiu o Sermão do Monte.',
          key_verses: ['Mt 5:1-12', 'Mt 6:33'],
        },
      ],
    },
    {
      module_order: 4,
      day_label: 'Lição 4',
      estimated_days: 'Dia 4 de 7',
      title: 'O Encontro no Poço em Samaria',
      subtitle: 'Jesus quebra barreiras, oferece a Água Viva e revela a verdadeira adoração',
      biblical_references: ['João 4:1-42'],
      exegetical_content:
        'Passando propositalmente por Samaria, Jesus sentou-Se junto ao poço de Jacó em Sicar, conversou com uma mulher marginalizada, ofereceu-lhe a Água Viva e transformou uma cidade inteira.',
      deep_content: `> **Texto Áureo:** "Mas aquele que beber da água que eu lhe der nunca terá sede, porque a água que eu lhe der se fará nele uma fonte de água a jorrar para a vida eterna." (João 4:14)

> **Verdade Prática:** Jesus conhece toda a nossa história, não nos rejeita por causa do passado e oferece a Água Viva que sacia a sede mais profunda da alma.

> **Leitura Bíblica Base:** João 4:4-26, 39-42

## Introdução

Na época de Jesus, judeus e samaritanos viviam em forte rivalidade histórica e religiosa, a ponto de muitos viajantes darem uma volta enorme para não pisar em 📍 Samaria. Mas o Evangelho de João diz uma frase cheia de propósito divino: *"E era-lhe necessário passar por Samaria"* (Jo 4:4). Por quê? Porque Jesus tinha um encontro marcado de graça com uma mulher sedenta junto ao poço de 📍 Sicar!

## I. O Amor que Quebra Todas as Barreiras

### 1. Cansado da viagem, mas disponível para amar

Ao meio-dia, debaixo do sol forte, Jesus sentou-Se cansado junto ao poço de Jacó. Ali chegou uma mulher samaritana sozinha — justamente no horário mais quente, para evitar os olhares e julgamentos das outras mulheres da cidade.

### 2. "Dá-me de beber"

Jesus quebrou três barreiras de uma só vez (cultural, religiosa e social) ao puxar conversa com ela com gentileza e respeito (Jo 4:7-9). O amor de Cristo nunca trata ninguém com desprezo ou superioridade.

## II. A Água Viva que Sacia a Alma

### 1. A sede que o mundo não mata

A mulher havia tentado preencher o vazio do coração em cinco relacionamentos fracassados e vivia em um sexto (Jo 4:16-18). Jesus tocou na ferida dela com verdade e ternura — sem humilhá-la, mas mostrando que só Ele conhecia tudo o que ela havia vivido.

### 2. Uma fonte que jorra para a vida eterna

Jesus lhe ofereceu um presente incomparável: a **Água Viva** do Espírito Santo (Jo 4:14). As águas deste mundo trazem alívio passageiro e logo a sede volta; mas Jesus transforma o coração de quem crê em uma fonte interior que jorra paz e vida eterna!

## III. Verdadeiros Adoradores e a Colheita em Samaria

### 1. Em espírito e em verdade

Quando a mulher perguntou qual era o monte certo para adorar (Gerizim ou Jerusalém), Jesus ensinou uma verdade libertadora: *"Os verdadeiros adoradores adorarão o Pai em espírito e em verdade"* (Jo 4:23). Adorar a Deus não depende de um endereço geográfico, mas de um coração sincero guiado pelo Espírito Santo e pela verdade da Palavra!

### 2. Do cântaro deixado ao testemunho poderoso

Assim que Jesus Se revelou a ela como o Messias (*"Eu o sou, eu que falo contigo"* — Jo 4:26), ela deixou o cântaro de lado, correu para a cidade e convidou todos: *"Vinde e vede!"* (Jo 4:29). Aquela mulher antes isolada tornou-se a primeira evangelista de 📍 Samaria, e muitos creram confessando que Jesus é *"o Salvador do mundo"* (Jo 4:42)!

## Conclusão

O poço de Sicar nos lembra que nenhuma vida está estragada demais para o toque restaurador de Jesus. Quem encontra a Água Viva deixa o passado para trás e corre para compartilhar essa alegria com outros.

## Aplicação Prática

- **Na transparência com Deus:** Não tente esconder suas feridas de Jesus; Ele já conhece tudo e deseja curar você com graça e verdade.
- **Na adoração:** Adore ao Pai em espírito e em verdade todos os dias — não apenas no templo, mas em toda a sua maneira de viver.
- **No testemunho:** Compartilhe com simplicidade o que Jesus fez por você, convidando pessoas: *"Vinde e vede!"*.

## Questionário de Revisão & Reflexão

1. Por que João 4:4 diz que *"era-lhe necessário passar por Samaria"*?
2. Qual é a diferença entre a água comum do poço e a *Água Viva* oferecida por Jesus (Jo 4:13-14)?
3. O que significa adorar ao Pai *"em espírito e em verdade"* (Jo 4:23-24)?
4. O que o testemunho simples da mulher samaritana (*"Vinde e vede"*) ensina sobre evangelismo pessoal?`,
      glossary: [
        {
          term: 'Samaria / Sicar',
          original: 'Σαμάρεια / Συχάρ',
          strong: 'G4540 / G4965',
          definition:
            'Região central da Terra Santa, entre a Galileia e a Judeia, onde ficava o histórico poço de Jacó.',
        },
        {
          term: 'Água Viva (Hydor Zon)',
          original: 'ὕδωρ ζῶν (Hydōr Zōn)',
          strong: 'G5204 / G2198',
          definition:
            'No sentido comum, água corrente de nascente; nas palavras de Jesus, a vida eterna e a presença renovadora do Espírito Santo.',
        },
        {
          term: 'Adorar (Proskyneo)',
          original: 'προσκυνέω (Proskyneō)',
          strong: 'G4352',
          definition:
            'Curvar-se em amor, reverência e entrega total diante de Deus.',
        },
      ],
      theological_synthesis:
        'João 4 revela Jesus como o Salvador do mundo (Jo 4:42) que vence preconceitos, oferece a Água Viva do Espírito e inaugura a adoração em espírito e em verdade.',
      practical_application:
        'Receba a Água Viva de Cristo, adore ao Pai com sinceridade e compartilhe seu testemunho com alegria.',
      atlas_points: [
        {
          name: 'Sicar',
          ancient_name: 'Poço de Jacó (Samaria)',
          lat: 32.209,
          lng: 35.285,
          era: 'Evangelhos',
          description: 'Local do encontro transformador de Jesus com a mulher samaritana.',
          key_verses: ['Jo 4:5-14', 'Jo 4:39-42'],
        },
        {
          name: 'Samaria',
          ancient_name: 'Região Central de Israel',
          lat: 32.276,
          lng: 35.195,
          era: 'Evangelhos',
          description: 'Região onde Jesus quebrou barreiras culturais e muitos O reconheceram como Salvador do mundo.',
          key_verses: ['Jo 4:4', 'Jo 4:42'],
        },
      ],
    },
    {
      module_order: 5,
      day_label: 'Lição 5',
      estimated_days: 'Dia 5 de 7',
      title: 'Cesareia de Filipe e o Monte da Transfiguração',
      subtitle: 'A confissão de Pedro, o chamado à cruz e a glória do Filho de Deus',
      biblical_references: ['Mateus 16:13-26', 'Mateus 17:1-9', '2 Pedro 1:16-18'],
      exegetical_content:
        'No extremo norte, em Cesareia de Filipe, Pedro confessa que Jesus é o Cristo, o Filho do Deus vivo. Seis dias depois, no alto do monte, Jesus é transfigurado em glória diante de Pedro, Tiago e João.',
      deep_content: `> **Texto Áureo:** "E Simão Pedro, respondendo, disse: Tu és o Cristo, o Filho do Deus vivo." (Mateus 16:16)

> **Verdade Prática:** Conhecer quem Jesus realmente é transforma a nossa fé em uma rocha inabalável e nos dá coragem para tomar a cruz e segui-Lo até a glória.

> **Leitura Bíblica Base:** Mateus 16:13-24; Mateus 17:1-8

## Introdução

Aproximando-se da reta final do Seu ministério na Galileia, Jesus levou Seus discípulos até o extremo norte de Israel, na região montanhosa de 📍 Cesareia de Filipe, aos pés do 📍 Monte Hermom. Era uma cidade cheia de templos pagãos e imagens do imperador romano. Foi justamente diante de tantos falsos deuses que Jesus fez a pergunta mais importante de toda a vida humana: **"E vós, quem dizeis que eu sou?"**

## I. A Grande Confissão em Cesareia de Filipe

### 1. Opiniões populares não bastam

As pessoas elogiavam Jesus dizendo que Ele era João Batista, Elias ou Jeremias (Mt 16:14). Hoje também muitos falam bem de Jesus apenas como "um bom professor". Mas o cristianismo verdadeiro exige uma resposta pessoal!

### 2. "Tu és o Cristo, o Filho do Deus vivo"

Inspirado pelo Pai celestial, Pedro deu a resposta certa: Jesus é o Messias prometido e o próprio Filho do Deus vivo (Mt 16:16-17). E sobre essa Rocha — Cristo confessado pela fé — Jesus prometeu: **"Edificarei a minha igreja, e as portas do inferno não prevalecerão contra ela"** (Mt 16:18).

## II. O Caminho da Cruz no Discipulado

### 1. O anúncio da cruz e da ressurreição

Logo após a confissão de Pedro, Jesus começou a explicar claramente que precisava ir a Jerusalém, sofrer, morrer e ressuscitar ao terceiro dia (Mt 16:21). A cruz não foi um acidente; era o plano de amor de Deus para nos salvar.

### 2. Negar a si mesmo e tomar a cruz

Jesus ensinou o preço e a beleza de segui-Lo: *"Se alguém quiser vir após mim, renuncie-se a si mesmo, tome sobre si a sua cruz e siga-me"* (Mt 16:24). Seguir a Cristo significa abrir mão do egoísmo para viver a vontade de Deus — e assim encontrar a vida verdadeira!

## III. A Glória no Monte da Transfiguração

### 1. Um vislumbre do Reino vindouro

Seis dias depois, Jesus levou Pedro, Tiago e João a um alto monte (tradicionalmente associado ao 📍 Monte Hermom ou ao Monte Tabor). Ali Ele foi **transfigurado** (teve Sua aparência transformada em brilho celestial): Seu rosto resplandeceu como o sol e Suas vestes ficaram brancas como a luz (Mt 17:2).

### 2. Moisés, Elias e a voz do Pai: "A ele ouvi!"

Apareceram conversando com Jesus Moisés (representando a Lei) e Elias (representando os Profetas), falando sobre a Sua partida em Jerusalém (Lc 9:31). Então a nuvem luminosa os cobriu e a voz do Pai declarou: **"Este é o meu Filho amado... a ele ouvi!"** (Mt 17:5). Toda a Bíblia aponta para Jesus — e quando os discípulos levantaram os olhos, *"a ninguém viram, senão só a Jesus"* (Mt 17:8)!

## Conclusão

A confissão em Cesareia de Filipe e a glória no Monte da Transfiguração fortaleceram os discípulos para a caminhada rumo à cruz. Mesmo nos vales difíceis, caminhamos seguros porque ouvimos a voz de Jesus e sabemos que a Sua Igreja é invencível.

## Aplicação Prática

- **Na fé pessoal:** Responda hoje de coração à pergunta de Jesus: *"Quem é Ele para você?"*.
- **No discipulado:** Renuncie ao egoísmo diário e siga a Jesus com fidelidade, confiando na vitória da Sua Igreja.
- **Na escuta:** Acima de todas as vozes deste mundo, ouça a voz de Jesus nas Escrituras (*"A ele ouvi!"*).

## Questionário de Revisão & Reflexão

1. Por que a pergunta *"E vós, quem dizeis que eu sou?"* (Mt 16:15) exige uma decisão pessoal de cada ser humano?
2. O que significa a promessa de Jesus de que *"as portas do inferno não prevalecerão contra a Sua Igreja"* (Mt 16:18)?
3. O que simbolizava a presença de Moisés e Elias conversando com Jesus no Monte da Transfiguração (Mt 17:3)?
4. Como podemos colocar em prática hoje o mandamento do Pai: *"A ele ouvi"* (Mt 17:5)?`,
      glossary: [
        {
          term: 'Igreja (Ekklesia)',
          original: 'ἐκκλησία (Ekklēsia)',
          strong: 'G1577',
          definition:
            'Significa "assembleia dos chamados para fora" — o povo reunido por Jesus Cristo mediante a fé.',
        },
        {
          term: 'Transfiguração (Metamorphoo)',
          original: 'μεταμορφόω (Metamorphoō)',
          strong: 'G3339',
          definition:
            'Transformação visível que revelou por um instante a glória divina interior de Jesus aos três discípulos.',
        },
        {
          term: 'Tomar a Cruz',
          original: 'αἴρω τὸν σταυρόν',
          strong: 'G4716',
          definition:
            'Decisão diária de colocar a vontade de Cristo acima do próprio egoísmo, servindo-O com lealdade.',
        },
      ],
      theological_synthesis:
        'Cesareia de Filipe e a Transfiguração unem a confissão da divindade de Cristo, a invencibilidade da Igreja e a centralidade da cruz no plano da redenção.',
      practical_application:
        'Confesse Jesus como Senhor da sua vida, renuncie ao egoísmo e coloque a Palavra de Cristo acima de todas as outras vozes.',
      atlas_points: [
        {
          name: 'Cesareia de Filipe',
          ancient_name: 'Banias (Aos pés do Monte Hermom)',
          lat: 33.248,
          lng: 35.694,
          era: 'Evangelhos',
          description: 'Local no norte de Israel onde Pedro confessou: "Tu és o Cristo, o Filho do Deus vivo".',
          key_verses: ['Mt 16:13-18'],
        },
        {
          name: 'Monte Hermom',
          ancient_name: 'Cordilheira do Norte de Israel',
          lat: 33.416,
          lng: 35.857,
          era: 'Evangelhos',
          description: 'Alto monte próximo a Cesareia de Filipe associado à Transfiguração gloriosa de Jesus.',
          key_verses: ['Mt 17:1-8'],
        },
      ],
    },
    {
      module_order: 6,
      day_label: 'Lição 6',
      estimated_days: 'Dia 6 de 7',
      title: 'A Caminho de Jerusalém: Jericó, Betânia e a Entrada Triunfal',
      subtitle: 'O Salvador que busca os perdidos, vence a morte e entra como Rei humilde',
      biblical_references: ['Lucas 19:1-10', 'João 11:25-44', 'Mateus 21:1-11'],
      exegetical_content:
        'Na subida final rumo a Jerusalém, Jesus salva Zaqueu em Jericó, ressuscita Lázaro em Betânia declarando-Se a Ressurreição e a Vida, e entra em Jerusalém montado num jumentinho sob aclamações de "Hosana!".',
      deep_content: `> **Texto Áureo:** "Disse-lhe Jesus: Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá." (João 11:25)

> **Verdade Prática:** Jesus caminha ao encontro dos perdidos para salvar, chora conosco nas dores da vida e tem poder para vencer a própria morte.

> **Leitura Bíblica Base:** Lucas 19:1-10; João 11:25-27, 43-44; Mateus 21:1-9

## Introdução

Sabendo que a hora da Sua entrega estava próxima, Jesus *"manifestou o firme propósito de ir a Jerusalém"* (Lc 9:51). Nessa última subida do vale do Jordão até as montanhas da Judeia, três paradas inesquecíveis revelam toda a compaixão e majestade do nosso Salvador: 📍 Jericó, 📍 Betânia e a entrada triunfal em 📍 Jerusalém.

## I. Jericó: Graça que Transforma o Coração (Lucas 19)

### 1. O encontro com Zaqueu

Ao passar por 📍 Jericó, o cobrador de impostos Zaqueu — rico, porém solitário e rejeitado pela sociedade — subiu em uma árvore só para ver quem era Jesus. Para surpresa de todos, Jesus parou, olhou para cima e chamou-o pelo nome: *"Zaqueu, desce depressa, porque, hoje, me convém pousar em tua casa"* (Lc 19:5).

### 2. Arrependimento com frutos reais

O amor de Jesus transformou Zaqueu na hora: ele decidiu dar metade dos seus bens aos pobres e devolver quatro vezes mais a quem tivesse prejudicado. E Jesus resumiu toda a Sua missão em uma frase: **"O Filho do Homem veio buscar e salvar o que se havia perdido"** (Lc 19:10).

## II. Betânia: A Vitória Sobre a Morte (João 11)

### 1. "Jesus chorou"

Na aldeia de 📍 Betânia, bem perto de Jerusalém, viviam os amigos queridos de Jesus: Marta, Maria e Lázaro. Quando Lázaro morreu há quatro dias, Jesus chegou e, vendo o pranto das irmãs, *"Jesus chorou"* (Jo 11:35). Nosso Deus não é frio nem distante; Ele sente a nossa dor e chora conosco!

### 2. "Eu sou a ressurreição e a vida"

Diante do túmulo, Jesus fez uma das maiores declarações da Bíblia (Jo 11:25) e clamou com voz forte: *"Lázaro, sai para fora!"* — e o que estava morto saiu vivo! Nenhum caso está encerrado quando Jesus entra em cena.

## III. A Entrada Triunfal em Jerusalém (Mateus 21)

### 1. O Rei manso montado num jumentinho

Descendo do 📍 Monte das Oliveiras rumo a 📍 Jerusalém, Jesus entrou na cidade não em um cavalo de guerra, mas sobre um humilde jumentinho, cumprindo exatamente a profecia de Zacarias 9:9. Ele veio trazer paz entre Deus e os homens!

### 2. "Hosana ao Filho de Davi!"

As multidões estenderam ramos de palmeira e mantos no caminho clamando **"Hosana!"** (expressão hebraica que significa *"Salva-nos agora!"*). Começava a Semana da Paixão, na qual o Rei humilde entregaria Sua própria vida para nos salvar.

## Conclusão

De Jericó a Jerusalém, vemos um Jesus que para por um pecador desprezado, chora com amigos enlutados, vence a morte e entra na cidade como o Rei da Paz disposto a dar Sua vida por amor a nós.

## Aplicação Prática

- **Na salvação:** Creia que Jesus conhece você pelo nome e deseja entrar hoje na sua casa e transformar a sua história.
- **No luto e na dor:** Console seu coração lembrando que Jesus chora conosco e é a Ressurreição e a Vida.
- **Na adoração:** Receba Jesus hoje como o Rei humilde do seu coração, clamando com gratidão: *"Hosana!"*.

## Questionário de Revisão & Reflexão

1. Como Zaqueu demonstrou que o encontro com Jesus em Jericó realmente transformou o seu coração (Lc 19:8-9)?
2. O que o versículo *"Jesus chorou"* (Jo 11:35) revela sobre o coração de Cristo diante das nossas dores?
3. Por que Jesus entrou em Jerusalém montado num jumentinho e não num cavalo de guerra (Mt 21:4-5; Zc 9:9)?
4. O que significa clamar *"Hosana!"* para a sua vida espiritual hoje?`,
      glossary: [
        {
          term: 'Publicano (Telones)',
          original: 'τελώνης (Telōnēs)',
          strong: 'G5057',
          definition:
            'Cobrador de impostos a serviço de Roma, geralmente desprezado pelo povo — classe à qual Zaqueu pertencia antes de encontrar Jesus.',
        },
        {
          term: 'Hosana (Hoshi’ah Na)',
          original: 'הוֹשִׁיעָה נָּא / ὡσαννά',
          strong: 'G5614',
          definition:
            'Clamor vindo do Salmo 118:25 que significa "Salva-nos agora, te pedimos!" e também se tornou um grito de louvor ao Messias.',
        },
        {
          term: 'Ressurreição (Anastasis)',
          original: 'ἀνάστασις (Anastasis)',
          strong: 'G386',
          definition:
            'Levantar-se dentre os mortos para uma nova vida; Jesus não apenas realiza a ressurreição, Ele mesmo é a Ressurreição e a Vida.',
        },
      ],
      theological_synthesis:
        'A subida a Jerusalém revela a missão redentora completa de Cristo: buscar os perdidos (Jericó), vencer a morte (Betânia) e reinar pela paz da cruz (Jerusalém).',
      practical_application:
        'Abra a porta da sua casa para Jesus, confie nEle nos momentos de dor e adore-O como o Rei da Paz.',
      atlas_points: [
        {
          name: 'Jericó',
          ancient_name: 'Cidade das Palmeiras (Vale do Jordão)',
          lat: 31.866,
          lng: 35.45,
          era: 'Evangelhos',
          description: 'Cidade onde Jesus curou o cego Bartimeu e transformou a casa de Zaqueu.',
          key_verses: ['Lc 19:1-10', 'Mc 10:46'],
        },
        {
          name: 'Betânia',
          ancient_name: 'Aldeia a leste do Monte das Oliveiras',
          lat: 31.771,
          lng: 35.261,
          era: 'Evangelhos',
          description: 'Lar de Marta, Maria e Lázaro, onde Jesus declarou: "Eu sou a ressurreição e a vida".',
          key_verses: ['Jo 11:1-44'],
        },
        {
          name: 'Jerusalém',
          ancient_name: 'Cidade Santa',
          lat: 31.7767,
          lng: 35.2345,
          era: 'Evangelhos',
          description: 'Destino final do ministério terreno de Jesus, onde entrou aclamado com ramos de palmeira.',
          key_verses: ['Mt 21:1-11'],
        },
      ],
    },
    {
      module_order: 7,
      day_label: 'Lição 7',
      estimated_days: 'Dia 7 de 7',
      title: 'Getsêmani, Calvário, Túmulo Vazio e Emaús',
      subtitle: 'O amor consumado na cruz e a alegria viva da Ressurreição',
      biblical_references: ['Lucas 22:39-44', 'João 19:17-30', 'Lucas 24:1-35'],
      exegetical_content:
        'Do suor de sangue no Getsêmani ao brado "Está consumado!" no Calvário, Jesus pagou o preço dos nossos pecados. No terceiro dia, ressuscitou vitorioso e aqueceu o coração dos discípulos no caminho de Emaús.',
      deep_content: `> **Texto Áureo:** "Não está aqui, mas ressuscitou." (Lucas 24:6)

> **Verdade Prática:** A cruz de Jesus pagou por completo a nossa dívida de pecado, e o túmulo vazio garante que temos um Salvador vivo caminhando conosco hoje.

> **Leitura Bíblica Base:** João 19:28-30; Lucas 24:1-8, 27-32

## Introdução

Chegamos ao coração de toda a fé cristã! Sem a cruz e a ressurreição, os passos de Jesus seriam apenas uma bela biografia do passado; mas por causa do que aconteceu em 📍 Jerusalém — no Jardim do 📍 Getsêmani, no monte do 📍 Calvário (Gólgota), no Túmulo Vazio e na estrada de 📍 Emaús — nós temos perdão, paz com Deus e esperança eterna!

## I. Getsêmani: A Entrega Total à Vontade do Pai

### 1. O peso do cálice da nossa salvação

Na noite em que foi traído, Jesus foi orar no Jardim do 📍 Getsêmani (palavra que significa "prensa de azeite"), aos pés do Monte das Oliveiras. Sentindo toda a angústia de carregar sobre Si os pecados da humanidade, orou: *"Pai, se queres, passa de mim este cálice; todavia, não se faça a minha vontade, mas a tua"* (Lc 22:42).

### 2. A vitória conquistada de joelhos

Antes de enfrentar os pregos na cruz, Jesus venceu a batalha espiritual de joelhos no Getsêmani. Toda grande obediência nasce na rendição em oração.

## II. Calvário: "Está Consumado!"

### 1. Amor maior não há

No monte chamado 📍 Calvário (em aramaico, *Gólgota*, "Lugar da Caveira"), Jesus foi crucificado entre dois malfeitores. Mesmo sofrendo dores indescritíveis, orou pelos que O feriam (*"Pai, perdoa-lhes"*) e prometeu o Paraíso ao ladrão arrependido ao Seu lado (Lc 23:34, 43).

### 2. A dívida totalmente paga

Antes de entregar o espírito, Jesus bradou uma palavra triunfante: **"Está consumado!"** (em grego, *Tetelestai*, expressão usada na época para carimbar uma conta como *"Totalmente Paga!"* — Jo 19:30). Não falta nada para você acrescentar à salvação: Cristo já pagou tudo na cruz!

## III. O Túmulo Vazio e a Estrada de Emaús

### 1. A manhã que mudou a história

No primeiro dia da semana, bem cedo, as mulheres foram ao sepulcro e encontraram a pedra removida e o túmulo vazio! Os anjos anunciaram a notícia mais gloriosa da história: **"Por que buscais o vivente entre os mortos? Não está aqui, mas ressuscitou!"** (Lc 24:5-6).

### 2. Corações aquecidos no caminho de Emaús

Naquela mesma tarde, dois discípulos tristes caminhavam rumo à aldeia de 📍 Emaús. O próprio Jesus ressuscitado juntou-Se a eles na estrada e, começando por Moisés e todos os profetas, explicou tudo o que as Escrituras diziam sobre Ele! Quando partiu o pão, seus olhos se abriram e eles exclamaram: *"Porventura, não ardia em nós o nosso coração quando, pelo caminho, nos falava e quando nos abria as Escrituras?"* (Lc 24:32).

## Conclusão

Os passos de Jesus na Terra Santa não terminaram em um túmulo fechado, mas na vitória gloriosa da ressurreição e na promessa de que Ele caminha conosco hoje e voltará em glória!

## Aplicação Prática

- **Na entrega:** Aprenda a orar como Jesus no Getsêmani: *"Faça-se a Tua vontade, Senhor"*.
- **Na paz com Deus:** Descanse no *"Está consumado!"* da cruz, livre de toda culpa, pois Jesus já pagou a sua dívida.
- **Na caminhada diária:** Convide o Jesus ressuscitado para caminhar com você e aquecer o seu coração todos os dias pela leitura da Bíblia.

## Questionário de Revisão & Reflexão

1. O que aprendemos com a oração de Jesus no Jardim do Getsêmani (Lc 22:42)?
2. Qual é o significado da palavra grega *Tetelestai* (*"Está consumado"*, Jo 19:30) para a segurança da nossa salvação?
3. Por que o coração dos discípulos ardia no caminho de Emaús (Lc 24:27, 32)?
4. Ao concluir esta jornada de 7 lições pelos passos de Jesus, qual momento do ministério de Cristo tocou mais fundo o seu coração?`,
      glossary: [
        {
          term: 'Getsêmani',
          original: 'גַּת שְׁמָנִים (Gat Shemanim)',
          strong: 'G1068',
          definition:
            'Significa "prensa de azeite". Jardim de oliveiras junto a Jerusalém onde Jesus orou antes da crucificação.',
        },
        {
          term: 'Está Consumado (Tetelestai)',
          original: 'τετέλεσται (Tetelestai)',
          strong: 'G5055',
          definition:
            'Expressão grega que significa "está completamente cumprido" ou "dívida totalmente paga" — o brado de vitória de Jesus na cruz.',
        },
        {
          term: 'Gólgota / Calvário',
          original: 'Γολγοθᾶ (Golgotha)',
          strong: 'G1115',
          definition:
            'Significa "Lugar da Caveira", colina fora dos muros de Jerusalém onde Jesus foi crucificado por nós.',
        },
      ],
      theological_synthesis:
        'O Getsêmani, o Calvário e o Túmulo Vazio formam o centro do Evangelho: Cristo morreu pelos nossos pecados e ressuscitou para nossa justificação (1 Co 15:3-4; Rm 4:25).',
      practical_application:
        'Descanse na obra consumada de Cristo na cruz e caminhe todos os dias com o Salvador vivo aquecendo seu coração pela Palavra.',
      atlas_points: [
        {
          name: 'Getsêmani',
          ancient_name: 'Jardim aos pés do Monte das Oliveiras',
          lat: 31.779,
          lng: 35.239,
          era: 'Evangelhos',
          description: 'Jardim de oliveiras onde Jesus orou em agonia entregando-Se à vontade do Pai.',
          key_verses: ['Lc 22:39-44'],
        },
        {
          name: 'Calvário',
          ancient_name: 'Gólgota (Jerusalém)',
          lat: 31.7785,
          lng: 35.2297,
          era: 'Evangelhos',
          description: 'Local da crucificação de Jesus Cristo, onde Ele bradou "Está consumado!".',
          key_verses: ['Jo 19:17-30'],
        },
        {
          name: 'Emaús',
          ancient_name: 'Aldeia a oeste de Jerusalém',
          lat: 31.839,
          lng: 34.989,
          era: 'Evangelhos',
          description: 'Estrada onde o Jesus ressuscitado abriu as Escrituras e aqueceu o coração de dois discípulos.',
          key_verses: ['Lc 24:13-35'],
        },
      ],
    },
  ],
});
