import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    title: "Développeur Full Stack",
    company: "NovaTech Solutions",
    type: "CDI",
    period: "Janvier 2025 - Présent",
    location: "Casablanca, Maroc",
    description: [
      "Développement d'applications web modernes destinées aux entreprises.",
      "Conception d'API REST sécurisées avec Spring Boot.",
      "Création d'interfaces utilisateur responsives avec React.",
      "Participation aux revues de code et aux bonnes pratiques de développement.",
      "Optimisation des performances des applications.",
      "Collaboration avec les équipes UX/UI et DevOps.",
      "Maintenance corrective et évolutive des plateformes.",
      "Participation aux réunions Agile Scrum."
    ],
    technologies: ["React", "Spring Boot", "Java", "PostgreSQL", "Docker", "Git"]
  },
  {
    title: "Ingénieur Logiciel",
    company: "Digital Consulting Group",
    type: "Stage PFE",
    period: "Février 2024 - Juillet 2024",
    location: "Rabat, Maroc",
    description: [
      "Analyse des besoins métiers.",
      "Développement d'une plateforme de gestion documentaire.",
      "Conception de la base de données relationnelle.",
      "Mise en place de l'authentification JWT.",
      "Création du tableau de bord administrateur.",
      "Développement des fonctionnalités CRUD.",
      "Tests fonctionnels et techniques.",
      "Rédaction de la documentation technique."
    ],
    technologies: ["Angular", "Spring Boot", "Java", "JWT", "MySQL", "Bootstrap"]
  },
  {
    title: "Développeur Web",
    company: "WebVision Agency",
    type: "Stage",
    period: "Juillet 2023 - Septembre 2023",
    location: "Marrakech, Maroc",
    description: [
      "Création de sites vitrines pour les PME.",
      "Développement d'un espace administrateur.",
      "Optimisation SEO.",
      "Intégration responsive.",
      "Connexion avec des API externes.",
      "Correction de bugs.",
      "Maintenance du site.",
      "Collaboration avec les designers."
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"]
  },
  {
    title: "Développeur Front-End",
    company: "Creative Digital Studio",
    type: "Stage",
    period: "Juin 2022 - Août 2022",
    location: "Tanger, Maroc",
    description: [
      "Création d'interfaces modernes.",
      "Intégration de maquettes Figma.",
      "Développement de composants réutilisables.",
      "Optimisation des performances.",
      "Tests d'accessibilité.",
      "Correction des anomalies.",
      "Participation aux réunions de projet."
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "Figma"]
  },
  {
    title: "Technicien Support Informatique",
    company: "SmartTech Services",
    type: "Stage",
    period: "Juillet 2021 - Août 2021",
    location: "Fès, Maroc",
    description: [
      "Assistance technique auprès des utilisateurs.",
      "Installation de postes de travail.",
      "Maintenance matérielle.",
      "Gestion des incidents.",
      "Support réseau de premier niveau."
    ],
    technologies: ["Windows", "Active Directory", "Support IT"]
  }
]

const typeBadge = (type) => {
  if (type === 'Stage PFE') return 'bg-[#C59B4E]/20 text-[#E4C06A] border border-[#C59B4E]/30'
  if (type === 'CDI') return 'bg-[#966D2F]/20 text-[#E4C06A] border border-[#966D2F]/30'
  return 'bg-[#1A2024] text-[#C59B4E] border border-[#2D3439]'
}

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selected, setSelected] = useState(0)
  const active = experiences[selected]

  return (
    <section
      id="experiences"
      ref={ref}
      className="min-h-screen py-20 px-4 md:px-6 lg:px-8 relative"
    >
      <div className="container mx-auto max-w-6xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] bg-clip-text text-transparent">
              Mon Expérience
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto mb-6 rounded-full" />
          <p className="text-gray-300 text-lg">
            Parcours professionnel et réalisations dans le développement et la transformation digitale
          </p>
        </motion.div>

        {/* Master / détail : liste des postes à gauche, détail à droite */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-[320px_1fr] gap-8"
        >
          {/* Liste des postes */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {experiences.map((exp, index) => {
              const isActive = index === selected
              return (
                <button
                  key={index}
                  onClick={() => setSelected(index)}
                  className={`text-left shrink-0 lg:shrink w-64 lg:w-full px-5 py-4 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? 'bg-[#1A2024] border-[#C59B4E] shadow-lg shadow-[#966D2F]/10'
                      : 'bg-[#1A2024]/40 border-[#2D3439] hover:border-[#C59B4E]/40 hover:bg-[#1A2024]/70'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? 'bg-[#E4C06A]' : 'bg-[#2D3439]'
                      }`}
                    />
                    <span className="text-xs text-gray-400 font-mono">{exp.period}</span>
                  </div>
                  <div className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>
                    {exp.title}
                  </div>
                  <div className="text-xs text-[#C59B4E] mt-0.5">{exp.company}</div>
                </button>
              )
            })}
          </div>

          {/* Détail du poste sélectionné */}
          <div className="glass rounded-2xl p-6 md:p-8 min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{active.title}</h3>
                    <span className="font-semibold text-[#C59B4E]">{active.company}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${typeBadge(active.type)}`}>
                    {active.type}
                  </span>
                </div>

                {/* Date & lieu */}
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-gray-500" />
                    <span>{active.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-gray-500" />
                    <span>{active.location}</span>
                  </div>
                </div>

                {/* Réalisations */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 size={15} className="text-[#E4C06A]" />
                    <span className="text-sm font-semibold text-white">Réalisations clés :</span>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {active.description.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 + idx * 0.05 }}
                        className="flex items-start gap-2 text-gray-300 text-sm"
                      >
                        <span className="text-[#E4C06A] mt-1 shrink-0">▹</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <p className="text-xs font-semibold text-white mb-2">Technologies utilisées :</p>
                  <div className="flex flex-wrap gap-2">
                    {active.technologies.map((tech, techIdx) => (
                      <motion.span
                        key={techIdx}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, delay: 0.15 + techIdx * 0.05 }}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#E4C06A]/10 text-[#E4C06A] border border-[#E4C06A]/25"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Experience
