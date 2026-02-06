export interface User {
  id: number
  name: string
  username: string
  email: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: { lat: string; lng: string }
  }
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(USERS_URL)
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}
