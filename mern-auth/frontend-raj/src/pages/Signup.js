import React, { useState } from 'react';

const Signup = () => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:5000/api/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        const data = await response.json();
        alert(data.message || data.error);
    };

    return (
        <div style={styles.container}>
            <style>{`
                .glass-card {
                    background: rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    padding: 40px;
                    border-radius: 20px;
                    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
                    width: 350px;
                }
                input {
                    width: 100%;
                    padding: 10px;
                    margin: 10px 0;
                    border-radius: 8px;
                    border: none;
                    background: rgba(255, 255, 255, 0.8);
                }
                button {
                    width: 100%;
                    padding: 12px;
                    background: #6e8efb;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: bold;
                }
            `}</style>
            <div className="glass-card">
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="First Name" onChange={(e) => setFormData({...formData, firstName: e.target.value})} required />
                    <input type="text" placeholder="Last Name" onChange={(e) => setFormData({...formData, lastName: e.target.value})} required />
                    <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    <button type="submit">Sign Up</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #6e8efb 0%, #a777e3 100%)',
        fontFamily: 'Arial, sans-serif'
    }
};

export default Signup;