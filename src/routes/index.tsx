import { createFileRoute } from '@tanstack/react-router'
import * as stylex from '@stylexjs/stylex'

export const Route = createFileRoute('/')({
  component: Home,
})

const styles = stylex.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
  },
})

function Home() {
  return (
    <div {...stylex.props(styles.container)}>
      <h1 {...stylex.props(styles.title)}>Gruby</h1>
    </div>
  )
}
