import { useState } from 'react'
import * as stylex from '@stylexjs/stylex'
import { Appbar } from '@/shared/ui/Appbar'
import { SegmentedControl } from '@/shared/ui/SegmentedControl'
import { PracticeCard } from '@/widgets/practice/ui/PracticeCard'
import { s } from './index.stylex'

const PRACTICE_ITEMS = [
  { id: 1, name: '오픈 코드 스트로크', bestBpm: 120, bpmHistory: [100, 95, 110, 120] },
  { id: 2, name: '파워코드 이동', bestBpm: 100, bpmHistory: [80, 85, 80, 100] },
  { id: 3, name: '핑거피킹 패턴', bestBpm: 80, bpmHistory: [60, 65, 70, 80] },
]

export function Practice() {
  const [selectedTab, setSelectedTab] = useState<0 | 1>(0)

  return (
    <div {...stylex.props(s.page)}>
      <Appbar
        left={<span>연습</span>}
        right={<img src="/icons/icon-plus.svg" alt="" />}
      />
      <div {...stylex.props(s.segmentedControlWrapper)}>
        <SegmentedControl
          tabs={['일간', '주간']}
          selectedIndex={selectedTab}
          onChange={(index) => setSelectedTab(index as 0 | 1)}
        />
      </div>
      <section {...stylex.props(s.section)}>
        <div {...stylex.props(s.sectionHeader)}>
          <span {...stylex.props(s.sectionTitle)}>기본기</span>
          <span {...stylex.props(s.sectionCount)}>{PRACTICE_ITEMS.length}개</span>
        </div>
        {PRACTICE_ITEMS.length === 0 && (
          <div {...stylex.props(s.emptyCard)}>
            <span {...stylex.props(s.emptyCardText)}>연습 항목이 없어요</span>
          </div>
        )}
        {PRACTICE_ITEMS.length > 0 && (
          <div {...stylex.props(s.cardList)}>
            {PRACTICE_ITEMS.map((item) => (
              <PracticeCard
                key={item.id}
                id={item.id}
                name={item.name}
                bestBpm={item.bestBpm}
                bpmHistory={item.bpmHistory}
                onClick={(id) => console.log('navigate to practice detail:', id)}
              />
            ))}
          </div>
        )}
      </section>
      <div {...stylex.props(s.divider)} />
      <section {...stylex.props(s.songSection)}>
        <div {...stylex.props(s.sectionHeader)}>
          <span {...stylex.props(s.sectionTitle)}>곡</span>
          <span {...stylex.props(s.sectionSubLabel)}>나중에 추가 예정</span>
        </div>
        <div {...stylex.props(s.emptyCard)}>
          <div {...stylex.props(s.emptyCardIcon)} />
          <span {...stylex.props(s.emptyCardText)}>곡 연습은 준비 중이에요</span>
        </div>
      </section>
    </div>
  )
}
