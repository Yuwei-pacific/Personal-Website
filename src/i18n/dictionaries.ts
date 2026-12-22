import type { Locale } from "./config";

type Dictionary = {
  navigation: {
    home: string;
    about: string;
    work: string;
    homeAria: string;
    aboutAria: string;
    workAria: string;
    menu: string;
    close: string;
    openMenu: string;
    closeMenu: string;
    headerAria: string;
    noItems: string;
    socials: string;
    socialLinksAria: string;
    language: string;
    switchLanguage: string;
    theme: string;
    themeLight: string;
    themeDark: string;
  };
  common: {
    skipToMain: string;
    portraitAlt: string;
  };
  home: {
    hero: {
      basedIn: string;
      /** 口号拆成四段：before + 化开的 accent + after 是第一行，end 是第二行 */
      slogan: { before: string; accent: string; after: string; end: string };
      /** 身份段：lead 用墨色（身份和所在地），rest 用淡墨（目前的工作） */
      identity: { lead: string; rest: string };
      cta: string;
      /** 接外部项目：首屏联系方式旁边和页脚各说一次 */
      availability: string;
    };
    aboutPreview: {
      title: string;
      /** 标题里手绘圈标出的词，不含词尾标点 */
      circledWord: string;
      body: string;
      cta: string;
    };
    projects: {
      title: string;
      empty: string;
      /** 标题旁计数的量词，供辅助技术拼出可读的标签（如 "5 progetti"） */
      countLabel: string;
      /** 精选之外其余项目的目录标题 */
      index: string;
    };
  };
  about: {
    eyebrow: string;
    roleLabel: string;
    locationLabel: string;
    languagesLabel: string;
    languages: string[];
    /**
     * 第一屏的两层文字：intro.lead 是大标题（我是谁、从哪来）；intro.body 是简介（工作、接项目、教育背景）。
     * intro.body 也用于简历，独立阅读时应能看懂。
     * 出处「墨分五色」不在这页讲了（用户 2026-11-16）：留给将来的视觉识别案例，文案在品牌手册 10 里
     */
    /** leadStress：大标题里用手画线划出来的那个词（手册 06：一个标题最多一个） */
    intro: { lead: string; leadStress: string; body: string };
    education: string;
    experience: string;
    capabilities: string;
    capabilitiesEmpty: string;
    resumeEmpty: string;
  };
  project: {
    back: string;
    type: string;
    year: string;
    client: string;
    location: string;
    visitOfficial: string;
    visitProject: string;
    credits: string;
    contributors: string;
    roles: string;
    skills: string;
    gallery: string;
    links: string;
    nextProject: string;
    playVideo: string;
    pauseVideo: string;
    playGalleryVideo: string;
    viewGalleryImage: string;
  };
  footer: {
    getInTouch: string;
    site: string;
    elsewhere: string;
    basedIn: string;
    workingInternationally: string;
    rights: string;
    aria: string;
  };
  errors: {
    notFoundTitle: string;
    /** 404 标题里划线的那个词 */
    notFoundStress: string;
    notFoundBody: string;
    backHome: string;
    errorEyebrow: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
  };
  metadata: {
    siteTitle: string;
    siteDescription: string;
    keywords: string[];
    aboutTitle: string;
    aboutDescription: string;
    projectNotFound: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  it: {
    navigation: {
      home: "Home",
      about: "Chi sono",
      work: "Progetti",
      homeAria: "Vai alla home",
      aboutAria: "Scopri Yuwei Li",
      workAria: "Vedi i progetti selezionati",
      menu: "Menu",
      close: "Chiudi",
      openMenu: "Apri menu",
      closeMenu: "Chiudi menu",
      headerAria: "Navigazione principale",
      noItems: "Nessuna voce",
      socials: "Social",
      socialLinksAria: "Link social",
      language: "Lingua",
      switchLanguage: "Passa all’inglese",
      theme: "Tema",
      themeLight: "Chiaro",
      themeDark: "Scuro",
    },
    common: {
      skipToMain: "Vai al contenuto principale",
      portraitAlt: "Ritratto di Yuwei Li",
    },
    home: {
      hero: {
        basedIn: "Lavoro da Milano con clienti internazionali",
        slogan: { before: "", accent: "Design", after: ", perlopiù", end: "su schermo." },
        identity: {
          lead: "Sono Yuwei Li, communication designer e frontend developer a Milano.",
          rest: " Attualmente mi occupo di UX a POLI.design.",
        },
        cta: "Parliamone →",
        availability: "Disponibile per progetti freelance",
      },
      aboutPreview: {
        title: "Mi piace far muovere le cose.",
        circledWord: "muovere",
        body:
          "A volte è una piccola interazione. A volte è un intero sito web. Ogni tanto, è solo una linea d’inchiostro.",
        cta: "Scopri di più →",
      },
      projects: {
        title: "Progetti",
        empty: "I progetti appariranno qui dopo la pubblicazione in Sanity.",
        countLabel: "progetti",
        index: "Indice",
      },
    },
    about: {
      eyebrow: "Chi sono",
      roleLabel: "Ruolo",
      locationLabel: "Luogo",
      languagesLabel: "Lingue",
      languages: ["Cinese — madrelingua", "Inglese — B2", "Italiano — B2"],
      // 意大利语文案是草稿，上线前请母语者过一遍（品牌手册 10）。
      intro: {
        lead: "Sono Yuwei Li. Vengo dalla Cina e vivo a Milano.",
        leadStress: "Milano",
        body:
          "Lavoro come UX designer a POLI.design. Come freelance progetto identità visive e sviluppo siti web. Ho conseguito la laurea magistrale in Communication Design al Politecnico di Milano.",
      },
      education: "Formazione",
      experience: "Esperienza",
      capabilities: "Competenze",
      capabilitiesEmpty:
        "Le competenze appariranno qui dopo la pubblicazione in Sanity.",
      resumeEmpty: "Le voci appariranno qui dopo la pubblicazione in Sanity.",
    },
    project: {
      back: "← Torna ai progetti",
      type: "Tipologia",
      year: "Anno",
      client: "Cliente",
      location: "Luogo",
      visitOfficial: "Visita il sito ufficiale",
      visitProject: "Visita il progetto",
      credits: "Crediti del progetto",
      contributors: "Collaboratori",
      roles: "I miei ruoli",
      skills: "Competenze",
      gallery: "Galleria",
      links: "Link",
      nextProject: "Prossimo progetto",
      playVideo: "Riproduci il video di copertina",
      pauseVideo: "Metti in pausa il video di copertina",
      playGalleryVideo: "Riproduci video",
      viewGalleryImage: "Apri immagine",
    },
    footer: {
      getInTouch: "Contatti",
      site: "Sito",
      elsewhere: "Altrove",
      basedIn: "Dove lavoro",
      workingInternationally: "Lavoro a livello internazionale",
      rights: "Tutti i diritti riservati",
      aria: "Navigazione nel footer",
    },
    errors: {
      notFoundTitle: "Pagina non trovata",
      notFoundStress: "non",
      notFoundBody:
        "La pagina che cerchi non esiste oppure è stata spostata.",
      backHome: "← Torna alla home",
      errorEyebrow: "Qualcosa è andato storto",
      errorTitle: "Impossibile caricare la pagina",
      errorBody:
        "Si è verificato un errore imprevisto. Riprova. Se il problema persiste, la pagina potrebbe essere temporaneamente non disponibile.",
      retry: "Riprova",
    },
    metadata: {
      siteTitle: "Yuwei Li | Communication Designer e Frontend Developer",
      siteDescription:
        "Sono Yuwei Li, communication designer e frontend developer a Milano. Mi occupo di UX a POLI.design. Qui trovi i miei progetti di grafica, interazione e sviluppo web.",
      keywords: [
        "Yuwei Li",
        "portfolio design Milano",
        "communication designer",
        "frontend developer",
        "UX UI design",
        "sviluppo web",
      ],
      aboutTitle: "Chi sono",
      aboutDescription:
        "Il mio lavoro come UX designer a POLI.design, i progetti freelance, la mia formazione e le competenze in design della comunicazione e sviluppo frontend.",
      projectNotFound: "Progetto non trovato",
    },
  },
  en: {
    navigation: {
      home: "Home",
      about: "About",
      work: "Work",
      homeAria: "Go to homepage",
      aboutAria: "About Yuwei Li",
      workAria: "View selected work",
      menu: "Menu",
      close: "Close",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      headerAria: "Main navigation",
      noItems: "No items",
      socials: "Social",
      socialLinksAria: "Social links",
      language: "Language",
      switchLanguage: "Switch to Italian",
      theme: "Theme",
      themeLight: "Light",
      themeDark: "Dark",
    },
    common: {
      skipToMain: "Skip to main content",
      portraitAlt: "Portrait of Yuwei Li",
    },
    home: {
      hero: {
        basedIn: "Based in Milan, working with international clients",
        slogan: { before: "", accent: "Design", after: ", mostly", end: "for screens." },
        identity: {
          lead: "I’m Yuwei Li, a communication designer and frontend developer based in Milan.",
          rest: " Currently working in UX at POLI.design.",
        },
        cta: "Get in touch →",
        availability: "Available for freelance work",
      },
      aboutPreview: {
        title: "I like making things move.",
        circledWord: "move",
        body:
          "Sometimes it’s a small interaction. Sometimes it’s an entire website. Occasionally, it’s just a line of ink.",
        cta: "More about me →",
      },
      projects: {
        title: "Work",
        empty: "Projects will appear here once they are published in Sanity.",
        countLabel: "projects",
        index: "Index",
      },
    },
    about: {
      eyebrow: "About me",
      roleLabel: "Role",
      locationLabel: "Location",
      languagesLabel: "Languages",
      languages: ["Chinese — native", "English — B2", "Italian — B2"],
      intro: {
        lead: "I’m Yuwei Li. I’m from China and I live in Milan.",
        leadStress: "Milan",
        body:
          "I work as a UX designer at POLI.design. I also design visual identities and build websites for freelance clients. I hold an MSc in Communication Design from Politecnico di Milano.",
      },
      education: "Education",
      experience: "Experience",
      capabilities: "Capabilities",
      capabilitiesEmpty:
        "Capabilities will appear here once they are published in Sanity.",
      resumeEmpty: "Entries will appear here once they are published in Sanity.",
    },
    project: {
      back: "← Back to projects",
      type: "Type",
      year: "Year",
      client: "Client",
      location: "Location",
      visitOfficial: "Visit the official website",
      visitProject: "View project",
      credits: "Project credits",
      contributors: "Contributors",
      roles: "My roles",
      skills: "Skills",
      gallery: "Gallery",
      links: "Links",
      nextProject: "Next project",
      playVideo: "Play cover video",
      pauseVideo: "Pause cover video",
      playGalleryVideo: "Play video",
      viewGalleryImage: "View image",
    },
    footer: {
      getInTouch: "Get in touch",
      site: "Site",
      elsewhere: "Elsewhere",
      basedIn: "Based in",
      workingInternationally: "Working internationally",
      rights: "All rights reserved",
      aria: "Footer navigation",
    },
    errors: {
      notFoundTitle: "Page not found",
      notFoundStress: "not",
      notFoundBody:
        "The page you are looking for doesn’t exist or may have been moved.",
      backHome: "← Back home",
      errorEyebrow: "Something went wrong",
      errorTitle: "This page failed to load",
      errorBody:
        "An unexpected error occurred. Try again. If the problem persists, the page may be temporarily unavailable.",
      retry: "Try again",
    },
    metadata: {
      siteTitle: "Yuwei Li | Communication Designer & Frontend Developer",
      siteDescription:
        "I’m Yuwei Li, a communication designer and frontend developer based in Milan. I work in UX at POLI.design. Explore my websites, interfaces and visual identities.",
      keywords: [
        "Yuwei Li",
        "portfolio",
        "communication designer",
        "frontend developer",
        "UX/UI design",
        "interaction design",
        "web development",
      ],
      aboutTitle: "About",
      aboutDescription:
        "Read about my work as a UX designer at POLI.design, my freelance projects, and my background in communication design and frontend development.",
      projectNotFound: "Project not found",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
