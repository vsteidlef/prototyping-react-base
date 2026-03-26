import {
  createTheme,
  filledInputClasses,
  inputLabelClasses,
  outlinedInputClasses,
  paperClasses,
  tableCellClasses,
  alpha
} from '@mui/material'
import type { Theme } from '@mui/material/styles'
import type { createPalette } from './create-palette'

import { getElevationOverlay } from './create-shadows'

// Used only to create transitions
const muiTheme = createTheme()

/**
 * Abaqus Design System - Component Specifications
 * Based on Figma MCP Design System specifications
 * 
 * Design Tokens from Figma:
 * - Primary/600: #096DD9 (main brand color)
 * - Primary/400: #40A9FF (hover)
 * - Primary/500: #1890FF (active/focused)
 * - Primary/200: #91D5FF (light variant)
 * - Primary/300: #69C0FF
 * - Surface: #000B14 (background)
 * - Surface/paper: #121212
 * - On Surface/High Emphasis: rgba(255, 255, 255, 0.87)
 * - On Surface/Medium Emphasis: rgba(255, 255, 255, 0.60)
 * - On Surface/Disabled: rgba(255, 255, 255, 0.38)
 * - Outline: rgba(255, 255, 255, 0.12)
 * - Grayscale/900: #1C2637
 * - Grayscale/600: #4E5E76
 * - Grayscale/200: #AAB4CA
 * 
 * Typography from Figma:
 * - Headings: Space Grotesk (Light 300, Regular 400, Medium 500)
 * - Body: Roboto (Regular 400, Medium 500, SemiBold 600)
 * - Button: Space Grotesk Medium 500, 14px, 16px line-height
 * 
 * Border Radius from Figma:
 * - Button: 4px
 * - Card: 12px
 * - Chip: 100px (pill shape)
 * - FAB: 50px
 * - Tooltip: 4px
 */

type AppPalette = ReturnType<typeof createPalette> & {
  common?: { white?: string; black?: string }
}

export function createComponents(config: { palette: AppPalette }) {
  const { palette } = config

  return {
    // ============================================
    // MuiAvatar - Based on Figma node 1257-15546
    // Sizes: 24px, 32px, 40px
    // Content types: Text, Icon, Image
    // ============================================
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          letterSpacing: 0,
          fontFamily: '"Inter", regular',
          lineHeight: '24px'
          // backgroundColor: palette.neutral?.[200] || '#AAB4CA'
        },
        colorDefault: {
          backgroundColor: palette.neutral?.[200] || '#AAB4CA',
          color: palette.text?.secondary || '#FFFFFF'
        }
      },
      variants: [
        {
          props: { size: 'small' },
          style: ({ theme }: { theme: Theme }) => ({
            ...theme.typography.caption,
            width: 24,
            height: 24
          })
        },
        {
          props: { size: 'medium' },
          style: ({ theme }: { theme: Theme }) => ({
            ...theme.typography.body1,
            width: 32,
            height: 32
          })
        },
        {
          props: { size: 'large' },
          style: {
            fontFamily: '"Inter", regular',
            width: 40,
            height: 40,
            fontSize: 20
          }
        }
      ]
    },

    // ============================================
    // MuiAvatarGroup - Based on Figma node 1257-15546
    // Spacing: Small, Medium, Number
    // Max: 2, 3, 4, 5 avatars shown
    // ============================================
    MuiAvatarGroup: {
      styleOverrides: {
        root: {
          '& .MuiAvatar-root': {
            border: `2px solid ${'#FFFFFF'}`
          }
        }
      },
      defaultProps: {
        size: 'medium'
      },
      variants: [
        {
          props: { size: 'small' },
          style: {
            '& .MuiAvatar-root': {
              marginLeft: '-16px'
            }
          }
        },
        {
          props: { size: 'medium' },
          style: {
            '& .MuiAvatar-root': {
              marginLeft: '-8px'
            }
          }
        },
        {
          props: { size: 'large' },
          style: {
            '& .MuiAvatar-root': {
              marginLeft: '-4px'
            }
          }
        }
      ]
    },

    // ============================================
    // MuiBadge - Based on Figma node 1247-13977
    // Types: Standard, Dot
    // Colors: Primary, Default, Info, Error, Success, Warning
    // Font: Roboto Medium 12px, line-height 20px, letter-spacing 0.14px
    // ============================================
    MuiBadge: {
      styleOverrides: {
        root: {},
        badge: {
          // Font family not specified in Figma, using Roboto as fallback
          fontFamily: '"Roboto", regular',
          fontWeight: 500,
          fontSize: 12,
          lineHeight: '20px',
          letterSpacing: '0.14px'
        },
        dot: {
          width: 8,
          height: 8,
          borderRadius: '100px',
          backgroundColor: 'transparent'
        },
        standard: {
          borderRadius: '100px',
          // Ensure standard badges (with badgeContent/labels) have a background color
          // This will be overridden by color variants (colorPrimary, colorError, etc.)
          backgroundColor: alpha(getElevationOverlay(2), 0.12) || '#4E5E76',
          color: palette.common?.white || '#FFFFFF'
        },
        // Color variants for badges with labels - these apply to the badge element
        // These ensure badges with labels have colored backgrounds per Figma specs
        // Note: These only apply to standard badges (with badgeContent), not dot badges
        colorDefault: {
          backgroundColor: getElevationOverlay(8) || '#4E5E76',
          color: palette.common?.white || '#FFFFFF'
        },
        colorPrimary: {
          backgroundColor: palette.primary?.main || '#69C0FF',
          color: palette.common?.black || '#000000'
        },
        colorInfo: {
          backgroundColor: palette.info?.light || '#5CDBD3',
          color: palette.common?.black || '#000000'
        },
        colorError: {
          backgroundColor: palette.error?.light || '#FF7875',
          color: palette.common?.black || '#000000'
        },
        colorSuccess: {
          backgroundColor: palette.success?.light || '#95DE64',
          color: palette.common?.black || '#000000'
        },
        colorWarning: {
          backgroundColor: palette.warning?.light || '#FFC069',
          color: palette.common?.black || '#000000'
        }
      }
    },

    // ============================================
    // MuiBreadcrumbs - Based on Figma node 1259-21148
    // Separator: chevron_right icon
    // Link style: Roboto Regular 16px, line-height 24px
    // Colors: On Surface/Medium Emphasis for inactive, High Emphasis for active
    // ============================================
    MuiBreadcrumbs: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          ...theme.typography.body1,
          '& .MuiButtonBase-root': {
            backgroundColor:
              palette.surface?.overlay || 'rgba(255, 255, 255, 0.08)'
          }
        }),
        separator: {
          color: palette.text?.secondary || 'rgba(255, 255, 255, 0.87)',
          marginLeft: 8,
          marginRight: 8
        }
      }
    },

    MuiButton: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          ...theme.typography.button,
          borderRadius: '4px',
          gap: 0,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none'
          },
          minWidth: 'auto'
        }),
        sizeSmall: {
          padding: '6px 8px',
          minHeight: 32
        },
        sizeMedium: {
          padding: '8px 16px',
          minHeight: 40
        },
        sizeLarge: {
          padding: '10px 24px',
          minHeight: 48
        },
        contained: {
          border: 'none',
          '&.MuiButton-colorPrimary': {
            backgroundColor: palette.primary?.light || '#91D5FF',
            color: palette.onPrimary?.secondary || 'rgba(0, 0, 0, 0.74)',
            '&:hover': {
              backgroundColor: palette.primaryColors?.[400] || '#40A9FF'
            },
            '&:focus': {
              backgroundColor: palette.primaryColors?.[500] || '#1890FF'
            },
            '&:dragged': {
              backgroundColor: palette.primaryColors?.[400] || '#1890FF'
            },
            '&:active': {
              backgroundColor: palette.primaryColors?.[400] || '#1890FF'
            },
            '&.Mui-disabled': {
              backgroundColor:
                palette.action?.disabledBackground ||
                'rgba(255, 255, 255, 0.12)',
              color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
            }
          },
          '&.MuiButton-colorError': {
            backgroundColor: palette.error?.light || '#F5222D',
            color: palette.common?.black || '#000000',
            '&:hover': {
              backgroundColor: palette.error?.main || '#F5222D'
            }
          }
        },
        outlined: {
          borderColor: palette.outline || 'rgba(255, 255, 255, 0.12)',
          bgcolor: 'transparent',
          '&.MuiButton-colorPrimary': {
            color: palette.primary?.light || '#91D5FF',
            '&:hover': {
              backgroundColor: palette.statesPrimaryOverlay?.hover || '#91D5FF'
            },
            '&:focus': {
              backgroundColor: palette.statesPrimaryOverlay?.focus || '#91D5FF'
            },
            '&:active': {
              backgroundColor: 'transparent'
            },
            '&:dragged': {
              backgroundColor: palette.background?.default || '#000B14'
            },
            '&.Mui-disabled': {
              color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
            }
          },
          '&.MuiButton-colorError': {
            color: palette.error?.light || '#FF7875'
          },
          '&.MuiButton-colorSecondary': {
            color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)'
          }
        },
        text: {
          bgcolor: 'transparent',
          '&.MuiButton-colorPrimary': {
            color: palette.primary?.light || '#91D5FF'
          },
          '&.MuiButton-colorError': {
            color: palette.error?.light || '#FF7875'
          },
          '&.MuiButton-colorSecondary': {
            color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)'
          },
          '&.Mui-disabled': {
            color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
          }
        },
        textSizeSmall: {
          padding: '7px 12px'
        },
        textSizeMedium: {
          padding: '9px 16px'
        },
        textSizeLarge: {
          padding: '12px 16px'
        },
        startIcon: {
          marginRight: 8
        },
        endIcon: {
          marginLeft: 8
        }
      },
      variants: [
        {
          props: { onlyIcon: true },
          style: {
            '&.MuiButton-sizeSmall': {
              padding: '4px 4px',
              minWidth: '32px',
              minHeight: '32px'
            },
            '&.MuiButton-sizeMedium': {
              padding: '6px 6px',
              minWidth: '40px',
              minHeight: '40px'
            },
            '&.MuiButton-sizeLarge': {
              padding: '8px 8px',
              minWidth: '48px',
              minHeight: '48px'
            }
          }
        }
      ]
    },

    // ============================================
    // MuiCard - Based on design system
    // Border radius: 12px
    // Background: Surface/paper (#121212)
    // ============================================
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: palette.surface?.paper || palette.background.paper,
          backgroundImage: 'none',
          [`&.${paperClasses.elevation1}`]: {
            boxShadow:
              '0px 1px 1px rgba(0, 0, 0, 0.14), 0px 2px 1px rgba(0, 0, 0, 0.12), 0px 1px 3px rgba(0, 0, 0, 0.2)'
          },
          '&.empty-state-card': {
            boxShadow: 'none'
          }
        }
      }
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '32px 24px',
          '&:last-child': {
            paddingBottom: '32px'
          }
        }
      }
    },

    MuiCardHeader: {
      defaultProps: {
        titleTypographyProps: {
          variant: 'h6'
        },
        subheaderTypographyProps: {
          variant: 'body2'
        }
      },
      styleOverrides: {
        root: {
          padding: '32px 24px 16px'
        }
      }
    },

    // ============================================
    // MuiCheckbox - Based on Figma node 242-7853
    // States: Selected, Deselected, Indeterminate
    // State variants: Enabled, Hover, Focused, Pressed, Disabled
    // Color: Primary/200 (#91D5FF) when selected
    // ============================================
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)',
          '&:hover': {
            backgroundColor: alpha(palette.primary?.main || '#096DD9', 0.08)
          },
          '&.Mui-checked': {
            color: palette.primary?.light || '#91D5FF'
          },
          '&.MuiCheckbox-indeterminate': {
            color: palette.primary?.light || '#91D5FF'
          },
          '&.Mui-disabled': {
            color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
          }
        }
      }
    },

    // ============================================
    // MuiChip - Based on Figma node 4004-6607
    // Sizes: Small (26px), Medium (32px)
    // Variants: Filled, Outlined
    // States: Enabled, Hovered, Focused, Disabled
    // Border radius: 100px (pill shape)
    // Font: Roboto Regular 14px, line-height 20px
    // Avatar background: #AAB4CA
    // ============================================
    MuiChip: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          ...theme.typography.body2,
          borderRadius: '100px'
        }),
        sizeSmall: {
          height: 30
        },
        sizeMedium: {
          height: 34
        },
        filled: {
          backgroundColor: getElevationOverlay(1),
          color: palette.text?.primary || 'rgba(255, 255, 255, 0.87)',
          '&:hover': {
            backgroundColor: palette.statesBlackOverlay?.hover || '#4E5E76'
          },
          '&:focus': {
            backgroundColor: palette.statesBlackOverlay?.focus || '#4E5E76'
          },
          '&.Mui-focusVisible': {
            backgroundColor: palette.statesBlackOverlay?.focus || '#4E5E76'
          },
          '&.Mui-disabled': {
            opacity: 0.38
          }
        },
        outlined: {
          borderColor: palette.neutral[600] || '#4ESE76',
          borderWidth: 1,
          '&:hover': {
            backgroundColor: palette.statesBlackOverlay?.hover || '#FFFFFF'
          },
          '&:focus': {
            backgroundColor: palette.statesBlackOverlay?.focus || '#FFFFFF'
          },
          '&:active': {
            backgroundColor: palette.statesBlackOverlay?.pressed || '#FFFFFF'
          },
          '&.Mui-disabled': {
            opacity: 0.38
          }
        },
        avatar: {
          backgroundColor: palette.neutral?.[200] || '#AAB4CA',
          color: palette.common?.white || '#FFFFFF'
        },
        deleteIcon: {
          color: palette.text?.primary || 'rgba(255, 255, 255, 0.87)',
          opacity: 0.26,
          '&:hover': {
            opacity: 0.4
          }
        }
      }
    },

    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box'
        },
        html: {
          MozOsxFontSmoothing: 'grayscale',
          WebkitFontSmoothing: 'antialiased',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%'
        },
        body: {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          minHeight: '100%',
          width: '100%',
          backgroundColor: palette.background.default  // #000B14
        },
        '#__next': {
          display: 'flex',
          flex: '1 1 auto',
          flexDirection: 'column',
          height: '100%',
          width: '100%'
        },
        '#nprogress': {
          pointerEvents: 'none'
        },
        '#nprogress .bar': {
          backgroundColor: palette.primary.main,  // #096DD9
          height: 3,
          left: 0,
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 2000
        }
      }
    },

    // ============================================
    // MuiDivider - Based on Figma node 242-7471
    // Color: Outline (#FFFFFF at 12% opacity)
    // ============================================
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: palette.outline || 'rgba(255, 255, 255, 0.12)'
        }
      }
    },

    // ============================================
    // MuiFab - Based on Figma node 242-7194
    // Sizes: Mini (40px), Standard (56px), Extended (48px height)
    // Background: Primary/200 (#91D5FF) resting, Primary/400 (#40A9FF) hover, Primary/500 (#1890FF) focused
    // Border radius: 50px
    // Shadow: Devias card shadow
    // Font (extended): Space Grotesk Medium 14px
    // ============================================
    MuiFab: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          boxShadow:
            '0px 0px 0px 0px rgba(0, 0, 0, 0.05), 0px 5px 22px 0px rgba(0, 0, 0, 0.06)',
          textTransform: 'uppercase',
          ...theme.typography.button,
          borderRadius: 50,
          '&:hover': {
            boxShadow:
              '0px 0px 0px 0px rgba(0, 0, 0, 0.05), 0px 5px 22px 0px rgba(0, 0, 0, 0.08)'
          }
        }),
        primary: {
          backgroundColor: palette.primary?.light || '#91D5FF',
          color: palette.onPrimary?.secondary || 'rgba(0, 0, 0, 0.74)',
          '&:hover': {
            backgroundColor: palette.primaryColors?.['400'] || '#40A9FF'
          },
          '&:focus': {
            backgroundColor: palette.primaryColors?.['500'] || '#1890FF'
          },
          '&:active': {
            backgroundColor: palette.primaryColors?.['500'] || '#1890FF'
          }
        },
        sizeSmall: {
          width: 40,
          height: 40
        },
        sizeMedium: {
          minWidth: 56,
          height: 56
        },
        extended: {
          height: 48,
          borderRadius: 50,
          padding: '12px 16px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 'auto',
          width: 'auto'
        }
      },
      variants: [
        {
          props: { color: 'outlined' },
          style: {
            backgroundColor: 'transparent',
            color: palette.text?.secondary || '#91D5FF',
            border: `1px solid ${palette.outline || 'rgba(255, 255, 255, 0.12)'}`,
            '&:hover': {
              backgroundColor: palette.action?.hover || '#40A9FF'
            },
            '&:focus': {
              backgroundColor: palette.action?.focus || '#1890FF'
            },
            '&:active': {
              backgroundColor: palette.action?.focus || '#1890FF'
            }
          }
        }
      ]
    },

    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontFamily: '"Roboto", sans-serif',
          fontSize: 14,
          fontWeight: 400,
          [`&.${inputLabelClasses.filled}`]: {
            transform: 'translate(12px, 18px) scale(1)'
          },
          [`&.${inputLabelClasses.shrink}`]: {
            [`&.${inputLabelClasses.standard}`]: {
              transform: 'translate(0, -1.5px) scale(0.85)'
            },
            [`&.${inputLabelClasses.filled}`]: {
              transform: 'translate(12px, 6px) scale(0.85)'
            },
            [`&.${inputLabelClasses.outlined}`]: {
              transform: 'translate(14px, -9px) scale(0.85)'
            }
          }
        }
      }
    },

    MuiInputBase: {
      styleOverrides: {
        input: {
          '&::placeholder': {
            opacity: 1,
            color: palette.text.secondary  // rgba(255, 255, 255, 0.60)
          }
        }
      }
    },

    MuiInput: {
      styleOverrides: {
        input: {
          fontFamily: '"Roboto", sans-serif',
          fontSize: 14,
          fontWeight: 400,
          lineHeight: '24px',
          '&::placeholder': {
            color: palette.text.secondary
          }
        }
      }
    },

    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          borderRadius: 4,
          borderStyle: 'solid',
          borderWidth: 1,
          overflow: 'hidden',
          borderColor: palette.outline || 'rgba(255, 255, 255, 0.12)',
          transition: muiTheme.transitions.create([
            'border-color',
            'box-shadow'
          ]),
          '&:hover': {
            backgroundColor: palette.action.hover
          },
          '&:before': {
            display: 'none'
          },
          '&:after': {
            display: 'none'
          },
          [`&.${filledInputClasses.disabled}`]: {
            backgroundColor: 'transparent'
          },
          [`&.${filledInputClasses.focused}`]: {
            backgroundColor: 'transparent',
            borderColor: palette.primary.main,
            boxShadow: `${palette.primary.main} 0 0 0 2px`
          },
          [`&.${filledInputClasses.error}`]: {
            borderColor: palette.error.main,
            boxShadow: `${palette.error.main} 0 0 0 2px`
          }
        },
        input: {
          fontFamily: '"Roboto", sans-serif',
          fontSize: 14,
          fontWeight: 400,
          lineHeight: '24px'
        }
      }
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: palette.action.hover,
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: palette.outline || 'rgba(255, 255, 255, 0.12)'
            }
          },
          [`&.${outlinedInputClasses.focused}`]: {
            backgroundColor: 'transparent',
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: palette.primary.main
            }
          },
          [`&.${filledInputClasses.error}`]: {
            [`& .${outlinedInputClasses.notchedOutline}`]: {
              borderColor: palette.error.main
            }
          }
        },
        input: {
          fontFamily: '"Roboto", sans-serif',
          fontSize: 14,
          fontWeight: 400,
          lineHeight: '24px'
        },
        notchedOutline: {
          borderColor: palette.outline || 'rgba(255, 255, 255, 0.12)',
          transition: muiTheme.transitions.create([
            'border-color',
            'box-shadow'
          ])
        }
      }
    },

    // ============================================
    // MuiLinearProgress - Based on Figma node 3987-6597
    // Colors: Primary (#40A9FF), Info (#36CFC9), Error (#FF4D4F), Success (#73D13D), Warning (#FFA940)
    // Bar height: 4px
    // Border radius: 1px
    // Background: rgba(255, 255, 255, 0.16)
    // ============================================
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 4,
          borderRadius: 1,
          backgroundColor: getElevationOverlay(24)
        },
        bar: {
          borderRadius: 1
        },
        colorPrimary: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.primaryColors?.['400'] || '#40A9FF'
          }
        },
        colorSecondary: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.info?.main || '#36CFC9'
          }
        },
        colorError: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.error?.main || '#FF4D4F'
          }
        },
        colorSuccess: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.success?.main || '#73D13D'
          }
        },
        colorWarning: {
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.warning?.main || '#FFA940'
          }
        }
      }
    },

    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: palette.icon.main
        }
      }
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          color: palette.icon.main
        },
        colorPrimary: {
          color: palette.primary?.light || '#91D5FF'
        }
      }
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: palette.surface?.paper || palette.background.paper
        }
      }
    },

    // ============================================
    // MuiRadio - Based on Figma node 242-7853
    // States: Selected, Deselected
    // State variants: Enabled, Hover, Focused, Pressed, Disabled
    // Color: Primary/200 (#91D5FF) when selected
    // ============================================
    MuiRadio: {
      styleOverrides: {
        root: {
          color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)',
          '&:hover': {
            backgroundColor:
              palette.statesPrimaryOverlay?.hover || alpha('#096DD9', 0.08)
          },
          '&:focus': {
            backgroundColor:
              palette.statesPrimaryOverlay?.focus || alpha('#096DD9', 0.12)
          },
          '&:pressed': {
            backgroundColor:
              palette.statesPrimaryOverlay?.pressed || alpha('#096DD9', 0.1)
          },
          '&:dragged': {
            backgroundColor:
              palette.statesPrimaryOverlay?.dragged || alpha('#096DD9', 0.08)
          },
          '&.Mui-checked': {
            color: palette.primary?.light || '#91D5FF'
          },
          '&.Mui-disabled': {
            color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
          }
        }
      }
    },

    // ============================================
    // MuiSnackbar - Based on Figma node 242-8032
    // Types: Default (gray), Error (red), Success (green)
    // Text: Roboto Regular 14px, line-height 20px
    // Action button: Space Grotesk Medium 14px
    // Background colors: Grayscale for default, Error/Success colors for variants
    // ============================================
    MuiSnackbar: {
      styleOverrides: {
        root: {}
      }
    },

    MuiSnackbarContent: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          backgroundColor: palette.neutral?.[900] || '#3E4C64',
          color: palette.text?.primary || 'rgba(255, 255, 255, 0.87)',
          ...theme.typography.body2,
          borderRadius: 4
        }),
        action: {
          '& .MuiButton-root': {
            color: palette.primary?.light || '#91D5FF'
          }
        },
        default: {
          backgroundColor: palette.neutral?.[900] || '#3E4C64'
        }
      }
    },

    MuiSvgIcon: {
      styleOverrides: {
        fontSizeSmall: {
          fontSize: '16px'
        },
        fontSizeMedium: {
          fontSize: '20px'
        },
        fontSizeLarge: {
          fontSize: '32px'
        }
      }
    },
    // ============================================
    // MuiSwitch - Based on Figma node 242-7853
    // States: On (Selected), Off (Deselected)
    // State variants: Enabled, Hover, Focused, Pressed, Disabled
    // Track: 34px × 14px, borderRadius: 7px
    // Thumb: 20px diameter circle, translates 14px when checked
    // ============================================
    MuiSwitch: {
      styleOverrides: {
        root: {
          width: 34,
          height: 20,
          padding: 4, // Allow shadows/outlines to extend beyond
          overflow: 'visible',
          position: 'relative', // For absolute positioning of track
          display: 'flex',
          alignItems: 'center', // Center content vertically
          justifyContent: 'center', // Center content horizontally
          // Grey overlay for disabled state
          '&.Mui-disabled': {
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 4,
              left: 4,
              right: 4,
              bottom: 4,
              backgroundColor:
                palette.text?.disabled || 'rgba(255, 255, 255, 0.38)',
              borderRadius: 7,
              pointerEvents: 'none',
              zIndex: 1
            }
          }
        },
        switchBase: {
          padding: 0,
          position: 'absolute', // Position absolutely to center with track
          top: '50%',
          left: 0,
          transform: 'translateY(-50%)', // Center vertically
          color: '#FFFFFF',
          // Hover state (unchecked) - light gray halo
          '&:hover': {
            '& .MuiSwitch-thumb': {
              boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 4px ${palette.statesBlackOverlay?.hover}`
            }
          },
          // Focus state (unchecked) - light gray outline
          '&:focus': {
            '& .MuiSwitch-thumb': {
              boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 4px ${palette.statesBlackOverlay?.focus}`
            }
          },
          '&.Mui-focusVisible': {
            '& .MuiSwitch-thumb': {
              boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 4px ${palette.statesBlackOverlay?.focus}`
            }
          },
          // Pressed state (unchecked) - darker shadow
          '&:active': {
            '& .MuiSwitch-thumb': {
              boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 4px ${palette.statesBlackOverlay?.pressed}`
            }
          },
          // Checked state (On)
          '&.Mui-checked': {
            transform: 'translateX(14px) translateY(-50%)', // Combine transforms
            color: palette.primary?.light || '#91D5FF',
            '& + .MuiSwitch-track': {
              backgroundColor: palette.primaryColors?.[500] || '#1890FF',
              opacity: 1
            },
            // Hover state (checked) - light blue halo
            '&:hover': {
              '& .MuiSwitch-thumb': {
                boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 5px ${palette.statesPrimaryOverlay?.focus || alpha('#096DD9', 0.08)}`
              }
            },
            // Focus state (checked) - light blue outline
            '&:focus': {
              '& .MuiSwitch-thumb': {
                boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 5px ${palette.statesPrimaryOverlay?.focus || alpha('#096DD9', 0.12)}`,
              }
            },
            '&.Mui-focusVisible': {
              '& .MuiSwitch-thumb': {
                boxShadow: `0px 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 5px ${palette.statesPrimaryOverlay?.focus || alpha('#096DD9', 0.12)}`,
              }
            },
            // Pressed state (checked) - darker shadow
            '&:active': {
              '& .MuiSwitch-thumb': {
                boxShadow: `0px 1px 2px rgba(0, 0, 0, 0.4), 0 0 0 5px ${palette.statesPrimaryOverlay?.pressed || alpha('#096DD9', 0.1)}`,
              }
            },
            // Disabled state (checked) - grey overlay effect
            '&.Mui-disabled': {
              color: palette.neutral?.[400] || '#73819D', // Grayscale/400
              '& + .MuiSwitch-track': {
                backgroundColor: palette.neutral?.[100] || '#C8D2E4', // Grayscale/100
                opacity: 1
              },
              // Remove interactive effects when disabled
              '&:hover': {
                '& .MuiSwitch-thumb': {
                  boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)'
                }
              },
              '&:focus': {
                '& .MuiSwitch-thumb': {
                  outline: 'none'
                }
              },
              '&:active': {
                '& .MuiSwitch-thumb': {
                  boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)'
                }
              }
            }
          },
          // Disabled state (unchecked) - grey overlay effect
          '&.Mui-disabled': {
            color: '#EDEDED', // Light grey thumb
            '& + .MuiSwitch-track': {
              backgroundColor: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)',
              opacity: 1
            },
            // Remove interactive effects when disabled
            '&:hover': {
              '& .MuiSwitch-thumb': {
                boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)'
              }
            },
            '&:focus': {
              '& .MuiSwitch-thumb': {
                outline: 'none'
              }
            },
            '&:active': {
              '& .MuiSwitch-thumb': {
                boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)'
              }
            }
          }
        },
        thumb: {
          width: 20,
          height: 20,
          boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.3)' // Default shadow
        },
        track: {
          borderRadius: 7,
          width: 34,
          height: 14,
          backgroundColor:
            palette.surface?.overlay || 'rgba(255, 255, 255, 0.08)',
          opacity: 1,
          position: 'absolute', // Position absolutely to center within root
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)' // Center both horizontally and vertically
        }
      }
    },
    // ============================================
    // MuiTab - Based on Figma node 1972-7482
    // Font: Space Grotesk Medium 14px
    // States: Active (Primary/200 #91D5FF), Enabled (On Surface/Medium Emphasis), Disabled
    // Active indicator: 2px bottom border in Primary/200
    // ============================================
    MuiTab: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          ...theme.typography.button,
          minWidth: 'auto',
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 9,
          paddingBottom: 9,
          textTransform: 'none',
          color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)',
          display: 'flex',
          alignItems: 'center', // Vertically center label/badge with text
          justifyContent: 'center', // Horizontally center content
          '&.Mui-selected': {
            color: palette.primary?.light || '#91D5FF'
          },
          '&.Mui-disabled': {
            color: palette.text?.disabled || 'rgba(255, 255, 255, 0.38)'
          },
          '& + &': {
            marginLeft: 0
          }
        })
      }
    },

    MuiTabs: {
      styleOverrides: {
        root: {},
        indicator: {
          backgroundColor: palette.primary?.light || '#91D5FF',
          height: 2
        }
      }
    },

    // ============================================
    // MuiTable - Based on Figma node 1320-7752
    // Table Head: Roboto SemiBold 12px, uppercase, height 45px
    // Table Cell: Roboto Regular 14px
    // Sizes: Dense (33px), Small (42px), Normal (53-56px), Large (66px)
    // Background: Surface/paper
    // ============================================
    MuiTable: {
      styleOverrides: {
        root: {
          // Custom size variants via data attributes
          // Usage: <Table data-table-size="dense|small|normal|large">
          '&[data-table-size="dense"] .MuiTableCell-root': {
            padding: '6px 16px',
            height: 33
          },
          '&[data-table-size="small"] .MuiTableCell-root': {
            padding: '4px 12px',
            height: 42
          },
          '&[data-table-size="normal"] .MuiTableCell-root': {
            padding: '16px 16px',
            height: 53
          },
          '&[data-table-size="large"] .MuiTableCell-root': {
            padding: '8px 20px',
            height: 66
          }
        }
      }
    },

    MuiTableCell: {
      styleOverrides: {
        root: ({ theme }: { theme: Theme }) => ({
          borderBottomColor: palette.divider,
          padding: '6px 16px',
          ...theme.typography.body2
        })
      }
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          borderBottom: 'none',
          [`& .${tableCellClasses.root}`]: {
            borderBottom: 'none',
            backgroundColor: getElevationOverlay(2), // 02dp elevation overlay color
            color: palette.text.secondary,
            fontFamily: '"Inter", semibold',
            fontSize: 12,
            fontWeight: 600,
            lineHeight: '16px',
            height: '16px',
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            padding: '6px 16px'
          },
          [`& .${tableCellClasses.paddingCheckbox}`]: {
            paddingTop: 4,
            paddingBottom: 4
          }
        }
      }
    },

    // ============================================
    // MuiToggleButton - Based on Figma node 242-7153
    // Sides: Left (rounded left), Center (no radius), Right (rounded right)
    // States: Active, Resting
    // Types: Icon, Text
    // Border color: Grayscale/200 (#AAB4CA)
    // ============================================
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderColor: palette.neutral?.[200] || '#AAB4CA',
          color: palette.text?.secondary || 'rgba(255, 255, 255, 0.60)',
          '&.Mui-selected': {
            backgroundColor: alpha(palette.primary?.main || '#096DD9', 0.12),
            color: palette.primary?.main || '#096DD9',
            borderColor: palette.primary?.main || '#096DD9'
          }
        }
      }
    },

    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          '& .MuiToggleButton-root:first-of-type': {
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4
          },
          '& .MuiToggleButton-root:last-of-type': {
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4
          }
        }
      }
    },

    // ============================================
    // MuiTooltip - Based on Figma node 3938-8587
    // Types: Default, Badge (with dot indicator)
    // Arrow positions: None, Up, Down, Left, Right
    // Background: Grayscale/700 at 80% opacity (rgba(62, 76, 100, 0.8))
    // Font: Roboto Regular 12px, line-height 16px
    // Border radius: 4px
    // Badge dot: Primary/300 (#69C0FF), 6px
    // ============================================
    MuiTooltip: {
      styleOverrides: {
        tooltip: ({ theme }: { theme: Theme }) => ({
          ...theme.typography.caption,
          backgroundColor: 'rgba(62, 76, 100, 0.8)',
          color: palette.text?.primary || '#FFFFFF',
          borderRadius: 4,
          padding: '4px 8px'
        }),
        arrow: {
          color: 'rgba(62, 76, 100, 0.8)'
        }
      }
    }
  }
}
