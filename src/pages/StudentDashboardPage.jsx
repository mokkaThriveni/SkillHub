import ProgressBar from '../components/LearningProgressBar'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [progress, setProgress] = useState({})
  const [enrolledCourses, setEnrolledCourses] = useState([])

  
  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]')
    const savedProgress = JSON.parse(localStorage.getItem('progress') || '{}')

    setEnrolledCourses(savedCourses)
    setProgress(savedProgress)
  }, [])

  const update = (id, val) => {
    const next = { ...progress, [id]: val }
    setProgress(next)
    localStorage.setItem('progress', JSON.stringify(next))
  }

 
  const total = enrolledCourses.length
  const completed = enrolledCourses.filter(c => (progress[c.id] || 0) === 100).length
  const inProgress = enrolledCourses.filter(
    c => (progress[c.id] || 0) > 0 && (progress[c.id] || 0) < 100
  ).length

  return (
    <div className="container py-8 space-y-8">
      <h1 className="text-3xl font-bold">
        Welcome back, {user?.name || 'Student'} 👋
      </h1>

      {user?.email && (
        <p className="text-slate-600 dark:text-slate-300">
          Logged in as <span className="font-medium">{user.email}</span>
        </p>
      )}

      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow text-center">
          <h2 className="text-xl font-semibold">Enrolled Courses</h2>
          <p className="text-2xl font-bold text-blue-600">{total}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow text-center">
          <h2 className="text-xl font-semibold">Completed</h2>
          <p className="text-2xl font-bold text-green-600">{completed}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow text-center">
          <h2 className="text-xl font-semibold">In Progress</h2>
          <p className="text-2xl font-bold text-yellow-600">{inProgress}</p>
        </div>
      </div>

      
      {enrolledCourses.length === 0 ? (
        <p className="text-lg text-slate-600 dark:text-slate-300">
          You have not enrolled in any courses yet. Go to Courses and enroll!
        </p>
      ) : (
        <div className="space-y-6">
          {enrolledCourses.map(c => (
            <div
              key={c.id}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow"
            >
              <h3 className="font-semibold text-lg mb-3">{c.title}</h3>
              <ProgressBar value={progress[c.id] || 0} />

              <div className="flex flex-wrap gap-2 mt-4">
                {[0, 25, 50, 75, 100].map(v => (
                  <button
                    key={v}
                    onClick={() => update(c.id, v)}
                    className="px-3 py-1 rounded-xl border border-slate-300 dark:border-slate-600 
                               hover:bg-slate-100 dark:hover:bg-slate-700 text-sm"
                  >
                    {v}%
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
