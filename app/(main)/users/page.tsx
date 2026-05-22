'use client'


import Navbar from '@/components/navber'
import Users from "./users";


export default function UserPage() {
  return (<>
    <main className="min-h-screen bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-700 text-white">
      <Navbar />

      <Users />
    </main>
  </>)
}
