import * as stylex from '@stylexjs/stylex'

type SkeletonProps = {
  /** 크기·모양(width, height, borderRadius 등)을 지정해요 */
  style?: stylex.StyleXStyles
}

export function Skeleton({ style }: SkeletonProps) {
  return (
    <div {...stylex.props(s.base, style)} aria-hidden="true">
      <div {...stylex.props(s.shimmer)} />
    </div>
  )
}

const s = stylex.create({
  base: {
    backgroundColor: '#2C2C30',
    position: 'relative',
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    inset: '0',
    backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%)',
    animationName: 'skeleton-shimmer',
    animationDuration: '1.5s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
})
