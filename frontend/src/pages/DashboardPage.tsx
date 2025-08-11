import React from "react"
import axios from "axios"
type Props = { token: string, onLogout: () => void }
export default function DashboardPage(props: Props) {
  const [people, setPeople] = React.useState<{ id: string, name: string }[]>([])
  const [name, setName] = React.useState("")
  const [file, setFile] = React.useState<File | null>(null)
  const [personId, setPersonId] = React.useState<string | null>(null)
  const headers = React.useMemo(() => ({ Authorization: `Bearer ${props.token}` }), [props.token])
  React.useEffect(() => { axios.get("/api/people", { headers }).then(r => setPeople(r.data.items)) }, [props.token])
  async function addPerson() {
    const res = await axios.post("/api/people", { name }, { headers })
    setPeople([{ id: res.data.id, name }, ...people])
    setName("")
  }
  async function upload() {
    if (!file || !personId) return
    const form = new FormData()
    form.append("file", file)
    form.append("personId", personId)
    await axios.post("/api/uploads", form, { headers })
    setFile(null)
  }
  return React.createElement("div", { className: "p-6 space-y-6" },
    React.createElement("div", { className: "flex justify-between" },
      React.createElement("h1", { className: "text-xl" }, "Dashboard"),
      React.createElement("button", { className: "text-sm underline", onClick: props.onLogout }, "Logout")
    ),
    React.createElement("div", { className: "space-y-2" },
      React.createElement("div", { className: "flex gap-2" },
        React.createElement("input", { className: "border p-2", placeholder: "New person name", value: name, onChange: e => setName(e.target.value) }),
        React.createElement("button", { className: "bg-green-600 text-white px-3", onClick: addPerson }, "Add")
      ),
      React.createElement("div", { className: "text-sm" }, `${people.length} people`)
    ),
    React.createElement("div", { className: "space-y-2" },
      React.createElement("select", { className: "border p-2", value: personId || "", onChange: e => setPersonId(e.target.value) },
        React.createElement("option", { value: "" }, "Choose person"),
        people.map(p => React.createElement("option", { key: p.id, value: p.id }, p.name))
      ),
      React.createElement("input", { type: "file", onChange: e => setFile(e.target.files ? e.target.files[0] : null) }),
      React.createElement("button", { className: "bg-blue-600 text-white px-3", onClick: upload }, "Upload credential")
    )
  )
}


