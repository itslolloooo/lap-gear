/*
 * Guide e articoli del blog: /guide e /guide/{slug}
 * Per aggiungere un articolo basta aggiungere un elemento a GUIDE_POSTS
 * (il piu' recente per primo). Niente prezzi o specifiche nel testo: per
 * quelli si rimanda alle schede prodotto, che restano la fonte aggiornata.
 */

export type GuideSection = {
  heading: string;
  paragraphs: string[];
};

export type GuidePost = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, es. 2026-11-18 */
  date: string;
  /** Slug di una categoria in CATEGORY_PAGES, per il link correlato */
  relatedCategories: string[];
  intro: string;
  sections: GuideSection[];
};

export const GUIDE_POSTS: GuidePost[] = [
  {
    slug: "come-preparare-richiesta-noleggio-attrezzatura-video",
    title: "Come preparare una richiesta di noleggio video a Roma",
    description:
      "Cosa indicare nella richiesta di noleggio per ricevere un preventivo preciso: progetto, date, luogo di ripresa, kit e ritiro a Palestrina.",
    date: "2026-12-15",
    relatedCategories: ["camere", "audio", "luci", "stativi-cavalletti"],
    intro:
      "Una richiesta di noleggio chiara fa risparmiare tempo a tutti: si verifica prima la disponibilità e si arriva a un preventivo senza troppi scambi di messaggi. Ecco cosa conviene preparare prima di inviarla.",
    sections: [
      {
        heading: "Racconta il progetto in poche righe",
        paragraphs: [
          "Indica che cosa devi girare: un'intervista, un evento, un video per i social, un set in studio. Il tipo di lavoro guida la scelta del kit molto più di una lista di modelli.",
          "Aggiungi la durata prevista delle riprese e se lavori da solo o con una troupe. Sono informazioni semplici, ma permettono di capire se servono, ad esempio, più batterie o un secondo punto di ripresa.",
        ],
      },
      {
        heading: "Date e orari: sii preciso",
        paragraphs: [
          "Scrivi il giorno di inizio, il giorno di fine e, se lo sai, l'orario in cui ti serve il materiale. Se le date non sono ancora certe, indica un intervallo e segnalalo nella richiesta.",
          "Ricorda che il ritiro avviene su appuntamento a Palestrina, in Via Prenestina Nuova 291: tienine conto quando pianifichi la giornata prima delle riprese.",
        ],
      },
      {
        heading: "Dove girerai",
        paragraphs: [
          "Specifica se le riprese sono in interno o in esterno, in studio o in location, a Roma, a Roma Est o a Palestrina. Un set all'aperto richiede considerazioni diverse da una stanza chiusa, soprattutto per luci e audio.",
          "Se la location ha vincoli (poco spazio, niente prese di corrente vicine, ambienti rumorosi), scrivilo: è tra le cose più utili da conoscere in anticipo.",
        ],
      },
      {
        heading: "Parti dalle categorie, poi scegli il materiale",
        paragraphs: [
          "Non serve conoscere a memoria ogni prodotto. Puoi partire dalle pagine di categoria (camere, audio, luci, stativi e cavalletti) per farti un'idea di cosa esiste, poi consultare il catalogo e aggiungere al kit ciò che ti sembra adatto.",
          "Per caratteristiche e prezzi fai sempre riferimento alla scheda del singolo prodotto, che è la fonte aggiornata. Se hai dubbi su una combinazione, scrivilo nella richiesta e ne parliamo prima del preventivo.",
        ],
      },
      {
        heading: "Cosa succede dopo l'invio",
        paragraphs: [
          "Inviare il kit dal sito è una richiesta, non una prenotazione confermata: verifichiamo la disponibilità e ti inviamo un preventivo. Solo dopo il tuo ok si procede con i passi successivi.",
          "Più la richiesta è completa, più il preventivo sarà vicino alle tue esigenze reali. Se manca qualcosa, ti scriviamo per chiarire prima di andare avanti.",
        ],
      },
    ],
  },
  {
    slug: "quale-camera-noleggiare-intervista-video",
    title: "Quale camera noleggiare per un'intervista video",
    description:
      "Come scegliere camera, ottica, audio e luci per girare un'intervista video pulita, senza noleggiare più materiale del necessario.",
    date: "2026-11-18",
    relatedCategories: ["camere", "ottiche", "audio", "luci"],
    intro:
      "Per un'intervista video la camera conta meno di quanto si pensi: audio, luce e inquadratura fanno la differenza. Ecco come ragionare prima di noleggiare, per scegliere solo ciò che serve davvero.",
    sections: [
      {
        heading: "Parti dalla durata e dalle condizioni di ripresa",
        paragraphs: [
          "Un'intervista dura spesso da venti minuti a più di un'ora senza interruzioni. Cerca una camera che consenta riprese lunghe in continuo e che gestisca bene la luce degli ambienti interni, dove di solito si gira.",
          "Se hai bisogno di due inquadrature (una frontale e una laterale), noleggia due camere compatibili tra loro, in modo da avere colori simili in montaggio.",
        ],
      },
      {
        heading: "L'ottica: meglio una focale versatile",
        paragraphs: [
          "Per un'intervista in spazi medio-piccoli una focale standard luminosa permette di staccare il soggetto dallo sfondo senza dover allontanare la camera.",
          "Se hai poco spazio, una focale più corta evita di dover arretrare. Se vuoi un'immagine più compressa, una focale media o un piccolo tele funziona bene, a patto di avere la distanza.",
        ],
      },
      {
        heading: "L'audio viene prima dell'immagine",
        paragraphs: [
          "Chi guarda tollera un'immagine imperfetta, ma non un audio rumoroso. Un microfono lavalier o una serie di microfoni wireless vicini alla bocca dà risultati molto migliori del microfono della camera.",
          "Porta sempre cuffie per controllare il suono mentre registri e, se possibile, registra un secondo audio di riserva.",
        ],
      },
      {
        heading: "La luce: poca ma ben posizionata",
        paragraphs: [
          "Una sola luce morbida laterale, più un riempimento leggero, basta per un'intervista professionale. Un modificatore (softbox o pannello diffusore) rende la luce più naturale sul volto.",
          "Se c'è una finestra, usala come luce principale e usa la luce artificiale solo per bilanciare, evitando di mescolare temperature di colore diverse.",
        ],
      },
      {
        heading: "Cosa noleggiare in pratica",
        paragraphs: [
          "Per una singola intervista bastano in genere una camera, un'ottica luminosa, un microfono lavalier, una luce con modificatore e un cavalletto stabile. Aggiungi una seconda camera solo se serve il doppio punto di vista.",
          "Se non sei sicuro della combinazione, descrivi il tuo progetto nella richiesta: ti aiutiamo a costruire un kit adatto e ti inviamo un preventivo prima di qualsiasi conferma.",
        ],
      },
    ],
  },
];

export function getGuidePost(slug: string) {
  return GUIDE_POSTS.find((post) => post.slug === slug);
}

export function formatGuideDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
