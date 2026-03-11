import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar si hay usuario en localStorage al cargar
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  // Login temporal sin BD
  const login = async (usuario, password, tipo = "alumno") => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 800))

    if (tipo === "admin") {
      // Admin: usuario=admin, password=admin
      if (usuario === "admin" && password === "admin") {
        const userData = {
          id: 0,
          nombre: "Administrador",
          tipo: "admin"
        }
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        localStorage.setItem("token", "admin-token-temp")
        return { success: true, data: { tipo_usuario: "admin", nombre_completo: "Administrador" } }
      }
    } else {
      // Alumno: usuario=12345678, password=1234
      if (usuario === "12345678" && password === "1234") {
        const userData = {
          id: 12345678,
          nombre: "Alumno de Prueba",
          tipo: "alumno"
        }
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        localStorage.setItem("token", "alumno-token-temp")
        return { success: true, data: { tipo_usuario: "alumno", nombre_completo: "Alumno de Prueba" } }
      }
    }

    return { success: false, error: "Credenciales incorrectas" }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    localStorage.removeItem("token")
  }

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.tipo === "admin",
    isAlumno: user?.tipo === "alumno",
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}