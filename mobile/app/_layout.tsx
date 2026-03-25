import { Stack } from "expo-router"
import { AuthProvider, useAuth } from "../src/context/AuthContext"
import { ActivityIndicator, View } from "react-native"
import Toast from "react-native-toast-message"

function RootLayoutNav() {
  const { isLoading } = useAuth()

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    )
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="events/[id]" />
        <Stack.Screen name="(auth)/signin" />
        <Stack.Screen name="(auth)/signup" />
      </Stack>
      <Toast />
    </>
  )
}

// main layout
export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  )
}
