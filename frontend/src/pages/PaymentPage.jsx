import React, { useState, useEffect, useContext } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import CartContext from '../context/CartContext.jsx';
import AuthContext from '../context/AuthContext.jsx';
import CheckoutForm from '../components/CheckoutForm.jsx';

// Make sure to replace this with your actual Stripe publishable key
const stripePromise = loadStripe('pk_test_51Rqej82LWsDW89yRo6gqSGoFNmZIts4GRO2x3sZOj2kmi15iHCqHNtc8Zv4Xpz5HJVgsptSLqw4SznyEy6pT9rJm00bGI2xe5u'); 

const PaymentPage = () => {
    const [clientSecret, setClientSecret] = useState('');
    const { cartItems, shippingAddress, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    useEffect(() => {
        // Redirect if shipping address is missing
        if (!shippingAddress.address) {
            navigate('/shipping');
        }

        const getClientSecret = async () => {
            try {
                const { data } = await axios.post('http://localhost:5000/api/payment/create-payment-intent', { amount: total });
                setClientSecret(data.clientSecret);
            } catch (error) {
                toast.error('Could not initiate payment.');
            }
        };

        if (total > 0) {
            getClientSecret();
        }
    }, [total, shippingAddress, navigate]);

    const handlePaymentSuccess = async (paymentIntent) => {
        const order = {
            orderItems: cartItems,
            shippingAddress: shippingAddress,
            totalPrice: total,
            paymentResult: {
                id: paymentIntent.id,
                status: paymentIntent.status,
                update_time: paymentIntent.created,
                email_address: user.email,
            },
        };

        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/orders', order, config);
            
            toast.success('Order placed successfully!');
            clearCart();
            navigate('/my-orders');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Could not place order');
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 bg-gray-900 p-8 rounded-lg shadow-xl">
            <h1 className="text-3xl font-bold text-yellow-400 mb-6 text-center">Payment</h1>
            <div className="mb-6 bg-gray-800 p-4 rounded-lg">
                <h2 className="text-lg font-semibold mb-2 text-yellow-400">Shipping To:</h2>
                <p className="text-gray-300">{shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}</p>
            </div>
            <h2 className="text-xl mb-4 text-white">Total: <span className="font-bold text-yellow-400">₹{total.toFixed(2)}</span></h2>
            
            {clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <CheckoutForm clientSecret={clientSecret} onPaymentSuccess={handlePaymentSuccess} />
                </Elements>
            )}
        </div>
    );
};

export default PaymentPage;
