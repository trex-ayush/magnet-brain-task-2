import { useEffect, useState } from "react";
import axios from "axios";
import { useAppContext } from "../context/AppContext";

const Orders = () => {
  const { user } = useAppContext();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const res = await axios.get("http://localhost:5000/api/order/myOrders", {
          withCredentials: true
        });
        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchOrders();
  }, [user]);

  if (!user)
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="rounded-md border border-slate-200 bg-white p-4 text-center text-slate-700">
          Please login to view orders.
        </p>
      </div>
    );

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="mb-6 text-3xl font-bold text-slate-900">My Orders</h2>
      {orders.length === 0 ? (
        <p className="text-slate-700">No orders found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex justify-between items-center mb-2 text-gray-800">
              <p className="text-sm">
                Order ID: <span className="font-mono">{order._id}</span>
              </p>
              <p className="text-sm">
                Date: {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-start mb-3 text-gray-800">
               <p><b>Status:</b> {order.status}</p>
               <p><b>Payment Method:</b> {order.paymentMethod}</p>
               <p><b>Payment Status:</b> {order.paymentStatus || 'Pending'}</p>
               {order.transactionId && (
                 <p className="md:col-span-2"><b>Transaction ID:</b> {order.transactionId}</p>
               )}
               {order.customerEmail && (
                 <p><b>Customer Email:</b> {order.customerEmail}</p>
               )}
             </div>

            <div className="divide-y divide-slate-100">
              {order.products.map((p) => (
                <div
                  key={p.productId}
                  className="flex items-center justify-between py-2"
                >
                  <div className="flex items-center gap-3">
                    {p.thumbnail ? (
                      <img src={p.thumbnail} alt={p.name} className="h-12 w-12 rounded object-cover" />
                    ) : (
                      <div className="h-12 w-12 rounded bg-slate-100" />
                    )}
                    <div>
                      <p className="font-medium text-slate-900">{p.name}</p>
                      <p className="text-sm text-slate-700">Qty: {p.quantity} • ${p.price}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-slate-900">
                    ${(p.price * p.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex justify-end text-lg font-bold text-slate-900">
              Total: $ {order.total}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
