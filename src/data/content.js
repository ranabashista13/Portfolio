// All page copy lives here so it is easy to edit without touching layout code.
// Bashista Rana is a Bachelor of Information Technology student at Texas College
// of Management & IT. The projects, quotes, metrics and experience details below
// are sample content for this portfolio demo; replace them with verified facts.

export const navLinks = [
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "faq", label: "FAQ" },
];

// Social profiles shown in the footer brand block. Replace the URLs with your
// own profile links before publishing.
export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ranabashista13", icon: "linkedin" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@ranabashista13", icon: "tiktok" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/ranabashista13", icon: "instagram" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/ranabashista13", icon: "facebook" },
  { id: "gmail", label: "Gmail", href: "mailto:bashistarana2013@gmail.com", icon: "email" },
];

export const foundations = [
  { name: "Programming", icon: "code" },
  { name: "Web systems", icon: "browser" },
  { name: "Databases", icon: "database" },
  { name: "Networking", icon: "globe" },
  { name: "Security basics", icon: "shield" },
  { name: "Team workflows", icon: "branch" },
];

export const problems = [
  "Tutorial clones with no real user and no note on who they help.",
  "Screenshots with no working demo and no repository to inspect.",
  "Group projects where nobody can tell which parts one person built.",
];

export const solutions = [
  "Projects built for real people: a student club, a campus lab and student testers.",
  "Working demos, clean commits and a short write up of every tradeoff.",
  "A clear record of what I built, what I learned and what I would change.",
];

export const steps = [
  {
    number: "01",
    title: "Understand the brief and the constraints.",
    body: "I map the users, requirements and data before I write code. We agree on what done looks like, what is out of scope and which slice delivers value first.",
    meta: "Before a line of code",
  },
  {
    number: "02",
    title: "Build in small slices, tested as I go.",
    body: "I work on branches, share progress at least weekly and test core paths as I build. If scope shifts, you see the tradeoff before it turns into a surprise.",
    meta: "Weekly demos and commits",
  },
  {
    number: "03",
    title: "Document, demo and hand over.",
    body: "You get the repository, a README with setup steps, test notes and a short walkthrough. I stay available for questions while your team gets comfortable with the code.",
    meta: "Handover pack included",
  },
];

export const experience = [
  {
    id: "robotics",
    number: "01",
    icon: "robot",
    title: "Robotics",
    place: "Course builds, workshops and team projects",
    summary:
      "I assemble small robots, wire sensors and motors, and write the control code that helps them move reliably.",
    highlights: [
      "Built and wired mobile robots with motor drivers, sensors and microcontrollers.",
      "Wrote and tuned control code for line following and obstacle detection.",
      "Tracked wiring, test runs and fixes in shared notes so teammates could rebuild each step.",
    ],
    tools: ["Arduino", "Sensors", "Motor control"],
  },
  {
    id: "video",
    number: "02",
    icon: "video",
    title: "Video editing",
    place: "Campus events and creative projects",
    summary:
      "I cut raw footage into short videos that hold attention on a phone, from the first frame to the final export.",
    highlights: [
      "Edited event recaps, promos and interviews with clean pacing and clear titles.",
      "Balanced audio, added captions and exported versions sized for each platform.",
      "Kept footage, project files and revisions organised so edits stayed easy to trace.",
    ],
    tools: ["Premiere Pro", "After Effects", "CapCut"],
  },
  {
    id: "design",
    number: "03",
    icon: "design",
    title: "Graphic design",
    place: "Student clubs and campus events",
    summary:
      "I design posters, social posts and event branding that stay readable from across a corridor and from a phone screen.",
    highlights: [
      "Designed posters, certificates and social posts for student events and clubs.",
      "Built reusable templates so teams could update details without losing consistency.",
      "Prepared print and web files after checking sizes, colours and spelling.",
    ],
    tools: ["Illustrator", "Photoshop", "Figma", "Canva"],
  },
];

export const caseStudies = [
  {
    id: "campusloop",
    name: "CampusLoop",
    kind: "Club events platform",
    year: "2026",
    context: "Texas College Tech Club",
    metric: "Event check in dropped from 6 minutes to 40 seconds.",
    summary:
      "A booking and attendee check in app for a student club of 240 members, built with React and Express in 8 weeks.",
    tags: ["Full stack", "React", "Express"],
    role: "Full stack developer and designer",
    timeline: "8 weeks, Semester 1",
    stack: "React, Express, SQLite",
    overview:
      "CampusLoop is the event and attendance tool I built for the Texas College Tech Club, a student club of 240 members at Texas College of Management & IT. The committee ran every workshop and social night on paper sign in sheets, then spent the next day typing names into a spreadsheet.",
    challenge:
      "Three events each semester meant long queues at the door, lost payment records and no reliable count of who attended. The committee also had members without laptops, so check in had to work on a phone.",
    actions: [
      "Interviewed the president and 6 event volunteers, then mapped the signup and door flow.",
      "Designed a booking page that works on a phone and a check in screen that needs one tap per guest.",
      "Built a React front end and an Express API backed by SQLite, with roles for committee members and door staff.",
      "Added a searchable attendee list, local draft check in state and a CSV export for the treasurer.",
      "Tested the door flow with 11 committee members across two live events.",
    ],
    result:
      "Check in for a 90 person event now takes one volunteer under a minute, down from about 6 minutes with paper sheets. The club used CampusLoop for 312 registrations in its first semester, with 86% attendance recorded and no lost payment notes.",
    quote: {
      text: "Bashista replaced our sign in sheets with a tool our exec team can run from a phone at the door. A 90 person event now checks in under a minute.",
      name: "Priya Nair",
      role: "President, Texas College Tech Club",
      initials: "PN",
    },
  },
  {
    id: "studygrid",
    name: "StudyGrid",
    kind: "Study planner",
    year: "2026",
    context: "Personal project",
    metric: "82% of testers planned their week in under 3 minutes.",
    summary:
      "A timetable and assignment planner that turns due dates into realistic study blocks around classes and part time work.",
    tags: ["Front end", "UX research", "React"],
    role: "Solo developer and designer",
    timeline: "5 weeks, Semester 1",
    stack: "React, Vite, IndexedDB",
    overview:
      "StudyGrid started because my paper weekly plan kept falling apart by Wednesday. Most to do apps assume a free calendar, but students juggle fixed classes, shifts at work and deadlines that all land in the same week.",
    challenge:
      "Generic task lists do not show how long a task will really take, so students plan more than they can finish. I wanted a planner that starts from the actual class timetable and makes overload visible before the week begins.",
    actions: [
      "Interviewed 8 students from three degrees and tracked how they planned a typical week.",
      "Designed a week view that places study blocks around fixed classes and limits each day to a realistic load.",
      "Built the planner in React with local storage and IndexedDB, so it works without an account and keeps data on the device.",
      "Asked testers to estimate task length, then compared the estimate with the block they scheduled.",
      "Tested with 46 students and shipped 19 fixes from their feedback before release.",
    ],
    result:
      "In testing, 82% of participants built a full week plan in under 3 minutes, down from 9 minutes with paper or spreadsheets. 71% said the overload warning made them move or drop a task before the deadline week.",
    quote: {
      text: "I used to plan my week on paper every Sunday. StudyGrid takes a couple of minutes and shows me straight away when I have said yes to too much.",
      name: "Liam Brennan",
      role: "Student tester, Bachelor of IT",
      initials: "LB",
    },
  },
  {
    id: "labtrack",
    name: "LabTrack",
    kind: "Equipment loan tracker",
    year: "2025",
    context: "Texas College IT Labs",
    metric: "Equipment checkout admin cut from 12 minutes to 2.",
    summary:
      "An inventory and loan tracker for a shared hardware lab, with overdue alerts and a searchable record for every item.",
    tags: ["Databases", "Python", "SQL"],
    role: "Backend developer and database designer",
    timeline: "6 weeks, Semester 2",
    stack: "Python, Flask, PostgreSQL",
    overview:
      "The IT labs at Texas College of Management & IT lend routers, sensor kits and small computers to students for short projects. When I joined as a lab assistant, every loan lived on a paper form clipped to a cabinet door.",
    challenge:
      "Technicians spent about two hours a day matching forms to returns and chasing overdue items. Nobody could tell which kit was free without walking to the cabinet, and lost items were only noticed at the end of semester.",
    actions: [
      "Documented the real loan process with 2 lab technicians and modelled students, items, loans and condition checks in an entity relationship diagram.",
      "Built a PostgreSQL schema with constraints and a Flask app for checkout, returns and overdue alerts.",
      "Added a searchable item list, due date reminders by email and a condition note with each check in.",
      "Migrated 19 loanable items and tested a full checkout cycle with 7 lab assistants.",
      "Wrote a setup and backup guide so the lab could run the app without me.",
    ],
    result:
      "Admin time per checkout fell from about 12 minutes to 2. Overdue returns dropped from 14 in the previous semester to 3 in the first term of use, with 48 loans tracked in the first month. The lab still uses LabTrack for every hardware loan.",
    quote: {
      text: "The overdue list alone saves my technicians a few hours each week. Bashista asked better questions about edge cases than most vendors I have worked with.",
      name: "Dr Helen Osei",
      role: "Lab Coordinator, Texas College IT Labs",
      initials: "HO",
    },
  },
  {
    id: "netwatch",
    name: "NetWatch",
    kind: "Network monitor",
    year: "2025",
    context: "Home lab project",
    metric: "Outages reported in 11 minutes instead of 2 days.",
    summary:
      "A Raspberry Pi monitor that logs broadband drops and latency for a shared house of five, then turns the log into evidence for the provider.",
    tags: ["Networking", "Python", "Linux"],
    role: "Hardware and software builder",
    timeline: "4 weeks, Semester 2",
    stack: "Raspberry Pi 4, Python, SQLite",
    overview:
      "Five of us shared a house with a broadband line that dropped most evenings. The router cleared its logs on every reboot, so each call to the provider ended with the same question: when exactly does it fail?",
    challenge:
      "We had no history, no way to tell a line fault from a busy WiFi channel, and no evidence to move a support ticket forward. I wanted a cheap monitor that could run unattended and keep a record.",
    actions: [
      "Built a Python collector on a Raspberry Pi 4 that pings the router and two external hosts every 30 seconds and logs results to SQLite.",
      "Added outage detection that records the start, end and duration of every drop, plus a small Flask dashboard for the last 24 hours.",
      "Configured the collector as a systemd service with log rotation so it starts again after a power cut.",
      "Simulated packet loss and rebooted the router to check recovery before relying on the data.",
      "Turned 6 weeks of logs into a one page summary for the internet provider.",
    ],
    result:
      "NetWatch logged 14 outages in six weeks and cut the time to report a drop from about 2 days to 11 minutes. With dates and latency data in hand, the provider found a fault on the line and fixed it. Uptime since the repair has stayed above 99.7%.",
    quote: {
      text: "We finally had dates and times to show our provider instead of saying it drops sometimes. The report took one evening to put together.",
      name: "Jordan Wu",
      role: "Housemate, NetWatch user",
      initials: "JW",
    },
  },
];

export const faqs = [
  {
    q: "What are you studying right now?",
    a: "I am studying for a Bachelor of Information Technology at Texas College of Management & IT in Kathmandu. Coursework covers web systems, databases, networking and security fundamentals, and I apply it in projects outside class.",
  },
  {
    q: "What kind of role are you looking for?",
    a: "I am looking for an IT internship or junior role in web development, application support, network operations or creative technology. I am based in Kathmandu and open to hybrid or on site work.",
  },
  {
    q: "Can you work during semester?",
    a: "Yes. I can work 2 to 3 days a week during semester and more during breaks. I plan around my class timetable, which I am happy to share before an interview.",
  },
  {
    q: "Which projects were coursework and which were your own?",
    a: "CampusLoop is a project for the Texas College Tech Club, StudyGrid is a personal build, LabTrack was my database unit project with the college IT labs as the client, and NetWatch is a home lab project. Each write up says who it was for and what part I did.",
  },
  {
    q: "Which technologies can you work with?",
    a: "In coursework and projects I use JavaScript, React, Node.js, Python, SQL and Linux. I have used Git for every team project and I am comfortable reading code I did not write. I also build robots with Arduino, edit video in Premiere Pro, and design graphics in Illustrator, Photoshop and Figma.",
  },
  {
    q: "Can you share code and references?",
    a: "Yes. I can share code samples and references from lecturers or teammates on request. Each case study above lists the stack and the part I built.",
  },
  {
    q: "What are you learning next?",
    a: "Right now I am working through Linux networking and cloud deployment so I can host and monitor my own apps. After that I want to add automated tests to every public repository and learn TypeScript properly.",
  },
  {
    q: "How do you handle feedback or mistakes?",
    a: "I ask for specifics, fix the issue and write down what changed so it does not repeat. In team projects I share work early enough that a wrong turn costs hours, not weeks.",
  },
];

export const toolkit = [
  "JavaScript",
  "Python",
  "SQL",
  "React",
  "Node.js",
  "Express",
  "HTML",
  "CSS",
  "Git",
  "Linux",
  "Wireshark",
  "Arduino",
  "Premiere Pro",
  "After Effects",
  "Photoshop",
  "Illustrator",
  "Figma",
  "Canva",
];

export const riskReversal = [
  "Replies within two working days",
  "Available for a 15 minute call",
  "Code samples shared on request",
];
