export interface User {
  id: number
  name: string
  email: string
  role: string
}

export interface Event {
  id: number
  title: string
  description: string
  date: string
  location: string
  created_at: string
}

export interface Client {
  id: number
  name: string
  email: string
  registered_at: string
}
