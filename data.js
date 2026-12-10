/* ==========================================================================
   SITE DATA — edit this file to update content. No other file needs to change.
   Leave a value as "" or null if it is not available yet; the site handles it.
   ========================================================================== */
window.SITE_DATA = {
  profile: {
    name: "Monsoon Ghimire",
    status: "Student developer · Class 12",
    intro: "I’m Monsoon Ghimire — a student developer exploring software engineering, programming, and machine learning. I enjoy understanding how things work and turning ideas into practical projects.",
    learningFocus: "Python, C and machine learning",
    email: "",                 // TODO: add your verified email, e.g. "name@example.com"
    photo: "",                 // e.g. "assets/images/profile/monsoon-ghimire.jpg"
    photoAlt: "Portrait of Monsoon Ghimire",
    about: [
      "I’m a Class 12 student with a growing interest in programming, software engineering and machine learning.",
      "I’m currently deepening my skills in Python and C, building small projects to practise what I learn, and exploring machine learning and Django along the way.",
      "My goal is to keep learning, build useful software, and grow into a capable software developer."
    ]
  },

  social: [
    { label: "GitHub", url: "https://github.com/monsoonghimire" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/monsoon-ghimire-36b8a834a/" }
    // { label: "Another", url: "https://..." }
  ],

  /* level: "using" | "basic" | "exploring" */
  skills: [
    { category: "Programming", items: [
      { name: "Python", level: "using" },
      { name: "C", level: "basic" }
    ]},
    { category: "Frontend", items: [
      { name: "HTML", level: "using" },
      { name: "CSS", level: "using" },
      { name: "JavaScript", level: "using" }
    ]},
    { category: "Backend & frameworks", items: [
      { name: "Django", level: "basic" }
    ]},
    { category: "Computer science", items: [
      { name: "Data structures", level: "basic" },
      { name: "Problem solving", level: "using" },
      { name: "Programming fundamentals", level: "using" }
    ]},
    { category: "Exploration", items: [
      { name: "Machine learning", level: "exploring" },
      { name: "Artificial intelligence", level: "exploring" }
    ]},
    { category: "Tools", items: [
      { name: "Git", level: "using" },
      { name: "GitHub", level: "using" }
    ]}
  ],

  /* repo / demo: full URL or null. image: path or "" (optional screenshot) */
  projects: [
    {
      name: "Python ToDo App",
      summary: "A task management application built in Python for organising daily work.",
      does: "Lets you add and track tasks from the command line, with tasks saved to a file.",
      learned: "Core programming patterns and working with file input and output.",
      tech: ["Python", "CLI", "File I/O"],
      repo: null, demo: null, image: "", imageAlt: ""
    },
    {
      name: "Calculator",
      summary: "A calculator built in Python with both a command-line and a Tkinter GUI version.",
      does: "Performs arithmetic in the terminal or through a simple graphical window.",
      learned: "Building the same tool in two interfaces, including a first GUI with Tkinter.",
      tech: ["Python", "Tkinter", "GUI"],
      repo: null, demo: null, image: "", imageAlt: ""
    },
    {
      name: "Django Website",
      summary: "A small web project built while learning Django.",
      does: "Covers models, views, templates and URL routing in a basic Django site.",
      learned: "The fundamentals of Django’s MVT architecture.",
      tech: ["Python", "Django", "HTML", "CSS"],
      repo: null, demo: null, image: "", imageAlt: ""
    }
  ],

  /* file: "assets/certificates/your-file.jpg" or ".pdf". type: "image" | "pdf" */
  certificates: [
    /* {
      title: "Certificate title",
      issuer: "Issuing organisation",
      date: "Month YYYY",
      description: "One or two sentences.",
      file: "assets/certificates/example.jpg",
      type: "image",
      alt: "Describe what the certificate shows",
      verifyUrl: ""
    } */
  ],

  /* Add entries only when verified. "when" is free text (e.g. "2025" or "Ongoing"). */
  journey: [
    { when: "Ongoing", title: "Class 12 student", text: "Studying while building and learning software development on the side." },
    { when: "Ongoing", title: "Python and C", text: "Strengthening programming fundamentals, with Python as the main language." },
    { when: "Built", title: "First projects", text: "A Python ToDo app, a calculator with a Tkinter GUI, and a small Django website." },
    { when: "Exploring", title: "Machine learning", text: "Learning the foundations and looking for practical projects to build." }
  ]
};
