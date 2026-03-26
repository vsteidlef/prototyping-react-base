import { alpha } from '@mui/material/styles'

import {
  blue,
  primary as primaryColors,
  error,
  info,
  neutral,
  success,
  warning,
  surface,
  onSurface,
  onPrimary,
  statesPrimaryOverlay,
  statesBlackOverlay,
  statesWhiteOverlay,
  outline
} from './colors'

export function createPalette() {
  return {
    action: {
      active: neutral[500],
      disabled: alpha(neutral[100], 0.38),
      disabledBackground: alpha(neutral[100], 0.12),
      focus: alpha(neutral[100], 0.12),
      hover: alpha(neutral[100], 0.04),
      selected: alpha(neutral[100], 0.12)
    },
    statesPrimaryOverlay,
    statesBlackOverlay,
    statesWhiteOverlay,
    background: {
      default: surface.main,     // #000B14 - Main surface color
      paper: surface.paper       // #121212 - Elevated surface
    },
    divider: outline,            // rgba(255, 255, 255, 0.12)
    error,
    info,
    mode: 'dark' as const,
    neutral,
    primary: blue,
    primaryColors,
    success,
    // Icon colors for dark theme
    icon: {
      main: onSurface.mediumEmphasis,     // rgba(255, 255, 255, 0.60)
      active: neutral[100]                 // #C8D2E4
    },
    text: {
      primary: onSurface.highEmphasis,    // rgba(255, 255, 255, 0.87)
      secondary: onSurface.mediumEmphasis, // rgba(255, 255, 255, 0.60)
      disabled: onSurface.disabled         // rgba(255, 255, 255, 0.38)
    },
    // On Primary text colors (for text on primary-colored backgrounds)
    onPrimary: {
      primary: onPrimary.highEmphasis,    // rgba(0, 0, 0, 1)
      secondary: onPrimary.mediumEmphasis, // rgba(0, 0, 0, 0.74)
      disabled: onPrimary.disabled         // rgba(0, 0, 0, 0.38)
    },
    warning,
    // Surface variants
    surface: {
      main: surface.main,
      paper: surface.paper,
      overlay: surface.overlay
    },
    // Outline color
    outline: outline
  }
}
