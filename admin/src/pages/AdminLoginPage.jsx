import { toast } from 'react-toastify';
import { useContext, useState } from 'react';
import AdminAuthContext from '../context/AdminAuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AdminAuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            toast.success("Welcome, Admin!");
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Not an admin account');
        }
    };

    return (
        <div className="min-h-screen w-full flex">
            {/* Form Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12">
                <div className="w-full max-w-md">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Admin Login</h1>
                    <p className="text-gray-600 mb-8">
                        Welcome back! Please sign in to access the dashboard.
                    </p>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">
                                Email Address
                            </label>
                            <input 
                                className="w-full px-4 py-3 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 transition" 
                                type="email" 
                                id="email" 
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required 
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-semibold mb-2" htmlFor="password">
                                Password
                            </label>
                            <input 
                                className="w-full px-4 py-3 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 transition" 
                                type="password" 
                                id="password" 
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>

            <div className="hidden lg:block w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556742044-538253a06a26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80')" }}>
            </div>
        </div>
    );
};

export default AdminLoginPage;