"use client"
import { Event } from "@/types"
import { useRouter } from "next/navigation"

interface Props {
  event: Event
  onDelete: (id: number) => void
}

// component to display event details in a card format with delete and view clients options
export default function EventCard({ event, onDelete }: Props) {
  const router = useRouter()

  return (
    <div className="bg-white rounded-2xl shadow p-5 flex flex-col gap-3 hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-800">{event.title}</h3>
        <button
          onClick={() => onDelete(event.id)}
          className="text-red-400 hover:text-red-600 text-sm font-medium transition"
        >
          Delete
        </button>
      </div>
      <p className="text-gray-700 text-sm">{event.description}</p>
      <div className="flex gap-4 text-xs text-gray-800">
        <span>{new Date(event.date).toLocaleDateString()}</span>
        <span> {event.location} </span>
      </div>
      <button
        onClick={() => router.push(`/events/${event.id}`)}
        className="mt-auto text-blue-600 hover:text-blue-800 text-sm font-medium text-left transition"
      >
        View registered clients →
      </button>
    </div>
  )
}
