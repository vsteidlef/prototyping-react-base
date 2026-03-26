import { client } from './clients'

export function getGroupsOfUser() {
  const request = client()
  return request.get('/users/groups/')
}
