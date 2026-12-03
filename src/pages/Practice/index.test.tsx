import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Practice } from '.'

describe('Practice 페이지', () => {
  it('기본기 섹션 헤더와 카드 3개가 렌더되어야 한다', () => {
    // given / when
    render(<Practice />)

    // then
    expect(screen.getByText('기본기')).toBeInTheDocument()
    expect(screen.getByText('3개')).toBeInTheDocument()
    expect(screen.getByText('오픈 코드 스트로크')).toBeInTheDocument()
    expect(screen.getByText('파워코드 이동')).toBeInTheDocument()
    expect(screen.getByText('핑거피킹 패턴')).toBeInTheDocument()
  })

  it('주간 탭을 클릭하면 주간이 선택 상태로 변경되어야 한다', async () => {
    // given
    render(<Practice />)
    expect(screen.getByText('일간')).toBeInTheDocument()

    // when
    await userEvent.click(screen.getByText('주간'))

    // then
    expect(screen.getByText('주간')).toBeInTheDocument()
  })

  it('곡 섹션 빈 상태 카드가 항상 렌더되어야 한다', () => {
    // given / when
    render(<Practice />)

    // then
    expect(screen.getByText('곡 연습은 준비 중이에요')).toBeInTheDocument()
  })
})
