import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import axios from "axios";

const Register = () => {
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "User",
    adminKey: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        formData,
        { withCredentials: true }
      );
      setUser(res.data.user);
      navigate("/"); 
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-2xl font-bold text-slate-900 text-center">Register</h2>
        {error && <p className="mb-4 text-center text-red-600">{error}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="rounded-md border border-slate-300 p-3" required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="rounded-md border border-slate-300 p-3" required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="rounded-md border border-slate-300 p-3" required />
          <select name="role" value={formData.role} onChange={handleChange} className="rounded-md border border-slate-300 p-3">
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
          {formData.role === "Admin" && (
            <input type="text" name="adminKey" placeholder="Admin Key" value={formData.adminKey} onChange={handleChange} className="rounded-md border border-slate-300 p-3" required />
          )}
          <button type="submit" className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">Register</button>
        </form>
        <p className="mt-4 text-center text-slate-700">
          Already have an account? <Link to="/login" className="font-medium text-indigo-700 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
