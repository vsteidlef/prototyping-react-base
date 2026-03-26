import type { CSSProperties } from 'react'
import Typography from '@mui/material/Typography'

function Copyright() {
  const style: CSSProperties = {
    position: 'fixed',
    width: '100%',
    bottom: 0,
    textAlign: 'center',
    backgroundColor: 'white'
  }
  return (
    <Typography
      variant="body2"
      color="textSecondary"
      align="center"
      style={style}
    >
      {'Copyright © '}
      <a target="_blank" rel="noopener noreferrer" href="https://www.bci.cl/">
        Bci
      </a>{' '}
      {new Date().getFullYear()}
      {'.'}
      {' All rights reserved.'} Powered by{' '}
      <a
        style={{ color: '#ea6d20' }}
        target="_blank"
        rel="noopener noreferrer"
        href="https://abaqus.cl/solutions/"
      >
        Abaqus
      </a>
    </Typography>
  )
}

export default Copyright
