const CATEGORIES = {
  dev: {
    label: "Development",
    thai: "พัฒนาซอฟต์แวร์",
    color: "#5b8cff",
    text: "#355dc2",
    soft: "#eaf0ff",
    icon: "code",
    description: "สร้างเว็บ แอป และเกมที่ผู้คนใช้งานได้จริง"
  },
  data: {
    label: "Data & AI",
    thai: "ข้อมูลและ AI",
    color: "#a06bff",
    text: "#7546c7",
    soft: "#f1ebff",
    icon: "database",
    description: "เปลี่ยนข้อมูลเป็นข้อมูลเชิงลึกและผลิตภัณฑ์อัจฉริยะ"
  },
  sec: {
    label: "Security & Infra",
    thai: "ความปลอดภัยและโครงสร้างพื้นฐาน",
    color: "#18a886",
    text: "#0c7d65",
    soft: "#e4f8f2",
    icon: "shield",
    description: "ปกป้อง ดูแล และทำให้ระบบทำงานได้ต่อเนื่อง"
  }
};

const TREE = {
  id: "it-career",
  name: "IT Career",
  th: "อาชีพด้านไอที",
  category: "root",
  icon: "compass",
  question: "คุณอยากทำงานสายไหนในโลกไอที?",
  description: "เลือกหมวดที่ใกล้เคียงกับสิ่งที่คุณอยากสร้างหรือแก้ปัญหา",
  children: [
    {
      id: "development",
      name: "Development",
      th: "พัฒนาซอฟต์แวร์",
      category: "dev",
      icon: "code",
      question: "คุณอยากสร้างอะไรเป็นผลงาน?",
      description: "เว็บ แอป หรือเกม",
      children: [
        {
          id: "web",
          name: "Web",
          th: "เว็บไซต์",
          category: "dev",
          icon: "code",
          question: "คุณสนใจด้านใดของเว็บไซต์มากกว่ากัน?",
          description: "สิ่งที่คนเห็นและใช้งานผ่านเบราว์เซอร์",
          children: [
            {
              id: "frontend",
              name: "Frontend Developer",
              th: "นักพัฒนาส่วนหน้าเว็บ",
              category: "dev",
              icon: "code",
              description: "สร้างหน้าเว็บที่สวย ใช้งานง่าย และตอบสนองได้ทุกอุปกรณ์"
            },
            {
              id: "backend",
              name: "Backend Developer",
              th: "นักพัฒนาส่วนหลังบ้าน",
              category: "dev",
              icon: "database",
              description: "ออกแบบ API ฐานข้อมูล และตรรกะเบื้องหลังระบบ"
            }
          ]
        },
        {
          id: "app-game",
          name: "App & Game",
          th: "แอปและเกม",
          category: "dev",
          icon: "game",
          question: "คุณอยากทำผลิตภัณฑ์บนมือถือหรือเกม?",
          description: "ซอฟต์แวร์ที่ผู้ใช้เล่นและโต้ตอบบนอุปกรณ์",
          children: [
            {
              id: "mobile",
              name: "Mobile Developer",
              th: "นักพัฒนาแอปมือถือ",
              category: "dev",
              icon: "mobile",
              description: "สร้างแอปบน Android และ iOS ให้ใช้งานสะดวกทุกที่"
            },
            {
              id: "game",
              name: "Game Developer",
              th: "นักพัฒนาเกม",
              category: "dev",
              icon: "game",
              description: "สร้างโลก ระบบเกม และประสบการณ์โต้ตอบด้วย Game Engine"
            }
          ]
        }
      ]
    },
    {
      id: "data-ai",
      name: "Data & AI",
      th: "ข้อมูลและ AI",
      category: "data",
      icon: "database",
      question: "คุณอยากใช้ข้อมูลเพื่อทำอะไร?",
      description: "หาคำตอบจากข้อมูลหรือสร้างระบบที่เรียนรู้",
      children: [
        {
          id: "analytics",
          name: "Analytics",
          th: "วิเคราะห์ข้อมูล",
          category: "data",
          icon: "chart",
          question: "คุณชอบขุดหาคำตอบหรือเล่าเรื่องด้วยกราฟ?",
          description: "ตอบคำถามของธุรกิจด้วยตัวเลข",
          children: [
            {
              id: "data-analyst",
              name: "Data Analyst",
              th: "นักวิเคราะห์ข้อมูล",
              category: "data",
              icon: "chart",
              description: "ดึง สรุป และอธิบายข้อมูลเพื่อช่วยตัดสินใจ"
            },
            {
              id: "bi-analyst",
              name: "BI Analyst",
              th: "นักวิเคราะห์ธุรกิจอัจฉริยะ",
              category: "data",
              icon: "chart",
              description: "สร้าง Dashboard และรายงานให้ผู้บริหารเห็นภาพ"
            }
          ]
        },
        {
          id: "ai",
          name: "AI",
          th: "ปัญญาประดิษฐ์",
          category: "data",
          icon: "sparkles",
          question: "คุณชอบวิจัยโมเดลหรือนำโมเดลไปใช้งานจริง?",
          description: "สร้างระบบที่เรียนรู้และทำนายจากข้อมูล",
          children: [
            {
              id: "data-scientist",
              name: "Data Scientist",
              th: "นักวิทยาการข้อมูล",
              category: "data",
              icon: "database",
              description: "สร้างโมเดลพยากรณ์และทดสอบสมมติฐานจากข้อมูล"
            },
            {
              id: "ai-developer",
              name: "AI Developer",
              th: "นักพัฒนา AI",
              category: "data",
              icon: "sparkles",
              description: "นำโมเดล AI ไปใส่ในผลิตภัณฑ์ให้ใช้งานได้จริง"
            }
          ]
        }
      ]
    },
    {
      id: "security-infra",
      name: "Security & Infra",
      th: "ความปลอดภัยและโครงสร้างพื้นฐาน",
      category: "sec",
      icon: "shield",
      question: "คุณอยากป้องกันระบบ หรือดูแลระบบให้พร้อมใช้งาน?",
      description: "ปกป้องและดูแลระบบให้ทำงานต่อเนื่อง",
      children: [
        {
          id: "security",
          name: "Security",
          th: "ความปลอดภัยไซเบอร์",
          category: "sec",
          icon: "shield",
          question: "คุณอยากเป็นฝ่ายป้องกันหรือฝ่ายทดสอบการโจมตี?",
          description: "รับมือภัยคุกคามและช่องโหว่",
          children: [
            {
              id: "cybersecurity",
              name: "Cybersecurity Analyst",
              th: "นักวิเคราะห์ความมั่นคงปลอดภัย",
              category: "sec",
              icon: "shield",
              description: "เฝ้าระวัง วิเคราะห์ และรับมือภัยคุกคามทางไซเบอร์"
            },
            {
              id: "pentester",
              name: "Penetration Tester",
              th: "ผู้ทดสอบเจาะระบบ",
              category: "sec",
              icon: "shield",
              description: "จำลองการโจมตีแบบถูกกฎหมายเพื่อหาช่องโหว่"
            }
          ]
        },
        {
          id: "infrastructure",
          name: "Infrastructure",
          th: "โครงสร้างพื้นฐาน",
          category: "sec",
          icon: "cloud",
          question: "คุณสนใจระบบอัตโนมัติหรือการออกแบบบนคลาวด์?",
          description: "เซิร์ฟเวอร์ การ deploy และระบบคลาวด์",
          children: [
            {
              id: "devops",
              name: "DevOps Engineer",
              th: "วิศวกร DevOps",
              category: "sec",
              icon: "cloud",
              description: "ทำให้การ build ทดสอบ และ deploy เป็นอัตโนมัติ"
            },
            {
              id: "cloud",
              name: "Cloud Engineer",
              th: "วิศวกรคลาวด์",
              category: "sec",
              icon: "cloud",
              description: "ออกแบบและดูแลระบบบนคลาวด์ให้ปลอดภัยและประหยัด"
            }
          ]
        }
      ]
    }
  ]
};

const CAREER_LIST = [
  {
    id: "frontend",
    name: "Frontend Developer",
    th: "นักพัฒนาส่วนหน้าเว็บ",
    category: "dev",
    branch: "Web",
    icon: "code",
    description: "สร้างประสบการณ์เว็บที่ทั้งสวยและใช้งานง่าย",
    longDescription: "งาน Frontend คือการแปลงดีไซน์และข้อมูลให้เป็นหน้าเว็บที่โต้ตอบได้จริง คุณจะทำงานกับ browser, responsive design และ performance เพื่อให้ผู้ใช้ได้รับประสบการณ์ที่ดีบนทุกอุปกรณ์",
    salary: "35–75K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["เห็นผลลัพธ์เร็ว", "ครีเอทีฟ", "UI/UX"],
    personality: ["ชอบของที่มองเห็น", "ใส่รายละเอียด", "ชอบเรียนรู้ตลอด"],
    project: "สร้าง Career Dashboard ที่ responsive และดึงข้อมูลจาก API",
    resources: ["MDN Web Docs", "freeCodeCamp", "React Docs", "web.dev"],
    skills: [
      { name: "HTML", level: 90, weeks: 2, desc: "โครงสร้าง semantically correct และ accessibility สำหรับทุกหน้าเว็บ", resource: "MDN Web Docs" },
      { name: "CSS", level: 88, weeks: 3, desc: "Layout, responsive design, animation และ design system ด้วย CSS สมัยใหม่", resource: "CSS Tricks" },
      { name: "JavaScript", level: 92, weeks: 6, desc: "ภาษาให้ชีวิตแก่เว็บ รวมถึง DOM, events, async และ browser APIs", resource: "JavaScript.info" },
      { name: "React", level: 85, weeks: 5, desc: "สร้าง UI แบบ component, state management และ data fetching", resource: "React Docs" },
      { name: "TypeScript", level: 76, weeks: 4, desc: "เพิ่ม type safety ให้โค้ดขนาดใหญ่และลดข้อผิดพลาด", resource: "TypeScript Handbook" },
      { name: "UI/UX", level: 64, weeks: 2, desc: "อ่านฟิกม่า เข้าใจ user flow และออกแบบ interaction ที่ชัดเจน", resource: "Figma Learn" },
      { name: "Testing", level: 58, weeks: 2, desc: "ทดสอบ component และ user journey ด้วยเครื่องมืออัตโนมัติ", resource: "Testing Library" }
    ]
  },
  {
    id: "backend",
    name: "Backend Developer",
    th: "นักพัฒนาส่วนหลังบ้าน",
    category: "dev",
    branch: "Web",
    icon: "database",
    description: "สร้างระบบที่มั่นคง ปลอดภัย และรองรับการเติบโต",
    longDescription: "Backend คือหัวใจของระบบที่รับผิดชอบข้อมูล ลักษะธุรกิจ API และความปลอดภัย คุณจะออกแบบบริการที่ตอบสนองได้รวดเร็วแม้มีผู้ใช้จำนวนมาก",
    salary: "40–85K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["ระบบ", "โครงสร้าง", "แก้ปัญหาลึก"],
    personality: ["ชอบตรรกะ", "ชอบระบบ", "ใส่ใจ performance"],
    project: "สร้าง REST API สำหรับระบบจอง coworking space พร้อม auth และ database",
    resources: ["Node.js Docs", "PostgreSQL Tutorial", "Docker Docs", "OWASP"],
    skills: [
      { name: "Node.js", level: 86, weeks: 5, desc: "สร้าง server, middleware และ service ด้วย JavaScript/TypeScript", resource: "Node.js Docs" },
      { name: "SQL", level: 86, weeks: 4, desc: "ออกแบบ schema, เขียน query และ optimize database", resource: "SQLBolt" },
      { name: "API Design", level: 84, weeks: 3, desc: "ออกแบบ REST, validation, error handling และ API documentation", resource: "Swagger Docs" },
      { name: "Authentication", level: 78, weeks: 3, desc: "จัดการ session, JWT, OAuth และ authorization อย่างปลอดภัย", resource: "OWASP Cheat Sheet" },
      { name: "Docker", level: 72, weeks: 3, desc: "แพ็กเกจและรัน service ใน container ให้สม่ำเสมอทุกสภาพแวดล้อม", resource: "Docker Docs" },
      { name: "Cloud", level: 66, weeks: 4, desc: "deploy และ monitor บน cloud พร้อมจัดการ environment", resource: "AWS Skill Builder" },
      { name: "Testing", level: 70, weeks: 3, desc: "unit, integration และ contract testing สำหรับ backend", resource: "Jest Docs" }
    ]
  },
  {
    id: "mobile",
    name: "Mobile Developer",
    th: "นักพัฒนาแอปมือถือ",
    category: "dev",
    branch: "App & Game",
    icon: "mobile",
    description: "สร้างแอปที่อยู่กับผู้ใช้ทุกวันบนมือถือ",
    longDescription: "Mobile Developer สร้างแอปที่ใช้ประโยชน์จาก camera, location, notification และ sensors พร้อมออกแบบประสบการณ์ที่ลื่นไหลแม้บนเครื่องที่ถูกจำกัด",
    salary: "35–75K",
    demand: "สูง",
    demandLevel: 4,
    tags: ["มือถือ", "ผู้ใช้ใกล้ตัว", "Cross-platform"],
    personality: ["ชอบลองของใหม่", "ใส่ใจรายละเอียด", "เข้าใจผู้ใช้"],
    project: "สร้างแอปติดตามนิสัยรายวัน พร้อม notification และ offline storage",
    resources: ["Android Developers", "Swift Book", "React Native Docs", "Firebase"],
    skills: [
      { name: "Kotlin", level: 86, weeks: 5, desc: "ภาษาและ ecosystem หลักสำหรับการพัฒนา Android สมัยใหม่", resource: "Android Developers" },
      { name: "Swift", level: 70, weeks: 5, desc: "พื้นฐาน SwiftUI และการพัฒนาแอปบน iOS", resource: "Swift Book" },
      { name: "React Native", level: 76, weeks: 4, desc: "สร้างแอปข้ามแพลตฟอร์มด้วย React และ native modules", resource: "React Native Docs" },
      { name: "Mobile UI", level: 80, weeks: 3, desc: "navigation, gesture, safe area และประสบการณ์บนจอเล็ก", resource: "Material Design" },
      { name: "API & Storage", level: 74, weeks: 3, desc: "เชื่อมต่อ API และจัดการ local database/offline cache", resource: "Firebase Docs" },
      { name: "App Performance", level: 68, weeks: 3, desc: "ลด jank, ใช้ memory อย่างมีประสิทธิภาพ และ measure performance", resource: "Android Performance" }
    ]
  },
  {
    id: "game",
    name: "Game Developer",
    th: "นักพัฒนาเกม",
    category: "dev",
    branch: "App & Game",
    icon: "game",
    description: "สร้างโลกเกม ระบบเล่น และความท้าทายที่ memorably",
    longDescription: "Game Developer ผสมผสาน programming, การออกแบบระบบ และศิลปะ เขียน gameplay, physics, AI ตัวละคร และเครื่องมือช่วยพัฒนาเกมจนผู้เล่นหลงหล่น",
    salary: "32–70K",
    demand: "ดี",
    demandLevel: 3,
    tags: ["เกม", "สร้างโลก", "Interactive"],
    personality: ["มีจินตนาการ", "ชอบระบบ", "อดทนต่อ iteration"],
    project: "สร้าง 2D platformer สั้น ๆ พร้อมระบบคะแนน ศัตรู และ checkpoint",
    resources: ["Unity Learn", "Unreal Docs", "Game Programming Patterns", "Godot Docs"],
    skills: [
      { name: "C#", level: 88, weeks: 6, desc: "ภาษาโปรแกรมหลักสำหรับ Unity และการเขียน game logic", resource: "Microsoft Learn" },
      { name: "Unity", level: 85, weeks: 6, desc: "scene, component, animation และการ publish เกม", resource: "Unity Learn" },
      { name: "Game Physics", level: 72, weeks: 3, desc: "collision, rigidbody, raycast และการเคลื่อนที่ของวัตถุ", resource: "Unity Physics" },
      { name: "Game Design", level: 76, weeks: 4, desc: "ออกแบบ core loop, progression และ balancing ที่สนุก", resource: "Game Design" },
      { name: "3D / 2D Art", level: 58, weeks: 3, desc: "เข้าใจ asset pipeline, sprite, model และ lighting พื้นฐาน", resource: "Blender Guru" },
      { name: "Version Control", level: 70, weeks: 2, desc: "จัดการ source, asset และความร่วมมือของทีมด้วย Git/LFS", resource: "Git Docs" }
    ]
  },
  {
    id: "data-analyst",
    name: "Data Analyst",
    th: "นักวิเคราะห์ข้อมูล",
    category: "data",
    branch: "Analytics",
    icon: "chart",
    description: "หาคำตอบที่ซ่อนอยู่ในข้อมูลและสื่อสารให้ชัดเจน",
    longDescription: "Data Analyst ใช้ข้อมูลเพื่อตอบคำถามทางธุรกิจ ตั้งแต่เก็บข้อมูล ทำความสะอาด วิเคราะห์ จนถึงนำเสนอ insight ที่นำไปสู่การตัดสินใจ",
    salary: "32–68K",
    demand: "สูง",
    demandLevel: 4,
    tags: ["ตัวเลข", "Insight", "Storytelling"],
    personality: ["อยากรู้เหตุผล", "อดุท้อนุ่ม", "สื่อสารเก่ง"],
    project: "วิเคราะห์ยอดขายออนไลน์และสร้างรายงานที่อธิบายปัจจัยขับเคลื่อน",
    resources: ["SQLBolt", "Kaggle Learn", "Mode SQL Tutorial", "Storytelling with Data"],
    skills: [
      { name: "SQL", level: 90, weeks: 4, desc: "สืบค้น รวม และจัดการข้อมูลจาก relational database", resource: "SQLBolt" },
      { name: "Excel / Sheets", level: 84, weeks: 3, desc: "Pivot, lookup, cleaning และการทำรายงานอย่างรวดเร็ว", resource: "Microsoft Learn" },
      { name: "Python", level: 78, weeks: 5, desc: "ใช้ pandas และ numpy สำหรับการประมวลผลข้อมูล", resource: "Kaggle Learn" },
      { name: "Statistics", level: 76, weeks: 4, desc: "probability, sampling, hypothesis testing และ confidence", resource: "Khan Academy" },
      { name: "Data Visualization", level: 82, weeks: 3, desc: "เลือก chart ที่สื่อสาร insight ได้ถูกต้องและน่าสนใจ", resource: "Storytelling with Data" },
      { name: "Business Thinking", level: 72, weeks: 3, desc: "แปลงคำถามธุรกิจเป็นคำถามที่ข้อมูลตอบได้", resource: "Case Studies" }
    ]
  },
  {
    id: "bi-analyst",
    name: "BI Analyst",
    th: "นักวิเคราะห์ธุรกิจอัจฉริยะ",
    category: "data",
    branch: "Analytics",
    icon: "chart",
    description: "สร้าง Dashboard และระบบรายงานให้ทีมใช้ตัดสินใจ",
    longDescription: "BI Analyst เชื่อมข้อมูลหลายแหล่งเข้ากับ data model และสร้าง dashboard ที่ทีมงานตามวัดผลได้ด้วยตัวมันเอง งานนี้รวมเทคนิค การออกแบบ และความเข้าใจธุรกิจ",
    salary: "35–72K",
    demand: "สูง",
    demandLevel: 4,
    tags: ["Dashboard", "ธุรกิจ", "Data modeling"],
    personality: ["ชอบ organize", "เข้าใจธุรกิจ", "ชอบทำให้ง่าย"],
    project: "สร้าง Executive Sales Dashboard พร้อม KPI และ drill-down รายภูมิภาค",
    resources: ["Microsoft Learn", "Power BI Docs", "Tableau Public", "dbt Learn"],
    skills: [
      { name: "SQL", level: 86, weeks: 4, desc: "เตรียมข้อมูลและเขียน query สำหรับ model/report", resource: "SQLBolt" },
      { name: "Power BI", level: 90, weeks: 5, desc: "Data model, DAX, report และ publish dashboard", resource: "Microsoft Learn" },
      { name: "Data Modeling", level: 82, weeks: 4, desc: "Star schema, relationships และ dimensional modeling", resource: "dbt Learn" },
      { name: "DAX", level: 78, weeks: 3, desc: "คำนวณ KPI และ measure ที่ถูกต้องและเร็ว", resource: "SQLBI" },
      { name: "ETL", level: 70, weeks: 3, desc: "เชื่อมและ transform ข้อมูลจากหลายระบบ", resource: "Microsoft Learn" },
      { name: "Data Storytelling", level: 80, weeks: 2, desc: "จัดวาง insight ให้ผู้บริหารอ่านแล้วลงมือได้ทันที", resource: "Storytelling with Data" }
    ]
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    th: "นักวิทยาการข้อมูล",
    category: "data",
    branch: "AI",
    icon: "database",
    description: "สร้างโมเดลและทดสอบสมมติฐานเพื่อทำนายอนาคต",
    longDescription: "Data Scientist ทำงานใกล้ statistics และ machine learning ตั้งแต่กำหนดคำถาม ทดลอง feature สร้างโมเดล และประเมินผลให้พร้อมนำไปใช้จริง",
    salary: "45–95K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["Machine Learning", "วิจัย", "คณิตศาสตร์"],
    personality: ["อยากรู้ลึก", "ทดลองได้", "เชื่อตัวเลข"],
    project: "สร้างโมเดลคาดการณ์การเลิกใช้ลูกค้าและอธิบายปัจจัยสำคัญ",
    resources: ["Kaggle Learn", "scikit-learn", "Fast.ai", "StatQuest"],
    skills: [
      { name: "Python", level: 92, weeks: 6, desc: "pandas, numpy และการเขียน data pipeline สำหรับการวิเคราะห์", resource: "Kaggle Learn" },
      { name: "Statistics", level: 88, weeks: 6, desc: "Probability, inference, experiment design และ model interpretation", resource: "StatQuest" },
      { name: "Machine Learning", level: 88, weeks: 8, desc: "Regression, classification, clustering และ model evaluation", resource: "scikit-learn" },
      { name: "Feature Engineering", level: 78, weeks: 4, desc: "สร้างและเลือก feature ที่ช่วยเพิ่มคุณภาพโมเดล", resource: "Kaggle Learn" },
      { name: "Deep Learning", level: 68, weeks: 6, desc: "พื้นฐาน neural network และ framework สำหรับข้อมูลซับซ้อน", resource: "Fast.ai" },
      { name: "Experimentation", level: 74, weeks: 3, desc: "ออกแบบ A/B test และวัดผลให้ถูกวิธี", resource: "Trustworthy Online Experiments" }
    ]
  },
  {
    id: "ai-developer",
    name: "AI Developer",
    th: "นักพัฒนา AI",
    category: "data",
    branch: "AI",
    icon: "sparkles",
    description: "นำโมเดล AI ไปสร้างเป็นผลิตภัณฑ์ที่ใช้งานได้",
    longDescription: "AI Developer เชื่อมโมเดลเข้ากับ application สร้าง API, retrieval pipeline และระบบ monitoring เพื่อให้ AI ทำงานได้น่าเชื่อถือในมือผู้ใช้จริง",
    salary: "45–100K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["LLM", "RAG", "Product"],
    personality: ["ชอบสร้าง", "ทดลองเร็ว", "เข้าใจระบบ"],
    project: "สร้างแชตบอทตอบคำถามจากเอกสาร interne พร้อม citation และ evaluation",
    resources: ["Hugging Face", "LangChain Docs", "OpenAI Cookbook", "MLOps Guide"],
    skills: [
      { name: "Python", level: 90, weeks: 5, desc: "ภาษาเพื่อพัฒนา AI service และ data pipeline", resource: "Python Docs" },
      { name: "Machine Learning", level: 82, weeks: 6, desc: "เข้าใจโมเดล, evaluation และข้อจำกัดก่อนนำไปใช้", resource: "scikit-learn" },
      { name: "LLM Fundamentals", level: 86, weeks: 4, desc: "Tokens, prompting, fine-tuning และการเลือกโมเดลให้เหมาะงาน", resource: "Hugging Face Course" },
      { name: "RAG & Vector DB", level: 82, weeks: 4, desc: "Embedding, chunking, retrieval และ knowledge grounding", resource: "Pinecone Learn" },
      { name: "API Integration", level: 84, weeks: 3, desc: "นำโมเดลเข้ากับ backend และจัดการ latency/fallback", resource: "FastAPI Docs" },
      { name: "AI Evaluation", level: 74, weeks: 3, desc: "วัดคุณภาพคำตอบ ความปลอดภัย และต้นทุนการใช้งาน", resource: "MLOps Guide" },
      { name: "MLOps", level: 64, weeks: 4, desc: "Version, deploy, monitor และดูแลโมเดลใน production", resource: "Made With ML" }
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity Analyst",
    th: "นักวิเคราะห์ความมั่นคงปลอดภัย",
    category: "sec",
    branch: "Security",
    icon: "shield",
    description: "เฝ้าระวังและรับมือภัยคุกคามก่อนกระทบระบบ",
    longDescription: "Cybersecurity Analyst วิเคราะห์ log และ alert ตรวจจับความผิดปกติ ตรวจสอบช่องโหว่ และประสานงาน incident response เพื่อลดความเสี่ยงขององค์กร",
    salary: "35–78K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["เฝ้าระวัง", "Incident", "Risk"],
    personality: ["รุกแบบมีเกณฑ์", "ระมัดระวัง", "อยากปกป้อง"],
    project: "สร้าง lab ตรวจสอบ brute-force attack และเขียน incident report",
    resources: ["TryHackMe", "OWASP", "Microsoft Learn", "CISA"],
    skills: [
      { name: "Networking", level: 86, weeks: 5, desc: "TCP/IP, DNS, HTTP และการอ่าน network traffic", resource: "Cisco Networking" },
      { name: "Linux", level: 80, weeks: 4, desc: "Command line, permissions, process และ system logs", resource: "Linux Journey" },
      { name: "SIEM", level: 78, weeks: 4, desc: "รวบรวม log และสร้าง rule สำหรับตรวจจับภัยคุกคาม", resource: "Microsoft Learn" },
      { name: "Threat Analysis", level: 82, weeks: 4, desc: "วิเคราะห์ indicator, technique และระดับความเสี่ยง", resource: "MITRE ATT&CK" },
      { name: "Incident Response", level: 76, weeks: 4, desc: " containment, investigation, eradication และ recovery", resource: "NIST CSF" },
      { name: "Security Basics", level: 84, weeks: 3, desc: "CIA triad, access control, encryption และ vulnerability", resource: "TryHackMe" }
    ]
  },
  {
    id: "pentester",
    name: "Penetration Tester",
    th: "ผู้ทดสอบเจาะระบบ",
    category: "sec",
    branch: "Security",
    icon: "shield",
    description: "ทดสอบระบบอย่างถูกกฎหมายเพื่อหาช่องโหว่ซ่อนเร้น",
    longDescription: "Penetration Tester จำลองผู้โจมตีภายในขอบเขตที่อนุญาต ตรวจหา weakness และสื่อสารวิธีแก้ไขให้ทีมพัฒนา สามารถป้องกันช่องโหว่ได้",
    salary: "40–90K",
    demand: "สูง",
    demandLevel: 4,
    tags: ["Ethical hacking", "Web security", "Lab"],
    personality: ["ชอบท้าทาย", "อยากเข้าใจลึก", "มีวินัย"],
    project: "ทดสอบเว็บแอปใน lab และสรุปผลพร้อมคำแนะนำการแก้ไข",
    resources: ["TryHackMe", "Hack The Box", "PortSwigger Academy", "OWASP WSTG"],
    skills: [
      { name: "Networking", level: 86, weeks: 5, desc: "ทำความเข้าใจ protocol, service และ network attack surface", resource: "Cisco Networking" },
      { name: "Linux", level: 82, weeks: 4, desc: "ใช้งาน terminal, scripting และเครื่องมือบน Linux", resource: "Linux Journey" },
      { name: "Python", level: 76, weeks: 5, desc: "เขียน script สำหรับ automate tasks และประมวลผลผลลัพธ์", resource: "Python Docs" },
      { name: "Web Security", level: 84, weeks: 5, desc: "OWASP Top 10, injection, access control และ session", resource: "PortSwigger Academy" },
      { name: "Burp Suite", level: 80, weeks: 3, desc: "intercept, modify และทดสอบ HTTP request/response", resource: "PortSwigger Academy" },
      { name: "Reporting", level: 78, weeks: 2, desc: "เขียนข้อเท็จจริง ผลกระทบ และวิธี mitigate ให้ทีมแก้ได้", resource: "OWASP WSTG" }
    ]
  },
  {
    id: "devops",
    name: "DevOps Engineer",
    th: "วิศวกร DevOps",
    category: "sec",
    branch: "Infrastructure",
    icon: "cloud",
    description: "ทำให้ทีม deploy ได้เร็ว ปลอดภัย และทำซ้ำได้",
    longDescription: "DevOps Engineer สร้างระบบ automation สำหรับ build, test, deploy และ monitoring รวมถึงดูแล infrastructure เพื่อให้ software delivery เป็นไปอย่างเสถียร",
    salary: "45–95K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["Automation", "CI/CD", "Cloud"],
    personality: ["ชอบ optimize", "มองเห็นทั้งระบบ", "ชอบ automate"],
    project: "สร้าง CI/CD pipeline สำหรับแอป container พร้อม health check และ rollback",
    resources: ["Docker Docs", "Kubernetes Docs", "Terraform Learn", "GitHub Actions"],
    skills: [
      { name: "Linux", level: 86, weeks: 5, desc: "ระบบปฏิบัติการ, shell scripting และการดูแล server", resource: "Linux Journey" },
      { name: "Docker", level: 86, weeks: 4, desc: "สร้าง image, container networking และ volume", resource: "Docker Docs" },
      { name: "Kubernetes", level: 78, weeks: 6, desc: "Deploy, scale และดูแล application บน cluster", resource: "Kubernetes Docs" },
      { name: "CI/CD", level: 86, weeks: 4, desc: "ออกแบบ pipeline ที่ทดสอบและ deploy ได้อัตโนมัติ", resource: "GitHub Actions" },
      { name: "Terraform", level: 76, weeks: 4, desc: "จัดการ infrastructure as code อย่างมี version control", resource: "Terraform Learn" },
      { name: "Monitoring", level: 80, weeks: 3, desc: "Metrics, logs, alerts และ SLO เพื่อดูสุขภาพระบบ", resource: "Prometheus Docs" },
      { name: "Cloud", level: 74, weeks: 4, desc: "ใช้งาน managed services และ security บน cloud", resource: "AWS Skill Builder" }
    ]
  },
  {
    id: "cloud",
    name: "Cloud Engineer",
    th: "วิศวกรคลาวด์",
    category: "sec",
    branch: "Infrastructure",
    icon: "cloud",
    description: "ออกแบบระบบคลาวด์ที่ยืดหยุ่น ปลอดภัย และคุ้มค่า",
    longDescription: "Cloud Engineer ออกแบบ architecture, migrate workload และจัดการ cloud resource ให้รองรับผู้ใช้ พร้อมใส่เกณฑ์ security, reliability และ cost optimization",
    salary: "42–92K",
    demand: "สูงมาก",
    demandLevel: 5,
    tags: ["Cloud", "Architecture", "Reliability"],
    personality: ["มองภาพกว้าง", "ชอบออกแบบระบบ", "ใส่ใจคุณภาพ"],
    project: "ออกแบบเว็บแอปบนคลาวด์แบบ multi-zone พร้อม backup และ cost alert",
    resources: ["AWS Skill Builder", "Microsoft Learn", "Google Cloud Skills", "Terraform Learn"],
    skills: [
      { name: "Networking", level: 84, weeks: 4, desc: "VPC, subnet, routing, DNS และ load balancing", resource: "AWS Docs" },
      { name: "Linux", level: 80, weeks: 4, desc: "ดูแล instance, service และ system configuration", resource: "Linux Journey" },
      { name: "AWS", level: 86, weeks: 6, desc: "Compute, storage, database และ managed services", resource: "AWS Skill Builder" },
      { name: "Azure / GCP", level: 66, weeks: 4, desc: "เปรียบเทียบและใช้งาน cloud provider รองมือ", resource: "Microsoft Learn" },
      { name: "Infrastructure as Code", level: 80, weeks: 4, desc: "จัดเตรียมและดูแล cloud resource ด้วย Terraform", resource: "Terraform Learn" },
      { name: "Cloud Security", level: 78, weeks: 4, desc: "IAM, encryption, network policy และ compliance", resource: "AWS Security" },
      { name: "Cost Optimization", level: 72, weeks: 3, desc: "ปรับขนาดทรัพยากร จัด lifecycle ของ storage และวัดค่าใช้จ่าย", resource: "AWS Cost Management" }
    ]
  }
];

const CAREERS = Object.fromEntries(CAREER_LIST.map(career => [career.id, career]));

const TREE_INDEX = {};
const TREE_NODES = [];
const TREE_LEAVES = [];

function indexTree(node, parent = null, level = 0, path = []) {
  const currentPath = [...path, node];
  const item = { node, parent, level, path: currentPath };
  TREE_INDEX[node.id] = item;
  TREE_NODES.push(item);
  if (!node.children || node.children.length === 0) {
    TREE_LEAVES.push(item);
  } else {
    node.children.forEach(child => indexTree(child, node, level + 1, currentPath));
  }
  return item;
}

indexTree(TREE);

const FEATURED_CAREERS = ["frontend", "data-scientist", "cybersecurity", "ai-developer", "devops", "data-analyst"];

function getCareerPath(careerId) {
  const item = TREE_INDEX[careerId];
  return item ? item.path.map(node => node.id) : [];
}

function getCategory(categoryKey) {
  return CATEGORIES[categoryKey] || CATEGORIES.dev;
}

function formatWeeks(weeks) {
  if (weeks < 8) return `${weeks} สัปดาห์`;
  const months = Math.round(weeks / 4.33);
  return `${months} เดือน`;
}
