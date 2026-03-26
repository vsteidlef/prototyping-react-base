import { memo, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import { useMediaQuery, useTheme } from '@mui/material'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import CssBaseline from '@mui/material/CssBaseline'
import { styled } from '@mui/material/styles'

import Header from '@/components/Header'
import SideBar from '@/components/SideBar'
import AppContentRouter from '@/router/AppContentRouter'

const useIsAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true'
}

const drawerWidth = { open: 0, close: 0 }

const BoxMain = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
  open: boolean
}>(({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen
    }),
    marginLeft: `${drawerWidth.close}px`,
    ...(open && {
      marginLeft: `${drawerWidth.open}px`,
      transition: theme.transitions.create('margin', {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen
      })
    })
  }))

const MemoizedAppContentRouter = memo(AppContentRouter)

const AppContent = () => {
  const theme = useTheme()
  const isLgScreen = useMediaQuery(theme.breakpoints.up('xl'))
  const isAuthenticated = useIsAuthenticated()
  const [open, setOpen] = useState(isLgScreen)
  const [menuOpenState, setMenuOpenState] = useState<Record<string, boolean>>({})
  const [pendingOpenItem, setPendingOpenItem] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (open && pendingOpenItem) {
      setMenuOpenState((prev) => ({ ...prev, [pendingOpenItem]: true }))
      setPendingOpenItem(null)
    }
  }, [open, pendingOpenItem])

  const handleSidebar = () => {
    setOpen((status) => !status)
  }

  const handleMenuToggle = (currentIndex: string, hasChildren: boolean) => {
    if (!open && hasChildren) {
      setPendingOpenItem(currentIndex)
      handleSidebar()
    } else if (open && hasChildren) {
      const newOpen = { ...menuOpenState }
      newOpen[currentIndex] = !newOpen[currentIndex]

      for (const key in newOpen) {
        if (key.startsWith(`${currentIndex}-`)) {
          delete newOpen[key]
        }
      }
      
      setMenuOpenState(newOpen)
    }
  }

  return (
    <Box data-testid="layout" sx={{ display: 'flex', overflow: 'visible' }}>
      <CssBaseline />
      <Header open={open} handleSidebar={handleSidebar} />
      <SideBar 
        open={open} 
        handleSidebar={handleSidebar}
        menuOpenState={menuOpenState}
        onMenuToggle={handleMenuToggle}
      />
      <BoxMain
        data-testid="main"
        open={open}
        sx={{
          backgroundColor: theme.palette.background.default,
          flexGrow: 1,
          height: '100vh',
          overflow: 'auto',
          paddingTop: '71px' // header height
        }}
      >
        <Container
          data-testid={'dashboardMenu'}
          maxWidth={false}
          disableGutters={true}
        >
          <MemoizedAppContentRouter />
        </Container>
      </BoxMain>
    </Box>
  )
}

export default AppContent
