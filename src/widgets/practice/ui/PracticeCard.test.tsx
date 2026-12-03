import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PracticeCard } from './PracticeCard'

describe('PracticeCard', () => {
  it('연습명과 최고 BPM이 렌더되어야 한다', () => {
    // given
    const props = { id: 1, name: '오픈 코드 스트로크', bestBpm: 120, bpmHistory: [100, 95, 110, 120], onClick: vi.fn() }

    // when
    render(<PracticeCard {...props} />)

    // then
    expect(screen.getByText('오픈 코드 스트로크')).toBeInTheDocument()
    expect(screen.getByText('최고 BPM 120')).toBeInTheDocument()
  })

  it('카드를 클릭하면 console.log가 id와 함께 호출되어야 한다', async () => {
    // given
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
    const props = { id: 1, name: '오픈 코드 스트로크', bestBpm: 120, bpmHistory: [100, 95, 110, 120], onClick: vi.fn() }
    render(<PracticeCard {...props} />)

    // when
    await userEvent.click(screen.getByText('오픈 코드 스트로크'))

    // then
    expect(consoleSpy).toHaveBeenCalledWith('navigate to practice detail:', 1)
    consoleSpy.mockRestore()
  })

  it('bpmHistory가 4개 미만이면 있는 개수만큼 circle이 렌더되어야 한다', () => {
    // given
    const props = { id: 2, name: '파워코드 이동', bestBpm: 100, bpmHistory: [80, 100], onClick: vi.fn() }

    // when
    const { container } = render(<PracticeCard {...props} />)

    // then
    const circles = container.querySelectorAll('circle')
    expect(circles).toHaveLength(2)
  })
})
