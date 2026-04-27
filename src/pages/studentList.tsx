import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"

type Student = {
  fullname: string
  email: string
  phone: string
  course: string
}

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([])
  const [search, setSearch] = useState("")

  // 🔹 Load students
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]")
    setStudents(data)
  }, [])

  // 🔹 Delete student
  const handleDelete = (index: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?")
    if (!confirmDelete) return

    const updated = students.filter((_, i) => i !== index)
    setStudents(updated)
    localStorage.setItem("students", JSON.stringify(updated))
  }

  // 🔹 Filter students
  const filteredStudents = students.filter((s) =>
    s.fullname.toLowerCase().includes(search.toLowerCase())
  )

  // 🔹 Stats per course
  const courseStats = useMemo(() => {
    const stats: Record<string, number> = {}

    students.forEach((s) => {
      stats[s.course] = (stats[s.course] || 0) + 1
    })

    return stats
  }, [students])

  return (
    <div className="p-6 space-y-6 min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">
      <Link  to='/course'className="bg-blue-500 m-4 hover:bg-blue-600 text-white px-2 py-1 rounded">COURSES</Link>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search student by name..."
        className="border p-2 w-full rounded 
        bg-white text-black 
        dark:bg-gray-800 dark:text-white dark:border-gray-600"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📊 SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="p-4 bg-blue-100 dark:bg-blue-900 text-black dark:text-white rounded shadow">
          <h3 className="text-lg font-bold">Total Students</h3>
          <p className="text-2xl">{students.length}</p>
        </div>

        <div className="md:col-span-2 p-4 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded shadow">
          <h3 className="font-bold mb-2">Students per Course</h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(courseStats).map(([course, count]) => (
              <span
                key={course}
                className="bg-white dark:bg-gray-700 text-black dark:text-white px-3 py-1 rounded shadow text-sm"
              >
                {course}: {count}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 📋 TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white">

          {/* HEADER */}
          <thead className="bg-gray-200 dark:bg-gray-800">
            <tr className="text-center">
              <th className="p-2">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No students found.
                </td>
              </tr>
            ) : (
              filteredStudents.map((s, index) => (
                <tr
                  key={index}
                  className="border-t text-center dark:border-gray-700"
                >
                  <td className="p-2">{s.fullname}</td>
                  <td>{s.email}</td>
                  <td>{s.phone}</td>
                  <td>{s.course}</td>

                  <td className="space-x-2">

                    <Link
                      to={`/course/${s.course}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}