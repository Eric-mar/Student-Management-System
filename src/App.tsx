import { useEffect } from "react"
import { useTheme } from "./contexts/themeContext"
import { Routes, Route } from "react-router-dom"

import Nav from "./pages/Nav"
import Regester from "./Regester"
import Confirmation from "./pages/Confirmation"
import StudentList from "./pages/studentList"
import Course from "./pages/Course"
import NotFoundPage from "./404"
import CourseDetails from "./pages/CourseDetails"

function App() {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Regester />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/student" element={<StudentList />} />
        <Route path="/course" element={<Course />} />
        <Route path="/course/:courseName" element={<CourseDetails />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App