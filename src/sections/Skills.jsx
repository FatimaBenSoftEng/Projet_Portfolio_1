import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import {
  Code,
  Database,
  Cloud,
  Zap,
  Palette,
  Server,
  Shield,
  Layers,
  Terminal,
  Wrench,
  Monitor,
  GitBranch,
} from 'lucide-react'

const allSkills = [
  // Langages
  { name: 'Java', level: 90, category: 'Langages', color: 'from-orange-400 to-red-400' },
  { name: 'Python', level: 80, category: 'Langages', color: 'from-yellow-400 to-orange-400' },
  { name: 'PHP', level: 75, category: 'Langages', color: 'from-indigo-400 to-violet-400' },
  { name: 'JavaScript', level: 85, category: 'Langages', color: 'from-yellow-400 to-amber-400' },
  // Frontend
  { name: 'React', level: 82, category: 'Frontend', color: 'from-cyan-400 to-blue-400' },
  { name: 'HTML5', level: 95, category: 'Frontend', color: 'from-orange-400 to-red-400' },
  { name: 'CSS3', level: 90, category: 'Frontend', color: 'from-blue-400 to-cyan-400' },
  { name: 'Bootstrap', level: 88, category: 'Frontend', color: 'from-purple-400 to-violet-400' },
  { name: 'Tailwind CSS', level: 90, category: 'Frontend', color: 'from-teal-400 to-cyan-400' },

  // Backend
  { name: 'Node.js', level: 85, category: 'Backend', color: 'from-green-400 to-lime-400' },
  { name: 'Express.js', level: 80, category: 'Backend', color: 'from-gray-400 to-slate-400' },
  { name: 'Laravel', level: 80, category: 'Backend', color: 'from-red-400 to-pink-400' },

  // Bases de données
  { name: 'MySQL', level: 88, category: 'Bases de données', color: 'from-orange-400 to-yellow-400' },
  { name: 'MongoDB', level: 80, category: 'Bases de données', color: 'from-green-400 to-emerald-400' },
  { name: 'SQL', level: 90, category: 'Bases de données', color: 'from-cyan-400 to-blue-400' },

  // Outils & DevOps
  { name: 'Git', level: 90, category: 'Outils', color: 'from-orange-400 to-red-400' },
  { name: 'GitHub', level: 90, category: 'Outils', color: 'from-slate-400 to-gray-300' },
  { name: 'Postman', level: 88, category: 'Outils', color: 'from-orange-500 to-amber-400' },
  { name: 'Canva', level: 85, category: 'Outils', color: 'from-cyan-400 to-teal-400' },

  // Conception
  { name: 'UML', level: 85, category: 'Conception', color: 'from-violet-400 to-purple-400' },
  { name: 'MERISE', level: 82, category: 'Conception', color: 'from-fuchsia-400 to-violet-400' },

  // Systèmes
  { name: 'Windows', level: 95, category: 'Systèmes', color: 'from-blue-400 to-cyan-400' },
  { name: 'Linux', level: 80, category: 'Systèmes', color: 'from-yellow-400 to-orange-400' },
]

const filters = [
  { label: 'Tous', icon: Layers },
  { label: 'Langages', icon: Terminal },
  { label: 'Frontend', icon: Code },
  { label: 'Backend', icon: Server },
  { label: 'Bases de données', icon: Database },
/*   { label: 'Outils', icon: Wrench }, */
  /* { label: 'Conception', icon: Palette },
  { label: 'Systèmes', icon: Monitor }, */
]

const generalSkills = [
  {
    icon: Code,
    label: 'Développement Full Stack',
    description: 'Conception et développement d’applications web modernes.',
  },
  {
    icon: Zap,
    label: 'Performance',
    description: 'Optimisation des performances et de la qualité du code.',
  },
  {
    icon: Palette,
    label: 'UI / UX',
    description: 'Création d’interfaces intuitives et responsives.',
  },
  {
    icon: Shield,
    label: 'Bonnes pratiques',
    description: 'Développement sécurisé, maintenable et évolutif.',
  },
]

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('Tous')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const filtered = activeFilter === 'Tous'
    ? allSkills
    : allSkills.filter((s) => s.category === activeFilter)

  return (
    <section
      id="competences"
      ref={ref}
      className="min-h-screen py-20 px-4 md:px-6 lg:px-8 relative"
    >
      <div className="container mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Mes Compétences</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Ensemble de compétences couvrant le développement Front-End, Back-End,
            les bases de données, les outils de conception et les technologies modernes.
          </p>
        </motion.div>

        {/* 🧭 Aperçu général — bandeau de 4 cartes */}
       {/*  <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
        >
          {generalSkills.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="rounded-xl p-5 bg-[#1A2024]/70 border border-[#2D3439] backdrop-blur-md"
              >
                <Icon className="w-6 h-6 text-[#E4C06A] mb-3" />
                <h3 className="text-white font-semibold text-sm mb-1">{item.label}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div> */}

        {/* 🔘 Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {filters.map((filter) => {
            const Icon = filter.icon
            const isActive = activeFilter === filter.label
            return (
              <motion.button
                key={filter.label}
                onClick={() => setActiveFilter(filter.label)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-all duration-300 ${
                  isActive
                    ? 'bg-[#C59B4E]/85 border-[#E4C06A] text-white shadow-lg shadow-[#966D2F]/30'
                    : 'bg-white/5 border-[#2D3439] text-[#B8B8B8] hover:bg-[#1A2024]/80 hover:border-[#C59B4E]/40'
                }`}
              >
                <Icon size={15} />
                {filter.label}
              </motion.button>
            )
          })}
        </motion.div>

        {/* 🏷️ Nuage de compétences — chips compacts au lieu de barres pleine largeur */}
        <motion.div layout className="flex flex-wrap justify-center gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.3, delay: index * 0.025 }}
                whileHover={{ y: -3 }}
                className="relative overflow-hidden rounded-xl px-5 py-3 glass glow-effect min-w-[140px]"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <span className="text-white font-semibold text-sm">{skill.name}</span>
                  <span className="text-[#E4C06A] font-bold text-xs">{skill.level}%</span>
                </div>
                <div className="h-1 bg-gray-700/60 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: index * 0.03, ease: 'easeOut' }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Skills
