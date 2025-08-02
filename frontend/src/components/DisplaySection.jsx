import React, { useState, useEffect, useContext } from 'react';
import { FiStar, FiTrendingUp, FiClock, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import CartContext from '../context/CartContext.jsx';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const DisplaySection = () => {
  const [trendingPizzas, setTrendingPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { addToCart, cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrendingPizzas = async () => {
      try {
        console.log('Fetching trending pizzas...');
        const response = await fetch('http://localhost:5000/api/pizzas/trending?limit=8&minReviews=3');
        console.log('Response status:', response.status);
        if (response.ok) {
          const pizzas = await response.json();
          console.log('Fetched trending pizzas:', pizzas);
          setTrendingPizzas(pizzas);
        } else {
          console.error('Failed to fetch trending pizzas:', response.status);
          // Fallback to regular pizzas
          const fallbackResponse = await fetch('http://localhost:5000/api/pizzas');
          if (fallbackResponse.ok) {
            const fallbackPizzas = await fallbackResponse.json();
            console.log('Using fallback pizzas:', fallbackPizzas);
            setTrendingPizzas(fallbackPizzas.slice(0, 8));
          }
        }
      } catch (error) {
        console.error('Error fetching trending pizzas:', error);
        // Fallback to regular pizzas
        try {
          const fallbackResponse = await fetch('http://localhost:5000/api/pizzas');
          if (fallbackResponse.ok) {
            const fallbackPizzas = await fallbackResponse.json();
            console.log('Using fallback pizzas:', fallbackPizzas);
            setTrendingPizzas(fallbackPizzas.slice(0, 8));
          }
        } catch (fallbackError) {
          console.error('Fallback also failed:', fallbackError);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingPizzas();
  }, []);

  // Render star icons based on rating value
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (rating >= i - 0.5) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => 
      prev === Math.ceil(trendingPizzas.length / 4) - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => 
      prev === 0 ? Math.ceil(trendingPizzas.length / 4) - 1 : prev - 1
    );
  };

  const getVisiblePizzas = () => {
    const startIndex = currentSlide * 4;
    return trendingPizzas.slice(startIndex, startIndex + 4);
  };

  const getRatingPercentage = (pizza, rating) => {
    if (!pizza.ratingDistribution || pizza.numReviews === 0) return 0;
    const count = pizza.ratingDistribution[rating] || 0;
    return Math.round((count / pizza.numReviews) * 100);
  };

  const handleAddToCart = (pizza) => {
    addToCart(pizza);
    toast.success(`${pizza.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  const handlePizzaClick = (pizza) => {
    setSelectedPizza(pizza);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPizza(null);
  };

  const handleAddToCartFromModal = () => {
    if (selectedPizza) {
      addToCart(selectedPizza);
      toast.success(`${selectedPizza.name} added to cart!`, {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      handleCloseModal();
    }
  };

  const handleViewFullMenu = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mx-auto"></div>
            <p className="text-gray-300 mt-4">Loading trending pizzas...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="container mx-auto px-4">
                 {/* Section Header */}
         <div className="text-center mb-12">
           <div className="flex items-center justify-center mb-4">
             <FiTrendingUp className="text-red-500 mr-2" size={24} />
             <h2 className="text-3xl md:text-4xl font-bold text-white">
               Trending <span className="text-red-500">Varieties</span>
             </h2>
             {cartItems.length > 0 && (
               <div className="ml-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                 {cartItems.length} in cart
               </div>
             )}
           </div>
           <p className="text-gray-300 text-lg max-w-2xl mx-auto">
             Discover our highest-rated pizzas that customers love. Fresh ingredients, perfect crust, and amazing flavors.
           </p>
         </div>

        {/* Carousel Container */}
        <div className="relative">
          {trendingPizzas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No trending pizzas found. Please try again later.</p>
            </div>
          ) : (
            <>
              {/* Navigation Buttons */}
              {trendingPizzas.length > 4 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 transition-colors"
              >
                <FiChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-red-500 text-white p-3 rounded-full shadow-lg hover:bg-red-600 transition-colors"
              >
                <FiChevronRight size={20} />
              </button>
            </>
          )}

          {/* Trending Pizzas Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-500">
            {getVisiblePizzas().map((pizza, index) => (
                             <div 
                 key={pizza._id || pizza.id}
                 className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 group cursor-pointer"
                 onClick={() => handlePizzaClick(pizza)}
               >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={pizza.image} 
                    alt={pizza.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Overlay with rating */}
                  <div className="absolute top-3 right-3 bg-black bg-opacity-70 rounded-full px-2 py-1 flex items-center">
                    <FiStar className="text-red-500 mr-1" size={12} />
                    <span className="text-white text-xs font-semibold">{pizza.rating?.toFixed(1) || '0.0'}</span>
                  </div>
                  {/* Trending badge */}
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold trending-badge">
                    TRENDING
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                    {pizza.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {pizza.description}
                  </p>
                  
                                     {/* Rating Stars */}
                   <div className="flex items-center mb-3">
                     <div className="flex items-center space-x-1 mr-2">
                       {renderStars(pizza.rating || 0)}
                     </div>
                     <span className="text-gray-400 text-xs">
                       ({pizza.numReviews || 0} reviews)
                     </span>
                   </div>
                   
                   {/* Rating Distribution */}
                   {pizza.ratingDistribution && (
                     <div className="mb-3">
                       <div className="text-xs text-gray-400 mb-1">Rating Breakdown:</div>
                       {[5, 4, 3, 2, 1].map((star) => (
                         <div key={star} className="flex items-center text-xs mb-1">
                           <span className="w-4 text-gray-400">{star}★</span>
                           <div className="flex-1 mx-2 bg-gray-700 rounded-full h-1">
                             <div 
                               className="bg-yellow-400 h-1 rounded-full" 
                               style={{ width: `${getRatingPercentage(pizza, star)}%` }}
                             ></div>
                           </div>
                           <span className="text-gray-400 w-8 text-right">
                             {getRatingPercentage(pizza, star)}%
                           </span>
                         </div>
                       ))}
                     </div>
                   )}

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-gray-400 text-xs">
                      <FiClock className="mr-1" size={12} />
                      <span>20-25 min</span>
                    </div>
                    <div className="text-gray-400 text-xs">
                      {pizza.numReviews || 0} orders
                    </div>
                  </div>

                                     {/* Price */}
                   <div className="flex items-center justify-between">
                                           <span className="text-red-500 font-bold text-lg">
                        ₹{pizza.price?.toFixed(2) || '0.00'}
                      </span>
                     <button 
                       onClick={(e) => {
                         e.stopPropagation();
                         handleAddToCart(pizza);
                       }}
                       className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors transform hover:scale-105 active:scale-95"
                     >
                       Add to Cart
                     </button>
                   </div>
                </div>
              </div>
            ))}
          </div>

              {/* Carousel Indicators */}
              {trendingPizzas.length > 4 && (
                <div className="flex justify-center mt-6 space-x-2">
                  {Array.from({ length: Math.ceil(trendingPizzas.length / 4) }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentSlide ? 'bg-red-500' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Hungry for More?
            </h3>
            <p className="text-white text-lg mb-6">
              Explore our full menu and discover your new favorite pizza!
            </p>
                         <button 
               onClick={handleViewFullMenu}
               className="bg-white text-red-500 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105 active:scale-95"
             >
               View Full Menu
             </button>
          </div>
                 </div>
       </div>

       {/* Pizza Detail Modal */}
       {showModal && selectedPizza && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="relative">
               {/* Close Button */}
               <button
                 onClick={handleCloseModal}
                 className="absolute top-4 right-4 text-white hover:text-red-500 z-10 bg-black bg-opacity-50 rounded-full p-2"
               >
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>

               {/* Pizza Image */}
               <div className="relative h-64 md:h-80">
                 <img
                   src={selectedPizza.image}
                   alt={selectedPizza.name}
                   className="w-full h-full object-cover rounded-t-lg"
                 />
                 {/* Rating Overlay */}
                 <div className="absolute top-4 left-4 bg-black bg-opacity-70 rounded-full px-3 py-1 flex items-center">
                   <FiStar className="text-red-500 mr-1" size={16} />
                   <span className="text-white text-sm font-semibold">{selectedPizza.rating?.toFixed(1) || '0.0'}</span>
                 </div>
                 {/* Trending Badge */}
                 <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold trending-badge">
                   TRENDING
                 </div>
               </div>

               {/* Content */}
               <div className="p-6">
                 <h2 className="text-2xl font-bold text-white mb-2">{selectedPizza.name}</h2>
                 <p className="text-gray-300 mb-4">{selectedPizza.description}</p>

                 {/* Rating Section */}
                 <div className="mb-6">
                   <div className="flex items-center mb-3">
                     <div className="flex items-center space-x-1 mr-3">
                       {renderStars(selectedPizza.rating || 0)}
                     </div>
                     <span className="text-gray-400">
                       ({selectedPizza.numReviews || 0} reviews)
                     </span>
                   </div>

                   {/* Rating Distribution */}
                   {selectedPizza.ratingDistribution && (
                     <div className="mb-4">
                       <h4 className="text-sm font-semibold text-gray-300 mb-2">Rating Breakdown:</h4>
                       {[5, 4, 3, 2, 1].map((star) => (
                         <div key={star} className="flex items-center text-sm mb-1">
                           <span className="w-6 text-gray-400">{star}★</span>
                           <div className="flex-1 mx-3 bg-gray-700 rounded-full h-2">
                             <div 
                               className="bg-yellow-400 h-2 rounded-full" 
                               style={{ width: `${getRatingPercentage(selectedPizza, star)}%` }}
                             ></div>
                           </div>
                           <span className="text-gray-400 w-12 text-right">
                             {getRatingPercentage(selectedPizza, star)}%
                           </span>
                         </div>
                       ))}
                     </div>
                   )}
                 </div>

                 {/* Price and Action */}
                 <div className="flex items-center justify-between">
                   <div>
                                           <span className="text-red-500 font-bold text-2xl">
                        ₹{selectedPizza.price?.toFixed(2) || '0.00'}
                      </span>
                     <div className="text-gray-400 text-sm mt-1">
                       <FiClock className="inline mr-1" size={14} />
                       20-25 min delivery
                     </div>
                   </div>
                   <button
                     onClick={handleAddToCartFromModal}
                     className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors transform hover:scale-105 active:scale-95"
                   >
                     Add to Cart
                   </button>
                 </div>
               </div>
             </div>
           </div>
         </div>
       )}
     </section>
   );
 };

export default DisplaySection; 