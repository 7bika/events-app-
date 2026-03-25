import { useEffect, useState } from "react"
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native"
import { useRouter } from "expo-router"
import { useAuth } from "../src/context/AuthContext"
import { getEvents } from "../src/lib/api"
import EventCard from "../src/components/EventCard"
import { Event } from "../src/types/index"

export default function HomeScreen() {
  const router = useRouter()
  
  const { user, logout } = useAuth() 
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchEvents = async () => {
    try {
      const res = await getEvents()
      setEvents(res.data)
    } catch {
      console.error("Failed to fetch events")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const onRefresh = () => {
    setRefreshing(true)
    fetchEvents()
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Events</Text>
          {user && <Text style={styles.headerSub}>Hello, {user.name} 👋</Text>}
        </View>
        {user ? (
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => router.push("/(auth)/signin")}
            style={styles.loginBtn}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              onPress={() =>
                router.push({
                  pathname: "/events/[id]",
                  params: {
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    date: item.date,
                    location: item.location,
                  },
                })
              }
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>No events available.</Text>
          }
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: { fontSize: 24, fontWeight: "700", color: "#1a1a2e" },
  headerSub: { fontSize: 13, color: "#6b7280", marginTop: 2 },
  logoutBtn: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  logoutText: { color: "#dc2626", fontWeight: "600", fontSize: 13 },
  loginBtn: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  loginText: { color: "#2563eb", fontWeight: "600", fontSize: 13 },
  list: { padding: 16 },
  loader: { marginTop: 40 },
  empty: { textAlign: "center", color: "#9ca3af", marginTop: 40 },
})
