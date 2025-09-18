import React, { useState, useEffect } from 'react';
import { verifyJWT } from '../lib/Auth.tsx';
import Header from './components/Header';
import Modal from './components/Modal';
import Login from './components/Login';
import Signup from './components/Signup';
import Profile from './components/Profile';

const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('login');
  const [loading, setLoading] = useState(true);

  // Check for existing token on mount
  useEffect(() => {
    const checkAuthStatus = () => {
      const savedToken = localStorage.getItem('jwt_token');
      if (savedToken) {
        const payload = verifyJWT(savedToken);
        if (payload) {
          setToken(savedToken);
          setUser({
            id: payload.id,
            email: payload.email,
            name: payload.name
          });
        } else {
          // Token is invalid or expired
          localStorage.removeItem('jwt_token');
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, []);

  const handleLoginSuccess = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('jwt_token', newToken);
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('jwt_token');
  };

  const handleShowModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSwitchModal = (type) => {
    setModalType(type);
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Učitavanje...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        onShowModal={handleShowModal} 
        onLogout={handleLogout} 
      />
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Dobrodošli na MojApp
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6">
            Ovo je demo aplikacija sa JWT autentifikacijom. 
            Kada se korisnik prijavi, dugmići "Prijavi se" i "Registruj se" se zamenjuju sa "Profil" i "Odjavi se".
          </p>
          
          {user ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-green-900 mb-2">✅ Uspešno ulogovan!</h3>
              <p className="text-green-800 mb-4">
                Dobrodošao, <strong>{user.name}</strong>! JWT token je sačuvan u localStorage.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white rounded p-3">
                  <p className="font-medium text-gray-900">ID</p>
                  <p className="text-gray-600">{user.id}</p>
                </div>
                <div className="bg-white rounded p-3">
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-gray-600">{user.email}</p>
                </div>
                <div className="bg-white rounded p-3">
                  <p className="font-medium text-gray-900">Status</p>
                  <p className="text-green-600">Aktivno</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">🔐 Test kredencijali:</h3>
              <div className="bg-white rounded-lg p-4 inline-block">
                <p className="text-blue-800 mb-2">
                  <strong>Email:</strong> <code className="bg-gray-100 px-2 py-1 rounded">admin@test.com</code>
                </p>
                <p className="text-blue-800">
                  <strong>Lozinka:</strong> <code className="bg-gray-100 px-2 py-1 rounded">password123</code>
                </p>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="font-semibold text-gray-900 mb-2">🔑 JWT Autentifikacija</h3>
              <p className="text-gray-600 text-sm">
                Sigurna autentifikacija sa JWT tokenima, automatsko logovanje, i session management.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="font-semibold text-gray-900 mb-2">📱 Dinamički Header</h3>
              <p className="text-gray-600 text-sm">
                Header se dinamički menja na osnovu stanja korisnika - login/signup ili profile/logout.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="font-semibold text-gray-900 mb-2">💾 LocalStorage</h3>
              <p className="text-gray-600 text-sm">
                Token se čuva u localStorage za persistentno logovanje kroz browser sesije.
              </p>
            </div>
          </div>

          {token && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-8">
              <h4 className="font-semibold text-gray-900 mb-3">🔐 JWT Token Info:</h4>
              <div className="bg-white rounded p-4 overflow-hidden">
                <p className="text-gray-700 text-sm font-mono break-all">
                  {token.substring(0, 100)}...
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Token je valjan 24 sata od kreiranja
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={handleCloseModal}>
        {modalType === 'login' && (
          <Login 
            onClose={handleCloseModal} 
            onSuccess={handleLoginSuccess}
            onSwitchToSignup={() => handleSwitchModal('signup')}
          />
        )}
        {modalType === 'signup' && (
          <Signup 
            onClose={handleCloseModal} 
            onSuccess={handleLoginSuccess}
            onSwitchToLogin={() => handleSwitchModal('login')}
          />
        )}
        {modalType === 'profile' && (
          <Profile 
            user={user}
            onClose={handleCloseModal} 
            onLogout={handleLogout}
          />
        )}
      </Modal>
    </div>
  );
};

export default App;