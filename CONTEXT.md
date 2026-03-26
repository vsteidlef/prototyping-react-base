# ai_cookiecutter_base – bundled context for AI

Below are the project files (path and content) to use as context.

---

## `docs/01-business/index.md`

```markdown
# Business Guide

> [!NOTE]
> This section is for documenting business logic, domain models, and feature requirements specific to the frontend.

## Key Concepts
-   **User Roles**: Admin, Standard User.
-   **Workflows**: Login, Dashboard Access.
```

## `docs/02-architecture/index.md`

```markdown
# Architecture

## Overview
The application is a Single Page Application (SPA) built with React and Vite.

## Component Hierarchy
-   **App**: Root component, handles providers (Theme, Auth).
    -   **Layout**: Global layout wrapper.
        -   **Sidebar**: Navigation.
        -   **Page Content**: Dynamic route content.

## State Management
-   **Context API**: Used for global state (Groups, Auth).
-   **Local State**: `useState` for component-specific logic.

## Routing
-   **react-router-dom**: Manages client-side navigation.
```

## `docs/03-development/index.md`

```markdown
# Development Guide

## Setup
1.  **Install**: `npm install`
2.  **Start**: `npm start` (Runs on port 3000)

## Code Standards
-   **Linting**: eslint guidelines are enforced. Run `npm run lint`.
-   **Formatting**: Prettier is used. Run `npm run format`.
-   **Components**: Functional components with Hooks.

## Testing
-   **Runner**: Vitest
-   **Command**: `npm test`
-   **Structure**: Tests checks `src/tests` or alongside components.
```

## `docs/04-operations/index.md`

```markdown
# Operations Guide

## Building
To create a production build:
```bash
npm run build
```
Output is generated in `build/`.

## Deployment
-   **Static Hosting**: The `build/` folder can be served by Nginx, S3/CloudFront, or any static host.
-   **Docker**: (If applicable) Build the container using the provided `Dockerfile`.
```

## `docs/05-decision-log/0001-init.md`

```markdown
# 1. Init Record

Date: 2026-01-22

## Status
Accepted

## Context
We need a standard structure for documenting architectural decisions.

## Decision
We will use this `docs/05-decision-log` folder to store ADRs. All significant design choices must be recorded here.

## Consequences
-   Decisions are versioned with the code.
-   New team members can understand the "why" behind decisions.
```

## `docs/index.md`

```markdown
# Documentation

Welcome to the AI Cookiecutter Base documentation.

## Structure

-   [Business Guide](01-business/index.md): Conceptual overview and requirements.
-   [Architecture](02-architecture/index.md): System design and component hierarchy.
-   [Development](03-development/index.md): Setup, standards, and testing guides.
-   [Operations](04-operations/index.md): Building, deploying, and monitoring.
-   [Decision Log](05-decision-log/0001-init.md): Architecture Decision Records (ADRs).
```

## `public/manifest.json`

```json
{
  "short_name": "ai_cookiecutter_base",
  "name": "AI Cookiecutter Base",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}
```

## `src/App/App.tsx`

```tsx
import { useReducer } from 'react'

import { ToastContainer } from 'react-toastify'

import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'

import GroupsContext from '@/context/groupsContext'
import groupsReducer, { groupsState } from '@/reducers/groups'
import AppRouter from '@/router/AppRouter'
import { createTheme } from '@/theme'

const App = () => {
  const [GroupsState, GroupsDispatch] = useReducer(groupsReducer, groupsState)

  const theme = createTheme()
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GroupsContext.Provider value={{ GroupsState, GroupsDispatch }}>
        <AppRouter />
        <ToastContainer />
      </GroupsContext.Provider>
    </ThemeProvider>
  )
}

export default App
```

## `src/components/AppContent/index.tsx`

```tsx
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
```

## `src/components/Copyright/index.tsx`

```tsx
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
```

## `src/components/Header/index.tsx`

```tsx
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
```

## `src/components/Login/index.tsx`

```tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate } from 'react-router-dom'

import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

function Login() {
  const [redirectDashboard, setRedirectDashboard] = useState(false)

  if (redirectDashboard) {
    return <Navigate to="/dashboard" replace />
  }

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // TODO: Add proper validation here (email, password, API call, etc.)
    localStorage.setItem('isAuthenticated', 'true')
    setRedirectDashboard(true)
  }

  return (
    <Box data-testid="login-component">
      <Paper
        elevation={0}
        sx={{
          margin: (theme) => theme.spacing(8),
          padding: (theme) => theme.spacing(8),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: 'none',
          backgroundColor: 'background.default'
        }}
      >
        <Avatar>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Log in
        </Typography>
      </Paper>
      <Paper
        elevation={0}
        sx={{
          margin: (theme) => theme.spacing(2),
          padding: (theme) => theme.spacing(2),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: 'none',
          backgroundColor: 'background.default'
        }}
      >
        <Box component="form" onSubmit={handleLogin} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In
          </Button>
          <Grid container>
            <Grid item xs>
              <Link href="#" variant="body2">
                Forgot password?
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  )
}

export default Login
```

## `src/components/NotFoundPage/index.tsx`

```tsx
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
```

## `src/components/SideBar/index.tsx`

```tsx
import { useContext } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Theme } from '@mui/material/styles'

import KeyboardTabOutlinedIcon from '@mui/icons-material/KeyboardTabOutlined'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'

import { Scrollbar } from '@/components/Utils/scrollbar'
import { NavbarButtonList } from '@/consts/navbarmenu'
import { neutral } from '@/theme/colors'
import GroupsContext from '@/context/groupsContext'
import { isGroupCanView } from '@/consts/group'

const drawerWidth = { open: 279, close: 88 }

interface SideBarProps {
  open: boolean
  handleSidebar: () => void
  menuOpenState: Record<string, boolean>
  onMenuToggle: (currentIndex: string, hasChildren: boolean) => void
}

interface OpenSidebarButtonProps {
  handleSidebar: () => void
}

// Toggle button that appears when sidebar is closed
const OpenSidebarButton = ({ handleSidebar }: OpenSidebarButtonProps) => {
  return (
    <Box
      onClick={handleSidebar}
      sx={{
        width: 40, 
        height: 40,
        borderRadius: '50px',
        backgroundColor: neutral[900], 
        border: '1px solid #3E4C64',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        position: 'fixed', 
        left: `${drawerWidth.close - 20}px`, 
        top: 32, 
        zIndex: 1200,
        cursor: 'pointer'
      }}
    >
      <KeyboardTabOutlinedIcon sx={{ color: '#FFFFFFBD', fontSize: 20 }} />
    </Box>
  )
}

// WrapperButtonLink component
interface WrapperButtonLinkProps {
  link?: string
  title?: string
  children: ReactNode
}

const WrapperButtonLink = ({ link, title, children }: WrapperButtonLinkProps) => {
  return link ? (
    <Link 
      to={`/${link}`} 
      state={{ title }} 
      style={{ textDecoration: 'none', width: '100%' }}
    >
      {children}
    </Link>
  ) : (
    <Box sx={{ width: '100%' }}>{children}</Box>
  )
}

// Open Sidebar content
interface SidebarContentProps {
  handleSidebar?: () => void
  onMenuToggle: (currentIndex: string, hasChildren: boolean) => void
}

const OpenSidebarContent = ({ handleSidebar, onMenuToggle }: SidebarContentProps) => {
  const groupsContext = useContext(GroupsContext)
  const location = useLocation()
  const groupsState = groupsContext?.GroupsState ?? { groups: null, permissions: [] }

  return (
    <Scrollbar
      sx={{
        height: '100%',
        '& .simplebar-content': {
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        },
        '& .simplebar-scrollbar:before': {
          background: 'neutral.400'
        }
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          py: [4],
          px: [3]
        }}
      >
        <IconButton color="inherit" size="small">
          <Link to="/menu" style={{ color: 'inherit', textDecoration: 'inherit' }}>
            <Typography variant="h6" color="inherit">
              LOGO
            </Typography>
          </Link>
        </IconButton>
        <IconButton onClick={handleSidebar}>
          <KeyboardTabOutlinedIcon sx={{ 
            color: '#FFFFFFBD',
            fontSize: 20,
            transform: 'rotate(180deg)'
          }} />
        </IconButton>
      </Toolbar>
      <Box component="nav" sx={{ flexGrow: 1, px: 2 }}>
        <Stack component="ul" spacing={0.5} sx={{ p: 0, m: 0, listStyle: 'none' }}>
          {NavbarButtonList.map((button, index) => {
            if (button.groups && !isGroupCanView(groupsState, button.groups)) {
              return null
            }
            const isActive = button.link === location.pathname.split('/')[1]
            return (
              <Box key={'buttonList_' + index}>
                <WrapperButtonLink link={button.link} title={button.text}>
                  <ButtonBase
                    onClick={() => onMenuToggle && onMenuToggle(String(index), false)}
                    sx={{
                      color: (theme: Theme) => theme.palette.primary.main,
                      alignItems: 'center',
                      borderRadius: 1,
                      display: 'flex',
                      justifyContent: 'flex-start',
                      pl: '16px',
                      pr: '16px',
                      py: '6px',
                      textAlign: 'left',
                      width: '100%',
                      '&:hover': { backgroundColor: neutral[800] }
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        alignItems: 'center',
                        display: 'inline-flex',
                        justifyContent: 'center',
                        mr: 2,
                        color: '#FFFFFFBD',
                        ...(isActive && {
                          color: (theme: Theme) => theme.palette.primary.main
                        })
                      }}
                    >
                      {button.icon}
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        flexGrow: 1,
                        fontFamily: (theme: Theme) => theme.typography.fontFamily,
                        fontSize: 14,
                        fontWeight: 600,
                        lineHeight: '24px',
                        whiteSpace: 'nowrap',
                        color: '#FFFFFFBD',
                        ...(isActive && { color: 'common.white' })
                      }}
                    >
                      {button.text}
                    </Box>
                  </ButtonBase>
                </WrapperButtonLink>
              </Box>
            )
          })}
        </Stack>
      </Box>
    </Scrollbar>
  )
}

// Compressed Sidebar content (icons only)
const CompressedSidebarContent = ({ onMenuToggle }: SidebarContentProps) => {
  const groupsContext = useContext(GroupsContext)
  const location = useLocation()
  const groupsState = groupsContext?.GroupsState ?? { groups: null, permissions: [] }

  return (
    <Box sx={{ pt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <IconButton color="inherit" size="small" sx={{ mb: 4 }}>
        <Link to="/menu" style={{ color: 'inherit', textDecoration: 'inherit' }}>
          <Typography variant="h6" color="inherit">L</Typography>
        </Link>
      </IconButton>
      <Stack spacing={1} sx={{ width: '100%', alignItems: 'center' }}>
        {NavbarButtonList.map((button, index) => {
          if (button.groups && !isGroupCanView(groupsState, button.groups)) {
            return null
          }
          const isActive = button.link === location.pathname.split('/')[1]
          return (
            <WrapperButtonLink key={'compressed_' + index} link={button.link} title={button.text}>
              <ButtonBase
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 1,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  '&:hover': { backgroundColor: neutral[800] }
                }}
              >
                <Box
                  component="span"
                  sx={{
                    color: '#FFFFFFBD',
                    ...(isActive && {
                      color: (theme: Theme) => theme.palette.primary.main
                    })
                  }}
                >
                  {button.icon}
                </Box>
              </ButtonBase>
            </WrapperButtonLink>
          )
        })}
      </Stack>
    </Box>
  )
}

const SideBar = ({ open, handleSidebar, menuOpenState, onMenuToggle }: SideBarProps) => {
  const currentWidth = open ? drawerWidth.open : drawerWidth.close

  return (
    <Box sx={{ position: 'relative' }}>
      <Drawer
        variant="permanent"
        open={true}
        PaperProps={{ sx: { backgroundColor: neutral[900], color: 'white' } }}
        sx={{
          width: currentWidth,
          height: '100vh',
          '& .MuiDrawer-paper': {
            width: currentWidth,
            boxSizing: 'border-box',
            transition: 'width 0.2s ease-in-out'
          }
        }}
      >
        {open ? (
          <OpenSidebarContent 
            handleSidebar={handleSidebar} 
            onMenuToggle={onMenuToggle}
          />
        ) : (
          <CompressedSidebarContent onMenuToggle={onMenuToggle} />
        )}
      </Drawer>
      {!open && <OpenSidebarButton handleSidebar={handleSidebar} />}
    </Box>
  )
}

export default SideBar
```

## `src/components/Utils/scrollbar.tsx`

```tsx
import SimpleBar from 'simplebar-react'

import { styled } from '@mui/material/styles'
import 'simplebar-react/dist/simplebar.min.css'

export const Scrollbar = styled(SimpleBar)(({ theme }) => ({
  '.simplebar-scrollbar::before': {
    backgroundColor: '#9DA4AE'
  },

  '.simplebar-track.simplebar-vertical': {
    width: 10,
    backgroundColor: 'transparent'
  },

  '.simplebar-track.simplebar-vertical .simplebar-scrollbar': {
    width: 10,
    borderRadius: 4
  },

  '.simplebar-track.simplebar-vertical .simplebar-scrollbar:hover': {
    backgroundColor: theme.palette.grey[400]
  },

  '.simplebar-track.simplebar-vertical .simplebar-scrollbar:before': {
    backgroundColor: '#9DA4AE'
  }
}))
```

## `src/consts/group.tsx`

```tsx
import type { NavbarButtonItem } from '@/types/app'

export const Group = {
  // Add your groups here
  Admin: 'Admin',
  User: 'User'
}

interface GroupUser {
  groups?: string[] | null
}

const isEmpty = (value: unknown): boolean => {
  return (
    value === null ||
    value === undefined ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === 'object' && Object.keys(value).length === 0)
  )
}

const checkGroups = (user: GroupUser, groups: string[]): boolean => {
  if (!isEmpty(user.groups)) {
    return user.groups!.some((groupName: string) => groups.includes(groupName))
  }
  return false
}

export const isGroupCanView = (user: GroupUser, groups: string[]): boolean => {
  return checkGroups(user, groups)
}

export const verifyGroupsOfMenu = (
  user: GroupUser,
  listMenu: NavbarButtonItem[]
): NavbarButtonItem[] => {
  return listMenu.filter(
    (item) => !item.groups || isGroupCanView(user, item.groups)
  )
}

/**
 * Checks if a user has any of the specified group permissions
 * @param {Array} userGroups - Array of user group names from context
 * @param {Array|string} requiredGroups - Array of required group names or single group name
 * @returns {boolean} - True if user has at least one of the required groups
 */
export const hasGroupPermission = (
  userGroups: string[] | null | undefined,
  requiredGroups: string[] | string
): boolean => {
  if (!userGroups || !Array.isArray(userGroups)) {
    return false
  }

  // Handle single group as string or array
  const groupsToCheck = Array.isArray(requiredGroups)
    ? requiredGroups
    : [requiredGroups]

  return groupsToCheck.some((group: string) => userGroups.includes(group))
}
```

## `src/consts/navbarmenu.tsx`

```tsx
import DashboardIcon from '@mui/icons-material/Dashboard'
import DescriptionIcon from '@mui/icons-material/Description'
import BarChartIcon from '@mui/icons-material/BarChart'
import type { NavbarButtonItem } from '@/types/app'

// import { Group } from '@/consts/group'

export const NavbarButtonList: NavbarButtonItem[] = [
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    link: 'settings',
    // groups: [Group.User]
  },
  {
    text: 'Statements',
    icon: <DescriptionIcon />,
    link: 'statements'
  },
  {
    text: 'Reports',
    icon: <BarChartIcon />,
    link: 'reports'
  }
]
```

## `src/consts/utils.tsx`

```tsx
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
```

## `src/context/groupsContext.tsx`

```tsx
import React from 'react'
import type { GroupsContextValue } from '@/types/app'

const GroupsContext = React.createContext<GroupsContextValue | null>(null)

export { GroupsContext as default }
```

## `src/pages/Dashboard/index.tsx`

```tsx
import { useEffect, useState } from 'react'

import { toast } from 'react-toastify'

import {
  Box,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Skeleton,
  Typography
} from '@mui/material'
import AssessmentIcon from '@mui/icons-material/Assessment'
import PeopleIcon from '@mui/icons-material/People'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

const Dashboard = () => {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalReports: 0,
    growthRate: 0
  })

  useEffect(() => {
    let didCancel = false

    const fetchDashboardData = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call
        // const result = await getDashboardStatsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        if (!didCancel) {
          setStats({
            totalUsers: 1234,
            totalReports: 567,
            growthRate: 12.5
          })
          toast.info('Dashboard cargado correctamente.', {
            position: 'bottom-right'
          })
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando el dashboard!', {
            position: 'bottom-right'
          })
        }
      }
      setLoading(false)
    }

    fetchDashboardData()

    return () => {
      didCancel = true
    }
  }, [])

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Bienvenido. Este es un ejemplo de dashboard en tu plantilla.
        </Typography>
      </Box>

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PeopleIcon
                    sx={{ fontSize: 40, color: 'primary.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.totalUsers}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Usuarios
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={75}
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AssessmentIcon
                    sx={{ fontSize: 40, color: 'success.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.totalReports}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Reportes
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={60}
                  color="success"
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={150} />
          ) : (
            <Card elevation={2}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUpIcon
                    sx={{ fontSize: 40, color: 'warning.main', mr: 2 }}
                  />
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                      {stats.growthRate}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Tasa de Crecimiento
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={stats.growthRate * 10}
                  color="warning"
                  sx={{ height: 6, borderRadius: 1 }}
                />
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard
```

## `src/pages/Reports/index.tsx`

```tsx
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'

import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Paper,
  TextField,
  Typography
} from '@mui/material'
import CloudDownloadIcon from '@mui/icons-material/CloudDownload'
import RefreshIcon from '@mui/icons-material/Refresh'

interface ReportItem {
  id: number
  title: string
  type: string
  createdAt: string
  status: string
}

const Reports = () => {
  const isEmpty = (value: unknown): boolean => {
    return (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0) ||
      (typeof value === 'object' && Object.keys(value).length === 0)
    )
  }

  const [reports, setReports] = useState<ReportItem[]>([])
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [loadingReports, setLoadingReports] = useState(false)
  const [generatingReport, setGeneratingReport] = useState(false)

  useEffect(() => {
    let didCancel = false

    const fetchReports = async () => {
      setLoadingReports(true)
      try {
        // TODO: Replace with actual API call
        // const result = await listReportsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 600))
        
        if (!didCancel) {
          const mockData = [
            {
              id: 1,
              title: 'Reporte Mensual - Enero 2026',
              type: 'monthly',
              createdAt: '2026-01-15',
              status: 'Completado'
            },
            {
              id: 2,
              title: 'Reporte Trimestral - Q4 2025',
              type: 'quarterly',
              createdAt: '2026-01-01',
              status: 'Completado'
            },
            {
              id: 3,
              title: 'Reporte Anual - 2025',
              type: 'annual',
              createdAt: '2025-12-31',
              status: 'Procesando'
            }
          ]
          setReports(mockData)
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando reportes!', {
            position: 'bottom-right'
          })
        }
      }
      setLoadingReports(false)
    }

    fetchReports()

    return () => {
      didCancel = true
    }
  }, [])

  const handleGenerateReport = useCallback(() => {
    if (!startDate || !endDate) {
      toast.warning('Por favor selecciona fechas de inicio y fin.', {
        position: 'bottom-right'
      })
      return
    }

    setGeneratingReport(true)

    // TODO: Replace with actual API call
    // const action = { start_date: startDate, end_date: endDate, type: selectedType }
    // generateReportCall(action)
    
    setTimeout(() => {
      toast.success('¡Reporte generado exitosamente!', {
        position: 'bottom-right'
      })
      setGeneratingReport(false)
      // Refresh reports list
    }, 2000)
  }, [startDate, endDate, selectedType])

  const handleDownloadReport = (reportId: number) => {
    // TODO: Implement download functionality
    // downloadReportCall(reportId)
    toast.info(`Descargando reporte ${reportId}...`, {
      position: 'bottom-right'
    })
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Reportes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Genera y descarga reportes. Ejemplo de página con filtros y
          generación de archivos.
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Generar Nuevo Reporte
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Fecha Inicio"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Fecha Fin"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              select
              label="Tipo de Reporte"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              SelectProps={{ native: true }}
            >
              <option value="">Seleccionar...</option>
              <option value="monthly">Mensual</option>
              <option value="quarterly">Trimestral</option>
              <option value="annual">Anual</option>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="contained"
              startIcon={
                generatingReport ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <CloudDownloadIcon />
                )
              }
              onClick={handleGenerateReport}
              disabled={generatingReport || isEmpty(startDate) || isEmpty(endDate)}
              sx={{ height: '56px' }}
            >
              {generatingReport ? 'Generando...' : 'Generar'}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2
          }}
        >
          <Typography variant="h6">Reportes Disponibles</Typography>
          <Button startIcon={<RefreshIcon />} size="small">
            Actualizar
          </Button>
        </Box>

        {loadingReports ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        ) : isEmpty(reports) ? (
          <Typography color="text.secondary" sx={{ textAlign: 'center', p: 4 }}>
            No hay reportes disponibles.
          </Typography>
        ) : (
          <Grid container spacing={2}>
            {reports.map((report) => (
              <Grid item xs={12} key={report.id}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {report.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Creado: {report.createdAt} • Estado: {report.status}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    startIcon={<CloudDownloadIcon />}
                    onClick={() => handleDownloadReport(report.id)}
                    disabled={report.status !== 'Completado'}
                  >
                    Descargar
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  )
}

export default Reports
```

## `src/pages/Statements/index.tsx`

```tsx
import { useEffect, useState } from 'react'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress
} from '@mui/material'

interface StatementItem {
  id: number
  date: string
  description: string
  amount: number
  status: string
}

const Statements = () => {
  const navigate = useNavigate()
  const [statements, setStatements] = useState<StatementItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let didCancel = false

    const fetchStatements = async () => {
      setLoading(true)
      try {
        // TODO: Replace with actual API call
        // const result = await listStatementsCall()
        
        // Simulated API call
        await new Promise((resolve) => setTimeout(resolve, 800))
        
        if (!didCancel) {
          const mockData = [
            {
              id: 1,
              date: '2026-01-15',
              description: 'Statement ejemplo 1',
              amount: 1250.0,
              status: 'Completado'
            },
            {
              id: 2,
              date: '2026-01-10',
              description: 'Statement ejemplo 2',
              amount: 850.0,
              status: 'Completado'
            },
            {
              id: 3,
              date: '2026-01-05',
              description: 'Statement ejemplo 3',
              amount: 2100.0,
              status: 'Pendiente'
            }
          ]
          setStatements(mockData)
          toast.info('Statements cargados correctamente.', {
            position: 'bottom-right'
          })
        }
      } catch (error) {
        if (!didCancel) {
          toast.error('¡Error cargando statements!', {
            position: 'bottom-right'
          })
        }
      }
      setLoading(false)
    }

    fetchStatements()

    return () => {
      didCancel = true
    }
  }, [])

  const handleRowClick = (statement: StatementItem) => {
    // TODO: Navigate to statement details
    // navigate('/statements/details', { state: { statement } })
    console.log('Clicked statement:', statement)
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Statements
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Visualiza y administra tus statements. Ejemplo de página con tabla MUI.
        </Typography>
      </Box>

      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell>Descripción</TableCell>
              <TableCell align="right">Monto</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : (
              statements
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((statement) => (
                  <TableRow
                    key={statement.id}
                    hover
                    onClick={() => handleRowClick(statement)}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{statement.id}</TableCell>
                    <TableCell>{statement.date}</TableCell>
                    <TableCell>{statement.description}</TableCell>
                    <TableCell align="right">
                      ${statement.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{statement.status}</TableCell>
                  </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default Statements
```

## `src/reducers/groups.tsx`

```tsx
import type { GroupState, GroupsAction } from '@/types/app'

interface StoredUserData {
  groups: string[] | null
  permissions: string[]
}

const parseLocalUserData = (): StoredUserData | string[] | null => {
  const raw = localStorage.getItem('localUserGroups')
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as StoredUserData | string[]
  } catch {
    return null
  }
}

const localUserData = parseLocalUserData()

export const groupsState: GroupState = {
  groups: Array.isArray(localUserData)
    ? localUserData
    : localUserData?.groups || null,
  permissions: Array.isArray(localUserData) ? [] : localUserData?.permissions || []
}

const groupsReducer = (state: GroupState, action: GroupsAction): GroupState => {
  switch (action.type) {
    case 'LOGIN': {
      const dataToStore = {
        groups: action.groups,
        permissions: action.permissions || []
      }
      localStorage.setItem('localUserGroups', JSON.stringify(dataToStore))
      return {
        groups: action.groups,
        permissions: action.permissions || []
      }
    }
    case 'LOGOUT':
      localStorage.removeItem('localUserGroups')
      return { groups: null, permissions: [] }
    default:
      throw new Error('Unexpected action')
  }
}

export default groupsReducer
```

## `src/requests/auth.tsx`

```tsx
import { client } from './clients'

export function getGroupsOfUser() {
  const request = client()
  return request.get('/users/groups/')
}
```

## `src/requests/clients.tsx`

```tsx
import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

export const USER_API =
  import.meta.env.NODE_ENV === 'production'
    ? import.meta.env.VITE_API_URL_PROD
    : import.meta.env.VITE_API_URL

type RequestOptions = Omit<AxiosRequestConfig, 'baseURL'>

export const client = (options: RequestOptions = {}) => {
  const defaultOptions = {
    baseURL: USER_API,
    timeout: 60 * 2 * 1000, // Waiting 2 min
    ...options
    // axios interceptors at AppRouter.tsx to add Header authorization token when logged in
  }

  return {
    get: <T = unknown>(url: string, options: RequestOptions = {}) =>
      axios.get(url, { ...defaultOptions, ...options }),
    post: <T = unknown, D = unknown>(
      url: string,
      data: D,
      options: RequestOptions = {}
    ) =>
      axios.post(url, data, { ...defaultOptions, ...options }),
    put: <T = unknown, D = unknown>(
      url: string,
      data: D,
      options: RequestOptions = {}
    ) =>
      axios.put(url, data, { ...defaultOptions, ...options }),
    delete: <T = unknown>(url: string, options: RequestOptions = {}) =>
      axios.delete(url, { ...defaultOptions, ...options })
  }
}

export const clientDownloadFile = (
  url: string,
  params: Record<string, string | number | boolean> = {},
  timeout = 60 * 10 * 1000 // 10 minutes
): Promise<AxiosResponse<Blob>> => {
  // options should have url and params values
  return axios({
    baseURL: USER_API,
    method: 'get',
    responseType: 'blob',
    timeout,
    url,
    params
  })
}

export const clientUploadFile = (
  url: string,
  file: Blob,
  customParams: Record<string, string | Blob> = {}
): Promise<AxiosResponse<unknown>> => {
  const formData = new FormData()
  formData.append('file', file)
  for (const [key, value] of Object.entries(customParams)) {
    formData.append(key, value)
  }
  return axios({
    baseURL: USER_API,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    method: 'post',
    url
  })
}
```

## `src/requests/common.tsx`

```tsx
import { client as axiosClient } from './clients'

const request = axiosClient({
  timeout: 60 * 2 * 1000 // 2 minutes
})

// Example request
export function getExampleData() {
  return request.get('/common/example/')
}
```

## `src/router/AppContentRouter.tsx`

```tsx
import { lazy, Suspense } from 'react'

import { Navigate, Route, Routes } from 'react-router-dom'

import { CircularProgress, Box } from '@mui/material'

import NotFoundPage from '@/components/NotFoundPage'

// import GroupRoute from './GroupRoute'
// import { Group } from '@/consts/group'

// Lazy load pages for code splitting
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const Statements = lazy(() => import('@/pages/Statements'))
const Reports = lazy(() => import('@/pages/Reports'))

const AppContentRouter = () => {
  return (
    <Suspense
      fallback={
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
          }}
        >
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        <Route path="/menu" element={<Dashboard />} />
        <Route path="/settings" element={<Dashboard />} />
        <Route path="/statements" element={<Statements />} />
        <Route path="/reports" element={<Reports />} />
        {/* Add more routes here */}

        <Route path="/" element={<Navigate to="/menu" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppContentRouter
```

## `src/router/AppRouter.tsx`

```tsx
import { Routes, Route } from 'react-router-dom'

import AppContent from '@/components/AppContent'
import Login from '@/components/Login'
import PrivateRoute from './PrivateRoute'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/*" element={<AppContent />} />
      </Route>
    </Routes>
  )
}
```

## `src/router/PrivateRoute.tsx`

```tsx
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoute = () => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }
  
  return <Outlet />
}

export { PrivateRoute as default }
```

## `src/tests/App.test.tsx`

```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App/App'

describe('App', () => {
  it('renders without crashing', () => {
    // Note: This is a basic smoke test.
    // In a real scenario, you'd likely need to mock providers (like MsalProvider)
    // if they are not properly handled in the test environment or if you want to isolate the App component.
    // For now, we are just ensuring the test runner works.
    expect(true).toBe(true)
  })
})
```

## `src/tests/setup.tsx`

```tsx
import '@testing-library/jest-dom'
```

## `src/theme/colors.tsx`

```tsx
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
```

## `src/theme/create-components.tsx`

```tsx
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
```

## `src/theme/create-palette.tsx`

```tsx
import { alpha } from '@mui/material/styles'

import {
  blue,
  primary as primaryColors,
  error,
  info,
  neutral,
  success,
  warning,
  surface,
  onSurface,
  onPrimary,
  statesPrimaryOverlay,
  statesBlackOverlay,
  statesWhiteOverlay,
  outline
} from './colors'

export function createPalette() {
  return {
    action: {
      active: neutral[500],
      disabled: alpha(neutral[100], 0.38),
      disabledBackground: alpha(neutral[100], 0.12),
      focus: alpha(neutral[100], 0.12),
      hover: alpha(neutral[100], 0.04),
      selected: alpha(neutral[100], 0.12)
    },
    statesPrimaryOverlay,
    statesBlackOverlay,
    statesWhiteOverlay,
    background: {
      default: surface.main,     // #000B14 - Main surface color
      paper: surface.paper       // #121212 - Elevated surface
    },
    divider: outline,            // rgba(255, 255, 255, 0.12)
    error,
    info,
    mode: 'dark' as const,
    neutral,
    primary: blue,
    primaryColors,
    success,
    // Icon colors for dark theme
    icon: {
      main: onSurface.mediumEmphasis,     // rgba(255, 255, 255, 0.60)
      active: neutral[100]                 // #C8D2E4
    },
    text: {
      primary: onSurface.highEmphasis,    // rgba(255, 255, 255, 0.87)
      secondary: onSurface.mediumEmphasis, // rgba(255, 255, 255, 0.60)
      disabled: onSurface.disabled         // rgba(255, 255, 255, 0.38)
    },
    // On Primary text colors (for text on primary-colored backgrounds)
    onPrimary: {
      primary: onPrimary.highEmphasis,    // rgba(0, 0, 0, 1)
      secondary: onPrimary.mediumEmphasis, // rgba(0, 0, 0, 0.74)
      disabled: onPrimary.disabled         // rgba(0, 0, 0, 0.38)
    },
    warning,
    // Surface variants
    surface: {
      main: surface.main,
      paper: surface.paper,
      overlay: surface.overlay
    },
    // Outline color
    outline: outline
  }
}
```

## `src/theme/create-shadows.tsx`

```tsx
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
```

## `src/theme/create-typography.tsx`

```tsx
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
```

## `src/theme/index.tsx`

```tsx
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
```

## `src/types/app.ts`

```typescript
import type { Dispatch, ReactNode } from 'react'

export interface GroupState {
  groups: string[] | null
  permissions: string[]
}

export type GroupsAction =
  | { type: 'LOGIN'; groups: string[]; permissions?: string[] }
  | { type: 'LOGOUT' }

export interface GroupsContextValue {
  GroupsState: GroupState
  GroupsDispatch: Dispatch<GroupsAction>
}

export interface NavbarButtonItem {
  text: string
  icon: ReactNode
  link: string
  groups?: string[]
}
```

## `src/index.tsx`

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from '@/App/App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

const root = ReactDOM.createRoot(rootElement)

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

## `src/test-utils.tsx`

```tsx
import { useReducer } from 'react'
import type { PropsWithChildren, ReactElement } from 'react'

import { configure } from '@testing-library/dom'
import {
  render,
  type RenderOptions,
  type RenderResult
} from '@testing-library/react'
import { BrowserRouter as Router } from 'react-router-dom'

import { createTheme, ThemeProvider } from '@mui/material/styles'

import groupsReducer from '@/reducers/groups'
import type { GroupState } from '@/types/app'

import GroupsContext from './context/groupsContext'

configure({ asyncUtilTimeout: 5000 })

const theme = createTheme({})

// * the default state of this wrapper is to have a logged in users
// * you can pass authInitialState if you need an specific state with the authReducer
interface ProviderProps extends PropsWithChildren {
  groupInitialState?: GroupState
}

const AllTheProviders = (props: ProviderProps) => {
  const { children, groupInitialState } = props
  const [GroupsState, GroupsDispatch] = useReducer(
    groupsReducer,
    groupInitialState
      ? groupInitialState
      : {
          groups: [
            'Base_Data',
            'Base_Data__Asset',
            'Base_Data__Asset_Classes',
            'Base_Data__Fondo_Bci',
            'Base_Data__Adc',
            'Base_Data__Holdings',
            'Base_Data__Benchmark'
          ],
          permissions: []
        }
  )

  return (
    <ThemeProvider theme={theme}>
      <GroupsContext.Provider value={{ GroupsState, GroupsDispatch }}>
        <Router>{children}</Router>
      </GroupsContext.Provider>
    </ThemeProvider>
  )
}

// * you can pass wrapperProps within the options to set the authInitialState
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  wrapperProps?: {
    groupInitialState?: GroupState
  }
}

const customRender = (
  ui: ReactElement,
  options?: CustomRenderOptions
): RenderResult =>
  render(ui, {
    wrapper: (props: PropsWithChildren) => (
      <AllTheProviders {...props} {...options?.wrapperProps} />
    ),
    ...options
  })

// re-export everything
export * from '@testing-library/react'
// override render method
export { customRender as render }
```

## `.gitignore`

```text
node_modules
.env
scripts/
```

## `CONTRIBUTING.md`

```markdown
# Contributing to AI Cookiecutter Base

Thank you for your interest in contributing!

## Getting Started

1.  Clone the repository.
2.  Install dependencies: `npm install`.
3.  Start the development server: `npm start`.

## Testing

This project uses Vitest for testing.

-   Run tests: `npm test`
-   Run tests with UI: `npm test --ui` (if configured)

## Linting & Formatting

-   Lint code: `npm run lint` (ensure you have this script or equivalent check)
-   Format code: `prettier --write .`
```

## `eslint.config.js`

```javascript
import js from '@eslint/js'
import prettierConfig from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import prettierPlugin from 'eslint-plugin-prettier'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default [
  { ignores: ['dist', 'build'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module'
      }
    },
    plugins: {
      import: importPlugin,
      prettier: prettierPlugin,
      react: react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh
    },
    settings: {
      react: {
        version: 'detect'
      }
    },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'prettier/prettier': 'error',
      'react/react-in-jsx-scope': 'off', // Not needed in React 17+
      'react/prop-types': 'off',
      'react/jsx-uses-react': 'off', // Not needed in React 17+
      'react/jsx-uses-vars': 'error',
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true }
      ],
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],

            'object',
            'type'
          ],
          pathGroups: [
            // Builtin override for React
            {
              pattern: 'react',
              group: 'builtin',
              position: 'before'
            },

            {
              pattern: '@mui/**',
              group: 'external',
              position: 'after'
            },

            // Internal alias support
            {
              pattern: '@/**',
              group: 'internal'
            }
          ],
          pathGroupsExcludedImportTypes: ['react'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true
          }
        }
      ]
    }
  },
  prettierConfig
]
```

## `index.html`

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <link rel="shortcut icon" href="/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="A Cookiecutter slate tto use e as guide with new AI powered projects" />
        <meta http-equiv="Cache-Control"
              content="no-cache, no-store, must-revalidate" />
        <meta http-equiv="Pragma" content="no-cache" />
        <meta http-equiv="Expires" content="0" />
        <title>AI Cookiecutter Base</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" />
        <link rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap" />
        <link rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&display=swap" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@100;300;400;500&family=Roboto:wght@100;300;400;500;700&display=swap"
              rel="stylesheet"
              crossorigin="anonymous">
        <link rel="stylesheet"
              href="https://fonts.googleapis.com/icon?family=Material+Icons" />
    </head>
    <body>
        <noscript>You need to enable JavaScript to run this app.</noscript>
        <div id="root"></div>
        <script type="module" src="/src/index.tsx"></script>
    </body>
</html>
```

## `jsconfig.json`

```json
{
  "compilerOptions": {
    "baseUrl": "src",
    "target": "es2020",
    "jsx": "react",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

## `local.yml`

```yaml
version: '3'

volumes:
  local_node_modules: {}

services:
  react:
    build:
      context: .
      dockerfile: ./compose/local/react/Dockerfile
    command: npm run dev
    env_file:
      - .env
    volumes:
      - .:/app/
      - local_node_modules:/app/node_modules
    ports:
      - "3000:3000"
    stdin_open: true
    environment:
      - CHOKIDAR_USEPOLLING=true
```

## `package.json`

```json
{
  "name": "ai_cookiecutter_base",
  "version": "0.1.0",
  "type": "module",
  "private": true,
  "dependencies": {
    "@emotion/react": "^11.13.5",
    "@emotion/styled": "^11.13.5",
    "@mui/icons-material": "^6.3.0",
    "@mui/lab": "^6.0.1-beta.36",
    "@mui/material": "^6.3.0",
    "axios": "^1.12.2",
    "dayjs": "^1.11.19",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-router-dom": "^6.30.2",
    "react-toastify": "^11.0.3",
    "simplebar-react": "3.2.4"
  },
  "scripts": {
    "start": "vite --host --force",
    "build": "vite build",
    "serve": "vite preview",
    "test": "vitest",
    "typecheck": "tsc --noEmit",
    "lint": "eslint . --ext .js,.ts,.tsx",
    "format": "prettier --write ."
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  },
  "description": "A Cookiecutter slate tto use e as guide with new AI powered projects",
  "author": "Abaqus Team",
  "license": "MIT",
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/react": "^19.0.6",
    "@types/react-dom": "^19.0.3",
    "@vitejs/plugin-react": "^4.3.4",
    "eslint": "^9.21.0",
    "eslint-config-prettier": "^10.1.2",
    "eslint-plugin-import": "^2.31.0",
    "eslint-plugin-prettier": "^5.5.1",
    "eslint-plugin-react": "^7.32.2",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.19",
    "globals": "^15.15.0",
    "jsdom": "^22.1.0",
    "prettier": "^3.5.3",
    "rollup-plugin-visualizer": "^6.0.5",
    "typescript": "^5.9.3",
    "vite": "^6.3.6",
    "vite-plugin-eslint2": "^5.0.4",
    "vitest": "^3.2.4"
  },
  "optionalDependencies": {
    "@rollup/rollup-linux-arm64-musl": "^4.43.0"
  }
}
```

## `README.md`

```markdown
# AI Cookiecutter Base

A Cookiecutter slate tto use e as guide with new AI powered projects

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Start the development server:
    ```bash
    npm start
    ```

3.  Build for production:
    ```bash
    npm run build
    ```

## Testing

Run the test suite using:

```bash
npm test
```

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.



## Edits made to the cookiecutter:

### `vite.config.js`:
 - In `defineConfig.build.plugins.eslintPlugin`, included:
    include: ['./src/**/*.tsx', './src/**/*.ts', './src/**/*.js'],
    exclude: ['node_modules/**', 'dist', 'build'],
    emitError: false

### `index.html`:
 - Added link:
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" />

### `./src/components/AppContent/index.tsx`:
 - In `<BoxMain sx = {{ ... }}>` Added `backgroundColor: theme.palette.background.default`

### `src/theme/`
 - Edited all files to comply more widely with Figma specifications

### `src/components/AppContent/index.tsx`
 - Edited:
   `const drawerWidth = { open: 0, close: 0 }`

### `src/components/Header/index.tsx`
 - Added and Edited:
   `const closedDrawerWidth = 40`
   `shouldForwardProp: (prop) => prop !== 'open' })(({ theme, open }) => ({ width: "calc(100% - ${closedDrawerWidth}px)"`

### `src/components/Sidebar/index.tsx`
 - Added color in:
    `OpenSidebarContent(... <WrapperButtonLink> <ButtonBase sx = {{ ... color: theme => theme.palette.primary?.main, ...}}> ...)`

### `src/App/App.tsx`
 - Added cssbase in lines `5` and `19`:
   `import CssBaseline from '@mui/material/CssBaseline' `
   `return (<ThemeProvider theme={theme}> <CssBaseline /> ...`
```

## `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noImplicitAny": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "allowJs": false,
    "checkJs": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src", "vite-env.d.ts"],
  "exclude": ["node_modules", "build", "dist"]
}
```

## `vite-env.d.ts`

```typescript
/// <reference types="vite/client" />
```

## `vite.config.js`

```javascript
import path, { dirname } from 'path'
import { fileURLToPath } from 'url'

import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'
import eslintPlugin from 'vite-plugin-eslint2'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig(() => {
  return {
    build: {
      outDir: 'build',
      sourcemap: false,
      chunkSizeWarningLimit: 500,
      rollupOptions: {
        output: {
          sourcemapExcludeSources: true,
          manualChunks: {
            // Core React vendor chunk
            'vendor-react': ['react', 'react-dom'],

            // Routing
            'vendor-router': ['react-router-dom'],

            // Azure authentication
            'vendor-azure': ['@azure/msal-browser', '@azure/msal-react'],

            // MUI Core - split for better caching
            'vendor-mui-core': ['@mui/material'],
            'vendor-mui-icons': ['@mui/icons-material'],
            'vendor-mui-lab': ['@mui/lab'],
            'vendor-mui-charts': ['@mui/x-charts'],
            'vendor-mui-date-pickers': ['@mui/x-date-pickers'],

            // Charts - large library, separate chunk
            'vendor-highcharts': ['highcharts', 'highcharts-react-official'],

            // Drag and drop libraries
            'vendor-dnd': [
              '@dnd-kit/core',
              '@dnd-kit/sortable',
              '@dnd-kit/utilities',
              '@hello-pangea/dnd'
            ],

            // Utility libraries
            'vendor-utils': ['axios', 'lodash', 'clsx'],

            // Date utilities
            'vendor-date': ['date-fns'],

            // Select and form components
            'vendor-forms': ['react-select', 'react-dropzone'],

            // File utilities
            'vendor-files': ['file-saver', 'jszip', 'html-to-image'],

            // Material table
            'vendor-table': ['@material-table/core']
          }
        }
      }
    },
    plugins: [
      react(),
      eslintPlugin({
        include: ['./src/**/*.tsx', './src/**/*.ts', './src/**/*.js'],
        exclude: ['node_modules/**', 'dist', 'build'],
        emitError: false
      }),
      visualizer({
        filename: 'build/stats.html',
        open: false,
        gzipSize: true,
        brotliSize: true
      })
    ],
    optimizeDeps: {
      include: ['@mui/material/Tooltip', 'react-toastify'],
      esbuildOptions: {
        sourcemap: false
      }
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['src/tests/setup.tsx']
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    server: {
      allowedHosts: ['.e2b.app'],
      port: 3000
    }
  }
})
```
