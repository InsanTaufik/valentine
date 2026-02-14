import { motion } from 'framer-motion'

export default function Envelope({ isOpen, onClick, title, children }) {
  const clickable = Boolean(onClick)

  return (
    <div className="space-y-6">
      {title && <h2 className="text-xl font-semibold text-rose-600">{title}</h2>}
      <div className="flex items-center justify-center">
        <div className="envelope-shell">
          {children && (
            <motion.div
              className="envelope-letter"
              animate={{
                y: isOpen ? -40 : 24,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 170, damping: 16, delay: 0.4 }}
            >
              {children}
            </motion.div>
          )}
          <button
            type="button"
            onClick={onClick}
            disabled={!clickable}
            className="group disabled:cursor-default"
          >
            <div className="envelope">
              <div className="envelope-back" />
              <motion.div
                className="envelope-flap"
                animate={{ rotateX: isOpen ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              />
              <div className="envelope-front" />
            </div>
          </button>
        </div>
      </div>
      {!isOpen && (
        <p className="text-sm text-rose-400">
          Sentuh amplopnya ya, biar kebuka~
        </p>
      )}
    </div>
  )
}
