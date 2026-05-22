'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { baseURL } from "@/api/axios";

interface Deposit {
  _id: string
  amount: number
  status: string
  createdAt: string
  proof: string
}

export default function Deposits() {
  const router = useRouter()

  const [deposits, setDeposits] = useState<Deposit[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [status, setStatus] = useState('')
  const [totals, setTotals] = useState({
    approvedAmount: 0,
    notApprovedAmount: 0,
  })

  const [loading, setLoading] = useState(false)

  const fetchDeposits = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem('adminToken')

      let url = `${baseURL}/api/admin/deposits?page=${page}&limit=5`
      if (status) url += `&status=${status}`

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await res.json()

      setDeposits(data.deposits)
      setTotalPages(data.totalPages)
      setTotals(data.totals)

    } catch (err) {
      console.error(err)
      alert('Failed to fetch deposits')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeposits()
  }, [page])

  return (
    <div className="min-h-screen bg-[#001740] p-4 sm:p-6 text-white">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Deposits</h1>

        {/* Totals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-100 text-green-800 p-4 rounded-xl text-center">
            <p className="text-sm">Approved Amount</p>
            <p className="text-xl font-bold">₦{totals.approvedAmount}</p>
          </div>

          <div className="bg-red-100 text-red-800 p-4 rounded-xl text-center">
            <p className="text-sm">Not Approved Amount</p>
            <p className="text-xl font-bold">₦{totals.notApprovedAmount}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white text-[#001740] p-4 rounded-xl mb-6 flex flex-col sm:flex-row gap-4">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="p-3 border rounded w-full"
          >
            <option value="">All</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button
            onClick={() => {
              setPage(1)
              fetchDeposits()
            }}
            className="bg-[#fbc816] text-[#001740] px-4 py-3 rounded font-semibold w-full sm:w-auto"
          >
            Apply
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl overflow-x-auto">
          <table className="w-full text-[#001740]">
            <thead className="bg-[#fbc816]">
              <tr>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr><td colSpan={3} className="p-4">Loading...</td></tr>
              ) : deposits.map((d) => (
                <tr
                  key={d._id}
                  className="border-t cursor-pointer hover:bg-gray-100"
                  onClick={() => router.push(`deposits/${d._id}`)}
                >
                  <td className="p-3">₦{d.amount}</td>
                  <td className="p-3">{d.status}</td>
                  <td className="p-3">
                    {new Date(d.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {loading ? (
            <p>Loading...</p>
          ) : deposits.map((d) => (
            <div
              key={d._id}
              onClick={() => router.push(`/deposits/${d._id}`)}
              className="bg-white text-[#001740] p-4 rounded-xl cursor-pointer"
            >
              <div className="flex justify-between">
                <p className="font-bold">₦{d.amount}</p>
                <span>{d.status}</span>
              </div>

              <p className="text-sm text-gray-500 mt-2">
                {new Date(d.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between mt-6 gap-4">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="bg-[#fbc816] text-[#001740] px-4 py-2 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span>Page {page} of {totalPages}</span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="bg-[#fbc816] text-[#001740] px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>

      </div>
    </div>
  )
}