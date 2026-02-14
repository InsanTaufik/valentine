import { AnimatePresence, motion } from 'framer-motion'

export default function ValentineQuestion({
  onYes,
  onNo,
  yesScale,
  yesProgress,
  noScale,
  noOffset,
  noHidden,
  noCount,
}) {
  const yesShiftX = -22 + 22 * yesProgress
  const yesShiftY = -2 * yesProgress
  const trollMessages = [
    'iii kok nda? ku da ciap loh 😜',
    'nda lagi? Nanti aku ngambek aaaahh 😗',
    'was lo, tombol-nya makin kecil~',
    'cayangggg... jangan gitu iiii 😭',
    'HAHAAHAHAHAH ILANG KAN 🥰',
    'Klik YES aja biar aman, hehe 😏',
  ]
  const trollText =
    noCount > 0
      ? trollMessages[noCount % trollMessages.length]
      : 'klik cayang yayayayayaya 💘'

  return (
    <div className="space-y-6">
      <div className="portrait-card">
        <img
          src="/images/portrait-placeholder.jpg"
          alt="Foto portrait"
          className="portrait-image"
        />
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-400">
          HALOO HEHEHEHEHE
        </p>
        <h1 className="font-display text-4xl text-rose-600">Cayang...</h1>
        <p className="text-xl font-semibold text-rose-700">
          mau jadi Valentine-ku nggak?
        </p>
        <p className="text-sm text-rose-400">
          ah ini mah fix dia mau yakannnn 😚
        </p>
      </div>

      <div className="mx-auto flex w-full max-w-[340px] items-center justify-center gap-3">
        <motion.button
          type="button"
          className="flex-1 rounded-full bg-white/90 px-4 py-3 text-sm font-semibold text-rose-600 shadow-soft"
          animate={{
            x: yesShiftX,
            y: yesShiftY,
          }}
          transition={{ type: 'spring', stiffness: 180, damping: 16 }}
          whileTap={{ scale: 0.98 }}
          onClick={onYes}
        >
          IYA CAYANGGG 💖
        </motion.button>

        <AnimatePresence>
          {!noHidden && (
            <motion.button
              type="button"
              className="flex-1 rounded-full border border-white bg-rose-100 px-4 py-3 text-sm font-semibold text-rose-500 shadow"
              initial={{ scale: 1, opacity: 1 }}
              animate={{
                scale: noScale,
                opacity: 1,
                x: noOffset.x,
                y: noOffset.y,
              }}
              exit={{ scale: 0.1, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              style={{ transform: 'translate(-50%, -50%)' }}
              whileTap={{ scale: Math.max(noScale - 0.1, 0.2) }}
              onClick={onNo}
            >
              emm... nggak dulu deh
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <p className="text-xs text-rose-400">{trollText}</p>
    </div>
  )
}
