import { useLocation, useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function PaymentPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const course = location.state?.course

  useEffect(() => {
    if (course) {
      setTimeout(() => {
        alert(`🎉 You are enrolled successfully in ${course.title}`)
        navigate("/dashboard")
      }, 1500) 
    }
  }, [course, navigate])

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold">Processing Payment...</h2>
      <p>Please wait while we confirm your enrollment.</p>
    </div>
  )
}
