'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { baseURL } from "@/api/axios";

interface User {
  _id: string
  name: string
  phoneNumber: string
  approved: boolean
  createdAt: string
}

export default function Users() {
  const router = useRouter()

  const [users, setUsers] = useState<User[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [search, setSearch] = useState('')
  const [approved, setApproved] = useState('')

  const [loading, setLoading] = useState(false)

  const fetchUsers = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem('adminToken')

      let url = `${baseURL}/api/admin/users?page=${page}&limit=5`

      if (search) url += `&search=${search}`
      if (approved !== '') url += `&approved=${approved}`

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      setUsers(data.users)
      setTotalPages(data.totalPages)

    } catch (err) {
      console.error(err)
      alert('Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page])

  const handleFilter = () => {
    setPage(1)
    fetchUsers()
  }
  return (
        <div className="min-h-screen bg-[#001740] p-4 sm:p-6 text-white">
            <div className="max-w-6xl mx-auto">

            <h1 className="text-2xl sm:text-3xl font-bold mb-6">Users</h1>

            {/* Filters */}
            <div className="bg-white text-[#001740] p-4 rounded-xl mb-6 flex flex-col sm:grid sm:grid-cols-3 gap-4">

                <input
                type="text"
                placeholder="Search name or phone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="p-3 border rounded w-full"
                />

                <select
                value={approved}
                onChange={(e) => setApproved(e.target.value)}
                className="p-3 border rounded w-full"
                >
                <option value="">All</option>
                <option value="true">Approved</option>
                <option value="false">Not Approved</option>
                </select>

                <button
                onClick={handleFilter}
                className="bg-[#fbc816] text-[#001740] rounded px-4 py-3 font-semibold w-full"
                >
                Apply
                </button>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-xl overflow-x-auto">
                <table className="w-full text-left text-[#001740]">
                <thead className="bg-[#fbc816]">
                    <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Approved</th>
                    <th className="p-3">Created</th>
                    </tr>
                </thead>

                <tbody>
                    {loading ? (
                    <tr>
                        <td colSpan={4} className="p-4">Loading...</td>
                    </tr>
                    ) : users.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="p-4">No users found</td>
                    </tr>
                    ) : (
                    users.map((u) => (
                        <tr
                        key={u._id}
                        className="border-t cursor-pointer hover:bg-gray-100"
                        onClick={() => router.push(`/users/${u._id}`)}
                        >
                        <td className="p-3">{u.name}</td>
                        <td className="p-3">{u.phoneNumber}</td>

                        <td className="p-3">
                            <span
                            className={`px-2 py-1 rounded text-sm font-semibold
                            ${
                                u.approved
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                            >
                            {u.approved ? 'Approved' : 'Pending'}
                            </span>
                        </td>

                        <td className="p-3">
                            {new Date(u.createdAt).toLocaleString()}
                        </td>
                        </tr>
                    ))
                    )}
                </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
                {loading ? (
                <p>Loading...</p>
                ) : users.length === 0 ? (
                <p>No users found</p>
                ) : (
                users.map((u) => (
                    <div
                    key={u._id}
                    onClick={() => router.push(`/users/${u._id}`)}
                    className="bg-white text-[#001740] p-4 rounded-xl shadow cursor-pointer"
                    >
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="font-bold">{u.name}</h2>

                        <span
                        className={`px-2 py-1 rounded text-xs font-semibold
                        ${
                            u.approved
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                        >
                        {u.approved ? 'Approved' : 'Pending'}
                        </span>
                    </div>

                    <p className="text-sm text-gray-600">{u.phoneNumber}</p>

                    <p className="text-xs text-gray-400 mt-2">
                        {new Date(u.createdAt).toLocaleString()}
                    </p>
                    </div>
                ))
                )}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
                <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="bg-[#fbc816] text-[#001740] px-4 py-2 rounded w-full sm:w-auto disabled:opacity-50"
                >
                Prev
                </button>

                <span className="text-sm sm:text-base">
                Page {page} of {totalPages}
                </span>

                <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="bg-[#fbc816] text-[#001740] px-4 py-2 rounded w-full sm:w-auto disabled:opacity-50"
                >
                Next
                </button>
            </div>

            </div>
        </div>
    )
}