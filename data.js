/**
 * ============================================================================
 * TARUN RAGAV R — CENTRALIZED PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * How to update:
 * 1. Edit values directly in this file, OR
 * 2. Open your live site, click "Manage Content" in the footer, enter your new
 *    courses/points, and click "Copy Updated data.js".
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  meta: {
    lastUpdated: "December 2026",
    siteUrl: "https://tarunragav.github.io/PORTFOLIO/",
    favicon: "favicon.png",
    monogramImage: "image_5e54f1.jpg", // Optional RTR emblem
  },

  profile: {
    // Stylized branding: "R" "T"ARUN "R"AGAV
    brandSegments: [
      { text: "R", accent: true },
      { text: " ", accent: false },
      { text: "T", accent: true },
      { text: "ARUN ", accent: false },
      { text: "R", accent: true },
      { text: "AGAV", accent: false },
    ],
    fullName: "Tarun Ragav R",
    designation: "Computer Science Engineering Student | AI/ML Enthusiast | Software Developer | Problem Solver",
    headline: "Building intelligent software systems, computer vision pipelines, and data-driven civic solutions.",
    subheadline:
      "Second-year B.E. Computer Science & Engineering undergraduate at Sri Sairam Engineering College (CGPA: 9.18/10). Focused on turning machine learning research, real-time computer vision, and full-stack engineering into practical tools.",
    location: "Tambaram, Chennai, Tamil Nadu, India",
    email: "tarunragavravindran@gmail.com",
    githubUsername: "TARUNRAGAV",
    githubUrl: "https://github.com/TARUNRAGAV",
    linkedinUrl: "https://www.linkedin.com/in/tarun-ragav/",
    profileImage: "profile.jpg",
    resumeUrl: "", // Add your PDF filename here once uploaded (e.g., "Tarun_Ragav_Resume.pdf")
    availability: "Open to Software Engineering & AI/ML Internships",
    aboutParagraphs: [
      "I am a second-year B.E. Computer Science and Engineering student at Sri Sairam Engineering College, Chennai, maintaining a 9.18/10 CGPA. My work sits at the intersection of artificial intelligence, computer vision, full-stack development, and data-centric public policy.",
      "Rather than stopping at theoretical coursework, I build end-to-end systems—ranging from multi-factor cricket pitch surface analyzers with hardware moisture integration to real-time spatial vision pipelines, conversational database interfaces, and large-scale demographic anomaly models.",
      "Outside core software engineering, I lead technical initiatives in campus developer communities, compete in national hackathons and strategy challenges, and actively participate in government skill-development and digital governance programmes."
    ],
    highlights: [
      { label: "Academic Standing", value: "9.18 / 10 CGPA" },
      { label: "Current Year", value: "2nd Year B.E. CSE" },
      { label: "Core Focus", value: "AI/ML, CV & Full-Stack" },
      { label: "Location", value: "Chennai, India" }
    ]
  },

  // Set formspreeEndpoint to enable instant in-page form delivery (e.g., "https://formspree.io/f/your_id").
  // If left empty, the form validates inputs and opens a pre-filled mailto draft cleanly.
  contactConfig: {
    formspreeEndpoint: "",
  },

  skills: [
    {
      category: "Programming Languages",
      icon: "fa-code",
      items: ["Python", "C", "SQL", "JavaScript", "TypeScript", "Dart"]
    },
    {
      category: "Frontend Development",
      icon: "fa-layer-group",
      items: ["React.js", "Next.js", "HTML5", "Tailwind CSS", "Flutter", "Responsive UI Architecture"]
    },
    {
      category: "Backend Development",
      icon: "fa-server",
      items: ["FastAPI", "REST APIs", "Supabase", "Zoho Catalyst", "Node.js Basics"]
    },
    {
      category: "Artificial Intelligence & Machine Learning",
      icon: "fa-brain",
      items: ["Predictive Modeling", "Anomaly Detection", "LLM Prompt Engineering", "Altair RapidMiner", "Pandas", "NumPy"]
    },
    {
      category: "Computer Vision",
      icon: "fa-eye",
      items: ["OpenCV", "MediaPipe", "Moondream VLM", "Surface & Crack Analysis", "Real-Time Video Processing"]
    },
    {
      category: "Databases",
      icon: "fa-database",
      items: ["PostgreSQL", "MySQL", "NoSQL / Document Stores", "Supabase DB"]
    },
    {
      category: "Developer Tools",
      icon: "fa-terminal",
      items: ["VS Code", "Google Antigravity IDE", "Jupyter Notebook", "Vercel", "Netlify"]
    },
    {
      category: "Version Control",
      icon: "fa-code-branch",
      items: ["Git", "GitHub", "GitHub Pages", "GitHub REST API"]
    },
    {
      category: "Other Technical Skills",
      icon: "fa-compass-drafting",
      items: ["Data Visualization", "Statistical Analysis", "System Architecture", "Technical Documentation"]
    }
  ],

  projects: [
    {
      id: "cricpitch-ai",
      title: "CricPitch AI",
      tagline: "AI/ML & Hardware-Integrated Cricket Pitch Surface Intelligence System",
      category: "AI/ML & Sports Analytics",
      status: "Active Development",
      featured: true,
      overview:
        "An AI-powered cricket pitch evaluation platform designed to analyze playing surfaces across 10 granular agronomic and match factors, paired with physical soil-moisture sensor integration.",
      problem:
        "Traditional pitch assessments rely on subjective visual inspection, leading to misread surface behavior, suboptimal bowling strategies, and inconsistent match-day preparation.",
      solution:
        "Engineered a multi-factor computer vision and analytical evaluation pipeline complemented by a physical soil-testing hardware module to quantify moisture and surface characteristics objectively.",
      technologies: ["Python", "Computer Vision", "Machine Learning", "IoT / Soil Sensor Integration", "Data Analytics"],
      contribution:
        "Architected the 10-factor surface evaluation framework, designed the analytical workflow, and specified the companion software interface for hardware soil-moisture readings.",
      features: [
        "10-Factor Pitch Evaluation: Pitch Type, Crack Detection, Dustiness Level, Grass Coverage, Soil Exposure, Moisture Level, Surface Hardness, Surface Uniformity, Match Day Estimate, and Bowling Strategy.",
        "Companion software application interface for ingesting physical soil moisture sensor data.",
        "Actionable tactical recommendations tailored to pitch degradation across match days."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "disasterlens",
      title: "DisasterLens",
      tagline: "AI-Powered Disaster Monitoring & Situational Awareness System",
      category: "Computer Vision & Civic Tech",
      status: "In Progress",
      featured: true,
      overview:
        "A computer vision and situational-awareness application focused on processing visual feeds to assist in disaster monitoring and rapid field assessment.",
      problem:
        "During emergencies and natural disasters, responders face delays in triaging raw visual feeds and mapping on-ground conditions accurately.",
      solution:
        "Designed an AI-assisted visual analysis workflow leveraging object detection, video frame processing, and location metadata to surface actionable situational insights.",
      technologies: ["Python", "OpenCV", "Computer Vision", "Video Processing", "Geotagging"],
      contribution:
        "Designed the visual processing pipeline and integrated computer vision inference workflows for situational assessment.",
      features: [
        "Automated video frame ingestion and visual scene inspection.",
        "Object and hazard detection pipeline built with computer vision libraries.",
        "Structured situational reporting designed for geotagged field context."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "janseva-connect",
      title: "Jan-Seva Connect (Netritva)",
      tagline: "Smart Political CRM & Hierarchical Governance Super-App",
      category: "Mobile & GovTech",
      status: "Prototype Completed",
      featured: true,
      overview:
        "A role-adaptive Flutter mobile application connecting six organizational tiers—from State Leadership down to Booth Workers—for grievance redressal, task execution, and constituent management.",
      problem:
        "Grassroots civic and organizational workflows often suffer from fragmented communication, unverified field reporting, and lack of transparent accountability.",
      solution:
        "Built a Material 3 Flutter application with 6-level Role-Based Access Control (RBAC), structured grievance escalation, geo-tagged proof-of-work verification, and a 'Seva Points' gamification engine.",
      technologies: ["Flutter", "Dart", "Provider State Management", "Material 3", "RBAC Architecture"],
      contribution:
        "Designed the 6-tier RBAC UI/UX architecture, implemented Provider-based reactive state simulation, and built the Seva Points scoring and grievance lifecycle logic.",
      features: [
        "6-Level Role-Based Access Control dynamically adapting dashboards from High Command to Booth Level.",
        "End-to-end Grievance Lifecycle: Registration -> Auto-Assignment -> Proof Upload -> Verification -> Resolution.",
        "Seva Points Gamification Engine with worker leaderboards and milestone badges.",
        "Constituent 360° profile structure and category-wise grievance analytics."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: [
        { label: "AI Studio Prototype", url: "https://ai.studio/apps/drive/1p4il5O-wmLs4XdD_4u-rt1SwZy44atqO", icon: "fa-code" }
      ]
    },
    {
      id: "uidai-shuddhi",
      title: "UIDAI Strategic Analysis (Project Shuddhi)",
      tagline: "Large-Scale Demographic Anomaly & Biometric Lifecycle Analytics",
      category: "Data Science & Public Policy",
      status: "Completed",
      featured: true,
      overview:
        "Comprehensive statistical audit of Aadhaar enrollment and biometric update datasets (api_enrolment.csv & api_biometric.csv) conducted for the UIDAI Hackathon 2026.",
      problem:
        "Near-universal aggregate enrollment masks localized over-saturation anomalies, neonatal enrollment lags, and Mandatory Biometric Update (MBU) compliance drops.",
      solution:
        "Built a 5-step Python analytical pipeline using Z-score statistical modeling and cohort tracking to pinpoint high-risk districts and propose a 5-year intervention roadmap.",
      technologies: ["Python", "Pandas", "NumPy", "Statistical Modeling", "Z-Score Anomaly Detection"],
      contribution:
        "Executed data cleaning, pincode normalization, Z-score anomaly detection, financial leakage modeling, and authored the 30-page strategic report.",
      features: [
        "Identified 14 'Red List' districts exceeding 105% enrollment-to-population saturation (Z > 3).",
        "Quantified 0–1 age bracket enrollment lags and rural vs. urban MBU compliance gaps at ages 5 and 15.",
        "Modeled estimated subsidy leakage and proposed hospital birth-registry API integration."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: [
        { label: "Read 30-Page Report (PDF)", url: "UIDAI-Hackathon-FinalReport.pdf", icon: "fa-file-pdf" },
        { label: "Watch Walkthrough Video", url: "UIDAI%20REC.mp4", icon: "fa-play-circle" }
      ]
    },
    {
      id: "querypal",
      title: "QueryPal by STRIKERS",
      tagline: "Conversational Natural-Language SQL/NoSQL Query & Visualization Platform",
      category: "AI & Developer Tools",
      status: "Completed",
      featured: false,
      overview:
        "An AI-assisted database exploration tool enabling users to query relational and NoSQL data in plain English and inspect results via automated charts and flow diagrams.",
      problem:
        "Non-technical stakeholders and rapid-prototyping teams face friction writing complex SQL/NoSQL queries and translating tabular outputs into visual insights.",
      solution:
        "Built a conversational query interface backed by LLM prompt orchestration to translate natural language into structured database queries and visual charts.",
      technologies: ["Python", "SQL", "NoSQL", "LLM APIs", "Data Visualization"],
      contribution:
        "Built the natural-language-to-query pipeline, schema context handling, and interactive chart/flowchart rendering.",
      features: [
        "Natural-language query translation for SQL and NoSQL structures.",
        "Automated generation of visual charts and query execution flowcharts.",
        "Published open-source codebase and video walkthrough on GitHub."
      ],
      githubUrl: "https://github.com/TARUNRAGAV/QueryPal",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "vision-mechanics",
      title: "Vision Mechanics (Strikers_WorldModel)",
      tagline: "Real-Time Computer Vision & Spatial World-Modeling Pipeline",
      category: "Computer Vision",
      status: "Completed",
      featured: false,
      overview:
        "A real-time computer vision pipeline combining landmark tracking with vision-language scene understanding.",
      problem:
        "Standard object detectors identify bounding boxes but lack semantic reasoning about spatial relationships in live camera feeds.",
      solution:
        "Integrated OpenCV and MediaPipe for low-latency visual tracking alongside Moondream for lightweight vision-language scene description.",
      technologies: ["Python", "OpenCV", "MediaPipe", "Moondream VLM"],
      contribution:
        "Developed the multi-stage video capture, landmark extraction, and vision-language inference pipeline.",
      features: [
        "Real-time frame processing using OpenCV and MediaPipe.",
        "Semantic scene interpretation powered by Moondream vision-language modeling."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "ksp-intelligence-hub",
      title: "KSP Strategic Intelligence Hub",
      tagline: "Crime Analytics, Hotspot Mapping & Suspect Network Visualization",
      category: "Data Science & Full-Stack",
      status: "Completed",
      featured: false,
      overview:
        "An analytical intelligence dashboard built for Hack2Skill Datathon 2026 to visualize spatial crime patterns and entity relationships.",
      problem:
        "Siloed incident records make it difficult for analysts to spot geographic hotspots and recurring network links quickly.",
      solution:
        "Developed a React.js analytical frontend hosted on Zoho Catalyst featuring interactive hotspot maps and network graphs.",
      technologies: ["React.js", "Zoho Catalyst", "AI/ML", "Graph Visualization"],
      contribution:
        "Built the React.js interface, hotspot visualization components, and Zoho Catalyst deployment.",
      features: [
        "Interactive geographic hotspot mapping.",
        "Entity and suspect relationship network graph visualization."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "sentinel-os",
      title: "SentinelOS",
      tagline: "AI/ML Cybersecurity Alert Correlation & Incident Response Platform",
      category: "Cybersecurity & AI",
      status: "Completed",
      featured: false,
      overview:
        "A security operations prototype designed to correlate raw system alerts and map detected behaviors to the MITRE ATT&CK framework.",
      problem:
        "High volumes of isolated security alerts create alert fatigue and slow down root-cause triage.",
      solution:
        "Implemented alert grouping logic mapped against MITRE ATT&CK tactics to surface prioritized incident timelines.",
      technologies: ["Python", "Machine Learning", "MITRE ATT&CK Framework", "Security Analytics"],
      contribution:
        "Designed the alert correlation workflow, MITRE ATT&CK mapping matrix, and incident response dashboard.",
      features: [
        "Automated alert clustering and severity prioritization.",
        "MITRE ATT&CK tactic and technique mapping for structured triage."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    }
  ],

  coursesAndCertifications: [
    {
      id: "cert-nptel-ds",
      name: "Data Science for Engineers",
      issuer: "NPTEL (IIT Madras / MoE)",
      platform: "NPTEL",
      completionDate: "2026-09",
      displayDate: "2026",
      category: "Data Science & Analytics",
      skills: ["Python", "Linear Algebra", "Statistics", "Predictive Modeling"],
      credentialId: "", // Add your NPTEL Roll/Certificate ID when ready
      verificationUrl: "", // Add NPTEL verification link when ready
      certificateImage: "",
      recent: true
    },
    {
      id: "cert-coursera-cs",
      name: "Computer Science Foundations & Programming Specializations",
      issuer: "Coursera Partner Universities",
      platform: "Coursera",
      completionDate: "2026-09",
      displayDate: "2026",
      category: "Programming & Software Development",
      skills: ["Algorithms", "Software Engineering", "Problem Solving", "Python"],
      credentialId: "",
      verificationUrl: "",
      certificateImage: "",
      recent: true
    }
    // Add newly completed courses below using this exact structure:
    // {
    //   id: "cert-unique-id",
    //   name: "Course Title",
    //   issuer: "Issuing Organization",
    //   platform: "Platform Name",
    //   completionDate: "2026-12",
    //   displayDate: "Dec 2026",
    //   category: "Artificial Intelligence & Machine Learning",
    //   skills: ["Skill 1", "Skill 2"],
    //   credentialId: "ABC-123",
    //   verificationUrl: "https://...",
    //   certificateImage: "",
    //   recent: true
    // }
  ],

  // Platform Progress: Clearly separates Live API data (GitHub) from Manual Verified Entries
  codingPlatforms: {
    github: {
      mode: "LIVE_API",
      username: "TARUNRAGAV",
      profileUrl: "https://github.com/TARUNRAGAV"
    },
    mygov: {
      mode: "MANUAL_VERIFIED",
      profileUrl: "https://www.mygov.in/",
      proofAsset: "Screenshot%202026-02-12%20220255.png",
      lastUpdated: "December 2026",
      totalPoints: null, // Enter your exact MyGov points here (e.g., 1250)
      completedTasks: null,
      participatedQuizzes: null,
      completedChallenges: 5, // Verified submissions (UIDAI, Republic Day Essay, Drop the Oil, ASMITA, Yoga Day)
      campaigns: [
        "MyGov Campus Ambassador — Sri Sairam Engineering College",
        "Republic Day 2027 Essay Writing Competition (Ministry of Defence)",
        "FSSAI Drop the Oil & Eat Right India Challenges",
        "FIT India Movement — Your Voice for a Fitter India"
      ],
      latestAchievement: "Selected MyGov Campus Ambassador & National Essay/Design Contributor"
    },
    skillrack: {
      mode: "MANUAL_VERIFIED",
      profileUrl: "https://www.skillrack.com/",
      lastUpdated: "Update in data.js",
      totalPoints: null, // Enter exact SkillRack points
      problemsSolved: null, // Enter exact solved count
      dailyStreak: null,
      medalsOrBadges: "Active Competitive Programmer (C, Python, Data Structures)",
      notes: "Regularly practicing algorithmic problem solving and campus coding tracks."
    },
    leetcode: {
      mode: "MANUAL_VERIFIED",
      username: "", // Add LeetCode username
      profileUrl: "https://leetcode.com/",
      lastUpdated: "Update in data.js",
      totalSolved: null,
      easySolved: null,
      mediumSolved: null,
      hardSolved: null,
      contestRating: null,
      globalRanking: null,
      streak: null,
      totalSubmissions: null,
      badges: []
    },
    // Easily add HackerRank, GeeksforGeeks, Kaggle, CodeChef, Unstop, etc. here:
    additionalPlatforms: [
      {
        name: "Unstop",
        icon: "fa-trophy",
        profileUrl: "https://unstop.com/",
        status: "Active Competitor",
        highlight: "Participated in national strategy & innovation challenges (STRAT-X, Powerplay, Hack2Skill)."
      }
    ]
  },

  // Status labels allowed: "Applied" | "Registered" | "In Progress" | "Completed" | "Certificate Received"
  governmentProgrammes: [
    {
      name: "MyGov Campus Ambassador Programme",
      authority: "MyGov India (Ministry of Electronics & IT)",
      category: "Digital Governance & Student Leadership",
      status: "In Progress",
      registrationDate: "2026",
      skillsGained: ["Civic Tech Mobilization", "Digital Governance Campaigns", "Student Outreach"],
      proofLabel: "Official Selection Verification",
      proofUrl: "Screenshot%202026-02-12%20220255.png",
      officialUrl: "https://www.mygov.in/"
    },
    {
      name: "UIDAI Data Innovation & Hackathon 2026",
      authority: "Unique Identification Authority of India (UIDAI)",
      category: "National Data Analytics Challenge",
      status: "Completed",
      registrationDate: "Jan 2026",
      skillsGained: ["Large-Scale Demographic Analytics", "Anomaly Detection", "Policy Roadmapping"],
      proofLabel: "Strategic Analysis Report (PDF)",
      proofUrl: "UIDAI-Hackathon-FinalReport.pdf",
      officialUrl: "https://uidai.gov.in/"
    },
    {
      name: "SIRD Rural Immersion & LSDG Field Programme",
      authority: "State Institute of Rural Development (SIRD), Tamil Nadu",
      category: "Rural Governance & Sustainable Development",
      status: "Completed",
      registrationDate: "2025–2026",
      skillsGained: ["Grassroots Needs Assessment", "Local Sustainable Development Goals (LSDGs)", "Field Research"],
      proofLabel: "",
      proofUrl: "",
      officialUrl: "https://sirdtn.tn.gov.in/"
    },
    {
      name: "Ministry of Defence × MYBharat Republic Day 2027 Essay Initiative",
      authority: "Ministry of Defence & MYBharat / MyGov",
      category: "National Policy & Civic Writing",
      status: "Applied",
      registrationDate: "Dec 2026",
      skillsGained: ["Policy Articulation", "Research Writing (Viksit Bharat – Samarthya aur Sankalp)"],
      proofLabel: "",
      proofUrl: "",
      officialUrl: "https://mybharat.gov.in/"
    }
  ],

  experienceAndActivities: [
    {
      role: "AI/ML Club Lead & Technical Event Organizer",
      organization: "Sri Sairam Engineering College",
      duration: "2026 – Present",
      type: "Technical Leadership",
      description:
        "Led campus AI/ML community initiatives, organized a student technical hackathon, and coordinated hands-on workshops on machine learning and developer tooling.",
      highlights: ["Hosted Campus Technical Hackathon", "Active member of NDLI (National Digital Library of India) Club"]
    },
    {
      role: "MyGov Campus Ambassador",
      organization: "MyGov India — Sri Sairam Engineering College",
      duration: "2026 – Present",
      type: "Civic & Governance Initiative",
      description:
        "Represented national digital governance initiatives on campus, driving student participation in policy challenges, innovation contests, and awareness drives.",
      highlights: ["Verified MyGov Campus Representative"]
    },
    {
      role: "National Strategy & Hackathon Competitor",
      organization: "IIT Madras, NITK Surathkal, IIM Lucknow & InteractUp",
      duration: "2026",
      type: "Competitions & Hackathons",
      description:
        "Competed across national software, cybersecurity, and business strategy arenas—building functional prototypes and research-backed strategy decks under tight deadlines.",
      highlights: [
        "CodeRed 2026 CTF (NITK Surathkal)",
        "National Road Safety Hackathon 2026 Stage 1 (CoERS, IIT Madras)",
        "The Powerplay Business Strategy Case (LSG × IIM Lucknow Manfest-Varchasva)",
        "InteractUp STRAT-X Stage 1 & Round 2"
      ]
    },
    {
      role: "Field Research Participant — SIRD Immersion",
      organization: "State Institute of Rural Development, Maraimalai Nagar",
      duration: "2025 – 2026",
      type: "Field Immersion",
      description:
        "Conducted structured village-level immersion studies aligned with Idea Engineering Lab coursework to identify practical infrastructure and civic improvement opportunities.",
      highlights: ["Local Sustainable Development Goals (LSDGs) Field Study"]
    }
  ],

  achievements: [
  
    {
      title: "UIDAI Strategic Data Analysis Submission",
      category: "Data Science",
      year: "2026",
      description: "Authored a 30-page analytical roadmap identifying 14 high-saturation anomaly districts and proposing hospital birth-registry integration."
    },
    {
      title: "CodeRed 2026 Capture The Flag (CTF) Solver",
      category: "Cybersecurity",
      year: "2026",
      description: "Successfully solved security challenges in CodeRed 2026 hosted by NITK Surathkal."
    },
    {
      title: "National Road Safety Hackathon 2026 — Stage 1",
      category: "AI & Civic Tech",
      year: "2026",
      description: "Developed RoadWatch AI road-quality monitoring concept for CoERS, IIT Madras."
    },
    {
      title: "InteractUp STRAT-X — Round 2 Qualifier",
      category: "Strategy",
      year: "2026",
      description: "Advanced through Stage 1 into Round 2 of the national business strategy competition."
    },
    {
      title: "NPTEL Data Science Certification",
      category: "Certification",
      year: "2026",
      description: "Completed rigorous proctored coursework in Data Science fundamentals and statistical modeling."
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) — Computer Science and Engineering",
      institution: "Sri Sairam Engineering College",
      location: "Tambaram, Chennai, Tamil Nadu",
      duration: "2025 – 2029",
      currentYear: "Second Year (2nd Year Undergraduate)",
      cgpa: "9.05 / 10",
      highlights: [
        
        "Relevant Coursework: Data Structures, C Programming, Database Management Systems (DBMS), Software Engineering, Digital Logic, Idea Engineering Lab"
      ]
    }
  ]
};
