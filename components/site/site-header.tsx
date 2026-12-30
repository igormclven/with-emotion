'use client'

import styled from '@emotion/styled'
import Link from 'next/link'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Container } from '@/components/ui/container'

const NAV_LINKS = [
  { href: '/#foundations', label: 'Foundations' },
  { href: '/#styled', label: 'Styled' },
  { href: '/#playground', label: 'Playground' },
  { href: '/#theming', label: 'Theming' },
  { href: '/streaming', label: 'Streaming' },
]

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  background-color: color-mix(in srgb, var(--color-bg) 86%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  min-height: 4.25rem;
`

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[3]};
  text-decoration: none;
  flex-shrink: 0;
`

const BrandMark = styled.span`
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.6rem;
  background: linear-gradient(
    135deg,
    var(--color-primary),
    var(--color-accent)
  );
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: -0.02em;
`

const BrandName = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: -0.01em;
`

const Nav = styled.nav`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: block;
  }
`

const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[1]};
  margin: 0;
  padding: 0;
  list-style: none;
`

const NavLink = styled(Link)`
  display: inline-flex;
  padding: ${({ theme }) => `${theme.space[2]} ${theme.space[3]}`};
  border-radius: ${({ theme }) => theme.radii.full};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  text-decoration: none;
  transition:
    color ${({ theme }) => theme.transitions.fast},
    background-color ${({ theme }) => theme.transitions.fast};

  &:hover {
    background-color: ${({ theme }) => theme.colors.surfaceMuted};
    color: ${({ theme }) => theme.colors.text};
  }
`

export function SiteHeader() {
  return (
    <Header>
      <Container>
        <Bar>
          <Brand href="/" aria-label="with-emotion, home">
            <BrandMark aria-hidden="true">em</BrandMark>
            <BrandName>with-emotion</BrandName>
          </Brand>
          <Nav aria-label="Primary">
            <NavList>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href}>{link.label}</NavLink>
                </li>
              ))}
            </NavList>
          </Nav>
          <ThemeToggle />
        </Bar>
      </Container>
    </Header>
  )
}
