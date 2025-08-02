import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import AdminAuthContext from '../context/AdminAuthContext.jsx';
import { FiDollarSign, FiPackage, FiUsers, FiClipboard } from 'react-icons/fi';

const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-lg flex items-center space-x-4 border border-orange-200 shadow-sm">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-orange-600">{value}</p>
        </div>
    </div>
);

const DashboardPage = () => {
    const [stats, setStats] = useState(null);
    const { admin } = useContext(AdminAuthContext);

    useEffect(() => {
        const fetchStats = async () => {
            if (!admin || !admin.token) return;
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/stats', config);
                setStats(data);
            } catch (error) {
                toast.error('Failed to load dashboard stats.');
            }
        };
        fetchStats();
    }, [admin]);

    if (!stats) return <p className="text-center p-10 text-orange-500">Loading dashboard...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6 text-orange-600">Dashboard Overview</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Revenue"
                    value={`₹${(stats.totalSales || 0).toFixed(2)}`}
                    icon={<FiDollarSign className="text-orange-500" size={20} />}
                    color="bg-orange-100"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders || 0}
                    icon={<FiPackage className="text-orange-500" size={20} />}
                    color="bg-orange-100"
                />
                <StatCard
                    title="Total Customers"
                    value={stats.totalCustomers || 0}
                    icon={<FiUsers className="text-orange-500" size={20} />}
                    color="bg-orange-100"
                />
                <StatCard
                    title="Menu Items"
                    value={stats.totalPizzas || 0}
                    icon={<FiClipboard className="text-orange-500" size={20} />}
                    color="bg-orange-100"
                />
            </div>

            <div className="mt-10 bg-white p-6 rounded-lg border border-orange-200 shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-orange-600">Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-orange-200 text-orange-500">
                                <th className="p-4 font-semibold">Order ID</th>
                                <th className="p-4 font-semibold">Customer</th>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">Total</th>
                                <th className="p-4 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(stats.recentOrders || []).map(order => (
                                <tr key={order._id} className="border-b border-orange-100 hover:bg-orange-50 transition">
                                    <td className="p-4 font-mono text-xs text-gray-600">
                                        {order._id.substring(0, 12)}...
                                    </td>
                                    <td className="p-4 text-gray-700">{order.user?.name || 'Guest'}</td>
                                    <td className="p-4 text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 font-semibold text-gray-800">
                                        ₹{order.totalPrice?.toFixed(2) || '0.00'}
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full 
                                            ${order.status === 'Delivered'
                                                ? 'bg-green-100 text-green-600'
                                                : 'bg-yellow-100 text-yellow-600'}
                                        `}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
