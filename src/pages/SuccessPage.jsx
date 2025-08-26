import { useLocation, Link } from "react-router-dom"

export default function SuccessPage() {
  const location = useLocation()
  const course = location.state?.course

  return (
    <div className="max-w-2xl mx-auto p-6 text-center">
      {course ? (
        <>
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            🎉 You are enrolled successfully in {course.title}!
          </h2>
          <p className="mb-6">We’re excited to have you in the course. Good luck! 🚀</p>
        </>
      ) : (
        <p className="text-red-500">No course data found</p>
      )}

      <Link
        to="/dashboard"
        className="px-4 py-2 bg-pink-600 text-white rounded-lg"
      >
        Go to Dashboard
      </Link>
    </div>
  )
}
