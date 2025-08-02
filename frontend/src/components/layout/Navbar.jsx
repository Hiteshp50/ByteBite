import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import CartContext from '../../context/CartContext.jsx';
import AuthContext from '../../context/AuthContext.jsx';
import { FiShoppingCart, FiUser, FiLogOut, FiSearch, FiFilter, FiX } from 'react-icons/fi';

const Navbar = ({ onSearch, onPriceRangeChange, searchTerm, priceRange }) => {
    const { cartItems } = useContext(CartContext);
    const { user, logout } = useContext(AuthContext);
    const totalCartItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const [showFilters, setShowFilters] = useState(false);
    const [isSearchExpanded, setIsSearchExpanded] = useState(false);
    const [searchSuggestions, setSearchSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [allPizzas, setAllPizzas] = useState([]);
    const searchRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPizzas = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/pizzas');
                if (response.ok) {
                    const data = await response.json();
                    setAllPizzas(data);
                }
            } catch (error) {
                console.error('Error fetching pizzas for suggestions:', error);
            }
        };
        fetchPizzas();
    }, []);

    
    useEffect(() => {
        if (searchTerm && searchTerm.length > 0) {
            const suggestions = allPizzas
                .filter(pizza => 
                    pizza.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    pizza.description.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .slice(0, 5); // Limit to 5 suggestions
            setSearchSuggestions(suggestions);
            setShowSuggestions(suggestions.length > 0);
        } else {
            setSearchSuggestions([]);
            setShowSuggestions(false);
        }
    }, [searchTerm, allPizzas]);

    // Handle search box expansion
    const handleSearchClick = () => {
        setIsSearchExpanded(true);
        setTimeout(() => {
            searchRef.current?.focus();
        }, 100);
    };

    // Handle search box collapse
    const handleSearchClose = () => {
        setIsSearchExpanded(false);
        setShowSuggestions(false);
        onSearch && onSearch('');
    };

    // Handle suggestion click
    const handleSuggestionClick = (pizza) => {
        onSearch && onSearch(pizza.name);
        setShowSuggestions(false);
        setIsSearchExpanded(false);
        
        navigate('/', { state: { scrollToMenu: true, selectedPizzaId: pizza.id || pizza._id } });
    };

    
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="bg-gray-800 shadow-md relative">
            <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-red-500">
                    ByteBite
                </Link>

            <div className="flex-1" />
                <div className="flex items-center space-x-6">
                    <div
                        className={`relative transition-all duration-300 ease-in-out ${
                            isSearchExpanded ? 'w-72' : 'w-10'
                        }`}
                        style={{ minWidth: isSearchExpanded ? '18rem' : '2.5rem' }}
                        ref={searchRef}
                        >
                        {!isSearchExpanded ? (
                            <button
                            onClick={handleSearchClick}
                            className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors search-icon"
                            >
                            <FiSearch size={20} />
                            </button>
                        ) : (
                            <div className="relative">
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search pizzas by name..."
                                value={searchTerm || ''}
                                onChange={(e) => onSearch && onSearch(e.target.value)}
                                className="w-full pl-10 pr-20 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-red-500 search-input"
                                onFocus={() => setShowSuggestions(searchSuggestions.length > 0)}
                            />
                        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                            <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            >
                            <FiFilter size={16} />
                            </button>
                            <button
                            onClick={handleSearchClose}
                            className="text-gray-400 hover:text-red-500 p-1"
                            >
                            <FiX size={16} />
                            </button>
                        </div>
                    </div>
                )}

                    {isSearchExpanded && showSuggestions && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-700 rounded-lg border border-gray-600 shadow-lg z-50 max-h-60 overflow-y-auto search-suggestions">
                            {searchSuggestions.map((pizza, index) => (
                            <button
                            key={pizza.id || index}
                            onClick={() => handleSuggestionClick(pizza)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-600 transition-colors border-b border-gray-600 last:border-b-0"
                            >
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                            <span className="text-red-500 text-lg">🍕</span>
                            </div>
                            <div>
                            <div className="text-white font-medium">{pizza.name}</div>
                            <div className="text-gray-400 text-sm">₹{pizza.price}</div>
                            </div>
                        </div>
                        </button>
                    ))}
                    </div>
                )}

                {showFilters && isSearchExpanded && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-gray-700 rounded-lg border border-gray-600 shadow-lg z-50">
                    <div className="p-4">
                        <div className="flex flex-col gap-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Min Price</label>
                            <input
                            type="number"
                            placeholder="0"
                            value={priceRange?.min || ''}
                            onChange={(e) => onPriceRangeChange && onPriceRangeChange({ ...priceRange, min: e.target.value })}
                            className="w-full px-3 py-2 bg-gray-600 text-white rounded border border-gray-500 focus:outline-none focus:border-red-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Max Price</label>
                            <input
                            type="number"
                            placeholder="100"
                            value={priceRange?.max || ''}
                            onChange={(e) => onPriceRangeChange && onPriceRangeChange({ ...priceRange, max: e.target.value })}
                            className="w-full px-3 py-2 bg-gray-600 text-white rounded border border-gray-500 focus:outline-none focus:border-red-500"
                            />
                        </div>
                        </div>
                    </div>
                    </div>
                )}
                </div>

                {user ? (
                <>
                    <NavLink to="/my-orders" className="text-gray-400 hover:text-red-500 font-medium">
                    My Orders
                    </NavLink>
                    <button onClick={logout} className="flex items-center text-gray-400 hover:text-red-500 font-medium">
                    <FiLogOut className="mr-1" /> Logout
                    </button>
                    </>
                    ) : (
                    <NavLink to="/login" className="flex items-center text-gray-400 hover:text-red-500 font-medium">
                        <FiUser className="mr-1" /> Login
                    </NavLink>
                    )}
                    <Link to="/cart" className="relative text-gray-400 hover:text-red-500">
                    <FiShoppingCart size={24} />
                    {totalCartItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                        {totalCartItems}
                        </span>
                    )}
                    </Link>
                </div>
            </nav>

        </header>
    );
};

export default Navbar;