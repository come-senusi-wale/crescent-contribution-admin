'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HiMenu, HiX } from 'react-icons/hi'
import Image from "next/image"
import { useRouter } from 'next/navigation'



export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    router.push('/') // or '/login'
  }

  return (
    <nav className="bg-[#001740] px-4 sm:px-6 md:px-8 py-4 md:py-6 border-b border-[#002766]">
      <div className="flex items-center justify-between">

        {/* Logo */}
        <Link href="/depositHistory" className="flex items-center">
          {/* <Image
            src="/logo.svg"
            alt="Knowledge Chain Logo"
            width={160}
            height={40}
            className="object-contain"
            priority
          /> */}
          Crescent Capital
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-300">

          <Link 
            href="/deposits" 
            className="hover:text-[#fbc816] transition"
          >
            Deposit
          </Link>

          <button
            onClick={handleLogout}
            className="bg-[#fbc816] text-[#001740] px-5 py-2 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
          >
            Logout
          </button>

        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden text-white">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen 
              ? <HiX className="w-7 h-7" /> 
              : <HiMenu className="w-7 h-7" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="flex flex-col mt-6 md:hidden gap-6 text-gray-300">

          <Link 
            href="/deposits" 
            className="hover:text-[#fbc816] transition"
          >
            Deposit
          </Link>

          {/* <Link
            href="/mint"
            className="bg-[#fbc816] text-[#001740] px-5 py-2 rounded-xl font-semibold text-center shadow-lg hover:scale-105 transition"
          >
            Logout
          </Link> */}

          <button
            onClick={() => {
              handleLogout()
              setIsOpen(false)
            }}
            className="bg-[#fbc816] text-[#001740] px-5 py-2 rounded-xl font-semibold text-center shadow-lg hover:scale-105 transition"
          >
            Logout
          </button>

        </div>
      )}
    </nav>
  )
}
