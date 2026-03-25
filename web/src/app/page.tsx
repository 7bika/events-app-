"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import EventCard from "@/components/EventCard"
import EventForm from "@/components/EventForm"
import { getEvents, createEvent, signin } from "@/lib/api"
import { Event } from "@/types"

// main page component that displays events and handles authentication and event creation
export default function Home() {
  const [events, setEvents] = useState<Event[]>([])
  const [token, setToken] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [authForm, setAuthForm] = useState({ email: "", password: "" })
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("token")
    if (stored) {
      setToken(stored)
      setIsLoggedIn(true)
    }
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    const data = await getEvents()
    setEvents(data)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = await signin(authForm.email, authForm.password)
    if (data.accessToken) {
      localStorage.setItem("token", data.accessToken)
      setToken(data.accessToken)
      setIsLoggedIn(true)
      toast.success("Logged in!")
    } else {
      toast.error("Invalid credentials")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    setToken("")
    setIsLoggedIn(false)
    toast.success("Logged out")
  }

  const handleCreate = async (form: {
    title: string
    description: string
    date: string
    location: string
  }) => {
    setLoading(true)
    const data = await createEvent(form, token)
    if (data.id) {
      setEvents((prev) => [...prev, data])
      toast.success("Event created!")
    } else {
      toast.error("Failed to create event")
    }
    setLoading(false)
  }

  const handleDelete = async (id: number) => {
    if (!isLoggedIn) {
      toast.error("You must be logged in to delete events")
      return
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) {
      setEvents((prev) => prev.filter((e) => e.id !== id))
      toast.success("Event deleted")
    } else {
      toast.error("Failed to delete event")
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">EventsApp</h1>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-red-500 transition"
          >
            Logout
          </button>
        ) : null}
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          {!isLoggedIn ? (
            <form
              onSubmit={handleLogin}
              className="bg-white rounded-2xl shadow p-6 space-y-4"
            >
              <h2 className="text-xl font-semibold text-gray-800">Login</h2>
              <input
                type="email"
                placeholder="Email"
                value={authForm.email}
                onChange={(e) =>
                  setAuthForm({ ...authForm, email: e.target.value })
                }
                required
                className="w-full border border-gray-200 text-gray-700  rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({ ...authForm, password: e.target.value })
                }
                required
                className="w-full border border-gray-200  text-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
              >
                Login
              </button>
            </form>
          ) : (
            <EventForm onSubmit={handleCreate} loading={loading} />
          )}
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Events ({events.length})
          </h2>
          {events.length === 0 ? (
            <p className="text-gray-400 text-sm">No events yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
