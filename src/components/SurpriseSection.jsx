import { useMemo } from 'react'
import { motion } from 'framer-motion'
import PhotoUpload from './PhotoUpload.jsx'

const buildPetals = (count) =>
  Array.from({ length: count }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 4 + Math.random() * 3,
    size: 10 + Math.random() * 16,
    rotate: Math.random() * 360,
  }))

export default function SurpriseSection({ onReset }) {
  const petals = useMemo(() => buildPetals(22), [])

  return (
    <div className="relative space-y-6">
      <div className="petal-field" aria-hidden>
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="petal"
            style={{
              left: `${petal.left}%`,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration}s`,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              transform: `rotate(${petal.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="flower-popup relative z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14 }}
      >
        🌸
      </motion.div>

      <div className="relative z-10 space-y-2">
        <h2 className="text-2xl font-semibold text-rose-600">
          Surprise buat cayangku yang paling cantik!
        </h2>
        <p className="text-sm text-rose-500">
          YA ALLAH CANTIKNYAAAA UCUCUCUCU
        </p>
      </div>

      <div className="relative z-10">
        <PhotoUpload />
      </div>

      <button
        type="button"
        onClick={onReset}
        className="relative z-10 w-full rounded-full border border-rose-200 bg-white/90 px-4 py-3 text-sm font-semibold text-rose-500 shadow"
      >
        Ulang dari awal, mau liat lagi munyu-nya 😚
      </button>
    </div>
  )
}
