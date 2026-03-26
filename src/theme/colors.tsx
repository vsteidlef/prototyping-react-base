import { alpha } from '@mui/material/styles'

interface AlphaColor {
  main: string
  [key: string]: string
}

const withAlphas = (color: AlphaColor): AlphaColor => {
  return {
    ...color,
    alpha4: alpha(color.main, 0.04),
    alpha8: alpha(color.main, 0.08),
    alpha12: alpha(color.main, 0.12),
    alpha30: alpha(color.main, 0.3),
    alpha50: alpha(color.main, 0.5)
  }
}

// Grayscale palette from Figma Design System
export const neutral = {
  50: '#E9ECFB',
  100: '#C8D2E4',
  200: '#AAB4CA',
  300: '#8A97B0',
  400: '#73819D',
  500: '#5C6C8B',
  600: '#4E5E76',
  700: '#3E4C64',
  800: '#2F3A4E',
  900: '#1C2637'
}

// Primary Blue palette from Figma Design System
export const blue = withAlphas({
  lightest: '#E6F7FF',   // Primary/050
  lighter: '#BAE7FF',    // Primary/100
  light: '#91D5FF',      // Primary/200
  main: '#69C0FF',       // Primary/300
  medium: '#096DD9',     // Primary/600
  dark: '#0050B3',       // Primary/700
  darker: '#003A8C',     // Primary/800
  darkest: '#002766',    // Primary/900
  contrastText: '#FFFFFF'
})

// Extended Primary palette for granular access
export const primary = {
  50: '#E6F7FF',
  100: '#BAE7FF',
  200: '#91D5FF',
  300: '#69C0FF',
  400: '#40A9FF',
  500: '#1890FF',
  600: '#096DD9',
  700: '#0050B3',
  800: '#003A8C',
  900: '#002766'
}

// Success Green palette from Figma Design System
export const success = withAlphas({
  lightest: '#F6FFED',   // Success_Green/050
  lighter: '#D9F7BE',    // Success_Green/100
  light: '#95DE64',      // Success_Green/300
  main: '#73D13D',     // Success_Green/400
  medium: '#52C41A',       // Success_Green/500
  dark: '#237804',       // Success_Green/700
  darker: '#135200',     // Success_Green/800
  darkest: '#092B00',    // Success_Green/900
  contrastText: '#FFFFFF'
})

// Info Cyan palette from Figma Design System
export const info = withAlphas({
  lightest: '#E6FFFB',   // Info_Cyan/050
  lighter: '#B5F5EC',    // Info_Cyan/100
  light: '#5CDBD3',      // Info_Cyan/300
  main: '#36CFC9',     // Info_Cyan/400
  medium: '#13C2C2',       // Info_Cyan/500
  dark: '#006D75',       // Info_Cyan/700
  darker: '#00474F',     // Info_Cyan/800
  darkest: '#002329',    // Info_Cyan/900
  contrastText: '#FFFFFF'
})

// Warning Orange palette from Figma Design System
export const warning = withAlphas({
  lightest: '#FFF7E6',   // Warning_Orange/050
  lighter: '#FFE7BA',    // Warning_Orange/100
  light: '#FFC069',      // Warning_Orange/300
  main: '#FFA940',     // Warning_Orange/400
  medium: '#FA8C16',       // Warning_Orange/500
  dark: '#AD4E00',       // Warning_Orange/700
  darker: '#873800',     // Warning_Orange/800
  darkest: '#612500',    // Warning_Orange/900
  contrastText: '#FFFFFF'
})

// Error Red palette from Figma Design System
export const error = withAlphas({
  lightest: '#FFF1F0',   // Error_Red/050
  lighter: '#FFCCC7',    // Error_Red/100
  light: '#FF7875',      // Error_Red/300
  main: '#FF4D4F',     // Error_Red/400
  medium: '#F5222D',       // Error_Red/500
  dark: '#A8071A',       // Error_Red/700
  darker: '#820014',     // Error_Red/800
  darkest: '#5C0011',    // Error_Red/900
  contrastText: '#FFFFFF'
})

// Surface colors from Figma Design System
export const surface = {
  main: '#000B14',       // surface color
  paper: '#121212',      // Surface
  overlay: 'rgba(255, 255, 255, 0.08)'     // Surface overlay
}

// On Surface emphasis levels from Figma Design System
export const onSurface = {
  highEmphasis: 'rgba(255, 255, 255, 1)',       // 100% white
  mediumEmphasis: 'rgba(255, 255, 255, 0.74)',  // 74% white
  disabled: 'rgba(255, 255, 255, 0.38)'         // 38% white
}

// On Primary emphasis levels from Figma Design System
export const onPrimary = {
  highEmphasis: 'rgba(0, 0, 0, 1)',             // 100% black
  mediumEmphasis: 'rgba(0, 0, 0, 0.74)',        // 74% black
  disabled: 'rgba(0, 0, 0, 0.38)'               // 38% black
}

export const statesWhiteOverlay = {
  hover: 'rgba(255, 255, 255, 0.04)',
  focus: 'rgba(255, 255, 255, 0.12)',
  pressed: 'rgba(255, 255, 255, 0.10)',
  dragged: 'rgba(255, 255, 255, 0.08)',
  selected: 'rgba(255, 255, 255, 0.08)'
}

export const statesPrimaryOverlay = {
  hover: 'rgba(9, 109, 217, 0.04)',
  focus: 'rgba(9, 109, 217, 0.12)',
  pressed: 'rgba(9, 109, 217, 0.10)',
  dragged: 'rgba(9, 109, 217, 0.08)',
  selected: 'rgba(9, 109, 217, 0.08)'
}

export const statesBlackOverlay = {
  hover: 'rgba(0, 0, 0, 0.04)',
  focus: 'rgba(0, 0, 0, 0.12)',
  pressed: 'rgba(0, 0, 0, 0.10)',
  dragged: 'rgba(0, 0, 0, 0.08)',
  selected: 'rgba(0, 0, 0, 0.08)'
}

// Outline color from Figma Design System
export const outline = 'rgba(255, 255, 255, 0.12)'

// Additional color palettes from Figma Design System
export const deepPurple = {
  50: '#EDE7F6',
  100: '#D1C4E9',
  200: '#B39DDB',
  300: '#9575CD',
  400: '#7E57C2',
  500: '#673AB7',
  600: '#5E35B1',
  700: '#512DA8',
  800: '#4527A0',
  900: '#311B92'
}

export const indigo = {
  50: '#E8EAF6',
  100: '#C5CAE9',
  200: '#9FA8DA',
  300: '#7986CB',
  400: '#5C6BC0',
  500: '#3F51B5',
  600: '#3949AB',
  700: '#303F9F',
  800: '#283593',
  900: '#1A237E'
}

export const teal = {
  50: '#E0F2F1',
  100: '#B2DFDB',
  200: '#80CBC4',
  300: '#4DB6AC',
  400: '#26A69A',
  500: '#009688',
  600: '#00897B',
  700: '#00796B',
  800: '#00695C',
  900: '#004D40'
}

export const lightGreen = {
  50: '#F1F8E9',
  100: '#DCEDC8',
  200: '#C5E1A5',
  300: '#AED581',
  400: '#9CCC65',
  500: '#8BC34A',
  600: '#7CB342',
  700: '#689F38',
  800: '#558B2F',
  900: '#33691E'
}

export const lime = {
  50: '#F9FBE7',
  100: '#F0F4C3',
  200: '#E6EE9C',
  300: '#DCE775',
  400: '#D4E157',
  500: '#CDDC39',
  600: '#C0CA33',
  700: '#AFB42B',
  800: '#9E9D24',
  900: '#827717'
}

export const deepOrange = {
  50: '#FBE9E7',
  100: '#FFCCBC',
  200: '#FFAB91',
  300: '#FF8A65',
  400: '#FF7043',
  500: '#FF5722',
  600: '#F4511E',
  700: '#E64A19',
  800: '#D84315',
  900: '#BF360C'
}

export const pink = {
  50: '#FCE4EC',
  100: '#F8BBD0',
  200: '#F48FB1',
  300: '#F06292',
  400: '#EC407A',
  500: '#E91E63',
  600: '#D81B60',
  700: '#C2185B',
  800: '#AD1457',
  900: '#880E4F'
}

export const brown = {
  50: '#EFEBE9',
  100: '#D7CCC8',
  200: '#BCAAA4',
  300: '#A1887F',
  400: '#8D6E63',
  500: '#795548',
  600: '#6D4C41',
  700: '#5D4037',
  800: '#4E342E',
  900: '#3E2723'
}

