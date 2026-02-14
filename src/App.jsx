import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ValentineQuestion from './components/ValentineQuestion.jsx'
import Envelope from './components/Envelope.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import SurpriseSection from './components/SurpriseSection.jsx'
import FlowerDance from './components/FlowerDance.jsx'

const pageMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.3 } },
}

const randomOffset = () => ({
  x: Math.round((Math.random() - 0.5) * 80),
  y: Math.round((Math.random() - 0.5) * 50),
})

export default function App() {
  const [stage, setStage] = useState('question')
  const [noCount, setNoCount] = useState(0)
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 })
  const [heartsExiting, setHeartsExiting] = useState(false)
  const musicRef = useRef(null)

  const noScale = useMemo(() => Math.pow(0.7, noCount), [noCount])
  const noHidden = noScale < 0.25
  const yesScale = 1
  const yesProgress = Math.min(noCount / 4, 1)

  const handleNo = () => {
    setNoCount((current) => current + 1)
    setNoOffset(randomOffset())
  }

  const handleYes = () => {
    try {
      const audio = new Audio('/audio/yes.mp3')
      audio.volume = 0.6
      audio.play().catch(() => {})
    } catch {
      // Optional sound effect, ignore failures when file is missing.
    }
    setStage('envelope')
  }

  const handlePlayMusic = () => {
    if (!musicRef.current) {
      musicRef.current = new Audio('/music/romance.mp3')
      musicRef.current.loop = true
      musicRef.current.volume = 0.6
    }
    musicRef.current.play().catch(() => {})
  }

  const handleReset = () => {
    setStage('question')
    setNoCount(0)
    setNoOffset({ x: 0, y: 0 })
    setHeartsExiting(false)
  }

  const handleSurprise = () => {
    setHeartsExiting(true)
    window.setTimeout(() => {
      setStage('surprise')
      setHeartsExiting(false)
    }, 550)
  }

  const backgroundClass =
    stage === 'surprise' ? 'valentine-bg valentine-bg--bright' : 'valentine-bg'

  return (
    <div className={backgroundClass}>
      <main className="relative flex min-h-[100svh] items-center justify-center px-4 py-10">
        <AnimatePresence mode="wait">
          {stage === 'question' && (
            <motion.section
              key="question"
              {...pageMotion}
              className="w-full max-w-[414px] text-center"
            >
              <ValentineQuestion
                onYes={handleYes}
                onNo={handleNo}
                yesScale={yesScale}
                yesProgress={yesProgress}
                noScale={noScale}
                noOffset={noOffset}
                noHidden={noHidden}
                noCount={noCount}
              />
            </motion.section>
          )}

          {stage === 'envelope' && (
            <motion.section
              key="envelope"
              {...pageMotion}
              className="w-full max-w-[414px] text-center"
            >
              <Envelope
                isOpen={false}
                onClick={() => {
                  handlePlayMusic()
                  setStage('letter')
                }}
                title="HAHAHA YESSSS! Buka surat dari aku ya, cayang 💌"
              />
            </motion.section>
          )}

          {stage === 'letter' && (
            <motion.section
              key="letter"
              {...pageMotion}
              className="relative flex w-full max-w-[414px] flex-col items-center justify-center gap-4 text-center"
            >
              <FlowerDance isExiting={heartsExiting} />
              <Envelope isOpen />
              <div className="letter-overlay">
                <LoveLetter onSurprise={handleSurprise} />
              </div>
            </motion.section>
          )}

          {stage === 'surprise' && (
            <motion.section
              key="surprise"
              {...pageMotion}
              className="w-full max-w-[414px] text-center"
            >
              <SurpriseSection onReset={handleReset} />
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
