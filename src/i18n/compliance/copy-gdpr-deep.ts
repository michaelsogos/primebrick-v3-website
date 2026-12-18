/**
 * GDPR section deep copy — the canonized content of the pilot (user verdict:
 * "LA TROVO STUPENDA"), extracted from the preview scaffolding into the
 * definitive i18n module, all six languages. Consumed by the compliance
 * proof components inside the privacy sector page.
 */
import type { LangCode } from '../translations';

export interface GdprDeepCopy {
  regBadge: string;
  tagline: string;
  intro: string;
  coverage: {
    title: string;
    subtitle: string;
    chapters: { range: string; name: string; detail: string }[];
    scopeNote: string;
  };
  art32: {
    title: string;
    whatLabel: string;
    what: string;
    howLabel: string;
    how: string;
    caption: string;
  };
  art17: {
    title: string;
    whatLabel: string;
    what: string;
    howLabel: string;
    how: string;
    honestyLabel: string;
    honesty: string;
  };
}

const en: GdprDeepCopy = {
  regBadge: 'GDPR · Regulation (EU) 2016/679',
  tagline: 'The obligations are yours. The machinery is built-in.',
  intro:
    'Article by article: what the regulation demands from whoever processes personal data — and what PrimeBrick puts in your hands to satisfy it. No certification promises: mechanisms you can verify.',
  coverage: {
    title: 'The regulation map',
    subtitle:
      'The GDPR has 99 articles. Not all of them concern the product: this map shows which obligations touch whoever builds and operates the platform — and why the rest is honestly out of scope.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Principles',
        detail: 'Art. 5 principles · Art. 6 lawfulness · Art. 7 consent — minimisation, storage limitation, security as a founding principle.',
      },
      {
        range: 'Art. 12–23',
        name: 'Data subject rights',
        detail: 'Art. 15 access · Art. 16 rectification · Art. 17 erasure · Art. 20 portability — every right is a technical obligation for whoever processes the data.',
      },
      {
        range: 'Art. 24–43',
        name: 'Controller & processor obligations',
        detail: 'Art. 25 by design · Art. 30 records · Art. 32 security · Art. 33 breach notification · Art. 35 impact assessment — the technical core of the regulation.',
      },
      {
        range: 'Art. 44–50',
        name: 'International transfers',
        detail: 'Where data may physically live — residency is a deployment decision, not a legal clause.',
      },
    ],
    scopeNote:
      'Art. 51–99 — supervisory authorities, penalties, remedies: they govern states and authorities, not products. Out of scope here, honestly.',
  },
  art32: {
    title: 'Security of processing',
    whatLabel: 'What the law demands',
    what: 'The most technical article of the regulation. It does not prescribe products or vendors: it demands an outcome — personal data protected with measures appropriate to the risk — and the first measure it names is encryption.',
    howLabel: 'How the platform answers',
    how: 'In PrimeBrick encryption is not a task someone must remember. A field declared @FieldSecured is encrypted per record before it touches storage — the plaintext never exists outside the application memory. The database holds ciphertext. Every replica holds ciphertext. Every backup file your operators produce: ciphertext. The keys live in the vault, not next to the data.',
    caption: 'You run the backups. Construction decides what they contain.',
  },
  art17: {
    title: 'Right to erasure',
    whatLabel: 'What the law demands',
    what: 'A data subject can demand the erasure of their data — and erasure means everywhere: removing the row from the database is not enough if readable copies survive inside backups that already exist and cannot be edited.',
    howLabel: 'How the platform answers',
    how: 'Crypto-erasure: secured fields are encrypted per record with keys held in the vault. Destroying the key makes the ciphertext unrecoverable everywhere at once — in the record, in the replicas, inside every backup — without touching a single file. The backup stays where it is: it simply no longer contains anything readable.',
    honestyLabel: 'Where we are',
    honesty: 'This mechanism is real and verifiable today. The request-handling workflow around it — intake, identity verification, orchestration — is in active development: when it ships, this page will show it.',
  },
};

const it: GdprDeepCopy = {
  regBadge: 'GDPR · Regolamento (UE) 2016/679',
  tagline: 'Gli obblighi sono tuoi. I meccanismi sono dentro per costruzione.',
  intro:
    'Articolo per articolo: cosa il regolamento chiede a chi tratta dati personali — e cosa PrimeBrick ti mette in mano per soddisfarlo. Nessuna promessa di certificazione: meccanismi che puoi verificare.',
  coverage: {
    title: 'La mappa del regolamento',
    subtitle:
      'Il GDPR ha 99 articoli. Non tutti riguardano il prodotto: questa mappa mostra quali obblighi toccano chi costruisce e opera la piattaforma — e perché il resto è onestamente fuori scope.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Principi',
        detail: 'Art. 5 principi · Art. 6 liceità · Art. 7 consenso — minimizzazione, limitazione della conservazione, sicurezza come principio fondante.',
      },
      {
        range: 'Art. 12–23',
        name: 'Diritti degli interessati',
        detail: 'Art. 15 accesso · Art. 16 rettifica · Art. 17 cancellazione · Art. 20 portabilità — ogni diritto è un obbligo tecnico per chi tratta i dati.',
      },
      {
        range: 'Art. 24–43',
        name: 'Obblighi di titolare e responsabile',
        detail: 'Art. 25 by design · Art. 30 registro · Art. 32 sicurezza · Art. 33 notifica violazioni · Art. 35 valutazione d’impatto — il cuore tecnico del regolamento.',
      },
      {
        range: 'Art. 44–50',
        name: 'Trasferimenti internazionali',
        detail: 'Dove possono vivere fisicamente i dati — la residenza è una decisione di deployment, non una clausola legale.',
      },
    ],
    scopeNote:
      'Art. 51–99 — autorità di controllo, sanzioni, ricorsi: governano stati e garanti, non prodotti. Fuori scope qui, onestamente.',
  },
  art32: {
    title: 'Sicurezza del trattamento',
    whatLabel: 'Cosa chiede la legge',
    what: "L'articolo più tecnico del regolamento. Non prescrive prodotti né fornitori: chiede un risultato — dati personali protetti con misure adeguate al rischio — e la prima misura che nomina è la cifratura.",
    howLabel: 'Come risponde la piattaforma',
    how: "In PrimeBrick la cifratura non è un compito che qualcuno deve ricordare. Un campo dichiarato @FieldSecured viene cifrato per record prima di toccare lo storage — il plaintext non esiste mai fuori dalla memoria dell'applicazione. Il database contiene ciphertext. Ogni replica contiene ciphertext. Ogni file di backup prodotto dai tuoi operatori: ciphertext. Le chiavi vivono nel vault, non accanto ai dati.",
    caption: 'I backup li gestisci tu. La costruzione decide cosa contengono.',
  },
  art17: {
    title: 'Diritto alla cancellazione',
    whatLabel: 'Cosa chiede la legge',
    what: "L'interessato può chiedere la cancellazione dei suoi dati — e cancellazione significa ovunque: non basta rimuovere la riga dal database se copie leggibili restano dentro backup che esistono già e non si possono modificare.",
    howLabel: 'Come risponde la piattaforma',
    how: "Crypto-erasure: i campi secured sono cifrati per record con chiavi custodite nel vault. Distruggendo la chiave, il ciphertext diventa irrecuperabile ovunque in un colpo solo — nel record, nelle repliche, dentro ogni backup — senza toccare un solo file. Il backup resta dov'è: semplicemente non contiene più nulla di leggibile.",
    honestyLabel: 'Dove siamo',
    honesty: "Questo meccanismo è reale e verificabile oggi. Il workflow di gestione delle richieste che gli sta intorno — raccolta, verifica dell'identità, orchestrazione — è in sviluppo attivo: quando sarà rilasciato, questa pagina lo mostrerà.",
  },
};

const de: GdprDeepCopy = {
  regBadge: 'DSGVO · Verordnung (EU) 2016/679',
  tagline: 'Die Pflichten sind deine. Die Mechanismen sind eingebaut.',
  intro:
    'Artikel für Artikel: was die Verordnung von jedem verlangt, der personenbezogene Daten verarbeitet — und was PrimeBrick dir in die Hand gibt, um sie zu erfüllen. Keine Zertifizierungsversprechen: Mechanismen, die du prüfen kannst.',
  coverage: {
    title: 'Die Landkarte der Verordnung',
    subtitle:
      'Die DSGVO hat 99 Artikel. Nicht alle betreffen das Produkt: Diese Karte zeigt, welche Pflichten diejenigen berühren, die die Plattform bauen und betreiben — und warum der Rest ehrlich außerhalb des Scopes liegt.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Grundsätze',
        detail: 'Art. 5 Grundsätze · Art. 6 Rechtmäßigkeit · Art. 7 Einwilligung — Datenminimierung, Speicherbegrenzung, Sicherheit als Fundament.',
      },
      {
        range: 'Art. 12–23',
        name: 'Rechte der betroffenen Personen',
        detail: 'Art. 15 Auskunft · Art. 16 Berichtigung · Art. 17 Löschung · Art. 20 Datenübertragbarkeit — jedes Recht ist eine technische Pflicht für den Verarbeiter.',
      },
      {
        range: 'Art. 24–43',
        name: 'Pflichten von Verantwortlichem und Auftragsverarbeiter',
        detail: 'Art. 25 Privacy by Design · Art. 30 Verzeichnis · Art. 32 Sicherheit · Art. 33 Meldung von Verletzungen · Art. 35 Folgenabschätzung — der technische Kern der Verordnung.',
      },
      {
        range: 'Art. 44–50',
        name: 'Internationale Übermittlungen',
        detail: 'Wo Daten physisch liegen dürfen — die Residenz ist eine Deployment-Entscheidung, keine Rechtsklausel.',
      },
    ],
    scopeNote:
      'Art. 51–99 — Aufsichtsbehörden, Sanktionen, Rechtsbehelfe: sie regeln Staaten und Behörden, nicht Produkte. Hier ehrlich außerhalb des Scopes.',
  },
  art32: {
    title: 'Sicherheit der Verarbeitung',
    whatLabel: 'Was das Gesetz verlangt',
    what: 'Der technischste Artikel der Verordnung. Er schreibt weder Produkte noch Anbieter vor: Er verlangt ein Ergebnis — personenbezogene Daten, geschützt mit risikoangemessenen Maßnahmen — und die erste Maßnahme, die er nennt, ist die Verschlüsselung.',
    howLabel: 'Wie die Plattform antwortet',
    how: 'In PrimeBrick ist Verschlüsselung keine Aufgabe, an die jemand denken muss. Ein als @FieldSecured deklariertes Feld wird pro Datensatz verschlüsselt, bevor es den Speicher berührt — der Klartext existiert nie außerhalb des Anwendungsspeichers. Die Datenbank enthält Ciphertext. Jede Replik enthält Ciphertext. Jede Backup-Datei, die deine Operatoren erzeugen: Ciphertext. Die Schlüssel leben im Vault, nicht neben den Daten.',
    caption: 'Die Backups betreibst du. Die Konstruktion entscheidet, was sie enthalten.',
  },
  art17: {
    title: 'Recht auf Löschung',
    whatLabel: 'Was das Gesetz verlangt',
    what: 'Die betroffene Person kann die Löschung ihrer Daten verlangen — und Löschung bedeutet überall: Es reicht nicht, die Zeile aus der Datenbank zu entfernen, wenn lesbare Kopien in Backups überleben, die bereits existieren und nicht verändert werden können.',
    howLabel: 'Wie die Plattform antwortet',
    how: 'Crypto-Erasure: Secured-Felder werden pro Datensatz mit Schlüsseln verschlüsselt, die im Vault verwahrt werden. Die Vernichtung des Schlüssels macht den Ciphertext überall auf einmal unwiederherstellbar — im Datensatz, in den Repliken, in jedem Backup — ohne eine einzige Datei anzufassen. Das Backup bleibt, wo es ist: Es enthält einfach nichts Lesbares mehr.',
    honestyLabel: 'Wo wir stehen',
    honesty: 'Dieser Mechanismus ist heute real und überprüfbar. Der Workflow der Antragabwicklung drumherum — Eingang, Identitätsprüfung, Orchestrierung — befindet sich in aktiver Entwicklung: Sobald er ausgeliefert wird, zeigt ihn diese Seite.',
  },
};

const fr: GdprDeepCopy = {
  regBadge: 'RGPD · Règlement (UE) 2016/679',
  tagline: 'Les obligations sont vôtres. Les mécanismes sont intégrés.',
  intro:
    'Article par article : ce que le règlement exige de quiconque traite des données personnelles — et ce que PrimeBrick met entre vos mains pour y répondre. Aucune promesse de certification : des mécanismes que vous pouvez vérifier.',
  coverage: {
    title: 'La carte du règlement',
    subtitle:
      'Le RGPD compte 99 articles. Tous ne concernent pas le produit : cette carte montre quelles obligations touchent celui qui construit et opère la plateforme — et pourquoi le reste est honnêtement hors scope.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Principes',
        detail: 'Art. 5 principes · Art. 6 licéité · Art. 7 consentement — minimisation, limitation de conservation, sécurité comme principe fondateur.',
      },
      {
        range: 'Art. 12–23',
        name: 'Droits des personnes concernées',
        detail: 'Art. 15 accès · Art. 16 rectification · Art. 17 effacement · Art. 20 portabilité — chaque droit est une obligation technique pour qui traite les données.',
      },
      {
        range: 'Art. 24–43',
        name: 'Obligations du responsable et du sous-traitant',
        detail: 'Art. 25 privacy by design · Art. 30 registre · Art. 32 sécurité · Art. 33 notification des violations · Art. 35 analyse d’impact — le cœur technique du règlement.',
      },
      {
        range: 'Art. 44–50',
        name: 'Transferts internationaux',
        detail: 'Où les données peuvent physiquement résider — la résidence est une décision de déploiement, pas une clause juridique.',
      },
    ],
    scopeNote:
      'Art. 51–99 — autorités de contrôle, sanctions, recours : ils régissent les États et les autorités, pas les produits. Hors scope ici, honnêtement.',
  },
  art32: {
    title: 'Sécurité du traitement',
    whatLabel: 'Ce que la loi exige',
    what: 'L’article le plus technique du règlement. Il ne prescrit ni produits ni fournisseurs : il exige un résultat — des données personnelles protégées par des mesures adaptées au risque — et la première mesure qu’il nomme est le chiffrement.',
    howLabel: 'Comment la plateforme répond',
    how: 'Dans PrimeBrick, le chiffrement n’est pas une tâche dont quelqu’un doit se souvenir. Un champ déclaré @FieldSecured est chiffré par enregistrement avant de toucher le stockage — le plaintext n’existe jamais hors de la mémoire de l’application. La base contient du ciphertext. Chaque réplique contient du ciphertext. Chaque fichier de sauvegarde produit par vos opérateurs : du ciphertext. Les clés vivent dans le vault, pas à côté des données.',
    caption: 'Les sauvegardes, c’est vous qui les gérez. La construction décide de ce qu’elles contiennent.',
  },
  art17: {
    title: 'Droit à l’effacement',
    whatLabel: 'Ce que la loi exige',
    what: 'La personne concernée peut exiger l’effacement de ses données — et effacement signifie partout : supprimer la ligne de la base ne suffit pas si des copies lisibles survivent dans des sauvegardes qui existent déjà et ne peuvent être modifiées.',
    howLabel: 'Comment la plateforme répond',
    how: 'Crypto-erasure : les champs secured sont chiffrés par enregistrement avec des clés gardées dans le vault. Détruire la clé rend le ciphertext irrécupérable partout en un seul coup — dans l’enregistrement, dans les répliques, dans chaque sauvegarde — sans toucher un seul fichier. La sauvegarde reste où elle est : elle ne contient simplement plus rien de lisible.',
    honestyLabel: 'Où nous en sommes',
    honesty: 'Ce mécanisme est réel et vérifiable aujourd’hui. Le workflow de traitement des demandes autour — collecte, vérification d’identité, orchestration — est en cours de développement actif : quand il sera livré, cette page le montrera.',
  },
};

const es: GdprDeepCopy = {
  regBadge: 'RGPD · Reglamento (UE) 2016/679',
  tagline: 'Las obligaciones son tuyas. Los mecanismos están integrados.',
  intro:
    'Artículo por artículo: lo que el reglamento exige a quien trata datos personales — y lo que PrimeBrick pone en tus manos para cumplirlo. Ninguna promesa de certificación: mecanismos que puedes verificar.',
  coverage: {
    title: 'El mapa del reglamento',
    subtitle:
      'El RGPD tiene 99 artículos. No todos conciernen al producto: este mapa muestra qué obligaciones tocan a quien construye y opera la plataforma — y por qué el resto está honestamente fuera de alcance.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Principios',
        detail: 'Art. 5 principios · Art. 6 licitud · Art. 7 consentimiento — minimización, limitación de conservación, seguridad como principio fundacional.',
      },
      {
        range: 'Art. 12–23',
        name: 'Derechos de los interesados',
        detail: 'Art. 15 acceso · Art. 16 rectificación · Art. 17 supresión · Art. 20 portabilidad — cada derecho es una obligación técnica para quien trata los datos.',
      },
      {
        range: 'Art. 24–43',
        name: 'Obligaciones del responsable y del encargado',
        detail: 'Art. 25 desde el diseño · Art. 30 registro · Art. 32 seguridad · Art. 33 notificación de brechas · Art. 35 evaluación de impacto — el núcleo técnico del reglamento.',
      },
      {
        range: 'Art. 44–50',
        name: 'Transferencias internacionales',
        detail: 'Dónde pueden residir físicamente los datos — la residencia es una decisión de despliegue, no una cláusula legal.',
      },
    ],
    scopeNote:
      'Art. 51–99 — autoridades de control, sanciones, recursos: gobiernan estados y autoridades, no productos. Fuera de alcance aquí, honestamente.',
  },
  art32: {
    title: 'Seguridad del tratamiento',
    whatLabel: 'Lo que exige la ley',
    what: 'El artículo más técnico del reglamento. No prescribe productos ni proveedores: exige un resultado — datos personales protegidos con medidas adecuadas al riesgo — y la primera medida que nombra es el cifrado.',
    howLabel: 'Cómo responde la plataforma',
    how: 'En PrimeBrick el cifrado no es una tarea que alguien deba recordar. Un campo declarado @FieldSecured se cifra por registro antes de tocar el almacenamiento — el plaintext nunca existe fuera de la memoria de la aplicación. La base de datos contiene ciphertext. Cada réplica contiene ciphertext. Cada archivo de backup que producen tus operadores: ciphertext. Las claves viven en el vault, no junto a los datos.',
    caption: 'Los backups los gestionas tú. La construcción decide lo que contienen.',
  },
  art17: {
    title: 'Derecho de supresión',
    whatLabel: 'Lo que exige la ley',
    what: 'El interesado puede exigir la supresión de sus datos — y supresión significa en todas partes: no basta con eliminar la fila de la base de datos si copias legibles sobreviven en backups que ya existen y no se pueden modificar.',
    howLabel: 'Cómo responde la plataforma',
    how: 'Crypto-erasure: los campos secured se cifran por registro con claves custodiadas en el vault. Destruir la clave hace que el ciphertext sea irrecuperable en todas partes de una vez — en el registro, en las réplicas, dentro de cada backup — sin tocar un solo archivo. El backup permanece donde está: simplemente ya no contiene nada legible.',
    honestyLabel: 'Dónde estamos',
    honesty: 'Este mecanismo es real y verificable hoy. El workflow de gestión de solicitudes que lo rodea — recepción, verificación de identidad, orquestación — está en desarrollo activo: cuando se lance, esta página lo mostrará.',
  },
};

const pt: GdprDeepCopy = {
  regBadge: 'RGPD · Regulamento (UE) 2016/679',
  tagline: 'As obrigações são tuas. Os mecanismos estão integrados.',
  intro:
    'Artigo por artigo: o que o regulamento exige de quem trata dados pessoais — e o que a PrimeBrick coloca nas tuas mãos para o cumprir. Nenhuma promessa de certificação: mecanismos que podes verificar.',
  coverage: {
    title: 'O mapa do regulamento',
    subtitle:
      'O RGPD tem 99 artigos. Nem todos dizem respeito ao produto: este mapa mostra quais obrigações tocam em quem constrói e opera a plataforma — e porque o resto está honestamente fora de âmbito.',
    chapters: [
      {
        range: 'Art. 5–11',
        name: 'Princípios',
        detail: 'Art. 5 princípios · Art. 6 licitude · Art. 7 consentimento — minimização, limitação da conservação, segurança como princípio fundador.',
      },
      {
        range: 'Art. 12–23',
        name: 'Direitos dos titulares',
        detail: 'Art. 15 acesso · Art. 16 retificação · Art. 17 apagamento · Art. 20 portabilidade — cada direito é uma obrigação técnica para quem trata os dados.',
      },
      {
        range: 'Art. 24–43',
        name: 'Obrigações do responsável e do subcontratante',
        detail: 'Art. 25 desde a conceção · Art. 30 registo · Art. 32 segurança · Art. 33 notificação de violações · Art. 35 avaliação de impacto — o núcleo técnico do regulamento.',
      },
      {
        range: 'Art. 44–50',
        name: 'Transferências internacionais',
        detail: 'Onde os dados podem residir fisicamente — a residência é uma decisão de deployment, não uma cláusula legal.',
      },
    ],
    scopeNote:
      'Art. 51–99 — autoridades de controlo, sanções, recursos: governam estados e autoridades, não produtos. Fora de âmbito aqui, honestamente.',
  },
  art32: {
    title: 'Segurança do tratamento',
    whatLabel: 'O que a lei exige',
    what: 'O artigo mais técnico do regulamento. Não prescreve produtos nem fornecedores: exige um resultado — dados pessoais protegidos com medidas adequadas ao risco — e a primeira medida que nomeia é a cifragem.',
    howLabel: 'Como a plataforma responde',
    how: 'Na PrimeBrick a cifragem não é uma tarefa de que alguém se deva lembrar. Um campo declarado @FieldSecured é cifrado por registo antes de tocar no armazenamento — o plaintext nunca existe fora da memória da aplicação. A base de dados contém ciphertext. Cada réplica contém ciphertext. Cada ficheiro de backup produzido pelos teus operadores: ciphertext. As chaves vivem no vault, não ao lado dos dados.',
    caption: 'Os backups são geridos por ti. A construção decide o que eles contêm.',
  },
  art17: {
    title: 'Direito ao apagamento',
    whatLabel: 'O que a lei exige',
    what: 'O titular pode exigir o apagamento dos seus dados — e apagamento significa em todo o lado: não basta remover a linha da base de dados se cópias legíveis sobrevivem em backups que já existem e não podem ser modificados.',
    howLabel: 'Como a plataforma responde',
    how: 'Crypto-erasure: os campos secured são cifrados por registo com chaves guardadas no vault. Destruir a chave torna o ciphertext irrecuperável em todo o lado de uma só vez — no registo, nas réplicas, dentro de cada backup — sem tocar num único ficheiro. O backup fica onde está: simplesmente já não contém nada legível.',
    honestyLabel: 'Onde estamos',
    honesty: 'Este mecanismo é real e verificável hoje. O workflow de gestão de pedidos à sua volta — receção, verificação de identidade, orquestração — está em desenvolvimento ativo: quando for lançado, esta página mostrá-lo-á.',
  },
};

const all: Record<LangCode, GdprDeepCopy> = { en, it, de, es, pt, fr };

export function getGdprDeepCopy(lang: LangCode): GdprDeepCopy {
  return all[lang] ?? en;
}
