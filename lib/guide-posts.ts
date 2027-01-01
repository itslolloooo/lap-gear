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
    slug: "checklist-set-video-prima-di-girare",
    title: "Checklist del set video: cosa controllare prima di girare",
    description:
      "Una checklist pratica per preparare un set video con materiale a noleggio: cosa controllare prima del ritiro, in location e a fine giornata.",
    date: "2027-01-01",
    relatedCategories: ["camere", "audio", "luci", "stativi-cavalletti"],
    intro:
      "Quasi tutti i problemi sul set si risolvono prima di iniziare a girare. Con il materiale a noleggio, poi, una buona preparazione evita di scoprire a metà giornata che manca un cavo o una batteria. Ecco una checklist semplice, da adattare al tuo progetto.",
    sections: [
      {
        heading: "Prima della richiesta: definisci cosa devi girare",
        paragraphs: [
          "Scrivi in poche righe che cosa devi riprendere, dove, per quante ore e con quante persone. Queste informazioni servono per capire quale materiale ti serve davvero e per ricevere un preventivo più preciso.",
          "Segna anche le date di ritiro e di riconsegna, tenendo conto di eventuali prove o sopralluoghi. Ricorda che il noleggio parte da una richiesta: il preventivo arriva prima di qualsiasi conferma, quindi conviene muoversi con un po' di anticipo.",
        ],
      },
      {
        heading: "Al ritiro: controlla tutto insieme",
        paragraphs: [
          "Il ritiro avviene su appuntamento. Dedica qualche minuto a controllare che il kit sia completo: corpo camera, ottiche, batterie, caricabatterie, cavi, schede di memoria e accessori che hai indicato nella richiesta.",
          "Accendi la camera, verifica che l'ottica si monti correttamente e prova l'audio con le cuffie. Se qualcosa non ti torna, è il momento giusto per dirlo.",
        ],
      },
      {
        heading: "La sera prima: carica e prepara",
        paragraphs: [
          "Carica tutte le batterie e, se possibile, portane più del minimo che pensi di usare. Formatta le schede di memoria nella camera e controlla di avere spazio sufficiente per l'intera giornata di riprese.",
          "Prepara una borsa per ogni reparto (camera, audio, luci) e fai una foto del contenuto: a fine giornata è più facile accorgersi se manca qualcosa.",
        ],
      },
      {
        heading: "In location: ordine e test",
        paragraphs: [
          "Arriva con un po' di margine, monta camera, cavalletto e luci con calma e fai una registrazione di prova con audio. Riascoltala con le cuffie e riguardala per controllare messa a fuoco, esposizione ed eventuali rumori di fondo.",
          "Tieni cavi e accessori in un unico punto, lontano dai passaggi, e indica a una persona della squadra chi si occupa di cosa. Un set ordinato è anche un set più sicuro.",
        ],
      },
      {
        heading: "A fine giornata: copia, controlla, riconsegna",
        paragraphs: [
          "Prima di smontare, verifica che le riprese importanti siano state registrate e, appena possibile, copiale in due posti diversi. Solo dopo libera le schede.",
          "Rimetti ogni elemento nella sua borsa, confronta il contenuto con la foto scattata prima e porta tutto alla riconsegna concordata. Per scegliere il materiale del prossimo progetto puoi consultare le pagine delle categorie, come camere, audio, luci e stativi, oppure sfogliare il catalogo.",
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
