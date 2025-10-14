'use client'
import { useRef } from 'react'
import { InlineWidget } from 'react-calendly'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { motion } from 'framer-motion'

export default function CalendarWidget() {
  const widgetRef = useRef<HTMLDivElement>(null)

  const revealVariants = {
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        delay: 0.2,
        duration: 0.6,
      },
    },
    hidden: {
      filter: 'blur(10px)',
      y: 30,
      opacity: 0,
    },
  }

  return (
    <div ref={widgetRef}>
      <TimelineContent
        as="div"
        animationNum={0}
        timelineRef={widgetRef}
        customVariants={revealVariants}
      >
        <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-gray-200 bg-white">
          <InlineWidget
            url="https://calendly.com/nett-stillaset/intro"
            styles={{
              height: '700px',
              minWidth: '100%',
            }}
          />
        </div>
      </TimelineContent>
    </div>
  )
}
