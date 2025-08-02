import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';
import AdminAuthContext from '../context/AdminAuthContext.jsx';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const isValidImageUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const PizzaFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { admin } = useContext(AdminAuthContext);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchPizza = async () => {
        setLoading(true);
        try {
          const { data } = await axios.get(`${BASE_URL}/api/pizzas/${id}`);
          setName(data.name);
          setDescription(data.description);
          setPrice(data.price);
          setImage(data.image);
        } catch (error) {
          console.error('Error fetching pizza:', error);
          toast.error('Could not fetch pizza details.');
        } finally {
          setLoading(false);
        }
      };
      fetchPizza();
    }
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (Number(price) <= 0) {
      toast.error('Price must be greater than 0');
      return;
    }
    if (!isValidImageUrl(image)) {
      toast.error('Please enter a valid image URL.');
      return;
    }

    const pizzaData = { name, description, price: Number(price), image };

    try {
      setLoading(true);
      const config = {
        headers: { Authorization: `Bearer ${admin.token}` },
      };
      if (id) {
        await axios.put(`${BASE_URL}/api/pizzas/${id}`, pizzaData, config);
        toast.success('Pizza updated successfully');
      } else {
        await axios.post(`${BASE_URL}/api/pizzas`, pizzaData, config);
        toast.success('Pizza created successfully');
      }
      navigate('/pizzas');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to save pizza.');
    } finally {
      setLoading(false);
    }
  };

  const cancelHandler = () => {
    navigate('/pizzas');
  };

  if (id && loading) {
    return <p className="text-center mt-10 text-blue-600">Loading pizza details...</p>;
  }

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        {id ? 'Edit Pizza' : 'Add New Pizza'}
      </h1>
      <form onSubmit={submitHandler} className="space-y-5">
        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full p-3 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          ></textarea>
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="price">Price (Rs)</label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700" htmlFor="image">Image URL</label>
          <input
            id="image"
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          {isValidImageUrl(image) && (
            <div className="mt-3">
              <img
                src={image}
                alt="Pizza Preview"
                className="h-32 w-full object-cover rounded border border-gray-200"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'; // Hide if broken image
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = 'block'; // Show on load
                }}
              />
            </div>
          )}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 py-3 rounded font-semibold text-white transition-colors ${
              loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Saving...' : id ? 'Update Pizza' : 'Add Pizza'}
          </button>
          <button
            type="button"
            onClick={cancelHandler}
            disabled={loading}
            className="flex-1 py-3 rounded font-semibold bg-gray-300 hover:bg-gray-400 text-gray-800 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PizzaFormPage;
