export const personalInfo = {
  name: "Tejas Patil",
  shortName: "Tejas",
  role: "IT Engineering Student | Aspiring Software Developer | Machine Learning Enthusiast",
  headline: "IT Engineering Student & Aspiring Software Developer",
  tagline: "Building practical digital solutions through code, creativity and continuous learning.",
  location: "India",
  email: "tejaspatil1845@gmail.com",
  github: "https://github.com/cyberwiser21",
  linkedin: "https://www.linkedin.com/in/tejas-patil-542032326?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  statusBadge: "Open to Software & ML Internships",
  avatarUrl: "/Tejas_Patil.jpeg"
};

export const aboutMe = {
  intro: [
    "I am an Information Technology engineering student passionate about software development, Artificial Intelligence, Machine Learning, and problem-solving.",
    "I genuinely enjoy building practical projects, experimenting with emerging technologies, and continuously pushing myself to level up my technical capabilities. My approach is grounded in curiosity, attention to detail, and creating reliable, well-structured digital solutions.",
    "Currently, I am looking for internship opportunities and beginner-friendly freelance projects where I can contribute actively, solve meaningful problems, and continue learning alongside experienced engineers."
  ],
  education: [
    {
      degree: "Bachelor of Engineering (B.E.) in Information Technology",
      institution: "Engineering College / University",
      location: "India",
      status: "Undergraduate Student (In Progress)",
      highlights: "Core coursework in Data Structures, Database Management Systems, Software Engineering, and Machine Learning fundamentals."
    }
  ],
  philosophy: [
    {
      title: "Practical Problem Solving",
      desc: "Focusing on writing clean code that solves real problems efficiently and reliably."
    },
    {
      title: "Continuous Learning",
      desc: "Actively studying modern tools, reading technical documentation, and building hands-on projects."
    },
    {
      title: "Transparent & Honest",
      desc: "Clear about my current skill level and enthusiastic about learning what I don't know yet."
    }
  ]
};

export const skillCategories = [
  {
    category: "Programming Languages",
    description: "Core languages used for problem-solving, algorithms, and logic.",
    skills: ["Python", "JavaScript", "SQL"]
  },
  {
    category: "Frontend Development",
    description: "Building responsive, user-friendly, and accessible interfaces.",
    skills: ["HTML", "CSS", "React.js"]
  },
  {
    category: "Machine Learning & AI",
    description: "Exploring deep learning architectures and predictive modeling.",
    skills: ["Machine Learning", "Deep Learning", "ResNet50", "Scikit-learn"]
  },
  {
    category: "Databases & Tools",
    description: "Data storage, version control, and development environments.",
    skills: ["MySQL", "Git", "GitHub", "VS Code", "Streamlit"]
  }
];

export const projects = [
  {
    id: "ecg-arrhythmia-classification",
    title: "ECG-Based Arrhythmia Classification",
    badge: "ResNet50 Architecture",
    category: "Machine Learning & AI",
    visualType: "ecg",
    role: "Academic Researcher & Deep Learning Developer",
    timeline: "Academic Semester Exploration",
    problemSummary: "Manual ECG waveform inspection is slow and error-prone across noisy, high-variance heartbeat recordings.",
    outcomeSummary: "Trained a ResNet50 model on MIT-BIH records achieving stable convergence across heartbeat categories (academic exploration).",
    shortDescription: "Developed an academic machine learning project using a ResNet50-based deep learning architecture to classify ECG heartbeat categories from the MIT-BIH Arrhythmia dataset.",
    detailedDescription: "Explored deep learning applications in biomedical signal analysis by implementing a ResNet50 convolutional neural network architecture. The model was trained and evaluated on ECG heartbeat records from the benchmark MIT-BIH Arrhythmia dataset to classify distinct heartbeat categories. (Note: Developed strictly as an academic exploration project, not as a clinically validated diagnostic system.)",
    problem: "Manual interpretation of Electrocardiogram (ECG) heartbeat recordings is time-consuming and requires specialized cardiological expertise. Detecting subtle irregular heartbeats (arrhythmias) through automated neural architectures presents an interesting academic challenge due to signal noise, baseline wander, and patient-specific waveform variance in biomedical datasets.",
    tools: ["Python", "TensorFlow", "Keras", "ResNet50", "NumPy", "Matplotlib", "PhysioNet WFDB"],
    technologies: ["Python", "TensorFlow", "ResNet50", "Deep Learning"],
    process: [
      {
        step: "Dataset Ingestion & Extraction",
        detail: "Utilized records from the benchmark MIT-BIH Arrhythmia dataset containing annotated two-channel ambulatory ECG signal leads."
      },
      {
        step: "Signal Denoising & Heartbeat Segmentation",
        detail: "Preprocessed electrical signal waveforms to mitigate high-frequency noise and baseline wander, segmenting continuous recording leads into individual heartbeat windows centered around R-peaks."
      },
      {
        step: "Residual Architecture Adaptation",
        detail: "Adapted the deep residual network architecture (ResNet50) for signal representations, leveraging identity shortcut connections to maintain gradient flow across deep convolutional layers."
      },
      {
        step: "Model Training & Evaluation",
        detail: "Trained across heartbeat categories using categorical cross-entropy loss, Adam optimization, and validation partitions to track classification accuracy."
      }
    ],
    results: "The trained ResNet50 model successfully achieved stable loss convergence on the MIT-BIH heartbeat dataset, illustrating the feasibility of residual neural networks for automated waveform feature extraction. (Important note: This was developed purely as an academic exploration into neural network architectures for signal processing, and is not a clinically validated or certified medical diagnostic tool.)",
    githubUrl: "https://github.com/cyberwiser21/ECG",
    liveUrl: null,
    featured: true,
    highlights: [
      "Trained on the benchmark MIT-BIH Arrhythmia dataset",
      "Leveraged ResNet50 deep residual learning architecture",
      "Explored multi-category ECG heartbeat classification"
    ]
  },
  {
    id: "post-meal-blood-glucose-prediction",
    title: "Post-Meal Blood Glucose Prediction",
    badge: "Predictive Regression",
    category: "Machine Learning & AI",
    visualType: "regression",
    role: "Machine Learning Developer & Data Analyst",
    timeline: "Research & Exploration Project",
    problemSummary: "Post-meal glucose levels vary non-linearly with macronutrients, medication timing, and patient biometrics.",
    outcomeSummary: "Benchmarked Random Forest, Gradient Boosting & SVR with k-fold CV; ensemble trees showed highest stability.",
    shortDescription: "Developed an experimental machine learning model to predict post-meal blood glucose levels using patient-related, medication-related, and nutritional features.",
    detailedDescription: "An experimental regression project designed to forecast post-meal glycemic response. Analyzed multidimensional feature sets including nutritional intake, medication records, and individual patient parameters to train and compare predictive algorithms including Random Forest, Gradient Boosting, and Support Vector Regression.",
    problem: "Postprandial (post-meal) blood glucose levels fluctuate dynamically based on complex interactions between dietary macronutrients, physical activity, medication timing, and individual metabolic parameters. The objective was to investigate whether classical supervised regression models could predict glycemic peaks from multi-factorial tabular inputs.",
    tools: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    process: [
      {
        step: "Data Collation & Cleansing",
        detail: "Synthesized tabular patient records encompassing nutritional macronutrient values (carbohydrates, fats, proteins), medication/insulin dosage timestamps, and biometric features."
      },
      {
        step: "Feature Engineering & Correlation",
        detail: "Computed rolling averages, temporal lag features between meal intake and glucose measurement, and normalized numeric variables using standard scaling."
      },
      {
        step: "Model Benchmarking",
        detail: "Trained and evaluated multiple regression algorithms including Random Forest Regressor, Gradient Boosting Regressor, and Support Vector Regression (SVR)."
      },
      {
        step: "Hyperparameter Optimization",
        detail: "Tuned tree depths, estimator counts, and regularization parameters using k-fold cross-validation to minimize Mean Absolute Error (MAE) and Root Mean Squared Error (RMSE)."
      }
    ],
    results: "Ensemble tree-based algorithms (Random Forest and Gradient Boosting) demonstrated superior predictive stability over single models by capturing non-linear feature interactions between meal macronutrients and time-lag factors, yielding consistent evaluation metrics across test partitions.",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    highlights: [
      "Explored Random Forest, Gradient Boosting, and Support Vector Regression (SVR)",
      "Processed patient, dietary, and medication feature correlations",
      "Compared regression metrics for predictive consistency"
    ]
  },
  {
    id: "college-complaint-management-system",
    title: "College Complaint Management System",
    badge: "PHP & MySQL Portal",
    category: "Web & Database Systems",
    visualType: "database",
    role: "Full-Stack & Database Developer",
    timeline: "Academic Web & DBMS Project",
    problemSummary: "Manual or fragmented campus complaint tracking leaves students without visibility and slows down administrative resolution.",
    outcomeSummary: "Built a role-based PHP & MySQL portal with Student/Admin dashboards, live status tracking, and prepared SQL queries.",
    shortDescription: "Developed a full-stack web application using PHP and MySQL that enables college students to submit and track complaints while allowing administrators to filter and update resolution statuses.",
    detailedDescription: "A centralized, role-based campus grievance management portal built with PHP and MySQL (college_complaint_system). Features session-authenticated Student and Admin gateways, normalized relational tables (students, admin, complaints), prepared SQL statements to prevent SQL injection, and real-time status tracking across Pending, In Progress, and Resolved states.",
    problem: "Managing student complaints manually across campus departments often leads to lost requests, poor progress visibility, and slow administrative follow-ups. A structured web portal was needed so students can submit categorized complaints and track resolution status while admins triage tickets from one dashboard.",
    tools: ["PHP", "MySQL", "HTML5", "CSS3", "mysqli Prepared Statements", "Python (db_check.py)"],
    technologies: ["PHP", "MySQL", "SQL", "HTML", "CSS"],
    process: [
      {
        step: "Relational Database Design",
        detail: "Designed the college_complaint_system MySQL schema (Database.sql) with students, admin, and complaints tables linked via foreign keys and ENUM status tracking ('Pending', 'In Progress', 'Resolved')."
      },
      {
        step: "Role-Based Authentication & Sessions",
        detail: "Implemented separate registration and login flows for students and administrators with PHP session guards and hashed admin passwords."
      },
      {
        step: "Student & Admin Dashboards",
        detail: "Built student_dashboard.php with Total/Pending/Resolved stat cards alongside view_complaints.php for admins to filter by status and update resolution state via update_status.php."
      },
      {
        step: "SQL Security & DB Diagnostics",
        detail: "Used parameterized mysqli prepared statements across all database handlers and added a Python mysql.connector verification script (db_check.py)."
      }
    ],
    results: "Delivered an end-to-end campus complaint workflow supporting student onboarding, categorized ticket submission, status-based admin filtering, and real-time Pending, In Progress, and Resolved updates backed by MySQL.",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    highlights: [
      "Role-based Student & Admin portals with PHP session guards",
      "Normalized MySQL schema with foreign keys & prepared statements",
      "Live status filtering and tracking (Pending, In Progress, Resolved)"
    ]
  }
];

export const services = [
  {
    id: "python-automation",
    title: "Basic Python Programming & Automation",
    description: "Developing custom automation scripts, file batch processing, web scraping tasks, and data manipulation utilities to automate repetitive workflows.",
    skills: ["Python", "Scripting", "Automation"],
    suitableFor: "Small automation tasks, batch file processing, scripting"
  },
  {
    id: "sql-databases",
    title: "SQL Queries & Database Tasks",
    description: "Writing and optimizing SQL queries, creating relational database schemas, filtering dataset records, and managing MySQL database tables.",
    skills: ["SQL", "MySQL", "Database Design"],
    suitableFor: "Query creation, database restructuring, basic data retrieval"
  },
  {
    id: "frontend-react",
    title: "Simple React & Frontend Development",
    description: "Building clean, mobile-responsive user interfaces, interactive landing pages, and component-based frontend web pages using React.js, HTML, and CSS.",
    skills: ["React.js", "HTML5", "CSS3", "JavaScript"],
    suitableFor: "Personal sites, portfolio pages, responsive UI components"
  },
  {
    id: "streamlit-dashboards",
    title: "Streamlit Dashboard Development",
    description: "Building interactive, clean web dashboards and rapid application prototypes for machine learning demos and data exploration using Python and Streamlit.",
    skills: ["Streamlit", "Python", "Data Visualization"],
    suitableFor: "ML model showcases, exploratory data dashboards, prototypes"
  },
  {
    id: "docs-formatting",
    title: "PowerPoint & Technical Documentation Formatting",
    description: "Formatting technical reports, student project documentation, project summaries, and creating clean, professional PowerPoint slide presentations.",
    skills: ["Technical Writing", "PowerPoint", "Documentation"],
    suitableFor: "Academic project presentations, structured reports, slides"
  }
];
