/* All site content lives here. Both the passport page and the simple page read from this file. */
const GH = "https://github.com/wensan19";
const BLOB = GH + "/portfolio/blob/main/assets/work/";

const SITE = {
  github: GH,
  linkedin: "https://www.linkedin.com/in/wen-san-goh-477641361/",
  email: "wensangohsg@gmail.com",
  resume: "assets/Goh-Wen-San-Resume.pdf",

  featured: [
    {
      name: "Kaki", tag: "1st Place, AWS SLA Geospatial Innovation Challenge 2026", role: "Team Leader", img: "kaki-win", wide: true,
      summary: "An age friendly neighbourhood platform that connects lonely and isolated seniors to nearby community activities and support.",
      stack: ["AWS Amplify", "API Gateway", "Lambda", "DynamoDB", "Bedrock", "CloudWatch", "OneMap"],
      problem: "Seniors who live alone may not know what support and activities are close to them, or may not want to go alone.",
      did: ["Led the team.", "Built a serverless AWS stack with OneMap for search, routing and population data.", "Continuing development with Singapore Polytechnic and SLA to bring the platform to real users."],
      slides: [["Competition slides", "kaki-competition", 24, "assets/work/kaki-slides.pdf"], ["Collaboration overview", "kaki-collab", 14, "assets/work/kaki-collaboration.pdf"]], video: "assets/work/kaki-demo.mp4", links: [["SLA GeoEngage 2026", "https://geospatial.sla.gov.sg/geoworks/geoengage/geoengage2026/"], ["Competition slides", "assets/work/kaki-slides.pdf"], ["Collaboration overview", "assets/work/kaki-collaboration.pdf"], ["Demo video", "assets/work/kaki-demo.mp4"]]
    },
    {
      name: "RippleFix", tag: "Team Leader, Top 10 Finalist, AI-GNITION 2026 (SIM)", role: "Team Leader", img: "rf", gallery: ["ripplefix-sim"],
      summary: "An AI agent that repairs room bookings after a disruption, with a person approving every change.",
      stack: ["React", "Vite", "FastAPI", "Python"],
      problem: "When a room suddenly becomes unavailable, someone has to find the affected bookings, check alternatives and avoid new clashes.",
      did: ["Led the team into the Top 10. We were the only Singapore Polytechnic group to make it.", "Room selection follows fixed rules and explains rejected options.", "When a second disruption happens, earlier moves that are still valid are kept."],
      slides: [["Finals presentation", "ripplefix", 7, "assets/work/ripplefix-slides.pdf"]], video: "assets/work/ripplefix-demo.mp4", captions: "assets/work/ripplefix-demo.vtt", videoTitle: "Mascot walkthrough", links: [["Live prototype", "https://ripple-fix.vercel.app"], ["Demo video", "https://youtu.be/Iyq1ogmAwEs"]]
    },
    {
      name: "Thryve", tag: "Personal project", role: "Full stack developer", img: "thryve", tall: true,
      summary: "A mobile first food tracking web app with editable AI meal analysis.",
      stack: ["React", "Node.js", "Gemini API"],
      problem: "Logging meals is tedious, and automatic estimates are often wrong without an easy way to correct them.",
      did: ["Built secure sign in with bcrypt, expiring sessions and a consent gate.", "Built photo upload with an ingredient level breakdown.", "Calories recalculate as the user edits ingredients."],
      links: [["Live app", "https://thryve-kohl.vercel.app/"], ["Demo video", "https://www.youtube.com/watch?v=-m7Xa6_BaBE"]]
    }
  ],

  more: [
    { name: "ClaimLock", type: "Hackathon", img: "claimlock-slide", wide: true, tag: "OCBC Ignite Innovation Challenge 2026, Team Leader",
      summary: "A payment check that asks whether the evidence supports the reason for paying, before money moves.", stack: ["React", "FastAPI", "Python"], slides: [["Pitch slides", "claimlock", 13, "assets/work/claimlock-slides.pdf"]], links: [] },
    { name: "Mandarin Meadow", type: "Personal", img: "meadow", tag: "Personal project",
      summary: "A browser based 3D game that teaches children Mandarin through exploring, writing and pronunciation.", stack: ["React Three Fiber", "Vite"], links: [["GitHub", GH + "/mandarin-meadow"]] },
    { name: "Crane Leasing Platform", type: "Industry", img: "crane", wide: true, inc: true, tag: "School industry project (Project INC), client: Hiap Heng",
      summary: "A web platform that matches clients to real crane inventory with live availability and pricing.", stack: ["Python", "Flask", "REST API"], links: [] },
    { name: "Image Generation and Control", type: "Coursework", img: "cifar-slide", wide: true, tag: "Deep learning, pair project",
      summary: "GAN and VAE image generation on CIFAR-10, and a DQN agent for the Pendulum control task.", stack: ["Python", "Keras", "Reinforcement learning"], slides: [["Part A: CIFAR-10 image generation", "cifar", 13, "assets/work/cifar-slides.pdf"], ["Part B: balancing a pendulum", "pendulum", 10, "assets/work/pendulum-slides.pdf"]], links: [] },
    { name: "Segmentation and Energy Forecasting", type: "Coursework", img: "segmentation", wide: true, tag: "AI and machine learning",
      summary: "Customer segmentation with clustering, and 60 month forecasts of gas, electricity and water use.", stack: ["Python", "scikit-learn", "Statsmodels"], slides: [["Segmentation report", "segmentation-report", 12, "assets/work/analysis-report-1.pdf"]], notebooks: [["Segmentation notebook", "assets/work/customer-segmentation.html"], ["Forecasting notebook", "assets/work/energy-forecasting.html"]], links: [] },
    { name: "Operation Management Dashboard", type: "Coursework", img: "powerbi", wide: true, note: "The actual dashboard cannot be shown because of client confidentiality.", tag: "Data visualisation, group project",
      summary: "A Power BI dashboard built for the Project INC client to view fleet and task operations.", stack: ["Power BI"], links: [] },
    { name: "Pawfect Wellness", type: "Coursework", img: "pawfect", tag: "Back end development",
      summary: "A wellness web app where completing challenges earns points to collect and raise virtual dogs.", stack: ["Node.js", "Express", "MySQL", "JWT"], links: [["Demo video", "https://www.youtube.com/watch?v=a32uwPxuJTE"], ["GitHub", GH + "/pawfect-wellness_-BED-"]] },
    { name: "Job Views Factor Analysis", type: "Coursework", img: "jobviews", wide: true, tag: "Data analysis",
      summary: "A study of how salary, job title, work type and location affect the number of views on a job post.", stack: ["Python", "Jupyter"], slides: [["Report", "jobviews-report", 15, "assets/work/analysis-report-2.pdf"]], notebooks: [["Notebook", "assets/work/job-views-analysis.html"]], links: [] },
    { name: "Character and Sentiment Models", type: "Coursework", img: "deep-ca1-slide", wide: true, tag: "Deep learning",
      summary: "A CNN that recognises handwritten letters and an RNN that classifies sentiment.", stack: ["Python", "Keras"], slides: [["Presentation slides", "deep-ca1", 29, "assets/work/deep-ca1-slides.pdf"]], links: [] },
    { name: "Transformer from Scratch", type: "Coursework", cover: "network", tag: "Generative AI",
      summary: "A small Transformer language model written in PyTorch.", stack: ["Python", "PyTorch"], links: [] },
    { name: "DNA Mutation Simulator", type: "Coursework", img: "dna-slide", wide: true, tag: "Data structures and algorithms",
      summary: "A Python simulator using a linked list for DNA sequences, with stack based undo.", stack: ["Python"], slides: [["Presentation slides", "dna", 12, "assets/work/dna-slides.pdf"]], links: [] },
    { name: "Sorting Algorithms Study", type: "Coursework", img: "sorting-slide", wide: true, tag: "Data structures and algorithms, pair project",
      summary: "Bubble, merge, insertion and heap sort compared by counting comparisons, with my own case study on adaptive sorting.", stack: ["Python"], slides: [["Presentation slides", "sorting", 15, "assets/work/sorting-slides.pdf"]], links: [] },
    { name: "Library Data Warehouse", type: "Coursework", img: "deng-slide", wide: true, tag: "Data engineering, group project",
      summary: "A library database taken from design to a data warehouse, with cleaning, analysis queries and indexing.", stack: ["MySQL", "MongoDB"], slides: [["Presentation slides", "deng", 20, "assets/work/deng-slides.pdf"]], links: [] },
    { name: "Catch and Go Pilot Study", type: "Coursework", img: "catchgo-slide", wide: true, tag: "Data visualisation, group project",
      summary: "A Power BI study that recommended Lakeside MRT as the pilot location for an AR game.", stack: ["Power BI"], slides: [["Presentation slides", "catchgo", 20, "assets/work/catchgo-slides.pdf"]], links: [] },
    { name: "CKA Website Concept", type: "Professional", img: "cka", tag: "CKA Design",
      summary: "A refreshed company website concept drafted and pitched to management.", stack: ["HTML", "CSS", "JavaScript"], links: [["View draft", "https://wensan19.github.io/cka-website/"]] },
    { name: "Company Website Rebuild", type: "Professional", img: "website", tag: "CKA Design",
      summary: "The company website rebuilt in WordPress so staff can update and manage it easily.", stack: ["WordPress"], links: [["Visit site", "https://www.cka-design.com/"]] },
    { name: "NFC Contact Websites", type: "Professional", img: "namecard", tag: "CKA Design",
      summary: "Personalised contact websites for NFC name cards, with matching card materials.", stack: ["Web design", "Adobe"], links: [["Sample site", "https://cka-design.github.io/cheryl-contact-card/"]] },
    { name: "3D Architectural Models", type: "Professional", img: "model1", tag: "CKA Design",
      summary: "SketchUp models produced from floor plans, and wallpaper concepts designed in Photoshop.", stack: ["SketchUp", "Photoshop"], gallery: ["model1", "model2"], links: [] },
    { name: "Project Video for One Shenton", type: "Professional", img: "intern", tag: "CKA Design",
      summary: "A project video filmed and edited for client presentation.", stack: ["Filmora"], links: [["Watch video", "https://www.youtube.com/watch?v=OsfIkdVPlN0"]] }
  ],

  experience: [
    { role: "Design and Operations Intern", org: "CKA Design Pte Ltd", when: "Sep 2026", points: ["Contributed ideas and design concepts for live client projects, including Fortune Centre, 30 Cotswold Close and a new play area for Serangoon Garden Country Club.", "Organised digital project files to simplify team access and handover."] },
    { role: "Web and Design Intern", org: "CKA Design Pte Ltd", when: "Apr 2026", points: ["Drafted and pitched a refreshed company website concept.", "Built NFC contact websites and prepared staff name card materials.", "Refined visuals for the Kong Meng San Phor Kark See Monastery columbarium project."] },
    { role: "Web and Design Intern", org: "CKA Design Pte Ltd", when: "Sep to Oct 2025", points: ["Rebuilt the company website in WordPress.", "Produced SketchUp models from floor plans and wallpaper concepts for the Singapore Recreation Club."] },
    { role: "Multimedia and Admin Intern", org: "CKA Design Pte Ltd", when: "Mar to Apr 2025", points: ["Filmed and edited a project video for One Shenton.", "Supported photo editing, data entry and document filing."] }
  ],

  education: [
    { title: "Singapore Polytechnic", when: "Apr 2025 to Apr 2028", text: "Diploma in Applied AI & Analytics with a Minor in Business. GPA 3.71 / 4.0." },
    { title: "Project INC Pathway", when: "Years 2 and 3", text: "An industry capstone track building client facing software projects with partner companies." },
    { title: "Hangzhou Overseas Learning Trip", when: "2026", img: "hangzhou", text: "Studied how AI is used across industries." }
  ],
  skills: [
    ["Languages and frameworks", "Python, JavaScript, HTML, CSS, MySQL, React, Node.js, Express, scikit-learn, Keras"],
    ["Tools and cloud", "AWS, OneMap API, GitHub, Orange, WordPress, SketchUp, Photoshop, Filmora"],
    ["Spoken", "English, Chinese, Sign Language (basic)"]
  ],

  achievements: [
    { title: "1st Place, AWS SLA Geospatial Innovation Challenge", when: "2026", text: "Team Leader, Kaki.", img: "kaki", project: "Kaki" },
    { title: "Team Leader, Top 10 Finalist, AI-GNITION AI Hackathon", when: "2026", text: "RippleFix. The only Singapore Polytechnic group to reach the Top 10.", img: "rf", project: "RippleFix" },
    { title: "OCBC Ignite Innovation Challenge", when: "2026", text: "One of the groups selected to represent Singapore Polytechnic. Team Leader, ClaimLock.", img: "claimlock", tall: true, project: "ClaimLock" }
  ],

  /* DataCamp: [course title, statement id from the certificate link]. */
  datacamp: [
    { group: "Python and machine learning", items: [
      ["Introduction to Python for Developers", "d02e44c6dcdedcee12b736942876824d5658a74e"],
      ["Intermediate Python for Developers", "83de1e3deb84a605bebaba6d1617f41fb10f9344"],
      ["Introduction to Data Science in Python", "006c625f0a0a4b8b39e3797c744e1d2b71fbac8b"],
      ["Introduction to Data Visualization with Plotly in Python", "c75f16119f8f4e7f32ae7b284617062118a94de5"],
      ["Supervised Learning with scikit-learn", "96437866f94fa09af5490b901dbd7355040a6bbd"],
      ["Unsupervised Learning in Python", "7bbaa0bcd8f01022619bc13ace0d9f9e057bc86b"],
      ["Introduction to Deep Learning with Keras", "aaf7d113d88e3be383ac1f3480a459351cf6eb70"]
    ] },
    { group: "Power BI", items: [
      ["Introduction to Power BI", "ffab62aee6a8e65d5dccc3d72711f850e741bf78"],
      ["Introduction to DAX in Power BI", "eec8210568767ad3aff886f9d34284214e28ed0a"],
      ["Data Visualization in Power BI", "7c2be55850623d8a2788f9ca2ce8becec13af88e"],
      ["Data Preparation in Power BI", "53da81da82c54e9607dab0ce6d7e9f8badbea5a0"],
      ["Data Modeling in Power BI", "5f76656f72cc7a71bc9e9cdb6bdb90977f223bae"],
      ["Reports in Power BI", "aa154a0f4ba764ec3c665c6e014dd7f99ec4d00c"],
      ["Time Series Analysis in Power BI", "a5108d641efddafeebee6ab8a702e4b01342da34"]
    ] },
    { group: "SQL and AI", items: [
      ["Introduction to SQL", "5c8e4706039cf707acf1bccf8f59851e897b8e8d"],
      ["Intermediate SQL", "85612dfd76d1edadf6a3fd93f426b9c76d22ddee"],
      ["Generative AI Concepts", "e55679f3f751f21222c685d3d4b03d6da5e46ee5"]
    ] },
  ],
  certificates: [{ title: "CPR and AED Certification", img: "cpr", text: "Singapore Polytechnic, 2025" }],

  community: [
    { title: "Operations Exco, SP AI Interest Group", when: "Apr 2026 to Apr 2027", img: "spai", text: "Plan and run AI workshops: slides, hosting, research and interactive quizzes." },
    { title: "Class Leader", when: "Apr 2026 to Aug 2027", text: "Coordinate class matters and organised a class bonding activity." },
    { title: "Group Leader, Swift UI Nano Boot Camp", when: "Sep 2025", img: "swift", text: "Led the design of an inclusive diet and exercise app and presented it at Apple." },
    { title: "LEAP Experiential Learning Programme", when: "2025", img: "leap", text: "Leadership development camp for school leaders, held in Batam." },
    { title: "Workshops with the Deaf community", when: "2025", img: "plush", text: "Ran hands on sock toy sewing, terrarium and painting sessions." },
    { title: "AI for Seniors workshop", when: "SPAI and Youth Corps", img: "seniors", text: "Helped seniors use AI safely and avoid scams." },
    { title: "SP CARES Tree Planting", when: "2025", img: "tree", text: "Joined a community tree planting activity." },
    { title: "Food From the Heart", when: "2025", img: "ffth", fit: "contain", text: "Donated food to support the community." },
    { title: "Basic Peer Support Skills Training", when: "2025", img: "cpr", fit: "contain", text: "Training at Singapore Polytechnic, where I also learnt CPR and AED." }
  ],

  about: [
    "I am a Year 2 student in Applied AI & Analytics at Singapore Polytechnic. I like that AI can be applied across many industries, and I enjoy building tools that solve practical problems.",
    "I am the eldest of three siblings, and growing up with deaf parents taught me patience, empathy and to see things from another person's point of view before judging.",
    "I love travelling and have visited 21 countries. A favourite memory is a pizza and gelato making class in Italy, where I met new friends and earned a certificate."
  ],
  interests: [["Skiing", "skiing"], ["Golf", "golf"], ["Crochet flowers", "flowers"], ["Vlogging", "vlog"]]
};
