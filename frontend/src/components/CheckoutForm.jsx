import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { toast } from 'react-toastify';

const CheckoutForm = ({ clientSecret, onPaymentSuccess }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!stripe || !elements) return;

        setIsProcessing(true);
        setError(null); // Clear previous errors

        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
            },
        });

        if (error) {
            setError(error.message);  // Update the error state
            toast.error(error.message); // Show toast notification
            setIsProcessing(false);
        } else if (paymentIntent.status === 'succeeded') {
            onPaymentSuccess(paymentIntent);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-4 bg-gray-700 rounded-lg">
                <CardElement 
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#fff',
                                '::placeholder': {
                                    color: '#ddd',
                                },
                            },
                        },
                    }}
                />
            </div>
            {error && <div className="text-red-500 mt-2">{error}</div>}  {/* Show error message */}
            <button
                type="submit"
                disabled={!stripe || isProcessing}
                className="w-full mt-6 bg-yellow-400 text-white font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors disabled:bg-gray-500"
            >
                {isProcessing ? 'Processing…' : 'Pay Now'}
            </button>
        </form>
    );
};

export default CheckoutForm;
