import { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom"
import { ImagePlus } from "lucide-react"
import Login from "./components/Login"


function Home() {
  const [image, setImage] = useState(null)
  const [caption, setCaption] = useState("")
  const [showAbout, setShowAbout] = useState(false)
  const navigate = useNavigate()
    
  
  const captions = [
  "A beautiful image captured with creativity and imagination.",
  "Every picture tells a wonderful story.",
  "Capturing special moments through the lens.",
  "Beauty lies in the little details.",
  "A perfect moment frozen in time.",
  "Nature always creates the best artwork.",
  "A picture filled with colors and emotions.",
  "Making memories one picture at a time.",
  "Every moment is worth capturing.",
  "A beautiful view that inspires everyone."
]
  

  const generateCaption = () => {
    const randomIndex = Math.floor(Math.random() * captions.length)
    setCaption(captions[randomIndex])
  }

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-gray-200 text-white">

      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5">
        <h1 className="text-4xl font-bold text text-black">
          Caption<span className="text-emerald-600">AI</span>
        </h1>

        <div className="flex items-center gap-4">
          <button 
          onClick={()=> setShowAbout(true)}
          className="rounded-full border border-slate-700 px-5 py-2 text-sm font-semibold hover:bg-red-600 text-black bg-red-500">
            About
          </button>

          <button
            onClick={handleLogout}
            className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-black hover:bg-red-600 "
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Section */}
      <main className="mx-auto max-w-5xl px-6 py-16 text-center">

      {showAbout && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70">

          <div className="w-full max-lg rounded-2xl bg-gray-300 p-8 text-left">

            <h2 className="mb-4 text-2xl font-bold text-emerald-900">
              About CaptionAI
            </h2>

            <p className="mb-5 text-black font-semibold">
              CaptionAI is an AI-powerd Image Caption Generator 
              that helps users create creative caption for their images.
              Simply upload an image and generate a caption with one click.
            </p>

            <h3 className="mb-2 font-semibold text-black text-2xl">
              Features
            </h3>

            <ul className="mb-6 list-disc pl-5 text-black">
              <li>Easy image upload</li>
              <li>Image preview</li>
              <li>Random caption generation</li>
              <li>Simple user interface</li>
              <li>Login and Logout functionality</li>
            </ul>

            <button 
            onClick={()=> setShowAbout(false)}
            className="rounded-lg bg-emerald-500 px-6 py-2 font-semibold text-white hover:bg-emerald-400">
             Close
            </button>
          </div>
        </div>
      )}

        <p className="mb-4 text-2xl font-semibold text-emerald-600">
          AI POWERED IMAGE CAPTION GENERATOR
        </p>

        <h2 className="text-5xl font-bold leading-tight text-black">
          Turn your images into
          <span className="text-emerald-500"> amazing captions.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-black">
          Upload an image and let AI understand it and generate
          a creative caption for you.
        </p>

        {/* Upload Card */}
        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-slate-700 bg-gray-400 p-10 shadow-2xl">

          <input
            type="file"
            accept="image/*"
            id="imageUpload"
            hidden
            onChange={(e) => {
              setImage(e.target.files[0])
              setCaption("")
            }}
          />

          <div className="rounded-2xl border-2 border-dashed border-slate-700 p-12">

            {image ? (
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="mx-auto h-48 w-auto rounded-xl object-contain"
              />
            ) : (
              <div className="flex justify-center items-center w-full text-white mb-4">
                <ImagePlus size={50} strokeWidth={1.5} />
             </div>
            )}

            <h3 className="mt-5 text-xl font-semibold">
              Upload your image
            </h3>

            <p className="mt-2 text-sm text-slate-100">
              PNG, JPG or JPEG
            </p>

            <button
              onClick={() => document.getElementById("imageUpload").click()}
              className="mt-6 rounded-xl bg-emerald-500 px-7 py-3 font-semibold text-black hover:bg-emerald-400 border-2"
            >
              Choose Image
            </button>

            {image && (
              <button
                onClick={generateCaption}
                className="mt-4 ml-3 rounded-xl bg-white px-7 py-3 font-semibold text-slate-950 hover:bg-slate-200"
              >
                Generate Caption
              </button>
            )}

            {caption && (
              <div className="mt-6 rounded-xl bg-slate-800 p-5">
                <h3 className="mb-2 font-semibold text-emerald-400">
                  Generated Caption
                </h3>
                <p className="text-slate-300">{caption}</p>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
    
  )}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/home"
          element={
            localStorage.getItem("isLoggedIn") === "true"
              ? <Home />
              : <Navigate to="/login" />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}


export default App
