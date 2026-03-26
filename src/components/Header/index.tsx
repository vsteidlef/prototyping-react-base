import { Link, useLocation, useNavigate } from 'react-router-dom'

import MenuIcon from '@mui/icons-material/Menu'
import MuiAppBar from '@mui/material/AppBar'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import { alpha, styled } from '@mui/material/styles'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

const useIsAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true'
}

const drawerWidth = 279
const closedDrawerWidth = 40

interface HeaderProps {
  open: boolean
  handleSidebar: () => void
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open'
})<{ open: boolean }>(({ theme, open }) => ({
  width: `calc(100% - ${closedDrawerWidth}px)`,
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen
    })
  })
}))

function stringToColor(input: string): string {
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = input.charCodeAt(i) + ((hash << 5) - hash)
  }
  let color = '#'
  for (let i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff
    color += `00${value.toString(16)}`.slice(-2)
  }
  return color
}

function stringAvatar(name: string): { sx: object; children: string } | null {
  if (!name) return null
  const nameParts = name.split(' ')
  return {
    sx: {
      bgcolor: stringToColor(name),
      cursor: 'pointer',
      height: 40,
      width: 40
    },
    children: nameParts.map((part: string) => part[0]).join('')
  }
}

const Header = ({ open, handleSidebar }: HeaderProps) => {
  const isAuthenticated = useIsAuthenticated()
  const location = useLocation()
  const navigate = useNavigate()
  const pageState = location.state as { title?: string } | null
  const avatarProps = stringAvatar('Local User') ?? {}

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    navigate('/')
    window.location.reload()
  }

  return (
    <AppBar
      position="absolute"
      open={open}
      sx={{
        backdropFilter: 'blur(6px)',
        backgroundColor: (theme) => alpha(theme.palette.background.default, 0.8),
        color: (theme) => theme.palette.text.primary
      }}
    >
      <Toolbar sx={{ justifyContent: open ? 'flex-end' : 'space-between' }}>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="open drawer"
          onClick={handleSidebar}
          sx={{ marginRight: '36px', ...(open && { display: 'none' }) }}
        >
          <MenuIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1, maxWidth: '100%', margin: '0 auto' }}>
          <Typography variant="h5" component="h1" sx={{ py: '8px', height: '48px' }}>
            {pageState?.title}
          </Typography>
        </Box>
        {isAuthenticated && (
          <IconButton color="inherit" size="large" onClick={handleLogout}>
            <Typography component="h6" variant="h6" color="inherit" noWrap>
              Log out
            </Typography>
          </IconButton>
        )}
        {!isAuthenticated && (
          <IconButton color="inherit" size="large">
            <Link to="/" style={{ color: 'inherit', textDecoration: 'inherit' }}>
              <Typography component="h6" variant="h6" color="inherit" noWrap>
                Log in
              </Typography>
            </Link>
          </IconButton>
        )}
        <Stack alignItems="center" direction="row" spacing={2}>
          <Avatar
            sx={{ cursor: 'pointer', height: 40, width: 40 }}
            {...avatarProps}
          />
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

export default Header
