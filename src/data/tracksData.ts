import type { TrackItem } from "./types.ts";

export const TRACKS_DATA: TrackItem[] = [
  {
    id: "perotin-viderunt",
    number: 1,
    eraId: "medioevo",
    eraLabel: "Medioevo",
    composer: "Pérotin",
    title: "Viderunt omnes (Magnus Liber)",
    excerpt: "Intero brano",
    durationLabel: "~11 min",
    durationSeconds: 660,
    yearLabel: "ca. 1198",
    youtubeVideoId: "X6SQ4d-VCxs",
    youtubeQuery: "Perotin Viderunt omnes Hilliard Ensemble",
    spotifyQuery: "Perotin Viderunt omnes",
    listeningFocus:
      "Distingui la voce inferiore, che sostiene lunghissime note gravi tratte dal canto gregoriano, dalle voci superiori che intrecciano melodie vivaci e indipendenti scandite dai primi modi ritmici.",
    timestamps: [
      {
        id: "perotin-1",
        timeLabel: "0:00 – 1:30",
        seconds: 0,
        title: "Bordone gregoriano e modi ritmici",
        description:
          "Contrasto tra voci gravi su lunghe note immobili gregoriane (bordoni/tenor) e tre voci acute con melodie rapide in ritmo ternario saltellante (modi ritmici).",
      },
      {
        id: "perotin-2",
        timeLabel: "1:30 – fine",
        seconds: 90,
        title: "Nascita della polifonia a 4 voci",
        description:
          "Intreccio contrappuntistico continuo delle voci superiori tra dissonanze pungenti e consonanze cristalline: nascita della polifonia a 4 voci.",
      },
    ],
    technicalTags: ["polifonia", "organum", "modi-ritmici", "contrappunto"],
  },
  {
    id: "dufay-se-la-face",
    number: 2,
    eraId: "rinascimento",
    eraLabel: "Rinascimento",
    composer: "Guillaume Dufay",
    title: "Se la face ay pale (Chanson)",
    excerpt: "Versione a 3 voci",
    durationLabel: "~3 min",
    durationSeconds: 180,
    yearLabel: "ca. 1450",
    youtubeVideoId: "kK_inazbdkM",
    youtubeQuery: "Guillaume Dufay Se la face ay pale 3 voices",
    spotifyQuery: "Guillaume Dufay Se la face ay pale",
    listeningFocus:
      "Cogli la morbidezza dell'intervallo di terza (contenance anglaise): osserva come le voci non si scontrino più in modo spigoloso, ma si fondano in un flusso armonico omogeneo ed elegante.",
    timestamps: [
      {
        id: "dufay-1",
        timeLabel: "0:00 – 1:30",
        seconds: 0,
        title: "Morbidezza della contenance anglaise",
        description:
          "Morbidezza armonica: spariscono gli spigoli medievali grazie all'uso sistematico dell'intervallo di terza (contenance anglaise).",
      },
      {
        id: "dufay-2",
        timeLabel: "1:30 – fine",
        seconds: 90,
        title: "Dialogo dell'Umanesimo borgognone",
        description:
          "Equilibrio tra le voci in un dialogo elegante e cantabile tipico dell'Umanesimo borgognone.",
      },
    ],
    technicalTags: ["contenance-anglaise", "chanson", "polifonia"],
  },
  {
    id: "bach-suite-1",
    number: 3,
    eraId: "barocco",
    eraLabel: "Barocco",
    composer: "J.S. Bach",
    title: "Suite per violoncello solo n. 1 in Sol maggiore, BWV 1007",
    excerpt: "I. Prélude",
    durationLabel: "~2:30 min",
    durationSeconds: 150,
    yearLabel: "ca. 1720",
    youtubeVideoId: "eKbrty2x8rM",
    youtubeQuery: "Bach Cello Suite No 1 Prelude BWV 1007",
    spotifyQuery: "Bach Cello Suite 1 BWV 1007 Prelude",
    listeningFocus:
      "Concentrati su come uno strumento monodico (che suona una nota alla volta) riesca a suggerire un'intera impalcatura armonica, accompagnandoti da una tonalità stabile verso regioni lontane prima di tornare a casa.",
    timestamps: [
      {
        id: "bach-1",
        timeLabel: "0:00 – 0:45",
        seconds: 0,
        title: "Polifonia implicita su tre livelli",
        description:
          "Polifonia implicita: attraverso arpeggi continui di una nota alla volta, il violoncello crea tre livelli distinti (basso, armonia centrale, melodia acuta).",
      },
      {
        id: "bach-2",
        timeLabel: "1:30 – 2:05",
        seconds: 90,
        title: "Tensione armonica e sospensione",
        description:
          "Tensione armonica crescente attraverso modulazioni fino a una nota acuta tenuta in sospensione prima della risoluzione finale.",
      },
    ],
    technicalTags: ["polifonia-implicita", "modulazione", "contrappunto", "fuga"],
  },
  {
    id: "mozart-k545",
    number: 4,
    eraId: "classico",
    eraLabel: "Periodo Classico",
    composer: "W.A. Mozart",
    title: "Sonata per pianoforte n. 16 in Do maggiore, K 545",
    excerpt: "I. Allegro",
    durationLabel: "~4 min",
    durationSeconds: 240,
    yearLabel: "1788",
    youtubeVideoId: "yDgqkvq9E58",
    youtubeQuery: "Mozart Piano Sonata No 16 C Major K 545 I Allegro",
    spotifyQuery: "Mozart Piano Sonata K 545 Allegro",
    listeningFocus:
      "Focalizza l'attenzione sulla mano sinistra del pianista: nota come l'accompagnamento regolare crei propulsione ritmica e trasparenza, lasciando brillare la melodia cantabile della mano destra.",
    timestamps: [
      {
        id: "mozart-1",
        timeLabel: "0:00 – 0:45",
        seconds: 0,
        title: "Esposizione: Basso Alberti e canto",
        description:
          "Esposizione: la mano sinistra esegue un accompagnamento regolare (basso Alberti) mentre la destra canta con naturalezza operistica.",
      },
      {
        id: "mozart-2",
        timeLabel: "0:45 – 1:45",
        seconds: 45,
        title: "Sviluppo: clima inquieto",
        description:
          "Sviluppo: clima inquieto, passaggio in tonalità minori e frammentazione dei temi.",
      },
      {
        id: "mozart-3",
        timeLabel: "1:45 – fine",
        seconds: 105,
        title: "Ripresa: ritorno all'equilibrio",
        description:
          "Ripresa: ritorno del tema iniziale luminoso che ristabilisce ordine ed equilibrio.",
      },
    ],
    technicalTags: ["basso-alberti", "forma-sonata", "modulazione"],
  },
  {
    id: "berlioz-fantastique",
    number: 5,
    eraId: "romanticismo",
    eraLabel: "Romanticismo",
    composer: "Hector Berlioz",
    title: "Symphonie Fantastique, Op. 14",
    excerpt: "V. Songe d'une nuit du sabbat",
    durationLabel: "~10 min",
    durationSeconds: 600,
    yearLabel: "1830",
    youtubeVideoId: "sxcImFolvBQ",
    youtubeQuery: "Berlioz Symphonie Fantastique V Songe d'une nuit du sabbat",
    spotifyQuery: "Berlioz Symphonie Fantastique Songe d'une nuit du sabbat",
    listeningFocus:
      "Segui le trasformazioni dell'idée fixe: ascolta come la stessa melodia che rappresenta l'amata venga deformata ritmicamente e timbricamente fino a diventare grottesca e demoniaca nel finale.",
    timestamps: [
      {
        id: "berlioz-1",
        timeLabel: "0:00 – 1:30",
        seconds: 0,
        title: "Atmosfera spettrale iniziale",
        description:
          "Atmosfera spettrale con archi in tremolo e interventi sinistri di fiati e timpani.",
      },
      {
        id: "berlioz-2",
        timeLabel: "1:35",
        seconds: 95,
        title: "Ingresso dell'idée fixe",
        description:
          "Il clarinetto piccolo trasforma il tema dell'amata in una danza volgare, stridula e grottesca.",
      },
      {
        id: "berlioz-3",
        timeLabel: "3:15",
        seconds: 195,
        title: "Campane a morto e Dies Irae",
        description:
          "Campane a morto e ottoni che intonano l'antico canto gregoriano del Dies Irae.",
      },
    ],
    technicalTags: ["idee-fixe", "musica-programmatica", "dies-irae"],
  },
  {
    id: "rachmaninov-symphony-2",
    number: 6,
    eraId: "romanticismo",
    eraLabel: "Romanticismo (Tardo)",
    composer: "Sergej Rachmaninov",
    title: "Sinfonia n. 2 in Mi minore, Op. 27",
    excerpt: "III. Adagio",
    durationLabel: "~14 min",
    durationSeconds: 840,
    yearLabel: "1907",
    youtubeVideoId: "hfgrXm1t69c",
    youtubeQuery: "Rachmaninov Symphony No 2 Op 27 III Adagio",
    spotifyQuery: "Rachmaninov Symphony No 2 Adagio",
    listeningFocus:
      "Usa questo movimento come mappa timbrica per isolare all'ascolto le grandi famiglie dell'orchestra sinfonica: il calore degli archi, il lirismo dei legni e la piena potenza degli ottoni e delle percussioni.",
    timestamps: [
      {
        id: "rach-1",
        timeLabel: "0:00 – 0:50",
        seconds: 0,
        title: "Archi: onda calda iniziale",
        description:
          "I violini introducono il movimento con un'onda calda e avvolgente.",
      },
      {
        id: "rach-2",
        timeLabel: "0:50 – 3:30",
        seconds: 50,
        title: "Legni: il canto del clarinetto solo",
        description:
          "Il clarinetto solo emerge dagli archi con una lunghissima melodia espressiva.",
      },
      {
        id: "rach-3",
        timeLabel: "7:30 – 9:30",
        seconds: 450,
        title: "Ottoni e Percussioni: il climax",
        description:
          "Il tema raggiunge il climax spinto da corni, trombe e piatti.",
      },
    ],
    technicalTags: ["sezioni-orchestra", "musica-programmatica"],
  },
  {
    id: "stravinsky-sagra",
    number: 7,
    eraId: "primo-novecento",
    eraLabel: "Primo Novecento",
    composer: "Igor Stravinsky",
    title: "La Sagra della Primavera",
    excerpt: "Parte I – Introduzione e Les Augures printaniers",
    durationLabel: "~6:30 min",
    durationSeconds: 390,
    yearLabel: "1913",
    youtubeVideoId: "aAQSQYdMeRQ",
    youtubeQuery: "Stravinsky Rite of Spring Introduction Augurs of Spring",
    spotifyQuery: "Stravinsky Rite of Spring Introduction Augurs",
    listeningFocus:
      "Ascolta l'uso percussivo e brutale dell'orchestra: fai attenzione agli accenti ritmici imprevedibili e alle sovrapposizioni dissonanti che scardinarono le regole tradizionali della danza e dell'armonia.",
    timestamps: [
      {
        id: "strav-1",
        timeLabel: "0:00 – 3:15",
        seconds: 0,
        title: "Introduzione: il fagotto arcaico",
        description:
          "Un fagotto solo apre il brano nel registro sovracuto estremo con timbro folcloristico arcaico.",
      },
      {
        id: "strav-2",
        timeLabel: "3:15",
        seconds: 195,
        title: "Les Augures printaniers: Accordo degli Auguri",
        description:
          "Esplode l'Accordo degli Auguri martellato dagli archi: accordo bitonale con accenti imprevedibili degli otto corni.",
      },
    ],
    technicalTags: ["bitonalita", "sezioni-orchestra"],
  },
  {
    id: "riley-in-c",
    number: 8,
    eraId: "secondo-novecento",
    eraLabel: "Secondo Novecento",
    composer: "Terry Riley",
    title: "In C",
    excerpt: "Primi 10–15 minuti",
    durationLabel: "~15 min",
    durationSeconds: 900,
    yearLabel: "1964",
    youtubeVideoId: "8si3WiDzvDA",
    youtubeQuery: "Terry Riley In C",
    spotifyQuery: "Terry Riley In C",
    listeningFocus:
      "Percepisci la pulsazione costante dei due Do acuti al pianoforte che funge da ancora ritmica, mentre attorno ad essa 53 brevi cellule melodiche si sovrappongono creando un paesaggio sonoro ipnotico.",
    timestamps: [
      {
        id: "riley-1",
        timeLabel: "0:00 – 2:00",
        seconds: 0,
        title: "Il Pulse: binario ritmico fisso",
        description:
          "Due note Do (C) acute ribattute al pianoforte fungono da binario ritmico fisso.",
      },
      {
        id: "riley-2",
        timeLabel: "2:00 – 15:00",
        seconds: 120,
        title: "Stratificazione delle 53 cellule",
        description:
          "Gli strumenti suonano a turno 53 cellule melodiche avanzando al proprio ritmo e creando incastri sempre nuovi.",
      },
    ],
    technicalTags: ["minimalismo", "cellule-melodiche"],
  },
  {
    id: "part-cantus",
    number: 9,
    eraId: "secondo-novecento",
    eraLabel: "Secondo Novecento / XXI Secolo",
    composer: "Arvo Pärt",
    title: "Cantus in Memoriam Benjamin Britten",
    excerpt: "Intero brano",
    durationLabel: "~6:30 min",
    durationSeconds: 390,
    yearLabel: "1977",
    youtubeVideoId: "M2_nvCjVu-w",
    youtubeQuery: "Arvo Part Cantus in Memoriam Benjamin Britten",
    spotifyQuery: "Arvo Part Cantus in Memoriam Benjamin Britten",
    listeningFocus:
      "Ascolta l'effetto Tintinnabuli: segui la discesa lenta e grave degli archi intrecciata ai rintocchi di una vera campana tubolare, cogliendo come la massima semplicità tonale generi una profonda risonanza spirituale.",
    timestamps: [
      {
        id: "part-1",
        timeLabel: "0:00 – 0:30",
        seconds: 0,
        title: "Rintocchi solitari nel silenzio",
        description:
          "Tre rintocchi solitari di campana tubolare in La nel silenzio.",
      },
      {
        id: "part-2",
        timeLabel: "0:30 – fine",
        seconds: 30,
        title: "Stile Tintinnabuli a cascata",
        description:
          "Stile Tintinnabuli: gli archi scendono a cascata lungo una scala minore mentre altre voci arpeggiano l'accordo di La minore imitando gli armonici della campana.",
      },
    ],
    technicalTags: ["tintinnabuli", "polifonia"],
  },
  {
    id: "richter-blue-notebooks",
    number: 10,
    eraId: "xxi-secolo",
    eraLabel: "XXI Secolo",
    composer: "Max Richter",
    title: "The Blue Notebooks",
    excerpt: "Tracce 1 e 2 (The Blue Notebooks + On the Nature of Daylight)",
    durationLabel: "~7 min",
    durationSeconds: 420,
    yearLabel: "2004",
    youtubeVideoId: "rVN1B-tUpgs",
    youtubeQuery: "Max Richter The Blue Notebooks On the Nature of Daylight",
    spotifyQuery: "Max Richter The Blue Notebooks On the Nature of Daylight",
    listeningFocus:
      "Presta attenzione all'intimità pensata per l'ascolto in cuffia: osserva come pianoforte acustico, rumori concreti, la voce recitante di Tilda Swinton e gli archi dialoghino con sottili frequenze elettroniche.",
    timestamps: [
      {
        id: "richter-1",
        timeLabel: "0:00 – 1:20",
        seconds: 0,
        title: "Traccia 1: The Blue Notebooks",
        description:
          "Rumore di macchina da scrivere e pagine sfogliate fusi con pianoforte acustico e la voce di Tilda Swinton che legge Kafka.",
      },
      {
        id: "richter-2",
        timeLabel: "1:20 – fine",
        seconds: 80,
        title: "Traccia 2: On the Nature of Daylight",
        description:
          "Quintetto d'archi su un ciclo armonico ripetitivo arricchito da sottili frequenze elettroniche gravi.",
      },
    ],
    technicalTags: ["indie-classical", "minimalismo"],
  },
];
