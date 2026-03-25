"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getEventClients } from "@/lib/api"
import ClientsList from "@/components/ClientsList"
import { Client } from "@/types"

export default function EventDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [unauthorized, setUnauthorized] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token") || ""
    if (!token) {
      setUnauthorized(true)
      setLoading(false)
      return
    }
    getEventClients(Number(id), token).then((data) => {
      if (Array.isArray(data)) {
        setClients(data)
      } else {
        setUnauthorized(true)
      }
      setLoading(false)
    })
  }, [id])

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 transition"
        >
          Back
        </button>
        <h1 className="text-xl font-bold text-blue-600">Registered Clients</h1>
      </nav>
      <div className="max-w-2xl mx-auto px-6 py-10">
        {loading ? (
          <p className="text-gray-400 text-sm text-center">Loading...</p>
        ) : unauthorized ? (
          <div className="text-center space-y-3">
            <p className="text-gray-500">
              You must be logged in to view registered clients.
            </p>
            <button
              onClick={() => router.push("/")}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium transition"
            >
              Go back and login
            </button>
          </div>
        ) : (
          <ClientsList clients={clients} />
        )}
      </div>
    </main>
  )
}
