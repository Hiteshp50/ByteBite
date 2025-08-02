import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import CartContext from '../context/CartContext.jsx';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';

const CartPage = () => {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart, clearCart } = useContext(CartContext);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="container mx-auto mt-10 px-4">
      <div className="bg-gray-900 p-6 md:p-8 rounded-lg shadow-xl max-w-4xl mx-auto text-white">
        <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
          <h1 className="text-3xl font-bold text-yellow-400">Your Cart</h1>
          {cartItems.length > 0 && (
            <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-xl text-gray-400">Your cart is empty.</p>
            <Link
              to="/"
              className="mt-4 inline-block bg-yellow-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Go Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col sm:flex-row justify-between items-center bg-gray-800 p-4 rounded-lg"
                >
                  <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-md object-cover"
                    />
                    <div>
                      <h2 className="text-lg font-semibold">{item.name}</h2>
                      <p className="text-yellow-400 font-bold">₹{item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 bg-gray-700 p-2 rounded-lg">
                      <button
                        onClick={() => decreaseQuantity(item)}
                        className="text-lg font-bold hover:text-yellow-400 p-1"
                      >
                        <FiMinus />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.qty}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="text-lg font-bold hover:text-yellow-400 p-1"
                      >
                        <FiPlus />
                      </button>
                    </div>
                    <p className="text-xl font-bold w-20 text-right text-yellow-400">
                      ₹{(item.price * item.qty).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-gray-700 pt-6 flex flex-col sm:flex-row justify-between items-center">
              <div className="text-2xl font-bold mb-4 sm:mb-0">
                Total:{' '}
                <span className="text-yellow-400">₹{total.toFixed(2)}</span>
              </div>
              <Link
                to="/shipping"
                className="bg-yellow-400 text-black font-bold py-3 px-8 rounded-lg hover:bg-yellow-500 transition-colors"
              >
                Proceed to Shipping
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;
