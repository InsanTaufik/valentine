const POSITIONS = [
  { top: '4%', left: '6%', side: 'left' },
  { top: '4%', right: '7%', side: 'right' },
  { top: '12%', left: '2%', side: 'left' },
  { top: '14%', right: '3%', side: 'right' },
  { top: '26%', left: '1%', side: 'left' },
  { top: '30%', right: '2%', side: 'right' },
  { top: '44%', left: '1%', side: 'left' },
  { top: '46%', right: '2%', side: 'right' },
  { bottom: '34%', left: '2%', side: 'left' },
  { bottom: '36%', right: '3%', side: 'right' },
  { bottom: '18%', left: '2%', side: 'left' },
  { bottom: '20%', right: '3%', side: 'right' },
  { bottom: '6%', left: '7%', side: 'bottom' },
  { bottom: '6%', right: '6%', side: 'bottom' },
]

const HEARTS = ['💘', '💝', '💖', '💌', '💞']

export default function FlowerDance({ isExiting }) {
  return (
    <div
      className={`flower-dance${isExiting ? ' flower-dance--exit' : ''}`}
      aria-hidden
    >
      {POSITIONS.map((position, index) => (
        <span
          key={index}
          className={`flower-dance__item flower-dance__item--${position.side}`}
          style={{
            ...position,
            animationDelay: `${index * 0.15}s`,
            animationDuration: `${2.2 + (index % 4) * 0.35}s`,
            fontSize: `${1.3 + (index % 3) * 0.25}rem`,
          }}
        >
          {HEARTS[index % HEARTS.length]}
        </span>
      ))}
    </div>
  )
}
