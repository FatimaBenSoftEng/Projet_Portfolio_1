import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Sparkles } from 'lucide-react'

const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/ZayrinKaltesse',
    label: 'GitHub',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/zayrin-kaltesse',
    label: 'LinkedIn',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/zayrin.kaltesse',
    label: 'Instagram',
  },
]

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="contact"
      ref={ref}
      className="min-h-screen py-16 px-4 md:px-6 lg:px-8 relative flex items-center"
    >
      <div className="container mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Me Contacter</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-[#966D2F] via-[#C59B4E] to-[#E4C06A] mx-auto mb-4" />

          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Vous avez un projet ou souhaitez collaborer ?
            <span className="text-[#E4C06A] font-semibold">
              {' '}Discutons ensemble !
            </span>
          </p>
        </motion.div>

        {/* Bento de contact */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-5 max-w-5xl mx-auto"
        >

          {/* Carte profil — grande, avec photo */}
          <motion.div
            variants={tileVariants}
            className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden glass min-h-[280px]"
          >
            <img
              src="/avatar2.png"
              alt="Zayrin Kaltesse"
              className="w-full h-full object-cover object-top absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111619] via-[#111619]/40 to-transparent" />

            <span className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-green-400/30">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-xs font-semibold">Disponible</span>
            </span>

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white font-bold text-2xl">Zayrin</h3>
              <p className="text-[#E4C06A] font-semibold">KALTESSE</p>
              <p className="text-gray-300 text-sm mt-1">Développeuse Full Stack — Casablanca, Maroc</p>
            </div>
          </motion.div>

          {/* Email */}
          <motion.a
            variants={tileVariants}
            href="mailto:Zayrin.Kaltesse.dev@gmail.com"
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-2xl p-6 glass flex items-center gap-4 group"
          >
            <div className="p-3 gold-gradient rounded-xl shrink-0">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 mb-0.5">Email</p>
              <p className="text-white text-sm font-semibold group-hover:text-[#E4C06A] truncate">
                Zayrin.Kaltesse.dev@gmail.com
              </p>
            </div>
          </motion.a>

          {/* Téléphone */}
          <motion.a
            variants={tileVariants}
            href="tel:+212637145728"
            whileHover={{ y: -4 }}
            className="rounded-2xl p-6 glass flex flex-col justify-center gap-3 group"
          >
            <div className="p-3 bg-gradient-to-r from-[#966D2F] to-[#C59B4E] rounded-xl w-fit">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Téléphone</p>
              <p className="text-white text-sm font-semibold group-hover:text-[#E4C06A]">
                +212 637145728
              </p>
            </div>
          </motion.a>

          {/* Localisation */}
          <motion.div
            variants={tileVariants}
            whileHover={{ y: -4 }}
            className="rounded-2xl p-6 glass flex flex-col justify-center gap-3"
          >
            <div className="p-3 bg-gradient-to-r from-[#C59B4E] to-[#E4C06A] rounded-xl w-fit">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Localisation</p>
              <p className="text-white text-sm font-semibold">Casablanca, Maroc 🇲🇦</p>
            </div>
          </motion.div>

          {/* Spécialité */}
          <motion.div
            variants={tileVariants}
            whileHover={{ y: -4 }}
            className="md:col-span-2 rounded-2xl p-6 glass flex items-center gap-4"
          >
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl shrink-0">
              <Sparkles className="w-5 h-5 text-[#E4C06A]" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Spécialité</p>
              <p className="text-white text-sm font-semibold">Développement Full Stack</p>
              <p className="text-gray-400 text-xs mt-0.5">React · Node.js · Spring Boot</p>
            </div>
          </motion.div>

          {/* Réseaux sociaux */}
          <motion.div
            variants={tileVariants}
            className="md:col-span-2 rounded-2xl p-6 glass flex items-center justify-between"
          >
            <p className="text-xs text-gray-500 uppercase tracking-widest">Réseaux</p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Contact
