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
      name: "RippleFix", tag: "Team Leader, Top 10 Finalist, AI-GNITION 2026 (SIM)", role: "Team Leader", img: "ripplefix-sim",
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
    { name: "CompanionCall", type: "Personal", img: "companioncall", wide: true, fill: true, tag: "Personal project, built for my grandfather",
      summary: "A dementia friendly Android app with simple messaging and real time AI voice calls. Each AI companion is set up as a familiar contact, to comfort my grandfather when he wanted to call friends and family.", stack: ["Kotlin", "Jetpack Compose", "Firebase AI Logic", "Gemini Live"], links: [] },
    { name: "Mandarin Meadow", type: "Personal", img: "meadow", tag: "Personal project",
      summary: "A browser based 3D game that teaches children Mandarin through exploring, writing and pronunciation.", stack: ["React Three Fiber", "Vite"], links: [["GitHub", GH + "/mandarin-meadow"]] },
    { name: "Crane Leasing Platform", type: "Industry", img: "crane", wide: true, fill: true, inc: true, tag: "School industry project (Project INC), client: Hiap Heng",
      summary: "A web platform that matches clients to real crane inventory with live availability and pricing.", stack: ["Python", "Flask", "REST API", "SQLite", "HTML", "JavaScript"], slides: [["Demo slides", "crane", 22, "assets/work/crane-slides.pdf"]], links: [] },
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
      summary: "A small Transformer language model written in PyTorch.", stack: ["Python", "PyTorch"], notebooks: [["Notebook", "assets/work/tiny-transformer.html"]], links: [] },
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
    { title: "Team Leader, Top 10 Finalist, AI-GNITION AI Hackathon", when: "2026", text: "RippleFix. The only Singapore Polytechnic group to reach the Top 10.", img: "ripplefix-sim", project: "RippleFix" },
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
    { title: "Class Leader", img: "classleader", when: "Apr 2026 to Aug 2027", text: "Coordinate class matters and organised a class bonding activity." },
    { title: "Group Leader, Swift UI Nano Boot Camp", when: "Sep 2025", img: "swift", text: "Led the design of an inclusive diet and exercise app and presented it at Apple." },
    { title: "LEAP Experiential Learning Programme", when: "2025", img: "leap", text: "Leadership development camp for school leaders, held in Batam." },
    { title: "Workshops with the Deaf community", when: "2025", img: "plush", text: "Ran hands on sock toy sewing, terrarium and painting sessions." },
    { title: "AI for Seniors workshop", when: "SPAI and Youth Corps", img: "seniors", text: "Helped seniors use AI safely and avoid scams." },
    { title: "SP CARES Tree Planting", when: "2025", img: "tree", text: "Joined a community tree planting activity." },
    { title: "Food From the Heart", when: "2025", img: "ffth", fit: "contain", text: "Donated food to support the community." },
    { title: "Basic Peer Support Skills Training", when: "2025", img: "cpr", fit: "contain", text: "Training at Singapore Polytechnic, where I also learnt CPR and AED." }
  ],

  about: [
    "I am a Year 2 student in Applied AI & Analytics at Singapore Polytechnic, with a minor in Business. I like that AI can be applied across many industries, and the business side helps me think about who a tool is for and whether it is worth building.",
    "What I enjoy most is making things. I like starting from a real problem, often a personal one, and building something that helps. CompanionCall began that way. My grandfather had dementia and kept wanting to call his friends and family for comfort, so I built an app where he could chat with AI companions set up as familiar contacts.",
    "I also love expanding my knowledge. I enjoy learning new tools and ideas, and I learn best by using them to build something real.",
    "I am the eldest of three siblings, and growing up with deaf parents taught me patience, empathy and to see things from another person's point of view before judging.",
    "I love travelling and have visited 21 countries. A favourite memory is a pizza and gelato making class in Italy, where I met new friends and earned a certificate."
  ],
  interests: [["Skiing", "skiing"], ["Crochet flowers", "flowers"], ["Vlogging", "vlog"]]
};

/* Longer notes shown inside each pop up, matched by project name or entry title. */
SITE.details = {
  "Kaki": [
    "Kaki is built around the social last mile, which is the gap between knowing there is an activity nearby and actually turning up to it.",
    "Seniors check in, see suitable activities near them and can ask someone to go along, with the other person always free to accept or decline.",
    "The senior screens offer four languages, a read aloud option and large buttons.",
    "Community teams get a connection gap view built from OneMap population data, so outreach can go where it is needed most.",
    "AI only ranks activities that have already passed accessibility checks, and the app falls back to fixed rules if it is unavailable.",
    "When live route requests overloaded the server, we changed the app to fetch routes only for the card in focus and cache the results."
  ],
  "RippleFix": [
    "One room failure can affect bookings, attendees, calendars, emails and maintenance, so RippleFix handles the whole chain in one place.",
    "Gemini reads the reports and gathers the facts, while a rule based engine checks room capacity, equipment and clashes before anything is proposed.",
    "A person reviews and approves the plan before calendars are updated, emails are sent and maintenance is told.",
    "Every decision and change is kept in an audit trail.",
    "In a pilot with five participants, the median recovery time fell from 2 minutes 56 seconds to 36 seconds.",
    "The project has 851 automated tests across the back end and front end."
  ],
  "Thryve": [
    "Users take or upload a photo of a meal and get a breakdown of each ingredient through the Gemini API.",
    "The estimate can be corrected by hand, and the calories update straight away so the log reflects what was really eaten.",
    "Accounts are protected with hashed passwords and sessions that expire, and users give consent before their data is used.",
    "It is designed for phones first, since meals are usually logged on the go."
  ],
  "ClaimLock": [
    "Voice cloning means a familiar voice on the phone is no longer proof of who is asking for money.",
    "ClaimLock looks at the reason given for a payment and asks whether the evidence supports it before the money leaves.",
    "It sits inside OCBC Buddy, our concept for giving customers a second opinion during a suspicious call, with a clear prompt to stop the transfer.",
    "We built a working prototype with React and FastAPI, tried our own lightweight CNN and integrated a pretrained voice detector that we did not train ourselves.",
    "Tests showed that recorded digital voices were easier to spot than audio picked up through a phone microphone, which is the next problem to solve."
  ],
  "CompanionCall": [
    "I made this for my grandfather before he passed away. He had dementia and kept wanting to call his friends and family for comfort, so I built an app to help him.",
    "The interface is simple: large buttons, contact photos, a familiar messaging layout and easy to reach calling.",
    "Real time voice calls with an AI companion give natural two way conversations with loud audio and automatic microphone management, powered by Gemini Live.",
    "It works in English, Mandarin and Hokkien.",
    "Each contact can have its own background context, speaking style, nickname, voice and opening greeting, so the conversation feels familiar.",
    "Caregivers can manage contacts, customise conversations, record greetings and adjust how long replies are.",
    "Contact profiles, settings and conversation history are stored on the device.",
    "Built with Kotlin, Jetpack Compose and Android Studio, using Firebase AI Logic for Gemini."
  ],
  "Mandarin Meadow": [
    "A free browser game that helps primary school children in Singapore, around 6 to 12 years old, learn Mandarin by exploring a farm.",
    "Players write Chinese characters, hear how words are pronounced and use them to craft and unlock new things.",
    "The world is built in 3D with React Three Fiber, with a customisable avatar and a hamster companion that follows the player.",
    "Objects carry labels in both English and Chinese, and a short tutorial teaches first time players how to move around."
  ],
  "Crane Leasing Platform": [
    "A school industry project for Hiap Heng. Each team built one role on the platform, and ours was the crane provider.",
    "I built both the backend and the frontend for our group's part.",
    "Providers can register, log in, add cranes, view and update their details and upload certificate documents.",
    "The system flags certificates that have expired or are due within 30, 60 or 90 days.",
    "A schedule view combines availability, bookings and maintenance, and rejects dates that clash.",
    "Every protected route checks the user's login token, role and ownership of the crane."
  ],
  "Image Generation and Control": [
    "For image generation, we compared a VAE, a DCGAN and a conditional GAN, where only the conditional model lets us choose which class to create.",
    "The final set has 1,000 images, 100 for each CIFAR-10 class, and a separate classifier recognised 90.8% of them as the requested class.",
    "Reviewing the images ourselves showed that the classifier accepted some pictures a person would not, so we report both views.",
    "For control, a Deep Q Network learned to swing up and balance a pendulum under four different gravity settings.",
    "The agent was compared against random and do nothing policies over three random seeds, and beat both."
  ],
  "Segmentation and Energy Forecasting": [
    "Grouped 200 mall customers by age, income and spending so that each group can be approached differently.",
    "Compared K-Means with other clustering methods and chose four groups as the best balance between separation and being easy to explain.",
    "Forecast monthly gas, electricity and water use from data running from 1990 to 2023.",
    "Compared ARIMA, SARIMA and Holt-Winters models using error measures such as RMSE and MAPE."
  ],
  "Operation Management Dashboard": [
    "A group Power BI dashboard using the Project INC client's own operations data.",
    "It brings the crane fleet and daily tasks into one view, so staff can check status without going through spreadsheets.",
    "Tables use highlighting to draw attention to the rows that matter.",
    "Screens and figures are left out here because the data belongs to the client."
  ],
  "Pawfect Wellness": [
    "Users complete wellness challenges to earn points, which they spend on blind boxes to unlock and name virtual dogs.",
    "Dogs can be fed with items from the shop to gain experience, and a leaderboard ranks users by lifetime points.",
    "The back end uses Express and MySQL, with hashed passwords and token based login.",
    "Administrators can create, edit and remove challenges."
  ],
  "Job Views Factor Analysis": [
    "Cleaned job posting data into 122,160 complete records with consistent salary scales.",
    "Views were heavily skewed, with a median of 4 and a few postings reaching thousands, so a log scale was used.",
    "Contract roles drew the most views on average, ahead of internships and full time roles.",
    "Salary on its own had almost no straight line relationship with views, so job type and experience level matter more than pay alone."
  ],
  "Character and Sentiment Models": [
    "Built a CNN that reads handwritten letters from the EMNIST dataset, starting from a simple baseline and improving it step by step.",
    "The final version with light data augmentation reached 94.88% accuracy on unseen test images.",
    "Built a model that sorts food reviews into negative, neutral and positive, after removing duplicates and invalid scores.",
    "Compared simple, LSTM and GRU networks, with the bidirectional LSTM chosen at 86.44% test accuracy."
  ],
  "Transformer from Scratch": [
    "Built a small character level Transformer in PyTorch that learns to predict the next character of short lab notices.",
    "Wrote the attention layers myself and tested that the model cannot look ahead at future characters.",
    "Compared two sizes of the feed forward layer and repeated the runs with more random seeds before drawing a conclusion.",
    "Found that the difference between the two sizes was too inconsistent to say one is better, and that both models overfit the training wording.",
    "The full notebook is below and can be scrolled through."
  ],
  "DNA Mutation Simulator": [
    "Stores a DNA sequence as a linked list of codons, so parts can be inserted, deleted, changed or swapped by moving pointers.",
    "A stack keeps earlier versions of the sequence, which allows several undo steps in a row.",
    "Swapping a block of codons was the hardest part because four positions had to be tracked at once.",
    "A separate test file checks normal and edge cases."
  ],
  "Sorting Algorithms Study": [
    "Counted comparisons for bubble, merge, insertion and heap sort on lists of up to 125,000 items.",
    "At 100,000 items, bubble sort made about 6,469 times more comparisons than merge sort.",
    "My own case study looked at adaptiveness, meaning whether an algorithm does less work when the list is already partly in order.",
    "Insertion sort and bubble sort benefit from ordered input, while the choice of best algorithm still depends on space and stability."
  ],
  "Library Data Warehouse": [
    "Took a library's records from Excel, CSV and Word files and cleaned them into six database tables, noting 18 data quality issues.",
    "Designed a star schema around completed loans, linked to members, staff, book copies and dates.",
    "Loaded 12,343 completed loans and checked the row counts and keys after loading.",
    "Ran eight analyses, for example finding that weekends account for 69.49% of completed loans."
  ],
  "Catch and Go Pilot Study": [
    "The task was to recommend where a location based game should first release its new creatures.",
    "Compared six MRT areas on resident numbers, interest in gaming, active players, access, income and age.",
    "Recommended Lakeside, which had the highest gaming interest score at 4.11 against an average of 3.60.",
    "Proposed a small controlled pilot first, then measuring the results before expanding, as the survey sample was limited."
  ],
  "CKA Website Concept": [
    "Drafted a refreshed look for the company website and presented it to management.",
    "The draft is online so the team can click through it before deciding on changes."
  ],
  "Company Website Rebuild": [
    "Rebuilt the company website in WordPress.",
    "The aim was for staff to update and manage pages themselves without needing a developer."
  ],
  "NFC Contact Websites": [
    "Built personal contact pages that open when a staff name card is tapped on a phone.",
    "Prepared the matching card materials so the printed card and the page look consistent."
  ],
  "3D Architectural Models": [
    "Turned floor plans into SketchUp models so spaces can be seen before work begins.",
    "Designed wallpaper concepts in Photoshop for the Singapore Recreation Club."
  ],
  "Project Video for One Shenton": [
    "Filmed and edited a video of the One Shenton project.",
    "The video was prepared for presenting the work to clients."
  ],
  "Operations Exco, SP AI Interest Group": [
    "Help plan and run AI workshops for students.",
    "Prepare the slides, research the topic and host the sessions.",
    "Make interactive quizzes so that people take part instead of only listening."
  ],
  "Class Leader": [
    "Act as the point of contact for class matters.",
    "Organised a class bonding activity to help classmates get to know one another."
  ],
  "Group Leader, Swift UI Nano Boot Camp": [
    "Led my group in designing a diet and exercise app with inclusion in mind.",
    "Presented the finished design at Apple."
  ],
  "LEAP Experiential Learning Programme": [
    "A leadership development camp for school leaders, held in Batam.",
    "Took part alongside other student leaders from the school."
  ],
  "Workshops with the Deaf community": [
    "Ran hands on sessions in sock toy sewing, terrarium making and painting.",
    "Growing up with deaf parents makes this community close to my heart."
  ],
  "AI for Seniors workshop": [
    "A workshop run with SPAI and Youth Corps.",
    "Showed seniors how to use AI tools safely.",
    "Went through how to spot and avoid scams."
  ],
  "SP CARES Tree Planting": [
    "Joined a community tree planting activity organised under SP CARES."
  ],
  "Food From the Heart": [
    "Donated food through Food From the Heart to support people in the community."
  ],
  "Basic Peer Support Skills Training": [
    "Training at Singapore Polytechnic on supporting fellow students.",
    "I also learnt CPR and how to use an AED, and hold the certificate shown here."
  ],
  "CPR and AED Certification": [
    "Completed a course in CPR and the use of an automated external defibrillator with Agape First Aid.",
    "Course taken in June 2025, with the certificate valid until 10 June 2027."
  ]
};
