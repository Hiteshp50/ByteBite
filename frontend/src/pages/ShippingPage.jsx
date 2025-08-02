import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext.jsx';
import { toast } from 'react-toastify';

const ShippingPage = () => {
    const { shippingAddress, saveShippingAddress } = useContext(CartContext);
    const navigate = useNavigate();

    const [address, setAddress] = useState(shippingAddress.address || '');
    const [city, setCity] = useState(shippingAddress.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!address || !city || !postalCode) {
            toast.error('Please fill out all fields');
            return;
        }
        saveShippingAddress({ address, city, postalCode });
        navigate('/payment');
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 bg-gray-900 p-8 rounded-lg shadow-xl">
            <h1 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Shipping Details</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-gray-300 mb-2" htmlFor="address">Address</label>
                    <input
                        id="address"
                        type="text"
                        placeholder="Enter your street address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-400"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-300 mb-2" htmlFor="city">City</label>
                    <input
                        id="city"
                        type="text"
                        placeholder="Enter your city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-400"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-300 mb-2" htmlFor="postalCode">Postal Code</label>
                    <input
                        id="postalCode"
                        type="text"
                        placeholder="Enter your postal code"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full p-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-yellow-400"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-yellow-400 text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors"
                >
                    Continue to Payment
                </button>
            </form>
        </div>
    );
};

export default ShippingPage;
