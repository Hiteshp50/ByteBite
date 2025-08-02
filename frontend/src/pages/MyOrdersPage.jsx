import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaStar, FaComment } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import RatingModal from '../components/RatingModal';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [ratings, setRatings] = useState({});
  const [selectedOrderItem, setSelectedOrderItem] = useState(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
        setOrders(data);
        
        // Fetch ratings for each delivered order
        const ratingsData = {};
        for (const order of data) {
          if (order.status === 'Delivered') {
            try {
              const ratingsResponse = await axios.get(
                `http://localhost:5000/api/ratings/order/${order._id}`,
                config
              );
              ratingsData[order._id] = ratingsResponse.data;
            } catch (error) {
              console.error('Error fetching ratings for order:', order._id);
            }
          }
        }
        setRatings(ratingsData);
      } catch (error) {
        toast.error('Could not fetch orders');
      }
    };
    fetchOrders();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500';
      case 'Confirmed':
        return 'bg-blue-500';
      case 'Delivered':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      await axios.put(`http://localhost:5000/api/orders/${orderId}/cancel`, {}, config);
      toast.success('Order cancelled successfully');
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status: 'Cancelled' } : o));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not cancel order');
    }
  };

  const handleRateItem = (orderItem, orderId) => {
    setSelectedOrderItem({ ...orderItem, orderId });
    setIsRatingModalOpen(true);
  };

  const handleSubmitRating = async (ratingData) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      
      const response = await axios.post('http://localhost:5000/api/ratings', {
        orderId: selectedOrderItem.orderId,
        pizzaId: selectedOrderItem.pizza,
        ...ratingData
      }, config);

      // Update local ratings state
      setRatings(prev => ({
        ...prev,
        [selectedOrderItem.orderId]: [
          ...(prev[selectedOrderItem.orderId] || []),
          response.data
        ]
      }));

      setIsRatingModalOpen(false);
      setSelectedOrderItem(null);
    } catch (error) {
      throw error;
    }
  };

  const hasRatedItem = (orderId, pizzaId) => {
    return ratings[orderId]?.some(rating => rating.pizza === pizzaId);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={`text-sm ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-lg shadow-xl">
        <h1 className="text-3xl font-bold text-yellow-400 mb-6 text-center">My Orders</h1>
        <div className="space-y-6">
          {orders.length === 0 ? (
            <p className="text-center text-gray-400">You have no orders.</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="bg-gray-700 p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold">Order #{order._id.substring(0, 8)}</h2>
                  <span
                    className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>
                
                <p className="text-gray-300 mb-2">
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <p className="text-lg font-bold mb-4">
                  Total: <span className="text-yellow-400">₹{order.totalPrice.toFixed(2)}</span>
                </p>

                {/* Order Items */}
                <div className="space-y-3 mb-4">
                  <h3 className="font-semibold text-gray-300">Order Items:</h3>
                  {order.orderItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-600 p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-400">Qty: {item.qty}</p>
                          <p className="text-sm text-yellow-400">₹{item.price.toFixed(2)}</p>
                        </div>
                      </div>
                      
                      {/* Rating Section for Delivered Orders */}
                      {order.status === 'Delivered' && (
                        <div className="flex items-center space-x-2">
                          {hasRatedItem(order._id, item.pizza) ? (
                            <div className="flex items-center space-x-1">
                              <span className="text-sm text-gray-400">Rated:</span>
                              {renderStars(ratings[order._id]?.find(r => r.pizza === item.pizza)?.rating || 0)}
                            </div>
                          ) : (
                            <button
                              onClick={() => handleRateItem(item, order._id)}
                              className="flex items-center space-x-1 px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm"
                            >
                              <FaStar className="text-xs" />
                              <span>Rate</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center">
                  {order.status === 'Pending' && (
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                      onClick={() => handleCancelOrder(order._id)}
                    >
                      Cancel Order
                    </button>
                  )}
                  
                  {order.status === 'Delivered' && (
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <FaComment className="text-xs" />
                      <span>
                        {ratings[order._id]?.length || 0} of {order.orderItems.length} items rated
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Rating Modal */}
      {selectedOrderItem && (
        <RatingModal
          isOpen={isRatingModalOpen}
          onClose={() => {
            setIsRatingModalOpen(false);
            setSelectedOrderItem(null);
          }}
          orderItem={selectedOrderItem}
          onSubmit={handleSubmitRating}
        />
      )}
    </div>
  );
};

export default MyOrdersPage;
