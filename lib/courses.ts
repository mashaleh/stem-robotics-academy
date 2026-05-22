export type GradeBand = "k5" | "middle" | "high"
export type PDLevel = "Foundation" | "Intermediate" | "Advanced"
export type PDTrack = "A" | "B" | "C" | "D" | "E"

export interface StudentCourse {
  title: string
  subject: string
  description: string
  grade: GradeBand
}

export interface PDCourse {
  title: string
  duration: string
  level: PDLevel
  track: PDTrack
  description: string
}

export const studentCourses: StudentCourse[] = [
  // ─── K–5 ───────────────────────────────────────────────────────────────────
  {
    title: "Young Innovators: Introduction to STEM",
    subject: "STEM",
    description: "Hands-on engineering design challenges using everyday materials. Build, test, iterate.",
    grade: "k5",
  },
  {
    title: "Simple Machines & How Things Work",
    subject: "STEM",
    description: "Levers, pulleys, wheels & axles — physical exploration with LEGO and craft kits.",
    grade: "k5",
  },
  {
    title: "My First Science Lab",
    subject: "Science",
    description: "Age-appropriate experiments: plants, weather, materials, forces.",
    grade: "k5",
  },
  {
    title: "Design Thinking for Kids",
    subject: "Design",
    description: "Empathy → Define → Ideate → Prototype → Test cycle through fun challenges.",
    grade: "k5",
  },
  {
    title: "LEGO SPIKE Essential — Builders & Movers",
    subject: "Robotics",
    description: "Intro to LEGO robotics, building structures and simple moving models.",
    grade: "k5",
  },
  {
    title: "Coding My First Robot with LEGO",
    subject: "Robotics",
    description: "Block coding to make LEGO SPIKE robots follow paths and respond to sensors.",
    grade: "k5",
  },
  {
    title: "Scratch Robots: Code + Create",
    subject: "Coding",
    description: "Virtual robot programming using Scratch with real-world engineering concepts.",
    grade: "k5",
  },
  {
    title: "BeeBot & Blue-Bot Adventures",
    subject: "Robotics",
    description: "Directional programming using floor robots — sequencing, maps, algorithms.",
    grade: "k5",
  },
  {
    title: "Scratch Jr — My First Program",
    subject: "Coding",
    description: "Visual coding for ages 5–7: animations, stories, simple games.",
    grade: "k5",
  },
  {
    title: "Scratch Creators Club",
    subject: "Coding",
    description: "Build interactive stories, animations and games using Scratch.",
    grade: "k5",
  },
  {
    title: "MakeCode for micro:bit Beginners",
    subject: "Coding",
    description: "Block-based coding: LEDs, buttons, sensors on the micro:bit.",
    grade: "k5",
  },
  {
    title: "Digital Makers: Code & Create",
    subject: "Coding",
    description: "Introduction to computational thinking without a screen (unplugged).",
    grade: "k5",
  },
  {
    title: "Little Astronauts: Space Explorers",
    subject: "Space",
    description: "Introduction to space science, planets, the solar system and rockets.",
    grade: "k5",
  },
  {
    title: "Weather Watchers & Nature Scientists",
    subject: "Science",
    description: "Simple sensors and observations of weather, plants and ecosystems.",
    grade: "k5",
  },
  {
    title: "What is AI? Robots, Smart Machines & Me",
    subject: "AI",
    description: "Age-appropriate introduction: what computers can and cannot do.",
    grade: "k5",
  },
  {
    title: "Creative Tech: Animation, Music & Art with Code",
    subject: "Creative",
    description: "Scratch-based creative computing projects.",
    grade: "k5",
  },

  // ─── Grades 6–8 ────────────────────────────────────────────────────────────
  {
    title: "Engineering Design Challenge Series",
    subject: "Engineering",
    description: "Multi-week design-build-test projects: bridges, towers, water filtration, solar cars.",
    grade: "middle",
  },
  {
    title: "Applied Physics through Robotics",
    subject: "Physics",
    description: "Forces, motion, energy using Elecfreaks Building Blocks Kits.",
    grade: "middle",
  },
  {
    title: "Environmental Science & Smart Monitoring",
    subject: "Science",
    description: "Collect real environmental data using sensors; analyse findings.",
    grade: "middle",
  },
  {
    title: "Mechanical Engineering: Gears, Levers & Linkages",
    subject: "Mechanics",
    description: "Nezha Inventors Kit V2 — mechanical engineering stream.",
    grade: "middle",
  },
  {
    title: "Elecfreaks Smart Car Robotics",
    subject: "Robotics",
    description: "Programme TPBot and Cutebot cars with sensors, line-following, obstacle avoidance.",
    grade: "middle",
  },
  {
    title: "LEGO SPIKE Prime — Robot Builders",
    subject: "Robotics",
    description: "Intermediate robotics: complex structures, motors, sensors, block coding.",
    grade: "middle",
  },
  {
    title: "Building Robots from Scratch: Nezha V2 Series",
    subject: "Robotics",
    description: "Complete 32-case curriculum — robots, mechanical builds and smart systems.",
    grade: "middle",
  },
  {
    title: "Smart Systems & IoT Robotics",
    subject: "IoT",
    description: "Elecfreaks Wisdom Life Kits: smart home, agriculture, climate.",
    grade: "middle",
  },
  {
    title: "XGO Rider Kit: Self-Balancing Robotics",
    subject: "Robotics",
    description: "Programme a two-wheeled AI robot: balance algorithms, navigation, Python.",
    grade: "middle",
  },
  {
    title: "MakeCode Intermediate: Sensors, Radio & Data",
    subject: "Coding",
    description: "Intermediate micro:bit programming — radio, data logging, sensors.",
    grade: "middle",
  },
  {
    title: "Python Foundations for Robotics",
    subject: "Python",
    description: "Variables, loops, functions, conditionals — applied to micro:bit & smart systems.",
    grade: "middle",
  },
  {
    title: "Scratch Advanced: Games & Simulations",
    subject: "Coding",
    description: "Complex Scratch projects with physics simulations, game mechanics.",
    grade: "middle",
  },
  {
    title: "JavaScript Basics: Web & Interactive Projects",
    subject: "Coding",
    description: "Introduction to JS through browser-based mini-projects.",
    grade: "middle",
  },
  {
    title: "App Inventor: Build Your Own Mobile App",
    subject: "App Dev",
    description: "MIT App Inventor to create real Android apps connected to sensors.",
    grade: "middle",
  },
  {
    title: "micro:bit Retro Arcade: Code Your Own Game",
    subject: "Game Dev",
    description: "Design and code retro arcade games using micro:bit Retro Arcade.",
    grade: "middle",
  },
  {
    title: "Digital Game Design Fundamentals",
    subject: "Game Dev",
    description: "Game mechanics, level design, sprite animation with Scratch & Arcade Pro.",
    grade: "middle",
  },
  {
    title: "WRO Future Innovators — Research & Innovation",
    subject: "Competition",
    description: "Research a real-world problem, design a solution, present to judges.",
    grade: "middle",
  },
  {
    title: "WRO Regular Category: Robot Game Preparation",
    subject: "Competition",
    description: "Build and program an autonomous robot to complete table missions.",
    grade: "middle",
  },
  {
    title: "FLL Explore: Discovery & Model Building",
    subject: "Competition",
    description: "Explore a FIRST theme, build a LEGO model and share discoveries.",
    grade: "middle",
  },
  {
    title: "FLL Challenge: Full Season Preparation",
    subject: "Competition",
    description: "Robot game, innovation project, core values and engineering notebook.",
    grade: "middle",
  },
  {
    title: "Space Science & Rocketry",
    subject: "Space",
    description: "Orbital mechanics, satellite tech, rocket design challenges.",
    grade: "middle",
  },
  {
    title: "Introduction to Artificial Intelligence",
    subject: "AI",
    description: "What is AI? Machine learning basics, training models, ethics.",
    grade: "middle",
  },
  {
    title: "IoT Fundamentals: Connecting the Physical World",
    subject: "IoT",
    description: "Sensors, actuators, data — Elecfreaks Smart Science IoT Kit.",
    grade: "middle",
  },
  {
    title: "Smart Agriculture & Environmental IoT",
    subject: "IoT",
    description: "Real sensors monitoring light, soil moisture, temperature.",
    grade: "middle",
  },
  {
    title: "AI Smart Lens: Computer Vision for Beginners",
    subject: "AI",
    description: "Object recognition, colour detection, face tracking with AI Smart Lens Kit.",
    grade: "middle",
  },

  // ─── Grades 9–12 ───────────────────────────────────────────────────────────
  {
    title: "Advanced Engineering Design & Prototyping",
    subject: "Engineering",
    description: "Full engineering design process: CAD concepts, 3D modelling, iteration.",
    grade: "high",
  },
  {
    title: "Biomechanics & Robotics: Human-Inspired Machines",
    subject: "Robotics",
    description: "XGO Robot Dog — quadruped locomotion, AI, Python programming.",
    grade: "high",
  },
  {
    title: "Structural Engineering & Materials Science",
    subject: "Engineering",
    description: "Design, simulate and test structures under load.",
    grade: "high",
  },
  {
    title: "Sustainable Engineering: Green Technology Projects",
    subject: "Engineering",
    description: "Solar, wind, water systems — design for UN SDGs.",
    grade: "high",
  },
  {
    title: "XGO Robot Dog: Advanced AI Robotics",
    subject: "Robotics",
    description: "Python API, gait programming, CV integration, autonomous navigation.",
    grade: "high",
  },
  {
    title: "Autonomous Systems & Self-Driving Robots",
    subject: "Robotics",
    description: "Sensor fusion, path planning, obstacle avoidance algorithms.",
    grade: "high",
  },
  {
    title: "Industrial Robotics: Robotic Arms & Automation",
    subject: "Robotics",
    description: "Robotic arm programming, pick-and-place, servo control.",
    grade: "high",
  },
  {
    title: "Drone Technology & Aerial Robotics",
    subject: "Robotics",
    description: "Flight physics, navigation, control systems and regulations.",
    grade: "high",
  },
  {
    title: "Python for Engineers",
    subject: "Python",
    description: "OOP, APIs, data structures, file I/O — applied to robotics and IoT.",
    grade: "high",
  },
  {
    title: "JavaScript & Node.js: Web Applications",
    subject: "Web Dev",
    description: "Full-stack intro: front-end + back-end + APIs.",
    grade: "high",
  },
  {
    title: "Data Science & Visualisation with Python",
    subject: "Data",
    description: "Pandas, Matplotlib, real sensor datasets — insights and storytelling.",
    grade: "high",
  },
  {
    title: "Algorithms & Data Structures",
    subject: "CS",
    description: "Sorting, searching, recursion, graphs — competition-ready.",
    grade: "high",
  },
  {
    title: "Cybersecurity Foundations",
    subject: "Cyber",
    description: "Network security, ethical hacking basics, data privacy — UAE context.",
    grade: "high",
  },
  {
    title: "Machine Learning Fundamentals",
    subject: "AI/ML",
    description: "Supervised/unsupervised learning, Teachable Machine, ML5.js.",
    grade: "high",
  },
  {
    title: "Computer Vision & Image Recognition",
    subject: "AI/ML",
    description: "OpenCV, AI Smart Lens, real-world object detection projects.",
    grade: "high",
  },
  {
    title: "Natural Language Processing (NLP) Intro",
    subject: "AI/ML",
    description: "Chatbots, text classification, sentiment analysis.",
    grade: "high",
  },
  {
    title: "AI Ethics & Society",
    subject: "AI/ML",
    description: "Bias in AI, privacy, regulation, responsible innovation.",
    grade: "high",
  },
  {
    title: "AI + Robotics: Building Intelligent Systems",
    subject: "AI/ML",
    description: "Combine XGO Robot Dog AI with trained CV models.",
    grade: "high",
  },
  {
    title: "Advanced IoT: Connected Systems Design",
    subject: "IoT",
    description: "Sensors → microcontroller → cloud → dashboard: full IoT pipeline.",
    grade: "high",
  },
  {
    title: "AI + IoT (AIoT): Intelligent Physical Systems",
    subject: "IoT",
    description: "Combine ML inference with sensor data for smart automation.",
    grade: "high",
  },
  {
    title: "Smart City Design Challenge",
    subject: "IoT",
    description: "Students design a district-level smart city system using IoT principles.",
    grade: "high",
  },
  {
    title: "Home Automation & Embedded Systems",
    subject: "IoT",
    description: "micro:bit + Elecfreaks ecosystem: building real smart home prototypes.",
    grade: "high",
  },
  {
    title: "Introduction to Virtual Reality (VR)",
    subject: "XR",
    description: "VR concepts, 360° content, VR hardware exploration, educational use cases.",
    grade: "high",
  },
  {
    title: "Augmented Reality (AR) App Development",
    subject: "XR",
    description: "AR.js, 8th Wall or Unity basics — overlay digital content on real environments.",
    grade: "high",
  },
  {
    title: "XR Design Thinking: Immersive Experience Design",
    subject: "XR",
    description: "Plan and prototype an XR learning experience using design thinking.",
    grade: "high",
  },
  {
    title: "VR for STEM: Simulate, Explore, Discover",
    subject: "XR",
    description: "Use VR to explore space, anatomy, physics simulations.",
    grade: "high",
  },
  {
    title: "Space Systems Engineering",
    subject: "Space",
    description: "Satellites, orbital mechanics, launch vehicles — UAE Space Program context.",
    grade: "high",
  },
  {
    title: "CanSat Challenge: Build a Miniature Satellite",
    subject: "Space",
    description: "Design, build and launch a soda-can-sized satellite with sensors.",
    grade: "high",
  },
  {
    title: "Astrobiology & Life in the Universe",
    subject: "Space",
    description: "Conditions for life, Mars exploration, astrobiology experiments.",
    grade: "high",
  },
  {
    title: "Space Mission Design",
    subject: "Space",
    description: "Team-based mission concept: define objectives, payload, orbit, comms.",
    grade: "high",
  },
  {
    title: "WRO Future Innovators Advanced",
    subject: "Competition",
    description: "Full innovation cycle: research, prototype, documentation, presentation.",
    grade: "high",
  },
  {
    title: "WRO Open Category: Custom Robot Design",
    subject: "Competition",
    description: "Open engineering challenge — custom builds, advanced programming.",
    grade: "high",
  },
  {
    title: "FLL Challenge: Championship Preparation",
    subject: "Competition",
    description: "Advanced robot game, research project — regional/national level.",
    grade: "high",
  },
  {
    title: "Science Olympiad Preparation",
    subject: "Competition",
    description: "Multi-event competition prep: engineering, life science, earth science.",
    grade: "high",
  },
  {
    title: "First Tech Challenge (FTC) Introduction",
    subject: "Competition",
    description: "Larger robot, Java/Blocks programming, alliance competition format.",
    grade: "high",
  },
]

export const pdCourses: PDCourse[] = [
  // ─── Track A — STEM Integration & Curriculum Design ────────────────────────
  {
    title: "STEAM Curriculum Mapping: NGSS, CSTA & UAE MoE Alignment",
    duration: "2 days",
    level: "Foundation",
    track: "A",
    description: "Design standards-aligned STEM curriculum. Map to NGSS, CSTA and UAE MoE frameworks.",
  },
  {
    title: "Project-Based Learning (PBL) Design for K-12 STEM",
    duration: "2 days",
    level: "Foundation",
    track: "A",
    description: "Design rigorous, authentic PBL units using the Gold Standard PBL framework.",
  },
  {
    title: "Differentiated STEM Instruction: Scaffolding for All Learners",
    duration: "1 day",
    level: "Foundation",
    track: "A",
    description: "UDL principles, tiered tasks and flexible grouping for STEM classrooms.",
  },
  {
    title: "Assessment & Rubrics for STEM Engineering Design Process",
    duration: "1 day",
    level: "Intermediate",
    track: "A",
    description: "Performance-based assessments, portfolios and analytical rubrics for STEM.",
  },
  {
    title: "STEAM Cross-Curricular Integration: Math, Science & ELA",
    duration: "2 days",
    level: "Intermediate",
    track: "A",
    description: "Break subject silos — design integrated STEAM units connecting all subject areas.",
  },

  // ─── Track B — Robotics & Hardware Coaching ────────────────────────────────
  {
    title: "micro:bit & MakeCode Fundamentals for Educators",
    duration: "2 days",
    level: "Foundation",
    track: "B",
    description: "Master BBC micro:bit and MakeCode for classroom delivery Grades 4–8.",
  },
  {
    title: "Elecfreaks Kit Mastery: Smart Cars, Building Blocks & IoT Kits",
    duration: "2 days",
    level: "Intermediate",
    track: "B",
    description: "Hands-on mastery of the full Elecfreaks ecosystem for Grades 5–10.",
  },
  {
    title: "LEGO Education: SPIKE Essential & Prime for Classroom Coaches",
    duration: "2 days",
    level: "Foundation",
    track: "B",
    description: "Deliver LEGO SPIKE Essential (Grades 1–5) and Prime (Grades 6–8) with confidence.",
  },
  {
    title: "LEGO SPIKE App Facilitation & Lesson Delivery",
    duration: "1 day",
    level: "Intermediate",
    track: "B",
    description: "Deep dive into the LEGO SPIKE App — block and Python modes.",
  },
  {
    title: "XGO Robot Dog & AI Robotics Coaching",
    duration: "2 days",
    level: "Advanced",
    track: "B",
    description: "Python API, gait programming, computer vision for Grades 9–12.",
  },
  {
    title: "Nezha Inventors Kit V2: Facilitating the 32-Case Curriculum",
    duration: "1 day",
    level: "Intermediate",
    track: "B",
    description: "Specialist training for all 32 cases across 4 build streams.",
  },

  // ─── Track C — Coding & Programming Instruction ────────────────────────────
  {
    title: "Teaching Block-Based Coding: Scratch, MakeCode & SPIKE App",
    duration: "2 days",
    level: "Foundation",
    track: "C",
    description: "Facilitate block-based coding environments for K-8 with confidence.",
  },
  {
    title: "Teaching Python for Robotics & Physical Computing",
    duration: "3 days",
    level: "Intermediate",
    track: "C",
    description: "Deep Python teaching — from variables to OOP, applied to robotics.",
  },
  {
    title: "Teaching JavaScript & Web-Based STEM Projects",
    duration: "2 days",
    level: "Intermediate",
    track: "C",
    description: "Teach JS through STEM web projects for Grades 8–12.",
  },
  {
    title: "AI & Machine Learning Pedagogy for K-12",
    duration: "2 days",
    level: "Advanced",
    track: "C",
    description: "Teach AI/ML with Teachable Machine, ML5.js and ethical AI discussions.",
  },
  {
    title: "Teaching IoT: Sensor Networks & Data in the Classroom",
    duration: "2 days",
    level: "Advanced",
    track: "C",
    description: "IoT architecture, sensor networks and data pipelines for classroom delivery.",
  },

  // ─── Track D — Competition Coaching ────────────────────────────────────────
  {
    title: "WRO Coach Certification: Regular, Open & Future Innovators",
    duration: "3 days",
    level: "Intermediate",
    track: "D",
    description: "Comprehensive WRO coaching for all three competition categories.",
  },
  {
    title: "FIRST LEGO League Coach Certification: Explore & Challenge",
    duration: "3 days",
    level: "Intermediate",
    track: "D",
    description: "Full FLL coaching: robot game, innovation project, core values.",
  },
  {
    title: "Competition Strategy, Team Management & Judging Criteria",
    duration: "1 day",
    level: "Intermediate",
    track: "D",
    description: "Strategy, team dynamics and presentation coaching.",
  },
  {
    title: "Robot Game Strategy & Build Optimization Workshop",
    duration: "2 days",
    level: "Advanced",
    track: "D",
    description: "Mission analysis, attachment design, autonomous reliability coaching.",
  },
  {
    title: "Engineering Notebook & Research Project Coaching",
    duration: "1 day",
    level: "Intermediate",
    track: "D",
    description: "Documentation habits and research methodology to judging standards.",
  },

  // ─── Track E — Emerging Technology for Educators ───────────────────────────
  {
    title: "AI Literacy for Educators: Understanding & Teaching AI",
    duration: "1 day",
    level: "Foundation",
    track: "E",
    description: "Build AI literacy before teaching it — Teachable Machine, ethical AI.",
  },
  {
    title: "Integrating AR/VR into STEM Classrooms",
    duration: "1 day",
    level: "Foundation",
    track: "E",
    description: "Practical intro to AR/VR tools for STEM education.",
  },
  {
    title: "Space Science & STEM: NASA-Aligned Classroom Delivery",
    duration: "2 days",
    level: "Intermediate",
    track: "E",
    description: "NASA resources, rocketry challenges, UAE Space Program context.",
  },
  {
    title: "AI + IoT in Education: Smart Systems Pedagogy",
    duration: "2 days",
    level: "Advanced",
    track: "E",
    description: "Teach AIoT — intelligent systems using sensor data and ML inference.",
  },
  {
    title: "Digital Fabrication: 3D Printing & Design Thinking",
    duration: "2 days",
    level: "Intermediate",
    track: "E",
    description: "TinkerCAD, 3D printer operation and fabrication in PBL contexts.",
  },
]

export const trackMeta = {
  A: { label: "STEM Integration & Curriculum Design", icon: "📐", color: "cyan" },
  B: { label: "Robotics & Hardware Coaching", icon: "🤖", color: "violet" },
  C: { label: "Coding & Programming Instruction", icon: "💻", color: "orange" },
  D: { label: "Competition Coaching", icon: "🏆", color: "red" },
  E: { label: "Emerging Technology for Educators", icon: "🌐", color: "amber" },
}
