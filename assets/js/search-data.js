// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "Household finance · Industrial organization",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Last updated December 2026",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-cats",
          title: "Cats",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cats/";
          },
        },{id: "news-i-received-the-canadian-economics-association-best-undergraduate-paper-award",
          title: 'I received the Canadian Economics Association Best Undergraduate Paper Award!',
          description: "",
          section: "News",},{id: "news-i-received-the-bank-of-canada-master-s-scholarship-for-women-in-economics",
          title: 'I received the Bank of Canada Master’s Scholarship for Women in Economics!',
          description: "",
          section: "News",},{id: "news-i-received-a-doctoral-fellowship-from-the-social-sciences-and-humanities-research-council-of-canada",
          title: 'I received a Doctoral Fellowship from the Social Sciences and Humanities Research Council...',
          description: "",
          section: "News",},{id: "news-i-received-the-young-scholars-best-paper-award-at-the-georgia-tech-atlanta-fed-household-finance-conference",
          title: 'I received the Young Scholars Best Paper Award at the Georgia Tech–Atlanta Fed...',
          description: "",
          section: "News",},{id: "news-i-received-a-brattle-group-phd-candidate-award-for-outstanding-research-from-the-western-finance-association",
          title: 'I received a Brattle Group PhD Candidate Award for Outstanding Research from the...',
          description: "",
          section: "News",},{id: "news-i-received-the-christensen-dissertation-fellowship-from-the-university-of-wisconsin-madison-for-2027",
          title: 'I received the Christensen Dissertation Fellowship from the University of Wisconsin–Madison for 2027!...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%6E%6E%69%65.%63%75%69@%77%69%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/minniecui", "_blank");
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
