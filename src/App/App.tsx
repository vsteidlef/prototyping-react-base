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
