import React from 'react'
import type { GroupsContextValue } from '@/types/app'

const GroupsContext = React.createContext<GroupsContextValue | null>(null)

export { GroupsContext as default }
