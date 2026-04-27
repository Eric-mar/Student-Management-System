import { Link } from "react-router-dom";
import { courses } from "./courseses";

export default function Course() {
  return (
    <div className="p-6 min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">

      <h1 className="text-2xl font-bold mb-6">Available Courses</h1>

      <div className="grid md:grid-cols-2 gap-4">

        {courses.map((course) => (
          <Link
            key={course.name}
            to={`/course/${course.name}`}
            className="p-4 border rounded shadow hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <h2 className="text-xl font-semibold">{course.name}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {course.description}
            </p>
          </Link>
        ))}

      </div>
    </div>
  );
}