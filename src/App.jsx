import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config';
import { store } from './store/store';
import { loginSuccess } from './store/slices/authSlice';

// Components
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Menu from './components/Customer/Menu';
import Cart from './components/Customer/Cart';
import AdminDashboard from './components/Admin/AdminDashboard';
import ProductManagement from './components/Admin/ProductManagement';
import BranchManagement from './components/Admin/BranchManagement';
import ManagerDashboard from './components/Manager/ManagerDashboard';
import ManagerProducts from './components/Manager/ManagerProducts';
import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const determineRole = (email) => {
          if (email.includes('admin@')) return 'admin';
          if (email.includes('manager@')) return 'manager';
          return 'customer';
        };

        const role = determineRole(user.email);
        store.dispatch(loginSuccess({ user, role }));
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Customer Routes */}
          <Route 
            path="/menu" 
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <Menu />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute allowedRoles={['customer']}>
                <Cart />
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/products" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <ProductManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/branches" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BranchManagement />
              </ProtectedRoute>
            } 
          />
          
          {/* Manager Routes */}
          <Route 
            path="/manager/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <ManagerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/manager/products" 
            element={
              <ProtectedRoute allowedRoles={['manager']}>
                <ManagerProducts />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;