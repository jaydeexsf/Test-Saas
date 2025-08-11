import React from "react"
import axios from "axios"
type Props = { onLogin: (token: string) => void }
export default function LoginPage(props: Props) {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const res = await axios.post("/api/auth/login", { email, password })
      props.onLogin(res.data.tokens.accessToken)
    } catch {
      setError("Invalid credentials")
    }
  }
  return React.createElement("div", { className: "p-8 max-w-sm mx-auto" },
    React.createElement("h1", { className: "text-2xl mb-4" }, "CredentialGuard Login"),
    error ? React.createElement("div", { className: "text-red-600 mb-2" }, error) : null,
    React.createElement("form", { onSubmit: submit, className: "space-y-3" },
      React.createElement("input", { className: "border p-2 w-full", placeholder: "Email", value: email, onChange: e => setEmail(e.target.value) }),
      React.createElement("input", { className: "border p-2 w-full", placeholder: "Password", type: "password", value: password, onChange: e => setPassword(e.target.value) }),
      React.createElement("button", { className: "bg-blue-600 text-white px-4 py-2 w-full" }, "Login")
    )
  )
}


