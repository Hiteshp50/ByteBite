import React, { forwardRef } from 'react';
import { FiPlus } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const PizzaCard = forwardRef(({ pizza, onSelect, isHighlighted = false }, ref) => {
  const price = pizza.price ?? 0;
  const rating = pizza.rating ?? 0;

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

  return (
    <div
      ref={ref}
      onClick={onSelect}
      className={`bg-white rounded-2xl shadow-md overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
        isHighlighted 
          ? 'ring-4 ring-red-500 ring-opacity-75 shadow-2xl scale-105 animate-pulse' 
          : ''
      }`}
    >
      <div className="relative">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-48 object-cover"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 truncate">
          {pizza.name}
        </h3>

        <div className="flex justify-between items-center mt-3">
          <span className="text-2xl font-bold text-gray-900">
            ₹{price.toFixed(2)}
          </span>
          <div className="flex items-center space-x-1">
            {renderStars(rating)}
            <span className="text-sm text-gray-600 ml-1">
              ({rating.toFixed(1)})
            </span>
          </div>
        </div>

        <p className="text-gray-600 text-sm h-12 mt-3">
          {pizza.description.length > 55
            ? pizza.description.substring(0, 55) + '...'
            : pizza.description}
        </p>

        <div className="flex justify-end mt-4">
          <button
            className="bg-yellow-500 text-white p-3 rounded-full transition-colors duration-300 group-hover:bg-primary-dark"
            aria-label="Add pizza"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <FiPlus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
});

PizzaCard.displayName = 'PizzaCard';

export default PizzaCard;
