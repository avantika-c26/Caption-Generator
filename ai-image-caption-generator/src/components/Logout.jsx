import { useNavigate } from "react-router-dom"

function Logout() {

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    navigate("/login")
  }

  return (
    <button
      onClick={handleLogout}
      className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-600"
    >
      Logout
    </button>
  )
}

export default Logout
