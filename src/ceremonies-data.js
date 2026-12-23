/* Manual de Cerimônia — conteúdo próprio sobre como conduzir as cerimônias
 * da Assembleia de Deus. Fica no app e funciona offline. */

export const CEREMONIES = [
  {
    "id": "culto-acao-de-gracas",
    "title": "Culto de Ação de Graças",
    "icon": "🙏",
    "featured": true,
    "summary": "Celebração de gratidão a Deus por uma bênção, livramento, aniversário, conquista ou resposta de oração.",
    "objective": "Conduzir a igreja a reconhecer publicamente a bondade e a fidelidade de Deus, fortalecendo a fé dos presentes por meio do testemunho, da Palavra e do louvor. O culto deve ser alegre e reverente, sem transformar a bênção recebida em exibição pessoal: o centro é o Senhor que abençoou, e o testemunho serve para edificar quem ainda aguarda a sua resposta.",
    "base": [
      "Salmos 100:4 — Entrar pelas portas com ações de graças e nos átrios com louvor.",
      "1 Tessalonicenses 5:18 — Em tudo dai graças, porque esta é a vontade de Deus.",
      "Salmos 103:2 — Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum dos seus benefícios.",
      "Lucas 17:15-19 — O leproso curado que voltou para agradecer e glorificar a Deus.",
      "Salmos 116:12-14 — Que darei eu ao Senhor por todos os benefícios que me tem feito?"
    ],
    "preparation": [
      "Conversar antes com a pessoa ou família que pediu o culto, ouvindo o motivo da gratidão e combinando o tempo do testemunho.",
      "Definir quem dirigirá, quem pregará e quem fará a oração de gratidão, evitando improvisos longos.",
      "Escolher louvores de gratidão e vitória conhecidos pela congregação, ensaiando com o conjunto ou coral.",
      "Preparar a leitura bíblica de abertura e um texto central curto para a mensagem.",
      "Se houver oferta de gratidão ou voto a cumprir, orientar a pessoa com antecedência e com discrição, sem constrangimento público.",
      "Reservar lugares para familiares e convidados, inclusive pessoas ainda não convertidas, e preparar uma palavra de boas-vindas para elas.",
      "Verificar som, microfones e, se houver fotos ou retrospectiva, testar o equipamento antes do início."
    ],
    "script": [
      {
        "title": "Abertura e boas-vindas",
        "text": "Saudar a igreja, os familiares e os convidados. Declarar com alegria o motivo do culto, sem exageros, e convidar todos a se colocarem de pé para a oração inicial."
      },
      {
        "title": "Oração inicial",
        "text": "Agradecer a Deus pela vida, pela presença da congregação e pela bênção celebrada, pedindo que o culto seja para a glória do Senhor e edificação de todos."
      },
      {
        "title": "Leitura bíblica",
        "text": "Ler Salmos 100 ou Salmos 103:1-5, de preferência com a congregação acompanhando ou respondendo em voz alta."
      },
      {
        "title": "Louvor congregacional",
        "text": "Entoar dois ou três hinos de gratidão com participação de toda a igreja, mantendo um clima de alegria e reverência."
      },
      {
        "title": "Testemunho",
        "text": "Chamar a pessoa ou família à frente para relatar, de forma breve e objetiva, o que Deus fez. O dirigente deve cuidar do tempo e evitar detalhes que exponham terceiros."
      },
      {
        "title": "Oração de gratidão",
        "text": "Com a família à frente, o pastor ou dirigente ora agradecendo pela bênção e consagrando a Deus a nova etapa da vida daquela família."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "Ministrar uma mensagem curta sobre gratidão, fidelidade de Deus ou perseverança na oração, ligando o texto bíblico ao testemunho ouvido."
      },
      {
        "title": "Apelo e oração final",
        "text": "Convidar quem deseja entregar a vida a Cristo ou renovar o compromisso com Deus. Encerrar com oração, bênção final e, se for o caso, os cumprimentos à família."
      }
    ],
    "speeches": [
      {
        "title": "Abertura do dirigente",
        "text": "A paz do Senhor, amados irmãos. Nesta noite nos reunimos com o coração cheio de alegria para render graças a Deus. A Bíblia nos ensina a entrar pelas portas do Senhor com ações de graças, e é isso que faremos: reconhecer que até aqui nos ajudou o Senhor. Sejam bem-vindos os familiares e convidados; sintam-se em casa, porque esta é a casa de Deus."
      },
      {
        "title": "Chamada para o testemunho",
        "text": "Neste momento, convidamos a família para vir à frente e compartilhar conosco aquilo que o Senhor fez. Que este testemunho fortaleça a fé de quem está esperando uma resposta de Deus, porque o Deus que operou nesta casa continua operando hoje."
      },
      {
        "title": "Oração modelo de gratidão",
        "text": "Senhor nosso Deus, nós te agradecemos porque tu és fiel e a tua misericórdia dura para sempre. Obrigado pela bênção concedida, pelo cuidado nos dias difíceis e pela vitória que hoje celebramos. Consagramos a ti esta família e tudo o que ela tem, pedindo que permaneçam firmes na tua presença. Em nome de Jesus, amém."
      }
    ],
    "hymns": [
      "Harpa Cristã nº 1 — Chuvas de Graça",
      "Harpa Cristã nº 526 — Grandioso És Tu",
      "\"Conta as Bênçãos\"",
      "\"Graças Dou\"",
      "\"A Deus Demos Glória\""
    ],
    "care": [
      "Não transformar o testemunho em autopromoção nem em comparação com quem ainda não recebeu a bênção.",
      "Evitar promessas de que Deus fará exatamente o mesmo, no mesmo tempo, para todos; ensinar confiança, não barganha.",
      "Tratar oferta ou voto com total discrição, sem anunciar valores nem pressionar a congregação.",
      "Acolher bem os convidados não convertidos, com linguagem simples e sem constrangê-los no apelo.",
      "Combinar previamente a duração do testemunho para não alongar o culto além do previsto."
    ]
  },
  {
    "id": "velorio-culto-funebre",
    "title": "Velório (Culto Fúnebre)",
    "icon": "🕊️",
    "featured": true,
    "summary": "Culto de consolo e esperança da ressurreição junto à família enlutada, no velório e no sepultamento.",
    "objective": "Amparar a família enlutada com presença, oração e a Palavra de Deus, anunciando a esperança cristã da ressurreição e da vida eterna em Cristo. Não é momento de explicações longas sobre a morte, mas de consolo, respeito à dor e testemunho sereno da fé, especialmente diante de parentes e amigos que ainda não conhecem o Evangelho.",
    "base": [
      "1 Tessalonicenses 4:13-18 — Não vos entristeçais como os que não têm esperança; os mortos em Cristo ressuscitarão primeiro.",
      "João 11:25-26 — Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.",
      "Salmos 23:4 — Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo.",
      "Apocalipse 21:4 — Deus enxugará dos olhos toda lágrima, e não haverá mais morte, nem pranto, nem dor.",
      "Eclesiastes 7:2 — Melhor é ir à casa onde há luto do que à casa onde há banquete."
    ],
    "preparation": [
      "Procurar a família com antecedência, expressar condolências e perguntar como ela deseja o culto: local, horário, duração e quem participará.",
      "Confirmar informações básicas sobre o falecido: nome completo, idade, trajetória na fé e familiares mais próximos, para não errar nomes durante o culto.",
      "Combinar com a funerária ou cemitério o tempo disponível para o culto e o momento da saída para o sepultamento.",
      "Escolher leituras e hinos de consolo e esperança, conhecidos pela família e pela igreja.",
      "Designar irmãos para receber os presentes, ajudar com cadeiras, água e apoio prático à família.",
      "Preparar uma mensagem breve, de dez a quinze minutos, centrada em Cristo e na ressurreição, sem especulações sobre a causa da morte.",
      "Verificar se haverá momento de despedida junto ao caixão e quem conduzirá esse momento com ordem e calma."
    ],
    "script": [
      {
        "title": "Chegada e acolhimento",
        "text": "Chegar com antecedência, cumprimentar a família com abraço e palavras breves de consolo, e orar com os familiares mais próximos em particular, se eles desejarem."
      },
      {
        "title": "Abertura do culto",
        "text": "Saudar os presentes com respeito, agradecer a presença de todos e declarar que o culto será de consolo na Palavra de Deus e de homenagem à memória do ente querido."
      },
      {
        "title": "Oração inicial",
        "text": "Orar pedindo o consolo do Espírito Santo sobre a família e a atenção de todos à Palavra que será lida."
      },
      {
        "title": "Leitura bíblica",
        "text": "Ler Salmos 23 ou 1 Tessalonicenses 4:13-18 com voz pausada e clara, permitindo que o texto fale ao coração dos enlutados."
      },
      {
        "title": "Louvor de consolo",
        "text": "Entoar um ou dois hinos suaves de esperança, sem exagero de volume, respeitando o ambiente de luto."
      },
      {
        "title": "Breve palavra sobre o falecido",
        "text": "Se a família autorizar, um familiar ou irmão pode falar por poucos minutos sobre a vida e o testemunho do falecido, com gratidão e sem prolongar o sofrimento."
      },
      {
        "title": "Mensagem de esperança",
        "text": "Ministrar palavra curta sobre a ressurreição em Cristo, o consolo de Deus e a certeza de que a morte não é o fim para quem está no Senhor."
      },
      {
        "title": "Oração pela família e despedida",
        "text": "Orar especificamente pela família, pedindo força para os dias seguintes. Conduzir a despedida junto ao caixão com ordem, se for o desejo da família."
      },
      {
        "title": "Sepultamento",
        "text": "No cemitério, fazer leitura breve, oração final e entregar o corpo à terra na esperança da ressurreição, permanecendo ao lado da família até o encerramento."
      }
    ],
    "speeches": [
      {
        "title": "Abertura do dirigente",
        "text": "A paz do Senhor a todos. Estamos reunidos em um momento de dor, mas também de esperança. Viemos abraçar esta família, chorar com os que choram e ouvir a Palavra de Deus, que nos consola. Agradecemos a presença de cada parente e amigo que veio prestar sua homenagem e apoiar esta família."
      },
      {
        "title": "Palavra de consolo",
        "text": "A Bíblia diz que não devemos nos entristecer como aqueles que não têm esperança. A saudade é real e as lágrimas são legítimas, mas para quem está em Cristo a morte não tem a última palavra. Jesus declarou: Eu sou a ressurreição e a vida. É nessa promessa que descansamos hoje, e é esse Deus que enxugará as lágrimas desta família."
      },
      {
        "title": "Oração pela família",
        "text": "Senhor, tu conheces a dor desta família e vês cada lágrima. Consola os corações, fortalece os que ficaram e guarda esta casa nos dias que virão. Dá-nos a certeza da tua presença e a esperança do reencontro na eternidade. Em nome de Jesus, amém."
      },
      {
        "title": "No sepultamento",
        "text": "Entregamos agora o corpo do nosso irmão à terra, de onde o pó volta ao pó, mas guardamos a firme esperança de que, ao soar da trombeta, os mortos em Cristo ressuscitarão. Que o Senhor console a família e nos guarde a todos na sua paz."
      }
    ],
    "hymns": [
      "Harpa Cristã nº 300 — Nossa Esperança",
      "\"Mais Perto Quero Estar\"",
      "\"Face a Face\"",
      "\"Um Dia de Cada Vez\"",
      "\"Porque Ele Vive\""
    ],
    "care": [
      "Respeitar a dor da família: falar pouco, ouvir muito e não fazer perguntas invasivas sobre a morte.",
      "Não afirmar com certeza detalhes que a Bíblia não revela, nem julgar publicamente a condição espiritual do falecido.",
      "Evitar pregação longa, gritos ou apelo insistente; o testemunho sereno fala mais alto no luto.",
      "Cuidar dos nomes e parentescos para não constranger a família com erros durante o culto.",
      "Continuar acompanhando a família nos dias e semanas seguintes, com visitas, oração e ajuda prática.",
      "Respeitar os horários e regras da funerária e do cemitério, mantendo ordem na despedida e no cortejo."
    ]
  },
  {
    "id": "batismo-nas-aguas",
    "title": "Batismo nas Águas",
    "icon": "💧",
    "featured": true,
    "summary": "Batismo por imersão de novos convertidos que professaram fé em Cristo e foram instruídos na Palavra.",
    "objective": "Cumprir a ordenança do Senhor Jesus, testemunhando publicamente a fé do novo convertido, sua morte para o pecado e sua nova vida em Cristo. Na prática assembleiana, o batismo é por imersão, após arrependimento, profissão de fé e instrução bíblica, e marca também a recepção do batizando como membro em comunhão com a igreja local.",
    "base": [
      "Mateus 28:19 — Batizando-os em nome do Pai, e do Filho, e do Espírito Santo.",
      "Marcos 16:16 — Quem crer e for batizado será salvo.",
      "Atos 2:38 — Arrependei-vos, e cada um de vós seja batizado em nome de Jesus Cristo, para perdão dos pecados.",
      "Romanos 6:3-4 — Fomos sepultados com ele pelo batismo na morte, para andarmos em novidade de vida.",
      "Atos 8:36-38 — O eunuco professa a fé em Jesus Cristo e é batizado por Filipe."
    ],
    "preparation": [
      "Realizar a classe de candidatos ao batismo, ensinando arrependimento, fé, nova vida e compromisso com a igreja.",
      "Entrevistar cada candidato, confirmando profissão de fé, abandono de práticas incompatíveis com o Evangelho e, quando aplicável, regularização da vida conjugal.",
      "Preparar a lista oficial dos batizandos com nomes completos e conferir a documentação exigida pela igreja.",
      "Providenciar tanque, piscina, rio ou mar com segurança, água limpa e acesso fácil para entrar e sair.",
      "Orientar os candidatos sobre roupa apropriada para o batismo, toalha, troca de roupa e chegada com antecedência.",
      "Designar obreiros e obreiras para auxiliar os batizandos antes, durante e depois da imersão, com pudor e ordem.",
      "Preparar certificados ou fichas de membro e combinar como será a recepção dos novos membros no culto.",
      "Verificar som, microfone à prova de respingos ou posicionamento seguro, e registrar fotos apenas com autorização."
    ],
    "script": [
      {
        "title": "Abertura do culto",
        "text": "Saudar a igreja e os convidados, explicando brevemente o significado do batismo e a alegria daquele momento para a congregação."
      },
      {
        "title": "Louvor e leitura bíblica",
        "text": "Entoar hinos de entrega e nova vida e ler Mateus 28:18-20 ou Romanos 6:3-4."
      },
      {
        "title": "Apresentação dos candidatos",
        "text": "Chamar os batizandos pelo nome, apresentando-os à igreja como pessoas que professaram fé em Cristo e foram instruídas na Palavra."
      },
      {
        "title": "Profissão de fé",
        "text": "Fazer as perguntas ao grupo ou a cada candidato: se crê em Jesus Cristo como Salvador, se arrependeu dos pecados e se deseja segui-lo e ser fiel à sua igreja. Aguardar a resposta afirmativa em voz alta."
      },
      {
        "title": "Oração pelos batizandos",
        "text": "Orar com imposição de mãos ou com a igreja estendendo as mãos, consagrando a vida dos candidatos ao Senhor."
      },
      {
        "title": "Imersão",
        "text": "Um a um, o pastor conduz o batizando à água, repete a profissão de fé e o batiza por imersão em nome do Pai, e do Filho, e do Espírito Santo, com ajuda de obreiros para segurança."
      },
      {
        "title": "Louvor durante o batismo",
        "text": "Manter cânticos suaves ou hinos da Harpa durante as imersões, celebrando cada batismo com alegria e reverência."
      },
      {
        "title": "Recepção dos novos membros",
        "text": "Após a troca de roupa, apresentar os batizados à igreja, entregar certificados, se houver, e convidar a congregação a recebê-los com abraços e oração."
      },
      {
        "title": "Mensagem e encerramento",
        "text": "Ministrar palavra curta sobre perseverança na fé e encerrar com oração e bênção, incentivando os novos membros à comunhão, à oração e ao estudo da Palavra."
      }
    ],
    "speeches": [
      {
        "title": "Explicação do dirigente",
        "text": "Amados, o batismo nas águas não é um simples ritual. É a declaração pública de que esta pessoa creu em Jesus, arrependeu-se dos seus pecados e decidiu andar em novidade de vida. Ao descer às águas, ela testemunha que o velho homem ficou para trás; ao subir, declara que pertence a Cristo."
      },
      {
        "title": "Perguntas ao batizando",
        "text": "Irmão, você crê de todo o coração que Jesus Cristo é o Filho de Deus e o seu único e suficiente Salvador? Você se arrependeu dos seus pecados e renuncia ao mundo para seguir a Cristo? Você promete ser fiel a Deus, à sua Palavra e à igreja do Senhor? Diante da sua profissão de fé, eu o batizo em nome do Pai, e do Filho, e do Espírito Santo."
      },
      {
        "title": "Recepção dos novos membros",
        "text": "Igreja do Senhor, recebamos com alegria os nossos novos irmãos. A partir de hoje, eles fazem parte desta família da fé. Vamos abraçá-los, orar por eles e caminhar juntos, ajudando-os a crescer na graça e no conhecimento do nosso Senhor Jesus Cristo."
      }
    ],
    "hymns": [
      "\"Alvo Mais Que a Neve\"",
      "\"A Jesus Seguir Eu Quero\"",
      "\"Vencendo Vem Jesus\"",
      "\"Firme nas Promessas\"",
      "\"Ó Cristo, Meu Mestre\""
    ],
    "care": [
      "Não batizar sem profissão de fé consciente e instrução prévia; batismo não é rito para crianças sem entendimento nem garantia automática de salvação.",
      "Zelar pelo pudor e pela segurança dos batizandos, com roupas adequadas, ajuda de obreiros do mesmo sexo e atenção a idosos e pessoas com mobilidade reduzida.",
      "Conferir nomes completos e dados dos candidatos para evitar erros no registro da igreja e no certificado.",
      "Evitar brincadeiras na água e manter reverência durante todo o ato.",
      "Acompanhar os novos membros após o batismo com discipulado, visita e integração nos departamentos da igreja.",
      "Em locais públicos como rio ou mar, verificar profundidade, correnteza e autorização de uso do espaço."
    ]
  },
  {
    "id": "apresentacao-de-crianca",
    "title": "Apresentação de Criança",
    "icon": "👶",
    "featured": true,
    "summary": "Consagração e apresentação da criança ao Senhor, com oração pelos pais e compromisso de criá-la nos caminhos de Deus.",
    "objective": "Apresentar a criança diante de Deus e da igreja, agradecendo pela sua vida e consagrando-a ao Senhor, à semelhança de Jesus apresentado no templo. Na prática assembleiana, a apresentação não é batismo infantil e não substitui a futura decisão pessoal da criança por Cristo; é um ato de gratidão, consagração e compromisso dos pais de educá-la na fé.",
    "base": [
      "Lucas 2:22-24 — José e Maria apresentam Jesus no templo, segundo a lei do Senhor.",
      "1 Samuel 1:27-28 — Ana entrega Samuel ao Senhor por todos os dias da sua vida.",
      "Provérbios 22:6 — Ensina a criança no caminho em que deve andar, e até quando envelhecer não se desviará dele.",
      "Marcos 10:13-16 — Jesus recebe as crianças, impõe-lhes as mãos e as abençoa.",
      "Salmos 127:3 — Os filhos são herança do Senhor, e o fruto do ventre, o seu galardão."
    ],
    "preparation": [
      "Conversar com os pais, explicando o significado da apresentação e que ela não é batismo infantil.",
      "Registrar nome completo da criança, data de nascimento, nomes dos pais e, se houver, dos padrinhos ou testemunhas escolhidos pela família.",
      "Combinar o momento do culto, a roupa da criança e quem a segurará durante a oração.",
      "Orientar os pais sobre o compromisso que assumirão diante da igreja de criar a criança nos caminhos do Senhor.",
      "Preparar certificado de apresentação, se a igreja costuma entregar, conferindo a grafia dos nomes.",
      "Escolher leitura bíblica e um hino apropriado, e reservar lugares para os familiares convidados.",
      "Verificar se a criança está bem de saúde e evitar exposição longa a som alto ou ambiente muito quente."
    ],
    "script": [
      {
        "title": "Chamada da família",
        "text": "Convidar os pais com a criança, e os familiares se desejarem, a se colocarem à frente da igreja."
      },
      {
        "title": "Explicação breve",
        "text": "Explicar à congregação e aos convidados o sentido da apresentação: gratidão, consagração e compromisso dos pais, deixando claro que não se trata de batismo infantil."
      },
      {
        "title": "Leitura bíblica",
        "text": "Ler Marcos 10:13-16 ou Lucas 2:22-24, destacando o cuidado de Jesus com as crianças."
      },
      {
        "title": "Perguntas aos pais",
        "text": "Perguntar se os pais agradecem a Deus pela criança, se a consagram ao Senhor e se prometem criá-la no ensino da Palavra, na oração e na comunhão da igreja. Aguardar a resposta afirmativa."
      },
      {
        "title": "Oração de consagração",
        "text": "Com a criança nos braços dos pais ou do pastor, orar impondo as mãos com delicadeza, pedindo proteção, saúde, crescimento e que, no tempo certo, ela entregue a vida a Cristo por decisão própria."
      },
      {
        "title": "Bênção e entrega do certificado",
        "text": "Declarar a bênção sobre a criança e a família e entregar o certificado de apresentação, se houver."
      },
      {
        "title": "Participação da igreja",
        "text": "Convidar a congregação a estender as mãos em oração e a assumir também o compromisso de acolher e ensinar aquela criança na fé."
      },
      {
        "title": "Encerramento do momento",
        "text": "Agradecer a presença dos familiares, permitir fotos rápidas se for o costume local e retomar a ordem do culto com louvor."
      }
    ],
    "speeches": [
      {
        "title": "Explicação do dirigente",
        "text": "Amados, neste momento apresentamos esta criança ao Senhor. Não estamos realizando batismo infantil, porque o batismo é para quem crê e professa a fé. Estamos agradecendo a Deus por esta vida, consagrando-a a ele e assumindo, como pais e como igreja, o compromisso de ensiná-la nos caminhos do Senhor."
      },
      {
        "title": "Perguntas aos pais",
        "text": "Pais, vocês reconhecem que esta criança é uma herança do Senhor e agradecem a Deus pela vida dela? Vocês a consagram ao Senhor e prometem criá-la na disciplina e admoestação do Senhor, ensinando a Palavra, levando-a à casa de Deus e dando bom testemunho dentro de casa?"
      },
      {
        "title": "Oração de apresentação",
        "text": "Senhor nosso Deus, nós te apresentamos esta criança e te agradecemos pela sua vida. Guarda-a de todo mal, dá-lhe saúde e crescimento, e abençoa estes pais com sabedoria para criá-la nos teus caminhos. Que, ao crescer, ela conheça a Jesus como Salvador e o sirva por toda a vida. Em nome de Jesus, amém."
      }
    ],
    "hymns": [
      "\"Vinde, Meninos\"",
      "\"Jesus, Pastor Amado\"",
      "\"Conta as Bênçãos\"",
      "\"Grande é o Senhor\""
    ],
    "care": [
      "Deixar claro, com carinho e firmeza, que apresentação não é batismo infantil nem garante salvação sem decisão pessoal futura.",
      "Não expor a criança a som muito alto, luz forte ou tempo longo à frente; respeitar sono, fome e choro do bebê.",
      "Conferir a grafia dos nomes para o certificado e para o registro da igreja.",
      "Evitar constranger pais que ainda não são membros ou convertidos; acolhê-los e apresentar o Evangelho com amor.",
      "Não fazer promessas sobre o futuro da criança como se fossem profecia garantida; orar e abençoar com base na Palavra.",
      "Orientar a família a participar da escola bíblica e dos cultos, integrando a criança à vida da igreja."
    ]
  },
  {
    "id": "consagracao-de-obreiro",
    "title": "Consagração de Obreiro",
    "icon": "✋",
    "featured": true,
    "summary": "Separação e consagração de diácono, presbítero, evangelista ou pastor para o serviço na obra de Deus.",
    "objective": "Separar publicamente, com oração e imposição de mãos, o obreiro reconhecido pela igreja para um ofício ministerial, após período de prova, bom testemunho e avaliação pastoral. A cerimônia deve ressaltar que o ministério é serviço e responsabilidade diante de Deus, não posição de honra pessoal, e que o obreiro deve guardar a doutrina, a família e o bom testemunho.",
    "base": [
      "1 Timóteo 3:1-13 — Qualificações do bispo ou pastor e dos diáconos: irrepreensível, marido de uma só mulher, sóbrio e apto para ensinar.",
      "Tito 1:5-9 — Presbíteros devem ser irrepreensíveis, firmes na palavra fiel e capazes de exortar e convencer.",
      "Atos 6:3-6 — Homens de boa reputação, cheios do Espírito Santo e de sabedoria, separados com oração e imposição de mãos.",
      "Atos 13:2-3 — A igreja jejua, ora e impõe as mãos sobre Barnabé e Saulo, enviando-os para a obra.",
      "2 Timóteo 4:5 — Sê sóbrio em tudo, suporta as aflições, faze a obra de um evangelista, cumpre o teu ministério."
    ],
    "preparation": [
      "Confirmar que o candidato passou por período de prova, tem bom testemunho, vida familiar ordenada e recomendação do pastor e do ministério local.",
      "Verificar os requisitos do ofício pretendido: diácono para o serviço e auxílio; presbítero para o governo e ensino local; evangelista para a pregação e missões; pastor para o pastoreio e cuidado do rebanho.",
      "Conferir documentos, ficha ministerial, foto e dados para credencial ou certificado, conforme a convenção ou campo a que a igreja pertence.",
      "Combinar quem dirigirá a cerimônia, quem pregará, quem fará a leitura das qualificações e quais pastores participarão da imposição de mãos.",
      "Orientar o obreiro e sua esposa ou família sobre vestimenta, lugar onde ficarão e o compromisso que assumirão diante da igreja.",
      "Preparar óleo da unção, se for o costume local, Bíblia de presente ou certificado, e verificar a ordem da cerimônia com antecedência.",
      "Anunciar a consagração à igreja com antecedência, para que a congregação participe em oração e reconheça o novo obreiro."
    ],
    "script": [
      {
        "title": "Abertura e louvor",
        "text": "Saudar a igreja e os obreiros visitantes, declarando que o culto é de separação para a obra do Senhor, com louvor e oração inicial."
      },
      {
        "title": "Leitura das qualificações",
        "text": "Ler 1 Timóteo 3 ou Tito 1:5-9, conforme o ofício, destacando o caráter exigido de quem serve no ministério."
      },
      {
        "title": "Apresentação do candidato",
        "text": "Chamar o obreiro com sua família à frente, apresentar brevemente sua trajetória, tempo de prova e o ofício para o qual está sendo separado."
      },
      {
        "title": "Perguntas e compromisso",
        "text": "Perguntar se ele crê na Palavra de Deus, se aceita o chamado, se promete guardar a doutrina, cuidar da família, ser fiel à igreja e servir com humildade. Aguardar a resposta afirmativa."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "Ministrar palavra sobre chamado, serviço e responsabilidade ministerial, exortando o obreiro e também a igreja a honrar e apoiar quem serve."
      },
      {
        "title": "Oração de consagração com imposição de mãos",
        "text": "O obreiro se ajoelha, se possível, e os pastores e presbíteros impõem as mãos sobre ele, orando por unção, sabedoria, proteção da família e fidelidade até o fim."
      },
      {
        "title": "Declaração de separação",
        "text": "O pastor dirigente declara o obreiro separado para o ofício correspondente, em nome do Senhor Jesus, e o apresenta à igreja nessa nova função."
      },
      {
        "title": "Entrega de certificado ou credencial",
        "text": "Entregar certificado, credencial ou Bíblia, conforme o costume, e permitir uma breve palavra de gratidão do novo obreiro."
      },
      {
        "title": "Cumprimentos e encerramento",
        "text": "Convidar a igreja a cumprimentar o obreiro e sua família, encerrar com oração e bênção final."
      }
    ],
    "speeches": [
      {
        "title": "Apresentação do candidato",
        "text": "Igreja do Senhor, apresentamos diante de Deus e desta congregação o nosso irmão, que tem servido com fidelidade e bom testemunho. Após tempo de prova e avaliação, o ministério o reconhece para ser separado ao ofício para o qual foi chamado. Não é uma promoção humana, é uma responsabilidade santa diante de Deus."
      },
      {
        "title": "Perguntas ao obreiro",
        "text": "Meu irmão, você crê que Deus o chamou para esta obra? Você promete guardar a sã doutrina, cuidar bem da sua casa, ser exemplo dos fiéis na palavra, no procedimento, no amor, na fé e na pureza? Você aceita servir à igreja do Senhor com humildade, submissão e fidelidade até o fim?"
      },
      {
        "title": "Oração de consagração",
        "text": "Senhor nosso Deus, nós te apresentamos o teu servo. Derrama sobre ele a unção do Espírito Santo, dá-lhe sabedoria, discernimento e amor pelas almas. Guarda a sua família, fortalece as suas mãos para a obra e faze dele um obreiro aprovado, que não tem de que se envergonhar. Em nome de Jesus, amém."
      },
      {
        "title": "Declaração final",
        "text": "Diante de Deus e desta igreja, declaro o nosso irmão separado e consagrado para o ofício ministerial, para servir na casa do Senhor com fidelidade. Igreja, recebam-no, orem por ele e cooperem com o seu ministério."
      }
    ],
    "hymns": [
      "\"Avante, ó Crentes\"",
      "\"Os Guerreiros Se Preparam\"",
      "\"Firme nas Promessas\"",
      "Harpa Cristã nº 525 — Vencendo Vem Jesus"
    ],
    "care": [
      "Não consagrar por amizade, pressão ou pressa; respeitar tempo de prova, bom testemunho e vida familiar ordenada.",
      "Não tratar o ofício como título de vaidade; ensinar que diácono, presbítero, evangelista e pastor são servos do rebanho.",
      "Cuidar para que a esposa e a família sejam honradas e incluídas, pois o ministério afeta toda a casa.",
      "Seguir as normas da convenção ou campo ministerial para credencial, registro e reconhecimento do obreiro.",
      "Evitar comparações entre ofícios e não diminuir o serviço do diácono diante dos demais ministérios.",
      "Continuar acompanhando o novo obreiro com mentoria, ensino e correção amorosa quando necessário."
    ]
  },
  {
    "id": "santa-ceia",
    "title": "Santa Ceia",
    "icon": "🍞",
    "featured": true,
    "summary": "Celebração da Ceia do Senhor em memória do sacrifício de Cristo, com exame pessoal e comunhão dos membros.",
    "objective": "Celebrar a ordenança instituída por Jesus na última ceia, anunciando a sua morte até que ele venha, fortalecendo a comunhão da igreja e renovando o compromisso dos crentes com Cristo. Na prática assembleiana, participam os membros em comunhão com Deus e com a igreja, após exame pessoal, arrependimento e reconciliação, com reverência e gratidão.",
    "base": [
      "1 Coríntios 11:23-26 — Fazei isto em memória de mim; todas as vezes que comerdes este pão e beberdes este cálice, anunciais a morte do Senhor, até que venha.",
      "1 Coríntios 11:28 — Examine-se, pois, o homem a si mesmo, e assim coma deste pão e beba deste cálice.",
      "Lucas 22:19-20 — Isto é o meu corpo, que por vós é dado; este cálice é o novo testamento no meu sangue.",
      "Mateus 26:26-28 — Jesus toma o pão, abençoa, parte e dá aos discípulos, e apresenta o cálice como sangue do novo testamento.",
      "Atos 2:42 — Perseveravam na doutrina dos apóstolos, e na comunhão, e no partir do pão, e nas orações."
    ],
    "preparation": [
      "Anunciar a Santa Ceia com antecedência, exortando os membros ao exame pessoal, à reconciliação e à pontualidade.",
      "Preparar o pão e o suco de uva em quantidade suficiente, com higiene, bandejas limpas e cálices organizados.",
      "Designar diáconos e obreiros para distribuir os elementos com ordem, reverência e roupa apropriada.",
      "Preparar a mesa da Ceia com toalha limpa e os elementos cobertos até o momento da celebração, conforme o costume local.",
      "Definir quem dirigirá, quem lerá o texto da instituição, quem orará pelo pão e pelo cálice e quem pregará.",
      "Orientar a equipe sobre como atender membros idosos, enfermos ou com dificuldade de locomoção, levando os elementos até eles.",
      "Se houver recepção de novos membros ou reconciliações, organizar esse momento antes da distribuição.",
      "Preparar louvores sobre a cruz, o sangue de Jesus e a comunhão, em tom reverente."
    ],
    "script": [
      {
        "title": "Abertura e louvor",
        "text": "Saudar a igreja, declarar que é noite de comunhão e conduzir louvores que exaltem o sacrifício de Cristo na cruz."
      },
      {
        "title": "Leitura da instituição",
        "text": "Ler 1 Coríntios 11:23-26 ou Lucas 22:19-20, com a congregação de pé e em reverência."
      },
      {
        "title": "Exortação ao exame pessoal",
        "text": "Exortar cada membro a examinar a si mesmo, confessar pecados a Deus e buscar reconciliação com o irmão, conforme 1 Coríntios 11:28, sem expor ninguém publicamente."
      },
      {
        "title": "Oração de confissão e gratidão",
        "text": "Conduzir um momento de oração silenciosa ou coletiva de arrependimento, gratidão pelo sangue de Jesus e renovação de compromisso."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "Ministrar mensagem breve sobre a cruz, a comunhão e a esperança da volta de Cristo, preparando o coração da igreja para a mesa."
      },
      {
        "title": "Oração pelo pão",
        "text": "Descobrir os elementos, tomar o pão, agradecer a Deus pelo corpo de Cristo entregue por nós e partir o pão diante da igreja."
      },
      {
        "title": "Distribuição do pão",
        "text": "Os diáconos distribuem o pão aos membros em comunhão, enquanto a igreja entoa um hino suave ou permanece em oração. Aguardar todos serem servidos para comerem juntos, conforme o costume local."
      },
      {
        "title": "Oração e distribuição do cálice",
        "text": "Tomar o cálice, agradecer pelo sangue da nova aliança e distribuir aos membros, bebendo juntos em memória do Senhor e anunciando a sua morte até que ele venha."
      },
      {
        "title": "Louvor final e encerramento",
        "text": "Entoar um hino de gratidão e vitória, orar pela igreja e encerrar com a bênção final, incentivando todos a viverem em santidade e comunhão."
      }
    ],
    "speeches": [
      {
        "title": "Exortação antes da Ceia",
        "text": "Amados irmãos, a mesa do Senhor não é uma mesa comum. A Bíblia nos manda examinar a nós mesmos antes de comer do pão e beber do cálice. Se há algo entre você e Deus, confesse agora. Se há algo entre você e o seu irmão, busque a reconciliação. Participam desta Ceia os membros em comunhão com Deus e com a igreja, com o coração limpo e grato."
      },
      {
        "title": "Palavras sobre o pão",
        "text": "Na noite em que foi traído, o Senhor Jesus tomou o pão, deu graças, partiu e disse: Isto é o meu corpo, que é partido por vós; fazei isto em memória de mim. Recebamos o pão com gratidão, lembrando que ele foi ferido pelas nossas transgressões."
      },
      {
        "title": "Palavras sobre o cálice",
        "text": "Da mesma sorte, depois de cear, tomou o cálice, dizendo: Este cálice é o novo testamento no meu sangue; fazei isto todas as vezes que beberdes, em memória de mim. Ao bebermos, anunciamos a morte do Senhor, até que ele venha. Maranata, ora vem, Senhor Jesus."
      },
      {
        "title": "Oração de gratidão",
        "text": "Senhor Jesus, obrigado pelo teu corpo entregue e pelo teu sangue derramado na cruz do Calvário. Renova a nossa comunhão contigo e com os nossos irmãos, guarda-nos em santidade e mantém viva em nós a esperança da tua volta. Em teu nome oramos, amém."
      }
    ],
    "hymns": [
      "\"A Mensagem da Cruz\"",
      "\"Ao Pé da Cruz\"",
      "\"Rude Cruz\"",
      "Harpa Cristã nº 300 — Nossa Esperança"
    ],
    "care": [
      "Ensinar o exame pessoal de 1 Coríntios 11:28 sem transformar a Ceia em tribunal público nem expor pecados de membros.",
      "Orientar com amor quem não deve participar naquele momento, como membros em disciplina ou pessoas ainda não batizadas, sem constrangimento.",
      "Zelar pela higiene no preparo e na distribuição do pão e do cálice, com mãos limpas e utensílios adequados.",
      "Manter reverência e ordem na distribuição, atendendo idosos e enfermos com cuidado e sem pressa.",
      "Não tratar os elementos com superstição; a Ceia é memorial e comunhão, e o centro é Cristo, não o pão ou o suco em si.",
      "Aproveitar a ocasião para reconciliações, recepção de membros e renovação espiritual da congregação."
    ]
  },
  {
    "id": "casamento",
    "title": "Casamento",
    "icon": "💍",
    "featured": false,
    "summary": "Celebração da união conjugal diante de Deus, da igreja e das testemunhas, com votos, bênção e exortação bíblica ao novo lar.",
    "objective": "Conduzir a cerimônia de casamento de forma solene, bíblica e pastoral, levando os noivos a assumirem publicamente o compromisso da aliança conjugal, instruindo-os sobre os deveres mútuos do marido e da esposa e abençoando a nova família que se forma, para que o lar nasça firmado na Palavra de Deus e no temor do Senhor.",
    "base": [
      "Gênesis 2.24 — o homem deixará pai e mãe e se unirá à sua mulher, e serão uma só carne",
      "Mateus 19.4-6 — o que Deus uniu, não o separe o homem; fundamento da permanência do vínculo",
      "Efésios 5.25-33 — o amor sacrificial do marido e o respeito da esposa, à semelhança de Cristo e da igreja",
      "1 Coríntios 13.4-7 — as características do amor que sustenta a vida a dois",
      "Eclesiastes 4.9-12 — melhor serem dois do que um; o cordão de três dobras não se quebra facilmente"
    ],
    "preparation": [
      "Realizar aconselhamento pré-nupcial com os noivos em pelo menos dois encontros, tratando de fé, finanças, família de origem, filhos e resolução de conflitos.",
      "Conferir a situação civil do casal: no Brasil, o casamento civil é requisito legal e a cerimônia religiosa não o substitui, salvo quando celebrada com efeito civil e devidamente registrada em cartório; peça a certidão de casamento civil ou o documento de habilitação, conforme o caso.",
      "Confirmar data, horário, local, padrinhos, damas e pajens, e quem conduzirá cada parte: dirigente, pregador da mensagem, quem fará as perguntas e votos e quem orará a bênção final.",
      "Ensaiar a entrada e a saída do cortejo, a posição dos noivos diante do púlpito e o momento da troca das alianças, para evitar improvisos durante o culto.",
      "Preparar as alianças, a Bíblia para a bênção, o termo ou livro de registro da igreja, se houver, e verificar som, iluminação e assentos reservados para pais e padrinhos.",
      "Combinar previamente músicas, leituras e participações, orientando que tudo seja decente e com ordem, sem exageros que tirem o foco da aliança.",
      "Orientar os noivos quanto à pontualidade, ao vestuário modesto e à reverência, e designar uma pessoa de apoio para imprevistos no dia."
    ],
    "script": [
      {
        "title": "Abertura e boas-vindas",
        "text": "O dirigente abre a cerimônia saudando a igreja, as famílias e os convidados, declarando que estamos reunidos na presença de Deus para celebrar a união do casal. Faz-se uma breve oração de gratidão e lê-se um texto de abertura, como o Salmo 128 ou Eclesiastes 4.9-12."
      },
      {
        "title": "Entrada do cortejo",
        "text": "Ao som de música apropriada, entram padrinhos, damas e pajens, o noivo e, por último, a noiva, geralmente acompanhada pelo pai ou por quem a represente. A congregação permanece de pé durante a entrada da noiva, se assim for o costume local."
      },
      {
        "title": "Louvor e leitura bíblica",
        "text": "Canta-se um hino congregacional de gratidão e faz-se a leitura de um texto sobre o matrimônio, como Gênesis 2.24 ou 1 Coríntios 13.4-7, preparando os corações para a mensagem."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pregador traz uma palavra breve e edificante sobre o propósito de Deus para o casamento, os deveres mútuos dos cônjuges e a presença de Cristo no lar. A mensagem deve ser pastoral e prática, sem transformar a cerimônia em culto longo nem constranger os convidados."
      },
      {
        "title": "Entrega da noiva e posicionamento",
        "text": "Pergunta-se quem entrega a noiva em casamento; o pai ou responsável responde e a entrega ao noivo. O casal posiciona-se diante do dirigente, de mãos dadas, voltado para a congregação ou de perfil, conforme o costume da igreja."
      },
      {
        "title": "Perguntas e votos",
        "text": "O dirigente faz as perguntas solenes a cada um dos noivos, que respondem em voz audível diante das testemunhas. Em seguida, os noivos repetem os votos, frase por frase, ou os declaram de memória, se tiverem preparado."
      },
      {
        "title": "Troca das alianças",
        "text": "As alianças são apresentadas e abençoadas em oração. Cada um coloca a aliança no dedo do outro, repetindo uma frase breve de compromisso, como sinal visível e permanente da aliança firmada."
      },
      {
        "title": "Declaração e bênção",
        "text": "O dirigente declara o casal marido e mulher em nome do Pai, do Filho e do Espírito Santo. O casal ajoelha-se, se desejar e for o costume, e recebe a oração de bênção com imposição de mãos dos pastores presentes."
      },
      {
        "title": "Assinaturas, apresentação e saída",
        "text": "Assinam-se os documentos da igreja, se houver, e o casal é apresentado à congregação pelo novo nome de família. Encerra-se com um hino ou música de alegria e a saída do cortejo, seguida dos cumprimentos."
      }
    ],
    "speeches": [
      {
        "title": "Perguntas solenes aos noivos",
        "text": "Dirigindo-se primeiro ao noivo: \"Irmão (nome), diante de Deus e destas testemunhas, você recebe a irmã (nome) como sua legítima esposa, para viver com ela segundo a Palavra de Deus? Promete amá-la, honrá-la, respeitá-la e cuidar dela na saúde e na doença, na alegria e na tristeza, na abundância e na necessidade, abandonando todas as outras e guardando-se somente para ela, enquanto ambos viverem?\" O noivo responde: \"Sim, eu prometo.\" Faz-se a mesma pergunta à noiva, com as devidas adaptações, e ela responde igualmente."
      },
      {
        "title": "Votos dos noivos",
        "text": "O noivo declara, repetindo após o dirigente: \"Eu, (nome), recebo você, (nome), como minha esposa. Prometo diante de Deus amá-la como Cristo amou a igreja, ser fiel, paciente e presente, prover e proteger o nosso lar e caminhar ao seu lado todos os dias da minha vida, até que a morte nos separe.\" A noiva declara: \"Eu, (nome), recebo você, (nome), como meu esposo. Prometo diante de Deus amá-lo, respeitá-lo e auxiliá-lo, ser fiel na alegria e na dificuldade e edificar com você um lar firmado na Palavra, até que a morte nos separe.\""
      },
      {
        "title": "Declaração de marido e mulher",
        "text": "\"Tendo vocês declarado diante de Deus e destas testemunhas o compromisso de viverem como marido e mulher, e tendo confirmado esse compromisso com a entrega das alianças, eu, como ministro do Evangelho, declaro que vocês estão unidos em matrimônio. Eu vos declaro marido e mulher, em nome do Pai, do Filho e do Espírito Santo. O que Deus uniu, não o separe o homem. Pode saudar a sua esposa.\""
      },
      {
        "title": "Bênção sobre o casal",
        "text": "\"Senhor Deus, Pai de toda consolação, abençoa este casal que hoje firma aliança diante de Ti. Que o Teu amor seja o fundamento deste lar, que a Tua Palavra seja a lâmpada dos seus passos e que o Teu Espírito Santo habite entre eles. Dá-lhes saúde, provisão, sabedoria para criar os filhos que lhes confiares e graça para perdoarem um ao outro todos os dias. Que a casa deles seja casa de oração, de paz e de testemunho. Em nome de Jesus, amém.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"Quão Grande És\"",
      "Harpa Cristã — \"A Deus Demos Glória\"",
      "Harpa Cristã — \"Conta as Bênçãos\"",
      "Harpa Cristã — \"Santo, Santo, Santo\""
    ],
    "care": [
      "Não celebre a cerimônia religiosa como se substituísse o casamento civil: no Brasil ele é requisito legal, e a união religiosa só tem efeito civil quando celebrada e registrada na forma da lei; oriente o casal a regularizar a situação em cartório antes ou logo após a cerimônia, conforme o caso.",
      "Verifique com antecedência se ambos são livres para casar, sem vínculo matrimonial anterior não dissolvido, tratando casos delicados com discrição e orientação pastoral, nunca em público.",
      "Evite constrangimentos: nada de brincadeiras com os noivos, perguntas embaraçosas ou exposição da vida passada do casal durante a cerimônia.",
      "Cuide do tempo: cerimônia longa e cansativa dispersa os convidados; ensaie tudo e mantenha cada parte enxuta e reverente.",
      "Acolha as famílias, inclusive parentes não evangélicos, com linguagem acessível e sem pressões, para que o casamento seja também um bom testemunho.",
      "Após a cerimônia, acompanhe o casal nos primeiros meses, oferecendo aconselhamento e integração à vida da igreja como nova família."
    ]
  },
  {
    "id": "noivado",
    "title": "Noivado",
    "icon": "💐",
    "featured": false,
    "summary": "Apresentação pública do compromisso entre os futuros noivos, com oração, conselho da Palavra e bênção sobre o período de preparo para o casamento.",
    "objective": "Reconhecer diante de Deus e da igreja o compromisso assumido pelo casal que pretende se casar, orientando-os a viver o período do noivado com santidade, prudência e preparo responsável, e envolvendo as famílias e a congregação em oração pelo futuro lar.",
    "base": [
      "Gênesis 24.57-58 — Rebeca é consultada e consente; o compromisso nasce de decisão livre e diante da família",
      "Provérbios 16.3 — entrega as tuas obras ao Senhor, e os teus planos serão estabelecidos",
      "Salmo 37.5 — entrega o teu caminho ao Senhor, confia nele, e ele tudo fará",
      "Eclesiastes 4.9-10 — melhor serem dois do que um, pois um levanta o outro quando cai",
      "1 Tessalonicenses 4.3-7 — a vontade de Deus é a nossa santificação, também no relacionamento antes do casamento"
    ],
    "preparation": [
      "Conversar previamente com o casal e, sempre que possível, com os pais ou responsáveis, confirmando que o noivado é decisão madura e com consentimento das famílias.",
      "Definir se haverá troca de alianças de compromisso e quem as apresentará, bem como o local da cerimônia: templo, salão da igreja ou residência.",
      "Combinar a ordem do culto, as leituras, os louvores e quem trará a palavra de conselho, evitando que a cerimônia se confunda com o próprio casamento.",
      "Preparar uma lembrança simples, se for o costume, e organizar assentos para as famílias dos dois lados, em sinal de união.",
      "Orientar o casal sobre vestuário modesto, pontualidade e reverência, e designar alguém para fotografias e recepção dos convidados.",
      "Agendar desde já o aconselhamento pré-nupcial e conversar sobre prazo realista para o casamento, sem promessas precipitadas."
    ],
    "script": [
      {
        "title": "Abertura e propósito",
        "text": "O dirigente saúda a igreja e as famílias, explicando que estamos reunidos para apresentar a Deus o compromisso do casal e orar pelo período de preparo até o casamento. Faz-se a oração inicial."
      },
      {
        "title": "Louvor e leitura bíblica",
        "text": "Canta-se um hino de gratidão e lê-se um texto de orientação, como Provérbios 16.3 ou Salmo 37.5, ressaltando a entrega dos planos ao Senhor."
      },
      {
        "title": "Apresentação do casal e das famílias",
        "text": "O casal é chamado à frente, acompanhado dos pais ou representantes das famílias, que são apresentados à congregação. É um momento de honra e de reconhecimento mútuo entre as famílias."
      },
      {
        "title": "Palavra de conselho",
        "text": "O pastor ou dirigente traz uma palavra breve sobre o propósito do noivado: tempo de conhecimento, preparo espiritual, emocional e material, vivido com pureza e limites saudáveis até o casamento."
      },
      {
        "title": "Declaração do compromisso",
        "text": "Pergunta-se a cada um se deseja, de livre vontade, assumir o compromisso de noivado com vistas ao casamento. Ambos respondem afirmativamente diante das testemunhas."
      },
      {
        "title": "Troca das alianças de compromisso",
        "text": "Se houver, as alianças são apresentadas, abençoadas em oração e colocadas uma no dedo do outro, como sinal do compromisso assumido e da seriedade do propósito."
      },
      {
        "title": "Oração de bênção",
        "text": "Pastores, pais e obreiros presentes oram pelo casal, pedindo direção, proteção, provisão para os preparativos e graça para guardarem a santidade até o dia do casamento."
      },
      {
        "title": "Encerramento e confraternização",
        "text": "Agradece-se a presença de todos, canta-se um hino final e, havendo recepção simples, o casal recebe os cumprimentos das famílias e da igreja."
      }
    ],
    "speeches": [
      {
        "title": "Abertura da cerimônia",
        "text": "\"Amados irmãos, famílias e convidados, estamos reunidos na presença de Deus para um momento de alegria e de responsabilidade. O irmão (nome) e a irmã (nome) desejam tornar público o compromisso que assumiram um com o outro, com o propósito de, no tempo certo, unirem-se em casamento. O noivado não é o casamento, mas é um passo sério diante de Deus: é tempo de preparo, de oração e de guardar o coração. Vamos, pois, ouvir a Palavra e orar por este casal.\""
      },
      {
        "title": "Pergunta do compromisso",
        "text": "\"Irmão (nome), diante de Deus, das famílias e desta igreja, você declara que deseja noivar com a irmã (nome), com o propósito sincero de se casar com ela, comprometendo-se a respeitá-la, guardá-la e preparar-se com responsabilidade para o matrimônio?\" Ele responde: \"Sim, declaro.\" Faz-se a mesma pergunta à irmã, e ela responde igualmente."
      },
      {
        "title": "Bênção sobre os noivos",
        "text": "\"Senhor, colocamos diante de Ti este casal e o propósito que firmaram. Guarda os seus corações, dá-lhes sabedoria em cada decisão, provisão para os preparativos e unidade entre as famílias. Que este tempo de noivado seja vivido em santidade, respeito e temor do Teu nome, até o dia em que, diante do Teu altar, se tornem marido e mulher. Abençoa-os e faz prosperar os seus caminhos. Em nome de Jesus, amém.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"Conta as Bênçãos\"",
      "Harpa Cristã — \"Firme nas Promessas\"",
      "Harpa Cristã — \"Oh, Que Amigo em Cristo Temos\"",
      "Harpa Cristã — \"Quão Grande És\""
    ],
    "care": [
      "Deixe claro, com delicadeza, que noivado não é casamento: o casal deve guardar os limites bíblicos da intimidade até a cerimônia matrimonial.",
      "Não pressione prazos nem exponha o casal a promessas públicas de data que ainda não possam cumprir; prudência evita frustração e endividamento.",
      "Envolva as famílias com honra, sem tomar partido em divergências; conflitos entre famílias devem ser tratados em conversa reservada, não no culto.",
      "Acompanhe o casal durante o noivado com aconselhamento regular, observando maturidade espiritual, vida financeira e relacionamento com as famílias de origem.",
      "Se o noivado for rompido, trate o assunto com discrição e cuidado pastoral, sem exposição pública de motivos nem constrangimento de qualquer das partes."
    ]
  },
  {
    "id": "aniversario-da-igreja",
    "title": "Aniversário da Igreja",
    "icon": "⛪",
    "featured": false,
    "summary": "Culto de gratidão pela história da congregação, relembrando o que Deus fez e renovando o compromisso da igreja com a sua missão.",
    "objective": "Celebrar com gratidão os anos de existência da igreja ou congregação, honrando a memória dos que a fundaram e serviram, reconhecendo a fidelidade de Deus em cada etapa e despertando a geração atual para continuar a obra com o mesmo fervor, unidade e compromisso com a Palavra.",
    "base": [
      "1 Samuel 7.12 — até aqui nos ajudou o Senhor; Ebenézer, pedra de memória da fidelidade de Deus",
      "Salmo 122.1 — alegrei-me quando me disseram: vamos à casa do Senhor",
      "Atos 2.42-47 — a igreja perseverando na doutrina, na comunhão, no partir do pão e nas orações",
      "Salmo 100.4-5 — entrai pelas suas portas com gratidão; o Senhor é bom e a sua misericórdia dura para sempre",
      "Hebreus 10.24-25 — não deixemos de congregar-nos, antes exortemo-nos uns aos outros"
    ],
    "preparation": [
      "Levantar a história da igreja: data de fundação, fundadores, pastores que serviram, marcos importantes e fotografias antigas, conferindo nomes e datas com os membros mais antigos.",
      "Definir a programação: culto festivo ou semana de celebração, pregador convidado, participações dos departamentos e eventual homenagem a pioneiros e obreiros.",
      "Convidar com antecedência pastores anteriores, igrejas coirmãs, autoridades locais e membros afastados, com convite formal e confirmação de presença.",
      "Preparar o templo: limpeza, ornamentação simples e digna, painel ou exposição com a linha do tempo da igreja e espaço para recepção dos convidados.",
      "Organizar a parte musical com hinos que marcaram a história da congregação e ensaiar corais, conjuntos e crianças com antecedência.",
      "Prever registro fotográfico e em vídeo, livro de presença e, se houver confraternização, equipe responsável pela recepção e pelo lanche.",
      "Preparar uma oferta especial ou projeto comemorativo, se for o caso, apresentando com transparência a sua finalidade."
    ],
    "script": [
      {
        "title": "Abertura festiva",
        "text": "O dirigente abre o culto saudando a igreja, os convidados e as autoridades presentes, declarando o motivo da celebração e os anos que a congregação completa. Faz-se a oração de gratidão."
      },
      {
        "title": "Louvor congregacional",
        "text": "A igreja canta hinos de gratidão e de marcha cristã, de preferência incluindo algum hino histórico para a congregação, com a participação de todos os departamentos."
      },
      {
        "title": "Leitura bíblica e retrospectiva",
        "text": "Lê-se um texto como 1 Samuel 7.12 ou o Salmo 100 e apresenta-se um breve histórico da igreja: fundação, crescimento, lutas e vitórias, com fotos ou vídeo, sem alongar demais esta parte."
      },
      {
        "title": "Homenagens",
        "text": "Honram-se fundadores, pioneiros, pastores anteriores e obreiros que serviram, chamando-os à frente ou citando os nomes dos já falecidos com gratidão. Entregam-se lembranças simples, se preparadas."
      },
      {
        "title": "Saudações dos convidados",
        "text": "Representantes de igrejas coirmãs e autoridades trazem saudações breves, previamente combinadas quanto ao tempo, para não dispersar o culto."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pregador convidado ou o pastor local traz a mensagem central, ligando a gratidão pelo passado ao chamado presente: perseverança, santidade, evangelização e unidade da igreja."
      },
      {
        "title": "Oferta de gratidão e oração de renovação",
        "text": "Recolhe-se a oferta especial, se houver, e a igreja se coloca de pé para uma oração de renovação de compromisso, consagrando os próximos anos da congregação ao Senhor."
      },
      {
        "title": "Encerramento e confraternização",
        "text": "Encerra-se com hino final e bênção apostólica, convidando todos para a confraternização e para a fotografia oficial da celebração."
      }
    ],
    "speeches": [
      {
        "title": "Abertura do culto de aniversário",
        "text": "\"Amados irmãos e convidados, a paz do Senhor! Hoje o nosso coração transborda de gratidão: esta igreja completa (número) anos de existência. Não celebramos apenas um prédio ou uma data, mas vidas alcançadas, famílias restauradas e uma história escrita pela mão de Deus. Como Samuel, levantamos a nossa pedra de memória e declaramos: até aqui nos ajudou o Senhor. Sejam todos muito bem-vindos a esta festa de gratidão.\""
      },
      {
        "title": "Homenagem aos pioneiros",
        "text": "\"Queremos honrar aqueles que, com lágrimas, oração e sacrifício, plantaram esta obra quando tudo era pequeno e difícil. Muitos já dormem no Senhor, e a memória deles permanece entre nós; outros estão aqui e merecem o nosso abraço e o nosso muito obrigado. A Palavra nos ensina a honrar os que trabalham na obra. Que a geração de hoje receba este legado com temor e continue a construir sobre o fundamento que foi lançado.\""
      },
      {
        "title": "Oração de renovação",
        "text": "\"Senhor Deus, obrigado por cada ano desta igreja, por cada alma salva, por cada família que aqui encontrou consolo. Perdoa as nossas falhas e renova em nós o primeiro amor. Consagramos a Ti os anos que virão: guarda a unidade do Teu povo, levanta obreiros fiéis, abre portas para a evangelização deste bairro e desta cidade e faz desta casa uma casa de oração para todos os povos. Em nome de Jesus, amém.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"A Deus Demos Glória\"",
      "Harpa Cristã — \"Avante, Ó Crentes\"",
      "Harpa Cristã — \"Vencendo Vem Jesus\"",
      "Harpa Cristã — \"Conta as Bênçãos\"",
      "Harpa Cristã — \"Firme nas Promessas\""
    ],
    "care": [
      "Confira nomes, datas e fatos históricos antes de anunciá-los; erro em homenagem fere famílias e desmerece a celebração.",
      "Não transforme a festa em culto de vaidades: o centro é a gratidão a Deus, não a exaltação de pessoas ou de gestões.",
      "Controle o tempo das saudações e participações, combinando previamente com cada convidado, para que a mensagem da Palavra não seja sacrificada.",
      "Acolha membros afastados e visitantes com carinho, sem cobranças públicas; o aniversário pode ser porta de reconciliação e retorno.",
      "Cuide da acessibilidade e do conforto dos idosos e pioneiros homenageados, com assentos reservados e ajuda para se locomoverem.",
      "Preste contas com transparência de ofertas especiais e gastos da festa, guardando notas e registros na secretaria da igreja."
    ]
  },
  {
    "id": "aniversario-de-obreiro-pastor",
    "title": "Aniversário de Obreiro/Pastor",
    "icon": "🎂",
    "featured": false,
    "summary": "Culto de gratidão pela vida e pelo ministério do pastor ou obreiro, com honra bíblica, oração e bênção sobre ele e sua família.",
    "objective": "Expressar gratidão a Deus pela vida do pastor ou obreiro e por seu serviço à igreja, honrando-o conforme ensina a Escritura, encorajando-o a perseverar no ministério e abençoando também a sua família, que compartilha os custos e as alegrias da obra.",
    "base": [
      "1 Tessalonicenses 5.12-13 — reconhecei os que trabalham entre vós e tende-os em grande estima, por amor da sua obra",
      "Hebreus 13.7 — lembrai-vos dos vossos guias, que vos falaram a palavra de Deus, e imitai a sua fé",
      "1 Timóteo 5.17 — os presbíteros que governam bem sejam tidos por dignos de duplicada honra",
      "Números 6.24-26 — o Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti",
      "Salmo 90.17 — seja sobre nós a graça do Senhor; confirma a obra das nossas mãos"
    ],
    "preparation": [
      "Combinar a homenagem com a família do aniversariante, respeitando o seu perfil: há pastores que preferem celebração simples e discreta.",
      "Definir data, dirigente do culto, pregador convidado e participações dos departamentos, evitando surpresas que constranjam o homenageado.",
      "Preparar uma breve retrospectiva do ministério: tempo de serviço, campos onde trabalhou e frutos da obra, conferindo os dados com ele ou com a família.",
      "Organizar lembrança ou oferta de amor da igreja, com transparência na arrecadação e entrega feita com dignidade, sem exposição de valores.",
      "Convidar obreiros do campo, pastores amigos e familiares, reservando assentos para a família do aniversariante.",
      "Preparar recepção simples após o culto, se for o caso, com equipe responsável para que a família homenageada não trabalhe na própria festa."
    ],
    "script": [
      {
        "title": "Abertura e propósito",
        "text": "O dirigente abre o culto declarando que a igreja se reúne para agradecer a Deus pela vida do seu pastor ou obreiro, saudando a família e os convidados. Faz-se a oração inicial."
      },
      {
        "title": "Louvor e leitura bíblica",
        "text": "Cantam-se hinos de gratidão e lê-se um texto de honra ao ministério, como 1 Tessalonicenses 5.12-13 ou Hebreus 13.7."
      },
      {
        "title": "Retrospectiva e testemunhos",
        "text": "Apresenta-se um breve histórico da vida e do ministério do aniversariante, com fotos, se houver, e testemunhos curtos e previamente combinados de membros alcançados por seu trabalho."
      },
      {
        "title": "Homenagens dos departamentos",
        "text": "Departamentos, obreiros e representantes da igreja trazem saudações breves e entregam lembranças, com tempo controlado para cada participação."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "Um pregador convidado traz a palavra central, encorajando o homenageado e instruindo a igreja sobre o cuidado mútuo entre pastor e rebanho."
      },
      {
        "title": "Oração de bênção",
        "text": "O aniversariante e sua família são chamados à frente; pastores e obreiros presentes impõem as mãos e oram por saúde, renovação de forças, proteção e novos anos de frutífero ministério."
      },
      {
        "title": "Palavra do aniversariante",
        "text": "O homenageado agradece à igreja e à família, com liberdade para compartilhar um breve testemunho ou palavra de gratidão."
      },
      {
        "title": "Encerramento e confraternização",
        "text": "Encerra-se com hino final, bênção e convite para os cumprimentos e a confraternização preparada pela igreja."
      }
    ],
    "speeches": [
      {
        "title": "Abertura da homenagem",
        "text": "\"Amados irmãos, hoje a nossa igreja tem um motivo especial de gratidão: celebramos mais um ano de vida do nosso pastor (nome). A Bíblia nos ensina a reconhecer os que trabalham entre nós e a tê-los em grande estima por amor da obra. Por isso, este culto é de ação de graças: pelo homem de Deus, pelo cuidado com este rebanho e pela família que caminha ao lado dele. Pastor, receba o carinho e a honra da sua igreja.\""
      },
      {
        "title": "Bênção sobre o aniversariante",
        "text": "\"Senhor, obrigado pela vida do Teu servo. Renova as suas forças como as da águia, guarda a sua saúde, a sua mente e o seu coração. Abençoa a sua esposa, os seus filhos e a sua casa, que tantas vezes dividem o pastor com a igreja. Dá-lhe sabedoria para conduzir o rebanho, graça para pregar a Tua Palavra e alegria para ver os frutos do seu trabalho. Que os anos que virão sejam ainda mais frutíferos. Em nome de Jesus, amém.\""
      },
      {
        "title": "Entrega da lembrança da igreja",
        "text": "\"Pastor, esta lembrança é simples diante de tudo o que o senhor tem semeado entre nós, mas carrega a gratidão sincera de cada família desta igreja. Receba-a como sinal do nosso amor, das nossas orações e do nosso compromisso de caminhar ao seu lado na obra do Senhor. Feliz aniversário, e que Deus o abençoe grandemente.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"Conta as Bênçãos\"",
      "Harpa Cristã — \"Trabalhai e Orai\"",
      "Harpa Cristã — \"Firme nas Promessas\"",
      "Harpa Cristã — \"A Deus Demos Glória\""
    ],
    "care": [
      "Honre sem idolatrar: a celebração é de gratidão a Deus pela vida do servo, mantendo Cristo no centro e evitando exaltação exagerada.",
      "Respeite o perfil e os limites do aniversariante e da família; nem todo pastor se sente confortável com homenagens longas ou surpresas.",
      "Não use a data para cobranças, indiretas ou comparações com outros obreiros; é dia de encorajamento, não de avaliação pública.",
      "Cuide da transparência em ofertas e lembranças, sem anunciar valores nem constranger quem não pôde contribuir.",
      "Lembre também da esposa e dos filhos do obreiro, que sustentam o ministério nos bastidores e merecem reconhecimento e oração.",
      "Controle o tempo das participações para que o culto não se torne cansativo, especialmente para idosos e crianças."
    ]
  },
  {
    "id": "posse-e-transferencia-de-pastor",
    "title": "Posse e Transferência de Pastor",
    "icon": "🤝",
    "featured": false,
    "summary": "Culto solene de despedida do pastor que parte e de recepção e posse do novo pastor, com entrega do rebanho e compromisso mútuo.",
    "objective": "Conduzir com ordem, honra e espírito de unidade a transição pastoral da igreja, agradecendo ao pastor que encerra o seu ciclo, recebendo o novo pastor como enviado para apascentar o rebanho e firmando diante de Deus o compromisso mútuo entre pastor e congregação.",
    "base": [
      "Deuteronômio 31.7-8 — Moisés encoraja Josué diante do povo: sê forte e corajoso; o Senhor irá contigo",
      "Josué 1.1-9 — Deus comissiona o novo líder após a partida de Moisés, prometendo a sua presença",
      "Atos 20.28 — atendei por vós e por todo o rebanho sobre o qual o Espírito Santo vos constituiu bispos",
      "1 Pedro 5.1-4 — apascentai o rebanho de Deus, não por força, mas de boa vontade, sendo exemplos",
      "Hebreus 13.17 — obedecei aos vossos guias e sede submissos a eles, pois velam por vossas almas"
    ],
    "preparation": [
      "Confirmar oficialmente a transferência com a convenção ou ministério responsável, bem como a data da posse e quem presidirá o ato em nome da liderança maior.",
      "Preparar os documentos do ato: carta ou ata de posse, termo de entrega da igreja, inventário de bens, chaves, documentos e situação financeira e patrimonial, tudo conferido e assinado.",
      "Combinar a participação dos dois pastores e de suas famílias: palavra de despedida, palavra de recepção e momento simbólico de entrega do rebanho.",
      "Convidar obreiros do campo, pastores das congregações e igrejas coirmãs, organizando assentos e ordem das saudações.",
      "Preparar lembrança de gratidão ao pastor que parte e recepção acolhedora ao que chega, incluindo apoio prático à mudança e à instalação da família.",
      "Orientar a igreja previamente, com comunicação clara e serena, evitando boatos e divisões no período de transição.",
      "Organizar a secretaria para a transição de cadastros, senhas de sistemas da igreja e responsabilidades administrativas, com registro em ata."
    ],
    "script": [
      {
        "title": "Abertura solene",
        "text": "O dirigente, geralmente representante da convenção ou do ministério, abre o culto declarando o propósito: despedida e gratidão ao pastor que parte e posse do novo pastor. Faz-se a oração inicial."
      },
      {
        "title": "Louvor e leitura bíblica",
        "text": "Cantam-se hinos de confiança e de marcha cristã e lê-se um texto de transição de liderança, como Deuteronômio 31.7-8 ou Josué 1.1-9."
      },
      {
        "title": "Palavra de despedida",
        "text": "O pastor que parte traz sua palavra de gratidão e despedida, e a igreja o homenageia com lembrança e oração, reconhecendo o trabalho realizado em seu período."
      },
      {
        "title": "Apresentação do novo pastor",
        "text": "O representante oficial apresenta o novo pastor e sua família à congregação, lendo a carta ou o ato de nomeação e relatando brevemente a sua trajetória ministerial."
      },
      {
        "title": "Entrega simbólica do rebanho",
        "text": "O pastor que parte entrega simbolicamente ao novo pastor a Bíblia, as chaves do templo ou outro sinal combinado, declarando que lhe confia o cuidado da igreja, em gesto de unidade e continuidade."
      },
      {
        "title": "Compromissos mútuos",
        "text": "O novo pastor declara o seu compromisso de apascentar o rebanho com fidelidade à Palavra, e a congregação, de pé, declara o compromisso de recebê-lo, orar por ele e cooperar na obra."
      },
      {
        "title": "Oração de posse com imposição de mãos",
        "text": "Pastores e obreiros presentes cercam o novo pastor e sua família, impõem as mãos e oram consagrando o novo ciclo ministerial da igreja."
      },
      {
        "title": "Mensagem e encerramento",
        "text": "O novo pastor traz uma breve palavra à igreja ou o pregador designado ministra a mensagem. Assina-se a ata de posse, encerra-se com hino e bênção, e a igreja cumprimenta as duas famílias."
      }
    ],
    "speeches": [
      {
        "title": "Abertura do ato de posse",
        "text": "\"Amados irmãos, a paz do Senhor! Estamos reunidos para um momento solene e, ao mesmo tempo, cheio de gratidão. Despedimo-nos do pastor (nome), que com fidelidade conduziu esta igreja até aqui, e recebemos o pastor (nome), que a partir de hoje assume o cuidado deste rebanho. A obra é do Senhor, e Ele, que começou a boa obra, há de completá-la. Que este culto seja marcado pela unidade, pela honra e pela confiança na direção de Deus.\""
      },
      {
        "title": "Entrega do rebanho",
        "text": "O pastor que parte declara: \"Igreja amada, foi uma honra servir a vocês. Hoje, diante de Deus e destas testemunhas, entrego ao pastor (nome) o cuidado deste rebanho que o Senhor me confiou por este tempo. Recebam-no como me receberam, orem por ele e caminhem em unidade. Pastor (nome), entrego-lhe esta Bíblia e as chaves desta casa como sinal de confiança: apascente este povo com amor, firmeza e fidelidade à Palavra.\""
      },
      {
        "title": "Compromisso do novo pastor e da igreja",
        "text": "O novo pastor declara: \"Diante de Deus, comprometo-me a apascentar esta igreja com a Palavra, a oração e o exemplo, cuidando de cada família como quem há de dar contas ao Senhor.\" O dirigente pergunta à congregação: \"Igreja, vocês recebem o pastor (nome) como o vosso pastor, comprometendo-se a orar por ele, honrá-lo e cooperar com a obra?\" A igreja responde de pé: \"Sim, recebemos, em nome de Jesus.\""
      },
      {
        "title": "Oração de posse",
        "text": "\"Senhor Deus, Tu que levantas e transferes os Teus servos segundo o Teu propósito, abençoa esta transição. Guarda o pastor que parte e a sua família no novo campo, e unge o pastor que chega com sabedoria, autoridade espiritual e amor por este rebanho. Que não haja divisão, mas unidade; não haja retrocesso, mas crescimento. Confirma, ó Deus, a obra das nossas mãos. Em nome de Jesus, amém.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"Avante, Ó Crentes\"",
      "Harpa Cristã — \"Firme nas Promessas\"",
      "Harpa Cristã — \"Trabalhai e Orai\"",
      "Harpa Cristã — \"Castelo Forte\"",
      "Harpa Cristã — \"Vencendo Vem Jesus\""
    ],
    "care": [
      "Conduza a transição sem comparações entre o pastor que sai e o que entra; cada um tem o seu tempo e o seu dom, e a igreja deve honrar a ambos.",
      "Trate com transparência e registro em ata tudo o que envolve bens, finanças, documentos e chaves, protegendo os dois pastores e a igreja de mal-entendidos futuros.",
      "Evite boatos e campanhas de bastidores: comunique a decisão de forma oficial, serena e pastoral, e desestimule grupos de resistência ou de euforia.",
      "Acolha a família do novo pastor com apoio prático na mudança, moradia e adaptação dos filhos, lembrando que a posse é também um recomeço familiar.",
      "Respeite o luto natural da despedida: membros ligados ao pastor que parte precisam de tempo e de cuidado, sem serem rotulados de rebeldes.",
      "O pastor que parte deve abençoar publicamente o sucessor e evitar interferências posteriores; o que chega deve honrar a história construída antes dele."
    ]
  },
  {
    "id": "inauguracao-de-templo",
    "title": "Inauguração de Templo",
    "icon": "🏛️",
    "featured": false,
    "summary": "Culto de dedicação do novo templo ao Senhor, com abertura solene das portas, gratidão pela construção e consagração do espaço para a adoração.",
    "objective": "Dedicar solenemente o novo templo a Deus, reconhecendo que a casa construída por mãos humanas só tem sentido como lugar de adoração, oração e proclamação da Palavra, e consagrando também a congregação, que é o verdadeiro templo do Espírito Santo.",
    "base": [
      "1 Reis 8.22-30 — Salomão dedica o templo com oração, pedindo que os olhos do Senhor estejam abertos para aquela casa",
      "2 Crônicas 7.1-3 — a glória do Senhor enche a casa na dedicação do templo",
      "Salmo 122.1-2 — alegrei-me quando me disseram: vamos à casa do Senhor; os nossos pés estão dentro das tuas portas",
      "Ageu 2.9 — a glória desta última casa será maior do que a da primeira, diz o Senhor",
      "1 Coríntios 3.16-17 — vós sois o templo de Deus, e o Espírito de Deus habita em vós"
    ],
    "preparation": [
      "Conferir a regularidade da obra: alvará, habite-se ou documentos exigidos pelo município, instalações elétricas e de segurança, acessibilidade e capacidade do salão.",
      "Concluir limpeza, mobiliário, som, iluminação e ornamentação, testando todos os equipamentos antes do dia da inauguração.",
      "Definir a programação e os convidados: liderança da convenção, pastores do campo, autoridades locais, construtores e benfeitores que serão homenageados.",
      "Preparar o ato simbólico de abertura: fita inaugural, chave simbólica ou abertura das portas pelo pastor mais antigo e pelo pastor atual, conforme o costume.",
      "Organizar o histórico da construção para ser relatado no culto: início, desafios, pessoas e igrejas que contribuíram, com dados conferidos.",
      "Preparar placa inaugural, livro de presença e registro fotográfico, além de equipe de recepção para orientar os visitantes no novo espaço.",
      "Planejar a segurança e o estacionamento para o grande número de convidados, com obreiros identificados para apoio."
    ],
    "script": [
      {
        "title": "Concentração e abertura das portas",
        "text": "A igreja e os convidados concentram-se diante do templo. Após uma palavra breve e oração, faz-se o corte da fita ou a abertura solene das portas, e o povo entra cantando um hino de gratidão."
      },
      {
        "title": "Louvor de dedicação",
        "text": "Já dentro do templo, cantam-se hinos de adoração e gratidão com a participação dos departamentos, celebrando a fidelidade de Deus na construção."
      },
      {
        "title": "Leitura bíblica de dedicação",
        "text": "Lê-se um texto de dedicação, como 1 Reis 8.22-30 ou o Salmo 122, ressaltando que a casa é consagrada à oração, ao ensino e à adoração."
      },
      {
        "title": "Histórico da construção e homenagens",
        "text": "Relata-se brevemente a trajetória da obra e homenageiam-se construtores, benfeitores, obreiros e membros que sacrificaram para a construção, sem transformar o culto em lista interminável de nomes."
      },
      {
        "title": "Saudações oficiais",
        "text": "Representantes da convenção, do campo e autoridades convidadas trazem saudações breves, previamente combinadas quanto ao tempo."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pregador convidado ministra a mensagem central, lembrando que Deus não habita em templos feitos por mãos humanas, mas se agrada de um povo santo reunido em seu nome."
      },
      {
        "title": "Oração de dedicação",
        "text": "Toda a igreja se coloca de pé, e pastores e obreiros oram dedicando cada espaço do templo: púlpito, bancos, salas, batistério e portas, para que ali haja salvação, cura e edificação."
      },
      {
        "title": "Oferta inaugural e encerramento",
        "text": "Recolhe-se a oferta especial de inauguração, se houver, com finalidade anunciada com transparência. Encerra-se com hino final, bênção e convite para conhecer as dependências do templo."
      }
    ],
    "speeches": [
      {
        "title": "Abertura diante das portas",
        "text": "\"Amados irmãos e convidados, a paz do Senhor! Diante destas portas, o nosso coração se enche de gratidão. Foram dias de oração, de sacrifício e de trabalho, e hoje vemos a fidelidade de Deus diante dos nossos olhos. Não inauguramos apenas um prédio: consagramos uma casa de oração para esta comunidade. Como o salmista, declaramos: alegrei-me quando me disseram: vamos à casa do Senhor. Abramos, pois, as portas em nome de Jesus!\""
      },
      {
        "title": "Oração de dedicação do templo",
        "text": "\"Senhor Deus, dedicamos a Ti esta casa. Que o Teu nome seja honrado neste púlpito, que a Tua Palavra seja pregada com poder, que pecadores se arrependam nestes bancos e que famílias sejam restauradas neste lugar. Guarda as portas desta casa, abençoa cada sala, cada obreiro e cada visitante que aqui entrar. E lembra-nos sempre de que nós, o Teu povo, somos o verdadeiro templo do Teu Espírito. Recebe, ó Deus, esta oferta de gratidão. Em nome de Jesus, amém.\""
      },
      {
        "title": "Agradecimento aos que construíram",
        "text": "\"Queremos agradecer a cada mão que trabalhou nesta obra: aos pedreiros e ajudantes, aos irmãos que ofertaram do pouco que tinham, às igrejas que cooperaram e às famílias que oraram durante a construção. Deus, que vê o que se faz em secreto, recompense a cada um. Esta casa também é fruto do amor e do sacrifício de vocês. Muito obrigado.\""
      }
    ],
    "hymns": [
      "Harpa Cristã — \"Santo, Santo, Santo\"",
      "Harpa Cristã — \"A Deus Demos Glória\"",
      "Harpa Cristã — \"Quão Grande És\"",
      "Harpa Cristã — \"Vencendo Vem Jesus\"",
      "Harpa Cristã — \"Avante, Ó Crentes\""
    ],
    "care": [
      "Não inaugure sem as condições mínimas de segurança e regularidade documental; zelar pela vida e pela lei também é testemunho cristão.",
      "Evite endividar a igreja com festa além das suas condições; a dedicação deve ser solene e digna, não um peso financeiro para os anos seguintes.",
      "Honre os que contribuíram sem expor valores nem criar constrangimento para quem contribuiu com pouco ou apenas com oração e trabalho.",
      "Lembre à igreja que o templo é instrumento, não fim: o foco continua sendo pessoas alcançadas, e não apenas a beleza do prédio.",
      "Cuide da vizinhança: som em volume adequado, estacionamento organizado e respeito aos moradores fortalecem o testemunho da nova casa.",
      "Aproveite a inauguração para evangelizar a comunidade ao redor, com convites pessoais e acolhimento caloroso aos visitantes."
    ]
  },
  {
    "id": "dedicacao-de-casa",
    "title": "Dedicação de Casa (Culto no Lar Novo)",
    "icon": "🏠",
    "featured": false,
    "summary": "Culto de gratidão e consagração do novo lar ao Senhor, com a família e a igreja reunidas.",
    "objective": "Agradecer a Deus pela conquista ou mudança para a nova moradia, consagrar a casa e a família ao Senhor e declarar que aquele lar será um lugar de oração, paz, hospitalidade e testemunho cristão na vizinhança. É também uma oportunidade de aproximar vizinhos e parentes ainda não convertidos por meio de um culto simples, acolhedor e cheio da Palavra.",
    "base": [
      "Salmos 127:1 — Se o Senhor não edificar a casa, em vão trabalham os que a edificam.",
      "Josué 24:15 — Eu e a minha casa serviremos ao Senhor.",
      "Deuteronômio 6:4-9 — A Palavra de Deus ensinada no lar, ao deitar e ao levantar.",
      "Lucas 19:9 — Jesus entra na casa de Zaqueu e declara salvação àquela família.",
      "Atos 16:31-34 — O carcereiro de Filipos crê, e toda a sua casa é alcançada."
    ],
    "preparation": [
      "Combinar com a família a data, o horário e a duração aproximada, preferindo um culto breve e pontual para não cansar vizinhos e crianças.",
      "Definir quem dirigirá, quem pregará, quem fará as orações e quem ficará responsável pelos louvores, usando apenas recursos que a família possua.",
      "Preparar cadeiras, água e, se houver lanche ao final, organizar tudo antes para que o culto não seja interrompido.",
      "Convidar vizinhos, parentes e irmãos da congregação com antecedência, de forma pessoal e cordial, sem constranger quem não puder comparecer.",
      "Escolher uma passagem bíblica para a leitura oficial e, se a família desejar, preparar um quadro ou versículo para ser afixado na parede.",
      "Verificar som, iluminação e ventilação do ambiente, respeitando o horário de silêncio e a boa convivência com a vizinhança.",
      "Separar um momento para a família apresentar pedidos específicos de oração pelo novo lar."
    ],
    "script": [
      {
        "title": "Abertura e boas-vindas",
        "text": "O dirigente saúda a família, os irmãos e os convidados, agradece a presença de todos e explica, em poucas palavras, o motivo do culto: gratidão e consagração do novo lar."
      },
      {
        "title": "Oração inicial",
        "text": "Um irmão ou o próprio dirigente faz uma oração de gratidão, reconhecendo que toda boa dádiva vem de Deus e pedindo a presença do Espírito Santo naquele ambiente."
      },
      {
        "title": "Louvor congregacional",
        "text": "Cantam-se dois hinos conhecidos de todos, de preferência com letra impressa ou projetada, para que vizinhos e visitantes também possam acompanhar."
      },
      {
        "title": "Leitura bíblica oficial",
        "text": "Lê-se em voz alta uma passagem como Salmos 127 ou Josué 24:14-15, com a família em pé ao lado do dirigente, se assim desejar."
      },
      {
        "title": "Testemunho da família",
        "text": "O chefe da família, ou quem a família indicar, conta brevemente como Deus conduziu a mudança ou a conquista da casa, sem exageros e sem expor valores ou dívidas."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pregador ministra uma mensagem curta e edificante sobre o lar firmado em Deus, com aplicação prática para a vida familiar e um convite respeitoso aos que ainda não conhecem a Cristo."
      },
      {
        "title": "Ato de dedicação",
        "text": "A família se coloca de joelhos ou em pé, de mãos dadas, enquanto o pastor ou dirigente ora consagrando cada cômodo, a porta de entrada, a mesa e a vida de cada morador ao Senhor."
      },
      {
        "title": "Oração pelos vizinhos e convidados",
        "text": "Ora-se pela vizinhança, pedindo paz, segurança e boas relações, e pelos convidados presentes, sem expor ninguém publicamente."
      },
      {
        "title": "Encerramento e confraternização",
        "text": "O dirigente agradece, anuncia os cultos da congregação, faz a oração final e convida todos para o lanche ou para conhecerem a casa, conforme o desejo da família."
      }
    ],
    "speeches": [
      {
        "title": "Fala de abertura do dirigente",
        "text": "A paz do Senhor a todos. Estamos reunidos nesta casa com um motivo muito especial: agradecer a Deus por este novo lar e consagrá-lo ao Senhor. A Bíblia nos ensina que, se o Senhor não edificar a casa, em vão trabalham os que a edificam. Por isso, antes de qualquer móvel ocupar o seu lugar, queremos que a presença de Deus ocupe o primeiro lugar nesta casa. Sejam todos muito bem-vindos."
      },
      {
        "title": "Oração de dedicação do lar",
        "text": "Senhor nosso Deus, nós Te agradecemos por esta família e por esta casa. Consagramos a Ti cada cômodo, cada porta e cada janela. Que aqui haja paz ao entrar e ao sair, que à mesa nunca falte o pão nem a gratidão, e que os filhos cresçam ouvindo a Tua Palavra. Guarda esta família de todo mal, livra esta casa de contendas e faz deste lar um lugar de oração e de acolhimento. Como declarou Josué, esta casa servirá ao Senhor. Em nome de Jesus, amém."
      },
      {
        "title": "Palavra à família",
        "text": "Meus irmãos, uma casa se constrói com tijolos, mas um lar se constrói com amor, perdão e a presença de Deus. Que nesta casa se ore junto, se perdoe depressa e se abra a porta para quem precisa de uma palavra de esperança. A igreja se alegra com vocês e estará sempre por perto."
      }
    ],
    "hymns": [
      "\"Eu e a Minha Casa\"",
      "\"Firme nas Promessas\" (Harpa Cristã nº 107)",
      "\"Chuvas de Graça\" (Harpa Cristã nº 1)",
      "\"Lar Feliz\""
    ],
    "care": [
      "Não transformar o culto em exibição da conquista; o centro é a gratidão a Deus, e não o tamanho ou o valor do imóvel.",
      "Respeitar a privacidade da família, evitando perguntas sobre financiamento, aluguel ou motivos da mudança diante dos convidados.",
      "Cuidar do volume do som e do horário de término, para que o primeiro testemunho na vizinhança seja de ordem e respeito.",
      "Não pressionar vizinhos e parentes a se manifestarem publicamente; o convite a Cristo deve ser claro, mas sempre respeitoso.",
      "Se a família estiver endividada ou apreensiva, orar por provisão com fé, sem fazer promessas em nome de Deus sobre prazos ou valores.",
      "Visitar a família nas semanas seguintes, pois a adaptação ao novo bairro também é um tempo de cuidado pastoral."
    ]
  },
  {
    "id": "culto-de-missoes",
    "title": "Culto de Missões",
    "icon": "🌍",
    "featured": false,
    "summary": "Culto de despertamento missionário, intercessão pelos povos e compromisso com a obra.",
    "objective": "Despertar a igreja para a Grande Comissão, interceder pelos missionários e pelos povos ainda não alcançados, apresentar relatórios e desafios do campo e renovar o compromisso de orar, contribuir e ir. O culto deve unir informação, oração e oferta, formando uma congregação que entende missões como responsabilidade de todos, e não apenas de um departamento.",
    "base": [
      "Mateus 28:19-20 — Ide, fazei discípulos de todas as nações.",
      "Atos 1:8 — Recebereis poder e sereis minhas testemunhas até aos confins da terra.",
      "Marcos 16:15 — Pregai o evangelho a toda criatura.",
      "Romanos 10:14-15 — Como ouvirão, se não há quem pregue? Quão formosos são os pés dos que anunciam a paz.",
      "Isaías 6:8 — Eis-me aqui, envia-me a mim."
    ],
    "preparation": [
      "Definir com antecedência o foco do culto: um país, um povo, um missionário apoiado pela igreja ou um projeto específico.",
      "Buscar informações atualizadas e confiáveis sobre o campo, usando cartas missionárias e relatórios oficiais, sem divulgar dados que coloquem obreiros em risco.",
      "Preparar, se possível, bandeiras, mapa, fotos autorizadas e um breve vídeo ou apresentação, testando som e imagem antes do culto.",
      "Combinar quem fará a leitura, os louvores, a apresentação do relatório, a oração intercessória e a mensagem.",
      "Preparar o momento da oferta missionária com envelopes ou meio de contribuição já usado pela igreja, explicando com clareza o destino dos recursos.",
      "Convidar, quando houver, um missionário de passagem ou um irmão com experiência de campo para testemunhar.",
      "Separar pedidos de oração concretos: obreiros, famílias, saúde, sustento, portas abertas e povos não alcançados."
    ],
    "script": [
      {
        "title": "Abertura temática",
        "text": "O dirigente saúda a igreja, apresenta o tema do culto e o campo em foco, despertando a congregação para a responsabilidade missionária de todos."
      },
      {
        "title": "Oração inicial",
        "text": "Ora-se agradecendo pela obra missionária e pedindo que o Espírito Santo mova os corações para orar, contribuir e, se Deus chamar, ir."
      },
      {
        "title": "Louvor congregacional",
        "text": "Cantam-se hinos de chamada e consagração, que reforcem o ide de Jesus e a disposição de servir."
      },
      {
        "title": "Leitura bíblica oficial",
        "text": "Lê-se uma passagem missionária, como Mateus 28:18-20 ou Atos 1:8, com a igreja em pé e em voz uníssona, se for o costume local."
      },
      {
        "title": "Apresentação do campo",
        "text": "Apresenta-se o país, povo ou missionário em foco, com dados breves, fotos autorizadas e os principais desafios e vitórias relatados."
      },
      {
        "title": "Testemunho ou relatório",
        "text": "Um missionário, representante do departamento ou irmão compartilha um testemunho curto, mostrando o fruto do trabalho e as necessidades atuais."
      },
      {
        "title": "Intercessão missionária",
        "text": "A igreja ora de forma dirigida pelos pedidos apresentados, podendo dividir os motivos entre alguns irmãos, sem prolongar excessivamente."
      },
      {
        "title": "Oferta missionária",
        "text": "Explica-se o destino da oferta, ora-se pelas contribuições e recolhe-se a oferta com ordem e transparência, conforme o costume da igreja."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pregador ministra sobre a Grande Comissão, chamando a igreja ao compromisso prático e, havendo direção, a um momento de consagração de vidas ao serviço."
      },
      {
        "title": "Encerramento e desafios",
        "text": "Anunciam-se os próximos passos, como vigília missionária, adoção de um missionário em oração ou campanha específica, e encerra-se com oração e bênção."
      }
    ],
    "speeches": [
      {
        "title": "Fala de abertura do dirigente",
        "text": "A paz do Senhor, igreja. Hoje o nosso culto tem um olhar voltado para além das paredes deste templo. Jesus nos ordenou ir e fazer discípulos de todas as nações, e a promessa de Atos 1:8 continua de pé: o Espírito Santo nos capacita a sermos testemunhas até aos confins da terra. Alguns vão com os pés, outros vão com os joelhos em oração e outros com as mãos, contribuindo. Neste culto, todos somos chamados a participar."
      },
      {
        "title": "Oração intercessória pelos missionários",
        "text": "Senhor, nós Te apresentamos os Teus servos que estão longe de casa, em outras cidades e nações. Guarda as suas famílias, supre as suas necessidades, abre portas para a Tua Palavra e consola os corações nos dias de solidão. Alcança os povos que ainda não ouviram o nome de Jesus e levanta nesta igreja corações dispostos a orar, a contribuir e a ir. Em nome de Jesus, amém."
      },
      {
        "title": "Convite à oferta missionária",
        "text": "Irmãos, a oferta missionária não é um peso, é um privilégio: por meio dela, a nossa igreja chega a lugares onde os nossos pés ainda não chegaram. Contribua com alegria, conforme Deus tem colocado no seu coração, sabendo que cada recurso será aplicado na obra que apresentamos neste culto. Vamos orar e, em seguida, entregar as nossas ofertas ao Senhor."
      }
    ],
    "hymns": [
      "\"Os Guerreiros se Preparam\" (Harpa Cristã nº 212)",
      "\"Eis-me Aqui, Envia-me a Mim\"",
      "\"A Mensagem da Cruz\" (Harpa Cristã nº 291)",
      "\"Trabalhai e Orai\""
    ],
    "care": [
      "Não divulgar nomes, endereços ou rotas de missionários em países de perseguição; a segurança dos obreiros vem antes da curiosidade da igreja.",
      "Usar apenas informações confirmadas em relatórios oficiais, evitando números exagerados ou histórias sem fonte.",
      "Tratar a oferta com total transparência, prestando contas à igreja sobre valores arrecadados e enviados.",
      "Não constranger quem não pode contribuir financeiramente; oração e divulgação também são participação missionária.",
      "Evitar imagens e relatos sensacionalistas sobre outros povos, tratando cada cultura com respeito e dignidade.",
      "Dar continuidade ao culto com ações concretas, para que o despertamento não termine quando o culto acaba."
    ]
  },
  {
    "id": "culto-de-jovens-e-circulo-de-oracao",
    "title": "Culto de Jovens e Círculo de Oração",
    "icon": "🙏",
    "featured": false,
    "summary": "Formatos de condução do culto da mocidade e do círculo de oração, com ordem e fervor.",
    "objective": "Orientar a condução de dois trabalhos muito presentes na vida assembleiana: o culto de jovens, voltado à edificação, ao louvor e ao evangelismo da mocidade, e o círculo de oração, dedicado à intercessão perseverante pela igreja, pelas famílias e pelos pedidos apresentados. Em ambos, o objetivo é manter ordem, reverência e espaço para a ação do Espírito Santo, formando uma geração que ora e serve.",
    "base": [
      "Eclesiastes 12:1 — Lembra-te do teu Criador nos dias da tua mocidade.",
      "1 Timóteo 4:12 — Ninguém despreze a tua mocidade; sê o exemplo dos fiéis.",
      "Atos 2:42 — Perseveravam na doutrina, na comunhão, no partir do pão e nas orações.",
      "Tiago 5:16 — A oração feita por um justo pode muito em seus efeitos.",
      "Lucas 18:1 — Importa orar sempre e nunca desfalecer."
    ],
    "preparation": [
      "Definir a escala de direção, louvor, leitura, testemunhos e pregação com antecedência, confirmando a presença de cada participante.",
      "No culto de jovens, preparar o repertório com a equipe de louvor, ensaiar e deixar letras disponíveis para toda a congregação participar.",
      "No círculo de oração, organizar a lista de pedidos com antecedência, separando o que pode ser lido em público do que deve ficar apenas entre as dirigentes.",
      "Preparar o ambiente: cadeiras em círculo quando for o costume, água, lenços e um relógio discreto para cuidar do horário.",
      "Combinar o tema e a passagem bíblica do dia, para que louvor, leitura e mensagem caminhem na mesma direção.",
      "Orientar novos participantes sobre o formato do trabalho, para que ninguém fique constrangido ou perdido durante a reunião.",
      "Reservar um tempo para aconselhamento e oração individual ao final, com pessoas maduras designadas para isso."
    ],
    "script": [
      {
        "title": "Abertura pelo dirigente",
        "text": "O dirigente ou a dirigente saúda a todos, anuncia o tema e a passagem do dia e convida a igreja a entrar no trabalho com reverência e expectativa."
      },
      {
        "title": "Oração inicial",
        "text": "Faz-se uma oração de abertura, consagrando o culto ou a reunião de oração e pedindo a direção do Espírito Santo."
      },
      {
        "title": "Louvor e adoração",
        "text": "No culto de jovens, a equipe conduz o louvor com participação de toda a igreja; no círculo de oração, cantam-se corinhos e hinos de consagração entre os momentos de oração."
      },
      {
        "title": "Leitura bíblica e breve reflexão",
        "text": "Lê-se a passagem escolhida e compartilha-se uma reflexão curta e prática, que prepare o coração para a intercessão ou para a mensagem."
      },
      {
        "title": "Testemunhos e pedidos",
        "text": "Abre-se espaço breve para testemunhos de respostas de oração e para a apresentação dos pedidos, com objetividade e sem expor intimidades."
      },
      {
        "title": "Oração intercessória dirigida",
        "text": "No círculo de oração, este é o centro do trabalho: ora-se por temas definidos, como famílias, enfermos, jovens, igreja e nação, com dirigentes conduzindo cada momento. No culto de jovens, faz-se um período de oração e consagração da mocidade."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "No culto de jovens, prega-se uma mensagem bíblica e aplicável à realidade da mocidade, com convite a Cristo e à consagração; no círculo, pode haver uma palavra breve de encorajamento."
      },
      {
        "title": "Momento de consagração e apelo",
        "text": "Convida-se quem deseja se reconciliar, se consagrar ou receber oração a se aproximar, com acompanhamento de obreiros e dirigentes."
      },
      {
        "title": "Encerramento e avisos",
        "text": "Dão-se os avisos da mocidade ou do círculo, agradece-se a presença de todos e encerra-se com oração final e bênção, respeitando o horário combinado."
      }
    ],
    "speeches": [
      {
        "title": "Abertura do culto de jovens",
        "text": "A paz do Senhor, mocidade. Que alegria ver esta casa cheia de jovens que escolheram estar na presença de Deus. A Bíblia nos diz para lembrarmos do nosso Criador nos dias da nossa mocidade, e é isso que viemos fazer: adorar, ouvir a Palavra e sair daqui mais firmes do que entramos. Participem do louvor, abram o coração e deixem Deus falar com vocês nesta noite."
      },
      {
        "title": "Abertura do círculo de oração",
        "text": "A paz do Senhor, irmãs e irmãos. Estamos reunidos mais uma vez para o trabalho que sustenta esta igreja: a oração. Temos pedidos, temos lutas, mas temos um Deus que ouve. Vamos orar com fé, com ordem e com perseverança, crendo que a oração do justo pode muito em seus efeitos."
      },
      {
        "title": "Oração de consagração da mocidade",
        "text": "Senhor, nós Te apresentamos cada jovem presente. Guarda os seus passos na escola, no trabalho e nas amizades. Livra-os das tentações, firma os seus corações na Tua Palavra e levanta entre eles pregadores, músicos, missionários e servos fiéis. Que esta geração não se envergonhe do evangelho. Em nome de Jesus, amém."
      },
      {
        "title": "Encerramento do círculo de oração",
        "text": "Irmãs, saímos daqui com a certeza de que Deus ouviu cada oração. Continuem orando em casa pelos pedidos apresentados e tragam na próxima semana os testemunhos do que o Senhor fez. Que Deus abençoe cada família representada aqui."
      }
    ],
    "hymns": [
      "\"Firme nas Promessas\" (Harpa Cristã nº 107)",
      "\"Mais Perto Quero Estar\"",
      "\"Chuvas de Graça\" (Harpa Cristã nº 1)",
      "\"Deus Velará por Ti\""
    ],
    "care": [
      "Manter a ordem sem apagar o fervor: dirigentes conduzem os momentos, evitam interrupções e cuidam do tempo de cada participação.",
      "Guardar sigilo absoluto dos pedidos delicados apresentados no círculo de oração; o que é confiado em oração não vira conversa fora da reunião.",
      "No culto de jovens, equilibrar linguagem acessível com reverência, sem transformar o culto em show ou em entretenimento.",
      "Acompanhar os jovens que se manifestam no apelo, anotando nomes e encaminhando ao discipulado e ao pastor.",
      "Evitar exposição de pessoas durante orações e testemunhos, especialmente em assuntos de família, saúde e disciplina.",
      "Valorizar as dirigentes do círculo de oração e a liderança jovem, com rodízio saudável para não sobrecarregar ninguém."
    ]
  },
  {
    "id": "formatura-da-ebd",
    "title": "Formatura da Escola Bíblica Dominical (EBD)",
    "icon": "🎓",
    "featured": false,
    "summary": "Culto de encerramento do trimestre ou ano letivo da EBD, com entrega de certificados.",
    "objective": "Celebrar a conclusão de um ciclo de ensino da Escola Bíblica Dominical, reconhecer o esforço de alunos e professores, entregar certificados e estimular a igreja a continuar crescendo no conhecimento da Palavra. A formatura valoriza o ensino sistemático das Escrituras, que é uma marca histórica das Assembleias de Deus, e desperta novos alunos para o próximo período.",
    "base": [
      "2 Timóteo 2:15 — Procura apresentar-te a Deus aprovado, que maneja bem a palavra da verdade.",
      "Oséias 4:6 — O meu povo foi destruído porque lhe faltou o conhecimento.",
      "Salmos 119:105 — Lâmpada para os meus pés é a tua palavra.",
      "Atos 17:11 — Os bereanos examinavam cada dia nas Escrituras se estas coisas eram assim.",
      "Colossenses 3:16 — A palavra de Cristo habite em vós abundantemente."
    ],
    "preparation": [
      "Fechar as listas de frequência e aproveitamento de cada classe, definindo com a superintendência os critérios para certificação e homenagens.",
      "Preparar certificados com nome completo, classe, período e assinaturas do pastor e do superintendente, conferindo a grafia de cada nome.",
      "Organizar a ordem de chamada por classes, da menor para a maior idade, e ensaiar a entrada e a permanência no púlpito ou plataforma.",
      "Combinar participações especiais: coral infantil, jogral, leitura bíblica decorada ou apresentação das classes, com ensaio prévio.",
      "Preparar lembranças simples para professores e alunos destaque, sem criar constrangimento para quem não for homenageado.",
      "Definir quem dirigirá, quem fará a oração, a leitura, a mensagem e a entrega dos certificados.",
      "Divulgar o início do próximo trimestre ou ano letivo, com classes, horários e convite a novos alunos e professores.",
      "Preparar registro fotográfico com autorização dos responsáveis, especialmente no caso de crianças e adolescentes."
    ],
    "script": [
      {
        "title": "Abertura e boas-vindas",
        "text": "O dirigente ou superintendente saúda a igreja, as famílias e os formandos, explicando o significado da formatura da EBD."
      },
      {
        "title": "Oração inicial",
        "text": "Ora-se agradecendo a Deus pelo período de ensino concluído, pelos professores e por cada aluno que perseverou."
      },
      {
        "title": "Louvor congregacional",
        "text": "Cantam-se hinos que exaltam a Palavra de Deus, com participação de toda a igreja."
      },
      {
        "title": "Leitura bíblica oficial",
        "text": "Lê-se uma passagem sobre o valor das Escrituras, como Salmos 119:97-105 ou 2 Timóteo 2:15, podendo ser feita por um aluno formando."
      },
      {
        "title": "Apresentação das classes",
        "text": "Cada classe é apresentada com seu professor, e podem ocorrer participações breves, como versículos decorados e cânticos das crianças."
      },
      {
        "title": "Palavra do superintendente",
        "text": "O superintendente apresenta um breve relatório do período: número de alunos, classes, professores e principais conquistas, agradecendo a todos."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pastor ou pregador convidado ministra uma mensagem sobre o crescimento no conhecimento de Deus, incentivando a constância na EBD."
      },
      {
        "title": "Entrega dos certificados",
        "text": "Chamam-se os formandos por classe, entregam-se os certificados com ordem e alegria, e homenageiam-se professores e alunos destaque."
      },
      {
        "title": "Oração pelos formandos",
        "text": "Ora-se por alunos e professores, pedindo que o ensino recebido produza fruto na vida prática e que novos obreiros sejam levantados."
      },
      {
        "title": "Encerramento e convite",
        "text": "Anuncia-se o próximo período da EBD, convidam-se novos alunos e professores, e encerra-se com oração final e bênção."
      }
    ],
    "speeches": [
      {
        "title": "Fala de abertura do superintendente",
        "text": "A paz do Senhor a todos. Hoje celebramos muito mais do que a entrega de certificados: celebramos vidas que decidiram crescer no conhecimento da Palavra de Deus. Cada domingo de aula, cada lição estudada e cada versículo decorado é um investimento eterno. Parabéns a cada aluno, a cada professor e a cada família que valorizou a Escola Bíblica Dominical."
      },
      {
        "title": "Palavra aos formandos",
        "text": "Formandos, o certificado que vocês recebem hoje não é o fim, é um marco no caminho. A Bíblia nos manda crescer na graça e no conhecimento do nosso Senhor Jesus Cristo. Continuem estudando, tragam um amigo para a próxima classe e, quem sabe, alguns de vocês em breve estarão do outro lado, ensinando como professores. Que Deus abençoe cada um."
      },
      {
        "title": "Oração pelos alunos e professores",
        "text": "Senhor, agradecemos por cada professor que preparou lições, orou pelos alunos e ensinou com dedicação. Abençoa cada formando, guarda a Tua Palavra no coração deles e faz frutificar tudo o que foi semeado. Levanta novos professores e novos alunos para o próximo período. Em nome de Jesus, amém."
      }
    ],
    "hymns": [
      "\"A Palavra de Deus\"",
      "\"Firme nas Promessas\" (Harpa Cristã nº 107)",
      "\"Vencendo Vem Jesus\"",
      "\"Brilha no Meio do Teu Viver\""
    ],
    "care": [
      "Conferir nomes e dados dos certificados com antecedência, evitando erros que constrangem o aluno diante da igreja.",
      "Reconhecer o esforço de todos, sem transformar a formatura em competição; homenagens devem incentivar, e não humilhar.",
      "Cuidar das crianças durante a cerimônia, com professores acompanhando cada classe e tempo de espera reduzido.",
      "Não expor notas ou faltas publicamente; critérios de certificação devem ser claros antes, e não motivo de vergonha no dia.",
      "Valorizar os professores com gratidão sincera, lembrando que o ensino da EBD é um ministério voluntário e exigente.",
      "Aproveitar o momento para matricular novos alunos e recrutar professores, dando continuidade ao trabalho."
    ]
  },
  {
    "id": "culto-de-despedida",
    "title": "Culto de Despedida",
    "icon": "👋",
    "featured": false,
    "summary": "Culto de gratidão e envio de obreiro ou família que se muda ou é transferida.",
    "objective": "Agradecer a Deus pela vida e pelo serviço de um obreiro, de uma família ou de um irmão que se muda de cidade ou é transferido para outra congregação, honrar a sua trajetória entre nós e enviá-lo com oração, bênção e palavras de encorajamento. É um momento de gratidão e de confiança de que Deus continua conduzindo os passos de quem parte e cuidando da igreja que fica.",
    "base": [
      "Números 6:24-26 — O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti.",
      "Atos 20:32 — Agora vos encomendo a Deus e à palavra da sua graça.",
      "Josué 1:9 — Sê forte e corajoso; o Senhor teu Deus é contigo por onde quer que andares.",
      "Romanos 15:13 — O Deus de esperança vos encha de todo o gozo e paz em crença.",
      "Salmos 121:8 — O Senhor guardará a tua saída e a tua entrada, desde agora e para sempre."
    ],
    "preparation": [
      "Confirmar com a família ou obreiro a data da mudança ou transferência e o desejo de realizar o culto, respeitando a sua vontade e o seu momento emocional.",
      "Preparar um breve histórico do serviço prestado na congregação, com datas e funções, conferindo as informações com a secretaria da igreja.",
      "Combinar homenagens simples: placa, lembrança, carta de recomendação ou de transferência, conforme o costume da denominação e do campo.",
      "Convidar irmãos que conviveram de perto para uma palavra breve de gratidão, orientando sobre o tempo de cada fala.",
      "Preparar fotos ou apresentação da trajetória, apenas com autorização da família, testando os equipamentos antes do culto.",
      "Organizar quem assumirá as funções deixadas vagas, para anunciar com tranquilidade e não gerar insegurança na igreja.",
      "Se houver carta de transferência, prepará-la assinada pelo pastor, para ser entregue no culto ou encaminhada à nova igreja."
    ],
    "script": [
      {
        "title": "Abertura e motivo do culto",
        "text": "O dirigente saúda a igreja e apresenta o motivo da reunião: agradecer e enviar com bênção quem está de partida."
      },
      {
        "title": "Oração inicial",
        "text": "Ora-se agradecendo a Deus pelo tempo de convivência e pedindo consolo e direção para a família e para a congregação."
      },
      {
        "title": "Louvor congregacional",
        "text": "Cantam-se hinos de confiança e cuidado de Deus, que expressem gratidão e esperança diante da nova etapa."
      },
      {
        "title": "Leitura bíblica oficial",
        "text": "Lê-se uma passagem de bênção e envio, como Números 6:24-26 ou Salmos 121, com a família homenageada em destaque."
      },
      {
        "title": "Histórico e homenagens",
        "text": "Apresenta-se um breve resumo do serviço prestado e entregam-se lembranças, placa ou carta, com palavras de gratidão da liderança e dos departamentos."
      },
      {
        "title": "Palavra de quem se despede",
        "text": "O obreiro ou representante da família tem a oportunidade de agradecer, compartilhar uma palavra breve e se despedir da igreja."
      },
      {
        "title": "Mensagem da Palavra",
        "text": "O pastor ministra uma mensagem sobre os tempos de Deus, a fidelidade no serviço e a confiança de que o Senhor conduz cada etapa da vida."
      },
      {
        "title": "Oração de envio",
        "text": "A liderança impõe as mãos sobre a família, conforme o costume local, orando pela viagem, pela nova casa, pelo novo trabalho e pela nova igreja."
      },
      {
        "title": "Encerramento e confraternização",
        "text": "Encerra-se com a bênção apostólica e, havendo possibilidade, um momento de abraços e confraternização com a família."
      }
    ],
    "speeches": [
      {
        "title": "Fala de abertura do dirigente",
        "text": "A paz do Senhor, igreja. Hoje o nosso coração está dividido entre a saudade e a gratidão. Saudade, porque vamos sentir falta de quem parte; gratidão, porque Deus nos permitiu caminhar juntos até aqui. Este culto não é um adeus definitivo, é um envio com bênção, crendo que o mesmo Deus que os trouxe até nós continuará guiando os seus passos."
      },
      {
        "title": "Palavra de gratidão da liderança",
        "text": "Em nome desta congregação, queremos agradecer pelo serviço, pela dedicação e pelo exemplo que vocês deixaram entre nós. Cada culto, cada visita, cada oração e cada gesto de amor ficarão na nossa memória. Vocês não estão saindo do nosso coração; estão apenas mudando de endereço. Esta casa continuará sendo a casa de vocês."
      },
      {
        "title": "Oração de envio",
        "text": "Senhor, nós Te apresentamos esta família que se despede de nós. Guarda a viagem, prepara a nova morada, abre portas de trabalho e conduz a uma igreja onde possam continuar servindo e crescendo. Consola os corações saudosos, tanto os deles quanto os nossos, e confirma a Tua promessa: o Senhor guardará a saída e a entrada, desde agora e para sempre. Em nome de Jesus, amém."
      }
    ],
    "hymns": [
      "\"Deus Velará por Ti\"",
      "\"Mais Perto Quero Estar\"",
      "\"Firme nas Promessas\" (Harpa Cristã nº 107)",
      "\"Guia-me Sempre, Meu Senhor\""
    ],
    "care": [
      "Respeitar o momento emocional da família, sem forçar falas longas ou exposições que aumentem a dor da despedida.",
      "Não usar o culto para resolver pendências, cobranças ou desentendimentos; assuntos administrativos devem ser tratados antes, em particular.",
      "Evitar comparações e comentários sobre quem assumirá as funções, valorizando tanto quem parte quanto quem fica.",
      "Entregar carta de transferência ou recomendação quando for o caso, facilitando a integração da família na nova igreja.",
      "Manter contato após a mudança, com mensagens e orações, mostrando que o vínculo cristão não termina com a distância.",
      "Se a transferência envolver disciplina ou situação delicada, conduzir tudo com discrição e orientação do pastor, sem expor detalhes à congregação."
    ]
  },
  {
    "id": "uncao-de-enfermos-e-visita-hospital",
    "title": "Unção de Enfermos e Visita a Hospital",
    "icon": "🕊️",
    "featured": false,
    "summary": "Ministração da unção com óleo e visita pastoral ao enfermo, com fé, ordem e respeito.",
    "objective": "Cumprir a orientação bíblica de orar pelos enfermos com unção de óleo, levando consolo, fé e a presença da igreja a quem sofre, seja em casa, no templo ou no hospital. A ministração deve unir confiança no poder de Deus, respeito ao tratamento médico e sensibilidade pastoral, sem transformar a oração em espetáculo nem em promessa humana de cura.",
    "base": [
      "Tiago 5:14-16 — Chame os presbíteros da igreja, orem sobre ele, ungindo-o com óleo em nome do Senhor.",
      "Marcos 6:13 — Ungiam muitos enfermos com óleo e os curavam.",
      "Isaías 53:4-5 — Pelas suas pisaduras fomos sarados.",
      "Salmos 41:3 — O Senhor o sustentará no leito da enfermidade.",
      "Mateus 25:36 — Estive enfermo, e visitastes-me."
    ],
    "preparation": [
      "Combinar a visita com a família e, no hospital, respeitar rigorosamente as regras da instituição, os horários de visita e o limite de visitantes por leito.",
      "Higienizar as mãos antes e depois da visita, usar máscara ou outros itens quando exigidos e não visitar se estiver gripado ou com sintomas.",
      "Levar apenas o necessário: Bíblia, óleo de unção em recipiente limpo e discreto e, se permitido, uma lembrança simples para o enfermo.",
      "Informar-se antes sobre o estado do paciente com a família, para não fazer perguntas constrangedoras nem prolongar a visita além do suportável.",
      "Definir quem conduzirá a oração e quem fará a unção, preferencialmente pastor, presbíteros ou obreiros designados, conforme Tiago 5.",
      "Respeitar a privacidade do paciente e dos demais internados, falando baixo, sem fotografar e sem divulgar diagnósticos sem autorização.",
      "Não prometer cura, prazos ou resultados em nome de Deus, nem orientar a suspensão de medicamentos ou tratamentos.",
      "Preparar uma palavra bíblica breve de consolo e uma oração objetiva, adequadas ao cansaço e à condição do enfermo."
    ],
    "script": [
      {
        "title": "Chegada e apresentação",
        "text": "Ao chegar, cumprimentam-se o enfermo e os familiares com carinho, apresenta-se quem veio em nome da igreja e pergunta-se como ele está se sentindo."
      },
      {
        "title": "Escuta acolhedora",
        "text": "Ouve-se o enfermo e a família com atenção, sem interromper e sem minimizar a dor, demonstrando que a igreja se importa."
      },
      {
        "title": "Leitura bíblica breve",
        "text": "Lê-se uma passagem curta de consolo e fé, como Salmos 41:1-3 ou Tiago 5:14-16, em voz calma e audível."
      },
      {
        "title": "Palavra de encorajamento",
        "text": "Compartilha-se uma reflexão breve sobre o cuidado de Deus, reforçando a confiança no Senhor e a importância de seguir o tratamento médico."
      },
      {
        "title": "Confissão e reconciliação, se houver desejo",
        "text": "Se o enfermo manifestar desejo de confessar pecados ou se reconciliar com alguém, ouve-se com sigilo absoluto e ora-se por ele, conforme Tiago 5:16."
      },
      {
        "title": "Unção com óleo e oração da fé",
        "text": "Com a permissão do enfermo, unge-se a testa com um pouco de óleo, impondo as mãos com delicadeza, enquanto os obreiros oram em nome do Senhor pela restauração e pelo consolo."
      },
      {
        "title": "Oração pela família e pela equipe de saúde",
        "text": "Ora-se também pelos familiares, que muitas vezes estão exaustos, e pelos médicos e profissionais que cuidam do paciente."
      },
      {
        "title": "Despedida e continuidade do cuidado",
        "text": "Despede-se com uma palavra de bênção, informa-se que a igreja continuará orando e combina-se a próxima visita ou contato com a família."
      }
    ],
    "speeches": [
      {
        "title": "Palavra de chegada ao enfermo",
        "text": "A paz do Senhor, meu irmão. Viemos em nome da igreja para estar um pouco com você, ouvir a Palavra de Deus e orar juntos. Sabemos que não é fácil passar por este momento, mas queremos que você saiba que não está sozinho: a igreja está orando por você e Deus está cuidando de cada detalhe."
      },
      {
        "title": "Oração com unção de óleo",
        "text": "Senhor nosso Deus, em obediência à Tua Palavra, ungimos o Teu servo com óleo em nome de Jesus e levantamos a oração da fé. Tu conheces esta enfermidade e conheces também o coração dele. Pedimos a Tua intervenção, o alívio da dor, a restauração das forças e a paz que excede todo entendimento. Abençoa os médicos, os remédios e cada cuidado recebido. Seja feita a Tua vontade, que é boa, perfeita e agradável. Em nome de Jesus, amém."
      },
      {
        "title": "Oração pela família",
        "text": "Senhor, fortalece esta família que tem acompanhado, vigiado e chorado junto. Renova as forças de quem está cansado, supre cada necessidade e guarda o coração de todos na Tua paz. Que eles sintam o Teu cuidado em cada dia desta caminhada. Em nome de Jesus, amém."
      }
    ],
    "hymns": [
      "\"Mais Perto Quero Estar\"",
      "\"Deus Velará por Ti\"",
      "\"Firme nas Promessas\" (Harpa Cristã nº 107)",
      "\"Sossegai\""
    ],
    "care": [
      "Nunca prometer cura nem atribuir a enfermidade à falta de fé do paciente; a oração confia em Deus sem julgar quem sofre.",
      "Jamais orientar a interrupção de medicamentos ou tratamentos; fé e medicina caminham juntas, e Deus também usa os profissionais de saúde.",
      "Respeitar as regras do hospital, os horários, o silêncio e a privacidade dos outros pacientes, sem cultos longos ou barulhentos no leito.",
      "Cuidar da higiene das mãos e dos itens levados, e evitar visitas quando o visitante estiver doente.",
      "Guardar sigilo sobre diagnósticos, confissões e assuntos de família ouvidos durante a visita.",
      "Manter o acompanhamento após a visita, com novas visitas, ligações e ajuda prática à família, e não apenas uma oração isolada."
    ]
  }
];
