/* =====================================================================
   SITE CONTENT
   This is the only file you need to touch to update the portfolio.
   Every list on the page is rendered from the objects below.
   ===================================================================== */

window.SITE = {

  /* ---------- About → toolbox and languages ---------- */
  skills: [
    "C", "C++", "Java", "Python", "Haskell", "Dart / Flutter",
    "PHP", "JavaScript", "HTML / CSS", "SQL", "Firebase", "Docker", "Git", "Linux"
  ],
  languages: [
    ["Portuguese", "Native"],
    ["English", "Full professional"]
  ],

  /* ---------- Work → project cards ----------
     t:      title              sub:  small line above the title
     d:      description        tags: tech used
     url:    GitHub link
     images: screenshots, in order. Put them in images/<project>/ and list
             the paths here. Leave it empty [] and the card shows a
             "screenshots coming soon" placeholder. */
  projects: [
    {
      t: "League of Minix",
      sub: "Game on MINIX 3 · Computer Laboratory",
      d: "A 2-player local versus game running on MINIX 3, built on our own drivers for the timer, keyboard, mouse and graphics card (VBE, double buffering). Two champions fight down a lane with minion waves, towers and an upgrade shop. Team of 4.",
      tags: ["C", "MINIX 3", "Device drivers"],
      url: "https://github.com/paipaga/League-of-Minix",
      images: [
        "images/LOM/image1.png",
        "images/LOM/image2.png",
        "images/LOM/image3.png",
        "images/LOM/image4.png"
      ]
    },
    {
      t: "Weather & Fleet",
      sub: "EBEC Porto '26 · 2nd place",
      d: "Built in 24 hours: a machine-learning model that forecasts weather and the road-accident risk that comes with it, feeding a resource-management layer that estimates how many emergency vehicles to deploy. Team of 4, 2nd place.",
      tags: ["Python", "Machine learning", "Optimisation"],
      url: "https://github.com/paipaga/WeatherPrevision_EBEC",
      images: [
        "images/weatherpredict/image1.png",
        "images/weatherpredict/image2.png",
        "images/weatherpredict/image3.png"
      ]
    },
    {
      t: "CircleUp",
      sub: "Mobile app · Software Engineering",
      d: "A Flutter app where friends join themed groups, complete daily challenges with photo proof and vote on each other's submissions, with points and leaderboards. Built in sprints by a team of 5 on a Firebase backend (Auth, Firestore, Storage, Cloud Functions, FCM).",
      tags: ["Flutter", "Dart", "Firebase"],
      url: "https://github.com/paipaga/CircleUp",
      images: []
    },
    {
      t: "SmartCampus",
      sub: "SciTech Hackathon '26 · 3rd place",
      d: "A digital twin of six classrooms that simulates occupancy, temperature, humidity and CO₂, publishes it over MQTT to a Coreflux broker, and lets a Streamlit dashboard send commands back to the devices. 3rd place.",
      tags: ["Python", "Streamlit", "Coreflux"],
      url: "https://github.com/paipaga/SciTech-Hackaton",
      images: [
        "images/smartcampus/image1.png",
        "images/smartcampus/image2.png",
        "images/smartcampus/image3.png"
      ]
    },
    {
      t: "PhoenixForce Gym",
      sub: "Web app · Web Languages & Technologies",
      d: "A gym web app in plain PHP and SQLite with member, trainer and admin roles: class scheduling and enrolment, equipment and zones, reviews, private messaging and a REST-style API.",
      tags: ["PHP", "SQLite", "JavaScript", "HTML / CSS"],
      url: "https://github.com/paipaga/PhoenixForce-Gym-Website",
      images: [
        "images/gym/image1.png",
        "images/gym/image2.png",
        "images/gym/image3.png",
        "images/gym/image4.png",
        "images/gym/image5.png",
        "images/gym/image6.png",
        "images/gym/image7.png",
        "images/gym/image8.png",
        "images/gym/image9.png"
      ]
    }
  ],

  /* ---------- Experience (newest first) ----------
     badge is optional: ["2nd", "Place"]
     team is optional — a "thanks to the team" box under the entry:
       team: {
         title: "Thanks to the team",          // optional, this is the default
         note:  "A sentence of thanks.",       // optional
         people: [                             // optional; url is optional too
           { name: "Name Surname", url: "https://github.com/their-user" },
           { name: "Name Surname" }
         ]
       }                                                                    */
  experience: [
    {
      when: "October 2026",
      kind: "Hackathon",
      t: "SciTech Hackathon '26",
      org: "Porto",
      d: "Co-developed SmartCampus, a digital twin of a classroom floor that streams live sensor data over MQTT and lets operators control the building from a dashboard.",
      tags: ["Python", "MQTT", "IoT"],
      badge: ["3rd", "Place"],
      team: {
        note: "A podium is never a solo effort. Thank you to my teammates for the ideas, the long hours and the good mood all the way to the finish.",
        people: [
          { name: "Gabriela Felgueiras", url: "https://www.linkedin.com/in/gabrielafelgueiras/" },
          { name: "Luís Lima", url: "https://www.linkedin.com/in/luislima9970/" },
          { name: "Vasco Castanheira", url: "https://www.linkedin.com/in/vasco-castanheira-67370337b/" }
        ]
      }
    },
    {
      when: "July 2026",
      kind: "Work",
      t: "Softideia",
      org: "Felgueiras, Portugal",
      d: "Developed a machine-learning model to predict order delivery dates, built an email notification system for a Docker-based environment, and designed an AI agent inside the web application that reads the database, understands user requests and carries out actions across the site on its own.",
      tags: ["Machine learning", "AI agents", "Docker", "Web"]
    },
    {
      when: "March 2026",
      kind: "Hackathon",
      t: "EBEC Porto '26",
      org: "FEUP · 24-hour competition",
      d: "Predicted weather and road-accident risk with machine learning and turned it into an emergency-fleet deployment plan, competing against multi-disciplinary teams in a team of 4.",
      tags: ["Python", "Machine learning", "Teamwork"],
      badge: ["2nd", "Place"],
      team: {
        note: "24 hours, very little sleep and a 2nd place we earned together. Thank you to the best team I could have asked for.",
        people: [
          { name: "Gabriela Felgueiras", url: "https://www.linkedin.com/in/gabrielafelgueiras/" },
          { name: "Luís Lima", url: "https://www.linkedin.com/in/luislima9970/" },
          { name: "Vasco Castanheira", url: "https://www.linkedin.com/in/vasco-castanheira-67370337b/" }
        ]
      }
    },
    {
      when: "Sep 2024 — Present",
      kind: "Education",
      t: "BSc Informatics and Computing Engineering",
      org: "Faculdade de Engenharia da Universidade do Porto (FEUP)",
      d: "Third year. Coursework spanning algorithms, computer laboratory (low-level C), software engineering, web technologies and functional and logic programming.",
      tags: ["FEUP", "LEIC"]
    }
  ],

  /* ---------- Focus ----------
     i is the inner SVG of a 24×24 line icon */
  focus: [
    {
      t: "Cybersecurity",
      d: "Understanding how systems can be broken, and how to keep them safe.",
      st: "Currently exploring",
      i: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
    },
    {
      t: "Web development",
      d: "From PHP and SQLite back ends to Flutter apps on Firebase, and AI features inside real web apps.",
      st: "PHP · JS",
      i: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'
    },
    {
      t: "Algorithms",
      d: "Graphs, parsers and optimisation problems, in C++ and Haskell.",
      st: "C++ · Haskell",
      i: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8.3M18 8l-5 8.3"/>'
    },
    {
      t: "Machine learning",
      d: "Forecasting models, from a hackathon podium to predicting delivery dates at Softideia.",
      st: "Python",
      i: '<path d="M4 19h16M6 16l4-5 3 3 5-7"/><circle cx="18" cy="7" r="1.6"/>'
    }
  ],

  /* ---------- Contact links ---------- */
  links: [
    { k: "Email", v: "josemiguelpacheco040806@gmail.com", h: "mailto:josemiguelpacheco040806@gmail.com" },
    { k: "GitHub", v: "github.com/paipaga", h: "https://github.com/paipaga" },
    { k: "LinkedIn", v: "linkedin.com/josé-pacheco", h: "https://www.linkedin.com/in/josé-pacheco-812133385/" }
  ]
};
