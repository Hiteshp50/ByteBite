import React, { useState, useContext, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PizzaCard from '../components/PizzaCard.jsx';
import PizzaModal from '../components/PizzaModal.jsx';
import DisplaySection from '../components/DisplaySection.jsx';
import AuthContext from '../context/AuthContext.jsx';

const HomePage = ({ searchTerm, priceRange }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [highlightedPizzaId, setHighlightedPizzaId] = useState(null);
  const menuRef = useRef(null);
  const highlightedCardRef = useRef(null);
  const location = useLocation();

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch pizzas from backend API
    const fetchPizzas = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/pizzas'); // Replace with your backend endpoint
        if (!response.ok) {
          throw new Error('Failed to fetch pizzas');
        }
        const data = await response.json();
        setPizzas(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  // Scroll to menu section when navigating from search suggestions
  useEffect(() => {
    if (location.state?.scrollToMenu && menuRef.current) {
      setTimeout(() => {
        menuRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // If there's a specific pizza to highlight, set it
        if (location.state?.selectedPizzaId) {
          setHighlightedPizzaId(location.state.selectedPizzaId);
          
          // Scroll to the highlighted card after a short delay
          setTimeout(() => {
            if (highlightedCardRef.current) {
              highlightedCardRef.current.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center',
                inline: 'center'
              });
            }
          }, 500);
          
          // Remove the highlight after 3 seconds
          setTimeout(() => {
            setHighlightedPizzaId(null);
          }, 3000);
        }
      }, 100);
    }
  }, [location.state]);

  const handleSelectPizza = (pizza) => {
    if (!user) {
      alert('Please log in to view pizza details.');
      navigate('/login');
    } else {
      setSelectedPizza(pizza);
    }
  };

  // Filter pizzas based on search term and price range
  const filteredPizzas = useMemo(() => {
    return pizzas.filter(pizza => {
      const matchesSearch = pizza.name.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
                          pizza.description.toLowerCase().includes((searchTerm || '').toLowerCase());
      
      const minPrice = priceRange?.min ? parseFloat(priceRange.min) : 0;
      const maxPrice = priceRange?.max ? parseFloat(priceRange.max) : Infinity;
      const matchesPrice = pizza.price >= minPrice && pizza.price <= maxPrice;
      
      return matchesSearch && matchesPrice;
    });
  }, [pizzas, searchTerm, priceRange]);

  return (
    <div>
    
      <DisplaySection />

      
      <div className="container mx-auto px-4 py-12" ref={menuRef}>
        <div className="text-center ">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-primary tracking-tight">
            <span className="text-red-500">Menu</span>
          </h1>
          {/* <p className="text-lg text-text-subtle max-w-2xl mx-auto">
            Crafted with passion and the finest ingredients. Your next favorite pizza is just a click away.
          </p> */}
        </div>

        {/* Results Count */}
        {!loading && !error && (
          <div className="mb-6 text-center">
            <p className="text-gray-400">
              {/* Showing {filteredPizzas.length} of {pizzas.length} pizzas */}
              {(searchTerm || priceRange?.min || priceRange?.max) && ' (filtered)'}
            </p>
          </div>
        )}

        {loading ? (
          <p className="text-center text-text-subtle">Loading pizzas...</p>
        ) : error ? (
          <p className="text-center text-red-500">Error: {error}</p>
        ) : filteredPizzas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredPizzas.map((pizza, index) => (
              <PizzaCard
                key={pizza.id ?? index}
                pizza={pizza}
                onSelect={() => handleSelectPizza(pizza)}
                isHighlighted={highlightedPizzaId === (pizza.id || pizza._id)}
                ref={highlightedPizzaId === (pizza.id || pizza._id) ? highlightedCardRef : null}
              />
            ))}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-text-subtle text-lg">
              {searchTerm || priceRange?.min || priceRange?.max 
                ? 'No pizzas match your search criteria.' 
                : 'No pizzas available.'}
            </p>
          </div>
        )}
      </div>

      {selectedPizza && (
        <PizzaModal pizza={selectedPizza} onClose={() => setSelectedPizza(null)} />
      )}
    </div>
  );
};

export default HomePage;
