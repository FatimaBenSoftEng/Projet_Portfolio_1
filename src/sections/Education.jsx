import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { GraduationCap, Award, Globe, BookOpen, Eye, Calendar, MapPin, X } from 'lucide-react'

const education = [
  {
    degree: "Diplôme d'Ingénieur en Génie Logiciel",
    school: "Institut Supérieur des Technologies Numériques",
    period: "2019 - 2024",
    location: "Casablanca, Maroc",
    mention: "Mention Bien",
    description:
      "Formation spécialisée en développement logiciel, architecture des systèmes et transformation numérique.",
    courses: [
      "Développement Web Full Stack",
      "Architecture Logicielle",
      "Bases de données SQL & NoSQL",
      "Cloud Computing",
      "Gestion de projets Agile",
    ],
    icon: GraduationCap,
  },
  {
    degree: "Baccalauréat Sciences Mathématiques",
    school: "Lycée Ibn Sina",
    period: "2018 - 2019",
    location: "Casablanca, Maroc",
    mention: "Mention Très Bien",
    description:
      "Formation scientifique avec spécialisation en mathématiques et informatique.",
    courses: ["Mathématiques", "Physique", "Sciences de l'ingénieur"],
    icon: BookOpen,
  },
]

const certifications = [
  { name: "Full Stack Web Development", issuer: "Coursera", year: "2025", url: "certificate_fullstack.pdf" },
  { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", url: "certificate_aws.pdf" },
  { name: "React Advanced", issuer: "Udemy", year: "2024", url: "certificate_react.pdf" },
  { name: "Spring Boot Professional", issuer: "Udemy", year: "2024", url: "certificate_spring.pdf" },
  { name: "Git & GitHub", issuer: "Coursera", year: "2024", url: "certificate_git.pdf" },
  { name: "UI/UX Design Fundamentals", issuer: "Google", year: "2023", url: "certificate_uiux.pdf" },
]

// niveau converti en points (sur 5) pour un affichage cohérent avec les autres sections
const languages = [
  { name: "Arabe", level: "Langue maternelle", points: 5 },
  { name: "Français", level: "Courant", points: 5 },
  { name: "Anglais", level: "Professionnel", points: 4 },
  { name: "Espagnol", level: "Intermédiaire", points: 3 },
]

const tabs = [
  { key: 'formation', label: 'Formation', icon: GraduationCap },
  { key: 'certifications', label: 'Certifications', icon: Award },
  { key: 'langues', label: 'Langues', icon: Globe },
]

const isImage = (url) => /\.(jfif|jpg|jpeg|png|webp|gif)$/i.test(url)

// Modal certificat — inchangée, elle fonctionne bien
const CertModal = ({ cert, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 30 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-4xl flex flex-col"
          style={{ maxHeight: '90vh' }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-5 py-4 bg-[#1A2024]/95 border border-[#2D3439] rounded-t-xl shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-[#966D2F] to-[#E4C06A] rounded-lg">
                <Award className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">{cert.name}</h3>
                <p className="text-gray-400 text-xs">{cert.issuer} — {cert.year}</p>
              </div>
            </div>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </motion.button>
          </div>

          <div className="rounded-b-xl overflow-hidden bg-white" style={{ height: '75vh' }}>
            {isImage(cert.url) ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <img src={cert.url} alt={cert.name} className="max-w-full max-h-full object-contain" />
              </div>
            ) : (
              <iframe
                src={`${cert.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=page-fit`}
                title={cert.name}
                className="w-full h-full"
                style={{ border: 'none', display: 'block' }}
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const EducationCard = ({ edu, index }) => {
  const Icon = edu.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#966D2F] to-[#E4C06A] flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-bold text-white leading-snug">{edu.degree}</h4>
          <p className="text-[#C59B4E] font-semibold text-sm">{edu.school}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-gray-400">
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-gray-500" />
          <span>{edu.period}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-gray-500" />
          <span>{edu.location}</span>
        </div>
      </div>

      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{edu.description}</p>

      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#C59B4E]/15 text-[#E4C06A] border border-[#C59B4E]/30 mb-4">
        🎓 {edu.mention}
      </span>

      <div className="flex flex-wrap gap-2">
        {edu.courses.map((course, i) => (
          <span
            key={i}
            className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 text-gray-300 border border-[#2D3439]"
          >
            {course}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

const CertRow = ({ cert, index }) => {
  const [showModal, setShowModal] = useState(false)
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: index * 0.06 }}
        whileHover={{ x: 4 }}
        className="glass rounded-xl p-4 flex items-center gap-4"
      >
        <div className="p-2.5 bg-gradient-to-r from-[#966D2F] to-[#E4C06A] rounded-lg shrink-0">
          <Award className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-white text-sm mb-0.5 truncate">{cert.name}</h4>
          <p className="text-xs text-gray-400">{cert.issuer}</p>
        </div>
        <span className="text-xs text-[#E4C06A] font-semibold shrink-0 bg-[#E4C06A]/10 px-2 py-1 rounded-full">
          {cert.year}
        </span>
        <motion.button
          onClick={() => setShowModal(true)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          title="Voir le certificat"
          className="p-2 rounded-lg bg-[#C59B4E]/10 text-[#C59B4E] hover:bg-[#C59B4E]/25 hover:text-white transition-all shrink-0"
        >
          <Eye size={16} />
        </motion.button>
      </motion.div>

      {showModal && <CertModal cert={cert} onClose={() => setShowModal(false)} />}
    </>
  )
}

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeTab, setActiveTab] = useState('formation')

  return (
    <section id="formation" ref={ref} className="min-h-screen py-20 px-4 md:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-4xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] bg-clip-text text-transparent">
              Formation & Certifications
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto mb-6 rounded-full" />
          <p className="text-gray-300 text-lg">
            Parcours académique, certifications et compétences linguistiques
          </p>
        </motion.div>

        {/* Onglets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center gap-2 mb-12 border-b border-[#2D3439]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="relative flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors"
              >
                <Icon size={16} className={isActive ? 'text-[#E4C06A]' : 'text-gray-500'} />
                <span className={isActive ? 'text-white' : 'text-gray-400'}>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="education-tab-underline"
                    className="absolute -bottom-px left-0 right-0 h-0.5 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A]"
                  />
                )}
              </button>
            )
          })}
        </motion.div>

        {/* Contenu de l'onglet actif */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === 'formation' && (
              <div className="grid md:grid-cols-2 gap-6">
                {education.map((edu, index) => (
                  <EducationCard key={index} edu={edu} index={index} />
                ))}
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="grid md:grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <CertRow key={index} cert={cert} index={index} />
                ))}
              </div>
            )}

            {activeTab === 'langues' && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {languages.map((lang, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="glass rounded-xl p-5 text-center"
                  >
                    <h4 className="font-bold text-white mb-1">{lang.name}</h4>
                    <p className="text-xs text-gray-400 mb-3">{lang.level}</p>
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < lang.points ? 'bg-[#E4C06A]' : 'bg-[#2D3439]'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

export default Education
