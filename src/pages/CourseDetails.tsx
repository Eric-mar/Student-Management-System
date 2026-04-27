import { useParams, Link } from "react-router-dom";

type Student = {
  fullname: string;
  email: string;
  phone: string;
  course: string;
};

const courseDescriptions: Record<string, string> = {
  Math: "Algebra, Geometry, Calculus",
  Science: "Physics, Chemistry, Biology",
  English: "Literature, Writing, Grammar",
  History: "World History, Civilizations, Events",
};

export default function CourseDetails() {
  const { courseName } = useParams();

  const students: Student[] = JSON.parse(
    localStorage.getItem("students") || "[]"
  );

  const filteredStudents = students.filter(
    (s) => s.course.toLowerCase() === courseName?.toLowerCase()
  );

  return (
    <div className="p-6 min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">

      {/* COURSE TITLE */}
      <h1 className="text-3xl font-bold mb-2">{courseName}</h1>

      {/* DESCRIPTION */}
      <p className="mb-6 text-gray-600 dark:text-gray-300">
        {courseDescriptions[courseName || ""] || "No description available"}
      </p>

      {/* STUDENTS */}
      <h2 className="text-xl font-semibold mb-3">
        Enrolled Students ({filteredStudents.length})
      </h2>

      {filteredStudents.length === 0 ? (
        <p className="text-gray-500">No students enrolled yet.</p>
      ) : (
        <div className="space-y-3">
          {filteredStudents.map((s, i) => (
            <div
              key={i}
              className="p-3 border rounded dark:border-gray-700"
            >
              <p><b>Name:</b> {s.fullname}</p>
              <p><b>Email:</b> {s.email}</p>
              <p><b>Phone:</b> {s.phone}</p>
            </div>
          ))}
        </div>
      )}

      {/* BACK BUTTON */}
      <Link
        to="/student"
        className="inline-block mt-6 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Back to Student List
      </Link>

    </div>
  );
}