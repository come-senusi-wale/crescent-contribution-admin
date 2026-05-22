'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { baseURL } from "@/api/axios";

export default function DepositDetail() {
  const { depositId } = useParams()
  const router = useRouter()

  const [deposit, setDeposit] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('adminToken')
      : null

  // ✅ Fetch deposit
  const fetchDeposit = async () => {
    try {
      setLoading(true)

      const res = await fetch(
        `${baseURL}/api/admin/deposit/${depositId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await res.json()
      setDeposit(data.deposit)

    } catch (err) {
      console.error(err)
      alert('Failed to fetch deposit')
    } finally {
      setLoading(false)
    }
  }

  // ✅ Change status
  const updateStatus = async (status: string) => {
    try {
      setActionLoading(true)

      const res = await fetch(
        `${baseURL}/api/admin/change-payment-status`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            depositId,
            status,
          }),
        }
      )

      const data = await res.json()

      if (!res.ok) throw new Error(data.message)

      // 🔥 update UI instantly
      setDeposit(data.deposit)

    } catch (err: any) {
      console.error(err)
      alert(err.message || 'Failed to update status')
    } finally {
      setActionLoading(false)
    }
  }

  useEffect(() => {
    if (depositId) fetchDeposit()
  }, [depositId])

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

              <h1 className="text-xl sm:text-2xl font-bold">
                Deposit Detail
              </h1>

              <span
                className={`px-3 py-1 rounded text-sm font-semibold
                ${
                  deposit.status === 'Approved'
                    ? 'bg-green-100 text-green-700'
                    : deposit.status === 'Pending'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {deposit.status}
              </span>
            </div>

            {/* Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <div>
                <p className="text-gray-500 text-sm">Amount</p>
                <p className="text-lg font-semibold">
                  ₦{deposit.amount}
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">User ID</p>
                <p className="break-all">{deposit.user}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Created</p>
                <p>{new Date(deposit.createdAt).toLocaleString()}</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Updated</p>
                <p>{new Date(deposit.updatedAt).toLocaleString()}</p>
              </div>

            </div>

            {/* Proof */}
            <div>
              <p className="text-gray-500 text-sm mb-2">Proof</p>

              <img
                src={deposit.proof}
                alt="proof"
                className="w-full h-64 sm:h-80 object-cover rounded-xl border"
              />

              <a
                href={deposit.proof}
                target="_blank"
                className="text-blue-600 underline text-sm block mt-2"
              >
                View Full Image
              </a>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              <button
                onClick={() => updateStatus('Approved')}
                disabled={actionLoading}
                className="bg-green-600 text-white py-3 rounded-xl font-semibold"
              >
                {actionLoading ? 'Processing...' : 'Approve'}
              </button>

              <button
                onClick={() => updateStatus('Pending')}
                disabled={actionLoading}
                className="bg-yellow-500 text-white py-3 rounded-xl font-semibold"
              >
                {actionLoading ? 'Processing...' : 'Mark Pending'}
              </button>

              <button
                onClick={() => updateStatus('Rejected')}
                disabled={actionLoading}
                className="bg-red-600 text-white py-3 rounded-xl font-semibold"
              >
                {actionLoading ? 'Processing...' : 'Reject'}
              </button>

            </div>

          </div>
        )}
      </div>
    </div>
  )
}