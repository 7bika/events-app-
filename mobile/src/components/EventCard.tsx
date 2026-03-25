import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { Event } from "../types"

interface Props {
  event: Event
  onPress: (event: Event) => void
}

// component to display event details in a card format with pressable functionality
export default function EventCard({ event, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(event)}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {event.description}
      </Text>
      <View style={styles.meta}>
        <Text style={styles.metaText}>
          📅 {new Date(event.date).toLocaleDateString()}
        </Text>
        <Text style={styles.metaText}>📍 {event.location}</Text>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 10,
  },
  meta: {
    flexDirection: "row",
    gap: 12,
  },
  metaText: {
    fontSize: 12,
    color: "#9ca3af",
  },
})
