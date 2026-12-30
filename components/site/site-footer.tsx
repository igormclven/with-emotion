'use client'

import styled from '@emotion/styled'
import { ExternalLinkIcon } from '@/components/icons'
import { Container } from '@/components/ui/container'

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-block: ${({ theme }) => theme.space[10]};
  background-color: ${({ theme }) => theme.colors.surface};
`

const Inner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[6]};
`

const Blurb = styled.div`
  max-width: 28rem;
`

const Brand = styled.p`
  margin: 0 0 ${({ theme }) => theme.space[2]};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`

const Note = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  line-height: 1.6;
`

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => `${theme.space[2]} ${theme.space[5]}`};
  margin: 0;
  padding: 0;
  list-style: none;
`

const FooterLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  text-decoration: none;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`

const LINKS = [
  { href: 'https://emotion.sh/docs/introduction', label: 'Emotion docs' },
  { href: 'https://nextjs.org/docs', label: 'Next.js docs' },
  { href: 'https://github.com/igormclven/with-emotion', label: 'Source' },
]

export function SiteFooter() {
  return (
    <Footer>
      <Container>
        <Inner>
          <Blurb>
            <Brand>with-emotion</Brand>
            <Note>
              A reference showcase of Emotion in the Next.js App Router. Not affiliated with
              Emotion or Vercel.
            </Note>
          </Blurb>
          <Links aria-label="Reference links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <FooterLink href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                  <ExternalLinkIcon aria-hidden="true" />
                </FooterLink>
              </li>
            ))}
          </Links>
        </Inner>
      </Container>
    </Footer>
  )
}
