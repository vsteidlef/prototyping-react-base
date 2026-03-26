import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const NotFoundPage = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh'
    }}
  >
    <Typography variant="h4">404 - Page Not Found</Typography>
  </Box>
)

export default NotFoundPage
