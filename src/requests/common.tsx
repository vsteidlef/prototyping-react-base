import { client as axiosClient } from './clients'

const request = axiosClient({
  timeout: 60 * 2 * 1000 // 2 minutes
})

// Example request
export function getExampleData() {
  return request.get('/common/example/')
}
