import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Student = {
  fullname: string;
  email: string;
  phone: string;
  course: string;
};

export default function ConfirmPage() {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);

  // Load draft data
  useEffect(() => {
    const draft = localStorage.getItem("draftStudent");

    if (!draft) {
      navigate("/register");
      return;
    }

    setStudent(JSON.parse(draft));
  }, [navigate]);

  // ✅ Confirm registration
  const handleConfirm = () => {
    if (!student) return;

    const existing = JSON.parse(localStorage.getItem("students") || "[]");

    const updatedStudents = [...existing, student];

    localStorage.setItem("students", JSON.stringify(updatedStudents));

    // clear draft
    localStorage.removeItem("draftStudent");

    alert(`Student ${student.fullname} registered successfully!`);

    navigate("/student");
  };

  // ✏️ Edit information
  const handleEdit = () => {
    navigate("/");
  };

  if (!student) {
    return (
      <div className="p-6 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded p-6 space-y-4">

      <h2 className="text-2xl font-bold text-center">
        Confirm Student Information
      </h2>

      {/* 📋 DISPLAY DATA */}
      <div className="space-y-2">
        <p><span className="font-semibold">Full Name:</span> {student.fullname}</p>
        <p><span className="font-semibold">Email:</span> {student.email}</p>
        <p><span className="font-semibold">Phone:</span> {student.phone}</p>
        <p><span className="font-semibold">Course:</span> {student.course}</p>
      </div>

      {/* 🎯 ACTION BUTTONS */}
      <div className="flex justify-between pt-4">

        <button
          onClick={handleEdit}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Edit Information
        </button>

        <button
          onClick={handleConfirm}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Confirm Registration
        </button>

      </div>

    </div>
  );
}