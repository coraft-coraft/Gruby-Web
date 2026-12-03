import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SegmentedControl } from './SegmentedControl'

describe('SegmentedControl', () => {
  it('모든 탭 텍스트가 렌더되어야 한다', () => {
    // given
    const onChange = vi.fn()

    // when
    render(<SegmentedControl tabs={['일간', '주간']} selectedIndex={0} onChange={onChange} />)

    // then
    expect(screen.getByText('일간')).toBeInTheDocument()
    expect(screen.getByText('주간')).toBeInTheDocument()
  })

  it('비선택 탭을 클릭하면 onChange가 해당 인덱스로 호출되어야 한다', async () => {
    // given
    const onChange = vi.fn()
    render(<SegmentedControl tabs={['일간', '주간']} selectedIndex={0} onChange={onChange} />)

    // when
    await userEvent.click(screen.getByText('주간'))

    // then
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('이미 선택된 탭을 클릭하면 onChange가 호출되지 않아야 한다', async () => {
    // given
    const onChange = vi.fn()
    render(<SegmentedControl tabs={['일간', '주간']} selectedIndex={0} onChange={onChange} />)

    // when
    await userEvent.click(screen.getByText('일간'))

    // then
    expect(onChange).not.toHaveBeenCalled()
  })
})
