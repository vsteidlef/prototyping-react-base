import { createTheme as createMuiTheme } from '@mui/material'
import type { Theme, ThemeOptions } from '@mui/material/styles'

import { createComponents } from './create-components'
import { createPalette } from './create-palette'
import { createShadows, elevationOverlays, getElevationOverlay } from './create-shadows'
import { createTypography, monoTypography } from './create-typography'

export function createTheme() {
  const palette = createPalette()
  const components = createComponents({ palette })
  const shadows = createShadows()
  const typography = createTypography()

  const theme = createMuiTheme({
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1440
      }
    },
    components: components as ThemeOptions['components'],
    palette: palette as ThemeOptions['palette'],
    shadows: shadows as ThemeOptions['shadows'],
    shape: {
      borderRadius: 4  // Default border radius from Figma Design System
    },
    typography
  } as ThemeOptions) as Theme & {
    elevation: {
      overlays: typeof elevationOverlays
      overlay: typeof getElevationOverlay
    }
  }

  // Add elevation overlay colors to theme for easy access
  // Usage: theme.elevation.overlay(1) or theme.elevation.overlays['01dp']
  theme.elevation = {
    overlays: elevationOverlays,
    overlay: getElevationOverlay
  }

  return theme
}

// Export utilities for elevation overlays
export { elevationOverlays, getElevationOverlay }

// Export mono typography for custom usage
export { monoTypography }

// Re-export color definitions for direct access
export * from './colors'
