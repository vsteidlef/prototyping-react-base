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
