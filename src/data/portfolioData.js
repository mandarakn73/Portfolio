/**
 * All portfolio content lives here. Edit this file and save.
 * Leave a link as '' and its button or icon is hidden.
 */
export const profile = {
  name: 'Mandara K N',
  title: 'Computer Science (Data Analytics) Student',
  focus: 'Machine Learning and AI application development',
  location: 'Bengaluru, Karnataka',
  email: 'mandarakn73@gmail.com',
  intro:
    'I build machine learning pipelines, backend APIs and cloud-based applications, with a particular interest in Generative AI and Large Language Models.',
  photo: '/images/profile.jpg',
  resume: '/resume.pdf',
  resumeFileName: 'Mandara_KN_Resume.pdf',
}

export const social = {
  whatsapp: '918217538807',
  github: 'https://github.com/mandarakn73',
  linkedin: 'https://www.linkedin.com/in/mandara-k-n-062932300/',
}

export const seo = {
  title: 'Mandara K N | Machine Learning and AI Portfolio',
  description:
    'Portfolio of Mandara K N, a Computer Science (Data Analytics) student in Bengaluru working with Python, Machine Learning and Generative AI.',
  // Set this to your live address after deploying, e.g. 'https://your-site.netlify.app'
  siteUrl: '',
}

export const about = {
  summary: [
    'I am a Computer Science (Data Analytics) student at Alliance University with strong experience in Python, Machine Learning and AI-driven application development.',
    'I have built ML pipelines, backend APIs and cloud-based applications, and I approach each of them with a problem-solving mindset.',
  ],
  interests: ['Generative AI', 'Large Language Models (LLMs)', 'Automation', 'Intelligent software systems'],
  objective:
    'To apply machine learning and LLM techniques to build intelligent, automated software that solves real problems.',
}

export const skills = [
  { category: 'Programming languages', items: ['Python (primary)', 'C', 'C++', 'SQL'] },
  {
    category: 'Machine learning and AI',
    items: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'Hugging Face Transformers', 'Prompt Engineering', 'RAG Systems', 'Feature Engineering', 'Hyperparameter Tuning'],
  },
  { category: 'Deep learning', items: ['MLPs', 'RNNs', 'LSTMs', 'CNNs', 'Transformers', 'BERT', 'Fine-tuning pre-trained models'] },
  {
    category: 'NLP and Generative AI',
    items: ['Tokenization', 'NER', 'Text Summarization', 'LLMs (GPT, LLaMA)', 'Prompt Optimization', 'Retrieval Systems'],
  },
  {
    category: 'Data processing and analytics',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Plotly', 'SQL Querying', 'Data Cleaning', 'Exploratory Analysis'],
  },
  { category: 'Backend and APIs', items: ['FastAPI', 'Flask', 'RESTful API Design', 'OpenAI, Hugging Face and Cohere APIs'] },
  { category: 'Frontend, cloud and tools', items: ['Streamlit', 'Gradio', 'Docker', 'AWS', 'Azure', 'Git', 'GitHub'] },
]

export const projects = [
  {
    title: 'Voxi+',
    subtitle: 'Voice-enabled e-commerce platform',
    description: 'A shopping platform you can use by voice, served by a microservice-based backend on AWS.',
    stack: ['Python', 'FastAPI', 'NLP', 'AWS'],
    features: [
      'REST APIs with asynchronous request handling for scalable backend services',
      'Microservice-based deployment on AWS EC2 for real-time voice-enabled shopping',
    ],
    github: 'https://github.com/mandarakn73/voxi-plus',
    demo: '',
  },
  {
    title: 'Prep Predict',
    subtitle: 'Student performance predictor',
    description: 'A machine learning pipeline that classifies student performance.',
    stack: ['Python', 'Scikit-learn', 'TensorFlow', 'Pandas'],
    features: [
      'Pipeline for preprocessing, feature engineering and classification',
      'Model performance optimised with hyperparameter tuning and evaluation metrics',
    ],
    github: 'https://github.com/mandarakn73/preppredict',
    demo: '',
  },
  {
    title: 'Activity Buddy',
    subtitle: 'AI-driven productivity platform',
    description: 'An activity tracker that supports collaborative accountability.',
    stack: ['Python', 'FastAPI', 'Machine Learning', 'EmailJS'],
    features: [
      'Deadline management and progress monitoring',
      'Automated email reminders using EmailJS',
    ],
    github: '',
    demo: 'https://mandarakn73.github.io/ActivityBuddy/',
  },
  {
    title: 'Quest Pilot',
    subtitle: 'IoT smart seating system',
    description: 'An ESP32-based seating system that collects sensor data and reports it to a cloud dashboard.',
    stack: ['Arduino (C)', 'ESP32', 'ThingSpeak', 'Data Collection'],
    features: [
      'ESP32 firmware in C for sensor data collection and IoT automation',
      'ThingSpeak cloud dashboards for real-time monitoring and analytics',
    ],
    github: '',
    demo: 'https://wokwi.com/projects/425966770028721153',
    demoLabel: 'Simulation',
  },
]

export const experience = [
  {
    role: 'AI for Sustainability Virtual Intern',
    organisation: '1M1B (One Million for One Billion)',
    period: '2025',
    points: [
      'Built end-to-end ML and AI solutions for climate change applications, applying supervised and unsupervised learning to real-world datasets.',
      'Designed and implemented data preprocessing pipelines handling structured and unstructured data.',
      'Deployed scalable AI models on cloud platforms (AWS, Azure) with Docker containerisation.',
      'Collaborated on ambiguous AI problems requiring prompt engineering and model optimisation.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science and Engineering (Data Analytics)',
    institution: 'Alliance University, Bengaluru',
    period: '2023 – 2027',
    score: 'CGPA 9.2',
    coursework: ['Data Structures', 'Machine Learning', 'Database Management Systems', 'Artificial Intelligence', 'Natural Language Processing', 'Operating Systems', 'Object-Oriented Programming'],
  },
  { degree: '12th Grade (KSEAB / PUC)', institution: 'JCBM College, Sringeri', period: '2023', score: '94%' },
  { degree: '10th Grade (SSLC)', institution: 'Govt High School, Holekoppa', period: '2021', score: '93.6%' },
]

export const certifications = [
  { name: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional', issuer: 'Oracle' },
  { name: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional', issuer: 'Oracle' },
  { name: 'Microsoft Azure AI Fundamentals (AI-900)', issuer: 'Microsoft' },
  { name: 'Google Data Analytics Professional Certification', issuer: 'Coursera' },
  { name: 'Arduino and C Programming', issuer: 'Coursera' },
  { name: 'Introduction to Machine Learning (Top 5%)', issuer: 'NPTEL' },
  { name: 'Compiler Design', issuer: 'NPTEL' },
]

export const achievements = [
  { title: 'Semi-Finalist, STHIRA Sustainable Food Innovation Challenge 2025', detail: 'AI-driven sustainability solution' },
  { title: 'Participant, Smart India Hackathon (SIH)', detail: 'AI Driven Train Induction project: ML model development' },
  { title: 'Participant, Battle of Bytes Hackathon, GDG Alliance University', detail: 'Full-stack AI application development' },
  { title: 'Completed the Solving for Bharath course', detail: 'Grain ATM project' },
  { title: 'Participant, Google Big Code Challenge', detail: '' },
]
