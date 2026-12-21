export const profile = {
  name: 'Kairav G.M.',
  headline: 'EVERYTHING STARTS WITH WHY.',
  subtitle: 'An engineer driven by curiosity and creation.',
  role: 'Computer Science & Engineering Undergraduate',
  university: 'Woxsen University',
  specialization: 'Blockchain, IoT & Cybersecurity',
  linkedin: 'https://www.linkedin.com/in/kairav-murugesh-017403366/',
  github: 'https://github.com/kairavmurugesh',
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'kairavmurugesh@gmail.com',
  cardFront: '/images/profile/id-front.webp',
  cardBack: '/images/profile/id-back.webp',
  tennis: [
    { title: 'Preparing a return', image: '/images/personal/return.webp', alt: 'Kairav preparing to return a ball across the net' },
    { title: 'Between points', image: '/images/personal/court.webp', alt: 'Kairav holding a racket on a blue tennis court' },
  ],
}

export const about = [
  "I'm Kairav G.M., a Computer Science and Engineering undergraduate at Woxsen University, specializing in Blockchain, IoT, and Cybersecurity.",
  "I don't want to build technology just because it's possible. I want to create products that solve real problems and make everyday experiences simpler, smarter, and more useful.",
  "My interests span software development, artificial intelligence, computer vision, and interactive systems. I enjoy exploring ideas, experimenting with technologies, and turning concepts into working prototypes.",
  "I'm still learning, building, and refining my approach to engineering. Each project is an opportunity to understand a problem more deeply and create something better.",
]

export const beyond = [
  'Tennis has been a significant part of my life. Competing at the national level has shaped how I approach pressure, persistence, and continuous improvement.',
  'The same mindset follows me into engineering: experiment, adapt, improve, repeat.',
]

export const journey = [
  { year: '2025', title: 'Starting at Woxsen', text: 'Began pursuing B.Tech in Computer Science and Engineering at Woxsen University, specializing in Blockchain, IoT, and Cybersecurity.' },
  { year: '2026', title: 'Learning by building', text: 'Explored computer vision, gesture-controlled applications, interactive games, iOS development, and intelligent systems.' },
  { year: '2029', title: 'Expected graduation', text: 'Expected to complete my B.Tech in Computer Science and Engineering at Woxsen University.' },
]

export const achievements = [
  { title: 'Academic', description: 'Academic Excellence recognition', note: 'Previously reported CGPA: 9.27/10.' },
  { title: 'Certifications', description: 'Certificate placeholders', note: 'Space for verified certificates.' },
  { title: 'Tennis', description: 'National-level competitive tennis experience', note: 'Tournament records can be added here.' },
]

export const skills = [
  { title: 'Programming', tech: 'Python, Java, JavaScript, Swift, HTML, CSS' },
  { title: 'AI & Computer Vision', tech: 'OpenCV, MediaPipe, local AI models' },
  { title: 'Application Development', tech: 'React, SwiftUI, Streamlit, Flask' },
  { title: 'Data & Integration', tech: 'SwiftData, HealthKit, APIs' },
  { title: 'Hardware & IoT', tech: 'ESP32, sensors, embedded development' },
  { title: 'Development Tools', tech: 'Git, GitHub, VS Code, Xcode' },
]

export const exploring = [
  { title: 'Computer Vision & Natural Interaction', description: 'Creating more intuitive ways for people to interact with technology.' },
  { title: 'Applied AI & Intelligent Systems', description: 'Understanding how intelligence can make everyday applications more useful.' },
  { title: 'Product Development', description: 'Learning how to move from interesting technical experiments to products that solve meaningful problems.' },
]
