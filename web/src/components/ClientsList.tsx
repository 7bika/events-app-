"use client"
import { Client } from "@/types"

interface Props {
  clients: Client[]
}

// component to display list of clients registered for an event
export default function ClientsList({ clients }: Props) {
  if (clients.length === 0) {
    return (
      <p className="text-gray-400 text-sm text-center py-8">
        No clients registered yet.
      </p>
    )
  }

  return (
    <div className="space-y-3">
      {clients.map((client) => (
        <div
          key={client.id}
          className="bg-white rounded-xl shadow px-5 py-4 flex justify-between items-center"
        >
          <div>
            <p className="font-medium text-gray-800">{client.name}</p>
            <p className="text-sm text-gray-400">{client.email}</p>
          </div>
          <span className="text-xs text-gray-300">
            {new Date(client.registered_at).toLocaleDateString()}
          </span>
        </div>
      ))}
    </div>
  )
}
