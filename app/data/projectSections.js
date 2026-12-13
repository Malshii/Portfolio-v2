export const techIconMap = {
  reactjs: "https://cdn-icons-png.flaticon.com/512/875/875209.png",
  redux:
    "https://cdn.iconscout.com/icon/free/png-256/free-redux-logo-icon-svg-download-png-3030243.png",
  python:
    "https://cdn3.iconfinder.com/data/icons/logos-and-brands-adobe/512/267_Python-512.png",
  mysql: "https://img.icons8.com/fluency/256/mysql-logo.png",
  bootstrap:
    "https://getbootstrap.com/docs/5.3/assets/brand/bootstrap-logo-shadow.png",
  "spring boot": "https://img.icons8.com/color/48/000000/spring-logo.png",
  php: "https://img.icons8.com/offices/256/php-logo.png",
  "soap api": "https://img.icons8.com/fluency/96/api-settings.png",
  git: "https://cdn-icons-png.flaticon.com/512/6878/6878120.png",
  "microsoft azure":
    "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg",
  "node.js": "https://img.icons8.com/color/48/000000/nodejs.png",
  nodejs: "https://img.icons8.com/color/48/000000/nodejs.png",
  flutter: "https://img.icons8.com/color/48/000000/flutter.png",
  materialui: "https://cdn.worldvectorlogo.com/logos/material-ui-1.svg",
  "material ui": "https://cdn.worldvectorlogo.com/logos/material-ui-1.svg",
  aws: "https://img.icons8.com/color/48/000000/amazon-web-services.png",
  tensorflow:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Tensorflow_logo.svg/1280px-Tensorflow_logo.svg.png",
  streamlit:
    "https://images.seeklogo.com/logo-png/44/2/streamlit-logo-png_seeklogo-441815.png",
  flask: "https://cdn.worldvectorlogo.com/logos/flask.svg",
  colab:
    "https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg",
  "vs code": "https://cdn.worldvectorlogo.com/logos/visual-studio-code-1.svg",
  material: "https://cdn.worldvectorlogo.com/logos/material-ui-1.svg",
  firebase: "https://img.icons8.com/color/48/000000/firebase.png",
  nextjs: "https://www.svgrepo.com/show/354113/nextjs-icon.svg",
  react: "https://cdn-icons-png.flaticon.com/512/875/875209.png",
  "redux toolkit":
    "https://cdn.iconscout.com/icon/free/png-256/free-redux-logo-icon-svg-download-png-3030243.png",
  typescript: "https://img.icons8.com/color/48/000000/typescript.png",
  netlify: "https://img.icons8.com/color/48/000000/netlify.png",
  wordpress: "https://cdn-icons-png.flaticon.com/512/174/174881.png",
  jquery: "https://img.icons8.com/color/48/000000/jquery.png",
  javascript: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
  html5: "https://cdn-icons-png.flaticon.com/512/1051/1051277.png",
  css3: "https://cdn-icons-png.flaticon.com/512/5815/5815166.png",
  elementor: "https://img.icons8.com/color/48/000000/elementor.png",
};

export const projectSections = [
  {
    heading: "Research Experience",
    projects: [
      {
        id: "breast-cancer-classification",
        image: "/projects/breast-cancer-classification.jpg",
        title:
          "Breast Cancer Classification with Localization and Subtype Identification (Final Year Project) (Group) | Apr 2023 - Aug 2024",
        details: [
          "Technologies: Python, Tensorflow, Scikit-learn, Streamlit, Flask, ReactJS, MaterialUI, GIT, AWS, Colab, VS code",
          "To achieve accurate and unified breast cancer classification across various imaging modalities [Ultrasound, Mammogram, MRI, Histopathalogy].",
        ],
        nested: {
          label: "Key Contributions",
          points: [
            "Contribute to ultrasound image modality.",
            "Successfully combined five breast ultrasound datasets to overcome limitations of small dataset sizes.",
            "Employed various CNN architectures, transfer learning techniques, and ensemble models for robust model development.",
            "Achieved 96.5% classification accuracy and 91.14% subtype identification accuracy on ultrasound data; the overall system reached 97.45% classification and 94.58% subtype accuracy.",
            "Selected for presentation at the Undergraduate Research Showcase, UoM Research Week 2024.",
            "Developed a comprehensive web-based diagnosis tool capable of classification, localization, and diagnosis identification in breast cancer imaging.",
            "Innovated a novel approach in subtype identification and localization for breast cancer.",
          ],
        },
      },
    ],
  },
  {
    heading: "Projects",
    subHeading: "Industry Projects",
    projects: [
      {
        id: "tender-automation",
        image: "/projects/tender-automation.jpg",
        title: "Tender Automation System | Jan 2026 - Present",
        org: "GDC Consultants Ltd.",
        details: [
          "Built a web system that automates tender preparation, with role-based access and automated document generation, cutting preparation time by 90%",
          "Built an AI tender summary feature (Gemini API, pypdf) that extracts five key fields from uploaded PDFs, with provider-agnostic LLM configuration and \"please verify\" checks on the results",
          "Implemented dual authentication: JWT plus Microsoft Entra ID SSO (MSAL), with JWKS token verification and automatic user provisioning",
          "Added file validation, clear error handling, privacy-safe logging, and secure document storage in Azure Blob Storage",
          "Built dynamic search and filtering and Redux state management, and set up GitHub Actions CI/CD to Azure",
          "Technologies: React, Redux Toolkit, Python (Flask), Gemini API, pypdf, MySQL, Microsoft Azure (Blob Storage, Entra ID)",
        ],
      },      
      {
        id: "gdc-properties",
        image: "/projects/gdc-properties.jpg",
        title: "GDC Properties Platform | Feb 2026 - Present",
        org: "GDC Consultants Ltd.",
        details: [
          "Developed a full-stack property management system supporting tenants, landlords, and administrators",
          "Implemented authentication, role-based dashboards, and property listing management",
          "Built property search, booking system, and rental application workflows",
          "Integrated Stripe and Xero for payment processing, rental appraisal workflows (with admin assessment and PDF reports), and financial reporting",
          "Applied Redux and Redux-Saga for centralized state management across complex user modules",
          "Set up CI/CD pipelines with GitHub Actions for automated deployment to Azure",
          "Implemented unit and integration tests (Jest, React Testing Library) for critical modules, including authentication, payments, and state management",
          "Technologies: ReactJS, Redux, Redux-Saga, Node.js, Express, MySQL (Sequelize), Stripe, Xero API, Jest, React Testing Library, Microsoft Azure (Blob Storage, Static Web Apps, App Service), GitHub Actions, Git",
        ],
      },      
      {
        id: "projex-system",
        image: "/projects/projex-system.jpg",
        title: "Projex System | 2025",
        org: "GDC Consultants Ltd.",
        details: [
          "Contributed to frontend development and backend API integration for the Projex system",
          "Developed responsive and reusable UI components using ReactJS",
          "Integrated frontend with backend services using REST APIs (Python-based backend)",
          "Handled dynamic data interaction and UI updates for system functionality",
          "Utilized Redux for efficient state management and seamless UI updates",
          "Technologies: ReactJS, Redux, Python, MySQL, Microsoft Azure, Git",
        ],
      },
      {
        id: "waikato-coats",
        title: "Waikato Coats – Business Website | Oct 2026",
        org: "GDC Consultants Ltd.",
        image: "/projects/waikato-coats.jpg",
        liveLabel: "waikatocoats.co.nz",
        liveUrl: "https://waikatocoats.co.nz",
        details: [
          "Built a custom client website in Next.js (App Router) and TypeScript, using SSR/SSG for fast loads and SEO",
          "Deployed on Netlify",
          "Enforced ESLint/Prettier standards and documented setup and structure in a README",
          "Technologies: Next.js, TypeScript, React, Netlify",
        ],
      },
      {
        id: "peak-pro",
        title: "Peak Pro – Business Website | Oct 2025",
        org: "GDC Consultants Ltd.",
        image: "/projects/peak-pro.jpg",
        liveLabel: "peakpro.co.nz",
        liveUrl: "https://peakpro.co.nz",
        details: [
          "Developed and deployed a production-ready client-facing website for Peak Pro, a project management firm based in Waikato, New Zealand",
          "Built responsive service, about, and project showcase pages, including a dynamic project gallery and contact form integration",
          "Technologies: WordPress, Elementor, Hostinger (deployment), PHP, HTML5, CSS3, JavaScript, jQuery",
        ],
      },
    ],
  },
  {
    subHeading: "Key Projects",
    projects: [
      {
        title: "Seguros Mobile application | 2023 (Group)",
        details: [
          "Platform to manage insurance policies",
          "Contributed to the development of mobile and web applications, including the activation of the recurring charges screen and integration of APIs on the payment card screen.",
          "Technologies: Flutter, ReactJS, MaterialUI, SOAP API, Git, AWS",
        ],
      },
      {
        title: "Clinical Management System | 2021 - 2022 (Group)",
        liveLabel: "chamal-medicare",
        details: [
          "Developed a full-stack clinical system to streamline workflows and improve service efficiency",
          "Implemented user registration, authentication, and password management (bcrypt, formik)",
          "Built lab report generation and data visualization features (Chart.js)",
          "Integrated email and SMS notification systems (Nodemailer)",
          "Improved system efficiency and reduced manual workload in clinical operations",
          "Technologies: ReactJS, Material UI, Node.js, MongoDB, Netlify, Heroku, Git",
        ],
      },
      {
        title:
          "Web-Based Human Resource Portal for AIESEC in Sri Lanka | 2020 - 2021 (Group)",
        liveLabel: "aiesec-village.web.app",
        liveUrl: "https://aiesec-village.web.app",
        details: [
          "Developed a responsive HR portal with features including profiles, blog system, and live dashboards",
          "Built frontend components and enhanced user experience using ReactJS",
          "Collaborated in a team-based environment following Agile practices",
          "Technologies: ReactJS, Material UI, Firebase, Git",
        ],
      },
    ],
  },
  {
    subHeading: "Additional Projects",
    projects: [
      {
        title: "PawprintID | Dec 2022 - Jun 2023",
        details: [
          "Created a platform to easily store and share pets' medical history whenever needed.",
          "Contributed to the development of websites including the home page, CMS admin panels for resources and contact us pages.",
          "Developed both web and mobile applications including surgery and treatment screens and the view data condition screen.",
          "Technologies: ReactJS, Bootstrap, Flutter, MySQL, Node.js, Express, Git, AWS",
        ],
      },
      {
        title: "iRQ Mobile Application | 2023",
        details: [
          "Comprehensive wellness and HR management platform.",
          "Contributed to the development of multiple screens, including home, team, and risk prevention screens.",
          "Technologies: Flutter",
        ],
      },
      {
        title: "Grocery Mobile Application | 2023",
        details: [
          "User-friendly app to streamline grocery shopping.",
          "Developed the \"view grocery store(s)\" screen for a seamless user experience in accessing store options.",
          "Technologies: Flutter",
        ],
      },
      {
        title: "Sortifyd Mobile Application | 2023",
        details: [
          "App designed to help organize family activities and tasks.",
          "Developed key functionality including login, registration, and password management screens.",
          "Technologies: Flutter",
        ],
      },
      {
        title: "Employee Management System | 2022",
        details: [
          "Purpose: Management of employees within an organization.",
          "Specifically designed for use by organizational managers.",
          "Authentication: Secure login with username and password.",
          "Features developed: [Create, View, Edit, and Delete of employees, managers and departments]",
          "Technologies: Spring Boot, MySQL",
        ],
      },
      {
        title: "Inventory Management System | 2021 - 2022",
        details: [
          "This system only has an admin section. The admin section is where all product editing, updating, and management take place.",
          "This system's design is straightforward so that the user encounters no difficulties while working on it.",
          "Technologies: PHP, MySQL",
        ],
      },
    ],
  },
];
