import { keyframes } from '@emotion/react'

/**
 * Original with-emotion bounce keyframes, shared by the styled and motion
 * sections so both demonstrate the same animation value.
 */
export const bounce = keyframes`
  from {
    transform: scale(1.01);
  }
  to {
    transform: scale(0.99);
  }
`
