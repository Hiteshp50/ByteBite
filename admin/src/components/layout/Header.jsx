import React, { useState, useContext } from 'react';
import { FiSearch, FiMenu, FiBell, FiLogOut } from 'react-icons/fi';
import AdminAuthContext from '../../context/AdminAuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Header = ({ setSidebarOpen, onSearch, notificationCount }) => {
    const [searchValue, setSearchValue] = useState('');
    const { logout } = useContext(AdminAuthContext);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        setSearchValue(e.target.value);
        if (onSearch) onSearch(e.target.value);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleNotification = () => {
        toast.info('No new notifications');
    };

    return (
        <header className="bg-surface p-4 flex justify-between items-center w-full flex-shrink-0 z-10">
            <div className="flex items-center">
                <button onClick={() => setSidebarOpen(true)} className="md:hidden mr-4 text-subtle-text">
                    <FiMenu size={24} />
                </button>
                <div className="relative hidden sm:block">
                    <FiSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-subtle-text" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchValue}
                        onChange={handleSearch}
                        className="bg-background w-full pl-10 pr-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
            </div>
            <div className="flex items-center space-x-6">
                <button className="relative text-subtle-text hover:text-bright-text" onClick={handleNotification}>
                    <FiBell size={22} />
                    {notificationCount > 0 && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary animate-ping"></span>}
                    {notificationCount > 0 && <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary"></span>}
                </button>
                <button onClick={handleLogout} className="text-subtle-text hover:text-red-500 flex items-center">
                    <FiLogOut size={22} className="mr-2" /> Logout
                </button>
                <img src="https://media.istockphoto.com/id/1132660268/photo/stock-market-investment-graph-with-indicator-and-volume-data.webp?a=1&b=1&s=612x612&w=0&k=20&c=YMKk_DT-0lu-0cWs-ty3RBXCFwzwSZhT60pCexkdpX0=" alt="Admin" className="w-10 h-10 rounded-full" />
            </div>
        </header>
    );
};

export default Header;