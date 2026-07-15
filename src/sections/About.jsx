import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Target, Users, Lightbulb, Terminal } from 'lucide-react'

const stats = [
  { icon: Code, value: '25+', label: 'Projets Réalisés' },
  { icon: Target, value: '4+', label: "Années d'Expérience" },
  { icon: Users, value: '18+', label: 'Technologies Maîtrisées' },
  { icon: Lightbulb, value: '150K+', label: 'Lignes de Code' },
]

const values = [
  {
    title: 'Passion',
    description: 'Toujours motivée par la création de solutions numériques modernes et performantes.',
    icon: '💻',
  },
  {
    title: 'Qualité',
    description: 'Chaque projet est conçu avec une attention particulière aux performances et à l’expérience utilisateur.',
    icon: '🎯',
  },
  {
    title: "Collaboration",
    description: 'Capacité à travailler efficacement au sein d’équipes multidisciplinaires.',
    icon: '🤝',
  },
  {
    title: 'Innovation',
    description: 'Curieuse des nouvelles technologies et des meilleures pratiques du développement logiciel.',
    icon: '✨',
  },
]

// 🧾 Contenu de la carte "bio.js"
const bioLines = [
  { n: 1, content: <><span className="text-[#C59B4E]">const</span> <span className="text-[#E4C06A]">dev</span> <span className="text-gray-500">=</span> <span className="text-gray-500">{'{'}</span></> },
  { n: 2, content: <>  <span className="text-[#B8B8B8]">name</span><span className="text-gray-500">:</span> <span className="text-[#E4C06A]">'Zayrin Kaltesse'</span><span className="text-gray-500">,</span></> },
  { n: 3, content: <>  <span className="text-[#B8B8B8]">role</span><span className="text-gray-500">:</span> <span className="text-[#E4C06A]">'Développeuse Full Stack'</span><span className="text-gray-500">,</span></> },
  { n: 4, content: <>  <span className="text-[#B8B8B8]">diploma</span><span className="text-gray-500">:</span> <span className="text-[#E4C06A]">'Master Génie Logiciel'</span><span className="text-gray-500">,</span></> },
  { n: 5, content: <>  <span className="text-[#B8B8B8]">stack</span><span className="text-gray-500">:</span> <span className="text-gray-500">[</span><span className="text-[#E4C06A]">'React'</span><span className="text-gray-500">, </span><span className="text-[#E4C06A]">'Node.js'</span><span className="text-gray-500">, </span><span className="text-[#E4C06A]">'Express'</span><span className="text-gray-500">, </span><span className="text-[#E4C06A]">'MongoDB'</span><span className="text-gray-500">],</span></> },
  { n: 6, content: <>  <span className="text-[#B8B8B8]">focus</span><span className="text-gray-500">:</span> <span className="text-[#E4C06A]">'code propre, UX soignée, itération continue'</span><span className="text-gray-500">,</span></> },
  { n: 7, content: <><span className="text-gray-500">{'}'}</span></> },
]

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="apropos"
      ref={ref}
      className="py-20 px-4 md:px-6 lg:px-8 relative"
    >
      <div className="container mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] bg-clip-text text-transparent">
              À Propos de Moi
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto rounded-full" />
        </motion.div>

        {/* Texte + Carte bio.js */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">

          {/* Colonne texte */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl text-white font-semibold leading-snug">
              Je conçois des applications web robustes, en partant d'une idée
              jusqu'à un produit que des utilisateurs réels utilisent chaque jour.
            </p>

            <p className="text-base text-gray-300 leading-relaxed">
              Développeuse Full Stack spécialisée dans la conception et le
              développement d'applications web modernes. Diplômée d'un
              Master en Génie Logiciel, je conçois des solutions numériques
              robustes, sécurisées et adaptées aux besoins des entreprises.
            </p>

            <p className="text-base text-gray-300 leading-relaxed">
              Passionnée par les technologies modernes, je développe des
              applications performantes en utilisant React, Node.js, Express
              et MongoDB. J'accorde une grande importance à la qualité du
              code, à l'expérience utilisateur et à l'amélioration continue
              afin de créer des produits fiables, évolutifs et innovants.
            </p>

            {/* <div className="border-l-2 border-[#C59B4E] pl-4">
              <p className="text-sm text-gray-400 italic">
                Le code le plus élégant est celui que la prochaine personne
                comprend sans avoir besoin de moi.
              </p>
            </div> */}
          </motion.div>

          {/* Carte code "bio.js" — signature element */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            whileHover={{ y: -4 }}
            className="rounded-xl overflow-hidden border border-[#2D3439] bg-[#1A2024]/90 backdrop-blur-md shadow-xl shadow-black/30"
          >
            {/* Barre de titre façon éditeur */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2D3439] bg-[#15191C]">
              <span className="w-3 h-3 rounded-full bg-[#E4C06A]/70" />
              <span className="w-3 h-3 rounded-full bg-[#C59B4E]/50" />
              <span className="w-3 h-3 rounded-full bg-[#966D2F]/40" />
              <span className="ml-3 text-xs font-mono text-gray-400">bio.js</span>
            </div>

            {/* Corps du code */}
            <div className="p-5 font-mono text-sm leading-relaxed overflow-x-auto">
              {bioLines.map((line) => (
                <div key={line.n} className="flex gap-4 whitespace-pre">
                  <span className="select-none text-gray-600 w-4 text-right shrink-0">
                    {line.n}
                  </span>
                  <span>{line.content}</span>
                </div>
              ))}
              <div className="flex gap-4">
                <span className="select-none text-gray-600 w-4 text-right shrink-0">8</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-[#E4C06A] align-middle"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats — barre fine façon status bar, plus de grosses cartes */}
       {/*  <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap md:flex-nowrap divide-y md:divide-y-0 md:divide-x divide-[#2D3439] border border-[#2D3439] rounded-xl overflow-hidden mb-20 bg-[#1A2024]/50"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className="flex-1 flex items-center gap-3 px-6 py-5 w-full md:w-auto"
              >
                <Icon className="w-5 h-5 text-[#C59B4E] shrink-0" />
                <div>
                  <div className="text-2xl font-bold text-[#E4C06A] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            )
          })}
        </motion.div> */}

        {/* Valeurs — rythme en quinconce plutôt qu'une grille plate */}
         <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.04, y: -6 }}
              className={`rounded-xl p-6 bg-[#1A2024]/70 border border-[#2D3439] backdrop-blur-md hover:border-[#C59B4E]/50 transition-colors ${
                index % 2 === 1 ? 'lg:translate-y-6' : ''
              }`}
            >
              <div className="text-3xl mb-4">
                {value.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">
                {value.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div> 

      </div>
    </section>
  )
}

export default About
