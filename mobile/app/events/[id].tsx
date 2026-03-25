import { useEffect, useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
} from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useAuth } from "../../src/context/AuthContext"
import { getEventClients, registerToEvent } from "../../src/lib/api"
import { Client } from "../../src/types/index"

export default function EventDetailScreen() {
  // get event details from route params
  const { id, title, description, date, location } = useLocalSearchParams<{
    id: string
    title: string
    description: string
    date: string
    location: string
  }>()
  const router = useRouter()
  const { user } = useAuth()
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    if (user) {
      getEventClients(Number(id))
        .then((res) => {
          setClients(res.data)
          const already = res.data.some((c: Client) => c.id === user.id)
          setIsRegistered(already)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [id, user])

  const handleRegister = async () => {
    if (!user) {
      Alert.alert(
        "Login required",
        "Please sign in to register for this event.",
      )
      router.push("/(auth)/signin")
      return
    }
    setRegistering(true)
    try {
      await registerToEvent(Number(id))
      setIsRegistered(true)
      Alert.alert("Success", "You are registered for this event!")
      const res = await getEventClients(Number(id))
      setClients(res.data)
    } catch {
      Alert.alert("Error", "Already registered or something went wrong.")
    } finally {
      setRegistering(false)
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>
            📅 {date ? new Date(date).toLocaleDateString() : ""}
          </Text>
          <Text style={styles.metaText}>📍 {location}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <TouchableOpacity
          style={[
            styles.registerBtn,
            isRegistered && styles.registeredBtn,
            registering && styles.disabledBtn,
          ]}
          onPress={handleRegister}
          disabled={isRegistered || registering}
        >
          <Text style={styles.registerText}>
            {registering
              ? "Registering..."
              : isRegistered
                ? "✓ Already Registered"
                : "Register for this Event"}
          </Text>
        </TouchableOpacity>

        {user && (
          <>
            <Text style={styles.sectionTitle}>
              Registered Clients ({clients.length})
            </Text>
            {loading ? (
              <ActivityIndicator color="#2563eb" />
            ) : clients.length === 0 ? (
              <Text style={styles.empty}>No clients registered yet.</Text>
            ) : (
              clients.map((client) => (
                <View key={client.id} style={styles.clientCard}>
                  <Text style={styles.clientName}>{client.name}</Text>
                  <Text style={styles.clientEmail}>{client.email}</Text>
                </View>
              ))
            )}
          </>
        )}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  hero: {
    backgroundColor: "#fff",
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  back: { marginBottom: 16 },
  backText: { color: "#2563eb", fontSize: 15, fontWeight: "500" },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 10,
  },
  description: { fontSize: 15, color: "#6b7280", marginBottom: 16 },
  meta: { flexDirection: "row", gap: 16 },
  metaText: { fontSize: 13, color: "#9ca3af" },
  body: { padding: 20 },
  registerBtn: {
    backgroundColor: "#2563eb",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 28,
  },
  registeredBtn: { backgroundColor: "#16a34a" },
  disabledBtn: { opacity: 0.6 },
  registerText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: 14,
  },
  empty: { color: "#9ca3af", textAlign: "center", marginTop: 20 },
  clientCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  clientName: { fontSize: 15, fontWeight: "600", color: "#1a1a2e" },
  clientEmail: { fontSize: 13, color: "#6b7280", marginTop: 2 },
})
