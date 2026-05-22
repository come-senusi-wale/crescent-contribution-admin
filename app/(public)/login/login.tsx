'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Login } from '@/api/api'

export default function AdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (password == '' || email == "") {
        alert("Fill all the field")
        return
      }

      Login({ email: email, password: password}).then((res) => {
        localStorage.setItem('adminToken', res.data.Token)
        alert(res.data.message)
        router.push('/users')

      }).catch((e) => {
        alert("unable to Login")
        console.log("error", e)
        return
      })
    } catch (err) {
      console.error(err)
      alert('Failed to send OTP')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#001740] p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-center text-[#001740]">
          Admin Login
        </h1>

        <div className="w-16 h-1 bg-[#fbc816] mx-auto rounded-full"></div>

        {error && (
          <p className="bg-red-100 text-red-600 p-2 rounded text-sm">
            {error}
          </p>
        )}

        <div>
          <label className="text-sm font-semibold text-[#001740]">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-[#2417d3] 
            focus:border-[#2417d3] transition"
            placeholder="admin@example.com"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-[#001740]">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl 
            focus:outline-none focus:ring-2 focus:ring-[#2417d3] 
            focus:border-[#2417d3] transition"
            placeholder="********"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-[#2417d3] text-white py-3 rounded-xl font-semibold 
          hover:bg-[#1d13b8] transition-all duration-300 
          disabled:opacity-50 
          hover:shadow-lg hover:shadow-[#2417d3]/30"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <div className="text-center text-sm text-gray-400 pt-2">
          <span className="text-[#ffdb60] font-medium">
            Secure Admin Access
          </span>
        </div>
      </form>
    </div>
  )
}
