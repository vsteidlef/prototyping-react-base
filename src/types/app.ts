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
