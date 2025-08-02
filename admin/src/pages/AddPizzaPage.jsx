import React, { useState, useContext } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminAuthContext from '../context/AdminAuthContext.jsx';

const AddPizzaPage = () => {
  const { admin } = useContext(AdminAuthContext); 
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation for price
    if (isNaN(price) || price <= 0) {
      toast.error('Please enter a valid price.');
      setIsSubmitting(false);
      return;
    }

    const newPizza = { name, description, price: Number(price), image };

    try {
      if (!admin || !admin.token) {
        throw new Error('Authorization token missing');
      }
      const config = { headers: { Authorization: `Bearer ${admin.token}` } };
      await axios.post('http://localhost:5000/api/pizzas', newPizza, config);
      toast.success('Pizza added successfully!');
      navigate('/pizzas');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add pizza');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Add New Pizza</h1>
      <div className="bg-white p-8 rounded-lg shadow-md max-w-lg mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg border focus:outline-none focus:border-primary"
              type="text"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg border focus:outline-none focus:border-primary"
              required
            ></textarea>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Price (₹)</label>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg border focus:outline-none focus:border-primary"
              type="number"
              step="0.01"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Image URL</label>
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full p-3 bg-gray-100 rounded-lg border focus:outline-none focus:border-primary"
              type="text"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isSubmitting ? 'Adding...' : 'Add Pizza'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPizzaPage;
