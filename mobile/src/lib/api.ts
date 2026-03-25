import axios from "axios"


// our apis 

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
})

export const setAuthToken = (token: string) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`
}

export const clearAuthToken = () => {
  delete api.defaults.headers.common["Authorization"]
}

export const signin = (email: string, password: string) =>
  api.post("/auth/signin", { email, password })

export const signup = (name: string, email: string, password: string) =>
  api.post("/auth/signup", { name, email, password })

export const getEvents = () => api.get("/events")

export const getEventClients = (id: number) => api.get(`/events/${id}/clients`)

export const registerToEvent = (eventId: number) =>
  api.post(`/registrations/${eventId}`)
