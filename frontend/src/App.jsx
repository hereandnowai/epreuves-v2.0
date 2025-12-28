import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { login as loginApi, getCurrentUser, logout } from './api/auth';
import ExamContainer from './components/Exam/ExamContainer';

function App() {
  const [user, setUser] = useState(getCurrentUser());

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-primary text-white p-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img 
                src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png" 
                alt="Logo" 
                className="h-10 w-10"
              />
              <h1 className="text-2xl font-bold">Epreuves</h1>
            </div>
            <nav>
              <ul className="flex space-x-6 items-center">
                <li><a href="/" className="hover:underline">Dashboard</a></li>
                {user ? (
                  <>
                    <li className="text-sm font-medium">{user.email}</li>
                    <li>
                      <button onClick={handleLogout} className="bg-white text-primary px-4 py-1 rounded font-semibold hover:bg-gray-100 transition">
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <li><a href="/login" className="hover:underline">Login</a></li>
                )}
              </ul>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto p-8">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/exam" element={<ExamContainer />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 p-6 border-t">
          <div className="container mx-auto text-center text-gray-600">
            <p className="font-semibold">HERE AND NOW - The Language Institute</p>
            <p className="text-sm italic">"Language Learning is a Journey"</p>
            <p className="text-xs mt-2">&copy; 2025 Epreuves. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function Dashboard({ user }) {
  const navigate = useNavigate();
  return (
    <div className="text-center py-20">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        {user ? `Welcome back, ${user.email}` : 'Welcome to Epreuves'}
      </h2>
      <p className="text-xl text-gray-600">Your DELF B1 French Exam Portal</p>
      {user && (
        <button 
          onClick={() => navigate('/exam')}
          className="mt-8 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition shadow-lg"
        >
          Take Assigned Exam
        </button>
      )}
    </div>
  );
}

function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginApi(email, password);
      setUser(data.user);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-center mb-6">Login to Your Account</h2>
      {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input 
            type="email" 
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
            placeholder="student@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input 
            type="password" 
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="w-full bg-primary text-white py-2 rounded-md font-semibold hover:bg-red-700 transition">
          Sign In
        </button>
      </form>
    </div>
  );
}

export default App;

