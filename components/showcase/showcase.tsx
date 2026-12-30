'use client'

import { FoundationsSection } from './foundations-section'
import { Hero } from './hero'
import { MotionSection } from './motion-section'
import { PlaygroundSection } from './playground-section'
import { StyledSection } from './styled-section'
import { ThemingSection } from './theming-section'

export function Showcase() {
  return (
    <>
      <Hero />
      <FoundationsSection />
      <StyledSection />
      <PlaygroundSection />
      <MotionSection />
      <ThemingSection />
    </>
  )
}
