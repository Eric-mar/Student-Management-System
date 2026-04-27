import { useState } from "react";
import { useTheme } from "./contexts/themeContext";
import { useNavigate } from "react-router-dom";

type FormType = {
  fullname: string;
  email: string;
  phone: string;
  course: string;
};

type ErrorType = {
  fullname?: string;
  email?: string;
  phone?: string;
  course?: string;
};

const RegisterForm = () => {
  const { theme } = useTheme();
  const navigate = useNavigate()

  const [formData, setFormData] = useState<FormType>({
    fullname: "",
    email: "",
    phone: "",
    course: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = (): ErrorType => {
    let newErrors: ErrorType = {};

    if (!formData.fullname.trim()) {
      newErrors.fullname = "Full name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Valid email required";
    }

    if (formData.phone.length < 10) {
      newErrors.phone = "Phone must be at least 10 digits";
    }

    if (!formData.course) {
      newErrors.course = "Select a course";
    }

    return newErrors;
  };
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
  } else {
    const existing = JSON.parse(localStorage.getItem("students") || "[]");

    const updated = [...existing, formData];

    localStorage.setItem("students", JSON.stringify(updated));

    alert("Student Registered Successfully!");

    setFormData({
      fullname: "",
      email: "",
      phone: "",
      course: "",
    });

    navigate("/student");
  }
};

  return (
    <div
      className={
        theme === "dark"
          ? "min-h-screen flex items-center justify-center bg-gray-900 text-white"
          : "min-h-screen flex items-center justify-center bg-gray-100 text-black"
      }
    >
      <form
        onSubmit={handleSubmit}
        className={
          theme === "dark"
            ? "bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md"
            : "bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        }
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Register Student
        </h2>

        {/* Fullname */}
        <div className="mb-4">
          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={formData.fullname}
            onChange={handleChange}
            className={
              theme === "dark"
                ? "w-full border p-3 rounded-lg bg-gray-700 text-white"
                : "w-full border p-3 rounded-lg bg-white text-black"
            }
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm">{errors.fullname}</p>
          )}
        </div>

      
        <div className="mb-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className={
              theme === "dark"
                ? "w-full border p-3 rounded-lg bg-gray-700 text-white"
                : "w-full border p-3 rounded-lg bg-white text-black"
            }
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div className="mb-4">
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className={
              theme === "dark"
                ? "w-full border p-3 rounded-lg bg-gray-700 text-white"
                : "w-full border p-3 rounded-lg bg-white text-black"
            }
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone}</p>
          )}
        </div>

       
        <div className="mb-4">
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className={
              theme === "dark"
                ? "w-full border p-3 rounded-lg bg-gray-700 text-white"
                : "w-full border p-3 rounded-lg bg-white text-black"
            }
          >
            <option value="">Select Course</option>
            <option value="Math">Math</option>
            <option value="Science">Science</option>
            <option value="English">English</option>
            <option value="History">History</option>
          </select>
          {errors.course && (
            <p className="text-red-500 text-sm">{errors.course}</p>
          )}
        </div>

        {/* Submit */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;