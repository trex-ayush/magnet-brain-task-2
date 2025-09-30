import { Link, NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import axios from "axios";

const Navbar = () => {
  const { user, cart, setUser } = useAppContext();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/user/logout", {}, { withCredentials: true });
    } catch {}
    setUser(null);
  };

  return (
    <nav className="sticky top-0 z-30 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-slate-800 text-xl">E‑Shop</Link>
        <div className="flex items-center gap-6 text-sm">
          <NavLink to="/" className={({isActive})=>`text-slate-600 hover:text-slate-900 ${isActive? 'font-semibold text-slate-900':''}`}>Home</NavLink>
          <NavLink to="/cart" className={({isActive})=>`text-slate-600 hover:text-slate-900 ${isActive? 'font-semibold text-slate-900':''}`}>Cart ({cart.length})</NavLink>
          <NavLink to="/orders" className={({isActive})=>`text-slate-600 hover:text-slate-900 ${isActive? 'font-semibold text-slate-900':''}`}>Orders</NavLink>
          {user ? (
            <button onClick={handleLogout} className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700">Logout</button>
          ) : (
            <div className="flex items-center gap-3">
              <NavLink to="/login" className="inline-flex items-center rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50">Login</NavLink>
              <NavLink to="/register" className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700">Register</NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
