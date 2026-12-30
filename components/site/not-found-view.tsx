'use client'

import styled from '@emotion/styled'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Container } from '@/components/ui/container'

const Shell = styled.section`
  display: grid;
  place-items: center;
  min-height: 62vh;
  padding-block: clamp(3.5rem, 9vw, 7rem);
`

const Panel = styled(Card)`
  max-width: 38rem;
  padding: ${({ theme }) => theme.space[10]};
  text-align: center;
`

const Code = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[4]};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.04em;
  line-height: 1;
`

const Title = styled.h1`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: clamp(1.85rem, 4vw, 2.5rem);
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  letter-spacing: -0.03em;
  line-height: 1.1;
`

const Text = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 ${({ theme }) => theme.space[8]};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.65;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.space[3]};
`

export function NotFoundView() {
  return (
    <Shell aria-labelledby="not-found-title">
      <Container>
        <Panel>
          <Badge $tone="accent">404</Badge>
          <Code>Not found</Code>
          <Title id="not-found-title">This page does not exist.</Title>
          <Text>
            The link may be outdated or the route was renamed. Everything in the
            showcase lives on the home page, and the streaming demo has its own
            route.
          </Text>
          <Actions>
            <ButtonLink href="/" $variant="primary">
              Back to the showcase
            </ButtonLink>
            <ButtonLink href="/streaming" $variant="secondary">
              Open the streaming demo
            </ButtonLink>
          </Actions>
        </Panel>
      </Container>
    </Shell>
  )
}
