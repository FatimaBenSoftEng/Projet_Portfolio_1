import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import ParticleBackground from '../components/ParticleBackground'

// 🌟 Génération des étoiles
const generateStars = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 4,
  }))

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

// 🔁 Rôles à faire défiler
const roles = [
  "Développeuse Full Stack",
  "React & Spring Boot",
  "Créatrice d'expériences web",
]

const useRoleRotator = (roles, interval = 2800) => {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length)
    }, interval)
    return () => clearInterval(timer)
  }, [roles, interval])
  return index
}

// ✨ Titre : rotation entre plusieurs rôles avec fondu + flou + glissement
const AnimatedTitle = () => {
  const roleIndex = useRoleRotator(roles)
  return (
    <div className="overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.h2
          key={roleIndex}
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-xl sm:text-2xl md:text-3xl font-bold text-[#E4C06A]"
          style={{ textShadow: '0 0 12px rgba(197,155,78,0.35)' }}
        >
          {roles[roleIndex]}
        </motion.h2>
      </AnimatePresence>
    </div>
  )
}

// 🪄 Photo de profil : flottement doux + tilt 3D au survol de la souris
const TiltPhoto = () => {
  const ref = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 150,
    damping: 15,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 150,
    damping: 15,
  })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ perspective: 1000 }}
      className="relative"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{
          scale: 1.04,
          boxShadow: '0 0 40px rgba(197,155,78,0.35), 0 0 10px rgba(197,155,78,0.15)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] rounded-full p-1 bg-gradient-to-br from-[#966D2F] via-[#C59B4E] to-[#E4C06A] cursor-pointer group shadow-[0_0_18px_rgba(197,155,78,0.18)]"
      >
        <div className="w-full h-full rounded-full overflow-hidden relative">
          <img
            src="avatar2.png"
            alt="Nadia"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{ transform: 'translateZ(20px)' }}
          />
          {/* Reflet lumineux qui balaie l'image au survol */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/0 to-transparent group-hover:via-white/15 transition-all duration-700 -translate-x-full group-hover:translate-x-full" />
        </div>
      </motion.div>
    </motion.div>
  )
}

const Hero = () => {
  const [stars] = useState(() => generateStars(80))

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-b from-[#111619] via-[#1A2024] to-[#111619]"
    >
      {/* ✨ Étoiles animées */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <ParticleBackground />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">

          {/* Colonne gauche */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3 lg:space-y-4"
          >
            {/* Nom */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              <span className="text-white">Zayrin </span>
              <br />
              <span className="bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] bg-clip-text text-transparent">
                KALTESSE
              </span>
            </motion.h1>

            {/* 🎬 Titre : rotation entre plusieurs rôles */}
            <motion.div variants={itemVariants} className="min-h-[2.5rem] flex items-center overflow-hidden">
              <AnimatedTitle />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-[#B8B8B8] text-sm md:text-base max-w-xl leading-relaxed"
            >
              Passionnée par la conception et le développement d'applications web et de plateformes numériques. Expérience dans des projets innovants, allant du site e-commerce aux applications de gestion, avec maîtrise de Java, Angular et Spring Boot. 
            </motion.p>

            {/* Contact */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 text-gray-300 text-xs md:text-sm"
            >
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-[#E4C06A] shrink-0" />
                Casablanca, Maroc
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-[#E4C06A] shrink-0" />
                Zayrin.Kaltesse.dev@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-[#E4C06A] shrink-0" />
                0637145728
              </span>
            </motion.div>

            {/* CTA */}
            <motion.a
              href="/CV_Zayrin_Kaltesse.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block px-8 py-3 rounded-full font-semibold text-[#FFFFFF] gold-gradient shadow-lg shadow-[#966D2F]/30 hover:shadow-[#C59B4E]/40 transition-shadow"
            >
              Voir mon CV
            </motion.a>

            {/* Icônes sociales */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex items-center gap-3 pt-1"
            >
              <motion.a
                href="https://github.com/nadia-elamrani-dev"
                aria-label="GitHub"
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-3 rounded-full bg-[#1A2024]/80 border border-[#2D3439] text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#2D3439] transition-colors"
              >
                <Github size={18} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/nadia-elamrani-dev"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-3 rounded-full bg-[#1A2024]/80 border border-[#2D3439] text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#2D3439] transition-colors"
              >
                <Linkedin size={18} />
              </motion.a>
              <motion.a
                href="mailto:nadia.elamrani.dev@gmail.com"
                aria-label="Email"
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-3 rounded-full bg-[#1A2024]/80 border border-[#2D3439] text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#2D3439] transition-colors"
              >
                <Mail size={18} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Colonne droite : photo + badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex justify-center lg:justify-end items-center py-12 lg:py-0"
          >
            {/* 🖼️ Photo : flottement + tilt 3D interactif */}
            <TiltPhoto />
          </motion.div>
        </div>

        {/* Flèche scroll */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white/60 cursor-pointer hover:text-white/90 transition-colors"
            onClick={() => scrollTo('apropos')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
