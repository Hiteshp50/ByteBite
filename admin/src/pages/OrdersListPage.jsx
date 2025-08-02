import React, { useState, useEffect, useContext, useMemo } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import AdminAuthContext from '../context/AdminAuthContext.jsx';
import { FiSearch } from 'react-icons/fi';

const OrdersListPage = ({ searchTerm }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { admin } = useContext(AdminAuthContext);

    // --- Data Fetching ---
    const fetchOrders = async () => {
        if (!admin) return;
        setLoading(true);
        try {
            const config = { headers: { Authorization: `Bearer ${admin.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/orders', config);
            setOrders(data);
        } catch (error) {
            toast.error('Could not fetch orders.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [admin]);

    // --- Event Handlers ---
    const handleStatusChange = async (orderId, status) => {
        try {
            const config = { headers: { Authorization: `Bearer ${admin.token}` } };
            await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status }, config);
            toast.success('Order status updated!');
            fetchOrders(); // Refresh list to show the new status
        } catch (error) {
            toast.error('Failed to update order status.');
        }
    };

    // --- Filtering and Memoization ---
    const filteredOrders = useMemo(() => {
        return orders.filter(order =>
            order._id.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
            order.user?.name.toLowerCase().includes((searchTerm || '').toLowerCase())
        );
    }, [orders, searchTerm]);

    // --- Helper for Styling ---
    const getStatusClass = (status) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-300';
            case 'Delivered': return 'bg-green-100 text-green-800 border-green-300';
            case 'Cancelled': return 'bg-red-100 text-red-800 border-red-300';
            default: return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };
    
    return (
        <div>
            {/* Header with Title only */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-secondary">Manage Orders</h1>
            </div>

            {/* Main Content Area */}
            <div className="bg-surface rounded-lg shadow-md">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="p-4 font-semibold text-subtle uppercase">Order ID</th>
                                <th className="p-4 font-semibold text-subtle uppercase">Customer</th>
                                <th className="p-4 font-semibold text-subtle uppercase">Date</th>
                                <th className="p-4 font-semibold text-subtle uppercase">Total</th>
                                <th className="p-4 font-semibold text-subtle uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="text-center p-10">Loading orders...</td></tr>
                            ) : filteredOrders.length > 0 ? (
                                filteredOrders.map(order => (
                                    <tr key={order._id} className="border-b border-gray-200 last:border-0 hover:bg-gray-50">
                                        <td className="p-4 font-mono text-xs">{order._id}</td>
                                        <td className="p-4 font-medium text-secondary">{order.user?.name || 'Guest User'}</td>
                                        <td className="p-4 text-subtle">{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td className="p-4 font-semibold text-secondary">₹{order.totalPrice.toFixed(2)}</td>
                                        <td className="p-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                className={`p-2 rounded-md border outline-none text-xs font-semibold appearance-none cursor-pointer ${getStatusClass(order.status)}`}
                                                disabled={order.status === 'Cancelled'}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Confirmed">Confirmed</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="text-center p-10">No orders found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default OrdersListPage;