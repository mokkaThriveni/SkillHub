import { useParams, useNavigate } from "react-router-dom";
import coursesData from "../data/courses.json";

export default function EnrollmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = coursesData.find((c) => String(c.id) === id);

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-screen pt-20">
        <p className="text-center text-red-500 text-lg font-semibold">
          No course selected
        </p>
      </div>
    );
  }

  const handleConfirm = () => {
    
    const savedCourses = JSON.parse(localStorage.getItem("enrolledCourses") || "[]");

    
    const alreadyEnrolled = savedCourses.some((c) => String(c.id) === String(course.id));

    
    if (!alreadyEnrolled) {
      const updatedCourses = [...savedCourses, course];
      localStorage.setItem("enrolledCourses", JSON.stringify(updatedCourses));
    }

    
    navigate("/payment", { state: { course } });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md min-h-[500px] flex flex-col justify-center text-center">
       
        <h2 className="text-3xl font-bold text-pink-600 mb-4">
          {course.title}
        </h2>

        
        <p className="text-gray-600 mb-6">{course.description}</p>

        
        <p className="text-xl font-semibold text-gray-800 mb-8">
          Price: <span className="text-pink-600">${course.price}</span>
        </p>

        
        <button
          onClick={handleConfirm}
          className="w-full py-3 px-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-lg transition duration-300 shadow-md"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
