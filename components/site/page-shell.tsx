'use client'

import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { SkipLink } from './skip-link'

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
`

const Main = styled.main`
  flex: 1;
`

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <Shell>
      <SkipLink />
      <SiteHeader />
      <Main id="main">{children}</Main>
      <SiteFooter />
    </Shell>
  )
}
