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
