import React from "react"
import { createRoot } from "react-dom/client"
import axios from "axios"
import "./index.css"
import LoginPage from "./pages/LoginPage"
import DashboardPage from "./pages/DashboardPage"
function App() {
  React.useEffect(() => { axios.defaults.baseURL = (import.meta as any).env?.VITE_API_URL || "" }, [])
  const [token, setToken] = React.useState<string | null>(null)
  return token ? React.createElement(DashboardPage, { token, onLogout: () => setToken(null) }) : React.createElement(LoginPage, { onLogin: setToken })
}
const root = createRoot(document.getElementById("root")!)
root.render(React.createElement(App))


