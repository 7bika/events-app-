import { createContext, useContext, useEffect, useState } from "react"
import * as SecureStore from "expo-secure-store"
import { setAuthToken, clearAuthToken } from "../lib/api"
import { User } from "../types"

interface AuthContextType {
  user: User | null
  token: string | null
  login: (user: User, token: string) => Promise<void>
  logout: () => Promise<void>
  isLoading: boolean
}

// global state management

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

// provider component to wrap the app and provide auth state
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadToken = async () => {
      const stored = await SecureStore.getItemAsync("token")
      const storedUser = await SecureStore.getItemAsync("user")
      if (stored && storedUser) {
        setToken(stored)
        setUser(JSON.parse(storedUser))
        setAuthToken(stored)
      }
      setIsLoading(false)
    }
    loadToken()
  }, [])

  const login = async (user: User, token: string) => {
    await SecureStore.setItemAsync("token", token)
    await SecureStore.setItemAsync("user", JSON.stringify(user))
    setToken(token)
    setUser(user)
    setAuthToken(token)
  }

  const logout = async () => {
    await SecureStore.deleteItemAsync("token")
    await SecureStore.deleteItemAsync("user")
    setToken(null)
    setUser(null)
    clearAuthToken()
  }

  return (
    // provide auth state and functions to the app
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
