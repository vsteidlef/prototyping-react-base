/**
 * Typography configuration based on Figma Design System
 *
 * Headings: Space Grotesk
 *   - H1: Light 300, 96px, line-height 112px, letter-spacing 1px
 *   - H2: Light 300, 60px, line-height 72px
 *   - H3: Regular 400, 48px, line-height 56px
 *   - H4: Medium 500, 34px, line-height 36px
 *   - H5: Medium 500, 24px, line-height 24px, letter-spacing 0.18px
 *   - H6: Medium 500, 20px, line-height 24px, letter-spacing 0.15px
 *
 * Body/Subtitles: Roboto
 *   - Subtitle 1: SemiBold 600, 16px, line-height 24px
 *   - Subtitle 2: SemiBold 600, 14px, line-height 24px
 *   - Body 1: Regular 400, 16px, line-height 20px, letter-spacing -0.2px
 *   - Body 2: Regular 400, 14px, line-height 20px, letter-spacing -0.2px
 *   - Caption: Regular 400, 12px, line-height 16px
 *
 * Button: Space Grotesk Medium 500, 14px, line-height 16px
 * Overline: Space Grotesk Regular 400, 10px, letter-spacing 1px, uppercase
 *
 * Mono variants: Roboto Mono
 *   - Subtitle 1 Mono: Medium 500, 16px, line-height 24px
 *   - Subtitle 2 Mono: Medium 500, 14px, line-height 24px
 *   - Body 1 Mono: Regular 400, 16px, line-height 24px, letter-spacing -0.2px
 *   - Body 2 Mono: Regular 400, 14px, line-height 20px, letter-spacing -0.2px
 */

export const createTypography = () => {
  return {
    fontFamily:
      '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"',
    // Body styles - Roboto
    body1: {
      fontFamily: '"Roboto", regular',
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '24px',
      letterSpacing: '-0.2px'
    },
    body2: {
      fontFamily: '"Roboto", regular',
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '20px',
      letterSpacing: '-0.2px'
    },
    // Button - Space Grotesk
    button: {
      fontFamily: '"Space Grotesk", medium',
      fontSize: '14px',    // 14px
      lineHeight: '16px',        // 16px
      letterSpacing: 0,
      textTransform: 'none'
    },
    // Caption - Roboto
    caption: {
      fontFamily: '"Roboto", regular',
      fontSize: '12px',     // 12px
      fontWeight: 400,
      lineHeight: '16px',        // 16px
      letterSpacing: 0
    },
    // Subtitle styles - Roboto SemiBold
    subtitle1: {
      fontFamily: '"Roboto", semibold',
      fontSize: '16px',        // 16px
      fontWeight: 600,
      lineHeight: '24px'          // 24px
    },
    subtitle2: {
      fontFamily: '"Roboto", semibold',
      fontSize: '14px',    // 14px
      fontWeight: 600,
      lineHeight: '24px'         // 24px
    },
    // Overline - Space Grotesk
    overline: {
      fontFamily: '"Space Grotesk", regular',
      fontSize: '0.625rem',    // 10px
      fontWeight: 400,
      letterSpacing: '1px',
      lineHeight: 'auto',
      textTransform: 'uppercase'
    },
    // Heading styles - Space Grotesk
    h1: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 300,         // Light
      fontSize: '6rem',        // 96px
      lineHeight: 1.17,        // 112px
      letterSpacing: '1px'
    },
    h2: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 300,         // Light
      fontSize: '3.75rem',     // 60px
      lineHeight: 1.2          // 72px
    },
    h3: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 400,         // Regular
      fontSize: '3rem',        // 48px
      lineHeight: 1.17         // 56px
    },
    h4: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 500,         // Medium
      fontSize: '2.125rem',    // 34px
      lineHeight: 1.06         // 36px
    },
    h5: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 500,         // Medium
      fontSize: '1.5rem',      // 24px
      lineHeight: 1,           // 24px
      letterSpacing: '0.18px'
    },
    h6: {
      fontFamily: '"Space Grotesk", sans-serif',
      fontWeight: 500,         // Medium
      fontSize: '1.25rem',     // 20px
      lineHeight: 1.2,         // 24px
      letterSpacing: '0.15px'
    }
  }
}

// Mono typography variants for code/data display
export const monoTypography = {
  subtitle1Mono: {
    fontFamily: '"Roboto Mono", medium',
    fontSize: '16px',
    lineHeight: '24px'
  },
  subtitle2Mono: {
    fontFamily: '"Roboto Mono", semibold',
    fontSize: '14px',
    lineHeight: '24px'
  },
  body1Mono: {
    fontFamily: '"Roboto Mono", monospace',
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '-0.2px'
  },
  body2Mono: {
    fontFamily: '"Roboto Mono", monospace',
    fontSize: '14px',
    lineHeight: '20px',
    letterSpacing: '-0.2px'
  }
}
