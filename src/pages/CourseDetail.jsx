import { useParams, useNavigate } from "react-router-dom"
import coursesData from "../data/courses.json"   

export default function CourseDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  
  const course = coursesData.find(c => String(c.id) === id)

  if (!course) {
    return <p className="text-center text-red-500">Course not found</p>
  }

  const handleEnroll = () => {
    
    navigate(`/enroll/${course.id}`)
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="mb-2">{course.description}</p>
      <p className="font-semibold mb-4">Price: ${course.price}</p>

      <button
        onClick={handleEnroll}
        className="px-4 py-2 bg-pink-600 text-white rounded-lg"
      >
        Enroll Now
      </button>
    </div>
  )
}
