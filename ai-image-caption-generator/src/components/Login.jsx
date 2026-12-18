import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    if (email && password) {
      localStorage.setItem("isLoggedIn", "true")
      navigate("/home")
    } else {
      alert("Please enter email and password")
    }
  }

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center px-4">

      <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-md border border-slate-800">

        <h1 className="text-3xl font-bold text-emerald-400 text-center mb-2">
          CaptionAI
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Login to your account
        </p>

        <form onSubmit={handleLogin}>

          <label className="text-white block mb-2">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg bg-slate-200 text-white border border-slate-700 outline-none mb-5"
            required
          />

          <label className="text-white block mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full p-3 rounded-lg bg-slate-200 text-white border border-slate-700 outline-none mb-6"
            required
          />

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold p-3 rounded-lg"
          >
            Login
          </button>

        </form>

        <p className="text-gray-400 text-center mt-6 text-sm">
          Welcome back to CaptionAI!
        </p>

      </div>
    </div>
  )
}

export default Login
