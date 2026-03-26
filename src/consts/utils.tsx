import dayjs from 'dayjs'
import 'dayjs/locale/es'

// Set Spanish locale
dayjs.locale('es')

export const percentFormat = (value: number, multiply = true): string => {
  if (multiply) {
    value *= 100
  }
  return Number(value).toLocaleString('es-CL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

