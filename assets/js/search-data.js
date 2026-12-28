// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-chi-sono",
    title: "chi sono",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "cv",
          description: "Ecco il mio curriculum vitae (aggiornato a Dicembre 2026)",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-progetti",
          title: "progetti",
          description: "Sintesi di alcuni miei progetti.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repository",
          title: "repository",
          description: "Selezione di repository GitHub (progetti personali e didattici).",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-libreria",
          title: "libreria",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "projects-l-39-affidabilità-dei-sondaggi-elettorali",
          title: 'L&amp;#39;Affidabilità dei Sondaggi Elettorali',
          description: "Studio sull&#39;affidabilità statistica degli istituti demoscopici e delle loro distorsioni sistematiche",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-mercato-immobiliare-a-milano",
          title: 'Mercato Immobiliare a Milano',
          description: "Generalized Additive Models per la Previsione dei Prezzi delle Case a Milano",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-clustering-bayesiano",
          title: 'Clustering Bayesiano',
          description: "Salso e Greedy Search, algoritmi a confronto per l’ottimizzazione bayesiana del clustering dei dati attraverso processo decisionale",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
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
    },];
