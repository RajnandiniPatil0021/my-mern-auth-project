import React, { useState } from 'react';

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignUp ? '/api/signup' : '/api/signin';
    const res = await fetch(`http://localhost:5000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 border border-white/30 text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">
          {isSignUp ? 'Create Account' : 'Sign In'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="flex gap-2">
              <input 
                className="w-1/2 p-2 rounded bg-white/10 border border-white/20 outline-none" 
                placeholder="First Name" 
                onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                required 
              />
              <input 
                className="w-1/2 p-2 rounded bg-white/10 border border-white/20 outline-none" 
                placeholder="Last Name" 
                onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                required 
              />
            </div>
          )}
          <input 
            className="w-full p-2 rounded bg-white/10 border border-white/20 outline-none" 
            placeholder="Email" 
            type="email"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
          />
          <input 
            className="w-full p-2 rounded bg-white/10 border border-white/20 outline-none" 
            placeholder="Password" 
            type="password"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required 
          />
          <button className="w-full bg-white text-purple-600 font-bold py-2 rounded-lg hover:bg-opacity-90 transition">
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          {isSignUp ? "Already have an account?" : "New here?"} 
          <span 
            className="underline cursor-pointer ml-1 font-semibold"
            onClick={() => { setIsSignUp(!isSignUp); setMessage(''); }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </span>
        </p>

        {message && (
          <div className="mt-4 p-2 bg-white/20 rounded text-center text-sm font-medium animate-pulse">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;