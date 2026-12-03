import * as stylex from '@stylexjs/stylex'
import { bgColors, neutralColors } from '@/shared/tokens/colors.stylex'
import { fontWeight } from '@/shared/tokens/typography.stylex'

interface PracticeCardProps {
  id: number
  name: string
  bestBpm: number
  bpmHistory: number[]
  onClick: (id: number) => void
}

function Sparkline({ bpmHistory }: { bpmHistory: number[] }) {
  if (bpmHistory.length === 0) return null

  const min = Math.min(...bpmHistory)
  const max = Math.max(...bpmHistory)

  const getY = (bpm: number) => {
    if (min === max) return 8
    return 12 - ((bpm - min) / (max - min)) * 12
  }

  const points = bpmHistory.map((bpm, index) => ({
    x: index * 20,
    y: getY(bpm),
  }))

  return (
    <svg viewBox="0 0 80 16" width={80} height={16}>
      {points.slice(0, -1).map((point, index) => (
        <line
          key={index}
          x1={point.x}
          y1={point.y}
          x2={points[index + 1].x}
          y2={points[index + 1].y}
          stroke="rgba(198,26,40,0.5)"
          strokeWidth="1"
        />
      ))}
      {points.map((point, index) => (
        <circle key={index} cx={point.x} cy={point.y} r="2" fill="#C61A28" />
      ))}
    </svg>
  )
}

export function PracticeCard({ id, name, bestBpm, bpmHistory, onClick }: PracticeCardProps) {
  const handleClick = () => {
    console.log('navigate to practice detail:', id)
    onClick(id)
  }

  return (
    <div {...stylex.props(s.card)} onClick={handleClick}>
      <span {...stylex.props(s.name)}>{name}</span>
      <div {...stylex.props(s.sparklineWrapper)}>
        <Sparkline bpmHistory={bpmHistory} />
      </div>
      <span {...stylex.props(s.bestBpm)}>최고 BPM {bestBpm}</span>
      <img src="/icons/icon-chevron-right.svg" width={20} height={20} {...stylex.props(s.chevron)} alt="" />
    </div>
  )
}

const s = stylex.create({
  card: {
    backgroundColor: bgColors.surface,
    borderRadius: '16px',
    height: '72px',
    position: 'relative',
    cursor: 'pointer',
  },
  name: {
    position: 'absolute',
    top: '14px',
    left: '16px',
    fontWeight: fontWeight.semiBold,
    fontSize: '15px',
    color: neutralColors.white,
  },
  sparklineWrapper: {
    position: 'absolute',
    bottom: '12px',
    left: '16px',
  },
  bestBpm: {
    position: 'absolute',
    top: '50%',
    right: '40px',
    transform: 'translateY(-50%)',
    fontWeight: fontWeight.bold,
    fontSize: '14px',
    color: neutralColors.white,
  },
  chevron: {
    position: 'absolute',
    top: '50%',
    right: '16px',
    transform: 'translateY(-50%)',
  },
})
