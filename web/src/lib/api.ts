const BASE_URL = process.env.NEXT_PUBLIC_API_URL

// api functions to interact with the backend server

export const getEvents = async (): Promise<any[]> => {
  const res = await fetch(`${BASE_URL}/events`)
  return res.json()
}

export const createEvent = async (
  data: {
    title: string
    description: string
    date: string
    location: string
  },
  token: string,
) => {
  const res = await fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
  return res.json()
}

export const deleteEvent = async (id: number, token: string) => {
  await fetch(`${BASE_URL}/events/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  })
}

export const getEventClients = async (id: number, token: string) => {
  const res = await fetch(`${BASE_URL}/events/${id}/clients`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return res.json()
}

export const signin = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  return res.json()
}

export const signup = async (name: string, email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  })
  return res.json()
}
