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
