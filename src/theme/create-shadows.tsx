/**
 * Elevation/Shadow configuration based on Figma Design System
 *
 * Material Design elevation system with overlay percentages for dark theme:
 * - 00dp: 0% overlay (no elevation)
 * - 01dp: 5% overlay - 0px 1px 1px rgba(0,0,0,0.14), 0px 2px 1px rgba(0,0,0,0.12), 0px 1px 3px rgba(0,0,0,0.2)
 * - 02dp: 7% overlay - 0px 2px 2px rgba(0,0,0,0.14), 0px 3px 1px rgba(0,0,0,0.12), 0px 1px 5px rgba(0,0,0,0.2)
 * - 03dp: 8% overlay - 0px 3px 4px rgba(0,0,0,0.14), 0px 3px 3px rgba(0,0,0,0.12), 0px 1px 8px rgba(0,0,0,0.2)
 * - 04dp: 9% overlay - 0px 4px 5px rgba(0,0,0,0.14), 0px 1px 10px rgba(0,0,0,0.12), 0px 2px 4px rgba(0,0,0,0.2)
 * - 06dp: 11% overlay - 0px 6px 10px rgba(0,0,0,0.14), 0px 1px 18px rgba(0,0,0,0.12), 0px 3px 5px rgba(0,0,0,0.2)
 * - 08dp: 12% overlay - 0px 8px 10px rgba(0,0,0,0.14), 0px 3px 14px rgba(0,0,0,0.12), 0px 5px 5px rgba(0,0,0,0.2)
 * - 12dp: 14% overlay - 0px 12px 17px rgba(0,0,0,0.14), 0px 5px 22px rgba(0,0,0,0.12), 0px 7px 8px rgba(0,0,0,0.2)
 * - 16dp: 15% overlay - 0px 16px 24px rgba(0,0,0,0.14), 0px 6px 30px rgba(0,0,0,0.12), 0px 8px 10px rgba(0,0,0,0.2)
 * - 24dp: 16% overlay - 0px 24px 38px rgba(0,0,0,0.14), 0px 9px 46px rgba(0,0,0,0.12), 0px 11px 15px rgba(0,0,0,0.2)
 */

export const createShadows = (): string[] => {
  return [
    // 0 - none (00dp)
    'none',
    // 1 - 01dp
    '0px 1px 1px rgba(0, 0, 0, 0.14), 0px 2px 1px rgba(0, 0, 0, 0.12), 0px 1px 3px rgba(0, 0, 0, 0.2)',
    // 2 - 02dp
    '0px 2px 2px rgba(0, 0, 0, 0.14), 0px 3px 1px rgba(0, 0, 0, 0.12), 0px 1px 5px rgba(0, 0, 0, 0.2)',
    // 3 - 03dp
    '0px 3px 4px rgba(0, 0, 0, 0.14), 0px 3px 3px rgba(0, 0, 0, 0.12), 0px 1px 8px rgba(0, 0, 0, 0.2)',
    // 4 - 04dp
    '0px 4px 5px rgba(0, 0, 0, 0.14), 0px 1px 10px rgba(0, 0, 0, 0.12), 0px 2px 4px rgba(0, 0, 0, 0.2)',
    // 5 - interpolated between 04dp and 06dp
    '0px 5px 8px rgba(0, 0, 0, 0.14), 0px 1px 14px rgba(0, 0, 0, 0.12), 0px 3px 5px rgba(0, 0, 0, 0.2)',
    // 6 - 06dp
    '0px 6px 10px rgba(0, 0, 0, 0.14), 0px 1px 18px rgba(0, 0, 0, 0.12), 0px 3px 5px rgba(0, 0, 0, 0.2)',
    // 7 - interpolated between 06dp and 08dp
    '0px 7px 10px rgba(0, 0, 0, 0.14), 0px 2px 16px rgba(0, 0, 0, 0.12), 0px 4px 5px rgba(0, 0, 0, 0.2)',
    // 8 - 08dp
    '0px 8px 10px rgba(0, 0, 0, 0.14), 0px 3px 14px rgba(0, 0, 0, 0.12), 0px 5px 5px rgba(0, 0, 0, 0.2)',
    // 9 - interpolated between 08dp and 12dp
    '0px 9px 12px rgba(0, 0, 0, 0.14), 0px 3px 16px rgba(0, 0, 0, 0.12), 0px 5px 6px rgba(0, 0, 0, 0.2)',
    // 10 - interpolated
    '0px 10px 14px rgba(0, 0, 0, 0.14), 0px 4px 18px rgba(0, 0, 0, 0.12), 0px 6px 7px rgba(0, 0, 0, 0.2)',
    // 11 - interpolated
    '0px 11px 15px rgba(0, 0, 0, 0.14), 0px 4px 20px rgba(0, 0, 0, 0.12), 0px 6px 7px rgba(0, 0, 0, 0.2)',
    // 12 - 12dp
    '0px 12px 17px rgba(0, 0, 0, 0.14), 0px 5px 22px rgba(0, 0, 0, 0.12), 0px 7px 8px rgba(0, 0, 0, 0.2)',
    // 13 - interpolated between 12dp and 16dp
    '0px 13px 19px rgba(0, 0, 0, 0.14), 0px 5px 24px rgba(0, 0, 0, 0.12), 0px 7px 8px rgba(0, 0, 0, 0.2)',
    // 14 - interpolated
    '0px 14px 21px rgba(0, 0, 0, 0.14), 0px 5px 26px rgba(0, 0, 0, 0.12), 0px 7px 9px rgba(0, 0, 0, 0.2)',
    // 15 - interpolated
    '0px 15px 22px rgba(0, 0, 0, 0.14), 0px 6px 28px rgba(0, 0, 0, 0.12), 0px 8px 9px rgba(0, 0, 0, 0.2)',
    // 16 - 16dp
    '0px 16px 24px rgba(0, 0, 0, 0.14), 0px 6px 30px rgba(0, 0, 0, 0.12), 0px 8px 10px rgba(0, 0, 0, 0.2)',
    // 17 - interpolated between 16dp and 24dp
    '0px 17px 26px rgba(0, 0, 0, 0.14), 0px 6px 32px rgba(0, 0, 0, 0.12), 0px 8px 11px rgba(0, 0, 0, 0.2)',
    // 18 - interpolated
    '0px 18px 28px rgba(0, 0, 0, 0.14), 0px 7px 34px rgba(0, 0, 0, 0.12), 0px 9px 11px rgba(0, 0, 0, 0.2)',
    // 19 - interpolated
    '0px 19px 29px rgba(0, 0, 0, 0.14), 0px 7px 36px rgba(0, 0, 0, 0.12), 0px 9px 12px rgba(0, 0, 0, 0.2)',
    // 20 - interpolated
    '0px 20px 31px rgba(0, 0, 0, 0.14), 0px 8px 38px rgba(0, 0, 0, 0.12), 0px 10px 13px rgba(0, 0, 0, 0.2)',
    // 21 - interpolated
    '0px 21px 33px rgba(0, 0, 0, 0.14), 0px 8px 40px rgba(0, 0, 0, 0.12), 0px 10px 14px rgba(0, 0, 0, 0.2)',
    // 22 - interpolated
    '0px 22px 35px rgba(0, 0, 0, 0.14), 0px 8px 42px rgba(0, 0, 0, 0.12), 0px 10px 14px rgba(0, 0, 0, 0.2)',
    // 23 - interpolated
    '0px 23px 36px rgba(0, 0, 0, 0.14), 0px 9px 44px rgba(0, 0, 0, 0.12), 0px 11px 14px rgba(0, 0, 0, 0.2)',
    // 24 - 24dp
    '0px 24px 38px rgba(0, 0, 0, 0.14), 0px 9px 46px rgba(0, 0, 0, 0.12), 0px 11px 15px rgba(0, 0, 0, 0.2)'
  ]
}

// Elevation overlay percentages for dark theme surfaces
// These represent the white overlay opacity applied to elevated surfaces
export const elevationOverlays = {
  '00dp': 0,      // 0%
  '01dp': 0.05,   // 5%
  '02dp': 0.07,   // 7%
  '03dp': 0.08,   // 8%
  '04dp': 0.09,   // 9%
  '06dp': 0.11,   // 11%
  '08dp': 0.12,   // 12%
  '12dp': 0.14,   // 14%
  '16dp': 0.15,   // 15%
  '24dp': 0.16    // 16%
}

// Helper function to get elevation overlay color
export const getElevationOverlay = (elevation: number): string => {
  const overlayMap: Record<number, number> = {
    0: 0,
    1: 0.05,
    2: 0.07,
    3: 0.08,
    4: 0.09,
    5: 0.10,
    6: 0.11,
    7: 0.115,
    8: 0.12,
    9: 0.125,
    10: 0.13,
    11: 0.135,
    12: 0.14,
    13: 0.1425,
    14: 0.145,
    15: 0.1475,
    16: 0.15,
    17: 0.15125,
    18: 0.1525,
    19: 0.15375,
    20: 0.155,
    21: 0.15625,
    22: 0.1575,
    23: 0.15875,
    24: 0.16
  }
  return `rgba(255, 255, 255, ${overlayMap[elevation] ?? 0})`
}
