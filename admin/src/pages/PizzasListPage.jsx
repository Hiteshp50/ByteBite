import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { toast } from 'react-toastify';
import AdminAuthContext from '../context/AdminAuthContext.jsx';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

const PizzaListPage = () => {
  const { admin } = useContext(AdminAuthContext);
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Create navigate instance

  const fetchPizzas = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/pizzas');
      setPizzas(data);
    } catch (error) {
      toast.error('Failed to load pizzas.');
    } finally {
      setLoading(false);
    }
  };

  const deletePizza = async (id) => {
    if (window.confirm('Are you sure you want to delete this pizza?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${admin.token}` } };
        await axios.delete(`http://localhost:5000/api/pizzas/${id}`, config);
        toast.success('Pizza deleted');
        fetchPizzas();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  useEffect(() => {
    fetchPizzas();
  }, []);

  if (loading) return <p className="text-center p-10">Loading...</p>;

  // Navigate to Add Pizza page
  const handleAddItemClick = () => {
  navigate('/admin/pizzas/create'); 
};

  return (
    <div className="min-h-screen px-4 py-8 bg-background">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-primary">All Pizzas</h1>
        <Link
          to="/admin/pizzas/create"
          className="inline-flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2 px-4 rounded-md transition"
        >
          <FiPlus className="mr-2" /> Add Pizza
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left text-gray-700">
            <tr>
              <th className="p-4 font-semibold">Image</th>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pizzas.map((pizza) => (
              <tr
                key={pizza._id}
                className="border-t border-gray-200 hover:bg-orange-50"
              >
                <td className="p-4">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-14 h-14 object-cover rounded-md"
                  />
                </td>
                <td className="p-4 font-medium">{pizza.name}</td>
                <td className="p-4 text-gray-700">₹{pizza.price}</td>
                <td className="p-4 space-x-2">
                  <Link
                    to={`/admin/pizzas/${pizza._id}/edit`}
                    className="inline-flex items-center px-3 py-1.5 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded"
                  >
                    <FiEdit className="mr-1" /> Edit
                  </Link>
                  <button
                    onClick={() => deletePizza(pizza._id)}
                    className="inline-flex items-center px-3 py-1.5 text-sm bg-red-600 hover:bg-red-700 text-white rounded"
                  >
                    <FiTrash2 className="mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}
            {pizzas.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No pizzas found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      <button
        onClick={handleAddItemClick} 
        className="inline-flex items-center px-3 py-1.5 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded"
      >
        <FiPlus className="mr-1" />
        Add Item
      </button>
    </div>
  );
};

export default PizzaListPage;
