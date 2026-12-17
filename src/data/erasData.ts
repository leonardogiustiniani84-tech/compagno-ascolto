import type { EraInfo, GlossaryTerm, TransversalThread } from "./types.ts";

export const ERAS_DATA: EraInfo[] = [
  {
    id: "medioevo",
    order: 1,
    name: "Medioevo",
    period: "ca. 500 – 1400",
    lessonRef: "Lezione 8",
    summary:
      "Dalla trasmissione orale del canto gregoriano alla nascita della notazione su linee e della polifonia a quattro voci.",
    context:
      "Un arco di circa 900 anni dominato dalla Chiesa, detentrice della cultura scritta in un'epoca di diffuso analfabetismo. Il canto liturgico serviva a far memorizzare i testi sacri e l'idea moderna di 'autore' era quasi inesistente: i musicisti pratici erano considerati inferiori ai teorici secondo la visione platonica. Solo nel XIV secolo, con la crisi della Chiesa e la Peste Nera, fioriscono musica profana e coscienza autoriale.",
    symbolicEpisodeTitle: "La voce eccezionale di Ildegarda di Bingen",
    symbolicEpisode:
      "In un'epoca di anonimato pressoché totale, Ildegarda di Bingen (XII secolo) — santa canonizzata, scienziata, filosofa e poetessa — emerge come uno dei primi e più influenti nomi noti della storia musicale. Per lei poesia latina e canto formavano un'entità inscindibile, caratterizzata da melodie dall'estensione vocale insolitamente ampia e ricca di salti espressivi.",
    innovations: [
      "Passaggio dalla tradizione orale ai neumi (ca. 800) fino al rigo musicale di Guido d'Arezzo (XI sec.)",
      "Nascita dell'organum e della polifonia a tre e quattro voci alla Scuola di Notre-Dame (Léonin e Pérotin)",
      "Codificazione dei modi ritmici nell'Ars Antiqua (XII sec.)",
      "Rivoluzione dell'Ars Nova di Philippe de Vitry (1322): divisione sistematica del ritmo parallela agli orologi meccanici",
    ],
    keyForms: [
      "Canto gregoriano (monodia)",
      "Organum",
      "Lirica dei trovatori e trouvères",
      "Mottetto polifonico",
      "Ordinario della Messa (Machaut)",
    ],
    protagonists: [
      {
        name: "Ildegarda di Bingen",
        work: "Canti sacri su poesie latine",
        role: "Prima grande compositrice documentata, celebre per le melodie ad ampia estensione.",
      },
      {
        name: "Guido d'Arezzo",
        work: "Tetragramma e solmisazione",
        role: "Collocò i neumi su linee orizzontali inaugurando l'era della musica scritta.",
      },
      {
        name: "Léonin & Pérotin",
        work: "Magnus Liber Organi",
        role: "Maestri di Notre-Dame; Pérotin espanse la polifonia a quattro voci indipendenti.",
      },
      {
        name: "Guillaume de Machaut",
        work: "Messa di Notre-Dame",
        role: "Massimo esponente dell'Ars Nova; primo a comporre un'intera Messa unitaria.",
      },
    ],
  },
  {
    id: "rinascimento",
    order: 2,
    name: "Rinascimento",
    period: "ca. 1400 – 1600",
    lessonRef: "Lezione 9",
    summary:
      "L'Umanesimo musicale trasforma il compositore in creatore ispirato, mentre la stampa diffonde la dolcezza armonica franco-fiamminga.",
    context:
      "Privi di modelli sonori greco-romani da imitare, i musicisti trassero dall'Umanesimo — attraverso Cicerone e Quintiliano — una nuova concezione: la musica non più fredda disciplina matematica del quadrivio, ma arte retorica capace di emozionare e persuadere. Fiorisce il mecenatismo nelle ricche corti europee (come la Borgogna) e nelle cappelle papali, mentre la stampa crea un mercato pubblico di spartiti.",
    symbolicEpisodeTitle: "Josquin des Prez e i torchi di Ottaviano Petrucci",
    symbolicEpisode:
      "L'incontro simbolico tra Josquin des Prez — la prima vera superstar musicale europea dell'Umanesimo — e il tipografo italiano Ottaviano Petrucci, che nel 1501 applicò la stampa a caratteri mobili di Gutenberg alla musica con il raffinato metodo della tripla impressione (rigo, note, testo), trasformando la musica in un'opera fisica collezionabile.",
    innovations: [
      "Contenance anglaise (John Dunstable): uso sistematico dell'intervallo di terza per armonie dolci e piene",
      "Unificazione del linguaggio polifonico europeo con la Scuola di Borgogna (Dufay) e Franco-Fiamminga (Josquin)",
      "Stampa musicale a caratteri mobili (Petrucci, 1501) e nascita della fama internazionale d'autore",
      "Verso fine secolo: ricerca della Camerata de' Bardi a Firenze sulla monodia accompagnata e nascita dell'opera",
    ],
    keyForms: [
      "Messa polifonica latina",
      "Mottetto",
      "Chanson francese (ballade, rondeau, virelai)",
      "Madrigale cinquecentesco",
      "Musica per liuto e viola da gamba",
    ],
    protagonists: [
      {
        name: "John Dunstable",
        work: "Opere corali inglesi",
        role: "Introdusse la dolcezza armonica dell'intervallo di terza sul continente.",
      },
      {
        name: "Guillaume Dufay",
        work: "Chansons e Messe",
        role: "Leader della Scuola di Borgogna, fuse eleganza francese e contenance anglaise.",
      },
      {
        name: "Josquin des Prez",
        work: "Mottetti e Messe polifoniche",
        role: "Simbolo dell'Umanesimo musicale e prima superstar consacrata dalla stampa.",
      },
      {
        name: "Giovanni Pierluigi da Palestrina",
        work: "104 Messe polifoniche",
        role: "Codificò a Roma il contrappunto equilibrato dello Stile Antico.",
      },
    ],
  },
  {
    id: "barocco",
    order: 3,
    name: "Barocco",
    period: "ca. 1600 – 1750",
    lessonRef: "Lezione 2",
    summary:
      "Nascono l'orchestra moderna, il basso continuo, il concerto e l'opera, fino alla sintesi suprema del contrappunto in Bach.",
    context:
      "Per centocinquant'anni i compositori lavorano al servizio stabile delle corti aristocratiche (dove godono di maggiore libertà sperimentale) o della Chiesa. Emerge il nucleo dell'orchestra moderna dominata dagli archi, sostenuta dal ronzio continuo di clavicembalo e organo.",
    symbolicEpisodeTitle: "Il pellegrinaggio a piedi di Bach verso Lubecca",
    symbolicEpisode:
      "Nell'inverno del 1705 il ventenne Johann Sebastian Bach percorre 420 chilometri a piedi attraverso la Germania fino a Lubecca per ascoltare il celebre organista Dietrich Buxtehude, rientrando tre mesi dopo con copie manoscritte gelosamente protette dal gelo. Due anni prima Händel aveva fatto lo stesso viaggio, rifiutando però di succedere al maestro perché l'incarico imponeva il matrimonio con sua figlia maggiore.",
    innovations: [
      "Uso espressivo della dissonanza al servizio del dramma (Claudio Monteverdi difeso contro Artusi)",
      "Maturità della fuga e del contrappunto con inversione e retrogrado",
      "Polifonia implicita su strumenti monodici (Suite per violoncello e Partite per violino di Bach)",
      "Codificazione del Concerto Grosso e del Concerto solistico in tre movimenti (Antonio Vivaldi)",
    ],
    keyForms: [
      "Opera (recitativo e aria da capo)",
      "Oratorio biblico (Händel)",
      "Fuga",
      "Concerto Grosso e Solistico",
      "Cantata e Passione",
    ],
    protagonists: [
      {
        name: "Claudio Monteverdi",
        work: "L'incoronazione di Poppea",
        role: "Ponte tra Rinascimento e Barocco, padre dell'opera drammatica.",
      },
      {
        name: "Antonio Vivaldi",
        work: "L'estro armonico, Le quattro stagioni",
        role: "Rivoluzionò il concerto solistico all'Ospedale della Pietà di Venezia.",
      },
      {
        name: "Johann Sebastian Bach",
        work: "Suite per violoncello, Messa in si minore, Passioni",
        role: "Sintesi suprema fra architettura matematica e profondità emotiva.",
      },
      {
        name: "Georg Friedrich Händel",
        work: "Opere italiane, Oratori, Concerti Grossi",
        role: "Portò l'opera italiana al trionfo a Londra e codificò l'oratorio.",
      },
    ],
  },
  {
    id: "classico",
    order: 4,
    name: "Periodo Classico",
    period: "ca. 1730 – 1820",
    lessonRef: "Lezione 3",
    summary:
      "Chiarezza melodica, forma-sonata, ascesa del pianoforte e trionfo della musica strumentale pura con la Prima Scuola Viennese.",
    context:
      "All'ideale barocco dell'imitazione subentra quello dell'espressione, decretando l'ascesa della musica strumentale pura. Il mecenatismo evolve dal servizio di corte isolato (Haydn presso gli Esterházy) alla libera professione concertistica di Mozart a Vienna, davanti a un pubblico ancora informale che applaudiva tra un movimento e l'altro.",
    symbolicEpisodeTitle: "Natale 1790 a Bonn: Haydn incontra il giovane Beethoven",
    symbolicEpisode:
      "Nel Natale del 1790, il cinquantottenne Joseph Haydn — ormai celebrità europea in viaggio verso Londra — fa tappa a Bonn, dove incontra un ventenne e ancora sconosciuto Ludwig van Beethoven, dando avvio a uno dei passaggi di testimone più decisivi della storia musicale.",
    innovations: [
      "Tessitura omofonica trasparente e linee melodiche cantabili (in reazione alla complessità contrappuntistica barocca)",
      "Codificazione della forma-sonata tripartita (Esposizione, Sviluppo, Ripresa)",
      "Predominio delle tonalità maggiori e solari e introduzione del clarinetto in orchestra",
      "Affermazione del pianoforte sul clavicembalo grazie al controllo dinamico del tocco",
    ],
    keyForms: [
      "Sinfonia in 4 movimenti",
      "Quartetto d'archi",
      "Sonata solistica",
      "Concerto solistico classico",
      "Opera buffa e Riforma di Gluck",
    ],
    protagonists: [
      {
        name: "Christoph Willibald Gluck",
        work: "Orfeo ed Euridice",
        role: "Riformò l'opera eliminando gli eccessi virtuosistici in favore della verità drammatica.",
      },
      {
        name: "Franz Joseph Haydn",
        work: "107 Sinfonie, 68 Quartetti d'archi",
        role: "Padre della sinfonia e del quartetto d'archi, architetto della forma-sonata.",
      },
      {
        name: "Wolfgang Amadeus Mozart",
        work: "Concerti per pianoforte, Le nozze di Figaro, K 545",
        role: "Genio melodico e teatrale capace di fondere grazia formale e profondità umana.",
      },
      {
        name: "Ludwig van Beethoven",
        work: "Sinfonia n. 3 Eroica, Sinfonia n. 9",
        role: "Spinge la forma classica al limite espressivo aprendo la strada al Romanticismo.",
      },
    ],
  },
  {
    id: "romanticismo",
    order: 5,
    name: "Romanticismo",
    period: "XIX secolo",
    lessonRef: "Lezione 4",
    summary:
      "Espressione individuale estrema, musica programmatica, gigantismo orchestrale e la 'Guerra dei Romantici' fino al limite della tonalità.",
    context:
      "L'artista si afferma come individuo appassionato e visionario. L'Ottocento è attraversato dalla 'Guerra dei Romantici' tra la Nuova Scuola Tedesca (Liszt, Berlioz, Wagner, favorevoli al superamento delle forme classiche tramite letteratura e dramma) e i conservatori progressisti (Brahms, Robert e Clara Schumann). Il pubblico diventa silenzioso e reverente.",
    symbolicEpisodeTitle: "Settembre 1853: Brahms bussa alla porta degli Schumann",
    symbolicEpisode:
      "Nel settembre 1853 il giovane Johannes Brahms bussa a casa di Robert e Clara Schumann a Düsseldorf. Respinto alla prima visita dalla figlia Marie e accolto il giorno seguente, conquisterà entrambi con le proprie composizioni, avviando un sodalizio leggendario.",
    innovations: [
      "Musica programmatica e thème/idée fixe (Berlioz) e nascita del Poema Sinfonico (Liszt)",
      "Espansione colossale dell'orchestra (incudini in Wagner, cannoni in Čajkovskij, oltre mille esecutori in Mahler)",
      "Dramma musicale e Gesamtkunstwerk wagneriano; realismo psicologico di Verdi",
      "Cromatismo estremo (accordo di Tristano) fino alla dissoluzione della tonalità nella Nona di Mahler",
    ],
    keyForms: [
      "Poema sinfonico",
      "Lied e cicli di Lieder",
      "Sinfonia monumentale",
      "Dramma musicale (Wagner) e Opera romantica",
      "Balletto sinfonico",
    ],
    protagonists: [
      {
        name: "Hector Berlioz",
        work: "Symphonie Fantastique",
        role: "Pioniere dell'orchestrazione moderna e della musica programmatica tramite l'idée fixe.",
      },
      {
        name: "Richard Wagner",
        work: "Tristan und Isolde, L'Anello del Nibelungo",
        role: "Ideò l'opera d'arte totale e portò il cromatismo tonale sull'orlo del collasso.",
      },
      {
        name: "Johannes Brahms",
        work: "Sinfonia n. 1, Musica da camera",
        role: "Innestò la passione romantica sulla solidità architettonica classica.",
      },
      {
        name: "Gustav Mahler & Sergej Čajkovskij / Rachmaninov",
        work: "Sinfonie di Mahler, Sinfonia n. 2 di Rachmaninov",
        role: "Lirismo orchestrale supremo e sintesi sinfonica di fine secolo verso il Novecento.",
      },
    ],
  },
  {
    id: "primo-novecento",
    order: 6,
    name: "Primo Novecento",
    period: "ca. 1900 – 1950",
    lessonRef: "Lezione 5",
    summary:
      "Frattura modernista: impressionismo timbrico, atonalità dodecafonica, jazz sinfonico ed etnomusicologia popolare.",
    context:
      "Tra guerre mondiali, totalitarismi ed emigrazione intellettuale negli USA, radio e registrazioni rivoluzionano lo scambio globale. L'ascesa della musica popolare spinge parte dell'accademia in una torre d'avorio, mentre altri autori cercano di ricucire il rapporto col pubblico.",
    symbolicEpisodeTitle: "29 maggio 1913: la rivolta de La Sagra della Primavera",
    symbolicEpisode:
      "Al Théâtre des Champs-Élysées di Parigi, la prima del balletto La Sagra della Primavera di Igor Stravinsky per i Balletti Russi di Diaghilev scatena la rivolta in teatro più celebre della storia della musica, tra fischi, urla e scontri provocati dalla violenza ritmica e dalle dissonanze brutali.",
    innovations: [
      "Impressionismo/Simbolismo timbrico ispirato al gamelan giavanese (Claude Debussy)",
      "Atonalità espressionista e metodo dodecafonico (Seconda Scuola di Vienna: Schoenberg, Berg, Webern)",
      "Assimilazione del jazz (Gershwin) e suono aperto americano (Copland)",
      "Etnomusicologia sul campo (oltre 10.000 canti registrati da Bartók e Kodály)",
    ],
    keyForms: [
      "Balletto modernista",
      "Opera espressionista (Wozzeck) e psicologica (Britten)",
      "Miniature seriali (Klangfarbenmelodie)",
      "Neoclassicismo",
    ],
    protagonists: [
      {
        name: "Claude Debussy",
        work: "Prélude à l'après-midi d'un faune, Syrinx/Swings",
        role: "Abolì le regole armoniche tradizionali ponendo il colore timbrico al centro.",
      },
      {
        name: "Igor Stravinsky",
        work: "La Sagra della Primavera",
        role: "Camaleonte stilistico capace di reinventare ritmo, armonia e orchestra.",
      },
      {
        name: "Arnold Schoenberg",
        work: "Cinque Pezzi per Orchestra, Metodo dodecafonico",
        role: "Fondò la Seconda Scuola di Vienna abolendo la gerarchia tonale.",
      },
      {
        name: "Béla Bartók & Aaron Copland",
        work: "Raccolte folk ungheresi, Billy the Kid",
        role: "Integrarono tradizioni popolari e ritmi moderni rendendo accessibile il nuovo linguaggio.",
      },
    ],
  },
  {
    id: "secondo-novecento",
    order: 7,
    name: "Secondo Novecento",
    period: "ca. 1950 – 2000",
    lessonRef: "Lezione 6",
    summary:
      "Dal serialismo totale all'alea di Cage, dalla musique concrète ed elettronica fino alla reazione ipnotica del minimalismo.",
    context:
      "Nel dopoguerra i Corsi Estivi di Darmstadt e l'IRCAM interrogano l'essenza stessa di suono, rumore e silenzio. L'eccesso di controllo accademico del serialismo provoca negli anni '60 una contro-rivoluzione americana: il minimalismo, seguito negli anni '80–'90 dal polistilismo.",
    symbolicEpisodeTitle: "Primavera 1949: l'amicizia e la rottura fra Cage e Boulez",
    symbolicEpisode:
      "L'americano John Cage e il francese Pierre Boulez si incontrano nel 1949 e si scrivono per sei anni sostenendosi attraverso l'Atlantico. Ma due visioni inconciliabili — l'accettazione Zen del caso e del silenzio contro il controllo seriale integrale — porteranno infine a una rottura definitiva.",
    innovations: [
      "Musica aleatoria e concettuale: il silenzio e i rumori ambientali come opera (Cage, 4'33\")",
      "Serialismo totale su altezze, durate, dinamiche e attacchi (Boulez, Messiaen)",
      "Musique concrète su nastro magnetico (Schaeffer), sintetizzatori e notazione grafica (Stockhausen)",
      "Minimalismo pulsato, phasing e processo additivo (Riley, Reich, Glass, Eastman) fino al polistilismo (Adams)",
    ],
    keyForms: [
      "Partiture grafiche",
      "Opere elettroacustiche e spazializzate",
      "Opere minimaliste non narrative (Einstein on the Beach)",
      "Opera di attualità politica (Nixon in China)",
    ],
    protagonists: [
      {
        name: "John Cage",
        work: "4'33\", Imaginary Landscapes",
        role: "Ridefinì il ruolo dell'ascolto introducendo il caso e il rumore ambientale.",
      },
      {
        name: "Pierre Boulez & Karlheinz Stockhausen",
        work: "Le marteau sans maître, Gruppen",
        role: "Pionieri europei del serialismo totale, dell'elettronica e della spazializzazione.",
      },
      {
        name: "Terry Riley & Steve Reich",
        work: "In C, Piano Phase",
        role: "Padri del minimalismo pulsato e della tecnica dello sfasamento ritmico.",
      },
      {
        name: "Philip Glass & John Adams",
        work: "Einstein on the Beach, Nixon in China",
        role: "Portarono il minimalismo e il polistilismo nel grande teatro contemporaneo.",
      },
    ],
  },
  {
    id: "xxi-secolo",
    order: 8,
    name: "XXI Secolo",
    period: "Giorni nostri",
    lessonRef: "Lezione 7",
    summary:
      "Democratizzazione via streaming, ascolto intimo in cuffia, post-minimalismo indie classical, spiritualità Tintinnabuli e risposte alle crisi globali.",
    context:
      "Internet e lo streaming abbattono le barriere tra generi favorendo una feconda impollinazione incrociata fra classica, pop, rock ed elettronica. Le fondazioni e le orchestre moderne affiancano nuovi linguaggi nativi digitali, anche in risposta alla pandemia del 2020.",
    symbolicEpisodeTitle: "Varsavia: Jonny Greenwood incontra Krzysztof Penderecki",
    symbolicEpisode:
      "Il chitarrista dei Radiohead Jonny Greenwood (violista di formazione classica) incontra a Varsavia il suo idolo Krzysztof Penderecki. Cinquant'anni dopo Polymorphia (1961), in cui Penderecki imitava timbri elettronici con 48 archi acustici, Greenwood risponde con 48 Responses to Polymorphia invertendo la direzione armonica.",
    innovations: [
      "Post-minimalismo / Indie Classical pensato per l'ascolto ravvicinato in cuffia (Richter, Meredith, Shaw)",
      "Rinascita spirituale con lo stile Tintinnabuli di Arvo Pärt",
      "Sinfonie condensate (~25 min, Rouse) e virtuosismo estremo (Knussen)",
      "Opere di impegno civile e memoria (WTC 9/11 di Reich) e formati digitali pandemici (Zoom opera di Sankaram, Dawn di Adès)",
    ],
    keyForms: [
      "Post-minimalismo elettroacustico",
      "Musica sacra contemplativa",
      "Mini-opera digitale per videoconferenza",
      "Cicli vocali orchestrali contemporanei",
    ],
    protagonists: [
      {
        name: "Arvo Pärt",
        work: "Cantus in Memoriam Benjamin Britten",
        role: "Inventore del Tintinnabuli, compositore vivente tra i più eseguiti al mondo.",
      },
      {
        name: "Max Richter",
        work: "The Blue Notebooks",
        role: "Fonde pianoforte, archi, loop elettronici e testi letterari per un ascolto intimo.",
      },
      {
        name: "Caroline Shaw & Anna Meredith",
        work: "Partita for 8 Voices, brani elettroacustici",
        role: "Esplorano nuovi territori vocali ed elettronici tra classica e scena indie/pop.",
      },
      {
        name: "Kamala Sankaram & Thomas Adès",
        work: "All Decisions Will Be Made by Consensus, Dawn",
        role: "Hanno reinventato il teatro e l'orchestra per l'era digitale e il distanziamento.",
      },
    ],
  },
];

export const TRANSVERSAL_THREADS: TransversalThread[] = [
  {
    id: "notazione",
    title: "Dall'Oralità al Digitale",
    subtitle: "Come l'uomo ha imparato a fissare, riprodurre e condividere il suono.",
    stages: [
      {
        era: "Medioevo",
        heading: "Dai neumi a Guido d'Arezzo e all'Ars Nova",
        detail:
          "Dopo la trasmissione orale del canto gregoriano e i primi neumi (ca. 800), Guido d'Arezzo colloca nell'XI secolo le note su linee orizzontali (tetragramma, poi pentagramma). Nel 1322 l'Ars Nova introduce la divisione esatta delle durate ritmiche.",
      },
      {
        era: "Rinascimento",
        heading: "La stampa musicale di Ottaviano Petrucci (1501)",
        detail:
          "Con la tecnica della tripla impressione a caratteri mobili, la partitura diventa un oggetto fisico riproducibile, vendibile e collezionabile, creando il primo mercato internazionale della musica.",
      },
      {
        era: "Novecento",
        heading: "Fonografo, nastro magnetico e partiture grafiche",
        detail:
          "La registrazione permette di catturare interpretazioni d'autore e microtoni popolari (Bartók). Nel secondo dopoguerra Schaeffer e Stockhausen usano nastri magnetici, sintetizzatori e notazione grafica su carta millimetrata.",
      },
      {
        era: "XXI Secolo",
        heading: "Streaming, DAW e palcoscenici virtuali",
        detail:
          "Software audio e partiture cartacee convivono nello stesso processo creativo (Richter, Shaw). Lo streaming democratizza l'accesso globale e nel 2020 persino Zoom diventa strumento e palcoscenico operistico.",
      },
    ],
  },
  {
    id: "orchestra",
    title: "La Trasformazione dell'Orchestra",
    subtitle: "Dal nucleo d'archi barocco alle macchine sonore contemporanee.",
    stages: [
      {
        era: "Rinascimento & Barocco",
        heading: "Dagli strumenti solisti al basso continuo",
        detail:
          "Nel Rinascimento emergono liuto e viola da gamba. Nel Barocco nasce l'orchestra d'archi sostenuta dal ronzio continuo di clavicembalo e organo, ancora priva di molti fiati moderni.",
      },
      {
        era: "Periodo Classico",
        heading: "L'ascesa del pianoforte e del clarinetto",
        detail:
          "Il pianoforte soppianta il clavicembalo per la capacità di graduare le dinamiche col tocco; l'orchestra integra nuovi legni come il clarinetto e consolida le quattro famiglie moderne.",
      },
      {
        era: "Romanticismo",
        heading: "Il gigantismo orchestrale ottocentesco",
        detail:
          "L'orchestra esplode fino a effetti teatrali spettacolari: 18 incudini nell'Anello di Wagner, cannoni reali nell'Ouverture 1812 di Čajkovskij, un enorme martello di legno nella Sesta e 1.028 esecutori nell'Ottava di Mahler.",
      },
      {
        era: "Novecento & XXI Secolo",
        heading: "Percussioni, elettronica e timbri sintetici",
        detail:
          "Dal gamelan in Debussy e la macchina percussiva di Stravinsky si passa a radio e bidoni in Cage, tre orchestre spazializzate in Stockhausen e alla fusione fra archi acustici ed elettronica di Penderecki, Greenwood e Richter.",
      },
    ],
  },
  {
    id: "teatro",
    title: "Storia del Teatro Musicale",
    subtitle: "Dalla Camerata de' Bardi al dramma totale fino alle mini-opere digitali.",
    stages: [
      {
        era: "Rinascimento & Barocco",
        heading: "Nascita del melodramma e trionfo dell'aria da capo",
        detail:
          "A fine Cinquecento la Camerata de' Bardi cerca di ricreare la tragedia greca cantata. Con Monteverdi e poi Händel l'opera diventa spettacolo di massa imperniato su recitativo e aria da capo virtuosistica.",
      },
      {
        era: "Periodo Classico",
        heading: "La riforma di Gluck e il genio teatrale di Mozart",
        detail:
          "Gluck (Orfeo ed Euridice) rimette musica e canto al servizio del dramma. Mozart assimila la riforma e porta all'apice sia l'opera buffa (Le nozze di Figaro) sia il teatro illuminista (Il flauto magico).",
      },
      {
        era: "Romanticismo",
        heading: "Il Gesamtkunstwerk di Wagner e il realismo di Verdi",
        detail:
          "Wagner crea il dramma musicale continuo ('opera d'arte totale') abolendo le pause tra aria e recitativo; in Italia Verdi (Rigoletto) scolpisce drammi umani di sconvolgente immediatezza psicologica.",
      },
      {
        era: "Novecento & XXI Secolo",
        heading: "Espressionismo, storia contemporanea e Zoom opera",
        detail:
          "Dall'espressionismo di Berg (Wozzeck) e il teatro psicologico di Britten al minimalismo di Glass (Einstein on the Beach), alla cronaca politica di Adams (Nixon in China) fino all'opera su Zoom di Kamala Sankaram (2020).",
      },
    ],
  },
  {
    id: "pubblico",
    title: "Ruolo del Compositore e del Pubblico",
    subtitle: "Da servitore anonimo di chiesa e corte a libero artista nell'era dello streaming.",
    stages: [
      {
        era: "Medioevo",
        heading: "Servitori liturgici e menestrelli anonimi",
        detail:
          "La musica sacra è anonima e i musicisti pratici sono subordinati ai teorici. Solo con i trovatori e Guillaume de Machaut nasce la consapevolezza individuale dell'autore.",
      },
      {
        era: "Rinascimento & Barocco",
        heading: "L'artista umanista e l'artigiano stipendiato",
        detail:
          "La stampa consacra la fama di Josquin, ma fino al Barocco (Bach a Lipsia, Vivaldi a Venezia) i compositori restano dipendenti di Chiesa e nobiltà, scrivendo su commissione per occasioni specifiche.",
      },
      {
        era: "Classicismo & Romanticismo",
        heading: "Dal libero professionista al genio visionario",
        detail:
          "Mozart tenta la libera professione a Vienna, Beethoven afferma l'indipendenza morale dell'artista, mentre nel Romanticismo il compositore diventa genio solitario davanti a un pubblico ormai silenzioso e reverente.",
      },
      {
        era: "Novecento & XXI Secolo",
        heading: "Dalla torre d'avorio alla democratizzazione digitale",
        detail:
          "Dopo la frattura elitaria di parte dell'avanguardia postbellica, Copland, i minimalisti e gli autori del XXI secolo (Pärt, Richter, Shaw) riconquistano un pubblico globale e trasversale grazie allo streaming.",
      },
    ],
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "polifonia",
    term: "Polifonia",
    category: "Struttura & Tessitura",
    definition:
      "Tessitura musicale caratterizzata dalla sovrapposizione simultanea di più linee melodiche o vocali indipendenti che si sostengono e dialogano tra loro.",
    relatedExample: "Pérotin – Viderunt omnes (polifonia a 4 voci)",
  },
  {
    id: "organum",
    term: "Organum",
    category: "Forme Medievali",
    definition:
      "La prima forma di polifonia medievale, nata aggiungendo una o più voci parallele, lunghi bordoni gravi o linee melodiche fiorite sopra un canto gregoriano preesistente.",
    relatedExample: "Scuola di Notre-Dame (Magnus Liber)",
  },
  {
    id: "modi-ritmici",
    term: "Modi ritmici",
    category: "Ritmo & Notazione",
    definition:
      "Schemi metrici codificati nel XII secolo alla Scuola di Notre-Dame (Léonin e Pérotin) basati sulla combinazione ripetitiva di valori lunghi e brevi (es. trocheo e giambo) per coordinare più voci.",
    relatedExample: "Pérotin – Viderunt omnes",
  },
  {
    id: "contrappunto",
    term: "Contrappunto",
    category: "Struttura & Tessitura",
    definition:
      "L'arte e la tecnica di combinare simultaneamente più linee melodiche indipendenti che interagiscono e si imitano secondo precise regole armoniche e ritmiche.",
    relatedExample: "J.S. Bach e G.P. da Palestrina",
  },
  {
    id: "contenance-anglaise",
    term: "Contenance anglaise",
    category: "Armonia Rinascimentale",
    definition:
      "Espressione francese ('portamento inglese') che indica l'estetica portata sul continente da John Dunstable: l'uso sistematico dell'intervallo di terza per creare armonie piene, dolci e morbide al posto degli spigoli medievali.",
    relatedExample: "Guillaume Dufay – Se la face ay pale",
  },
  {
    id: "chanson",
    term: "Chanson",
    category: "Forme Rinascimentali",
    definition:
      "Canzone profana polifonica francese molto diffusa nel Rinascimento, strutturata su forme poetiche fisse quali ballade, rondeau e virelai, caratterizzata da eleganza e cantabilità.",
    relatedExample: "Guillaume Dufay – Se la face ay pale",
  },
  {
    id: "polifonia-implicita",
    term: "Polifonia implicita",
    category: "Tecnica Strumentale",
    definition:
      "Tecnica con cui uno strumento monodico (che emette una nota alla volta, come il violoncello o il flauto) suggerisce all'orecchio più livelli simultanei — basso, armonia centrale e melodia — tramite arpeggi rapidi e salti di registro.",
    relatedExample: "J.S. Bach – Suite per violoncello solo n. 1",
  },
  {
    id: "modulazione",
    term: "Modulazione",
    category: "Armonia",
    definition:
      "Il passaggio graduale o drammatico da una tonalità a un'altra all'interno di un brano, fondamentale per generare tensione narrativa prima del ritorno alla tonalità d'origine.",
    relatedExample: "Bach (Prélude BWV 1007) e Wagner",
  },
  {
    id: "basso-alberti",
    term: "Basso Alberti",
    category: "Accompagnamento Classico",
    definition:
      "Formula di accompagnamento pianistico tipica del Periodo Classico (mano sinistra) che scompone gli accordi in un pattern regolare e scorrevole (basso–acuto–medio–acuto), creando slancio ritmico senza oscurare la melodia della mano destra.",
    relatedExample: "W.A. Mozart – Sonata K 545",
  },
  {
    id: "forma-sonata",
    term: "Forma-sonata",
    category: "Architettura Classica",
    definition:
      "Struttura architettonica tripartita cardine del Periodo Classico, suddivisa in Esposizione (presentazione dei temi), Sviluppo (elaborazione e tensione in tonalità lontane) e Ripresa (ritorno luminoso dei temi alla tonalità principale).",
    relatedExample: "W.A. Mozart – Sonata K 545, I. Allegro",
  },
  {
    id: "idee-fixe",
    term: "Idée fixe",
    category: "Romanticismo",
    definition:
      "Tema musicale ricorrente ideato da Hector Berlioz nella Symphonie Fantastique per incarnare l'ossessione amorosa del protagonista, trasformato nel carattere, nel ritmo e nel timbro lungo tutti i movimenti.",
    relatedExample: "Hector Berlioz – Symphonie Fantastique",
  },
  {
    id: "musica-programmatica",
    term: "Musica programmatica",
    category: "Estetica Romantica",
    definition:
      "Musica strumentale concepita per narrare una storia, evocare un soggetto letterario o illustrare un'idea extramusicale, contrapposta alla 'musica assoluta' di tradizione classica.",
    relatedExample: "Berlioz (Symphonie Fantastique) e Liszt",
  },
  {
    id: "dies-irae",
    term: "Dies Irae",
    category: "Citazione & Simbolismo",
    definition:
      "Antico canto gregoriano medievale della Messa da Requiem ('Giorno dell'ira'), citato da Berlioz con campane a morto e ottoni gravi per evocare atmosfere funebri e infernali.",
    relatedExample: "Berlioz – V. Songe d'une nuit du sabbat (3:15)",
  },
  {
    id: "sezioni-orchestra",
    term: "Sezioni dell'orchestra",
    category: "Organico Sinfonico",
    definition:
      "Le quattro grandi famiglie dell'orchestra moderna illustrate da Guy Jones attraverso la Seconda Sinfonia di Rachmaninov: archi, legni, ottoni e percussioni.",
    relatedExample: "Sergej Rachmaninov – Sinfonia n. 2, III. Adagio",
  },
  {
    id: "bitonalita",
    term: "Bitonalità",
    category: "Armonia del Novecento",
    definition:
      "Sovrapposizione simultanea di due tonalità o accordi appartenenti a centri tonali diversi, usata per produrre una frizione armonica brutale e percussiva.",
    relatedExample: "Igor Stravinsky – Accordo degli Auguri (3:15)",
  },
  {
    id: "minimalismo",
    term: "Minimalismo",
    category: "Secondo Novecento",
    definition:
      "Movimento nato negli Stati Uniti negli anni '60 (La Monte Young, Terry Riley, Steve Reich, Philip Glass) come reazione all'intellettualismo seriale, basato su cellule melodiche essenziali, pulsazione costante e ripetizioni ipnotiche.",
    relatedExample: "Terry Riley – In C (1964)",
  },
  {
    id: "cellule-melodiche",
    term: "Cellule melodiche",
    category: "Tecnica Minimalista",
    definition:
      "Brevi frammenti musicali di poche note che gli esecutori ripetono a piacere prima di passare al frammento successivo, generando stratificazioni e incastri sempre nuovi su un pulso fisso.",
    relatedExample: "Terry Riley – Le 53 cellule di In C",
  },
  {
    id: "tintinnabuli",
    term: "Tintinnabuli",
    category: "XXI Secolo & Spiritualità",
    definition:
      "Stile compositivo creato dall'estone Arvo Pärt negli anni '70 (dal latino tintinnabulum, campanello): una voce procede per gradi lungo una scala mentre l'altra arpeggia la triade fondamentale, evocando gli armonici e la purezza delle campane.",
    relatedExample: "Arvo Pärt – Cantus in Memoriam Benjamin Britten",
  },
  {
    id: "indie-classical",
    term: "Indie Classical / Post-Minimalismo",
    category: "XXI Secolo",
    definition:
      "Tendenza contemporanea (Max Richter, Anna Meredith, Caroline Shaw) che unisce strumentazione acustica e strutture ripetitive a elettronica, suoni ambientali e intimità pensata per l'ascolto in cuffia.",
    relatedExample: "Max Richter – The Blue Notebooks (2004)",
  },
  {
    id: "fuga",
    term: "Fuga",
    category: "Forme Barocche",
    definition:
      "Composizione contrappuntistica rigorosa in cui un tema principale (soggetto) viene esposto e imitato successivamente da più voci in tonalità diverse, elaborato con tecniche come inversione e retrogrado.",
    relatedExample: "J.S. Bach",
  },
  {
    id: "dodecafonia",
    term: "Dodecafonia (Serialismo)",
    category: "Primo Novecento",
    definition:
      "Metodo ideato da Arnold Schoenberg in cui tutte e 12 le note della scala cromatica hanno pari dignità e formano una serie che non può ripetere alcuna nota prima che siano suonate le altre 11.",
    relatedExample: "Seconda Scuola di Vienna (Schoenberg, Berg, Webern)",
  },
];
