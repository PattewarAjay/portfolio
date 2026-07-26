import { FaLinkedin, FaInstagram, FaGithub, FaHtml5, FaReact, FaNodeJs, FaFigma } from 'react-icons/fa'
import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import mainImage from './assets/main.png'
import cusimage from './assets/cus.png'
import foodImage from './assets/food.png'
import logImage from './assets/log.png'
import nexusImage from './assets/nexusImage.png'
import expenseImage from './assets/expenseImage.png'
import expense2Image from './assets/expense2Image.png'
import log22Image from './assets/log22Image.png'
import Headset3D from './Headset3D'
import MyImage from './assets/ajaypicc.jpeg'
import AjaImage from './assets/aja.jpeg'
import SystemImage from './assets/syss.png'

export default function App() {
  const [isAboutVisible, setIsAboutVisible] = useState(false)
  const [isSkillsVisible, setIsSkillsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const aboutRef = useRef(null)
  const skillsRef = useRef(null)
  const formRef = useRef(null)

  const projects = [
    {
      id: 1,
      title: 'Virtual Assistant',
      shortDescription: 'A voice-controlled assistant for browser automation and everyday tasks.',
      image: mainImage,
      gallery: [mainImage, cusimage],
      description:
        'A voice-activated virtual assistant designed to understand natural speech commands and perform real-time actions across the web. It can open and navigate platforms like YouTube, Instagram, and Google, execute user-requested operations, and deliver spoken responses using a conversational interface. Built with a focus on seamless voice interaction, automation, and smooth browser control.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      codeLink: 'https://github.com/PattewarAjay/virtual-assistant.git',
      liveLink: 'https://virtual-assistant-cn35.onrender.com/'
    },
    {
      id: 2,
      title: 'Food Ordering App',
      shortDescription: 'A modern food ordering experience with easy browsing and ordering flow.',
      image: foodImage,
      gallery: [foodImage, logImage],
      description:
        'A user-friendly food ordering application where admins can add, update, and manage food items, while users can browse the menu and place orders. Built with secure authentication and a clean, responsive interface to deliver a smooth ordering experience.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      codeLink: 'https://github.com/PattewarAjay',
      liveLink: '#'
    },
    {
      id: 3,
      title: 'NexusGPT – AI Document Intelligence Platform',
      shortDescription: 'RAG-based AI assistant for intelligent PDF document question answering.',
      image: nexusImage,
      gallery: [nexusImage, log22Image],
      description:
        'Built a Retrieval-Augmented Generation (RAG) platform that processes PDF documents, performs semantic retrieval using vector embeddings, and generates accurate contextual responses through the Gemini API.',
      tech: [
        'Python',
        'Streamlit',
        'Gemini API',
        'RAG',
        'LangChain',
        'FAISS'
      ],
      codeLink: 'https://github.com/PattewarAjay/NexusGPT',
      liveLink: '#'
    },
    {
      id: 4,
      title: 'AI Expense Analyzer',
      shortDescription: 'AI-powered expense prediction and financial analysis using machine learning.',
      image: expenseImage,
      gallery: [expenseImage, expense2Image],
      description:
        'Developed a machine learning-based expense analyzer using Python, Pandas, Scikit-learn, and Streamlit to classify expenses and generate predictive financial insights.',
      tech: [
        'Python',
        'Pandas',
        'NumPy',
        'Scikit-learn',
        'Streamlit',
        'Joblib'
      ],
      codeLink: 'https://github.com/PattewarAjay/Expense_Analyzer',
      liveLink: 'https://pattewarajay-expense-analyzer-app-chhuyv.streamlit.app/'
    }
  ]

  const selectedProjectData = projects.find((project) => project.id === selectedProject)

  const handleSubmit = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      'service_nocjlpd',
      'template_b4drycj', 
      formRef.current,
      'B6FtBbFxIoz9c-sDz'
    )
    .then((result) => {
      alert('Message sent successfully!')
      formRef.current.reset()
    }, (error) => {
      alert('Failed to send message. Please try again.')
      console.log(error.text)
    })
  }

  useEffect(() => {
    const aboutObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsAboutVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const skillsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSkillsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (aboutRef.current) {
      aboutObserver.observe(aboutRef.current)
    }

    if (skillsRef.current) {
      skillsObserver.observe(skillsRef.current)
    }

    return () => {
      if (aboutRef.current) {
        aboutObserver.unobserve(aboutRef.current)
      }
      if (skillsRef.current) {
        skillsObserver.unobserve(skillsRef.current)
      }
    }
  }, [])
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 flex justify-between items-center px-4 md:px-8 lg:px-16 py-6 bg-black z-50">
        <nav className="flex justify-between w-full max-w-full md:max-w-4xl mx-auto gap-4 md:gap-6 lg:gap-8 text-sm md:text-base">
          <a href="#home" className="hover:text-blue-500 transition">Home</a>
          <a href="#about" className="hover:text-blue-500 transition">About</a>
          <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
          <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
          <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main id="home" className="min-h-screen px-4 md:px-8 lg:px-16 pt-24 flex flex-col ml-0 md:ml-20 lg:ml-40">
        {/* Hero Text */}
        <h1 className="text-6xl md:text-8xl lg:text-[12vw] font-bold leading-none mb-8">
          <span>HI, I'M AJAY</span>
        </h1>

        {/* Animation, Para and Button */}
        <div className="flex items-center gap-8 md:gap-32 lg:gap-64 mb-16 mt-8">
          {/* Para */}
         <div className="flex flex-col gap-8">
          <p className="text-lg text-gray-400 w-full md:w-96 line-clamp-4">
           a passionate web developer, creative designer, and problem-solving coder
            crafting modern digital experiences that blend clean design, smooth code, and a touch of innovation.
          </p>

          <button className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 hover:text-white transition">
            Contact Me
          </button>
          
          {/* Find Me In & Best Skill On */}
          <div className="mt-8 flex flex-col md:flex-row gap-6 md:gap-12">
            {/* Find Me In */}
            <div>
              <p className="text-sm text-gray-400 mb-3">FIND ME IN</p>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/pattewar-ajay" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaLinkedin className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
                <a href="https://www.instagram.com/pattewar_ajay?igsh=YjQzeWdhMGU1cjJw" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaInstagram className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
                <a href="https://github.com/PattewarAjay" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaGithub className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
              </div>
            </div>
            
            {/* Best Skill On */}
            <div>
              <p className="text-sm text-gray-400 mb-3">BEST SKILL ON</p>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition cursor-pointer group">
                  <FaHtml5 className="text-xl text-white group-hover:text-blue-500 transition" />
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition cursor-pointer group">
                  <FaReact className="text-xl text-white group-hover:text-blue-500 transition" />
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition cursor-pointer group">
                  <FaNodeJs className="text-xl text-white group-hover:text-blue-500 transition" />
                </div>
                <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition cursor-pointer group">
                  <FaFigma className="text-xl text-white group-hover:text-blue-500 transition" />
                </div>
              </div>
            </div>
          </div>
          </div>
          {/* Profile Photo */}
          <div className="hidden md:flex w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-gray-700 shadow-lg shadow-gray-600">
            <img src={AjaImage} alt="Ajay" className="w-full h-full object-cover" />
          </div>
        </div>
      </main>

      {/* About Me Section */}
      <section ref={aboutRef} id="about" className="min-h-screen px-4 md:px-8 lg:px-16 py-10 md:py-16 lg:py-20 ml-0 md:ml-20 lg:ml-40 flex items-center">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* Image Box */}
          <div className={`w-full md:w-80 h-80 md:h-96 bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center transition-all duration-1000 ${
            isAboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
          }`}>
            <img src={MyImage} alt="Ajay Photo" className="w-full h-full object-cover" />
          </div>

          {/* About Text */}
          <div className={`flex-1 max-w-full md:max-w-2xl mb-12 transition-all duration-1000 delay-300 ${
            isAboutVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
          }`}>
            <h2 className="text-xl md:text-2xl md:text-2xl md:text-3xl lg:text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm Pattewar Ajay, a passionate Web Developer focused on crafting dynamic and user-friendly digital experiences.
              I specialize in the MERN stack (MongoDB, Express, React, Node.js) and have a strong eye for UI/UX design, ensuring every project is both functional and visually engaging.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mt-4">
              Beyond web development, I enjoy video editing and creating digital content that tells stories with impact. My goal is to build modern, responsive websites that connect ideas with creativity — turning concepts into clean, interactive experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} id="skills" className="min-h-screen px-4 md:px-8 lg:px-16 py-10 md:py-16 lg:py-20 ml-0 md:ml-20 lg:ml-40">
        <h2 className="text-xl md:text-2xl md:text-2xl md:text-3xl lg:text-4xl font-bold mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-full md:max-w-5xl">
          {/* Frontend */}
          <div className={`bg-gray-900 p-6 rounded-lg transition-all duration-1000 ${
            isSkillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h3 className="text-xl md:text-2xl font-semibold mb-6 text-blue-500">Frontend</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">HTML</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">CSS</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">JavaScript</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">React</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Figma</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Tailwind CSS</span>
              </div>
            </div>
          </div>

          {/* Backend */}
          <div className={`bg-gray-900 p-6 rounded-lg transition-all duration-1000 delay-300 ${
            isSkillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <h3 className="text-xl md:text-2xl font-semibold mb-6 text-blue-500">Backend</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Node.js</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Express.js</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">MongoDB</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Python</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">SQL</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg text-center hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition cursor-pointer">
                <span className="text-white">Java</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen px-4 md:px-8 lg:px-16 py-10 md:py-16 lg:py-20 ml-0 md:ml-20 lg:ml-40">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-xl md:text-2xl md:text-2xl md:text-3xl lg:text-4xl font-bold">Projects</h2>
            <p className="text-gray-400 mt-3 max-w-2xl">
              Here are two projects that highlight my front-end and full-stack development work.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-full md:max-w-5xl">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project.id)}
              className="bg-gray-900 rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-lg shadow-gray-800"
            >
              <div className="h-64 bg-gray-800 flex items-center justify-center overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-semibold text-blue-500 mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.shortDescription}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProjectData && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 md:p-8" onClick={() => setSelectedProject(null)}>
          <div className="bg-gray-900 rounded-lg max-w-full md:max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-8">
              <button
                onClick={() => setSelectedProject(null)}
                className="float-right text-gray-400 hover:text-blue-500 text-2xl md:text-3xl"
              >
                ×
              </button>

              <h2 className="text-2xl md:text-3xl font-bold text-blue-500 mb-6">{selectedProjectData.title}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {selectedProjectData.gallery.map((image, index) => (
                  <div key={`${selectedProjectData.id}-${index}`} className="h-48 bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src={image} alt={`${selectedProjectData.title} preview ${index + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-3">About Project</h3>
                <p className="text-gray-300 leading-relaxed">{selectedProjectData.description}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectData.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-gray-800 rounded-full text-sm">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a href={selectedProjectData.codeLink} className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 hover:text-white transition">
                  View Code
                </a>
                <a href={selectedProjectData.liveLink} className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 transition">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Education Section */}
      <section id="education" className="min-h-screen px-4 md:px-8 lg:px-16 py-10 md:py-16 lg:py-20 ml-0 md:ml-20 lg:ml-40">
        <h2 className="text-xl md:text-2xl md:text-2xl md:text-3xl lg:text-4xl font-bold mb-12">Education</h2>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-blue-800"></div>
          
          <div className="space-y-12 pl-12 max-w-full md:max-w-4xl">
            {/* B-Tech */}
            <div className="relative bg-gray-700 p-6 rounded-lg hover:bg-gray-600 transition">
              <div className="absolute -left-[51px] top-8 w-4 h-4 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full border-4 border-black"></div>
              <h3 className="text-xl md:text-2xl font-semibold text-blue-500 mb-2">Bachelor of Technology in Data Science</h3>
              <p className="text-lg text-gray-400 mb-2">Malla Reddy Engineering College (2023 - 2027)</p>
              <p className="text-gray-300 leading-relaxed">
                Currently pursuing B.Tech in Data Science. Focused on web development, artificial intelligence, and 
                software engineering. Active participant in coding competitions and technical events.              </p>
            </div>

            {/* Intermediate */}
            <div className="relative bg-gray-700 p-6 rounded-lg hover:bg-gray-600 transition">
              <div className="absolute -left-[51px] top-8 w-4 h-4 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full border-4 border-black"></div>
              <h3 className="text-xl md:text-2xl font-semibold text-blue-500 mb-2">Intermediate Board of Education</h3>
              <p className="text-lg text-gray-400 mb-2">SR Junior College (2021 - 2023)</p>
              <p className="text-gray-300 leading-relaxed">
                Completed intermediate education with Mathematics, Physics, and Chemistry. Secured good academic performance
                and participated in various science exhibitions.
              </p>
            </div>

            {/* Secondary School */}
            <div className="relative bg-gray-700  p-6 rounded-lg hover:bg-gray-600 transition">
              <div className="absolute -left-[51px] top-8 w-4 h-4 bg-gradient-to-b from-blue-600 to-blue-800 rounded-full border-4 border-black"></div>
              <h3 className="text-xl md:text-2xl font-semibold text-blue-500 mb-2">Secondary School Certificate</h3>
              <p className="text-lg text-gray-400 mb-2">Vijay High School (2020 - 2021)</p>
              <p className="text-gray-300 w-64 leading-relaxed"></p>
                Completed 10th standard with distinction. Active participant in extracurricular activities
                 and science competitions. Developed strong foundation in mathematics and science.
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen justify-center px-4 md:px-8 lg:px-16 py-10 md:py-16 lg:py-20">
        <h2 className="text-xl md:text-2xl md:text-2xl md:text-3xl lg:text-4xl font-bold mb-12">Get In Contact</h2>
        
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 max-w-6xl mx-auto">
          {/* Left Side - Contact Info Box */}
          <div className="w-full md:w-2/5">
            <div className="bg-gray-900 rounded-lg overflow-hidden h-full flex flex-col">
              {/* Computer Image */}
              <div className="h-64 bg-gray-800 flex items-center justify-center overflow-hidden">
                <img src={SystemImage} alt="Computer" className="w-full h-full object-cover" />
              </div>
              
              {/* Contact Details */}
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-blue-500 mb-2">Phone</h3>
                  <p className="text-gray-300">+91 9666269095</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-500 mb-2">Email</h3>
                  <p className="text-gray-300">pattewarajay11@gmail.com</p>
                </div>
                
                 <div className='justify-center'>
              <p className="text-sm text-gray-400 mb-3">FIND ME IN</p>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/pattewar-ajay" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaLinkedin className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
                <a href="https://www.instagram.com/pattewar_ajay?igsh=YjQzeWdhMGU1cjJw" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaInstagram className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
                <a href="https://github.com/PattewarAjay" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center transition group">
                  <FaGithub className="text-xl text-white group-hover:text-blue-500 transition" />
                </a>
              </div>
            </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="w-full md:w-3/5">
            <form ref={formRef} onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-lg space-y-6 h-full flex flex-col">
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  name="user_name"
                  required
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">Message</label>
                <textarea 
                  rows="6"
                  name="message"
                  required
                  className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-800 hover:text-white transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400">
        <p>© 2025. All rights reserved by Pattewar Ajay</p>
      </footer>
    </div>
  )
}
