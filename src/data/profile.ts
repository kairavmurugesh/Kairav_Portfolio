export const profile = {
  name: 'Kairav G.M.',
  headline: 'EVERYTHING STARTS WITH WHY.',
  subtitle: 'EVERY GREAT IDEA BEGINS WITH A SIMPLE WHY.',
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
  {
    title: 'More than a title.',
    text: "I’m Kairav G.M., a B.Tech Computer Science and Engineering undergraduate at Woxsen University, specializing in Blockchain, IoT and Cybersecurity. I learn best by making things: taking an idea from a sketch to a prototype I can try for myself.",
  },
  {
    title: 'Built by curiosity.',
    text: "Could a webcam turn hand movement into steering? Could AirPods give you a way to seek through music with your hands full? Those questions led to Vision Driving and Kinetic Audio Interface. In Know And Improve, I asked how Apple Watch data could be easier to understand when compared with your own baseline.",
  },
  {
    title: 'A different perspective.',
    statement: {
      lead: 'I like finding possibilities in technology people already have—and turning those possibilities into ',
      emphasis: 'things worth building',
    },
    text: "I want technology to feel natural in everyday use. I start with what someone is trying to do, build the smallest version I can test, and refine what gets in the way. For Vision Driving, that meant smoothing noisy hand landmarks so the wheel would respond without following every small twitch.",
  },
  {
    title: 'Beyond engineering.',
    text: "Competitive tennis taught me to adjust when an approach stops working. Consistent training taught me to repeat the basics patiently. I bring both habits to debugging and building.",
  },
]

export const journey = [
  { year: '2025', title: 'Starting at Woxsen', text: 'Began pursuing B.Tech in Computer Science and Engineering at Woxsen University, specializing in Blockchain, IoT, and Cybersecurity.' },
  { year: '2026', title: 'Learning by building', text: 'Explored computer vision, gesture-controlled applications, interactive games, iOS development, and intelligent systems.' },
  { year: '2029', title: 'Expected graduation', text: 'Expected to complete my B.Tech in Computer Science and Engineering at Woxsen University.' },
]

export const skills = [
  { title: 'Programming', tech: 'Python, Java, JavaScript, Swift, HTML, CSS' },
  { title: 'AI & Computer Vision', tech: 'OpenCV, MediaPipe, local AI models' },
  { title: 'Application Development', tech: 'React, SwiftUI, Streamlit, Flask' },
  { title: 'Data & Integration', tech: 'SwiftData, HealthKit, APIs' },
  { title: 'Hardware & IoT', tech: 'ESP32, sensors, embedded development' },
  { title: 'Development Tools', tech: 'Git, GitHub, VS Code, Xcode' },
]
