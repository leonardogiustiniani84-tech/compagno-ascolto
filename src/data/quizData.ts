import type { QuizQuestion } from "./types.ts";

export const BASE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "base-1",
    era: "Fondamenti (Prelude)",
    question:
      "Secondo Guy Jones, qual è il vero elemento discriminante che distingue la 'musica classica' (musica d'arte occidentale) da altre tradizioni complesse come il jazz?",
    options: [
      "L'uso esclusivo dell'orchestra sinfonica a quattro sezioni",
      "L'essere musica notata su carta per essere tramandata e fruita da un pubblico attento e critico",
      "La composizione basata unicamente su tonalità maggiori",
      "L'origine esclusivamente tedesca e austriaca dei compositori",
    ],
    correctIndex: 1,
    explanation:
      "Anche il jazz possiede elevato valore estetico e complessità tecnica; secondo Jones, ciò che caratterizza storicamente la musica d'arte occidentale è l'essere musica scritta (notata) affinché possa essere studiata e ricreata fedelmente nel tempo.",
  },
  {
    id: "base-2",
    era: "Medioevo",
    question:
      "Quale monaco italiano dell'XI secolo rivoluzionò la storia della musica collocando i neumi su linee orizzontali (tetragramma) e inaugurando la musica scritta?",
    options: [
      "Philippe de Vitry",
      "Pérotin",
      "Guido d'Arezzo",
      "Guillaume de Machaut",
    ],
    correctIndex: 2,
    explanation:
      "Nell'XI secolo Guido d'Arezzo collocò i segni melodici (neumi) su linee orizzontali di riferimento, rendendo per la prima volta possibile leggere la musica a prima vista.",
  },
  {
    id: "base-3",
    era: "Rinascimento",
    question:
      "Che cos'è la 'contenance anglaise' introdotta da John Dunstable e assimilata sul continente da Guillaume Dufay?",
    options: [
      "La stampa musicale a tripla impressione inventata a Londra",
      "L'uso espressivo e sistematico dell'intervallo di terza per creare armonie dolci e omogenee",
      "L'alternanza operistica tra recitativo e aria da capo",
      "Una tecnica di doppio colpo d'arco per liuto e viola da gamba",
    ],
    correctIndex: 1,
    explanation:
      "La contenance anglaise valorizzò l'intervallo di terza al posto delle quinte e quarte vuote medievali, donando alla polifonia rinascimentale un suono pieno, morbido ed equilibrato.",
  },
  {
    id: "base-4",
    era: "Barocco",
    question:
      "Perché nel 1705 il giovane Johann Sebastian Bach percorse 420 chilometri a piedi fino a Lubecca?",
    options: [
      "Per acquistare un clavicembalo costruito a Venezia da Vivaldi",
      "Per sfuggire al servizio militare presso la corte di Weimar",
      "Per ascoltare il celebre organista Dietrich Buxtehude e copiare le sue partiture",
      "Per dirigere la prima rappresentazione londinese di un oratorio di Händel",
    ],
    correctIndex: 2,
    explanation:
      "Il ventenne Bach camminò per 420 km fino a Lubecca per ascoltare Dietrich Buxtehude, trattenendosi tre mesi e riportando copie manoscritte delle sue opere.",
  },
  {
    id: "base-5",
    era: "Periodo Classico",
    question:
      "Quali sono le tre sezioni fondamentali della 'forma-sonata' perfezionata nel Periodo Classico da Haydn, Mozart e Beethoven?",
    options: [
      "Preludio, Fuga e Coda",
      "Esposizione, Sviluppo e Ripresa",
      "Recitativo, Aria e Cabaletta",
      "Introduzione, Bordone e Finale",
    ],
    correctIndex: 1,
    explanation:
      "La forma-sonata è un'architettura drammatica tripartita: presenta i temi nell'Esposizione, li elabora e li trasforma nello Sviluppo, e ristabilisce l'equilibrio tonale nella Ripresa.",
  },
  {
    id: "base-6",
    era: "Romanticismo",
    question:
      "Nella 'Guerra dei Romantici' ottocentesca, quali due schieramenti estetici si fronteggiavano?",
    options: [
      "I sostenitori del canto gregoriano contro i polifonisti franco-fiamminghi",
      "La Nuova Scuola Tedesca (Liszt, Berlioz, Wagner) contro i conservatori progressisti (Brahms, Schumann)",
      "I liutisti rinascimentali contro gli operisti della Camerata de' Bardi",
      "I minimalisti americani contro i serialisti di Darmstadt",
    ],
    correctIndex: 1,
    explanation:
      "La Nuova Scuola Tedesca propugnava il superamento delle forme classiche attraverso la musica programmatica e il dramma musicale, mentre Brahms e gli Schumann rinnovavano le forme classiche dall'interno.",
  },
  {
    id: "base-7",
    era: "Primo Novecento",
    question:
      "Quale celebre evento segnò il 29 maggio 1913 a Parigi la frattura modernista del Primo Novecento?",
    options: [
      "La prima esecuzione silenziosa di 4'33\" di John Cage",
      "La rivolta in teatro alla prima assoluta de La Sagra della Primavera di Igor Stravinsky",
      "Il debutto della Rhapsody in Blue di George Gershwin",
      "La fondazione dell'IRCAM diretta da Pierre Boulez",
    ],
    correctIndex: 1,
    explanation:
      "La violenza ritmica, l'accordo bitonale degli Auguri e le dissonanze brutali de La Sagra della Primavera provocarono una leggendaria rivolta del pubblico al Théâtre des Champs-Élysées.",
  },
  {
    id: "base-8",
    era: "Secondo Novecento",
    question:
      "Quale innovazione strutturale introduce Terry Riley in 'In C' (1964), pietra miliare del minimalismo?",
    options: [
      "Una serie dodecafonica applicata anche a dinamiche e attacchi",
      "Tre orchestre disposte attorno al pubblico con sintetizzatori analogici",
      "53 brevi cellule melodiche ripetute liberamente dai musicisti sopra una pulsazione fissa di due Do acuti",
      "La manipolazione su nastro magnetico di suoni ferroviari registrati dal vivo",
    ],
    correctIndex: 2,
    explanation:
      "In C affida agli esecutori 53 cellule melodiche tonali da avanzare al proprio ritmo sopra l'ancora ritmica del 'Pulse' (due Do acuti ribattuti al pianoforte).",
  },
  {
    id: "base-9",
    era: "XXI Secolo",
    question:
      "A quale immagine sonora si ispira il termine 'Tintinnabuli', coniato dal compositore estone Arvo Pärt?",
    options: [
      "Al ticchettio regolare degli orologi meccanici medievali",
      "Al rintocco essenziale e alle risonanze armoniche delle campane (tintinnabulum)",
      "Al rumore della macchina da scrivere su fogli di carta",
      "Al metallo dei metallofoni del gamelan giavanese",
    ],
    correctIndex: 1,
    explanation:
      "Dal latino tintinnabulum (campanello), lo stile di Arvo Pärt unisce una scala lineare e un arpeggio triadico per ricreare la purezza contemplativa e gli armonici di una campana.",
  },
  {
    id: "base-10",
    era: "Filo Rosso (Teatro & Orchestra)",
    question:
      "Quale opera di Max Richter (2004) mescola pianoforte acustico, archi, sottili frequenze elettroniche, rumori di macchina da scrivere e la voce di Tilda Swinton che legge Kafka?",
    options: [
      "Polymorphia",
      "Einstein on the Beach",
      "The Blue Notebooks",
      "WTC 9/11",
    ],
    correctIndex: 2,
    explanation:
      "The Blue Notebooks (2004) incarna l'estetica post-minimalista / indie classical del XXI secolo, pensata per un ascolto intimo in cuffia tra musica da camera, letteratura ed elettronica.",
  },
];
