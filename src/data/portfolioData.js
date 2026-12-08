export const personalInfo = {
  name: "Tejas Patil",
  shortName: "Tejas",
  role: "IT Engineering Student | Aspiring Software Developer | Machine Learning Enthusiast",
  headline: "Building Intelligent Solutions Through Code.",
  tagline:
    "An Information Technology engineering student passionate about software development, artificial intelligence, machine learning, and creating practical technology-driven solutions.",
  location: "India",
  email: "tejaspatil1845@gmail.com",
  github: "https://github.com/cyberwiser21",
  linkedin: "https://www.linkedin.com/in/tejas-patil-542032326/",

  avatarUrl: "/Tejas_Patil.jpeg",
  resumeUrl: "/resume.pdf"
};

export const aboutMe = {
  intro: [
    "I am an Information Technology engineering student with a strong interest in software development, artificial intelligence, machine learning, deep learning, and modern web development.",
    "I enjoy turning ideas into practical, reliable software—from training deep neural networks and predictive regression models in Python to building structured database-backed web applications and clean user interfaces.",
    "Driven by curiosity and continuous learning, I am currently focused on strengthening my problem-solving foundations and seeking internship opportunities or collaborative engineering projects where I can contribute and grow."
  ],
  interests: [
    "Software Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Web Development",
    "Problem-Solving"
  ],
  education: [
    {
      id: "B-Tech-IT",
      degree: "Bachelor of Technology (B-Tech) in Information Technology",
      institution: "SVKM Institute Of Technology, Dhule",
      location: "India",
      duration: "2023 – 2027",
      status: "Undergraduate Student",
      highlights:
        "Core academic coursework covering Data Structures & Algorithms, Database Management Systems (MySQL), Web Technologies, Object-Oriented Programming, and Machine Learning fundamentals."
    }
  ],
  philosophy: [
    {
      title: "Practical Engineering",
      desc: "Focused on writing clean, maintainable code that solves real-world problems reliably."
    },
    {
      title: "Applied AI & Data",
      desc: "Exploring how machine learning and deep learning models translate data into actionable insights."
    },
    {
      title: "Continuous Growth",
      desc: "Committed to honest self-assessment, steady learning, and mastering core computer science fundamentals."
    }
  ]
};

export const skillCategories = [
  {
    category: "Programming Languages",
    icon: "code",
    description: "Core languages used for algorithms, scripting, backend logic, and system fundamentals.",
    skills: ["Python", "C", "C++", "PHP", "JavaScript"]
  },
  {
    category: "Web Development",
    icon: "web",
    description: "Building responsive interfaces, semantic markup, and interactive web applications.",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    category: "Database",
    icon: "database",
    description: "Relational schema design, structured queries, and normalized data management.",
    skills: ["MySQL"]
  },
  {
    category: "AI and Machine Learning",
    icon: "ai",
    description: "Developing neural network classifiers and supervised regression models.",
    skills: ["Machine Learning", "Deep Learning", "TensorFlow", "Scikit-learn", "ResNet50"]
  },
  {
    category: "Tools and Platforms",
    icon: "tools",
    description: "Version control, experimentation notebooks, IDE workflows, and ML app prototyping.",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Streamlit"]
  }
];

export const projects = [
  {
    id: "ecg-arrhythmia-classification",
    title: "Cardiovascular Disease Detection Using ECG Images",
    badge: "Deep Learning • ResNet50",
    category: "AI & Deep Learning",
    visualType: "ecg",
    role: "Deep Learning Developer (Academic Project)",
    timeline: "Academic Exploration",
    problemSummary:
      "Automated classification of ECG heartbeat signal images across distinct beat categories requires deep feature extraction tolerant to waveform noise.",
    outcomeSummary:
      "Implemented a ResNet50-based deep learning image classifier in TensorFlow/Keras to categorize ECG beat patterns from benchmark recordings.",
    shortDescription:
      "A deep learning-based ECG image classification project using a ResNet50 architecture to classify ECG beat categories.",
    detailedDescription:
      "An academic deep learning project exploring automated ECG beat classification using convolutional neural networks. A ResNet50 architecture was implemented with TensorFlow and Keras to classify ECG heartbeat image categories. (Note: Focused strictly on ECG beat category classification as an academic exploration, not a clinically validated diagnostic system for all cardiovascular diseases.)",
    problem:
      "Interpreting Electrocardiogram (ECG) waveforms manually requires specialized expertise and becomes challenging at scale. The goal of this academic project was to explore how residual convolutional architectures (ResNet50) classify visual ECG beat categories.",
    tools: ["Python", "Deep Learning", "TensorFlow", "Keras", "ResNet50"],
    technologies: ["Python", "Deep Learning", "TensorFlow", "Keras", "ResNet50"],
    process: [
      {
        step: "ECG Image Preparation",
        detail: "Prepared and standardized ECG heartbeat visual samples across target beat categories for convolutional model input."
      },
      {
        step: "ResNet50 Model Setup",
        detail: "Configured a ResNet50 residual convolutional neural network in TensorFlow and Keras to extract hierarchical waveform features."
      },
      {
        step: "Training & Beat Category Classification",
        detail: "Trained the classifier across ECG heartbeat categories using categorical cross-entropy loss and evaluated predictions on validation splits."
      }
    ],
    results:
      "Successfully demonstrated automated classification across distinct ECG beat categories using a ResNet50 deep learning pipeline. Scoped strictly as an academic ECG beat classification study rather than a clinical tool covering all cardiovascular conditions.",
    githubUrl: "https://github.com/cyberwiser21/ECG",
    liveUrl: null,
    featured: true,
    highlights: [
      "Built using Python, TensorFlow, Keras, and ResNet50",
      "Classifies ECG beat categories from ECG image representations",
      "Academic exploration into residual neural networks for biomedical signals"
    ]
  },
  {
    id: "college-complaint-management-system",
    title: "Complaint Management System",
    badge: "Web & Database Portal",
    category: "Web Development",
    visualType: "database",
    role: "Full-Stack & Database Developer",
    timeline: "Academic Web & DBMS Project",
    problemSummary:
      "Paper-based or fragmented student grievance handling lacks visibility and slows down administrative tracking.",
    outcomeSummary:
      "Built a role-based web portal with PHP and MySQL enabling student registration, complaint submission, and admin status resolution.",
    shortDescription:
      "A web-based complaint management system that allows students to register, log in, submit complaints, and track their resolution through an administrative interface.",
    detailedDescription:
      "A structured web-based complaint management system built with PHP, MySQL, HTML, CSS, and JavaScript. Students can create accounts, log in securely, file categorized complaints, and monitor status progress while administrators review and update resolution statuses from a dedicated management interface.",
    problem:
      "Manual complaint handling makes it difficult for students to check whether their issue is being addressed and creates bottlenecks for administrators managing submissions across departments.",
    tools: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    process: [
      {
        step: "MySQL Database Schema",
        detail: "Designed relational tables for students, administrators, and complaints with structured status tracking."
      },
      {
        step: "Authentication & Role Access",
        detail: "Implemented student registration, login sessions, and separate administrative access workflows."
      },
      {
        step: "Submission & Resolution Dashboard",
        detail: "Developed student complaint submission views alongside an admin interface to filter issues and update resolution status."
      }
    ],
    results:
      "Delivered an organized end-to-end complaint workflow connecting student submissions directly to administrative review and live status tracking.",
    githubUrl: "https://github.com/cyberwiser21/complaint-management-system",
    liveUrl: null,
    featured: true,
    highlights: [
      "Student registration, authentication, and complaint submission flows",
      "Administrative interface to review complaints and update resolution status",
      "Relational MySQL backend paired with PHP, HTML, CSS, and JavaScript"
    ]
  },
  {
    id: "post-meal-blood-glucose-prediction",
    title: "Blood Glucose Prediction System",
    badge: "Machine Learning • SVR",
    category: "AI & Deep Learning",
    visualType: "regression",
    role: "Machine Learning Developer",
    timeline: "ML Exploration Project",
    problemSummary:
      "Post-meal blood glucose response fluctuates non-linearly based on nutritional, medication, and individual input features.",
    outcomeSummary:
      "Developed a regression pipeline using Support Vector Regression (SVR), Pandas, and Scikit-learn with an interactive Streamlit interface.",
    shortDescription:
      "A machine learning-based system designed to predict post-meal blood glucose levels using relevant input features.",
    detailedDescription:
      "A machine learning regression system engineered to estimate post-meal blood glucose levels from relevant nutritional, patient, and medication features. Built using Pandas and Scikit-learn with Support Vector Regression (SVR), paired with an interactive Streamlit interface for entering input parameters.",
    problem:
      "Post-meal glycemic levels depend on multiple interacting variables such as dietary intake and patient-specific factors, making supervised regression modeling a practical way to explore prediction workflows.",
    tools: ["Python", "Machine Learning", "Support Vector Regression", "Pandas", "Scikit-learn", "Streamlit"],
    technologies: ["Python", "Machine Learning", "Support Vector Regression", "Pandas", "Scikit-learn", "Streamlit"],
    process: [
      {
        step: "Data Preprocessing with Pandas",
        detail: "Cleaned tabular feature records, handled missing values, and scaled numerical inputs for regression stability."
      },
      {
        step: "Support Vector Regression Modeling",
        detail: "Trained and evaluated Support Vector Regression (SVR) models in Scikit-learn to capture non-linear feature relationships."
      },
      {
        step: "Streamlit Application Interface",
        detail: "Built a clean Streamlit UI allowing users to input relevant meal and patient features to generate predicted post-meal glucose values."
      }
    ],
    results:
      "Implemented an interactive Python and Streamlit prediction workflow demonstrating end-to-end tabular preprocessing, SVR modeling, and user-facing inference.",
    githubUrl: "https://github.com/cyberwiser21/post-meal-blood-glucose-prediction",
    liveUrl: null,
    featured: true,
    highlights: [
      "Preprocessed tabular features using Python and Pandas",
      "Applied Support Vector Regression (SVR) via Scikit-learn",
      "Packaged an interactive prediction interface using Streamlit"
    ]
  }
];

export const services = [
  {
    id: "python-automation",
    title: "Basic Python Programming & Automation",
    description: "Developing custom automation scripts, file batch processing, and data manipulation utilities to streamline repetitive workflows.",
    skills: ["Python", "Scripting", "Automation"],
    suitableFor: "Small automation tasks, batch file processing, scripting"
  },
  {
    id: "sql-databases",
    title: "SQL Queries & Database Tasks",
    description: "Writing and organizing SQL queries, creating relational database schemas, and managing MySQL database tables.",
    skills: ["SQL", "MySQL", "Database Design"],
    suitableFor: "Query creation, database restructuring, data retrieval"
  },
  {
    id: "frontend-react",
    title: "Simple React & Frontend Development",
    description: "Building clean, mobile-responsive user interfaces and component-based web pages using HTML, CSS, JavaScript, and React.",
    skills: ["React", "HTML", "CSS", "JavaScript"],
    suitableFor: "Personal sites, portfolio pages, responsive UI components"
  },
  {
    id: "streamlit-dashboards",
    title: "Streamlit Dashboard Development",
    description: "Building interactive web dashboards and application prototypes for machine learning models and data exploration using Python and Streamlit.",
    skills: ["Streamlit", "Python", "Machine Learning"],
    suitableFor: "ML model demos, exploratory dashboards, prototypes"
  }
];
