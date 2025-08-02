import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext.jsx';
import { toast } from 'react-toastify';
import { FiX, FiShoppingCart, FiZap } from 'react-icons/fi';

const PizzaModal = ({ pizza, onClose }) => {
    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();

    if (!pizza) return null;

    const handleAddToCart = () => {
        addToCart(pizza);
        toast.success(`${pizza.name} added to cart!`);
        onClose();
    };

    const handleOrderNow = () => {
        addToCart(pizza);
        navigate('/cart');
    };

    return (
        <div onClick={onClose} className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center  justify-center z-50 p-4">
            
            
            <div onClick={(e) => e.stopPropagation()} className="bg-white/50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] grid grid-cols-1 md:grid-cols-2 animate-fade-in-up">
                
                <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover rounded-l-2xl hidden md:block" />
                
                <div className="p-8 overflow-y-auto relative">
                    <button onClick={onClose} className="absolute top-4 right-4 text-text-subtle hover:texttext-red">
                        <FiX size={24} />
                    </button>
                    <img src={pizza.image} alt={pizza.name} className="w-full h-48 object-cover rounded-xl mb-6 md:hidden" />

                    <h2 className="text-3xl font-bold text-text-black mb-2">{pizza.name}</h2>
                    <p className="text-primary text-2xl font-bold mb-4">₹{pizza.price.toFixed(2)}</p>
                    <p className="text-text-subtle mb-6">{pizza.description}</p>
                    
                    <h3 className="text-lg font-semibold text-text-black mb-2">Ingredients</h3>
                    <div className="flex flex-wrap gap-2 mb-8">
                        {pizza.ingredients && pizza.ingredients.map((ing, index) => (
                            <span key={index} className="bg-gray-200 text-text-subtle text-sm font-medium px-3 py-1 rounded-full">{ing}</span>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button onClick={handleAddToCart} className="flex items-center justify-center w-full bg-black/20 text-black font-bold py-3 px-4 rounded-lg hover:bg-orange/30 transition-colors">
                            <FiShoppingCart className="mr-2" /> Add to Cart
                        </button>
                        <button onClick={handleOrderNow} className="flex items-center justify-center w-full bg-yellow/20 text-black font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-colors">
                            <FiZap className="mr-2" /> Order Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PizzaModal;