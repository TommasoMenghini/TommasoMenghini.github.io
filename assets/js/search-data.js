// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    lang: "en",
    section: "Navigation",
    handler: () => {
      window.location.href = "/en/";
    },
  },{
    id: "nav-chi-sono",
    title: "chi sono",
    lang: "it",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "cv",
          lang: "en",
          description: "My curriculum vitae (updated December 2026)",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/cv/";
          },
        },{id: "nav-cv",
          title: "cv",
          lang: "it",
          description: "Ecco il mio curriculum vitae (aggiornato a Dicembre 2026)",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-projects",
          title: "projects",
          lang: "en",
          description: "A summary of some of my projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/projects/";
          },
        },{id: "nav-progetti",
          title: "progetti",
          lang: "it",
          description: "Sintesi di alcuni miei progetti.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-articles",
          title: "articles",
          lang: "en",
          description: "Short articles on statistics and survey methodology.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/articles/";
          },
        },{id: "nav-articoli",
          title: "articoli",
          lang: "it",
          description: "Brevi articoli di statistica e metodologia dei sondaggi.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/articles/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          lang: "en",
          description: "A selection of GitHub repositories (personal and academic projects).",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/repositories/";
          },
        },{id: "nav-repository",
          title: "repository",
          lang: "it",
          description: "Selezione di repository GitHub (progetti personali e didattici).",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-library",
          title: "library",
          lang: "en",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/books/";
          },
        },{id: "nav-libreria",
          title: "libreria",
          lang: "it",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "articles-campioni-probabilistici-e-non-probabilistici-a-confronto",
          title: 'Campioni probabilistici e non probabilistici a confronto',
          lang: "it",
          description: "Come vengono costruiti, quali errori comportano e quando possono essere utilizzati.",
          section: "Articles",handler: () => {
              window.location.href = "/articles/campioni-probabilistici-non-probabilistici/";
            },},{id: "articles-probability-and-nonprobability-samples-compared",
          title: 'Probability and nonprobability samples compared',
          lang: "en",
          description: "How they are built, which errors they involve, and when they can be used.",
          section: "Articles",handler: () => {
              window.location.href = "/en/articles/probability-nonprobability-samples/";
            },},{id: "projects-l-39-affidabilità-dei-sondaggi-elettorali",
          title: 'L&amp;#39;Affidabilità dei Sondaggi Elettorali',
          lang: "it",
          description: "Studio sull&#39;affidabilità statistica degli istituti demoscopici e delle loro distorsioni sistematiche",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-mercato-immobiliare-a-milano",
          title: 'Mercato Immobiliare a Milano',
          lang: "it",
          description: "Generalized Additive Models per la Previsione dei Prezzi delle Case a Milano",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-clustering-bayesiano",
          title: 'Clustering Bayesiano',
          lang: "it",
          description: "Salso e Greedy Search, algoritmi a confronto per l’ottimizzazione bayesiana del clustering dei dati attraverso processo decisionale",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-the-reliability-of-election-polls",
          title: 'The Reliability of Election Polls',
          lang: "en",
          description: "A study on the statistical reliability of polling organizations and their systematic biases",
          section: "Projects",handler: () => {
              window.location.href = "/en/projects/1_project/";
            },},{id: "projects-the-milan-housing-market",
          title: 'The Milan Housing Market',
          lang: "en",
          description: "Generalized Additive Models for predicting house prices in Milan",
          section: "Projects",handler: () => {
              window.location.href = "/en/projects/2_project/";
            },},{id: "projects-bayesian-clustering",
          title: 'Bayesian Clustering',
          lang: "en",
          description: "SALSO and Greedy Search: a comparison of two algorithms for Bayesian clustering based on a decision-theoretic approach",
          section: "Projects",handler: () => {
              window.location.href = "/en/projects/3_project/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%6F%6D%6D%61%73%6F%6D%65%6E%67%68%69%6E%69@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tommaso-menghini-3b99b23a8", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },].filter((item) => !item.lang || item.lang === document.documentElement.lang);
