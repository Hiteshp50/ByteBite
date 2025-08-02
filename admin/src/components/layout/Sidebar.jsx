import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiGrid, FiPackage, FiMenu, FiLogOut, FiX } from 'react-icons/fi'; // Using FiMenu for the "Menu" link

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    return (
        <>
            {/* Mobile overlay - appears when sidebar is open to darken the background */}
            <div 
                onClick={() => setSidebarOpen(false)} 
                className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            ></div>

            {/* Sidebar Navigation */}
            <aside 
                className={`fixed md:relative inset-y-0 left-0 w-64 bg-surface border-r border-gray-200 p-4 flex flex-col transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out z-30`}
            >
                <div className="flex-1">
                    {/* Header section of the sidebar */}
                    <div className="flex justify-between items-center p-2 mb-5">
                        <h1 className="text-2xl font-bold text-primary">PizzaAdmin</h1>
                        <button 
                            onClick={() => setSidebarOpen(false)} 
                            className="md:hidden text-subtle hover:text-secondary"
                        >
                            <FiX size={24} />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col space-y-1">
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => `flex items-center px-4 py-2.5 text-secondary hover:bg-gray-100 rounded-lg font-medium transition-colors ${isActive && 'bg-primary/10 text-primary'}`} 
                            end
                        >
                            <FiGrid className="mr-3" /> Dashboard
                        </NavLink>
                        <NavLink 
                            to="/orders" 
                            className={({ isActive }) => `flex items-center px-4 py-2.5 text-secondary hover:bg-gray-100 rounded-lg font-medium transition-colors ${isActive && 'bg-primary/10 text-primary'}`}
                        >
                            <FiPackage className="mr-3" /> Orders
                        </NavLink>
                        <NavLink 
                            to="/pizzas" 
                            className={({ isActive }) => `flex items-center px-4 py-2.5 text-secondary hover:bg-gray-100 rounded-lg font-medium transition-colors ${isActive && 'bg-primary/10 text-primary'}`}
                        >
                            <FiMenu className="mr-3" /> Menu
                        </NavLink>
                    </nav>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;