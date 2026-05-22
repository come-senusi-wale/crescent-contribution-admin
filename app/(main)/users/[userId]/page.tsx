'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { baseURL } from "@/api/axios";

export default function UserDetail() {
  const { userId } = useParams()
  const router = useRouter()

  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('adminToken')
      : null

  // ✅ Fetch user
  const fetchUser = async () => {
    try {
      setLoading(true)

      const res = await fetch(
        `${baseURL}/api/admin/user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()

      setUser(data.user)
      setStats(data.stats)

    } catch (err) {
      console.error(err)
      alert('Failed to fetch user')
    } finally {
      setLoading(false)
    }
  }

  // ✅ Approve user
  const handleApprove = async () => {
    try {
      setActionLoading(true)

      const res = await fetch(
        `${baseURL}/api/admin/approve-user/${userId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()

      setUser(data.user)

    } catch (err) {
      console.error(err)
      alert('Failed to approve user')
    } finally {
      setActionLoading(false)
    }
  }

  // ✅ Disapprove (manual toggle)
  const handleDisapprove = async () => {
    try {
      setActionLoading(true)

      const res = await fetch(
        `${baseURL}/api/admin/disapprove-user/${userId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()

      setUser(data.user)

    } catch (err) {
      console.error(err)
      alert('Failed to disapprove user')
    } finally {
      setActionLoading(false)
    }
  }

  useEffect(() => {
    if (userId) fetchUser()
  }, [userId])

  return (
    <div className="min-h-screen bg-[#001740] p-4 sm:p-6 text-white">
      <div className="max-w-4xl mx-auto">

        {/* Back */}
        <button
          onClick={() => router.back()}
          className="mb-6 bg-[#fbc816] text-[#001740] px-4 py-2 rounded"
        >
          ← Back
        </button>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="bg-white text-[#001740] rounded-2xl p-6 shadow-xl space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">

              <div>
                <h1 className="text-xl sm:text-2xl font-bold">
                  {user.name}
                </h1>
                <p className="text-sm text-gray-500">
                  {user.phoneNumber}
                </p>
              </div>

              {/* Status Badge */}
              <span
                className={`px-3 py-1 rounded text-sm font-semibold
                ${
                  user.approved
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {user.approved ? 'Approved' : 'Not Approved'}
              </span>
            </div>

            {/* User Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <p className="text-gray-500 text-sm">Address</p>
                <p>{user.address || 'N/A'}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Created</p>
                <p>{new Date(user.createdAt).toLocaleString()}</p>
              </div>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div className="bg-gray-100 p-4 rounded-xl text-center">
                <p className="text-gray-500 text-sm">Total Deposit</p>
                <p className="text-xl font-bold">
                  ₦{stats?.totalDeposit}
                </p>
              </div>

              <div className="bg-gray-100 p-4 rounded-xl text-center">
                <p className="text-gray-500 text-sm">Transactions</p>
                <p className="text-xl font-bold">
                  {stats?.totalTransactions}
                </p>
              </div>

            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">

              {!user.approved ? (
                <button
                  onClick={handleApprove}
                  disabled={actionLoading}
                  className="bg-green-600 text-white px-4 py-3 rounded-xl font-semibold w-full sm:w-auto"
                >
                  {actionLoading ? 'Processing...' : 'Approve User'}
                </button>
              ) : (
                <button
                  onClick={handleDisapprove}
                  disabled={actionLoading}
                  className="bg-red-600 text-white px-4 py-3 rounded-xl font-semibold w-full sm:w-auto"
                >
                  {actionLoading ? 'Processing...' : 'Disapprove User'}
                </button>
              )}

            </div>

          </div>
        )}
      </div>
    </div>
  )
}