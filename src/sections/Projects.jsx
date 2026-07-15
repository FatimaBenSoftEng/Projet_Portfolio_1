import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { Eye, X, CheckCircle2 } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: "Nova ERP",
    subtitle: "Plateforme de Gestion d'Entreprise",
    category: "Full Stack",
    period: "2025",
    description:
      "Développement d'une plateforme ERP moderne permettant aux entreprises de gérer leurs clients, leurs ventes, leurs stocks et leurs rapports via une interface web intuitive.",
    image: "/Graphiques.jpg",
    gradient: "from-[#966D2F]/35 to-[#1A2024]/70",
    technologies: ["React", "Spring Boot", "Java", "PostgreSQL", "JWT", "Docker", "Git"],
    features: [
      "Authentification sécurisée avec gestion des rôles",
      "Gestion des clients et fournisseurs",
      "Gestion des produits et du stock",
      "Suivi des ventes et des commandes",
      "Tableau de bord avec statistiques",
      "Export des rapports PDF et Excel",
      "Architecture REST sécurisée"
    ]
  },
  {
    id: 2,
    title: "ShopSphere",
    subtitle: "Boutique E-commerce",
    category: "Full Stack",
    period: "2024",
    description:
      "Création d'une plateforme e-commerce complète permettant la vente de produits en ligne avec espace administrateur et espace client.",
    image: "/Produits.jpg",
    gradient: "from-[#C59B4E]/35 to-[#111619]/70",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    features: [
      "Catalogue produits",
      "Panier et paiement",
      "Gestion des commandes",
      "Administration complète",
      "Gestion des promotions",
      "Historique des achats"
    ]
  },
  {
    id: 3,
    title: "Travel Explorer",
    subtitle: "Site Web Touristique",
    category: "Frontend",
    period: "2024",
    description:
      "Application web moderne permettant de découvrir des destinations touristiques avec cartes interactives, hôtels, restaurants et activités.",
    image: "/Touristique.jpg",
    gradient: "from-[#E4C06A]/30 to-[#966D2F]/55",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Leaflet"],
    features: [
      "Carte interactive",
      "Recherche des destinations",
      "Galerie photo",
      "Avis utilisateurs",
      "Responsive Design",
      "Animations modernes"
    ]
  },
  {
    id: 4,
    title: "HR Manager",
    subtitle: "Gestion des Ressources Humaines",
    category: "Full Stack",
    period: "2023",
    description:
      "Application de gestion RH permettant de suivre les employés, les congés, les absences et les performances.",
    image: "/Application.png",
    gradient: "from-[#C59B4E]/35 to-[#2D3439]/70",
    technologies: ["Angular", "Spring Boot", "MySQL", "Bootstrap"],
    features: [
      "Gestion des employés",
      "Gestion des congés",
      "Gestion des absences",
      "Rapports RH",
      "Gestion des départements",
      "Notifications automatiques"
    ]
  },
  {
    id: 6,
    title: "TaskFlow",
    subtitle: "Gestion Collaborative de Projets",
    category: "Full Stack",
    period: "2025",
    description:
      "Plateforme collaborative permettant aux équipes de gérer leurs projets, tâches, documents et échanges en temps réel.",
    image: "/Tableau.jpg",
    gradient: "from-[#966D2F]/35 to-[#C59B4E]/55",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    features: [
      "Création de projets",
      "Gestion des tâches",
      "Kanban interactif",
      "Messagerie instantanée",
      "Notifications temps réel",
      "Gestion des membres"
    ]
  }
]

const categories = ['Tous', 'Full Stack', 'Frontend']

const techColors = [
  'bg-[#E4C06A] text-[#111619]',
  'bg-[#C59B4E] text-[#111619]',
  'bg-[#966D2F] text-[#FFFFFF]',
  'bg-[#1A2024] text-[#FFFFFF]',
  'bg-[#2D3439] text-[#E4C06A]',
  'bg-[#111619] text-[#E4C06A]',
  'bg-[#C59B4E]/80 text-[#111619]',
]

// 🗂️ Panneau de détails coulissant (drawer) — remplace la popup centrée
const ProjectDrawer = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-[#111619] border-l border-[#2D3439] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image */}
          <div className={`h-56 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
            {project.image && (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111619] via-transparent to-black/20" />
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors z-10"
            >
              <X size={16} />
            </motion.button>
            <span className="absolute top-4 left-4 px-2.5 py-1 bg-black/50 backdrop-blur-sm border border-white/20 text-gray-200 text-xs rounded-full">
              {project.period}
            </span>
            <div className="absolute bottom-4 left-5 right-5">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#E4C06A]">
                {project.category}
              </span>
              <h3 className="text-2xl font-bold text-white leading-tight">{project.title}</h3>
            </div>
          </div>

          {/* Contenu */}
          <div className="p-6">
            {project.subtitle && (
              <p className="text-sm text-[#C59B4E] font-medium mb-4">{project.subtitle}</p>
            )}
            <p className="text-gray-300 text-sm leading-relaxed mb-6">{project.description}</p>

            {project.features.length > 0 && (
              <div className="mb-6">
                <h4 className="text-white font-bold text-sm mb-3 flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#E4C06A]" />
                  Fonctionnalités clés
                </h4>
                <ul className="space-y-2.5">
                  {project.features.map((feat, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 + idx * 0.05 }}
                      className="flex items-start gap-2 text-gray-300 text-sm"
                    >
                      <span className="text-[#E4C06A] mt-1 shrink-0">▹</span>
                      <span>{feat}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-white font-bold text-sm mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIdx) => (
                  <span key={techIdx} className={`px-3 py-1 rounded-full text-xs font-medium ${techColors[techIdx % techColors.length]}`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const ProjectCard = ({ project, index, onOpenDrawer }) => {
  const [cardRef, cardInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="glass rounded-2xl overflow-hidden flex flex-col border border-transparent hover:border-[#C59B4E]/30 transition-colors"
    >
      {/* Image */}
      <div
        className={`h-52 bg-gradient-to-br ${project.gradient} relative overflow-hidden cursor-pointer`}
        onClick={() => onOpenDrawer(project)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {project.image && (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
        )}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: hovered ? 1 : 0.7, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="w-14 h-14 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center backdrop-blur-sm"
          >
            <Eye className="text-white w-6 h-6" />
          </motion.div>
        </motion.div>
      </div>

      {/* Contenu */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-white mb-0.5 leading-tight">{project.title}</h3>
        {project.subtitle && (
          <p className="text-xs text-[#C59B4E] font-medium mb-2">{project.subtitle}</p>
        )}
        <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech, techIdx) => (
            <span key={techIdx} className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${techColors[techIdx % techColors.length]}`}>
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-300 border border-white/20">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="pt-2 border-t border-white/10">
          <button
            onClick={() => onOpenDrawer(project)}
            className="flex items-center gap-1.5 text-sm text-[#E4C06A] hover:text-[#C59B4E] font-semibold transition-colors"
          >
            Voir détails
            <Eye size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeCategory, setActiveCategory] = useState('Tous')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'Tous'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projets" ref={ref} className="min-h-screen py-20 px-4 md:px-6 lg:px-8 relative">
      <div className="container mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] bg-clip-text text-transparent">
              Mes Projets
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto mb-6 rounded-full" />
          <p className="text-gray-300 text-lg">
            Réalisations académiques et personnelles démontrant mon expertise technique
          </p>
        </motion.div>

        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] text-white shadow-lg'
                  : 'glass text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#1A2024]/80 border border-[#2D3439]'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenDrawer={setSelectedProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Drawer */}
      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
