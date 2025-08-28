import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Store, Package, Users, TrendingUp, DollarSign, ShoppingCart, Image } from 'lucide-react';

// Example actions (replace with your actual Redux actions)
import { addProduct, deleteProduct } from '../../store/slices/productsSlice';

const AdminDashboard = () => {
  const { products } = useSelector(state => state.products);
  const { branches } = useSelector(state => state.branches);
  const { orders } = useSelector(state => state.orders);
  const dispatch = useDispatch();

  // State for new product form
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: '',
  });

  // Handle form changes
  const handleChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Add product
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image || !newProduct.description) return;
    dispatch(addProduct({ ...newProduct, id: Date.now() }));
    setNewProduct({ name: '', price: '', image: '', description: '', category: '' });
  };

  // Remove product
  const handleRemoveProduct = (id) => {
    dispatch(deleteProduct(id));
  };

  const stats = [
    {
      title: 'Total Branches',
      value: branches.length,
      icon: Store,
      color: 'bg-blue-500',
      change: '+2 this month',
    },
    {
      title: 'Total Products',
      value: products.length,
      icon: Package,
      color: 'bg-green-500',
      change: '+5 this week',
    },
    {
      title: 'Total Orders',
      value: orders.length,
      icon: ShoppingCart,
      color: 'bg-purple-500',
      change: '+12% from last month',
    },
    {
      title: 'Revenue',
      value: 'rs45,230',
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '+8% from last month',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your franchise.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Remove Product Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Product</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleAddProduct}>
          <input
            type="text"
            name="name"
            value={newProduct.name}
            onChange={handleChange}
            placeholder="Product Name"
            className="border rounded-lg px-4 py-2"
            required
          />
          <input
            type="number"
            name="price"
            value={newProduct.price}
            onChange={handleChange}
            placeholder="Price"
            className="border rounded-lg px-4 py-2"
            required
          />
          <input
            type="text"
            name="category"
            value={newProduct.category}
            onChange={handleChange}
            placeholder="Category"
            className="border rounded-lg px-4 py-2"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="border rounded-lg px-4 py-2"
            required
          />
          <textarea
            name="description"
            value={newProduct.description}
            onChange={handleChange}
            placeholder="Description"
            className="border rounded-lg px-4 py-2 col-span-1 md:col-span-2"
            required
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 col-span-1 md:col-span-2"
          >
            Add Product
          </button>
        </form>
      </div>

      {/* Product List with Remove Option */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">All Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-gray-50 rounded-lg shadow p-4 flex flex-col">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-1">{product.description}</p>
              <span className="text-red-600 font-bold mb-1">Rs{product.price}</span>
              <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs mb-2">
                {product.category}
              </span>
              <button
                onClick={() => handleRemoveProduct(product.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg mt-auto hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
          <div className="space-y-4">
            {orders.slice(0, 5).map((order, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Order #{order.id}</p>
                  <p className="text-sm text-gray-600">{order.customerEmail}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">Rs{order.total}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Products</h2>
          <div className="space-y-4">
            {products.slice(0, 5).map((product, index) => (
              <div key={product.id} className="flex items-center space-x-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">Rs{product.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">#{index + 1}</p>
                  <p className="text-xs text-gray-500">Best Seller</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;