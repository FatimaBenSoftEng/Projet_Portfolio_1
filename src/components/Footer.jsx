import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-4 md:px-6 lg:px-8 border-t border-[#2D3439]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-[#B8B8B8] flex items-center justify-center gap-2">
            Conçu et développé par{' '}
            <span className="text-[#C59B4E] font-semibold">
              Smart Design Studio
            </span>
          </p>
          <p className="text-[#B8B8B8]/70 text-sm mt-2">
            © {currentYear} Tous droits réservés
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer