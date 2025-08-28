import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleProductAvailability } from '../../store/slices/productsSlice';
import { Eye, EyeOff } from 'lucide-react';

const ManagerProducts = () => {
  const { products } = useSelector(state => state.products);
  const dispatch = useDispatch();

  const handleToggleAvailability = (id) => {
    dispatch(toggleProductAvailability(id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
        <p className="text-gray-600 mt-2">Manage product availability for your branch.</p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  product.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.available ? 'Available' : 'Out of Stock'}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-2">{product.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-red-600">Rs{product.price}</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                  {product.category}
                </span>
              </div>
              
              <button
                onClick={() => handleToggleAvailability(product.id)}
                className={`w-full py-2 px-4 rounded transition-colors flex items-center justify-center space-x-2 ${
                  product.available 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {product.available ? <EyeOff size={16} /> : <Eye size={16} />}
                <span>{product.available ? 'Mark Unavailable' : 'Mark Available'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagerProducts;