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
