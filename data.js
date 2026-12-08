/**
 * ============================================================================
 * TARUN RAGAV R — DATA ANALYST PORTFOLIO CONFIGURATION (data.js)
 * ============================================================================

 */

const PORTFOLIO_DATA = {
  personalInfo: {
    brandSegments: [
      { text: "R", accent: true },
      { text: " ", accent: false },
      { text: "T", accent: true },
      { text: "ARUN ", accent: false },
      { text: "R", accent: true },
      { text: "AGAV", accent: false }
    ],
    fullName: "Tarun Ragav R",
    designation: "Data Analyst | Computer Science Engineering Student | Data Visualization | Python | SQL | Data-Driven Problem Solving",
    headline: "Transforming raw datasets into structured insights, visual stories, and measurable decisions.",
    location: "Tambaram, Chennai, Tamil Nadu, India",
    email: "tarunragavravindran@gmail.com",
    profileImage: "profile.jpg",
    favicon: "favicon.png",
    resumeUrl: "", // Add your resume PDF filename when ready (e.g., "Tarun_Ragav_Data_Analyst_Resume.pdf")
    availability: "Open to Data Analyst & Analytics Internships",
    lastUpdated: "December 2026"
  },

  socialLinks: {
    githubUsername: "TARUNRAGAV",
    github: "https://github.com/TARUNRAGAV",
    linkedin: "https://www.linkedin.com/in/tarun-ragav/",
    email: "mailto:tarunragavravindran@gmail.com",
    portfolio: "https://tarunragav.github.io/PORTFOLIO/"
  },

  professionalSummary: {
    paragraphs: [
      "I am a second-year B.E. Computer Science and Engineering undergraduate at Sri Sairam Engineering College, Chennai, maintaining a 9.05/10 CGPA. My analytical work centers on turning complex, messy datasets into clear business intelligence, statistical evidence, and practical decisions.",
      "Having completed the Google Data Analytics Professional Certificate alongside University of Michigan sports analytics coursework and NPTEL Python and data science tracks, I specialize in data cleaning and preparation, SQL querying, Python-based exploratory data analysis, statistical modeling, and visual storytelling.",
      "Across national data challenges and applied software builds—from auditing 1.3 billion demographic enrollment records for UIDAI to multi-factor cricket pitch surface analytics and civic grievance dashboards—I focus on rigorous methodology, reproducible pipelines, and clear communication."
    ],
    coreCompetencies: [
      "Data Analytics",
      "Data Visualization",
      "Python for Data Analysis",
      "SQL & Database Management",
      "Statistical Analysis",
      "Data Cleaning & Preparation",
      "Business Intelligence",
      "Data-Driven Decision Making",
      "Sports Analytics",
      "Problem Solving"
    ],
    highlights: [
      {
        title: "9.05/10 CGPA",
        subtitle: "Academic Excellence",
        icon: "fa-graduation-cap"
      },
      {
        title: "Google Data Analytics",
        subtitle: "Professional Certificate",
        icon: "fa-chart-column"
      },
      {
        title: "NPTEL Elite + Gold",
        subtitle: "90% – UN Sustainable Development Goals",
        icon: "fa-award"
      },
      {
        title: "Data Analytics & Python",
        subtitle: "Data Preparation, Analysis & Visualization",
        icon: "fa-database"
      }
    ]
  },

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) — Computer Science and Engineering",
      institution: "Sri Sairam Engineering College",
      department: "Department of Computer Science and Engineering",
      location: "Tambaram, Chennai, Tamil Nadu",
      duration: "2025 – 2029",
      currentYear: "Second Year",
      cgpa: "9.05/10",
      highlights: [
        "Focused on statistical computing, database systems, Python data workflows, and algorithmic problem solving."
      ]
    }
  ],

  technicalSkills: [
    {
      category: "Data Analysis & Statistics",
      icon: "fa-magnifying-glass-chart",
      items: [
        "Exploratory Data Analysis (EDA)",
        "Data Cleaning & Preparation",
        "Statistical Analysis",
        "Z-Score Anomaly Detection",
        "Hypothesis Testing",
        "Sports Analytics"
      ]
    },
    {
      category: "Programming & Query Languages",
      icon: "fa-code",
      items: [
        "Python",
        "SQL",
        "C",
        "C++",
        "JavaScript",
        "Dart"
      ]
    },
    {
      category: "Python Data Stack & BI Tools",
      icon: "fa-chart-pie",
      items: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Spreadsheets (Excel / Google Sheets)",
        "Data Visualization & Dashboards",
        "Altair RapidMiner"
      ]
    },
    {
      category: "Databases & Data Management",
      icon: "fa-database",
      items: [
        "PostgreSQL",
        "MySQL",
        "Relational Schema Design",
        "Supabase",
        "NoSQL Document Stores"
      ]
    },
    {
      category: "Application & Web Development",
      icon: "fa-layer-group",
      items: [
        "React.js",
        "HTML5 & Tailwind CSS",
        "Flutter",
        "FastAPI",
        "REST APIs"
      ]
    },
    {
      category: "Developer & Analytical Tools",
      icon: "fa-terminal",
      items: [
        "Jupyter Notebook",
        "VS Code",
        "Git & GitHub",
        "GitHub Pages",
        "Zoho Catalyst"
      ]
    }
  ],

  projects: [
    {
      id: "uidai-shuddhi",
      title: "UIDAI Strategic Analysis (Project Shuddhi)",
      tagline: "Large-Scale Demographic Anomaly & Biometric Lifecycle Data Analysis",
      category: "Data Analytics & Public Policy",
      status: "Completed",
      overview:
        "End-to-end statistical investigation of Aadhaar enrollment and biometric update datasets (api_enrolment.csv and api_biometric.csv) conducted for the UIDAI Hackathon 2026.",
      problem:
        "Near-universal aggregate enrollment masks localized over-saturation anomalies, neonatal enrollment gaps, and Mandatory Biometric Update (MBU) compliance drops.",
      solution:
        "Engineered a 5-step Python data cleaning, normalization, and Z-score statistical modeling pipeline to isolate district-level anomalies and quantify subsidy leakage.",
      technologies: ["Python", "Pandas", "NumPy", "Statistical Analysis", "Z-Score Anomaly Detection", "Data Visualization"],
      contribution:
        "Performed data ingestion, pincode validation, statistical outlier modeling, cohort funnel tracking, and authored the 30-page strategic report.",
      features: [
        "Identified 14 'Red List' districts exceeding 105% enrollment-to-population saturation (Z > 3).",
        "Quantified 0–1 age bracket enrollment lags and rural vs. urban MBU compliance disparities at ages 5 and 15.",
        "Built a subsidy diversion estimation model projecting ₹500 Crore annual leakage across high-risk districts."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: [
        { label: "Read 30-Page Report (PDF)", url: "UIDAI-Hackathon-FinalReport.pdf", icon: "fa-file-pdf" },
        { label: "Watch Analysis Walkthrough", url: "UIDAI%20REC.mp4", icon: "fa-play-circle" }
      ]
    },
    {
      id: "cricpitch-ai",
      title: "CricPitch Analytics",
      tagline: "10-Factor Cricket Pitch Surface Evaluation & Soil Moisture Telemetry System",
      category: "Sports Analytics",
      status: "Active Development",
      overview:
        "A structured cricket pitch assessment platform evaluating playing surfaces across 10 quantitative and visual surface factors, integrated with soil moisture sensor readings.",
      problem:
        "Pitch reading in cricket frequently relies on subjective judgment, leading to inconsistent match-day expectations and suboptimal bowling strategy.",
      solution:
        "Designed a 10-factor analytical scoring rubric paired with physical soil-moisture sensor data ingestion to standardize surface evaluation across match days.",
      technologies: ["Python", "OpenCV", "Data Analytics", "Sports Modeling", "Sensor Data Integration"],
      contribution:
        "Defined the 10-factor surface evaluation schema, built the data processing workflow, and designed the companion telemetry software interface.",
      features: [
        "Evaluates Pitch Type, Crack Detection, Dustiness Level, Grass Coverage, Soil Exposure, Moisture Level, Surface Hardness, Surface Uniformity, Match Day Estimate, and Bowling Strategy.",
        "Integrates physical soil-testing moisture measurements into structured match-day reports."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "querypal",
      title: "QueryPal by STRIKERS",
      tagline: "Natural-Language SQL/NoSQL Querying & Automated Data Visualization Tool",
      category: "Data Tools & BI",
      status: "Completed",
      overview:
        "A conversational query and visual reporting interface that converts plain-English analytical questions into structured SQL/NoSQL queries and interactive charts.",
      problem:
        "Rapid data exploration is slowed down when analysts and stakeholders must manually write repetitive queries and build ad-hoc visual summaries.",
      solution:
        "Built a query translation and visualization workflow that outputs structured tabular results alongside automated charts and query execution flowcharts.",
      technologies: ["Python", "SQL", "NoSQL", "Data Visualization", "REST APIs"],
      contribution:
        "Implemented schema-aware query generation, result parsing, and automated chart/flowchart rendering.",
      features: [
        "Translates natural-language questions into SQL and NoSQL queries.",
        "Generates immediate visual charts and query logic flowcharts from result sets."
      ],
      githubUrl: "https://github.com/TARUNRAGAV/QueryPal",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "ksp-intelligence-hub",
      title: "KSP Strategic Intelligence Hub",
      tagline: "Spatial Hotspot Mapping, Incident Analytics & Network Visualization",
      category: "Data Visualization & BI",
      status: "Completed",
      overview:
        "An analytical dashboard developed for Hack2Skill Datathon 2026 to uncover geographic incident clusters and entity relationships.",
      problem:
        "Disconnected incident records obscure spatial trends and recurring entity connections during investigative analysis.",
      solution:
        "Built a React.js visual analytics dashboard deployed on Zoho Catalyst featuring geographic hotspot heatmaps and interactive relationship graphs.",
      technologies: ["React.js", "Zoho Catalyst", "Data Visualization", "Graph Analytics"],
      contribution:
        "Engineered the React.js analytical views, spatial hotspot components, and cloud deployment.",
      features: [
        "Interactive geographic hotspot mapping for regional trend detection.",
        "Entity relationship network visualization for multi-record correlation."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    },
    {
      id: "janseva-connect",
      title: "Jan-Seva Connect (Netritva)",
      tagline: "Hierarchical Civic CRM, Grievance Analytics & Field Operations App",
      category: "Civic Tech & Dashboards",
      status: "Prototype Completed",
      overview:
        "A role-adaptive Flutter application connecting six organizational tiers—from State Leadership to Booth Workers—for grievance tracking, field verification, and performance analytics.",
      problem:
        "Grassroots civic operations lack structured grievance tracking, geo-tagged accountability, and category-level resolution metrics.",
      solution:
        "Developed a Material 3 Flutter application with 6-tier Role-Based Access Control (RBAC), structured grievance lifecycle tracking, and a 'Seva Points' performance ledger.",
      technologies: ["Flutter", "Dart", "Provider", "Material 3", "Operational Analytics"],
      contribution:
        "Architected the 6-level RBAC interface, reactive state management, and category/status grievance analytics views.",
      features: [
        "6-level organizational hierarchy adapting dashboards to operational scope.",
        "End-to-end grievance lifecycle with geo-tagged resolution proof and category analytics."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: [
        { label: "View App Prototype", url: "https://ai.studio/apps/drive/1p4il5O-wmLs4XdD_4u-rt1SwZy44atqO", icon: "fa-code" }
      ]
    },
    {
      id: "disasterlens",
      title: "DisasterLens",
      tagline: "Video Frame Processing & Geotagged Situational Monitoring Pipeline",
      category: "Data Processing & Civic Tech",
      status: "In Progress",
      overview:
        "A visual data processing pipeline built to extract structured situational indicators from video feeds with geotagged context.",
      problem:
        "Unstructured field video streams are difficult to triage rapidly during time-sensitive civic and disaster response scenarios.",
      solution:
        "Built an OpenCV-based frame ingestion and visual detection pipeline to organize field observations with location metadata.",
      technologies: ["Python", "OpenCV", "Video Processing", "Geotagging"],
      contribution:
        "Developed the frame extraction workflow and structured situational reporting module.",
      features: [
        "Automated video frame sampling and visual condition tagging.",
        "Geotagged event logging for regional situational awareness."
      ],
      githubUrl: "https://github.com/TARUNRAGAV",
      liveUrl: "",
      proofLinks: []
    }
  ],

  // -------------------------------------------------------------------------
  // CERTIFICATIONS & LEARNING (1 Featured Specialization + 16 Courses)
  // Categories:
  // - Professional Certificates / Specializations
  // - Data Analytics
  // - Programming & Computer Science
  // - Sports Analytics
  // - Professional Development
  // - Other Technical Courses
  // -------------------------------------------------------------------------
  certifications: [
    // A. PROFESSIONAL CERTIFICATE / SPECIALIZATION (Featured)
    {
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      category: "Professional Certificates / Specializations",
      type: "Professional Certificate / Specialization",
      completionDate: "October 2026",
      sortDate: "2026-10-15",
      skills: ["Data Cleaning", "SQL", "R & Python", "Tableau / Data Visualization", "Spreadsheets", "Data-Driven Decision Making"],
      certificateUrl: "",
      credentialId: "",
      featured: true
    },

    // B. COURSERA AND OTHER COURSE CERTIFICATES (16 Courses)
    {
      title: "Google Data Analytics Capstone: Complete a Case Study",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-14",
      skills: ["Case Study Analysis", "Data Storytelling", "Portfolio Presentation"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Introduction to Data Analysis Using Python",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-13",
      skills: ["Python", "Pandas", "Exploratory Data Analysis"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Share Data Through the Art of Visualization",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-12",
      skills: ["Data Visualization", "Dashboards", "Visual Storytelling"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Analyze Data to Answer Questions",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-11",
      skills: ["SQL Aggregations", "Data Formatting", "Analytical Calculations"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Process Data from Dirty to Clean",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-10",
      skills: ["Data Cleaning", "SQL Data Integrity", "Data Verification"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Prepare Data for Exploration",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-09",
      skills: ["Data Structures", "Metadata", "Bias & Ethics in Data"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Ask Questions to Make Data-Driven Decisions",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-08",
      skills: ["Structured Thinking", "KPI Definition", "Stakeholder Communication"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Foundations: Data, Data, Everywhere",
      issuer: "Google",
      category: "Data Analytics",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-07",
      skills: ["Data Lifecycle", "Analytical Ecosystem", "Spreadsheets & SQL Basics"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Fundamentals of Computer Organization",
      issuer: "International Institute of Information Technology, Hyderabad",
      category: "Programming & Computer Science",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-06",
      skills: ["Computer Architecture", "Memory Hierarchy", "Digital Systems"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Introduction to C++ Programming: Create a Tic-Tac-Toe Game",
      issuer: "Coursera",
      category: "Programming & Computer Science",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-05",
      skills: ["C++", "Control Flow", "Game Logic Implementation"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Fibonacci Numbers and the Golden Ratio",
      issuer: "The Hong Kong University of Science and Technology",
      category: "Programming & Computer Science",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-04",
      skills: ["Mathematical Reasoning", "Sequences & Recurrence", "Quantitative Analysis"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Build a Movie Recommendation App with OpenAI",
      issuer: "Scrimba",
      category: "Other Technical Courses",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-03",
      skills: ["API Integration", "Recommendation Logic", "Web App Development"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Strategic HRM: Talent, Performance, Compensation Design",
      issuer: "Coursera",
      category: "Professional Development",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-02",
      skills: ["Performance Metrics", "Organizational Strategy", "Compensation Frameworks"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Accelerate Your Job Search with AI",
      issuer: "Google",
      category: "Professional Development",
      type: "Course",
      completionDate: "October 2026",
      sortDate: "2026-10-01",
      skills: ["Career Positioning", "Resume Structuring", "Interview Preparation"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Moneyball and Beyond",
      issuer: "University of Michigan",
      category: "Sports Analytics",
      type: "Course",
      completionDate: "July 2026",
      sortDate: "2026-07-15",
      skills: ["Sabermetrics", "Player Valuation", "Statistical Modeling in Sports"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    },
    {
      title: "Foundations of Sports Analytics: Data, Representation, and Models in Sports",
      issuer: "University of Michigan",
      category: "Sports Analytics",
      type: "Course",
      completionDate: "July 2026",
      sortDate: "2026-07-10",
      skills: ["Sports Data Representation", "Predictive Models", "Python Sports Analysis"],
      certificateUrl: "",
      credentialId: "",
      featured: false
    }
  ],

  // C. NPTEL CERTIFICATIONS (4 Exact Records)
  nptelCertificates: [
    {
      title: "The Joy of Computing using Python",
      issuer: "NPTEL",
      courseCode: "noc26-cs136",
      semester: "July–December 2026",
      result: "Elite + Silver",
      score: "88.0%",
      certificateDate: "November 06, 2026",
      certificateUrl: ""
    },
    {
      title: "Developing Soft Skills and Personality",
      issuer: "NPTEL",
      courseCode: "noc25-hs174",
      semester: "July–December 2025",
      result: "Elite + Silver",
      score: "85.0%",
      certificateDate: "October 08, 2026",
      certificateUrl: ""
    },
    {
      title: "United Nations Sustainable Development Goals (UN SDGs)",
      issuer: "NPTEL",
      courseCode: "noc26-hs100",
      semester: "January–April 2026",
      result: "Elite + Gold",
      score: "90.0%",
      certificateDate: "May 25, 2026",
      certificateUrl: ""
    },
    {
      title: "Data Science for Engineers",
      issuer: "NPTEL",
      courseCode: "noc26-cs65",
      semester: "January–April 2026",
      result: "Completion",
      score: "Not provided",
      certificateDate: "Not provided",
      certificateUrl: ""
    }
  ],

  // -------------------------------------------------------------------------
  // CODING PROFILES & PLATFORM STATISTICS (Updated directly in data.js)
  // -------------------------------------------------------------------------
  codingProfiles: {
    github: {
      username: "TARUNRAGAV",
      profileUrl: "https://github.com/TARUNRAGAV"
    },
    mygov: {
      profileUrl: "https://www.mygov.in/",
      proofAsset: "Screenshot%202026-02-12%20220255.png"
    },
    skillrack: {
      profileUrl: "https://www.skillrack.com/"
    },
    leetcode: {
      username: "",
      profileUrl: "https://leetcode.com/"
    },
    unstop: {
      profileUrl: "https://unstop.com/"
    }
  },

  platformStatistics: {
    lastUpdated: "December 2026",
    github: {
      useLiveApi: true,
      fallbackPublicRepos: null,
      fallbackFollowers: null,
      fallbackFollowing: null
    },
    mygov: {
      totalPoints: null, // Enter exact MyGov points here
      completedTasks: null,
      participatedQuizzes: null,
      completedChallenges: 5,
      role: "MyGov Campus Ambassador",
      campaigns: [
        "MyGov Campus Ambassador — Sri Sairam Engineering College",
        "Republic Day 2027 Essay Writing Competition (Ministry of Defence)",
        "FSSAI Drop the Oil & Eat Right India Challenges",
        "FIT India Movement — Your Voice for a Fitter India"
      ]
    },
    skillrack: {
      totalPoints: null, // Enter exact SkillRack points here
      problemsSolved: null, // Enter exact SkillRack problems solved here
      dailyStreak: null,
      focus: "C, Python, SQL & Data Structures"
    },
    leetcode: {
      totalSolved: null, // Enter exact LeetCode total solved here
      easySolved: null,
      mediumSolved: null,
      hardSolved: null,
      contestRating: null,
      streak: null
    },
    additionalPlatforms: [
      {
        name: "Unstop",
        icon: "fa-trophy",
        profileUrl: "https://unstop.com/",
        status: "Active Competitor",
        summary: "Participated in national data, strategy, and innovation competitions (STRAT-X, Powerplay, Hack2Skill)."
      }
    ]
  },

  achievements: [
    {
      title: "NPTEL Elite + Gold — United Nations Sustainable Development Goals",
      category: "NPTEL Distinction",
      year: "May 2026",
      description: "Achieved Elite + Gold certification with a score of 90.0% in course noc26-hs100."
    },
    {
      title: "NPTEL Elite + Silver — The Joy of Computing using Python",
      category: "NPTEL Distinction",
      year: "Nov 2026",
      description: "Achieved Elite + Silver certification with a score of 88.0% in course noc26-cs136."
    },
    {
      title: "NPTEL Elite + Silver — Developing Soft Skills and Personality",
      category: "NPTEL Distinction",
      year: "Oct 2026",
      description: "Achieved Elite + Silver certification with a score of 85.0% in course noc25-hs174."
    },
    {
      title: "Google Data Analytics Professional Certificate",
      category: "Professional Specialization",
      year: "Oct 2026",
      description: "Completed the 8-course Google Data Analytics specialization culminating in a full analytical case study."
    },
    {
      title: "UIDAI Strategic Data Analysis Submission",
      category: "Data Analytics",
      year: "Jan 2026",
      description: "Authored a 30-page demographic and biometric audit identifying 14 high-saturation anomaly districts and proposing birth-registry integration."
    },
    {
      title: "CodeRed 2026 Capture The Flag (CTF) Solver",
      category: "Technical Competition",
      year: "Aug 2026",
      description: "Solved security and analytical challenges in CodeRed 2026 hosted by NITK Surathkal."
    }
  ],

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
      skillsGained: ["Demographic Data Analysis", "Statistical Anomaly Detection", "Policy Roadmapping"],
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
      skillsGained: ["Field Data Collection", "Local Sustainable Development Goals (LSDGs)", "Needs Assessment"],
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
      skillsGained: ["Policy Research & Writing (Viksit Bharat – Samarthya aur Sankalp)"],
      proofLabel: "",
      proofUrl: "",
      officialUrl: "https://mybharat.gov.in/"
    }
  ],

  experience: [
    {
      role: "Technical Event Organizer & Student Club Lead",
      organization: "Sri Sairam Engineering College",
      duration: "2026 – Present",
      type: "Campus Technical Leadership",
      description:
        "Organized a campus-wide student hackathon and coordinated technical workshops focused on practical programming, data problem solving, and collaborative software building.",
      highlights: ["Hosted Campus Technical Hackathon", "Workshop Coordination"]
    },
    {
      role: "MyGov Campus Ambassador",
      organization: "MyGov India — Sri Sairam Engineering College",
      duration: "2026 – Present",
      type: "Governance & Civic Engagement",
      description:
        "Represented national digital governance initiatives on campus, mobilizing student participation in policy challenges, innovation contests, and awareness campaigns.",
      highlights: ["Verified MyGov Campus Representative"]
    },
    {
      role: "National Data & Strategy Competitor",
      organization: "IIT Madras, NITK Surathkal, IIM Lucknow & InteractUp",
      duration: "2026",
      type: "Hackathons & Case Competitions",
      description:
        "Competed across national data analytics, cybersecurity, and business strategy competitions—delivering evidence-backed case decks and functional prototypes.",
      highlights: [
        "CodeRed 2026 (NITK Surathkal)",
        "National Road Safety Hackathon 2026 Stage 1 (CoERS, IIT Madras)",
        "The Powerplay Business Strategy Case (LSG × IIM Lucknow Manfest-Varchasva)",
        "InteractUp STRAT-X Stage 1 & Round 2"
      ]
    },
    {
      role: "Field Research Participant — SIRD Immersion",
      organization: "State Institute of Rural Development, Maraimalai Nagar",
      duration: "2025 – 2026",
      type: "Field Research",
      description:
        "Conducted structured village-level field studies to evaluate grassroots infrastructure indicators and Local Sustainable Development Goals (LSDGs).",
      highlights: ["Grassroots Data & Needs Assessment"]
    }
  ]
};
