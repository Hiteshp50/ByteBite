import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext, useState } from 'react';
import AdminAuthContext from './context/AdminAuthContext.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import Header from './components/layout/Header.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import OrdersListPage from './pages/OrdersListPage.jsx';
import PizzasListPage from './pages/PizzasListPage.jsx';
import PizzaFormPage from './pages/PizzaFormPage.jsx';
import AddPizzaPage from './pages/AddPizzaPage.jsx';
import CreatePizzaPage from './pages/CreatePizzaPage';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <div className="flex h-screen bg-background">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} onSearch={setSearchTerm} notificationCount={0} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/orders" element={<OrdersListPage searchTerm={searchTerm} />} />
            <Route path="/pizzas" element={<PizzasListPage />} />
            <Route path="/add-pizzas" element={<AddPizzaPage />} /> 
            <Route path="/admin/pizzas/:id/edit" element={<PizzaFormPage />} />
            <Route path="/admin/pizzas/create" element={<CreatePizzaPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  const { admin } = useContext(AdminAuthContext);

  return (
    <Router>
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
      <Routes>
        {/* Login route - will redirect to the dashboard if logged in */}
        <Route
          path="/login"
          element={!admin ? <AdminLoginPage /> : <Navigate to="/" replace />}
        />
        {/* Protected routes (admin dashboard and management) */}
        <Route
          path="/*"
          element={admin ? <AdminLayout /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
