import { motion } from 'framer-motion'

export default function LoveLetter({ onSurprise }) {
  return (
    <motion.div
      className="letter-card mx-auto w-full max-w-[300px] pointer-events-auto"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 180,
        damping: 16,
        delay: 0.45,
      }}
    >
      <p className="mb-4 text-sm leading-relaxed text-rose-700 align-center">
        Cayangku cintakuuu happy valentine day! Incan senenggg banget bisa ngerayain valentine lagi, sekarang Valentine yang ke-2 looh cayang, semoga bisa terus sampai Valentine yang ke &infin; HEHEHEHHEHEHEHEHE, mwahh love you sayangkuuu dari Incan ndut 💖
      </p>
      <button
        type="button"
        className="flex w-full items-center justify-center rounded-full bg-rose-500 px-4 py-3 text-2xl font-semibold text-white shadow-soft"
        onClick={onSurprise}
        aria-label="Klik untuk kejutan"
      >
        <span aria-hidden>🌸</span>
      </button>
    </motion.div>
  )
}
