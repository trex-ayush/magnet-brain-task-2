import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const PaymentSuccess = () => {
  const { cart, setCart } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get('session_id');
    const confirm = async () => {
      try {
        if (sessionId) {
          await axios.post(
            'http://localhost:5000/api/payment/confirm',
            { sessionId, items: cart },
            { withCredentials: true }
          );
        }
      } catch (err) {
        console.error(err);
      } finally {
        setCart([]);
      }
    };
    confirm();
  }, []);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>
      </div>
      <h2 className="mb-2 text-3xl font-bold text-slate-900">Payment Successful</h2>
      <p className="mb-6 text-slate-700">Thank you for your purchase! Your order has been placed.</p>
      <Link to="/orders" className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">View Orders</Link>
    </div>
  );
};

export default PaymentSuccess;
