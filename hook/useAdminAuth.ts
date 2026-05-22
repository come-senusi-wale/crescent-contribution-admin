'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export function useAdminAuth() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const isAdmin = localStorage.getItem('adminToken')

    if (!isAdmin) {
      router.replace('/login')
    } else {
      setLoading(false)
    }
  }, [router])

  return { loading }
}
