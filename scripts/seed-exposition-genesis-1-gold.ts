import Database from 'better-sqlite3';
import path from 'path';

export const GENESIS_1_GOLD_SECTION = {
  book: 'Gênesis',
  chapter: 1,
  section_order: 1,
  section_title: 'No Princípio: A Criação Soberana e o Espírito sobre as Águas',
  verse_range: '1-2',
  biblical_text:
    'No princípio criou Deus os céus e a terra. E a terra era sem forma e vazia; e havia trevas sobre a face do abismo; e o Espírito de Deus se movia sobre a face das águas.',
  exposition: `## 1. Contexto histórico e literário

O livro de Gênesis — cujo nome original em hebraico é \`בְּרֵאשִׁית\` (*Bereshit*, "No princípio") — abre o Pentateuco e toda a revelação escrita de Deus. Escrito por Moisés ao povo de Israel após a libertação do Egito, seu objetivo inicial não era oferecer um tratado científico moderno, mas responder às perguntas mais profundas da existência humana: **Quem é o Deus verdadeiro? De onde veio o universo? Qual é o propósito da vida?**

No Antigo Oriente Próximo, os povos vizinhos (como egípcios e babilônios) contavam mitos em que o mundo nascia de lutas violentas entre vários deuses. Gênesis 1:1-2 rompe radicalmente com essas mitologias: antes que existisse qualquer estrela, mar ou criatura, **um único Deus eterno, pessoal e soberano** já existia e chamou todo o universo à existência por Sua livre vontade.

**Referências correlatas:** Salmos 33:6-9; Salmos 90:2; Isaías 45:18; Hebreus 11:3.

## 2. Exposição exegética do texto frase a frase

### "No princípio" (\`בְּרֵאשִׁית\` — *Bereshit*)

A expressão marca o início absoluto do tempo, do espaço e da matéria. O universo não é eterno nem fruto do acaso; ele teve um começo determinado por Deus. Antes do "princípio", somente o Criador existia em plena glória e comunhão eterna.

### "Criou" (\`בָּרָא\` — *Bara*)

Na Bíblia Hebraica, o verbo \`בָּרָא\` (*bara*) tem **exclusivamente Deus como sujeito**. Ele expressa uma ação criadora soberana e sem precedentes — criar a partir do nada (*creatio ex nihilo*), sem depender de matéria pré-existente (Hb 11:3).

### "Deus" (\`אֱלֹהִים\` — *Elohim*)

O nome \`אֱלֹהִים\` (*Elohim*) possui forma plural de majestade e plenitude de poder, mas vem acompanhado de um verbo no **singular** (*bara*, "Ele criou"). Essa construção combina a unidade absoluta de Deus com a riqueza relacional que o restante da Escritura revelará plenamente na Trindade.

### "Os céus e a terra" (\`אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ\`)

Na linguagem hebraica, citar os dois extremos ("céus e terra") é uma figura chamada *merismo*, que significa **a totalidade do universo criado** — tudo o que existe no plano visível e invisível (Cl 1:16).

### "E a terra era sem forma e vazia" (\`תֹהוּ וָבֹהוּ\` — *Tohu va-bohu*)

O versículo 2 descreve o estado inicial da terra recém-criada: ainda não organizada nem habitada, aguardando a obra ordenadora da Palavra de Deus nos seis dias seguintes.

| Expressão Hebraica | Transliteração | Significado Literal | Condição Inicial da Terra |
| --- | --- | --- | --- |
| \`תֹהוּ\` | *Tohu* | Sem forma, desolada, não estruturada | Ausência de ordem e divisões habitáveis |
| \`בֹהוּ\` | *Bohu* | Vazia, desabitada | Ausência de moradores e vida organizada |
| \`חֹשֶׁךְ\` | *Choshek* | Trevas, escuridão | Ausência da luz que virá no v. 3 |
| \`תְּהוֹם\` | *Tehom* | Abismo, águas profundas | Massa líquida inicial sob o domínio de Deus |

A própria estrutura de Gênesis 1 mostra como Deus resolve perfeitamente o *tohu* (formando os ambientes nos dias 1 a 3) e o *bohu* (enchendo cada ambiente de habitantes nos dias 4 a 6):

| Problema Inicial (v. 2) | Solução nos Dias 1–3 (Formação) | Solução nos Dias 4–6 (Preenchimento) |
| --- | --- | --- |
| Trevas (*Choshek*) | **Dia 1:** Luz separada das trevas | **Dia 4:** Sol, lua e estrelas |
| Abismo de águas (*Tehom*) | **Dia 2:** Firmamento e águas separadas | **Dia 5:** Peixes no mar e aves no céu |
| Terra sem forma e vazia (*Tohu va-bohu*) | **Dia 3:** Terra seca e vegetação | **Dia 6:** Animais terrestres e o ser humano |

### "E o Espírito de Deus se movia sobre a face das águas" (\`רוּחַ אֱלֹהִים מְרַחֶפֶת\` — *Ruach Elohim Merachefet*)

O termo \`רוּחַ\` (*Ruach*) significa Espírito, sopro ou vento divino. O verbo \`מְרַחֶפֶת\` (*merachefet*) descreve o movimento protetor e vivificante de uma ave que paira sobre o ninho cuidando dos filhotes (cf. Dt 32:11). Longe de abandonar o universo recém-criado ao caos, o Espírito Santo já estava presente, envolvendo a criação com vida, cuidado e preparo para a Palavra criadora.

| Pessoa da Trindade | Papel na Criação | Base Bíblica |
| --- | --- | --- |
| **Deus Pai** | Origem soberana e decreto criador | Gênesis 1:1; 1 Coríntios 8:6 |
| **Deus Filho (O Verbo)** | Agente mediador por quem todas as coisas foram feitas | João 1:1-3; Colossenses 1:16 |
| **Deus Espírito Santo** | Presença vivificadora que paira, ordena e renova a criação | Gênesis 1:2; Salmos 104:30 |

**Referências correlatas:** Deuteronômio 32:11; Jó 26:13; Salmos 104:30; João 1:1-3; Colossenses 1:16-17.

## 3. Significado teológico

Gênesis 1:1-2 estabelece os pilares inegociáveis da cosmovisão bíblica e refuta diretamente os principais erros filosóficos sobre a origem do mundo:

| Doutrina Afirmada em Gn 1:1-2 | Erro Filosófico Refutado | Implicação para a Fé Cristã |
| --- | --- | --- |
| **Existência eterna de Deus** | Ateísmo (negação de Deus) | A realidade última não é a matéria impessoal, mas o Deus vivo |
| **Unidade soberana do Criador** | Politeísmo (vários deuses em conflito) | Há um só Senhor digno de adoração exclusiva |
| **Criação distinta do Criador** | Panteísmo (tudo é deus) | A natureza revela a glória de Deus, mas não deve ser adorada |
| **Criação a partir do nada (*ex nihilo*)** | Materialismo (matéria eterna) | O universo depende continuamente da vontade sustentadora de Deus |
| **Presença ativa do Espírito** | Deísmo (Deus distante que abandona o mundo) | O Criador permanece perto, cuidando e conduzindo a história |

## 4. Conexão cristológica e redentiva

O Novo Testamento lê Gênesis 1:1-2 sob a luz plena de Jesus Cristo. O apóstolo João abre seu Evangelho ecoando deliberadamente o primeiro versículo da Bíblia: *"No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus... Todas as coisas foram feitas por ele"* (Jo 1:1-3). Cristo não é uma criatura; Ele é o Criador eterno por meio de quem todas as coisas existem e subsistem (Cl 1:16-17).

Além disso, a cena da terra sem forma, vazia e coberta de trevas sob o sopro do Espírito prepara o padrão da **nova criação** na salvação! Assim como Deus trouxe luz às trevas no princípio, *"o Deus que disse que das trevas resplandecesse a luz é quem resplandeceu em nossos corações, para iluminação do conhecimento da glória de Deus, na face de Jesus Cristo"* (2 Co 4:6). Em Cristo, toda alma desordenada pelo pecado torna-se nova criatura (2 Co 5:17).

**Referências correlatas:** João 1:1-5; 2 Coríntios 4:6; 2 Coríntios 5:17; Apocalipse 21:1-5.

## 5. Aplicação prática e espiritual

- **Identidade e propósito:** Você não é produto do acaso cego; você foi criado por um Deus pessoal e sábio que dá sentido e dignidade à sua existência.
- **Esperança em meio ao caos:** Quando sua vida, família ou emoções parecerem "sem forma e vazias", lembre-se de que o Espírito de Deus ainda paira sobre as águas prontinho para trazer ordem, luz e vida pela Palavra.
- **Adoração e reverência:** Comece cada dia reconhecendo o Senhor no princípio de tudo — nas suas decisões, no seu trabalho e nas suas prioridades.

## 6. Verdade central do texto

> **Deus é o Criador eterno e soberano que trouxe o universo à existência pelo Seu poder e, pela ação viva do Seu Espírito e da Sua Palavra, transforma o vazio e as trevas em ordem, beleza e vida.**

## 7. Esboço homilético

**Tema:** *O Deus do Princípio e o Espírito que Transforma o Caos*
**Texto Base:** Gênesis 1:1-2

| Divisão | Tópico da Mensagem | Base Textual | Ênfase Pastoral |
| --- | --- | --- | --- |
| **I.** | A Soberania Absoluta do Criador | Gn 1:1a (*"No princípio criou Deus"*) | Deus precede toda a história e merece o primeiro lugar em nossa vida |
| **II.** | A Totalidade da Obra Criada | Gn 1:1b (*"os céus e a terra"*) | Todo o universo pertence ao Senhor e manifesta a Sua glória |
| **III.** | A Realidade do Vazio sem a Palavra | Gn 1:2a (*"sem forma e vazia... trevas"*) | Sem a luz de Deus, o coração humano permanece em desordem e vazio |
| **IV.** | A Presença Vivificadora do Espírito | Gn 1:2b (*"o Espírito de Deus se movia"*) | O Espírito Santo nunca abandona a obra de Deus; Ele prepara o milagre |
| **V.** | O Convite à Nova Criação em Cristo | Jo 1:1-3; 2 Co 4:6 | O mesmo Deus que criou o mundo recria hoje o coração que crê em Jesus |

## 8. Conclusão expositiva

Gênesis 1:1-2 é a porta majestosa de toda a Bíblia. Antes de qualquer história humana, Deus Se apresenta como o único Criador eterno, poderoso e próximo. Ao contemplarmos a terra inicialmente sem forma e vazia envolvida pelo Espírito Santo, aprendemos a descansar em uma certeza transformadora: **não existe vazio profundo demais nem treva escura demais que o Espírito de Deus e a Palavra de Cristo não possam transformar em ordem, luz e nova vida.**`,
  life_application:
    'Coloque Deus no princípio das suas decisões hoje e entregue ao Espírito Santo qualquer área da sua vida que pareça vazia ou em desordem, confiando no Criador que transforma trevas em luz (2 Co 4:6).',
};

export function seedGenesis1Gold(): void {
  const DB_PATH = process.env.DATABASE_PATH || path.resolve(process.cwd(), 'illumina.db');
  const db = new Database(DB_PATH);

  const existing = db
    .prepare(
      "SELECT id FROM book_expositions WHERE (book = 'Gênesis' OR book = 'Genesis') AND chapter = 1 AND section_order = 1"
    )
    .get() as { id: number } | undefined;

  if (existing) {
    db.prepare(`
      UPDATE book_expositions
      SET section_title = ?, verse_range = ?, biblical_text = ?, exposition = ?, life_application = ?
      WHERE id = ?
    `).run(
      GENESIS_1_GOLD_SECTION.section_title,
      GENESIS_1_GOLD_SECTION.verse_range,
      GENESIS_1_GOLD_SECTION.biblical_text,
      GENESIS_1_GOLD_SECTION.exposition,
      GENESIS_1_GOLD_SECTION.life_application,
      existing.id
    );
    console.log(
      `🔄 Padrão Ouro atualizado em book_expositions (id=${existing.id}): Gênesis 1:1-2`
    );
  } else {
    const info = db
      .prepare(`
        INSERT INTO book_expositions (
          book, chapter, section_order, section_title, verse_range, biblical_text, exposition, life_application
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        GENESIS_1_GOLD_SECTION.book,
        GENESIS_1_GOLD_SECTION.chapter,
        GENESIS_1_GOLD_SECTION.section_order,
        GENESIS_1_GOLD_SECTION.section_title,
        GENESIS_1_GOLD_SECTION.verse_range,
        GENESIS_1_GOLD_SECTION.biblical_text,
        GENESIS_1_GOLD_SECTION.exposition,
        GENESIS_1_GOLD_SECTION.life_application
      );
    console.log(
      `✨ Padrão Ouro inserido em book_expositions (id=${info.lastInsertRowid}): Gênesis 1:1-2`
    );
  }

  db.close();
}

const isDirectRun =
  process.argv[1] &&
  (process.argv[1].endsWith('seed-exposition-genesis-1-gold.ts') ||
    process.argv[1].endsWith('seed-exposition-genesis-1-gold.js'));

if (isDirectRun) {
  seedGenesis1Gold();
}
